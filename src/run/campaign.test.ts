import { describe, expect, it } from 'vitest';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ATTACHMENT_DEFINITIONS, ATTACHMENT_ORDER, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import { seededRandom } from '../exploration/ExplorationRun';
import { validStage } from '../prototype/labStorage';
import { availableAmmo, restoreStock, spendRound } from '../prototype/labStock';
import { ammo, isRound } from '../prototype/rules';
import { createRun, currentNode, enterNode, finishFight, leaveNode, offerPreview, readRun, routeChoices, scout,
  stockSize, takeOffer, writeRun, type RunOffer, type RunState } from './campaign';
import { RUN_ENCOUNTERS, RUN_TUNING } from './content';
import { nodeOffers, rollRunAttachment } from './economy';

const result = (hp: number) => ({ hp, turns: 3, shots: 10, hits: 12 });
function memory() {
  let raw: string | null = null;
  return { getItem: () => raw, setItem: (_key: string, json: string) => { raw = json; } };
}
function visit(run: RunState) {
  return enterNode(run, routeChoices(run)[0]!.id);
}
function pass(run: RunState) {
  let next = visit(run);
  if (next.phase === 'combat') next = finishFight(next, next.currentId!, result(next.hp));
  return leaveNode(next, next.currentId!);
}
function shopCheckpoint() {
  let run = createRun('상점');
  for (let depth = 1; depth < 5; depth++) run = pass(run);
  return visit(run);
}

describe('탈출 경로', () => {
  it('100개 시드의 모든 경로가 회복·성장·보스를 통과하며 위험전은 우회할 수 있다', () => {
    expect(RUN_ENCOUNTERS.every(validStage)).toBe(true);
    for (let seed = 0; seed < 100; seed++) {
      const run = createRun(String(seed));
      expect(run.route).toHaveLength(18);
      expect(new Set(run.route.flat().map(n => n.id)).size).toBe(35);
      expect(run.route.at(-1)!.map(n => n.kind)).toEqual(['boss']);
      expect(run.route[0]!.every(n => n.kind === 'normal' && n.stage?.enemies.length === 1)).toBe(true);
      const fights = (kind: string) => ['normal', 'danger', 'boss'].includes(kind);
      const min = run.route.filter(row => row.every(n => fights(n.kind))).length;
      const max = run.route.filter(row => row.some(n => fights(n.kind))).length;
      expect([min, max]).toEqual([11, 13]);
      for (const row of run.route) {
        expect(row.every(n => !n.stage || (n.stage.enemies.length > 0 && n.stage.enemies.length <= 4))).toBe(true);
        if (row.some(n => n.kind === 'danger')) expect(row.some(n => n.kind === 'normal')).toBe(true);
      }
      expect(run.route[1]!.every(n => nodeOffers(n, run).some(o => o.effect.kind === 'heal'))).toBe(true);
      const shops = run.route.flatMap((row, i) => row.every(n => n.kind === 'shop') ? [i + 1] : []);
      expect(shops).toEqual([5, 13]);
      for (const n of run.route[0]!) expect(new Set(nodeOffers(n, run).map(o => o.id)).size).toBe(3);
    }
  });

  it('정찰은 생성된 갈림길에만 공개 정보를 더하고 읽은 정보는 다시 차감하지 않는다', () => {
    const run = createRun('정찰');
    expect(run.route).toEqual(createRun('정찰').route);
    const blind = routeChoices(run);
    expect(blind.every(n => !n.known && !n.kind && n.name === '목적지 미확인')).toBe(true);
    const seen = scout(run, 'scout', blind[0]!.id);
    expect(routeChoices(seen).every(n => n.known && !n.mapped)).toBe(true);
    expect(scout(seen, 'scout', blind[1]!.id)).toBe(seen);
    const mapped = scout(seen, 'map', blind[0]!.id);
    expect(mapped.route).toBe(run.route);
    expect(mapped.mapCharges).toBe(run.mapCharges - 1);
    expect(routeChoices(mapped)[0]!.name).toBe(run.route[0]![0]!.name);
    expect(scout(mapped, 'map', blind[0]!.id)).toBe(mapped);
    expect(scout(mapped, 'map', '18-1')).toBe(mapped);
    expect(enterNode(mapped, '18-1')).toBe(mapped);
    const active = visit(mapped);
    expect(enterNode(active, blind[0]!.id)).toBe(active);
  });
});

