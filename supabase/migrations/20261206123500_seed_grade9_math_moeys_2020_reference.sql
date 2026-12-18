-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 9 Mathematics Textbook (2020, 11th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004306
-- ISBN: 9-789-995-001-353 | Prakas No. 3452 (2010-12-31)
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- Note: Textbook is organized directly into 18 Lessons (មេរៀនទី 1–18), no Units.
-- ==============================================================================

INSERT INTO public.textbook_references (
  title_km,
  title_en,
  grade_id,
  subject_id,
  publisher,
  edition_year,
  unit_chapter,
  page_range,
  source_url,
  license_id,
  verification_status,
  verified_at,
  notes
)
SELECT
  'គណិតវិទ្យា ថ្នាក់ទី ៩',
  'Mathematics Grade 9 (MoEYS)',
  9,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'មេរៀនទី ១ – មេរៀនទី ១៨ (18 Lessons, No Units)',
  '1–236',
  'https://sala.moeys.gov.kh/library/00004306',
  l.id,
  'verified',
  now(),
  '11th Edition (បោះពុម្ពលើកទី ១១ ឆ្នាំ ២០២០), ISBN 9-789-995-001-353, MoEYS Prakas 3452 (2010-12-31). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'mathematics'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004306'
  );

DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_unit_id UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'mathematics' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'general' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (
    grade_id, subject_id, strand_id, unit_number,
    title_km, title_en, description_km, description_en,
    sort_order, verification_status
  ) VALUES (
    9, v_subject_id, v_strand_id, 1,
    'កម្មវិធីសិក្សាគណិតវិទ្យា ថ្នាក់ទី ៩ (មេរៀនទី ១–១៨)',
    'Grade 9 Mathematics Complete Syllabus (Lessons 1–18)',
    'ផ្អែកតាមបញ្ជីអត្ថបទនៃសៀវភៅសិក្សាគោល គណិតវិទ្យា ថ្នាក់ទី ៩ (បោះពុម្ពឆ្នាំ ២០២០) — មានតែមេរៀន ១–១៨',
    'Mapped directly from the MoEYS Grade 9 Mathematics textbook Table of Contents (2020 Edition) — 18 lessons directly',
    1, 'verified'
  )
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET
    title_km = EXCLUDED.title_km,
    verification_status = 'verified'
  RETURNING id INTO v_unit_id;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_unit_id, 'G9-MATH-L01', 'មេរៀនទី 1 : ចំនួនអសនិទាន', 'Lesson 1: Irrational Numbers (pp. 1–16)', 1, 'verified'),
    (v_unit_id, 'G9-MATH-L02', 'មេរៀនទី 2 : សមាមាត្រ', 'Lesson 2: Proportions (pp. 17–26)', 2, 'verified'),
    (v_unit_id, 'G9-MATH-L03', 'មេរៀនទី 3 : កន្សោមពីជគណិត', 'Lesson 3: Algebraic Expressions (pp. 27–40)', 3, 'verified'),
    (v_unit_id, 'G9-MATH-L04', 'មេរៀនទី 4 : សមីការដឺក្រេទី 1មានមួយអញ្ញាត', 'Lesson 4: Linear Equations in One Variable (pp. 41–50)', 4, 'verified'),
    (v_unit_id, 'G9-MATH-L05', 'មេរៀនទី 5 : វិសមីការដឺក្រេទី 1មានមួយអញ្ញាត', 'Lesson 5: Linear Inequalities in One Variable (pp. 51–60)', 5, 'verified'),
    (v_unit_id, 'G9-MATH-L06', 'មេរៀនទី 6 : បំណែងចែកប្រេកង់', 'Lesson 6: Frequency Distributions (pp. 61–74)', 6, 'verified'),
    (v_unit_id, 'G9-MATH-L07', 'មេរៀនទី 7 : មធ្យមស្ថិតិ', 'Lesson 7: Statistical Averages (pp. 75–84)', 7, 'verified'),
    (v_unit_id, 'G9-MATH-L08', 'មេរៀនទី 8 : ប្រូបាប', 'Lesson 8: Probability (pp. 85–96)', 8, 'verified'),
    (v_unit_id, 'G9-MATH-L09', 'មេរៀនទី 9 : ចម្ងាយរវាងពីរចំណុច', 'Lesson 9: Distance Between Two Points (pp. 97–104)', 9, 'verified'),
    (v_unit_id, 'G9-MATH-L10', 'មេរៀនទី 10 : សមីការនៃបន្ទាត់', 'Lesson 10: Equations of a Line (pp. 105–120)', 10, 'verified'),
    (v_unit_id, 'G9-MATH-L11', 'មេរៀនទី 11 : ប្រព័ន្ធសមីការដឺក្រេទី 1មានពីរអញ្ញាត', 'Lesson 11: Systems of Linear Equations in Two Variables (pp. 121–134)', 11, 'verified'),
    (v_unit_id, 'G9-MATH-L12', 'មេរៀនទី 12 : ទ្រឹស្តីបទពីតាគ័រ', 'Lesson 12: Pythagorean Theorem (pp. 135–142)', 12, 'verified'),
    (v_unit_id, 'G9-MATH-L13', 'មេរៀនទី 13 : រង្វង់និងបន្ទាត់', 'Lesson 13: Circles and Lines (pp. 143–158)', 13, 'verified'),
    (v_unit_id, 'G9-MATH-L14', 'មេរៀនទី 14 : លក្ខណៈមុំនៃរង្វង់', 'Lesson 14: Angle Properties of Circles (pp. 159–180)', 14, 'verified'),
    (v_unit_id, 'G9-MATH-L15', 'មេរៀនទី 15 : ទ្រឹស្តីបទតាលែស', 'Lesson 15: Thales Theorem (pp. 181–190)', 15, 'verified'),
    (v_unit_id, 'G9-MATH-L16', 'មេរៀនទី 16 : ត្រីកោណដូចគ្នា', 'Lesson 16: Similar Triangles (pp. 191–212)', 16, 'verified'),
    (v_unit_id, 'G9-MATH-L17', 'មេរៀនទី 17 : ពហុកោណ', 'Lesson 17: Polygons (pp. 213–222)', 17, 'verified'),
    (v_unit_id, 'G9-MATH-L18', 'មេរៀនទី 18 : សូលីត', 'Lesson 18: Solids (pp. 223–236)', 18, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
