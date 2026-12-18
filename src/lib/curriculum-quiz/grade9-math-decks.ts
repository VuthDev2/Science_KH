// ==============================================================================
// ScienceKH — Grade 9 Mathematics Bespoke 6-Stage Progressive Quiz Decks
// Official MoEYS Grade 9 Brevet (ឌីប្លូម) Curriculum (Units 1-5: 36 Blocks)
// Stages 1-2: Basic | Stages 3-4: Medium | Stages 5-6: Advanced
// ==============================================================================

import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G9_MATH_U1_U2_DECKS } from "./g9-math-u1-u2";
import { G9_MATH_U3_DECKS } from "./g9-math-u3";
import { G9_MATH_U4_U5_DECKS } from "./g9-math-u4-u5";
import type { QuizQuestionItem } from "./types";

const RAW_GRADE_9_MATH_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G9_MATH_U1_U2_DECKS,
  ...G9_MATH_U3_DECKS,
  ...G9_MATH_U4_U5_DECKS,
};

export const GRADE_9_MATH_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_GRADE_9_MATH_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG9MathBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_9_MATH_DECKS[lessonId] || null;
}
