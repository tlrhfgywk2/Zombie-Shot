import { afterEach, describe, expect, it, vi } from 'vitest';
import { CombatController } from './CombatController';
import { countRounds, dealHand, discardHand, startDeck, type AmmoDeck } from './ammoDeck';
import { resolveLabVolley, startLabEncounter } from './labEncounter';
import { labTestSetup } from './labTestSetup';
import { availableAmmo, type AmmoStock } from './labStock';
import type { Round } from './rules';
import { decisionMagazine } from '../simulation/DecisionPolicy';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';

const key = { seed: '탄창', depth: 1, encounterId: 'e', stageId: 's' };
const starter = { reinforced: 2, vulnerability: 1 };
function conserved(deck: AmmoDeck, owned: AmmoStock) {
  const all = [...deck.hand, ...deck.draw, ...deck.discard];
  expect(countRounds(all)).toEqual({ standard: 10, ...owned });
  expect(new Set(all.map(c => c.id)).size).toBe(all.length);
}

describe('교전마다 새로 섞는 실탄', () => {
  it.each([4, 5, 6, 7, 8, 12])('기본 뽑기 %i발에 첫 턴만 2발을 더하고 실제 덱을 초과하지 않는다', drawPerTurn => {
    const deck = startDeck({}, key, { drawPerTurn, openingMagazine: true });
    expect(deck.hand).toHaveLength(Math.min(drawPerTurn + 2, 10));
    conserved(deck, {});
    discardHand(deck);
    dealHand(deck);
    expect(deck.hand).toHaveLength(Math.min(drawPerTurn, 10));
    conserved(deck, {});
  });

  it('첫 4턴의 잔량, 경계의 마지막 한 발과 손 안의 위치를 지킨다', () => {
    const deck = startDeck(starter, key);
    expect(deck).toEqual(startDeck({ vulnerability: 1, reinforced: 2 }, key));
    expect(deck.hand).not.toEqual(startDeck(starter, { ...key, depth: 2 }).hand);
    const last = deck.draw[0];
    for (const [turn, trace] of [[7, 6, 0, 0], [1, 6, 6, 0], [7, 6, 0, 12], [1, 6, 6, 0]].entries()) {
      dealHand(deck);
      const { draw, hand, discard, reshuffled } = deck;
      expect([draw.length, hand.length, discard.length, reshuffled]).toEqual(trace);
      if (turn === 2) expect(hand[0]).toEqual(last);
      conserved(deck, starter);
      discardHand(deck);
      discardHand(deck);
      expect(deck.discard).toHaveLength(turn % 2 ? 12 : 6);
      expect(deck.discard.slice(-6)).toEqual(hand);
      conserved(deck, starter);
    }
  });

  it.each([0, 2, 3, 7, 12, 18])('특수탄 %i발로 여러 번 섞어도 손에 먼저 뽑힌 탄은 섞이지 않는다', size => {
    const owned = size ? { reinforced: size } : {};
    const deck = startDeck(owned, key);
    for (let i = 0; i < 60; i++) {
      const before = structuredClone(deck);
      dealHand(deck);
      conserved(deck, owned);
      expect(deck.hand).toHaveLength(6);
      if (i) {
        expect(deck.reshuffled).toBe(before.draw.length < 6 ? before.discard.length : 0);
        expect(deck.hand.slice(0, before.draw.length)).toEqual(before.draw.reverse().slice(0, 6));
        if (before.draw.length === 6) {
          expect(deck.draw).toHaveLength(0);
          expect(deck.shuffleIndex).toBe(before.shuffleIndex);
          expect(deck.discard).toEqual(before.discard);
        }
      }
      discardHand(deck);
    }
  });
});

// 판정 경계 검사용으로 원하는 종류의 실탄만 뽑힌 손을 구성한다. 나머지 실탄은 더미에 둔다.
function fixture(hand: Round[], hp = 500) {
  const { standard, ...owned } = countRounds(hand.map((round, id) => ({ round, id })));
  const stage = labTestSetup({ hp }).stage;
  const state = startLabEncounter(stage, owned, undefined, 5, [], 'current', {}, key);
  const deck = state.deck!;
  const all = [...deck.hand, ...deck.draw];
  deck.hand = hand.map(round => all.splice(all.findIndex(c => c.round === round), 1)[0]!);
  deck.draw = all;
  state.remainingAmmo = countRounds(deck.hand);
  expect(availableAmmo(state.remainingAmmo, 'standard')).toBe(standard);
  conserved(deck, owned);
  return state;
}