describe('영구 보유량과 한 번만 커밋되는 거래', () => {
  it('발사 잔량은 조우 진입 때 보유량으로 복구하고 보상과 보급권은 한 번만 준다', () => {
    const run = visit(createRun('정산'));
    const stock = spendRound(restoreStock(run.ownedAmmo), 'reinforced');
    expect(availableAmmo(stock, 'reinforced')).toBe(1);
    expect(availableAmmo(stock, 'standard')).toBe(Infinity);
    const reward = finishFight(run, run.currentId!, result(91));
    expect(reward.ownedAmmo).toEqual(run.ownedAmmo);
    expect(reward.credits).toBe(RUN_TUNING.normalCredits);
    expect(finishFight(reward, run.currentId!, result(91))).toBe(reward);
    const selected = reward.offers[0]!;
    const claimed = takeOffer(reward, run.currentId!, selected.id);
    expect(claimed.hp).toBe(91);
    expect(stockSize(claimed.ownedAmmo)).toBe(stockSize(run.ownedAmmo) + 1);
    expect(takeOffer(claimed, run.currentId!, selected.id)).toBe(claimed);
    expect(restoreStock(claimed.ownedAmmo).reinforced).toBe(2);
  });

  it('휴대 한도가 찬 상품은 한 발을 고른 뒤에만 거래하며 다시 누르거나 잔액 부족이면 결제되지 않는다', () => {
    const shop = shopCheckpoint();
    shop.capacity = stockSize(shop.ownedAmmo);
    const offer = shop.offers.find(o => o.effect.kind === 'ammo')!;
    const preview = offerPreview(shop, offer);
    expect(preview.discardOptions.length).toBeGreaterThan(1);
    expect(takeOffer(shop, shop.currentId!, offer.id)).toBe(shop);
    const discard = preview.discardOptions[0]!;
    const purchased = takeOffer(shop, shop.currentId!, offer.id, discard);
    expect(purchased.phase).toBe('shop');
    expect(purchased.credits).toBe(shop.credits - offer.price);
    expect(purchased.ownedAmmo[discard] ?? 0).toBe(shop.ownedAmmo[discard]! - 1);
    expect(stockSize(purchased.ownedAmmo)).toBe(shop.capacity);
    expect(takeOffer(purchased, shop.currentId!, offer.id, discard)).toBe(purchased);
    const poor = { ...shop, credits: 0 };
    expect(takeOffer(poor, poor.currentId!, offer.id, discard)).toBe(poor);
    const larger = takeOffer(shop, shop.currentId!, 'capacity');
    expect(larger.capacity).toBe(shop.capacity + RUN_TUNING.capacityUpgrade);
    expect(offerPreview(larger, offer).discardOptions).toEqual([]);
  });

  it('모든 슬롯은 같은 슬롯만 교체하고 탄창 5→3칸 동안 보유량을 유지한다', () => {
    let run = shopCheckpoint();
    for (const slot of ATTACHMENT_SLOT_ORDER) {
      const ids = ATTACHMENT_ORDER.filter(id => ATTACHMENT_DEFINITIONS[id].slot === slot);
      run = { ...run, attachments: { ...run.attachments, [slot]: ids[0] } };
    }
    const inventory = run.ownedAmmo;
    for (const slot of ATTACHMENT_SLOT_ORDER) {
      const old = run.attachments[slot];
      const item = slot === 'magazine' ? 'lightweightMagazine' : ATTACHMENT_ORDER.find(id => id !== old && ATTACHMENT_DEFINITIONS[id].slot === slot)!;
      const offer: RunOffer = { id: item, name: ATTACHMENT_DEFINITIONS[item].name, price: 0, hpCost: 0, detail: '', effect: { kind: 'attachment', item } };
      const before = { ...run, offers: [offer] };
      expect(offerPreview(before, offer).detail).toContain(ATTACHMENT_DEFINITIONS[old!].name);
      if (slot === 'magazine') expect(offerPreview(before, offer).detail).toContain('5 → 3칸');
      run = takeOffer(before, before.currentId!, item);
      expect(run.attachments).toEqual({ ...before.attachments, [slot]: item });
      expect(run.ownedAmmo).toEqual(inventory);
    }
    expect(getMagazineCapacity(run.attachments)).toBe(3);
  });

  it('실제 보상기는 65/35로 먼저 등급을 뽑고 장착 중이거나 발동할 탄약이 없는 효과를 제외한다', () => {
    const bag = createRun('추첨');
    bag.ownedAmmo = Object.fromEntries(Object.keys(ammo).filter(r => isRound(r) && r !== 'standard').map(r => [r, 1]));
    const counts = new Map<string, number>();
    const random = seededRandom('등급 분포');
    let common = 0;
    for (let i = 0; i < 12000; i++) {
      const item = rollRunAttachment(bag, random)!;
      counts.set(item, (counts.get(item) ?? 0) + 1);
      if (ATTACHMENT_DEFINITIONS[item].rarity === 'common') common++;
    }
    expect(common / 12000).toBeGreaterThan(.63);
    expect(common / 12000).toBeLessThan(.67);
    expect(counts.size).toBe(21);
    bag.ownedAmmo = {};
    bag.attachments = { muzzle: 'muzzleBrake' };
    for (let i = 0; i < 300; i++) expect(['tacticalLight', 'laserSight', 'laserLightModule', 'muzzleBrake', 'matchBarrel', 'heavyBarrel', 'slimGrip', 'ergonomicGrip', 'infraredAimingModule']).not.toContain(rollRunAttachment(bag, random));
  });
});

