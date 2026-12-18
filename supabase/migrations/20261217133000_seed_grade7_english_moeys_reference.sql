-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 7 English Student's Book Reference
-- Source: https://sala.moeys.gov.kh/library/00004698
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- Covers 10 Chapters / 30 Units of English Grade 7 (MoEYS Cambodia)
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
  'ភាសាអង់គ្លេស ថ្នាក់ទី ៧',
  'English Grade 7 (MoEYS)',
  7,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)',
  2015,
  'Chapters 1–10 (Units 1–30)',
  '1–180+',
  'https://sala.moeys.gov.kh/library/00004698',
  l.id,
  'verified',
  now(),
  'MoEYS English Grade 7 Student''s Book (https://sala.moeys.gov.kh/library/00004698). Reference only for Layer 1 curriculum mapping; all Layer 2 ScienceKH lessons and exercises are 100% original.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'english'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004698'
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
    VALUES (7, v_eng_id, v_strand_id, 1, 'Chapter 1: At a new school', 'Chapter 1: At a new school', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_eng_id, v_strand_id, 2, 'Chapter 2: Good students', 'Chapter 2: Good students', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_eng_id, v_strand_id, 3, 'Chapter 3: A school day', 'Chapter 3: A school day', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_eng_id, v_strand_id, 4, 'Chapter 4: In my family', 'Chapter 4: In my family', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c4;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_eng_id, v_strand_id, 5, 'Chapter 5: Tell me all about it!', 'Chapter 5: Tell me all about it!', 5, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c5;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_eng_id, v_strand_id, 6, 'Chapter 6: My Life After School', 'Chapter 6: My Life After School', 6, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c6;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_eng_id, v_strand_id, 7, 'Chapter 7: Celebrations!', 'Chapter 7: Celebrations!', 7, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c7;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_eng_id, v_strand_id, 8, 'Chapter 8: There''s No Country Like My Country', 'Chapter 8: There''s No Country Like My Country', 8, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c8;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_eng_id, v_strand_id, 9, 'Chapter 9: Why Does Everything Have to Change?', 'Chapter 9: Why Does Everything Have to Change?', 9, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c9;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_eng_id, v_strand_id, 10, 'Chapter 10: It''s All in the Past', 'Chapter 10: It''s All in the Past', 10, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_c10;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_c1, 'G7-ENG-U01', 'Unit 1: Meeting new friends', 'Unit 1: Meeting new friends', 1, 'verified'),
      (v_c1, 'G7-ENG-U02', 'Unit 2: Schools around the world', 'Unit 2: Schools around the world', 2, 'verified'),
      (v_c1, 'G7-ENG-U03', 'Unit 3: Why are you so naughty?', 'Unit 3: Why are you so naughty?', 3, 'verified'),
      (v_c2, 'G7-ENG-U04', 'Unit 4: I study English!', 'Unit 4: I study English!', 1, 'verified'),
      (v_c2, 'G7-ENG-U05', 'Unit 5: Study habits', 'Unit 5: Study habits', 2, 'verified'),
      (v_c2, 'G7-ENG-U06', 'Unit 6: Talking with teachers', 'Unit 6: Talking with teachers', 3, 'verified'),
      (v_c3, 'G7-ENG-U07', 'Unit 7: Getting ready for school', 'Unit 7: Getting ready for school', 1, 'verified'),
      (v_c3, 'G7-ENG-U08', 'Unit 8: Going to school', 'Unit 8: Going to school', 2, 'verified'),
      (v_c3, 'G7-ENG-U09', 'Unit 9: After school', 'Unit 9: After school', 3, 'verified'),
      (v_c4, 'G7-ENG-U10', 'Unit 10: My family', 'Unit 10: My family', 1, 'verified'),
      (v_c4, 'G7-ENG-U11', 'Unit 11: I''m the coolest in my family', 'Unit 11: I''m the coolest in my family', 2, 'verified'),
      (v_c4, 'G7-ENG-U12', 'Unit 12: Family life & comparisons', 'Unit 12: Family life & comparisons', 3, 'verified'),
      (v_c5, 'G7-ENG-U13', 'Unit 13: Guess what I''ve got', 'Unit 13: Guess what I''ve got', 1, 'verified'),
      (v_c5, 'G7-ENG-U14', 'Unit 14: How do you feel today?', 'Unit 14: How do you feel today?', 2, 'verified'),
      (v_c5, 'G7-ENG-U15', 'Unit 15: Hobbies & descriptions', 'Unit 15: Hobbies & descriptions', 3, 'verified'),
      (v_c6, 'G7-ENG-U16', 'Unit 16: I can do it!', 'Unit 16: I can do it!', 1, 'verified'),
      (v_c6, 'G7-ENG-U17', 'Unit 17: It''s my time!', 'Unit 17: It''s my time!', 2, 'verified'),
      (v_c6, 'G7-ENG-U18', 'Unit 18: I like my friends', 'Unit 18: I like my friends', 3, 'verified'),
      (v_c7, 'G7-ENG-U19', 'Unit 19: Guesses, tricks and presents!', 'Unit 19: Guesses, tricks and presents!', 1, 'verified'),
      (v_c7, 'G7-ENG-U20', 'Unit 20: Festivals, parties and trouble!', 'Unit 20: Festivals, parties and trouble!', 2, 'verified'),
      (v_c7, 'G7-ENG-U21', 'Unit 21: A world of fun', 'Unit 21: A world of fun', 3, 'verified'),
      (v_c8, 'G7-ENG-U22', 'Unit 22: Cool things in my country', 'Unit 22: Cool things in my country', 1, 'verified'),
      (v_c8, 'G7-ENG-U23', 'Unit 23: My cool house', 'Unit 23: My cool house', 2, 'verified'),
      (v_c8, 'G7-ENG-U24', 'Unit 24: Cool places in my town', 'Unit 24: Cool places in my town', 3, 'verified'),
      (v_c9, 'G7-ENG-U25', 'Unit 25: Do I have to?', 'Unit 25: Do I have to?', 1, 'verified'),
      (v_c9, 'G7-ENG-U26', 'Unit 26: New babies', 'Unit 26: New babies', 2, 'verified'),
      (v_c9, 'G7-ENG-U27', 'Unit 27: Yummy!', 'Unit 27: Yummy!', 3, 'verified'),
      (v_c10, 'G7-ENG-U28', 'Unit 28: The swinging 60s', 'Unit 28: The swinging 60s', 1, 'verified'),
      (v_c10, 'G7-ENG-U29', 'Unit 29: The good old days', 'Unit 29: The good old days', 2, 'verified'),
      (v_c10, 'G7-ENG-U30', 'Unit 30: A long, long time ago', 'Unit 30: A long, long time ago', 3, 'verified')
    ON CONFLICT (unit_id, topic_code) DO UPDATE
      SET title_km = EXCLUDED.title_km,
          title_en = EXCLUDED.title_en,
          verification_status = 'verified';
  END IF;
END $$;
