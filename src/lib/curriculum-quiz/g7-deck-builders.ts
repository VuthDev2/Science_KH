// ==============================================================================
// ScienceKH — Concise Typed Builders for Progressive MoEYS Quiz Decks
// ==============================================================================

import type {
  ConceptChoiceQuestion,
  DerivationChainQuestion,
  LabCalculationQuestion,
  QuestionDifficulty,
  QuantumVariable,
  QuizQuestionItem,
  SynthesizerQuestion,
} from "./types";

export function rotateDeckOptionsDeterministically(
  q: QuizQuestionItem,
  seedIndex: number,
): QuizQuestionItem {
  if (q.type !== "concept_choice" && q.type !== "lab_calculation") return q;
  const len = q.options_km.length;
  if (len <= 1) return q;

  let hash = seedIndex * 31;
  for (let i = 0; i < q.id.length; i++) {
    hash = (hash * 31 + q.id.charCodeAt(i)) >>> 0;
  }
  const targetCorrectIdx = hash % len;
  if (targetCorrectIdx === q.correct_index) return q;

  const newKm = [...q.options_km];
  const newEn = [...q.options_en];
  const correctKm = newKm[q.correct_index];
  const correctEn = newEn[q.correct_index];
  newKm[q.correct_index] = newKm[targetCorrectIdx];
  newEn[q.correct_index] = newEn[targetCorrectIdx];
  newKm[targetCorrectIdx] = correctKm;
  newEn[targetCorrectIdx] = correctEn;

  return {
    ...q,
    options_km: newKm,
    options_en: newEn,
    correct_index: targetCorrectIdx,
  };
}

const TIER_LABEL_KM: Record<QuestionDifficulty, string> = {
  basic: "មូលដ្ឋាន",
  medium: "មធ្យម",
  advanced: "កម្រិតខ្ពស់",
};

const TIER_LABEL_EN: Record<QuestionDifficulty, string> = {
  basic: "Basic",
  medium: "Intermediate",
  advanced: "Advanced",
};

export function mcq(
  id: string,
  stage: number,
  difficulty: QuestionDifficulty,
  titleKm: string,
  titleEn: string,
  promptKm: string,
  promptEn: string,
  optionsKm: string[],
  optionsEn: string[],
  clueKm: string,
  clueEn: string,
  explanationKm: string,
  explanationEn: string,
  badge?: string,
): ConceptChoiceQuestion {
  return {
    id,
    type: "concept_choice",
    difficulty,
    stage_name_km: `ដំណាក់កាលទី${stage} (${TIER_LABEL_KM[difficulty]}) • ${titleKm}`,
    stage_name_en: `Stage ${stage} (${TIER_LABEL_EN[difficulty]}) • ${titleEn}`,
    prompt_km: promptKm,
    prompt_en: promptEn,
    options_km: optionsKm,
    options_en: optionsEn,
    correct_index: 0,
    formula_badge: badge,
    socratic_clue_km: clueKm,
    socratic_clue_en: clueEn,
    explanation_km: explanationKm,
    explanation_en: explanationEn,
  };
}

export function calc(
  id: string,
  stage: number,
  difficulty: QuestionDifficulty,
  titleKm: string,
  titleEn: string,
  promptKm: string,
  promptEn: string,
  givenKm: { label: string; value: string }[],
  givenEn: { label: string; value: string }[],
  optionsKm: string[],
  optionsEn: string[],
  clueKm: string,
  clueEn: string,
  explanationKm: string,
  explanationEn: string,
  badge?: string,
): LabCalculationQuestion {
  return {
    id,
    type: "lab_calculation",
    difficulty,
    stage_name_km: `ដំណាក់កាលទី${stage} (${TIER_LABEL_KM[difficulty]}) • ${titleKm}`,
    stage_name_en: `Stage ${stage} (${TIER_LABEL_EN[difficulty]}) • ${titleEn}`,
    prompt_km: promptKm,
    prompt_en: promptEn,
    given_values_km: givenKm,
    given_values_en: givenEn,
    options_km: optionsKm,
    options_en: optionsEn,
    correct_index: 0,
    formula_badge: badge,
    socratic_clue_km: clueKm,
    socratic_clue_en: clueEn,
    explanation_km: explanationKm,
    explanation_en: explanationEn,
  };
}

export function chain(
  id: string,
  stage: number,
  difficulty: QuestionDifficulty,
  titleKm: string,
  titleEn: string,
  promptKm: string,
  promptEn: string,
  stepsKm: string[],
  stepsEn: string[],
  clueKm: string,
  clueEn: string,
  explanationKm: string,
  explanationEn: string,
  badge?: string,
): DerivationChainQuestion {
  return {
    id,
    type: "derivation_chain",
    difficulty,
    stage_name_km: `ដំណាក់កាលទី${stage} (${TIER_LABEL_KM[difficulty]}) • ${titleKm}`,
    stage_name_en: `Stage ${stage} (${TIER_LABEL_EN[difficulty]}) • ${titleEn}`,
    prompt_km: promptKm,
    prompt_en: promptEn,
    steps_km: stepsKm,
    steps_en: stepsEn,
    correct_chain_order: stepsKm.map((_, i) => i),
    formula_badge: badge,
    socratic_clue_km: clueKm,
    socratic_clue_en: clueEn,
    explanation_km: explanationKm,
    explanation_en: explanationEn,
  };
}

export function synth(
  id: string,
  stage: number,
  difficulty: QuestionDifficulty,
  titleKm: string,
  titleEn: string,
  promptKm: string,
  promptEn: string,
  spokenKm: string,
  spokenEn: string,
  pool: QuantumVariable[],
  targetIds: string[],
  clueKm: string,
  clueEn: string,
  explanationKm: string,
  explanationEn: string,
  badge?: string,
): SynthesizerQuestion {
  return {
    id,
    type: "synthesizer",
    difficulty,
    stage_name_km: `ដំណាក់កាលទី${stage} (${TIER_LABEL_KM[difficulty]}) • ${titleKm}`,
    stage_name_en: `Stage ${stage} (${TIER_LABEL_EN[difficulty]}) • ${titleEn}`,
    prompt_km: promptKm,
    prompt_en: promptEn,
    spoken_theorem_km: spokenKm,
    spoken_theorem_en: spokenEn,
    variables_pool: pool,
    target_sequence_ids: targetIds,
    formula_badge: badge,
    socratic_clue_km: clueKm,
    socratic_clue_en: clueEn,
    explanation_km: explanationKm,
    explanation_en: explanationEn,
  };
}
