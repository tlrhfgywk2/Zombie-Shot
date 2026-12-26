import { afterEach, expect, it, vi } from 'vitest';
import type { BalanceEra } from '../data/previousAttachmentBalance';
import { createV25Operation, encounterDeckSeed, currentEncounter } from '../run/campaign';
import { CombatController } from './CombatController';
import { ammoStats } from './AmmoStats';
import { startLabEncounter, resolveLabVolley } from './labEncounter';
import { labTestSetup } from './labTestSetup';
import { resolveVolley, startEncounter, type Round } from './rules';
import type { Mod } from './tactics';

afterEach(() => vi.useRealTimers());

function fire(rounds: Round[], era: BalanceEra = 'current', vulnerability = 0) {
  const state = startEncounter({ maxHp: 2000, distance: 8, approach: 1, initialVulnerability: vulnerability });
  const frames = [...resolveVolley(state, rounds, {}, era)];
  return frames.flatMap(f => f.kind === 'shot' ? [f.shot] : []);
}

// 실제 작전의 격자·실탄·장전 검사를 거친 뒤 예측과 발사 결과를 대조한다.
function deck(slots: (Round | null)[], mods: (Mod | undefined)[] = []) {
  vi.useFakeTimers();
  const run = createV25Operation('v004-1');
  const stage = currentEncounter(run).stage;
  stage.enemies[0]!.hp = 2000;
  const copies = slots.flatMap((round, id) => round ? [{ id, round, mod: mods[id] }] : []);
  const attachments = slots.length > 4 ? { magazine: 'openingExtendedMagazine' as const } : {};
  const { build } = labTestSetup({ magazine: [], attachments });
  const game = new CombatController({ version: 1, stage, build }, () => {}, 5, [], 'current',
    { ...encounterDeckSeed(run)!, copies });
  for (const { round, id } of copies) expect(game.edit(id, round, id)).toBe(true);
  const preview = game.preview();
  expect(game.fire()).toBe(true);
  vi.runAllTimers();
  const fired = game.frames.filter(f => f.kind === 'shot' || f.kind === 'support');
  const predicted = preview.filter(f => f.kind === 'shot' || f.kind === 'support');
  expect(fired.map(f => f.kind === 'shot' ? f.shot : f.support))
    .toEqual(predicted.map(f => f.kind === 'shot' ? f.shot : f.support));
  return { shots: fired.flatMap(f => f.kind === 'shot' ? [f.shot] : []),
    heat: fired.map(f => f.state.weaponHeat), end: game.state };
}

it('혼합탄은 잠긴 탄종 수를 세고 4종부터 한 발마다 4만 더한다', () => {
  const order: Round[] = ['mixed', 'standard', 'reinforced', 'insulate_round', 'pain', 'copy'];
  expect(order.map((_, i) => fire(order.slice(0, i + 1))[0]!.damage)).toEqual([10, 12, 14, 20, 22, 24]);
  for (const extra of [null, 'standard'] as const) {
    const result = deck(['mixed', extra, 'standard', 'mixed', 'reinforced', 'insulate_round'], [undefined, 'retain', 'sustain', 'light']);
    expect(result.shots.filter(s => s.round === 'mixed').map(s => s.directBases[0]!.adjusted)).toEqual([20, 20]);
  }
  expect(fire(['mixed', 'copy', 'standard', 'reinforced']).map(s => s.bonus)).toEqual([12, 12, 0, 0]);
  const result = deck(['vulnerability', 'standard', 'mixed', 'reinforced']);
  expect(result.shots.map(s => s.damage)).toEqual([0, 8, 29, 24]);
  expect(result.end.stats.hpRemoved).toBe(61);
});

it('과열탄은 한 번 발동하며 축열탄과 발열·냉각이 구별된다', () => {
  const order: Round[] = ['standard', 'standard', 'reinforced'];
  const hot = deck(['overheat_round', ...order]);
  expect(hot.shots.map(s => s.damage)).toEqual([7, 8, 26]);
  expect(hot.heat).toEqual([20, 40, 60, 66]);
  expect(hot.end).toMatchObject({ weaponHeat: 33, stats: { hpRemoved: 41 } });
  expect(deck(['insulate_round', ...order]).end).toMatchObject({ weaponHeat: 43, stats: { hpRemoved: 37 } });
  expect(deck(['overheat_round', 'overheat_round', 'standard']).heat).toEqual([20, 20, 40]);
});

