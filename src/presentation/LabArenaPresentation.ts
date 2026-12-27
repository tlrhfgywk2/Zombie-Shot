import type { Flower, Hearing } from '../prototype/descentBoss';
import { FORM_TUNING as F, isAdult, type Flight } from '../prototype/metamorphosis';
import * as THREE from 'three';
import type { Archetype, Arena } from '../prototype/labArena';
import { RangeLines, baseLines, floorY, floorDepth, floorFront, floorHalfWidth, tileDepth, selectionColor } from './RangeLines';
import { FinalScene } from './FinalScene';
import type { BossState } from '../prototype/finalBoss';
import { createLabMonster } from './LabMonsters';
import { MAX_TILE, type Decoy, type ThrowableKind } from '../prototype/throwables';

export interface LabEnemyVisual {
  id: string;
  archetype: Archetype;
  x: number;
  z: number;
  hp: number;
  maxHp: number;
  prepared?: boolean;
  cocoon?: { remaining: number };
  directHitsThisTurn?: number;
  flight?: Flight;
  spikes?: number;
  counterReady?: boolean;
  flower?: Flower;
  hearing?: Hearing;
  predictedShots?: number;
  attacks?: number;
  drainLoss?: number;
  ownerId?: string;
  small?: boolean;
  grid?: { tile: number };
  landing?: number;
  pulledTo?: number;
  rupture?: 'approaching' | 'danger';
  defeated?: boolean;
  inBlastRange?: boolean;
}

interface Actor {
  enemy: LabEnemyVisual;
  model: ReturnType<typeof createLabMonster>;
  ring: THREE.Mesh;
  blastRing: THREE.Mesh;
  pull?: THREE.Mesh;
  destination: THREE.Vector3;
  origin: THREE.Vector3;
  move: number;
  action: string;
  actionTime: number;
  hurt: number;
  death: number | null;
  birth: number;
  prepared: boolean;
  side: number;
}

// 한 개체당 메시 하나로 점선을 만든다. 모델을 없앨 때 선택 고리와 함께 해제한다.
function createBlastRing(radius: number) {
  const geometry = new THREE.RingGeometry(radius + .04, radius + .15, 48);
  const indices = geometry.getIndex()!.array;
  // 한 구간은 삼각형 두 개다. 네 구간마다 한 구간을 비운다.
  geometry.setIndex(Array.from(indices).filter((_, index) => index % 24 < 18));
  const ring = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    color: 0xffbd54, toneMapped: false, side: THREE.DoubleSide,
  }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = .014;
  return ring;
}

type Effect = { mesh: THREE.Mesh; age: number; duration: number; update: (t: number) => void };
function removeEffect(mesh: THREE.Mesh) {
  mesh.removeFromParent();
  mesh.geometry.dispose();
  (mesh.material as THREE.Material).dispose();
}

// All participants and the concrete range share the same projection. Selection order
// and gameplay footprints never depend on these presentation coordinates.
export class LabArenaPresentation {
  readonly root = new THREE.Group();
  private readonly arena = new THREE.Group();
  private readonly perimeter = new THREE.Group();
  private lastLine = baseLines;
  private readonly lines = new RangeLines();
  final?: FinalScene;
  private readonly actors = new Map<string, Actor>();
  private readonly effects: Effect[] = [];
  private readonly markers: THREE.Mesh[] = [];
  private markerKey = '';
  private bounds: Pick<Arena, 'halfWidth' | 'depth'> = { halfWidth: 8, depth: 16 };
  private selected: string | null = null;
  private fresh = true;
  private cameraDepth = 7.6;
  private viewDepth = 7.6;
  private time = 0;

  constructor() {
    this.root.add(this.arena);
    this.arena.add(this.perimeter, this.lines.root);
    this.buildRange();
  }

