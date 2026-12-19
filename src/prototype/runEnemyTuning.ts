import { isV16OrLater } from '../data/previousAttachmentBalance';
import type { BalanceEra } from '../data/previousAttachmentBalance';

export const PLAYER_MAX_HP = 5;
export const playerMaxHp = (era: BalanceEra) => isV16OrLater(era) ? PLAYER_MAX_HP : 100;
export const RUN_MELEE_DAMAGE = { move: 2, leap: 2, charge: 4, heavyAdvance: 4 } as const;
export const RUN_RANGED_DAMAGE = { artillery: 1, shockwave: 2 } as const;
export const LEGACY_RANGED_DAMAGE = { artillery: 12, shockwave: 18 } as const;
export const BURST_SAC = { damage: 1, radiusMeters: 2.5 } as const;

export const RUN_SUMMON_LIMIT = 2;
export const BOSS_PHASE_TWO_HP_RATIO = 0.5;
