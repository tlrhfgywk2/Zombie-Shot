import { describe, expect, it, vi } from 'vitest';
import { CombatController } from '../prototype/CombatController';
import { floorHp } from '../prototype/floorHealth';
import { resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import { validStage } from '../prototype/labStorage';
import { currentRounds } from './ammoGeneration';
import { V27_ATTACHMENT_ORDER as ATTACHMENT_ORDER, type AttachmentId } from '../data/attachmentDefinitions';
import { decisionMagazine, decisionTarget } from '../simulation/DecisionPolicy';
import { runEra, acknowledgeResults, advanceRun, combatLoadout, createRun, currentEncounter, enterEncounter, finishFight,
  removeOwnedAmmo, rerollShop, setEquipment, takeOffer, upgradeAttachment, upgradePreview, type RunState, type VolleyInput } from './campaign';
import { ammoOptions, combatCredits, shopOffers } from './economy';
import { boss, RUN_ENCOUNTERS, singles } from './encounters';
import { chooseStage, floorAt, generateFloor, positionAt, positionLabel } from './content';
import { BEST_KEY, bestPosition, readRun, readRunHistory, RUN_HISTORY_KEY, RUN_SAVE_KEY, V14_SAVE_KEY, V13_SAVE_KEY, writeRun } from './save';
import { eligibleRunAttachment } from './inventory';
import { newOperationScreen, offersScreen, summaryScreen } from './RunScreens';

const newRun = () => createRun('무한-46', 'LOCAL', '작전-검증');
const oldRun = (version: 14 | 15) => createRun('무한-46', 'LOCAL', '작전-검증', undefined, version);
const step = (r: RunState) => advanceRun(r, r.revision);
const enter = (r: RunState) => enterEncounter(r, currentEncounter(r).id, 0, r.revision);
const reroll = (r: RunState) => rerollShop(r, r.revision);
const confirm = (r: RunState) => acknowledgeResults(r, r.revision);
const improve = (r: RunState, id: AttachmentId = 'lightweightBarrel') => upgradeAttachment(r, id, r.revision);
const gear = (r: RunState) => takeOffer(r, r.offers[2]!.id, r.revision);
const sell = (r: RunState) => removeOwnedAmmo(r, r.revision, 'sell', 'reinforced', 1);
const storage = () => {
  const data = new Map<string, string>();
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); } };
};
function roundTrip(run: RunState) {
  const store = storage();
  expect(writeRun(run, store)).toBe(true);
  const restored = readRun(store, true)!;
  expect(restored).toEqual(run);
  return restored;
}

function play(run: RunState, weak = false, expectedTriggers?: number) {
  const { id, stage, appliedMutationIds } = currentEncounter(run);
  const kit = combatLoadout(run);
  let state = startLabEncounter(stage, run.ownedAmmo, undefined, run.hp, appliedMutationIds, runEra(run), kit);
  const inputs: VolleyInput[] = [];
  while (state.phase === 'planning' && inputs.length < 50) {
    const targetId = weak ? state.targetId : decisionTarget(state, 'P2', kit, runEra(run));
    const targeted = selectStartingTarget(state, targetId);
    const magazine: VolleyInput['magazine'] = weak ? ['standard'] : decisionMagazine(targeted, kit, 'P5', runEra(run));
    inputs.push({ targetId, magazine });
    state = [...resolveLabVolley(targeted, magazine, kit, runEra(run))].at(-1)!.state;
  }
  if (expectedTriggers !== undefined) expect(state.stats.activations.lightweightBarrel).toBe(expectedTriggers);
  return finishFight(run, id, inputs, run.revision);
}

function reward(r: RunState) {
  const options = ammoOptions(r);
  const offer = options.find(o => o.effect.kind === 'ammo' &&
    ['reinforced', 'follow_up', 'finisher', 'wounding_round', 'serrated_round', 'split_round'].includes(o.effect.round));
  return offer ? takeOffer(r, offer.id, r.revision) : step(r);
}
function shopping(r: RunState) {
  if (r.depth === 1) return gear(sell(r));
  if (r.depth === 4) return gear(sell(reroll(r)));
  return improve(reroll(r));
}

