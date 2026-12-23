import { describe, expect, it } from 'vitest';
import { type Round } from '../prototype/ammoCatalog';
import { playFourStep, playFourFight } from '../simulation/FourEncounterPolicy';
import {
  type RunState,
  acknowledgeResults,
  advanceRun,
  choosePerk,
  chooseRoute,
  createV20Operation,
  currentEncounter,
  enterEncounter,
  expandCapacity,
  finishFight,
  firstAid,
  mutationLimit,
  removeOwnedAmmo,
  rerollShop,
  resolveModification,
  selectCopy,
  selectMod,
  setEquipment,
  takeOffer,
  upgradeAttachment,
  upgradePreview,
} from './campaign';
import { ammoOptions, ammoRemovalPreview, offerPreview, shopOffers } from './economy';
import { ammoReward } from './ammoRewards';
import { usableSupport } from './ammoGeneration';
import { canModify, MODS, perkIds, type Mod } from '../prototype/tactics';
import { routeOptions, floorAt, positionAt } from './content';
import { bestPosition, readRun, readRunHistory, storageKeys, writeRun } from './save';
import { boss, danger, introductions, singles } from './encounters';
import { routeScreen } from './FloorScreens';
import { kit, offersScreen } from './RunScreens';
import { stockSize } from './inventory';
import { validStage } from '../prototype/labStorage';

