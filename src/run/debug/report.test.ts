import { afterEach, describe, expect, it, vi } from 'vitest';
import { CombatController } from '../../prototype/CombatController';
import { playFourStep, playFourFight } from '../../simulation/FourEncounterPolicy';
import { quickExchange, resolveLabVolley, selectStartingTarget, startLabEncounter } from '../../prototype/labEncounter';
import { labTestSetup } from '../../prototype/labTestSetup';
import type { EnemySetup } from '../../prototype/labArena';
import { runEra, acknowledgeResults, advanceRun, combatLoadout, commitVolley, createOperation, createV27Operation, replayFight, createV20Operation, createV19Operation, createRun, currentEncounter, encounterDeckSeed,
  enterEncounter, finishFight, firstAid, type RunState } from '../campaign';
import { readPlayableRun, readRun } from '../save';
import { serializeRun } from '../saveLog';
import { addTurn, beginAttempt, boundReport, committed, describeReport, newReport, observedTurn } from './report';
import { Recorder, type Archive } from './recorder';
import { verifyFailure } from './verify';

afterEach(() => vi.useRealTimers());
function memory() {
  let data: unknown;
  return { async read() { return data; }, async write(current, failed) { data = { current, failed }; },
    async clear() { data = undefined; } } satisfies Archive;
}
function play(recorder?: Recorder, retry = false) {
  vi.useFakeTimers();
  const run = createV19Operation('회복-0');
  recorder?.attach(run, false);
  const active = enterEncounter(run, currentEncounter(run).id, 0, 0);
  recorder?.commit(run, active);
  const { stage, appliedMutationIds, id } = currentEncounter(active);
  const setup = labTestSetup({ ownedAmmo: active.ownedAmmo, attachments: combatLoadout(active), magazine: [] });
  setup.stage = stage;
  function attempt(stop = false) {
    const game = new CombatController(setup, () => {}, active.hp, appliedMutationIds, runEra(active), encounterDeckSeed(active));
    recorder?.attempt(active);
    do {
      const start = game.state;
      const card = start.deck!.hand.find(c => c.round === 'vulnerability') ?? start.deck!.hand.find(c => c.round === 'standard')!;
      game.edit(0, card.round, card.id);
      game.previewEdit(1, 'reinforced');
      const preview = game.preview();
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      recorder?.turn(active, observedTurn(start, game.history.at(-1)!, game.frames, game.committedCells));
      if (stop && game.state.playerHp! < 5) break;
    } while (game.state.phase === 'planning');
    return game.history;
  }
  if (retry) attempt(true);
  const result = finishFight(active, id, attempt(), active.revision);
  recorder?.commit(active, result);
  expect(result.phase).toBe('death');
  return result;
}

