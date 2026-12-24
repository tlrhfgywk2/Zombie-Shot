import * as T from 'three';
import { ARMS, activeWindow, type BossState, type FixedHit } from '../prototype/finalBoss';
import { PARTS, type FinalBoss, type Part } from '../prototype/finalParts';
import type { LabEnemyVisual } from './LabArenaPresentation';
import { floorY, tileDepth, selectionColor } from './RangeLines';

type Point = [number, number, number];
const sides = [-1, 1];
const tau = Math.PI * 2;
const clamp = (n: number) => T.MathUtils.clamp(n, 0, 1);
function hang<P extends T.Object3D>(parent: T.Object3D, object: P, x = 0, y = 0, z = 0) {
  parent.add(object);
  object.position.set(x, y, z);
  return object;
}
const group = (p: T.Object3D, ...xyz: Point) => hang(p, new T.Group(), ...xyz);
const skin = (color: number, glow = 0, metalness = .06) =>
  new T.MeshStandardMaterial({ color, emissive: glow, metalness, roughness: .46, flatShading: true });
function shape(p: T.Object3D, material: T.Material, pos: Point, size: Point, geometry: T.BufferGeometry) {
  const m = hang(p, new T.Mesh(geometry, material), ...pos);
  m.scale.set(...size);
  return m;
}
const box = (p: T.Object3D, m: T.Material, at: Point, size: Point) => shape(p, m, at, size, new T.BoxGeometry());
const bulb = (p: T.Object3D, m: T.Material, at: Point, size: Point, detail = 1) =>
  shape(p, m, at, size, new T.IcosahedronGeometry(1, detail));
function fang(p: T.Object3D, m: T.Material, a: Point, b: Point, width: number, tip = .005) {
  const v = new T.Vector3(...a), end = new T.Vector3(...b);
  const mesh = hang(p, new T.Mesh(new T.CylinderGeometry(tip, width, v.distanceTo(end), 7), m));
  mesh.position.lerpVectors(v, end, .5);
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0), end.sub(v).normalize());
  return mesh;
}
function cord(p: T.Object3D, m: T.Material, r: number, ...points: Point[]) {
  const curve = new T.CatmullRomCurve3(points.map(pt => new T.Vector3(...pt)));
  return hang(p, new T.Mesh(new T.TubeGeometry(curve, points.length * 3, r, 7), m));
}
function hoop(p: T.Object3D, m: T.Material, at: Point, r: number, thickness: number) {
  return hang(p, new T.Mesh(new T.TorusGeometry(r, thickness, 7, 40), m), ...at);
}

interface Anchor {
  root: T.Group;
  rig: T.Group;
  ring: T.Group;
  blast: T.Group;
  aim: number;
  hp: number;
  recoil: number;
  collapse: number;
  tile: number;
}

/** 6층 전용 무대. 일반 격자 바닥·투영과 탄도 이펙트를 그대로 공유한다. */
export class FinalScene {
  readonly root = new T.Group();
  private anchors = new Map<Part, Anchor>();
  private time = 0;
  private lastTurn = 0;
  private turnAge = 0;
  private action = '';
  private impact = 0;

  private boss!: BossState;
  private cinema?: number;
  private readonly motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  private updates: ((t: number, dt: number) => void)[] = [];
  private ivory = skin(0xe8d5ac, 0x352212);
  private bone = skin(0xa98e6f);
  private clot = skin(0x641727, 0x20000c);
  private red = skin(0xcf2439, 0x68051a);
  private coal = skin(0x140f1b);
  private steel = skin(0x435554, 0x060d12, .62);
  private gold = skin(0xd0903c, 0x552000, .52);
  private light = skin(0xffca74, 0xff6e21);
  private teal = skin(0x52ffef, 0x18cbc1);
  private billow = group(this.root, 0, floorY, 0);
  private wave = hoop(this.root, new T.MeshBasicMaterial({color:0x49efe2, transparent:true, depthWrite:false}), [0,0,0], .48, .04);
  private waveTo?: Part;
  private waveAge = 1;
  readonly gaze = new T.Vector2();

