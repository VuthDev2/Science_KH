import { rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import { G9_PHYS_U1_U3_DECKS } from "./g9-phys-u1-u3";
import { G9_PHYS_U4_U5_DECKS } from "./g9-phys-u4-u5";
import type { QuizQuestionItem } from "./types";

const RAW_GRADE_9_PHYSICS_DECKS: Record<string, QuizQuestionItem[]> = {
  ...G9_PHYS_U1_U3_DECKS,
  ...G9_PHYS_U4_U5_DECKS,
};

export const GRADE_9_PHYSICS_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_GRADE_9_PHYSICS_DECKS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ]),
  );

export function getG9PhysicsBespokeDeck(
  lessonId: string,
): QuizQuestionItem[] | null {
  return GRADE_9_PHYSICS_DECKS[lessonId] || null;
}
