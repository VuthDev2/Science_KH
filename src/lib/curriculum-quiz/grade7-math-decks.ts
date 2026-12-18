// ==============================================================================
// Grade 7 Mathematics — Unified Per-Lesson Progressive Deck Registry (39 Blocks)
// Strictly ordered: Basic (Stages 1-2) -> Medium (Stages 3-4) -> Advanced (Stages 5-6)
// ==============================================================================

import type { QuizQuestionItem } from "./types";
import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G7_MATH_UNITS_1_2_DECKS } from "./g7-math-u1-u2";
import { G7_MATH_UNIT_3_DECKS } from "./g7-math-u3";
import { G7_MATH_UNITS_4_5_DECKS } from "./g7-math-u4-u5";

export const GRADE_7_MATH_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G7_MATH_UNITS_1_2_DECKS,
  ...G7_MATH_UNIT_3_DECKS,
  ...G7_MATH_UNITS_4_5_DECKS,
};

export function getG7MathBespokeDeck(lessonId: string): QuizQuestionItem[] | null {
  const deck = GRADE_7_MATH_DECKS[lessonId];
  if (!deck) return null;
  return deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx + 1));
}
