import { describe, expect, it } from "vitest";
import { generateOnionRootTipCells, computeMitoticIndex } from "../mitosis";
import { computeChiSquare } from "../genetics";

describe("Mitosis & Chi-Square Genetics Engine", () => {
  it("computes mitotic index from onion root tip cells", () => {
    const cells = generateOnionRootTipCells();
    expect(cells.length).toBe(20);
    const mi = computeMitoticIndex(cells);
    expect(mi.dividing).toBe(8);
    expect(mi.mitoticIndexPct).toBe(40);
  });

  it("evaluates chi-square goodness of fit for 3:1 Mendelian ratio", () => {
    const goodFit = computeChiSquare([305, 95], [3, 1]);
    expect(goodFit.passesAt05).toBe(true);
    const badFit = computeChiSquare([200, 200], [3, 1]);
    expect(badFit.passesAt05).toBe(false);
  });
});
