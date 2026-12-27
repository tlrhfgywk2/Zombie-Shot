import { describe, expect, it } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { dStage } from '../run/expedition';
import { D, operationAt } from '../run/operation';
import type { Round } from './ammoCatalog';
import { assertOwnership, countRounds, type Cartridge } from './ammoDeck';
import { earnedCredit } from './combatGrid';
import { alive, planBoss } from './finalBoss';
import type { Archetype } from './labArena';
import { canAdvance, resolveLabVolley, resolveThrow, startLabEncounter, type LabEncounter, type LabEnemy } from './labEncounter';
import { act, actionPlan, createLabEnemy, forecastActions, nextAction } from './labMonsters';
import { controlImmune, movable, throwBand, throwTargets, type ThrowableKind } from './throwables';

// 실제 원정 진입 검증을 통과시킨 뒤 경계 조건에 필요한 실탄과 적 위치만 고정한다.
function fixture(rounds: Round[] = [], chamber?: Round, depth = 1, kit: LoadoutSnapshot = {}) {
  const seed = '제어와 투척';
  const plan = operationAt(D, depth, seed);
  const route = plan.routes[0]!;
  const stage = dStage(seed, depth, route.branch);
  const copies: Cartridge[] = Array.from({ length: 20 }, (_, id) => ({ id, round: rounds[id] ?? 'standard' }));
  if (chamber) copies[19] = { id: 19, round: chamber };
  const { standard, ...owned } = countRounds(copies);
  const state = startLabEncounter(stage, owned, undefined, 5, [], 'current', kit, {
    seed, stageId: stage.id, depth, encounterId: route.id, branch: route.branch, zone: route.zone,
    copies, standardCount: standard, perks: ['chamber', 'reload'], rules: D, tileBlast: true,
    finalBoss: plan.finalBoss, throwables: [null, null],
  });
  const deck = state.deck!;
  deck.hand = copies.slice(0, 6);
  deck.draw = copies.slice(6);
  if (chamber) deck.chamber = deck.draw.pop();
  state.remainingAmmo = countRounds(deck.hand);
  return state;
}

type Input = NonNullable<Parameters<typeof resolveLabVolley>[4]>;
function volley(s: LabEncounter, n: number, choice: Input = {}, kit: LoadoutSnapshot = {}) {
  const hand = s.deck!.hand.slice(0, n);
  const input = { copyIds: hand.map(c => c.id), ...choice };
  const frames = [...resolveLabVolley(s, hand.map(c => c.round), kit, 'current', input)];
  expect(frames.length).toBeGreaterThan(0);
  for (const f of frames) assertOwnership(f.state.deck!);
  return { frames, end: frames.at(-1)!.state, post: frames.find(f => f.kind === 'turn')!.state,
    shots: frames.filter(f => f.kind === 'shot'), actions: frames.filter(f => f.kind === 'approach') };
}
function lineup(s: LabEncounter, ...specs: [Archetype, number, number?][]) {
  s.enemies = specs.map(([archetype, tile, aiStep = 0], i) => ({
    ...createLabEnemy({ id: 'e' + i, order: i, archetype, hp: 100, position: { x: i, z: tile },
      grid: { tile, credit: 0 }, floor: 1 }, true), aiStep, rules: D,
  }));
  s.targetId = 'e0';
  return s;
}
function give(s: LabEncounter, ...items: ThrowableKind[]) {
  s.throwables = [0, 1].map(i => items[i] ? { id: '물품' + i, kind: items[i]! } : null);
  return s;
}
function toss(s: LabEncounter, point: number | string, slot = 0, kit: LoadoutSnapshot = {}) {
  const aim = { itemId: '물품' + slot, ...(typeof point === 'number' ? { center: point } : { targetId: point }) };
  const next = resolveThrow(s, aim, kit);
  expect(next).not.toBe(s);
  return next;
}
const first = (s: LabEncounter) => s.enemies[0]!;
const tiles = (s: LabEncounter) => s.enemies.map(e => e.grid!.tile);

