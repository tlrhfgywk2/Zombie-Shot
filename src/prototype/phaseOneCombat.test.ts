import { describe, expect, it } from 'vitest';
import { ATTACHMENT_ORDER, canUpgrade, resolvedAttachment, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { createOperation, currentEncounter, encounterDeckSeed, runEra } from '../run/campaign';
import { dFixture } from '../run/debug/dFixture';
import { assertOwnership, countRounds, type Cartridge } from './ammoDeck';
import type { Round } from './ammoCatalog';
import { resolveLabVolley, resolveThrow, startLabEncounter, type LabEncounter } from './labEncounter';
import { createLabEnemy } from './labMonsters';
import { magazineResolution } from './rules';
import type { Mod } from './tactics';

type Card = Round | [Round, Mod];
const four: Round[] = ['standard', 'standard', 'standard', 'standard'];
// 독립 조건 측정용이다. 덱과 장전은 원정 D를 거치고, 교전 시작 직후 손과 적의 상태를 고정한다.
function field(cards: Card[], standards = 10, enemies = 1) {
  const run = createOperation('부착물 판정');
  const copies: Cartridge[] = cards.map((c, id) => typeof c === 'string' ? { round: c, id } : { round: c[0], mod: c[1], id });
  while (countRounds(copies).standard! < standards) copies.push({ round: 'standard', id: copies.length });
  while (copies.length < 20) copies.push({ round: 'reinforced', id: copies.length });
  const { standard, ...stock } = countRounds(copies);
  run.copies = copies;
  run.ownedAmmo = stock;
  run.standardCount = standard;
  run.perks = ['chamber'];
  const state = startLabEncounter(currentEncounter(run).stage, stock, undefined, 5, [], runEra(run), {}, encounterDeckSeed(run));
  const deck = state.deck!;
  deck.hand = copies.slice(0, 6);
  deck.draw = copies.slice(6);
  state.remainingAmmo = countRounds(deck.hand);
  state.enemies = Array.from({ length: enemies }, (_, i) => createLabEnemy({
    id: '대상' + i, order: i, archetype: 'remnant', hp: 3000, grid: { tile: 8 + i, credit: 0 }, position: { x: 0, z: 8 + i },
  }, true, [], 'initial', 'v28'));
  state.targetId = state.enemies[0]!.id;
  state.weaponHeat = 0;
  delete state.zone;
  return state;
}
function chamber(state: LabEncounter) {
  const deck = state.deck!;
  deck.chamber = deck.hand.shift()!;
  state.remainingAmmo = countRounds(deck.hand);
}
type Input = { reserveId?: number; dischargeId?: number; cells?: number[]; forecast?: boolean };
function fire(state: LabEncounter, loadout: LoadoutSnapshot, ids: number[], input: Input = {}) {
  const rounds = ids.map(id => state.deck!.hand.find(c => c.id === id)!.round);
  const frames = [...resolveLabVolley(state, rounds, loadout, 'v28', { ...input, copyIds: ids })];
  expect(frames.length).toBeGreaterThan(0);
  for (const f of frames) assertOwnership(f.state.deck!);
  const attacks = frames.filter(f => f.kind === 'shot');
  const shots = attacks.map(f => f.shot);
  return { frames, shots, bases: shots.map(s => s.directBases.map(h => h.adjusted)), attacks,
    turn: frames.find(f => f.kind === 'turn')!.state, end: frames.at(-1)!.state };
}
function volley(cards: Card[], loadout: LoadoutSnapshot, count = 10) {
  return fire(field(cards, count), loadout, cards.map((_,i) => i));
}

describe('판본 28 · 계획과 실제 직격', () => {
  it.each([0, 1, 2, 9])('중량 총열 +%i · 공격 수를 고정하고 가산 전에 한 번만 곱한다', level => {
    const kit = { barrel: 'heavyBarrel', grip: 'tacticalGrip', levels: { heavyBarrel: level } } as const;
    const one = volley(['lead_round', 'preserve_round', 'finisher'], kit);
    expect(one.bases[0]![0]).toBeCloseTo(73 + 3.4 * level);
    if (!level) expect(one.shots[0]!.damage).toBe(73);
    const two = volley(['vulnerability', 'reinforced'], kit);
    expect(two.bases[1]![0]).toBeCloseTo(20 + .8 * level);
    expect(two.shots[1]!.percent).toBe(25);
    expect(volley(['reinforced', 'copy'], kit).bases[1]).toEqual([16]);
    expect(volley(['copy', 'reinforced'], kit).bases[1]![0]).toBeCloseTo(20 + .8 * level);
    expect(volley(['vulnerability', 'reinforced', 'copy'], kit).bases).toEqual([[], [16], [16]]);
    const state = field(['standard', 'reinforced', 'standard']);
    chamber(state);
    state.enemies[0]!.hp = 1;
    expect(fire(state, kit, [1,2]).bases).toEqual([[6]]);
  });

  it('연장 총열은 유효 복제의 원본·속사 추가타 각각의 인쇄값만 본다', () => {
    const kit = { barrel: 'extendedBarrel' } as const;
    expect(volley(['lead_round', 'standard', 'finisher'], kit).bases).toEqual([[12], [24]]);
    expect(volley([['reinforced','rapid'], ['copy','rapid']], kit).bases).toEqual([[21,2], [21,2]]);
    const inherited = volley(['reinforced', 'follow_up', 'finisher'], kit);
    expect(inherited.bases[1]![0]).toBe(8 + inherited.shots[0]!.hits[0]!.modifiedDamage / 2);
    expect(inherited.bases[2]).toEqual([18]);
    expect(volley([['copy','rapid'], 'pain'], kit).bases).toEqual([[], [15]]);
  });

  it('정밀 총열은 실제 속사 보정타도 다단으로 보고 원본 없는 복제에는 발동하지 않는다', () => {
    expect(volley([['copy','rapid'], ['standard','rapid'], ['copy','rapid'], 'pulse_shock_round'],
      { barrel: 'matchBarrel' }).bases).toEqual([[], [8,4], [8,4], [5,5]]);
  });

  it('제식 총열과 연사 그립은 보유 표준탄과 연속 실탄만 센다', () => {
    const kit = { barrel: 'standardBarrel', grip: 'texturedGrip' } as const;
    expect(volley(four, kit).bases.flat()).toEqual([9,11,13,15]);
    expect(volley(four, kit, 9).bases.flat().reduce((a,b) => a+b)).toBe(48);
    expect(volley(four, kit, 8).bases.flat().reduce((a,b) => a+b)).toBe(44);
    expect(volley(['standard','copy','copy','standard'], kit).bases.flat()).toEqual([9,6,8,9]);
    expect(volley(['standard','standard','preserve_round','standard'], kit).bases.flat()).toEqual([9,11,9]);
    const state = field(four);
    chamber(state);
    expect(fire(state, kit, [1,2,3], { cells:[0,2,3], reserveId:3 }).bases.flat()).toEqual([9,11,13]);
  });

  it.each([0, 1, 2, 6])('레드닷 +%i · 처치한 주 표적의 격발 직전 30%%를 판정하고 보존 외 1발만 뽑는다', level => {
    const kit = { optic: 'microRedDot', levels: { microRedDot: level } } as const;
    const state = field(['reinforced'], 10, 2);
    state.perks = ['confirm'];
    const first = state.enemies[0]!;
    first.maxHp = 50;
    first.hp = 15;
    let result = fire(state, kit, [0]);
    expect(result.bases).toEqual([[18 + level]]);
    expect(result.turn.redDotDraws).toBe(1);
    expect(result.end.deck!.retained).toBe(1);
    expect(result.end.deck!.hand).toHaveLength(8);
    expect(result.end.redDotDraws).toBeUndefined();
    expect(fire(result.end, kit, [0]).end.deck!.hand).toHaveLength(6);
    first.hp = 16;
    result = fire(state, kit, [0]);
    expect(result.bases).toEqual([[16]]);
    expect(result.turn.redDotDraws).toBeUndefined();
    expect(result.end.deck!.hand).toHaveLength(7);
  });

  it('레드닷은 직접 타격 없는 기폭 처치도 원래 주 표적이면 다음 손에 한 번씩 지급한다', () => {
    const state = field(['vulnerability','reinforced'], 10, 3);
    Object.assign(state.enemies[0]!, { maxHp: 50, hp: 15, explosionStack:15 });
    Object.assign(state.enemies[1]!, { maxHp: 50, hp: 15 });
    state.enemies[1]!.grid!.tile = 11;
    const result = fire(state, { optic:'microRedDot' }, [0,1]);
    expect(result.bases).toEqual([[],[18]]);
    expect(result.attacks.map(a => a.state.redDotDraws)).toEqual([1,2]);
    expect(result.end.deck!.hand).toHaveLength(8);
    expect(result.end.redDotDraws).toBeUndefined();
  });

  it('다단 중 30% 통과·주변 사망은 드로우 없이 끝나고 교전 종료 시 예약은 사라진다', () => {
    const kit = { optic: 'microRedDot' } as const;
    const state = field(['split_round','reinforced'], 10, 2);
    Object.assign(state.enemies[0]!, { maxHp: 50, hp: 16, explosionStack: 8 });
    expect(fire(state, kit, [0]).bases).toEqual([[3,3,3]]);
    expect(fire(state, kit, [0]).turn.redDotDraws).toBeUndefined();
    Object.assign(state.enemies[0]!, { hp: 15, explosionStack: 1 });
    state.enemies[1]!.hp = 1;
    const result = fire(state, kit, [0]);
    expect(result.bases).toEqual([[5,3,3]]);
    expect(result.turn.redDotDraws).toBeUndefined();
    const cleared = fire(state, kit, [1]);
    expect(cleared.end.phase).toBe('victory');
    expect(cleared.end.redDotDraws).toBeUndefined();
  });

  it('집광은 이월 전 정규 칸만 세며 이전 약실보다 먼저 지정 표적에게만 적용한다', () => {
    const kit = { rail: 'focusedFlashlight' } as const;
    const state = field(four, 10, 2);
    state.targetId = state.enemies[1]!.id;
    state.perks = ['reload', 'chamber'];
    const full = fire(state, kit, [0,1,2,3], { reserveId:3 });
    expect(full.shots.map(s => s.percent)).toEqual([0,0,0]);
    expect(full.end.deck!.hand).toHaveLength(6);
    const partial = fire(state, kit, [0,1,2], { reserveId:2 });
    expect(partial.shots.map(s => s.percent)).toEqual([25,25]);
    expect(partial.end.deck!.hand).toHaveLength(8);
    expect(partial.attacks[0]!.state.enemies.map(e => e.vulnerable?.percent)).toEqual([undefined,25]);
    chamber(state);
    expect(fire(state, kit, []).shots[0]!.percent).toBe(0);
    state.enemies[1]!.hp = 1;
    expect(fire(state, kit, [1]).shots.map(s => s.percent)).toEqual([25,0]);
    expect(state.enemies.every(e => !e.vulnerable)).toBe(true);
  });

  it('5mW 누적은 남은 기간에 합산되고 만료 뒤 25%부터 다시 시작한다', () => {
    const cards: Round[] = ['vulnerability','vulnerability','copy'];
    const kit = { rail: 'highPowerLaserSight' } as const;
    const result = volley(cards, kit);
    expect(result.shots.map(s => s.appliedVulnerability)).toEqual([25,40,55]);
    expect(result.shots.map(s => s.vulnerabilityTurns)).toEqual([2,4,6]);
    expect(volley(cards, { rail: 'laserSight' }).shots.map(s => s.appliedVulnerability)).toEqual([35,35,35]);
    expect(volley(['vulnerability','vulnerability','pain'], kit).shots[2]!.percent).toBe(80);
    let state = result.end;
    for (let i = 0; i < 5; i++) {
      const card = state.deck!.hand.find(c => c.round === 'standard' || c.round === 'reinforced')!;
      state = fire(state, kit, [card.id]).end;
    }
    expect(state.enemies[0]!.vulnerable).toBeNull();
    state.deck!.hand[0] = { id: state.deck!.hand[0]!.id, round: 'vulnerability' };
    expect(fire(state, kit, [state.deck!.hand[0]!.id]).shots[0]!.appliedVulnerability).toBe(25);
  });
});

describe('판본 28 · 상처, 기폭, 충격, 이동', () => {
  it('기본 상처 6에서 단발과 속사 분열탄 순서별 기존 소모를 지킨다', () => {
    const state = field(['standard',['split_round','rapid']]);
    state.enemies[0]!.wound = 6;
    expect(fire(state, {}, [0,1]).turn.stats.damage.wound).toBe(30);
    expect(fire(state, {}, [1,0]).turn.stats.damage.wound).toBe(29);
  });

  it.each([40, 41])('방열탄은 열 %i에서 20만 소비하고 연장 총열 조건은 인쇄값 8로 본다', heat => {
    const state = field(['vent_round']);
    state.weaponHeat = heat;
    const result = fire(state, { barrel:'extendedBarrel' }, [0]);
    expect(result.bases).toEqual([[28]]);
    expect(result.shots[0]).toMatchObject({ spentHeat:20, heatBefore:heat-20, heatAfter:heat-20, activations:[] });
  });

  it('다단 상처 비용 한 번만 파쇄한다. 전환·감쇠·기폭 사망은 제외한다', () => {
    const state = field([['split_round','rapid'],'transmute_round','standard']);
    const origin = state.enemies[0]!;
    const kit = { barrel: 'fractureBarrel' } as const;
    origin.wound = 6;
    let first = fire(state, kit, [0]).attacks[0]!;
    expect(first.shot.hits.reduce((n, h) => n + h.woundDamage, 0)).toBe(24);
    expect(first.shot.explosion).toBeNull();
    expect(first.state.enemies[0]).toMatchObject({ wound:5, explosionStack:2 });
    expect(first.state.stats.activations.fractureBarrel).toBe(1);
    expect(fire(state, kit, [1]).shots[0]!.stackGrants).toEqual([{ lane:0, amount:12 }]);
    expect(fire(state, kit, [2]).end.enemies[0]!.explosionStack).toBe(0);
    origin.explosionStack = 6;
    first = fire(state, { ...kit, muzzle:'compressionDetonator' }, [0]).attacks[0]!;
    expect(first.shot.explosion?.hits[0]!.hit.damage).toBe(12);
    expect(first.state.enemies[0]!.explosionStack).toBe(2);
    origin.hp = 40;
    first = fire(state, kit, [0]).attacks[0]!;
    expect(first.shot.woundCosts).toEqual([0]);
    expect(first.shot.stackGrants).toEqual([]);
  });

  it('압축은 끝 발 기폭의 생존 중심에만 적용하며 기폭 개조와 새 부여량을 보존한다', () => {
    const state = field(['standard', ['standard','sustain'], 'highExplosive', 'preserve_round'], 10, 2);
    const enemy = state.enemies[0]!;
    enemy.explosionStack = 6;
    const kit = { muzzle:'compressionDetonator' } as const;
    function amounts(...ids:number[]) {
      const first = fire(state, kit, ids).attacks[0]!;
      return [...first.shot.explosion!.hits.map(({hit}) => hit.damage), first.state.enemies[0]!.explosionStack];
    }
    expect(amounts(0)).toEqual([12,6,0]);
    expect(amounts(1)).toEqual([6,6,6]);
    expect(amounts(2)).toEqual([12,6,6]);
    expect(amounts(0,3)).toEqual([6,6,5]);
    enemy.hp = 1;
    expect(amounts(0)).toEqual([6,0]);
  });

  it('막발만 네 번 쏠 때 압축의 이득과 폭발치 보존의 누적 피해를 구분한다', () => {
    function cumulative(kit: LoadoutSnapshot) {
      let state = field(four);
      state.enemies[0]!.explosionStack = 6;
      const damage = [];
      for (let turn = 0; turn < 4; turn++) {
        const card = state.deck!.hand[0]!;
        state = fire(state, kit, [card.id]).end;
        damage.push(state.stats.damage.explosion);
      }
      return damage;
    }
    expect(cumulative({})).toEqual([6,11,15,18]);
    expect(cumulative({ muzzle:'compressionDetonator' })).toEqual([12,12,12,12]);
  });

  it.each([
    [undefined, [6,9,12,15]], ['rapidCharger',[12,12,12,12]], ['capacitorCoil',[0,6,12,18]],
  ] as const)('속사 맥동 충격과 자연 증가·복제 · %s', (muzzle, expected) => {
    const kit = { muzzle };
    const state = field([['pulse_shock_round','rapid'], 'copy', 'standard']);
    const result = fire(state, kit, [0]);
    const weapon = result.attacks[0]!.state;
    const ticks = [weapon.weaponCharge];
    const magazine = magazineResolution([], kit, 0, 'v28');
    for (let i = 0; i < 3; i++) {
      magazine.beginNextTurn(weapon);
      ticks.push(weapon.weaponCharge);
    }
    expect(ticks).toEqual(expected);
    expect(result.end.weaponCharge).toBe(expected[1]);
    expect(fire(state, kit, [0,1]).end.weaponCharge).toBe(2 * expected[1]);
    expect([...resolveLabVolley(state, ['pulse_shock_round','standard'], kit, 'v28',
      { copyIds: [0,2], dischargeId:2 })]).toEqual([]);
    state.weaponCharge = '9007199254740993';
    state.weaponChargeRate = 10;
    const spent = fire(state, kit, [0,2], { dischargeId:2 }).shots[1]!;
    expect(spent.chargeSpent).toBe(String(9007199254740993n + BigInt(expected[0])));
    expect(spent.chargeAfter).toBe(0);
    expect(spent.chargeRateAfter).toBe(10 + expected[1] - expected[0]);
  });

  it('막발 축전탄이 즉시 22이고 축전 코일은 11회 증가 뒤 22다', () => {
    const cards: Round[] = ['reserve_shock_round'];
    const fast = volley(cards, { muzzle:'rapidCharger' });
    expect(fast.shots[0]).toMatchObject({ chargeAfter:22, chargeRateAfter:0 });
    const kit = { muzzle:'capacitorCoil' } as const;
    const slow = volley(cards, kit).attacks[0]!.state;
    const magazine = magazineResolution([], kit, 0, 'v28');
    for (let i = 0; i < 11; i++) magazine.beginNextTurn(slow);
    expect(slow.weaponCharge).toBe(22);
  });

  it('유인은 뒤 한 기만 당기고 원래 주 표적에 5를 심는다. 후속 기폭은 각각 5다', () => {
    const state = field(['lure','standard','copy'], 10, 2);
    state.enemies[1]!.grid!.tile = 11;
    const kit = { rail:'targetDesignator' } as const;
    const result = fire(state, kit, [0,1]);
    expect(result.attacks[0]!.state.enemies.map(e => [e.grid!.tile, e.explosionStack])).toEqual([[8,5],[9,0]]);
    expect(result.shots[1]!.explosion!.hits.map(h => h.hit.damage)).toEqual([5,5]);
    const copied = fire(state, kit, [0,2]);
    expect(copied.shots[1]!.stackGrants).toEqual([{ lane:0, amount:5 }]);
    expect(copied.attacks[1]!.state.enemies[0]!.explosionStack).toBe(9);
    state.enemies[0]!.hp = 1;
    expect(fire(state, kit, [0]).shots[0]!.stackGrants).toEqual([]);
  });

  it.each([0,1,2,5])('저배율·표적 지시기 +%i · 실제 밀기, 면역, 경계, 다른 개체를 구별한다', level => {
    const state = field(['stop','standard','lure','copy']);
    const kit = { rail:'targetDesignator', optic:'pistolScope', levels: { pistolScope:level, targetDesignator:level } } as const;
    const enemy = state.enemies[0]!;
    enemy.grid!.tile = 4;
    let result = fire(state, kit, [0,1]);
    expect(result.bases.flat()).toEqual([4,11 + 2*level]);
    expect(result.shots[0]!.stackGrants[0]!.amount).toBe(5 + level);
    expect(result.end.enemies[0]!.pushedThisTurn).toBeUndefined();
    enemy.grid!.tile = 16;
    expect(fire(state, kit, [0,1]).bases.flat()).toEqual([6 + level, 8 + level]);
    enemy.grid!.tile = 6;
    enemy.archetype = 'colossus';
    result = fire(state, kit, [0,1]);
    expect(result.bases.flat()).toEqual([6 + level, 8 + level]);
    expect(result.shots[0]!.stackGrants[0]!.amount).toBe(3 + level);
    expect(fire(state,kit,[2]).shots[0]!.stackGrants[0]!.amount).toBe(3 + level);
    enemy.archetype = 'remnant';
    enemy.grid!.tile = 4;
    state.throwables = [{id:'밀기',kind:'pressure'},null];
    const pushed = resolveThrow(state, { itemId:'밀기', center:4 }, kit);
    expect(pushed.enemies[0]!.explosionStack).toBe(0);
    expect(fire(pushed, kit, [1]).bases.flat()).toEqual([11 + 2*level]);
    const other = { ...structuredClone(state.enemies[0]!), id:'다른 적', grid:{ tile:6, credit:0 } };
    pushed.enemies.push(other);
    pushed.enemies[0]!.hp = 1;
    expect(fire(pushed, kit, [1,3]).bases.flat()).toEqual([11 + 2*level, 8 + level]);
  });

  it('폭압과 파편만으로 승리해도 지시기 발동과 추가 지급은 없다', () => {
    const state = field([],10,2);
    for (const enemy of state.enemies) enemy.hp = 18;
    state.throwables = [{id:'밀기',kind:'pressure'},{id:'파편',kind:'frag'}];
    const kit = { rail:'targetDesignator' } as const;
    const pushed = resolveThrow(state, { itemId:'밀기', center:8 }, kit);
    expect(pushed.enemies.map(e => e.grid!.tile)).toEqual([10,11]);
    const final = resolveThrow(pushed, { itemId:'파편', center:10 }, kit);
    expect(final.stats.damage.explosion).toBe(36);
    expect(final.stats.activations).toEqual({});
    expect(final.phase).toBe('victory');
    expect(final.throwables).toEqual([null,null]);
  });
});

describe('판본 28 · 교전별 실탄 원장', () => {
  it('소각을 재셔플 이후까지 추적하고 다음 교전에 초기화한다', () => {
    const kit = { barrel:'standardBarrel', grip:'burnGrip' } as const;
    const initial = field(four);
    const result = fire(initial, kit, [0,1,2,3]);
    expect(result.bases.flat()).toEqual([9,9,9,15]);
    expect(result.end.deck!.incinerated).toEqual([3]);
    expect(result.end.deck!.exhausted).toEqual([{id:3,round:'standard'}]);
    let state = result.end;
    for (let n = 0; n < 4; n++) {
      const restored: LabEncounter = JSON.parse(JSON.stringify(state));
      const id = restored.deck!.hand[0]!.id;
      const next = fire(restored, kit, [id]);
      expect(next.end).toEqual(fire(state, kit, [id]).end);
      expect(next.end.deck!.standardCount).toBe(10);
      expect(next.end.deck!.hand.some(c => c.id === 3)).toBe(false);
      state = next.end;
    }
    expect(state.deck!.shuffleIndex).toBeGreaterThan(0);
    const again = field(four);
    expect(again.deck!.hand).toContainEqual({id:3,round:'standard'});
    expect(again.deck!.exhausted).toEqual([]);
    expect(again.deck!.incinerated).toBeUndefined();
  });

  it('끝 표준탄과 다른 ID를 이월하는 동안 미리보기·실행·재생은 같은 소진 ID를 사용한다', () => {
    const kit = { grip:'burnGrip' } as const;
    const state = field(four);
    const preview = fire(state, kit, [0,1,2], { reserveId:2, forecast:true });
    const actual = fire(state, kit, [0,1,2], { reserveId:2 });
    expect(actual.turn).toEqual(preview.turn);
    expect(actual.end.deck!.chamber?.id).toBe(2);
    expect(actual.end.deck!.incinerated).toEqual([1]);
    expect(actual.end.deck!.exhausted!.map(c => c.id)).toEqual([1]);
    expect(actual.end.deck!.discard.map(c => c.id)).toContain(0);
    const alone = fire(actual.end, kit, []);
    expect(alone.bases.flat()).toEqual([12]);
    expect(alone.end.deck!.incinerated).toEqual([1,2]);
    expect(state.deck!.incinerated).toBeUndefined();
  });

  it('복제는 이동만 이어받는다. 이미 소진될 실탄은 한 번만 처리한다', () => {
    const kit = { grip:'burnGrip', rail:'targetDesignator' } as const;
    const state = field(['stop','copy',['standard','rapid']]);
    state.deck!.corroded = [2];
    const result = fire(state, kit, [0,1,2]);
    expect(result.bases).toEqual([[10],[4],[12,2]]);
    expect(result.shots[1]!.movement).toMatchObject({from:10, to:12});
    expect(result.end.deck!.exhausted!.map(c => c.id)).toEqual([0,2]);
    expect(result.end.stats.activations.burnGrip).toBe(2);
    expect(result.attacks.map(a => a.entry!.exhausts)).toEqual([true,undefined,true]);
  });

  it('과열·조기 처치로 미발사된 끝 표준탄과 예약탄에는 효과가 없다', () => {
    const kit = { grip:'burnGrip', rail:'focusedFlashlight', muzzle:'compressionDetonator' } as const;
    const state = field(['reinforced','standard','standard']);
    state.zone = 'hot';
    state.weaponHeat = 99;
    state.enemies[0]!.explosionStack = 6;
    const hot = fire(state, kit, [0,1,2], { reserveId:2 });
    expect(hot.shots).toHaveLength(1);
    expect(hot.shots[0]!.explosion!.hits[0]!.hit.damage).toBe(8);
    expect(hot.turn.deck!.incinerated).toBeUndefined();
    expect(hot.turn.stats.activations).toEqual({focusedFlashlight:1});
    state.weaponHeat = 0;
    state.enemies[0]!.hp = 1;
    const killed = fire(state, kit, [0,1,2], { reserveId:2 });
    expect(killed.turn.deck!.exhausted).toEqual([]);
    expect(killed.end.phase).toBe('victory');
    expect(killed.end.stats.activations).toEqual({focusedFlashlight:1});
  });

  it('회송은 이전 약실의 실제 지원탄을 보존하고 동명 미사용 실탄과 새 약실을 구별한다', () => {
    const kit = { grip:'returnGrip' } as const;
    const state = field(['lead_round','lead_round','reinforced','standard']);
    chamber(state);
    const result = fire(state, kit, [2,3], { reserveId:3 });
    expect(result.bases).toEqual([[22]]);
    expect(result.frames[0]!.entry).toMatchObject({ returned:true, cell:null, copy:{id:0} });
    expect(result.end.deck!.chamber?.id).toBe(3);
    expect(result.end.deck!.hand.slice(0,result.end.deck!.retained).map(c => c.id)).toEqual([0]);
    expect(result.end.deck!.discard.map(c => c.id)).toContain(1);
    expect(result.end.stats.activations.returnGrip).toBe(1);
  });

  it('약실 강화탄을 손으로 돌려준 뒤 다시 쏘면 고유 효과와 실탄 ID만 유지한다', () => {
    const state = field(['reinforced','reinforced']);
    const kit = { grip:'returnGrip' } as const;
    chamber(state);
    const first = fire(state, kit, []);
    expect(first.end.deck!.hand[0]!.id).toBe(0);
    expect(first.end.enemies[0]!.wound).toBe(0);
    const second = fire(first.end, kit, [0]);
    expect(second.end.enemies[0]!.wound).toBe(0);
    expect(second.bases).toEqual([[16]]);
    expect(second.end.deck!.retained).toBe(0);
  });

  it.each(['stop','reinforced'] as const)('회송·확인 사살 중복보다 소진 우선 · %s', round => {
    const state = field([round,round], 10, 2);
    chamber(state);
    state.perks = ['chamber','confirm'];
    state.enemies[0]!.hp = 1;
    const { end } = fire(state, {grip:'returnGrip'}, []);
    const returned = round === 'reinforced';
    expect(end.deck!.retained).toBe(Number(returned));
    expect(end.deck!.hand).toHaveLength(6 + Number(returned));
    expect(end.deck!.hand.filter(c => c.id === 0)).toHaveLength(Number(returned));
    expect(end.deck!.exhausted!.map(c => c.id)).toEqual(returned ? [] : [0]);
    expect(end.stats.activations.returnGrip ?? 0).toBe(Number(returned));
  });

  it.each([1,3,4,7,11,18,19,20,21])('탐색 프레임과 일반 판정은 같은 결과이며 입력을 보존한다 · %i전', depth => {
    const run = dFixture(depth, '원정 일치-' + depth);
    const kit = { rail:'focusedFlashlight', grip:'burnGrip', optic:'pistolScope' } as const;
    const state = startLabEncounter(currentEncounter(run).stage, run.ownedAmmo, undefined, 5, [], runEra(run), kit, encounterDeckSeed(run));
    const saved = structuredClone(state);
    const hand = state.deck!.hand.slice(0, 3);
    const input = { copyIds: hand.map(c => c.id) };
    const result = (transient: boolean) => Array.from(resolveLabVolley(state, hand.map(c => c.round), kit,
      'v28', input, transient), f => JSON.stringify(f));
    const actual = result(false);
    expect(actual.length).toBeGreaterThan(0);
    expect(result(true)).toEqual(actual);
    expect(state).toEqual(saved);
  });
});

it('판본 28 · 모든 강화 경로의 +0·1·2·11과 고정형을 검증한다', () => {
  const scalable = {
    lightweightBarrel:[6,3], extendedBarrel:[5,2], matchBarrel:[2,1], heavyBarrel:[100,10], fractureBarrel:[2,1],
    compensator:[-5,-3], muzzleBrake:[5,2], linearCompensator:[18,6],
    reflexSight:[4,3], openingSight:[1,1], microRedDot:[2,1], pistolScope:[2,1],
    laserSight:[10,5], tacticalFlashlight:[25,8], highPowerLaserSight:[15,5], highIntensityFlashlight:[25,6],
    focusedFlashlight:[25,4], targetDesignator:[3,1], texturedGrip:[2,1], lastRoundGrip:[4,3],
    tacticalGrip:[5,3], customGrip:[4,1], burnGrip:[6,2],
  } as const;
  const fixed = ['tacticalMagazine','extendedMagazine','lightweightMagazine','openingExtendedMagazine','standardBarrel',
    'compressionDetonator','rapidCharger','capacitorCoil','returnGrip'];
  expect(ATTACHMENT_ORDER.filter(id => !canUpgrade(id,'v28'))).toEqual(fixed);
  expect(ATTACHMENT_ORDER.filter(id => canUpgrade(id,'v28')).sort()).toEqual(Object.keys(scalable).sort());
  for (const id of ATTACHMENT_ORDER) {
    const spec = scalable[id as keyof typeof scalable];
    for (const L of [0,1,2,11]) {
      const item = resolvedAttachment(id, { [id]:L }, 'v28')!;
      if (spec) expect(item.modifiers[0]!.value).toBe(spec[0] + spec[1] * L);
      else expect(item).toBe(resolvedAttachment(id, {}, 'v28'));
    }
  }
});