  constructor(readonly id: FinalBoss) {
    const origin = id === 'origin';
    const rear = origin ? 0xffead6 : id === 'warden' ? 0xff743c : 0xff294f;
    hang(this.root, new T.PointLight(rear, origin ? 39 : 26, 12), 0, 2.5, -6.5);
    hang(this.root, new T.PointLight(origin ? 0xc7ebfc : 0x85f4f9, 13, 10), -2, 3.4, -1.7);
    this.wave.visible = false;
    this.passage();
    if (id === 'warden') this.warden();
    if (origin) this.origin();
    if (id === 'abyss') this.abyss();
  }

  private anchor(id: Part, aim: number, radius: number) {
    const { x, tile, hp } = PARTS[id];
    const root = group(this.root, x, floorY + .03, tileDepth(tile));
    const rig = group(root, 0, 0, 0);
    const ring = group(root, 0, 0, 0);
    const blast = group(root, 0, 0, 0);
    const green = new T.MeshBasicMaterial({ color: selectionColor, toneMapped: false });
    const gold = new T.MeshBasicMaterial({ color: 0xffbd54, toneMapped: false });
    hoop(ring, green, [0,0,0], radius, .045).rotation.x = Math.PI / 2;
    for (let i = 0; i < 16; i++) {
      const a = i * tau / 16;
      box(blast, gold, [radius * Math.sin(a), 0, radius * Math.cos(a)], [.18, .04, .082]).rotation.y = a;
    }
    const shadow = new T.MeshBasicMaterial({ color: 0x080b0e, transparent: true, opacity: .65, depthWrite: false });
    bulb(root, shadow, [0,-.008,0], [radius * 1.08,.012,radius * .71]);
    this.anchors.set(id, { root, rig, aim, ring, blast, hp, tile, recoil: 0, collapse: 0 });
    return rig;
  }

  private passage() {
    const p = this.billow;
    const glow = skin(0xe0fcf3, this.id === 'origin' ? 0xaabadd : 0x8cc9b9);
    const exit = box(p, glow, [0,1.84,-7.49], [2.7,3.7,.14]);
    const gate = this.id === 'warden';
    for (const s of sides) {
      const stone = this.id === 'origin' ? skin(0xc4b5ac,0x241d23) : gate ? this.steel : this.clot;
      box(p,stone,[s*5.96,3,-3.5],[.5,8,13]);
      for (let i=0;i<12;i++) {
        const z = 1.27-i*.81;
        if (gate) {
          box(p,this.steel,[s*5.43,2.94,z],[.83,6,.24]);
          box(p,this.gold,[s*4.99,1,z],[.04,.93,.18]);
        } else {
          const rib = bulb(p,stone,[s*(5.74+Math.sin(i)*.15),2.75,z],[.86,4,.88],1);
          rib.rotation.z = s*.085;
          fang(p,this.ivory,[s*5.43,4.75,z],[s*(4.22+.35*Math.sin(i)),2.96,z+.13],.35);
        }
      }
      box(p,stone,[s*3.45,5.56,-7.51],[7,3.18,.3]);
      const wall = group(p, s * 2.9, 0, -7);
      if (gate) {
        box(wall, this.steel, [0,2,0], [5.5,4,.32]);
        for (let i = 0; i < 9; i++) {
          box(wall, this.coal, [0,.25+i*.43,.2], [5.5,.07,.19]);
          box(wall, this.gold, [s * -2.34,.25+i*.43,.34], [.28,.18,.12]).rotation.z = -.5*s;
        }
        box(wall, this.bone, [s * -2.62,2,.27], [.13,4,.3]);
      } else {
        const chalk = skin(0xe5e0d9, 0x423939);
        for (let i = 0; i < 22; i++) {
          const x = (i % 11) * .56 - 2.55;
          const y = i < 11 ? 1 : 3;
          const stone = bulb(wall, this.id === 'origin' ? chalk : i % 3 ? this.clot : this.coal,
            [s*x,y,-.18 + .17*Math.sin(i*23)], [.6, 1.6 + .43*Math.sin(8*i), .55], 0);
          stone.rotation.z = s * Math.sin(i*7) * .21;
        }
      }
      this.updates.push(t => {
        const open = this.id === 'origin' ? 0 : clamp((this.cinema ?? 0) * 1.9 - .3);
        const breath = gate ? 0 : Math.sin(t*2.6)*.05;
        wall.position.x = s*(2.9 + open*2 + breath);
        exit.scale.x = .38 + open * 2.25;
      });
    }
  }

