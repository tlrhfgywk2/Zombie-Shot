import { isV16OrLater } from '../data/previousAttachmentBalance';
import { enemyStats, planarDistance, type EnemySetup } from './labArena';
import type { LabEnemy } from './labMonsters';
import type { BalanceEra } from '../data/previousAttachmentBalance';

export const MUTATION_TUNING = {
  growth: 25, shield: 8, regeneration: 5, hive: 15, absorption: 20, share: 25,
  childHp: 12, childStep: 0.65, frenzy: 8, coldCooling: 25, coldHp: 10, acceleration: 15,
} as const;
const T = MUTATION_TUNING;

export const MUTATIONS = {
  overgrowth: { name: '과잉 성장', detail: `등장 시 최대 체력 +${T.growth}%. 남은 체력 비율 유지` },
  carapace: { name: '경화', detail: `보호막 ${T.shield}. 감염체 행동 단계 종료 시 보호막을 완전히 회복합니다.` },
  regeneration: { name: '재생', detail: `적 행동 종료 시 생존자마다 최대 체력의 ${T.regeneration}% 회복` },
  undying: { name: '불사', detail: '첫 사망 후 다음 사격 준비 때 체력 1로 한 번 부활' },
  hiveMind: { name: '군체 의식', detail: `다른 적이 실제로 죽을 때마다 기본 이동 거리 +${T.hive}% 누적` },
  absorption: { name: '영양 흡수', detail: `사망 지점에 가장 가까운 생존자가 자기 최대 체력의 ${T.absorption}% 회복` },
  symbiosis: { name: '공생', detail: `직접 타격 피해의 ${T.share}%를 가장 가까운 다른 적이 분담 (내림)` },
  division: { name: '분열', detail: `초기 적의 첫 사망 시 소형 잔존자 1마리 등장. 기본 체력 ${T.childHp}, 이동 ${T.childStep} m` },
  frenzy: { name: '광란', detail: `잃은 체력 비율의 제곱에 따라 이동 최대 +${T.frenzy}%` },
  lowTemperature: { name: '저온 지대', detail: `턴 종료 시 총기 냉각량 +${T.coldCooling}%, 감염체 최대 체력 +${T.coldHp}%.` },
  acceleration: { name: '가속 변이', detail: `접근·도약·돌진·강습 이동 거리 +${T.acceleration}%` },
} as const;
export type MutationId = keyof typeof MUTATIONS;
const gridDetails: Partial<Record<MutationId, string>> = {
  acceleration: `기동력 +${T.acceleration}%`,
  hiveMind: `다른 감염체 사망 시 기동력 +${T.hive}% 누적`,
  frenzy: `잃은 체력 비율의 제곱에 비례해 기동력 최대 +${T.frenzy}% (체력 절반이면 +2%)`,
  division: '초기 감염체의 첫 사망 시 소형 잔존자 1마리 생성',
  undying: '첫 사망 후 다음 사격 준비 때 체력 1, 보호막 0으로 한 번 부활',
  lowTemperature: `감염체 최대 체력 +${T.coldHp}% · 턴 종료 냉각량 +${T.coldCooling}%`,
};
export function mutationDescription(id: MutationId, era: BalanceEra, grid = false) {
  const detail = grid && gridDetails[id];
  if (detail) return { ...MUTATIONS[id], detail };
  return id === 'hiveMind' && !isV16OrLater(era)
    ? { ...MUTATIONS.hiveMind, detail: '다른 적이 죽을 때마다 이동과 원거리 피해 +10% 누적' } : MUTATIONS[id];
}
export const mutationIds = Object.keys(MUTATIONS) as MutationId[];

