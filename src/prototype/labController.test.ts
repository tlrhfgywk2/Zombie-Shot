import { legacyLab } from './fixtures/legacyLab';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CombatController } from './CombatController';
import { resolveLabVolley } from './labEncounter';
import { BUILDS, SCENARIOS, STAGES, type LabSetup } from './labPresets';
import { labTestSetup } from './labTestSetup';
import type { Round } from './rules';

function recommended(id: string): LabSetup {
  const preset = SCENARIOS.find(s => s.id === id)!;
  return structuredClone({ version: 1, stage: STAGES.find(s => s.id === preset.stageId)!,
    build: BUILDS.find(b => b.id === preset.buildId)! });
}

describe('실험실의 실제 발사와 새 시험', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); });

  it.each(['extendedMagazine', 'lightweightMagazine', undefined] as const)('탈출 조우는 %s의 정원만 비워 두고 수동으로 예약한 탄만 발사한다', attachment => {
    const setup = labTestSetup({ magazine: [], ownedAmmo: { follow_up: 1, split_round: 2 },
      attachments: attachment ? { magazine: attachment } : {} });
    const c = new CombatController(setup, () => {}, 5);
    const capacity = attachment === 'extendedMagazine' ? 5 : attachment === 'lightweightMagazine' ? 3 : 4;
    expect(c.slots).toEqual(Array(capacity).fill(null));
    expect(c.canFire).toBe(false);
    expect(c.fire()).toBe(false);
    expect(c.state.turns).toBe(0);
    expect(c.state.remainingAmmo).toEqual(setup.build.ownedAmmo);
    c.edit(0, 'follow_up'); c.edit(2, 'split_round'); c.swap(0, 2);
    expect(c.fire()).toBe(true);
    vi.runAllTimers();
    expect(c.shots.map(s => s.round)).toEqual(['split_round', 'follow_up']);
    expect(c.slots[0]).toBe('split_round');
    expect(c.slots[2]).toBeNull();
    expect(c.state.remainingAmmo.split_round).toBe(1);
    expect(c.reset()).toBe(true);
    expect(c.state.remainingAmmo).toEqual(setup.build.ownedAmmo);
    expect(c.slots).toEqual(Array(capacity).fill(null));
    expect(() => new CombatController(setup, () => {})).toThrow();
  });

  it.each(['T02', 'T08', 'T11'])('%s 미리보기·자동 판정·컨트롤러가 같은 사건과 표적을 사용한다', id => {
    const setup = recommended(id);
    const c = new CombatController(setup, () => {});
    const before = structuredClone(c.state);
    const expected = [...resolveLabVolley(c.state, setup.build.magazine, c.loadout)];
    const preview = c.preview();
    expect(preview).toEqual(expected);
    preview[0]!.state.enemies[0]!.hp = 0;
    preview[0]!.state.remainingAmmo = {};
    expect(c.state).toEqual(before);
    expect(c.preview()).toEqual(expected);
    expect(c.fire()).toBe(true);
    expect(c.selectTarget(setup.stage.enemies.at(-1)!.id)).toBe(false);
    vi.runAllTimers();
    expect(c.frames).toEqual(expected);
    expect(c.state).toEqual(expected.at(-1)!.state);
    expect(c.snapshot).toEqual(setup);
    expect(c.history[0]?.fired.map(s => s.targetId)).toEqual(expected.flatMap(f => f.kind === 'shot' ? [f.targetId] : []));
  });

  it('숨긴 탄은 예약에서 풀리고 펼칠 때 재검증하며, 장비 변경은 열과 재고를 유지한다', () => {
    const initial: Round[] = ['standard', 'standard', 'standard', 'standard', 'wounding_round'];
    const c = new CombatController(labTestSetup({ magazine: initial, ownedAmmo: { wounding_round: 1 },
      attachments: { magazine: 'extendedMagazine' } }), () => {});
    c.equip('magazine', 'lightweightMagazine');
    expect(c.edit(0, 'wounding_round')).toBe(true);
    expect(c.edit(1, 'wounding_round')).toBe(false);
    c.equip('magazine', 'extendedMagazine');
    expect(c.slots).toEqual(['wounding_round', 'standard', 'standard', 'standard', null]);
    expect(c.canFire).toBe(true);
    c.edit(4, 'standard');
    expect(c.fire()).toBe(true);
    vi.runAllTimers();
    const heat = c.state.weaponHeat;
    expect(heat).toBeGreaterThan(0);
    expect(c.slots[0]).toBeNull();
    expect(c.loadRecipe(initial)).toBe(false);
    c.equip('barrel', 'extendedBarrel');
    expect(c.state.remainingAmmo.wounding_round).toBe(0);
    expect(c.state.weaponHeat).toBe(heat);
    const build = c.currentBuild()!;
    expect(build).toMatchObject({ ownedAmmo: { wounding_round: 1 }, attachments: { barrel: 'extendedBarrel' } });
    expect(build.magazine).toEqual(['wounding_round', 'standard', 'standard', 'standard', 'standard']);

    const nextStage = recommended('T12').stage;
    expect(c.reset({ version: 1, stage: nextStage, build })).toBe(true);
    expect(c.state.remainingAmmo).toEqual({ wounding_round: 1 });
    expect(c.state.weaponHeat).toBe(0);
    expect(c.state.enemies.map(e => e.maxHp)).toEqual(nextStage.enemies.map(e => e.hp));
    expect(c.slots).toEqual(build.magazine);
  });

  it('소환 애니메이션 도중 다른 시나리오를 시작한 뒤 오래된 콜백을 실행해도 새 시험을 보존한다', () => {
    const timers = vi.spyOn(globalThis, 'setTimeout');
    const c = new CombatController(legacyLab('T08'), () => {});
    c.fire();
    vi.advanceTimersByTime(1500);
    expect(c.state.phase).toBe('approach');
    expect(c.state.stats.summons).toBe(1);
    const stale = timers.mock.calls.at(-1)![0] as () => void;
    const next = recommended('T02');
    next.targetId = next.stage.enemies[1]!.id;
    expect(c.reset(next)).toBe(true);
    const before = structuredClone(c.state);
    stale();
    vi.runAllTimers();
    expect(c.state).toEqual(before);
    expect(c.frames).toEqual([]);
    expect(c.history).toEqual([]);
    expect(c.state.targetId).toBe(next.targetId);
    expect(c.state.remainingAmmo).toEqual(next.build.ownedAmmo);
    expect(c.slots).toEqual(next.build.magazine);
  });

  it('실행 중 변경한 표적·장비와 전투 결과에 관계없이 재시도는 독립된 시작 상태를 복원한다', () => {
    const setup = recommended('T02');
    const c = new CombatController(setup, () => {});
    const before = structuredClone(c.state);
    const first = c.preview();
    const clone = c.snapshot;
    clone.stage.enemies[0]!.hp = 1;
    c.selectTarget(setup.stage.enemies[2]!.id);
    c.equip('grip', 'rubberGrip');
    c.fire();
    vi.runAllTimers();
    expect(c.reset()).toBe(true);
    expect(c.state).toEqual(before);
    expect(c.loadout).toEqual(setup.build.attachments);
    expect(c.slots).toEqual(setup.build.magazine);
    expect(c.preview()).toEqual(first);
  });
});
