import type { AttachmentSlot } from '../combat/types';
import { ATTACHMENT_DEFINITIONS, ATTACHMENT_SLOT_ORDER, isAttachmentCompatible, type AttachmentId } from '../data/attachmentDefinitions';
import type { DeathCause } from '../prototype/labMonsters';
import { type Round } from '../prototype/rules';
import { generateRoute, KIND_NAMES, RUN_TUNING as T, type RunNode } from './content';
import { ammoRemovalPreview, nodeOffers, offerPreview, type AmmoRemovalMode, type Inventory, type RunOffer } from './economy';

export { KIND_NAMES, RUN_TUNING, type NodeKind, type RunNode } from './content';
export { ammoRemovalPreview, offerPreview, stockSize, type AmmoRemovalMode, type RunEffect, type RunOffer } from './economy';
export { readRun, writeRun } from './save';

export type RunPhase = 'route' | 'combat' | 'reward' | 'shop' | 'event' | 'victory' | 'death';
export interface FightResult { hp: number; turns: number; shots: number; hits: number; deathCause?: DeathCause }
export interface RunRecord {
  type: 'start' | 'route' | 'map' | 'scout' | 'fight' | 'offers' | 'take' | 'leave' | 'victory' | 'death' | 'equipment' | AmmoRemovalMode;
  slot?: AttachmentSlot;
  item?: AttachmentId | null;
  depth: number;
  nodeId?: string;
  stageId?: string;
  result?: FightResult;
  offerIds?: string[];
  offers?: RunOffer[];
  offerId?: string;
  discarded?: Round;
  replaced?: string;
  hpChange?: number;
  creditsChange?: number;
  round?: Round;
  quantity?: number;
  atRevision?: number;
}
export interface RunState extends Inventory {
  version: 3;
  legacyRecords: number;
  inspected: string[];
  seed: string;
  buildId: string;
  revision: number;
  phase: RunPhase;
  depth: number;
  route: RunNode[][];
  currentId: string | null;
  mapped: string[];
  scouted: string[];
  offers: RunOffer[];
  purchased: string[];
  activeMs: number;
  encounters: number;
  log: RunRecord[];
}
export function createRun(seed: string, buildId = 'LOCAL'): RunState {
  return {
    version: 3, legacyRecords: 0, inspected: [], ownedAttachments: [], seed, buildId, revision: 0, phase: 'route', depth: 0, route: generateRoute(seed), currentId: null,
    hp: T.hp, maxHp: T.hp, credits: 0, capacity: T.capacity, ownedAmmo: { ...T.startingAmmo }, attachments: {},
    mapCharges: T.startingMap, scoutCharges: T.startingScout, offers: [], purchased: [], mapped: [], scouted: [],
    activeMs: 0, encounters: 0, log: [{ type: 'start', depth: 0 }],
  };
}
export const currentNode = (run: RunState) => run.route[run.depth - 1]?.find(n => n.id === run.currentId);

export function kindKnown(run: RunState, node: RunNode) {
  return node.kind === 'boss' || run.mapped.includes(node.id) || run.scouted.includes(node.id) || run.inspected.includes(node.id);
}

export function mapWindow(run: RunState) {
  return run.route.slice(run.depth, run.depth + 3);
}

export function routeChoices(run: RunState) {
  if (run.phase !== 'route') return [];
  return (run.route[run.depth] ?? []).map(node => {
    const mapped = run.mapped.includes(node.id) || (run.legacyRecords > 0 && node.kind === 'boss');
    const inspected = run.inspected.includes(node.id);
    const known = kindKnown(run, node);
    return { id: node.id, name: inspected || mapped ? node.name : known ? KIND_NAMES[node.kind] : '목적지 미확인',
      known, mapped, inspected, kind: known ? node.kind : undefined };
  });
}

export function scout(run: RunState, tool: 'map' | 'scout', nodeId: string, expectedRevision = run.revision): RunState {
  if (run.revision !== expectedRevision || !routeChoices(run).some(n => n.id === nodeId)) return run;
  const record: RunRecord = { type: tool, depth: run.depth, nodeId, atRevision: expectedRevision };
  const change = { revision: run.revision + 1, log: [...run.log, record] };
  if (tool === 'map') {
    const hidden = mapWindow(run).flat().filter(n => !kindKnown(run, n));
    if (!run.mapCharges || !hidden.length) return run;
    return { ...run, ...change, mapCharges: run.mapCharges - 1, scouted: [...run.scouted, ...hidden.map(n => n.id)] };
  }
  if (tool !== 'scout' || !run.scoutCharges || run.inspected.includes(nodeId)) return run;
  return { ...run, ...change, scoutCharges: run.scoutCharges - 1, inspected: [...run.inspected, nodeId] };
}

