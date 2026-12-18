-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 8 Science Textbook (2020, 11th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00003686
-- ISBN: 9-789-995-001-230 | Prakas No. 2227 (2010-06-25)
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- Covers 4 sub-disciplines: Physics (6 ch), Chemistry (3 ch), Biology (6 ch), Earth (4 ch)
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
  'វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨',
  'Science Grade 8 (MoEYS)',
  8,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'រូបវិទ្យា (៦ ជំពូក) • គីមីវិទ្យា (៣ ជំពូក) • ជីវវិទ្យា (៦ ជំពូក) • ផែនដីវិទ្យា (៤ ជំពូក)',
  '1–300+',
  'https://sala.moeys.gov.kh/library/00003686',
  l.id,
  'verified',
  now(),
  '11th Printing (បោះពុម្ពលើកទី ១១ ឆ្នាំ ២០២០), ISBN 9-789-995-001-230, MoEYS Prakas 2227 (2010-06-25). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug IN ('physics', 'chemistry', 'biology', 'earth')
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00003686'
      AND tr.subject_id = s.id
  );

DO $$
DECLARE
  v_strand_id UUID;
  v_phys_id UUID; v_chem_id UUID; v_bio_id UUID; v_earth_id UUID;
  v_p1 UUID; v_p2 UUID; v_p3 UUID; v_p4 UUID; v_p5 UUID; v_p6 UUID;
  v_c1 UUID; v_c2 UUID; v_c3 UUID;
  v_b1 UUID; v_b2 UUID; v_b3 UUID; v_b4 UUID; v_b5 UUID; v_b6 UUID;
  v_e1 UUID; v_e2 UUID; v_e3 UUID; v_e4 UUID;
