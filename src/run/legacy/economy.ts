import { getMagazineCapacity } from '../../combat/AttachmentLoadout';
import { v11Attachment, V11_ATTACHMENT_ORDER as ATTACHMENT_ORDER, isAttachmentCompatible as checkAttachment, type AttachmentId, type AttachmentSlots } from '../../data/attachmentDefinitions';
import { PREVIOUS_ATTACHMENT_BALANCE, EXPANDED_ATTACHMENT_BALANCE } from '../../data/previousAttachmentBalance';
import { seededRandom } from '../../exploration/ExplorationRun';
import { generateAttachmentReward } from '../../progression/AttachmentRewards';
import type { AmmoStock } from '../../prototype/labStock';
import { v11Ammo, type LegacyRound, isClassicRound as isRound, type Round } from '../../prototype/rules';
import { RUN_TUNING as T, type RunNode } from './content';
import type { RunPhase } from './campaign';

export interface Inventory {
  hp: number;
  maxHp: number;
  credits: number;
  capacity: number;
  ownedAmmo: AmmoStock;
  attachments: AttachmentSlots;
  ownedAttachments: AttachmentId[];
  mapCharges: number;
  scoutCharges: number;
}
export type RunEffect = { kind: 'ammo'; round: Round }
  | { kind: 'attachment'; item: AttachmentId }
  | { kind: 'heal' | 'credits' | 'capacity' | 'map' | 'scout'; amount: number };
export interface RunOffer {
  id: string;
  effect: RunEffect;
  name: string;
  detail: string;
  price: number;
  hpCost: number;
}

const needsAmmo: Partial<Record<AttachmentId, (owned: AmmoStock) => boolean>> = {
  laserSight: owned => !!owned.vulnerability,
  slimGrip: owned => !!owned.vulnerability,
  ergonomicGrip: owned => !!owned.follow_up,
  tacticalLight: owned => !!(owned.conduit_round || owned.pulse_round),
  laserLightModule: owned => !!owned.vulnerability && !!(owned.conduit_round || owned.pulse_round),
  infraredAimingModule: owned => !!(owned.explosive || owned.highExplosive || owned.stickyCharge || owned.dispersal),
  matchBarrel: hasMultiHit,
  heavyBarrel: hasMultiHit,
  rubberGrip: owned => stockSize(owned) > 0,
};
function hasMultiHit(owned: AmmoStock) {
  return !!(owned.split_round || owned.pulse_round || owned.wedge_round || (owned.pursuit_round &&
    Object.entries(owned).some(([r, n]) => n && isRound(r) && v11Ammo[r as LegacyRound].family !== 'HEALTH')));
}
export function eligibleRunAttachment(bag: Inventory, id: AttachmentId, legacy = false) {
  return checkAttachment(id, 'p220', undefined, 'v11') && !Object.values(bag.attachments).includes(id)
    && (legacy || !bag.ownedAttachments.includes(id)) && needsAmmo[id]?.(bag.ownedAmmo) !== false;
}
export function rollRunAttachment(bag: Inventory, random: () => number, shown: AttachmentId[] = [], legacy = false) {
  const excluded = ATTACHMENT_ORDER.filter(id => shown.includes(id) || !eligibleRunAttachment(bag, id, legacy));
  return generateAttachmentReward(excluded, 'p220', random, undefined, true);
}
export function stockSize(stock: AmmoStock) {
  return Object.entries(stock).reduce((sum, [round, n]) => round === 'standard' ? sum : sum + n, 0);
}

export type AmmoRemovalMode = 'discard' | 'sell';

export function ammoRemovalPreview(run: Inventory & { phase: RunPhase }, mode: AmmoRemovalMode, round: Round, quantity: number) {
  const owned = isRound(round) && round !== 'standard' ? (run.ownedAmmo[round] ?? 0) : 0;
  const unitPrice = mode === 'sell' ? T.salePrice : 0;
  const allowed = mode === 'sell' ? run.phase === 'shop' : mode === 'discard' &&
    (run.phase === 'route' || run.phase === 'reward' || run.phase === 'shop' || run.phase === 'event');
  const valid = allowed && Number.isSafeInteger(quantity) && quantity > 0 && quantity <= owned;
  const removed = valid ? quantity : 0;
  return { valid, owned, remaining: owned - removed, usedAfter: stockSize(run.ownedAmmo) - removed, unitPrice, creditsGain: unitPrice * removed };
}
function offer(effect: RunEffect, name: string, detail: string, price = 0, hpCost = 0): RunOffer {
  const id = effect.kind === 'ammo' ? effect.round : effect.kind === 'attachment' ? effect.item : effect.kind;
  return { id, effect, name, detail, price, hpCost };
}
const ammoOffer = (round: Round, price = 0, hpCost = 0) =>
  offer({ kind: 'ammo', round }, v11Ammo[round as LegacyRound].name, '조우당 보유량 +1발', price, hpCost);
const attachmentOffer = (item: AttachmentId, price = 0) =>
  offer({ kind: 'attachment', item }, v11Attachment(item).name,
    PREVIOUS_ATTACHMENT_BALANCE[item]?.summary ?? EXPANDED_ATTACHMENT_BALANCE[item]?.summary ?? v11Attachment(item).summary, price);
