import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { AttachmentId, LoadoutSnapshot } from '../data/attachmentDefinitions';
import { arenaNeighbors, planarDistance, MAX_LIVING, type Arena } from './labArena';
import type { StagePreset } from './labPresets';
import { act, initialEnemies, settleDeaths, type DeathCause, type EnemyAction, type LabEnemy, type LabEvent } from './labMonsters';
import { canReserve, restoreStock, spendRound, type AmmoStock } from './labStock';
import type { SupportActivation } from './supportEffects';
import { isSupport, endTargetTurn, lockMagazine, magazineResolution, tickVulnerability, type EchoHit, type Round, type Shot } from './rules';
import type { Activation } from './attachmentEffects';
import { activeNeutral, rescueVitals, resolveMission, startMission, type MissionDefinition, type MissionState } from './combatMission';
import type { CombatPhase, DamageInstance } from './shotImpact';

export { enemyIntent, enemyPrepared, enemyThreat } from './labMonsters';
export type { LabEnemy, LabEvent, EnemyAction } from './labMonsters';

export interface LabStats {
  cartridges: number;
  hits: number;
  damageTaken: number;
  usedAmmo: AmmoStock;
  hpRemoved: number;
  overkill: number;
  kills: number;
  summons: number;
  collapses: number;
  /** Attempted damage, including overkill. The six channels partition total attempted damage. */
  damage: Record<'direct' | 'echo' | 'wound' | 'impact' | 'explosion' | 'burst', number>;
  activations: Partial<Record<AttachmentId, number>>;
}

export interface LabEncounter {
  enemies: LabEnemy[];
  mission?: MissionState;
  playerHp?: number;
  deathCause?: DeathCause;
  targetId: string;
  arena: Arena;
  turns: number;
  weaponHeat: number;
  bank?: number;
  effects?: SupportActivation[];
  hasFired: boolean;
  phase: CombatPhase;
  ownedAmmo: AmmoStock;
  remainingAmmo: AmmoStock;
  finalStock?: AmmoStock;
  stats: LabStats;
}

type LabStep = { kind: 'support'; support: SupportActivation } | { kind: 'shot'; shot: Shot; targetId: string }
  | { kind: 'echo'; echo: EchoHit; targetId: string }
  | { kind: 'turn'; cooling: number; activations: Activation[] }
  | { kind: 'approach'; actorId: string; action: EnemyAction; damage: number; lethal: boolean }
  | { kind: 'victory' | 'defeat' | 'cleanup' };
export type LabFrame = LabStep & { state: LabEncounter; events: LabEvent[] };

export function startLabEncounter(stage: StagePreset, ownedAmmo: AmmoStock, startingTargetId?: string, playerHp?: number, mission?: MissionDefinition): LabEncounter {
  if (stage.enemies.length > MAX_LIVING) throw new RangeError('최대 네 마리까지 배치할 수 있습니다.');
  if (playerHp !== undefined && (!Number.isSafeInteger(playerHp) || playerHp <= 0)) throw new RangeError('진입 체력이 올바르지 않습니다.');
  const enemies = initialEnemies(stage.enemies, playerHp !== undefined);
  return {
    arena: { ...stage.arena }, enemies, playerHp, ...(mission && { mission: startMission(mission) }),
    targetId: enemies.find(e => e.id === startingTargetId)?.id ?? enemies[0]?.id ?? '',
    weaponHeat: stage.initialHeat ?? 0, hasFired: false, turns: 0, phase: 'planning',
    ownedAmmo: { ...ownedAmmo }, remainingAmmo: restoreStock(ownedAmmo),
    stats: { cartridges: 0, hits: 0, damageTaken: 0, usedAmmo: {}, hpRemoved: 0, overkill: 0, kills: 0, summons: 0, collapses: 0,
      damage: { direct: 0, echo: 0, wound: 0, impact: 0, explosion: 0, burst: 0 }, activations: {} },
  };
}

export function selectStartingTarget(state: LabEncounter, id: string): LabEncounter {
  if (state.phase !== 'planning' || (id !== activeNeutral(state.mission) && !state.enemies.some(e => e.id === id && e.hp > 0))) return state;
  return { ...state, targetId: id };
}

export function setMissionParticipation(state: LabEncounter, participate: boolean): LabEncounter {
  const mission = state.mission;
  if (state.phase !== 'planning' || state.hasFired || !mission ||
      mission.status !== (participate ? 'offered' : 'active')) return state;
  const next: LabEncounter = { ...state, mission: { ...mission, status: participate ? 'active' : 'offered' } };
  retarget(next);
  return next;
}

/** 수동으로 고른 유효한 표적을 유지한다. 자동 전환 후보는 항상 생존 감염체뿐이다. */
function retarget(state: LabEncounter) {
  if (state.targetId === activeNeutral(state.mission)) return;
  const previous = state.enemies.find(e => e.id === state.targetId);
  if (previous && previous.hp > 0) return;
  const living = state.enemies.filter(e => e.hp > 0);
  state.targetId = (living.find(e => e.order > (previous?.order ?? -Infinity)) ?? living[0])?.id ?? '';
}

