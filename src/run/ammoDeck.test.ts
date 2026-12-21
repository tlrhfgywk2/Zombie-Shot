import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CombatController } from '../prototype/CombatController';
import { countRounds } from '../prototype/ammoDeck';
import beforePreserve from './fixtures/v19-before-preserve.json';
import { generateFloor } from './content';
import { ammoOptions } from './economy';
import { acknowledgeResults, advanceRun, combatLoadout, createV19Operation, currentEncounter, encounterDeckSeed,
  enterEncounter, expandCapacity, finishFight, removeOwnedAmmo, takeOffer, type RunState, type VolleyInput } from './campaign';
import { bestPosition, readRun, readRunHistory, storageKeys, writeRun } from './save';
import { stockSize, supportsAttachment } from './inventory';

function memory() {
  const data = new Map<string, string>();
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => data.set(key, value) };
}
const enter = (run: RunState) => enterEncounter(run, currentEncounter(run).id, 0, run.revision);
function controller(run: RunState) {
  const { stage, appliedMutationIds } = currentEncounter(run);
  return new CombatController({ version: 1, stage, build: { id: 'run', name: '장비', version: 1, purpose: '',
    weapon: 'p220', magazine: [], ownedAmmo: run.ownedAmmo, attachments: combatLoadout(run) } },
  () => {}, run.hp, appliedMutationIds, 'current', encounterDeckSeed(run));
}

function play(run: RunState, count = 4) {
  const game = controller(run);
  while (game.state.phase === 'planning' && game.history.length < 20) {
    game.state.deck!.hand.slice(0, count).forEach((c, i) => game.edit(i, c.round, c.id));
    expect(game.fire()).toBe(true);
    vi.runAllTimers();
  }
  const settled = finishFight(run, currentEncounter(run).id, game.history, run.revision);
  expect(settled.log.at(-1)).toMatchObject({ type: 'fight', result: { shots: game.state.stats.cartridges,
    details: { usedAmmo: game.state.stats.usedAmmo, consumedSpecial: stockSize(game.state.stats.usedAmmo) } } });
  return { game, settled };
}

function previousDeck(seed: string) {
  const old = createV19Operation(seed);
  delete old.arsenalSince;
  delete old.retentionSince;
  delete old.startingStandards;
  delete old.standardCount;
  return old;
}

