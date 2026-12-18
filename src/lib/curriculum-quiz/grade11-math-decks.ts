import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G11_MATH_U1_QUESTIONS } from "./g11-math-u1";
import { G11_MATH_U2_QUESTIONS } from "./g11-math-u2";
import { G11_MATH_U3_QUESTIONS } from "./g11-math-u3";
import { G11_MATH_U4_U5_QUESTIONS } from "./g11-math-u4-u5";
import type { QuizQuestionItem } from "./types";

const RAW_G11_MATH_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G11_MATH_U1_QUESTIONS,
  ...G11_MATH_U2_QUESTIONS,
  ...G11_MATH_U3_QUESTIONS,
  ...G11_MATH_U4_U5_QUESTIONS,
};

export const GRADE_11_MATH_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G11_MATH_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG11MathBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_11_MATH_DECKS[lessonId] || null;
}
