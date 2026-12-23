import { afterEach, describe, expect, it, vi } from 'vitest';
import { CombatController } from '../prototype/CombatController';
import { labTestSetup } from '../prototype/labTestSetup';
import { resolveLabVolley, startLabEncounter } from '../prototype/labEncounter';
import { act } from '../prototype/labMonsters';
import { createV19Operation, createRun, currentEncounter, firstAid, enterEncounter, finishFight, acknowledgeResults, advanceRun,
  removeOwnedAmmo, rerollShop, setEquipment, type RunState } from './campaign';
import { combatCredits } from './economy';
import { generateFloor, type RunEncounter } from './content';
import { entryCredits, offersScreen, summaryScreen, settlementScreen } from './RunScreens';
import { readPlayableRun, readRun } from './save';
import { serializeRun } from './saveLog';
import oldShop from './fixtures/v17-residual.json';
import oldDanger from './fixtures/v19-danger.json';
import { capacityWitness } from './fixtures/capacityWitness';

describe('고유 부여량과 기폭·감쇠', () => {
  afterEach(() => vi.useRealTimers());
  it.each([['wounding_round', 4, 6], ['serrated_round', 6, 8], ['explosive', 4, 4],
    ['highExplosive', 6, 8], ['dispersal', 3, 4]] as const)('%s 사격 직후와 턴 종료를 구분한다', (round, amount, old) => {
    vi.useFakeTimers();
    for (const multiplier of [1, 2]) {
      const setup = labTestSetup({ magazine: [], ownedAmmo: { [round]: 1, ...(multiplier === 2 && { amplify_round: 1 }) } });
      const enemy = setup.stage.enemies[0]!;
      enemy.initialExplosion = 5;
      setup.stage.enemies.push({ ...enemy, id: 'far', order: 2, position: { x: 5, z: 11 } });
      const game = new CombatController(setup, () => {}, 5, [], multiplier === 2 ? 'v23' : 'current');
      const start = game.state;
      if (multiplier === 2) game.edit(0, 'amplify_round');
      game.edit(multiplier - 1, round);
      const preview = game.preview();
      expect(game.fire()).toBe(true);
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
      const frame = preview.find(f => f.kind === 'shot')!;
      const previous = [...resolveLabVolley(start, game.lastMagazine!, {}, game.era, { legacyGrants: 'recovery' })].find(f => f.kind === 'shot')!;
      expect(frame.shot.explosion?.power).toBe(5);
      expect(frame.shot.hits).toEqual(previous.shot.hits);
      expect(frame.shot.heatAfter).toBe(previous.shot.heatAfter);
      const grant = amount * multiplier;
      if (round.endsWith('_round')) {
        expect(frame.shot.woundApplied).toBe(grant);
        expect(previous.shot.woundApplied).toBe(old * multiplier);
        expect(game.state.enemies[0]!.wound).toBe(grant - 2);
      } else {
        expect(frame.shot.stackGrants).toEqual([{ lane: 0, amount: grant },
          ...(round === 'dispersal' ? [{ lane: 1, amount: 5 * multiplier }] : [])]);
        expect(previous.shot.stackGrants[0]!.amount).toBe(old * multiplier);
        expect(frame.state.enemies[0]!.explosionStack).toBe(5 - 1 + grant);
      }
    }
  });
});

function contacts({ stage }: RunEncounter, index: number) {
  const enemy = startLabEncounter(stage, {}, undefined, 5).enemies[index]!;
  const turns: number[] = [];
  for (let turn = 1; turn <= 9; turn++) {
    if (act(stage.arena, [enemy], enemy, true).threat) turns.push(turn);
  }
  return turns;
}

it('1층 참호 두 슬롯과 1-2 승강장만 변경하며 원본, 재생성, 다음 층과 밸브 제어실은 유지한다', () => {
  const seen = new Set<string>();
  for (let i = 0; i < 40; i++) {
    const seed = '한정-' + i;
    const old = generateFloor(seed, 1, 1, Infinity);
    const current = generateFloor(seed, 1);
    for (const [slot, e] of old.entries()) {
      if (e.stage.id === 'bunker') {
        seen.add('참호' + (slot + 1));
        expect(contacts(e, 2)[0]).toBe(6);
        expect(contacts(current[slot]!, 2)[0]).toBe(8);
        expect(e.stage.enemies[2]!.position).toEqual({ x: .8, z: 7.6 });
        e.stage.enemies[2]!.position.z = 9.6;
      } else if (e.stage.id === 'platform' && slot === 1) {
        seen.add('승강장');
        expect(contacts(e, 0)).toEqual([2, 4, 6, 8]);
        expect(contacts(current[1]!, 0)).toEqual([3, 6, 9]);
        expect(e.stage.enemies[0]!.hp).toBe(115);
        e.stage.enemies[0]!.overrides!.preparation = 2;
      } else if (e.stage.id === 'valve-cluster') seen.add('밸브');
    }
    expect(current).toEqual(old);
    expect(generateFloor(seed, 1)).toEqual(current);
    expect(generateFloor(seed, 2)).toEqual(generateFloor(seed, 2, 1, Infinity));
  }
  expect(seen).toEqual(new Set(['참호4', '참호6', '승강장', '밸브']));
});

