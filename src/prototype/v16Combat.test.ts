import { describe, expect, it, vi } from 'vitest';
import { CombatController } from './CombatController';
import { DEFAULT_ARENA, type EnemySetup } from './labArena';
import { resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter } from './labEncounter';
import { burstSacDanger, enemyThreat, movement, settleDeaths } from './labMonsters';
import { labTestSetup } from './labTestSetup';
import { resolveVolley, startEncounter, type Round } from './rules';
import { PLAYER_MAX_HP } from './runEnemyTuning';
import type { MutationId } from './mutations';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';

const stock = { explosive: 4, highExplosive: 4, residual: 4, copy: 3, split_round: 2, dispersal: 2,
  transmute_round: 2, vulnerability: 2, amplify_round: 2, insulate_round: 4, reinforced: 3 };
function unit(order = 1, partial: Partial<EnemySetup> = {}): EnemySetup {
  return { id: `e${order}`, order, archetype: 'remnant', hp: 500, position: { x: (order - 1) * 2, z: 8 }, ...partial };
}
function start(enemies = [unit()], hp = PLAYER_MAX_HP, mutations: MutationId[] = [], gear: LoadoutSnapshot = {}) {
  return startLabEncounter({ version: 1, id: 'v16', name: '전투 검증', purpose: '', seed: 0,
    arena: { ...DEFAULT_ARENA }, enemies }, stock, undefined, hp, mutations, 'v16', gear);
}
function fire(state: LabEncounter, magazine: Round[], gear: LoadoutSnapshot = {}) {
  const frames = [...resolveLabVolley(state, magazine, gear)];
  const shots = frames.filter(f => f.kind === 'shot');
  return { frames, shots, end: frames.at(-1)!.state, events: frames.flatMap(f => f.events) };
}

