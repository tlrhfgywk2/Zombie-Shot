import type { Archetype } from './labArena';

/** 런 적의 명중 1회 피해. 도약·돌진·접촉은 대상에 도달한 경우에만 명중한다. */
export const RUN_ENEMY_DAMAGE: Record<Archetype, number> = {
  remnant: 8, pouncer: 10, rambeast: 15, burstSac: 6, artillery: 12, broodmother: 10, colossus: 18,
};

export const RUN_SUMMON_LIMIT = 2;
export const BOSS_PHASE_TWO_HP_RATIO = 0.5;
