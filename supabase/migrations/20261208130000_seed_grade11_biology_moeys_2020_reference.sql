-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 11 Biology Textbook (2020, 12th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004290
-- ISBN: 9-789-995-000-707 | Prakas No. 2292 (2008-12-08)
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
  'ជីវវិទ្យា ថ្នាក់ទី ១១',
  'Biology Grade 11 (MoEYS)',
  11,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'ជំពូក ១ – ជំពូក ៨ (8 Chapters, 18 Lessons)',
  '1–252',
  'https://sala.moeys.gov.kh/library/00004290',
  l.id,
  'verified',
  now(),
  '12th Printing (បោះពុម្ពលើកទី ១២ ឆ្នាំ ២០២០), ISBN 9-789-995-000-707, MoEYS Prakas 2292 (2008-12-08). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'biology'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004290'
  );

DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID; v_u4 UUID;
  v_u5 UUID; v_u6 UUID; v_u7 UUID; v_u8 UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'biology' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'science' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 1, 'ជំពូក 1 : កោសិកា', 'Chapter 1: Cells (pp. 1–36)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 2, 'ជំពូក 2 : ការបន្តពូជនិងការលូតលាស់', 'Chapter 2: Reproduction & Growth (pp. 37–72)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 3, 'ជំពូក 3 : តំណពូជ', 'Chapter 3: Inheritance & Chromosomes (pp. 73–114)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 4, 'ជំពូក 4 : អាហារនិងការរំលាយអាហាររបស់មនុស្ស', 'Chapter 4: Food & Human Digestion (pp. 115–136)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 5, 'ជំពូក 5 : បណ្ដូរឧស្ម័ននិងការបញ្ចេញចោលរបស់សត្វ', 'Chapter 5: Gas Exchange & Excretion in Animals (pp. 137–162)', 5, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u5;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 6, 'ជំពូក 6 : ប្រតិកម្មរវាងសត្វនិងមជ្ឈដ្ឋាន', 'Chapter 6: Animal Response to Environment (pp. 163–194)', 6, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u6;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 7, 'ជំពូក 7 : រូបផ្ដុំរុក្ខជាតិមានសរសៃនាំ', 'Chapter 7: Structure of Vascular Plants (pp. 195–224)', 7, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u7;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 8, 'ជំពូក 8 : ជីវវិទ្យានិងសុខភាព', 'Chapter 8: Biology & Health (pp. 225–247)', 8, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u8;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    -- Chapter 1
    (v_u1, 'G11-BIO-C1-L1', '1. សមាសធាតុគីមីក្នុងកោសិកា', '1. Chemical Components of Cells (p. 2)', 1, 'verified'),
    (v_u1, 'G11-BIO-C1-L2', '2. រូបផ្ដុំនិងនាទីកោសិកា', '2. Cell Structure and Function (p. 10)', 2, 'verified'),
    (v_u1, 'G11-BIO-C1-L3', '3. ដំណុះដំណាលកោសិកានិងរូបផ្ដុំសារពាង្គកាយរស់', '3. Cell Division & Organism Organization (p. 24)', 3, 'verified'),
    -- Chapter 2
    (v_u2, 'G11-BIO-C2-L1', '1. កំណកោសិកាបន្តពូជ', '1. Gametogenesis (p. 38)', 1, 'verified'),
    (v_u2, 'G11-BIO-C2-L2', '2. ការលូតលាស់របស់អំប្រ៊ីយ៉ុង', '2. Embryonic Development (p. 54)', 2, 'verified'),
    -- Chapter 3
    (v_u3, 'G11-BIO-C3-L1', '1. ច្បាប់តំណពូជ', '1. Laws of Inheritance (p. 74)', 1, 'verified'),
    (v_u3, 'G11-BIO-C3-L2', '2. ក្រូម៉ូសូម', '2. Chromosomes (p. 92)', 2, 'verified'),
    -- Chapter 4
    (v_u4, 'G11-BIO-C4-L1', '1. អាហារ', '1. Nutrients & Food (p. 116)', 1, 'verified'),
    (v_u4, 'G11-BIO-C4-L2', '2. ការរំលាយអាហារ', '2. Digestion (p. 124)', 2, 'verified'),
    -- Chapter 5
    (v_u5, 'G11-BIO-C5-L1', '1. បណ្ដូរឧស្ម័នរបស់សត្វ', '1. Gas Exchange in Animals (p. 138)', 1, 'verified'),
    (v_u5, 'G11-BIO-C5-L2', '2. ការបញ្ចេញចោល', '2. Excretion (p. 150)', 2, 'verified'),
    -- Chapter 6
    (v_u6, 'G11-BIO-C6-L1', '1. របត់ឈាមនិងភាពស៊ាំ', '1. Circulation & Immunity (p. 164)', 1, 'verified'),
    (v_u6, 'G11-BIO-C6-L2', '2. ថេរលំនឹង', '2. Homeostasis (p. 186)', 2, 'verified'),
    -- Chapter 7
    (v_u7, 'G11-BIO-C7-L1', '1. ជាលិការុក្ខជាតិ', '1. Plant Tissues (p. 196)', 1, 'verified'),
    (v_u7, 'G11-BIO-C7-L2', '2. ឫស', '2. Roots (p. 204)', 2, 'verified'),
    (v_u7, 'G11-BIO-C7-L3', '3. ដើមនិងស្លឹក', '3. Stems & Leaves (p. 212)', 3, 'verified'),
    -- Chapter 8
    (v_u8, 'G11-BIO-C8-L1', '1. ការប្រយុទ្ធប្រឆាំងនឹងជំងឺ', '1. Fighting Disease (p. 226)', 1, 'verified'),
    (v_u8, 'G11-BIO-C8-L2', '2. អាហារនិងសុខភាព', '2. Nutrition & Health (p. 238)', 2, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
