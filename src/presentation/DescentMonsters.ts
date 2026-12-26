import * as T from 'three';
import { flowerOpen } from '../prototype/descentBoss';
import type { LabEnemyVisual } from './LabArenaPresentation';

type Point = [number, number, number];
const sides = [-1, 1];
const tau = Math.PI * 2;
const smooth = T.MathUtils.smoothstep;
const surface = (color: number, emissive = 0) => new T.MeshStandardMaterial({
  color, emissive, roughness: .62, flatShading: true,
});
function node<P extends T.Object3D>(parent: T.Object3D, child: P, at: Point) {
  child.position.set(...at);
  parent.add(child);
  return child;
}
const group = (parent: T.Group, at: Point) => node(parent, new T.Group(), at);
function orb(parent: T.Group, material: T.Material, at: Point, scale: Point) {
  const mesh = node(parent, new T.Mesh(new T.IcosahedronGeometry(1, 1), material), at);
  mesh.scale.set(...scale);
  return mesh;
}
function tooth(parent: T.Group, material: T.Material, start: Point, end: Point, base: number, tip = .005) {
  const a = new T.Vector3(...start), b = new T.Vector3(...end);
  const mesh = node(parent, new T.Mesh(new T.CylinderGeometry(tip, base, a.distanceTo(b), 6), material), start);
  mesh.position.lerp(b, .5);
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize());
  return mesh;
}
function vein(parent: T.Group, material: T.Material, radius: number, ...points: Point[]) {
  const curve = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)));
  parent.add(new T.Mesh(new T.TubeGeometry(curve, 4 * points.length, radius, 5), material));
}
function ring(parent: T.Group, material: T.Material, at: Point, radius: number, tube: number) {
  return node(parent, new T.Mesh(new T.TorusGeometry(radius, tube, 7, 36), material), at);
}

interface Pose {
  enemy: LabEnemyVisual;
  action: string;
  actionTime: number;
  death: number | null;
  hurt: number;
}
type Animate = (pose: Pose, time: number, dt: number) => void;
const dark = 0x211a2a;

