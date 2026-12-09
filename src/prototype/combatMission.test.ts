import { afterEach, describe, expect, it, vi } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { CombatController } from './CombatController';
import { activeNeutral, missionResult, rescueVitals, type MissionDefinition, type MissionFailureMode } from './combatMission';
import { DEFAULT_ARENA, type EnemySetup } from './labArena';
import { resolveLabVolley, selectStartingTarget, setMissionParticipation, startLabEncounter, type LabEncounter } from './labEncounter';
import type { LabSetup, StagePreset } from './labPresets';
import { type Round } from './rules';

const base = { id: 'encounter-2/objective', bonusCredits: 1 };
const rescue = (web = 16, survivorHp = 18): MissionDefinition => ({ ...base, kind: 'rescue', web, survivorHp });
const cache = (threshold: number): MissionDefinition => ({ ...base, kind: 'cache', threshold });
const device: MissionDefinition = { ...base, kind: 'device', minHeat: 10, maxHeat: 32 };
const specimen: MissionDefinition = { ...base, kind: 'specimen', markedId: 'e2' };
function enemy(order: number, hp = 100, extra: Partial<EnemySetup> = {}): EnemySetup {
  return { id: 'e' + order, order, archetype: 'remnant', hp, position: { x: order - 1, z: 12 }, ...extra };
}
function stage(enemies: EnemySetup[]): StagePreset {
  return { version: 1, id: 'test', name: '임무 판정', purpose: '', seed: 0, arena: { ...DEFAULT_ARENA }, enemies };
}
const stock = { reinforced: 2, echo_round: 2, copy: 2, split_round: 2, dispersal: 2, vulnerability: 1, serrated_round: 1,
  repeat_round: 1, heat_charge_round: 2, fork_round: 1, vent_round: 1, relay_round: 1 };
function active(def: MissionDefinition, enemies = [enemy(1)], mode: MissionFailureMode = 'minor') {
  const state = setMissionParticipation(startLabEncounter(stage(enemies), stock, undefined, 100, def), true);
  state.mission!.failureMode = mode;
  return selectStartingTarget(state, def.id);
}
function volley(state: LabEncounter, rounds: Round[], gear: LoadoutSnapshot = {}) {
  const frames = [...resolveLabVolley(state, rounds, gear)];
  return { frames, end: frames.at(-1)!.state, shots: frames.filter(f => f.kind === 'shot'),
    echoes: frames.filter(f => f.kind === 'echo'), actions: frames.filter(f => f.kind === 'approach') };
}
afterEach(() => vi.useRealTimers());

