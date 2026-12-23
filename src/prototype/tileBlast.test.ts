import { expect, it } from 'vitest';
import { createOperation, createV22Operation, currentEncounter, encounterDeckSeed } from '../run/campaign';
import { positionAt, routeOptions } from '../run/content';
import { floorMutations } from '../run/eleven';
import { CombatController } from './CombatController';
import { countRounds } from './ammoDeck';
import type { Round } from './ammoCatalog';
import { tileBlastIndices } from './combatGrid';
import { resolveLabVolley, startLabEncounter, type LabEncounter, type LabFrame } from './labEncounter';
import { act, beginPlanning } from './labMonsters';
import { reinforce } from './reinforcements';

function fixture(depth = 2, seed = 'v004-0', create = createOperation) {
  const run = create(seed);
  run.depth = depth;
  run.schedule[positionAt(depth, run.version) - 1] = routeOptions(run.seed, depth, [], 'grid-v1', run.version).at(-1)!;
  const { stage } = currentEncounter(run);
  const deck = encounterDeckSeed(run)!;
  return { stage, deck, mutations: floorMutations(run.seed, depth) };
}

function start(depth = 2) {
  const { stage, deck, mutations } = fixture(depth);
  return startLabEncounter(stage, {}, undefined, 5, mutations, 'current', {}, deck);
}

function shoot(state: LabEncounter, rounds: Round[], sustain = false) {
  const hand = rounds.map((round, id) => ({ round, id, ...(sustain && { mod: 'sustain' as const }) }));
  const input = { ...state, deck: { ...state.deck!, hand }, remainingAmmo: countRounds(hand) };
  const before = structuredClone(input);
  const frames = [...resolveLabVolley(input, rounds, {}, 'current', {
    copyIds: hand.map(c => c.id), dischargeIndex: state.weaponCharge ? 0 : undefined,
  })];
  expect(input).toEqual(before);
  return frames.filter(f => f.kind === 'shot');
}

type ShotFrame = Extract<LabFrame, { kind: 'shot' }>;
const stacks = (frame: LabFrame) => frame.state.enemies.map(e => e.explosionStack);
const recipients = ({ shot, state }: ShotFrame) => ({
  blast: shot.explosion?.hits.map(({ lane }) => state.enemies[lane]!.id),
  grants: shot.stackGrants.map(({ lane }) => state.enemies[lane]!.id),
});
const ids = (...numbers: number[]) => numbers.map(n => 'encounter-2-2-e' + n);

it.each([
  [1, ids(1, 2, 3)], [2, ids(1, 2, 3, 4)], [3, ids(1, 2, 3, 4)], [4, ids(2, 3, 4)],
] as const)('소각로 %i번 표적의 표시·기폭·확산 대상이 일치한다', (n, expected) => {
  const s = start();
  expect(s.enemies.map(e => e.grid!.tile)).toEqual([6, 7, 7, 8]);
  s.targetId = ids(n)[0]!;
  expect(tileBlastIndices(s.enemies, n - 1).map(i => s.enemies[i]!.id)).toEqual(expected);
  const first = shoot(s, ['dispersal'])[0]!;
  expect(first.shot).toMatchObject({ baseDamage: 5, heatAfter: 5, explosion: null });
  if (n === 1) expect(stacks(first)).toEqual([3, 5, 5, 0]);
  s.enemies[n - 1]!.explosionStack = 6;
  const frame = shoot(s, ['dispersal'])[0]!;
  expect(recipients(frame)).toEqual({ blast: expected, grants: expected });
  expect(frame.shot.stackGrants.map(g => g.amount)).toEqual(expected.map(id => id === s.targetId ? 3 : 5));
  expect(frame.shot.explosion!.hits.every(h => h.hit.damage === 6)).toBe(true);
});

