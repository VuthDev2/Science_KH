import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G9_HIST_U1_U3_DECKS } from "./g9-hist-u1-u3";
import type { QuizQuestionItem } from "./types";

export const GRADE_9_HISTORY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(G9_HIST_U1_U3_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG9HistoryBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_9_HISTORY_DECKS[lessonId] || null;
}
