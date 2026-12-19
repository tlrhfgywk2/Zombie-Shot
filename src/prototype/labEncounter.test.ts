import type { BalanceEra } from '../data/previousAttachmentBalance';
import { describe, expect, it } from 'vitest';
import { DEFAULT_ARENA, type Archetype, type EnemySetup } from './labArena';
import { runThreatForecast } from './labMonsters';
import { enemyThreat, enemyIntent, enemyPrepared, frameDelayMs, resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter } from './labEncounter';
import { canReserve, normalizeReservations, restoreStock, type AmmoStock } from './labStock';
import { resolveVolley, startEncounter, isRound, isRoundForEra, type Round } from './rules';
import { BUILDS } from './labPresets';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import type { StagePreset } from './labPresets';

function enemy(order: number, hp: number, archetype: Archetype = 'remnant', extra: Partial<EnemySetup> = {}): EnemySetup {
  return { id: `e${order}`, order, archetype, hp, position: { x: (order - 1) * 1.5, z: 12 }, ...extra };
}
function start(enemies: EnemySetup[], stock: AmmoStock = {}, targetId?: string, playerHp?: number) {
  const stage: StagePreset = { version: 1, id: 'test', name: '검증', purpose: '', seed: 0, arena: { ...DEFAULT_ARENA }, enemies };
  return startLabEncounter(stage, stock, targetId, playerHp, [], Object.keys(stock).every(isRound) ? 'v15' : 'v11');
}
const standard: Round[] = Array<Round>(4).fill('standard');
function fire(state: LabEncounter, slots: Round[] = standard, loadout: LoadoutSnapshot = {}, era: BalanceEra = slots.every(isRound) ? 'v15' : 'v11') {
  const frames = [...resolveLabVolley(state, slots, loadout, era)];
  const shots = frames.filter(f => f.kind === 'shot');
  const actions = frames.filter(f => f.kind === 'approach');
  return { frames, shots, actions, events: frames.flatMap(f => f.events), end: frames.at(-1)?.state ?? state };
}

