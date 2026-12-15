import { magazineMovementPercent } from '../prototype/attachmentEffects';
import { EXPLOSION_BALANCE } from '../prototype/combatBalance';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { AttachmentId, LoadoutSnapshot } from '../data/attachmentDefinitions';
import { arenaNeighbors } from '../prototype/labArena';
import { type LabEncounter } from '../prototype/labEncounter';
import { enemyThreat } from '../prototype/labMonsters';
import { availableAmmo, type AmmoStock } from '../prototype/labStock';
import type { Round } from '../prototype/rules';

export const policyNames = {
  direct: '단순 화력', wound: '상처·다단', transfer: '충격·후속', blast: '폭발·인접',
};
export type Policy = keyof typeof policyNames;

const wound: Round[] = ['serrated_round', 'wounding_round'];
const multi: Round[] = ['split_round', 'pulse_round', 'linked_round'];
const transfer: Round[] = ['conduit_round', 'pulse_round'];
const payload: Round[] = ['highExplosive', 'stickyCharge', 'explosive', 'dispersal'];
const direct: Round[] = ['reinforced', 'mixed', 'resonance', 'finisher', 'pain'];
const follow: Round[] = ['follow_up', 'convergence_round', 'finisher'];

const rewardFavorites: Record<Policy, Round[]> = {
  direct: [...direct, 'follow_up'],
  wound: [...wound, ...multi, 'convergence_round'],
  transfer: [...transfer, 'follow_up', 'reinforced', 'convergence_round'],
  blast: [...payload, 'residual', 'split_round'],
};
const equipmentFavorites: Record<Policy, AttachmentId[]> = {
  direct: ['extendedMagazine', 'extendedBarrel', 'texturedGrip', 'reflexSight'],
  wound: ['extendedMagazine', 'matchBarrel', 'heavyBarrel', 'reflexSight'],
  transfer: ['extendedMagazine', 'tacticalLight', 'laserLightModule', 'extendedBarrel'],
  blast: ['extendedMagazine', 'infraredAimingModule', 'extendedBarrel', 'reflexSight'],
};
export function ammoPreference(policy: Policy, round: Round, stock: AmmoStock) {
  const index = rewardFavorites[policy].indexOf(round);
  return (index === -1 ? 12 : 55 - index * 2) - 3 * (stock[round] ?? 0);
}
export const favoredRound = (policy: Policy, round: Round) => rewardFavorites[policy].includes(round);
export function equipmentPreference(policy: Policy, id: AttachmentId) {
  const index = equipmentFavorites[policy].indexOf(id);
  return index === -1 ? 32 : 67 - index * 3;
}

/** 한 번의 장전에서 같은 탄약을 초과 예약하지 않는다. 실제 피해 예측을 다시 구현하지 않는다. */
export function policyMagazine(policy: Policy, stock: AmmoStock, attachments: LoadoutSnapshot) {
  const capacity = getMagazineCapacity(attachments);
  const rounds: Round[] = [];
  const add = (favorites: Round[]) => {
    const choice = favorites.find(round => availableAmmo(stock, round, rounds) > 0);
    rounds.push(choice ?? 'standard');
  };
  for (let index = 0; index < capacity; index++) {
    const last = index === capacity - 1;
    if (policy === 'direct') add(direct);
    if (policy === 'wound') {
      if (index === 0) add([...wound, ...direct]);
      else if (last) add(['convergence_round', ...multi, ...follow, ...direct]);
      else add([...multi, ...wound, ...direct]);
    }
    if (policy === 'transfer') {
      if (index === 0) add(['reinforced', 'mixed', 'standard']);
      else if (index === 1) add([...transfer, ...follow, ...direct]);
      else add([...follow, ...transfer, ...direct]);
    }
    if (policy === 'blast') {
      if (index === 0) add([...payload, ...direct]);
      else if (last) add(['residual', ...follow, ...direct, ...payload]);
      else add([...payload, 'residual', ...direct]);
    }
  }
  return rounds;
}

/** 현재 배치의 공개 정보만 읽는다. 단순 정책은 기본 조준 순서를 그대로 사용한다. */
export function policyTarget(policy: Policy, state: LabEncounter, loadout: LoadoutSnapshot = {}) {
  if (policy === 'direct') return state.targetId;
  const living = state.enemies.filter(enemy => enemy.hp > 0);
  const movementPercent = magazineMovementPercent(loadout);
  const rank = (enemy: typeof living[number]) => {
    const adjacent = arenaNeighbors(living, enemy, EXPLOSION_BALANCE.radiusMeters).length;
    const distance = Math.hypot(enemy.position.x, enemy.position.z);
    if (enemyThreat(enemy, undefined, movementPercent)?.kind === 'contact') return 100 - enemy.hp / 10000;
    if (enemy.archetype !== 'artillery' && enemy.bossPhase !== 2 && distance <= 3.3) return 20 - distance;
    if (enemy.archetype === 'burstSac' && adjacent) return 10 + adjacent;
    if (enemy.archetype === 'artillery') return 9;
    if (enemy.archetype === 'broodmother') return 8;
    return (policy === 'blast' ? adjacent * 2 : 0) - distance / 20;
  };
  return living.sort((a, b) => rank(b) - rank(a) || a.order - b.order)[0]!.id;
}
