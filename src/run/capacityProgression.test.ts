import { describe, expect, it } from 'vitest';
import { acknowledgeResults, advanceRun, capacityExpansionPreview, cancelExchange, createRun, currentEncounter,
  enterEncounter, expandCapacity, finishFight, rerollShop, removeOwnedAmmo, takeOffer, upgradeAttachment, runEra, type RunState } from './campaign';
import { stockSize } from './inventory';
import { ammoOptions, offerPreview } from './economy';
import { generateFloor, RUN_TUNING } from './content';
import { readRun, RUN_SAVE_KEY, V17_SAVE_KEY, V18_SAVE_KEY, writeRun } from './save';
import { kit, offersScreen, settlementScreen, summaryScreen } from './RunScreens';
import { startLabEncounter } from '../prototype/labEncounter';
import { availableAmmo } from '../prototype/labStock';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { EnemySetup } from '../prototype/labArena';
import { capacityWitness } from './fixtures/capacityWitness';
import savedV17 from './fixtures/v17-residual.json';
import savedV18 from './fixtures/v18-floor-one.json';

const cached = capacityWitness();
const memory = () => {
  const data = new Map<string, string>();
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); } };
};
function roundTrip(run: RunState) {
  const store = memory();
  expect(writeRun(run, store)).toBe(true);
  expect(readRun(store, true)).toEqual(run);
}
const enemy = (id: string, order = 1, partial: Partial<EnemySetup> = {}): EnemySetup => ({ id, order, archetype: 'remnant', hp: 1,
  position: { x: (order - 1) * 3, z: 8 }, ...partial });
function syntheticEncounter(depth: number, enemies: EnemySetup[], capacity: number, hp = 5, version: 17 | 18 | 19 = 19) {
  const run = createRun('한도 검증', 'LOCAL', '한도 검증', undefined, version);
  run.depth = depth;
  if (depth > 8) run.schedule = generateFloor(run.seed, 2);
  run.capacity = capacity;
  run.hp = hp;
  currentEncounter(run).stage.enemies = enemies;
  return enterEncounter(run, currentEncounter(run).id, 0, run.revision);
}
function finish(run: RunState, count = 2) {
  return finishFight(run, currentEncounter(run).id, [{ targetId: currentEncounter(run).stage.enemies[0]!.id, magazine: Array(count).fill('standard') }], run.revision);
}
const expansion = (run: RunState) => expandCapacity(run, run.revision);

