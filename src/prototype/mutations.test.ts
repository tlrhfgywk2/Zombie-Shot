import { describe, expect, it, vi } from 'vitest';
import { CombatController } from './CombatController';
import { DEFAULT_ARENA, validPlacement, type Archetype, type EnemySetup } from './labArena';
import { frameDelayMs, resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter } from './labEncounter';
import { enemyIntent, enemyThreat, hasOpposition, movement, runThreatForecast, settleDeaths } from './labMonsters';
import type { LabSetup, StagePreset } from './labPresets';
import { mutationCooling, type MutationId } from './mutations';
import { resolveDamage, type Round } from './rules';

function unit(order: number, hp: number, archetype: Archetype = 'remnant', extra: Partial<EnemySetup> = {}): EnemySetup {
  return { id: 'e' + order, order, hp, archetype, position: { x: (order - 2) * 1.4, z: 8 }, ...extra };
}
function stage(enemies: EnemySetup[]): StagePreset {
  return { version: 1, id: 'test', name: '변이', purpose: '', seed: 0, arena: { ...DEFAULT_ARENA }, enemies };
}
const stock = { reinforced: 8, vulnerability: 2, wounding_round: 1, insulate_round: 1,
  explosive: 1, split_round: 1, follow_up: 1 };
const start = (enemies: EnemySetup[], ids: MutationId[], hp = 100, legacy = false) =>
  startLabEncounter(stage(enemies), legacy ? { ...stock, echo_round: 2, conduit_round: 1 } : stock, undefined, hp, ids, legacy ? 'v11' : 'v15');
const fire = (state: LabEncounter, rounds: Round[] = ['standard']) => {
  const frames = [...resolveLabVolley(state, rounds, {}, rounds.includes('echo_round') ? 'v11' : 'v15')];
  return { frames, end: frames.at(-1)!.state, first: frames[0]!.state, events: frames.flatMap(f => f.events) };
};

