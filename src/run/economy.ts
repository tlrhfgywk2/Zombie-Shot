import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ATTACHMENT_DEFINITIONS, ATTACHMENT_ORDER, isAttachmentCompatible, type AttachmentId, type AttachmentRarity, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { seededRandom } from '../exploration/ExplorationRun';
import { generateAttachmentReward } from '../progression/AttachmentRewards';
import type { AmmoStock } from '../prototype/labStock';
import { ammo, isSupport, isRound, type Round } from '../prototype/rules';
import { RUN_TUNING as T, shuffle, type RunNode } from './content';
import type { RunPhase } from './campaign';

import { catalogFor, expandedRounds, sampleRounds, type Generation } from './ammoGeneration';

export interface Inventory {
  hp: number;
  maxHp: number;
  credits: number;
  capacity: number;
  ownedAmmo: AmmoStock;
  attachments: LoadoutSnapshot;
  ownedAttachments: AttachmentId[];
  mapCharges: number;
  ropes: number;
  packs: number;
  injectors: number;
}
export type ItemKind = 'map' | 'rope' | 'pack' | 'injector';
export type Materials = { rounds: Round[]; item: AttachmentId | null };
export type MaterialBag = Pick<Inventory, 'ownedAmmo' | 'ownedAttachments' | 'attachments'>;
export type RunEffect = { kind: 'ammo'; round: Round; amount?: number }
  | { kind: 'gamble' | 'unavailable' }
  | { kind: 'fight'; item: AttachmentId }
  | { kind: 'attachment'; item: AttachmentId }
  | { kind: 'heal' | 'credits' | 'capacity' | ItemKind; amount: number };
export interface RunOffer {
  id: string;
  effect: RunEffect;
  name: string;
  detail: string;
  price: number;
  hpCost: number;
  roundCost?: Round[];
  itemCost?: AttachmentId;
  ropeCost?: number;
  extraCredits?: number;
  requireUsableGear?: boolean;
}

const needsAmmo: Partial<Record<AttachmentId, (owned: AmmoStock) => boolean>> = {
  laserSight: owned => !!owned.vulnerability,
  slimGrip: owned => !!owned.vulnerability,
  ergonomicGrip: owned => !!owned.follow_up,
  tacticalLight: owned => !!(owned.conduct_round || owned.conduit_round || owned.pulse_round),
  laserLightModule: owned => !!owned.vulnerability && !!(owned.conduct_round || owned.conduit_round || owned.pulse_round),
  infraredAimingModule: owned => !!(owned.transmute_round && (owned.wounding_round || owned.serrated_round) || owned.explosive || owned.highExplosive || owned.stickyCharge || owned.dispersal),
  matchBarrel: hasMultiHit,
  heavyBarrel: hasMultiHit,
  rubberGrip: owned => stockSize(owned) > 0,
};
function hasMultiHit(owned: AmmoStock) {
  return !!(owned.fork_round || owned.repeat_round || (owned.linked_round && expandedRounds.some(r => isSupport(r) && owned[r])) || owned.split_round || owned.pulse_round || owned.wedge_round || (owned.pursuit_round &&
    Object.entries(owned).some(([r, n]) => n && isRound(r) && !isSupport(r) && ammo[r].family !== 'HEALTH')));
}
export function eligibleRunAttachment(bag: MaterialBag, id: AttachmentId) {
  return isAttachmentCompatible(id, 'p220') && !Object.values(bag.attachments).includes(id)
    && !bag.ownedAttachments.includes(id) && needsAmmo[id]?.(bag.ownedAmmo) !== false;
}
export function rollRunAttachment(bag: MaterialBag, random: () => number, shown: AttachmentId[] = []) {
  const excluded = ATTACHMENT_ORDER.filter(id => shown.includes(id) || !eligibleRunAttachment(bag, id));
  return generateAttachmentReward(excluded, 'p220', random);
}
export function stockSize(stock: AmmoStock) {
  return Object.entries(stock).reduce((sum, [round, n]) => round === 'standard' ? sum : sum + n, 0);
}

export type AmmoRemovalMode = 'discard' | 'sell';

