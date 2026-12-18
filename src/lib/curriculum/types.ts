// ==============================================================================
// ScienceKH — Two-Layer Curriculum & Content Architecture (Grades 7–12)
// Layer 1 (Curriculum): Verified MoEYS grade, subject, units, topics & objectives
// Layer 2 (Content):    Original ScienceKH lessons, exercises, diagrams & labs
// ==============================================================================

export interface PracticeExerciseOption {
  labelKm: string;
  labelEn: string;
  isCorrect: boolean;
}

export interface PracticeExercise {
  id: string;
  titleKm?: string;
  titleEn?: string;
  questionKm: string;
  questionEn: string;
  formulaOrContext?: string;
  options: PracticeExerciseOption[];
  stepByStepSolutionKm: string;
  stepByStepSolutionEn: string;
  tipKm?: string;
}

export type SubjectSlug = keyof typeof SUBJECT_METADATA;

export type LessonContentType =
  | "concept"
  | "practice"
  | "checkpoint"
  | "exam_prep"
  | "experiment"
  | "diagram";

/**
 * Layer 1 — Curriculum Layer (MoEYS Alignment)
 * Contains only non-copyrightable syllabus metadata: grade, subject, unit,
 * topic titles, and learning objectives aligned with MoEYS standards.
 */
export interface CurriculumObjective {
  id: string;
  grade: number;
  subjectSlug: string;
  unitId?: string;
  sortOrder: number;
  topicKm: string;
  topicEn: string;
  learningObjectiveKm: string;
  learningObjectiveEn: string;
  moeysAligned: true;
}

/**
 * Layer 2 — Content Layer (Original ScienceKH Material)
 * Contains original explanations, interactive exercises, diagrams, and
 * experiments authored by ScienceKH and linked to a Layer 1 objective.
 */
export interface OriginalLessonContent {
  lessonId: string;
  objectiveId: string;
  contentType: LessonContentType;
  bodyKm: string;
  bodyEn: string;
  xpReward: number;
  estimatedMinutes: number;
  coverImageUrl?: string | null;
  practiceExercises?: PracticeExercise[];
  isOriginalScienceKH: true;
}

/**
 * Unified runtime lesson record combining Layer 1 metadata and Layer 2 content.
 * Use `extractCurriculumObjective` and `extractOriginalContent` to work with
 * each layer independently.
 */
export interface CuratedLesson {
  id: string;
  objectiveId?: string;
  grade: number;
  sort_order: number;
  title_km: string;
  title_en: string;
  summary_km: string;
  summary_en: string;
  body_km: string;
  body_en: string;
  xp_reward: number;
  estimated_minutes: number;
  cover_image_url?: string | null;
  lessonType?: "concept" | "practice" | "checkpoint" | "exam_prep";
  subject: {
    slug: string;
    name_km: string;
    name_en: string;
  };
  quiz?: {
    id: string;
  };
  practiceExercises?: PracticeExercise[];
}

export const SUBJECT_METADATA = {
  mathematics: { slug: "mathematics", name_km: "គណិតវិទ្យា", name_en: "Mathematics" },
  physics: { slug: "physics", name_km: "រូបវិទ្យា", name_en: "Physics" },
  chemistry: { slug: "chemistry", name_km: "គីមីវិទ្យា", name_en: "Chemistry" },
  biology: { slug: "biology", name_km: "ជីវវិទ្យា", name_en: "Biology" },
  earth: { slug: "earth", name_km: "ផែនដី និងបរិស្ថានវិទ្យា", name_en: "Earth Science" },
  khmer: { slug: "khmer", name_km: "ភាសាខ្មែរ", name_en: "Khmer Literature" },
  english: { slug: "english", name_km: "ភាសាអង់គ្លេស", name_en: "English" },
  history: { slug: "history", name_km: "ប្រវត្តិវិទ្យា", name_en: "History" },
  geography: { slug: "geography", name_km: "ភូមិវិទ្យា", name_en: "Geography" },
  ict: { slug: "ict", name_km: "ព័ត៌មានវិទ្យា", name_en: "ICT & Computing" },
  morality: { slug: "morality", name_km: "សីលធម៌ និងពលរដ្ឋវិជ្ជា", name_en: "Moral & Civics" },
} as const;
