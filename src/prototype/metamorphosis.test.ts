import { afterEach, expect, it, vi } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { CombatController } from './CombatController';
import { dealHand, discardHand, startDeck } from './ammoDeck';
import { tileBlastIndices } from './combatGrid';
import { operationHp } from './floorHealth';
import { DEFAULT_ARENA, type EnemySetup } from './labArena';
import { resolveLabVolley, startLabEncounter, type LabEncounter, type LabFrame } from './labEncounter';
import { act, beginPlanning, createLabEnemy, enemyThreat, forecastActions, settleDeaths } from './labMonsters';
import { BUILDS, SCENARIOS, STAGES, type StagePreset } from './labPresets';
import { validStage } from './labStorage';
import { labTrial } from './labTrial';
import { ADULTS, drainThreshold, type Adult, type FormChoice } from './metamorphosis';
import type { MutationId } from './mutations';
import { endTargetTurn, type Round } from './rules';
import { resolveDamage, resolveShotImpact } from './shotImpact';

function unit(order: number, tile = 9, archetype: EnemySetup['archetype'] = 'cocoon'): EnemySetup {
  return { id: 'e' + order, order, archetype, position: { x: order * 2 - 4, z: 8 },
    grid: { tile, credit: 0 }, hp: archetype === 'cocoon' ? 60 : 202 };
}
function start(enemies = [unit(1)], mutations: MutationId[] = [], seed = 0) {
  const stage: StagePreset = { version: 1, id: 'trial', name: '시험', seed, purpose: '', enemies, arena: DEFAULT_ARENA };
  const state = startLabEncounter(stage, { split_round: 10, shock_round: 10, lead_round: 5, dispersal: 5,
    vulnerability: 3, reinforced: 8, pulse_shock_round: 4, copy: 4 }, undefined, 5, mutations);
  state.tileBlast = true;
  return state;
}
function volley(s: LabEncounter, rounds: Round[] = [], form?: Adult | null, kit: LoadoutSnapshot = {}) {
  const frames = [...resolveLabVolley(s, rounds, kit, 'current', form === undefined ? {} : { formChoice: { enemyId: 'e1', form } })];
  expect(frames.length).toBeGreaterThan(0);
  return frames;
}
const last = (frames: LabFrame[]) => frames.at(-1)!.state;
const turn = (s: LabEncounter, rounds: Round[] = [], form?: Adult | null) => last(volley(s, rounds, form));
const steps = (frames: LabFrame[]) => frames.flatMap(f => f.kind === 'approach' ? [f.action] : []);
const hatch = (form: Adult, s = start()) => turn(turn(turn(s, [], form)));
const first = (s: LabEncounter) => s.enemies[0]!;
const shoot = (s: LabEncounter, r: Round[]) => volley(s, r).filter(f => f.kind === 'shot');

it('개화체마다 보호막을 포함한 직격만 센다. 한 탄 안에서 개화하고 매 타격 및 다음 턴에 반영한다', () => {
  const a = createLabEnemy(unit(1, 9, 'bloomer'), true, ['carapace']);
  const b = createLabEnemy(unit(2, 9, 'bloomer'));
  const r = resolveShotImpact([a, b], 0, 'split_round', [10, 10, 10, 10, 10], 0, undefined, undefined, [], undefined, [0, 0, 0, 1, 0]);
  expect(r.hits.map(h => h.modifiedDamage)).toEqual([10, 10, 15, 10, 15]);
  expect(r.hits[0]!.absorbed).toBe(8);
  expect(r.formation.map(e => e.directHitsThisTurn)).toEqual([4, 1]);
  const closed = endTargetTurn(r.formation[0]!);
  expect(resolveShotImpact([closed], 0, 'standard', [10]).hits[0]!.damage).toBe(10);
  expect(resolveShotImpact([a], 0, 'split_round', [3, 3, 3]).hits.map(h => h.modifiedDamage)).toEqual([3, 3, 5]);
  const s = start([unit(1, 9, 'bloomer'), unit(2, 9, 'bloomer')]);
  first(s).hp = 3;
  const shots = shoot(s, ['split_round', 'split_round']);
  expect(shots.map(f => [f.targetId, f.shot.hits.length])).toEqual([['e1', 1], ['e2', 3]]);
  expect(shots[1]!.shot.hits.map(h => h.directPercent ?? 100)).toEqual([100, 100, 150]);
  expect(shots[1]!.state.enemies.map(e => e.directHitsThisTurn)).toEqual([1, 3]);
  const frames = volley(start([unit(1, 9, 'bloomer')]), ['lead_round', 'shock_round', 'pulse_shock_round']);
  expect(first(frames.filter(f => f.kind === 'shot').at(-1)!.state).directHitsThisTurn).toBe(3);
  expect(first(last(frames)).directHitsThisTurn).toBe(0);
  expect(shoot(start([unit(1, 9, 'bloomer')]), ['copy'])[0]!.shot.hits).toEqual([]);
});