describe('무한 층 생성', () => {
  it('100개 층과 100만 층을 독립적으로 생성하며 유효한 편성과 고유 식별자를 유지한다', () => {
    const ids = new Set<string>();
    const formations = new Set<string>();
    for (const floor of [...Array.from({ length: 100 }, (_, i) => i + 1), 1_000_000]) {
      const row = generateFloor('배치', floor);
      expect(row).toEqual(generateFloor('배치', floor));
      expect(row.map(e => e.kind)).toEqual(['normal','normal','normal','danger','normal','danger','normal','boss']);
      expect(row.reduce((sum, e) => sum + combatCredits({ ...e, appliedMutationIds: [] }, true).totalCredits, 0)).toBe(20);
      expect(new Set(row.map(e => e.stage.id)).size).toBe(8);
      const group = row[7]!.stage.enemies;
      formations.add(group.map(e => e.archetype).join());
      expect(group[0]).toMatchObject({ archetype: 'colossus', hp: Math.round(460 * (100 + 20 * (floor - 1)) / 100) });
      for (const { id, stage } of row) {
        expect(validStage(stage), stage.id).toBe(true);
        for (const key of [id, ...stage.enemies.map(e => e.id)]) {
          expect(ids.has(key)).toBe(false);
          ids.add(key);
        }
      }
    }
    expect(formations.size).toBeGreaterThan(2);
    expect(boss.enemies[0]!.hp).toBe(460);
    expect(chooseStage([boss], new Set([boss.id]), '소진', [boss])).toBe(boss);
    expect(chooseStage([], new Set(), '빈 후보', singles)).toBeDefined();
    expect([1, 2, 3, 10].map(f => floorHp(100, f))).toEqual([100, 120, 140, 280]);
    expect([8, 9, 12, 16, 17].map(positionLabel)).toEqual(['1-8','2-1','2-4','2-8','3-1']);
    expect([floorAt(8000000), positionAt(8000000)]).toEqual([1000000, 8]);
  });

  it('모든 전장의 시작 대형을 2m 뒤로 옮기고 다음 층에서도 누적하지 않는다', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 24; i++) {
      const floor = i % 2 + 1;
      const seed = '거리-' + i;
      const original = generateFloor(seed, floor, Infinity);
      const shifted = generateFloor(seed, floor, 1, Infinity);
      for (const { stage } of original) {
        seen.add(stage.id);
        for (const enemy of stage.enemies) enemy.position.z += 2;
      }
      expect(shifted).toEqual(original);
    }
    expect(seen).toEqual(new Set(RUN_ENCOUNTERS.map(stage => stage.id)));
    expect(boss.enemies[0]!.position.z).toBe(8);
    expect(generateFloor('거리', 2, 9)).toEqual(generateFloor('거리', 2));
  });

  it('체력 보정은 변이 전에 한 번만 적용하고 소환·분열은 자기 기본 체력을 쓴다', () => {
    const stage = generateFloor('자식', 3)[0]!.stage;
    stage.enemies = [{ ...stage.enemies[0]!, position: { x: 0, z: 8 }, hp: 140, archetype: 'broodmother' }];
    const state = startLabEncounter(stage, {}, undefined, 5, ['carapace', 'overgrowth', 'division', 'undying']);
    expect(state.enemies[0]).toMatchObject({ hp: 175, maxHp: 175, shield: 8 });
    const turn = [...resolveLabVolley(state, ['standard'])].at(-1)!.state;
    expect(turn.enemies[1]).toMatchObject({ origin: 'summon', hp: 61, maxHp: 61, shield: 8 });
    turn.enemies[0]!.hp = 1;
    const next = [...resolveLabVolley(turn, ['standard', 'standard'])].at(-1)!.state;
    expect(next.enemies.find(e => e.origin === 'division')).toMatchObject({ hp: 21, maxHp: 21, shield: 8 });
    expect(next.enemies[0]).toMatchObject({ hp: 1, maxHp: 175 });
    expect(state.enemies[0]!.hp).toBe(175);
  });

  it('모든 현행 장비가 실제 상점에 나오고 보유품과 퇴역 장비는 나오지 않는다', () => {
    const bag = { ...newRun(), ownedAmmo: Object.fromEntries(currentRounds.map(id => [id, 1])) };
    expect(eligibleRunAttachment(newRun(), 'matchBarrel')).toBe(false);
    expect(eligibleRunAttachment({ ...newRun(), ownedAmmo: { fork_round: 1 } }, 'matchBarrel')).toBe(false);
    expect(eligibleRunAttachment({ ...newRun(), ownedAmmo: { split_round: 1 } }, 'matchBarrel')).toBe(true);
    for (const retired of ['uvFlashlight', 'irFlashlight', 'enhancedExtendedMagazine'] as const)
      expect(eligibleRunAttachment(bag, retired)).toBe(false);
    const seen = new Set<string>();
    for (let i = 0; i < 2000; i++) {
      const offer = shopOffers('획득', 'encounter-1', i, bag)[2]!;
      if (offer.effect.kind !== 'attachment') throw Error();
      seen.add(offer.effect.item);
    }
    expect(seen).toEqual(new Set(ATTACHMENT_ORDER));
    expect(shopOffers('획득', 'encounter-1', 0, { ...bag, ownedAttachments: ATTACHMENT_ORDER })[2]!.effect.kind).toBe('unavailable');
  });
});

