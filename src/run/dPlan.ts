import type { FinalBoss } from '../prototype/finalParts';
import type { EncounterKind } from './operation';

export const D = 'expedition-d-v1';
export const D_VERSION = 28;
export const dVersion = (v: unknown): v is 26 | 27 | typeof D_VERSION => v === 26 || v === 27 || v === D_VERSION;
export const D_DEPTH = 21;

const regions = ['진입로', '감염 지대', '심층부', '진원지'];
const starts = [1, 5, 12, 19, D_DEPTH + 1];
const locations = ['정비 통로', '배수조', '검문 승강장', '탈출 수문', '부화실', '수직 갱도', '버려진 배양실',
  '교차 개화', '분진 회랑', '혈관 수로', '붉은 온실', '석회 가시밭', '환기 굴뚝', '역류 수로', '역풍 회랑',
  '무음 관측소', '공명 동굴', '청음실', '폐문', '기원실', '심연의 눈'];
const meters = [18, 42, 75, 108, 137, 169, 203, 242, 283, 324, 360, 395, 433, 474, 520, 573, 631, 688, 742, 801];
const final: FinalBoss[] = ['warden', 'origin', 'abyss'];
export const milestones = [4, 8, 11, 15, 18] as const;
export const dShops = [1,2,3,5,6,7,8,9,10,12,13,14,16,17,18] as const;

export function dPosition(depth: number) {
  if (!Number.isSafeInteger(depth) || depth < 1 || depth > D_DEPTH) throw RangeError('교전 번호 오류');
  // floor/slot은 현재 지역 안에서만 유지하는 저장 배열의 좌표다.
  const floor = starts.findIndex(n => n > depth);
  const start = starts[floor - 1]!;
  const finalBoss = final[depth - 19];
  const kinds: EncounterKind[] = [2,6,13].includes(depth) ? ['normal','danger']
    : [3,7,10,14].includes(depth) ? ['danger','anomaly']
    : [8,15].includes(depth) ? ['elite']
    : finalBoss || [4,11,18].includes(depth) ? ['boss'] : depth === 17 ? ['danger'] : ['normal'];
  const behavior = finalBoss ?? (depth === 4 ? 'colossus' : depth === 11 ? 'bloomLord' : depth === 18 ? 'listener' : undefined);
  const milestone = milestones.find(n => n >= depth);
  const shop = dShops.some(n => n === depth);
  const terminal = depth === D_DEPTH;
  return { depth, region: regions[floor-1]!, location: locations[depth-1]!, meters: meters[depth-1],
    floor, slot: depth - start + 1, size: starts[floor]! - start, kinds, finalBoss, behavior, milestone, shop,
    terminal, successor: terminal ? undefined : depth + 1, mutations: 0 };
}

export function dLabel(depth: number) {
  const p = dPosition(depth);
  return `${String(depth).padStart(2, '0')}교전 · ${p.region} · ${p.location} · ${p.meters ? p.meters + 'm' : '심도 미상'}`;
}
