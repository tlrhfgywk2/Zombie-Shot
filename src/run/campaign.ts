import type { BalanceEra } from '../data/previousAttachmentBalance';
import type { AttachmentSlot } from '../combat/types';
import { attachmentDefinition, ATTACHMENT_SLOT_ORDER, isAttachmentCompatible, type AttachmentId } from '../data/attachmentDefinitions';
import { resolveLabVolley, selectStartingTarget, startLabEncounter, type LabStats } from '../prototype/labEncounter';
import type { MutationId } from '../prototype/mutations';
import type { DeathCause } from '../prototype/labMonsters';
import type { Round } from '../prototype/rules';
import { generateEncounters, mutationOrder, RUN_GENERATION, RUN_VERSION, RUN_TUNING as T, type RunEncounter, type ScheduleGeneration } from './content';
import { ammoReward } from './ammoRewards';
import { ammoOptions, ammoRemovalPreview, combatCredits, offerPreview, paidRerollCost, rerollCost, type Progression, safePhase, shopOffers,
  type AmmoRemovalMode, type Inventory, type RunOffer } from './economy';
import { afterRounds, stockSize } from './inventory';

export { ammoRemovalPreview, offerPreview, type AmmoRemovalMode } from './economy';
export const canManageAttachments = (phase: RunState['phase']) => phase !== 'combat';

export interface FightResult {
  hp: number;
  damageTaken: number;
  turns: number;
  shots: number;
  hits: number;
  deathCause?: DeathCause;
  details?: Pick<LabStats, 'damage' | 'hpRemoved' | 'absorbed' | 'overkill' | 'kills' | 'usedAmmo'> & { consumedSpecial: number };
}
export interface VolleyInput { targetId: string; magazine: Round[] }
type Action = { type: 'enter'; encounterId: string; count: number; appliedMutationIds: readonly MutationId[] }
  | { type: 'fight'; volleys: VolleyInput[]; encounterId: string; kind: RunEncounter['kind']; result: FightResult;
  settlement: ReturnType<typeof combatCredits>; reward?: Round[] }
  | { type: 'acknowledgeResults'; encounterId: string }
  | { type: 'advance' | 'skipReward' }
  | { type: 'reroll'; cost?: number }
  | { type: 'exchange' | 'cancelExchange'; offerId: string }
  | { type: 'take' | 'claimReward' | 'duplicate'; offerId: string; discarded: Round[] }
  | { type: 'equipment'; slot: AttachmentSlot; item: AttachmentId | null }
  | { type: AmmoRemovalMode; round: Round; quantity: number };

