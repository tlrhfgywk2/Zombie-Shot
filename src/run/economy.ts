import { reusable } from '../prototype/tactics';
import { D, descentCredits, routeCredits, SIX } from './operation';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { attachmentDefinition, isAttachmentCompatible, type AttachmentId } from '../data/attachmentDefinitions';
import { isV24OrLater, isV19OrLater, PREVIOUS_ATTACHMENT_BALANCE, EXPANDED_ATTACHMENT_BALANCE, isV12OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import { seededRandom } from '../exploration/ExplorationRun';
import { ammoForEra, isRoundForEra, type Round } from '../prototype/rules';
import { roundsForEra, sampleRounds, usableSupport } from './ammoGeneration';
import { RUN_TUNING as T, type RunEncounter } from './content';
import { drawAttachment, type ShopGear } from './attachmentBags';
import { canSpareRound, ammoOverflow, rollRunAttachment, stockSize, supportsAttachment, gearEra, eligibleRunAttachment } from './inventory';

export interface Inventory extends ShopGear {
  distanceRule?: 'grid-v1';
  credits: number;
  catalysts?: number;
  catalystVisit?: string | null;
  capacity?: number;
  copies?: import('../prototype/ammoDeck').Cartridge[];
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
const ammoOffer = (id: string, round: Round, price: number, era: BalanceEra): RunOffer => ({
  id, name: ammoForEra(era)[round].name, detail: '조우당 보유량 +1발', effect: { kind: 'ammo', round, amount: 1 }, price,
});
// 진열과 별도로 제공한다. 복제 목록은 거래 후의 현재 재고에서 다시 만든다.
export function ammoOptions(run: Inventory & { phase: string; depth: number; progression?: Progression }, era: BalanceEra = 'current'): RunOffer[] {
  if (!run.progression || !safePhase(run.phase)) return [];
  const reward = run.phase === 'reward';
  if (run.copies && !reward) return [];
  const rounds = reward ? run.progression.reward : roundsForEra(era).filter(r => (run.ownedAmmo[r] ?? 0) > 0);
  const source = reward ? 'reward' : 'duplicate';
  return rounds.filter(round => round !== 'standard' && isRoundForEra(round, era)).map(round => ({
    ...ammoOffer(run.depth + '/' + source + '/' + round, round, reward ? 0 : T.prices.duplication, era), source,
  }));
}

const gearOffer = (id: string, item: AttachmentId, era: BalanceEra, grid: boolean): RunOffer => ({
  id, name: attachmentDefinition(item, era)!.name,
  detail: (era === 'original' ? PREVIOUS_ATTACHMENT_BALANCE[item]?.summary : undefined)
    ?? ((era === 'original' || era === 'expanded') ? EXPANDED_ATTACHMENT_BALANCE[item]?.summary : undefined) ?? attachmentDefinition(item, era, grid)!.summary,
  effect: { kind: 'attachment', item },
  price: T.prices.attachment[attachmentDefinition(item, era)!.rarity],
});

export function combatCredits(encounter: RunEncounter, won: boolean, recovery = true) {
  if (encounter.generation || encounter.kind === 'anomaly' || encounter.kind === 'elite') {
    const amount = !won ? 0 : encounter.generation === D
      ? descentCredits(encounter.depth!, encounter.kind)
      : encounter.generation === SIX ? routeCredits(encounter.kind, encounter.finalBoss)
      : { normal: 2, danger: 2, anomaly: 0, boss: 3, elite: 3 }[encounter.kind];
    return { baseVictoryCredits: amount, mutationBonus: 0, totalCredits: amount };
  }
  const baseVictoryCredits = won ? T.victoryCredits[encounter.kind] : 0;
  const mutationBonus = won ? encounter.appliedMutationIds!.length : 0;
  const dangerBonus = recovery && encounter.kind === 'danger' ? mutationBonus : undefined;
  return { baseVictoryCredits, mutationBonus, ...(dangerBonus !== undefined && { dangerBonus }),
    totalCredits: baseVictoryCredits + mutationBonus + (dangerBonus ?? 0) };
}

export function shopOffers(seed: string, encounterId: string, rerolls: number, bag: Inventory, era = gearEra(bag)) {
  return shopTransition(seed, encounterId, rerolls, bag, era).offers;
}

export function shopTransition(seed: string, encounterId: string, rerolls: number, bag: Inventory, era = gearEra(bag)) {
  if (bag.version === 28 && era !== 'v28') throw Error('상점 판본 불일치');
  const setId = encounterId + '/shop/' + rerolls;
  const key = 'generation' in bag && bag.generation === D ? JSON.stringify([D,seed,setId]) : seed + ':' + setId;
  const rounds = sampleRounds(key + ':ammo', roundsForEra(era, bag.version)).slice(0, bag.copies ? 3 : 2);
  // v11~23 원장 전용. 기존 진열의 조합 보정과 난수 순서를 보존한다.
  if (!isV24OrLater(era) && (isV12OrLater(era) || era === 'v11') && rounds.includes('amplify_round') && !usableSupport('amplify_round', bag.ownedAmmo, false, era)) {
    const slot = rounds[0] === 'amplify_round' ? 1 : 0;
    const pool = roundsForEra(era).filter(id => usableSupport('amplify_round', { [id]: 1 }, false, era));
    if (!rounds.some(r => pool.includes(r))) rounds[slot] = pool[Math.floor(seededRandom(key + ':pair')() * pool.length)]!;
  }
  const random = seededRandom(key + ':gear');
  const { item: gear, attachmentBags } = era === 'v28' ? drawAttachment(seed, bag, random)
    : { item: rollRunAttachment(bag, random, [], era), attachmentBags: undefined };
  const offers: RunOffer[] = [...rounds.map(r => ammoOffer(setId + '/' + r, r, T.prices.ammo, era)), gear
    ? gearOffer(setId + '/' + gear, gear, era, bag.distanceRule === 'grid-v1')
    : { id: setId + '/empty', name: '부착물', detail: '제공 가능한 부착물 없음', effect: { kind: 'unavailable' }, price: 0 }];
  if (!bag.copies) offers.push({ id: encounterId + '/shop/catalyst', name: '변이 촉진제', detail: '이번 작전 동안 변이 한도 +1 · 소모되지 않음',
    effect: { kind: 'catalyst', visit: encounterId }, price: T.prices.catalyst });
  return { offers, ...(attachmentBags && { attachmentBags }) };
}

export const paidRerollCost = (rerolls: number) => T.rerollBase + T.rerollStep * rerolls;
export const rerollCost = (rerolls: number) => rerolls === 0 ? T.firstReroll : paidRerollCost(rerolls);
export type AmmoRemovalMode = 'discard' | 'sell' | 'remove';
export const safePhase = (phase: string) => phase === 'reward' || phase === 'shop';

type AmmoInventory = Inventory & { ammoMode?: 'deck'; arsenalSince?: number };

export function paidRemoval(run: AmmoInventory) {
  return run.ammoMode === 'deck' && run.arsenalSince !== undefined;
}

export function ammoRemovalPreview(run: AmmoInventory & { phase: string; pending: unknown }, mode: AmmoRemovalMode,
  round: Round, quantity: number, era: BalanceEra = 'current', copyId?: number) {
  const paid = paidRemoval(run);
  const standard = round === 'standard';
  const owned = standard ? (paid ? run.standardCount ?? 0 : 0) : isRoundForEra(round, era) ? run.ownedAmmo[round] ?? 0 : 0;
  const unitPrice = paid ? (standard ? T.prices.removeStandard : T.prices.removeSpecial) : mode === 'sell' ? T.salePrice : 0;
  const allowed = run.copies && !standard ? false : paid ? mode === 'remove' && isV19OrLater(era) && run.phase === 'shop' && quantity === 1
    : mode === 'sell' ? run.phase === 'shop' : mode === 'discard' && safePhase(run.phase);
  const cost = paid ? unitPrice : 0;
  const reason = !allowed || !Number.isSafeInteger(quantity) || quantity < 1 ? '거래 불가'
    : run.pending ? '교환 진행 중'
    : !Number.isSafeInteger(owned) || owned < quantity ? '보유량 부족'
    : !Number.isSafeInteger(run.credits) || run.credits < cost ? '보급권 부족'
    : (run.version ?? 0) >= 27 && run.copies && !run.copies.some(c => reusable(c) &&
      (copyId !== undefined ? c.id !== copyId : c.round !== round || owned > 1)) ? '마지막 순환 공격탄'
    : paid && !canSpareRound(run, round) ? '마지막 공격탄' : '';
  const removed = reason ? 0 : quantity;
  const creditsGain = !paid ? unitPrice * removed : 0;
  return { valid: !reason, reason, owned, remaining: owned - removed, usedAfter: stockSize(run.ownedAmmo) - (standard ? 0 : removed),
    unitPrice, creditsGain, cost, creditsAfter: run.credits + creditsGain - (reason ? 0 : cost) };
}

export const isCurrentOffer = (offer: RunOffer, era: BalanceEra = 'current') =>
  (offer.effect.kind !== 'ammo' || (offer.effect.round !== 'standard' && isRoundForEra(offer.effect.round, era)))
  && (offer.effect.kind !== 'attachment' || !!attachmentDefinition(offer.effect.item, era));

export function offerPreview(run: AmmoInventory & { purchased: string[]; progression?: Progression }, o: RunOffer, era: BalanceEra = gearEra(run)) {
  if ((run.version === 28 && era !== 'v28') || !isCurrentOffer(o, era)) {
    return { reason: '이전 판본의 진열', disabled: true, detail: '', overflow: 0, discardOptions: [] };
  }
  let reason = '';
  let detail = o.detail;
  let overflow = 0;
  let discardOptions: Round[] = [];
  if (o.source === 'duplicate' && (!run.progression || run.progression.duplications >= T.duplicationsPerShop)) reason = '복제 완료';
  else if (o.effect.kind === 'catalyst' ? run.catalystVisit === o.effect.visit : run.purchased.includes(o.id)) reason = '구매 완료';
  else if (run.credits < o.price) reason = '보급권 부족';
  const effect = o.effect;
  if (effect.kind === 'unavailable') reason = o.detail;
  if (run.copies && (o.source === 'duplicate' || effect.kind === 'catalyst')) reason = '거래 불가';
  if (effect.kind === 'ammo' && !run.copies) {
    const exchange = ammoOverflow(run.ownedAmmo, run.capacity ?? 0, effect.round, effect.amount, era);
    ({ overflow, discardOptions } = exchange);
    if (overflow && paidRemoval(run) && !ammoForEra(era)[effect.round].base) {
      discardOptions = discardOptions.filter(r => canSpareRound(run, r));
      if (!discardOptions.length) reason ||= '마지막 공격탄 유지';
    }
    if (!exchange.canExchange) reason ||= '교환할 보유 특수탄 부족';
  }
  if (effect.kind === 'attachment') {
    const item = attachmentDefinition(effect.item, era)!;
    if (!isAttachmentCompatible(effect.item, 'p220', undefined, era) || run.ownedAttachments.includes(effect.item)) reason ||= '장착 또는 보유 중';
    if (era === 'v28' && !eligibleRunAttachment(run, effect.item, era)) reason ||= '진열 조건 미충족';
    detail += run.attachments[item.slot] ? ' · 보관' : ' · 빈 슬롯에 장착';
    if (item.slot === 'magazine') {
      const size = (turn: number) => getMagazineCapacity({ ...run.attachments, magazine: effect.item }, undefined, 'p220', era, turn);
      detail += effect.item === 'openingExtendedMagazine' ? ` · 첫 턴 ${size(0)}칸 → 이후 ${size(1)}칸` : ` · 장착 시 ${size(0)}칸`;
    }
    if (!supportsAttachment(run.ownedAmmo, effect.item, era, run)) detail += era === 'v28'
      ? ' · 현재 덱에 발동 조건 없음' : ' · 현재 보유탄으로 발동 불가';
  }
  return { reason, disabled: !!reason, detail, overflow, discardOptions };
}
