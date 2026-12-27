import { FORM_TUNING as F } from './metamorphosis';
import type { Archetype, EnemySetup } from './labArena';
import type { EnemyAction, LabEnemy } from './labMonsters';
import { MUTATION_TUNING as T } from './mutations';

export interface GridPosition {
  tile: number;
  /** 기동력 1점의 1/100 단위. 표시 거리와 별도로 적마다 보존한다. */
  credit: number;
}

// 사격 직전 배열 순서를 유지한다. 소환·분열로 생긴 개체는 다음 탄부터 조회한다.
export function tileBlastIndices(enemies: readonly Pick<LabEnemy, 'grid' | 'hp' | 'revivalPending'>[], origin: number) {
  const center = enemies[origin];
  if (!center?.grid || center.hp <= 0 || center.revivalPending) return [];
  const tile = center.grid.tile;
  return enemies.flatMap((enemy, index) =>
    enemy.hp > 0 && !enemy.revivalPending && enemy.grid && Math.abs(enemy.grid.tile - tile) <= 1 ? [index] : []);
}

export const TILE_COST = 10_000;
export const RUPTURE_TILES = 2;
const approach: Record<Archetype, number> = {
  ...F.mobility, bloomLord: 0, listener: 0, remnant: 100, pouncer: 0, rambeast: 80, burstSac: 70, broodmother: 60, colossus: 50, artillery: 0,
};
const advance = { dive: F.dive, leap: 300, charge: 330, heavyAdvance: 250 };

export function playerDistance(enemy: Pick<EnemySetup, 'grid' | 'position'>) {
  return enemy.grid?.tile ?? Math.hypot(enemy.position.x, enemy.position.z);
}

export function tileCost(archetype: Archetype, tile: number) {
  return archetype === 'burstSac' && tile <= RUPTURE_TILES ? 12_500 : TILE_COST;
}

// 변이 보너스끼리만 합산한다. 분수인 광란도 마지막 반올림까지 유리수로 유지한다.
export function earnedCredit(enemy: LabEnemy, action: EnemyAction, magazine: number) {
  const base = action === 'move' ? enemy.origin === 'division' ? 65 : approach[enemy.archetype]
    : action === 'dive' || action === 'charge' || action === 'leap' || action === 'heavyAdvance' ? advance[action] : 0;
  if (!base) return 0;
  const product = base * (action === 'heavyAdvance' ? 100 : magazine) * (enemy.zone === 'cold' ? 90 : 100);
  const factor = 100 + (enemy.mutations.includes('acceleration') ? T.acceleration : 0) + T.hive * enemy.hiveStacks;
  // 떨어져 있던 잔량은 손대지 않고, 모든 기동력 보정 뒤 새로 벌 몫만 절반으로 한다.
  const divisor = enemy.slow ? 20_000 : 10_000;
  if (!enemy.mutations.includes('frenzy')) return Math.round(product * factor / divisor);
  const hpSquared = BigInt(enemy.maxHp) ** 2n;
  const lostSquared = BigInt(enemy.maxHp - enemy.hp) ** 2n;
  const numerator = BigInt(product) * (BigInt(factor) * hpSquared + BigInt(T.frenzy) * lostSquared);
  const denominator = BigInt(divisor) * hpSquared;
  return Number((numerator + denominator / 2n) / denominator);
}

/** 준비·소환·포격은 비용도 수입도 없다. 이동 행동만 도착 즉시 접촉한다. */
export function gridMovement(enemy: LabEnemy, action: EnemyAction, magazine: number) {
  if (!enemy.grid) return;
  const earned = earnedCredit(enemy, action, magazine);
  if (!earned) return;
  return spendCredit(enemy.archetype, enemy.grid.tile, enemy.grid.credit + earned);
}

export function spendCredit(archetype: Archetype, tile: number, credit: number): GridPosition {
  while (tile > 0) {
    const cost = tileCost(archetype, tile);
    if (credit < cost) break;
    credit -= cost;
    tile--;
  }
  return { tile, credit: tile ? credit : 0 };
}