const heal = (amount: number, price = 0) => offer({ kind: 'heal', amount }, '응급 처치', '체력 +' + amount, price);
const map = (price: number, legacy: boolean) => offer({ kind: 'map', amount: 1 }, '찢어진 지도', legacy ? '길 한 곳의 목적지 확인 1회' : '현재부터 세 지점의 유형 확인', price);
const scout = (price: number, legacy: boolean) => offer({ kind: 'scout', amount: 1 }, '야시경 전지', legacy ? '현재 갈림길 전체 유형 확인 1회' : '현재 목적지 한 곳 상세 정찰', price);
const capacity = (price = 0) => offer({ kind: 'capacity', amount: T.capacityUpgrade }, '탄약 주머니', '특수탄 휴대 한도 +' + T.capacityUpgrade + '발', price);

export function fixedOffers(node: RunNode, legacy = false): RunOffer[] {
  const items = node.ammo.map(round => ammoOffer(round));
  switch (node.kind) {
    case 'shop': return [
      ...node.ammo.slice(0, 2).map(id => ammoOffer(id, T.prices.ammo)),
      heal(T.heal, T.prices.heal), map(legacy ? 1 : T.prices.map, legacy), scout(T.prices.scout, legacy), capacity(T.prices.capacity),
    ];
    case 'event': {
      switch (node.event) {
        case 'clinic': return [heal(T.eventHeal), items[0]!];
        case 'relay': return [scout(0, legacy), map(0, legacy), heal(T.eventHeal)];
        case 'cache': return [ammoOffer(node.ammo[0]!, 0, T.riskHp), offer({ kind: 'credits', amount: 2 }, '보급권 회수', '보급권 +2장'), heal(T.eventHeal)];
        case 'workbench': return [capacity(1), items[0]!, heal(T.eventHeal)];
      }
      return [];
    }
    default: return items.slice(0, 3);
  }
}

export function nodeOffers(node: RunNode, bag: Inventory, legacy = false): RunOffer[] {
  if (node.kind === 'boss') return [];
  const fixed = fixedOffers(node, legacy);
  if (node.kind !== 'shop' && node.kind !== 'danger') return fixed;
  const random = seededRandom(node.offerSeed);
  const attachments: AttachmentId[] = [];
  for (let i = 0; i < (node.kind === 'danger' ? 3 : 1); i++) {
    const item = rollRunAttachment(bag, random, attachments, legacy);
    if (item) attachments.push(item);
  }
  if (node.kind === 'danger') return [...attachments.map(id => attachmentOffer(id)), ...fixed].slice(0, 3);
  fixed.splice(2, 0, ...attachments.map(id => attachmentOffer(id, T.prices.attachment)));
  return fixed;
}
export function offerPreview(run: Inventory & { purchased: string[] }, offer: RunOffer, legacy = false) {
  const { effect } = offer;
  const cost = offer.price ? '보급권 ' + offer.price + '장' : offer.hpCost ? '체력 ' + offer.hpCost : '무료';
  let disabled = run.credits < offer.price || run.hp <= offer.hpCost || run.purchased.includes(offer.id);
  let detail = offer.detail;
  if (!legacy && effect.kind === 'map') detail = map(0, false).detail;
  if (!legacy && effect.kind === 'scout') detail = scout(0, false).detail;
  let discardOptions: Round[] = [];
  if (effect.kind === 'ammo') {
    const before = run.ownedAmmo[effect.round] ?? 0;
    detail += ' · ' + before + ' → ' + (before + 1) + '발';
    if (stockSize(run.ownedAmmo) >= run.capacity) {
      discardOptions = Object.keys(run.ownedAmmo).filter(isRound).filter(r => r !== effect.round && (run.ownedAmmo[r] ?? 0) > 0);
      disabled ||= !discardOptions.length;
      detail += ' · 보유 탄약 1발 교환';
    }
  } else if (effect.kind === 'attachment') {
    const { slot } = v11Attachment(effect.item);
    const prev = run.attachments[slot];
    disabled ||= prev === effect.item || (!legacy && run.ownedAttachments.includes(effect.item));
    const oldSize = getMagazineCapacity(run.attachments, undefined, 'p220', 'v11');
    const newSize = getMagazineCapacity({ ...run.attachments, [slot]: effect.item }, undefined, 'p220', 'v11');
    detail += ' · ' + (prev ? v11Attachment(prev).name + ' 유지 · 새 부착물 보관' : '빈 슬롯에 장착') + (slot === 'magazine' ? ' · 장착 시 탄창 ' + oldSize + ' → ' + newSize + '칸' : '');
    if (needsAmmo[effect.item]?.(run.ownedAmmo) === false) detail += ' · 현재 보유탄으로 발동 불가';
  } else if (effect.kind === 'heal') {
    disabled ||= run.hp >= run.maxHp;
    detail = '체력 ' + run.hp + ' → ' + Math.min(run.maxHp, run.hp + effect.amount);
  }
  return { detail, cost, disabled, discardOptions };
}
