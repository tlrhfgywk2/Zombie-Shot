import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { dFixture } from '../run/debug/dFixture';
import { builds, type Build } from '../run/debug/sixFixture';
import { encounterDeckSeed } from '../run/campaign';
import { dBaseline, dTuning } from '../run/dTuning';
import { dStage } from '../run/expedition';
import { D, operationAt } from '../run/operation';
import { countRounds, validDArsenal, type DeckSeed } from './ammoDeck';
import type { Round } from './ammoCatalog';
import { bossForecast, fixedLabel, partName } from './BossForecast';
import { CombatController } from './CombatController';
import { tileBlastIndices } from './combatGrid';
import { flowerOpen, hearingDamage } from './descentBoss';
import { allowsPass, frameDelayMs, resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter, type LabFrame } from './labEncounter';
import { enemyThreat, forecastActions, nextAction } from './labMonsters';
import { BUILDS, type LabSetup } from './labPresets';
import { validStage } from './labStorage';
import { resolveDamage, resolveShotImpact } from './shotImpact';
import type { Perk, Zone } from './tactics';

// 설계 1.0의 동선과 임계치. 기본값 조정 뒤에도 이 표본은 고정한다.
const defaults = { ...dTuning };
beforeEach(() => { Object.assign(dTuning, dBaseline); });
afterEach(() => { Object.assign(dTuning, defaults); vi.useRealTimers(); });

const rounds = (n: number, round: Round = 'standard') => Array<Round>(n).fill(round);
interface Options {
  branch?: 1 | 2;
  kit?: LoadoutSnapshot;
  deck?: Round[];
  perks?: Perk[];
  zone?: Zone;
}
function fixture(depth: number, { branch, kit = {}, deck = rounds(12), perks = [], zone }: Options = {}) {
  for (let i = 0; i < 100; i++) {
    const seed = '전투 검증-' + i;
    const plan = operationAt(D, depth, seed);
    const route = plan.routes.find(r => r.branch === branch)!;
    if (zone && route.zone !== zone) continue;
    const stage = dStage(seed, depth, branch);
    const copies = deck.map((round, id) => ({ round, id }));
    const { standard: standardCount, ...ownedAmmo } = countRounds(copies);
    const key: DeckSeed = { seed, stageId: stage.id, depth, encounterId: route.id, branch, zone: route.zone,
      copies, standardCount, perks, rules: D, tileBlast: true, finalBoss: plan.finalBoss };
    const setup: LabSetup = { version: 1, stage, build: { ...BUILDS[0]!, ownedAmmo, attachments: kit, magazine: [] } };
    return { key, setup, state: startLabEncounter(stage, ownedAmmo, undefined, 5, [], 'current', kit, key) };
  }
  throw Error('검증용 경로 없음');
}

function fire(s: LabEncounter, magazine: Round[] = [], kit: LoadoutSnapshot = {}, forceCool = false) {
  const hand = [...s.deck!.hand];
  const copyIds = magazine.map(r => {
    const index = hand.findIndex(c => c.round === r);
    if (index < 0) throw Error('검증용 손패 오류');
    return hand.splice(index, 1)[0]!.id;
  });
  const frames = [...resolveLabVolley(s, magazine, kit, 'current', { copyIds, forceCool })];
  expect(frames.length).toBeGreaterThan(0);
  return frames;
}
const end = (frames: LabFrame[]) => frames.at(-1)!.state;
const turn = (s: LabEncounter, n = 0, kit?: LoadoutSnapshot) => end(fire(s, rounds(n), kit));
const first = (s: LabEncounter) => s.enemies[0]!;
const tiles = (s: LabEncounter) => s.enemies.map(e => e.grid!.tile);

