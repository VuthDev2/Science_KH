// ==============================================================================
// @sciencekh/engines/physics — Series & Parallel DC Circuit Solver
// Includes realistic blown-fuse overcurrent consequence.
// ==============================================================================

export type CircuitTopology = "single" | "series" | "parallel";

export interface CircuitInput {
  topology: CircuitTopology;
  voltageV: number;
  r1Ohm: number;
  r2Ohm: number;
  fuseRatingA?: number;
}

export interface CircuitSolution {
  equivalentResistanceOhm: number;
  totalCurrentA: number;
  branch1CurrentA: number;
  branch2CurrentA: number;
  powerW: number;
  blownFuse: boolean;
}

export function solveCircuit(input: CircuitInput): CircuitSolution {
  const r1 = Math.max(0.05, input.r1Ohm);
  const r2 = Math.max(0.05, input.r2Ohm);
  const fuse = input.fuseRatingA ?? 2.0;

  let rEq = r1;
  if (input.topology === "series") {
    rEq = r1 + r2;
  } else if (input.topology === "parallel") {
    rEq = (r1 * r2) / (r1 + r2);
  }

  const totalCurrentA = input.voltageV / rEq;
  const blownFuse = totalCurrentA > fuse;

  if (blownFuse) {
    return {
      equivalentResistanceOhm: Number(rEq.toFixed(3)),
      totalCurrentA: 0,
      branch1CurrentA: 0,
      branch2CurrentA: 0,
      powerW: 0,
      blownFuse: true,
    };
  }

  const branch1CurrentA =
    input.topology === "parallel" ? input.voltageV / r1 : totalCurrentA;
  const branch2CurrentA =
    input.topology === "parallel"
      ? input.voltageV / r2
      : input.topology === "series"
        ? totalCurrentA
        : 0;

  return {
    equivalentResistanceOhm: Number(rEq.toFixed(3)),
    totalCurrentA: Number(totalCurrentA.toFixed(4)),
    branch1CurrentA: Number(branch1CurrentA.toFixed(4)),
    branch2CurrentA: Number(branch2CurrentA.toFixed(4)),
    powerW: Number((input.voltageV * totalCurrentA).toFixed(3)),
    blownFuse: false,
  };
}
