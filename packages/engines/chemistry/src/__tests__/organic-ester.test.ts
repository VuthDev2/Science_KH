import { describe, expect, it } from "vitest";
import { computeOrganicSynthesis } from "../organic-ester";

describe("Esterification & Saponification Engine", () => {
  it("produces high ester yield with H2SO4 catalyst and reflux condenser", () => {
    const res = computeOrganicSynthesis({
      mode: "esterification",
      acid: "ethanoic",
      alcohol: "ethanol",
      hasH2SO4Catalyst: true,
      refluxCondenserOn: true,
      temperatureC: 75,
      timeMin: 30,
    });
    expect(res.ester.formula).toBe("CH₃COOCH₂CH₃");
    expect(res.isBoilOffHazard).toBe(false);
    expect(res.yieldPercent).toBeGreaterThan(45);
  });

  it("flags boil-off hazard above 78C when reflux condenser is off", () => {
    const res = computeOrganicSynthesis({
      mode: "esterification",
      acid: "ethanoic",
      alcohol: "ethanol",
      hasH2SO4Catalyst: true,
      refluxCondenserOn: false,
      temperatureC: 85,
      timeMin: 30,
    });
    expect(res.isBoilOffHazard).toBe(true);
    expect(res.yieldPercent).toBeLessThan(30);
  });
});
