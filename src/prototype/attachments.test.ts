import { afterEach, describe, expect, it, vi } from 'vitest';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ATTACHMENT_DEFINITIONS as catalog, ATTACHMENT_ORDER, type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { AttachmentEffects, highestDirectHit } from './attachmentEffects';
import { labTestSetup } from './labTestSetup';
import { CombatController } from './CombatController';
import { ammo, defaultScenario, resolveVolley, startEncounter, type Encounter, type Round } from './rules';
import { hasHeavyKick, visualRecoil } from './visualRecoil';

const target = (options: Partial<Encounter> = {}) => ({
  ...startEncounter({ maxHp: 1000, distance: 12, approach: 1 }), ...options,
});
function fire(rounds: Round[], equipment: LoadoutSnapshot = {}, start = target()) {
  const frames = [...resolveVolley(start, rounds, equipment)];
  const shots = frames.flatMap(f => f.kind === 'shot' ? [f.shot] : []);
  return {
    shots, frames, end: frames.at(-1)!.state,
    bases: shots.map(s => s.directBases.map(b => b.adjusted)),
    bonuses: shots.map(s => s.activations.filter(a => a.kind === 'baseDamage').map(a => a.after - a.before)),
  };
}

describe('총열 · 탄창 · 손잡이', () => {
  it.each([
    [[10], [12], [11], [13]],
    [[20], [22], [21], [25]],
    [[3, 3, 3], [5, 3, 3], [4, 4, 4], [4, 3, 3]],
    [[2, 8], [4, 8], [3, 9], [2, 10]],
    [[4, 4], [6, 4], [5, 5], [5, 4]],
    [[1], [3], [2], [2]],
    [[7], [9], [8], [9]],
    [[8], [10], [9], [10]],
  ])('원본 직접 타격 %j에서 세 총열의 기본 피해를 계산한다', (original, extended, match, heavy) => {
    const highestHit = highestDirectHit(original);
    const barrels = ['extendedBarrel', 'matchBarrel', 'heavyBarrel'] as const;
    expect(barrels.map(barrel => {
      const effects = new AttachmentEffects({ barrel });
      return original.map((base, hit) => effects.direct(base, { hit, hits: original.length, originalBase: base, highestHit }));
    })).toEqual([extended, match, heavy]);
  });
  it.each([
    ['extendedBarrel', 10, [5, 3, 3], 9],
    ['matchBarrel', 9, [4, 4, 4], 8],
    ['heavyBarrel', 10, [4, 3, 3], 9],
  ] as const)('%s는 직접 타격과 복제된 직접 타격에 적용된다', (barrel, single, multi, pursuit) => {
    expect(fire(['standard'], { barrel }).bases).toEqual([[single]]);
    expect(fire(['split_round', 'copy'], { barrel }).bases).toEqual([multi, multi]);
    expect(fire(['vulnerability', 'copy'], { barrel }).bases).toEqual([[], []]);
    expect(fire(['pursuit_round'], { barrel }).bases[0]).toEqual([pursuit]);
  });
  it('중량 총열은 지원·조준·취약·열 보정 전 피해로 타격과 보너스를 정한다', () => {
    const barrel = 'heavyBarrel';
    const start = target({ weaponHeat: 20, vulnerable: { percent: 25, remaining: 2 } });
    const result = fire(['lead_round', 'wedge_round'], { barrel, optic: 'reflexSight' }, start);
    expect(result.bases).toEqual([[12, 10]]);
    expect(result.shots[0]?.activations.filter(a => a.id === barrel)).toEqual([
      { id: barrel, kind: 'baseDamage', hit: 1, before: 8, after: 10 },
    ]);
    expect(result.shots[0]?.hits.map(hit => hit.modifiedDamage)).toEqual([18, 15]);
    expect(fire(['finisher'], { barrel }).bases).toEqual([[18]]);
  });
  it('반향은 단일 직접 타격 뒤 별도로 발생한다', () => {
    const f = fire(['echo_round'], { barrel: 'extendedBarrel' });
    expect(f.bases).toEqual([[7]]);
    expect(f.frames[1]).toMatchObject({ kind: 'echo', echo: { hit: { damage: 5 } } });
  });
  it('강화 스프링은 처음·끝의 실제 탄종과 마지막 탄의 첫 타격만 본다', () => {
    const equipment = { magazine: 'extraPowerSpringMagazine' } as const;
    expect(fire(['split_round', 'standard', 'copy', 'split_round'], equipment).bases.at(-1)).toEqual([14, 3, 3]);
    expect(fire(['standard', 'reinforced', 'standard', 'copy'], equipment).bonuses).toEqual([[], [], [], []]);
  });
  it('3·4·5칸에서 혼합·동조·종결 및 양 끝의 보너스를 구분한다', () => {
    expect([getMagazineCapacity({ magazine: 'lightweightMagazine' }), getMagazineCapacity({}), getMagazineCapacity({ magazine: 'extendedMagazine' })]).toEqual([3, 4, 5]);
    expect(fire(['split_round', 'split_round', 'split_round'], { magazine: 'lightweightMagazine' }).bases).toEqual([[13, 3, 3], [3, 3, 3], [13, 3, 3]]);
    expect(fire(['standard'], { magazine: 'lightweightMagazine' }).bases).toEqual([[18]]);
    expect(fire(['standard', 'mixed', 'finisher'], { magazine: 'lightweightMagazine' }).bases).toEqual([[18], [14], [26]]);
    expect(fire(['standard', 'standard', 'resonance', 'mixed', 'finisher'], { magazine: 'extendedMagazine' }).bases).toEqual([[7], [7], [13], [15], [15]]);
  });
  it('확장 탄창은 표준탄과 다단의 첫 타격에만 적용되고 상태·기폭·0 피해 판정을 보존한다', () => {
    const magazine = 'extendedMagazine';
    const result = fire(['standard', 'split_round', 'vulnerability', 'stickyCharge'], { magazine }, target({ explosionStack: 8 }));
    expect(result.bases).toEqual([[7], [2, 3, 3], [], [0]]);
    expect(result.shots[0]?.explosion?.power).toBe(8);
    expect(result.shots[2]?.appliedVulnerability).toBe(25);
    expect(result.shots[3]).toMatchObject({ hits: [], explosion: null });
    expect(result.end.explosionStack).toBe(10);
    const effects = new AttachmentEffects({ magazine });
    expect(effects.direct(0, { hit: 0, hits: 1, originalBase: 0, highestHit: 0 })).toBe(0);
    expect(fire(['wounding_round'], { magazine }).shots[0]?.woundApplied).toBe(ammo.wounding_round.wound);
  });
  it('텍스처와 고무 그립은 물리 탄종 이력을 탄창별로 평가한다', () => {
    const A = 'standard', B = 'reinforced';
    expect(fire([A, A, A, B], { grip: 'texturedGrip' }).bonuses).toEqual([[], [3], [3], []]);
    const alternating = fire([A, B, A, B], { grip: 'rubberGrip' });
    expect(alternating.bonuses).toEqual([[], [], [4], [4]]);
    expect(fire([A, A, B, 'finisher'], { grip: 'rubberGrip' }).bonuses).toEqual([[], [], [], []]);
    expect(fire([B], { grip: 'rubberGrip' }, alternating.end).bonuses).toEqual([[]]);
    expect(fire([A, 'copy', 'copy'], { grip: 'texturedGrip' }).bases).toEqual([[8], [8], [11]]);
  });
  it('인체공학은 후속 계승률을 한 번만 적용하고 복제 첫 타격을 따로 강화한다', () => {
    const equipped = fire(['standard', 'follow_up', 'copy'], { grip: 'ergonomicGrip' }, target({ wound: 5 }));
    expect(equipped.bases).toEqual([[8], [13.2], [16.2]]);
    expect(equipped.shots.map(s => s.activations.length)).toEqual([0, 1, 1]);
    expect(fire(['standard', 'follow_up']).bases).toEqual([[8], [12]]);
  });
  it('슬림 그립은 직접 타격과 함께 상태를 부여해도 다음 탄에 적용한다', () => {
    const grip = 'slimGrip';
    expect(fire(['vulnerability', 'split_round', 'vulnerability', 'standard'], { grip }).bases).toEqual([[], [7, 3, 3], [], [12]]);
    expect(fire(['wounding_round', 'standard'], { grip }).bonuses).toEqual([[], [4]]);
    expect(fire(['copy', 'standard'], { grip }).bonuses).toEqual([[], []]);
    expect(fire(['vulnerability', 'copy', 'standard'], { grip }, target({ explosionStack: 8 })).bases.at(-1)).toEqual([12]);
  });
});

