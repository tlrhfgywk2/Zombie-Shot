import { SIX_VERSION } from './operation';
import { expect, it } from 'vitest';
import { resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import { ADULTS, type Adult } from '../prototype/metamorphosis';
import { operationHp } from '../prototype/floorHealth';
import { physicalVolley, playFourStep } from '../simulation/FourEncounterPolicy';
import { combatLoadout, createV25Operation, createV23Operation, createV22Operation, currentEncounter, encounterDeckSeed, finishFight, type VolleyInput } from './campaign';
import { routeOptions } from './content';
import { addTurn, beginAttempt, committed, newReport, observedTurn } from './debug/report';
import { verifyFailure } from './debug/verify';
import { escorts, RUN_ENCOUNTERS } from './encounters';
import { readRun, storageKeys, writeRun } from './save';
import previous from './fixtures/v22-nest.json';

function nest(old = false, create = createV25Operation) {
  let run = (old ? createV22Operation : create)('v004-1', 'LOCAL', '이전 작전');
  while (run.phase !== 'combat' || run.depth !== 2) {
    if (run.revision > 20 || run.phase === 'death') throw Error('진입 실패');
    run = playFourStep(run, [2, 1]);
  }
  const e = currentEncounter(run);
  const gear = combatLoadout(run);
  const state = startLabEncounter(e.stage, run.ownedAmmo, undefined, run.hp, e.appliedMutationIds, 'current', gear, encounterDeckSeed(run));
  return { run, e, gear, state };
}
function memory() {
  const db = new Map<string, string>();
  return { getItem: (k: string) => db.get(k) ?? null, setItem: (k: string, v: string) => db.set(k, v) };
}
function defeat(choices: (Adult | null | undefined)[]) {
  const { run, e, gear, state: initial } = nest();
  const report = newReport(run, 'LOCAL', true);
  beginAttempt(report, run);
  let state = initial;
  const enemyId = state.enemies[1]!.id;
  const inputs: VolleyInput[] = [];
  let transforms = 0;
  while (state.phase === 'planning') {
    if (inputs.length > 30) throw Error('종료 누락');
    const form = choices[inputs.length];
    const input: VolleyInput = { targetId: state.targetId, turn: state.turns, magazine: [], copyIds: [],
      ...(form !== undefined && { formChoice: { enemyId, form } }) };
    const start = selectStartingTarget(state, state.targetId);
    const frames = [...resolveLabVolley(start, [], gear, 'current', input)];
    transforms += frames.flatMap(f => f.events).filter(a => a.type === 'transform').length;
    inputs.push(input);
    addTurn(report.attempts[0]!, observedTurn(start, input, frames, []));
    state = frames.at(-1)!.state;
  }
  expect(transforms).toBe(1);
  expect(state.stats).toMatchObject({ kills: 0, summons: 0, cartridges: 0 });
  const end = finishFight(run, e.id, inputs, run.revision);
  expect(end.phase).toBe('death');
  expect(end.log.at(-1)).toMatchObject({ volleys: inputs, result: { hp: 0, deathCause: state.deathCause, turns: state.turns } });
  committed(report, end);
  expect(verifyFailure(JSON.parse(JSON.stringify(report)))).toContain('사망 교전 일치');
  const storage = memory();
  expect(writeRun(end, storage)).toBe(true);
  expect(readRun(storage, true, 'deck', SIX_VERSION)).toEqual(end);
  return { state, inputs, run, e, end, enemyId };
}
it.each(ADULTS)('실전 산란장 %s 지정 입력을 사망 보고서·정산·저장 복원까지 재생한다', form => {
  const { state } = defeat(['resonator', undefined, form]);
  expect(state.enemies[1]!.archetype).toBe(form);
});
it('기존 작전은 확정 교전까지만 예전 날갯짓 규칙을 적용하고 재저장해도 경계를 유지한다', () => {
  const { run } = nest();
  expect(run.wingbeatSince).toBe(0);
  delete run.wingbeatSince;
  expect(encounterDeckSeed(run)?.legacyEmptyWingbeat).toBe(true);
  const storage = memory();
  expect(writeRun(run, storage)).toBe(true);
  const resumed = readRun(storage, false, 'deck', SIX_VERSION)!;
  expect(resumed).toEqual({ ...run, wingbeatSince: run.revision });
  expect(encounterDeckSeed(resumed)?.legacyEmptyWingbeat).toBeUndefined();
  const next = playFourStep(resumed, [2, 1]);
  expect(writeRun(next, storage)).toBe(true);
  expect(readRun(storage, true, 'deck', SIX_VERSION)).toEqual(next);
  expect(writeRun({ ...next, wingbeatSince: next.revision + 1 }, storage)).toBe(true);
  expect(readRun(storage, true, 'deck', SIX_VERSION)).toBeNull();
});

it('무작위와 명시적 해제의 결과·덱이 일치한다. 진입점 재개에 임시 선택을 넘기지 않는다', () => {
  const a = defeat([]);
  const b = defeat(['skydancer', 'bloodsucker', null]);
  expect(b.state).toEqual(a.state);
  expect(a.inputs[2]).not.toHaveProperty('formChoice');
  expect(b.inputs[2]!.formChoice?.form).toBeNull();
  const store = memory();
  expect(writeRun(a.run, store)).toBe(true);
  const run = readRun(store, false, 'deck')!;
  expect(run).toEqual(a.run);
  const e = currentEncounter(run);
  const state = startLabEncounter(e.stage, run.ownedAmmo, undefined, run.hp, e.appliedMutationIds, 'current', combatLoadout(run), encounterDeckSeed(run));
  expect(state.enemies[1]!.cocoon).toEqual(expect.objectContaining({ remaining: 3 }));
  expect(state.enemies[1]!.cocoon).not.toHaveProperty('forced');
});
it('거짓 지정, 추가 속성, 잘못된 턴·표적·진입 리비전, 변태 후 입력은 정산할 수 없다', () => {
  const { run, inputs, e, enemyId } = defeat([]);
  const valid = { enemyId, form: 'stinger' };
  const settle = (list: VolleyInput[]) => finishFight(run, e.id, list, run.revision);
  for (const formChoice of [null, undefined, { enemyId, form: 'bloomer' }, { ...valid, hp: 15 },
    { ...valid, enemyId: 'e2' }, { ...valid, enemyId: inputs[0]!.targetId }]) {
    expect(settle([{ ...inputs[0]!, formChoice } as VolleyInput, ...inputs.slice(1)])).toBe(run);
  }
  expect(settle(inputs.map((v, i) => i === 3 ? { ...v, formChoice: { enemyId, form: null } } : v))).toBe(run);
  expect(settle([{ ...inputs[0]!, turn: 1 }, ...inputs.slice(1)])).toBe(run);
  expect(finishFight(run, e.id, inputs, run.revision - 1)).toBe(run);
});
it('d98caea의 산란장 완료 원장을 v22로 재생하고 v23과 별도로 보관한다', () => {
  const storage = memory();
  const raw = JSON.stringify(previous);
  storage.setItem(storageKeys('deck', 22).save, raw);
  const old = nest(true);
  expect(readRun(storage, true, 'deck')).toEqual(previous);
  expect(playFourStep(old.run, [2, 1])).toEqual(previous);
  const now = nest(false, createV23Operation);
  expect(old.state.enemies[1]!.archetype).toBe('broodmother');
  expect(now.state.enemies[1]!.archetype).toBe('cocoon');
  expect(now.state.deck).toEqual(old.state.deck);
  expect(now.state.tileBlast && old.state.tileBlast).toBe(true);
  expect(now.run.log).toEqual(old.run.log);
  expect(writeRun(now.run, storage)).toBe(true);
  expect(readRun(storage, true, 'deck', 22)).toEqual(previous);
  expect(storage.getItem(storageKeys('deck', 22).save)).toBe(raw);
  const fight = previous.log.at(-1)!;
  if (!('volleys' in fight)) throw Error('교전 누락');
  const forged = structuredClone(fight.volleys) as VolleyInput[];
  forged[0]!.formChoice = { form: 'stinger', enemyId: old.state.enemies[1]!.id };
  expect(finishFight(old.run, old.e.id, forged, old.run.revision)).toBe(old.run);
});
it('성채수 호위 원본의 중복과 순서를 유지하고 일반·위험·이상에 새 시작 대형만 배치한다', () => {
  expect(escorts.map(e => e.archetype + e.hp)).toEqual([
    'pouncer78', 'remnant98', 'burstSac55', 'remnant90', 'remnant84', 'pouncer80', 'artillery112', 'rambeast137', 'remnant70',
    'remnant74', 'artillery62', 'pouncer108', 'burstSac61', 'rambeast180', 'pouncer92', 'artillery141', 'pouncer102',
    'remnant60', 'burstSac56', 'rambeast166', 'rambeast152', 'burstSac53', 'artillery125', 'remnant94', 'pouncer100',
  ]);
  for (const stage of RUN_ENCOUNTERS) {
    expect(stage.enemies.filter(e => e.archetype === 'cocoon').length).toBeLessThanOrEqual(1);
    expect(stage.enemies.some(e => e.ownerId || e.archetype === 'broodmother' || ADULTS.some(f => f === e.archetype))).toBe(false);
  }
  const seen = new Set<string>();
  for (let depth = 1; depth <= 44; depth++) for (let i = 0; i < 6; i++) {
    const options = (version: number) => routeOptions('비교' + i, depth, [], 'grid-v1', version);
    const current = options(24);
    for (const [j, old] of options(22).entries()) {
      const next = current[j]!;
      for (const [index, enemy] of old.stage.enemies.entries()) if (enemy.archetype === 'broodmother') {
        const bloom = old.stage.id === 'nursery';
        const group = old.kind === 'normal' ? (depth % 4 === 1 ? 1 : 2) : 3;
        expect(next.stage.enemies[index]).toEqual({ ...enemy, archetype: bloom ? 'bloomer' : 'cocoon',
          hp: operationHp(bloom ? 202 : 60, enemy.floor!, group) });
        seen.add(old.stage.id + old.kind);
        old.stage.enemies[index] = next.stage.enemies[index]!;
        old.stage.purpose = next.stage.purpose;
      }
      expect(next).toEqual(old);
    }
  }
  expect([...seen].sort()).toEqual(['broodnormal', 'nestanomaly', 'nestdanger', 'nurserynormal']);
});

it('실탄 사격으로 변태한 성체를 쓰러뜨리면 두 명만 처치 정산하고 상점·다음 경로에 영향이 없다', () => {
  const { run, e, state: initial, gear } = nest();
  const play = (form: Adult) => {
    let state = initial;
    const inputs: VolleyInput[] = [];
    while (state.phase === 'planning') {
      const input: VolleyInput = state.turns < 3
        ? { targetId: state.targetId, turn: state.turns, magazine: [], copyIds: [],
          ...(!state.turns && { formChoice: { enemyId: state.enemies[1]!.id, form } }) }
        : physicalVolley(state, gear);
      const start = selectStartingTarget(state, input.targetId);
      const frames = [...resolveLabVolley(start, input.magazine, gear, 'current', input)];
      state = frames.at(-1)!.state;
      inputs.push(input);
      if (inputs.length > 20) throw Error('종료 누락');
    }
    expect(state.stats).toMatchObject({ kills: 2, summons: 0 });
    const settled = finishFight(run, e.id, inputs, run.revision);
    expect(settled.phase).toBe('results');
    expect(settled.log.at(-1)).toMatchObject({ result: { details: { kills: 2, hpRemoved: 197 } } });
    const storage = memory();
    expect(writeRun(settled, storage)).toBe(true);
    expect(readRun(storage, false, 'deck')).toEqual(settled);
    const shop = playFourStep(settled);
    let next = shop;
    while (next.phase !== 'combat') {
      next = playFourStep(next, [2, 1]);
      if (next.revision > 30) throw Error('다음 전투 진입 실패');
    }
    const following = currentEncounter(next);
    const newState = startLabEncounter(following.stage, next.ownedAmmo, undefined, next.hp, following.appliedMutationIds, 'current',
      combatLoadout(next), encounterDeckSeed(next));
    expect(newState.enemies.some(a => a.cocoon?.forced)).toBe(false);
    return { reward: settled.credits, offers: shop.offers, following, deck: newState.deck };
  };
  expect(play('galeWing')).toEqual(play('bloodsucker'));
});
