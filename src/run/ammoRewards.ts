import { D } from './operation';
import type { BalanceEra } from '../data/previousAttachmentBalance';
import { seededRandom } from '../exploration/ExplorationRun';
import { isSupport, type Round } from '../prototype/ammoCatalog';
import { roundsForEra, usableSupport } from './ammoGeneration';
import { synergyScores } from './ammoSynergy';
import { RUN_TUNING, type RunEncounter } from './content';
import type { CarriedGear } from './inventory';
import { shuffle } from './random';

export function rewardPool(bag: CarriedGear, era: BalanceEra = 'current') {
  const scores = synergyScores(bag, era);
  return roundsForEra(era, bag.version).filter(r => !isSupport(r) || usableSupport(r, bag.ownedAmmo, false, era))
    .map(round => ({ round, score: scores.get(round) ?? 0 }));
}

// 앞 두 칸의 난수 소비와 추첨 구간은 점수와 무관하다.
export function drawReward(pool: ReturnType<typeof rewardPool>, kind: 'normal' | 'danger', random: () => number) {
  const left = [...pool];
  const uniform = () => left.splice(Math.floor(random() * left.length), 1)[0]!.round;
  const first = uniform(), second = uniform();
  const weights = left.map(({ score }) => 1 + RUN_TUNING.rewardStrength[kind] * score);
  let roll = random() * weights.reduce((a, b) => a + b, 0);
  const index = weights.findIndex(weight => (roll -= weight) < 0);
  return [first, second, left.at(index)!.round];
}

export function ammoReward(seed: string, encounter: RunEncounter, bag: CarriedGear, era: BalanceEra = 'current'): Round[] {
  if (encounter.kind === 'elite' || encounter.kind === 'boss' || encounter.kind === 'anomaly' || (encounter.generation && encounter.kind !== 'danger')) return [];
  const key = encounter.generation === D ? JSON.stringify([D,seed,encounter.id,'reward']) : seed + ':ammo-reward:' + encounter.id;
  const rounds = drawReward(rewardPool(bag, era), encounter.kind, seededRandom(key));
  return shuffle(rounds, seededRandom(key + ':display'));
}
