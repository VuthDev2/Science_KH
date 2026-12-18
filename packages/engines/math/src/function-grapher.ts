// ==============================================================================
// @sciencekh/engines/math — Function Evaluation, Tangent & Integral Engine
// Powered by mathjs for safe expression parsing across Web & Mobile.
// ==============================================================================

import { compile } from "mathjs";

export interface MathParams {
  a: number;
  b: number;
  c: number;
}

export interface CurvePoint {
  x: number;
  y: number | null;
}

export function compileMathExpression(expression: string) {
  const compiled = compile(expression);
  return (x: number, params: MathParams): number | null => {
    try {
      const val = compiled.evaluate({ x, a: params.a, b: params.b, c: params.c });
      if (typeof val === "number" && Number.isFinite(val)) return val;
      return null;
    } catch {
      return null;
    }
  };
}

export function sampleFunctionCurve(
  expression: string,
  params: MathParams,
  xMin = -6,
  xMax = 6,
  samples = 160,
): CurvePoint[] {
  const fn = compileMathExpression(expression);
  const pts: CurvePoint[] = [];
  const step = (xMax - xMin) / Math.max(2, samples);
  for (let i = 0; i <= samples; i++) {
    const x = xMin + i * step;
    pts.push({ x, y: fn(x, params) });
  }
  return pts;
}

export function computeTangentSlope(
  expression: string,
  params: MathParams,
  x0: number,
): number | null {
  const fn = compileMathExpression(expression);
  const h = 1e-5;
  const yPlus = fn(x0 + h, params);
  const yMinus = fn(x0 - h, params);
  if (yPlus === null || yMinus === null) return null;
  return Number(((yPlus - yMinus) / (2 * h)).toFixed(4));
}

/** Composite Simpson's Rule for definite integral over [x1, x2] */
export function computeDefiniteIntegral(
  expression: string,
  params: MathParams,
  x1: number,
  x2: number,
  intervals = 100,
): number | null {
  const fn = compileMathExpression(expression);
  const n = intervals % 2 === 0 ? intervals : intervals + 1;
  const h = (x2 - x1) / n;
  const y0 = fn(x1, params);
  const yn = fn(x2, params);
  if (y0 === null || yn === null) return null;

  let sum = y0 + yn;
  for (let i = 1; i < n; i++) {
    const y = fn(x1 + i * h, params);
    if (y === null) return null;
    sum += (i % 2 === 0 ? 2 : 4) * y;
  }
  return Number(((h / 3) * sum).toFixed(4));
}
