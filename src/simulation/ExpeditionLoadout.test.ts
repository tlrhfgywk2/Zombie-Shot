import { expect, it } from 'vitest';
import direct from '../../simulation/expedition/loadout/replays/direct-adaptive.json';
import { serializeRun } from '../run/saveLog';
import { attachmentDefinition } from '../data/attachmentDefinitions';
import { createV26Operation, currentEncounter, enterEncounter, finishFight, setEquipment } from '../run/campaign';
import { simulateLoadout, supplyAction } from './ExpeditionLoadout';
import { BUDGET, type Plan } from './ExpeditionPolicy';
import { fight, simulate } from './ExpeditionRunner';
import { supplyDiagnostic } from './ExpeditionSupply';

const plan: Plan = { edition:26,route: 'mixed', build: 'mixed', budget: BUDGET, policy: 'search' };
const light = 'lightweightMagazine';
const comparisons = [11, 15, 16, 17, 18, 19, 20, 21];

it.each(['original', 'lean'] as const)('%s 조달 통계를 켜도 기존 작전 원장과 전투 기록이 같다', mode => {
  const seed = 'D-cal-1';
  const control: Plan = { ...plan, policy: 'simple' };
  const expected = (mode === 'original' ? simulate : supplyDiagnostic)(seed, control, undefined, false);
  const { run, record } = simulateLoadout(seed, control, mode);
  expect(run).toEqual(expected.run);
  expect(record).toEqual({ ...expected.record, supply: record.supply });
  expect(record.supply.mode).toBe(mode);
  expect(record.supply.pairs).toEqual([]);
}, 30000);

// 보관군의 실제 입력만 재생한다. 진열은 상점 개장·갱신 직후, 지출은 원장의 단가로 독립 집계한다.
function checkStore({ run, record }: ReturnType<typeof simulateLoadout>) {
  const { supply, fights } = record;
  const prices = { ammo: 0, gear: 0, upgrade: 0, remove: 0, reroll: 0, heal: 0, throwable: 0 };
  const displays = [];
  const paired: number[] = [];
  let state = createV26Operation(run.seed, run.buildId, run.instanceId);
  for (const action of run.log) {
    if (action.type === 'fight') {
      state = finishFight(state, action.encounterId, action.volleys, action.atRevision);
      continue;
    }
    if (action.type === 'take') {
      const offer = state.offers.find(o => o.id === action.offerId)!;
      prices[offer.effect.kind === 'ammo' ? 'ammo' : 'gear'] += offer.price;
    } else if (action.type === 'firstAid') prices.heal += action.cost;
    else if (action.type === 'reroll' || action.type === 'upgrade' || action.type === 'remove')
      prices[action.type] += action.cost ?? 0;

    if (action.type === 'enter' && state.ownedAttachments.includes(light) && comparisons.includes(state.depth)) {
      paired.push(state.depth);
      const pair = supply.pairs.find(p => p.d === state.depth)!;
      expect(pair.basic).toEqual(fights[state.depth - 1]);
      expect(state.attachments.magazine).toBeUndefined();
      const equipped = setEquipment(state, state.revision, 'magazine', light);
      const battle = enterEncounter(equipped, currentEncounter(equipped).id, 0, equipped.revision);
      expect(pair.light).toEqual(fight(battle, plan).row);
    }
    const next = supplyAction(state, plan, 'store');
    if (next.phase === 'shop' && (state.phase !== 'shop' || action.type === 'reroll')) {
      const item = next.offers.find(o => o.effect.kind === 'attachment' && o.effect.item === light);
      displays.push({ d: next.depth, reroll: next.rerolls, credits: next.credits,
        light: !!item, affordable: !!item && next.credits >= item.price });
    }
    state = next;
  }
  expect(state).toEqual(run);
  expect(supply.shops).toMatchObject(displays);
  expect(supply.purchases).toEqual(prices);
  expect(supply.pairs.map(p => p.d)).toEqual(paired);
  expect(Object.values(prices).reduce((sum, n) => sum + n, 0)).toBe(fights.reduce((sum, row) => sum + row.paid, 0) - run.credits);
}

