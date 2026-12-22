import { Mesh, PerspectiveCamera, RingGeometry, Vector3 } from 'three';
import { expect, it } from 'vitest';
import { LabArenaPresentation, type LabEnemyVisual } from './LabArenaPresentation';
import { floorDepth, floorFront, RangeLines, tileDepth } from './RangeLines';

it('사격선과 매 칸이 바닥 안에 있고 선택을 바꿔도 같은 도색을 재사용한다', () => {
  const lines = new RangeLines();
  const [ruler, solid, dashed] = lines.root.children;
  const positions = (ruler as Mesh).geometry.getAttribute('position');
  const depths = [];
  for (let i = 0; i < positions.count; i += 6) {
    // 가로선을 이루는 두 삼각형만 세고 양 끝의 숫자는 건너뛴다.
    if (positions.getX(i) * positions.getX(i + 2) > 0) continue;
    depths.push((positions.getZ(i) + positions.getZ(i + 1)) / 2);
  }
  expect(depths.length).toBeGreaterThan(12);
  for (const [tile, z] of depths.entries()) {
    expect(z).toBeCloseTo(tileDepth(tile), 5);
    expect(z).toBeLessThan(floorFront);
    expect(z).toBeGreaterThan(floorFront - floorDepth);
    if (tile) expect(depths[tile - 1]! - z).toBeCloseTo(tileDepth(0) - tileDepth(1), 5);
  }
  for (let i = 0; i < 10; i++) {
    lines.select(new Vector3(1, 0, tileDepth(4)), 1, new Vector3(1, 0, tileDepth(1)));
    expect(solid!.position.z).toBe(tileDepth(4));
    expect(dashed!.position.z).toBe(tileDepth(1));
    lines.select();
    expect(ruler!.visible).toBe(true);
    expect(solid!.visible || dashed!.visible).toBe(false);
    expect(lines.root.children).toHaveLength(3);
  }
});

it('밀집한 보스와 호위가 움직이고 죽거나 화면을 회전해도 선택 링이 제 거리에 놓인다', () => {
  const scene = new LabArenaPresentation();
  const camera = new PerspectiveCamera(43, 2);
  camera.position.set(0, 4.3, 7.6);
  camera.lookAt(0, -.08, -4);
  const targets: LabEnemyVisual[] = ['0', '1', '2', '3', '4'].map((id, i) => ({
    id, archetype: i ? 'remnant' : 'colossus', hp: 80, maxHp: 80,
    x: 0, z: 0, grid: { tile: i ? 7 : 4 },
  }));
  const anchors = () => {
    const points: Vector3[] = [];
    scene.root.traverse(o => {
      if (o instanceof Mesh && o.geometry instanceof RingGeometry) points.push(o.parent!.position);
    });
    return points;
  };
  scene.sync(targets, null);
  for (const aspect of [2, .8, 2]) {
    camera.aspect = aspect;
    scene.resize(camera);
    scene.sync(targets, '0');
    scene.tick(.5);
    expect(anchors().map(p => p.z)).toEqual(targets.map(e => tileDepth(e.grid!.tile)));
    expect(new Set(anchors().map(p => p.x)).size).toBe(5);
  }
  targets[0]!.grid!.tile = 0;
  targets[4]!.hp = 0;
  scene.sync(targets, '0');
  scene.tick(.1);
  expect(anchors()[0]!.z).toBeGreaterThan(tileDepth(4));
  expect(anchors()[0]!.z).toBeLessThan(tileDepth(0));
  scene.tick(.5);
  expect(anchors()).toHaveLength(4);
  expect(anchors()[0]!.z).toBeCloseTo(tileDepth(0));
  scene.reset();
  expect(anchors()).toEqual([]);
});
