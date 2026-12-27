import { flowerOpen, peel, type Flower } from './descentBoss';
import { FORM_TUNING as F, type Flight } from './metamorphosis';
import type { Zone } from './tactics';
import { MUTATION_TUNING } from './mutations';
import { AttachmentEffects, type Activation } from './attachmentEffects';
import { EXPLOSION_BALANCE, explosionConsumptionPercent } from './combatBalance';
import { isSupport, type Round } from './ammoCatalog';
import { addAmount, exactAmount, rawCharge, type Charge, type ExactAmount } from './weaponCharge';

export type CombatPhase = 'planning' | 'firing' | 'approach' | 'victory' | 'defeat';

/** Hit history belongs to one individual target. Weapon and magazine state live elsewhere. */
export interface VulnerabilityGrant { percent: number; remaining: number }
export interface Vulnerability extends VulnerabilityGrant {
  grants?: VulnerabilityGrant[];
  streak?: number;
  bonus?: number;
}

export interface DamageTarget {
  pushedThisTurn?: true;
  bloom?: true;
  flower?: Flower;
  flight?: Flight;
  spikes?: number;
  /** 흡혈 준비 후 실제로 잃은 체력. 보호막·초과분 제외. */
  drainLoss?: number;
  zone?: Zone;
  revivalPending?: boolean;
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
  assigned: ExactAmount;
  absorbed: number;
  before: number;
  after: number;
  removed: number;
}

export interface DamageInstance extends DamageAllocation {
  shared?: DamageAllocation & { lane: number };
  source: DamageSource;
  directIndex?: number;
  directPercent?: number;
  lane?: number;
  ownTransferBps: number;
  impactBonus: number;
  appliedTransferBps: number;
  modifiedDamage: number;
  beforeHeatZone?: number;
  woundDamage: number;
  shockDamage?: ExactAmount;
  /** 분배·흡수·초과 피해 차감 전 피해량. 방출이 있으면 직접 타격과 방출의 합계. */
  damage: ExactAmount;
}

type DamageSource = Round | 'echo' | 'playerEffect' | 'environment' | 'explosion' | 'burst' | 'shock';
type DamagePower = number | { base: number; heatPercent: number; vulnerabilityPercent: number };

interface ShockRelease {
  charge: Charge;
  percent: number;
  legacyPartial?: boolean;
  legacyFullDamage?: number;
}

function spendShock({ charge, percent, legacyPartial, legacyFullDamage }: ShockRelease, primary: DamageTarget, directDamage: number) {
  if (legacyFullDamage !== undefined) return { chargeSpent: charge, shockDamage: legacyFullDamage };
  const rate = 100n + BigInt(percent);
  let spent = rawCharge(charge);
  if (legacyPartial && primary.hp !== Infinity) {
    const remaining = BigInt(primary.hp) + BigInt(primary.shield ?? 0) - BigInt(directDamage);
    if (remaining <= 0n) return { chargeSpent: 0, shockDamage: 0 };
    // 반올림 후 잔여 내구도에 도달하는 최소 정수. 보유량 전체를 부동소수점으로 환산하지 않는다.
    const needed = (remaining * 100n - 50n + rate - 1n) / rate;
    if (needed < spent) spent = needed;
  }
  return { chargeSpent: exactAmount(spent), shockDamage: exactAmount((spent * rate * (primary.zone === 'hot' ? 110n : 100n) + 5000n) / 10000n) };
}

/** 분담분은 수치만 적용한다. 새로운 타격, 보정, 전이 이력을 만들지 않는다. */
function allocate<T extends DamageTarget>(state: T, assigned: ExactAmount) {
  const before = state.hp;
  const absorbed = typeof assigned === 'string' ? state.shield ?? 0 : Math.min(state.shield ?? 0, assigned);
  let after = before;
  if (typeof assigned === 'number') after = Math.max(0, before - (assigned - absorbed));
  else if (before !== Infinity) {
    const remaining = BigInt(before) + BigInt(absorbed) - BigInt(assigned);
    after = remaining > 0n ? Number(remaining) : 0;
  }
  const removed = before === Infinity ? 0 : before - after;
  const next = { ...state, hp: after };
  if (next.flower && flowerOpen(next.flower)) next.flower = { ...next.flower, loss: next.flower.loss + removed };
  if (next.drainLoss !== undefined) next.drainLoss += removed;
  if (absorbed) next.shield = state.shield! - absorbed;
  if (!after) {
    next.wound = 0;
    next.explosionStack = 0;
    next.previousQualifyingHit = null;
    next.qualifyingHitCount = 0;
  }
  return { next, allocation: { assigned, absorbed, before, after, removed } };
}

export function directPercent(target: DamageTarget) {
  if (target.flower && flowerOpen(target.flower)) return F.bloomPercent;
  if (target.bloom && target.directHitsThisTurn >= F.bloomHits) return F.bloomPercent;
  return target.flight ? F.flightPercent[target.flight] : 100;
}

