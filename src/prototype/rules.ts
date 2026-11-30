import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { AttachmentEffects, type Activation } from './attachmentEffects';
import type { AmmoFamily } from '../combat/types';
import { WEAPON_DEFINITIONS } from '../data/weaponDefinitions';
import { heatDamagePercent, WEAPON_HEAT_BALANCE } from './combatBalance';
import { resolveDamage, resolveShotImpact } from './shotImpact';
import type { DamageInstance, ExplosionEvent, DamageTarget } from './shotImpact';
export { resolveDamage } from './shotImpact';
export type { DamageInstance } from './shotImpact';

export const P220 = { name: 'P220', capacity: WEAPON_DEFINITIONS.p220.baseMagazineCapacity } as const;

export const ammo = {
  standard: { name: '표준탄', family: 'HEALTH', base: 10, heat: 16 },
  reinforced: { name: '강화탄', family: 'HEALTH', base: 20, heat: 3 },
  follow_up: { name: '후속탄', family: 'HEALTH', base: 8, previousRatio: 0.5, heat: 5 },
  finisher: { name: '종결탄', family: 'HEALTH', base: 8, lastBonus: 1, heat: 12 },
  execution: { name: '처형탄', family: 'HEALTH', base: 6, threshold: 30, bonus: 2.5, heat: 9 },
  vulnerability: { name: '취약탄', family: 'HEALTH', base: 0, percent: 25, turns: 2, heat: 5 },
  pain: { name: '고통탄', family: 'HEALTH', base: 10, bonusFactor: 2, heat: 7 },
  resonance: { name: '동조탄', family: 'HEALTH', base: 6, perRound: 4, heat: 4 },
  mixed: { name: '혼합탄', family: 'HEALTH', base: 8, perType: 2, heat: 6 },
  copy: { name: '복제탄', family: 'HEALTH', base: 0, heat: 0 },
  wounding_round: { name: '절개탄', family: 'WOUND', base: 5, wound: 3, heat: 5 },
  serrated_round: { name: '톱니탄', family: 'WOUND', base: 3, wound: 6, heat: 5 },
  split_round: { name: '분열탄', family: 'HEALTH', base: 3, hits: 3, heat: 5 },
  pursuit_round: { name: '추격탄', family: 'HEALTH', base: 7, pursuitDamage: 5, heat: 5 },
  echo_round: { name: '반향탄', family: 'HEALTH', base: 5, echoDamage: 5, heat: 5 },
  conduit_round: { name: '매개탄', family: 'IMPACT', base: 4, transferBps: 4000, heat: 5 },
  pulse_round: { name: '맥동탄', family: 'IMPACT', base: 4, hits: 2, transferBps: 2000, heat: 5 },
  wedge_round: { name: '쐐기탄', family: 'HEALTH', base: 2, secondHit: 8, heat: 5 },
  convergence_round: { name: '집속탄', family: 'HEALTH', base: 4, perPriorHit: 2, heat: 5 },
  explosive: { name: '폭발탄', family: 'EXPLOSION', base: 5, heat: 5, stack: 4 },
  highExplosive: { name: '고폭탄', family: 'EXPLOSION', base: 6, heat: 5, stack: 6 },
  stickyCharge: { name: '접착폭약탄', family: 'EXPLOSION', base: 1, heat: 5, stack: 8 },
  dispersal: { name: '확산탄', family: 'EXPLOSION', base: 3, heat: 5, stack: 2, adjacentStack: 2 },
  residual: { name: '잔류탄', family: 'EXPLOSION', base: 8, heat: 5, stack: 0, consumption: 0.25 },
} as const satisfies Record<string, { name: string; family: AmmoFamily; base: number; heat: number } & Record<string, string | number>>;
export type Round = keyof typeof ammo;
export function isRound(value: unknown): value is Round {
  return typeof value === 'string' && Object.hasOwn(ammo, value);
}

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
export interface Encounter extends Scenario, DamageTarget {
  adjacentTarget?: Encounter;
  hasFired: boolean;
  weaponHeat: number;
  turns: number;
  actions: number;
  phase: NonNullable<DamageTarget['phase']>;
}
export function startEncounter(scenario: Scenario): Encounter {
  if (!validScenario(scenario)) throw new RangeError('체력은 무한 또는 양의 정수, 거리와 접근은 양의 정수여야 합니다.');
  return {
    ...scenario, hp: scenario.initialHp ?? scenario.maxHp,
    weaponHeat: scenario.initialHeat ?? WEAPON_HEAT_BALANCE.initial,
    turns: 0, actions: 0, wound: 0, explosionStack: scenario.initialExplosion ?? 0,
    adjacentTarget: scenario.adjacentHp ? startEncounter({
      maxHp: scenario.adjacentHp, distance: scenario.distance, approach: scenario.approach,
    }) : undefined,
    hasFired: false, shotsThisTurn: 0, directHitsThisTurn: 0,
    previousQualifyingHit: null, qualifyingHitCount: 0,
    vulnerable: scenario.initialVulnerability ? { percent: scenario.initialVulnerability, remaining: ammo.vulnerability.turns } : null,
    phase: 'planning',
  };
}
interface ShotEffect {
  source: Exclude<Round, 'copy'> | null;
  bonus: number;
}
export interface Shot extends ShotEffect {
  index: number;
  round: Round;
  baseDamage: number;
  preHeatDamage: number;
  damage: number;
  percent: number;
  applied: boolean;
  heatBefore: number;
  heatAfter: number;
  before: number;
  after: number;
  removed: number;
  hits: readonly DamageInstance[];
  woundApplied: number;
  explosion: ExplosionEvent | null;
  appliedVulnerability: number;
  activations: Activation[];
  directBases: { original: number; adjusted: number }[];
}

