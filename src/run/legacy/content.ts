import type { StagePreset } from '../../prototype/labPresets';
import type { Round } from '../../prototype/rules';

export const RUN_TUNING = {
  length: 18, hp: 100, capacity: 12, capacityUpgrade: 3, startingMap: 1, startingScout: 2,
  normalCredits: 2, dangerCredits: 4, heal: 24, eventHeal: 16, riskHp: 9,
  salePrice: 1,
  prices: { ammo: 2, attachment: 4, heal: 2, map: 2, scout: 2, capacity: 3 },
  startingAmmo: { reinforced: 2, split_round: 1, follow_up: 1 },
};

export type NodeKind = 'normal' | 'danger' | 'boss' | 'shop' | 'event';
export type EventId = 'clinic' | 'relay' | 'cache' | 'workbench';
export const KIND_NAMES: Record<NodeKind, string> = {
  normal: '일반 조우', danger: '위험 조우', boss: '최종 조우', shop: '상점', event: '사건',
};
export interface RunNode {
  id: string;
  kind: NodeKind;
  name: string;
  stage?: StagePreset;
  event?: EventId;
  ammo: Round[];
  offerSeed: string;
}
