import { DEFAULT_ARENA, type Archetype, type EnemySetup } from '../labArena';
import { BUILDS, type StagePreset } from '../labPresets';

// 소환·주인 참조와 기존 탄창의 고정 회귀 시험용 배치.
function enemy(order: number, archetype: Archetype, hp: number, x: number, z: number, ownerId?: string): EnemySetup {
  return { id: 'e' + order, order, archetype, hp, position: { x, z }, ...(ownerId ? { ownerId } : {}) };
}
function stage(id: string, name: string, purpose: string, enemies: EnemySetup[], seed = Number(id.slice(1))): StagePreset {
  return { version: 1, id, name, purpose, seed, arena: { ...DEFAULT_ARENA }, enemies };
}
const stages = [
  stage('T08', '무덤어미 집중', '새끼를 거느리는 무덤어미 본체를 겨눈다.', [enemy(1, 'broodmother', 350, 0, 9)]),
  stage('T09', '파열과 소환', '파열낭이 가까워지기 전에 처치하고 어미를 집중 공격한다.', [
    enemy(1, 'burstSac', 40, -1.8, 9), enemy(2, 'broodmother', 300, 0, 9), enemy(3, 'remnant', 35, 0.25, 10.8, 'e2')]),
  stage('T12', '가득 찬 소환 자리', '네 자리가 찼을 때의 소환 시도와 어미 처치 후 남는 새끼를 확인한다.', [
    enemy(1, 'broodmother', 350, 0, 10), enemy(2, 'remnant', 35, -2, 10, 'e1'), enemy(3, 'remnant', 35, 2, 10, 'e1'), enemy(4, 'remnant', 35, 0.5, 12, 'e1')]),
];
export function legacyLab(id: 'T08' | 'T09' | 'T12') {
  const buildId = { T08: 'B1', T09: 'B4', T12: 'B2' }[id];
  return structuredClone({ version: 1 as const, stage: stages.find(stage => stage.id === id)!,
    build: BUILDS.find(build => build.id === buildId)! });
}