it.each(['bloomer', 'skydancer'] as const)('%s의 직격 배율은 열·취약·고온과 한 번 반올림하고 분담·상처·전이·방출·기폭·반향은 따로 처리한다', kind => {
  const a = createLabEnemy(unit(1, 8, kind));
  const b = createLabEnemy(unit(2, 9, 'bloomer'));
  if (kind === 'skydancer') a.flight = 'airborne';
  Object.assign(a, { directHitsThisTurn: 2, wound: 4, explosionStack: 6, zone: 'hot', vulnerable: { percent: 25, remaining: 2 },
    previousQualifyingHit: { finalDamage: 20, ownTransferBps: 5000 } });
  b.directHitsThisTurn = 2;
  const factor = kind === 'bloomer' ? 1.5 : .5;
  const r = resolveShotImpact([a, b], 0, 'standard', [() => ({ base: 11, heatPercent: 120, vulnerabilityPercent: 25 })],
    0, undefined, undefined, [], [0, 1], [], 0, enemies => enemies[1], 'current', { charge: 10, percent: 25 });
  const direct = Math.round(11 * 1.2 * 1.25 * 1.1 * factor);
  expect(r.hits[0]).toMatchObject({ modifiedDamage: direct, woundDamage: 6, impactBonus: 13, shockDamage: 14,
    shared: { assigned: Math.floor((direct + 19) / 4) } });
  expect(r.explosion?.hits.map(h => h.hit.damage)).toEqual([8, 6]);
  expect(r.formation.map(e => e.directHitsThisTurn)).toEqual([3, 2]);
  expect(resolveDamage(a, 'echo', 10)!.hit.modifiedDamage).toBe(14);
  expect(resolveShotImpact([a], 0, 'standard', [], 0, undefined, undefined, [], [], [], 0, undefined, 'current',
    { charge: 10, percent: 0 }).formation[0]!.directHitsThisTurn).toBe(2);
});

it.each(ADULTS)('%s 지정 시 세 번째 행동은 변태 한 번뿐이며 부활 후에도 같은 개체다', form => {
  const s = start([unit(1)], ['undying', 'division', 'hiveMind', 'absorption', 'carapace', 'frenzy']);
  const a = first(s);
  a.hiveStacks = 2;
  a.grid!.credit = 5300;
  a.hp = 1;
  const next = turn(s, [], form);
  const ready = turn(next);
  expect([s, next, ready].map(v => first(v).cocoon?.remaining)).toEqual([3, 2, 1]);
  expect(first(ready).grid).toEqual(a.grid);
  Object.assign(first(ready), { wound: 9, explosionStack: 7, shield: 0, vulnerable: { percent: 40, remaining: 3,
    grants: [{ percent: 40, remaining: 3 }, { percent: 20, remaining: 4 }] } });
  const frames = volley(ready);
  const end = last(frames);
  expect(steps(frames)).toEqual(['transform']);
  expect(frames.flatMap(f => f.events).map(e => e.type)).toEqual(['transform', 'shieldRestore']);
  expect(end).toMatchObject({ targetId: 'e1', playerHp: 5, stats: { kills: 0, summons: 0, damageTaken: 0 } });
  expect(end.enemies).toHaveLength(1);
  expect(first(end)).toMatchObject({ archetype: form, aiStep: 0, id: 'e1', order: 1, origin: 'initial',
    hp: 150, maxHp: 150, shield: 8, life: 1, hiveStacks: 2, grid: a.grid, position: a.position,
    wound: 6, explosionStack: 7, mutations: s.mutations, revivalSpent: false, splitSpent: false,
    vulnerable: { percent: 40, remaining: 2, grants: [{ percent: 40, remaining: 2 }, { percent: 20, remaining: 3 }] } });
  expect(first(end).cocoon).toBeUndefined();
  first(end).hp = 0;
  expect(settleDeaths(end).map(e => e.type)).toEqual(['death', 'spawn']);
  beginPlanning(end);
  expect(first(end)).toMatchObject({ archetype: form, life: 2, hp: 1, splitSpent: true, revivalSpent: true });
  expect(end.enemies[1]!.archetype).toBe('remnant');
  expect(volley(end).flatMap(f => f.events).filter(e => e.type === 'transform')).toEqual([]);
});