describe('변이 피해와 턴 경계', () => {
  it('부상 비율과 최대 체력을 한 번만 늘리고 보호막 8을 모든 피해에 먼저 쓴다', () => {
    const s = start([unit(1, 80, 'remnant', { initialHp: 40 })], ['overgrowth', 'carapace']);
    const e = s.enemies[0]!;
    expect(e).toMatchObject({ maxHp: 100, hp: 50, shield: 8, maxShield: 8 });
    for (const kind of ['standard', 'echo', 'explosion', 'burst', 'environment', 'playerEffect'] as const) {
      const a = resolveDamage(e, kind, 5)!;
      expect(a.state).toMatchObject({ hp: 50, shield: 3 });
      const b = resolveDamage(a.state, kind, 7)!;
      expect(b.state).toMatchObject({ hp: 46, shield: 0 });
      expect(b.hit).toMatchObject({ absorbed: 3, removed: 4 });
    }
    const { first, end } = fire(s, ['wounding_round']);
    expect(first.enemies[0]).toMatchObject({ wound: 3, hp: 49, shield: 0, directHitsThisTurn: 1,
      previousQualifyingHit: { finalDamage: 9 }, qualifyingHitCount: 1 });
    expect(end.stats).toMatchObject({ hits: 1, hpRemoved: 1, absorbed: 8, overkill: 0 });
    expect(end.enemies[0]).toMatchObject({ hp: 49, shield: 8, wound: 1 });
    expect(fire(s, ['explosive']).end.enemies[0]).toMatchObject({ explosionStack: 3, shield: 8 });
    expect(fire(s, ['vulnerability']).end.enemies[0]).toMatchObject({ vulnerable: { percent: 25 }, shield: 8 });
  });

  it('분열탄의 여러 타격과 후속탄이 한 보호막을 소모하고 전원 행동 뒤 한 번 회복한다', () => {
    const s = start([unit(1, 30), unit(2, 30)], ['carapace']);
    const { frames, end, events } = fire(s, ['split_round', 'follow_up']);
    const [split, follow] = frames.filter(f => f.kind === 'shot');
    expect(split!.shot.hits.map(h => [h.absorbed, h.removed])).toEqual([[3, 0], [3, 0], [2, 1]]);
    expect(split!.state.enemies[0]).toMatchObject({ hp: 29, shield: 0, qualifyingHitCount: 3 });
    expect(follow!.shot.hits[0]).toMatchObject({ modifiedDamage: 13, absorbed: 0, removed: 13 });
    const actions = frames.filter(f => f.kind === 'approach');
    expect(actions.map(f => f.state.enemies[0]!.shield)).toEqual([0, 0]);
    expect(end.enemies[0]).toMatchObject({ hp: 16, shield: 8 });
    expect(events).toEqual([{ type: 'shieldRestore', enemyId: 'e1', amount: 8, max: 8 }]);
  });

  it('보호막만 깎은 공격도 전이를 남기고 반향까지 같은 보호막을 소모한다', () => {
    const s = start([unit(1, 80)], ['carapace'], 100, true);
    const chain = fire(s, ['conduit_round', 'echo_round']);
    const direct = chain.frames.filter(f => f.kind === 'shot');
    expect(direct[0]!.shot.hits[0]).toMatchObject({ absorbed: 4, removed: 0 });
    expect(direct[1]!.shot.hits[0]).toMatchObject({ impactBonus: 1, absorbed: 4, removed: 2 });
    expect(chain.frames.find(f => f.kind === 'echo')!.echo.hit).toMatchObject({ absorbed: 0, removed: 5 });
    const echoes = fire(s, ['echo_round', 'echo_round']);
    expect(echoes.frames.filter(f => f.kind === 'echo').map(f => f.state.enemies[0]!.shield)).toEqual([0, 0]);
    expect(echoes.end.enemies[0]!.shield).toBe(8);
    const vulnerable = fire(s, ['vulnerability', 'wounding_round']);
    expect(vulnerable.end.enemies[0]).toMatchObject({ hp: 76, shield: 8, wound: 1, vulnerable: { percent: 25, remaining: 1 } });
  });

  it('공생은 보정·상처·충격까지 합쳐 한 번만 분배한다. 분담자는 추가타도 상태도 받지 않는다', () => {
    const s = start([unit(1, 100), unit(2, 100), unit(3, 100)], ['symbiosis', 'carapace']);
    const [origin, neighbor] = s.enemies;
    Object.assign(origin!, { wound: 4, vulnerable: { percent: 25, remaining: 2 },
      previousQualifyingHit: { finalDamage: 20, ownTransferBps: 4000 } });
    Object.assign(neighbor!, { wound: 9, vulnerable: { percent: 80, remaining: 2 } });
    const { first, frames } = fire(s, ['wounding_round']);
    const f = frames[0]!;
    if (f.kind !== 'shot') throw Error('직접탄 누락');
    const hit = f.shot.hits[0]!;
    expect(hit).toMatchObject({ modifiedDamage: 11, woundDamage: 5, impactBonus: 10, damage: 26, assigned: 20,
      absorbed: 8, removed: 12, shared: { lane: 1, assigned: 6, absorbed: 6, removed: 0 } });
    expect(Number(hit.assigned) + Number(hit.shared!.assigned)).toBe(hit.damage);
    expect(first.stats).toMatchObject({ hits: 1, hpRemoved: 12, absorbed: 14, overkill: 0 });
    expect(first.enemies[0]).toMatchObject({ wound: 7, previousQualifyingHit: { finalDamage: 26 } });
    expect(first.enemies[1]).toMatchObject({ wound: 9, shield: 2, qualifyingHitCount: 0, directHitsThisTurn: 0 });
    expect(first.enemies[2]!.shield).toBe(8);
    expect(s.enemies[0]!.shield).toBe(8);
  });

  it('반향은 분담하지 않고 각 반향의 사망을 다음 타격 전에 정산한다', () => {
    const s = start([unit(1, 13), unit(2, 100)], ['symbiosis', 'undying', 'hiveMind'], 100, true);
    const { frames, end } = fire(s, ['echo_round', 'echo_round']);
    const echoes = frames.filter(f => f.kind === 'echo');
    expect(echoes).toHaveLength(1);
    expect(echoes[0]!.echo.hit.shared).toBeUndefined();
    expect(echoes[0]!.state.enemies[1]).toMatchObject({ hp: 98, hiveStacks: 1 });
    expect(end.enemies[0]).toMatchObject({ hp: 1, aiStep: 0 });
  });

  it('전체 적 행동 뒤 한 번만 재생하고 마지막 적도 체력 1로 돌아온 뒤 준비 기회를 준다', () => {
    const s = start([unit(1, 4, 'colossus')], ['overgrowth', 'carapace', 'undying', 'regeneration']);
    const { first, end, frames } = fire(s, ['reinforced', 'reinforced']);
    expect(first.enemies[0]).toMatchObject({ hp: 0, revivalPending: true });
    expect(frameDelayMs(frames[0]!)).toBeGreaterThan(0);
    expect(frames.map(f => f.kind)).toEqual(['shot', 'turn', 'cleanup']);
    expect(end).toMatchObject({ phase: 'planning', turns: 1, weaponHeat: 1.5, remainingAmmo: { reinforced: 7 }, targetId: 'e1' });
    expect(end.enemies[0]).toMatchObject({ hp: 1, maxHp: 5, life: 2, revivalSpent: true, revivalPending: false,
      shield: 0, wound: 0, explosionStack: 0, bossPhase: 2, aiStep: 0 });
    const last = fire(end);
    expect(last.end).toMatchObject({ phase: 'victory', turns: 2, stats: { kills: 2 } });
    expect(hasOpposition(last.end)).toBe(false);

    const afterSurviving = fire(end, ['insulate_round']);
    expect(afterSurviving.end.enemies[0]).toMatchObject({ hp: 1, maxHp: 5, shield: 8, life: 2, revivalSpent: true });
    expect(afterSurviving.events).toEqual([{ type: 'shieldRestore', enemyId: 'e1', amount: 8, max: 8 }]);

    const many = start([unit(1, 1), unit(2, 110, 'remnant', { initialHp: 61 }), unit(3, 100, 'remnant', { initialHp: 99 })],
      ['carapace', 'undying', 'regeneration']);
    many.enemies[1]!.shield = 3;
    const volley = fire(many, ['reinforced']);
    expect(volley.frames.filter(f => f.kind === 'approach').map(f => [f.state.enemies[1]!.hp, f.state.enemies[1]!.shield]))
      .toEqual([[61, 3], [61, 3]]);
    expect(volley.events.map(e => e.type)).toEqual(['death', 'shieldRestore', 'revive']);
    expect(volley.end.enemies.map(e => [e.hp, e.shield])).toEqual([[1, 0], [67, 8], [100, 8]]);
  });

  it('플레이어 사망 시 보호막 회복과 부활을 진행하지 않는다', () => {
    const s = start([unit(1, 2), unit(2, 110, 'artillery')], ['undying', 'carapace'], 10);
    s.enemies[1]!.shield = 0;
    s.enemies[1]!.aiStep = 3;
    const { end, events } = fire(s, ['reinforced']);
    expect(end).toMatchObject({ phase: 'defeat', playerHp: 0, deathCause: 'artillery' });
    expect(end.enemies[0]!.hp).toBe(0);
    expect(end.enemies[1]!.shield).toBe(0);
    expect(events.some(e => e.type === 'revive' || e.type === 'shieldRestore')).toBe(false);
  });

  it('실제 사망마다 군체와 영양 흡수를 누적하고 부활 대기자는 받지 않는다', () => {
    const s = start([unit(1, 2), unit(2, 100, 'artillery', { initialHp: 10 }), unit(3, 1)],
      ['undying', 'hiveMind', 'absorption']);
    const a = fire(s, ['standard', 'reinforced']);
    expect(a.first.enemies[1]).toMatchObject({ hp: 30, hiveStacks: 1 });
    expect(a.end.enemies[1]!.hp).toBe(12);
    const b = fire(selectStartingTarget(a.end, 'e3'), ['standard']);
    expect(b.first.enemies[0]).toMatchObject({ hp: 1, hiveStacks: 1 });
    expect(b.end.enemies[1]).toMatchObject({ hp: 32, hiveStacks: 2 });
    const c = fire(selectStartingTarget(b.end, 'e1'));
    expect(c.first.enemies[1]).toMatchObject({ hp: 52, hiveStacks: 3 });
    expect(settleDeaths(c.first)).toEqual([]);
    expect(c.first.enemies[1]!.hiveStacks).toBe(3);
    expect(enemyThreat(c.end.enemies[1]!)).toEqual({ kind: 'ranged', cause: 'artillery', damage: 16 });
  });

  it('한 발의 기폭·파열로 죽은 적끼리 살리지 않으며 동률이면 순번이 빠른 생존자를 회복한다', () => {
    const s = start([unit(1, 2, 'burstSac', { initialExplosion: 8 }), unit(2, 38), unit(3, 100)],
      ['absorption', 'hiveMind', 'undying']);
    const { first } = fire(s);
    expect(first.enemies.map(e => [e.hp, e.hiveStacks])).toEqual([[0, 0], [0, 0], [100, 2]]);
    const tie = start([unit(1, 80, 'remnant', { initialHp: 20 }), unit(2, 1), unit(3, 60, 'remnant', { initialHp: 10 })], ['absorption', 'carapace']);
    tie.enemies[0]!.shield = 2;
    const healed = fire(selectStartingTarget(tie, 'e2'), ['reinforced']);
    expect(healed.first.enemies.map(e => [e.hp, e.shield])).toEqual([[36, 2], [0, 0], [10, 8]]);
    expect(healed.end.enemies[0]).toMatchObject({ hp: 36, shield: 8 });
  });

  it('열 보정은 보정기와 보온탄 계산 뒤에 소수 정밀도를 유지한다', () => {
    const s = start([unit(1, 100)], ['lowTemperature']);
    const loadout = { muzzle: 'compensator' } as const;
    expect([...resolveLabVolley(s, ['standard'], loadout)].at(-1)!.state.weaponHeat).toBe(14 - (7 - 5) * 1.25);
    expect(fire(s, ['reinforced']).end.weaponHeat).toBe(1.125);
    expect(fire(s, ['standard', 'insulate_round']).end.weaponHeat).toBe(34);
    expect([...resolveLabVolley(s, ['insulate_round'], loadout)].at(-1)!.state.weaponHeat).toBe(20);
    expect(mutationCooling(20, 40, ['lowTemperature'])).toBe(25);
    expect(mutationCooling(38, 40, ['lowTemperature'])).toBe(40);
    expect(mutationCooling(0, 40, ['lowTemperature'])).toBe(0);
    expect(mutationCooling(-2, 40, ['lowTemperature'])).toBe(0);
  });

  it('저온 지대와 과잉 성장은 기본 최대 체력에 합산하며 부활 시 재적용하지 않는다', () => {
    const enemy = unit(1, 100, 'remnant', { initialHp: 40 });
    expect(start([enemy], ['lowTemperature']).enemies[0]).toMatchObject({ hp: 44, maxHp: 110 });
    const combined = start([enemy], ['lowTemperature', 'overgrowth', 'carapace', 'regeneration', 'undying', 'division']);
    expect(combined.enemies[0]).toMatchObject({ hp: 54, maxHp: 135, shield: 8, maxShield: 8 });
    const { end, events, frames } = fire(combined, ['reinforced', 'reinforced', 'reinforced', 'reinforced']);
    expect(end.enemies[0]).toMatchObject({ hp: 1, maxHp: 135, shield: 0, maxShield: 8, life: 2 });
    expect(frames.find(f => f.events.some(e => e.type === 'spawn'))!.state.enemies[1])
      .toMatchObject({ hp: 16, maxHp: 16, shield: 8, maxShield: 8 });
    expect(events.filter(e => e.type === 'spawn')).toHaveLength(1);
  });
});

