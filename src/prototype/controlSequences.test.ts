import { expect, it } from 'vitest';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { seededRandom } from '../exploration/ExplorationRun';
import { combatLoadout, currentEncounter, encounterDeckSeed } from '../run/campaign';
import { debugD } from '../run/debug/dFixture';
import { shuffle } from '../run/random';
import { publicBattle } from '../simulation/ExpeditionPolicy';
import { assertOwnership } from './ammoDeck';
import { firingPlan } from './firingPlan';
import { allowsPass, canAdvance, quickExchange, resolveLabVolley, resolveThrow, selectStartingTarget, startLabEncounter,
  type LabEncounter, type LabFrame } from './labEncounter';
import { overheated } from './tactics';
import { THROWABLES, throwTargets } from './throwables';

// 미래 드로우·예열, 예비 약실 추첨은 예고의 비교 대상이 아니다.
function publicResult(f: LabFrame) {
  const { stats, playerHp, phase, enemies, boss, targetId, deck, weaponCharge, weaponChargeRate, weaponHeat } = f.state;
  return JSON.stringify([f.kind, f.entry, f.events, phase, playerHp, stats, targetId, enemies, boss, deck!.chamber,
    deck!.exhausted, deck!.retained, weaponCharge, weaponChargeRate, f.kind !== 'cleanup' && weaponHeat,
    f.kind === 'shot' && f.shot, f.kind === 'approach' && [f.actorId,f.action,f.damage]]);
}

// 고정 시드와 실제 21개 교전에서 합법적인 조준·교환·투척·장전·예약 순서를 바꿔 본다.
it.each([3,4,5,6])('무작위 원정 입력 · %i칸 · 실탄 보존, 예고 일치, 취소 시 난수 불변, 입력 교착 없음', capacity => {
  const kinds = Object.keys(THROWABLES);
  let turns = 0;
  let carries = 0;
  let throws = 0;
  for (let depth = 1; depth <= 21; depth++) {
    const seed = '제어 입력-' + capacity + '-' + depth;
    const random = seededRandom(seed);
    const pick = <T>(list: readonly T[]) => list[Math.floor(random() * list.length)]!;
    const options = new URLSearchParams({ seed, runDebug: '1', operation: 'd', build: 'control',
      encounter: String(depth), capacity: String(capacity), items: [pick(kinds), pick(kinds)].join(',') });
    const run = debugD(options)!;
    const kit = combatLoadout(run);
    let state = startLabEncounter(currentEncounter(run).stage, run.ownedAmmo, undefined, 5, [], 'current', kit, encounterDeckSeed(run));
    const original = run.copies!.map(c => c.id).sort((a,b) => a-b);
    const check = (s: LabEncounter) => {
      const deck = s.deck!;
      assertOwnership(deck);
      const ids = [...deck.draw, ...deck.discard, ...deck.hand, ...deck.exhausted!, ...(deck.chamber ? [deck.chamber] : [])];
      expect(ids.map(c => c.id).sort((a,b) => a-b)).toEqual(original);
    };
    while (state.phase === 'planning') {
      check(state);
      expect(state.turns, seed).toBeLessThan(60);
      const living = state.enemies.filter(e => e.hp > 0);
      if (living.length) state = selectStartingTarget(state, pick(living).id);
      for (const item of shuffle(state.throwables!, random)) {
        if (!item || random() < .3 || canAdvance(state)) continue;
        const target = pick(living);
        const aim = item.kind === 'flash' ? { itemId: item.id, targetId: target.id }
          : { itemId: item.id, center: target.grid!.tile };
        const snapshot = JSON.stringify(state);
        const valid = throwTargets(state, aim).valid;
        const projected = resolveThrow(state, aim, kit);
        expect(JSON.stringify(state)).toBe(snapshot);
        if (!valid) {
          expect(projected).toBe(state);
          continue;
        }
        state = resolveThrow(state, aim, kit);
        expect(state).toEqual(projected);
        expect(resolveThrow(state, aim, kit)).toBe(state);
        check(state);
        throws++;
        if (state.phase !== 'planning') break;
      }
      if (state.phase !== 'planning') break;
      if (state.deck!.hand.length && random() < .35) {
        state = quickExchange(state, pick(state.deck!.hand).id);
        check(state);
      }
      const size = getMagazineCapacity(kit, undefined, 'p220', 'current', state.turns);
      expect(size).toBe(capacity === 6 && state.turns ? 4 : capacity);
      const advance = canAdvance(state);
      const forceCool = !advance && overheated(state);
      const pass = !advance && !forceCool && allowsPass(state) && random() < .08;
      const wait = pass || forceCool || advance;
      const count = wait ? 0 : Math.min(state.deck!.hand.length, 1 + Math.floor(random() * size));
      const regular = shuffle(state.deck!.hand, random).slice(0, count);
      const cells = shuffle(Array.from({ length: size }, (_,i) => i), random).slice(0,count).sort((a,b) => a-b);
      const magazine = regular.map(c => c.round);
      const reserveId = count + Number(!!state.deck!.chamber) > 1 && random() < .6 ? regular.at(-1)!.id : undefined;
      const input = { copyIds: regular.map(c => c.id), cells, reserveId,
        ...(pass && { pass }), ...(advance && { advance }), ...(forceCool && { forceCool }) };
      const plan = firingPlan(state, size, magazine, input)!;
      expect(plan.entries.length).toBe(wait ? 0 : count + Number(!!state.deck!.chamber) - Number(reserveId !== undefined));
      if (!wait) expect(plan.entries.length, seed).toBeGreaterThan(0);
      const possible = plan.entries.filter(e => firingPlan(state, size, magazine, { ...input, dischargeId: e.copy.id }));
      const choice = { ...input, dischargeId: possible.length ? pick(possible).copy.id : undefined };
      const snapshot = JSON.stringify(state);
      const preview = Array.from(resolveLabVolley(publicBattle(state), magazine, kit, 'current',
        { ...choice, forecast: true }, true), publicResult);
      const actual = [...resolveLabVolley(state, magazine, kit, 'current', choice)];
      expect(JSON.stringify(state)).toBe(snapshot);
      expect(actual.length, seed).toBeGreaterThan(0);
      expect(actual.map(publicResult), seed).toEqual(preview);
      for (const { state: frame } of actual) assertOwnership(frame.deck!);
      const fired = actual.filter(f => f.kind === 'shot' || f.kind === 'support');
      expect(fired.map(f => f.entry)).toEqual(plan.entries.slice(0, fired.length));
      state = actual.at(-1)!.state;
      if (state.deck!.chamber && !wait) carries++;
      turns++;
    }
    expect(['victory','defeat']).toContain(state.phase);
    check(state);
  }
  expect(turns).toBeGreaterThan(60);
  expect(carries).toBeGreaterThan(5);
  expect(throws).toBeGreaterThan(10);
}, 30_000);
