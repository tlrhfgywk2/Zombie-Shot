import { D, D_DEPTH, SIX_VERSION, SIX, SIX_DEPTH } from './operation';
import { ELEVEN, FINAL_DEPTH } from './eleven';
import { BASE_STANDARDS, PREVIOUS_STANDARDS } from '../prototype/ammoDeck';
import { parseRun, serializeRun } from './saveLog';
import { dVersion } from './dPlan';
import { buyThrowable, createV27Operation, createV26Operation, restoreDraft, isD, createV25Operation, isSix, commitVolley, createV24Operation, isEleven, createV23Operation, createV22Operation, createV21Operation, createV20Operation, isFloorRun, chooseRoute, choosePerk, selectMod, selectCopy, resolveModification, createV19Operation, firstAid, runEra, expandCapacity, upgradeAttachment, acknowledgeResults, advanceRun, cancelExchange, createOperation, createRun, enterEncounter, finishFight, removeOwnedAmmo, rerollShop, setEquipment, takeOffer, type RunState } from './campaign';
import { ammoOptions, isCurrentOffer } from './economy';
import { DECK_VERSIONS, elevenVersion, fourVersion, FOUR_GENERATION, tuneFirstFloor, floorAt, generateFloor, shiftStartingPositions, isEndlessVersion, LINEAR_GENERATION, RUN_GENERATION, RUN_VERSION, type AmmoMode } from './content';
import { EXPANDED_ATTACHMENT_BALANCE, type BalanceEra } from '../data/previousAttachmentBalance';
import { attachmentDefinition, v11Attachment } from '../data/attachmentDefinitions';

import { knownAmmo, isRoundForEra } from '../prototype/ammoCatalog';

export const RUN_SAVE_KEY = 'zombie-shot.extraction.linear.v19';
export const V18_SAVE_KEY = 'zombie-shot.extraction.linear.v18';
export const V17_SAVE_KEY = 'zombie-shot.extraction.linear.v17';
export const V16_SAVE_KEY = 'zombie-shot.extraction.linear.v16';
export const V15_SAVE_KEY = 'zombie-shot.extraction.linear.v15';
export const V14_SAVE_KEY = 'zombie-shot.extraction.linear.v14';
export const V13_SAVE_KEY = 'zombie-shot.extraction.linear.v13';
export const BEST_KEY = 'zombie-shot.endless.best';
export const RUN_HISTORY_KEY = 'zombie-shot.endless.history';
const RUN_HISTORY_LIMIT = 10;
export function storageKeys(mode: AmmoMode = 'legacy', version: number = RUN_VERSION) {
  if (mode === 'deck' && (version === RUN_VERSION || version === 27)) return {
    save: 'zombie-shot.expedition-d.v' + version, history: RUN_HISTORY_KEY + '.d' + version, best: BEST_KEY + '.d' + version,
  };
  if (mode === 'deck' && version === 26) return {
    save: 'zombie-shot.expedition-d.v26', history: RUN_HISTORY_KEY + '.d', best: BEST_KEY + '.d',
  };
  if (mode === 'deck' && version === SIX_VERSION) return {
    save: `zombie-shot.extraction.v${version}.six`, history: RUN_HISTORY_KEY + '.six', best: BEST_KEY + '.six',
  };
  if (mode === 'deck' && elevenVersion(version)) return {
    save: `zombie-shot.extraction.v${version}.eleven`, history: RUN_HISTORY_KEY + '.eleven', best: BEST_KEY + '.eleven',
  };
  if (mode === 'deck' && version === 20) return {
    save: 'zombie-shot.extraction.v20.deck-v2', history: RUN_HISTORY_KEY + '.deck-v2', best: BEST_KEY + '.deck-v2',
  };
  const suffix = mode === 'deck' ? '.deck-v1' : '';
  return { save: RUN_SAVE_KEY + suffix, history: RUN_HISTORY_KEY + suffix, best: BEST_KEY + suffix };
}
export const V12_SAVE_KEY = 'zombie-shot.extraction.linear.v12';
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
    case 'buyThrowable': return buyThrowable(run, action.offerId, rev, action.replaceId);
    case 'route': return chooseRoute(run, action.encounterId, rev);
    case 'perk': return choosePerk(run, action.perk, rev);
    case 'selectMod': return selectMod(run, action.mod, rev);
    case 'selectCopy': return selectCopy(run, action.copyId, rev);
    case 'modify': case 'skipMod': return resolveModification(run, rev, action.type === 'skipMod');
    case 'enter': return enterEncounter(run, action.encounterId, action.count, rev);
    case 'volley': return commitVolley(run, action.encounterId, action.input, rev);
    case 'fight': return finishFight(run, action.encounterId, action.volleys, rev, era);
    case 'acknowledgeResults': return acknowledgeResults(run, rev);
    case 'skipReward': case 'advance': return advanceRun(run, rev, era);
    case 'reroll': return rerollShop(run, rev, era);
    case 'exchange': return takeOffer(run, action.offerId, rev, [], era);
    case 'cancelExchange': return cancelExchange(run, action.offerId, rev);
    case 'claimReward': case 'duplicate': case 'take': return takeOffer(run, action.offerId, rev, action.discarded, era);
    case 'discard': case 'sell': case 'remove': return removeOwnedAmmo(run, rev, action.type, action.round, action.quantity, era, action.type === 'remove' ? action.copyId : undefined);
    case 'firstAid': return firstAid(run, action.visit, rev);
    case 'expandCapacity': return expandCapacity(run, rev);
    case 'upgrade': return upgradeAttachment(run, action.item, rev);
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
function upgradeAmmoRevision(run: RunState, era: 'v12' | 'v13'): RunState | null {
  if (run.phase === 'death' || run.phase === 'victory') return run;
  if (Object.entries(run.ownedAmmo).some(([id, count]) => count > 0 && !isRoundForEra(id, era))
      || [...Object.values(run.attachments), ...run.ownedAttachments].some(id => !attachmentDefinition(id, era))) return null;
  if (run.pending && ![...run.offers, ...ammoOptions(run, era)].some(o =>
    o.id === run.pending?.offerId && isCurrentOffer(o, era))) return null;
  const offers = run.offers.map(offer => {
    const effect = offer.effect;
    if (effect.kind === 'ammo' && isRoundForEra(effect.round, era)) {
      return { ...offer, name: knownAmmo[effect.round].name };
    }
    if (effect.kind === 'attachment') {
      const item = attachmentDefinition(effect.item, era);
      if (item) return { ...offer, name: item.name, detail: item.summary };
    }
    return offer;
  });
  const ownedAmmo = Object.fromEntries(Object.entries(run.ownedAmmo).filter(([id]) => isRoundForEra(id, era)));
  return { ...run, offers, ownedAmmo };
}

