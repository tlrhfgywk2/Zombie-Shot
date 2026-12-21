import { describe, expect, it } from 'vitest';
import { countRounds, dealHand, discardHand, startDeck } from '../prototype/ammoDeck';
import { resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import { labTestSetup } from '../prototype/labTestSetup';
import type { Round } from '../prototype/ammoCatalog';
import { acknowledgeResults, advanceRun, cancelExchange, createV19Operation, currentEncounter, encounterDeckSeed,
  enterEncounter, finishFight, removeOwnedAmmo, rerollShop, takeOffer, type RunState, type VolleyInput } from './campaign';
import { ammoOptions, ammoRemovalPreview, offerPreview } from './economy';
import { stockSize } from './inventory';
import { readRun } from './save';
import { serializeRun } from './saveLog';
import prior from './fixtures/v19-five-draw.json';

const reload = (run: RunState) => readRun({ getItem: () => serializeRun(run) }, true, 'deck');
const shop = { ...createV19Operation('정비'), phase: 'shop' as const, credits: 3 };
const remove = (run: RunState, round: Round, quantity = 1) => removeOwnedAmmo(run, run.revision, 'remove', round, quantity);
const deck = (run: RunState) => startDeck(run.ownedAmmo, encounterDeckSeed(run)!);

function winToShop(entry: RunState, takeAmmo = false) {
  const { id, stage } = currentEncounter(entry);
  const run = enterEncounter(entry, id, 0, entry.revision);
  let state = startLabEncounter(stage, run.ownedAmmo, undefined, run.hp, [], 'current', {}, encounterDeckSeed(run));
  const volleys: VolleyInput[] = [];
  while (state.phase === 'planning') {
    const hand = state.deck!.hand.slice(0, 4);
    const magazine = hand.map(c => c.round);
    volleys.push({ targetId: state.targetId, turn: state.turns, magazine, copyIds: hand.map(c => c.id) });
    state = [...resolveLabVolley(selectStartingTarget(state, state.targetId), magazine)].at(-1)!.state;
  }
  const result = finishFight(run, id, volleys, run.revision);
  expect(result.phase).toBe('results');
  const reward = acknowledgeResults(result, result.revision);
  if (reward.phase === 'shop') return reward;
  const choices = ammoOptions(reward);
  const best = choices.find(o => o.name === '고폭탄') ?? choices.find(o => o.name === '강화탄');
  return takeAmmo && best ? takeOffer(reward, best.id, reward.revision) : advanceRun(reward, reward.revision);
}

describe('상점의 영구 제거', () => {
  it('각각 확인한 2장·1장만 결제하고 특수탄을 제거해야 한 칸이 빈다', () => {
    const standard = remove(shop, 'standard');
    expect(standard).toMatchObject({ credits: 1, standardCount: 9, capacity: 12 });
    expect(standard.ownedAmmo).toBe(shop.ownedAmmo);
    expect(removeOwnedAmmo(standard, shop.revision, 'remove', 'standard', 1)).toBe(standard);
    const special = remove(standard, 'reinforced');
    expect(special).toMatchObject({ credits: 0, standardCount: 9, capacity: 12, ownedAmmo: { vulnerability: 1, reinforced: 1 } });
    expect(stockSize(special.ownedAmmo)).toBe(2);
    expect(deck(special).draw).toHaveLength(5);
    expect(special.log.map(a => a.type === 'remove' && a.cost)).toEqual([2, 1]);
    expect(shop.ownedAmmo.reinforced).toBe(2);
    expect(remove(remove(shop, 'reinforced'), 'reinforced').ownedAmmo).toEqual({ vulnerability: 1 });
  });

  it.each([['standard', 2], ['reinforced', 1]] as const)('%s의 잔액·수량·단계·교환·거래 종류를 검사한다', (round, price) => {
    const exact = { ...shop, credits: price };
    const preview = ammoRemovalPreview(exact, 'remove', round, 1);
    expect(preview).toMatchObject({ valid: true, cost: price, creditsAfter: 0, creditsGain: 0, usedAfter: price === 2 ? 3 : 2 });
    expect(remove(exact, round).credits).toBe(0);
    for (const run of [{ ...shop, credits: price - 1 }, { ...shop, pending: { offerId: '거래 중' } },
      ...(['reward', 'entry', 'combat', 'results', 'death'] as const).map(phase => ({ ...shop, phase }))]) {
      expect(remove(run, round)).toBe(run);
    }
    for (const n of [2, 1.2, -1, 0, NaN]) expect(remove(shop, round, n)).toBe(shop);
    for (const mode of ['discard', 'sell'] as const) expect(removeOwnedAmmo(shop, 0, mode, round, 1)).toBe(shop);
    expect(remove(shop, 'residual')).toBe(shop);
    expect(remove(shop, 'explosive')).toBe(shop);
  });

  it('0발은 무제한으로 변하지 않으며 1발짜리 덱도 매 턴 고유한 실탄만 뽑는다', () => {
    const small = { ...shop, standardCount: 1, ownedAmmo: { reinforced: 1 } };
    const single = remove(small, 'standard');
    expect(single.standardCount).toBe(0);
    expect(remove(single, 'standard')).toBe(single);
    expect(remove(single, 'reinforced')).toBe(single);
    const d = startDeck(single.ownedAmmo, encounterDeckSeed(single)!, { openingMagazine: true });
    for (let i = 0; i < 12; i++) {
      expect(d.hand).toEqual([{ round: 'reinforced', id: 0 }]);
      discardHand(d);
      dealHand(d);
    }
    const weak = { ...small, ownedAmmo: { vulnerability: 1, copy: 1, amplify_round: 1 } };
    expect(remove(weak, 'standard')).toBe(weak);
    expect(ammoOptions(single).map(o => o.name)).toEqual(['강화탄']);
  });

  it('한도 교환은 무료로 취소·확정할 수 있고 표준탄과 마지막 피해원은 제외한다', () => {
    const full = { ...shop, phase: 'reward' as const, standardCount: 0, ownedAmmo: { reinforced: 1, lead_round: 11 },
      progression: { since: 0, duplications: 0, reward: ['copy'] as Round[] } };
    const [offer] = ammoOptions(full);
    expect(offerPreview(full, offer!).discardOptions).toEqual(['lead_round']);
    const pending = takeOffer(full, offer!.id, full.revision);
    expect(takeOffer(pending, offer!.id, pending.revision, ['reinforced'])).toBe(pending);
    const cancelled = cancelExchange(pending, offer!.id, pending.revision);
    expect(cancelled).toMatchObject({ credits: 3, ownedAmmo: full.ownedAmmo, pending: null });
    const exchanged = takeOffer(pending, offer!.id, pending.revision, ['lead_round']);
    expect(exchanged).toMatchObject({ credits: 3, capacity: 12, ownedAmmo: { reinforced: 1, lead_round: 10, copy: 1 } });
  });

  it('실제 1층 수입으로 표준탄을 전부 제거하면 2층 진입·저장·재시작에서도 0발이다', () => {
    let entry = createV19Operation('정비-4');
    for (let i = 0; i < 8; i++) {
      let visit = winToShop(entry, true);
      while (visit.credits >= 2) {
        const next = remove(visit, 'standard');
        expect(next.credits).toBe(visit.credits - 2);
        visit = next;
      }
      entry = advanceRun(visit, visit.revision);
    }
    expect(entry).toMatchObject({ depth: 9, capacity: 12, standardCount: 0, credits: 0 });
    expect(reload(entry)).toEqual(entry);
    const active = enterEncounter(entry, currentEncounter(entry).id, 0, entry.revision);
    const restored = reload(active)!;
    expect(deck(restored)).toEqual(deck(active));
    expect(countRounds(deck(restored).hand)).toEqual({ standard: 0, ...entry.ownedAmmo });
  });

  it('실제 교전·상점·진열 교체·재개에서 잔량과 다음 손을 재현하고 조작된 비용은 거부한다', () => {
    const one = winToShop(createV19Operation('덱실험-2'));
    const two = winToShop(advanceRun(one, one.revision));
    const paid = remove(remove(two, 'standard'), 'reinforced');
    const shuffled = rerollShop(paid, paid.revision);
    expect(reload(shuffled)).toEqual(shuffled);
    const next = advanceRun(shuffled, shuffled.revision);
    const active = enterEncounter(next, currentEncounter(next).id, 0, next.revision);
    expect(deck(reload(active)!)).toEqual(deck(active));
    const { hand, draw } = deck(active);
    expect(countRounds([...hand, ...draw])).toEqual({ standard: 9, vulnerability: 1, reinforced: 1 });
    for (const standardCount of [0, 10, 1.5, -1, undefined]) expect(reload({ ...active, standardCount })).toBeNull();
    const forged = structuredClone(paid);
    Object.assign(forged.log.at(-1)!, { cost: 0 });
    expect(reload(forged)).toBeNull();
  });
});

it('개편 직전 v19의 고폭탄·확산탄, 5발 손, 보스 한도·판매·폐기를 보존하고 다음 층부터 8발을 섞는다', () => {
  const old = readRun({ getItem: () => JSON.stringify(prior) }, true, 'deck')!;
  expect(old).toMatchObject({ log: prior.log, capacity: 15, standardCount: 8, credits: 1, arsenalSince: prior.revision });
  expect(reload(old)).toEqual(old);
  expect(removeOwnedAmmo(old, old.revision, 'sell', 'highExplosive', 1)).toBe(old);
  const paid = remove(old, 'highExplosive');
  const entry = advanceRun(paid, paid.revision);
  expect(entry).toMatchObject({ depth: 9, standardCount: 8, capacity: 15, credits: 0 });
  expect(deck(entry).hand).toHaveLength(6);
  expect(reload(entry)).toEqual(entry);
  for (const arsenalSince of [0, -1, .5, entry.revision + 1]) expect(reload({ ...entry, arsenalSince })).toBeNull();
});

it('고폭탄 부여 직후 표준탄 세 발은 6, 5, 4로 기폭하고 3을 남긴다', () => {
  const state = startLabEncounter(labTestSetup({ hp: 500 }).stage, { highExplosive: 1 });
  const shots = [...resolveLabVolley(state, ['highExplosive', 'standard', 'standard', 'standard'])].filter(f => f.kind === 'shot');
  expect(shots.map(f => f.shot.explosion?.power ?? 0)).toEqual([0, 6, 5, 4]);
  expect(shots.at(-1)!.state.enemies[0]!.explosionStack).toBe(3);
});
