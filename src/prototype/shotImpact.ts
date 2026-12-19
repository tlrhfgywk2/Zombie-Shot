import { MUTATION_TUNING } from './mutations';
import { AttachmentEffects, type Activation } from './attachmentEffects';
import { EXPLOSION_BALANCE, explosionConsumptionPercent } from './combatBalance';
import type { Round } from './rules';

export type CombatPhase = 'planning' | 'firing' | 'approach' | 'victory' | 'defeat';

/** Hit history belongs to one individual target. Weapon and magazine state live elsewhere. */
export interface VulnerabilityGrant { percent: number; remaining: number }
export interface Vulnerability extends VulnerabilityGrant {
  grants?: VulnerabilityGrant[];
  streak?: number;
  bonus?: number;
}

export interface DamageTarget {
  shield?: number;
  hp: number;
  maxHp: number;
  wound: number;
  explosionStack: number;
  shotsThisTurn: number;
  directHitsThisTurn: number;
  hasDirectHit?: boolean;
  previousQualifyingHit: { finalDamage: number; ownTransferBps: number } | null;
  qualifyingHitCount: number;
  vulnerable: Vulnerability | null;
  phase?: CombatPhase;
}

export interface DamageAllocation {
  assigned: number;
  absorbed: number;
  before: number;
  after: number;
  removed: number;
}

export interface DamageInstance extends DamageAllocation {
  shared?: DamageAllocation & { lane: number };
  source: DamageSource;
  directIndex?: number;
  lane?: number;
  ownTransferBps: number;
  impactBonus: number;
  appliedTransferBps: number;
  modifiedDamage: number;
  woundDamage: number;
  shockDamage?: number;
  /** 분배·흡수·초과 피해 차감 전 피해량. 방출이 있으면 직접 타격과 방출의 합계. */
  damage: number;
}

type DamageSource = Round | 'echo' | 'playerEffect' | 'environment' | 'explosion' | 'burst' | 'shock';
type DamagePower = number | { base: number; heatPercent: number; vulnerabilityPercent: number };

interface ShockRelease {
  charge: number;
  percent: number;
  legacyFullDamage?: number;
}

function spendShock({ charge, percent, legacyFullDamage }: ShockRelease, primary: DamageTarget, directDamage: number) {
  if (legacyFullDamage !== undefined) return { chargeSpent: charge, shockDamage: legacyFullDamage };
  const damage = (raw: number) => Math.round(raw * (100 + percent) / 100);
  const remaining = Math.max(0, primary.hp + (primary.shield ?? 0) - directDamage);
  if (!remaining) return { chargeSpent: 0, shockDamage: 0 };
  const fullDamage = damage(charge);
  if (fullDamage < remaining) return { chargeSpent: charge, shockDamage: fullDamage };
  let low = 0, high = charge;
  while (low < high) {
    const mid = low + Math.floor((high - low) / 2);
    if (damage(mid) >= remaining) high = mid;
    else low = mid + 1;
  }
  return { chargeSpent: low, shockDamage: damage(low) };
}

/** 분담분은 수치만 적용한다. 새로운 타격, 보정, 전이 이력을 만들지 않는다. */
function allocate<T extends DamageTarget>(state: T, assigned: number) {
  const before = state.hp;
  const absorbed = Math.min(state.shield ?? 0, assigned);
  const after = Math.max(0, before - (assigned - absorbed));
  const removed = before === Infinity ? 0 : before - after;
  const next = { ...state, hp: after };
  if (absorbed) next.shield = state.shield! - absorbed;
  if (!after) {
    next.wound = 0;
    next.explosionStack = 0;
    next.previousQualifyingHit = null;
    next.qualifyingHitCount = 0;
  }
  return { next, allocation: { assigned, absorbed, before, after, removed } };
}