describe('v16 폭발치와 직접 타격', () => {
  it.each<[Round[], number[], number, number]>([
    [['explosive', 'standard', 'standard', 'standard'], [0, 3, 2, 1], 6, 0],
    [['highExplosive', 'standard', 'standard', 'standard'], [0, 6, 5, 4], 15, 3],
    [['highExplosive', 'highExplosive', 'standard', 'standard'], [0, 6, 11, 10], 27, 9],
    [['highExplosive', 'highExplosive', 'highExplosive', 'highExplosive'], [0, 6, 11, 16], 33, 21],
  ])('%j의 탄별 폭발 피해와 다음 턴 잔량', (rounds, powers, total, remaining) => {
    const result = fire(start(), rounds);
    expect(result.shots.map(f => f.shot.explosion?.hits[0]?.hit.damage ?? 0)).toEqual(powers);
    expect(result.end.stats.damage.explosion).toBe(total);
    expect(result.end.enemies[0]!.explosionStack).toBe(remaining);
    const diagnostic = [...resolveVolley(startEncounter({ maxHp: 500, distance: 8, approach: 1 }), rounds, {}, 'v16')];
    expect(diagnostic.filter(f => f.kind === 'shot').map(f => f.shot.explosion?.power ?? 0)).toEqual(powers);
    expect(diagnostic.at(-1)!.state.explosionStack).toBe(remaining);
  });

  it('다음 턴의 잔류탄·복제탄은 유지하고 표준탄은 한 번만 소모한다', () => {
    const prior = fire(start(), ['highExplosive', 'standard', 'standard', 'standard']).end;
    const two = fire(prior, ['residual', 'standard']);
    expect(two.shots.map(f => f.shot.explosion?.power)).toEqual([3, 3]);
    expect(two.end.enemies[0]!.explosionStack).toBe(2);
    const result = fire(prior, ['residual', 'copy', 'standard']);
    expect(result.shots.map(f => f.shot.explosion?.power)).toEqual([3, 3, 3]);
    expect(result.shots.map(f => f.state.enemies[0]!.explosionStack)).toEqual([3, 3, 2]);
    const one = start([unit(1, { initialExplosion: 1 })]);
    expect(fire(one, ['residual']).end.enemies[0]!.explosionStack).toBe(1);
    expect(fire(one, ['standard']).end.enemies[0]!.explosionStack).toBe(0);
    const fresh = fire(start(), ['explosive']);
    expect(fresh.shots[0]!.shot.explosion).toBeNull();
    expect(fresh.end.enemies[0]!.explosionStack).toBe(3);
  });

  it('분열탄의 직접 3타만 상처를 적용하며 이웃의 이력과 폭발치를 유지한다', () => {
    const state = start([unit(1, { initialExplosion: 6 }), unit(2, { initialExplosion: 17 })]);
    for (const enemy of state.enemies) enemy.wound = 6;
    const history = { finalDamage: 19, ownTransferBps: 4000 };
    state.enemies[1]!.previousQualifyingHit = history;
    const result = fire(state, ['split_round']);
    expect(result.shots[0]!.shot.hits.map(h => h.woundDamage)).toEqual([6, 6, 6]);
    expect(result.shots[0]!.shot.explosion!.hits.map(({ hit }) => [hit.damage, hit.woundDamage, hit.impactBonus])).toEqual([[6, 0, 0], [6, 0, 0]]);
    expect(result.shots[0]!.state.enemies[1]).toMatchObject({ explosionStack: 17, previousQualifyingHit: history });
    expect(result.end.stats.damage).toMatchObject({ direct: 9, wound: 18, explosion: 12 });
    expect(result.end.enemies.map(e => [e.wound, e.explosionStack])).toEqual([[3, 5], [3, 17]]);
  });

  it('직접 처치 후 원래 위치에서만 3 m 이내 기폭하고 다음 표적의 상태로 별도 기폭한다', () => {
    const state = start([unit(1, { hp: 1, initialExplosion: 5 }),
      unit(2, { initialExplosion: 8, position: { x: 3, z: 8 } }), unit(3, { position: { x: -3.01, z: 8 } })]);
    const result = fire(state, ['standard', 'standard'], { barrel: 'lightweightBarrel' });
    expect(result.shots[0]!.shot.explosion?.hits.map(h => h.lane)).toEqual([1]);
    expect(result.shots[0]!.state.enemies[0]!.explosionStack).toBe(0);
    expect(result.shots[0]!.state.enemies[1]!.explosionStack).toBe(8);
    expect(result.shots[1]).toMatchObject({ targetId: 'e2', shot: { explosion: { origin: 1, power: 8 }, directBases: [{ adjusted: 12 }] } });
    expect(result.end.enemies[2]!.hp).toBe(500);
    expect(result.end.enemies[1]!.explosionStack).toBe(7);
  });

  it('지원·무효 복제에는 기폭 없고 취약탄과 복제는 직접 타격 없이 한 번씩 기폭한다', () => {
    const state = start([unit(1, { initialExplosion: 6 })]);
    const result = fire(state, ['copy', 'insulate_round', 'vulnerability', 'copy']);
    expect(result.shots.map(f => f.shot.explosion?.power ?? 0)).toEqual([0, 6, 5]);
    expect(result.shots.every(f => f.shot.hits.length === 0)).toBe(true);
    expect(result.end.enemies[0]!.explosionStack).toBe(4);
    expect(result.shots[2]!.shot.explosion?.hits[0]?.hit.damage).toBe(6);
    expect(fire(selectStartingTarget(start([unit(1, { initialExplosion: 6 }), unit(2)]), 'e2'), ['insulate_round']).end.enemies[0]!.explosionStack).toBe(6);
  });

  it('확산과 증폭의 부여량을 기폭 뒤에 더하고 전환은 상처를 먼저 소비한다', () => {
    const state = start([unit(1, { initialExplosion: 5 }), unit(2, { initialExplosion: 7 })]);
    const spread = fire(state, ['amplify_round', 'dispersal']);
    expect(spread.shots[0]!.shot.explosion?.power).toBe(5);
    expect(spread.end.enemies.map(e => e.explosionStack)).toEqual([10, 17]);
    state.enemies[0]!.wound = 6;
    const converted = fire(state, ['transmute_round']);
    expect(converted.shots[0]!.shot).toMatchObject({ convertedWound: 4, convertedStack: 12, hits: [{ woundDamage: 2 }], explosion: { power: 5 } });
    expect(converted.end.enemies[0]).toMatchObject({ wound: 1, explosionStack: 16 });
    state.enemies[0]!.hp = 1;
    expect(fire(state, ['transmute_round']).shots[0]!.state.enemies[0]).toMatchObject({ hp: 0, wound: 0, explosionStack: 0 });
  });

  it('기폭에 개체별 취약과 보호막만 적용하고 기폭 처치도 경량 총열을 발동한다', () => {
    const state = start([unit(1, { initialExplosion: 6, initialVulnerability: 25 }), unit(2, { hp: 1 }),
      unit(3, { initialVulnerability: 50, position: { x: -2, z: 8 } })], 5, ['carapace']);
    state.enemies[1]!.shield = 0;
    const result = fire(state, ['vulnerability', 'standard'], { barrel: 'lightweightBarrel' });
    expect(result.shots[0]!.shot.explosion?.hits.map(({ hit }) => [hit.damage, hit.absorbed])).toEqual([[8, 8], [6, 0], [9, 8]]);
    expect(result.shots[1]!.shot.directBases[0]!.adjusted).toBe(12);
    expect(result.end.stats.kills).toBe(1);
  });
});

