import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G10_BIO_U1_U2_QUESTIONS } from "./g10-bio-u1-u2";
import { G10_BIO_U3_U4_QUESTIONS } from "./g10-bio-u3-u4";
import type { QuizQuestionItem } from "./types";

const RAW_G10_BIOLOGY_QUESTIONS: Record<string, QuizQuestionItem[]> = {
  ...G10_BIO_U1_U2_QUESTIONS,
  ...G10_BIO_U3_U4_QUESTIONS,
};

export const GRADE_10_BIOLOGY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G10_BIOLOGY_QUESTIONS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG10BiologyBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_10_BIOLOGY_DECKS[lessonId] || null;
}
