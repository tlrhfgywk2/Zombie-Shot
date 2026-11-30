import * as THREE from 'three';
import type { Archetype } from '../prototype/labArena';
import { createZombieModel } from './SceneModels';

type Point = [number, number, number];

const palettes: Record<Archetype, [number, number, number]> = {
  remnant: [0x50654e, 0xbba47b, 0xbde85b],
  pouncer: [0x75574c, 0xd39d72, 0xffac59],
  rambeast: [0x51616b, 0xbabcb1, 0x71e0ea],
  burstSac: [0x724144, 0xe48262, 0xffba46],
  artillery: [0x374f50, 0x9aab7a, 0xb6f479],
  broodmother: [0x493f58, 0xb79498, 0xffaa96],
  colossus: [0x3f4a4c, 0xc8c3a3, 0xe39e52],
};

export function createLabMonster(kind: Archetype, offspring: boolean) {
  const rig = new THREE.Group();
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
  if (kind === 'remnant') {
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
  const bodyScale = offspring ? .69 : kind === 'colossus' ? 1.24 : 1;
  rig.scale.setScalar(bodyScale);
  const root = new THREE.Group();
  root.add(rig);
  return {
    root, rig, limbs, plates, organ, aimHeight: aimHeight * bodyScale, radius: radius * bodyScale, bodyScale,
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
      root.removeFromParent();
    },
  };
}