export function ammoRemovalPreview(run: Inventory & { phase: RunPhase; pending?: unknown; materials?: Materials }, mode: AmmoRemovalMode, round: Round, quantity: number) {
  const owned = isRound(round) && round !== 'standard' ? (run.ownedAmmo[round] ?? 0) : 0;
  const unitPrice = mode === 'sell' ? T.salePrice : 0;
  const allowed = mode === 'sell' ? run.phase === 'shop' : mode === 'discard' &&
    safePhase(run.phase);
  const valid = allowed && !run.pending && !run.materials?.rounds.length && !run.materials?.item && Number.isSafeInteger(quantity) && quantity > 0 && quantity <= owned;
  const removed = valid ? quantity : 0;
  return { valid, owned, remaining: owned - removed, usedAfter: stockSize(run.ownedAmmo) - removed, unitPrice, creditsGain: unitPrice * removed };
}
export const safePhase = (phase: RunPhase) => !['combat', 'victory', 'death'].includes(phase);
export const specialRounds = expandedRounds;
export const freshMaterials = (): Materials => ({ rounds: [], item: null });
export const itemInfo = {
  map: { name: '찢어진 지도', detail: '현재 갈래길의 모든 장소 종류를 확인합니다.' },
  rope: { name: '등반 로프', detail: '선택한 경로 대신 다른 종류의 우회로를 확보합니다.' },
  pack: { name: '비상 탄약팩', detail: '특수탄 ' + T.ammoOffers + '종 중 하나를 골라 조우당 보유량 +' + T.ammoReward + '발' },
  injector: { name: '응급 주사기', detail: '체력 +' + T.injectorHeal },
};
export function offer(id: string, effect: RunEffect, name: string, detail: string, price = 0, hpCost = 0): RunOffer {
  return { id, effect, name, detail, price, hpCost };
}
const ammoOffer = (slot: number, round: Round, amount = T.ammoReward, price = 0) =>
  offer('ammo-' + (slot + 1), { kind: 'ammo', round, amount }, ammo[round].name, '조우당 보유량 +' + amount + '발', price);
export const attachmentOffer = (id: string, item: AttachmentId, price = 0) =>
  offer(id, { kind: 'attachment', item }, ATTACHMENT_DEFINITIONS[item].name, ATTACHMENT_DEFINITIONS[item].summary, price);
export const healing = (price = 0) => offer('heal', { kind: 'heal', amount: T.heal }, '응급 처치', '체력 +' + T.heal, price);
export const capacity = (price = 0) => offer('capacity', { kind: 'capacity', amount: T.capacityUpgrade },
  '탄약 주머니', '특수탄 휴대 한도 +' + T.capacityUpgrade + '발', price);
export const itemOffer = (kind: ItemKind, amount = 1, price = 0) =>
  offer(kind, { kind, amount }, itemInfo[kind].name + (amount > 1 ? ' ×' + amount : ''), itemInfo[kind].detail, price);
export const unavailable = (name: string, detail: string) => offer('unavailable', { kind: 'unavailable' }, name, detail);

export function ammoSample(seed: string, pool: readonly Round[] = specialRounds, amount = T.ammoReward, version: Generation = 5) {
  const candidates = version === 4 ? shuffle(pool, seededRandom(seed)).slice(0, T.ammoOffers) : sampleRounds(seed, pool);
  return candidates.map((r, i) => ammoOffer(i, r, amount));
}
export function rarityItem(bag: MaterialBag, rarity: AttachmentRarity, seed: string) {
  return shuffle(ATTACHMENT_ORDER.filter(id => ATTACHMENT_DEFINITIONS[id].rarity === rarity && eligibleRunAttachment(bag, id)),
    seededRandom(seed))[0];
}

export function nodeOffers(node: RunNode, bag: Inventory, version: Generation = 5, reserve = false): RunOffer[] {
  const candidates = version === 4 || node.id.startsWith('1-') && node.kind === 'normal' ? node.ammo
    : sampleRounds(node.offerSeed + ':p220-v5', expandedRounds, reserve ? bag.ownedAmmo : undefined);
  const rounds = candidates.slice(0, T.ammoOffers).map((r, i) => ammoOffer(i, r));
  const random = seededRandom(node.offerSeed);
  switch (node.kind) {
    case 'boss': case 'event': return [];
    case 'normal': return rounds;
    case 'supply': return ammoSample(node.offerSeed, catalogFor(version), T.ammoReward, version);
    case 'danger': {
      const gear: AttachmentId[] = [];
      for (let i = 0; i < T.ammoOffers; i++) {
        const id = rollRunAttachment(bag, random, gear);
        if (id) gear.push(id);
      }
      return [...gear.map((id, i) => attachmentOffer('gear-' + (i + 1), id)), ...rounds].slice(0, T.ammoOffers);
    }
    case 'shop': {
      const id = rollRunAttachment(bag, random);
      return [...candidates.slice(0, 2).map((r, i) => ammoOffer(i, r, T.ammoReward, T.prices.ammo)),
        ...(id ? [attachmentOffer('gear', id, T.prices.attachment)] : []), healing(T.prices.heal),
        ...(['map', 'rope', 'pack', 'injector'] as const).map(k => itemOffer(k, 1, T.prices[k])), capacity(T.prices.capacity)];
    }
    case 'medical': return [healing()];
    case 'workshop': return [capacity()];
    case 'lockedCache': {
      const item = rarityItem(bag, 'advanced', node.offerSeed);
      if (!item) return [unavailable('고급 부착물', '받을 수 있는 호환 부착물 없음')];
      const reward = { ...attachmentOffer('cache-credits', item), requireUsableGear: true };
      return [{ ...reward, price: T.cacheCredits }, { ...reward, id: 'cache-hp', hpCost: T.cacheHp }];
    }
  }
}

