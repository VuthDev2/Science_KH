import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G10_HIST_U1_QUESTIONS } from "./g10-hist-u1";
import { G10_HIST_U2_U3_QUESTIONS } from "./g10-hist-u2-u3";
import type { QuizQuestionItem } from "./types";

const RAW_G10_HISTORY_QUESTIONS: Record<string, QuizQuestionItem[]> = {
  ...G10_HIST_U1_QUESTIONS,
  ...G10_HIST_U2_U3_QUESTIONS,
};

export const GRADE_10_HISTORY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G10_HISTORY_QUESTIONS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG10HistoryBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_10_HISTORY_DECKS[lessonId] || null;
}