describe('6발 작전 원장', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => vi.useRealTimers());
  const seed = '덱실험-2';
  it('보존탄 개편 전 정산은 기존 규칙으로 검증하고 경계를 넘은 재생도 유지한다', () => {
    const restore = (data: unknown) => readRun({ getItem: () => JSON.stringify(data) }, true, 'deck');
    const run = restore(beforePreserve)!;
    expect(run.retentionSince).toBe(beforePreserve.revision);
    expect(run.log).toEqual(beforePreserve.log);
    expect(restore(run)).toEqual(run);
    for (const retentionSince of [0, -1, .5, run.revision + 1]) expect(restore({ ...run, retentionSince })).toBeNull();
  });

  it('보존탄 미리보기·발사·정산·재개가 두 번째로 고른 동일 탄종의 실탄 ID까지 재현한다', () => {
    const initial = enter(createV19Operation('보존-213'));
    const { settled } = play(initial);
    const reward = acknowledgeResults(settled, settled.revision);
    const offer = ammoOptions(reward).find(o => o.effect.kind === 'ammo' && o.effect.round === 'preserve_round')!;
    const shop = takeOffer(reward, offer.id, reward.revision);
    const old = enter(advanceRun(shop, shop.revision));
    delete old.retentionSince;
    const restore = (r: RunState) => readRun({ getItem: () => JSON.stringify(r) }, true, 'deck')!;
    const active = restore(old);
    expect(active.retentionSince).toBe(active.revision);
    const game = controller(active);
    const hand = game.state.deck!.hand;
    const [first, second] = hand.filter(c => c.round === 'reinforced');
    const support = hand.find(c => c.round === 'preserve_round')!;
    expect(game.edit(1, support.round, support.id)).toBe(true);
    expect(game.edit(3, first!.round, first!.id)).toBe(true);
    const hover = game.previewEdit(2, second!.round, second!.id)!;
    expect(hover.frames.at(-1)!.state.deck!.hand[0]).toEqual(second);
    expect(game.edit(2, second!.round, second!.id)).toBe(true);
    const predicted = game.preview();
    expect(game.state.deck!.hand).toEqual(hand);
    expect(game.fire()).toBe(true);
    vi.runAllTimers();
    expect(game.frames).toEqual(predicted);
    expect(game.state.deck!.hand[0]).toEqual(second);
    expect(game.state.deck!.discard).toContainEqual(first);
    expect(game.state.deck!.hand).toHaveLength(7);
    while (game.state.phase === 'planning') {
      game.state.deck!.hand.slice(0, 4).forEach((c, i) => game.edit(i, c.round, c.id));
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
    }
    const id = currentEncounter(active).id;
    const result = finishFight(active, id, game.history, active.revision);
    expect(result.phase).toBe('results');
    expect(restore(result)).toEqual(result);
    game.history[0]!.copyIds = [support.id, first!.id, second!.id];
    expect(finishFight(active, id, game.history, active.revision)).toBe(active);
  });

  it('초동 확장 탄창 구매 전후의 원장을 보존하고 이전 방식으로 끝낸 교전만 5발로 재생한다', () => {
    const { settled } = play(enter(previousDeck('초동-65')));
    const reward = acknowledgeResults(settled, settled.revision);
    let shop = advanceRun(reward, reward.revision);
    shop = removeOwnedAmmo(shop, shop.revision, 'sell', 'reinforced', 2);
    shop = removeOwnedAmmo(shop, shop.revision, 'sell', 'vulnerability', 1);
    const offer = shop.offers.find(o => o.effect.kind === 'attachment' && o.effect.item === 'openingExtendedMagazine')!;
    const bought = takeOffer(shop, offer.id, shop.revision);
    const active = enter(advanceRun(bought, bought.revision));
    const restore = (run: RunState) => readRun({ getItem: () => JSON.stringify(run) }, true, 'deck');
    expect(active.attachments.magazine).toBe('openingExtendedMagazine');
    const current = play(active, 6);
    expect(current.game.history[0]!.copyIds).toHaveLength(6);
    expect(controller(active).state.deck!.hand).toHaveLength(7);
    expect(restore(current.settled)?.log).toEqual(current.settled.log);
    const old = play({ ...active, openingDrawSince: active.revision + 1 }, 5);
    expect(old.game.history[0]!.copyIds).toHaveLength(5);
    expect(old.game.history.length).toBeGreaterThan(1);
    delete old.settled.openingDrawSince;
    expect(restore(old.settled)).toEqual({ ...old.settled, arsenalSince: old.settled.revision, retentionSince: old.settled.revision, standardCount: 8, startingStandards: 8, openingDrawSince: old.settled.revision });
    expect(restore({ ...old.settled, arsenalSince: old.settled.revision, standardCount: 8, startingStandards: 8, openingDrawSince: 0 })).toBeNull();
    delete active.openingDrawSince;
    expect(controller(restore(active)!).state.deck!.hand).toHaveLength(8);
    expect(restore({ ...active, openingDrawSince: active.revision + 1 })).toBeNull();
  });

  it('기존 접촉 사망은 보존하고 재개한 교전부터 근접 피해로 정산한다', () => {
    const old = previousDeck('melee-1');
    delete old.setbackFromDepth;
    delete old.recoverySince;
    delete old.firstAidVisit;
    old.schedule = generateFloor(old.seed, 1, Infinity);
    const active = enter(old);
    expect(currentEncounter(active).stage.enemies[0]!.position.z).toBe(5);
    const restore = (run: RunState) => readRun({ getItem: () => JSON.stringify(run) }, true, 'deck');
    delete active.meleeDamageSince;
    const resumed = restore(active)!;
    expect(currentEncounter(resumed).stage.enemies[0]!.position.z).toBe(7);
    expect(resumed.meleeDamageSince).toBe(active.revision);
    const { game, settled } = play(resumed, 1);
    expect(game.history.length).toBeGreaterThan(5);
    expect(restore(settled)).toEqual(settled);

    // 잔존자가 5턴에 처음 닿았을 때 끝났던 원장을 재현한다.
    const prior = finishFight({ ...active, meleeDamageSince: active.revision + 1 },
      currentEncounter(active).id, play(active, 1).game.history.slice(0, 5), active.revision);
    expect(prior).toMatchObject({ phase: 'death', hp: 0 });
    delete prior.meleeDamageSince;
    expect(restore(prior)).toEqual({ ...prior, meleeDamageSince: prior.revision });
    for (const meleeDamageSince of [-1, 0, 0.5, prior.revision + 1]) {
      expect(restore({ ...prior, meleeDamageSince })).toBeNull();
    }
  });

  it('구 저장의 완료 교전은 보존하고 다음 교전부터 한 번만 후퇴시킨다', () => {
    const old = previousDeck(seed);
    delete old.setbackFromDepth;
    delete old.recoverySince;
    delete old.firstAidVisit;
    old.schedule = generateFloor(seed, 1, Infinity);
    const { settled } = play(enter(old));
    const restore = (run: RunState) => readRun({ getItem: () => JSON.stringify(run) }, true, 'deck');
    const migrated = restore(settled)!;
    expect(migrated.setbackFromDepth).toBe(2);
    expect(migrated.schedule[0]).toEqual(settled.schedule[0]);
    expect(migrated.schedule.slice(1)).toEqual(createV19Operation(seed).schedule.slice(1));
    expect(restore(migrated)).toEqual(migrated);
    const reward = acknowledgeResults(migrated, migrated.revision);
    const shop = advanceRun(reward, reward.revision);
    const next = enter(advanceRun(shop, shop.revision));
    const second = play(next).settled;
    expect(restore(second)).toEqual(second);
    for (const setbackFromDepth of [0, 1, 1.5, 3, 10]) {
      expect(restore({ ...migrated, setbackFromDepth })).toBeNull();
    }
  });

  it('장전한 탄의 종류, 복사본, 수량, 턴, 방출, 리비전과 저장 원장을 다시 검증한다', () => {
    const active = enter(createV19Operation(seed));
    const snapshot = structuredClone(active);
    const { game, settled } = play(active);
    expect(game.history).toHaveLength(3);
    expect(game.history[2]!.fired).toHaveLength(2);
    expect(game.state.deck!.shuffleIndex).toBe(1);
    const id = currentEncounter(active).id;
    const first = game.history[0]!;
    const forged: Partial<VolleyInput>[] = [
      { magazine: [] }, { targetId: '다른 적' }, { turn: 1 }, { turn: undefined },
      { copyIds: undefined }, { copyIds: [0, 0, 0, 0] }, { copyIds: [999] },
      { magazine: Array(4).fill('standard') }, { dischargeIndex: 0 }, { dischargeIndex: 0.5 },
      { magazine: [...first.magazine, 'standard'], copyIds: controller(active).state.deck!.hand.map(c => c.id) },
    ];
    for (const change of forged) {
      const inputs = [{ ...first, ...change }, ...game.history.slice(1)];
      expect(finishFight(active, id, inputs, active.revision)).toBe(active);
    }
    expect(finishFight(active, id, game.history, 0)).toBe(active);
    expect(finishFight(active, id, [...game.history, first], active.revision)).toBe(active);
    expect(active).toEqual(snapshot);
    const fight = settled.log.at(-1)!;
    if (fight.type !== 'fight') throw Error();
    fight.volleys[2]!.turn = 0;
    expect(readRun({ getItem: () => JSON.stringify(settled) }, true, 'deck')).toBeNull();
  });

  it('기존 진행·최고 기록·최근 기록과 독립적으로 입구, 정산, 보상, 제거와 다음 조우를 재생한다', () => {
    const storage = memory();
    const legacy = enter(createV19Operation(seed, 'OLD', '과거', 'legacy'));
    writeRun(legacy, storage);
    const bytes = storage.getItem(storageKeys().save);
    const fresh = createV19Operation(seed);
    expect(enter(fresh).schedule).toEqual(legacy.schedule);
    expect(fresh.ownedAmmo).toEqual({ vulnerability: 1, reinforced: 2 });
    expect(fresh.capacity).toBe(12);
    expect(supportsAttachment(fresh.ownedAmmo, 'highPowerLaserSight')).toBe(true);
    writeRun(fresh, storage);
    const roundTrip = (run: RunState) => {
      expect(writeRun(run, storage)).toBe(true);
      const restored = readRun(storage, true, 'deck')!;
      expect(restored).toEqual(run);
      return restored;
    };
    const active = enter(fresh);
    const initial = controller(active).state.deck!;
    expect(countRounds([...initial.hand, ...initial.draw])).toEqual({ standard: 10, vulnerability: 1, reinforced: 2 });
    expect(controller({ ...active, buildId: '다른 빌드', instanceId: '다른 시각' }).state.deck).toEqual(initial);
    const { settled, game } = play(active);
    expect(play(roundTrip(active)).game.history).toEqual(game.history);
    expect(settled.phase).toBe('results');
    expect(settled.ownedAmmo).toEqual(fresh.ownedAmmo);
    const reward = acknowledgeResults(roundTrip(settled), settled.revision);
    const options = ammoOptions(reward);
    expect(options).toHaveLength(3);
    const shop = takeOffer(reward, options[0]!.id, reward.revision);
    expect(stockSize(shop.ownedAmmo)).toBe(4);
    expect(shop.credits).toBe(2);
    expect(removeOwnedAmmo(shop, shop.revision, 'sell', 'standard', 1)).toBe(shop);
    expect(removeOwnedAmmo(shop, shop.revision, 'discard', 'standard', 1)).toBe(shop);
    expect(ammoOptions(shop).some(o => o.id.endsWith('/standard'))).toBe(false);
    const expanded = expandCapacity(shop, shop.revision);
    expect(roundTrip(expanded)).toMatchObject({ capacity: 15, credits: 0 });
    const bought = removeOwnedAmmo(shop, shop.revision, 'remove', 'standard', 1);
    expect(roundTrip(bought).standardCount).toBe(9);
    expect(bought.credits).toBe(0);
    const next = roundTrip(enter(advanceRun(bought, bought.revision)));
    const deck = controller(next).state.deck!;
    expect(deck.key).not.toBe(initial.key);
    expect(deck.discard).toEqual([]);
    expect(countRounds([...deck.hand, ...deck.draw])).toEqual({ standard: 9, ...bought.ownedAmmo });
    expect(deck.draw).toHaveLength(7);
    expect(bestPosition(storage, 'deck', 19)).toBe(2);
    writeRun(createV19Operation('다음 작전'), storage);
    expect(readRunHistory(null, storage, 'deck')).toEqual([{ instanceId: seed, seed, clearedDepth: 1 }]);
    expect(readRunHistory(legacy, storage)).toEqual([]);
    expect(bestPosition(storage)).toBe(1);
    expect(storage.getItem(storageKeys().save)).toBe(bytes);
    expect(readRun(storage)).toEqual(legacy);
    expect(controller(legacy).loadRecipe(Array(4).fill('standard'))).toBe(true);
    storage.setItem(storageKeys('deck').save, bytes!);
    expect(readRun(storage, true, 'deck')).toBeNull();
  });

  it('다시 뽑은 특수탄의 사용 횟수와 영구 소유량을 구분하고 첫 층을 넘긴다', () => {
    const run = createV19Operation(seed);
    run.depth = 8;
    currentEncounter(run).stage.enemies = [{ id: '검증', order: 1, archetype: 'remnant', hp: 180, position: { x: 0, z: 8 } }];
    const { game, settled } = play(enter(run));
    expect(stockSize(game.state.stats.usedAmmo)).toBeGreaterThan(3);
    expect(settled.capacity).toBe(12);
    const shop = acknowledgeResults(settled, settled.revision);
    const once = expandCapacity(shop, shop.revision);
    const twice = expandCapacity(once, once.revision);
    expect(twice).toMatchObject({ capacity: 18, credits: 0 });
    const next = enter(advanceRun(twice, twice.revision));
    expect(next.depth).toBe(9);
    expect(next.ownedAmmo).toEqual({ vulnerability: 1, reinforced: 2 });
    const deck = controller(next).state.deck!;
    expect(countRounds([...deck.hand, ...deck.draw])).toEqual({ standard: 10, ...run.ownedAmmo });
    expect(deck.discard).toHaveLength(0);
  });

  it('사망하면 마지막 여섯 발을 버리고 추가 손을 만들지 않는다', () => {
    const { game, settled } = play(enter(createV19Operation(seed)), 1);
    expect(settled.phase).toBe('death');
    expect(game.state.deck!.hand).toHaveLength(0);
    expect(game.state.deck!.discard.length).toBeGreaterThanOrEqual(6);
    expect(readRun({ getItem: () => JSON.stringify(settled) }, true, 'deck')).toEqual(settled);
  });
});
