import { describe, expect, it, vi } from 'vitest';
import { CombatController } from './CombatController';
import { earnedCredit, gridMovement, playerDistance } from './combatGrid';
import { DEFAULT_ARENA, type Archetype } from './labArena';
import { startLabEncounter, resolveLabVolley, type LabEncounter } from './labEncounter';
import { act, beginPlanning, burstSacDanger, createLabEnemy, enemyIntent, enemyThreat, forecastActions, movement, settleDeaths } from './labMonsters';
import { labTestSetup } from './labTestSetup';
import { reinforce } from './reinforcements';
import { alternateGrid, initialGrid } from '../run/gridSpawns';
import { createV20Operation, currentEncounter, encounterDeckSeed } from '../run/campaign';
import { routeOptions } from '../run/content';

function actor(archetype: Archetype, tile = 7, credit = 0, order = 1) {
  return createLabEnemy({ id: 'e' + order, order, archetype, hp: 300,
    grid: { tile, credit }, position: { x: 0, z: 8 } }, true);
}
function battlefield(...enemies: ReturnType<typeof actor>[]) {
  return startLabEncounter({ ...labTestSetup().stage, enemies }, {}, undefined, 5);
}
function shoot(state: LabEncounter) {
  return [...resolveLabVolley(state, ['standard'])];
}