const restore = (value: unknown) => readRun({ getItem: () => JSON.stringify(value) }, true, 'deck');
const treat = (r: RunState) => firstAid(r, currentEncounter(r).id, r.revision);
function victory(depth: number, hp: number) {
  const run = createRun('위험');
  Object.assign(run, { hp, depth, schedule: generateFloor(run.seed, Math.ceil(depth / 8)), catalysts: 5 });
  const e = currentEncounter(run);
  e.stage.enemies = [{ ...e.stage.enemies[0]!, archetype: 'remnant', hp: 1 }];
  const active = enterEncounter(run, e.id, 0, 0);
  return finishFight(active, e.id, [{ targetId: e.stage.enemies[0]!.id, magazine: ['standard'] }], 1);
}

it.each([1, 4, 6, 8, 12, 14, 16])('%i번째 조우에서 확정한 변이만 가산하고 승리 시 한 번 회복한다', depth => {
  for (const hp of [3, 4, 5]) {
    const result = victory(depth, hp);
    const e = currentEncounter(result);
    const danger = e.kind === 'danger';
    const base = danger ? 3 : e.kind === 'normal' ? 2 : 4;
    const healed = Math.min(5, hp + (danger ? 1 : e.kind === 'boss' ? 2 : 0));
    expect(result).toMatchObject({ credits: base, hp: healed, phase: 'results' });
    for (const n of [0, 1, 2]) {
      const encounter = { ...e, appliedMutationIds: Array(n).fill('shield') };
      const total = base + n + (danger ? n : 0);
      expect(combatCredits(encounter, true)).toMatchObject({ totalCredits: total, mutationBonus: n });
      expect(entryCredits(result, n)).toContain(total + '장');
      expect(combatCredits(encounter, false).totalCredits).toBe(0);
    }
    const next = acknowledgeResults(result, result.revision);
    expect(acknowledgeResults(next, next.revision)).toBe(next);
    const shop = next.phase === 'reward' ? advanceRun(next, next.revision) : next;
    expect(shop).toMatchObject({ hp: healed, credits: base, phase: 'shop' });
    if (danger) {
      expect(summaryScreen(result)).toContain('체력 +' + (healed - hp) + ' → ' + healed);
      expect(settlementScreen(next)).toContain('위험 변이 추가');
    }
    expect(treat(shop)).toMatchObject({ hp: Math.min(5, healed + 1), credits: base - Number(healed < 5) });
  }
});

it('패치 직전 v19 덱의 위험 승리·피해를 소급하지 않고 미결 보상과 방문 결제를 검증한다', () => {
  const result = restore(oldDanger)!;
  expect(result).toMatchObject({ hp: 1, credits: 5, phase: 'results', recoverySince: oldDanger.revision });
  expect(result.log).toEqual(oldDanger.log);
  expect(result.log.at(-1)).toMatchObject({ settlement: { totalCredits: 4 }, result: { details: { damage: { explosion: 208 } } } });
  for (const recoverySince of [0, -1, 0.5, oldDanger.revision + 1]) expect(restore({ ...result, recoverySince })).toBeNull();
  const reward = acknowledgeResults(result, result.revision);
  const shop = advanceRun(reward, reward.revision);
  for (const r of [result, reward, shop]) expect(restore(r)).toEqual(r);
  const paid = treat(shop);
  expect(paid).toMatchObject({ hp: 2, credits: 4, offers: shop.offers, purchased: [], firstAidVisit: 'encounter-4' });
  expect(restore(paid)).toEqual(paid);
  expect(firstAid(paid, 'encounter-4', shop.revision)).toBe(paid);
  expect(restore({ ...paid, firstAidVisit: null })).toBeNull();
  const tampered = structuredClone(paid);
  Object.assign(tampered.log.at(-1)!, { cost: 0 });
  expect(restore(tampered)).toBeNull();
  const free = rerollShop(paid, paid.revision);
  const rerolled = rerollShop(free, free.revision);
  expect(free.credits).toBe(4);
  expect(rerolled.credits).toBe(2);
  expect(restore(rerolled)).toEqual(rerolled);
  for (const r of [reward, paid, free, rerolled, { ...shop, pending: { offerId: 'x' } }, { ...shop, hp: 0 }, { ...shop, hp: 5 }]) expect(treat(r)).toBe(r);
  for (const tab of ['buy', 'sell', 'duplicate', 'upgrade'] as const) expect(offersScreen(rerolled, tab)).toContain('사용 완료');
  const broke = { ...shop, credits: 0 };
  expect(treat(broke)).toBe(broke);
  const sold = removeOwnedAmmo(broke, broke.revision, 'sell', 'reinforced', 1);
  expect(firstAid(sold, 'encounter-3', sold.revision)).toBe(sold);
  expect(sold).toBe(broke);
  expect(treat(sold)).toBe(broke);
  const nextVisit = { ...paid, depth: 12, schedule: generateFloor(paid.seed, 2) };
  expect(treat(nextVisit)).toMatchObject({ hp: 3, credits: 3, firstAidVisit: 'encounter-12' });
});

