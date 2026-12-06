import { createRun, enterNode, finishFight, leaveNode, removeOwnedAmmo, replayLegacyTake, replayLegacyScout, setEquipment, scout, takeOffer, type RunState } from './campaign';
import { isAttachmentCompatible } from '../data/attachmentDefinitions';
import { validStage } from '../prototype/labStorage';
import { isRound } from '../prototype/rules';
import type { RunNode } from './content';
import type { RunOffer } from './economy';

export const RUN_SAVE_KEY = 'zombie-shot.extraction.v1';
type SaveStorage = Pick<Storage, 'getItem' | 'setItem'>;
const nonnegative = (n: number) => Number.isSafeInteger(n) && n >= 0;
const label = (s: string) => typeof s === 'string' && s.length > 0;

function validRoute(route: RunNode[][]) {
  if (!Array.isArray(route) || route.length !== 18) return false;
  return route.every((row, depth) => Array.isArray(row) && row.length === (depth === 17 ? 1 : 2)
    && row.every((node, index) => {
      if (!node || node.id !== (depth + 1) + '-' + (index + 1) || !label(node.name) || !label(node.offerSeed)
        || !Array.isArray(node.ammo) || node.ammo.length < 3 || !node.ammo.every(r => isRound(r) && r !== 'standard')
        || (node.kind === 'boss') !== (depth === 17)) return false;
      if (node.kind === 'event') return ['clinic', 'relay', 'cache', 'workbench'].includes(node.event ?? '');
      if (node.kind === 'shop') return true;
      return ['normal', 'danger', 'boss'].includes(node.kind) && validStage(node.stage) && node.stage.enemies.length > 0;
    }));
}

function validOffer(o: RunOffer) {
  if (!o || !o.effect || !label(o.name) || typeof o.detail !== 'string' || !nonnegative(o.price) || !nonnegative(o.hpCost)) return false;
  const e = o.effect;
  if (e.kind === 'ammo') return isRound(e.round) && e.round !== 'standard' && o.id === e.round;
  if (e.kind === 'attachment') return isAttachmentCompatible(e.item, 'p220') && o.id === e.item;
  return ['heal', 'credits', 'capacity', 'map', 'scout'].includes(e.kind) && o.id === e.kind && nonnegative(e.amount) && e.amount > 0;
}

/** One write commits the checkpoint and its journal together, including a terminal outcome. */
export function writeRun(run: RunState, storage: SaveStorage = localStorage): boolean {
  try {
    if (run.revision === 0) {
      const raw = storage.getItem(RUN_SAVE_KEY);
      if (raw) {
        let old;
        try { old = JSON.parse(raw); } catch { /* Keep unreadable bytes for recovery. */ }
        if ((!old || old.version === 1 || old.version === 2) && old?.phase !== 'victory' && old?.phase !== 'death'
          && !readRun(storage)) storage.setItem(RUN_SAVE_KEY + '.recovery', raw);
      }
    }
    storage.setItem(RUN_SAVE_KEY, JSON.stringify(run));
    return true;
  } catch {
    return false;
  }
}

/**
 * Replaying the bounded transaction journal verifies inventory, reveals, frozen offers and progress
 * against the version's rules before any saved values reach the UI. Combat resumes at entry.
 */
export function readRun(storage: SaveStorage = localStorage): RunState | null {
  try {
    const json = storage.getItem(RUN_SAVE_KEY);
    if (!json) return null;
    const data = JSON.parse(json) as Omit<RunState, 'version'> & { version: number };
    if (!data || (data.version !== 1 && data.version !== 2 && data.version !== 3) || typeof data.seed !== 'string' || typeof data.buildId !== 'string'
      || !Array.isArray(data.log) || !Number.isFinite(data.activeMs) || data.activeMs < 0 || !validRoute(data.route)
      || data.phase === 'victory' || data.phase === 'death') return null;
    let restored = { ...createRun(data.seed, data.buildId), route: data.route };
    const legacyRecords = data.version < 3 ? data.log.length : data.legacyRecords;
    if (!nonnegative(legacyRecords) || legacyRecords > data.log.length) return null;
    restored.legacyRecords = legacyRecords;
    for (const [index, record] of data.log.entries()) {
      const legacy = index < legacyRecords;
      if (index === legacyRecords && index > 0 && restored.log.length !== index) return null;
      const nodeId = record.nodeId ?? '';
      switch (record.type) {
        case 'route': restored = enterNode(restored, nodeId, legacy); break;
        case 'scout': case 'map': restored = legacy ? replayLegacyScout(restored, record.type, nodeId)
          : scout(restored, record.type, nodeId, record.atRevision); break;
        case 'equipment':
          if (legacy || record.item === undefined || !record.slot || record.atRevision === undefined) return null;
          restored = setEquipment(restored, record.atRevision, record.slot, record.item);
          break;
        case 'fight':
          if (!record.result) return null;
          restored = finishFight(restored, nodeId, record.result, legacy);
          break;
        case 'offers': {
          const pending = restored.log.at(-1);
          if (pending?.type !== 'offers' || pending.nodeId !== nodeId || pending.depth !== record.depth) return null;
          const offers = record.offers ?? restored.offers;
          if (!Array.isArray(offers) || !offers.every(validOffer) || new Set(offers.map(o => o.id)).size !== offers.length
            || JSON.stringify(offers.map(o => o.id)) !== JSON.stringify(record.offerIds)) return null;
          restored = { ...restored, offers, log: [...restored.log.slice(0, -1), record] };
          break;
        }
        case 'take': restored = (legacy ? replayLegacyTake : takeOffer)(restored, nodeId, record.offerId ?? '', record.discarded); break;
        case 'leave': restored = leaveNode(restored, nodeId); break;
        case 'discard': case 'sell':
          if (data.version === 1 || !isRound(record.round) || record.quantity === undefined || record.atRevision === undefined) return null;
          restored = removeOwnedAmmo(restored, record.atRevision, record.type, record.round, record.quantity);
          break;
      }
    }
    restored.activeMs = data.activeMs;
    for (const key of Object.keys(restored) as (keyof RunState)[]) {
      // The remaining fields are the entire original v1/v2 checkpoint schema.
      if (data.version < 3 && ['version', 'legacyRecords', 'inspected', 'ownedAttachments'].includes(key)) continue;
      if (JSON.stringify(restored[key]) !== JSON.stringify(data[key])) return null;
    }
    return restored;
  } catch {
    return null;
  }
}
