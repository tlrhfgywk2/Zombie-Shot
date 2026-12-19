import { describe, expect, it } from 'vitest';
import { createRun, currentEncounter, enterEncounter, finishFight, acknowledgeResults, advanceRun, runEra, type RunState, type VolleyInput } from './campaign';
import { readRun, RUN_SAVE_KEY, V15_SAVE_KEY, writeRun } from './save';
import { resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import { DEFAULT_ARENA, type EnemySetup } from '../prototype/labArena';
import { decisionMagazine, decisionTarget } from '../simulation/DecisionPolicy';
import { statusStrip, summaryScreen } from './RunScreens';
import savedV15 from './fixtures/v15-resume.json';

const memory = () => {
  const data = new Map<string, string>();
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); } };
};
const unit = (id: string, spec: Partial<EnemySetup> = {}): EnemySetup => ({
  id, order: 1, archetype: 'remnant', hp: 1, position: { x: 0, z: 8 }, ...spec,
});
function active(kind: 'normal' | 'danger' | 'boss', hp: number, enemies: EnemySetup[]) {
  const run = createRun('생존-검증');
  run.hp = hp;
  run.depth = kind === 'normal' ? 1 : kind === 'danger' ? 4 : 8;
  const encounter = currentEncounter(run);
  encounter.stage = { version: 1, id: '생존', name: '생존 시험', purpose: '', seed: 0, arena: { ...DEFAULT_ARENA }, enemies };
  return enterEncounter(run, encounter.id, 0, run.revision);
}
function finish(run: RunState, volleys: VolleyInput[]) {
  return finishFight(run, currentEncounter(run).id, volleys, run.revision);
}
function play(run: RunState) {
  const encounter = currentEncounter(run);
  const era = runEra(run);
  let state = startLabEncounter(encounter.stage, run.ownedAmmo, undefined, run.hp, encounter.appliedMutationIds, era, run.attachments);
  const volleys: VolleyInput[] = [];
  while (state.phase === 'planning' && volleys.length < 40) {
    const targetId = decisionTarget(state, 'P2', run.attachments, era);
    const selected = selectStartingTarget(state, targetId);
    const magazine = decisionMagazine(selected, run.attachments, 'P5', era);
    volleys.push({ targetId, magazine });
    state = [...resolveLabVolley(selected, magazine, run.attachments, era)].at(-1)!.state;
  }
  const result = finish(run, volleys);
  expect(result.log.at(-1)).toMatchObject({ type: 'fight', result: { hp: state.playerHp, damageTaken: state.stats.damageTaken,
    shots: state.stats.cartridges, details: { damage: state.stats.damage, kills: state.stats.kills } } });
  return result;
}