  private buildRange() {
    const concrete = new THREE.MeshStandardMaterial({ color: 0x55636b, roughness: .96 });
    const floor = new THREE.MeshStandardMaterial({ color: 0x45545a, roughness: .86 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x293538, metalness: .38, roughness: .70 });
    const steelDark = new THREE.MeshStandardMaterial({ color: 0x172123, metalness: .24, roughness: .82 });
    const paint = new THREE.MeshStandardMaterial({ color: 0xbb9d52, roughness: .9 });
    const lamps = new THREE.MeshBasicMaterial({ color: 0xbddbd0 });
    const warning = new THREE.MeshBasicMaterial({ color: 0xffb95a });
    const unit = new THREE.BoxGeometry();
    const block = (size: [number, number, number], position: [number, number, number], mat: THREE.Material) => {
      const object = new THREE.Mesh(unit, mat);
      object.position.set(...position);
      object.scale.set(...size);
      object.receiveShadow = true;
      this.perimeter.add(object);
      return object;
    };
    // A physical perimeter is legible from the firing line without editor overlays.
    const end = floorFront - floorDepth;
    const middle = (floorFront + end) / 2;
    block([35, .15, 34], [0, floorY - .13, middle], steelDark).userData.floor = true;
    block([floorHalfWidth * 2 + .26, .09, floorDepth + .25], [0, floorY - .045, middle], floor).userData.floor = true;
    for (const side of [-1, 1]) {
      const edge = side * (floorHalfWidth + .18);
      block([.22, .3, floorDepth + .55], [edge, floorY + .09, middle], concrete);
      block([.068, .015, floorDepth], [side * (floorHalfWidth - .05), floorY + .008, middle], paint);
      block([.4, 4.4, 15], [edge + side * .58, floorY + 2.0, middle - .3], concrete);
      for (let index = 0; index < 4; index++) {
        const z = end + 1 + index * 2.7;
        block([.23, 4.5, .23], [edge + side * .33, floorY + 2.1, z], steel);
        block([.09, .08, 1.5], [edge + side * .37, floorY + .62, z + .85], lamps);
      }
    }
    block([18, 6.1, .36], [0, floorY + 2.85, end - .85], concrete);
    for (const side of [-1, 1]) {
      block([1.7, 3.4, .18], [side * .88, floorY + 1.7, end - .6], steel);
      block([.11, 3.55, .25], [side * 1.82, floorY + 1.75, end - .47], steelDark);
      for (let i = 0; i < 4; i++) {
        block([1.58, .038, .1], [side * .88, floorY + .45 + i * .82, end - .45], steelDark);
      }
      block([.15, .29, .13], [side * 2.1, floorY + 2.67, end - .54], warning);
      for (const z of [end, floorFront]) {
        block([.9, .014, .12], [side * (floorHalfWidth - .48), floorY + .015, z], paint);
      }
    }
    block([4.0, .24, .34], [0, floorY + 3.52, end - .5], steelDark);
    block([2.7, .075, .08], [0, floorY + 3.54, end - .28], lamps);
    block([18, .22, 16], [0, floorY + 4.66, middle - 1.5], steelDark);
    for (const z of [end - .24, middle, floorFront]) {
      block([11.5, .21, .20], [0, floorY + 4.43, z], steel).userData.ceilingBeam = true;
      for (const side of [-1, 1]) {
        block([1.35, .05, .1], [side * 3.65, floorY + 4.30, z], lamps);
      }
    }
    for (const side of [-1, 1]) {
      block([3, .15, .09], [side * 3.9, floorY + 1.03, end - .63], paint);
      block([3.2, .54, .12], [side * 3.8, floorY + .59, end - .64], steel);
    }
    this.arena.add(new THREE.HemisphereLight(0xc8dbea, 0x779187, 1.08));
    const rim = new THREE.DirectionalLight(0xc4ddea, 1.45);
    rim.position.set(3.4, 6, -8);
    this.arena.add(rim);
  }

  get extension() {
    return tileDepth(baseLines) - tileDepth(this.lastLine);
  }

  // 교전 중에는 넓히기만 한다. 앞쪽 사격선을 기준으로 벽과 바닥만 늘린다.
  private setExtent(last: number) {
    if (last === this.lastLine) return;
    this.lastLine = last;
    this.lines.setExtent(last);
    // 카메라가 올라가도 앞쪽 천장 보가 가장 먼 표적을 가리지 않도록 여유를 둔다.
    const scale = this.perimeter.scale;
    scale.z = 1 + this.extension / floorDepth;
    scale.y = 1 + this.extension * .075;
    this.perimeter.position.set(0, floorY * (1 - scale.y), floorFront * (1 - scale.z));
  }

