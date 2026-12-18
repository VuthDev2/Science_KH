import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G12_EARTH_U1_U2_QUESTIONS } from "./g12-earth-u1-u2";
import { G12_EARTH_U3_QUESTIONS } from "./g12-earth-u3";
import type { QuizQuestionItem } from "./types";

const RAW_G12_EARTH_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G12_EARTH_U1_U2_QUESTIONS,
  ...G12_EARTH_U3_QUESTIONS,
};

export const GRADE_12_EARTH_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G12_EARTH_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG12EarthBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_12_EARTH_DECKS[lessonId] || null;
}
