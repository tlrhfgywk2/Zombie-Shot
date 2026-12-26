import { createDescentMonster } from './DescentMonsters';
import { isDescentBoss } from '../prototype/descentBoss';
import { isAdult } from '../prototype/metamorphosis';
import * as THREE from 'three';
import type { Archetype } from '../prototype/labArena';
import { createZombieModel } from './SceneModels';

type Point = [number, number, number];

const palettes: Record<Archetype, [number, number, number]> = {
  bloomLord: [0x6d1937, 0xff985a, 0xffcd61],
  listener: [0x244373, 0x8ac5ed, 0x58ffde],
  remnant: [0x50654e, 0xbba47b, 0xbde85b],
  pouncer: [0x75574c, 0xd39d72, 0xffac59],
  rambeast: [0x51616b, 0xbabcb1, 0x71e0ea],
  burstSac: [0x724144, 0xe48262, 0xffba46],
  artillery: [0x374f50, 0x9aab7a, 0xb6f479],
  bloomer: [0x67323e, 0xd67b86, 0xffcf4c],
  cocoon: [0x285049, 0x82a991, 0x94ffb7],
  dustwing: [0x97602e, 0xf9d486, 0xffb832],
  resonator: [0x374564, 0x9884cf, 0xf89eff],
  bloodsucker: [0x592a34, 0xf4dabb, 0xff343e],
  skydancer: [0x294b78, 0xa7def8, 0x60efff],
  galeWing: [0x175355, 0x4aa68d, 0xa5ffbb],
  stinger: [0x463553, 0xc1633e, 0xffed69],
  broodmother: [0x493f58, 0xb79498, 0xffaa96],
  colossus: [0x3f4a4c, 0xc8c3a3, 0xe39e52],
};

