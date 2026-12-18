// ==============================================================================
// ScienceKH — Pure Scientific Engine: Ohm's Law & DC Circuits (Grade 9)
// MoEYS Grade 9 Physics (les-g9-phys-01 & les-g9-phys-02): U = R * I, P = U * I
// ==============================================================================

export type CircuitTopology = "single" | "series" | "parallel";

export interface OhmsLawInput {
  voltageV: number;          // Source voltage U (1.5 - 24 V)
  r1Ohm: number;             // Resistor R1 (5 - 200 Ω)
  r2Ohm: number;             // Resistor R2 for series/parallel (5 - 200 Ω)
  topology: CircuitTopology; // single (R1 only), series (R1+R2), parallel (R1||R2)
}

export interface UICurvePoint {
  voltageV: number;
  currentA: number;
}

export interface OhmsLawResult {
  equivalentResistanceOhm: number;
  totalCurrentA: number;
  totalCurrentMa: number;
  powerWatts: number;
  v1Volts: number;
  v2Volts: number;
  i1Amps: number;
  i2Amps: number;
  uiCurve: UICurvePoint[];
}

export function calculateOhmsLaw(input: OhmsLawInput): OhmsLawResult {
  const U = Math.max(0, input.voltageV);
  const R1 = Math.max(0.1, input.r1Ohm);
  const R2 = Math.max(0.1, input.r2Ohm);

  let eqR = R1;
  if (input.topology === "series") {
    eqR = R1 + R2;
  } else if (input.topology === "parallel") {
    eqR = (R1 * R2) / (R1 + R2);
  }

  const I = U / eqR;
  const power = U * I;

  let v1 = U;
  let v2 = 0;
  let i1 = I;
  let i2 = 0;

  if (input.topology === "series") {
    v1 = I * R1;
    v2 = I * R2;
    i1 = I;
    i2 = I;
  } else if (input.topology === "parallel") {
    v1 = U;
    v2 = U;
    i1 = U / R1;
    i2 = U / R2;
  }

  const uiCurve: UICurvePoint[] = [];
  for (let v = 0; v <= 24; v += 2) {
    uiCurve.push({
      voltageV: v,
      currentA: +(v / eqR).toFixed(3),
    });
  }

  return {
    equivalentResistanceOhm: +eqR.toFixed(2),
    totalCurrentA: +I.toFixed(3),
    totalCurrentMa: Math.round(I * 1000),
    powerWatts: +power.toFixed(2),
    v1Volts: +v1.toFixed(2),
    v2Volts: +v2.toFixed(2),
    i1Amps: +i1.toFixed(3),
    i2Amps: +i2.toFixed(3),
    uiCurve,
  };
}