// 독립 타격 한 건을 계산한다. 상처·전이 성분은 새 타격을 예약하지 않는다.
export function resolveDamage<T extends DamageTarget>(state: T, source: Exclude<DamageSource, 'shock'>, power: DamagePower, ownTransferBps = 0,
  effects?: AttachmentEffects, log: Activation[] = [], hitIndex?: number, shareLane?: number, legacyExplosionWounds = false,
  releaseShock?: (primaryDamage: number) => ExactAmount, intrinsic = 100) {
  const percent = typeof power === 'number' ? state.vulnerable?.percent ?? 0 : power.vulnerabilityPercent;
  // 직접·반향 피해의 열과 취약은 한 번에 반올림한다. 다른 피해에는 표적의 취약만 적용한다.
  const amplify = (value: number) => percent ? Math.round(value * (100 + percent) / 100) : value;
  const scaled = (value: number, heat = 100, climate = 100) =>
    Math.round(value * (100 + percent) * heat * climate / 1_000_000);
  const original = typeof power === 'number' ? power : power.base;
  const base = intrinsic === 100 ? original : original * intrinsic / 100;
  const heat = typeof power === 'number' ? 100 : power.heatPercent;
  const hot = state.zone === 'hot';
  const direct = source !== 'explosion' && source !== 'burst' && source !== 'environment';
  let modified = hot ? scaled(base, heat, 110)
    : typeof power === 'number' && intrinsic === 100 ? amplify(power) : Math.round(base * (100 + percent) * heat / 10_000);
  if (modified > 0 && state.zone === 'fog' && direct) modified = Math.max(1, modified - 2);
  if (modified > 0 && state.zone === 'toxic' && source === 'explosion') modified++;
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
  let woundDamage = source === 'explosion' && !legacyExplosionWounds ? 0
    : hot ? scaled(state.wound, 100, 110) : amplify(state.wound);
  if (state.zone === 'toxic' && woundDamage > 0) woundDamage++;
  const damage = modified + woundDamage + impactBonus;
  const forwarded = shareLane === undefined ? 0 : Math.floor(damage * MUTATION_TUNING.share / 100);
  // 공생은 비충격 피해만 분담한다. 과거 부분 방출의 소모량에만 분담 후 피해를 쓴다.
  const shockDamage = releaseShock?.(damage - forwarded) ?? 0;
  const { next, allocation } = allocate(state, addAmount(damage - forwarded, shockDamage));
  const hit: DamageInstance = { source, ...(intrinsic !== 100 && { directPercent: intrinsic }), modifiedDamage: modified, ...(hot && { beforeHeatZone: scaled(base, heat) }), ownTransferBps, appliedTransferBps, impactBonus,
    woundDamage, damage: addAmount(damage, shockDamage), ...(shockDamage && { shockDamage }), ...allocation };
  if (next.hp > 0 && qualifies) {
    next.previousQualifyingHit = { finalDamage: damage, ownTransferBps };
    next.qualifyingHitCount++;
  }
  return { hit, state: next, forwarded };
}

interface ExplosionPayload {
  lastRound?: boolean;
  stack: number;
  stackCost?: number;
  adjacentStack?: number;
  consumption?: number;
  consumptionMultiplier?: number;
  vulnerabilityFactor?: number;
}

type ImpactRules = 'current' | 'v16' | 'v15' | 'v11' | 'pre-detonation-fix';

export interface ExplosionEvent {
  origin: number;
  power: number;
  hits: { lane: number; hit: DamageInstance }[];
}

