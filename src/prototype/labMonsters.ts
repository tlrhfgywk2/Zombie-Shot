import { ammo } from './rules';
import { arenaNeighbors, contactDistance, enemyStats, nextTargetOrder, spawnPosition, type Arena, type EnemySetup } from './labArena';
import { resolveDamage, type DamageInstance, type DamageTarget } from './shotImpact';
import { BOSS_PHASE_TWO_HP_RATIO, RUN_RANGED_DAMAGE, RUN_SUMMON_LIMIT } from './runEnemyTuning';

export interface LabEnemy extends EnemySetup, DamageTarget {
  maxHp: number;
  aiStep: number;
  deathProcessed: boolean;
  summonsRemaining?: number;
  bossPhase?: 1 | 2;
}

export type LabEvent =
  | { type: 'death' | 'collapse' | 'spawn'; enemyId: string; ownerId?: string }
  | { type: 'burst'; enemyId: string; hits: { targetId: string; hit: DamageInstance }[] };

export function createLabEnemy(spec: EnemySetup, run = false): LabEnemy {
  return {
    ...structuredClone(spec), maxHp: spec.hp, hp: spec.initialHp ?? spec.hp, aiStep: 0, deathProcessed: false,
    shotsThisTurn: 0, directHitsThisTurn: 0, previousQualifyingHit: null, qualifyingHitCount: 0,
    wound: 0, explosionStack: spec.initialExplosion ?? 0,
    ...(run && spec.archetype === 'broodmother' ? { summonsRemaining: RUN_SUMMON_LIMIT } : {}),
    bossPhase: run && spec.archetype === 'colossus'
      ? (spec.initialHp ?? spec.hp) <= spec.hp * BOSS_PHASE_TWO_HP_RATIO ? 2 : 1
      : undefined,
    vulnerable: spec.initialVulnerability ? { percent: spec.initialVulnerability, remaining: ammo.vulnerability.turns } : null,
  };
}

export function initialEnemies(specs: readonly EnemySetup[], run: boolean): LabEnemy[] {
  return specs.map(e => createLabEnemy(e, run)).sort((a, b) => a.order - b.order);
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
  for (const enemy of enemies) {
    if (enemy.bossPhase === 1 && enemy.hp > 0 && enemy.hp <= enemy.maxHp * BOSS_PHASE_TWO_HP_RATIO) {
      enemy.bossPhase = 2;
      enemy.aiStep = 0;
    }
  }
  return events;
}

export type EnemyAction = 'move' | 'prepare' | 'leap' | 'brace' | 'charge' | 'aim' | 'ranged'
  | 'summon' | 'skipSummon' | 'windup' | 'heavyAdvance';

function nextAction(enemy: LabEnemy, step = enemy.aiStep): EnemyAction {
  if (enemy.bossPhase === 2) return step % 2 === 0 ? 'windup' : 'ranged';
  if (enemy.summonsRemaining === 0) return 'move';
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
  if (enemy.bossPhase === 2) return action === 'windup' ? '2단계 · 충격파 준비' : '2단계 · 충격파';
  const { preparation } = enemyStats(enemy);
  const labels: Record<EnemyAction, string> = {
    move: '접근', prepare: '도약 준비', leap: '도약', brace: '돌진 준비', charge: '돌진',
    aim: '포격 준비', ranged: '포격', summon: '소환', skipSummon: '소환 대기', windup: '강습 준비', heavyAdvance: '강습',
  };
  const label = action === 'aim' ? `포격 준비 ${enemy.aiStep + 1}/${preparation}` : labels[action];
  return enemy.bossPhase === 1 ? `1단계 · ${label}` : label;
}

function movement(action: EnemyAction, enemy: LabEnemy) {
  if (action === 'move') return enemyStats(enemy).approach;
  if (action === 'leap' || action === 'charge' || action === 'heavyAdvance') return enemyStats(enemy).advance;
  return 0;
}

export type DeathCause = 'contact' | keyof typeof RUN_RANGED_DAMAGE;
type AttackThreat = { kind: 'contact' } | { kind: 'ranged'; cause: keyof typeof RUN_RANGED_DAMAGE; damage: number };

/** 적 의도와 실제 행동 모두 이번 움직임으로 접촉점에 도달하는지 확인한다. */
export function enemyThreat(enemy: LabEnemy, action = nextAction(enemy)): AttackThreat | undefined {
  if (enemy.hp <= 0) return;
  if (action === 'ranged') {
    const cause = enemy.bossPhase === 2 ? 'shockwave' : 'artillery';
    return { kind: 'ranged', cause, damage: RUN_RANGED_DAMAGE[cause] };
  }
  const distance = Math.hypot(enemy.position.x, enemy.position.z);
  const step = movement(action, enemy);
  const contact = step > 0 && Math.max(0, distance - step) <= contactDistance(enemy);
  if (contact) return { kind: 'contact' };
}

/** Each survivor gets exactly one action. A blocked summon still advances the scheduled cycle. */
export function act(arena: Arena, enemies: LabEnemy[], enemy: LabEnemy, run = false) {
  let action = nextAction(enemy);
  const events: LabEvent[] = [];
  const stats = enemyStats(enemy);
  const threat = enemyThreat(enemy, action);
  enemy.aiStep++;
  switch (action) {
    case 'ranged':
      if (run && enemy.archetype === 'artillery') enemy.aiStep = 0;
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
      if (enemy.summonsRemaining !== undefined) enemy.summonsRemaining--;
      events.push({ type: 'spawn', enemyId: spawn.id, ownerId: enemy.id });
      break;
    }
    case 'move':
    case 'leap':
    case 'charge':
    case 'heavyAdvance': {
      const distance = Math.hypot(enemy.position.x, enemy.position.z);
      const step = movement(action, enemy);
      const remaining = Math.max(0, distance - step);
      const scale = distance > 0 ? remaining / distance : 0;
      enemy.position = { x: enemy.position.x * scale, z: enemy.position.z * scale };
      break;
    }
  }
  return { action, threat, events };
}

/** First attack of each visible survivor if the formation and boss phase are left undisturbed. */
export function runThreatForecast(arena: Arena, enemies: readonly LabEnemy[]) {
  const forecast = new Map<string, { inTurns: 1 | 2; threat: AttackThreat }>();
  const formation = structuredClone(enemies.filter(enemy => enemy.hp > 0));
  const visible = [...formation];
  for (const enemy of visible) {
    const { threat } = act(arena, formation, enemy, true);
    if (threat) forecast.set(enemy.id, { inTurns: 1, threat });
  }
  for (const enemy of visible) {
    if (forecast.has(enemy.id)) continue;
    const threat = enemyThreat(enemy);
    if (threat) forecast.set(enemy.id, { inTurns: 2, threat });
  }
  return forecast;
}
