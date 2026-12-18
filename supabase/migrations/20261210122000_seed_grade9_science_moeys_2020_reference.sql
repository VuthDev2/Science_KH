-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 9 Science Textbook (2020, 11th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00003687
-- ISBN: 9-789-995-001-346 | Prakas No. 213 (2011-02-23)
-- License: Reference Only (រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ)
-- Covers 4 sub-disciplines: Physics (5 ch), Chemistry (3 ch), Biology (5 ch), Earth (3 ch)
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
  'វិទ្យាសាស្ត្រ ថ្នាក់ទី ៩',
  'Science Grade 9 (MoEYS)',
  9,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'រូបវិទ្យា (៥ ជំពូក) • គីមីវិទ្យា (៣ ជំពូក) • ជីវវិទ្យា (៥ ជំពូក) • ផែនដីវិទ្យា (៣ ជំពូក)',
  '1–320',
  'https://sala.moeys.gov.kh/library/00003687',
  l.id,
  'verified',
  now(),
  '11th Printing (បោះពុម្ពលើកទី ១១ ឆ្នាំ ២០២០), ISBN 9-789-995-001-346, MoEYS Prakas 213 (2011-02-23). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug IN ('physics', 'chemistry', 'biology', 'earth')
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00003687'
      AND tr.subject_id = s.id
  );

DO $$
DECLARE
  v_strand_id UUID;
  v_phys_id UUID; v_chem_id UUID; v_bio_id UUID; v_earth_id UUID;
  v_p1 UUID; v_p2 UUID; v_p3 UUID; v_p4 UUID; v_p5 UUID;
  v_c1 UUID; v_c2 UUID; v_c3 UUID;
  v_b1 UUID; v_b2 UUID; v_b3 UUID; v_b4 UUID; v_b5 UUID;
  v_e1 UUID; v_e2 UUID; v_e3 UUID;
