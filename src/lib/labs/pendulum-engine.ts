// ==============================================================================
// ScienceKH — Pure Scientific Engine: Simple Pendulum & SHM (Grade 12 Bac II)
// MoEYS Grade 12 Physics (les-g12-phys-04): T = 2 * pi * sqrt(L / g)
// ==============================================================================

export interface PendulumInput {
  lengthM: number;       // String length L (0.2 - 2.5 m)
  massKg: number;        // Bob mass m (0.1 - 2.0 kg) — verifies T is independent of m!
  gravityMs2: number;    // g (Earth = 9.81, Moon = 1.62, Mars = 3.71 m/s²)
  amplitudeDeg: number;  // Initial angle θ₀ (5° - 25°, small-angle regime)
  timeS: number;         // Current simulation time t (s)
}

export interface PendulumResult {
  periodS: number;          // T = 2π√(L/g)
  frequencyHz: number;      // f = 1/T
  angularFreqRadS: number;  // ω = √(g/L)
  currentAngleDeg: number;  // θ(t) = θ₀ cos(ωt)
  maxSpeedMs: number;       // v_max = ω * L * θ₀(rad)
  potentialEnergyJ: number; // Ep = m g L (1 - cos θ)
  kineticEnergyJ: number;   // Ek = Em - Ep
  totalEnergyJ: number;     // Em = m g L (1 - cos θ₀)
}

export function calculatePendulum(input: PendulumInput): PendulumResult {
  const L = Math.max(0.1, input.lengthM);
  const m = Math.max(0.05, input.massKg);
  const g = Math.max(0.5, input.gravityMs2);
  const theta0Rad = (input.amplitudeDeg * Math.PI) / 180;

  const angularFreqRadS = Math.sqrt(g / L);
  const periodS = (2 * Math.PI) / angularFreqRadS;
  const frequencyHz = 1 / periodS;

  const currentThetaRad = theta0Rad * Math.cos(angularFreqRadS * input.timeS);
  const currentAngleDeg = (currentThetaRad * 180) / Math.PI;
  const maxSpeedMs = angularFreqRadS * L * theta0Rad;

  const totalEnergyJ = m * g * L * (1 - Math.cos(theta0Rad));
  const potentialEnergyJ = m * g * L * (1 - Math.cos(currentThetaRad));
  const kineticEnergyJ = Math.max(0, totalEnergyJ - potentialEnergyJ);

  return {
    periodS: +periodS.toFixed(3),
    frequencyHz: +frequencyHz.toFixed(3),
    angularFreqRadS: +angularFreqRadS.toFixed(2),
    currentAngleDeg: +currentAngleDeg.toFixed(1),
    maxSpeedMs: +maxSpeedMs.toFixed(3),
    potentialEnergyJ: +potentialEnergyJ.toFixed(4),
    kineticEnergyJ: +kineticEnergyJ.toFixed(4),
    totalEnergyJ: +totalEnergyJ.toFixed(4),
  };
}