  private warden() {
    const body = this.anchor('body', 1.62, 1.4);
    const heart = bulb(body, this.red, [0,1.48,0], [1.6,1.22,.81], 2);
    for (const s of sides) {
      const shell = group(body, 0, 1.52, 0);
      bulb(shell, this.clot, [.81*s,0,0], [.84,1.22,.87]);
      for (let i = 0; i < 6; i++) {
        const y = .93 - i*.34;
        const spread = 1.4 - .24*y*y;
        cord(shell, i % 3 ? this.bone : this.ivory, .12,
          [s*spread,y-.13,-.26],[s*(spread+.21),y+.11,.38],[s*.8,y,.93],[s*.24,y-.23,1]);
        fang(shell, this.ivory, [s*.24,y-.23,1], [s*.11,y-.45,1.06], .125);
      }
      const mask = box(shell, this.steel, [s*.44,.91,.78], [.82,.53,.34]);
      mask.rotation.z = .35*s;
      box(shell,this.light,[s*.4,.84,.99],[.37,.09,.07]).rotation.z = .35*s;
      fang(shell,this.bone,[s*1.1,.62,0],[s*1.89,1.63,-.23],.34);
      const chain = group(this.billow, s*3.1, 4, -5.4);
      for (let i=0;i<10;i++) {
        const link = hoop(chain, i === 5 ? this.gold : this.steel, [-s*.2*i,-.21*i,0], .138,.047);
        link.rotation.y = i%2 ? .97 : 0;
        link.scale.y = 1.46;
      }
      const barrier = group(this.billow, s*1.8, 4, -5.8);
      box(barrier, this.steel, [0,.3,0], [3.7,1,.52]);
      for (let i=0;i<8;i++) {
        fang(barrier, this.steel, [i*.46-1.6,0,0],[i*.46-1.6,-.81,0],.227);
        box(barrier, this.gold, [i*.46-1.6,.08,.28],[.24,.34,.045]).rotation.z = -.45;
      }
      this.updates.push(t => {
        const { turn } = this.boss;
        const snap = turn < 6 ? 0 : turn === 6 ? clamp(this.turnAge*2) : 1;
        chain.rotation.z = snap * s * 1.25;
        chain.position.y = 4 - 1.2*snap;
        shell.position.x = s*(.08 + .055*Math.sin(t*2.7));
        const falls = [7,9,11].filter(n => n < turn || (n === turn && this.action === 'gate')).length;
        barrier.position.y = 4.35 - falls*.69 + (this.action === 'gate' ? this.impact*.65 : 0);
        barrier.position.x = s*(1.8 + 3*(this.cinema ?? 0));
        heart.scale.z = .84 + .16*Math.sin(t*2.7);
      });
      const id = s < 0 ? 'claw' : 'hammer';
      const limb = this.anchor(id, 1.23, 1.02);
      const hand = group(limb, 0, 1.1, 0);
      cord(limb,this.clot,.35,[-s*1.55,1.85,-.7],[-s*.61,2.3,-.48],[0,1.3,0]);
      for (let i=0;i<4;i++) {
        const joint = bulb(limb, this.steel, [-s*(1.28-i*.32),1.94+.18*Math.sin(i),-.48+i*.13], [.47,.48,.46]);
        joint.rotation.z = s*i*.38;
      }
      if (id === 'claw') {
        bulb(hand,this.red,[0,.09,0],[.75,.6,.63]);
        for (let i=-1;i<=1;i++) {
          const x = i*.48;
          cord(hand,this.bone,.16,[x,.24,0],[x*1.2,.13,.45],[x*1.15,-.34,.89]);
          fang(hand,this.ivory,[x*1.15,-.34,.89],[x,-1.08,1.3],.183);
          box(limb,this.gold,[x,.02,1.8],[.045,.025,1.69]).rotation.y = -.12;
        }
      } else {
        box(hand,this.steel,[0,0,0],[1.57,1.48,1.36]);
        for (let i=-1;i<=1;i++) {
          box(hand,this.gold,[i*.55,0,0],[.16,1.59,1.47]);
          fang(hand,this.bone,[i*.55,-.7,.42],[i*.55,-1.06,.46],.16);
        }
        hoop(hand,this.bone,[0,.1,.74],.35,.08);
        bulb(hand,this.red,[0,.1,.74],[.29,.29,.17]);
      }
      this.updates.push((t,dt) => {
        const raised = activeWindow(id,this.boss.turn) && this.boss.interrupted[id] < ARMS[id].threshold;
        const strike = this.action === id ? Math.sin(this.impact*Math.PI) : 0;
        const height = (raised ? id === 'hammer' ? 2.03 : 1.31 : 1.07) - strike*.94;
        hand.position.y = T.MathUtils.damp(hand.position.y,height,13,dt);
        hand.position.z = strike*1.8 + (id === 'claw' && raised ? Math.sin(4*t)*.42 : 0);
        hand.rotation.z = s*((raised ? .15 : -.1) + strike*.46);
      });
    }
  }

