import type { PlayerCombatState } from '../combat/types';
import { ATTACHMENT_SLOT_NAMES, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';

export type PlayerDebuffKind = 'attachment';

export interface PlayerDebuffView {
  kind: PlayerDebuffKind;
  label: string;
  value: string;
  turns: number;
}

/** 전투 계산 상태를 그대로 설명하는 플레이어 약화 효과 표시 모델. */
export function playerDebuffEntries(state: PlayerCombatState): PlayerDebuffView[] {
  const entries: PlayerDebuffView[] = [];
  for (const slot of ATTACHMENT_SLOT_ORDER) {
    const turns = state.disabledSlots[slot] ?? 0;
    if (turns > 0) entries.push({
      kind: 'attachment',
      label: `${ATTACHMENT_SLOT_NAMES[slot]} 봉쇄`,
      value: '장착물 비활성화',
      turns,
    });
  }
  return entries;
}
