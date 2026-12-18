import { describe, expect, it } from 'vitest';
import { RUN_SAVE_KEY } from './legacy/branching/save';
import * as historical from './legacy/campaign';
import { replayHistorical } from './legacy/save';
import legacyShop from './fixtures/legacy-shop.json';
import oldReward from './fixtures/v1-reward.json';
import oldShop from './fixtures/v3-shop.json';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { V11_ATTACHMENTS as ATTACHMENT_DEFINITIONS, V11_ATTACHMENT_ORDER as ATTACHMENT_ORDER, v11Attachment, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import { seededRandom } from '../exploration/ExplorationRun';
import { startLabEncounter } from '../prototype/labEncounter';
import { validStage } from '../prototype/labStorage';
import { availableAmmo, restoreStock, spendRound } from '../prototype/labStock';
import { v11Ammo as ammo, isKnownRound as isRound } from '../prototype/rules';
import { ammoRemovalPreview, createRun, currentNode, enterNode, finishFight, leaveNode, offerPreview, readRun, removeOwnedAmmo, routeChoices, useMap, useRope, setEquipment,
  stockSize, takeOffer, writeRun, type RunOffer, type RunState } from './legacy/branching/campaign';
import { RUN_ENCOUNTERS, RUN_TUNING } from './legacy/branching/content';
import { rollRunAttachment } from './legacy/branching/economy';

const result = (hp: number) => ({ hp, turns: 3, shots: 10, hits: 12 });
function memory() {
  let raw: string | null = null;
  return { getItem: () => raw, setItem: (_key: string, json: string) => { raw = json; } };
}
function visit(run: RunState) {
  const row = run.route[run.depth]!;
  return enterNode(run, (row.find(n => n.kind === 'normal') ?? row[0]!).id);
}
function firstVisit(kind: string, seed = '초기') {
  for (let i = 0; i < 1000; i++) {
    const run = createRun(seed + i);
    const node = run.route[0]!.find(n => n.kind === kind);
    if (node) return enterNode(run, node.id);
  }
  throw new Error('해당 장소를 찾지 못했습니다.');
}
function pass(run: RunState) {
  let next = visit(run);
  if (next.phase === 'combat') next = finishFight(next, next.currentId!, result(next.hp));
  return leaveNode(next, next.currentId!);
}
function shopCheckpoint(seed = '초기0') {
  let run = createRun(seed);
  while (!run.route[run.depth]!.some(n => n.kind === 'shop')) run = pass(run);
  return enterNode({ ...run, credits: 10 }, run.route[run.depth]!.find(n => n.kind === 'shop')!.id);
}

describe('갈래길 생성과 공개', () => {
  it('가중 비복원 추출과 깊이별 전장, 배치 순서, 고정 보스를 재현한다', () => {
    expect(RUN_ENCOUNTERS.every(validStage)).toBe(true);
    const kinds = new Set<string>();
    const revealSlots = new Set<number>();
    let two = 0, quiet = 0;
    for (let seed = 0; seed < 100; seed++) {
      const run = createRun(String(seed));
      expect(run.route).toEqual(createRun(String(seed)).route);
      expect(run.route).toHaveLength(18);
      expect(run.route[17]!.map(n => n.kind)).toEqual(['boss']);
      for (const [depth, row] of run.route.slice(0, 17).entries()) {
        expect([2, 3]).toContain(row.length);
        expect(new Set(row.map(n => n.kind)).size).toBe(row.length);
        two += Number(row.length === 2);
        quiet += Number(row.every(n => !n.stage));
        for (const n of row) {
          kinds.add(n.kind);
          expect(!!n.stage).toBe(n.kind === 'normal' || n.kind === 'danger');
          if (n.kind === 'normal' && depth === 8) expect(n.stage?.id).toBe('relay-crossfire');
          if (n.kind === 'normal' && depth === 14) expect(n.stage?.id).toBe('valve-cluster');
          if (n.kind === 'normal' && depth === 0) expect(n.stage?.enemies.length).toBe(1);
        }
      }
      revealSlots.add(routeChoices(run).findIndex(c => c.known));
    }
    expect([...kinds].sort()).toEqual([...Object.keys(RUN_TUNING.weights), 'shop', 'medical'].sort());
    expect(revealSlots.size).toBe(3);
    expect(two / 1700).toBeGreaterThan(.34);
    expect(two / 1700).toBeLessThan(.46);
    expect(quiet).toBeGreaterThan(0);
  });

  it('최초 한 곳만 공개하며 지도와 카드에는 현재 종류만 표시한다', () => {
    const run = createRun('경계');
    expect(routeChoices(run).filter(n => n.known)).toHaveLength(1);
    const mapped = useMap(run);
    expect(mapped.mapCharges).toBe(0);
    expect(useMap(mapped)).toBe(mapped);
    expect(routeChoices(mapped).every(n => n.known)).toBe(true);
    for (const c of routeChoices(run).filter(n => !n.known)) {
      expect(c).toEqual({ id: c.id, known: false, name: '미확인 경로', kind: undefined });
    }
    const screen = JSON.stringify(routeChoices(mapped));
    for (const n of run.route.flat()) if (n.stage) expect(screen).not.toContain(n.stage.name);
    expect(screen).not.toMatch(/정찰|그다음|다음 지점|적 배치/);
    expect(routeChoices(pass(mapped)).filter(n => n.known)).toHaveLength(1);
  });

  it('로프는 한 슬롯만 교체하고 지도 없이 유일한 공개 경로를 우회하면 전부 미확인이다', () => {
    for (const mapped of [false, true]) {
      const base = createRun('로프');
      const target = routeChoices(base).find(n => n.known)!.id;
      const run = mapped ? useMap(base) : base;
      const next = useRope(run, target);
      const other = run.route[0]!.filter(n => n.id !== target);
      const replacement = next.route[0]!.find(n => !other.includes(n))!;
      expect(run.route[0]!.map(n => n.kind)).not.toContain(replacement.kind);
      expect(next.route[0]!.length).toBe(run.route[0]!.length);
      expect(next.route.slice(1)).toEqual(run.route.slice(1));
      expect(routeChoices(next).filter(n => n.known)).toHaveLength(mapped ? run.route[0]!.length : 0);
      expect(next.depth).toBe(run.depth);
      expect(next.ropes).toBe(1);
      expect(useRope(next, target)).toBe(next);
      expect(enterNode(next, target)).toBe(next);
      expect(useRope(next, replacement.id, run.revision)).toBe(next);
      const again = useRope(next, replacement.id);
      expect(again.ropes).toBe(0);
      expect(again.fork.replacements).toBe(2);
      const storage = memory();
      writeRun(again, storage);
      expect(readRun(storage)).toEqual(again);
    }
    const base = createRun('다른 길');
    expect(useRope(base, '18-1')).toBe(base);
    expect(routeChoices(useRope(base, routeChoices(base).find(n => !n.known)!.id)).filter(n => n.known)).toHaveLength(1);
    const boss = { ...base, depth: 17 };
    expect(routeChoices(boss)[0]?.known).toBe(true);
    expect(useRope(boss, '18-1')).toBe(boss);
    expect(useMap(boss)).toBe(boss);
  });
});

describe('영구 보유량과 한 번만 커밋되는 거래', () => {
  it('발사 잔량은 조우 진입 때 보유량으로 복구하고 보상과 보급권은 한 번만 준다', () => {
    const run = firstVisit('normal');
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
    expect(restoreStock(claimed.ownedAmmo, 'v11').reinforced).toBe(2);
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
    expect(takeOffer(shop, shop.currentId!, 'capacity')).toBe(shop);
  });

  it('모든 슬롯은 같은 슬롯만 교체하고 탄창 5→3칸 동안 보유량을 유지한다', () => {
    let run = shopCheckpoint();
    for (const slot of ATTACHMENT_SLOT_ORDER) {
      const ids = ATTACHMENT_ORDER.filter(id => ATTACHMENT_DEFINITIONS[id].slot === slot);
      run = { ...run, attachments: { ...run.attachments, [slot]: ids[0] } };
    }
    run.ownedAttachments = Object.values(run.attachments);
    const inventory = run.ownedAmmo;
    for (const slot of ATTACHMENT_SLOT_ORDER) {
      const old = run.attachments[slot];
      const item = slot === 'magazine' ? 'lightweightMagazine' : ATTACHMENT_ORDER.find(id => id !== old && ATTACHMENT_DEFINITIONS[id].slot === slot)!;
      const offer: RunOffer = { id: item, name: ATTACHMENT_DEFINITIONS[item].name, price: 0, hpCost: 0, detail: '', effect: { kind: 'attachment', item } };
      const before = { ...run, offers: [offer] };
      expect(offerPreview(before, offer).detail).toContain(v11Attachment(old!).name);
      if (slot === 'magazine') expect(offerPreview(before, offer).detail).toContain('5 → 3칸');
      run = takeOffer(before, before.currentId!, item);
      expect(run.attachments).toEqual(before.attachments);
      expect(run.ownedAttachments).toContain(item);
      expect(offerPreview({ ...run, purchased: [] }, offer).disabled).toBe(true);
      expect(setEquipment(run, before.revision, slot, item)).toBe(run);
      expect(setEquipment(run, run.revision, slot, old!)).toBe(run);
      expect(setEquipment(run, run.revision, slot, 'invalid' as typeof item)).toBe(run);
      const combat = { ...run, phase: 'combat' as const };
      expect(setEquipment(combat, combat.revision, slot, item)).toBe(combat);
      run = setEquipment(run, run.revision, slot, item);
      expect(run.attachments).toEqual({ ...before.attachments, [slot]: item });
      expect(run.offers).toBe(before.offers);
      run = setEquipment(run, run.revision, slot, old!);
      expect(run.attachments).toEqual(before.attachments);
      run = setEquipment(run, run.revision, slot, null);
      expect(run.attachments[slot]).toBeUndefined();
      if (slot === 'magazine') expect(getMagazineCapacity(run.attachments)).toBe(4);
      run = setEquipment(run, run.revision, slot, item);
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
      if (v11Attachment(item).rarity === 'common') common++;
    }
    expect(common / 12000).toBeGreaterThan(.63);
    expect(common / 12000).toBeLessThan(.67);
    expect(counts.size).toBe(21);
    bag.ownedAmmo = {};
    bag.attachments = { muzzle: 'muzzleBrake' };
    for (let i = 0; i < 300; i++) expect(['tacticalLight', 'laserSight', 'laserLightModule', 'muzzleBrake', 'matchBarrel', 'heavyBarrel', 'slimGrip', 'ergonomicGrip', 'infraredAimingModule']).not.toContain(rollRunAttachment(bag, random));
  });
});

describe('특수탄 영구 폐기와 상점 판매', () => {
  it('진열 후 필요한 탄을 모두 팔면 부착물 구매 전에 현재 발동 가능 여부가 바뀐다', () => {
    const shop = shopCheckpoint();
    const grip: RunOffer = { id: 'ergonomicGrip', effect: { kind: 'attachment', item: 'ergonomicGrip' },
      name: '인체공학 그립', detail: '', price: 4, hpCost: 0 };
    expect(offerPreview(shop, grip).detail).not.toContain('발동 불가');
    const sold = removeOwnedAmmo(shop, shop.revision, 'sell', 'follow_up', 1);
    expect(offerPreview(sold, grip)).toMatchObject({ disabled: false, detail: expect.stringContaining('현재 보유탄으로 발동 불가') });
  });

  it('폐기·판매·구매 회계 예시를 조우 시작 재고까지 보존한다', () => {
    const shop = { ...shopCheckpoint(), credits: 5, ownedAmmo: { reinforced: 4, follow_up: 3, wounding_round: 3, explosive: 2 } };
    const totals = (run: RunState) => [stockSize(run.ownedAmmo), run.capacity, run.credits];
    const node = shop.currentId!;
    expect(totals(shop)).toEqual([12, 12, 5]);
    const order = shop.offers.find(o => o.effect.kind === 'ammo')!;
    expect(offerPreview(shop, order).discardOptions.length).toBeGreaterThan(0);
    expect(ammoRemovalPreview(shop, 'discard', 'reinforced', 2)).toEqual(
      { valid: true, owned: 4, remaining: 2, usedAfter: 10, unitPrice: 0, creditsGain: 0 });
    const discarded = removeOwnedAmmo(shop, shop.revision, 'discard', 'reinforced', 2);
    expect(totals(discarded)).toEqual([10, 12, 5]);
    expect(offerPreview(discarded, order).discardOptions).toEqual([]);
    expect(ammoRemovalPreview(discarded, 'sell', 'wounding_round', 3)).toEqual(
      { valid: true, owned: 3, remaining: 0, usedAfter: 7, unitPrice: 1, creditsGain: 3 });
    const sold = removeOwnedAmmo(discarded, discarded.revision, 'sell', 'wounding_round', 3);
    expect(totals(sold)).toEqual([7, 12, 8]);
    const bought = takeOffer(sold, node, order.id, undefined, sold.revision);
    expect(totals(bought)).toEqual([8, 12, 6]);
    const next = { ...firstVisit('normal'), ownedAmmo: bought.ownedAmmo };
    const encounter = startLabEncounter(currentNode(next)!.stage!, next.ownedAmmo, undefined, next.hp, [], 'v15');
    expect(encounter.remainingAmmo).toEqual(bought.ownedAmmo);
    expect(availableAmmo(encounter.remainingAmmo, 'standard')).toBe(Infinity);
    const purchasedRound = order.effect.kind === 'ammo' ? order.effect.round : undefined;
    expect(encounter.remainingAmmo.reinforced).toBe(2 + Number(purchasedRound === 'reinforced'));
    expect(encounter.remainingAmmo.wounding_round ?? 0).toBe(Number(purchasedRound === 'wounding_round'));
  });

  it('판매는 상점에서, 폐기는 네 비전투 화면에서만 가능하고 유효한 보유 특수탄만 차감한다', () => {
    const route = createRun('재고 단계');
    const combat = firstVisit('normal');
    const reward = finishFight(combat, combat.currentId!, result(combat.hp));
    const event = firstVisit('event');
    const shop = shopCheckpoint();
    const dead = finishFight(combat, combat.currentId!, result(0));
    for (const run of [route, reward, event, shop]) {
      const removed = removeOwnedAmmo(run, run.revision, 'discard', 'follow_up', 1);
      expect(removed.ownedAmmo.follow_up).toBeUndefined();
      expect(removed.credits).toBe(run.credits);
      expect(removed.phase).toBe(run.phase);
    }
    for (const run of [route, reward, event, combat, dead]) {
      expect(removeOwnedAmmo(run, run.revision, 'sell', 'reinforced', 1)).toBe(run);
    }
    for (const run of [dead, combat]) expect(removeOwnedAmmo(run, run.revision, 'discard', 'reinforced', 1)).toBe(run);
    for (const mode of ['sell', 'discard'] as const) {
      for (const quantity of [0, -1, 0.1, 3, Infinity, NaN]) {
        expect(removeOwnedAmmo(shop, shop.revision, mode, 'reinforced', quantity)).toBe(shop);
      }
      expect(removeOwnedAmmo(shop, shop.revision, mode, 'standard', 1)).toBe(shop);
      expect(removeOwnedAmmo(shop, shop.revision, mode, 'pain', 1)).toBe(shop);
    }
    expect(stockSize({ standard: 100, follow_up: 3 })).toBe(3);
  });

  it('이전 확인은 남은 수량이 충분해도 재실행할 수 없고 사들인 탄을 다시 팔면 1장이 줄어든다', () => {
    const shop = shopCheckpoint();
    const sold = removeOwnedAmmo(shop, shop.revision, 'sell', 'reinforced', 1);
    expect(sold.ownedAmmo.reinforced).toBe(1);
    expect(removeOwnedAmmo(sold, shop.revision, 'sell', 'reinforced', 1)).toBe(sold);
    expect(removeOwnedAmmo(sold, shop.revision, 'discard', 'reinforced', 1)).toBe(sold);
    const order = shop.offers.find(o => o.effect.kind === 'ammo')!;
    expect(takeOffer(sold, sold.currentId!, order.id, undefined, shop.revision)).toBe(sold);
    expect(leaveNode(sold, sold.currentId!, shop.revision)).toBe(sold);
    const bought = takeOffer(sold, sold.currentId!, order.id);
    if (order.effect.kind !== 'ammo') throw Error('특수탄 상품이 필요합니다.');
    const resold = removeOwnedAmmo(bought, bought.revision, 'sell', order.effect.round, 1);
    expect(resold.credits).toBe(sold.credits - 1);
    expect(resold.ownedAmmo).toEqual(sold.ownedAmmo);
  });

  it('보상에서 한 발을 폐기하고 건너뛰면 승리 보급권과 남은 보유량만 유지한다', () => {
    const first = firstVisit('normal');
    const reward = finishFight(first, first.currentId!, result(first.hp));
    const discarded = removeOwnedAmmo(reward, reward.revision, 'discard', 'reinforced', 1);
    const skipped = leaveNode(discarded, discarded.currentId!);
    expect(skipped.phase).toBe('route');
    expect(skipped.ownedAmmo).toEqual(discarded.ownedAmmo);
    expect(skipped.capacity).toBe(reward.capacity);
    expect(skipped.credits).toBe(first.credits + RUN_TUNING.normalCredits);
    expect(skipped.offers).toEqual([]);
    expect(leaveNode(skipped, discarded.currentId!)).toBe(skipped);
  });

  it('사망을 일으킨 공격을 마지막 전투 기록에 남기고 생존 결과에 섞인 사망 원인은 거부한다', () => {
    const combat = firstVisit('normal');
    for (const deathCause of ['artillery', 'contact', 'shockwave'] as const) {
      expect(finishFight(combat, combat.currentId!, { ...result(5), deathCause })).toBe(combat);
      const ended = finishFight(combat, combat.currentId!, { ...result(0), deathCause });
      expect(ended.log.find(record => record.type === 'fight')?.result?.deathCause).toBe(deathCause);
      expect(ended.phase).toBe('death');
    }
  });
});

describe('저장 지점', () => {
  it.each([oldReward, legacyShop, oldShop])('실제 v$version 기록의 원본과 현재 장소, 재고, 이미 낸 비용을 보존한다', fixture => {
    const storage = memory();
    const original = JSON.stringify(fixture);
    storage.setItem('', original);
    const run = readRun(storage)!;
    expect(storage.getItem()).toBe(original);
    expect(run.version).toBe(4);
    expect(run.baseline).toEqual({ kind: 'historical', source: original });
    for (const key of ['hp', 'phase', 'credits', 'capacity', 'depth', 'ownedAmmo', 'attachments', 'currentId', 'mapCharges'] as const) {
      expect(run[key]).toEqual(fixture[key]);
    }
    expect(run.ropes).toBe(fixture.scoutCharges);
    expect(run.offers.map(o => o.id)).toEqual(fixture.offers.map(o => o.id === 'scout' ? 'rope' : o.id));
    expect(run.route.slice(run.depth, 17).every(row => new Set(row.map(n => n.kind)).size === row.length)).toBe(true);
    const next = run.phase === 'shop' ? removeOwnedAmmo(run, run.revision, 'sell', 'reinforced', 1)
      : takeOffer(run, run.currentId!, run.offers[0]!.id);
    expect(next.revision).toBe(run.revision + 1);
    writeRun(next, storage);
    expect(readRun(storage)).toEqual(next);
    storage.setItem('', JSON.stringify({ ...fixture, credits: 999 }));
    expect(readRun(storage)).toBeNull();
  });

  it('구형 상점의 가격과 교체되어 보관된 장비, v3 지도·전지 이력을 검증한다', () => {
    const storage = memory();
    storage.setItem('', JSON.stringify(legacyShop));
    const migrated = readRun(storage)!;
    expect(migrated.ownedAttachments).toEqual(['texturedGrip', 'ergonomicGrip']);
    expect(migrated.offers.find(o => o.id === 'map')?.price).toBe(1);
    expect(takeOffer(migrated, migrated.currentId!, 'ergonomicGrip')).toBe(migrated);
    storage.setItem('', JSON.stringify(oldShop));
    const v3 = readRun(storage)!;
    expect(oldShop.log.some(r => r.type === 'scout')).toBe(true);
    expect(oldShop.log.some(r => r.type === 'map')).toBe(true);
    expect(v3.offers.find(o => o.id === 'map')?.price).toBe(2);
    expect(v3.offers.find(o => o.id === 'rope')?.price).toBe(2);
    const after = leaveNode(v3, v3.currentId!);
    expect(after.fork.mapUsed).toBe(false);
    expect(routeChoices(after).filter(c => c.known)).toHaveLength(1);
    const rerouted = useRope(after, routeChoices(after)[0]!.id);
    writeRun(rerouted, storage);
    expect(readRun(storage)).toEqual(rerouted);
  });

  it('과거 현재 행에서 확인한 종류만 살리고 미래 지도 표시와 상세 정보를 없앤다', () => {
    const old = replayHistorical(JSON.stringify(oldShop))!;
    const base = historical.createRun(old.seed, old.buildId, old.route);
    const inspected = historical.scout(base, 'scout', '1-2');
    const storage = memory();
    storage.setItem('', JSON.stringify(inspected));
    const restored = readRun(storage)!;
    expect(routeChoices(restored).filter(c => c.known)).toMatchObject([{ kind: 'normal', name: '일반 교전' }]);
    expect(JSON.stringify(routeChoices(restored))).not.toContain(old.route[0]![1]!.name);
    const mapped = historical.scout(inspected, 'map', '1-1');
    storage.setItem('', JSON.stringify(mapped));
    const converted = readRun(storage)!;
    expect(converted.fork.mapUsed).toBe(true);
    expect(routeChoices(converted).every(c => c.known)).toBe(true);
    const combat = historical.enterNode(mapped, '1-1');
    storage.setItem('', JSON.stringify(combat));
    const active = readRun(storage)!;
    expect(active.phase).toBe('combat');
    expect(currentNode(active)?.stage).toEqual(historical.currentNode(combat)?.stage);
    const next = historical.leaveNode(historical.finishFight(combat, '1-1', result(80)), '1-1');
    storage.setItem('', JSON.stringify(next));
    const onward = readRun(storage)!;
    expect(next.scouted).toContain('2-1');
    expect(onward.fork.mapUsed).toBe(false);
    expect(routeChoices(onward).filter(c => c.known)).toHaveLength(1);
  });

  it('이전 상점에서 결제가 끝난 전지만 로프로 바꾸고 이전 판매 가격과 저장된 전장 수치를 존중한다', () => {
    const historicalShop = replayHistorical(JSON.stringify(oldShop))!;
    historicalShop.route[0]![0]!.stage!.enemies[0]!.hp += 3;
    const old = replayHistorical(JSON.stringify(historicalShop))!;
    const paid = historical.takeOffer(old, old.currentId!, 'scout');
    const storage = memory();
    storage.setItem('', JSON.stringify(paid));
    const run = readRun(storage)!;
    expect(run.route[0]![0]!.stage!.enemies[0]!.hp).toBe(historicalShop.route[0]![0]!.stage!.enemies[0]!.hp);
    expect(run.purchased).toContain('rope');
    expect(run.credits).toBe(old.credits - 2);
    expect(run.ropes).toBe(old.scoutCharges + 1);
    expect(takeOffer(run, run.currentId!, 'rope')).toBe(run);
    writeRun(run, storage);
    expect(readRun(storage)).toEqual(run);
    const corrupt = structuredClone(run);
    if (corrupt.baseline.kind === 'historical') corrupt.baseline.source = JSON.stringify({ ...paid, scoutCharges: paid.scoutCharges + 1 });
    writeRun(corrupt, storage);
    expect(readRun(storage)).toBeNull();
  });

  it('이전 저장 검증에 실패해도 새 작전을 시작할 때 원본을 보관한다', () => {
    const original = JSON.stringify({ version: 2, log: [] });
    const data = new Map([[RUN_SAVE_KEY, original]]);
    const storage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => data.set(k, v) };
    expect(readRun(storage)).toBeNull();
    expect(writeRun(createRun('replacement'), storage)).toBe(true);
    expect(data.get(RUN_SAVE_KEY + '.recovery')).toBe(original);
  });

  it('모든 단계에서 판본·공개·시간·재고·경로를 재생하며 훼손된 체크포인트는 거부한다', () => {
    const storage = memory();
    let run = useMap(createRun('재개', '검증판'));
    for (let i = 0; i < 17; i++) {
      run = visit(run);
      run.activeMs += 490;
      writeRun(run, storage);
      expect(readRun(storage)).toEqual(run);
      if (run.phase === 'combat') run = finishFight(run, run.currentId!, result(run.hp));
      run = leaveNode(run, run.currentId!);
    }
    writeRun({ ...run, credits: run.credits + 1 }, storage);
    expect(readRun(storage)).toBeNull();
    const bad = structuredClone(run);
    bad.route[0]![0]!.kind = 'boss';
    writeRun(bad, storage);
    expect(readRun(storage)).toBeNull();
  });

  it('죽거나 탈출하면 이어할 수 없고 새 작전은 자원과 시드를 초기화한다', () => {
    const storage = memory();
    const first = firstVisit('normal');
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
    expect(JSON.parse(storage.getItem()!).phase).toBe('victory');
  });
});
