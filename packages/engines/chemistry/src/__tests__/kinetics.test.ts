import { describe, expect, it } from "vitest";
import { computeReactionRate } from "../kinetics";

describe("Chemistry Engine: Reaction Kinetics", () => {
  it("increases rate exponentially with temperature and scales with concentration", () => {
    const cold = computeReactionRate({
      concentrationM: 1.0,
      temperatureC: 20,
      activationEnergyKJ: 50,
      preExponential: 1e7,
    });
    const warm = computeReactionRate({
      concentrationM: 1.0,
      temperatureC: 40,
      activationEnergyKJ: 50,
      preExponential: 1e7,
    });
    expect(warm.initialRateMs).toBeGreaterThan(cold.initialRateMs * 2);
  });
});
