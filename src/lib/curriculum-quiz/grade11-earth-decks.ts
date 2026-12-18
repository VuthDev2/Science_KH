import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G11_EARTH_U1_U2_QUESTIONS } from "./g11-earth-u1-u2";
import { G11_EARTH_U3_U4_QUESTIONS } from "./g11-earth-u3-u4";
import type { QuizQuestionItem } from "./types";

const RAW_G11_EARTH_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G11_EARTH_U1_U2_QUESTIONS,
  ...G11_EARTH_U3_U4_QUESTIONS,
};

export const GRADE_11_EARTH_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G11_EARTH_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG11EarthBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_11_EARTH_DECKS[lessonId] || null;
}
