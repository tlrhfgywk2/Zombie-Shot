import { isV14OrLater, type BalanceEra } from './previousAttachmentBalance';
import type { AttachmentSlot } from '../combat/types';

import { WEAPON_ORDER, type WeaponId } from './weaponDefinitions';
export type { WeaponId } from './weaponDefinitions';
export type AttachmentRarity = 'common' | 'advanced' | 'rare' | 'epic';
export const ATTACHMENT_RARITIES: readonly AttachmentRarity[] = ['common', 'advanced', 'rare', 'epic'];
export const ATTACHMENT_RARITY_NAMES: Record<AttachmentRarity, string> = {
  common: '일반', advanced: '고급', rare: '희귀', epic: '영웅',
};
export const ATTACHMENT_REWARD_WEIGHTS: Record<AttachmentRarity, number> = { common: 65, advanced: 35, rare: 5, epic: 0 };
export const ATTACHMENT_SLOT_ORDER: readonly AttachmentSlot[] = ['barrel', 'muzzle', 'magazine', 'optic', 'rail', 'grip'];
export const ATTACHMENT_SLOT_NAMES: Record<AttachmentSlot, string> = {
  barrel: '총열', muzzle: '총구', magazine: '탄창', optic: '조준 장치', rail: '전술 레일', grip: '손잡이',
};

export type HitCondition = 'first' | 'every' | 'single' | 'afterFirst' | 'firstMulti' | 'lastMulti' | 'matchingEnds'
  | 'edge' | 'firstAgainst' | 'repeatedTarget' | 'lowHealth' | 'highHealth' | 'consecutive'
  | 'alternating' | 'afterStatus' | 'copy' | 'firstInEncounter' | 'firstInTurn' | 'threatening' | 'lowHealthEachHit'
  | 'printedBase' | 'execution' | 'distant' | 'streak'
  | 'afterKill' | 'minimumBase' | 'multi' | 'second' | 'last' | 'odd' | 'even' | 'afterSupport' | 'distinct';

export type AttachmentModifier =
  | { kind: 'baseDamage'; condition: HitCondition; value: number; threshold?: number }
  | { kind: 'highestBaseDamagePercent'; value: number }
  | { kind: 'heatOnShot'; positions: readonly number[]; value: number }
  | { kind: 'heatOnAttack'; from: number; value: number }
  | { kind: 'standardBonus' | 'fractureStacks' | 'compressStacks' | 'rapidCharge' | 'chargeRate'
      | 'markStacks' | 'exhaustBonus' | 'returnChamber' | 'partialFlashPercent'
      | 'capacity' | 'openingCapacity' | 'soloAttackPercent' | 'reapplyPercent'
      | 'openingFlashPercent' | 'deathFlashPercent' | 'turnFlashPercent' | 'cooling' | 'openingHeat' | 'vulnerabilityPercent'
      | 'coolingRateBps' | 'woundLossRateBps' | 'movementPercent' | 'vulnerabilityTurns'
      | 'openingVulnerability' | 'turnVulnerability' | 'preventWoundDecay' | 'vulnerableStacks'
      | 'transferBps' | 'vulnerableTransferBps' | 'explosionConsumptionPercent' | 'inheritancePercent'; value: number };

function item<I extends string, R extends AttachmentRarity>(id: I, englishName: string, name: string, slot: AttachmentSlot, rarity: R,
  summary: string, ...modifiers: AttachmentModifier[]) {
  return { id, englishName, name, slot, rarity, summary, modifiers,
    compatibleWeapons: slot === 'magazine' ? WEAPON_ORDER.filter(w => w !== 'm500') : WEAPON_ORDER };
}

