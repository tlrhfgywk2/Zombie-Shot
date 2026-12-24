import { SIX } from '../run/operation';
import { alternateGrid, reinforcementGrid } from '../run/gridSpawns';
import { seededRandom } from '../exploration/ExplorationRun';
import { escorts } from '../run/encounters';
import { shuffle } from '../run/random';
import { floorHp, operationHp } from './floorHealth';
import { nextTargetOrder, validPlacement, type EnemySetup } from './labArena';
import type { LabEncounter } from './labEncounter';
import { createLabEnemy, type LabEvent } from './labMonsters';

export const nextWave = (turns: number) => 1 + (1 - turns % 3 + 3) % 3;
export const bossDead = (state: LabEncounter) => !!state.bossFloor &&
  state.enemies.some(e => e.archetype === 'colossus' && !e.hp && !e.revivalPending &&
    (!e.mutations.includes('undying') || e.revivalSpent));

// 기존 호위대의 진입 좌표를 먼저 사용한다. 자리가 차면 뒤쪽으로 전장을 늘린다.
export function reinforce(state: LabEncounter, events: LabEvent[]) {
  const floor = state.bossFloor;
  if (!floor || floor === 1 || nextWave(state.turns - 1) !== 1 || !state.deck || bossDead(state) || state.playerHp === 0) return;
  const wave = (state.turns + 1) / 3;
  const pair = shuffle(escorts, seededRandom(state.deck.key + ':wave:' + wave)).slice(0, 2);
  const living = state.enemies.filter(e => e.hp);
  for (const [i, { archetype, hp, overrides }] of pair.entries()) {
    const spawn: EnemySetup = {
      id: 'escort-' + wave + '-' + i, order: nextTargetOrder(state.enemies), archetype, floor, hp: state.rules ? operationHp(hp, floor) : floorHp(hp, floor),
      ...(overrides && { overrides }), position: i ? { x: 2.4, z: 10.5 } : { x: -2.2, z: 10 },
    };
    const preferred = spawn.position;
    for (let cell = 0; !validPlacement(state.arena, living, spawn); cell++) {
      const z = 10 + Math.floor(cell / 7) * 2;
      state.arena.depth = Math.max(state.arena.depth, z + 2);
      spawn.position = { x: cell % 7 * 2 - 6, z };
    }
    if (living[0]?.grid) spawn.grid = spawn.position === preferred
      ? reinforcementGrid(i, archetype) : alternateGrid(spawn.position, archetype);
    // 이전 사망 보고서는 호위를 초기 개체로 기록했다.
    const enemy = createLabEnemy(spawn, true, state.mutations, state.rules ? 'escort' : 'initial');
    if (state.rules) enemy.rules = state.rules;
    if (state.rules === SIX) enemy.zone = state.zone;
    state.enemies.push(enemy);
    living.push(enemy);
    events.push({ type: 'spawn', enemyId: enemy.id });
  }
  state.stats.waves = (state.stats.waves ?? 0) + 1;
}
