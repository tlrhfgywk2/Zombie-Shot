import type { BalanceEra } from '../data/previousAttachmentBalance';
import { describe, expect, it } from 'vitest';
import { KNOWN_ATTACHMENTS as ATTACHMENT_DEFINITIONS, V27_ATTACHMENT_ORDER as ATTACHMENT_ORDER, V27_ATTACHMENTS, attachmentDefinition, ATTACHMENT_RARITIES, ATTACHMENT_SLOT_ORDER, isAttachmentCompatible } from '../data/attachmentDefinitions';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { generateAttachmentReward } from '../progression/AttachmentRewards';
import { resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import { compatibleMutations, mutationIds } from '../prototype/mutations';
import { decisionMagazine, decisionTarget } from '../simulation/DecisionPolicy';
import { historicalStage, middle, late, crossfire, cluster, danger } from './encounters';
import { generateEncounters, mutationOrder } from './content';
import { acknowledgeResults, advanceRun, cancelExchange, createRun as campaign, runEra, currentEncounter, enterEncounter, finishFight, mutationLimit,
  removeOwnedAmmo, rerollShop, setEquipment, takeOffer, type VolleyInput, type RunState } from './campaign';
import { ammoOptions, isCurrentOffer, offerPreview, rerollCost, shopOffers } from './economy';
import { eligibleRunAttachment, stockSize } from './inventory';
import { entryScreen, offersScreen, settlementScreen, summaryScreen } from './RunScreens';
import { hasLegacyRun, readRun, readV11Record, RUN_SAVE_KEY, PREVIOUS_AMMO_SAVE_KEY, BRANCHING_SAVE_KEY, PREVIOUS_LINEAR_SAVE_KEY, PREVIOUS_MUTATION_SAVE_KEY, V7_SAVE_KEY, writeRun } from './save';
import legacy from './fixtures/v5-baggage-shop.json';
import preUpdateRun from './fixtures/v11-attachments.json';
import preAuditRun from './fixtures/v11-content.json';
import paidShop from './fixtures/v11-progression.json';

const createRun = (seed: string, build = 'LOCAL', instance = seed, schedule: 'linear-7' | 'linear-12' = 'linear-12') =>
  campaign(seed, build, instance, schedule);
const restore = (run: RunState) => readRun({ getItem: () => JSON.stringify(run) }, true);
const advance = (s: RunState) => advanceRun(s, s.revision);
const enter = (s: RunState, count = 0) => enterEncounter(s, currentEncounter(s).id, count, s.revision);
const buy = (s: RunState, offer = s.offers[0]!) => takeOffer(s, offer.id, s.revision);
const catalyst = (s: RunState) => buy(s, s.offers[3]!);

function fight(run: RunState, opening?: VolleyInput['magazine'], era: BalanceEra = runEra(run)) {
  const { id, stage, appliedMutationIds } = currentEncounter(run);
  let state = startLabEncounter(stage, run.ownedAmmo, undefined, run.hp, appliedMutationIds, era, run.attachments);
  const inputs: VolleyInput[] = [];
  while (state.phase === 'planning' && inputs.length < 40) {
    const targetId = decisionTarget(state, 'P2', era === 'v13' ? run.attachments : {});
    state = selectStartingTarget(state, targetId);
    const magazine = inputs.length === 0 && opening ? opening : decisionMagazine(state, run.attachments, 'P5');
    inputs.push({ targetId, magazine });
    state = [...resolveLabVolley(state, magazine, run.attachments, era, { legacyDetonation: run.revision < run.detonationSince })].at(-1)!.state;
  }
  return finishFight(run, id, inputs, run.revision, era);
}
const confirm = (s: RunState) => acknowledgeResults(s, s.revision);
const win = (s: RunState) => confirm(fight(enter(s)));
const v11Bytes = (run: RunState) => JSON.stringify({ ...run, version: 11, ammoRevisionSince: undefined });
const verifyV11 = (run: RunState) => readV11Record(v11Bytes(run));

describe('선형 작전 진입과 정산', () => {
  it('새 작전은 보급권·촉진제·변이 한도가 모두 0이고 진입 전에는 규칙이 없다', () => {
    const run = createRun('초기');
    expect(run).toMatchObject({ catalysts: 0, credits: 0, ownedAmmo: { reinforced: 2 }, phase: 'entry' });
    expect(mutationLimit(run)).toBe(0);
    expect(entryScreen(run)).toContain('data-count disabled');
    expect(JSON.stringify(run)).not.toMatch(/mission|appliedMutationIds/);
    expect(enter(run, 1)).toBe(run);
    expect(enterEncounter(run, '다른 조우', 0, 0)).toBe(run);
    expect(enterEncounter(run, currentEncounter(run).id, 0, 1)).toBe(run);
    const ready = enter(run);
    expect(currentEncounter(ready).appliedMutationIds).toEqual([]);
    expect(enter(ready)).toBe(ready);
    expect(finishFight(ready, currentEncounter(ready).id, [], ready.revision)).toBe(ready);
    const first = fight(ready);
    expect(first.credits).toBe(2);
    expect(first.hp).toBe(100);
    expect(settlementScreen(first)).not.toMatch(/무피해|미션|임무/);
  });

  it('순서의 각 접두사가 전장 전체와 호환된다. 혼자 있는 포격체는 이동·공생 규칙을 단독으로 뽑지 않는다', () => {
    expect(mutationIds).toEqual(['overgrowth', 'carapace', 'regeneration', 'undying', 'hiveMind', 'absorption', 'symbiosis',
      'division', 'frenzy', 'lowTemperature', 'acceleration']);
    const seen = new Set<string>();
    for (let i = 0; i < 32; i++) {
      const seed = '순서-' + i;
      const stages = generateEncounters(seed, 'linear-12');
      expect(stages).toEqual(generateEncounters(seed, 'linear-12'));
      const old = generateEncounters(seed, 'linear-7');
      expect(old.map(s => s.kind)).toEqual([...Array(5).fill('normal'), 'danger', 'boss']);
      expect(stages.slice(0, 6)).toEqual(old.slice(0, 6));
      expect(stages.at(-1)!.stage).toEqual(old.at(-1)!.stage);
      expect(stages.map(s => s.kind)).toEqual([...Array(5).fill('normal'), 'danger',
        'normal', 'normal', 'normal', 'danger', 'normal', 'boss']);
      expect(new Set(stages.map(e => e.stage.id)).size).toBe(12);
      for (const e of stages.slice(6, 11)) {
        expect((e.kind === 'danger' ? danger : [...middle, crossfire, ...late, cluster]).map(historicalStage)).toContain(e.stage);
      }
      for (const encounter of stages) {
        seen.add(encounter.stage.id);
        const order = mutationOrder(seed, encounter);
        expect(new Set(order)).toEqual(new Set(mutationIds));
        for (let n = 1; n <= order.length; n++) {
          expect(compatibleMutations(encounter.stage.enemies, order.slice(0, n))).toBe(true);
        }
        if (encounter.stage.id === 'platform') expect(['hiveMind', 'symbiosis', 'absorption', 'frenzy', 'acceleration']).not.toContain(order[0]);
      }
    }
    expect(seen.has('platform')).toBe(true);
    expect(mutationLimit({ ...createRun('한도'), catalysts: 15 })).toBe(11);
  });

  it.each([['동굴-11', false], ['동굴-27', true]] as const)('%s 일곱 조우를 실전 입력으로 재생하고 보스까지 한 번씩 정산한다', (seed, boosted) => {
    const era = boosted ? 'v11' : 'v13';
    const verify = (r: RunState) => boosted
      ? expect(verifyV11(r)).toEqual({ ...r, ammoRevisionSince: r.revision, placementSince: r.revision })
      : expect(restore(r)).toEqual(r);
    const next = (r: RunState) => advanceRun(r, r.revision, era);
    const purchase = (r: RunState, offer: RunState['offers'][number]) => takeOffer(r, offer.id, r.revision, [], era);
    let run = createRun(seed, 'LOCAL', seed, 'linear-7');
    for (let depth = 1; depth <= 7; depth++) {
      expect(run).toMatchObject({ phase: 'entry', depth, catalysts: boosted ? depth - 1 : 0 });
      verify(run);
      const n = mutationLimit(run);
      const max = enter(run, n);
      const ids = currentEncounter(max).appliedMutationIds!;
      for (let i = 0; i <= n; i++) {
        const ready = enter(run, i);
        expect(ready.catalysts).toBe(n);
        expect(currentEncounter(ready).appliedMutationIds).toEqual(ids.slice(0, i));
      }
      for (const bad of [-1, 0.5, n + 1, NaN]) expect(enter(run, bad)).toBe(run);
      verify(max);
      const reward = fight(max, undefined, era);
      const base = depth === 7 ? 4 : depth === 6 ? 3 : 2;
      expect(reward.credits).toBe(max.credits + base + n);
      const last = reward.log.at(-1)!;
      if (last.type !== 'fight') throw Error('정산 누락');
      expect(last.settlement).toEqual({ baseVictoryCredits: base, mutationBonus: n, totalCredits: base + n });
      expect(last.result.damageTaken).toBe(max.hp - reward.hp);
      expect(finishFight(reward, last.encounterId, last.volleys, max.revision, era)).toBe(reward);
      expect(finishFight(max, last.encounterId, last.volleys.slice(0, -1), max.revision, era)).toBe(max);
      expect(finishFight(max, '다른 조우', last.volleys, max.revision, era)).toBe(max);
      verify(reward);
      run = confirm(reward);
      if (depth === 7) break;
      run = next(run);
      expect(run).toMatchObject({ phase: 'shop', depth, purchased: [], rerolls: 0 });
      expect(run.offers.map(o => o.effect.kind)).toEqual(['ammo', 'ammo', 'attachment', 'catalyst']);
      if (boosted) {
        if (depth === 1) run = removeOwnedAmmo(run, run.revision, 'sell', 'reinforced', 1);
        run = purchase(run, run.offers[3]!);
        for (const offer of [run.offers[2]!, run.offers[0]!, run.offers[1]!]) run = purchase(run, offer);
      }
      run = next(run);
    }
    expect(run).toMatchObject({ phase: 'victory', encounters: 7, offers: [] });
    expect(advance(run)).toBe(run);
    expect(summaryScreen(run)).toContain('보스 교전 승리');
    expect(summaryScreen(run)).not.toContain('상점으로');
    expect(createRun(seed).catalysts).toBe(0);
  });

  it('경화와 저온 지대가 확정된 조우를 현재 저장에서 복원하고 옛 변이로 바꾼 원장은 거부한다', () => {
    let entry = createRun('경화-100');
    for (let depth = 1; depth < 4; depth++) {
      let shop = advance(confirm(fight(enter(entry, depth - 1))));
      if (depth === 1) shop = removeOwnedAmmo(shop, shop.revision, 'sell', 'reinforced', 1);
      entry = advance(catalyst(shop));
    }
    const committed = enter(entry, 3);
    expect(currentEncounter(committed).appliedMutationIds).toEqual(['lowTemperature', 'carapace', 'undying']);
    const resumed = restore(committed)!;
    expect(resumed).toEqual(committed);
    expect(enter(resumed, 1)).toBe(resumed);
    const settled = fight(committed);
    expect(fight(resumed)).toEqual(settled);
    expect(restore(settled)).toEqual(settled);
    const obsolete = JSON.stringify(committed).replaceAll('lowTemperature', 'highTemperature');
    expect(readRun({ getItem: () => obsolete })).toBeNull();
  });

  it('PR 126 전후의 취약탄 정산을 보존하고 진행 중이던 조우에는 개편 기폭을 적용한다', () => {
    const reward = confirm(fight(enter(createRun('기폭-18')), undefined, 'v11'));
    const take = (run: RunState, id: string) => takeOffer(run, id, run.revision, [], 'v11');
    const shop = take(reward, ammoOptions(reward, 'v11').find(offer => offer.id.endsWith('/vulnerability'))!.id);
    const armed = take(shop, shop.offers.find(offer => offer.id.endsWith('/dispersal'))!.id);
    const ready = enter(advance(armed));
    const opening = ['dispersal', 'vulnerability'] satisfies VolleyInput['magazine'];
    const restricted = fight(ready, opening, 'v11');
    expect(restricted.phase).toBe('results');
    const restored = readRun({ getItem: () => v11Bytes(restricted) })!;
    expect(restored.log).toEqual(restricted.log);
    expect(restored.ammoRevisionSince).toBe(restricted.revision);

    const prior = fight({ ...ready, detonationSince: ready.revision + 1 }, opening, 'v11');
    const previousRaw = JSON.stringify({ ...prior, version: 11, ammoRevisionSince: undefined, detonationSince: undefined });
    const previous = readV11Record(previousRaw)!;
    expect(previous.log).toEqual(prior.log);
    expect(previous.detonationSince).toBe(prior.revision);
    expect(previous.log.at(-1)).not.toEqual(restricted.log.at(-1));

    const resumed = readRun({ getItem: () => v11Bytes(ready) })!;
    expect(resumed.ammoRevisionSince).toBe(ready.revision);
    const current = fight(resumed, opening);
    expect(current.phase).toBe('results');
    expect(current.log.at(-1)).not.toEqual(restricted.log.at(-1));
    expect(restore(current)).toEqual(current);
  });

  it('부활을 앞둔 미완료 전투와 조작한 저장을 거부하고 사망하면 지급하지 않는다', () => {
    let shop = advance(win(createRun('동굴-6')));
    shop = catalyst(removeOwnedAmmo(shop, shop.revision, 'sell', 'reinforced', 1));
    const run = enter(advance(shop), 1);
    const e = currentEncounter(run);
    expect(e.appliedMutationIds).toEqual(['undying']);
    const victory = fight(run);
    const last = victory.log.at(-1)!;
    if (last.type !== 'fight') throw Error('전투 누락');
    expect(finishFight(run, e.id, last.volleys.slice(0, -1), run.revision)).toBe(run);
    expect(finishFight(run, e.id, [...last.volleys, last.volleys[0]!], run.revision)).toBe(run);
    const tampered = structuredClone(run);
    currentEncounter(tampered).appliedMutationIds = ['frenzy'];
    expect(restore(tampered)).toBeNull();
    const shot = { targetId: 'e1', magazine: ['standard'] } satisfies VolleyInput;
    let loss = run;
    for (let i = 1; i <= 12 && loss === run; i++) loss = finishFight(run, e.id, Array(i).fill(shot), run.revision);
    expect(loss).toMatchObject({ phase: 'death', credits: run.credits });
    expect(loss.log.at(-1)).toMatchObject({ settlement: { totalCredits: 0, mutationBonus: 0 } });
    expect(restore(loss)).toEqual(loss);
  });
});

describe('진열과 안전 지점 거래', () => {
  it('촉진제는 방문당 한 번만 결제하며 진열 교체와 복구 후에도 유지한다', () => {
    const first = advance(win(createRun('동굴-1')));
    expect(catalyst(first)).toBe(first);
    expect(offersScreen(first)).toContain('보급권 부족');
    const sold = removeOwnedAmmo(first, first.revision, 'sell', 'reinforced', 2);
    const bought = catalyst(sold);
    expect(bought).toMatchObject({ credits: 1, catalysts: 1, ownedAmmo: sold.ownedAmmo, capacity: sold.capacity, attachments: {} });
    const fixed = sold.offers[3]!;
    expect(takeOffer(bought, fixed.id, sold.revision)).toBe(bought);
    expect(catalyst(bought)).toBe(bought);
    const refreshed = restore(rerollShop(bought, bought.revision))!;
    expect(refreshed.offers[3]).toEqual(fixed);
    expect(offersScreen(refreshed)).toContain('구매 완료');
    expect(catalyst(refreshed)).toBe(refreshed);
    const a = enter(advance(refreshed), 1);
    const b = enter(advance(bought), 1);
    expect(currentEncounter(a)).toEqual(currentEncounter(b));
    expect(currentEncounter(restore(a)!)).toEqual(currentEncounter(a));
    const next = advance(confirm(fight(a)));
    expect(takeOffer(next, fixed.id, next.revision)).toBe(next);
    expect(catalyst(next)).toMatchObject({ catalysts: 2, credits: 1 });
    expect([0, 1, 2, 3, 4].map(rerollCost)).toEqual([0, 2, 3, 4, 5]);
  });

  it('27종의 슬롯·등급 분포를 검증하고 공용 보상이 빈 등급을 건너뛴다', () => {
    const pool = ATTACHMENT_ORDER.map(id => V27_ATTACHMENTS[id]);
    expect(ATTACHMENT_RARITIES.map(rarity => pool.filter(item => item.rarity === rarity).length)).toEqual([10, 13, 4, 0]);
    expect(ATTACHMENT_SLOT_ORDER.map(slot => pool.filter(item => item.slot === slot).length)).toEqual([4, 3, 4, 4, 5, 7]);
    const rolls = (rarityRoll: number) => [rarityRoll, 0];
    for (const [value, rarity] of [[0, 'common'], [.7, 'advanced'], [.99, 'rare']] as const) {
      const values = rolls(value);
      const item = generateAttachmentReward([], 'p220', () => values.shift()!);
      expect(attachmentDefinition(item!, 'current')!.rarity).toBe(rarity);
    }
    const weights = { common: 65, advanced: 35, rare: 5, epic: 100 };
    expect(generateAttachmentReward([], 'p220', () => .99, weights)).toBe('customGrip');
    expect(generateAttachmentReward(ATTACHMENT_ORDER, 'p220', () => .99, weights)).toBeUndefined();
    for (const id of ['extendedBarrel', 'heavyBarrel'] as const) {
      expect(eligibleRunAttachment({ ownedAmmo: {}, attachments: {}, ownedAttachments: [] }, id)).toBe(true);
    }
  });

  it('이전 작전은 당시 카탈로그 등급으로 가격과 라벨을 정하고 두 확장 탄창 모두 한 칸을 더한다', () => {
    for (const [seed, rarity, price] of [['부착물-상점-0', 'common', 3], ['부착물-상점-20', 'advanced', 4], ['부착물-상점-11', 'rare', 5]] as const) {
      const shop = advance(win(createRun(seed)));
      const offer = shop.offers[2]!;
      expect(offer.price).toBe(price);
      expect(offersScreen(shop)).toContain('data-rarity="' + rarity + '"');
      if (rarity === 'rare') {
        expect(offer.effect).toEqual({ kind: 'attachment', item: 'enhancedExtendedMagazine' });
        expect(offersScreen(shop)).toContain('탄창 · 희귀');
        expect(getMagazineCapacity({ magazine: 'enhancedExtendedMagazine' }, undefined, 'p220', 'v13')).toBe(5);
      }
      if (rarity === 'advanced') {
        expect(offer.effect).toEqual({ kind: 'attachment', item: 'extendedMagazine' });
        const paid = buy(removeOwnedAmmo(shop, shop.revision, 'sell', 'reinforced', 2), offer);
        expect(getMagazineCapacity(paid.attachments)).toBe(getMagazineCapacity({}) + 1);
        expect(restore(paid)).toEqual(paid);
      }
    }
  });

  it('이전 빌드의 장비 전투와 구매를 검증해 복원하고 다음 거래·전투에 새 효과를 사용한다', () => {
    const restored = readRun({ getItem: () => JSON.stringify(preUpdateRun) })!;
    expect(restored).toEqual({ ...preUpdateRun, version: 13, placementSince: 21, ammoRevisionSince: 21,
      offers: preUpdateRun.offers.map(o => o.effect.item === 'pistolScope' ? { ...o, detail: '매 턴 최초 직접 타격 피해 +3' } : o), resultsSince: preUpdateRun.revision, detonationSince: preUpdateRun.revision, scheduleGeneration: 'linear-7', attachmentBalanceRevision: preUpdateRun.revision, contentBalanceRevision: preUpdateRun.revision,
      progression: { since: preUpdateRun.revision, reward: [], duplications: 0 } });
    expect(restored.attachments).toEqual({ barrel: 'extendedBarrel', magazine: 'extendedMagazine' });
    const { stage } = currentEncounter(restored);
    const state = startLabEncounter(stage, restored.ownedAmmo);
    const first = [...resolveLabVolley(state, ['standard'], restored.attachments, 'v13')].find(frame => frame.kind === 'shot');
    expect(first).toMatchObject({ shot: { directBases: [{ original: 8, adjusted: 11 }] } });
    expect(offersScreen(restored)).not.toContain('분기탄');
    const updated = rerollShop(restored, restored.revision);
    expect(updated.offers).toEqual(shopOffers(updated.seed, currentEncounter(updated).id, 1, restored, 'v13'));
    expect(restore(updated)).toEqual(updated);
    const afterFight = win(advance(updated));
    expect(afterFight.revision).toBe(updated.revision + 4);
    expect(restore(afterFight)).toEqual(afterFight);
    expect(readRun({ getItem: () => JSON.stringify({ ...preUpdateRun, credits: 999 }) })).toBeNull();
  });

  it('58c1a07의 폭발탄과 선형 보정기 전투를 구 규칙으로 검증하고 경계 이후에만 새 수치를 적용한다', () => {
    const saved = (data: object) => readRun({ getItem: () => JSON.stringify(data) });
    const restored = saved(preAuditRun)!;
    expect(restored).toEqual({ ...preAuditRun, version: 13, placementSince: 17, ammoRevisionSince: 17,
      offers: preAuditRun.offers.map(o => o.effect.item === 'texturedGrip' ? { ...o, name: '연사 그립', detail: '직전에 발사한 탄과 같은 탄종이면 첫 타격 +2' } : o), resultsSince: preAuditRun.revision, detonationSince: preAuditRun.revision, scheduleGeneration: 'linear-7', contentBalanceRevision: preAuditRun.revision,
      progression: { since: preAuditRun.revision, reward: [], duplications: 0 } });
    expect(restored.attachments.muzzle).toBe('linearCompensator');
    expect(restored.ownedAmmo.explosive).toBe(1);
    const next = enter(advance(restored));
    const s = startLabEncounter(currentEncounter(next).stage, next.ownedAmmo);
    const first = [...resolveLabVolley(s, ['explosive'], next.attachments)][0]!;
    expect(first).toMatchObject({ shot: { heatBefore: 18, heatAfter: 27, damage: 12 } });
    const settled = fight(next);
    expect(restore(settled)).toEqual(settled);
    expect(saved({ ...preAuditRun, contentBalanceRevision: 0 })).toBeNull();
    expect(saved({ ...preAuditRun, contentBalanceRevision: -1 })).toBeNull();
    expect(saved({ ...preAuditRun, contentBalanceRevision: preAuditRun.revision + 1 })).toBeNull();
  });

  it('v13에서 증폭 대상이 없을 때 첫 진열에 증폭탄만 단독으로 제시하지 않는다', () => {
    let pairs = 0;
    for (let i = 0; i < 400; i++) {
      const run = createRun('증폭-' + i);
      const rounds = shopOffers(run.seed, currentEncounter(run).id, 0, run, runEra(run)).flatMap(o => o.effect.kind === 'ammo' ? [o.effect.round] : []);
      if (!rounds.includes('amplify_round')) continue;
      pairs++;
      expect(rounds.some(r => ['wounding_round','serrated_round','explosive','highExplosive','dispersal'].includes(r))).toBe(true);
    }
    expect(pairs).toBeGreaterThan(0);
  });

  it('정상 진열에서 희귀 탄창을 구매하고 장착·해제한 저장을 복원한다', () => {
    let run = createRun('부착물-상점-120');
    for (let depth = 1; depth < 3; depth++) run = advance(advance(win(run)));
    run = advance(win(run));
    const offer = run.offers[2]!;
    expect(offer.effect).toEqual({ kind: 'attachment', item: 'enhancedExtendedMagazine' });
    const bought = buy(run, offer);
    expect(bought.credits).toBe(run.credits - 5);
    expect(bought.ownedAttachments).toEqual(['enhancedExtendedMagazine']);
    expect(getMagazineCapacity(bought.attachments, undefined, 'p220', 'v13')).toBe(5);
    expect(restore(bought)).toEqual(bought);
    const unequipped = setEquipment(bought, bought.revision, 'magazine', null);
    expect(getMagazineCapacity(unequipped.attachments)).toBe(4);
    expect(restore(unequipped)).toEqual(unequipped);
  });

  it('서로 다른 유료 특수탄 두 종과 한 부착물을 시드·방문·진열 회차에 고정한다', () => {
    const s = advance(win(createRun('진열')));
    const types = s.offers.flatMap(o => o.effect.kind === 'ammo' ? [o.effect.round] : []);
    expect(new Set(types).size).toBe(2);
    expect(types).not.toContain('standard');
    expect(s.offers.map(o => o.price)).toEqual([2, 2, expect.any(Number), 3]);
    const attachment = s.offers[2]!.effect;
    expect(attachment.kind === 'attachment' && isAttachmentCompatible(attachment.item, 'p220')).toBe(true);
    const same = shopOffers(s.seed, currentEncounter(s).id, 0, s, 'v13');
    expect(same).toEqual(s.offers);
    const exhausted = shopOffers(s.seed, currentEncounter(s).id, 3, { ...s, ownedAttachments: [...ATTACHMENT_ORDER] });
    expect(exhausted.map(o => o.effect.kind)).toEqual(['ammo', 'ammo', 'unavailable', 'catalyst']);
    expect(offerPreview(s, exhausted[2]!).disabled).toBe(true);
  });

  it('판매·매입·재추첨은 각각 한 번만 결제한다. 이전 진열의 ID로 새 상품을 사지 못한다', () => {
    let s = advance(win(createRun('상점 거래')));
    s = removeOwnedAmmo(s, s.revision, 'sell', 'reinforced', 2);
    const sold = s.offers[0]!;
    const purchase = buy(s, sold);
    expect(purchase.credits).toBe(s.credits - 2);
    expect(takeOffer(purchase, sold.id, s.revision)).toBe(purchase);
    expect(buy(purchase, sold)).toBe(purchase);
    const again = rerollShop(purchase, purchase.revision);
    expect(again).toMatchObject({ rerolls: 1, credits: purchase.credits, purchased: [] });
    expect(again.ownedAmmo).toEqual(purchase.ownedAmmo);
    expect(again.offers).toHaveLength(4);
    expect(takeOffer(again, sold.id, again.revision)).toBe(again);
    expect(rerollShop(again, purchase.revision)).toBe(again);
    expect(restore(again)).toEqual(again);
    expect(rerollShop({ ...again, credits: 1 }, again.revision).rerolls).toBe(1); // 다음 교체는 2장
    const next = advance(win(advance(again)));
    expect(next.rerolls).toBe(0);
    const replaced = rerollShop(next, next.revision);
    expect(replaced.credits).toBe(next.credits);
    expect(replaced.offers.map(o => o.id)).not.toEqual(again.offers.map(o => o.id));
  });

  it('v12의 교환 대기 보상을 두 번 복원하고 새 규칙으로 한 번만 확정한다', () => {
    let run = createRun('교환 이관 0');
    for (let i = 0; i < 5; i++) {
      run = confirm(fight(enter(run), undefined, 'v12'));
      const reward = ammoOptions(run, 'v12').find(o => isCurrentOffer(o, 'v13'))!;
      run = takeOffer(run, reward.id, run.revision, [], 'v12');
      const paid = run.offers.find(o => o.effect.kind === 'ammo' && isCurrentOffer(o, 'v13'))!;
      run = takeOffer(run, paid.id, run.revision, [], 'v12');
      run = advanceRun(run, run.revision, 'v12');
    }
    expect(stockSize(run.ownedAmmo)).toBe(run.capacity);
    run = confirm(fight(enter(run), undefined, 'v12'));
    const reward = ammoOptions(run, 'v12').find(o => isCurrentOffer(o, 'v13'))!;
    run = takeOffer(run, reward.id, run.revision, [], 'v12');
    const raw = JSON.stringify({ ...run, version: 12, placementSince: undefined });
    const resumed = restore(readRun({ getItem: () => raw })!)!;
    expect(resumed.pending?.offerId).toBe(reward.id);
    expect(resumed.ownedAmmo).toEqual(run.ownedAmmo);
    const done = takeOffer(resumed, reward.id, resumed.revision, ['reinforced']);
    expect(done.phase).toBe('shop');
    expect(done.pending).toBeNull();
    expect(restore(done)).toEqual(done);
    expect(takeOffer(done, reward.id, done.revision)).toBe(done);
  });

  it('가득 찬 가방에서 교환 예약·취소·확정 중 촉진제 잠금과 재고를 보존한다', () => {
    const first = advance(win(createRun('가득 찬 주머니')));
    // 기존 상품 거래만 격리해 가방 경계를 구성한다.
    const run = catalyst({ ...first, credits: 9, capacity: stockSize(first.ownedAmmo) });
    const offer = run.offers[0]!;
    const saved = buy(run, offer);
    expect(saved.pending?.offerId).toBe(offer.id);
    expect(saved.credits).toBe(run.credits);
    expect(catalyst(saved)).toBe(saved);
    expect(advance(saved)).toBe(saved);
    expect(rerollShop(saved, saved.revision)).toBe(saved);
    expect(removeOwnedAmmo(saved, saved.revision, 'sell', 'reinforced', 1)).toBe(saved);
    expect(buy(saved, saved.offers[2]!)).toBe(saved);
    const cancelled = cancelExchange(saved, offer.id, saved.revision);
    expect(cancelled.pending).toBeNull();
    expect(catalyst(cancelled)).toBe(cancelled);
    expect(cancelled.ownedAmmo).toEqual(run.ownedAmmo);
    expect(cancelled.credits).toBe(run.credits);
    const resumed = buy(cancelled, offer);
    expect(takeOffer(resumed, offer.id, resumed.revision, ['standard'])).toBe(resumed);
    const round = offerPreview(resumed, offer).discardOptions[0]!;
    const paid = takeOffer(resumed, offer.id, resumed.revision, [round]);
    expect(stockSize(paid.ownedAmmo)).toBe(run.capacity);
    expect(paid.credits).toBe(run.credits - 2);
    expect(paid.ownedAmmo[round] ?? 0).toBe(run.ownedAmmo[round]! - 1);
    expect(takeOffer(paid, offer.id, resumed.revision, [round])).toBe(paid);
    expect(restore(paid)).toBeNull(); // 직접 바꾼 용량과 잔액은 실전 저장으로 인정하지 않는다.
  });

  it('부착물 장착은 안전 지점과 소유권을 따르고 상점 재방문으로 상품이 바뀌지 않는다', () => {
    let s = advance(win(createRun('장비')));
    s = removeOwnedAmmo(s, s.revision, 'sell', 'reinforced', 2);
    const offer = s.offers[2]!;
    if (offer.effect.kind !== 'attachment') throw new Error('부착물 슬롯 없음');
    const purchase = buy(s, offer);
    const slot = ATTACHMENT_DEFINITIONS[offer.effect.item].slot;
    expect(purchase.attachments[slot]).toBe(offer.effect.item);
    const cleared = setEquipment(purchase, purchase.revision, slot, null);
    expect(cleared.offers).toEqual(s.offers);
    expect(restore(cleared)).toEqual(cleared);
    const entry = advance(cleared);
    const equipped = setEquipment(entry, entry.revision, slot, offer.effect.item);
    expect(equipped.attachments[slot]).toBe(offer.effect.item);
    expect(restore(equipped)).toEqual(equipped);
    const battle = enter(equipped);
    expect(setEquipment(battle, battle.revision, slot, null)).toBe(battle);
  });

  it('이전 갈래길 원문·환경 설정과 영구 데이터를 유지하고, 새 저장 원장에 없는 재화·진열·전투를 거절한다', () => {
    const raw = JSON.stringify(legacy, null, 1);
    const v7 = JSON.stringify({ version: 7, generation: 'linear-missions-v1', phase: 'reward', credits: 2 });
    const v8 = JSON.stringify({ version: 8, generation: 'linear-credits-v2', phase: 'combat', credits: 4 });
    const v9 = JSON.stringify({ version: 9, generation: 'linear-mutations-v3', phase: 'combat',
      schedule: [{ appliedMutationIds: ['highTemperature'] }] });
    const v10 = JSON.stringify({ version: 10, generation: 'linear-mutations-v4', phase: 'combat',
      ownedAmmo: { reinforced: 2, split_round: 1, follow_up: 1 } });
    const values = new Map([[PREVIOUS_AMMO_SAVE_KEY, v10], [PREVIOUS_MUTATION_SAVE_KEY, v9], [BRANCHING_SAVE_KEY, raw], [V7_SAVE_KEY, v7], [PREVIOUS_LINEAR_SAVE_KEY, v8], ['settings', '음량'], ['unlocks', '보존']]);
    const storage = { getItem: (k: string) => values.get(k) ?? null, setItem: (k: string, v: string) => { values.set(k, v); } };
    expect(hasLegacyRun(storage)).toBe(true);
    expect(hasLegacyRun(storage, PREVIOUS_LINEAR_SAVE_KEY)).toBe(true);
    expect(readRun(storage)).toBeNull();
    const r = advance(win(createRun('복구')));
    writeRun(r, storage);
    expect(readRun(storage)).toEqual(r);
    expect(values.get(BRANCHING_SAVE_KEY)).toBe(raw);
    expect(values.get(V7_SAVE_KEY)).toBe(v7);
    expect(values.get(PREVIOUS_MUTATION_SAVE_KEY)).toBe(v9);
    expect(values.get(PREVIOUS_AMMO_SAVE_KEY)).toBe(v10);
    expect(values.get(PREVIOUS_LINEAR_SAVE_KEY)).toBe(v8);
    expect(values.get('settings')).toBe('음량');
    expect(values.get('unlocks')).toBe('보존');
    const fight = r.log[1]!;
    expect(fight.type).toBe('fight');
    if (fight.type !== 'fight') throw new Error('정산 없음');
    storage.setItem(RUN_SAVE_KEY, JSON.stringify({ ...r, log: [
      r.log[0], { ...fight, settlement: { ...fight.settlement, totalCredits: 99 } }, ...r.log.slice(2),
    ] }));
    expect(readRun(storage)).toBeNull();
    for (const changed of [{ catalysts: 1 }, { catalystVisit: 'encounter-1' }, { credits: r.credits + 1 }, { offers: [] }, { rerolls: 1 }, { purchased: [r.offers[0]!.id] }, { schedule: [] }]) {
      storage.setItem(RUN_SAVE_KEY, JSON.stringify({ ...r, ...changed }));
      expect(readRun(storage)).toBeNull();
    }
  });
});

describe('조우 탄약 선택과 상점 복제', () => {
  const option = (s: RunState, index = 0) => ammoOptions(s)[index]!;
  const reroll = (s: RunState) => rerollShop(s, s.revision);

  it('한 번만 정산하고 후보를 고정한다. 선택한 1발은 다음 조우에 보충된다', () => {
    const r = win(createRun('동굴-11'));
    expect(r).toMatchObject({ phase: 'reward', credits: 2, ownedAmmo: { reinforced: 2 } });
    expect(r.progression!.reward).toHaveLength(3);
    expect(restore(r)).toEqual(r);
    expect(settlementScreen(r)).not.toMatch(/시너지|추천|가중/);
    const discarded = removeOwnedAmmo(r,r.revision,'discard','reinforced',1);
    expect(restore(discarded)!.progression).toEqual(r.progression);
    const forged = structuredClone(r);
    forged.progression!.reward.reverse();
    expect(restore(forged)).toBeNull();
    const o = option(r);
    expect(takeOffer(r,'1/reward/standard',r.revision)).toBe(r);
    expect(takeOffer(r,o.id,r.revision - 1)).toBe(r);
    const got = buy(r,o);
    expect(got).toMatchObject({ phase:'shop', credits:2, progression:{ reward:[] }, ownedAmmo:{ reinforced:2, dispersal:1 } });
    expect(restore(got)).toEqual(got);
    expect(buy(got,o)).toBe(got);
    expect(buy(got,option(r,1))).toBe(got);
    expect(advanceRun(got,r.revision)).toBe(got);
    const next = enter(advance(got));
    expect(startLabEncounter(currentEncounter(next).stage,next.ownedAmmo).remainingAmmo).toEqual(got.ownedAmmo);
    const skipped = advance(r);
    expect(skipped.log.at(-1)!.type).toBe('skipReward');
    expect(skipped.ownedAmmo).toEqual(r.ownedAmmo);
    expect(skipped.credits).toBe(2);
    expect(restore(skipped)).toEqual(skipped);
    expect(buy(skipped,o)).toBe(skipped);
    const tampered = structuredClone(got);
    tampered.log.at(-1)!.type = 'duplicate';
    expect(restore(tampered)).toBeNull();
  });

  it('첫 교체는 잔액 0에서도 한 번, 다음은 2·3장 순으로 지불하며 상점마다 초기화한다', () => {
    const shop = advance(win(createRun('동굴-11')));
    const spent = buy(shop);
    expect(spent.credits).toBe(0);
    const free = restore(reroll(spent))!;
    expect(free).toMatchObject({ rerolls:1, credits:0 });
    expect(free.log.at(-1)).toMatchObject({ type:'reroll', cost:0 });
    expect(rerollShop(free,spent.revision)).toBe(free);
    expect(reroll(free)).toBe(free);
    const sold = removeOwnedAmmo(free,free.revision,'sell','reinforced',2);
    const paid = restore(reroll(sold))!;
    expect(paid).toMatchObject({ rerolls:2, credits:0 });
    expect(paid.log.at(-1)).toMatchObject({ type:'reroll', cost:2 });
    const next = advance(win(advance(paid)));
    expect(reroll(next)).toMatchObject({ rerolls:1, credits:next.credits });
    const rich = { ...shop, credits:5 };
    expect(reroll(reroll(reroll(rich)))).toMatchObject({ rerolls:3, credits:0 });
  });

  it('복제탄과 지원탄도 복제하되 현재 보유탄만 허용하고 판매·폐기·교체·복구로 한도를 되돌리지 않는다', () => {
    const shop = advance(win(createRun('동굴-11')));
    expect(buy(shop,option(shop))).toBe(shop);
    const ready = advance(win(advance(shop)));
    expect(takeOffer(ready,'2/duplicate/standard',ready.revision)).toBe(ready);
    expect(takeOffer(ready,'2/duplicate/copy',ready.revision)).toBe(ready);
    const got = buy(ready,option(ready));
    expect(got).toMatchObject({ credits:1, ownedAmmo:{ reinforced:3 }, progression:{ duplications:1 } });
    expect(got.offers).toEqual(ready.offers);
    const sold = removeOwnedAmmo(got,got.revision,'sell','reinforced',2);
    const again = restore(reroll(sold))!;
    expect(again.credits).toBe(3);
    expect(buy(again,option(again))).toBe(again);
    const empty = removeOwnedAmmo(again,again.revision,'discard','reinforced',1);
    expect(ammoOptions(empty)).toEqual([]);
    expect(empty.progression!.duplications).toBe(1);
    const next = advance(win(advance(again)));
    expect(buy(next,option(next)).progression!.duplications).toBe(1);
    expect(restore(buy(next,option(next)))).toEqual(buy(next,option(next)));
    for (const round of ['copy','preserve_round'] as const) {
      const owned = { ...ready, ownedAmmo:{ [round]:1 } };
      const only = option(owned);
      const removed = removeOwnedAmmo(owned,owned.revision,'sell',round,1);
      expect(buy(removed,only)).toBe(removed);
      expect(buy(owned,only).ownedAmmo[round]).toBe(2);
    }
  });

  it('실전 12발에서 위험 보상과 지원탄 복제 모두 예약·취소·재개·맞교환을 원자적으로 처리한다', () => {
    let r = createRun('동굴-24');
    for (let depth = 1; depth <= 5; depth++) {
      const reward = win(r);
      r = advance(buy(buy(reward,option(reward))));
    }
    const danger = win(r);
    expect(danger).toMatchObject({ depth:6, credits:3, phase:'reward' });
    expect(danger.progression!.reward).toHaveLength(3);
    expect(stockSize(danger.ownedAmmo)).toBe(12);
    function exchange(start: RunState, o: ReturnType<typeof option>) {
      expect(takeOffer(start,o.id,start.revision,['reinforced'])).toBe(start);
      const pending = restore(buy(start,o))!;
      expect(pending.pending?.offerId).toBe(o.id);
      expect(pending.ownedAmmo).toEqual(start.ownedAmmo);
      expect(pending.credits).toBe(3);
      expect(advance(pending)).toBe(pending);
      expect(reroll(pending)).toBe(pending);
      expect(takeOffer(pending,o.id,pending.revision,['standard'])).toBe(pending);
      expect(takeOffer(pending,o.id,pending.revision,['reinforced','reinforced'])).toBe(pending);
      const cancelled = restore(cancelExchange(pending,o.id,pending.revision))!;
      expect(cancelled.progression).toEqual(start.progression);
      expect(cancelled.ownedAmmo).toEqual(start.ownedAmmo);
      expect(cancelled.credits).toBe(3);
      if (start.phase === 'reward') expect(advance(cancelled).phase).toBe('shop');
      const resumed = buy(cancelled,o);
      const done = takeOffer(resumed,o.id,resumed.revision,['reinforced']);
      expect(done.pending).toBeNull();
      expect(stockSize(done.ownedAmmo)).toBe(12);
      expect(takeOffer(done,o.id,resumed.revision,['reinforced'])).toBe(done);
      expect(restore(done)).toEqual(done);
      return done;
    }
    const shop = exchange(danger,option(danger));
    expect(shop).toMatchObject({ phase:'shop', credits:3, ownedAmmo:{ reinforced:1, overheat_round:1 } });
    const support = ammoOptions(shop).find(o => o.id.endsWith('/overheat_round'))!;
    const done = exchange(shop,support);
    expect(done).toMatchObject({ credits:0, ownedAmmo:{ overheat_round:2 }, progression:{ duplications:1 } });
    expect(done.ownedAmmo.reinforced).toBeUndefined();
    const forged = structuredClone(done);
    forged.progression!.duplications = 0;
    expect(restore(forged)).toBeNull();
  });

  it('a51b51d의 유료 교체 뒤 판매·구매 기록을 보존하고 다음 정산부터만 탄약을 제시한다', () => {
    const old = readRun({ getItem: () => JSON.stringify(paidShop) })!;
    expect(old).toEqual({ ...paidShop, version: 13, placementSince: 6, ammoRevisionSince: 6,
      offers: paidShop.offers.map(o => o.effect.item === 'microRedDot' ? { ...o, name: '레드닷', detail: '남은 체력이 50% 이하인 표적에 타격마다 피해 +1' } : o.effect.round === 'bequest_round' ? { ...o, name: '상태 전파탄' } : o), resultsSince: paidShop.revision, detonationSince: paidShop.revision, scheduleGeneration: 'linear-7', progression:{ since:paidShop.revision, reward:[], duplications:0 } });
    expect(old).toMatchObject({ credits:0, rerolls:1, ownedAmmo:{ reinforced:1, finisher:1 } });
    expect(reroll(old)).toBe(old);
    expect(restore(old)).toEqual(old);
    expect(ammoOptions(old)).toHaveLength(2);
    const sold = removeOwnedAmmo(old,old.revision,'sell','reinforced',1);
    expect(reroll(sold)).toBe(sold);
    const future = win(advance(old));
    expect(restore(future)!.progression!.reward).toHaveLength(3);
    const invalid = { ...old, progression:{ ...old.progression!, since:0 } };
    expect(restore(invalid)).toBeNull();

    const legacy = createRun('이전정산', 'LOCAL', '이전정산', 'linear-7');
    legacy.resultsSince = 2;
    delete legacy.progression;
    const settled = confirm(fight(enter(legacy), undefined, 'v11'));
    const oldSave = (run: RunState) => readRun({ getItem: () => JSON.stringify({ ...run, version: 11 }, (key, value) =>
      ['scheduleGeneration', 'resultsSince', 'detonationSince', 'ammoRevisionSince'].includes(key) ? undefined : value) })!;
    const migrated = oldSave(settled);
    expect(ammoOptions(migrated)).toEqual([]);
    expect(restore(advance(migrated))).toEqual(advance(migrated));
    const untouched = oldSave(advanceRun(settled, settled.revision, 'v11'));
    expect(reroll(untouched).credits).toBe(untouched.credits);
    expect(restore(reroll(untouched))).toEqual(reroll(untouched));
  });
});
