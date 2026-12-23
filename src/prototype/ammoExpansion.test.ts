import { describe, expect, it, vi } from 'vitest';
import { ammo as currentAmmo, v11Ammo as ammo, isKnownRound as isRound, isSupport, v11Supports as supports, type Round } from './ammoCatalog';
import { startLabEncounter, resolveLabVolley, type LabEncounter } from './labEncounter';
import { CombatController } from './CombatController';
import { labTestSetup } from './labTestSetup';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { SupportEffects } from './supportEffects';

const stock = Object.fromEntries(
  Object.keys(ammo)
    .filter((r) => r !== 'standard')
    .map((r) => [r, 4])
);
function encounter(hp = 500, adjacent = false) {
  const stage = labTestSetup({ hp, distance: 8 }).stage;
  if (adjacent)
    for (const [i, x] of [
      [2, -2],
      [3, 2],
    ] as const) {
      stage.enemies.push({ ...stage.enemies[0]!, hp: 500, order: i, id: 'e' + i, position: { x, z: 8 } });
    }
  return startLabEncounter(stage, stock, undefined, undefined, [], 'v11');
}
function fire(rounds: Round[], state = encounter(), gear: LoadoutSnapshot = {}) {
  const frames = [...resolveLabVolley(state, rounds, gear, 'v11')];
  const shots = frames.flatMap((f) => (f.kind === 'shot' ? [f.shot] : []));
  return {
    frames,
    shots,
    last: frames.at(-1)!.state,
    attacks: frames.filter((f) => f.kind === 'shot'),
    support: frames.filter((f) => f.kind === 'support'),
  };
}
const bases = (rounds: Round[], state?: LabEncounter, gear?: LoadoutSnapshot) =>
  fire(rounds, state, gear).shots.map((s) => s.directBases.map((d) => d.adjusted));

