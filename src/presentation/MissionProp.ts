import * as THREE from 'three';
import type { MissionKind } from '../prototype/combatMission';

export interface MissionVisual {
  id: string;
  kind: MissionKind;
  selectable: boolean;
  webIntact?: boolean;
  markedId?: string;
}

export function createMissionProp(kind: MissionKind) {
  const root = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0x35494b, metalness: .55, roughness: .48 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xbd945c, metalness: .45, roughness: .44 });
  const light = new THREE.MeshBasicMaterial({ color: kind === 'device' ? 0xff9861 : 0x9ef5e6 });
  const part = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    root.add(mesh);
    return mesh;
  };
  let web: THREE.Mesh | undefined;
  if (kind === 'rescue') {
    part(new THREE.CapsuleGeometry(.22, .43, 4, 12), brass, 0, .61, 0);
    part(new THREE.SphereGeometry(.21, 12, 8), steel, 0, 1.23, 0);
    part(new THREE.BoxGeometry(.24, .08, .04), light, 0, 1.24, .2);
    web = part(new THREE.IcosahedronGeometry(1, 1),
      new THREE.MeshBasicMaterial({ color: 0xe2e4c9, wireframe: true }), 0, .85, 0);
    web.scale.set(.55, .85, .47);
  } else if (kind === 'cache') {
    part(new THREE.BoxGeometry(1.35, .75, .82), steel, 0, .4, 0);
    part(new THREE.BoxGeometry(1.43, .15, .9), brass, 0, .84, 0);
    for (const x of [-.44, .44]) part(new THREE.BoxGeometry(.095, .76, .85), brass, x, .4, 0);
    part(new THREE.BoxGeometry(.28, .25, .08), light, 0, .64, .45);
  } else if (kind === 'device') {
    part(new THREE.CylinderGeometry(.46, .57, .20, 12), steel, 0, .12, 0);
    part(new THREE.CylinderGeometry(.18, .26, 1.05, 12), brass, 0, .73, 0);
    for (const y of [.48, .74, 1]) part(new THREE.TorusGeometry(.30, .052, 8, 24), light, 0, y, 0).rotation.x = Math.PI / 2;
    part(new THREE.OctahedronGeometry(.23), light, 0, 1.44, 0);
  } else {
    part(new THREE.OctahedronGeometry(.22), light, 0, .14, 0);
  }
  const ring = part(new THREE.RingGeometry(.76, .83, 40),
    new THREE.MeshBasicMaterial({ color: 0xc6ff65, side: THREE.DoubleSide }), 0, .025, 0);
  ring.rotation.x = -Math.PI / 2;
  return { root, ring, web, dispose() {
    root.removeFromParent();
    root.traverse(node => {
      if (!(node instanceof THREE.Mesh)) return;
      node.geometry.dispose();
      if (![steel, brass, light].includes(node.material)) node.material.dispose();
    });
    for (const material of [steel, brass, light]) material.dispose();
  } };
}
