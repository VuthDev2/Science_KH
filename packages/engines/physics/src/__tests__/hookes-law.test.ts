import { describe, expect, it } from "vitest";
import { computeHookesLaw, fitSpringConstant } from "../hookes-law";

describe("Hooke's Law Engine", () => {
  it("computes linear elastic extension F = k * x within 500 g limit", () => {
    const res100 = computeHookesLaw({ springType: "medium", massG: 100 });
    const res200 = computeHookesLaw({ springType: "medium", massG: 200 });
    expect(res100.isElasticLimitExceeded).toBe(false);
    expect(res100.permanentSetCm).toBe(0);
    expect(res200.trueExtensionCm).toBeCloseTo(res100.trueExtensionCm * 2, 1);
  });

  it("triggers permanent plastic deformation above 500 g", () => {
    const overloaded = computeHookesLaw({ springType: "soft", massG: 650 });
    expect(overloaded.isElasticLimitExceeded).toBe(true);
    expect(overloaded.permanentSetCm).toBeGreaterThan(0);

    const afterUnload = computeHookesLaw({
      springType: "soft",
      massG: 0,
      previouslyOverloaded: true,
      maxOverloadMassG: 650,
    });
    expect(afterUnload.permanentSetCm).toBeGreaterThan(0);
    expect(afterUnload.trueExtensionCm).toBe(afterUnload.permanentSetCm);
  });

  it("fits spring constant k accurately from linear points", () => {
    const pts = [100, 200, 300, 400].map((m) => {
      const r = computeHookesLaw({ springType: "medium", massG: m });
      return { forceN: r.forceN, extensionCm: r.trueExtensionCm };
    });
    const fit = fitSpringConstant(pts);
    expect(fit).not.toBeNull();
    expect(fit!.kNm).toBeCloseTo(25, 0);
    expect(fit!.rSquared).toBeGreaterThan(0.99);
  });
});
