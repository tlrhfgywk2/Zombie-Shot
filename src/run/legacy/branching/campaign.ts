import type { AttachmentSlot } from '../../../combat/types';
import { v11Attachment, ATTACHMENT_SLOT_ORDER, isAttachmentCompatible as checkAttachment, type AttachmentId } from '../../../data/attachmentDefinitions';
import { seededRandom } from '../../../exploration/ExplorationRun';
import type { DeathCause } from '../../../prototype/labMonsters';
import type { StagePreset } from '../../../prototype/labPresets';
import { type Round } from '../../../prototype/rules';
import { combatCredits, donationRounds, drawKind, generateRoute, KIND_NAMES, makeNode, PACING_GENERATION, randomInteger, RUN_TUNING as T, shuffle, type EventId, type NodeKind, type RunNode } from './content';
import { afterRounds, ammoRemovalPreview, ammoSample, freshMaterials, nodeOffers, offerPreview, safePhase, type AmmoRemovalMode,
  type Inventory, type MaterialBag, type Materials, type RunOffer } from './economy';
import { availableEvents, eventOffers, exchangeOffer, gambleOffers, searchResult, type EventUnlock } from './events';

export { KIND_NAMES, RUN_TUNING, type NodeKind, type RunNode } from './content';
export { ammoRemovalPreview, offerPreview, stockSize, type AmmoRemovalMode, type RunEffect, type RunOffer } from './economy';
export { readRun, writeRun } from './save';

import { catalogFor, type Generation } from '../../ammoGeneration';

export type RunPhase = 'route' | 'combat' | 'reward' | 'victory' | 'death' | Exclude<NodeKind, 'normal' | 'danger' | 'boss'>;
export interface FightResult { hp: number; turns: number; shots: number; hits: number; deathCause?: DeathCause }
export type RunOutcome =
  | { kind: 'injector'; hpChange: number }
  | { kind: 'search'; site: 'vehicle' | 'collapse'; hpChange: number; injury: number };

export interface RunRecord {
  type: 'start' | 'route' | 'map' | 'rope' | 'fight' | 'take' | 'leave' | 'equipment' | 'materials' | 'pack' | 'injector' | 'mysteriousInjector' | 'decline' | AmmoRemovalMode;
  depth: number;
  atRevision?: number;
  nodeId?: string;
  stageId?: string;
  result?: FightResult;
  offerId?: string;
  discarded?: Round[];
  materials?: Materials;
  slot?: AttachmentSlot;
  item?: AttachmentId | null;
  round?: Round;
  quantity?: number;
  outcome?: RunOutcome;
  unlock?: EventUnlock;
}
export interface RunState extends Inventory {
  version: Generation;
  generation?: 'p220-40-v1' | typeof PACING_GENERATION;
  eventUnlocks?: EventUnlock[];
  supportOffered?: boolean;
  baseline: { kind: 'seed' } | { kind: 'historical'; source: string };
  seed: string;
  buildId: string;
  revision: number;
  phase: RunPhase;
  depth: number;
  route: RunNode[][];
  currentId: string | null;
  fork: { revealed: string[]; mapUsed: boolean; replacements: number };
  seenEvents: EventId[];
  activeEvent: EventId | null;
  materials: Materials;
  materialBag: MaterialBag | null;
  eventFight: { stage: StagePreset; item: AttachmentId } | null;
  pending: { kind: 'pack' | 'gamble'; id: string; offers: RunOffer[] } | null;
  offers: RunOffer[];
  purchased: string[];
  activeMs: number;
  encounters: number;
  log: RunRecord[];
}
export const currentNode = (run: RunState) => run.route[run.depth - 1]?.find(n => n.id === run.currentId);
export const currentStage = (run: RunState) => run.eventFight?.stage ?? currentNode(run)?.stage;
export const currentOffers = (run: RunState) => run.pending?.offers ?? run.offers;
export const transactionId = (run: RunState) => run.pending?.id ?? run.currentId;

function replaceSlot(run: RunState, slot: number, id: string, random: () => number) {
  const row = run.route[run.depth]!;
  const kind = drawKind(random, row.map(n => n.kind), availableEvents(run).length > 0, run.version);
  if (!kind) return undefined;
  const next = [...run.route];
  next[run.depth] = row.map((n, i) => i === slot ? makeNode(run.seed, run.depth + 1, id, kind, next.slice(0, run.depth)) : n);
  return next;
}

