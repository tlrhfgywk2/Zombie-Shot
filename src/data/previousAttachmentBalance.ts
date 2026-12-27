import type { AttachmentId, AttachmentModifier, AttachmentRarity } from './attachmentDefinitions';

export type BalanceEra = 'original' | 'expanded' | 'v11' | 'v12' | 'v13' | 'v14' | 'v15' | 'v16' | 'v17' | 'v18' | 'v23' | 'current' | 'v28';

// v19~23은 저장된 세부 규칙 경계와 함께 같은 탄약 목록을 사용한다.
export const isV24OrLater = (era: BalanceEra) => era === 'v28' || era === 'current';
export const isV19OrLater = (era: BalanceEra) => isV24OrLater(era) || era === 'v23';
export const isV18OrLater = (era: BalanceEra) => isV19OrLater(era) || era === 'v18';
export const isV17OrLater = (era: BalanceEra) => isV18OrLater(era) || era === 'v17';
export const isV16OrLater = (era: BalanceEra) => isV17OrLater(era) || era === 'v16';
export const isV15OrLater = (era: BalanceEra) => isV16OrLater(era) || era === 'v15';
export const isV14OrLater = (era: BalanceEra) => isV15OrLater(era) || era === 'v14';
export const isV13OrLater = (era: BalanceEra) => isV14OrLater(era) || era === 'v13';
export const isV12OrLater = (era: BalanceEra) => isV13OrLater(era) || era === 'v12';

// 업데이트 전에 확정된 전투와 진열을 저장 기록에서 재생할 때 사용한다.
export const PREVIOUS_ATTACHMENT_WEIGHTS: Record<AttachmentRarity, number> = { common: 65, advanced: 35, rare: 0, epic: 0 };
export const PREVIOUS_ATTACHMENT_BALANCE: Partial<Record<AttachmentId, {
  summary: string;
  directModifiers?: readonly AttachmentModifier[];
}>> = {
  extendedBarrel: { summary: '단일 직접 타격 기본 피해 +3',
    directModifiers: [{ kind: 'baseDamage', condition: 'single', value: 3 }] },
  matchBarrel: { summary: '다단 직접 타격의 2타부터 기본 피해 +2',
    directModifiers: [{ kind: 'baseDamage', condition: 'afterFirst', value: 2 }] },
  heavyBarrel: { summary: '다단 직접 타격의 첫 타격 −2, 마지막 타격 +4',
    directModifiers: [{ kind: 'baseDamage', condition: 'firstMulti', value: -2 }, { kind: 'baseDamage', condition: 'lastMulti', value: 4 }] },
  extendedMagazine: { summary: '탄창 용량 +1', directModifiers: [] },
  lightweightMagazine: { summary: '탄창 3칸 · 양 끝 탄의 첫 타격 +6' },
};

// 개량형 확장 탄창 도입 직후의 기록과 그 이전 기록이 공유하는 구 규칙이다.
export const EXPANDED_ATTACHMENT_BALANCE: typeof PREVIOUS_ATTACHMENT_BALANCE = {
  compensator: { summary: '턴 종료 시 열 손실 1 감소', directModifiers: [{ kind: 'cooling', value: -1 }] },
  muzzleBrake: { summary: '매 턴 두 번째와 네 번째 발사 시 열 +1', directModifiers: [{ kind: 'heatOnShot', positions: [2, 4], value: 1 }] },
  linearCompensator: { summary: '전투 첫 발사 직전 열 +3', directModifiers: [{ kind: 'openingHeat', value: 3 }] },
  extraPowerSpringMagazine: { summary: '양 끝 탄종이 같으면 마지막 탄의 첫 타격 +6', directModifiers: [{ kind: 'baseDamage', condition: 'matchingEnds', value: 6 }] },
  lightweightMagazine: { summary: '탄창 용량 -1 · 첫 번째 및 마지막 탄약의 첫 직접 타격 기본 피해 각각 +6', directModifiers: [{ kind: 'capacity', value: -1 }, { kind: 'baseDamage', condition: 'edge', value: 6 }] },
  laserLightModule: { summary: '취약한 적에게 발동한 충격 전이율 +20%p', directModifiers: [{ kind: 'vulnerableTransferBps', value: 2000 }] },
  infraredAimingModule: { summary: '기폭 후 폭발치 소모율 −10%p', directModifiers: [{ kind: 'explosionConsumptionPercent', value: -10 }] },
  ergonomicGrip: { summary: '후속탄의 직전 피해 계승률 +15%p', directModifiers: [{ kind: 'inheritancePercent', value: 15 }] },
  slimGrip: { summary: '상태만 부여한 탄 다음 탄의 첫 타격 +5', directModifiers: [{ kind: 'baseDamage', condition: 'afterStatus', value: 5 }] },
};
