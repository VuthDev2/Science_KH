import { describe, expect, it } from "vitest";
import {
  extractCurriculumObjective,
  extractOriginalContent,
  splitLessonLayers,
} from "../layers";
import type { CuratedLesson } from "../types";

const SAMPLE_LESSON: CuratedLesson = {
  id: "les-g10-phys-01",
  objectiveId: "obj-g10-phys-01",
  grade: 10,
  sort_order: 1,
  title_km: "ចលនាត្រង់ស្មើ",
  title_en: "Uniform Rectilinear Motion",
  summary_km: "សិស្សអាចគណនាល្បឿន និងចម្ងាយក្នុងចលនាត្រង់ស្មើ",
  summary_en: "Calculate velocity and displacement in uniform linear motion",
  body_km: "ខ្លឹមសារដើមរបស់ ScienceKH សម្រាប់ចលនាត្រង់ស្មើ...",
  body_en: "Original ScienceKH explanation for uniform linear motion...",
  xp_reward: 50,
  estimated_minutes: 8,
  lessonType: "concept",
  subject: {
    slug: "physics",
    name_km: "រូបវិទ្យា",
    name_en: "Physics",
  },
  practiceExercises: [],
};

describe("Two-Layer Curriculum & Content Architecture", () => {
  it("extracts Layer 1 (MoEYS curriculum metadata) without content body", () => {
    const objective = extractCurriculumObjective(SAMPLE_LESSON, "unit-g10-phys-1");

    expect(objective).toEqual({
      id: "obj-g10-phys-01",
      grade: 10,
      subjectSlug: "physics",
      unitId: "unit-g10-phys-1",
      sortOrder: 1,
      topicKm: "ចលនាត្រង់ស្មើ",
      topicEn: "Uniform Rectilinear Motion",
      learningObjectiveKm: "សិស្សអាចគណនាល្បឿន និងចម្ងាយក្នុងចលនាត្រង់ស្មើ",
      learningObjectiveEn: "Calculate velocity and displacement in uniform linear motion",
      moeysAligned: true,
    });
    expect("bodyKm" in objective).toBe(false);
    expect("practiceExercises" in objective).toBe(false);
  });

  it("extracts Layer 2 (Original ScienceKH content) linked to the objective", () => {
    const content = extractOriginalContent(SAMPLE_LESSON);

    expect(content).toEqual({
      lessonId: "les-g10-phys-01",
      objectiveId: "obj-g10-phys-01",
      contentType: "concept",
      bodyKm: "ខ្លឹមសារដើមរបស់ ScienceKH សម្រាប់ចលនាត្រង់ស្មើ...",
      bodyEn: "Original ScienceKH explanation for uniform linear motion...",
      xpReward: 50,
      estimatedMinutes: 8,
      coverImageUrl: null,
      practiceExercises: [],
      isOriginalScienceKH: true,
    });
  });

  it("falls back to lesson.id when objectiveId is omitted", () => {
    const { objectiveId: _omitted, ...legacyLesson } = SAMPLE_LESSON;
    const { curriculum, content } = splitLessonLayers(legacyLesson);

    expect(curriculum.id).toBe("les-g10-phys-01");
    expect(content.objectiveId).toBe("les-g10-phys-01");
    expect(content.lessonId).toBe("les-g10-phys-01");
  });
});
