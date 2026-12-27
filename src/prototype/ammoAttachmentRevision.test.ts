import { afterEach, describe, expect, it, vi } from 'vitest';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { V27_ATTACHMENTS as ATTACHMENT_DEFINITIONS, V27_ATTACHMENT_ORDER as ATTACHMENT_ORDER, isAttachmentCompatible, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { WEAPON_ORDER } from '../data/weaponDefinitions';
import { generateAttachmentReward } from '../progression/AttachmentRewards';
import { currentRounds, roundsForEra } from '../run/ammoGeneration';
import { rewardPool } from '../run/ammoRewards';
import { eligibleRunAttachment } from '../run/inventory';
import { ammo, isRound, type Round } from './ammoCatalog';
import { AttachmentEffects, highestDirectHit, magazineMovementPercent } from './attachmentEffects';
import { CombatController } from './CombatController';
import { resolveLabVolley, startLabEncounter, type LabEncounter } from './labEncounter';
import { enemyThreat, movement, runThreatForecast } from './labMonsters';
import { labTestSetup } from './labTestSetup';
import { resolveDamage } from './shotImpact';

const owned = Object.fromEntries(currentRounds.map(round => [round, 5]));
const stage = () => labTestSetup({ hp: 500, distance: 8 }).stage;
const start = () => startLabEncounter(stage(), owned);
function v12Volley(rounds: Round[], gear: LoadoutSnapshot = {}, state = start()) {
  const stock = Object.fromEntries(roundsForEra('v12').map(round => [round, 5]));
  return volley(rounds, gear, { ...state, ownedAmmo: stock, remainingAmmo: stock }, 'v12');
}
function volley(rounds: Round[], gear: LoadoutSnapshot = {}, state = start(), era: 'current' | 'v17' | 'v12' = 'current') {
  const frames = [...resolveLabVolley(state, rounds, gear, era)];
  const attacks = frames.flatMap(f => f.kind === 'shot' ? [f] : []);
  return { frames, attacks, shots: attacks.map(f => f.shot), end: frames.at(-1)!.state };
}
const gear5 = { magazine: 'extendedMagazine' } as const;
const bases = (result: ReturnType<typeof volley>) => result.shots.map(s => s.directBases.map(h => h.adjusted));

describe('판본 27 탄약·부착물 목록', () => {
  it('탄약 ID, 한글 명칭, 기본 타격, 고유 발열, 공격·지원 역할을 고정한다', () => {
    expect(Object.entries(ammo).map(([id, d]) => [id, d.name, d.base, 'hits' in d ? d.hits : d.base ? 1 : 0, d.heat, d.role])).toEqual([
      ['standard', '표준탄', 6, 1, 14, 'attack'],
      ['reinforced', '강화탄', 16, 1, 3, 'attack'],
      ['split_round', '분열탄', 3, 3, 5, 'attack'],
      ['follow_up', '후속탄', 8, 1, 5, 'attack'],
      ['finisher', '종결탄', 8, 1, 12, 'attack'],
      ['execution', '처형탄', 6, 1, 9, 'attack'],
      ['resonance', '동조탄', 6, 1, 4, 'attack'],
      ['mixed', '혼합탄', 8, 1, 6, 'attack'],
      ['vulnerability', '취약탄', 0, 0, 5, 'attack'],
      ['pain', '약점탄', 10, 1, 7, 'attack'],
      ['wounding_round', '절개탄', 9, 1, 5, 'attack'],
      ['serrated_round', '톱니탄', 3, 1, 5, 'attack'],
      ['explosive', '폭발탄', 10, 1, 9, 'attack'],
      ['highExplosive', '고폭탄', 6, 1, 5, 'attack'],
      ['dispersal', '확산탄', 5, 1, 5, 'attack'],
      ['copy', '복제탄', 0, 0, 0, 'attack'],
      ['vent_round', '방열탄', 8, 1, 0, 'attack'],
      ['transmute_round', '상처 전환탄', 6, 1, 4, 'attack'],
      ['lead_round', '선도탄', 0, 0, 0, 'support'],
      ['overheat_round', '과열탄', 0, 0, 0, 'support'],
      ['insulate_round', '축열탄', 0, 0, 0, 'support'],
      ['preserve_round', '보존탄', 0, 0, 0, 'support'],
      ['shock_round', '충격탄', 7, 1, 5, 'attack'],
      ['pulse_shock_round', '맥동 충격탄', 3, 2, 5, 'attack'],
      ['reserve_shock_round', '축전탄', 2, 1, 5, 'attack'],
      ['stop', '저지탄', 4, 1, 5, 'attack'],
      ['lure', '유인탄', 5, 1, 5, 'attack'],
    ]);
    expect(new Set(rewardPool({ ownedAmmo: owned, ownedAttachments: [], attachments: {} }).map(r => r.round)))
      .toEqual(new Set(Object.keys(ammo).filter(r => r !== 'standard')));
    expect(['pursuit_round', 'echo_round', 'wedge_round', 'relay_round', 'fork_round', 'repeat_round', 'terminal_round',
      'heat_charge_round', 'bank_round', 'conduit_round', 'pulse_round', 'convergence_round', 'bequest_round', 'linked_round', 'conduct_round', 'stickyCharge', 'target_link_round'].some(isRound)).toBe(false);
  });

  it('부착물 ID, 영문명, 슬롯, 등급, 획득과 무기 호환을 고정한다', () => {
    expect(ATTACHMENT_ORDER.map(id => {
      const d = ATTACHMENT_DEFINITIONS[id];
      return [id, d.name, d.englishName, d.slot, d.rarity];
    })).toEqual([
      ['lightweightBarrel', '경량 총열', 'Lightweight Barrel', 'barrel', 'common'],
      ['extendedBarrel', '연장 총열', 'Extended Barrel', 'barrel', 'advanced'],
      ['matchBarrel', '정밀 총열', 'Match Barrel', 'barrel', 'advanced'],
      ['heavyBarrel', '중량 총열', 'Heavy Barrel', 'barrel', 'rare'],
      ['compensator', '보열 보정기', 'Heat-Retaining Compensator', 'muzzle', 'common'],
      ['muzzleBrake', '연속 가열기', 'Sustained-Fire Heater', 'muzzle', 'advanced'],
      ['linearCompensator', '예열 보정기', 'Preheating Compensator', 'muzzle', 'advanced'],
      ['tacticalMagazine', '전술 탄창', 'Tactical Magazine', 'magazine', 'common'],
      ['extendedMagazine', '확장 탄창', 'Extended Magazine', 'magazine', 'advanced'],
      ['lightweightMagazine', '경량 탄창', 'Lightweight Magazine', 'magazine', 'advanced'],
      ['openingExtendedMagazine', '초동 확장 탄창', 'Opening Extended Magazine', 'magazine', 'rare'],
      ['reflexSight', '리플렉스 사이트', 'Reflex Sight', 'optic', 'common'],
      ['openingSight', '선제 조준기', 'Opening Sight', 'optic', 'common'],
      ['microRedDot', '레드닷', 'Red Dot', 'optic', 'advanced'],
      ['pistolScope', '저배율 권총 조준경', 'Low-Power Pistol Scope', 'optic', 'advanced'],
      ['laserSight', '1mW 레이저 사이트', '1mW Laser Sight', 'rail', 'common'],
      ['tacticalFlashlight', '전술 손전등', 'Tactical Flashlight', 'rail', 'common'],
      ['highPowerLaserSight', '5mW 레이저 사이트', '5mW Laser Sight', 'rail', 'advanced'],
      ['highIntensityFlashlight', '고광량 손전등', 'High-Intensity Flashlight', 'rail', 'advanced'],
      ['focusedFlashlight', '집광 손전등', 'Focused Flashlight', 'rail', 'rare'],
      ['texturedGrip', '연사 그립', 'Consecutive-Fire Grip', 'grip', 'common'],
      ['secondRoundGrip', '고무 그립', 'Rubber Grip', 'grip', 'common'],
      ['lastRoundGrip', '인체공학 그립', 'Ergonomic Grip', 'grip', 'common'],
      ['lightweightGrip', '경량 그립', 'Lightweight Grip', 'grip', 'advanced'],
      ['heavyGrip', '중량 그립', 'Heavy Grip', 'grip', 'advanced'],
      ['tacticalGrip', '전술 그립', 'Tactical Grip', 'grip', 'advanced'],
      ['customGrip', '맞춤형 그립', 'Custom Grip', 'grip', 'rare'],
    ]);
    for (const id of ATTACHMENT_ORDER) {
      const { slot } = ATTACHMENT_DEFINITIONS[id];
      expect(eligibleRunAttachment({ ownedAmmo: owned, ownedAttachments: [], attachments: {} }, id)).toBe(true);
      expect(generateAttachmentReward(ATTACHMENT_ORDER.filter(other => other !== id), 'p220', () => 0)).toBe(id);
      for (const weapon of WEAPON_ORDER) expect(isAttachmentCompatible(id, weapon, slot)).toBe(weapon !== 'm500' || slot !== 'magazine');
    }
    for (const id of ['tacticalLight', 'laserLightModule', 'infraredAimingModule', 'ergonomicGrip', 'rubberGrip', 'slimGrip', 'adjustableIronSight', 'extraPowerSpringMagazine', 'enhancedExtendedMagazine', 'uvFlashlight', 'irFlashlight'] as const)
      expect(isAttachmentCompatible(id, 'p220')).toBe(false);
  });
});

describe('장전 순서와 사격 이력', () => {
  afterEach(() => vi.useRealTimers());

  it('과열과 연속 가열은 실제 공격만 세고 세 번째부터 고유 발열과 독립적으로 적용된다', () => {
    const gear = { muzzle: 'muzzleBrake' } as const;
    const shotHeat = volley(['overheat_round', 'split_round', 'standard', 'reinforced'], gear);
    expect(shotHeat.frames.flatMap(f => f.kind === 'shot' || f.kind === 'support' ? [f.state.weaponHeat] : [])).toEqual([20, 30, 58, 69]);
    const copies = volley(['reinforced', 'reinforced', 'copy', 'copy'], gear);
    expect(copies.shots.map(s => s.heatAfter)).toEqual([3, 6, 11, 16]);
    expect(volley(['copy', 'standard'], gear, copies.end).shots.map(s => s.heatAfter)).toEqual([8, 22]);

    const controller = new CombatController(labTestSetup({ ownedAmmo: owned, attachments: { ...gear, ...gear5 },
      magazine: ['overheat_round', 'split_round', 'standard', 'reinforced', 'standard'] }), () => {});
    controller.edit(2, null);
    const first = controller.preview();
    expect(first.flatMap(f => f.kind === 'shot' ? [f.shot.heatAfter] : [])).toEqual([30, 36, 69]);
    const before = structuredClone(controller.state);
    expect(controller.preview()).toEqual(first);
    expect(controller.state).toEqual(before);
    vi.useFakeTimers();
    expect(controller.fire()).toBe(true);
    vi.runAllTimers();
    expect(controller.committedCells).toEqual([0, 1, 3, 4]);
    expect(controller.frames).toEqual(first);
  });

  it('지원 활성화 성공, 수혜, 소모를 독립적으로 추적한다', () => {
    expect(bases(v12Volley(['standard', 'lead_round', 'linked_round']))).toEqual([[8], [6]]);
    expect(bases(v12Volley(['amplify_round', 'standard', 'linked_round']))).toEqual([[8], [6, 6]]);
    const lead = v12Volley(['lead_round', 'conduct_round', 'linked_round']);
    expect(bases(lead)).toEqual([[12, 6, 6]]);
    expect(lead.shots[0]!.hits.map(h => h.ownTransferBps)).toEqual([5000, 5000, 5000]);
    expect(bases(v12Volley(['amplify_round', 'amplify_round', 'linked_round']))).toEqual([[6, 6]]);
    expect(bases(v12Volley(['lead_round', 'conduct_round', 'overheat_round', 'linked_round']))).toEqual([[12, 6, 6]]);
    expect(bases(volley(['preserve_round', 'standard', 'reinforced']))).toEqual([[6], [16]]);
    const useless = volley(['preserve_round', 'copy', 'reinforced']);
    expect(useless.shots.map(s => s.preserved)).toEqual([false, false]);
    expect(useless.end.remainingAmmo.copy).toBe(4);
    expect(useless.end.remainingAmmo.reinforced).toBe(4);
    const saved = volley(['preserve_round', 'reinforced']);
    expect(bases(saved)).toEqual([[26]]);
    expect(saved.end.remainingAmmo.reinforced).toBe(5);
    const one = startLabEncounter(stage(), { preserve_round: 1, reinforced: 1 });
    expect([...resolveLabVolley(one, ['preserve_round', 'reinforced', 'reinforced'])]).toEqual([]);
  });

  it('빈 칸과 조기 처치가 장전 배열, 탄약 소비, 발열에 서로 다른 영향을 준다', () => {
    const s = start();
    s.enemies[0]!.hp = 1;
    const kill = volley(['finisher', 'preserve_round', 'reinforced'], {}, s);
    expect(kill.shots[0]).toMatchObject({ bonus: 0, heatAfter: 12 });
    expect(kill.end.stats).toMatchObject({ cartridges: 1, usedAmmo: { finisher: 1 } });
    expect(kill.end.finalStock).toMatchObject({ preserve_round: 5, reinforced: 5, finisher: 4 });
    expect(kill.end.weaponHeat).toBe(0);
    expect(bases(volley(['resonance', 'lead_round', 'lead_round', 'standard']))[0]).toEqual([14]);
    expect(bases(volley(['mixed', 'lead_round', 'overheat_round', 'standard']))[0]).toEqual([20]);
    expect(bases(volley(['standard', 'finisher']))).toEqual([[6], [18]]);
  });

  it('현재 체력, 직전 보정 직접 피해, 연속 복제 원본을 독립적으로 사용한다', () => {
    const s = start();
    s.enemies[0]!.hp = 166;
    expect(bases(volley(['reinforced', 'execution'], {}, s))).toEqual([[16], [21]]);
    const result = volley(['reinforced', 'preserve_round', 'follow_up', 'copy', 'copy'], gear5);
    expect(bases(result)).toEqual([[16], [26], [16], [16]]);
    expect(result.shots.map(shot => shot.source)).toEqual(['reinforced', 'follow_up', 'follow_up', 'follow_up']);
    expect(result.shots.map(shot => shot.heatAfter)).toEqual([3, 8, 8, 8]);
    const split = volley(['split_round', 'insulate_round', 'follow_up']);
    expect(split.shots[1]!.bonus).toBe(4.5);
    expect(split.frames.filter(f => f.kind === 'approach')).toHaveLength(1);
    expect(split.end.weaponHeat).toBe(30);
  });
});

describe('기폭·상처·전이 및 부착물 판정', () => {
  function splash() {
    const field = stage();
    field.arena.neighborRadius = 1;
    field.enemies[0]!.initialExplosion = 10;
    field.enemies.push({ ...field.enemies[0]!, id: 'edge', order: 2, initialExplosion: 7, position: { x: -3, z: 8 } },
      { ...field.enemies[0]!, id: 'outside', order: 3, initialExplosion: 9, position: { x: 3.01, z: 8 } });
    return startLabEncounter(field, owned);
  }

  it('먼 소환체와 분열체에도 같은 기폭과 확산을 적용하며 사망자와 부활 대기자는 건너뛴다', () => {
    const s = splash();
    const [center, summon, split] = s.enemies;
    Object.assign(summon!, { origin: 'summon', shield: 4, position: { x: -6, z: 13 } });
    Object.assign(split!, { origin: 'division', vulnerable: { percent: 25, remaining: 2 }, awaitingPlanning: true });
    s.enemies.push({ ...split!, id: 'pending', order: 4, hp: 0, explosionStack: 0, revivalPending: true, settledLife: 1 });
    center!.hp = 1;
    const result = volley(['dispersal', 'copy'], {}, s);
    expect(result.shots[0]!.explosion?.hits.map(({ lane, hit }) => [lane, hit.damage, hit.absorbed])).toEqual([[1, 10, 4], [2, 13, 0]]);
    expect(result.shots[0]!.stackGrants).toEqual([{ lane: 1, amount: 5 }, { lane: 2, amount: 5 }]);
    expect(result.attacks[0]!.state.enemies.map(e => e.explosionStack)).toEqual([0, 12, 14, 0]);
    expect(result.shots[1]!.explosion?.power).toBe(12);
    expect(result.attacks[1]!.state.enemies.map(e => e.explosionStack)).toEqual([0, 14, 19, 0]);
    expect(result.end.stats.damage.explosion).toBe(10 + 13 + 12 + 15);
  });

  it('취약탄과 복제탄은 직접 타격 없이 전장 전체에 기폭한 뒤 중심의 취약 시간을 누적한다', () => {
    const s = splash();
    const result = volley(['vulnerability', 'copy'], {}, s);
    expect(result.shots.map(shot => shot.hits)).toEqual([[], []]);
    expect(result.shots[0]!.explosion?.hits.map(h => [h.lane, h.hit.damage])).toEqual([[0, 10], [1, 10], [2, 10]]);
    expect(result.attacks[0]!.state.enemies.map(e => [e.hp, e.explosionStack, e.vulnerable])).toEqual([
      [490, 9, { percent: 25, remaining: 2 }], [490, 7, null], [490, 9, null],
    ]);
    expect(result.shots[1]!.explosion?.hits.map(h => h.hit.damage)).toEqual([11, 9, 9]);
    expect(result.end.enemies[0]!.vulnerable).toEqual({ percent: 25, remaining: 3 });
    expect(volley(['copy', 'insulate_round'], {}, s).end.enemies[0]!.explosionStack).toBe(10);
    s.enemies[0]!.shield = 8;
    expect(volley(['vulnerability'], {}, s).shots[0]!.explosion?.hits[0]?.hit).toMatchObject({ absorbed: 8, removed: 2 });
    s.enemies[0]!.hp = 1;
    expect(volley(['split_round'], {}, s).shots[0]!.explosion?.hits.map(h => h.lane)).toEqual([1, 2]);
  });

  it.each([
    ['standard', {}, 39], ['residual', {}, 40],
    ['standard', { rail: 'infraredAimingModule' }, 28], ['residual', { rail: 'infraredAimingModule' }, 33],
  ] as const)('폭발치 40에서 %s 및 부착물 %j의 잔량은 %i다', (round, gear, remaining) => {
    const s = start();
    s.enemies[0]!.explosionStack = 40;
    const result = 'rail' in gear ? v12Volley([round], gear, s) : round === 'residual'
      ? volley([round], gear, { ...s, remainingAmmo: { ...s.remainingAmmo, residual: 5 }, ownedAmmo: { ...s.ownedAmmo, residual: 5 } }, 'v17')
      : volley([round], gear, s);
    expect(result.end.enemies[0]!.explosionStack).toBe(remaining);
  });

  it('상태 전파는 가까운 생존 표적 한 명에게 중심의 상처와 기폭 잔여량을 전달한다', () => {
    const s = splash();
    s.enemies[0]!.wound = 7;
    const survivor = v12Volley(['bequest_round'], {}, s);
    expect(survivor.shots[0]!.inheritance).toEqual({ lane: 1, wound: 3, explosionStack: 2 });
    s.enemies[0]!.hp = 1;
    expect(v12Volley(['bequest_round'], {}, s).shots[0]!.inheritance).toEqual({ lane: 1, wound: 7, explosionStack: 5 });
    s.enemies[1]!.hp = 1;
    expect(v12Volley(['bequest_round'], {}, s).shots[0]!.inheritance).toBeUndefined();
  });

  it('즉시 자원 소모와 기폭 뒤 새 상태의 순서를 지킨다', () => {
    const s = splash();
    s.weaponHeat = 25;
    s.enemies[0]!.wound = 7;
    const converted = volley(['transmute_round'], {}, s);
    expect(converted.shots[0]).toMatchObject({ convertedWound: 4, convertedStack: 12 });
    expect(converted.shots[0]!.hits[0]).toMatchObject({ modifiedDamage: 8, woundDamage: 3 });
    expect(converted.shots[0]!.explosion?.hits[0]?.hit.woundDamage).toBe(0);
    expect(converted.attacks[0]!.state.enemies[0]).toMatchObject({ wound: 3, explosionStack: 21 });
    const vent = volley(['vent_round', 'copy', 'copy'], {}, s);
    expect(vent.shots.map(shot => [shot.spentHeat, shot.heatBefore, shot.directBases[0]!.adjusted]))
      .toEqual([[20, 5, 28], [5, 0, 13], [0, 0, 8]]);
    const spread = volley(['dispersal'], {}, s);
    expect(spread.attacks[0]!.state.enemies.map(e => e.explosionStack)).toEqual([12, 12, 14]);
  });

  it('유효 타격 수와 전이 이력은 대상별이며 레일은 고유율에 포함되지 않는다', () => {
    const s = splash();
    const multi = v12Volley(['split_round', 'convergence_round'], {}, s);
    expect(multi.shots[0]!.explosion?.hits).toHaveLength(2);
    expect(multi.shots[1]!.bonus).toBe(6);
    const pulse = v12Volley(['pulse_round', 'standard', 'standard'], { rail: 'tacticalLight' }, s);
    expect(pulse.shots.flatMap(r => r.hits).map(h => [h.ownTransferBps, h.appliedTransferBps]))
      .toEqual([[2000, 0], [2000, 3000], [0, 3000], [0, 0]]);
    expect(pulse.end.enemies.map(e => e.previousQualifyingHit)).toEqual([null, null, null]);
    const target = { ...s.enemies[1]!, vulnerable: { percent: 25, remaining: 2 } };
    const first = resolveDamage(target, 'standard', 8)!;
    const second = resolveDamage(first.state, 'standard', 8, 0, new AttachmentEffects({ rail: 'laserLightModule' }, 'v12'))!;
    expect(second.hit).toMatchObject({ ownTransferBps: 0, appliedTransferBps: 2000, impactBonus: 3, damage: 13 });
    expect(resolveDamage(target, 'standard', 8, 0, new AttachmentEffects({ rail: 'laserLightModule' }, 'v12'))!.hit.impactBonus).toBe(0);
  });

  it('총열의 처치·다단 범위, 중량 총열 동률, 연사 그립의 실제 탄종을 구분한다', () => {
    expect(bases(volley(['standard', 'split_round'], { barrel: 'lightweightBarrel' }))).toEqual([[6], [3, 3, 3]]);
    expect(bases(volley(['standard', 'split_round'], { barrel: 'extendedBarrel' }))).toEqual([[6], [3, 3, 3]]);
    expect(bases(volley(['standard', 'split_round'], { barrel: 'matchBarrel' }))).toEqual([[6], [5, 5, 5]]);
    expect(bases(volley(['split_round', 'vulnerability'], { barrel: 'heavyBarrel' }))).toEqual([[3, 3, 3], []]);
    expect(highestDirectHit([2, 8, 8])).toBe(1);
    expect(bases(v12Volley(['lead_round', 'linked_round'], { barrel: 'heavyBarrel' }))).toEqual([[18, 6]]);
    expect(bases(volley(['reinforced', 'copy', 'copy', 'reinforced'], { grip: 'texturedGrip' }))).toEqual([[16], [16], [18], [16]]);
  });

  it('조준 장치가 만나는 턴·교전·체력 경계가 서로 다르다', () => {
    const red = start();
    red.enemies[0]!.hp = 253;
    expect(bases(volley(['split_round'], { optic: 'microRedDot' }, red))).toEqual([[3, 4, 4]]);
    const reflex = volley(['split_round'], { optic: 'reflexSight' });
    expect(bases(reflex)).toEqual([[7, 3, 3]]);
    expect(bases(volley(['split_round'], { optic: 'reflexSight' }, reflex.end))).toEqual([[3, 3, 3]]);
    const s = splash();
    s.enemies[0]!.hp = 1;
    const scope = volley(['standard', 'split_round'], { optic: 'pistolScope' }, s);
    expect(bases(scope)).toEqual([[9], [3, 3, 3]]);
    expect(bases(volley(['split_round'], { optic: 'pistolScope' }, scope.end))).toEqual([[6, 3, 3]]);
    expect(volley(['vulnerability'], { rail: 'laserSight', magazine: 'lightweightMagazine' }).shots[0])
      .toMatchObject({ appliedVulnerability: 35, vulnerabilityTurns: 2 });
  });

  it.each([
    ['tacticalMagazine', 4, 65, 30, 0.9], ['extendedMagazine', 5, 20, 30, 1.15],
    ['lightweightMagazine', 3, 85, 30, 0.8], ['openingExtendedMagazine', 6, 50, 30, 1],
  ] as const)('%s의 용량, 냉각, 상처 감소, 이동을 검증한다', (magazine, capacity, heat, wound, displacement) => {
    const s = start();
    s.weaponHeat = 95;
    s.enemies[0]!.wound = 40;
    const result = volley(['vulnerability'], { magazine }, s);
    expect(getMagazineCapacity({ magazine })).toBe(capacity);
    expect(result.end.weaponHeat).toBeCloseTo(heat);
    expect(result.end.enemies[0]!.wound).toBe(wound);
    expect(result.end.enemies[0]!.position.z).toBeCloseTo(8 - displacement);
    expect(getMagazineCapacity({ magazine }, undefined, 'm500')).toBe(4);
  });

  it('예열은 지원 첫 발에도 한 번 적용되고 보열·축열·변이는 턴 행동을 유지한다', () => {
    const gear = { muzzle: 'linearCompensator' } as const;
    const first = volley(['overheat_round', 'standard'], gear);
    expect(first.frames[0]).toMatchObject({ support: { heatBefore: 18, heatAfter: 38 } });
    expect(first.shots[0]!.heatAfter).toBe(66);
    expect(volley(['standard'], gear, first.end).shots[0]!.heatBefore).toBe(33);
    const cold = startLabEncounter(stage(), owned, undefined, 5, ['lowTemperature']);
    expect(volley(['standard'], { muzzle: 'compensator' }, cold).end.weaponHeat).toBe(11.5);
    const insulated = volley(['insulate_round'], { muzzle: 'compensator' }, cold);
    expect(insulated.end.weaponHeat).toBe(20);
    expect(insulated.end.enemies[0]!.aiStep).toBe(1);
  });

  it('선제 조준기, 예고, 접촉과 실제 행동이 같은 이동 거리를 사용한다', () => {
    const s = startLabEncounter(stage(), owned, undefined, 5);
    s.enemies[0]!.position.z = 1.05;
    const gear = { optic: 'openingSight', magazine: 'extendedMagazine' } as const;
    const percent = magazineMovementPercent(gear);
    expect(enemyThreat(s.enemies[0]!)).toBeUndefined();
    expect(runThreatForecast(s.arena, s.enemies, percent).get('e1')).toMatchObject({ inTurns: 1, threat: { kind: 'contact' } });
    expect(bases(volley(['split_round'], gear, s))).toEqual([[4, 4, 4]]);
    expect(volley(['split_round'], gear, s).end).toMatchObject({ phase: 'planning', playerHp: 3 });
    const artillery = { ...stage().enemies[0]!, archetype: 'artillery', overrides: { preparation: 1 } } as const;
    const ranged: LabEncounter = startLabEncounter({ ...stage(), enemies: [artillery] }, owned, undefined, 5);
    expect(bases(volley(['split_round'], gear, ranged))).toEqual([[3, 3, 3]]);
    ranged.enemies[0]!.aiStep = 1;
    expect(bases(volley(['split_round'], gear, ranged))).toEqual([[4, 4, 4]]);
    expect(movement(s.enemies[0]!, 'heavyAdvance', percent)).toBe(1);
    expect(movement({ ...s.enemies[0]!, archetype: 'pouncer' }, 'leap', percent)).toBeCloseTo(3.45);
    expect(movement({ ...s.enemies[0]!, archetype: 'rambeast' }, 'charge', percent)).toBeCloseTo(3.795);
  });
});