describe('참여와 판정 경계', () => {
  it('미참여는 입사 전까지 표적이 될 수 없고 일반 전투와 동일한 연쇄·미발사·적 행동을 낸다', () => {
    const formation = stage([enemy(1, 9, { archetype: 'burstSac' }), enemy(2, 20)]);
    const skipped = startLabEncounter(formation, stock, undefined, 100, rescue());
    expect(selectStartingTarget(skipped, base.id)).toBe(skipped);
    const ordinary = volley(startLabEncounter(formation, stock, undefined, 100), ['standard', 'reinforced']);
    const actual = volley(skipped, ['standard', 'reinforced']);
    expect(actual.end.mission?.status).toBe('skipped');
    expect(actual.end.mission?.failureHeal).toBeUndefined();
    expect(actual.end.finalStock?.reinforced).toBe(2);
    for (const [i, frame] of actual.frames.entries()) {
      const plain = structuredClone(frame);
      delete plain.state.mission;
      expect(plain).toEqual(ordinary.frames[i]);
    }
  });

  it.each([rescue(), cache(31), device, specimen])('$kind 실제 제어기에서 첫 발사로 잠기고 미리보기는 재고·회복·결과를 바꾸지 않는다', def => {
    vi.useFakeTimers();
    const setup: LabSetup = { version: 1, stage: stage([enemy(1, 80, { initialHp: 60 }), enemy(2)]),
      build: { version: 1, id: 'test', name: '검증', purpose: '', weapon: 'p220', magazine: [], ownedAmmo: stock, attachments: {} } };
    const game = new CombatController(setup, () => {}, 100, def);
    expect(game.participate(true)).toBe(true);
    game.selectTarget(def.id);
    expect(game.participate(false)).toBe(true);
    expect(game.state.targetId).toBe('e1');
    game.participate(true);
    game.selectTarget(def.kind === 'specimen' ? def.markedId : def.id);
    game.loadRecipe(['reinforced']);
    const before = structuredClone(game.state);
    const preview = game.preview();
    expect(game.preview()).toEqual(preview);
    expect(game.state).toEqual(before);
    expect(game.fire()).toBe(true);
    expect(game.participate(false)).toBe(false);
    expect(game.selectTarget('e1')).toBe(false);
    vi.runAllTimers();
    expect(game.frames).toEqual(preview);
    expect(game.participate(false)).toBe(false);
    game.reset();
    expect(game.state.mission).toMatchObject({ status: 'offered' });
    expect(game.state.remainingAmmo).toEqual(stock);
    expect(game.fire()).toBe(false);
    game.loadRecipe(['standard']);
    game.fire();
    vi.runAllTimers();
    expect(game.state.mission?.status).toBe('skipped');
    expect(game.participate(true)).toBe(false);
  });

  it('수락한 임무도 마지막 적을 쓰러뜨린 탄에서 끝난다. 잔탄·사망자에 후속 판정을 만들지 않는다', () => {
    const s = selectStartingTarget(active(rescue(), [enemy(1, 1)]), 'e1');
    const r = volley(s, ['standard', 'reinforced']);
    expect(r.shots.map(f => f.targetId)).toEqual(['e1']);
    expect(r.end.phase).toBe('victory');
    expect(r.end.finalStock?.reinforced).toBe(2);
    expect(missionResult(r.end.mission)).toEqual({ id: base.id, status: 'failed' });
    expect(r.end.mission?.failureHeal).toBeUndefined();
    expect(r.actions).toHaveLength(0);
  });

  it('중립물은 소환 정원도 행동 순서도 차지하지 않는다', () => {
    const enemies = [enemy(1, 100, { archetype: 'broodmother' }), enemy(2), enemy(3)];
    const s = active(rescue(), enemies);
    const r = volley(s, ['standard']);
    expect(r.end.enemies.filter(e => e.hp > 0)).toHaveLength(4);
    expect(r.end.stats).toMatchObject({ summons: 1, kills: 0 });
    expect(r.actions.map(f => f.actorId)).toEqual(['e1', 'e2', 'e3']);
    expect(r.end.targetId).toBe(base.id);
  });
});