/** 재고가 모자라면 차감 전 상태를 보존한다. 표준탄은 영구 재고에 들어가지 않는다. */
export function afterRounds(stock: AmmoStock, rounds: readonly Round[]): AmmoStock | undefined {
  const left = { ...stock };
  for (const r of rounds) {
    if (!isRound(r) || r === 'standard' || !left[r]) return undefined;
    if (left[r] === 1) delete left[r];
    else left[r] = left[r]! - 1;
  }
  return left;
}

export function offerPreview(run: Inventory & { purchased: string[] }, o: RunOffer) {
  const { effect } = o;
  const costs: string[] = [];
  if (o.price) costs.push('보급권 ' + o.price + '장');
  if (o.hpCost) costs.push('체력 ' + o.hpCost);
  if (o.ropeCost) costs.push('등반 로프 ' + o.ropeCost + '개');
  if (o.roundCost) costs.push('보유 특수탄 ' + o.roundCost.map(r => ammo[r].name).join(' + '));
  if (o.itemCost) costs.push(ATTACHMENT_DEFINITIONS[o.itemCost].name + ' 반납');
  const left = afterRounds(run.ownedAmmo, o.roundCost ?? []);
  let reason = '';
  if (run.purchased.includes(o.id)) reason = '구매 완료';
  else if (run.credits < o.price) reason = '보급권 부족';
  else if (run.hp <= o.hpCost) reason = '체력 부족';
  else if (run.ropes < (o.ropeCost ?? 0)) reason = '로프 부족';
  else if (!left || (o.itemCost && !run.ownedAttachments.includes(o.itemCost))) reason = '재료 부족';
  let detail = o.detail;
  let discardOptions: Round[] = [];
  let overflow = 0;
  if (effect.kind === 'unavailable') reason = o.detail;
  if (effect.kind === 'ammo') {
    if (!isRound(effect.round) || effect.round === 'standard') reason = '선택할 수 없는 탄약';
    overflow = Math.max(0, stockSize(left ?? {}) + (effect.amount ?? 1) - run.capacity);
    if (overflow) {
      discardOptions = specialRounds.filter(r => r !== effect.round && (left?.[r] ?? 0) > 0);
      if (discardOptions.reduce((n, r) => n + left![r]!, 0) < overflow) reason ||= '교환할 보유 특수탄 부족';
    }
  } else if (effect.kind === 'attachment' || effect.kind === 'fight') {
    const item = ATTACHMENT_DEFINITIONS[effect.item];
    if (!isAttachmentCompatible(effect.item, 'p220') || run.ownedAttachments.includes(effect.item)) reason ||= '이미 보유한 부착물';
    const equipped = { ...run.attachments };
    if (o.itemCost) {
      const slot = ATTACHMENT_DEFINITIONS[o.itemCost].slot;
      if (equipped[slot] === o.itemCost) delete equipped[slot];
      if (ATTACHMENT_DEFINITIONS[o.itemCost].rarity !== item.rarity) reason ||= '등급 불일치';
    }
    const prev = equipped[item.slot];
    detail += ' · ' + (prev ? ATTACHMENT_DEFINITIONS[prev].name + ' 유지 · 새 부착물 보관' : '빈 슬롯에 장착');
    if (item.slot === 'magazine' || (o.itemCost && ATTACHMENT_DEFINITIONS[o.itemCost].slot === 'magazine')) {
      if (!prev || !o.itemCost) equipped[item.slot] = effect.item;
      detail += ' · ' + (prev && !o.itemCost ? '장착 시 ' : '') + '탄창 ' + getMagazineCapacity(run.attachments) + ' → ' + getMagazineCapacity(equipped) + '칸';
    }
    if (needsAmmo[effect.item]?.(left ?? {}) === false) {
      detail += ' · 현재 보유탄으로 발동 불가';
      if (o.requireUsableGear || o.itemCost || o.roundCost || effect.kind === 'fight') reason ||= '발동에 필요한 보유탄 부족';
    }
  } else if (effect.kind === 'heal') {
    if (run.hp >= run.maxHp) reason ||= '체력 가득 참';
    detail = '체력 ' + run.hp + ' → ' + Math.min(run.maxHp, run.hp + effect.amount);
  }
  if (o.extraCredits) detail += ' · 보급권 +' + o.extraCredits + '장';
  return { detail, cost: costs.join(' · ') || '무료', disabled: !!reason, reason, discardOptions, overflow, remaining: left ?? {} };
}
