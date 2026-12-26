import { dStage } from './expedition';
import { dLabel, dPosition, D, D_VERSION, D_DEPTH } from './dPlan';
import { SIX, SIX_DEPTH, SIX_VERSION, encounterGroup, operationAt, operationPosition } from './operation';
import { finalStage, type FinalBoss } from '../prototype/finalParts';
export { encounterGroup } from './operation';
import { initialGrid } from './gridSpawns';
import { zoneIds, type Zone } from '../prototype/tactics';
import { validPlacement } from '../prototype/labArena';
import { ELEVEN, FINAL_DEPTH, FOUR_SIZE, floorMutations } from './eleven';
export { FOUR_SIZE } from './eleven';
import { floorHp, operationHp } from '../prototype/floorHealth';
import { seededRandom } from '../exploration/ExplorationRun';
import { compatibleMutations, mutationIds, type MutationId } from '../prototype/mutations';
import type { StagePreset } from '../prototype/labPresets';
import { historicalStage, boss, escorts, cluster, crossfire, danger as currentDanger, introductions, late as currentLate, middle as currentMiddle, singles } from './encounters';
import { shuffle } from './random';
import { PLAYER_MAX_HP } from '../prototype/runEnemyTuning';

export type AmmoMode = 'deck' | 'legacy';
export const RUN_VERSION = D_VERSION;
export const PREVIOUS_DECK_VERSIONS = [SIX_VERSION, 24, 23, 22, 21, 20, 19] as const;
export const DECK_VERSIONS = [RUN_VERSION, ...PREVIOUS_DECK_VERSIONS] as const;
export const elevenVersion = (v: unknown): v is 21 | 22 | 23 | 24 => v === 21 || v === 22 || v === 23 || v === 24;
export const usesTileBlast = (version: number) => version >= 22;
// 경로·저장 판본과 전투 거리 규칙을 독립적으로 유지한다.
export type DistanceRule = 'meters' | 'grid-v1';
export const FOUR_GENERATION = 'endless-v2';
export const fourVersion = (v: unknown): v is 20 | 21 | 22 | 23 | 24 | 25 | typeof RUN_VERSION => v === SIX_VERSION || v === RUN_VERSION || v === 20 || elevenVersion(v);
export const isEndlessVersion = (version: unknown) => version === 14 || version === 15 || version === 16 || version === 17 || version === 18 || version === 19 || version === 20;
export const isFloorVersion = (version: unknown) => version === SIX_VERSION || version === RUN_VERSION || elevenVersion(version) || isEndlessVersion(version);
export const RUN_GENERATION = 'endless-v1';
export const LINEAR_GENERATION = 'linear-ammo-v5';
export const RUN_TUNING = {
  startingSetbackMeters: 2,
  hp: PLAYER_MAX_HP, capacity: 12, bossRecovery: 0.4, upgradesPerShop: 1,
  capacityGrowth: { purchased: 3, price: 2 },
  startingAmmo: { reinforced: 2 },
  deckStartingAmmo: { vulnerability: 1, reinforced: 2 },
  rewardStrength: { normal: 1, danger: 3 },
  victoryCredits: { normal: 2, danger: 3, boss: 4 },
  duplicationsPerShop: 1, firstReroll: 0,
  prices: { removeSpecial: 1, removeStandard: 2, upgrade: 3, ammo: 2, duplication: 3, catalyst: 3, attachment: { common: 3, advanced: 4, rare: 5 } }, salePrice: 1, rerollBase: 1, rerollStep: 1,
} as const;

type ScheduleSlot = { pool: readonly StagePreset[]; kind: 'normal' | 'danger' | 'boss' };
export type ScheduleGeneration = typeof RUN_GENERATION | 'linear-7' | 'linear-12';
const middle = currentMiddle.map(historicalStage);
const late = currentLate.map(historicalStage);
const danger = currentDanger.map(historicalStage);
const midPool = [...middle, crossfire];
const latePool = [...late, cluster];
const opening: readonly ScheduleSlot[] = [
  { pool: singles, kind: 'normal' },
  { pool: introductions, kind: 'normal' },
  { pool: middle, kind: 'normal' },
  { pool: midPool, kind: 'normal' },
  { pool: latePool, kind: 'normal' },
  { pool: danger, kind: 'danger' },
];
const finale: ScheduleSlot = { pool: [boss], kind: 'boss' };
const legacySchedule = [...opening, finale];
export const ENCOUNTER_SCHEDULE: readonly ScheduleSlot[] = [
  ...opening,
  { pool: midPool, kind: 'normal' },
  { pool: latePool, kind: 'normal' },
  { pool: latePool, kind: 'normal' },
  { pool: danger, kind: 'danger' },
  { pool: latePool, kind: 'normal' },
  finale,
];

