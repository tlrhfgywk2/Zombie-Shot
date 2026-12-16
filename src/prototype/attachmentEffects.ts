import { getEnabledAttachmentIds } from '../combat/AttachmentLoadout';
import { attachmentDefinition } from '../data/attachmentDefinitions';
import { PREVIOUS_ATTACHMENT_BALANCE, EXPANDED_ATTACHMENT_BALANCE, type BalanceEra } from '../data/previousAttachmentBalance';
import type { AttachmentId, AttachmentModifier, HitCondition, LoadoutSnapshot } from '../data/attachmentDefinitions';
import { ammo, type Round } from './ammoCatalog';
import { placementMatches, placementReasons, type Placement } from './placement';
import type { DamageTarget } from './shotImpact';

export interface Activation {
  id: AttachmentId;
  kind: Exclude<AttachmentModifier['kind'], 'highestBaseDamagePercent'>;
  before: number;
  after: number;
  hit?: number;
  lane?: number;
}

interface HitShape {
  hit: number;
  hits: number;
  originalBase: number;
  highestHit: number;
}

// 같은 피해가 여러 번 나오면 발사 순서가 가장 앞선 타격을 유지한다.
export function highestDirectHit(bases: readonly number[]): number {
  return bases.reduce((highest, base, hit) => base > bases[highest]! ? hit : highest, 0);
}

interface HitContext extends HitShape {
  magazine: readonly Round[];
  slot: number;
  setupBefore: boolean;
  previousRound?: Round;
  firedDirectHitThisTurn: boolean;
  threatens?: (target: DamageTarget) => boolean;
  target: DamageTarget;
}
const first = (c: HitShape) => c.hit === 0;
const lastSlot = (c: HitContext) => c.slot === c.magazine.length - 1;
const previousSame = (c: HitContext) => c.magazine[c.slot] === c.magazine[c.slot - 1];

const hitConditions: Partial<Record<HitCondition, (c: HitShape) => boolean>> = {
  first,
  every: () => true,
  single: c => c.hits === 1,
  afterFirst: c => c.hit > 0,
  firstMulti: c => c.hits > 1 && first(c),
  lastMulti: c => c.hits > 1 && c.hit === c.hits - 1,
};

const conditions: Partial<Record<HitCondition, (c: HitContext, threshold: number) => boolean>> = {
  matchingEnds: c => first(c) && lastSlot(c) && c.magazine[0] === c.magazine[c.slot],
  edge: c => first(c) && (c.slot === 0 || lastSlot(c)),
  firstAgainst: c => c.target.directHitsThisTurn === 0,
  repeatedTarget: (c, threshold) => first(c) && c.target.shotsThisTurn + 1 >= threshold,
  lowHealth: (c, threshold) => first(c) && Number.isFinite(c.target.maxHp) && c.target.hp * 100 <= c.target.maxHp * threshold,
  highHealth: (c, threshold) => first(c) && Number.isFinite(c.target.maxHp) && c.target.hp * 100 >= c.target.maxHp * threshold,
  consecutive: c => first(c) && previousSame(c),
  alternating: c => first(c) && !previousSame(c) && c.magazine.indexOf(c.magazine[c.slot]!) < c.slot,
  copy: c => first(c) && c.magazine[c.slot] === 'copy',
  firstInEncounter: c => !c.target.hasDirectHit,
  firstInTurn: c => !c.firedDirectHitThisTurn,
  threatening: c => !!c.threatens?.(c.target),
  lowHealthEachHit: (c, threshold) => Number.isFinite(c.target.maxHp) && c.target.hp * 100 <= c.target.maxHp * threshold,
  afterStatus: c => first(c) && c.setupBefore,
};

type ScalarHook = Exclude<AttachmentModifier['kind'], 'baseDamage' | 'capacity' | 'highestBaseDamagePercent'>;

/** Immutable loadout for one resolution. Each adjustment changes the event's input, never emits another hit. */
export class AttachmentEffects {
  private readonly modifiers;

  constructor(loadout: LoadoutSnapshot = {}, private readonly era: BalanceEra = 'current') {
    this.modifiers = getEnabledAttachmentIds(loadout, undefined, 'p220', era).flatMap(id => {
      const previous = (era === 'original' ? PREVIOUS_ATTACHMENT_BALANCE[id]?.directModifiers : undefined)
        ?? ((era === 'original' || era === 'expanded') ? EXPANDED_ATTACHMENT_BALANCE[id]?.directModifiers : undefined);
      return (previous ?? attachmentDefinition(id, era)!.modifiers).map(mod => ({ mod, id }));
    });
  }

