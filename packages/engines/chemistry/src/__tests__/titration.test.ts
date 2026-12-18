import { describe, expect, it } from "vitest";
import {
  advanceMixedVolume,
  computeEquivalenceVolumeMl,
  computeTitrationPh,
  isTitrationOvershot,
  type TitrationConfig,
} from "../titration";

describe("Chemistry Engine: Equilibrium Acid-Base Titration", () => {
  const strongBaseConfig: TitrationConfig = {
    acidId: "hcl",
    acidMolarity: 0.1,
    acidVolumeMl: 25,
    baseMolarity: 0.1,
    baseAddedMl: 0,
    indicatorId: "phenolphthalein",
  };

  it("computes initial pH = 1.00 for 0.10 M HCl and pH = 7.00 at equivalence", () => {
    expect(computeTitrationPh(strongBaseConfig)).toBeCloseTo(1.0, 2);

    const vEq = computeEquivalenceVolumeMl(strongBaseConfig);
    expect(vEq).toBeCloseTo(25.0, 4);

    const eqPh = computeTitrationPh({ ...strongBaseConfig, baseAddedMl: vEq });
    expect(eqPh).toBeCloseTo(7.0, 2);
  });

  it("computes weak acid (CH3COOH) buffer half-equivalence pH = pKa and basic endpoint", () => {
    const weakConfig: TitrationConfig = {
      ...strongBaseConfig,
      acidId: "ch3cooh",
      baseAddedMl: 12.5,
    };
    const pKa = -Math.log10(1.8e-5); // ~4.745
    expect(computeTitrationPh(weakConfig)).toBeCloseTo(pKa, 1);

    const eqWeakPh = computeTitrationPh({ ...weakConfig, baseAddedMl: 25.0 });
    expect(eqWeakPh).toBeGreaterThan(8.5);
  });

  it("mixes the flask slowly until the student swirls", () => {
    const sitting = advanceMixedVolume(10, 12, 0, 1);
    expect(sitting).toBeCloseTo(10.12, 2);

    const swirled = advanceMixedVolume(10, 12, 1, 0.2);
    expect(swirled).toBeCloseTo(12, 2);

    expect(advanceMixedVolume(12, 12, 0, 1)).toBe(12);
  });

  it("detects titration overshoot past V_eq + 2 mL", () => {
    expect(isTitrationOvershot({ ...strongBaseConfig, baseAddedMl: 25.2 })).toBe(false);
    expect(isTitrationOvershot({ ...strongBaseConfig, baseAddedMl: 27.5 })).toBe(true);
  });
});
