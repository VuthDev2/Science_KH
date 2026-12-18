import { describe, expect, it } from "vitest";
import { simulateDiceRolls, computeStatsSummary } from "../probability";

describe("Math Engine: Probability & Statistics", () => {
  it("converges fair 6-sided die mean toward 3.5 over 6000 rolls", () => {
    const res = simulateDiceRolls(6000, 6);
    expect(res.mean).toBeGreaterThan(3.35);
    expect(res.mean).toBeLessThan(3.65);
  });

  it("computes accurate mean and median", () => {
    const stats = computeStatsSummary([10, 2, 4, 8]);
    expect(stats.mean).toBe(6);
    expect(stats.median).toBe(6);
    expect(stats.min).toBe(2);
    expect(stats.max).toBe(10);
  });
});
