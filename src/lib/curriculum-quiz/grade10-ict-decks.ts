import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G10_ICT_U1_U2_QUESTIONS } from "./g10-ict-u1-u2";
import { G10_ICT_U3_QUESTIONS } from "./g10-ict-u3";
import type { QuizQuestionItem } from "./types";

const RAW_G10_ICT_QUESTIONS: Record<string, QuizQuestionItem[]> = {
  ...G10_ICT_U1_U2_QUESTIONS,
  ...G10_ICT_U3_QUESTIONS,
};

export const GRADE_10_ICT_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G10_ICT_QUESTIONS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG10ICTBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_10_ICT_DECKS[lessonId] || null;
}
