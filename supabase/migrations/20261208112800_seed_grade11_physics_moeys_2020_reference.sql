-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 11 Physics Textbook (2020, 12th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004277
-- ISBN: 9-789-995-000-752 | Prakas No. 261 (2008-12-18)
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
  'រូបវិទ្យា ថ្នាក់ទី ១១',
  'Physics Grade 11 (MoEYS Science Track)',
  11,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'ជំពូក ១ – ជំពូក ៤ (4 Chapters, 17 Lessons)',
  '1–248',
  'https://sala.moeys.gov.kh/library/00004277',
  l.id,
  'verified',
  now(),
  '12th Edition (បោះពុម្ពលើកទី ១២ ឆ្នាំ ២០២០), ISBN 9-789-995-000-752, MoEYS Prakas 261 (2008-12-18). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'physics'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004277'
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
  VALUES (11, v_subject_id, v_strand_id, 1, 'ជំពូក 1 : មេកានិច', 'Chapter 1: Mechanics (pp. 1–120)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 2, 'ជំពូក 2 : ទែម៉ូឌីណាមិច', 'Chapter 2: Thermodynamics (pp. 121–152)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 3, 'ជំពូក 3 : រលក', 'Chapter 3: Waves (pp. 153–188)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (11, v_subject_id, v_strand_id, 4, 'ជំពូក 4 : អគ្គិសនី', 'Chapter 4: Electricity (pp. 189–248)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_u1, 'G11-PHYS-C1-L1', '1. ចលនាក្នុងប្លង់', '1. Motion in a Plane (p. 2)', 1, 'verified'),
    (v_u1, 'G11-PHYS-C1-L2', '2. អនុវត្តច្បាប់ញូតុន', '2. Applying Newton''s Laws (p. 14)', 2, 'verified'),
    (v_u1, 'G11-PHYS-C1-L3', '3. ទំនាញ', '3. Gravitation (p. 30)', 3, 'verified'),
    (v_u1, 'G11-PHYS-C1-L4', '4. បរិមាណចលនានិងអាំពុលស្យុង', '4. Momentum and Impulse (p. 46)', 4, 'verified'),
    (v_u1, 'G11-PHYS-C1-L5', '5. ច្បាប់រក្សាថាមពល', '5. Conservation of Energy (p. 62)', 5, 'verified'),
    (v_u1, 'G11-PHYS-C1-L6', '6. លំនឹងនិងភាពយឺត', '6. Equilibrium and Elasticity (p. 74)', 6, 'verified'),
    (v_u1, 'G11-PHYS-C1-L7', '7. ឌីណាមិចនៃចលនារង្វិល', '7. Rotational Dynamics (p. 92)', 7, 'verified'),
    (v_u1, 'G11-PHYS-C1-L8', '8. សន្ទនីយឌីណាមិច', '8. Fluid Dynamics (p. 106)', 8, 'verified'),
    (v_u2, 'G11-PHYS-C2-L1', '1. សីតុណ្ហភាពនិងកម្ដៅ', '1. Temperature and Heat (p. 122)', 1, 'verified'),
    (v_u2, 'G11-PHYS-C2-L2', '2. លក្ខណៈកម្ដៅនៃរូបធាតុ', '2. Thermal Properties of Matter (p. 138)', 2, 'verified'),
    (v_u3, 'G11-PHYS-C3-L1', '1. ចលនាខួប', '1. Periodic Motion (p. 154)', 1, 'verified'),
    (v_u3, 'G11-PHYS-C3-L2', '2. រលក', '2. Waves (p. 164)', 2, 'verified'),
    (v_u3, 'G11-PHYS-C3-L3', '3. សូរ', '3. Sound (p. 174)', 3, 'verified'),
    (v_u4, 'G11-PHYS-C4-L1', '1. បន្ទុកអគ្គិសនីនិងដែនអគ្គិសនី', '1. Electric Charge and Electric Field (p. 190)', 1, 'verified'),
    (v_u4, 'G11-PHYS-C4-L2', '2. ប៉ូតង់ស្យែលនិងថាមពលប៉ូតង់ស្យែលអគ្គិសនី', '2. Electric Potential and Potential Energy (p. 208)', 2, 'verified'),
    (v_u4, 'G11-PHYS-C4-L3', '3. កុងដង់សាទ័រ', '3. Capacitors (p. 218)', 3, 'verified'),
    (v_u4, 'G11-PHYS-C4-L4', '4. ចរន្តអគ្គិសនី រេស៊ីស្តង់ និងកម្លាំងអគ្គិសនីចលករ', '4. Electric Current, Resistance, and EMF (p. 232)', 4, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
