import { operationAmmo } from './ammoCatalog';
import { MODS, ZONES, type Mod, type Zone } from './tactics';
import { isV24OrLater, isV19OrLater, isV17OrLater, isV16OrLater, isV14OrLater, isV13OrLater, isV12OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { AttachmentEffects, decayVulnerability, highestDirectHit, type Activation } from './attachmentEffects';
import type { AmmoFamily } from '../combat/types';
import { WEAPON_DEFINITIONS } from '../data/weaponDefinitions';
import { heatDamagePercent, WEAPON_HEAT_BALANCE, WOUND_BALANCE } from './combatBalance';
import { directPercent, resolveDamage, resolveShotImpact } from './shotImpact';
import type { DamageInstance, ExplosionEvent, DamageTarget } from './shotImpact';
import { addAmount, type WeaponShock, rawCharge, type Charge, type ExactAmount } from './weaponCharge';
export { resolveDamage } from './shotImpact';
export type { DamageInstance } from './shotImpact';

import { SupportEffects, type SupportActivation } from './supportEffects';
export const P220 = { name: 'P220', capacity: WEAPON_DEFINITIONS.p220.baseMagazineCapacity } as const;

export * from './ammoCatalog';
import { chargeEventsFor, deckPreserve, ammo as activeAmmo, ammoForEra, dischargeEligible, isRoundForEra, isSupport, type HistoricalGrants, type Round, type SupportRound } from './ammoCatalog';
export interface Scenario {
  maxHp: number;
  distance: number;
  approach: number;
  initialHp?: number;
  initialHeat?: number;
  initialVulnerability?: number;
  initialExplosion?: number;
  adjacentHp?: number;
}
export const defaultScenario: Readonly<Scenario> = { maxHp: Infinity, distance: 3, approach: 1 };
export function validScenario({ maxHp, distance, approach, initialHp, initialHeat = 0, initialVulnerability = 0, initialExplosion = 0, adjacentHp }: Scenario): boolean {
  const positiveInteger = (value: number) => Number.isSafeInteger(value) && value > 0;
  return (maxHp === Infinity || positiveInteger(maxHp)) && positiveInteger(distance) && positiveInteger(approach)
    && (initialHp === undefined || (Number.isFinite(maxHp) && positiveInteger(initialHp) && initialHp <= maxHp))
    && (adjacentHp === undefined || positiveInteger(adjacentHp))
    && [initialHeat, initialVulnerability, initialExplosion].every(n => Number.isSafeInteger(n) && n >= 0);
}
export interface Encounter extends Scenario, DamageTarget, WeaponShock {
  adjacentTarget?: Encounter;
  bank?: number;
  hasFired: boolean;
  weaponHeat: number;
  turns: number;
  actions: number;
  phase: NonNullable<DamageTarget['phase']>;
}
export function startEncounter(scenario: Scenario): Encounter {
  if (!validScenario(scenario)) throw new RangeError('체력은 무한 또는 양의 정수, 거리와 접근은 양의 정수여야 합니다.');
  return {
    ...scenario, weaponCharge: 0, weaponChargeRate: 0, hp: scenario.initialHp ?? scenario.maxHp,
    weaponHeat: scenario.initialHeat ?? WEAPON_HEAT_BALANCE.initial,
    turns: 0, actions: 0, wound: 0, explosionStack: scenario.initialExplosion ?? 0,
    adjacentTarget: scenario.adjacentHp ? startEncounter({
      maxHp: scenario.adjacentHp, distance: scenario.distance, approach: scenario.approach,
    }) : undefined,
    hasFired: false, shotsThisTurn: 0, directHitsThisTurn: 0,
    previousQualifyingHit: null, qualifyingHitCount: 0,
    vulnerable: scenario.initialVulnerability ? { percent: scenario.initialVulnerability, remaining: activeAmmo.vulnerability.turns } : null,
    phase: 'planning',
  };
}
interface ShotEffect {
  source: Exclude<Round, 'copy' | SupportRound> | null;
  bonus: number;
  chargeEvents?: readonly number[];
}
export interface Shot extends ShotEffect {
  movement?: { id: string; from: number; to: number };
  index: number;
  round: Round;
  baseDamage: number;
  preHeatDamage: number;
  damage: ExactAmount;
  percent: number;
  applied: boolean;
  heatBefore: number;
  heatAfter: number;
  chargeGrant?: number;
  chargeRateGrant?: number;
  chargeRateAfter?: Charge;
  chargeBefore?: Charge;
  chargeAfter?: Charge;
  /** 충전된 유효 공격이 방출을 시도했을 때 소모한 충격 원수치. */
  chargeSpent?: Charge;
  shockDamage?: ExactAmount;
  shockAllocation?: DamageInstance;
  before: number;
  after: number;
  removed: number;
  hits: readonly DamageInstance[];
  woundApplied: number;
  /** 다단 타격으로 상처 1을 소모한 대형 위치. */
  woundCosts: number[];
  explosion: ExplosionEvent | null;
  appliedVulnerability: number;
  vulnerabilityTurns?: number;
  activations: Activation[];
  supportUses: { index: number; useful: boolean }[];
  preserved: boolean;
  retainedCopyId?: number;
  bankUsed: number;
  spentHeat: number;
  convertedWound: number;
  convertedStack: number;
  stackGrants: { lane: number; amount: number }[];
  inheritance?: { lane: number; wound: number; explosionStack: number };
  directBases: { original: number; adjusted: number }[];
}

export interface EchoHit { shotIndex: number; hit: DamageInstance; activations: Activation[] }

export function lockMagazine(slots: readonly (Round | null)[], capacity: number, era: BalanceEra = 'current'): readonly Round[] | null {
  const copy = Array.from(slots);
  return capacity > 0 && copy.length === capacity && copy.every(r => isRoundForEra(r, era)) ? Object.freeze(copy) : null;
}

type Event = { kind: 'support'; support: SupportActivation } | { kind: 'shot'; shot: Shot } | { kind: 'echo'; echo: EchoHit } | { kind: 'turn'; cooling: number; activations: Activation[] } | { kind: 'approach' | 'cleanup' | 'victory' | 'defeat' };
export type Frame = Event & { state: Encounter };

function lethalHit(hit: DamageInstance) {
  return (hit.before > 0 && hit.after === 0) || (hit.shared && hit.shared.before > 0 && hit.shared.after === 0);
}

export interface ReplayRules {
  legacyDetonation?: boolean;
  legacyShockHeat?: boolean;
  legacyCarryoverWounds?: boolean;
  legacyFixedWounds?: boolean;
  legacyShockCharge?: boolean;
  legacyAutoDischarge?: boolean;
  legacyDoublingShock?: boolean;
  legacyVulnerability?: boolean;
  legacyInstantContact?: boolean;
  legacyGrants?: HistoricalGrants;
  legacyPreserve?: boolean;
  /** 빈 칸을 제외하고 지원탄은 포함한 발사 순서 (0부터). */
  dischargeIndex?: number;
}

/** Per-magazine state follows actual cartridges across target changes. */
export function magazineResolution(locked: readonly Round[], loadout: LoadoutSnapshot, bank = 0, era: BalanceEra = 'current',
  { legacyDetonation, legacyShockHeat, legacyCarryoverWounds, legacyFixedWounds, legacyShockCharge, legacyAutoDischarge, legacyDoublingShock, legacyVulnerability,
    legacyGrants, legacyPreserve, dischargeIndex, mods, zone, standardCount, exhausting }: ReplayRules & {
      mods?: (Mod | undefined)[]; zone?: Zone; standardCount?: number; exhausting?: boolean[];
    } = {},
  startCharge: Charge = 0, deckMode = false) {
  if (locked.some(round => !isRoundForEra(round, era))) throw new RangeError('해당 판본에서 사용할 수 없는 탄약입니다.');
  const revised = isV12OrLater(era);
  const historical = era === 'original' || era === 'expanded';
  const carryoverWounds = isV19OrLater(era) && !legacyCarryoverWounds;
  const useF2 = isV24OrLater(era) && carryoverWounds && !legacyFixedWounds;
  const manual = isV19OrLater(era) && !legacyAutoDischarge;
  const validSelection = dischargeIndex === undefined ||
    (manual && rawCharge(startCharge) > 0n && dischargeEligible(locked, dischargeIndex));
  const ammo = ammoForEra(isV19OrLater(era) && legacyCarryoverWounds ? 'v18' : era, legacyGrants);
  const shockRule = !manual ? 'automatic' : legacyDoublingShock ? 'doubling'
    : era === 'v23' ? 'v23' : legacyShockCharge ? 'v24' : 'encounter';
  const encounterShock = manual && !legacyDoublingShock;
  const counts = new Map<Round, number>();
  for (const round of locked) counts.set(round, (counts.get(round) ?? 0) + 1);
  const largestGroup = Math.max(0, ...counts.values());
  let effect: ShotEffect & { pursuitDamage?: number; linkedHits?: number } = { source: null, bonus: 0 };
  const retainSpecial = deckMode && !legacyPreserve;
  const support = new SupportEffects(bank, !revised, era);
  let previousOrigin: number | undefined;
  let previousDamage = 0;
  let previousFamily: AmmoFamily | 'SHOCK' | undefined;
  let setupBefore = false;
  let previousRound: Round | undefined;
  let firedDirectHitThisTurn = false;
  let killPending = false;
  const equipment = new AttachmentEffects(loadout, era, legacyVulnerability);

  function activate(round: SupportRound, index: number, weapon: { weaponHeat: number; hasFired: boolean }) {
    const activations: Activation[] = [];
    const heat = weapon.hasFired || mods ? weapon.weaponHeat : equipment.adjust('openingHeat', weapon.weaponHeat, activations);
    const result = support.activate(round, index, heat);
    if (deckMode && round === 'preserve_round' && result.applied) result.note = retainSpecial ? deckPreserve.summary : '첫 타격 +10';
    if (!historical && result.applied) {
      if (round === 'overheat_round') result.heatAfter += ammo.overheat_round.immediateHeat;
      if (round === 'insulate_round') result.heatAfter += 20;
    }
    result.heatAfter += equipment.adjust('heatOnShot', 0, activations, { shot: index + 1 });
    if (mods?.[index] === 'incendiary') result.heatAfter += MODS.incendiary.value;
    previousRound = round;
    previousFamily = undefined;
    setupBefore = !historical && result.applied;
    return { ...result, activations };
  }

  function fire<T extends DamageTarget>(formation: readonly T[], origin: number, index: number,
    weapon: WeaponShock & { weaponHeat: number; hasFired: boolean }, affectedIndices?: readonly number[], secondary?: number,
    shareWith?: (formation: readonly T[], target: T) => T | undefined, threatens?: (target: T) => boolean, distance?: number) {
    const round = locked[index]!;
    const mod = mods?.[index];
    if (isSupport(round)) throw new Error('지원탄에는 공격 표적을 지정할 수 없습니다.');
    const afterKill = killPending;
    killPending = false;
    let state = formation[origin]!;
    const pending = support.pending;
    const activations: Activation[] = [];
    // 복제탄은 원본 탄의 조건부 보너스를 보존하고, 발사 시점의 배율로 피해를 계산한다.
    if (round !== 'copy') {
      const base = ammo[round].base;
      let bonus = 0;
      if (round === 'follow_up') {
        const ratio = equipment.adjust('inheritancePercent', ammo.follow_up.previousRatio * 100, activations);
        bonus = previousDamage * ratio / 100;
      }
      if (round === 'finisher' && index === locked.length - 1) bonus = base * ammo.finisher.lastBonus;
      if (round === 'execution' && Number.isFinite(state.maxHp) && state.hp * 100 <= state.maxHp * ammo.execution.threshold) {
        bonus = base * ammo.execution.bonus;
      }
      if (round === 'resonance') bonus = largestGroup * ammo.resonance.perRound;
      if (round === 'mixed') {
        bonus = counts.size * ammo.mixed.perType;
        if ('distinctThreshold' in ammo.mixed && counts.size >= ammo.mixed.distinctThreshold) bonus += ammo.mixed.distinctBonus;
      }
      if (round === 'convergence_round') bonus = state.qualifyingHitCount * ammo[round].perPriorHit;
      if (round === 'relay_round' && previousOrigin !== undefined && origin !== previousOrigin) {
        const ratio = historical ? 75 : equipment.adjust('inheritancePercent', 75, activations);
        bonus = Math.min(24, Math.floor(previousDamage * ratio / 100));
      }
      effect = { source: round, bonus,
        chargeEvents: chargeEventsFor(round, index === locked.length - 1, shockRule, mod === 'rapid') };
      if (round === 'linked_round') effect.linkedHits = Math.min(2, support.activated.size);
      if (round === 'pursuit_round' && previousFamily !== undefined && previousFamily !== ammo[round].family) {
        effect.pursuitDamage = ammo[round].pursuitDamage;
      }
    }
    const { source } = effect;
    // 복제탄도 실제 표적의 취약을 다시 확인한다. 원본에 저장하거나 추가 타격에 더하지 않는다.
    const bonus = effect.bonus + (source === 'pain' && state.vulnerable && 'vulnerableBaseBonus' in ammo.pain
      ? ammo.pain.vulnerableBaseBonus : 0);
    let heatBefore = weapon.hasFired || mods ? weapon.weaponHeat : equipment.adjust('openingHeat', weapon.weaponHeat, activations);
    const vent = source === 'vent_round' ? Math.min(heatBefore, 20) : 0;
    heatBefore -= vent;
    const converted = source === 'transmute_round' ? Math.min(4, state.wound) : 0;
    if (converted) {
      state = { ...state, wound: state.wound - converted };
      formation = formation.map((enemy, lane) => lane === origin ? state : enemy);
    }
    let percent = source ? state.vulnerable?.percent ?? 0 : 0;
    if (source === 'pain') percent *= ammo.pain.bonusFactor;
    const definition = source ? ammo[source] : undefined;
    const chargeBefore = isV17OrLater(era) ? weapon.weaponCharge ?? 0 : 0;
    const releasing = !!source && definition?.family !== 'SHOCK' && rawCharge(chargeBefore) > 0n
      && (!manual || (validSelection && index === dischargeIndex));
    // 이전 교전은 전량 방출과 당시의 열 보정을 각각 재현한다.
    const legacyFullDamage = manual || (carryoverWounds && !legacyShockHeat) ? undefined : legacyShockHeat
      ? Math.round(Number(chargeBefore) * heatDamagePercent(heatBefore) * (100 + percent) / 10_000)
      : Math.round(Number(chargeBefore) * (100 + percent) / 100);
    const base = definition?.base ?? 0;
    const hitCount = definition && 'hits' in definition ? definition.hits : 1;
    const baseHits: number[] = base > 0 ? Array(hitCount).fill(base) : [];
    if (definition && 'secondHit' in definition) baseHits.push(definition.secondHit);
    if (effect.pursuitDamage) baseHits.push(effect.pursuitDamage);
    const lanes: number[] = [];
    if (source === 'fork_round' && secondary !== undefined) {
      lanes[baseHits.length] = secondary;
      baseHits.push(base);
    }
    for (let i = 0; i < (effect.linkedHits ?? 0); i++) baseHits.push(historical ? 4 : 6);
    if (pending.has('repeat_round') && base) baseHits.push(base);
    if (mod === 'rapid' && base > 0) baseHits.push(MODS.rapid.value);
    const terminal = pending.has('terminal_round') && base
      ? (source === 'finisher' && !bonus ? base : 0) + (historical ? 0 : (locked.length - index - 1) * 5) : 0;
    const preserved = pending.has('preserve_round') && round !== 'standard' && (historical || !!source);
    const flat = vent + terminal + (preserved && !historical ? 10 : 0) + support.bank + (pending.get('heat_charge_round')?.value ?? 0)
      + (pending.has('lead_round') ? 6 : 0) + (mod === 'overcharge' ? MODS.overcharge.value : 0);
    const amplified = !isV24OrLater(era) && pending.has('amplify_round') ? 2 : 1;
    const intrinsicTransfer = definition && 'transferBps' in definition ? definition.transferBps : 0;
    const conduct = pending.has('conduct_round');
    const transferBps = conduct && !historical ? Math.max(5000, intrinsicTransfer) : intrinsicTransfer;
    const before = state.hp;
    let preHeatDamage = 0;
    const directBases: Shot['directBases'] = [];
    const rawBases = baseHits.map((baseHit, hit) => baseHit + (hit === 0 ? bonus + flat : 0));
    const equipmentBases = revised ? rawBases : baseHits;
    const highestHit = highestDirectHit(equipmentBases);
    const powers = baseHits.map((baseHit, hit) => (target: T) => {
      const adjusted = equipment.direct(rawBases[hit]!, {
        magazine: locked, slot: index, hit, hits: baseHits.length, originalBase: equipmentBases[hit]!, highestHit, setupBefore, target,
        printedBase: baseHit, standardCount, exhausting: exhausting?.[index], distance,
        afterKill, previousRound, firedDirectHitThisTurn: firedDirectHitThisTurn || hit > 0, threatens: threatens && (() => threatens(target)),
      }, activations);
      directBases.push({ original: baseHit, adjusted });
      const vulnerabilityPercent = lanes[hit] === undefined ? percent : target.vulnerable?.percent ?? 0;
      preHeatDamage += adjusted * (100 + vulnerabilityPercent) / 100 * (directPercent(target) / 100);
      return { base: adjusted, vulnerabilityPercent, heatPercent: heatDamagePercent(heatBefore) };
    });
    const payload = definition && 'stack' in definition ? { ...definition, stack: definition.stack * amplified,
      adjacentStack: ('adjacentStack' in definition ? definition.adjacentStack : 0) * amplified }
      : isV13OrLater(era) && source === 'pain' ? { stack: 0, vulnerabilityFactor: ammo.pain.bonusFactor } : undefined;
    const detonation = mod === 'sustain' ? { stack: 0, ...payload, stackCost: 0 }
      : era === 'v28' && index === locked.length - 1 ? { stack: 0, ...payload, lastRound: true } : payload;
    const impact = resolveShotImpact(formation, origin, source ? round : null, powers, transferBps,
      detonation, equipment, activations, affectedIndices, lanes,
      conduct && historical ? Math.max(3000, transferBps) : transferBps, shareWith,
      manual ? 'current' : isV16OrLater(era) ? 'v16' : revised ? 'v15' : legacyDetonation ? 'pre-detonation-fix' : 'v11',
      releasing ? { charge: chargeBefore, percent, legacyFullDamage, legacyPartial: !encounterShock } : undefined, useF2);
    state = impact.formation[origin]!;
    const { hits, explosion, attemptedHits, shockAllocation, chargeSpent, shockDamage } = impact;
    // 발사한 탄의 고유 충전만 처리한다. 명중 수, 사망, 보호막과 무관하다.
    const { chargeEvents, chargeRateGrant } = effect.chargeEvents && era === 'v28'
      ? equipment.charge(effect.chargeEvents, activations)
      : { chargeEvents: effect.chargeEvents, chargeRateGrant: effect.chargeEvents?.length ?? 0 };
    const chargeGrant = chargeEvents?.reduce((sum, amount) => sum + amount, 0) ?? 0;
    const chargeAfter = releasing ? impact.chargeRemaining : addAmount(chargeBefore, chargeGrant);
    const chargeRateAfter = encounterShock ? addAmount(weapon.weaponChargeRate ?? 0, chargeRateGrant) : undefined;
    const baseDamage = baseHits.slice(0, attemptedHits).reduce((sum, value) => sum + value, 0);
    const damage = hits.reduce<ExactAmount>((sum, hit) => addAmount(sum, hit.damage),
      addAmount(shockAllocation?.damage ?? 0, explosion?.hits.find(entry => entry.lane === origin)?.hit.damage ?? 0));
    previousDamage = hits.reduce((sum, hit) => sum + (hit.beforeHeatZone ?? hit.modifiedDamage), 0);
    const after = state.hp;
    const applied = source === 'vulnerability' && after > 0;
    const woundApplied = after > 0 && definition && 'wound' in definition ? definition.wound * amplified : 0;
    const vulnerable = applied ? equipment.vulnerability(state.vulnerable, ammo.vulnerability.turns, activations) : state.vulnerable;
    const appliedVulnerability = applied ? vulnerable!.percent : 0;
    const vulnerabilityTurns = applied ? vulnerable!.remaining : 0;
    const stackApplied = impact.stackGrants.length > 0;
    setupBefore = historical ? applied && !hits.length && !explosion?.hits.length
      : applied || woundApplied > 0 || (after > 0 && converted > 0) || stackApplied;
    const intrinsicHeat = (mods && round === 'standard' ? operationAmmo.standard.heat : ammo[round].heat) * (pending.has('overheat_round') ? 2 : 1);
    const heatAfter = heatBefore + (mod === 'incendiary' ? MODS.incendiary.value : 0) + (revised
      ? equipment.adjust('heatOnAttack', intrinsicHeat, activations, { shot: support.attacks + 1 })
      : equipment.adjust('heatOnShot', intrinsicHeat, activations, { shot: index + 1 }));
    previousRound = round;
    firedDirectHitThisTurn ||= hits.length > 0;
    previousOrigin = origin;
    previousFamily = ammo[round].family;
    const echoPower = after > 0 && definition && 'echoDamage' in definition ? definition.echoDamage : undefined;
    const convertedStack = isV16OrLater(era) && !state.hp ? 0
      : equipment.stackGrant(state, converted * (historical ? 2 : 3) * (revised ? amplified : 1), origin, activations);
    if (convertedStack) impact.stackGrants.push({ lane: origin, amount: convertedStack });
    impact.formation[origin] = { ...state, shotsThisTurn: state.shotsThisTurn + 1, wound: state.wound + woundApplied, explosionStack: state.explosionStack + convertedStack, vulnerable };
    const removed = before === Infinity ? 0 : before - after;
    const applicable: Record<SupportRound, boolean> = {
      amplify_round: !!woundApplied || stackApplied || (revised && convertedStack > 0),
      conduct_round: hits.some(h => h.ownTransferBps > intrinsicTransfer), repeat_round: !!base && hits.some(h => h.directIndex === baseHits.length - 1),
      preserve_round: preserved, terminal_round: !!terminal, overheat_round: ammo[round].heat > 0,
      lead_round: !!base, heat_charge_round: !!base, bank_round: false, insulate_round: false,
    };
    const waitForSpecial = retainSpecial && pending.has('preserve_round') && !preserved;
    const supportUses = [...pending.values()].filter(a => ['다음 탄', '남은 탄'].includes(ammo[a.round].scope)
      && !(waitForSpecial && a.round === 'preserve_round'))
      .map(a => ({ index: a.index, useful: applicable[a.round] }));
    const bankUsed = support.bank;
    support.consumeAttack(waitForSpecial);
    const shot: Shot = {
      index, round, stackGrants: impact.stackGrants, supportUses, preserved: preserved && (!deckMode || retainSpecial), bankUsed, spentHeat: vent, convertedWound: converted, convertedStack, before, after, removed, baseDamage, preHeatDamage, damage, percent, applied, heatBefore, heatAfter,
      hits, woundApplied, woundCosts: impact.woundCosts, source, bonus, explosion, ...(isV17OrLater(era) && { chargeBefore, chargeAfter, chargeGrant, shockDamage,
        ...(encounterShock && { chargeRateAfter, chargeEvents }),
        ...(era === 'v28' && chargeEvents && { chargeRateGrant }),
        ...(releasing && { chargeSpent }), ...(shockAllocation && { shockAllocation }) }), appliedVulnerability, ...(revised && { vulnerabilityTurns }), activations, directBases,
    };
    // 사망 처리로 지워지기 전의 상처와 이번 기폭에서 소모하고 남은 양만 복사한다.
    const divisor = historical || after > 0 ? 2 : 1;
    const wound = Math.floor(formation[origin]!.wound / divisor);
    const explosionStack = Math.floor(impact.remainingAtOrigin / divisor);
    const inheritance = source === 'bequest_round' && (wound || explosionStack)
      && (!historical || hits.some(h => h.lane === origin && h.after === 0)) ? { wound, explosionStack } : undefined;
    // 이번 공격의 직접·분담·기폭 피해만 본다. 사망 처리나 파열을 다시 실행하지 않는다.
    if (equipment.killChain) killPending = hits.some(lethalHit) || !!(shockAllocation && lethalHit(shockAllocation)) || !!explosion?.hits.some(({ hit }) => lethalHit(hit));
    return { formation: impact.formation, shot, echoPower, inheritance };
  }

  function echo<T extends DamageTarget>(target: T, power: number, heat: number) {
    const activations: Activation[] = [];
    const result = resolveDamage(target, 'echo', { base: power, vulnerabilityPercent: target.vulnerable?.percent ?? 0,
      heatPercent: heatDamagePercent(heat) }, 0, equipment, activations);
    return result && { ...result, activations };
  }

  function cool(weaponHeat: number) {
    const activations: Activation[] = [];
    const ordinaryRate = support.pending.has('insulate_round') ? WEAPON_HEAT_BALANCE.turnCoolingBps
      : equipment.adjust('coolingRateBps', WEAPON_HEAT_BALANCE.turnCoolingBps, activations);
    const rate = zone ? Math.min(10000, Math.max(0, ordinaryRate + ZONES[zone].coolingBps)) : ordinaryRate;
    const cooling = support.pending.has('insulate_round') ? 0
      : equipment.adjust('cooling', weaponHeat * (rate / 10_000), activations, { max: weaponHeat });
    return { cooling, activations };
  }
  // 연쇄 사망 처리 후 실제 수신자가 확정돼야 다음 타격의 상태 조건을 열 수 있다.
  function inherit(shot: Shot, lane: number, target: DamageTarget, gift: { wound: number; explosionStack: number }) {
    shot.inheritance = { ...gift, lane };
    target.wound += gift.wound;
    target.explosionStack += gift.explosionStack;
    if (!historical) setupBefore = true;
  }
  const woundDecay = carryoverWounds ? (useF2 ? 'f2' : 'fixed') : equipment.adjust('woundLossRateBps', WOUND_BALANCE.legacyLossBps, []);
  const movementPercent = equipment.adjust('movementPercent', 100, []);
  const preserveWound = equipment.adjust('preventWoundDecay', 0, []) > 0;
  function endTurn<T extends DamageTarget>(target: T) {
    const result = endTargetTurn(target, target.vulnerable && preserveWound ? 0 : woundDecay);
    delete result.pushedThisTurn;
    return result;
  }
  const flash = (living: DamageTarget[], log: Activation[]) => equipment.applyDeathFlash(living, log);
  // 모든 적의 행동이 끝나 실제 다음 준비 단계에 들어갈 때 무기당 한 번만 호출한다.
  function beginNextTurn(weapon: WeaponShock) {
    if (!manual) return;
    const stored = weapon.weaponCharge ?? 0;
    weapon.weaponCharge = addAmount(stored, encounterShock ? weapon.weaponChargeRate ?? 0 : stored);
  }
  return { fire, echo, cool, flash, activate, support, inherit, endTurn, movementPercent, validSelection, beginNextTurn, equipment,
    usesMeterRadius: !manual };
}

export function endTargetTurn<T extends DamageTarget>(target: T, decay: 'f2' | 'fixed' | number = 'f2'): T {
  const wound = typeof decay === 'number'
    ? Number(BigInt(target.wound) * BigInt(10_000 - decay) / 10_000n)
    : Math.max(0, target.wound - (decay === 'fixed' ? WOUND_BALANCE.legacyFixedLoss
      : Math.max(WOUND_BALANCE.minimumTurnLoss, Math.ceil(target.wound / 4))));
  return { ...target, shotsThisTurn: 0, directHitsThisTurn: 0, wound,
    previousQualifyingHit: null, qualifyingHitCount: 0 };
}

export function tickVulnerability<T extends DamageTarget>(target: T): T {
  return { ...target, vulnerable: decayVulnerability(target.vulnerable) };
}

/** Original single-target diagnostic adapter, including its passive adjacent dummy. */
export function* resolveVolley(start: Encounter, locked: readonly Round[], loadout: LoadoutSnapshot = {}, era: BalanceEra = 'current',
  rules?: ReplayRules): Generator<Frame, void> {
  if (start.phase !== 'planning' || !locked.every(r => isRoundForEra(r, era))) return;
  let state: Encounter = { ...start, phase: 'firing', ...(isV17OrLater(era) && { weaponCharge: start.weaponCharge ?? 0 }) };
  const magazine = magazineResolution(locked, loadout, start.bank, era, rules, start.weaponCharge);
  if (!magazine.validSelection) return;
  // 단일 표적 진단은 첫 탄창을 받을 때 장비가 정해진다. 게시한 프레임과 원본은 건드리지 않는다.
  const equipment = new AttachmentEffects(loadout, era, rules?.legacyVulnerability);
  function prepare(target: Encounter) {
    const adjacent = target.adjacentTarget;
    equipment.applyPlanningVulnerability(adjacent ? [target, adjacent] : [target], target.turns, enemy => enemy.distance);
  }
  if (isV13OrLater(era) && !start.turns && loadout.rail) {
    if (state.adjacentTarget) state.adjacentTarget = { ...state.adjacentTarget };
    prepare(state);
  }
  const echoes: { shotIndex: number; power: number; heat: number }[] = [];
  for (const [index, round] of locked.entries()) {
    if (state.hp <= 0) break;
    if (isSupport(round)) {
      const support = magazine.activate(round, index, state);
      state = { ...state, hasFired: true, weaponHeat: support.heatAfter };
      yield { kind: 'support', state, support };
      continue;
    }
    const formation = state.adjacentTarget ? [state, state.adjacentTarget] : [state];
    const { formation: next, shot, echoPower, inheritance } = magazine.fire(formation, 0, index, state, undefined, state.adjacentTarget && state.adjacentTarget.hp > 0 ? 1 : undefined,
      undefined, target => target.distance <= target.approach * magazine.movementPercent / 100, state.distance);
    if (isV14OrLater(era) && loadout.rail === 'highIntensityFlashlight') {
      const deaths = next.filter((enemy, lane) => !enemy.hp && formation[lane]!.hp).length;
      if (deaths) next.forEach((enemy, lane) => {
        if (enemy.hp) next[lane] = { ...enemy };
      });
      const survivors = next.filter(e => e.hp > 0);
      for (let i = 0; i < deaths; i++) magazine.flash(survivors, shot.activations);
    }
    if (inheritance && next[1]?.hp) {
      next[1] = { ...next[1] };
      magazine.inherit(shot, 1, next[1], inheritance);
    }
    state = { ...next[0]!, adjacentTarget: next[1], hasFired: true, weaponHeat: shot.heatAfter, ...(isV17OrLater(era) && { weaponCharge: shot.chargeAfter, weaponChargeRate: shot.chargeRateAfter }) };
    if (echoPower) echoes.push({ shotIndex: index, power: echoPower, heat: shot.heatBefore });
    yield { kind: 'shot', state, shot };
  }
  for (const { shotIndex, power, heat } of echoes) {
    const result = magazine.echo(state, power, heat);
    if (!result) continue;
    state = result.state;
    yield { kind: 'echo', state, echo: { shotIndex, hit: result.hit, activations: result.activations } };
  }
  const { cooling, activations } = magazine.cool(state.weaponHeat);
  state = { ...magazine.endTurn(state), bank: magazine.support.prepared, turns: state.turns + 1, weaponHeat: state.weaponHeat - cooling };
  yield { kind: 'turn', state, cooling, activations };
  if (!state.hp) {
    yield { kind: 'victory', state: { ...state, phase: 'victory', bank: 0, weaponHeat: WEAPON_HEAT_BALANCE.initial, ...(isV17OrLater(era) && { weaponCharge: 0, weaponChargeRate: 0 }) } };
    return;
  }
  state = { ...state, phase: 'approach', actions: state.actions + 1, distance: Math.max(0, state.distance - state.approach * magazine.movementPercent / 100) };
  yield { kind: 'approach', state };
  if (!state.distance) {
    yield { kind: 'defeat', state: { ...state, phase: 'defeat', bank: 0, weaponHeat: WEAPON_HEAT_BALANCE.initial, ...(isV17OrLater(era) && { weaponCharge: 0, weaponChargeRate: 0 }) } };
    return;
  }
  state = { ...tickVulnerability(state), phase: 'planning' };
  magazine.beginNextTurn(state);
  if (isV13OrLater(era) && state.adjacentTarget) state.adjacentTarget = tickVulnerability(magazine.endTurn(state.adjacentTarget));
  if (isV13OrLater(era) && loadout.rail) prepare(state);
  yield { kind: 'cleanup', state };
}
