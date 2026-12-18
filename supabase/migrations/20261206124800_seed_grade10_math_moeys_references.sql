-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 10 Mathematics Textbooks (Parts 1 & 2)
-- Part 1: https://sala.moeys.gov.kh/library/00000154 (2008, ISBN 9-789-995-000-714)
-- Part 2: https://sala.moeys.gov.kh/library/00000171 (2011 4th Ed., ISBN 9-789-995-000-721)
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- ==============================================================================

-- 1. Seed Part 1 (Chapters 1–5)
INSERT INTO public.textbook_references (
  title_km, title_en, grade_id, subject_id, publisher, edition_year,
  unit_chapter, page_range, source_url, license_id, verification_status, verified_at, notes
)
SELECT
  'គណិតវិទ្យា ថ្នាក់ទី ១០ ភាគ ១',
  'Mathematics Grade 10 Part 1 (MoEYS)',
  10, s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2008,
  'ជំពូកទី ១ – ជំពូកទី ៥ (Chapters 1–5)',
  '1–232',
  'https://sala.moeys.gov.kh/library/00000154',
  l.id,
  'verified',
  now(),
  '1st Edition (2008), ISBN 9-789-995-000-714, MoEYS Prakas 760 (2007-06-14), JICA supported. Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'mathematics'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00000154'
  );

-- 2. Seed Part 2 (Chapters 6–11)
INSERT INTO public.textbook_references (
  title_km, title_en, grade_id, subject_id, publisher, edition_year,
  unit_chapter, page_range, source_url, license_id, verification_status, verified_at, notes
)
SELECT
  'គណិតវិទ្យា ថ្នាក់ទី ១០ ភាគ ២',
  'Mathematics Grade 10 Part 2 (MoEYS)',
  10, s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2011,
  'ជំពូកទី ៦ – ជំពូកទី ១១ (Chapters 6–11)',
  '1–208',
  'https://sala.moeys.gov.kh/library/00000171',
  l.id,
  'verified',
  now(),
  '4th Edition (2011), ISBN 9-789-995-000-721, MoEYS Prakas 760 (2007-06-14), JICA supported. Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'mathematics'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00000171'
  );

