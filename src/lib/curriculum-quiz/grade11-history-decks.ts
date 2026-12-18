import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G11_HIST_U1_QUESTIONS } from "./g11-hist-u1";
import type { QuizQuestionItem } from "./types";

const RAW_G11_HIST_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G11_HIST_U1_QUESTIONS,
};

export const GRADE_11_HISTORY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G11_HIST_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG11HistoryBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_11_HISTORY_DECKS[lessonId] || null;
}