/** 기폭과 확산이 같은 사격 직전 범위를 공유한다. 범위가 없는 이전 작전은 전장 전체 판정을 유지한다. */
export function resolveShotImpact<T extends DamageTarget>(start: readonly T[], origin: number, round: Round | null,
  directDamage: readonly (number | ((target: T) => DamagePower))[], transferBps = 0, payload?: ExplosionPayload,
  effects?: AttachmentEffects, log: Activation[] = [], affectedIndices?: readonly number[],
  hitLanes: readonly number[] = [], firstTransfer = transferBps, shareWith?: (formation: readonly T[], target: T) => T | undefined,
  rule: ImpactRules = 'current', shock?: ShockRelease, useF2 = rule === 'current') {
  const formation = [...start];
  const target = formation[origin];
  const hits: DamageInstance[] = [];
  const woundCosts: number[] = [];
  const stackGrants: { lane: number; amount: number }[] = [];
  let attemptedHits = 0;
  let shockAllocation: DamageInstance | undefined;
  const discharge: { chargeSpent: Charge; shockDamage: ExactAmount } = { chargeSpent: 0, shockDamage: 0 };
  const charged = shock?.charge ?? 0;
  let explosion: ExplosionEvent | null = null;
  if (!round || isSupport(round) || !target || target.hp <= 0 || target.revivalPending || target.phase === 'victory' || target.phase === 'defeat') {
    return { formation, hits, woundCosts, attemptedHits, explosion, stackGrants, remainingAtOrigin: 0, shockAllocation,
      ...discharge, chargeRemaining: charged };
  }

  const fixedCost = rule === 'current' || rule === 'v16';
  const area = affectedIndices ?? formation.flatMap((enemy, lane) =>
    enemy.hp > 0 && !enemy.revivalPending &&
    (rule === 'current' || Math.abs(lane - origin) <= EXPLOSION_BALANCE.diagnosticLaneRadius) ? [lane] : []);
  const power = target.explosionStack;
  function release(primaryDamage: number) {
    if (!shock) return 0;
    Object.assign(discharge, spendShock(shock, formation[origin]!, primaryDamage));
    shock = undefined;
    return discharge.shockDamage;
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
    if (enemy.hp <= 0 || enemy.revivalPending) continue;
    attemptedHits++;
    const neighbor = shareWith?.(formation, enemy);
    const shareLane = neighbor && formation.indexOf(neighbor);
    const result = resolveDamage(enemy, round, typeof value === 'number' ? value : value(enemy), index === 0 ? firstTransfer : transferBps, effects, log, index, shareLane, false, lane === origin ? release : undefined, directPercent(enemy));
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
      // 상처·전이·방출이 함께 할당된 뒤에만 잎을 걷는다. 후속 폭발은 갱신된 대상을 참조한다.
      ...(result.state.flower && { flower: peel(result.state.flower) }),
      ...(enemy.spikes !== undefined && { spikes: Math.max(0, enemy.spikes - 1) }),
      ...((fixedCost || rule === 'v15') && { hasDirectHit: true }) };
  }

  releaseAlone();
  // 이 한 발의 직접 타격만 집계한다. 사망 정리나 새 개체 생성 전에 대형의 위치가 고정돼 있다.
  if (useF2 && hits.length >= 2) {
    const counts = new Map<number, number>();
    for (const { lane, woundDamage } of hits) {
      if (lane !== undefined && woundDamage > 0) counts.set(lane, (counts.get(lane) ?? 0) + 1);
    }
    for (const [lane, count] of counts) {
      const enemy = formation[lane]!;
      if (count < 2 || enemy.hp <= 0) continue;
      formation[lane] = { ...enemy, wound: Math.max(0, enemy.wound - 1) };
      woundCosts.push(lane);
    }
  }

  let remainingAtOrigin = power;
  // 개편 전 일부 원장은 양의 직접 피해가 있어야 기폭했다.
  if (power > 0 && (rule !== 'v11' || hits.some(hit => hit.lane === origin))) {
    const compression = payload?.lastRound && payload.stackCost !== 0 && formation[origin]!.hp > 0
      ? effects?.adjust('compressStacks', 0, log, { lane: origin }) : 0;
    explosion = { origin, power, hits: [] };
    for (const lane of area) {
      const enemy = formation[lane]!;
      if (enemy.hp <= 0 || enemy.revivalPending) continue;
      const base = lane === origin && compression ? power * compression : power;
      const result = resolveDamage(enemy, 'explosion', payload?.vulnerabilityFactor
        ? { base, heatPercent: 100, vulnerabilityPercent: (enemy.vulnerable?.percent ?? 0) * payload.vulnerabilityFactor }
        : base, 0, undefined, [], undefined, undefined, !fixedCost);
      if (!result) continue;
      explosion.hits.push({ lane, hit: result.hit });
      formation[lane] = result.state;
    }
    if (compression) remainingAtOrigin = 0;
    else if (fixedCost) remainingAtOrigin = Math.max(0, power - (payload?.stackCost ?? EXPLOSION_BALANCE.stackCost));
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
    if (enemy.hp <= 0 || enemy.revivalPending) continue;
    const remaining = lane === origin ? remainingAtOrigin : enemy.explosionStack;
    const addition = lane === origin ? payload?.stack : payload?.adjacentStack;
    const amount = effects?.stackGrant(enemy, addition ?? 0, lane, log) ?? addition ?? 0;
    if (amount) stackGrants.push({ lane, amount });
    const explosionStack = remaining + amount;
    if (explosionStack !== enemy.explosionStack) formation[lane] = { ...enemy, explosionStack };
  }
  // 기존 폭발을 버틴 실탄별·대상별 상처 비용만 사용한다. 새 폭발치는 다음 기폭부터 읽는다.
  for (const lane of woundCosts) {
    const enemy = formation[lane]!;
    if (!enemy.hp) continue;
    const amount = effects?.adjust('fractureStacks', 0, log, { lane });
    if (!amount) continue;
    formation[lane] = { ...enemy, explosionStack: enemy.explosionStack + amount };
    stackGrants.push({ lane, amount });
  }
  return { formation, hits, woundCosts, attemptedHits, explosion, stackGrants, remainingAtOrigin, shockAllocation,
    ...discharge, chargeRemaining: exactAmount(rawCharge(charged) - rawCharge(discharge.chargeSpent)) };
}
