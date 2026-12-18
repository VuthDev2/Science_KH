import { describe, expect, it } from "vitest";
import { computeGasLawState } from "../gas-laws";

describe("Boyle & Charles Gas Laws Engine", () => {
  it("obeys Boyle's Law (PV = constant) at fixed temperature", () => {
    const v2 = computeGasLawState({ mode: "boyle", molesN: 0.1, volumeL: 2.0, temperatureC: 25 });
    const v4 = computeGasLawState({ mode: "boyle", molesN: 0.1, volumeL: 4.0, temperatureC: 25 });
    expect(v2.pressureKpa).toBeCloseTo(v4.pressureKpa * 2, 0);
    expect(v2.pvProduct).toBeCloseTo(v4.pvProduct, 0);
  });

  it("obeys Charles's Law (V/T = constant) at fixed pressure", () => {
    const t20 = computeGasLawState({ mode: "charles", molesN: 0.1, volumeL: 2.0, temperatureC: 20 });
    const t100 = computeGasLawState({ mode: "charles", molesN: 0.1, volumeL: 2.0, temperatureC: 100 });
    expect(t100.volumeL).toBeGreaterThan(t20.volumeL);
    expect(t100.vOverTRatio).toBeCloseTo(t20.vOverTRatio, 3);
  });
});
