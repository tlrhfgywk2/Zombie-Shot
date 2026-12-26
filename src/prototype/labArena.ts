import { FORM_TUNING as F } from './metamorphosis';
import type { GridPosition } from './combatGrid';

export interface Position { x: number; z: number }
export interface Arena { halfWidth: number; depth: number; neighborRadius: number }
export const DEFAULT_ARENA: Readonly<Arena> = Object.freeze({ halfWidth: 8, depth: 16, neighborRadius: 3 });
export const MAX_LIVING = 4;
const PLACEMENT_GAP = 0.15;

/** Allocate the last visible order. If imported keys leave no safe integer, compact those mutable entries
 * in their original rank order. IDs, input array order and positions are preserved. */
export function nextTargetOrder(enemies: readonly { order: number }[]): number {
  const highest = enemies.reduce((max, enemy) => Math.max(max, enemy.order), 0);
  if (Number.isSafeInteger(highest + 1)) return highest + 1;
  [...enemies].sort((a, b) => a.order - b.order).forEach((enemy, rank) => { enemy.order = rank + 1; });
  return enemies.length + 1;
}

export interface MonsterStats {
  approach: number;
  advance: number;
  preparation: number;
  summonHp: number;
  burstDamage: number;
  burstRadius: number;
}
const baseline: MonsterStats = { approach: 1, advance: 1, preparation: 1, summonHp: 35, burstDamage: 32, burstRadius: 3.2 };
function monster(name: string, hp: number, footprint: number, stats: Partial<MonsterStats> = {}) {
  return Object.freeze({ name, hp, footprint, contact: 0, stats: Object.freeze({ ...baseline, ...stats }) });
}
export const MONSTERS = Object.freeze({
  bloomLord: monster('만개수', 540, 1.4, { approach: 0 }),
  listener: monster('청음수', 720, 1.4, { approach: 0 }),
  remnant: monster('잔존자', 90, 0.4),
  pouncer: monster('도약수', 60, 0.52, { advance: 3 }),
  rambeast: monster('충각수', 325, 0.72, { approach: 0.8, advance: 3.3 }),
  burstSac: monster('파열낭', 45, 0.46, { approach: 0.7 }),
  artillery: monster('포격체', 100, 0.66, { approach: 0, preparation: 3 }),
  bloomer: monster('개화체', F.bloomerHp, 0.85, { approach: F.mobility.bloomer / 100 }),
  cocoon: monster('고치체', F.cocoonHp, 0.75, { approach: 0 }),
  dustwing: monster('인분체', F.adultHp, 0.75, { approach: F.mobility.dustwing / 100 }),
  resonator: monster('감응체', F.adultHp, 0.75, { approach: F.mobility.resonator / 100 }),
  bloodsucker: monster('흡혈체', F.adultHp, 0.75, { approach: F.mobility.bloodsucker / 100 }),
  skydancer: monster('비상체', F.adultHp, 0.75, { approach: F.mobility.skydancer / 100, advance: F.dive / 100 }),
  galeWing: monster('선풍체', F.adultHp, 0.75, { approach: F.mobility.galeWing / 100 }),
  stinger: monster('산란침체', F.adultHp, 0.75, { approach: F.mobility.stinger / 100 }),
  // v22 이전 저장과 당시 작성한 전투 설정의 재생 전용.
  broodmother: monster('무덤어미', 350, 1, { approach: 0.6 }),
  colossus: monster('성채수', 2000, 1.4, { approach: 0.5, advance: 2.5, preparation: 2 }),
});
export type Archetype = keyof typeof MONSTERS;
export interface EnemySetup {
  floor?: number;
  id: string;
  order: number;
  archetype: Archetype;
  position: Position;
  grid?: GridPosition;
  hp: number;
  initialHp?: number;
  initialVulnerability?: number;
  initialExplosion?: number;
  overrides?: Partial<MonsterStats>;
  ownerId?: string;
}
export const enemyStats = (enemy: EnemySetup): MonsterStats => ({ ...MONSTERS[enemy.archetype].stats, ...enemy.overrides });
// Editor coordinates are authored to a hundredth of a world unit. Beyond this
// precision even legal footprint offsets and one movement step can round away.
export function usableArena(arena: Arena): boolean {
  const width = arena.halfWidth * 2;
  const diagonal = Math.hypot(width, arena.depth);
  const minimumDiameter = 2 * MONSTERS.remnant.footprint;
  return width >= minimumDiameter && arena.depth >= minimumDiameter
    && Number.isSafeInteger(Math.ceil(diagonal * 100)) && Number.isFinite(arena.neighborRadius) && arena.neighborRadius >= 0;
}
// Contact is with the player reference itself; visual scale and placement radii never change the loss boundary.
export const contactDistance = (enemy: EnemySetup): number => MONSTERS[enemy.archetype].contact;
export const planarDistance = (a: Position, b: Position): number => Math.hypot(a.x - b.x, a.z - b.z);
export function arenaNeighbors<T extends { id: string; position: Position }>(enemies: readonly T[], origin: { id: string; position: Position }, radius: number): T[] {
  return enemies.filter(e => e.id !== origin.id && planarDistance(e.position, origin.position) <= radius + Number.EPSILON * radius * 4);
}
export function validPlacement(arena: Arena, enemies: readonly EnemySetup[], enemy: EnemySetup): boolean {
  const r = MONSTERS[enemy.archetype].footprint;
  const { x, z } = enemy.position;
  return Number.isFinite(x) && Number.isFinite(z)
    && Math.abs(x) <= arena.halfWidth - r && z >= r && z <= arena.depth - r
    && enemies.every(other => other.id === enemy.id || planarDistance(enemy.position, other.position) + 1e-12 >= r + MONSTERS[other.archetype].footprint + PLACEMENT_GAP);
}
// Let a duplicate retain its source's neighborhood. All candidates use world units and stable angular order.
export function nearbyPosition(arena: Arena, enemies: readonly EnemySetup[], enemy: EnemySetup, minimumDistance = 0): Position | undefined {
  const radius = MONSTERS[enemy.archetype].footprint;
  const center = { x: Math.max(radius - arena.halfWidth, Math.min(arena.halfWidth - radius, enemy.position.x)),
    z: Math.max(radius, Math.min(arena.depth - radius, enemy.position.z)) };
  const allowed = (position: Position) => Math.hypot(position.x, position.z) >= minimumDistance &&
    validPlacement(arena, enemies, { ...enemy, position });
  if (allowed(center)) return center;
  for (let ring = 1; ring <= 12; ring++) {
    const steps = ring * 8;
    for (let step = 0; step < steps; step++) {
      const angle = step * Math.PI * 2 / steps;
      const position = { x: center.x + Math.cos(angle) * ring * 0.5, z: center.z + Math.sin(angle) * ring * 0.5 };
      if (allowed(position)) return position;
    }
  }
  return undefined;
}
export function spawnPosition(arena: Arena, living: readonly EnemySetup[], spawn: EnemySetup, ownerPosition: Position): Position | undefined {
  if (living.length >= MAX_LIVING) return undefined;
  const owner = living.find(e => e.id === spawn.ownerId);
  if (!owner) return undefined;
  // Leave space beyond the mother's splayed legs so the new target reads as an individual on screen.
  const minimumRadius = MONSTERS[owner.archetype].footprint + MONSTERS[spawn.archetype].footprint + PLACEMENT_GAP;
  for (const clearance of [1.25, 0.625, 0]) {
    const radius = minimumRadius + clearance;
    for (let i = 0; i < 12; i++) {
      const angle = i * Math.PI / 6;
      const position = { x: ownerPosition.x + radius * Math.cos(angle), z: ownerPosition.z + radius * Math.sin(angle) };
      if (validPlacement(arena, living, { ...spawn, position })) return position;
    }
  }
  return undefined;
}

const distanceFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });
export function distanceLabel(position: Position) {
  const distance = Math.hypot(position.x, position.z);
  return distance > 0 && distance < 0.05 ? '0.05 m 미만' : distanceFormat.format(distance) + ' m';
}
