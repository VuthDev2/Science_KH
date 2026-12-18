-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 10 English Student's Book Reference
-- Source: https://sala.moeys.gov.kh/library/00005183
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- Covers Units 1–25 of English Grade 10 (MoEYS Cambodia)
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
  'ភាសាអង់គ្លេស ថ្នាក់ទី ១០',
  'English Grade 10 (MoEYS)',
  10,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)',
  2018,
  'Units 1–25 (Identity, Routines, Food, Descriptions & Future Plans)',
  '1–180+',
  'https://sala.moeys.gov.kh/library/00005183',
  l.id,
  'verified',
  now(),
  'MoEYS English Grade 10 Student''s Book (https://sala.moeys.gov.kh/library/00005183). Reference only for Layer 1 curriculum mapping; all Layer 2 ScienceKH lessons and exercises are 100% original.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'english'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00005183'
      AND tr.subject_id = s.id
  );

DO $$
DECLARE
  v_strand_id UUID;
  v_eng_id UUID;
  v_b1 UUID; v_b2 UUID; v_b3 UUID; v_b4 UUID;
BEGIN
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'general' LIMIT 1;
  SELECT id INTO v_eng_id FROM public.subjects WHERE slug = 'english' LIMIT 1;

  IF v_eng_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (10, v_eng_id, v_strand_id, 1, 'Units 1–6: Personal Information, Home & Family', 'Units 1–6: Personal Information, Home & Family', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_b1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (10, v_eng_id, v_strand_id, 2, 'Units 7–12: Daily Routines, Sports & Feelings', 'Units 7–12: Daily Routines, Sports & Feelings', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_b2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (10, v_eng_id, v_strand_id, 3, 'Units 13–18: Food, Shopping, Requests & Festivals', 'Units 13–18: Food, Shopping, Requests & Festivals', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_b3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (10, v_eng_id, v_strand_id, 4, 'Units 19–25: Descriptions, School Life & Future Intentions', 'Units 19–25: Descriptions, School Life & Future Intentions', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_b4;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_b1, 'G10-ENG-U01', 'Unit 1: My Personal Information', 'Unit 1: My Personal Information', 1, 'verified'),
      (v_b1, 'G10-ENG-U02', 'Unit 2: Countries and Nationalities', 'Unit 2: Countries and Nationalities', 2, 'verified'),
      (v_b1, 'G10-ENG-U03', 'Unit 3: My House', 'Unit 3: My House', 3, 'verified'),
      (v_b1, 'G10-ENG-U04', 'Unit 4: My Family', 'Unit 4: My Family', 4, 'verified'),
      (v_b1, 'G10-ENG-U05', 'Unit 5: What Have You Got?', 'Unit 5: What Have You Got?', 5, 'verified'),
      (v_b1, 'G10-ENG-U06', 'Unit 6: Review 1', 'Unit 6: Review 1', 6, 'verified'),
      (v_b2, 'G10-ENG-U07', 'Unit 7: My Daily Routine', 'Unit 7: My Daily Routine', 1, 'verified'),
      (v_b2, 'G10-ENG-U08', 'Unit 8: Leisure Activities', 'Unit 8: Leisure Activities', 2, 'verified'),
      (v_b2, 'G10-ENG-U09', 'Unit 9: Sports', 'Unit 9: Sports', 3, 'verified'),
      (v_b2, 'G10-ENG-U10', 'Unit 10: Who is faster?', 'Unit 10: Who is faster?', 4, 'verified'),
      (v_b2, 'G10-ENG-U11', 'Unit 11: How do you feel?', 'Unit 11: How do you feel?', 5, 'verified'),
      (v_b2, 'G10-ENG-U12', 'Unit 12: Review 2', 'Unit 12: Review 2', 6, 'verified'),
      (v_b3, 'G10-ENG-U13', 'Unit 13: What''s for dinner?', 'Unit 13: What''s for dinner?', 1, 'verified'),
      (v_b3, 'G10-ENG-U14', 'Unit 14: Shopping for food', 'Unit 14: Shopping for food', 2, 'verified'),
      (v_b3, 'G10-ENG-U15', 'Unit 15: There''s too much sugar!', 'Unit 15: There''s too much sugar!', 3, 'verified'),
      (v_b3, 'G10-ENG-U16', 'Unit 16: Requests and Offers', 'Unit 16: Requests and Offers', 4, 'verified'),
      (v_b3, 'G10-ENG-U17', 'Unit 17: Festivals (Pchum Ben)', 'Unit 17: Festivals (Pchum Ben)', 5, 'verified'),
      (v_b3, 'G10-ENG-U18', 'Unit 18: Review 3 (Sequencing)', 'Unit 18: Review 3 (Sequencing)', 6, 'verified'),
      (v_b4, 'G10-ENG-U19', 'Unit 19: Consolidation 1', 'Unit 19: Consolidation 1', 1, 'verified'),
      (v_b4, 'G10-ENG-U20', 'Unit 20: Consolidation 2', 'Unit 20: Consolidation 2', 2, 'verified'),
      (v_b4, 'G10-ENG-U21', 'Unit 21: What does it look like?', 'Unit 21: What does it look like?', 3, 'verified'),
      (v_b4, 'G10-ENG-U22', 'Unit 22: What does she look like? What is she like?', 'Unit 22: What does she look like? What is she like?', 4, 'verified'),
      (v_b4, 'G10-ENG-U23', 'Unit 23: What are you wearing?', 'Unit 23: What are you wearing?', 5, 'verified'),
      (v_b4, 'G10-ENG-U24', 'Unit 24: School Life', 'Unit 24: School Life', 6, 'verified'),
      (v_b4, 'G10-ENG-U25', 'Unit 25: What do you intend to do?', 'Unit 25: What do you intend to do?', 7, 'verified')
    ON CONFLICT (unit_id, topic_code) DO UPDATE
      SET title_km = EXCLUDED.title_km,
          title_en = EXCLUDED.title_en,
          verification_status = 'verified';
  END IF;
END $$;