export interface RunEncounter {
  id: string;
  kind: ScheduleSlot['kind'] | 'anomaly' | 'elite';
  branch?: 1 | 2;
  zone?: Zone;
  generation?: typeof FOUR_GENERATION | typeof ELEVEN | typeof SIX | typeof D;
  depth?: number;
  finalBoss?: FinalBoss;
  stage: StagePreset;
  appliedMutationIds?: readonly MutationId[];
}

/** 진열 난수와 분리한다. 전체 조합이 유효한 다음 항목만 붙여 모든 길이의 접두사를 보장한다. */
export function mutationOrder(seed: string, encounter: RunEncounter) {
  if (encounter.generation === D) return [];
  if (encounter.generation === SIX) return operationAt(SIX, encounter.depth!, seed).mutations;
  if (encounter.generation === ELEVEN) return floorMutations(seed, Number(encounter.id.split('-')[1]));
  if (encounter.generation === FOUR_GENERATION) return [];
  const priority = shuffle(mutationIds, seededRandom(seed + ':mutations:' + encounter.id + ':' + encounter.stage.id));
  const ids: MutationId[] = [];
  for (;;) {
    const next = priority.find(id => !ids.includes(id) && compatibleMutations(encounter.stage.enemies, [...ids, id]));
    if (!next) return ids;
    ids.push(next);
  }
}

const floorSlots: readonly ScheduleSlot[] = [
  { pool: midPool, kind: 'normal' }, { pool: midPool, kind: 'normal' }, { pool: latePool, kind: 'normal' },
  { pool: danger, kind: 'danger' }, { pool: midPool, kind: 'normal' }, { pool: danger, kind: 'danger' },
  { pool: latePool, kind: 'normal' }, finale,
];
export const FLOOR_SIZE = floorSlots.length;
export const floorSize = (version?: number, depth = 1) => version === D_VERSION ? dPosition(depth).size : version === SIX_VERSION ? operationPosition(SIX, depth).size : fourVersion(version) ? FOUR_SIZE : FLOOR_SIZE;
export const floorAt = (depth: number, version?: number) => version === D_VERSION ? dPosition(depth).floor : version === SIX_VERSION ? operationPosition(SIX, depth).floor : Math.floor((depth - 1) / floorSize(version)) + 1;
export const positionAt = (depth: number, version?: number) => version === D_VERSION ? dPosition(depth).slot : version === SIX_VERSION ? operationPosition(SIX, depth).slot : (depth - 1) % floorSize(version) + 1;
export const positionLabel = (depth: number, version?: number) => branchLabel(depth, version);
export const branchLabel = (depth: number, version?: number, branch?: number) => version === D_VERSION ? dLabel(depth) : fourVersion(version)
  ? floorAt(depth, version) + '층 · ' + positionAt(depth, version) + (branch ? '-' + branch : '번째 교전')
  : floorAt(depth, version) + '-' + positionAt(depth, version);

function escortFormation(key: string, floor: number) {
  if (floor === 1) return boss;
  const candidates = shuffle(escorts, seededRandom(key + ':escort'));
  const enemies = boss.enemies.map((e, i) => {
    if (!i) return e;
    const { archetype, hp, overrides } = candidates[i - 1]!;
    return { ...e, archetype, hp, ...(overrides && { overrides }) };
  });
  return enemies.every(e => validPlacement(boss.arena, enemies, e)) ? { ...boss, enemies } : boss;
}