it('마지막 사격이 치명적이면 변태하지 않는다. 불사·분열은 사망당 한 번, 부활한 고치는 다음 행동에 변태한다', () => {
  for (const revive of [false, true]) {
    const ready = turn(turn(start([unit(1)], revive ? ['undying', 'division', 'hiveMind'] : []), [], 'galeWing'));
    first(ready).hp = 1;
    const result = volley(ready, ['standard', 'standard']);
    expect(steps(result)).toEqual([]);
    const end = last(result);
    expect(end.stats).toMatchObject({ kills: 1, summons: Number(revive) });
    if (!revive) { expect(end.phase).toBe('victory'); continue; }
    expect(first(end)).toMatchObject({ life: 2, hp: 1, cocoon: { remaining: 1, forced: 'galeWing' } });
    const adult = turn(end);
    expect(first(adult)).toMatchObject({ archetype: 'galeWing', hp: 150, revivalSpent: true, splitSpent: true });
    expect(adult.stats).toMatchObject({ kills: 1, summons: 1 });
    expect(adult.enemies[1]!.hiveStacks).toBe(0);
  }
});

it('강제 냉각도 한 행동, 변태 전 공격탄은 반격 대상에서 제외한다', () => {
  const s = start();
  s.zone = 'hot';
  s.weaponHeat = 120;
  const cooled = last([...resolveLabVolley(s, [], {}, 'current', { forceCool: true, formChoice: { enemyId: 'e1', form: 'resonator' } })]);
  expect(first(cooled).cocoon?.remaining).toBe(2);
  const frames = volley(turn(cooled), Array(4).fill('standard'));
  expect(steps(frames)).toEqual(['transform']);
  expect(last(frames).playerHp).toBe(5);
  const adult = last(frames);
  adult.weaponHeat = 120;
  expect(steps([...resolveLabVolley(adult, [], {}, 'current', { forceCool: true })])).toEqual(['move']);
});

it('층·그룹 원본 150에 과잉 성장과 저온을 한 번만 적용한다', () => {
  for (const floor of [1, 2, 6, 11]) for (const group of [1, 2, 3] as const) {
    const spec = { ...unit(1), floor, hp: operationHp(60, floor, group), initialHp: 1 };
    const enemy = createLabEnemy(spec, true, ['overgrowth', 'lowTemperature'], 'initial', 'current', group);
    const expected = Math.round(operationHp(150, floor, group) * 1.35);
    expect(enemy.cocoon!.adultMaxHp).toBe(expected);
    for (let i = 0; i < 3; i++) act(DEFAULT_ARENA, [enemy], enemy, true);
    expect(enemy.hp).toBe(expected);
    expect(enemy.maxHp).toBe(expected);
  }
});

it('고치는 한 기만 허용하고 성체는 시작 대형에서 거부한다', () => {
  for (const enemies of [[unit(1), unit(2)], ...ADULTS.map(form => [unit(1, 5, form)])]) {
    expect(() => start(enemies)).toThrow();
    expect(validStage({ ...STAGES[0], enemies })).toBe(false);
  }
});

