import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G12_BIO_U1_U2_QUESTIONS } from "./g12-bio-u1-u2";
import { G12_BIO_U3_U4_QUESTIONS } from "./g12-bio-u3-u4";
import type { QuizQuestionItem } from "./types";

const RAW_G12_BIO_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G12_BIO_U1_U2_QUESTIONS,
  ...G12_BIO_U3_U4_QUESTIONS,
};

export const GRADE_12_BIOLOGY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G12_BIO_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG12BiologyBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_12_BIOLOGY_DECKS[lessonId] || null;
}