describe('생존자 구조와 보급함', () => {
  it('한 발씩 여러 턴에 거미줄을 끊고 마지막 직접 타격의 초과분만 생존자에게 전달한다', () => {
    const first = volley(active(rescue()), ['standard']);
    expect(rescueVitals(first.end.mission!)).toEqual({ web: 7, survivor: 18 });
    expect(first.end.mission?.status).toBe('active');
    expect(first.actions).toHaveLength(1);
    const last = volley(first.end, ['reinforced']);
    expect(last.shots[0]!.shot.damage).toBe(21);
    expect(rescueVitals(last.shots[0]!.state.mission!)).toEqual({ web: 0, survivor: 4 });
    expect(last.shots[0]!.state.mission?.status).toBe('active');
    expect(last.end.mission?.status).toBe('succeeded');
    expect(last.end.targetId).toBe('e1');
    expect(selectStartingTarget(last.end, base.id)).toBe(last.end);
  });

  it('거미줄이 끊어져도 같은 탄창의 후속탄을 맞고, 사망을 일으킨 다단탄의 잔여 타격은 다른 적으로 가지 않는다', () => {
    const r = volley(active(rescue(16, 6)), ['reinforced', 'split_round', 'standard']);
    expect(r.shots.map(f => f.targetId)).toEqual([base.id, base.id, 'e1']);
    expect(rescueVitals(r.shots[0]!.state.mission!).survivor).toBe(2);
    expect(r.shots[1]!.shot.hits).toHaveLength(1);
    expect(r.shots[1]!.state.enemies[0]!.hp).toBe(100);
    expect(r.end.mission?.status).toBe('failed');
    expect(r.end.stats.kills).toBe(0);
  });

  it('복제한 반향 두 발이 차례로 같은 생존자를 타격한 뒤 판정한다', () => {
    const r = volley(active(rescue(10, 9)), ['echo_round', 'copy']);
    expect(r.shots.at(-1)?.state.mission?.status).toBe('active');
    expect(r.echoes.map(f => [f.targetId, f.state.mission?.status])).toEqual([[base.id, 'active'], [base.id, 'failed']]);
    expect(r.end.enemies[0]!.hp).toBe(100);
    const survives = volley(active(rescue(10, 11)), ['echo_round', 'copy']);
    expect(survives.echoes.at(-1)?.state.mission?.status).toBe('active');
    expect(rescueVitals(survives.end.mission!).survivor).toBe(1);
    expect(survives.end.mission?.status).toBe('succeeded');
  });

  it('반복·열·총열 보너스를 받되 감염체 첫 명중 보너스와 상태 부여는 받지 않는다', () => {
    const plain = volley(active(cache(200)), ['repeat_round', 'split_round'], { optic: 'reflexSight' });
    expect(plain.shots[0]!.shot.hits.map(h => h.damage)).toEqual([3, 3, 3, 3]);
    const hot = active(cache(200));
    hot.weaponHeat = 50;
    const withBarrel = volley(hot, ['repeat_round', 'split_round'], { barrel: 'matchBarrel' });
    expect(withBarrel.shots[0]!.shot.damage).toBeGreaterThan(18);
    const blocked = volley(active(cache(200)), ['vulnerability', 'serrated_round', 'dispersal', 'standard']);
    expect(blocked.end.mission?.neutral).toMatchObject({ wound: 0, vulnerable: null, explosionStack: 0 });
    expect(blocked.shots[3]!.shot.explosion).toBeNull();
    expect(blocked.end.enemies[0]!.hp).toBe(100);
  });

  it('준비 사격은 보급함 시도를 열지 않고, 반향이 턴 끝에 내구도를 채운다', () => {
    const before = active(cache(10));
    const prep = volley(selectStartingTarget(before, 'e1'), ['heat_charge_round']);
    expect(prep.end.mission?.status).toBe('active');
    const r = volley(selectStartingTarget(prep.end, base.id), ['echo_round']);
    expect(r.shots[0]!.state.mission?.status).toBe('active');
    expect(r.echoes[0]!.state.mission?.status).toBe('succeeded');
    expect(r.actions).toHaveLength(1);
    expect(r.end.stats.kills).toBe(0);
  });

  it('개봉 후 예약 반향을 폐기하고 다음 카트리지만 적에게 전환한다', () => {
    const r = volley(active(cache(8)), ['echo_round', 'split_round', 'relay_round']);
    expect(r.shots.map(f => f.targetId)).toEqual([base.id, base.id, 'e1']);
    expect(r.shots[1]!.shot.hits).toHaveLength(1);
    expect(r.shots[2]!.shot.bonus).toBe(2);
    expect(r.echoes).toHaveLength(0);
    expect(r.end.mission?.status).toBe('succeeded');
  });

  it.each([['minor', 99, 100], ['minor', 85, 87], ['none', 85, 85]] as const)('%s 실패는 살아 있는 첫 부상 감염체만 한 번 회복한다 (%i → %i)', (mode, hp, healed) => {
    const s = active(cache(31), [enemy(3, 100, { initialHp: 60 }), enemy(2, 100, { initialHp: hp }), enemy(1)], mode);
    const r = volley(s, ['standard']);
    expect(r.frames.find(f => f.kind === 'turn')!.state.enemies.map(e => e.hp)).toEqual([100, healed, 60]);
    expect(r.end.mission?.status).toBe('failed');
    expect(activeNeutral(r.end.mission)).toBeUndefined();
    expect(selectStartingTarget(r.end, base.id)).toBe(r.end);
    const next = volley(r.end, ['reinforced']);
    expect(next.end.enemies[1]!.hp).toBe(healed);
    expect(next.end.mission?.failureHeal?.amount ?? 0).toBe(healed - hp);
  });

  it('보급함 조준 후 지원탄만 발사해도 시도는 그 턴에 끝난다', () => {
    const r = volley(active(cache(30)), ['heat_charge_round']);
    expect(r.end.mission?.status).toBe('failed');
    expect(r.end.mission?.neutral?.hp).toBe(30);
  });
});