it('28개 편성을 실제 제어기에 넣어 예고·발사·재생, 전투 첫 행동과 첫 표적 고정을 대조한다', () => {
  vi.useFakeTimers();
  let count = 0;
  for (let depth = 1; depth <= 21; depth++) for (const { branch } of operationAt(D, depth, '검증').routes) {
    const { key, setup, state } = fixture(depth, { branch });
    const game = new CombatController(setup, () => {}, 5, [], 'current', key);
    const target = state.enemies.at(-1)!.id;
    expect(game.selectTarget(target)).toBe(true);
    const [a,b] = state.deck!.hand;
    expect(game.edit(0, 'standard', a!.id)).toBe(true);
    expect(game.edit(2, 'standard', b!.id)).toBe(true);
    const preview = game.preview();
    expect(game.fire()).toBe(true);
    vi.runAllTimers();
    const action = game.history[0]!;
    expect(action).toMatchObject({ turn: 0, targetId: target, copyIds: [a!.id,b!.id], cells: [0,2] });
    expect(game.frames).toEqual(preview);
    const replay = [...resolveLabVolley(selectStartingTarget(state,target), action.magazine, {}, 'current', action)];
    expect(replay).toEqual(preview);
    expect(replay.flatMap(f => f.events).some(e => e.type === 'transform')).toBe(false);
    expect(game.state.stats).toMatchObject({ attacks: 2, impacts: 2 });
    count++;
  }
  expect(count).toBe(28);
});

it('성체·고정 보스는 설계와 일치하는 교전만 허용하며 구역·첫 위치·순서·명령 위조를 거부한다', () => {
  for (const depth of [6, 11, 15, 18]) {
    const { key, setup, state } = fixture(depth, { branch: depth === 6 ? 1 : undefined });
    const stage = setup.stage;
    const enter = (k?: DeckSeed) => startLabEncounter(stage, {}, undefined, 5, [], 'current', {}, k);
    expect(validStage(stage)).toBe(false);
    expect(() => enter()).toThrow();
    expect(() => enter({ ...key, zone: key.zone ? undefined : 'fog' })).toThrow();
    expect(() => enter({ ...key, branch: 2 })).toThrow();
    expect(() => enter({ ...key, bossFloor: 1 })).toThrow();
    const copy = key.copies![0]!;
    expect(() => enter({ ...key, copies: [copy, copy] })).toThrow();
    expect(() => enter({ ...key, copies: [{ ...copy, id: -1 }] })).toThrow();
    expect(() => enter({ ...key, copies: [{ ...copy, round: 'lead_round', mod: 'rapid' }] })).toThrow();
    expect(() => enter({ ...key, perks: ['quick', 'quick'] })).toThrow();
    expect(() => enter({ ...key, perks: ['dummy' as Perk] })).toThrow();
    expect(() => startLabEncounter(stage, {}, 'core', 5, [], 'current', {}, key)).toThrow();
    expect(() => startLabEncounter(stage, {}, undefined, 5, ['division'], 'current', {}, key)).toThrow();
    stage.enemies[0]!.grid!.tile++;
    expect(() => enter(key)).toThrow();
    stage.enemies[0]!.grid!.tile--;
    stage.enemies[0]!.order++;
    expect(() => enter(key)).toThrow();
    const ids = state.deck!.hand.map(c=>c.id);
    for (const cells of [Array<number>(2), [1,1], [2,1], [-1,0], [0,4], [1], [0,1.5]]) {
      expect([...resolveLabVolley(state, rounds(2), {}, 'current', { cells, copyIds: ids.slice(0,2) })]).toEqual([]);
    }
    expect([...resolveLabVolley(state, rounds(2), {}, 'current', { copyIds: [ids[0]!,ids[0]!] })]).toEqual([]);
    expect([...resolveLabVolley(state, rounds(1), {}, 'current', { copyIds: ids.slice(0,1), dischargeIndex: 0 })]).toEqual([]);
  }
});

it('연습용 다섯 덱도 실탄별 개조와 특성 검증을 통과한다', () => {
  for (const build of Object.keys(builds) as Build[]) {
    const r = dFixture(18, '연습', build);
    expect(validDArsenal(encounterDeckSeed(r)!)).toBe(true);
  }
});

