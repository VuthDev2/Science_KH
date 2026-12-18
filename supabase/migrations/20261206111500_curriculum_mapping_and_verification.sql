-- ==============================================================================
-- Migration: ScienceKH — MoEYS Curriculum Mapping, Textbook References &
--            Original Content Verification System (Grades 7–12)
-- Reuses: public.reference_grades, public.subjects, public.lessons,
--         public.user_roles, public.has_role(), public.update_updated_at_column()
-- ==============================================================================

-- 1. ENUMS (Idempotent)
DO $$ BEGIN
  CREATE TYPE public.mapping_verification_status AS ENUM (
    'verified',
    'needs_verification',
    'rejected'
  );
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE public.lesson_review_status AS ENUM (
    'draft',
    'in_review',
    'verified',
    'published',
    'needs_verification'
  );
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE public.review_decision AS ENUM (
    'approved',
    'changes_requested',
    'needs_verification'
  );
EXCEPTION WHEN duplicate_object THEN null;
END $$;

-- 2. ACADEMIC STRANDS (Grades 7–9 general, Grades 10–12 Science / Social Sciences)
CREATE TABLE IF NOT EXISTS public.academic_strands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name_km TEXT NOT NULL,
  name_en TEXT NOT NULL,
  education_level TEXT NOT NULL CHECK (education_level IN ('lower_secondary', 'upper_secondary', 'all')),
  description_km TEXT,
  description_en TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.academic_strands (slug, name_km, name_en, education_level, sort_order) VALUES
  ('general',         'កម្មវិធីសិក្សាទូទៅ (អនុវិទ្យាល័យ)', 'General Lower Secondary', 'lower_secondary', 1),
  ('science',         'ថ្នាក់វិទ្យាសាស្ត្រ (វិទ្យាសាស្ត្រពិត)', 'Science Track (STEM)',    'upper_secondary', 2),
  ('social_sciences', 'ថ្នាក់វិទ្យាសាស្ត្រសង្គម',             'Social Sciences Track',   'upper_secondary', 3)
ON CONFLICT (slug) DO NOTHING;

-- 3. CURRICULUM UNITS (Grade + Subject + Optional Strand -> Unit/Chapter)
CREATE TABLE IF NOT EXISTS public.curriculum_units (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  grade_id INT NOT NULL REFERENCES public.reference_grades(id) ON DELETE RESTRICT,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  strand_id UUID REFERENCES public.academic_strands(id) ON DELETE SET NULL,
  unit_number INT NOT NULL,
  title_km TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_km TEXT,
  description_en TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  verification_status public.mapping_verification_status NOT NULL DEFAULT 'needs_verification',
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(grade_id, subject_id, strand_id, unit_number)
);

CREATE INDEX IF NOT EXISTS curriculum_units_grade_subject_idx
  ON public.curriculum_units(grade_id, subject_id);

DROP TRIGGER IF EXISTS update_curriculum_units_updated_at ON public.curriculum_units;
CREATE TRIGGER update_curriculum_units_updated_at
  BEFORE UPDATE ON public.curriculum_units
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 4. CURRICULUM TOPICS & SUBTOPICS (Self-referencing parent_topic_id)
CREATE TABLE IF NOT EXISTS public.curriculum_topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id UUID NOT NULL REFERENCES public.curriculum_units(id) ON DELETE CASCADE,
  parent_topic_id UUID REFERENCES public.curriculum_topics(id) ON DELETE CASCADE,
  topic_code TEXT,
  title_km TEXT NOT NULL,
  title_en TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  verification_status public.mapping_verification_status NOT NULL DEFAULT 'needs_verification',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS curriculum_topics_unit_idx ON public.curriculum_topics(unit_id);
CREATE INDEX IF NOT EXISTS curriculum_topics_parent_idx ON public.curriculum_topics(parent_topic_id);

