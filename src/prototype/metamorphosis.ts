import { seededRandom } from '../exploration/ExplorationRun';

export const ADULTS = ['dustwing', 'resonator', 'bloodsucker', 'skydancer', 'galeWing', 'stinger'] as const;
export type Adult = typeof ADULTS[number];
export type FormChoice = { enemyId: string; form: Adult | null };
export type Flight = 'ground' | 'airborne' | 'landed';

export const FORM_TUNING = {
  bloomerHp: 202, bloomHits: 2, bloomPercent: 150,
  cocoonHp: 60, turns: 3, adultHp: 150, contact: 2,
  mobility: { bloomer: 80, cocoon: 0, dustwing: 100, resonator: 80, bloodsucker: 100, skydancer: 100, galeWing: 80, stinger: 50 },
  drawPenalty: 2, drawFloor: 4, counter: 1,
  drainRange: 4, drain: 1, heals: 2, healPercent: 10, interruptPercent: 10,
  dive: 200, flightPercent: { ground: 100, airborne: 50, landed: 150 },
  spikes: 2, spikeDamage: 1,
} as const;

export const isAdult = (value: unknown): value is Adult => ADULTS.some(form => form === value);
export const isNewEnemy = (value: string) => Object.hasOwn(FORM_TUNING.mobility, value);
export const drainThreshold = (maxHp: number) => Math.ceil(maxHp * FORM_TUNING.interruptPercent / 100);

// 실제 변태 행동에서만 호출한다. 턴·덱 순서·지정 변경은 추첨 키에 넣지 않는다.
export function randomAdult(key: string, id: string): Adult {
  const random = seededRandom(JSON.stringify(['metamorphosis-v1', key, id]));
  return ADULTS[Math.floor(random() * ADULTS.length)]!;
}

export function validFormChoice(value: unknown): value is FormChoice {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const choice = value as Partial<FormChoice>;
  return Object.keys(value).length === 2 && Object.hasOwn(value, 'enemyId') && Object.hasOwn(value, 'form')
    && typeof choice.enemyId === 'string' && (choice.form === null || isAdult(choice.form));
}