describe('열 · 표적 · 전술 레일', () => {
  it('보정기는 정상 냉각량을 최대 7만큼 줄이고 냉각으로 열을 생성하지 않는다', () => {
    expect(fire([], {}, target({ weaponHeat: 6 })).end.weaponHeat).toBe(3);
    for (const [initial, remaining] of [[20, 17], [6, 6], [1, 1], [0, 0]]) {
      expect(fire([], { muzzle: 'compensator' }, target({ weaponHeat: initial })).end.weaponHeat).toBe(remaining);
    }
  });
  it('제동기는 타격 수와 무관하게 매 턴 2·4발의 발열만 올린다', () => {
    const rounds: Round[] = ['split_round', 'split_round', 'copy', 'vulnerability', 'copy'];
    const result = fire(rounds, { muzzle: 'muzzleBrake' });
    expect(result.shots.map(s => s.heatAfter - s.heatBefore)).toEqual([5, 10, 0, 10, 0]);
    expect(fire(rounds, { muzzle: 'muzzleBrake' }, result.end).shots[0]?.activations).toEqual([]);
  });
  it('선형 보정기는 빈 턴을 건너뛰고 첫 발사 계산 전에 한 번만 열을 올린다', () => {
    const m = { muzzle: 'linearCompensator' } as const;
    const empty = fire([], m, target({ weaponHeat: 10 })).end;
    const one = fire(['reinforced', 'standard'], m, empty);
    expect(one.shots[0]).toMatchObject({ heatBefore: 23, damage: 20 });
    expect(one.shots[1]?.activations).toEqual([]);
    expect(fire(['standard'], m, one.end).shots[0]?.heatBefore).toBe(one.end.weaponHeat);
    expect(fire(['standard'], m).shots[0]?.heatBefore).toBe(18);
  });
  it('적별 첫 직접 타격과 조준 발사 횟수는 다른 표적·턴·폭발과 독립이다', () => {
    const reflex = { optic: 'reflexSight' } as const, scope = { optic: 'pistolScope' } as const;
    const a = fire(['vulnerability', 'split_round', 'split_round'], reflex, target({ explosionStack: 8 }));
    expect(a.bonuses).toEqual([[], [4], []]);
    const b = target(); // A와 같은 턴의 미피격 표적 B.
    expect(fire(['split_round'], reflex, b).bases).toEqual([[7, 3, 3]]);
    expect(fire(['standard'], reflex, a.end).bonuses).toEqual([[4]]);
    const partial = a.frames[1]!.state;
    expect(partial).toMatchObject({ shotsThisTurn: 2, directHitsThisTurn: 3 });
    expect(fire(['standard'], scope, { ...partial, phase: 'planning' }).bonuses).toEqual([[3]]);
    expect(fire(['standard'], scope, b).bonuses).toEqual([[]]);
    const run = fire(['split_round', 'vulnerability', 'split_round', 'standard'], scope);
    expect(run.bonuses).toEqual([[], [], [3], [3]]);
    expect(fire(['standard'], scope, run.end).bonuses).toEqual([[]]);
  });
  it.each([
    ['microRedDot', 49, 3], ['microRedDot', 50, 3], ['microRedDot', 51, 0],
    ['adjustableIronSight', 79, 0], ['adjustableIronSight', 80, 4], ['adjustableIronSight', 81, 4],
  ] as const)('%s는 첫 타격 직전 체력 %i에서 %+i', (optic, hp, delta) => {
    expect(fire(['split_round'], { optic }, target({ hp, maxHp: 100 })).bases).toEqual([[3 + delta, 3, 3]]);
    expect(fire(['standard'], { optic }, startEncounter(defaultScenario)).bonuses).toEqual([[]]);
  });
  it('레이저는 취약 적용 시에만 10%p를 더하고 갱신·감쇠·피해 유형을 보존한다', () => {
    const result = fire(['vulnerability', 'copy', 'split_round'], { rail: 'laserSight' }, target({ explosionStack: 8 }));
    expect(result.shots.map(s => s.appliedVulnerability)).toEqual([35, 35, 0]);
    expect(result.end.vulnerable).toEqual({ percent: 35, remaining: 1 });
    expect(result.shots[2]?.explosion?.hits[0]?.hit.modifiedDamage).toBe(11);
    expect(fire(['standard'], { rail: 'laserSight' }, target({ vulnerable: { percent: 20, remaining: 2 } })).shots[0]?.percent).toBe(20);
  });
  it.each([['tacticalLight', false, 5000], ['laserLightModule', false, 4000], ['laserLightModule', true, 6000]] as const)(
    '%s는 취약 %s에서 첫 연결을 %i bp로 조정한다', (rail, vulnerable, expected) => {
      const result = fire(['conduit_round', 'split_round'], { rail }, target({ vulnerable: vulnerable ? { percent: 25, remaining: 2 } : null }));
      expect(result.shots[0]?.hits[0]?.appliedTransferBps).toBe(0);
      expect(result.shots[1]?.hits.map(h => h.appliedTransferBps)).toEqual([expected, vulnerable ? 2000 : 0, vulnerable ? 2000 : 0]);
      expect(result.shots[1]?.hits.map(h => h.ownTransferBps)).toEqual([0, 0, 0]);
      if (vulnerable) expect(result.end.vulnerable?.percent).toBe(25);
    });
  it('적외선은 기존 폭발 한 회의 소모율만 줄이고 잔류탄 고유 소모율도 보존한다', () => {
    const rail = 'infraredAimingModule';
    expect(fire(['split_round'], { rail }, target({ explosionStack: 10 })).end.explosionStack).toBe(7);
    expect(fire(['residual'], { rail }, target({ explosionStack: 20 })).end.explosionStack).toBe(19);
    expect(fire(['split_round'], {}, target({ explosionStack: 10 })).end.explosionStack).toBe(5);
    expect(fire(['split_round'], { rail }).shots[0]?.explosion).toBeNull();
    expect(fire(['split_round'], { rail }, target({ explosionStack: 7 })).shots[0]?.explosion?.hits).toHaveLength(1);
  });
});