/** 확정 진입·종료된 전투·거래만 재생한다. 진행 중인 전투는 확정된 조우 입구부터 재개한다. */
export function readRun(storage: Reader = localStorage, includeFinished = false, mode: AmmoMode = 'legacy', version?: number): RunState | null {
  try {
    if (mode === 'deck') {
      let raw: string | null = null;
      for (const candidate of version === undefined ? DECK_VERSIONS : [version]) {
        raw = storage.getItem(storageKeys(mode, candidate).save);
        if (raw !== null) break;
      }
      const run = replaySavedRun(raw, includeFinished, 'deck');
      return version === undefined || version === run?.version ? run : null;
    }
    return replaySavedRun(storage.getItem(RUN_SAVE_KEY) ?? storage.getItem(V18_SAVE_KEY) ?? storage.getItem(V17_SAVE_KEY) ?? storage.getItem(V16_SAVE_KEY) ?? storage.getItem(V15_SAVE_KEY) ?? storage.getItem(V14_SAVE_KEY) ?? storage.getItem(V13_SAVE_KEY) ?? storage.getItem(V12_SAVE_KEY) ?? storage.getItem(V11_SAVE_KEY), includeFinished, true);
  } catch { return null; }
}

// v14~18 원장 열람은 원형을 유지한다. 실제 이어하기에서는 이후 정산과 상점만 새 규칙으로 연다.
export function readPlayableRun(storage: Reader, includeFinished: boolean, mode: AmmoMode, version?: number) {
  const run = readRun(storage, includeFinished, mode, version);
  if (run && isEndlessVersion(run.version) && run.recoverySince === undefined && run.phase !== 'death') {
    return { ...run, recoverySince: run.revision, firstAidVisit: null };
  }
  return run;
}