describe('개발자 실전 기록', () => {
  it('빠른 손과 이월, 약실 단독 사격의 순서와 실제 발수를 구분한다', () => {
    const initial = createOperation('보고서 이월');
    initial.perks = ['quick', 'chamber'];
    const id = currentEncounter(initial).id;
    const active = enterEncounter(initial, id, 0, 0);
    const start = replayFight(active, id, [], active.revision)!.state;
    const [a, b, c] = start.deck!.hand;
    const report = newReport(active, 'LOCAL', true);
    beginAttempt(report, active);
    const empty = { targetId: start.targetId, magazine: [], turn: 0, copyIds: [] };
    const replay = replayFight(active, id, [
      { ...empty, swapId: c!.id, loadedIds: [a!.id, b!.id] },
      { ...empty, magazine: [a!.round, b!.round], copyIds: [a!.id, b!.id], cells: [1, 3], reserveId: b!.id },
      { ...empty, turn: 1 },
    ], active.revision, runEra(active), (before, input, frames) =>
      addTurn(report.attempts[0]!, observedTurn(before, input, frames, input.cells ?? [])));
    expect(replay?.state.turns).toBe(2);
    const summary = describeReport(report);
    expect(summary).toContain('빠른 손 #' + c!.id);
    expect(summary).toContain('#' + b!.id + '(이월)');
    expect(summary).toContain('순서  약실 ');
    expect(summary.match(/발사 1\/1/g)).toHaveLength(2);
    expect(summary).not.toContain('턴 넘기기');
  });

  it('이전 약실의 지원탄도 집광과 회송 발동을 기록한다', () => {
    const run = createOperation('보고서 회송');
    run.perks = ['chamber'];
    run.standardCount = 1;
    run.ownedAmmo = { lead_round: 1 };
    run.copies = [{ id: 0, round: 'standard' }, { id: 1, round: 'lead_round' }];
    run.attachments = { grip: 'returnGrip', rail: 'focusedFlashlight' };
    run.ownedAttachments = ['returnGrip', 'focusedFlashlight'];
    const id = currentEncounter(run).id;
    const active = enterEncounter(run, id, 0, 0);
    const { targetId } = replayFight(active, id, [], active.revision)!.state;
    const report = newReport(active, 'LOCAL', false);
    beginAttempt(report, active);
    const attempt = report.attempts[0]!;
    const replay = replayFight(active, id, [
      { turn: 0, targetId, magazine: ['standard', 'lead_round'], copyIds: [0, 1], cells: [0, 1], reserveId: 1 },
      { turn: 1, targetId, magazine: ['standard'], copyIds: [0], cells: [1] },
    ], active.revision, runEra(active), (before, input, frames) =>
      addTurn(attempt, observedTurn(before, input, frames, input.cells ?? [])));
    expect(replay?.state.turns).toBe(2);
    expect(attempt.turns[1]!.fired[0]).toMatchObject({ copyId: 1, cell: null, returned: true,
      gear: expect.arrayContaining(['focusedFlashlight', 'returnGrip']) });
    expect(attempt.turns[1]!.after.retained).toEqual([1]);
    expect(describeReport(report)).toContain('회송 그립');
  });

  it.each([[27,false],[27,true],[28,false],[28,true]] as const)(
    '판본 %d에서 섬광탄을 던진 뒤 이어한 사망 교전을 첫 행동부터 한 번만 재생한다 (부식 %s)', async (version, corrosion) => {
    const store = memory();
    const opening = new Recorder('LOCAL', 'deck', Promise.resolve(store));
    const initial = (version === 27 ? createV27Operation : createOperation)('사망 기록', 'LOCAL', '투척 재개', 'deck', corrosion ? { corrosion } : undefined);
    const id = currentEncounter(initial).id;
    const entered = enterEncounter(initial, id, 0, initial.revision);
    opening.attach(initial, false);
    opening.commit(initial, entered);
    opening.attempt(entered);
    const replay = (r: RunState) => replayFight(r, id, r.inFlight ?? [], r.revision)!.state;
    const { targetId } = replay(entered);
    const throwAim = { itemId: entered.throwables![0]!.id, targetId };
    const thrown = commitVolley(entered, id, { targetId, turn: 0, magazine: [], copyIds: [], throwAim }, entered.revision);
    opening.commit(entered, thrown);
    await opening.ready();
    expect(thrown.throwables).toEqual([null, null]);
    const saved = serializeRun(thrown);
    let run = readPlayableRun({ getItem: () => saved }, false, 'deck', version)!;
    expect(run).toEqual(thrown);
    const resumed = new Recorder('LOCAL', 'deck', Promise.resolve(store));
    resumed.attach(run, true);
    resumed.attempt(run);
    for (let i = 0; i < 30 && run.phase === 'combat'; i++) {
      const state = replay(run);
      const hand = state.deck!.hand;
      const copy = hand.find(c => c.round === 'vulnerability') ?? hand.find(c => c.round === 'standard')!;
      const next = commitVolley(run, id, { targetId: state.targetId, turn: state.turns,
        magazine: [copy.round], copyIds: [copy.id], cells: [2] }, run.revision);
      expect(next.revision).toBe(run.revision + 1);
      resumed.commit(run, next);
      run = next;
    }
    expect(run.phase).toBe('death');
    await resumed.ready();
    expect(resumed.warning).toBe('');
    const restored = new Recorder('LOCAL', 'deck', Promise.resolve(store));
    await restored.ready();
    const report = restored.failed!;
    expect(report).toMatchObject({ version, resumed: true, partial: false, totals: { lost: initial.hp } });
    expect(report.attempts.map(a => a.status)).toEqual(['abandoned', 'death']);
    const last = report.attempts.at(-1)!;
    expect(last.entry).toMatchObject({ resumedTurns: 1, throwables: initial.throwables });
    expect(last.entry.experiments).toEqual(initial.experiments);
    expect(last.turns[0]).toMatchObject({ number: 1, input: { throwAim }, fired: [], after: { throwables: [null, null] } });
    expect(last.turns[1]).toMatchObject({ number: 1, fired: [{ cell: 2 }] });
    expect(last.turns[1]!.after.corroded?.length ?? 0).toBe(corrosion ? 2 : 0);
    expect(last.turns).toHaveLength(last.result!.turns + 1);
    expect(verifyFailure(report)).toContain('사망 교전 일치');
    const first = describeReport({ ...report, attempts: [{ ...last, turns: last.turns.slice(0, 2) }] });
    expect(first).toContain('섬광탄 투척 → ' + targetId);
    expect(first).not.toContain('턴 넘기기');
    last.turns[0]!.after.throwables = initial.throwables;
    expect(() => verifyFailure(report)).toThrow('1번째 행동.after.throwables');
  });

  it('두 번째 수문에서 사망하면 분기·개조·증원까지 원래 순서로 재현한다', () => {
    let run = createV20Operation('v004-0');
    for (let i = 0; i < 100 && (run.depth < 8 || run.phase !== 'combat'); i++) run = playFourStep(run);
    expect(run).toMatchObject({ depth: 8, phase: 'combat' });
    const report = newReport(run, 'LOCAL', true);
    beginAttempt(report, run);
    const attempt = report.attempts[0]!;
    expect(attempt.entry).toMatchObject({ floor: 2, slot: 4, branches: [0, 1, 1, 0] });
    expect(attempt.entry.copies!.some(c => c.mod)).toBe(true);
    const kit = combatLoadout(run);
    const { stage, id } = currentEncounter(run);
    let state = startLabEncounter(stage, run.ownedAmmo, undefined, run.hp, [], runEra(run), kit, encounterDeckSeed(run));
    const { volleys } = playFourFight(run);
    for (const input of volleys) {
      if (input.exchangeId !== undefined) state = quickExchange(state, input.exchangeId);
      const start = selectStartingTarget(state, input.targetId);
      const frames = [...resolveLabVolley(start, input.magazine, kit, runEra(run), input)];
      addTurn(attempt, observedTurn(start, input, frames, input.magazine.map((_, i) => i)));
      state = frames.at(-1)!.state;
    }
    expect(state.stats.summons).toBe(4);
    const death = finishFight(run, id, volleys, run.revision);
    committed(report, death);
    expect(verifyFailure(JSON.parse(JSON.stringify(report)))).toContain('사망 교전 일치');
    attempt.entry.branches![1] = 0;
    expect(() => verifyFailure(report)).toThrow('선택 경로 오류');
  });

  it('미리보기·재시도·저장 검증은 합산하지 않으며 실제 JSON 재생의 첫 차이를 알린다', async () => {
    const store = memory();
    const recorder = new Recorder('LOCAL', 'deck', Promise.resolve(store));
    const saved = play(recorder, true);
    expect(saved).toEqual(play());
    expect(readRun({ getItem: () => JSON.stringify(saved) }, true, 'deck')).toEqual(saved);
    await recorder.ready();
    const report = recorder.failed!;
    expect(report.attempts.map(a => [a.status, a.loss])).toEqual([['abandoned', 2], ['death', 5]]);
    expect(report.attempts[1]!.fatal).toMatchObject({ before: 1, after: 0, raw: 2, lost: 1, overkill: 1, turn: 9 });
    expect(report.totals).toMatchObject({ lost: 5, healed: 0, credits: 0, otherHp: 0 });
    expect(report.attempts[1]!.turns).toHaveLength(9);
    expect(describeReport(report)).toContain('이번 교전 마무리 전 4');
    const restored = new Recorder('LOCAL', 'deck', Promise.resolve(store));
    restored.attach(createV19Operation('다음'), false);
    await restored.ready();
    expect(verifyFailure(restored.failed!)).toContain('사망 교전 일치');
    expect(restored.current!.seed).toBe('다음');
    const modified = structuredClone(restored.failed!);
    modified.attempts[1]!.turns[2]!.after.hp = 0;
    expect(() => verifyFailure(modified)).toThrow('3턴.after.hp');
    expect(() => verifyFailure({ ...report, credits: 99 })).toThrow('보급권 불일치');
    const truncated = structuredClone(report);
    expect(boundReport(truncated, 14000)).toBe(true);
    expect(truncated.truncated).toBe(true);
    expect(truncated.attempts.at(-1)!.turns.length).toBeGreaterThanOrEqual(3);
    expect(truncated.attempts.at(-1)!.fatal).toEqual(report.attempts[1]!.fatal);
    expect(truncated.totals).toEqual(report.totals);
    expect(() => verifyFailure(truncated)).toThrow('1턴 누락');
    await restored.clear();
    expect(await store.read()).toBeUndefined();
  });

  it('저장 거부·공간 부족·손상에도 현재 실패의 메모리 내보내기가 가능하다', async () => {
    for (const archive of [Promise.reject(Error('권한')), Promise.resolve({ ...memory(),
      async read() { return { current: '{', failed: 'null' }; }, async write() { throw Error('할당량'); } })]) {
      const recorder = new Recorder('LOCAL', 'deck', archive);
      play(recorder);
      await recorder.ready();
      expect(recorder.warning).toContain('내보내세요');
      expect(verifyFailure(recorder.failed!)).toContain('9턴');
    }
  });

  it('중간 진입은 관측 시작 HP에서 위험 회복과 상점 결제만 한 번씩 합산한다', () => {
    const start: RunState = { ...createV19Operation('부분'), phase: 'combat', revision: 7, depth: 4, hp: 3 };
    const encounter = currentEncounter(start);
    encounter.appliedMutationIds = [];
    encounter.stage.enemies = [{ ...encounter.stage.enemies[0]!, archetype: 'remnant', hp: 1 }];
    const state = startLabEncounter(encounter.stage, start.ownedAmmo, undefined, 3, [], 'current', {}, encounterDeckSeed(start));
    const input = { targetId: state.targetId, magazine: ['standard'] as 'standard'[], turn: 0,
      copyIds: [state.deck!.hand.find(c => c.round === 'standard')!.id] };
    const report = newReport(start, 'LOCAL', true);
    beginAttempt(report, start);
    addTurn(report.attempts[0]!, observedTurn(state, input, [...resolveLabVolley(state, input.magazine)], [1]));
    const result = finishFight(start, encounter.id, [input], start.revision);
    const reward = acknowledgeResults(result, result.revision);
    const shop = advanceRun(reward, reward.revision);
    for (const r of [result, reward, shop, firstAid(shop, encounter.id, shop.revision)]) committed(report, r);
    expect(report.partial).toBe(true);
    expect(report.totals).toMatchObject({ healed: 2, lost: 0, credits: 2, otherHp: 0 });
    expect(report.actions.map(d => [d.hpDelta, d.creditDelta])).toEqual([[1, 3], [0, 0], [0, 0], [1, -1]]);
    expect(report.actions[1]!.offers).toHaveLength(3);
    expect(report.actions[2]!.offers.length).toBeGreaterThan(3);
    expect(report.hp).toBe(5);
  });
});

