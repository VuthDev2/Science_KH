-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 12 Physics Textbook (2020, 12th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004286
-- ISBN: 9-789-995-001-155 | Prakas No. 3198 (2009-12-29)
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
  'រូបវិទ្យា ថ្នាក់ទី ១២',
  'Physics Grade 12 (MoEYS Science Track)',
  12,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'ជំពូក ១ – ជំពូក ៤ (4 Chapters, 14 Lessons)',
  '1–250',
  'https://sala.moeys.gov.kh/library/00004286',
  l.id,
  'verified',
  now(),
  '12th Edition (បោះពុម្ពលើកទី ១២ ឆ្នាំ ២០២០), ISBN 9-789-995-001-155, MoEYS Prakas 3198 (2009-12-29). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'physics'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004286'
  );

DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID; v_u4 UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'physics' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'science' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 1, 'ជំពូក 1 : ទែម៉ូឌីណាមិច', 'Chapter 1: Thermodynamics (pp. 1–42)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 2, 'ជំពូក 2 : រលក', 'Chapter 2: Waves (pp. 43–94)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 3, 'ជំពូក 3 : អគ្គិសនីនិងម៉ាញេទិច', 'Chapter 3: Electricity and Magnetism (pp. 95–198)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 4, 'ជំពូក 4 : រូបវិទ្យាទំនើប', 'Chapter 4: Modern Physics (pp. 199–250)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_u1, 'G12-PHYS-C1-L1', '1. ទ្រឹស្ដីស៊ីនេទិចនៃឧស្ម័ន', '1. Kinetic Theory of Gases (p. 2)', 1, 'verified'),
    (v_u1, 'G12-PHYS-C1-L2', '2. ច្បាប់ទី១ ទែម៉ូឌីណាមិច', '2. First Law of Thermodynamics (p. 12)', 2, 'verified'),
    (v_u1, 'G12-PHYS-C1-L3', '3. ម៉ាស៊ីន', '3. Heat Engines (p. 26)', 3, 'verified'),
    (v_u2, 'G12-PHYS-C2-L1', '1. គោលការណ៍តម្រួតនៃរលកនិងរលកជញ្ជ្រំ', '1. Principle of Superposition & Standing Waves (p. 44)', 1, 'verified'),
    (v_u2, 'G12-PHYS-C2-L2', '2. អាំងទែផេរ៉ង់និងឌីប្រាក់ស្យុង', '2. Interference and Diffraction (p. 68)', 2, 'verified'),
    (v_u3, 'G12-PHYS-C3-L1', '1. ដែននិងកម្លាំងម៉ាញេទិច', '1. Magnetic Fields and Forces (p. 96)', 1, 'verified'),
    (v_u3, 'G12-PHYS-C3-L2', '2. អាំងឌុចស្យុងអេឡិចត្រូម៉ាញេទិច', '2. Electromagnetic Induction (p. 118)', 2, 'verified'),
    (v_u3, 'G12-PHYS-C3-L3', '3. អូតូអាំងឌុចស្យុង', '3. Self-Induction (p. 134)', 3, 'verified'),
    (v_u3, 'G12-PHYS-C3-L4', '4. សៀគ្វីចរន្តឆ្លាស់', '4. Alternating Current Circuits (p. 158)', 4, 'verified'),
    (v_u3, 'G12-PHYS-C3-L5', '5. រលកអេឡិចត្រូម៉ាញេទិច', '5. Electromagnetic Waves (p. 186)', 5, 'verified'),
    (v_u4, 'G12-PHYS-C4-L1', '1. រូបវិទ្យានៃអង្គធាតុរឹង', '1. Solid-State Physics (p. 200)', 1, 'verified'),
    (v_u4, 'G12-PHYS-C4-L2', '2. ទម្រង់អាតូម', '2. Atomic Structure (p. 214)', 2, 'verified'),
    (v_u4, 'G12-PHYS-C4-L3', '3. រូបវិទ្យានុយក្លេអ៊ែ', '3. Nuclear Physics (p. 224)', 3, 'verified'),
    (v_u4, 'G12-PHYS-C4-L4', '4. ភាគល្អិតនៃផង់', '4. Elementary Particles (p. 234)', 4, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
