import type { AttachmentSlot } from '../combat/types';
import { ATTACHMENT_DEFINITIONS, ATTACHMENT_SLOT_ORDER, isAttachmentCompatible, type AttachmentId } from '../data/attachmentDefinitions';
import type { MissionResult } from '../prototype/combatMission';
import type { DeathCause } from '../prototype/labMonsters';
import type { Round } from '../prototype/rules';
import { clearCredits, generateEncounters, RUN_GENERATION, RUN_TUNING as T, type RunEncounter } from './content';
import { ammoRemovalPreview, healedHp, offerPreview, rerollCost, rewardOffers, safePhase, shopOffers,
  type AmmoRemovalMode, type Inventory, type RunOffer } from './economy';
import { afterRounds } from './inventory';

export { ammoRemovalPreview, offerPreview, type AmmoRemovalMode } from './economy';
export const canManageAttachments = safePhase;

export interface FightResult {
  hp: number;
  turns: number;
  shots: number;
  hits: number;
  deathCause?: DeathCause;
  mission?: MissionResult;
}
type Action = { type: 'fight'; encounterId: string; result: FightResult }
  | { type: 'advance' | 'reroll' }
  | { type: 'exchange' | 'cancelExchange'; offerId: string }
  | { type: 'take'; offerId: string; discarded: Round[] }
  | { type: 'equipment'; slot: AttachmentSlot; item: AttachmentId | null }
  | { type: AmmoRemovalMode; round: Round; quantity: number };

export interface RunState extends Inventory {
  version: 7;
  generation: typeof RUN_GENERATION;
  seed: string;
  instanceId: string;
  buildId: string;
  phase: 'combat' | 'reward' | 'shop' | 'victory' | 'death';
  revision: number;
  depth: number;
  schedule: RunEncounter[];
  offers: RunOffer[];
  purchased: string[];
  rerolls: number;
  pending: { offerId: string } | null;
  encounters: number;
  activeMs: number;
  log: (Action & { atRevision: number })[];
}

export const currentEncounter = (run: RunState) => run.schedule[run.depth - 1]!;

export function createRun(seed: string, buildId = 'LOCAL', instanceId = seed): RunState {
  return { version: 7, generation: RUN_GENERATION, seed, instanceId, buildId, revision: 0, phase: 'combat', depth: 1,
    schedule: generateEncounters(seed), hp: T.hp, maxHp: T.hp, credits: 0, capacity: T.capacity,
    ownedAmmo: { ...T.startingAmmo }, ownedAttachments: [], attachments: {}, offers: [], purchased: [],
    rerolls: 0, pending: null, encounters: 0, activeMs: 0, log: [] };
}

function record(run: RunState, action: Action, changes: Partial<RunState>): RunState {
  return { ...run, ...changes, revision: run.revision + 1, log: [...run.log, { ...action, atRevision: run.revision }] };
}

export function finishFight(run: RunState, encounterId: string, result: FightResult, revision: number): RunState {
  const encounter = currentEncounter(run);
  if (revision !== run.revision || run.phase !== 'combat' || encounterId !== encounter.id ||
      ![result.hp, result.turns, result.shots, result.hits].every(n => Number.isSafeInteger(n) && n >= 0) || result.hp > run.hp ||
      (result.deathCause !== undefined && (result.hp !== 0 || !['contact', 'artillery', 'shockwave'].includes(result.deathCause)))) return run;
  const mission = result.mission;
  if (encounter.mission ? !mission || mission.id !== encounter.mission.id || !['succeeded', 'failed', 'skipped'].includes(mission.status)
    : mission !== undefined) return run;
  const phase = result.hp === 0 ? 'death' : encounter.kind === 'boss' ? 'victory' : 'reward';
  const cleared = phase === 'reward';
  const bonus = mission?.status === 'succeeded' ? encounter.mission!.bonusCredits : 0;
  return record(run, { type: 'fight', encounterId, result: structuredClone(result) }, {
    phase, hp: cleared ? healedHp(result.hp, T.clearHeal, run.maxHp) : result.hp,
    credits: run.credits + (cleared ? clearCredits(encounter, run.depth) + bonus : 0),
    offers: cleared ? rewardOffers(run.seed, encounter, run.depth, run) : [], encounters: run.encounters + Number(result.hp > 0),
  });
}