describe('v11 탄약 판정과 현행 장전 예약', () => {
  it('지원탄 열 종류는 적 타격과 기폭을 호출하지 않고 유한 재고와 턴을 소비한다', () => {
    expect(Object.keys(ammo)).toHaveLength(40);
    for (const round of Object.keys(supports).filter(isRound)) {
      const state = encounter();
      state.enemies[0]!.explosionStack = 8;
      const { frames, shots, last, support } = fire([round], state);
      expect(support[0]).not.toHaveProperty('targetId');
      expect(support[0]!.state.enemies).toEqual(state.enemies);
      expect(shots).toHaveLength(0);
      expect(frames.map((f) => f.kind)).toEqual(['support', 'turn', 'approach', 'cleanup']);
      expect(last.stats).toMatchObject({ cartridges: 1, hits: 0 });
      expect(last.remainingAmmo[round]).toBe(3);
    }
    expect(isSupport('vulnerability')).toBe(false);
  });
  it('직접 처치·기폭 잔여량과 거리 동률, 사망 반응 뒤 살아 있는 수신자', () => {
    const s = encounter(15, true);
    Object.assign(s.enemies[0]!, { wound: 6, explosionStack: 8 });
    const frame = fire(['bequest_round'], s).attacks[0]!;
    expect(frame.state.enemies.map((e) => [e.hp, e.wound, e.explosionStack])).toEqual([
      [0, 0, 0],
      [492, 6, 4],
      [492, 0, 0],
    ]);
    s.enemies[0]!.archetype = 'burstSac';
    s.enemies[1]!.hp = 30;
    const burst = fire(['bequest_round'], s).attacks[0]!;
    expect(burst.state.enemies[2]).toMatchObject({ wound: 6, explosionStack: 4 });
    expect(burst.events.filter((e) => e.type === 'death')).toHaveLength(2);
    s.enemies[0]!.hp = 19;
    expect(fire(['bequest_round'], s).attacks[0]!.state.enemies[2]!.wound).toBe(6);
    s.enemies[0]!.hp = 60;
    expect(fire(['bequest_round'], s).attacks[0]!.state.enemies[1]!.wound).toBe(3);
    expect(fire(['bequest_round'], encounter(1)).last.phase).toBe('victory');
  });
  it('분기는 첫 타격을 표적마다 기록하고 주 표적만 기폭한다', () => {
    const s = encounter(1, true);
    s.enemies[1]!.explosionStack = 8;
    s.enemies[1]!.vulnerable = { percent: 50, remaining: 1 };
    const { shot, state } = fire(['fork_round'], s, { optic: 'reflexSight' }).attacks[0]!;
    expect(shot.hits.map((h) => [h.lane, h.modifiedDamage])).toEqual([
      [0, 12],
      [1, 18],
    ]);
    expect(state.enemies[1]).toMatchObject({ hp: 482, explosionStack: 8, directHitsThisTurn: 1, shotsThisTurn: 0 });
    expect(shot.heatAfter).toBe(4);
    expect(fire(['fork_round'], encounter()).shots[0]!.hits).toHaveLength(1);
  });
  it('중계 보너스는 직전 공격의 직접 보정값 합계를 사용하고 같은 주 표적에는 붙지 않는다', () => {
    const s = encounter(1, true);
    const { shots, attacks } = fire(['fork_round', 'insulate_round', 'relay_round', 'copy'], s);
    expect(attacks.map((f) => f.targetId)).toEqual(['e1', 'e2', 'e2']);
    expect(shots.map((s) => s.bonus)).toEqual([0, 12, 12]);
    expect(fire(['reinforced', 'relay_round']).shots[1]!.bonus).toBe(0);
    s.weaponHeat = 100;
    expect(fire(['reinforced', 'relay_round'], s).shots[1]!.bonus).toBe(24);
  });
  it('방열·전환은 연속 복제마다 실제 비용을 다시 지불한다', () => {
    const s = encounter();
    s.weaponHeat = 28;
    expect(bases(['vent_round', 'copy', 'copy'], s)).toEqual([[28], [16], [8]]);
    expect(fire(['vent_round'], s).shots[0]!.hits[0]!.damage).toBe(30);
    Object.assign(s.enemies[0]!, { wound: 6, explosionStack: 8 });
    const { attacks } = fire(['transmute_round', 'copy', 'copy'], s);
    expect(
      attacks.map((f) => [f.shot.explosion?.power, f.state.enemies[0]!.wound, f.state.enemies[0]!.explosionStack])
    ).toEqual([
      [8, 2, 16],
      [16, 0, 14],
      [14, 0, 7],
    ]);
  });
  it('증폭은 원본의 고유 부여량만 늘리고 복제의 고유량을 변경하지 않는다', () => {
    expect(fire(['amplify_round', 'serrated_round', 'copy']).shots.map((s) => s.woundApplied)).toEqual([12, 6]);
    expect(
      fire(['amplify_round', 'dispersal'], encounter(500, true)).attacks[0]!.state.enemies.map((e) => e.explosionStack)
    ).toEqual([6, 10, 10]);
    const s = encounter();
    s.enemies[0]!.wound = 4;
    expect(fire(['amplify_round', 'transmute_round'], s).attacks[0]!.state.enemies[0]!.explosionStack).toBe(12);
    expect(fire(['amplify_round', 'vulnerability', 'serrated_round']).shots[1]!.woundApplied).toBe(6);
  });
  it('선도·반복의 첫 타격, 실제 다단 부착물, 복제 이력과 후속 피해', () => {
    expect(bases(['lead_round', 'repeat_round', 'finisher', 'copy'])).toEqual([[14, 8], [14]]);
    expect(bases(['standard', 'lead_round', 'reinforced'])).toEqual([[8], [16]]);
    expect(bases(['repeat_round', 'finisher'], undefined, { barrel: 'heavyBarrel' })).toEqual([[18, 8]]);
    expect(fire(['repeat_round', 'vulnerability', 'split_round']).shots.map((s) => s.hits.length)).toEqual([0, 3]);
    const { shots } = fire(['repeat_round', 'reinforced', 'insulate_round', 'follow_up']);
    expect(shots[1]!.bonus).toBe(16);
    expect(fire(['repeat_round', 'fork_round'], encounter(1, true)).shots[0]!.hits.map((h) => h.lane)).toEqual([0, 1]);
  });
  it('서로 다른 지원 종류만 세고 연동 복제는 원본의 결정값을 유지한다', () => {
    expect(bases(['linked_round'])).toEqual([[6]]);
    expect(bases(['insulate_round', 'insulate_round', 'linked_round'])).toEqual([[6, 6]]);
    expect(bases(['bank_round', 'insulate_round', 'linked_round'])).toEqual([[6, 6, 6]]);
    expect(bases(['insulate_round', 'linked_round', 'bank_round', 'copy'])).toEqual([
      [6, 6],
      [6, 6],
    ]);
  });
  it('물리 순서의 총구·손잡이 조건과 공격 이력을 독립적으로 보존한다', () => {
    expect(bases(['reinforced', 'insulate_round', 'follow_up'])).toEqual([[16], [16]]);
    expect(bases(['reinforced', 'insulate_round', 'copy'])).toEqual([[16], [16]]);
    expect(bases(['vulnerability', 'insulate_round', 'standard'], undefined, { grip: 'slimGrip' })).toEqual([[], [12]]);
    expect(bases(['explosive', 'insulate_round', 'pursuit_round'])).toEqual([[10], [7]]);
    for (const [grip, last] of [
      ['texturedGrip', 16],
      ['rubberGrip', 20],
    ] as const)
      expect(bases(['reinforced', 'insulate_round', 'reinforced'], undefined, { grip })[1]).toEqual([last]);
    expect(
      fire(['bank_round', 'overheat_round', 'standard', 'vulnerability'], undefined, {
        muzzle: 'muzzleBrake',
      }).shots.map((s) => s.heatAfter)
    ).toEqual([45, 60]);
    const opening = fire(['heat_charge_round', 'standard'], undefined, { muzzle: 'linearCompensator' });
    expect(opening.support[0]!.support).toMatchObject({ heatBefore: 18, heatAfter: 9, value: 13 });
    expect(opening.shots[0]!.heatBefore).toBe(9);
  });
  it('열전환의 중복 교체는 더 큰 값만 새 비용 전체를 내고 보온은 즉시 가열한 뒤 냉각을 막는다', () => {
    const s = encounter();
    s.weaponHeat = 40;
    const { support, shots, last } = fire(['heat_charge_round', 'heat_charge_round', 'insulate_round', 'standard'], s);
    expect(support.map((f) => f.support.heatAfter)).toEqual([20, 20, 40]);
    expect(shots[0]!.directBases[0]!.adjusted).toBe(38);
    expect(last.weaponHeat).toBe(54);
    const effects = new SupportEffects(0, false, 'v11');
    expect(effects.activate('heat_charge_round', 0, 10).heatAfter).toBe(5);
    expect(effects.activate('heat_charge_round', 1, 30)).toMatchObject({ heatAfter: 15, value: 22 });
  });
  it('종착은 뒤에 장전한 발수와 종결 조건을 한 번만 더하고 전도는 모든 직접 타격에 적용한다', () => {
    expect(bases(['terminal_round', 'finisher', 'copy'])).toEqual([[21], [8]]);
    expect(bases(['finisher', 'terminal_round', 'copy'])).toEqual([[8], [16]]);
    expect(bases(['terminal_round', 'finisher'])).toEqual([[16]]);
    expect(fire(['conduct_round', 'pulse_round']).shots[0]!.hits.map((h) => h.ownTransferBps)).toEqual([5000, 5000]);
    expect(fire(['conduct_round', 'conduit_round']).shots[0]!.hits[0]!.ownTransferBps).toBe(5000);
  });
  it('보존은 사전 예약을 우회하지 않고 해당 특수탄을 다음 탄창에 남긴다', () => {
    const s = encounter();
    s.remainingAmmo.reinforced = 1;
    expect([...resolveLabVolley(s, ['preserve_round', 'reinforced', 'reinforced'])]).toEqual([]);
    const first = fire(['preserve_round', 'reinforced'], s).last;
    expect(first.remainingAmmo.reinforced).toBe(1);
    expect(fire(['reinforced'], first).last.remainingAmmo.reinforced).toBe(0);
    expect(fire(['preserve_round', 'standard', 'reinforced'], s).last.remainingAmmo.reinforced).toBe(0);
    expect(fire(['standard', 'preserve_round'], encounter(1)).last.finalStock?.preserve_round).toBe(4);
  });
  it('축적은 다음 턴의 첫 공격에서 소모되며 새 준비·냉각·종료와 수명이 다르다', () => {
    const first = fire(['vulnerability', 'standard', 'standard', 'bank_round']).last;
    expect(first.bank).toBe(18);
    expect(bases(['bank_round', 'reinforced'], first)).toEqual([[34]]);
    const again = fire(['vulnerability', 'bank_round', 'standard'], first);
    expect(again.shots[1]!.directBases[0]!.adjusted).toBe(8);
    expect(again.last.bank).toBe(6);
    expect(fire(['bank_round'], first).last.bank).toBe(0);
    expect(fire(['standard'], encounter(1)).last.bank).toBeUndefined();
  });
  it('복제는 신규 공격의 공간·처치 조건을 현재 표적으로 평가한다', () => {
    const s = encounter(6, true);
    expect(fire(['fork_round', 'copy'], s).shots.map((s) => s.hits.map((h) => h.lane))).toEqual([[0, 1], [1]]);
    s.enemies[0]!.hp = 20;
    s.enemies[0]!.wound = 2;
    expect(fire(['bequest_round', 'copy'], s).attacks[1]!.state.enemies[1]!.wound).toBe(3);
  });
  it.each(Object.keys(supports).filter(isRound))('%s 활성화는 복제탄의 원본이나 직접 타격이 되지 않는다', (round) => {
    const s = encounter();
    s.weaponHeat = 40;
    const { attacks, support, last } = fire(['serrated_round', round, 'copy', 'copy'], s);
    expect(support).toHaveLength(1);
    expect(attacks.map((f) => f.shot.source)).toEqual(['serrated_round', 'serrated_round', 'serrated_round']);
    expect(last.stats.cartridges).toBe(4);
    expect(attacks[1]!.shot.woundApplied).toBe(round === 'amplify_round' ? 12 : 6);
    expect(attacks[1]!.shot.hits.length).toBe(round === 'repeat_round' ? 2 : 1);
    expect(attacks[2]!.shot.hits.length).toBe(1);
    expect(attacks[2]!.shot.woundApplied).toBe(6);
    expect(attacks[2]!.shot.directBases[0]!.adjusted).toBe(3);
    expect(last.remainingAmmo.copy).toBe(round === 'preserve_round' ? 3 : 2);
  });

  it('지원만 먼저 쓴 복제와 직접 타격 없이 끝난 취약탄이 공격 이력을 구분한다', () => {
    expect(fire(['bank_round', 'copy', 'copy']).shots.map((s) => s.source)).toEqual([null, null]);
    expect(fire(['reinforced', 'vulnerability', 'insulate_round', 'follow_up']).shots.at(-1)!.bonus).toBe(0);
    const state = encounter();
    state.bank = 18;
    const { attacks } = fire(['vulnerability', 'repeat_round', 'copy', 'standard'], state);
    expect(attacks[0]!.shot).toMatchObject({ bankUsed: 18, hits: [] });
    expect(attacks[1]!.shot).toMatchObject({
      source: 'vulnerability',
      hits: [],
      supportUses: [{ index: 1, useful: false }],
    });
    expect(attacks[2]!.shot.hits).toHaveLength(1);
  });

  it('동일 지원은 중첩되지 않고 실제 칸의 장비 조건은 종착 효과와 독립적이다', () => {
    expect(bases(['repeat_round', 'repeat_round', 'standard'])).toEqual([[8, 8]]);
    expect(fire(['amplify_round', 'amplify_round', 'serrated_round']).shots[0]!.woundApplied).toBe(12);
    expect(fire(['overheat_round', 'overheat_round', 'standard']).shots[0]!.heatAfter).toBe(40);
    const { shots } = fire(['terminal_round', 'finisher', 'standard'], undefined, { magazine: 'lightweightMagazine' });
    expect(shots.map((s) => s.directBases[0]!.adjusted)).toEqual([21, 18]);
  });

  it('유산탄은 살아남은 소환체에 상처를 이전하고 인접 처치는 연결 보너스를 만들지 않는다', () => {
    const state = encounter(1, true);
    state.enemies[0]!.archetype = 'broodmother';
    state.enemies[0]!.wound = 6;
    Object.assign(state.enemies[1]!, { ownerId: 'e1', wound: 20 });
    const inherited = fire(['bequest_round'], state).attacks[0]!;
    expect(inherited.events).toEqual([{ type: 'death', enemyId: 'e1' }]);
    expect(inherited.state.enemies[1]!.wound).toBe(26);
    expect(inherited.state.enemies[2]!.wound).toBe(0);
    const second = encounter(500, true);
    second.enemies[1]!.hp = 1;
    expect(fire(['fork_round', 'relay_round'], second).shots[1]!.bonus).toBe(0);
  });
  it.each([3, 4, 5])('%i칸 미리보기와 실제 활성화는 빈칸을 건너뛰며 취소·초기화가 예약을 없앤다', (capacity) => {
    vi.useFakeTimers();
    try {
      const attachments: LoadoutSnapshot =
        capacity === 3 ? { magazine: 'lightweightMagazine' } : capacity === 5 ? { magazine: 'extendedMagazine' } : {};
      const ownedAmmo = Object.fromEntries(Object.keys(currentAmmo).filter(r => r !== 'standard').map(r => [r, 4]));
      const setup = labTestSetup({ ownedAmmo, attachments, magazine: Array(capacity).fill('standard') });
      const game = new CombatController(setup, () => {});
      game.clearMagazine();
      game.edit(1, 'lead_round');
      game.edit(capacity - 1, 'standard');
      const original = structuredClone(game.state);
      const expected = game.preview();
      expect(game.preview()).toEqual(expected);
      expect(game.state).toEqual(original);
      game.fire();
      expect(game.committedCells).toEqual([1, capacity - 1]);
      vi.runAllTimers();
      expect(game.frames).toEqual(expected);
      expect(game.history[0]!.fired).toHaveLength(1);
      game.fire();
      game.reset();
      vi.runAllTimers();
      expect(game.state).toEqual(original);
      expect(game.frames).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });
});
