-- ==============================================================================
-- ScienceKH — Virtual Science Laboratory Platform Schema (Grades 7–12)
-- Phase 4: Prepared Experiment Library, Source Provenance, Validated Simulation
-- Templates, Custom Experiment Builder, Student Sessions, Observations & RLS
-- ==============================================================================

-- 1. Experiment Categories
CREATE TABLE IF NOT EXISTS public.experiment_categories (
  id text PRIMARY KEY,
  name_km text NOT NULL,
  name_en text NOT NULL,
  discipline text NOT NULL CHECK (discipline IN ('physics', 'chemistry', 'biology', 'earth', 'general_science')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Primary & Supplementary Educational Sources (MoEYS, OER, SALA, VVOB, CAMSCIVIDEX)
CREATE TABLE IF NOT EXISTS public.experiment_sources (
  id text PRIMARY KEY,
  title_km text NOT NULL,
  title_en text NOT NULL,
  publisher text NOT NULL,
  source_type text NOT NULL CHECK (source_type IN ('A_official_curriculum', 'B_textbook', 'C_teacher_guide', 'D_supplementary', 'E_sciencekh_original')),
  publication_year integer,
  edition text,
  source_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Validated Simulation Templates Registry
CREATE TABLE IF NOT EXISTS public.simulation_templates (
  id text PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title_km text NOT NULL,
  title_en text NOT NULL,
  discipline text NOT NULL CHECK (discipline IN ('physics', 'chemistry', 'biology', 'earth')),
  equations jsonb NOT NULL DEFAULT '[]'::jsonb,
  parameter_schema jsonb NOT NULL DEFAULT '{}'::jsonb,
  assumptions text,
  limitations text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Prepared Experiment Library (Strictly separated from student submissions)
CREATE TABLE IF NOT EXISTS public.experiments (
  id text PRIMARY KEY,
  title_km text NOT NULL,
  title_en text NOT NULL,
  grade integer NOT NULL CHECK (grade BETWEEN 7 AND 12),
  subject_slug text NOT NULL,
  stream text NOT NULL DEFAULT 'all' CHECK (stream IN ('all', 'science', 'social_science')),
  category_id text REFERENCES public.experiment_categories(id) ON DELETE SET NULL,
  lesson_id text REFERENCES public.lessons(id) ON DELETE SET NULL,
  unit_title_km text,
  unit_title_en text,
  experiment_type text NOT NULL DEFAULT 'guided_investigation' CHECK (experiment_type IN ('interactive_simulation', 'guided_investigation', 'demonstration')),
  source_type text NOT NULL CHECK (source_type IN ('A_official_curriculum', 'B_textbook', 'C_teacher_guide', 'D_supplementary', 'E_sciencekh_original')),
  source_document_id text REFERENCES public.experiment_sources(id) ON DELETE SET NULL,
  source_page text,
  curriculum_version text DEFAULT 'MoEYS-2016',
  simulation_template_id text REFERENCES public.simulation_templates(id) ON DELETE SET NULL,
  verification_status text NOT NULL DEFAULT 'pending_source_verification' CHECK (
    verification_status IN (
      'draft',
      'pending_source_verification',
      'verified_curriculum_activity',
      'verified_textbook_experiment',
      'verified_teacher_guide_activity',
      'supplementary',
      'pending_scientific_review',
      'published',
      'archived'
    )
  ),
  safety_classification text NOT NULL DEFAULT 'safe_virtual' CHECK (safety_classification IN ('safe_virtual', 'teacher_supervision_physical', 'restricted_virtual_only')),
  learning_objectives jsonb NOT NULL DEFAULT '[]'::jsonb,
  scientific_background jsonb NOT NULL DEFAULT '{}'::jsonb,
  materials jsonb NOT NULL DEFAULT '[]'::jsonb,
  instructions jsonb NOT NULL DEFAULT '[]'::jsonb,
  expected_observations jsonb NOT NULL DEFAULT '{}'::jsonb,
  explanation jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Student Custom Experiments (Isolated from official library)
CREATE TABLE IF NOT EXISTS public.student_custom_experiments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  grade integer NOT NULL CHECK (grade BETWEEN 7 AND 12),
  subject_slug text NOT NULL,
  title text NOT NULL,
  topic_or_lesson text,
  objective text NOT NULL,
  research_question text,
  materials jsonb NOT NULL DEFAULT '[]'::jsonb,
  steps jsonb NOT NULL DEFAULT '[]'::jsonb,
  raw_instructions text,
  variables jsonb NOT NULL DEFAULT '{}'::jsonb,
  interpretation jsonb NOT NULL DEFAULT '{}'::jsonb,
  curriculum_connection_type text NOT NULL DEFAULT 'independent_supplementary' CHECK (curriculum_connection_type IN ('official_curriculum_match', 'supplementary_match', 'independent_supplementary')),
  matched_lesson_id text REFERENCES public.lessons(id) ON DELETE SET NULL,
  matched_template_id text REFERENCES public.simulation_templates(id) ON DELETE SET NULL,
  matched_parameters jsonb NOT NULL DEFAULT '{}'::jsonb,
  safety_status text NOT NULL DEFAULT 'pending_review' CHECK (safety_status IN ('safe_virtual', 'requires_clarification', 'teacher_supervision_needed', 'blocked_hazardous')),
  safety_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 6. Student Experiment Sessions & Lab Notebook Persistence
CREATE TABLE IF NOT EXISTS public.student_experiment_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  experiment_id text REFERENCES public.experiments(id) ON DELETE SET NULL,
  custom_experiment_id uuid REFERENCES public.student_custom_experiments(id) ON DELETE SET NULL,
  lab_title text NOT NULL,
  grade integer NOT NULL CHECK (grade BETWEEN 7 AND 12),
  subject_slug text NOT NULL,
  mode text NOT NULL DEFAULT 'guided' CHECK (mode IN ('guided', 'free_exploration')),
  prediction text,
  initial_parameters jsonb NOT NULL DEFAULT '{}'::jsonb,
  conclusion text,
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 7. Student Recorded Observations / Trials
CREATE TABLE IF NOT EXISTS public.experiment_observations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.student_experiment_sessions(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  parameters jsonb NOT NULL DEFAULT '{}'::jsonb,
  measurements jsonb NOT NULL DEFAULT '{}'::jsonb,
  notes text,
  recorded_at timestamptz NOT NULL DEFAULT now()
);

-- 8. Student Experiment Bookmarks
CREATE TABLE IF NOT EXISTS public.experiment_bookmarks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  experiment_id text NOT NULL REFERENCES public.experiments(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, experiment_id)
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ==============================================================================
ALTER TABLE public.experiment_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiment_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.simulation_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_custom_experiments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_experiment_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiment_observations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiment_bookmarks ENABLE ROW LEVEL SECURITY;

-- Public/Authenticated read access for catalog & templates
CREATE POLICY "Read experiment categories" ON public.experiment_categories FOR SELECT USING (true);
CREATE POLICY "Read experiment sources" ON public.experiment_sources FOR SELECT USING (true);
CREATE POLICY "Read simulation templates" ON public.simulation_templates FOR SELECT USING (true);
CREATE POLICY "Read published experiments" ON public.experiments FOR SELECT USING (verification_status <> 'archived');

-- Strict student ownership for all user-generated experiment data
CREATE POLICY "Students manage own custom experiments"
  ON public.student_custom_experiments
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Students manage own experiment sessions"
  ON public.student_experiment_sessions
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Students manage own observations"
  ON public.experiment_observations
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Students manage own bookmarks"
  ON public.experiment_bookmarks
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_experiments_grade_subject ON public.experiments (grade, subject_slug);
CREATE INDEX IF NOT EXISTS idx_custom_exp_user ON public.student_custom_experiments (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON public.student_experiment_sessions (user_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_observations_session ON public.experiment_observations (session_id);