function openShop(run: RunState): RunState {
  return { ...run, phase: 'shop', rerolls: 0, offers: shopOffers(run.seed, currentEncounter(run).id, 0, run), purchased: [] };
}

export function advanceRun(run: RunState, revision: number): RunState {
  if (revision !== run.revision || !safePhase(run.phase) || run.pending) return run;
  const next = record(run, { type: 'advance' }, {});
  if (run.phase === 'reward') return openShop(next);
  return { ...next, phase: 'combat', depth: run.depth + 1, rerolls: 0, offers: [], purchased: [] };
}

export function rerollShop(run: RunState, revision: number): RunState {
  const cost = rerollCost(run.rerolls);
  if (revision !== run.revision || run.phase !== 'shop' || run.pending || run.credits < cost) return run;
  const rerolls = run.rerolls + 1;
  return record(run, { type: 'reroll' }, { credits: run.credits - cost, rerolls, purchased: [],
    offers: shopOffers(run.seed, currentEncounter(run).id, rerolls, run) });
}

export function cancelExchange(run: RunState, offerId: string, revision: number): RunState {
  if (revision !== run.revision || run.pending?.offerId !== offerId) return run;
  return record(run, { type: 'cancelExchange', offerId }, { pending: null });
}

/** 초과 시 교환을 예약하고, 교환할 탄까지 확정됐을 때 한 번에 결제한다. */
export function takeOffer(run: RunState, offerId: string, revision: number, discarded: Round[] = []): RunState {
  if (revision !== run.revision || !safePhase(run.phase) || (run.pending && run.pending.offerId !== offerId)) return run;
  const offer = run.offers.find(o => o.id === offerId);
  if (!offer || offer.effect.kind === 'unavailable') return run;
  const preview = offerPreview(run, offer);
  if (preview.disabled) return run;
  if (preview.overflow && !run.pending) {
    if (discarded.length) return run;
    return record(run, { type: 'exchange', offerId }, { pending: { offerId } });
  }
  if (discarded.length !== preview.overflow || discarded.some(r => !preview.discardOptions.includes(r))) return run;
  const ownedAmmo = afterRounds(run.ownedAmmo, discarded);
  if (!ownedAmmo) return run;
  const next = record(run, { type: 'take', offerId, discarded: [...discarded] }, { ownedAmmo, pending: null,
    purchased: [...run.purchased, offerId], credits: run.credits - offer.price });
  const effect = offer.effect;
  if (effect.kind === 'ammo') ownedAmmo[effect.round] = (ownedAmmo[effect.round] ?? 0) + effect.amount;
  else {
    next.ownedAttachments = [...next.ownedAttachments, effect.item];
    const slot = ATTACHMENT_DEFINITIONS[effect.item].slot;
    if (!next.attachments[slot]) next.attachments = { ...next.attachments, [slot]: effect.item };
  }
  return run.phase === 'reward' ? openShop(next) : next;
}

export function removeOwnedAmmo(run: RunState, revision: number, mode: AmmoRemovalMode, round: Round, quantity: number): RunState {
  if (revision !== run.revision) return run;
  const preview = ammoRemovalPreview(run, mode, round, quantity);
  if (!preview.valid) return run;
  const ownedAmmo = { ...run.ownedAmmo };
  if (preview.remaining > 0) ownedAmmo[round] = preview.remaining;
  else delete ownedAmmo[round];
  return record(run, { type: mode, round, quantity }, { ownedAmmo, credits: run.credits + preview.creditsGain });
}

export function setEquipment(run: RunState, revision: number, slot: AttachmentSlot, item: AttachmentId | null): RunState {
  if (run.revision !== revision || !safePhase(run.phase) || run.pending || !ATTACHMENT_SLOT_ORDER.includes(slot)
    || (run.attachments[slot] ?? null) === item) return run;
  const attachments = { ...run.attachments };
  if (item === null) delete attachments[slot];
  else {
    if (!run.ownedAttachments.includes(item) || !isAttachmentCompatible(item, 'p220', slot)) return run;
    attachments[slot] = item;
  }
  return record(run, { type: 'equipment', slot, item }, { attachments });
}
