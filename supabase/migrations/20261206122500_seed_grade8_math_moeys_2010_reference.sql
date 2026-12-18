-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 8 Mathematics Textbook (2010, 1st Ed.)
-- Source: https://sala.moeys.gov.kh/library/00000295
-- ISBN: 9-789-995-001-223 | Prakas No. 1992 (2010-06-02)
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
  'គណិតវិទ្យា ថ្នាក់ទី ៨',
  'Mathematics Grade 8 (MoEYS)',
  8,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2010,
  'មេរៀនទី ១ – មេរៀនទី ១៨ (18 Lessons, No Units)',
  '1–236',
  'https://sala.moeys.gov.kh/library/00000295',
  l.id,
  'verified',
  now(),
  '1st Edition (បោះពុម្ពលើកទី ១ ឆ្នាំ ២០១០), ISBN 9-789-995-001-223, MoEYS Prakas 1992 (2010-06-02). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'mathematics'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00000295'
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
    8, v_subject_id, v_strand_id, 1,
    'កម្មវិធីសិក្សាគណិតវិទ្យា ថ្នាក់ទី ៨ (មេរៀនទី ១–១៨)',
    'Grade 8 Mathematics Complete Syllabus (Lessons 1–18)',
    'ផ្អែកតាមបញ្ជីអត្ថបទនៃសៀវភៅសិក្សាគោល គណិតវិទ្យា ថ្នាក់ទី ៨ (បោះពុម្ពឆ្នាំ ២០១០) — មានតែមេរៀន ១–១៨',
    'Mapped directly from the MoEYS Grade 8 Mathematics textbook Table of Contents (2010 Edition) — 18 lessons directly',
    1, 'verified'
  )
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET
    title_km = EXCLUDED.title_km,
    verification_status = 'verified'
  RETURNING id INTO v_unit_id;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_unit_id, 'G8-MATH-L01', 'មេរៀនទី 1 : ចំនួនសនិទាន', 'Lesson 1: Rational Numbers (pp. 1–12)', 1, 'verified'),
    (v_unit_id, 'G8-MATH-L02', 'មេរៀនទី 2 : ស្វ័យគុណ', 'Lesson 2: Exponents (pp. 13–26)', 2, 'verified'),
    (v_unit_id, 'G8-MATH-L03', 'មេរៀនទី 3 : ទំហំសមាមាត្រនិងភាគរយ', 'Lesson 3: Proportions and Percentages (pp. 27–42)', 3, 'verified'),
    (v_unit_id, 'G8-MATH-L04', 'មេរៀនទី 4 : រង្វាស់រង្វាល់', 'Lesson 4: Measurements (pp. 43–50)', 4, 'verified'),
    (v_unit_id, 'G8-MATH-L05', 'មេរៀនទី 5 : កន្សោមពីជគណិត', 'Lesson 5: Algebraic Expressions (pp. 51–74)', 5, 'verified'),
    (v_unit_id, 'G8-MATH-L06', 'មេរៀនទី 6 : កន្សោមសនិទាន', 'Lesson 6: Rational Expressions (pp. 75–88)', 6, 'verified'),
    (v_unit_id, 'G8-MATH-L07', 'មេរៀនទី 7 : សមីការដឺក្រេទី១មានមួយអញ្ញាត', 'Lesson 7: Linear Equations in One Variable (pp. 89–102)', 7, 'verified'),
    (v_unit_id, 'G8-MATH-L08', 'មេរៀនទី 8 : វិសមីការដឺក្រេទី១មានមួយអញ្ញាត', 'Lesson 8: Linear Inequalities in One Variable (pp. 103–114)', 8, 'verified'),
    (v_unit_id, 'G8-MATH-L09', 'មេរៀនទី 9 : ប្លង់កូអរដោនេនិងក្រាប', 'Lesson 9: Coordinate Plane and Graphs (pp. 115–122)', 9, 'verified'),
    (v_unit_id, 'G8-MATH-L10', 'មេរៀនទី 10 : ស្ថិតិ', 'Lesson 10: Statistics (pp. 123–140)', 10, 'verified'),
    (v_unit_id, 'G8-MATH-L11', 'មេរៀនទី 11 : ប្រូបាប', 'Lesson 11: Probability (pp. 141–146)', 11, 'verified'),
    (v_unit_id, 'G8-MATH-L12', 'មេរៀនទី 12 : ការប្រៀបធៀបត្រីកោណ', 'Lesson 12: Triangle Congruence & Comparison (pp. 147–168)', 12, 'verified'),
    (v_unit_id, 'G8-MATH-L13', 'មេរៀនទី 13 : ចតុកោណ', 'Lesson 13: Quadrilaterals (pp. 169–186)', 13, 'verified'),
    (v_unit_id, 'G8-MATH-L14', 'មេរៀនទី 14 : ផ្ទៃក្រឡាពហុកោណ', 'Lesson 14: Area of Polygons (pp. 187–196)', 14, 'verified'),
    (v_unit_id, 'G8-MATH-L15', 'មេរៀនទី 15 : រង្វង់', 'Lesson 15: Circles (pp. 197–204)', 15, 'verified'),
    (v_unit_id, 'G8-MATH-L16', 'មេរៀនទី 16 : បន្ទាត់និងអង្កត់ពិសេសជួបគ្នានៅក្នុងត្រីកោណ', 'Lesson 16: Special Lines and Segments in Triangles (pp. 205–214)', 16, 'verified'),
    (v_unit_id, 'G8-MATH-L17', 'មេរៀនទី 17 : រូបធរណីមាត្រដែលមានវិមាត្របី', 'Lesson 17: Three-Dimensional Geometry (pp. 215–230)', 17, 'verified'),
    (v_unit_id, 'G8-MATH-L18', 'មេរៀនទី 18 : មាត្រដ្ឋាន', 'Lesson 18: Scale & Similarity (pp. 231–236)', 18, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
