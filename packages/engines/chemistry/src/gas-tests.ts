// ==============================================================================
// @sciencekh/engines/chemistry — Preparation & Testing of O2 and CO2 (Lab 8.2)
// ==============================================================================

export type GasType = "O2" | "CO2";

export interface GasTestState {
  activeGas: GasType;
  stopperSealed: boolean;
  collectedPct: number; // 0..100
  splintTestResult: "none" | "relight" | "extinguished" | "no-gas";
  limewaterMilky: boolean;
}

export function createInitialGasTestState(activeGas: GasType = "O2"): GasTestState {
  return {
    activeGas,
    stopperSealed: true,
    collectedPct: 0,
    splintTestResult: "none",
    limewaterMilky: false,
  };
}

export function generateGas(state: GasTestState): GasTestState {
  if (!state.stopperSealed) {
    return { ...state, collectedPct: 0 };
  }
  return { ...state, collectedPct: 100 };
}

export function testWithSplint(state: GasTestState): GasTestState {
  if (state.collectedPct < 50) {
    return { ...state, splintTestResult: "no-gas" };
  }
  return {
    ...state,
    splintTestResult: state.activeGas === "O2" ? "relight" : "extinguished",
  };
}

export function bubbleIntoLimewater(state: GasTestState): GasTestState {
  if (state.collectedPct < 50) return state;
  return {
    ...state,
    limewaterMilky: state.activeGas === "CO2",
  };
}
