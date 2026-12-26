import { alternateGrid } from '../run/gridSpawns';
import { isAdult, isNewEnemy, validFormChoice, type FormChoice } from './metamorphosis';
import { dStage } from '../run/expedition';
import { hearingPair, isDescentBoss } from './descentBoss';
import { D, SIX, operationAt } from '../run/operation';
import { finalStage, type Part } from './finalParts';
import { afterCartridge, afterVolley, applyFixed, bossIntents, planBoss, startBoss, strikes, threatensPart,
  type BossState, type FixedHit, type Strike } from './finalBoss';
import { ELEVEN, FOUR_SIZE, matchesFloor } from '../run/eleven';
import { playerDistance, tileBlastIndices } from './combatGrid';
import { bossDead, reinforce } from './reinforcements';
import { overheated, type Perk, type Zone } from './tactics';
import { exchangeCard, retainUnused, validDArsenal } from './ammoDeck';
import { isV19OrLater, isV17OrLater, isV14OrLater, isV13OrLater, isV12OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import { EXPLOSION_BALANCE } from './combatBalance';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { AttachmentId, LoadoutSnapshot } from '../data/attachmentDefinitions';
import { arenaNeighbors, MAX_LIVING, MONSTERS, type Arena } from './labArena';
import type { StagePreset } from './labPresets';
import { act, beginPlanning, enemyIntent, enemyThreat, entersSecondPhase, hasOpposition, initialEnemies, nextAction, settleDeaths, type DeathCause, type DivisionSpawn, type EnemyAction, type LabEnemy, type LabEvent } from './labMonsters';
import { canReserve, restoreStock, spendRound, type AmmoStock } from './labStock';
import type { SupportActivation } from './supportEffects';
import { isSupport, lockMagazine, magazineResolution, tickVulnerability, type EchoHit, type ReplayRules, type Round, type Shot } from './rules';
import { AttachmentEffects, type Activation } from './attachmentEffects';
import { mutationCooling, nearestLiving, type MutationId } from './mutations';
import type { CombatPhase, DamageInstance } from './shotImpact';
import { BURST_SAC, playerMaxHp } from './runEnemyTuning';
import { countRounds, startDeck, discardHand, dealHand, firstCopies, matchesHand, type AmmoDeck, type DeckSeed } from './ammoDeck';
import { addAmount, exactAmount, type ExactAmount, type WeaponShock } from './weaponCharge';

export { enemyIntent, enemyPrepared, enemyThreat } from './labMonsters';
export type { LabEnemy, LabEvent, EnemyAction } from './labMonsters';

export interface LabStats {
  cartridges: number;
  /** 작전 D의 실제 발사 공격탄 수와 양수 직접 타격 수. 지원탄과 후속 피해는 제외한다. */
  attacks?: number;
  impacts?: number;
  hits: number;
  damageTaken: number;
  usedAmmo: AmmoStock;
  hpRemoved: number;
  absorbed: number;
  overkill: ExactAmount;
  kills: number;
  summons: number;
  waves?: number;
  /** Attempted damage, including overkill. The damage channels partition total attempted damage. */
  damage: Record<'direct' | 'echo' | 'wound' | 'impact' | 'explosion' | 'burst', number> & { shock?: ExactAmount; heartbreak?: number; resonance?: number };
  activations: Partial<Record<AttachmentId, number>>;
}

export interface LabEncounter extends WeaponShock {
  boss?: BossState;
  legacyFixedWounds?: boolean;
  legacyShockCharge?: boolean;
  rules?: import('../run/operation').Operation;
  tileBlast?: boolean;
  zone?: Zone;
  perks?: readonly Perk[];
  bossFloor?: number;
  enemies: LabEnemy[];
  mutations: readonly MutationId[];
  divisionQueue: DivisionSpawn[];
  playerHp?: number;
  deathCause?: DeathCause;
  collapse?: true;
  targetId: string;
  arena: Arena;
  turns: number;
  weaponHeat: number;
  bank?: number;
  effects?: SupportActivation[];
  hasFired: boolean;
  phase: CombatPhase;
  ownedAmmo: AmmoStock;
  deck?: AmmoDeck;
  remainingAmmo: AmmoStock;
  finalStock?: AmmoStock;
  stats: LabStats;
}

type LabStep = { kind: 'support'; support: SupportActivation } | { kind: 'shot'; shot: Shot; targetId: string }
  | { kind: 'echo'; echo: EchoHit; targetId: string }
  | { kind: 'turn'; cooling: number; activations: Activation[] }
  | { kind: 'fixed'; hit: FixedHit }
  | { kind: 'approach'; strike?: Strike; actorId: string; action: EnemyAction; intent?: string; damage: number; rawDamage: number; lethal: boolean }
  | { kind: 'victory' | 'defeat' | 'cleanup' };
export type LabFrame = LabStep & { state: LabEncounter; events: LabEvent[] };

// 준비 단계 진입 시에만 호출한다. 대상 선택과 탄창 미리보기는 이 상태를 읽기만 한다.
function applyPlanningEffects(state: LabEncounter, loadout: LoadoutSnapshot, era: BalanceEra, legacyVulnerability = false) {
  if (!isV13OrLater(era) || !loadout.rail) return;
  const effects = new AttachmentEffects(loadout, era, legacyVulnerability);
  const targets = state.enemies[0]?.grid ? [...state.enemies].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id)) : state.enemies;
  recordActivations(state.stats, effects.applyPlanningVulnerability(targets, state.turns, playerDistance));
}

