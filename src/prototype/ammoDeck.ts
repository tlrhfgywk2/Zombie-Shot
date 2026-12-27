import { FORM_TUNING as F } from './metamorphosis';
import type { Throwable } from './throwables';
import { compatible, reusable, MODS, perkIds, type PhysicalRound, type Perk, type Zone } from './tactics';
import { seededRandom } from '../exploration/ExplorationRun';
import { shuffle } from '../run/random';
import type { BalanceEra } from '../data/previousAttachmentBalance';
import { isRoundForEra, type Round } from './ammoCatalog';
import type { AmmoStock } from './labStock';

export const BASE_STANDARDS = 10;
export const HAND_SIZE = 6;
export const OPENING_DRAW_BONUS = 2;
export const PREVIOUS_STANDARDS = 8;
export type DeckSeed = {
  throwables?: readonly (Throwable | null)[];
  overcharge?: boolean;
  corrosion?: boolean;
  branch?: 1 | 2;
  legacyEmptyWingbeat?: boolean;
  legacyFixedWounds?: boolean;
  legacyShockCharge?: boolean;
  rules?: import('../run/operation').Operation;
  finalBoss?: import('./finalParts').FinalBoss;
  tileBlast?: boolean;
  hpGroup?: 1 | 2 | 3 | 4;
  copies?: readonly Cartridge[];
  perks?: readonly Perk[];
  zone?: Zone;
  bossFloor?: number;
  standardCount?: number; legacyDraw?: boolean; legacyOpeningHand?: boolean; seed: string; depth: number; encounterId: string; stageId: string };
export type Cartridge = PhysicalRound;
export function validDArsenal({ copies, perks = [], throwables, overcharge }: DeckSeed) {
  if (!Array.isArray(copies) || !copies.length || !Array.isArray(perks)) return false;
  const ids = new Set<number>();
  for (const c of copies) {
    if (!c || !Number.isSafeInteger(c.id) || c.id < 0 || ids.has(c.id) || !isRoundForEra(c.round, 'current') ||
        (!throwables && (c.round === 'stop' || c.round === 'lure')) ||
        (c.mod === 'overcharge' && (!throwables || !overcharge)) ||
        (c.mod !== undefined && !compatible(c.mod, c.round))) return false;
    ids.add(c.id);
  }
  return new Set(perks).size === perks.length && Array.from(perks).every(p => perkIds.includes(p) && (p !== 'chamber' || !!throwables));
}

export interface AmmoDeck {
  /** 작전 시작이 아닌 이번 교전 진입 시점의 영구 덱. 재셔플·소진은 이 값을 바꾸지 않는다. */
  standardCount?: number;
  incinerated?: number[];
  chamber?: Cartridge;
  exhausted?: Cartridge[];
  arsenalIds?: number[];
  corroded?: number[];
  corrosion?: boolean;
  /** 예고에서만 채워지는 임시 자리. 아이디·탄종은 공개하지 않는다. */
  randomRetention?: number;
  key: string;
  physical?: boolean;
  openingHeat?: number;
  exchanged?: number;
  drawPerTurn: number;
  scalesReduction?: number;
  shuffleIndex: number;
  reshuffled: number;
  lastDiscarded: number;
  /** 현재 손 앞쪽에서 직전 턴에 보존한 실탄 수. 새로 뽑을 수량에는 포함하지 않는다. */
  retained: number;
  draw: Cartridge[];
  hand: Cartridge[];
  discard: Cartridge[];
}

// 이 객체는 판정기의 비공개 전투 복사본에 속한다. 탄창은 원래 손의 순서를 바꾸지 않는다.
export function startDeck(owned: AmmoStock, { seed, depth, encounterId, stageId, standardCount, legacyDraw, legacyOpeningHand, copies: arsenal, throwables, corrosion }: DeckSeed,
  { drawPerTurn = legacyDraw ? 5 : HAND_SIZE, openingMagazine = false } = {}, era: BalanceEra = 'current'): AmmoDeck {
  const key = JSON.stringify(['ammo-v1', seed, depth, encounterId, stageId]);
  const copies: Cartridge[] = arsenal ? [...arsenal] : [];
  const standard = standardCount ?? owned.standard ?? BASE_STANDARDS;
  if (!Number.isSafeInteger(standard) || standard < 0) throw new RangeError('표준탄 보유량 오류');
  const counts = { ...owned, standard };
  const ids = Object.keys(counts);
  if (ids.some(id => !isRoundForEra(id, era)) || copies.some(c => !isRoundForEra(c.round, era))) {
    throw new RangeError('해당 판본에서 사용할 수 없는 탄약입니다.');
  }
  if (!arsenal) for (const round of ids.filter(id => isRoundForEra(id, era)).sort()) {
    for (let i = 0; i < counts[round]!; i++) copies.push({ id: copies.length, round });
  }
  const deck: AmmoDeck = { key, ...(arsenal && { physical: true }), drawPerTurn, shuffleIndex: 0, reshuffled: 0, lastDiscarded: 0, retained: 0,
    draw: shuffle(copies, seededRandom(key + ':0')), hand: [], discard: [] };
  if (throwables) {
    deck.exhausted = [];
    deck.arsenalIds = copies.map(c => c.id);
    if (era === 'v28') deck.standardCount = copies.filter(c => c.round === 'standard').length;
  }
  const heat = dealHand(deck, openingMagazine && !legacyOpeningHand ? OPENING_DRAW_BONUS : 0);
  if (throwables && corrosion) deck.corrosion = true;
  if (heat) deck.openingHeat = heat;
  return deck;
}