it('첫 표적이 누구든 08과 15의 이동 순서, 견인 직후와 잔여 행동 후의 칸이 일치한다', () => {
  const eighth = fixture(8).state;
  const third = turn(turn(selectStartingTarget(eighth, eighth.enemies[1]!.id)));
  expect(tiles(third)).toEqual([8,7]);
  expect(third.enemies[1]!.flight).toBe('airborne');
  const fourth = turn(third);
  expect(tiles(fourth)).toEqual([7,5]);
  expect(fourth.enemies[1]!.flight).toBe('landed');
  for (let i=0; i<4; i++) {
    const s = fixture(15).state;
    const t3 = turn(turn(selectStartingTarget(s,s.enemies[i]!.id)));
    expect(tiles(t3)).toEqual([6,10,11,10]);
    const forecast = forecastActions(t3.arena, t3.enemies);
    const impacts = fire(t3);
    const actions = impacts.filter(f => f.kind === 'approach');
    expect(actions.map(f=>f.actorId)).toEqual(s.enemies.map(e=>e.id));
    expect(tiles(actions[0]!.state)).toEqual([6,6,6,6]);
    const t4 = end(impacts);
    expect(tiles(t4)).toEqual([6,6,5,5]);
    expect(tileBlastIndices(t4.enemies, i)).toEqual([0,1,2,3]);
    expect(tiles(turn(t4))).toEqual([5,6,5,4]);
    for (const e of t4.enemies.slice(1)) expect(forecast.steps.get(e.id)![0]).toMatchObject({ pulledTo: 6, tile: e.grid!.tile });
    first(t3).hp = 1;
    const killed = turn(selectStartingTarget(t3, first(t3).id), 1);
    expect(tiles(killed).slice(1)).toEqual([10,10,9]);
  }
  const gale = fixture(13,{ branch: 2 }).state;
  expect(tiles(gale)).toEqual([9,13,12]);
  expect(tiles(turn(turn(turn(gale))))).toEqual([8,4,7]);
});

it('0칸으로 당긴 직후의 잔량은 보존되며 자기 돌진 시점에만 접촉한다', () => {
  const s = turn(turn(fixture(13,{ branch: 2 }).state));
  first(s).grid!.tile = 0;
  const [pull, charge] = fire(s).filter(f => f.kind === 'approach');
  expect(pull).toMatchObject({ action: 'wingbeat', damage: 0 });
  expect(pull!.state.enemies[1]!.grid).toEqual({ tile: 0, credit: 8000 });
  expect(charge).toMatchObject({ action: 'charge', damage: 4 });
  expect(charge!.state.enemies[1]!.grid).toEqual({ tile: 0, credit: 0 });
});

it('03과 09의 첫 포격 시점 및 인분이 감소시키는 드로우 한 번을 검증한다', () => {
  const early = fixture(3,{ branch: 1 }).state;
  const firstShots = [turn(early,1)];
  for (let i=0;i<2;i++) firstShots.push(turn(firstShots.at(-1)!,1));
  expect(firstShots.map(s=>s.playerHp)).toEqual([5,5,4]);
  const later = turn(turn(fixture(9).state));
  expect(later.deck!.hand).toHaveLength(4);
  expect(turn(later).deck!.hand).toHaveLength(6);
  expect(turn(later).playerHp).toBe(5);
  expect(turn(turn(later)).playerHp).toBe(4);
  const fog = fixture(3,{ branch: 2, zone: 'fog' }).state;
  const t4 = turn(turn(turn(fog,1),1),1);
  expect(t4.playerHp).toBe(5);
  expect(turn(t4,1).playerHp).toBe(4);
});

it('흡혈은 접근이 끝난 뒤 차단량을 세며 17과 18을 구분하고 회복 두 번 뒤에도 공격한다', () => {
  const s = fixture(10,{ branch: 1 }).state;
  const arrived = turn(turn(s,1),1);
  expect(first(arrived).drainLoss).toBeUndefined();
  const ready = turn(arrived);
  expect(first(ready).drainLoss).toBe(0);
  const wounded = resolveDamage(first(ready), 'standard', 12)!.state;
  for (const amount of [5,6]) {
    const target = resolveDamage(wounded, 'explosion', amount)!.state;
    expect(nextAction(target)).toBe(amount === 5 ? 'drain' : 'interrupted');
    const after = turn({ ...ready, enemies: [target,...ready.enemies.slice(1)] });
    expect(first(after).hp).toBe(target.hp + (amount === 5 ? 17 : 0));
    expect(first(after).drainsSpent).toBe(amount === 5 ? 1 : 0);
  }
  let healthy = turn(turn(turn(fixture(10,{ branch: 1 }).state)));
  for (const count of [1,2,2]) {
    healthy = turn(healthy);
    expect(first(healthy).drainsSpent).toBe(count);
    healthy = turn(healthy);
  }
  expect(healthy.playerHp).toBe(2);
});

