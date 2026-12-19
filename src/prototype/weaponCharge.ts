/** 프레임과 JSON에는 안전한 정수 또는 십진 문자열만 남긴다. */
export type ExactAmount = number | string;
export type Charge = ExactAmount;

export function rawCharge(value: Charge = 0): bigint {
  if (typeof value === 'number' ? !Number.isSafeInteger(value) || value < 0 : !/^(0|[1-9]\d*)$/.test(value))
    throw new RangeError('충격은 0 이상의 정수여야 합니다.');
  return BigInt(value);
}

export function exactAmount(value: bigint): ExactAmount {
  if (value < 0n) throw new RangeError('음수는 저장할 수 없습니다.');
  return value <= Number.MAX_SAFE_INTEGER ? Number(value) : value.toString();
}

// 무한 체력 진단 표적은 보유 충격 전부를 피해로 받는다.
export function addAmount(a: ExactAmount, b: ExactAmount): ExactAmount {
  if (typeof a === 'number' && typeof b === 'number' && Number.isSafeInteger(a + b)) return a + b;
  return exactAmount(BigInt(a) + BigInt(b));
}

export function formatCharge(value: Charge = 0) {
  const digits = String(value);
  return digits.length <= 6 ? digits : `${digits[0]}.${digits.slice(1, 3)}×10^${digits.length - 1}`;
}
