import { seededRandom } from '../exploration/ExplorationRun';
import { DEFAULT_ARENA, type Archetype, type EnemySetup } from '../prototype/labArena';
import type { StagePreset } from '../prototype/labPresets';
import type { Round } from '../prototype/rules';
import type { Generation } from './ammoGeneration';

export const PACING_GENERATION = 'run-economy-pacing-v1';

export const LEGACY_TUNING = {
  capacityUpgrade: 3, normalCredits: 2, dangerCredits: 4, heal: 24, cacheHp: 15,
  shopHealPrice: 2, shopInjectorPrice: 2, shopCapacityPrice: 3, tradeRounds: 2,
  weights: { normal: 30, danger: 15, shop: 10, supply: 12, medical: 8, workshop: 8, lockedCache: 7, event: 10 },
  vehicleSearchHp: 9, collapseHp: 15, foundCredits: 2, baggagePacks: 2,
};

export const RUN_TUNING = {
  length: 18, hp: 100, capacity: 12, capacityUpgrade: 1,
  startingMap: 1, startingRope: 2, startingPack: 0, startingInjector: 0,
  normalCredits: 1, dangerCredits: 2, injectorHeal: 20, salePrice: 1,
  medical: { basicHp: 6, intensiveHp: 18, intensivePrice: 1 },
  prices: { ammo: 2, attachment: 4, map: 1, rope: 2, pack: 1 },
  startingAmmo: { reinforced: 2, split_round: 1, follow_up: 1 },
  twoChoices: 0.4,
  weights: { normal: 30, danger: 15, supply: 12, workshop: 4, lockedCache: 3, event: 18 },
  facilities: [
    { kind: 'medical', min: 4, max: 5 },
    { kind: 'shop', min: 6, max: 7 },
    { kind: 'medical', min: 9, max: 11 },
    { kind: 'shop', min: 12, max: 14 },
    { kind: 'medical', min: 16, max: 17 },
  ] as const,
  cacheCredits: 2, cacheHp: 30, passageCredits: 3,
  survivor: { rounds: 1, healingItems: 1, fallbackCredits: 1 },
  vehicleRarity: { common: 85, advanced: 15 },
  collapse: {
    common: { hp: 15, discovery: 0.8 },
    advanced: { hp: 35, discovery: 0.8, injuryChance: 0.2, injuryHp: 10 },
  },
  mysteriousInjector: { min: -30, max: 30 },
  keepsakeCredits: 1,
  ammoOffers: 3, ammoReward: 1, doubleAmmo: 2,
  gamblePrice: 1, gambleChance: 0.5,
};

export type OrdinaryKind = keyof typeof LEGACY_TUNING.weights;
export type NodeKind = OrdinaryKind | 'boss';
export const combatCredits = (version: Generation, dangerous: boolean) => {
  const tuning = version === 6 ? RUN_TUNING : LEGACY_TUNING;
  return dangerous ? tuning.dangerCredits : tuning.normalCredits;
};
export const donationRounds = (version: Generation) => version === 6 ? RUN_TUNING.survivor.rounds : LEGACY_TUNING.tradeRounds;

export const KIND_NAMES: Record<NodeKind, string> = {
  normal: '일반 교전', danger: '위험 교전', boss: '최종 보스', shop: '상점', supply: '보급소',
  medical: '의료소', workshop: '정비소', lockedCache: '잠긴 보급 창고', event: '이벤트',
};
const legacyEventNames = {
  survivor: '부상당한 생존자', vehicle: '버려진 군용 차량', merchant: '의문의 상인', collapse: '무너진 건물',
  lab: '버려진 연구소', keepsake: '생존자의 유품', tuner: '불법 개조 작업장', nest: '감염체 소굴',
  passage: '차단된 피난 통로', medkit: '오염된 응급함', baggage: '생존자의 짐', sealed: '봉인된 군용 상자',
};
export const EVENT_NAMES = { ...legacyEventNames, recoveredSurvivor: '건강한 생존자' };
export type EventId = keyof typeof EVENT_NAMES;
export const LEGACY_EVENT_IDS = Object.keys(legacyEventNames) as (keyof typeof legacyEventNames)[];
export interface RunNode {
  id: string;
  kind: NodeKind;
  name: string;
  stage?: StagePreset;
  ammo: Round[];
  offerSeed: string;
}

