import { DEFAULT_ARENA, type EnemySetup } from './labArena';
import type { StagePreset } from './labPresets';

export const PARTS = {
  claw: { name: '갈퀴다리', hp: 140, tile: 7, x: -2.6 },
  body: { name: '본체', hp: 900, tile: 8, x: 0 },
  hammer: { name: '망치다리', hp: 190, tile: 9, x: 2.6 },
  hearts: { name: '기원체', hp: 2000, tile: 8, x: 0 },
  sac: { name: '위액낭', hp: 400, tile: 6, x: -2.4 },
  tongue: { name: '갈고리혀', hp: 500, tile: 9, x: 2.4 },
  core: { name: '신경핵', hp: 1000, tile: 8, x: 0 },
} as const;
export type Part = keyof typeof PARTS;
export const BOSSES = {
  warden: { name: '문지기', parts: ['claw', 'body', 'hammer'] },
  origin: { name: '최종 목표 · 기원체', parts: ['hearts'] },
  abyss: { name: '심연', parts: ['sac', 'tongue'] },
} as const;
export type FinalBoss = keyof typeof BOSSES;

// 공용 피해 대상의 기본 골격만 사용한다. 이동·행동·모델은 전용 부위 식별자로 결정한다.
export function partSetup(id: Part, order: number): EnemySetup {
  const spec = PARTS[id];
  const tile = id === 'claw' ? 5 : spec.tile;
  return { id, order, archetype: 'remnant', hp: spec.hp, floor: 6,
    position: { x: spec.x, z: tile }, grid: { tile, credit: 0 } };
}

export function finalStage(boss: FinalBoss): StagePreset {
  const { name, parts } = BOSSES[boss];
  return { version: 1, id: boss, name, purpose: '보스 교전', seed: 1, arena: { ...DEFAULT_ARENA },
    enemies: parts.map((id, i) => partSetup(id, i + 1)) };
}