/** 단독 적의 분열체는 원본이 부활해야 함께 존재할 수 있다. 포격체 자체는 이동하지 않는다. */
export function compatibleMutations(roster: readonly EnemySetup[], ids: readonly MutationId[]) {
  const divides = ids.includes('division');
  const group = roster.length > 1 || roster.some(e => e.archetype === 'broodmother') || (divides && ids.includes('undying'));
  const mobile = divides || roster.some(e => {
    const stats = enemyStats(e);
    return e.archetype === 'broodmother' || (e.archetype !== 'artillery' &&
      (e.archetype === 'pouncer' ? stats.advance > 0 : stats.approach > 0));
  });
  return new Set(ids).size === ids.length && ids.every(id => {
    switch (id) {
      case 'symbiosis': case 'hiveMind': case 'absorption': return group;
      case 'acceleration': case 'frenzy': return mobile;
      default: return Object.hasOwn(MUTATIONS, id);
    }
  });
}

export function spawnVitals(spec: EnemySetup, ids: readonly MutationId[]) {
  const hpBonus = (ids.includes('overgrowth') ? T.growth : 0) + (ids.includes('lowTemperature') ? T.coldHp : 0);
  const maxHp = hpBonus ? Math.max(1, Math.round(spec.hp * (100 + hpBonus) / 100)) : spec.hp;
  const hp = spec.initialHp === undefined ? maxHp : Math.max(1, Math.round(maxHp * spec.initialHp / spec.hp));
  const maxShield = ids.includes('carapace') ? T.shield : 0;
  return { maxHp, hp, maxShield, shield: maxShield };
}

export function nearestLiving(others: readonly LabEnemy[], origin: LabEnemy) {
  return others.filter(e => e.hp > 0 && e.id !== origin.id).sort((a, b) =>
    planarDistance(a.position, origin.position) - planarDistance(b.position, origin.position)
      || a.order - b.order || a.id.localeCompare(b.id))[0];
}

function heal(enemy: LabEnemy, percent: number) {
  if (enemy.hp > 0) enemy.hp = Math.min(enemy.maxHp, enemy.hp + Math.round(enemy.maxHp * percent / 100));
}

export function onRealDeath(dead: LabEnemy, survivors: readonly LabEnemy[]) {
  if (dead.mutations.includes('hiveMind')) for (const other of survivors) other.hiveStacks++;
  if (dead.mutations.includes('absorption')) {
    const nearest = nearestLiving(survivors, dead);
    if (nearest) heal(nearest, T.absorption);
  }
  if (dead.mutations.includes('undying') && !dead.revivalSpent) {
    dead.revivalSpent = true;
    dead.revivalPending = true;
  }
  if (dead.mutations.includes('division') && dead.origin === 'initial' && !dead.splitSpent) {
    dead.splitSpent = true;
    return true;
  }
  return false;
}

export function regenerate(enemy: LabEnemy) {
  if (enemy.mutations.includes('regeneration')) heal(enemy, T.regeneration);
}

export function movementDistance(enemy: LabEnemy, base: number) {
  const acceleration = enemy.mutations.includes('acceleration') ? T.acceleration : 0;
  const frenzy = enemy.mutations.includes('frenzy') ? T.frenzy * (1 - enemy.hp / enemy.maxHp) ** 2 : 0;
  const bonus = acceleration + (isV16OrLater(enemy.era) ? T.hive : 10) * enemy.hiveStacks + frenzy;
  return bonus === 0 ? base : base * (100 + bonus) / 100;
}

export const rangedDamage = (enemy: LabEnemy, base: number) => isV16OrLater(enemy.era) ? base : Math.round(base * (100 + 10 * enemy.hiveStacks) / 100);
export function restoreShield(enemy: LabEnemy) {
  if (enemy.hp <= 0 || enemy.revivalPending || enemy.shield >= enemy.maxShield) return 0;
  const restored = enemy.maxShield - enemy.shield;
  enemy.shield = enemy.maxShield;
  return restored;
}

export const mutationCooling = (amount: number, heat: number, ids: readonly MutationId[]) =>
  ids.includes('lowTemperature') ? Math.min(heat, Math.max(0, amount * (1 + T.coldCooling / 100))) : amount;