export function chooseStage(pool: readonly StagePreset[], seen: Set<string>, key: string, fallback: readonly StagePreset[]) {
  const candidates = shuffle(pool, seededRandom(key));
  return candidates.find(s => !seen.has(s.id))
    ?? shuffle(fallback, seededRandom(key + ':fallback')).find(s => !seen.has(s.id))
    ?? candidates[0] ?? fallback[0]!;
}

/** 새로 생성하거나 구 저장에서 검증을 끝낸 층에 한 번만 적용한다. 대형과 적 간 간격은 유지한다. */
export function shiftStartingPositions(schedule: RunEncounter[], floor: number, fromDepth: number) {
  const firstDepth = (floor - 1) * FLOOR_SIZE + 1;
  for (const [i, encounter] of schedule.entries()) {
    if (firstDepth + i < fromDepth) continue;
    for (const enemy of encounter.stage.enemies) enemy.position.z += RUN_TUNING.startingSetbackMeters;
  }
}

// 복제된 층에서 미정산 조우만 변경한다. 공통 후퇴와 저장 이관 시점이 다르다.
export function tuneFirstFloor(schedule: RunEncounter[], floor: number, fromDepth: number) {
  if (floor !== 1) return;
  for (const [i, { stage }] of schedule.entries()) {
    if (i + 1 < fromDepth) continue;
    for (const enemy of stage.enemies) {
      if (stage.id === 'bunker' && enemy.archetype === 'pouncer') enemy.position.z += 2;
      if (i === 1 && stage.id === 'platform' && enemy.archetype === 'artillery') {
        enemy.overrides = { ...enemy.overrides, preparation: 2 };
      }
    }
  }
}

/** 선택 전에는 두 후보만 계산하고, 확정된 전장만 이후 방문 이력에 남긴다. */
export function routeOptions(seed: string, depth: number, visited: readonly RunEncounter[], distanceRule: DistanceRule = 'grid-v1',
  version = 20): RunEncounter[] {
  const eleven = elevenVersion(version);
  if (version === D_VERSION) {
    if (!Number.isSafeInteger(depth) || depth < 1 || depth > D_DEPTH || distanceRule !== 'grid-v1') return [];
    const plan = operationAt(D, depth, seed);
    return plan.routes.map(({ id, kind, branch, zone }) => ({
      id, kind, stage: dStage(seed, depth, branch), generation: D, depth, ...(branch && { branch }),
      ...(zone && { zone }), ...(plan.finalBoss && { finalBoss: plan.finalBoss }),
    }));
  }
  const six = version === SIX_VERSION;
  if ((eleven || six) && (!Number.isSafeInteger(depth) || depth < 1 || depth > (six ? SIX_DEPTH : FINAL_DEPTH) || distanceRule !== 'grid-v1')) return [];
  const plan = six || eleven ? operationAt(six ? SIX : ELEVEN, depth, seed) : undefined;
  const floor = plan?.floor ?? floorAt(depth, 20);
  const slot = plan?.slot ?? positionAt(depth, 20);
  if (plan?.finalBoss) return [{ id: plan.routes[0]!.id, kind: 'boss', stage: finalStage(plan.finalBoss),
    generation: SIX, depth, finalBoss: plan.finalBoss }];
  const seen = new Set(visited.map(e => e.stage.id));
  const kinds: RunEncounter['kind'][] = plan?.kinds ?? (slot === 1 ? ['normal'] : slot === 2 ? ['normal', 'danger']
    : slot === 3 ? ['danger', 'anomaly'] : ['boss']);
  const key = seed + ':' + FOUR_GENERATION + ':' + depth;
  return kinds.map((kind, i) => {
    const branch = i === 0 ? 1 : 2;
    const id = plan?.routes[i]!.id ?? 'encounter-' + depth + (kinds.length > 1 ? '-' + branch : '');
    const pool = kind === 'boss' ? [boss] : kind !== 'normal' ? currentDanger
      : floor > 1 ? [...currentMiddle, crossfire, ...currentLate, cluster] : slot === 1 ? singles : introductions;
    const template = chooseStage(pool, seen, key + ':route:' + branch, pool);
    const stage = structuredClone(version >= 23 ? template : historicalStage(template));
    seen.add(stage.id);
    if (kind === 'boss') stage.enemies = stage.enemies.slice(0, 1);
    stage.name = stage.name.replace(/^위험 구역 · /, '');
    const group = plan?.routes[i]!.group ?? encounterGroup(kind, slot);
    const scale = (hp: number) => plan ? operationHp(hp, floor, group) : floorHp(hp, floor);
    for (const e of stage.enemies) {
      e.floor = floor;
      e.id = id + '-' + e.id;
      if (e.ownerId) e.ownerId = id + '-' + e.ownerId;
      e.hp = scale(e.hp);
      if (e.initialHp !== undefined) e.initialHp = scale(e.initialHp);
      if (distanceRule === 'grid-v1') e.grid = initialGrid(stage.id, e.order, floor);
      // 별도 평면 좌표는 적 사이의 근접 판정·빈 소환 자리 검색에만 사용한다.
      e.position.z += RUN_TUNING.startingSetbackMeters;
      if (floor === 1 && stage.id === 'bunker' && e.archetype === 'pouncer') e.position.z += 2;
      if (floor === 1 && stage.id === 'platform' && e.archetype === 'artillery') e.overrides = { ...e.overrides, preparation: 2 };
    }
    const zone = plan ? plan.routes[i]!.zone : kind !== 'anomaly' ? undefined : zoneIds[Math.floor(seededRandom(key + ':zone')() * zoneIds.length)]!;
    return { id, kind, stage, generation: six ? SIX : eleven ? ELEVEN : FOUR_GENERATION, ...(six && { depth }), ...(kinds.length > 1 && { branch }),
      ...(zone && { zone }) };
  });
}

