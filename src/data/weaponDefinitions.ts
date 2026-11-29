export type WeaponId = 'p220' | 'm1911' | 'desertEagle' | 'm500';
export type WeaponTrait = 'neutral' | 'familyChain' | 'cylinder';
export interface WeaponDefinition {
  id: WeaponId; name: string; role: string; trait: WeaponTrait; traitLabel: string; traitDetail: string;
  baseMagazineCapacity: number; maximumMagazineCapacity: number; firepowerAdjustment: number;
  ratings: { magazine: string; firepower: string; difficulty: string };
}
export const WEAPON_DEFINITIONS: Record<WeaponId, WeaponDefinition> = {
  p220: {
    id: 'p220', name: 'P220', role: '기본 탄약으로도 안정적인 범용 권총', trait: 'neutral',
    traitLabel: '기본형', traitDetail: '기본 탄창 4발.',
    baseMagazineCapacity: 4, maximumMagazineCapacity: 6, firepowerAdjustment: 0,
    ratings: { magazine: '●●○', firepower: '●●●', difficulty: '●' },
  },
  m1911: {
    id: 'm1911', name: 'M1911 9mm', role: '4발 탄창과 같은 계열의 연속 사격', trait: 'familyChain',
    traitLabel: '같은 계열 연속 탄 · 주효과 +1', traitDetail: '직전 탄과 주계열이 같으면 이번 탄의 주효과만 +1. 계속 이어져도 +1이며 계열 변경·새 탄창에서 초기화됩니다.',
    baseMagazineCapacity: 4, maximumMagazineCapacity: 5, firepowerAdjustment: -1,
    ratings: { magazine: '●●●', firepower: '●●', difficulty: '●●' },
  },
  desertEagle: {
    id: 'desertEagle', name: '데저트 이글', role: '고화력 권총', trait: 'neutral',
    traitLabel: '기본형', traitDetail: '기본 탄창 4발.',
    baseMagazineCapacity: 4, maximumMagazineCapacity: 5, firepowerAdjustment: 1,
    ratings: { magazine: '●●○', firepower: '●●●●', difficulty: '●●●' },
  },
  m500: {
    id: 'm500', name: 'S&W M500', role: '4발 고정 · 강한 한 발과 실린더 도박', trait: 'cylinder',
    traitLabel: '실린더 회전 · 첫 탄 주효과 +50%', traitDetail: '장전 뒤 수정할 수 없으며 순서 유지 또는 회전을 한 번만 선택합니다. 회전은 다른 시작 칸을 고르고 원형 순서를 보존합니다. 결과를 확인한 뒤 발사하며 첫 탄 주효과만 1.5배 반올림합니다.',
    baseMagazineCapacity: 4, maximumMagazineCapacity: 4, firepowerAdjustment: 2,
    ratings: { magazine: '●●', firepower: '●●●●●', difficulty: '●●●●' },
  },
};
export const WEAPON_ORDER = Object.keys(WEAPON_DEFINITIONS) as WeaponId[];