describe('복합 장비와 회귀', () => {
  it('A · 취약 → 강화 → 매개 → 후속 → 종결', () => {
    const loadout: LoadoutSnapshot = { barrel: 'extendedBarrel', muzzle: 'muzzleBrake', magazine: 'extendedMagazine',
      optic: 'pistolScope', rail: 'laserLightModule', grip: 'ergonomicGrip' };
    const r = fire(['vulnerability', 'reinforced', 'conduit_round', 'follow_up', 'finisher'], loadout);
    expect(r.shots.map(s => s.damage)).toEqual([0, 22, 27, 48, 43]);
    expect(r.shots[3]?.hits[0]).toMatchObject({ modifiedDamage: 28, impactBonus: 20 });
    expect(r.shots[3]?.bonus).toBe(11 * .65);
    expect(r.shots.map(s => s.heatAfter)).toEqual([5, 13, 18, 28, 40]);
  });
  it('B · 폭발과 분열 교대 · 다단 타격당 추가 기폭 방지', () => {
    const loadout: LoadoutSnapshot = { barrel: 'matchBarrel', muzzle: 'compensator', magazine: 'extendedMagazine',
      optic: 'reflexSight', rail: 'infraredAimingModule', grip: 'rubberGrip' };
    const r = fire(['explosive', 'split_round', 'explosive', 'split_round', 'explosive'], loadout,
      startEncounter({ ...defaultScenario, adjacentHp: 100 }));
    expect(r.bases).toEqual([[14], [3, 4, 4], [14], [7, 4, 4], [14]]);
    expect(r.shots.map(s => s.explosion?.power ?? 0)).toEqual([0, 3, 2, 4, 2]);
    expect(r.end.adjacentTarget?.hp).toBe(89);
    expect(r.end.adjacentTarget?.directHitsThisTurn).toBe(0);
    expect(r.end.weaponHeat).toBe(25.5);
  });
  it('C · 3발의 시작 열, 첫·끝 칸, 처형 범위, 후속 계승을 한 번씩 적용한다', () => {
    const loadout: LoadoutSnapshot = { barrel: 'extendedBarrel', muzzle: 'linearCompensator', magazine: 'lightweightMagazine',
      optic: 'microRedDot', rail: 'laserSight', grip: 'ergonomicGrip' };
    const r = fire(['reinforced', 'follow_up', 'finisher'], loadout, target({ hp: 400 }));
    expect(r.bases).toEqual([[31], [39], [31]]);
    expect(r.shots.map(s => s.damage)).toEqual([40, 51, 42]);
    expect(fire(['vulnerability', 'follow_up', 'finisher'], loadout, r.end).shots[0]?.appliedVulnerability).toBe(35);
  });
  it('시각 반동만 다른 같은 탄약 조건에서 사격 전체 결과가 같다', () => {
    // Match the high-recoil fixture to the normal round's complete combat payload.
    const original = ammo.highExplosive;
    try {
      Object.assign(ammo, { highExplosive: ammo.explosive });
      const all = (round: Round) => fire(Array<Round>(5).fill(round)).shots.map(s =>
        [s.damage, s.preHeatDamage, s.heatAfter, s.explosion?.power]);
      expect(all('highExplosive')).toEqual(all('explosive'));
      expect([visualRecoil('highExplosive'), visualRecoil('explosive'), visualRecoil('copy')]).toEqual([3, 1, 0]);
      expect([hasHeavyKick('highExplosive'), hasHeavyKick('explosive')]).toEqual([true, false]);
      expect(ATTACHMENT_ORDER.flatMap(id => catalog[id].modifiers).some(m => /recoil/i.test(m.kind))).toBe(false);
    } finally { Object.assign(ammo, { highExplosive: original }); }
  });
  it('근·중·원거리의 전체 피해 기록은 같고 적은 계속 접근한다', () => {
    const values = [1, 6, 12].map(distance => {
      const r = fire(['vulnerability', 'wounding_round', 'conduit_round', 'split_round', 'echo_round'],
        { rail: 'laserLightModule', barrel: 'matchBarrel' }, target({ distance, wound: 3, explosionStack: 10 }));
      expect(r.end.distance).toBe(distance - 1);
      expect(r.end.phase).toBe(distance === 1 ? 'defeat' : 'planning');
      return { shots: r.shots, echoes: r.frames.flatMap(f => f.kind === 'echo' ? [f.echo] : []) };
    });
    expect(values[1]).toEqual(values[0]);
    expect(values[2]).toEqual(values[0]);
  });
  it('직접 처치 뒤 타격과 반향을 폐기해도 고정 인접 차선은 한 번 폭발한다', () => {
    const r = fire(['split_round', 'echo_round'], { barrel: 'matchBarrel', optic: 'reflexSight' },
      startEncounter({ ...defaultScenario, maxHp: 1, initialExplosion: 7, adjacentHp: 9 }));
    expect(r.shots).toHaveLength(1);
    expect(r.shots[0]).toMatchObject({ damage: 8, directBases: [{ original: 3, adjusted: 8 }],
      explosion: { hits: [{ lane: 1, hit: { damage: 7 } }] } });
    expect(r.end.adjacentTarget?.hp).toBe(2);
  });
});