describe('상점과 층 전환의 원장', () => {
  it('새 작전의 경량 총열 진열·구매·강화와 교전 재생에 같은 판본을 사용한다', () => {
    const first = reward(confirm(play(enter(newRun()))));
    expect(first.offers[2]).toMatchObject({ price: 3, name: '경량 총열', effect: { item: 'lightweightBarrel' } });
    expect(first.offers[2]!.detail).toContain('다음 공격탄 첫 타격 피해 +6');
    const bought = roundTrip(gear(sell(first)));
    const second = reward(confirm(play(enter(step(bought)))));
    const active = roundTrip(enter(step(second)));
    const result = roundTrip(play(active));
    expect(result.log.at(-1)).toMatchObject({ type: 'fight', result: { details: { damage: { direct: 187 } } } });
    expect(readRun({ getItem: () => JSON.stringify({ ...result, version: 14 }) })).toBeNull();
    const shop = reward(confirm(result));
    expect(offersScreen(shop, 'upgrade')).toContain('첫 타격 피해 +6 → +9');
    const upgraded = roundTrip(improve(shop));
    expect(upgraded).toMatchObject({ version: 19, credits: shop.credits - 3, attachmentLevels: { lightweightBarrel: 1 } });
    const stored = roundTrip(setEquipment(upgraded, upgraded.revision, 'barrel', null));
    expect(offersScreen(stored, 'upgrade')).toContain('첫 타격 피해 +9');
    expect(combatLoadout(stored).levels).toEqual({});
    const back = roundTrip(setEquipment(stored, stored.revision, 'barrel', 'lightweightBarrel'));
    expect(combatLoadout(back).levels).toEqual({ lightweightBarrel: 1 });
    const final = roundTrip(play(enter(step(back)), false, 1));
    expect(final.phase).toBe('death');
    expect(final.log.at(-1)).toMatchObject({ type: 'fight', result: { details: { damage: { direct: 301 } } } });
  });

  it('기존 키의 압축 원장·장비·단계를 보존하고 새 작전에서만 판본을 바꾼다', () => {
    let run = shopping(reward(confirm(play(enter(oldRun(14))))));
    for (let i = 0; i < 256; i++) run = setEquipment(run, run.revision, 'barrel', i % 2 ? 'lightweightBarrel' : null);
    for (let i = 0; i < 2; i++) run = shopping(reward(confirm(play(enter(step(run))))));
    const old = storage();
    expect(writeRun(run, old)).toBe(true);
    const raw = old.getItem(RUN_SAVE_KEY)!;
    expect(JSON.parse(raw).blocksV1).toHaveLength(1);
    const store = storage();
    store.setItem(V14_SAVE_KEY, raw);
    const restored = readRun(store)!;
    expect(restored).toEqual(run);
    expect(offersScreen(restored, 'upgrade')).toContain('단일 타격 피해 +3');
    const next = enter(step(restored));
    expect(writeRun(next, store)).toBe(true);
    expect(readRun(store)).toEqual(next);
    expect(runEra(next)).toBe('v14');
    expect(writeRun(newRun(), store)).toBe(true);
    expect(runEra(readRun(store)!)).toBe('v23');
    expect(store.getItem(V14_SAVE_KEY)).toBe(raw);
  });

  it('v14의 1-8과 2-8 정산을 한 번씩 재생하고 보스 상점의 강화와 초동 탄창을 다음 교전에 적용한다', () => {
    let run: RunState = { ...oldRun(14), activeMs: 32541 };
    for (let depth = 1; depth <= 16; depth++) {
      const entry = run;
      expect(entry).toMatchObject({ depth, phase: 'entry', instanceId: '작전-검증', seed: '무한-46', activeMs: 32541 });
      const bossFight = depth % 8 === 0;
      const active = enter(entry);
      const result = play(bossFight ? roundTrip(active) : active);
      expect(result.phase).toBe('results');
      const fight = result.log.at(-1)!;
      if (fight.type !== 'fight') throw Error();
      expect(result.credits).toBe(entry.credits + (bossFight ? 4 : [4, 6].includes(positionAt(depth)) ? 3 : 2));
      if (!bossFight) {
        expect(result.hp).toBe(entry.hp - fight.result.damageTaken);
        expect(fight.result.healing).toBeUndefined();
        expect(confirm(result).phase).toBe('reward');
        run = step(shopping(reward(confirm(result))));
        continue;
      }
      expect(fight.result.turns).toBeGreaterThan(1);
      expect(fight.result.healing).toBe(depth === 8 ? 18 : 40);
      expect(result.hp).toBe(depth === 8 ? 100 : 98);
      expect(result.progression?.reward).toEqual([]);
      expect(summaryScreen(result)).toContain('층 클리어');
      if (depth === 8) {
        const historyStore = storage();
        expect(writeRun(result, historyStore)).toBe(true);
        expect(writeRun(createRun('다음 작전'), historyStore)).toBe(true);
        expect(newOperationScreen(false, '', readRunHistory(readRun(historyStore), historyStore))).toContain('<strong>1-8</strong>');
      }
      expect(step(result)).toBe(result);
      expect(finishFight(result, fight.encounterId, fight.volleys, result.revision)).toBe(result);
      const shop = roundTrip(confirm(roundTrip(result)));
      expect(confirm(shop)).toBe(shop);
      expect(shop).toMatchObject({ phase: 'shop', upgradesUsed: 0, hp: result.hp, credits: result.credits });
      expect(offersScreen(shop)).toContain('다음 층으로');
      const upgraded = roundTrip(improve(shop));
      const level = depth === 8 ? 4 : 11;
      expect(upgraded).toMatchObject({ credits: result.credits - 3, upgradesUsed: 1, attachmentLevels: { lightweightBarrel: level } });
      const refresh = reroll(upgraded);
      expect(improve(refresh)).toBe(refresh);
      expect(refresh.offers).toEqual(reroll(shop).offers);
      run = roundTrip(step(refresh));
      expect(run).toMatchObject({ credits: upgraded.credits, hp: upgraded.hp, ownedAmmo: shop.ownedAmmo,
        capacity: shop.capacity, catalysts: shop.catalysts, attachments: shop.attachments, depth: depth + 1, encounters: depth });
      const next = enter(run);
      const kit = combatLoadout(next);
      const stage = currentEncounter(next).stage;
      const game = new CombatController({ version: 1, stage, build: { version: 1, id: 'run', name: '작전', purpose: '',
        weapon: 'p220', ownedAmmo: next.ownedAmmo, magazine: [], attachments: kit } }, () => {}, next.hp, [], runEra(next));
      expect(game.slots).toHaveLength(6);
      expect(game.state).toMatchObject({ weaponHeat: 0, remainingAmmo: next.ownedAmmo, turns: 0 });
      expect(game.setLevel('lightweightBarrel', 99)).toBe(false);
      expect(game.loadRecipe(Array(6).fill('standard'))).toBe(true);
      const preview = game.preview();
      expect(preview[0]).toMatchObject({ shot: { damage: depth === 8 ? 14 : 21 } });
      vi.useFakeTimers();
      try {
        while (game.state.phase === 'planning') {
          const expected = game.preview();
          expect(game.fire()).toBe(true);
          vi.runAllTimers();
          expect(game.frames).toEqual(expected);
        }
        const resim = roundTrip(finishFight(next, currentEncounter(next).id, game.history, next.revision));
        expect(resim.log.at(-1)).toMatchObject({ result: { hp: game.state.playerHp, details: { damage: game.state.stats.damage } } });
      } finally { vi.useRealTimers(); }
    }
    expect(run.depth).toBe(17);
    const death = roundTrip(play(enter(run), true));
    expect(death).toMatchObject({ hp: 0, phase: 'death', encounters: 16, credits: run.credits, depth: 17 });
    expect(summaryScreen(death)).toContain('도달 3-1');
    expect(summaryScreen(death)).toContain('성채수 처치 2회');
    const store = storage();
    writeRun(death, store);
    expect(readRunHistory(readRun(store, true), store)).toEqual([{ instanceId: death.instanceId, seed: death.seed, clearedDepth: 16 }]);
    expect(newOperationScreen(false, '', readRunHistory(readRun(store, true), store))).toContain('<strong>2-8</strong>');
    writeRun(createRun(death.seed, 'LOCAL', '다음 작전'), store);
    expect(bestPosition(store)).toBe(17);
    expect(readRunHistory(readRun(store, true), store)).toEqual([{ instanceId: death.instanceId, seed: death.seed, clearedDepth: 16 }]);
    expect(readRun(store)).toMatchObject({ attachmentLevels: {}, credits: 0, upgradesUsed: 0, depth: 1, encounters: 0 });
  });

  it.each([[35,75], [85,100], [100,100]])('v15 보스 승리 체력 %i → %i, 패배는 보상과 회복 없음', (hp, expected) => {
    const run = oldRun(15);
    run.depth = 8;
    run.hp = hp;
    run.credits = 11;
    run.catalysts = 3;
    run.ownedAttachments = ['pistolScope'];
    run.attachments = { optic: 'pistolScope' };
    run.attachmentLevels = { pistolScope: 500 };
    const won = play(enter(run));
    expect(won).toMatchObject({ hp: expected, credits: 15, phase: 'results' });
    expect(step(confirm(won))).toMatchObject({ hp: expected, catalysts: 3, credits: 15, depth: 9 });
    run.attachments = {};
    const lost = play(enter(run), true);
    expect(lost).toMatchObject({ hp: 0, credits: 11, phase: 'death' });
    expect(step(lost)).toBe(lost);
    expect(confirm(lost)).toBe(lost);
  });

  it('v14의 교체·취소·보관·재장착·다음 방문 및 중복 제출을 검사한다', () => {
    let run: RunState = oldRun(14);
    for (let i = 1; i < 8; i++) run = step(shopping(reward(confirm(play(enter(run))))));
    const shop = confirm(play(enter(run)));
    expect(shop.credits).toBe(5);
    const before = structuredClone(shop);
    expect(upgradePreview(shop, 'lightweightBarrel')).toEqual({ level: 3, cost: 3, remaining: 1, reason: '' });
    expect(offersScreen(shop, 'upgrade')).toContain('단일 타격 피해 +5 → +6');
    expect(shop).toEqual(before);
    for (const bad of [run, { ...shop, credits: 2 }, { ...shop, pending: { offerId: '교환 중' } }]) expect(improve(bad)).toBe(bad);
    expect(improve(shop, 'pistolScope')).toBe(shop);
    for (const id of ['tacticalMagazine','extendedMagazine','lightweightMagazine','openingExtendedMagazine'] as const) {
      const forged = { ...shop, ownedAttachments: [id] };
      expect(improve(forged, id)).toBe(forged);
    }
    const bought = roundTrip(gear(reroll(shop)));
    expect(bought).toMatchObject({ credits: 1, attachments: { barrel: 'lightweightBarrel' },
      attachmentLevels: { lightweightBarrel: 3, matchBarrel: 0 } });
    const next = reward(confirm(play(enter(step(bought)))));
    const upgraded = roundTrip(improve(next, 'matchBarrel'));
    expect(upgraded.credits).toBe(0);
    expect(upgraded.attachments.barrel).toBe('lightweightBarrel');
    expect(combatLoadout(upgraded).levels).toEqual({ lightweightBarrel: 3 });
    expect(upgradeAttachment(upgraded, 'matchBarrel', next.revision)).toBe(upgraded);
    expect(upgradeAttachment(next, 'matchBarrel', next.revision - 1)).toBe(next);
    const swap = roundTrip(setEquipment(upgraded, upgraded.revision, 'barrel', 'matchBarrel'));
    expect(combatLoadout(swap).levels).toEqual({ matchBarrel: 1 });
    const back = roundTrip(setEquipment(swap, swap.revision, 'barrel', 'lightweightBarrel'));
    expect(back.attachmentLevels).toEqual({ lightweightBarrel: 3, matchBarrel: 1 });
    expect(improve(back)).toBe(back);
    const forgedLog = structuredClone(back);
    const action = forgedLog.log.find(a => a.type === 'upgrade')!;
    action.cost = 0;
    for (const data of [forgedLog, { ...back, upgradesUsed: 0 }, { ...back, attachmentLevels: {} },
      { ...back, placementSince: 1 }, { ...back, scheduleGeneration: 'linear-12' }]) {
      expect(readRun({ getItem: () => JSON.stringify(data) })).toBeNull();
    }
  });

  it('v13 기존 진열에서 개량형 확장 탄창을 구매한 뒤 매 턴 5발을 유지하고 원문을 보존한다', () => {
    const active = enter(createRun('보존-14', 'LOCAL', '이전', 'linear-12'));
    const result = finishFight(active, 'encounter-1', [
      { targetId: 'e1', magazine: ['reinforced', 'reinforced', 'standard', 'standard'] },
      { targetId: 'e1', magazine: ['standard', 'standard', 'standard', 'standard'] },
    ], active.revision);
    const post = confirm(result);
    const shop = takeOffer(post, '1/reward/wounding_round', post.revision);
    const store = storage();
    const raw = JSON.stringify(shop);
    store.setItem(V13_SAVE_KEY, raw);
    let restored = readRun(store)!;
    expect(restored.offers[2]).toMatchObject({ name: '개량형 확장 탄창', price: 5 });
    expect(offersScreen(restored)).toContain('개량형 확장 탄창');
    expect(offersScreen(restored)).not.toContain('부착물 강화');
    restored = removeOwnedAmmo(restored, restored.revision, 'sell', 'reinforced', 2);
    restored = removeOwnedAmmo(restored, restored.revision, 'sell', 'wounding_round', 1);
    const equipped = gear(restored);
    expect(equipped.attachments.magazine).toBe('enhancedExtendedMagazine');
    expect(improve(equipped, 'enhancedExtendedMagazine')).toBe(equipped);
    const next = enter(step(equipped));
    const volleys = Array.from({ length: 3 }, () => ({ targetId: 'e1', magazine: Array(5).fill('standard') }));
    const won = finishFight(next, 'encounter-2', volleys, next.revision);
    expect(won).toMatchObject({ phase: 'results', hp: 100, version: 13, scheduleGeneration: 'linear-12' });
    expect(writeRun(won, store)).toBe(true);
    expect(readRun(store)).toEqual(won);
    expect(store.getItem(V13_SAVE_KEY)).toBe(raw);
  });

  it('최고 도달만 저장할 수 없을 때도 작전을 확정하고 다음 시작에 기록을 복구한다', () => {
    const run = step(shopping(reward(confirm(play(enter(newRun()))))));
    const store = storage();
    const limited = { ...store, setItem(key: string, value: string) {
      if (key === BEST_KEY) throw Error('최고 기록 저장 공간 부족');
      store.setItem(key, value);
    } };
    expect(writeRun(run, limited)).toBe(true);
    expect(readRun(store)).toEqual(run);
    expect(bestPosition(store)).toBe(0);
    expect(writeRun(newRun(), store)).toBe(true);
    expect(bestPosition(store)).toBe(2);
  });

  it('같은 시드로 새 작전을 반복해도 이전 작전을 각각 보관하고 저장 실패 시 중복하지 않는다', () => {
    const first = createRun('12345', 'LOCAL', '첫 작전');
    const second = createRun(first.seed, 'LOCAL', '두 번째 작전');
    const third = createRun(first.seed, 'LOCAL', '세 번째 작전');
    const store = storage();
    expect(first.schedule).toEqual(second.schedule);
    expect(writeRun(first, store)).toBe(true);
    expect(readRunHistory(first, store)).toEqual([]);
    const limited = { ...store, setItem(key: string, value: string) {
      if (key === RUN_HISTORY_KEY) throw Error('기록 저장 실패');
      store.setItem(key, value);
    } };
    expect(writeRun(second, limited)).toBe(false);
    expect(readRun(store)).toEqual(first);
    const failedReplacement = { ...store, setItem(key: string, value: string) {
      if (key === RUN_SAVE_KEY) throw Error('작전 저장 실패');
      store.setItem(key, value);
    } };
    expect(writeRun(second, failedReplacement)).toBe(false);
    expect(readRunHistory(readRun(store), store)).toEqual([]);
    expect(writeRun(second, store)).toBe(true);
    expect(writeRun(third, store)).toBe(true);
    expect(readRunHistory(readRun(store), store)).toEqual([
      { instanceId: second.instanceId, seed: first.seed, clearedDepth: 0 },
      { instanceId: first.instanceId, seed: first.seed, clearedDepth: 0 },
    ]);
  });

  it('패배한 조우 직전까지 기록하고 기존 층 기록도 보존한다', () => {
    let run = oldRun(14);
    for (let i = 0; i < 3; i++) run = step(shopping(reward(confirm(play(enter(run))))));
    const death = roundTrip(play(enter(run), true));
    expect(death).toMatchObject({ phase: 'death', depth: 4, encounters: 3 });
    const store = storage();
    const legacy = { instanceId: '이전 작전', seed: '이전 시드', floor: 2 };
    const older = Array.from({ length: 10 }, (_, i) => ({ instanceId: `과거-${i}`, seed: '과거 시드', floor: 1 }));
    store.setItem(RUN_HISTORY_KEY, JSON.stringify([legacy, ...older]));
    expect(readRunHistory(null, store)).toEqual([legacy, ...older.slice(0, 9)]);
    expect(writeRun(death, store)).toBe(true);
    const records = readRunHistory(readRun(store, true), store);
    expect(records).toEqual([{ instanceId: death.instanceId, seed: death.seed, clearedDepth: 3 }, legacy, ...older.slice(0, 8)]);
    expect(JSON.parse(store.getItem(RUN_HISTORY_KEY)!)).toEqual(records);
    const screen = newOperationScreen(false, '', records);
    expect(screen).toContain('<strong>1-3</strong>');
    expect(screen).toContain('<strong>2층 도달</strong>');
    const replacement = createRun('다음 시드');
    expect(writeRun(replacement, store)).toBe(true);
    expect(readRunHistory(readRun(store), store)).toEqual(records);
    expect(writeRun(createRun('세 번째 시드'), store)).toBe(true);
    expect(newOperationScreen(false, '', readRunHistory(readRun(store), store))).toContain('<strong>1-0</strong>');
  });

  it('새 작전을 반복해도 최근 10개만 저장하고 가장 최근의 기록부터 순번을 부여한다', () => {
    const store = storage();
    for (let i = 1; i <= 12; i++) expect(writeRun(createRun('반복 시드', 'LOCAL', `작전-${i}`), store)).toBe(true);
    const records = readRunHistory(readRun(store), store);
    expect(records.map(record => record.instanceId)).toEqual(Array.from({ length: 10 }, (_, i) => `작전-${11 - i}`));
    expect(JSON.parse(store.getItem(RUN_HISTORY_KEY)!)).toEqual(records);
    const failedReplacement = { ...store, setItem(key: string, value: string) {
      if (key === RUN_SAVE_KEY) throw Error('작전 저장 실패');
      store.setItem(key, value);
    } };
    expect(writeRun(createRun('실패한 작전'), failedReplacement)).toBe(false);
    expect(readRunHistory(readRun(store), store)).toEqual(records);
    expect(JSON.parse(store.getItem(RUN_HISTORY_KEY)!)).toEqual(records);
    const screen = newOperationScreen(false, '', records);
    expect([...screen.matchAll(/class="history-order">(\d+)</g)].map(match => Number(match[1])))
      .toEqual(Array.from({ length: 10 }, (_, i) => i + 1));
  });

  it('연속 저장 시 완료한 구간은 직렬화하지 않고 변경된 구간만 다시 검증한다', () => {
    let run = shopping(reward(confirm(play(enter(newRun())))));
    for (let i = 0; i < 520; i++) run = setEquipment(run, run.revision, 'barrel', i % 2 ? 'lightweightBarrel' : null);
    const store = storage();
    expect(writeRun(run, store)).toBe(true);
    const next = step(run);
    const stringify = vi.spyOn(JSON, 'stringify');
    let blocks: number;
    try {
      writeRun(next, store);
      blocks = stringify.mock.calls.filter(([arg]) => Array.isArray(arg) && arg.length === 256).length;
    } finally { stringify.mockRestore(); }
    expect(blocks).toBe(0);
    expect(readRun(store)).toEqual(next);
    const changed = { ...next, log: next.log.slice() };
    changed.log[10] = { ...changed.log[10]!, atRevision: -1 };
    expect(writeRun(changed, store)).toBe(true);
    expect(readRun(store)).toBeNull();
  });

  it('긴 원장을 구간별로 저장하고 중간 손상이나 쓰기 실패 시 유효한 저장을 보존한다', () => {
    let run = shopping(reward(confirm(play(enter(newRun())))));
    for (let i = 0; i < 520; i++) run = setEquipment(run, run.revision, 'barrel', i % 2 ? 'lightweightBarrel' : null);
    const store = storage();
    expect(writeRun(run, store)).toBe(true);
    const raw = store.getItem(RUN_SAVE_KEY)!;
    const data = JSON.parse(raw);
    expect(data.blocksV1).toHaveLength(2);
    expect(readRun(store)).toEqual(run);
    data.blocksV1[0] = data.blocksV1[1];
    expect(readRun({ getItem: () => JSON.stringify(data) })).toBeNull();
    expect(writeRun(step(run), { ...store, setItem() { throw Error(); } })).toBe(false);
    expect(store.getItem(RUN_SAVE_KEY)).toBe(raw);
    const full = { ...store, setItem(key: string, value: string) {
      if (key === RUN_SAVE_KEY) throw Error('공간 부족');
      store.setItem(key, value);
    } };
    expect(writeRun(step(run), full)).toBe(false);
    expect(bestPosition(store)).toBe(run.depth);
    expect(readRun(store)).toEqual(run);
  });
});
