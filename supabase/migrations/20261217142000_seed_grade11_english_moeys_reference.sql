-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 11 English Student's Book Reference
-- Source: https://sala.moeys.gov.kh/library/00005198
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- Covers MoEYS English Grade 11 (Upper Secondary A2/B1)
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
  'ភាសាអង់គ្លេស ថ្នាក់ទី ១១',
  'English Grade 11 (MoEYS)',
  11,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)',
  2019,
  'Units 1–20 (Communication, Customs, Environment, Disasters & B1 Writing)',
  '1–190+',
  'https://sala.moeys.gov.kh/library/00005198',
  l.id,
  'verified',
  now(),
  'MoEYS English Grade 11 Student''s Book (https://sala.moeys.gov.kh/library/00005198). Reference only for Layer 1 curriculum mapping; all Layer 2 ScienceKH lessons and exercises are 100% original.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'english'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00005198'
      AND tr.subject_id = s.id
  );

DO $$
DECLARE
  v_strand_id UUID;
  v_eng_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID;
BEGIN
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'general' LIMIT 1;
  SELECT id INTO v_eng_id FROM public.subjects WHERE slug = 'english' LIMIT 1;

  IF v_eng_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (11, v_eng_id, v_strand_id, 1, 'Units 1–6: Meeting Friends, Rules & Cambodian Customs', 'Units 1–6: Meeting Friends, Rules & Cambodian Customs', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_u1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (11, v_eng_id, v_strand_id, 2, 'Units 7–12: The World Around Us & Natural Disasters', 'Units 7–12: The World Around Us & Natural Disasters', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_u2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (11, v_eng_id, v_strand_id, 3, 'Units 13–20: Passive Voice, Reports & B1 Opinion Writing', 'Units 13–20: Passive Voice, Reports & B1 Opinion Writing', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, title_en = EXCLUDED.title_en, verification_status = 'verified' RETURNING id INTO v_u3;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_u1, 'G11-ENG-U01', 'Unit 1: Meeting New Friends', 'Unit 1: Meeting New Friends', 1, 'verified'),
      (v_u1, 'G11-ENG-U02', 'Unit 2: Catching Up (Past Experiences)', 'Unit 2: Catching Up (Past Experiences)', 2, 'verified'),
      (v_u1, 'G11-ENG-U03', 'Unit 3: Around Town (Directions & Locations)', 'Unit 3: Around Town (Directions & Locations)', 3, 'verified'),
      (v_u1, 'G11-ENG-U04', 'Unit 4: You Mustn''t Break the Rules!', 'Unit 4: You Mustn''t Break the Rules!', 4, 'verified'),
      (v_u1, 'G11-ENG-U05', 'Unit 5: Customs (Advice with Should/Shouldn''t)', 'Unit 5: Customs (Advice with Should/Shouldn''t)', 5, 'verified'),
      (v_u1, 'G11-ENG-U06', 'Unit 6: Review 1', 'Unit 6: Review 1', 6, 'verified'),
      (v_u2, 'G11-ENG-U07', 'Unit 7: The World Around Us (Landmarks & Heritage)', 'Unit 7: The World Around Us (Landmarks & Heritage)', 1, 'verified'),
      (v_u2, 'G11-ENG-U08', 'Unit 8: Lifestyle & Healthy Habits', 'Unit 8: Lifestyle & Healthy Habits', 2, 'verified'),
      (v_u2, 'G11-ENG-U09', 'Unit 9: Community & Travel Stories', 'Unit 9: Community & Travel Stories', 3, 'verified'),
      (v_u2, 'G11-ENG-U10', 'Unit 10: Natural Disasters & Tag Questions', 'Unit 10: Natural Disasters & Tag Questions', 4, 'verified'),
      (v_u3, 'G11-ENG-U11', 'Units 11–15: Environmental News & Passive Voice', 'Units 11–15: Environmental News & Passive Voice', 1, 'verified'),
      (v_u3, 'G11-ENG-U12', 'Units 16–20: Academic Reading & Opinion Essays', 'Units 16–20: Academic Reading & Opinion Essays', 2, 'verified')
    ON CONFLICT (unit_id, topic_code) DO UPDATE
      SET title_km = EXCLUDED.title_km,
          title_en = EXCLUDED.title_en,
          verification_status = 'verified';
  END IF;
END $$;