describe('자리 예약과 행동 예고', () => {
  it('경화와 저온 지대가 겹쳐도 미리보기에는 상태 변화가 없고 실사격과 회복 프레임이 일치한다', () => {
    vi.useFakeTimers();
    try {
      const setup: LabSetup = { version: 1, stage: stage([unit(1, 100), unit(2, 100)]),
        build: { id: 'test', name: '시험', purpose: '', version: 1, weapon: 'p220', magazine: [], ownedAmmo: stock, attachments: {} } };
      const game = new CombatController(setup, () => {}, 100, ['carapace', 'lowTemperature'], 'v15');
      game.loadRecipe(['wounding_round', 'split_round', 'standard']);
      const entry = structuredClone(game.state);
      const preview = game.preview();
      expect(game.preview()).toEqual(preview);
      expect(game.state).toEqual(entry);
      expect(preview.at(-1)!.events).toEqual([{ type: 'shieldRestore', enemyId: 'e1', amount: 8, max: 8 }]);
      expect(preview.find(f => f.kind === 'turn')).toMatchObject({ cooling: 15, state: { weaponHeat: 9 } });
      game.fire();
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
    } finally { vi.useRealTimers(); }
  });

  it('네 원본의 부활 자리를 우선하고 최종 사망마다 분열체를 한 번만 들인다', () => {
    const s = start([1, 2, 3, 4].map(i => unit(i, 1, 'remnant', i === 2 ? { initialExplosion: 30 } : {})),
      ['undying', 'division', 'overgrowth', 'carapace', 'hiveMind']);
    const a = fire(selectStartingTarget(s, 'e2'), ['standard', 'reinforced']);
    expect(a.first.enemies.every(e => e.hp === 0 && e.revivalPending)).toBe(true);
    expect(a.first.divisionQueue).toHaveLength(4);
    expect(a.end.enemies.map(e => e.hp)).toEqual([1, 1, 1, 1]);
    expect(a.end.stats.cartridges).toBe(1);
    const b = fire(a.end, ['standard', 'standard', 'standard', 'standard']);
    expect(b.end.divisionQueue).toEqual([]);
    expect(b.end.enemies).toHaveLength(8);
    const children = b.end.enemies.slice(4);
    expect(children.every(e => e.hp === 15 && e.shield === 8 && e.aiStep === 0 && validPlacement(s.arena, children, e))).toBe(true);
    expect(children.map(e => e.hiveStacks)).toEqual([3, 2, 1, 0]);
    expect(b.frames.some(f => f.kind === 'approach')).toBe(false);
    let state = b.end;
    while (state.phase === 'planning' && state.turns < 10) {
      const volley = fire(state, ['standard', 'standard', 'standard', 'standard']);
      expect(volley.frames.every(f => f.state.enemies.filter(e => e.hp || e.revivalPending).length <= 4)).toBe(true);
      state = volley.end;
    }
    expect(state).toMatchObject({ phase: 'victory', stats: { kills: 16, summons: 4 } });
  });

  it('소환은 부활 예약 자리를 사용하지 않으며 새끼는 어미가 죽어도 부활한다', () => {
    const s = start([unit(1, 1), unit(2, 200, 'broodmother'), unit(3, 60), unit(4, 60)], ['undying', 'division']);
    expect(fire(s).frames.some(f => f.kind === 'approach' && f.action === 'skipSummon')).toBe(true);
    const mother = start([unit(1, 90, 'broodmother'), unit(2, 100, 'remnant', { initialHp: 30 })],
      ['overgrowth', 'carapace', 'undying', 'division', 'hiveMind', 'absorption']);
    const summoned = fire(mother).end;
    const baby = summoned.enemies[2]!;
    expect(baby).toMatchObject({ maxHp: 44, shield: 8, origin: 'summon' });
    baby.hp = 1;
    summoned.enemies[0]!.hp = 1;
    summoned.enemies[0]!.summonsRemaining = 0;
    const pending = fire(selectStartingTarget(summoned, baby.id), ['reinforced', 'reinforced']);
    expect(pending.events.map(e => e.type)).toEqual(['death', 'death', 'spawn', 'revive', 'revive']);
    expect(pending.end.enemies[2]).toMatchObject({ hp: 1, life: 2, revivalPending: false, splitSpent: false });
    expect(pending.end.enemies[0]).toMatchObject({ hp: 1, aiStep: 1, summonsRemaining: 0, hiveStacks: 1, shield: 0 });
    expect(enemyIntent(pending.end.enemies[0]!)).toBe('접근');
    expect(pending.end.enemies[1]!.hiveStacks).toBe(2);
  });

  it('충돌하는 부활 위치는 전진 없이 보정하고 분열체는 첫 계획 전에 움직이지 않는다', () => {
    const s = start([unit(1, 1, 'remnant', { position: { x: 0, z: 2 } }),
      unit(2, 100, 'remnant', { position: { x: 0, z: 3 } })], ['undying', 'division']);
    const { end } = fire(s);
    expect(end.enemies[2]!.aiStep).toBe(0);
    for (const e of end.enemies) {
      expect(Math.hypot(e.position.x, e.position.z)).toBeGreaterThanOrEqual(2);
      expect(validPlacement(end.arena, end.enemies, e)).toBe(true);
    }
  });

  it.each(['pouncer', 'rambeast', 'colossus'] as const)('%s 준비 동작을 유지하고 누적 이동을 예측과 실행에 공통 적용한다', type => {
    const s = start([unit(1, 100, type, { initialHp: type === 'colossus' ? 75 : 50, position: { x: 0, z: 4 } })],
      ['hiveMind', 'frenzy', 'acceleration']);
    const e = s.enemies[0]!;
    e.hiveStacks = 3;
    e.aiStep = type === 'pouncer' ? 0 : type === 'colossus' ? 2 : 1;
    expect(movement(e)).toBe(0);
    const a = fire(s, ['vulnerability']).end;
    const actor = a.enemies[0]!;
    const step = type === 'colossus' ? 2.5 * 1.455 : (type === 'pouncer' ? 3 : 3.3) * 1.47;
    expect(movement(actor)).toBeCloseTo(step);
    const forecast = runThreatForecast(a.arena, a.enemies).get(actor.id);
    const b = fire(a, ['vulnerability']).end;
    expect(b.enemies[0]!.position.z).toBeCloseTo(Math.max(0, 4 - step));
    expect(b.phase === 'defeat').toBe(forecast?.inTurns === 1);
  });

  it('미리보기 반복과 실제 발사가 분담·파열·부활 예약·분열 대기열까지 일치한다', () => {
    vi.useFakeTimers();
    try {
      const setup: LabSetup = { version: 1, stage: stage([unit(1, 2, 'burstSac'), unit(2, 28), unit(3, 20), unit(4, 10)]),
        build: { id: 'test', name: '시험', purpose: '', version: 1, weapon: 'p220', magazine: [], ownedAmmo: stock, attachments: {} } };
      const game = new CombatController(setup, () => {}, 100,
        ['undying', 'division', 'symbiosis', 'hiveMind', 'absorption', 'regeneration'], 'v15');
      game.loadRecipe(['reinforced', 'reinforced', 'standard']);
      const before = structuredClone(game.state);
      const preview = game.preview();
      expect(preview[0]!.events.some(e => e.type === 'burst')).toBe(true);
      expect(preview[0]!.state.divisionQueue).toHaveLength(3);
      expect(game.preview()).toEqual(preview);
      expect(game.state).toEqual(before);
      game.fire();
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.state).toEqual(preview.at(-1)!.state);
    } finally { vi.useRealTimers(); }
  });
});