function markedAlone(state: LabEncounter) {
  const mission = state.mission;
  if (mission?.status !== 'active' || mission.definition.kind !== 'specimen') return false;
  const markedId = mission.definition.markedId;
  return state.enemies.every(e => e.hp <= 0 || e.id === markedId);
}

/** 직접탄 하나와 그 사망 연쇄, 또는 개별 반향 하나가 모두 처리된 시점. */
function finishDamageBatch(state: LabEncounter, wasAlone: boolean, targetId: string, contactHeat?: number) {
  const mission = state.mission;
  if (mission?.status === 'active') {
    const def = mission.definition;
    if (def.kind === 'specimen') {
      if (state.enemies.some(e => e.id === def.markedId && e.hp === 0)) resolveMission(mission, wasAlone, state.enemies);
    } else if (targetId === def.id) {
      if (def.kind === 'device' && contactHeat !== undefined) {
        mission.contactHeat = contactHeat;
        resolveMission(mission, contactHeat >= def.minHeat && contactHeat <= def.maxHeat, state.enemies);
      } else if (mission.neutral!.hp === 0) {
        resolveMission(mission, def.kind === 'cache', state.enemies);
      }
    }
  }
  retarget(state);
}

type Magazine = ReturnType<typeof magazineResolution>;

function fireCartridge(state: LabEncounter, magazine: Magazine, index: number) {
  const mission = state.mission;
  if (mission?.neutral && state.targetId === activeNeutral(mission)) {
    // 중립 대상은 직접 타격과 자기 반향만 받는다. 감염체의 인접·폭발·상태 명단에 섞지 않는다.
    const result = magazine.fire([mission.neutral], 0, index, state, [], undefined, state.targetId);
    mission.neutral = result.formation[0]!;
    return { ...result, events: [] as LabEvent[] };
  }
  const target = state.enemies.find(e => e.id === state.targetId)!;
  const origin = state.enemies.indexOf(target);
  const neighbors = arenaNeighbors(state.enemies.filter(e => e.hp > 0), target, state.arena.neighborRadius);
  const affected = state.enemies.flatMap((enemy, lane) => enemy === target || neighbors.includes(enemy) ? [lane] : []);
  const nearest = (pool: LabEnemy[]) => [...pool].sort((a, b) => planarDistance(a.position, target.position) - planarDistance(b.position, target.position)
    || a.order - b.order || a.id.localeCompare(b.id))[0];
  const secondary = nearest(neighbors);
  const result = magazine.fire(state.enemies, origin, index, state, affected, secondary && state.enemies.indexOf(secondary));
  state.enemies = result.formation;
  const events = settleDeaths(state.enemies);
  if (result.inheritance) {
    const recipient = nearest(arenaNeighbors(state.enemies.filter(e => e.hp > 0), target, state.arena.neighborRadius));
    if (recipient) {
      result.shot.inheritance = { ...result.inheritance, lane: state.enemies.indexOf(recipient) };
      recipient.wound += result.inheritance.wound;
      recipient.explosionStack += result.inheritance.explosionStack;
    }
  }
  return { ...result, events };
}

function recordHit(stats: LabStats, hit: DamageInstance) {
  stats.hits++;
  stats.hpRemoved += hit.removed;
  stats.overkill += hit.damage - hit.removed;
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
    if (event.type === 'collapse') stats.collapses++;
    if (event.type === 'spawn') stats.summons++;
    if (event.type === 'burst') for (const { hit } of event.hits) recordHit(stats, hit);
  }
}

