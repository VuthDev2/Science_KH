import { describe, expect, it } from "vitest";
import { solveCircuit } from "../circuits";

describe("Physics Engine: DC Circuits & Fuse Protection", () => {
  it("computes series and parallel equivalent resistance and currents", () => {
    const series = solveCircuit({ topology: "series", voltageV: 12, r1Ohm: 20, r2Ohm: 40 });
    expect(series.equivalentResistanceOhm).toBe(60);
    expect(series.totalCurrentA).toBeCloseTo(0.2, 4);

    const parallel = solveCircuit({ topology: "parallel", voltageV: 12, r1Ohm: 20, r2Ohm: 20 });
    expect(parallel.equivalentResistanceOhm).toBe(10);
    expect(parallel.totalCurrentA).toBeCloseTo(1.2, 4);
    expect(parallel.branch1CurrentA).toBeCloseTo(0.6, 4);
  });

  it("blows the safety fuse on overcurrent (> 2.0 A)", () => {
    const overloaded = solveCircuit({ topology: "single", voltageV: 12, r1Ohm: 2, r2Ohm: 20 });
    expect(overloaded.blownFuse).toBe(true);
    expect(overloaded.totalCurrentA).toBe(0);
  });
});