// 편집기 대형의 허용 범위는 유지한다. 작전 D의 성체와 보스는 지정된 대형 전체가 일치해야 한다.
export function matchesDStage(stage: StagePreset, key: DeckSeed) {
  if (key.rules !== D || typeof key.seed !== 'string') return false;
  try {
    const plan = operationAt(D, key.depth, key.seed);
    const route = plan.routes.find(r => r.id === key.encounterId);
    return !!route && route.branch === key.branch && route.zone === key.zone && plan.finalBoss === key.finalBoss &&
      key.stageId === stage.id && JSON.stringify(stage) === JSON.stringify(dStage(key.seed, key.depth, key.branch));
  } catch { return false; }
}

export function startLabEncounter(stage: StagePreset, ownedAmmo: AmmoStock, startingTargetId?: string, playerHp?: number,
  mutations: readonly MutationId[] = [], era: BalanceEra = 'current', loadout: LoadoutSnapshot = {}, deckSeed?: DeckSeed): LabEncounter {
  if (deckSeed?.rules !== D && (stage.enemies.filter(e => e.archetype === 'cocoon').length > 1 ||
      stage.enemies.some(e => isAdult(e.archetype) || isDescentBoss(e.archetype) ||
        (deckSeed?.hpGroup && (e.archetype === 'broodmother' || e.ownerId))))) {
    throw new RangeError('시작 대형에 배치할 수 없는 감염체입니다.');
  }
  if (stage.enemies.length > MAX_LIVING) throw new RangeError('최대 네 마리까지 배치할 수 있습니다.');
  if (playerHp !== undefined && (!Number.isSafeInteger(playerHp) || playerHp <= 0 || playerHp > playerMaxHp(era))) throw new RangeError('진입 체력이 올바르지 않습니다.');
  if (deckSeed?.rules === D) {
    if (era !== 'current' || !matchesDStage(stage, deckSeed) || !validDArsenal(deckSeed) ||
        playerHp === undefined || (deckSeed.finalBoss && playerHp !== playerMaxHp(era)) ||
        mutations.length || !deckSeed.tileBlast || deckSeed.bossFloor !== undefined || deckSeed.hpGroup !== undefined ||
        deckSeed.legacyDraw || deckSeed.legacyOpeningHand || deckSeed.legacyShockCharge || deckSeed.legacyFixedWounds ||
        deckSeed.legacyEmptyWingbeat || (startingTargetId !== undefined && !stage.enemies.some(e => e.id === startingTargetId))) {
      throw Error('동굴 탐사의 교전·지대·편성이 일치하지 않습니다.');
    }
  } else if (deckSeed?.rules === SIX) {
    const plan = operationAt(SIX, deckSeed.depth, deckSeed.seed);
    const route = plan.routes.find(r => r.id === deckSeed.encounterId);
    if (!route || !deckSeed.copies || playerHp === undefined || !deckSeed.tileBlast ||
        stage.id !== deckSeed.stageId || !stage.enemies.length || stage.enemies.some(e => !e.grid || e.floor !== plan.floor) ||
        deckSeed.zone !== route.zone || deckSeed.hpGroup !== route.group ||
        mutations.length !== plan.mutations.length || mutations.some((m,i) => plan.mutations[i] !== m) ||
        deckSeed.finalBoss !== plan.finalBoss || deckSeed.bossFloor !== (route.boss === 'colossus' ? plan.floor : undefined) ||
        (plan.finalBoss ? playerHp !== playerMaxHp(era) || JSON.stringify(stage) !== JSON.stringify(finalStage(plan.finalBoss))
          : stage.enemies.some(e => (e.archetype === 'colossus') !== !!deckSeed.bossFloor) ||
            (deckSeed.bossFloor && stage.enemies.length !== 1))) {
      throw Error('6층 작전의 교전·지대·부위가 일치하지 않습니다.');
    }
  } else if (deckSeed?.finalBoss) throw Error('보스 판본 오류');
  else if (deckSeed?.rules === ELEVEN) {
    const floor = Math.ceil(deckSeed.depth / FOUR_SIZE);
    const gate = deckSeed.depth % FOUR_SIZE === 0;
    if (!deckSeed.copies || playerHp === undefined || !matchesFloor(deckSeed.seed, deckSeed.depth, mutations) ||
        stage.id !== deckSeed.stageId || !stage.enemies.length || stage.enemies.some(e => !e.grid || e.floor !== floor) ||
        deckSeed.bossFloor !== (gate ? floor : undefined) || (gate && stage.enemies.length !== 1) ||
        stage.enemies.some(e => (e.archetype === 'colossus') !== gate)) {
      throw new Error('층별 전장 또는 돌연변이가 일치하지 않습니다.');
    }
  } else if (deckSeed?.copies && mutations.length) throw new Error('이전 4교전 작전에는 변이를 적용할 수 없습니다.');
  const enemies = initialEnemies(stage.enemies, playerHp !== undefined, mutations, era, deckSeed?.hpGroup);
  if (enemies.some(e => isNewEnemy(e.archetype))) {
    for (const e of enemies) {
      e.grid ??= alternateGrid(e.position, e.archetype);
      if (deckSeed?.legacyEmptyWingbeat && e.archetype === 'cocoon') e.legacyEmptyWingbeat = true;
    }
  }
  for (const e of enemies) if (e.grid && e.archetype === 'broodmother') e.summonStage = stage.id;
  const state: LabEncounter = {
    arena: { ...stage.arena }, enemies, playerHp, mutations, divisionQueue: [],
    targetId: enemies.find(e => e.id === startingTargetId)?.id ?? enemies[0]?.id ?? '',
    weaponHeat: stage.initialHeat ?? 0, ...(isV17OrLater(era) && { weaponCharge: 0 }), ...(isV19OrLater(era) && { weaponChargeRate: 0 }), hasFired: false, turns: 0, phase: 'planning',
    ownedAmmo: { ...ownedAmmo }, remainingAmmo: restoreStock(ownedAmmo, era),
    stats: { cartridges: 0, hits: 0, damageTaken: 0, usedAmmo: {}, hpRemoved: 0, absorbed: 0, overkill: 0, kills: 0, summons: 0,
      damage: { direct: 0, echo: 0, wound: 0, impact: 0, explosion: 0, burst: 0, ...(isV17OrLater(era) && { shock: 0 }) }, activations: {} },
  };
  if (deckSeed?.rules === D) {
    state.stats.attacks = state.stats.impacts = 0;
    for (const e of enemies) if (e.archetype === 'listener') e.hearing = hearingPair(1, loadout);
  }
  if (deckSeed?.legacyShockCharge) state.legacyShockCharge = true;
  if (deckSeed?.legacyFixedWounds) state.legacyFixedWounds = true;
  if (deckSeed?.copies) {
    if (deckSeed.rules) {
      state.rules = deckSeed.rules;
      for (const e of enemies) e.rules = state.rules;
    }
    state.zone = deckSeed.zone;
    state.perks = deckSeed.perks;
    state.bossFloor = deckSeed.bossFloor;
    for (const e of enemies) e.zone = state.zone;
    const log: Activation[] = [];
    state.weaponHeat = new AttachmentEffects(loadout, era).adjust('openingHeat', state.weaponHeat, log);
    recordActivations(state.stats, log);
  }
  if (deckSeed) {
    state.deck = startDeck(state.ownedAmmo, deckSeed, { openingMagazine: loadout.magazine === 'openingExtendedMagazine' }, era);
    state.weaponHeat += state.deck.openingHeat ?? 0;
    state.remainingAmmo = countRounds(state.deck.hand);
  }
  if (deckSeed?.finalBoss) {
    state.boss = startBoss(deckSeed.finalBoss, getMagazineCapacity(loadout, undefined, 'p220', era, 0));
    for (const e of enemies) e.part = e.id as Part;
  }
  if (deckSeed?.tileBlast) state.tileBlast = true;
  for (const e of enemies) if (e.cocoon) {
    e.cocoon.key = state.deck?.key ?? JSON.stringify(['lab', stage.seed, stage.id]);
  }
  applyPlanningEffects(state, loadout, era);
  return state;
}

