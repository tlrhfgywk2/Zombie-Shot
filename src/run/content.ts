import { seededRandom } from '../exploration/ExplorationRun';
import { MISSIONS, MISSION_TUNING as M, type EncounterTag, type MissionDefinition, type MissionKind } from '../prototype/combatMission';
import type { StagePreset } from '../prototype/labPresets';
import { boss, cluster, crossfire, danger, introductions, late, middle, singles } from './encounters';
import { shuffle } from './random';

export const RUN_GENERATION = 'linear-missions-v1';
export const RUN_TUNING = {
  hp: 100, capacity: 12,
  startingAmmo: { reinforced: 2, split_round: 1, follow_up: 1 },
  normalCredits: 1, dangerCredits: 2, firstCredits: 2, clearHeal: 4,
  prices: { ammo: 2, attachment: 4 }, salePrice: 1, rerollBase: 1, rerollStep: 1,
} as const;

type Tier = 0 | 1 | 2;
type ScheduleSlot = { pool: readonly StagePreset[]; kind: 'normal' | 'danger' | 'boss'; tier: Tier; opportunity: boolean };
export const ENCOUNTER_SCHEDULE: readonly ScheduleSlot[] = [
  { pool: singles, kind: 'normal', tier: 0, opportunity: false },
  { pool: introductions, kind: 'normal', tier: 0, opportunity: true },
  { pool: middle, kind: 'normal', tier: 1, opportunity: true },
  { pool: [...middle, crossfire], kind: 'normal', tier: 1, opportunity: false },
  { pool: [...late, cluster], kind: 'normal', tier: 2, opportunity: true },
  { pool: danger, kind: 'danger', tier: 2, opportunity: true },
  { pool: [boss], kind: 'boss', tier: 2, opportunity: false },
];

export interface RunEncounter {
  id: string;
  kind: ScheduleSlot['kind'];
  stage: StagePreset;
  mission?: MissionDefinition;
}

function chooseMission(stage: StagePreset, id: string, tier: Tier, random: () => number, previous?: MissionKind): MissionDefinition | undefined {
  const tags: EncounterTag[] = ['combat'];
  if (stage.enemies.length >= 2 && stage.enemies.every(e => !e.ownerId && e.archetype !== 'broodmother')) tags.push('fixedGroup');
  const eligible = (Object.keys(MISSIONS) as MissionKind[]).filter(k => tags.includes(MISSIONS[k].tag));
  const pool = eligible.length > 1 ? eligible.filter(k => k !== previous) : eligible;
  let roll = random() * pool.reduce((total, k) => total + MISSIONS[k].weight, 0);
  const kind = pool.find(k => (roll -= MISSIONS[k].weight) < 0);
  if (!kind) return;
  const base = { id: id + '/' + kind, bonusCredits: M.bonusCredits };
  switch (kind) {
    case 'rescue': return { ...base, kind, web: M.web[tier], survivorHp: M.survivorHp };
    case 'cache': return { ...base, kind, threshold: M.cache[tier] };
    case 'device': return { ...base, kind, minHeat: M.heat.min, maxHeat: M.heat.max };
    case 'specimen': return { ...base, kind, markedId: shuffle(stage.enemies, random)[0]!.id };
  }
}

export function generateEncounters(seed: string): RunEncounter[] {
  const seen = new Set<string>();
  let previous: MissionKind | undefined;
  return ENCOUNTER_SCHEDULE.map(({ pool, kind, opportunity, tier }, i) => {
    const id = 'encounter-' + (i + 1);
    const candidates = shuffle(pool, seededRandom(seed + ':stage:' + id));
    const stage = candidates.find(s => !seen.has(s.id)) ?? candidates[0]!;
    seen.add(stage.id);
    const mission = opportunity ? chooseMission(stage, id, tier, seededRandom(seed + ':mission:' + id), previous) : undefined;
    if (mission) previous = mission.kind;
    return { id, kind, stage, ...(mission && { mission }) };
  });
}

export const clearCredits = (encounter: RunEncounter, depth: number) =>
  depth === 1 ? RUN_TUNING.firstCredits : encounter.kind === 'danger' ? RUN_TUNING.dangerCredits : RUN_TUNING.normalCredits;
