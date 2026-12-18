-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 7 Science Textbook (2020, 14th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00003685
-- ISBN: 9-789-995-000-813 | Prakas No. 2385 (2009-08-06)
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- Covers 4 sub-disciplines: Physics (4 ch), Chemistry (3 ch), Biology (5 ch), Earth (3 ch)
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
  'វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧',
  'Science Grade 7 (MoEYS)',
  7,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'រូបវិទ្យា (៤ ជំពូក) • គីមីវិទ្យា (៣ ជំពូក) • ជីវវិទ្យា (៥ ជំពូក) • ផែនដីវិទ្យា (៣ ជំពូក)',
  '1–294+',
  'https://sala.moeys.gov.kh/library/00003685',
  l.id,
  'verified',
  now(),
  '14th Printing (បោះពុម្ពលើកទី ១៤ ឆ្នាំ ២០២០), ISBN 9-789-995-000-813, MoEYS Prakas 2385 (2009-08-06). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug IN ('physics', 'chemistry', 'biology', 'earth')
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00003685'
      AND tr.subject_id = s.id
  );

DO $$
DECLARE
  v_strand_id UUID;
  v_phys_id UUID; v_chem_id UUID; v_bio_id UUID; v_earth_id UUID;
  v_p1 UUID; v_p2 UUID; v_p3 UUID; v_p4 UUID;
  v_c1 UUID; v_c2 UUID; v_c3 UUID;
  v_b1 UUID; v_b2 UUID; v_b3 UUID; v_b4 UUID; v_b5 UUID;
  v_e1 UUID; v_e2 UUID; v_e3 UUID;