it.each([[3, 'lightweightMagazine'], [4, undefined], [5, 'extendedMagazine'], [6, 'openingExtendedMagazine']] as const)(
  '감응체는 이번 턴 용량 %i발만큼 실제 공격해야 이동 전에 한 번 반격한다', (capacity, magazine) => {
    const s = hatch('resonator');
    if (capacity === 6) s.turns = 0;
    const kit = { magazine };
    const full = Array<Round>(capacity).fill('split_round');
    const fire = (rounds: Round[]) => volley(s, rounds, undefined, kit);
    expect(steps(fire(full))).toEqual(['counter', 'move']);
    expect(last(fire(full)).playerHp).toBe(4);
    expect(steps(fire(full.slice(1)))).toEqual(['move']);
    expect(steps(fire(['lead_round', ...full.slice(1)]))).toEqual(['move']);
    expect(steps(fire([]))).toEqual(['move']);
    if (capacity === 6) {
      s.turns++;
      expect(steps(fire(full.slice(2)))).toEqual(['counter', 'move']);
    }
    s.playerHp = 1;
    const lethal = fire(Array(capacity === 6 ? 4 : capacity).fill('standard'));
    expect(steps(lethal)).toEqual(['counter']);
    expect(last(lethal)).toMatchObject({ deathCause: 'counter', phase: 'defeat' });
  });

it('다른 표적·마지막 처치·반향 처치·열 차단에 따라 실제 반격 여부가 달라진다', () => {
  const s = hatch('resonator', start([unit(1), unit(2, 10, 'remnant')]));
  s.targetId = 'e2';
  s.enemies[1]!.hp = 1;
  const full = Array<Round>(4).fill('standard');
  expect(steps(volley(s, full))).toEqual(['counter', 'move']);
  const lethal = shoot(s, full).at(-1)!.shot.before;
  first(s).hp = 151 - lethal;
  expect(steps(volley(s, full))).toEqual([]);
  first(s).hp = 150;
  const echoes = Array<Round>(4).fill('echo_round');
  // 반향탄은 구 판본 전용이다. 같은 타격 경로에서 지연 처치가 먼저 정산되는지 확인한다.
  const delayed = () => [...resolveLabVolley({ ...s, ownedAmmo: { echo_round: 4 }, remainingAmmo: { echo_round: 4 } }, echoes, {}, 'v11')];
  first(s).hp = 151 - delayed().filter(f => f.kind === 'shot').at(-1)!.shot.after;
  const result = delayed();
  expect(result.some(f => f.kind === 'echo')).toBe(true);
  expect(steps(result)).toEqual([]);
  s.zone = 'hot';
  s.weaponHeat = 100;
  expect(steps(volley(s, full))).not.toContain('counter');
});

it('흡혈은 사거리 진입 뒤 준비하며 두 번만 회복하고 세 번째에도 피해를 준다', () => {
  let s = hatch('bloodsucker', start([unit(1, 5)]));
  first(s).hp = 90;
  s = turn(s);
  expect(first(s).grid!.tile).toBe(4);
  expect(first(s).drainLoss).toBeUndefined();
  for (const hp of [105, 120, 120]) {
    const prepare = volley(s);
    expect(steps(prepare)).toEqual(['prepareDrain']);
    const drain = volley(last(prepare));
    expect(steps(drain)).toEqual(['drain']);
    s = last(drain);
    expect(first(s).hp).toBe(hp);
  }
  expect(s.playerHp).toBe(2);
  expect(first(s).drainsSpent).toBe(2);
  const capped = hatch('bloodsucker', start([unit(1, 4)], ['undying', 'regeneration']));
  first(capped).hp = 140;
  const healed = turn(turn(capped));
  expect(first(healed).hp).toBe(150);
  first(healed).hp = 0;
  settleDeaths(healed);
  beginPlanning(healed);
  expect(first(healed).drainsSpent).toBe(1);
  expect(first(turn(healed)).hp).toBe(9);
});

