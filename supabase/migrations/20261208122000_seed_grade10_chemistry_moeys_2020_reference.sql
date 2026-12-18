-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 10 Chemistry Textbook (2020, 12th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004292
-- ISBN: 9-789-995-000-738 | Prakas No. 759 (2007-06-14)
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
  'គីមីវិទ្យា ថ្នាក់ទី ១០',
  'Chemistry Grade 10 (MoEYS)',
  10,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'សេចក្ដីផ្ដើម និង ជំពូក ១ – ជំពូក ៤ (4 Chapters, 11 Lessons)',
  '1–127',
  'https://sala.moeys.gov.kh/library/00004292',
  l.id,
  'verified',
  now(),
  '12th Printing (បោះពុម្ពលើកទី ១២ ឆ្នាំ ២០២០), ISBN 9-789-995-000-738, MoEYS Prakas 759 (2007-06-14), JICA supported. Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'chemistry'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004292'
  );

DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID; v_u4 UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'chemistry' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'science' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 1, 'ជំពូក 1 : អាតូម', 'Chapter 1: Atoms (pp. 5–26)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 2, 'ជំពូក 2 : តារាងខួបនៃធាតុគីមី', 'Chapter 2: Periodic Table of Elements (pp. 27–50)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 3, 'ជំពូក 3 : សម្ព័ន្ធគីមីនិងទម្រង់អង្គធាតុរឹង', 'Chapter 3: Chemical Bonding & Solid Structure (pp. 51–76)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 4, 'ជំពូក 4 : គីមីសរីរាង្គ', 'Chapter 4: Organic Chemistry (pp. 77–127)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_u1, 'G10-CHEM-C0-L0', 'សេចក្ដីផ្ដើម', 'Introduction (pp. 1–4)', 0, 'verified'),
    (v_u1, 'G10-CHEM-C1-L1', '1. ទ្រឹស្ដីអាតូម', '1. Atomic Theory (p. 6)', 1, 'verified'),
    (v_u1, 'G10-CHEM-C1-L2', '2. ទម្រង់អាតូម', '2. Atomic Structure (p. 12)', 2, 'verified'),
    (v_u2, 'G10-CHEM-C2-L1', '1. លក្ខណៈនៃតារាងខួប', '1. Properties of the Periodic Table (p. 28)', 1, 'verified'),
    (v_u2, 'G10-CHEM-C2-L2', '2. សិក្សាធាតុតាមក្រុម', '2. Group Studies (p. 36)', 2, 'verified'),
    (v_u3, 'G10-CHEM-C3-L1', '1. សម្ព័ន្ធគីមី', '1. Chemical Bonding (p. 52)', 1, 'verified'),
    (v_u3, 'G10-CHEM-C3-L2', '2. ទម្រង់អង្គធាតុរឹង', '2. Structure of Solids (p. 64)', 2, 'verified'),
    (v_u4, 'G10-CHEM-C4-L1', '1. ប្រេងកាតនិងឥន្ធនៈ', '1. Petroleum and Fuels (p. 78)', 1, 'verified'),
    (v_u4, 'G10-CHEM-C4-L2', '2. អ៊ីដ្រូកាបួឆ្អែត : អាល់កាន', '2. Saturated Hydrocarbons: Alkanes (p. 86)', 2, 'verified'),
    (v_u4, 'G10-CHEM-C4-L3', '3. អ៊ីដ្រូកាបួមិនទាន់ឆ្អែត', '3. Unsaturated Hydrocarbons (p. 94)', 3, 'verified'),
    (v_u4, 'G10-CHEM-C4-L4', '4. អ៊ីដ្រូកាបួប្រហើរ : បង់សែន', '4. Aromatic Hydrocarbons: Benzene (p. 106)', 4, 'verified'),
    (v_u4, 'G10-CHEM-C4-L5', '5. ជីគីមី', '5. Chemical Fertilizers (p. 116)', 5, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