function reload(run: RunState) {
  return readRun({ getItem: () => JSON.stringify(run) }, true, 'deck');
}
const pathCases = [
  [1, 1, 1, 9, 1, 0],
  [2, 1, 2, 9, 2, 0],
  [1, 2, 0, 7, 0, 1],
  [2, 2, 7, 7, 1, 1],
] as const;
describe('판본 20 실전 경로별 원장 재생', () => {
  it('기존 저장을 이어갈 때 확정된 전투 뒤부터 취약을 누적하고 재저장해도 기준을 유지한다', () => {
    const start = createV20Operation('v004-0');
    expect(start.vulnerabilityStackingSince).toBe(0);
    const entered = enterEncounter(start, currentEncounter(start).id, 0, start.revision);
    const previous = playFourStep(entered, [1, 1]);
    expect(previous.log.at(-1)?.type).toBe('fight');
    delete previous.vulnerabilityStackingSince;
    const resumed = reload(previous)!;
    expect(resumed).toEqual({ ...previous, vulnerabilityStackingSince: previous.revision });
    const next = playFourStep(resumed, [1, 1]);
    expect(reload(next)).toEqual(next);
    expect(reload({ ...next, vulnerabilityStackingSince: next.revision + 1 })).toBeNull();
  });
  it.each(pathCases)('%i번 · %i번 선택', (a, b, seed, tickets, rewards, manuals) => {
    let run = createV20Operation('v004-' + seed);
    expect(run).toMatchObject({ version: 20, depth: 1, hp: 5, credits: 0, standardCount: 10, perks: [], manual: false });
    expect(run).not.toHaveProperty('capacity');
    expect(run).not.toHaveProperty('catalysts');
    const shops = new Set<number>();
    const income: number[] = [];
    let rewardCount = 0,
      perkCount = 0;
    while (run.depth <= 4) {
      expect(run.phase).not.toBe('death');
      expect(reload(run)).toEqual(run);
      expect(run.copies!.length).toBe(stockSize(run.ownedAmmo) + run.standardCount!);
      expect(new Set(run.copies!.map((c) => c.id)).size).toBe(run.copies!.length);
      if (run.phase === 'route') {
        expect(chooseRoute(run, 'garbage', run.revision)).toBe(run);
        expect(enterEncounter(run, run.routes![0]!.id, 0, run.revision)).toBe(run);
        expect(run.schedule).toHaveLength(run.depth - 1);
        expect(run.routes?.map((e) => e.kind)).toEqual(run.depth === 2 ? ['normal', 'danger'] : ['danger', 'anomaly']);
        expect(run.perkOffers).toBeUndefined();
      }
      if (run.phase === 'entry') {
        expect(mutationLimit(run)).toBe(0);
        expect(enterEncounter(run, currentEncounter(run).id, 1, run.revision)).toBe(run);
        expect(run.schedule).toHaveLength(run.depth);
      }
      if (run.phase === 'shop') {
        shops.add(run.depth);
        expect(run.perkOffers).toBeUndefined();
        expect(offersScreen(run) + kit(run)).not.toMatch(/촉진제|탄약 복제|소지 한도|data-open-discard/);
        expect(advanceRun(run, run.revision - 1)).toBe(run);
      }
      if (run.phase === 'perk') {
        expect(run.depth).toBe(4);
        expect(run.manual).toBe(true);
        perkCount++;
      }
      const next = playFourStep(run, [a, b]);
      expect(next).not.toBe(run);
      const action = next.log.at(-1)!;
      if (action.type === 'fight') {
        income.push(action.settlement.totalCredits);
        expect(action.settlement.mutationBonus).toBe(0);
        if (action.kind === 'danger') {
          rewardCount++;
          expect(new Set(action.reward).size).toBe(3);
          expect(action.result.healing).toBe(Math.min(1, 5 - action.result.combatHp!));
        } else {
          expect(action.reward).toBeUndefined();
          if (action.kind !== 'boss') expect(action.result.hp).toBe(action.result.combatHp);
        }
        if (action.kind === 'boss') expect(next.hp).toBe(5);
        expect(finishFight(next, action.encounterId, action.volleys, next.revision)).toBe(next);
      }
      run = next;
    }
    expect([...shops]).toEqual([1, 2, 3]);
    expect(income).toEqual([2, 2, b === 2 ? 0 : 2, 3]);
    expect(income.reduce((x, y) => x + y, 0)).toBe(tickets);
    expect([rewardCount, perkCount]).toEqual([rewards, manuals]);
    expect(run).toMatchObject({ phase: 'entry', hp: 5, depth: 5, encounters: 4, manual: false });
    expect(run.copies!.filter((c) => c.mod)).toHaveLength(1);
    expect(run.perks).toHaveLength(manuals);
    expect(reload(run)).toEqual(run);
    expect(run.log.filter((x) => x.type === 'modify')).toHaveLength(1);
  });
  it('전 층 대형·초기 보정·대안 난수·진열 분리', () => {
    const zones = new Set(),
      normal = new Set();
    for (let i = 0; i < 80; i++) {
      const seed = '분기' + i;
      const one = routeOptions(seed, 1, []);
      const two = routeOptions(seed, 2, one);
      const three = routeOptions(seed, 3, [...one, two[1]!]);
      expect(singles.some((s) => s.id === one[0]!.stage.id)).toBe(true);
      expect(introductions.some((s) => s.id === two[0]!.stage.id)).toBe(true);
      expect(new Set([two[1]!.stage.id, ...three.map((e) => e.stage.id)]).size).toBe(3);
      for (const e of [...one, ...two, ...three]) {
        expect(validStage(e.stage)).toBe(true);
        if (e.stage.id === 'platform') expect(e.stage.enemies[0]!.overrides?.preparation).toBe(2);
        if (e.stage.id === 'bunker') expect(e.stage.enemies[2]!.position.z).toBe(9.6);
      }
      expect(three.every((e) => danger.some((d) => d.id === e.stage.id))).toBe(true);
      zones.add(three[1]!.zone);
      normal.add(routeOptions(seed, 5, [])[0]!.stage.id);
      expect(routeOptions(seed, 8, [])[0]!.stage.enemies).toMatchObject([{ hp: 552, position: { z: 10 } }]);
    }
    expect(zones.size).toBe(4);
    expect(normal.size).toBeGreaterThan(5);
    expect(boss.enemies).toHaveLength(3);
    const shop = realShop();
    const free = rerollShop(shop, shop.revision);
    expect(advanceRun(shop, shop.revision).routes).toEqual(advanceRun(free, free.revision).routes);
    expect(takeOffer(free, shop.offers[0]!.id, free.revision)).toBe(free);
  });
  it('두 층을 통과한 뒤에도 시드와 모든 확정 행동, 개조 및 기록 보존', () => {
    let run = createV20Operation('v004-7');
    const values = new Map<string, string>();
    const storage = { getItem: (k: string) => values.get(k) ?? null, setItem: (k: string, v: string) => values.set(k, v) };
    const old = storageKeys('deck', 19);
    storage.setItem(old.save, '구 저장');
    storage.setItem(old.best, '73');
    while (run.depth < 9) {
      const next = playFourStep(run, [2, 2]);
      expect(next).not.toBe(run);
      run = next;
    }
    expect(run.encounters).toBe(8);
    expect(run.perks).toHaveLength(2);
    expect(run.copies!.filter((c) => c.mod)).toHaveLength(2);
    expect(writeRun(run, storage)).toBe(true);
    expect(readRun(storage, true, 'deck')).toEqual(run);
    expect(bestPosition(storage, 'deck', 20)).toBe(9);
    expect(storage.getItem(old.save)).toBe('구 저장');
    expect(bestPosition(storage, 'deck', 19)).toBe(73);
    writeRun(createV20Operation('새 작전'), storage);
    expect(readRunHistory(null, storage, 'deck')[0]).toMatchObject({ version: 20, clearedDepth: 8 });
    expect([floorAt(9, 20), positionAt(9, 20), floorAt(9, 19)]).toEqual([3, 1, 2]);
    const corrupt = structuredClone(run);
    corrupt.copies![0] = { ...corrupt.copies![0]!, mod: 'preheat' };
    expect(reload(corrupt)).toBeNull();
    const action = run.log.find((a) => a.type === 'fight')!;
    if (action.type === 'fight') action.volleys[0]!.copyIds![0] = -1;
    expect(reload(run)).toBeNull();
  });
});