// 잎의 중륵을 따라 폭과 굽힘을 달리하여 끝이 뾰족한 꽃받침을 만든다.
function sepal(parent: T.Group, leaf: T.Material, edge: T.Material, light: T.Material) {
  const points: number[] = [], indices: number[] = [];
  for (let row = 0; row <= 10; row++) {
    const t = row / 10;
    const arch = Math.sin(t * Math.PI);
    const width = .08 * (1 - t) + .72 * arch ** .8;
    for (let col = -2; col <= 2; col++) {
      const x = col * width / 2;
      points.push(x, 1.55 * t, .29 * arch - .27 * t * t - x * x * .7);
      if (row && col > -2) {
        const i = row * 5 + col + 2;
        indices.push(i - 6, i - 5, i, i - 6, i, i - 1);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  parent.add(new T.Mesh(geometry, leaf));
  const path = (col: number): Point[] => Array.from({ length: 11 }, (_, row) => {
    const i = (row * 5 + col) * 3;
    return [points[i]!, points[i + 1]!, points[i + 2]!];
  });
  vein(parent, light, .045, ...path(2));
  for (const side of sides) {
    const rim = path(side > 0 ? 4 : 0);
    vein(parent, edge, .052, ...rim);
    for (const j of [3, 5, 7]) {
      const [x, y, z] = rim[j]!;
      tooth(parent, edge, [x, y, z], [x + side * .12, y + .21, z - .05], .075);
      vein(parent, light, .018, path(2)[j - 2]!, [x / 2, y - .16, z + .23], rim[j]!);
    }
  }
}

function hangingBloom(rig: T.Group, motion: boolean): Animate {
  const stem = surface(0x512639);
  const ruby = surface(0xb31135, 0x4b051e);
  ruby.side = T.DoubleSide;
  const gold = surface(0xffab65, 0x471803);
  const ivory = surface(0xffedb2, 0x743900);
  const pulse = surface(0xffed87, 0xff8511);
  const coal = surface(dark);
  const stalk = group(rig, [0, 4.67, -.85]);
  // 온실의 천장과 양쪽 벽에도 같은 덩굴이 뻗는다. 중앙의 사격선과 거리는 비워 둔다.
  for (const side of sides) {
    for (let i = 0; i < 3; i++) {
      const z = i * 3.5 - 3.45;
      const x = side * (4.53 + Math.sin(i * 4) * .4);
      vein(rig, stem, .23, [x, -.1, z], [x - .32 * side, 1.46, z + .61], [x, 3.2, z - .29],
        [x - .57 * side, 4.15, z + .33], [side * 1.9, 4.6, z - .6]);
      for (let j = 0; j < 4; j++) {
        const b: Point = [x - .17 * side, 2.26 + .55 * j, z + .37 * Math.cos(j)];
        const bud = orb(rig, j % 2 ? ruby : stem, b, [.32, .64, .34]);
        bud.rotation.z = -side * .45;
        orb(rig, j % 2 ? gold : ruby, [b[0] - side * .14, b[1] + .12, b[2] + .27], [.13, .24, .16]);
      }
    }
  }
  for (let i = 0; i < 7; i++) {
    const a = tau * i / 7;
    const x = Math.cos(a), z = Math.sin(a);
    vein(stalk, i % 3 ? stem : gold, i % 3 ? .16 : .09,
      [x * 1.8, .06, z], [x * .63, -.36, z * .45], [x * .33, -1, .24 + z * .35], [0, -2.4, .45]);
  }
  const crown = group(rig, [0, 2.18, 0]);
  orb(crown, stem, [0, 0, -.42], [1.15, 1.07, .91]);
  const heart = orb(crown, pulse, [0, 0, .41], [.65, .65, .52]);
  ring(crown, gold, [0, 0, .74], .47, .07);
  for (let i = 0; i < 15; i++) {
    const radial = group(crown, [0, 0, 0]);
    radial.rotation.z = tau * i / 15;
    const long = i % 3 === 0;
    tooth(radial, long ? gold : ruby, [0, .8, -.32], [.29, long ? 1.78 : 1.44, -.65], .26);
    tooth(radial, ivory, [0, .64, .39], [0, .31, .95], .1);
  }
  const leaves = Array.from({ length: 3 }, (_, i) => {
    const radial = group(crown, [0, 0, .18]);
    radial.rotation.z = tau * (i + .5) / 3;
    const leaf = group(radial, [0, .79, 0]);
    sepal(leaf, ruby, gold, pulse);
    leaf.rotation.x = 2.04;
    return leaf;
  });
  const roots = sides.flatMap(side => {
    vein(rig, stem, .17, [side * .4, 2.48, -1], [side * 1.89, 1.57, -.67], [side * 2.1, .21, .15], [side * 1.85, -.34, .67]);
    return Array.from({ length: 8 }, (_, i) => {
      const x = side * (1.95 - .16 * i + .21 * Math.cos(i));
      const root = group(rig, [x, 0, .43 + .68 * i]);
      tooth(root, stem, [0, 0, 0], [-.24 * side, .84, .23], .23);
      const barb = tooth(root, gold, [0, .14, 0], [-.18 * side, 1.07, .3], .12);
      orb(root, coal, [0, 0, 0], [.39, .16, .36]);
      return { root, barb, i };
    });
  });
  const wave = ring(crown, pulse, [0, 0, .91], 1, .055);
  let cancelled = false;
  let pulseAge = 1;
  return ({ enemy, action, actionTime, death, hurt }, time, dt) => {
    const f = enemy.flower;
    if (!f) return;
    const fall = smooth(death ?? 0, .08, .81);
    const blocked = f.loss >= f.threshold;
    if (blocked && !cancelled) pulseAge = 0;
    pulseAge += dt;
    cancelled = blocked;
    const shock = motion ? Math.sin(hurt * Math.PI) : 0;
    const attack = action === 'root' ? Math.sin(actionTime * Math.PI) : 0;
    stalk.scale.y = 1 - .91 * smooth(death ?? 0, 0, .54);
    crown.position.y = 2.18 - 1.5 * fall + (motion ? .055 * Math.sin(time * 2) : 0);
    crown.rotation.z = .46 * fall + .052 * shock;
    crown.rotation.x = -.24 - .18 * shock + .51 * fall;
    crown.position.z = -.25 * shock;
    crown.scale.setScalar(1.21 - .73 * fall);
    const open = flowerOpen(f);
    leaves.forEach((leaf, i) => {
      const exposed = open || (!f.openedAt && i < 3 - f.leaves);
      const angle = death !== null ? 2.57 : exposed ? -.87 : 2.04;
      leaf.rotation.x = motion ? T.MathUtils.damp(leaf.rotation.x, angle, 15, dt) : angle;
    });
    heart.scale.setScalar(.61 + (open ? .14 : 0) + .08 * shock + (motion ? .04 * Math.sin(time * 6) : 0));
    wave.visible = motion && pulseAge > .19 && pulseAge < .7;
    wave.scale.setScalar(Math.max(.05, (.7 - pulseAge) * 4));
    pulse.emissiveIntensity = (open ? 1.35 : .53) + shock * 2;
    const progress = (f.turn - 1) % 3;
    for (const { i, root, barb } of roots) {
      const up = progress === 2 || progress === 1 && i < 4;
      const returning = blocked && Math.abs(i - (7 - pulseAge * 24)) < 1.8;
      const height = attack * (i >= 4 ? 1.8 : .95) + (up && !blocked ? .38 : .03);
      root.scale.y = death !== null ? .03 : motion ? T.MathUtils.damp(root.scale.y, height, 18, dt) : height;
      barb.material = returning ? pulse : up && !blocked ? ivory : stem;
      if (returning && motion) root.scale.y = .42;
    }
  };
}

function listeningBeast(rig: T.Group, motion: boolean): Animate {
  const hide = surface(0x274059);
  const shell = surface(0x507b89);
  const dusk = surface(dark);
  const bone = surface(0xb1daf0);
  const teal = surface(0x51efdf, 0x02c4bc);
  const danger = surface(0xff7952, 0xfc3011);
  const iris = surface(0xffce71, 0xff8b2c);
  // 청음실의 암벽. 균열과 수직 바늘은 감각막보다 어둡게 유지한다.
  for (const side of sides) {
    for (let i = 0; i < 10; i++) {
      const x = side * (4.83 + .12 * Math.sin(i)), z = i - 3.95;
      const h = 2 + Math.cos(3.5 * i) * 1.6;
      const ridge = orb(rig, i % 2 ? hide : dusk, [x, h * .31, z], [.63, h * 1.28, 1.11]);
      ridge.rotation.z = side * .14;
      tooth(rig, shell, [x, 4.53, z], [x - side * .58, 3.43 - h * .31, z], .49);
      tooth(rig, hide, [x, .02, z], [x - side * .96, h * .82, z + .23], .63);
    }
  }
  const body = group(rig, [0, .93, 0]);
  orb(body, hide, [0, .38, -.3], [1.45, 1.19, 1.35]);
  orb(body, dusk, [0, .51, .91], [.74, .94, .57]);
  for (const side of sides) {
    for (let i = 0; i < 3; i++) {
      const x = side * (2.41 - i * .28), z = (i - 1) * 1.18;
      const knee: Point = [x, .53 - i * .21, z];
      tooth(rig, shell, [side * .74, 1.32, z * .6], knee, .42, .28);
      tooth(rig, bone, knee, [x + .25 * side, 0, z + .46], .26);
      tooth(rig, hide, knee, [x + .44 * side, 1.14 - i * .16, z - .18], .29);
      orb(body, iris, [side * (.24 + .18 * i), 1.02 - .14 * i, 1.37 - .04 * i], [.081, .112, .095]);
      tooth(body, bone, [side * .61, .36 - .24 * i, 1.13], [side * .25, -.07 - .24 * i, 1.72], .14);
    }
  }
  const throat = orb(body, teal, [0, .04, 1.33], [.33, .44, .25]);
  const organs = sides.map((side, index) => {
    const lobe = group(body, [side * 1.68, 1.07, .03]);
    lobe.rotation.z = -side * .44;
    lobe.scale.x = 1.12;
    lobe.rotation.y = -side * .2;
    lobe.rotation.x = -.23;
    const membrane = group(lobe, [0, 0, 0]);
    orb(membrane, dusk, [0, 0, 0], [1.04, 1.04, .34]);
    for (let i = 0; i < 5; i++) {
      ring(membrane, i ? i === 1 ? teal : shell : bone, [0, 0, .13 + i * .049], 1 - .158 * i, i ? .03 : .085);
    }
    for (let i = 0; i < 9; i++) {
      const spoke = group(lobe, [0, 0, 0]);
      spoke.rotation.z = i * tau / 9;
      tooth(spoke, shell, [0, .67, -.04], [side * .16, i ? 1.19 : 1.54, -.28], .23);
    }
    const dots = Array.from({ length: 6 }, (_, i) => {
      const a = (i - 2) * .84;
      const dot = group(membrane, [side * Math.cos(a) * .68, -Math.sin(a) * .68, .33]);
      ring(dot, bone, [0, 0, 0], .119, .024);
      const nucleus = orb(dot, iris, [0, 0, .025], [.102, .102, .099]);
      return { dot, nucleus, n: i * 2 + index };
    });
    const fissure = group(membrane, [0, 0, .48]);
    vein(fissure, danger, .044, [-.33, .89, 0], [.12, .38, 0], [-.15, .11, 0], [side * .12, -.42, 0], [-.14, -.85, 0]);
    vein(fissure, danger, .035, [.15, .34, 0], [.4, .48, 0], [.81, .37, 0]);
    return { lobe, membrane, dots, fissure, side };
  });
  const wave = ring(rig, danger, [0, .11, 0], .8, .062);
  wave.rotation.x = -Math.PI / 2;
  const dust = Array.from({ length: 40 }, (_, i) =>
    orb(rig, i % 4 ? shell : bone, [0, 0, 0], [.043, .066, .056]));
  return ({ enemy, death, action, actionTime, hurt }, time) => {
    const h = enemy.hearing;
    if (!h) return;
    const collapse = smooth(death ?? 0, .04, .62);
    const shock = motion ? Math.sin(hurt * Math.PI) : 0;
    const slam = action === 'slam' || action === 'overload' ? Math.sin(Math.PI * actionTime) : 0;
    const predicted = enemy.predictedShots ?? h.shots;
    const excess = predicted > h.limit || (action === 'overload' && actionTime < 1);
    const tension = h.turn % 2 === 0 ? 1 : 0;
    body.position.y = .93 - .41 * slam - .63 * collapse;
    body.rotation.x = -.14 * shock + .26 * slam;
    body.scale.y = 1 - .51 * collapse;
    throat.material = excess ? danger : teal;
    throat.scale.y = .44 + tension * .15 + shock * .18;
    wave.visible = motion && slam > 0;
    wave.scale.setScalar(.5 + actionTime * 6.8);
    wave.material = excess ? danger : teal;
    teal.emissiveIntensity = .5 + tension * .35 + shock + (motion ? .17 * Math.sin(time * (4 + h.shots)) : 0);
    for (const { lobe, membrane, dots, fissure, side } of organs) {
      lobe.scale.y = 1.56 * (1 - .78 * collapse);
      lobe.rotation.y = side * (-.2 + .11 * shock + 1.22 * collapse);
      lobe.position.x = side * (1.68 - 1.33 * collapse);
      membrane.scale.z = 1 + (motion ? .14 * Math.sin(time * 10) : 0) + .51 * shock - .83 * collapse;
      for (const { dot, nucleus, n } of dots) {
        dot.visible = n < h.limit;
        nucleus.visible = n < predicted;
        nucleus.material = n < h.shots ? iris : teal;
        nucleus.scale.setScalar(n < h.shots ? .105 : .064);
      }
      fissure.visible = excess;
    }
    dust.forEach((m, i) => {
      const t = (death ?? 0) - .35 - .14 * (i % 4);
      m.visible = motion && t > 0;
      if (m.visible) m.position.set((i % 2 ? 1 : -1) * (2 + Math.sin(i * 32) * 1.7), Math.max(0, 3.65 - 9.8 * t ** 2), 1.22 * Math.sin(i * 1.3));
    });
  };
}

// 격자·탄도·선택 고리는 일반 모형과 공유하고 사망 시점까지 판정 상태만 읽는다.
export function createDescentMonster(rig: T.Group, flower: boolean) {
  const motion = typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const accent = flower ? 0xff284c : 0x53e2ff;
  node(rig, new T.PointLight(accent, 46, 10), [0, 2.3, -2.32]);
  node(rig, new T.PointLight(flower ? 0xffb975 : 0x99ceff, 10, 9), [1, 3.3, 2.12]);
  return flower ? hangingBloom(rig, motion) : listeningBeast(rig, motion);
}
