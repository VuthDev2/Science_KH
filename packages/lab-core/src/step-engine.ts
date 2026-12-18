// ==============================================================================
// @sciencekh/lab-core — Step, Checkpoint & Error Reveal Engine
// Never reveals expected values or percentage error until student submits.
// ==============================================================================

import type { LabCheckpoint, SubmissionResult } from "./types";

export function evaluateCheckpoint(
  checkpoint: LabCheckpoint,
  readouts: Record<string, number | string | boolean>,
  parameters: Record<string, number | string>,
): boolean {
  if (!checkpoint.targetKey || !checkpoint.expectedRange) return true;
  const raw = readouts[checkpoint.targetKey] ?? parameters[checkpoint.targetKey];
  if (typeof raw !== "number") return false;
  const [min, max] = checkpoint.expectedRange;
  return raw >= min && raw <= max;
}

export function evaluateStudentSubmission(
  quantityId: string,
  studentValue: number,
  expectedValue: number,
  tolerancePercent = 5,
): SubmissionResult {
  const denom = Math.abs(expectedValue) > 1e-9 ? Math.abs(expectedValue) : 1;
  const percentError = Number(
    ((Math.abs(studentValue - expectedValue) / denom) * 100).toFixed(2),
  );
  return {
    quantityId,
    studentValue,
    expectedValue: Number(expectedValue.toFixed(4)),
    percentError,
    withinTolerance: percentError <= tolerancePercent,
    submittedAt: Date.now(),
  };
}
