import type { Archetype, Position } from '../prototype/labArena';
import type { GridPosition } from '../prototype/combatGrid';
import type { LabEnemy } from '../prototype/labMonsters';
import { RUN_SUMMON_LIMIT } from '../prototype/runEnemyTuning';

type Start = readonly [tile: number, points: number];
const position = ([tile, points]: Start): GridPosition => ({ tile, credit: points * 100 });

// eaec73c의 교전 좌표와 판정에서 독립적으로 복원한 후보값. 순서는 전장 원본의 order다.
// 공통 후퇴·참호 후퇴·파열낭 비용 차이를 이미 포함한다.
const initial: Record<string, readonly Start[]> = {
  'service-door': [[7, 0]],
  springwell: [[8, 0]],
  tank: [[7, 43], [8, 93]],
  platform: [[10, 0]],
  ramp: [[8, 0]],
  wires: [[8, 93], [9, 94]],
  drums: [[7, 50], [8, 25], [8, 35]],
  canal: [[8, 72], [11, 74]],
  nursery: [[10, 99]],
  axle: [[7, 50], [8, 18]],
  'relay-crossfire': [[5, 90], [10, 32], [10, 78]],
  vault: [[6, 10], [8, 77], [8, 84]],
  silo: [[11, 56], [8, 43], [7, 0]],
  brood: [[8, 79], [8, 70]],
  junction: [[7, 49], [10, 92]],
  'valve-cluster': [[8, 70], [9, 7], [9, 70], [11, 90]],
  nest: [[10, 84], [9, 47]],
  furnace: [[6, 50], [7, 16], [7, 31], [8, 0]],
  bunker: [[9, 54], [9, 35], [8, 36]],
  'extraction-gate': [[10, 0]],
};

export function initialGrid(stageId: string, order: number, floor: number): GridPosition {
  if (stageId === 'bunker' && order === 3 && floor === 1) return position([10, 37]);
  const row = initial[stageId]?.[order - 1];
  if (!row) throw Error('시작 거리 누락 · ' + stageId + '/' + order);
  return position(row);
}

// 첫 소환, 첫 새끼 생존 중 두 번째 소환, 첫 새끼 사망 후 두 번째 소환
const summons: Record<string, readonly [Start, Start, Start]> = {
  nursery: [[10, 57], [11, 90], [9, 15]],
  brood: [[8, 18], [9, 54], [8, 74]],
  nest: [[10, 81], [10, 20], [9, 35]],
};

// 지정된 자리가 막혀 실제 논리 좌표가 달라진 신규 개체에만 한 번 적용한다.
export function alternateGrid({ x, z }: Position, archetype: Archetype): GridPosition {
  const distance = Math.max(0, Math.round(100 * Math.hypot(x, z)) - (archetype === 'burstSac' ? 50 : 0));
  const tile = Math.ceil(distance / 100);
  return position([tile, tile * 100 - distance]);
}

export function summonGrid(mother: LabEnemy, enemies: readonly LabEnemy[], spawn: Position) {
  const rows = mother.summonStage && summons[mother.summonStage];
  const first = mother.summonsRemaining === RUN_SUMMON_LIMIT;
  if (!rows || mother.aiStep !== (first ? 1 : 3)) return alternateGrid(spawn, 'remnant');
  const alive = enemies.some(e => e.ownerId === mother.id && e.hp > 0);
  return position(rows[first ? 0 : alive ? 1 : 2]);
}

export function reinforcementGrid(slot: number, archetype: Archetype): GridPosition {
  if (archetype === 'burstSac') return position(slot === 0 ? [10, 26] : [11, 73]);
  return position(slot === 0 ? [11, 76] : [11, 23]);
}
