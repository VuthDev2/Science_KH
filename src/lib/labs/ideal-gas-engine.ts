// ==============================================================================
// ScienceKH — Pure Scientific Engine: Boyle-Mariotte & Ideal Gas Law (Grade 11)
// MoEYS Grade 11 Chemistry/Physics (les-g11-chem-06): PV = nRT
// ==============================================================================

export interface IdealGasInput {
  moles: number;       // n (0.5 - 3.0 mol)
  volumeLiters: number; // V (1.0 - 20.0 L)
  temperatureK: number; // T (200 - 600 K)
}

export interface PVPoint {
  volumeL: number;
  pressureAtm: number;
}

export interface IdealGasResult {
  pressureAtm: number;
  pressureKpa: number;
  temperatureC: number;
  pvConstant: number;     // P * V = nRT in L·atm
  avgSpeedFactor: number; // Relative to 300 K (sqrt(T/300))
  isothermCurve: PVPoint[];
}

const R_L_ATM = 0.08206; // L·atm / (mol·K)

export function calculateIdealGas(input: IdealGasInput): IdealGasResult {
  const n = Math.max(0.1, input.moles);
  const V = Math.max(0.5, input.volumeLiters);
  const T = Math.max(100, input.temperatureK);

  const pressureAtm = (n * R_L_ATM * T) / V;
  const pressureKpa = pressureAtm * 101.325;
  const temperatureC = T - 273.15;
  const pvConstant = n * R_L_ATM * T;
  const avgSpeedFactor = Math.sqrt(T / 300);

  const isothermCurve: PVPoint[] = [];
  for (let vol = 2; vol <= 20; vol += 1) {
    isothermCurve.push({
      volumeL: vol,
      pressureAtm: +((n * R_L_ATM * T) / vol).toFixed(2),
    });
  }

  return {
    pressureAtm: +pressureAtm.toFixed(2),
    pressureKpa: +pressureKpa.toFixed(1),
    temperatureC: +temperatureC.toFixed(1),
    pvConstant: +pvConstant.toFixed(2),
    avgSpeedFactor: +avgSpeedFactor.toFixed(2),
    isothermCurve,
  };
}