export const V11_ATTACHMENTS = {
  extendedBarrel: item('extendedBarrel', 'Extended Barrel', '연장 총열', 'barrel', 'advanced', '첫 직접 타격의 기본 피해 +2',
    { kind: 'baseDamage', condition: 'first', value: 2 }),
  matchBarrel: item('matchBarrel', 'Match Barrel', '정밀 총열', 'barrel', 'advanced', '모든 직접 타격의 기본 피해 +1',
    { kind: 'baseDamage', condition: 'every', value: 1 }),
  heavyBarrel: item('heavyBarrel', 'Heavy Barrel', '중량 총열', 'barrel', 'advanced', '기본 피해가 가장 높은 직접 타격의 기본 피해 +25% (소수점 올림)',
    { kind: 'highestBaseDamagePercent', value: 25 }),
  compensator: item('compensator', 'Compensator', '보정기', 'muzzle', 'common', '턴 종료 시 열 손실 7 감소',
    { kind: 'cooling', value: -7 }),
  muzzleBrake: item('muzzleBrake', 'Muzzle Brake', '제동기', 'muzzle', 'advanced', '매 턴 두 번째와 네 번째 발사 시 열 +5',
    { kind: 'heatOnShot', positions: [2, 4], value: 5 }),
  linearCompensator: item('linearCompensator', 'Linear Compensator', '선형 보정기', 'muzzle', 'advanced', '전투 첫 발사 직전 열 +18',
    { kind: 'openingHeat', value: 18 }),
  extendedMagazine: item('extendedMagazine', 'Extended Magazine', '확장 탄창', 'magazine', 'advanced', '탄창 용량 +1 · 모든 탄약의 첫 직접 타격 기본 피해 -1',
    { kind: 'capacity', value: 1 }, { kind: 'baseDamage', condition: 'first', value: -1 }),
  extraPowerSpringMagazine: item('extraPowerSpringMagazine', 'Extra-Power Spring Magazine', '강화 스프링 탄창', 'magazine', 'advanced', '두 발 이상 장전하고 양 끝 탄종이 같으면 마지막 탄의 첫 타격 +11',
    { kind: 'baseDamage', condition: 'matchingEnds', value: 11 }),
  lightweightMagazine: item('lightweightMagazine', 'Lightweight Magazine', '경량 탄창', 'magazine', 'advanced', '탄창 용량 -1 · 양 끝 탄의 첫 타격 +10 · 전투 시작 열 +10',
    { kind: 'capacity', value: -1 }, { kind: 'baseDamage', condition: 'edge', value: 10 }, { kind: 'openingHeat', value: 10 }),
  enhancedExtendedMagazine: item('enhancedExtendedMagazine', 'Enhanced Extended Magazine', '개량형 확장 탄창', 'magazine', 'rare', '탄창 용량 +1',
    { kind: 'capacity', value: 1 }),
  reflexSight: item('reflexSight', 'Reflex Sight', '리플렉스 사이트', 'optic', 'common', '매 턴 각 적에게 가하는 첫 직접 타격 +4',
    { kind: 'baseDamage', condition: 'firstAgainst', value: 4 }),
  pistolScope: item('pistolScope', 'Low-Power Pistol Scope', '저배율 권총 조준경', 'optic', 'advanced', '매 턴 같은 적을 향한 세 번째 발사부터 첫 타격 +3',
    { kind: 'baseDamage', condition: 'repeatedTarget', threshold: 3, value: 3 }),
  microRedDot: item('microRedDot', 'Micro Red Dot', '마이크로 레드닷', 'optic', 'common', '남은 체력 50% 이하 표적에 첫 타격 +3',
    { kind: 'baseDamage', condition: 'lowHealth', threshold: 50, value: 3 }),
  adjustableIronSight: item('adjustableIronSight', 'Adjustable Iron Sight', '조절식 가늠자', 'optic', 'common', '남은 체력 80% 이상 표적에 첫 타격 +4',
    { kind: 'baseDamage', condition: 'highHealth', threshold: 80, value: 4 }),
  laserSight: item('laserSight', 'Laser Sight', '레이저 사이트', 'rail', 'common', '부여하는 취약 증폭률 +10%p',
    { kind: 'vulnerabilityPercent', value: 10 }),
  tacticalLight: item('tacticalLight', 'Tactical Light', '전술 조명', 'rail', 'common', '충격 전이 발동 시 전이율 +10%p',
    { kind: 'transferBps', value: 1000 }),
  laserLightModule: item('laserLightModule', 'Laser-Light Module', '레이저·조명 모듈', 'rail', 'advanced', '취약한 적에게 충격 전이율 +20%p · 일반 타격도 전이',
    { kind: 'vulnerableTransferBps', value: 2000 }),
  infraredAimingModule: item('infraredAimingModule', 'Infrared Aiming Module', '적외선 조준 모듈', 'rail', 'advanced', '기폭 후 폭발치 소모율 −20%p',
    { kind: 'explosionConsumptionPercent', value: -20 }),
  texturedGrip: item('texturedGrip', 'Textured Grip', '텍스처 그립', 'grip', 'common', '직전과 같은 탄종이면 첫 타격 +3',
    { kind: 'baseDamage', condition: 'consecutive', value: 3 }),
  ergonomicGrip: item('ergonomicGrip', 'Ergonomic Grip', '인체공학 그립', 'grip', 'advanced', '후속·중계탄 계승률 +15%p · 복제탄 첫 타격 +3',
    { kind: 'inheritancePercent', value: 15 }, { kind: 'baseDamage', condition: 'copy', value: 3 }),
  rubberGrip: item('rubberGrip', 'Rubber Grip', '고무 그립', 'grip', 'common', '앞서 발사한 탄종을 다른 탄종 직후에 발사하면 첫 타격 +4',
    { kind: 'baseDamage', condition: 'alternating', value: 4 }),
  slimGrip: item('slimGrip', 'Slim Grip', '슬림 그립', 'grip', 'common', '상처·취약·폭발치 부여 또는 지원 발동 직후 첫 타격 +4',
    { kind: 'baseDamage', condition: 'afterStatus', value: 4 }),
};
export const RETIRED_ATTACHMENTS = ['extraPowerSpringMagazine', 'adjustableIronSight', 'ergonomicGrip', 'rubberGrip', 'slimGrip',
  'tacticalLight', 'laserLightModule', 'infraredAimingModule'] as const;