describe('거리와 기동력', () => {
  it('0칸 전진은 한 행동을 쓰고, 모은 양은 날씨·탄창 변경으로 환산하지 않는다', () => {
    const e = actor('rambeast');
    expect(enemyIntent(e)).toBe('전진 준비');
    expect(act(DEFAULT_ARENA, [e], e, true).action).toBe('move');
    expect(e).toMatchObject({ aiStep: 1, grid: { tile: 7, credit: 8000 } });
    expect(enemyIntent(e)).toBe('돌진 준비');
    e.zone = 'cold';
    act(DEFAULT_ARENA, [e], e, true, 80);
    expect(e.grid?.credit).toBe(8000);
    expect(enemyIntent(e, 80)).toBe('돌진 3칸');
    act(DEFAULT_ARENA, [e], e, true, 80);
    expect(e).toMatchObject({ aiStep: 3, grid: { tile: 4, credit: 1760 } });
  });

  it('준비·소환·포격 중에는 이전 기동력을 보존한다', () => {
    for (const type of ['pouncer', 'colossus', 'artillery', 'broodmother'] as const) {
      const e = actor(type, 8, 8200);
      if (type === 'broodmother') e.summonStage = 'nursery';
      if (type === 'colossus') e.aiStep = 1;
      act(DEFAULT_ARENA, [e], e, true);
      expect(e.grid).toEqual({ tile: 8, credit: 8200 });
      if (type === 'artillery') {
        e.aiStep = 3;
        expect(act(DEFAULT_ARENA, [e], e, true).threat?.damage).toBe(1);
        expect(e.grid?.credit).toBe(8200);
      }
    }
  });

  it('탄창과 저온을 곱하되 강습에는 저온만 곱한다', () => {
    const boss = actor('colossus');
    boss.zone = 'cold';
    expect(earnedCredit(boss, 'heavyAdvance', 80)).toBe(22500);
    expect(earnedCredit(boss, 'heavyAdvance', 115)).toBe(22500);
    expect(earnedCredit(boss, 'move', 80)).toBe(3600);
    expect(earnedCredit(boss, 'move', 115)).toBe(5175);
    const child = actor('remnant');
    child.origin = 'division';
    child.zone = 'cold';
    expect(earnedCredit(child, 'move', 115)).toBe(6728);
    child.mutations = ['frenzy', 'acceleration', 'hiveMind'];
    child.hp = 100;
    child.hiveStacks = 2;
    expect(earnedCredit(child, 'move', 115)).toBe(9994);
    const legacy = actor('remnant');
    legacy.mutations = ['lowTemperature'];
    expect(earnedCredit(legacy, 'move', 100)).toBe(10000);
  });

  it('가속·군체·광란의 합과 회복 후 재계산은 기존 잔여량·원거리 공격을 바꾸지 않는다', () => {
    const e = actor('remnant', 7, 5100);
    e.mutations = ['acceleration', 'hiveMind', 'frenzy', 'regeneration'];
    e.hiveStacks = 2;
    e.hp = 150;
    expect(earnedCredit(e, 'move', 100)).toBe(14700);
    e.hp = 75;
    expect(earnedCredit(e, 'move', 100)).toBe(14950);
    beginPlanning({ arena: DEFAULT_ARENA, enemies: [e], divisionQueue: [] });
    expect(e.hp).toBe(90);
    expect(earnedCredit(e, 'move', 100)).toBe(14892);
    expect(e.grid).toEqual({ tile: 7, credit: 5100 });
    const gun = actor('artillery');
    gun.mutations = e.mutations;
    gun.hiveStacks = 2;
    gun.aiStep = 3;
    expect(act(DEFAULT_ARENA, [gun], gun, true).threat?.damage).toBe(1);
    expect(gun.grid).toEqual({ tile: 7, credit: 0 });
  });

  it('파열낭은 매 칸의 출발점에서 비용을 다시 정하고 1칸 이상 잔여량도 보존한다', () => {
    const e = actor('burstSac', 3, 3500);
    e.hiveStacks = 10;
    expect(gridMovement(e, 'move', 100)).toEqual({ tile: 2, credit: 11000 });
    expect(gridMovement(e, 'move', 115)).toEqual({ tile: 1, credit: 1125 });
    expect(e.grid?.tile).toBe(3);
    const first = shoot(battlefield(actor('burstSac', 3, 3000))).at(-1)!.state;
    expect(first.playerHp).toBe(5);
    expect(first.enemies[0]!.grid).toEqual({ tile: 2, credit: 0 });
    expect(burstSacDanger(first.enemies[0]!)).toBe(true);
  });

  it.each([0, 1, 2, 3])('파열 거리 %i에서 각 생명의 실제 사망 때만 피해를 준다', tile => {
    const state = battlefield(actor('burstSac', tile));
    const e = state.enemies[0]!;
    e.mutations = ['undying'];
    const rupture = vi.fn(() => 1);
    for (let i = 0; i < 2; i++) {
      e.hp = 0;
      expect(settleDeaths(state, undefined, rupture).at(-1)).toMatchObject({ type: 'rupture', damage: tile < 3 ? 1 : 0 });
      expect(settleDeaths(state, undefined, rupture)).toEqual([]);
      if (!i) {
        beginPlanning(state);
        expect(e.hp).toBe(1);
        expect(playerDistance(e)).toBe(tile);
      }
    }
    expect(rupture).toHaveBeenCalledTimes(tile < 3 ? 2 : 0);
  });

  it('충각수는 4 → 1 → 0에서 접근 피해를 주고 접촉 후에도 자기 행동에 맞게 공격한다', () => {
    const e = actor('rambeast', 4, 6000);
    e.aiStep = 2;
    const next = () => act(DEFAULT_ARENA, [e], e, true);
    expect(next().threat).toBeUndefined();
    expect(e.grid?.tile).toBe(1);
    expect(next().threat?.damage).toBe(2);
    expect(e.grid).toEqual({ tile: 0, credit: 0 });
    expect(next().threat).toBeUndefined();
    expect(next().threat?.damage).toBe(4);
    expect(enemyIntent(e)).toBe('근접 공격');
    expect(next().threat?.damage).toBe(2);
    const jumper = actor('pouncer', 1, 9500);
    jumper.aiStep = 1;
    expect(movement(jumper)).toBe(1);
    expect(enemyIntent(jumper)).toBe('도약 1칸');
    expect(act(DEFAULT_ARENA, [jumper], jumper, true).threat?.damage).toBe(2);
    expect(jumper.grid).toEqual({ tile: 0, credit: 0 });
  });

  it('첫 사망 뒤 3에서 2로 움직인 파열낭은 두 번째 사망 때만 파열 피해를 준다', () => {
    const state = battlefield(actor('burstSac', 3, 3000));
    const e = state.enemies[0]!;
    e.mutations = ['undying'];
    e.hp = 0;
    const rupture = vi.fn(() => 1);
    expect(settleDeaths(state, undefined, rupture).at(-1)).toMatchObject({ damage: 0 });
    beginPlanning(state);
    expect(act(state.arena, state.enemies, e, true).threat).toBeUndefined();
    expect(e.grid?.tile).toBe(2);
    e.hp = 0;
    expect(settleDeaths(state, undefined, rupture).at(-1)).toMatchObject({ damage: 1 });
    expect(rupture).toHaveBeenCalledTimes(1);
  });

  it('선제 조준기와 예고가 동일한 잔여 기동력·탄창으로 접촉을 판정한다', () => {
    const state = battlefield(actor('remnant', 2, 8500));
    const e = state.enemies[0]!;
    e.position.z = 12;
    const result = (percent: number, magazine: 'tacticalMagazine' | 'extendedMagazine') => {
      const forecast = forecastActions(state.arena, state.enemies, percent);
      const frames = [...resolveLabVolley(state, ['standard'], { optic: 'openingSight', magazine })];
      const end = frames.at(-1)!.state;
      expect(end.enemies[0]!.grid?.tile).toBe(forecast.steps.get(e.id)![0]!.tile);
      return [forecast.threats.get(e.id)?.inTurns, e.hp - end.enemies[0]!.hp, end.playerHp];
    };
    expect(result(90, 'tacticalMagazine')).toEqual([2, 6, 5]);
    expect(result(115, 'extendedMagazine')).toEqual([1, 7, 3]);
    expect(e.grid).toEqual({ tile: 2, credit: 8500 });
  });

  it('근접 표적은 칸과 표적 순서, ID로 결정하고 2차원 좌표가 바꾸지 못한다', () => {
    const a = actor('remnant', 2, 0, 2);
    const b = actor('remnant', 2, 0, 1);
    a.position.z = 1;
    const c = { ...b, id: 'a', position: { x: 0, z: 10 } };
    const state = startLabEncounter({ ...labTestSetup().stage, enemies: [a, b, c] }, {}, undefined, 5, [], 'current', { rail: 'focusedFlashlight' });
    expect(state.enemies.filter(e => e.vulnerable).map(e => e.id)).toEqual(['a']);
    expect(enemyThreat(a)).toBeUndefined();
  });

  it('사격 후 전환한 보스 단계와 안개, 치명 사격을 복제본에서 예측한다', () => {
    const state = battlefield(actor('colossus', 1, 9000));
    const e = state.enemies[0]!;
    e.hp = 151;
    e.aiStep = 3;
    e.zone = 'fog';
    expect(enemyThreat(e)?.damage).toBe(4);
    const frames = shoot(state);
    const projected = frames.find(f => f.kind === 'turn')!.state;
    const before = structuredClone(projected);
    const predict = () => forecastActions(state.arena, projected.enemies);
    expect(predict().steps.get(e.id)).toEqual(Array(2).fill({ intent: '2단계 · 충격파 준비', tile: 1, danger: false }));
    expect(predict().threats.size).toBe(0);
    expect(projected).toEqual(before);
    expect(frames.at(-1)!.state.enemies[0]).toMatchObject({ bossPhase: 2, aiStep: 1, grid: e.grid });
    e.hp = 1;
    const killed = shoot(state);
    expect(killed.at(-1)?.kind).toBe('victory');
    expect(forecastActions(state.arena, killed.find(f => f.kind === 'turn')!.state.enemies).steps.size).toBe(0);
  });

  it('독성 피해와 부활을 순서대로 반영하고 사망한 적에게 이번 이동을 표시하지 않는다', () => {
    const state = battlefield(actor('remnant', 1));
    const e = state.enemies[0]!;
    e.mutations = ['undying'];
    e.hp = 0;
    settleDeaths(state);
    const before = structuredClone(state);
    const predict = (hp: number) => forecastActions(state.arena, state.enemies, 100, hp, true);
    expect(predict(1).threats.size).toBe(0);
    expect(predict(3).steps.size).toBe(0);
    expect(predict(3).threats.get(e.id)?.inTurns).toBe(2);
    expect(predict(3).fatal.has(e.id)).toBe(true);
    expect(predict(4).fatal.has(e.id)).toBe(false);
    expect(state).toEqual(before);
  });

  it('동일한 탄창 편집·대상 변경·반복 예측이 카드와 기동력을 소모하지 않고 실제 프레임과 일치한다', () => {
    vi.useFakeTimers();
    try {
      const run = createV20Operation('격자');
      const stage = routeOptions('격자', 2, [])[1]!.stage;
      currentEncounter(run).stage = stage;
      const setup = labTestSetup({ ownedAmmo: run.ownedAmmo, magazine: [], attachments: { magazine: 'lightweightMagazine' } });
      setup.stage = stage;
      const game = new CombatController(setup, () => {}, 5, [], 'current', encounterDeckSeed(run));
      const before = structuredClone(game.state);
      const card = game.state.deck!.hand[0]!;
      game.previewEdit(0, card.round, card.id);
      game.edit(0, card.round, card.id);
      const preview = game.preview();
      for (const e of game.state.enemies) {
        game.selectTarget(e.id);
        game.preview();
      }
      game.selectTarget(before.targetId);
      expect(game.preview()).toEqual(preview);
      expect(game.state).toEqual(before);
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      expect(game.reset()).toBe(true);
      expect(game.state).toEqual(before);
    } finally { vi.useRealTimers(); }
  });

  it('소환이 밀리면 1·3턴 기준으로 어미가 추가로 전진한 칸만 뺀다', () => {
    const mother = actor('broodmother', 10, 9000);
    mother.summonStage = 'nursery';
    const group = [mother, ...[2, 3, 4].map(order => actor('remnant', 4, 0, order))];
    const summon = () => act(DEFAULT_ARENA, group, mother, true);
    expect(summon().action).toBe('skipSummon');
    expect(mother.summonsRemaining).toBe(2);
    group[1]!.hp = 0;
    expect(summon().action).toBe('move');
    expect(summon().action).toBe('summon');
    const child = group.at(-1)!;
    expect(child.grid).toEqual({ tile: 9, credit: 5000 });
    expect(mother.summonsRemaining).toBe(1);
    group[2]!.hp = 0;
    expect(summon().action).toBe('move');
    expect(summon().action).toBe('summon');
    expect(group.at(-1)!.grid).toEqual({ tile: 10, credit: 9000 });
    expect(mother.summonsRemaining).toBe(0);
  });

  it('오래 막힌 뒤 0칸에서 태어나도 처음에는 공격하지 않고 초기점을 보존한다', () => {
    const mother = actor('broodmother', 10, 9000);
    mother.summonStage = 'nursery';
    const group = [mother, ...[2, 3, 4].map(order => actor('remnant', 4, 0, order))];
    for (let i = 0; i < 32; i++) act(DEFAULT_ARENA, group, mother, true);
    group[1]!.hp = 0;
    const result = act(DEFAULT_ARENA, group, mother, true);
    expect(result.action).toBe('summon');
    expect(result.threat).toBeUndefined();
    const child = group.at(-1)!;
    expect(child.grid).toEqual({ tile: 0, credit: 5000 });
    expect(child.aiStep).toBe(0);
    expect(act(DEFAULT_ARENA, group, child, true).threat?.damage).toBe(2);
  });

  it('대체 증원만 논리 좌표로 환산하고 파열낭의 마지막 두 칸 비용까지 반영한다', () => {
    expect(alternateGrid({ x: -6, z: 10 }, 'remnant')).toEqual({ tile: 12, credit: 3381 });
    expect(alternateGrid({ x: 0, z: 3.12345 }, 'burstSac')).toEqual({ tile: 3, credit: 3766 });
    expect(alternateGrid({ x: 0, z: 1.4 }, 'burstSac')).toEqual({ tile: 2, credit: 11000 });
    expect(alternateGrid({ x: 0, z: 1.1 }, 'burstSac')).toEqual({ tile: 1, credit: 1500 });
  });

  it('저온 전술 탄창의 첫 5회와 경사로 돌진, 안개 속 반복 포격 주기를 지킨다', () => {
    const e = actor('remnant');
    e.zone = 'cold';
    const ram = actor('rambeast', 8);
    const gun = actor('artillery');
    gun.zone = 'fog';
    const sequence = (target: typeof e, turns: number, percent = 100) =>
      Array.from({ length: turns }, () => {
        const step = movement(target, undefined, percent);
        const result = act(DEFAULT_ARENA, [target], target, true, percent);
        return { step, damage: result.threat?.damage };
      });
    expect(sequence(e, 5, 90).map(a => a.step)).toEqual([0, 1, 1, 1, 1]);
    expect(sequence(ram, 6).map(a => a.step)).toEqual([0, 0, 4, 0, 0, 4]);
    expect(sequence(gun, 15).flatMap((a, i) => a.damage ? [i + 1] : [])).toEqual([5, 10, 15]);
  });

  it('분열 대기는 사망 위치를 고정한다', () => {
    const state = battlefield(actor('remnant', 6, 8500));
    state.enemies[0]!.mutations = ['division'];
    state.enemies[0]!.hp = 0;
    settleDeaths(state);
    expect(state.enemies[1]).toMatchObject({ origin: 'division', grid: { tile: 6, credit: 0 }, awaitingPlanning: true });
  });

  it('다섯 기 이상인 수문도 증원 주기를 지키고 지정 지점이 막히면 실제 빈자리에 배치한다', () => {
    const run = createV20Operation('호위');
    run.depth = 8;
    run.schedule[3] = routeOptions(run.seed, 8, [])[0]!;
    const state = startLabEncounter(currentEncounter(run).stage, {}, undefined, 5, [], 'current', {}, encounterDeckSeed(run));
    const blocker = actor('remnant', 11, 0, 2);
    blocker.position = { x: -2.2, z: 10 };
    state.enemies.push(blocker);
    for (let i = 1; i <= 5; i++) {
      state.turns = i;
      reinforce(state, []);
      expect(state.enemies.length).toBe(i < 2 ? 2 : i < 5 ? 4 : 6);
    }
    const first = state.enemies[2]!;
    expect(first.position).not.toEqual(blocker.position);
    expect(first.grid).toEqual(alternateGrid(first.position, first.archetype));
    expect(initialGrid('bunker', 3, 1).tile).toBe(10);
    expect(initialGrid('bunker', 3, 2).tile).toBe(8);
  });
});
