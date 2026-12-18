// ==============================================================================
// ScienceKH — Shared Builders for Inline Lesson Concept Checks & Practice Drills
// ==============================================================================

import type { PracticeExercise, PracticeExerciseOption } from "./types";

export interface LessonConceptCheck {
  questionKm: string;
  questionEn: string;
  options: PracticeExerciseOption[];
  explanationKm: string;
  explanationEn: string;
}

function rotateExerciseOptions(
  options: PracticeExerciseOption[],
  seedKey: string,
): PracticeExerciseOption[] {
  if (options.length <= 1) return options;
  let hash = 0;
  for (let i = 0; i < seedKey.length; i++) {
    hash = (hash * 31 + seedKey.charCodeAt(i)) >>> 0;
  }
  const shift = hash % options.length;
  if (shift === 0) return options;
  const rotated = [...options];
  const first = rotated[0];
  rotated[0] = rotated[shift];
  rotated[shift] = first;
  return rotated;
}

export function chk(
  seed: string,
  qKm: string,
  qEn: string,
  opts: [string, string][],
  expKm: string,
  expEn: string,
): LessonConceptCheck {
  const mapped: PracticeExerciseOption[] = opts.map(([km, en], idx) => ({
    labelKm: km,
    labelEn: en,
    isCorrect: idx === 0,
  }));
  return {
    questionKm: qKm,
    questionEn: qEn,
    options: rotateExerciseOptions(mapped, seed),
    explanationKm: expKm,
    explanationEn: expEn,
  };
}

export function ex(
  id: string,
  titleKm: string,
  titleEn: string,
  qKm: string,
  qEn: string,
  formula: string,
  opts: [string, string][],
  solKm: string,
  solEn: string,
  tipKm: string,
): PracticeExercise {
  const mapped: PracticeExerciseOption[] = opts.map(([km, en], idx) => ({
    labelKm: km,
    labelEn: en,
    isCorrect: idx === 0,
  }));
  return {
    id,
    titleKm,
    titleEn,
    questionKm: qKm,
    questionEn: qEn,
    formulaOrContext: formula,
    options: rotateExerciseOptions(mapped, id),
    stepByStepSolutionKm: solKm,
    stepByStepSolutionEn: solEn,
    tipKm,
  };
}