it('17 같은 칸의 두 표적은 폭발 범위를 공유하고 가시와 반격은 서로 독립이다', () => {
  const s = fixture(17,{ zone: 'cold', deck: ['split_round','vulnerability','lead_round',...rounds(3)] }).state;
  const armed = turn(s);
  const aim = selectStartingTarget(armed, armed.enemies[1]!.id);
  for (const [mag, damage] of [[[],2],[rounds(1),1],[['split_round'],0]] as const) {
    const result = end(fire(aim,[...mag]));
    expect(result.playerHp).toBe(5 - damage);
  }
  first(armed).explosionStack = 6;
  const splash = fire(armed, ['vulnerability','lead_round','split_round','standard']);
  expect(splash.find(f=>f.kind === 'turn')!.state.enemies[1]!.spikes).toBe(2);
  expect(end(splash).stats).toMatchObject({ cartridges: 4, attacks: 3, impacts: 4, damageTaken: 2 });
  const full = fire(aim,['vulnerability','split_round','standard','standard']);
  expect(full.filter(f=>f.kind==='approach').map(f=>f.action)).toEqual(['counter','move','fireSpikes','leap']);
  first(aim).hp = 1;
  const lethal = fire(selectStartingTarget(aim, first(aim).id), ['split_round']);
  expect(end(lethal).stats.impacts).toBe(1);
});

it('과잉 타격은 다음 표적에게 넘어가지 않고 처치 뒤의 실탄만 자동 전환한다', () => {
  const s = fixture(8,{deck: ['split_round',...rounds(5)]}).state;
  first(s).hp = 1;
  const shots = fire(s,['split_round','standard']).filter(f=>f.kind==='shot');
  expect(shots.map(f=>[f.targetId,f.shot.hits.length])).toEqual(s.enemies.map(e=>[e.id,1]));
  expect(shots[0]!.state.stats).toMatchObject({ attacks: 1, impacts: 1, hpRemoved: 1, overkill: 2 });
  expect(shots[0]!.state.enemies[1]!.directHitsThisTurn).toBe(0);
});

it.each([1,2,3])('만개수 %i턴 개방은 다음 사격까지 유지하되 주기 끝에서 닫힌다', openedAt => {
  let s = fixture(11, {deck: ['split_round', ...rounds(5)]}).state;
  for (let t=1; t<openedAt; t++) s = turn(s, 1);
  const frames = fire(s,['split_round']);
  const opened = first(frames[0]!.state).flower!;
  expect(opened).toMatchObject({ openedAt, until: Math.min(openedAt+1,3), leaves: 0 });
  expect(flowerOpen(opened)).toBe(true);
  expect(first(frames[0]!.state).grid!.tile).toBe(8);
  s = end(frames);
  if (openedAt < 3) {
    expect(flowerOpen(first(s).flower!)).toBe(true);
    s = turn(s, 1);
  }
  if (openedAt === 1) {
    const closed = first(s).flower!;
    expect(flowerOpen(closed)).toBe(false);
    expect(closed.loss).toBeGreaterThan(0);
    const late = fire(s,['split_round','standard']);
    const damage = late.filter(f=>f.kind==='shot').flatMap(f=>f.shot.hits);
    expect(damage.every(h=>!h.directPercent)).toBe(true);
    expect(first(late.find(f=>f.kind==='turn')!.state).flower).toEqual(closed);
    s = end(late);
  }
  expect(first(s).flower).toEqual({ turn: 4, leaves: 3, threshold: 80, loss: 0 });
  expect(s.playerHp).toBe(3);
});