  private origin() {
    const root = this.anchor('hearts', 1.88, 1.45);
    const spine = group(root,0,1.92,0);
    const porcelain = skin(0xf5e5da,0x6b5352);
    const crimson = skin(0xfc264a,0x83051d);
    const weak = skin(0x83cceb,0x318d9d);
    bulb(spine, this.clot,[0,.05,0],[.67,.85,.38],2);
    bulb(spine, porcelain,[0,-.59,-.04],[.41,.64,.32]);
    fang(spine,porcelain,[0,.32,0],[0,1.01,0],.25,.14);
    const head = group(spine,0,1.17,0);
    bulb(head,porcelain,[0,.03,.08],[.36,.47,.35],2);
    fang(head,porcelain,[0,.06,.13],[0,-.44,.21],.31,.12);
    fang(head,porcelain,[0,.1,.33],[0,-.1,.48],.08);
    box(head,this.clot,[0,-.23,.365],[.12,.024,.032]);
    for (const s of sides) {
      box(head,this.coal,[s*.145,.015,.394],[.155,.036,.05]).rotation.z = s*.15;
      cord(head,this.red,.019,[s*.18,.01,.406],[s*.17,-.14,.37],[s*.12,-.26,.34]);
      for (let i=0;i<5;i++) {
        cord(head,i%2?this.bone:this.ivory,.06,
          [s*.08,.42,-.04],[s*(.31+.04*i),.3-i*.074,0],[s*(.46+.065*i),-.3,-.12],[s*(.36+.13*i),-1.04,-.38]);
      }
      const shoulder = group(spine,0,0,0);
      cord(shoulder, porcelain,.145,[0,.61,0],[s*.77,.73,-.04],[s*1.24,.5,-.17],[s*1.48,1.15,-.42]);
      cord(shoulder,this.red,.08,[s*1.48,1.15,-.42],[s*1.62,1.83,-.51],[s*2.3,2.8,-.7]);
      for (let j=0;j<4;j++) {
        const y = .56 - j*.24;
        cord(spine,this.ivory,.083,[s*.15,y,-.25],[s*.77,y+.04,-.18],[s*(1.09-j*.11),y,.22],[s*(.86-j*.1),y-.18,.54]);
        fang(spine,this.ivory,[s*(.86-j*.1),y-.18,.54],[s*(.71-j*.09),y-.31,.61],.085);
      }
      for (let i=0;i<10;i++) {
        const a = i*.3;
        const vein = cord(spine,i%2 ? this.red : this.clot,.044+i%3*.033,
          [0,-.55,0],[s*(.2+a*.17),-.99,0],[s*(.5+a*.3),-1.53+a*.26,-.34],
          [s*(1.22+a*.58),-1.72+a*.77,-.85],[s*(2.95+.22*a),-1.9+a*1.6,-1.84]);
        this.updates.push(t => { vein.rotation.z = s*.036*Math.sin(t*2+i*.83); });
      }
      const heart = group(spine,s*.39,.12,.53);
      const mat = s < 0 ? weak : crimson;
      bulb(heart,mat,[-.115,.1,0],[.2,.21,.18],2);
      bulb(heart,mat,[.115,.1,0],[.2,.21,.18],2);
      fang(heart,mat,[0,.12,0],[0,-.39,0],.288,.043);
      cord(heart,mat,.052,[0,.14,0],[s*.11,.43,0],[s*.25,.32,-.2]);
      const halo = hoop(heart, mat, [0,0,0], .38,.022);
      this.updates.push((t,dt) => {
        const stop = (this.cinema ?? 0) > (s < 0 ? .055 : .15);
        const beat = Math.pow((1+Math.sin(t*6.1+s*1.54))*.5, 4);
        heart.scale.setScalar(stop ? .66 : .88+beat*(s<0?.19:.42));
        mat.emissiveIntensity = stop ? 0 : .59+beat*1.7;
        halo.visible = !stop;
        halo.scale.setScalar(1+beat*.26);
        heart.position.x = T.MathUtils.damp(heart.position.x,s*(this.boss.turn >= 8 ? .87 : .39),6,dt);
        shoulder.rotation.z = s*.05*Math.sin(t*2);
      });
    }
    for (let i=-1;i<=1;i++) {
      const shade = i === 0 ? this.red : crimson;
      const spear = group(root,i*1.92,1.6,0);
      spear.rotation.y = i * .41;
      spear.rotation.x = .35;
      fang(spear,shade,[0,-.13,-1],[0,.02,.92],.112,.06);
      fang(spear,shade,[0,.02,.88],[0,.2,1.9],.24);
      hoop(spear,this.gold,[0,0,.91],.225,.023);
      const feed = cord(root,shade,.103,[0,1.9,-.24],[i*1.56,1.13,-.2],[i*2.27,2.27,-.58],[i*2.82,4.3,-.84]);
      const wave = hoop(root,crimson,[0,1.85,.41],1.68+i*.42,.045);
      this.updates.push((t,dt) => {
        const { turn, successes } = this.boss;
        const power = turn < 8 ? 3 - successes : 2 - successes;
        const factor = this.cinema !== undefined || (i === 0 ? turn <= 3 && power === 0 : i < 0 ? power < 3 : power < 2) ? 0 : 1;
        spear.visible = turn <= 3;
        feed.visible = turn >= 4 && turn <= 7;
        wave.visible = turn >= 8 && i <= 0 && power >= (i === 0 ? 1 : 2) && this.cinema === undefined;
        wave.scale.setScalar(1+.08*Math.sin(t*5+i));
        feed.scale.x = i ? 1 : .45;
        feed.scale.y = T.MathUtils.damp(feed.scale.y,factor,10,dt);
        spear.scale.setScalar(T.MathUtils.damp(spear.scale.x,factor,12,dt));
        spear.position.y = (i ? 1.95 : .58)+Math.sin(t*3+i)*.11;
        spear.position.z = this.action === 'spear' && this.impact > 0 ? (1-this.impact)*5 : 0;
      });
    }
    this.updates.push((t,dt) => {
      spine.rotation.z = T.MathUtils.damp(spine.rotation.z,this.boss.turn >= 4 ? Math.PI : 0,6,dt);
      spine.position.y = 1.91+.064*Math.sin(t*2.3);
      head.rotation.x = .18 + .09*Math.sin(t*2)+(this.cinema ?? 0)*.58;
      this.billow.scale.x = this.boss.turn >= 8 ? .76+.06*Math.sin(3*t) : 1;
      const heave = clamp(((this.cinema ?? 0)-.6)*6);
      porcelain.color.setRGB(1,.85-heave*.59,.74-heave*.46);
      this.billow.rotation.x = .055*Math.sin(Math.PI*heave);
    });
  }

