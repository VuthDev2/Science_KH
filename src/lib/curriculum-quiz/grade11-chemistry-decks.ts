import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G11_CHEM_U1_U2_QUESTIONS } from "./g11-chem-u1-u2";
import { G11_CHEM_U3_U4_QUESTIONS } from "./g11-chem-u3-u4";
import type { QuizQuestionItem } from "./types";

const RAW_G11_CHEMISTRY_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G11_CHEM_U1_U2_QUESTIONS,
  ...G11_CHEM_U3_U4_QUESTIONS,
};

export const GRADE_11_CHEMISTRY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G11_CHEMISTRY_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG11ChemistryBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_11_CHEMISTRY_DECKS[lessonId] || null;
}
