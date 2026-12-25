import { describe, expect, it, vi } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { CombatController } from './CombatController';
import { DEFAULT_ARENA, type EnemySetup } from './labArena';
import { resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter } from './labEncounter';
import { labTestSetup } from './labTestSetup';
import type { MutationId } from './mutations';
import { type Round } from './rules';
import { startEncounter, resolveVolley } from './rules';
import { resolveShotImpact } from './shotImpact';
import { MUTATION_TUNING } from './mutations';
import { formatCharge } from './weaponCharge';

const stock = { shock_round: 8, pulse_shock_round: 8, reserve_shock_round: 8, split_round: 4, copy: 4,
  reinforced: 4, vulnerability: 4, insulate_round: 4, lead_round: 2, vent_round: 4, follow_up: 4, pain: 4,
  preserve_round: 4, explosive: 4 };
const unit = (order = 1, spec: Partial<EnemySetup> = {}): EnemySetup => ({ id: `e${order}`, order,
  archetype: 'remnant', hp: 1000, position: { x: 2 * (order - 1), z: 12 }, ...spec });
function start(enemies = [unit()], mutations: MutationId[] = [], gear: LoadoutSnapshot = {}) {
  return startLabEncounter({ version: 1, id: 'shock', name: '충격 시험', purpose: '', seed: 0,
    arena: { ...DEFAULT_ARENA }, enemies }, stock, undefined, 5, mutations, 'current', gear);
}
const charged = (weaponCharge: number) => ({ ...start(), weaponCharge });
function fire(magazine: Round[], state: LabEncounter = start(), gear: LoadoutSnapshot = {}, dischargeIndex?: number) {
  const frames = [...resolveLabVolley(state, magazine, gear, 'current', { dischargeIndex })];
  const attacks = frames.filter(f => f.kind === 'shot');
  const end = frames.at(-1)!.state;
  const { stats } = end;
  expect(Object.values(stats.damage).reduce((sum, value) => sum + BigInt(value), 0n)).toBe(BigInt(stats.hpRemoved + stats.absorbed) + BigInt(stats.overkill));
  return { frames, attacks, shots: attacks.map(f => f.shot), end };
}