  resize(camera: THREE.PerspectiveCamera) {
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const nearDepth = camera.position.z - floorFront;
    const fitDepth = (floorHalfWidth + .6) / (Math.tan(halfFov) * camera.aspect * .96);
    this.arena.position.z = -Math.max(0, fitDepth - nearDepth);
    this.cameraDepth = camera.position.z - this.arena.position.z;
    const depth = this.cameraDepth - (camera.position.y - floorY) * Math.tan(camera.rotation.x);
    if (this.viewDepth !== depth) {
      this.viewDepth = depth;
      if (this.lines.root.visible && !this.final) {
        const living = [...this.actors.values()].filter(a => a.death === null);
        this.sync(living.map(a => a.enemy), this.selected);
      }
    }
    this.arena.updateMatrixWorld(true);
  }

  private place(enemy: Pick<LabEnemyVisual, 'x' | 'z' | 'grid'>) {
    return new THREE.Vector3(
      enemy.grid ? 0 : enemy.x * floorHalfWidth / this.bounds.halfWidth, floorY + .016,
      enemy.grid ? tileDepth(enemy.grid.tile) : floorFront - enemy.z * floorDepth / this.bounds.depth,
    );
  }

  // 격자에서는 원근을 고려해 화면 가로폭을 나눈다. 앞뒤로 자리를 바꾸지 않는다.
  private gridFormation(enemies: readonly LabEnemyVisual[]) {
    const living = enemies.filter(e => e.hp > 0);
    const slots = new Map<string, { x: number; scale: number }>();
    if (living.length < 2) return slots;
    const widths: Record<Archetype, number> = {
      bloomLord: 2.4, listener: 3.1, bloomer: 1.35, cocoon: .94, dustwing: 1.65, resonator: 1.27, bloodsucker: 1.1,
      skydancer: 1.47, galeWing: 1.86, stinger: 1.06,
      remnant: .69, pouncer: .91, rambeast: 1.12, artillery: 1, burstSac: .86, broodmother: 1.49, colossus: 2.42,
    };
    const width = (e: LabEnemyVisual) => widths[e.archetype] * (e.ownerId || e.small ? .75 : 1);
    const total = living.reduce((sum, e) => sum + width(e), 0);
    const span = Math.min(4.45, total * 1.4);
    let x = -span;
    const side = (e: LabEnemyVisual) => e.archetype === 'colossus' ? -2 : this.actors.get(e.id)?.side ?? Math.sign(e.x);
    for (const e of living.sort((a, b) => side(a) - side(b))) {
      const half = width(e) * span / total;
      slots.set(e.id, { x: x + half, scale: Math.min(1, span / total) });
      x += half * 2;
    }
    return slots;
  }

  private gridPlace(slot: { x: number; scale: number }, tile: number) {
    const z = tileDepth(tile);
    const perspective = Math.min(1, (this.viewDepth - z) / (this.viewDepth - tileDepth(11)));
    return { position: new THREE.Vector3(slot.x * perspective, floorY + .016, z),
      scale: slot.scale * Math.min(1, perspective * 1.23) };
  }

  // 수문 근접 전열은 접촉한 적이 모두 같은 자리에 겹친다. 화면에서만 좌우와 뒤로
  // 펼친다. 표적 변경 시에도 자리를 지키며 실제 이동 거리와 피격 범위는 바꾸지 않는다.
  private waveFormation(enemies: readonly LabEnemyVisual[]) {
    const living = enemies.filter(e => e.hp > 0);
    if (living.length < 5 || !living.some(e => e.id.startsWith('escort-'))) return;
    const slots = new Map<string, THREE.Vector3>();
    const escorts = living.filter(e => e.archetype !== 'colossus').sort((a, b) => a.z - b.z);
    const columns = Math.max(4, Math.ceil(Math.sqrt(escorts.length)));
    const rows = Math.ceil(escorts.length / columns);
    const scale = Math.min(.85, 3.4 / columns, 3.6 / rows);
    const width = 6.2 / columns;
    for (const [i, enemy] of escorts.entries()) {
      const row = Math.floor(i / columns);
      const x = -1.5 + (i % columns + .5) * width;
      const z = Math.min(floorFront - .7, this.place(enemy).z);
      // 가까운 열부터 배치하고, 뒤의 각 열이 차지할 공간을 남긴다.
      const gap = Math.min(1.8, (floorDepth - 1.8) / rows);
      const front = row ? slots.get(escorts[i - columns]!.id)!.z - gap : floorFront - .7;
      const back = floorFront - floorDepth + 1 + (rows - row - 1) * gap;
      slots.set(enemy.id, new THREE.Vector3(x, floorY + .016, THREE.MathUtils.clamp(z, back, front)));
    }
    return { slots, scale };
  }

