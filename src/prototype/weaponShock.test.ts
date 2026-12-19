import { describe, expect, it, vi } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { CombatController } from './CombatController';
import { DEFAULT_ARENA, type EnemySetup } from './labArena';
import { resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter } from './labEncounter';
import { labTestSetup } from './labTestSetup';
import type { MutationId } from './mutations';
import { type Round } from './rules';
import { startEncounter } from './rules';
import { resolveShotImpact } from './shotImpact';
import { MUTATION_TUNING } from './mutations';

const stock = { shock_round: 8, pulse_shock_round: 8, reserve_shock_round: 8, split_round: 4, copy: 4,
  reinforced: 4, vulnerability: 4, insulate_round: 4, vent_round: 4, follow_up: 4, pain: 4,
  amplify_round: 4, preserve_round: 4, explosive: 4 };
const unit = (order = 1, spec: Partial<EnemySetup> = {}): EnemySetup => ({ id: `e${order}`, order,
  archetype: 'remnant', hp: 1000, position: { x: 2 * (order - 1), z: 12 }, ...spec });
function start(enemies = [unit()], mutations: MutationId[] = [], gear: LoadoutSnapshot = {}) {
  return startLabEncounter({ version: 1, id: 'shock', name: '충격 시험', purpose: '', seed: 0,
    arena: { ...DEFAULT_ARENA }, enemies }, stock, undefined, 5, mutations, 'current', gear);
}
function fire(magazine: Round[], state: LabEncounter = start(), gear: LoadoutSnapshot = {}) {
  const frames = [...resolveLabVolley(state, magazine, gear)];
  const attacks = frames.filter(f => f.kind === 'shot');
  const end = frames.at(-1)!.state;
  const { stats } = end;
  expect(Object.values(stats.damage).reduce((a, b) => a + b, 0)).toBe(stats.hpRemoved + stats.absorbed + stats.overkill);
  return { frames, attacks, shots: attacks.map(f => f.shot), end };
}

