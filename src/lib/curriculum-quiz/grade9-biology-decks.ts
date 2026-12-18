import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G9_BIO_U1_U3_DECKS } from "./g9-bio-u1-u3";
import { G9_BIO_U4_U5_DECKS } from "./g9-bio-u4-u5";
import type { QuizQuestionItem } from "./types";

const RAW_GRADE_9_BIOLOGY_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G9_BIO_U1_U3_DECKS,
  ...G9_BIO_U4_U5_DECKS,
};

export const GRADE_9_BIOLOGY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_GRADE_9_BIOLOGY_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG9BiologyBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_9_BIOLOGY_DECKS[lessonId] || null;
}
