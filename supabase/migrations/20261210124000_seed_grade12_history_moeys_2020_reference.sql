-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 12 History Textbook (2020, 11th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004278
-- ISBN: 9-789-995-001-407 | Prakas No. 1491 (2011-05-05)
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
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
  'ប្រវត្តិវិទ្យា ថ្នាក់ទី ១២',
  'History Grade 12 (MoEYS)',
  12,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'ជំពូកទី ១ – ជំពូកទី ៣ (3 Chapters, 22 Lessons)',
  '1–204',
  'https://sala.moeys.gov.kh/library/00004278',
  l.id,
  'verified',
  now(),
  '11th Printing (បោះពុម្ពលើកទី ១១ ឆ្នាំ ២០២០), ISBN 9-789-995-001-407, MoEYS Prakas 1491 (2011-05-05). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'history'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004278'
  );

DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'history' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'social' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 1, 'ជំពូកទី 1 : ប្រវត្តិសាស្ត្រពិភពលោក', 'Chapter 1: World History (pp. 1–102)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 2, 'ជំពូកទី 2 : ប្រវត្តិសាស្ត្រប្រទេសកម្ពុជា', 'Chapter 2: Cambodian History (pp. 103–172)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 3, 'ជំពូកទី 3 : ប្រវត្តិសាស្ត្រតំបន់ក្នុងសង្គ្រាមត្រជាក់', 'Chapter 3: Regional History in the Cold War (pp. 173–204)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    -- Chapter 1
    (v_u1, 'G12-HIST-C1-L1', 'មេរៀនទី 1 : សហរដ្ឋអាមេរិក (1860-1990)', 'Lesson 1: United States (1860–1990) (p. 2)', 1, 'verified'),
    (v_u1, 'G12-HIST-C1-L2', 'មេរៀនទី 2 : ចក្រភពអង់គ្លេស', 'Lesson 2: United Kingdom (p. 12)', 2, 'verified'),
    (v_u1, 'G12-HIST-C1-L3', 'មេរៀនទី 3 : សាធារណរដ្ឋបារាំង', 'Lesson 3: French Republic (p. 22)', 3, 'verified'),
    (v_u1, 'G12-HIST-C1-L4', 'មេរៀនទី 4 : សហព័ន្ធអាល្លឺម៉ង់ (1945-1991)', 'Lesson 4: Federal Republic of Germany (1945–1991) (p. 32)', 4, 'verified'),
    (v_u1, 'G12-HIST-C1-L5', 'មេរៀនទី 5 : ប្រទេសអ៊ីតាលី', 'Lesson 5: Italy (p. 38)', 5, 'verified'),
    (v_u1, 'G12-HIST-C1-L6', 'មេរៀនទី 6 : សហភាពសូវៀត (1945-1991)', 'Lesson 6: Soviet Union (1945–1991) (p. 44)', 6, 'verified'),
    (v_u1, 'G12-HIST-C1-L7', 'មេរៀនទី 7 : សាធារណរដ្ឋប្រជាធិបតេយ្យអាល្លឺម៉ង់', 'Lesson 7: German Democratic Republic (p. 54)', 7, 'verified'),
    (v_u1, 'G12-HIST-C1-L8', 'មេរៀនទី 8 : ប្រទេសឆេកូស្លូវ៉ាគី', 'Lesson 8: Czechoslovakia (p. 62)', 8, 'verified'),
    (v_u1, 'G12-HIST-C1-L9', 'មេរៀនទី 9 : ប្រទេសប៉ូឡូញ', 'Lesson 9: Poland (p. 68)', 9, 'verified'),
    (v_u1, 'G12-HIST-C1-L10', 'មេរៀនទី 10 : សហព័ន្ធយូហ្គោស្លាវី', 'Lesson 10: Yugoslavia (p. 74)', 10, 'verified'),
    (v_u1, 'G12-HIST-C1-L11', 'មេរៀនទី 11 : បញ្ហាទូទៅក្នុងពិភពលោក', 'Lesson 11: Global Issues (p. 84)', 11, 'verified'),
    (v_u1, 'G12-HIST-C1-L12', 'មេរៀនទី 12 : ដំណើរវិវត្តន៍សកលភាវូបនីយកម្ម', 'Lesson 12: Evolution of Globalization (p. 94)', 12, 'verified'),
    -- Chapter 2
    (v_u2, 'G12-HIST-C2-L1', 'មេរៀនទី 1 : ប្រទេសកម្ពុជាក្រោមអាណានិគមបារាំង (1863-1953)', 'Lesson 1: Cambodia under French Colonialism (1863–1953) (p. 104)', 1, 'verified'),
    (v_u2, 'G12-HIST-C2-L2', 'មេរៀនទី 2 : របបសង្គមរាស្ត្រនិយម (1955-1970)', 'Lesson 2: Sangkum Reastr Niyum (1955–1970) (p. 120)', 2, 'verified'),
    (v_u2, 'G12-HIST-C2-L3', 'មេរៀនទី 3 : សាធារណរដ្ឋខ្មែរ(1970-1975)', 'Lesson 3: Khmer Republic (1970–1975) (p. 132)', 3, 'verified'),
    (v_u2, 'G12-HIST-C2-L4', 'មេរៀនទី 4 : កម្ពុជាប្រជាធិបតេយ្យ (1975-1979)', 'Lesson 4: Democratic Kampuchea (1975–1979) (p. 142)', 4, 'verified'),
    (v_u2, 'G12-HIST-C2-L5', 'មេរៀនទី 5 : សាធារណរដ្ឋប្រជាមានិតកម្ពុជានិងរដ្ឋកម្ពុជា (1979-1993)', 'Lesson 5: PRK & State of Cambodia (1979–1993) (p. 158)', 5, 'verified'),
    -- Chapter 3
    (v_u3, 'G12-HIST-C3-L1', 'មេរៀនទី 1 : បម្រែបម្រួលសង្គមអាស៊ីអាគ្នេយ៍ក្រោយសង្គ្រាមលោកលើកទី 2', 'Lesson 1: Southeast Asia Social Changes Post-WWII (p. 174)', 1, 'verified'),
    (v_u3, 'G12-HIST-C3-L2', 'មេរៀនទី 2 : ប្រទេសវៀតណាម', 'Lesson 2: Vietnam (p. 180)', 2, 'verified'),
    (v_u3, 'G12-HIST-C3-L3', 'មេរៀនទី 3 : ប្រទេសថៃ', 'Lesson 3: Thailand (p. 186)', 3, 'verified'),
    (v_u3, 'G12-HIST-C3-L4', 'មេរៀនទី 4 : បណ្តាប្រទេសនៅតំបន់មជ្ឈិមបូព៌ា', 'Lesson 4: Middle East Countries (p. 192)', 4, 'verified'),
    (v_u3, 'G12-HIST-C3-L5', 'មេរៀនទី 5 : ប្រទេសអ៊ីស្រាអែល', 'Lesson 5: Israel (p. 198)', 5, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