DROP TRIGGER IF EXISTS update_curriculum_topics_updated_at ON public.curriculum_topics;
CREATE TRIGGER update_curriculum_topics_updated_at
  BEFORE UPDATE ON public.curriculum_topics
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 5. LEARNING OBJECTIVES
CREATE TABLE IF NOT EXISTS public.learning_objectives (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES public.curriculum_topics(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  objective_km TEXT NOT NULL,
  objective_en TEXT NOT NULL,
  bloom_level TEXT CHECK (bloom_level IN ('remember', 'understand', 'apply', 'analyze', 'evaluate', 'create')),
  verification_status public.mapping_verification_status NOT NULL DEFAULT 'needs_verification',
  verified_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(topic_id, code)
);

CREATE INDEX IF NOT EXISTS learning_objectives_topic_idx ON public.learning_objectives(topic_id);
CREATE INDEX IF NOT EXISTS learning_objectives_status_idx ON public.learning_objectives(verification_status);

DROP TRIGGER IF EXISTS update_learning_objectives_updated_at ON public.learning_objectives;
CREATE TRIGGER update_learning_objectives_updated_at
  BEFORE UPDATE ON public.learning_objectives
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 6. SOURCE LICENSES (Never assume every textbook shares the same license)
CREATE TABLE IF NOT EXISTS public.source_licenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  allows_adaptation BOOLEAN NOT NULL DEFAULT false,
  allows_redistribution BOOLEAN NOT NULL DEFAULT false,
  requires_attribution BOOLEAN NOT NULL DEFAULT true,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.source_licenses (code, name, allows_adaptation, allows_redistribution, requires_attribution, notes) VALUES
  ('reference_only_no_repro', 'Reference Only — Do Not Reproduce Text/Figures', false, false, true,  'Use only to identify curriculum topics and objectives; author 100% original ScienceKH explanations and diagrams.'),
  ('moeys_public_education',  'MoEYS Public Educational Resource (Verify Terms)', false, false, true,  'Official Ministry resource; verify redistribution terms before hosting files directly.'),
  ('cc_by_sa',                'Creative Commons Attribution-ShareAlike (CC BY-SA)', true,  true,  true,  'Permits adaptation and sharing with attribution and same-license terms.'),
  ('permission_granted',      'Written Publisher Permission Granted',              true,  true,  true,  'Explicit written license on file from the rights holder.')
ON CONFLICT (code) DO NOTHING;

-- 7. TEXTBOOK REFERENCES
CREATE TABLE IF NOT EXISTS public.textbook_references (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_km TEXT NOT NULL,
  title_en TEXT NOT NULL,
  grade_id INT NOT NULL REFERENCES public.reference_grades(id) ON DELETE RESTRICT,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE RESTRICT,
  publisher TEXT NOT NULL DEFAULT 'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)',
  edition_year SMALLINT,
  unit_chapter TEXT,
  page_range TEXT,
  source_url TEXT,
  storage_path TEXT,
  license_id UUID NOT NULL REFERENCES public.source_licenses(id) ON DELETE RESTRICT,
  verification_status public.mapping_verification_status NOT NULL DEFAULT 'needs_verification',
  notes TEXT,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  verified_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS textbook_references_grade_subject_idx
  ON public.textbook_references(grade_id, subject_id);

DROP TRIGGER IF EXISTS update_textbook_references_updated_at ON public.textbook_references;
CREATE TRIGGER update_textbook_references_updated_at
  BEFORE UPDATE ON public.textbook_references
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed initial Grade 7 Mathematics MoEYS textbook reference (marked needs_verification)
INSERT INTO public.textbook_references (
  title_km,
  title_en,
  grade_id,
  subject_id,
  publisher,
  source_url,
  license_id,
  verification_status,
  notes
)
SELECT
  'សៀវភៅសិក្សាគោល គណិតវិទ្យា ថ្នាក់ទី ៧',
  'MoEYS Grade 7 Mathematics Textbook',
  7,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)',
  'https://sala.moeys.gov.kh/library/00004318',
  l.id,
  'needs_verification',
  'Reference-only source submitted by admin; verify edition year, chapter index, and page ranges before marking verified.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'mathematics'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004318'
  );

-- 8. OBJECTIVE <-> TEXTBOOK SOURCE ATTRIBUTION
CREATE TABLE IF NOT EXISTS public.objective_textbook_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  objective_id UUID NOT NULL REFERENCES public.learning_objectives(id) ON DELETE CASCADE,
  textbook_reference_id UUID NOT NULL REFERENCES public.textbook_references(id) ON DELETE CASCADE,
  chapter_ref TEXT,
  page_range TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(objective_id, textbook_reference_id)
);

