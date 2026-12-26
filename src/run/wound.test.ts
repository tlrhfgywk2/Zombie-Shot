import { expect, it } from 'vitest';
import { bossVolley } from '../simulation/BossPolicy';
import { playFourStep } from '../simulation/FourEncounterPolicy';
import { acknowledgeResults, commitVolley, createV25Operation, createV24Operation, currentEncounter,
  encounterDeckSeed, enterEncounter, replayFight, type RunState } from './campaign';
import { addTurn, beginAttempt, committed, newReport, observedTurn } from './debug/report';
import { sixFixture } from './debug/sixFixture';
import { verifyFailure } from './debug/verify';
import { readRun, verifyDeckLog } from './save';

const restore = (run: RunState) => readRun({ getItem: () => JSON.stringify(run) }, true, 'deck', 25);
const fixture = () => sixFixture(21, 'shot-0', 'wound', 6);
const replay = (run: RunState) => replayFight(run, currentEncounter(run).id, run.inFlight ?? [], run.revision)!.state;

it('새 판본 25는 즉시 F2를 사용하고 판본 24와 기존 교전은 고정 감소를 유지한다', () => {
  const fresh = createV25Operation('경계');
  expect(fresh.f2WoundSince).toBe(0);
  expect(encounterDeckSeed(createV24Operation('경계'))?.legacyFixedWounds).toBe(true);
  const entry = playFourStep(fresh);
  delete entry.f2WoundSince;
  const resumed = restore(entry)!;
  expect(resumed).toEqual({ ...entry, f2WoundSince: entry.revision });
  expect(replay(resumed).legacyFixedWounds).toBe(true);
  const settled = playFourStep(resumed);
  expect(restore(settled)).toEqual(settled);
  expect(encounterDeckSeed(settled)?.legacyFixedWounds).toBeUndefined();
  for (const bad of [-1, 0.5, resumed.revision + 1, NaN]) expect(restore({ ...resumed, f2WoundSince: bad })).toBeNull();
});

it('이관 전에 저장한 보스전은 재저장 후에도 끝까지 같은 상처 규칙으로 검증한다', () => {
  const initial = fixture();
  const id = currentEncounter(initial).id;
  const current = enterEncounter(initial, id, 0, 0);
  const first = bossVolley(replay(current), 'order');
  const fresh = commitVolley(current, id, first, 1);
  expect(replay(fresh).enemies[0]!.wound).toBe(4);
  const old = { ...fresh };
  delete old.f2WoundSince;
  let active = verifyDeckLog(initial, structuredClone(old))!;
  expect(active.f2WoundSince).toBe(2);
  expect(replay(active).enemies[0]!.wound).toBe(6);
  while (active.phase === 'combat' && active.revision < 15) {
    const state = replay(active);
    expect(state.legacyFixedWounds).toBe(true);
    const next = commitVolley(active, id, bossVolley(state, 'order'), active.revision);
    expect(next).not.toBe(active);
    expect(verifyDeckLog(initial, structuredClone(next))).toEqual(next);
    active = next;
  }
  expect(active.phase).toBe('results');
  expect(verifyDeckLog(initial, { ...active, f2WoundSince: 0 })).toBeNull();
  const historical = structuredClone(active);
  delete historical.f2WoundSince;
  expect(verifyDeckLog(initial, historical)).toEqual({ ...active, f2WoundSince: active.revision });
  const entry = acknowledgeResults(active, active.revision);
  const abyss = enterEncounter(entry, currentEncounter(entry).id, 0, entry.revision);
  expect(replay(abyss).legacyFixedWounds).toBeUndefined();
  expect(verifyDeckLog(initial, structuredClone(abyss))).toEqual(abyss);
});

it.each([false, true])('과거 사망 보고서와 이관 후 다시 연 보스전의 입력을 검증한다 (재개 %s)', resumed => {
  const initial = fixture();
  const id = currentEncounter(initial).id;
  let active = enterEncounter(initial, id, 0, 0);
  delete active.f2WoundSince;
  if (resumed) {
    active = commitVolley(active, id, bossVolley(replay(active), 'order'), active.revision);
    active = verifyDeckLog(initial, active)!;
    active = commitVolley(active, id, bossVolley(replay(active), 'order'), active.revision);
  }
  const report = newReport(active, 'LOCAL', resumed);
  beginAttempt(report, active);
  for (let i = 0; i < 15 && active.phase === 'combat'; i++) {
    const state = replay(active);
    const card = state.deck!.hand.at(-1)!;
    const input = state.turns < 2 ? bossVolley(state, 'order')
      : { targetId: state.targetId, turn: state.turns, magazine: [card.round], copyIds: [card.id] };
    replayFight(active, id, [...active.inFlight ?? [], input], active.revision, 'current', (start, choice, frames) => {
      if (i === 0 || choice === input) addTurn(report.attempts[0]!,
        observedTurn(start, choice, frames, choice.magazine.map((_, index) => index)));
    });
    active = commitVolley(active, id, input, active.revision);
    committed(report, active);
  }
  expect(active.phase).toBe('death');
  expect(verifyFailure(JSON.parse(JSON.stringify(report)))).toContain('사망 교전 일치');
});
