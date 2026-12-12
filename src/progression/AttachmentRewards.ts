import { ATTACHMENT_DEFINITIONS, ATTACHMENT_ORDER, ATTACHMENT_RARITIES, ATTACHMENT_REWARD_WEIGHTS, isAttachmentCompatible, type AttachmentId, type AttachmentRarity, type WeaponId } from '../data/attachmentDefinitions';
import { PREVIOUS_ATTACHMENT_WEIGHTS } from '../data/previousAttachmentBalance';

/** 미소유 호환 후보가 있는 등급에서만 가중치로 추첨한다. */
export function generateAttachmentReward(
  owned: readonly AttachmentId[], weapon: WeaponId = 'p220', random: () => number = Math.random,
  weights: Record<AttachmentRarity, number> = ATTACHMENT_REWARD_WEIGHTS,
  usePreviousAttachments = false,
): AttachmentId | undefined {
  const pool = ATTACHMENT_ORDER.filter(id => !owned.includes(id) && isAttachmentCompatible(id, weapon)
    && (!usePreviousAttachments || id !== 'enhancedExtendedMagazine'));
  if (!pool.length) return undefined;
  const eligibleRarities = usePreviousAttachments ? ATTACHMENT_RARITIES : ATTACHMENT_RARITIES.filter(
    rarity => pool.some(id => ATTACHMENT_DEFINITIONS[id].rarity === rarity));
  const activeWeights = usePreviousAttachments ? PREVIOUS_ATTACHMENT_WEIGHTS : weights;
  const total = eligibleRarities.reduce((sum, rarity) => sum + activeWeights[rarity], 0);
  let roll = random() * total;
  const rarity = eligibleRarities.find(value => { roll -= activeWeights[value]; return roll < 0; });
  const preferred = pool.filter(id => ATTACHMENT_DEFINITIONS[id].rarity === rarity);
  const eligible = preferred.length ? preferred : pool;
  return eligible[Math.min(eligible.length - 1, Math.floor(random() * eligible.length))];
}