describe('탄 경계, 표적 순서와 공간 판정', () => {
  it.each(BUILDS.filter(b => b.magazine.every(r => isRoundForEra(r, 'v15'))))('$id 단일 적의 기존 탄환·반향·부착물 수치와 일치한다', build => {
    const fixture = enemy(0, 1000, 'remnant', { position: { x: 0, z: 8 }, initialVulnerability: 25, initialExplosion: 6 });
    const state = start([fixture], build.ownedAmmo);
    state.enemies[0]!.wound = 3;
    state.weaponHeat = 10;
    const reference = { ...startEncounter({ maxHp: 1000, distance: 8, approach: 1, initialVulnerability: 25,
      initialExplosion: 6, initialHeat: 10 }), wound: 3 };
    const old = [...resolveVolley(reference, build.magazine, build.attachments, 'v15')];
    const current = fire(state, build.magazine, build.attachments);
    expect(current.shots.map(f => f.shot)).toEqual(old.flatMap(f => f.kind === 'shot' ? [f.shot] : []));
    expect(current.frames.flatMap(f => f.kind === 'echo' ? [f.echo] : [])).toEqual(old.flatMap(f => f.kind === 'echo' ? [f.echo] : []));
    const end = old.at(-1)!.state;
    expect(current.end).toMatchObject({ turns: end.turns, weaponHeat: end.weaponHeat, phase: end.phase });
    expect(current.end.enemies[0]).toMatchObject({ hp: end.hp, wound: end.wound, explosionStack: end.explosionStack,
      vulnerable: end.vulnerable, position: { x: 0, z: end.distance } });
  });

  it('중간 순번을 골라 다단탄의 잔여 타격을 멈추고 다음 탄부터 순번을 순환한다', () => {
    const state = start([enemy(2, 6), enemy(0, 60), enemy(1, 1)], { split_round: 1 }, 'e1');
    const result = fire(state, ['split_round', 'standard', 'standard', 'standard']);
    expect(result.shots.map(f => f.targetId)).toEqual(['e1', 'e2', 'e0', 'e0']);
    expect(result.shots[0]!.shot.hits).toHaveLength(1);
    expect(result.end.targetId).toBe('e0');
    expect(selectStartingTarget(result.end, 'e1')).toBe(result.end);
  });

  it('가까운 두 표적에 기폭해 죽은 이웃을 건너뛰고 먼 표적에 새 전이 이력으로 시작한다', () => {
    const state = start([
      enemy(0, 1, 'remnant', { initialExplosion: 20 }),
      enemy(1, 10), enemy(2, 120, 'remnant', { position: { x: 7, z: 11 } }),
    ], { conduit_round: 1, pulse_round: 1 });
    const result = fire(state, ['conduit_round', 'pulse_round', 'standard', 'standard']);
    expect(result.shots.map(f => f.targetId)).toEqual(['e0', 'e2', 'e2', 'e2']);
    expect(result.shots[0]!.shot.explosion?.hits.map(h => h.lane)).toEqual([1]);
    expect(result.shots[1]!.shot.hits[0]!.impactBonus).toBe(0);
    expect(result.shots[1]!.shot.hits[1]!.appliedTransferBps).toBe(2000);
    expect(result.end.stats).toMatchObject({ kills: 2, damage: { explosion: 20 } });
  });

  it('공간 반경의 중앙·양옆 예시 피해 24를 재현하고 순번과 외형을 바꿔도 유지한다', () => {
    const target = enemy(1, 500, 'remnant', { initialExplosion: 6, position: { x: 0, z: 8 } });
    const left = enemy(2, 100, 'colossus', { position: { x: -2.8, z: 8 } });
    const right = enemy(0, 100, 'remnant', { position: { x: 2.8, z: 8 } });
    for (const pair of [[left, right], [{ ...left, order: 0, archetype: 'remnant' as const }, { ...right, order: 2 }]]) {
      const opening = fire(start([target, ...pair], {}, target.id)).shots[0]!;
      expect(opening.state.stats.hpRemoved).toBe(24);
      expect(opening.state.enemies.find(e => e.id === target.id)?.hp).toBe(488);
      expect(opening.shot.explosion?.hits).toHaveLength(3);
    }
  });

  it('상처·취약·폭발·집속 이력은 적마다, 후속·복제·열은 탄창과 무기에 남는다', () => {
    const state = start([enemy(0, 7, 'remnant', { initialVulnerability: 25 }), enemy(1, 250)],
      { wounding_round: 1, follow_up: 1, copy: 1, convergence_round: 1 });
    state.enemies[0]!.wound = 2;
    const result = fire(state, ['wounding_round', 'follow_up', 'copy', 'convergence_round'], { optic: 'pistolScope' }, 'v12');
    expect(result.shots.map(f => [f.targetId, f.shot.heatBefore, f.shot.percent]))
      .toEqual([['e0', 0, 25], ['e1', 5, 0], ['e1', 10, 0], ['e1', 10, 0]]);
    expect(result.shots[1]!.shot).toMatchObject({ bonus: 7.5, hits: [{ woundDamage: 0, impactBonus: 0 }] });
    expect(result.shots[2]!.shot).toMatchObject({ bonus: 7.5, source: 'follow_up' });
    expect(result.shots[3]!.shot).toMatchObject({ bonus: 4, activations: [] });
    expect(result.shots[0]!.shot.activations).toMatchObject([{ id: 'pistolScope' }]);
    expect(result.shots[1]!.shot.activations).toEqual([]);
    expect(result.end.enemies[1]!.explosionStack).toBe(0);
    expect(result.end.weaponHeat).toBe(7.5);
    expect(result.end.enemies.every(e => e.qualifyingHitCount === 0 && !e.previousQualifyingHit)).toBe(true);
  });

  it('원래 표적 사망 뒤 반향을 취소하고 생존한 적의 반향만 순서대로 처리한다', () => {
    const state = start([enemy(0, 6), enemy(1, 100)], { echo_round: 3 });
    const result = fire(state, ['echo_round', 'standard', 'echo_round', 'echo_round']);
    expect(result.frames.filter(f => f.kind === 'echo').map(f => [f.targetId, f.echo.shotIndex])).toEqual([['e1', 2], ['e1', 3]]);
  });

  it('v11 자동 전환 시 조준경과 제동기의 구 발사 조건을 재생한다', () => {
    const state = start([enemy(0, 1), enemy(1, 500)]);
    const result = fire(state, Array<Round>(5).fill('standard'), {
      magazine: 'extendedMagazine', optic: 'pistolScope', muzzle: 'muzzleBrake',
    }, 'v11');
    expect(result.shots.map(f => f.shot.directBases[0]!.adjusted)).toEqual([7, 7, 7, 10, 10]);
    expect(result.shots.map(f => f.shot.heatAfter - f.shot.heatBefore)).toEqual([14, 19, 14, 19, 14]);
    expect(result.end.stats.activations).toMatchObject({ pistolScope: 2, muzzleBrake: 2 });
  });
});

