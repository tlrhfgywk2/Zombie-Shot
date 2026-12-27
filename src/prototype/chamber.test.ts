import { describe, expect, it } from 'vitest';
import { createOperation, currentEncounter, encounterDeckSeed } from '../run/campaign';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { CombatController } from './CombatController';
import { countRounds, assertOwnership, applyCorrosion, dealHand, exchangeCard, settleHand, type Cartridge } from './ammoDeck';
import type { Round } from './ammoCatalog';
import { firingPlan } from './firingPlan';
import { resolveLabVolley, type LabEncounter } from './labEncounter';
import { labTestSetup } from './labTestSetup';
import { tacticalForecast } from './TacticalForecast';
import type { Mod } from './tactics';

function game(hand: Round[] = [], mods: Record<number, Mod> = {}, attachments: LoadoutSnapshot = {}) {
  const run = createOperation('약실-회귀', 'LOCAL', '원정', 'deck', { overcharge: true });
  run.perks = ['chamber', 'reload', 'quick'];
  const copies: Cartridge[] = Array.from({ length: 24 }, (_, id) => ({ id, round: hand[id] ?? 'standard', mod: mods[id] }));
  const { standard, ...ownedAmmo } = countRounds(copies);
  Object.assign(run, { copies, standardCount: standard, ownedAmmo });
  const setup = labTestSetup({ magazine: [], attachments, ownedAmmo });
  setup.stage = currentEncounter(run).stage;
  const controller = new CombatController(setup, () => {}, 5, [], 'current', encounterDeckSeed(run));
  const s = controller.state;
  const deck = s.deck!;
  deck.hand = copies.slice(0, Math.max(6, hand.length));
  deck.draw = copies.slice(deck.hand.length);
  s.remainingAmmo = countRounds(deck.hand);
  s.weaponHeat = 0;
  s.enemies = [s.enemies[0]!];
  Object.assign(s.enemies[0]!, { hp: 3000, maxHp: 3000, shield: 0, grid: { tile: 12, credit: 0 } });
  return controller;
}

function fire(s: LabEncounter, ids: number[], reserveId?: number, loadout: LoadoutSnapshot = {}) {
  const rounds = ids.map(id => s.deck!.hand.find(c => c.id === id)!.round);
  const frames = [...resolveLabVolley(s, rounds, loadout, 'current', { copyIds: ids, reserveId })];
  for (const f of frames) assertOwnership(f.state.deck!);
  const end = frames.at(-1)!.state;
  return { end, fired: frames.filter(f => f.entry), shots: frames.filter(f => f.kind === 'shot').map(f => f.shot) };
}
const first = (s: LabEncounter, n: number) => s.deck!.hand.slice(0, n).map(c => c.id);

