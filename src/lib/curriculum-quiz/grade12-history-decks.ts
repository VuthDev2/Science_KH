import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G12_HIST_U1_QUESTIONS } from "./g12-hist-u1";
import { G12_HIST_U2_QUESTIONS } from "./g12-hist-u2";
import type { QuizQuestionItem } from "./types";

const RAW_G12_HIST_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G12_HIST_U1_QUESTIONS,
  ...G12_HIST_U2_QUESTIONS,
};

export const GRADE_12_HISTORY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G12_HIST_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG12HistoryBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_12_HISTORY_DECKS[lessonId] || null;
}
