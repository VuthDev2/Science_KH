// ==============================================================================
// ScienceKH — Curriculum Mapping, Textbook Reference & Verification Types
// Mirrors supabase/migrations/20261206111500_curriculum_mapping_and_verification.sql
// ==============================================================================

import { z } from "zod";

export type MappingVerificationStatus =
  | "verified"
  | "needs_verification"
  | "rejected";

export type LessonReviewStatus =
  | "draft"
  | "in_review"
  | "verified"
  | "published"
  | "needs_verification";

export type ReviewDecision =
  | "approved"
  | "changes_requested"
  | "needs_verification";

export interface AcademicStrand {
  id: string;
  slug: string;
  name_km: string;
  name_en: string;
  education_level: "lower_secondary" | "upper_secondary" | "all";
  sort_order: number;
}

export interface SourceLicense {
  id: string;
  code: string;
  name: string;
  allows_adaptation: boolean;
  allows_redistribution: boolean;
  requires_attribution: boolean;
  notes: string | null;
}

export interface TextbookReference {
  id: string;
  title_km: string;
  title_en: string;
  grade_id: number;
  subject_id: string;
  publisher: string;
  edition_year: number | null;
  unit_chapter: string | null;
  page_range: string | null;
  source_url: string | null;
  storage_path: string | null;
  license_id: string;
  verification_status: MappingVerificationStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
  license?: SourceLicense;
  subject?: { id: string; slug: string; name_km: string; name_en: string };
}

export interface CurriculumUnitRecord {
  id: string;
  grade_id: number;
  subject_id: string;
  strand_id: string | null;
  unit_number: number;
  title_km: string;
  title_en: string;
  description_km: string | null;
  description_en: string | null;
  sort_order: number;
  verification_status: MappingVerificationStatus;
}

export interface CurriculumTopicRecord {
  id: string;
  unit_id: string;
  parent_topic_id: string | null;
  topic_code: string | null;
  title_km: string;
  title_en: string;
  sort_order: number;
  verification_status: MappingVerificationStatus;
}

export interface LearningObjectiveRecord {
  id: string;
  topic_id: string;
  code: string;
  objective_km: string;
  objective_en: string;
  bloom_level: "remember" | "understand" | "apply" | "analyze" | "evaluate" | "create" | null;
  verification_status: MappingVerificationStatus;
  verified_by: string | null;
  verified_at: string | null;
}

export interface CurriculumGapWarning {
  objective_id: string;
  objective_code: string;
  objective_km: string;
  objective_en: string;
  verification_status: MappingVerificationStatus;
  topic_id: string;
  topic_title_en: string;
  grade_id: number;
  subject_id: string;
  linked_source_count: number;
  missing_source_warning: boolean;
}

export interface KeyTerminologyItem {
  term_km: string;
  term_en: string;
  definition_km: string;
  definition_en: string;
}

export interface ContentReviewRecord {
  id: string;
  entity_type: "unit" | "topic" | "objective" | "textbook" | "lesson" | "exercise";
  entity_id: string;
  reviewer_id: string | null;
  decision: ReviewDecision;
  comments: string | null;
  created_at: string;
}

export const textbookReferenceInputSchema = z.object({
  title_km: z.string().trim().min(2, "Khmer title is required"),
  title_en: z.string().trim().min(2, "English title is required"),
  grade_id: z.number().int().min(7).max(12),
  subject_id: z.string().uuid(),
  publisher: z.string().trim().min(2).default("ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)"),
  edition_year: z.number().int().min(1990).max(2035).nullable().optional(),
  unit_chapter: z.string().trim().nullable().optional(),
  page_range: z.string().trim().nullable().optional(),
  source_url: z.string().trim().url("Must be a valid URL").nullable().optional().or(z.literal("")),
  license_id: z.string().uuid(),
  notes: z.string().trim().nullable().optional(),
});

export type TextbookReferenceInput = z.infer<typeof textbookReferenceInputSchema>;

export const learningObjectiveInputSchema = z.object({
  topic_id: z.string().uuid(),
  code: z.string().trim().min(2),
  objective_km: z.string().trim().min(4),
  objective_en: z.string().trim().min(4),
  bloom_level: z
    .enum(["remember", "understand", "apply", "analyze", "evaluate", "create"])
    .nullable()
    .optional(),
});

export type LearningObjectiveInput = z.infer<typeof learningObjectiveInputSchema>;
