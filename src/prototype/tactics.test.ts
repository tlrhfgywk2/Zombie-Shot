import { describe, expect, it, vi } from 'vitest';
import { observedTurn } from '../run/debug/report';
import { labTestSetup } from './labTestSetup';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { currentEncounter, createV20Operation, encounterDeckSeed } from '../run/campaign';
import { escorts, singles } from '../run/encounters';
import { routeOptions } from '../run/content';
import { type Round } from './ammoCatalog';
import { canExchangeCard, dealHand, discardHand, type Cartridge } from './ammoDeck';
import { CombatController } from './CombatController';
import { floorHp } from './floorHealth';
import { validPlacement } from './labArena';
import { quickExchange, resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter } from './labEncounter';
import { createLabEnemy, enemyIntent, movement, runThreatForecast } from './labMonsters';
import { compatible, MODS, type Mod, type Perk, type Zone } from './tactics';
import { exactAmount } from './weaponCharge';

type Input = Round | [Round, Mod];
const copies = (cards: Input[], offset = 0): Cartridge[] =>
  cards.map((c, i) => (typeof c === 'string' ? { id: offset + i, round: c } : { id: offset + i, round: c[0], mod: c[1] }));
function setup(cards: Input[], zone?: Zone, perks: Perk[] = [], heat = 0, kit: LoadoutSnapshot = {}) {
  const stage = structuredClone(singles[0]!);
  stage.enemies[0]!.hp = 10000;
  stage.enemies[0]!.overrides = { approach: 0 };
  stage.initialHeat = heat;
  const state = startLabEncounter(stage, {}, undefined, 5, [], 'current', kit, {
    ...encounterDeckSeed(createV20Operation('물리'))!,
    copies: copies(cards),
    perks,
    zone,
  });
  // 실제 뽑기 효과를 받은 손을 입력 순으로 정렬해 탄종이 같은 복사본도 지정한다.
  state.deck!.hand.sort((a, b) => a.id - b.id);
  return state;
}
function fire(state: LabEncounter, ids: number[], kit: LoadoutSnapshot = {}, dischargeIndex?: number) {
  const magazine = ids.map((id) => state.deck!.hand.find((c) => c.id === id)!.round);
  const before = structuredClone(state);
  const frames = [
    ...resolveLabVolley(state, magazine, kit, 'current', { copyIds: ids, dischargeIndex, forceCool: ids.length === 0 }),
  ];
  expect(state).toEqual(before);
  expect(frames.length).toBeGreaterThan(0);
  return {
    frames,
    end: frames.at(-1)!.state,
    shots: frames.flatMap((f) => (f.kind === 'shot' ? [f.shot] : [])),
    turn: frames.find((f) => f.kind === 'turn')!,
  };
}
function conserve(state: LabEncounter, n: number) {
  const d = state.deck!;
  expect([...d.hand, ...d.draw, ...d.discard].map((c) => c.id).sort((a, b) => a - b)).toEqual(
    Array.from({ length: n }, (_, i) => i)
  );
}