describe('연쇄 사망과 적 행동', () => {
  it.each([
    ['remnant', 2, 0, 1, 'contact'],
    ['pouncer', 3, 0, 1, 'contact'],
    ['rambeast', 3.3, 1, 1, 'contact'],
    ['artillery', 4, 0, 1, 'artillery'],
    ['artillery', 4, 1, 2, 'artillery'],
  ] as const)('%s의 두 턴 예고와 두 실제 행동이 일치한다', (kind, z, aiStep, preparation, cause) => {
    const state = start([enemy(0, 500, kind, { position: { x: 0, z }, overrides: { preparation } })], {}, undefined, 100);
    state.enemies[0]!.aiStep = aiStep;
    const original = structuredClone(state);
    const threat = cause === 'contact' ? { kind: 'contact' } : { kind: 'ranged', cause, damage: 12 };
    expect(runThreatForecast(state.arena, state.enemies).get('e0')).toEqual({ inTurns: 2, threat });
    expect(state).toEqual(original);
    const first = fire(state, ['standard']);
    expect(first.actions[0]?.damage).toBe(0);
    expect(runThreatForecast(first.end.arena, first.end.enemies).get('e0')).toEqual({ inTurns: 1, threat });
    const second = fire(first.end, ['standard']);
    expect(second.actions[0]?.damage).toBe(cause === 'contact' ? 100 : 12);
  });

  it('표준 탄창 두 개가 필요한 표적은 첫 사격 결정부터 접촉을 예고한다', () => {
    const state = start([
      enemy(0, 500, 'artillery'),
      enemy(1, 60, 'remnant', { position: { x: 0, z: 2 } }),
    ], {}, 'e0', 100);
    expect(runThreatForecast(state.arena, state.enemies).get('e1')?.inTurns).toBe(2);
    const early = fire(selectStartingTarget(state, 'e1')).end;
    const late = fire(state).end;
    for (const next of [early, late]) expect(runThreatForecast(next.arena, next.enemies).get('e1')?.inTurns).toBe(1);
    expect(fire(selectStartingTarget(early, 'e1')).end).toMatchObject({ phase: 'planning', playerHp: 100 });
    expect(fire(selectStartingTarget(late, 'e1')).end).toMatchObject({ phase: 'defeat', deathCause: 'contact' });
  });

  it('두 턴보다 먼 접촉과 죽은 적은 예고에서 제외하고, 보스 단계 전환 후에 다시 계산한다', () => {
    const state = start([enemy(0, 500, 'remnant', { position: { x: 0, z: 2.01 } }),
      enemy(1, 200, 'colossus', { initialHp: 106, position: { x: 0, z: 8 } })], {}, 'e1', 100);
    expect(runThreatForecast(state.arena, state.enemies).size).toBe(0);
    const first = fire(state, ['standard']);
    const forecast = runThreatForecast(first.end.arena, first.end.enemies);
    expect(forecast.get('e1')).toEqual({ inTurns: 1, threat: { kind: 'ranged', cause: 'shockwave', damage: 18 } });
    first.end.enemies[1]!.hp = 0;
    expect(runThreatForecast(first.end.arena, first.end.enemies).has('e1')).toBe(false);
  });

  it.each([
    ['remnant', 1, 0, 'move', 100], ['remnant', 1, 0, 'move', 1],
    ['pouncer', 3, 1, 'leap', 100], ['rambeast', 3.3, 2, 'charge', 100],
    ['colossus', 2.5, 3, 'heavyAdvance', 100],
  ] as const)('%s의 성공한 접촉은 남은 체력을 0으로 만들고 후속 적 행동을 종료한다', (kind, z, aiStep, action, hp) => {
    const state = start([enemy(0, 500, kind, { position: { x: 0, z } }), enemy(1, 100, 'broodmother')], {}, undefined, hp);
    state.enemies[0]!.aiStep = aiStep;
    expect(enemyThreat(state.enemies[0]!)).toEqual({ kind: 'contact' });
    const volley = fire(state, ['standard']);
    expect(volley.actions.map(a => [a.actorId, a.action, a.damage, a.lethal])).toEqual([['e0', action, hp, true]]);
    expect(volley.end).toMatchObject({ playerHp: 0, phase: 'defeat', deathCause: 'contact', stats: { damageTaken: hp, summons: 0 } });
    expect(volley.actions.map(frameDelayMs)).toEqual([0]);
    expect(fire(volley.end).frames).toHaveLength(0);
  });

  it.each([
    ['pouncer', 2, 0, 'prepare'], ['rambeast', 1, 1, 'brace'], ['colossus', 1.5, 1, 'windup'],
    ['remnant', 1.01, 0, 'move'], ['pouncer', 3.01, 1, 'leap'], ['rambeast', 3.31, 2, 'charge'],
  ] as const)('%s의 준비 행동 또는 닿지 않은 이동은 체력을 보존한다', (kind, z, aiStep, action) => {
    const state = start([enemy(0, 500, kind, { position: { x: 0, z } })], {}, undefined, 100);
    state.enemies[0]!.aiStep = aiStep;
    expect(enemyThreat(state.enemies[0]!)).toBeUndefined();
    const volley = fire(state, ['standard']);
    expect(volley.actions[0]).toMatchObject({ action, damage: 0, lethal: false });
    expect(volley.end).toMatchObject({ playerHp: 100, phase: 'planning' });
  });

  it.each([[100, 88, false], [12, 0, true], [5, 0, true]] as const)('포격은 현재 체력 %i에서 체력을 %i로 낮춘다', (entryHp, hp, lethal) => {
    const state = start([enemy(0, 500, 'artillery')], {}, undefined, entryHp);
    state.enemies[0]!.aiStep = 3;
    expect(enemyThreat(state.enemies[0]!)).toMatchObject({ kind: 'ranged', damage: 12 });
    const volley = fire(state, ['standard']);
    expect(volley.actions[0]).toMatchObject({ action: 'ranged', damage: entryHp - hp, lethal });
    expect(volley.end.playerHp).toBe(hp);
    expect(volley.end.phase).toBe(lethal ? 'defeat' : 'planning');
    expect(volley.end.deathCause).toBe(lethal ? 'artillery' : undefined);
  });

  it('런 보스는 절반에서 새 공격을 예고하고 체력을 회복하지 않는다', () => {
    const state = start([enemy(0, 200, 'colossus', { initialHp: 106 })], {}, undefined, 100);
    const half = fire(state, ['standard']);
    expect(half.shots[0]?.state.enemies[0]).toMatchObject({ hp: 100, bossPhase: 2, aiStep: 0 });
    expect(half.actions[0]).toMatchObject({ action: 'windup', damage: 0 });
    const boss = half.end.enemies[0]!;
    expect(enemyIntent(boss)).toBe('2단계 · 충격파');
    expect(enemyThreat(boss)).toEqual({ kind: 'ranged', damage: 18, cause: 'shockwave' });
    const strike = fire(half.end, ['standard']);
    expect(strike.actions[0]).toMatchObject({ action: 'ranged', damage: 18 });
    expect(enemyIntent(strike.end.enemies[0]!)).toBe('2단계 · 충격파 준비');
    expect(strike.end.playerHp).toBe(82);
    const lethal = fire({ ...half.end, playerHp: 18 }, ['standard']);
    expect(lethal.end).toMatchObject({ phase: 'defeat', playerHp: 0, deathCause: 'shockwave' });
  });

  it('런에서 새끼를 계속 처치해도 어미가 성공시키는 소환은 두 번이다', () => {
    let state = start([enemy(0, 400, 'broodmother', { overrides: { summonHp: 5 } })], {}, undefined, 100);
    for (let turn = 0; turn < 7; turn++) {
      const child = state.enemies.find(e => e.ownerId && e.hp > 0);
      if (child) state = selectStartingTarget(state, child.id);
      const volley = fire(state, ['standard']);
      expect(volley.frames.every(f => f.state.enemies.filter(e => e.hp > 0).length <= 4)).toBe(true);
      state = volley.end;
    }
    expect(state.stats.summons).toBe(2);
    expect(state.enemies[0]?.summonsRemaining).toBe(0);
    expect(enemyIntent(state.enemies[0]!)).toBe('접근');
  });

  it('파열 피해와 같은 폭발의 이웃별 피해는 각자 가진 취약과 상처만큼 증폭된다', () => {
    const state = start([enemy(0, 2, 'burstSac', { initialExplosion: 8 }),
      enemy(1, 250, 'remnant', { initialVulnerability: 25 }), enemy(2, 250)], {}, undefined, 100);
    state.enemies[1]!.wound = 8;
    const result = fire(state, ['standard']);
    const blast = result.shots[0]!.shot.explosion!;
    expect(blast.hits.map(h => h.hit.damage)).toEqual([20, 8]);
    const burst = result.events.find(e => e.type === 'burst')!;
    expect(burst.hits.map(h => h.hit.damage)).toEqual([50, 32]);
    expect(result.end.stats.hits).toBe(5);
  });

  it.each([
    ['artillery', [false, true, true, true, false]],
    ['pouncer', [false, true, true, true, false]],
    ['rambeast', [false, false, true, true, true, false]],
    ['colossus', [false, false, true, true, true, false]],
  ] as const)('%s 준비 자세를 준비 시작부터 공격 직전까지 유지한다', (archetype, poses) => {
    const state = start([enemy(0, 2000, archetype, { overrides: { preparation: 3 } })]);
    const actor = state.enemies[0]!;
    expect(poses.map((_, aiStep) => enemyPrepared({ ...actor, aiStep }))).toEqual(poses);
    expect(enemyPrepared({ ...actor, aiStep: 2, hp: 0 })).toBe(false);
  });

  it('가장 큰 정수 순번을 가져온 뒤에도 소환 순번과 저작 데이터가 보존된다', () => {
    const max = Number.MAX_SAFE_INTEGER;
    const mother = enemy(0, 700, 'broodmother', { order: max });
    const adult = enemy(1, 500, 'remnant', { order: max - 1 });
    const state = start([mother, adult], {}, adult.id);
    const one = fire(state);
    const two = fire(one.end);
    const three = fire(two.end);
    const roster = three.end.enemies;
    expect(roster.map(e => e.id).slice(0, 2)).toEqual([adult.id, mother.id]);
    expect(roster).toHaveLength(4);
    expect(roster.every(e => Number.isSafeInteger(e.order))).toBe(true);
    expect(new Set(roster.map(e => e.order)).size).toBe(4);
    expect(mother.order).toBe(max);
  });

  it('파열낭 연쇄로 무덤어미가 죽어도 파열 범위 밖의 새끼는 살아서 행동한다', () => {
    const a = enemy(0, 1, 'burstSac', { position: { x: -3, z: 10 } });
    const b = enemy(1, 25, 'burstSac', { position: { x: 0, z: 10 } });
    const mother = enemy(2, 32, 'broodmother', { position: { x: 2.7, z: 10 } });
    const child = enemy(3, 35, 'remnant', { position: { x: 5, z: 10 }, ownerId: mother.id });
    const result = fire(start([a, b, mother, child]), ['standard']);
    expect(result.shots).toHaveLength(1);
    expect(result.events.map(e => [e.type, e.enemyId])).toEqual([
      ['death', 'e0'], ['burst', 'e0'], ['death', 'e1'], ['burst', 'e1'], ['death', 'e2'],
    ]);
    expect(result.end).toMatchObject({ phase: 'planning', targetId: child.id, stats: { hpRemoved: 58, overkill: 12, kills: 3, damage: { burst: 64 } } });
    expect(result.end.enemies[3]).toMatchObject({ hp: 35, ownerId: mother.id });
    expect(result.actions.map(a => a.actorId)).toEqual([child.id]);
  });

  it('파열낭 피해에는 적의 상처가 적용되고 남은 충격 이력이나 직접 타격 수는 바뀌지 않는다', () => {
    const state = start([enemy(0, 1, 'burstSac'), enemy(1, 200)]);
    const neighbor = state.enemies[1]!;
    neighbor.wound = 4;
    neighbor.qualifyingHitCount = 1;
    neighbor.previousQualifyingHit = { finalDamage: 90, ownTransferBps: 4000 };
    const opening = fire(state).shots[0]!;
    const burst = opening.events.find(e => e.type === 'burst')!;
    expect(burst.hits[0]!.hit).toMatchObject({ source: 'burst', modifiedDamage: 32, woundDamage: 4, impactBonus: 0 });
    expect(opening.state.enemies[1]).toMatchObject({ qualifyingHitCount: 1, previousQualifyingHit: neighbor.previousQualifyingHit, directHitsThisTurn: 0 });
  });

  it.each(['artillery', 'broodmother'] as const)('반향으로 %s 처치 후 준비된 행동을 건너뛴다', archetype => {
    const state = start([enemy(0, 10, archetype), enemy(1, 100)], { echo_round: 1, vulnerability: 3 });
    if (archetype === 'artillery') state.enemies[0]!.aiStep = 3;
    const result = fire(state, ['vulnerability', 'vulnerability', 'vulnerability', 'echo_round']);
    expect(result.frames.find(f => f.kind === 'echo')).toMatchObject({ targetId: 'e0', echo: { hit: { after: 0 } } });
    expect(result.actions.map(f => f.actorId)).toEqual(['e1']);
    expect(result.end).toMatchObject({ phase: 'planning', stats: { summons: 0, kills: 1 } });
  });

  it('두 어미 중 첫 개체만 마지막 자리를 쓰고 생성된 개체는 다음 행동 묶음부터 움직인다', () => {
    const state = start([enemy(0, 1000, 'broodmother'), enemy(1, 1000, 'broodmother'), enemy(2, 1000)], {}, 'e2');
    const one = fire(state);
    expect(one.actions.map(a => a.action)).toEqual(['summon', 'skipSummon', 'move']);
    const baby = one.end.enemies.find(e => e.ownerId === 'e0')!;
    expect(baby).toMatchObject({ hp: 35, aiStep: 0 });
    expect(one.end.targetId).toBe('e2');
    expect(one.end.enemies.filter(e => e.hp > 0)).toHaveLength(4);
    const two = fire(one.end);
    expect(two.actions.map(a => a.action)).toEqual(['move', 'move', 'move', 'move']);
    expect(two.end.enemies.find(e => e.id === baby.id)?.position.z).toBeLessThan(baby.position.z);
    const three = fire(selectStartingTarget(two.end, baby.id));
    expect(three.actions.map(a => a.action)).toEqual(['summon', 'skipSummon', 'move']);
    expect(three.end.stats.summons).toBe(2);
  });

  it('런과 시험장에서 무덤어미가 죽어도 소환된 새끼를 처치할 때까지 전투가 이어진다', () => {
    for (const playerHp of [undefined, 100]) {
      const mother = enemy(0, 9, 'broodmother', { overrides: { summonHp: 8 } });
      const first = fire(start([mother], {}, mother.id, playerHp), ['standard']);
      const child = first.end.enemies[1]!;
      expect(child).toMatchObject({ hp: 8, ownerId: mother.id, origin: 'summon', aiStep: 0 });
      const second = fire(first.end, ['standard']);
      expect(second.events).toEqual([{ type: 'death', enemyId: mother.id }]);
      expect(second.end).toMatchObject({ phase: 'planning', targetId: child.id });
      expect(second.end.enemies[1]).toMatchObject({ hp: child.hp, ownerId: mother.id, aiStep: 1 });
      expect(second.actions.map(a => a.actorId)).toEqual([child.id]);
      expect(fire(second.end, ['standard', 'standard']).end).toMatchObject({ phase: 'victory', stats: { kills: 2, summons: 1 } });
    }
  });

  it.each(['artillery', 'remnant'] as const)('%s의 패배 행동 이후의 이동과 소환을 즉시 중단한다', archetype => {
    const threat = enemy(0, 500, archetype, { position: { x: 0, z: 1 } });
    const state = start([threat, enemy(1, 350, 'broodmother'), enemy(2, 90)], { vulnerability: 4 });
    if (archetype === 'artillery') state.enemies[0]!.aiStep = 3;
    const result = fire(state, Array<Round>(4).fill('vulnerability'));
    expect(result.actions.map(a => [a.actorId, a.lethal])).toEqual([['e0', true]]);
    expect(result.end).toMatchObject({ phase: 'defeat', turns: 1, remainingAmmo: { vulnerability: 4 }, finalStock: { vulnerability: 0 },
      stats: { summons: 0, cartridges: 4 } });
    expect(result.end.enemies.slice(1)).toEqual(state.enemies.slice(1));
    expect(fire(result.end).frames).toHaveLength(0);
  });
});

