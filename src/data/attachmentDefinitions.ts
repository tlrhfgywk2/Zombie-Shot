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
  | 'alternating' | 'afterStatus' | 'copy';

export type AttachmentModifier =
  | { kind: 'baseDamage'; condition: HitCondition; value: number; threshold?: number }
  | { kind: 'highestBaseDamagePercent'; value: number }
  | { kind: 'heatOnShot'; positions: readonly number[]; value: number }
  | { kind: 'capacity' | 'cooling' | 'openingHeat' | 'vulnerabilityPercent'
      | 'transferBps' | 'vulnerableTransferBps' | 'explosionConsumptionPercent' | 'inheritancePercent'; value: number };

function item<I extends string, R extends AttachmentRarity>(id: I, englishName: string, name: string, slot: AttachmentSlot, rarity: R,
  summary: string, ...modifiers: AttachmentModifier[]) {
  return { id, englishName, name, slot, rarity, summary, modifiers,
    compatibleWeapons: slot === 'magazine' ? WEAPON_ORDER.filter(w => w !== 'm500') : WEAPON_ORDER };
}

export const ATTACHMENT_DEFINITIONS = {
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
export type AttachmentId = keyof typeof ATTACHMENT_DEFINITIONS;
export const ATTACHMENT_ORDER = Object.keys(ATTACHMENT_DEFINITIONS) as AttachmentId[];
export const isAttachmentCompatible = (id: AttachmentId, weapon: WeaponId, slot?: AttachmentSlot): boolean => {
  if (!Object.hasOwn(ATTACHMENT_DEFINITIONS, id)) return false;
  const entry = ATTACHMENT_DEFINITIONS[id];
  return entry.compatibleWeapons.includes(weapon) && (!slot || entry.slot === slot);
};
export type LoadoutSnapshot = Partial<Record<AttachmentSlot, AttachmentId>>;
export const DEFAULT_LOADOUT: LoadoutSnapshot = {};
