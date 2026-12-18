-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 12 Chemistry Textbook (2009)
-- Source: https://sala.moeys.gov.kh/library/00003017
-- Prakas No. 3200 (2009-12-29) | 6 Chapters, 18 Lessons
-- License: Reference Only (ISBN/copyright box needs visual verification)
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
  notes
)
SELECT
  'គីមីវិទ្យា ថ្នាក់ទី ១២',
  'Chemistry Grade 12 (MoEYS Science Track)',
  12,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2009,
  'ជំពូក ១ – ជំពូក ៦ (6 Chapters, 18 Lessons)',
  '1–252',
  'https://sala.moeys.gov.kh/library/00003017',
  l.id,
  'needs_verification',
  '2009 Authorization Prakas 3200 (2009-12-29). TOC (6 chapters, 18 lessons) verified; ISBN/copyright box at bottom of PDF p. 3 needs verification.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'chemistry'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00003017'
  );

DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID; v_u4 UUID; v_u5 UUID; v_u6 UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'chemistry' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'science' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 1, 'ជំពូក 1 : ស៊ីនេទិចគីមី', 'Chapter 1: Chemical Kinetics (pp. 1–30)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 2, 'ជំពូក 2 : សមាសធាតុក្នុងសូលុយស្យុងទឹកនិងកម្លាំងអន្តរម៉ូលេគុល', 'Chapter 2: Aqueous Solutions & Intermolecular Forces (pp. 31–54)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 3, 'ជំពូក 3 : អាស៊ីតនិងបាស', 'Chapter 3: Acids and Bases (pp. 55–106)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 4, 'ជំពូក 4 : លំនឹងគីមី', 'Chapter 4: Chemical Equilibrium (pp. 107–148)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 5, 'ជំពូក 5 : ឧស្ម័ន', 'Chapter 5: Gases (pp. 149–186)', 5, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u5;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 6, 'ជំពូក 6 : គីមីសរីរាង្គ', 'Chapter 6: Organic Chemistry (pp. 187–252)', 6, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u6;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_u1, 'G12-CHEM-C1-L1', '1. ល្បឿនប្រតិកម្ម', '1. Reaction Rate (p. 2)', 1, 'verified'),
    (v_u1, 'G12-CHEM-C1-L2', '2. កត្តាជះឥទ្ធិពលលើល្បឿនប្រតិកម្ម', '2. Factors Affecting Reaction Rate (p. 8)', 2, 'verified'),
    (v_u2, 'G12-CHEM-C2-L1', '1. សមាសធាតុក្នុងសូលុយស្យុងទឹក', '1. Compounds in Aqueous Solution (p. 32)', 1, 'verified'),
    (v_u2, 'G12-CHEM-C2-L2', '2. កម្លាំងអន្តរម៉ូលេគុល', '2. Intermolecular Forces (p. 42)', 2, 'verified'),
    (v_u3, 'G12-CHEM-C3-L1', '1. ទ្រឹស្តីអាស៊ីតនិងបាស', '1. Acid-Base Theories (p. 56)', 1, 'verified'),
    (v_u3, 'G12-CHEM-C3-L2', '2. ប្រតិកម្មអាស៊ីតនិងបាស', '2. Acid-Base Reactions (p. 70)', 2, 'verified'),
    (v_u3, 'G12-CHEM-C3-L3', '3. សូលុយស្យុងទឹកនិង pH', '3. Aqueous Solutions and pH (p. 80)', 3, 'verified'),
    (v_u3, 'G12-CHEM-C3-L4', '4. អត្រាកម្មអាស៊ីតបាស', '4. Acid-Base Titration (p. 94)', 4, 'verified'),
    (v_u4, 'G12-CHEM-C4-L1', '1. ធម្មជាតិនៃលំនឹងគីមី', '1. Nature of Chemical Equilibrium (p. 108)', 1, 'verified'),
    (v_u4, 'G12-CHEM-C4-L2', '2. ការរំកិលលំនឹង', '2. Equilibrium Shift / Le Chatelier (p. 117)', 2, 'verified'),
    (v_u4, 'G12-CHEM-C4-L3', '3. លំនឹងអាស៊ីត បាសនិងអំបិល', '3. Acid, Base & Salt Equilibrium (p. 132)', 3, 'verified'),
    (v_u5, 'G12-CHEM-C5-L1', '1. លក្ខណៈឧស្ម័ន', '1. Properties of Gases (p. 150)', 1, 'verified'),
    (v_u5, 'G12-CHEM-C5-L2', '2. ច្បាប់ឧស្ម័ន', '2. Gas Laws (p. 160)', 2, 'verified'),
    (v_u5, 'G12-CHEM-C5-L3', '3. សមាសភាពម៉ូលេគុលឧស្ម័ន', '3. Molecular Composition of Gases (p. 174)', 3, 'verified'),
    (v_u6, 'G12-CHEM-C6-L1', '1. អេស្ទែ ខ្លាញ់និងប្រេង', '1. Esters, Fats, and Oils (p. 188)', 1, 'verified'),
    (v_u6, 'G12-CHEM-C6-L2', '2. ស្រឡាយអាលីផាទិចអាសូត', '2. Aliphatic Nitrogen Derivatives (p. 202)', 2, 'verified'),
    (v_u6, 'G12-CHEM-C6-L3', '3. សមាសធាតុប្រហើរ', '3. Aromatic Compounds (p. 220)', 3, 'verified'),
    (v_u6, 'G12-CHEM-C6-L4', '4. កាបូនអ៊ីដ្រាតនិងលីពីត', '4. Carbohydrates and Lipids (p. 234)', 4, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
