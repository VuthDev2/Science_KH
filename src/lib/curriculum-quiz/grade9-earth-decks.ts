import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G9_EARTH_U1_U3_DECKS } from "./g9-earth-u1-u3";
import type { QuizQuestionItem } from "./types";

export const GRADE_9_EARTH_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(G9_EARTH_U1_U3_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG9EarthBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_9_EARTH_DECKS[lessonId] || null;
}
