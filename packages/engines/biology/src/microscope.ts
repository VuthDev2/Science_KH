// ==============================================================================
// @sciencekh/engines/biology — Optical Light Microscope Model & Specimens
// ==============================================================================

import type { LocalizedText } from "@lab-core/types";

export type SpecimenId = "onion" | "cheek";
export type ObjectivePower = 4 | 10 | 40;

export interface SpecimenDefinition {
  id: SpecimenId;
  name: LocalizedText;
  stainName: LocalizedText;
  optimalFocusUm: number;
  cellLengthUm: number;
  cellWidthUm: number;
}

export const SPECIMEN_LIBRARY: Record<SpecimenId, SpecimenDefinition> = {
  onion: {
    id: "onion",
    name: { km: "កោសិកាស្បែកខ្ទឹមបារាំង", en: "Onion Epidermal Cells" },
    stainName: { km: "អ៊ីយ៉ូត (Iodine)", en: "Iodine Stain" },
    optimalFocusUm: 52,
    cellLengthUm: 200,
    cellWidthUm: 65,
  },
  cheek: {
    id: "cheek",
    name: { km: "កោសិកាស្រទាប់ថ្ពាល់", en: "Human Cheek Epithelial Cells" },
    stainName: { km: "មេទីឡែនខៀវ (Methylene Blue)", en: "Methylene Blue" },
    optimalFocusUm: 68,
    cellLengthUm: 60,
    cellWidthUm: 45,
  },
};

/**
 * Computes optical blur in px. Depth of field is much shallower at 40x
 * than at 4x, requiring fine focus adjustment.
 */
export function computeFocusBlurPx(
  focusUm: number,
  optimalFocusUm: number,
  objective: ObjectivePower,
): number {
  const diff = Math.abs(focusUm - optimalFocusUm);
  const sensitivity = objective === 40 ? 0.55 : objective === 10 ? 0.25 : 0.1;
  return Number(Math.min(18, diff * sensitivity).toFixed(2));
}

/**
 * Returns true if the student uses the coarse focus knob dangerously at 40x,
 * cracking the glass slide.
 */
export function doesCoarseFocusCrackSlide(
  objective: ObjectivePower,
  knobType: "coarse" | "fine",
  deltaUm: number,
): boolean {
  return objective === 40 && knobType === "coarse" && Math.abs(deltaUm) > 0;
}