const sharedAttachments = {
  lightweightBarrel: item('lightweightBarrel', 'Lightweight Barrel', '경량 총열', 'barrel', 'common', '단일 타격 피해 +1',
    { kind: 'baseDamage', condition: 'single', value: 1 }),
  extendedBarrel: item('extendedBarrel', 'Extended Barrel', '연장 총열', 'barrel', 'advanced', '단일 타격 피해 +3',
    { kind: 'baseDamage', condition: 'single', value: 3 }),
  matchBarrel: V11_ATTACHMENTS.matchBarrel,
  heavyBarrel: item('heavyBarrel', 'Heavy Barrel', '중량 총열', 'barrel', 'rare', '기본 피해가 가장 높은 직접 타격의 기본 피해 +50% (올림)',
    { kind: 'highestBaseDamagePercent', value: 50 }),
  compensator: item('compensator', 'Heat-Retaining Compensator', '보열 보정기', 'muzzle', 'common', '턴 종료 시 열 손실 5 감소',
    { kind: 'cooling', value: -5 }),
  muzzleBrake: item('muzzleBrake', 'Sustained-Fire Heater', '연속 가열기', 'muzzle', 'advanced', '매 턴 세 번째 공격탄부터 실제 사격 후 열 +5',
    { kind: 'heatOnAttack', from: 3, value: 5 }),
  linearCompensator: item('linearCompensator', 'Preheating Compensator', '예열 보정기', 'muzzle', 'advanced', '교전 첫 발사 직전 열 +18',
    { kind: 'openingHeat', value: 18 }),
  tacticalMagazine: item('tacticalMagazine', 'Tactical Magazine', '전술 탄창', 'magazine', 'common', '열·상처 감소율 47.5% · 접근·돌진·도약 거리 −5%',
    { kind: 'coolingRateBps', value: -250 }, { kind: 'woundLossRateBps', value: -250 }, { kind: 'movementPercent', value: -5 }),
  extendedMagazine: item('extendedMagazine', 'Extended Magazine', '확장 탄창', 'magazine', 'advanced', '용량 +1 · 열·상처 감소율 60% · 접근·돌진·도약 거리 +10%',
    { kind: 'capacity', value: 1 }, { kind: 'coolingRateBps', value: 1000 }, { kind: 'woundLossRateBps', value: 1000 },
    { kind: 'movementPercent', value: 10 }),
  lightweightMagazine: item('lightweightMagazine', 'Lightweight Magazine', '경량 탄창', 'magazine', 'advanced', '용량 −1 · 열·상처 감소율 40% · 접근·돌진·도약 거리 −10% · 취약 +1턴',
    { kind: 'capacity', value: -1 }, { kind: 'coolingRateBps', value: -1000 }, { kind: 'woundLossRateBps', value: -1000 },
    { kind: 'movementPercent', value: -10 }, { kind: 'vulnerabilityTurns', value: 1 }),
  enhancedExtendedMagazine: item('enhancedExtendedMagazine', 'Enhanced Extended Magazine', '개량형 확장 탄창', 'magazine', 'rare', '용량 +1 · 열·상처 감소율 55%',
    { kind: 'capacity', value: 1 }, { kind: 'coolingRateBps', value: 500 }, { kind: 'woundLossRateBps', value: 500 }),
  reflexSight: item('reflexSight', 'Reflex Sight', '리플렉스 사이트', 'optic', 'common', '교전 중 감염체별 최초 직접 타격 피해 +4',
    { kind: 'baseDamage', condition: 'firstInEncounter', value: 4 }),
  openingSight: item('openingSight', 'Opening Sight', '선제 조준기', 'optic', 'common', '이번 턴 공격 행동을 할 표적에 타격마다 피해 +1',
    { kind: 'baseDamage', condition: 'threatening', value: 1 }),
  microRedDot: item('microRedDot', 'Red Dot', '레드닷', 'optic', 'advanced', '남은 체력이 50% 이하인 표적에 타격마다 피해 +1',
    { kind: 'baseDamage', condition: 'lowHealthEachHit', threshold: 50, value: 1 }),
  pistolScope: item('pistolScope', 'Low-Power Pistol Scope', '저배율 권총 조준경', 'optic', 'advanced', '매 턴 최초 직접 타격 피해 +3',
    { kind: 'baseDamage', condition: 'firstInTurn', value: 3 }),
};

