-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 12 English Student's Book Reference
-- Source: https://sala.moeys.gov.kh/library/00005186
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- Covers Units 1–12 of English Grade 12 (MoEYS Cambodia)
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
  'ភាសាអង់គ្លេស ថ្នាក់ទី ១២',
  'English Grade 12 (MoEYS)',
  12,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)',
  2020,
  'Units 1–12 (Social Life, Geography, One Planet & Space)',
  '1–170+',
  'https://sala.moeys.gov.kh/library/00005186',
  l.id,
  'verified',
  now(),
  'MoEYS English Grade 12 Student''s Book (https://sala.moeys.gov.kh/library/00005186). Reference only for Layer 1 curriculum mapping; all Layer 2 ScienceKH lessons and exercises are 100% original.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'english'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00005186'
      AND tr.subject_id = s.id
  );

DO $$
DECLARE
  v_strand_id UUID;
  v_eng_id UUID;
  v_u1 UUID; v_u2 UUID;
BEGIN
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'general' LIMIT 1;
  SELECT id INTO v_eng_id FROM public.subjects WHERE slug = 'english' LIMIT 1;

  IF v_eng_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (12, v_eng_id, v_strand_id, 1, 'Units 1–6: Friends, Daily Life, Neighbours & Growing Up', 'Units 1–6: Friends, Daily Life, Neighbours & Growing Up', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_u1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (12, v_eng_id, v_strand_id, 2, 'Units 7–12: Tours, River Life, One Planet & Space', 'Units 7–12: Tours, River Life, One Planet & Space', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_u2;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_u1, 'G12-ENG-U01', 'Unit 1: Friends', 'Unit 1: Friends', 1, 'verified'),
      (v_u1, 'G12-ENG-U02', 'Unit 2: A day in the life', 'Unit 2: A day in the life', 2, 'verified'),
      (v_u1, 'G12-ENG-U03', 'Unit 3: What are your neighbours like?', 'Unit 3: What are your neighbours like?', 3, 'verified'),
      (v_u1, 'G12-ENG-U04', 'Unit 4: Growing up', 'Unit 4: Growing up', 4, 'verified'),
      (v_u1, 'G12-ENG-U05', 'Unit 5: A special day', 'Unit 5: A special day', 5, 'verified'),
      (v_u1, 'G12-ENG-U06', 'Unit 6: Review 1', 'Unit 6: Review 1', 6, 'verified'),
      (v_u2, 'G12-ENG-U07', 'Unit 7: Going on a tour', 'Unit 7: Going on a tour', 1, 'verified'),
      (v_u2, 'G12-ENG-U08', 'Unit 8: River life', 'Unit 8: River life', 2, 'verified'),
      (v_u2, 'G12-ENG-U09', 'Unit 9: Oceans and continents', 'Unit 9: Oceans and continents', 3, 'verified'),
      (v_u2, 'G12-ENG-U10', 'Unit 10: One planet', 'Unit 10: One planet', 4, 'verified'),
      (v_u2, 'G12-ENG-U11', 'Unit 11: Space', 'Unit 11: Space', 5, 'verified'),
      (v_u2, 'G12-ENG-U12', 'Unit 12: Review 2', 'Unit 12: Review 2', 6, 'verified')
    ON CONFLICT (unit_id, topic_code) DO UPDATE
      SET title_km = EXCLUDED.title_km,
          title_en = EXCLUDED.title_en,
          verification_status = 'verified';
  END IF;
END $$;
