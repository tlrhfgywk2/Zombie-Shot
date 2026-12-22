import * as THREE from 'three';

export const floorY = -.68;
export const floorHalfWidth = 5;
export const floorDepth = 9.8;
export const floorFront = 1.35;
export const baseLines = 13;
const apron = .48;

// 앞뒤로 페인트 여백을 둔다. 생존 수, 소환 위치, 화면 크기에 따라 간격을 바꾸지 않는다.
export const tileDepth = (tile: number) =>
  floorFront - apron - tile * (floorDepth - 2 * apron) / baseLines;

// 같은 높이의 직사각형을 하나의 메시로 묶는다. 깊이 검사를 유지해 감염체가 도색을 가린다.
function paint() {
  const positions: number[] = [], colors: number[] = [];
  const rect = (x: number, z: number, w: number, d: number, color: number) => {
    const rgb = new THREE.Color(color);
    for (const corner of [0, 2, 3, 0, 3, 1]) {
      positions.push(x + (corner & 1 ? .5 : -.5) * w, 0, z + (corner & 2 ? .5 : -.5) * d);
      colors.push(rgb.r, rgb.g, rgb.b);
    }
  };
  function geometry() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    return geometry;
  }
  return { rect, geometry };
}

// 위·가운데·아래·왼쪽 위·오른쪽 위·왼쪽 아래·오른쪽 아래 획.
const stencil = ['acdefg', 'eg', 'abcef', 'abceg', 'bdeg', 'abcdg', 'abcdfg', 'aeg', 'abcdefg', 'abcdeg'];

function ruler(lastLine: number) {
  const { rect, geometry } = paint();
  for (let n = 0; n <= lastLine; n++) {
    const z = tileDepth(n);
    const major = n % 5 === 0;
    const color = n === 0 ? 0xe7be72 : major ? 0xacc0b9 : 0x839898;
    // 원근에 따른 축소를 보상하되 선의 중심은 항상 동일한 깊이에 둔다.
    const width = Math.min(6, 1 + n * .19) * (n === 0 ? .09 : major ? .048 : .027);
    rect(0, z, major ? 7.7 : 9.68, width, color);
    if (!major) continue;
    // 5칸마다 가장자리 숫자를 그린다. 먼 증원에도 선 간격은 고정한다.
    const digits = String(n);
    const w = Math.min(.33, .84 / digits.length);
    const h = Math.min(.98, .48 + n * .033);
    for (const side of [-1, 1]) {
      const ink = n ? 0xd3dfcf : color;
      for (let i = 0; i < digits.length; i++) {
        const x = side * 4.37 + (i - (digits.length - 1) / 2) * w * 1.26;
        const strokes = stencil[Number(digits[i])]!;
        for (const [j, stroke] of [...'abc'].entries()) {
          if (strokes.includes(stroke)) rect(x, z + (j - 1) * h / 2, w, h * .16, ink);
        }
        for (const [j, stroke] of [...'defg'].entries()) {
          if (strokes.includes(stroke)) rect(x + (j % 2 ? 1 : -1) * .37 * w, z + (j < 2 ? -1 : 1) * h / 4, .27 * w, h / 2, ink);
        }
      }
    }
  }
  return geometry();
}

export const selectionColor = 0xc6ff65;
function accent(dashed: boolean) {
  const { rect, geometry } = paint();
  if (dashed) {
    for (let i = -3; i <= 3; i++) rect(i * .29, 0, .19, .18, 0x6dfffa);
  } else {
    rect(0, 0, 2, .12, selectionColor);
  }
  const result = new THREE.Mesh(geometry(), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  result.visible = false;
  return result;
}

export class RangeLines {
  readonly root = new THREE.Group();
  private readonly paint = new THREE.Mesh(ruler(baseLines), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  private lastLine = baseLines;
  private readonly solid = accent(false);
  private readonly dashed = accent(true);

  constructor() {
    this.paint.position.y = floorY + .004;
    this.root.add(this.paint, this.solid, this.dashed);
    this.root.visible = false;
  }

  setExtent(last: number) {
    if (last === this.lastLine) return;
    this.lastLine = last;
    this.paint.geometry.dispose();
    this.paint.geometry = ruler(last);
  }

  follow(position: THREE.Vector3) {
    this.solid.position.set(position.x, floorY + .012, position.z);
  }

  select(position?: THREE.Vector3, radius = 0, landing?: THREE.Vector3) {
    this.solid.visible = !!position;
    this.dashed.visible = !!landing;
    if (!position) return;
    const length = Math.max(.88, radius + .43);
    this.follow(position);
    this.solid.scale.set(length, 1, 1 + Math.max(0, -position.z) * .12);
    if (landing) {
      this.dashed.position.set(landing.x, floorY + .012, landing.z);
      this.dashed.scale.set(length, 1, 1 + Math.max(0, -landing.z) * .12);
    }
  }
}
