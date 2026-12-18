// ==============================================================================
// @sciencekh/engines/physics — Boyle's & Charles's Ideal Gas Laws (Grade 12)
// ==============================================================================

const R_KPA_L = 8.314; // kPa * L / (mol * K)

export type GasLawMode = "boyle" | "charles";

export interface GasLawInput {
  mode: GasLawMode;
  molesN: number;
  volumeL: number;
  temperatureC: number;
  fixedPressureKpa?: number;
}

export interface GasLawResult {
  mode: GasLawMode;
  pressureKpa: number;
  volumeL: number;
  temperatureK: number;
  temperatureC: number;
  pvProduct: number;
  vOverTRatio: number;
  particleSpeedFactor: number;
  isOverpressurized: boolean;
}

export function computeGasLawState(input: GasLawInput): GasLawResult {
  const n = Math.max(0.05, input.molesN);
  const temperatureK = Math.max(150, input.temperatureC + 273.15);

  let volumeL = Math.max(0.5, Math.min(6.0, input.volumeL));
  let pressureKpa = 101.3;

  if (input.mode === "boyle") {
    // Isothermal: P = nRT / V
    pressureKpa = (n * R_KPA_L * temperatureK) / volumeL;
  } else {
    // Isobaric Charles's Law: V = nRT / P
    pressureKpa = input.fixedPressureKpa ?? 101.3;
    volumeL = Math.min(6.0, (n * R_KPA_L * temperatureK) / pressureKpa);
  }

  const isOverpressurized = pressureKpa > 420;
  const particleSpeedFactor = Number(Math.sqrt(temperatureK / 298.15).toFixed(2));

  return {
    mode: input.mode,
    pressureKpa: Number(pressureKpa.toFixed(1)),
    volumeL: Number(volumeL.toFixed(2)),
    temperatureK: Number(temperatureK.toFixed(1)),
    temperatureC: Number((temperatureK - 273.15).toFixed(1)),
    pvProduct: Number((pressureKpa * volumeL).toFixed(1)),
    vOverTRatio: Number((volumeL / temperatureK).toFixed(5)),
    particleSpeedFactor,
    isOverpressurized,
  };
}
