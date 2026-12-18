import { describe, expect, it } from "vitest";
import { computeResonanceTube, estimateSpeedFromResonances } from "../sound-resonance";

describe("Sound Resonance Tube Engine", () => {
  it("computes temperature-dependent speed of sound and L1/L2 resonance peaks", () => {
    const base = computeResonanceTube({
      frequencyHz: 512,
      temperatureC: 25,
      airColumnCm: 10,
    });
    expect(base.speedOfSoundMs).toBeCloseTo(346.45, 1);
    expect(base.L2Cm - base.L1Cm).toBeCloseTo(base.wavelengthCm / 2, 1);

    const atL1 = computeResonanceTube({
      frequencyHz: 512,
      temperatureC: 25,
      airColumnCm: base.L1Cm,
    });
    expect(atL1.isAtResonance).toBe(true);
    expect(atL1.nearestHarmonic).toBe(1);
    expect(atL1.intensity).toBeGreaterThan(0.95);

    const estV = estimateSpeedFromResonances(512, base.L1Cm, base.L2Cm);
    expect(estV).toBeCloseTo(base.speedOfSoundMs, 0);
  });
});
