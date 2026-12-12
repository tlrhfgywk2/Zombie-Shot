import type { BalanceEra } from '../data/previousAttachmentBalance';
import { ATTACHMENT_ORDER, isAttachmentCompatible, type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { generateAttachmentReward } from '../progression/AttachmentRewards';
import { ammo, isSupport, isRound, type Round } from '../prototype/rules';
import type { AmmoStock } from '../prototype/labStock';
import { expandedRounds } from './ammoGeneration';

export interface CarriedGear {
  ownedAmmo: AmmoStock;
  attachments: LoadoutSnapshot;
  ownedAttachments: AttachmentId[];
}
const needsAmmo: Partial<Record<AttachmentId, (owned: AmmoStock) => boolean>> = {
  laserSight: owned => !!owned.vulnerability,
  slimGrip: owned => !!owned.vulnerability,
  ergonomicGrip: owned => !!owned.follow_up,
  tacticalLight: owned => !!(owned.conduct_round || owned.conduit_round || owned.pulse_round),
  laserLightModule: owned => !!owned.vulnerability && !!(owned.conduct_round || owned.conduit_round || owned.pulse_round),
  infraredAimingModule: owned => !!(owned.transmute_round && (owned.wounding_round || owned.serrated_round) || owned.explosive || owned.highExplosive || owned.stickyCharge || owned.dispersal),
  rubberGrip: owned => stockSize(owned) > 0,
};
function hasMultiHit(owned: AmmoStock) {
  return !!(owned.fork_round || owned.repeat_round || (owned.linked_round && expandedRounds.some(r => isSupport(r) && owned[r])) || owned.split_round || owned.pulse_round || owned.wedge_round || (owned.pursuit_round &&
    Object.entries(owned).some(([r, n]) => n && isRound(r) && !isSupport(r) && ammo[r].family !== 'HEALTH')));
}
export function supportsAttachment(stock: AmmoStock, id: AttachmentId, era: BalanceEra = 'current') {
  if (era === 'current') {
    if (id === 'slimGrip') return !!(stock.vulnerability || stock.wounding_round || stock.serrated_round ||
      stock.explosive || stock.highExplosive || stock.stickyCharge || stock.dispersal || expandedRounds.some(r => isSupport(r) && stock[r]));
    if (id === 'ergonomicGrip') return !!(stock.follow_up || stock.relay_round || stock.copy);
    if (id === 'laserLightModule') return !!stock.vulnerability;
  }
  if (era === 'original' && (id === 'matchBarrel' || id === 'heavyBarrel')) return hasMultiHit(stock);
  return needsAmmo[id]?.(stock) !== false;
}
export function eligibleRunAttachment(bag: CarriedGear, id: AttachmentId, era: BalanceEra = 'current') {
  return isAttachmentCompatible(id, 'p220') && !Object.values(bag.attachments).includes(id)
    && !bag.ownedAttachments.includes(id) && supportsAttachment(bag.ownedAmmo, id, era);
}
export function rollRunAttachment(bag: CarriedGear, random: () => number, shown: AttachmentId[] = [], era: BalanceEra = 'current') {
  const excluded = ATTACHMENT_ORDER.filter(id => shown.includes(id) || !eligibleRunAttachment(bag, id, era));
  return generateAttachmentReward(excluded, 'p220', random, undefined, era === 'original');
}
export function stockSize(stock: AmmoStock) {
  return Object.entries(stock).reduce((sum, [round, n]) => round === 'standard' ? sum : sum + n, 0);
}

/** 재고가 모자라면 차감 전 상태를 보존한다. 표준탄은 영구 재고에 들어가지 않는다. */
export function afterRounds(stock: AmmoStock, rounds: readonly Round[]): AmmoStock | undefined {
  const left = { ...stock };
  for (const r of rounds) {
    if (!isRound(r) || r === 'standard' || !left[r]) return undefined;
    if (left[r] === 1) delete left[r];
    else left[r] = left[r]! - 1;
  }
  return left;
}

export function ammoOverflow(stock: AmmoStock, capacity: number, round: Round, amount: number) {
  const overflow = Math.max(0, stockSize(stock) + amount - capacity);
  const discardOptions = overflow ? expandedRounds.filter(r => r !== round && (stock[r] ?? 0) > 0) : [];
  const canExchange = discardOptions.reduce((n, r) => n + stock[r]!, 0) >= overflow;
  return { overflow, discardOptions, canExchange };
}
