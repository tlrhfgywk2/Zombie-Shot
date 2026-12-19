import { describe, expect, it, vi } from 'vitest';
import { CombatController } from '../prototype/CombatController';
import { ammo, isKnownRound, isRound, isRoundForEra, lockMagazine } from '../prototype/rules';
import { labTestSetup } from '../prototype/labTestSetup';
import { canReserve, restoreStock } from '../prototype/labStock';
import { validateSetup } from '../prototype/labStorage';
import { BUILDS } from '../prototype/labPresets';
import { currentRounds, roundsForEra } from './ammoGeneration';
import { rewardPool } from './ammoRewards';
import { ammoOptions, shopOffers } from './economy';
import { createRun, runEra, takeOffer } from './campaign';
import { readRun, RUN_SAVE_KEY, V17_SAVE_KEY, writeRun } from './save';
import { kit, offersScreen } from './RunScreens';
import fixture from './fixtures/v17-residual.json';

const memory = () => {
  const values = new Map<string, string>();
  return { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
};

describe('v18 잔류탄 퇴역', () => {
  it('현행 탄약·보상·상점·복제·장전 및 시험장에서 제외한다', () => {
    expect(Object.keys(ammo)).toHaveLength(26);
    expect(isRound('residual')).toBe(false);
    expect(isKnownRound('residual')).toBe(true);
    expect(isRoundForEra('residual', 'v17')).toBe(true);
    expect(isRoundForEra('residual', 'current')).toBe(false);
    expect(currentRounds).toEqual(roundsForEra('v17').filter(r => r !== 'residual'));
    const run = createRun('퇴역 검증');
    expect(run.version).toBe(19);
    expect(rewardPool(run).some(r => r.round === 'residual')).toBe(false);
    expect(rewardPool(run, 'v17').some(r => r.round === 'residual')).toBe(true);
    const offers = Array.from({ length: 40 }, (_, i) => shopOffers(String(i), 'encounter-1', 0, run)).flat();
    expect(offers.some(o => o.effect.kind === 'ammo' && o.effect.round === 'residual')).toBe(false);
    const prior = readRun({ getItem: () => JSON.stringify(fixture.shop) })!;
    const copy = ammoOptions(prior, 'v17').find(o => o.effect.kind === 'ammo' && o.effect.round === 'residual')!;
    expect(copy).toBeDefined();
    expect(ammoOptions(prior).some(o => o.id === copy.id)).toBe(false);
    const current = { ...run, phase: 'shop' as const, offers: [copy], credits: 10 };
    expect(takeOffer(current, copy.id, current.revision)).toBe(current);
    expect(lockMagazine(['residual'], 1)).toBeNull();
    expect(canReserve({ residual: 1 }, ['residual'])).toBe(false);
    expect(() => restoreStock({ residual: 1 })).toThrow();
    expect(BUILDS.every(b => !b.ownedAmmo.residual && !b.magazine.includes('residual'))).toBe(true);
    expect(validateSetup(labTestSetup({ ownedAmmo: { residual: 1 }, magazine: ['residual', 'standard', 'standard', 'standard'] }))).toBe(false);
  });

  it('기존 v17 잔류탄 획득·발사 원장과 원래 저장 키를 보존한다', () => {
    for (const prior of [fixture.shop, fixture.active, fixture.saved]) {
      const store = memory(), raw = JSON.stringify(prior);
      store.setItem(V17_SAVE_KEY, raw);
      const resumed = readRun(store, true)!;
      expect(resumed).toEqual({ ...prior, shockRuleSince: prior.revision });
      expect(runEra(resumed)).toBe('v17');
      expect(writeRun(resumed, store)).toBe(true);
      expect(readRun(store, true)).toEqual(resumed);
      expect(store.getItem(V17_SAVE_KEY)).toBe(raw);
      expect(JSON.parse(store.getItem(RUN_SAVE_KEY)!).version).toBe(17);
    }
    const shop = readRun({ getItem: () => JSON.stringify(fixture.shop) })!;
    expect(kit(shop)).toContain('잔류탄');
    expect(offersScreen(shop, 'sell')).toContain('잔류탄');
    expect(offersScreen(shop, 'duplicate')).toContain('잔류탄');
  });

  it('v17의 잔류탄 장전·기폭 유지 및 총기 충격 방출을 그대로 재생한다', () => {
    vi.useFakeTimers();
    try {
      const setup = labTestSetup({ hp: 500, distance: 8, ownedAmmo: { shock_round: 1, residual: 1 },
        magazine: ['shock_round', 'residual', 'standard', 'standard'] });
      setup.stage.enemies[0]!.initialExplosion = 3;
      const game = new CombatController(setup, () => {}, undefined, [], 'v17');
      const preview = game.preview();
      const first = preview.filter(f => f.kind === 'shot');
      expect(first[0]!.shot.chargeAfter).toBe(12);
      expect(first[1]!.shot).toMatchObject({ round: 'residual', shockDamage: 12, chargeAfter: 0 });
      expect(first[1]!.state.enemies[0]!.explosionStack).toBe(2);
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
    } finally { vi.useRealTimers(); }
  });
});
