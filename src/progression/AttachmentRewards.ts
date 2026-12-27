import { attachmentDefinition, attachmentOrder, ATTACHMENT_RARITIES, ATTACHMENT_REWARD_WEIGHTS, isAttachmentCompatible, type AttachmentId, type AttachmentRarity, type WeaponId } from '../data/attachmentDefinitions';
import { PREVIOUS_ATTACHMENT_WEIGHTS, type BalanceEra } from '../data/previousAttachmentBalance';

export function rollAttachmentRarity(choices: readonly AttachmentRarity[], random: () => number,
  weights: Record<AttachmentRarity, number> = ATTACHMENT_REWARD_WEIGHTS) {
  const total = choices.reduce((sum, rarity) => sum + weights[rarity], 0);
  let roll = random() * total;
  return choices.find(value => { roll -= weights[value]; return roll < 0; });
}

/** 미소유 호환 후보가 있는 등급에서만 가중치로 추첨한다. */
export function generateAttachmentReward(
  owned: readonly AttachmentId[], weapon: WeaponId = 'p220', random: () => number = Math.random,
  weights: Record<AttachmentRarity, number> = ATTACHMENT_REWARD_WEIGHTS,
  usePreviousAttachments = false,
  era: BalanceEra = usePreviousAttachments ? 'original' : 'current',
): AttachmentId | undefined {
  const order = attachmentOrder(era);
  const pool = order.filter(id => !owned.includes(id) && isAttachmentCompatible(id, weapon, undefined, era)
    && (!usePreviousAttachments || id !== 'enhancedExtendedMagazine'));
  if (!pool.length) return undefined;
  const eligibleRarities = usePreviousAttachments ? ATTACHMENT_RARITIES : ATTACHMENT_RARITIES.filter(
    rarity => pool.some(id => attachmentDefinition(id, era)!.rarity === rarity));
  const activeWeights = usePreviousAttachments ? PREVIOUS_ATTACHMENT_WEIGHTS : weights;
  const rarity = rollAttachmentRarity(eligibleRarities, random, activeWeights);
  const preferred = pool.filter(id => attachmentDefinition(id, era)!.rarity === rarity);
  const eligible = preferred.length ? preferred : pool;
  return eligible[Math.min(eligible.length - 1, Math.floor(random() * eligible.length))];
}
