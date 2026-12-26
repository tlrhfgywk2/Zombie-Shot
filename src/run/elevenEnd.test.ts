import { expect, it } from 'vitest';
import { perkIds } from '../prototype/tactics';
import { ammo } from '../prototype/ammoCatalog';
import { resolveLabVolley, startLabEncounter } from '../prototype/labEncounter';
import { playFourStep } from '../simulation/FourEncounterPolicy';
import { acknowledgeResults, advanceRun, combatLoadout, createV24Operation, currentEncounter, encounterDeckSeed,
  finishFight, resolveModification, type RunState, type VolleyInput } from './campaign';
import { bestPosition, readRun, readRunHistory, writeRun } from './save';
import { addTurn, beginAttempt, committed, newReport, observedTurn } from './debug/report';
import { verifyFailure } from './debug/verify';
import { summaryScreen } from './RunScreens';
import { nextMutation } from './FloorMutations';

function lose(run: RunState) {
  const report = newReport(run, 'LOCAL', true);
  beginAttempt(report, run);
  const { stage, id, appliedMutationIds } = currentEncounter(run);
  const kit = combatLoadout(run);
  let state = startLabEncounter(stage, run.ownedAmmo, undefined, run.hp, appliedMutationIds, 'current', kit, encounterDeckSeed(run));
  const inputs: VolleyInput[] = [];
  while (state.phase === 'planning' && inputs.length < 30) {
    const hand = state.deck!.hand;
    const c = hand.find(c => c.round !== 'standard') ?? hand[0]!;
    const input = { targetId: state.targetId, magazine: [c.round], copyIds: [c.id], turn: state.turns };
    inputs.push(input);
    const frames = [...resolveLabVolley(state, input.magazine, kit, 'current', input)];
    addTurn(report.attempts[0]!, observedTurn(state, input, frames, [0]));
    state = frames.at(-1)!.state;
  }
  const death = finishFight(run, id, inputs, run.revision);
  committed(report, death);
  expect(verifyFailure(JSON.parse(JSON.stringify(report)))).toContain('11층');
  const forged = structuredClone(report);
  forged.attempts[0]!.entry.encounter.appliedMutationIds = [...appliedMutationIds!].reverse();
  expect(() => verifyFailure(forged)).toThrow('진입 배치');
  return death;
}

it('10층 교범·개조와 11층 마지막 교전에서 저장을 끊어도 승리·패배 기록은 하나다', () => {
  // 이 시험 프로세스에서만 표준탄 화력을 높인다. 경로와 실탄 입력, 모든 정산은 실제 원장을 거친다.
  const base = ammo.standard.base;
  Object.assign(ammo.standard, { base: 2000 });
  try {
    const map = new Map<string,string>();
    const storage = { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string,v: string) => map.set(k,v) };
    function resume(run: RunState) {
      expect(writeRun(run, storage)).toBe(true);
      const copy = readRun(storage, true, 'deck', 24)!;
      expect(copy).toEqual(run);
      return copy;
    }
    let run = createV24Operation('v004-0');
    const seen = [];
    while (run.revision < 300 && !(run.depth === 44 && run.phase === 'combat')) {
      if ((run.depth === 40 && ['results','perk','mod'].includes(run.phase)) || (run.depth === 41 && run.phase === 'entry')) {
        if (run.depth === 40 && run.phase === 'results') {
          expect(nextMutation(run)).toContain('11층');
          expect(nextMutation(run)).toContain('재생');
          expect(currentEncounter(run).appliedMutationIds).toHaveLength(9);
        }
        seen.push(run.phase);
        run = resume(run);
      }
      if (run.phase === 'combat' && run.depth === 39) {
        const exhausted = playFourStep({ ...run, perks: [...perkIds] });
        expect(exhausted).toMatchObject({ phase: 'results', manual: false, credits: run.credits });
        expect(acknowledgeResults(exhausted,exhausted.revision).phase).toBe('shop');
      }
      const next = ['shop','reward'].includes(run.phase) ? advanceRun(run,run.revision)
        : playFourStep(run,[1,run.depth >= 37 ? 2 : 1]);
      expect(next).not.toBe(run);
      const action = next.log.at(-1)!;
      if (action.type === 'enter') expect(action.appliedMutationIds).toHaveLength(Math.floor((run.depth-1)/4));
      if (action.type === 'fight') {
        expect(action.settlement.mutationBonus).toBe(0);
        if (action.kind === "elite") throw Error("이전 작전에 정예전이 등장했습니다.");
        expect(action.settlement.totalCredits).toBe({ normal: 2, danger: 2, anomaly: 0, boss: 3 }[action.kind]);
        if (action.kind !== 'boss') {
          expect(action.result.combatHp).toBe(next.hp);
          expect(action.result.healing).toBeUndefined();
        } else expect(next.hp).toBe(next.maxHp);
        if (action.kind === 'danger') expect(new Set(action.reward).size).toBe(3);
      }
      run = next;
    }
    expect(seen).toEqual(['results','perk','mod','mod','mod','entry']);
    const final = resume(run);
    expect(final).toMatchObject({ depth: 44, encounters: 43, phase: 'combat', manual: true });
    expect(currentEncounter(final).appliedMutationIds).toHaveLength(10);
    const failure = lose(final);
    expect(failure).toMatchObject({ phase: 'death', encounters: 43, depth: 44 });
    expect(readRun({ getItem: () => JSON.stringify(failure) },true,'deck',24)).toEqual(failure);
    expect(summaryScreen(failure)).toContain('교전 43회 완료');

    const win = resume(resume(playFourStep(final)));
    expect(win).toMatchObject({ phase: 'victory', encounters: 44, depth: 44, hp: 5, credits: final.credits+3, manual: false });
    expect(win.log.filter(a => a.type === 'fight')).toHaveLength(44);
    expect(win.log.at(-1)).toMatchObject({ type: 'fight', kind: 'boss', settlement: { totalCredits: 3 } });
    expect(win.perkOffers).toBeUndefined();
    expect(win.modOffers).toBeUndefined();
    expect(advanceRun(win,win.revision)).toBe(win);
    expect(acknowledgeResults(win,win.revision)).toBe(win);
    expect(resolveModification(win,win.revision,true)).toBe(win);
    expect(playFourStep(win)).toBe(win);
    expect(nextMutation(win)).toBe('');
    const screen = summaryScreen(win);
    for (const label of ['작전 성공','11층 클리어','교전 44회 완료','새 작전']) expect(screen).toContain(label);
    expect(screen).not.toMatch(/data-results|data-advance|data-continue|12층/);
    expect(readRun(storage,false,'deck',24)).toBeNull();
    expect(readRunHistory(win,storage)).toHaveLength(1);
    const next = resume(createV24Operation(final.seed,'LOCAL','다음'));
    expect(readRunHistory(next,storage)).toEqual([{ seed: final.seed, instanceId: final.instanceId, generation: 'eleven-v1', version: 24, clearedDepth: 44 }]);
    expect(bestPosition(storage,'deck',24)).toBe(44);
    expect(next.encounters).toBe(0);
  } finally { Object.assign(ammo.standard, { base }); }
}, 30000);
