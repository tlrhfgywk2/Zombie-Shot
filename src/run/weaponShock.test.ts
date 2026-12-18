import { describe, expect, it } from 'vitest';
import { decisionMagazine, decisionTarget } from '../simulation/DecisionPolicy';
import { resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import { isRoundForEra, shockAmmo } from '../prototype/ammoCatalog';
import { createRun, currentEncounter, enterEncounter, finishFight, acknowledgeResults, advanceRun, combatLoadout,
  takeOffer, runEra, removeOwnedAmmo, type RunState, type VolleyInput } from './campaign';
import { ammoOptions, shopOffers, offerPreview } from './economy';
import { rewardPool } from './ammoRewards';
import { readRun, V16_SAVE_KEY, RUN_SAVE_KEY, writeRun } from './save';
import checkpoints from '../../docs/validation/v16/checkpoints.json';

const isShock = (r: string) => Object.hasOwn(shockAmmo, r);
function play(entry: RunState) {
  const active = enterEncounter(entry, currentEncounter(entry).id, 0, entry.revision);
  const { stage, id, appliedMutationIds } = currentEncounter(active);
  const gear = combatLoadout(active), era = runEra(active);
  let state = startLabEncounter(stage, active.ownedAmmo, undefined, active.hp, appliedMutationIds, era, gear);
  const volleys: VolleyInput[] = [];
  while (state.phase === 'planning' && volleys.length < 40) {
    const targetId = decisionTarget(state, 'P2', gear, era);
    const targeted = selectStartingTarget(state, targetId);
    const magazine = decisionMagazine(targeted, gear, 'P5', era);
    volleys.push({ targetId, magazine });
    state = [...resolveLabVolley(targeted, magazine, gear, era)].at(-1)!.state;
  }
  const settled = finishFight(active, id, volleys, active.revision);
  expect(settled).not.toBe(active);
  expect(settled.log.at(-1)).toMatchObject({ result: { details: { damage: state.stats.damage, usedAmmo: state.stats.usedAmmo,
    hpRemoved: state.stats.hpRemoved, absorbed: state.stats.absorbed, overkill: state.stats.overkill } } });
  return { settled, state, active, volleys };
}
const memory = () => {
  const data = new Map<string, string>();
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); } };
};

describe('v17 충격 특수탄 획득·원장', () => {
  it('현행 실제 보상에서 획득한 충격탄을 자동 선택으로 장전·발사하고 정산과 저장 재생이 일치한다', () => {
    const observed = new Set<string>();
    for (let i = 0; i < 60 && observed.size < 3; i++) {
      const first = play(createRun('충격-획득-' + i)).settled;
      if (first.phase !== 'results') continue;
      const reward = acknowledgeResults(first, first.revision);
      const choice = ammoOptions(reward).find(o => o.effect.kind === 'ammo' && isShock(o.effect.round) && !observed.has(o.effect.round));
      if (!choice || choice.effect.kind !== 'ammo') continue;
      const round = choice.effect.round;
      const shop = takeOffer(reward, choice.id, reward.revision);
      expect(shop.ownedAmmo[round]).toBe(1);
      const duplicate = ammoOptions(shop).find(o => o.effect.kind === 'ammo' && o.effect.round === round)!;
      expect(duplicate.price).toBe(3);
      const funded = removeOwnedAmmo(shop, shop.revision, 'sell', 'reinforced', 1);
      const duplicated = takeOffer(funded, duplicate.id, funded.revision);
      expect(duplicated.ownedAmmo[round]).toBe(2);
      const entry = advanceRun(duplicated, duplicated.revision);
      const { settled, state, active, volleys } = play(entry);
      expect(volleys.some(v => v.magazine.includes(round))).toBe(true);
      if (!state.stats.usedAmmo[round] || !state.stats.damage.shock) continue;
      observed.add(round);
      console.log('실제 자동 작전', entry.seed, round, '발사', state.stats.usedAmmo[round], '방출 피해', state.stats.damage.shock,
        '정산', settled.phase, '탄창', volleys.map(v => v.magazine));
      expect(state.ownedAmmo[round]).toBe(2);
      expect(state.remainingAmmo[round]).toBe(2);
      const store = memory();
      expect(writeRun(settled, store)).toBe(true);
      expect(readRun(store, true)).toEqual(settled);
      expect(writeRun(active, store)).toBe(true);
      expect(readRun(store)).toEqual(active);
      expect(startLabEncounter(currentEncounter(active).stage, active.ownedAmmo).weaponCharge).toBe(0);
    }
    expect(observed).toEqual(new Set(Object.keys(shockAmmo)));
  });
  it('현행 보상·상점·판매·교환에 모두 등장하며 이전 판본에서 제외한다', () => {
    const run = createRun('충격-진열');
    expect(rewardPool(run).filter(r => isShock(r.round))).toHaveLength(3);
    expect(rewardPool(run, 'v16').some(r => isShock(r.round))).toBe(false);
    const offers = Array.from({ length: 100 }, (_, i) => shopOffers(String(i), 'encounter-1', 0, run)).flat();
    for (const round of Object.keys(shockAmmo)) {
      expect(isRoundForEra(round, 'current')).toBe(true);
      expect(isRoundForEra(round, 'v16')).toBe(false);
      expect(isRoundForEra(round, 'v11')).toBe(false);
      const offer = offers.find(o => o.effect.kind === 'ammo' && o.effect.round === round)!;
      expect(offer.price).toBe(2);
      const shop: RunState = { ...run, phase: 'shop', offers: [offer], credits: 10, ownedAmmo: { reinforced: 12 } };
      expect(offerPreview(shop, offer).overflow).toBe(1);
      const pending = takeOffer(shop, offer.id, shop.revision);
      const acquired = takeOffer(pending, offer.id, pending.revision, ['reinforced']);
      if (!isRoundForEra(round, 'current')) throw Error('탄약 누락');
      expect(acquired.ownedAmmo).toEqual({ reinforced: 11, [round]: 1 });
      expect(removeOwnedAmmo(acquired, acquired.revision, 'sell', round, 1).ownedAmmo).toEqual({ reinforced: 11 });
      expect(takeOffer(shop, offer.id, shop.revision, [], 'v16')).toBe(shop);
    }
  });
  it('실제 v16 저장 지점의 진열, 전투, 결과 및 원장 스키마를 그대로 재생한다', () => {
    for (const prior of [checkpoints.boss, checkpoints.one, checkpoints.defeat, checkpoints.warning.active, checkpoints.blast.active]) {
      const store = memory(), raw = JSON.stringify(prior);
      store.setItem(V16_SAVE_KEY, raw);
      const resumed = readRun(store, true)!;
      expect(resumed).toEqual(prior);
      expect(runEra(resumed)).toBe('v16');
      expect(writeRun(resumed, store)).toBe(true);
      expect(readRun(store, true)).toEqual(prior);
      expect(store.getItem(V16_SAVE_KEY)).toBe(raw);
      expect(JSON.parse(store.getItem(RUN_SAVE_KEY)!).version).toBe(16);
    }
  });
});
