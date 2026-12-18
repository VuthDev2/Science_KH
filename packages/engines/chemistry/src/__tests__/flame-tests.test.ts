import { describe, expect, it } from "vitest";
import { evaluateFlameTest } from "../flame-tests";

describe("Flame Tests Engine", () => {
  it("identifies clean cation emission colors", () => {
    const cu = evaluateFlameTest({ selectedCation: "Cu2+", wireCleanedWithHCl: true });
    expect(cu.isContaminated).toBe(false);
    expect(cu.flameColorHex).toBe("#2DD4BF");

    const k = evaluateFlameTest({ selectedCation: "K+", wireCleanedWithHCl: true });
    expect(k.flameColorHex).toBe("#C084FC");
  });

  it("masks K+ with Na+ yellow when wire is not cleaned with HCl", () => {
    const masked = evaluateFlameTest({
      selectedCation: "K+",
      wireCleanedWithHCl: false,
      previousCation: "Na+",
    });
    expect(masked.isContaminated).toBe(true);
    expect(masked.flameColorHex).toBe("#FACC15");
  });

  it("filters out Na+ glare when cobalt glass is used", () => {
    const filtered = evaluateFlameTest({
      selectedCation: "K+",
      wireCleanedWithHCl: false,
      previousCation: "Na+",
      cobaltGlass: true,
    });
    expect(filtered.isContaminated).toBe(false);
    expect(filtered.cobaltGlassFiltered).toBe(true);
    expect(filtered.flameColorHex).toBe("#C084FC");
  });
});