// 독립 타격 한 건을 계산한다. 상처·전이 성분은 새 타격을 예약하지 않는다.
export function resolveDamage<T extends DamageTarget>(state: T, source: Exclude<DamageSource, 'shock'>, power: DamagePower, ownTransferBps = 0,
  effects?: AttachmentEffects, log: Activation[] = [], hitIndex?: number, shareLane?: number, legacyExplosionWounds = false,
  releaseShock?: (primaryDamage: number) => number) {
  const percent = typeof power === 'number' ? state.vulnerable?.percent ?? 0 : power.vulnerabilityPercent;
  // 직접·반향 피해의 열과 취약은 한 번에 반올림한다. 다른 피해에는 표적의 취약만 적용한다.
  const amplify = (value: number) => percent ? Math.round(value * (100 + percent) / 100) : value;
  const modified = typeof power === 'number' ? amplify(power)
    : Math.round(power.base * (100 + percent) * power.heatPercent / 10_000);
  if (state.hp <= 0 || state.phase === 'victory' || state.phase === 'defeat' || !(modified > 0)) return;
  if (!Number.isInteger(modified)) throw new RangeError('보정 피해는 반올림이 끝난 정수여야 합니다.');
  if (!Number.isSafeInteger(ownTransferBps) || ownTransferBps < 0) throw new RangeError('전이율은 0 이상의 정수 베이시스 포인트여야 합니다.');
  const qualifies = source !== 'environment' && source !== 'explosion' && source !== 'burst';
  const previous = state.previousQualifyingHit;
  // 체력 입력 범위의 큰 정수에서도 곱셈 중간값의 반올림 없이 한 번만 내린다.
  let appliedTransferBps = qualifies && previous ? Math.max(previous.ownTransferBps, ownTransferBps) : 0;
  if (qualifies && previous && effects && (appliedTransferBps || state.vulnerable)) {
    appliedTransferBps = effects.transferRate(appliedTransferBps, !!state.vulnerable, log, hitIndex);
  }
  const inherited = qualifies && previous
    ? Number(BigInt(previous.finalDamage) * BigInt(appliedTransferBps) / 10_000n) : 0;
  const impactBonus = amplify(inherited);
  const woundDamage = source === 'explosion' && !legacyExplosionWounds ? 0 : amplify(state.wound);
  const damage = modified + woundDamage + impactBonus;
  const forwarded = shareLane === undefined ? 0 : Math.floor(damage * MUTATION_TUNING.share / 100);
  // 공생 분담을 뺀 주 표적의 피해에서 이번 방출 소모량을 결정한다.
  const shockDamage = releaseShock?.(damage - forwarded) ?? 0;
  const { next, allocation } = allocate(state, damage - forwarded + shockDamage);
  const hit: DamageInstance = { source, modifiedDamage: modified, ownTransferBps, appliedTransferBps, impactBonus,
    woundDamage, damage: damage + shockDamage, ...(shockDamage > 0 && { shockDamage }), ...allocation };
  if (next.hp > 0 && qualifies) {
    next.previousQualifyingHit = { finalDamage: damage, ownTransferBps };
    next.qualifyingHitCount++;
  }
  return { hit, state: next, forwarded };
}

interface ExplosionPayload {
  stack: number;
  stackCost?: number;
  adjacentStack?: number;
  consumption?: number;
  consumptionMultiplier?: number;
  vulnerabilityFactor?: number;
}

type ImpactRules = 'current' | 'v15' | 'v11' | 'pre-detonation-fix';

export interface ExplosionEvent {
  origin: number;
  power: number;
  hits: { lane: number; hit: DamageInstance }[];
}