export function drawSchedule(deck: Pick<AmmoDeck, 'drawPerTurn'>, bonus: number, scales: boolean) {
  const scheduled = deck.drawPerTurn + bonus;
  const reduction = scales ? Math.min(F.drawPenalty, Math.max(0, scheduled - F.drawFloor)) : 0;
  return { scheduled, reduction };
}

export function dealHand(deck: AmmoDeck, bonus = 0, scales = false) {
  if (deck.hand.length !== deck.retained) return 0;
  delete deck.exchanged;
  const { scheduled, reduction } = drawSchedule(deck, bonus, scales);
  if (reduction) deck.scalesReduction = reduction;
  else delete deck.scalesReduction;
  const heat = drawCards(deck, scheduled - reduction);
  if (deck.corrosion) {
    delete deck.corrosion;
    applyCorrosion(deck);
  }
  assertOwnership(deck);
  return heat;
}

// 매 반복마다 손 밖의 실탄이 하나 줄어든다. 보존한 탄은 이 경로를 통과하지 않는다.
function drawCards(deck: AmmoDeck, count: number) {
  deck.reshuffled = 0;
  let heat = 0;
  while (count > 0 && (deck.draw.length || deck.discard.length)) {
    if (!deck.draw.length) {
      deck.reshuffled = deck.discard.length;
      deck.draw = shuffle(deck.discard, seededRandom(deck.key + ':' + ++deck.shuffleIndex));
      deck.discard = [];
    }
    const copy = deck.draw.pop()!;
    deck.hand.push(copy);
    if (copy.mod === 'preheat') heat += MODS.preheat.value;
    if (copy.mod !== 'light') count--;
  }
  return heat;
}

export function canExchangeCard(deck: AmmoDeck) {
  return deck.exchanged === undefined && !!(deck.draw.length || deck.discard.length);
}

export function exchangeCard(deck: AmmoDeck, id: number) {
  const i = deck.hand.findIndex(c => c.id === id);
  if (i < 0 || !canExchangeCard(deck)) return;
  const copy = deck.hand.splice(i, 1)[0]!;
  if (i < deck.retained) deck.retained--;
  deck.exchanged = id;
  const heat = drawCards(deck, 1);
  deck.discard.push(copy);
  assertOwnership(deck);
  return heat;
}

export function retainUnused(deck: AmmoDeck, fired: Set<number>, keep: Set<number>, reserve: boolean, turn: number) {
  const unused = deck.hand.filter(c => !fired.has(c.id));
  for (const c of unused) if (c.mod === 'retain') keep.add(c.id);
  const choices = unused.filter(c => !keep.has(c.id));
  if (reserve && choices.length) {
    const index = Math.floor(seededRandom(deck.key + ':reserve:' + turn)() * choices.length);
    keep.add(choices[index]!.id);
  }
}

export function discardHand(deck: AmmoDeck, keep: ReadonlySet<number> = new Set()) {
  if (!deck.hand.length) return;
  const retained: Cartridge[] = [];
  for (const copy of deck.hand) {
    if (keep.has(copy.id)) retained.push(copy);
    else deck.discard.push(copy);
  }
  deck.lastDiscarded = deck.hand.length - retained.length;
  deck.hand = retained;
  deck.retained = retained.length;
  deck.reshuffled = 0;
}

export function exhausts(deck: AmmoDeck, copy: Cartridge) {
  return copy.round === 'stop' || copy.mod === 'overcharge' || !!deck.corroded?.includes(copy.id)
    || !!deck.incinerated?.includes(copy.id);
}

function circulating(deck: AmmoDeck) {
  return [...deck.draw, ...deck.hand, ...deck.discard, ...(deck.chamber ? [deck.chamber] : [])];
}

