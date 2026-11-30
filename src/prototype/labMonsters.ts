import { ammo } from './rules';
import { arenaNeighbors, contactDistance, enemyStats, nextTargetOrder, spawnPosition, type Arena, type EnemySetup } from './labArena';
import { resolveDamage, type DamageInstance, type DamageTarget } from './shotImpact';

export interface LabEnemy extends EnemySetup, DamageTarget {
  maxHp: number;
  aiStep: number;
  deathProcessed: boolean;
}

export type LabEvent =
  | { type: 'death' | 'collapse' | 'spawn'; enemyId: string; ownerId?: string }
  | { type: 'burst'; enemyId: string; hits: { targetId: string; hit: DamageInstance }[] };

export function createLabEnemy(spec: EnemySetup): LabEnemy {
  return {
    ...structuredClone(spec), maxHp: spec.hp, hp: spec.initialHp ?? spec.hp, aiStep: 0, deathProcessed: false,
    shotsThisTurn: 0, directHitsThisTurn: 0, previousQualifyingHit: null, qualifyingHitCount: 0,
    wound: 0, explosionStack: spec.initialExplosion ?? 0,
    vulnerable: spec.initialVulnerability ? { percent: spec.initialVulnerability, remaining: ammo.vulnerability.turns } : null,
  };
}

/** Called after a complete impact, before the next cartridge or actor. A corpse is processed at most once. */
export function settleDeaths(enemies: LabEnemy[]): LabEvent[] {
  const events: LabEvent[] = [];
  for (;;) {
    const dead = enemies.find(e => e.hp === 0 && !e.deathProcessed);
    if (!dead) break;
    dead.deathProcessed = true;
    events.push({ type: 'death', enemyId: dead.id });
    if (dead.archetype === 'broodmother') {
      for (const child of enemies.filter(e => e.hp > 0 && e.ownerId === dead.id)) {
        child.hp = 0;
        child.deathProcessed = true;
        events.push({ type: 'collapse', enemyId: child.id, ownerId: dead.id });
      }
    }
    if (dead.archetype !== 'burstSac') continue;
    const { burstDamage, burstRadius } = enemyStats(dead);
    const hits: { targetId: string; hit: DamageInstance }[] = [];
    for (const neighbor of arenaNeighbors(enemies, dead, burstRadius)) {
      const result = resolveDamage(neighbor, 'burst', burstDamage);
      if (!result) continue;
      Object.assign(neighbor, result.state);
      hits.push({ targetId: neighbor.id, hit: result.hit });
    }
    events.push({ type: 'burst', enemyId: dead.id, hits });
  }
  return events;
}

export type EnemyAction = 'move' | 'prepare' | 'leap' | 'brace' | 'charge' | 'aim' | 'ranged'
  | 'summon' | 'skipSummon' | 'windup' | 'heavyAdvance';

function nextAction(enemy: LabEnemy, step = enemy.aiStep): EnemyAction {
  const { preparation } = enemyStats(enemy);
  switch (enemy.archetype) {
    case 'pouncer': return step % (preparation + 1) < preparation ? 'prepare' : 'leap';
    case 'artillery': return step < preparation ? 'aim' : 'ranged';
    case 'broodmother': return step % (preparation + 1) === 0 ? 'summon' : 'move';
    case 'rambeast':
    case 'colossus': {
      const cycle = step % (preparation + 2);
      if (cycle === 0) return 'move';
      if (cycle <= preparation) return enemy.archetype === 'colossus' ? 'windup' : 'brace';
      return enemy.archetype === 'colossus' ? 'heavyAdvance' : 'charge';
    }
    default: return 'move';
  }
}

const preparationActions = new Set<EnemyAction>(['prepare', 'brace', 'aim', 'windup']);

/** Hold the preparation pose between actions, until the leap, charge or shot is executed. */
export function enemyPrepared(enemy: LabEnemy): boolean {
  return enemy.hp > 0 && enemy.aiStep > 0 && preparationActions.has(nextAction(enemy, enemy.aiStep - 1));
}

export function enemyIntent(enemy: LabEnemy): string {
  const action = nextAction(enemy);
  const { preparation } = enemyStats(enemy);
  const labels: Record<EnemyAction, string> = {
    move: '접근', prepare: '도약 준비', leap: '도약', brace: '돌진 준비', charge: '돌진',
    aim: '포격 준비', ranged: '포격', summon: '소환', skipSummon: '소환 대기', windup: '강습 준비', heavyAdvance: '강습',
  };
  return action === 'aim' ? `포격 준비 ${enemy.aiStep + 1}/${preparation}` : labels[action];
}

/** Each survivor gets exactly one action. A blocked summon still advances the scheduled cycle. */
export function act(arena: Arena, enemies: LabEnemy[], enemy: LabEnemy) {
  let action = nextAction(enemy);
  const events: LabEvent[] = [];
  const stats = enemyStats(enemy);
  enemy.aiStep++;
  let lethal = false;
  switch (action) {
    case 'ranged':
      lethal = true;
      break;
    case 'summon': {
      let serial = enemies.length + 1;
      while (enemies.some(e => e.id === `spawn-${serial}`)) serial++;
      const spawn: EnemySetup = { id: `spawn-${serial}`, order: 0, archetype: 'remnant', hp: stats.summonHp,
        position: enemy.position, ownerId: enemy.id };
      const position = spawnPosition(arena, enemies.filter(e => e.hp > 0), spawn, enemy.position);
      if (!position) {
        action = 'skipSummon';
        break;
      }
      enemies.push(createLabEnemy({ ...spawn, position, order: nextTargetOrder(enemies) }));
      events.push({ type: 'spawn', enemyId: spawn.id, ownerId: enemy.id });
      break;
    }
    case 'move':
    case 'leap':
    case 'charge':
    case 'heavyAdvance': {
      const distance = Math.hypot(enemy.position.x, enemy.position.z);
      const step = action === 'move' ? stats.approach : stats.advance;
      const remaining = Math.max(0, distance - step);
      const scale = distance > 0 ? remaining / distance : 0;
      enemy.position = { x: enemy.position.x * scale, z: enemy.position.z * scale };
      lethal = remaining <= contactDistance(enemy);
      break;
    }
  }
  return { action, lethal, events };
}
