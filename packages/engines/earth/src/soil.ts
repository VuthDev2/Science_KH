// ==============================================================================
// @sciencekh/engines/earth — Soil Permeability & Water Retention (Lab 7.4)
// Models Sand, Loam, and Clay drainage over 0..5 min with 100 mL water poured.
// ==============================================================================

export type SoilType = "sand" | "loam" | "clay";

export interface SoilDrainageResult {
  soil: SoilType;
  drainedMl: number;
  retainedMl: number;
  retentionPct: number;
  washout: boolean;
}

const MAX_DRAIN_FRACTION: Record<SoilType, number> = {
  sand: 0.86,
  loam: 0.54,
  clay: 0.14,
};

const RATE_CONSTANT_PER_MIN: Record<SoilType, number> = {
  sand: 1.4,
  loam: 0.65,
  clay: 0.25,
};

export function computeSoilDrainage(
  soil: SoilType,
  minutesElapsed: number,
  waterPouredMl = 100,
  hasCottonPlug = true,
): SoilDrainageResult {
  const t = Math.max(0, Math.min(5, minutesElapsed));
  const maxDrain = waterPouredMl * MAX_DRAIN_FRACTION[soil];
  const drainedMl = Number(
    (maxDrain * (1 - Math.exp(-RATE_CONSTANT_PER_MIN[soil] * t))).toFixed(1),
  );
  const retainedMl = Number(Math.max(0, waterPouredMl - drainedMl).toFixed(1));
  const retentionPct = Number(((retainedMl / Math.max(1, waterPouredMl)) * 100).toFixed(1));
  return {
    soil,
    drainedMl,
    retainedMl,
    retentionPct,
    washout: !hasCottonPlug && t > 0,
  };
}
