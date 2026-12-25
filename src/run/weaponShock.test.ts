import { describe, expect, it } from 'vitest';
import { decisionMagazine, decisionTarget } from '../simulation/DecisionPolicy';
import { resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import { dischargeEligible, isRoundForEra, shockAmmo } from '../prototype/ammoCatalog';
import { bossVolley } from '../simulation/BossPolicy';
import { sixFixture } from './debug/sixFixture';
import { commitVolley, createOperation, createV24Operation, encounterDeckSeed, replayFight, createRun, currentEncounter, enterEncounter, finishFight, acknowledgeResults, advanceRun, combatLoadout,
  takeOffer, runEra, removeOwnedAmmo, type RunState, type VolleyInput } from './campaign';
import { ammoOptions, shopOffers, offerPreview } from './economy';
import { rewardPool } from './ammoRewards';
import { verifyDeckLog, readRun, V16_SAVE_KEY, RUN_SAVE_KEY, writeRun } from './save';
import doubling from './fixtures/v19-doubling.json';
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
    const index = magazine.findIndex((_, i) => dischargeEligible(magazine, i));
    const choice = targeted.weaponCharge && index >= 0 ? { dischargeIndex: index } : {};
    volleys.push({ targetId, magazine, ...choice });
    state = [...resolveLabVolley(targeted, magazine, gear, era, choice)].at(-1)!.state;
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
      console.log('실제 자동 작전', entry.seed, round, '발사', state.stats.usedAmmo[round], '충격 피해', state.stats.damage.shock,
        '정산', settled.phase, '탄창', volleys.map(v => v.magazine));
      expect(state.ownedAmmo[round]).toBe(2);
      expect(state.remainingAmmo[round]).toBe(2);
      const store = memory();
      expect(writeRun(settled, store)).toBe(true);
      expect(readRun(store, true)).toEqual(settled);
      const altered = structuredClone(settled);
      const fight = altered.log.at(-1)!;
      if (fight.type !== 'fight') throw new Error('정산 누락');
      expect(fight.volleys).toEqual(volleys);
      const marked = fight.volleys.find(v => v.dischargeIndex !== undefined)!;
      marked.dischargeIndex = marked.magazine.length;
      expect(readRun({ getItem: () => JSON.stringify(altered) }, true)).toBeNull();
      for (const volley of fight.volleys) delete volley.dischargeIndex;
      expect(readRun({ getItem: () => JSON.stringify(altered) }, true)).toBeNull();
      expect(writeRun(active, store)).toBe(true);
      expect(readRun(store)).toEqual(active);
      expect(startLabEncounter(currentEncounter(active).stage, active.ownedAmmo).weaponCharge).toBe(0);
    }
    expect(observed).toEqual(new Set(Object.keys(shockAmmo)));
  });
  it('배가 시절의 실제 두 교전은 당시 정산으로 검증하고 재저장해도 경계가 이동하지 않는다', () => {
    const read = (data: unknown) => readRun({ getItem: () => JSON.stringify(data) }, true);
    const resumed = read(doubling);
    expect(resumed).toEqual({ ...doubling, encounterShockSince: doubling.revision, vulnerabilityStackingSince: doubling.revision });
    expect(read(resumed)).toEqual(resumed);
    for (const encounterShockSince of [0, -1, 0.5, doubling.revision + 1, null]) {
      expect(read({ ...doubling, encounterShockSince })).toBeNull();
    }
  });

  it('이전 v19 교전에서 새 경계를 복구하고 방출 위치가 잘못된 정산과 저장을 거부한다', () => {
    const { active, settled, volleys } = play(createRun('수동 방출 원장'));
    expect(active.manualShockRuleSince).toBe(0);
    const prior = structuredClone(settled);
    delete prior.manualShockRuleSince;
    delete prior.encounterShockSince;
    const read = (value: RunState) => readRun({ getItem: () => JSON.stringify(value) }, true);
    expect(read(prior)).toEqual({ ...prior, manualShockRuleSince: prior.revision, encounterShockSince: prior.revision });
    for (const boundary of [-1, 0.5, prior.revision + 1]) expect(read({ ...prior, manualShockRuleSince: boundary })).toBeNull();
    for (const value of [null, '0', -1, 0, 0.5, volleys[0]!.magazine.length]) {
      const forged = structuredClone(settled);
      const action = forged.log.at(-1)!;
      if (action.type !== 'fight') throw new Error('정산 누락');
      Object.assign(action.volleys[0]!, { dischargeIndex: value });
      expect(finishFight(active, action.encounterId, action.volleys, active.revision)).toBe(active);
      expect(read(forged)).toBeNull();
    }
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

it('충전 변경 이전의 보스전은 상처 F2를 유지하고 다시 저장해도 진입 당시 충전량을 쓴다', () => {
  const initial = sixFixture(21, 'shot-32', 'shock', 6);
  const id = currentEncounter(initial).id;
  const entry = enterEncounter(initial, id, 0, 0);
  const input: VolleyInput = { turn: 0, targetId: 'hearts', magazine: ['shock_round', 'pulse_shock_round'], copyIds: [1, 0] };
  const saved = commitVolley(entry, id, input, entry.revision);
  const replay = (run: RunState) => replayFight(run, id, run.inFlight!, run.revision)!.state;
  expect(createOperation('충전').shockChargeSince).toBe(0);
  expect(encounterDeckSeed(createV24Operation('충전'))?.legacyShockCharge).toBe(true);
  expect(replay(saved)).toMatchObject({ weaponCharge: 17, weaponChargeRate: 4 });
  const old = structuredClone(saved);
  delete old.shockChargeSince;
  const resumed = verifyDeckLog(initial, old)!;
  expect(resumed).toMatchObject({ shockChargeSince: 2, f2WoundSince: 0 });
  expect(replay(resumed)).toMatchObject({ weaponCharge: 12, weaponChargeRate: 3 });
  expect(replay(resumed).legacyFixedWounds).toBeUndefined();
  const next = commitVolley(resumed, id, bossVolley(replay(resumed), 'order'), resumed.revision);
  expect(next.revision).toBe(3);
  expect(verifyDeckLog(initial, structuredClone(next))).toEqual(next);
  expect(replay(next).legacyShockCharge).toBe(true);
  for (const shockChargeSince of [-1, 0.5, null, 4]) {
    expect(verifyDeckLog(initial, JSON.parse(JSON.stringify({ ...next, shockChargeSince })))).toBeNull();
  }
  const beforeEntry = structuredClone(initial);
  delete beforeEntry.shockChargeSince;
  const fresh = verifyDeckLog(initial, beforeEntry)!;
  expect(encounterDeckSeed(enterEncounter(fresh, id, 0, fresh.revision))?.legacyShockCharge).toBeUndefined();
});