describe('격발 원장과 제어탄', () => {
  it('15 대기·강제 냉각은 약실을 유지하고, 고온에서는 투척만 독립 사용한다', () => {
    const s = give(fixture([], 'reinforced', 8), 'flash');
    const waiting = volley(s, 0, { pass: true });
    expect(waiting.end.deck!.chamber).toEqual(s.deck!.chamber);
    expect(waiting.shots).toHaveLength(0);
    s.zone = 'hot';
    s.weaponHeat = 101;
    const marked = toss(s, first(s).id);
    expect(marked.weaponHeat).toBe(101);
    expect([...resolveLabVolley(marked, [], {}, 'current', { copyIds: [] })]).toEqual([]);
    const cooled = volley(marked, 0, { forceCool: true });
    expect(cooled.end.weaponHeat).toBe(50);
    expect(cooled.end.deck!.chamber).toEqual(s.deck!.chamber);
    expect(cooled.end.deck!.hand).toHaveLength(6);
    expect(cooled.actions[0]!.action).toBe('flash');
    expect([...resolveLabVolley(fixture([], 'reinforced'), [], {}, 'current', { copyIds: [], pass: true })]).toEqual([]);
  });

  it('15 마지막 직전 과열만 이월 성공, 앞선 중단은 미발사 보존 개조를 적용하고 끝탄 효과를 재계산하지 않는다', () => {
    const s = fixture(['finisher', 'standard', 'stop']);
    s.zone = 'hot';
    s.weaponHeat = 91;
    const complete = volley(s, 2, { reserveId: 1 });
    expect(complete.shots[0]!.shot.heatAfter).toBeGreaterThan(100);
    expect(complete.shots[0]!.shot.directBases[0]!.adjusted).toBe(18);
    expect(complete.end.deck!.chamber?.id).toBe(1);
    s.deck!.hand[2] = { ...s.deck!.hand[2]!, mod: 'retain' };
    const stopped = volley(s, 3, { reserveId: 2 });
    expect(stopped.shots).toHaveLength(1);
    expect(stopped.shots[0]!.shot.directBases[0]!.adjusted).toBe(8);
    expect(stopped.end.deck!.chamber).toBeUndefined();
    expect(stopped.end.deck!.exhausted).toEqual([]);
    expect(stopped.end.deck!.hand[0]!.id).toBe(2);
  });

  it('16 약실 선도탄·복제탄·종결탄과 중량 총열은 발사 순서만 본다', () => {
    const kit = { barrel: 'heavyBarrel' } as const;
    const lead = volley(fixture(['finisher', 'reinforced'], 'lead_round'), 2, { reserveId: 1, cells: [1,3] }, kit);
    expect(lead.frames[0]).toMatchObject({ kind: 'support', entry: { cell: null, ordinal: 1 }, support: { applied: true } });
    expect(lead.shots[0]!.entry).toMatchObject({ cell: 1, ordinal: 2, copy: { id: 0 } });
    expect(lead.shots[0]!.shot.directBases[0]!.adjusted).toBe(48);
    const copy = volley(fixture(['lead_round', 'finisher'], 'copy'), 2);
    expect(copy.shots[0]!.shot).toMatchObject({ source: null, hits: [] });
    expect(copy.frames[1]).toMatchObject({ kind: 'support', support: { applied: false } });
    expect(copy.shots[1]!.shot.directBases[0]!.adjusted).toBe(18);
    expect(volley(fixture([], 'finisher'), 0).shots[0]!.shot.directBases[0]!.adjusted).toBe(18);
    expect(volley(fixture([], 'follow_up'), 0).shots[0]!.shot.bonus).toBe(0);
  });

  it('16 약실 방출은 저장 충격만 쓰고 이월한 충격탄은 충전하지 않는다', () => {
    const s = fixture(['shock_round', 'shock_round'], 'reinforced');
    s.weaponCharge = 12;
    const { shots, end } = volley(s, 2, { reserveId: 1, dischargeId: 19 });
    expect(shots[0]!.shot).toMatchObject({ chargeSpent: 12, chargeAfter: 0 });
    expect(end).toMatchObject({ weaponCharge: 8, weaponChargeRate: 1 });
    const reserve = volley(fixture(['reserve_shock_round','standard']), 2, { reserveId: 1 });
    expect(reserve.shots[0]!.shot.chargeGrant).toBe(11);
  });

  it('17 저지탄 직격으로 죽으면 원위치 파열, 생존하면 두 칸 밀린 후 다음 탄으로 안전하게 처치', () => {
    const s = lineup(fixture(['stop']), ['burstSac',2], ['remnant',8]);
    first(s).hp = 4;
    const kill = volley(s, 1);
    expect(kill.end.playerHp).toBe(4);
    expect(kill.shots[0]!.shot.movement).toBeUndefined();
    expect(kill.end.deck!.exhausted).toEqual([{ id: 0, round: 'stop' }]);
    first(s).hp++;
    const safe = volley(s, 2);
    expect(safe.shots[0]!.shot.movement).toEqual({ id: 'e0', from: 2, to: 4 });
    expect(safe.end.playerHp).toBe(5);
    expect(safe.shots[1]!.events).toContainEqual({ type: 'rupture', enemyId: 'e0', damage: 0 });
  });

  it('17 속사는 한 번 이동하고, 복제는 새 위치에서 다시 밀되 원본의 소진을 물려받지 않는다', () => {
    const s = lineup(fixture(['stop', 'copy']), ['artillery',13,3]);
    s.deck!.hand[0] = { id: 0, round: 'stop', mod: 'rapid' };
    first(s).grid!.credit = 7654;
    const { shots, post, end } = volley(s, 2);
    expect(shots.map(f => f.shot.hits.length)).toEqual([2, 1]);
    expect(shots.map(f => f.shot.movement?.to)).toEqual([15,16]);
    expect(first(post).grid).toEqual({ tile: 16, credit: 7654 });
    expect(end.playerHp).toBe(4);
    expect(end.deck!.exhausted!.map(c => c.id)).toEqual([0]);
    expect(end.deck!.discard.map(c => c.id)).toContain(1);
  });

  it('18 유인탄의 직전 범위만 기폭하고 다음 발부터 새 범위를 사용한다', () => {
    const s = lineup(fixture(['lure', 'standard']), ['artillery',6], ['remnant',8], ['bloomer',8]);
    first(s).explosionStack = 5;
    const { shots } = volley(s, 2);
    expect(shots.map(f => f.shot.explosion!.hits.map(h => h.lane))).toEqual([[0],[0,1]]);
    expect(tiles(shots[0]!.state)).toEqual([6,6,8]);
    first(s).hp = 3;
    expect(tiles(volley(s, 1).post)).toEqual([6,6,8]);
    first(s).hp = 100;
    Object.assign(s.enemies[1]!, { hp: 1, grid: { tile: 7, credit: 0 } });
    const killedCandidate = volley(s, 1);
    expect(tiles(killedCandidate.post)).toEqual([6,7,8]);
    expect(killedCandidate.shots[0]!.shot.movement).toBeUndefined();
  });

  it.each(['cocoon','skydancer'] as const)('18 유인 후보에서 %s·동일 칸을 빼고, 복제할 때 다시 선택한다', kind => {
    const s = lineup(fixture(['lure','copy']), ['remnant',4], ['remnant',5], [kind,6], ['artillery',9]);
    if (kind === 'skydancer') Object.assign(s.enemies[2]!, { flight: 'airborne', aiStep: 2 });
    const { shots, post } = volley(s, 2);
    expect(shots.map(f => f.shot.movement?.id)).toEqual(['e1','e3']);
    expect(tiles(post)).toEqual([4,4,6,7]);
    expect(movable(s.enemies[2]!)).toBe(false);
  });

  it('과충전은 다단의 첫 기본 피해만 높이고 원본 한 발을 소진한다', () => {
    const s = fixture(['split_round','copy']);
    s.deck!.hand[0] = { id: 0, round: 'split_round', mod: 'overcharge' };
    const { shots, end } = volley(s,2);
    expect(shots.map(f => f.shot.directBases.map(hit => hit.adjusted))).toEqual([[13,3,3],[3,3,3]]);
    expect(end.deck!.exhausted!.map(c => c.id)).toEqual([0]);
  });

  it('33 부식한 복제탄은 자기 ID로 소진되고, 교전이 끝나면 저주와 일시 소진이 해제된다', () => {
    const s = give(fixture(['stop','copy']), 'frag');
    s.deck!.corroded = [1];
    const { end } = volley(s,2);
    expect(end.deck!.exhausted!.map(c => c.id)).toEqual([0,1]);
    first(end).hp = 1;
    const cleared = toss(end, first(end).grid!.tile);
    expect(cleared.deck!.corroded).toBeUndefined();
    expect(cleared.deck!.exhausted).toEqual([]);
    expect(cleared.deck!.discard.map(c => c.id)).toEqual(expect.arrayContaining([0,1]));
    assertOwnership(cleared.deck!);
  });
});