/** The generator owns a private working copy. Published frames never alias it or one another. */
export function* resolveLabVolley(start: LabEncounter, slots: readonly Round[], loadout: LoadoutSnapshot = {}): Generator<LabFrame, void> {
  if (start.phase !== 'planning') return;
  if (slots.length > getMagazineCapacity(loadout)) return;
  const locked = lockMagazine(slots, slots.length);
  if (!locked || !canReserve(start.remainingAmmo, locked) || !start.enemies.some(e => e.hp > 0)) return;
  const state = structuredClone(start);
  state.phase = 'firing';
  if (state.mission?.status === 'offered') state.mission.status = 'skipped';
  retarget(state);
  const cacheAttempt = state.mission?.definition.kind === 'cache' && state.targetId === activeNeutral(state.mission);
  const magazine = magazineResolution(locked, loadout, start.bank);
  const echoes: { shotIndex: number; targetId: string; power: number; heat: number }[] = [];

  const frame = (step: LabStep, events: LabEvent[] = []): LabFrame => ({ ...step, state: structuredClone(state), events });
  function finish(outcome: 'victory' | 'defeat') {
    if (state.mission?.status === 'active') resolveMission(state.mission, false, state.enemies);
    retarget(state);
    state.phase = outcome;
    delete state.bank;
    delete state.effects;
    state.finalStock = { ...state.remainingAmmo };
    state.remainingAmmo = restoreStock(state.ownedAmmo);
    state.weaponHeat = 0;
    return frame({ kind: outcome });
  }
  for (const [index, round] of locked.entries()) {
    if (!state.enemies.some(e => e.hp > 0)) break;
    state.stats.cartridges++;
    state.stats.usedAmmo[round] = (state.stats.usedAmmo[round] ?? 0) + 1;
    if (isSupport(round)) {
      const support = magazine.activate(round, index, state);
      recordActivations(state.stats, support.activations);
      state.hasFired = true;
      state.weaponHeat = support.heatAfter;
      state.remainingAmmo = spendRound(state.remainingAmmo, round);
      state.effects = [...magazine.support.pending.values()];
      yield frame({ kind: 'support', support });
      continue;
    }
    const targetId = state.targetId;
    const wasAlone = markedAlone(state);
    const { shot, echoPower, events } = fireCartridge(state, magazine, index);
    if (!shot.preserved) state.remainingAmmo = spendRound(state.remainingAmmo, round);
    state.effects = [...magazine.support.pending.values()];
    state.bank = magazine.support.bank;
    for (const hit of shot.hits) recordHit(state.stats, hit);
    for (const { hit } of shot.explosion?.hits ?? []) recordHit(state.stats, hit);
    recordActivations(state.stats, shot.activations);
    state.weaponHeat = shot.heatAfter;
    state.hasFired = true;
    if (echoPower) echoes.push({ shotIndex: index, targetId, power: echoPower, heat: shot.heatBefore });
    recordEvents(state.stats, events);
    finishDamageBatch(state, wasAlone, targetId, shot.hits.length ? shot.heatBefore : undefined);
    yield frame({ kind: 'shot', shot, targetId }, events);
  }

  for (const pending of echoes) {
    const wasAlone = markedAlone(state);
    const neutral = state.mission?.neutral && activeNeutral(state.mission) === pending.targetId ? state.mission.neutral : undefined;
    const enemy = state.enemies.find(e => e.id === pending.targetId && e.hp > 0);
    const target = neutral ?? enemy;
    if (!target) continue;
    const result = magazine.echo(target, pending.power, pending.heat);
    if (!result) continue;
    Object.assign(target, result.state);
    const echo = { shotIndex: pending.shotIndex, hit: result.hit, activations: result.activations };
    recordHit(state.stats, result.hit);
    recordActivations(state.stats, result.activations);
    const events = settleDeaths(state.enemies);
    recordEvents(state.stats, events);
    finishDamageBatch(state, wasAlone, pending.targetId);
    yield frame({ kind: 'echo', echo, targetId: pending.targetId }, events);
  }

  const mission = state.mission;
  if (mission?.status === 'active') {
    if (mission.definition.kind === 'rescue' && rescueVitals(mission).web === 0) resolveMission(mission, true, state.enemies);
    else if (cacheAttempt) resolveMission(mission, false, state.enemies);
    if (mission.neutral) mission.neutral = endTargetTurn(mission.neutral);
    retarget(state);
  }

  const { cooling, activations } = magazine.cool(state.weaponHeat);
  state.bank = magazine.support.prepared;
  delete state.effects;
  state.turns++;
  state.weaponHeat -= cooling;
  state.enemies = state.enemies.map(endTargetTurn);
  recordActivations(state.stats, activations);
  yield frame({ kind: 'turn', cooling, activations });

  const eligible = state.enemies.filter(e => e.hp > 0);
  if (!eligible.length) {
    yield finish('victory');
    return;
  }
  state.phase = 'approach';
  for (const enemy of eligible) {
    if (enemy.hp <= 0) continue;
    const { action, events, threat } = act(state.arena, state.enemies, enemy, state.playerHp !== undefined);
    let damage = 0;
    let lethal = false;
    if (threat) {
      if (state.playerHp === undefined) {
        lethal = true; // 시험장의 기존 접촉·포격 즉사 조건
      } else {
        damage = threat.kind === 'contact' ? state.playerHp : Math.min(state.playerHp, threat.damage);
        state.playerHp -= damage;
        state.stats.damageTaken += damage;
        lethal = state.playerHp === 0;
        if (lethal) state.deathCause = threat.kind === 'contact' ? 'contact' : threat.cause;
      }
    }
    recordEvents(state.stats, events);
    yield frame({ kind: 'approach', actorId: enemy.id, action, damage, lethal }, events);
    if (lethal) {
      yield finish('defeat');
      return;
    }
  }
  state.enemies = state.enemies.map(tickVulnerability);
  state.phase = 'planning';
  yield frame({ kind: 'cleanup' });
}

/** 화면 재생과 자동 측정이 같은 연출 대기 조건을 사용한다. */
export function frameDelayMs(frame: LabFrame): number {
  if (!frame.state.enemies.some(e => e.hp > 0)) return 0;
  if (frame.kind === 'approach') return frame.lethal ? 0 : 500;
  return frame.kind === 'support' || frame.kind === 'shot' || frame.kind === 'echo' ? 300 : 0;
}
