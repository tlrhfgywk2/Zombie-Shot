import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { dTuning } from '../run/dTuning';
import type { LabEnemy } from './labMonsters';

export const isDescentBoss = (value: string) => value === 'bloomLord' || value === 'listener';

// 주기 안에서는 닫힌 뒤에도 개방 기록을 남긴다. 세 번째 타격의 정산이 끝나야 개방된다.
export interface Flower {
  turn: number;
  leaves: number;
  threshold: number;
  openedAt?: number;
  until?: number;
  loss: number;
}

export function newFlower(turn = 1): Flower {
  return { turn, leaves: 3, loss: 0, threshold: dTuning.interrupt };
}

export const flowerOpen = (f: Flower) => f.until !== undefined && f.turn <= f.until;

export function peel(f: Flower): Flower {
  if (!f.leaves) return f;
  const leaves = f.leaves - 1;
  return leaves ? { ...f, leaves } : { ...f, leaves, openedAt: f.turn, until: Math.min(f.turn + 1, Math.ceil(f.turn / 3) * 3) };
}

export function nextFlower(f: Flower) {
  return f.turn % 3 === 0 ? newFlower(f.turn + 1) : { ...f, turn: f.turn + 1 };
}

export interface Hearing {
  turn: number;
  odd: number;
  even: number;
  shots: number;
  limit: number;
  nextLimit: number;
}

export function allowance(turn: number, odd: number, even: number) {
  const pair = Math.ceil(turn / 2);
  return Math.max(2, odd + even - Math.min(pair, pair < dTuning.tightPair ? 2 : dTuning.subtraction));
}

export function hearingPair(turn: number, loadout: LoadoutSnapshot): Hearing {
  const capacity = (offset: number) => getMagazineCapacity(loadout, undefined, 'p220', 'current', turn - 1 + offset);
  const odd = capacity(0);
  const even = capacity(1);
  return { turn, odd, even, shots: 0, limit: allowance(turn, odd, even), nextLimit: allowance(turn + 2, capacity(2), capacity(3)) };
}

// 장비를 받지 않는 적 행동 예고는 이미 확정된 다음 한도를 사용한다.
// 첫 사격 이후에는 초동 확장이 끝나므로 두 용량이 모두 첫 쌍의 짝수 턴과 같다.
export function nextHearing(h: Hearing, loadout?: LoadoutSnapshot): Hearing {
  const turn = h.turn + 1;
  if (turn % 2 === 0) return { ...h, turn };
  if (loadout) return hearingPair(turn, loadout);
  return { turn, odd: h.even, even: h.even, shots: 0, limit: h.nextLimit, nextLimit: allowance(turn + 2, h.even, h.even) };
}

export const hearingDamage = (h: Hearing) => h.turn % 2 ? 0 : h.shots > h.limit ? 2 : h.turn >= 8 ? 1 : 0;
export const rootDamage = (f: Flower) => f.turn % 3 === 0 && f.loss < f.threshold ? 2 : 0;

export function bossCue({ flower: f, hearing: h }: LabEnemy) {
  if (f) {
    const until = 3 - (f.turn - 1) % 3;
    const status = f.loss >= f.threshold ? '뿌리 관통 차단' : `차단 ${f.loss}/${f.threshold}`;
    if (flowerOpen(f)) return `만개 ×1.5 · ${f.until}턴까지 · ${status}`;
    if (f.openedAt) return f.loss >= f.threshold ? status : '개방 종료 · 이번 턴 처치 시 안전';
    return `잎 ${f.leaves}/3 · ${f.leaves === 1 ? '다음 직접 타격 직후 만개' : '관통까지 ' + until + '회 사격'}`;
  }
  if (h) {
    const left = h.limit - h.shots;
    return `누적 ${h.shots}/${h.limit} · ${left < 0 ? '초과 ' + -left : '안전 ' + left}발`;
  }
  return '';
}