/** 진입 직전 딱 한 번 호출한다. 닫기·렌더·도구 사용은 초기 공개를 다시 뽑지 않는다. */
export function activateFork(run: RunState): RunState {
  let route = run.route;
  const row = route[run.depth]!;
  if (!availableEvents(run).length) {
    const slot = row.findIndex(n => n.kind === 'event');
    if (slot >= 0) route = replaceSlot(run, slot, row[slot]!.id, seededRandom(run.seed + ':exhausted:' + run.depth))!;
  }
  const random = seededRandom(run.seed + ':free:' + run.depth);
  const facility = run.version === 6 && row.find(n => n.kind === 'shop' || n.kind === 'medical');
  const revealed = [facility ? facility.id : route[run.depth]![Math.floor(random() * row.length)]!.id];
  return { ...run, route, fork: { revealed, mapUsed: false, replacements: 0 } };
}

export function createRun(seed: string, buildId = 'LOCAL', version: Generation = 6): RunState {
  return activateFork({
    version, ...(version !== 4 && { generation: version === 6 ? PACING_GENERATION : 'p220-40-v1' as const, supportOffered: false }),
    ...(version === 6 && { eventUnlocks: [], mysteriousInjectors: 0 }), baseline: { kind: 'seed' }, seed, buildId, revision: 0, phase: 'route', depth: 0, route: generateRoute(seed, version), currentId: null,
    hp: T.hp, maxHp: T.hp, credits: 0, capacity: T.capacity, ownedAmmo: { ...T.startingAmmo }, attachments: {}, ownedAttachments: [],
    mapCharges: T.startingMap, ropes: T.startingRope, packs: T.startingPack, injectors: T.startingInjector,
    seenEvents: [], activeEvent: null, eventFight: null, materialBag: null, materials: freshMaterials(), pending: null,
    fork: { revealed: [], mapUsed: false, replacements: 0 }, offers: [], purchased: [], activeMs: 0, encounters: 0,
    log: [{ type: 'start', depth: 0 }],
  });
}

function record(run: RunState, action: Omit<RunRecord, 'depth' | 'atRevision'>, changes: Partial<RunState>): RunState {
  return { ...run, ...changes, revision: run.revision + 1,
    log: [...run.log, { ...action, depth: changes.depth ?? run.depth, atRevision: run.revision }] };
}

export function routeChoices(run: RunState) {
  if (run.phase !== 'route' || run.pending) return [];
  return run.route[run.depth]!.map(({ id, kind }) => {
    const known = kind === 'boss' || run.fork.mapUsed || run.fork.revealed.includes(id);
    return { id, known, kind: known ? kind : undefined, name: known ? KIND_NAMES[kind] : '미확인 경로' };
  });
}
export function useMap(run: RunState, revision = run.revision): RunState {
  if (revision !== run.revision || !run.mapCharges || !routeChoices(run).some(c => !c.known)) return run;
  return record(run, { type: 'map' }, { mapCharges: run.mapCharges - 1, fork: { ...run.fork, mapUsed: true } });
}
export function useRope(run: RunState, nodeId: string, revision = run.revision): RunState {
  if (revision !== run.revision || !run.ropes || run.phase !== 'route' || run.pending) return run;
  const row = run.route[run.depth]!;
  const slot = row.findIndex(n => n.id === nodeId);
  if (slot < 0 || row.length <= 1) return run;
  const replacements = run.fork.replacements + 1;
  const id = (run.depth + 1) + '-' + (slot + 1) + '-r' + replacements;
  const route = replaceSlot(run, slot, id, seededRandom(run.seed + ':rope:' + id + ':' + nodeId));
  if (!route) return run;
  return record(run, { type: 'rope', nodeId }, { route, ropes: run.ropes - 1,
    fork: { ...run.fork, replacements, revealed: run.fork.revealed.filter(id => id !== nodeId) } });
}

