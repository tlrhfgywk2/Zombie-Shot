export const WEAPON_HEAT_BALANCE = {
  initial: 0,
  damageMultiplierPerPoint: 0.01,
  turnCoolingBps: 5000,
  woundLossBps: 5000,
};

export const EXPLOSION_BALANCE = {
  diagnosticLaneRadius: 1,
  radiusMeters: 3,
  consumption: 0.5,
} as const;

export function heatDamagePercent(heat: number): number {
  return 100 + heat * (WEAPON_HEAT_BALANCE.damageMultiplierPerPoint * 100);
}

export function heatDamageMultiplier(heat: number): number {
  return heatDamagePercent(heat) / 100;
}

export function explosionConsumptionPercent(payload?: { consumption?: number; consumptionMultiplier?: number }): number {
  return ((payload?.consumption ?? EXPLOSION_BALANCE.consumption) * (payload?.consumptionMultiplier ?? 1)) * 100;
}