describe('총기 충격 충전·방출', () => {
  it('첫 충전과 이후 충전 없는 턴마다 교전 누적 횟수만큼 얻는다', () => {
    const initial = start();
    expect(initial).toMatchObject({ weaponCharge: 0, weaponChargeRate: 0 });
    const first = fire(['shock_round'], initial);
    expect(first.attacks[0]!.state).toMatchObject({ weaponCharge: 7, weaponChargeRate: 1 });
    expect(first.end).toMatchObject({ weaponCharge: 8, weaponChargeRate: 1 });
    expect(fire(['split_round'], first.end).end).toMatchObject({ weaponCharge: 9, weaponChargeRate: 1 });
    const empty = { ...initial, weaponChargeRate: 3 };
    expect([...resolveLabVolley(empty, ['standard'], {}, 'current', { dischargeIndex: 0 })]).toEqual([]);
    expect(fire(['standard'], empty).end).toMatchObject({ weaponCharge: 3, weaponChargeRate: 3 });
  });

  it('맥동 충전 두 번과 예약 방출 후 마지막 축전탄으로 다시 모은다', () => {
    const result = fire(['pulse_shock_round', 'standard', 'reserve_shock_round'], { ...charged(10), weaponChargeRate: 2 }, {}, 1);
    expect(result.attacks.map(({ state }) => [state.weaponCharge, state.weaponChargeRate])).toEqual([[14, 4], [0, 4], [11, 5]]);
    expect(result.shots[1]).toMatchObject({ chargeSpent: 14, shockDamage: 14 });
    expect(result.end).toMatchObject({ weaponCharge: 16, weaponChargeRate: 5 });
  });

  it('보호막에 막혀도 맥동 충격탄과 복제는 각각 두 번 충전하고 한 번씩 기폭한다', () => {
    const state = start();
    Object.assign(state.enemies[0]!, { shield: 100, explosionStack: 4 });
    const first = fire(['pulse_shock_round'], state);
    expect(first.shots[0]).toMatchObject({ chargeEvents: [2, 2], chargeGrant: 4, chargeAfter: 4, heatAfter: 5 });
    expect(first.end).toMatchObject({ weaponCharge: 6, weaponChargeRate: 2, stats: { hpRemoved: 0, absorbed: 10 } });
    const copied = fire(['pulse_shock_round', 'copy'], state);
    expect(copied.shots.map(s => s.chargeEvents)).toEqual([[2, 2], [2, 2]]);
    expect(copied.shots.map(s => s.explosion?.power)).toEqual([4, 3]);
    expect(copied.attacks[1]!.state).toMatchObject({ weaponCharge: 8, weaponChargeRate: 4, weaponHeat: 5 });
  });

  it('시작 충격 0이면 앞선 충전에도 방출할 수 없고 미선택 시 턴당 획득량을 한 번만 더한다', () => {
    const state = start([unit(), unit(2), unit(3)]);
    const magazine: Round[] = ['shock_round', 'pulse_shock_round', 'standard'];
    expect([...resolveLabVolley(state, magazine, {}, 'current', { dischargeIndex: 2 })]).toEqual([]);
    const first = fire(magazine, state);
    expect(first.shots[2]).toMatchObject({ chargeAfter: 11, shockDamage: 0 });
    expect(first.frames.filter(f => f.kind === 'turn' || f.kind === 'approach').map(f => f.state.weaponCharge)).toEqual([11, 11, 11, 11]);
    expect(first.end.weaponCharge).toBe(14);
    const held = fire(['standard', 'reserve_shock_round', 'standard'], first.end);
    expect(held.shots.map(s => s.chargeAfter)).toEqual([14, 17, 17]);
    expect(held.end.weaponCharge).toBe(21);
    expect(fire(['insulate_round'], held.end).end.weaponCharge).toBe(25);
  });

  it('맥동 복제의 두 충전은 미리보기와 실제 사격 이력에 각각 기록된다', () => {
    vi.useFakeTimers();
    try {
      const game = new CombatController(labTestSetup({ hp: 500, ownedAmmo: stock }), () => {});
      game.clearMagazine();
      game.edit(0, 'pulse_shock_round');
      game.edit(1, 'copy');
      const preview = game.preview();
      expect(game.state).toMatchObject({ weaponCharge: 0, weaponChargeRate: 0 });
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.history[0]!.fired).toMatchObject([
        { chargeEvents: [2, 2], chargeAfter: 4, chargeRateAfter: 2 },
        { chargeEvents: [2, 2], chargeAfter: 8, chargeRateAfter: 4 },
      ]);
      expect(game.state).toMatchObject({ weaponCharge: 12, weaponChargeRate: 4 });
    } finally { vi.useRealTimers(); }
  });

  it('중복 배치와 빈 칸을 교환해도 선택을 따라가며 지원탄을 포함한 잠긴 순서를 기록한다', () => {
    vi.useFakeTimers();
    try {
      const game = new CombatController(labTestSetup({ hp: 500, distance: 10, ownedAmmo: stock,
        magazine: ['standard', 'insulate_round', 'standard', 'standard'] }), () => {});
      game.state.weaponCharge = 12;
      game.edit(0, null);
      expect(game.toggleDischarge(0)).toBe(false);
      expect(game.toggleDischarge(1)).toBe(false);
      expect(game.toggleDischarge(2)).toBe(true);
      expect(game.toggleDischarge(3)).toBe(false);
      expect(game.preview().at(-1)?.state.weaponCharge).toBe(0);
      expect(game.toggleDischarge(2)).toBe(true);
      expect(game.preview().at(-1)?.state.weaponCharge).toBe(12);
      game.toggleDischarge(2);
      game.swap(2, 3);
      expect(game.dischargeCell).toBe(3);
      expect(game.previewEdit(3, 'standard')?.frames.at(-1)?.state.weaponCharge).toBe(12);
      expect(game.previewEdit(0, 'shock_round')?.frames.filter(f => f.kind === 'shot').at(-1)?.shot.chargeSpent).toBe(19);
      expect(game.state.weaponCharge).toBe(12);
      const preview = game.preview();
      expect(game.fire()).toBe(true);
      expect(game.toggleDischarge(3)).toBe(false);
      expect(game.history[0]).toMatchObject({ magazine: ['insulate_round', 'standard', 'standard'], dischargeIndex: 2 });
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.shots.map(s => s.chargeSpent)).toEqual([undefined, 12]);
      expect(game.dischargeCell).toBeUndefined();
    } finally { vi.useRealTimers(); }
  });

  it('복제 원본과 편집·삭제·채우기·재시작에 따라 방출 가능 여부를 다시 계산한다', () => {
    const game = new CombatController(labTestSetup({ ownedAmmo: stock,
      magazine: ['vulnerability', 'insulate_round', 'copy', 'copy'] }), () => {});
    game.state.weaponCharge = 5;
    expect(game.toggleDischarge(3)).toBe(true);
    expect(game.preview().filter(f => f.kind === 'shot').map(f => f.shot.chargeSpent)).toEqual([undefined, undefined, 5]);
    game.edit(0, 'shock_round');
    expect(game.dischargeCell).toBeUndefined();
    for (const cell of [0, 1, 2, 3]) expect(game.toggleDischarge(cell)).toBe(false);
    game.edit(0, null);
    expect(game.toggleDischarge(3)).toBe(false);
    game.edit(0, 'standard');
    for (const change of [() => game.edit(0, 'standard'), () => game.edit(0, null), () => game.clearMagazine(),
      () => game.loadRecipe(['standard']), () => game.reset()]) {
      game.edit(0, 'standard');
      expect(game.toggleDischarge(0)).toBe(true);
      expect(change()).toBe(true);
      expect(game.dischargeCell).toBeUndefined();
    }
    expect(game.showDischarge).toBe(false);
  });

  it('안전 정수 경계를 넘어도 충전·전량 방출·턴 수입를 정확히 기록하고 표시만 줄인다', () => {
    const held = fire(['shock_round'], charged(Number.MAX_SAFE_INTEGER));
    expect(held.end.weaponCharge).toBe('9007199254740999');
    const huge = 10n ** 400n + 1n;
    const state = start([unit(1, { hp: 11 }), unit(2)]);
    state.weaponCharge = huge.toString();
    state.weaponChargeRate = huge.toString();
    const result = fire(['standard', 'shock_round'], state, {}, 0);
    expect(result.shots[0]).toMatchObject({ chargeSpent: String(huge), shockDamage: String(huge), chargeAfter: 0 });
    expect(JSON.parse(JSON.stringify(result.end))).toMatchObject({
      weaponCharge: String(huge + 8n), weaponChargeRate: String(huge + 1n),
      stats: { damage: { shock: String(huge) }, overkill: String(huge - 5n) },
    });
    expect(formatCharge(state.weaponCharge)).toBe('1.00×10^400');
    const dummy = { ...startEncounter({ maxHp: Infinity, distance: 8, approach: 1 }), weaponCharge: huge.toString() };
    const frames = [...resolveVolley(dummy, ['standard'], {}, 'current', { dischargeIndex: 0 })];
    expect(frames[0]).toMatchObject({ shot: { chargeSpent: String(huge), chargeAfter: 0, damage: String(huge + 6n) } });
  });

  it('직접 피해만으로 처치해도 전량을 소모하고 남은 적에게 넘기지 않는다', () => {
    const state = start([unit(1, { hp: 5 }), unit(2)]);
    const result = fire(['standard'], { ...state, weaponCharge: 40, weaponChargeRate: 3 }, {}, 0);
    expect(result.shots[0]).toMatchObject({ chargeSpent: 40, shockDamage: 40, chargeAfter: 0, chargeRateAfter: 3 });
    expect(result.end.stats).toMatchObject({ hits: 1, hpRemoved: 5, overkill: 41 });
    expect(result.end.enemies[1]?.hp).toBe(1000);
    expect(result.end).toMatchObject({ weaponCharge: 3, weaponChargeRate: 3 });
  });

  it('자동 방출 시절의 부분 소모·충전량·거리 기폭과 턴 이월을 분리해 재생한다', () => {
    const state = start([unit(1, { hp: 15, initialExplosion: 4 }), unit(2, { position: { x: 6, z: 6 } })]);
    state.weaponCharge = 40;
    state.weaponHeat = 60;
    const frames = [...resolveLabVolley(state, ['standard', 'reserve_shock_round'], {}, 'current', { legacyAutoDischarge: true })];
    expect(frames[0]).toMatchObject({ shot: { chargeSpent: 5, chargeAfter: 35, explosion: { hits: [] } } });
    expect(frames.at(-1)?.state.weaponCharge).toBe(53);
    const current = fire(['standard', 'reserve_shock_round'], state);
    expect(current.shots[0]).toMatchObject({ chargeAfter: 40, explosion: { hits: [{ lane: 0 }, { lane: 1 }] } });
    expect(current.end.weaponCharge).toBe(52);
    const old = [...resolveLabVolley(state, ['standard', 'reserve_shock_round'], {}, 'current',
      { legacyDoublingShock: true, dischargeIndex: 0 })];
    expect(old[0]).toMatchObject({ shot: { chargeSpent: 5, chargeAfter: 35, explosion: { hits: [{ lane: 1 }] } } });
    expect(old.at(-1)?.state.weaponCharge).toBe(80);
  });

  it('예약 전 처치로 표적이 바뀌면 새 주 표적만 방출을 받고 이후 충전은 그대로 쌓인다', () => {
    const state = start([unit(1, { hp: 1 }), unit(2), unit(3)]);
    state.weaponCharge = 12;
    const result = fire(['standard', 'copy', 'shock_round', 'standard'], state, {}, 1);
    expect(result.attacks[1]).toMatchObject({ targetId: 'e2', shot: { chargeSpent: 12, chargeAfter: 0 } });
    expect(result.shots.map(s => s.shockDamage)).toEqual([0, 12, 0, 0]);
    expect(result.end.weaponCharge).toBe(8);
  });

  it.each([
    // 저장 충격, 체력, 보호막, 비충격 피해, 취약, 과거 부분 방출의 소모·충격 피해·잔량
    [40, 15, 0, 10, 0, 5, 5, 35],
    [40, 10, 0, 10, 0, 0, 0, 40],
    [40, 15, 5, 10, 0, 10, 10, 30],
    [4, 15, 0, 10, 0, 4, 4, 0],
    [2, 15, 0, 10, 25, 2, 3, 0],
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
        undefined, 'current', { charge, percent, legacyPartial: true });
      const current = resolveShotImpact([primary], 0, 'standard', [direct], 0, undefined, undefined, [], undefined, [], 0,
        undefined, 'current', { charge, percent });
      const fullDamage = Math.round(charge * (100 + percent) / 100);
      expect(current).toMatchObject({ chargeSpent: charge, shockDamage: fullDamage, chargeRemaining: 0,
        hits: [{ damage: direct + fullDamage, absorbed: Math.min(shield, direct + fullDamage) }] });
      expect(result).toMatchObject({ chargeSpent, shockDamage, chargeRemaining });
      expect(result.hits).toHaveLength(1);
      const hit = result.hits[0]!;
      expect(hit.damage).toBe(direct + shockDamage);
      expect(hit.assigned).toBe(direct + shockDamage);
      expect(hit.absorbed).toBe(Math.min(shield, direct + shockDamage));
      expect(hit.after).toBe(Math.max(0, hp - Math.max(0, direct + shockDamage - shield)));
      if (hp !== Infinity) expect(Number(hit.damage) - hit.absorbed - hit.removed).toBe(Math.max(0, direct + shockDamage - shield - hp));
    });

  it('첫 발에 40을 모두 쓰고 초과 피해 35를 기록한 뒤 다음 턴에 3을 받는다', () => {
    vi.useFakeTimers();
    try {
      const setup = labTestSetup({ hp: 15, distance: 12, ownedAmmo: stock,
        magazine: ['standard', 'lead_round', 'standard', 'standard'] });
      setup.stage.enemies[0]!.id = 'e1';
      setup.stage.enemies.push(unit(2, { hp: 12 }), unit(3));
      const game = new CombatController(setup, () => {});
      expect(game.edit(3, null)).toBe(true);
      game.state.weaponHeat = 60;
      game.state.weaponCharge = 40;
      game.state.weaponChargeRate = 3;
      expect(game.toggleDischarge(0)).toBe(true);
      const preview = game.preview();
      const shots = preview.filter(f => f.kind === 'shot');
      expect(shots.map(({ targetId, shot }) => [targetId, shot.chargeBefore, shot.chargeSpent, shot.shockDamage, shot.chargeAfter]))
        .toEqual([['e1', 40, 40, 40, 0], ['e2', 0, undefined, 0, 0]]);
      expect(preview.find(f => f.kind === 'support')?.state.weaponCharge).toBe(0);
      expect(shots[1]!.state.stats).toMatchObject({ hits: 2, kills: 1, hpRemoved: 25, absorbed: 0, overkill: 35,
        damage: { direct: 20, shock: 40 } });
      expect(preview.at(-1)?.state).toMatchObject({ phase: 'planning', weaponCharge: 3, weaponChargeRate: 3 });
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.state.weaponCharge).toBe(3);
      expect(game.reset()).toBe(true);
      expect(game.state).toMatchObject({ weaponCharge: 0, weaponChargeRate: 0 });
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
      expect(game.toggleDischarge(0)).toBe(true);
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

  it('체력이 충분한 표적에게 두 발의 충전까지 합쳐 32를 세 번째 탄에서 쓰고 직접 피해를 한 번만 합산한다', () => {
    const { shots, end } = fire(['shock_round', 'shock_round', 'standard', 'standard'], charged(18), {}, 2);
    expect(shots.map(s => s.chargeAfter)).toEqual([25, 32, 0, 0]);
    expect(shots[2]).toMatchObject({ heatBefore: 10, shockDamage: 32, damage: 39, hits: [{ modifiedDamage: 7, shockDamage: 32 }] });
    expect(shots[3]!.shockDamage).toBe(0);
    expect(end.stats).toMatchObject({ cartridges: 4, hits: 4, damage: { shock: 32, impact: 0 } });
  });
  it('축열탄은 충전량과 충격 피해를 바꾸지 않는다', () => {
    const result = fire(['shock_round', 'insulate_round', 'standard'], charged(9), {}, 2);
    expect(result.frames.find(f => f.kind === 'support')!.state.weaponCharge).toBe(16);
    expect(result.shots[1]).toMatchObject({ heatBefore: 25, shockDamage: 16, chargeAfter: 0 });
  });
  it('취약탄은 기존 취약으로만 방출하고 새 취약을 생존 표적에 부여한다', () => {
    const a = fire(['shock_round', 'vulnerability', 'reinforced'], charged(9), {}, 1);
    expect(a.shots[1]).toMatchObject({ heatBefore: 5, shockDamage: 16, hits: [], appliedVulnerability: 25 });
    expect(a.shots[1]!.shockAllocation).toMatchObject({ modifiedDamage: 0, woundDamage: 0, damage: 16 });
    expect(a.shots[2]!.shockDamage).toBe(0);
    expect(a.end.stats.hits).toBe(2);
    const b = fire(['vulnerability', 'shock_round', 'reinforced'], charged(9), {}, 2);
    expect(b.shots[2]).toMatchObject({ heatBefore: 10, percent: 25, shockDamage: 20 });
  });
  it('복제는 원본 충전만 반복하고 분열탄의 3타와 방출 1회를 유지한다', () => {
    const state = charged(18);
    state.enemies[0]!.wound = 4;
    const { shots, end } = fire(['shock_round', 'copy', 'split_round'], state, {}, 2);
    expect(shots.map(s => s.chargeAfter)).toEqual([25, 32, 0]);
    expect(shots[1]).toMatchObject({ source: 'shock_round', heatBefore: 5, heatAfter: 5, chargeGrant: 7 });
    expect(shots[2]).toMatchObject({ heatBefore: 5, shockDamage: 32 });
    expect(shots[2]!.hits.map(h => h.woundDamage)).toEqual([4, 4, 4]);
    expect(shots[2]!.hits.map(h => h.shockDamage ?? 0)).toEqual([32, 0, 0]);
    expect(end.stats).toMatchObject({ cartridges: 3, hits: 5, damage: { shock: 32, wound: 20 } });
  });
  it('축전탄의 마지막 장전 조건은 고정되며 지지·복제·표적 변경·냉각에도 일관된다', () => {
    const solo = fire(['reserve_shock_round']);
    expect(solo.attacks[0]!.state).toMatchObject({ weaponCharge: 11, weaponChargeRate: 1 });
    const pair = fire(['reserve_shock_round', 'copy']);
    expect(pair.shots.map(s => [s.chargeAfter, s.chargeRateAfter])).toEqual([[3, 1], [6, 2]]);
    expect(fire(['reserve_shock_round', 'insulate_round']).end.weaponCharge).toBe(4);
    const carry = fire(['reserve_shock_round'], start([unit(), unit(2)])).end;
    expect(carry.weaponCharge).toBe(12);
    const targeted = selectStartingTarget(carry, 'e2');
    const copied = fire(['copy'], targeted);
    expect(copied.shots[0]).toMatchObject({ source: null, chargeAfter: 12, shockDamage: 0 });
    const released = fire(['standard'], copied.end, {}, 0);
    expect(released.attacks[0]!.targetId).toBe('e2');
    expect(released.shots[0]).toMatchObject({ chargeBefore: 13, chargeAfter: 0 });
    expect(released.shots[0]!.shockDamage).toBe(13);
  });
  it('맥동 충격탄의 각 직접 타격은 상처를 사용하지만 처치 여부와 관계없이 두 번 충전한다', () => {
    const wounded = start();
    wounded.enemies[0]!.wound = 5;
    const { shots } = fire(['pulse_shock_round'], wounded);
    expect(shots[0]!.hits.map(h => h.woundDamage)).toEqual([5, 5]);
    expect(shots[0]!.chargeAfter).toBe(4);
    const lethal = fire(['pulse_shock_round', 'standard'], start([unit(1, { hp: 2 }), unit(2)]));
    expect(lethal.shots[0]!.hits).toHaveLength(1);
    expect(lethal.shots[0]!.chargeAfter).toBe(4);
    expect(lethal.attacks[1]!.targetId).toBe('e2');
    expect(lethal.shots[1]!.shockDamage).toBe(0);
    expect(lethal.shots[0]!.chargeEvents).toEqual([2, 2]);
    expect(lethal.end).toMatchObject({ weaponCharge: 6, weaponChargeRate: 2 });
  });
  it('방출은 원본 없는 복제, 후속 계승, 복제의 재생과 독립한다', () => {
    const { shots } = fire(['shock_round', 'standard', 'copy', 'follow_up'], charged(9), {}, 1);
    expect(shots.map(s => s.shockDamage)).toEqual([0, 16, 0, 0]);
    expect(shots[3]!.bonus).toBe(shots[2]!.hits[0]!.modifiedDamage / 2);
    const b = fire(['shock_round', 'standard', 'follow_up'], charged(9), {}, 1);
    expect(b.shots[2]!.bonus).toBe(b.shots[1]!.hits[0]!.modifiedDamage / 2);
  });
  it('방열탄과 약점탄은 실제 공격 시점의 배율을 적용하고 보존탄과 선도탄은 충전량을 바꾸지 않는다', () => {
    const hot = charged(9);
    hot.weaponHeat = 10;
    expect(fire(['shock_round', 'vent_round'], hot, {}, 1).shots[1]).toMatchObject({ heatBefore: 0, spentHeat: 15, shockDamage: 16 });
    const pain = fire(['vulnerability', 'shock_round', 'pain'], charged(9), {}, 2);
    expect(pain.shots[2]).toMatchObject({ percent: 50, shockDamage: 24 });
    const supported = fire(['lead_round', 'shock_round', 'preserve_round', 'pulse_shock_round']);
    expect(supported.shots.map(s => s.chargeGrant)).toEqual([7, 4]);
    expect(supported.shots[1]!.preserved).toBe(true);
    expect(supported.end.remainingAmmo.pulse_shock_round).toBe(stock.pulse_shock_round);
  });
  it('직접 타격 없는 방출은 보호막을 소비하고 상처·직접 타격 이력을 만들지 않는다', () => {
    const state = start();
    state.weaponCharge = 12;
    Object.assign(state.enemies[0]!, { shield: 50, wound: 6, vulnerable: { percent: 25, remaining: 2 } });
    const { attacks, end } = fire(['vulnerability'], state, {}, 0);
    expect(attacks[0]!.shot.shockAllocation).toMatchObject({ damage: 15, absorbed: 15, removed: 0 });
    expect(attacks[0]!.state.enemies[0]).toMatchObject({ directHitsThisTurn: 0, qualifyingHitCount: 0, wound: 6, shield: 35 });
    expect(end.stats).toMatchObject({ hits: 0, damage: { shock: 15, direct: 0, wound: 0 }, absorbed: 15 });
  });
  it('취약을 반영한 전량 방출의 초과 피해를 집계한다', () => {
    const state = start([unit(1, { hp: 10, initialVulnerability: 25 }), unit(2)]);
    state.weaponCharge = 8;
    const { attacks, end } = fire(['standard'], state, {}, 0);
    expect(attacks[0]!.shot).toMatchObject({ chargeSpent: 8, shockDamage: 10, chargeAfter: 0, damage: 18 });
    expect(end.stats).toMatchObject({ hits: 1, hpRemoved: 10, absorbed: 0, overkill: 8, kills: 1,
      damage: { direct: 8, shock: 10 } });
    expect(end.weaponCharge).toBe(0);
  });
  it('공생은 직접 피해와 상처만 분담하고 방출은 중심에 남는다', () => {
    const state = start([unit(1, { hp: 15 }), unit(2)], ['symbiosis']);
    state.weaponCharge = 24;
    state.enemies[0]!.wound = 4;
    const { shots } = fire(['standard'], state, {}, 0);
    const hit = shots[0]!.hits[0]!;
    const shared = Math.floor((6 + 4) * MUTATION_TUNING.share / 100);
    expect(hit.shared?.assigned).toBe(shared);
    expect(hit.assigned).toBe(34 - shared);
    expect(hit.damage).toBe(34);
    expect(shots[0]).toMatchObject({ chargeSpent: 24, chargeAfter: 0, shockDamage: 24 });
  });
  it('방출로 죽은 중심의 기폭과 경량 총열 처치 보너스, 초과 피해를 유지한다', () => {
    const gear = { barrel: 'lightweightBarrel' } as const;
    const state = start([unit(1, { hp: 4, initialExplosion: 6 }), unit(2)], [], gear);
    state.weaponCharge = 24;
    const { attacks, shots, end } = fire(['vulnerability', 'standard'], state, gear, 0);
    expect(shots[0]).toMatchObject({ after: 0, applied: false, shockDamage: 24, chargeSpent: 24, chargeAfter: 0, hits: [] });
    expect(shots[0]!.explosion!.hits.map(h => [h.lane, h.hit.damage])).toEqual([[1, 6]]);
    expect(attacks[1]!.targetId).toBe('e2');
    expect(shots[1]!.activations.some(a => a.id === 'lightweightBarrel' && a.afterKill)).toBe(true);
    expect(shots[1]).toMatchObject({ chargeBefore: 0, chargeAfter: 0, shockDamage: 0 });
    expect(end.stats.overkill).toBe(20);
  });
  it('첫 타격 뒤 기폭으로 처치하더라도 이미 사용한 충격은 반환하지 않는다', () => {
    const state = start([unit(1, { hp: 15, initialExplosion: 5 }), unit(2)]);
    state.weaponCharge = 4;
    const { attacks } = fire(['standard'], state, {}, 0);
    expect(attacks[0]!.shot).toMatchObject({ after: 0, chargeSpent: 4, chargeAfter: 0, shockDamage: 4,
      hits: [{ after: 5 }], explosion: { power: 5 } });
    expect(attacks[0]!.state.weaponCharge).toBe(0);
  });
  it('방출로 죽인 불사·분열 표적과 사망 파열은 정상 사망 처리를 거친다', () => {
    const revived = start([unit(1, { hp: 8 })], ['undying', 'division']);
    revived.weaponCharge = 30;
    const a = fire(['standard'], revived, {}, 0);
    expect(a.attacks[0]!.events.some(e => e.type === 'death')).toBe(true);
    expect(a.end.phase).toBe('planning');
    expect(a.end.weaponCharge).toBe(0);
    expect(a.end.enemies.some(e => e.origin === 'division' && e.hp > 0)).toBe(true);
    const rupturing = start([unit(1, { archetype: 'burstSac', hp: 8, position: { x: 0, z: 2 }, initialExplosion: 3 }),
      unit(2, { hp: 3, position: { x: 2, z: 2 } })]);
    rupturing.weaponCharge = 30;
    rupturing.weaponChargeRate = 2;
    rupturing.playerHp = 1;
    const b = fire(['explosive'], rupturing, {}, 0);
    expect(b.attacks[0]!.events.some(e => e.type === 'rupture')).toBe(true);
    expect(b.end).toMatchObject({ phase: 'defeat', playerHp: 0, weaponCharge: 0, weaponChargeRate: 0, stats: { kills: 2 } });
  });
  it('도중 전멸 시 식별된 미발사 탄은 충전하거나 방출하지 않으며 종료 시 저축을 초기화한다', () => {
    const { shots, end } = fire(['reserve_shock_round', 'standard'], { ...start([unit(1, { hp: 1 })]), weaponCharge: 10 }, {}, 1);
    expect(shots).toHaveLength(1);
    expect(shots[0]).toMatchObject({ chargeGrant: 3, chargeAfter: 13, chargeRateAfter: 1 });
    expect(end).toMatchObject({ weaponCharge: 0, weaponChargeRate: 0, phase: 'victory', stats: { cartridges: 1, damage: { shock: 0 } } });
  });
  it('재정렬과 취약한 표적 선택은 미리보기의 마지막 보너스와 충격 피해를 갱신한다', () => {
    const setup = labTestSetup({ hp: 1000, distance: 8, ownedAmmo: stock,
      magazine: ['shock_round', 'standard', 'reserve_shock_round', 'insulate_round'] });
    setup.stage.enemies.push(unit(2, { initialVulnerability: 25 }));
    const game = new CombatController(setup, () => {});
    const shots = () => game.preview().flatMap(f => f.kind === 'shot' ? [f.shot] : []);
    expect(game.toggleDischarge(1)).toBe(false);
    expect(shots()[1]!.shockDamage).toBe(0);
    game.state.weaponCharge = 9;
    expect(game.toggleDischarge(1)).toBe(true);
    expect(shots()[1]!.shockDamage).toBe(16);
    expect(shots()[2]!.chargeGrant).toBe(3);
    expect(game.swap(2, 3)).toBe(true);
    expect(shots()[2]!.chargeGrant).toBe(11);
    expect(game.selectTarget('e2')).toBe(true);
    expect(shots()[1]!.shockDamage).toBe(20);
    expect(game.state.weaponCharge).toBe(9);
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
      expect(preview.find(f => f.kind === 'shot')?.state.weaponCharge).toBe(11);
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.state.weaponCharge).toBe(12);
      expect(game.reset()).toBe(true);
      expect(game.state).toMatchObject({ weaponCharge: 0, weaponChargeRate: 0 });
    } finally { vi.useRealTimers(); }
  });
});
