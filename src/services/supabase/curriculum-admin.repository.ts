// ==============================================================================
// ScienceKH — Curriculum Mapping & Verification Admin Repository
// Uses parameterized PostgREST queries + explicit input validation
// ==============================================================================

import { supabase } from "@/integrations/supabase/client";

// Helper client for newly migrated curriculum-mapping tables prior to Supabase typegen
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;
import {
  assertValidInteger,
  assertValidUuid,
} from "@/lib/security/parameterized-query";
import {
  learningObjectiveInputSchema,
  textbookReferenceInputSchema,
  type AcademicStrand,
  type ContentReviewRecord,
  type CurriculumGapWarning,
  type CurriculumTopicRecord,
  type CurriculumUnitRecord,
  type LearningObjectiveInput,
  type LearningObjectiveRecord,
  type MappingVerificationStatus,
  type ReviewDecision,
  type SourceLicense,
  type TextbookReference,
  type TextbookReferenceInput,
} from "@/types/curriculum-mapping";

export class CurriculumAdminRepository {
  static async getAcademicStrands(): Promise<AcademicStrand[]> {
    const { data, error } = await db
      .from("academic_strands")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return (data ?? []) as AcademicStrand[];
  }

  static async getSourceLicenses(): Promise<SourceLicense[]> {
    const { data, error } = await db
      .from("source_licenses")
      .select("*")
      .order("code", { ascending: true });
    if (error) throw error;
    return (data ?? []) as SourceLicense[];
  }

  static async getTextbookReferences(gradeId?: number): Promise<TextbookReference[]> {
    let query = db
      .from("textbook_references")
      .select("*, license:source_licenses(*), subject:subjects(id, slug, name_km, name_en)")
      .order("grade_id", { ascending: true })
      .order("created_at", { ascending: false });

    if (gradeId !== undefined) {
      const safeGrade = assertValidInteger(gradeId, 7, 12, "gradeId");
      query = query.eq("grade_id", safeGrade);
    }

    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []) as TextbookReference[];
  }

  static async createTextbookReference(
    input: TextbookReferenceInput,
    userId?: string,
  ): Promise<TextbookReference> {
    const parsed = textbookReferenceInputSchema.parse(input);
    const { data, error } = await db
      .from("textbook_references")
      .insert({
        ...parsed,
        source_url: parsed.source_url || null,
        verification_status: "needs_verification",
        created_by: userId ? assertValidUuid(userId, "userId") : null,
      })
      .select("*, license:source_licenses(*), subject:subjects(id, slug, name_km, name_en)")
      .single();

    if (error) throw error;
    return data as TextbookReference;
  }

  static async updateTextbookVerification(
    id: string,
    status: MappingVerificationStatus,
    reviewerId?: string,
  ): Promise<void> {
    const safeId = assertValidUuid(id, "textbookId");
    const { error } = await db
      .from("textbook_references")
      .update({
        verification_status: status,
        verified_by: status === "verified" && reviewerId ? assertValidUuid(reviewerId, "reviewerId") : null,
        verified_at: status === "verified" ? new Date().toISOString() : null,
      })
      .eq("id", safeId);

    if (error) throw error;
  }

  static async getUnits(gradeId: number, subjectId: string): Promise<CurriculumUnitRecord[]> {
    const safeGrade = assertValidInteger(gradeId, 7, 12, "gradeId");
    const safeSubject = assertValidUuid(subjectId, "subjectId");

    const { data, error } = await db
      .from("curriculum_units")
      .select("*")
      .eq("grade_id", safeGrade)
      .eq("subject_id", safeSubject)
      .order("sort_order", { ascending: true });

    if (error) throw error;
    return (data ?? []) as CurriculumUnitRecord[];
  }

  static async getTopicsByUnit(unitId: string): Promise<CurriculumTopicRecord[]> {
    const safeUnit = assertValidUuid(unitId, "unitId");
    const { data, error } = await db
      .from("curriculum_topics")
      .select("*")
      .eq("unit_id", safeUnit)
      .order("sort_order", { ascending: true });

    if (error) throw error;
    return (data ?? []) as CurriculumTopicRecord[];
  }

  static async getObjectivesByTopic(topicId: string): Promise<LearningObjectiveRecord[]> {
    const safeTopic = assertValidUuid(topicId, "topicId");
    const { data, error } = await db
      .from("learning_objectives")
      .select("*")
      .eq("topic_id", safeTopic)
      .order("code", { ascending: true });

    if (error) throw error;
    return (data ?? []) as LearningObjectiveRecord[];
  }

  static async createLearningObjective(
    input: LearningObjectiveInput,
  ): Promise<LearningObjectiveRecord> {
    const parsed = learningObjectiveInputSchema.parse(input);
    const { data, error } = await db
      .from("learning_objectives")
      .insert({
        ...parsed,
        verification_status: "needs_verification",
      })
      .select("*")
      .single();

    if (error) throw error;
    return data as LearningObjectiveRecord;
  }

  static async linkObjectiveToTextbook(
    objectiveId: string,
    textbookReferenceId: string,
    chapterRef?: string,
    pageRange?: string,
  ): Promise<void> {
    const safeObj = assertValidUuid(objectiveId, "objectiveId");
    const safeBook = assertValidUuid(textbookReferenceId, "textbookReferenceId");

    const { error } = await db
      .from("objective_textbook_sources")
      .upsert(
        {
          objective_id: safeObj,
          textbook_reference_id: safeBook,
          chapter_ref: chapterRef ?? null,
          page_range: pageRange ?? null,
        },
        { onConflict: "objective_id,textbook_reference_id" },
      );

    if (error) throw error;
  }

  static async getUnverifiedCurriculumGaps(gradeId?: number): Promise<CurriculumGapWarning[]> {
    let query = db
      .from("v_unverified_curriculum_gaps")
      .select("*");

    if (gradeId !== undefined) {
      const safeGrade = assertValidInteger(gradeId, 7, 12, "gradeId");
      query = query.eq("grade_id", safeGrade);
    }

    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []) as CurriculumGapWarning[];
  }

  static async submitContentReview(params: {
    entityType: ContentReviewRecord["entity_type"];
    entityId: string;
    decision: ReviewDecision;
    comments?: string;
    reviewerId?: string;
  }): Promise<void> {
    const safeEntityId = assertValidUuid(params.entityId, "entityId");
    const { error } = await db.from("content_reviews").insert({
      entity_type: params.entityType,
      entity_id: safeEntityId,
      decision: params.decision,
      comments: params.comments ?? null,
      reviewer_id: params.reviewerId ? assertValidUuid(params.reviewerId, "reviewerId") : null,
    });
    if (error) throw error;
  }
}