BEGIN
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'general' LIMIT 1;
  SELECT id INTO v_phys_id FROM public.subjects WHERE slug = 'physics' LIMIT 1;
  SELECT id INTO v_chem_id FROM public.subjects WHERE slug = 'chemistry' LIMIT 1;
  SELECT id INTO v_bio_id FROM public.subjects WHERE slug = 'biology' LIMIT 1;
  SELECT id INTO v_earth_id FROM public.subjects WHERE slug = 'earth' LIMIT 1;

  -- 1. PHYSICS (4 Chapters, 16 Lessons, pp. 1-94)
  IF v_phys_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_phys_id, v_strand_id, 1, 'ជំពូក ១ : កម្ដៅ', 'Chapter 1: Heat (pp. 1–22)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_phys_id, v_strand_id, 2, 'ជំពូក ២ : ការបញ្ជូនកម្ដៅ', 'Chapter 2: Heat Transfer (pp. 23–36)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_phys_id, v_strand_id, 3, 'ជំពូក ៣ : អគ្គិសនី', 'Chapter 3: Electricity (pp. 37–72)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_phys_id, v_strand_id, 4, 'ជំពូក ៤ : សម្ពាធ', 'Chapter 4: Pressure (pp. 73–94)', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p4;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_p1, 'G7-PHYS-C1-L1', '1. សីតុណ្ហភាព', '1. Temperature (p. 2)', 1, 'verified'),
      (v_p1, 'G7-PHYS-C1-L2', '2. ការរីកនៃអង្គធាតុ', '2. Thermal Expansion (p. 8)', 2, 'verified'),
      (v_p1, 'G7-PHYS-C1-L3', '3. បរិមាណកម្ដៅ', '3. Quantity of Heat (p. 14)', 3, 'verified'),
      (v_p2, 'G7-PHYS-C2-L1', '1. ការចម្លងកម្ដៅ', '1. Thermal Conduction (p. 24)', 1, 'verified'),
      (v_p2, 'G7-PHYS-C2-L2', '2. ចរន្តវិលវល់', '2. Convection Currents (p. 28)', 2, 'verified'),
      (v_p2, 'G7-PHYS-C2-L3', '3. ការបញ្ចេញរស្មី', '3. Thermal Radiation (p. 32)', 3, 'verified'),
      (v_p3, 'G7-PHYS-C3-L1', '1. បន្ទុកអគ្គិសនី', '1. Electric Charge (p. 38)', 1, 'verified'),
      (v_p3, 'G7-PHYS-C3-L2', '2. ចរន្តអគ្គិសនី', '2. Electric Current (p. 44)', 2, 'verified'),
      (v_p3, 'G7-PHYS-C3-L3', '3. តង់ស្យុងអគ្គិសនី', '3. Electric Voltage (p. 50)', 3, 'verified'),
      (v_p3, 'G7-PHYS-C3-L4', '4. រេស៊ីស្តង់អគ្គិសនី', '4. Electrical Resistance (p. 56)', 4, 'verified'),
      (v_p3, 'G7-PHYS-C3-L5', '5. ប្រភពចរន្តអគ្គិសនី', '5. Sources of Electric Current (p. 62)', 5, 'verified'),
      (v_p3, 'G7-PHYS-C3-L6', '6. សៀគ្វីអគ្គិសនី', '6. Electric Circuits (p. 66)', 6, 'verified'),
      (v_p4, 'G7-PHYS-C4-L1', '1. សម្ពាធនៃអង្គធាតុរឹង', '1. Pressure of Solids (p. 74)', 1, 'verified'),
      (v_p4, 'G7-PHYS-C4-L2', '2. ការបញ្ជូនសម្ពាធក្នុងសន្ទនីយ', '2. Pressure Transmission in Fluids (p. 78)', 2, 'verified'),
      (v_p4, 'G7-PHYS-C4-L3', '3. រង្វាស់សម្ពាធនៃអង្គធាតុរាវ', '3. Measuring Liquid Pressure (p. 82)', 3, 'verified'),
      (v_p4, 'G7-PHYS-C4-L4', '4. សម្ពាធបរិយាកាស', '4. Atmospheric Pressure (p. 88)', 4, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;

  -- 2. CHEMISTRY (3 Chapters, 6 Lessons, pp. 95-150)
  IF v_chem_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_chem_id, v_strand_id, 1, 'ជំពូក ១ : រូបធាតុនិងចំណែកថ្នាក់រូបធាតុ', 'Chapter 1: Matter & Classification of Matter (pp. 95–116)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_c1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_chem_id, v_strand_id, 2, 'ជំពូក ២ : បំលែងភាពរូប', 'Chapter 2: Changes of State (pp. 117–132)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_c2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_chem_id, v_strand_id, 3, 'ជំពូក ៣ : ខ្យល់', 'Chapter 3: Air (pp. 133–150)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_c3;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_c1, 'G7-CHEM-C1-L1', '1. រូបធាតុ', '1. Matter (p. 96)', 1, 'verified'),
      (v_c1, 'G7-CHEM-C1-L2', '2. ចំណែកថ្នាក់រូបធាតុ', '2. Classification of Matter (p. 106)', 2, 'verified'),
      (v_c2, 'G7-CHEM-C2-L1', '1. បំលែងភាពរូបនៃរូបធាតុ', '1. Changes of State of Matter (p. 118)', 1, 'verified'),
      (v_c2, 'G7-CHEM-C2-L2', '2. កត្តានៃបំលែងភាពរូប', '2. Factors Affecting State Changes (p. 124)', 2, 'verified'),
      (v_c3, 'G7-CHEM-C3-L1', '1. ខ្យល់', '1. Air (p. 134)', 1, 'verified'),
      (v_c3, 'G7-CHEM-C3-L2', '2. ធាតុបង្កខ្យល់', '2. Components of Air (p. 142)', 2, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;

  -- 3. BIOLOGY (5 Chapters, 16 Lessons, pp. 151-244)
  IF v_bio_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_bio_id, v_strand_id, 1, 'ជំពូក ១ : បរិស្ថានធម្មជាតិ', 'Chapter 1: Natural Environment (pp. 151–168)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_bio_id, v_strand_id, 2, 'ជំពូក ២ : រុក្ខជាតិ', 'Chapter 2: Plants (pp. 169–186)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_bio_id, v_strand_id, 3, 'ជំពូក ៣ : កោសិកា', 'Chapter 3: Cells (pp. 187–204)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_bio_id, v_strand_id, 4, 'ជំពូក ៤ : ការរំលាយអាហារ', 'Chapter 4: Digestion (pp. 205–224)', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b4;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_bio_id, v_strand_id, 5, 'ជំពូក ៥ : អាល់កុលនិងថ្នាំជក់', 'Chapter 5: Alcohol & Tobacco (pp. 225–244)', 5, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b5;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_b1, 'G7-BIO-C1-L1', '1. ភាវៈរស់និងបរិស្ថានរបស់វា', '1. Living Things & Their Environment (p. 152)', 1, 'verified'),
      (v_b1, 'G7-BIO-C1-L2', '2. បរិស្ថានរូបនិងបរិស្ថានជីវៈ', '2. Physical & Biotic Environment (p. 156)', 2, 'verified'),
      (v_b1, 'G7-BIO-C1-L3', '3. ទំនាក់ទំនងនៅក្នុងសហគមន៍', '3. Interactions in Communities (p. 164)', 3, 'verified'),
      (v_b2, 'G7-BIO-C2-L1', '1. រុក្ខជាតិឥតផ្កា : ប៉ប្រក', '1. Non-Flowering Plants: Ferns (p. 170)', 1, 'verified'),
      (v_b2, 'G7-BIO-C2-L2', '2. រុក្ខជាតិមានផ្កា', '2. Flowering Plants (p. 174)', 2, 'verified'),
      (v_b2, 'G7-BIO-C2-L3', '3. ដំណឹកនាំក្នុងរុក្ខជាតិមានផ្កា', '3. Transport in Flowering Plants (p. 182)', 3, 'verified'),
      (v_b3, 'G7-BIO-C3-L1', '1. រូបផ្គុំកោសិកា', '1. Cell Structure (p. 188)', 1, 'verified'),
      (v_b3, 'G7-BIO-C3-L2', '2. រូបផ្គុំសារពាង្គកាយមនុស្ស', '2. Human Body Organization (p. 194)', 2, 'verified'),
      (v_b3, 'G7-BIO-C3-L3', '3. កោសិការុក្ខជាតិ', '3. Plant Cells (p. 200)', 3, 'verified'),
      (v_b4, 'G7-BIO-C4-L1', '1. រូបផ្គុំប្រដាប់រំលាយអាហារ', '1. Digestive System Structure (p. 206)', 1, 'verified'),
      (v_b4, 'G7-BIO-C4-L2', '2. ផ្នែកផ្សេងៗនៃប្រដាប់រំលាយអាហារ', '2. Parts of the Digestive Tract (p. 208)', 2, 'verified'),
      (v_b4, 'G7-BIO-C4-L3', '3. ការរំលាយអាហារ', '3. Digestion Process (p. 214)', 3, 'verified'),
      (v_b4, 'G7-BIO-C4-L4', '4. ជំងឺនិងអនាម័យប្រដាប់រំលាយអាហារ', '4. Digestive Diseases & Hygiene (p. 220)', 4, 'verified'),
      (v_b5, 'G7-BIO-C5-L1', '1. ថ្នាំ', '1. Drugs & Substances (p. 226)', 1, 'verified'),
      (v_b5, 'G7-BIO-C5-L2', '2. ថ្នាំជក់និងបារី', '2. Tobacco & Cigarettes (p. 232)', 2, 'verified'),
      (v_b5, 'G7-BIO-C5-L3', '3. គ្រឿងស្រវឹង', '3. Alcohol (p. 240)', 3, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;

  -- 4. EARTH SCIENCE (3 Chapters, 11 Lessons, pp. 245-294+)
  IF v_earth_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_earth_id, v_strand_id, 1, 'ជំពូក ១ : ប្រព័ន្ធព្រះអាទិត្យ', 'Chapter 1: Solar System (pp. 245–266)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_e1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_earth_id, v_strand_id, 2, 'ជំពូក ២ : ចលនានៃភពផែនដី', 'Chapter 2: Motions of Earth (pp. 267–284)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_e2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (7, v_earth_id, v_strand_id, 3, 'ជំពូក ៣ : បឹងនិងទន្លេ', 'Chapter 3: Lakes & Rivers (pp. 285–294+)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_e3;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_e1, 'G7-EARTH-C1-L1', '1. កំណកំណើតប្រព័ន្ធព្រះអាទិត្យ', '1. Origin of the Solar System (p. 246)', 1, 'verified'),
      (v_e1, 'G7-EARTH-C1-L2', '2. ផ្កាយពិសេសឬព្រះអាទិត្យ', '2. Special Star: The Sun (p. 250)', 2, 'verified'),
      (v_e1, 'G7-EARTH-C1-L3', '3. ចលនារបស់ភព', '3. Planetary Motion (p. 254)', 3, 'verified'),
      (v_e1, 'G7-EARTH-C1-L4', '4. ភពសំខាន់ៗ', '4. Major Planets (p. 258)', 4, 'verified'),
      (v_e1, 'G7-EARTH-C1-L5', '5. អាចម៍ផ្កាយ ផ្កាយដុះកន្ទុយ ផ្កាយព្រះគ្រោះ', '5. Asteroids, Comets & Meteors (p. 262)', 5, 'verified'),
      (v_e2, 'G7-EARTH-C2-L1', '1. ចលនាផ្ទិលរបស់ភពផែនដី', '1. Earth''s Rotation (p. 268)', 1, 'verified'),
      (v_e2, 'G7-EARTH-C2-L2', '2. លក្ខណៈរដូវនៅលើភពផែនដី', '2. Earth''s Seasons (p. 272)', 2, 'verified'),
      (v_e2, 'G7-EARTH-C2-L3', '3. រដូវនិងអាកាសធាតុនៅប្រទេសកម្ពុជា', '3. Seasons & Climate in Cambodia (p. 276)', 3, 'verified'),
      (v_e2, 'G7-EARTH-C2-L4', '4. ឥទ្ធិពលអាកាសធាតុមកលើកសិកម្មកម្ពុជា', '4. Climate Impact on Cambodian Agriculture (p. 280)', 4, 'verified'),
      (v_e3, 'G7-EARTH-C3-L1', '1. ប្រព័ន្ធផ្លូវទឹកនៅកម្ពុជា', '1. Cambodia''s Waterway Systems (p. 286)', 1, 'verified'),
      (v_e3, 'G7-EARTH-C3-L2', '2. បញ្ហាបរិស្ថានចំពោះព្រៃលិចទឹក', '2. Environmental Issues of Flooded Forests (p. 294)', 2, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;
END $$;
