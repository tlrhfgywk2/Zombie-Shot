import { getEnabledAttachmentIds } from '../combat/AttachmentLoadout';
import { resolvedAttachment } from '../data/attachmentDefinitions';
import { isV19OrLater, PREVIOUS_ATTACHMENT_BALANCE, EXPANDED_ATTACHMENT_BALANCE, isV14OrLater, isV12OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import type { AttachmentId, AttachmentModifier, HitCondition, LoadoutSnapshot } from '../data/attachmentDefinitions';
import { ammo, isSupport, type Round } from './ammoCatalog';
import { placementMatches, placementReasons, type Placement } from './placement';
import type { DamageTarget, Vulnerability, VulnerabilityGrant } from './shotImpact';

export interface Activation {
  id: AttachmentId;
  kind: Exclude<AttachmentModifier['kind'], 'highestBaseDamagePercent'>;
  before: number;
  after: number;
  hit?: number;
  lane?: number;
  afterKill?: boolean;
}

interface HitShape {
  hit: number;
  hits: number;
  originalBase: number;
  printedBase?: number;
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
  standardCount?: number;
  exhausting?: boolean;
  distance?: number;
  afterKill: boolean;
  threatens?: (target: DamageTarget) => boolean;
  target: DamageTarget;
}
const first = (c: HitShape) => c.hit === 0;
const lastSlot = (c: HitContext) => c.slot === c.magazine.length - 1;
const previousSame = (c: HitContext) => c.magazine[c.slot] === c.magazine[c.slot - 1];
export const executionRange = (target: DamageTarget, threshold = 30) =>
  Number.isFinite(target.maxHp) && target.hp > 0 && target.hp * 100 <= target.maxHp * threshold;

function previousStreak({ magazine, slot }: HitContext) {
  let start = slot;
  while (start && magazine[start - 1] === magazine[slot]) start--;
  return slot - start;
}

const hitConditions: Partial<Record<HitCondition, (c: HitShape) => boolean>> = {
  first,
  every: () => true,
  multi: c => c.hits > 1,
  single: c => c.hits === 1,
  afterFirst: c => c.hit > 0,
  firstMulti: c => c.hits > 1 && first(c),
  lastMulti: c => c.hits > 1 && c.hit === c.hits - 1,
};

const conditions: Partial<Record<HitCondition, (c: HitContext, threshold: number) => boolean>> = {
  execution: (c, threshold) => first(c) && executionRange(c.target, threshold),
  distant: (c, threshold) => first(c) && (c.distance ?? 0) >= threshold,
  streak: c => first(c) && previousSame(c),
  afterKill: c => first(c) && c.afterKill,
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

// 이전 전투 기록은 증폭률별 만료 시점을 따로 보존한다.
function strongest(grants: VulnerabilityGrant[], streak = 0, bonus = 0): Vulnerability | null {
  if (!grants.length) return null;
  const best = grants.reduce((a, b) => b.percent > a.percent ? b : a);
  return { percent: best.percent + bonus, remaining: best.remaining,
    ...(grants.length > 1 || bonus ? { grants } : {}), ...(bonus ? { streak, bonus } : {}) };
}

export function decayVulnerability(status: Vulnerability | null) {
  if (!status) return null;
  const active = (status.grants ?? [status]).filter(g => g.remaining > 1)
    .map(g => ({ percent: g.percent, remaining: g.remaining - 1 }));
  return strongest(active, status.streak, status.bonus);
}

/** Immutable loadout for one resolution. Each adjustment changes the event's input, never emits another hit. */
export class AttachmentEffects {
  private readonly modifiers;
  readonly killChain?: { name: string; summary: string };

  constructor(loadout: LoadoutSnapshot = {}, readonly era: BalanceEra = 'current', private readonly legacyVulnerability = false) {
    this.modifiers = getEnabledAttachmentIds(loadout, undefined, 'p220', era).flatMap(id => {
      const previous = (era === 'original' ? PREVIOUS_ATTACHMENT_BALANCE[id]?.directModifiers : undefined)
        ?? ((era === 'original' || era === 'expanded') ? EXPANDED_ATTACHMENT_BALANCE[id]?.directModifiers : undefined);
      return (previous ?? resolvedAttachment(id, loadout.levels, era)!.modifiers).map(mod => ({ mod, id }));
    });
    const chain = this.modifiers.find(({ mod }) => mod.kind === 'baseDamage' && mod.condition === 'afterKill');
    if (chain) {
      this.killChain = resolvedAttachment(chain.id, loadout.levels, era);
    }
  }

  direct(base: number, context: HitShape | HitContext, log: Activation[] = []): number {
    let power = base;
    for (const { id, mod } of this.modifiers) {
      let bonus: number;
      if (mod.kind === 'highestBaseDamagePercent' && context.hit === context.highestHit) {
        bonus = Math.ceil(context.originalBase * mod.value / 100);
      } else if (mod.kind === 'soloAttackPercent') {
        if (!first(context) || !('magazine' in context) || context.firedDirectHitThisTurn) continue;
        const attacks = context.magazine.filter(r => !isSupport(r)).length;
        const percent = attacks === 1 ? mod.value
          : attacks === 2 && this.era === 'v28' ? 25 + (mod.value - 100) / 2 : 0;
        if (!percent) continue;
        bonus = context.originalBase * percent / 100;
      } else if (mod.kind === 'standardBonus') {
        if (!first(context) || !('magazine' in context) || context.magazine[context.slot] !== 'standard') continue;
        bonus = Math.floor((context.standardCount ?? 0) / 3) * mod.value;
        if (!bonus) continue;
      } else if (mod.kind === 'exhaustBonus') {
        if (!first(context) || !('magazine' in context) || !context.exhausting) continue;
        bonus = mod.value;
      } else if (mod.kind === 'baseDamage') {
        if (mod.condition === 'matchingEnds' && this.era === 'v11' && 'magazine' in context && context.magazine.length < 2) continue;
        const applies = mod.condition === 'printedBase' ? (context.printedBase ?? context.originalBase) >= mod.threshold!
          : mod.condition === 'minimumBase' ? context.originalBase >= mod.threshold!
          : isV12OrLater(this.era) && Object.hasOwn(placementReasons, mod.condition) && 'magazine' in context
          ? first(context) && placementMatches(mod.condition as Placement, context.slot, context.magazine.length, context.previousRound, context.magazine)
          : hitConditions[mod.condition]?.(context)
          ?? ('target' in context && conditions[mod.condition]?.(context, mod.threshold ?? 0));
        if (!applies) continue;
        bonus = mod.value;
        if ('magazine' in context) {
          if (mod.condition === 'streak') bonus *= previousStreak(context);
          if (mod.condition === 'distant' && context.target.pushedThisTurn) bonus += mod.value + 1;
        }
      } else continue;
      const after = Math.max(0, power + bonus);
      log.push({ id, kind: 'baseDamage', before: power, after, hit: context.hit,
        ...(mod.kind === 'baseDamage' && mod.condition === 'afterKill' && { afterKill: true }) });
      power = after;
    }
    return power;
  }

  // 즉시 충전과 턴당 증가량은 각각 원본 사건에서 계산한다. 복제는 변환 전 배열을 다시 읽는다.
  charge(events: readonly number[], log: Activation[] = []) {
    const rapid = this.adjust('rapidCharge', 0, log);
    const coil = this.adjust('chargeRate', 0, log);
    return {
      chargeEvents: rapid || coil ? events.map(n => n * rapid) : events,
      chargeRateGrant: rapid ? 0 : events.length * (coil || 1),
    };
  }

  partialFlash(target: DamageTarget, log: Activation[]) {
    const percent = this.adjust('partialFlashPercent', 0, log);
    if (percent) target.vulnerable = this.vulnerability(target.vulnerable, 1, log, percent);
  }

  vulnerability(previous: Vulnerability | null, turns: number, log: Activation[] = [], flash?: number): Vulnerability {
    const percent = flash ?? this.adjust('vulnerabilityPercent', ammo.vulnerability.percent, log);
    const remaining = this.adjust('vulnerabilityTurns', turns, log);
    if (!previous || previous.remaining <= 0) return { percent, remaining };
    if (this.era === 'v13') return { percent: Math.max(previous.percent, percent), remaining: Math.max(previous.remaining, remaining) };
    if (!isV14OrLater(this.era)) return { percent, remaining };
    const increment = this.adjust('reapplyPercent', 0, log);
    const streak = increment ? (previous.streak ?? 0) + 1 : 0;
    if (isV19OrLater(this.era) && !this.legacyVulnerability) {
      // 레이저 누적 보너스를 제외한 기본 취약률끼리 비교한 뒤 보너스를 한 번만 더한다.
      const base = Math.max(previous.percent - (previous.bonus ?? 0), percent);
      return strongest([{ percent: base, remaining: previous.remaining + remaining }], streak, increment * streak)!;
    }
    const grants = previous.grants ?? [previous];
    const duration = grants.find(g => g.percent === percent)?.remaining ?? 0;
    return strongest([...grants.filter(g => g.percent !== percent), { percent, remaining: Math.max(remaining, duration) }],
      streak, increment * streak)!;
  }

  applyDeathFlash(living: DamageTarget[], log: Activation[]) {
    if (!living.length) return;
    const percent = this.adjust('deathFlashPercent', 0, log);
    if (percent) for (const enemy of living) enemy.vulnerable = this.vulnerability(enemy.vulnerable, 1, log, percent);
  }

  applyPlanningVulnerability<T extends DamageTarget>(targets: T[], turns: number, distance: (target: T) => number) {
    const log: Activation[] = [];
    const legacy = this.era === 'v13';
    const opening = turns === 0 ? this.adjust(legacy ? 'openingVulnerability' : 'openingFlashPercent', 0, log) : 0;
    const focused = this.adjust(legacy ? 'turnVulnerability' : 'turnFlashPercent', 0, log);
    if (!opening && !focused) return [];
    const living = targets.filter(e => e.hp > 0);
    if (!living.length) return [];
    const recipients = focused ? [living.reduce((a, b) => distance(a) <= distance(b) ? a : b)] : living;
    for (const enemy of recipients) {
      enemy.vulnerable = legacy ? this.vulnerability(enemy.vulnerable, opening || focused, log)
        : this.vulnerability(enemy.vulnerable, 1, log, opening || focused);
    }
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

export function magazineMovementPercent(loadout: LoadoutSnapshot, era: BalanceEra = 'current'): number {
  return new AttachmentEffects(loadout, era).adjust('movementPercent', 100, []);
}
