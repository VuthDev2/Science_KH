import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G11_GEO_U1_QUESTIONS } from "./g11-geo-u1";
import type { QuizQuestionItem } from "./types";

const RAW_G11_GEO_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G11_GEO_U1_QUESTIONS,
};

export const GRADE_11_GEOGRAPHY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G11_GEO_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG11GeographyBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_11_GEOGRAPHY_DECKS[lessonId] || null;
}
