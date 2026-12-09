import { activateFork, createRun, declinePending, enterNode, finishFight, leaveNode, openPack, removeOwnedAmmo, selectMaterials,
  setEquipment, takeOffer, useInjector, useMysteriousInjector, useMap, useRope, type RunRecord, type RunState } from './campaign';
import { makeNode, PACING_GENERATION } from './content';
import { itemOffer, type RunOffer } from './economy';
import { replayHistorical } from './legacy/save';
import type { RunState as HistoricalState } from './legacy/campaign';
import type { RunOffer as HistoricalOffer } from './legacy/economy';

export const RUN_SAVE_KEY = 'zombie-shot.extraction.v1';
type SaveStorage = Pick<Storage, 'getItem' | 'setItem'>;

function convertOffer(o: HistoricalOffer): RunOffer {
  if (o.effect.kind === 'scout' || o.effect.kind === 'map') {
    const item = itemOffer(o.effect.kind === 'scout' ? 'rope' : 'map', o.effect.amount, o.price);
    return { ...item, hpCost: o.hpCost };
  }
  if (o.effect.kind === 'ammo' || o.effect.kind === 'attachment') return { ...o, effect: o.effect };
  return { ...o, effect: { kind: o.effect.kind, amount: o.effect.amount } };
}

/** 이미 방문한 행과 진행 중인 거래는 보존하고, 아직 진입하지 않은 행에만 새 생성기를 적용한다. */
function migrate(old: HistoricalState, source: string): RunState {
  const fresh = createRun(old.seed, old.buildId, 4);
  const history = old.route.slice(0, old.depth).map(row => row.map(n => ({
    id: n.id, kind: n.kind, name: n.name, ammo: n.ammo, offerSeed: n.offerSeed, ...(n.stage && { stage: n.stage }),
  })));
  const run: RunState = { ...fresh, baseline: { kind: 'historical', source }, route: [...history, ...fresh.route.slice(old.depth)],
    revision: old.revision, depth: old.depth, phase: old.phase, currentId: old.currentId, credits: old.credits, hp: old.hp, maxHp: old.maxHp,
    ownedAmmo: old.ownedAmmo, capacity: old.capacity, ownedAttachments: old.ownedAttachments, attachments: old.attachments,
    mapCharges: old.mapCharges, ropes: old.scoutCharges, offers: old.offers.map(convertOffer),
    purchased: old.purchased.map(id => id === 'scout' ? 'rope' : id), activeMs: old.activeMs, encounters: old.encounters,
    log: [{ type: 'start', depth: old.depth }] };
  if (run.phase !== 'route') return run;
  const active = activateFork(run);
  const row = active.route[old.depth]!;
  if (row.length === 1) return active;
  // Only tools actually used at this fork convey information; ignore old look-ahead map flags.
  const known = new Set<string>();
  for (const [i, r] of old.log.entries()) {
    if (r.depth !== old.depth || (r.type !== 'map' && r.type !== 'scout')) continue;
    if (i >= old.legacyRecords && r.type === 'map') active.fork.mapUsed = true;
    if ((i < old.legacyRecords && r.type === 'scout') || (i >= old.legacyRecords && r.type === 'map')) {
      old.route[old.depth]!.forEach(n => known.add(n.id));
    } else if (r.nodeId) known.add(r.nodeId);
  }
  const revealed: string[] = [];
  const retained = new Set<string>();
  const kinds = row.map(n => n.kind);
  for (const [slot, n] of old.route[old.depth]!.entries()) {
    if (!known.has(n.id) || retained.has(n.kind)) continue;
    const other = kinds.indexOf(n.kind);
    if (other >= 0) kinds[other] = kinds[slot]!;
    kinds[slot] = n.kind;
    retained.add(n.kind);
    revealed.push(row[slot]!.id);
  }
  active.route[old.depth] = row.map((n, slot) => n.kind === kinds[slot] ? n :
    makeNode(run.seed, old.depth + 1, n.id, kinds[slot]!, history));
  if (revealed.length) active.fork.revealed = revealed;
  return active;
}

function fromHistorical(source: string) {
  const old = replayHistorical(source);
  return old ? migrate(old, source) : null;
}
function replay(run: RunState, r: RunRecord) {
  if (r.atRevision !== run.revision) return run;
  const id = r.nodeId ?? '';
  switch (r.type) {
    case 'route': return enterNode(run, id);
    case 'map': return useMap(run);
    case 'rope': return useRope(run, id);
    case 'pack': return openPack(run);
    case 'injector': return useInjector(run);
    case 'mysteriousInjector': return useMysteriousInjector(run);
    case 'decline': return declinePending(run, id);
    case 'materials': return r.materials ? selectMaterials(run, id, r.materials) : run;
    case 'fight': return r.result ? finishFight(run, id, r.result) : run;
    case 'take': return takeOffer(run, id, r.offerId ?? '', r.discarded);
    case 'leave': return leaveNode(run, id);
    case 'equipment': return r.slot && r.item !== undefined ? setEquipment(run, r.atRevision, r.slot, r.item) : run;
    case 'sell': case 'discard': return r.round && r.quantity !== undefined ? removeOwnedAmmo(run, r.atRevision, r.type, r.round, r.quantity) : run;
    default: return run;
  }
}

/** v4+ starts at the seed or the deterministically migrated, validated historical checkpoint.
 * The serialized current route is an assertion about replay, never its input. */
export function readRun(storage: Pick<Storage, 'getItem'> = localStorage, includeFinished = false): RunState | null {
  try {
    const source = storage.getItem(RUN_SAVE_KEY);
    if (!source) return null;
    const data = JSON.parse(source);
    if (!data || ((data.phase === 'death' || data.phase === 'victory') && (!includeFinished || data.version !== 6))) return null;
    if ([1, 2, 3].includes(data.version)) return fromHistorical(source);
    if ((data.version === 4 && data.generation !== undefined) || (data.version === 5 && data.generation !== 'p220-40-v1') ||
      (data.version === 6 && data.generation !== PACING_GENERATION)) return null;
    if (![4, 5, 6].includes(data.version) || typeof data.seed !== 'string' || typeof data.buildId !== 'string' ||
        !Number.isFinite(data.activeMs) || data.activeMs < 0 || !Array.isArray(data.log) || !data.log.length) return null;
    let run = data.baseline?.kind === 'seed' ? createRun(data.seed, data.buildId, data.version) :
      data.baseline?.kind === 'historical' && typeof data.baseline.source === 'string' ? fromHistorical(data.baseline.source) : null;
    if (!run || run.version !== data.version) return null;
    for (const action of data.log.slice(1)) {
      const next = replay(run, action);
      if (next === run) return null;
      run = next;
    }
    run.activeMs = data.activeMs;
    for (const k of Object.keys(run) as (keyof RunState)[]) if (JSON.stringify(run[k]) !== JSON.stringify(data[k])) return null;
    return run;
  } catch { return null; }
}
export function writeRun(run: RunState, storage: SaveStorage = localStorage): boolean {
  try {
    if (run.revision === 0) {
      const raw = storage.getItem(RUN_SAVE_KEY);
      if (raw) {
        let previous;
        try { previous = JSON.parse(raw); } catch { /* 원본 바이트를 복구용으로 보관한다. */ }
        if (previous?.phase !== 'victory' && previous?.phase !== 'death' && !readRun(storage)) storage.setItem(RUN_SAVE_KEY + '.recovery', raw);
      }
    }
    storage.setItem(RUN_SAVE_KEY, JSON.stringify(run));
    return true;
  } catch { return false; }
}
