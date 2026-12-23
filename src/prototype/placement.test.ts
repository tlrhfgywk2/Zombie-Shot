import { afterEach, describe, expect, it, vi } from 'vitest';
import { type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { currentRounds, roundsForEra } from '../run/ammoGeneration';
import { CombatController } from './CombatController';
import { type LabFrame, resolveLabVolley, startLabEncounter } from './labEncounter';
import { resolveVolley, startEncounter } from './rules';
import { labTestSetup } from './labTestSetup';
import { duplicateCells, placementBonuses, placementMatches } from './placement';
import { DEFERRED_ROUNDS, isRound, type Round } from './ammoCatalog';

const stock = Object.fromEntries(currentRounds.map(id => [id, 4]));
const stage = () => labTestSetup({ hp: 500, distance: 8 }).stage;
const setup = (attachments: LoadoutSnapshot) => labTestSetup({ hp: 500, distance: 8, ownedAmmo: stock, attachments });
const start = (gear: LoadoutSnapshot = {}, field = stage(), id?: string) =>
  startLabEncounter(field, stock, id, 5, [], 'current', gear);
const shots = (frames: LabFrame[]) => frames.flatMap(f => f.kind === 'shot' ? [f.shot] : []);
const volley = (rounds: Round[], gear: LoadoutSnapshot, state = start(gear)) => [...resolveLabVolley(state, rounds, gear)];
const bonuses = (frames: LabFrame[], grip: AttachmentId, cells = [0, 1, 2, 3, 4]) => [...placementBonuses(frames, cells, grip)];
const bases = (frames: LabFrame[]) => shots(frames).map(s => s.directBases.map(h => h.adjusted));

afterEach(() => vi.useRealTimers());

describe('장전 순번과 실제 발사 이력', () => {
  it.each([
    ['texturedGrip', ['standard', 'standard', 'standard'], [[1, 2], [2, 2]]],
    ['texturedGrip', ['standard', 'lead_round', 'standard'], []],
    ['texturedGrip', ['reinforced', 'copy', 'copy'], [[2, 2]]],
    ['secondRoundGrip', ['standard', 'split_round'], [[1, 5]]],
    ['lastRoundGrip', ['standard', 'split_round'], [[1, 4]]],
    ['lastRoundGrip', ['standard', 'split_round', 'lead_round'], []],
    ['lightweightGrip', ['lead_round', 'split_round', 'standard', 'finisher'], [[2, 3]]],
    ['heavyGrip', ['lead_round', 'split_round', 'standard', 'finisher'], [[1, 3], [3, 3]]],
    ['tacticalGrip', ['lead_round', 'split_round', 'standard', 'finisher'], [[1, 5]]],
    ['tacticalGrip', ['standard', 'lead_round', 'split_round'], [[2, 5]]],
    ['tacticalGrip', ['lead_round', 'lead_round', 'split_round'], [[2, 5]]],
    ['customGrip', ['lead_round', 'standard', 'split_round', 'reinforced'], [[1, 4], [2, 4], [3, 4]]],
    ['customGrip', ['lead_round', 'lead_round', 'standard'], []],
    ['customGrip', ['standard'], [[0, 4]]],
    ['customGrip', ['copy', 'vulnerability', 'standard'], [[2, 4]]],
  ] as const)('%s · %j', (grip, rounds, expected) => {
    const frames = volley([...rounds], { grip });
    expect(bonuses(frames, grip)).toEqual(expected);
    for (const shot of shots(frames)) {
      expect(shot.activations.filter(a => a.id === grip).map(a => a.hit))
        .toEqual(expected.some(([i]) => i === shot.index) ? [0] : []);
    }
  });

  it('비어 있는 두 번째 칸에서 미리 본 보너스 이동이 확정 및 취소와 일치한다', () => {
    vi.useFakeTimers();
    const grip = 'secondRoundGrip';
    const game = new CombatController(setup({ grip }), () => {});
    game.clearMagazine();
    game.edit(0, 'standard');
    game.edit(2, 'split_round');
    const before = structuredClone(game.state);
    const preview = game.preview();
    expect(bonuses(preview, grip, [0, 2])).toEqual([[2, 5]]);
    expect(bases(preview)).toEqual([[6], [8, 3, 3]]);
    expect(shots(preview)[1]!.hits.map(h => h.damage)).toEqual([9, 3, 3]);
    const candidate = game.previewEdit(1, 'reinforced')!;
    expect(bonuses(candidate.frames, grip)).toEqual([[1, 5]]);
    expect(game.preview()).toEqual(preview);
    expect(game.state).toEqual(before);
    game.edit(1, 'reinforced');
    expect(game.preview()).toEqual(candidate.frames);
    game.edit(1, null);
    expect(game.preview()).toEqual(preview);
    game.fire();
    vi.runAllTimers();
    expect(game.committedCells).toEqual([0, 2]);
    expect(game.frames).toEqual(preview);
    expect(placementMatches('second', 1, 3)).toBe(true);
    expect(placementMatches('distinct', 1, 3)).toBe(false);
    expect(placementMatches('consecutive', 1, 3, 'standard')).toBe(false);
  });

  it('중복 전체와 원복, 마지막 칸 추가, 미발사와 부족한 예약을 구분한다', () => {
    const game = new CombatController(setup({ grip: 'customGrip' }), () => {});
    game.loadRecipe(['lead_round', 'standard', 'split_round', 'reinforced']);
    const unique = game.preview();
    const duplicate = game.previewEdit(3, 'standard')!;
    expect(duplicateCells(duplicate.slots)).toEqual([1, 3]);
    expect(bonuses(duplicate.frames, 'customGrip')).toEqual([]);
    game.edit(3, 'standard');
    game.edit(3, 'reinforced');
    expect(game.preview()).toEqual(unique);
    game.equip('grip', 'lastRoundGrip');
    game.equip('magazine', 'extendedMagazine');
    expect(bonuses(game.preview(), 'lastRoundGrip')).toEqual([[3, 4]]);
    expect(bonuses(game.previewEdit(4, 'standard')!.frames, 'lastRoundGrip')).toEqual([[4, 4]]);
    game.equip('magazine', 'lightweightMagazine');
    expect(bonuses(game.preview(), 'lastRoundGrip')).toEqual([[2, 4]]);
    game.state.remainingAmmo.reinforced = 0;
    expect(game.previewEdit(1, 'reinforced')).toBeUndefined();
    game.state.enemies[0]!.hp = 1;
    game.loadRecipe(['standard', 'standard']);
    expect(bonuses(game.preview(), 'lastRoundGrip')).toEqual([]);
    game.loadRecipe(['standard', 'split_round', 'split_round']);
    game.equip('grip', 'customGrip');
    expect(bonuses(game.preview(), 'customGrip')).toEqual([]);
  });

  it('표적 전환은 연사를 유지하고 다음 탄창은 새로 시작한다', () => {
    const field = stage();
    field.enemies.push({ ...field.enemies[0]!, id: 'b', order: 2, position: { x: 2, z: 8 } });
    field.enemies[0]!.hp = 1;
    const gear = { grip: 'texturedGrip' } as const;
    const frames = volley(['standard', 'standard'], gear, start(gear, field));
    expect(bases(frames)).toEqual([[6], [8]]);
    expect(bases(volley(['standard'], gear, frames.at(-1)!.state))).toEqual([[6]]);
  });

  it('첫 타격만 강화하고 세 번째 공격탄이 고유 열 0이어도 추가 열은 5다', () => {
    const frames = volley(['lead_round', 'split_round', 'standard', 'finisher'], { grip: 'tacticalGrip' });
    expect(bases(frames)).toEqual([[14, 3, 3], [12], [24]]);
    const hot = volley(['overheat_round', 'split_round', 'preserve_round', 'reinforced', 'copy'],
      { muzzle: 'muzzleBrake', magazine: 'extendedMagazine' });
    expect(shots(hot).map(s => s.heatAfter)).toEqual([30, 36, 41]);
    expect(bases(hot)).toEqual([[3, 3, 3], [26], [16]]);
    expect(hot.at(-1)!.state.remainingAmmo).toMatchObject({ reinforced: 4, copy: 3 });
    for (const id of DEFERRED_ROUNDS) expect(isRound(id)).toBe(false);
  });
});

describe('전술 레일의 부여·갱신·감쇠 순서', () => {
  it.each([
    ['laserSight', 35, 2], ['highPowerLaserSight', 25, 2],
    ['tacticalFlashlight', 25, 1], ['highIntensityFlashlight', 25, 2], ['focusedFlashlight', 25, 1],
  ] as const)('%s · 취약 %i%% %i턴 및 경량 탄창', (rail, percent, turns) => {
    for (const magazine of [undefined, 'lightweightMagazine'] as const) {
      const gear = { rail, magazine };
      const state = start(gear);
      const opening = turns === 1;
      expect(!!state.enemies[0]!.vulnerable).toBe(opening);
      const applied = opening ? state : volley(['vulnerability'], gear, state)[0]!.state;
      expect(applied.enemies[0]!.vulnerable).toEqual({ percent, remaining: turns });
    }
  });

  it('단일 표적 진단도 개전과 턴 전환 때 같은 취약 규칙을 사용한다', () => {
    const original = startEncounter({ maxHp: 100, distance: 5, approach: 1, adjacentHp: 60 });
    const all = [...resolveVolley(original, ['standard'], { rail: 'tacticalFlashlight' })];
    expect(original.adjacentTarget?.vulnerable).toBeNull();
    expect(all[0]?.state).toMatchObject({ hp: 92, adjacentTarget: { vulnerable: { remaining: 1 } } });
    expect(all.at(-1)?.state).toMatchObject({ vulnerable: null, adjacentTarget: { vulnerable: null } });
    const focused = [...resolveVolley(original, ['standard'], { rail: 'focusedFlashlight' })];
    expect(focused.at(-1)?.state).toMatchObject({ vulnerable: { remaining: 1 }, adjacentTarget: { vulnerable: null } });
  });

  it('취약 누적과 이전 판본의 개별 만료·자외선 손전등 상처 보존을 구분한다', () => {
    const state = start();
    state.enemies[0]!.vulnerable = { percent: 45, remaining: 1 };
    const result = volley(['vulnerability'], { magazine: 'lightweightMagazine' }, state);
    expect(result[0]!.state.enemies[0]!.vulnerable).toEqual({ percent: 45, remaining: 3 });
    expect(result.at(-1)!.state.enemies[0]!.vulnerable).toEqual({ percent: 45, remaining: 2 });
    const previous = [...resolveLabVolley(state, ['vulnerability'], {}, 'current', { legacyVulnerability: true })];
    expect(previous.at(-1)!.state.enemies[0]!.vulnerable).toEqual({ percent: 25, remaining: 1 });
    const target = state.enemies[0]!;
    target.wound = 5;
    target.explosionStack = 10;
    const frames = [...resolveLabVolley(state, ['pain'], { rail: 'uvFlashlight' }, 'v13')];
    expect(shots(frames)[0]!.hits[0]).toMatchObject({ modifiedDamage: 19, woundDamage: 10 });
    expect(shots(frames)[0]!.explosion!.hits[0]!.hit).toMatchObject({ modifiedDamage: 19, woundDamage: 10 });
    expect(frames[0]!.state.enemies[0]!.vulnerable).toEqual(target.vulnerable);
    expect(frames.at(-1)!.state.enemies[0]).toMatchObject({ wound: 5, vulnerable: null });
  });

  it('집광은 동률에서 기존 순번을 따르고 선택 표적을 유지하며 사망 뒤 생존자에게 옮겨 간다', () => {
    const field = stage();
    const first = field.enemies[0]!;
    field.enemies = [{ ...first, order: 2, id: 'b', position: { x: 1, z: 8 } },
      { ...first, hp: 1, position: { x: -1, z: 8 } }];
    const gear = { rail: 'focusedFlashlight' } as const;
    const state = start(gear, field, 'b');
    expect(state.targetId).toBe('b');
    expect(state.enemies.map(e => e.vulnerable?.remaining)).toEqual([1, undefined]);
    state.targetId = first.id;
    const next = volley(['standard'], gear, state).at(-1)!.state;
    expect(next.enemies[1]!.vulnerable).toEqual({ percent: 25, remaining: 1 });
    expect(start({ rail: 'tacticalFlashlight' }, field).enemies.every(e => !!e.vulnerable)).toBe(true);
  });

  it('적외선은 인접 대상마다 증폭 후 한 번만 더하고 사망·범위 밖·부여량 0은 제외한다', () => {
    const field = stage();
    field.enemies = [0, 2, -2, 4].map((x, i) => ({ ...field.enemies[0]!, order: i + 1, id: String(i),
      position: { x, z: 8 }, initialVulnerability: i === 2 ? 0 : 25 }));
    const volley = (rounds: Round[], gear: LoadoutSnapshot, state: ReturnType<typeof start>) => [...resolveLabVolley(state, rounds, gear, 'v13')];
    const gear = { rail: 'irFlashlight' } as const;
    const state = startLabEncounter(field, Object.fromEntries(roundsForEra('v13').map(r => [r, 4])), undefined, 5, [], 'v13', gear);
    const spread = () => volley(['amplify_round', 'dispersal'], gear, state)[1]!.state;
    expect(spread().enemies.map(e => e.explosionStack)).toEqual([8, 12, 10, 0]);
    expect(volley(['residual'], gear, state)[0]!.state.enemies[0]!.explosionStack).toBe(0);
    expect(shots(volley(['transmute_round'], gear, state))[0]!.convertedStack).toBe(0);
    state.enemies[0]!.wound = 4;
    expect(shots(volley(['amplify_round', 'transmute_round'], gear, state))[0]!.convertedStack).toBe(26);
    state.enemies[0]!.explosionStack = 5;
    state.enemies[1]!.hp = 1;
    expect(spread().enemies[1]!.explosionStack).toBe(0);
    state.enemies[0]!.hp = 1;
    expect(shots(volley(['transmute_round'], gear, state))[0]!.convertedStack).toBe(0);
  });

  it('이전 작전에서 장비 전환과 반복 예측으로 개전 효과가 누적되지 않는다', () => {
    vi.useFakeTimers();
    const game = new CombatController(labTestSetup({ hp: 500, distance: 8, ownedAmmo: Object.fromEntries(roundsForEra('v13').map(r => [r, 4])), attachments: { rail: 'highIntensityFlashlight' } }), () => {}, undefined, [], 'v13');
    game.equip('magazine', 'lightweightMagazine');
    game.equip('rail', 'tacticalFlashlight');
    game.equip('rail', 'highIntensityFlashlight');
    game.selectTarget('e1');
    const before = structuredClone(game.state);
    expect(before.enemies[0]!.vulnerable?.remaining).toBe(3);
    const preview = game.preview();
    expect(game.preview()).toEqual(preview);
    expect(game.state).toEqual(before);
    game.fire();
    vi.runAllTimers();
    expect(game.frames).toEqual(preview);
    game.equip('rail', 'tacticalFlashlight');
    game.equip('rail', 'highIntensityFlashlight');
    expect(game.state.enemies[0]!.vulnerable?.remaining).toBe(2);
    expect(game.state.stats.activations.highIntensityFlashlight).toBe(1);
  });
});
