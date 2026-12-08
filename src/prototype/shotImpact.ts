import { AttachmentEffects, type Activation } from './attachmentEffects';
import { EXPLOSION_BALANCE } from './combatBalance';
import type { Round } from './rules';

export type CombatPhase = 'planning' | 'firing' | 'approach' | 'victory' | 'defeat';

/** Hit history belongs to one individual target. Weapon and magazine state live elsewhere. */
export interface DamageTarget {
  hp: number;
  maxHp: number;
  wound: number;
  explosionStack: number;
  shotsThisTurn: number;
  directHitsThisTurn: number;
  previousQualifyingHit: { finalDamage: number; ownTransferBps: number } | null;
  qualifyingHitCount: number;
  vulnerable: { percent: number; remaining: number } | null;
  phase?: CombatPhase;
}

export interface DamageInstance {
  source: DamageSource;
  directIndex?: number;
  lane?: number;
  ownTransferBps: number;
  impactBonus: number;
  appliedTransferBps: number;
  modifiedDamage: number;
  woundDamage: number;
  damage: number;
  before: number;
  after: number;
  removed: number;
}

type DamageSource = Round | 'echo' | 'playerEffect' | 'environment' | 'explosion' | 'burst';
type DamagePower = number | { base: number; heatPercent: number; vulnerabilityPercent: number };

// 독립 타격 한 건을 계산한다. 상처·전이 성분은 새 타격을 예약하지 않는다.
export function resolveDamage<T extends DamageTarget>(state: T, source: DamageSource, power: DamagePower, ownTransferBps = 0,
  effects?: AttachmentEffects, log: Activation[] = [], hitIndex?: number) {
  const percent = typeof power === 'number' ? state.vulnerable?.percent ?? 0 : power.vulnerabilityPercent;
  // 직접·반향 피해의 열과 취약은 한 번에 반올림한다. 다른 피해에는 표적의 취약만 적용한다.
  const amplify = (value: number) => percent ? Math.round(value * (100 + percent) / 100) : value;
  const modified = typeof power === 'number' ? amplify(power)
    : Math.round(power.base * (100 + percent) * power.heatPercent / 10_000);
  if (state.hp <= 0 || state.phase === 'victory' || state.phase === 'defeat' || !(modified > 0)) return;
  if (!Number.isInteger(modified)) throw new RangeError('보정 피해는 반올림이 끝난 정수여야 합니다.');
  if (!Number.isSafeInteger(ownTransferBps) || ownTransferBps < 0) throw new RangeError('전이율은 0 이상의 정수 베이시스 포인트여야 합니다.');
  const before = state.hp;
  const qualifies = source !== 'environment' && source !== 'explosion' && source !== 'burst';
  const previous = state.previousQualifyingHit;
  // 체력 입력 범위의 큰 정수에서도 곱셈 중간값의 반올림 없이 한 번만 내린다.
  let appliedTransferBps = qualifies && previous ? Math.max(previous.ownTransferBps, ownTransferBps) : 0;
  if (appliedTransferBps && effects) {
    appliedTransferBps = effects.adjust('transferBps', appliedTransferBps, log, { hit: hitIndex });
    if (state.vulnerable) appliedTransferBps = effects.adjust('vulnerableTransferBps', appliedTransferBps, log, { hit: hitIndex });
  }
  const inherited = qualifies && previous
    ? Number(BigInt(previous.finalDamage) * BigInt(appliedTransferBps) / 10_000n) : 0;
  const impactBonus = amplify(inherited);
  const woundDamage = amplify(state.wound);
  const damage = modified + woundDamage + impactBonus;
  const after = Math.max(0, before - damage);
  const removed = before === Infinity ? 0 : before - after;
  const hit: DamageInstance = { source, modifiedDamage: modified, ownTransferBps, appliedTransferBps, impactBonus, woundDamage, damage, before, after, removed };
  const next = { ...state, hp: after };
  if (after === 0) {
    next.wound = 0;
    next.explosionStack = 0;
    next.previousQualifyingHit = null;
    next.qualifyingHitCount = 0;
  } else if (qualifies) {
    next.previousQualifyingHit = { finalDamage: damage, ownTransferBps };
    next.qualifyingHitCount++;
  }
  return { hit, state: next };
}

interface ExplosionPayload {
  stack: number;
  adjacentStack?: number;
  consumption?: number;
}

export interface ExplosionEvent {
  origin: number;
  power: number;
  hits: { lane: number; hit: DamageInstance }[];
}

/** The arena supplies a spatial query snapshot. Legacy fixed-lane fixtures retain their original default. */
export function resolveShotImpact<T extends DamageTarget>(start: readonly T[], origin: number, round: Round | null,
  directDamage: readonly (number | ((target: T) => DamagePower))[], transferBps = 0, payload?: ExplosionPayload,
  effects?: AttachmentEffects, log: Activation[] = [], affectedIndices?: readonly number[],
  hitLanes: readonly number[] = [], firstTransfer = transferBps) {
  const formation = [...start];
  const target = formation[origin];
  const hits: DamageInstance[] = [];
  let attemptedHits = 0;
  let explosion: ExplosionEvent | null = null;
  if (!round || !target || target.hp <= 0 || target.phase === 'victory' || target.phase === 'defeat') {
    return { formation, hits, attemptedHits, explosion, remainingAtOrigin: 0 };
  }

  const area = affectedIndices ?? formation.flatMap((enemy, lane) =>
    enemy.hp > 0 && Math.abs(lane - origin) <= EXPLOSION_BALANCE.radius ? [lane] : []);
  const power = target.explosionStack;
  for (const [index, value] of directDamage.entries()) {
    const lane = hitLanes[index] ?? origin;
    const enemy = formation[lane]!;
    if (enemy.hp <= 0) continue;
    attemptedHits++;
    const result = resolveDamage(enemy, round, typeof value === 'number' ? value : value(enemy), index === 0 ? firstTransfer : transferBps, effects, log, index);
    if (!result) continue;
    hits.push({ ...result.hit, directIndex: index, lane });
    formation[lane] = { ...result.state, directHitsThisTurn: enemy.directHitsThisTurn + 1 };

  }

  if (power > 0) {
    explosion = { origin, power, hits: [] };
    for (const lane of area) {
      const result = resolveDamage(formation[lane]!, 'explosion', power);
      if (!result) continue;
      explosion.hits.push({ lane, hit: result.hit });
      formation[lane] = result.state;
    }
  }
  const baseConsumption = (payload?.consumption ?? EXPLOSION_BALANCE.consumption) * 100;
  const consumption = power && effects ? effects.adjust('explosionConsumptionPercent', baseConsumption, log, { max: 100 }) : baseConsumption;
  const remainingAtOrigin = Math.floor(power * (100 - consumption) / 100);
  for (const lane of area) {
    const enemy = formation[lane]!;
    if (!enemy.hp) continue;
    const remaining = lane === origin ? remainingAtOrigin : enemy.explosionStack;
    const addition = lane === origin ? payload?.stack : payload?.adjacentStack;
    const explosionStack = remaining + (addition ?? 0);
    if (explosionStack !== enemy.explosionStack) formation[lane] = { ...enemy, explosionStack };
  }
  return { formation, hits, attemptedHits, explosion, remainingAtOrigin };
}