// 발사 도중에는 입력 실탄의 원래 소유 위치를 그대로 잠그고, 정산 시에만 이동한다.
export function assertOwnership(deck: AmmoDeck) {
  if (!deck.arsenalIds) return;
  const owned = [...circulating(deck), ...deck.exhausted!];
  const ids = new Set(owned.map(c => c.id));
  if (owned.length !== deck.arsenalIds.length || ids.size !== owned.length ||
      deck.arsenalIds.some(id => !ids.has(id)) || deck.retained < 0 || deck.retained > deck.hand.length ||
      deck.incinerated?.some(id => !deck.exhausted!.some(c => c.id === id && c.round === 'standard')) ||
      deck.corroded?.some(id => !ids.has(id)) || deck.exhausted!.some(c => !exhausts(deck, c))) {
    throw new Error('교전 실탄 소유권 불일치');
  }
}

export function applyCorrosion(deck: AmmoDeck) {
  const choices = deck.hand.filter(c => !exhausts(deck, c));
  let reusableCount = circulating(deck).filter(c => reusable(c) && !exhausts(deck, c)).length;
  const selected: number[] = [];
  for (const c of shuffle(choices, seededRandom(deck.key + ':corrosion:' + (deck.corroded?.length ?? 0)))) {
    if (reusable(c)) {
      if (reusableCount <= 1) continue;
      reusableCount--;
    }
    selected.push(c.id);
    if (selected.length === 2) break;
  }
  deck.corroded = [...deck.corroded ?? [], ...selected];
  return selected;
}

export function settleHand(deck: AmmoDeck, fired: Set<number>, keep: Set<number>, reserve: boolean, turn: number,
  carriedId?: number, forecast = false, burnId?: number) {
  delete deck.randomRetention;
  const previous = deck.chamber;
  if (previous && fired.has(previous.id)) {
    delete deck.chamber;
    deck.hand.unshift(previous);
  }
  if (carriedId !== undefined) {
    const index = deck.hand.findIndex(c => c.id === carriedId);
    if (index < 0 || deck.chamber || fired.has(carriedId)) throw Error('이월 실탄 오류');
    deck.chamber = deck.hand.splice(index, 1)[0]!;
  }
  if (burnId !== undefined && fired.has(burnId)) (deck.incinerated ??= []).push(burnId);
  deck.hand = deck.hand.filter(c => {
    if (!fired.has(c.id) || !exhausts(deck, c)) return true;
    (deck.exhausted ??= []).push(c);
    keep.delete(c.id);
    return false;
  });
  retainUnused(deck, fired, keep, reserve && !forecast, turn);
  if (forecast && reserve) {
    const placeholder = deck.hand.find(c => !fired.has(c.id) && !keep.has(c.id));
    if (placeholder) {
      deck.randomRetention = placeholder.id;
      keep.add(placeholder.id);
    }
  }
  deck.retained = deck.lastDiscarded = 0;
  discardHand(deck, keep);
  assertOwnership(deck);
}

export function clearCombatDeck(deck: AmmoDeck) {
  if (deck.chamber) deck.discard.push(deck.chamber);
  deck.discard.push(...deck.exhausted ?? []);
  deck.exhausted = [];
  delete deck.chamber;
  delete deck.corrosion;
  delete deck.corroded;
  delete deck.incinerated;
  delete deck.randomRetention;
  discardHand(deck);
  assertOwnership(deck);
}

// 탄종만 지정한 모의 전투는 손의 왼쪽부터 한 발씩 배정한다. 실제 입력은 예약한 ID를 쓴다.
export function firstCopies(deck: AmmoDeck, magazine: readonly Round[]) {
  if (deck.physical) return [];
  const hand = [...deck.hand];
  return magazine.map(round => {
    const index = hand.findIndex(c => c.round === round);
    return index < 0 ? -1 : hand.splice(index, 1)[0]!.id;
  });
}

// 표준탄이 한 발도 없을 때도 0을 명시해 시험장의 무한 재고와 구분한다.
export function countRounds(copies: readonly Cartridge[]): AmmoStock {
  const counts: AmmoStock = { standard: 0 };
  for (const { round } of copies) counts[round] = (counts[round] ?? 0) + 1;
  return counts;
}

export function matchesHand(deck: AmmoDeck, magazine: readonly Round[], ids: unknown): ids is number[] {
  return Array.isArray(ids) && ids.length === magazine.length && new Set(ids).size === ids.length &&
    Array.from(magazine).every((round, i) => deck.hand.some(copy => copy.id === ids[i] && copy.round === round));
}
