import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ATTACHMENT_DEFINITIONS, isAttachmentCompatible, type AttachmentId } from '../data/attachmentDefinitions';
import { seededRandom } from '../exploration/ExplorationRun';
import { ammo, isRound, type Round } from '../prototype/rules';
import { expandedRounds, sampleRounds } from './ammoGeneration';
import { RUN_TUNING as T, type RunEncounter } from './content';
import { ammoOverflow, rollRunAttachment, stockSize, supportsAttachment, type CarriedGear } from './inventory';

export interface Inventory extends CarriedGear {
  credits: number;
  capacity: number;
  hp: number;
  maxHp: number;
}
export type RunEffect = { kind: 'ammo'; round: Round; amount: number }
  | { kind: 'attachment'; item: AttachmentId } | { kind: 'unavailable' };
export interface RunOffer {
  id: string;
  name: string;
  detail: string;
  effect: RunEffect;
  price: number;
}
const ammoOffer = (id: string, round: Round, price = 0): RunOffer => ({
  id, name: ammo[round].name, detail: '조우당 보유량 +1발', effect: { kind: 'ammo', round, amount: 1 }, price,
});
const gearOffer = (id: string, item: AttachmentId, price = 0): RunOffer => ({
  id, name: ATTACHMENT_DEFINITIONS[item].name, detail: ATTACHMENT_DEFINITIONS[item].summary, effect: { kind: 'attachment', item }, price,
});

export function rewardOffers(seed: string, encounter: RunEncounter, depth: number, bag: Inventory) {
  const id = encounter.id + '/reward';
  const key = seed + ':' + id;
  const pool: readonly Round[] = depth === 1 ? ['wounding_round', 'conduit_round', 'explosive'] : expandedRounds;
  const rounds = sampleRounds(key, pool, depth === 2 ? bag.ownedAmmo : undefined).map(r => ammoOffer(id + '/' + r, r));
  if (encounter.kind !== 'danger') return rounds;
  const random = seededRandom(key + ':gear');
  const gear: AttachmentId[] = [];
  while (gear.length < 3) {
    const item = rollRunAttachment(bag, random, gear);
    if (!item) break;
    gear.push(item);
  }
  return [...gear.map(item => gearOffer(id + '/' + item, item)), ...rounds].slice(0, 3);
}

export function shopOffers(seed: string, encounterId: string, rerolls: number, bag: Inventory): RunOffer[] {
  const setId = encounterId + '/shop/' + rerolls;
  const key = seed + ':' + setId;
  const rounds = sampleRounds(key + ':ammo', expandedRounds).slice(0, 2);
  const gear = rollRunAttachment(bag, seededRandom(key + ':gear'));
  return [...rounds.map(r => ammoOffer(setId + '/' + r, r, T.prices.ammo)), gear
    ? gearOffer(setId + '/' + gear, gear, T.prices.attachment)
    : { id: setId + '/empty', name: '부착물', detail: '제공 가능한 부착물 없음', effect: { kind: 'unavailable' }, price: 0 }];
}

export const rerollCost = (rerolls: number) => T.rerollBase + T.rerollStep * rerolls;
export const healedHp = (hp: number, amount: number, maxHp: number) => Math.min(maxHp, hp + amount);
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

export function offerPreview(run: Inventory & { purchased: string[] }, o: RunOffer) {
  let reason = '';
  let detail = o.detail;
  let overflow = 0;
  let discardOptions: Round[] = [];
  if (run.purchased.includes(o.id)) reason = '구매 완료';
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
