import { describe, expect, it } from "vitest";
import { analyzeWrongChoice, deterministicShuffleOptions } from "../mistake-feedback";

describe("Zero-AI Misconception & Mistake Review Helpers", () => {
  it("detects sign inversion errors", () => {
    const res = analyzeWrongChoice({
      questionType: "lab_calculation",
      selectedTextEn: "-9.8 m/s²",
      correctTextEn: "9.8 m/s²",
    });
    expect(res.category).toBe("sign_error");
  });

  it("detects SI unit scale (power of 10) errors", () => {
    const res = analyzeWrongChoice({
      questionType: "lab_calculation",
      selectedTextEn: "250 m",
      correctTextEn: "2.5 m",
    });
    expect(res.category).toBe("unit_scale");
  });

  it("detects factor-of-2 errors", () => {
    const res = analyzeWrongChoice({
      questionType: "lab_calculation",
      selectedTextEn: "20 J",
      correctTextEn: "10 J",
    });
    expect(res.category).toBe("factor_of_two");
  });

  it("shuffles options deterministically without losing items", () => {
    const opts = ["A", "B", "C", "D"];
    const s1 = deterministicShuffleOptions(opts, "q-123");
    const s2 = deterministicShuffleOptions(opts, "q-123");
    expect(s1).toEqual(s2);
    expect(s1.sort()).toEqual(opts);
  });
});