describe('환경은 해당 교전의 같은 판정기를 통과한다', () => {
  it.each(['cold', 'hot', 'toxic', 'fog'] as const)('%s 환경의 예측·실사격·입력 재생이 일치한다', (zone) => {
    const game = new CombatController(
      labTestSetup({ magazine: [], attachments: {} }),
      () => {},
      5,
      [],
      'current',
      encounterDeckSeed(createV20Operation('환경 재생'))
    );
    game.state = setup([['split_round', 'rapid'], 'standard', 'reinforced', 'copy'], zone, [], zone === 'hot' ? 100 : 0);
    game.state.enemies[0]!.wound = 4;
    game.state.enemies[0]!.explosionStack = 3;
    if (zone === 'toxic') {
      game.state.turns = 4;
      game.state.playerHp = 1;
    }
    for (const c of game.state.deck!.hand) expect(game.edit(c.id, c.round, c.id)).toBe(true);
    vi.useFakeTimers();
    try {
      const start = structuredClone(game.state);
      const preview = game.preview();
      expect(game.preview()).toBe(preview);
      expect(game.state).toEqual(start);
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      const actual = observedTurn(start, game.history[0]!, game.frames, game.committedCells);
      const input = JSON.parse(JSON.stringify(actual.input));
      const replay = [...resolveLabVolley(start, input.magazine, {}, 'current', input)];
      expect(observedTurn(start, input, replay, game.committedCells)).toEqual(actual);
      expect(replay.at(-1)!.state.stats.damage).toEqual(game.state.stats.damage);
      if (zone === 'hot') expect(actual.unfired).toEqual([1, 2, 3]);
      if (zone === 'toxic') expect(actual.incoming.at(-1)).toMatchObject({ turn: 5, phase: 'end', enemy: 'poison', after: 0 });
    } finally {
      vi.useRealTimers();
    }
  });
  it('강제 냉각 입력은 사격 없이 예측과 동일한 한 턴만 재생한다', () => {
    const game = new CombatController(
      labTestSetup({ magazine: [], attachments: {} }),
      () => {},
      5,
      [],
      'current',
      encounterDeckSeed(createV20Operation('강제 냉각 재생'))
    );
    game.state = setup(['standard', ['standard', 'preheat']], 'hot', ['reload'], 99);
    const start = structuredClone(game.state);
    const preview = game.preview();
    vi.useFakeTimers();
    try {
      expect(game.fire()).toBe(false);
      expect(game.cool()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      const turn = observedTurn(start, game.history[0]!, game.frames, game.committedCells);
      expect(turn.input).toMatchObject({ forceCool: true, magazine: [], copyIds: [] });
      expect(turn.fired).toHaveLength(0);
      expect([...resolveLabVolley(start, [], {}, 'current', turn.input)]).toEqual(preview);
      expect(game.state).toMatchObject({ turns: 1, weaponHeat: 58 });
    } finally {
      vi.useRealTimers();
    }
  });
  it('저온의 냉각률과 접근·돌진·도약·강습·소환체, 예측 접촉 턴', () => {
    const state = setup(['standard'], 'cold', [], 90);
    expect(fire(state, [0]).turn.cooling).toBe(75);
    expect(fire(state, [0], { magazine: 'extendedMagazine' }).turn.cooling).toBe(100);
    expect(fire(state, [0], { muzzle: 'compensator' }).turn.cooling).toBe(70);
    const enemy = state.enemies[0]!;
    expect(enemy.hp).toBe(10000);
    enemy.overrides = { approach: 1, advance: 3 };
    enemy.position = { x: 0, z: 1.8 };
    for (const a of ['charge', 'leap', 'heavyAdvance'] as const) expect(movement(enemy, a)).toBeCloseTo(2.7);
    expect(movement(enemy, 'move', 80)).toBeCloseTo(0.72);
    expect(runThreatForecast(state.arena, state.enemies).get(enemy.id)?.inTurns).toBe(2);
    const one = fire(state, [0]).end;
    expect(one.playerHp).toBe(5);
    expect(one.enemies[0]!.position.z).toBeCloseTo(0.9);
    expect(fire(one, [0]).end.playerHp).toBe(3);
    enemy.archetype = 'broodmother';
    enemy.position.z = 7;
    const spawn = fire(state, [0]).end.enemies[1]!;
    expect(movement(spawn)).toBeCloseTo(0.9);
  });
  it('고온 75 → 95 → 115, 이후 지원과 방출은 실행하지 않고 실제 발사 수와 잠근 수를 구분한다', () => {
    const state = setup(['overheat_round', 'standard', ['reinforced', 'retain'], 'finisher'], 'hot', ['reload'], 75);
    state.weaponCharge = 73;
    state.deck!.draw = copies(Array<Round>(12).fill('standard'), 4);
    const { frames, shots, end } = fire(state, [0, 1, 2, 3], {}, 2);
    expect(frames[0]!.state.weaponHeat).toBe(95);
    expect(shots[0]!.heatAfter).toBe(115);
    expect(shots).toHaveLength(1);
    expect(end.weaponCharge).toBe(73);
    expect(end.stats.cartridges).toBe(2);
    expect(end.deck!.hand).toHaveLength(7);
    expect(end.deck!.hand[0]!.id).toBe(2);
    conserve(end, 16);
    const s = setup(['finisher', 'insulate_round', 'reinforced'], 'hot', [], 100);
    const f = fire(s, [0, 1, 2]);
    expect(f.shots[0]!.bonus).toBe(0);
    expect(f.end.stats.usedAmmo).toEqual({ finisher: 1 });
    expect(f.turn.cooling).toBeCloseTo(112 * 0.4);
    expect(fire(setup(['standard'], 'hot', [], 90), [0], { magazine: 'lightweightMagazine' }).turn.cooling).toBe(5);
    expect(fire(setup(['standard', 'standard'], undefined, [], 200), [0, 1]).shots).toHaveLength(2);
  });
  it('속사 맥동만 충전을 한 번 더 하고 복제탄은 원본의 확정 충전을 반복한다', () => {
    const state = setup([['pulse_shock_round', 'rapid'], 'copy', ['shock_round', 'rapid'], ['reserve_shock_round', 'rapid']]);
    const result = fire(state, [0, 1, 2, 3]);
    expect(result.shots.map(s => s.chargeEvents)).toEqual([[2, 2, 2], [2, 2, 2], [7], [11]]);
    expect(result.shots.map(s => s.chargeAfter)).toEqual([6, 12, 19, 30]);
    expect(result.shots.map(s => s.chargeRateAfter)).toEqual([3, 6, 7, 8]);
    expect(result.end).toMatchObject({ weaponCharge: 38, weaponChargeRate: 8 });
    const preview = [...resolveLabVolley(state, result.shots.map(s => s.round), {}, 'current',
      { copyIds: [0, 1, 2, 3], forecast: true })];
    expect(preview.at(-1)!.state).toEqual(result.end);
    state.enemies[0]!.hp = 1;
    const lethal = fire(state, [0, 1]);
    expect(lethal.shots).toHaveLength(1);
    expect(lethal.shots[0]!.hits).toHaveLength(1);
    expect(lethal.shots[0]).toMatchObject({ chargeEvents: [2, 2, 2], chargeAfter: 6, chargeRateAfter: 3 });
  });
  it('열 100에서 다단 사격·단발 충전·기폭 완료, 고온 반올림 및 정확한 초과 피해', () => {
    const state = setup([['split_round', 'rapid'], 'reinforced'], 'hot', [], 100);
    const e = state.enemies[0]!;
    e.explosionStack = 5;
    e.wound = 5;
    e.vulnerable = { percent: 25, remaining: 2 };
    const { shots, end } = fire(state, [0, 1]);
    expect(shots[0]!.hits.map((h) => h.modifiedDamage)).toEqual([8, 8, 8, 6]);
    expect(shots[0]!.hits.map((h) => h.woundDamage)).toEqual([7, 7, 7, 7]);
    expect(shots[0]!.explosion!.hits[0]!.hit.modifiedDamage).toBe(7);
    expect(end.stats.damage).toMatchObject({ direct: 30, wound: 28, explosion: 7 });
    expect(end.enemies[0]!.explosionStack).toBe(4);
    state.weaponCharge = '900719925474099312345';
    const shock = fire(state, [0, 1], {}, 0);
    const amount = (900719925474099312345n * 125n * 110n + 5000n) / 10000n;
    expect(shock.shots[0]!.chargeSpent).toBe(state.weaponCharge);
    expect(shock.end.stats.damage.shock).toBe(exactAmount(amount));
    expect(shock.end.stats.overkill).toBe(exactAmount(amount + 15n - 10000n));
    const pulse = fire(setup([['pulse_shock_round', 'rapid']], 'hot', [], 100), [0]);
    expect(pulse.shots[0]!.chargeEvents).toEqual([2, 2, 2]);
    expect(pulse.end).toMatchObject({ weaponCharge: 9, weaponChargeRate: 3 });
    expect(pulse.shots[0]!.hits).toHaveLength(3);
    const follow = fire(setup(['reinforced', 'follow_up'], 'hot'), [0, 1]).shots;
    expect(follow[1]!.bonus).toBe(8);
  });
  it('개전 장비와 예열은 한 번, 강제 냉각은 한 턴에 한 번만 전진한다', () => {
    const kit: LoadoutSnapshot = { muzzle: 'linearCompensator' };
    const state = setup([['standard', 'preheat']], 'hot', ['reload'], 75, kit);
    expect(state.weaponHeat).toBe(101);
    expect([...resolveLabVolley(state, ['standard'], kit, 'current', { copyIds: [0] })]).toEqual([]);
    state.weaponCharge = 20;
    state.weaponChargeRate = 3;
    state.enemies[0]!.wound = 6;
    state.enemies[0]!.vulnerable = { percent: 25, remaining: 1 };
    state.deck!.draw = copies(Array<Round>(9).fill('standard'), 1);
    const { turn, end } = fire(state, [], kit);
    expect(turn.state.weaponHeat).toBe(50);
    expect(end).toMatchObject({ weaponHeat: 50, turns: 1, weaponCharge: 23, hasFired: false, stats: { cartridges: 0 } });
    expect(end.enemies[0]).toMatchObject({ aiStep: 1, wound: 4, vulnerable: null });
    expect(end.deck!.hand).toHaveLength(6);
    expect(fire(end, [end.deck!.hand[0]!.id], kit).shots[0]!.heatBefore).toBe(50);
    expect([...resolveLabVolley(end, [], kit, 'current', { copyIds: [], forceCool: true })]).toHaveLength(0);
    const insulated = fire(setup(['insulate_round'], 'hot', [], 100), [0]).end;
    expect(insulated.weaponHeat).toBe(120);
    expect(fire(insulated, []).end.weaponHeat).toBe(50);
    const hot = fire(setup(['standard'], 'hot', [], 100), [0], { muzzle: 'compensator', levels: { compensator: 20 } }).end;
    expect(hot.weaponHeat).toBe(110);
    expect(fire(hot, [], { muzzle: 'compensator' }).end.weaponHeat).toBe(50);
    expect(fire(setup([['standard', 'preheat']], 'hot', [], 100), []).end.weaponHeat).toBe(58);
  });
  it('독성은 실제 피해마다 +1, 5·10턴 종료에만 체력 손실, 처치가 먼저', () => {
    const state = setup(['split_round'], 'toxic');
    const enemy = state.enemies[0]!;
    enemy.wound = 3;
    enemy.explosionStack = 3;
    const other = structuredClone(enemy);
    other.id = 'two';
    other.order = 2;
    other.position.z = 15;
    state.enemies.push(other);
    const { end } = fire(state, [0]);
    expect(end.stats.damage).toMatchObject({ direct: 9, wound: 12, explosion: 8 });
    expect(fire(setup(['standard'], 'toxic'), [0]).end.stats.damage).toMatchObject({ wound: 0, explosion: 0 });
    let s = setup(['preserve_round'], 'toxic');
    s.playerHp = 2;
    for (let turn = 1; turn <= 10; turn++) {
      s = fire(s, [0]).end;
      expect(s.playerHp).toBe(2 - Math.floor(turn / 5));
    }
    expect(s.deathCause).toBe('poison');
    const win = setup(['standard'], 'toxic');
    win.turns = 4;
    win.playerHp = 1;
    win.enemies[0]!.hp = 1;
    expect(fire(win, [0]).end).toMatchObject({ phase: 'victory', playerHp: 1 });
  });
  it('안개는 직접 타격만 줄이고 원거리 준비를 반복마다 늘린다', () => {
    const s = setup(['split_round', 'vulnerability', 'copy', 'preserve_round'], 'fog');
    const enemy = s.enemies[0]!;
    enemy.wound = 5;
    enemy.explosionStack = 3;
    enemy.archetype = 'artillery';
    enemy.overrides = { preparation: 1 };
    const { shots, end } = fire(s, [0, 1, 2, 3]);
    expect(shots[0]!.hits.map((h) => h.modifiedDamage)).toEqual([1, 1, 1]);
    expect(shots.slice(1).every((x) => !x.hits.length)).toBe(true);
    expect(end.stats.damage).toMatchObject({ direct: 3, wound: 15, explosion: 6 });
    let again = s;
    for (let turn = 0; turn < 6; turn++) {
      expect(enemyIntent(again.enemies[0]!)).toBe(['포격 준비 1/2', '포격 준비 2/2', '포격'][turn % 3]);
      again = fire(again, [3]).end;
      expect(again.enemies[0]!.position).toEqual(enemy.position);
    }
    expect(again.playerHp).toBe(3);
    enemy.archetype = 'pouncer';
    expect(enemyIntent(fire(s, [3]).end.enemies[0]!)).toBe('도약');
  });
});

describe('개조는 원본 탄의 판정과 독립된 실탄 속성', () => {
  it('소이는 고유 발열과 별개이며 복제·지원·속사·기폭은 새 발사나 상태를 만들지 않는다', () => {
    expect(fire(setup([['standard', 'incendiary']]), [0]).shots[0]!.heatAfter).toBe(20);
    expect(
      fire(
        setup([
          ['overheat_round', 'incendiary'],
          ['standard', 'incendiary'],
        ]),
        [0, 1]
      ).shots[0]!.heatAfter
    ).toBe(60);
    const s = setup([['standard', 'rapid'], 'copy', ['copy', 'rapid']]);
    s.enemies[0]!.wound = 10;
    const { shots } = fire(s, [0, 1, 2]);
    expect(shots[0]!.damage).toBe(28);
    expect(shots.map((x) => x.hits.length)).toEqual([2, 1, 2]);
    expect(fire(s, [2]).shots[0]!.hits).toHaveLength(0);
    const wound = fire(setup(['preserve_round', ['wounding_round', 'rapid']]), [0, 1]).shots[0]!;
    expect(wound.woundApplied).toBe(4);
    expect(wound.hits.map((hit) => hit.modifiedDamage)).toEqual([19, 2]);
    expect(compatible('rapid', 'vulnerability')).toBe(false);
    expect(compatible('rapid', 'copy')).toBe(true);
    expect(compatible('sustain', 'vulnerability')).toBe(true);
    expect(compatible('sustain', 'amplify_round')).toBe(false);
    expect(Object.keys(MODS).filter(m => m !== 'overcharge')).toHaveLength(6);
    expect(MODS.overcharge.value).toBe(10);
    s.enemies[0]!.hp = 1;
    s.enemies.push({ ...s.enemies[0]!, id: 'second', hp: 100, order: 2 });
    expect(fire(s, [0]).end.enemies[1]!.hp).toBe(100);
  });
  it('기폭은 소모만 막고 기존 부여는 유지', () => {
    const state = setup([['standard', 'sustain'], ['standard', 'sustain'], 'standard', 'standard', ['explosive', 'sustain']]);
    state.enemies[0]!.explosionStack = 3;
    const { shots, end } = fire(state, [0, 1, 2, 3]);
    expect(shots.map((s) => s.explosion!.power)).toEqual([3, 3, 3, 2]);
    expect(end.enemies[0]!.explosionStack).toBe(1);
    expect(fire(state, [4]).end.enemies[0]!.explosionStack).toBe(7);
    state.enemies[0]!.explosionStack = 0;
    expect(fire(state, [0]).shots[0]!.explosion).toBeNull();
  });
  it('빠른 손은 장전·취소·표적 전환과 독립, 섞기와 경량 연쇄가 버린 ID를 제외한다', () => {
    const s = setup(['reinforced', 'standard'], undefined, ['quick']);
    expect(canExchangeCard(s.deck!)).toBe(false);
    expect(quickExchange(s, 1)).toBe(s);
    s.deck!.discard = copies([['standard', 'preheat']], 2);
    s.deck!.draw = copies(
      [
        ['standard', 'light'],
        ['standard', 'light'],
      ],
      3
    );
    expect(quickExchange(s, 1, [1])).toBe(s);
    const next = quickExchange(s, 1);
    expect(next.weaponHeat).toBe(8);
    expect(next.deck!.hand.map((c) => c.id)).toEqual([0, 4, 3, 2]);
    expect(next.deck!.discard.map((c) => c.id)).toEqual([1]);
    conserve(next, 5);
    expect(quickExchange(next, 0)).toBe(next);
    const start = createV20Operation('수정');
    const kit = {
      version: 1 as const,
      weapon: 'p220' as const,
      id: 'deck',
      name: '시험',
      purpose: '',
      ownedAmmo: start.ownedAmmo,
      magazine: [],
      attachments: {},
    };
    const game = new CombatController(
      { version: 1, stage: currentEncounter(start).stage, build: kit },
      () => {},
      5,
      [],
      'current',
      { ...encounterDeckSeed(start)!, perks: ['quick'] }
    );
    const c = game.state.deck!.hand[0]!;
    expect(game.edit(0, c.round)).toBe(false);
    expect(game.edit(0, c.round, c.id)).toBe(true);
    expect(game.exchange(c.id)).toBe(false);
    game.edit(0, null);
    expect(game.exchange(c.id)).toBe(true);
    game.selectTarget(game.state.targetId);
    game.clearMagazine();
    game.undo();
    expect(game.canExchange).toBe(false);
    expect(game.equip('grip', 'texturedGrip')).toBe(false);
    expect(game.reset(labTestSetup({ magazine: [], attachments: { grip: 'texturedGrip' } }))).toBe(false);
    expect(game.canExchange).toBe(false);
    expect(game.clearAttachments()).toBe(false);
  });
  it('미사용 보존·예비 약실·확인 사살·보존탄은 ID로 합치고 8장과 연쇄를 추가한다', () => {
    const state = setup(
      ['preserve_round', 'reinforced', 'standard', ['standard', 'retain'], 'standard', 'standard'],
      undefined,
      ['confirm', 'reserve', 'reload']
    );
    state.enemies[0]!.hp = 1;
    state.enemies.push({ ...state.enemies[0]!, hp: 100, id: 'other', order: 2 });
    state.deck!.draw = copies(
      [...Array<Round>(9).fill('standard'), ['standard', 'preheat'], ['standard', 'light'], ['standard', 'light']],
      6
    );
    const { end } = fire(state, [0, 1, 2]);
    expect(end.deck!.retained).toBe(3);
    expect(end.deck!.hand.slice(0, 2).map((c) => c.id)).toEqual([1, 3]);
    expect(end.deck!.hand).toHaveLength(13);
    expect(end.weaponHeat).toBe(14.5);
    conserve(end, 18);
    expect(fire(state, [0, 1, 2]).end).toEqual(end);
    const deck = end.deck!;
    const held = deck.hand.find((c) => c.mod === 'preheat')!;
    discardHand(deck, new Set([held.id]));
    expect(dealHand(deck)).toBe(0);
    expect(deck.hand[0]).toBe(held);
    conserve(end, 18);
    const light = setup(Array.from({ length: 80 }, () => ['standard', 'light']));
    expect(light.deck!.hand).toHaveLength(80);
    conserve(light, 80);
  });
  it('교전 첫 탄창 6칸의 실제 장전량 기준, 지원탄만으로도 재장전', () => {
    const kit = { magazine: 'openingExtendedMagazine' } as const;
    const s = setup(Array<Round>(18).fill('preserve_round'), undefined, ['reload'], 0, kit);
    expect(getMagazineCapacity(kit, undefined, 'p220', 'current', 0)).toBe(6);
    expect(s.deck!.hand).toHaveLength(8);
    const ids = s.deck!.hand.map((c) => c.id);
    expect(fire(s, ids.slice(0, 5), kit).end.deck!.hand).toHaveLength(8);
    expect(fire(s, ids.slice(0, 6), kit).end.deck!.hand).toHaveLength(6);
  });
  it.each(['copy', 'wound', 'discharge', 'detonation'] as const)('첫 처치 귀환 · %s', (kind) => {
    const s = setup(['standard', 'copy', 'standard'], undefined, ['confirm']);
    const e = s.enemies[0]!;
    e.hp = kind === 'copy' ? 7 : kind === 'wound' ? 12 : kind === 'discharge' ? 50 : 100;
    if (kind === 'wound') e.wound = 6;
    if (kind === 'discharge') s.weaponCharge = 100;
    if (kind === 'detonation') e.explosionStack = 10;
    s.enemies.push({ ...e, id: 'other', order: 2, hp: 1 }, { ...e, id: 'third', order: 3, hp: 100 });
    const { end } = fire(s, [0, 1, 2], {}, kind === 'discharge' ? 0 : undefined);
    expect(end.deck!.retained).toBe(1);
    expect(end.deck!.hand[0]!.id).toBe(kind === 'copy' ? 1 : 0);
    conserve(end, 3);
  });
});

function survive(floor: number, turns: number) {
  const depth = floor * 4;
  const entry = routeOptions('증원', depth, [])[0]!;
  const s = startLabEncounter(
    entry.stage,
    {},
    undefined,
    5,
    [],
    'current',
    {},
    { ...encounterDeckSeed(createV20Operation('증원'))!, bossFloor: floor, copies: copies(['preserve_round', 'standard']) }
  );
  let state = s;
  expect(state.enemies).toHaveLength(1);
  state.playerHp = 100000;
  for (let turn = 1; turn <= turns; turn++) {
    if (turn === 4) state.enemies[0]!.hp = Math.floor(state.enemies[0]!.maxHp / 2) + 1;
    const frames = [
      ...resolveLabVolley(state, turn === 4 ? ['standard'] : ['preserve_round'], {}, 'current', {
        copyIds: [turn === 4 ? 1 : 0],
      }),
    ];
    const prior = state.enemies.length;
    state = frames.at(-1)!.state;
    expect(frames.filter((f) => f.kind === 'approach')).toHaveLength(prior);
    expect(state.enemies).toHaveLength(floor === 1 ? 1 : 1 + 2 * Math.floor((turn + 1) / 3));
    for (const e of state.enemies.slice(prior)) {
      expect(e.aiStep).toBe(0);
      expect(validPlacement(state.arena, state.enemies, e)).toBe(true);
      expect(
        escorts.some(
          (t) =>
            t.archetype === e.archetype &&
            floorHp(t.hp, floor) === e.maxHp &&
            JSON.stringify(t.overrides) === JSON.stringify(e.overrides)
        )
      ).toBe(true);
    }
  }
  return state;
}
describe('수문 증원과 보스 승리', () => {
  it('1층은 단독, 2층은 29턴 21기와 전장 폭발·모든 대상 선택, 2단계 전환', () => {
    expect(survive(1, 29).enemies).toHaveLength(1);
    const s = survive(2, 29);
    expect(s.enemies).toHaveLength(21);
    expect(new Set(s.enemies.map((e) => e.order)).size).toBe(21);
    expect(s.enemies[0]!.bossPhase).toBe(2);
    for (const e of s.enemies) {
      expect(selectStartingTarget(s, e.id).targetId).toBe(e.id);
      expect(enemyIntent(e)).not.toBe('');
    }
    s.enemies[0]!.explosionStack = 3;
    expect(fire(s, [1]).shots[0]!.explosion?.hits).toHaveLength(21);
    s.enemies[0]!.hp = 1;
    const finish = fire(s, [1, 0]);
    expect(finish.end.phase).toBe('victory');
    expect(finish.end.stats.kills).toBe(1);
    expect(finish.shots).toHaveLength(1);
    expect(finish.end.enemies.some((e) => e.hp > 0)).toBe(false);
    expect(finish.frames.some((f) => f.kind === 'approach' || f.kind === 'support')).toBe(false);
  });
  it('5턴 보스 사망 시 증원 없음, 동시 치명 파열은 사망 우선', () => {
    const s = survive(2, 4);
    s.enemies[0]!.hp = 1;
    expect(fire(s, [1]).end.stats.summons).toBe(2);
    s.enemies[0]!.explosionStack = 2;
    s.enemies.push(createLabEnemy({ id: 'rupture', archetype: 'burstSac', hp: 1, order: 4, position: { x: 0, z: 1 } }, true));
    s.playerHp = 1;
    expect(fire(s, [1]).end).toMatchObject({ phase: 'defeat', deathCause: 'rupture', playerHp: 0 });
  });
});
