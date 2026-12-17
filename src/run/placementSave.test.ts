import { describe, expect, it, vi } from 'vitest';
import { CombatController } from '../prototype/CombatController';
import { DEFERRED_ROUNDS } from '../prototype/ammoCatalog';
import { currentRounds } from './ammoGeneration';
import { advanceRun, currentEncounter, enterEncounter, finishFight, rerollShop, type RunState } from './campaign';
import { shopOffers } from './economy';
import { readRun, readV12Record, RUN_SAVE_KEY, V12_SAVE_KEY, writeRun } from './save';
import shop from './fixtures/v12-shop.json';
import retired from './fixtures/v12-retired.json';

function store(record: unknown) {
  const data = new Map([[V12_SAVE_KEY, JSON.stringify(record)]]);
  return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, value: string) => data.set(k, value) };
}
function roundTrip(run: RunState) {
  const storage = store(shop);
  expect(writeRun(run, storage)).toBe(true);
  const restored = readRun(storage, true)!;
  expect(restored).toEqual(run);
  expect(writeRun(restored, storage)).toBe(true);
  expect(readRun(storage, true)).toEqual(run);
  return restored;
}

describe('v12에서 배치 판정으로 이관', () => {
  it('변경 전 실제 연사 그립 전투와 진열을 그대로 복원하고 다음 거래부터 새 후보를 사용한다', () => {
    const storage = store(shop);
    const run = readRun(storage)!;
    expect(run).toEqual({ ...shop, version: 13, placementSince: shop.revision });
    expect(run.attachments.grip).toBe('texturedGrip');
    expect(storage.getItem(V12_SAVE_KEY)).toBe(JSON.stringify(shop));
    const next = rerollShop(roundTrip(run), run.revision);
    expect(next.offers).toEqual(shopOffers(run.seed, currentEncounter(run).id, 1, run, 'v13'));
    roundTrip(next);
    expect(readRun({ getItem: () => JSON.stringify({ ...next, placementSince: -1 }) })).toBeNull();
    expect(readRun({ getItem: () => JSON.stringify({ ...next, placementSince: 0 }) })).toBeNull();
    expect(readRun({ getItem: () => JSON.stringify({ ...next, placementSince: undefined }) })).toBeNull();
  });

  it('전도탄을 가진 원장은 검증할 수 있으나 재개하거나 원문을 덮어쓰지 않는다', () => {
    const storage = store(retired);
    const raw = storage.getItem(V12_SAVE_KEY)!;
    expect(readV12Record(raw)?.log).toEqual(retired.log);
    expect(readRun(storage)).toBeNull();
    expect(storage.getItem(RUN_SAVE_KEY)).toBeNull();
    expect(storage.getItem(V12_SAVE_KEY)).toBe(raw);
    expect(currentRounds.some(r => DEFERRED_ROUNDS.some(id => r === id))).toBe(false);
  });

  it('확정된 장비와 탄창으로 예측·실행·원장 정산이 같은 피해와 잔량을 준다', () => {
    vi.useFakeTimers();
    try {
      const shopRun = readRun(store(shop))!;
      const next = advanceRun(shopRun, shopRun.revision);
      const encounter = currentEncounter(next);
      const active = enterEncounter(next, encounter.id, 0, next.revision);
      const game = new CombatController({ version: 1, stage: encounter.stage,
        build: { version: 1, id: 'run', name: '작전', purpose: '', weapon: 'p220', ownedAmmo: active.ownedAmmo,
          magazine: [], attachments: active.attachments } }, () => {}, active.hp, [], 'v13');
      while (game.state.phase === 'planning') {
        expect(game.loadRecipe(['standard', 'standard', 'standard', 'standard'])).toBe(true);
        const preview = game.preview();
        expect(game.fire()).toBe(true);
        vi.runAllTimers();
        expect(game.frames).toEqual(preview);
      }
      const settled = finishFight(active, encounter.id, game.history, active.revision);
      const { damage, usedAmmo } = game.state.stats;
      expect(settled.log.at(-1)).toMatchObject({ type: 'fight', result: { hp: game.state.playerHp,
        turns: game.state.turns, details: { damage, usedAmmo, consumedSpecial: 0 } } });
      roundTrip(settled);
    } finally { vi.useRealTimers(); }
  });
});