-- 9. EXTEND EXISTING public.lessons FOR LAYER 2 WORKFLOW & GUARDRAILS
ALTER TABLE public.lessons
  ADD COLUMN IF NOT EXISTS objective_id UUID REFERENCES public.learning_objectives(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS prerequisite_lesson_ids UUID[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS key_terminology JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS formulas_principles JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS real_life_examples JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS worked_examples JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS review_status public.lesson_review_status NOT NULL DEFAULT 'draft',
  ADD COLUMN IF NOT EXISTS is_ai_generated BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS current_version INT NOT NULL DEFAULT 1;

-- Guardrail: AI-generated drafts cannot be published without human verification
CREATE OR REPLACE FUNCTION public.enforce_lesson_publish_guardrail()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.is_published = true AND NEW.is_ai_generated = true
     AND NEW.review_status NOT IN ('verified', 'published') THEN
    RAISE EXCEPTION 'AI-generated lesson content cannot be published until review_status is verified or published.';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS check_lesson_publish_guardrail ON public.lessons;
CREATE TRIGGER check_lesson_publish_guardrail
  BEFORE INSERT OR UPDATE ON public.lessons
  FOR EACH ROW EXECUTE FUNCTION public.enforce_lesson_publish_guardrail();

-- 10. NORMALIZED EXERCISES, ANSWERS & FEEDBACK EXPLANATIONS
CREATE TABLE IF NOT EXISTS public.exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  objective_id UUID REFERENCES public.learning_objectives(id) ON DELETE SET NULL,
  prompt_km TEXT NOT NULL,
  prompt_en TEXT NOT NULL,
  formula_context TEXT,
  exercise_type TEXT NOT NULL DEFAULT 'multiple_choice'
    CHECK (exercise_type IN ('multiple_choice', 'numeric', 'short_answer')),
  sort_order INT NOT NULL DEFAULT 0,
  is_original BOOLEAN NOT NULL DEFAULT true,
  review_status public.lesson_review_status NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS exercises_lesson_idx ON public.exercises(lesson_id);

DROP TRIGGER IF EXISTS update_exercises_updated_at ON public.exercises;
CREATE TRIGGER update_exercises_updated_at
  BEFORE UPDATE ON public.exercises
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE IF NOT EXISTS public.exercise_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exercise_id UUID NOT NULL REFERENCES public.exercises(id) ON DELETE CASCADE,
  label_km TEXT NOT NULL,
  label_en TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS exercise_answers_exercise_idx ON public.exercise_answers(exercise_id);

CREATE TABLE IF NOT EXISTS public.feedback_explanations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exercise_id UUID NOT NULL REFERENCES public.exercises(id) ON DELETE CASCADE,
  answer_id UUID REFERENCES public.exercise_answers(id) ON DELETE CASCADE,
  explanation_km TEXT NOT NULL,
  explanation_en TEXT NOT NULL,
  is_general_solution BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS feedback_explanations_exercise_idx ON public.feedback_explanations(exercise_id);

-- 11. CONTENT VERSIONS & TEACHER REVIEWS
CREATE TABLE IF NOT EXISTS public.content_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  version_number INT NOT NULL,
  snapshot JSONB NOT NULL,
  change_summary TEXT,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(lesson_id, version_number)
);

CREATE TABLE IF NOT EXISTS public.content_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL CHECK (entity_type IN ('unit', 'topic', 'objective', 'textbook', 'lesson', 'exercise')),
  entity_id UUID NOT NULL,
  reviewer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  decision public.review_decision NOT NULL,
  comments TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS content_reviews_entity_idx ON public.content_reviews(entity_type, entity_id);

-- 12. MISSING-SOURCE WARNING VIEW
CREATE OR REPLACE VIEW public.v_unverified_curriculum_gaps AS
SELECT
  lo.id AS objective_id,
  lo.code AS objective_code,
  lo.objective_km,
  lo.objective_en,
  lo.verification_status,
  ct.id AS topic_id,
  ct.title_en AS topic_title_en,
  cu.grade_id,
  cu.subject_id,
  COUNT(ots.id) AS linked_source_count,
  (COUNT(ots.id) = 0) AS missing_source_warning
FROM public.learning_objectives lo
JOIN public.curriculum_topics ct ON ct.id = lo.topic_id
JOIN public.curriculum_units cu ON cu.id = ct.unit_id
LEFT JOIN public.objective_textbook_sources ots ON ots.objective_id = lo.id
GROUP BY lo.id, ct.id, cu.grade_id, cu.subject_id
HAVING COUNT(ots.id) = 0 OR lo.verification_status <> 'verified';

-- 13. ROW-LEVEL SECURITY (RLS)
ALTER TABLE public.academic_strands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.curriculum_units ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.curriculum_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_objectives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.source_licenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.textbook_references ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.objective_textbook_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercise_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback_explanations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_reviews ENABLE ROW LEVEL SECURITY;

-- Public/authenticated read for verified curriculum metadata & licenses
CREATE POLICY "Public read strands" ON public.academic_strands FOR SELECT USING (true);
CREATE POLICY "Public read licenses" ON public.source_licenses FOR SELECT USING (true);
CREATE POLICY "Public read units" ON public.curriculum_units FOR SELECT USING (true);
CREATE POLICY "Public read topics" ON public.curriculum_topics FOR SELECT USING (true);
CREATE POLICY "Public read objectives" ON public.learning_objectives FOR SELECT USING (true);
CREATE POLICY "Public read textbook refs" ON public.textbook_references FOR SELECT USING (true);
CREATE POLICY "Public read objective sources" ON public.objective_textbook_sources FOR SELECT USING (true);
CREATE POLICY "Public read exercises" ON public.exercises FOR SELECT USING (true);
CREATE POLICY "Public read exercise answers" ON public.exercise_answers FOR SELECT USING (true);
CREATE POLICY "Public read feedback explanations" ON public.feedback_explanations FOR SELECT USING (true);

-- Staff (admin / editor) write policies
CREATE POLICY "Staff manage units" ON public.curriculum_units
  FOR ALL USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Staff manage topics" ON public.curriculum_topics
  FOR ALL USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Staff manage objectives" ON public.learning_objectives
  FOR ALL USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Staff manage textbooks" ON public.textbook_references
  FOR ALL USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Staff manage objective sources" ON public.objective_textbook_sources
  FOR ALL USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Staff manage exercises" ON public.exercises
  FOR ALL USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Staff manage exercise answers" ON public.exercise_answers
  FOR ALL USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Staff manage feedback explanations" ON public.feedback_explanations
  FOR ALL USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Staff manage content versions" ON public.content_versions
  FOR ALL USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Staff manage content reviews" ON public.content_reviews
  FOR ALL USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