it('흡혈 차단은 사격 중 누적 실체력 손실의 올림 경계로 판정하고 사거리 밖이면 준비를 버린다', () => {
  const ready = turn(hatch('bloodsucker', start([unit(1, 4)], ['carapace'])));
  const a = first(ready);
  expect(drainThreshold(151)).toBe(16);
  const shielded = resolveDamage(a, 'environment', 8)!.state;
  expect(shielded.drainLoss).toBe(0);
  const almost = resolveDamage(shielded, 'echo', 14)!.state;
  expect(enemyThreat(almost)).toMatchObject({ damage: 1 });
  expect(resolveDamage(almost, 'explosion', 500)!.state.drainLoss).toBe(150);
  const cancelled = volley(ready, ['reinforced', 'reinforced']);
  expect(steps(cancelled)).toEqual(['interrupted']);
  expect(last(cancelled).playerHp).toBe(5);
  expect(first(last(cancelled)).drainsSpent).toBe(0);
  expect(steps(volley(last(cancelled)))).toEqual(['prepareDrain']);
  ready.enemies[0] = resolveDamage(almost, 'explosion', 1)!.state;
  expect(steps(volley(ready))).toEqual(['interrupted']);
  a.grid!.tile = 5;
  const back = turn(ready);
  expect(first(back).drainLoss).toBeUndefined();
  expect(steps(volley(back))).toEqual(['prepareDrain']);
});

it('비상체는 지상·비행·착지 한 턴씩 반복하며 급강하에 기동력 보정을 받는다', () => {
  let s = hatch('skydancer');
  for (const [action, percent, tile] of [['move', 100, 8], ['takeoff', 100, 8], ['dive', 50, 6], ['move', 150, 5], ['takeoff', 100, 5]] as const) {
    const frames = volley(s, ['standard']);
    const hit = frames.find(f => f.kind === 'shot')!.shot.hits[0]!;
    expect(hit.directPercent ?? 100).toBe(percent);
    expect(steps(frames)).toEqual([action]);
    s = last(frames);
    expect(first(s).grid!.tile).toBe(tile);
  }
  first(s).zone = 'cold';
  expect(first(turn(s)).grid).toEqual({ tile: 4, credit: 8000 });
});

it.each([[0, 2], [1, 1], [2, 0], [3, 0]])('산란침체는 %i타 뒤 피해 %i의 발사 행동을 소비한다', (hits, damage) => {
  const s = hatch('stinger', start([unit(1)], ['carapace']));
  const armed = turn(s);
  expect(first(armed).spikes).toBe(2);
  const rounds: Round[] = hits === 3 ? ['split_round'] : Array(hits).fill('standard');
  const frames = volley(armed, rounds);
  expect(steps(frames)).toEqual(['fireSpikes']);
  const end = last(frames);
  expect(end.playerHp).toBe(5 - damage);
  expect(first(end).spikes).toBeUndefined();
  expect(first(end).grid).toEqual({ tile: 9, credit: 0 });
  const moved = turn(end);
  expect(first(moved).grid).toEqual({ tile: 9, credit: 5000 });
  expect(first(turn(moved)).spikes).toBe(2);
  expect(last(volley(armed, ['lead_round', 'shock_round'])).playerHp).toBe(4);
});

it('날갯짓은 뒤쪽만 같은 칸으로 당긴다. 부활·반복·기동력·공생 좌표와 기폭 범위도 확인한다', () => {
  const s = hatch('galeWing', start([unit(1, 10)]));
  const wing = first(s);
  expect(wing.grid!.tile).toBe(10);
  wing.grid = { tile: 5, credit: 7500 };
  const others = [3, 5, 8, 9].map((t, i) => createLabEnemy(unit(i + 2, t, 'remnant')));
  for (const e of others) e.grid!.credit = 2450;
  s.enemies.push(...others);
  const positions = structuredClone(others.map(e => e.position));
  wing.aiStep = 2;
  const before = structuredClone(s);
  const forecast = forecastActions(s.arena, s.enemies);
  expect(s).toEqual(before);
  expect(forecast.steps.get('e4')![0]).toMatchObject({ pulledTo: 5, tile: 4 });
  const action = act(s.arena, s.enemies, wing, true);
  expect(action.threat).toBeUndefined();
  expect(action.events).toEqual([{ type: 'pull', enemyId: 'e1', tile: 5, targets: ['e4', 'e5'] }]);
  expect(others.map(e => e.grid!.tile)).toEqual([3, 5, 5, 5]);
  expect(others.map(e => e.grid!.credit)).toEqual([2450, 2450, 2450, 2450]);
  expect(others.map(e => e.position)).toEqual(positions);
  expect(tileBlastIndices(s.enemies, 0)).toEqual([0, 2, 3, 4]);
  wing.explosionStack = 5;
  const shot = shoot(s, ['dispersal'])[0]!.shot;
  expect(shot.explosion?.hits.map(h => h.lane)).toEqual([0, 2, 3, 4]);
  expect(shot.stackGrants.map(h => h.lane)).toEqual([0, 2, 3, 4]);
  expect([1, 2, 3].map(() => act(s.arena, s.enemies, wing, true).action)).toEqual(['move', 'move', 'wingbeat']);
  wing.mutations = ['undying'];
  wing.hp = 0;
  settleDeaths(s);
  const tile = wing.grid!.tile;
  others[0]!.grid!.tile = 0;
  beginPlanning(s);
  expect(wing.grid!.tile).toBe(tile);
});

