import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G10_PHYS_U1_U2_QUESTIONS } from "./g10-phys-u1-u2";
import { G10_PHYS_U3_U4_QUESTIONS } from "./g10-phys-u3-u4";
import type { QuizQuestionItem } from "./types";

const RAW_G10_PHYSICS_QUESTIONS: Record<string, QuizQuestionItem[]> = {
  ...G10_PHYS_U1_U2_QUESTIONS,
  ...G10_PHYS_U3_U4_QUESTIONS,
};

export const GRADE_10_PHYSICS_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G10_PHYSICS_QUESTIONS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG10PhysicsBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_10_PHYSICS_DECKS[lessonId] || null;
}