describe('총기 충격 충전·방출', () => {
  it.each([
    // 저장 충격, 체력, 보호막, 비충격 피해, 취약, 소모, 충격 피해, 잔량
    [40, 15, 0, 10, 0, 5, 5, 35],
    [40, 10, 0, 10, 0, 0, 0, 40],
    [40, 15, 5, 10, 0, 10, 10, 30],
    [4, 15, 0, 10, 0, 4, 4, 0],
    [8, 15, 0, 10, 25, 4, 5, 4],
    [8, 13, 0, 10, 25, 2, 3, 6],
    [8, 12, 0, 10, 25, 2, 3, 6],
    [0, 15, 0, 10, 0, 0, 0, 0],
    [40, 8, 0, 10, 0, 0, 0, 40],
    [40, Infinity, 0, 10, 0, 40, 40, 0],
  ])('충격 %i, 체력 %i, 보호막 %i, 비충격 피해 %i, 취약 %i%%의 방출 회계',
    (charge, hp, shield, direct, percent, chargeSpent, shockDamage, chargeRemaining) => {
      const primary = { ...startEncounter({ maxHp: hp, distance: 10, approach: 1 }), shield };
      const result = resolveShotImpact([primary], 0, 'standard', [direct], 0, undefined, undefined, [], undefined, [], 0,
        undefined, 'current', { charge, percent });
      expect(result).toMatchObject({ chargeSpent, shockDamage, chargeRemaining });
      expect(result.hits).toHaveLength(1);
      const hit = result.hits[0]!;
      expect(hit.damage).toBe(direct + shockDamage);
      expect(hit.assigned).toBe(direct + shockDamage);
      expect(hit.absorbed).toBe(Math.min(shield, direct + shockDamage));
      expect(hit.after).toBe(Math.max(0, hp - Math.max(0, direct + shockDamage - shield)));
      if (hp !== Infinity) expect(hit.damage - hit.absorbed - hit.removed).toBe(Math.max(0, direct + shockDamage - shield - hp));
    });

  it('같은 탄창에서 충격 40 → 35 → 33을 유지하고 지원탄·표적 전환 및 미리보기와 실사격이 일치한다', () => {
    vi.useFakeTimers();
    try {
      const setup = labTestSetup({ hp: 15, distance: 12, ownedAmmo: stock,
        magazine: ['standard', 'amplify_round', 'standard', 'standard'] });
      setup.stage.enemies[0]!.id = 'e1';
      setup.stage.enemies.push(unit(2, { hp: 12 }), unit(3));
      const game = new CombatController(setup, () => {});
      expect(game.edit(3, null)).toBe(true);
      game.state.weaponHeat = 60;
      game.state.weaponCharge = 40;
      const preview = game.preview();
      const shots = preview.filter(f => f.kind === 'shot');
      expect(shots.map(({ targetId, shot }) => [targetId, shot.chargeBefore, shot.chargeSpent, shot.shockDamage, shot.chargeAfter]))
        .toEqual([['e1', 40, 5, 5, 35], ['e2', 35, 2, 2, 33]]);
      expect(preview.find(f => f.kind === 'support')?.state.weaponCharge).toBe(35);
      expect(shots[1]!.state.stats).toMatchObject({ hits: 2, kills: 2, hpRemoved: 27, absorbed: 0, overkill: 0,
        damage: { direct: 20, shock: 7 } });
      expect(preview.at(-1)?.state).toMatchObject({ phase: 'planning', weaponCharge: 33 });
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.state.weaponCharge).toBe(33);
      expect(game.reset()).toBe(true);
      expect(game.state.weaponCharge).toBe(0);
    } finally { vi.useRealTimers(); }
  });

  it.each([
    // 열, 취약, 타격, 상처, 폭발, 충격
    [0, 0, 6, 5, 7, 8],
    [56.5, 0, 9, 5, 7, 8],
    [0, 25, 8, 6, 9, 10],
    [56.5, 25, 12, 6, 9, 10],
  ])('열 %s, 취약 %s%%에서 각 피해를 한 번만 보정하고 예측과 사격이 일치한다', (heat, percent, direct, wound, explosion, shock) => {
    vi.useFakeTimers();
    try {
      const game = new CombatController(labTestSetup({ hp: 1000, distance: 8, ownedAmmo: stock }), () => {});
      game.clearMagazine();
      game.edit(0, 'standard');
      game.state.weaponHeat = heat;
      game.state.weaponCharge = 8;
      Object.assign(game.state.enemies[0]!, { wound: 5, explosionStack: 7, vulnerable: percent ? { percent, remaining: 2 } : null });
      const preview = game.preview();
      const shot = preview.find(f => f.kind === 'shot')!.shot;
      expect(shot).toMatchObject({ chargeBefore: 8, chargeAfter: 0, shockDamage: shock,
        hits: [{ modifiedDamage: direct, woundDamage: wound, shockDamage: shock }],
        damage: direct + wound + explosion + shock });
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.state.stats.damage).toMatchObject({ direct, wound, explosion, shock });
      expect(game.state.stats.hpRemoved).toBe(shot.damage);
    } finally { vi.useRealTimers(); }
  });

  it('체력이 충분한 표적에게 충격탄 두 발의 24를 세 번째 탄에서 쓰고 직접 피해를 한 번만 합산한다', () => {
    const { shots, end } = fire(['shock_round', 'shock_round', 'standard', 'standard']);
    expect(shots.map(s => s.chargeAfter)).toEqual([12, 24, 0, 0]);
    expect(shots[2]).toMatchObject({ heatBefore: 10, shockDamage: 24, damage: 31, hits: [{ modifiedDamage: 7, shockDamage: 24 }] });
    expect(shots[3]!.shockDamage).toBe(0);
    expect(end.stats).toMatchObject({ cartridges: 4, hits: 4, damage: { shock: 24, impact: 0 } });
  });
  it('축열탄은 충전량과 충격 피해를 바꾸지 않는다', () => {
    const result = fire(['shock_round', 'insulate_round', 'standard']);
    expect(result.frames.find(f => f.kind === 'support')!.state.weaponCharge).toBe(12);
    expect(result.shots[1]).toMatchObject({ heatBefore: 25, shockDamage: 12, chargeAfter: 0 });
  });
  it('취약탄은 기존 취약으로만 방출하고 새 취약을 생존 표적에 부여한다', () => {
    const a = fire(['shock_round', 'vulnerability', 'reinforced']);
    expect(a.shots[1]).toMatchObject({ heatBefore: 5, shockDamage: 12, hits: [], appliedVulnerability: 25 });
    expect(a.shots[1]!.shockAllocation).toMatchObject({ modifiedDamage: 0, woundDamage: 0, damage: 12 });
    expect(a.shots[2]!.shockDamage).toBe(0);
    expect(a.end.stats.hits).toBe(2);
    const b = fire(['vulnerability', 'shock_round', 'reinforced']);
    expect(b.shots[2]).toMatchObject({ heatBefore: 10, percent: 25, shockDamage: 15 });
  });
  it('복제는 원본 충전만 반복하고 분열탄의 3타와 방출 1회를 유지한다', () => {
    const state = start();
    state.enemies[0]!.wound = 4;
    const { shots, end } = fire(['shock_round', 'copy', 'split_round'], state);
    expect(shots.map(s => s.chargeAfter)).toEqual([12, 24, 0]);
    expect(shots[1]).toMatchObject({ source: 'shock_round', heatBefore: 5, heatAfter: 5, chargeGrant: 12 });
    expect(shots[2]).toMatchObject({ heatBefore: 5, shockDamage: 24 });
    expect(shots[2]!.hits.map(h => h.woundDamage)).toEqual([4, 4, 4]);
    expect(shots[2]!.hits.map(h => h.shockDamage ?? 0)).toEqual([24, 0, 0]);
    expect(end.stats).toMatchObject({ cartridges: 3, hits: 5, damage: { shock: 24, wound: 20 } });
  });
  it('축전탄의 마지막 장전 조건은 고정되며 지지·복제·표적 변경·냉각에도 일관된다', () => {
    expect(fire(['reserve_shock_round', 'copy']).shots.map(s => s.chargeAfter)).toEqual([8, 16]);
    expect(fire(['reserve_shock_round', 'insulate_round']).end.weaponCharge).toBe(8);
    const carry = fire(['reserve_shock_round'], start([unit(), unit(2)])).end;
    expect(carry.weaponCharge).toBe(18);
    const targeted = selectStartingTarget(carry, 'e2');
    const copied = fire(['copy'], targeted);
    expect(copied.shots[0]).toMatchObject({ source: null, chargeAfter: 18, shockDamage: 0 });
    const released = fire(['standard'], copied.end);
    expect(released.attacks[0]!.targetId).toBe('e2');
    expect(released.shots[0]).toMatchObject({ chargeBefore: 18, chargeAfter: 0 });
    expect(released.shots[0]!.shockDamage).toBe(18);
  });
  it('맥동 충격탄의 각 직접 타격은 상처를 사용하지만 처치 여부와 관계없이 한 발당 충전 8이다', () => {
    const wounded = start();
    wounded.enemies[0]!.wound = 5;
    const { shots } = fire(['pulse_shock_round'], wounded);
    expect(shots[0]!.hits.map(h => h.woundDamage)).toEqual([5, 5]);
    expect(shots[0]!.chargeAfter).toBe(8);
    const lethal = fire(['pulse_shock_round', 'standard'], start([unit(1, { hp: 2 }), unit(2)]));
    expect(lethal.shots[0]!.hits).toHaveLength(1);
    expect(lethal.shots[0]!.chargeAfter).toBe(8);
    expect(lethal.attacks[1]!.targetId).toBe('e2');
    expect(lethal.shots[1]!.shockDamage).toBe(8);
  });
  it('방출은 원본 없는 복제, 후속 계승, 복제의 재생과 독립한다', () => {
    const { shots } = fire(['shock_round', 'standard', 'copy', 'follow_up']);
    expect(shots.map(s => s.shockDamage)).toEqual([0, 12, 0, 0]);
    expect(shots[3]!.bonus).toBe(shots[2]!.hits[0]!.modifiedDamage / 2);
    const b = fire(['shock_round', 'standard', 'follow_up']);
    expect(b.shots[2]!.bonus).toBe(b.shots[1]!.hits[0]!.modifiedDamage / 2);
  });
  it('방열탄과 약점탄은 실제 공격 시점의 배율을 적용하고 보존·증폭은 충전량을 바꾸지 않는다', () => {
    const hot = start();
    hot.weaponHeat = 10;
    expect(fire(['shock_round', 'vent_round'], hot).shots[1]).toMatchObject({ heatBefore: 0, spentHeat: 15, shockDamage: 12 });
    const pain = fire(['vulnerability', 'shock_round', 'pain']);
    expect(pain.shots[2]).toMatchObject({ percent: 50, shockDamage: 18 });
    const supported = fire(['amplify_round', 'shock_round', 'preserve_round', 'pulse_shock_round']);
    expect(supported.shots.map(s => s.chargeGrant)).toEqual([12, 8]);
    expect(supported.shots[1]!.preserved).toBe(true);
    expect(supported.end.remainingAmmo.pulse_shock_round).toBe(stock.pulse_shock_round);
  });
  it('직접 타격 없는 방출은 보호막을 소비하고 상처·직접 타격 이력을 만들지 않는다', () => {
    const state = start();
    state.weaponCharge = 12;
    Object.assign(state.enemies[0]!, { shield: 50, wound: 6, vulnerable: { percent: 25, remaining: 2 } });
    const { attacks, end } = fire(['vulnerability'], state);
    expect(attacks[0]!.shot.shockAllocation).toMatchObject({ damage: 15, absorbed: 15, removed: 0 });
    expect(attacks[0]!.state.enemies[0]).toMatchObject({ directHitsThisTurn: 0, qualifyingHitCount: 0, wound: 6, shield: 35 });
    expect(end.stats).toMatchObject({ hits: 0, damage: { shock: 15, direct: 0, wound: 0 }, absorbed: 15 });
  });
  it('취약으로 인한 마지막 충격 단위의 초과 피해만 집계하고 미사용 충격은 보존한다', () => {
    const state = start([unit(1, { hp: 10, initialVulnerability: 25 }), unit(2)]);
    state.weaponCharge = 8;
    const { attacks, end } = fire(['standard'], state);
    expect(attacks[0]!.shot).toMatchObject({ chargeSpent: 2, shockDamage: 3, chargeAfter: 6, damage: 11 });
    expect(end.stats).toMatchObject({ hits: 1, hpRemoved: 10, absorbed: 0, overkill: 1, kills: 1,
      damage: { direct: 8, shock: 3 } });
    expect(end.weaponCharge).toBe(6);
  });
  it('공생은 직접 피해와 상처만 분담하고 방출은 중심에 남는다', () => {
    const state = start([unit(1, { hp: 15 }), unit(2)], ['symbiosis']);
    state.weaponCharge = 24;
    state.enemies[0]!.wound = 4;
    const { shots } = fire(['standard'], state);
    const hit = shots[0]!.hits[0]!;
    const shared = Math.floor((6 + 4) * MUTATION_TUNING.share / 100);
    expect(hit.shared?.assigned).toBe(shared);
    expect(hit.assigned).toBe(15);
    expect(hit.damage).toBe(15 + shared);
    expect(shots[0]).toMatchObject({ chargeSpent: 5 + shared, chargeAfter: 19 - shared, shockDamage: 5 + shared });
  });
  it('방출로 죽은 중심의 기폭과 경량 총열 처치 보너스, 초과 피해를 유지한다', () => {
    const gear = { barrel: 'lightweightBarrel' } as const;
    const state = start([unit(1, { hp: 4, initialExplosion: 6 }), unit(2)], [], gear);
    state.weaponCharge = 24;
    const { attacks, shots, end } = fire(['vulnerability', 'standard'], state, gear);
    expect(shots[0]).toMatchObject({ after: 0, applied: false, shockDamage: 4, chargeSpent: 4, chargeAfter: 20, hits: [] });
    expect(shots[0]!.explosion!.hits.map(h => [h.lane, h.hit.damage])).toEqual([[1, 6]]);
    expect(attacks[1]!.targetId).toBe('e2');
    expect(shots[1]!.activations.some(a => a.id === 'lightweightBarrel' && a.afterKill)).toBe(true);
    expect(shots[1]).toMatchObject({ chargeBefore: 20, chargeAfter: 0, shockDamage: 20 });
    expect(end.stats.overkill).toBe(0);
  });
  it('첫 타격 뒤 기폭으로 처치하더라도 이미 사용한 충격은 반환하지 않는다', () => {
    const state = start([unit(1, { hp: 15, initialExplosion: 5 }), unit(2)]);
    state.weaponCharge = 4;
    const { attacks } = fire(['standard'], state);
    expect(attacks[0]!.shot).toMatchObject({ after: 0, chargeSpent: 4, chargeAfter: 0, shockDamage: 4,
      hits: [{ after: 5 }], explosion: { power: 5 } });
    expect(attacks[0]!.state.weaponCharge).toBe(0);
  });
  it('방출로 죽인 불사·분열 표적과 사망 파열은 정상 사망 처리를 거친다', () => {
    const revived = start([unit(1, { hp: 8 })], ['undying', 'division']);
    revived.weaponCharge = 30;
    const a = fire(['standard'], revived);
    expect(a.attacks[0]!.events.some(e => e.type === 'death')).toBe(true);
    expect(a.end.phase).toBe('planning');
    expect(a.end.weaponCharge).toBe(28);
    expect(a.end.enemies.some(e => e.origin === 'division' && e.hp > 0)).toBe(true);
    const rupturing = start([unit(1, { archetype: 'burstSac', hp: 8, position: { x: 0, z: 2 }, initialExplosion: 3 }),
      unit(2, { hp: 3, position: { x: 2, z: 2 } })]);
    rupturing.weaponCharge = 30;
    rupturing.playerHp = 1;
    const b = fire(['explosive'], rupturing);
    expect(b.attacks[0]!.events.some(e => e.type === 'rupture')).toBe(true);
    expect(b.end).toMatchObject({ phase: 'defeat', playerHp: 0, weaponCharge: 0, stats: { kills: 2 } });
  });
  it('도중 전멸 시 식별된 미발사 탄은 충전하거나 방출하지 않으며 종료 시 저축을 초기화한다', () => {
    const { shots, end } = fire(['reserve_shock_round', 'standard'], start([unit(1, { hp: 1 })]));
    expect(shots).toHaveLength(1);
    expect(shots[0]!.chargeGrant).toBe(8);
    expect(end).toMatchObject({ weaponCharge: 0, phase: 'victory', stats: { cartridges: 1, damage: { shock: 0 } } });
  });
  it('재정렬과 취약한 표적 선택은 미리보기의 마지막 보너스와 충격 피해를 갱신한다', () => {
    const setup = labTestSetup({ hp: 1000, distance: 8, ownedAmmo: stock,
      magazine: ['shock_round', 'standard', 'reserve_shock_round', 'insulate_round'] });
    setup.stage.enemies.push(unit(2, { initialVulnerability: 25 }));
    const game = new CombatController(setup, () => {});
    const shots = () => game.preview().flatMap(f => f.kind === 'shot' ? [f.shot] : []);
    expect(shots()[1]!.shockDamage).toBe(12);
    expect(shots()[2]!.chargeGrant).toBe(8);
    expect(game.swap(2, 3)).toBe(true);
    expect(shots()[2]!.chargeGrant).toBe(18);
    expect(game.selectTarget('e2')).toBe(true);
    expect(shots()[1]!.shockDamage).toBe(15);
    expect(game.state.weaponCharge).toBe(0);
    game.cancel();
  });
  it('빈 칸을 압축한 예측·실제 발사·새 교전이 일치한다', () => {
    vi.useFakeTimers();
    try {
      const game = new CombatController(labTestSetup({ hp: 1000, distance: 8, ownedAmmo: stock }), () => {});
      game.clearMagazine();
      expect(game.edit(2, 'reserve_shock_round')).toBe(true);
      const before = structuredClone(game.state);
      const preview = game.preview();
      expect(game.preview()).toEqual(preview);
      expect(game.state).toEqual(before);
      expect(preview.find(f => f.kind === 'shot')?.state.weaponCharge).toBe(18);
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.state.weaponCharge).toBe(18);
      expect(game.reset()).toBe(true);
      expect(game.state.weaponCharge).toBe(0);
    } finally { vi.useRealTimers(); }
  });
});
