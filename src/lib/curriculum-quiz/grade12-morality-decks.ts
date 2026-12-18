import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G12_MORAL_U1_QUESTIONS } from "./g12-moral-u1";
import { G12_MORAL_U2_QUESTIONS } from "./g12-moral-u2";
import type { QuizQuestionItem } from "./types";

const RAW_G12_MORAL_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G12_MORAL_U1_QUESTIONS,
  ...G12_MORAL_U2_QUESTIONS,
};

export const GRADE_12_MORALITY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G12_MORAL_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG12MoralityBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_12_MORALITY_DECKS[lessonId] || null;
}
