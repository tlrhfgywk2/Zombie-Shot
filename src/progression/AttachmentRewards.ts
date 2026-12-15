import { attachmentDefinition, ATTACHMENT_ORDER, V11_ATTACHMENT_ORDER, ATTACHMENT_RARITIES, ATTACHMENT_REWARD_WEIGHTS, isAttachmentCompatible, type AttachmentId, type AttachmentRarity, type WeaponId } from '../data/attachmentDefinitions';
import { PREVIOUS_ATTACHMENT_WEIGHTS, type BalanceEra } from '../data/previousAttachmentBalance';

/** 미소유 호환 후보가 있는 등급에서만 가중치로 추첨한다. */
export function generateAttachmentReward(
  owned: readonly AttachmentId[], weapon: WeaponId = 'p220', random: () => number = Math.random,
  weights: Record<AttachmentRarity, number> = ATTACHMENT_REWARD_WEIGHTS,
  usePreviousAttachments = false,
  era: BalanceEra = usePreviousAttachments ? 'original' : 'current',
): AttachmentId | undefined {
  const order = era === 'current' ? ATTACHMENT_ORDER : V11_ATTACHMENT_ORDER;
  const pool = order.filter(id => !owned.includes(id) && isAttachmentCompatible(id, weapon, undefined, era)
    && (!usePreviousAttachments || id !== 'enhancedExtendedMagazine'));
  if (!pool.length) return undefined;
  const eligibleRarities = usePreviousAttachments ? ATTACHMENT_RARITIES : ATTACHMENT_RARITIES.filter(
    rarity => pool.some(id => attachmentDefinition(id, era)!.rarity === rarity));
  const activeWeights = usePreviousAttachments ? PREVIOUS_ATTACHMENT_WEIGHTS : weights;
  const total = eligibleRarities.reduce((sum, rarity) => sum + activeWeights[rarity], 0);
  let roll = random() * total;
  const rarity = eligibleRarities.find(value => { roll -= activeWeights[value]; return roll < 0; });
  const preferred = pool.filter(id => attachmentDefinition(id, era)!.rarity === rarity);
  const eligible = preferred.length ? preferred : pool;
  return eligible[Math.min(eligible.length - 1, Math.floor(random() * eligible.length))];
}
