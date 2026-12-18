// ==============================================================================
// @sciencekh/engines/chemistry — Arrhenius Reaction Rate & Kinetics Model
// ==============================================================================

const R_GAS = 8.314; // J/(mol*K)

export interface KineticsInput {
  concentrationM: number;
  temperatureC: number;
  activationEnergyKJ: number; // kJ/mol
  preExponential: number;
  order?: number;
}

export function computeReactionRate(input: KineticsInput): {
  rateConstant: number;
  initialRateMs: number;
} {
  const tempK = Math.max(200, input.temperatureC + 273.15);
  const eaJ = input.activationEnergyKJ * 1000;
  const k = input.preExponential * Math.exp(-eaJ / (R_GAS * tempK));
  const order = input.order ?? 1;
  const rate = k * Math.pow(Math.max(0, input.concentrationM), order);
  return {
    rateConstant: k,
    initialRateMs: rate,
  };
}
