import type { AttachmentId, LoadoutSnapshot } from '../data/attachmentDefinitions';
import { ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import { DEFAULT_ARENA, enemyStats, type Archetype, type Arena, type EnemySetup } from './labArena';
import { ammo, isRound, type Round } from './rules';

export interface StagePreset {
  version: 1;
  id: string;
  name: string;
  purpose: string;
  seed: number;
  arena: Arena;
  enemies: EnemySetup[];
  initialHeat?: number;
}
export interface BuildPreset {
  version: 1;
  id: string;
  name: string;
  purpose: string;
  weapon: 'p220';
  ownedAmmo: Partial<Record<Round, number>>;
  attachments: LoadoutSnapshot;
  magazine: Round[];
  recipes?: Round[][];
}
export interface ScenarioPreset {
  version: 1;
  id: string;
  stageId: string;
  buildId: string;
  alternatives: string[];
  difficulty: string;
}
export interface LabSetup {
  version: 1;
  stage: StagePreset;
  build: BuildPreset;
  targetId?: string;
}
function deepFreeze<T>(value: T): T {
  if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}
function build(id: string, name: string, purpose: string, magazine: Round[], ownedAmmo: BuildPreset['ownedAmmo'],
  items: [AttachmentId?, AttachmentId?, AttachmentId?, AttachmentId?, AttachmentId?, AttachmentId?], recipes?: Round[][]): BuildPreset {
  const attachments: LoadoutSnapshot = {};
  ATTACHMENT_SLOT_ORDER.forEach((slot, i) => { const item = items[i]; if (item) attachments[slot] = item; });
  return { version: 1, id, name, purpose, weapon: 'p220', magazine, ownedAmmo, attachments, ...(recipes && { recipes }) };
}
export const BUILDS: readonly BuildPreset[] = deepFreeze([
  build('B0', '표준 대조군', '표준탄 네 발의 기준 피해', ['standard', 'standard', 'standard', 'standard'], {}, []),
  build('B1', '취약·후속 연쇄', '취약한 적에 대한 약점탄과 후속 피해 비교', ['vulnerability', 'reinforced', 'pain', 'follow_up', 'finisher'],
    { vulnerability: 4, reinforced: 4, pain: 4, follow_up: 4, finisher: 4 },
    ['extendedBarrel', 'muzzleBrake', 'extendedMagazine', 'pistolScope', 'highPowerLaserSight']),
  build('B2', '상처·다단 집중', '상처와 다단 타격의 연계', ['serrated_round', 'split_round', 'wounding_round', 'split_round', 'follow_up'],
    { serrated_round: 4, split_round: 8, wounding_round: 4, follow_up: 4 },
    ['matchBarrel', 'compensator', 'extendedMagazine', 'reflexSight', 'tacticalFlashlight']),
  build('B3', '연속 사격', '탄종이 이어지는 구간과 표적 전환 비교', ['reinforced', 'split_round', 'split_round', 'follow_up', 'copy'],
    { reinforced: 6, split_round: 12, follow_up: 6, copy: 6 },
    ['heavyBarrel', 'muzzleBrake', 'extendedMagazine', 'pistolScope', 'tacticalFlashlight', 'texturedGrip']),
  build('B4', '반복 기폭', '폭발탄과 분열탄을 교차해 전장의 모든 생존 감염체를 타격한다.', ['explosive', 'split_round', 'explosive', 'split_round', 'explosive'],
    { explosive: 12, split_round: 8 }, ['matchBarrel', 'compensator', 'extendedMagazine', 'reflexSight', 'highIntensityFlashlight']),
  build('B5', '공간 확산', '모든 생존 감염체에 폭발치를 쌓고 표준탄으로 기폭한다.', ['dispersal', 'highExplosive', 'dispersal', 'split_round', 'standard'],
    { dispersal: 6, highExplosive: 3, split_round: 3 }, ['matchBarrel', 'compensator', 'extendedMagazine', 'reflexSight', 'highIntensityFlashlight']),
  build('B6', '압축 삼연발', '첫 탄과 끝 탄의 화력을 후속탄과 조합', ['reinforced', 'follow_up', 'finisher'],
    { reinforced: 4, follow_up: 4, finisher: 4 }, ['extendedBarrel', 'linearCompensator', 'lightweightMagazine', 'openingSight', undefined]),
  build('B7', '홀수와 짝수', '다단 타격과 장전 위치 비교', ['wounding_round', 'split_round', 'lead_round', 'split_round', 'copy'],
    { wounding_round: 4, split_round: 8, lead_round: 4, copy: 4 },
    ['matchBarrel', 'compensator', 'extendedMagazine', 'pistolScope', 'tacticalFlashlight', 'heavyGrip']),
  build('B8', '취약·처형', '약점탄과 후속타로 체력을 낮추고 처형', ['vulnerability', 'pain', 'follow_up', 'execution'],
    { vulnerability: 4, pain: 4, follow_up: 4, execution: 4 }, ['extendedBarrel', 'linearCompensator', undefined, 'microRedDot', 'laserSight']),
  build('B9', '대형 표적 지속전', '장기전의 상처와 열 관찰', ['serrated_round', 'serrated_round', 'split_round', 'split_round', 'follow_up'],
    { serrated_round: 20, split_round: 20, follow_up: 10 },
    ['matchBarrel', 'compensator', 'extendedMagazine', 'pistolScope', 'focusedFlashlight', 'texturedGrip']),
  build('B10', '중첩 증폭과 상처 전환', '상처 6을 12로 늘린 뒤 일부를 폭발치로 바꾼다.', ['amplify_round', 'serrated_round', 'transmute_round', 'split_round'],
    { amplify_round: 2, serrated_round: 2, transmute_round: 2, split_round: 2 }, []),
  build('B11', '지원과 타격', '지원탄과 다단 타격의 순서 비교', ['lead_round', 'split_round', 'standard', 'finisher'],
    { lead_round: 2, split_round: 2, finisher: 2 },
    [undefined, undefined, undefined, undefined, undefined, 'tacticalGrip']),
  build('B12', '열 소모와 축열', '발열을 두 배로 늘리고 열을 소비한 뒤 냉각을 막는다.', ['overheat_round', 'standard', 'vent_round', 'insulate_round'],
    { overheat_round: 2, vent_round: 2, insulate_round: 2 }, [], [['overheat_round', 'vent_round', 'standard', 'insulate_round']]),
  build('B13', '과열과 방열', '발열을 쌓고 방열탄으로 열을 직접 피해로 바꾼다.', ['overheat_round', 'split_round', 'standard', 'vent_round'],
    { overheat_round: 2, split_round: 2, vent_round: 2 }, ['lightweightBarrel', 'muzzleBrake']),
  build('B14', '종결과 보존', '마지막에 장전한 종결탄을 보존해 다음 탄창에서도 사용한다.', ['standard', 'standard', 'preserve_round', 'finisher'],
    { preserve_round: 1, finisher: 1 }, [], [['standard', 'standard', 'standard', 'finisher']]),
  build('B15', '상처와 취약', '상처 감소와 취약 지속시간 비교', ['serrated_round', 'reinforced', 'vulnerability', 'follow_up'],
    { serrated_round: 2, reinforced: 2, vulnerability: 2, follow_up: 2 },
    [undefined, undefined, undefined, undefined, 'tacticalFlashlight']),
  build('B16', '확산과 취약', '같은 배열을 밀집 전장과 산개 전장에서 비교한다.', ['vulnerability', 'dispersal', 'split_round', 'standard'],
    { dispersal: 2, vulnerability: 2, split_round: 2 },
    [undefined, undefined, undefined, undefined, 'highIntensityFlashlight']),
  build('B17', '공격 전용 비교', '지원 슬롯을 모두 공격에 사용한다.', ['standard', 'reinforced', 'split_round', 'vent_round'],
    { reinforced: 2, split_round: 2, vent_round: 2 }, []),
  build('B18', '총기 충격', '축전탄을 마지막에 놓고 다음 턴에 방출할 탄을 고른다.',
    ['shock_round', 'pulse_shock_round', 'copy', 'standard'],
    { shock_round: 8, pulse_shock_round: 8, reserve_shock_round: 8, copy: 4, insulate_round: 4, vulnerability: 4, split_round: 4 }, [],
    [['shock_round', 'copy', 'standard', 'reserve_shock_round'], ['shock_round', 'insulate_round', 'vulnerability', 'reserve_shock_round']]),
]);
function enemy(order: number, archetype: Archetype, hp: number, x: number, z: number, ownerId?: string): EnemySetup {
  return { id: 'e' + order, order, archetype, hp, position: { x, z }, ...(ownerId ? { ownerId } : {}) };
}
function stage(id: string, name: string, purpose: string, enemies: EnemySetup[], seed = Number(id.slice(1))): StagePreset {
  return { version: 1, id, name, purpose, seed, arena: { ...DEFAULT_ARENA }, enemies };
}
const cluster = [enemy(1, 'burstSac', 45, 0, 9), enemy(2, 'remnant', 60, -1.2, 9.5), enemy(3, 'remnant', 90, 1.25, 9.6)];
// Separate the flanks along arcs about the player. Each actor's distance and contact timing stay identical.
const spread = cluster.map(e => {
  const x = Math.sign(e.position.x) * 5;
  const z = Math.sqrt(e.position.x ** 2 + e.position.z ** 2 - x ** 2);
  return { ...e, position: { x, z } };
});
export const STAGES: readonly StagePreset[] = deepFreeze([
  stage('T01', '단일 표적', '표준탄의 한 탄창 피해를 비교한다.', [enemy(1, 'remnant', 120, 0, 8)]),
  stage('T02', '자동 표적 전환', '처치 직후 다음 탄이 어느 적에게 가는지 확인한다.', [
    enemy(1, 'remnant', 50, -2.8, 7), enemy(2, 'remnant', 50, 0, 9), enemy(3, 'remnant', 50, 2.8, 11)]),
  stage('T03', '도약 준비', '잔존자를 공격하는 동안 도약수가 몸을 낮춘다.', [
    enemy(1, 'remnant', 90, -2, 8), enemy(2, 'pouncer', 60, 2, 9)]),
  stage('T04', '무거운 충각', '버티는 충각수에게 취약·후속 연쇄를 반복한다.', [enemy(1, 'rambeast', 325, 0, 10)]),
  stage('T05', '밀집한 무리', '기폭으로 전장의 모든 생존 감염체를 타격한다.', cluster),
  stage('T06', '흩어진 무리', '같은 적을 멀리 배치해 전장 전체 기폭을 비교한다.', spread, 5),
  stage('T07', '포격 예고', '충전 중인 포격체가 발사하기 전에 처치한다.', [
    enemy(1, 'remnant', 70, -2.3, 8), enemy(2, 'artillery', 100, 2, 10)]),
  stage('T08', '무덤어미 집중', '새끼를 거느리는 무덤어미 본체를 겨눈다.', [enemy(1, 'broodmother', 350, 0, 9)]),
  stage('T09', '파열과 소환', '파열낭이 가까워지기 전에 처치하고 어미를 집중 공격한다.', [
    enemy(1, 'burstSac', 40, -1.8, 9), enemy(2, 'broodmother', 300, 0, 9), enemy(3, 'remnant', 35, 0.25, 10.8, 'e2')]),
  stage('T10', '네 마리 혼성전', '접근 속도가 다른 네 적을 상대한다.', [
    enemy(1, 'pouncer', 60, -3.6, 10), enemy(2, 'rambeast', 250, -1, 12), enemy(3, 'remnant', 50, 1.8, 10), enemy(4, 'remnant', 50, 4.2, 11)]),
  stage('T11', '성채수 2,000 HP', '지속 피해와 유한 탄약을 측정하는 대형 표적 시험.', [enemy(1, 'colossus', 2000, 0, 13)]),
  stage('T12', '가득 찬 소환 자리', '네 자리가 찼을 때의 소환 시도와 어미 처치 후 남는 새끼를 확인한다.', [
    enemy(1, 'broodmother', 350, 0, 10), enemy(2, 'remnant', 35, -2, 10, 'e1'), enemy(3, 'remnant', 35, 2, 10, 'e1'), enemy(4, 'remnant', 35, 0.5, 12, 'e1')]),
]);
function scenario(id: string, buildId: string, difficulty: string, alternatives: string[] = []): ScenarioPreset {
  return { version: 1, id, stageId: id, buildId, alternatives, difficulty };
}
export const SCENARIOS: readonly ScenarioPreset[] = deepFreeze([
  scenario('T01', 'B0', '입문', ['B10', 'B11', 'B13', 'B14', 'B17', 'B18']), scenario('T02', 'B6', '입문', ['B15']), scenario('T03', 'B6', '표준', ['B8']),
  scenario('T04', 'B1', '표준'), scenario('T05', 'B5', '표준', ['B16', 'B12', 'B15']), scenario('T06', 'B5', '배치 비교'),
  scenario('T07', 'B6', '표준'), scenario('T08', 'B1', '압박', ['B2']), scenario('T09', 'B4', '압박'),
  scenario('T10', 'B3', '압박', ['B18']), scenario('T11', 'B9', '지속전 시험'), scenario('T12', 'B2', '소환 시험', ['B7']),
]);

// Compare the effective authored values. JSON property order, redundant zero stock and
// explicit defaults do not change a fixture. Display text and the player's target are editable.
function fixtureSignature(stage: StagePreset, build: BuildPreset): string {
  const arena = stage.arena;
  const enemies = [...stage.enemies].sort((a,b) => a.order-b.order).map(e => {
    const stats = enemyStats(e);
    return [e.id, e.order, e.archetype, e.ownerId ?? null, e.position.x, e.position.z, e.hp,
      e.initialHp ?? e.hp, e.initialVulnerability ?? 0, e.initialExplosion ?? 0,
      stats.approach, stats.advance, stats.preparation, stats.summonHp, stats.burstDamage, stats.burstRadius];
  });
  const quantities = Object.keys(ammo).filter(isRound).map(r => build.ownedAmmo[r] ?? 0);
  return JSON.stringify([stage.id, stage.seed, stage.initialHeat ?? 0, arena.halfWidth, arena.depth, arena.neighborRadius, enemies,
    build.id, build.weapon, quantities, ATTACHMENT_SLOT_ORDER.map(slot => build.attachments[slot] ?? null), build.magazine, build.recipes ?? [], build.attachments.levels ?? {}]);
}
const recommendedSignatures = new Map(SCENARIOS.map(s => {
  const stage = STAGES.find(stage => stage.id === s.stageId)!;
  const build = BUILDS.find(build => build.id === s.buildId)!;
  return [s.id, fixtureSignature(stage, build)];
}));
export function matchesRecommendation(setup: LabSetup, scenario: ScenarioPreset): boolean {
  return recommendedSignatures.get(scenario.id) === fixtureSignature(setup.stage, setup.build);
}