export function quickExchange(start: LabEncounter, id: number, reserved: readonly number[] = []) {
  if (start.rules === D && overheated(start)) return start;
  if (start.phase !== 'planning' || !start.deck || !start.perks?.includes('quick') || reserved.includes(id)) return start;
  const deck = structuredClone(start.deck);
  const heat = exchangeCard(deck, id);
  if (heat === undefined) return start;
  return { ...start, deck, remainingAmmo: countRounds(deck.hand), weaponHeat: start.weaponHeat + heat };
}

export function selectStartingTarget(state: LabEncounter, id: string): LabEncounter {
  if (state.phase !== 'planning' || !state.enemies.some(e => e.id === id && e.hp > 0)) return state;
  return { ...state, targetId: id };
}

/** 수동으로 고른 유효한 표적을 유지한다. 자동 전환 후보는 항상 생존 감염체뿐이다. */
function retarget(state: LabEncounter) {
  const previous = state.enemies.find(e => e.id === state.targetId);
  if (previous && previous.hp > 0) return;
  const living = state.enemies.filter(e => e.hp > 0);
  state.targetId = (living.find(e => e.order > (previous?.order ?? -Infinity)) ?? living[0])?.id ?? '';
}

type Magazine = ReturnType<typeof magazineResolution>;

function damagePlayer(state: LabEncounter, cause: DeathCause, amount: number) {
  if (state.playerHp === undefined) return 0;
  const lost = Math.min(state.playerHp, amount);
  state.playerHp -= lost;
  state.stats.damageTaken += lost;
  if (lost && state.playerHp === 0) {
    state.deathCause = cause;
    if (cause === 'slam' && amount === 1) state.collapse = true;
  }
  return lost;
}