describe('손과 실제로 사용한 탄약', () => {
  afterEach(() => vi.useRealTimers());
  it.each([[3, 2], [0, 5], [5, 0]] as const)('%i번 인덱스의 실탄을 %i로 옮기고 한 번에 되돌린다', (from, to) => {
    const setup = labTestSetup({ magazine: [], attachments: { magazine: 'openingExtendedMagazine' } });
    const copies = [
      { id: 0, round: 'reinforced', mod: 'rapid' },
      { id: 1, round: 'reinforced' },
      { id: 2, round: 'standard' },
    ] as const;
    const game = new CombatController(setup, () => {}, 5, [], 'current', { ...key, copies });
    const before = structuredClone(game.state);
    game.edit(1, 'reinforced', 1);
    game.edit(from, 'reinforced', 0);
    expect(game.moveReserved(from, to)).toBe(true);
    expect(game.slots[from]).toBeNull();
    expect(game.copyAt(to)).toEqual(copies[0]);
    expect(game.undo()).toBe(true);
    expect(game.copyAt(from)).toEqual(copies[0]);
    expect(game.slots[to]).toBeNull();

    game.edit(to, 'standard', 2);
    expect(game.moveReserved(from, to)).toBe(true);
    expect(game.slots[from]).toBeNull();
    expect(game.copyAt(from)).toBeUndefined();
    expect(game.copyAt(to)).toEqual(copies[0]);
    expect(game.copyAt(1)).toEqual(copies[1]);
    expect(game.reservedCell(2)).toBe(-1);
    expect(game.canFire).toBe(true);
    expect(game.state).toEqual(before);
    expect(game.undo()).toBe(true);
    expect(game.copyAt(from)).toEqual(copies[0]);
    expect(game.copyAt(to)).toEqual(copies[2]);
  });

  it('중복 예약, 해제, 교체, 되돌리기, 반복 미리보기와 연속 발사 입력을 분리한다', () => {
    vi.useFakeTimers();
    const setup = labTestSetup({ ownedAmmo: { reinforced: 12 }, magazine: [], attachments: {} });
    const game = new CombatController(setup, () => {}, 5, [], 'current', key);
    const before = structuredClone(game.state);
    const group = before.deck!.hand.filter(c => c.round === 'reinforced');
    const [a, b] = group;
    const c = before.deck!.hand.find(copy => copy !== a && copy !== b);
    expect(game.edit(0, a!.round, a!.id)).toBe(true);
    expect(game.edit(1, a!.round, a!.id)).toBe(false);
    expect(game.edit(1, b!.round, b!.id)).toBe(true);
    game.swap(0, 1);
    expect(game.reservedCell(a!.id)).toBe(1);
    game.edit(1, c!.round, c!.id);
    expect(game.reservedCell(a!.id)).toBe(-1);
    game.edit(1, null);
    expect(game.reservedCell(c!.id)).toBe(-1);
    game.undo();
    game.undo();
    expect(game.reservedCell(a!.id)).toBe(1);
    expect(game.loadRecipe(['standard'])).toBe(false);
    for (let i = 0; i < 5; i++) {
      game.selectTarget(before.targetId);
      game.previewEdit(1, null);
      game.preview();
    }
    expect(game.state).toEqual(before);
    const predicted = game.preview().at(-1)!.state;
    expect(game.fire()).toBe(true);
    expect(game.fire()).toBe(false);
    expect(game.history[0]!.copyIds).toEqual([b!.id, a!.id]);
    vi.runAllTimers();
    expect(game.state).toEqual(predicted);
    expect(game.state.deck!.discard).toEqual(before.deck!.hand);
    expect(game.slots.every(r => r === null)).toBe(true);
    expect(game.canUndo).toBe(false);
    expect(game.fire()).toBe(false);
    game.reset();
    expect(game.state).toEqual(before);
  });

  it.each<[LoadoutSnapshot, number]>([
    [{ magazine: 'lightweightMagazine' }, 3], [{}, 4], [{ magazine: 'tacticalMagazine' }, 4], [{ magazine: 'extendedMagazine' }, 5],
    [{ magazine: 'openingExtendedMagazine' }, 6],
  ])('탄창 %o의 실제 용량 %i칸을 첫 손으로 채울 수 있다', (gear, capacity) => {
    const game = new CombatController(labTestSetup({ ownedAmmo: {}, magazine: [], attachments: gear }), () => {}, 5, [], 'current', key);
    expect(game.slots.length).toBe(capacity);
    const first = game.state;
    const magazine = decisionMagazine(first, gear, 'P5');
    expect(first.deck!.hand).toHaveLength(capacity === 6 ? 8 : 6);
    expect(magazine).toHaveLength(capacity);
    const frames = [...resolveLabVolley(first, magazine, gear)];
    expect(frames.filter(f => f.kind === 'shot')).toHaveLength(magazine.length);
    expect([...resolveLabVolley(first, [...magazine, 'standard'], gear)]).toEqual([]);
    const next = frames.at(-1)!.state;
    expect(next.deck!.hand).toHaveLength(6);
    expect(decisionMagazine(next, gear, 'P5')).toHaveLength(capacity === 6 ? 4 : capacity);
    const again = startLabEncounter(labTestSetup().stage, starter, undefined, 5, [], 'current', gear, { ...key, depth: 2 });
    expect(again.deck!.hand).toHaveLength(capacity === 6 ? 8 : 6);
    if (capacity === 6) expect([...resolveLabVolley(next, magazine, gear)]).toEqual([]);
  });

  it('초동 8발 중 6발을 선택하고 둘째 턴에 남은 5발을 먼저 뽑은 뒤 8발을 섞는다', () => {
    vi.useFakeTimers();
    const setup = labTestSetup({ magazine: [], ownedAmmo: starter, attachments: { magazine: 'openingExtendedMagazine' } });
    const game = new CombatController(setup, () => {}, 5, [], 'current', key);
    const before = structuredClone(game.state.deck!);
    expect(before.hand).toHaveLength(8);
    const selected = before.hand.slice(2).reverse();
    selected.forEach((c, i) => expect(game.edit(i, c.round, c.id)).toBe(true));
    expect(game.preview().at(-1)!.state.deck!.hand).toHaveLength(6);
    expect(game.state.deck).toEqual(before);
    expect(game.fire()).toBe(true);
    vi.runAllTimers();
    expect(game.history[0]!.copyIds).toEqual(selected.map(c => c.id));
    expect(game.history[0]!.fired).toHaveLength(6);
    expect(game.slots).toEqual([null, null, null, null]);
    const next = game.state.deck!;
    expect(next).toMatchObject({ lastDiscarded: 8, reshuffled: 8 });
    expect(next.hand).toHaveLength(6);
    expect(next.hand.slice(0, 5)).toEqual([...before.draw].reverse());
    conserved(next, starter);
    game.reset();
    expect(game.state.deck).toEqual(before);
  });

  it('한 발만 쏴도 5발을 버리고 조기 처치 뒤의 지원탄과 공격탄은 집계하지 않는다', () => {
    const state = fixture(['standard', 'lead_round', 'reinforced', 'reinforced', 'copy'], 1);
    for (const magazine of [['standard'], ['standard', 'lead_round', 'reinforced']] as Round[][]) {
      const frames = [...resolveLabVolley(state, magazine)];
      expect(frames[0]!.state.deck).toEqual(state.deck);
      const end = frames.at(-1)!.state;
      expect(end).toMatchObject({ phase: 'victory', stats: { cartridges: 1, hits: 1 } });
      expect(end.stats.usedAmmo).toEqual({ standard: 1 });
      expect(end.deck!.discard).toEqual(state.deck!.hand);
      expect(end.deck!.hand).toEqual([]);
      conserved(end.deck!, state.ownedAmmo);
    }
    for (const invalid of [[], ['standard', 'standard'], ['copy', 'copy'], ['reinforced', 'reinforced', 'reinforced']] as Round[][])
      expect([...resolveLabVolley(state, invalid)]).toEqual([]);
  });

  it('지원탄만 뽑아도 적이 행동하고 잘못된 표준탄은 거부한다', () => {
    const state = fixture(['lead_round', 'insulate_round', 'lead_round', 'overheat_round', 'preserve_round']);
    expect([...resolveLabVolley(state, ['standard'])]).toEqual([]);
    const frames = [...resolveLabVolley(state, ['lead_round'])];
    expect(frames.map(f => f.kind)).toEqual(['support', 'turn', 'approach', 'cleanup']);
    expect(frames.at(-1)!.state.stats).toMatchObject({ cartridges: 1, hits: 0, usedAmmo: { lead_round: 1 } });
    expect(frames.at(-1)!.state.deck!.discard).toHaveLength(5);
  });

  it('보존한 실탄은 다음 손에 한 번 남고 첫 타격 +10은 다음 턴에 반복되지 않는다', () => {
    const state = fixture(['preserve_round', 'standard', 'reinforced', 'copy', 'split_round']);
    const frames = [...resolveLabVolley(state, ['preserve_round', 'split_round', 'copy'])];
    const shots = frames.flatMap(f => f.kind === 'shot' ? [f.shot] : []);
    expect(shots[0]!.directBases.map(h => h.adjusted)).toEqual([13, 3, 3]);
    expect(shots[0]!.preserved).toBe(true);
    expect(shots[1]).toMatchObject({ source: 'split_round', preserved: false });
    const next = frames.at(-1)!.state;
    const kept = state.deck!.hand.at(-1)!;
    expect(next.deck!.hand[0]).toEqual(kept);
    expect(next.deck!.hand).toHaveLength(7);
    expect(next.deck!.discard).toEqual(state.deck!.hand.slice(0, -1));
    expect(next.remainingAmmo.split_round).toBe(1);
    conserved(next.deck!, state.ownedAmmo);
    const again = [...resolveLabVolley(next, ['split_round'])];
    expect(again[0]).toMatchObject({ kind: 'shot', shot: { directBases: [{ adjusted: 3 }, { adjusted: 3 }, { adjusted: 3 }], preserved: false } });
    expect(again.at(-1)!.state.deck!.retained).toBe(0);
    expect(again.find(f => f.kind === 'turn')!.state.deck!.discard).toContainEqual(kept);
  });

  it('표준탄과 원본 없는 복제탄을 건너뛰고 다른 지원탄의 소모 순서를 유지한다', () => {
    const state = fixture(['preserve_round', 'standard', 'reinforced', 'copy', 'overheat_round']);
    for (const skip of ['standard', 'copy'] as const) {
      const frames = [...resolveLabVolley(state, ['overheat_round', 'preserve_round', skip, 'reinforced'])];
      expect(frames[2]).toMatchObject({ shot: { preserved: false, supportUses: [{ index: 0 }] } });
      expect(frames[3]).toMatchObject({ shot: { preserved: true, directBases: [{ adjusted: 26 }], supportUses: [{ index: 0, useful: true }, { index: 1, useful: true }] } });
      expect(frames.at(-1)!.state.deck!.hand[0]).toEqual(state.deck!.hand[2]);
    }
    const copy = [...resolveLabVolley(state, ['reinforced', 'preserve_round', 'copy'])];
    expect(copy.at(-1)!.state.deck!.hand[0]).toEqual(state.deck!.hand[3]);
    const unused = [...resolveLabVolley(state, ['preserve_round', 'standard'])].at(-1)!.state;
    expect(unused.deck!.discard).toEqual(state.deck!.hand);
    expect(unused.effects).toBeUndefined();
  });

  it('작은 덱과 재섞기에서 보존한 실탄은 섞이지 않고 중복 보존도 한 번만 적용한다', () => {
    const start = startLabEncounter(labTestSetup().stage, { preserve_round: 2, reinforced: 2 },
      undefined, 5, [], 'current', {}, { ...key, standardCount: 0 });
    const rounds = ['preserve_round', 'reinforced', 'preserve_round', 'reinforced'] as const;
    const next = [...resolveLabVolley(start, rounds)].at(-1)!.state.deck!;
    expect(next).toMatchObject({ retained: 2, lastDiscarded: 2, reshuffled: 2 });
    expect(next.hand.slice(0, 2)).toEqual(start.deck!.hand.filter(c => c.round === 'reinforced'));
    conserved(next, { ...start.ownedAmmo, standard: 0 });
    const twice = [...resolveLabVolley(start, ['preserve_round', 'preserve_round', 'reinforced', 'reinforced'])];
    expect(twice[1]).toMatchObject({ support: { applied: false } });
    expect(twice[2]).toMatchObject({ shot: { directBases: [{ adjusted: 26 }] } });
    expect(twice[3]).toMatchObject({ shot: { directBases: [{ adjusted: 16 }] } });
    expect(twice.at(-1)!.state.deck!.retained).toBe(1);
  });

  it('조기 처치와 적 행동 중 패배에는 보존할 다음 손이 없다', () => {
    for (const hp of [1, 10, 500]) {
      const start = fixture(['standard', 'preserve_round', 'reinforced'], hp);
      start.playerHp = 1;
      start.enemies[0]!.position.z = .1;
      const frames = [...resolveLabVolley(start, ['preserve_round', 'standard', 'reinforced'])];
      const end = frames.at(-1)!.state;
      expect(end.phase).toBe(hp === 500 ? 'defeat' : 'victory');
      expect(end.stats.usedAmmo.reinforced).toBe(hp === 1 ? undefined : 1);
      expect(end.deck).toMatchObject({ hand: [], retained: 0, discard: start.deck!.hand });
    }
  });

  it('끝에 장전한 축전탄과 수동 방출을 손 전체와 독립적으로 판정한다', () => {
    const state = fixture(['reserve_shock_round', 'standard', 'standard', 'copy', 'lead_round']);
    state.weaponCharge = 8;
    const rounds: Round[] = ['standard', 'reserve_shock_round'];
    const resolve = (dischargeIndex: number) => [...resolveLabVolley(state, rounds, {}, 'current', { dischargeIndex })];
    for (const index of [-1, 1, 2, 0.5]) expect(resolve(index)).toEqual([]);
    const frames = resolve(0);
    expect(frames[0]).toMatchObject({ shot: { chargeSpent: 8 } });
    expect(frames[1]).toMatchObject({ shot: { chargeGrant: 11 } });
    expect(frames.at(-1)!.state.weaponCharge).toBe(12);
    const reverse = [...resolveLabVolley(state, [...rounds].reverse())];
    expect(reverse.at(-1)!.state.deck).toEqual(frames.at(-1)!.state.deck);
  });
});
