// ==============================================================================
// @sciencekh/engines/physics — Simple Machines: Levers & Pulleys (Lab 8.3)
// ==============================================================================

export interface LeverInput {
  loadForceN: number; // F_L
  loadDistanceCm: number; // d_L
  effortForceN: number; // F_E
  effortDistanceCm: number; // d_E
}

export interface LeverSolution {
  clockwiseTorqueNCm: number;
  counterClockwiseTorqueNCm: number;
  netTorqueNCm: number;
  isBalanced: boolean;
  tiltDeg: number;
  mechanicalAdvantage: number;
  overstretched: boolean;
}

export function solveLeverBalance(input: LeverInput): LeverSolution {
  const ccw = input.loadForceN * input.loadDistanceCm;
  const cw = input.effortForceN * input.effortDistanceCm;
  const net = cw - ccw;
  const isBalanced = Math.abs(net) <= 2.0;
  const tiltDeg = Math.max(-18, Math.min(18, net * 0.25));
  const ma = Number((input.loadForceN / Math.max(0.05, input.effortForceN)).toFixed(2));
  return {
    clockwiseTorqueNCm: Number(cw.toFixed(2)),
    counterClockwiseTorqueNCm: Number(ccw.toFixed(2)),
    netTorqueNCm: Number(net.toFixed(2)),
    isBalanced,
    tiltDeg: isBalanced ? 0 : Number(tiltDeg.toFixed(1)),
    mechanicalAdvantage: ma,
    overstretched: input.effortForceN > 10.0,
  };
}

export function solvePulleyEffort(
  loadForceN: number,
  pulleyType: "fixed" | "movable",
): { effortN: number; mechanicalAdvantage: number } {
  const ma = pulleyType === "movable" ? 2 : 1;
  return {
    effortN: Number((loadForceN / ma).toFixed(2)),
    mechanicalAdvantage: ma,
  };
}