function realShop() {
  let run = createV20Operation('v004-0');
  for (let i = 0; i < 3; i++) run = playFourStep(run);
  expect(run.phase).toBe('shop');
  return run;
}

describe('보유량과 거래 경계', () => {
  it('실탄 100발 이상, 유료·무료 폐기와 교환·복제·확장 거절, 보상·구매는 새 ID', () => {
    let run: RunState = { ...realShop(), credits: 100000 };
    for (let i = 0; i < 100; i++) {
      const offers = run.offers.filter((o) => o.effect.kind === 'ammo');
      const types = offers.flatMap((o) => (o.effect.kind === 'ammo' ? [o.effect.round] : []));
      expect(new Set(types).size).toBe(3);
      expect(offers.every((o) => o.price === 2 && !offerPreview(run, o).overflow)).toBe(true);
      expect(run.offers).toHaveLength(4);
      const before = run;
      run = takeOffer(before, offers[0]!.id, before.revision);
      expect(run.copies!.at(-1)).toEqual({ id: before.nextId, round: types[0] });
      expect(takeOffer(run, offers[0]!.id, run.revision)).toBe(run);
      const cost = !i ? 0 : i + 1;
      const credits = run.credits;
      run = rerollShop(run, run.revision);
      expect(run.credits).toBe(credits - cost);
    }
    expect(stockSize(run.ownedAmmo)).toBe(103);
    expect(expandCapacity(run, run.revision)).toBe(run);
    for (const mode of ['remove', 'sell', 'discard'] as const) {
      expect(removeOwnedAmmo(run, run.revision, mode, 'reinforced', 1)).toBe(run);
      expect(ammoRemovalPreview(run, mode, 'reinforced', 1).valid).toBe(false);
    }
    expect(ammoOptions(run)).toEqual([]);
    expect(takeOffer(run, '1/duplicate/reinforced', run.revision)).toBe(run);
    expect(takeOffer(run, run.offers[0]!.id, run.revision, ['reinforced'])).toBe(run);
    expect(run.pending).toBeNull();
    const seen = new Set<Round>();
    for (let i = 0; i < 300; i++) {
      const types = shopOffers('진열', 'encounter-1', i, createV20Operation('신규'), 'v23').flatMap((o) =>
        o.effect.kind === 'ammo' ? [o.effect.round] : []
      );
      expect(new Set(types).size).toBe(3);
      if (types.includes('amplify_round')) expect(types.some((r) => usableSupport('amplify_round', { [r]: 1 }, false, 'v23'))).toBe(true);
      types.forEach((r) => seen.add(r));
    }
    expect(seen.has('copy')).toBe(true);
  });
  it('표준탄 하나를 ID로 제거하고 응급처치 및 리비전과 공격탄 보호를 검증', () => {
    const shop = realShop();
    const remove = (r: RunState, id?: number) => removeOwnedAmmo(r, r.revision, 'remove', 'standard', 1, 'current', id);
    expect(remove(shop)).toBe(shop);
    expect(remove(shop, 11)).toBe(shop);
    const clean = remove(shop, 4);
    expect(clean.credits).toBe(0);
    expect(reload(clean)).toEqual(clean);
    const run: RunState = { ...shop, hp: 3, credits: 10 };
    run.copies = run.copies!.map((c) => (c.id === 4 ? { ...c, mod: 'preheat' } : c));
    const removed = remove(run, 0);
    expect(removed.copies!.find((c) => c.id === 4)?.mod).toBe('preheat');
    expect(remove(removed, 4).copies!.some((c) => c.mod)).toBe(false);
    const visit = currentEncounter(run).id;
    const aid = firstAid(run, visit, run.revision);
    expect(aid.hp).toBe(4);
    expect(firstAid(rerollShop(aid, aid.revision), visit, aid.revision + 1).hp).toBe(4);
    const last = { ...run, standardCount: 1, ownedAmmo: { copy: 10, vulnerability: 4 } };
    expect(remove(last, 0)).toBe(last);
  });
  it('강화는 장비별 단계 가격, 상점별 1회', () => {
    let run: RunState = { ...realShop(), credits: 12, ownedAttachments: ['compensator', 'extendedMagazine', 'texturedGrip'] };
    for (const price of [3, 4, 5]) {
      expect(upgradePreview(run, 'compensator').cost).toBe(price);
      expect(upgradePreview(run, 'texturedGrip').cost).toBe(3);
      expect(upgradeAttachment(run, 'extendedMagazine', run.revision)).toBe(run);
      run = upgradeAttachment(run, 'compensator', run.revision);
      run = setEquipment(run, run.revision, 'muzzle', 'compensator');
      run = rerollShop(run, run.revision);
      expect(upgradeAttachment(run, 'texturedGrip', run.revision)).toBe(run);
      run = { ...run, rerolls: 0, upgradesUsed: 0 };
    }
    expect(run.credits).toBe(0);
    expect(run.attachmentLevels?.compensator).toBe(3);
  });
});

