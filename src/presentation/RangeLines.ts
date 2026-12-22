import * as THREE from 'three';

export const floorY = -.68;
export const floorHalfWidth = 5;
export const floorDepth = 9.8;
export const floorFront = 1.35;
const lastLine = 13;
const apron = .48;

// 앞뒤로 페인트 여백을 둔다. 생존 수, 소환 위치, 화면 크기에 따라 간격을 바꾸지 않는다.
export const tileDepth = (tile: number) =>
  floorFront - apron - tile * (floorDepth - 2 * apron) / lastLine;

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
  function mesh() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  }
  return { rect, mesh };
}

function ruler() {
  const { rect, mesh } = paint();
  for (let n = 0; n <= lastLine; n++) {
    const z = tileDepth(n);
    const major = n % 5 === 0;
    const color = n === 0 ? 0xe7be72 : major ? 0xacc0b9 : 0x839898;
    // 원근에 따른 축소를 보상하되 선의 중심은 항상 동일한 깊이에 둔다.
    const width = (1 + n * .19) * (n === 0 ? .09 : major ? .048 : .027);
    rect(0, z, major ? 7.7 : 9.68, width, color);
    if (!major) continue;
    // 가장자리 숫자 0, 5, 10은 작은 스텐실로 그린다. 폰트·텍스처를 로드할 필요가 없다.
    for (const side of [-1, 1]) {
      const x = side * 4.37;
      const ink = n ? 0xd3dfcf : color;
      const digit = x + (n === 10 ? .13 : 0);
      const h = .48 + n * .033;
      for (const sign of [-1, 1]) {
        rect(digit, z + sign * h / 2, .33, h * .16, ink);
        if (n !== 5 || sign === 1) rect(digit + .122 * sign, z + h / 4, .09, h / 2, ink);
        if (n !== 5) rect(digit + .122 * sign, z - h / 4, .09, h / 2, ink);
      }
      if (n === 5) {
        rect(digit - .122, z - h / 4, .09, h / 2, ink);
        rect(digit, z, .33, h * .16, ink);
      }
      if (n === 10) {
        rect(x - .2, z, .09, h * 1.16, ink);
        rect(x - .26, z - .39 * h, .11, .13, ink);
      }
    }
  }
  const result = mesh();
  result.position.y = floorY + .004;
  return result;
}

export const selectionColor = 0xc6ff65;
function accent(dashed: boolean) {
  const { rect, mesh } = paint();
  if (dashed) {
    for (let i = -3; i <= 3; i++) rect(i * .29, 0, .19, .18, 0x6dfffa);
  } else {
    rect(0, 0, 2, .12, selectionColor);
  }
  const result = mesh();
  result.visible = false;
  return result;
}

export class RangeLines {
  readonly root = new THREE.Group();
  private readonly solid = accent(false);
  private readonly dashed = accent(true);

  constructor() {
    this.root.add(ruler(), this.solid, this.dashed);
    this.root.visible = false;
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
