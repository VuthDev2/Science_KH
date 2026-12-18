import { describe, expect, it } from "vitest";
import { DENSITY_SAMPLES, computeCylinderLevelMl, computeDensity } from "../density";

describe("Physics Engine: Density & Displacement (Lab 7.3)", () => {
  it("computes water displacement volume and exact density", () => {
    const stone = DENSITY_SAMPLES[0]; // 62.5g, 2.5 g/cm3 -> 25.0 mL
    const v2 = computeCylinderLevelMl(50.0, stone, true);
    expect(v2).toBe(75.0);
    expect(computeDensity(stone.massG, v2 - 50.0)).toBeCloseTo(2.5, 2);
  });
});
