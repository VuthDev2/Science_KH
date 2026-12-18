-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 10 Biology Textbook (2020, 12th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004291
-- ISBN: 9-789-995-000-745 | Prakas No. 758 (2007-06-14)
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
  'ជីវវិទ្យា ថ្នាក់ទី ១០',
  'Biology Grade 10 (MoEYS)',
  10,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'សេចក្តីផ្តើម និង ជំពូក ១ – ជំពូក ៥ (5 Chapters, 14 Lessons)',
  '1–118',
  'https://sala.moeys.gov.kh/library/00004291',
  l.id,
  'verified',
  now(),
  '12th Printing (បោះពុម្ពលើកទី ១២ ឆ្នាំ ២០២០), ISBN 9-789-995-000-745, MoEYS Prakas 758 (2007-06-14), JICA supported. Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'biology'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004291'
  );

DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID; v_u4 UUID; v_u5 UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'biology' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'science' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 1, 'ជំពូក 1 : នានាភាពនៃភាវៈរស់', 'Chapter 1: Diversity of Living Things (pp. 7–56)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 2, 'ជំពូក 2 : ឯកសណ្ឋានភាពនៃភាវៈរស់', 'Chapter 2: Unity of Living Things (pp. 57–64)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 3, 'ជំពូក 3 : មេតាបូលីស', 'Chapter 3: Metabolism (pp. 65–82)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 4, 'ជំពូក 4 : ជីវវិទ្យាមនុស្ស', 'Chapter 4: Human Biology (pp. 83–96)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 5, 'ជំពូក 5 : ជីវវិទ្យាក្នុងវិស័យកសិកម្ម', 'Chapter 5: Biology in Agriculture (pp. 97–118)', 5, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u5;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_u1, 'G10-BIO-C0-L0', 'សេចក្តីផ្តើមជីវវិទ្យា', 'Introduction to Biology (pp. 1–6)', 0, 'verified'),
    (v_u1, 'G10-BIO-C1-L1', '1. ចំណែកថ្នាក់និងដើមឈើ មែកធាងពូជអម្បូរ', '1. Classification & Phylogenetic Trees (p. 8)', 1, 'verified'),
    (v_u1, 'G10-BIO-C1-L2', '2. វីរុសនិងបាក់តេរី', '2. Viruses & Bacteria (p. 14)', 2, 'verified'),
    (v_u1, 'G10-BIO-C1-L3', '3. ប្រូទីស', '3. Protists (p. 20)', 3, 'verified'),
    (v_u1, 'G10-BIO-C1-L4', '4. ផ្សិត', '4. Fungi (p. 26)', 4, 'verified'),
    (v_u1, 'G10-BIO-C1-L5', '5. រុក្ខជាតិ', '5. Plants (p. 34)', 5, 'verified'),
    (v_u1, 'G10-BIO-C1-L6', '6. សត្វ', '6. Animals (p. 42)', 6, 'verified'),
    (v_u2, 'G10-BIO-C2-L1', '1. កោសិកា', '1. Cells (p. 58)', 1, 'verified'),
    (v_u2, 'G10-BIO-C2-L2', '2. ប្រូការីយ៉ូតនិងអឺការីយ៉ូត', '2. Prokaryotes & Eukaryotes (p. 62)', 2, 'verified'),
    (v_u3, 'G10-BIO-C3-L1', '1. រស្មីសំយោគ', '1. Photosynthesis (p. 66)', 1, 'verified'),
    (v_u3, 'G10-BIO-C3-L2', '2. ដង្ហើមកោសិកា', '2. Cellular Respiration (p. 74)', 2, 'verified'),
    (v_u4, 'G10-BIO-C4-L1', '1. ប្រព័ន្ធគ្រោងឆ្អឹង', '1. Skeletal System (p. 84)', 1, 'verified'),
    (v_u4, 'G10-BIO-C4-L2', '2. ប្រព័ន្ធសាច់ដុំ', '2. Muscular System (p. 90)', 2, 'verified'),
    (v_u5, 'G10-BIO-C5-L1', '1. ដី', '1. Soil (p. 98)', 1, 'verified'),
    (v_u5, 'G10-BIO-C5-L2', '2. ការបង្កាត់', '2. Selective Breeding & Crossbreeding (p. 106)', 2, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
