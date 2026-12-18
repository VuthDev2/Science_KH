-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 11 Advanced Mathematics Textbook (2012)
-- Source: https://sala.moeys.gov.kh/library/00000230
-- ISBN: 9-789-995-000-691 | 4th Edition, 2012 | Science Track (ថ្នាក់វិទ្យាសាស្ត្រ)
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- ==============================================================================

-- 1. Insert verified Grade 11 Advanced Mathematics textbook reference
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
  'គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១',
  'Advanced Mathematics Grade 11 (MoEYS Science Track)',
  11,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2012,
  'ជំពូកទី ១ – ជំពូកទី ៨ (8 Chapters, 16 Lessons)',
  '1–234',
  'https://sala.moeys.gov.kh/library/00000230',
  l.id,
  'verified',
  now(),
  '4th Edition (បោះពុម្ពលើកទី ៤ ឆ្នាំ២០១២), ISBN 9-789-995-000-691, MoEYS Prakas 3001 (2008-12-30). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'mathematics'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00000230'
  );

-- 1b. Also record the newer 2020 (12th Edition) printing of the same textbook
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
  'គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (បោះពុម្ពលើកទី ១២)',
  'Advanced Mathematics Grade 11 (MoEYS 2020, 12th Ed.)',
  11,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'ជំពូកទី ១ – ជំពូកទី ៨ (8 Chapters, 15 Lessons)',
  '1–234',
  'https://sala.moeys.gov.kh/library/00004270',
  l.id,
  'verified',
  now(),
  '12th Edition (បោះពុម្ពលើកទី ១២ ឆ្នាំ ២០២០), ISBN 9-789-995-000-691, identical 8-chapter TOC to 2012 4th Edition. Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'mathematics'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004270'
  );

-- 2. Seed Grade 11 Advanced Mathematics Units (8 Chapters) & 16 Topics (from បញ្ជីអត្ថបទ)
DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID; v_u4 UUID;
  v_u5 UUID; v_u6 UUID; v_u7 UUID; v_u8 UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'mathematics' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'science' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 1, 'ជំពូកទី 1 : ស្វ៊ីតនិងអនុមានរួមគណិតវិទ្យា', 'Chapter 1: Sequences and Mathematical Induction (pp. 1–34)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified'
  RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 2, 'ជំពូកទី 2 : អនុគមន៍អិចស្ប៉ូណង់ស្យែលនិងអនុគមន៍លោការីត', 'Chapter 2: Exponential and Logarithmic Functions (pp. 35–56)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified'
  RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 3, 'ជំពូកទី 3 : សមីការនិងវិសមីការត្រីកោណមាត្រ', 'Chapter 3: Trigonometric Equations and Inequalities (pp. 57–72)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified'
  RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 4, 'ជំពូកទី 4 : បំលែងលីនេអ៊ែរ', 'Chapter 4: Linear Transformations (pp. 73–102)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified'
  RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 5, 'ជំពូកទី 5 : លីមីតនិងដេរីវេ', 'Chapter 5: Limits and Derivatives (pp. 103–116)', 5, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified'
  RETURNING id INTO v_u5;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 6, 'ជំពូកទី 6 : ប្រូបាប', 'Chapter 6: Probability (pp. 117–134)', 6, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified'
  RETURNING id INTO v_u6;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 7, 'ជំពូកទី 7 : ចំនួនកុំផ្លិច', 'Chapter 7: Complex Numbers (pp. 135–188)', 7, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified'
  RETURNING id INTO v_u7;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 8, 'ជំពូកទី 8 : វ៉ិចទ័រក្នុងលំហ', 'Chapter 8: Vectors in Space (pp. 189–234)', 8, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified'
  RETURNING id INTO v_u8;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_u1, 'G11-MATH-C1-L1', '1. ផលបូកតួនៃស្វ៊ីតផ្សេងៗ', '1. Sums of Various Sequences (pp. 2–15)', 1, 'verified'),
    (v_u1, 'G11-MATH-C1-L2', '2. ទំនាក់ទំនងតួនៃស្វ៊ីត', '2. Recurrence Relations in Sequences (pp. 16–23)', 2, 'verified'),
    (v_u1, 'G11-MATH-C1-L3', '3. វិចារអនុមានរួម', '3. Mathematical Induction (pp. 24–34)', 3, 'verified'),
    (v_u2, 'G11-MATH-C2-L1', '1. អនុគមន៍អិចស្ប៉ូណង់ស្យែល', '1. Exponential Functions (pp. 36–45)', 1, 'verified'),
    (v_u2, 'G11-MATH-C2-L2', '2. អនុគមន៍លោការីត', '2. Logarithmic Functions (pp. 46–56)', 2, 'verified'),
    (v_u3, 'G11-MATH-C3-L1', '1. សមីការនិងវិសមីការត្រីកោណមាត្រ', '1. Trigonometric Equations and Inequalities (pp. 58–72)', 1, 'verified'),
    (v_u4, 'G11-MATH-C4-L1', '1. បំលែងលីនេអ៊ែរ', '1. Linear Transformations (pp. 74–102)', 1, 'verified'),
    (v_u5, 'G11-MATH-C5-L1', '1. អនុវត្តន៍ដេរីវេចំពោះសមីការនិងវិសមីការ', '1. Applications of Derivatives to Equations & Inequalities (pp. 104–116)', 1, 'verified'),
    (v_u6, 'G11-MATH-C6-L1', '1. ប្រូបាបមានលក្ខខណ្ឌ', '1. Conditional Probability (pp. 118–134)', 1, 'verified'),
    (v_u7, 'G11-MATH-C7-L1', '1. ចំនួនកុំផ្លិចទម្រង់ពីជគណិត', '1. Complex Numbers in Algebraic Form (pp. 136–143)', 1, 'verified'),
    (v_u7, 'G11-MATH-C7-L2', '2. ចំនួនកុំផ្លិចទម្រង់ត្រីកោណមាត្រ', '2. Complex Numbers in Trigonometric Form (pp. 144–163)', 2, 'verified'),
    (v_u7, 'G11-MATH-C7-L3', '3. ស្វ័យគុណទី n និងឫសទី n នៃចំនួនកុំផ្លិច', '3. nth Powers and nth Roots of Complex Numbers (pp. 164–173)', 3, 'verified'),
    (v_u7, 'G11-MATH-C7-L4', '4. អនុវត្តន៍ចំនួនកុំផ្លិចក្នុងធរណីមាត្រ', '4. Applications of Complex Numbers in Geometry (pp. 174–188)', 4, 'verified'),
    (v_u8, 'G11-MATH-C8-L1', '1. វ៉ិចទ័រក្នុងលំហ', '1. Vectors in Space (pp. 190–215)', 1, 'verified'),
    (v_u8, 'G11-MATH-C8-L2', '2. សមីការបន្ទាត់និងសមីការប្លង់ក្នុងលំហ', '2. Equations of Lines and Planes in Space (pp. 216–234)', 2, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
