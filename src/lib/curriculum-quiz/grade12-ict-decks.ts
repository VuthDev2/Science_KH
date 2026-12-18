import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G12_ICT_U1_QUESTIONS } from "./g12-ict-u1";
import { G12_ICT_U2_QUESTIONS } from "./g12-ict-u2";
import type { QuizQuestionItem } from "./types";

const RAW_G12_ICT_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G12_ICT_U1_QUESTIONS,
  ...G12_ICT_U2_QUESTIONS,
};

export const GRADE_12_ICT_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G12_ICT_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG12ICTBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_12_ICT_DECKS[lessonId] || null;
}
