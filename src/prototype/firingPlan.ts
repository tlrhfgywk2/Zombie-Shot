import { dischargeEligible, type Round } from './ammoCatalog';
import { matchesHand, type Cartridge } from './ammoDeck';
import type { LabEncounter } from './labEncounter';
import { overheated } from './tactics';
import { rawCharge } from './weaponCharge';

type PlanInput = {
  copyIds?: readonly number[];
  cells?: readonly number[];
  reserveId?: number;
  dischargeId?: number;
  dischargeIndex?: number;
  pass?: boolean;
  forceCool?: boolean;
  advance?: boolean;
};

export interface FiringEntry {
  /** 판정기가 실제 사용한 실탄에만 표시한다. */
  exhausts?: true;
  returned?: true;
  copy: Cartridge;
  /** 약실에는 정규 칸이 없다. 정규 칸은 0부터, 발사 순번은 1부터 센다. */
  cell: number | null;
  ordinal: number;
  eventId: string;
}

export interface FiringPlan {
  capacity: number;
  loaded: number;
  reserved?: Cartridge;
  entries: FiringEntry[];
  dischargeIndex?: number;
}

// 입력에는 정규 칸만 허용한다. 약실 실탄은 교전 상태에서만 가져온다.
export function firingPlan(start: LabEncounter, capacity: number, slots: readonly Round[], input: PlanInput): FiringPlan | undefined {
  const { deck } = start;
  const { copyIds, reserveId, dischargeId, cells = slots.map((_, i) => i) } = input;
  const skip = input.forceCool || input.pass || input.advance;
  if ([input.pass, input.forceCool, input.advance].some(flag => flag !== undefined && flag !== true) ||
      start.phase !== 'planning' || !deck || !Number.isSafeInteger(capacity) || capacity < 1 ||
      slots.length > capacity || !matchesHand(deck, slots, copyIds) || !Array.isArray(cells) || cells.length !== slots.length ||
      Array.from(cells).some((cell, i) => !Number.isSafeInteger(cell) || cell < 0 || cell >= capacity || (i > 0 && cell <= cells[i - 1]!)) ||
      input.dischargeIndex !== undefined || Object.hasOwn(input, 'chamberId') ||
      (skip && (slots.length || dischargeId !== undefined || reserveId !== undefined)) ||
      [input.forceCool, input.pass, input.advance].filter(Boolean).length > 1) return;
  const entries: FiringEntry[] = [];
  function append(copy: Cartridge, cell: number | null) {
    entries.push({ copy, cell, ordinal: entries.length + 1, eventId: start.turns + '/' + copy.id });
  }
  const plan: FiringPlan = { capacity, loaded: slots.length, entries };
  if (skip) return plan;
  if (overheated(start) && (slots.length || reserveId !== undefined)) return;
  if (deck.chamber) {
    if (!start.perks?.includes('chamber') || copyIds.includes(deck.chamber.id)) return;
    append(deck.chamber, null);
  }
  for (const [index, id] of copyIds.entries()) {
    const copy = deck.hand.find(c => c.id === id)!;
    if (id === reserveId) {
      if (!start.perks?.includes('chamber') || index !== slots.length - 1 || !entries.length ||
          !start.enemies.some(e => e.hp > 0)) return;
      plan.reserved = copy;
    } else append(copy, cells[index]!);
  }
  if (reserveId !== undefined && !plan.reserved) return;
  if (dischargeId !== undefined) {
    const index = entries.findIndex(e => e.copy.id === dischargeId);
    if (!rawCharge(start.weaponCharge) || !dischargeEligible(entries.map(e => e.copy.round), index)) return;
    plan.dischargeIndex = index;
  }
  return plan;
}