export const V12_ATTACHMENTS = {
  ...sharedAttachments,
  laserSight: V11_ATTACHMENTS.laserSight,
  tacticalLight: item('tacticalLight', 'Transfer Amplification Module', '전이 증폭 모듈', 'rail', 'common', '충격 전이 발동 시 전이율 +10%p',
    { kind: 'transferBps', value: 1000 }),
  laserLightModule: item('laserLightModule', 'Weakness Conduction Module', '약점 전도 모듈', 'rail', 'advanced', '취약한 적에게 충격 전이율 +20%p · 일반 타격도 전이',
    { kind: 'vulnerableTransferBps', value: 2000 }),
  infraredAimingModule: item('infraredAimingModule', 'Detonation Control Module', '기폭 제어 모듈', 'rail', 'advanced', '기폭 후 폭발치 소모율 −20%p',
    { kind: 'explosionConsumptionPercent', value: -20 }),
  texturedGrip: item('texturedGrip', 'Consecutive-Fire Grip', '연사 그립', 'grip', 'common', '직전에 실제 발사한 탄과 탄종이 같으면 첫 타격 피해 +1',
    { kind: 'baseDamage', condition: 'consecutive', value: 1 }),
};
export const V13_ATTACHMENTS = {
  ...sharedAttachments,
  laserSight: item('laserSight', '1mW Laser Sight', '1mW 레이저 사이트', 'rail', 'common', '부여하는 취약 증폭률 +10%p',
    { kind: 'vulnerabilityPercent', value: 10 }),
  tacticalFlashlight: item('tacticalFlashlight', 'Tactical Flashlight', '전술 손전등', 'rail', 'common', '교전 시작 시 모든 감염체에게 취약 1턴',
    { kind: 'openingVulnerability', value: 1 }),
  highPowerLaserSight: item('highPowerLaserSight', '5mW Laser Sight', '5mW 레이저 사이트', 'rail', 'advanced', '부여하는 취약 증폭률 +20%p',
    { kind: 'vulnerabilityPercent', value: 20 }),
  highIntensityFlashlight: item('highIntensityFlashlight', 'High-Intensity Flashlight', '고광량 손전등', 'rail', 'advanced', '교전 시작 시 모든 감염체에게 취약 2턴',
    { kind: 'openingVulnerability', value: 2 }),
  uvFlashlight: item('uvFlashlight', 'UV Flashlight', '자외선 손전등', 'rail', 'advanced', '취약한 감염체의 상처 감소 방지',
    { kind: 'preventWoundDecay', value: 1 }),
  irFlashlight: item('irFlashlight', 'IR Flashlight', '적외선 손전등', 'rail', 'advanced', '취약한 감염체에 고유 폭발치 부여 시 +2 · 인접 대상별 판정',
    { kind: 'vulnerableStacks', value: 2 }),
  focusedFlashlight: item('focusedFlashlight', 'Focused Flashlight', '집광 손전등', 'rail', 'rare', '매 턴 시작 시 가장 가까운 감염체에게 취약 1턴',
    { kind: 'turnVulnerability', value: 1 }),
  texturedGrip: item('texturedGrip', 'Consecutive-Fire Grip', '연사 그립', 'grip', 'common', '직전에 발사한 탄과 같은 탄종이면 첫 타격 +2',
    { kind: 'baseDamage', condition: 'consecutive', value: 2 }),
  secondRoundGrip: item('secondRoundGrip', 'Rubber Grip', '고무 그립', 'grip', 'common', '두 번째 탄약의 첫 타격 +4',
    { kind: 'baseDamage', condition: 'second', value: 4 }),
  lastRoundGrip: item('lastRoundGrip', 'Ergonomic Grip', '인체공학 그립', 'grip', 'common', '마지막으로 장전한 탄약의 첫 타격 +4',
    { kind: 'baseDamage', condition: 'last', value: 4 }),
  lightweightGrip: item('lightweightGrip', 'Lightweight Grip', '경량 그립', 'grip', 'advanced', '홀수 번째 탄약의 첫 타격 +3',
    { kind: 'baseDamage', condition: 'odd', value: 3 }),
  heavyGrip: item('heavyGrip', 'Heavy Grip', '중량 그립', 'grip', 'advanced', '짝수 번째 탄약의 첫 타격 +3',
    { kind: 'baseDamage', condition: 'even', value: 3 }),
  tacticalGrip: item('tacticalGrip', 'Tactical Grip', '전술 그립', 'grip', 'advanced', '지원탄 바로 다음 탄약의 첫 타격 +5',
    { kind: 'baseDamage', condition: 'afterSupport', value: 5 }),
  customGrip: item('customGrip', 'Custom Grip', '맞춤형 그립', 'grip', 'rare', '장전한 탄종이 모두 다르면 각 공격탄의 첫 타격 +4',
    { kind: 'baseDamage', condition: 'distinct', value: 4 }),
};

