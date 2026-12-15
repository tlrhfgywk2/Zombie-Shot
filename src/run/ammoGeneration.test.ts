import { describe, expect, it } from 'vitest';
import fixture from './fixtures/v4-shop-pack.json';
import { classicRounds, expandedRounds, usableSupport } from './ammoGeneration';
import { createRun, enterNode, finishFight, leaveNode, readRun, takeOffer } from './legacy/branching/campaign';
import { nodeOffers, type RunOffer } from './legacy/branching/economy';
import { v11Ammo as ammo, classicAmmo, isRound, isSupport } from '../prototype/ammoCatalog';

const restore = (data: unknown) => readRun({ getItem: () => JSON.stringify(data) });
const rounds = (offers: RunOffer[]) => offers.flatMap((o) => (o.effect.kind === 'ammo' ? [o.effect.round] : []));
describe('탄약 생성 정책과 저장', () => {
  it('검토 당시 v4 코드로 만든 상점·팩 기록을 재현하고 같은 가격·탄종으로 계속한다', () => {
    const run = restore(fixture)!;
    expect(run).toEqual(fixture);
    expect(run.offers.slice(0, 2).map((o) => o.name)).toEqual(['폭발탄', '추격탄']);
    expect(rounds(run.pending!.offers)).toEqual(['execution', 'pain', 'resonance']);
    const next = takeOffer(run, run.pending!.id, run.pending!.offers[1]!.id);
    expect(next.ownedAmmo.pain).toBe(1);
    expect(restore(next)).toEqual(next);
    expect(classicRounds).toEqual(Object.keys(classicAmmo).slice(1));
    expect(expandedRounds).toEqual(Object.keys(ammo).slice(1));
    expect(new Set(expandedRounds).size).toBe(39);
    for (const n of run.route.flat())
      expect(rounds(nodeOffers(n, run, 4)).every((r) => classicRounds.includes(r))).toBe(true);
  });
  it('고정 보상 다음 첫 일반 교전은 저장 전후 같은 유효 지원을 제안하며 선택해야 보유한다', () => {
    let run = createRun('p220-reserve');
    for (let i = 0; i < 200; i++) {
      run = createRun('p220-reserve-' + i);
      if (run.route.slice(0, 2).every((row) => row.some((n) => n.kind === 'normal'))) break;
    }
    const fight = (s: typeof run) => {
      const id = s.route[s.depth]!.find((n) => n.kind === 'normal')!.id;
      return finishFight(enterNode(s, id), id, { hp: 100, shots: 4, hits: 4, turns: 1 });
    };
    const first = fight(run);
    expect(rounds(first.offers).sort()).toEqual(['conduit_round', 'explosive', 'wounding_round']);
    const later = leaveNode(first, first.currentId!);
    const reward = fight(later);
    expect(fight(restore(later)!)).toEqual(reward);
    const ids = rounds(reward.offers);
    const support = ids.find(isSupport)!;
    expect(ids.filter(isSupport)).toEqual([support]);
    expect(usableSupport(support, later.ownedAmmo)).toBe(true);
    expect(later.ownedAmmo[support]).toBeUndefined();
    const next = takeOffer(reward, reward.currentId!, reward.offers[ids.indexOf(support)]!.id);
    expect(next.supportOffered).toBe(true);
    expect(restore(next)?.ownedAmmo[support]).toBe(1);
  });
  it('상점·보급에서 전체 탄종에 도달하며 일반 탄약 제안에는 지원이 최대 한 종류다', () => {
    const run = createRun('stores');
    for (const kind of ['shop', 'supply', 'normal'] as const) {
      const found = new Set<string>();
      for (let i = 0; i < 400; i++) {
        const node = { ...run.route[1]![0]!, kind, offerSeed: 'bounded-' + i };
        const ids = rounds(nodeOffers(node, run));
        expect(new Set(ids).size).toBe(ids.length);
        expect(ids.filter(isSupport).length).toBeLessThanOrEqual(1);
        expect(ids.some((id) => !isSupport(id))).toBe(true);
        ids.forEach((id) => found.add(id));
      }
      expect(found).toEqual(new Set(expandedRounds));
    }
  });
  it('보급소에서 새 공격탄을 선택해 저장 후에도 조우 보유량이 증가한다', () => {
    for (let i = 0; i < 200; i++) {
      const start = createRun('보급-' + i);
      const node = start.route[0]!.find((n) => n.kind === 'supply');
      if (!node) continue;
      const entered = enterNode(start, node.id);
      const offer = entered.offers.find(
        (o) => o.effect.kind === 'ammo' && !isSupport(o.effect.round) && !classicRounds.includes(o.effect.round)
      );
      if (!offer || offer.effect.kind !== 'ammo') continue;
      const acquired = takeOffer(entered, node.id, offer.id);
      expect(restore(acquired)?.ownedAmmo[offer.effect.round]).toBe(1);
      return;
    }
    throw new Error('신규 공격탄 보급 조합을 찾을 수 없습니다.');
  });
  it('재료가 없는 지원 조합과 변조된 정책·탄종·수량을 구분한다', () => {
    expect(usableSupport('amplify_round', { transmute_round: 1 })).toBe(false);
    expect(usableSupport('terminal_round', { copy: 1 }, true)).toBe(false);
    expect(usableSupport('terminal_round', {})).toBe(true);
    expect(usableSupport('preserve_round', { bank_round: 1 })).toBe(false);
    const r = createRun('validation');
    for (const data of [
      { ...r, generation: 'future' },
      { ...r, version: 5 },
      { ...r, ownedAmmo: { unknown: 2 } },
      { ...r, ownedAmmo: { ...r.ownedAmmo, reinforced: -1 } },
      { ...r, route: [...r.route, r.route[0]] },
    ])
      expect(restore(data)).toBeNull();
    expect(isRound('__proto__')).toBe(false);
  });
});