export interface RunState extends Inventory {
  version: typeof RUN_VERSION;
  generation: typeof RUN_GENERATION;
  scheduleGeneration: ScheduleGeneration;
  resultsSince: number;
  detonationSince: number;
  ammoRevisionSince: number;
  placementSince: number;
  seed: string;
  instanceId: string;
  buildId: string;
  attachmentBalanceRevision?: number;
  contentBalanceRevision?: number;
  progression?: Progression;
  phase: 'entry' | 'combat' | 'results' | 'reward' | 'shop' | 'victory' | 'death';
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

export function createRun(seed: string, buildId = 'LOCAL', instanceId = seed, scheduleGeneration: ScheduleGeneration = 'linear-12'): RunState {
  return { version: RUN_VERSION, generation: RUN_GENERATION, scheduleGeneration, resultsSince: 0, detonationSince: 0, ammoRevisionSince: 0, placementSince: 0,
    seed, instanceId, buildId, attachmentBalanceRevision: 0, contentBalanceRevision: 0,
    progression: { since: 0, reward: [], duplications: 0 },
    revision: 0, phase: 'entry', depth: 1,
    schedule: generateEncounters(seed, scheduleGeneration), hp: T.hp, maxHp: T.hp, credits: 0, catalysts: 0, catalystVisit: null, capacity: T.capacity,
    ownedAmmo: { ...T.startingAmmo }, ownedAttachments: [], attachments: {}, offers: [], purchased: [],
    rerolls: 0, pending: null, encounters: 0, activeMs: 0, log: [] };
}

function record(run: RunState, action: Action, changes: Partial<RunState>): RunState {
  return { ...run, ...changes, revision: run.revision + 1, log: [...run.log, { ...action, atRevision: run.revision }] };
}

export function mutationLimit(run: RunState) {
  return Math.min(run.catalysts, mutationOrder(run.seed, currentEncounter(run)).length);
}

export function enterEncounter(run: RunState, encounterId: string, count: number, revision: number): RunState {
  const encounter = currentEncounter(run);
  if (run.phase !== 'entry' || revision !== run.revision || encounterId !== encounter.id ||
      !Number.isSafeInteger(count) || count < 0 || count > run.catalysts) return run;
  const appliedMutationIds = mutationOrder(run.seed, encounter).slice(0, count);
  if (appliedMutationIds.length !== count) return run;
  return record(run, { type: 'enter', encounterId, count, appliedMutationIds }, {
    phase: 'combat', schedule: run.schedule.map(e => e === encounter ? { ...e, appliedMutationIds } : e),
  });
}

/** 정산과 저장 복구 모두 실제 표적과 탄창만 재생한다. 화면이 보낸 결과 수치는 사용하지 않는다. */
export function finishFight(run: RunState, encounterId: string, inputs: readonly VolleyInput[], revision: number,
  era: BalanceEra = 'current'): RunState {
  const encounter = currentEncounter(run);
  if (revision !== run.revision || run.phase !== 'combat' || encounterId !== encounter.id ||
      !encounter.appliedMutationIds || !Array.isArray(inputs)) return run;
  let state = startLabEncounter(encounter.stage, run.ownedAmmo, undefined, run.hp, encounter.appliedMutationIds, era, run.attachments);
  const legacyDetonation = revision < run.detonationSince;
  const volleys: VolleyInput[] = [];
  for (const { targetId, magazine } of inputs) {
    const targeted = selectStartingTarget(state, targetId);
    if (targeted === state || !Array.isArray(magazine)) return run;
    const end = [...resolveLabVolley(targeted, magazine, run.attachments, era, legacyDetonation)].at(-1);
    if (!end) return run;
    state = end.state;
    volleys.push({ targetId, magazine: [...magazine] });
  }
  if (state.phase !== 'victory' && state.phase !== 'defeat') return run;
  // 구 원장의 전투에는 확인 단계가 없다. 이관 후 처음 끝낸 교전부터 상세 기록을 남긴다.
  const showResults = run.revision >= run.resultsSince;
  const { damage, hpRemoved, absorbed, overkill, kills, usedAmmo } = state.stats;
  const result: FightResult = { hp: state.playerHp!, damageTaken: state.stats.damageTaken, turns: state.turns,
    shots: state.stats.cartridges, hits: state.stats.hits, ...(state.deathCause && { deathCause: state.deathCause }),
    ...(showResults && { details: { damage, hpRemoved, absorbed, overkill, kills, usedAmmo,
      consumedSpecial: stockSize(state.ownedAmmo) - stockSize(state.finalStock!) } }),
  };
  const won = state.phase === 'victory';
  const phase = !won ? 'death' : encounter.kind === 'boss' ? 'victory' : showResults ? 'results' : 'reward';
  const settlement = combatCredits(encounter, won);
  const reward = won && encounter.kind !== 'boss' && run.progression ? ammoReward(run.seed, encounter, run, era) : undefined;
  return record(run, { type: 'fight', encounterId, kind: encounter.kind, volleys, result, settlement, ...(reward && { reward }) }, {
    ...(reward && run.progression && { progression: { ...run.progression, reward: [...reward] } }),
    phase, hp: result.hp, credits: run.credits + settlement.totalCredits, encounters: run.encounters + Number(won),
  });
}

export function acknowledgeResults(run: RunState, revision: number): RunState {
  if (revision !== run.revision || run.phase !== 'results') return run;
  return record(run, { type: 'acknowledgeResults', encounterId: currentEncounter(run).id }, { phase: 'reward' });
}

function openShop(run: RunState, era: BalanceEra): RunState {
  return { ...run, phase: 'shop', rerolls: 0,
    ...(run.progression && { progression: { ...run.progression, reward: [], duplications: 0 } }),
    offers: shopOffers(run.seed, currentEncounter(run).id, 0, run, era), purchased: [] };
}

export function advanceRun(run: RunState, revision: number, era: BalanceEra = 'current'): RunState {
  if (revision !== run.revision || !safePhase(run.phase) || run.pending) return run;
  const next = record(run, { type: run.phase === 'reward' && run.progression?.reward.length ? 'skipReward' : 'advance' }, {});
  if (run.phase === 'reward') return openShop(next, era);
  return { ...next, phase: 'entry', depth: run.depth + 1, rerolls: 0, offers: [], purchased: [] };
}

export function rerollShop(run: RunState, revision: number, era: BalanceEra = 'current'): RunState {
  const cost = run.progression ? rerollCost(run.rerolls) : paidRerollCost(run.rerolls);
  if (revision !== run.revision || run.phase !== 'shop' || run.pending || run.credits < cost) return run;
  const rerolls = run.rerolls + 1;
  return record(run, { type: 'reroll', ...(run.progression && { cost }) }, { credits: run.credits - cost, rerolls, purchased: [],
    offers: shopOffers(run.seed, currentEncounter(run).id, rerolls, run, era) });
}

export function cancelExchange(run: RunState, offerId: string, revision: number): RunState {
  if (revision !== run.revision || run.pending?.offerId !== offerId) return run;
  return record(run, { type: 'cancelExchange', offerId }, { pending: null });
}

/** 초과 시 교환을 예약하고, 교환할 탄까지 확정됐을 때 한 번에 결제한다. */
export function takeOffer(run: RunState, offerId: string, revision: number, discarded: Round[] = [], era: BalanceEra = 'current'): RunState {
  if (revision !== run.revision || !safePhase(run.phase) || !Array.isArray(discarded) ||
      (run.pending && run.pending.offerId !== offerId)) return run;
  const offer = (run.phase === 'shop' ? run.offers.find(o => o.id === offerId) : undefined)
    ?? ammoOptions(run, era).find(o => o.id === offerId);
  if (!offer || offer.effect.kind === 'unavailable') return run;
  const preview = offerPreview(run, offer, era);
  if (preview.disabled) return run;
  if (offer.effect.kind === 'catalyst') {
    const visit = currentEncounter(run).id;
    if (discarded.length || run.pending || offer.effect.visit !== visit || run.catalystVisit === visit) return run;
    return record(run, { type: 'take', offerId, discarded: [] }, {
      credits: run.credits - T.prices.catalyst, catalysts: run.catalysts + 1, catalystVisit: visit,
    });
  }
  if (preview.overflow && !run.pending) {
    if (discarded.length) return run;
    return record(run, { type: 'exchange', offerId }, { pending: { offerId } });
  }
  if (discarded.length !== preview.overflow || discarded.some(r => !preview.discardOptions.includes(r))) return run;
  const ownedAmmo = afterRounds(run.ownedAmmo, discarded);
  if (!ownedAmmo) return run;
  const type = offer.source === 'reward' ? 'claimReward' : offer.source === 'duplicate' ? 'duplicate' : 'take';
  const next = record(run, { type, offerId, discarded: [...discarded] }, { ownedAmmo, pending: null,
    purchased: offer.source ? run.purchased : [...run.purchased, offerId], credits: run.credits - offer.price });
  const effect = offer.effect;
  if (effect.kind === 'ammo') ownedAmmo[effect.round] = (ownedAmmo[effect.round] ?? 0) + effect.amount;
  else {
    next.ownedAttachments = [...next.ownedAttachments, effect.item];
    const slot = attachmentDefinition(effect.item, era)!.slot;
    if (!next.attachments[slot]) next.attachments = { ...next.attachments, [slot]: effect.item };
  }
  if (type === 'claimReward') return openShop(next, era === 'current' || era === 'v12' ? era : 'v11');
  if (type === 'duplicate' && run.progression) {
    next.progression = { ...run.progression, duplications: run.progression.duplications + 1 };
  }
  return next;
}

export function removeOwnedAmmo(run: RunState, revision: number, mode: AmmoRemovalMode, round: Round, quantity: number, era: BalanceEra = 'current'): RunState {
  if (revision !== run.revision) return run;
  const preview = ammoRemovalPreview(run, mode, round, quantity, era);
  if (!preview.valid) return run;
  const ownedAmmo = { ...run.ownedAmmo };
  if (preview.remaining > 0) ownedAmmo[round] = preview.remaining;
  else delete ownedAmmo[round];
  return record(run, { type: mode, round, quantity }, { ownedAmmo, credits: run.credits + preview.creditsGain });
}

export function setEquipment(run: RunState, revision: number, slot: AttachmentSlot, item: AttachmentId | null, era: BalanceEra = 'current'): RunState {
  if (run.revision !== revision || !canManageAttachments(run.phase) || !ATTACHMENT_SLOT_ORDER.includes(slot)
    || (run.attachments[slot] ?? null) === item) return run;
  const attachments = { ...run.attachments };
  if (item === null) delete attachments[slot];
  else {
    if (!run.ownedAttachments.includes(item) || !isAttachmentCompatible(item, 'p220', slot, era)) return run;
    attachments[slot] = item;
  }
  return record(run, { type: 'equipment', slot, item }, { attachments });
}