// Historical maps showed names and roster hints. Historical batteries showed both kinds.
export function replayLegacyScout(run: RunState, tool: 'map' | 'scout', nodeId: string): RunState {
  const choices = routeChoices(run);
  const selected = choices.find(n => n.id === nodeId);
  if (!selected) return run;
  const change = (record: RunRecord) => ({ revision: run.revision + 1, log: [...run.log, record] });
  if (tool === 'map') {
    if (selected.mapped || selected.kind === 'boss' || run.mapCharges <= 0) return run;
    return { ...run, ...change({ type: 'map', depth: run.depth, nodeId }), mapped: [...run.mapped, nodeId], mapCharges: run.mapCharges - 1 };
  }
  const hidden = choices.filter(n => !n.known);
  if (!hidden.length || run.scoutCharges <= 0) return run;
  return { ...run, ...change({ type: 'scout', depth: run.depth, nodeId }), scouted: [...run.scouted, ...hidden.map(n => n.id)],
    scoutCharges: run.scoutCharges - 1 };
}

export function enterNode(run: RunState, nodeId: string, legacy = false): RunState {
  if (run.phase !== 'route') return run;
  const node = run.route[run.depth]?.find(node => node.id === nodeId);
  if (!node) return run;
  const depth = run.depth + 1;
  const phase = node.kind === 'event' || node.kind === 'shop' ? node.kind : 'combat';
  const offers = phase === 'combat' ? [] : nodeOffers(node, run, legacy);
  const log: RunRecord[] = [...run.log, { type: 'route', depth, nodeId, stageId: node.stage?.id }];
  if (offers.length) log.push({ type: 'offers', depth, nodeId, offerIds: offers.map(o => o.id), offers });
  return { ...run, revision: run.revision + 1, depth, phase, currentId: nodeId, offers, purchased: [], log };
}

export function finishFight(run: RunState, nodeId: string, result: FightResult, legacy = false): RunState {
  const node = currentNode(run);
  if (!node || node.id !== nodeId || run.phase !== 'combat' || result.hp > run.hp ||
    (result.deathCause !== undefined && (result.hp !== 0 || !['contact', 'artillery', 'shockwave'].includes(result.deathCause))) ||
    ![result.hp, result.turns, result.shots, result.hits].every(n => Number.isSafeInteger(n) && n >= 0)) return run;
  const hp = result.hp;
  const phase = !hp ? 'death' : node.kind === 'boss' ? 'victory' : 'reward';
  const earned = phase === 'reward' ? (node.kind === 'danger' ? T.dangerCredits : T.normalCredits) : 0;
  const offers = phase === 'reward' ? nodeOffers(node, run, legacy) : [];
  const log: RunRecord[] = [...run.log, { type: 'fight', depth: run.depth, nodeId, stageId: node.stage?.id,
    result: { ...result }, hpChange: hp - run.hp, creditsChange: earned }];
  if (phase === 'reward') log.push({ type: 'offers', depth: run.depth, nodeId, offerIds: offers.map(o => o.id), offers });
  else log.push({ type: phase, depth: run.depth, nodeId });
  return { ...run, phase, revision: run.revision + 1, hp, offers, purchased: [], log,
    credits: run.credits + earned, encounters: run.encounters + Number(hp > 0) };
}

const canTransact = (run: RunState, nodeId: string) => run.currentId === nodeId &&
  (run.phase === 'shop' || run.phase === 'event' || run.phase === 'reward');
const onward = (run: RunState): RunState => ({ ...run, phase: 'route', currentId: null, offers: [], purchased: [] });
export function leaveNode(run: RunState, nodeId: string, expectedRevision = run.revision): RunState {
  if (run.revision !== expectedRevision || !canTransact(run, nodeId)) return run;
  return onward({ ...run, revision: run.revision + 1, log: [...run.log, { type: 'leave', depth: run.depth, nodeId }] });
}

