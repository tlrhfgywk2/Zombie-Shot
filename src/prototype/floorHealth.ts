export const HP_PER_FLOOR = 20;

// 항상 원본 체력으로 계산한다. 분열체와 소환수도 자신의 원본 수치를 사용한다.
export function floorHp(base: number, floor = 1) {
  return Math.max(1, Math.round(base * (100 + HP_PER_FLOOR * (floor - 1)) / 100));
}
