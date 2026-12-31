// ==============================================================================
// ScienceKH — Virtual Exam Room Auto-Graded MCQ Loader & MoEYS Grade Engine
// Lazily loads per-grade, per-subject MoEYS MCQ decks via import.meta.glob so
// only the selected subject's questions are fetched over the network.
// ==============================================================================

import type { ConceptChoiceQuestion, QuizQuestionItem } from "@/lib/curriculum-quiz/types";
import type { ExamSubject } from "@/types/exam";

export interface VirtualExamMcqItem {
  id: string;
  questionNumber: number;
  topicKm: string;
  topicEn: string;
  promptKm: string;
  promptEn: string;
  optionsKm: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationKm: string;
  explanationEn: string;
  difficulty: "basic" | "medium" | "advanced";
}

export interface MoeysGradeBand {
  letter: "A" | "B" | "C" | "D" | "E" | "F";
  passed: boolean;
  labelKm: string;
  labelEn: string;
  badgeClass: string;
}

const DECK_MODULES = import.meta.glob("../curriculum-quiz/grade*-decks.ts");

const SUBJECT_TO_DECK_SLUG: Record<string, string> = {
  mathematics: "math",
  math: "math",
  physics: "physics",
  chemistry: "chemistry",
  biology: "biology",
  earth: "earth",
  khmer: "khmer",
  english: "english",
  history: "history",
  geography: "geography",
  moral_civics: "morality",
  morality: "morality",
  ict: "ict",
};

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Compute official Cambodian MoEYS Grade Band (A-F) from percentage score.
 */
export function getMoeysGradeBand(percent: number): MoeysGradeBand {
  if (percent >= 90) {
    return {
      letter: "A",
      passed: true,
      labelKm: "និទ្ទេស A • ល្អប្រសើរ",
      labelEn: "Grade A • Excellent",
      badgeClass: "bg-emerald-600 text-white border-emerald-700",
    };
  }
  if (percent >= 80) {
    return {
      letter: "B",
      passed: true,
      labelKm: "និទ្ទេស B • ល្អណាស់",
      labelEn: "Grade B • Very Good",
      badgeClass: "bg-teal-600 text-white border-teal-700",
    };
  }
  if (percent >= 70) {
    return {
      letter: "C",
      passed: true,
      labelKm: "និទ្ទេស C • ល្អ",
      labelEn: "Grade C • Good",
      badgeClass: "bg-sky-600 text-white border-sky-700",
    };
  }
  if (percent >= 60) {
    return {
      letter: "D",
      passed: true,
      labelKm: "និទ្ទេស D • ល្អបង្គួរ",
      labelEn: "Grade D • Fair",
      badgeClass: "bg-indigo-600 text-white border-indigo-700",
    };
  }
  if (percent >= 50) {
    return {
      letter: "E",
      passed: true,
      labelKm: "និទ្ទេស E • មធ្យម (ជាប់)",
      labelEn: "Grade E • Pass",
      badgeClass: "bg-amber-500 text-white border-amber-600",
    };
  }
  return {
    letter: "F",
    passed: false,
    labelKm: "និទ្ទេស F • ត្រូវហ្វឹកហាត់បន្ថែម",
    labelEn: "Grade F • Needs Practice",
    badgeClass: "bg-rose-600 text-white border-rose-700",
  };
}

/**
 * Lazily load and sample a balanced set of auto-gradable MCQs for a given Grade & Subject.
 */
export async function loadVirtualExamMcqs(
  grade: number,
  subject: ExamSubject | string,
  count = 15
): Promise<VirtualExamMcqItem[]> {
  const safeGrade = Math.min(12, Math.max(7, Math.round(grade || 12)));
  const slug = SUBJECT_TO_DECK_SLUG[subject] || "math";
  const targetPath = `../curriculum-quiz/grade${safeGrade}-${slug}-decks.ts`;
  const fallbackPath = `../curriculum-quiz/grade${safeGrade}-math-decks.ts`;

  const loader = DECK_MODULES[targetPath] || DECK_MODULES[fallbackPath];
  if (!loader) return [];

  const mod = (await loader()) as Record<string, unknown>;
  const allQuestions: ConceptChoiceQuestion[] = [];

  for (const exportedValue of Object.values(mod)) {
    if (exportedValue && typeof exportedValue === "object" && !Array.isArray(exportedValue)) {
      for (const lessonDeck of Object.values(exportedValue as Record<string, QuizQuestionItem[]>)) {
        if (Array.isArray(lessonDeck)) {
          for (const item of lessonDeck) {
            if (
              item &&
              item.type === "concept_choice" &&
              Array.isArray(item.options_km) &&
              item.options_km.length >= 2 &&
              typeof item.correct_index === "number"
            ) {
              allQuestions.push(item);
            }
          }
        }
      }
    }
  }

  if (allQuestions.length === 0) return [];

  // Sample balanced difficulty (basic / medium / advanced)
  const basics = shuffleArray(allQuestions.filter((q) => (q.difficulty || "basic") === "basic"));
  const mediums = shuffleArray(allQuestions.filter((q) => q.difficulty === "medium"));
  const advanceds = shuffleArray(allQuestions.filter((q) => q.difficulty === "advanced"));

  const targetBasic = Math.ceil(count * 0.35);
  const targetMedium = Math.ceil(count * 0.4);
  const targetAdvanced = Math.max(1, count - targetBasic - targetMedium);

  const picked: ConceptChoiceQuestion[] = [
    ...basics.slice(0, targetBasic),
    ...mediums.slice(0, targetMedium),
    ...advanceds.slice(0, targetAdvanced),
  ];

  if (picked.length < count) {
    const pickedIds = new Set(picked.map((q) => q.id));
    const remaining = shuffleArray(allQuestions.filter((q) => !pickedIds.has(q.id)));
    picked.push(...remaining.slice(0, count - picked.length));
  }

  return picked.slice(0, count).map((q, idx) => ({
    id: q.id,
    questionNumber: idx + 1,
    topicKm: q.stage_name_km,
    topicEn: q.stage_name_en,
    promptKm: q.prompt_km,
    promptEn: q.prompt_en,
    optionsKm: q.options_km,
    optionsEn: q.options_en?.length ? q.options_en : q.options_km,
    correctIndex: q.correct_index,
    explanationKm: q.explanation_km,
    explanationEn: q.explanation_en,
    difficulty: q.difficulty || "basic",
  }));
}