it('구 전투와 새 거래가 섞인 압축 원장은 복원하고 경계 이후 결제 위조는 거부한다', () => {
  const { result } = capacityWitness();
  let run = acknowledgeResults(result, result.revision);
  const [slot, item] = Object.entries(run.attachments)[0]!;
  for (let i = 0; i < 256; i++) run = setEquipment(run, run.revision, slot as keyof typeof run.attachments, i % 2 ? item : null);
  const bytes = serializeRun(run);
  expect(bytes).toContain('blocksV1');
  expect(readRun({ getItem: () => bytes }, true)).toEqual(run);
  expect(readRun({ getItem: () => serializeRun({ ...run, firstAidVisit: 'encounter-8' }) }, true)).toBeNull();
});

it('진입 시 잠근 두 변이에 대해서만 위험 보급을 더하고 사망 시에는 지급하지 않는다', () => {
  for (const depth of [1, 4, 6, 8, 12]) {
    const run = createRun('확정 변이');
    Object.assign(run, { depth, catalysts: 8, hp: 1, schedule: generateFloor(run.seed, Math.ceil(depth / 8)) });
    const encounter = currentEncounter(run);
    const enemy = { ...encounter.stage.enemies[0]!, archetype: 'remnant' as const, hp: 1, position: { x: 0, z: .5 } };
    encounter.stage.enemies = [enemy];
    const active = enterEncounter(run, encounter.id, 2, 0);
    const locked = currentEncounter(active).appliedMutationIds!;
    expect(locked).toHaveLength(2);
    const volley = { targetId: enemy.id, magazine: ['reinforced'] as 'reinforced'[] };
    const won = finishFight(active, encounter.id, locked.includes('undying') ? [volley, volley] : [volley], 1);
    const total = encounter.kind === 'danger' ? 7 : encounter.kind === 'boss' ? 6 : 4;
    expect(won).toMatchObject({ phase: 'results', credits: total });
    expect(won.log.at(-1)).toMatchObject({ settlement: { totalCredits: total, mutationBonus: 2 } });
    enemy.hp = 100;
    const lost = finishFight(active, encounter.id, [volley], 1);
    expect(lost).toMatchObject({ phase: 'death', hp: 0, credits: 0 });
    expect(lost.log.at(-1)).toMatchObject({ settlement: { totalCredits: 0, mutationBonus: 0 } });
  }
});

it('구 v19 진행 전투의 확정 변이를 지키며 다음 1-2와 참호를 한 번씩만 조정한다', () => {
  for (let i = 0; i < 50; i++) {
    const run = createV19Operation('재개-' + i);
    const before = generateFloor(run.seed, 1, 1, Infinity);
    if (before[1]!.stage.id !== 'platform' || !before.some(e => e.stage.id === 'bunker')) continue;
    const entered = enterEncounter(run, currentEncounter(run).id, 0, 0);
    const historical = { ...entered, schedule: before };
    historical.schedule[0]!.appliedMutationIds = [];
    delete historical.arsenalSince;
    delete historical.retentionSince;
    delete historical.standardCount;
    delete historical.startingStandards;
    delete historical.recoverySince;
    delete historical.firstAidVisit;
    const restored = restore(historical)!;
    expect(restored).toEqual({ ...entered, recoverySince: 1, arsenalSince: 1, retentionSince: 1, standardCount: 8, startingStandards: 8 });
    expect(restore(restored)).toEqual(restored);
    return;
  }
  throw Error('승강장과 참호가 있는 시드 누락');
});

it('이전 무한 작전의 진열·전투 판본은 보존하고 재개한 상점에도 응급처치를 연다', () => {
  const reader = { getItem: () => JSON.stringify(oldShop.shop) };
  const resumed = readPlayableRun(reader, true, 'legacy')!;
  expect(resumed.version).toBe(17);
  expect(resumed.log).toEqual(oldShop.shop.log);
  expect(offersScreen(resumed)).toContain('응급처치');
  expect(readRun({ getItem: () => JSON.stringify(resumed) }, true)).toEqual(resumed);
});