const entryPhases: Record<NodeKind, RunPhase> = {
  normal: 'combat', danger: 'combat', boss: 'combat', shop: 'shop', supply: 'supply', medical: 'medical',
  workshop: 'workshop', lockedCache: 'lockedCache', event: 'event',
};
export function materialKind(run: RunState) {
  if (run.phase === 'workshop' || (run.phase === 'event' && run.activeEvent === 'tuner')) return 'attachment';
  if (run.phase === 'event' && (run.activeEvent === 'survivor' || run.activeEvent === 'merchant')) return 'rounds';
}
function serviceOffers(run: RunState, node: RunNode) {
  const bag = run.materialBag ?? run;
  if (run.activeEvent) return eventOffers(run.activeEvent, node.offerSeed, bag, run.materials, run.version);
  const offers = nodeOffers(node, run, run.version);
  if (node.kind === 'workshop') offers.push(exchangeOffer(bag, run.materials, node.offerSeed));
  return offers;
}
export function enterNode(run: RunState, nodeId: string, revision = run.revision): RunState {
  if (run.revision !== revision || run.phase !== 'route' || run.pending) return run;
  const node = run.route[run.depth]?.find(n => n.id === nodeId);
  if (!node) return run;
  let activeEvent: EventId | null = null;
  if (node.kind === 'event') {
    const unseen = availableEvents(run);
    const id = shuffle(unseen, seededRandom(node.offerSeed + ':event'))[0];
    if (!id) return run;
    activeEvent = id;
  }
  const next = record(run, { type: 'route', nodeId, stageId: node.stage?.id }, { phase: entryPhases[node.kind], depth: run.depth + 1,
    currentId: nodeId, purchased: [], activeEvent, seenEvents: activeEvent ? [...run.seenEvents, activeEvent] : run.seenEvents });
  if (materialKind(next)) next.materialBag = { ownedAmmo: run.ownedAmmo, attachments: run.attachments, ownedAttachments: run.ownedAttachments };
  next.offers = next.phase === 'combat' ? [] : serviceOffers(next, node);
  return next;
}
const onward = (run: RunState) => activateFork({ ...run, phase: 'route', currentId: null, activeEvent: null, eventFight: null,
  offers: [], purchased: [], materials: freshMaterials(), materialBag: null, pending: null });

function grantAttachment(run: Inventory, item: AttachmentId) {
  const slot = v11Attachment(item).slot;
  return { ownedAttachments: [...run.ownedAttachments, item],
    attachments: run.attachments[slot] ? run.attachments : { ...run.attachments, [slot]: item } };
}
export function finishFight(run: RunState, nodeId: string, result: FightResult, revision = run.revision): RunState {
  const node = currentNode(run);
  if (revision !== run.revision || !node || node.id !== nodeId || run.phase !== 'combat' || result.hp > run.hp ||
    (result.deathCause !== undefined && (result.hp !== 0 || !['contact', 'artillery', 'shockwave'].includes(result.deathCause))) ||
    ![result.hp, result.turns, result.shots, result.hits].every(n => Number.isSafeInteger(n) && n >= 0)) return run;
  const phase = result.hp === 0 ? 'death' : node.kind === 'boss' ? 'victory' : 'reward';
  const victory = phase === 'reward';
  const nest = run.eventFight;
  const reserve = run.version !== 4 && !run.supportOffered && victory && !nest && node.kind === 'normal' && run.depth > 1;
  const next = record(run, { type: 'fight', nodeId, stageId: currentStage(run)?.id, result: { ...result }, ...(victory && nest && { item: nest.item }) },
    { phase, ...(reserve && { supportOffered: true }), hp: result.hp, encounters: run.encounters + Number(result.hp > 0),
      credits: run.credits + (victory ? combatCredits(run.version, !!nest || node.kind === 'danger') : 0),
      offers: victory && !nest ? nodeOffers(node, run, run.version, reserve) : [], purchased: [] });
  return victory && nest ? onward({ ...next, ...grantAttachment(next, nest.item) }) : next;
}
const canTransact = (run: RunState, id: string) => run.currentId === id && safePhase(run.phase) && run.phase !== 'route' && !run.pending;
export function leaveNode(run: RunState, nodeId: string, revision = run.revision): RunState {
  if (revision !== run.revision || !canTransact(run, nodeId)) return run;
  return onward(record(run, { type: 'leave', nodeId }, {}));
}