describe('v16 작전 체력·정산·저장', () => {
  it('새 작전은 정수 체력 5/5이고 실제 전투 결과와 저장 원장을 재생한다', () => {
    const run = createRun('무한-46');
    expect(run).toMatchObject({ version: 19, hp: 5, maxHp: 5 });
    expect(statusStrip(run)).toContain('max="5" value="5"');
    expect(readRun({ getItem: () => JSON.stringify({ ...run, hp: 6, maxHp: 6 }) })).toBeNull();
    const activeRun = enterEncounter(run, currentEncounter(run).id, 0, run.revision);
    const store = memory();
    expect(writeRun(activeRun, store)).toBe(true);
    expect(readRun(store)).toEqual(activeRun);
    const won = play(readRun(store)!);
    expect(won.phase).toBe('results');
    expect(writeRun(won, store)).toBe(true);
    expect(readRun(store)).toEqual(won);
    const next = advanceRun(advanceRun(acknowledgeResults(won, won.revision), won.revision + 1), won.revision + 2);
    expect(next).toMatchObject({ phase: 'entry', hp: won.hp, maxHp: 5, depth: 2 });
  });

  it.each(['normal', 'danger'] as const)('%s 승리의 실제 체력과 위험 회복을 구분한다', kind => {
    const run = active(kind, 1, [unit('e1')]);
    const result = finish(run, [{ targetId: 'e1', magazine: ['standard'] }]);
    expect(result).toMatchObject({ hp: kind === 'danger' ? 2 : 1, phase: 'results', credits: kind === 'normal' ? 2 : 3 });
    const action = result.log.at(-1)!;
    if (action.type !== 'fight') throw Error('정산 누락');
    expect(action.result.combatHp).toBe(1);
    expect(action.result.healing).toBe(kind === 'danger' ? 1 : undefined);
  });

  it.each([[1, 3], [4, 5], [5, 5]])('보스와 호위 전멸 후 체력 %i → %i, 다음 층까지 유지', (hp, healed) => {
    const run = active('boss', hp, [unit('e1', { archetype: 'colossus' }), unit('e2', { order: 2, position: { x: 3, z: 8 } })]);
    expect(finish(run, [{ targetId: 'e1', magazine: ['standard'] }])).toBe(run);
    const inputs: VolleyInput[] = [{ targetId: 'e1', magazine: ['standard', 'standard'] }];
    const result = finish(run, inputs);
    expect(result).toMatchObject({ hp: healed, phase: 'results', credits: 4, encounters: 1 });
    expect(result.log.at(-1)).toMatchObject({ result: { healing: healed - hp, shots: 2 } });
    expect(summaryScreen(result)).toContain(`체력 +${healed - hp}`);
    expect(finish(result, inputs)).toBe(result);
    const shop = acknowledgeResults(result, result.revision);
    const next = advanceRun(shop, shop.revision);
    expect(next).toMatchObject({ hp: healed, maxHp: 5, depth: 9, phase: 'entry' });
  });

  it('보스 조우의 마지막 파열낭과 동시에 사망하면 보급·회복도 미발사 탄도 없다', () => {
    const run = active('boss', 1, [unit('e1', { archetype: 'burstSac', position: { x: 0, z: 2.5 } })]);
    const inputs: VolleyInput[] = [{ targetId: 'e1', magazine: ['standard', 'reinforced'] }];
    const result = finish(run, inputs);
    expect(result).toMatchObject({ hp: 0, phase: 'death', credits: 0, encounters: 0, progression: { reward: [] } });
    expect(result.log.at(-1)).toMatchObject({ result: { hp: 0, damageTaken: 1, deathCause: 'rupture', shots: 1, details: { consumedSpecial: 0, kills: 1 } }, settlement: { totalCredits: 0 } });
    expect(summaryScreen(result)).toContain('파열낭의 사망 파열');
    expect(finish(result, inputs)).toBe(result);
    expect(acknowledgeResults(result, result.revision)).toBe(result);
  });

  it('v15 원본 키를 보존하고 재개한 전투와 다음 저장에서도 100 체력 판본을 유지한다', () => {
    const run = createRun('무한-46', 'LOCAL', '구형-검증', undefined, 15);
    const first = play(enterEncounter(run, currentEncounter(run).id, 0, run.revision));
    const reward = acknowledgeResults(first, first.revision);
    const shop = advanceRun(reward, reward.revision);
    const next = advanceRun(shop, shop.revision);
    const activeRun = enterEncounter(next, currentEncounter(next).id, 0, next.revision);
    const raw = JSON.stringify(activeRun);
    const store = memory();
    store.setItem(V15_SAVE_KEY, raw);
    expect(readRun(store)).toEqual(activeRun);
    expect(runEra(readRun(store)!)).toBe('v15');
    expect(statusStrip(readRun(store)!)).toContain('max="100" value="100"');
    const result = play(readRun(store)!);
    expect(result.maxHp).toBe(100);
    expect(writeRun(result, store)).toBe(true);
    expect(readRun(store, true)).toEqual(result);
    expect(store.getItem(V15_SAVE_KEY)).toBe(raw);
    expect(JSON.parse(store.getItem(RUN_SAVE_KEY)!).version).toBe(15);
    expect(writeRun(createRun('새 작전'), store)).toBe(true);
    expect(readRun(store)).toMatchObject({ version: 19, hp: 5, maxHp: 5 });
    expect(store.getItem(V15_SAVE_KEY)).toBe(raw);
  });

  it('개편 직전 a67c83a에서 실제로 생성한 v15 포격·기폭 원장을 그대로 읽고 이어서 정산한다', () => {
    const store = memory();
    const raw = JSON.stringify(savedV15);
    store.setItem(V15_SAVE_KEY, raw);
    const resumed = readRun(store)!;
    expect(resumed).toEqual(savedV15);
    expect(resumed).toMatchObject({ version: 15, hp: 76, maxHp: 100, depth: 3, phase: 'combat' });
    expect(resumed.log.filter(a => a.type === 'fight').at(-1)).toMatchObject({ result: { damageTaken: 24,
      details: { damage: { explosion: 10 }, hpRemoved: 115 } } });
    const result = play(resumed);
    expect(writeRun(result, store)).toBe(true);
    expect(readRun(store, true)).toEqual(result);
    expect(store.getItem(V15_SAVE_KEY)).toBe(raw);
  });
});
