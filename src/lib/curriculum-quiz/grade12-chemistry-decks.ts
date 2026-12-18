import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G12_CHEM_U1_U2_QUESTIONS } from "./g12-chem-u1-u2";
import { G12_CHEM_U3_U4_U5_QUESTIONS } from "./g12-chem-u3-u4-u5";
import type { QuizQuestionItem } from "./types";

const RAW_G12_CHEM_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G12_CHEM_U1_U2_QUESTIONS,
  ...G12_CHEM_U3_U4_U5_QUESTIONS,
};

export const GRADE_12_CHEMISTRY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G12_CHEM_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG12ChemistryBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_12_CHEMISTRY_DECKS[lessonId] || null;
}
