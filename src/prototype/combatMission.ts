import type { LabEnemy } from './labMonsters';
import type { DamageTarget } from './shotImpact';

export type MissionKind = 'rescue' | 'cache' | 'specimen' | 'device';
export type MissionFailureMode = 'minor' | 'none';
export type MissionStatus = 'offered' | 'active' | 'skipped' | 'succeeded' | 'failed';
export type MissionResult = { id: string; status: Extract<MissionStatus, 'skipped' | 'succeeded' | 'failed'> };
export type EncounterTag = 'combat' | 'fixedGroup';

export const MISSION_TUNING = {
  missionFailureMode: 'minor' as MissionFailureMode,
  failureHeal: 2,
  web: [16, 20, 24] as const,
  survivorHp: 18,
  cache: [30, 38, 46] as const,
  heat: { min: 10, max: 32 },
  bonusCredits: 1,
};
export const MISSIONS = {
  rescue: { name: '생존자 구조', tag: 'combat', weight: 1 },
  cache: { name: '봉인된 보급함', tag: 'combat', weight: 1 },
  specimen: { name: '감염체 표본', tag: 'fixedGroup', weight: 1 },
  device: { name: '열 반응 장치', tag: 'combat', weight: 1 },
} as const satisfies Record<MissionKind, { name: string; tag: EncounterTag; weight: number }>;

export type MissionDefinition = { id: string; bonusCredits: number } & (
  | { kind: 'rescue'; web: number; survivorHp: number }
  | { kind: 'cache'; threshold: number }
  | { kind: 'device'; minHeat: number; maxHeat: number }
  | { kind: 'specimen'; markedId: string }
);
export interface MissionState {
  definition: MissionDefinition;
  status: MissionStatus;
  failureMode: MissionFailureMode;
  neutral?: DamageTarget;
  contactHeat?: number;
  failureHeal?: { targetId: string; amount: number };
}

export function startMission(definition: MissionDefinition, failureMode = MISSION_TUNING.missionFailureMode): MissionState {
  const mission: MissionState = { definition, status: 'offered', failureMode };
  // 한 피해 수신자 안에서 체력이 거미줄 경계를 넘는다. 한 타격의 초과분과 후속 타격이 그대로 이어진다.
  if (definition.kind !== 'specimen') {
    const hp = definition.kind === 'rescue' ? definition.web + definition.survivorHp
      : definition.kind === 'cache' ? definition.threshold : 1;
    mission.neutral = { recipient: 'neutral', hp, maxHp: hp, wound: 0, vulnerable: null, explosionStack: 0,
      shotsThisTurn: 0, directHitsThisTurn: 0, previousQualifyingHit: null, qualifyingHitCount: 0 };
  }
  return mission;
}

export function rescueVitals(mission: MissionState) {
  const hp = mission.neutral!.hp;
  const survivorHp = mission.definition.kind === 'rescue' ? mission.definition.survivorHp : 0;
  return { web: Math.max(0, hp - survivorHp), survivor: Math.min(hp, survivorHp) };
}

export function activeNeutral(mission?: MissionState) {
  return mission?.status === 'active' && mission.neutral ? mission.definition.id : undefined;
}

export function resolveMission(mission: MissionState, success: boolean, enemies: LabEnemy[]) {
  if (mission.status !== 'active') return;
  mission.status = success ? 'succeeded' : 'failed';
  if (success || mission.failureMode === 'none') return;
  // 전장 명단은 원래 표적 순서대로 유지된다. 살아 있고 체력이 깎인 첫 감염체만 회복한다.
  const recipient = enemies.find(e => e.hp > 0 && e.hp < e.maxHp);
  if (recipient) {
    const amount = Math.min(MISSION_TUNING.failureHeal, recipient.maxHp - recipient.hp);
    recipient.hp += amount;
    mission.failureHeal = { targetId: recipient.id, amount };
  }
}

export function missionResult(mission?: MissionState): MissionResult | undefined {
  if (!mission || mission.status === 'offered' || mission.status === 'active') return;
  return { id: mission.definition.id, status: mission.status };
}