const unit = (archetype: EnemySetup['archetype'], order: number, hp = 100): EnemySetup => ({
  id: 'e' + order, order, hp, archetype, position: { x: 0, z: 0.2 }, overrides: { preparation: 0 },
});
function trace(enemies: EnemySetup[], hp: number) {
  const state = startLabEncounter({ ...labTestSetup().stage, enemies }, {}, undefined, hp);
  const input = { targetId: state.targetId, magazine: ['standard', 'standard', 'standard'] as 'standard'[] };
  return observedTurn(state, input, [...resolveLabVolley(state, input.magazine)], [0, 2, 3]);
}
it('사격 중 파열 사망은 자동 전환 이후에도 원인과 빈 칸을 보존하고 적 행동을 기록하지 않는다', () => {
  const turn = trace([unit('burstSac', 1, 1), unit('artillery', 2)], 1);
  expect(turn.incoming).toMatchObject([{ action: 'rupture', phase: 'firing', enemyId: 'e1', before: 1, after: 0 }]);
  expect(turn.fired).toHaveLength(1);
  expect(turn.switches).toEqual([{ frame: 0, from: 'e1', to: 'e2' }]);
  expect(turn.unfired).toEqual([2, 3]);
  expect(turn.actions).toHaveLength(0);
});
it('포격, 도약, 충격파와 접촉을 실제 행동 순서와 생존 여부대로 기록한다', () => {
  const turn = trace([unit('artillery', 1), unit('pouncer', 2), { ...unit('colossus', 3), initialHp: 40 }, unit('remnant', 4)], 4);
  expect(turn.incoming.map(hit => [hit.action, hit.before, hit.after, hit.raw])).toEqual([
    ['artillery', 4, 3, 1], ['leap', 3, 1, 2], ['move', 1, 0, 2],
  ]);
  for (const [type, action, raw] of [['colossus', 'shockwave', 2], ['rambeast', 'charge', 4]] as const) {
    const state = startLabEncounter({ ...labTestSetup().stage, enemies: [{ ...unit(type, 1), initialHp: 40 }] }, {}, undefined, 1);
    state.enemies[0]!.aiStep = 1;
    const input = { targetId: state.targetId, magazine: ['standard'] as 'standard'[] };
    const observed = observedTurn(state, input, [...resolveLabVolley(state, input.magazine)], [0]);
    expect(observed.incoming).toMatchObject([{ action, raw, lost: 1, after: 0 }]);
  }
});

