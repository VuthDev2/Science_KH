import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G12_MATH_U1_U2_QUESTIONS } from "./g12-math-u1-u2";
import { G12_MATH_U3_U4_QUESTIONS } from "./g12-math-u3-u4";
import { G12_MATH_U5_U6_U7_QUESTIONS } from "./g12-math-u5-u6-u7";
import type { QuizQuestionItem } from "./types";

const RAW_G12_MATH_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G12_MATH_U1_U2_QUESTIONS,
  ...G12_MATH_U3_U4_QUESTIONS,
  ...G12_MATH_U5_U6_U7_QUESTIONS,
};

export const GRADE_12_MATH_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G12_MATH_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG12MathBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_12_MATH_DECKS[lessonId] || null;
}