describe('유한 재고와 독립 스냅샷', () => {
  it('다섯 발 전부 쓸 수 있고 종료 즉시 정확한 보유량으로 복원한다', () => {
    const owned = { follow_up: 5, reinforced: 1 };
    const target = enemy(0, 180, 'remnant', { position: { x: 0, z: 3 } });
    const state = start([target], owned);
    const plan: Round[] = Array<Round>(4).fill('follow_up');
    const before = structuredClone(state);
    const one = fire(state, plan);
    expect(fire(state, plan).frames).toEqual(one.frames);
    expect(state).toEqual(before);
    expect(one.end.remainingAmmo.follow_up).toBe(1);
    expect(fire(one.end, plan).frames).toEqual([]);
    const two = fire(one.end, ['follow_up', 'standard', 'standard', 'standard']);
    expect(two.end.remainingAmmo.follow_up).toBe(0);
    const three = fire(two.end);
    expect(three.end).toMatchObject({ phase: 'defeat', stats: { usedAmmo: { follow_up: 5 } }, remainingAmmo: owned, finalStock: { follow_up: 0 } });
    expect(restoreStock(restoreStock(three.end.ownedAmmo))).toEqual(owned);
  });
  it('실제 한 발만 차감하고 뒤 미발사 탄약과 숨겨진 슬롯 예약을 해제한다', () => {
    const own = { split_round: 1, follow_up: 5 };
    const slots: Round[] = ['split_round', 'follow_up', 'follow_up', 'follow_up'];
    const plan = start([enemy(0, 1)], own);
    const result = fire(plan, slots);
    expect(result.shots[0]!.shot.hits).toHaveLength(1);
    expect(result.end).toMatchObject({ stats: { cartridges: 1, usedAmmo: { split_round: 1 } }, finalStock: { split_round: 0, follow_up: 5 }, remainingAmmo: own });
    expect(canReserve({ follow_up: 1 }, ['follow_up', null, 'follow_up'])).toBe(false);
    expect(normalizeReservations({ follow_up: 1 }, slots, 3)).toEqual([null, 'follow_up', null]);
    expect(normalizeReservations({ follow_up: 1 }, slots, 5)).toEqual([null, 'follow_up', null, null, null]);
    expect(fire(plan, slots, { magazine: 'lightweightMagazine' }).frames).toEqual([]);
  });
});