it('v18 재고 방식에서 재개한 교전도 구 전투 판본과 새 정산 경계를 함께 재생한다', () => {
  const saved = createRun('회복-0', 'LOCAL', '이전 작전', undefined, 18);
  const active = enterEncounter(saved, currentEncounter(saved).id, 0, 0);
  const run = readPlayableRun({ getItem: () => JSON.stringify(active) }, true, 'legacy')!;
  const { stage, appliedMutationIds, id } = currentEncounter(run);
  const report = newReport(run, 'LOCAL', true);
  beginAttempt(report, run);
  let state = startLabEncounter(stage, run.ownedAmmo, undefined, run.hp, appliedMutationIds, 'v18', combatLoadout(run));
  const inputs = [];
  while (state.phase === 'planning') {
    const input = { targetId: state.targetId, magazine: ['standard'] as 'standard'[] };
    const frames = [...resolveLabVolley(state, input.magazine, combatLoadout(run), 'v18')];
    addTurn(report.attempts[0]!, observedTurn(state, input, frames, [0]));
    inputs.push(input);
    state = frames.at(-1)!.state;
  }
  const settled = finishFight(run, id, inputs, run.revision);
  committed(report, settled);
  expect(settled.phase).toBe('death');
  expect(verifyFailure(JSON.parse(JSON.stringify(report)))).toContain('사망 교전 일치');
});
