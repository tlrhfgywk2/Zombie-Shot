import { isV24OrLater, isV19OrLater, isV18OrLater, isV17OrLater, isV16OrLater, isV15OrLater, isV13OrLater, isV12OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import type { AmmoFamily } from '../combat/types';

export const classicAmmo = {
  standard: { role: 'attack', name: '표준탄', family: 'HEALTH', base: 8, heat: 14 },
  reinforced: { role: 'attack', name: '강화탄', family: 'HEALTH', base: 16, heat: 3 },
  follow_up: { role: 'attack', name: '후속탄', family: 'HEALTH', base: 8, previousRatio: 0.5, heat: 5 },
  finisher: { role: 'attack', name: '종결탄', family: 'HEALTH', base: 8, lastBonus: 1, heat: 12 },
  execution: { role: 'attack', name: '처형탄', family: 'HEALTH', base: 6, threshold: 30, bonus: 2.5, heat: 9 },
  vulnerability: { role: 'attack', name: '취약탄', family: 'HEALTH', base: 0, percent: 25, turns: 2, heat: 5 },
  pain: { role: 'attack', name: '고통탄', family: 'HEALTH', base: 10, bonusFactor: 2, heat: 7 },
  resonance: { role: 'attack', name: '동조탄', family: 'HEALTH', base: 6, perRound: 4, heat: 4 },
  mixed: { role: 'attack', name: '혼합탄', family: 'HEALTH', base: 8, perType: 2, heat: 6 },
  copy: { role: 'attack', name: '복제탄', family: 'HEALTH', base: 0, heat: 0 },
  wounding_round: { role: 'attack', name: '절개탄', family: 'WOUND', base: 9, wound: 3, heat: 5 },
  serrated_round: { role: 'attack', name: '톱니탄', family: 'WOUND', base: 3, wound: 6, heat: 5 },
  split_round: { role: 'attack', name: '분열탄', family: 'HEALTH', base: 3, hits: 3, heat: 5 },
  pursuit_round: { role: 'attack', name: '추격탄', family: 'HEALTH', base: 7, pursuitDamage: 5, heat: 5 },
  echo_round: { role: 'attack', name: '반향탄', family: 'HEALTH', base: 5, echoDamage: 5, heat: 5 },
  conduit_round: { role: 'attack', name: '매개탄', family: 'IMPACT', base: 4, transferBps: 4000, heat: 5 },
  pulse_round: { role: 'attack', name: '맥동탄', family: 'IMPACT', base: 4, hits: 2, transferBps: 2000, heat: 5 },
  wedge_round: { role: 'attack', name: '쐐기탄', family: 'HEALTH', base: 2, secondHit: 8, heat: 5 },
  convergence_round: { role: 'attack', name: '집속탄', family: 'HEALTH', base: 4, perPriorHit: 2, heat: 5 },
  explosive: { role: 'attack', name: '폭발탄', family: 'EXPLOSION', base: 10, heat: 9, stack: 3 },
  highExplosive: { role: 'attack', name: '고폭탄', family: 'EXPLOSION', base: 6, heat: 5, stack: 6 },
  stickyCharge: { role: 'attack', name: '접착폭약탄', family: 'EXPLOSION', base: 1, heat: 5, stack: 8 },
  dispersal: { role: 'attack', name: '확산탄', family: 'EXPLOSION', base: 5, heat: 5, stack: 3, adjacentStack: 5 },
  residual: { role: 'attack', name: '잔류탄', family: 'EXPLOSION', base: 8, heat: 5, stack: 0, consumption: 0.25 },
} as const satisfies Record<string, { role: string; name: string; family: AmmoFamily; base: number; heat: number } & Record<string, string | number>>;

function support(name: string, scope: '다음 탄' | '다음 특수 공격탄' | '남은 탄' | '턴 종료' | '다음 턴', summary: string, detail: string) {
  return { role: 'support', family: 'SUPPORT', base: 0, heat: 0, name, scope, summary, detail } as const;
}

function overheat(immediateHeat: number) {
  return { ...support('과열탄', '남은 탄', `열 +${immediateHeat} · 발열 ×2`,
    `즉시 열을 ${immediateHeat} 얻고 이후 공격탄의 고유 발열을 두 배로 늘립니다.`), immediateHeat };
}

export const v11Supports = {
  amplify_round: support('증폭탄', '다음 탄', '중첩 ×2', '고유 상처·폭발치 부여량을 두 배로 늘립니다. 인접 부여도 포함합니다.'),
  lead_round: support('선도탄', '남은 탄', '첫 타격 +6', '첫 발로 장전하면 뒤따르는 공격탄마다 첫 타격의 기본 피해가 6 증가합니다.'),
  repeat_round: support('반복탄', '다음 탄', '첫 타격 1회 추가', '첫 고유 타격의 기본값으로 주 표적을 한 번 더 타격합니다.'),
  overheat_round: overheat(12),
  terminal_round: support('종착탄', '다음 탄', '뒤 칸당 +5', '다음 공격 뒤에 장전된 탄 한 발당 첫 타격 +5. 종결탄과 그 복제는 마지막 탄 조건도 충족합니다.'),
  insulate_round: support('보온탄', '턴 종료', '냉각 0 · 열 +20', '즉시 열을 20 얻고 이번 턴 종료 시 냉각을 건너뜁니다. 적은 평소처럼 행동합니다.'),
  heat_charge_round: support('열전환탄', '다음 탄', '소모 열 ×1.5', '현재 열의 절반을 내림하여 최대 20 소모하고 그 1.5배를 내림해 첫 타격에 더합니다.'),
  preserve_round: support('보존탄', '다음 탄', '보존 · 첫 타격 +10', '다음 특수 공격탄의 재고를 보존하고 첫 타격 +10. 표준탄이나 원본 없는 복제탄은 효과만 소모합니다.'),
  bank_round: support('축적탄', '다음 턴', '선행 공격당 +6', '앞서 활성화한 공격탄마다 다음 턴 첫 공격의 첫 타격에 +6, 최대 +18.'),
  conduct_round: support('전도탄', '다음 탄', '모든 타격 전이 50%', '다음 공격의 모든 직접 타격에 고유 충격 전이율 최소 50%를 적용합니다.'),
};
export const deckPreserve = support('보존탄', '다음 특수 공격탄', '손패 유지 · 첫 타격 +10',
  '이번 턴에 발사하는 다음 특수 공격탄의 첫 타격 피해 +10. 그 탄은 버리지 않고 다음 턴 손패에 남깁니다. 표준탄과 원본 없는 복제탄은 건너뜁니다.');
export type SupportRound = keyof typeof v11Supports;
export const v11Ammo = {
  ...classicAmmo,
  vent_round: { role: 'attack', name: '방열탄', family: 'HEALTH', base: 8, heat: 0, detail: '열을 최대 20 소모해 첫 타격에 더하고 남은 열로 피해를 계산합니다.' },
  bequest_round: { role: 'attack', name: '유산탄', family: 'HEALTH', base: 10, heat: 3, detail: '가장 가까운 다른 적에게 상처와 기폭 후 폭발치의 절반을 내림해 복사합니다. 표적 처치 시 전부 넘깁니다.' },
  relay_round: { role: 'attack', name: '중계탄', family: 'HEALTH', base: 9, heat: 5, detail: '주 표적 전환 시 직전 공격의 직접 피해 75%를 내림해 최대 24 더합니다.' },
  transmute_round: { role: 'attack', name: '전환탄', family: 'HEALTH', base: 6, heat: 4, detail: '상처를 최대 4 소모합니다. 기폭 후 표적이 생존하면 소모량의 세 배를 폭발치로 부여합니다.' },
  fork_round: { role: 'attack', name: '분기탄', family: 'HEALTH', base: 8, heat: 4, detail: '주 표적과 가장 가까운 인접 적에게 각각 기본 피해 8을 줍니다.' },
  linked_round: { role: 'attack', name: '연동탄', family: 'HEALTH', base: 6, heat: 4, detail: '앞서 활성화한 지원탄 종류마다 기본 피해 6의 타격을 최대 두 번 추가합니다.' },
  ...v11Supports,
} as const;
// 개편 전 v11 입력 재생용. 순서와 고유 식별자는 공유하고 판정 수치만 고정한다.
export const previousAmmo = {
  ...v11Ammo,
  wounding_round: { ...v11Ammo.wounding_round, base: 5 },
  explosive: { ...v11Ammo.explosive, base: 5, heat: 5, stack: 4 },
  dispersal: { ...v11Ammo.dispersal, base: 3, stack: 2, adjacentStack: 2 },
  relay_round: { ...v11Ammo.relay_round, base: 6 },
  fork_round: { ...v11Ammo.fork_round, base: 6 },
} as const;
// v11 원장 전용 ID는 현재 탄약 목록에 포함하지 않는다.
const retiredBeforeV12 = [
  'pursuit_round', 'echo_round', 'wedge_round', 'relay_round', 'fork_round',
  'repeat_round', 'terminal_round', 'heat_charge_round', 'bank_round',
] as const;
const legacyShockAmmo = {
  shock_round: { role: 'attack', name: '충격탄', family: 'SHOCK', base: 4, heat: 5, charge: 12 },
  pulse_shock_round: { role: 'attack', name: '맥동 충격탄', family: 'SHOCK', base: 3, hits: 2, heat: 5, charge: 8 },
  reserve_shock_round: { role: 'attack', name: '축전탄', family: 'SHOCK', base: 2, heat: 5, charge: 8, lastCharge: 18 },
} as const;
const doublingShockAmmo = {
  shock_round: { ...legacyShockAmmo.shock_round, charge: 3 },
  pulse_shock_round: { ...legacyShockAmmo.pulse_shock_round, charge: 2 },
  reserve_shock_round: { ...legacyShockAmmo.reserve_shock_round, charge: 2, lastCharge: 5 },
} as const;
const v23ShockAmmo = {
  shock_round: { ...legacyShockAmmo.shock_round, charge: 5, chargeCount: 1 },
  pulse_shock_round: { ...legacyShockAmmo.pulse_shock_round, charge: 2, chargeCount: 2 },
  reserve_shock_round: { ...legacyShockAmmo.reserve_shock_round, charge: 3, lastCharge: 8, chargeCount: 1 },
} as const;
const v24ShockAmmo = {
  ...v23ShockAmmo,
  shock_round: { ...v23ShockAmmo.shock_round, base: 7 },
  reserve_shock_round: { ...v23ShockAmmo.reserve_shock_round, lastCharge: 11 },
} as const;
export const shockAmmo = {
  ...v24ShockAmmo,
  shock_round: { ...v24ShockAmmo.shock_round, charge: 7 },
} as const;
export type ShockRound = keyof typeof shockAmmo;

const shockCatalogs = { automatic: legacyShockAmmo, doubling: doublingShockAmmo, v23: v23ShockAmmo, v24: v24ShockAmmo, encounter: shockAmmo };

export function shockProfile(round: Round, rule: keyof typeof shockCatalogs, rapid: boolean) {
  if (!isShockRound(round)) return;
  const definition = shockCatalogs[rule][round];
  if (rule === 'encounter' && round === 'pulse_shock_round' && rapid) {
    return { ...shockAmmo.pulse_shock_round, chargeCount: shockAmmo.pulse_shock_round.chargeCount + 1 };
  }
  return definition;
}

export function chargeEventsFor(round: Round, last: boolean, rule: keyof typeof shockCatalogs, rapid = false) {
  const definition = shockProfile(round, rule, rapid);
  if (!definition) return;
  const amount = last && 'lastCharge' in definition ? definition.lastCharge : definition.charge;
  return Object.freeze(Array<number>('chargeCount' in definition ? definition.chargeCount : 1).fill(amount));
}

function isShockRound(round: Round): round is ShockRound {
  return Object.hasOwn(shockAmmo, round);
}

export type LegacyRound = keyof typeof v11Ammo;
export const controlAmmo = {
  stop: { role: 'attack', name: '저지탄', family: 'HEALTH', base: 4, heat: 5, detail: '표적을 2칸 밀어냅니다. 소진 · 발사하면 이번 교전에서 제외됩니다.' },
  lure: { role: 'attack', name: '유인탄', family: 'HEALTH', base: 5, heat: 5, detail: '표적 뒤 가장 가까운 적 1기를 표적 쪽으로 최대 2칸 당깁니다.' },
} as const;
export type Round = LegacyRound | ShockRound | keyof typeof controlAmmo;
export const DEFERRED_ROUNDS = [
  'stickyCharge', 'bequest_round', 'linked_round', 'conduit_round', 'pulse_round', 'convergence_round', 'conduct_round',
] as const;
const retiredAfterV17 = ['residual'] as const;
export const RETIRED_ROUNDS = [...retiredBeforeV12, ...DEFERRED_ROUNDS, ...retiredAfterV17, 'amplify_round'] as const;
type V12Round = Exclude<LegacyRound, (typeof retiredBeforeV12)[number]>;
export type V17Round = Exclude<V12Round, (typeof DEFERRED_ROUNDS)[number]> | ShockRound;
type V23Round = Exclude<V17Round, (typeof retiredAfterV17)[number]>;
type V26Round = Exclude<V23Round, 'amplify_round'>;
export type CurrentRound = V26Round | keyof typeof controlAmmo;
export const v12Ammo = {
  standard: v11Ammo.standard,
  reinforced: v11Ammo.reinforced,
  split_round: v11Ammo.split_round,
  follow_up: v11Ammo.follow_up,
  finisher: v11Ammo.finisher,
  execution: v11Ammo.execution,
  resonance: v11Ammo.resonance,
  mixed: v11Ammo.mixed,
  vulnerability: v11Ammo.vulnerability,
  pain: { ...v11Ammo.pain, name: '약점탄' },
  wounding_round: v11Ammo.wounding_round,
  serrated_round: v11Ammo.serrated_round,
  conduit_round: { ...v11Ammo.conduit_round, name: '충격 매개탄' },
  pulse_round: v11Ammo.pulse_round,
  convergence_round: { ...v11Ammo.convergence_round, name: '연타 증폭탄' },
  explosive: v11Ammo.explosive,
  highExplosive: v11Ammo.highExplosive,
  stickyCharge: v11Ammo.stickyCharge,
  dispersal: v11Ammo.dispersal,
  residual: { role: 'attack', name: '잔류탄', family: 'EXPLOSION', base: 8, heat: 5, stack: 0, consumptionMultiplier: 0.75 },
  copy: v11Ammo.copy,
  vent_round: v11Ammo.vent_round,
  bequest_round: { ...v11Ammo.bequest_round, name: '상태 전파탄', detail: '3 m 이내의 가장 가까운 생존 감염체에게 상처와 기폭 후 폭발치의 절반을 각각 내림해 복사합니다. 중심 처치 시 전부 전달합니다.' },
  transmute_round: { ...v11Ammo.transmute_round, name: '상처 전환탄' },
  linked_round: { ...v11Ammo.linked_round, detail: '효과 발동에 성공한 서로 다른 지원탄마다 기본 피해 6의 타격을 최대 두 번 추가합니다.' },
  amplify_round: { ...v11Ammo.amplify_round, name: '중첩 증폭탄' },
  lead_round: v11Ammo.lead_round,
  overheat_round: v11Ammo.overheat_round,
  insulate_round: { ...v11Ammo.insulate_round, name: '축열탄' },
  preserve_round: v11Ammo.preserve_round,
  conduct_round: v11Ammo.conduct_round,
} as const satisfies Record<V12Round, { role: string; name: string; family: AmmoFamily | 'SUPPORT'; base: number; heat: number } & Record<string, string | number>>;

const v15Ammo = { ...v12Ammo, standard: { ...v12Ammo.standard, base: 6 } } as const;
const v16Ammo = { ...v15Ammo, residual: { role: 'attack', name: '잔류탄', family: 'EXPLOSION', base: 8, heat: 5, stack: 0, stackCost: 0 } } as const;
const v16ActiveAmmo = Object.fromEntries(Object.entries(v16Ammo).filter(([id]) => !DEFERRED_ROUNDS.some(round => round === id)));
const v17Ammo = { ...v16Ammo, ...legacyShockAmmo };
const v17ActiveAmmo = Object.fromEntries(Object.entries(v17Ammo).filter(([id]) =>
  !DEFERRED_ROUNDS.some(round => round === id))) as Pick<typeof v17Ammo, V17Round>;
const v18Ammo = Object.fromEntries(Object.entries(v17ActiveAmmo).filter(([id]) =>
  !retiredAfterV17.some(round => round === id))) as Pick<typeof v17Ammo, V23Round>;
const previousV19Ammo = {
  ...v18Ammo, ...v23ShockAmmo,
  wounding_round: { ...v18Ammo.wounding_round, wound: 4 },
  amplify_round: { ...v18Ammo.amplify_round, detail: '고유 상처·폭발치 부여량을 두 배로 늘립니다. 확산탄은 주 표적과 확산 범위 안의 다른 생존 감염체에게 적용됩니다.' },
} as const;
const recoveryAmmo = {
  ...previousV19Ammo,
  wounding_round: { ...previousV19Ammo.wounding_round, wound: 6 },
  serrated_round: { ...previousV19Ammo.serrated_round, wound: 8 },
  explosive: { ...previousV19Ammo.explosive, stack: 4 },
  highExplosive: { ...previousV19Ammo.highExplosive, stack: 8 },
  dispersal: { ...previousV19Ammo.dispersal, stack: 4 },
} as const;
const v23Ammo = {
  ...recoveryAmmo,
  wounding_round: { ...recoveryAmmo.wounding_round, wound: 4 },
  serrated_round: { ...recoveryAmmo.serrated_round, wound: 6 },
  highExplosive: { ...recoveryAmmo.highExplosive, stack: 6 },
  dispersal: { ...recoveryAmmo.dispersal, stack: 3 },
} as const;
const retainedAmmo = Object.fromEntries(Object.entries(v23Ammo).filter(([id]) => id !== 'amplify_round')) as Pick<typeof v23Ammo, V26Round>;
export const ammo = {
  ...retainedAmmo, ...shockAmmo, ...controlAmmo,
  finisher: { ...retainedAmmo.finisher, lastBonus: 1.25 },
  mixed: { ...retainedAmmo.mixed, distinctThreshold: 4, distinctBonus: 4 },
  pain: { ...retainedAmmo.pain, vulnerableBaseBonus: 6 },
  overheat_round: overheat(20),
} as const;
// 실탄 덱과 도감의 표시 순서. 판정용 전체 사전의 퇴역 탄종은 노출하지 않는다.
export function deckRounds(era: BalanceEra, version = 27) {
  return Object.keys(isV24OrLater(era) ? ammo : v23Ammo).filter((id): id is Round => isRoundForEra(id, era) && (version >= 27 || !Object.hasOwn(controlAmmo, id)));
}
// 기존 시험장과 v19 이하 원장은 표준탄 발열 14를 유지한다.
export const operationAmmo = { ...ammo, standard: { ...ammo.standard, heat: 10 } } as const;
const historicalAmmo = { ...v11Ammo, ...v12Ammo };
const knownV15Ammo = { ...historicalAmmo, ...v15Ammo };
const knownV16Ammo = { ...historicalAmmo, ...v16Ammo };
const knownV17Ammo = { ...historicalAmmo, ...v17ActiveAmmo };
export function blastRange(tileBlast?: boolean) {
  return tileBlast ? '표적과 같은 칸 및 앞뒤 1칸의 모든 생존 감염체' : '전장의 모든 생존 감염체';
}

const knownV23Ammo = { ...knownV17Ammo, ...v23Ammo };
export const knownAmmo = { ...knownV23Ammo, ...ammo };
const preRecoveryAmmo = { ...knownV17Ammo, ...previousV19Ammo };
const recoveryCatalog = { ...knownV17Ammo, ...recoveryAmmo };
export type HistoricalGrants = 'recovery' | 'preRecovery';
export const ammoForEra = (era: BalanceEra, grants?: HistoricalGrants) => {
  const current = grants === 'preRecovery' ? preRecoveryAmmo : grants === 'recovery' ? recoveryCatalog : era === 'v23' ? knownV23Ammo : knownAmmo;
  const catalog = isV19OrLater(era) ? current : isV17OrLater(era) ? knownV17Ammo : isV16OrLater(era) ? knownV16Ammo
    : isV15OrLater(era) ? knownV15Ammo : isV12OrLater(era) ? historicalAmmo : era === 'v11' ? v11Ammo : previousAmmo;
  // 조회하는 탄종은 isRoundForEra로 확인한다. 이전 판본의 목록에는 신규 탄종이 없다.
  return catalog as typeof catalog & typeof controlAmmo & (typeof shockAmmo | typeof v23ShockAmmo | typeof legacyShockAmmo);
};
export function isRoundForEra(value: unknown, era: BalanceEra): value is Round {
  if (isV24OrLater(era)) return isRound(value);
  if (isV18OrLater(era)) return isKnownRound(value) && Object.hasOwn(v23Ammo, value);
  if (era === 'v17') return isKnownRound(value) && Object.hasOwn(v17ActiveAmmo, value);
  if (isV13OrLater(era)) return isLegacyRound(value) && Object.hasOwn(v16ActiveAmmo, value);
  return isLegacyRound(value) && (era !== 'v12' || Object.hasOwn(v12Ammo, value));
}
export function isRound(value: unknown): value is CurrentRound {
  return typeof value === 'string' && Object.hasOwn(ammo, value);
}
export function isKnownRound(value: unknown): value is Round {
  return typeof value === 'string' && Object.hasOwn(knownAmmo, value);
}
export function isLegacyRound(value: unknown): value is LegacyRound {
  return typeof value === 'string' && Object.hasOwn(v11Ammo, value);
}
export function isClassicRound(value: unknown): value is keyof typeof classicAmmo {
  return typeof value === 'string' && Object.hasOwn(classicAmmo, value);
}
export function isSupport(round: Round): round is SupportRound { return knownAmmo[round].role === 'support'; }

// 지원탄과 연속 복제는 직전 원본을 바꾸지 않는다. 빈 칸이 있는 편집 배열과 잠긴 순서에 함께 사용한다.
export function dischargeEligible(slots: readonly (Round | null)[], index: number): boolean {
  const placed = slots[index];
  if (!Number.isSafeInteger(index) || !placed || isSupport(placed)) return false;
  for (let i = index; i >= 0; i--) {
    const round = slots[i];
    if (round && round !== 'copy' && !isSupport(round)) return knownAmmo[round].family !== 'SHOCK';
  }
  return false;
}