export interface EchoHit { shotIndex: number; hit: DamageInstance; activations: Activation[] }

function modifiedDamage(power: number, percent: number, heat: number): number {
  // 두 배율을 곱한 뒤 마지막에 한 번만 반올림한다.
  return Math.floor(power * (100 + percent) * heatDamagePercent(heat) / 10_000 + 0.5);
}

export function lockMagazine(slots: readonly (Round | null)[], capacity: number): readonly Round[] | null {
  const copy = Array.from(slots);
  return capacity > 0 && copy.length === capacity && copy.every(isRound) ? Object.freeze(copy) : null;
}

type Event = { kind: 'shot'; shot: Shot } | { kind: 'echo'; echo: EchoHit } | { kind: 'turn'; cooling: number; activations: Activation[] } | { kind: 'approach' | 'cleanup' | 'victory' | 'defeat' };
export type Frame = Event & { state: Encounter };

/** Per-magazine state follows actual cartridges across target changes. */
export function magazineResolution(locked: readonly Round[], loadout: LoadoutSnapshot) {
  const counts = new Map<Round, number>();
  for (const round of locked) counts.set(round, (counts.get(round) ?? 0) + 1);
  const largestGroup = Math.max(0, ...counts.values());
  let effect: ShotEffect & { pursuitDamage?: number } = { source: null, bonus: 0 };
  let previousDamage = 0;
  let previousFamily: AmmoFamily | undefined;
  let statusOnlyBefore = false;
  const equipment = new AttachmentEffects(loadout);

  function fire<T extends DamageTarget>(formation: readonly T[], origin: number, index: number,
    weapon: { weaponHeat: number; hasFired: boolean }, affectedIndices?: readonly number[]) {
    const round = locked[index]!;
    let state = formation[origin]!;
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
      if (round === 'mixed') bonus = counts.size * ammo.mixed.perType;
      if (round === 'convergence_round') bonus = state.qualifyingHitCount * ammo[round].perPriorHit;
      effect = { source: round, bonus };
      if (round === 'pursuit_round' && previousFamily !== undefined && previousFamily !== ammo[round].family) {
        effect.pursuitDamage = ammo[round].pursuitDamage;
      }
    }
    const { source, bonus } = effect;
    const heatBefore = weapon.hasFired ? weapon.weaponHeat : equipment.adjust('openingHeat', weapon.weaponHeat, activations);
    let percent = source ? state.vulnerable?.percent ?? 0 : 0;
    if (source === 'pain') percent *= ammo.pain.bonusFactor;
    const definition = source ? ammo[source] : undefined;
    const base = definition?.base ?? 0;
    const hitCount = definition && 'hits' in definition ? definition.hits : 1;
    const baseHits: number[] = base > 0 ? Array(hitCount).fill(base) : [];
    if (definition && 'secondHit' in definition) baseHits.push(definition.secondHit);
    if (effect.pursuitDamage) baseHits.push(effect.pursuitDamage);
    const transferBps = definition && 'transferBps' in definition ? definition.transferBps : 0;
    const before = state.hp;
    const directBases: Shot['directBases'] = [];
    const powers = baseHits.map((baseHit, hit) => (target: T) => {
      const adjusted = equipment.direct(baseHit + (hit === 0 ? bonus : 0), {
        magazine: locked, slot: index, hit, hits: baseHits.length, statusOnlyBefore, target,
      }, activations);
      directBases.push({ original: baseHit, adjusted });
      return modifiedDamage(adjusted, percent, heatBefore);
    });
    const payload = definition && 'stack' in definition ? definition : undefined;
    const impact = resolveShotImpact(formation, origin, source ? round : null, powers, transferBps, payload, equipment, activations, affectedIndices);
    state = impact.formation[origin]!;
    const { hits, explosion, attemptedHits } = impact;
    const baseDamage = baseHits.slice(0, attemptedHits).reduce((sum, value) => sum + value, 0);
    const preHeatDamage = directBases.reduce((sum, { adjusted }) => sum + adjusted * (100 + percent) / 100, 0);
    const damage = hits.reduce((sum, hit) => sum + hit.damage, 0) + (explosion?.hits.find(entry => entry.lane === origin)?.hit.damage ?? 0);
    previousDamage = hits.reduce((sum, hit) => sum + hit.modifiedDamage, 0);
    const after = state.hp;
    const applied = source === 'vulnerability' && after > 0;
    const woundApplied = after > 0 && definition && 'wound' in definition ? definition.wound : 0;
    const appliedVulnerability = applied ? equipment.adjust('vulnerabilityPercent', ammo.vulnerability.percent, activations) : 0;
    statusOnlyBefore = applied && !baseHits.length;
    const vulnerable = applied ? { percent: appliedVulnerability, remaining: ammo.vulnerability.turns } : state.vulnerable;
    const heatAfter = heatBefore + equipment.adjust('heatOnShot', ammo[round].heat, activations, { shot: index + 1 });
    previousFamily = ammo[round].family;
    const echoPower = after > 0 && definition && 'echoDamage' in definition ? definition.echoDamage : undefined;
    impact.formation[origin] = { ...state, shotsThisTurn: state.shotsThisTurn + 1, wound: state.wound + woundApplied, vulnerable };
    const removed = before === Infinity ? 0 : before - after;
    const shot: Shot = {
      index, round, before, after, removed, baseDamage, preHeatDamage, damage, percent, applied, heatBefore, heatAfter,
      hits, woundApplied, source, bonus, explosion, appliedVulnerability, activations, directBases,
    };
    return { formation: impact.formation, shot, echoPower };
  }

  function echo<T extends DamageTarget>(target: T, power: number, heat: number) {
    const activations: Activation[] = [];
    const damage = modifiedDamage(power, target.vulnerable?.percent ?? 0, heat);
    const result = resolveDamage(target, 'echo', damage, 0, equipment, activations);
    return result && { ...result, activations };
  }

  function cool(weaponHeat: number) {
    const activations: Activation[] = [];
    const cooling = equipment.adjust('cooling', weaponHeat * WEAPON_HEAT_BALANCE.turnCoolingRate, activations);
    return { cooling, activations };
  }
  return { fire, echo, cool };
}

