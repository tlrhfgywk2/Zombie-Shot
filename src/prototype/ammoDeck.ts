import { seededRandom } from '../exploration/ExplorationRun';
import { shuffle } from '../run/random';
import { isRound, type Round } from './ammoCatalog';
import type { AmmoStock } from './labStock';

export const BASE_STANDARDS = 10;
export const HAND_SIZE = 6;
export const OPENING_DRAW_BONUS = 2;
export const PREVIOUS_STANDARDS = 8;
export type DeckSeed = { standardCount?: number; legacyDraw?: boolean; legacyOpeningHand?: boolean; seed: string; depth: number; encounterId: string; stageId: string };
export type Cartridge = { readonly id: number; readonly round: Round };
export interface AmmoDeck {
  key: string;
  drawPerTurn: number;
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
export function startDeck(owned: AmmoStock, { seed, depth, encounterId, stageId, standardCount, legacyDraw, legacyOpeningHand }: DeckSeed,
  { drawPerTurn = legacyDraw ? 5 : HAND_SIZE, openingMagazine = false } = {}): AmmoDeck {
  const key = JSON.stringify(['ammo-v1', seed, depth, encounterId, stageId]);
  const copies: Cartridge[] = [];
  const standard = standardCount ?? owned.standard ?? BASE_STANDARDS;
  if (!Number.isSafeInteger(standard) || standard < 0) throw new RangeError('표준탄 보유량 오류');
  const counts = { ...owned, standard };
  for (const round of Object.keys(counts).filter(isRound).sort()) {
    for (let i = 0; i < counts[round]!; i++) copies.push({ id: copies.length, round });
  }
  const deck = { key, drawPerTurn, shuffleIndex: 0, reshuffled: 0, lastDiscarded: 0, retained: 0,
    draw: shuffle(copies, seededRandom(key + ':0')), hand: [], discard: [] };
  dealHand(deck, openingMagazine && !legacyOpeningHand ? OPENING_DRAW_BONUS : 0);
  return deck;
}

export function dealHand(deck: AmmoDeck, bonus = 0) {
  if (deck.hand.length !== deck.retained) return;
  deck.reshuffled = 0;
  // 뽑기 수가 남은 실탄보다 커도 현재 손에 들어간 탄은 다시 뽑지 않는다.
  const size = deck.retained + Math.min(deck.drawPerTurn + bonus, deck.draw.length + deck.discard.length);
  while (deck.hand.length < size) {
    if (!deck.draw.length) {
      deck.reshuffled = deck.discard.length;
      deck.draw = shuffle(deck.discard, seededRandom(deck.key + ':' + ++deck.shuffleIndex));
      deck.discard = [];
    }
    deck.hand.push(deck.draw.pop()!);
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

// 탄종만 지정한 모의 전투는 손의 왼쪽부터 한 발씩 배정한다. 실제 입력은 예약한 ID를 쓴다.
export function firstCopies(deck: AmmoDeck, magazine: readonly Round[]) {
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
    magazine.every((round, i) => deck.hand.some(copy => copy.id === ids[i] && copy.round === round));
}
