import type { AttachmentId, AttachmentModifier, AttachmentRarity } from './attachmentDefinitions';

// 업데이트 전에 확정된 전투와 진열을 저장 기록에서 재생할 때 사용한다.
export const PREVIOUS_ATTACHMENT_WEIGHTS: Record<AttachmentRarity, number> = { common: 65, advanced: 35, rare: 0, epic: 0 };
export const PREVIOUS_ATTACHMENT_BALANCE: Partial<Record<AttachmentId, {
  summary: string;
  directModifiers?: readonly AttachmentModifier[];
}>> = {
  extendedBarrel: { summary: '단일 직접 타격 기본 피해 +3',
    directModifiers: [{ kind: 'baseDamage', condition: 'single', value: 3 }] },
  matchBarrel: { summary: '다단 직접 타격의 2타부터 기본 피해 +2',
    directModifiers: [{ kind: 'baseDamage', condition: 'afterFirst', value: 2 }] },
  heavyBarrel: { summary: '다단 직접 타격의 첫 타격 −2, 마지막 타격 +4',
    directModifiers: [{ kind: 'baseDamage', condition: 'firstMulti', value: -2 }, { kind: 'baseDamage', condition: 'lastMulti', value: 4 }] },
  extendedMagazine: { summary: '탄창 용량 +1', directModifiers: [] },
  lightweightMagazine: { summary: '탄창 3칸 · 양 끝 탄의 첫 타격 +6' },
};