it('선풍체는 뒤에 생존자가 없으면 접근하고 다음 날갯짓은 원래 주기에 시도한다', () => {
  const s = hatch('galeWing');
  const wing = first(s);
  wing.grid = { tile: 5, credit: 6000 };
  wing.aiStep = 2;
  const others = [5, 8, 9].map((tile, i) => createLabEnemy(unit(i + 2, tile, 'remnant')));
  others[1]!.hp = others[2]!.hp = 0;
  others[2]!.revivalPending = true;
  const formation = [wing, ...others];
  expect(forecastActions(s.arena, formation).steps.get(wing.id)![0]).toMatchObject({ intent: '접근 1칸', tile: 4 });
  expect(act(s.arena, formation, wing, true)).toEqual({ action: 'move', events: [], threat: undefined });
  expect(wing.grid).toEqual({ tile: 4, credit: 4000 });
  expect([1, 2, 3].map(() => act(s.arena, formation, wing, true).action)).toEqual(['move', 'move', 'wingbeat']);
});

it('사격으로 마지막 후방 감염체를 처치하면 이번 턴 예고와 실제 행동이 모두 접근으로 바뀐다', () => {
  const s = hatch('galeWing', start([unit(1), unit(2, 10, 'remnant')]));
  first(s).grid = { tile: 4, credit: 6000 };
  first(s).aiStep = 2;
  s.targetId = 'e2';
  s.enemies[1]!.hp = 1;
  const intent = (state: LabEncounter) => forecastActions(state.arena, state.enemies).steps.get('e1')![0]!.intent;
  expect(intent(s)).toBe('날갯짓');
  const frames = volley(s, ['standard']);
  expect(intent(frames.find(f => f.kind === 'turn')!.state)).toBe('접근 1칸');
  expect(steps(frames)).toEqual(['move']);
  expect(first(last(frames)).grid!.tile).toBe(3);
});

it('선풍체만 0칸에 남으면 날갯짓 차례에도 근접 공격한다. 과거 기록의 빈 날갯짓은 보존한다', () => {
  const s = hatch('galeWing');
  const wing = first(s);
  wing.grid = { tile: 0, credit: 0 };
  wing.aiStep = 2;
  const old = { ...wing, legacyEmptyWingbeat: true };
  expect(act(s.arena, [old], old, true).action).toBe('wingbeat');
  expect(forecastActions(s.arena, s.enemies).steps.get(wing.id)![0]?.intent).toBe('근접 공격');
  expect(turn(s).playerHp).toBe(3);
});

it('앞서 행동한 마지막 견인 대상이 같은 칸에 오면 선풍체의 접촉 피해까지 예고하고 적용한다', () => {
  const s = hatch('galeWing');
  const wing = first(s);
  wing.grid = { tile: 1, credit: 2000 };
  wing.aiStep = 2;
  s.enemies.unshift(createLabEnemy(unit(2, 2, 'remnant')));
  const forecast = forecastActions(s.arena, s.enemies);
  expect(forecast.steps.get(wing.id)![0]).toMatchObject({ intent: '접근 1칸', tile: 0 });
  expect(forecast.threats.get(wing.id)).toEqual({ inTurns: 1, threat: { kind: 'contact', damage: 2 } });
  const frames = volley(s);
  expect(steps(frames)).toEqual(['move', 'move']);
  expect(last(frames).playerHp).toBe(3);
  expect(frames.flatMap(f => f.events).some(e => e.type === 'pull')).toBe(false);
});

