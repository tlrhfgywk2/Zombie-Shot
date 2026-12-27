import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { combatLoadout, currentEncounter, encounterDeckSeed, type VolleyInput } from '../run/campaign';
import { debugD } from '../run/debug/dFixture';
import { CombatController } from './CombatController';
import { tacticalForecast } from './TacticalForecast';
import { destinationForecast } from './DescentForecast';
import { forecastActions } from './labMonsters';
import { magazineMovementPercent } from './attachmentEffects';
import { selectStartingTarget } from './labEncounter';

function battle(depth = 2, commit?: (input: VolleyInput) => boolean) {
  const run = debugD(new URLSearchParams('runDebug=1&operation=d&build=control&capacity=4&items=decoy,flash&seed=체험&encounter=' + depth))!;
  const stage = currentEncounter(run).stage;
  const setup = { version: 1 as const, stage, build: { version: 1 as const, weapon: 'p220' as const,
    id: 'run', name: '전술 검증', purpose: '', ownedAmmo: run.ownedAmmo, magazine: [], attachments: combatLoadout(run) } };
  const game = new CombatController(setup, () => {}, run.hp, [], 'current', encounterDeckSeed(run), commit);
  function load(n: number) {
    game.state.deck!.hand.slice(0, n).forEach((copy, index) => expect(game.edit(index, copy.round, copy.id)).toBe(true));
  }
  return { game, load };
}

describe('원정의 전술 조작과 실제 발사 연출', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('조준을 취소하거나 확정 직전 저장이 거부되면 장전·표적·소지품을 바꾸지 않는다', () => {
    const { game, load } = battle(2, () => false);
    load(4);
    expect(game.toggleCarry(3)).toBe(true);
    const state = structuredClone(game.state);
    const draft = game.draft(1);
    expect(game.beginThrow('practice-1')).toBe(true);
    expect(game.adjustThrow(1)).toBe(true);
    expect(game.aim?.targetId).not.toBe(draft.targetId);
    expect(game.fire()).toBe(false);
    expect(game.confirmThrow('practice-1')).toBe(false);
    expect(game.cancelThrow()).toBe(true);
    expect(game.fire()).toBe(false);
    expect(game.history).toHaveLength(0);
    expect(game.state).toEqual(state);
    expect(game.draft(1)).toEqual(draft);
  });

  it('예고에서 무작위 보존탄과 다음 손을 확정하지 않고, 이월한 실탄은 다음 손과 겹치지 않는다', () => {
    const { game, load } = battle();
    load(4);
    const saved = game.copyAt(3)!;
    game.toggleCarry(3);
    const initial = structuredClone(game.state);
    const preview = game.preview();
    const note = tacticalForecast(game, preview);
    expect(note.summary).toContain('이번 3발 · 다음 약실 ');
    expect(note.summary).toContain('무작위 1발');
    const forecast = preview.at(-1)!.state.deck!;
    expect(forecast.hand).toHaveLength(forecast.retained);
    expect(forecast.hand.some(c => c.id === saved.id)).toBe(false);
    expect(game.state).toEqual(initial);
    game.fire();
    vi.runAllTimers();
    expect(game.chamber).toEqual(saved);
    expect(game.state.deck!.hand.some(c => c.id === saved.id)).toBe(false);
    expect(game.clearMagazine()).toBe(true);
    expect(game.firingCells).toEqual([-1]);
  });

  it('빠른 재생과 건너뛰기는 같은 판정기를 소진하고 실제 사격만 기록한다', () => {
    function play(speed: '보통' | '빠른 재생' | '건너뛰기') {
      const accepted: VolleyInput[] = [];
      const { game, load } = battle(2, action => { accepted.push(action); return true; });
      load(4);
      game.toggleCarry(3);
      game.beginThrow('practice-0');
      game.aimTile(5);
      expect(game.confirmThrow('practice-0')).toBe(true);
      expect(game.confirmThrow('practice-0')).toBe(false);
      expect(game.fire()).toBe(true);
      if (speed !== '보통') expect(game.accelerate()).toBe(true);
      if (speed === '건너뛰기') expect(game.accelerate(true)).toBe(true);
      vi.runAllTimers();
      expect(game.accelerate(true)).toBe(false);
      expect(game.history).toHaveLength(2);
      expect(game.frames.filter(f => f.kind === 'shot' || f.kind === 'support').map(f => f.entry?.cell)).toEqual([0,1,2]);
      expect(game.state.deck!.chamber).toBeDefined();
      return { state: game.state, history: game.history, frames: game.frames, accepted };
    }
    const normal = play('보통');
    expect(play('빠른 재생')).toEqual(normal);
    expect(play('건너뛰기')).toEqual(normal);
  });

  it('공중 표적에 섬광을 걸면 급강하 상세 예고가 행동 취소를 덮지 않는다', () => {
    const { game } = battle(8);
    const enemy = game.state.enemies.find(e => e.archetype === 'skydancer')!;
    enemy.flight = 'airborne';
    enemy.flash = true;
    const selected = selectStartingTarget(game.state, enemy.id);
    const forecast = forecastActions(selected.arena, selected.enemies, magazineMovementPercent(game.loadout));
    expect(forecast.steps.get(enemy.id)?.[0]?.intent).toContain('행동 취소');
    expect(destinationForecast(selected, forecast)).toBe('');
  });
});
