import type { BalanceEra } from '../data/previousAttachmentBalance';
import { equipmentName, resolvedAttachment, type AttachmentId, type AttachmentLevels } from '../data/attachmentDefinitions';
import type { LabFrame } from './labEncounter';
import { isSupport, type Round } from './ammoCatalog';

export const placementReasons = {
  streak: '앞선 같은 탄종 1발당', consecutive: '직전과 같은 탄종', second: '두 번째 탄약', last: '마지막 탄약',
  odd: '홀수 번째', even: '짝수 번째', afterSupport: '지원탄 직후', distinct: '모두 다름',
};
export type Placement = keyof typeof placementReasons;

export function gripRule(id?: AttachmentId, levels?: AttachmentLevels, era: BalanceEra = 'current') {
  const item = id && resolvedAttachment(id, levels, era);
  const mod = item?.modifiers[0];
  if (item?.slot !== 'grip' || mod?.kind !== 'baseDamage' || !Object.hasOwn(placementReasons, mod.condition)) return;
  return { id, name: equipmentName(item.id, levels, era), condition: mod.condition as Placement, value: mod.value };
}

// slot은 빈 칸을 뺀 0 기반 순번이다. 빈 칸을 살필 때는 탄종을 추정하지 않는다.
export function placementMatches(condition: Placement, slot: number, length: number, previous?: Round,
  magazine?: readonly Round[]) {
  switch (condition) {
    case 'second': return slot === 1;
    case 'last': return slot === length - 1;
    case 'odd': return slot % 2 === 0;
    case 'even': return slot % 2 === 1;
    case 'afterSupport': return !!previous && isSupport(previous);
    case 'streak':
    case 'consecutive': return !!previous && magazine?.[slot] === previous;
    case 'distinct': return !!magazine && new Set(magazine).size === length;
  }
}

export function placementBonuses(frames: readonly LabFrame[], cells: readonly number[], grip?: AttachmentId) {
  const bonuses = new Map<number, number>();
  if (!grip) return bonuses;
  for (const frame of frames) {
    if (frame.kind !== 'shot' || !frame.shot.hits.length) continue;
    const { index, activations } = frame.shot;
    const event = activations.find(a => a.id === grip && a.kind === 'baseDamage' && a.hit === 0);
    const cell = cells[index];
    if (event && cell !== undefined) bonuses.set(cell, event.after - event.before);
  }
  return bonuses;
}

export function duplicateCells(slots: readonly (Round | null)[]) {
  return slots.flatMap((r, i) => r && slots.indexOf(r) !== slots.lastIndexOf(r) ? [i] : []);
}