export function createLabMonster(kind: Archetype, offspring: boolean, root = new THREE.Group()) {
  const rig = new THREE.Group();
  const petals: THREE.Group[] = [];
  const wings: THREE.Group[] = [];
  const spikes: THREE.Mesh[] = [];
  const cracks: THREE.Mesh[] = [];
  const sensors: THREE.Mesh[] = [];
  const limbs: THREE.Group[] = [];
  const plates: THREE.Mesh[] = [];
  const [skinColor, boneColor, organColor] = palettes[kind];
  const skin = new THREE.MeshStandardMaterial({ color: skinColor, roughness: .81, flatShading: true });
  const joint = new THREE.MeshStandardMaterial({ color: 0x333439, roughness: .9, flatShading: true });
  const bone = new THREE.MeshStandardMaterial({ color: boneColor, roughness: .6, flatShading: true });
  const organ = new THREE.MeshStandardMaterial({ color: organColor, emissive: organColor, emissiveIntensity: .32, roughness: .53 });
  const eye = new THREE.MeshBasicMaterial({ color: organColor });
  const round = new THREE.IcosahedronGeometry(1, 1);
  const cube = new THREE.BoxGeometry();
  const materials = [skin, joint, bone, organ, eye];
  const geometries = new Set<THREE.BufferGeometry>([round, cube]);

  function part(geometry: THREE.BufferGeometry, material: THREE.Material, position: Point, scale: Point, parent = rig) {
    geometries.add(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function oval(position: Point, scale: Point, material: THREE.Material = skin, parent = rig) {
    return part(round, material, position, scale, parent);
  }
  function strut(from: Point, to: Point, startRadius: number, endRadius: number, material: THREE.Material, parent = rig) {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const axis = end.clone().sub(start);
    const segment = part(new THREE.CylinderGeometry(endRadius, startRadius, axis.length(), 6), material, from, [1, 1, 1], parent);
    segment.position.lerp(end, .5);
    segment.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.normalize());
    return segment;
  }
  function legs(rows: number[], width: number, reach: number, hip: number, thickness: number, kneeLift = 0) {
    for (const [index, z] of rows.entries()) for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      rig.add(pivot);
      limbs.push(pivot);
      pivot.position.set(side * width, hip, z);
      const sweep = index % 2 === 0 ? .19 : -.18;
      const knee: Point = [side * reach * .7, kneeLift - hip * .32, sweep];
      const foot: Point = [side * reach, .04 - hip, sweep + .12];
      strut([0, 0, 0], knee, thickness, thickness * .7, skin, pivot);
      oval(knee, [thickness, thickness, thickness], bone, pivot);
      strut(knee, foot, thickness * .7, thickness * .28, joint, pivot);
      oval(foot, [thickness * .8, .07, thickness * 1.3], bone, pivot);
    }
  }
  function face(y: number, z: number, width: number) {
    oval([0, y, z], [width, width * .7, width * .88], skin);
    for (const side of [-1, 1]) {
      oval([side * width * .59, y + width * .13, z + width * .7], [width * .17, .045, .05], eye);
    }
  }
  function carapace(position: Point, size: Point, slope: number) {
    const plate = part(cube, bone, position, size);
    plate.rotation.z = slope;
    plates.push(plate);
    return plate;
  }
  let aimHeight = 1;
  let radius = .68;
  let animate: ReturnType<typeof createDescentMonster> | undefined;
  if (isDescentBoss(kind)) {
    const flower = kind === 'bloomLord';
    animate = createDescentMonster(rig, flower);
    aimHeight = flower ? 2.18 : 1.42;
    radius = flower ? 1.54 : 2.25;
  } else if (kind === 'remnant') {
    const zombie = createZombieModel();
    if (offspring) (zombie.torso.material as THREE.MeshStandardMaterial).color.setHex(0x879376);
    zombie.root.scale.setScalar(.7);
    zombie.root.position.y = .94;
    rig.add(zombie.root);
    limbs.push(zombie.leftLeg, zombie.rightLeg);
    aimHeight = 1.49;
    radius = .51;
  } else if (kind === 'pouncer') {
    oval([0, .64, -.17], [.35, .29, .88]);
    oval([0, .67, -.71], [.39, .37, .46]);
    legs([-.6, .47], .19, .46, .63, .14);
    face(.61, .72, .3);
    strut([0, .74, -.8], [0, .97, -1.44], .14, .025, skin);
    for (const z of [-.48, -.18, .12]) strut([0, .88, z], [0, 1.08, z - .16], .10, .015, bone);
    aimHeight = .7;
  } else if (kind === 'rambeast') {
    oval([0, .92, -.33], [.57, .53, .9]);
    oval([0, 1.13, .4], [.73, .7, .65]);
    legs([-.57, .48], .32, .39, .9, .22);
    face(.92, .94, .52);
    carapace([0, 1.1, 1.25], [.85, .56, .22], 0).rotation.x = -.33;
    for (const side of [-1, 1]) carapace([side * .46, 1.55, .45], [.42, .19, .78], -side * .38);
    radius = .89;
  } else if (kind === 'burstSac') {
    oval([0, .91, 0], [.65, .79, .61], organ);
    for (const side of [-1, 1]) {
      oval([side * .44, .78, .03], [.29, .61, .44], skin);
      oval([side * .29, 1.36, .19], [.18, .29, .19], bone);
    }
    legs([-.27, .30], .26, .33, .48, .13);
    face(.5, .5, .25);
    aimHeight = .96;
  } else if (kind === 'artillery') {
    oval([0, .49, -.05], [.65, .47, .77]);
    legs([-.42, .39], .37, .45, .49, .18);
    // Flared open muzzle pointing upward and toward the player.
    const funnel = new THREE.Group();
    funnel.position.set(0, .7, .13);
    funnel.rotation.x = .58;
    rig.add(funnel);
    strut([0, -.17, 0], [0, .94, 0], .21, .54, bone, funnel);
    part(new THREE.CylinderGeometry(.465, .465, .024, 12), joint, [0, .956, 0], [1, 1, 1], funnel);
    oval([0, .974, 0], [.24, .02, .24], organ, funnel);
    for (const side of [-1, 1]) oval([side * .52, .63, -.08], [.22, .26, .39], organ);
    aimHeight = 1.08;
    radius = .90;
  } else if (kind === 'bloomer') {
    legs([-.32, .3], .24, .48, .65, .14);
    oval([0, .73, 0], [.62, .59, .58]);
    aimHeight = 1.16;
    radius = .94;
    // 방사상 꽃잎의 경첩을 각각 돌려 발광 핵을 드러낸다.
    oval([0, 1.14, .33], [.42, .42, .4], organ);
    for (let i = 0; i < 9; i++) {
      const axis = new THREE.Group();
      axis.position.set(0, 1.14, .3);
      axis.rotation.z = i * 2 * Math.PI / 9;
      rig.add(axis);
      const petal = new THREE.Group();
      petal.position.y = .28;
      axis.add(petal);
      oval([0, .39, 0], [.23, .55, .14], bone, petal);
      oval([0, .45, .09], [.13, .38, .08], skin, petal);
      strut([0, .72, 0], [0, 1.01, 0], .11, .008, organ, petal);
      petals.push(petal);
    }
  } else if (kind === 'cocoon') {
    aimHeight = 1.07;
    radius = .82;
    oval([0, .23, 0], [.75, .26, .65], joint);
    oval([0, 1, 0], [.65, 1, .59]);
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * i / 4;
      const shell = new THREE.Group();
      shell.rotation.y = a;
      rig.add(shell);
      const scale = oval([0, 1.05, .38], [.29, .97, .28], i % 2 ? skin : bone, shell);
      scale.rotation.z = .17;
      strut([0, .13, .62], [.1, .68, .6], .13, .018, bone, shell);
      strut([0, 1.64, .41], [.1, 2.1, .2], .12, .01, bone, shell);
      if (i % 2) continue;
      const line: Point[] = [[.08, 1.84, .56], [-.07, 1.38, .68], [.08, 1.19, .68], [-.11, .83, .68], [.07, .44, .61]];
      for (let j = 1; j < line.length; j++) {
        cracks.push(strut(line[j - 1]!, line[j]!, .035, .026, eye, shell));
      }
    }
  } else if (isAdult(kind)) {
    const dust = kind === 'dustwing', sky = kind === 'skydancer', gale = kind === 'galeWing';
    const sting = kind === 'stinger', drain = kind === 'bloodsucker';
    const height = sting ? .78 : drain ? 1.27 : 1.04;
    aimHeight = height;
    radius = gale || dust ? 1.12 : .86;
    legs([-.29, .25], .18, drain ? .37 : .52, height - .13, sting ? .16 : .095, .26);
    oval([0, height, 0], [.43, .46, .62]);
    oval([0, height + .05, -.46], [.33, .33, .58], bone);
    face(height, .52, .34);
    oval([0, height + .33, .26], [.2, .16, .23], organ);
    for (const side of [-1, 1]) {
      strut([side * .12, height + .11, .62], [side * .37, height + .57, .85], .045, .012, bone);
      const wing = new THREE.Group();
      wing.position.set(side * .25, height + .16, -.05);
      rig.add(wing);
      wings.push(wing);
      if (dust || sky || gale) {
        const blades = gale ? 5 : 2;
        for (let j = 0; j < blades; j++) {
          const angle = (gale ? -.45 + j * .33 : sky ? .54 + j * .57 : -.14 + j * .74);
          const length = gale ? 1.15 + j * .068 : sky ? 1.31 : j ? 1.22 : .86;
          const vx = side * Math.cos(angle), vy = Math.sin(angle);
          const vane = oval([vx * length * .55, vy * length * .55, -.16 * j],
            [length * .59, gale ? .125 : sky ? .17 : .42, .108], j % 2 ? bone : skin, wing);
          vane.rotation.z = side * angle;
          strut([0, 0, .04 - .16 * j], [vx * length, vy * length, .08 - .16 * j], .056, .018, organ, wing);
          if (dust) for (let k = 0; k < 3; k++) {
            oval([vx * (.39 + k * .24), vy * (.39 + k * .24) + .15, .12 - .16 * j], [.085, .095, .06], eye, wing);
          }
        }
      } else if (drain) {
        oval([side * .26, .12, 0], [.28, .61, .34], organ, wing);
        strut([side * .18, height, .71], [side * .07, height - .76, 1.12], .09, .011, bone);
        strut([0, 0, -.14], [side * .77, .85, -.4], .18, .01, bone, wing);
      } else if (sting) {
        oval([side * .27, .17, .01], [.31, .36, .38], bone, wing);
        oval([side * .28, .29, .29], [.18, .18, .15], joint, wing);
        spikes.push(strut([side * .27, .28, .26], [side * .53, 1.27, .59], .16, .006, eye, wing));
      } else {
        // 감응체 턱의 감각판은 실제 발사한 공격탄에만 반응한다.
        for (let i = 0; i < 3; i++) {
          const fin = oval([side * (.17 + i * .12), height - .22, .72 - i * .11], [.055, .26, .08], eye);
          fin.rotation.z = -side * (.55 + i * .18);
          sensors[2 * i + (side > 0 ? 1 : 0)] = fin;
        }
        // 감응체의 공명 고리
        for (let j = 0; j < 2; j++) {
          const ring = part(new THREE.TorusGeometry(.39 - j * .16, .056, 6, 18), j ? organ : bone,
            [side * .46, .35, 0], [1, 1.35, 1], wing);
          ring.rotation.z = -side * .48;
        }
        oval([side * .46, .35, 0], [.1, .13, .12], eye, wing);
      }
    }
  } else if (kind === 'broodmother') {
    oval([0, 1.29, -.3], [.63, .72, .91]);
    oval([0, 1.25, .46], [.46, .41, .59]);
    legs([-.67, -.11, .47], .36, .79, 1.3, .14, .56);
    for (const [x, z] of [[-.4, -.46], [.39, -.46], [0, -.83]] as const) {
      oval([x, .91, z], [.26, .43, .27], bone);
      oval([x, .8, z + .17], [.16, .19, .12], organ);
    }
    face(1.08, .89, .3);
    aimHeight = 1.37;
    radius = 1.28;
  } else {
    oval([0, 1.53, -.16], [1.19, .79, 1.42]);
    oval([0, 1.67, .62], [1.04, .82, .81]);
    legs([-.9, -.04, .78], .69, .63, 1.47, .32, .15);
    for (const z of [-.88, -.16, .56]) for (const side of [-1, 1]) {
      carapace([side * .78, 2.01, z], [.78, .35, .58], -side * .42);
    }
    carapace([0, 2.41, -.03], [.7, .35, 1.48], .02);
    face(1.48, 1.31, .6);
    carapace([0, 1.82, 1.52], [.88, .35, .48], 0);
    aimHeight = 1.74;
    radius = 1.51;
  }
  if (kind === 'skydancer') {
    const shadow = new THREE.MeshBasicMaterial({ color: 0x0a1721, transparent: true, opacity: .58, depthWrite: false });
    oval([0, .004, 0], [.89, .008, .59], shadow, root);
  }
  const bodyScale = offspring ? .69 : kind === 'colossus' ? 1.24 : 1;
  rig.scale.setScalar(bodyScale);
  root.add(rig);
  return {
    root, rig, animate, sensors, petals, wings, cracks, spikes, limbs, plates, organ, aimHeight: aimHeight * bodyScale, radius: radius * bodyScale, bodyScale,
    dispose() {
      // Remnants also own the geometry/materials produced by the existing zombie model.
      const ownedMaterials = new Set<THREE.Material>(materials);
      root.traverse(node => {
        if (!(node instanceof THREE.Mesh)) return;
        geometries.add(node.geometry);
        for (const mat of Array.isArray(node.material) ? node.material : [node.material]) ownedMaterials.add(mat);
      });
      geometries.forEach(item => item.dispose());
      ownedMaterials.forEach(item => item.dispose());
      root.clear();
      root.removeFromParent();
    },
  };
}
