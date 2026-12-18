import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G9_CHEM_U1_U2_DECKS } from "./g9-chem-u1-u2";
import { G9_CHEM_U3_U4_DECKS } from "./g9-chem-u3-u4";
import type { QuizQuestionItem } from "./types";

const RAW_GRADE_9_CHEMISTRY_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G9_CHEM_U1_U2_DECKS,
  ...G9_CHEM_U3_U4_DECKS,
};

export const GRADE_9_CHEMISTRY_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_GRADE_9_CHEMISTRY_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG9ChemistryBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_9_CHEMISTRY_DECKS[lessonId] || null;
}
