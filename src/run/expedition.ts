import { finalStage } from '../prototype/finalParts';
import { DEFAULT_ARENA, type Archetype, type EnemySetup } from '../prototype/labArena';
import type { StagePreset } from '../prototype/labPresets';
import { D, dPosition } from './dPlan';
import { dBaseline, dTuning } from './dTuning';
import { operationAt } from './operation';

// 01–04, 11, 18의 마지막 열은 고정 HP. 나머지는 개체별 기준 HP에서 한 번만 환산한다.
type Unit = [Archetype, number, number?];
const base = { remnant: 82, pouncer: 83, burstSac: 56, artillery: 115, rambeast: 145, bloomer: 202,
  skydancer: 150, dustwing: 100, bloodsucker: 140, stinger: 130, galeWing: 120, resonator: 110 };
const rows: Unit[][][] = [
  [[['remnant',7,82]]],
  [[['burstSac',7,46],['remnant',8,60]], [['pouncer',9,65],['remnant',8,78]]],
  [[['rambeast',9,107],['artillery',11,91]], [['pouncer',10,70],['artillery',11,91],['remnant',9,46]]],
  [[['colossus',10,301]]],
  [[['bloomer',10]]],
  [[['skydancer',9],['remnant',9]], [['skydancer',9],['pouncer',10],['burstSac',10]]],
  [[['bloomer',9],['artillery',11]], [['skydancer',9],['rambeast',10]]],
  [[['bloomer',9],['skydancer',8]]],
  [[['dustwing',9],['artillery',11]]],
  [[['bloodsucker',6],['dustwing',9],['remnant',10]], [['bloodsucker',6],['bloomer',10]]],
  [[['bloomLord',8,540]]],
  [[['stinger',10],['remnant',9]]],
  [[['galeWing',8],['remnant',12],['burstSac',12]], [['galeWing',9],['rambeast',13],['remnant',12]]],
  [[['stinger',10],['bloodsucker',6],['burstSac',10]], [['galeWing',8],['skydancer',12],['remnant',12]]],
  [[['galeWing',7],['stinger',10],['burstSac',12],['remnant',12]]],
  [[['resonator',10],['remnant',11]]],
  [[['resonator',10],['stinger',10],['pouncer',11]]],
  [[['listener',8,720]]],
];

export function dStage(seed: string, depth: number, branch?: number): StagePreset {
  const p = dPosition(depth);
  const route = operationAt(D, depth, seed).routes.find(r => r.branch === branch);
  if (!route) throw RangeError('편성 경로 오류');
  if (p.finalBoss) return finalStage(p.finalBoss);
  const units = rows[depth - 1]![(branch ?? 1) - 1]!;
  const enemies = units.map(([archetype, start, fixed], i): EnemySetup => {
    let tile = start;
    let hp = fixed ?? Math.round(base[archetype as keyof typeof base] * (depth + 39) / 40);
    if (depth === 3 && archetype === 'pouncer') tile = dTuning.openingLeap;
    if (depth === 8 && archetype === 'skydancer') tile = dTuning.skydancerTile;
    if (depth === 10 && archetype === 'bloodsucker') tile = dTuning.drainTile;
    if (depth === 15 && archetype === 'galeWing') {
      if (dTuning.galeHp !== dBaseline.galeHp) hp = dTuning.galeHp;
      tile = dTuning.galeTile;
    }
    if (archetype === 'resonator' && dTuning.counterScale !== 1) hp = Math.round(hp * dTuning.counterScale);
    return { id: route.id + '-e' + (i + 1), order: i + 1, archetype, hp, grid: { tile, credit: 0 },
      position: { x: (i - (units.length - 1) / 2) * 2.4, z: tile },
      ...(depth === 3 && archetype === 'artillery' && { overrides: { preparation: dTuning.openingPrep } }) };
  });
  return { version: 1, id: D + '-' + route.id, name: p.location, purpose: p.region, seed: 0, arena: { ...DEFAULT_ARENA }, enemies };
}