export type AttachmentLevels = Partial<Record<AttachmentId, number>>;

// 변하는 수치와 고정 조건을 분리한다. 보열 보정기만 손실량에서 빼는 음수다.
function scalable<I extends string, R extends AttachmentRarity>(source: { id: I; englishName: string; name: string; slot: AttachmentSlot; rarity: R },
  modifier: AttachmentModifier, step: number, describe: (value: number) => string) {
  const { id, englishName, name, slot, rarity } = source;
  return { ...item(id, englishName, name, slot, rarity, describe(modifier.value), modifier), step, describe };
}
const prior = V13_ATTACHMENTS;
const v14LightweightBarrel = scalable(prior.lightweightBarrel, { kind: 'baseDamage', condition: 'single', value: 2 }, 1,
  n => `단일 타격 피해 +${n}`);
export const V27_ATTACHMENTS = {
  lightweightBarrel: scalable(prior.lightweightBarrel, { kind: 'baseDamage', condition: 'afterKill', value: 6 }, 3,
    n => `공격탄으로 감염체 처치 시(한 발당 1회) 같은 턴의 다음 공격탄 첫 타격 피해 +${n}`),
  extendedBarrel: scalable(prior.extendedBarrel, { kind: 'baseDamage', condition: 'minimumBase', threshold: 10, value: 4 }, 2,
    n => `기본 피해 10 이상인 타격마다 피해 +${n}`),
  matchBarrel: scalable(prior.matchBarrel, { kind: 'baseDamage', condition: 'multi', value: 2 }, 1,
    n => `다단 타격마다 피해 +${n}`),
  heavyBarrel: scalable(prior.heavyBarrel, { kind: 'soloAttackPercent', value: 100 }, 10,
    n => `공격탄이 1발뿐이면 첫 타격 기본 피해 +${n}%`),
  compensator: scalable(prior.compensator, { kind: 'cooling', value: -5 }, -3, n => `턴 종료 시 열 손실 ${-n} 감소`),
  muzzleBrake: scalable(prior.muzzleBrake, { kind: 'heatOnAttack', from: 3, value: 5 }, 2,
    n => `매 턴 세 번째 공격탄부터 사격 후 열 +${n}`),
  linearCompensator: scalable(prior.linearCompensator, { kind: 'openingHeat', value: 18 }, 6, n => `교전 첫 발사 직전 열 +${n}`),
  tacticalMagazine: item('tacticalMagazine', 'Tactical Magazine', '전술 탄창', 'magazine', 'common', '냉각률 35% · 감염체 기동력 −10% (성채수 강습 제외) · 강화 불가',
    { kind: 'coolingRateBps', value: -1500 }, { kind: 'movementPercent', value: -10 }),
  extendedMagazine: item('extendedMagazine', 'Extended Magazine', '확장 탄창', 'magazine', 'advanced', '용량 +1 · 냉각률 80% · 감염체 기동력 +15% (성채수 강습 제외) · 강화 불가',
    { kind: 'capacity', value: 1 }, { kind: 'coolingRateBps', value: 3000 }, { kind: 'movementPercent', value: 15 }),
  lightweightMagazine: item('lightweightMagazine', 'Lightweight Magazine', '경량 탄창', 'magazine', 'advanced', '용량 −1 · 냉각률 15% · 감염체 기동력 −20% (성채수 강습 제외) · 강화 불가',
    { kind: 'capacity', value: -1 }, { kind: 'coolingRateBps', value: -3500 }, { kind: 'movementPercent', value: -20 }),
  openingExtendedMagazine: item('openingExtendedMagazine', 'Opening Extended Magazine', '초동 확장 탄창', 'magazine', 'rare',
    '첫 턴 용량 +2 · 드로우 +2 · 강화 불가', { kind: 'openingCapacity', value: 2 }),
  reflexSight: scalable(prior.reflexSight, { kind: 'baseDamage', condition: 'firstInEncounter', value: 4 }, 3,
    n => `교전 중 감염체별 최초 직접 타격 피해 +${n}`),
  openingSight: scalable(prior.openingSight, { kind: 'baseDamage', condition: 'threatening', value: 1 }, 1,
    n => `이번 턴 공격할 감염체에 타격마다 피해 +${n}`),
  microRedDot: scalable(prior.microRedDot, { kind: 'baseDamage', condition: 'lowHealthEachHit', threshold: 50, value: 1 }, 1,
    n => `체력 50% 이하 감염체에 타격마다 피해 +${n}`),
  pistolScope: scalable(prior.pistolScope, { kind: 'baseDamage', condition: 'firstInTurn', value: 3 }, 2,
    n => `매 턴 최초 직접 타격 피해 +${n}`),
  laserSight: scalable(prior.laserSight, { kind: 'vulnerabilityPercent', value: 10 }, 5, n => `취약 증폭률 +${n}%p`),
  tacticalFlashlight: scalable(prior.tacticalFlashlight, { kind: 'openingFlashPercent', value: 25 }, 8,
    n => `교전 시작 시 모든 감염체에게 취약 ${n}% 1턴`),
  highPowerLaserSight: scalable(prior.highPowerLaserSight, { kind: 'reapplyPercent', value: 10 }, 3,
    n => `취약이 끝날 때까지 재부여마다 증폭률 +${n}%p`),
  highIntensityFlashlight: scalable(prior.highIntensityFlashlight, { kind: 'deathFlashPercent', value: 25 }, 6,
    n => `감염체 사망 시 다른 생존 감염체에게 취약 ${n}% 1턴`),
  focusedFlashlight: scalable(prior.focusedFlashlight, { kind: 'turnFlashPercent', value: 25 }, 4,
    n => `매 턴 가장 가까운 감염체에게 취약 ${n}% 1턴`),
  texturedGrip: scalable(prior.texturedGrip, { kind: 'baseDamage', condition: 'consecutive', value: 2 }, 1,
    n => `같은 탄종 연속 발사 시 첫 타격 +${n}`),
  secondRoundGrip: scalable(prior.secondRoundGrip, { kind: 'baseDamage', condition: 'second', value: 5 }, 3,
    n => `두 번째 탄약 첫 타격 +${n}`),
  lastRoundGrip: scalable(prior.lastRoundGrip, { kind: 'baseDamage', condition: 'last', value: 4 }, 3,
    n => `마지막 탄약 첫 타격 +${n}`),
  lightweightGrip: scalable(prior.lightweightGrip, { kind: 'baseDamage', condition: 'odd', value: 3 }, 1,
    n => `홀수 번째 탄약 첫 타격 +${n}`),
  heavyGrip: scalable(prior.heavyGrip, { kind: 'baseDamage', condition: 'even', value: 3 }, 1,
    n => `짝수 번째 탄약 첫 타격 +${n}`),
  tacticalGrip: scalable(prior.tacticalGrip, { kind: 'baseDamage', condition: 'afterSupport', value: 5 }, 3,
    n => `지원탄 바로 다음 탄약 첫 타격 +${n}`),
  customGrip: scalable(prior.customGrip, { kind: 'baseDamage', condition: 'distinct', value: 4 }, 1,
    n => `모두 다른 탄종이면 각 공격탄 첫 타격 +${n}`),
};