describe('표본의 인과 묶음과 장치의 접촉 열', () => {
  it('먼저 다친 표본도 별개 탄으로 마지막에 잡으면 같은 승리 결과에 성공한다', () => {
    const s = selectStartingTarget(active(specimen, [enemy(1, 9), enemy(2, 16)]), 'e2');
    const prep = volley(s, ['standard']);
    expect(prep.end.mission?.status).toBe('active');
    const last = volley(selectStartingTarget(prep.end, 'e1'), ['standard', 'standard', 'reinforced']);
    expect(last.shots.map(f => f.targetId)).toEqual(['e1', 'e2']);
    expect(last.end.phase).toBe('victory');
    expect(missionResult(last.end.mission)?.status).toBe('succeeded');
  });

  it.each([true, false])('분기 직접 피해 또는 파열 사망 연쇄로 동시 처치하면 명단 순서와 무관하게 실패한다 · %s', reverse => {
    for (const burst of [true, false]) {
      const pair = [enemy(1, 6, { archetype: burst ? 'burstSac' : 'remnant' }), enemy(2, 5, { order: reverse ? 0 : 2 })];
      const s = selectStartingTarget(active(specimen, reverse ? pair.reverse() : pair), 'e1');
      const r = volley(s, [burst ? 'standard' : 'fork_round']);
      expect(r.end.phase).toBe('victory');
      expect(r.end.mission?.status).toBe('failed');
      expect(r.end.mission?.failureHeal).toBeUndefined();
    }
  });

  it('반향은 별도 묶음이므로 같은 탄창에서 이웃을 처치한 뒤 표본을 마무리할 수 있다', () => {
    const s = selectStartingTarget(active(specimen, [enemy(1, 6), enemy(2, 16)]), 'e2');
    const r = volley(s, ['echo_round', 'fork_round']);
    expect(r.shots.at(-1)?.state.mission?.status).toBe('active');
    expect(r.echoes[0]?.state.mission?.status).toBe('succeeded');
    expect(r.end.phase).toBe('victory');
  });

  it.each([
    [7, ['standard'], { muzzle: 'linearCompensator' }, 10, 'succeeded'],
    [32, ['standard'], {}, 32, 'succeeded'],
    [9, ['standard'], {}, 9, 'failed'],
    [33, ['standard'], {}, 33, 'failed'],
    [34, ['heat_charge_round', 'standard'], {}, 17, 'succeeded'],
    [30, ['vent_round'], {}, 10, 'succeeded'],
    [29, ['vent_round'], {}, 9, 'failed'],
  ] satisfies [number, Round[], LoadoutSnapshot, number, string][])('초기 열 %i에서 %j의 실제 접촉 열을 판정한다', (heat, rounds, gear, contact, status) => {
    const s = active(device);
    s.weaponHeat = heat;
    const r = volley(s, [...rounds, 'split_round'], gear);
    expect(r.shots[0]!.shot.heatBefore).toBe(contact);
    expect(r.shots[0]!.state.mission).toMatchObject({ status, contactHeat: contact });
    expect(r.shots.at(-1)?.targetId).toBe('e1');
  });

  it('범위 안에서 적을 맞히거나 장치에 비피해 탄만 쓰는 동안은 판정하지 않는다', () => {
    const s = active(device);
    const prep = volley(selectStartingTarget(s, 'e1'), ['standard', 'standard']);
    expect(prep.end.mission?.status).toBe('active');
    const support = volley(selectStartingTarget(prep.end, base.id), ['heat_charge_round', 'vulnerability', 'copy']);
    expect(support.end.mission?.status).toBe('active');
    expect(support.end.mission?.contactHeat).toBeUndefined();
  });
});
