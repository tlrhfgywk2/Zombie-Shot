import { getEnabledAttachmentIds } from '../combat/AttachmentLoadout';
import { ATTACHMENT_DEFINITIONS } from '../data/attachmentDefinitions';
import type { AttachmentId, AttachmentModifier, HitCondition, LoadoutSnapshot } from '../data/attachmentDefinitions';
import type { Round } from './rules';
import type { DamageTarget } from './shotImpact';

export interface Activation {
  id: AttachmentId;
  kind: AttachmentModifier['kind'];
  before: number;
  after: number;
  hit?: number;
}

interface HitShape {
  hit: number;
  hits: number;
}

interface HitContext extends HitShape {
  magazine: readonly Round[];
  slot: number;
  statusOnlyBefore: boolean;
  target: DamageTarget;
}
const first = (c: HitShape) => c.hit === 0;
const lastSlot = (c: HitContext) => c.slot === c.magazine.length - 1;
const previousSame = (c: HitContext) => c.magazine[c.slot] === c.magazine[c.slot - 1];

const hitConditions: Partial<Record<HitCondition, (c: HitShape) => boolean>> = {
  single: c => c.hits === 1,
  afterFirst: c => c.hit > 0,
  firstMulti: c => c.hits > 1 && first(c),
  lastMulti: c => c.hits > 1 && c.hit === c.hits - 1,
};

const conditions: Partial<Record<HitCondition, (c: HitContext, threshold: number) => boolean>> = {
  matchingEnds: c => first(c) && lastSlot(c) && c.magazine[0] === c.magazine[c.slot],
  edge: c => first(c) && (c.slot === 0 || lastSlot(c)),
  firstAgainst: c => c.target.recipient !== 'neutral' && c.target.directHitsThisTurn === 0,
  repeatedTarget: (c, threshold) => c.target.recipient !== 'neutral' && first(c) && c.target.shotsThisTurn + 1 >= threshold,
  lowHealth: (c, threshold) => first(c) && Number.isFinite(c.target.maxHp) && c.target.hp * 100 <= c.target.maxHp * threshold,
  highHealth: (c, threshold) => first(c) && Number.isFinite(c.target.maxHp) && c.target.hp * 100 >= c.target.maxHp * threshold,
  consecutive: c => first(c) && previousSame(c),
  alternating: c => first(c) && !previousSame(c) && c.magazine.indexOf(c.magazine[c.slot]!) < c.slot,
  afterStatus: c => first(c) && c.statusOnlyBefore,
};

type ScalarHook = Exclude<AttachmentModifier['kind'], 'baseDamage' | 'capacity' | 'setCapacity'>;

/** Immutable loadout for one resolution. Each adjustment changes the event's input, never emits another hit. */
export class AttachmentEffects {
  private readonly modifiers;

  constructor(loadout: LoadoutSnapshot = {}) {
    this.modifiers = getEnabledAttachmentIds(loadout).flatMap(id =>
      ATTACHMENT_DEFINITIONS[id].modifiers.map(mod => ({ mod, id })));
  }

  direct(base: number, context: HitShape | HitContext, log: Activation[] = []): number {
    let power = base;
    for (const { id, mod } of this.modifiers) {
      if (mod.kind !== 'baseDamage') continue;
      const applies = hitConditions[mod.condition]?.(context)
        ?? ('target' in context && conditions[mod.condition]?.(context, mod.threshold ?? 0));
      if (!applies) continue;
      const after = Math.max(0, power + mod.value);
      log.push({ id, kind: mod.kind, before: power, after, hit: context.hit });
      power = after;
    }
    return power;
  }

  transferRate(base: number, vulnerable: boolean, log: Activation[], hit?: number) {
    const rate = this.adjust('transferBps', base, log, { hit });
    return vulnerable ? this.adjust('vulnerableTransferBps', rate, log, { hit }) : rate;
  }

  adjust(kind: ScalarHook, base: number, log: Activation[], options: { shot?: number; hit?: number; max?: number } = {}) {
    let result = base;
    for (const { id, mod } of this.modifiers) {
      if (mod.kind !== kind || (mod.kind === 'heatOnShot' && !mod.positions.includes(options.shot ?? 0))) continue;
      const after = Math.max(0, Math.min(options.max ?? Infinity, result + mod.value));
      if (after !== result) log.push({ id, kind, before: result, after, hit: options.hit });
      result = after;
    }
    return result;
  }
}