describe('시험장 편집과 실제 발사', () => {
  afterEach(() => vi.useRealTimers());
  it('22종은 한 슬롯씩 무료 교체·해제할 수 있다', () => {
    const c = new CombatController(labTestSetup(), () => {});
    expect(ATTACHMENT_ORDER).toHaveLength(22);
    for (const id of ATTACHMENT_ORDER) {
      const def = catalog[id];
      expect(c.equip(def.slot, id)).toBe(true);
      expect(c.loadout[def.slot]).toBe(id);
    }
    expect(Object.keys(c.loadout)).toHaveLength(6);
    expect(c.equip('muzzle', 'matchBarrel')).toBe(false);
    expect(c.equip('optic')).toBe(true);
    expect(c.clearAttachments()).toBe(true);
    expect(c.loadout).toEqual({});
  });
  it('탄창 교체·해제 순서에서 용량, 첫 타격, 특수탄 소유와 예약이 일치한다', () => {
    const stock = { reinforced: 2 };
    const c = new CombatController(labTestSetup({ ownedAmmo: stock }), () => {});
    const sequence: [AttachmentId | undefined, number, number][] = [
      [undefined, 4, 0], ['extendedMagazine', 5, -1], ['enhancedExtendedMagazine', 5, 0],
      ['lightweightMagazine', 3, 10], [undefined, 4, 0], ['extendedMagazine', 5, -1], [undefined, 4, 0],
    ];
    for (const [id, capacity, firstHit] of sequence) {
      expect(c.equip('magazine', id)).toBe(true);
      expect(c.slots).toHaveLength(capacity);
      expect(c.loadout.magazine).toBe(id);
      expect(c.preview()[0]).toMatchObject({ shot: { directBases: [{ adjusted: ammo.standard.base + firstHit }] } });
      if (id === 'extendedMagazine' && c.slots[4] !== 'reinforced') {
        expect(c.edit(4, 'reinforced')).toBe(true);
      }
      if (id === 'enhancedExtendedMagazine') expect(c.slots[4]).toBe('reinforced');
      expect(c.state.ownedAmmo).toEqual(stock);
      expect(c.state.remainingAmmo).toEqual(stock);
    }
  });
  it('줄어든 칸의 탄종과 빈 칸은 확장 시 복구되고 빈 칸은 건너뛰어 발사한다', () => {
    const c = new CombatController(labTestSetup({ ownedAmmo: { copy: 1, finisher: 1 } }), () => {});
    c.equip('magazine', 'extendedMagazine');
    expect(c.slots).toHaveLength(5);
    expect(c.preview().filter(f => f.kind === 'shot')).toHaveLength(4);
    c.edit(3, 'copy'); c.edit(4, 'finisher');
    c.equip('magazine', 'lightweightMagazine');
    expect(c.slots).toEqual(['standard', 'standard', 'standard']);
    c.equip('magazine'); c.edit(3, null);
    c.equip('magazine', 'extendedMagazine');
    expect(c.slots).toEqual(['standard', 'standard', 'standard', null, 'finisher']);
    vi.useFakeTimers();
    expect(c.fire()).toBe(true);
    vi.runAllTimers();
    expect(c.shots.map(s => s.round)).toEqual(['standard', 'standard', 'standard', 'finisher']);
    c.clearMagazine();
    expect(c.slots).toEqual(Array(5).fill(null));
  });
  it('미리보기는 상태를 소비하지 않고 발사·반향·냉각과 일치하며 장비 변경은 해결 중 잠긴다', () => {
    vi.useFakeTimers();
    const setup = labTestSetup({ ownedAmmo: { split_round: 2, copy: 2, vulnerability: 2, echo_round: 2 },
      attachments: { muzzle: 'linearCompensator', optic: 'reflexSight', barrel: 'matchBarrel' },
      magazine: ['split_round', 'copy', 'vulnerability', 'echo_round'] });
    const c = new CombatController(setup, () => {});
    const first = c.preview();
    expect(c.preview()).toEqual(first);
    expect(c.fire()).toBe(true);
    expect(c.equip('magazine', 'lightweightMagazine')).toBe(false);
    expect(c.clearAttachments()).toBe(false);
    vi.runAllTimers();
    expect(c.shots).toEqual(first.flatMap(f => f.kind === 'shot' ? [f.shot] : []));
    expect(c.echoes).toEqual(first.flatMap(f => f.kind === 'echo' ? [f.echo] : []));
    expect(c.state).toEqual(first.at(-1)?.state);
    c.equip('barrel', 'heavyBarrel');
    expect(c.preview()[0]).toMatchObject({ shot: { directBases: [{adjusted: 8}, {adjusted: 3}, {adjusted: 3}] } });
    c.equip('barrel', 'matchBarrel'); c.reset();
    expect(c.preview()).toEqual(first);
  });
});
