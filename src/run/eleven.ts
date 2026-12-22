import { seededRandom } from '../exploration/ExplorationRun';
import type { MutationId } from '../prototype/mutations';
import { shuffle } from './random';

export const ELEVEN = 'eleven-v1';
export const FINAL_FLOOR = 11;
export const FOUR_SIZE = 4;
export const FINAL_DEPTH = FINAL_FLOOR * FOUR_SIZE;

// 순서와 난수 키는 저장·재생 규약이다. 전장이나 전투 난수는 소비하지 않는다.
const pool = [
  'overgrowth', 'carapace', 'regeneration', 'undying', 'hiveMind',
  'absorption', 'symbiosis', 'division', 'frenzy', 'acceleration',
] as const satisfies readonly MutationId[];

export function floorMutations(seed: string, depth: number): MutationId[] {
  if (!Number.isSafeInteger(depth) || depth < 1 || depth > FINAL_DEPTH) throw RangeError('교전 번호 오류');
  return shuffle(pool, seededRandom(seed + ':eleven-v1:mutations')).slice(0, Math.floor((depth - 1) / FOUR_SIZE));
}

export function matchesFloor(seed: string, depth: number, ids: readonly MutationId[]) {
  const expected = floorMutations(seed, depth);
  return ids.length === expected.length && expected.every((id, i) => ids[i] === id);
}
