import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ATTACHMENT_DEFINITIONS, isAttachmentCompatible, type AttachmentId } from '../data/attachmentDefinitions';
import { PREVIOUS_ATTACHMENT_BALANCE, EXPANDED_ATTACHMENT_BALANCE, type BalanceEra } from '../data/previousAttachmentBalance';
import { seededRandom } from '../exploration/ExplorationRun';
import { ammo, isRound, type Round } from '../prototype/rules';
import { expandedRounds, sampleRounds, usableSupport } from './ammoGeneration';
import { RUN_TUNING as T, type RunEncounter } from './content';
import { ammoOverflow, rollRunAttachment, stockSize, supportsAttachment, type CarriedGear } from './inventory';

export interface Inventory extends CarriedGear {
  credits: number;
  catalysts: number;
  catalystVisit: string | null;
  capacity: number;
  hp: number;
  maxHp: number;
}
export type RunEffect = { kind: 'ammo'; round: Round; amount: number }
  | { kind: 'catalyst'; visit: string }
  | { kind: 'attachment'; item: AttachmentId } | { kind: 'unavailable' };
export interface Progression {
  since: number;
  reward: Round[];
  duplications: number;
}

export interface RunOffer {
  source?: 'reward' | 'duplicate';
  id: string;
  name: string;
  detail: string;
  effect: RunEffect;
  price: number;
}
const ammoOffer = (id: string, round: Round, price: number): RunOffer => ({
  id, name: ammo[round].name, detail: '조우당 보유량 +1발', effect: { kind: 'ammo', round, amount: 1 }, price,
});
// 진열과 별도로 제공한다. 복제 목록은 판매·구매 후의 현재 재고에서 다시 만든다.
export function ammoOptions(run: Inventory & { phase: string; depth: number; progression?: Progression }): RunOffer[] {
  if (!run.progression || !safePhase(run.phase)) return [];
  const reward = run.phase === 'reward';
  const rounds = reward ? run.progression.reward : expandedRounds.filter(r => (run.ownedAmmo[r] ?? 0) > 0);
  const source = reward ? 'reward' : 'duplicate';
  return rounds.map(round => ({
    ...ammoOffer(run.depth + '/' + source + '/' + round, round, reward ? 0 : T.prices.duplication), source,
  }));
}

const gearOffer = (id: string, item: AttachmentId, era: BalanceEra): RunOffer => ({
  id, name: ATTACHMENT_DEFINITIONS[item].name,
  detail: (era === 'original' ? PREVIOUS_ATTACHMENT_BALANCE[item]?.summary : undefined)
    ?? (era !== 'current' ? EXPANDED_ATTACHMENT_BALANCE[item]?.summary : undefined) ?? ATTACHMENT_DEFINITIONS[item].summary,
  effect: { kind: 'attachment', item },
  price: T.prices.attachment[ATTACHMENT_DEFINITIONS[item].rarity],
});

export function combatCredits(encounter: RunEncounter, won: boolean) {
  const baseVictoryCredits = won ? T.victoryCredits[encounter.kind] : 0;
  const mutationBonus = won ? encounter.appliedMutationIds!.length : 0;
  return { baseVictoryCredits, mutationBonus, totalCredits: baseVictoryCredits + mutationBonus };
}