describe('v16 생존과 사망 사건', () => {
  it('포격과 충격파는 5 → 4 → 2 → 0, 예고는 피해 없음, 군체는 피해 고정', () => {
    let state = start([unit(1, { archetype: 'artillery', hp: 7, overrides: { preparation: 1 } }),
      unit(2, { archetype: 'colossus', hp: 500, initialHp: 250 })], 5, ['hiveMind']);
    state.enemies[0]!.aiStep = 1;
    for (const enemy of state.enemies) enemy.hiveStacks = 2;
    expect(movement(state.enemies[0]!)).toBe(0);
    expect(enemyThreat(state.enemies[0]!)).toMatchObject({ damage: 1 });
    state = fire(state, ['standard']).end;
    expect(state.playerHp).toBe(4);
    expect(state.enemies[1]!.hiveStacks).toBe(2);
    state = fire(state, ['standard']).end;
    expect(state.playerHp).toBe(2);
    expect(state.enemies[1]!.hiveStacks).toBe(3);
    state = fire(state, ['standard']).end;
    expect(state.playerHp).toBe(2);
    const end = fire(state, ['standard']).end;
    expect(end).toMatchObject({ playerHp: 0, phase: 'defeat', deathCause: 'shockwave', stats: { damageTaken: 5 } });
  });

  it('실제 사망 2건의 군체 중첩은 생존자의 기본 이동 1.30배', () => {
    const state = start([unit(1, { hp: 1, initialExplosion: 5 }), unit(2, { hp: 1 }), unit(3, { position: { x: -5, z: 8 } })], 5, ['hiveMind']);
    const { shots } = fire(state, ['standard']);
    expect(shots[0]!.state.enemies[2]!.hiveStacks).toBe(2);
    expect(movement(shots[0]!.state.enemies[2]!)).toBeCloseTo(1.3);
  });

  it.each([['remnant', 1, 0], ['pouncer', 3, 1], ['rambeast', 3.3, 2], ['colossus', 2.5, 3]] as const)('%s 접촉은 체력 5에서도 즉사한다', (archetype, z, aiStep) => {
    const state = start([unit(1, { archetype, position: { x: 0, z } })]);
    state.enemies[0]!.aiStep = aiStep;
    expect(fire(state, ['standard']).end).toMatchObject({ playerHp: 0, deathCause: 'contact', phase: 'defeat', stats: { damageTaken: 5 } });
  });

  it.each([[2.49, 1], [2.5, 1], [2.51, 0]])('파열낭 거리 %f m에서 플레이어 피해 %i', (z, damage) => {
    const state = start([unit(1, { archetype: 'burstSac', hp: 1, position: { x: 0, z } }), unit(2, { position: { x: 1, z } })]);
    expect(burstSacDanger(state.enemies[0]!)).toBe(damage === 1);
    const result = fire(state, ['standard']);
    expect(result.end.playerHp).toBe(5 - damage);
    expect(result.shots[0]!.state.enemies[1]!.hp).toBe(500);
    expect(result.end.stats).toMatchObject({ damageTaken: damage, hits: 1, kills: 1, damage: { burst: 0, explosion: 0 } });
    expect(settleDeaths(result.end)).toEqual([]);
  });

  it('탄약 기폭으로 두 파열낭이 죽으면 각각 한 번 피해, 최종 처치와 사망이 겹치면 패배', () => {
    const state = start([unit(1, { archetype: 'burstSac', hp: 1, initialExplosion: 6, position: { x: -1, z: 2 } }),
      unit(2, { archetype: 'burstSac', hp: 6, initialExplosion: 80, position: { x: 1, z: 2 } })], 2);
    const result = fire(state, ['standard', 'reinforced']);
    expect(result.events.filter(e => e.type === 'rupture').map(e => e.damage)).toEqual([1, 1]);
    expect(result.end).toMatchObject({ phase: 'defeat', playerHp: 0, deathCause: 'rupture', stats: { kills: 2, cartridges: 1, damageTaken: 2, damage: { explosion: 6, burst: 0 } } });
    expect(result.end.finalStock?.reinforced).toBe(stock.reinforced);
    expect(result.frames.filter(f => f.kind === 'victory' || f.kind === 'defeat').map(f => f.kind)).toEqual(['defeat']);
    expect(result.frames.some(f => f.kind === 'approach')).toBe(false);
    state.playerHp = 1;
    const clamped = fire(state, ['standard', 'reinforced']);
    expect(clamped.events.filter(e => e.type === 'rupture').map(e => e.damage)).toEqual([1, 0]);
    expect(clamped.end.stats).toMatchObject({ damageTaken: 1, kills: 2, cartridges: 1 });
  });

  it('불사는 두 생명의 사망 거리마다 파열을 독립 판정하며 상태를 복원하지 않는다', () => {
    const state = start([unit(1, { archetype: 'burstSac', hp: 1, initialExplosion: 6, position: { x: 0, z: 2.49 } })], 5, ['undying']);
    state.enemies[0]!.wound = 6;
    const first = fire(state, ['standard']);
    expect(first.end).toMatchObject({ playerHp: 4, phase: 'planning', stats: { kills: 1 } });
    expect(first.end.enemies[0]).toMatchObject({ hp: 1, wound: 0, explosionStack: 0, life: 2 });
    expect(fire(first.end, ['standard']).end).toMatchObject({ playerHp: 3, phase: 'victory', stats: { kills: 2 } });
    const crowded = start([unit(1, { archetype: 'burstSac', hp: 1, position: { x: 0, z: 2.49 } }),
      unit(2, { position: { x: 0, z: 3.51 } })], 5, ['undying']);
    const relocated = fire(crowded, ['standard']).end;
    expect(relocated.enemies[0]!.life).toBe(2);
    expect(Math.hypot(relocated.enemies[0]!.position.x, relocated.enemies[0]!.position.z)).toBeGreaterThan(2.5);
    expect(fire(selectStartingTarget(relocated, 'e1'), ['standard']).end).toMatchObject({ playerHp: 4, stats: { kills: 2 } });
    state.playerHp = 1;
    const lethal = fire(state, ['standard']);
    expect(lethal.end).toMatchObject({ phase: 'defeat', playerHp: 0, stats: { kills: 1 } });
    expect(lethal.end.enemies[0]!.revivalPending).toBe(true);
    expect(lethal.events.some(e => e.type === 'revive')).toBe(false);
  });

  it('미리보기와 실제 발사가 파열 사망 및 미발사 탄까지 일치한다', () => {
    vi.useFakeTimers();
    try {
      const setup = labTestSetup({ ownedAmmo: stock, magazine: [] });
      setup.stage.enemies = [unit(1, { archetype: 'burstSac', hp: 1, position: { x: 0, z: 2.5 } })];
      const game = new CombatController(setup, () => {}, 1, [], 'v16');
      expect(game.loadRecipe(['standard', 'reinforced', 'standard', 'standard'])).toBe(true);
      const before = structuredClone(game.state);
      const preview = game.preview();
      expect(game.preview()).toEqual(preview);
      expect(game.state).toEqual(before);
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.state).toMatchObject({ phase: 'defeat', playerHp: 0, stats: { cartridges: 1 } });
      expect(game.history[0]!.fired).toHaveLength(1);
    } finally { vi.useRealTimers(); }
  });
});