it('같은 칸의 기동력과 순서, 0칸 경계, 두 칸 간격, 사망·부활 대기와 고립을 구별한다', () => {
  const enemies = [5, 6, 7, 7, 8, 9, 7, 6, 0, 1, 13].map((tile, id) => ({
    id, grid: { tile, credit: id * 500 }, hp: id === 6 ? 0 : 40, revivalPending: id === 7,
  }));
  const range = (origin: number) => tileBlastIndices(enemies, origin).map(i => enemies[i]!.id);
  expect(range(2)).toEqual([1, 2, 3, 4]);
  expect(range(8)).toEqual([8, 9]);
  expect(range(10)).toEqual([10]);
  expect(range(7)).toEqual([]);
  enemies.reverse();
  expect(range(8)).toEqual([4, 3, 2, 1]);
});

it('폭발치가 모두 0인 소각로에서 고폭탄 뒤 표준탄 세 발은 각각 네 기에 6·5·4 피해를 준다', () => {
  const s = start();
  s.targetId = s.enemies[1]!.id;
  expect(s.enemies.map(e => e.explosionStack)).toEqual([0, 0, 0, 0]);
  const frames = shoot(s, ['highExplosive', 'standard', 'standard', 'standard']);
  expect(frames[0]!.shot.explosion).toBeNull();
  expect(stacks(frames[0]!)).toEqual([0, 6, 0, 0]);
  for (const [index, frame] of frames.slice(1).entries()) {
    expect(recipients(frame).blast).toEqual(ids(1, 2, 3, 4));
    expect(frame.shot.explosion!.hits.map(h => h.hit.damage)).toEqual(Array(4).fill(6 - index));
  }
  expect(stacks(frames[3]!)).toEqual([0, 3, 0, 0]);
});

it('수문 증원에는 수 제한이 없고 기폭 후에도 다른 적의 폭발치와 상처가 남는다', () => {
  const s = start(8);
  for (const turns of [2, 5, 8]) {
    s.turns = turns;
    reinforce(s, []);
  }
  s.enemies.forEach((e, i) => {
    e.grid!.tile = i === 6 ? 12 : 10 + i % 2;
    e.explosionStack = i ? 9 : 0;
    e.wound = 4;
  });
  const frames = shoot(s, ['highExplosive', 'standard', 'standard', 'standard']);
  expect(frames.map(f => f.shot.explosion?.power)).toEqual([undefined, 6, 5, 4]);
  for (const [index, f] of frames.slice(1).entries()) {
    expect(f.shot.explosion!.hits.map(h => [h.lane, h.hit.damage, h.hit.woundDamage])).toEqual(
      Array.from({ length: 6 }, (_, i) => [i, 6 - index, 0]));
  }
  expect(stacks(frames[3]!)).toEqual([3, 9, 9, 9, 9, 9, 9]);
  expect(frames[3]!.state.enemies[1]!.wound).toBe(4);
});

it.each([0, 10])('직격 또는 충격 %i로 중심이 죽어도 기폭하고 다음 탄은 새 표적에서 판정한다', charge => {
  const s = start();
  s.weaponCharge = charge;
  Object.assign(s.enemies[0]!, { hp: charge ? 12 : 1, explosionStack: 6 });
  s.enemies[2]!.hp = 5;
  const [a, b] = shoot(s, ['dispersal', 'standard']);
  expect(a!.shot.shockDamage).toBe(charge);
  expect(recipients(a!)).toEqual({ blast: ids(2, 3), grants: ids(2) });
  expect(stacks(a!)).toEqual([0, 5, 0, 0]);
  expect(b!.targetId).toBe(ids(2)[0]);
  expect(recipients(b!).blast).toEqual(ids(2, 4));
  expect(b!.state.playerHp).toBe(5);
});

