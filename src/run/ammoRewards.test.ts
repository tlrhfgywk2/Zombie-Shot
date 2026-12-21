import { describe, expect, it } from 'vitest';
import { seededRandom } from '../exploration/ExplorationRun';
import type { Round } from '../prototype/ammoCatalog';
import { currentRounds } from './ammoGeneration';
import { ammoReward, drawReward, rewardPool } from './ammoRewards';
import { synergyScores } from './ammoSynergy';
import { createRun } from './campaign';
import { RUN_TUNING } from './content';
import type { CarriedGear } from './inventory';

const bag: CarriedGear = {
  ownedAmmo: { serrated_round: 1, reinforced: 2 }, attachments: { barrel: 'matchBarrel' }, ownedAttachments: ['matchBarrel'],
};

describe('현행 작전의 탄약 보상', () => {
  it('활용할 수 있는 지원탄, 이미 가진 탄을 포함하고 표준탄과 미장착 장비는 배제한다', () => {
    const empty = { ownedAmmo: {}, attachments: {}, ownedAttachments: bag.ownedAttachments };
    const pool = rewardPool(empty);
    expect(pool.map(o => o.round)).toEqual(currentRounds.filter(r => r !== 'amplify_round' && r !== 'preserve_round'));
    expect(pool.every(o => o.score === 0)).toBe(true);
    expect(synergyScores({ ...empty, ownedAmmo: { standard: Infinity } }).size).toBe(0);
    expect(rewardPool(bag).map(o => o.round)).toEqual(currentRounds);
    expect(synergyScores({ ...bag, ownedAmmo: { serrated_round: 10, reinforced: 2 } })).toEqual(synergyScores(bag));
    const same = () => seededRandom('무관');
    expect(drawReward(pool, 'normal', same())).toEqual(drawReward(pool, 'danger', same()));
  });

  it('상처·취약·발열·계승·폭발과 장착 조건을 서로 다른 계열 사이에도 적용한다', () => {
    const cases: [Round, Round[]][] = [
      ['serrated_round', ['split_round','amplify_round','transmute_round']],
      ['reinforced', ['follow_up','copy']],
      ['highExplosive', ['dispersal','amplify_round']],
      ['vulnerability', ['pain','reinforced','execution']],
      ['overheat_round', ['vent_round','insulate_round']],
      ['lead_round', ['reinforced','follow_up']],
    ];
    for (const [round, targets] of cases) {
      const scores = synergyScores({ ownedAmmo: { [round]: 1 }, attachments: {} });
      for (const target of targets) expect(scores.get(target)).toBeGreaterThanOrEqual(.5);
    }
    expect(synergyScores({ ownedAmmo: { highExplosive: 1 }, attachments: {} }, 'v17').get('residual')).toBe(1);
    expect(synergyScores({ ownedAmmo: { highExplosive: 1 }, attachments: {} }).has('residual')).toBe(false);
    const scores = synergyScores({ ownedAmmo: {}, attachments: {
      barrel: 'heavyBarrel', magazine: 'extendedMagazine', rail: 'highIntensityFlashlight',
    } });
    for (const r of ['reinforced','mixed','resonance','lead_round','pain'] as const)
      expect(scores.get(r)).toBeGreaterThanOrEqual(.8);
    expect(scores.has('split_round')).toBe(false);
    expect(synergyScores({ ownedAmmo: {}, attachments: { magazine: 'lightweightMagazine' } }).get('vulnerability')).toBeUndefined();
  });

  it('일반·위험 모두 독립 시드로 세 후보를 섞으며 보스는 제외한다', () => {
    let moved = 0;
    for (let i = 0; i < 150; i++) {
      const run = createRun('표시-' + i);
      for (const e of [run.schedule[0]!, run.schedule[5]!, run.schedule[3]!]) {
        if (e.kind === 'boss' || e.kind === 'anomaly') throw Error();
        const raw = drawReward(rewardPool(bag), e.kind, seededRandom(run.seed + ':ammo-reward:' + e.id));
        const result = ammoReward(run.seed, e, bag);
        expect(result).toEqual(ammoReward(run.seed, e, bag));
        expect(new Set(result)).toEqual(new Set(raw));
        expect(new Set(result).size).toBe(3);
        expect(result).not.toContain('standard');
        if (raw[2] !== result[2]) moved++;
      }
      expect(ammoReward(run.seed, run.schedule.at(-1)!, bag)).toEqual([]);
    }
    expect(moved).toBeGreaterThan(150);
  });

  it('동일한 10만 시드에서 앞 두 칸은 균등하고 세 번째만 잔여 풀의 조건부 확률을 따른다', () => {
    const pool = rewardPool(bag);
    const n = 100000;
    const ids = pool.map(o => o.round);
    expect(RUN_TUNING.rewardStrength).toEqual({ normal: 1, danger: 3 });
    const weights = [1, 3].map(k => pool.map(o => 1 + k * o.score));
    const totals = weights.map(row => row.reduce((a,b) => a+b));
    const counts = Array.from({ length: 4 }, () => ids.map(() => 0));
    const expected = counts.map(row => [...row]);
    for (let i = 0; i < n; i++) {
      const seed = '보상분포-' + i;
      const low = drawReward(pool, 'normal', seededRandom(seed));
      const high = drawReward(pool, 'danger', seededRandom(seed));
      if (low[0] !== high[0] || low[1] !== high[1] || new Set(low).size !== 3 || new Set(high).size !== 3) throw Error(seed);
      const a = ids.indexOf(low[0]!), b = ids.indexOf(low[1]!);
      [a,b,ids.indexOf(low[2]!),ids.indexOf(high[2]!)].forEach((id, slot) => counts[slot]![id]!++);
      for (let j = 0; j < ids.length; j++) {
        expected[0]![j]! += 1 / ids.length;
        if (j === a) continue;
        expected[1]![j]! += 1 / (ids.length - 1);
        if (j === b) continue;
        for (const [k,w] of weights.entries()) expected[2+k]![j]! += w[j]! / (totals[k]! - w[a]! - w[b]!);
      }
    }
    for (const [slot,row] of counts.entries()) for (const [j,observed] of row.entries()) {
      const mean = expected[slot]![j]!;
      expect(observed).toBeGreaterThan(0);
      expect(Math.abs(observed - mean)).toBeLessThan(5 * Math.sqrt(mean));
    }
    const strong = counts.map(row => row.reduce((n,count,i) => n + (pool[i]!.score === 1 ? count : 0), 0));
    expect(strong[2]!).toBeGreaterThan(strong[0]!);
    expect(strong[3]!).toBeGreaterThan(strong[2]!);
    console.info('강한 연계 후보 횟수 (균등 1·2, 일반 3, 위험 3)', strong);
  }, 30000);
});
