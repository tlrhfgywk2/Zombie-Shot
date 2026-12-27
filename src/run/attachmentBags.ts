import { ATTACHMENT_DEFINITIONS, ATTACHMENT_ORDER, type CurrentAttachmentId } from '../data/attachmentDefinitions';
import { seededRandom } from '../exploration/ExplorationRun';
import { rollAttachmentRarity } from '../progression/AttachmentRewards';
import { D } from './dPlan';
import { eligibleRunAttachment, type CarriedGear } from './inventory';

const tiers = ['common', 'advanced', 'rare'] as const;
type Tier = typeof tiers[number];
export type AttachmentSampler = 'A32' | 'C32';
export type AttachmentBags = Record<Tier, { cycle: number; remaining: CurrentAttachmentId[] }>;
const roster = (tier: Tier) => ATTACHMENT_ORDER.filter(id => ATTACHMENT_DEFINITIONS[id].rarity === tier).sort();
const catalog = { common: roster('common'), advanced: roster('advanced'), rare: roster('rare') };

function refill(seed: string, tier: Tier, cycle: number, owned: Set<string>) {
  const random = seededRandom(JSON.stringify([D, seed, 'attachment-bag-v1', tier, cycle]));
  // 잠긴 장비도 순서를 받는다. 셔플은 등급·내용물 난수와 별도이며 32비트 나머지 편향을 제거한다.
  const remaining = catalog[tier].filter(id => !owned.has(id));
  const range = 2 ** 32;
  for (let n = remaining.length; n > 1; n--) {
    const limit = range - range % n;
    let word = random() * range;
    while (word >= limit) word = random() * range;
    const j = word % n;
    [remaining[n - 1], remaining[j]] = [remaining[j]!, remaining[n - 1]!];
  }
  return { cycle, remaining };
}

export function initialAttachmentBags(seed: string): AttachmentBags {
  const empty = new Set<string>();
  return { common: refill(seed, 'common', 0, empty), advanced: refill(seed, 'advanced', 0, empty),
    rare: refill(seed, 'rare', 0, empty) };
}

export interface ShopGear extends CarriedGear {
  sampler?: AttachmentSampler;
  attachmentBags?: AttachmentBags;
}

// 진열 전의 상태는 건드리지 않는다. 등급은 남은 순서가 아니라 다시 채울 수 있는 전체 후보로 판정한다.
export function drawAttachment(seed: string, gear: ShopGear, random: () => number):
  { item?: CurrentAttachmentId; attachmentBags?: AttachmentBags } {
  const { sampler, attachmentBags } = gear;
  if (gear.version !== 28 || (sampler === 'C32' ? !attachmentBags : sampler !== 'A32' || attachmentBags))
    throw Error('작전 판본과 부착물 추첨 방식 불일치');
  const eligible = (id: CurrentAttachmentId) => eligibleRunAttachment(gear, id, 'v28');
  const options = tiers.filter(t => catalog[t].some(eligible));
  if (!options.length) return attachmentBags ? { attachmentBags } : {};
  const tier = rollAttachmentRarity(options, random);
  if (!tier || tier === 'epic') throw Error('부착물 등급 추첨 오류');
  if (!attachmentBags) {
    // 독립 추첨은 기존 후보 순서와 두 번째 난수를 유지한다.
    const pool = ATTACHMENT_ORDER.filter(id => ATTACHMENT_DEFINITIONS[id].rarity === tier && eligible(id));
    return { item: pool[Math.floor(random() * pool.length)]! };
  }
  let { cycle, remaining } = attachmentBags[tier];
  let index = remaining.findIndex(eligible);
  if (index < 0) {
    const owned = new Set([...gear.ownedAttachments, ...Object.values(gear.attachments)]);
    ({ cycle, remaining } = refill(seed, tier, cycle + 1, owned));
    index = remaining.findIndex(eligible);
    if (index < 0) throw Error('부착물 후보와 등급 재고 불일치');
  }
  const next = { cycle, remaining: remaining.filter((_, i) => i !== index) };
  return { item: remaining[index]!, attachmentBags: { ...attachmentBags, [tier]: next } };
}