it('세 번째와 네 번째 직접 타격이 같은 속사 분열탄 안에서도 구분된다', () => {
  const { state } = fixture(11,{deck: ['split_round',...rounds(5)]});
  const hand = state.deck!.hand;
  const index = hand.findIndex(c=>c.round==='split_round');
  hand[index] = { ...hand[index]!, mod: 'rapid' };
  const frames = fire(state,['split_round']);
  const f = frames.find(f=>f.kind==='shot')!;
  expect(f.shot.hits.map(h=>h.modifiedDamage)).toEqual([3,3,3,3]);
  expect(f.shot.hits.map(h=>h.directPercent ?? 100)).toEqual([100,100,100,150]);
  expect(f.state.stats).toMatchObject({ attacks: 1, impacts: 4, hpRemoved: 12 });
  expect(first(f.state).flower).toMatchObject({ openedAt: 1, loss: 3 });
});

it('개방 타격에 묶인 상처·전이·방출은 제외하고 별도 기폭·후속 반향의 실손만 누적한다', () => {
  const s = fixture(11).state;
  const e = first(s);
  Object.assign(e, { wound: 5, explosionStack: 7, previousQualifyingHit: { finalDamage: 24, ownTransferBps: 5000 } });
  e.flower!.leaves = 1;
  s.weaponCharge = 23;
  const frames = [...resolveLabVolley(s, ['standard'], {}, 'current', { copyIds: [s.deck!.hand[0]!.id],dischargeIndex: 0 })];
  const f = frames.find(f=>f.kind==='shot')!;
  expect(f.shot.hits[0]).toMatchObject({ woundDamage: 5, impactBonus: 12, shockDamage: 23 });
  expect(first(f.state).flower!.loss).toBe(7);
  expect(e.flower).toMatchObject({ leaves: 1, loss: 0 });
  const opened = first(f.state);
  opened.shield = 4;
  // 반향탄은 이전 판본에만 남아 있다. 같은 피해 경로에서 지연 효과가 실제 발생하는 순간을 검증한다.
  const echo = resolveDamage(opened, 'echo', 10)!;
  expect(echo.hit).toMatchObject({ modifiedDamage: 10, absorbed: 4, removed: 11 });
  expect(echo.state.flower!.loss).toBe(18);
  const final = resolveDamage(echo.state, 'explosion', 1000)!;
  expect(final.state.flower!.loss).toBe(18 + echo.state.hp);
  const shielded = resolveShotImpact([{...e, shield: 100}], 0, 'standard', [5]);
  expect(shielded.formation[0]!.flower).toMatchObject({ openedAt: 1, loss: 0 });
  expect(shielded.hits[0]!.removed).toBe(0);
});

it.each([79,80])('개방 후 실손 %i에서 관통 취소를 판정하며 조기 차단 후에도 배율을 유지한다', loss => {
  const s = fixture(11, { deck: ['vulnerability', ...rounds(5)] }).state;
  first(s).explosionStack = loss;
  first(s).flower!.leaves = 1;
  const opened = turn(s,1);
  expect(first(opened).flower!.loss).toBe(loss);
  expect(flowerOpen(first(opened).flower!)).toBe(true);
  // 공격탄은 사용하되 직접 타격과 기폭이 없는 경우를 만든다.
  first(opened).explosionStack = 0;
  const closed = end(fire(opened,['vulnerability']));
  expect(first(closed).flower).toMatchObject({ leaves: 0, loss });
  expect(enemyThreat(first(closed))?.damage ?? 0).toBe(loss === 80 ? 0 : 2);
  const t4 = turn(closed,4);
  expect(t4.playerHp).toBe(loss === 80 ? 5 : 3);
  const active = fire(opened, ['standard']).find(f=>f.kind==='shot')!;
  expect(active.shot.hits[0]?.directPercent).toBe(150);
});