it('보관군과 착용군은 같은 진열에서 경량 탄창을 구매하고 고온에서도 장착 원칙을 지킨다', () => {
  const seed = 'D-kit-pre-19';
  const store = simulateLoadout(seed, plan, 'store');
  const wear = simulateLoadout(seed, plan, 'light', true);
  const bought = store.record.supply.shops.find(s => s.bought)!;
  const offers = store.record.supply.shops.filter(s => s.light);
  expect(offers).toMatchObject([
    { d: 7, credits: 2, affordable: false, bought: false, auto: false },
    { d: 13, affordable: true, bought: true, auto: true },
  ]);
  expect(wear.record.supply.shops.filter(s => s.light)).toEqual(offers);
  const end = store.run.log.findIndex(a => a.type === 'take' && a.offerId.endsWith('/' + light)) + 1;
  expect(end).toBeGreaterThan(0);
  expect(wear.run.log.slice(0, end)).toEqual(store.run.log.slice(0, end));
  for (const { run, record } of [store, wear]) {
    expect(run.ownedAttachments.filter(id => attachmentDefinition(id, 'current')!.slot === 'magazine')).toEqual([light]);
    expect(record.supply.owned).toEqual(record.fights.slice(bought.d).map(row => row.d));
    for (const row of record.fights) {
      const equipped = record.supply.mode === 'light' && row.d > bought.d;
      expect(row.cap).toBe(equipped ? 3 : 4);
      expect(row.gear.magazine).toBe(equipped ? light : undefined);
    }
  }
  const auto = { d: bought.d, from: 'basic', to: light };
  expect(store.record.supply.switches).toEqual([auto, { d: bought.d + 1, from: light, to: 'basic' }]);
  expect(wear.record.supply.switches).toEqual([auto]);
  expect(wear.record.fights[17]).toMatchObject({ zone: 'hot', cap: 3, gear: { magazine: light } });
  expect(wear.record.supply.pairs).toEqual([]);
  expect(store.record.supply.pairs.map(p => p.d)).toEqual([15, 16, 17, 18, 19, 20, 21]);
  checkStore(store);
}, 30000);

it('잔액이 정확히 네 장일 때 구매하면 만개수부터 재전투한다', () => {
  const { record: { supply } } = simulateLoadout('D-kit-pre-3', plan, 'store');
  expect(supply.shops.find(s => s.bought)).toMatchObject({ d: 7, credits: 4, affordable: true });
  expect(supply.pairs.map(p => p.d)).toEqual(comparisons);
}, 30000);

it('교체군은 고온과 18·19교전만 기본 탄창으로 전환하고 20에서 경량을 다시 장착한다', () => {
  const { record: { fights, supply } } = simulateLoadout('D-kit-pre-3', plan, 'switch');
  expect(supply.switches).toEqual([
    { d: 7, from: 'basic', to: light },
    { d: 17, from: light, to: 'basic' },
    { d: 20, from: 'basic', to: light },
  ]);
  expect(fights[16]?.zone).toBe('hot');
  expect(fights[17]?.zone).toBe('cold');
  expect(fights.slice(16).map(row => row.cap)).toEqual([4, 4, 4, 3, 3]);
  expect(supply.pairs).toEqual([]);
}, 30000);

it('개선한 직접 화력 정책은 실제 구매·장비·사격을 포함한 검증 원장을 재현한다', () => {
  const { run, record } = simulateLoadout(direct.seed, { ...plan, build:'direct' }, 'adaptive', true);
  expect(record.status).toBe('victory');
  expect(JSON.parse(serializeRun(run))).toEqual(direct.save);
}, 30000);

it.each(['V27','A32','C32'] as const)('조달 관측 중에도 %s 실험군과 원장 판본을 유지한다', arm => {
  const {run,record} = simulateLoadout('D-chamber-1',{ ...plan,edition:arm==='V27'?27:28,arm },'adaptive',true);
  expect(record.arm).toBe(arm);
  expect(record.pool).toBe(arm==='V27'?27:32);
  expect(run.version).toBe(arm==='V27'?27:28);
  expect(run.sampler).toBe(arm==='V27'?undefined:arm);
},30000);
