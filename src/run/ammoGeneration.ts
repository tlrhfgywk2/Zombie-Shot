import { seededRandom } from '../exploration/ExplorationRun';
import { isV24OrLater, isV18OrLater, isV17OrLater, isV13OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import { knownAmmo, shockAmmo, isRoundForEra, isRound, isSupport, type Round, type SupportRound } from '../prototype/ammoCatalog';
import type { AmmoStock } from '../prototype/labStock';
import { shuffle } from './random';

export type Generation = 4 | 5 | 6;
// 셔플 입력 순서까지 저장 형식의 일부다.
export const classicRounds: readonly Round[] = Object.freeze([
  'reinforced', 'follow_up', 'finisher', 'execution', 'vulnerability', 'pain',
  'resonance', 'mixed', 'copy', 'wounding_round', 'serrated_round', 'split_round',
  'pursuit_round', 'echo_round', 'conduit_round', 'pulse_round', 'wedge_round', 'convergence_round',
  'explosive', 'highExplosive', 'stickyCharge', 'dispersal', 'residual',
]);
export const expandedRounds: readonly Round[] = Object.freeze([...classicRounds,
  'vent_round', 'bequest_round', 'relay_round', 'transmute_round', 'fork_round',
  'linked_round', 'amplify_round', 'lead_round', 'repeat_round', 'overheat_round',
  'terminal_round', 'insulate_round', 'heat_charge_round', 'preserve_round', 'bank_round',
  'conduct_round',
]);
const v16Rounds: readonly Round[] = Object.freeze(expandedRounds.filter(r => isRoundForEra(r, 'v16')));
const v17Rounds: readonly Round[] = Object.freeze([...v16Rounds, ...Object.keys(shockAmmo).filter(r => isRoundForEra(r, 'v17'))]);
const v23Rounds = Object.freeze(v17Rounds.filter(r => isRoundForEra(r, 'v23')));
const v26Rounds = Object.freeze(v23Rounds.filter(isRound));
export const currentRounds: readonly Round[] = Object.freeze([...v26Rounds, 'stop', 'lure']);
const v12Rounds = expandedRounds.filter(r => isRoundForEra(r, 'v12'));
export const roundsForEra = (era: BalanceEra, version = 28) => isV24OrLater(era) ? (version >= 27 ? currentRounds : v26Rounds) : isV18OrLater(era) ? v23Rounds : isV17OrLater(era) ? v17Rounds : isV13OrLater(era) ? v16Rounds : era === 'v12' ? v12Rounds : expandedRounds;
export const catalogFor = (version: Generation) => version === 4 ? classicRounds : expandedRounds;

export function usableSupport(round: SupportRound, owned: AmmoStock, historical = false, era: BalanceEra = 'current') {
  switch (round) {
    case 'amplify_round': return !isV24OrLater(era) && roundsForEra(era).some(id => {
      const d = knownAmmo[id];
      return !!owned[id] && ('wound' in d || ('stack' in d && d.stack > 0));
    });
    case 'terminal_round': return !historical || !!owned.finisher;
    case 'preserve_round': return roundsForEra(era).some(id => !isSupport(id) && !!owned[id]);
    default: return true; // 기본 표준탄으로 발열·직접 타격·선행 공격 조건을 달성할 수 있다.
  }
}

export function sampleRounds(seed: string, pool: readonly Round[], reserve?: AmmoStock) {
  const shuffled = shuffle(pool, seededRandom(seed));
  const firstSupport = shuffled.find(r => isSupport(r) && (!reserve || usableSupport(r, reserve, true, 'v11')));
  if (reserve && firstSupport) return [...shuffled.filter(r => !isSupport(r)).slice(0, 2), firstSupport];
  return shuffled.filter(r => !isSupport(r) || r === firstSupport).slice(0, 3);
}
