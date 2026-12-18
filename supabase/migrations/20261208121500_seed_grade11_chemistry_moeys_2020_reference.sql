-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 11 Chemistry Textbook (2020, 12th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004280
-- ISBN: 9-789-995-000-745 | Prakas No. 2291 (2008-12-08)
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
  'គីមីវិទ្យា ថ្នាក់ទី ១១',
  'Chemistry Grade 11 (MoEYS Science Track)',
  11,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'ជំពូក ១ – ជំពូក ៧ (7 Chapters, 19 Lessons)',
  '1–248',
  'https://sala.moeys.gov.kh/library/00004280',
  l.id,
  'verified',
  now(),
  '12th Edition (បោះពុម្ពលើកទី ១២ ឆ្នាំ ២០២០), ISBN 9-789-995-000-745, MoEYS Prakas 2291 (2008-12-08). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'chemistry'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004280'
  );

DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID; v_u4 UUID; v_u5 UUID; v_u6 UUID; v_u7 UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'chemistry' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'science' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 1, 'ជំពូក 1 : ការគណនាក្នុងគីមី', 'Chapter 1: Chemical Calculations (pp. 1–30)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 2, 'ជំពូក 2 : លោហៈ', 'Chapter 2: Metals (pp. 31–62)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 3, 'ជំពូក 3 : អុកស៊ីតកម្ម រេដុកម្ម និងអេឡិចត្រូគីមី', 'Chapter 3: Oxidation, Reduction & Electrochemistry (pp. 63–114)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 4, 'ជំពូក 4 : ប្រតិកម្មគីមីនិងថាមពល', 'Chapter 4: Chemical Reactions & Energy (pp. 115–144)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 5, 'ជំពូក 5 : សមាសធាតុអសរីរាង្គ', 'Chapter 5: Inorganic Compounds (pp. 145–170)', 5, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u5;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 6, 'ជំពូក 6 : ស្តេរ៉េអូគីមី', 'Chapter 6: Stereochemistry (pp. 171–192)', 6, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u6;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 7, 'ជំពូក 7 : គីមីសរីរាង្គ', 'Chapter 7: Organic Chemistry (pp. 193–248)', 7, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u7;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_u1, 'G11-CHEM-C1-L1', '1. រូបមន្តនិងសមីការគីមី', '1. Chemical Formulas and Equations (p. 2)', 1, 'verified'),
    (v_u1, 'G11-CHEM-C1-L2', '2. ចំនួនម៉ូល', '2. The Mole (p. 14)', 2, 'verified'),
    (v_u2, 'G11-CHEM-C2-L1', '1. លក្ខណៈលោហៈ', '1. Properties of Metals (p. 32)', 1, 'verified'),
    (v_u2, 'G11-CHEM-C2-L2', '2. យោបកលោហៈ', '2. Extraction of Metals / Metallurgy (p. 46)', 2, 'verified'),
    (v_u3, 'G11-CHEM-C3-L1', '1. ប្រតិកម្មអុកស៊ីតកម្ម-រេដុកម្មក្នុងសូលុយស្យុងទឹក', '1. Redox Reactions in Aqueous Solution (p. 64)', 1, 'verified'),
    (v_u3, 'G11-CHEM-C3-L2', '2. ប៉ូតង់ស្យែលអុកស៊ីដូរេដុកម្ម', '2. Redox Potential (p. 74)', 2, 'verified'),
    (v_u3, 'G11-CHEM-C3-L3', '3. ចំនួនអុកស៊ីតកម្ម', '3. Oxidation Numbers (p. 84)', 3, 'verified'),
    (v_u3, 'G11-CHEM-C3-L4', '4. ថ្មពិលអេឡិចត្រូគីមី', '4. Electrochemical Cells (p. 94)', 4, 'verified'),
    (v_u3, 'G11-CHEM-C3-L5', '5. អគ្គិសនីវិភាគ', '5. Electrolysis (p. 102)', 5, 'verified'),
    (v_u4, 'G11-CHEM-C4-L1', '1. ថាមពលគីមី', '1. Chemical Energy (p. 116)', 1, 'verified'),
    (v_u4, 'G11-CHEM-C4-L2', '2. កម្ដៅប្រតិកម្ម', '2. Heat of Reaction / Enthalpy (p. 126)', 2, 'verified'),
    (v_u5, 'G11-CHEM-C5-L1', '1. អាម៉ូញ៉ាក់', '1. Ammonia (p. 146)', 1, 'verified'),
    (v_u5, 'G11-CHEM-C5-L2', '2. អាស៊ីតស៊ុលផួរិច', '2. Sulfuric Acid (p. 154)', 2, 'verified'),
    (v_u5, 'G11-CHEM-C5-L3', '3. សមាសធាតុកាល់ស្យូម', '3. Calcium Compounds (p. 160)', 3, 'verified'),
    (v_u6, 'G11-CHEM-C6-L1', '1. ធរណីមាត្រនៃម៉ូលេគុល', '1. Molecular Geometry (p. 172)', 1, 'verified'),
    (v_u6, 'G11-CHEM-C6-L2', '2. រូបសណ្ឋាននិងទ្រង់ទ្រាយនៃម៉ូលេគុល', '2. Molecular Shapes and Conformations (p. 182)', 2, 'verified'),
    (v_u7, 'G11-CHEM-C7-L1', '1. អាល់កុលនិងអេទែ', '1. Alcohols and Ethers (p. 194)', 1, 'verified'),
    (v_u7, 'G11-CHEM-C7-L2', '2. អាល់ដេអ៊ីតនិងសេតូន', '2. Aldehydes and Ketones (p. 214)', 2, 'verified'),
    (v_u7, 'G11-CHEM-C7-L3', '3. អាស៊ីតកាបុកស៊ីលិច', '3. Carboxylic Acids (p. 232)', 3, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
