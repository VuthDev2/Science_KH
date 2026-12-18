// ==============================================================================
// ScienceKH — Two-Layer Curriculum & Content Projection Helpers
// Separates Layer 1 (MoEYS syllabus metadata) from Layer 2 (ScienceKH content)
// ==============================================================================

import type {
  CuratedLesson,
  CurriculumObjective,
  OriginalLessonContent,
} from "./types";

/**
 * Extracts Layer 1 (MoEYS Curriculum Metadata) from a CuratedLesson.
 * Keeps only non-copyrightable syllabus alignment: grade, subject, unit,
 * topic title, and learning objective.
 */
export function extractCurriculumObjective(
  lesson: CuratedLesson,
  unitId?: string,
): CurriculumObjective {
  return {
    id: lesson.objectiveId ?? lesson.id,
    grade: lesson.grade,
    subjectSlug: lesson.subject.slug,
    ...(unitId ? { unitId } : {}),
    sortOrder: lesson.sort_order,
    topicKm: lesson.title_km,
    topicEn: lesson.title_en,
    learningObjectiveKm: lesson.summary_km,
    learningObjectiveEn: lesson.summary_en,
    moeysAligned: true,
  };
}

/**
 * Extracts Layer 2 (Original ScienceKH Content) from a CuratedLesson.
 * Links original explanations, exercises, and media back to the Layer 1
 * objectiveId.
 */
export function extractOriginalContent(
  lesson: CuratedLesson,
): OriginalLessonContent {
  return {
    lessonId: lesson.id,
    objectiveId: lesson.objectiveId ?? lesson.id,
    contentType: lesson.lessonType ?? "concept",
    bodyKm: lesson.body_km,
    bodyEn: lesson.body_en,
    xpReward: lesson.xp_reward,
    estimatedMinutes: lesson.estimated_minutes,
    coverImageUrl: lesson.cover_image_url ?? null,
    practiceExercises: lesson.practiceExercises,
    isOriginalScienceKH: true,
  };
}

/**
 * Splits a unified CuratedLesson into its two independent architectural layers.
 */
export function splitLessonLayers(
  lesson: CuratedLesson,
  unitId?: string,
): {
  curriculum: CurriculumObjective;
  content: OriginalLessonContent;
} {
  return {
    curriculum: extractCurriculumObjective(lesson, unitId),
    content: extractOriginalContent(lesson),
  };
}
