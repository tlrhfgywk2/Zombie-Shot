import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { firingPlan } from '../prototype/firingPlan';
import { THROWABLES, validInventory, type Throwable, type ThrowAim, type ThrowableKind } from '../prototype/throwables';
import { dVersion, dShops } from './dPlan';
import { validFormChoice, type FormChoice } from '../prototype/metamorphosis';
import { seededRandom } from '../exploration/ExplorationRun';
import { reusable, canModify, modIds, perkIds, type Perk, type Mod } from '../prototype/tactics';
import { D, D_DEPTH, SIX, SIX_VERSION, operationAt, operationPosition } from './operation';
import { ELEVEN, FINAL_DEPTH, floorMutations, matchesFloor } from './eleven';
import { shuffle } from './random';
import { isV12OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import type { AttachmentSlot } from '../combat/types';
import { canUpgrade, type LoadoutSnapshot, type AttachmentLevels, attachmentDefinition, ATTACHMENT_SLOT_ORDER, isAttachmentCompatible, type AttachmentId } from '../data/attachmentDefinitions';
import { resolveThrow, type LabEncounter, quickExchange, resolveLabVolley, selectStartingTarget, startLabEncounter, type LabStats } from '../prototype/labEncounter';
import { BASE_STANDARDS, PREVIOUS_STANDARDS, matchesHand, type DeckSeed } from '../prototype/ammoDeck';
import type { MutationId } from '../prototype/mutations';
import type { DeathCause } from '../prototype/labMonsters';
import type { HistoricalGrants } from '../prototype/ammoCatalog';
import type { Round } from '../prototype/rules';
import { elevenVersion, usesTileBlast, encounterGroup, routeOptions, FOUR_GENERATION, positionAt, floorAt, generateFloor, LINEAR_GENERATION, generateEncounters, mutationOrder, RUN_GENERATION, RUN_VERSION, RUN_TUNING as T, type DistanceRule, type AmmoMode, type RunEncounter, type ScheduleGeneration } from './content';
import { ammoReward } from './ammoRewards';
import { ammoOptions, ammoRemovalPreview, combatCredits, offerPreview, paidRerollCost, rerollCost, type Progression, safePhase, shopTransition,
  type AmmoRemovalMode, type Inventory, type RunOffer } from './economy';
import { initialAttachmentBags, type AttachmentSampler } from './attachmentBags';
import { afterRounds, stockSize } from './inventory';
import { playerMaxHp } from '../prototype/runEnemyTuning';

export { ammoRemovalPreview, offerPreview, type AmmoRemovalMode } from './economy';
export const canManageAttachments = (phase: RunState['phase']) => phase !== 'combat';

export interface FightResult {
  throwableKill?: 'frag';
  healing?: number;
  combatHp?: number;
  capacityGrowth?: { before: number; after: number; amount: number };
  hp: number;
  damageTaken: number;
  turns: number;
  shots: number;
  hits: number;
  attacks?: number;
  impacts?: number;
  collapse?: true;
  deathCause?: DeathCause;
  finish?: import('../prototype/finalBoss').Finisher;
  details?: Pick<LabStats, 'damage' | 'hpRemoved' | 'absorbed' | 'overkill' | 'kills' | 'usedAmmo'> & { consumedSpecial: number; waves?: number };
}
export type CombatDraft = {
  targetId: string;
  slots: (number | null)[];
  reserveId?: number;
  dischargeId?: number;
  selected?: number;
};
export type ExperimentOptions = {
  price?: 1 | 2 | 3;
  startingFlash?: boolean;
  overcharge?: boolean;
  corrosion?: boolean;
};

export interface VolleyInput {
  reserveId?: number;
  dischargeId?: number;
  pass?: true;
  advance?: true;
  throwAim?: ThrowAim;
  swapId?: number;
  loadedIds?: number[];
  formChoice?: FormChoice;
  targetId: string;
  magazine: Round[];
  dischargeIndex?: number;
  /** 덱 작전은 턴 번호와 실제 복사본까지 대조한다. */
  turn?: number;
  cells?: number[];
  copyIds?: number[];
  exchangeId?: number;
  forceCool?: true;
}
type Action = { type: 'route'; encounterId: string }
  | { type: 'buyThrowable'; offerId: string; replaceId?: string; cost: number }
  | { type: 'perk'; perk: Perk }
  | { type: 'selectMod'; mod: Mod | null }
  | { type: 'selectCopy'; copyId: number | null }
  | { type: 'modify'; copyId: number; mod: Mod }
  | { type: 'skipMod' }
  | { type: 'enter'; encounterId: string; count: number; appliedMutationIds: readonly MutationId[] }
  | { type: 'volley'; encounterId: string; input: VolleyInput }
  | { type: 'fight'; volleys: VolleyInput[]; encounterId: string; kind: RunEncounter['kind']; result: FightResult;
  settlement: ReturnType<typeof combatCredits>; reward?: Round[] }
  | { type: 'acknowledgeResults'; encounterId: string }
  | { type: 'advance' | 'skipReward' }
  | { type: 'reroll'; cost?: number }
  | { type: 'exchange' | 'cancelExchange'; offerId: string }
  | { type: 'take' | 'claimReward' | 'duplicate'; offerId: string; discarded: Round[] }
  | { type: 'upgrade'; visit: string; item: AttachmentId; level: number; cost: number }
  | { type: 'firstAid'; visit: string; cost: number; healing: number; hp: number }
  | { type: 'expandCapacity'; visit: string; cost: number; amount: number }
  | { type: 'equipment'; slot: AttachmentSlot; item: AttachmentId | null }
  | { type: 'discard' | 'sell'; round: Round; quantity: number }
  | { type: 'remove'; copyId?: number; round: Round; quantity: number; cost: number };

export interface RunState extends Inventory {
  experiments?: ExperimentOptions;
  throwables?: (Throwable | null)[];
  entryItems?: (Throwable | null)[];
  throwableOffer?: Throwable;
  draft?: CombatDraft;
  ammoMode?: 'deck';
  openingDrawSince?: number;
  retentionSince?: number;
  arsenalSince?: number;
  startingStandards?: number;
  perks?: Perk[];
  manual?: boolean;
  routes?: RunEncounter[];
  perkOffers?: Perk[];
  modOffers?: Mod[];
  selectedMod?: Mod | null;
  selectedCopy?: number | null;
  nextId?: number;
  inFlight?: VolleyInput[];
  version: typeof RUN_VERSION | 27 | 26 | 25 | 24 | 23 | 22 | 21 | 20 | 19 | 18 | 17 | 16 | 15 | 14 | 13;
  generation: typeof SIX | typeof D | typeof ELEVEN | typeof FOUR_GENERATION | typeof RUN_GENERATION | typeof LINEAR_GENERATION;
  attachmentLevels?: AttachmentLevels;
  upgradesUsed?: number;
  scheduleGeneration: ScheduleGeneration | typeof SIX | typeof D | typeof FOUR_GENERATION | typeof ELEVEN;
  resultsSince: number;
  detonationSince: number;
  ammoRevisionSince: number;
  placementSince: number;
  shockRuleSince?: number;
  carryoverWoundRuleSince?: number;
  manualShockRuleSince?: number;
  encounterShockSince?: number;
  vulnerabilityStackingSince?: number;
  wingbeatSince?: number;
  /** 이 리비전부터 새로 진입한 교전에 F2를 적용한다. */
  f2WoundSince?: number;
  shockChargeSince?: number;
  meleeDamageSince?: number;
  setbackFromDepth?: number;
  recoverySince?: number;
  firstAidVisit?: string | null;
  seed: string;
  instanceId: string;
  buildId: string;
  attachmentBalanceRevision?: number;
  contentBalanceRevision?: number;
  progression?: Progression;
  phase: 'route' | 'perk' | 'mod' | 'entry' | 'combat' | 'results' | 'reward' | 'shop' | 'victory' | 'death';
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

export const isEleven = (run: RunState) => run.scheduleGeneration === ELEVEN;
export const isD = (run: RunState) => run.scheduleGeneration === D;
export const isSix = (run: RunState) => run.scheduleGeneration === SIX;
export const isFiniteRun = (run: RunState) => isEleven(run) || isSix(run) || isD(run);
export const isFour = (run: RunState) => isFiniteRun(run) || run.scheduleGeneration === FOUR_GENERATION;
export const isEndless = (run: RunState) => run.scheduleGeneration === FOUR_GENERATION || run.scheduleGeneration === RUN_GENERATION;
export const isFloorRun = (run: RunState) => isFiniteRun(run) || isEndless(run);
export const runEra = (run: RunState): BalanceEra => !isFloorRun(run) ? 'v13' : run.version === 14 ? 'v14' : run.version === 15 ? 'v15' : run.version === 16 ? 'v16' : run.version === 17 ? 'v17' : run.version === 18 ? 'v18' : run.version <= 23 ? 'v23' : run.version === RUN_VERSION ? 'v28' : 'current';
export const hasRecovery = (run: RunState) => isFloorRun(run) && run.recoverySince !== undefined && run.revision >= run.recoverySince;
// 최초 한도 지급은 개편 전 확정 원장에서만 재현한다.
const historicalBossBonus = 3;
const hasHistoricalBonus = (run: RunState) => hasCapacityGrowth(run) && run.arsenalSince === undefined && floorAt(run.depth) === 1;
export const hasCapacityGrowth = (run: RunState) => isFloorRun(run) && run.version === 19;
export const currentEncounter = (run: RunState) => run.schedule[(isFloorRun(run) ? positionAt(run.depth, run.version) : run.depth) - 1]!;
export function combatLoadout(run: RunState): LoadoutSnapshot {
  if (!isFloorRun(run)) return { ...run.attachments };
  const levels: AttachmentLevels = {};
  for (const slot of ATTACHMENT_SLOT_ORDER) {
    const id = run.attachments[slot];
    if (canUpgrade(id, runEra(run))) levels[id] = run.attachmentLevels?.[id] ?? 0;
  }
  return { ...run.attachments, levels };
}

// 새 작전과 과거 원장의 시작점을 분리한다. 모드가 없던 원장은 항상 재고 방식이다.
export function createV19Operation(seed: string, buildId = 'LOCAL', instanceId = seed, mode: AmmoMode = 'deck'): RunState {
  const run = createRun(seed, buildId, instanceId);
  return mode === 'deck' ? { ...run, ammoMode: mode, openingDrawSince: 0, retentionSince: 0, startingStandards: BASE_STANDARDS, standardCount: BASE_STANDARDS, ownedAmmo: { ...T.deckStartingAmmo } } : run;
}

export function createOperation(seed: string, buildId = 'LOCAL', instanceId = seed, mode: AmmoMode = 'deck',
  experiments?: ExperimentOptions, sampler: AttachmentSampler = 'C32'): RunState {
  const run = tacticalOperation(seed, buildId, instanceId, mode, RUN_VERSION, experiments);
  if (mode !== 'deck') return run;
  if (sampler !== 'A32' && sampler !== 'C32') throw Error('부착물 추첨 방식 오류');
  run.sampler = sampler;
  if (sampler === 'C32') run.attachmentBags = initialAttachmentBags(seed);
  return run;
}

export function createV27Operation(seed: string, buildId = 'LOCAL', instanceId = seed, mode: AmmoMode = 'deck',
  experiments?: ExperimentOptions): RunState {
  return tacticalOperation(seed, buildId, instanceId, mode, 27, experiments);
}

function tacticalOperation(seed: string, buildId: string, instanceId: string, mode: AmmoMode,
  version: 27 | typeof RUN_VERSION, experiments?: ExperimentOptions): RunState {
  const run = createDeckOperation(seed, buildId, instanceId, mode, 'grid-v1', version);
  if (mode !== 'deck') return run;
  if (experiments) {
    if (Object.entries(experiments).some(([key, value]) => key === 'price' ? (typeof value !== 'number' || ![1,2,3].includes(value))
      : !['startingFlash', 'overcharge', 'corrosion'].includes(key) || typeof value !== 'boolean')) throw Error('원정 실험 설정 오류');
    run.experiments = { ...experiments };
  }
  run.throwables = [experiments?.startingFlash === false ? null : { id: 'start', kind: 'flash' }, null];
  return run;
}

export function createV26Operation(seed: string, buildId = 'LOCAL', instanceId = seed): RunState {
  return createDeckOperation(seed, buildId, instanceId, 'deck', 'grid-v1', 26);
}

export function createV25Operation(seed: string, buildId = 'LOCAL', instanceId = seed): RunState {
  return createDeckOperation(seed, buildId, instanceId, 'deck', 'grid-v1', SIX_VERSION);
}

export function createV24Operation(seed: string, buildId = 'LOCAL', instanceId = seed): RunState {
  return createDeckOperation(seed, buildId, instanceId, 'deck', 'grid-v1', 24);
}

export function createV23Operation(seed: string, buildId = 'LOCAL', instanceId = seed): RunState {
  return createDeckOperation(seed, buildId, instanceId, 'deck', 'grid-v1', 23);
}

export function createV22Operation(seed: string, buildId = 'LOCAL', instanceId = seed): RunState {
  return createDeckOperation(seed, buildId, instanceId, 'deck', 'grid-v1', 22);
}

export function createV21Operation(seed: string, buildId = 'LOCAL', instanceId = seed): RunState {
  return createDeckOperation(seed, buildId, instanceId, 'deck', 'grid-v1', 21);
}

export function createV20Operation(seed: string, buildId = 'LOCAL', instanceId = seed, mode: AmmoMode = 'deck',
  distanceRule: DistanceRule = 'grid-v1'): RunState {
  return createDeckOperation(seed, buildId, instanceId, mode, distanceRule, 20);
}

function createDeckOperation(seed: string, buildId: string, instanceId: string, mode: AmmoMode,
  distanceRule: DistanceRule, version: 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | typeof RUN_VERSION): RunState {
  const run = createV19Operation(seed, buildId, instanceId, mode);
  if (mode === 'legacy') return run;
  delete run.capacity;
  delete run.catalysts;
  delete run.catalystVisit;
  const specials = Object.entries(T.deckStartingAmmo).flatMap(([round, count]) => Array<Round>(count).fill(round as Round));
  const copies = [...Array<Round>(BASE_STANDARDS).fill('standard'), ...specials].map((round, id) => ({ id, round }));
  const generation = dVersion(version) ? D : version === SIX_VERSION ? SIX : elevenVersion(version) ? ELEVEN : FOUR_GENERATION;
  return { ...run, version, generation, scheduleGeneration: generation,
    ...(distanceRule === 'grid-v1' && { distanceRule }),
    ...(version >= 23 && { wingbeatSince: 0 }),
    ...(version >= 25 && { f2WoundSince: 0, shockChargeSince: 0 }),
    copies, nextId: copies.length, perks: [], manual: false, schedule: routeOptions(seed, 1, [], distanceRule, version) };
}

export function encounterBalance(run: RunState) {
  // 보스전 도중 탄창을 저장해도 교전에 진입할 때의 규칙을 유지한다.
  const entry = run.revision - (run.inFlight?.length ?? 0) - (run.phase === 'combat' ? 1 : 0);
  const before = (since?: number) => run.version === 24 || (run.version >= 25 && entry < (since ?? Infinity));
  return {
    ...(before(run.f2WoundSince) && { legacyFixedWounds: true }),
    ...(before(run.shockChargeSince) && { legacyShockCharge: true }),
  };
}

export function encounterDeckSeed(run: RunState): DeckSeed | undefined {
  if (run.ammoMode !== 'deck') return;
  const encounter = currentEncounter(run);
  return { seed: run.seed, depth: run.depth, encounterId: encounter.id, stageId: encounter.stage.id,
    ...(isEleven(run) && { rules: ELEVEN }),
    ...encounterBalance(run),
    ...(run.version >= 27 && { throwables: run.entryItems ?? run.throwables,
      overcharge: run.experiments?.overcharge, corrosion: run.experiments?.corrosion }),
    ...(isD(run) && { rules: D, branch: encounter.branch, finalBoss: encounter.finalBoss }),
    ...(isSix(run) && { rules: SIX, finalBoss: encounter.finalBoss }),
    ...(usesTileBlast(run.version) && { tileBlast: true }),
    ...(run.version >= 23 && run.revision < (run.wingbeatSince ?? Infinity) && { legacyEmptyWingbeat: true }),
    ...(!isD(run) && run.version >= 23 && { hpGroup: encounterGroup(encounter.kind, positionAt(run.depth, run.version)) }),
    ...(run.copies && { copies: run.copies, perks: run.perks, zone: encounter.zone,
      ...(!isD(run) && encounter.kind === 'boss' && !encounter.finalBoss && { bossFloor: floorAt(run.depth, run.version) }) }),
    standardCount: run.standardCount ?? PREVIOUS_STANDARDS, legacyDraw: run.arsenalSince === undefined,
    legacyOpeningHand: run.revision < (run.openingDrawSince ?? 0) };
}

export function createRun(seed: string, buildId = 'LOCAL', instanceId = seed, scheduleGeneration: ScheduleGeneration = RUN_GENERATION,
  endlessVersion: 14 | 15 | 16 | 17 | 18 | 19 = 19): RunState {
  const endless = scheduleGeneration === RUN_GENERATION;
  const setbackFromDepth = endless && endlessVersion >= 19 ? 1 : undefined;
  const hp = playerMaxHp(endless && endlessVersion >= 16 ? 'current' : 'v15');
  return { version: endless ? endlessVersion : 13, generation: endless ? RUN_GENERATION : LINEAR_GENERATION,
    ...(endless && { attachmentLevels: {}, upgradesUsed: 0 }), scheduleGeneration, resultsSince: 0, detonationSince: 0, ammoRevisionSince: 0, placementSince: 0,
    ...(endless && endlessVersion >= 17 && { shockRuleSince: 0 }),
    ...(endless && endlessVersion >= 19 && { carryoverWoundRuleSince: 0, manualShockRuleSince: 0, encounterShockSince: 0,
      vulnerabilityStackingSince: 0, meleeDamageSince: 0, setbackFromDepth, recoverySince: 0, firstAidVisit: null, arsenalSince: 0 }),
    seed, instanceId, buildId, attachmentBalanceRevision: 0, contentBalanceRevision: 0,
    progression: { since: 0, reward: [], duplications: 0 },
    revision: 0, phase: 'entry', depth: 1,
    schedule: generateEncounters(seed, scheduleGeneration, setbackFromDepth ?? Infinity), hp, maxHp: hp, credits: 0, catalysts: 0, catalystVisit: null, capacity: T.capacity,
    ownedAmmo: { ...T.startingAmmo }, ownedAttachments: [], attachments: {}, offers: [], purchased: [],
    rerolls: 0, pending: null, encounters: 0, activeMs: 0, log: [] };
}

function record(run: RunState, action: Action, changes: Partial<RunState>): RunState {
  return { ...run, ...changes, revision: run.revision + 1, log: [...run.log, { ...action, atRevision: run.revision }] };
}

export function mutationLimit(run: RunState) {
  if (isSix(run)) return operationPosition(SIX, run.depth).mutations;
  if (isEleven(run)) return floorMutations(run.seed, run.depth).length;
  if (isFour(run)) return 0;
  return Math.min(run.catalysts ?? 0, mutationOrder(run.seed, currentEncounter(run)).length);
}

export function runPlan(run: RunState) {
  return isSix(run) || isD(run) ? operationAt(isD(run) ? D : SIX, run.depth, run.seed) : undefined;
}

function validDescent(run: RunState) {
  return isD(run) && dVersion(run.version) && (run.version === 26 || (!!run.throwables && validInventory(run.throwables))) && run.generation === D && run.distanceRule === 'grid-v1' &&
    Number.isSafeInteger(run.depth) && run.depth >= 1 && run.depth <= D_DEPTH && run.depth === run.encounters + 1 &&
    run.ammoMode === 'deck' && Number.isSafeInteger(run.hp) && run.hp > 0 && run.hp <= run.maxHp;
}

function validRoute(run: RunState) {
  if (dVersion(run.version) || isD(run)) {
    if (!validDescent(run) || !currentEncounter(run)) return false;
  } else if (!isSix(run)) return true;
  else if (run.version !== SIX_VERSION || run.generation !== SIX || run.hp <= 0) return false;
  const slot = positionAt(run.depth, run.version);
  if (run.schedule.length !== slot) return false;
  const { appliedMutationIds, ...encounter } = currentEncounter(run);
  const expected = routeOptions(run.seed, run.depth, run.schedule.slice(0, -1), run.distanceRule, run.version)
    .find(e => e.id === encounter.id);
  return JSON.stringify(expected) === JSON.stringify(encounter) &&
    (!encounter.finalBoss || run.hp === run.maxHp) &&
    (!appliedMutationIds || JSON.stringify(appliedMutationIds) === JSON.stringify(mutationOrder(run.seed, encounter)));
}

export function enterEncounter(run: RunState, encounterId: string, count: number, revision: number): RunState {
  if (run.phase !== 'entry' || revision !== run.revision || !validRoute(run)) return run;
  const encounter = currentEncounter(run);
  if (encounterId !== encounter.id ||
      !Number.isSafeInteger(count) || count < 0 || (isFiniteRun(run)
        ? encounter.generation !== run.generation || encounter.appliedMutationIds !== undefined || count !== mutationLimit(run)
        : count > (run.catalysts ?? 0))) return run;
  const appliedMutationIds = mutationOrder(run.seed, encounter).slice(0, count);
  if (appliedMutationIds.length !== count || (isEleven(run) && !matchesFloor(run.seed, run.depth, appliedMutationIds))) return run;
  return record(run, { type: 'enter', encounterId, count, appliedMutationIds }, {
    ...(run.throwables && { entryItems: run.throwables }),
    phase: 'combat', schedule: run.schedule.map(e => e === encounter ? { ...e, appliedMutationIds } : e),
  });
}

export function historicalGrants(run: RunState): HistoricalGrants | undefined {
  if (!hasRecovery(run)) return 'preRecovery';
  if (run.arsenalSince === undefined) return 'recovery';
}

/** 정산과 저장 복구 모두 실제 표적과 탄창만 재생한다. 화면이 보낸 결과 수치는 사용하지 않는다. */
export function replayFight(run: RunState, encounterId: string, inputs: readonly VolleyInput[], revision: number,
  era: BalanceEra = runEra(run), observe?: (start: import('../prototype/labEncounter').LabEncounter, input: VolleyInput,
    frames: import('../prototype/labEncounter').LabFrame[]) => void) {
  if (revision !== run.revision || run.phase !== 'combat' || !validRoute(run)) return;
  const encounter = currentEncounter(run);
  if (encounterId !== encounter.id ||
      !encounter.appliedMutationIds || !Array.isArray(inputs) ||
      (isEleven(run) && (encounter.generation !== ELEVEN || !matchesFloor(run.seed, run.depth, encounter.appliedMutationIds)))) return;
  const loadout = combatLoadout(run);
  let state = startLabEncounter(encounter.stage, run.ownedAmmo, undefined, run.hp, encounter.appliedMutationIds, era, loadout, encounterDeckSeed(run));
  const replayRules = {
    legacyGrants: historicalGrants(run),
    legacyPreserve: revision < (run.retentionSince ?? Infinity),
    legacyDetonation: revision < run.detonationSince,
    legacyShockHeat: revision < (run.shockRuleSince ?? 0),
    legacyCarryoverWounds: revision < (run.carryoverWoundRuleSince ?? 0),
    legacyInstantContact: revision < (run.meleeDamageSince ?? 0),
    legacyDoublingShock: revision < (run.encounterShockSince ?? Infinity),
    legacyVulnerability: revision < (run.vulnerabilityStackingSince ?? Infinity),
    legacyAutoDischarge: revision < (run.manualShockRuleSince ?? 0),
  };
  const volleys: VolleyInput[] = [];
  for (const input of inputs) {
    if (!input || typeof input !== 'object') return;
    const { targetId, magazine, dischargeIndex } = input;
    if (state.phase !== 'planning' || !Array.isArray(magazine)) return;
    const tactical = run.version >= 27;
    const { throwAim, swapId, loadedIds, pass, advance, reserveId, dischargeId } = input;
    if (tactical) {
      if (['chamberId', 'exchangeId', 'dischargeIndex', 'formChoice'].some(k => Object.hasOwn(input, k)) ||
          [pass, advance].some(flag => flag !== undefined && flag !== true) ||
          [reserveId, dischargeId, swapId].some(id => id !== undefined && !Number.isSafeInteger(id))) return;
      if (throwAim !== undefined || swapId !== undefined) {
        if (magazine.length || input.turn !== state.turns || !Array.isArray(input.copyIds) || input.copyIds.length ||
            (input.cells !== undefined && (!Array.isArray(input.cells) || input.cells.length)) ||
            pass || advance || input.forceCool || reserveId !== undefined || dischargeId !== undefined ||
            (throwAim !== undefined && (swapId !== undefined || !throwAim || loadedIds !== undefined))) return;
        const targeted = selectStartingTarget(state, targetId);
        if (targeted === state) return;
        const loaded = loadedIds ?? [];
        if (!Array.isArray(loaded) || loaded.length > getMagazineCapacity(loadout, undefined, 'p220', era, state.turns) ||
            new Set(loaded).size !== loaded.length || loaded.some(id => !state.deck?.hand.some(c => c.id === id))) return;
        const events: import('../prototype/labEncounter').LabEvent[] = [];
        const next = throwAim ? resolveThrow(targeted, throwAim, loadout, list => events.push(...list)) : quickExchange(targeted, swapId!, loaded);
        if (next === targeted) return;
        const action = throwAim
          ? { throwAim: { itemId: throwAim.itemId, ...(throwAim.targetId !== undefined ? { targetId: throwAim.targetId } : { center: throwAim.center }) } }
          : { swapId, loadedIds: [...loaded] };
        volleys.push({ targetId, magazine: [], ...action, turn: state.turns, copyIds: [] });
        observe?.(targeted, input, [{ kind: next.phase === 'victory' || next.phase === 'defeat' ? next.phase : 'cleanup', state: next, events }]);
        state = next;
        continue;
      }
      if (loadedIds !== undefined) return;
    } else if ([pass, advance, reserveId, dischargeId, swapId, loadedIds, throwAim].some(v => v !== undefined)) return;
    if (Object.hasOwn(input, 'exchangeId')) {
      if (!Number.isSafeInteger(input.exchangeId)) return;
      const exchanged = quickExchange(state, input.exchangeId!);
      if (exchanged === state) return;
      state = exchanged;
    }
    if (Object.hasOwn(input, 'forceCool') && (input.forceCool !== true || !isFour(run))) return;
    const targeted = advance && !targetId && !state.targetId ? { ...state } : selectStartingTarget(state, targetId);
    if (targeted === state) return;
    if (Object.hasOwn(input, 'dischargeIndex') && !Number.isSafeInteger(dischargeIndex)) return;
    if (state.deck && (input.turn !== state.turns || !matchesHand(state.deck, magazine, input.copyIds))) return;
    const copies = state.deck ? { turn: state.turns, copyIds: [...input.copyIds!] } : {};
    if (Object.hasOwn(input, 'formChoice') && (isD(run) || run.version < 23 || !validFormChoice(input.formChoice))) return;
    if (Object.hasOwn(input, 'cells') && ((!encounter.finalBoss && !isD(run)) || !Array.isArray(input.cells))) return;
    const choice = { ...(input.cells && { cells: [...input.cells] }), ...(input.formChoice && { formChoice: { ...input.formChoice } }), ...(dischargeIndex !== undefined && { dischargeIndex }),
      ...(reserveId !== undefined && { reserveId }), ...(dischargeId !== undefined && { dischargeId }),
      ...(pass && { pass }), ...(advance && { advance }),
      ...(input.forceCool && { forceCool: input.forceCool }),
      ...(input.exchangeId !== undefined && { exchangeId: input.exchangeId }) };
    const frames = [...resolveLabVolley(targeted, magazine, loadout, era, { ...replayRules, ...choice, copyIds: copies.copyIds })];
    const end = frames.at(-1);
    if (!end) return;
    observe?.(targeted, input, frames);
    state = end.state;
    volleys.push({ targetId, magazine: [...magazine], ...choice, ...copies });
  }
  if (run.inFlight?.some((v, i) => JSON.stringify(v) !== JSON.stringify(volleys[i]))) return;
  return { state, volleys };
}

// 미확정 참조만 걸러낸다. 편집 오류 때문에 이미 소비한 아이템을 복구하지 않는다.
export function restoreDraft(run: RunState, draft: CombatDraft | undefined, state?: LabEncounter): CombatDraft | undefined {
  if (run.version < 27 || run.phase !== 'combat' || !Array.isArray(draft?.slots)) return;
  const start = state ?? replayFight(run, currentEncounter(run).id, run.inFlight ?? [], run.revision)?.state;
  if (!start?.deck || start.phase !== 'planning') return;
  const capacity = getMagazineCapacity(combatLoadout(run), undefined, 'p220', runEra(run), start.turns);
  const copyIds: number[] = [];
  const cells: number[] = [];
  const magazine: Round[] = [];
  const slots = Array.from({ length: capacity }, (_, cell) => {
    const c = start.deck!.hand.find(c => c.id === draft.slots[cell]);
    if (!c || copyIds.includes(c.id)) return null;
    copyIds.push(c.id);
    cells.push(cell);
    magazine.push(c.round);
    return c.id;
  });
  const next: CombatDraft = { targetId: selectStartingTarget(start, draft.targetId).targetId, slots };
  if (Number.isSafeInteger(draft.selected) && slots[draft.selected!] !== undefined) next.selected = draft.selected;
  const { reserveId, dischargeId } = draft;
  if (reserveId !== undefined && firingPlan(start, capacity, magazine, { cells, copyIds, reserveId })) next.reserveId = reserveId;
  if (dischargeId !== undefined && firingPlan(start, capacity, magazine, { cells, copyIds, reserveId: next.reserveId, dischargeId })) next.dischargeId = dischargeId;
  return next;
}

// 교전 입구와 순서가 고정된 입력만으로 더미·약실·부식·적 상태를 재구성한다.
export function commitVolley(run: RunState, encounterId: string, input: VolleyInput, revision: number): RunState {
  if (run.phase !== 'combat' || (!isD(run) && (!currentEncounter(run)?.finalBoss || !isSix(run)))) return run;
  if (input?.swapId !== undefined && run.draft?.slots.includes(input.swapId)) return run;
  const inputs = [...run.inFlight ?? [], input];
  const replay = replayFight(run, encounterId, inputs, revision);
  if (!replay) return run;
  if (replay.state.phase !== 'planning') return finishFight(run, encounterId, inputs, revision);
  const { state } = replay;
  const draft = input.throwAim || input.swapId !== undefined ? restoreDraft(run, run.draft, state) : undefined;
  return record(run, { type: 'volley', encounterId, input: replay.volleys.at(-1)! }, {
    inFlight: replay.volleys, ...(state.throwables && { throwables: state.throwables, draft }),
  });
}

export function finishFight(run: RunState, encounterId: string, inputs: readonly VolleyInput[], revision: number,
  era: BalanceEra = runEra(run)): RunState {
  const replay = replayFight(run, encounterId, inputs, revision, era);
  if (!replay) return run;
  const encounter = currentEncounter(run);
  const { state, volleys } = replay;
  const plan = runPlan(run);
  const route = plan?.routes.find(r => r.id === encounter.id);
  if (state.phase !== 'victory' && state.phase !== 'defeat') return run;
  // 구 원장의 전투에는 확인 단계가 없다. 이관 후 처음 끝낸 교전부터 상세 기록을 남긴다.
  const showResults = run.revision >= run.resultsSince;
  const { damage, hpRemoved, absorbed, overkill, kills, usedAmmo } = state.stats;
  const result: FightResult = { hp: state.playerHp!, damageTaken: state.stats.damageTaken, turns: state.turns,
    ...(state.throwableKill && { throwableKill: state.throwableKill }),
    ...(state.boss?.finish && { finish: state.boss.finish }),
    ...(isD(run) && { attacks: state.stats.attacks, impacts: state.stats.impacts }),
    ...(state.collapse && { collapse: true }),
    shots: state.stats.cartridges, hits: state.stats.hits, ...(state.deathCause && { deathCause: state.deathCause }),
    ...(showResults && { details: { damage, hpRemoved, absorbed, overkill, kills, usedAmmo,
      ...(state.bossFloor && { waves: state.stats.waves ?? 0 }),
      consumedSpecial: state.deck ? stockSize(usedAmmo) : stockSize(state.ownedAmmo) - stockSize(state.finalStock!) } }),
  };
  const won = state.phase === 'victory' && result.hp > 0;
  if (hasRecovery(run)) {
    result.combatHp = result.hp;
    if (won && !isFiniteRun(run) && encounter.kind === 'danger') {
      result.healing = Math.min(1, run.maxHp - result.hp);
      result.hp += result.healing;
    }
  }
  if (won && isFloorRun(run) && (route ? route.recover : encounter.kind === 'boss')) {
    result.healing = Math.min(run.maxHp - result.hp, isFour(run) ? run.maxHp : Math.round(run.maxHp * T.bossRecovery));
    result.hp += result.healing;
    if (hasHistoricalBonus(run)) {
      const amount = historicalBossBonus;
      const after = (run.capacity ?? 0) + amount;
      if (!Number.isSafeInteger(run.capacity) || !Number.isSafeInteger(after)) return run;
      result.capacityGrowth = { before: run.capacity!, after, amount };
    }
  }
  const final = encounter.kind === 'boss' && (!isFloorRun(run) || plan?.terminal || (isEleven(run) && run.depth === FINAL_DEPTH));
  const phase = !won ? 'death' : final ? 'victory' : showResults ? 'results' : 'reward';
  const settlement = combatCredits(encounter, won, hasRecovery(run));
  const manual = won && (route?.manual ?? (encounter.kind === 'anomaly')) && remainingPerks(run).length > 0;
  const reward = won && (route?.round ?? (!isFour(run) || encounter.kind === 'danger')) && encounter.kind !== 'boss' && run.progression ? ammoReward(run.seed, encounter, run, era) : undefined;
  return record(run, { type: 'fight', encounterId, kind: encounter.kind, volleys, result, settlement, ...(reward && { reward }) }, {
    ...(reward && run.progression && { progression: { ...run.progression, reward: [...reward] } }),
    ...(manual && { manual: true }),
    ...(state.throwables && { throwables: state.throwables, entryItems: undefined, draft: undefined }),
    ...(isD(run) && { inFlight: undefined, ...(!won && { manual: false }) }),
    ...(encounter.finalBoss && { inFlight: undefined, manual: false }),
    ...(isEleven(run) && final && won && { manual: false }),
    ...(result.capacityGrowth && { capacity: result.capacityGrowth.after }),
    phase, hp: result.hp, credits: run.credits + settlement.totalCredits, encounters: run.encounters + Number(won),
  });
}

export function acknowledgeResults(run: RunState, revision: number): RunState {
  if (revision !== run.revision || run.phase !== 'results' || run.hp <= 0) return run;
  const next = record(run, { type: 'acknowledgeResults', encounterId: currentEncounter(run).id }, { phase: 'reward' });
  if (currentEncounter(run).finalBoss) return nextEncounter(next);
  if (isFour(run)) {
    if (runPlan(run)?.routes[0]?.modify ?? (currentEncounter(run).kind === 'boss')) {
      const earned = run.manual && (!isSix(run) || run.schedule.some(e => e.kind === 'anomaly'));
      if (!earned || !remainingPerks(run).length) return openModification(next);
      const perkOffers = shuffle(remainingPerks(run), seededRandom(offerKey(run, 'perk'))).slice(0, 3);
      return { ...next, phase: 'perk', perkOffers };
    }
    if (currentEncounter(run).kind !== 'danger') return openShop(next, runEra(run));
  }
  return isFloorRun(run) && currentEncounter(run).kind === 'boss' ? openShop(next, runEra(run)) : next;
}

export function throwableSupply(seed: string, depth: number): Throwable | undefined {
  const index = dShops.findIndex(d => d === depth);
  if (index < 0) return;
  const key = JSON.stringify([D, seed, 'throwables', Math.floor(index / 5)]);
  const kinds = shuffle(Object.keys(THROWABLES) as ThrowableKind[], seededRandom(key));
  return { id: 'supply-' + depth, kind: kinds[index % 5]! };
}

export function buyThrowable(run: RunState, offerId: string, revision: number, replaceId?: string): RunState {
  const cost = run.experiments?.price ?? 2;
  const item = run.throwableOffer;
  if (run.phase !== 'shop' || run.version < 27 || run.pending || run.revision !== revision ||
      !item || item.id !== offerId || !run.throwables || !validInventory(run.throwables) || run.credits < cost ||
      run.throwables.some(t => t?.id === offerId)) return run;
  const empty = run.throwables.indexOf(null);
  if ((empty < 0) !== (replaceId !== undefined)) return run;
  const slot = empty >= 0 ? empty : run.throwables.findIndex(t => t?.id === replaceId);
  if (slot < 0) return run;
  const throwables = [...run.throwables];
  throwables[slot] = item;
  return record(run, { type: 'buyThrowable', offerId, ...(replaceId && { replaceId }), cost },
    { throwables, credits: run.credits - cost, throwableOffer: undefined });
}

function openShop(run: RunState, era: BalanceEra): RunState {
  return { ...run, phase: 'shop', ...(run.throwables && { throwableOffer: throwableSupply(run.seed, run.depth) }), rerolls: 0, ...(isFloorRun(run) && { upgradesUsed: 0 }),
    ...(run.progression && { progression: { ...run.progression, reward: [], duplications: 0 } }),
    ...shopTransition(run.seed, currentEncounter(run).id, 0, run, era), purchased: [] };
}

function nextEncounter(run: RunState): RunState {
  const depth = isSix(run) || isD(run) ? runPlan(run)!.successor : run.depth + 1;
  if (!depth) return run;
  const visited = positionAt(depth, run.version) === 1 ? [] : run.schedule;
  const routes = routeOptions(run.seed, depth, visited, run.distanceRule ?? 'meters', run.version);
  const empty = { ...run, depth, ...(run.throwables && { throwableOffer: undefined }), rerolls: 0, offers: [], purchased: [], ...(isSix(run) && !visited.length && { manual: false }) };
  return routes.length > 1 ? { ...empty, phase: 'route', routes }
    : { ...empty, phase: 'entry', schedule: [...visited, routes[0]!] };
}

export function advanceRun(run: RunState, revision: number, era: BalanceEra = runEra(run)): RunState {
  if (revision !== run.revision || !safePhase(run.phase) || run.pending) return run;
  const next = record(run, { type: run.phase === 'reward' && run.progression?.reward.length ? 'skipReward' : 'advance' }, {});
  if (run.phase === 'reward') return openShop(next, era);
  const depth = run.depth + 1;
  if (isFour(run)) return nextEncounter(next);
  const schedule = isFloorRun(run) && positionAt(depth) === 1
    ? generateFloor(run.seed, floorAt(depth), run.setbackFromDepth ?? Infinity) : run.schedule;
  return { ...next, phase: 'entry', depth, schedule, rerolls: 0, offers: [], purchased: [] };
}

export function firstAidPreview(run: RunState) {
  const visit = currentEncounter(run)?.id ?? '';
  const reason = !hasRecovery(run) || run.phase !== 'shop' || !Number.isSafeInteger(run.hp) || run.hp <= 0 ? '치료 불가'
    : run.pending ? '교환 진행 중' : run.firstAidVisit === visit ? '사용 완료'
    : run.hp >= run.maxHp ? '체력 가득' : !Number.isSafeInteger(run.credits) || run.credits < 1 ? '보급권 부족' : '';
  return { visit, reason, cost: 1, healing: 1 };
}

export function firstAid(run: RunState, visit: string, revision: number): RunState {
  if (run.revision !== revision) return run;
  const preview = firstAidPreview(run);
  if (visit !== preview.visit || preview.reason) return run;
  const { cost, healing } = preview;
  const hp = run.hp + healing;
  return record(run, { type: 'firstAid', visit, cost, healing, hp }, {
    hp, credits: run.credits - cost, firstAidVisit: visit,
  });
}

export function capacityExpansionPreview(run: RunState) {
  const { purchased: amount, price: cost } = T.capacityGrowth;
  const after = (run.capacity ?? 0) + amount;
  const bonusPending = hasHistoricalBonus(run) && run.phase === 'shop' && currentEncounter(run).kind !== 'boss';
  const safe = Number.isSafeInteger(run.capacity) && (run.capacity ?? 0) >= T.capacity
    && Number.isSafeInteger(after + (bonusPending ? historicalBossBonus : 0))
    && Number.isSafeInteger(run.revision) && run.revision >= 0 && Number.isSafeInteger(run.revision + 1);
  const reason = !hasCapacityGrowth(run) || run.phase !== 'shop' ? '확장 불가'
    : run.pending ? '교환 진행 중' : !safe ? '한도 확장 불가'
    : !Number.isSafeInteger(run.credits) || run.credits < cost ? '보급권 부족' : '';
  return { cost, amount, before: run.capacity, after, creditsAfter: run.credits - cost, reason, valid: !reason };
}

export function expandCapacity(run: RunState, revision: number): RunState {
  if (run.revision !== revision) return run;
  const preview = capacityExpansionPreview(run);
  if (!preview.valid) return run;
  return record(run, { type: 'expandCapacity', visit: currentEncounter(run).id, cost: preview.cost, amount: preview.amount }, {
    credits: preview.creditsAfter, capacity: preview.after,
  });
}

export function upgradePreview(run: RunState, item: AttachmentId) {
  const level = run.attachmentLevels?.[item] ?? 0;
  const cost = T.prices.upgrade + (isFour(run) ? level : 0);
  const remaining = T.upgradesPerShop - (run.upgradesUsed ?? 0);
  const reason = !isFloorRun(run) || run.phase !== 'shop' || !run.ownedAttachments.includes(item) || !canUpgrade(item, runEra(run))
    || !Number.isSafeInteger(level + 1) || level < 0 ? '강화 불가'
    : run.pending ? '교환 진행 중' : remaining <= 0 ? '이번 상점 강화 완료'
    : run.credits < cost ? '보급권 부족' : '';
  return { cost, level, remaining, reason };
}

export function upgradeAttachment(run: RunState, item: AttachmentId, revision: number): RunState {
  if (run.revision !== revision) return run;
  const { cost, level, reason } = upgradePreview(run, item);
  if (reason) return run;
  return record(run, { type: 'upgrade', visit: currentEncounter(run).id, item, level: level + 1, cost }, {
    attachmentLevels: { ...run.attachmentLevels, [item]: level + 1 }, credits: run.credits - cost,
    upgradesUsed: (run.upgradesUsed ?? 0) + 1,
  });
}

export function rerollShop(run: RunState, revision: number, era: BalanceEra = runEra(run)): RunState {
  const cost = run.progression ? rerollCost(run.rerolls) : paidRerollCost(run.rerolls);
  if (revision !== run.revision || run.phase !== 'shop' || run.pending || run.credits < cost) return run;
  const rerolls = run.rerolls + 1;
  return record(run, { type: 'reroll', ...(run.progression && { cost }) }, { credits: run.credits - cost, rerolls, purchased: [],
    ...shopTransition(run.seed, currentEncounter(run).id, rerolls, run, era) });
}

export function cancelExchange(run: RunState, offerId: string, revision: number): RunState {
  if (revision !== run.revision || run.pending?.offerId !== offerId) return run;
  return record(run, { type: 'cancelExchange', offerId }, { pending: null });
}

/** 초과 시 교환을 예약하고, 교환할 탄까지 확정됐을 때 한 번에 결제한다. */
export function takeOffer(run: RunState, offerId: string, revision: number, discarded: Round[] = [], era: BalanceEra = runEra(run)): RunState {
  if (revision !== run.revision || !safePhase(run.phase) || !Array.isArray(discarded) ||
      (run.pending && run.pending.offerId !== offerId)) return run;
  const offer = (run.phase === 'shop' ? run.offers.find(o => o.id === offerId) : undefined)
    ?? ammoOptions(run, era).find(o => o.id === offerId);
  if (!offer || offer.effect.kind === 'unavailable') return run;
  const preview = offerPreview(run, offer, era);
  if (preview.disabled) return run;
  if (offer.effect.kind === 'catalyst') {
    const visit = currentEncounter(run).id;
    if (isFour(run) || discarded.length || run.pending || offer.effect.visit !== visit || run.catalystVisit === visit) return run;
    return record(run, { type: 'take', offerId, discarded: [] }, {
      credits: run.credits - T.prices.catalyst, catalysts: (run.catalysts ?? 0) + 1, catalystVisit: visit,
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
  if (effect.kind === 'ammo') {
    ownedAmmo[effect.round] = (ownedAmmo[effect.round] ?? 0) + effect.amount;
    if (run.copies) {
      next.copies = [...run.copies, { id: run.nextId!, round: effect.round }];
      next.nextId = run.nextId! + 1;
    }
  } else {
    next.ownedAttachments = [...next.ownedAttachments, effect.item];
    if (isFloorRun(run) && canUpgrade(effect.item, era)) next.attachmentLevels = { ...run.attachmentLevels, [effect.item]: 0 };
    const slot = attachmentDefinition(effect.item, era)!.slot;
    if (!next.attachments[slot]) next.attachments = { ...next.attachments, [slot]: effect.item };
  }
  if (type === 'claimReward') return openShop(next, isV12OrLater(era) ? era : 'v11');
  if (type === 'duplicate' && run.progression) {
    next.progression = { ...run.progression, duplications: run.progression.duplications + 1 };
  }
  return next;
}

export function removeOwnedAmmo(run: RunState, revision: number, mode: AmmoRemovalMode, round: Round, quantity: number, era: BalanceEra = runEra(run), copyId?: number): RunState {
  if (revision !== run.revision || !Number.isSafeInteger(revision) || revision < 0 || !Number.isSafeInteger(revision + 1)) return run;
  const preview = ammoRemovalPreview(run, mode, round, quantity, era, copyId);
  if (!preview.valid) return run;
  if (run.copies) {
    if (round !== 'standard' || !run.copies.some(c => c.id === copyId && c.round === round)) return run;
    if (run.version >= 27 && !run.copies.some(c => c.id !== copyId && reusable(c))) return run;
    return record(run, { type: 'remove', round, quantity, copyId, cost: preview.cost }, {
      credits: preview.creditsAfter, standardCount: preview.remaining, copies: run.copies.filter(c => c.id !== copyId),
    });
  }
  const action: Action = mode === 'remove' ? { type: mode, round, quantity, cost: preview.cost } : { type: mode, round, quantity };
  const credits = preview.creditsAfter;
  if (round === 'standard') return record(run, action, { standardCount: preview.remaining, credits });
  const ownedAmmo = { ...run.ownedAmmo };
  if (preview.remaining > 0) ownedAmmo[round] = preview.remaining;
  else delete ownedAmmo[round];
  return record(run, action, { ownedAmmo, credits });
}

export function setEquipment(run: RunState, revision: number, slot: AttachmentSlot, item: AttachmentId | null, era: BalanceEra = runEra(run)): RunState {
  if ((run.version === 28 && era !== 'v28') || run.revision !== revision || (isFiniteRun(run) && (run.phase === 'death' || run.phase === 'victory')) || !canManageAttachments(run.phase) || !ATTACHMENT_SLOT_ORDER.includes(slot)
    || (run.attachments[slot] ?? null) === item) return run;
  const attachments = { ...run.attachments };
  if (item === null) delete attachments[slot];
  else {
    if (!run.ownedAttachments.includes(item) || !isAttachmentCompatible(item, 'p220', slot, era)) return run;
    attachments[slot] = item;
  }
  return record(run, { type: 'equipment', slot, item }, { attachments });
}
export function chooseRoute(run: RunState, encounterId: string, revision: number) {
  if (isD(run) || dVersion(run.version)) {
    if (!validDescent(run) || run.schedule.length !== positionAt(run.depth, run.version) - 1) return run;
    const expected = routeOptions(run.seed, run.depth, run.schedule, run.distanceRule, run.version);
    if (expected.length !== 2 || JSON.stringify(run.routes) !== JSON.stringify(expected)) return run;
  }
  const selected = run.routes?.find(e => e.id === encounterId);
  if (run.phase !== 'route' || run.revision !== revision || !selected) return run;
  return record(run, { type: 'route', encounterId }, { phase: 'entry', schedule: [...run.schedule, selected], routes: undefined });
}

export function remainingPerks(run: RunState) {
  return perkIds.filter(p => (p !== 'chamber' || run.version >= 27) && !run.perks?.includes(p));
}

function offerKey(run: RunState, type: string) {
  return isD(run) ? JSON.stringify([D,run.seed,currentEncounter(run).id,type]) : run.seed + ':' + type + ':' + run.depth;
}

export function canModifyCopy(run: RunState, mod: Mod, copy: NonNullable<RunState['copies']>[number]) {
  return canModify(mod, copy, runEra(run)) && (mod !== 'overcharge' ||
    (run.version >= 27 && !!run.experiments?.overcharge && !!run.copies?.some(c => c.id !== copy.id && reusable(c))));
}

function openModification(run: RunState): RunState {
  const compatible = modIds.filter(mod => run.copies!.some(c => canModifyCopy(run, mod, c)));
  const modOffers = shuffle(compatible, seededRandom(offerKey(run, 'mod'))).slice(0, 3);
  return { ...run, phase: 'mod', manual: false, perkOffers: undefined, selectedCopy: null, selectedMod: null, modOffers };
}

export function choosePerk(run: RunState, perk: Perk, revision: number) {
  if (run.phase !== 'perk' || revision !== run.revision || !run.manual || !run.perkOffers?.includes(perk)
    || !remainingPerks(run).includes(perk)) return run;
  return openModification(record(run, { type: 'perk', perk }, { perks: [...run.perks!, perk] }));
}

export function selectMod(run: RunState, mod: Mod | null, revision: number) {
  if (run.phase !== 'mod' || revision !== run.revision || mod === run.selectedMod ||
    (mod !== null && (!run.modOffers?.includes(mod) || run.selectedMod !== null))) return run;
  return record(run, { type: 'selectMod', mod }, { selectedMod: mod, selectedCopy: null });
}

export function selectCopy(run: RunState, copyId: number | null, revision: number) {
  if (run.phase !== 'mod' || revision !== run.revision || !run.selectedMod || copyId === run.selectedCopy ||
    (copyId !== null && (run.selectedCopy !== null || !run.copies?.some(c => c.id === copyId && canModifyCopy(run, run.selectedMod!, c))))) return run;
  return record(run, { type: 'selectCopy', copyId }, { selectedCopy: copyId });
}

export function resolveModification(run: RunState, revision: number, skip = false) {
  if (run.phase !== 'mod' || revision !== run.revision || !run.copies || (isEleven(run) && run.depth >= FINAL_DEPTH)) return run;
  const route = runPlan(run)?.routes[0];
  if ((isSix(run) || isD(run)) && !route?.modify) return run;
  const { selectedCopy: copyId, selectedMod: mod } = run;
  let copies = run.copies;
  let action: Action = { type: 'skipMod' };
  if (!skip) {
    if (!mod || !run.modOffers?.includes(mod) || copyId == null || !copies.some(c => c.id === copyId && canModifyCopy(run, mod, c))) return run;
    action = { type: 'modify', copyId, mod };
    copies = copies.map(c => c.id === copyId ? { ...c, mod } : c);
  }
  const next = record(run, action, { copies, selectedCopy: undefined, selectedMod: undefined, modOffers: undefined });
  return route?.shop ? openShop(next, runEra(run)) : nextEncounter(next);
}