// 기존 작전의 상점 진열은 설명까지 원장과 일치해야 한다. 수치·추첨 순서는 공유한다.
const meterAttachments = {
  ...V27_ATTACHMENTS,
  tacticalMagazine: { ...V27_ATTACHMENTS.tacticalMagazine, summary: '냉각률 35% · 적 이동 −10% · 강화 불가' },
  extendedMagazine: { ...V27_ATTACHMENTS.extendedMagazine, summary: '용량 +1 · 냉각률 80% · 적 이동 +15% · 강화 불가' },
  lightweightMagazine: { ...V27_ATTACHMENTS.lightweightMagazine, summary: '용량 −1 · 냉각률 15% · 적 이동 −20% · 강화 불가' },
  openingExtendedMagazine: { ...V27_ATTACHMENTS.openingExtendedMagazine, summary: '교전 첫 턴만 용량 +2 · 냉각률 50% · 적 이동 기본 · 강화 불가' },
};


// 판본 14~27의 키 순서·설명·강화 규칙을 그대로 보존한다.
export type V27AttachmentId = keyof typeof V27_ATTACHMENTS;
export const V27_ATTACHMENT_ORDER = Object.keys(V27_ATTACHMENTS) as V27AttachmentId[];
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- 세 그립을 제외한 기존 순서와 나머지 키의 정확한 타입을 유지한다.
const retained = (({ secondRoundGrip, lightweightGrip, heavyGrip, ...rest }) => rest)(V27_ATTACHMENTS);
export const ATTACHMENT_DEFINITIONS = {
  ...retained,
  extendedBarrel: scalable(prior.extendedBarrel, { kind: 'baseDamage', condition: 'printedBase', threshold: 10, value: 5 }, 2,
    n => `보정 전 기본 직격이 10 이상인 타격마다 +${n}`),
  matchBarrel: scalable(prior.matchBarrel, { kind: 'baseDamage', condition: 'multi', value: 2 }, 1,
    n => `다단 직격의 각 타격 +${n} · 속사 포함`),
  heavyBarrel: scalable({ ...prior.heavyBarrel, rarity: 'advanced' }, { kind: 'soloAttackPercent', value: 100 }, 10,
    n => `공격탄 1발이면 첫 직격 +${n}%, 2발이면 첫 직격 한 번만 +${n / 2 - 25}%`),
  microRedDot: scalable(prior.microRedDot, { kind: 'baseDamage', condition: 'execution', threshold: 30, value: 2 }, 1,
    n => `격발 전 체력 30% 이하인 주 표적에 첫 직격 +${n} · 그 발로 처치 시 다음 손 뽑기 +1`),
  pistolScope: scalable(prior.pistolScope, { kind: 'baseDamage', condition: 'distant', threshold: 6, value: 2 }, 1,
    n => `6칸 이상 첫 직격 +${n} · 그중 이번 턴에 밀어낸 적은 추가 +${n + 1}`),
  highPowerLaserSight: scalable(prior.highPowerLaserSight, { kind: 'reapplyPercent', value: 15 }, 5,
    n => `취약이 끝날 때까지 재부여마다 증폭률 +${n}%p`),
  focusedFlashlight: scalable(prior.focusedFlashlight, { kind: 'partialFlashPercent', value: 25 }, 4,
    n => `정규 탄창을 일부만 채워 사격 시 첫 표적에게 발사 전 취약 ${n}% 1턴`),
  texturedGrip: scalable(prior.texturedGrip, { kind: 'baseDamage', condition: 'streak', value: 2 }, 1,
    n => `같은 탄종이 이어지면 앞선 연속 1발당 첫 직격 +${n}`),
  standardBarrel: item('standardBarrel', 'Service Barrel', '제식 총열', 'barrel', 'common',
    '작전 덱 표준탄 3발당 표준탄 첫 직격 +1 · 복제 제외', { kind: 'standardBonus', value: 1 }),
  fractureBarrel: scalable({ id: 'fractureBarrel', englishName: 'Fracture Barrel', name: '파쇄 총열', slot: 'barrel', rarity: 'advanced' },
    { kind: 'fractureStacks', value: 2 }, 1, n => `다단으로 상처 1 소모 시 기폭 후 생존한 적에게 폭발치 +${n}`),
  compressionDetonator: item('compressionDetonator', 'Compression Detonator', '압축 기폭기', 'muzzle', 'advanced',
    '끝 발 기폭 시 기존 폭발치 전부 소모 · 중심 피해 2배 · 기폭 개조 제외', { kind: 'compressStacks', value: 2 }),
  rapidCharger: item('rapidCharger', 'Rapid Charger', '급속 충전기', 'muzzle', 'advanced',
    '즉시 충격 충전량 2배 · 이 충전으로는 턴당 획득량 증가 없음', { kind: 'rapidCharge', value: 2 }),
  capacitorCoil: item('capacitorCoil', 'Capacitor Coil', '축전 코일', 'muzzle', 'advanced',
    '즉시 충전 대신 충전 1회마다 턴당 충격 획득량 +2', { kind: 'chargeRate', value: 2 }),
  targetDesignator: scalable({ id: 'targetDesignator', englishName: 'Target Designator', name: '표적 지시기', slot: 'rail', rarity: 'advanced' },
    { kind: 'markStacks', value: 3 }, 1, n => `저지탄·유인탄의 주 표적에 폭발치 +${n} · 그 발로 적 이동 시 추가 +2`),
  burnGrip: scalable({ id: 'burnGrip', englishName: 'Burn Grip', name: '소각 그립', slot: 'grip', rarity: 'advanced' },
    { kind: 'exhaustBonus', value: 6 }, 2, n => `끝 발 표준탄은 이번 교전에서 소진 · 소진되는 실탄 첫 직격 +${n}`),
  returnGrip: item('returnGrip', 'Return Grip', '회송 그립', 'grip', 'advanced',
    '약실에서 발사·사용한 실탄을 다음 손에 보존 · 소진 우선', { kind: 'returnChamber', value: 1 }),
};

