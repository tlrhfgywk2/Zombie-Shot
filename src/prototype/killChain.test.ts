import { describe, expect, it, vi } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { CombatController } from './CombatController';
import { resolveLabVolley, startLabEncounter, type LabFrame } from './labEncounter';
import { labTestSetup } from './labTestSetup';
import type { Round } from './rules';

const barrel = { barrel: 'lightweightBarrel' } as const;
const stock = { insulate_round: 1, vulnerability: 2, split_round: 2, copy: 2, follow_up: 2 };
const standard: Round[] = ['standard', 'standard', 'standard'];
function setup(hp: number[], attachments: LoadoutSnapshot = barrel) {
  const result = labTestSetup({ hp: hp[0]!, distance: 8, ownedAmmo: stock, attachments });
  result.stage.enemies = hp.map((value, i) => ({ id: 'e' + i, order: i + 1,
    archetype: 'remnant', hp: value, position: { x: i - 1, z: 8 } }));
  return result;
}
const start = (hp: number[]) => startLabEncounter(setup(hp).stage, stock);
const shots = (frames: LabFrame[]) => frames.flatMap(f => f.kind === 'shot' ? [f.shot] : []);
const bonuses = (frames: LabFrame[]) => frames.flatMap(f => {
  if (f.kind === 'support') return [0];
  if (f.kind !== 'shot') return [];
  const event = f.shot.activations.find(a => a.id === 'lightweightBarrel');
  return [event ? event.after - event.before : 0];
});
const fire = (hp: number[], rounds = standard, gear: LoadoutSnapshot = barrel) =>
  [...resolveLabVolley(start(hp), rounds, gear)];

describe('경량 총열 · 같은 턴의 다음 공격탄', () => {
  it.each([[0, 6], [1, 9], [5, 21], [10, 36], [11, 39]])('+%i에서 첫 발은 그대로, 처치 뒤 +%i', (level, bonus) => {
    const gear = { ...barrel, levels: { lightweightBarrel: level } };
    const quiet = fire([500], [...standard, 'standard'], gear);
    expect(bonuses(quiet)).toEqual([0, 0, 0, 0]);
    expect(shots(quiet).map(s => s.damage)).toEqual([6, 7, 8, 9]);
    expect(bonuses(fire([6, 500], standard, gear))).toEqual([0, bonus, 0]);
  });

  it('추가 피해로 다음 적을 처치하면 다시 발동하며 연사 그립과 고광량 손전등은 독립적이다', () => {
    expect(bonuses(fire([6, 14, 100]))).toEqual([0, 6, 6]);
    expect(shots(fire([6, 14, 100], standard, {})).map(s => s.damage)).toEqual([6, 7, 8]);
    const frames = fire([6, 20, 100], standard, { ...barrel, grip: 'texturedGrip', rail: 'highIntensityFlashlight' });
    expect(bonuses(frames)).toEqual([0, 6, 6]);
    expect(shots(frames)[1]).toMatchObject({ heatBefore: 14, percent: 25, damage: 20,
      directBases: [{ original: 6, adjusted: 14 }] });
    expect(frames.at(-1)!.state.stats).toMatchObject({ kills: 2,
      activations: { lightweightBarrel: 2, texturedGrip: 2, highIntensityFlashlight: 2 } });
  });

  it('지원탄은 건너뛰고 직접 타격이 없는 공격탄은 소모한다', () => {
    expect(bonuses(fire([6, 100], ['standard', 'insulate_round', 'standard']))).toEqual([0, 0, 6]);
    const frames = fire([6, 100], ['standard', 'vulnerability', 'standard']);
    expect(bonuses(frames)).toEqual([0, 0, 0]);
    expect(shots(frames)[1]!.hits).toEqual([]);
    const s = start([6, 8, 100]);
    s.enemies[1]!.explosionStack = 8;
    const blast = [...resolveLabVolley(s, ['standard', 'vulnerability', 'standard'], barrel)];
    expect(bonuses(blast)).toEqual([0, 0, 6]);
    expect(shots(blast)[1]!.explosion?.hits.map(h => h.hit.damage)).toEqual([8, 8]);
  });

  it('분열탄은 첫 타격만 강화하고 다단 처치는 다음 발에 넘긴다', () => {
    const frames = fire([6, 16, 100], ['standard', 'split_round', 'standard']);
    expect(shots(frames)[1]!.directBases.map(b => b.adjusted - b.original)).toEqual([6, 0, 0]);
    expect(bonuses(frames)).toEqual([0, 6, 6]);
    expect(bonuses(fire([3, 100], ['split_round', 'standard']))).toEqual([0, 6]);
  });

  it('주 표적이 생존해도 기폭으로 이웃 둘을 처치하면 한 번만 발동하고 시체는 제외한다', () => {
    const s = start([200, 8, 7, 100]);
    s.enemies[0]!.explosionStack = 8;
    const frames = [...resolveLabVolley(s, standard, barrel)];
    expect(bonuses(frames)).toEqual([0, 6, 0]);
    expect(shots(frames)[0]!.after).toBe(186);
    expect(shots(frames)[1]!.explosion?.hits.map(h => h.hit.damage)).toEqual([7, 7]);
    expect(frames.at(-1)!.state.stats).toMatchObject({ kills: 2, activations: { lightweightBarrel: 1 } });
  });

  it('복제탄은 발사마다 재판정하고 후속탄은 보정 직접 피해만 한 번 계승한다', () => {
    const copies = fire([6, 500], ['standard', 'copy', 'copy']);
    expect(shots(copies).map(s => s.directBases[0]!.adjusted)).toEqual([6, 12, 6]);
    const follow = shots(fire([6, 500], ['standard', 'follow_up', 'follow_up']));
    expect(follow[1]).toMatchObject({ bonus: 3, damage: 19, directBases: [{ adjusted: 17 }] });
    expect(follow[2]).toMatchObject({ bonus: 9.5, directBases: [{ adjusted: 17.5 }] });
  });

  it('마지막 처치 뒤 새 턴과 조기 승리 뒤 새 전투에는 남지 않는다', () => {
    const next = fire([6, 100], ['standard']).at(-1)!.state;
    expect(next.turns).toBe(1);
    expect(bonuses([...resolveLabVolley(next, standard, barrel)])).toEqual([0, 0, 0]);
    const won = fire([6]);
    expect(won.at(-1)!.kind).toBe('victory');
    expect(bonuses(won)).toEqual([0]);
    expect(bonuses(fire([100]))).toEqual([0, 0, 0]);
  });

  it('재배치·반복 예측과 실사격이 일치하고 재시작은 진행 중 사격을 취소한다', () => {
    vi.useFakeTimers();
    try {
      const game = new CombatController(setup([6, 14, 100]), () => {});
      const preview = game.preview();
      expect(bonuses(preview)).toEqual([0, 6, 6, 0]);
      expect(bonuses(game.previewEdit(0, 'vulnerability')!.frames)).toEqual([0, 0, 6, 6]);
      expect(game.preview()).toEqual(preview);
      game.edit(1, null);
      expect(bonuses(game.preview())).toEqual([0, 6, 6]);
      game.fire();
      game.reset();
      vi.runAllTimers();
      expect(game.frames).toEqual([]);
      game.fire();
      vi.runAllTimers();
      expect(game.frames).toEqual(preview);
    } finally { vi.useRealTimers(); }
  });
});
