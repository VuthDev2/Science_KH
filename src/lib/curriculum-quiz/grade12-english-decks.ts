import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G12_ENG_U1_QUESTIONS } from "./g12-eng-u1";
import { G12_ENG_U2_QUESTIONS } from "./g12-eng-u2";
import type { QuizQuestionItem } from "./types";

const RAW_G12_ENG_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G12_ENG_U1_QUESTIONS,
  ...G12_ENG_U2_QUESTIONS,
};

export const GRADE_12_ENGLISH_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G12_ENG_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG12EnglishBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_12_ENGLISH_DECKS[lessonId] || null;
}
