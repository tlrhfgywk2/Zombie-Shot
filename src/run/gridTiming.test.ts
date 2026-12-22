import { expect, it } from 'vitest';
import { magazineMovementPercent } from '../prototype/attachmentEffects';
import { DEFAULT_ARENA } from '../prototype/labArena';
import { startLabEncounter } from '../prototype/labEncounter';
import { act, burstSacDanger, type LabEnemy } from '../prototype/labMonsters';
import { reinforce } from '../prototype/reinforcements';
import { routeOptions, type DistanceRule } from './content';
import { gridStarts, gridHits, ruptureTurns } from './fixtures/gridTimings';

const magazines = [undefined, 'tacticalMagazine', 'extendedMagazine', 'lightweightMagazine'] as const;
const zones = [undefined, 'cold', 'fog'] as const;

// 두 판본에서 같은 전장과 같은 난수 흐름을 뽑는다. 시드·경로·초기 배치도 실제 코드 경유.
function formations(rule: DistanceRule) {
  const stages = new Map<string, ReturnType<typeof routeOptions>[number]['stage']>();
  const waves = new Map<string, LabEnemy>();
  for (let i = 0; i < 100 && (stages.size < 21 || waves.size < 14); i++) {
    const seed = '거리-' + i;
    for (const depth of [1, 2, 3, 5, 6, 8]) {
      for (const { stage } of routeOptions(seed, depth, [], rule)) {
        const id = stage.id === 'bunker' && depth < 5 ? 'bunker-1' : stage.id;
        stages.set(id, stage);
      }
    }
    const boss = stages.get('extraction-gate')!;
    const state = startLabEncounter(boss, {}, undefined, 5, [], 'current', {}, {
      depth: 8, encounterId: 'encounter-8', stageId: boss.id, seed, copies: [], perks: [], bossFloor: 2,
    });
    state.turns = 2;
    // 기본 두 슬롯을 재는 동안 성채수의 충돌 반경에서 벗어나게 한다. 막힌 자리는 별도 검사한다.
    state.enemies[0]!.position.z = 8;
    reinforce(state, []);
    for (const [slot, e] of state.enemies.slice(1).entries()) {
      const type = e.archetype + (e.archetype === 'artillery' ? e.overrides?.preparation ?? 3 : '');
      waves.set('wave' + slot + '/' + type, e);
    }
  }
  expect(stages.size).toBe(21);
  expect(waves.size).toBe(14);
  return { stages, waves };
}

function compare(rule: DistanceRule) {
  const { stages, waves } = formations(rule);
  const differences: string[] = [];
  const counts = { initial: 0, summon: 0, reinforcement: 0, rupture: 0 };
  for (const [id, expected] of Object.entries(gridHits)) {
    const [key, target] = id.split('/') as [string, string];
    for (const [index, hit] of expected.entries()) {
      const zone = zones[Math.floor(index / 4)];
      const magazine = magazines[index % 4];
      const percent = magazineMovementPercent({ magazine });
      let turn = 0;
      let enemy: LabEnemy;
      if (key.startsWith('wave')) {
        counts.reinforcement++;
        enemy = structuredClone(waves.get(id)!);
        // 6.2절은 교전의 3턴을 첫 행동으로 센다.
      } else {
        const state = startLabEncounter(stages.get(key)!, {}, undefined, 5);
        for (const e of state.enemies) e.zone = zone;
        if (/^\d+$/.test(target)) {
          counts.initial++;
          enemy = state.enemies.find(e => e.order === Number(target))!;
        } else {
          counts.summon++;
          // 첫 새끼가 죽었거나 아직 살아 있는 양쪽 소환 자리를 검증한다.
          turn = target === 'first' ? 1 : 3;
          for (let t = 1; t <= turn; t++) {
            if (t === 2 && target === 'dead') state.enemies.at(-1)!.hp = 0;
            for (const e of state.enemies.filter(e => e.hp)) act(state.arena, state.enemies, e, true, percent);
          }
          enemy = state.enemies.at(-1)!;
          expect(enemy.origin).toBe('summon');
        }
      }
      const label = [id, zone ?? '일반', magazine ?? '기본'].join(' ');
      const [tile, points] = gridStarts[id]!;
      expect(enemy.grid, label).toEqual(rule === 'grid-v1' ? { tile, credit: points * 100 } : undefined);
      let danger = 0;
      const living = [enemy];
      // 고립된 표적이 첫 피해까지 생존하게 한다. 실제 플레이어 체력·승패 코드는 변경하지 않는다.
      for (; turn < 50;) {
        turn++;
        // 해당 턴 사격으로 처치하면 처음으로 파열 피해를 받는 시점이다.
        if (!danger && burstSacDanger(enemy)) danger = turn;
        const { threat } = act(DEFAULT_ARENA, living, enemy, true, percent);
        if (!threat) continue;
        if (turn !== hit[0] || threat.damage !== hit[1]) differences.push(label + ' ' + turn + '/' + threat.damage);
        break;
      }
      expect(turn, label).toBeLessThan(50);
      if (enemy.archetype === 'burstSac') {
        counts.rupture++;
        expect(danger, label).toBe(ruptureTurns[id]![index]);
      }
    }
  }
  expect(counts).toEqual({ initial: 256, summon: 60, reinforcement: 56, rupture: 40 });
  return differences;
}

it('격자에서 첫 피해 턴·피해량 372건과 파열 위험 진입 40건을 대조한다', () => {
  expect(compare('grid-v1')).toEqual([]);
});
it('기존 미터 판정과 다른 두 건은 소각로 경량 탄창의 잔존자뿐이다', () => {
  expect(compare('meters')).toEqual([
    'furnace/4 일반 lightweightMagazine 11/2', 'furnace/4 fog lightweightMagazine 11/2',
  ]);
});
