import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G9_MORAL_ALL_QUESTIONS } from "./g9-moral-u1-u3";
import type { QuizQuestionItem } from "./types";

export const GRADE_9_MORALITY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(G9_MORAL_ALL_QUESTIONS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG9MoralityBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_9_MORALITY_DECKS[lessonId] || null;
}
