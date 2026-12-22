export const HP_PER_FLOOR = 20;

// 항상 원본 체력으로 계산한다. 분열체와 소환수도 자신의 원본 수치를 사용한다.
export function floorHp(base: number, floor = 1) {
  return Math.max(1, Math.round(base * (100 + HP_PER_FLOOR * (floor - 1)) / 100));
}

// 평균을 6배한 정수. k[i] / k[i-1] = (B[i-1] + 2B[i]) / (3B[i]).
// 최대 곱도 안전한 정수 범위 안에 두고, 개체별 마지막 나눗셈에서만 반올림한다.
const first = [495, 760, 2438, 2760];
const later = [1566, 1566, 2438, 2760];
export function operationHp(base: number, floor: number, group: 1 | 2 | 3 | 4 = 1) {
  const means = floor === 1 ? first : later;
  let numerator = base * (9 + floor);
  let denominator = 10;
  for (let i = 1; i < group; i++) {
    const current = means[i]!;
    if (means[i - 1] === current) continue;
    numerator *= means[i - 1]! + 2 * current;
    denominator *= 3 * current;
  }
  return Math.max(1, Math.round(numerator / denominator));
}
