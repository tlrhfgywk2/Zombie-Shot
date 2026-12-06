import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ATTACHMENT_DEFINITIONS, ATTACHMENT_ORDER, type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { seededRandom } from '../exploration/ExplorationRun';
import { generateAttachmentReward } from '../progression/AttachmentRewards';
import type { AmmoStock } from '../prototype/labStock';
import { ammo, isRound, type Round } from '../prototype/rules';
import { RUN_TUNING as T, type RunNode } from './content';
import type { RunPhase } from './campaign';

export interface Inventory {
  hp: number;
  maxHp: number;
  credits: number;
  capacity: number;
  ownedAmmo: AmmoStock;
  attachments: LoadoutSnapshot;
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
    Object.entries(owned).some(([r, n]) => n && isRound(r) && ammo[r].family !== 'HEALTH')));
}
export function rollRunAttachment(bag: Inventory, random: () => number, shown: AttachmentId[] = []) {
  const excluded = ATTACHMENT_ORDER.filter(id => shown.includes(id) || Object.values(bag.attachments).includes(id)
    || needsAmmo[id]?.(bag.ownedAmmo) === false);
  return generateAttachmentReward(excluded, 'p220', random);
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
  offer({ kind: 'ammo', round }, ammo[round].name, '조우당 보유량 +1발', price, hpCost);
const attachmentOffer = (item: AttachmentId, price = 0) =>
  offer({ kind: 'attachment', item }, ATTACHMENT_DEFINITIONS[item].name, ATTACHMENT_DEFINITIONS[item].summary, price);
const heal = (amount: number, price = 0) => offer({ kind: 'heal', amount }, '응급 처치', '체력 +' + amount, price);
const map = (price = 0) => offer({ kind: 'map', amount: 1 }, '찢어진 지도', '길 한 곳의 목적지 확인 1회', price);
const scout = (price = 0) => offer({ kind: 'scout', amount: 1 }, '야시경 전지', '현재 갈림길 전체 유형 확인 1회', price);
const capacity = (price = 0) => offer({ kind: 'capacity', amount: T.capacityUpgrade }, '탄약 주머니', '특수탄 휴대 한도 +' + T.capacityUpgrade + '발', price);

export function nodeOffers(node: RunNode, bag: Inventory): RunOffer[] {
  const items = node.ammo.map(round => ammoOffer(round));
  const random = seededRandom(node.offerSeed);
  const attachments: AttachmentId[] = [];
  for (let i = 0; i < (node.kind === 'danger' ? 3 : 1); i++) {
    const item = rollRunAttachment(bag, random, attachments);
    if (item) attachments.push(item);
  }
  switch (node.kind) {
    case 'normal': return items.slice(0, 3);
    case 'danger': return [...attachments.map(id => attachmentOffer(id)), ...items].slice(0, 3);
    case 'shop': return [
      ...node.ammo.slice(0, 2).map(id => ammoOffer(id, T.prices.ammo)),
      ...attachments.map(id => attachmentOffer(id, T.prices.attachment)),
      heal(T.heal, T.prices.heal), map(T.prices.map), scout(T.prices.scout), capacity(T.prices.capacity),
    ];
    case 'event': {
      switch (node.event) {
        case 'clinic': return [heal(T.eventHeal), items[0]!];
        case 'relay': return [scout(), map(), heal(T.eventHeal)];
        case 'cache': return [ammoOffer(node.ammo[0]!, 0, T.riskHp), offer({ kind: 'credits', amount: 2 }, '보급권 회수', '보급권 +2장'), heal(T.eventHeal)];
        case 'workbench': return [capacity(1), items[0]!, heal(T.eventHeal)];
      }
      return [];
    }
    case 'boss': return [];
  }
}
export function offerPreview(run: Inventory & { purchased: string[] }, offer: RunOffer) {
  const { effect } = offer;
  const cost = offer.price ? '보급권 ' + offer.price + '장' : offer.hpCost ? '체력 ' + offer.hpCost : '무료';
  let disabled = run.credits < offer.price || run.hp <= offer.hpCost || run.purchased.includes(offer.id);
  let detail = offer.detail;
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
    const { slot } = ATTACHMENT_DEFINITIONS[effect.item];
    const prev = run.attachments[slot];
    disabled ||= prev === effect.item;
    const oldSize = getMagazineCapacity(run.attachments);
    const newSize = getMagazineCapacity({ ...run.attachments, [slot]: effect.item });
    detail += ' · ' + (prev ? ATTACHMENT_DEFINITIONS[prev].name + ' 교체' : '빈 슬롯에 장착') + ' · 탄창 ' + oldSize + ' → ' + newSize + '칸';
    if (needsAmmo[effect.item]?.(run.ownedAmmo) === false) detail += ' · 현재 보유탄으로 발동 불가';
  } else if (effect.kind === 'heal') {
    disabled ||= run.hp >= run.maxHp;
    detail = '체력 ' + run.hp + ' → ' + Math.min(run.maxHp, run.hp + effect.amount);
  }
  return { detail, cost, disabled, discardOptions };
}