  sync(enemies: readonly LabEnemyVisual[], selected: string | null, arena?: Pick<Arena, 'halfWidth' | 'depth'>, boss?: BossState) {
    if (this.final && this.final.id !== boss?.id) this.reset();
    if (boss) {
      this.selected = selected;
      if (!this.final) {
        this.perimeter.children.forEach(object => { object.visible = !!object.userData.floor; });
        this.final = new FinalScene(boss.id);
        this.arena.add(this.final.root);
      }
      this.final.sync(boss, enemies, selected);
      this.lines.root.visible = true;
      this.lines.select(this.final.marker(selected), 1);
      this.arena.updateMatrixWorld(true);
      return;
    }
    const descentBoss = !!enemies[0]?.hearing || !!enemies[0]?.flower;
    for (const object of this.perimeter.children) {
      if (object.userData.ceilingBeam) object.visible = !descentBoss;
    }
    if (arena) this.bounds = arena;
    this.selected = selected;
    const living = new Set<string>();
    const grid = enemies[0]?.grid ? this.gridFormation(enemies) : undefined;
    const projected = grid && enemies.some(e => e.defeated) ? this.gridFormation(enemies.filter(e => !e.defeated)) : grid;
    if (grid) {
      for (const enemy of enemies) {
        if (enemy.grid && enemy.grid.tile > this.lastLine) this.setExtent(enemy.grid.tile);
      }
    }
    this.lines.root.visible = !!grid;
    this.lines.select();
    const formation = grid ? undefined : this.waveFormation(enemies);
    for (const enemy of enemies) {
      if (enemy.hp <= 0) continue;
      living.add(enemy.id);
      let actor = this.actors.get(enemy.id);
      if (actor && actor.death === null && actor.enemy.archetype === 'cocoon' && isAdult(enemy.archetype)) {
        // 판정 프레임에서만 같은 개체의 껍질을 교체한다. 등장·퇴장 연출은 건너뛴다.
        const { root, radius } = actor.model;
        root.remove(actor.ring, actor.blastRing);
        actor.model.dispose();
        actor.model = createLabMonster(enemy.archetype, false, root);
        const scale = actor.model.radius / radius;
        actor.ring.scale.setScalar(scale);
        actor.blastRing.scale.setScalar(scale);
        root.add(actor.ring, actor.blastRing);
        this.arena.add(root);
        actor.enemy = enemy;
        actor.birth = 1;
      }
      if (actor && (actor.enemy.archetype !== enemy.archetype || actor.death !== null)) {
        this.removeActor(enemy.id);
        actor = undefined;
      }
      const slot = grid?.get(enemy.id);
      const placement = slot && enemy.grid && this.gridPlace(slot, enemy.grid.tile);
      const destination = placement?.position ?? formation?.slots.get(enemy.id) ?? this.place(enemy);
      if (formation && enemy.archetype === 'colossus') {
        destination.x = -2.8;
        destination.z = Math.min(0, destination.z);
      }
      if (!actor) {
        const model = createLabMonster(enemy.archetype, !!enemy.ownerId || !!enemy.small);
        const ring = new THREE.Mesh(new THREE.RingGeometry(model.radius + .04, model.radius + .16, 40),
          new THREE.MeshBasicMaterial({ color: selectionColor, toneMapped: false, side: THREE.DoubleSide }));
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = .014;
        const blastRing = createBlastRing(model.radius);
        model.root.add(ring, blastRing);
        model.root.position.copy(destination);
        this.arena.add(model.root);
        actor = { enemy, model, ring, blastRing, destination, origin: destination.clone(), move: 1, action: '', actionTime: 0,
          hurt: 0, death: null, side: Math.sign(enemy.x), birth: this.fresh ? 1 : 0, prepared: false };
        this.actors.set(enemy.id, actor);
      } else {
        if (enemy.hp < actor.enemy.hp) actor.hurt = 1;
        if (!destination.equals(actor.destination)) {
          actor.origin.copy(actor.model.root.position);
          actor.destination.copy(destination);
          actor.move = 0;
        }
      }
      if (enemy.prepared !== undefined) actor.prepared = enemy.prepared;
      actor.enemy = { ...enemy };
      actor.model.sensors.forEach((sensor, i) => { sensor.visible = i < (enemy.attacks ?? 0); });
      actor.model.spikes.forEach((spike, i) => { spike.visible = i < (enemy.spikes ?? 0); });
      actor.model.cracks.forEach((line, i) => { line.visible = i % 4 < (F.turns - (enemy.cocoon?.remaining ?? F.turns)) * 2; });
      if (enemy.flight) {
        actor.model.organ.color.setHex(enemy.flight === 'landed' ? 0xff8349 : 0x60efff);
        actor.model.organ.emissive.copy(actor.model.organ.color);
      }
      actor.model.root.scale.setScalar(placement?.scale ?? (formation ? enemy.archetype === 'colossus' ? .88 : formation.scale : 1));
      if (enemy.grid && enemy.archetype === 'burstSac') {
        const color = enemy.rupture === 'danger' ? 0xff3930 : enemy.rupture ? 0xff7a20 : 0xffba46;
        actor.model.organ.color.setHex(color);
        actor.model.organ.emissive.setHex(color);
      }
      if (actor.pull) actor.pull.visible = false;
      if (enemy.grid && enemy.pulledTo !== undefined && enemy.pulledTo < enemy.grid.tile) {
        if (!actor.pull) {
          const geometry = new THREE.ShapeGeometry(new THREE.Shape([
            [-.046,0], [.046,0], [.046,.76], [.23,.76], [0,1], [-.23,.76], [-.046,.76],
          ].map(([x,y]) => new THREE.Vector2(x,y))));
          actor.pull = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: 0xafffe5, side: THREE.DoubleSide }));
          actor.pull.rotation.x = Math.PI / 2;
          actor.pull.position.y = .05;
          actor.model.root.add(actor.pull);
        }
        actor.pull.visible = true;
        actor.pull.scale.y = (tileDepth(enemy.pulledTo) - tileDepth(enemy.grid.tile)) / actor.model.root.scale.z;
      }
      actor.ring.visible = enemy.id === selected;
      actor.blastRing.visible = !!enemy.inBlastRange && !actor.ring.visible;
      if (actor.ring.visible && enemy.grid) {
        const tile = enemy.landing;
        const projectedSlot = projected?.get(enemy.id);
        const landing = tile === undefined || tile === enemy.grid.tile ? undefined
          : projectedSlot ? this.gridPlace(projectedSlot, tile).position : new THREE.Vector3(0, floorY, tileDepth(tile));
        this.lines.select(actor.model.root.position, actor.model.radius * actor.model.root.scale.x, landing);
      }
      const facing = grid ? Math.atan2(-destination.x, this.cameraDepth - destination.z)
        : Math.atan2(-enemy.x, Math.max(.1, enemy.z));
      actor.model.rig.rotation.y = actor.model.animate ? 0 : facing + (enemy.archetype === 'remnant' ? .06 : .30);
      const integrity = Math.max(0, enemy.hp / enemy.maxHp);
      actor.model.plates.forEach((plate, index, all) => {
        // Damage removes plates gradually while retaining the body as a single target.
        plate.visible = index === 0 || integrity > .77 * index / all.length;
      });
    }
    for (const [id, actor] of this.actors) {
      if (living.has(id) || actor.death !== null) continue;
      actor.ring.visible = false;
      actor.blastRing.visible = false;
      if (actor.pull) actor.pull.visible = false;
      actor.death = 0;
    }
    this.fresh = false;
    this.arena.updateMatrixWorld(true);
  }

  target(id = this.selected) {
    if (this.final) return this.final.target(id);
    const actor = id && this.actors.get(id);
    if (!actor) return new THREE.Vector3(0, .65, -4);
    return actor.model.root.localToWorld(new THREE.Vector3(0, actor.model.aimHeight + (actor.enemy.flight === 'airborne' ? .88 : 0), .07));
  }

  pick(ray: THREE.Raycaster) {
    if (this.final) return this.final.pick(ray);
    let nearest = Infinity;
    let selected: string | undefined;
    for (const [id, actor] of this.actors) {
      if (actor.death !== null) continue;
      const hit = ray.intersectObject(actor.model.rig, true).find(({object}) => object.visible);
      if (hit && hit.distance < nearest) { nearest = hit.distance; selected = id; }
    }
    return selected;
  }

  pickTile(ray: THREE.Raycaster) {
    const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), -floorY);
    const hit = ray.ray.intersectPlane(floor, new THREE.Vector3());
    if (!hit) return;
    const { x, z } = this.arena.worldToLocal(hit);
    const tile = Math.round((z - tileDepth(0)) / (tileDepth(1) - tileDepth(0)));
    if (Math.abs(x) <= floorHalfWidth && tile >= 0 && tile <= MAX_TILE) return tile;
  }

  markThrows(range: { min: number; max: number } | undefined, id: string | undefined, decoys: readonly Decoy[]) {
    const actor = id && this.actors.get(id);
    const key = JSON.stringify([range, id, decoys, actor && actor.destination]);
    if (this.markerKey === key) return;
    this.markerKey = key;
    for (const marker of this.markers) removeEffect(marker);
    this.markers.length = 0;
    const mark = (geometry: THREE.BufferGeometry, color: number, opacity: number, x: number, z: number) => {
      const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color, opacity, transparent: true, depthWrite: false, toneMapped: false }));
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, floorY + .042, z);
      this.arena.add(mesh);
      this.markers.push(mesh);
    };
    if (range) {
      const depth = tileDepth(0) - tileDepth(1);
      const size = depth * (1 + range.max - range.min);
      const z = tileDepth((range.min + range.max) / 2);
      mark(new THREE.PlaneGeometry(floorHalfWidth * 2, size), 0xffb031, .3, 0, z);
      for (const sign of [-1, 1]) mark(new THREE.PlaneGeometry(floorHalfWidth * 2, .06), 0xffdc83, .94, 0, z + sign * size / 2);
    }
    if (actor) {
      const r = actor.model.radius * 1.6;
      mark(new THREE.RingGeometry(r, r + .14, 4), 0xffc04b, 1, actor.destination.x, actor.destination.z);
    }
    for (const { center } of decoys) {
      mark(new THREE.RingGeometry(.36, .46, 32), 0x61f9ff, 1, 0, tileDepth(center));
      mark(new THREE.CircleGeometry(.16, 20), 0xb7ffff, 1, 0, tileDepth(center));
    }
  }

  toss(kind: ThrowableKind, from: THREE.Vector3, tile?: number, id?: string) {
    const color = { flash: 0xffffaa, frag: 0xff9154, decoy: 0x7cffff, pressure: 0xa8b9ff, sticky: 0xc6ff79 }[kind];
    const to = id ? this.target(id) : this.arena.localToWorld(new THREE.Vector3(0, floorY + .2, tileDepth(tile!)));
    const start = from.clone().add(new THREE.Vector3(-.7, -.85, -1.8));
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.1, .17, 4, 8),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: .65, roughness: .62 }));
    this.addEffect(body, .24, t => {
      body.position.lerpVectors(start, to, t);
      body.position.y += 3.8 * t * (1 - t);
      body.rotation.x = t * 8;
      body.rotation.z = 1 + t * 3;
    });
    if (kind !== 'decoy') this.flash(to, kind === 'flash' ? 1.1 : kind === 'frag' ? 2 : 1.6, color, .21);
  }

  pulse(tile: number) {
    for (const delay of [0, .16, .32]) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(.91, 1, 40),
        new THREE.MeshBasicMaterial({ color: 0x79ffff, transparent: true, depthWrite: false, toneMapped: false }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.copy(this.arena.localToWorld(new THREE.Vector3(0, floorY + .05, tileDepth(tile))));
      const duration = .5 + delay;
      this.addEffect(ring, duration, t => {
        const u = Math.max(0, (t * duration - delay) / .5);
        ring.scale.setScalar(2.2 * u);
        ring.material.opacity = 1 - u;
      });
    }
  }

  private addEffect(mesh: THREE.Mesh, duration: number, update: Effect['update']) {
    this.root.add(mesh);
    this.effects.push({ mesh, age: 0, duration, update });
    update(0);
  }

  shot(id: string, muzzle: THREE.Vector3, explosion: number) {
    const target = this.target(id);
    const tracer = new THREE.Mesh(new THREE.CylinderGeometry(.014, .024, 1, 5),
      new THREE.MeshBasicMaterial({ color: 0xffcf77, transparent: true, depthWrite: false }));
    const delta = target.clone().sub(muzzle);
    tracer.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.clone().normalize());
    tracer.scale.y = delta.length() * .27;
    this.addEffect(tracer, .10, t => {
      tracer.position.lerpVectors(muzzle, target, .14 + .72 * t);
      tracer.material.opacity = 1 - t;
    });
    const actor = this.actors.get(id);
    if (actor) actor.hurt = 1;
    if (explosion > 0) this.flash(target, Math.min(1.1, .32 + Math.sqrt(explosion) * .12), 0xffa446);
  }

  burst(id: string) {
    this.flash(this.target(id), 1.35, 0xff9355);
  }

  private flash(center: THREE.Vector3, radius: number, color: number, delay = 0) {
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1),
      new THREE.MeshBasicMaterial({ color, transparent: true, wireframe: true, depthWrite: false }));
    mesh.position.copy(center);
    this.addEffect(mesh, .32 + delay, progress => {
      const t = Math.max(0, (progress * (.32 + delay) - delay) / .32);
      mesh.visible = t > 0;
      mesh.scale.setScalar(.08 + radius * (1 - (1 - t) ** 2));
      mesh.material.opacity = .92 * (1 - t);
    });
  }

  action(id: string, kind: string, eye: THREE.Vector3) {
    if (this.final) return this.final.strike(kind);
    const actor = this.actors.get(id);
    if (!actor) return;
    actor.action = kind;
    actor.actionTime = 0;
    actor.prepared = ['prepare', 'brace', 'aim', 'windup'].includes(kind);
    if (kind === 'transform' || kind === 'scales' || kind === 'wingbeat') {
      const center = this.target(id);
      const shell = kind === 'transform';
      this.flash(center, shell ? 1.3 : 1.65, kind === 'scales' ? 0xffc148 : 0x98ffd5);
      for (let i = 0; i < 14; i++) {
        const a = i * 2 * Math.PI / 14;
        const shard = new THREE.Mesh(new THREE.OctahedronGeometry(shell ? .19 : .07),
          new THREE.MeshBasicMaterial({ color: shell ? 0xb0e1c9 : actor.model.organ.color, transparent: true }));
        const direction = new THREE.Vector3(Math.cos(a), .45 + i % 3 * .6, Math.sin(a));
        this.addEffect(shard, .48, t => {
          shard.position.copy(center).addScaledVector(direction, (kind === 'wingbeat' ? 1 - t : t) * 1.65);
          shard.position.y -= (shell ? 3 : 1) * t * t;
          shard.rotation.x = t * 6 + a;
          shard.scale.set(.55, shell ? 1.9 : 1, 1);
          shard.material.opacity = 1 - t * t;
        });
      }
    }
    if (kind === 'fireSpikes') {
      actor.model.spikes.filter(spike => spike.visible).forEach(spike => {
        const start = spike.getWorldPosition(new THREE.Vector3());
        const needle = new THREE.Mesh(new THREE.ConeGeometry(.09, .65, 6), new THREE.MeshBasicMaterial({ color: 0xffed69 }));
        needle.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), eye.clone().sub(start).normalize());
        this.addEffect(needle, .3, t => needle.position.lerpVectors(start, eye, t));
      });
    }
    if (kind === 'ranged' || kind === 'counter' || kind === 'drain') {
      const start = this.target(id);
      const end = eye.clone();
      end.y -= .32;
      const shot = new THREE.Mesh(new THREE.IcosahedronGeometry(.19, 1), new THREE.MeshBasicMaterial({ color: kind === 'ranged' ? 0xcbe867 : actor.model.organ.color }));
      this.addEffect(shot, .28, t => { shot.position.lerpVectors(start, end, kind === 'drain' ? 1 - t : t); });
    }
  }

  tick(dt: number) {
    this.time += dt;
    this.final?.tick(dt);
    for (const [id, actor] of this.actors) {
      const { model, enemy } = actor;
      if (actor.death !== null) {
        actor.death += dt;
        if (model.animate) {
          model.animate(actor, this.time, dt);
          if (actor.death >= 1.17) this.removeActor(id);
          continue;
        }
        const fall = Math.min(1, actor.death / .28);
        model.rig.rotation.z = fall * .95;
        model.rig.scale.setScalar(model.bodyScale * (1 - fall ** 2));
        if (fall >= 1) this.removeActor(id);
        continue;
      }
      actor.move = Math.min(1, actor.move + dt * 3.6);
      actor.actionTime = Math.min(1, actor.actionTime + dt * 3.1);
      actor.hurt = Math.max(0, actor.hurt - dt * 5.5);
      actor.birth = Math.min(1, actor.birth + dt * 4);
      model.root.position.lerpVectors(actor.origin, actor.destination, THREE.MathUtils.smoothstep(actor.move, 0, 1));
      if (actor.ring.visible && enemy.grid) this.lines.follow(model.root.position);
      if (model.animate) {
        model.animate(actor, this.time, dt);
        continue;
      }
      const beat = Math.sin(this.time * 3 + enemy.z) * .018;
      const travel = Math.sin(actor.move * Math.PI);
      const reaction = Math.sin(actor.actionTime * Math.PI);
      const leap = actor.action === 'leap' ? travel * .62 : 0;
      const recoil = Math.sin(actor.hurt * Math.PI);
      const braced = actor.prepared && ['pouncer', 'rambeast', 'colossus'].includes(enemy.archetype);
      const damageSag = enemy.archetype === 'colossus' ? (1 - enemy.hp / enemy.maxHp) * .065 : 0;
      model.rig.position.y = Math.abs(beat) + leap;
      if (enemy.flight === 'airborne') model.rig.position.y += .88 + beat * 3;
      else if (actor.action === 'dive') model.rig.position.y += .88 * (1 - actor.move);
      model.petals.forEach(petal => {
        const hits = enemy.directHitsThisTurn ?? 0;
        const angle = hits >= F.bloomHits ? -.15 : hits ? 1.05 : 1.61;
        petal.rotation.x = THREE.MathUtils.damp(petal.rotation.x, angle, 17, dt);
      });
      model.wings.forEach((wing, i) => {
        if (enemy.archetype === 'bloodsucker') wing.scale.setScalar(enemy.drainLoss !== undefined ? 1.36 + 3 * beat : 1);
        const flap = enemy.flight === 'airborne' ? .54 : .08;
        wing.rotation.y = (i ? 1 : -1) * (Math.sin(this.time * 10) * flap + reaction * .55);
        wing.rotation.z = (i ? 1 : -1) * (enemy.flight === 'landed' ? -.55 : actor.prepared ? .24 : 0);
      });
      model.rig.rotation.x = recoil * -.13 + (braced ? .13 : 0) + damageSag;
      if (actor.action === 'charge' || actor.action === 'heavyAdvance') model.rig.rotation.x += travel * .17;
      if (enemy.archetype === 'artillery' && actor.prepared) model.rig.rotation.x -= .23;
      model.rig.rotation.z = recoil * .055;
      const grow = model.bodyScale * (.56 + .44 * actor.birth);
      model.rig.scale.set(grow, grow * (1 + beat - (braced ? .22 : 0) + (actor.action === 'summon' ? .17 * reaction : 0)), grow);
      if (enemy.cocoon) model.rig.scale.multiplyScalar(1 + .04 * Math.sin(this.time * (8 - enemy.cocoon.remaining * 1.5)));
      const stride = travel * .18 + .016;
      model.limbs.forEach((limb, index) => {
        limb.rotation.x = Math.sin(this.time * 6.8 + index * 2.32) * stride;
      });
      model.organ.emissiveIntensity = enemy.rupture
        ? .72 + .25 * Math.sin(this.time * (enemy.rupture === 'danger' ? 6 : 3)) + recoil
        : actor.prepared || enemy.counterReady || enemy.flight === 'landed' ? 1.35 + Math.sin(this.time * 6) * .35 : .34 + recoil;
    }
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const effect = this.effects[i]!;
      effect.age += dt;
      if (effect.age >= effect.duration) {
        removeEffect(effect.mesh);
        this.effects.splice(i, 1);
      } else effect.update(effect.age / effect.duration);
    }
  }

  private removeActor(id: string) {
    this.actors.get(id)?.model.dispose();
    this.actors.delete(id);
  }

  ending(progress: number) {
    this.final?.ending(progress);
    if (this.final?.id === 'origin') this.lines.root.position.y = .3 * Math.sin(Math.PI * THREE.MathUtils.clamp((progress-.6)*7, 0, 1));
  }

  reset() {
    this.markThrows(undefined, undefined, []);
    this.perimeter.children.forEach(object => { object.visible = true; });
    this.final?.dispose();
    this.final = undefined;
    this.lines.root.position.y = 0;
    this.actors.forEach((_, id) => this.removeActor(id));
    this.effects.forEach(effect => removeEffect(effect.mesh));
    this.effects.length = 0;
    this.setExtent(baseLines);
    this.lines.root.visible = false;
    this.lines.select();
    this.fresh = true;
    this.selected = null;
    this.bounds = { halfWidth: 8, depth: 16 };
  }
}