function fireCartridge(state: LabEncounter, magazine: Magazine, index: number, era: BalanceEra) {
  const target = state.enemies.find(e => e.id === state.targetId)!;
  const origin = state.enemies.indexOf(target);
  const revised = isV12OrLater(era);
  const radius = revised ? EXPLOSION_BALANCE.radiusMeters : state.arena.neighborRadius;
  const neighbors = state.boss ? tileBlastIndices(state.enemies, origin).filter(i => i !== origin).map(i => state.enemies[i]!) : arenaNeighbors(state.enemies.filter(e => e.hp > 0), target, radius);
  const affected = state.tileBlast ? tileBlastIndices(state.enemies, origin)
    : magazine.usesMeterRadius ? state.enemies.flatMap((enemy, lane) => enemy === target || neighbors.includes(enemy) ? [lane] : [])
    : undefined;
  const secondary = nearestLiving(neighbors, target);
  const result = magazine.fire(state.enemies, origin, index, state, affected, secondary && state.enemies.indexOf(secondary),
    state.mutations.includes('symbiosis') ? nearestLiving : undefined,
    enemy => state.boss ? threatensPart(state, enemy) : !enemy.awaitingPlanning && !(isV14OrLater(era) && entersSecondPhase(enemy))
      && !!enemyThreat(enemy, nextAction(enemy, state.enemies), magazine.movementPercent));
  state.enemies = result.formation;
  const events = settleDeaths(state, living => magazine.flash(living, result.shot.activations),
    () => damagePlayer(state, 'rupture', BURST_SAC.damage));
  if (result.inheritance) {
    const eligible = revised ? state.enemies.filter(e => neighbors.some(neighbor => neighbor.id === e.id))
      : era === 'v11' ? state.enemies : arenaNeighbors(state.enemies, target, radius);
    const recipient = nearestLiving(eligible, target);
    if (recipient) magazine.inherit(result.shot, state.enemies.indexOf(recipient), recipient, result.inheritance);
  }
  return { ...result, events };
}

