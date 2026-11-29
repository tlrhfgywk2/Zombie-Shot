import { describe, expect, it } from 'vitest';
import { CombatResolver } from './CombatResolver';
import { createEnemyState } from '../data/enemyDefinitions';
import type { EnemyState } from './types';

const resolver = new CombatResolver();
const target = (changes: Partial<EnemyState> = {}): EnemyState =>
  ({ ...createEnemyState('normal'), hp: 100, maxHp: 100, distance: 3, ...changes });

describe('화력 계산 내역', () => {
  it.each([1, 4, 8, 12])('거리 %i에서 기본 피해를 보존한다', distance => {
    expect(resolver.resolveSequence(['ball', 'ball'], target({ distance })).firepowerBreakdown)
      .toEqual({ prePenaltyFirepower: 10, detonationDamage: 0, ruptureDamage: 0, finalFirepower: 10 });
  });
  it('탄약 패널 후보는 현재 발사 순서 맨 뒤에 추가한 화력을 미리 계산한다', () => {
    const rounds = ['serrated', 'wounding', 'laceration'] as const;
    const previews = resolver.previewAppendedAmmo(rounds, ['laceration', 'ball'], target(),
      { loadout: { muzzle: 'muzzleBrake' } });
    expect(previews.laceration?.effectiveFirepower).toBe(10);
    expect(previews.ball?.effectiveFirepower).toBe(8);
  });
});
