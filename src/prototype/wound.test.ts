import { expect, it, vi } from 'vitest';
import { CombatController } from './CombatController';
import { resolveLabVolley, startLabEncounter } from './labEncounter';
import { labTestSetup } from './labTestSetup';
import { magazineResolution, resolveVolley, startEncounter, type Round } from './rules';
import { resolveShotImpact } from './shotImpact';

const target = (wound: number) => ({ ...startEncounter({ maxHp: Infinity, distance: 20, approach: 1 }), wound });
function fire(wound: number, rounds: Round[]) {
  const frames = [...resolveVolley(target(wound), rounds)];
  const shots = frames.filter(f => f.kind === 'shot');
  return {
    woundDamage: shots.map(f => f.shot.hits.map(h => h.woundDamage)),
    direct: shots.map(f => f.shot.hits.map(h => h.modifiedDamage)),
    remaining: shots.map(f => f.state.wound), end: frames.at(-1)!.state.wound,
  };
}

it('한 발의 모든 직접 타격에 같은 상처를 쓰고 다음 발부터 차감한다', () => {
  expect(fire(10, ['split_round'])).toEqual({ woundDamage: [[10,10,10]], direct: [[3,3,3]], remaining: [9], end: 6 });
  for (const next of ['split_round', 'copy'] as const) {
    expect(fire(10, ['split_round', next])).toEqual({
      woundDamage: [[10,10,10], [9,9,9]], direct: [[3,3,3], [3,3,3]], remaining: [9,8], end: 6,
    });
  }
  expect(fire(1, ['split_round'])).toEqual({ woundDamage: [[1,1,1]], direct: [[3,3,3]], remaining: [0], end: 0 });
  expect(fire(10, ['standard','standard'])).toEqual({ woundDamage: [[10],[10]], direct: [[6],[7]], remaining: [10,10], end: 7 });
});

it.each([['wounding_round', 4, 9], ['serrated_round', 6, 3]] as const)('속사 %s의 부여량은 차감과 독립이다', (round, grant, base) => {
  for (const wound of [0,10]) {
    const t = target(wound);
    const mag = magazineResolution([round], {}, 0, 'current', { mods: ['rapid'] });
    const { formation, shot } = mag.fire([t], 0, 0, t);
    expect(shot.hits.map(h => h.modifiedDamage)).toEqual([base,2]);
    expect(shot.hits.map(h => h.woundDamage)).toEqual([wound,wound]);
    expect(shot.woundApplied).toBe(grant);
    expect(formation[0]!.wound).toBe(wound ? 9 + grant : grant);
    expect(t.wound).toBe(wound);
  }
});

it('속사 상처 전환탄은 먼저 4를 전환하고 남은 6으로 두 번 타격한다', () => {
  const t = target(10);
  const mag = magazineResolution(['transmute_round'], {}, 0, 'current', { mods: ['rapid'] });
  const { formation, shot } = mag.fire([t], 0, 0, t);
  expect(shot.hits.map(h => h.woundDamage)).toEqual([6,6]);
  expect(formation[0]).toMatchObject({ wound: 5, explosionStack: 12 });
});

it('톱니탄·분열탄·표준탄 두 발을 열 턴 반복해 상처 피해만 합산한다', () => {
  const magazine: Round[] = ['serrated_round','split_round','standard','standard'];
  let state = target(0);
  let total = 0;
  const cumulative = [];
  for (let turn = 0; turn < 10; turn++) {
    const frames = [...resolveVolley(state, magazine)];
    const shots = frames.filter(f => f.kind === 'shot');
    const damage = shots.map(f => f.shot.hits.reduce((n, h) => n + h.woundDamage, 0));
    state = frames.at(-1)!.state;
    if (!turn) {
      expect(damage).toEqual([0,18,5,5]);
      expect(shots.map(f => f.state.wound)).toEqual([6,5,5,5]);
      expect(state.wound).toBe(3);
    }
    total += damage.reduce((a,b) => a+b, 0);
    cumulative.push(total);
  }
  expect(cumulative).toEqual([28,74,138,214,296,384,478,578,678,778]);
});

it('같은 발이라도 표적별로 양의 상처 피해가 기록된 직접 타격만 센다', () => {
  const a = target(10), b = target(4);
  const impact = (powers: number[], lanes: number[]) => resolveShotImpact([a,b], 0, 'split_round', powers,
    0, undefined, undefined, [], undefined, lanes, 0, (group, enemy) => group.find(e => e !== enemy));
  for (const [powers, lanes, expected] of [
    [[3,3], [0,1], [10,4]], [[3,0,3], [0,0,1], [10,4]],
    [[3,3,3], [0,1,0], [9,4]], [[3,3,3,3], [1,0,1,0], [9,3]],
  ] as const) {
    const result = impact([...powers], [...lanes]);
    expect(result.hits.every(h => !!h.shared)).toBe(true);
    expect(result.formation.map(e => e.wound)).toEqual(expected);
  }
  expect([a.wound,b.wound]).toEqual([10,4]);
});

