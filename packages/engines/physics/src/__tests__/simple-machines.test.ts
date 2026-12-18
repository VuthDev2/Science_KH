import { describe, expect, it } from "vitest";
import { solveLeverBalance, solvePulleyEffort } from "../simple-machines";

describe("Physics Engine: Levers & Pulleys (Lab 8.3)", () => {
  it("balances lever when F_E * d_E = F_L * d_L and detects >10N dynamometer overload", () => {
    const bal = solveLeverBalance({
      loadForceN: 2.0,
      loadDistanceCm: 20,
      effortForceN: 1.0,
      effortDistanceCm: 40,
    });
    expect(bal.isBalanced).toBe(true);
    expect(bal.mechanicalAdvantage).toBe(2);
    expect(bal.overstretched).toBe(false);

    const overload = solveLeverBalance({
      loadForceN: 5.0,
      loadDistanceCm: 40,
      effortForceN: 11.0,
      effortDistanceCm: 20,
    });
    expect(overload.overstretched).toBe(true);
  });

  it("computes fixed (MA=1) and movable (MA=2) pulley effort", () => {
    expect(solvePulleyEffort(4.0, "fixed").effortN).toBe(4.0);
    expect(solvePulleyEffort(4.0, "movable").effortN).toBe(2.0);
  });
});
