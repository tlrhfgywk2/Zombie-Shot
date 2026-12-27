import { isV17OrLater, isV14OrLater, isV13OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import { attachmentOrder, isAttachmentCompatible, type AttachmentId, type AttachmentSlots } from '../data/attachmentDefinitions';
import { generateAttachmentReward } from '../progression/AttachmentRewards';
import { knownAmmo as ammo, isSupport, isKnownRound, type Round } from '../prototype/rules';
import type { Perk, PhysicalRound } from '../prototype/tactics';
import type { AmmoStock } from '../prototype/labStock';
import { expandedRounds, roundsForEra } from './ammoGeneration';

export interface CarriedGear {
  version?: number;
  ownedAmmo: AmmoStock;
  perks?: Perk[];
  copies?: PhysicalRound[];
  /** 특수탄 재고와 독립적이다. 재고 방식에서는 표준탄이 무제한이다. */
  standardCount?: number;
  attachments: AttachmentSlots;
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
    Object.entries(owned).some(([r, n]) => n && isKnownRound(r) && !isSupport(r) && ammo[r].family !== 'HEALTH')));
}
function phaseOneMulti(stock: AmmoStock, bag?: CarriedGear) {
  if (stock.split_round || stock.pulse_shock_round) return true;
  const copies = bag?.copies;
  return !!copies?.some(c => c.mod === 'rapid' && (ammo[c.round].base > 0 ||
    (c.round === 'copy' && copies.some(source => ammo[source.round].base > 0))));
}

// 이 덱으로 효과를 쓸 수 있는지 표시한다. 판본 28에서는 진열·구매 자격과 독립적이다.
export function supportsAttachment(stock: AmmoStock, id: AttachmentId, era: BalanceEra = 'current', bag?: CarriedGear) {
  if (era === 'v28') {
    const wounds = !!(stock.serrated_round || stock.wounding_round);
    const control = !!(stock.stop || stock.lure);
    switch (id) {
      case 'matchBarrel': return phaseOneMulti(stock, bag);
      case 'extendedBarrel': return roundsForEra(era).some(r => stock[r] && ammo[r].base >= 10);
      case 'standardBarrel': return (bag?.standardCount ?? stock.standard ?? 0) >= 3;
      case 'fractureBarrel': return wounds && phaseOneMulti(stock, bag);
      case 'compressionDetonator':
        return !!(stock.explosive || stock.highExplosive || stock.dispersal || (wounds && stock.transmute_round) ||
          (control && bag?.attachments.rail === 'targetDesignator') ||
          (wounds && bag?.attachments.barrel === 'fractureBarrel' && phaseOneMulti(stock, bag)));
      case 'rapidCharger': case 'capacitorCoil':
        return !!(stock.shock_round || stock.pulse_shock_round || stock.reserve_shock_round);
      case 'targetDesignator': return control;
      case 'burnGrip': return !!(bag?.standardCount || stock.standard || stock.stop || bag?.copies?.some(c => c.mod === 'overcharge'));
      case 'returnGrip': return !!bag?.perks?.includes('chamber');
    }
  }
  if (isV14OrLater(era) && id === 'matchBarrel') return !!(stock.split_round || (isV17OrLater(era) && stock.pulse_shock_round));
  if (isV13OrLater(era)) {
    const wound = !!(stock.wounding_round || stock.serrated_round);
    if (id === 'highPowerLaserSight') return !!stock.vulnerability;
    if (era === 'v13' && id === 'uvFlashlight') return !!stock.vulnerability && wound;
    if (era === 'v13' && id === 'irFlashlight') return !!stock.vulnerability &&
      !!(stock.explosive || stock.highExplosive || stock.dispersal || (stock.transmute_round && wound));
    if (id === 'tacticalGrip') return roundsForEra(era).some(r => isSupport(r) && stock[r]);
  }
  if (era === 'v12' && id === 'laserLightModule') return !!stock.vulnerability;
  if (era === 'v11') {
    if (id === 'slimGrip') return !!(stock.vulnerability || stock.wounding_round || stock.serrated_round ||
      stock.explosive || stock.highExplosive || stock.stickyCharge || stock.dispersal || expandedRounds.some(r => isSupport(r) && stock[r]));
    if (id === 'ergonomicGrip') return !!(stock.follow_up || stock.relay_round || stock.copy);
    if (id === 'laserLightModule') return !!stock.vulnerability;
  }
  if (era === 'original' && (id === 'matchBarrel' || id === 'heavyBarrel')) return hasMultiHit(stock);
  return needsAmmo[id]?.(stock) !== false;
}
export function gearEra(bag: CarriedGear): BalanceEra {
  return bag.version === 28 ? 'v28' : 'current';
}
export function eligibleRunAttachment(bag: CarriedGear, id: AttachmentId, era: BalanceEra = gearEra(bag)) {
  return isAttachmentCompatible(id, 'p220', undefined, era) && !Object.values(bag.attachments).includes(id)
    && !bag.ownedAttachments.includes(id) && (era === 'v28'
      ? id !== 'returnGrip' || !!bag.perks?.includes('chamber')
      : supportsAttachment(bag.ownedAmmo, id, era));
}
export function rollRunAttachment(bag: CarriedGear, random: () => number, shown: AttachmentId[] = [], era: BalanceEra = gearEra(bag)) {
  const order = attachmentOrder(era);
  const excluded = order.filter(id => shown.includes(id) || !eligibleRunAttachment(bag, id, era));
  return generateAttachmentReward(excluded, 'p220', random, undefined, era === 'original', era);
}
/** 복제 원본이 없거나 취약만 부여할 수 있는 덱은 자체 피해를 낼 수 없다. */
export function canSpareRound({ standardCount, ownedAmmo }: CarriedGear, removed: Round) {
  if (standardCount === undefined || !Number.isSafeInteger(standardCount) || standardCount < 0) return false;
  return standardCount > Number(removed === 'standard')
    || roundsForEra('current').some(r => (ownedAmmo[r] ?? 0) > Number(r === removed) && ammo[r].base > 0);
}

export function stockSize(stock: AmmoStock) {
  return Object.entries(stock).reduce((sum, [round, n]) => round === 'standard' ? sum : sum + n, 0);
}

/** 재고가 모자라면 차감 전 상태를 보존한다. 표준탄은 영구 재고에 들어가지 않는다. */
export function afterRounds(stock: AmmoStock, rounds: readonly Round[]): AmmoStock | undefined {
  const left = { ...stock };
  for (const r of rounds) {
    if (!isKnownRound(r) || r === 'standard' || !left[r]) return undefined;
    if (left[r] === 1) delete left[r];
    else left[r] = left[r]! - 1;
  }
  return left;
}

export function ammoOverflow(stock: AmmoStock, capacity: number, round: Round, amount: number, era: BalanceEra = 'v11') {
  const overflow = Math.max(0, stockSize(stock) + amount - capacity);
  const discardOptions = overflow ? roundsForEra(era).filter(r => r !== round && (stock[r] ?? 0) > 0) : [];
  const canExchange = discardOptions.reduce((n, r) => n + stock[r]!, 0) >= overflow;
  return { overflow, discardOptions, canExchange };
}
