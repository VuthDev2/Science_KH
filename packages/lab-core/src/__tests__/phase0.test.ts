import { describe, expect, it } from "vitest";
import {
  FixedTimestepLoop,
  applyReactionTimeNoise,
  applyMeterNoise,
  evaluateStudentSubmission,
  formatLabNumber,
  toKhmerDigits,
} from "@lab-core/index";
import { LabLocalRepository, MemoryStorageAdapter, trialsToCsv } from "@lab-storage/index";
import { labRegistry } from "@lab-content/index";

describe("Phase 0: lab-core runtime", () => {
  it("runs fixed-timestep simulation loop deterministically", () => {
    let steps = 0;
    const loop = new FixedTimestepLoop({
      fixedDt: 0.01,
      onStep: () => {
        steps++;
      },
    });
    loop.advance(0.055);
    expect(steps).toBe(5);
    expect(loop.getSimTime()).toBeCloseTo(0.05, 5);
  });

  it("applies bounded human reaction-time noise (+/-0.15s) and meter noise", () => {
    const noisyLow = applyReactionTimeNoise(2.0, 0.15, { rng: () => 0.01 });
    const noisyHigh = applyReactionTimeNoise(2.0, 0.15, { rng: () => 0.99 });
    expect(noisyLow).toBeGreaterThanOrEqual(1.85);
    expect(noisyHigh).toBeLessThanOrEqual(2.15);

    const meter = applyMeterNoise(7.0, 0.02, 2, { rng: () => 0.5 });
    expect(meter).toBeGreaterThanOrEqual(6.9);
    expect(meter).toBeLessThanOrEqual(7.1);
  });

  it("computes percentage error only upon submission", () => {
    const res = evaluateStudentSubmission("periodS", 2.04, 2.0, 5);
    expect(res.percentError).toBe(2);
    expect(res.withinTolerance).toBe(true);
  });

  it("formats Khmer numerals only when enabled", () => {
    expect(formatLabNumber(12.5, { decimals: 1, khmerNumerals: false })).toBe("12.5");
    expect(formatLabNumber(12.5, { decimals: 1, khmerNumerals: true })).toBe("១២.៥");
    expect(toKhmerDigits("2026")).toBe("២០២៦");
  });
});

describe("Phase 0: lab-storage adapter & CSV export", () => {
  it("persists trials, conclusions, progress, and exports CSV", () => {
    const repo = new LabLocalRepository(new MemoryStorageAdapter());
    repo.saveTrials("phys-pendulum", [
      {
        id: "t1",
        labId: "phys-pendulum",
        timestamp: 1700000000000,
        parameters: { lengthM: 1.0 },
        measuredValues: { periodS: 2.01 },
        notes: "10 swings = 20.1s",
      },
    ]);
    const loaded = repo.getTrials("phys-pendulum");
    expect(loaded).toHaveLength(1);
    expect(loaded[0].measuredValues.periodS).toBe(2.01);

    const csv = trialsToCsv(loaded);
    expect(csv).toContain("lengthM,periodS,notes");
    expect(csv).toContain("2.01");
  });
});

describe("Phase 0: lab-content registry & goal-first search", () => {
  it("filters by grade & subject and searches forgivingly in km + en", () => {
    const g12Physics = labRegistry.getByGradeAndSubject(12, "physics");
    expect(g12Physics.some((l) => l.id === "phys-pendulum")).toBe(true);

    expect(labRegistry.searchByGoal("measure gravity")[0]?.id).toBe("phys-pendulum");
    expect(labRegistry.searchByGoal("test pH")[0]?.id).toBe("chem-titration");
    expect(labRegistry.searchByGoal("see a cell")[0]?.id).toBe("bio-microscope");
    expect(labRegistry.searchByGoal("plot a function")[0]?.id).toBe("math-function-grapher");
    // Khmer goal search
    expect(labRegistry.searchByGoal("វាស់ទំនាញដី")[0]?.id).toBe("phys-pendulum");
    // Typo tolerance ("pendulm")
    expect(labRegistry.searchByGoal("pendulm")[0]?.id).toBe("phys-pendulum");
  });
});