describe('현행 작전의 근접 피해', () => {
  function encounter(enemies: EnemySetup[], hp = 5) {
    return startLabEncounter({ version: 1, id: 'melee', name: '근접', purpose: '', seed: 0,
      arena: { ...DEFAULT_ARENA }, enemies }, {}, undefined, hp);
  }

  it.each([
    ['remnant', 1, 0, 2], ['burstSac', 0.7, 0, 2], ['broodmother', 0.6, 1, 2],
    ['pouncer', 3, 1, 2], ['rambeast', 0.8, 0, 2], ['rambeast', 3.3, 2, 4],
    ['colossus', 0.5, 0, 2], ['colossus', 2.5, 3, 4],
  ] as const)('%s 거리 %f 행동 단계 %i에서 예고와 실제 피해는 %i', (type, z, aiStep, damage) => {
    const state = encounter([enemy(1, 500, type, { position: { x: 0, z } })]);
    state.enemies[0]!.aiStep = aiStep;
    expect(runThreatForecast(state.arena, state.enemies).get('e1')).toEqual({
      inTurns: 1, threat: { kind: 'contact', damage },
    });
    const result = fire(state, ['standard'], {}, 'current');
    expect(result.actions[0]).toMatchObject({ damage, lethal: false });
    expect(result.end).toMatchObject({ playerHp: 5 - damage, phase: 'planning', stats: { damageTaken: damage } });
    expect(result.end.deathCause).toBeUndefined();
  });

  it('돌진 준비에는 피해가 없고, 다음 턴 체력 4에서 돌진을 맞으면 사망한다', () => {
    const state = encounter([enemy(1, 500, 'rambeast', { position: { x: 0, z: 3 } })], 4);
    state.enemies[0]!.aiStep = 1;
    expect(runThreatForecast(state.arena, state.enemies).get('e1')).toMatchObject({ inTurns: 2, threat: { damage: 4 } });
    const prepared = fire(state, ['standard'], {}, 'current').end;
    expect(prepared.playerHp).toBe(4);
    expect(fire(prepared, ['standard'], {}, 'current').end).toMatchObject({ playerHp: 0, deathCause: 'contact', phase: 'defeat' });
  });

  it('동시 접근은 순서대로 처리하고 사망 시 실제로 잃은 체력까지만 기록한다', () => {
    const state = encounter([
      enemy(1, 500, 'remnant', { position: { x: -0.6, z: 0.6 } }),
      enemy(2, 500, 'remnant', { position: { x: 0.6, z: 0.6 } }),
      enemy(3, 500, 'broodmother'),
    ], 3);
    const result = fire(state, ['standard'], {}, 'current');
    expect(result.actions.map(a => [a.damage, a.lethal])).toEqual([[2, false], [1, true]]);
    expect(result.end).toMatchObject({ playerHp: 0, deathCause: 'contact', stats: { damageTaken: 3, summons: 0 } });
  });
});
