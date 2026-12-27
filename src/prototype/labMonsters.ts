import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { hearingDamage, newFlower, nextFlower, nextHearing, rootDamage, type Hearing } from './descentBoss';
import { drainThreshold, FORM_TUNING as F, isNewEnemy, randomAdult, type Adult } from './metamorphosis';
import { D } from '../run/dPlan';
import { summonGrid } from '../run/gridSpawns';
import { gridMovement, playerDistance, RUPTURE_TILES } from './combatGrid';
import { controlImmune, displace, type Decoy } from './throwables';
import { isV19OrLater, isV16OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import { floorHp, operationHp } from './floorHealth';
import { movementDistance, MUTATION_TUNING as T, onRealDeath, rangedDamage, regenerate, restoreShield, spawnVitals, type MutationId } from './mutations';
import { ammo } from './rules';
import { arenaNeighbors, contactDistance, enemyStats, MAX_LIVING, nearbyPosition, nextTargetOrder, spawnPosition, type Arena, type EnemySetup } from './labArena';
import { resolveDamage, type DamageInstance, type DamageTarget } from './shotImpact';
import { BOSS_PHASE_TWO_HP_RATIO, BURST_SAC, LEGACY_RANGED_DAMAGE, RUN_MELEE_DAMAGE, RUN_RANGED_DAMAGE, RUN_SUMMON_LIMIT } from './runEnemyTuning';

export interface LabEnemy extends EnemySetup, DamageTarget {
  flash?: true;
  slow?: number;
  era: BalanceEra;
  maxHp: number;
  aiStep: number;
  hearing?: Hearing;
  legacyEmptyWingbeat?: boolean;
  cocoon?: { remaining: number; adultMaxHp: number; key: string; forced?: Adult };
  drainsSpent?: number;
  shield: number;
  maxShield: number;
  mutations: readonly MutationId[];
  origin: 'initial' | 'summon' | 'division' | 'escort';
  part?: import('./finalParts').Part;
  rules?: import('../run/operation').Operation;
  life: number;
  settledLife: number;
  revivalSpent: boolean;
  revivalPending: boolean;
  splitSpent: boolean;
  awaitingPlanning: boolean;
  hiveStacks: number;
  summonsRemaining?: number;
  summonStage?: string;
  /** 1·3턴 소환 직전 어미의 칸. 앞선 소환이 밀려도 두 기준점을 따로 보존한다. */
  summonTiles?: number[];
  bossPhase?: 1 | 2;
}

export type LabEvent =
  | { type: 'transform'; enemyId: string; form: Adult; tile?: number }
  | { type: 'pull'; enemyId: string; tile: number; targets: string[] }
  | { type: 'death' | 'spawn' | 'revive'; enemyId: string; ownerId?: string }
  | { type: 'shieldRestore'; enemyId: string; amount: number; max: number }
  | { type: 'rupture'; enemyId: string; damage: number }
  | { type: 'burst'; enemyId: string; hits: { targetId: string; hit: DamageInstance }[] };

export function adultMaxHp(spec: EnemySetup, mutations: readonly MutationId[], group: 1 | 2 | 3 | 4 = 1) {
  const hp = operationHp(F.adultHp, spec.floor ?? 1, group);
  return spawnVitals({ ...spec, hp, initialHp: undefined }, mutations).maxHp;
}

export function createLabEnemy(spec: EnemySetup, run = false, mutations: readonly MutationId[] = [],
  origin: LabEnemy['origin'] = 'initial', era: BalanceEra = 'current', group?: 1 | 2 | 3 | 4): LabEnemy {
  return {
    ...structuredClone(spec), ...spawnVitals(spec, mutations), mutations, origin, era, aiStep: 0,
    ...(spec.archetype === 'bloodsucker' && { drainsSpent: 0 }),
    ...(spec.archetype === 'skydancer' && { flight: 'ground' as const }),
    ...(spec.archetype === 'bloomLord' && { flower: newFlower() }),
    ...(spec.archetype === 'bloomer' && { bloom: true as const }),
    ...(spec.archetype === 'cocoon' && { cocoon: { remaining: F.turns, key: spec.id,
      adultMaxHp: adultMaxHp(spec, mutations, group) } }),
    life: 1, settledLife: 0, revivalSpent: false, revivalPending: false, splitSpent: false,
    hiveStacks: 0, awaitingPlanning: origin === 'division',
    shotsThisTurn: 0, directHitsThisTurn: 0, previousQualifyingHit: null, qualifyingHitCount: 0,
    wound: 0, explosionStack: spec.initialExplosion ?? 0,
    ...(run && spec.archetype === 'broodmother' ? { summonsRemaining: RUN_SUMMON_LIMIT } : {}),
    bossPhase: run && spec.archetype === 'colossus'
      ? (spec.initialHp ?? spec.hp) <= spec.hp * BOSS_PHASE_TWO_HP_RATIO ? 2 : 1
      : undefined,
    vulnerable: spec.initialVulnerability ? { percent: spec.initialVulnerability, remaining: ammo.vulnerability.turns } : null,
  };
}

export function initialEnemies(specs: readonly EnemySetup[], run: boolean, mutations: readonly MutationId[], era: BalanceEra, group?: 1 | 2 | 3 | 4): LabEnemy[] {
  return specs.map(e => createLabEnemy(e, run, mutations, 'initial', era, group)).sort((a, b) => a.order - b.order);
}

// 대기 중 원본이 부활해 움직여도 분열 기준점은 첫 사망 위치로 유지한다.
export type DivisionSpawn = Pick<LabEnemy, 'id' | 'position' | 'grid' | 'mutations' | 'floor' | 'era' | 'zone' | 'rules'>;
interface Battlefield {
  arena: Arena;
  enemies: LabEnemy[];
  divisionQueue: DivisionSpawn[];
}

const reserved = (e: LabEnemy) => e.hp > 0 || e.revivalPending;
const radius = (e: Pick<LabEnemy, 'position'>) => Math.hypot(e.position.x, e.position.z);
export const burstSacDanger = (enemy: LabEnemy) => isV16OrLater(enemy.era) && enemy.archetype === 'burstSac'
  && (enemy.grid ? enemy.grid.tile <= RUPTURE_TILES : radius(enemy) <= BURST_SAC.radiusMeters);

export function hasOpposition(field: Battlefield) {
  return field.enemies.some(reserved) || field.divisionQueue.length > 0;
}

function drainDivision({ arena, enemies, divisionQueue }: Battlefield, events: LabEvent[]) {
  const occupied = enemies.filter(reserved);
  for (const parent of [...divisionQueue]) {
    if (occupied.length >= MAX_LIVING) break;
    const spec: EnemySetup = { id: 'split-' + parent.id, order: 0, archetype: 'remnant', hp: parent.rules ? operationHp(T.childHp, parent.floor!) : floorHp(T.childHp, parent.floor), floor: parent.floor,
      position: parent.position, ...(parent.grid && { grid: { tile: parent.grid.tile, credit: 0 } }), overrides: { approach: T.childStep } };
    while (enemies.some(e => e.id === spec.id)) spec.id += '-';
    const position = nearbyPosition(arena, occupied, spec, radius(parent));
    if (!position) continue;
    const child = createLabEnemy({ ...spec, position, order: nextTargetOrder(enemies) }, true, parent.mutations, 'division', parent.era);
    if (parent.rules) child.rules = parent.rules;
    if (parent.grid) child.zone = parent.zone;
    enemies.push(child);
    occupied.push(child);
    divisionQueue.splice(divisionQueue.indexOf(parent), 1);
    events.push({ type: 'spawn', enemyId: child.id });
  }
}

export function entersSecondPhase(enemy: LabEnemy) {
  return enemy.bossPhase === 1 && enemy.hp > 0 && enemy.hp <= enemy.maxHp * BOSS_PHASE_TWO_HP_RATIO;
}

function updateBossPhase(enemy: LabEnemy) {
  if (entersSecondPhase(enemy)) {
    enemy.bossPhase = 2;
    enemy.aiStep = 0;
  }
}

/** 고정 표적 순서로 파열을 먼저 끝낸다. 한 묶음의 모든 사망은 같은 생존자 명단을 사용한다. */
export function settleDeaths(field: Battlefield, onDeath?: (living: LabEnemy[]) => void,
  onRupture?: () => number): LabEvent[] {
  const { enemies, divisionQueue } = field;
  const events: LabEvent[] = [];
  const deaths: LabEnemy[] = [];
  for (;;) {
    const dead = enemies.find(e => !e.hp && e.settledLife < e.life);
    if (!dead) break;
    dead.settledLife = dead.life;
    delete dead.flash;
    delete dead.slow;
    deaths.push(dead);
    events.push({ type: 'death', enemyId: dead.id });
    if (dead.archetype !== 'burstSac') continue;
    if (isV16OrLater(dead.era)) {
      events.push({ type: 'rupture', enemyId: dead.id, damage: burstSacDanger(dead) ? onRupture?.() ?? 0 : 0 });
      continue;
    }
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
  const living = enemies.filter(e => e.hp > 0);
  living.forEach(updateBossPhase);
  for (const dead of deaths) {
    onDeath?.(living);
    if (onRealDeath(dead, living)) divisionQueue.push({ id: dead.id, ...(dead.rules && { rules: dead.rules }), floor: dead.floor, position: { ...dead.position }, ...(dead.grid && { grid: { ...dead.grid }, zone: dead.zone }), mutations: dead.mutations, era: dead.era });
  }
  drainDivision(field, events);
  return events;
}

/** 전원 행동 뒤 한 번. 이동으로 예약 위치가 겹쳤을 때만 더 먼 유효 위치로 옮긴다. */
export function beginPlanning(field: Battlefield) {
  const { enemies, arena } = field;
  const events: LabEvent[] = [];
  enemies.forEach(regenerate);
  for (const enemy of enemies) {
    const amount = restoreShield(enemy);
    if (amount) events.push({ type: 'shieldRestore', enemyId: enemy.id, amount, max: enemy.maxShield });
  }
  for (const enemy of enemies) {
    if (!enemy.revivalPending) continue;
    // 격자 작전의 부활은 같은 개체다. 이동으로 논리 좌표가 겹쳐도 예약된 자리에서 일어난다.
    const position = enemy.rules ? enemy.position : nearbyPosition(arena, enemies.filter(reserved), enemy, radius(enemy));
    if (!position) throw new RangeError('부활 위치를 확보할 수 없습니다.');
    enemy.position = position;
    enemy.life++;
    enemy.revivalPending = false;
    enemy.hp = 1;
    enemy.shield = 0;
    updateBossPhase(enemy);
    events.push({ type: 'revive', enemyId: enemy.id });
  }
  drainDivision(field, events);
  for (const enemy of enemies) enemy.awaitingPlanning = false;
  return events;
}

export type EnemyAction = 'flash' | 'decoy' | 'move' | 'prepare' | 'leap' | 'brace' | 'charge' | 'aim' | 'ranged'
  | 'root' | 'burrow' | 'track' | 'slam'
  | 'incubate' | 'transform' | 'scales' | 'counter' | 'prepareDrain' | 'drain' | 'interrupted'
  | 'takeoff' | 'dive' | 'wingbeat' | 'armSpikes' | 'fireSpikes'
  | 'summon' | 'skipSummon' | 'windup' | 'heavyAdvance';

export function nextAction(enemy: LabEnemy, enemies: readonly LabEnemy[] = [], step = enemy.aiStep): EnemyAction {
  if (enemy.flower) return enemy.flower.turn % 3 ? 'burrow' : rootDamage(enemy.flower) ? 'root' : 'interrupted';
  if (enemy.hearing) return enemy.hearing.turn % 2 ? 'track' : 'slam';
  if (enemy.bossPhase === 2) return (step + 1) % (enemy.zone === 'fog' ? 3 : 2) ? 'windup' : 'ranged';
  if (enemy.summonsRemaining === 0) return 'move';
  const preparation = enemyStats(enemy).preparation + Number(enemy.zone === 'fog' && enemy.archetype === 'artillery');
  switch (enemy.archetype) {
    case 'cocoon': return enemy.cocoon!.remaining === 1 ? 'transform' : 'incubate';
    case 'dustwing': return step % 2 ? 'scales' : 'move';
    case 'bloodsucker':
      if (playerDistance(enemy) > F.drainRange) return 'move';
      if (enemy.drainLoss === undefined) return 'prepareDrain';
      return enemy.drainLoss >= drainThreshold(enemy.maxHp) ? 'interrupted' : 'drain';
    case 'skydancer': return (['move', 'takeoff', 'dive'] as const)[step % 3]!;
    case 'galeWing':
      return step % 3 === 2 && (enemy.legacyEmptyWingbeat || pullTargets(enemies, enemy).length > 0) ? 'wingbeat' : 'move';
    case 'stinger': return (['armSpikes', 'fireSpikes', 'move'] as const)[step % 3]!;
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
  if (enemy.flower) return enemy.hp > 0 && enemy.flower.turn % 3 === 0 && !!rootDamage(enemy.flower);
  if (enemy.hearing) return enemy.hp > 0 && !!hearingDamage(enemy.hearing);
  if (enemy.drainLoss !== undefined) return enemy.hp > 0 && nextAction(enemy) === 'drain';
  return enemy.hp > 0 && enemy.aiStep > 0 && preparationActions.has(nextAction(enemy, [], enemy.aiStep - 1));
}

export function enemyIntent(enemy: LabEnemy, movementPercent = 100, action = nextAction(enemy)): string {
  if (enemy.flower) {
    if (action === 'interrupted') return '뿌리 관통 차단';
    if (action === 'burrow') return enemy.flower.turn % 3 === 1 ? '뿌리 침투' : '발밑 집결';
  }
  if (enemy.hearing && action === 'slam') {
    const damage = hearingDamage(enemy.hearing);
    return damage === 2 ? '한도 초과 · 지면 강타' : damage ? '지반 붕괴' : '추적 회피';
  }
  if (enemy.bossPhase === 2) return action === 'windup' ? '2단계 · 충격파 준비' : '2단계 · 충격파';
  const preparation = enemyStats(enemy).preparation + Number(enemy.zone === 'fog' && enemy.archetype === 'artillery');
  const labels: Record<EnemyAction, string> = {
    flash: '섬광 · 행동 취소', decoy: '접근 → 디코이',
    root: '뿌리 관통', burrow: '뿌리 침투', track: '총성 추적', slam: '지면 강타',
    incubate: `변태까지 ${enemy.cocoon?.remaining}턴`, transform: '이번 턴 종료 시 변태',
    scales: '인분 살포', counter: '반격', prepareDrain: '흡혈 준비', drain: '흡혈', interrupted: '흡혈 차단',
    takeoff: '이륙', dive: '급강하', wingbeat: '날갯짓', armSpikes: `독침 ${F.spikes}개 생성`,
    fireSpikes: enemy.spikes ? '독침 발사' : '독침 발사 · 피해 0',
    move: playerDistance(enemy) === 0 ? '근접 공격' : '접근', prepare: '도약 준비', leap: '도약', brace: '돌진 준비', charge: '돌진',
    aim: '포격 준비', ranged: '포격', summon: '소환', skipSummon: '소환 대기', windup: '강습 준비', heavyAdvance: '강습',
  };
  let label = action === 'aim' ? `포격 준비 ${enemy.aiStep + 1}/${preparation}` : labels[action];
  if (enemy.grid) {
    const step = movement(enemy, action, movementPercent);
    if (step) label += ' ' + step + '칸';
    else if (action === 'move' && enemy.grid.tile > 0) label = '전진 준비';
  }
  return enemy.bossPhase === 1 ? `1단계 · ${label}` : label;
}

export function movement(enemy: LabEnemy, action = nextAction(enemy), movementPercent = 100) {
  if (enemy.grid) {
    const destination = gridMovement(enemy, action, movementPercent);
    return destination ? enemy.grid.tile - destination.tile : 0;
  }
  return meterMovement(enemy, action, movementPercent);
}

function meterMovement(enemy: LabEnemy, action: EnemyAction, movementPercent: number) {
  const climate = enemy.zone === 'cold' ? 0.9 : 1;
  const scaled = (base: number) => movementDistance(enemy, movementPercent === 100 ? base : base * movementPercent / 100) * climate;
  if (action === 'move') return scaled(enemyStats(enemy).approach);
  if (action === 'dive' || action === 'leap' || action === 'charge') return scaled(enemyStats(enemy).advance);
  if (action === 'heavyAdvance') return movementDistance(enemy, enemyStats(enemy).advance) * climate;
  return 0;
}

type RangedCause = keyof typeof RUN_RANGED_DAMAGE | 'counter' | 'drain' | 'fireSpikes' | 'root' | 'slam';
export type DeathCause = import('./finalBoss').Strike | 'poison' | 'contact' | 'rupture' | RangedCause;
type AttackThreat = { kind: 'contact'; damage?: number } | { kind: 'ranged'; cause: RangedCause; damage: number };

/** 적 의도와 실제 행동 모두 이번 움직임으로 접촉점에 도달하는지 확인한다. */
export function enemyThreat(enemy: LabEnemy, action = nextAction(enemy), movementPercent = 100): AttackThreat | undefined {
  if (enemy.hp <= 0) return;
  if (action === 'root' || action === 'slam') {
    const damage = enemy.flower ? rootDamage(enemy.flower) : enemy.hearing ? hearingDamage(enemy.hearing) : 0;
    if (damage) return { kind: 'ranged', cause: action, damage };
    return;
  }
  if (action === 'counter' || action === 'drain' || action === 'fireSpikes') {
    const damage = action === 'counter' ? F.counter : action === 'drain' ? F.drain : (enemy.spikes ?? 0) * F.spikeDamage;
    if (damage) return { kind: 'ranged', cause: action, damage: rangedDamage(enemy, damage) };
    return;
  }
  if (action === 'ranged') {
    const cause = enemy.bossPhase === 2 ? 'shockwave' : 'artillery';
    return { kind: 'ranged', cause, damage: rangedDamage(enemy, (isV16OrLater(enemy.era) ? RUN_RANGED_DAMAGE : LEGACY_RANGED_DAMAGE)[cause]) };
  }
  if (enemy.grid) {
    if (gridMovement(enemy, action, movementPercent)?.tile !== 0) return;
  } else {
    const step = meterMovement(enemy, action, movementPercent);
    if (step <= 0 || Math.max(0, radius(enemy) - step) > contactDistance(enemy)) return;
  }
  if (isNewEnemy(enemy.archetype)) return { kind: 'contact', damage: F.contact };
  if (!isV19OrLater(enemy.era)) return { kind: 'contact' };
  if (action === 'move' || action === 'leap' || action === 'charge' || action === 'heavyAdvance') {
    return { kind: 'contact', damage: RUN_MELEE_DAMAGE[action] };
  }
}

// 칸만 이동한다. 공생·흡수 등 평면상의 근접 판정과 기동력 잔액은 독립적이다.
function relocate(enemy: LabEnemy, tile: number) {
  // D에서는 0칸으로 견인되어도 다음 자기 이동 시점까지 잔량을 보존한다.
  enemy.grid = { tile, credit: tile || enemy.rules === D ? enemy.grid!.credit : 0 };
}

function allies(enemies: readonly LabEnemy[], self: LabEnemy) {
  return enemies.filter(e => e.id !== self.id && e.hp > 0 && !e.revivalPending && e.grid);
}

function pullTargets(enemies: readonly LabEnemy[], wing: LabEnemy) {
  const tile = wing.grid?.tile;
  return tile === undefined ? [] : allies(enemies, wing).filter(e => e.grid!.tile > tile);
}

function transform(enemy: LabEnemy, enemies: LabEnemy[]): LabEvent {
  const { forced, key, adultMaxHp } = enemy.cocoon!;
  const form = forced ?? randomAdult(key, enemy.id);
  delete enemy.cocoon;
  delete enemy.overrides;
  enemy.archetype = form;
  enemy.hp = enemy.maxHp = adultMaxHp;
  enemy.aiStep = 0;
  if (form === 'bloodsucker') enemy.drainsSpent = 0;
  if (form === 'skydancer') enemy.flight = 'ground';
  if (form === 'galeWing' && enemy.grid) {
    const first = allies(enemies, enemy).sort((a, b) =>
      a.grid!.tile - b.grid!.tile || a.order - b.order || a.id.localeCompare(b.id))[0];
    if (first) relocate(enemy, first.grid!.tile);
  }
  return { type: 'transform', enemyId: enemy.id, form, tile: enemy.grid?.tile };
}

export type DecoyResult = 'flash' | 'outside' | 'threat' | 'special' | 'lured' | 'immune';
const retry = new Set<EnemyAction>(['prepare', 'brace', 'aim', 'takeoff', 'armSpikes', 'prepareDrain', 'incubate', 'transform']);

/** 선행 행동(날갯짓 등)이 바꾼 위치에서 다시 판정한다. 접촉 피해가 포함된 접근도 공격이다. */
export function actionPlan(enemy: LabEnemy, enemies: readonly LabEnemy[], movementPercent = 100, decoys: readonly Decoy[] = []) {
  const original = nextAction(enemy, enemies);
  const threat = enemyThreat(enemy, original, movementPercent);
  let action: EnemyAction = original;
  let center: number | undefined;
  let decoyResult: DecoyResult | undefined;
  if (enemy.flash && !controlImmune(enemy)) {
    action = 'flash';
    if (decoys.length) decoyResult = 'flash';
  } else if (decoys.length && enemy.grid) {
    const distance = (d: Decoy) => Math.abs(enemy.grid!.tile - d.center);
    const nearest = [...decoys].sort((a,b) => distance(a) - distance(b) || a.order - b.order)[0]!;
    if (controlImmune(enemy)) decoyResult = 'immune';
    else if (distance(nearest) > 1) decoyResult = 'outside';
    else if (original !== 'move') decoyResult = 'special';
    else if (threat || !enemy.grid.tile) decoyResult = 'threat';
    else {
      action = 'decoy';
      center = nearest.center;
      decoyResult = 'lured';
    }
  }
  return { original, action, center, decoyResult, threat: action === original ? threat : undefined };
}

export function tickSlow(enemy: LabEnemy) {
  if (enemy.slow && --enemy.slow === 0) delete enemy.slow;
}

/** 생존자마다 정규 행동 기회를 한 번만 쓴다. 반격은 이 함수 밖에서 별도로 처리한다. */
export function act(arena: Arena, enemies: LabEnemy[], enemy: LabEnemy, run = false, movementPercent = 100,
  loadout?: LoadoutSnapshot, decoys?: readonly Decoy[]) {
  const plan = actionPlan(enemy, enemies, movementPercent, decoys);
  const { original, threat, decoyResult } = plan;
  let { action } = plan;
  const events: LabEvent[] = [];
  const stats = enemyStats(enemy);
  if (!enemy.hp || enemy.revivalPending || enemy.awaitingPlanning) return { action, events, threat: undefined, decoyResult: undefined };
  if (action !== 'flash' || !retry.has(original)) enemy.aiStep++;
  // 착지 직후의 추가 피해는 한 턴만 받는다. 섬광·디코이도 원래 접근 기회를 소모한다.
  if (original === 'move' && enemy.archetype === 'skydancer') enemy.flight = 'ground';
  if (enemy.flower) enemy.flower = nextFlower(enemy.flower);
  if (enemy.hearing) enemy.hearing = nextHearing(enemy.hearing, loadout);
  switch (action) {
    case 'flash':
      delete enemy.flash;
      if (original === 'ranged') enemy.aiStep = 0;
      if (original === 'dive') enemy.flight = 'landed';
      if (original === 'fireSpikes') delete enemy.spikes;
      if (original === 'drain' || original === 'interrupted') delete enemy.drainLoss;
      break;
    case 'decoy':
      displace(enemy, plan.center!);
      break;
    case 'incubate': enemy.cocoon!.remaining--; break;
    case 'transform': events.push(transform(enemy, enemies)); break;
    case 'prepareDrain': enemy.drainLoss = 0; break;
    case 'interrupted': delete enemy.drainLoss; break;
    case 'drain':
      delete enemy.drainLoss;
      if ((enemy.drainsSpent ?? 0) < F.heals) {
        enemy.drainsSpent = (enemy.drainsSpent ?? 0) + 1;
        enemy.hp = Math.min(enemy.maxHp, enemy.hp + Math.round(enemy.maxHp * F.healPercent / 100));
      }
      break;
    case 'armSpikes': enemy.spikes = F.spikes; break;
    case 'fireSpikes': delete enemy.spikes; break;
    case 'takeoff': enemy.flight = 'airborne'; break;
    case 'wingbeat': {
      if (!enemy.grid) break;
      const tile = enemy.grid.tile;
      const pulled = pullTargets(enemies, enemy);
      for (const target of pulled) relocate(target, tile);
      events.push({ type: 'pull', enemyId: enemy.id, tile, targets: pulled.map(e => e.id) });
      break;
    }
    case 'ranged':
      if (run && enemy.archetype === 'artillery') enemy.aiStep = 0;
      break;
    case 'summon': {
      if (enemy.grid && (enemy.aiStep === 1 || enemy.aiStep === 3)) {
        (enemy.summonTiles ??= []).push(enemy.grid.tile);
      }
      let serial = enemies.length + 1;
      const prefix = enemy.floor ? 'spawn-' + enemy.id + '-' : 'spawn-';
      while (enemies.some(e => e.id === prefix + serial)) serial++;
      const spawn: EnemySetup = { id: prefix + serial, order: 0, archetype: 'remnant',
        hp: enemy.rules ? operationHp(stats.summonHp, enemy.floor!) : floorHp(stats.summonHp, enemy.floor), floor: enemy.floor,
        position: enemy.position, ownerId: enemy.id };
      const position = spawnPosition(arena, enemies.filter(reserved), spawn, enemy.position);
      if (!position) {
        action = 'skipSummon';
        break;
      }
      if (enemy.grid) spawn.grid = summonGrid(enemy, enemies);
      enemies.push({ ...createLabEnemy({ ...spawn, position, order: nextTargetOrder(enemies) }, run, enemy.mutations, 'summon', enemy.era), ...(enemy.rules && { rules: enemy.rules }), zone: enemy.zone });
      if (enemy.summonsRemaining !== undefined) enemy.summonsRemaining--;
      events.push({ type: 'spawn', enemyId: spawn.id, ownerId: enemy.id });
      break;
    }
    case 'move':
    case 'dive':
    case 'leap':
    case 'charge':
    case 'heavyAdvance': {
      if (enemy.archetype === 'bloodsucker') delete enemy.drainLoss;
      if (action === 'dive') enemy.flight = 'landed';
      if (enemy.grid) enemy.grid = gridMovement(enemy, action, movementPercent) ?? enemy.grid;
      // 감염체끼리의 근접 판정과 소환 공간은 기존 논리 좌표로만 계산한다.
      const distance = radius(enemy);
      const step = meterMovement(enemy, action, movementPercent);
      const remaining = Math.max(0, distance - step);
      const scale = distance > 0 ? remaining / distance : 0;
      enemy.position = { x: enemy.position.x * scale, z: enemy.position.z * scale };
      break;
    }
  }
  return { action, threat, events, decoyResult };
}

interface ProjectedAction {
  intent: string;
  tile: number;
  danger: boolean;
  unknown?: boolean;
  pulledTo?: number;
}

/** 사격 후 생존 대형의 복제본에서만 다음 두 행동을 실행한다. */
export function forecastActions(arena: Arena, enemies: readonly LabEnemy[], movementPercent = 100, hp = Infinity,
  poison = false, divisionQueue: readonly DivisionSpawn[] = [], decoys?: readonly Decoy[]) {
  const threats = new Map<string, { inTurns: 1 | 2; threat: AttackThreat }>();
  const steps = new Map<string, ProjectedAction[]>();
  const fatal = new Set<string>();
  const grid = !!enemies[0]?.grid;
  const formation = structuredClone(grid ? [...enemies] : enemies.filter(reserved));
  for (const inTurns of [1, 2] as const) {
    const pulls = new Map<string, number>();
    let hidden = false;
    for (const enemy of formation.filter(e => e.hp > 0 && !e.awaitingPlanning)) {
      if (hp <= 0) break;
      const before = { ...enemy };
      if (enemy.cocoon?.remaining === 1 && !enemy.cocoon.forced && !enemy.flash) {
        const actions = steps.get(enemy.id) ?? [];
        actions.push({ intent: enemyIntent(enemy), tile: playerDistance(enemy), danger: false, unknown: true });
        steps.set(enemy.id, actions);
        hidden = true;
        continue;
      }
      // 행동 전 고치의 남은 턴은 행동 후와 다르다.
      const intent = enemyIntent(enemy, movementPercent, nextAction(enemy, formation));
      const { action, threat, events, decoyResult } = act(arena, formation, enemy, true, movementPercent,
        undefined, inTurns === 1 ? decoys : undefined);
      for (const event of events) if (event.type === 'pull') {
        for (const id of event.targets) pulls.set(id, event.tile);
      }
      if (threat) {
        if (!threats.has(enemy.id)) {
          threats.set(enemy.id, { inTurns, threat });
          if (hp <= (threat.damage ?? Infinity)) fatal.add(enemy.id);
        }
        hp -= threat.damage ?? 0;
      }
      // 다음 행동 단계에만 참여하는 새끼·부활체에 이번 행동의 도착선을 만들지 않는다.
      if (enemy.grid && (inTurns === 1 || steps.has(enemy.id))) {
        const actions = steps.get(enemy.id) ?? [];
        const label = action === 'skipSummon' || action === 'flash' || action === 'decoy'
          ? enemyIntent(before, movementPercent, action)
          : decoyResult === 'threat' ? '근접 공격 유지' : decoyResult === 'special' ? intent + ' 유지'
          : decoyResult === 'outside' ? intent + ' · 범위 밖' : intent;
        actions.push({ intent: label, tile: enemy.grid.tile, danger: burstSacDanger(enemy) });
        steps.set(enemy.id, actions);
      }
    }
    // 후순위 날갯짓도 선행 개체의 이번 단계 최종 도착선에 반영한다.
    for (const [id, pulledTo] of pulls) {
      const step = steps.get(id)?.[inTurns - 1];
      const enemy = formation.find(e => e.id === id);
      if (step && enemy?.grid) Object.assign(step, { pulledTo, tile: enemy.grid.tile, danger: burstSacDanger(enemy) });
    }
    if (hidden) break;
    if (inTurns === 1) {
      if (poison) hp--;
      if (hp <= 0) break;
      formation.forEach(tickSlow);
      if (grid) beginPlanning({ arena, enemies: formation, divisionQueue: structuredClone([...divisionQueue]) });
      else formation.forEach(regenerate);
    }
  }
  return { threats, steps, fatal };
}

export function runThreatForecast(arena: Arena, enemies: readonly LabEnemy[], movementPercent = 100) {
  return forecastActions(arena, enemies, movementPercent).threats;
}