BEGIN
  SELECT id INTO v_strand_id FROM public.academic_strands WHERE slug = 'general' LIMIT 1;
  SELECT id INTO v_phys_id FROM public.subjects WHERE slug = 'physics' LIMIT 1;
  SELECT id INTO v_chem_id FROM public.subjects WHERE slug = 'chemistry' LIMIT 1;
  SELECT id INTO v_bio_id FROM public.subjects WHERE slug = 'biology' LIMIT 1;
  SELECT id INTO v_earth_id FROM public.subjects WHERE slug = 'earth' LIMIT 1;

  -- 1. PHYSICS (5 Chapters, 19 Lessons)
  IF v_phys_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_phys_id, v_strand_id, 1, 'ជំពូក ១ : ផលរង្វិលនៃកម្លាំង', 'Chapter 1: Rotational Effect of Forces (pp. 1–19)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_phys_id, v_strand_id, 2, 'ជំពូក ២ : ម៉ាស៊ីនងាយ', 'Chapter 2: Simple Machines (pp. 20–43)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_phys_id, v_strand_id, 3, 'ជំពូក ៣ : អគ្គិសនី', 'Chapter 3: Electricity (pp. 44–57)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_phys_id, v_strand_id, 4, 'ជំពូក ៤ : អេឡិចត្រូម៉ាញេទិច', 'Chapter 4: Electromagnetism (pp. 58–81)', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p4;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_phys_id, v_strand_id, 5, 'ជំពូក ៥ : អុបទិច', 'Chapter 5: Optics (pp. 82–102)', 5, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_p5;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_p1, 'G9-PHYS-C1-L1', '1. បង្គុំនិងបំបែកកម្លាំង', '1. Force Composition & Resolution (p. 2)', 1, 'verified'),
      (v_p1, 'G9-PHYS-C1-L2', '2. ម៉ូម៉ង់នៃកម្លាំង', '2. Torque / Moment of Force (p. 6)', 2, 'verified'),
      (v_p1, 'G9-PHYS-C1-L3', '3. ទីប្រជុំទម្ងន់', '3. Center of Gravity (p. 12)', 3, 'verified'),
      (v_p2, 'G9-PHYS-C2-L1', '1. ឃ្នាស់', '1. Levers (p. 20)', 1, 'verified'),
      (v_p2, 'G9-PHYS-C2-L2', '2. ប្លង់ទេរ', '2. Inclined Plane (p. 26)', 2, 'verified'),
      (v_p2, 'G9-PHYS-C2-L3', '3. កង់យោងនិងស្ពឺ', '3. Wheel, Axle & Gears (p. 30)', 3, 'verified'),
      (v_p2, 'G9-PHYS-C2-L4', '4. រ៉កនិងត្រើយ', '4. Pulleys & Hoists (p. 34)', 4, 'verified'),
      (v_p2, 'G9-PHYS-C2-L5', '5. ទិន្នផលម៉ាស៊ីនងាយ', '5. Efficiency of Simple Machines (p. 40)', 5, 'verified'),
      (v_p3, 'G9-PHYS-C3-L1', '1. ថាមពលអគ្គិសនី', '1. Electrical Energy (p. 44)', 1, 'verified'),
      (v_p3, 'G9-PHYS-C3-L2', '2. ការប្រើប្រាស់ចរន្តអគ្គិសនីក្នុងគេហដ្ឋាន', '2. Household Electricity Use (p. 50)', 2, 'verified'),
      (v_p4, 'G9-PHYS-C4-L1', '1. ដែនម៉ាញេទិចបង្កើតដោយចរន្តអគ្គិសនី', '1. Magnetic Field from Current (p. 58)', 1, 'verified'),
      (v_p4, 'G9-PHYS-C4-L2', '2. អេឡិចត្រូមេដែក', '2. Electromagnets (p. 62)', 2, 'verified'),
      (v_p4, 'G9-PHYS-C4-L3', '3. កម្លាំងម៉ាញេទិចលើចរន្តអគ្គិសនី', '3. Magnetic Force on Current (p. 66)', 3, 'verified'),
      (v_p4, 'G9-PHYS-C4-L4', '4. អាំងឌុចស្យុងអេឡិចត្រូម៉ាញេទិច', '4. Electromagnetic Induction (p. 70)', 4, 'verified'),
      (v_p4, 'G9-PHYS-C4-L5', '5. ត្រង់ស្វូម៉ាទ័រឬត្រង់ស្វូ', '5. Transformers (p. 74)', 5, 'verified'),
      (v_p5, 'G9-PHYS-C5-L1', '1. ដំណាលត្រង់នៃពន្លឺ', '1. Rectilinear Propagation of Light (p. 82)', 1, 'verified'),
      (v_p5, 'G9-PHYS-C5-L2', '2. ចំណាំងផ្លាតនៃពន្លឺ', '2. Reflection of Light (p. 88)', 2, 'verified'),
      (v_p5, 'G9-PHYS-C5-L3', '3. ចំណាំងបែរនៃពន្លឺ', '3. Refraction of Light (p. 94)', 3, 'verified'),
      (v_p5, 'G9-PHYS-C5-L4', '4. ឡង់ទី', '4. Lenses (p. 98)', 4, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;

  -- 2. CHEMISTRY (3 Chapters, 9 Lessons)
  IF v_chem_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_chem_id, v_strand_id, 1, 'ជំពូក ១ : តារាងខួបនៃធាតុគីមី', 'Chapter 1: Periodic Table of Elements (pp. 103–113)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_c1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_chem_id, v_strand_id, 2, 'ជំពូក ២ : កាបូន អុកស៊ីសែន និងអ៊ីដ្រូសែន', 'Chapter 2: Carbon, Oxygen & Hydrogen (pp. 114–133)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_c2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_chem_id, v_strand_id, 3, 'ជំពូក ៣ : អុកស៊ីត អាស៊ីត បាស និងអំបិល', 'Chapter 3: Oxides, Acids, Bases & Salts (pp. 134–158)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_c3;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_c1, 'G9-CHEM-C1-L1', '1. តារាងខួបនៃធាតុគីមី', '1. Periodic Table of Elements (p. 104)', 1, 'verified'),
      (v_c1, 'G9-CHEM-C1-L2', '2. លក្ខណៈធាតុតាមក្រុម', '2. Properties of Elements by Group (p. 108)', 2, 'verified'),
      (v_c2, 'G9-CHEM-C2-L1', '1. កាបូន', '1. Carbon (p. 114)', 1, 'verified'),
      (v_c2, 'G9-CHEM-C2-L2', '2. អុកស៊ីសែន', '2. Oxygen (p. 120)', 2, 'verified'),
      (v_c2, 'G9-CHEM-C2-L3', '3. អ៊ីដ្រូសែន', '3. Hydrogen (p. 128)', 3, 'verified'),
      (v_c3, 'G9-CHEM-C3-L1', '1. អុកស៊ីត', '1. Oxides (p. 134)', 1, 'verified'),
      (v_c3, 'G9-CHEM-C3-L2', '2. អាស៊ីត', '2. Acids (p. 138)', 2, 'verified'),
      (v_c3, 'G9-CHEM-C3-L3', '3. បាស', '3. Bases (p. 144)', 3, 'verified'),
      (v_c3, 'G9-CHEM-C3-L4', '4. អំបិល', '4. Salts (p. 150)', 4, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;

  -- 3. BIOLOGY (5 Chapters, 13 Lessons)
  IF v_bio_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_bio_id, v_strand_id, 1, 'ជំពូក ១ : រស្មីសំយោគ', 'Chapter 1: Photosynthesis (pp. 159–179)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_bio_id, v_strand_id, 2, 'ជំពូក ២ : ប្រព័ន្ធប្រសាទ', 'Chapter 2: Nervous System (pp. 180–197)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_bio_id, v_strand_id, 3, 'ជំពូក ៣ : ប្រព័ន្ធស៊ាំ', 'Chapter 3: Immune System (pp. 198–211)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b3;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_bio_id, v_strand_id, 4, 'ជំពូក ៤ : ភ្នាក់ងារបង្ករោគនិងជំងឺ', 'Chapter 4: Pathogens & Diseases (pp. 212–243)', 4, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b4;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_bio_id, v_strand_id, 5, 'ជំពូក ៥ : ផលប៉ះពាល់បណ្តាលមកពីមនុស្សលើឋានប្រព័ន្ធធម្មជាតិ', 'Chapter 5: Human Impact on Ecosystems (pp. 244–260)', 5, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_b5;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_b1, 'G9-BIO-C1-L1', '1. រូបផ្គុំនៃស្លឹករុក្ខជាតិ', '1. Leaf Structure (p. 160)', 1, 'verified'),
      (v_b1, 'G9-BIO-C1-L2', '2. ដំណើររស្មីសំយោគ', '2. Photosynthesis Process (p. 164)', 2, 'verified'),
      (v_b1, 'G9-BIO-C1-L3', '3. ដង្ហើមរុក្ខជាតិ', '3. Plant Respiration (p. 172)', 3, 'verified'),
      (v_b2, 'G9-BIO-C2-L1', '1. ណឺរ៉ូន', '1. Neurons (p. 180)', 1, 'verified'),
      (v_b2, 'G9-BIO-C2-L2', '2. មជ្ឈមណ្ឌលប្រសាទ', '2. Central Nervous System (p. 184)', 2, 'verified'),
      (v_b2, 'G9-BIO-C2-L3', '3. បរិមណ្ឌលប្រសាទ', '3. Peripheral Nervous System (p. 190)', 3, 'verified'),
      (v_b3, 'G9-BIO-C3-L1', '1. កិច្ចការពារសារពាង្គកាយ', '1. Body Defenses (p. 198)', 1, 'verified'),
      (v_b3, 'G9-BIO-C3-L2', '2. ប្រព័ន្ធស៊ាំ', '2. Immune System (p. 202)', 2, 'verified'),
      (v_b4, 'G9-BIO-C4-L1', '1. ភ្នាក់ងារបង្ករោគ', '1. Pathogens (p. 212)', 1, 'verified'),
      (v_b4, 'G9-BIO-C4-L2', '2. ជំងឺឆ្លង', '2. Infectious Diseases (p. 222)', 2, 'verified'),
      (v_b4, 'G9-BIO-C4-L3', '3. ជំងឺមិនឆ្លង', '3. Non-Communicable Diseases (p. 236)', 3, 'verified'),
      (v_b5, 'G9-BIO-C5-L1', '1. អំពើរបស់មនុស្សលើបរិស្ថាន', '1. Human Actions on Environment (p. 244)', 1, 'verified'),
      (v_b5, 'G9-BIO-C5-L2', '2. ការបំពុលបរិស្ថាន', '2. Environmental Pollution (p. 248)', 2, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;

  -- 4. EARTH SCIENCE (3 Chapters, 12 Lessons)
  IF v_earth_id IS NOT NULL THEN
    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_earth_id, v_strand_id, 1, 'ជំពូក ១ : ទឹកសាបនិងការបំពុល', 'Chapter 1: Freshwater & Pollution (pp. 261–275)', 1, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_e1;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_earth_id, v_strand_id, 2, 'ជំពូក ២ : ចលនាក្នុងផែនដី', 'Chapter 2: Earth''s Internal Dynamics (pp. 276–299)', 2, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_e2;

    INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
    VALUES (9, v_earth_id, v_strand_id, 3, 'ជំពូក ៣ : បញ្ហាបរិស្ថានពិភពលោក', 'Chapter 3: Global Environmental Issues (pp. 300–320)', 3, 'verified')
    ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_e3;

    INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
    VALUES
      (v_e1, 'G9-EARTH-C1-L1', '1. ទឹកលើភពផែនដី', '1. Water on Earth (p. 262)', 1, 'verified'),
      (v_e1, 'G9-EARTH-C1-L2', '2. ការបំពុលទឹក', '2. Water Pollution (p. 268)', 2, 'verified'),
      (v_e1, 'G9-EARTH-C1-L3', '3. ការគ្រប់គ្រងនិងការការពារប្រភពទឹក', '3. Water Resource Management & Protection (p. 270)', 3, 'verified'),
      (v_e2, 'G9-EARTH-C2-L1', '1. ទ្រឹស្តីផ្លាកតិចតូនិច', '1. Plate Tectonics Theory (p. 276)', 1, 'verified'),
      (v_e2, 'G9-EARTH-C2-L2', '2. បំណាក់ស្រុតនិងពំនើងផ្នត់', '2. Faulting & Folding (p. 282)', 2, 'verified'),
      (v_e2, 'G9-EARTH-C2-L3', '3. ភ្នំភ្លើង', '3. Volcanoes (p. 286)', 3, 'verified'),
      (v_e2, 'G9-EARTH-C2-L4', '4. រញ្ជួយដី', '4. Earthquakes (p. 290)', 4, 'verified'),
      (v_e2, 'G9-EARTH-C2-L5', '5. រ៉ែនិងផូស៊ីលឥន្ធនៈ', '5. Minerals & Fossil Fuels (p. 294)', 5, 'verified'),
      (v_e3, 'G9-EARTH-C3-L1', '1. សំណល់រឹង', '1. Solid Waste (p. 300)', 1, 'verified'),
      (v_e3, 'G9-EARTH-C3-L2', '2. ការបំពុលអាកាស', '2. Air Pollution (p. 304)', 2, 'verified'),
      (v_e3, 'G9-EARTH-C3-L3', '3. ការកើនកម្ដៅលើផែនដី', '3. Global Warming (p. 308)', 3, 'verified'),
      (v_e3, 'G9-EARTH-C3-L4', '4. ការខ្វះទឹកសាបទៅអនាគត', '4. Future Freshwater Scarcity (p. 312)', 4, 'verified')
    ON CONFLICT DO NOTHING;
  END IF;
END $$;
