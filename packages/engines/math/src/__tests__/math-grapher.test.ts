import { describe, expect, it } from "vitest";
import {
  compileMathExpression,
  computeTangentSlope,
  computeDefiniteIntegral,
} from "../function-grapher";

describe("Math Engine: Function Grapher & Calculus", () => {
  it("evaluates parameterized expressions via mathjs", () => {
    const fn = compileMathExpression("a * x^2 + b * x + c");
    expect(fn(3, { a: 2, b: -1, c: 4 })).toBe(2 * 9 - 3 + 4);
  });

  it("computes accurate tangent slopes for quadratic and trig functions", () => {
    expect(computeTangentSlope("a * x^2", { a: 1, b: 0, c: 0 }, 3)).toBeCloseTo(6, 3);
    expect(computeTangentSlope("sin(x)", { a: 1, b: 1, c: 0 }, 0)).toBeCloseTo(1, 3);
  });

  it("computes definite integrals accurately via Simpson's rule", () => {
    expect(computeDefiniteIntegral("x^2", { a: 1, b: 0, c: 0 }, 0, 1)).toBeCloseTo(1 / 3, 4);
    expect(computeDefiniteIntegral("sin(x)", { a: 1, b: 1, c: 0 }, 0, Math.PI)).toBeCloseTo(2, 4);
  });
});
