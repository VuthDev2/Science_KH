// ==============================================================================
// @sciencekh/engines/chemistry — Mixture Separation (Fe + SiO2 + NaCl) (Lab 7.2)
// ==============================================================================

export interface SeparationState {
  ironRemovedG: number;
  waterAddedMl: number;
  stirred: boolean;
  filtered: boolean;
  sandResidueG: number;
  evaporatedPct: number; // 0..100
  saltCrystalsG: number;
  crystalSpitHazard: boolean;
}

export function createInitialSeparationState(): SeparationState {
  return {
    ironRemovedG: 0,
    waterAddedMl: 0,
    stirred: false,
    filtered: false,
    sandResidueG: 0,
    evaporatedPct: 0,
    saltCrystalsG: 0,
    crystalSpitHazard: false,
  };
}

export function sweepMagnet(state: SeparationState, totalIronG = 4.0): SeparationState {
  return { ...state, ironRemovedG: totalIronG };
}

export function addWaterAndStir(state: SeparationState, waterMl = 50): SeparationState {
  return {
    ...state,
    waterAddedMl: state.waterAddedMl + waterMl,
    stirred: true,
  };
}

export function filterMixture(state: SeparationState, totalSandG = 6.0): SeparationState {
  if (state.waterAddedMl < 20) return state;
  return { ...state, filtered: true, sandResidueG: totalSandG };
}

export function evaporateFiltrate(
  state: SeparationState,
  heatDeltaPct: number,
  flameIntensity: "gentle" | "high",
  totalSaltG = 5.0,
): SeparationState {
  if (!state.filtered) return state;
  const nextPct = Math.min(100, state.evaporatedPct + heatDeltaPct);
  const hazard = nextPct >= 95 && flameIntensity === "high";
  return {
    ...state,
    evaporatedPct: nextPct,
    saltCrystalsG: Number(((nextPct / 100) * totalSaltG).toFixed(2)),
    crystalSpitHazard: state.crystalSpitHazard || hazard,
  };
}