it('3·6·9턴 관통을 적용하며 마지막 사격으로 처치하면 미발사와 관통이 모두 취소된다', () => {
  let s = fixture(11).state;
  for (let t=1;t<=8;t++) {
    s = turn(s,1);
    expect(s.playerHp).toBe(5 - Math.floor(t/3)*2);
  }
  expect(turn(s,1)).toMatchObject({ phase: 'defeat', deathCause: 'root', playerHp: 0 });
  first(s).hp = 1;
  const frames = fire(s,rounds(4));
  expect(frames.filter(f=>f.kind==='shot')).toHaveLength(1);
  expect(frameDelayMs(frames[0]!)).toBeGreaterThan(500);
  expect(end(frames)).toMatchObject({ phase: 'victory', playerHp: 1 });
});

it.each([
  ['lightweightMagazine', [5,4,3,3]],
  [undefined, [7,6,5,5]],
  ['extendedMagazine', [9,8,7,7]],
  ['openingExtendedMagazine', [9,6,5,5]],
] as const)('청음수 %s는 홀수 턴마다 실제 용량으로 두 턴 한도를 고정한다', (magazine,limits) => {
  const kit = { magazine };
  let s = fixture(18, { zone: 'fog', kit }).state;
  for (const [i,limit] of limits.entries()) {
    const { odd, even, nextLimit } = first(s).hearing!;
    if (magazine === 'openingExtendedMagazine') expect([odd, even]).toEqual([i ? 4 : 6,4]);
    expect(first(s).hearing).toMatchObject({ limit, turn: i*2+1, shots: 0 });
    expect(nextLimit).toBe(limits[i+1] ?? limit);
    const afterOdd = turn(s,odd,kit);
    expect(first(afterOdd).hearing).toMatchObject({ limit, turn: i*2+2, shots: odd });
    for (const diff of [-1,0,1]) {
      const n = limit-odd+diff;
      if (n < 0) continue;
      const frames = fire(afterOdd,rounds(n),kit);
      const pair = first(frames.find(f=>f.kind==='turn')!.state).hearing!;
      expect(pair.shots).toBe(limit+diff);
      const incoming = diff === 1 ? 2 : i === 3 ? 1 : 0;
      expect(hearingDamage(pair)).toBe(incoming);
      expect(end(frames).playerHp).toBe(s.playerHp! - incoming);
      expect(first(end(frames)).hearing!.shots).toBe(0);
    }
    s = turn(afterOdd,limit-odd,kit);
  }
});

it('총성은 실제 공격탄만 세고, 0 피해 공격도 한 발이며 다단타·지원·후속 기폭은 가산하지 않는다', () => {
  const s = fixture(18, { zone: 'cold', deck: ['split_round','vulnerability','lead_round',...rounds(3)] }).state;
  first(s).explosionStack = 4;
  const frames = fire(s,['split_round','lead_round','vulnerability','standard']);
  expect(frames.slice(0,4).map(f=>first(f.state).hearing!.shots)).toEqual([1,1,2,3]);
  expect(end(frames).stats).toMatchObject({ attacks: 3, cartridges: 4, impacts: 4 });
  expect(end(frames).stats.damage.explosion).toBeGreaterThan(0);
});

it('고온 미발사와 강제 냉각은 총성을 더하지 않고, 사격 대기는 손패·냉각·환경을 진행한다', () => {
  const s = fixture(18,{ zone: 'hot', perks: ['reload','quick'] }).state;
  s.weaponHeat = 85;
  const frames = fire(s,rounds(4));
  expect(first(end(frames)).hearing?.shots).toBe(2);
  expect(end(frames).stats).toMatchObject({ cartridges: 2, attacks: 2 });
  expect(end(frames).deck!.hand).toHaveLength(6);
  const waiting = end(frames);
  waiting.weaponHeat = 121;
  expect(allowsPass(waiting)).toBe(false);
  expect([...resolveLabVolley(waiting,[],{},'current',{copyIds:[]})]).toEqual([]);
  const cooled = end(fire(waiting,[],{},true));
  expect(cooled).toMatchObject({ weaponHeat: 50, turns: 2 });
  expect(first(cooled).hearing).toMatchObject({ shots: 0, limit: 6 });
  const passed = turn(cooled);
  expect(passed.weaponHeat).toBeLessThan(50);
  expect(passed.deck!.hand).toHaveLength(6);
  expect(passed.stats.attacks).toBe(2);
  expect(turn(cooled,1).deck!.hand).toHaveLength(8);
  for (const depth of [1,4,11,19,20,21]) {
    const battle = fixture(depth).state;
    expect(allowsPass(battle)).toBe(false);
    expect([...resolveLabVolley(battle,[],{},'current',{copyIds:[]})]).toEqual([]);
  }
});