  private abyss() {
    const sac = this.anchor('sac',1.49,1.14);
    const amber = skin(0xfda922, 0x633200);
    amber.transparent = true;
    amber.opacity = .43;
    amber.depthWrite = false;
    const liquid = skin(0xcbe83b, 0x68750d);
    const organ = group(sac,0,1.53,0);
    bulb(organ, amber, [0,0,0],[1.02,1.36,.96],3);
    const bile = bulb(organ,liquid,[0,0,0],[.9,1.07,.86],2);
    for (let i=0;i<9;i++) {
      const a = tau*i/9, x = Math.cos(a), z = Math.sin(a);
      cord(organ, i%3 ? this.gold : this.bone, .047,
        [0,1.54,0],[x*.84,.88,z*.82],[x,0,z*.92],[x*.7,-1,z*.69],[0,-1.35,0]);
      const bubble = bulb(organ,this.light,[x*.55,0,z*.56],[.077,.077,.077]);
      this.updates.push(t => { bubble.position.y = (t*.41+i*.52)%1.47-.74; });
    }
    cord(sac,this.clot,.24,[0,2.76,0],[-.3,3.3,-.2],[-1.28,3.04,-.86],[-2.44,4.5,-1.3]);
    const tongue = this.anchor('tongue',1.35,1.18);
    const curl = group(tongue,0,1.39,0);
    const coil: Point[] = [];
    for(let i=0;i<26;i++) {
      const a = i*.39, radius = .22+i*.041;
      const pt: Point = [Math.cos(a)*radius,Math.sin(a)*radius,.88-i*.047];
      coil.push(pt);
      if (i%2 || i < 6) continue;
      const tip: Point = [pt[0]*1.29,pt[1]*1.26,pt[2]+.34];
      fang(curl,this.ivory,pt,tip,.14,.083);
      fang(curl,this.ivory,tip,[tip[0]-.09,tip[1]-.18,tip[2]+.17],.087);
    }
    coil.push([-1.1,1.55,-.6],[.88,1.97,-1.23],[2.4,1.06,-1.31]);
    cord(curl,this.clot,.3,...coil);
    cord(curl,this.red,.075,...coil.map(([x,y,z]): Point => [x,y,z+.265]));
    const eye = this.anchor('core',1.92,1.67);
    const iris = group(eye,0,1.85,.53);
    bulb(eye,this.clot,[0,1.85,-.22],[2.39,1.89,.91],3);
    bulb(iris,this.ivory,[0,0,-.24],[1.84,1.39,.48],3);
    bulb(iris,this.red,[0,0,.1],[1.04,1.04,.29],3);
    for (let j=0;j<32;j++) {
      const a = j*tau/32;
      fang(iris,j%2 ? this.gold : this.light,[.92*Math.cos(a),.92*Math.sin(a),.23],
        [.58*Math.cos(a+.12),.58*Math.sin(a+.12),.38],.071);
    }
    const pupil = group(iris,0,0,.36);
    bulb(pupil,this.coal,[0,0,0],[.64,.85,.21],3);
    bulb(pupil,this.teal,[-.22,.33,.191],[.118,.12,.052]);
    for (const s of sides) {
      const jaw = group(this.billow,0,0,-5.75);
      const lid = group(this.billow,0,1.81,-5.97);
      bulb(lid,this.clot,[s*.72,0,0],[1.13,1.8,.72],2);
      for(let i=-5;i<=5;i++) {
        cord(lid,i%2 ? this.red : this.bone,.058,[s*1.96,i*.31,-.3],[s*1.05,i*.28,.62],[s*.03,i*.29,.68]);
      }
      for(let i=0;i<14;i++) {
        const x = s*(.26+i*.38);
        const len = .59+.5*Math.sin(i*6.95)**2;
        fang(jaw,this.ivory,[x,4,-.16],[x*.88,4-len,.28],.234);
        if (i > 4) fang(jaw,this.bone,[x,.03,-.35],[x*.92,len*.72,.13],.217);
      }
      for (let i=0;i<6;i++) {
        const z = i*.92;
        cord(jaw, i%2?this.red:this.clot,.21,[s*4.99,0,z],[s*4.44,1.5,z],[s*4.8,3,z-.45],[s*3.33,4.78,z-1]);
        fang(jaw,this.ivory,[s*4.69,2.86,z],[s*3.99,2.2,z+.13],.24);
      }
      this.updates.push((t,dt) => {
        const squeeze = (this.boss.turn >= 7 ? .62+.14*Math.sin(4*t) : 0) +
          (this.action === 'crush' ? .65*Math.sin(this.impact*Math.PI) : 0);
        jaw.position.x = s*(3.45*(this.cinema ?? 0) - squeeze + (this.motion ? Math.max(0,1-t)*1.2 : 0));
        lid.position.x = T.MathUtils.damp(lid.position.x,s*(this.boss.exposed ? 3.78 : 0),8,dt);
        lid.rotation.z = s*(this.boss.exposed ? -.44 : .033*Math.sin(2*t));
      });
    }
    for (let j=0;j<40;j++) {
      const dust = bulb(this.root,this.ivory,[0,0,0],[.028,.028,.028],0);
      this.updates.push(t => {
        dust.visible = [5,6,8,9].includes(this.boss.turn) && this.cinema === undefined;
        const d = (1-(t*.8+j*.24)%1)*5;
        dust.position.set(Math.cos(j*1.73)*d,1+Math.sin(j*1.73)*d*.55,-5+d);
      });
    }
    this.updates.push((t,dt) => {
      const { turn, exposed } = this.boss;
      const fill = [2,4,6,8,10].includes(turn) ? 1.15 : .72;
      bile.scale.y = T.MathUtils.damp(bile.scale.y,fill+.1*Math.sin(5*t),6,dt);
      bile.position.y = bile.scale.y-1.15;
      const spray = this.action === 'acid' ? Math.sin(Math.PI*this.impact) : 0;
      organ.scale.x = 1+.045*Math.sin(t*4)-.24*spray;
      organ.rotation.x = spray*.7;
      curl.rotation.z = .21*Math.sin(t*2.7)+ (this.action === 'sweep' ? this.impact*2.8 : 0);
      curl.scale.z = this.action === 'sweep' ? 1+3*Math.sin(this.impact*Math.PI) : 1;
      pupil.position.x = T.MathUtils.damp(pupil.position.x,this.gaze.x*.32,6,dt);
      pupil.position.y = T.MathUtils.damp(pupil.position.y,this.gaze.y*.19,6,dt);
      pupil.scale.setScalar(this.cinema !== undefined ? clamp(1-this.cinema*4) : .94+.065*Math.sin(t*3));
      iris.scale.y = T.MathUtils.damp(iris.scale.y,exposed ? 1 : .03,7,dt);
    });
  }