BEGIN
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'general' LIMIT 1;
  SELECT id INTO v_phys_id FROM public.subjects WHERE slug = 'physics' LIMIT 1;
  SELECT id INTO v_chem_id FROM public.subjects WHERE slug = 'chemistry' LIMIT 1;
  SELECT id INTO v_bio_id FROM public.subjects WHERE slug = 'biology' LIMIT 1;
  SELECT id INTO v_earth_id FROM public.subjects WHERE slug = 'earth' LIMIT 1;

  -- 1. PHYSICS (6 Chapters, 15 Lessons)
  IF v_phys_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_phys_id, v_strand_id, 1, 'ជំពូក 1 : ចលនាត្រង់', 'Chapter 1: Rectilinear Motion (pp. 1–25)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_phys_id, v_strand_id, 2, 'ជំពូក 2 : កម្លាំងនិងចលនា', 'Chapter 2: Force & Motion (pp. 26–49)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_phys_id, v_strand_id, 3, 'ជំពូក 3 : កម្មន្ត ថាមពល និងអានុភាព', 'Chapter 3: Work, Energy & Power (pp. 50–63)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_phys_id, v_strand_id, 4, 'ជំពូក 4 : ថាមពលនិងអានុភាពអគ្គិសនី', 'Chapter 4: Electrical Energy & Power (pp. 64–75)', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p4;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_phys_id, v_strand_id, 5, 'ជំពូក 5 : ម៉ាញេទិច', 'Chapter 5: Magnetism (pp. 76–87)', 5, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p5;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_phys_id, v_strand_id, 6, 'ជំពូក 6 : សូរ', 'Chapter 6: Sound (pp. 88–102)', 6, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p6;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_p1, 'G8-PHYS-C1-L1', '1. ល្បឿននិងវ៉ិចទ័រល្បឿន', '1. Speed & Velocity Vectors (p. 2)', 1, 'verified'),
      (v_p1, 'G8-PHYS-C1-L2', '2. ល្បឿនខណៈនិងសំទុះ', '2. Instantaneous Velocity & Acceleration (p. 10)', 2, 'verified'),
      (v_p1, 'G8-PHYS-C1-L3', '3. ទន្លាក់សេរី', '3. Free Fall (p. 18)', 3, 'verified'),
      (v_p2, 'G8-PHYS-C2-L1', '1. កម្លាំង', '1. Forces (p. 26)', 1, 'verified'),
      (v_p2, 'G8-PHYS-C2-L2', '2. កម្លាំងកកិត', '2. Friction (p. 32)', 2, 'verified'),
      (v_p2, 'G8-PHYS-C2-L3', '3. ច្បាប់ញូតុន', '3. Newton''s Laws (p. 38)', 3, 'verified'),
      (v_p3, 'G8-PHYS-C3-L1', '1. កម្មន្ត ថាមពល', '1. Work & Energy (p. 50)', 1, 'verified'),
      (v_p3, 'G8-PHYS-C3-L2', '2. អានុភាព', '2. Power (p. 56)', 2, 'verified'),
      (v_p4, 'G8-PHYS-C4-L1', '1. ថាមពលនិងអានុភាពអគ្គិសនី', '1. Electrical Energy & Power (p. 64)', 1, 'verified'),
      (v_p4, 'G8-PHYS-C4-L2', '2. បណ្តាញអគ្គិសនីក្នុងគេហដ្ឋាន', '2. Home Electrical Circuits (p. 70)', 2, 'verified'),
      (v_p5, 'G8-PHYS-C5-L1', '1. មេដែក', '1. Magnets (p. 76)', 1, 'verified'),
      (v_p5, 'G8-PHYS-C5-L2', '2. ដែនម៉ាញេទិច', '2. Magnetic Fields (p. 82)', 2, 'verified'),
      (v_p6, 'G8-PHYS-C6-L1', '1. ការបង្កើតសូរ', '1. Sound Production (p. 88)', 1, 'verified'),
      (v_p6, 'G8-PHYS-C6-L2', '2. ទំនួលសូរ', '2. Sound Reception (p. 92)', 2, 'verified'),
      (v_p6, 'G8-PHYS-C6-L3', '3. ចំណាំងផ្លាតនៃសូរនិងសូរខ្ទរ', '3. Sound Reflection & Echo (p. 96)', 3, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;

  -- 2. CHEMISTRY (3 Chapters, 8 Lessons)
  IF v_chem_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_chem_id, v_strand_id, 1, 'ជំពូក 1 : ទ្រឹស្តីម៉ូលេគុល-អាតូម', 'Chapter 1: Atomic-Molecular Theory (pp. 103–123)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_c1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_chem_id, v_strand_id, 2, 'ជំពូក 2 : ល្បាយនិងវិធីញែកល្បាយ', 'Chapter 2: Mixtures & Separation (pp. 124–135)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_c2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_chem_id, v_strand_id, 3, 'ជំពូក 3 : ទឹកនិងសូលុយស្យុង', 'Chapter 3: Water & Solutions (pp. 136–152)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_c3;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_c1, 'G8-CHEM-C1-L1', '1. អាតូមនិងម៉ូលេគុល', '1. Atoms & Molecules (p. 104)', 1, 'verified'),
      (v_c1, 'G8-CHEM-C1-L2', '2. និមិត្តសញ្ញា រូបមន្តគីមី និងប្រតិកម្មគីមី', '2. Symbols, Chemical Formulas & Reactions (p. 108)', 2, 'verified'),
      (v_c1, 'G8-CHEM-C1-L3', '3. ធាតុ អង្គធាតុសុទ្ធ និងសមាសធាតុ', '3. Elements, Pure Substances & Compounds (p. 116)', 3, 'verified'),
      (v_c2, 'G8-CHEM-C2-L1', '1. ល្បាយ', '1. Mixtures (p. 124)', 1, 'verified'),
      (v_c2, 'G8-CHEM-C2-L2', '2. ការញែកល្បាយ', '2. Separation of Mixtures (p. 128)', 2, 'verified'),
      (v_c3, 'G8-CHEM-C3-L1', '1. ទឹក', '1. Water (p. 136)', 1, 'verified'),
      (v_c3, 'G8-CHEM-C3-L2', '2. សមាសភាពទឹក', '2. Composition of Water (p. 140)', 2, 'verified'),
      (v_c3, 'G8-CHEM-C3-L3', '3. សូលុយស្យុង', '3. Solutions (p. 144)', 3, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;

  -- 3. BIOLOGY (6 Chapters, 15 Lessons)
  IF v_bio_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_bio_id, v_strand_id, 1, 'ជំពូក 1 : រុក្ខជាតិនិងសត្វល្អិត', 'Chapter 1: Plants & Insects (pp. 153–169)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_bio_id, v_strand_id, 2, 'ជំពូក 2 : បរិស្ថានធម្មជាតិ', 'Chapter 2: Natural Environment (pp. 170–181)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_bio_id, v_strand_id, 3, 'ជំពូក 3 : ដំណឹកនាំក្នុងរុក្ខជាតិ', 'Chapter 3: Transport in Plants (pp. 182–195)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_bio_id, v_strand_id, 4, 'ជំពូក 4 : ដង្ហើមនិងដំណឹកនាំ', 'Chapter 4: Respiration & Circulation (pp. 196–219)', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b4;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_bio_id, v_strand_id, 5, 'ជំពូក 5 : ការថែរក្សាសុខភាព', 'Chapter 5: Health & Nutrition (pp. 220–237)', 5, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b5;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_bio_id, v_strand_id, 6, 'ជំពូក 6 : គ្រឿងញៀន', 'Chapter 6: Drugs & Substance Abuse (pp. 238–246)', 6, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b6;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_b1, 'G8-BIO-C1-L1', '1. សត្វល្អិតនិងជំងឺរុក្ខជាតិ', '1. Insects & Plant Diseases (p. 154)', 1, 'verified'),
      (v_b1, 'G8-BIO-C1-L2', '2. វិធីថែរក្សាដំណាំ', '2. Crop Care & Protection (p. 160)', 2, 'verified'),
      (v_b2, 'G8-BIO-C2-L1', '1. ស្ថានប្រព័ន្ធតាមមូលដ្ឋាន', '1. Local Ecosystems (p. 170)', 1, 'verified'),
      (v_b2, 'G8-BIO-C2-L2', '2. ទំនាក់ទំនងអាហារក្នុងបរិស្ថាន', '2. Food Relationships in Ecosystems (p. 176)', 2, 'verified'),
      (v_b3, 'G8-BIO-C3-L1', '1. បន្សាយ', '1. Diffusion & Osmosis (p. 182)', 1, 'verified'),
      (v_b3, 'G8-BIO-C3-L2', '2. ដំណឹកនាំក្នុងរុក្ខជាតិមានសរសៃនាំ', '2. Transport in Vascular Plants (p. 188)', 2, 'verified'),
      (v_b4, 'G8-BIO-C4-L1', '1. ប្រដាប់ដង្ហើម', '1. Respiratory System (p. 196)', 1, 'verified'),
      (v_b4, 'G8-BIO-C4-L2', '2. ដង្ហើម', '2. Breathing & Gas Exchange (p. 200)', 2, 'verified'),
      (v_b4, 'G8-BIO-C4-L3', '3. ដង្ហើមកោសិកា', '3. Cellular Respiration (p. 206)', 3, 'verified'),
      (v_b4, 'G8-BIO-C4-L4', '4. ប្រព័ន្ធដំណឹកនាំ', '4. Circulatory System (p. 210)', 4, 'verified'),
      (v_b5, 'G8-BIO-C5-L1', '1. អាហារ', '1. Food & Nutrients (p. 220)', 1, 'verified'),
      (v_b5, 'G8-BIO-C5-L2', '2. របបអាហារនិងថាមពល', '2. Diet & Energy (p. 226)', 2, 'verified'),
      (v_b5, 'G8-BIO-C5-L3', '3. អាហារមានសុវត្ថិភាព', '3. Food Safety (p. 232)', 3, 'verified'),
      (v_b6, 'G8-BIO-C6-L1', '1. គ្រឿងញៀន', '1. Drugs (p. 238)', 1, 'verified'),
      (v_b6, 'G8-BIO-C6-L2', '2. ឥទ្ធិពលនៃគ្រឿងញៀន', '2. Effects of Drugs (p. 242)', 2, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;

  -- 4. EARTH SCIENCE (4 Chapters, 13 Lessons)
  IF v_earth_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_earth_id, v_strand_id, 1, 'ជំពូក 1 : ផែនដី', 'Chapter 1: The Earth (pp. 247–259)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_e1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_earth_id, v_strand_id, 2, 'ជំពូក 2 : សិលានិងរ៉ែ', 'Chapter 2: Rocks & Minerals (pp. 260–275)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_e2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_earth_id, v_strand_id, 3, 'ជំពូក 3 : ព្រះចន្ទ ផែនដី និងព្រះអាទិត្យ', 'Chapter 3: Moon, Earth & Sun (pp. 276–293)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_e3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (8, v_earth_id, v_strand_id, 4, 'ជំពូក 4 : បរិស្ថាន', 'Chapter 4: Environment & Wildlife (pp. 294–300+)', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_e4;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_e1, 'G8-EARTH-C1-L1', '1. ទម្រង់ផែនដី', '1. Structure of Earth (p. 248)', 1, 'verified'),
      (v_e1, 'G8-EARTH-C1-L2', '2. បរិយាកាសលើផែនដី', '2. Earth''s Atmosphere (p. 252)', 2, 'verified'),
      (v_e2, 'G8-EARTH-C2-L1', '1. រ៉ែ', '1. Minerals (p. 260)', 1, 'verified'),
      (v_e2, 'G8-EARTH-C2-L2', '2. ការប្រើប្រាស់រ៉ែ', '2. Uses of Minerals (p. 264)', 2, 'verified'),
      (v_e2, 'G8-EARTH-C2-L3', '3. វដ្តសិលា', '3. Rock Cycle (p. 268)', 3, 'verified'),
      (v_e2, 'G8-EARTH-C2-L4', '4. ប្រភេទសិលា', '4. Rock Types (p. 270)', 4, 'verified'),
      (v_e3, 'G8-EARTH-C3-L1', '1. ចលនារបស់ផែនដីនិងព្រះចន្ទ', '1. Earth & Moon Motions (p. 276)', 1, 'verified'),
      (v_e3, 'G8-EARTH-C3-L2', '2. វគ្គព្រះចន្ទ', '2. Moon Phases (p. 280)', 2, 'verified'),
      (v_e3, 'G8-EARTH-C3-L3', '3. ចន្ទគ្រាសនិងសូរ្យគ្រាស', '3. Lunar & Solar Eclipses (p. 284)', 3, 'verified'),
      (v_e3, 'G8-EARTH-C3-L4', '4. ជំនោរសមុទ្រ', '4. Ocean Tides (p. 288)', 4, 'verified'),
      (v_e4, 'G8-EARTH-C4-L1', '1. ការប្រើប្រាស់ដីនិងព្រៃឈើ', '1. Land & Forest Use (p. 294)', 1, 'verified'),
      (v_e4, 'G8-EARTH-C4-L2', '2. ផលប្រយោជន៍និងគុណវិបត្តិនៃការប្រើប្រាស់ដីនិងព្រៃឈើ', '2. Pros & Cons of Land/Forest Use (p. 296)', 2, 'verified'),
      (v_e4, 'G8-EARTH-C4-L3', '3. វិធានការនិងការគ្រប់គ្រងជម្រកសត្វព្រៃ', '3. Wildlife Habitat Management (p. 298)', 3, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;
END $$;
