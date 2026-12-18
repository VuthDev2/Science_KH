-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 7 Mathematics Textbook (2020, 14th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004318
-- ISBN: 9-789-995-000-806 | License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លង)
-- ==============================================================================

-- 1. Update textbook_references row with verified metadata from PDF copyright page
UPDATE public.textbook_references
SET
  title_km = 'គណិតវិទ្យា ថ្នាក់ទី ៧',
  title_en = 'Mathematics Grade 7 (MoEYS)',
  publisher = 'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)',
  edition_year = 2020,
  unit_chapter = 'មេរៀនទី ១ – មេរៀនទី ២២ (22 Lessons)',
  page_range = '1–220',
  verification_status = 'verified',
  verified_at = now(),
  notes = '14th Edition (បោះពុម្ពលើកទី១៤ ឆ្នាំ២០២០), ISBN 9-789-995-000-806. Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
WHERE source_url = 'https://sala.moeys.gov.kh/library/00004318';

-- 2. Seed Grade 7 Mathematics Curriculum Unit & 22 Verified Topics (from បញ្ជីអត្ថបទ)
DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_unit_id UUID;
  v_book_id UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'mathematics' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'general' LIMIT 1;
  SELECT id INTO v_book_id FROM public.textbook_references WHERE source_url = 'https://sala.moeys.gov.kh/library/00004318' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (
    grade_id, subject_id, strand_id, unit_number,
    title_km, title_en, description_km, description_en,
    sort_order, verification_status
  ) VALUES (
    7, v_subject_id, v_strand_id, 1,
    'កម្មវិធីសិក្សាគណិតវិទ្យា ថ្នាក់ទី ៧ (មេរៀនទី ១–២២)',
    'Grade 7 Mathematics Complete Syllabus (Lessons 1–22)',
    'ផ្អែកតាមបញ្ជីអត្ថបទនៃសៀវភៅសិក្សាគោល គណិតវិទ្យា ថ្នាក់ទី ៧ (បោះពុម្ពឆ្នាំ ២០២០)',
    'Mapped directly from the MoEYS Grade 7 Mathematics textbook Table of Contents (2020 Edition)',
    1, 'verified'
  )
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET
    title_km = EXCLUDED.title_km,
    verification_status = 'verified'
  RETURNING id INTO v_unit_id;

  IF v_unit_id IS NULL THEN
    SELECT id INTO v_unit_id
    FROM public.curriculum_units
    WHERE grade_id = 7 AND subject_id = v_subject_id AND unit_number = 1
    LIMIT 1;
  END IF;

  -- Insert the 22 lessons as verified Layer 1 topics with exact Khmer titles & page ranges
  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_unit_id, 'G7-MATH-L01', 'មេរៀនទី 1 : ចំនួនគត់', 'Lesson 1: Whole Numbers (pp. 1–14)', 1, 'verified'),
    (v_unit_id, 'G7-MATH-L02', 'មេរៀនទី 2 : តួចែកនិងពហុគុណ', 'Lesson 2: Divisors and Multiples (pp. 15–24)', 2, 'verified'),
    (v_unit_id, 'G7-MATH-L03', 'មេរៀនទី 3 : ចំនួនគត់រ៉ឺឡាទីប', 'Lesson 3: Integers (pp. 25–40)', 3, 'verified'),
    (v_unit_id, 'G7-MATH-L04', 'មេរៀនទី 4 : ប្រភាគ', 'Lesson 4: Fractions (pp. 41–52)', 4, 'verified'),
    (v_unit_id, 'G7-MATH-L05', 'មេរៀនទី 5 : ចំនួនទសភាគ', 'Lesson 5: Decimals (pp. 53–62)', 5, 'verified'),
    (v_unit_id, 'G7-MATH-L06', 'មេរៀនទី 6 : ភាគរយ', 'Lesson 6: Percentages (pp. 63–72)', 6, 'verified'),
    (v_unit_id, 'G7-MATH-L07', 'មេរៀនទី 7 : រង្វាស់រង្វាល់', 'Lesson 7: Measurements (pp. 73–80)', 7, 'verified'),
    (v_unit_id, 'G7-MATH-L08', 'មេរៀនទី 8 : កន្សោមពីជគណិត', 'Lesson 8: Algebraic Expressions (pp. 81–90)', 8, 'verified'),
    (v_unit_id, 'G7-MATH-L09', 'មេរៀនទី 9 : សមីការដឺក្រេទីមួយមានមួយអញ្ញាត', 'Lesson 9: Linear Equations in One Variable (pp. 91–100)', 9, 'verified'),
    (v_unit_id, 'G7-MATH-L10', 'មេរៀនទី 10 : វិសមភាព', 'Lesson 10: Inequalities (pp. 101–106)', 10, 'verified'),
    (v_unit_id, 'G7-MATH-L11', 'មេរៀនទី 11 : ផលធៀបនិងសមាមាត្រ', 'Lesson 11: Ratios and Proportions (pp. 107–116)', 11, 'verified'),
    (v_unit_id, 'G7-MATH-L12', 'មេរៀនទី 12 : សញ្ញាណដំបូងនៃរូបធរណីមាត្រ', 'Lesson 12: Basic Geometric Concepts (pp. 117–126)', 12, 'verified'),
    (v_unit_id, 'G7-MATH-L13', 'មេរៀនទី 13 : មុំ', 'Lesson 13: Angles (pp. 127–138)', 13, 'verified'),
    (v_unit_id, 'G7-MATH-L14', 'មេរៀនទី 14 : បន្ទាត់ស្រប បន្ទាត់កែង', 'Lesson 14: Parallel and Perpendicular Lines (pp. 139–150)', 14, 'verified'),
    (v_unit_id, 'G7-MATH-L15', 'មេរៀនទី 15 : រូបធរណីមាត្រដែលមានវិមាត្រពីរ', 'Lesson 15: Two-Dimensional Geometric Figures (pp. 151–166)', 15, 'verified'),
    (v_unit_id, 'G7-MATH-L16', 'មេរៀនទី 16 : បរិមាត្រនិងផ្ទៃក្រឡាពហុកោណ', 'Lesson 16: Perimeter and Area of Polygons (pp. 167–176)', 16, 'verified'),
    (v_unit_id, 'G7-MATH-L17', 'មេរៀនទី 17 : រង្វង់', 'Lesson 17: Circles (pp. 177–184)', 17, 'verified'),
    (v_unit_id, 'G7-MATH-L18', 'មេរៀនទី 18 : មាឌនិងផ្ទៃក្រឡាខាងនៃសូលីត', 'Lesson 18: Volume and Lateral Surface Area of Solids (pp. 185–192)', 18, 'verified'),
    (v_unit_id, 'G7-MATH-L19', 'មេរៀនទី 19 : ភាពឆ្លុះ', 'Lesson 19: Symmetry (pp. 193–200)', 19, 'verified'),
    (v_unit_id, 'G7-MATH-L20', 'មេរៀនទី 20 : ប្រូបាប', 'Lesson 20: Probability (pp. 201–208)', 20, 'verified'),
    (v_unit_id, 'G7-MATH-L21', 'មេរៀនទី 21 : ក្រាបសសរ', 'Lesson 21: Bar Graphs (pp. 209–216)', 21, 'verified'),
    (v_unit_id, 'G7-MATH-L22', 'មេរៀនទី 22 : ក្រាបផ្ចិត', 'Lesson 22: Pie Charts (pp. 217–220)', 22, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