describe('저장 지점', () => {
  it('이전 콘텐츠 조정판에서 저장한 전장 수치와 공개된 상점 가격을 유지한다', () => {
    const storage = memory();
    const earlier = structuredClone(shopCheckpoint());
    earlier.route[0]![0]!.stage!.enemies[0]!.hp += 3;
    const offered = earlier.offers[0]!;
    offered.price += 1;
    writeRun(earlier, storage);
    const restored = readRun(storage)!;
    expect(restored).toEqual(earlier);
    const bought = takeOffer(restored, restored.currentId!, offered.id);
    expect(bought.credits).toBe(earlier.credits - offered.price);
    writeRun(bought, storage);
    expect(readRun(storage)).toEqual(bought);
  });

  it('모든 경로와 구매 완료·공개 정보·활동 시간·조우 시작 상태를 복구하고 입력이 손상된 저장은 무효화한다', () => {
    const storage = memory();
    let run = createRun('재개', '검증판');
    run = scout(run, 'map', routeChoices(run)[0]!.id);
    for (let i = 0; i < 5; i++) {
      run = visit(run);
      run.activeMs += 490;
      expect(writeRun(run, storage)).toBe(true);
      expect(readRun(storage)).toEqual(run);
      if (run.phase === 'combat') run = finishFight(run, run.currentId!, result(run.hp));
      if (run.phase === 'shop') break;
      run = takeOffer(run, run.currentId!, run.offers.find(o => !offerPreview(run, o).disabled)!.id);
    }
    run = takeOffer(run, run.currentId!, 'map');
    writeRun(run, storage);
    const restored = readRun(storage)!;
    expect(restored).toEqual(run);
    expect(takeOffer(restored, restored.currentId!, 'map')).toBe(restored);
    writeRun({ ...run, credits: run.credits + 10 }, storage);
    expect(readRun(storage)).toBeNull();
    storage.setItem('', '{"version":2}');
    expect(readRun(storage)).toBeNull();
  });

  it('죽거나 탈출하면 이어할 수 없고 새 작전은 자원과 시드를 초기화한다', () => {
    const storage = memory();
    const first = visit(createRun('사망'));
    const dead = finishFight(first, first.currentId!, result(0));
    writeRun(dead, storage);
    expect(dead.phase).toBe('death');
    expect(readRun(storage)).toBeNull();
    let run = createRun('완주');
    expect(run.depth).toBe(0);
    for (let i = 0; i < RUN_TUNING.length - 1; i++) run = pass(run);
    const gate = visit(run);
    expect(currentNode(gate)?.kind).toBe('boss');
    const escaped = finishFight(gate, gate.currentId!, result(gate.hp));
    writeRun(escaped, storage);
    expect(escaped.phase).toBe('victory');
    expect(readRun(storage)).toBeNull();
    expect(JSON.parse(storage.getItem()!).log.at(-1).type).toBe('victory');
  });
});
