import { expect, it } from 'vitest';
import { combatLoadout, currentEncounter, encounterDeckSeed } from '../run/campaign';
import { dFixture } from '../run/debug/dFixture';
import { magazineMovementPercent } from './attachmentEffects';
import { descentForecast, destinationForecast, drawForecast } from './DescentForecast';
import { resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter } from './labEncounter';
import { forecastActions } from './labMonsters';

function practice(depth: number, seed = '훈련-1') {
  const run = dFixture(depth, seed, depth === 11 ? 'wound' : 'shock', [8, 15, 18].includes(depth) ? 6 : 4);
  const kit = combatLoadout(run);
  const state = startLabEncounter(currentEncounter(run).stage, run.ownedAmmo, undefined, run.hp, [], 'current', kit, encounterDeckSeed(run));
  function preview(before: LabEncounter, n = 0, dischargeIndex?: number) {
    const copies = before.deck!.hand.slice(0, n);
    const resolve = (forecast: boolean) => [...resolveLabVolley(before, copies.map(c => c.round), kit, 'current',
      { copyIds: copies.map(c => c.id), dischargeId: dischargeIndex === undefined ? undefined : copies[dischargeIndex]!.id, forecast })];
    const frames = resolve(true);
    expect(frames.length).toBeGreaterThan(0);
    const next = resolve(false).at(-1)!.state;
    expect(frames.at(-1)!.state.playerHp).toBe(next.playerHp);
    return { text: descentForecast(before, frames), frames, next };
  }
  return { state, preview, movement: magazineMovementPercent(kit) };
}

it('만개수의 잎과 개방 전 방출, 차단 성공 및 처치 예고를 실제 사격으로 확인한다', () => {
  const { state, preview } = practice(11);
  expect(descentForecast(state, [])).toContain('잎 3/3');
  expect(preview(state, 1).text).toContain('잎 2/3');
  expect(preview({ ...state, weaponCharge: 12 }, 1, 0).text).toContain('개방 전 방출');
  const opening = preview(state, 4);
  expect(opening.text).toMatch(/만개 ×1.5 · 2턴까지.*관통 차단/);
  const second = preview(opening.next, 4);
  const third = preview(second.next, 4);
  const final = preview(third.next, 4);
  expect(final.text).toContain('처치 예상');
  expect(final.next.phase).toBe('victory');
});

it('청음수의 누적 발수와 장전 예측, 강타·독성 사망 순서를 구분한다', () => {
  const { state, preview } = practice(18, '훈련-2');
  expect(state.zone).toBe('toxic');
  const first = preview(state, 6);
  const over = preview(first.next, 4);
  expect(over.text).toMatch(/누적 6\/9 · 안전 3발 · 장전 시 10\/9.*초과 · 강타 2/);
  const wait = preview(first.next);
  expect(wait.text).toContain('강타 0');
  expect(drawForecast(first.next, wait.frames, 0, 4)).toContain('추가 뽑기 없음');
  let start = wait.next;
  while (start.turns < 9) start = preview(start).next;
  const safe = preview(start);
  expect(safe.text).toContain('붕괴 1 · 독성 1');
  expect(safe.next.playerHp).toBe(start.playerHp! - 2);
  const fatal = preview({ ...start, playerHp: 1 });
  expect(fatal.next.phase).toBe('defeat');
  expect(fatal.text).toContain('붕괴 1 · 치명');
  expect(fatal.text).not.toContain('독성');
});

it('인분이 실제 적용될 다음 뽑기만 줄이고 보존 수를 따로 보인다', () => {
  const { state, preview } = practice(9);
  const first = preview(state);
  const second = preview(first.next);
  expect(drawForecast(state, first.frames, 0, 4)).not.toContain('인분');
  expect(drawForecast(first.next, second.frames, 0, 4)).toMatch(/인분 · 다음 뽑기 6 → 4발 · 보존 1발 별도/);
  expect(second.next.deck!.hand).toHaveLength(5);
  expect(drawForecast(second.next, preview(second.next).frames, 0, 4)).not.toContain('인분');
});

it('정예전에서 선택한 적의 강하·견인 위치와 행동 후 거리가 일치한다', () => {
  for (const depth of [8, 15]) {
    const { state, preview, movement } = practice(depth);
    const after = preview(preview(state).next).next;
    const selected = selectStartingTarget(after, after.enemies[depth === 8 ? 1 : 0]!.id);
    const text = destinationForecast(selected, forecastActions(selected.arena, selected.enemies, movement));
    if (depth === 8) expect(text).toMatch(/급강하.*5칸.*착지.*×1.5/);
    else expect(text).toMatch(/6칸으로 당김.*행동 후.*6 · 6 · 5 · 5칸/);
  }
});
