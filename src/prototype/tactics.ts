import { isV24OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import { isRoundForEra, isSupport, knownAmmo, type Round } from './ammoCatalog';

export const ZONES = {
  cold: { name: '저온지대', detail: '냉각률 +25%p · 모든 이동 거리 −10%', coolingBps: 2500 },
  hot: { name: '고온지대', detail: '냉각률 −10%p · 적이 받는 피해 +10% · 열 100 초과 시 발사 불가, 강제 냉각으로 한 턴을 써서 열 50', coolingBps: -1000 },
  toxic: { name: '독성지대', detail: '5턴마다 체력 −1 · 상처와 폭발 피해 각각 +1', coolingBps: 0 },
  fog: { name: '안개지대', detail: '직접 타격마다 피해 −2 (최소 1) · 원거리 준비 +1턴', coolingBps: 0 },
} as const;
export type Zone = keyof typeof ZONES;
const gridZones: Record<Zone, string> = {
  cold: '냉각률 +25%p · 감염체 기동력 −10% (강습 포함)',
  hot: '냉각률 −10%p · 감염체가 받는 피해 +10% · 열 100 초과 시 발사 불가, 강제 냉각으로 한 턴을 써서 열 50',
  toxic: ZONES.toxic.detail,
  fog: '직접 타격 피해 −2 (최소 1) · 원거리 준비 +1턴',
};
export const zoneDetail = (zone: Zone, grid: boolean) => grid ? gridZones[zone] : ZONES[zone].detail;
export const zoneIds = Object.keys(ZONES) as Zone[];
export const overheated = (state: { zone?: Zone; weaponHeat: number }) => state.zone === 'hot' && state.weaponHeat > 100;

export const PERKS = {
  quick: { name: '빠른 손', detail: '매 턴 한 번, 장전하지 않은 손패 한 발을 버리고 새로 뽑습니다.' },
  reload: { name: '전술적 재장전', detail: '정규 탄창을 일부만 채워 사격하면 다음 턴에 2발 더 뽑습니다.' },
  reserve: { name: '예비 약실', detail: '손에 남은 미사용탄 중 1발을 무작위로 보존합니다.' },
  chamber: { name: '약실 이월', detail: '마지막 장전탄을 남겨 다음 사격에서 가장 먼저 쏩니다.' },
  confirm: { name: '확인 사살', detail: '매 턴 처음으로 적을 처치한 실탄을 다음 턴 손에 돌려받습니다.' },
} as const;
export type Perk = keyof typeof PERKS;
export const perkIds = Object.keys(PERKS) as Perk[];

export const MODS = {
  incendiary: { icon: '♨', name: '소이', value: 10, detail: '발사 후 추가 열 +10' },
  retain: { icon: '◇', name: '보존', detail: '미발사 시 이 실탄을 다음 턴까지 보존' },
  rapid: { icon: '»', name: '속사', value: 2, detail: '직접 타격 후 같은 대상에 기본 피해 2 한 번 추가' },
  preheat: { icon: '↑', name: '예열', value: 8, detail: '새로 뽑을 때 열 +8' },
  light: { icon: '＋', name: '경량', detail: '새로 뽑을 때 한 발 더 뽑기' },
  overcharge: { icon: '↯', name: '과충전', value: 10, detail: '첫 직격 기본 피해 +10 · 소진' },
  sustain: { icon: '✹', name: '기폭', detail: '기폭 시 폭발치 소모 없음' },
} as const;
export type Mod = keyof typeof MODS;
export const modIds = Object.keys(MODS) as Mod[];
export type PhysicalRound = { readonly id: number; readonly round: Round; readonly mod?: Mod };

export function compatible(mod: Mod, round: Round, era: BalanceEra = 'current') {
  if (!isRoundForEra(round, era)) return false;
  if (mod === 'overcharge') return isV24OrLater(era) && round !== 'stop' && knownAmmo[round].base > 0;
  if (mod === 'sustain') return !isSupport(round);
  if (mod === 'rapid') return round === 'copy' || knownAmmo[round].base > 0;
  return Object.hasOwn(MODS, mod);
}
export function canModify(mod: Mod, copy: PhysicalRound, era: BalanceEra = 'current') {
  return copy.mod !== mod && compatible(mod, copy.round, era);
}

export function reusable(copy: PhysicalRound) {
  return copy.round !== 'stop' && copy.mod !== 'overcharge' && knownAmmo[copy.round].base > 0;
}

export function modBadge(mod?: Mod) {
  if (!mod) return '';
  const info = MODS[mod];
  return `<span class="mod-badge" title="${info.detail}">${info.icon} ${info.name}</span>`;
}
