import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G10_CHEM_U1_U2_QUESTIONS } from "./g10-chem-u1-u2";
import { G10_CHEM_U3_U4_QUESTIONS } from "./g10-chem-u3-u4";
import type { QuizQuestionItem } from "./types";

const RAW_G10_CHEMISTRY_QUESTIONS: Record<string, QuizQuestionItem[]> = {
  ...G10_CHEM_U1_U2_QUESTIONS,
  ...G10_CHEM_U3_U4_QUESTIONS,
};

export const GRADE_10_CHEMISTRY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G10_CHEMISTRY_QUESTIONS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG10ChemistryBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_10_CHEMISTRY_DECKS[lessonId] || null;
}
