import { expect, it } from 'vitest';
import { startLabEncounter } from '../prototype/labEncounter';
import { validStage } from '../prototype/labStorage';
import { spawnVitals } from '../prototype/mutations';
import { playFourStep } from '../simulation/FourEncounterPolicy';
import { currentEncounter, createOperation, enterEncounter, encounterDeckSeed, mutationLimit, finishFight, isEndless } from './campaign';
import { mutationOrder, routeOptions, RUN_VERSION, type RunEncounter } from './content';
import { ELEVEN, floorMutations } from './eleven';
import { RUN_ENCOUNTERS } from './encounters';
import { previewVitals, mutationPanel, nextMutation } from './FloorMutations';
import { readRun, storageKeys, writeRun } from './save';
import { verifyFailure } from './debug/verify';
import gate from './fixtures/v20-grid-gate.json';
import report from './fixtures/v20-grid-report.json';

// 기획 기준의 T/B를 미리 약분했다. 실전 보정 함수와 독립된 정수 나눗셈이다.
const ratios = [
  [[1,1],[403,456],[567827,833796],[98234071,150083280]],
  [[1,1],[1,1],[3221,3657],[557233,658260]],
] as const;
const oracle = (h: number, f: number, group: number) => {
  const [n,d] = ratios[f === 1 ? 0 : 1][group]!;
  return Number((2n * BigInt(h * n * (f + 9)) + BigInt(d * 10)) / BigInt(d * 20));
};
const grown = (hp: number) => Math.floor((hp * 5 + 2) / 4);
const names = ['overgrowth', 'carapace', 'regeneration', 'undying', 'hiveMind', 'absorption', 'symbiosis', 'division', 'frenzy', 'acceleration'];
const options = (seed: string, depth: number, visited: RunEncounter[] = []) => routeOptions(seed, depth, visited, 'grid-v1', RUN_VERSION);

it('전 층 모든 위치와 경로의 최초 대형을 독립 기준·미리보기·전투와 대조한다', () => {
  const source = structuredClone(RUN_ENCOUNTERS);
  for (let f = 1; f <= 11; f++) {
    const roles = [new Set(),new Set(),new Set(),new Set(),new Set(),new Set()];
    for (let i = 0; i < 120; i++) {
      const seed = '장소-' + i;
      let role = 0;
      for (let slot = 1; slot <= 4; slot++) {
        const depth = (f - 1) * 4 + slot;
        for (const e of options(seed, depth)) {
          const seen = roles[role++]!;
          if (seen.has(e.stage.id)) continue;
          seen.add(e.stage.id);
          const original = source.find(s => s.id === e.stage.id)!;
          const group = e.kind === 'normal' ? slot - 1 : e.kind === 'boss' ? 3 : 2;
          const formation = group === 3 ? original.enemies.slice(0,1) : original.enemies;
          const hp = formation.map(m => oracle(m.hp, f, group));
          expect(validStage(e.stage)).toBe(true);
          expect(e.stage.enemies.map(m => m.hp)).toEqual(hp);
          expect(e.stage.enemies.map(m => m.archetype)).toEqual(formation.map(m => m.archetype));
          expect(e.stage.enemies.reduce((n,m) => n+m.hp,0)).toBe(hp.reduce((a,b) => a+b,0));
          expect(e.stage.enemies.map(m => spawnVitals(m, ['overgrowth']).hp)).toEqual(hp.map(grown));
          const run = createOperation(seed);
          run.depth = depth;
          run.schedule[slot - 1] = e;
          const ids = floorMutations(seed, depth);
          const state = startLabEncounter(e.stage, run.ownedAmmo, undefined, run.hp, ids, 'current', {}, encounterDeckSeed(run));
          state.enemies.forEach((enemy,j) => {
            const maxHp = ids.includes('overgrowth') ? grown(hp[j]!) : hp[j]!;
            const shield = ids.includes('carapace') ? 8 : 0;
            expect(previewVitals(run,e.stage.enemies[j]!)).toEqual({ maxHp, hp: maxHp, shield, maxShield: shield });
            expect(enemy).toMatchObject({ hp: maxHp, maxHp, shield, maxShield: shield, mutations: ids });
          });
        }
      }
    }
    expect(roles.map(s => s.size)).toEqual([f === 1 ? 2 : 11, f === 1 ? 3 : 11, 3, 3, 3, 1]);
  }
  expect(RUN_ENCOUNTERS).toEqual(source);
  expect(options('끝',45)).toEqual([]);
}, 15000);

