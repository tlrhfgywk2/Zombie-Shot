import { expect, it } from 'vitest';
import { resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import { playFourStep } from '../simulation/FourEncounterPolicy';
import { combatLoadout, createOperation, currentEncounter, encounterDeckSeed, finishFight, takeOffer } from './campaign';
import { RUN_VERSION } from './content';
import { addTurn, beginAttempt, committed, newReport, observedTurn } from './debug/report';
import { verifyFailure } from './debug/verify';
import { guideMarkup } from './FieldGuide';
import { kit } from './RunScreens';
import { readRun, readRunHistory, storageKeys, writeRun } from './save';
import previous from './fixtures/v21-furnace.json';
import previousReport from './fixtures/v21-furnace-report.json';

it('c05e738의 소각로 사망 원장을 보존하고 같은 시드와 입력을 새 범위로 재생한다', () => {
  const map = new Map([[storageKeys('deck', 21).save, JSON.stringify(previous)]]);
  const storage = { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => map.set(k, v) };
  map.set(storageKeys('deck', 21).history, JSON.stringify([{
    instanceId: previous.instanceId, seed: previous.seed, version: 21, generation: previous.generation, clearedDepth: 1,
  }]));
  const old = readRun(storage, true, 'deck', 21)!;
  expect(old).toEqual(previous);
  expect(verifyFailure(JSON.parse(JSON.stringify(previousReport)))).toContain('사망 교전 일치');
  const fight = old.log.at(-1)!;
  if (fight.type !== 'fight') throw Error('사망 교전 누락');
  expect(fight.result.details!.damage.explosion).toBe(39);
  expect(kit(old)).toContain('전장의 모든 생존 감염체');
  expect(guideMarkup('ammo', 'deck', true, false)).not.toContain('앞뒤 1칸');

  let run = createOperation(old.seed, 'LOCAL', '새 작전');
  for (let step = 0; step < 3; step++) run = playFourStep(run);
  const offer = run.offers.find(o => o.effect.kind === 'ammo' && o.effect.round === 'dispersal')!;
  run = takeOffer(run, offer.id, run.revision);
  for (let step = 0; step < 3; step++) run = playFourStep(run, [2, 1]);
  expect(run.schedule).toEqual(old.schedule);
  expect(run.log).toEqual(old.log.slice(0, -1));
  expect(writeRun(run, storage)).toBe(true);
  const entry = readRun(storage, false, 'deck', RUN_VERSION)!;
  expect(entry).toEqual(run);
  expect(kit(entry)).toContain('앞뒤 1칸');
  expect(guideMarkup('ammo', 'deck')).toContain('앞뒤 1칸의 다른 생존 감염체마다 폭발치 +5');
  const report = newReport(entry, 'LOCAL', true);
  beginAttempt(report, entry);
  const encounter = currentEncounter(entry);
  const gear = combatLoadout(entry);
  let state = startLabEncounter(encounter.stage, entry.ownedAmmo, undefined, entry.hp,
    encounter.appliedMutationIds, 'current', gear, encounterDeckSeed(entry));
  for (const input of fight.volleys) {
    const start = selectStartingTarget(state, input.targetId);
    const frames = [...resolveLabVolley(start, input.magazine, gear, 'current', input)];
    addTurn(report.attempts[0]!, observedTurn(start, input, frames, input.magazine.map((_, i) => i)));
    state = frames.at(-1)!.state;
  }
  const death = finishFight(entry, encounter.id, fight.volleys, entry.revision);
  expect(death.phase).toBe('death');
  expect(state.stats.damage.explosion).toBe(24);
  committed(report, death);
  expect(verifyFailure(JSON.parse(JSON.stringify(report)))).toContain('사망 교전 일치');
  expect(() => verifyFailure({ ...report, version: 21 })).toThrow('불일치');
  expect(writeRun(death, storage)).toBe(true);
  expect(readRun(storage, true, 'deck')).toEqual(death);
  expect(readRun(storage, true, 'deck', 21)).toEqual(old);
  expect(readRunHistory(death, storage).map(r => r.version)).toEqual([RUN_VERSION, 21]);
});
