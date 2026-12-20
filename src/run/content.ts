import { validPlacement } from '../prototype/labArena';
import { floorHp } from '../prototype/floorHealth';
import { seededRandom } from '../exploration/ExplorationRun';
import { compatibleMutations, mutationIds, type MutationId } from '../prototype/mutations';
import type { StagePreset } from '../prototype/labPresets';
import { boss, cluster, crossfire, danger, introductions, late, middle, singles } from './encounters';
import { shuffle } from './random';
import { PLAYER_MAX_HP } from '../prototype/runEnemyTuning';

export type AmmoMode = 'deck' | 'legacy';
export const RUN_VERSION = 19;
export const isEndlessVersion = (version: unknown) => version === 14 || version === 15 || version === 16 || version === 17 || version === 18 || version === RUN_VERSION;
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
  kind: ScheduleSlot['kind'];
  stage: StagePreset;
  appliedMutationIds?: readonly MutationId[];
}

/** 진열 난수와 분리한다. 전체 조합이 유효한 다음 항목만 붙여 모든 길이의 접두사를 보장한다. */
export function mutationOrder(seed: string, encounter: RunEncounter) {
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
export const floorAt = (depth: number) => Math.floor((depth - 1) / FLOOR_SIZE) + 1;
export const positionAt = (depth: number) => (depth - 1) % FLOOR_SIZE + 1;
export const positionLabel = (depth: number) => floorAt(depth) + '-' + positionAt(depth);

function escortFormation(key: string, floor: number) {
  if (floor === 1) return boss;
  const candidates = shuffle([...midPool, ...latePool].flatMap(s => s.enemies)
    .filter(e => e.archetype !== 'broodmother'), seededRandom(key + ':escort'));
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