describe('투척 확정과 적의 실제 행동', () => {
  it('19 조준과 취소는 상태 불변, 같은 물품의 재확정·무효 대상은 거부하고 두 번째 실물만 소비한다', () => {
    const s = give(fixture([], 'reinforced'), 'pressure', 'pressure');
    const before = structuredClone(s);
    const aim = { itemId: '물품0', center: 8 };
    expect(throwTargets(s, aim).valid).toBe(true);
    expect(s).toEqual(before);
    for (const center of [-1,0,1.5,17,NaN]) expect(resolveThrow(s, { ...aim, center })).toBe(s);
    const once = resolveThrow(s, aim);
    expect(resolveThrow(once, aim)).toBe(once);
    const twice = toss(once, 8, 1);
    expect(tiles(twice)).toEqual([11]);
    expect(twice).toMatchObject({ throwables: [null,null], turns: 0, weaponHeat: 0, weaponCharge: 0, hasFired: false });
    expect(twice.deck).toEqual(before.deck);
    expect(twice.stats).toEqual(before.stats);
    expect(s).toEqual(before);
    expect(resolveThrow({ ...s, phase: 'firing' }, aim).throwables).toEqual(s.throwables);
  });

  it('20 섬광으로 포격을 무력화해도 다른 총기 표적을 유지하고 다음 포격은 다시 준비한다', () => {
    const s = give(lineup(fixture(), ['remnant',7], ['artillery',8,3]), 'flash', 'flash');
    const marked = toss(s, 'e1');
    expect(resolveThrow(marked, { itemId: '물품1', targetId: 'e1' })).toBe(marked);
    expect(marked.targetId).toBe('e0');
    const { end, shots, actions } = volley(marked, 1);
    expect(shots[0]!.targetId).toBe('e0');
    expect(actions[1]).toMatchObject({ action: 'flash', rawDamage: 0 });
    expect(nextAction(end.enemies[1]!)).toBe('aim');
    expect(toss(end, 'e1', 1).enemies[1]!.flash).toBe(true);
  });

  it.each([
    ['pouncer',0,'prepare'], ['rambeast',1,'brace'], ['artillery',2,'aim'], ['skydancer',1,'takeoff'],
    ['stinger',0,'armSpikes'], ['bloodsucker',0,'prepareDrain'], ['cocoon',0,'incubate'],
  ] as const)('20 %s 준비가 취소되면 같은 단계부터 다시 시작한다', (kind,step,action) => {
    const s = give(lineup(fixture(), [kind,3,step]), 'flash');
    const marked = toss(s, 'e0');
    const actor = first(marked);
    expect(nextAction(actor)).toBe(action);
    expect(act(s.arena, marked.enemies, actor, true).action).toBe('flash');
    expect(actor).toEqual(first(s));
    expect(nextAction(actor)).toBe(action);
  });

  it('20 급강하 취소 시 제자리 착지, 발사할 독침과 흡혈 준비를 소진하되 회복 없음, 변태 시계 한 번 정지', () => {
    function cancel(kind: Archetype, step: number, setup: Partial<LabEnemy>) {
      const s = lineup(fixture(), [kind,3,step]);
      const actor = Object.assign(first(s), setup, { flash: true as const });
      expect(act(s.arena, s.enemies, actor, true)).toMatchObject({ action: 'flash', threat: undefined, events: [] });
      return actor;
    }
    expect(cancel('skydancer', 2, { flight: 'airborne' })).toMatchObject({ flight: 'landed', aiStep: 3, grid: { tile: 3 } });
    const stinger = cancel('stinger', 1, { spikes: 2 });
    expect(stinger.spikes).toBeUndefined();
    expect(nextAction(stinger)).toBe('move');
    const drain = cancel('bloodsucker', 1, { drainLoss: 0, hp: 60 });
    expect(drain.hp).toBe(60);
    expect(nextAction(drain)).toBe('prepareDrain');
    const cocoon = cancel('cocoon', 2, { cocoon: { key: '미정', remaining: 1, adultMaxHp: 150 } });
    expect(cocoon.cocoon?.remaining).toBe(1);
    expect(nextAction(cocoon)).toBe('transform');
  });

  it('21 점착 두 번은 2단계로 갱신, 도약은 1칸 전진·0.5칸 잔량을 만들고 준비 중에도 감소한다', () => {
    const s = give(lineup(fixture(), ['pouncer',6,1], ['artillery',6], ['cocoon',6]), 'sticky', 'sticky');
    const sticky = toss(toss(s, 6), 6, 1);
    expect(sticky.enemies.map(e => e.slow)).toEqual([2,undefined,undefined]);
    const landed = volley(sticky, 1).end;
    expect(first(landed)).toMatchObject({ grid: { tile: 5, credit: 5000 }, slow: 1 });
    expect(first(volley(landed, 1).end).slow).toBeUndefined();
    const e = first(sticky);
    e.zone = 'cold';
    e.mutations = ['acceleration','frenzy'];
    e.hp = 50;
    expect(earnedCredit(e, 'leap', 115)).toBe(Math.round(30_000 * 1.15 * .9 * 1.17 * .5));
  });

  it.each(['flash','decoy'] as const)('20 착지 다음의 접근이 %s로 대체돼도 한 턴 후 지상으로 복귀한다', kind => {
    const s = give(lineup(fixture(), ['skydancer',5,3]), kind);
    first(s).flight = 'landed';
    const { actions, end } = volley(toss(s, kind === 'flash' ? 'e0' : 5),1);
    expect(actions[0]!.action).toBe(kind);
    expect(first(end).flight).toBe('ground');
    expect(nextAction(first(end))).toBe('takeoff');
    expect(volley(end,1).shots[0]!.shot.hits[0]!.directPercent).toBeUndefined();
  });

  it('21 점착은 공중의 급강하에 적용되고 폭압과 기존 잔량을 줄이지 않는다', () => {
    const s = give(lineup(fixture(), ['remnant',6], ['skydancer',6,2]), 'sticky', 'pressure');
    first(s).grid!.credit = 7500;
    s.enemies[1]!.flight = 'airborne';
    const pushed = toss(toss(s, 6), 6, 1);
    expect(tiles(pushed)).toEqual([8,6]);
    expect(first(pushed).grid!.credit).toBe(7500);
    const moved = volley(pushed, 1).end;
    expect(tiles(moved)).toEqual([7,5]);
    expect(first(moved).grid!.credit).toBe(2500);
  });

  it('22 경계에서 잘린 범위 안의 겹친 개체에 한 번씩, 순서가 바뀌면 새 위치에서 파편 피해를 계산한다', () => {
    const s = give(lineup(fixture(), ['remnant',0], ['remnant',1], ['remnant',1], ['remnant',3]), 'pressure', 'frag');
    expect(throwBand('pressure',0)).toEqual({ min: 0, max: 1 });
    expect(throwBand('frag',16)).toEqual({ min: 14, max: 16 });
    const pushed = toss(s, 0);
    expect(tiles(pushed)).toEqual([2,3,3,3]);
    expect(toss(pushed,0,1).stats.damage.explosion).toBe(18);
    expect(toss(toss(s,0,1),0).stats.damage.explosion).toBe(54);
    first(s).grid!.tile = 15;
    expect(tiles(toss(s,16))).toEqual([16,1,1,3]);
  });

  it('22 파편은 열·상처·기폭·독침과 무관한 폭발이며 취약·지대·보호막을 적용한다', () => {
    const s = give(lineup(fixture(), ['stinger',3,1]), 'frag');
    s.weaponHeat = 75;
    Object.assign(first(s), { zone: 'toxic', wound: 5, explosionStack: 12, spikes: 2, shield: 5,
      vulnerable: { percent: 25, remaining: 2 } });
    const next = toss(s, 3);
    expect(first(next)).toMatchObject({ hp: 81, shield: 0, wound: 5, explosionStack: 12, spikes: 2, directHitsThisTurn: 0 });
    expect(next.stats).toMatchObject({ attacks: 0, impacts: 0, cartridges: 0, absorbed: 5, damage: { explosion: 24, wound: 0 } });
  });

  it('23 디코이는 중심과 양옆의 일반 접근만 대체하고 이전 잔량을 유지하며 한 번 뒤 만료된다', () => {
    const s = give(lineup(fixture(), ['remnant',4], ['bloomer',5], ['rambeast',6], ['remnant',7]), 'decoy');
    first(s).grid!.credit = 6000;
    const marked = toss(s, 5);
    const { post, end, actions } = volley(marked, 1);
    expect(tiles(post)).toEqual([4,5,6,7]);
    expect(tiles(end)).toEqual([5,5,5,6]);
    expect(actions.map(f => f.decoyResult)).toEqual(['lured','lured','lured','outside']);
    expect(first(end).grid!.credit).toBe(6000);
    expect(end.decoys).toBeUndefined();
    expect(tiles(volley(end,1).end)[0]).toBe(4);
    expect(volley(toss(s,16),1).end.decoys).toBeUndefined();
  });

  it('24 근접 피해가 따르는 접근은 유지, 둔화로 접촉하지 못할 경우에만 유인한다', () => {
    const s = give(lineup(fixture(), ['remnant',1], ['remnant',0]), 'decoy', 'sticky');
    const near = toss(s, 1);
    const { end, actions } = volley(near, 1);
    expect(actions.map(f => f.decoyResult)).toEqual(['threat','threat']);
    expect(end.playerHp).toBe(1);
    const slow = toss(near, 1, 1);
    expect(volley(slow, 1).actions.map(f => f.decoyResult)).toEqual(['lured','threat']);
    first(slow).grid!.credit = 5000;
    expect(actionPlan(first(slow), slow.enemies, 100, slow.decoys).decoyResult).toBe('threat');
    expect(actionPlan(first(slow), slow.enemies, 90, slow.decoys).decoyResult).toBe('lured');
  });

  it('24 특수 이동·포격·견제는 디코이를 무시한다', () => {
    const s = give(lineup(fixture(), ['pouncer',6,1], ['rambeast',6,2], ['artillery',6,3], ['dustwing',6,1]), 'decoy');
    const { end, actions } = volley(toss(s, 6), 1);
    expect(actions.map(f => f.action)).toEqual(['leap','charge','ranged','scales']);
    expect(actions.every(f => f.decoyResult === 'special')).toBe(true);
    expect(tiles(end)).toEqual([3,3,6,6]);
    expect(end.playerHp).toBe(4);
    expect(end.deck!.hand).toHaveLength(6);
    expect(end.deck!.scalesReduction).toBe(2);
  });

  it('25 디코이 5칸 → 포격체 6칸에 유인탄 → 8칸 잔존자를 기폭에 포함한 뒤 일반 접근 대체', () => {
    const s = give(lineup(fixture(['lure','highExplosive']), ['artillery',6,3], ['remnant',8],
      ['pouncer',5,1], ['bloomer',5]), 'decoy');
    const marked = toss(s, 5);
    const { shots, post, actions, end } = volley(marked, 3);
    expect(tiles(marked)).toEqual([6,8,5,5]);
    expect(tiles(shots[0]!.state)).toEqual([6,6,5,5]);
    expect(shots[2]!.shot.explosion?.hits.map(h => h.lane)).toEqual([0,1,2,3]);
    expect(actions.map(f => f.action)).toEqual(['ranged','decoy','leap','decoy']);
    expect(tiles(end)).toEqual([6,5,2,5]);
    const forecast = forecastActions(post.arena, post.enemies, 100, 5, false, [], post.decoys);
    expect(post.enemies.map(e => forecast.steps.get(e.id)![0]!.tile)).toEqual(tiles(end));
    expect(forecast.threats.get('e0')!.threat.damage).toBe(1);
    const without = give(lineup(fixture(['highExplosive']), ['artillery',6,3], ['remnant',8]), 'decoy');
    expect(tiles(volley(toss(without,5),2).end)).toEqual([6,7]);
  });

  it('25 날갯짓으로 범위에 들어오거나 폭압으로 벗어난 개체는 행동 직전 거리를 쓴다', () => {
    const s = give(lineup(fixture(), ['galeWing',6,2], ['remnant',9]), 'decoy');
    expect(tiles(volley(toss(s, 5),1).end)).toEqual([6,5]);
    const out = give(lineup(fixture(), ['remnant',6]), 'decoy', 'pressure');
    expect(tiles(volley(toss(toss(out,5),6,1),1).end)).toEqual([7]);
  });

  it('26 겹치는 범위는 가까운 중심 우선, 동률은 먼저 던진 쪽으로 한 번만 이동', () => {
    const s = give(lineup(fixture(), ['remnant',5], ['remnant',6]), 'decoy','decoy');
    const same = volley(toss(toss(s,6,1),4),1);
    expect(tiles(same.end)).toEqual([6,6]);
    expect(same.actions).toHaveLength(2);
    expect(tiles(volley(toss(toss(s,5),6,1),1).end)).toEqual([5,6]);
  });

  it('27 섬광이 디코이에 우선하고 둔화의 남은 시간은 감소한다', () => {
    const s = give(lineup(fixture(), ['remnant',6]), 'flash','decoy');
    first(s).slow = 2;
    first(s).grid!.credit = 3210;
    const { end, actions } = volley(toss(toss(s,5,1),'e0'),1);
    expect(actions[0]).toMatchObject({ action: 'flash', decoyResult: 'flash' });
    expect(first(end)).toMatchObject({ aiStep: 1, grid: { tile: 6, credit: 3210 }, slow: 1 });
    expect(first(end).flash).toBeUndefined();
    expect(end.decoys).toBeUndefined();
  });
});