it('선풍체는 가장 가까운 생존자에게 단 한 번 이동한다. 0칸 이동과 견인 자체는 접촉하지 않는다', () => {
  const s = turn(turn(start([unit(1), unit(2, 8, 'artillery'), unit(3, 10, 'artillery'), unit(4, 11, 'artillery')])));
  const [wing, pending, tie, other] = s.enemies;
  pending!.revivalPending = true;
  pending!.hp = 0;
  pending!.grid!.tile = 0;
  wing!.grid!.credit = 6100;
  tie!.grid!.tile = other!.grid!.tile = 2;
  const a = turn(s, [], 'galeWing');
  expect(first(a).grid).toEqual({ tile: 2, credit: 6100 });
  expect(a.enemies.map(e => e.id)).toEqual(s.enemies.map(e => e.id));
  tie!.grid!.tile = 0;
  const near = turn(s, [], 'galeWing');
  expect(first(near).grid).toEqual({ tile: 0, credit: 0 });
  expect(near.playerHp).toBe(5);
  first(near).aiStep = 2;
  const result = act(near.arena, near.enemies, first(near), true);
  expect(result.threat).toBeUndefined();
  expect(near.enemies.every(e => e.grid!.tile || !e.grid!.credit)).toBe(true);
  expect(enemyThreat(first(near))).toEqual({ kind: 'contact', damage: 2 });
});

it.each([[6, 4], [8, 6], [5, 4], [3, 3]])('인분은 예정된 %i발에서 %i발만 뽑고 보존탄·재섞기·다음 턴은 유지한다', (count, drawn) => {
  const deck = startDeck({}, { seed: '인분', depth: 1, encounterId: '시험', stageId: '고치', standardCount: 8 });
  const kept = deck.hand[0]!;
  discardHand(deck, new Set([kept.id]));
  const baseline = structuredClone(deck);
  const bonus = count - deck.drawPerTurn;
  dealHand(deck, bonus, true);
  dealHand(baseline, bonus);
  expect(deck.hand).toEqual(baseline.hand.slice(0, 1 + drawn));
  expect(deck.hand[0]).toBe(kept);
  expect(deck.reshuffled).toBeGreaterThan(0);
  expect(deck.drawPerTurn).toBe(6);
  discardHand(deck);
  dealHand(deck);
  expect(deck.hand.length).toBe(6);
  expect(deck.scalesReduction).toBeUndefined();
});

it('인분의 접근·살포와 재장전 추가 뽑기, 비축 보존을 실제 덱으로 확인한다', () => {
  let s = hatch('dustwing');
  s.deck = startDeck({}, { seed: '인분', depth: 1, encounterId: '작전', stageId: '고치', standardCount: 12 });
  s.perks = ['reload', 'reserve'];
  s = turn(s);
  expect(first(s).grid!.tile).toBe(8);
  s = turn(s, ['standard']);
  expect(s.deck).toMatchObject({ scalesReduction: 2, retained: 1 });
  expect(s.deck!.hand.length).toBe(7);
  expect(turn(s).deck!.scalesReduction).toBeUndefined();
});

afterEach(() => { vi.useRealTimers(); });
it('실제 제어기에서 지정·해제·변경·미리보기는 표적, 방출, 장전, 무작위 결과를 바꾸지 않는다', () => {
  vi.useFakeTimers();
  const scenario = SCENARIOS.find(s => s.id === 'T12')!;
  const trial = labTrial({ version: 1, stage: STAGES.find(s => s.id === scenario.id)!, build: BUILDS.find(b => b.id === 'B0')! })!;
  const game = new CombatController(trial.setup, () => {}, trial.hp, [], 'current', trial.seed);
  const choose = (form: Adult | null) => game.chooseForm({ enemyId: 'e2', form });
  const pass = () => { expect(game.pass()).toBe(true); vi.runAllTimers(); };
  expect(choose('dustwing')).toBe(true);
  pass();
  expect(game.history[0]?.formChoice?.form).toBe('dustwing');
  pass();
  const original = structuredClone(game.state);
  game.state.weaponCharge = 10;
  const copy = game.state.deck!.hand.find(c => ['standard', 'split_round'].includes(c.round))!;
  expect(game.edit(2, copy.round, copy.id)).toBe(true);
  expect(game.toggleDischarge(2)).toBe(true);
  const snapshot = structuredClone(game.state);
  for (const form of [...ADULTS, null]) {
    expect(choose(form)).toBe(true);
    expect(game.dischargeCell).toBe(2);
    expect(game.copyAt(2)).toEqual(copy);
    expect(game.state).toEqual(snapshot);
  }
  const preview = game.preview();
  expect(preview.some(f => f.events.some(e => e.type === 'transform'))).toBe(false);
  expect(preview.every(f => !f.state.enemies.some(e => ADULTS.some(a => e.archetype === a)))).toBe(true);
  expect(game.fire()).toBe(true);
  expect(choose('stinger')).toBe(false);
  vi.runAllTimers();
  expect(game.history[2]).toMatchObject({ targetId: original.targetId, formChoice: { form: null }, dischargeIndex: 0 });
  const result = game.state.enemies[1]!.archetype;
  expect(choose(null)).toBe(false);
  expect(game.reset()).toBe(true);
  expect(game.formChoice).toBeUndefined();
  expect(game.state.enemies[1]!.cocoon?.forced).toBeUndefined();
  pass(); pass(); pass();
  expect(game.state.enemies[1]!.archetype).toBe(result);
});

