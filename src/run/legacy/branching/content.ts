import { seededRandom } from '../../../exploration/ExplorationRun';
import { historicalStage, singles, introductions, middle as mid, late as end, danger as hard, crossfire, cluster, boss,
  RUN_ENCOUNTERS as stages } from '../../encounters';
const middle = mid.map(historicalStage);
const late = end.map(historicalStage);
const danger = hard.map(historicalStage);
export const RUN_ENCOUNTERS = stages.map(historicalStage);
import { shuffle } from '../../random';
export { shuffle } from '../../random';
import type { StagePreset } from '../../../prototype/labPresets';
import type { Round } from '../../../prototype/rules';
import type { Generation } from '../../ammoGeneration';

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

const tracks: Round[][] = [
  ['wounding_round', 'serrated_round', 'split_round', 'wedge_round', 'echo_round', 'convergence_round'],
  ['conduit_round', 'pulse_round', 'follow_up', 'pursuit_round', 'vulnerability', 'pain'],
  ['explosive', 'highExplosive', 'dispersal', 'residual', 'stickyCharge', 'copy'],
  ['reinforced', 'finisher', 'execution', 'mixed', 'resonance', 'copy'],
];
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
