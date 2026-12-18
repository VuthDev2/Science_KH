import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G12_GEO_U1_QUESTIONS } from "./g12-geo-u1";
import { G12_GEO_U2_QUESTIONS } from "./g12-geo-u2";
import type { QuizQuestionItem } from "./types";

const RAW_G12_GEO_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G12_GEO_U1_QUESTIONS,
  ...G12_GEO_U2_QUESTIONS,
};

export const GRADE_12_GEOGRAPHY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G12_GEO_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG12GeographyBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_12_GEOGRAPHY_DECKS[lessonId] || null;
}