it('무작위는 여섯 종 모두 도달 가능하고 마지막 행동 전까지 예측과 입력이 결과를 노출하지 않는다', () => {
  const seen = new Set();
  for (let seed = 0; seed < 60; seed++) {
    const s = turn(turn(start(undefined, [], seed)));
    const before = structuredClone(s);
    const projected = forecastActions(s.arena, s.enemies);
    expect(projected.steps.get('e1')).toEqual([{ intent: '이번 턴 종료 시 변태', tile: 9, danger: false, unknown: true }]);
    expect(s).toEqual(before);
    const result = first(turn(s)).archetype;
    expect(first(turn(s, [], null)).archetype).toBe(result);
    seen.add(result);
  }
  expect(seen).toEqual(new Set(ADULTS));
  const s = start();
  for (const choice of [{ form: 'bloomer', enemyId: 'e1' }, { form: null, enemyId: 'e2' }, { form: 'stinger', enemyId: 'e1', hp: 5 }, null, undefined]) {
    expect([...resolveLabVolley(s, [], {}, 'current', { formChoice: choice as FormChoice })]).toEqual([]);
  }
});

it('독침은 기폭·반향·분담·방출에는 남고 다단 충격탄은 보호막 위에서도 두 개를 부순다', () => {
  const s = turn(hatch('stinger', start([unit(1), unit(2, 9, 'remnant')], ['carapace'])));
  const stinger = first(s);
  const other = s.enemies[1]!;
  other.explosionStack = 10;
  const splash = resolveShotImpact([other, stinger], 0, 'standard', [20], 0, undefined, undefined, [], [0, 1], [], 0,
    enemies => enemies[1]);
  const shared = splash.formation[1]!;
  expect(shared.hp).toBeLessThan(150);
  expect(shared.spikes).toBe(2);
  const echo = resolveDamage(shared, 'echo', 5)!.state;
  expect(echo.spikes).toBe(2);
  const discharge = resolveShotImpact([echo], 0, 'vulnerability', [], 0, undefined, undefined, [], [], [], 0,
    undefined, 'current', { charge: 10, percent: 0 });
  expect(discharge.formation[0]!.spikes).toBe(2);
  const hits = shoot(s, ['pulse_shock_round'])[0]!;
  expect(hits.shot.hits.every(h => h.absorbed > 0)).toBe(true);
  expect(first(hits.state)).toMatchObject({ hp: 150, spikes: 0, directHitsThisTurn: 2 });
});

it('고치가 사격선에 있어도 움직이거나 접촉하지 않고 성체 첫 이동에만 피해를 준다', () => {
  for (const form of ['dustwing', 'galeWing', 'resonator', 'skydancer'] as const) {
    const s = hatch(form, start([unit(1, 0)]));
    expect(s.playerHp).toBe(5);
    expect(turn(s).playerHp).toBe(3);
  }
  const s = hatch('stinger', start([unit(1, 0)]));
  const empty = turn(turn(s), ['split_round']);
  expect(empty.playerHp).toBe(5);
  expect(turn(empty).playerHp).toBe(3);
});
