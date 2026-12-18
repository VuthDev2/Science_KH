-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 9 English Student's Book Reference
-- Source: https://sala.moeys.gov.kh/library/00004700
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- Covers 10 Chapters / 30 Units of English Grade 9 (MoEYS Cambodia)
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
  'ភាសាអង់គ្លេស ថ្នាក់ទី ៩',
  'English Grade 9 (MoEYS)',
  9,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)',
  2017,
  'Chapters 1–10 (Units 1–30)',
  '1–200+',
  'https://sala.moeys.gov.kh/library/00004700',
  l.id,
  'verified',
  now(),
  'MoEYS English Grade 9 Student''s Book (https://sala.moeys.gov.kh/library/00004700). Reference only for Layer 1 curriculum mapping; all Layer 2 ScienceKH lessons and exercises are 100% original.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'english'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004700'
      AND tr.subject_id = s.id
  );

DO $$
DECLARE
  v_strand_id UUID;
  v_eng_id UUID;
  v_c1 UUID; v_c2 UUID; v_c3 UUID; v_c4 UUID; v_c5 UUID;
  v_c6 UUID; v_c7 UUID; v_c8 UUID; v_c9 UUID; v_c10 UUID;
BEGIN
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'general' LIMIT 1;
  SELECT id INTO v_eng_id FROM public.subjects WHERE slug = 'english' LIMIT 1;

  IF v_eng_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_eng_id, v_strand_id, 1, 'Chapter 1: Free time', 'Chapter 1: Free time', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_eng_id, v_strand_id, 2, 'Chapter 2: Village occupations', 'Chapter 2: Village occupations', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_eng_id, v_strand_id, 3, 'Chapter 3: Nutrition and Health', 'Chapter 3: Nutrition and Health', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_eng_id, v_strand_id, 4, 'Chapter 4: Dangers in the city', 'Chapter 4: Dangers in the city', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c4;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_eng_id, v_strand_id, 5, 'Chapter 5: Education & Exams', 'Chapter 5: Education & Exams', 5, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c5;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_eng_id, v_strand_id, 6, 'Chapter 6: Folk tales and fairy tales', 'Chapter 6: Folk tales and fairy tales', 6, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c6;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_eng_id, v_strand_id, 7, 'Chapter 7: Running Errands', 'Chapter 7: Running Errands', 7, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c7;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_eng_id, v_strand_id, 8, 'Chapter 8: Festivals', 'Chapter 8: Festivals', 8, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c8;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_eng_id, v_strand_id, 9, 'Chapter 9: Protect Our Planet', 'Chapter 9: Protect Our Planet', 9, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c9;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_eng_id, v_strand_id, 10, 'Chapter 10: Taking a Trip to a Neighbouring Country', 'Chapter 10: Taking a Trip to a Neighbouring Country', 10, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c10;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_c1, 'G9-ENG-U01', 'Unit 1: After school', 'Unit 1: After school', 1, 'verified'),
      (v_c1, 'G9-ENG-U02', 'Unit 2: Weekend activities', 'Unit 2: Weekend activities', 2, 'verified'),
      (v_c1, 'G9-ENG-U03', 'Unit 3: A day fishing', 'Unit 3: A day fishing', 3, 'verified'),
      (v_c2, 'G9-ENG-U04', 'Unit 4: Working at a restaurant', 'Unit 4: Working at a restaurant', 1, 'verified'),
      (v_c2, 'G9-ENG-U05', 'Unit 5: Visiting a shop', 'Unit 5: Visiting a shop', 2, 'verified'),
      (v_c2, 'G9-ENG-U06', 'Unit 6: The repair shop', 'Unit 6: The repair shop', 3, 'verified'),
      (v_c3, 'G9-ENG-U07', 'Unit 7: Healthy eating', 'Unit 7: Healthy eating', 1, 'verified'),
      (v_c3, 'G9-ENG-U08', 'Unit 8: Healthy lifestyle', 'Unit 8: Healthy lifestyle', 2, 'verified'),
      (v_c3, 'G9-ENG-U09', 'Unit 9: Village health volunteer', 'Unit 9: Village health volunteer', 3, 'verified'),
      (v_c4, 'G9-ENG-U10', 'Unit 10: A trip to Phnom Penh', 'Unit 10: A trip to Phnom Penh', 1, 'verified'),
      (v_c4, 'G9-ENG-U11', 'Unit 11: A crime at the shop', 'Unit 11: A crime at the shop', 2, 'verified'),
      (v_c4, 'G9-ENG-U12', 'Unit 12: A traffic accident', 'Unit 12: A traffic accident', 3, 'verified'),
      (v_c5, 'G9-ENG-U13', 'Unit 13: School subjects & study plans', 'Unit 13: School subjects & study plans', 1, 'verified'),
      (v_c5, 'G9-ENG-U14', 'Unit 14: Preparing for Brevet exams', 'Unit 14: Preparing for Brevet exams', 2, 'verified'),
      (v_c5, 'G9-ENG-U15', 'Unit 15: Community learning', 'Unit 15: Community learning', 3, 'verified'),
      (v_c6, 'G9-ENG-U16', 'Unit 16: Hansel and Gretel', 'Unit 16: Hansel and Gretel', 1, 'verified'),
      (v_c6, 'G9-ENG-U17', 'Unit 17: Little Red Riding Hood', 'Unit 17: Little Red Riding Hood', 2, 'verified'),
      (v_c6, 'G9-ENG-U18', 'Unit 18: Creative writing', 'Unit 18: Creative writing', 3, 'verified'),
      (v_c7, 'G9-ENG-U19', 'Unit 19: A wedding', 'Unit 19: A wedding', 1, 'verified'),
      (v_c7, 'G9-ENG-U20', 'Unit 20: Foreigners for dinner', 'Unit 20: Foreigners for dinner', 2, 'verified'),
      (v_c7, 'G9-ENG-U21', 'Unit 21: Outgrown clothes', 'Unit 21: Outgrown clothes', 3, 'verified'),
      (v_c8, 'G9-ENG-U22', 'Unit 22: Pchum Ben', 'Unit 22: Pchum Ben', 1, 'verified'),
      (v_c8, 'G9-ENG-U23', 'Unit 23: Independence Day', 'Unit 23: Independence Day', 2, 'verified'),
      (v_c8, 'G9-ENG-U24', 'Unit 24: Water Festival', 'Unit 24: Water Festival', 3, 'verified'),
      (v_c9, 'G9-ENG-U25', 'Unit 25: Clean our town', 'Unit 25: Clean our town', 1, 'verified'),
      (v_c9, 'G9-ENG-U26', 'Unit 26: A day at the lake', 'Unit 26: A day at the lake', 2, 'verified'),
      (v_c9, 'G9-ENG-U27', 'Unit 27: Cardamom Mountains', 'Unit 27: Cardamom Mountains', 3, 'verified'),
      (v_c10, 'G9-ENG-U28', 'Unit 28: Packing for Vietnam', 'Unit 28: Packing for Vietnam', 1, 'verified'),
      (v_c10, 'G9-ENG-U29', 'Unit 29: Sightseeing in Thailand', 'Unit 29: Sightseeing in Thailand', 2, 'verified'),
      (v_c10, 'G9-ENG-U30', 'Unit 30: Crossing the border to Laos', 'Unit 30: Crossing the border to Laos', 3, 'verified')
    ON CONFLICT (unit_id, topic_code) DO UPDATE
      SET title_km = EXCLUDED.title_km,
          title_en = EXCLUDED.title_en,
          verification_status = 'verified';
  END IF;
END $$;
