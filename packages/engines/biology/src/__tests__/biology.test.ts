import { describe, expect, it } from "vitest";
import {
  computeFocusBlurPx,
  doesCoarseFocusCrackSlide,
  SPECIMEN_LIBRARY,
} from "../microscope";
import { simulateMonohybridCross, simulateDihybridCross } from "../genetics";

describe("Biology Engine: Microscope Optics & Safety", () => {
  it("produces zero blur at optimal focus and steeper blur at 40x", () => {
    const opt = SPECIMEN_LIBRARY.onion.optimalFocusUm;
    expect(computeFocusBlurPx(opt, opt, 40)).toBe(0);
    const blur4x = computeFocusBlurPx(opt + 10, opt, 4);
    const blur40x = computeFocusBlurPx(opt + 10, opt, 40);
    expect(blur40x).toBeGreaterThan(blur4x);
  });

  it("triggers cracked slide when coarse focus is used at 40x", () => {
    expect(doesCoarseFocusCrackSlide(4, "coarse", 5)).toBe(false);
    expect(doesCoarseFocusCrackSlide(40, "fine", 1)).toBe(false);
    expect(doesCoarseFocusCrackSlide(40, "coarse", 5)).toBe(true);
  });
});

describe("Biology Engine: Stochastic Genetics", () => {
  it("converges Aa x Aa monohybrid cross to ~3:1 over 4000 offspring", () => {
    const res = simulateMonohybridCross("Aa", "Aa", 4000);
    const domRatio = res.dominantCount / res.total;
    expect(domRatio).toBeGreaterThan(0.71);
    expect(domRatio).toBeLessThan(0.79);
  });

  it("converges AaBb x AaBb dihybrid cross to ~9:3:3:1 over 4000 offspring", () => {
    const res = simulateDihybridCross(4000);
    expect(res.AB / res.total).toBeCloseTo(9 / 16, 1);
    expect(res.ab / res.total).toBeCloseTo(1 / 16, 1);
  });
});
