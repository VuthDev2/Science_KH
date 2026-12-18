import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G10_MATH_U1_U2_QUESTIONS } from "./g10-math-u1-u2";
import { G10_MATH_U3_U4_QUESTIONS } from "./g10-math-u3-u4";
import { G10_MATH_U5_U6_QUESTIONS } from "./g10-math-u5-u6";
import type { QuizQuestionItem } from "./types";

const RAW_G10_MATH_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G10_MATH_U1_U2_QUESTIONS,
  ...G10_MATH_U3_U4_QUESTIONS,
  ...G10_MATH_U5_U6_QUESTIONS,
};

export const GRADE_10_MATH_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G10_MATH_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG10MathBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_10_MATH_DECKS[lessonId] || null;
}