type Spawn = [type: Archetype, hp: number, x: number, z: number, overrides?: EnemySetup['overrides']];
function encounter(id: string, name: string, purpose: string, ...spawns: Spawn[]): StagePreset {
  const enemies = spawns.map(([archetype, hp, x, z, overrides], i): EnemySetup => ({
    id: 'e' + (i + 1), order: i + 1, archetype, hp, position: { x, z }, ...(overrides ? { overrides } : {}),
  }));
  return { version: 1, id, name, purpose, arena: { ...DEFAULT_ARENA }, seed: 0, enemies };
}
const singles = [
  encounter('service-door', '정비 통로', '잔존자가 닿기 전에 탄창의 끝 탄을 써 보세요.', ['remnant', 82, 0, 5]),
  encounter('springwell', '승강기 구덩이', '도약 준비를 보고 다음 탄창의 화력을 정하세요.', ['pouncer', 83, 0, 6]),
];
const introductions = [
  encounter('tank', '배수조', '파열낭 옆에 있는 잔존자를 함께 타격할 수 있습니다.', ['burstSac', 52, -1, 5], ['remnant', 68, 1, 5]),
  encounter('platform', '검문 승강장', '포격체가 조준하는 동안 화력을 모으세요.', ['artillery', 115, 0, 8, { preparation: 1 }]),
  encounter('ramp', '차량 경사로', '충각수가 준비하는 동안 연속 탄창을 시험하세요.', ['rambeast', 145, 0, 6]),
];
const middle = [
  encounter('wires', '끊어진 전선로', '두 표적 사이의 거리에 맞춰 발사 순서를 정하세요.', ['pouncer', 78, -1, 5], ['remnant', 98, 1, 6]),
  encounter('drums', '연료 집적소', '파열낭을 중심으로 모인 적에게 폭발을 연결하세요.', ['burstSac', 55, 0, 5], ['remnant', 90, -1.5, 5.6], ['remnant', 84, 1.5, 5.5]),
  encounter('canal', '유출 수로', '도약과 포격 중 먼저 끊을 행동을 고르세요.', ['pouncer', 80, -2, 5], ['artillery', 112, 2.3, 8, { preparation: 2 }]),
  encounter('nursery', '부화실', '무덤어미를 처치하면 소환된 새끼가 함께 쓰러집니다.', ['broodmother', 202, 0, 7]),
  encounter('axle', '폐차 차고', '충각수 뒤의 잔존자는 다음 표적으로 자동 전환됩니다.', ['rambeast', 137, 0, 4.5], ['remnant', 70, 2.2, 5.5]),
];
const late = [
  encounter('vault', '격납고 입구', '밀집한 파열낭을 이용해 충각수를 노리세요.', ['burstSac', 61, 0, 4.4], ['rambeast', 180, -1.8, 5], ['pouncer', 92, 1.5, 5]),
  encounter('silo', '분리 저장고', '멀리 떨어진 포격체와 가까운 도약수의 예고를 비교하세요.', ['artillery', 141, -3, 8], ['pouncer', 102, 2, 5.3], ['remnant', 60, 0, 5]),
  encounter('brood', '수문 배양실', '무덤어미와 파열낭이 함께 있는 전장입니다.', ['burstSac', 56, -1.8, 5.5], ['broodmother', 239, 0, 5.3]),
  encounter('junction', '방폭 격벽', '양쪽의 충각수가 번갈아 압박합니다.', ['rambeast', 166, -1.2, 4.4], ['rambeast', 152, 1.2, 7]),
];
const danger = [
  encounter('nest', '위험 구역 · 산란장', '포격을 차단하거나 무덤어미부터 제거할 수 있습니다.', ['artillery', 139, -1.7, 7], ['broodmother', 249, 0.7, 6.5]),
  encounter('furnace', '위험 구역 · 소각로', '세 방향의 접근 중 파열 연쇄를 시작할 위치를 고르세요.', ['burstSac', 63, 0, 4], ['rambeast', 168, -1.8, 4.6], ['pouncer', 109, 1.6, 4.5], ['remnant', 66, 0, 6]),
  encounter('bunker', '위험 구역 · 참호', '도약과 돌진의 도달 시점 사이에 포격체가 조준합니다.', ['rambeast', 169, -1, 6.4], ['artillery', 145, 3.3, 6], ['pouncer', 111, 0.8, 5.6]),
];
const crossfire = encounter('relay-crossfire', '중계기 통로', '가까운 잔존자가 접근하는 동안 먼 포격체가 조준합니다.',
  ['remnant', 74, 0, 2.1], ['artillery', 62, 3, 7.2, { preparation: 1 }], ['pouncer', 108, -2, 7]);
const cluster = encounter('valve-cluster', '밸브 제어실', '도약수와 포격체가 파열낭 주변에 모여 있습니다.',
  ['burstSac', 53, 0, 5.8], ['artillery', 125, -1.5, 6.8, { preparation: 1 }],
  ['remnant', 94, 1.3, 6.2], ['pouncer', 100, 0.3, 8.1]);
