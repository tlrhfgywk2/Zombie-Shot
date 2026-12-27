import { describe, expect, it, vi } from 'vitest';
import { V27_ATTACHMENT_ORDER as ATTACHMENT_ORDER, canUpgrade, resolvedAttachment, type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { AttachmentEffects } from './attachmentEffects';
import { CombatController } from './CombatController';
import { resolveLabVolley, startLabEncounter } from './labEncounter';
import { labTestSetup } from './labTestSetup';
import { movement } from './labMonsters';
import { validateSetup } from './labStorage';
import { magazineResolution, tickVulnerability, type Round } from './rules';
import { currentRounds } from '../run/ammoGeneration';

// 기획서의 +0, +1, +5, +10과 상한 밖 +11을 독립적인 기대값으로 고정한다.
const cases = [
  ['lightweightBarrel', 6, 9, 21, 36, 39],
  ['extendedBarrel', 4, 6, 14, 24, 26],
  ['matchBarrel', 2, 3, 7, 12, 13],
  ['heavyBarrel', 100, 110, 150, 200, 210],
  ['compensator', -5, -8, -20, -35, -38],
  ['muzzleBrake', 5, 7, 15, 25, 27],
  ['linearCompensator', 18, 24, 48, 78, 84],
  ['reflexSight', 4, 7, 19, 34, 37],
  ['openingSight', 1, 2, 6, 11, 12],
  ['microRedDot', 1, 2, 6, 11, 12],
  ['pistolScope', 3, 5, 13, 23, 25],
  ['laserSight', 10, 15, 35, 60, 65],
  ['tacticalFlashlight', 25, 33, 65, 105, 113],
  ['highPowerLaserSight', 10, 13, 25, 40, 43],
  ['highIntensityFlashlight', 25, 31, 55, 85, 91],
  ['focusedFlashlight', 25, 29, 45, 65, 69],
  ['texturedGrip', 2, 3, 7, 12, 13],
  ['secondRoundGrip', 5, 8, 20, 35, 38],
  ['lastRoundGrip', 4, 7, 19, 34, 37],
  ['lightweightGrip', 3, 4, 8, 13, 14],
  ['heavyGrip', 3, 4, 8, 13, 14],
  ['tacticalGrip', 5, 8, 20, 35, 38],
  ['customGrip', 4, 5, 9, 14, 15],
] as const;
const stock = Object.fromEntries(currentRounds.map(id => [id, 6]));
function start(loadout: LoadoutSnapshot, hp = 500) {
  return startLabEncounter(labTestSetup({ hp, distance: 8 }).stage, stock, undefined, 5, [], 'current', loadout);
}
function volley(loadout: LoadoutSnapshot, rounds: Round[], state = start(loadout)) {
  const frames = [...resolveLabVolley(state, rounds, loadout)];
  const shots = frames.flatMap(f => f.kind === 'shot' ? [f.shot] : []);
  return { shots, frames, bases: shots.map(s => s.directBases.map(b => b.adjusted)), end: frames.at(-1)!.state };
}
function gear(id: AttachmentId, level = 5): LoadoutSnapshot {
  return { [resolvedAttachment(id)!.slot]: id, levels: { [id]: level } };
}

describe('판본 27 부착물 강화 판정', () => {
  it('강화 대상과 예외를 구분한다', () => {
    expect(ATTACHMENT_ORDER.filter(id => canUpgrade(id, 'current'))).toEqual(cases.map(([id]) => id));
    expect(ATTACHMENT_ORDER.filter(id => !canUpgrade(id, 'current'))).toHaveLength(4);
  });
  it.each(cases)('%s 수치는 항상 원본에서 계산한다', (id, ...expected) => {
    const values = [0, 1, 5, 10, 11].map(n => resolvedAttachment(id, { [id]: n })!.modifiers[0]!.value);
    expect(values).toEqual(expected);
    expect(resolvedAttachment(id)!.modifiers[0]!.value).toBe(expected[0]);
  });

  it.each([
    [undefined, 4, 50, 10], ['tacticalMagazine', 4, 65, 9], ['extendedMagazine', 5, 20, 11.5],
    ['lightweightMagazine', 3, 85, 8], ['openingExtendedMagazine', 6, 50, 10],
  ] as const)('%s는 온도와 세 이동만 바꾼다', (magazine, capacity, heat, step) => {
    const kit = { magazine, levels: magazine ? { [magazine]: 100 } : {} };
    const s = start(kit);
    s.weaponHeat = 95;
    s.enemies[0]!.wound = 11;
    const { end } = volley(kit, ['vulnerability'], s);
    expect(end.weaponHeat).toBe(heat);
    expect(end.enemies[0]).toMatchObject({ wound: 8, vulnerable: { percent: 25, remaining: 1 } });
    const actor = { ...s.enemies[0]!, overrides: { approach: 10, advance: 10 } };
    const { movementPercent } = magazineResolution([], kit);
    for (const action of ['move', 'charge', 'leap'] as const) expect(movement(actor, action, movementPercent)).toBe(step);
    expect(movement(actor, 'heavyAdvance', movementPercent)).toBe(10);
    expect(getMagazineCapacity(kit)).toBe(capacity);
    expect(getMagazineCapacity(kit, undefined, 'm500')).toBe(4);
    expect(getMagazineCapacity(kit, undefined, 'p220', 'current', 1)).toBe(magazine === 'openingExtendedMagazine' ? 4 : capacity);
  });

  it('초동 탄창은 재계획·재장전·표적 변경과 무관하며 여러 번 미리 본 뒤에도 6→4로 접힌다', () => {
    vi.useFakeTimers();
    try {
      const setup = labTestSetup({ hp: 1000, ownedAmmo: stock });
      const game = new CombatController(setup, () => {});
      game.equip('magazine', 'openingExtendedMagazine');
      expect(game.setLevel('openingExtendedMagazine', 1)).toBe(false);
      expect(validateSetup({ ...setup, build: { ...setup.build, attachments: { levels: { tacticalMagazine: 10 } } } })).toBe(false);
      game.equip('grip', 'heavyGrip');
      for (const n of [1, 5, 10, 127, 0, 5]) expect(game.setLevel('heavyGrip', n)).toBe(true);
      for (const n of [-1, 0.5, Infinity]) expect(game.setLevel('heavyGrip', n)).toBe(false);
      const rounds: Round[] = ['standard', 'standard', 'standard', 'standard', 'reinforced', 'standard'];
      game.loadRecipe(rounds);
      game.selectTarget(game.state.targetId);
      const preview = game.preview();
      expect(game.preview()).toEqual(preview);
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.shots).toHaveLength(6);
      expect(game.history[0]!.attachments.levels?.heavyGrip).toBe(5);
      expect(game.slots).toHaveLength(4);
      expect(game.loadRecipe(rounds)).toBe(false);
      expect(game.currentBuild()?.magazine).toEqual(rounds);
      expect(validateSetup({ ...setup, build: game.currentBuild() })).toBe(true);
      game.equip('magazine');
      game.equip('magazine', 'openingExtendedMagazine');
      expect(game.slots).toHaveLength(4);
      expect(game.state.remainingAmmo.reinforced).toBe(5);
      expect(game.state.ownedAmmo.reinforced).toBe(6);
      expect([...resolveLabVolley(game.state, rounds, game.loadout)]).toEqual([]);
      game.reset(setup);
      game.equip('magazine', 'openingExtendedMagazine');
      expect(game.slots).toHaveLength(6);
    } finally { vi.useRealTimers(); }
  });

  it('지원·고유 보너스 뒤의 10 경계와 전체 장전 공격탄 수를 확인한다', () => {
    const extended = { ...gear('extendedBarrel'), optic: 'pistolScope' as const };
    expect(volley(extended, ['standard', 'reinforced']).bases).toEqual([[9], [30]]);
    expect(volley(gear('extendedBarrel'), ['lead_round', 'split_round', 'standard']).bases).toEqual([[9, 3, 3], [26]]);
    const effects = new AttachmentEffects(gear('extendedBarrel'));
    expect([9, 10].map(originalBase => effects.direct(originalBase, { hit: 0, hits: 1, originalBase, highestHit: 0 }))).toEqual([9, 24]);
    const heavy = gear('heavyBarrel');
    expect(volley(heavy, ['lead_round', 'overheat_round', 'split_round']).bases).toEqual([[22.5, 3, 3]]);
    expect(volley(heavy, ['reinforced', 'copy'], start(heavy, 1)).bases).toEqual([[16]]);
    expect(volley(heavy, ['reinforced']).bases).toEqual([[40]]);
    expect(volley(gear('matchBarrel'), ['standard', 'split_round']).bases).toEqual([[6], [10, 10, 10]]);
  });
  it('선제 조준기는 타격 사이 성채수가 충격파 준비로 바뀌면 추가 피해를 멈춘다', () => {
    const kit = gear('openingSight');
    const state = start(kit, 100);
    Object.assign(state.enemies[0]!, { archetype: 'colossus', hp: 55, bossPhase: 1, position: { x: 0, z: 0.5 } });
    const result = volley(kit, ['split_round'], state);
    expect(result.bases).toEqual([[9, 3, 3]]);
    expect(result.end.enemies[0]!.bossPhase).toBe(2);
    expect(result.end.playerHp).toBe(5);
  });
  it('실제 공격탄만 가열하고 열 손실량 이상 보존하지 않는다', () => {
    const hot = volley({ ...gear('muzzleBrake'), magazine: 'extendedMagazine' },
      ['overheat_round', 'split_round', 'reinforced', 'copy', 'standard']);
    expect(hot.shots.map(s => s.heatAfter)).toEqual([30, 36, 51, 94]);
    expect(magazineResolution([], gear('compensator')).cool(16).cooling).toBe(0);
    const warm = gear('linearCompensator');
    const first = volley(warm, ['insulate_round', 'standard']);
    expect(first.frames[0]).toMatchObject({ support: { heatBefore: 48 } });
    expect(first.end.weaponHeat).toBe(82);
    expect(volley(warm, ['standard'], first.end).shots[0]!.heatBefore).toBe(82);
  });
  it.each([
    ['secondRoundGrip', [6, 26, 6, 6]], ['lastRoundGrip', [6, 6, 6, 25]],
    ['heavyGrip', [6, 14, 6, 14]], ['lightweightGrip', [14, 6, 14, 6]], ['texturedGrip', [6, 13, 13, 13]],
  ] as const)('%s +5의 네 발 비교', (id, expected) => {
    expect(volley(gear(id), Array(4).fill('standard')).bases.flat()).toEqual(expected);
  });
  it('지원탄·타격 없는 탄약은 순번을 소비한다. 복제·후속은 원래 계승 규칙을 지킨다', () => {
    for (const second of ['overheat_round', 'vulnerability'] as const) {
      const { bases } = volley(gear('secondRoundGrip'), ['standard', second, 'standard']);
      expect(bases.at(-1)).toEqual([6]);
    }
    expect(volley(gear('tacticalGrip'), ['lead_round', 'split_round']).bases).toEqual([[29, 3, 3]]);
    expect(volley(gear('customGrip'), ['insulate_round', 'standard', 'split_round']).bases).toEqual([[15], [12, 3, 3]]);
    expect(volley(gear('customGrip'), ['standard', 'copy', 'copy']).bases).toEqual([[6], [6], [6]]);
    expect(volley(gear('secondRoundGrip'), ['standard', 'copy', 'follow_up']).shots[2]!.bonus).toBe(15);
  });
});

