import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G11_KHMER_U1_QUESTIONS } from "./g11-khmer-u1";
import type { QuizQuestionItem } from "./types";

const RAW_G11_KHMER_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G11_KHMER_U1_QUESTIONS,
};

export const GRADE_11_KHMER_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G11_KHMER_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG11KhmerBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_11_KHMER_DECKS[lessonId] || null;
}