it('취약한 표적의 보호막이 전부 흡수해도 직접 타격은 세고 기폭과 충격은 제외한다', () => {
  const t = { ...target(10), shield: 200, explosionStack: 5, vulnerable: { percent: 25, remaining: 2 }, weaponCharge: 12 };
  for (const round of ['vulnerability','standard','split_round'] as const) {
    const mag = magazineResolution([round], {}, 0, 'current', { dischargeIndex: 0 }, 12);
    const { formation, shot } = mag.fire([t], 0, 0, t);
    expect(shot.shockDamage).toBe(15);
    expect(shot.explosion!.hits[0]!.hit.woundDamage).toBe(0);
    expect(shot.hits.map(h => h.woundDamage)).toEqual(round === 'split_round' ? [13,13,13] : round === 'standard' ? [13] : []);
    expect(shot.hits.every(h => h.absorbed === h.damage)).toBe(true);
    expect(formation[0]!.wound).toBe(round === 'split_round' ? 9 : 10);
  }
});

it('사망 후 남은 타격을 건너뛰고 다음 탄의 표적이나 부활한 생명에 소모를 넘기지 않는다', () => {
  const stage = labTestSetup({ hp: 14 }).stage;
  stage.enemies.push({ ...stage.enemies[0]!, id: 'second', order: 2, hp: 500, position: { x: 2, z: 5 } });
  const state = startLabEncounter(stage, { split_round: 1 }, undefined, 5, ['undying']);
  for (const enemy of state.enemies) enemy.wound = 10;
  const frames = [...resolveLabVolley(state, ['split_round','standard'])];
  const shots = frames.filter(f => f.kind === 'shot');
  expect(shots.map(f => f.shot.hits.map(h => h.woundDamage))).toEqual([[10,10],[10]]);
  expect(shots.map(f => f.shot.woundCosts)).toEqual([[],[]]);
  expect(shots[1]!.targetId).toBe('second');
  expect(shots[1]!.state.enemies.map(e => e.wound)).toEqual([0,10]);
  expect(frames.at(-1)!.state.enemies[0]).toMatchObject({ life: 2, wound: 0 });
});

it('반향의 상처 피해와 지원·단일 타격은 다단 소모를 만들지 않는다', () => {
  const mag = magazineResolution(['standard'], {});
  const t = target(10);
  const hit = mag.fire([t], 0, 0, t);
  const echo = mag.echo(hit.formation[0]!, 5, 0)!;
  expect(echo.hit).toMatchObject({ woundDamage: 10, modifiedDamage: 5 });
  expect(echo.state.wound).toBe(10);
  expect(fire(10, ['insulate_round','standard']).remaining).toEqual([10]);
});

it('시험장 미리보기와 실제 사격이 일치하고 반복 예측은 원본을 변경하지 않는다', () => {
  vi.useFakeTimers();
  try {
    const game = new CombatController(labTestSetup({ ownedAmmo: { split_round: 2 },
      magazine: ['split_round','split_round','standard','standard'] }), () => {});
    game.state.enemies[0]!.wound = 10;
    const before = structuredClone(game.state);
    const frames = game.preview();
    expect(game.preview()).toEqual(frames);
    expect(game.state).toEqual(before);
    expect(game.fire()).toBe(true);
    vi.runAllTimers();
    expect(game.frames).toEqual(frames);
    expect(game.state.stats.damage.wound).toBe(73);
    expect(game.state.enemies[0]!.wound).toBe(6);
  } finally { vi.useRealTimers(); }
});

it('기존 비율 감소와 고정 감소 원장은 소모 없이 각각의 절개탄과 턴 정리를 재생한다', () => {
  const t = target(12);
  for (const [rules, grant, end] of [
    [{ legacyCarryoverWounds: true }, 3, 6],
    [{ legacyFixedWounds: true }, 4, 10],
  ] as const) {
    const mag = magazineResolution(['split_round','wounding_round'], {}, 0, 'current', rules);
    const shot = mag.fire([t], 0, 0, t);
    expect(shot.formation[0]!.wound).toBe(12);
    expect(mag.endTurn(shot.formation[0]!)).toMatchObject({ wound: end, shotsThisTurn: 0,
      directHitsThisTurn: 0, previousQualifyingHit: null, qualifyingHitCount: 0 });
    expect(mag.fire(shot.formation, 0, 1, t).shot.woundApplied).toBe(grant);
  }
  const protectedTarget = { ...t, vulnerable: { percent: 25, remaining: 1 } };
  const old = magazineResolution([], { rail: 'uvFlashlight' }, 0, 'v13');
  expect(old.endTurn(protectedTarget).wound).toBe(12);
  expect(old.endTurn(t).wound).toBe(6);
});
