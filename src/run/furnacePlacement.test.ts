import { describe, expect, it } from 'vitest';
import { planarDistance, validPlacement, type EnemySetup } from '../prototype/labArena';
import { createRun } from './campaign';
import { generateFloor } from './content';
import { danger, legacyEncounterLayout } from './encounters';
import { readRun, RUN_SAVE_KEY, writeRun } from './save';
import preChange from './fixtures/furnace-pre-plan-c.json';

const furnace = danger.find(stage => stage.id === 'furnace')!;
const expected = [
  { id: 'e1', order: 1, archetype: 'burstSac', hp: 63, position: { x: 0, z: 5.4 } },
  { id: 'e2', order: 2, archetype: 'rambeast', hp: 168, position: { x: -1.8, z: 6 } },
  { id: 'e3', order: 3, archetype: 'pouncer', hp: 109, position: { x: 1.6, z: 5.6 } },
  { id: 'e4', order: 4, archetype: 'remnant', hp: 66, position: { x: 0, z: 8.1 } },
];

function nearbyPairs(enemies: readonly EnemySetup[]) {
  return enemies.flatMap((a, i) => enemies.slice(i + 1)
    .filter(b => planarDistance(a.position, b.position) <= 3)
    .map(b => `${a.id}/${b.id}`));
}

function storage(raw: string) {
  const data = new Map([[RUN_SAVE_KEY, raw]]);
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => data.set(key, value) };
}

describe('소각로 Plan C 초기 배치', () => {
  it('좌표, 순서, 기본 체력, 초기 인접 관계와 배치 유효성을 보존한다', () => {
    expect(furnace.enemies).toEqual(expected);
    expect(furnace.enemies.reduce((sum, enemy) => sum + enemy.hp, 0)).toBe(406);
    expect(furnace.enemies.every(enemy => validPlacement(furnace.arena, furnace.enemies, enemy))).toBe(true);
    const mean = furnace.enemies.reduce((sum, enemy) => sum + Math.hypot(enemy.position.x, enemy.position.z), 0) / expected.length;
    expect(mean).toBeCloseTo(6.40, 2);
    expect(nearbyPairs(furnace.enemies)).toEqual(['e1/e2', 'e1/e3', 'e1/e4', 'e2/e4', 'e3/e4']);
    expect(nearbyPairs(furnace.enemies)).toEqual(nearbyPairs(legacyEncounterLayout(furnace).enemies));
  });

  it.each([[preChange.seed, 4], ['소지-실전-2', 6]] as const)('고정 시드 %s의 1-%i에서 순서와 식별자를 유지한다', (seed, slot) => {
    const schedule = generateFloor(seed, 1);
    const encounter = schedule[slot - 1]!;
    expect(encounter.id).toBe(`encounter-${slot}`);
    expect(encounter.kind).toBe('danger');
    expect(encounter.stage.id).toBe('furnace');
    expect(encounter.stage.enemies).toEqual(expected.map(enemy => ({ ...enemy, floor: 1, id: `${encounter.id}-${enemy.id}` })));
    expect(encounter.stage.enemies.every(enemy => validPlacement(encounter.stage.arena, encounter.stage.enemies, enemy))).toBe(true);
    const previous = generateFloor(seed, 1, false);
    expect(schedule.map(e => ({ ...e, stage: legacyEncounterLayout(e.stage) }))).toEqual(previous);
  });

  it('변경 전 무행동 저장을 그대로 재구성하고 신규 저장은 Plan C로 재구성한다', () => {
    expect(preChange.log).toEqual([]);
    expect(preChange.schedule[3]!.stage.enemies.map(enemy => enemy.position.z)).toEqual([4, 4.6, 4.5, 6]);
    const oldStorage = storage(JSON.stringify(preChange));
    const restored = readRun(oldStorage)!;
    expect(restored).toEqual(preChange);
    expect(writeRun(restored, oldStorage)).toBe(true);
    expect(readRun(oldStorage)).toEqual(preChange);

    const current = createRun(preChange.seed, 'LOCAL', '신규-작전');
    expect(current.furnacePlanC).toBe(true);
    expect(current.schedule[3]!.stage.enemies.map(enemy => enemy.position.z)).toEqual([5.4, 6, 5.6, 8.1]);
    const newStorage = storage(JSON.stringify(current));
    expect(readRun(newStorage)).toEqual(current);
    expect(readRun(storage(JSON.stringify({ ...current, furnacePlanC: undefined })))).toBeNull();
    expect(readRun(storage(JSON.stringify({ ...preChange, furnacePlanC: true })))).toBeNull();
    expect(readRun(storage(JSON.stringify({ ...preChange, furnacePlanC: false })))).toBeNull();
    const tampered = structuredClone(preChange);
    tampered.schedule[3]!.stage.enemies[0]!.position.z = 5;
    expect(readRun(storage(JSON.stringify(tampered)))).toBeNull();
  });
});