describe('정규 탄창과 약실', () => {
  it('01 특성 없는 입력에서는 이월을 제공하지 않는다', () => {
    const g = game();
    g.state.perks = ['reserve'];
    g.edit(0, 'standard', 0);
    g.edit(3, 'standard', 1);
    expect(g.hasChamber).toBe(false);
    expect(g.carryCell).toBeUndefined();
    expect(g.toggleCarry(3)).toBe(false);
    expect(g.firingCells).toEqual([0, 3]);
  });
  it('02 한 발 이월·가짜 약실·손 외부 실탄·중복 ID를 거부한다', () => {
    const g = game();
    g.edit(0, 'standard', 0);
    expect(g.toggleCarry(0)).toBe(false);
    const base = { copyIds: [0] };
    for (const input of [{ ...base, reserveId: 0 }, { ...base, chamberId: 2 }, { copyIds: [20] },
      { ...base, cells: [4] }, { ...base, pass: true }]) {
      expect(firingPlan(g.state, 4, ['standard'], input)).toBeUndefined();
    }
    expect(firingPlan(g.state, 4, ['standard', 'standard'], { copyIds: [0, 0] })).toBeUndefined();
    expect(g.firingCells).toEqual([0]);
  });
  it('03 빈칸은 건너뛰고 마지막 실탄이 이동해도 같은 ID면 이월한다', () => {
    const g = game();
    g.edit(0, 'standard', 0);
    g.edit(2, 'standard', 2);
    expect(g.carryCell).toBe(2);
    expect(g.toggleCarry(3)).toBe(false);
    g.toggleCarry(2);
    g.moveReserved(2, 3);
    expect(g.heldCell).toBe(3);
    expect(g.draft(0).reserveId).toBe(2);
    expect(g.exchange(2)).toBe(false);
    g.swap(0, 3);
    expect(g.heldCell).toBeUndefined();
  });
  it('04 같은 이름 교체와 뒤쪽 추가는 예약을 다른 탄에 넘기지 않는다', () => {
    const g = game();
    g.edit(0, 'standard', 0);
    g.edit(1, 'standard', 1);
    g.toggleCarry(1);
    g.edit(1, 'standard', 2);
    expect(g.heldCell).toBeUndefined();
    expect(g.notice).toContain('이월 해제');
    g.toggleCarry(1);
    g.edit(2, 'standard', 3);
    expect(g.heldCell).toBeUndefined();
  });
  it.each([[4, 3, 6], [3, 2, 8]])('05·06 정규 %i칸 → 실제 %i발과 새 %i발', (n, used, fresh) => {
    const s = game().state;
    const { end, fired } = fire(s, first(s, n), n - 1);
    expect(fired).toHaveLength(used);
    expect(end.deck!.chamber?.id).toBe(n - 1);
    expect(end.deck!.hand).toHaveLength(fresh);
    expect(end.stats.cartridges).toBe(used);
  });
  it('07 연속 만탄 3+5와 4+4는 둘 다 여덟 발이며 재이월하면 4발이다', () => {
    const s = game().state;
    const carried = fire(s, first(s, 4), 3).end;
    const plain = fire(s, first(s, 4)).end;
    const ids = first(carried, 4);
    const next = fire(carried, ids);
    expect(next.fired.map(f => f.entry!.cell)).toEqual([null, 0, 1, 2, 3]);
    expect(next.fired.map(f => f.entry!.ordinal)).toEqual([1, 2, 3, 4, 5]);
    expect(next.end.stats.cartridges).toBe(8);
    expect(fire(plain, first(plain, 4)).end.stats.cartridges).toBe(8);
    const again = fire(carried, ids, ids[3]);
    expect(again.fired).toHaveLength(4);
    expect(again.end.deck!.chamber?.id).toBe(ids[3]);
  });
  it('08 약실 단독은 +0, 정규 한 발과 교대하면 +2, 비우기와 교환은 약실을 유지한다', () => {
    const g = game();
    const s = fire(g.state, [0,1], 1).end;
    g.resumeBoss(s);
    g.clearMagazine();
    expect(g.exchange(1)).toBe(false);
    expect(g.canFire).toBe(true);
    const id = first(s, 1)[0]!;
    expect(fire(s, []).end.deck!.hand).toHaveLength(6);
    const swap = fire(s, [id], id);
    expect(swap.fired.map(f => f.entry!.copy.id)).toEqual([1]);
    expect(swap.end.deck!.hand).toHaveLength(8);
    expect(swap.end.deck!.chamber?.id).toBe(id);
  });
  it('초동 확장 6칸 이월 후 4칸으로 축소돼도 약실 한 발을 별도로 발사한다', () => {
    const kit = { magazine: 'openingExtendedMagazine' } as const;
    const g = game([], {}, kit);
    const s = fire(g.state, [0,1,2,3,4,5], 5, kit).end;
    g.resumeBoss(s);
    expect(g.slots).toHaveLength(4);
    expect(g.chamber?.id).toBe(5);
    expect(fire(s, first(s, 4), undefined, kit).fired).toHaveLength(5);
  });
});