it('종결탄·축전탄의 위치는 빈 칸을 제외하고 지원탄을 포함한다', () => {
  expect(deck([null, 'finisher', null]).shots[0]).toMatchObject({ damage: 18, bonus: 10, heatAfter: 12 });
  expect(deck(['finisher', null, 'insulate_round']).shots[0]).toMatchObject({ damage: 8, bonus: 0 });
  expect(deck(['finisher', 'copy']).shots.map(s => s.bonus)).toEqual([0, 0]);
  for (const [round, events, direct, next] of [
    ['shock_round', [7], [7], 8], ['reserve_shock_round', [11], [2], 12], ['pulse_shock_round', [2, 2], [3, 3], 6],
  ] as const) {
    const { shots, end } = deck([null, round, null]);
    expect(shots[0]).toMatchObject({ chargeEvents: events, chargeAfter: next - events.length, chargeRateAfter: events.length, heatAfter: 5 });
    expect(shots[0]!.hits.map(h => h.modifiedDamage)).toEqual(direct);
    expect(end.weaponCharge).toBe(next);
  }
  expect(deck(['reserve_shock_round', null, 'copy', 'insulate_round']).shots.map(s => s.chargeEvents)).toEqual([[3], [3]]);
});

it('약점탄의 첫 직격만 +6을 받고 기폭과 방출은 대상별 취약 배율만 받는다', () => {
  expect(fire(['pain'])[0]!.damage).toBe(10);
  expect(fire(['pain'], 'current', 25)[0]!.damage).toBe(24);
  expect(deck(['vulnerability', 'pain']).shots[1]).toMatchObject({ damage: 25, heatBefore: 5, percent: 50 });
  const state = startEncounter({ maxHp: 1000, distance: 5, approach: 1, initialVulnerability: 25, initialExplosion: 8, adjacentHp: 500 });
  state.weaponCharge = 20;
  const frame = [...resolveVolley(state, ['pain'], {}, 'current', { dischargeIndex: 0 })][0]!;
  expect(frame).toMatchObject({ shot: { damage: 66, hits: [{ modifiedDamage: 24 }], shockDamage: 30,
    chargeSpent: 20, chargeAfter: 0, explosion: { power: 8, hits: [{ hit: { damage: 12 } }, { hit: { damage: 8 } }] } } });
  const { shots } = deck(['vulnerability', 'pain', 'copy', 'follow_up'], [undefined, 'rapid']);
  expect(shots[1]!.directBases.map(h => h.adjusted)).toEqual([16, 2]);
  expect(shots[2]!.directBases.map(h => h.adjusted)).toEqual([16]);
  expect(shots[3]!.bonus).toBe(shots[2]!.hits[0]!.modifiedDamage / 2);
});

it('복제한 약점탄은 바뀐 표적의 취약만 확인하며 상처에는 기본 피해를 더하지 않는다', () => {
  for (const firstVulnerable of [true, false]) {
    const { stage } = labTestSetup({ distance: 8 });
    const first = stage.enemies[0]!;
    first.hp = 1;
    first.initialVulnerability = firstVulnerable ? 25 : 0;
    stage.enemies.push({ ...first, hp: 500, id: 'next', order: 2, position: { x: 2, z: 8 },
      initialVulnerability: firstVulnerable ? 0 : 25 });
    const state = startLabEncounter(stage, { pain: 1, copy: 1 });
    state.enemies[1]!.wound = 4;
    const shots = [...resolveLabVolley(state, ['pain', 'copy'])].flatMap(f => f.kind === 'shot' ? [f.shot] : []);
    expect(shots.map(s => s.bonus)).toEqual(firstVulnerable ? [6, 0] : [0, 6]);
    expect(shots[1]!.hits[0]!.woundDamage).toBe(firstVulnerable ? 4 : 6);
  }
});

it('v23의 조건부 피해·충전·발열과 지원 효과를 재생한다', () => {
  const old = (rounds: Round[]) => fire(rounds, 'v23', 25);
  expect(old(['pain', 'mixed', 'shock_round', 'finisher']).map(s => s.directBases[0]!.adjusted)).toEqual([10, 16, 4, 16]);
  expect(old(['overheat_round', 'reserve_shock_round'])[0]).toMatchObject({ heatBefore: 12, heatAfter: 22, chargeEvents: [8] });
  expect(old(['amplify_round', 'serrated_round', 'copy']).map(s => s.woundApplied)).toEqual([12, 6]);
  expect(ammoStats('mixed')).toContain('4종 이상이면 추가 +4');
  expect(ammoStats('pain')).toContain('첫 직격 기본 피해 +6');
});