/** 이어하기와 별개로 이전 판본의 확정 원장을 검증한다. */
export function readV11Record(raw: string): Readonly<RunState> | null {
  return replaySavedRun(raw, true, 11);
}

export function readV12Record(raw: string): Readonly<RunState> | null {
  return replaySavedRun(raw, true, 12);
}

function replaySavedRun(raw: string | null, includeFinished: boolean, mode: true | 11 | 12 | 'deck'): RunState | null {
  try {
    if (!raw) return null;
    const data = parseRun(raw);
    // 기존 저장은 확정된 전투까지만 이전 취약 규칙으로 재생한다.
    if (data?.version === 20 || data?.version === 19) {
      if (data.vulnerabilityStackingSince === undefined) data.vulnerabilityStackingSince = data.revision;
      if (!Number.isSafeInteger(data.vulnerabilityStackingSince) || data.vulnerabilityStackingSince < 0 ||
          data.vulnerabilityStackingSince > data.revision) return null;
    }
    if (fourVersion(data?.version) || data?.generation === FOUR_GENERATION || data?.generation === ELEVEN || data?.generation === SIX || data?.generation === D) {
      const six = data.version === SIX_VERSION;
      const d = dVersion(data.version);
      const eleven = elevenVersion(data.version);
      if (mode !== 'deck' || !fourVersion(data.version) || data.generation !== (d ? D : six ? SIX : eleven ? ELEVEN : FOUR_GENERATION) ||
          ((d || six || eleven) && (data.distanceRule !== 'grid-v1' || data.vulnerabilityStackingSince !== 0 || data.depth > (d ? D_DEPTH : six ? SIX_DEPTH : FINAL_DEPTH))) ||
          typeof data.seed !== 'string' || typeof data.buildId !== 'string' || typeof data.instanceId !== 'string' ||
          !Number.isFinite(data.activeMs) || data.activeMs < 0 || !Array.isArray(data.log) || data.log.length !== data.revision ||
          (!includeFinished && ['death', 'victory'].includes(data.phase))) return null;
      if (data.distanceRule !== undefined && data.distanceRule !== 'grid-v1') return null;
      const run = data.version === 21 ? createV21Operation(data.seed, data.buildId, data.instanceId)
        : data.version === 22 ? createV22Operation(data.seed, data.buildId, data.instanceId)
        : data.version === 23 ? createV23Operation(data.seed, data.buildId, data.instanceId)
        : eleven ? createV24Operation(data.seed, data.buildId, data.instanceId)
        : six ? createV25Operation(data.seed, data.buildId, data.instanceId)
        : data.version === 26 ? createV26Operation(data.seed, data.buildId, data.instanceId)
        : data.version === 27 ? createV27Operation(data.seed, data.buildId, data.instanceId, 'deck', data.experiments)
        : d ? createOperation(data.seed, data.buildId, data.instanceId, 'deck', data.experiments, data.sampler)
        : createV20Operation(data.seed, data.buildId, data.instanceId, 'deck', data.distanceRule ?? 'meters');
      run.vulnerabilityStackingSince = data.vulnerabilityStackingSince;
      return verifyDeckLog(run, data);
    }
    const v11 = data?.version === 11;
    const v12 = data?.version === 12;
    if (typeof mode === 'number' && data?.version !== mode) return null;
    if (mode === 'deck') {
      if (data?.ammoMode !== 'deck' || data.version !== 19 || data.manualShockRuleSince !== 0 ||
          data.carryoverWoundRuleSince !== 0 || data.shockRuleSince !== 0) return null;
    } else if (data?.ammoMode !== undefined) return null;
    const endless = isEndlessVersion(data?.version);
    if ((!v11 && !v12 && !endless && data?.version !== 13) || data.generation !== (endless ? RUN_GENERATION : LINEAR_GENERATION) || typeof data.seed !== 'string' || typeof data.buildId !== 'string' || typeof data.instanceId !== 'string' ||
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
    if (endless && (data.scheduleGeneration !== RUN_GENERATION || balanceRevision !== 0 || content !== 0 || since !== 0 ||
      data.resultsSince !== 0 || data.detonationSince !== 0 || data.ammoRevisionSince !== 0 || data.placementSince !== 0)) return null;
    if (!endless && !legacy && (since === undefined || (data.scheduleGeneration !== 'linear-7' && data.scheduleGeneration !== 'linear-12'))) return null;
    let run = mode === 'deck' ? createV19Operation(data.seed, data.buildId, data.instanceId)
      : createRun(data.seed, data.buildId, data.instanceId, legacy ? 'linear-7' : data.scheduleGeneration,
      endless ? data.version : 19);
    if (run.version === 19) run.vulnerabilityStackingSince = data.vulnerabilityStackingSince;
    // 최초 표준탄 수를 고정한다. 행동이 하나도 없던 구 저장도 8발로 이어 간다.
    const arsenal = data.arsenalSince;
    if (arsenal !== undefined && (run.version !== 19 || !Number.isSafeInteger(arsenal)
        || data.recoverySince === undefined || arsenal < data.recoverySince || arsenal > data.revision)) return null;
    delete run.arsenalSince;
    if (mode !== 'deck' || arsenal === undefined) {
      if (data.standardCount !== undefined || data.startingStandards !== undefined) return null;
    } else if (data.startingStandards !== PREVIOUS_STANDARDS && !(arsenal === 0 && data.startingStandards === BASE_STANDARDS)) return null;
    if (data.retentionSince !== undefined && (mode !== 'deck' || !Number.isSafeInteger(data.retentionSince)
        || arsenal === undefined || data.retentionSince < arsenal || data.retentionSince > data.revision)) return null;
    if (mode === 'deck') {
      // 구 원장의 확정 교전은 보존탄이 손에 남지 않던 규칙으로 검증한다.
      if (data.retentionSince === undefined) delete run.retentionSince;
      else run.retentionSince = data.retentionSince;
      delete run.standardCount;
      delete run.startingStandards;
      // 개편 전 정산된 교전만 첫 손 5발로 재생하고 진행 중인 교전부터 새 규칙을 적용한다.
      const boundary = data.openingDrawSince === undefined ? data.revision : data.openingDrawSince;
      if (!Number.isSafeInteger(boundary) || boundary < 0 || boundary > (arsenal ?? data.revision)) return null;
      run.openingDrawSince = boundary;
    }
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
    const placementSince = v11 || v12 ? data.revision : data.placementSince;
    if (!Number.isSafeInteger(placementSince) || placementSince < ammoRevisionSince || placementSince > data.revision) return null;
    run.placementSince = placementSince;
    if (run.version >= 17) {
      const shockRuleSince = data.shockRuleSince === undefined ? data.revision : data.shockRuleSince;
      if (!Number.isSafeInteger(shockRuleSince) || shockRuleSince < 0 || shockRuleSince > data.revision) return null;
      run.shockRuleSince = shockRuleSince;
    }
    const boundary = data.recoverySince;
    if (boundary !== undefined && (!endless || !Number.isSafeInteger(boundary) || boundary < 0 || boundary > data.revision)) return null;
    if (boundary === undefined && data.firstAidVisit !== undefined) return null;
    if (run.version >= 19) {
      const carryoverWoundRuleSince = data.carryoverWoundRuleSince === undefined ? data.revision : data.carryoverWoundRuleSince;
      if (!Number.isSafeInteger(carryoverWoundRuleSince) || carryoverWoundRuleSince < run.shockRuleSince! || carryoverWoundRuleSince > data.revision) return null;
      run.carryoverWoundRuleSince = carryoverWoundRuleSince;
      // 이 경계 이전의 무표시 탄창만 자동 방출·기존 충전량·거리 기폭을 재현한다.
      const manualShockRuleSince = data.manualShockRuleSince === undefined ? data.revision : data.manualShockRuleSince;
      if (!Number.isSafeInteger(manualShockRuleSince) || manualShockRuleSince < carryoverWoundRuleSince || manualShockRuleSince > data.revision) return null;
      run.manualShockRuleSince = manualShockRuleSince;
      const encounterShockSince = data.encounterShockSince === undefined ? data.revision : data.encounterShockSince;
      if (!Number.isSafeInteger(encounterShockSince) || encounterShockSince < manualShockRuleSince ||
          encounterShockSince > data.revision) return null;
      run.encounterShockSince = encounterShockSince;
      // 구 저장의 확정 교전만 접촉 즉사로 재생한다. 이어 하는 교전은 새 피해를 적용한다.
      const meleeSince = data.meleeDamageSince === undefined ? data.revision : data.meleeDamageSince;
      if (!Number.isSafeInteger(meleeSince) || meleeSince < 0 || meleeSince > data.revision) return null;
      run.meleeDamageSince = meleeSince;
      // 기존 원장은 저장된 층 배치까지 대조한 뒤에만 미완료 교전을 뒤로 옮긴다.
      const from = data.setbackFromDepth;
      if (from !== undefined && (!Number.isSafeInteger(from) || from < 1 || from > data.encounters + 1)) return null;
      if (boundary !== 0) {
        delete run.recoverySince;
        delete run.firstAidVisit;
      }
      if (from !== 1 || boundary !== 0) {
        run.setbackFromDepth = from;
        run.schedule = generateFloor(run.seed, 1, from ?? Infinity, boundary === 0 ? 1 : Infinity);
      }
    } else if (data.encounterShockSince !== undefined || data.manualShockRuleSince !== undefined || data.meleeDamageSince !== undefined || data.setbackFromDepth !== undefined) {
      return null;
    }
    if (since !== 0) delete run.progression;
    if (content !== 0) delete run.contentBalanceRevision;
    if (balanceRevision !== 0) delete run.attachmentBalanceRevision;
    // 저장된 전체 층을 구 규칙으로 검증한다. 경계에서 확정 전투 수로 미완료 조우를 판별한다.
    function enableRecovery(state: RunState) {
      state.recoverySince = state.revision;
      state.firstAidVisit = null;
      if (state.version >= 19) tuneFirstFloor(state.schedule, floorAt(state.depth), state.encounters + 1);
    }
    function enableArsenal(state: RunState) {
      state.arsenalSince = state.revision;
      if (state.ammoMode === 'deck') {
        state.startingStandards = data.startingStandards ?? PREVIOUS_STANDARDS;
        state.standardCount = state.startingStandards;
      }
    }
    function crossBoundary(state: RunState) {
      if (state.revision === arsenal) enableArsenal(state);
      if (state.recoverySince === undefined && boundary === state.revision) enableRecovery(state);
      if (balanceRevision === state.revision && balanceRevision > 0) state = migrate(state, 'expanded');
      if (content === state.revision && content > 0) state = migrate(state, 'v11');
      if (since === state.revision && since > 0) state = migrateProgression(state);
      if (!v11 && ammoRevisionSince > 0 && ammoRevisionSince === state.revision) {
        const upgraded = upgradeAmmoRevision(state, 'v12');
        if (!upgraded) return null;
        state = upgraded;
      }
      if (!v11 && !v12 && placementSince > 0 && placementSince === state.revision) return upgradeAmmoRevision(state, 'v13');
      return state;
    }
    // 경계 직전까지는 당시의 진열 순서·피해·정산을 사용한다. 마지막 경계도 정확히 한 번 지난다.
    // 재생 중에는 전체 원장을 거래마다 복사하지 않는다.
    const verified: RunState['log'] = [];
    for (let i = 0; i <= data.log.length; i++) {
      const migrated = crossBoundary(run);
      if (!migrated) return null;
      run = migrated;
      if (i === data.log.length) break;
      const era = run.attachmentBalanceRevision === undefined ? 'original'
        : run.contentBalanceRevision === undefined ? 'expanded' : i < ammoRevisionSince ? 'v11'
        : i < placementSince ? 'v12' : runEra(run);
      const next = replay(run, data.log[i], era);
      if (next === run) return null;
      verified.push(next.log[0]!);
      run = { ...next, log: [] };
    }
    run.log = verified;
    run.activeMs = data.activeMs;
    for (const k of Object.keys(run) as (keyof RunState)[]) {
      if ((v11 || v12) && (k === 'version' || k === 'placementSince')) continue;
      if (v11 && k === 'ammoRevisionSince') continue;
      if (legacy && (k === 'scheduleGeneration' || k === 'resultsSince')) continue;
      if (k === 'openingDrawSince' && data.openingDrawSince === undefined) continue;
      if (k === 'shockRuleSince' && data.shockRuleSince === undefined) continue;
      if (k === 'carryoverWoundRuleSince' && data.carryoverWoundRuleSince === undefined) continue;
      if (k === 'meleeDamageSince' && data.meleeDamageSince === undefined) continue;
      if (k === 'encounterShockSince' && data.encounterShockSince === undefined) continue;
      if (k === 'manualShockRuleSince' && data.manualShockRuleSince === undefined) continue;
      if (k === 'detonationSince' && data.detonationSince === undefined) continue;
      if (JSON.stringify(run[k]) !== JSON.stringify(data[k])) return null;
    }
    if (run.version >= 19 && run.setbackFromDepth === undefined && run.phase !== 'death') {
      run.setbackFromDepth = run.encounters + 1;
      shiftStartingPositions(run.schedule, floorAt(run.depth), run.setbackFromDepth);
    }
    if (run.version >= 19 && run.recoverySince === undefined && run.phase !== 'death') enableRecovery(run);
    if (run.version === 19 && arsenal === undefined && run.phase !== 'death') enableArsenal(run);
    if (mode === 'deck' && run.retentionSince === undefined && run.phase !== 'death') run.retentionSince = run.revision;
    if (balanceRevision === undefined) run = migrate(run, 'expanded');
    if (content === undefined) run = migrate(run, 'v11');
    if (since === undefined) run = migrateProgression(run);
    if (mode !== true) return run;
    if (v11) {
      const upgraded = upgradeAmmoRevision(run, 'v12');
      if (!upgraded) return null;
      run = upgraded;
    }
    return v11 || v12 ? upgradeAmmoRevision(run, 'v13') : run;
  } catch { return null; }
}

export function bestPosition(storage: Reader = localStorage, mode: AmmoMode = 'legacy', version: number = RUN_VERSION) {
  const value = Number(storage.getItem(storageKeys(mode, version).best));
  return Number.isSafeInteger(value) && value > 0 && !(mode === 'deck' && ((version === SIX_VERSION && value > SIX_DEPTH) || (dVersion(version) && value > D_DEPTH))) ? value : 0;
}

export type RunRecord = {
  instanceId: string;
  version?: number;
  generation?: typeof ELEVEN | typeof SIX | typeof D;
  seed: string;
} & ({ clearedDepth: number } | { floor: number });

function storedHistory(storage: Reader, mode: AmmoMode, version?: number): RunRecord[] {
  try {
    const records: unknown = JSON.parse(storage.getItem(storageKeys(mode, version).history) ?? '[]');
    if (!Array.isArray(records)) return [];
    return records.filter((record): record is RunRecord => record &&
      (mode !== 'deck' || !dVersion(version) || (record.version === version && record.generation === D && record.clearedDepth <= D_DEPTH)) &&
      (mode !== 'deck' || version !== SIX_VERSION || (record.version === SIX_VERSION && record.generation === SIX && record.clearedDepth <= SIX_DEPTH)) &&
      (mode !== 'deck' || !elevenVersion(version) || (elevenVersion(record.version) && record.generation === ELEVEN && record.clearedDepth <= FINAL_DEPTH)) &&
      typeof record.instanceId === 'string' &&
      typeof record.seed === 'string' && (record.clearedDepth !== undefined
        ? Number.isSafeInteger(record.clearedDepth) && record.clearedDepth >= 0
        : Number.isSafeInteger(record.floor) && record.floor > 0));
  } catch { return []; }
}

function runRecord(run: RunState): RunRecord {
  return { instanceId: run.instanceId, seed: run.seed, ...(fourVersion(run.version) && { version: run.version }),
    ...(isD(run) && { generation: D }), ...(isSix(run) && { generation: SIX }), ...(isEleven(run) && { generation: ELEVEN }), clearedDepth: run.encounters };
}

function archiveRun(run: RunState, storage: Reader & Pick<Storage, 'setItem'>) {
  const history = storedHistory(storage, run.ammoMode ?? 'legacy', run.version).filter(record => record.instanceId !== run.instanceId);
  storage.setItem(storageKeys(run.ammoMode, run.version).history, JSON.stringify([runRecord(run), ...history].slice(0, RUN_HISTORY_LIMIT)));
}

export function readRunHistory(current: RunState | null, storage: Reader = localStorage, mode: AmmoMode = current?.ammoMode ?? 'legacy'): RunRecord[] {
  const version = current?.version ?? (mode === 'deck'
    ? DECK_VERSIONS.find(v => storage.getItem(storageKeys(mode, v).save)) ?? 19 : RUN_VERSION);
  const history = storedHistory(storage, mode, version).filter(record => record.instanceId !== current?.instanceId);
  if (current && isFloorRun(current) && (current.phase === 'death' || current.phase === 'victory')) {
    history.unshift(runRecord(current));
  }
  return history.slice(0, RUN_HISTORY_LIMIT);
}

export function writeRun(run: RunState, storage: Reader & Pick<Storage, 'setItem'> = localStorage) {
  const keys = storageKeys(run.ammoMode, run.version);
  let reached = isFloorRun(run) ? run.depth : 0;
  let previousHistory: string | null | undefined;
  try {
    if (run.revision === 0) {
      const raw = run.ammoMode === 'deck' ? storage.getItem(keys.save)
        : storage.getItem(RUN_SAVE_KEY) ?? storage.getItem(V18_SAVE_KEY) ?? storage.getItem(V17_SAVE_KEY) ?? storage.getItem(V16_SAVE_KEY) ?? storage.getItem(V15_SAVE_KEY) ?? storage.getItem(V14_SAVE_KEY);
      if (raw) {
        const prior = readRun(storage, true, run.ammoMode, run.version);
        if (!prior) storage.setItem(keys.save + '.recovery', raw);
        else if (isFloorRun(prior)) {
          reached = Math.max(reached, prior.depth);
          // 새 저장으로 덮기 전에 이전 작전의 기록을 보존한다. 저장을 재시도해도 중복되지 않는다.
          if (prior.instanceId !== run.instanceId) {
            const history = storage.getItem(keys.history);
            archiveRun(prior, storage);
            previousHistory = history;
          }
        }
      }
    }
    storage.setItem(keys.save, serializeRun(run));
  } catch {
    // 교체 저장에 실패하면 10번째 이전 기록도 되돌린다.
    if (previousHistory !== undefined) {
      try { storage.setItem(keys.history, previousHistory ?? '[]'); } catch { /* 현재 작전의 원장은 보존된다. */ }
    }
    return false;
  }
  // 작전이 확정된 뒤에만 최고 기록을 갱신한다. 공간 부족 시 다음 저장이나 새 작전 시작 때 재시도한다.
  try {
    if (reached && reached > bestPosition(storage, run.ammoMode, run.version)) storage.setItem(keys.best, String(reached));
  } catch { /* 진행 중인 작전의 저장과 재개는 유지한다. */ }
  if (isFloorRun(run) && (run.phase === 'death' || run.phase === 'victory')) {
    try { archiveRun(run, storage); } catch { /* 현재 저장에서 기록을 표시하고 새 작전 시작 때 재시도한다. */ }
  }
  return true;
}

// 개발용 연습도 확정 입력을 같은 경로로 검증한다. 실제 저장은 항상 판본별 최초 작전에서 시작한다.
export function verifyDeckLog(initial: RunState, data: RunState & { blocksV1?: string[] }) {
  let run = { ...initial };
  if (initial.version === SIX_VERSION) {
    for (const key of ['f2WoundSince', 'shockChargeSince'] as const) {
      const since = data[key] === undefined ? data.revision : data[key];
      if (!Number.isSafeInteger(since) || since < 0 || since > data.revision) return null;
      run[key] = data[key] = since;
    }
  }
  if (initial.version >= 23 && !isD(initial)) {
    // 이전 저장의 확정 교전은 대상이 없어도 날갯짓을 소비하던 규칙으로 재생한다.
    if (data.wingbeatSince === undefined) data.wingbeatSince = data.revision;
    if (!Number.isSafeInteger(data.wingbeatSince) || data.wingbeatSince < 0 || data.wingbeatSince > data.revision) return null;
    run.wingbeatSince = data.wingbeatSince;
  }
  const verified: RunState['log'] = [];
  for (const action of data.log) {
    const next = replay(run, action, runEra(run));
    if (next === run || JSON.stringify(action) !== JSON.stringify(next.log[0])) return null;
    verified.push(next.log[0]!);
    run = { ...next, log: [] };
  }
  run.log = verified;
  run.activeMs = data.activeMs;
  delete data.blocksV1;
  // 저장된 파생 수량·실탄·경로·제안까지 재생 결과와 대조한다.
  if (run.version >= 27) {
    run.draft = restoreDraft(run, data.draft);
  }
  const keys = new Set([...Object.keys(data), ...Object.keys(run)]);
  for (const key of keys) if (!(key === 'draft' && run.version >= 27) && JSON.stringify(Reflect.get(data, key)) !== JSON.stringify(Reflect.get(run, key))) return null;
  return run;
}
