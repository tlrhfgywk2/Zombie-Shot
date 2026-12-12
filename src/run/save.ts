import { advanceRun, cancelExchange, createRun, enterEncounter, finishFight, removeOwnedAmmo, rerollShop, setEquipment, takeOffer, type RunState } from './campaign';
import { RUN_GENERATION, RUN_VERSION } from './content';

export const RUN_SAVE_KEY = `zombie-shot.extraction.linear.v${RUN_VERSION}`;
export const PREVIOUS_AMMO_SAVE_KEY = 'zombie-shot.extraction.linear.v10';
export const PREVIOUS_MUTATION_SAVE_KEY = 'zombie-shot.extraction.linear.v9';
export const PREVIOUS_LINEAR_SAVE_KEY = 'zombie-shot.extraction.linear.v8';
export const V7_SAVE_KEY = 'zombie-shot.extraction.linear.v7';
export const BRANCHING_SAVE_KEY = 'zombie-shot.extraction.v1';
type Reader = Pick<Storage, 'getItem'>;

export function hasLegacyRun(storage: Reader, key = BRANCHING_SAVE_KEY) {
  const raw = storage.getItem(key);
  if (!raw) return false;
  try { return !['victory', 'death'].includes(JSON.parse(raw)?.phase); } catch { return true; }
}

function replay(run: RunState, action: RunState['log'][number]): RunState {
  const rev = action.atRevision;
  switch (action.type) {
    case 'enter': return enterEncounter(run, action.encounterId, action.count, rev);
    case 'fight': return finishFight(run, action.encounterId, action.volleys, rev);
    case 'advance': return advanceRun(run, rev);
    case 'reroll': return rerollShop(run, rev);
    case 'exchange': return takeOffer(run, action.offerId, rev);
    case 'cancelExchange': return cancelExchange(run, action.offerId, rev);
    case 'take': return takeOffer(run, action.offerId, rev, action.discarded);
    case 'discard': case 'sell': return removeOwnedAmmo(run, rev, action.type, action.round, action.quantity);
    case 'equipment': return setEquipment(run, rev, action.slot, action.item);
    default: return run;
  }
}

/** 확정 진입·종료된 전투·거래만 재생한다. 진행 중인 전투는 확정된 조우 입구부터 재개한다. */
export function readRun(storage: Reader = localStorage, includeFinished = false): RunState | null {
  try {
    const raw = storage.getItem(RUN_SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data?.version !== RUN_VERSION || data.generation !== RUN_GENERATION || typeof data.seed !== 'string' || typeof data.buildId !== 'string' || typeof data.instanceId !== 'string' ||
        !Number.isFinite(data.activeMs) || data.activeMs < 0 || !Array.isArray(data.log) || data.log.length !== data.revision ||
        (!includeFinished && ['death', 'victory'].includes(data.phase))) return null;
    let run = createRun(data.seed, data.buildId, data.instanceId);
    for (const action of data.log) {
      const next = replay(run, action);
      if (next === run) return null;
      run = next;
    }
    run.activeMs = data.activeMs;
    for (const k of Object.keys(run) as (keyof RunState)[]) if (JSON.stringify(run[k]) !== JSON.stringify(data[k])) return null;
    return run;
  } catch { return null; }
}

export function writeRun(run: RunState, storage: Reader & Pick<Storage, 'setItem'> = localStorage) {
  try {
    if (run.revision === 0) {
      const raw = storage.getItem(RUN_SAVE_KEY);
      if (raw && !readRun(storage, true)) storage.setItem(RUN_SAVE_KEY + '.recovery', raw);
    }
    storage.setItem(RUN_SAVE_KEY, JSON.stringify(run));
    return true;
  } catch { return false; }
}
