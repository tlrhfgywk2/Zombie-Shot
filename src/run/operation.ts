import { seededRandom } from '../exploration/ExplorationRun';
import { zoneIds } from '../prototype/tactics';
import type { FinalBoss } from '../prototype/finalParts';
import { ELEVEN, FINAL_DEPTH, FOUR_SIZE, floorMutations } from './eleven';

export const SIX = 'six-v1';
export const SIX_VERSION = 25;
export const SIX_SIZES = [4, 4, 4, 4, 3, 3] as const;
export const SIX_DEPTH = SIX_SIZES.reduce<number>((sum, size) => sum + size, 0);
export type Operation = typeof ELEVEN | typeof SIX;
export type EncounterKind = 'normal' | 'danger' | 'anomaly' | 'boss';

export function encounterGroup(kind: EncounterKind, slot: number): 1 | 2 | 3 | 4 {
  return kind === 'boss' ? 4 : kind !== 'normal' ? 3 : slot === 1 ? 1 : 2;
}

export const routeCredits = (kind: EncounterKind, finalBoss?: FinalBoss) =>
  finalBoss || kind === 'anomaly' ? 0 : kind === 'boss' ? 3 : 2;

const regular: EncounterKind[][] = [['normal'], ['normal', 'danger'], ['danger', 'anomaly'], ['boss']];
const descent: EncounterKind[][] = [['normal'], ['danger'], ['boss']];
const finale: FinalBoss[] = ['warden', 'origin', 'abyss'];

export function operationPosition(rules: Operation, depth: number) {
  const end = rules === SIX ? SIX_DEPTH : FINAL_DEPTH;
  if (!Number.isSafeInteger(depth) || depth < 1 || depth > end) throw RangeError('교전 번호 오류');
  let floor = 1;
  let slot = depth;
  const sizeAt = () => rules === SIX ? SIX_SIZES[floor - 1]! : FOUR_SIZE;
  while (slot > sizeAt()) {
    slot -= sizeAt();
    floor++;
  }
  const finalBoss = rules === SIX && floor === 6 ? finale[slot - 1] : undefined;
  const kinds: EncounterKind[] = finalBoss ? ['boss'] : (rules === SIX && floor === 5 ? descent : regular)[slot - 1]!;
  return { floor, slot, size: sizeAt(), kinds, finalBoss, terminal: depth === end,
    successor: depth === end ? undefined : depth + 1, mutations: finalBoss ? 0 : floor - 1 };
}

// 첫 네 층의 난수 키와 누적 순열은 기존 작전과 공유한다. 구역 추첨은 경로·상점과 독립이다.
export function operationAt(rules: Operation, depth: number, seed: string) {
  const position = operationPosition(rules, depth);
  const { floor, slot, finalBoss, kinds, terminal } = position;
  const mutations = position.mutations ? floorMutations(seed, (floor - 1) * FOUR_SIZE + 1) : [];
  const zoned = rules === SIX && floor === 5;
  const key = zoned ? seed + ':six-v1:zone:' + depth : seed + ':endless-v2:' + depth + ':zone';
  const routes = kinds.map((kind, i) => {
    const branch = kinds.length > 1 ? i === 0 ? 1 as const : 2 as const : undefined;
    const id = 'encounter-' + depth + (branch ? '-' + branch : '');
    const boss = kind === 'boss';
    return { id, branch, kind, group: encounterGroup(kind, slot),
      zone: zoned || kind === 'anomaly' ? zoneIds[Math.floor(seededRandom(key)() * zoneIds.length)] : undefined,
      boss: finalBoss ?? (boss ? 'colossus' : undefined),
      credits: routeCredits(kind, finalBoss),
      manual: kind === 'anomaly', round: kind === 'danger', recover: boss && finalBoss !== 'abyss',
      modify: boss && !finalBoss && !terminal, shop: !boss || zoned };
  });
  return { ...position, mutations, routes };
}
