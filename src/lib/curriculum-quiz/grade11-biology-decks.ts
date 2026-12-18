import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G11_BIO_U1_U2_QUESTIONS } from "./g11-bio-u1-u2";
import { G11_BIO_U3_U4_QUESTIONS } from "./g11-bio-u3-u4";
import type { QuizQuestionItem } from "./types";

const RAW_G11_BIOLOGY_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G11_BIO_U1_U2_QUESTIONS,
  ...G11_BIO_U3_U4_QUESTIONS,
};

export const GRADE_11_BIOLOGY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G11_BIOLOGY_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG11BiologyBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_11_BIOLOGY_DECKS[lessonId] || null;
}
