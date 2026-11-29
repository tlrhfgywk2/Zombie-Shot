import type { Round } from './rules';

// Presentation follows the physical cartridge, including copy rounds.
const strength: Partial<Record<Round, number>> = {
  explosive: 1, highExplosive: 3, stickyCharge: 1, dispersal: 1, residual: 1,
};
export const visualRecoil = (round: Round) => strength[round] ?? 0;
export const hasHeavyKick = (round: Round) => visualRecoil(round) >= 3;