function recordDamage(stats: LabStats, hit: DamageInstance) {
  if (hit.source !== 'shock') stats.hits++;
  if (hit.shockDamage) stats.damage.shock = addAmount(stats.damage.shock ?? 0, hit.shockDamage);
  const removed = hit.removed + (hit.shared?.removed ?? 0);
  const absorbed = hit.absorbed + (hit.shared?.absorbed ?? 0);
  stats.hpRemoved += removed;
  stats.absorbed += absorbed;
  const excess = typeof hit.damage === 'number' ? hit.damage - removed - absorbed
    : exactAmount(BigInt(hit.damage) - BigInt(removed) - BigInt(absorbed));
  stats.overkill = addAmount(stats.overkill, excess);
  stats.damage.wound += hit.woundDamage;
  stats.damage.impact += hit.impactBonus;
  const channel = hit.source === 'echo' || hit.source === 'explosion' || hit.source === 'burst' ? hit.source : 'direct';
  stats.damage[channel] += hit.modifiedDamage;
}

function recordActivations(stats: LabStats, activations: readonly Activation[]) {
  for (const { id } of activations) stats.activations[id] = (stats.activations[id] ?? 0) + 1;
}

function recordEvents(stats: LabStats, events: readonly LabEvent[]) {
  for (const event of events) {
    if (event.type === 'death') stats.kills++;
    if (event.type === 'spawn') stats.summons++;
    if (event.type === 'burst') for (const { hit } of event.hits) recordDamage(stats, hit);
  }
}

export function canChooseForm(state: LabEncounter, choice: unknown): choice is FormChoice {
  return state.phase === 'planning' && validFormChoice(choice) && state.enemies.some(e =>
    e.id === choice.enemyId && !!e.cocoon && e.hp > 0 && !e.revivalPending && !e.awaitingPlanning);
}

export function allowsPass(state: LabEncounter) {
  return !state.boss && state.phase === 'planning' && !overheated(state) && state.enemies.some(e => isNewEnemy(e.archetype) || !!e.hearing);
}

export function extraDraws(state: LabEncounter, count: number, capacity: number) {
  return state.perks?.includes('reload') && count > 0 && count < capacity ? 2 : 0;
}