describe('취약 지속시간 합산과 최고 취약률 유지', () => {
  it('늦게 부여한 강한 취약도 남은 시간 전체에 적용하고 만료 후에는 새로 시작한다', () => {
    const effects = new AttachmentEffects();
    const active = effects.vulnerability({ percent: 25, remaining: 2 }, 1, [], 65);
    expect(active).toEqual({ percent: 65, remaining: 3 });
    expect(effects.vulnerability({ percent: 65, remaining: 0 }, 2)).toEqual({ percent: 25, remaining: 2 });
  });
  it('집광 손전등은 턴 종료 후 남은 취약에 매 턴 1턴씩 더한다', () => {
    const kit = gear('focusedFlashlight');
    const state = start(kit);
    const first = volley(kit, ['vulnerability'], state);
    expect(first.end.enemies[0]!.vulnerable).toEqual({ percent: 45, remaining: 3 });
    expect(volley(kit, ['standard'], first.end).end.enemies[0]!.vulnerable).toEqual({ percent: 45, remaining: 3 });
    const legacy = [...resolveLabVolley(state, ['vulnerability'], kit, 'current', { legacyVulnerability: true })];
    expect(legacy.at(-1)!.state.enemies[0]!.vulnerable).toMatchObject({ percent: 45, remaining: 1 });
  });
  it('전술 손전등과 취약탄의 65%가 3턴 동안 유지되며 상처와 폭발에 한 번씩 적용된다', () => {
    const kit = gear('tacticalFlashlight');
    const state = start(kit);
    const first = volley(kit, ['vulnerability'], state);
    expect(first.frames[0]!.state.enemies[0]!.vulnerable).toEqual({ percent: 65, remaining: 3 });
    const target = first.end.enemies[0]!;
    expect(target.vulnerable).toEqual({ percent: 65, remaining: 2 });
    target.wound = 4;
    target.explosionStack = 8;
    const second = volley(kit, ['standard'], first.end);
    expect(second.shots[0]!.hits[0]).toMatchObject({ modifiedDamage: 10, woundDamage: 7 });
    expect(second.shots[0]!.explosion!.hits[0]!.hit).toMatchObject({ modifiedDamage: 13, woundDamage: 0 });
    expect(second.end.enemies[0]!.vulnerable).toEqual({ percent: 65, remaining: 1 });
    expect(volley(kit, ['standard'], second.end).end.enemies[0]!.vulnerable).toBeNull();
  });
  it('동시 사망 두 건과 취약탄은 생존자에게만 31% 4턴을 부여하며 반복 미리보기로 늘지 않는다', () => {
    const kit = gear('highIntensityFlashlight', 1);
    const state = start(kit);
    const first = state.enemies[0]!;
    first.hp = 1;
    first.explosionStack = 20;
    state.enemies.push({ ...first, id: 'b', order: 2, hp: 1, position: { x: 1, z: 8 } },
      { ...first, id: 'c', order: 3, hp: 400, explosionStack: 0, position: { x: 5, z: 8 } });
    const preview = () => volley(kit, ['standard', 'vulnerability'], state);
    const result = preview();
    expect(preview()).toEqual(result);
    expect(state.stats.activations).toEqual({});
    expect(result.end.stats.activations.highIntensityFlashlight).toBe(2);
    expect(result.frames[1]!.state.enemies.map(e => e.vulnerable?.percent)).toEqual([undefined, undefined, 31]);
    expect(result.shots[1]!.vulnerabilityTurns).toBe(4);
    expect(result.end.enemies[2]!.vulnerable).toEqual({ percent: 31, remaining: 3 });
  });
  it('5mW +5의 재부여 횟수는 표적마다 독립적으로 만료되며 원래 배율을 바꾸지 않는다', () => {
    const kit = gear('highPowerLaserSight');
    const result = volley(kit, ['vulnerability', 'vulnerability', 'copy']);
    expect(result.shots.map(s => s.appliedVulnerability)).toEqual([25, 50, 75]);
    expect(result.end.enemies[0]!.vulnerable).toMatchObject({ percent: 75, streak: 2, remaining: 5 });
    let expired = result.end;
    for (let i = 0; i < 5; i++) expired = volley(kit, ['standard'], expired).end;
    expect(expired.enemies[0]!.vulnerable).toBeNull();
    expect(volley(kit, ['vulnerability'], expired).shots[0]!.appliedVulnerability).toBe(25);
    const effects = new AttachmentEffects(kit);
    const layered = effects.vulnerability({ percent: 65, remaining: 1 }, 2);
    expect(layered.percent).toBe(90);
    expect(tickVulnerability({ ...expired.enemies[0]!, vulnerable: layered }).vulnerable).toMatchObject({ percent: 90, remaining: 2 });
    expect(effects.vulnerability(null, 2).percent).toBe(25);
    expect(volley(gear('laserSight'), ['vulnerability', 'copy']).shots.map(s => s.appliedVulnerability)).toEqual([60, 60]);
  });
});