export type CurrentAttachmentId = keyof typeof ATTACHMENT_DEFINITIONS;
export const isCurrentAttachment = (id: unknown): id is CurrentAttachmentId =>
  typeof id === 'string' && Object.hasOwn(ATTACHMENT_DEFINITIONS, id);
export const isV27Attachment = (id: unknown): id is V27AttachmentId =>
  typeof id === 'string' && Object.hasOwn(V27_ATTACHMENTS, id);

export function canUpgrade(id: unknown, era: BalanceEra = 'v28'): id is CurrentAttachmentId | V27AttachmentId {
  if (era === 'v28') return isCurrentAttachment(id) && 'step' in ATTACHMENT_DEFINITIONS[id];
  return isV14OrLater(era) && isV27Attachment(id) && 'step' in V27_ATTACHMENTS[id];
}

function endlessAttachment(id: AttachmentId, era: BalanceEra, grid: boolean) {
  if (era === 'v28') return isCurrentAttachment(id) ? ATTACHMENT_DEFINITIONS[id] : undefined;
  if (!isV27Attachment(id)) return;
  if (grid) return V27_ATTACHMENTS[id];
  return era === 'v14' && id === 'lightweightBarrel' ? v14LightweightBarrel : meterAttachments[id];
}

export function resolvedAttachment(id: AttachmentId, levels?: AttachmentLevels, era: BalanceEra = 'current', grid = false) {
  if (!isV14OrLater(era)) return attachmentDefinition(id, era);
  const base = endlessAttachment(id, era, grid);
  const level = levels?.[id] ?? 0;
  if (!base || !('step' in base) || !Number.isSafeInteger(level) || level <= 0) return base;
  const mod = base.modifiers[0]!;
  const value = mod.value + base.step * level;
  return { ...base, modifiers: [{ ...mod, value }], summary: base.describe(value) };
}

