-- ==============================================================================
-- Migration: Seed Verified MoEYS Grade 12 Biology Textbook (2020, 12th Ed.)
-- Source: https://sala.moeys.gov.kh/library/00004269
-- ISBN: 9-789-995-001-117 | Prakas No. 3199 (2009-12-29)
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
  'ជីវវិទ្យា ថ្នាក់ទី ១២',
  'Biology Grade 12 (MoEYS)',
  12,
  s.id,
  'ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) / គ្រឹះស្ថានបោះពុម្ពនិងចែកផ្សាយ',
  2020,
  'ជំពូក ១ – ជំពូក ៨ (8 Chapters, 20 Lessons)',
  '1–252',
  'https://sala.moeys.gov.kh/library/00004269',
  l.id,
  'verified',
  now(),
  '12th Printing (បោះពុម្ពលើកទី ១២ ឆ្នាំ ២០២០), ISBN 9-789-995-001-117, MoEYS Prakas 3199 (2009-12-29). Copyright: រក្សាសិទ្ធិ © / ហាមថតចម្លងសៀវភៅនេះ — Reference only for Layer 1 curriculum mapping; all Layer 2 content must be 100% original ScienceKH material.'
FROM public.subjects s
CROSS JOIN public.source_licenses l
WHERE s.slug = 'biology'
  AND l.code = 'reference_only_no_repro'
  AND NOT EXISTS (
    SELECT 1 FROM public.textbook_references tr
    WHERE tr.source_url = 'https://sala.moeys.gov.kh/library/00004269'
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
  VALUES (12, v_subject_id, v_strand_id, 1, 'ជំពូក 1 : ស៊ីមណូស្ពែមនិងអង់ស្យូស្ពែម', 'Chapter 1: Gymnosperms & Angiosperms (pp. 1–20)', 1, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u1;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 2, 'ជំពូក 2 : ការលូតលាស់និងតំណបរំញោចរុក្ខជាតិ', 'Chapter 2: Plant Growth & Tropism (pp. 21–54)', 2, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u2;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 3, 'ជំពូក 3 : តម្រូវផ្សេងៗរបស់សារពាង្គកាយ', 'Chapter 3: Coordination in Organisms (pp. 55–116)', 3, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u3;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 4, 'ជំពូក 4 : នាទីរបស់ប្រូតេអ៊ីនក្នុងសារពាង្គកាយ', 'Chapter 4: Role of Proteins in Organisms (pp. 117–144)', 4, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u4;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 5, 'ជំពូក 5 : ព័ត៌មានសេនេទិចនិងការសំដែងនៃសែន', 'Chapter 5: Genetic Information & Gene Expression (pp. 145–190)', 5, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u5;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 6, 'ជំពូក 6 : ការវិវត្តនៃភាវៈរស់', 'Chapter 6: Evolution of Living Things (pp. 191–222)', 6, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u6;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 7, 'ជំពូក 7 : ពពួកនិងសហគមន៍', 'Chapter 7: Populations & Communities (pp. 223–240)', 7, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u7;

  INSERT INTO public.curriculum_units (grade_id, subject_id, strand_id, unit_number, title_km, title_en, sort_order, verification_status)
  VALUES (12, v_subject_id, v_strand_id, 8, 'ជំពូក 8 : អេកូឡូស៊ី', 'Chapter 8: Ecology (pp. 241–252)', 8, 'verified')
  ON CONFLICT (grade_id, subject_id, strand_id, unit_number) DO UPDATE SET title_km = EXCLUDED.title_km, verification_status = 'verified' RETURNING id INTO v_u8;

  INSERT INTO public.curriculum_topics (unit_id, topic_code, title_km, title_en, sort_order, verification_status)
  VALUES
    -- Chapter 1
    (v_u1, 'G12-BIO-C1-L1', '1. ស៊ីមណូស្ពែម', '1. Gymnosperms (p. 2)', 1, 'verified'),
    (v_u1, 'G12-BIO-C1-L2', '2. អង់ស្យូស្ពែម', '2. Angiosperms (p. 8)', 2, 'verified'),
    -- Chapter 2
    (v_u2, 'G12-BIO-C2-L1', '1. ដំណឹកនាំនិងការលូតលាស់នៅក្នុងរុក្ខជាតិ', '1. Transport and Growth in Plants (p. 22)', 1, 'verified'),
    (v_u2, 'G12-BIO-C2-L2', '2. តំណបរំញោច', '2. Tropism / Plant Responses (p. 38)', 2, 'verified'),
    -- Chapter 3
    (v_u3, 'G12-BIO-C3-L1', '1. តម្រូវប្រសាទ', '1. Nervous Coordination (p. 56)', 1, 'verified'),
    (v_u3, 'G12-BIO-C3-L2', '2. សរីរាង្គវិញ្ញាណ', '2. Sensory Organs (p. 76)', 2, 'verified'),
    (v_u3, 'G12-BIO-C3-L3', '3. ប្រព័ន្ធអង់ដូគ្រីន', '3. Endocrine System (p. 96)', 3, 'verified'),
    -- Chapter 4
    (v_u4, 'G12-BIO-C4-L1', '1. អាស៊ីតអាមីណេ', '1. Amino Acids (p. 118)', 1, 'verified'),
    (v_u4, 'G12-BIO-C4-L2', '2. ប្រូតេអ៊ីន', '2. Proteins (p. 124)', 2, 'verified'),
    (v_u4, 'G12-BIO-C4-L3', '3. អង់ស៊ីម', '3. Enzymes (p. 132)', 3, 'verified'),
    -- Chapter 5
    (v_u5, 'G12-BIO-C5-L1', '1. ADN ជាព័ត៌មានសេនេទិច', '1. DNA as Genetic Information (p. 146)', 1, 'verified'),
    (v_u5, 'G12-BIO-C5-L2', '2. ការសំដែងចេញនៃសែន', '2. Gene Expression (p. 158)', 2, 'verified'),
    (v_u5, 'G12-BIO-C5-L3', '3. បច្ចេកវិទ្យាជីវៈ', '3. Biotechnology (p. 172)', 3, 'verified'),
    -- Chapter 6
    (v_u6, 'G12-BIO-C6-L1', '1. ទ្រឹស្តីរបស់លោកដាវិន', '1. Darwin''s Theory (p. 192)', 1, 'verified'),
    (v_u6, 'G12-BIO-C6-L2', '2. ភស្តុតាងនៃការវិវត្ត', '2. Evidence of Evolution (p. 204)', 2, 'verified'),
    (v_u6, 'G12-BIO-C6-L3', '3. កំណត់ត្រាផូស៊ីល', '3. Fossil Record (p. 212)', 3, 'verified'),
    -- Chapter 7
    (v_u7, 'G12-BIO-C7-L1', '1. ពពួក', '1. Populations (p. 224)', 1, 'verified'),
    (v_u7, 'G12-BIO-C7-L2', '2. អន្តរអំពើក្នុងចំណោមភាវៈរស់', '2. Interactions Among Living Things (p. 232)', 2, 'verified'),
    -- Chapter 8
    (v_u8, 'G12-BIO-C8-L1', '1. បន្ទេរថាមពលក្នុងស្ថានប្រព័ន្ធ', '1. Energy Flow in Ecosystems (p. 242)', 1, 'verified'),
    (v_u8, 'G12-BIO-C8-L2', '2. វដ្តរូបធាតុ', '2. Matter Cycles (p. 246)', 2, 'verified')
  ON CONFLICT DO NOTHING;
END $$;
