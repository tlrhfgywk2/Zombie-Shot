import { describe, expect, it } from 'vitest';
import { RUN_SAVE_KEY } from './save';
import legacyShop from './fixtures/legacy-shop.json';
import { routeScreen } from './RunScreens';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ATTACHMENT_DEFINITIONS, ATTACHMENT_ORDER, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import { seededRandom } from '../exploration/ExplorationRun';
import { distanceLabel, MONSTERS } from '../prototype/labArena';
import { enemyIntent, startLabEncounter } from '../prototype/labEncounter';
import { validStage } from '../prototype/labStorage';
import { availableAmmo, restoreStock, spendRound } from '../prototype/labStock';
import { ammo, isRound } from '../prototype/rules';
import { ammoRemovalPreview, createRun, currentNode, enterNode, finishFight, leaveNode, offerPreview, readRun, removeOwnedAmmo, routeChoices, scout, setEquipment,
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

  it('중·후반 조우는 한쪽에만 나타나고 사이마다 일반전이 있다', () => {
    const relayLanes = new Set<string>();
    for (let seed = 0; seed < 32; seed++) {
      const { route } = createRun(String(seed));
      const variants = route.flat().filter(node => ['relay-crossfire', 'valve-cluster'].includes(node.stage?.id ?? ''));
      const [relay, valves] = variants;
      expect(variants).toHaveLength(2);
      expect(route[8]).toContain(relay);
      expect(route[14]).toContain(valves);
      expect(relay?.stage?.id).toBe('relay-crossfire');
      expect(valves?.stage?.id).toBe('valve-cluster');
      expect(route[8]!.every(node => node.kind === 'normal')).toBe(true);
      expect(route[14]!.some(node => node.kind === 'event')).toBe(true);
      for (const depth of [8, 10, 14, 17]) {
        expect(route[depth - 1]!.every(node => node.kind === 'normal' && !variants.includes(node))).toBe(true);
      }
      relayLanes.add(relay!.id);
    }
    expect(relayLanes).toEqual(new Set(['9-1', '9-2']));
  });

  it('정찰은 생성된 갈림길에만 공개 정보를 더하고 읽은 정보는 다시 차감하지 않는다', () => {
    const run = createRun('정찰');
    expect(run.route).toEqual(createRun('정찰').route);
    const blind = routeChoices(run);
    expect(blind.every(n => !n.known && !n.kind && n.name === '목적지 미확인')).toBe(true);
    const seen = scout(run, 'scout', blind[1]!.id);
    expect(routeChoices(seen).map(n => [n.known, n.inspected])).toEqual([[false, false], [true, true]]);
    expect(scout(seen, 'scout', blind[1]!.id)).toBe(seen);
    expect(scout(seen, 'map', blind[0]!.id, run.revision)).toBe(seen);
    const mapped = scout(seen, 'map', blind[0]!.id);
    expect(mapped.route).toBe(run.route);
    expect(mapped.mapCharges).toBe(run.mapCharges - 1);
    expect(mapped.inspected).toEqual(seen.inspected);
    expect([...mapped.scouted, ...mapped.inspected].sort()).toEqual(run.route.slice(0, 3).flat().map(n => n.id).sort());
    expect(scout(mapped, 'map', blind[0]!.id)).toBe(mapped);
    expect(scout(mapped, 'map', '18-1')).toBe(mapped);
    expect(scout(mapped, 'scout', blind[0]!.id).inspected).toEqual([blind[1]!.id, blind[0]!.id]);
    const nearEnd = scout({ ...run, depth: 16 }, 'map', '17-2');
    expect(nearEnd.scouted).toEqual(['17-1', '17-2']);
    const empty = { ...run, mapCharges: 0, scoutCharges: 0 };
    expect(scout(empty, 'map', '1-1')).toBe(empty);
    expect(scout(empty, 'scout', '1-2')).toBe(empty);
    const last = { ...run, depth: 17 };
    expect(routeChoices(last)[0]).toMatchObject({ known: true, inspected: false });
    expect(scout(last, 'map', '18-1')).toBe(last);
    expect(scout(last, 'scout', '18-1').inspected).toEqual(['18-1']);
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
    run.ownedAttachments = Object.values(run.attachments);
    const inventory = run.ownedAmmo;
    for (const slot of ATTACHMENT_SLOT_ORDER) {
      const old = run.attachments[slot];
      const item = slot === 'magazine' ? 'lightweightMagazine' : ATTACHMENT_ORDER.find(id => id !== old && ATTACHMENT_DEFINITIONS[id].slot === slot)!;
      const offer: RunOffer = { id: item, name: ATTACHMENT_DEFINITIONS[item].name, price: 0, hpCost: 0, detail: '', effect: { kind: 'attachment', item } };
      const before = { ...run, offers: [offer] };
      expect(offerPreview(before, offer).detail).toContain(ATTACHMENT_DEFINITIONS[old!].name);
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

describe('특수탄 영구 폐기와 상점 판매', () => {
  it('진열 후 필요한 탄을 모두 팔면 부착물 구매 전에 현재 발동 가능 여부가 바뀐다', () => {
    let run = createRun('처분점검-1');
    for (let depth = 1; depth < 5; depth++) run = pass(run);
    const shop = visit(run);
    const grip = shop.offers.find(o => o.id === 'ergonomicGrip')!;
    expect(offerPreview(shop, grip).detail).not.toContain('발동 불가');
    const sold = removeOwnedAmmo(shop, shop.revision, 'sell', 'follow_up', 1);
    expect(offerPreview(sold, grip)).toMatchObject({ disabled: false, detail: expect.stringContaining('현재 보유탄으로 발동 불가') });
  });

  it('폐기·판매·구매·증설 회계 예시를 조우 시작 재고까지 보존한다', () => {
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
    const expanded = takeOffer(bought, node, 'capacity', undefined, bought.revision);
    expect(totals(expanded)).toEqual([8, 15, 3]);
    const next = visit(leaveNode(expanded, node));
    const encounter = startLabEncounter(currentNode(next)!.stage!, next.ownedAmmo, undefined, next.hp);
    expect(encounter.remainingAmmo).toEqual(expanded.ownedAmmo);
    expect(availableAmmo(encounter.remainingAmmo, 'standard')).toBe(Infinity);
    const purchasedRound = order.effect.kind === 'ammo' ? order.effect.round : undefined;
    expect(encounter.remainingAmmo.reinforced).toBe(2 + Number(purchasedRound === 'reinforced'));
    expect(encounter.remainingAmmo.wounding_round ?? 0).toBe(Number(purchasedRound === 'wounding_round'));
  });

  it('판매는 상점에서, 폐기는 네 비전투 화면에서만 가능하고 유효한 보유 특수탄만 차감한다', () => {
    const route = createRun('재고 단계');
    const combat = visit(route);
    const reward = finishFight(combat, combat.currentId!, result(combat.hp));
    const event = visit(leaveNode(reward, reward.currentId!));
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
    const first = visit(createRun('건너뛰기'));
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

  it('버전 1의 보유량과 공개 상품을 이어받고, 판매·폐기를 새 저장에서 한 번씩 재생한다', () => {
    const storage = memory();
    const shop = shopCheckpoint();
    const oldJson = JSON.stringify({ ...shop, version: 1 });
    storage.setItem('', oldJson);
    const restored = readRun(storage)!;
    expect(restored).toEqual({ ...shop, legacyRecords: shop.log.length });
    expect(storage.getItem()).toBe(oldJson);
    const discarded = removeOwnedAmmo(restored, restored.revision, 'discard', 'split_round', 1);
    const sold = removeOwnedAmmo(discarded, discarded.revision, 'sell', 'reinforced', 1);
    writeRun(sold, storage);
    const resumed = readRun(storage)!;
    expect(resumed).toEqual(sold);
    expect(removeOwnedAmmo(resumed, discarded.revision, 'sell', 'reinforced', 1)).toBe(resumed);
    const corrupt = structuredClone(sold);
    corrupt.log.at(-1)!.quantity = 3;
    writeRun(corrupt, storage);
    expect(readRun(storage)).toBeNull();
    storage.setItem('', JSON.stringify({ ...sold, version: 1 }));
    expect(readRun(storage)).toBeNull();
  });

  it('사망을 일으킨 공격을 마지막 전투 기록에 남기고 생존 결과에 섞인 사망 원인은 거부한다', () => {
    const combat = visit(createRun('패배 원인'));
    for (const deathCause of ['artillery', 'contact', 'shockwave'] as const) {
      expect(finishFight(combat, combat.currentId!, { ...result(5), deathCause })).toBe(combat);
      const ended = finishFight(combat, combat.currentId!, { ...result(0), deathCause });
      expect(ended.log.find(record => record.type === 'fight')?.result?.deathCause).toBe(deathCause);
      expect(ended.phase).toBe('death');
    }
  });
});

describe('저장 지점', () => {
  it.each([1, 2])('v%i 원장의 장착·보관 장비, 이전 정찰과 상점 가격을 복구한다', version => {
    // Captured with the d05dee1 writer. The unchanged seeded route is reconstructed to keep the fixture compact.
    const route = createRun(legacyShop.seed).route;
    const storage = memory();
    const raw = JSON.stringify({ ...legacyShop, route, version });
    storage.setItem('', raw);
    const run = readRun(storage)!;
    expect(storage.getItem()).toBe(raw);
    expect(run.ownedAttachments).toEqual(['texturedGrip', 'ergonomicGrip']);
    expect(run.attachments).toEqual(legacyShop.attachments);
    expect(run.mapped).toEqual(['1-2']);
    expect(run.scouted).toEqual(['1-1']);
    expect(run.inspected).toEqual([]);
    expect(run.offers.find(o => o.id === 'map')?.price).toBe(1);
    expect(run.offers).toEqual(legacyShop.offers);
    const random = seededRandom('exclude-stored');
    for (let i = 0; i < 200; i++) expect(run.ownedAttachments).not.toContain(rollRunAttachment(run, random));
    const legacyRoute = createRun(legacyShop.seed);
    const firstFork = { ...legacyRoute, legacyRecords: 3, log: run.log.slice(0, 3), mapped: run.mapped, scouted: run.scouted };
    const clues = routeScreen(firstFork);
    expect(clues).toContain(legacyRoute.route[0]![1]!.name);
    expect(clues).not.toContain('class="recon"');
    expect(clues.match(/특수탄 선택 · 보급권/g)).toHaveLength(2);
    const duplicate = run.offers.find(o => o.id === 'ergonomicGrip')!;
    expect(offerPreview(run, duplicate).disabled).toBe(true);
    expect(takeOffer(run, run.currentId!, duplicate.id)).toBe(run);
    const swapped = setEquipment(run, run.revision, 'grip', 'ergonomicGrip');
    expect(swapped.offers).toBe(run.offers);
    const wrongSlot = setEquipment(swapped, swapped.revision, 'optic', 'texturedGrip');
    expect(wrongSlot).toBe(swapped);
    const next = leaveNode(swapped, swapped.currentId!);
    const scanned = scout(next, 'scout', '14-2');
    const battle = enterNode(scanned, '14-2');
    writeRun(battle, storage);
    expect(readRun(storage)).toEqual(battle);
    storage.setItem('', raw.replace('"texturedGrip"', '"unknown"'));
    expect(readRun(storage)).toBeNull();
  });

  it('정찰 전후 표시가 선택한 전장의 실제 적, 상점, 사건에 맞는다', () => {
    const base = createRun('카드');
    for (const [depth, nodes] of base.route.entries()) for (const node of nodes) {
      const run = { ...base, depth };
      const mapped = scout(run, 'map', node.id);
      expect(routeScreen(mapped)).not.toContain('class="recon"');
      const seen = scout(mapped, 'scout', node.id);
      const screen = routeScreen(seen);
      expect(screen).toContain(node.name);
      const entry = enterNode(seen, node.id);
      expect(entry.offers).toEqual(enterNode(run, node.id).offers);
      if (node.stage) {
        const enemies = startLabEncounter(node.stage, run.ownedAmmo, undefined, run.hp).enemies;
        expect(screen.split('class="recon"')[1]!.match(/<li><b>/g)).toHaveLength(enemies.length);
        for (const e of enemies) {
          expect(screen).toContain(e.order + ' · ' + MONSTERS[e.archetype].name);
          expect(screen).toContain('체력 ' + e.hp + '/' + e.maxHp + ' · ' + distanceLabel(e.position));
          expect(screen).toContain(enemyIntent(e));
        }
      } else for (const o of entry.offers.filter(o => o.effect.kind !== 'attachment')) expect(screen).toContain(o.name);
    }
  });

  it('이전 저장 검증에 실패해도 새 작전을 시작할 때 원본을 보관한다', () => {
    const original = JSON.stringify({ version: 2, log: [] });
    const data = new Map([[RUN_SAVE_KEY, original]]);
    const storage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => data.set(k, v) };
    expect(readRun(storage)).toBeNull();
    expect(writeRun(createRun('replacement'), storage)).toBe(true);
    expect(data.get(RUN_SAVE_KEY + '.recovery')).toBe(original);
  });

  it('이전 콘텐츠 조정판에서 저장한 전장 수치와 공개된 상점 가격을 유지한다', () => {
    const storage = memory();
    const earlier = structuredClone(shopCheckpoint());
    earlier.route[0]![0]!.stage!.enemies[0]!.hp += 3;
    // The earlier ‘상점’ seed offered the original relay and valve lanes and the longer artillery windup.
    for (const node of earlier.route.flat()) {
      if (node.stage?.id === 'platform') delete node.stage.enemies[0]!.overrides;
      const originalId = node.stage?.id === 'relay-crossfire' ? 'drums' : node.stage?.id === 'valve-cluster' ? 'junction' : null;
      if (originalId) {
        node.stage = RUN_ENCOUNTERS.find(stage => stage.id === originalId)!;
        node.name = node.stage.name;
      }
    }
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