it('서로 다른 시드와 모든 분기의 돌연변이는 한 순열에서 층마다 하나씩 누적된다', () => {
  expect(floorMutations('작전-61',44)).toEqual(['overgrowth','undying','hiveMind','absorption','frenzy','acceleration','symbiosis','division','regeneration','carapace']);
  const heads = new Set();
  for (let i = 0; i < 100; i++) {
    const seed = '순서-' + i;
    const ids = floorMutations(seed,44);
    expect([...ids].sort()).toEqual([...names].sort());
    heads.add(ids[0]);
    for (let depth = 1; depth <= 44; depth += 4) {
      const one = options(seed,depth);
      const two = options(seed,depth+1,one);
      const three = two.flatMap(e => options(seed,depth+2,[...one,e]));
      const four = options(seed,depth+3,[...one,...two,...three]);
      for (const e of [...one,...two,...three,...four]) {
        expect(mutationOrder(seed,e)).toEqual(ids.slice(0,(depth-1)/4));
      }
    }
  }
  expect(heads.size).toBe(10);
}, 15000);

it('강제 적용 수·순서·판본·체력·과거 경계를 위조할 수 없고 재시작은 같은 입구다', () => {
  const create = () => createOperation('작전-61');
  let run = create();
  expect(isEndless(run)).toBe(false);
  expect(run.generation).toBe(ELEVEN);
  expect(mutationPanel(run)).toBe('');
  for (let step = 0; step < 100 && run.depth < 5; step++) {
    if (run.phase === 'results' && run.depth === 4) {
      expect(nextMutation(run)).toContain('과잉 성장');
      expect(nextMutation(run)).not.toContain('불사');
    }
    run = playFourStep(run);
  }
  expect(run.depth).toBe(5);
  const id = currentEncounter(run).id;
  expect(mutationLimit(run)).toBe(1);
  for (const n of [0,2,-1,NaN]) expect(enterEncounter(run,id,n,run.revision)).toBe(run);
  expect(enterEncounter(run,id,1,run.revision-1)).toBe(run);
  const forged = structuredClone(run);
  currentEncounter(forged).appliedMutationIds = ['division'];
  expect(enterEncounter(forged,id,1,forged.revision)).toBe(forged);
  const active = playFourStep(run);
  const load = (data: unknown) => readRun({ getItem: () => JSON.stringify(data) },true,'deck',RUN_VERSION);
  expect(load(load(active))).toEqual(active);
  expect(load({ ...active, generation: 'endless-v2' })).toBeNull();
  expect(load({ ...active, vulnerabilityStackingSince: 1 })).toBeNull();
  expect(load({ ...active, hp: 100 })).toBeNull();
  const changed = structuredClone(active);
  currentEncounter(changed).appliedMutationIds = ['division'];
  expect(load(changed)).toBeNull();
  expect(finishFight(changed,id,[],changed.revision)).toBe(changed);
  const action = changed.log.at(-1)!;
  if (action.type === 'enter') action.appliedMutationIds = ['division'];
  expect(load(changed)).toBeNull();
  expect(create().depth).toBe(1);
});

it('ba16219의 실제 격자 2층 수문 저장과 사망 보고서는 20판 그대로 별도 재개한다', () => {
  const map = new Map([[storageKeys('deck',20).save, JSON.stringify(gate)]]);
  const storage = { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string,v: string) => map.set(k,v) };
  const latest = createOperation(gate.seed);
  writeRun(latest, storage);
  const old = readRun(storage,false,'deck',20)!;
  expect(old).toEqual(gate);
  expect(isEndless(old)).toBe(true);
  expect(currentEncounter(old).stage.enemies[0]!.hp).toBe(552);
  expect(verifyFailure(JSON.parse(JSON.stringify(report)))).toContain('사망 교전 일치');
  const death = playFourStep(old);
  expect(death.phase).toBe('death');
  writeRun(death,storage);
  expect(readRun(storage,true,'deck',20)).toEqual(death);
  expect(readRun(storage,true,'deck',RUN_VERSION)).toEqual(latest);
});
