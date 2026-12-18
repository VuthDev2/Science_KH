import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G12_KHMER_U1_U2_QUESTIONS } from "./g12-khmer-u1-u2";
import { G12_KHMER_U3_QUESTIONS } from "./g12-khmer-u3";
import type { QuizQuestionItem } from "./types";

const RAW_G12_KHMER_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G12_KHMER_U1_U2_QUESTIONS,
  ...G12_KHMER_U3_QUESTIONS,
};

export const GRADE_12_KHMER_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G12_KHMER_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG12KhmerBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_12_KHMER_DECKS[lessonId] || null;
}