export function takeOffer(run: RunState, nodeId: string, offerId: string, discard?: Round, expectedRevision = run.revision): RunState {
  return applyOffer(run, nodeId, offerId, discard, expectedRevision, false);
}

export function replayLegacyTake(run: RunState, nodeId: string, offerId: string, discard?: Round): RunState {
  return applyOffer(run, nodeId, offerId, discard, run.revision, true);
}

function applyOffer(run: RunState, nodeId: string, offerId: string, discard: Round | undefined, expectedRevision: number, legacy: boolean): RunState {
  if (run.revision !== expectedRevision || !canTransact(run, nodeId)) return run;
  const offer = run.offers.find(o => o.id === offerId);
  if (!offer) return run;
  const preview = offerPreview(run, offer, legacy);
  if (preview.disabled || (preview.discardOptions.length ? !discard || !preview.discardOptions.includes(discard) : discard !== undefined)) return run;
  const next: RunState = { ...run, revision: run.revision + 1, hp: run.hp - offer.hpCost, credits: run.credits - offer.price,
    purchased: [...run.purchased, offerId] };
  const record: RunRecord = { type: 'take', depth: run.depth, nodeId, offerId };
  const effect = offer.effect;
  switch (effect.kind) {
    case 'ammo': {
      next.ownedAmmo = { ...run.ownedAmmo };
      if (discard) {
        const left = next.ownedAmmo[discard]! - 1;
        if (left) next.ownedAmmo[discard] = left;
        else delete next.ownedAmmo[discard];
        record.discarded = discard;
      }
      next.ownedAmmo[effect.round] = (next.ownedAmmo[effect.round] ?? 0) + 1;
      break;
    }
    case 'attachment': {
      const slot = ATTACHMENT_DEFINITIONS[effect.item].slot;
      if (!isAttachmentCompatible(effect.item, 'p220', slot)) return run;
      if (!run.ownedAttachments.includes(effect.item)) next.ownedAttachments = [...run.ownedAttachments, effect.item];
      if (legacy) record.replaced = run.attachments[slot];
      if (legacy || !run.attachments[slot]) next.attachments = { ...run.attachments, [slot]: effect.item };
      break;
    }
    case 'heal': next.hp = Math.min(run.maxHp, next.hp + effect.amount); break;
    case 'credits': next.credits += effect.amount; break;
    case 'capacity': next.capacity += effect.amount; break;
    case 'map': next.mapCharges += effect.amount; break;
    case 'scout': next.scoutCharges += effect.amount; break;
  }
  record.creditsChange = next.credits - run.credits;
  record.hpChange = next.hp - run.hp;
  next.log = [...run.log, record];
  return run.phase === 'shop' ? next : onward(next);
}

export function removeOwnedAmmo(run: RunState, expectedRevision: number, mode: AmmoRemovalMode, round: Round, quantity: number): RunState {
  if (run.revision !== expectedRevision) return run;
  const preview = ammoRemovalPreview(run, mode, round, quantity);
  if (!preview.valid) return run;
  const ownedAmmo = { ...run.ownedAmmo };
  if (preview.remaining > 0) ownedAmmo[round] = preview.remaining;
  else delete ownedAmmo[round];
  const record: RunRecord = { type: mode, depth: run.depth, nodeId: run.currentId ?? undefined, atRevision: expectedRevision,
    round, quantity, creditsChange: preview.creditsGain };
  return { ...run, revision: run.revision + 1, ownedAmmo, credits: run.credits + preview.creditsGain, log: [...run.log, record] };
}

export const canManageAttachments = (phase: RunPhase) => ['route', 'reward', 'shop', 'event'].includes(phase);

export function setEquipment(run: RunState, expectedRevision: number, slot: AttachmentSlot, item: AttachmentId | null): RunState {
  if (run.revision !== expectedRevision || !canManageAttachments(run.phase) || !ATTACHMENT_SLOT_ORDER.includes(slot)
    || (run.attachments[slot] ?? null) === item) return run;
  const attachments = { ...run.attachments };
  if (item === null) delete attachments[slot];
  else {
    if (!run.ownedAttachments.includes(item) || !isAttachmentCompatible(item, 'p220', slot)) return run;
    attachments[slot] = item;
  }
  const record: RunRecord = { type: 'equipment', depth: run.depth, slot, item, atRevision: expectedRevision };
  return { ...run, attachments, revision: run.revision + 1, log: [...run.log, record] };
}
