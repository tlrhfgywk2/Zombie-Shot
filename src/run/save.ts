import { acknowledgeResults, advanceRun, cancelExchange, createRun, enterEncounter, finishFight, removeOwnedAmmo, rerollShop, setEquipment, takeOffer, type RunState } from './campaign';
import { ammoOptions, isCurrentOffer } from './economy';
import { RUN_GENERATION, RUN_VERSION } from './content';
import { EXPANDED_ATTACHMENT_BALANCE, type BalanceEra } from '../data/previousAttachmentBalance';
import { ATTACHMENT_DEFINITIONS, v11Attachment, isCurrentAttachment } from '../data/attachmentDefinitions';

import { ammo, isRound } from '../prototype/ammoCatalog';

export const RUN_SAVE_KEY = `zombie-shot.extraction.linear.v${RUN_VERSION}`;
export const V11_SAVE_KEY = 'zombie-shot.extraction.linear.v11';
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

function replay(run: RunState, action: RunState['log'][number], era: BalanceEra): RunState {
  const rev = action.atRevision;
  switch (action.type) {
    case 'enter': return enterEncounter(run, action.encounterId, action.count, rev);
    case 'fight': return finishFight(run, action.encounterId, action.volleys, rev, era);
    case 'acknowledgeResults': return acknowledgeResults(run, rev);
    case 'skipReward': case 'advance': return advanceRun(run, rev, era);
    case 'reroll': return rerollShop(run, rev, era);
    case 'exchange': return takeOffer(run, action.offerId, rev, [], era);
    case 'cancelExchange': return cancelExchange(run, action.offerId, rev);
    case 'claimReward': case 'duplicate': case 'take': return takeOffer(run, action.offerId, rev, action.discarded, era);
    case 'discard': case 'sell': return removeOwnedAmmo(run, rev, action.type, action.round, action.quantity, era);
    case 'equipment': return setEquipment(run, rev, action.slot, action.item, era);
    default: return run;
  }
}

function migrate(run: RunState, era: 'expanded' | 'v11'): RunState {
  // 현재 진열을 유지하고 설명만 갱신한다. 기준 리비전부터 새 전투·진열 규칙을 사용한다.
  const boundary = era === 'expanded' ? { attachmentBalanceRevision: run.revision } : { contentBalanceRevision: run.revision };
  return { ...run, ...boundary, offers: run.offers.map(offer => {
    if (offer.effect.kind !== 'attachment') return offer;
    const id = offer.effect.item;
    const detail = (era === 'expanded' ? EXPANDED_ATTACHMENT_BALANCE[id]?.summary : undefined) ?? v11Attachment(id).summary;
    return { ...offer, detail };
  }) };
}

function migrateProgression(run: RunState): RunState {
  // 이전 정산 화면에는 탄약을 소급하지 않는다. 열린 상점의 진열과 유료 교체 횟수도 그대로 둔다.
  return { ...run, progression: { since: run.revision, reward: [], duplications: 0 } };
}

/** 현재 재고와 미결 진열이 모두 유효할 때만 새 판정으로 이어 간다. 확정된 원장은 그대로 둔다. */
function upgradeAmmoRevision(run: RunState): RunState | null {
  if (run.phase === 'death' || run.phase === 'victory') return run;
  if (Object.entries(run.ownedAmmo).some(([id, count]) => count > 0 && !isRound(id))
      || Object.values(run.attachments).some(id => !isCurrentAttachment(id))
      || run.ownedAttachments.some(id => !isCurrentAttachment(id))) return null;
  if (run.pending && ![...run.offers, ...ammoOptions(run)].some(o => o.id === run.pending?.offerId && isCurrentOffer(o))) return null;
  const offers = [];
  for (const offer of run.offers) {
    const effect = offer.effect;
    if (effect.kind === 'ammo') {
      offers.push(isRound(effect.round) ? { ...offer, name: ammo[effect.round].name } : offer);
    } else if (effect.kind === 'attachment') {
      if (isCurrentAttachment(effect.item)) {
        const item = ATTACHMENT_DEFINITIONS[effect.item];
        offers.push({ ...offer, name: item.name, detail: item.summary });
      } else offers.push(offer);
    } else offers.push(offer);
  }
  const ownedAmmo = Object.fromEntries(Object.entries(run.ownedAmmo).filter(([id]) => isRound(id)));
  return { ...run, offers, ownedAmmo };
}

/** 확정 진입·종료된 전투·거래만 재생한다. 진행 중인 전투는 확정된 조우 입구부터 재개한다. */
export function readRun(storage: Reader = localStorage, includeFinished = false): RunState | null {
  try {
    return replaySavedRun(storage.getItem(RUN_SAVE_KEY) ?? storage.getItem(V11_SAVE_KEY), includeFinished, true);
  } catch { return null; }
}

/** 이어하기와 별개로 이전 판본의 확정 원장을 검증한다. */
export function readV11Record(raw: string): Readonly<RunState> | null {
  return replaySavedRun(raw, true, false);
}