const boss = encounter('extraction-gate', '탈출 수문 · 성채수', '성채수 체력 50%부터 원거리 충격파를 준비합니다.',
  ['colossus', 460, 0, 8], ['burstSac', 68, -2.2, 8], ['artillery', 112, 2.4, 8.5]);

export const RUN_ENCOUNTERS = [...singles, ...introductions, ...middle, crossfire, ...late, cluster, ...danger, boss];
const tracks: Round[][] = [
  ['wounding_round', 'serrated_round', 'split_round', 'wedge_round', 'echo_round', 'convergence_round'],
  ['conduit_round', 'pulse_round', 'follow_up', 'pursuit_round', 'vulnerability', 'pain'],
  ['explosive', 'highExplosive', 'dispersal', 'residual', 'stickyCharge', 'copy'],
  ['reinforced', 'finisher', 'execution', 'mixed', 'resonance', 'copy'],
];
export function shuffle<T>(values: readonly T[], random: () => number): T[] {
  const items = [...values];
  for (let i = items.length - 1; i > 0; i--) {
    const index = Math.floor(random() * (i + 1));
    [items[i], items[index]] = [items[index]!, items[i]!];
  }
  return items;
}

export function drawKind(random: () => number, excluded: readonly NodeKind[], eventsAvailable: boolean, version: Generation) {
  const weights: Partial<Record<OrdinaryKind, number>> = version === 6 ? RUN_TUNING.weights : LEGACY_TUNING.weights;
  const pool = (Object.keys(weights) as OrdinaryKind[]).filter(k => !excluded.includes(k) && (eventsAvailable || k !== 'event'));
  let roll = random() * pool.reduce((sum, k) => sum + weights[k]!, 0);
  return pool.find(k => (roll -= weights[k]!) < 0) ?? pool.at(-1);
}

/** 32비트 난수에서 나머지 연산의 편향을 제거한다. */
export function randomInteger(random: () => number, min: number, max: number) {
  const size = max - min + 1;
  const space = 2 ** 32;
  const limit = space - space % size;
  let value: number;
  do { value = Math.floor(random() * space); } while (value >= limit);
  return min + value % size;
}

export function makeNode(seed: string, depth: number, id: string, kind: NodeKind, previous: RunNode[][]): RunNode {
  const random = seededRandom(seed + ':node:' + id);
  const pool = kind === 'danger' ? danger : depth === 1 ? singles : depth <= 4 ? introductions : depth < 12 ? middle : late;
  let stage: StagePreset | undefined;
  if (kind === 'boss') stage = boss;
  else if (kind === 'normal' || kind === 'danger') {
    const last = new Map<string, number>();
    previous.forEach((row, index) => row.forEach(n => { if (n.stage) last.set(n.stage.id, index + 1); }));
    stage = shuffle(pool, random).sort((a, b) => (last.get(a.id) ?? 0) - (last.get(b.id) ?? 0))[0];
    if (kind === 'normal' && depth === 9) stage = crossfire;
    if (kind === 'normal' && depth === 15) stage = cluster;
  }
  const candidates = depth === 1 ? shuffle<Round>(['wounding_round', 'conduit_round', 'explosive'], random)
    : shuffle(tracks, random).map(track => shuffle(track, random)[0]!);
  return { id, kind, name: stage?.name ?? KIND_NAMES[kind], ...(stage && { stage }),
    ammo: [...new Set(candidates)], offerSeed: seed + ':goods:' + id };
}

export function generateRoute(seed: string, version: Generation = 6): RunNode[][] {
  const scheduled = new Map<number, NodeKind>();
  if (version === 6) {
    for (const { kind, min, max } of RUN_TUNING.facilities) {
      scheduled.set(randomInteger(seededRandom(seed + ':facility:' + kind + ':' + min), min, max), kind);
    }
  }
  const route: RunNode[][] = [];
  for (let depth = 1; depth <= RUN_TUNING.length; depth++) {
    const random = seededRandom(seed + ':fork:' + depth);
    const kinds: NodeKind[] = [];
    if (depth === RUN_TUNING.length) kinds.push('boss');
    else {
      const sizeRoll = version === 6 ? seededRandom(seed + ':junction-size:' + depth) : random;
      const count = sizeRoll() < RUN_TUNING.twoChoices ? 2 : 3;
      const facility = scheduled.get(depth);
      if (facility) kinds.push(facility);
      while (kinds.length < count) kinds.push(drawKind(random, kinds, true, version)!);
    }
    const order = version === 6 ? seededRandom(seed + ':slot-order:' + depth) : random;
    route.push(shuffle(kinds, order).map((kind, slot) => makeNode(seed, depth, depth + '-' + (slot + 1), kind, route)));
  }
  return route;
}