  sync(boss: BossState, enemies: readonly LabEnemyVisual[], selected: string | null) {
    if (!this.lastTurn && boss.id === 'abyss' && boss.turn === 1 && !boss.exposed) this.waveAge = 0;
    this.boss = boss;
    if (this.lastTurn !== boss.turn) {
      this.lastTurn = boss.turn;
      this.turnAge = 0;
    }
    for (const [id, a] of this.anchors) {
      const e = enemies.find(e => e.id === id);
      a.root.visible = !!e && (!!e.hp || a.hp > 0 || a.collapse < 1);
      if (!e) continue;
      a.tile = e.grid!.tile;
      if (!this.time && !e.hp) a.collapse = 1;
      if (a.hp > e.hp) a.recoil = 1;
      a.hp = e.hp;
      a.ring.visible = a.hp > 0 && id === selected;
      a.blast.visible = a.hp > 0 && !!e.inBlastRange;
      if (this.time === 0) a.root.position.z = tileDepth(a.tile);
    }
  }

  target(id: string | null) {
    const a = this.anchors.get(id as Part);
    return a?.root.localToWorld(new T.Vector3(0,a.aim,.52)) ?? new T.Vector3(0,1.3,-4);
  }
  marker(id: string | null) {
    const a = this.anchors.get(id as Part);
    return a?.hp ? a.root.position : undefined;
  }
  pick(ray: T.Raycaster) {
    let nearest = Infinity, result: Part | undefined;
    for (const [id,a] of this.anchors) {
      if (!a.hp || !a.root.visible) continue;
      const hit = ray.intersectObject(a.rig, true).find(h => h.object.visible && h.object.parent?.visible);
      if (hit && hit.distance < nearest) {
        nearest = hit.distance;
        result = id;
      }
    }
    return result;
  }
  strike(id: string) { this.action = id; this.impact = 1; }
  fixed(hit: FixedHit) {
    if (hit.type === 'resonance') { this.waveAge = 0; this.waveTo = hit.target; }
    else this.strike('break');
  }
  ending(progress: number) {
    this.cinema = progress;
    if (this.id === 'origin' && progress >= .54 && progress < .75) {
      this.waveAge = (progress-.54)/.21;
      this.waveTo = undefined;
    }
  }
  tick(dt: number) {
    const step = this.motion ? dt : 1;
    this.time += dt;
    this.turnAge += step;
    this.impact = Math.max(0,this.impact-step*2);
    const t = this.motion ? this.time : 0;
    for (const [id,a] of this.anchors) {
      a.recoil = Math.max(0,a.recoil-step*4);
      a.root.position.z = T.MathUtils.damp(a.root.position.z,tileDepth(a.tile),12,step);
      const convergence = (id === 'sac' || id === 'tongue') && this.boss.turn%2 === 0;
      a.root.position.x = T.MathUtils.damp(a.root.position.x,PARTS[id].x*(convergence?.69:1),8,step);
      if (!a.hp && !this.boss.finish) a.collapse = clamp(a.collapse+step*2.7);
      if (a.collapse >= 1) a.root.visible = false;
      a.rig.rotation.x = a.collapse*1.37 - a.recoil*.1;
      a.rig.position.y = -a.collapse*1.21;
      a.rig.position.z = -a.recoil*.14;
      const size = id === 'hearts' ? 1.23 : id === 'body' ? 1.06 : 1.1;
      a.rig.scale.setScalar(size*(1-a.collapse*.97));
      if (this.cinema !== undefined && this.id !== 'origin') a.rig.scale.multiplyScalar(clamp(1-this.cinema*1.47));
    }
    for (const update of this.updates) update(t,step);
    this.waveAge = clamp(this.waveAge+step*2.5);
    this.wave.visible = this.waveAge<1;
    if (this.wave.visible) {
      const dest = this.waveTo ? this.root.worldToLocal(this.target(this.waveTo)) : new T.Vector3(0,1,2);
      this.wave.position.lerpVectors(new T.Vector3(0,1.8,-6.8),dest,this.waveAge);
      this.wave.scale.setScalar(.4+this.waveAge*(this.waveTo ? 1.8 : 3.6));
      this.wave.material.opacity = Math.min(.85, 3*(1-this.waveAge));
    }
  }
  dispose() {
    this.root.removeFromParent();
    const materials = new Set<T.Material>();
    this.root.traverse(obj => {
      if (obj instanceof T.Mesh) {
        obj.geometry.dispose();
        materials.add(obj.material);
      }
    });
    materials.forEach(m => m.dispose());
    this.updates.length = 0;
    this.anchors.clear();
  }
}