function replaySavedRun(raw: string | null, includeFinished: boolean, continueRun: boolean): RunState | null {
  try {
    if (!raw) return null;
    const data = JSON.parse(raw);
    const v11 = data?.version === 11;
    if (!continueRun && !v11) return null;
    if ((!v11 && data?.version !== RUN_VERSION) || data.generation !== RUN_GENERATION || typeof data.seed !== 'string' || typeof data.buildId !== 'string' || typeof data.instanceId !== 'string' ||
        !Number.isFinite(data.activeMs) || data.activeMs < 0 || !Array.isArray(data.log) || data.log.length !== data.revision ||
        (!includeFinished && ['death', 'victory'].includes(data.phase))) return null;
    const balanceRevision = data.attachmentBalanceRevision;
    if (balanceRevision !== undefined && (!Number.isSafeInteger(balanceRevision) || balanceRevision < 0 || balanceRevision > data.revision)) return null;
    const content = data.contentBalanceRevision;
    if (content !== undefined && (balanceRevision === undefined || !Number.isSafeInteger(content)
      || content < balanceRevision || content > data.revision)) return null;
    const since = data.progression?.since;
    if (data.progression !== undefined && (content === undefined || !Number.isSafeInteger(since)
      || since < content || since > data.revision)) return null;
    // 일정 식별자 도입 이전의 v11은 모두 7전이다. 원장 재생 전에 일정을 고정한다.
    const legacy = data.scheduleGeneration === undefined;
    if (!legacy && (since === undefined || (data.scheduleGeneration !== 'linear-7' && data.scheduleGeneration !== 'linear-12'))) return null;
    let run = createRun(data.seed, data.buildId, data.instanceId, legacy ? 'linear-7' : data.scheduleGeneration);
    if (legacy && data.resultsSince !== undefined) return null;
    const resultsSince = legacy ? data.revision : data.resultsSince;
    if (!Number.isSafeInteger(resultsSince) || resultsSince < (since ?? 0) || resultsSince > data.revision ||
        (run.scheduleGeneration === 'linear-12' && resultsSince !== 0)) return null;
    run.resultsSince = resultsSince;
    // 이전 저장에서 확정된 교전만 피해 0 기폭을 허용한다. 진행 중인 교전은 새 규칙으로 재개한다.
    const detonationSince = data.detonationSince === undefined ? data.revision : data.detonationSince;
    if (!Number.isSafeInteger(detonationSince) || detonationSince < resultsSince || detonationSince > data.revision) return null;
    run.detonationSince = detonationSince;
    const ammoRevisionSince = v11 ? data.revision : data.ammoRevisionSince;
    if (!Number.isSafeInteger(ammoRevisionSince) || ammoRevisionSince < detonationSince || ammoRevisionSince > data.revision) return null;
    run.ammoRevisionSince = ammoRevisionSince;
    if (since !== 0) delete run.progression;
    if (content !== 0) delete run.contentBalanceRevision;
    if (balanceRevision !== 0) delete run.attachmentBalanceRevision;
    function crossBoundary(state: RunState) {
      if (balanceRevision === state.revision && balanceRevision > 0) state = migrate(state, 'expanded');
      if (content === state.revision && content > 0) state = migrate(state, 'v11');
      if (since === state.revision && since > 0) state = migrateProgression(state);
      return state;
    }
    for (const action of data.log) {
      run = crossBoundary(run);
      if (!v11 && ammoRevisionSince > 0 && ammoRevisionSince === run.revision) {
        const upgraded = upgradeAmmoRevision(run);
        if (!upgraded) return null;
        run = upgraded;
      }
      const era = run.attachmentBalanceRevision === undefined ? 'original'
        : run.contentBalanceRevision === undefined ? 'expanded' : v11 || run.revision < ammoRevisionSince ? 'v11' : 'current';
      const next = replay(run, action, era);
      if (next === run) return null;
      run = next;
    }
    run = crossBoundary(run);
    if (!v11 && ammoRevisionSince > 0 && ammoRevisionSince === run.revision) {
      const upgraded = upgradeAmmoRevision(run);
      if (!upgraded) return null;
      run = upgraded;
    }
    run.activeMs = data.activeMs;
    for (const k of Object.keys(run) as (keyof RunState)[]) {
      if (v11 && (k === 'version' || k === 'ammoRevisionSince')) continue;
      if (legacy && (k === 'scheduleGeneration' || k === 'resultsSince')) continue;
      if (k === 'detonationSince' && data.detonationSince === undefined) continue;
      if (JSON.stringify(run[k]) !== JSON.stringify(data[k])) return null;
    }
    if (balanceRevision === undefined) run = migrate(run, 'expanded');
    if (content === undefined) run = migrate(run, 'v11');
    if (since === undefined) run = migrateProgression(run);
    return v11 && continueRun ? upgradeAmmoRevision(run) : run;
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
