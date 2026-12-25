import { isV17OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import { magazineMovementPercent } from '../prototype/attachmentEffects';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { KNOWN_ATTACHMENTS as ATTACHMENT_DEFINITIONS, type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { tileBlastIndices } from '../prototype/combatGrid';
import { arenaNeighbors } from '../prototype/labArena';
import type { LabEncounter } from '../prototype/labEncounter';
import { enemyIntent, enemyThreat, nextAction } from '../prototype/labMonsters';
import { availableAmmo, type AmmoStock } from '../prototype/labStock';
import { isRoundForEra, shockAmmo, type Round } from '../prototype/rules';
import { offerPreview, type RunState } from '../run/legacy/branching/campaign';

export const decisionPolicies = ['P0', 'P1', 'P2', 'P3', 'P4', 'P5'] as const;
export type DecisionPolicy = typeof decisionPolicies[number];
const byHealth = (a: { hp: number; order: number }, b: { hp: number; order: number }) => a.hp - b.hp || a.order - b.order;

export function decisionTarget(state: LabEncounter, policy: DecisionPolicy = 'P2', loadout: LoadoutSnapshot = {}, era: BalanceEra = 'current') {
  const alive = state.enemies.filter(e => e.hp > 0);
  if (policy === 'P0') return state.targetId;
  if (policy === 'P1') return alive.find(e => e.archetype === 'pouncer')?.id
    ?? alive.find(e => e.archetype === 'burstSac')?.id ?? state.targetId;
  const ordered = [...alive].sort(byHealth);
  const movementPercent = magazineMovementPercent(loadout, era);
  const immediate = ordered.find(e => {
    const threat = enemyThreat(e, nextAction(e, alive), movementPercent);
    return threat?.kind === 'contact' || (threat?.kind === 'ranged' && state.playerHp! <= threat.damage);
  });
  const close = ordered.find(e => {
    const distance = e.grid?.tile ?? Math.round(10 * Math.hypot(e.position.x, e.position.z)) / 10;
    return e.archetype !== 'artillery' && !enemyIntent(e).startsWith('2단계')
      && distance <= (e.archetype === 'remnant' ? 2.1 : 1.8);
  });
  return immediate?.id ?? close?.id ?? ordered.find(e => e.archetype === 'pouncer')?.id
    ?? ordered.find(e => e.archetype === 'burstSac' && arenaNeighbors(alive, e, state.arena.neighborRadius).length)?.id
    ?? ordered.find(e => e.archetype === 'artillery')?.id ?? state.targetId;
}

const opener: Round[] = ['reinforced', 'reinforced', 'split_round', 'follow_up'];
const wound: Round[] = ['serrated_round', 'wounding_round'];
const multi: Round[] = ['split_round', 'pulse_round', 'echo_round', 'wedge_round'];
const payload: Round[] = ['highExplosive', 'stickyCharge', 'explosive', 'dispersal'];
const direct: Round[] = ['reinforced', 'execution', 'mixed', 'resonance'];
export function decisionMagazine(state: LabEncounter, loadout: LoadoutSnapshot, policy: DecisionPolicy, era: BalanceEra = 'current'): Round[] {
  const capacity = getMagazineCapacity(loadout, undefined, 'p220', era, state.turns);
  const count = Math.min(capacity, state.deck?.hand.length ?? capacity);
  const slots: Round[] = [];
  const fallback: Round[] = ['standard', ...(state.deck?.hand.map(c => c.round) ?? [])];
  const add = (options: Round[]) => {
    const round = [...options, ...fallback].find(r => isRoundForEra(r, era) && availableAmmo(state.remainingAmmo, r, slots) > 0);
    if (!round) throw new Error('장전할 탄약이 없습니다.');
    slots.push(round);
  };
  if (policy !== 'P5') {
    while (slots.length < count) add(policy === 'P4' && !state.turns && opener[slots.length] ? [opener[slots.length]!] : []);
    return slots;
  }
  const target = state.enemies.find(e => e.id === state.targetId)!;
  const adjacent = state.tileBlast ? tileBlastIndices(state.enemies, state.enemies.indexOf(target)).length > 1
    : arenaNeighbors(state.enemies.filter(e => e.hp > 0), target, state.arena.neighborRadius).length > 0;
  const chargeRounds: Round[] = target.wound ? ['pulse_shock_round', 'shock_round', 'reserve_shock_round'] : ['shock_round', 'pulse_shock_round', 'reserve_shock_round'];
  const canCharge = isV17OrLater(era) && count > 1 && !state.weaponCharge && chargeRounds.some(r => availableAmmo(state.remainingAmmo, r) > 0);
  if (canCharge) add(chargeRounds);
  else if (adjacent && payload.some(r => availableAmmo(state.remainingAmmo, r) > 0)) add(payload);
  else if (target.hp >= 60 && target.wound === 0 && wound.some(r => availableAmmo(state.remainingAmmo, r) > 0)) add(wound);
  else add(direct);
  while (slots.length < count) {
    const previous = slots.at(-1)!;
    const last = slots.length === count - 1;
    if (canCharge && !last && Object.hasOwn(shockAmmo, previous) && availableAmmo(state.remainingAmmo, 'copy', slots) > 0) {
      add(['copy']);
      continue;
    }
    if (isV17OrLater(era) && last && (!canCharge || slots.slice(1).some(r => r !== 'copy' && !Object.hasOwn(shockAmmo, r)))
      && availableAmmo(state.remainingAmmo, 'reserve_shock_round', slots) > 0) {
      add(['reserve_shock_round']);
      continue;
    }
    const follow: Round[] = previous === 'reinforced' || previous === 'conduit_round' || previous === 'standard' ? ['follow_up'] : [];
    const finish: Round[] = last ? ['convergence_round', 'finisher'] : [];
    const wounded = target.wound > 0 || slots.some(r => wound.includes(r));
    const splash = adjacent && (target.explosionStack || slots.some(r => payload.includes(r))) ? (isRoundForEra('residual', era) ? ['residual', ...payload] : payload) as Round[] : [];
    add([...finish, ...splash, ...(wounded ? multi : []), ...follow, ...direct, 'conduit_round', ...multi]);
  }
  return slots;
}

const gear: Partial<Record<AttachmentId, number>> = { extendedMagazine: 20, extendedBarrel: 16, texturedGrip: 14,
  reflexSight: 12, microRedDot: 10, adjustableIronSight: 9, pistolScope: 8, extraPowerSpringMagazine: 6 };
function gearValue(item: AttachmentId | undefined, stock: AmmoStock, mixed: boolean) {
  if (!item) return 0;
  if (mixed && ['matchBarrel', 'heavyBarrel'].includes(item) && multi.some(r => stock[r])) return 11;
  if (mixed && item === 'ergonomicGrip' && stock.follow_up) return 8;
  if (mixed && item === 'tacticalLight' && stock.conduit_round) return 8;
  return gear[item] ?? 0;
}
const rewardOrder: Round[] = [...wound, 'highExplosive', 'conduit_round', 'reinforced', ...multi,
  'explosive', 'residual', 'follow_up', 'finisher', 'convergence_round', 'stickyCharge', 'dispersal', 'mixed', 'execution', 'resonance'];
export function decisionOffer(run: RunState, policy: DecisionPolicy) {
  if (policy !== 'P3' && policy !== 'P5') return;
  const mixed = policy === 'P5';
  const choices = run.offers.flatMap(offer => {
    const preview = offerPreview(run, offer);
    if (preview.disabled || preview.overflow > 1) return [];
    const e = offer.effect;
    let score = 0;
    if (e.kind === 'heal') score = Math.min(run.maxHp - run.hp, e.amount) * 3;
    if (e.kind === 'attachment') {
      const current = run.attachments[ATTACHMENT_DEFINITIONS[e.item].slot];
      score = 2 * (gearValue(e.item, run.ownedAmmo, mixed) - gearValue(current, run.ownedAmmo, mixed));
    }
    if (mixed && e.kind === 'ammo') {
      const rank = rewardOrder.indexOf(e.round);
      if (rank >= 0) score = 24 - rank * 0.65 - (run.ownedAmmo[e.round] ?? 0) * 7;
    }
    if (mixed && e.kind === 'capacity' && Object.values(run.ownedAmmo).reduce((a, n) => a + n, 0) >= run.capacity - 1) score = 25;
    if (e.kind === 'credits') score = 1;
    // Keep an established loadout instead of trading for a less interesting surplus round.
    const discard = [...preview.discardOptions].sort((a, b) => rewardOrder.indexOf(b) - rewardOrder.indexOf(a))[0];
    if (discard && (e.kind !== 'ammo' || rewardOrder.indexOf(discard) <= rewardOrder.indexOf(e.round))) return [];
    score -= offer.price * 0.3 + offer.hpCost;
    return score > 0 ? [{ offer, discard, score }] : [];
  });
  return choices.sort((a, b) => b.score - a.score)[0];
}
