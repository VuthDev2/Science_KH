import { describe, expect, it } from "vitest";
import { computeSoilDrainage } from "../soil";

describe("Earth Engine: Soil Permeability (Lab 7.4)", () => {
  it("drains sand fastest, loam intermediate, and clay slowest", () => {
    const sand = computeSoilDrainage("sand", 5, 100, true);
    const loam = computeSoilDrainage("loam", 5, 100, true);
    const clay = computeSoilDrainage("clay", 5, 100, true);
    expect(sand.drainedMl).toBeGreaterThan(loam.drainedMl);
    expect(loam.drainedMl).toBeGreaterThan(clay.drainedMl);
    expect(clay.retainedMl).toBeGreaterThan(80);
  });

  it("flags washout when cotton plug is omitted", () => {
    const res = computeSoilDrainage("sand", 2, 100, false);
    expect(res.washout).toBe(true);
  });
});