export function endTargetTurn<T extends DamageTarget>(target: T): T {
  return { ...target, shotsThisTurn: 0, directHitsThisTurn: 0, wound: Math.floor(target.wound / 2),
    previousQualifyingHit: null, qualifyingHitCount: 0 };
}

export function tickVulnerability<T extends DamageTarget>(target: T): T {
  const status = target.vulnerable;
  return { ...target, vulnerable: status && status.remaining > 1 ? { ...status, remaining: status.remaining - 1 } : null };
}

/** Original single-target diagnostic adapter, including its passive adjacent dummy. */
export function* resolveVolley(start: Encounter, locked: readonly Round[], loadout: LoadoutSnapshot = {}): Generator<Frame, void> {
  if (start.phase !== 'planning' || !locked.every(isRound)) return;
  let state: Encounter = { ...start, phase: 'firing' };
  const magazine = magazineResolution(locked, loadout);
  const echoes: { shotIndex: number; power: number; heat: number }[] = [];
  for (const [index] of locked.entries()) {
    if (state.hp <= 0) break;
    const formation = state.adjacentTarget ? [state, state.adjacentTarget] : [state];
    const { formation: next, shot, echoPower } = magazine.fire(formation, 0, index, state);
    state = { ...next[0]!, adjacentTarget: next[1], hasFired: true, weaponHeat: shot.heatAfter };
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
  state = { ...endTargetTurn(state), turns: state.turns + 1, weaponHeat: state.weaponHeat - cooling };
  yield { kind: 'turn', state, cooling, activations };
  if (!state.hp) {
    yield { kind: 'victory', state: { ...state, phase: 'victory', weaponHeat: WEAPON_HEAT_BALANCE.initial } };
    return;
  }
  state = { ...state, phase: 'approach', actions: state.actions + 1, distance: Math.max(0, state.distance - state.approach) };
  yield { kind: 'approach', state };
  if (!state.distance) {
    yield { kind: 'defeat', state: { ...state, phase: 'defeat', weaponHeat: WEAPON_HEAT_BALANCE.initial } };
    return;
  }
  yield { kind: 'cleanup', state: { ...tickVulnerability(state), phase: 'planning' } };
}
