import { isV14OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { AttachmentSlot } from '../combat/types';
import { canUpgrade, isAttachmentCompatible, type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { canReserve, normalizeReservations, type AmmoStock } from './labStock';
import { isRoundForEra, lockMagazine, type Round } from './rules';

// 접힌 칸에는 탄종 선호만 남는다. 다시 펼칠 때 현재 잔량을 기준으로 예약한다.
export class MagazinePlan {
  slots: readonly (Round | null)[];
  loadout: Readonly<LoadoutSnapshot>;
  private turns = 0;
  private hidden: (Round | null)[] = [];

  constructor(loadout: LoadoutSnapshot, rounds: readonly (Round | null)[], stock: AmmoStock, private readonly era: BalanceEra = 'current') {
    this.loadout = Object.freeze({ ...loadout });
    this.slots = Object.freeze(normalizeReservations(stock, rounds, this.capacity(loadout), this.era));
  }

  private capacity(loadout: LoadoutSnapshot) {
    return getMagazineCapacity(loadout, undefined, 'p220', this.era, this.turns);
  }

  get openingCapacity() {
    return getMagazineCapacity(this.loadout, undefined, 'p220', this.era);
  }

  setLevel(id: AttachmentId, level: number) {
    if (!isV14OrLater(this.era) || !canUpgrade(id, this.era) || !Number.isSafeInteger(level) || level < 0) return false;
    const levels = { ...this.loadout.levels, [id]: level };
    this.loadout = Object.freeze({ ...this.loadout, levels });
    return true;
  }

  get locked() {
    return lockMagazine(this.slots, this.capacity(this.loadout), this.era);
  }

  fit(stock: AmmoStock, turns = this.turns) {
    this.turns = turns;
    if (this.capacity(this.loadout) !== this.slots.length) this.setLoadout(this.loadout, stock);
    const next = normalizeReservations(stock, this.slots, this.slots.length, this.era);
    if (next.some((r, i) => r !== this.slots[i])) this.slots = Object.freeze(next);
  }

  setLoadout(next: LoadoutSnapshot, stock: AmmoStock) {
    const capacity = this.capacity(next);
    if (capacity !== this.slots.length) {
      const arranged = [...this.slots, ...this.hidden];
      this.hidden = arranged.slice(capacity);
      this.slots = Object.freeze(normalizeReservations(stock, arranged, capacity, this.era));
    }
    this.loadout = Object.freeze({ ...next });
  }

  equip(slot: AttachmentSlot, id: AttachmentId | undefined, stock: AmmoStock) {
    if (id && !isAttachmentCompatible(id, 'p220', slot, this.era)) return false;
    const next = { ...this.loadout };
    if (id) next[slot] = id;
    else delete next[slot];
    this.setLoadout(next, stock);
    return true;
  }

  candidate(index: number, round: Round | null, stock: AmmoStock) {
    if (!Number.isInteger(index) || index < 0 || index >= this.slots.length || (round !== null && !isRoundForEra(round, this.era))) return;
    const next = this.slots.map((r, i) => (i === index ? round : r));
    return canReserve(stock, next, this.era) ? next : undefined;
  }

  edit(index: number, round: Round | null, stock: AmmoStock) {
    const next = this.candidate(index, round, stock);
    if (!next) return false;
    this.slots = Object.freeze(next);
    return true;
  }

  swap(a: number, b: number) {
    if (this.slots[a] === undefined || this.slots[b] === undefined) return false;
    const next = [...this.slots];
    [next[a], next[b]] = [next[b]!, next[a]!];
    this.slots = Object.freeze(next);
    return true;
  }

  load(rounds: readonly Round[], stock: AmmoStock) {
    if (rounds.length > this.slots.length) return false;
    const locked = lockMagazine(rounds, rounds.length, this.era);
    if (!locked || !canReserve(stock, locked, this.era)) return false;
    this.slots = Object.freeze(normalizeReservations(stock, locked, this.slots.length, this.era));
    this.hidden = [];
    return true;
  }

  clear() {
    this.slots = Object.freeze(this.slots.map(() => null));
    this.hidden = [];
  }
}
