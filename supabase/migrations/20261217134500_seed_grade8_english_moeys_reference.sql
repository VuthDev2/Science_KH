-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 8 English Student's Book Reference
-- Source: https://sala.moeys.gov.kh/library/00004699
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- Covers 10 Chapters / 30 Units of English Grade 8 (MoEYS Cambodia)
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
  'ភាសាអង់គ្លេស ថ្នាក់ទី ៨',
  'English Grade 8 (MoEYS)',
  8,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)',
  2016,
  'Chapters 1–10 (Units 1–30)',
  '1–190+',
  'https://sala.moeys.gov.kh/library/00004699',
  l.id,
  'verified',
  now(),
  'MoEYS English Grade 8 Student''s Book (https://sala.moeys.gov.kh/library/00004699). Reference only for Layer 1 curriculum mapping; all Layer 2 ScienceKH lessons and exercises are 100% original.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'english'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004699'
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
    VALUES (8, v_eng_id, v_strand_id, 1, 'Chapter 1: A New School Year', 'Chapter 1: A New School Year', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_eng_id, v_strand_id, 2, 'Chapter 2: Family and Daily Life', 'Chapter 2: Family and Daily Life', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_eng_id, v_strand_id, 3, 'Chapter 3: Shopping, Health, and Sports', 'Chapter 3: Shopping, Health, and Sports', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_eng_id, v_strand_id, 4, 'Chapter 4: Explore Cambodia & Asia', 'Chapter 4: Explore Cambodia & Asia', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c4;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_eng_id, v_strand_id, 5, 'Chapter 5: Culture, Arts & Music', 'Chapter 5: Culture, Arts & Music', 5, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c5;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_eng_id, v_strand_id, 6, 'Chapter 6: Cambodian Holidays and Ceremonies', 'Chapter 6: Cambodian Holidays and Ceremonies', 6, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c6;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_eng_id, v_strand_id, 7, 'Chapter 7: A Sunday Adventure & Future Plans', 'Chapter 7: A Sunday Adventure & Future Plans', 7, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c7;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_eng_id, v_strand_id, 8, 'Chapter 8: Technology Around the Home & Town', 'Chapter 8: Technology Around the Home & Town', 8, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c8;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_eng_id, v_strand_id, 9, 'Chapter 9: Transport Around the World', 'Chapter 9: Transport Around the World', 9, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c9;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_eng_id, v_strand_id, 10, 'Chapter 10: It''s All in the Past', 'Chapter 10: It''s All in the Past', 10, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c10;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_c1, 'G8-ENG-U01', 'Unit 1: A new classmate', 'Unit 1: A new classmate', 1, 'verified'),
      (v_c1, 'G8-ENG-U02', 'Unit 2: New routines', 'Unit 2: New routines', 2, 'verified'),
      (v_c1, 'G8-ENG-U03', 'Unit 3: The morning ceremony', 'Unit 3: The morning ceremony', 3, 'verified'),
      (v_c2, 'G8-ENG-U04', 'Unit 4: A family visit', 'Unit 4: A family visit', 1, 'verified'),
      (v_c2, 'G8-ENG-U05', 'Unit 5: A homecoming', 'Unit 5: A homecoming', 2, 'verified'),
      (v_c2, 'G8-ENG-U06', 'Unit 6: Travelling to grandma''s', 'Unit 6: Travelling to grandma''s', 3, 'verified'),
      (v_c2, 'G8-ENG-U07', 'Unit 7: Yum, yum, yum!', 'Unit 7: Yum, yum, yum!', 4, 'verified'),
      (v_c2, 'G8-ENG-U08', 'Unit 8: Helping family and friends', 'Unit 8: Helping family and friends', 5, 'verified'),
      (v_c3, 'G8-ENG-U09', 'Unit 9: We all love to shop', 'Unit 9: We all love to shop', 1, 'verified'),
      (v_c3, 'G8-ENG-U10', 'Unit 10: Advice on how to stay well', 'Unit 10: Advice on how to stay well', 2, 'verified'),
      (v_c3, 'G8-ENG-U11', 'Unit 11: We love to play sports', 'Unit 11: We love to play sports', 3, 'verified'),
      (v_c3, 'G8-ENG-U12', 'Unit 12: It can be fun to teach', 'Unit 12: It can be fun to teach', 4, 'verified'),
      (v_c4, 'G8-ENG-U13', 'Unit 13: Traditional temples and pagodas', 'Unit 13: Traditional temples and pagodas', 1, 'verified'),
      (v_c4, 'G8-ENG-U14', 'Unit 14: The beauty of Asia', 'Unit 14: The beauty of Asia', 2, 'verified'),
      (v_c5, 'G8-ENG-U15', 'Unit 15: Love and music', 'Unit 15: Love and music', 1, 'verified'),
      (v_c6, 'G8-ENG-U16', 'Unit 16: How many boats can you see?', 'Unit 16: How many boats can you see?', 1, 'verified'),
      (v_c6, 'G8-ENG-U17', 'Unit 17: Can you see where it is?', 'Unit 17: Can you see where it is?', 2, 'verified'),
      (v_c6, 'G8-ENG-U18', 'Unit 18: How do we get there?', 'Unit 18: How do we get there?', 3, 'verified'),
      (v_c7, 'G8-ENG-U19', 'Unit 19: What''s the time?', 'Unit 19: What''s the time?', 1, 'verified'),
      (v_c7, 'G8-ENG-U20', 'Unit 20: A look into the future', 'Unit 20: A look into the future', 2, 'verified'),
      (v_c7, 'G8-ENG-U21', 'Unit 21: Future arrangements', 'Unit 21: Future arrangements', 3, 'verified'),
      (v_c8, 'G8-ENG-U22', 'Unit 22: Technology around the home', 'Unit 22: Technology around the home', 1, 'verified'),
      (v_c8, 'G8-ENG-U23', 'Unit 23: My cool house', 'Unit 23: My cool house', 2, 'verified'),
      (v_c8, 'G8-ENG-U24', 'Unit 24: Cool places in my town', 'Unit 24: Cool places in my town', 3, 'verified'),
      (v_c9, 'G8-ENG-U25', 'Unit 25: Types of transport around the world', 'Unit 25: Types of transport around the world', 1, 'verified'),
      (v_c9, 'G8-ENG-U26', 'Unit 26: Transport choices', 'Unit 26: Transport choices', 2, 'verified'),
      (v_c9, 'G8-ENG-U27', 'Unit 27: Alternative fuel vehicles', 'Unit 27: Alternative fuel vehicles', 3, 'verified'),
      (v_c10, 'G8-ENG-U28', 'Unit 28: What did we do last week?', 'Unit 28: What did we do last week?', 1, 'verified'),
      (v_c10, 'G8-ENG-U29', 'Unit 29: When I was young (Past Continuous)', 'Unit 29: When I was young (Past Continuous)', 2, 'verified'),
      (v_c10, 'G8-ENG-U30', 'Unit 30: What have they done? (Present Perfect)', 'Unit 30: What have they done? (Present Perfect)', 3, 'verified')
    ON CONFLICT (unit_id, topic_code) DO UPDATE
      SET title_km = EXCLUDED.title_km,
          title_en = EXCLUDED.title_en,
          verification_status = 'verified';
  END IF;
END $$;