describe('특수탄 소지 한도 확장', () => {
  it('수동 방출 도입 전 v19 첫 층 기록도 모든 정산을 그대로 복원한다', () => {
    const historical = structuredClone(cached.result);
    delete historical.manualShockRuleSince;
    delete historical.encounterShockSince;
    const restored = readRun({ getItem: () => JSON.stringify(historical) }, true);
    expect(restored).toEqual({ ...historical, manualShockRuleSince: historical.revision, encounterShockSince: historical.revision });
    roundTrip(restored!);
  });

  it('개편 전 첫 층 보스의 실제 정산은 12 → 15이며 기존 소유 탄약을 유지한다', () => {
    const run = createRun('새 작전');
    expect(run).toMatchObject({ version: 19, capacity: 12, ownedAmmo: { reinforced: 2 } });
    expect(runEra(run)).toBe('current');
    expect(cached.bossActive.capacity).toBe(12);
    expect(cached.result.capacity).toBe(15);
    expect(cached.result.ownedAmmo).toEqual(cached.bossActive.ownedAmmo);
    expect(cached.result.log.at(-1)).toMatchObject({ type: 'fight', result: { capacityGrowth: { amount: 3, before: 12, after: 15 } } });
    expect(summaryScreen(cached.result)).toContain('특수탄 소지 한도 +3 · 12 → 15발');
    expect(summaryScreen(cached.result)).toEqual(summaryScreen(cached.result));
    expect(finishFight(cached.result, currentEncounter(cached.result).id, [], cached.result.revision)).toBe(cached.result);
    for (const state of [cached.preBossShop, cached.bossEntry, cached.bossActive, cached.result]) roundTrip(state);
    const shop = acknowledgeResults(cached.result, cached.result.revision);
    expect(shop.capacity).toBe(15);
    expect(acknowledgeResults(shop, shop.revision)).toBe(shop);
    const rerolled = rerollShop(shop, shop.revision);
    expect(rerolled.capacity).toBe(15);
    const next = advanceRun(rerolled, rerolled.revision);
    expect(next).toMatchObject({ depth: 9, phase: 'entry', capacity: 15 });
    roundTrip(next);
  });
  it('개편 전 첫 층 마지막 상점 2장으로 15, 보스 승리로 18, 보스 상점 구매로 21을 유지한다', () => {
    const witness = capacityWitness(true);
    expect(witness.preBossShop).toMatchObject({ capacity: 12, credits: 2 });
    expect(stockSize(witness.preBossShop.ownedAmmo)).toBe(12);
    const purchased = expansion(witness.preBossShop);
    expect(purchased).toMatchObject({ capacity: 15, credits: 0 });
    expect(purchased.ownedAmmo).toEqual(witness.preBossShop.ownedAmmo);
    expect(witness.bossEntry).toMatchObject({ capacity: 15, credits: 0 });
    expect(witness.result).toMatchObject({ capacity: 18, credits: 4 });
    expect(witness.result.log.at(-1)).toMatchObject({ result: { capacityGrowth: { before: 15, after: 18, amount: 3 } } });
    expect(summaryScreen(witness.result)).toContain('특수탄 소지 한도 +3 · 15 → 18발');
    const shop = acknowledgeResults(witness.result, witness.result.revision);
    const expanded = expansion(shop);
    expect(expanded).toMatchObject({ capacity: 21, credits: 2 });
    expect(expanded.ownedAmmo).toEqual(witness.preBossShop.ownedAmmo);
    expect(expanded.log.at(-1)).toMatchObject({ type: 'expandCapacity', visit: 'encounter-8', cost: 2, amount: 3 });
    for (const state of [purchased, witness.bossEntry, witness.bossActive, witness.result, shop, expanded]) roundTrip(state);
    const next = advanceRun(expanded, expanded.revision);
    expect(next).toMatchObject({ capacity: 21, depth: 9 });
    expect(next.ownedAmmo).toEqual(expanded.ownedAmmo);
    roundTrip(next);
    const store = memory();
    expect(writeRun(next, store)).toBe(true);
    expect(writeRun(createRun('새로 시작'), store)).toBe(true);
    expect(readRun(store)).toMatchObject({ capacity: 12, ownedAmmo: { reinforced: 2 } });
  });
  it('같은 상점에서 별도 확정으로 두 번 구매하고 세 번째와 중복·오래된 리비전을 거부한다', () => {
    const shop = { ...cached.firstShop, credits: 5 };
    expect(capacityExpansionPreview(shop)).toMatchObject({ valid: true, before: 12, after: 15, creditsAfter: 3, cost: 2 });
    const a = expansion(shop), b = expansion(a);
    expect(a).toMatchObject({ capacity: 15, credits: 3 });
    expect(b).toMatchObject({ capacity: 18, credits: 1 });
    expect(expandCapacity(a, shop.revision)).toBe(a);
    expect(expansion(b)).toBe(b);
    expect(capacityExpansionPreview(b).reason).toBe('보급권 부족');
    for (const key of ['offers', 'purchased', 'rerolls', 'progression', 'upgradesUsed', 'catalysts', 'catalystVisit', 'ownedAmmo', 'attachments'] as const) {
      expect(b[key]).toBe(shop[key]);
    }
    expect(b.phase).toBe('shop');
    expect(getMagazineCapacity(b.attachments)).toBe(getMagazineCapacity(shop.attachments));
    for (const phase of ['entry', 'combat', 'results', 'reward', 'death', 'victory'] as const) {
      const invalid = { ...shop, phase };
      expect(capacityExpansionPreview(invalid).valid).toBe(false);
      expect(expansion(invalid)).toBe(invalid);
    }
    expect(settlementScreen({ ...shop, phase: 'reward' })).not.toContain('data-expand-capacity');
    expect(offersScreen(b)).toContain('보급권 부족');
    expect(kit(b)).toContain(`${stockSize(b.ownedAmmo)}/18발`);
  });
  it('가득 찬 재고에서 3발의 정상 거래로 공간을 채우고 다음 교환 취소·확장 후 다시 구매한다', () => {
    const shop = { ...cached.preBossShop, credits: 30 };
    expect(stockSize(shop.ownedAmmo)).toBe(12);
    const expanded = expansion(shop);
    expect(offersScreen(expanded)).toContain('12/15발');
    let run = expanded;
    for (const offer of run.offers.filter(o => o.effect.kind === 'ammo')) {
      expect(offerPreview(run, offer).overflow).toBe(0);
      run = takeOffer(run, offer.id, run.revision);
    }
    const duplicate = ammoOptions(run).find(o => o.effect.kind === 'ammo' && o.effect.round === 'preserve_round')!;
    expect(offerPreview(run, duplicate).overflow).toBe(0);
    run = takeOffer(run, duplicate.id, run.revision);
    expect(run.ownedAmmo.preserve_round).toBe(2);
    expect(stockSize(run.ownedAmmo)).toBe(15);
    expect(run.capacity).toBe(15);
    expect(run.progression?.duplications).toBe(1);
    run = rerollShop(run, run.revision);
    const offer = run.offers.find(o => o.effect.kind === 'ammo')!;
    expect(offerPreview(run, offer).overflow).toBe(1);
    const pending = takeOffer(run, offer.id, run.revision);
    expect(pending.pending).toEqual({ offerId: offer.id });
    expect(capacityExpansionPreview(pending).reason).toBe('교환 진행 중');
    expect(expansion(pending)).toBe(pending);
    expect(offersScreen(pending)).toContain('교환 진행 중');
    const canceled = cancelExchange(pending, offer.id, pending.revision);
    expect(canceled.ownedAmmo).toEqual(run.ownedAmmo);
    expect(canceled.credits).toBe(run.credits);
    const roomy = expansion(canceled);
    expect(roomy.capacity).toBe(18);
    expect(offerPreview(roomy, offer).overflow).toBe(0);
    const bought = takeOffer(roomy, offer.id, roomy.revision);
    expect(stockSize(bought.ownedAmmo)).toBe(16);
    const sold = removeOwnedAmmo(bought, bought.revision, 'sell', 'reinforced', 1);
    const discarded = removeOwnedAmmo(sold, sold.revision, 'discard', 'preserve_round', 1);
    expect(discarded.capacity).toBe(18);
    expect(stockSize(discarded.ownedAmmo)).toBe(14);
    expect(stockSize({ ...discarded.ownedAmmo, standard: 999 })).toBe(14);
    expect(availableAmmo(discarded.ownedAmmo, 'standard')).toBe(Infinity);
    const stage = currentEncounter(discarded).stage;
    const state = startLabEncounter(stage, discarded.ownedAmmo, undefined, discarded.hp);
    expect(state.remainingAmmo).toEqual(discarded.ownedAmmo);
    expect(getMagazineCapacity(discarded.attachments)).toBe(getMagazineCapacity(shop.attachments));
    const catalyst = discarded.offers.find(o => o.effect.kind === 'catalyst')!;
    const upgraded = { ...discarded, credits: 10 };
    const catalyzed = takeOffer(upgraded, catalyst.id, upgraded.revision);
    expect(catalyzed).toMatchObject({ capacity: 18, catalysts: discarded.catalysts! + 1 });
    const improved = upgradeAttachment(catalyzed, 'secondRoundGrip', catalyzed.revision);
    expect(improved).toMatchObject({ capacity: 18, upgradesUsed: 1 });
    expect(expansion(improved)).toMatchObject({ capacity: 21, upgradesUsed: 1 });
  });
  it('모든 층의 한도 유지와 완전 체력·보스 호위·패배·후속 층을 확인한다', () => {
    const units = [enemy('a',1,{ archetype: 'colossus' }), enemy('b',2)];
    const first = syntheticEncounter(8, units, 12);
    expect(finish(first,1)).toBe(first);
    const reviving = syntheticEncounter(8, [enemy('a')], 12);
    currentEncounter(reviving).appliedMutationIds = ['undying'];
    expect(finish(reviving, 1)).toBe(reviving);
    const won = finish(first);
    expect(won).toMatchObject({ hp: 5, capacity: 12, phase: 'results' });
    expect(won.log.at(-1)).toMatchObject({ result: { healing: 0 } });
    expect(summaryScreen(won)).not.toContain('data-capacity-payout');
    const purchased = expansion({ ...first, phase: 'shop', credits: 2 });
    const clear = finish({ ...purchased, phase: 'combat' });
    const next = expansion(acknowledgeResults(clear, clear.revision));
    expect([first, purchased, clear, next].map(r => r.capacity)).toEqual([12, 15, 15, 18]);
    expect(next.credits).toBe(2);
    const later = finish(syntheticEncounter(16, units, 15));
    expect(later.capacity).toBe(15);
    expect(summaryScreen(later)).not.toContain('data-capacity-payout');
    for (const depth of [1,4]) expect(finish(syntheticEncounter(depth, [enemy('a')], 12), 1).capacity).toBe(12);
    const dead = syntheticEncounter(8, [enemy('a', 1, { archetype: 'burstSac', position: { x: 0, z: 2.5 } })], 12, 1);
    const defeat = finish(dead, 1);
    expect(defeat).toMatchObject({ phase: 'death', hp: 0, capacity: 12 });
    expect(summaryScreen(defeat)).not.toContain('data-capacity-payout');
    for (const version of [17,18] as const) {
      const old = finish(syntheticEncounter(8, units, 12, 5, version));
      expect(old.capacity).toBe(12);
      expect(offersScreen(acknowledgeResults(old, old.revision))).not.toContain('data-expand-capacity');
    }
  });
  it('기존 저장 원문을 보존하고 위조된 한도·보급권·확장 원장을 거부한다', () => {
    for (const [key, prior] of [[V17_SAVE_KEY, savedV17.saved],[V18_SAVE_KEY,savedV18]] as const) {
      const store = memory(), raw = JSON.stringify(prior);
      store.setItem(key, raw);
      const old = readRun(store, true)!;
      expect(old).toEqual({ ...prior, shockRuleSince: prior.revision });
      expect(old.capacity).toBe(12);
      expect(expansion(old)).toBe(old);
      expect(writeRun(old, store)).toBe(true);
      expect(JSON.parse(store.getItem(RUN_SAVE_KEY)!).version).toBe(prior.version);
      expect(readRun(store,true)).toEqual(old);
      expect(store.getItem(key)).toBe(raw);
    }
    const result = capacityWitness(true).result;
    const actual = expansion(acknowledgeResults(result, result.revision));
    const reject = (alter: (run: RunState) => void) => {
      const forged = structuredClone(actual);
      alter(forged);
      expect(readRun({ getItem: () => JSON.stringify(forged) }, true)).toBeNull();
    };
    reject(r => { r.shockRuleSince = -1; });
    reject(r => { r.shockRuleSince = r.revision + 1; });
    reject(r => { r.shockRuleSince = r.revision; });
    reject(r => { r.manualShockRuleSince = 0; });
    reject(r => { r.manualShockRuleSince = r.revision + 1; });
    reject(r => { r.capacity! += 3; });
    reject(r => { r.credits++; });
    reject(r => { const action=r.log.at(-1)!; if (action.type==='expandCapacity') action.cost=1; });
    reject(r => { const action=r.log.at(-1)!; if (action.type==='expandCapacity') action.amount=6; });
    reject(r => { const action=r.log.at(-1)!; if (action.type==='expandCapacity') action.visit='encounter-7'; });
    reject(r => { r.log.at(-1)!.atRevision--; });
    reject(r => { const action=r.log.find(a=>a.type==='fight' && a.kind==='boss'); if(action?.type==='fight') action.result.capacityGrowth!.amount=6; });
    reject(r => { r.log.push({ ...r.log.at(-1)!, atRevision:r.revision }); r.revision++; });
    const unaffordable = structuredClone(expansion(actual));
    expect(unaffordable.credits).toBe(0);
    unaffordable.log.push({ ...unaffordable.log.at(-1)!, atRevision: unaffordable.revision });
    unaffordable.revision++;
    unaffordable.capacity! += 3;
    unaffordable.credits -= 2;
    expect(readRun({ getItem: () => JSON.stringify(unaffordable) }, true)).toBeNull();
  });
  it('큰 정수에서도 3발씩 늘리고 자동 보상 공간 없이 안전한 정수 범위를 확인한다', () => {
    const shop = { ...cached.preBossShop, credits: 6, capacity: Number.MAX_SAFE_INTEGER - 7 };
    const a = expansion(shop);
    expect(a.capacity).toBe(Number.MAX_SAFE_INTEGER - 4);
    expect(capacityExpansionPreview(a).valid).toBe(true);
    expect(expansion(a).capacity).toBe(Number.MAX_SAFE_INTEGER - 1);
    const bossShop = { ...acknowledgeResults(cached.result,cached.result.revision), capacity: Number.MAX_SAFE_INTEGER - 4 };
    const b = expansion(bossShop);
    expect(b.capacity).toBe(Number.MAX_SAFE_INTEGER - 1);
    expect(expansion(b)).toBe(b);
    expect(expansion({ ...shop, credits: NaN }).capacity).toBe(shop.capacity);
    expect(capacityExpansionPreview({ ...shop, revision: Number.MAX_SAFE_INTEGER }).valid).toBe(false);
    expect(RUN_TUNING.capacityGrowth).toEqual({ purchased: 3, price: 2 });
  });
});
