-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 11 History Textbook (2020, 11th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004289
-- ISBN: 9-789-995-001-025 | Prakas No. 1981 (2010-06-02)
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
  'ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១',
  'History Grade 11 (MoEYS)',
  11,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'ជំពូកទី ១ – ជំពូកទី ៣ (3 Chapters, 28 Lessons)',
  '1–204',
  'https://sala.moeys.gov.kh/library/00004289',
  l.id,
  'verified',
  now(),
  '11th Printing (បោះពុម្ពលើកទី ១១ ឆ្នាំ ២០២០), ISBN 9-789-995-001-025, MoEYS Prakas 1981 (2010-06-02). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'history'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004289'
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
  VALUES (11, v_subject_id, v_strand_id, 1, 'ជំពូកទី 1 : ប្រវត្តិសាស្ត្រពិភពលោក', 'Chapter 1: World History (pp. 1–122)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 2, 'ជំពូកទី 2 : ប្រវត្តិសាស្ត្រប្រទេសកម្ពុជា', 'Chapter 2: Cambodian History (pp. 123–160)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 3, 'ជំពូកទី 3 : ប្រវត្តិសាស្ត្រតំបន់ និងអាស៊ីប៉ាស៊ីហ្វិក', 'Chapter 3: Regional & Asia-Pacific History (pp. 161–204)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    -- Chapter 1
    (v_u1, 'G11-HIST-C1-L1', 'មេរៀនទី 1 : សហរដ្ឋអាមេរិក (1860-1914)', 'Lesson 1: United States (1860–1914) (p. 2)', 1, 'verified'),
    (v_u1, 'G11-HIST-C1-L2', 'មេរៀនទី 2 : ប្រទេសចិន និងជប៉ុន (1840-1914)', 'Lesson 2: China & Japan (1840–1914) (p. 8)', 2, 'verified'),
    (v_u1, 'G11-HIST-C1-L3', 'មេរៀនទី 3 : ចក្រភពអង់គ្លេស (1865-1914)', 'Lesson 3: British Empire (1865–1914) (p. 16)', 3, 'verified'),
    (v_u1, 'G11-HIST-C1-L4', 'មេរៀនទី 4 : ចក្រភពអាល្លឺម៉ង់ (1871-1914)', 'Lesson 4: German Empire (1871–1914) (p. 22)', 4, 'verified'),
    (v_u1, 'G11-HIST-C1-L5', 'មេរៀនទី 5 : សាធារណរដ្ឋបារាំង (1871-1914)', 'Lesson 5: French Republic (1871–1914) (p. 28)', 5, 'verified'),
    (v_u1, 'G11-HIST-C1-L6', 'មេរៀនទី 6 : ចក្រភពរុស្ស៊ី (1855-1917)', 'Lesson 6: Russian Empire (1855–1917) (p. 36)', 6, 'verified'),
    (v_u1, 'G11-HIST-C1-L7', 'មេរៀនទី 7 : ស្ថានភាពទ្វីបអឺរ៉ុបមុនសង្គ្រាមលោកលើកទី 1', 'Lesson 7: Europe Before WWI (p. 44)', 7, 'verified'),
    (v_u1, 'G11-HIST-C1-L8', 'មេរៀនទី 8 : សង្គ្រាមលោកលើកទី 1 (1914-1918) និងការបង្កើតអង្គការសង្គមប្រជាជាតិ', 'Lesson 8: WWI (1914–1918) & League of Nations (p. 50)', 8, 'verified'),
    (v_u1, 'G11-HIST-C1-L9', 'មេរៀនទី 9 : ការបាត់បង់តុល្យភាពក្រោយសង្គ្រាមលោកលើកទី 1', 'Lesson 9: Post-WWI Imbalance (p. 58)', 9, 'verified'),
    (v_u1, 'G11-HIST-C1-L10', 'មេរៀនទី 10 : សហភាពសូវៀត (1919-1939)', 'Lesson 10: Soviet Union (1919–1939) (p. 64)', 10, 'verified'),
    (v_u1, 'G11-HIST-C1-L11', 'មេរៀនទី 11 : សហរដ្ឋអាមេរិក (1919-1939)', 'Lesson 11: United States (1919–1939) (p. 70)', 11, 'verified'),
    (v_u1, 'G11-HIST-C1-L12', 'មេរៀនទី 12 : ប្រទេសចិន និងជប៉ុន (1919-1939)', 'Lesson 12: China & Japan (1919–1939) (p. 76)', 12, 'verified'),
    (v_u1, 'G11-HIST-C1-L13', 'មេរៀនទី 13 : ប្រទេសអ៊ីតាលី និងអាល្លឺម៉ង់ (1919-1939)', 'Lesson 13: Italy & Germany (1919–1939) (p. 84)', 13, 'verified'),
    (v_u1, 'G11-HIST-C1-L14', 'មេរៀនទី 14 : ប្រទេសបារាំង និងអង់គ្លេស (1919-1939)', 'Lesson 14: France & UK (1919–1939) (p. 92)', 14, 'verified'),
    (v_u1, 'G11-HIST-C1-L15', 'មេរៀនទី 15 : បញ្ហាសំខាន់មុនសង្គ្រាមលោកលើកទី 2', 'Lesson 15: Key Issues Before WWII (p. 100)', 15, 'verified'),
    (v_u1, 'G11-HIST-C1-L16', 'មេរៀនទី 16 : សង្គ្រាមលោកលើកទី 2 (1939-1945)', 'Lesson 16: WWII (1939–1945) (p. 106)', 16, 'verified'),
    (v_u1, 'G11-HIST-C1-L17', 'មេរៀនទី 17 : អង្គការសហប្រជាជាតិ UN', 'Lesson 17: United Nations (p. 114)', 17, 'verified'),
    -- Chapter 2
    (v_u2, 'G11-HIST-C2-L1', 'មេរៀនទី 1 : សម័យចតុមុខសតវត្សទី 15', 'Lesson 1: Chaktomuk Era (15th Century) (p. 124)', 1, 'verified'),
    (v_u2, 'G11-HIST-C2-L2', 'មេរៀនទី 2 : សម័យលង្វែកសតវត្សទី 16', 'Lesson 2: Longvek Era (16th Century) (p. 132)', 2, 'verified'),
    (v_u2, 'G11-HIST-C2-L3', 'មេរៀនទី 3 : សម័យឧដុង្គ (1620-1863)', 'Lesson 3: Oudong Era (1620–1863) (p. 142)', 3, 'verified'),
    (v_u2, 'G11-HIST-C2-L4', 'មេរៀនទី 4 : អរិយធម៌ខ្មែរក្រោយសម័យអង្គរ', 'Lesson 4: Post-Angkor Khmer Civilization (p. 152)', 4, 'verified'),
    -- Chapter 3
    (v_u3, 'G11-HIST-C3-L1', 'មេរៀនទី 1 : ប្រទេសឥណ្ឌូណេស៊ី', 'Lesson 1: Indonesia (p. 162)', 1, 'verified'),
    (v_u3, 'G11-HIST-C3-L2', 'មេរៀនទី 2 : ប្រទេសម៉ាឡេស៊ី', 'Lesson 2: Malaysia (p. 168)', 2, 'verified'),
    (v_u3, 'G11-HIST-C3-L3', 'មេរៀនទី 3 : ប្រទេសសិង្ហបុរី', 'Lesson 3: Singapore (p. 174)', 3, 'verified'),
    (v_u3, 'G11-HIST-C3-L4', 'មេរៀនទី 4 : ប្រទេសហ្វីលីពីន', 'Lesson 4: Philippines (p. 180)', 4, 'verified'),
    (v_u3, 'G11-HIST-C3-L5', 'មេរៀនទី 5 : ប្រទេសកូរ៉េ', 'Lesson 5: Korea (p. 186)', 5, 'verified'),
    (v_u3, 'G11-HIST-C3-L6', 'មេរៀនទី 6 : ប្រទេសនូវែលសេឡង់', 'Lesson 6: New Zealand (p. 192)', 6, 'verified'),
    (v_u3, 'G11-HIST-C3-L7', 'មេរៀនទី 7 : ប្រទេសអូស្ត្រាលី', 'Lesson 7: Australia (p. 198)', 7, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
