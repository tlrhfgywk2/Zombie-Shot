import type { Archetype, Position } from '../prototype/labArena';
import { spendCredit, TILE_COST, type GridPosition } from '../prototype/combatGrid';
import type { LabEnemy } from '../prototype/labMonsters';
import { RUN_SUMMON_LIMIT } from '../prototype/runEnemyTuning';

type Start = readonly [tile: number, points: number];
const position = ([tile, points]: Start): GridPosition => ({ tile, credit: points * 100 });

// 2026-12-22 개정 4절. 전장 원본의 표적 순서이며 후퇴·파열낭 보정을 포함한 최종값이다.
const initial: Record<string, readonly Start[]> = {
  'service-door': [[7, 0]],
  springwell: [[8, 0]],
  tank: [[7, 40], [8, 90]],
  platform: [[10, 0]],
  ramp: [[8, 0]],
  wires: [[7, 0], [9, 90]],
  drums: [[7, 50], [8, 50], [8, 50]],
  canal: [[8, 50], [11, 50]],
  nursery: [[10, 90]],
  axle: [[7, 50], [8, 0]],
  'relay-crossfire': [[5, 50], [10, 50], [10, 50]],
  vault: [[6, 10], [8, 70], [7, 0]],
  silo: [[11, 50], [8, 50], [7, 0]],
  brood: [[8, 70], [8, 50]],
  junction: [[7, 50], [10, 90]],
  'valve-cluster': [[8, 70], [9, 0], [9, 50], [10, 0]],
  nest: [[9, 0], [9, 50]],
  furnace: [[6, 50], [7, 0], [7, 50], [8, 0]],
  bunker: [[9, 60], [9, 50], [8, 50]],
  'extraction-gate': [[10, 0]],
};

export function initialGrid(stageId: string, order: number, floor: number): GridPosition {
  if (stageId === 'bunker' && order === 3 && floor === 1) return position([10, 30]);
  const row = initial[stageId]?.[order - 1];
  if (!row) throw Error('시작 거리 누락 · ' + stageId + '/' + order);
  return position(row);
}

// 6.1절. 첫 소환, 첫 새끼 생존 중 두 번째 소환, 첫 새끼 사망 후 두 번째 소환.
const summons: Record<string, readonly [Start, Start, Start]> = {
  nursery: [[10, 50], [11, 90], [9, 0]],
  brood: [[8, 0], [9, 50], [8, 50]],
  nest: [[10, 80], [10, 20], [9, 30]],
};

export function summonGrid(mother: LabEnemy, enemies: readonly LabEnemy[]) {
  const rows = mother.summonStage && summons[mother.summonStage];
  const first = mother.summonsRemaining === RUN_SUMMON_LIMIT;
  const scheduled = mother.summonTiles?.[first ? 0 : 1];
  if (!rows || !mother.grid || scheduled === undefined) throw Error('소환 거리 누락 · ' + mother.id);
  const alive = enemies.some(e => e.ownerId === mother.id && e.hp > 0);
  const start = position(rows[first ? 0 : alive ? 1 : 2]);
  // 정해진 소환 턴 이후 어미가 실제로 넘은 선만큼 당긴다. 초기점은 바꾸지 않는다.
  start.tile = Math.max(0, start.tile - (scheduled - mother.grid.tile));
  return start;
}

export function reinforcementGrid(slot: number, archetype: Archetype): GridPosition {
  if (archetype === 'burstSac') return position(slot === 0 ? [10, 20] : [11, 70]);
  return position(slot === 0 ? [11, 70] : [11, 20]);
}

// 6.3절. 기본 증원 자리가 막혀 대체 논리 좌표를 찾은 경우에만 한 번 환산한다.
export function alternateGrid({ x, z }: Position, archetype: Archetype): GridPosition {
  const distance = Math.hypot(x, z);
  const tile = Math.ceil(distance);
  const credit = Math.round((tile - distance) * TILE_COST + Number.EPSILON * tile * TILE_COST);
  return spendCredit(archetype, tile, credit + (archetype === 'burstSac' ? 5000 : 0));
}