/** 전 층의 난수나 상점 이력을 순회하지 않는다. 현재 층 한 개만 저장한다. */
export function generateFloor(seed: string, floor: number, setbackFromDepth = 1, tuningFromDepth = setbackFromDepth): RunEncounter[] {
  if (!Number.isSafeInteger(floor) || floor < 1) throw new RangeError('층 번호를 확인하세요.');
  const seen = new Set<string>();
  const schedule = floorSlots.map((slot, i) => {
    const depth = (floor - 1) * FLOOR_SIZE + i + 1;
    const id = 'encounter-' + depth;
    const key = `${seed}:${RUN_GENERATION}:${floor}:${i + 1}`;
    const { pool, kind } = floor === 1 && i < 3 ? opening[i]! : slot;
    const template = kind === 'boss' ? escortFormation(key, floor)
      : chooseStage(pool, seen, key, kind === 'danger' ? danger : [...midPool, ...latePool]);
    seen.add(template.id);
    const stage = structuredClone(template);
    for (const e of stage.enemies) {
      e.floor = floor;
      e.id = id + '-' + e.id;
      if (e.ownerId) e.ownerId = id + '-' + e.ownerId;
      e.hp = floorHp(e.hp, floor);
      if (e.initialHp !== undefined) e.initialHp = floorHp(e.initialHp, floor);
    }
    return { id, kind, stage };
  });
  shiftStartingPositions(schedule, floor, setbackFromDepth);
  tuneFirstFloor(schedule, floor, tuningFromDepth);
  return schedule;
}

export function generateEncounters(seed: string, generation: ScheduleGeneration = RUN_GENERATION, setbackFromDepth = 1): RunEncounter[] {
  if (generation === RUN_GENERATION) return generateFloor(seed, 1, setbackFromDepth);
  const schedule = generation === 'linear-7' ? legacySchedule : ENCOUNTER_SCHEDULE;
  const seen = new Set<string>();
  return schedule.map(({ pool, kind }, i) => {
    const id = 'encounter-' + (i + 1);
    const candidates = shuffle(pool, seededRandom(seed + ':stage:' + id));
    let stage = candidates.find(s => !seen.has(s.id));
    if (!stage && kind === 'normal') {
      stage = shuffle([...midPool, ...latePool], seededRandom(seed + ':fallback:' + id)).find(s => !seen.has(s.id));
    }
    if (!stage) throw new Error(id + '에 배정할 미사용 전장이 없습니다.');
    seen.add(stage.id);
    return { id, kind, stage };
  });
}