export function selectMaterials(run: RunState, nodeId: string, materials: Materials, revision = run.revision): RunState {
  if (revision !== run.revision || !canTransact(run, nodeId) || !run.materialBag) return run;
  const kind = materialKind(run);
  if (kind === 'rounds') {
    if (materials.item !== null || !Array.isArray(materials.rounds) || materials.rounds.length > donationRounds(run.version) ||
      !afterRounds(run.ownedAmmo, materials.rounds)) return run;
  } else if (kind === 'attachment') {
    if (materials.rounds.length || (materials.item !== null && (!run.ownedAttachments.includes(materials.item) ||
      !checkAttachment(materials.item, 'p220', undefined, 'v11')))) return run;
  } else return run;
  const normalized = { rounds: [...materials.rounds].sort(), item: materials.item };
  if (JSON.stringify(normalized) === JSON.stringify(run.materials)) return run;
  const next = record(run, { type: 'materials', nodeId, materials: normalized }, { materials: normalized });
  next.offers = serviceOffers(next, currentNode(next)!);
  return next;
}

export const canOpenPack = (run: RunState) => !run.pending && (run.phase === 'route' || run.phase === 'shop');
const canUseHealingItem = (run: RunState) => safePhase(run.phase) && !run.pending && !run.materials.rounds.length && !run.materials.item;
export const canUseInjector = (run: RunState) => canUseHealingItem(run) && run.injectors > 0 && run.hp < run.maxHp;
export const canUseMysteriousInjector = (run: RunState) => run.version === 6 && canUseHealingItem(run) && (run.mysteriousInjectors ?? 0) > 0;

export function useInjector(run: RunState, revision = run.revision): RunState {
  if (run.revision !== revision || !canUseInjector(run)) return run;
  return record(run, { type: 'injector' }, { injectors: run.injectors - 1, hp: Math.min(run.maxHp, run.hp + T.injectorHeal) });
}
export function useMysteriousInjector(run: RunState, revision = run.revision): RunState {
  if (revision !== run.revision || !canUseMysteriousInjector(run)) return run;
  const uses = run.log.filter(action => action.type === 'mysteriousInjector').length;
  const { min, max } = T.mysteriousInjector;
  const rolled = randomInteger(seededRandom(run.seed + ':mysterious-injector:' + uses), min, max);
  const hp = Math.max(0, Math.min(run.maxHp, run.hp + rolled));
  return record(run, { type: 'mysteriousInjector', outcome: { kind: 'injector', hpChange: hp - run.hp } }, {
    mysteriousInjectors: run.mysteriousInjectors! - 1, hp, ...(hp === 0 && { phase: 'death', offers: [] }),
  });
}

export function openPack(run: RunState, revision = run.revision): RunState {
  if (run.revision !== revision || !canOpenPack(run) || !run.packs) return run;
  // 재료 미리보기나 장비 편집의 판본은 다음 팩의 추첨 순서에 영향을 주지 않는다.
  const opened = run.log.filter(action => action.type === 'pack').length;
  const id = 'pack-' + (opened + 1);
  const offers = ammoSample(run.seed + ':' + id, catalogFor(run.version), T.ammoReward, run.version).map(o => ({ ...o, id: id + '-' + o.id }));
  return record(run, { type: 'pack' }, { packs: run.packs - 1, pending: { kind: 'pack', id, offers } });
}
export function declinePending(run: RunState, id: string, revision = run.revision): RunState {
  if (run.revision !== revision || run.pending?.id !== id) return run;
  const next = record(run, { type: 'decline', nodeId: id }, { pending: null });
  return run.pending.kind === 'pack' ? next : onward(next);
}