it('증폭과 복제의 부여 순서, 기폭 개조의 소모 예외와 개별 보정을 지킨다', () => {
  const s = start();
  const [amplified, copy] = shoot(s, ['amplify_round', 'dispersal', 'copy']);
  expect(stacks(amplified!)).toEqual([6, 10, 10, 0]);
  expect(copy!.shot.explosion?.power).toBe(6);
  expect(copy!.shot.stackGrants.map(g => g.amount)).toEqual([3, 5, 5]);
  s.enemies[0]!.explosionStack = 6;
  Object.assign(s.enemies[1]!, { shield: 3, vulnerable: { percent: 25, remaining: 2 } });
  const f = shoot(s, ['standard'], true)[0]!;
  expect(stacks(f)).toEqual([6, 0, 0, 0]);
  expect(f.shot.explosion?.hits[1]?.hit).toMatchObject({ damage: 8, absorbed: 3, removed: 5 });
});

it('이전 턴에 쌓은 폭발치는 이동을 마친 현재 대형에서 기폭한다', () => {
  const s = start();
  const hand = [{ round: 'highExplosive' as const, id: 13 }];
  s.deck!.hand = hand;
  s.remainingAmmo = countRounds(hand);
  const next = [...resolveLabVolley(s, ['highExplosive'], {}, 'current', { copyIds: [13] })].at(-1)!.state;
  expect(next.enemies[0]!.explosionStack).toBe(6);
  expect(next.enemies.map(e => e.grid!.tile)).toEqual([5, 7, 7, 7]);
  expect(recipients(shoot(next, ['standard'])[0]!).blast).toEqual(ids(1));
  next.enemies[3]!.grid!.tile = 6;
  expect(recipients(shoot(next, ['standard'])[0]!).blast).toEqual(ids(1, 4));
});

it('빈 탄창과 편집·장전 미리보기는 사격 전 상태와 손패를 바꾸지 않는다', () => {
  const { stage, deck } = fixture();
  deck.copies = [{ id: 0, round: 'dispersal' }];
  const game = new CombatController({ version: 1, stage, build: { version: 1, weapon: 'p220',
    id: 'run', name: '검증', purpose: '', ownedAmmo: { dispersal: 1 }, magazine: [], attachments: {} } },
    () => {}, 5, [], 'current', deck);
  const before = structuredClone(game.state);
  expect(game.preview()).toEqual([]);
  const edit = game.previewEdit(0, 'dispersal', 0)!;
  expect(game.edit(0, 'dispersal', 0)).toBe(true);
  expect(game.preview()).toEqual(edit.frames);
  expect(stacks(game.preview()[0]!)).toEqual([3, 5, 5, 0]);
  expect(game.state).toEqual(before);
});

it('분열 직후 생성된 개체는 다음 발부터 포함하고 부활 대기 중에는 제외한다', () => {
  const state = start();
  state.enemies.pop();
  Object.assign(state.enemies[0]!, { hp: 1, explosionStack: 6, mutations: ['division', 'undying'] });
  const [first, second] = shoot(state, ['dispersal', 'dispersal']);
  const child = first!.state.enemies.find(e => e.origin === 'division')!;
  expect(child.explosionStack).toBe(0);
  expect(recipients(first!)).toEqual({ blast: ids(2, 3), grants: ids(2, 3) });
  expect(first!.state.enemies[0]!.revivalPending).toBe(true);
  const after = [...ids(2, 3), child.id];
  expect(recipients(second!)).toEqual({ blast: after, grants: after });
  beginPlanning(second!.state);
  expect(tileBlastIndices(second!.state.enemies, 1)).toEqual([0, 1, 2, 3]);
});

it('산란장의 첫 소환체도 현재 칸에서 판정하고 개별 취약을 적용한다', () => {
  const { stage, deck } = fixture(2, 'v004-1', createV22Operation);
  const s = startLabEncounter(stage, {}, undefined, 5, [], 'current', {}, deck);
  act(s.arena, s.enemies, s.enemies[1]!, true);
  const child = s.enemies[2]!;
  expect(child.origin).toBe('summon');
  child.vulnerable = { percent: 25, remaining: 2 };
  const [grant, blast] = shoot(s, ['amplify_round', 'dispersal', 'standard']);
  expect(stacks(grant!)).toEqual([6, 10, 10]);
  expect(blast!.shot.explosion?.hits.map(h => h.hit.damage)).toEqual([6, 6, 8]);
});