export function shopOffers(seed: string, encounterId: string, rerolls: number, bag: Inventory, era: BalanceEra = 'current'): RunOffer[] {
  const setId = encounterId + '/shop/' + rerolls;
  const key = seed + ':' + setId;
  const rounds = sampleRounds(key + ':ammo', expandedRounds).slice(0, 2);
  // 증폭탄이 먼저 나왔다면 두 번째 상품까지 포함해 실제로 증폭할 수 있도록 한다.
  if (era === 'current' && rounds.includes('amplify_round') && !usableSupport('amplify_round', bag.ownedAmmo)) {
    const slot = rounds[0] === 'amplify_round' ? 1 : 0;
    const pool = expandedRounds.filter(id => usableSupport('amplify_round', { [id]: 1 }));
    if (!pool.includes(rounds[slot]!)) rounds[slot] = pool[Math.floor(seededRandom(key + ':pair')() * pool.length)]!;
  }
  const gear = rollRunAttachment(bag, seededRandom(key + ':gear'), [], era);
  return [...rounds.map(r => ammoOffer(setId + '/' + r, r, T.prices.ammo)), gear
    ? gearOffer(setId + '/' + gear, gear, era)
    : { id: setId + '/empty', name: '부착물', detail: '제공 가능한 부착물 없음', effect: { kind: 'unavailable' }, price: 0 },
    { id: encounterId + '/shop/catalyst', name: '변이 촉진제', detail: '이번 작전 동안 변이 한도 +1 · 소모되지 않음',
      effect: { kind: 'catalyst', visit: encounterId }, price: T.prices.catalyst }];
}

export const paidRerollCost = (rerolls: number) => T.rerollBase + T.rerollStep * rerolls;
export const rerollCost = (rerolls: number) => rerolls === 0 ? T.firstReroll : paidRerollCost(rerolls);
export type AmmoRemovalMode = 'discard' | 'sell';
export const safePhase = (phase: string) => phase === 'reward' || phase === 'shop';

export function ammoRemovalPreview(run: Inventory & { phase: string; pending: unknown }, mode: AmmoRemovalMode, round: Round, quantity: number) {
  const owned = isRound(round) && round !== 'standard' ? run.ownedAmmo[round] ?? 0 : 0;
  const unitPrice = mode === 'sell' ? T.salePrice : 0;
  const allowed = mode === 'sell' ? run.phase === 'shop' : mode === 'discard' && safePhase(run.phase);
  const valid = allowed && !run.pending && Number.isSafeInteger(quantity) && quantity > 0 && quantity <= owned;
  const removed = valid ? quantity : 0;
  return { valid, owned, remaining: owned - removed, usedAfter: stockSize(run.ownedAmmo) - removed, unitPrice, creditsGain: unitPrice * removed };
}

export function offerPreview(run: Inventory & { purchased: string[]; progression?: Progression }, o: RunOffer) {
  let reason = '';
  let detail = o.detail;
  let overflow = 0;
  let discardOptions: Round[] = [];
  if (o.source === 'duplicate' && (!run.progression || run.progression.duplications >= T.duplicationsPerShop)) reason = '복제 완료';
  else if (o.effect.kind === 'catalyst' ? run.catalystVisit === o.effect.visit : run.purchased.includes(o.id)) reason = '구매 완료';
  else if (run.credits < o.price) reason = '보급권 부족';
  const effect = o.effect;
  if (effect.kind === 'unavailable') reason = o.detail;
  if (effect.kind === 'ammo') {
    const exchange = ammoOverflow(run.ownedAmmo, run.capacity, effect.round, effect.amount);
    ({ overflow, discardOptions } = exchange);
    if (!exchange.canExchange) reason ||= '교환할 보유 특수탄 부족';
  }
  if (effect.kind === 'attachment') {
    const item = ATTACHMENT_DEFINITIONS[effect.item];
    if (!isAttachmentCompatible(effect.item, 'p220') || run.ownedAttachments.includes(effect.item)) reason ||= '장착 또는 보유 중';
    detail += run.attachments[item.slot] ? ' · 보관' : ' · 빈 슬롯에 장착';
    if (item.slot === 'magazine') detail += ' · 장착 시 ' + getMagazineCapacity({ ...run.attachments, magazine: effect.item }) + '칸';
    if (!supportsAttachment(run.ownedAmmo, effect.item)) detail += ' · 현재 보유탄으로 발동 불가';
  }
  return { reason, disabled: !!reason, detail, overflow, discardOptions };
}