describe('실탄 소유권과 보존', () => {
  it.each([true, false])('09 체력 24 첫 처치와 보존 중복 제거 · 표준탄 포함 %s', full => {
    const s = game(['preserve_round', 'reinforced', 'standard', 'vulnerability', 'stop', 'highExplosive']).state;
    s.perks = [...s.perks!, 'reserve', 'confirm'];
    const enemy = s.enemies[0]!;
    s.enemies.push({ ...structuredClone(enemy), order: 2, id: 'second' });
    enemy.hp = 24;
    const { end, shots } = fire(s, full ? [0,1,2,3] : [0,1,3], 3);
    expect(shots[0]!.damage).toBe(26);
    expect(end.stats.kills).toBe(1);
    expect(end.deck!.retained).toBe(2);
    expect(end.deck!.hand.filter(c => c.id === 1)).toHaveLength(1);
    expect(end.deck!.hand).toHaveLength(full ? 8 : 10);
    expect(end.deck!.chamber).toMatchObject({ id: 3, round: 'vulnerability' });
  });
  it('10 이월한 강화탄에는 보존과 +10을 넘기지 않고 이전 약실 첫 처치는 맨 앞에 반환한다', () => {
    const g = game(['preserve_round', 'reinforced']);
    g.edit(0, 'preserve_round', 0);
    g.edit(1, 'reinforced', 1);
    g.toggleCarry(1);
    expect(tacticalForecast(g, g.preview()).warnings).toContain('이번 보존 대상 없음');
    const s = fire(g.state, [0,1], 1).end;
    expect(s.deck!.retained).toBe(0);
    s.perks = ['chamber', 'confirm', 'reserve'];
    s.enemies.push({ ...structuredClone(s.enemies[0]!), order: 2, id: 'second' });
    s.enemies[0]!.hp = 10;
    const { end, shots } = fire(s, []);
    expect(shots[0]!.damage).toBe(16);
    expect(end.deck!.hand[0]!.id).toBe(1);
    expect(end.deck!.chamber).toBeUndefined();
  });
  it('11 이월한 보존탄 → 저지탄은 +10만 받고 소진하며 첫 처치를 재지급하지 않는다', () => {
    const s = fire(game(['standard', 'preserve_round']).state, [0,1], 1).end;
    s.perks = ['chamber', 'confirm'];
    const hand = s.deck!.hand;
    hand[0] = { ...hand[0]!, round: 'stop' };
    hand[1] = { ...hand[1]!, round: 'reinforced' };
    s.remainingAmmo = countRounds(hand);
    s.weaponHeat = 0;
    const e = s.enemies[0]!;
    s.enemies.push({ ...structuredClone(e), hp: 10, id: 'second', order: 2 }, { ...structuredClone(e), id: 'third', order: 3 });
    e.hp = 10;
    const { end, shots } = fire(s, first(s, 2));
    expect(shots[0]!.damage).toBe(14);
    expect(shots[1]!.preserved).toBe(false);
    expect(end.stats.kills).toBe(2);
    expect(end.deck!.retained).toBe(0);
    expect(end.deck!.exhausted).toEqual([hand[0]]);
  });
  it('12 이월과 보존 개조를 예비 약실 추첨에서 제외하고 손 순서를 지킨다', () => {
    const s = game([], { 2:'retain', 3:'retain', 4:'retain' }).state;
    s.perks = ['chamber', 'reserve'];
    const next = fire(s, [0, 1, 2], 2).end.deck!;
    expect(next.hand.slice(0, next.retained).map(c => c.id)).toEqual([3,4,5]);
    expect(next.chamber?.id).toBe(2);
  });
  it.each(['preheat', 'light'] as const)('13 %s 이월과 격발은 드로우가 아니다', mod => {
    const s = game(['preserve_round', 'reinforced'], { 1:mod }).state;
    const next = fire(s, [0,1], 1).end;
    expect(next.weaponHeat).toBe(0);
    expect(next.deck!.hand).toHaveLength(8);
    const after = fire(next, []);
    expect(after.shots[0]!.heatBefore).toBe(0);
    expect(after.end.deck!.hand).toHaveLength(6);
  });
  it('14 방출 예약과 이월 충돌·다른 ID 보존·복제 원본 변경을 검사한다', () => {
    const g = game(['reinforced', 'copy', 'shock_round']);
    g.state.weaponCharge = 12;
    g.edit(0, 'reinforced', 0);
    g.edit(2, 'copy', 1);
    expect(g.toggleDischarge(2)).toBe(true);
    g.toggleCarry(2);
    expect(g.notice).toContain('방출 해제');
    expect(g.draft(0).dischargeId).toBeUndefined();
    g.toggleCarry(2);
    expect(g.draft(0).dischargeId).toBeUndefined();
    g.toggleDischarge(0);
    g.toggleCarry(2);
    expect(g.draft(0).dischargeId).toBe(0);
    g.toggleCarry(2);
    g.toggleDischarge(0);
    g.toggleDischarge(2);
    g.edit(0, 'shock_round', 2);
    expect(g.draft(0).dischargeId).toBeUndefined();
    expect(g.canDischarge(2)).toBe(false);
  });
  it('33 부식한 실탄은 교환·보존·이월 후에 발사해야 소진하고 마지막 순환 공격탄은 남긴다', () => {
    const deck = game([], { 0:'rapid', 1:'retain' }).state.deck!;
    const second = structuredClone(deck);
    const selected = applyCorrosion(deck);
    expect(applyCorrosion(second)).toEqual(selected);
    expect(new Set(selected).size).toBe(2);
    const [a,b] = selected as [number,number];
    exchangeCard(deck, a);
    expect(deck.discard[0]!.id).toBe(a);
    settleHand(deck, new Set(), new Set([b]), false, 0);
    expect(deck.hand.some(c => c.id === b)).toBe(true);
    dealHand(deck);
    const used = deck.hand.find(c => c.id !== b)!;
    settleHand(deck, new Set([used.id]), new Set(), false, 1, b);
    expect(deck.chamber?.id).toBe(b);
    expect(deck.corroded).toContain(b);
    dealHand(deck);
    settleHand(deck, new Set([b]), new Set([b]), false, 2);
    expect(deck.exhausted!.map(c => c.id)).toContain(b);
    const scarce = game(['standard','stop','copy','vulnerability','lead_round','stop']).state.deck!;
    scarce.discard.push(...scarce.draw.splice(0).map(c => ({ ...c, round:'stop' as const })));
    expect(applyCorrosion(scarce)).not.toContain(0);
    assertOwnership(scarce);
  });
});