it('독성 10턴은 지반 붕괴 또는 강타 후 독성, 강타 치사·사격 처치 시 후속 피해를 취소한다', () => {
  let s = fixture(18,{ zone: 'toxic' }).state;
  for (let t=1; t<=8; t++) s = turn(s);
  expect(s.playerHp).toBe(3);
  s = turn(s,3);
  expect(turn(s,2)).toMatchObject({ playerHp: 1, phase: 'planning', turns: 10 });
  expect(turn(s,3)).toMatchObject({ playerHp: 0, deathCause: 'poison', phase: 'defeat' });
  s.playerHp = 2;
  const failed = fire(s,rounds(3));
  expect(end(failed)).toMatchObject({ playerHp: 0, deathCause: 'slam', phase: 'defeat' });
  expect(failed.filter(f=>f.kind==='approach')).toHaveLength(1);
  first(s).hp = first(s).hp - first(failed.filter(f=>f.kind==='shot')[1]!.state).hp + 1;
  const victorious = fire(s,rounds(3));
  expect(victorious.filter(f => f.kind === 'shot')).toHaveLength(3);
  expect(end(victorious)).toMatchObject({ playerHp: 2, phase: 'victory' });
  expect(victorious.some(f=>f.kind==='approach')).toBe(false);
});

it('청음수 제어기에서 대기·부분 사격·교환과 순서 변경의 예고는 실제 결과와 같다', () => {
  vi.useFakeTimers();
  const {key,setup} = fixture(18,{ zone:'cold',perks:['quick','reload'],deck: rounds(12,'shock_round') });
  const game = new CombatController(setup, () => {}, 5, [], 'current', key);
  const preview = game.preview();
  expect(game.pass()).toBe(true);
  vi.runAllTimers();
  expect(game.frames).toEqual(preview);
  const previous = game.state.deck!.hand[0]!;
  expect(game.exchange(previous.id)).toBe(true);
  const [a,b] = game.state.deck!.hand;
  game.edit(1,a!.round,a!.id);
  expect(game.canPass).toBe(false);
  const partial = game.preview();
  game.edit(3,b!.round,b!.id);
  game.swap(1,3);
  const planned = game.preview();
  expect(end(planned).stats.attacks).toBe(end(partial).stats.attacks!+1);
  expect(game.fire()).toBe(true);
  vi.runAllTimers();
  expect(game.frames).toEqual(planned);
  expect(game.history[1]).toMatchObject({ exchangeId: previous.id, cells:[1,3],copyIds:[b!.id,a!.id] });
});

it('21의 두 기관을 모두 파괴하는 예고에는 아직 보이지 않는 다음 표적의 이름을 감춘다', () => {
  const s = fixture(21).state;
  for (const e of s.enemies) e.hp = 1;
  expect(selectStartingTarget(s, 'core')).toBe(s);
  const frames = fire(s, rounds(3));
  const shots = frames.filter(f => f.kind === 'shot');
  const echo = frames.find(f => f.kind === 'fixed')!.hit;
  expect(shots[0]!.state.enemies.some(e => e.id === 'core')).toBe(false);
  expect(shots[2]!.targetId).toBe('core');
  expect(echo.target).toBe('core');
  expect(bossForecast(s, frames).detail).toContain('미확인 표적');
  expect(partName(shots[2]!.targetId, s)).toBe('미확인 표적');
  expect(fixedLabel(echo, s)).not.toContain('신경핵');
  const revealed = shots[1]!.state;
  expect(partName(shots[2]!.targetId, revealed)).toBe('신경핵');
  expect(fixedLabel(echo, revealed)).toContain('신경핵');
});
