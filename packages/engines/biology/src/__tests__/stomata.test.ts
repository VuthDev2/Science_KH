import { describe, expect, it } from "vitest";
import { STOMATA_FIELDS, computeStomataDensity } from "../stomata";

describe("Leaf Stomata Engine", () => {
  it("provides higher stomatal density for sun leaves than shade or drought leaves", () => {
    expect(STOMATA_FIELDS.sun_leaf.trueCount).toBeGreaterThan(STOMATA_FIELDS.shade_leaf.trueCount);
    expect(STOMATA_FIELDS.sun_leaf.openRatio).toBeGreaterThan(STOMATA_FIELDS.drought_leaf.openRatio);
  });

  it("computes stomata density per mm^2", () => {
    const res = computeStomataDensity(24, 0.16);
    expect(res.densityPerMm2).toBe(150);
  });
});