/** The arena supplies a spatial query snapshot. Legacy fixed-lane fixtures retain their original default. */
export function resolveShotImpact<T extends DamageTarget>(start: readonly T[], origin: number, round: Round | null,
  directDamage: readonly (number | ((target: T) => DamagePower))[], transferBps = 0, payload?: ExplosionPayload,
  effects?: AttachmentEffects, log: Activation[] = [], affectedIndices?: readonly number[],
  hitLanes: readonly number[] = [], firstTransfer = transferBps, shareWith?: (formation: readonly T[], target: T) => T | undefined,
  rule: ImpactRules = 'current', shock?: ShockRelease) {
  const formation = [...start];
  const target = formation[origin];
  const hits: DamageInstance[] = [];
  const stackGrants: { lane: number; amount: number }[] = [];
  let attemptedHits = 0;
  let shockAllocation: DamageInstance | undefined;
  let chargeSpent = 0, shockDamage = 0;
  const charged = shock?.charge ?? 0;
  let explosion: ExplosionEvent | null = null;
  if (!round || !target || target.hp <= 0 || target.phase === 'victory' || target.phase === 'defeat') {
    return { formation, hits, attemptedHits, explosion, stackGrants, remainingAtOrigin: 0, shockAllocation,
      chargeSpent, chargeRemaining: charged, shockDamage };
  }

  const area = affectedIndices ?? formation.flatMap((enemy, lane) =>
    enemy.hp > 0 && Math.abs(lane - origin) <= EXPLOSION_BALANCE.diagnosticLaneRadius ? [lane] : []);
  const power = target.explosionStack;
  function release(primaryDamage: number) {
    if (!shock) return 0;
    ({ chargeSpent, shockDamage } = spendShock(shock, formation[origin]!, primaryDamage));
    shock = undefined;
    return shockDamage;
  }
  function releaseAlone() {
    const damage = release(0);
    if (!damage) return;
    const { next, allocation } = allocate(formation[origin]!, damage);
    shockAllocation = { source: 'shock', lane: origin, modifiedDamage: 0, woundDamage: 0, impactBonus: 0,
      ownTransferBps: 0, appliedTransferBps: 0, damage, shockDamage: damage, ...allocation };
    formation[origin] = next;
  }
  if (!directDamage.length) releaseAlone();
  for (const [index, value] of directDamage.entries()) {
    const lane = hitLanes[index] ?? origin;
    const enemy = formation[lane]!;
    if (enemy.hp <= 0) continue;
    attemptedHits++;
    const neighbor = shareWith?.(formation, enemy);
    const shareLane = neighbor && formation.indexOf(neighbor);
    const result = resolveDamage(enemy, round, typeof value === 'number' ? value : value(enemy), index === 0 ? firstTransfer : transferBps, effects, log, index, shareLane, false, lane === origin ? release : undefined);
    if (!result) {
      if (index === 0) releaseAlone();
      continue;
    }
    if (result.forwarded && neighbor && shareLane !== undefined) {
      const { next, allocation } = allocate(neighbor, result.forwarded);
      formation[shareLane] = next;
      result.hit.shared = { lane: shareLane, ...allocation };
    }
    hits.push({ ...result.hit, directIndex: index, lane });
    formation[lane] = { ...result.state, directHitsThisTurn: enemy.directHitsThisTurn + 1,
      ...((rule === 'current' || rule === 'v15') && { hasDirectHit: true }) };
  }

  releaseAlone();
  let remainingAtOrigin = power;
  // 개편 전 일부 원장은 양의 직접 피해가 있어야 기폭했다.
  if (power > 0 && (rule !== 'v11' || hits.some(hit => hit.lane === origin))) {
    explosion = { origin, power, hits: [] };
    for (const lane of area) {
      const enemy = formation[lane]!;
      const result = resolveDamage(enemy, 'explosion', payload?.vulnerabilityFactor
        ? { base: power, heatPercent: 100, vulnerabilityPercent: (enemy.vulnerable?.percent ?? 0) * payload.vulnerabilityFactor }
        : power, 0, undefined, [], undefined, undefined, rule !== 'current');
      if (!result) continue;
      explosion.hits.push({ lane, hit: result.hit });
      formation[lane] = result.state;
    }
    if (rule === 'current') remainingAtOrigin = Math.max(0, power - (payload?.stackCost ?? EXPLOSION_BALANCE.stackCost));
    else {
      const baseConsumption = explosionConsumptionPercent(payload);
      const consumption = effects?.adjust('explosionConsumptionPercent', baseConsumption, log, { max: 100 }) ?? baseConsumption;
      remainingAtOrigin = rule === 'v15'
        ? Number(BigInt(power) * BigInt(10_000 - Math.round(consumption * 100)) / 10_000n)
        : Math.floor(power * (100 - consumption) / 100);
    }
  }
  for (const lane of area) {
    const enemy = formation[lane]!;
    if (!enemy.hp) continue;
    const remaining = lane === origin ? remainingAtOrigin : enemy.explosionStack;
    const addition = lane === origin ? payload?.stack : payload?.adjacentStack;
    const amount = effects?.stackGrant(enemy, addition ?? 0, lane, log) ?? addition ?? 0;
    if (amount) stackGrants.push({ lane, amount });
    const explosionStack = remaining + amount;
    if (explosionStack !== enemy.explosionStack) formation[lane] = { ...enemy, explosionStack };
  }
  return { formation, hits, attemptedHits, explosion, stackGrants, remainingAtOrigin, shockAllocation,
    chargeSpent, chargeRemaining: charged - chargeSpent, shockDamage };
}
