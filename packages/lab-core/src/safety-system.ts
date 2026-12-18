// ==============================================================================
// @sciencekh/lab-core — Safety & Consequence System
// Turns mistakes (blown fuse, overshot titration, broken slide, extreme angle)
// into memorable scientific lessons with "in a real lab, you would..." advice.
// ==============================================================================

import type { LabConsequenceEvent, LabSafetyRule } from "./types";

export function createConsequenceFromRule(rule: LabSafetyRule): LabConsequenceEvent {
  return {
    id: `conseq-${rule.id}-${Date.now()}`,
    ruleId: rule.id,
    severity: rule.severity,
    title: rule.title,
    whyHappened: rule.whyHappened,
    realLabAdvice: rule.realLabAdvice,
    timestamp: Date.now(),
  };
}