/** 원본과 각 프레임은 독립적이다. 검색 중 다음 단계 전에 소비하는 임시 프레임만 복사를 생략한다. */
export function* resolveLabVolley(start: LabEncounter, slots: readonly Round[], loadout: LoadoutSnapshot = {},
  era: BalanceEra = start.enemies[0]?.era ?? 'current', replayRules?: ReplayRules & { copyIds?: readonly number[]; cells?: readonly number[]; forceCool?: boolean; formChoice?: FormChoice; forecast?: boolean },
  transient = false): Generator<LabFrame, void> {
  if (start.phase !== 'planning') return;
  const capacity = getMagazineCapacity(loadout, undefined, 'p220', era, start.turns);
  const cells = replayRules?.cells;
  if (start.boss && capacity !== start.boss.capacity) return;
  const hearing = start.enemies[0]?.hearing;
  if (hearing && capacity !== (hearing.turn % 2 ? hearing.odd : hearing.even)) return;
  if (cells !== undefined && ((!start.boss && start.rules !== D) || !Array.isArray(cells) || cells.length !== slots.length ||
    Array.from(cells).some((cell, i) => !Number.isSafeInteger(cell) || cell < 0 || cell >= capacity || (i && cell <= cells[i - 1]!)))) return;
  const forceCool = replayRules?.forceCool === true;
  if (slots.length > capacity || forceCool !== overheated(start) ||
      (forceCool && (slots.length || replayRules?.dischargeIndex !== undefined))) return;
  if (replayRules && Object.hasOwn(replayRules, 'formChoice') && !canChooseForm(start, replayRules.formChoice)) return;
  const locked = forceCool || (!slots.length && allowsPass(start)) ? [] : lockMagazine(slots, slots.length, era);
  const available = start.deck ? countRounds(start.deck.hand) : start.remainingAmmo;
  if (!locked || !canReserve(available, locked, era) || !start.enemies.some(e => e.hp > 0)) return;
  const copyIds = start.deck && (replayRules?.copyIds ?? firstCopies(start.deck, locked));
  if (start.deck && !matchesHand(start.deck, locked, copyIds)) return;
  const keep = new Set<number>();
  const fired = new Set<number>();
  const mods = start.deck?.physical ? copyIds!.map(id => start.deck!.hand.find(c => c.id === id)?.mod) : undefined;
  const bonus = extraDraws(start, locked.length, capacity);
  let confirmed = false;
  function confirmKill(index: number, events: LabEvent[]) {
    if (!confirmed && copyIds && start.perks?.includes('confirm') && events.some(e => e.type === 'death')) {
      keep.add(copyIds[index]!);
      confirmed = true;
    }
  }
  const state = structuredClone(start);
  if (replayRules?.formChoice) {
    const { enemyId, form } = replayRules.formChoice;
    const cocoon = state.enemies.find(e => e.id === enemyId)!.cocoon!;
    if (form === null) delete cocoon.forced;
    else cocoon.forced = form;
  }
  let attacks = 0;
  state.phase = 'firing';
  retarget(state);
  const magazine = magazineResolution(locked, loadout, start.bank, era, {
    legacyFixedWounds: start.legacyFixedWounds, legacyShockCharge: start.legacyShockCharge, ...replayRules, mods, zone: start.zone,
  }, start.weaponCharge, !!state.deck);
  if (!magazine.validSelection) return;
  const echoes: { shotIndex: number; targetId: string; power: number; heat: number }[] = [];

  const frame = (step: LabStep, events: LabEvent[] = []): LabFrame => ({ ...step, state: transient ? state : structuredClone(state), events });
  function finish(outcome: 'victory' | 'defeat') {
    retarget(state);
    state.phase = outcome;
    if (state.boss) delete state.boss.pending;
    if (outcome === 'victory' && state.bossFloor) {
      state.enemies = state.enemies.filter(e => !e.hp && (!state.rules || e.archetype === 'colossus'));
      state.divisionQueue = [];
      state.targetId = '';
    }
    delete state.bank;
    delete state.effects;
    if (state.deck && state.deck.hand.length) {
      // 교전이 끝나면 다음 손이 없다. 마지막 손 전체를 원래 순서로 정리한다.
      state.deck = structuredClone(start.deck!);
      discardHand(state.deck);
      state.remainingAmmo = countRounds(state.deck.hand);
    }
    if (!state.deck) {
      state.finalStock = { ...state.remainingAmmo };
      state.remainingAmmo = restoreStock(state.ownedAmmo, era);
    }
    state.weaponHeat = 0;
    if (isV17OrLater(era)) state.weaponCharge = 0;
    if (isV19OrLater(era)) state.weaponChargeRate = 0;
    return frame({ kind: outcome });
  }
  for (const [index, round] of locked.entries()) {
    if (state.playerHp === 0 || state.boss?.finish || bossDead(state) || overheated(state) || !state.enemies.some(e => e.hp > 0)) break;
    if (copyIds) fired.add(copyIds[index]!);
    state.stats.cartridges++;
    state.stats.usedAmmo[round] = (state.stats.usedAmmo[round] ?? 0) + 1;
    const record = state.boss && { cell: cells?.[index] ?? index, round, copyId: copyIds![index]!, target: state.targetId as Part, removed: 0 };
    if (isSupport(round)) {
      if (record) state.boss!.records.push(record);
      const support = magazine.activate(round, index, state);
      recordActivations(state.stats, support.activations);
      state.hasFired = true;
      state.weaponHeat = support.heatAfter;
      if (!state.deck) state.remainingAmmo = spendRound(state.remainingAmmo, round);
      state.effects = [...magazine.support.pending.values()];
      yield frame({ kind: 'support', support });
      continue;
    }
    attacks++;
    const listener = state.enemies[0]?.hearing;
    if (listener) listener.shots++;
    const targetId = state.targetId;
    const before = state.boss && state.enemies.map(e => e.hp);
    const { shot, echoPower, events } = fireCartridge(state, magazine, index, era);
    if (state.rules === D) {
      state.stats.attacks!++;
      state.stats.impacts! += shot.hits.length;
    }
    if (record) afterCartridge(state, before!, { ...record, removed: shot.removed }, events, loadout, shot.activations);
    confirmKill(index, events);
    if (copyIds && shot.preserved) {
      shot.retainedCopyId = copyIds[index]!;
      keep.add(shot.retainedCopyId);
    }
    if (!state.deck && !shot.preserved) state.remainingAmmo = spendRound(state.remainingAmmo, round);
    state.effects = [...magazine.support.pending.values()];
    state.bank = magazine.support.bank;
    for (const hit of shot.hits) recordDamage(state.stats, hit);
    if (shot.shockAllocation) recordDamage(state.stats, shot.shockAllocation);
    for (const { hit } of shot.explosion?.hits ?? []) recordDamage(state.stats, hit);
    recordActivations(state.stats, shot.activations);
    state.weaponHeat = shot.heatAfter;
    if (isV17OrLater(era)) state.weaponCharge = shot.chargeAfter;
    if (shot.chargeRateAfter !== undefined) state.weaponChargeRate = shot.chargeRateAfter;
    state.hasFired = true;
    if (echoPower) echoes.push({ shotIndex: index, targetId, power: echoPower, heat: shot.heatBefore });
    recordEvents(state.stats, events);
    retarget(state);
    yield frame({ kind: 'shot', shot, targetId }, events);
  }

  for (const pending of echoes) {
    if (state.playerHp === 0 || state.boss?.finish || bossDead(state)) break;
    const target = state.enemies.find(e => e.id === pending.targetId && e.hp > 0);
    if (!target) continue;
    const result = magazine.echo(target, pending.power, pending.heat);
    if (!result) continue;
    const before = state.boss && state.enemies.map(e => e.hp);
    Object.assign(target, result.state);
    const echo = { shotIndex: pending.shotIndex, hit: result.hit, activations: result.activations };
    recordDamage(state.stats, result.hit);
    const events = settleDeaths(state, living => magazine.flash(living, result.activations),
      () => damagePlayer(state, 'rupture', BURST_SAC.damage));
    if (state.boss) afterCartridge(state, before!, state.boss.records[pending.shotIndex]!, events, loadout, result.activations, true);
    confirmKill(pending.shotIndex, events);
    recordActivations(state.stats, result.activations);
    recordEvents(state.stats, events);
    retarget(state);
    yield frame({ kind: 'echo', echo, targetId: pending.targetId }, events);
  }

  if (state.boss) {
    const hit = afterVolley(state, locked.length);
    if (hit) {
      retarget(state);
      yield frame({ kind: 'fixed', hit });
    }
  }
  const { cooling: ordinaryCooling, activations } = forceCool
    ? { cooling: state.weaponHeat - 50, activations: [] } : magazine.cool(state.weaponHeat);
  const cooling = mutationCooling(ordinaryCooling, state.weaponHeat, state.mutations);
  state.bank = magazine.support.prepared;
  delete state.effects;
  if (state.deck) {
    retainUnused(state.deck, fired, keep, !!state.perks?.includes('reserve'), state.turns);
    discardHand(state.deck, keep);
    state.remainingAmmo = countRounds(state.deck.hand);
  }
  state.turns++;
  state.weaponHeat = forceCool ? 50 : state.weaponHeat - cooling;
  state.enemies = state.enemies.map(magazine.endTurn);
  recordActivations(state.stats, activations);
  yield frame({ kind: 'turn', cooling, activations });

  if (state.playerHp === 0) {
    yield finish('defeat');
    return;
  }
  if (state.boss ? state.boss.finish : bossDead(state) || !hasOpposition(state)) {
    yield finish('victory');
    return;
  }
  if (state.boss) {
    state.phase = 'approach';
    const boss = state.boss;
    for (const { actor, strike, turn, power } of bossIntents(state)) {
      if (turn !== boss.turn) continue;
      if (boss.id === 'origin') boss.successes = 0;
      if (!power) continue;
      const damage = damagePlayer(state, strike, power);
      const lethal = !state.playerHp;
      yield frame({ kind: 'approach', action: 'ranged', actorId: actor, strike, intent: strikes[strike], damage, rawDamage: power, lethal });
      if (lethal) { yield finish('defeat'); return; }
    }
  }
  const eligible = state.boss ? [] : state.enemies.filter(e => e.hp > 0 && !e.awaitingPlanning && !e.revivalPending);
  state.phase = 'approach';
  // 반향과 사망 처리가 끝난 시점의 생존자만 반격한다. 이후 변태한 감응체는 포함되지 않는다.
  if (attacks >= capacity) for (const enemy of eligible) {
    if (enemy.archetype !== 'resonator') continue;
    const threat = enemyThreat(enemy, 'counter')!;
    const rawDamage = threat.damage!;
    const damage = damagePlayer(state, 'counter', rawDamage);
    const lethal = !state.playerHp;
    yield frame({ kind: 'approach', actorId: enemy.id, action: 'counter', intent: enemyIntent(enemy, 100, 'counter'), damage, rawDamage, lethal });
    if (lethal) { yield finish('defeat'); return; }
  }
  let scales = false;
  for (const enemy of eligible) {
    if (enemy.hp <= 0) continue;
    if (replayRules?.forecast && enemy.cocoon?.remaining === 1 && !enemy.cocoon.forced) return;
    const before = enemy.grid && { ...enemy, ...(enemy.cocoon && { cocoon: { ...enemy.cocoon } }) };
    const { action, events, threat } = act(state.arena, state.enemies, enemy, state.playerHp !== undefined, magazine.movementPercent, loadout);
    if (action === 'scales') scales = true;
    let damage = 0;
    let rawDamage = 0;
    let lethal = false;
    if (threat) {
      if (state.playerHp === undefined) {
        lethal = true; // 시험장의 기존 접촉·포격 즉사 조건
      } else {
        rawDamage = threat.kind === 'contact'
          ? replayRules?.legacyInstantContact ? state.playerHp : threat.damage ?? state.playerHp
          : threat.damage;
        damage = damagePlayer(state, threat.kind === 'contact' ? 'contact' : threat.cause, rawDamage);
        lethal = state.playerHp === 0;
      }
    }
    recordEvents(state.stats, events);
    const intent = action === 'transform' ? '변태 · ' + MONSTERS[enemy.archetype].name : before && enemy.grid ? enemyIntent(before, magazine.movementPercent, action) + ' → 거리 ' + enemy.grid.tile + '칸' : undefined;
    yield frame({ kind: 'approach', actorId: enemy.id, action, ...(intent && { intent }), damage, rawDamage, lethal }, events);
    if (lethal) {
      yield finish('defeat');
      return;
    }
  }
  if (state.zone === 'toxic' && state.turns % 5 === 0) {
    damagePlayer(state, 'poison', 1);
    if (!state.playerHp) {
      yield finish('defeat');
      return;
    }
  }
  state.enemies = state.enemies.map(tickVulnerability);
  if (state.bossFloor) state.enemies = state.enemies.filter(e => e.hp > 0 || e.revivalPending);
  const events: LabEvent[] = state.boss ? [] : beginPlanning(state);
  if (state.boss) {
    planBoss(state, getMagazineCapacity(loadout, undefined, 'p220', era, state.turns));
    const wave = state.boss.pending;
    if (wave) {
      delete state.boss.pending;
      const hit = applyFixed(state, wave);
      retarget(state);
      yield frame({ kind: 'fixed', hit });
      if (state.boss.finish) { yield finish('victory'); return; }
    }
  } else reinforce(state, events);
  recordEvents(state.stats, events);
  retarget(state);
  applyPlanningEffects(state, loadout, era, replayRules?.legacyVulnerability);
  state.phase = 'planning';
  magazine.beginNextTurn(state);
  if (state.deck) {
    state.weaponHeat += dealHand(state.deck, bonus, scales);
    state.remainingAmmo = countRounds(state.deck.hand);
  }
  yield frame({ kind: 'cleanup' }, events);
}

/** 화면 재생과 자동 측정이 같은 연출 대기 조건을 사용한다. */
export function frameDelayMs(frame: LabFrame): number {
  if ((frame.kind === 'shot' || frame.kind === 'echo') && frame.state.enemies.some(e => isDescentBoss(e.archetype) && !e.hp)) return 1200;
  if (frame.kind === 'fixed') return 480;
  if (frame.state.boss?.finish && (frame.kind === 'shot' || frame.kind === 'echo')) return 360;
  if (!frame.state.enemies.some(e => e.hp > 0)) {
    return hasOpposition(frame.state) && (frame.kind === 'shot' || frame.kind === 'echo') ? 650 : 0;
  }
  if (frame.kind === 'approach') {
    if (frame.lethal) return 0;
    const count = frame.state.enemies.length;
    return frame.state.bossFloor && count > 4 ? Math.max(80, Math.floor(2000 / count)) : 500;
  }
  return frame.kind === 'support' || frame.kind === 'shot' || frame.kind === 'echo' ? 300 : 0;
}
