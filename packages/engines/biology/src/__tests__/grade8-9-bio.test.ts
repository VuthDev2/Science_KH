import { describe, expect, it } from "vitest";
import {
  createInitialLeafState,
  boilLeaf,
  placeInEthanolBath,
  rinseAndTestIodine,
  getIodineResultColor,
} from "../leaf-starch";
import { createInitialFlowerState, peelFlowerLayer } from "../flower-dissection";

describe("Biology Engine: Leaf Starch (Lab 8.1) & Flower Dissection (Lab 9.1)", () => {
  it("triggers ethanol ignition hazard if burner is ON, and stains sunlit leaf blue-black when safe", () => {
    let s = boilLeaf(createInitialLeafState("sunlit"));
    const unsafe = placeInEthanolBath(s);
    expect(unsafe.ethanolIgnitionHazard).toBe(true);

    s = { ...s, burnerOn: false };
    s = rinseAndTestIodine(placeInEthanolBath(s));
    expect(getIodineResultColor(s)).toBe("blue-black");
  });

  it("flags ovary damage on off-axis cut during hibiscus dissection", () => {
    const f = createInitialFlowerState();
    const damaged = peelFlowerLayer(f, "ovary-sliced", false);
    expect(damaged.ovaryDamaged).toBe(true);
    const clean = peelFlowerLayer(f, "sepals", true);
    expect(clean.removedLayers).toContain("sepals");
  });
});