describe('투척 종료와 보스 판정', () => {
  it('28 투척 마지막 처치는 격발 없이 종료하고 진행 중인 디코이와 약실을 정리한다', () => {
    const s = give(fixture([], 'stop'), 'decoy', 'frag');
    first(s).hp = 18;
    const victory = toss(toss(s, 7), 7, 1);
    expect(victory).toMatchObject({ phase: 'victory', turns: 0, throwableKill: 'frag',
      throwables: [null,null], stats: { kills: 1, cartridges: 0, attacks: 0 } });
    expect(victory.decoys).toBeUndefined();
    expect(victory.deck!.chamber).toBeUndefined();
    expect(victory.deck!.exhausted).toEqual([]);
    const lethal = give(lineup(fixture(), ['burstSac',2]), 'frag');
    first(lethal).hp = 1;
    first(lethal).flash = true;
    lethal.playerHp = 1;
    const defeat = resolveThrow(lethal, { itemId: '물품0', center: 2 }, {},
      events => expect(events).toContainEqual({ type: 'rupture', enemyId: 'e0', damage: 1 }));
    expect(defeat).toMatchObject({ phase: 'defeat', deathCause: 'rupture', playerHp: 0, throwables: [null,null] });
  });

  it('28 부활 대기에는 적 행동만 진행하고 정규 추가 뽑기·약실 소비·행동 제어 전파가 없다', () => {
    const s = give(lineup(fixture([], 'reinforced'), ['remnant',5]), 'frag');
    Object.assign(first(s), { hp: 10, slow: 2, flash: true, mutations: ['undying'] });
    const pending = toss(s,5);
    expect(canAdvance(pending)).toBe(true);
    expect(pending.targetId).toBe('');
    expect([...resolveLabVolley(pending, [], {}, 'current', { copyIds: [] })]).toEqual([]);
    const { shots, actions, end } = volley(pending, 0, { advance: true });
    expect(shots).toHaveLength(0);
    expect(actions).toHaveLength(0);
    expect(first(end)).toMatchObject({ hp: 1, life: 2, aiStep: 0 });
    expect(first(end).flash).toBeUndefined();
    expect(first(end).slow).toBeUndefined();
    expect(end.deck!.hand).toHaveLength(6);
    expect(end.deck!.chamber).toEqual(s.deck!.chamber);
    expect(canAdvance(end)).toBe(false);
    expect(end.targetId).toBe('e0');
  });

  it('28 파편 사망 패시브를 한 번 적용하고 새 분열체를 재타격하지 않으며 확인 사살은 실탄에 남겨 둔다', () => {
    const s = give(lineup(fixture(['reinforced']), ['remnant',5], ['remnant',9], ['remnant',3]), 'frag');
    s.perks = ['confirm'];
    Object.assign(first(s), { hp: 5, flash: true, slow: 2, mutations: ['division'] });
    s.enemies[1]!.hp = 1;
    const next = toss(s,5,0,{ rail: 'highIntensityFlashlight' });
    const child = next.enemies.at(-1)!;
    expect(child).toMatchObject({ origin: 'division', awaitingPlanning: true });
    expect(child.hp).toBe(child.maxHp);
    expect(child.flash).toBeUndefined();
    expect(child.slow).toBeUndefined();
    expect(next.targetId).toBe('e1');
    expect(next.enemies[1]!.vulnerable).toMatchObject({ remaining: 1, percent: 25 });
    expect(next.stats).toMatchObject({ kills: 1, summons: 1, hits: 2, attacks: 0 });
    expect(volley(next,1).post.deck!.hand).toEqual([{ id: 0, round: 'reinforced' }]);
  });

  it.each([4,11,18,19,20,21])('%i 보스·부위는 제어 면역, 저지탄 피해와 소진 및 파편은 적용', depth => {
    const s = fixture(['stop'], undefined, depth);
    expect(s.enemies.every(controlImmune)).toBe(true);
    const tile = first(s).grid!.tile;
    for (const item of ['flash','pressure','sticky','decoy'] as const) {
      give(s,item);
      const aim = item === 'flash' ? { targetId: first(s).id } : { center: tile };
      expect(resolveThrow(s, { itemId: '물품0', ...aim })).toBe(s);
    }
    const next = toss(give(s,'frag'),tile);
    expect(first(next).hp).toBeLessThan(first(s).hp);
    const { shots, end } = volley(next,1);
    expect(shots[0]!.shot.removed).toBeGreaterThan(0);
    expect(shots[0]!.shot.movement).toBeUndefined();
    expect(end.deck!.exhausted!.map(c => c.id)).toEqual([0]);
  });

  it('04 성채수는 절반 이하에서 2단계, 11 만개수는 개방 후의 파편 실손만 차단에 반영한다', () => {
    const wall = give(fixture([], undefined, 4), 'frag');
    first(wall).hp = 160;
    expect(first(toss(wall, 10))).toMatchObject({ bossPhase: 2, hp: 142 });
    const flower = give(fixture([], 'standard', 11), 'frag','frag');
    const closed = toss(flower,8);
    expect(first(closed).flower).toMatchObject({ leaves: 3, loss: 0 });
    const open = volley(closed,2).end;
    expect(first(open).flower).toMatchObject({ leaves: 0, loss: 0 });
    expect(first(toss(open,8,1)).flower).toMatchObject({ leaves: 0, loss: 18 });
  });

  it.each([8,15])('%i 정예는 일반 제어 가능, 파편은 잎과 독침 직격 카운터를 건드리지 않는다', depth => {
    const s = give(fixture([],undefined,depth), 'flash','frag');
    const enemy = s.enemies.find(e => e.archetype === 'stinger' || e.archetype === 'bloomer')!;
    if (depth === 15) enemy.spikes = 2;
    const next = toss(toss(s, enemy.id), enemy.grid!.tile, 1);
    expect(next.enemies.find(e => e.id === enemy.id)).toMatchObject({ flash: true, directHitsThisTurn: 0,
      ...(depth === 15 && { spikes: 2 }) });
  });

  it.each([16,17])('29 %i 감응체는 약실 공격 포함 4발에 반격한다. 섬광은 반격을 막지 못하며 파편 처치는 예외', depth => {
    const s = give(fixture([], 'vulnerability', depth), 'flash','frag');
    const marked = toss(s, first(s).id);
    const { actions } = volley(marked,3);
    expect(actions.slice(0,2).map(f => f.action)).toEqual(['counter','flash']);
    const held = volley(fixture([],undefined,depth),4,{ reserveId: 3 });
    expect(held.end.stats.attacks).toBe(3);
    expect(held.actions.some(f => f.action === 'counter')).toBe(false);
    first(marked).hp = 1;
    const killed = toss(marked,first(marked).grid!.tile,1);
    expect(volley(killed,3).actions.some(f => f.action === 'counter')).toBe(false);
  });

  it('29 청음수는 정규 용량 그대로, 약실 공격은 합산하고 지원탄·이월·투척은 세지 않는다', () => {
    const s = give(fixture(['preserve_round'], 'vulnerability', 18), 'frag');
    const frag = toss(s,8);
    expect(first(frag).hearing).toMatchObject({ odd: 4, even: 4, limit: 7, shots: 0 });
    const firstTurn = volley(frag,4,{ reserveId: 3 });
    expect(first(firstTurn.end).hearing!.shots).toBe(3);
    const second = volley(firstTurn.end,4);
    expect(first(second.post).hearing).toMatchObject({ shots: 8, limit: 7 });
    expect(second.actions[0]).toMatchObject({ action: 'slam', rawDamage: 2 });
    expect(first(second.end).hearing!.limit).toBe(6);
  });

  it('19 문지기 팔 차단은 파편과 약실 실손을 포함하며 파괴 후 본체로 표적과 취약을 넘긴다', () => {
    const s = give(fixture([], 'reinforced', 19), 'frag');
    s.boss!.interrupted.claw = 31;
    const damaged = toss(s, 5);
    expect(damaged.boss!.interrupted.claw).toBe(49);
    const claw = volley(damaged,0).post;
    expect(claw.boss!.interrupted.claw).toBe(65);
    expect(claw.boss!.records).toHaveLength(0);
    alive(damaged,'claw')!.hp = 1;
    const broken = volley(damaged,0).post;
    expect(broken.targetId).toBe('body');
    expect(alive(broken,'body')!.vulnerable).toMatchObject({ remaining: 3 });
    s.turns = 2;
    planBoss(s,4);
    s.boss!.interrupted.hammer = 72;
    expect(toss(s,5).boss!.interrupted.hammer).toBe(90);
    alive(s,'body')!.hp = 1;
    expect(toss(s,8)).toMatchObject({ phase: 'victory', throwableKill: 'frag' });
  });

  it('30 기원체는 약실과 파편 기록 없이 2번 지원탄 0, 이월 4번 누락을 판정한다', () => {
    const s = give(fixture(['lead_round','reinforced'], 'standard', 20), 'frag');
    const damaged = toss(s,8);
    expect(damaged.boss!.records).toEqual([]);
    const failed = volley(damaged,2,{ cells: [1,3], reserveId: 1 }).post.boss!;
    expect(failed.records).toMatchObject([{ cell: 1, removed: 0 }]);
    expect(failed.beat).toMatchObject({ weak: 2, strong: 4, missing: true, success: false });
    const success = volley(damaged,2,{ cells: [1,3] }).post.boss!;
    expect(success.records.map(r => r.cell)).toEqual([1,3]);
    expect(success.beat).toMatchObject({ missing: false, success: true });
  });

  it('31 심연은 마지막 정규 실손을 기준으로 만탄 이월은 지연, 부분 이월은 즉시, 약실·투척 단독은 없음', () => {
    const s = give(fixture([], 'reinforced', 21), 'frag');
    const frag = toss(s, 8);
    expect(frag.boss!.generated).toBeUndefined();
    const full = volley(frag,4,{ reserveId: 3 });
    expect(full.post.boss!.records.map(r => r.cell)).toEqual([0,1,2]);
    expect(full.post.boss!.generated).toMatchObject({ copyId: 2, power: full.shots.at(-1)!.shot.removed + 80, method: 'delayed' });
    const partial = volley(frag,3,{ reserveId: 2 });
    expect(partial.post.boss!.generated).toMatchObject({ copyId: 1, method: 'instant' });
    const single = volley(frag,0).post.boss!;
    expect(single.generated).toBeUndefined();
    expect(single.records).toHaveLength(0);
    for (const part of s.enemies) part.hp = 1;
    const exposed = toss(s,8);
    expect(exposed.targetId).toBe('core');
    expect(alive(exposed,'core')!.hp).toBe(1000);
    expect(exposed.boss!.generated).toBeUndefined();
  });
});
