import { seededRandom } from '../exploration/ExplorationRun';
import { compatibleMutations, mutationIds, type MutationId } from '../prototype/mutations';
import type { StagePreset } from '../prototype/labPresets';
import { boss, cluster, crossfire, danger, introductions, late, middle, singles } from './encounters';
import { shuffle } from './random';

export const RUN_VERSION = 13;
export const RUN_GENERATION = 'linear-ammo-v5';
export const RUN_TUNING = {
  hp: 100, capacity: 12,
  startingAmmo: { reinforced: 2 },
  rewardStrength: { normal: 1, danger: 3 },
  victoryCredits: { normal: 2, danger: 3, boss: 4 },
  duplicationsPerShop: 1, firstReroll: 0,
  prices: { ammo: 2, duplication: 3, catalyst: 3, attachment: { common: 3, advanced: 4, rare: 5 } }, salePrice: 1, rerollBase: 1, rerollStep: 1,
} as const;

type ScheduleSlot = { pool: readonly StagePreset[]; kind: 'normal' | 'danger' | 'boss' };
export type ScheduleGeneration = 'linear-7' | 'linear-12';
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

export function generateEncounters(seed: string, generation: ScheduleGeneration = 'linear-12'): RunEncounter[] {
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