  direct(base: number, context: HitShape | HitContext, log: Activation[] = []): number {
    let power = base;
    for (const { id, mod } of this.modifiers) {
      let bonus: number;
      if (mod.kind === 'highestBaseDamagePercent' && context.hit === context.highestHit) {
        bonus = Math.ceil(context.originalBase * mod.value / 100);
      } else if (mod.kind === 'baseDamage') {
        if (mod.condition === 'matchingEnds' && this.era === 'v11' && 'magazine' in context && context.magazine.length < 2) continue;
        const applies = (this.era === 'current' || this.era === 'v12') && Object.hasOwn(placementReasons, mod.condition) && 'magazine' in context
          ? first(context) && placementMatches(mod.condition as Placement, context.slot, context.magazine.length, context.previousRound, context.magazine)
          : hitConditions[mod.condition]?.(context)
          ?? ('target' in context && conditions[mod.condition]?.(context, mod.threshold ?? 0));
        if (!applies) continue;
        bonus = mod.value;
      } else continue;
      const after = Math.max(0, power + bonus);
      log.push({ id, kind: 'baseDamage', before: power, after, hit: context.hit });
      power = after;
    }
    return power;
  }

  vulnerability(previous: DamageTarget['vulnerable'], turns: number, log: Activation[] = []) {
    const percent = this.adjust('vulnerabilityPercent', ammo.vulnerability.percent, log);
    const remaining = this.adjust('vulnerabilityTurns', turns, log);
    if (this.era !== 'current' || !previous) return { percent, remaining };
    return { percent: Math.max(previous.percent, percent), remaining: Math.max(previous.remaining, remaining) };
  }

  // 준비 단계에 새로 만든 전투 상태에만 적용한다. 동률이면 기본 표적 순서를 유지한다.
  applyPlanningVulnerability<T extends DamageTarget>(targets: T[], turns: number, distance: (target: T) => number) {
    const log: Activation[] = [];
    const opening = turns === 0 ? this.adjust('openingVulnerability', 0, log) : 0;
    const focused = this.adjust('turnVulnerability', 0, log);
    if (!opening && !focused) return [];
    const living = targets.filter(e => e.hp > 0);
    if (!living.length) return [];
    const recipients = focused ? [living.reduce((a, b) => distance(a) <= distance(b) ? a : b)] : living;
    for (const enemy of recipients) enemy.vulnerable = this.vulnerability(enemy.vulnerable, opening || focused, log);
    return log;
  }

  stackGrant(target: DamageTarget, intrinsic: number, lane: number, log: Activation[]) {
    if (target.hp <= 0 || intrinsic <= 0) return 0;
    return target.vulnerable ? this.adjust('vulnerableStacks', intrinsic, log, { lane }) : intrinsic;
  }

  transferRate(base: number, vulnerable: boolean, log: Activation[], hit?: number) {
    if (!base && (this.era === 'original' || this.era === 'expanded')) return 0;
    const rate = base ? this.adjust('transferBps', base, log, { hit }) : 0;
    return vulnerable ? this.adjust('vulnerableTransferBps', rate, log, { hit }) : rate;
  }

  adjust(kind: ScalarHook, base: number, log: Activation[], options: { shot?: number; hit?: number; lane?: number; max?: number } = {}) {
    let result = base;
    for (const { id, mod } of this.modifiers) {
      if (mod.kind !== kind) continue;
      if (mod.kind === 'heatOnShot' && !mod.positions.includes(options.shot ?? 0)) continue;
      if (mod.kind === 'heatOnAttack' && (options.shot ?? 0) < mod.from) continue;
      const after = Math.max(0, Math.min(options.max ?? Infinity, result + mod.value));
      if (after !== result) log.push({ id, kind, before: result, after, hit: options.hit, lane: options.lane });
      result = after;
    }
    return result;
  }
}

export function magazineMovementPercent(loadout: LoadoutSnapshot): number {
  return new AttachmentEffects(loadout).adjust('movementPercent', 100, []);
}