export function equipmentName(id: AttachmentId, levels?: AttachmentLevels, era: BalanceEra = 'current') {
  const name = attachmentDefinition(id, era)!.name;
  return isV14OrLater(era) && canUpgrade(id, era) ? name + ' +' + (levels?.[id] ?? 0) : name;
}

export type V11AttachmentId = keyof typeof V11_ATTACHMENTS;
export type AttachmentId = CurrentAttachmentId | keyof typeof V13_ATTACHMENTS | V11AttachmentId;
export function v11Attachment(id: AttachmentId) {
  if (!Object.hasOwn(V11_ATTACHMENTS, id)) throw new RangeError('이전 장비 ID를 확인하세요.');
  return V11_ATTACHMENTS[id as V11AttachmentId];
}
export const ATTACHMENT_ORDER = Object.keys(ATTACHMENT_DEFINITIONS) as CurrentAttachmentId[];
export const V11_ATTACHMENT_ORDER = Object.keys(V11_ATTACHMENTS) as (keyof typeof V11_ATTACHMENTS)[];
const v13Order = Object.keys(V13_ATTACHMENTS) as (keyof typeof V13_ATTACHMENTS)[];
const v12Order = Object.keys(V12_ATTACHMENTS) as (keyof typeof V12_ATTACHMENTS)[];
export const attachmentOrder = (era: BalanceEra): readonly AttachmentId[] =>
  era === 'v28' ? ATTACHMENT_ORDER : isV14OrLater(era) ? V27_ATTACHMENT_ORDER : era === 'v13' ? v13Order : era === 'v12' ? v12Order : V11_ATTACHMENT_ORDER;
export const KNOWN_ATTACHMENTS = { ...V11_ATTACHMENTS, ...V12_ATTACHMENTS, ...V13_ATTACHMENTS, ...meterAttachments, ...ATTACHMENT_DEFINITIONS };
export function attachmentDefinition(id: AttachmentId, era: BalanceEra = 'current', grid = false) {
  if (isV14OrLater(era)) return endlessAttachment(id, era, grid);
  if (era === 'v13') return Object.hasOwn(V13_ATTACHMENTS, id) ? V13_ATTACHMENTS[id as keyof typeof V13_ATTACHMENTS] : undefined;
  if (era === 'v12') return Object.hasOwn(V12_ATTACHMENTS, id) ? V12_ATTACHMENTS[id as keyof typeof V12_ATTACHMENTS] : undefined;
  return Object.hasOwn(V11_ATTACHMENTS, id) ? V11_ATTACHMENTS[id as keyof typeof V11_ATTACHMENTS] : undefined;
}
export const isAttachmentCompatible = (id: AttachmentId, weapon: WeaponId, slot?: AttachmentSlot, era: BalanceEra = 'current'): boolean => {
  const entry = attachmentDefinition(id, era);
  return !!entry && entry.compatibleWeapons.includes(weapon) && (!slot || entry.slot === slot);
};
export type AttachmentSlots = Partial<Record<AttachmentSlot, AttachmentId>>;
export type LoadoutSnapshot = AttachmentSlots & { levels?: AttachmentLevels };
export const DEFAULT_LOADOUT: LoadoutSnapshot = {};
