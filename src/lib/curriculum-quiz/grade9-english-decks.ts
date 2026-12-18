import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G9_ENG_ALL_QUESTIONS } from "./g9-eng-u1-u3";
import type { QuizQuestionItem } from "./types";

export const GRADE_9_ENGLISH_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(G9_ENG_ALL_QUESTIONS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG9EnglishBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_9_ENGLISH_DECKS[lessonId] || null;
}
