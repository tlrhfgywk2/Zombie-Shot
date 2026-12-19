import type { BalanceEra } from '../data/previousAttachmentBalance';
import { isRoundForEra, type Round } from './rules';

/** 영구 특수탄 재고와 장전 가능 수량. 손에서 센 수량에만 표준탄 항목이 있다. */
export type AmmoStock = Partial<Record<Round, number>>;
type Slots = readonly (Round | null)[];

export function restoreStock(owned: AmmoStock, era: BalanceEra = 'current'): AmmoStock {
  if (!Object.entries(owned).every(([round, count]) => isRoundForEra(round, era) && round !== 'standard' && Number.isSafeInteger(count) && count >= 0)) {
    throw new RangeError('특수탄 보유량은 0 이상의 정수여야 합니다.');
  }
  return { ...owned };
}

export function availableAmmo(stock: AmmoStock, round: Round, reserved: Slots = []): number {
  if (round === 'standard' && !Object.hasOwn(stock, round)) return Infinity;
  const count = stock[round] ?? 0;
  if (!Number.isSafeInteger(count) || count < 0) return 0;
  return count - reserved.filter(slot => slot === round).length;
}

/** The leftmost visible reservations take precedence after a capacity or stock change. */
export function normalizeReservations(stock: AmmoStock, slots: Slots, capacity: number, era: BalanceEra = 'current'): (Round | null)[] {
  const visible: (Round | null)[] = [];
  for (let index = 0; index < capacity; index++) {
    const round = slots[index];
    visible.push(isRoundForEra(round, era) && availableAmmo(stock, round, visible) > 0 ? round : null);
  }
  return visible;
}

export function canReserve(stock: AmmoStock, slots: Slots, era: BalanceEra = 'current'): boolean {
  const legal = normalizeReservations(stock, slots, slots.length, era);
  return slots.every((slot, index) => legal[index] === slot);
}

/** Called only for an actually fired cartridge after the whole magazine was reserved. */
export function spendRound(stock: AmmoStock, round: Round): AmmoStock {
  if (round === 'standard') return stock;
  const available = availableAmmo(stock, round);
  if (available < 1) throw new RangeError('남은 탄약이 부족합니다.');
  return { ...stock, [round]: available - 1 };
}