// 긴 층 전환은 실제 승리 판정을 사용하되 체력 1인 시험 배치만 넣는다.
function won(run: RunState, depth: number, branch = 1) {
  const stage = routeOptions(run.seed, depth, [])[branch - 1]!;
  stage.stage.enemies = [{ ...stage.stage.enemies[0]!, hp: 1, archetype: stage.kind === 'boss' ? 'colossus' : 'remnant' }];
  const schedule = Array<ReturnType<typeof currentEncounter>>(positionAt(depth, 20)).fill(stage);
  const active = enterEncounter({ ...run, depth, phase: 'entry', schedule }, stage.id, 0, run.revision);
  const { volleys } = playFourFight(active);
  return finishFight(active, stage.id, volleys, active.revision);
}
it('교범 3·3·2·1 선택 후 다섯째는 무보상, 매 층 개조 1회, 취소와 덮어쓰기', () => {
  let run = createV20Operation('장전');
  for (let floor = 1; floor <= 5; floor++) {
    const depth = floor * 4;
    const branch: RunState = { ...run, phase: 'route', depth: depth - 1, routes: routeOptions(run.seed, depth - 1, []) };
    expect(routeScreen(branch).includes('획득 가능한 특성 없음')).toBe(floor === 5);
    const anomaly = won(run, depth - 1, 2);
    expect(anomaly.credits).toBe(run.credits);
    expect(anomaly.manual).toBe(floor !== 5);
    expect(anomaly.perks).toEqual(run.perks);
    expect(ammoReward(anomaly.seed, currentEncounter(anomaly), anomaly)).toEqual([]);
    const shop = acknowledgeResults(anomaly, anomaly.revision);
    expect(shop.phase).toBe('shop');
    expect(shop.perkOffers).toBeUndefined();
    const boss = won({ ...shop, hp: 1 }, depth);
    expect(boss.hp).toBe(5);
    expect(boss.credits).toBe(run.credits + 3);
    run = acknowledgeResults(boss, boss.revision);
    if (floor < 5) {
      expect(new Set(run.perkOffers).size).toBe([3, 3, 2, 1][floor - 1]);
      expect(choosePerk(run, perkIds.find((k) => !run.perkOffers!.includes(k))!, run.revision)).toBe(run);
      run = choosePerk(run, run.perkOffers![0]!, run.revision);
    }
    expect(run.phase).toBe('mod');
    expect(new Set(run.modOffers).size).toBe(3);
    for (const m of run.modOffers!) expect(run.copies!.some((c) => canModify(m, c))).toBe(true);
    const mod = run.modOffers!.find((m) => m !== run.copies![0]!.mod)!;
    const bad = (Object.keys(MODS) as Mod[]).find((m) => !run.modOffers!.includes(m))!;
    expect(selectMod(run, bad, run.revision)).toBe(run);
    const original = run.modOffers;
    run = selectMod(run, mod, run.revision);
    expect(selectCopy(run, -1, run.revision)).toBe(run);
    run = selectCopy(run, 0, run.revision);
    run = selectCopy(run, null, run.revision);
    run = selectMod(run, null, run.revision);
    expect(run.modOffers).toEqual(original);
    run = selectMod(run, mod, run.revision);
    run = selectCopy(run, 0, run.revision);
    const before = run;
    run = resolveModification(run, run.revision, floor === 5);
    expect(run.copies![0]!.mod).toBe(floor === 5 ? before.copies![0]!.mod : mod);
    expect(run.copies![1]!.mod).toBeUndefined();
    expect(run.credits).toBe(before.credits);
    expect(run.depth).toBe(depth + 1);
    expect(resolveModification(run, run.revision)).toBe(run);
    expect(run.perks).toHaveLength(Math.min(floor, 4));
  }
  expect(run.log.filter((a) => a.type === 'modify')).toHaveLength(4);
  expect(run.log.filter((a) => a.type === 'skipMod')).toHaveLength(1);
});