export function takeOffer(run: RunState, nodeId: string, offerId: string, discard?: Round | Round[], revision = run.revision): RunState {
  if (run.revision !== revision || (run.pending ? run.pending.id !== nodeId : !canTransact(run, nodeId))) return run;
  const o = currentOffers(run).find(o => o.id === offerId);
  if (!o) return run;
  const p = offerPreview(run, o);
  const discarded = discard === undefined ? [] : Array.isArray(discard) ? discard : [discard];
  if (p.disabled || discarded.length !== p.overflow || discarded.some(r => !p.discardOptions.includes(r))) return run;
  const ownedAmmo = afterRounds(p.remaining, discarded);
  if (!ownedAmmo) return run;

  const effect = o.effect;
  if (effect.kind === 'search') {
    const { item, injury } = searchResult(effect.target, currentNode(run)!.offerSeed, run);
    const hp = Math.max(0, run.hp - o.hpCost - injury);
    const outcome: RunOutcome = { kind: 'search', site: effect.target === 'vehicle' ? 'vehicle' : 'collapse', hpChange: hp - run.hp, injury };
    const next = record(run, { type: 'take', nodeId, offerId, ...(item && { item }), outcome },
      { hp, ...(item && grantAttachment(run, item)) });
    return hp > 0 ? onward(next) : { ...next, phase: 'death', offers: [] };
  }

  const next = record(run, { type: 'take', nodeId, offerId, ...(discarded.length && { discarded: [...discarded] }),
    ...(effect.kind === 'attachment' && { item: effect.item }), ...(effect.kind === 'unlock' && { unlock: effect.unlock }) }, {
    ownedAmmo, hp: run.hp - o.hpCost, credits: run.credits - o.price + (o.extraCredits ?? 0), ropes: run.ropes - (o.ropeCost ?? 0),
    ...(o.healingCost?.item === 'injector' && { injectors: run.injectors - o.healingCost.amount }),
    ...(o.healingCost?.item === 'mysteriousInjector' && { mysteriousInjectors: run.mysteriousInjectors! - o.healingCost.amount }),
    purchased: run.pending ? run.purchased : [...run.purchased, offerId],
  });
  if (o.itemCost) {
    next.ownedAttachments = next.ownedAttachments.filter(id => id !== o.itemCost);
    const slot = v11Attachment(o.itemCost).slot;
    if (next.attachments[slot] === o.itemCost) {
      next.attachments = { ...next.attachments };
      delete next.attachments[slot];
    }
  }
  switch (effect.kind) {
    case 'ammo': ownedAmmo[effect.round] = (ownedAmmo[effect.round] ?? 0) + (effect.amount ?? 1); break;
    case 'attachment': Object.assign(next, grantAttachment(next, effect.item)); break;
    case 'heal': next.hp = Math.min(next.maxHp, next.hp + effect.amount); break;
    case 'credits': next.credits += effect.amount; break;
    case 'capacity': next.capacity += effect.amount; break;
    case 'map': next.mapCharges += effect.amount; break;
    case 'rope': next.ropes += effect.amount; break;
    case 'pack': next.packs += effect.amount; break;
    case 'injector': next.injectors += effect.amount; break;
    case 'mysteriousInjector': next.mysteriousInjectors = (next.mysteriousInjectors ?? 0) + effect.amount; break;
    case 'unlock': next.eventUnlocks = [...new Set([...(next.eventUnlocks ?? []), effect.unlock])]; break;
    case 'fight': {
      const stage = makeNode(run.seed, run.depth, nodeId + '-nest', 'danger', run.route.slice(0, run.depth - 1)).stage!;
      return { ...next, phase: 'combat', offers: [], eventFight: { stage, item: effect.item } };
    }
    case 'gamble': return { ...next, offers: [], pending: { kind: 'gamble', id: nodeId + '-seal', offers: gambleOffers(currentNode(run)!.offerSeed, run.version) } };
    case 'unavailable': return run;
  }
  if (run.pending?.kind === 'pack') return { ...next, pending: null };
  return run.phase === 'shop' ? next : onward(next);
}

export function removeOwnedAmmo(run: RunState, expectedRevision: number, mode: AmmoRemovalMode, round: Round, quantity: number): RunState {
  if (run.revision !== expectedRevision) return run;
  const preview = ammoRemovalPreview(run, mode, round, quantity);
  if (!preview.valid) return run;
  const ownedAmmo = { ...run.ownedAmmo };
  if (preview.remaining > 0) ownedAmmo[round] = preview.remaining;
  else delete ownedAmmo[round];
  const next = record(run, { type: mode, nodeId: run.currentId ?? undefined, round, quantity }, { ownedAmmo, credits: run.credits + preview.creditsGain });
  if (next.activeEvent === 'recoveredSurvivor') next.offers = serviceOffers(next, currentNode(next)!);
  return next;
}
export const canManageAttachments = safePhase;
export function setEquipment(run: RunState, expectedRevision: number, slot: AttachmentSlot, item: AttachmentId | null): RunState {
  if (run.revision !== expectedRevision || !canManageAttachments(run.phase) || run.pending || !ATTACHMENT_SLOT_ORDER.includes(slot)
    || (run.attachments[slot] ?? null) === item) return run;
  const attachments = { ...run.attachments };
  if (item === null) delete attachments[slot];
  else {
    if (!run.ownedAttachments.includes(item) || !checkAttachment(item, 'p220', slot, 'v11')) return run;
    attachments[slot] = item;
  }
  return record(run, { type: 'equipment', slot, item }, { attachments });
}
