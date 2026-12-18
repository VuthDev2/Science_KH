import { describe, expect, it } from "vitest";
import {
  createInitialGasTestState,
  generateGas,
  testWithSplint,
  bubbleIntoLimewater,
} from "../gas-tests";

describe("Chemistry Engine: O2 & CO2 Gas Tests (Lab 8.2)", () => {
  it("relights glowing splint with O2 and turns limewater milky with CO2", () => {
    const o2 = testWithSplint(generateGas(createInitialGasTestState("O2")));
    expect(o2.splintTestResult).toBe("relight");

    const co2 = bubbleIntoLimewater(testWithSplint(generateGas(createInitialGasTestState("CO2"))));
    expect(co2.splintTestResult).toBe("extinguished");
    expect(co2.limewaterMilky).toBe(true);
  });

  it("collects zero gas if stopper is unsealed", () => {
    const leaked = generateGas({ ...createInitialGasTestState("O2"), stopperSealed: false });
    expect(leaked.collectedPct).toBe(0);
  });
});
