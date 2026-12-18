-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 10 Physics Textbook (2012)
-- Source: https://sala.moeys.gov.kh/library/00002290
-- ISBN: 9-789-995-000-752 | Prakas No. 757 (2007-06-14)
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
  'រូបវិទ្យា ថ្នាក់ទី ១០',
  'Physics Grade 10 (MoEYS)',
  10,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2012,
  'សេចក្ដីផ្ដើម និង ជំពូក ១ – ជំពូក ៥ (5 Chapters, 14 Lessons + Intro)',
  '1–188',
  'https://sala.moeys.gov.kh/library/00002290',
  l.id,
  'verified',
  now(),
  '2012 Printing, ISBN 9-789-995-000-752, MoEYS Prakas 757 (2007-06-14), JICA supported. Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'physics'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00002290'
  );

DO $$
DECLARE
  v_subject_id UUID;
  v_strand_id UUID;
  v_u1 UUID; v_u2 UUID; v_u3 UUID; v_u4 UUID; v_u5 UUID;
BEGIN
  SELECT id INTO v_subject_id FROM public.subjects WHERE slug = 'physics' LIMIT 1;
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'science' LIMIT 1;

  IF v_subject_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 1, 'ជំពូក 1 : មេកានិច', 'Chapter 1: Mechanics (pp. 17–74)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 2, 'ជំពូក 2 : ទែម៉ូឌីណាមិច', 'Chapter 2: Thermodynamics (pp. 75–100)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 3, 'ជំពូក 3 : អគ្គិសនីនិងម៉ាញេទិច', 'Chapter 3: Electricity and Magnetism (pp. 101–136)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 4, 'ជំពូក 4 : អុបទិច', 'Chapter 4: Optics (pp. 137–168)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (10, v_subject_id, v_strand_id, 5, 'ជំពូក 5 : ថាមពល និងជីវិត', 'Chapter 5: Energy and Life (pp. 169–192)', 5, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u5;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    (v_u1, 'G10-PHYS-C0-L0', 'វិធីវិទ្យាសាស្ត្រ រង្វាស់ និងសុវត្ថិភាពពិសោធន៍', 'Scientific Method, Measurement & Lab Safety (pp. 1–16)', 0, 'verified'),
    (v_u1, 'G10-PHYS-C1-L1', '1. ចលនាត្រង់', '1. Rectilinear Motion (p. 18)', 1, 'verified'),
    (v_u1, 'G10-PHYS-C1-L2', '2. ច្បាប់ចលនារបស់ញូតុន', '2. Newton''s Laws of Motion (p. 34)', 2, 'verified'),
    (v_u1, 'G10-PHYS-C1-L3', '3. កម្មន្ត ថាមពល និងអានុភាព', '3. Work, Energy, and Power (p. 48)', 3, 'verified'),
    (v_u1, 'G10-PHYS-C1-L4', '4. សម្ពាធនៃសន្ទនីយស្តាទិច', '4. Hydrostatic Fluid Pressure (p. 60)', 4, 'verified'),
    (v_u2, 'G10-PHYS-C2-L1', '1. សីតុណ្ហភាព', '1. Temperature (p. 76)', 1, 'verified'),
    (v_u2, 'G10-PHYS-C2-L2', '2. ទ្រឹស្តីស៊ីនេទិចនៃរូបធាតុ', '2. Kinetic Theory of Matter (p. 82)', 2, 'verified'),
    (v_u2, 'G10-PHYS-C2-L3', '3. កម្ដៅ', '3. Heat (p. 86)', 3, 'verified'),
    (v_u3, 'G10-PHYS-C3-L1', '1. អេឡិចត្រូស្តាទិច', '1. Electrostatics (p. 102)', 1, 'verified'),
    (v_u3, 'G10-PHYS-C3-L2', '2. ចរន្តជាប់និងម៉ាញេទិច', '2. Direct Current and Magnetism (p. 112)', 2, 'verified'),
    (v_u3, 'G10-PHYS-C3-L3', '3. ចរន្តឆ្លាស់', '3. Alternating Current (p. 128)', 3, 'verified'),
    (v_u4, 'G10-PHYS-C4-L1', '1. ធម្មជាតិនិងដំណាលនៃពន្លឺ', '1. Nature and Propagation of Light (p. 138)', 1, 'verified'),
    (v_u4, 'G10-PHYS-C4-L2', '2. ឡង់ទី', '2. Lenses (p. 150)', 2, 'verified'),
    (v_u5, 'G10-PHYS-C5-L1', '1. ការបំប្លែងថាមពលដែលមានប្រភពខុសៗគ្នាឱ្យទៅជាថាមពលអគ្គិសនី', '1. Converting Energy Sources to Electricity (p. 170)', 1, 'verified'),
    (v_u5, 'G10-PHYS-C5-L2', '2. ការបំប្លែងថាមពលអគ្គិសនីឱ្យទៅជាថាមពលផ្សេងៗ', '2. Converting Electricity to Other Energy Forms (p. 176)', 2, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