-- 3. Seed all 11 Chapters & 30 Verified Topics
DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID; v_u4 UUID; v_u5 UUID;
  v_u6 UUID; v_u7 UUID; v_u8 UUID; v_u9 UUID; v_u10 UUID; v_u11 UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'mathematics' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'science' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 1, 'ជំពូកទី 1 : តក្កវិទ្យា សំណុំនិងចំនួន', 'Chapter 1: Logic, Sets and Numbers (Part 1, pp. 1–52)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 2, 'ជំពូកទី 2 : ពហុធា', 'Chapter 2: Polynomials (Part 1, pp. 53–90)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 3, 'ជំពូកទី 3 : សមីការនិងវិសមីការ', 'Chapter 3: Equations and Inequalities (Part 1, pp. 91–154)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 4, 'ជំពូកទី 4 : ធរណីមាត្រក្នុងប្លង់', 'Chapter 4: Plane Geometry (Part 1, pp. 155–192)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 5, 'ជំពូកទី 5 : អនុគមន៍និងក្រាបអនុគមន៍', 'Chapter 5: Functions and Graphs (Part 1, pp. 193–232)', 5, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u5;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 6, 'ជំពូកទី 6 : ផលធៀបត្រីកោណមាត្រ', 'Chapter 6: Trigonometric Ratios (Part 2, pp. 1–32)', 6, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u6;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 7, 'ជំពូកទី 7 : ស្ថិតិ', 'Chapter 7: Statistics (Part 2, pp. 33–60)', 7, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u7;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 8, 'ជំពូកទី 8 : ចម្លាស់និងបន្សំ', 'Chapter 8: Permutations and Combinations (Part 2, pp. 61–90)', 8, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u8;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 9, 'ជំពូកទី 9 : វ៉ិចទ័រក្នុងប្លង់', 'Chapter 9: Vectors in the Plane (Part 2, pp. 91–134)', 9, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u9;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 10, 'ជំពូកទី 10 : បំលែងរូបក្នុងប្លង់', 'Chapter 10: Transformations in the Plane (Part 2, pp. 135–160)', 10, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u10;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 11, 'ជំពូកទី 11 : ធរណីមាត្រក្នុងលំហ', 'Chapter 11: Spatial Geometry (Part 2, pp. 161–208)', 11, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u11;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_u1, 'G10-MATH-C01-L1', '1. តក្កវិទ្យា', '1. Logic (Part 1, p. 2)', 1, 'verified'),
    (v_u1, 'G10-MATH-C01-L2', '2. សំណុំ', '2. Sets (Part 1, p. 18)', 2, 'verified'),
    (v_u1, 'G10-MATH-C01-L3', '3. ចំនួន', '3. Numbers (Part 1, p. 36)', 3, 'verified'),
    (v_u2, 'G10-MATH-C02-L1', '1. ពហុធា', '1. Polynomials (Part 1, p. 54)', 1, 'verified'),
    (v_u2, 'G10-MATH-C02-L2', '2. ប្រមាណវិធីចែកពហុធា', '2. Polynomial Division (Part 1, p. 78)', 2, 'verified'),
    (v_u3, 'G10-MATH-C03-L1', '1. សមីការដឺក្រេទី 2 មានមួយអញ្ញាតិ', '1. Quadratic Equations in One Variable (Part 1, p. 92)', 1, 'verified'),
    (v_u3, 'G10-MATH-C03-L2', '2. ប្រព័ន្ធសមីការដឺក្រេលំដាប់ខ្ពស់', '2. Higher-Degree Systems of Equations (Part 1, p. 116)', 2, 'verified'),
    (v_u3, 'G10-MATH-C03-L3', '3. វិសមីការ', '3. Inequalities (Part 1, p. 130)', 3, 'verified'),
    (v_u4, 'G10-MATH-C04-L1', '1. កូអរដោនេនៃចំណុច', '1. Coordinates of a Point (Part 1, p. 156)', 1, 'verified'),
    (v_u4, 'G10-MATH-C04-L2', '2. សមីការបន្ទាត់', '2. Equation of a Line (Part 1, p. 168)', 2, 'verified'),
    (v_u4, 'G10-MATH-C04-L3', '3. សមីការរង្វង់', '3. Equation of a Circle (Part 1, p. 180)', 3, 'verified'),
    (v_u4, 'G10-MATH-C04-L4', '4. ដំណោះស្រាយវិសមីការតាមក្រាប', '4. Graphical Solution of Inequalities (Part 1, p. 188)', 4, 'verified'),
    (v_u5, 'G10-MATH-C05-L1', '1. អនុគមន៍ និងក្រាបនៃអនុគមន៍', '1. Functions and Graphs (Part 1, p. 194)', 1, 'verified'),
    (v_u5, 'G10-MATH-C05-L2', '2. អនុគមន៍ដឺក្រេទី 2 និងក្រាបរបស់វា', '2. Quadratic Functions and Graphs (Part 1, p. 204)', 2, 'verified'),
    (v_u5, 'G10-MATH-C05-L3', '3. អនុគមន៍សនិទាន អនុគមន៍អសនិទាន', '3. Rational and Irrational Functions (Part 1, p. 220)', 3, 'verified'),
    (v_u6, 'G10-MATH-C06-L1', '1. ផលធៀបត្រីកោណមាត្រ', '1. Trigonometric Ratios (Part 2, p. 2)', 1, 'verified'),
    (v_u6, 'G10-MATH-C06-L2', '2. ការអនុវត្តនៃផលធៀបត្រីកោណមាត្រ', '2. Applications of Trigonometric Ratios (Part 2, p. 18)', 2, 'verified'),
    (v_u7, 'G10-MATH-C07-L1', '1. បំណែងចែកប្រេកង់និងការតាងក្រាប', '1. Frequency Distributions & Graphs (Part 2, p. 34)', 1, 'verified'),
    (v_u7, 'G10-MATH-C07-L2', '2. រង្វាស់ទីតាំង', '2. Measures of Location (Part 2, p. 50)', 2, 'verified'),
    (v_u8, 'G10-MATH-C08-L1', '1. ចម្លាស់', '1. Permutations (Part 2, p. 62)', 1, 'verified'),
    (v_u8, 'G10-MATH-C08-L2', '2. បន្សំ', '2. Combinations (Part 2, p. 76)', 2, 'verified'),
    (v_u9, 'G10-MATH-C09-L1', '1. វ៉ិចទ័រនិងប្រមាណវិធីលើវ៉ិចទ័រ', '1. Vectors and Vector Operations (Part 2, p. 92)', 1, 'verified'),
    (v_u9, 'G10-MATH-C09-L2', '2. ការអនុវត្តនៃវ៉ិចទ័រ', '2. Applications of Vectors (Part 2, p. 114)', 2, 'verified'),
    (v_u10, 'G10-MATH-C10-L1', '1. បំលែងរំកិល', '1. Translation (Part 2, p. 136)', 1, 'verified'),
    (v_u10, 'G10-MATH-C10-L2', '2. បំលែងឆ្លុះ', '2. Reflection (Part 2, p. 142)', 2, 'verified'),
    (v_u10, 'G10-MATH-C10-L3', '3. បំលែងវិល', '3. Rotation (Part 2, p. 148)', 3, 'verified'),
    (v_u10, 'G10-MATH-C10-L4', '4. បំលែងចាំង', '4. Dilation / Homothety (Part 2, p. 154)', 4, 'verified'),
    (v_u11, 'G10-MATH-C11-L1', '1. រូបធរណីមាត្រក្នុងលំហ', '1. Spatial Geometric Figures (Part 2, p. 162)', 1, 'verified'),
    (v_u11, 'G10-MATH-C11-L2', '2. បន្ទាត់និងប្លង់ស្របក្នុងលំហ', '2. Parallel Lines and Planes in Space (Part 2, p. 174)', 2, 'verified'),
    (v_u11, 'G10-MATH-C11-L3', '3. ភាពអរតូកូណាល់ក្នុងលំហ', '3. Orthogonality in Space (Part 2, p. 184)', 3, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
