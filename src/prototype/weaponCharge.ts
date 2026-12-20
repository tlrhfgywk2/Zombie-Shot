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

export interface WeaponShock {
  weaponCharge?: Charge;
  weaponChargeRate?: Charge;
}

export function addAmount(a: ExactAmount, b: ExactAmount): ExactAmount {
  if (typeof a === 'number' && typeof b === 'number' && Number.isSafeInteger(a + b)) return a + b;
  return exactAmount(BigInt(a) + BigInt(b));
}

export const shockHelp = '충전할 때마다 이번 교전의 턴당 충격 획득량이 1 증가합니다. '
  + '턴 시작 시 충격이 있으면 충격 계열 외 공격탄 한 발에 방출을 예약할 수 있습니다. '
  + '방출 시 대상의 남은 체력과 관계없이 보유 충격을 모두 소모합니다.';

export function formatGrant(total: number, events?: readonly number[]) {
  return events && events.length > 1 ? `+${events[0]}×${events.length}` : '+' + total;
}

export function formatCharge(value: Charge = 0) {
  const digits = String(value);
  return digits.length <= 6 ? digits : `${digits[0]}.${digits.slice(1, 3)}×10^${digits.length - 1}`;
}
