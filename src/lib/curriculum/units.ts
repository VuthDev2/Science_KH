// ==============================================================================
// ScienceKH — Official MoEYS Curriculum Unit Architecture (Grades 7–12)
// Aligned with the National Ministry of Education, Youth and Sport Standards
// Structures subjects into sequential Units (ជំពូក) with prerequisites & milestones
// ==============================================================================

import type { LessonNode } from "@/components/features/curriculum/learning-path";

export interface CurriculumUnitDefinition {
  id: string;
  unitNumber: number;
  isLessonOnly?: boolean;
  difficulty?: "easy" | "medium" | "hard";
  title_km: string;
  title_en: string;
  description_km: string;
  description_en: string;
  icon?: string;
  lessonIds: string[];
}

// Predefined official MoEYS Units for all 10+ core subjects (Grades 7–12)
export const MOEYS_UNITS_REGISTRY: Record<string, CurriculumUnitDefinition[]> = {
  // ============================================================================
  // GRADE 7 — JUNIOR HIGH FOUNDATION (អនុវិទ្យាល័យ ថ្នាក់ទី ៧)
  // ============================================================================
  "7-mathematics": [
    {
      id: "unit-g7-math-1",
      unitNumber: 1,
      difficulty: "medium",
      title_km: "ជំពូកទី ១ ៖ ចំនួនគត់ និងចំនួនគត់រ៉ឺឡាទីប",
      title_en: "Unit 1: Integers & Signed Numbers",
      description_km: "សញ្ញាណចំនួនគត់ ឫសការេ ឫសគូប កត្តាបឋម ប.ម.ធ ព.គ.ទ និងប្រមាណវិធីលើចំនួនគត់រ៉ឺឡាទីប",
      description_en: "Natural numbers, square/cube roots, prime factorization, GCD, LCM, and signed integer arithmetic",
      icon: "🔢",
      lessonIds: [
        "les-g7-math-01",
        "les-g7-math-01-p1",
        "les-g7-math-02",
        "les-g7-math-02-p1",
        "les-g7-math-03",
        "les-g7-math-03-p1",
        "les-g7-math-u1-exam",
      ],
    },
    {
      id: "unit-g7-math-2",
      unitNumber: 2,
      difficulty: "hard",
      title_km: "ជំពូកទី ២ ៖ ប្រភាគ ទសភាគ ភាគរយ និងរង្វាស់រង្វាល់",
      title_en: "Unit 2: Fractions, Decimals, Percentages & Measurements",
      description_km: "ប្រភាគសមមូល ប្រមាណវិធីលើប្រភាគ ទសភាគ ភាគរយ ការប្រាក់ និងរង្វាស់រង្វាល់",
      description_en: "Fractions, decimals, percentages, simple interest, and metric & traditional measurements",
      icon: "🥧",
      lessonIds: [
        "les-g7-math-04",
        "les-g7-math-04-p1",
        "les-g7-math-05",
        "les-g7-math-06",
        "les-g7-math-06-p1",
        "les-g7-math-07",
        "les-g7-math-07-p1",
        "les-g7-math-u2-exam",
      ],
    },
    {
      id: "unit-g7-math-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ ពីជគណិត សមីការ និងសមាមាត្រ",
      title_en: "Unit 3: Algebra, Equations & Proportions",
      description_km: "កន្សោមពីជគណិត សមីការដឺក្រេទី១ វិសមភាព និងផលធៀប-សមាមាត្រ",
      description_en: "Algebraic expressions, linear equations ax+b=c, inequalities, ratios, and proportions",
      icon: "⚡",
      lessonIds: [
        "les-g7-math-08",
        "les-g7-math-08-p1",
        "les-g7-math-09",
        "les-g7-math-09-p1",
        "les-g7-math-10",
        "les-g7-math-11",
        "les-g7-math-11-p1",
        "les-g7-math-u3-exam",
      ],
    },
    {
      id: "unit-g7-math-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ ធរណីមាត្រក្នុងប្លង់ និងសូលីត",
      title_en: "Unit 4: Geometry & 3D Solids",
      description_km: "ចំណុច បន្ទាត់ មុំ បន្ទាត់ស្រប-កែង ត្រីកោណ បរិមាត្រ ផ្ទៃក្រឡា រង្វង់ មាឌគូប និងភាពឆ្លុះ",
      description_en: "Lines, angles, parallel transversals, triangles, polygon areas, circles, 3D solids, and reflections",
      icon: "📐",
      lessonIds: [
        "les-g7-math-12",
        "les-g7-math-13",
        "les-g7-math-14",
        "les-g7-math-14-p1",
        "les-g7-math-15",
        "les-g7-math-16",
        "les-g7-math-17",
        "les-g7-math-17-p1",
        "les-g7-math-18",
        "les-g7-math-19",
        "les-g7-math-u4-exam",
      ],
    },
    {
      id: "unit-g7-math-5",
      unitNumber: 5,
      difficulty: "medium",
      title_km: "ជំពូកទី ៥ ៖ ស្ថិតិ និងប្រូបាប",
      title_en: "Unit 5: Statistics & Probability",
      description_km: "ការពិសោធន៍ចៃដន្យ គណនាប្រូបាប តារាងប្រេកង់ ក្រាបសសរ និងក្រាបផ្លិត",
      description_en: "Random experiments, probability P(A)=m/n, frequency tables, bar charts, and pie charts",
      icon: "📊",
      lessonIds: [
        "les-g7-math-20",
        "les-g7-math-21",
        "les-g7-math-22",
        "les-g7-math-22-p1",
        "les-g7-math-u5-exam",
      ],
    },
  ],

  "7-khmer": [
    {
      id: "unit-g7-khmer-1",
      unitNumber: 1,
      difficulty: "medium",
      title_km: "ជំពូកទី ១ ៖ អំណាន ព្រេងកថា សុភាសិត និងកាព្យឃ្លោង",
      title_en: "Unit 1: Reading, Folktales, Proverbs & Poetic Meters",
      description_km: "រឿងព្រេងអប់រំ ន័យត្រង់-ន័យធៀប សុភាសិតខ្មែរ បទកាកគតិ និងបទពាក្យ ៧",
      description_en: "Classic Khmer folktales, literal vs figurative reading, proverbs, Kak-Kati and 7-syllable poetic meters",
      icon: "📖",
      lessonIds: [
        "les-g7-khmer-03",
        "les-g7-khmer-03-p1",
        "les-g7-khmer-01",
        "les-g7-khmer-01-p1",
        "les-g7-khmer-u1-exam",
      ],
    },
    {
      id: "unit-g7-khmer-2",
      unitNumber: 2,
      difficulty: "hard",
      title_km: "ជំពូកទី ២ ៖ វេយ្យាករណ៍ ពាក្យកម្លាយ និងរាជសព្ទ-សង្ឃសព្ទ",
      title_en: "Unit 2: Khmer Grammar, Morphology & Polite Registers",
      description_km: "ថ្នាក់ពាក្យទាំង ៨ ផ្នត់ដើម-ផ្នត់ជែក ល្បះបញ្ជាក់ និងការប្រើរាជសព្ទ-សង្ឃសព្ទត្រឹមត្រូវ",
      description_en: "Parts of speech, prefix/infix derivation, clarifying clauses, and royal/monastic registers",
      icon: "📚",
      lessonIds: [
        "les-g7-khmer-02",
        "les-g7-khmer-02-p1",
        "les-g7-khmer-04",
        "les-g7-khmer-04-p1",
        "les-g7-khmer-u2-exam",
      ],
    },
    {
      id: "unit-g7-khmer-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ អក្ខរាវិរុទ្ធ និងសំណេរអត្ថបទពណ៌នា-ព័ត៌មាន",
      title_en: "Unit 3: Spelling Precision & Essay Composition",
      description_km: "សទិសសូរ សញ្ញាវណ្ណយុត្តខ្មែរ តែងសេចក្ដី ៣ ផ្នែក សំណេរពណ៌នា និងអត្ថបទព័ត៌មាន 5W",
      description_en: "Khmer spelling & homophones, punctuation marks, 3-part descriptive essays, formal letters, and Unit 3 Exam",
      icon: "✍️",
      lessonIds: [
        "les-g7-khmer-06",
        "les-g7-khmer-05",
        "les-g7-khmer-05-p1",
        "les-g7-khmer-u3-exam",
      ],
    },
  ],

  "7-physics": [
    {
      id: "unit-g7-phys-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ កម្ដៅ",
      title_en: "Unit 1: Heat (Temperature, Expansion & Heat Quantity)",
      description_km: "សីតុណ្ហភាព មាត្រដ្ឋានទែម៉ូម៉ែត្រ ការរីកនៃអង្គធាតុ និងបរិមាណកម្ដៅ Q = mcΔt",
      description_en: "Temperature scales, thermal expansion of solids/liquids/gases, and quantity of heat Q = mcΔt",
      icon: "🌡️",
      lessonIds: [
        "les-g7-phys-06",
        "les-g7-phys-05",
        "les-g7-phys-10",
      ],
    },
    {
      id: "unit-g7-phys-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ការបញ្ជូនកម្ដៅ",
      title_en: "Unit 2: Heat Transfer (Conduction, Convection & Radiation)",
      description_km: "ការចម្លងកម្ដៅក្នុងលោហៈ ចរន្តវិលវល់ក្នុងសន្ទនីយ និងការបញ្ចេញរស្មីកម្ដៅ",
      description_en: "Thermal conduction, convection currents in fluids, and electromagnetic thermal radiation",
      icon: "🔥",
      lessonIds: [
        "les-g7-phys-07",
        "les-g7-phys-07-p1",
        "les-g7-phys-u2-exam",
      ],
    },
    {
      id: "unit-g7-phys-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ អគ្គិសនី",
      title_en: "Unit 3: Electricity (Charge, Current, Voltage & Circuits)",
      description_km: "បន្ទុកអគ្គិសនី ចរន្ត តង់ស្យុង រេស៊ីស្តង់ ប្រភពចរន្ត និងសៀគ្វីអគ្គិសនី",
      description_en: "Electric charges, current, voltage, resistance, current sources, and electric circuits",
      icon: "⚡",
      lessonIds: [
        "les-g7-phys-11",
        "les-g7-phys-08",
        "les-g7-phys-08-p1",
      ],
    },
    {
      id: "unit-g7-phys-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ សម្ពាធ",
      title_en: "Unit 4: Pressure (Solids, Liquids & Atmosphere)",
      description_km: "សម្ពាធអង្គធាតុរឹង P=F/S ច្បាប់ប៉ាស្កាល់ សម្ពាធរាវ P=ρgh និងសម្ពាធបរិយាកាស",
      description_en: "Solid pressure P=F/S, Pascal's principle, liquid pressure P=ρgh, and atmospheric pressure",
      icon: "🧭",
      lessonIds: [
        "les-g7-phys-09",
        "les-g7-phys-12",
        "les-g7-phys-09-p1",
        "les-g7-phys-u3-exam",
      ],
    },
  ],

  "7-chemistry": [
    {
      id: "unit-g7-chem-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ រូបធាតុនិងចំណែកថ្នាក់រូបធាតុ",
      title_en: "Unit 1: Matter & Classification of Matter",
      description_km: "រូបធាតុ ស្ថានភាពទាំង ៣ សារធាតុបរិសុទ្ធ ល្បាយស្មើសាច់-មិនស្មើសាច់ និងវិធីញែកល្បាយ",
      description_en: "Matter, three states, pure substances vs mixtures, and physical separation methods",
      icon: "🧪",
      lessonIds: [
        "les-g7-chem-01",
        "les-g7-chem-01-p1",
        "les-g7-chem-05",
        "les-g7-chem-05-p1",
        "les-g7-chem-u1-exam",
      ],
    },
    {
      id: "unit-g7-chem-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ បំលែងភាពរូប",
      title_en: "Unit 2: Changes of State & Physical Factors",
      description_km: "បំលែងភាពរូបនៃរូបធាតុ ចំណុចរលាយ-ចំណុចពុះ ទឹកជាសារធាតុរំលាយ និងកត្តាជះឥទ្ធិពល",
      description_en: "Phase changes, melting/boiling points, water as a solvent, and physical/chemical changes",
      icon: "⚗️",
      lessonIds: [
        "les-g7-chem-02",
        "les-g7-chem-02-p1",
        "les-g7-chem-06",
        "les-g7-chem-u2-exam",
      ],
    },
    {
      id: "unit-g7-chem-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ ខ្យល់",
      title_en: "Unit 3: Air & Atmospheric Components",
      description_km: "សមាសភាពឧស្ម័នក្នុងខ្យល់ (N₂ 78%, O₂ 21%) អុកស៊ីសែន អំពើឆេះ និងការការពារបរិយាកាស",
      description_en: "Air composition (78% N₂, 21% O₂), role of oxygen in combustion, and air quality",
      icon: "🫧",
      lessonIds: [
        "les-g7-chem-04",
        "les-g7-chem-04-p1",
        "les-g7-chem-u3-exam",
      ],
    },
  ],

  "7-biology": [
    {
      id: "unit-g7-bio-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ បរិស្ថានធម្មជាតិ",
      title_en: "Unit 1: Natural Environment",
      description_km: "ភាវៈរស់ និងបរិស្ថាន បរិស្ថានរូប-ជីវៈ ទំនាក់ទំនងក្នុងសហគមន៍ និងជីវចម្រុះកម្ពុជា",
      description_en: "Living things and habitats, physical vs biotic factors, community interactions, and conservation",
      icon: "🌿",
      lessonIds: [
        "les-g7-bio-05",
        "les-g7-bio-05-p1",
        "les-g7-bio-07",
      ],
    },
    {
      id: "unit-g7-bio-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ រុក្ខជាតិ",
      title_en: "Unit 2: Plants (Ferns, Flowering Plants & Transport)",
      description_km: "រុក្ខជាតិឥតផ្កា (ប៉ប្រក) រុក្ខជាតិមានផ្កា សរីរាង្គរុក្ខជាតិ និងដំណឹកនាំទឹក-អាហារ",
      description_en: "Non-flowering ferns, flowering plants, roots/stems/leaves, and transport in flowering plants",
      icon: "🌱",
      lessonIds: [
        "les-g7-bio-06",
        "les-g7-bio-03",
        "les-g7-bio-03-p1",
        "les-g7-bio-u2-exam",
      ],
    },
    {
      id: "unit-g7-bio-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ កោសិកា",
      title_en: "Unit 3: Cells & Human Body Organization",
      description_km: "រូបផ្គុំកោសិកាសត្វ-រុក្ខជាតិ និងលំដាប់រៀបចំសារពាង្គកាយមនុស្ស (កោសិកា → ជាលិកា → សរីរាង្គ)",
      description_en: "Plant and animal cell structures and levels of human body organization",
      icon: "🔬",
      lessonIds: [
        "les-g7-bio-01",
        "les-g7-bio-01-p1",
        "les-g7-bio-08",
        "les-g7-bio-u1-exam",
      ],
    },
    {
      id: "unit-g7-bio-4",
      unitNumber: 4,
      difficulty: "medium",
      title_km: "ជំពូកទី ៤ ៖ ការរំលាយអាហារ",
      title_en: "Unit 4: Digestion & Digestive Hygiene",
      description_km: "ប្រដាប់រំលាយអាហារ ដំណើរការរំលាយអាហារ និងការការពារជំងឺប្រដាប់រំលាយអាហារ",
      description_en: "Human digestive tract and accessory glands, digestion process, and digestive hygiene",
      icon: "🍎",
      lessonIds: [
        "les-g7-bio-09",
        "les-g7-bio-10",
      ],
    },
    {
      id: "unit-g7-bio-5",
      unitNumber: 5,
      difficulty: "easy",
      title_km: "ជំពូកទី ៥ ៖ អាល់កុលនិងថ្នាំជក់",
      title_en: "Unit 5: Alcohol, Tobacco & Health",
      description_km: "ថ្នាំ ផលប៉ះពាល់នៃថ្នាំជក់-បារី (នីកូទីន Tar CO) និងគ្រឿងស្រវឹងលើសុខភាព",
      description_en: "Drugs, tobacco smoke hazards (nicotine, tar, CO), and health impacts of alcohol",
      icon: "🚭",
      lessonIds: [
        "les-g7-bio-11",
        "les-g7-bio-u3-exam",
      ],
    },
  ],

  "7-earth": [
    {
      id: "unit-g7-earth-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ ប្រព័ន្ធព្រះអាទិត្យ",
      title_en: "Unit 1: Solar System",
      description_km: "កំណកំណើតប្រព័ន្ធព្រះអាទិត្យ ព្រះអាទិត្យ ភពសំខាន់ៗ អាចម៍ផ្កាយ ផ្កាយដុះកន្ទុយ និងផ្កាយព្រះគ្រោះ",
      description_en: "Solar system origin, the Sun, planetary orbits, major planets, asteroids, comets, and meteors",
      icon: "🪐",
      lessonIds: [
        "les-g7-earth-05",
        "les-g7-earth-05-p1",
        "les-g7-earth-07",
        "les-g7-earth-u1-exam",
      ],
    },
    {
      id: "unit-g7-earth-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ចលនានៃភពផែនដី",
      title_en: "Unit 2: Motions of Earth & Cambodia's Climate",
      description_km: "ចលនាផ្ទិលរបស់ផែនដី រដូវលើផែនដី រដូវ-អាកាសធាតុកម្ពុជា និងឥទ្ធិពលលើកសិកម្ម",
      description_en: "Earth rotation, axial tilt seasons, Cambodia's monsoon climate, and impact on agriculture",
      icon: "🌍",
      lessonIds: [
        "les-g7-earth-06",
        "les-g7-earth-06-p1",
        "les-g7-earth-08",
      ],
    },
    {
      id: "unit-g7-earth-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ បឹងនិងទន្លេ",
      title_en: "Unit 3: Lakes & Rivers of Cambodia",
      description_km: "ប្រព័ន្ធផ្លូវទឹកកម្ពុជា (មេគង្គ-ទន្លេសាប) និងបញ្ហាបរិស្ថានចំពោះព្រៃលិចទឹក",
      description_en: "Cambodia's Mekong-Tonle Sap waterway system and conservation of flooded forests",
      icon: "🌊",
      lessonIds: [
        "les-g7-earth-09",
        "les-g7-earth-10",
        "les-g7-earth-u3-exam",
      ],
    },
  ],

  "7-history": [
    {
      id: "unit-g7-hist-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ មូលដ្ឋានប្រវត្តិវិទ្យា និងអរិយធម៌ពិភពលោកបុរាណ",
      title_en: "Unit 1: Historical Foundations & Ancient World Civilizations",
      description_km: "កាលប្បវត្តិ ប្រភពប្រវត្តិសាស្ត្រ អេហ្ស៊ីប មេសូប៉ូតាមី ក្រិក រ៉ូម ឥណ្ឌា និងចិនបុរាណ",
      description_en: "Historical chronology, sources, Mesopotamia, Egypt, Greece, Rome, India, and China",
      icon: "🏺",
      lessonIds: [
        "les-g7-hist-03",
        "les-g7-hist-03-p1",
        "les-g7-hist-04",
        "les-g7-hist-06",
        "les-g7-hist-u1-exam",
      ],
    },
    {
      id: "unit-g7-hist-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ បុរេប្រវត្តិកម្ពុជា និងអាណាចក្រនគរភ្នំ (ហ្វូណន)",
      title_en: "Unit 2: Cambodian Prehistory & Funan Kingdom",
      description_km: "ស្ថានីយល្អាងស្ពាន សំរោងសែន ភូមិមូល ការកកើតនគរភ្នំ និងកំពង់ផែអូរកែវ",
      description_en: "Laang Spean, Samrong Sen, circular earthworks, Funan statecraft, and Oc Eo trade",
      icon: "🏛️",
      lessonIds: [
        "les-g7-hist-01",
        "les-g7-hist-01-p1",
        "les-g7-hist-02",
        "les-g7-hist-02-p1",
        "les-g7-hist-u2-exam",
      ],
    },
    {
      id: "unit-g7-hist-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ អាណាចក្រចេនឡា និងឈានទៅរកសម័យអង្គរ",
      title_en: "Unit 3: Chenla Kingdom & Transition to Angkor",
      description_km: "រាជធានីសំបូរព្រៃគុក ចេនឡាដីគោក-ដីទឹក សង្គមសេដ្ឋកិច្ចបុរេអង្គរ និងការបង្រួបបង្រួមឆ្នាំ ៨០២",
      description_en: "Sambor Prei Kuk, Land/Water Chenla, pre-Angkorian society, and 802 CE unification",
      icon: "👑",
      lessonIds: [
        "les-g7-hist-05",
        "les-g7-hist-05-p1",
        "les-g7-hist-07",
        "les-g7-hist-u3-exam",
      ],
    },
  ],

  "7-geography": [
    {
      id: "unit-g7-geo-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ ផែនទី កូអរដោនេ និងល្វែងម៉ោងសកល",
      title_en: "Unit 1: Map Skills, Coordinates & Time Zones",
      description_km: "រយៈទទឹង-រយៈបណ្តោយ Մាត្រដ្ឋានផែនទី ល្វែងម៉ោងសកល UTC+7 និងទិសភូមិសាស្ត្រ",
      description_en: "Latitude/longitude grids, map scale math, UTC time zones, and directional bearings",
      icon: "🧭",
      lessonIds: [
        "les-g7-geo-03",
        "les-g7-geo-03-p1",
        "les-g7-geo-05",
        "les-g7-geo-05-p1",
        "les-g7-geo-u1-exam",
      ],
    },
    {
      id: "unit-g7-geo-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ភូមិសាស្ត្ររូបវន្ត សណ្ឋានដី និងអាកាសធាតុកម្ពុជា",
      title_en: "Unit 2: Cambodia Physical Geography & Monsoons",
      description_km: "ប្រព័ន្ធទន្លេមេគង្គ បាតុភូតទឹកហូរច្រាសទិសទន្លេសាប ជួរភ្នំ ឆ្នេរ និងខ្យល់មូសុង",
      description_en: "Mekong hydrology, Tonle Sap reverse flow, 4 physiographic regions, and monsoons",
      icon: "🗺️",
      lessonIds: [
        "les-g7-geo-01",
        "les-g7-geo-01-p1",
        "les-g7-geo-02",
        "les-g7-geo-02-p1",
        "les-g7-geo-u2-exam",
      ],
    },
    {
      id: "unit-g7-geo-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ មនុស្សរៀបចំដែនដី ប្រជាសាស្ត្រ និងសេដ្ឋកិច្ចកម្ពុជា",
      title_en: "Unit 3: Human Adaptation, Resources & Economy",
      description_km: "របាយប្រជាជន ហេដ្ឋារចនាសម្ព័ន្ធ កសិកម្ម នេសាទ ឧស្សាហកម្ម សេវាកម្ម និងអភិរក្ស",
      description_en: "Population distribution, infrastructure, primary/secondary/tertiary sectors, and sustainability",
      icon: "🌾",
      lessonIds: [
        "les-g7-geo-04",
        "les-g7-geo-04-p1",
        "les-g7-geo-04-p2",
        "les-g7-geo-u3-exam",
      ],
    },
  ],

  "7-english": [
    {
      id: "unit-g7-eng-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "Chapters 1–3: School Life, Good Students & To Be",
      title_en: "Chapters 1–3: School Life, Good Students & To Be",
      description_km: "ការណែនាំខ្លួន Wh-Questions កិរិយាស័ព្ទ am/is/are និងជីវិតនៅសាលារៀន (MoEYS Ch. 1–3)",
      description_en: "Greetings, Wh-questions, 'to be', classroom habits, prepositions, and Unit 1 Exam (MoEYS Ch. 1–3)",
      icon: "🔤",
      lessonIds: [
        "les-g7-eng-07",
        "les-g7-eng-03",
        "les-g7-eng-03-p1",
        "les-g7-eng-04",
        "les-g7-eng-04-p1",
        "les-g7-eng-u1-exam",
      ],
    },
    {
      id: "unit-g7-eng-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "Chapters 4–6: Family, Feelings & After-School Life",
      title_en: "Chapters 4–6: Family, Feelings & After-School Life",
      description_km: "Present Simple, ការប្រៀបធៀប (-er/-est), have got, សមត្ថភាព can/can't និងចំណង់ចំណូលចិត្ត (MoEYS Ch. 4–6)",
      description_en: "Present Simple, comparatives & superlatives, have got, abilities & hobbies, and Unit 2 Exam (MoEYS Ch. 4–6)",
      icon: "📘",
      lessonIds: [
        "les-g7-eng-01",
        "les-g7-eng-01-p1",
        "les-g7-eng-08",
        "les-g7-eng-09",
        "les-g7-eng-10",
        "les-g7-eng-05",
        "les-g7-eng-05-p1",
        "les-g7-eng-u2-exam",
      ],
    },
    {
      id: "unit-g7-eng-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "Chapters 7–10: Celebrations, Cambodia & Past Stories",
      title_en: "Chapters 7–10: Celebrations, Cambodia & Past Stories",
      description_km: "Present Continuous, ពិធីបុណ្យជាតិ, ទីកន្លែងក្នុងប្រទេស, have to និងកាលអតីតកាល was/were & Past Simple (MoEYS Ch. 7–10)",
      description_en: "Celebrations & Present Continuous, Cambodia & town places, have to & food, was/were & Past Simple, and Final Exam (MoEYS Ch. 7–10)",
      icon: "📝",
      lessonIds: [
        "les-g7-eng-11",
        "les-g7-eng-06",
        "les-g7-eng-12",
        "les-g7-eng-13",
        "les-g7-eng-14",
        "les-g7-eng-02",
        "les-g7-eng-02-p1",
        "les-g7-eng-u3-exam",
      ],
    },
  ],

  "7-ict": [
    {
      id: "unit-g7-ict-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ បច្ចេកវិទ្យា ICT ផ្នែករឹង-ទន់ និងការគ្រប់គ្រងឯកសារ",
      title_en: "Unit 1: ICT in Daily Life, Hardware, OS & File Management",
      description_km: "តួនាទី ICT ផ្នែករឹង Input/Output/Storage ប្រព័ន្ធប្រតិបត្តិការ និងថតឯកសារ-ខ្នាតទិន្នន័យ",
      description_en: "ICT in daily life, hardware components, OS shortcuts, folder trees, and KB/MB/GB sizes",
      icon: "💻",
      lessonIds: [
        "les-g7-ict-05",
        "les-g7-ict-01",
        "les-g7-ict-01-p1",
        "les-g7-ict-03",
        "les-g7-ict-u1-exam",
      ],
    },
    {
      id: "unit-g7-ict-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ខ្មែរយូនីកូដ កម្មវិធីអត្ថបទ និងស្លាយបទបង្ហាញ",
      title_en: "Unit 2: Khmer Unicode, Word Processing & Presentations",
      description_km: "ក្តារចុចខ្មែរយូនីកូដ ជើងអក្សរ (Coeng) កម្មវិធី Word/Writer និងបទបង្ហាញ PowerPoint/Impress",
      description_en: "Khmer Unicode layout, Coeng subscripts, A4 Word/Writer formatting, and slide design",
      icon: "⌨️",
      lessonIds: [
        "les-g7-ict-02",
        "les-g7-ict-02-p1",
        "les-g7-ict-06",
        "les-g7-ict-07",
        "les-g7-ict-u2-exam",
      ],
    },
    {
      id: "unit-g7-ict-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ អ៊ីនធឺណិត ធនធាន OER អ៊ីមែល និងសុវត្ថិភាពឌីជីថល",
      title_en: "Unit 3: Internet, OER, Email & Digital Safety",
      description_km: "ការស្វែងរកព័ត៌មាន OER ការផ្ញើអ៊ីមែល លំហាត់គិតបែបឡូជីខលងាយៗ និងការការពារសុវត្ថិភាពអនឡាញ",
      description_en: "Safe web research, MoEYS OER, student email, visual puzzle logic, and cyber safety",
      icon: "🛡️",
      lessonIds: [
        "les-g7-ict-04",
        "les-g7-ict-08",
        "les-g7-ict-04-p1",
        "les-g7-ict-u3-exam",
      ],
    },
  ],

  "7-morality": [
    {
      id: "unit-g7-moral-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ យេនឌ័រ ការមិនរើសអើង និងសិទ្ធិកុមារ",
      title_en: "Unit 1: Gender Equity, Anti-Discrimination & Child Rights",
      description_km: "ភេទ vs យេនឌ័រ ផ្នត់គំនិត សុខភាពផ្លូវចិត្ត សិទ្ធិទាំង ៤ របស់កុមារ និងកាតព្វកិច្ចសិស្ស",
      description_en: "Sex vs gender roles, stereotypes, anti-bullying, UNCRC child rights, and school duties",
      icon: "⚖️",
      lessonIds: [
        "les-g7-moral-03",
        "les-g7-moral-03-p1",
        "les-g7-moral-02",
        "les-g7-moral-u1-exam",
      ],
    },
    {
      id: "unit-g7-moral-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ មិត្តភាពល្អ សុភមង្គលគ្រួសារ និងវិន័យសាលា",
      title_en: "Unit 2: Friendships, Family Harmony & School Discipline",
      description_km: "ការបង្កើត-រក្សាមិត្តភាពល្អ កតញ្ញូតាធម៌ក្នុងគ្រួសារ វិន័យសាលា និងដំណោះស្រាយអហិង្សា",
      description_en: "Healthy peer ties, resisting peer pressure, family harmony, and nonviolent conflict resolution",
      icon: "🤝",
      lessonIds: [
        "les-g7-moral-05",
        "les-g7-moral-01",
        "les-g7-moral-01-p1",
        "les-g7-moral-u2-exam",
      ],
    },
    {
      id: "unit-g7-moral-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ សហគមន៍ ការបោះឆ្នោត និងសុជីវធម៌ពលរដ្ឋខ្មែរ",
      title_en: "Unit 3: Community Leadership, Elections & Khmer Etiquette",
      description_km: "ការបោះឆ្នោតតំណាងសិស្ស កិច្ចសហប្រតិបត្តិការសហគមន៍ ច្បាប់ចរាចរណ៍ និងវប្បធម៌សំពះខ្មែរ",
      description_en: "Class elections, civic service, road safety, public stewardship, and Khmer Sompeah etiquette",
      icon: "🏛️",
      lessonIds: [
        "les-g7-moral-04",
        "les-g7-moral-04-p1",
        "les-g7-moral-06",
        "les-g7-moral-u3-exam",
      ],
    },
  ],

  // ============================================================================
  // GRADE 8 — JUNIOR HIGH INTERMEDIATE (អនុវិទ្យាល័យ ថ្នាក់ទី ៨)
  // ============================================================================
  "8-mathematics": [
    {
      id: "unit-g8-math-all",
      unitNumber: 1,
      isLessonOnly: true,
      difficulty: "medium",
      title_km: "គណិតវិទ្យា ថ្នាក់ទី ៨ ៖ មេរៀនទី ១ ដល់ ១៨",
      title_en: "Grade 8 Mathematics: Lessons 1–18",
      description_km: "មេរៀនទាំង ១៨ តាមសៀវភៅសិក្សាគោល MoEYS (ចំនួនសនិទាន ស្វ័យគុណ ពីជគណិត សមីការ ស្ថិតិ ប្រូបាប ត្រីកោណ និងធរណីមាត្រ)",
      description_en: "All 18 lessons aligned with the MoEYS Grade 8 Mathematics textbook (Rational numbers, Exponents, Algebra, Equations, Statistics, Probability, Triangles & Geometry)",
      icon: "📘",
      lessonIds: [
        "les-g8-math-01",
        "les-g8-math-01-p1",
        "les-g8-math-11",
        "les-g8-math-12",
        "les-g8-math-12-p1",
        "les-g8-math-17",
        "les-g8-math-02",
        "les-g8-math-06",
        "les-g8-math-06-p1",
        "les-g8-math-13",
        "les-g8-math-13-p1",
        "les-g8-math-04",
        "les-g8-math-04-p1",
        "les-g8-math-14",
        "les-g8-math-10",
        "les-g8-math-10-p1",
        "les-g8-math-09",
        "les-g8-math-16",
        "les-g8-math-16-p1",
        "les-g8-math-19",
        "les-g8-math-03",
        "les-g8-math-07",
        "les-g8-math-05",
        "les-g8-math-05-p1",
        "les-g8-math-15",
        "les-g8-math-18",
        "les-g8-math-08",
        "les-g8-math-08-p1",
        "les-g8-math-u5-exam",
      ],
    },
  ],

  "8-khmer": [
    {
      id: "unit-g8-khmer-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ អំណានពិតកថា ជីវប្រវត្តិ និងខណ្ឌសញ្ញាខ្មែរ",
      title_en: "Unit 1: Nonfiction Reading, Biographies & Rhetoric",
      description_km: "អំណានពិតកថាមោទនភាពជាតិ ជីវប្រវត្តិសម្តេច ជួន ណាត និងក្រម ង៉ុយ សិល្ប៍វិធីនិមិត្តរូប និងខណ្ឌសញ្ញាខ្មែរ",
      description_en: "Factual reading comprehension, Khmer cultural biographies, figurative rhetoric, idioms & Khmer punctuation",
      icon: "📖",
      lessonIds: [
        "les-g8-khmer-03",
        "les-g8-khmer-04",
        "les-g8-khmer-05",
        "les-g8-khmer-u1-exam",
      ],
    },
    {
      id: "unit-g8-khmer-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ អក្សរសិល្ប៍ «រឿងទុំទាវ» និងកំណាព្យខ្មែរ",
      title_en: "Unit 2: Classical Literature (Tum Teav) & Poetic Meters",
      description_km: "វិភាគតួអង្គនិងទំនាស់សង្គមក្នុងរឿងទុំទាវ (ភិក្ខុសោម ១៩១៥) កំណាព្យក្រម ង៉ុយ និងបទពាក្យ ៨-ពង្សាវតារ",
      description_en: "Tum Teav character & thematic study, didactic poetry, and 8-syllable / Pongsaovada meter rules",
      icon: "📜",
      lessonIds: [
        "les-g8-khmer-01",
        "les-g8-khmer-06",
        "les-g8-khmer-06-p1",
        "les-g8-khmer-u2-exam",
      ],
    },
    {
      id: "unit-g8-khmer-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ វេយ្យាករណ៍ ពាក្យបាលី-សំស្ក្រឹត និងសម្ព័ន្ធល្បះ",
      title_en: "Unit 3: Khmer Grammar, Pali-Sanskrit & Syntax",
      description_km: "វិធានសម្គាល់ពាក្យបាលី-សំស្ក្រឹត គុណនាម-កិរិយា-ឈ្នាប់ និងការវិភាគល្បះទោល ល្បះផ្សំ ល្បះប្រកប",
      description_en: "Pali-Sanskrit orthography rules, adjectives/verbs/conjunctions, and simple/compound/complex Khmer clauses",
      icon: "📚",
      lessonIds: [
        "les-g8-khmer-02",
        "les-g8-khmer-07",
        "les-g8-khmer-08",
        "les-g8-khmer-u3-exam",
      ],
    },
    {
      id: "unit-g8-khmer-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ សំណេរតែងសេចក្តី និងលិខិតរដ្ឋបាល",
      title_en: "Unit 4: Khmer Essay Writing & Formal Letters",
      description_km: "តែងសេចក្តីពិពណ៌នា រៀបរាប់ និងពន្យល់សុភាសិត ការសរសេរលិខិតរដ្ឋបាល និងលំហាត់កែអក្ខរាវិរុទ្ធ",
      description_en: "Descriptive, narrative & explanatory essay composition, official school/civic letters, proofreading & Final Exam",
      icon: "✍️",
      lessonIds: [
        "les-g8-khmer-09",
        "les-g8-khmer-10",
        "les-g8-khmer-10-p1",
        "les-g8-khmer-u4-exam",
      ],
    },
  ],

  "8-physics": [
    {
      id: "unit-g8-phys-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ ចលនាត្រង់",
      title_en: "Unit 1: Rectilinear Motion",
      description_km: "ល្បឿន និងវ៉ិចទ័រល្បឿន ល្បឿនខណៈ សំទុះ a=(v-v₀)/t និងទន្លាក់សេរី",
      description_en: "Speed, velocity vectors, instantaneous speed, acceleration, and free fall",
      icon: "🚀",
      lessonIds: [
        "les-g8-phys-06",
        "les-g8-phys-07",
      ],
    },
    {
      id: "unit-g8-phys-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ កម្លាំងនិងចលនា",
      title_en: "Unit 2: Force & Motion",
      description_km: "កម្លាំង កម្លាំងកកិត និងច្បាប់ញូតុនទាំង ៣ (និចលភាព F=ma អំពើ-ប្រតិកម្ម)",
      description_en: "Forces, friction, and Newton's three laws of motion",
      icon: "⚖️",
      lessonIds: [
        "les-g8-phys-08",
      ],
    },
    {
      id: "unit-g8-phys-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ កម្មន្ត ថាមពល និងអានុភាព",
      title_en: "Unit 3: Work, Energy & Power",
      description_km: "កម្មន្តមេកានិច W=Fd ថាមពល និងអានុភាព P=W/t",
      description_en: "Mechanical work W=Fd, energy conservation, and power P=W/t",
      icon: "⚙️",
      lessonIds: [
        "les-g8-phys-03",
      ],
    },
    {
      id: "unit-g8-phys-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ ថាមពលនិងអានុភាពអគ្គិសនី",
      title_en: "Unit 4: Electrical Energy & Power",
      description_km: "អានុភាពអគ្គិសនី P=UI ថាមពល kWh និងបណ្តាញអគ្គិសនីក្នុងគេហដ្ឋាន",
      description_en: "Electrical energy, power P=UI, kWh billing, and home wiring safety",
      icon: "⚡",
      lessonIds: [
        "les-g8-phys-09",
        "les-g8-phys-05",
      ],
    },
    {
      id: "unit-g8-phys-5",
      unitNumber: 5,
      difficulty: "medium",
      title_km: "ជំពូកទី ៥ ៖ ម៉ាញេទិច",
      title_en: "Unit 5: Magnetism",
      description_km: "មេដែក ប៉ូល N-S និងខ្សែដែនម៉ាញេទិច",
      description_en: "Magnets, magnetic poles, field lines, and Earth's magnetic field",
      icon: "🧲",
      lessonIds: [
        "les-g8-phys-10",
      ],
    },
    {
      id: "unit-g8-phys-6",
      unitNumber: 6,
      difficulty: "medium",
      title_km: "ជំពូកទី ៦ ៖ សូរ",
      title_en: "Unit 6: Sound",
      description_km: "ការបង្កើតសូរ ទំនួលសូរ ចំណាំងផ្លាតនៃសូរ និងសូរខ្ទរ (Echo)",
      description_en: "Sound production, propagation, hearing, reflection, and echoes",
      icon: "🔊",
      lessonIds: [
        "les-g8-phys-11",
      ],
    },
  ],

  "8-chemistry": [
    {
      id: "unit-g8-chem-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ ទ្រឹស្តីម៉ូលេគុល-អាតូម",
      title_en: "Unit 1: Atomic-Molecular Theory",
      description_km: "អាតូម និងម៉ូលេគុល និមិត្តសញ្ញា រូបមន្តគីមី ប្រតិកម្មគីមី ធាតុ អង្គធាតុសុទ្ធ និងសមាសធាតុ",
      description_en: "Atoms, molecules, chemical symbols/formulas, reactions, elements, pure substances, and compounds",
      icon: "⚛️",
      lessonIds: [
        "les-g8-chem-06",
        "les-g8-chem-01",
        "les-g8-chem-02",
      ],
    },
    {
      id: "unit-g8-chem-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ល្បាយនិងវិធីញែកល្បាយ",
      title_en: "Unit 2: Mixtures & Separation",
      description_km: "ល្បាយស្មើសាច់-មិនស្មើសាច់ និងវិធីញែកល្បាយ (ច្រោះ រំហួត បំណិត មេដែក)",
      description_en: "Homogeneous/heterogeneous mixtures and filtration, evaporation, distillation, and magnetic separation",
      icon: "🧪",
      lessonIds: [
        "les-g8-chem-07",
      ],
    },
    {
      id: "unit-g8-chem-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ ទឹកនិងសូលុយស្យុង",
      title_en: "Unit 3: Water & Solutions",
      description_km: "ទឹក សមាសភាពទឹក (2H₂O → 2H₂ + O₂) សូលុយស្យុង និងកំហាប់ភាគរយ C%",
      description_en: "Properties of water, electrolysis of water, solutions, saturation, and concentration",
      icon: "💧",
      lessonIds: [
        "les-g8-chem-08",
      ],
    },
  ],

  "8-biology": [
    {
      id: "unit-g8-bio-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ រុក្ខជាតិនិងសត្វល្អិត",
      title_en: "Unit 1: Plants & Insects",
      description_km: "សត្វល្អិត និងជំងឺរុក្ខជាតិ និងវិធីថែរក្សាដំណាំ (IPM)",
      description_en: "Insects, plant diseases, and sustainable crop protection (IPM)",
      icon: "🐛",
      lessonIds: [
        "les-g8-bio-06",
      ],
    },
    {
      id: "unit-g8-bio-2",
      unitNumber: 2,
      difficulty: "easy",
      title_km: "ជំពូកទី ២ ៖ បរិស្ថានធម្មជាតិ",
      title_en: "Unit 2: Natural Environment",
      description_km: "ស្ថានប្រព័ន្ធតាមមូលដ្ឋាន និងទំនាក់ទំនងអាហារក្នុងបរិស្ថាន",
      description_en: "Local ecosystems and trophic food relationships",
      icon: "🌿",
      lessonIds: [
        "les-g8-bio-07",
      ],
    },
    {
      id: "unit-g8-bio-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ ដំណឹកនាំក្នុងរុក្ខជាតិ",
      title_en: "Unit 3: Transport in Plants",
      description_km: "បន្សាយ អូស្មូស និងដំណឹកនាំក្នុងរុក្ខជាតិមានសរសៃនាំ (ស៊ីឡែម-ផ្លូអែម)",
      description_en: "Diffusion, osmosis, and xylem/phloem transport in vascular plants",
      icon: "🌱",
      lessonIds: [
        "les-g8-bio-08",
      ],
    },
    {
      id: "unit-g8-bio-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ ដង្ហើមនិងដំណឹកនាំ",
      title_en: "Unit 4: Respiration & Circulation",
      description_km: "ប្រដាប់ដង្ហើម ដង្ហើម ដង្ហើមកោសិកា (ATP) និងប្រព័ន្ធដំណឹកនាំ (បេះដូង-ឈាម)",
      description_en: "Respiratory system, breathing, cellular respiration, and human circulatory system",
      icon: "🫀",
      lessonIds: [
        "les-g8-bio-03",
        "les-g8-bio-09",
        "les-g8-bio-02",
      ],
    },
    {
      id: "unit-g8-bio-5",
      unitNumber: 5,
      difficulty: "easy",
      title_km: "ជំពូកទី ៥ ៖ ការថែរក្សាសុខភាព",
      title_en: "Unit 5: Health & Nutrition",
      description_km: "អាហារ របបអាហារ និងថាមពល និងអាហារមានសុវត្ថិភាព",
      description_en: "Nutrients, balanced diet and energy, and food safety",
      icon: "🥗",
      lessonIds: [
        "les-g8-bio-10",
      ],
    },
    {
      id: "unit-g8-bio-6",
      unitNumber: 6,
      difficulty: "easy",
      title_km: "ជំពូកទី ៦ ៖ គ្រឿងញៀន",
      title_en: "Unit 6: Drugs & Substance Abuse",
      description_km: "គ្រឿងញៀន ឥទ្ធិពលនៃគ្រឿងញៀនលើសុខភាព-សង្គម និងការបង្ការ",
      description_en: "Addictive drugs, health and social impacts, and prevention",
      icon: "🚭",
      lessonIds: [
        "les-g8-bio-11",
      ],
    },
  ],

  "8-earth": [
    {
      id: "unit-g8-earth-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ ផែនដី",
      title_en: "Unit 1: The Earth",
      description_km: "ទម្រង់ផែនដី (សំបក អាវ ស្នូល) និងបរិយាកាសលើផែនដី",
      description_en: "Earth's interior structure and atmospheric layers",
      icon: "🌍",
      lessonIds: [
        "les-g8-earth-06",
      ],
    },
    {
      id: "unit-g8-earth-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ សិលានិងរ៉ែ",
      title_en: "Unit 2: Rocks & Minerals",
      description_km: "រ៉ែ ការប្រើប្រាស់រ៉ែ វដ្តសិលា និងប្រភេទសិលាទាំង ៣ (អាគ្នេយ៍ កំណក កំណែ)",
      description_en: "Minerals, economic uses, rock cycle, and igneous/sedimentary/metamorphic rocks",
      icon: "🪨",
      lessonIds: [
        "les-g8-earth-07",
      ],
    },
    {
      id: "unit-g8-earth-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ ព្រះចន្ទ ផែនដី និងព្រះអាទិត្យ",
      title_en: "Unit 3: Moon, Earth & Sun",
      description_km: "ចលនាផែនដី-ព្រះចន្ទ វគ្គព្រះចន្ទ ចន្ទគ្រាស-សូរ្យគ្រាស និងជំនោរសមុទ្រ",
      description_en: "Earth-Moon motions, lunar phases, lunar/solar eclipses, and ocean tides",
      icon: "🌒",
      lessonIds: [
        "les-g8-earth-08",
        "les-g8-earth-04",
      ],
    },
    {
      id: "unit-g8-earth-4",
      unitNumber: 4,
      difficulty: "easy",
      title_km: "ជំពូកទី ៤ ៖ បរិស្ថាន",
      title_en: "Unit 4: Environment & Wildlife",
      description_km: "ការប្រើប្រាស់ដី-ព្រៃឈើ ផលប្រយោជន៍-គុណវិបត្តិ និងការគ្រប់គ្រងជម្រកសត្វព្រៃ",
      description_en: "Land and forest stewardship, deforestation impacts, and wildlife habitat management",
      icon: "🌲",
      lessonIds: [
        "les-g8-earth-09",
      ],
    },
  ],

  "8-history": [
    {
      id: "unit-g8-hist-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ ប្រវត្តិសាស្ត្រពិភពលោក (សក្តិភូមិ រុករកដីថ្មី និងបដិវត្តន៍)",
      title_en: "Unit 1: World History — Feudalism, Voyages & Revolutions",
      description_km: "របបសក្តិភូមិមជ្ឈិមសម័យ ការរុករកដីថ្មីអឺរ៉ុប បដិវត្តន៍អង់គ្លេស សហរដ្ឋអាមេរិក (១៧៧៦) និងបារាំង (១៧៨៩)",
      description_en: "European feudalism, Age of Exploration, 17th-c. English Revolution, US independence (1776) & French Revolution (1789)",
      icon: "🌍",
      lessonIds: [
        "les-g8-hist-03",
        "les-g8-hist-04",
        "les-g8-hist-05",
        "les-g8-hist-06",
        "les-g8-hist-u1-exam",
      ],
    },
    {
      id: "unit-g8-hist-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ (ក) ៖ ចក្រភពអង្គរដ៏រុងរឿង (៨០២–១៤៣១)",
      title_en: "Unit 2: Angkor Empire — Golden Age & Statecraft",
      description_km: "ព្រះបាទជ័យវរ្ម័នទី ២ (៨០២) សូរ្យវរ្ម័នទី ២ និងអង្គរវត្ត ជ័យវរ្ម័នទី ៧ បាយ័ន មន្ទីរពេទ្យ ១០២ និងឱនភាពអង្គរ",
      description_en: "Jayavarman II 802 Devaraja, Suryavarman II & Angkor Wat, Jayavarman VII Angkor Thom/Bayon & Angkor decline",
      icon: "🏰",
      lessonIds: [
        "les-g8-hist-02",
        "les-g8-hist-01",
        "les-g8-hist-07",
        "les-g8-hist-u2-exam",
      ],
    },
    {
      id: "unit-g8-hist-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ (ខ) ៖ សម័យក្រោយអង្គរ (ចតុមុខ លង្វែក និងឧដុង្គ)",
      title_en: "Unit 3: Post-Angkor Eras — Chaktomuk, Longvek & Oudong",
      description_km: "ព្រះបាទពញាយ៉ាតនិងភ្នំពេញ សម័យលង្វែក (អង្គចន្ទទី ១) សោកនាដកម្មព្រះគោព្រះកែវ និងសម័យឧដុង្គ",
      description_en: "Ponhea Yat's Chaktomuk shift (1434), Longvek golden revival & 1594 fall, and Oudong geopolitical survival",
      icon: "⛩️",
      lessonIds: [
        "les-g8-hist-08",
        "les-g8-hist-09",
        "les-g8-hist-10",
        "les-g8-hist-u3-exam",
      ],
    },
    {
      id: "unit-g8-hist-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ ប្រវត្តិសាស្ត្រតំបន់អាស៊ីអាគ្នេយ៍",
      title_en: "Unit 4: Regional Southeast Asian Kingdoms",
      description_km: "រដ្ឋចម្ប៉ា ដាយវៀត អយុធ្យា ឡានសាង (ដំរីមួយលាន) ពិភពម៉ាឡេ (ស្រីវិជ័យ-ម៉ាឡាកា) និងប្រឡងបញ្ចប់",
      description_en: "Champa, Dai Viet, Ayutthaya, Lan Xang, Srivijaya & Malacca maritime world, chronology drills & Final Exam",
      icon: "📜",
      lessonIds: [
        "les-g8-hist-11",
        "les-g8-hist-12",
        "les-g8-hist-13",
        "les-g8-hist-13-p1",
        "les-g8-hist-u4-exam",
      ],
    },
  ],

  "8-geography": [
    {
      id: "unit-g8-geo-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ (ក) ៖ ភូមិសាស្ត្រកម្ពុជា (មូសុង ស្រូវ និងតំបន់សេដ្ឋកិច្ច)",
      title_en: "Unit 1: Cambodia Monsoons, Paddy Systems & Regions",
      description_km: "ខ្យល់មូសុងនិរតី-ឦសាន ស្រូវវស្សា-ប្រាំង ធារាសាស្ត្រ តំបន់សណ្ឋានដីទាំង ៤ និងច្រកសេដ្ឋកិច្ចកម្ពុជា",
      description_en: "Cambodian SW/NE monsoons, wet/dry paddy varieties, irrigation, 4 geographic zones, and ASEAN corridors",
      icon: "🌧️",
      lessonIds: [
        "les-g8-geo-01",
        "les-g8-geo-02",
        "les-g8-geo-03",
        "les-g8-geo-u1-exam",
      ],
    },
    {
      id: "unit-g8-geo-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ១ (ខ) ៖ ប្រទេសអាស៊ីអាគ្នេយ៍ដីគោក",
      title_en: "Unit 2: Mainland Southeast Asia (CLMVT)",
      description_km: "ឡាវ (Landlocked) ថៃ (ទន្លេចៅប្រាយ៉ា) វៀតណាម (ដីសណ្តទន្លេក្រហម-មេគង្គ) មីយ៉ាន់ម៉ា និងគណៈកម្មការមេគង្គ",
      description_en: "Laos, Thailand, Vietnam, Myanmar geography, Mekong River Commission cooperation, and regional trade drills",
      icon: "🗺️",
      lessonIds: [
        "les-g8-geo-04",
        "les-g8-geo-05",
        "les-g8-geo-05-p1",
        "les-g8-geo-u2-exam",
      ],
    },
    {
      id: "unit-g8-geo-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ១ (គ) ៖ ប្រទេសដីកោះអាស៊ីអាគ្នេយ៍ និងអាស៊ាន",
      title_en: "Unit 3: Maritime Southeast Asia & ASEAN Integration",
      description_km: "ឥណ្ឌូណេស៊ី ហ្វីលីពីន ម៉ាឡេស៊ី សិង្ហបុរី ប៊្រុយណេ ទីម័រខាងកើត និងសហគមន៍សេដ្ឋកិច្ចអាស៊ាន",
      description_en: "Indonesia, Philippines, Malaysia, Singapore, Brunei, Timor-Leste archipelago & ASEAN connectivity",
      icon: "🏝️",
      lessonIds: [
        "les-g8-geo-06",
        "les-g8-geo-07",
        "les-g8-geo-07-p1",
        "les-g8-geo-u3-exam",
      ],
    },
    {
      id: "unit-g8-geo-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ២ ៖ ប្រទេសអភិវឌ្ឍ និងប្រទេសកំពុងអភិវឌ្ឍ",
      title_en: "Unit 4: Developed vs Developing Nations (GDP & HDI)",
      description_km: "សន្ទស្សន៍អភិវឌ្ឍន៍មនុស្ស HDI, GDP/មនុស្ស, ពីរ៉ាមីតប្រជាជន, វិស័យសេដ្ឋកិច្ចទាំង ៣ និងគោលដៅអភិវឌ្ឍកម្ពុជា",
      description_en: "GDP per capita, HDI metrics, demographic pyramids, industrial-knowledge economies, and Final Exam",
      icon: "🌐",
      lessonIds: [
        "les-g8-geo-08",
        "les-g8-geo-09",
        "les-g8-geo-10",
        "les-g8-geo-u4-exam",
      ],
    },
  ],

  "8-english": [
    {
      id: "unit-g8-eng-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ ទម្លាប់ប្រចាំថ្ងៃ សកម្មភាពកំពុងកើត និងបរិមាណនៅផ្សារ",
      title_en: "Unit 1: Routines, Present Tenses & Market Quantifiers",
      description_km: "Present Simple ទល់នឹង Present Continuous (Units 1–3) និង How many / How much / some / any ក្នុងផ្សារខ្មែរ (Units 7, 9)",
      description_en: "Present Simple vs Continuous routines (MoEYS Units 1–3) and countable/uncountable quantifiers (Units 7, 9)",
      icon: "🔤",
      lessonIds: [
        "les-g8-eng-03",
        "les-g8-eng-04",
        "les-g8-eng-04-p1",
        "les-g8-eng-u1-exam",
      ],
    },
    {
      id: "unit-g8-eng-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ អតីតកាលនិទានរឿង ដំបូន្មានសុខភាព និងវិន័យ (Modals)",
      title_en: "Unit 2: Past Simple Narratives & Modals of Advice/Rules",
      description_km: "Past Simple កិរិយាសព្ទទៀងទាត់-មិនទៀងទាត់ (Units 4–6) និង can, must, have to, should (Units 8, 10–11)",
      description_en: "Past Simple family visits & travel stories (Units 4–6) alongside ability, obligation & health advice modals (Units 8, 10–11)",
      icon: "📝",
      lessonIds: [
        "les-g8-eng-01",
        "les-g8-eng-02",
        "les-g8-eng-02-p1",
        "les-g8-eng-u2-exam",
      ],
    },
    {
      id: "unit-g8-eng-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ ប្រាសាទបុរាណ ការប្រៀបធៀប និងការប្រាប់ទិសដៅ",
      title_en: "Unit 3: Heritage Comparisons & Giving Directions",
      description_km: "Comparatives & Superlatives (Units 13–15) Prepositions, បុណ្យអុំទូក និងការបង្ហាញផ្លូវ-ម៉ោងពេល (Units 16–19)",
      description_en: "Comparing Cambodian & Asian landmarks (Units 13–15) plus Water Festival scenes, maps, directions & time (Units 16–19)",
      icon: "🧭",
      lessonIds: [
        "les-g8-eng-05",
        "les-g8-eng-06",
        "les-g8-eng-06-p1",
        "les-g8-eng-u3-exam",
      ],
    },
    {
      id: "unit-g8-eng-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ គម្រោងអនាគត សំណួរ Wh- និងការអានយល់អត្ថបទ",
      title_en: "Unit 4: Future Forms, Wh-Questions & Reading Mastery",
      description_km: "Will vs Going to vs Present Continuous សម្រាប់អនាគត (Units 20–21) រចនាសម្ព័ន្ធសំណួរ Wh- និងអំណាន (Units 22–24)",
      description_en: "Predictions with will, plans with going to, fixed arrangements (Units 20–21), Wh-questions & reading comprehension (Units 22–24)",
      icon: "🚀",
      lessonIds: [
        "les-g8-eng-07",
        "les-g8-eng-08",
        "les-g8-eng-08-p1",
        "les-g8-eng-u4-exam",
      ],
    },
    {
      id: "unit-g8-eng-5",
      unitNumber: 5,
      difficulty: "hard",
      title_km: "ជំពូកទី ៥ (MoEYS Ch. 8–10) ៖ បច្ចេកវិទ្យា ការធ្វើដំណើរ និងកាល Past Continuous / Present Perfect",
      title_en: "Unit 5 (MoEYS Ch. 8–10): Home Tech, Transport & Past Continuous / Present Perfect",
      description_km: "ឧបករណ៍ក្នុងផ្ទះ (Units 22–24) យានយន្តថាមពលស្អាត (Units 25–27) Past Continuous និង Present Perfect (Units 28–30)",
      description_en: "Home technology & community (Units 22–24), global & clean transport (Units 25–27), Past Continuous & Present Perfect (Units 28–30)",
      icon: "🌍",
      lessonIds: [
        "les-g8-eng-09",
        "les-g8-eng-10",
        "les-g8-eng-11",
        "les-g8-eng-12",
      ],
    },
  ],

  "8-ict": [
    {
      id: "unit-g8-ict-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ ការរចនាឯកសារ Word កម្រិតមធ្យម តារាង និងការការពារឯកសារ",
      title_en: "Unit 1: Word Processing, Tables & Document Security",
      description_km: "ការតុបតែងអក្សរ-ជួរឈរ Header/Footer ការកែតារាង-រូបភាព និងការដាក់លេខសម្ងាត់-បោះពុម្ព (MoEYS Ch. 1)",
      description_en: "WordArt, columns, headers/footers, merge/split tables, image compression, password protection & A4 printing",
      icon: "📄",
      lessonIds: [
        "les-g8-ict-03",
        "les-g8-ict-04",
        "les-g8-ict-04-p1",
        "les-g8-ict-u1-exam",
      ],
    },
    {
      id: "unit-g8-ict-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ សន្លឹកកិច្ចការអេឡិចត្រូនិក រូបមន្ត និងគំនូសតាង",
      title_en: "Unit 2: Spreadsheets, Formulas & Data Charts",
      description_km: "អាសយដ្ឋានក្រឡា អនុគមន៍ SUM, AVERAGE, MIN, MAX, IF ការតម្រៀបទិន្នន័យ និងការបង្កើត Charts",
      description_en: "Cell referencing, SUM/AVERAGE/MIN/MAX/COUNT/IF formulas, sorting gradebooks, and Column/Pie/Line charts",
      icon: "📈",
      lessonIds: [
        "les-g8-ict-01",
        "les-g8-ict-02",
        "les-g8-ict-02-p1",
        "les-g8-ict-u2-exam",
      ],
    },
    {
      id: "unit-g8-ict-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ កម្មវិធីបទបង្ហាញ PowerPoint និងពហុមេឌៀ",
      title_en: "Unit 3: Presentations, Multimedia & Animations",
      description_km: "ការរៀបចំស្លាយ Slide Master/SmartArt ចលនា Transitions vs Animations សំឡេង-វីដេអូ និងតំណភ្ជាប់ (MoEYS Ch. 3)",
      description_en: "Slide hierarchy, SmartArt, Transitions vs Animations, embedding school audio/video & action links",
      icon: "🎞️",
      lessonIds: [
        "les-g8-ict-05",
        "les-g8-ict-06",
        "les-g8-ict-06-p1",
        "les-g8-ict-u3-exam",
      ],
    },
    {
      id: "unit-g8-ict-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ គេហទំព័រមូលដ្ឋាន ពពកសហការ និងសុវត្ថិភាពអ៊ីនធឺណិត",
      title_en: "Unit 4: Web Basics, Cloud Collaboration & Cyber Safety",
      description_km: "URL & ស្គាល់ស្លាក HTML មូលដ្ឋាន (<html>, <h1>, <p>, <img>) កិច្ចការ Google Drive និងការការពារអនឡាញ",
      description_en: "Web browsers & URLs, basic introductory HTML structure tags, cloud sharing permissions, 2FA & phishing protection",
      icon: "🌐",
      lessonIds: [
        "les-g8-ict-07",
        "les-g8-ict-08",
        "les-g8-ict-08-p1",
        "les-g8-ict-u4-exam",
      ],
    },
  ],

  // ============================================================================
  // GRADE 9 — NATIONAL BREVET EXAM (ឌីប្លូម)
  // ============================================================================
  "9-mathematics": [
    {
      id: "unit-g9-math-all",
      unitNumber: 1,
      isLessonOnly: true,
      difficulty: "medium",
      title_km: "គណិតវិទ្យា ថ្នាក់ទី ៩ ៖ មេរៀនទី ១ ដល់ ១៨ (ត្រៀមឌីប្លូម)",
      title_en: "Grade 9 Mathematics: Lessons 1–18 (Brevet Prep)",
      description_km: "មេរៀនទាំង ១៨ តាមសៀវភៅសិក្សាគោល MoEYS ២០២០ (ចំនួនអសនិទាន សមាមាត្រ ពីជគណិត សមីការ ស្ថិតិ ប្រូបាប បន្ទាត់ រង្វង់ តាលែស និងសូលីត)",
      description_en: "All 18 lessons aligned with the MoEYS Grade 9 Mathematics textbook (Irrational numbers, Proportions, Algebra, Equations, Statistics, Probability, Lines, Circles, Thales & Solids)",
      icon: "📗",
      lessonIds: [
        "les-g9-math-28",
        "les-g9-math-13",
        "les-g9-math-14",
        "les-g9-math-29",
        "les-g9-math-14-p1",
        "les-g9-math-15",
        "les-g9-math-08",
        "les-g9-math-01",
        "les-g9-math-16",
        "les-g9-math-01-p1",
        "les-g9-math-02",
        "les-g9-math-18",
        "les-g9-math-06",
        "les-g9-math-17",
        "les-g9-math-11",
        "les-g9-math-20",
        "les-g9-math-07",
        "les-g9-math-19",
        "les-g9-math-21",
        "les-g9-math-12",
        "les-g9-math-22",
        "les-g9-math-03",
        "les-g9-math-23",
        "les-g9-math-24",
        "les-g9-math-05",
        "les-g9-math-25",
        "les-g9-math-09",
        "les-g9-math-04",
        "les-g9-math-26",
        "les-g9-math-27",
        "les-g9-math-10",
        "les-g9-math-u5-exam",
      ],
    },
  ],

  "9-khmer": [
    {
      id: "unit-g9-khmer-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ អក្សរសិល្ប៍ «កុលាបប៉ៃលិន» កំណាព្យ និងអំណាន",
      title_en: "Unit 1: Kulap Pailin Literature, Poetic Meters & Reading",
      description_km: "ការវិភាគតួអង្គ-តម្លៃអប់រំក្នុងរឿងកុលាបប៉ៃលិន កាព្យបទបន្ទោលកាក-ភុជង្គលីលា-ពាក្យ ៨ និងន័យត្រង់-ន័យធៀប (MoEYS Ch. 1)",
      description_en: "Character and moral analysis in Kulap Pailin, Bantol Kak / Phuchong Lila / 8-syllable meters, and literal-figurative reading",
      icon: "📜",
      lessonIds: [
        "les-g9-khmer-01",
        "les-g9-khmer-05",
        "les-g9-khmer-06",
        "les-g9-khmer-u1-exam",
      ],
    },
    {
      id: "unit-g9-khmer-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ វេយ្យាករណ៍ខ្មែរ ពាក្យកម្លាយ ល្បះ និងតែងសេចក្តីពិភាក្សា",
      title_en: "Unit 2: Khmer Grammar, Affixation, Clauses & Discussion Essays",
      description_km: "នាមគ្រប់ប្រភេទ (ករណនាម-ការកនាម) ពាក្យកម្លាយផ្នត់ដើម-ផ្នត់ជែក ល្បះទោល-ល្បះផ្សំ និងតែងសេចក្តីពិភាក្សា",
      description_en: "Noun subclasses, Khmer prefix/infix derivation, Choun Nath spelling, simple vs compound clauses, and discussion essays",
      icon: "✍️",
      lessonIds: [
        "les-g9-khmer-07",
        "les-g9-khmer-08",
        "les-g9-khmer-02",
        "les-g9-khmer-u2-exam",
      ],
    },
    {
      id: "unit-g9-khmer-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ សំណេរតែងសេចក្តី និងត្រៀមប្រឡងឌីប្លូម",
      title_en: "Unit 3: Brevet Composition Mastery & Final Capstone",
      description_km: "តែងសេចក្តីពន្យល់-សុភាសិត វិញ្ញាសាឌីប្លូម លំហាត់បំបែកពាក្យ-កំណាព្យ និងប្រឡងសាកល្បងថ្នាក់ទី ៩",
      description_en: "Descriptive & expository proverbs, Brevet past-paper protocols, morphology-poetry drills, and Grade 9 Final Khmer Exam",
      icon: "🏆",
      lessonIds: [
        "les-g9-khmer-03",
        "les-g9-khmer-04",
        "les-g9-khmer-04-p1",
        "les-g9-khmer-u3-exam",
      ],
    },
  ],

  "9-physics": [
    {
      id: "unit-g9-phys-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ ផលរង្វិលនៃកម្លាំង ម៉ូម៉ង់ និងទីប្រជុំទម្ងន់",
      title_en: "Unit 1: Moments, Force Resolution & Center of Gravity",
      description_km: "បង្គុំ-បំបែកកម្លាំង ម៉ូម៉ង់នៃកម្លាំង M = F·d លំនឹងរង្វិល និងទីប្រជុំទម្ងន់ (MoEYS Ch. 1)",
      description_en: "Vector composition/resolution of forces, torque moments M = Fd, rotational equilibrium, and center of gravity",
      icon: "⚖️",
      lessonIds: [
        "les-g9-phys-07",
        "les-g9-phys-08",
        "les-g9-phys-09",
        "les-g9-phys-u1-exam",
      ],
    },
    {
      id: "unit-g9-phys-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ម៉ាស៊ីនងាយ (ឃ្នាស់ ប្លង់ទេរ រ៉ក និងស្ពឺ)",
      title_en: "Unit 2: Simple Machines (Levers, Pulleys & Gears)",
      description_km: "ឃ្នាស់ ៣ ប្រភេទ (F1·d1 = F2·d2) ប្លង់ទេរ រ៉កអចល័ត-ចល័ត ស្ពឺ និងផលប្រយោជន៍មេកានិច (MoEYS Ch. 2)",
      description_en: "Three classes of levers, inclined planes, pulley systems, gears, mechanical advantage, and efficiency",
      icon: "⚙️",
      lessonIds: [
        "les-g9-phys-10",
        "les-g9-phys-11",
        "les-g9-phys-11-p1",
        "les-g9-phys-u2-exam",
      ],
    },
    {
      id: "unit-g9-phys-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ អគ្គិសនី ច្បាប់អូម និងសៀគ្វីគេហដ្ឋាន (ឌីប្លូម)",
      title_en: "Unit 3: Electricity, Ohm's Law & Power (Brevet)",
      description_km: "ច្បាប់អូម U = R·I សៀគ្វីស៊េរី-ខ្នែង-ចម្រុះ សុវត្ថិភាពហ្វុយហ្ស៊ីប អានុភាព P = UI និងថ្លៃភ្លើង kWh (MoEYS Ch. 3)",
      description_en: "Ohm's law U=RI, series/parallel/mixed networks, household safety breakers, Joule heating, power & kWh billing",
      icon: "🔌",
      lessonIds: [
        "les-g9-phys-01",
        "les-g9-phys-02",
        "les-g9-phys-06",
        "les-g9-phys-03",
        "les-g9-phys-01-p1",
        "les-g9-phys-u3-exam",
      ],
    },
    {
      id: "unit-g9-phys-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ អេឡិចត្រូម៉ាញេទិច និងអាំងឌុចស្យុង",
      title_en: "Unit 4: Electromagnetism & Electromagnetic Induction",
      description_km: "ដែនម៉ាញេទិចសូលេណូអ៊ីត កម្លាំងឡាផ្លាស F = BIL ម៉ូទ័រ DC អាំងឌុចស្យុងហ្វារ៉ាដេយ និងត្រង់ស្វូម៉ាទ័រ (MoEYS Ch. 4)",
      description_en: "Solenoid magnetic fields, Lorentz-Laplace force F=BIL, DC motors, Faraday induction, and transformers",
      icon: "🧲",
      lessonIds: [
        "les-g9-phys-04",
        "les-g9-phys-12",
        "les-g9-phys-13",
        "les-g9-phys-u4-exam",
      ],
    },
    {
      id: "unit-g9-phys-5",
      unitNumber: 5,
      difficulty: "hard",
      title_km: "ជំពូកទី ៥ ៖ អុបទិច ពន្លឺ និងឡង់ទីស្តើង (វិញ្ញាសាឌីប្លូម)",
      title_en: "Unit 5: Light Optics, Refraction & Thin Lenses",
      description_km: "ដំណាលត្រង់ពន្លឺ កញ្ចក់រាប ច្បាប់ឆ្លុះ-ងាក (n1 sin i1 = n2 sin i2) ឡង់ទី 1/f = 1/p + 1/q និងវិញ្ញាសាឌីប្លូម",
      description_en: "Rectilinear propagation, plane mirrors, reflection & Snell refraction, thin lenses 1/f=1/p+1/q & Final Brevet Exam",
      icon: "💡",
      lessonIds: [
        "les-g9-phys-14",
        "les-g9-phys-05",
        "les-g9-phys-15",
        "les-g9-phys-15-p1",
        "les-g9-phys-u5-exam",
      ],
    },
  ],

  "9-chemistry": [
    {
      id: "unit-g9-chem-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ តារាងខួបនៃធាតុគីមី និងម៉ូលគ្រឹះ",
      title_en: "Unit 1: Periodic Table & Mole Foundations",
      description_km: "រចនាសម្ព័ន្ធតារាងខួប (ខួប-ក្រុម) លក្ខណៈធាតុតាមក្រុម IA-VIIA-VIIIA និងការគណនាម៉ូល n = m/M, V/22.4",
      description_en: "Periodic table organization, alkali/halogen/noble-gas group trends, and Avogadro mole stoichiometry",
      icon: "⚛️",
      difficulty: "easy",
      lessonIds: [
        "les-g9-chem-07",
        "les-g9-chem-08",
        "les-g9-chem-02",
        "les-g9-chem-u1-exam",
      ],
    },
    {
      id: "unit-g9-chem-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ កាបូន អុកស៊ីសែន អ៊ីដ្រូសែន និងសូលុយស្យុង",
      title_en: "Unit 2: Carbon, Oxygen, Hydrogen & Solutions",
      description_km: "កាបូន និង CO₂ ឧស្ម័នអុកស៊ីសែន-អ៊ីដ្រូសែន អ៊ីដ្រូកាប៊ួ និងកំហាប់សូលុយស្យុង C = n/V",
      description_en: "Carbon allotropes & CO₂, oxygen & hydrogen gas chemistry, hydrocarbons, and solution molarity C = n/V",
      icon: "🧪",
      difficulty: "medium",
      lessonIds: [
        "les-g9-chem-09",
        "les-g9-chem-10",
        "les-g9-chem-06",
        "les-g9-chem-u2-exam",
      ],
    },
    {
      id: "unit-g9-chem-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ អុកស៊ីត អាស៊ីត បាស និងអំបិល (ឌីប្លូម)",
      title_en: "Unit 3: Oxides, Acids, Bases & Salts (Brevet)",
      description_km: "ប្រភេទអុកស៊ីត អាស៊ីត-បាស-pH ប្រតិកម្មបន្សាប បង្កើតអំបិល និងលំហាត់ស្តូយ៉ូម៉ែត្រី-រេដុក",
      description_en: "Acidic/basic/amphoteric oxides, pH 0–14, neutralization salts, metal reactivity, redox & Brevet capstone",
      icon: "🧬",
      difficulty: "hard",
      lessonIds: [
        "les-g9-chem-11",
        "les-g9-chem-01",
        "les-g9-chem-12",
        "les-g9-chem-04",
        "les-g9-chem-03",
        "les-g9-chem-05",
        "les-g9-chem-u3-exam",
        "les-g9-chem-u4-exam",
      ],
    },
  ],

  "9-biology": [
    {
      id: "unit-g9-bio-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ រស្មីសំយោគ និងដង្ហើមរុក្ខជាតិ",
      title_en: "Unit 1: Photosynthesis & Plant Respiration",
      description_km: "រចនាសម្ព័ន្ធស្លឹករុក្ខជាតិ ស្តូម៉ាត ក្លរ៉ូប្លាស សមីការរស្មីសំយោគ និងដង្ហើមរុក្ខជាតិ",
      description_en: "Leaf anatomy, stomata & chloroplasts, photosynthesis equation & limiting factors, and plant cellular respiration",
      icon: "🌿",
      difficulty: "easy",
      lessonIds: [
        "les-g9-bio-07",
        "les-g9-bio-08",
        "les-g9-bio-09",
        "les-g9-bio-u1-exam",
      ],
    },
    {
      id: "unit-g9-bio-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ប្រព័ន្ធប្រសាទ អង់ដូគ្រីន និងវិញ្ញាណ",
      title_en: "Unit 2: Nervous, Endocrine & Sensory Systems",
      description_km: "ណឺរ៉ូន មជ្ឈមណ្ឌល-បរិមណ្ឌលប្រសាទ ចលនារេផ្លិច អ័រម៉ូនតុល្យភាព និងសរីរាង្គវិញ្ញាណទាំង ៥",
      description_en: "Neurons & synapses, brain/spinal reflex arcs, endocrine hormones (insulin/thyroxine), and five sensory organs",
      icon: "🧠",
      difficulty: "medium",
      lessonIds: [
        "les-g9-bio-01",
        "les-g9-bio-02",
        "les-g9-bio-03",
        "les-g9-bio-u2-exam",
      ],
    },
    {
      id: "unit-g9-bio-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ កិច្ចការពារសារពាង្គកាយ និងប្រព័ន្ធស៊ាំ",
      title_en: "Unit 3: Body Defenses & Immune System",
      description_km: "របាំងការពារទាំង ៣ ថ្នាក់ គោលិកាឈាមស អង់ទីគ័រ វ៉ាក់សាំង និងប្រព័ន្ធក្រុមឈាម ABO",
      description_en: "Three lines of defense, phagocytes & lymphocytes, active/passive vaccine immunity, and ABO blood compatibility",
      icon: "🛡️",
      difficulty: "medium",
      lessonIds: [
        "les-g9-bio-05",
        "les-g9-bio-10",
        "les-g9-bio-10-p1",
        "les-g9-bio-u3-exam",
      ],
    },
    {
      id: "unit-g9-bio-4",
      unitNumber: 4,
      title_km: "ជំពូកទី ៤ ៖ ភ្នាក់ងារបង្ករោគ ជំងឺឆ្លង និងមិនឆ្លង",
      title_en: "Unit 4: Pathogens, Infectious & Non-Communicable Diseases",
      description_km: "វីរុស បាក់តេរី ប្រូតូសូអ៊ែ ផ្សិត ជំងឺគ្រុនឈាម-គ្រុនចាញ់-អេដស៍ និងជំងឺមិនឆ្លង (ទឹកនោមផ្អែម-លើសឈាម)",
      description_en: "Pathogen classification (viruses vs bacteria/protozoa/fungi), dengue/malaria/HIV prevention, and NCDs",
      icon: "🦠",
      difficulty: "medium",
      lessonIds: [
        "les-g9-bio-11",
        "les-g9-bio-12",
        "les-g9-bio-13",
        "les-g9-bio-u4-exam",
      ],
    },
    {
      id: "unit-g9-bio-5",
      unitNumber: 5,
      title_km: "ជំពូកទី ៥ ៖ ផលប៉ះពាល់បណ្តាលមកពីមនុស្សលើឋានប្រព័ន្ធធម្មជាតិ",
      title_en: "Unit 5: Human Impact on Ecosystems & Brevet",
      description_km: "អំពើរបស់មនុស្សលើបរិស្ថាន ការបំពុលទឹក-ខ្យល់-ដី គោលការណ៍ 3R និងវិញ្ញាសាឌីប្លូម",
      description_en: "Human actions on ecosystems, water/air/soil pollution, 3R mitigation, and Brevet final exam",
      icon: "🌍",
      difficulty: "medium",
      lessonIds: [
        "les-g9-bio-14",
        "les-g9-bio-15",
        "les-g9-bio-u5-exam",
      ],
    },
  ],

  "9-earth": [
    {
      id: "unit-g9-earth-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ទឹកសាប ជលសាស្ត្រ និងការការពារប្រភពទឹក",
      title_en: "Unit 1: Freshwater Resources, Hydrology & Pollution",
      description_km: "ការបែងចែកទឹកលើផែនដី វដ្តទឹក តួនាទីបឹងទន្លេសាប ទឹកជំនន់-រាំងស្ងួត និងការបំពុលទឹក",
      description_en: "Global water distribution, hydrological cycle, Tonle Sap flood-drought buffer, and freshwater pollution treatment",
      icon: "💧",
      difficulty: "easy",
      lessonIds: [
        "les-g9-earth-06",
        "les-g9-earth-03",
        "les-g9-earth-07",
        "les-g9-earth-u1-exam",
      ],
    },
    {
      id: "unit-g9-earth-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ចលនាក្នុងផែនដី និងធនធានរ៉ែ",
      title_en: "Unit 2: Movements Within Earth & Mineral Resources",
      description_km: "ផ្លាកតិចតូនិច បំណាក់ស្រុត-ពំនើងផ្នត់ ភ្នំភ្លើង រញ្ជួយដី រ៉ែ និងផូស៊ីលឥន្ធនៈនៅកម្ពុជា",
      description_en: "Plate tectonics, faults & folds, volcanism, seismic earthquake waves, and Cambodian minerals/fossil fuels",
      icon: "🌋",
      difficulty: "medium",
      lessonIds: [
        "les-g9-earth-08",
        "les-g9-earth-09",
        "les-g9-earth-10",
        "les-g9-earth-11",
        "les-g9-earth-02",
        "les-g9-earth-u2-exam",
      ],
    },
    {
      id: "unit-g9-earth-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ បញ្ហាបរិស្ថានពិភពលោក និងឌីប្លូម",
      title_en: "Unit 3: Global Environmental Issues & Brevet Capstone",
      description_km: "បរិយាកាស-ស្រទាប់អូហ្សូន ការបំពុលអាកាស សំណល់រឹង 3R អាល់បេដូ និងការកើនកម្ដៅផែនដី",
      description_en: "Atmosphere & ozone shield, air quality, solid waste 3R, Earth energy albedo balance, and climate change",
      icon: "🌍",
      difficulty: "hard",
      lessonIds: [
        "les-g9-earth-01",
        "les-g9-earth-04",
        "les-g9-earth-05",
        "les-g9-earth-u3-exam",
      ],
    },
  ],

  "9-history": [
    {
      id: "unit-g9-hist-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ សង្គ្រាមលោក និងអង្គការរក្សាសន្តិភាព",
      title_en: "Unit 1: World Wars & Peace Organizations",
      description_km: "សង្គ្រាមលោកលើកទី ១-២ សង្គមប្រជាជាតិ អង្គការសហប្រជាជាតិ (UN) និងសមាគមអាស៊ាន (ASEAN)",
      description_en: "World Wars I & II, Interwar Crisis, the United Nations (UN), and ASEAN regional cooperation",
      icon: "🕊️",
      difficulty: "easy",
      lessonIds: [
        "les-g9-hist-01",
        "les-g9-hist-03",
        "les-g9-hist-04",
        "les-g9-hist-u1-exam",
      ],
    },
    {
      id: "unit-g9-hist-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ប្រវត្តិសាស្ត្រកម្ពុជាសម័យទំនើប (១៨៦៣–បច្ចុប្បន្ន)",
      title_en: "Unit 2: Modern Cambodian History (1863–Present)",
      description_km: "អាណាព្យាបាលបារាំង និងឯករាជ្យ ១៩៥៣ សង្គមរាស្ត្រនិយម សាធារណរដ្ឋខ្មែរ របប ១៩៧៥-៧៩ សន្តិភាពប៉ារីស និងឈ្នះ-ឈ្នះ",
      description_en: "French Protectorate & 1953 Independence, Sangkum Reastr Niyum, Khmer Republic, 1975–79, Paris Accords & Win-Win Peace",
      icon: "🏯",
      difficulty: "medium",
      lessonIds: [
        "les-g9-hist-02",
        "les-g9-hist-05",
        "les-g9-hist-06",
        "les-g9-hist-07",
        "les-g9-hist-08",
        "les-g9-hist-u2-exam",
      ],
    },
    {
      id: "unit-g9-hist-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ ប្រវត្តិសាស្ត្រប្រទេសអាស៊ីអាគ្នេយ៍ និងឌីប្លូម",
      title_en: "Unit 3: Regional ASEAN History & Brevet Capstone",
      description_km: "ប្រវត្តិសាស្ត្រឥណ្ឌូណេស៊ី ម៉ាឡេស៊ី សិង្ហបុរី ថៃ វៀតណាម និងវិញ្ញាសាប្រឡងឌីប្លូមថ្នាក់ទី ៩",
      description_en: "Independence and modernization of Indonesia, Malaysia, Singapore, Thailand, Vietnam, and Grade 9 Brevet exam",
      icon: "🌏",
      difficulty: "hard",
      lessonIds: [
        "les-g9-hist-09",
        "les-g9-hist-10",
        "les-g9-hist-11",
        "les-g9-hist-u3-exam",
      ],
    },
  ],

  "9-geography": [
    {
      id: "unit-g9-geo-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ភូមិវិទ្យាកម្ពុជា (ប្រជាសាស្ត្រ ធនធានរ៉ែ ទេសចរណ៍ និងសេដ្ឋកិច្ច)",
      title_en: "Unit 1: Geography of Cambodia (Demography, Resources & Economy)",
      description_km: "ពីតារាងពីរ៉ាមីតប្រជាជន និងការបម្លាស់ទី ដល់ធនធានរ៉ែ ភោគទ្រព្យទេសចរណ៍ធម្មជាតិ កសិកម្ម ឧស្សាហកម្មកាត់ដេរ និងពាណិជ្ជកម្មក្រៅប្រទេស",
      description_en: "Population pyramids and migration, Cambodian minerals and eco-tourism treasures, agriculture, garment manufacturing, and foreign trade",
      icon: "🇰🇭",
      difficulty: "easy",
      lessonIds: [
        "les-g9-geo-01",
        "les-g9-geo-03",
        "les-g9-geo-02",
        "les-g9-geo-u1-exam",
      ],
    },
    {
      id: "unit-g9-geo-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ មហាអំណាចសេដ្ឋកិច្ចអាស៊ី (ប្រទេសចិន និងឥណ្ឌា)",
      title_en: "Unit 2: Asian Economic Giants (China & India)",
      description_km: "សណ្ឋានដី និងកំណែទម្រង់សេដ្ឋកិច្ចចិន រួមទាំងបដិវត្តន៍បៃតង និងឧស្សាហកម្មបច្ចេកវិទ្យាព័ត៌មាននៅឥណ្ឌា",
      description_en: "Physical geography and economic reforms in China, Green Revolution, and India's IT/services transformation",
      icon: "🌏",
      difficulty: "medium",
      lessonIds: [
        "les-g9-geo-04",
        "les-g9-geo-05",
        "les-g9-geo-06",
        "les-g9-geo-u2-exam",
      ],
    },
    {
      id: "unit-g9-geo-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ ប្រទេសអាស៊ានជ្រើសរើស និងត្រៀមប្រឡងឌីប្លូម",
      title_en: "Unit 3: Selected ASEAN Economies & Brevet Capstone",
      description_km: "ការប្រៀបធៀបម៉ាឡេស៊ី ប្រ៊ុយណេ និងមីយ៉ាន់ម៉ា អនុវត្តវិភាគទិន្នន័យប្រជាសាស្ត្រ-សេដ្ឋកិច្ច និងប្រឡងសាកល្បងឌីប្លូម",
      description_en: "Comparing Malaysia, Brunei, and Myanmar, practicing demographic-economic data analysis, and Brevet Geography final assessment",
      icon: "🏆",
      difficulty: "hard",
      lessonIds: [
        "les-g9-geo-07",
        "les-g9-geo-08",
        "les-g9-geo-02-p1",
        "les-g9-geo-u3-exam",
      ],
    },
  ],

  "9-english": [
    {
      id: "unit-g9-eng-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ វេយ្យាករណ៍ស្នូលឌីប្លូម (Modals, Tenses, Passive & Conditionals)",
      title_en: "Unit 1: Core Brevet Grammar (Modals, Tenses, Passive & Conditionals)",
      description_km: "កិរិយាជំនួយ កាលបច្ចុប្បន្នបរិបូរណ៍-អតីតកាល ល្បះអកម្ម ល្បះលក្ខខណ្ឌ និង Reported Speech",
      description_en: "Modal verbs, Present Perfect vs Past tenses, Active-to-Passive transformations, Conditionals (0/1/2), and Reported Speech",
      icon: "🔤",
      difficulty: "easy",
      lessonIds: [
        "les-g9-eng-01",
        "les-g9-eng-03",
        "les-g9-eng-04",
        "les-g9-eng-u1-exam",
      ],
    },
    {
      id: "unit-g9-eng-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ អំណាន សទ្ទានុក្រមសុខភាព-ទេសចរណ៍ និងលំហាត់បំពេញចន្លោះ",
      title_en: "Unit 2: Reading Strategies, Cambodian Contexts & Vocabulary",
      description_km: "ការអានរកគំនិតសំខាន់-ព័ត៌មានលម្អិត បរិបទសុខភាព-បរិស្ថាន-ទេសចរណ៍កម្ពុជា Phrasal Verbs និង Cloze Tests",
      description_en: "Skimming/scanning texts on health, eco-tourism & heritage, prepositions, phrasal verbs, word forms, and Cloze passages",
      icon: "📖",
      difficulty: "medium",
      lessonIds: [
        "les-g9-eng-05",
        "les-g9-eng-06",
        "les-g9-eng-07",
        "les-g9-eng-u2-exam",
      ],
    },
    {
      id: "unit-g9-eng-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ សំណេរកថាខណ្ឌ កែតម្រូវកំហុស និងត្រៀមប្រឡងឌីប្លូម",
      title_en: "Unit 3: Paragraph Composition, Error Analysis & Brevet Capstone",
      description_km: "ការសរសេរកថាខណ្ឌ ៣ ផ្នែក លិខិតខ្លី កែល្បះខុស-បម្លែងល្បះ អនុវត្តវិញ្ញាសា និងប្រឡងសាកល្បងឌីប្លូម",
      description_en: "Structured 3-part paragraphs and letters, error spotting, sentence rewriting drills, and Brevet Final English Exam",
      icon: "🏆",
      difficulty: "hard",
      lessonIds: [
        "les-g9-eng-02",
        "les-g9-eng-08",
        "les-g9-eng-02-p1",
        "les-g9-eng-u3-exam",
      ],
    },
    {
      id: "unit-g9-eng-4",
      unitNumber: 4,
      title_km: "ជំពូកទី ៤ (MoEYS Ch. 1–10) ៖ ជីវិតប្រចាំថ្ងៃ រឿងនិទាន ពិធីបុណ្យ និងបរិស្ថាន",
      title_en: "Unit 4 (MoEYS Ch. 1–10): Daily Life, Folk Tales, Festivals & Planet",
      description_km: "Might & Polite Requests (Ch. 1–2), រឿងនិទាន & សុវត្ថិភាព (Ch. 4, 6), Used to & ពិធីបុណ្យ (Ch. 7–8), បរិស្ថាន & ការធ្វើដំណើរ (Ch. 9–10)",
      description_en: "Might & requests (Ch. 1–2), folk tales & city safety (Ch. 4, 6), used to & festivals (Ch. 7–8), planet & travel (Ch. 9–10)",
      icon: "🌏",
      difficulty: "hard",
      lessonIds: [
        "les-g9-eng-09",
        "les-g9-eng-10",
        "les-g9-eng-11",
        "les-g9-eng-12",
      ],
    },
  ],

  "9-morality": [
    {
      id: "unit-g9-moral-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ សីលធម៌បុគ្គល ប្រពៃណីខ្មែរ គ្រួសារ និងនីតិរដ្ឋ",
      title_en: "Unit 1: Personal Ethics, Khmer Tradition, Family & Rule of Law",
      description_km: "ការគោរពអ្នកដទៃ ឥរិយាបថខ្មែរ ជំនឿ-ពិធីបុណ្យ ភាពជាអ្នកដឹកនាំ សិទ្ធិកុមារ និងច្បាប់ចរាចរណ៍ផ្លូវគោក (MoEYS Ch. 1–2)",
      description_en: "Respecting others, Khmer etiquette, festivals, ethical leadership, family bonds, UN child rights, and traffic law",
      icon: "🙏",
      difficulty: "easy",
      lessonIds: [
        "les-g9-moral-03",
        "les-g9-moral-04",
        "les-g9-moral-01",
        "les-g9-moral-u1-exam",
      ],
    },
    {
      id: "unit-g9-moral-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ សហគមន៍ ស្ថាប័នរដ្ឋ និងច្បាប់ភូមិបាល",
      title_en: "Unit 2: Community Safety, Democratic State & Land Law",
      description_km: "ការរស់នៅក្នុងសហគមន៍ ការបង្ការគ្រឿងញៀន ស្ថាប័នរដ្ឋទាំង ៣ អំណាច ការបោះឆ្នោត និងច្បាប់ភូមិបាលមូលដ្ឋាន",
      description_en: "Community harmony, drug prevention, Cambodia's legislative-executive-judicial organs, elections, and land law",
      icon: "🏛️",
      difficulty: "medium",
      lessonIds: [
        "les-g9-moral-05",
        "les-g9-moral-02",
        "les-g9-moral-06",
        "les-g9-moral-u2-exam",
      ],
    },
    {
      id: "unit-g9-moral-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ សិទ្ធិមនុស្ស ពលរដ្ឋឌីជីថល និងត្រៀមប្រឡងឌីប្លូម",
      title_en: "Unit 3: Human Rights, Civic Action & Brevet Capstone",
      description_km: "សិទ្ធិមនុស្ស តម្លាភាព ពលរដ្ឋឌីជីថល ការអភិវឌ្ឍសហគមន៍ ករណីសិក្សាច្បាប់ និងវិញ្ញាសាឌីប្លូម",
      description_en: "Human rights, transparency, digital citizenship, environmental stewardship, applied case studies, and Brevet exam",
      icon: "🏆",
      difficulty: "hard",
      lessonIds: [
        "les-g9-moral-07",
        "les-g9-moral-08",
        "les-g9-moral-02-p1",
        "les-g9-moral-u3-exam",
      ],
    },
  ],

  "10-mathematics": [
    {
      id: "unit-g10-math-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ តក្កវិទ្យា សំណុំ និងចំនួន",
      title_en: "Unit 1: Logic, Sets & Numbers",
      description_km: "តក្កវិទ្យា សំណុំ ប្រមាណវិធីប្រជុំ ប្រសព្វ ផលដក និងចំនួនពិត",
      description_en: "Mathematical logic, set operations (unions, intersections, complements), Venn diagrams, and real numbers",
      icon: "🔢",
      lessonIds: [
        "les-g10-math-06",
        "les-g10-math-06-p1",
        "les-g10-math-06-p2",
        "les-g10-math-06-p3",
        "les-g10-math-06-p4",
        "les-g10-math-06-p5",
      ],
    },
    {
      id: "unit-g10-math-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ពហុធា",
      title_en: "Unit 2: Polynomials & Division",
      description_km: "ដឺក្រេពហុធា ប្រមាណវិធីចែកពហុធា ទ្រឹស្តីបទសំណល់ និងទ្រឹស្តីបទកត្តា",
      description_en: "Polynomial operations, Euclidean division, Remainder Theorem P(a), and factoring",
      icon: "🧩",
      lessonIds: [
        "les-g10-math-19",
      ],
    },
    {
      id: "unit-g10-math-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ សមីការ និងវិសមីការ",
      title_en: "Unit 3: Equations & Inequalities",
      description_km: "សមីការដឺក្រេទី ២ ឌីសគ្រីមីណង់ Δ វ្យែត ប្រព័ន្ធសមីការលំដាប់ខ្ពស់ និងវិសមីការ",
      description_en: "Quadratic equations, discriminant Δ, Vieta's relations, higher-degree systems, and quadratic inequalities",
      icon: "⚡",
      lessonIds: [
        "les-g10-math-11",
        "les-g10-math-11-p1",
        "les-g10-math-11-p2",
        "les-g10-math-12",
        "les-g10-math-12-p1",
        "les-g10-math-05",
        "les-g10-math-05-p1",
      ],
    },
    {
      id: "unit-g10-math-4",
      unitNumber: 4,
      difficulty: "medium",
      title_km: "ជំពូកទី ៤ ៖ ធរណីមាត្រក្នុងប្លង់",
      title_en: "Unit 4: Plane Geometry (Lines & Circles)",
      description_km: "កូអរដោនេនៃចំណុច សមីការបន្ទាត់ សមីការរង្វង់ និងដំណោះស្រាយវិសមីការតាមក្រាប",
      description_en: "Point coordinates, line equations, circle equations, and graphical solutions of inequalities",
      icon: "⭕",
      lessonIds: [
        "les-g10-math-04",
        "les-g10-math-15",
        "les-g10-math-15-p1",
        "les-g10-math-20",
      ],
    },
    {
      id: "unit-g10-math-5",
      unitNumber: 5,
      difficulty: "medium",
      title_km: "ជំពូកទី ៥ ៖ អនុគមន៍ និងក្រាបអនុគមន៍",
      title_en: "Unit 5: Functions & Graphs",
      description_km: "អនុគមន៍ដឺក្រេទី ២ ប៉ារ៉ាបូល អនុគមន៍សនិទាន និងអនុគមន៍អសនិទាន",
      description_en: "Functions and graphs, canonical quadratic parabolas, rational and irrational functions",
      icon: "📈",
      lessonIds: [
        "les-g10-math-01",
        "les-g10-math-07",
        "les-g10-math-07-p1",
        "les-g10-math-07-p2",
        "les-g10-math-13",
        "les-g10-math-13-p1",
      ],
    },
    {
      id: "unit-g10-math-6",
      unitNumber: 6,
      difficulty: "hard",
      title_km: "ជំពូកទី ៦ ៖ ផលធៀបត្រីកោណមាត្រ",
      title_en: "Unit 6: Trigonometric Ratios",
      description_km: "ផលធៀបត្រីកោណមាត្រ ទ្រឹស្តីបទស៊ីនុស កូស៊ីនុស និងរូបមន្តហេរ៉ុង",
      description_en: "Trigonometric ratios, double-angle identities, Law of Sines, Law of Cosines, and Heron's formula",
      icon: "📐",
      lessonIds: [
        "les-g10-math-03",
        "les-g10-math-16",
        "les-g10-math-17",
        "les-g10-math-17-p1",
        "les-g10-math-u5-exam",
      ],
    },
    {
      id: "unit-g10-math-7",
      unitNumber: 7,
      difficulty: "medium",
      title_km: "ជំពូកទី ៧ ៖ ស្ថិតិ",
      title_en: "Unit 7: Statistics",
      description_km: "បំណែងចែកប្រេកង់ មធ្យមនព្វន្ត មេដ្យាន ម៉ូត វ៉ារ្យ៉ង់ និងគម្លាតស្តង់ដារ",
      description_en: "Frequency distributions, graphs, measures of location (mean, median, mode), variance, and standard deviation",
      icon: "📊",
      lessonIds: [
        "les-g10-math-18",
        "les-g10-math-18-p1",
        "les-g10-math-18-p2",
        "les-g10-math-u6-exam",
      ],
    },
    {
      id: "unit-g10-math-8",
      unitNumber: 8,
      difficulty: "hard",
      title_km: "ជំពូកទី ៨ ៖ ចម្លាស់ និងបន្សំ",
      title_en: "Unit 8: Permutations & Combinations",
      description_km: "គោលការណ៍រាប់ ហ្វាក់តូរីយ៉ែល ចម្លាស់ A_n^k និងបន្សំ C_n^k",
      description_en: "Counting principles, factorials, permutations, and combinations",
      icon: "🎲",
      lessonIds: [
        "les-g10-math-21",
      ],
    },
    {
      id: "unit-g10-math-9",
      unitNumber: 9,
      difficulty: "hard",
      title_km: "ជំពូកទី ៩ ៖ វ៉ិចទ័រក្នុងប្លង់",
      title_en: "Unit 9: Vectors in the Plane",
      description_km: "កូអរដោនេនៃវ៉ិចទ័រ ប្រមាណវិធីបូកដក ផលគុណស្កាលែ និងការអនុវត្ត",
      description_en: "Vector coordinates, collinearity, scalar dot product, orthogonality, and applications",
      icon: "➡️",
      lessonIds: [
        "les-g10-math-02",
        "les-g10-math-14",
        "les-g10-math-14-p1",
      ],
    },
    {
      id: "unit-g10-math-10",
      unitNumber: 10,
      difficulty: "medium",
      title_km: "ជំពូកទី ១០ ៖ បំលែងរូបក្នុងប្លង់",
      title_en: "Unit 10: Transformations in the Plane",
      description_km: "បំលែងរំកិល បំលែងឆ្លុះ បំលែងវិល និងបំលែងចាំង",
      description_en: "Translations, reflections, rotations, and dilations (homothety) in the coordinate plane",
      icon: "🔄",
      lessonIds: [
        "les-g10-math-22",
      ],
    },
    {
      id: "unit-g10-math-11",
      unitNumber: 11,
      difficulty: "hard",
      title_km: "ជំពូកទី ១១ ៖ ធរណីមាត្រក្នុងលំហ",
      title_en: "Unit 11: Spatial Geometry",
      description_km: "រូបធរណីមាត្រក្នុងលំហ បន្ទាត់និងប្លង់ស្រប និងភាពអរតូកូណាល់ក្នុងលំហ",
      description_en: "3D solid figures, parallel lines and planes, and spatial orthogonality",
      icon: "🧊",
      lessonIds: [
        "les-g10-math-23",
      ],
    },
  ],

  "10-khmer": [
    {
      id: "unit-g10-khmer-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ មោទនភាពជាតិ អត្តសញ្ញាណជាតិ និងថ្នាក់ពាក្យខ្មែរ",
      title_en: "Unit 1: National Pride, Cultural Identity & Khmer Word Classes",
      description_km: "អំណានភ្នំបាយ៉ង់កោរ ប្រាសាទអង្គរវត្ត អត្តសញ្ញាណជាតិ វិធីតែងនិពន្ធ និងថ្នាក់ពាក្យទាំង ៥ (នាម សព្វនាម គុណនាម កិរិយាសព្ទ គុណកិរិយា)",
      description_en: "Phnom Bayong Kor & Angkor Wat readings, Khmer national identity, authorship analysis, and core word classes",
      icon: "🏛️",
      difficulty: "easy",
      lessonIds: [
        "les-g10-khmer-03",
        "les-g10-khmer-04",
        "les-g10-khmer-05",
        "les-g10-khmer-u1-exam",
      ],
    },
    {
      id: "unit-g10-khmer-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ចលនាអក្សរសិល្ប៍ រាមកេរ្តិ៍ វេស្សន្តរ ទុំទាវ និងកាព្យសាស្ត្រ",
      title_en: "Unit 2: Classical & Modern Literary Movements and Khmer Poetics",
      description_km: "រឿងរាមកេរ្តិ៍ (ព្រាហ្មណ៍និយម) ព្រះវេស្សន្តរជាតក (ពុទ្ធនិយម) ទុំទាវ (ខេមរនិយម) បទព្រហ្មគីតិ និងឥន្ទ្រជិត",
      description_en: "Brahmanist Reamker, Buddhist Vessantara Jataka, Khmer realist Tum Teav, and Brahmagit/Indrajit poetic meters",
      icon: "👑",
      difficulty: "medium",
      lessonIds: [
        "les-g10-khmer-01",
        "les-g10-khmer-06",
        "les-g10-khmer-07",
        "les-g10-khmer-02",
        "les-g10-khmer-u2-exam",
      ],
    },
    {
      id: "unit-g10-khmer-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ សិលាចារឹក វេយ្យាករណ៍សម្ព័ន្ធល្បះ ជំនឿ និងសំណេរថ្នាក់ទី ១០",
      title_en: "Unit 3: Khmer Epigraphy, Clause Syntax, Traditions & Essay Composition",
      description_km: "ប្រភពអក្សរខ្មែរ សញ្ញាកត់សូរអន្តរជាតិ IPA ចំណងធ្នាក់-ឈ្នាប់ ទម្រង់ល្បះ ពិធីបុណ្យអុំទូក-អកអំបុក និងតែងសេចក្តីពន្យល់",
      description_en: "Origins of Khmer script, IPA notation, prepositions/conjunctions, clause diagrams, festivals, and expository essays",
      icon: "🖋️",
      difficulty: "hard",
      lessonIds: [
        "les-g10-khmer-08",
        "les-g10-khmer-09",
        "les-g10-khmer-10",
        "les-g10-khmer-11",
        "les-g10-khmer-u3-exam",
      ],
    },
  ],

  "10-physics": [
    {
      id: "unit-g10-phys-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ រង្វាស់ SI និងស៊ីនេម៉ាទិចនៃចលនាត្រង់",
      title_en: "Unit 1: SI Measurement, Vectors & Linear Kinematics",
      description_km: "វិធីសាស្ត្រវិទ្យាសាស្ត្រ ខ្នាត SI វ៉ិចទ័រ ចលនាត្រង់ស្មើ-ប្រែប្រួលស្មើ ក្រាហ្វ (v-t) និងចលនាធ្លាក់សេរី",
      description_en: "Scientific method, SI units, vectors, uniform/accelerated linear motion, velocity graphs, and free fall",
      icon: "🏎️",
      difficulty: "easy",
      lessonIds: [
        "les-g10-phys-07",
        "les-g10-phys-01",
        "les-g10-phys-06",
        "les-g10-phys-01-p1",
        "les-g10-phys-u1-exam",
      ],
    },
    {
      id: "unit-g10-phys-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ឌីណាមិច ច្បាប់ញូតុន កកិត និងទំនាញសកល",
      title_en: "Unit 2: Dynamics, Newton's Laws, Friction & Gravitation",
      description_km: "ច្បាប់ញូតុនទាំង ៣ (F = ma) កម្លាំងកកិត ប្លង់ទ្រេត-ខ្សែរ៉ក និងច្បាប់ទំនាញសកល F = G m₁m₂/r²",
      description_en: "Newton's three laws, static/kinetic friction, inclined planes & pulleys, and universal gravitation",
      icon: "⚙️",
      difficulty: "medium",
      lessonIds: [
        "les-g10-phys-02",
        "les-g10-phys-03",
        "les-g10-phys-08",
        "les-g10-phys-02-p1",
        "les-g10-phys-u2-exam",
      ],
    },
    {
      id: "unit-g10-phys-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ ការងារ អានុភាព និងច្បាប់រក្សាថាមពលមេកានិច",
      title_en: "Unit 3: Work, Power & Mechanical Energy Conservation",
      description_km: "ការងារ W = Fd cos θ អានុភាព P = W/t ថាមពលស៊ីនេទិច-ប៉ូតង់ស្យែល និងការអភិរក្ស Em = Ek + Ep",
      description_en: "Mechanical work, power output, work-energy theorem, and conservation of mechanical energy",
      icon: "⚡",
      difficulty: "medium",
      lessonIds: [
        "les-g10-phys-04",
        "les-g10-phys-05",
        "les-g10-phys-05-p1",
        "les-g10-phys-u3-exam",
      ],
    },
    {
      id: "unit-g10-phys-4",
      unitNumber: 4,
      title_km: "ជំពូកទី ៤ ៖ ទែម៉ូឌីណាមិច ចរន្តឆ្លាស់-ត្រង់ស្វូ និងអុបទិចថ្នាក់ទី ១០",
      title_en: "Unit 4: Thermodynamics, AC Transformers & Geometrical Optics",
      description_km: "សីតុណ្ហភាព-កម្តៅ Q = mcΔT, ឡាតង់ mL, ចរន្តឆ្លាស់-ត្រង់ស្វូ, សមីការឡង់ទី 1/f = 1/p + 1/p' និងវិញ្ញាសាថ្នាក់ទី ១០",
      description_en: "Heat capacity & latent heat, AC transformers, thin-lens equations, and Grade 10 physics capstone",
      icon: "🔥",
      difficulty: "hard",
      lessonIds: [
        "les-g10-phys-09",
        "les-g10-phys-10",
        "les-g10-phys-10-p1",
        "les-g10-phys-u4-exam",
      ],
    },
  ],

  "10-chemistry": [
    {
      id: "unit-g10-chem-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ អាតូម",
      title_en: "Unit 1: Atoms",
      description_km: "ទ្រឹស្ដីអាតូម ទម្រង់អាតូម អ៊ីសូតូប ម៉ាសអាតូមមធ្យម និងកម្រងអេឡិចត្រុង (MoEYS Ch. 1)",
      description_en: "Atomic theory, atomic structure, isotopes, and s/p/d/f electron configurations",
      icon: "⚛️",
      difficulty: "easy",
      lessonIds: [
        "les-g10-chem-01",
        "les-g10-chem-06",
        "les-g10-chem-01-p1",
      ],
    },
    {
      id: "unit-g10-chem-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ តារាងខួបនៃធាតុគីមី",
      title_en: "Unit 2: Periodic Table of Elements",
      description_km: "លក្ខណៈនៃតារាងខួប ការសិក្សាធាតុតាមក្រុម និងបម្រែបម្រួលលក្ខណៈគីមី (MoEYS Ch. 2)",
      description_en: "Periodic table organization, periodic trends, and alkali/halogen group studies",
      icon: "📋",
      difficulty: "medium",
      lessonIds: [
        "les-g10-chem-02",
        "les-g10-chem-u1-exam",
      ],
    },
    {
      id: "unit-g10-chem-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ សម្ព័ន្ធគីមី និងទម្រង់អង្គធាតុរឹង",
      title_en: "Unit 3: Chemical Bonding & Solid Structure",
      description_km: "សម្ព័ន្ធអ៊ីយ៉ុង កូវ៉ាឡង់ប៉ូលែ-មិនប៉ូលែ រូបមន្តឡឺវីស និងទម្រង់អង្គធាតុរឹង (MoEYS Ch. 3)",
      description_en: "Ionic/covalent/metallic bonding, Lewis structures, and crystal lattice solid structures",
      icon: "🧪",
      difficulty: "medium",
      lessonIds: [
        "les-g10-chem-03",
        "les-g10-chem-07",
        "les-g10-chem-03-p1",
        "les-g10-chem-u2-exam",
      ],
    },
    {
      id: "unit-g10-chem-4",
      unitNumber: 4,
      title_km: "ជំពូកទី ៤ ៖ គីមីសរីរាង្គ",
      title_en: "Unit 4: Organic Chemistry",
      description_km: "ប្រេងកាតនិងឥន្ធនៈ អាល់កាន អ៊ីដ្រូកាបួមិនទាន់ឆ្អែត បង់សែន និងជីគីមី N-P-K (MoEYS Ch. 4)",
      description_en: "Petroleum & fuels, alkanes, unsaturated hydrocarbons, benzene aromatics, and chemical fertilizers",
      icon: "🛢️",
      difficulty: "hard",
      lessonIds: [
        "les-g10-chem-09",
        "les-g10-chem-10",
        "les-g10-chem-10-p1",
        "les-g10-chem-u4-exam",
      ],
    },
  ],

  "10-biology": [
    {
      id: "unit-g10-bio-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ នានាភាពនៃភាវៈរស់",
      title_en: "Unit 1: Diversity of Living Things",
      description_km: "ចំណែកថ្នាក់ភាវៈរស់ វីរុស-បាក់តេរី ប្រូទីស ផ្សិត និងនានាភាពនៃរុក្ខជាតិ-សត្វ",
      description_en: "Taxonomy and phylogenetic trees, viruses and bacteria, protists, fungi, and plant/animal diversity",
      icon: "🦋",
      difficulty: "easy",
      lessonIds: [
        "les-g10-bio-10",
        "les-g10-bio-11",
        "les-g10-bio-12",
        "les-g10-bio-13",
      ],
    },
    {
      id: "unit-g10-bio-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ឯកសណ្ឋានភាពនៃភាវៈរស់",
      title_en: "Unit 2: Unity of Living Things (Cells)",
      description_km: "កោសិកាប្រូការីយ៉ូត vs អឺការីយ៉ូត ធាតុកោសិកា ភ្នាសប្លាស្មា អូស្មូស និងដឹកជញ្ជូនសកម្ម",
      description_en: "Prokaryotic vs eukaryotic cell architecture, organelles, membrane transport, and osmosis",
      icon: "🧫",
      difficulty: "medium",
      lessonIds: [
        "les-g10-bio-07",
        "les-g10-bio-08",
        "les-g10-bio-08-p1",
        "les-g10-bio-u2-exam",
      ],
    },
    {
      id: "unit-g10-bio-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ មេតាបូលីស",
      title_en: "Unit 3: Metabolism (Photosynthesis & Respiration)",
      description_km: "ក្លរ៉ូប្លាស (ដំណាក់កាលពន្លឺ-Calvin) មីតូកុងឌ្រី (គ្លីកូលីស-Krebs-ETC 36–38 ATP) និងការឡើងមេ",
      description_en: "Photosynthesis in chloroplasts, mitochondrial cellular respiration (ATP yield), and fermentation",
      icon: "🌿",
      difficulty: "medium",
      lessonIds: [
        "les-g10-bio-09",
        "les-g10-bio-03",
        "les-g10-bio-03-p1",
        "les-g10-bio-u3-exam",
      ],
    },
    {
      id: "unit-g10-bio-4",
      unitNumber: 4,
      title_km: "ជំពូកទី ៤ ៖ ជីវវិទ្យាមនុស្ស",
      title_en: "Unit 4: Human Biology (Skeletal & Muscular Systems)",
      description_km: "ប្រព័ន្ធគ្រោងឆ្អឹង ២០៦ កំណាត់ សន្លាក់ឆ្អឹង និងប្រព័ន្ធសាច់ដុំទាំង ៣ ប្រភេទ (Actin-Myosin)",
      description_en: "Human skeletal system (axial/appendicular, joints) and muscular system (antagonistic pairs, sliding filaments)",
      icon: "🦴",
      difficulty: "medium",
      lessonIds: [
        "les-g10-bio-14",
        "les-g10-bio-15",
      ],
    },
    {
      id: "unit-g10-bio-5",
      unitNumber: 5,
      title_km: "ជំពូកទី ៥ ៖ ជីវវិទ្យាក្នុងវិស័យកសិកម្ម",
      title_en: "Unit 5: Biology in Agriculture",
      description_km: "សមាសធាតុ និងស្រទាប់ដី ការថែរក្សាជីជាតិដី ការបង្កាត់ពូជ និងការផ្សាំ-តភ្ជាប់មែកដំណាំ",
      description_en: "Agricultural soil horizons and conservation, selective breeding, hybridization, and vegetative propagation",
      icon: "🌾",
      difficulty: "easy",
      lessonIds: [
        "les-g10-bio-16",
        "les-g10-bio-17",
      ],
    },
  ],

  "10-earth": [
    {
      id: "unit-g10-earth-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ភូគព្ភសាស្ត្ររូបវន្ត បន្ទះតិចតូនិច និងគ្រោះរញ្ជួយដី",
      title_en: "Unit 1: Physical Tectonics, Rock Deformation & Seismology",
      description_km: "តំបន់ Subduction និងក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក ផ្នត់ និងកំហុស រលករញ្ជួយដី P/S និងថាមពលមាត្រដ្ឋានរិចទ័រ",
      description_en: "Subduction trenches & Pacific Ring of Fire, anticlines/synclines & faults, P/S seismic waves, and Richter logarithmic energy",
      icon: "🌋",
      difficulty: "easy",
      lessonIds: [
        "les-g10-earth-01",
        "les-g10-earth-02",
        "les-g10-earth-06",
        "les-g10-earth-u1-exam",
      ],
    },
    {
      id: "unit-g10-earth-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ វដ្តថ្ម ធនធានរ៉ែប្រេងកាតកម្ពុជា និងភូគព្ភប្រវត្តិ",
      title_en: "Unit 2: Rock Cycle, Mineral Wealth & Geologic Time",
      description_km: "វដ្តថ្មម៉ាក់ម៉ា-កម្ទេចកំណ-ប្រែកំណើត មាត្រដ្ឋាន Mohs ច្បាប់ជាន់លើ អាយុកាលវិទ្យុសកម្ម C-14 និងរ៉ែកម្ពុជា",
      description_en: "Igneous/sedimentary/metamorphic rock pathways, Mohs hardness, superposition, C-14 half-life dating, and Cambodian minerals & oil basins",
      icon: "💎",
      difficulty: "medium",
      lessonIds: [
        "les-g10-earth-07",
        "les-g10-earth-05",
        "les-g10-earth-05-p1",
        "les-g10-earth-u2-exam",
      ],
    },
    {
      id: "unit-g10-earth-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ ជលសាស្ត្រ ទឹកក្រោមដី និងប្រព័ន្ធមេគង្គ-ទន្លេសាប",
      title_en: "Unit 3: Hydrogeology, Aquifers & Cambodia's River Systems",
      description_km: "ស្រទាប់ផ្ទុកទឹក Unconfined/Confined បញ្ហាជាតិអាសេនិចទន្លេមេគង្គ បាតុភូតច្រាសទឹកទន្លេសាប និងការការពារសំណឹកដី",
      description_en: "Aquifer porosity & artesian pressure, Mekong groundwater arsenic mitigation, Tonle Sap seasonal flow reversal, and watershed stewardship",
      icon: "💧",
      difficulty: "medium",
      lessonIds: [
        "les-g10-earth-03",
        "les-g10-earth-08",
        "les-g10-earth-03-p1",
        "les-g10-earth-u3-exam",
      ],
    },
    {
      id: "unit-g10-earth-4",
      unitNumber: 4,
      title_km: "ជំពូកទី ៤ ៖ បរិយាកាស ខ្យល់មូសុងកម្ពុជា និងការប្រែប្រួលអាកាសធាតុ",
      title_en: "Unit 4: Atmospheric Dynamics, Monsoons & Climate Resilience",
      description_km: "ស្រទាប់បរិយាកាស កម្លាំង Coriolis ខ្យល់មូសុងនិរតី/ឦសាន ផលផ្ទះកញ្ចក់ និងការបន្ស៊ាំអាកាសធាតុនៅកម្ពុជា",
      description_en: "Atmospheric pressure belts & Coriolis deflection, SW/NE monsoon engines, ENSO cycles, greenhouse warming, and national climate resilience",
      icon: "🌦️",
      difficulty: "hard",
      lessonIds: [
        "les-g10-earth-09",
        "les-g10-earth-04",
        "les-g10-earth-10",
        "les-g10-earth-u4-exam",
      ],
    },
  ],

  "10-history": [
    {
      id: "unit-g10-hist-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ប្រវត្តិសាស្ត្រកម្ពុជាសម័យកណ្តាល (ចតុមុខ លង្វែក ឧដុង្គ ១៤៣១–១៨៦៣)",
      title_en: "Unit 1: Middle Period Cambodia: Chaktomuk, Longvek & Oudong",
      description_km: "ការចាកចេញពីអង្គរ ១៤៣១ ក្រុងចតុមុខ សេដ្ឋកិច្ចពាណិជ្ជកម្មលង្វែក សម័យឧដុង្គ កំណែទម្រង់ព្រះបាទអង្គឌួង និងអាណាព្យាបាល ១៨៦៣",
      description_en: "Post-Angkor relocation (1431), Longvek citadel & maritime trade, Oudong era, King Ang Duong's reforms, and the 1863 treaty",
      icon: "🏯",
      difficulty: "easy",
      lessonIds: [
        "les-g10-hist-01",
        "les-g10-hist-02",
        "les-g10-hist-03",
        "les-g10-hist-04",
        "les-g10-hist-u1-exam",
      ],
    },
    {
      id: "unit-g10-hist-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ការផ្លាស់ប្តូរពិភពលោក (យុគភ្លឺស្វាង បដិវត្តន៍បារាំង និងឧស្សាហកម្ម)",
      title_en: "Unit 2: Early Modern Europe: Enlightenment, 1789 & Industrialization",
      description_km: "សម័យរឺណេសង់ ទស្សនវិជ្ជាភ្លឺស្វាង បដិវត្តន៍បារាំង ១៧៨៩ សិទ្ធិមនុស្ស បដិវត្តន៍ឧស្សាហកម្មទី១–២ និងមូលធននិយម",
      description_en: "Renaissance & Enlightenment ideas, French Revolution (1789), Industrial Revolutions 1–2, capitalism, and labor movements",
      icon: "⚙️",
      difficulty: "medium",
      lessonIds: [
        "les-g10-hist-05",
        "les-g10-hist-06",
        "les-g10-hist-07",
        "les-g10-hist-u2-exam",
      ],
    },
    {
      id: "unit-g10-hist-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ ចក្រពត្តិនិយម សង្គ្រាមលោកទាំង ២ និងការទាមទារឯករាជ្យ",
      title_en: "Unit 3: Colonialism, World Wars I & II & Asian Decolonization",
      description_km: "ចក្រពត្តិនិយមអាស៊ី កំណែទម្រង់មេជីជប៉ុន សង្គ្រាមលោកលើកទី១ (១៩១៤–១៨) វិបត្តិ ១៩២៩ និងសង្គ្រាមលោកលើកទី២ (១៩៣៩–៤៥)",
      description_en: "Southeast Asian colonization, Meiji Japan, World War I & Versailles, 1929 Great Depression, World War II, and decolonization",
      icon: "🌍",
      difficulty: "hard",
      lessonIds: [
        "les-g10-hist-08",
        "les-g10-hist-09",
        "les-g10-hist-10",
        "les-g10-hist-11",
        "les-g10-hist-u3-exam",
      ],
    },
  ],

  "10-geography": [
    {
      id: "unit-g10-geo-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ភូមិសាស្ត្ររូបវន្ត ធនធានធម្មជាតិ និងការអភិរក្សជីវចម្រុះ",
      title_en: "Unit 1: Physiography, Natural Resources & Biodiversity Conservation",
      description_km: "តំបន់ភូមិសាស្ត្រទាំង ៤ សក្តានុពលរ៉ែ ថាមពលស្អាត (វារីអគ្គិសនី-ពន្លឺព្រះអាទិត្យ) ឧទ្យានជាតិ និងតំបន់រ៉ាមសារ",
      description_en: "Cambodia's 4 physiographic regions, mineral wealth, clean energy mix, protected sanctuaries, Ramsar sites, and ecotourism",
      icon: "⛰️",
      difficulty: "easy",
      lessonIds: [
        "les-g10-geo-03",
        "les-g10-geo-01",
        "les-g10-geo-02",
        "les-g10-geo-u1-exam",
      ],
    },
    {
      id: "unit-g10-geo-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ប្រជាសាស្ត្រ ពីរ៉ាមីតអាយុ និងនគរូបនីយកម្ម",
      title_en: "Unit 2: Demography, Population Pyramids & Urbanization",
      description_km: "ដង់ស៊ីតេប្រជាជន គំរូផ្លាស់ប្តូរប្រជាសាស្ត្រ ពីរ៉ាមីតអាយុ ភាគលាភប្រជាសាស្ត្រ ចំណាកស្រុក និងទីក្រុងទំនើប",
      description_en: "Population density & growth, Demographic Transition Model, population pyramids, migration Push-Pull factors, and sustainable cities",
      icon: "👥",
      difficulty: "medium",
      lessonIds: [
        "les-g10-geo-04",
        "les-g10-geo-05",
        "les-g10-geo-06",
        "les-g10-geo-u2-exam",
      ],
    },
    {
      id: "unit-g10-geo-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ គមនាគមន៍ ពាណិជ្ជកម្មអន្តរជាតិ និងសមាហរណកម្មអាស៊ាន",
      title_en: "Unit 3: Transport Logistics, Global Trade & ASEAN Integration",
      description_km: "ផ្លូវល្បឿនលឿន កំពង់ផែសមុទ្រទឹកជ្រៅ តុល្យភាពពាណិជ្ជកម្ម SEZs ទេសចរណ៍វប្បធម៌ និងច្រករបៀងសេដ្ឋកិច្ចអាស៊ាន",
      description_en: "Expressways & deep-sea ports, trade balance & Special Economic Zones, cultural tourism, and ASEAN Economic Community (AEC)",
      icon: "🚢",
      difficulty: "hard",
      lessonIds: [
        "les-g10-geo-07",
        "les-g10-geo-08",
        "les-g10-geo-09",
        "les-g10-geo-u3-exam",
      ],
    },
  ],

  "10-english": [
    {
      id: "unit-g10-eng-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ កាលវេយ្យាករណ៍ និងសំឡេងកម្មវាចក (Tenses & Passive Voice)",
      title_en: "Unit 1: Academic Tenses & Passive Voice",
      description_km: "Present Perfect vs Past Simple, Past Continuous & Past Perfect និងការបំប្លែង Passive Voice ក្នុងអត្ថបទវិទ្យាសាស្ត្រ",
      description_en: "Present Perfect vs Past Simple, Past Continuous/Perfect event sequencing, and academic Passive Voice transformations",
      icon: "📖",
      difficulty: "easy",
      lessonIds: [
        "les-g10-eng-01",
        "les-g10-eng-03",
        "les-g10-eng-04",
        "les-g10-eng-u1-exam",
      ],
    },
    {
      id: "unit-g10-eng-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ លក្ខខណ្ឌ Modals ឃ្លាភ្ជាប់ និង Reported Speech",
      title_en: "Unit 2: Conditionals, Modals, Relative Clauses & Reported Speech",
      description_km: "First & Second Conditionals, Modals of Obligation/Deduction, Defining vs Non-Defining Clauses និង Reported Speech",
      description_en: "Type 1 & 2 conditionals, formal discourse connectors, modals of deduction/obligation, relative clauses, and reported speech",
      icon: "🧩",
      difficulty: "medium",
      lessonIds: [
        "les-g10-eng-02",
        "les-g10-eng-05",
        "les-g10-eng-06",
        "les-g10-eng-u2-exam",
      ],
    },
    {
      id: "unit-g10-eng-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ វាក្យសព្ទ អំណានវប្បធម៌ខ្មែរ និងសំណេរផ្លូវការ",
      title_en: "Unit 3: Word Formation, Cambodian Reading & Formal Writing",
      description_km: "បុព្វបទ-បច្ច័យពាក្យ អំណានបរិបទកម្ពុជា-STEM សំណេរកថាខណ្ឌពិភាក្សា និងអ៊ីមែលផ្លូវការ",
      description_en: "Prefixes/suffixes in context, reading passages on Angkor/Mekong ecology, structured paragraphs, and formal correspondence",
      icon: "✍️",
      difficulty: "hard",
      lessonIds: [
        "les-g10-eng-07",
        "les-g10-eng-08",
        "les-g10-eng-09",
        "les-g10-eng-u3-exam",
      ],
    },
    {
      id: "unit-g10-eng-4",
      unitNumber: 4,
      title_km: "ជំពូកទី ៤ (MoEYS Units 1–25) ៖ សញ្ជាតិ អារម្មណ៍ ម្ហូបអាហារ និងគម្រោងអនាគត",
      title_en: "Unit 4 (MoEYS Units 1–25): Nationalities, Feelings, Food & Intentions",
      description_km: "So/Neither & សញ្ជាតិ (Units 1–6), -ed/-ing (Units 7–12), Too much/many/enough (Units 13–18), Appearance vs Personality & Intentions (Units 21–25)",
      description_en: "Nationalities & So/Neither (Units 1–6), -ed/-ing adjectives (Units 7–12), recipes & quantifiers (Units 13–18), appearance & intentions (Units 21–25)",
      icon: "🎓",
      difficulty: "hard",
      lessonIds: [
        "les-g10-eng-10",
        "les-g10-eng-11",
        "les-g10-eng-12",
        "les-g10-eng-13",
      ],
    },
  ],

  "10-ict": [
    {
      id: "unit-g10-ict-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ក្បួនដោះស្រាយបញ្ហា Flowchart និងតក្កវិទ្យា (Algorithms)",
      title_en: "Unit 1: Algorithms, Pseudocode & Flowchart Logic",
      description_km: "ការបំបែកបញ្ហា Algorithm និង Pseudo-code និមិត្តសញ្ញា Flowchart ស្តង់ដារ លក្ខខណ្ឌ IF-ELSE រង្វិលជុំ និង Trace Table",
      description_en: "Problem decomposition, pseudocode, ISO flowchart symbols, branching decisions, iteration loops, and dry-run trace tables",
      icon: "🔀",
      difficulty: "easy",
      lessonIds: [
        "les-g10-ict-01",
        "les-g10-ict-02",
        "les-g10-ict-03",
        "les-g10-ict-u1-exam",
      ],
    },
    {
      id: "unit-g10-ict-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ការសរសេរកម្មវិធី Python គ្រឹះ (Variables, Logic & Loops)",
      title_en: "Unit 2: Python Programming Foundations & Control Flow",
      description_km: "អថេរ ប្រភេទទិន្នន័យ (int/float/str/bool) លក្ខខណ្ឌ if/elif/else រង្វិលជុំ for/while អនុគមន៍ def និងការកែលម្អកូដ",
      description_en: "Python variables & data types, boolean expressions, if/elif/else branching, range loops, reusable def functions, and debugging",
      icon: "🐍",
      difficulty: "medium",
      lessonIds: [
        "les-g10-ict-04",
        "les-g10-ict-05",
        "les-g10-ict-06",
        "les-g10-ict-u2-exam",
      ],
    },
    {
      id: "unit-g10-ict-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ មូលដ្ឋានទិន្នន័យ បណ្ដាញ សន្តិសុខសាយប័រ និងវិញ្ញាសាថ្នាក់ទី ១០",
      title_en: "Unit 3: Databases, Networks, Cybersecurity & Grade 10 Capstone",
      description_km: "តារាងទិន្នន័យ Primary/Foreign Key & SQL SELECT អាសយដ្ឋាន IP/DNS សន្តិសុខសាយប័រ ការអ៊ិនគ្រីប និងវិញ្ញាសាបញ្ចប់ថ្នាក់ទី ១០",
      description_en: "Relational tables, Primary/Foreign keys & SQL SELECT, IP/DNS networking, encryption & cyber hygiene, and Grade 10 ICT capstone",
      icon: "🔐",
      difficulty: "hard",
      lessonIds: [
        "les-g10-ict-07",
        "les-g10-ict-08",
        "les-g10-ict-09",
        "les-g10-ict-u3-exam",
      ],
    },
  ],

  "11-mathematics": [
    {
      id: "unit-g11-math-1",
      unitNumber: 1,
      difficulty: "medium",
      title_km: "ជំពូកទី ១ ៖ ស្វ៊ីត និងអនុមានរួមគណិតវិទ្យា",
      title_en: "Unit 1: Sequences & Mathematical Induction",
      description_km: "ផលបូកតួនៃស្វ៊ីតផ្សេងៗ ទំនាក់ទំនងតួនៃស្វ៊ីត និងវិចារអនុមានរួម",
      description_en: "Arithmetic & geometric sequences, series sums Sn, recurrence relations, and mathematical induction",
      icon: "📈",
      lessonIds: [
        "les-g11-math-01",
        "les-g11-math-15",
        "les-g11-math-07",
        "les-g11-math-16",
        "les-g11-math-17",
        "les-g11-math-18",
      ],
    },
    {
      id: "unit-g11-math-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ អនុគមន៍អិចស្ប៉ូណង់ស្យែល និងលោការីត",
      title_en: "Unit 2: Exponential & Logarithmic Functions",
      description_km: "អនុគមន៍អិចស្ប៉ូណង់ស្យែល អនុគមន៍លោការីត សមីការ និងវិសមីការ",
      description_en: "Exponential and logarithmic functions, log laws, equations, and inequalities",
      icon: "📊",
      lessonIds: [
        "les-g11-math-29",
        "les-g11-math-30",
      ],
    },
    {
      id: "unit-g11-math-3",
      unitNumber: 3,
      difficulty: "easy",
      title_km: "ជំពូកទី ៣ ៖ សមីការ និងវិសមីការត្រីកោណមាត្រ",
      title_en: "Unit 3: Trigonometric Equations & Inequalities",
      description_km: "រង្វង់ត្រីកោណមាត្រ រូបមន្តគ្រឹះ រូបមន្តបម្លែង សមីការត្រីកោណមាត្រ និងវិសមីការ",
      description_en: "Trigonometric circle, fundamental identities, Simpson transformations, auxiliary angles, and trigonometric inequalities",
      icon: "📐",
      lessonIds: [
        "les-g11-math-06",
        "les-g11-math-05",
        "les-g11-math-11",
        "les-g11-math-12",
        "les-g11-math-13",
        "les-g11-math-14",
      ],
    },
    {
      id: "unit-g11-math-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ បំលែងលីនេអ៊ែរ",
      title_en: "Unit 4: Linear Transformations",
      description_km: "និយមន័យបំលែងលីនេអ៊ែរ ម៉ាទ្រីស 2×2 ការបង្វិល ឆ្លុះ និងពង្រីកក្នុងប្លង់",
      description_en: "Linear transformations in R², 2×2 matrices, rotations, reflections, and scaling",
      icon: "🔄",
      lessonIds: [
        "les-g11-math-31",
      ],
    },
    {
      id: "unit-g11-math-5",
      unitNumber: 5,
      difficulty: "medium",
      title_km: "ជំពូកទី ៥ ៖ លីមីត និងដេរីវេ",
      title_en: "Unit 5: Limits & Derivatives",
      description_km: "លីមីតនៃអនុគមន៍ រាងមិនកំណត់ រូបមន្តដេរីវេ សមីការបន្ទាត់ប៉ះ និងទិសដៅអថេរភាព",
      description_en: "Limits of functions, indeterminate forms 0/0 and inf/inf, derivative formulas, tangent lines, and monotonicity extrema",
      icon: "⚡",
      lessonIds: [
        "les-g11-math-02",
        "les-g11-math-19",
        "les-g11-math-03",
        "les-g11-math-04",
        "les-g11-math-20",
        "les-g11-math-21",
      ],
    },
    {
      id: "unit-g11-math-6",
      unitNumber: 6,
      difficulty: "hard",
      title_km: "ជំពូកទី ៦ ៖ ប្រូបាប",
      title_en: "Unit 6: Probability & Combinatorics",
      description_km: "គោលការណ៍រាប់ ចម្លាស់ បន្សំ C_n^k ប្រូបាបក្លាស៊ិក និងប្រូបាបមានលក្ខខណ្ឌ",
      description_en: "Counting principles, permutations, combinations, classical probability, and conditional probability",
      icon: "🎲",
      lessonIds: [
        "les-g11-math-25",
        "les-g11-math-26",
        "les-g11-math-27",
        "les-g11-math-10",
        "les-g11-math-28",
      ],
    },
    {
      id: "unit-g11-math-7",
      unitNumber: 7,
      difficulty: "hard",
      title_km: "ជំពូកទី ៧ ៖ ចំនួនកុំផ្លិច",
      title_en: "Unit 7: Complex Numbers",
      description_km: "ទម្រង់ពីជគណិត ទម្រង់ត្រីកោណមាត្រ រូបមន្ត De Moivre ឫសទី n និងអនុវត្តន៍ធរណីមាត្រ",
      description_en: "Algebraic and trigonometric forms, De Moivre's theorem, nth roots, and complex plane geometry",
      icon: "🌀",
      lessonIds: [
        "les-g11-math-32",
        "les-g11-math-33",
        "les-g11-math-34",
        "les-g11-math-35",
      ],
    },
    {
      id: "unit-g11-math-8",
      unitNumber: 8,
      difficulty: "hard",
      title_km: "ជំពូកទី ៨ ៖ វ៉ិចទ័រក្នុងលំហ",
      title_en: "Unit 8: Vectors & Geometry in Space",
      description_km: "ទីតាំងធៀប បន្ទាត់កែងនឹងប្លង់ ទ្រឹស្តីបទមុំបីកែង វ៉ិចទ័រក្នុងលំហ និងសមីការប្លង់",
      description_en: "Lines and planes in space, spatial perpendicularity, three perpendiculars theorem, vectors, and plane equations",
      icon: "🧊",
      lessonIds: [
        "les-g11-math-08",
        "les-g11-math-22",
        "les-g11-math-09",
        "les-g11-math-23",
        "les-g11-math-24",
      ],
    },
  ],

  "11-khmer": [
    {
      id: "unit-g11-khmer-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ អក្សរសិល្ប៍ទំនើប៖ ស៊ីមអ្នកបរឡាន និងមាលាដួងចិត្ត",
      title_en: "Unit 1: Modern Realism: Sim the Driver & Mealea Doung Chett",
      description_km: "ការវិភាគវណ្ណៈកម្មករ ស្នេហាជាតិ និងទស្សនៈបញ្ញវន្តខ្មែរក្នុងអក្សរសិល្ប៍ទំនើប",
      description_en: "Working-class solidarity, patriotism, and modern realism in 20th-century literature",
      icon: "🚚",
      difficulty: "medium",
      lessonIds: ["les-g11-khmer-01", "les-g11-khmer-02"],
    },
  ],

  "11-english": [
    {
      id: "unit-g11-eng-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ (MoEYS Units 1–9) ៖ ទំនាក់ទំនង ច្បាប់ ទំនៀមទម្លាប់ និងបេតិកភណ្ឌ",
      title_en: "Unit 1 (MoEYS Units 1–9): Communication, Rules, Customs & Heritage",
      description_km: "Past Simple & Directions (Units 1–3), Mustn't vs Shouldn't (Units 4–6), Relative Clauses & Heritage (Units 7–9)",
      description_en: "Meeting friends & directions (Units 1–3), rules vs customs (Units 4–6), and relative clauses in Cambodian heritage (Units 7–9)",
      icon: "🔤",
      difficulty: "medium",
      lessonIds: ["les-g11-eng-01", "les-g11-eng-02", "les-g11-eng-03"],
    },
    {
      id: "unit-g11-eng-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ (MoEYS Units 10–20) ៖ គ្រោះធម្មជាតិ Tag Questions, Passive និងសំណេរ B1",
      title_en: "Unit 2 (MoEYS Units 10–20): Disasters, Tag Questions, Passive & B1 Writing",
      description_km: "Natural Disasters & Tag Questions (Unit 10), Passive Voice ក្នុងព័ត៌មាន (Units 11–15), និង Opinion Essays (Units 16–20)",
      description_en: "Natural disasters & tag questions (Unit 10), news Passive Voice (Units 11–15), and B1 opinion writing (Units 16–20)",
      icon: "✍️",
      difficulty: "hard",
      lessonIds: ["les-g11-eng-04", "les-g11-eng-05", "les-g11-eng-06"],
    },
  ],

  "11-history": [
    {
      id: "unit-g11-hist-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ប្រវត្តិសាស្ត្រពិភពលោក",
      title_en: "Unit 1: World History (1860–1945 & UN)",
      description_km: "អាមេរិក អឺរ៉ុប ចិន-ជប៉ុន សង្គ្រាមលោកលើកទី ១ (1914–1918) វិបត្តិ 1929 សង្គ្រាមលោកលើកទី ២ និងអង្គការ UN",
      description_en: "USA, Europe, China/Japan, WWI & League of Nations, Interwar period, WWII, and United Nations",
      icon: "🌍",
      difficulty: "medium",
      lessonIds: [
        "les-g11-hist-03",
        "les-g11-hist-04",
        "les-g11-hist-05",
        "les-g11-hist-06",
        "les-g11-hist-07",
      ],
    },
    {
      id: "unit-g11-hist-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ប្រវត្តិសាស្ត្រប្រទេសកម្ពុជា",
      title_en: "Unit 2: Cambodian History (Chaktomuk to Oudong)",
      description_km: "សម័យចតុមុខ សតវត្សទី ១៥ សម័យលង្វែក សម័យឧដុង្គ (1620–1863) និងអរិយធម៌ខ្មែរក្រោយសម័យអង្គរ",
      description_en: "Chaktomuk era, Longvek era, Oudong era (1620–1863), and post-Angkor Khmer civilization",
      icon: "🏛️",
      difficulty: "medium",
      lessonIds: [
        "les-g11-hist-08",
        "les-g11-hist-09",
        "les-g11-hist-10",
        "les-g11-hist-11",
      ],
    },
    {
      id: "unit-g11-hist-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ ប្រវត្តិសាស្ត្រតំបន់ និងអាស៊ីប៉ាស៊ីហ្វិក",
      title_en: "Unit 3: Regional & Asia-Pacific History",
      description_km: "ឥណ្ឌូណេស៊ី ម៉ាឡេស៊ី សិង្ហបុរី ហ្វីលីពីន កូរ៉េ នូវែលសេឡង់ និងអូស្ត្រាលី",
      description_en: "Indonesia, Malaysia, Singapore, Philippines, Korea, New Zealand, and Australia",
      icon: "🌏",
      difficulty: "medium",
      lessonIds: [
        "les-g11-hist-12",
        "les-g11-hist-13",
        "les-g11-hist-14",
      ],
    },
  ],

  "11-geography": [
    {
      id: "unit-g11-geo-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ នគរូបនីយកម្ម និងតំបន់សេដ្ឋកិច្ចពិសេស",
      title_en: "Unit 1: Urbanization, SEZs & Infrastructure",
      description_km: "ការរីកចម្រើននៃរាជធានីភ្នំពេញ តំបន់សេដ្ឋកិច្ចពិសេស ផ្លូវល្បឿនលឿន និងកំពង់ផែទឹកជ្រៅ",
      description_en: "Urban growth, industrial SEZ corridors, expressway networks, and deep-sea ports",
      icon: "🏙️",
      difficulty: "medium",
      lessonIds: ["les-g11-geo-01", "les-g11-geo-02"],
    },
  ],

  "11-physics": [
    {
      id: "unit-g11-phys-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ អគ្គិសនីស្ទាទិច និងកុងដង់សាទ័រ",
      title_en: "Unit 1: Electrostatics & Capacitance",
      description_km: "ច្បាប់គូឡុំ ដែនអគ្គិសនី ប៉ូតង់ស្យែល និងកាប៉ាស៊ីតង់កុងដង់សាទ័រ C = Q / U",
      description_en: "Coulomb's law, electric field/potential, and capacitance stored energy",
      icon: "⚡",
      lessonIds: ["les-g11-phys-01", "les-g11-phys-02", "les-g11-phys-03"],
    },
    {
      id: "unit-g11-phys-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ចរន្តអគ្គិសនីជាប់ និងច្បាប់អូមសម្រាប់សៀគ្វីទាំងមូល",
      title_en: "Unit 2: DC Circuits & Closed Loop Ohm's Law",
      description_km: "កម្លាំងអគ្គិសនីចលករ E រេស៊ីស្តង់ក្នុង r ច្បាប់អូម I = E/(R+r) និងការផ្គុំប្រភព",
      description_en: "Internal resistance, closed circuit EMF, cell groupings, and generator power efficiency",
      icon: "🔋",
      lessonIds: ["les-g11-phys-06", "les-g11-phys-08"],
    },
    {
      id: "unit-g11-phys-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ ដែនម៉ាញេទិច និងកម្លាំងអេឡិចត្រូម៉ាញេទិច",
      title_en: "Unit 3: Magnetic Fields & Electromagnetic Forces",
      description_km: "ដែនម៉ាញេទិចនៃចរន្ត កម្លាំងឡូរ៉ិន និងកម្លាំងឡាប្លាសលើខ្សែចម្លង",
      description_en: "Magnetic fields of currents, Lorentz force on charges, and Laplace force on conductors",
      icon: "🧲",
      lessonIds: ["les-g11-phys-04", "les-g11-phys-07", "les-g11-phys-09"],
    },
    {
      id: "unit-g11-phys-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ អាំងឌុចស្យុងអេឡិចត្រូម៉ាញេទិច និងអូតូអាំងឌុចស្យុង",
      title_en: "Unit 4: Electromagnetic & Self Induction",
      description_km: "ហ្វ្លុចម៉ាញេទិច ច្បាប់ហ្វារ៉ាដេ e = -dΦ/dt ច្បាប់ឡិន្ស និងអូតូអាំងឌុចស្យុង L",
      description_en: "Faraday's law of induction, Lenz's law, and self-inductance L with magnetic energy",
      icon: "🔄",
      lessonIds: ["les-g11-phys-05", "les-g11-phys-10"],
    },
  ],

  "11-chemistry": [
    {
      id: "unit-g11-chem-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ ការគណនាក្នុងគីមី",
      title_en: "Unit 1: Chemical Calculations",
      description_km: "រូបមន្តនិងសមីការគីមី ចំនួនម៉ូល n = m/M និងស្តូគ្យូម៉េទ្រី (MoEYS Ch. 1)",
      description_en: "Chemical formulas, balancing equations, mole calculations, and stoichiometry",
      icon: "⚖️",
      lessonIds: ["les-g11-chem-11"],
    },
    {
      id: "unit-g11-chem-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ លោហៈ",
      title_en: "Unit 2: Metals & Metallurgy",
      description_km: "លក្ខណៈលោហៈ ស៊េរីសកម្មភាពគីមី និងយោបកលោហៈពីរ៉ែ (MoEYS Ch. 2)",
      description_en: "Physical and chemical properties of metals, activity series, and metal extraction",
      icon: "⚙️",
      lessonIds: ["les-g11-chem-12"],
    },
    {
      id: "unit-g11-chem-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ អុកស៊ីតកម្ម រេដុកម្ម និងអេឡិចត្រូគីមី",
      title_en: "Unit 3: Oxidation, Reduction & Electrochemistry",
      description_km: "ចំនួនអុកស៊ីតកម្ម ប៉ូតង់ស្យែល E° ថ្មពិលអេឡិចត្រូគីមី និងអគ្គិសនីវិភាគ (MoEYS Ch. 3)",
      description_en: "Redox in aqueous solution, redox potentials, oxidation numbers, cells, and electrolysis",
      icon: "🔋",
      lessonIds: ["les-g11-chem-13"],
    },
    {
      id: "unit-g11-chem-4",
      unitNumber: 4,
      difficulty: "medium",
      title_km: "ជំពូកទី ៤ ៖ ប្រតិកម្មគីមី និងថាមពល",
      title_en: "Unit 4: Chemical Reactions & Energy",
      description_km: "ថាមពលគីមី កម្ដៅប្រតិកម្ម ΔH និងច្បាប់ Hess (MoEYS Ch. 4)",
      description_en: "Chemical energy, exothermic/endothermic reactions, enthalpy ΔH, and Hess's law",
      icon: "🔥",
      lessonIds: ["les-g11-chem-14"],
    },
    {
      id: "unit-g11-chem-5",
      unitNumber: 5,
      difficulty: "medium",
      title_km: "ជំពូកទី ៥ ៖ សមាសធាតុអសរីរាង្គ",
      title_en: "Unit 5: Inorganic Compounds",
      description_km: "អាម៉ូញ៉ាក់ (NH₃) អាស៊ីតស៊ុលផួរិច (H₂SO₄) និងសមាសធាតុកាល់ស្យូម (MoEYS Ch. 5)",
      description_en: "Industrial synthesis and properties of ammonia, sulfuric acid, and calcium compounds",
      icon: "🏭",
      lessonIds: ["les-g11-chem-15"],
    },
    {
      id: "unit-g11-chem-6",
      unitNumber: 6,
      difficulty: "medium",
      title_km: "ជំពូកទី ៦ ៖ ស្តេរ៉េអូគីមី",
      title_en: "Unit 6: Stereochemistry",
      description_km: "ធរណីមាត្រនៃម៉ូលេគុល VSEPR និងរូបសណ្ឋានម៉ូលេគុល (MoEYS Ch. 6)",
      description_en: "VSEPR molecular geometry, bond angles, and molecular conformations",
      icon: "💎",
      lessonIds: ["les-g11-chem-16"],
    },
    {
      id: "unit-g11-chem-7",
      unitNumber: 7,
      difficulty: "hard",
      title_km: "ជំពូកទី ៧ ៖ គីមីសរីរាង្គ",
      title_en: "Unit 7: Organic Chemistry",
      description_km: "អាល់កុលនិងអេទែ អាល់ដេអ៊ីតនិងសេតូន និងអាស៊ីតកាបុកស៊ីលិច (MoEYS Ch. 7)",
      description_en: "Alcohols & ethers, aldehydes & ketones, and carboxylic acids",
      icon: "🧪",
      lessonIds: ["les-g11-chem-05", "les-g11-chem-09", "les-g11-chem-10", "les-g11-chem-17"],
    },
  ],

  "11-biology": [
    {
      id: "unit-g11-bio-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ កោសិកា",
      title_en: "Unit 1: Cells",
      description_km: "សមាសធាតុគីមីក្នុងកោសិកា រូបផ្ដុំ-នាទីធាតុកោសិកា ចំណែកមីតូស និងរូបផ្ដុំសារពាង្គកាយរស់",
      description_en: "Chemical components of cells, prokaryotic/eukaryotic organelles, mitosis, and biological organization",
      icon: "🔬",
      lessonIds: ["les-g11-bio-11", "les-g11-bio-12", "les-g11-bio-13"],
    },
    {
      id: "unit-g11-bio-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ការបន្តពូជនិងការលូតលាស់",
      title_en: "Unit 2: Reproduction & Growth",
      description_km: "ចំណែកមេយ៉ូស កំណស្ពែម-អូវុល ការបង្កកំណើត និងការលូតលាស់អំប្រ៊ីយ៉ុង (ស្រទាប់កោសិកាទាំង ៣)",
      description_en: "Meiosis, gametogenesis (spermatogenesis & oogenesis), cleavage, gastrulation, and germ layers",
      icon: "🌱",
      lessonIds: ["les-g11-bio-14", "les-g11-bio-15"],
    },
    {
      id: "unit-g11-bio-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ តំណពូជ",
      title_en: "Unit 3: Inheritance & Chromosomes",
      description_km: "ច្បាប់ម៉ង់ដែល (3:1, 9:3:3:1) ក្រូម៉ូសូមមនុស្ស 46 ការកំណត់ភេទ XX/XY និងតំណពូជភ្ជាប់ក្រូម៉ូសូម X",
      description_en: "Mendelian inheritance laws, human karyotype, XX/XY sex determination, X-linked traits, and trisomy 21",
      icon: "🧬",
      lessonIds: ["les-g11-bio-16", "les-g11-bio-17"],
    },
    {
      id: "unit-g11-bio-4",
      unitNumber: 4,
      difficulty: "easy",
      title_km: "ជំពូកទី ៤ ៖ អាហារនិងការរំលាយអាហាររបស់មនុស្ស",
      title_en: "Unit 4: Food & Human Digestion",
      description_km: "សារធាតុចិញ្ចឹមទាំង ៦ កង្វះវីតាមីន អង់ស៊ីមរំលាយអាហារ (មាត់ ក្រពះ ពោះវៀនតូច) និងវីឡុស",
      description_en: "Six essential nutrients, vitamin deficiencies, digestive enzymes across GI organs, and villi absorption",
      icon: "🍎",
      lessonIds: ["les-g11-bio-18", "les-g11-bio-19"],
    },
    {
      id: "unit-g11-bio-5",
      unitNumber: 5,
      difficulty: "medium",
      title_km: "ជំពូកទី ៥ ៖ បណ្ដូរឧស្ម័ននិងការបញ្ចេញចោលរបស់សត្វ",
      title_en: "Unit 5: Gas Exchange & Excretion in Animals",
      description_km: "សរីរាង្គដង្ហើមសត្វ បណ្ដូរ O₂/CO₂ នៅថង់សួត កាកសំណល់អាសូត និងណេផ្រុងក្នុងតម្រងនោម",
      description_en: "Animal respiratory surfaces, human alveoli gas exchange, nitrogenous wastes, and nephron filtration",
      icon: "🫁",
      lessonIds: ["les-g11-bio-20", "les-g11-bio-21"],
    },
    {
      id: "unit-g11-bio-6",
      unitNumber: 6,
      difficulty: "hard",
      title_km: "ជំពូកទី ៦ ៖ ប្រតិកម្មរវាងសត្វនិងមជ្ឈដ្ឋាន",
      title_en: "Unit 6: Animal Response to Environment",
      description_km: "បេះដូង 4 ថត របត់ឈាម ក្រុមឈាម ABO ភាពស៊ាំ និងថេរលំនឹង (សីតុណ្ហភាព ADH អាំងស៊ុយលីន)",
      description_en: "Four-chambered heart, double circulation, ABO blood groups, immunity, and negative-feedback homeostasis",
      icon: "❤️",
      lessonIds: ["les-g11-bio-22", "les-g11-bio-23"],
    },
    {
      id: "unit-g11-bio-7",
      unitNumber: 7,
      difficulty: "medium",
      title_km: "ជំពូកទី ៧ ៖ រូបផ្ដុំរុក្ខជាតិមានសរសៃនាំ",
      title_en: "Unit 7: Structure of Vascular Plants",
      description_km: "ជាលិការុក្ខជាតិ (ស៊ីឡែម ផ្លូអែម) រចនាសម្ព័ន្ធឫស ដើមម៉ូណូកូត-ឌីកូត និងស្លឹក-ស្តូម៉ាត",
      description_en: "Plant tissue systems, taproot vs fibrous root water uptake, monocot/dicot stems, and leaf stomata",
      icon: "🌿",
      lessonIds: ["les-g11-bio-24", "les-g11-bio-25", "les-g11-bio-26"],
    },
    {
      id: "unit-g11-bio-8",
      unitNumber: 8,
      difficulty: "easy",
      title_km: "ជំពូកទី ៨ ៖ ជីវវិទ្យានិងសុខភាព",
      title_en: "Unit 8: Biology & Health",
      description_km: "ភ្នាក់ងារបង្កជំងឺ (វីរុស បាក់តេរី) វ៉ាក់សាំង ថ្នាំផ្សះ សន្ទស្សន៍ BMI និងការបង្ការជំងឺមិនឆ្លង",
      description_en: "Pathogens, vaccination, responsible antibiotic use, BMI calculation, and lifestyle disease prevention",
      icon: "🩺",
      lessonIds: ["les-g11-bio-27", "les-g11-bio-28"],
    },
  ],

  "11-earth": [
    {
      id: "unit-g11-earth-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ មហាសមុទ្រវិទ្យា និងចរន្តទឹកសមុទ្រពិភពលោក",
      title_en: "Unit 1: Oceanography & Global Climate Circulation",
      description_km: "ចរន្តទឹកសមុទ្រ Thermohaline បាតុភូត ENSO (El Niño / La Niña) និងតុល្យភាពកម្តៅផែនដី",
      description_en: "Thermohaline circulation, ENSO climate oscillations, and oceanic thermal regulation",
      icon: "🌊",
      lessonIds: ["les-g11-earth-01", "les-g11-earth-02"],
    },
    {
      id: "unit-g11-earth-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ឧតុនិយមវិទ្យា ខ្យល់មូសុង និងព្យុះសង្ឃរា",
      title_en: "Unit 2: Meteorology, Monsoon Dynamics & Atmospheric Hazards",
      description_km: "ខ្យល់មូសុងអាស៊ីអាគ្នេយ៍ ព្យុះស៊ីក្លូនត្រូពិច និងស្រទាប់អូហ្សូន O3 ក្នុងស្ត្រាតូស៊្វែរ",
      description_en: "Monsoon dynamics, tropical cyclone thermodynamics, and stratospheric ozone depletion/recovery",
      icon: "🌪️",
      lessonIds: ["les-g11-earth-07", "les-g11-earth-08", "les-g11-earth-06"],
    },
    {
      id: "unit-g11-earth-3",
      unitNumber: 3,
      difficulty: "medium",
      title_km: "ជំពូកទី ៣ ៖ វដ្តជីវគីមី និងការប្រែប្រួលអាកាសធាតុសកល",
      title_en: "Unit 3: Biogeochemical Cycles & Global Climate Change",
      description_km: "វដ្តកាបូន-អាសូត ឧស្ម័នផ្ទះកញ្ចក់ (>420 ppm) ការរលាយទឹកកកប៉ូល និងការឡើងជាតិអាស៊ីតនៃសមុទ្រ",
      description_en: "Carbon-nitrogen cycles, greenhouse forcing (>420 ppm), cryosphere melting, and ocean acidification",
      icon: "🌍",
      lessonIds: ["les-g11-earth-03", "les-g11-earth-04", "les-g11-earth-09"],
    },
    {
      id: "unit-g11-earth-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ តារាសាស្ត្រ និងរូបវិទ្យាផ្កាយ",
      title_en: "Unit 4: Astronomy & Stellar Astrophysics",
      description_km: "ប្រព័ន្ធព្រះអាទិត្យ កាឡាក់ស៊ី Milky Way វដ្តជីវិតផ្កាយ ស៊ុបពែរណូវ៉ា និងការរីកធំនៃសកលលោក",
      description_en: "Solar system, Milky Way spiral galaxy, stellar lifecycles, supernovae, and cosmic expansion",
      icon: "🌌",
      lessonIds: ["les-g11-earth-05", "les-g11-earth-10"],
    },
  ],

  "11-ict": [
    {
      id: "unit-g11-ict-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ប្រព័ន្ធលេខ និងក្បួនដោះស្រាយ",
      title_en: "Unit 1: Digital Logic & Algorithms",
      description_km: "ប្រព័ន្ធលេខ Binary/Hex, តក្កវិទ្យា Logic Gates, និងការរចនា Algorithm & Flowchart",
      description_en: "Binary/Hexadecimal number systems, Logic Gates, and algorithmic flowchart design",
      icon: "💻",
      difficulty: "medium",
      lessonIds: ["les-g11-ict-01", "les-g11-ict-02"],
    },
    {
      id: "unit-g11-ict-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ការរចនាគេហទំព័រ និងទិន្នន័យតារាង",
      title_en: "Unit 2: Web Design & Data Analysis",
      description_km: "HTML5 Semantic, CSS3 Box Model & Flexbox និងការវិភាគទិន្នន័យតារាង IF/SUMIF/VLOOKUP",
      description_en: "Semantic HTML5 & CSS3 Flexbox layout plus advanced spreadsheet formulas (IF, SUMIF, VLOOKUP)",
      icon: "🌐",
      difficulty: "medium",
      lessonIds: ["les-g11-ict-03", "les-g11-ict-04"],
    },
  ],

  "12-mathematics": [
    {
      id: "unit-g12-math-1",
      unitNumber: 1,
      difficulty: "easy",
      title_km: "ជំពូកទី ១ ៖ លីមីតនៃអនុគមន៍ និងភាពជាប់",
      title_en: "Unit 1: Limits & Continuity",
      description_km: "លីមីតនៃអនុគមន៍សនិទាន អសនិទាន ត្រីកោណមាត្រ រាងមិនកំណត់ 0/0, ∞/∞ ភាពជាប់ និងអាស៊ីមតូត",
      description_en: "Limits of functions, indeterminate forms (0/0, ∞/∞), intermediate value theorem, and curve asymptotes",
      icon: "📐",
      lessonIds: [
        "les-g12-math-11",
        "les-g12-math-11-p1",
        "les-g12-math-11-p2",
        "les-g12-math-12",
        "les-g12-math-12-p1",
        "les-g12-math-13",
        "les-g12-math-13-p1",
      ],
    },
    {
      id: "unit-g12-math-2",
      unitNumber: 2,
      difficulty: "medium",
      title_km: "ជំពូកទី ២ ៖ ដេរីវេ និងការសិក្សាអនុគមន៍",
      title_en: "Unit 2: Derivatives & Curve Sketching",
      description_km: "រូបមន្តដេរីវេ អនុគមន៍បណ្តាក់ ទិសដៅអថេរភាព បរមាធៀប និងការសិក្សាសង់ក្រាបអនុគមន៍បាក់ឌុប",
      description_en: "Derivative formulas, chain rule, monotonicity intervals, local extrema, and full Cartesian curve sketching",
      icon: "📈",
      lessonIds: [
        "les-g12-math-14",
        "les-g12-math-14-p1",
        "les-g12-math-15",
        "les-g12-math-15-p1",
        "les-g12-math-16",
        "les-g12-math-16-p1",
      ],
    },
    {
      id: "unit-g12-math-3",
      unitNumber: 3,
      difficulty: "hard",
      title_km: "ជំពូកទី ៣ ៖ ព្រីមីទីវ និងអាំងតេក្រាល",
      title_en: "Unit 3: Primitives & Definite Integrals",
      description_km: "រូបមន្តព្រីមីទីវគ្រឹះ អាំងតេក្រាលដោយផ្នែក ការប្តូរអថេរ ផ្ទៃក្រឡា និងមាឌសូលីតបង្វិល",
      description_en: "Fundamental theorem of calculus, integration by parts, u-substitution, bounded areas, and revolution solids",
      icon: "∫",
      lessonIds: [
        "les-g12-math-01",
        "les-g12-math-06",
        "les-g12-math-17",
        "les-g12-math-17-p1",
        "les-g12-math-17-p2",
        "les-g12-math-17-p3",
      ],
    },
    {
      id: "unit-g12-math-4",
      unitNumber: 4,
      difficulty: "hard",
      title_km: "ជំពូកទី ៤ ៖ សមីការឌីផេរ៉ង់ស្យែល",
      title_en: "Unit 4: Differential Equations",
      description_km: "សមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី១ និងទី២ ឫសកុំផ្លិច សមីការមិនអូម៉ូសែន និងការអនុវត្តក្នុងរូបវិទ្យា",
      description_en: "First/second-order linear ODEs, complex roots, undetermined coefficients, and physics applications",
      icon: "⚙️",
      lessonIds: [
        "les-g12-math-03",
        "les-g12-math-07",
        "les-g12-math-18",
        "les-g12-math-18-p1",
        "les-g12-math-18-p2",
        "les-g12-math-18-p3",
      ],
    },
    {
      id: "unit-g12-math-5",
      unitNumber: 5,
      difficulty: "medium",
      title_km: "ជំពូកទី ៥ ៖ ចំនួនកុំផ្លិច",
      title_en: "Unit 5: Complex Numbers",
      description_km: "ទម្រង់ពីជគណិត ទម្រង់ត្រីកោណមាត្រ រូបមន្តដឺម័រ ឫសទី n និងបកស្រាយធរណីមាត្រនៃកុំផ្លិច",
      description_en: "Algebraic form, polar form, De Moivre's theorem, complex nth roots, and geometric affixes",
      icon: "🔢",
      lessonIds: [
        "les-g12-math-02",
        "les-g12-math-08",
        "les-g12-math-19",
        "les-g12-math-19-p1",
        "les-g12-math-19-p2",
        "les-g12-math-19-p3",
      ],
    },
    {
      id: "unit-g12-math-6",
      unitNumber: 6,
      difficulty: "medium",
      title_km: "ជំពូកទី ៦ ៖ បន្សំ និងប្រូបាប៊ីលីតេ",
      title_en: "Unit 6: Combinatorics & Probability",
      description_km: "គោលការណ៍រាប់ បន្សំ ប្រូបាបលក្ខខណ្ឌ អថេរចៃដន្យដាច់ E(X), V(X) និងបំណែងចែកទ្វេធា",
      description_en: "Combinatorics, conditional probability trees, discrete random variables, and binomial distributions",
      icon: "🎲",
      lessonIds: [
        "les-g12-math-05",
        "les-g12-math-10",
        "les-g12-math-20",
        "les-g12-math-20-p1",
        "les-g12-math-20-p2",
        "les-g12-math-20-p3",
      ],
    },
    {
      id: "unit-g12-math-7",
      unitNumber: 7,
      difficulty: "hard",
      title_km: "ជំពូកទី ៧ ៖ ធរណីមាត្រក្នុងលំហ Oxyz",
      title_en: "Unit 7: 3D Analytic Geometry in Space",
      description_km: "ផលគុណស្កាលែ ផលគុណវ៉ិចទ័រ ផលគុណចម្រុះ សមីការប្លង់ សមីការបន្ទាត់ និងសមីការស្វ៊ែរ",
      description_en: "Dot/cross products, scalar triple product, plane/line equations, distances, and sphere geometry in Oxyz",
      icon: "📐",
      lessonIds: [
        "les-g12-math-04",
        "les-g12-math-09",
        "les-g12-math-21",
        "les-g12-math-21-p1",
        "les-g12-math-21-p2",
        "les-g12-math-21-p3",
      ],
    },
    {
      id: "unit-g12-math-8",
      unitNumber: 8,
      difficulty: "hard",
      title_km: "ជំពូកទី ៨ ៖ កោនិក (ប៉ារាបូល អេលីប អ៊ីពែបូល)",
      title_en: "Unit 8: Conic Sections",
      description_km: "សមីការស្តង់ដា កំណុំ បន្ទាត់ប្រាប់ទិស អាស៊ីមតូត និងអិចសង់ទ្រីស៊ីតេនៃប៉ារាបូល អេលីប និងអ៊ីពែបូល",
      description_en: "Standard equations, foci, directrices, asymptotes, and eccentricity of parabolas, ellipses, and hyperbolas",
      icon: "🪐",
      lessonIds: [
        "les-g12-math-22",
        "les-g12-math-23",
        "les-g12-math-24",
      ],
    },
    {
      id: "unit-g12-math-9",
      unitNumber: 9,
      difficulty: "medium",
      title_km: "ជំពូកទី ៩ ៖ ស្ថិតិពីរអថេរ និងបន្ទាត់តម្រែតម្រង់",
      title_en: "Unit 9: Two-Variable Statistics & Linear Regression",
      description_km: "ពពកចំណុច ចំណុចមធ្យម G(x̄, ȳ) កូវ៉ារ្យង់ បន្ទាត់តម្រែតម្រង់ y = ax + b និងកូអេហ្វីស្យង់សហសម្ព័ន្ធ r",
      description_en: "Scatter plots, mean point G(x̄, ȳ), covariance, least-squares regression line y = ax + b, and correlation r",
      icon: "📊",
      lessonIds: [
        "les-g12-math-25",
        "les-g12-math-26",
      ],
    },
  ],

  "12-physics": [
    {
      id: "unit-g12-phys-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ទែម៉ូឌីណាមិច",
      title_en: "Unit 1: Thermodynamics",
      description_km: "ទ្រឹស្ដីស៊ីនេទិចនៃឧស្ម័ន ច្បាប់ទី១ ទែម៉ូឌីណាមិច និងម៉ាស៊ីនកម្ដៅ (MoEYS Ch. 1)",
      description_en: "Kinetic theory of gases, First Law of Thermodynamics, and heat engines",
      icon: "🔥",
      difficulty: "medium",
      lessonIds: ["les-g12-phys-16", "les-g12-phys-17", "les-g12-phys-18"],
    },
    {
      id: "unit-g12-phys-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ រលក",
      title_en: "Unit 2: Waves, Interference & Diffraction",
      description_km: "គោលការណ៍តម្រួតនៃរលក រលកជញ្ជ្រំ អាំងទែផេរ៉ង់ ឌីប្រាក់ស្យុង និងរលកសំឡេង (MoEYS Ch. 2)",
      description_en: "Wave superposition, standing waves, interference, diffraction, and acoustic waves",
      icon: "〰️",
      difficulty: "medium",
      lessonIds: ["les-g12-phys-02", "les-g12-phys-07", "les-g12-phys-08", "les-g12-phys-12"],
    },
    {
      id: "unit-g12-phys-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ អគ្គិសនី និងម៉ាញេទិច",
      title_en: "Unit 3: Electricity & Magnetism",
      description_km: "ដែននិងកម្លាំងម៉ាញេទិច អាំងឌុចស្យុង អូតូអាំងឌុចស្យុង សៀគ្វីចរន្តឆ្លាស់ RLC និងរលកអេឡិចត្រូម៉ាញេទិច (MoEYS Ch. 3)",
      description_en: "Magnetic fields & forces, EM induction, self-induction, AC RLC circuits, and EM waves",
      icon: "⚡",
      difficulty: "hard",
      lessonIds: [
        "les-g12-phys-19",
        "les-g12-phys-20",
        "les-g12-phys-03",
        "les-g12-phys-09",
        "les-g12-phys-10",
      ],
    },
    {
      id: "unit-g12-phys-4",
      unitNumber: 4,
      title_km: "ជំពូកទី ៤ ៖ រូបវិទ្យាទំនើប",
      title_en: "Unit 4: Modern Physics",
      description_km: "រូបវិទ្យានៃអង្គធាតុរឹង ទម្រង់អាតូម ភូតូអេឡិចត្រិច រូបវិទ្យានុយក្លេអ៊ែ និងភាគល្អិតនៃផង់ (MoEYS Ch. 4)",
      description_en: "Solid-state semiconductors, atomic structure, photoelectric effect, nuclear physics, and elementary particles",
      icon: "☢️",
      difficulty: "hard",
      lessonIds: [
        "les-g12-phys-21",
        "les-g12-phys-22",
        "les-g12-phys-05",
        "les-g12-phys-14",
        "les-g12-phys-15",
        "les-g12-phys-23",
      ],
    },
  ],

  "12-chemistry": [
    {
      id: "unit-g12-chem-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ស៊ីនេទិចគីមី",
      title_en: "Unit 1: Chemical Kinetics",
      description_km: "ល្បឿនមធ្យម និងខណៈនៃប្រតិកម្មគីមី កត្តាជះឥទ្ធិពលលើល្បឿន និងតួនាទីរបស់កាតាលីករ (MoEYS Ch. 1)",
      description_en: "Instantaneous and average reaction rates, kinetic factors, activation energy, and catalytic pathways",
      icon: "⏱️",
      difficulty: "medium",
      lessonIds: ["les-g12-chem-01", "les-g12-chem-06"],
    },
    {
      id: "unit-g12-chem-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ សមាសធាតុក្នុងសូលុយស្យុងទឹក និងកម្លាំងអន្តរម៉ូលេគុល",
      title_en: "Unit 2: Aqueous Solutions & Intermolecular Forces",
      description_km: "អេឡិចត្រូលីតខ្លាំង-ខ្សោយ សមីការអ៊ីយ៉ុង និងកម្លាំងអន្តរម៉ូលេគុល (MoEYS Ch. 2)",
      description_en: "Strong/weak electrolytes, net ionic equations, dispersion, dipole-dipole, and hydrogen bonding",
      icon: "💧",
      difficulty: "medium",
      lessonIds: ["les-g12-chem-13"],
    },
    {
      id: "unit-g12-chem-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ អាស៊ីត និងបាស",
      title_en: "Unit 3: Acids & Bases",
      description_km: "ទ្រឹស្តីអាស៊ីត-បាស ប្រតិកម្មអាស៊ីត-បាស មាត្រដ្ឋាន pH និងអត្រាកម្មអាស៊ីត-បាស (MoEYS Ch. 3)",
      description_en: "Acid-base theories, neutralization reactions, pH scale, and acid-base titrations",
      icon: "🧪",
      difficulty: "hard",
      lessonIds: ["les-g12-chem-03", "les-g12-chem-08", "les-g12-chem-09"],
    },
    {
      id: "unit-g12-chem-4",
      unitNumber: 4,
      title_km: "ជំពូកទី ៤ ៖ លំនឹងគីមី",
      title_en: "Unit 4: Chemical Equilibrium",
      description_km: "ធម្មជាតិនៃលំនឹងគីមី ថេរលំនឹង Kc, Kp និងការរំកិលលំនឹង Le Chatelier (MoEYS Ch. 4)",
      description_en: "Dynamic reversible equilibrium, Kc and Kp constants, Le Chatelier's principle, and acid-base-salt equilibria",
      icon: "⚖️",
      difficulty: "medium",
      lessonIds: ["les-g12-chem-02", "les-g12-chem-07"],
    },
    {
      id: "unit-g12-chem-5",
      unitNumber: 5,
      title_km: "ជំពូកទី ៥ ៖ ឧស្ម័ន",
      title_en: "Unit 5: Gases",
      description_km: "លក្ខណៈឧស្ម័ន ច្បាប់ Boyle, Charles, PV = nRT និងសមាសភាពម៉ូលេគុលឧស្ម័ន (MoEYS Ch. 5)",
      description_en: "Properties of gases, Boyle's & Charles's laws, Ideal Gas Law PV = nRT, and molecular composition",
      icon: "🎈",
      difficulty: "medium",
      lessonIds: ["les-g12-chem-14"],
    },
    {
      id: "unit-g12-chem-6",
      unitNumber: 6,
      title_km: "ជំពូកទី ៦ ៖ គីមីសរីរាង្គ",
      title_en: "Unit 6: Organic Chemistry",
      description_km: "អេស្ទែ ខ្លាញ់និងប្រេង ស្រឡាយអាលីផាទិចអាសូត សមាសធាតុប្រហើរ កាបូនអ៊ីដ្រាត និងលីពីត (MoEYS Ch. 6)",
      description_en: "Esters, fats & oils, aliphatic nitrogen derivatives, aromatic compounds, carbohydrates, and lipids",
      icon: "🧬",
      difficulty: "hard",
      lessonIds: ["les-g12-chem-04", "les-g12-chem-11", "les-g12-chem-12"],
    },
  ],

  "12-biology": [
    {
      id: "unit-g12-bio-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ស៊ីមណូស្ពែមនិងអង់ស្យូស្ពែម",
      title_en: "Unit 1: Gymnosperms & Angiosperms",
      description_km: "រុក្ខជាតិគ្រាប់ទទេ (ដើមស្រល់) រុក្ខជាតិមានផ្កា ការបង្កកំណើតទ្វេ និងម៉ូណូកូទីលេដូន-ឌីកូទីលេដូន",
      description_en: "Gymnosperm cones and naked seeds, angiosperm floral anatomy, double fertilization, and monocots vs dicots",
      icon: "🌲",
      difficulty: "easy",
      lessonIds: ["les-g12-bio-12", "les-g12-bio-13"],
    },
    {
      id: "unit-g12-bio-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ការលូតលាស់និងតំណបរំញោចរុក្ខជាតិ",
      title_en: "Unit 2: Plant Growth & Tropism",
      description_km: "ដំណឹកនាំទឹកតាមស៊ីឡែម អាហារតាមផ្លូអែម ជាលិកាលូតលាស់ តំណបពន្លឺ-ទំនាញ និងអ័រម៉ូនរុក្ខជាតិទាំង ៥",
      description_en: "Xylem/phloem transport, primary and secondary growth, phototropism, gravitropism, and plant hormones",
      icon: "🌱",
      difficulty: "medium",
      lessonIds: ["les-g12-bio-14", "les-g12-bio-15"],
    },
    {
      id: "unit-g12-bio-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ តម្រូវផ្សេងៗរបស់សារពាង្គកាយ",
      title_en: "Unit 3: Coordination in Organisms",
      description_km: "តម្រូវប្រសាទ (ណឺរ៉ូន ស៊ីណាប់ រ៉េផ្លិច) សរីរាង្គវិញ្ញាណ (ភ្នែក ត្រចៀក) និងប្រព័ន្ធអង់ដូគ្រីន (អាំងស៊ុយលីន-គ្លុយកាកុង)",
      description_en: "Nervous coordination and action potentials, sensory organs (rods/cones, cochlea), and endocrine feedback",
      icon: "🧠",
      difficulty: "hard",
      lessonIds: ["les-g12-bio-16", "les-g12-bio-17", "les-g12-bio-18"],
    },
    {
      id: "unit-g12-bio-4",
      unitNumber: 4,
      title_km: "ជំពូកទី ៤ ៖ នាទីរបស់ប្រូតេអ៊ីនក្នុងសារពាង្គកាយ",
      title_en: "Unit 4: Role of Proteins in Organisms",
      description_km: "អាស៊ីតអាមីណេ សម្ព័ន្ធប៉ិបទីត ទម្រង់ ៤ កម្រិតរបស់ប្រូតេអ៊ីន និងអង់ស៊ីមជាកាតាលីករជីវៈ",
      description_en: "Amino acids, peptide bonds, 3D protein structure and denaturation, and enzyme catalysis kinetics",
      icon: "🧪",
      difficulty: "medium",
      lessonIds: ["les-g12-bio-19", "les-g12-bio-20"],
    },
    {
      id: "unit-g12-bio-5",
      unitNumber: 5,
      title_km: "ជំពូកទី ៥ ៖ ព័ត៌មានសេនេទិចនិងការសំដែងនៃសែន",
      title_en: "Unit 5: Genetic Information & Gene Expression",
      description_km: "រចនាសម្ព័ន្ធ DNA ស្វ័យតម្រងទ្វេពាក់កណ្តាលរក្សាទុក ការចម្លងក្រម ការបកប្រែក្រម និងបច្ចេកវិទ្យាជីវៈ",
      description_en: "DNA double helix, semiconservative replication, transcription, translation, and recombinant DNA biotechnology",
      icon: "🧬",
      difficulty: "hard",
      lessonIds: ["les-g12-bio-01", "les-g12-bio-06", "les-g12-bio-07", "les-g12-bio-03"],
    },
    {
      id: "unit-g12-bio-6",
      unitNumber: 6,
      title_km: "ជំពូកទី ៦ ៖ ការវិវត្តនៃភាវៈរស់",
      title_en: "Unit 6: Evolution of Living Things",
      description_km: "ទ្រឹស្តីជ្រើសរើសដោយធម្មជាតិរបស់ដាវីន ភស្តុតាងផូស៊ីល សរីរាង្គអូម៉ូឡូក និងការកកើតប្រភេទថ្មី",
      description_en: "Darwin's natural selection, comparative anatomy, molecular homology, fossil record, and speciation",
      icon: "🦴",
      difficulty: "medium",
      lessonIds: ["les-g12-bio-05", "les-g12-bio-11"],
    },
    {
      id: "unit-g12-bio-7",
      unitNumber: 7,
      title_km: "ជំពូកទី ៧ ៖ ពពួកនិងសហគមន៍",
      title_en: "Unit 7: Populations & Communities",
      description_km: "ដង់ស៊ីតេពពួក កំណើនអ៊ិចស្ប៉ូណង់ស្យែល-ឡូជីស្ទីក (K) ការប្រកួតប្រជែង និងសហជីវិត ៣ ប្រភេទ",
      description_en: "Population density, exponential and logistic growth models, carrying capacity K, and symbiosis",
      icon: "🦌",
      difficulty: "medium",
      lessonIds: ["les-g12-bio-21", "les-g12-bio-22"],
    },
    {
      id: "unit-g12-bio-8",
      unitNumber: 8,
      title_km: "ជំពូកទី ៨ ៖ អេកូឡូស៊ី",
      title_en: "Unit 8: Ecology",
      description_km: "បន្ទេរថាមពលក្នុងស្ថានប្រព័ន្ធ ច្បាប់ 10% បណ្តាញអាហារ និងវដ្តទឹក-កាបូន-អាសូត",
      description_en: "Trophic energy flow, the 10% rule, food webs, and water, carbon, and nitrogen biogeochemical cycles",
      icon: "🌍",
      difficulty: "easy",
      lessonIds: ["les-g12-bio-23", "les-g12-bio-24"],
    },
  ],

  "12-earth": [
    {
      id: "unit-g12-earth-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ភូគព្ភសាស្ត្រ និងកម្លាំងផែនដី",
      title_en: "Unit 1: Geology & Earth Dynamics",
      description_km: "ទ្រឹស្តីផ្លាកតិចតូនិច ចលនាសំបកផែនដី រញ្ជួយដី ភ្នំភ្លើង និងការកាត់បន្ថយគ្រោះមហន្តរាយធម្មជាតិ",
      description_en: "Plate tectonics theory, lithosphere boundaries, earthquakes, volcanism, and early disaster hazard mitigation",
      icon: "🌋",
      difficulty: "medium",
      lessonIds: ["les-g12-earth-06", "les-g12-earth-04"],
    },
    {
      id: "unit-g12-earth-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ធនធានទឹក និងបរិស្ថានវិទ្យាកម្ពុជា",
      title_en: "Unit 2: Hydrology & Cambodia Environment",
      description_km: "អាងទន្លេមេគង្គ បឹងទន្លេសាប យុទ្ធសាស្ត្រជាតិប្រែប្រួលអាកាសធាតុ និងថាមពលកកើតឡើងវិញ",
      description_en: "Mekong-Tonle Sap river basin governance, national climate strategy, and renewable solar/hydro energy",
      icon: "💧",
      difficulty: "medium",
      lessonIds: ["les-g12-earth-02", "les-g12-earth-03", "les-g12-earth-05"],
    },
    {
      id: "unit-g12-earth-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ តារារូបវិទ្យា ជីវិតផ្កាយ និងចក្រវាល",
      title_en: "Unit 3: Astrophysics & Astronomy",
      description_km: "ប្រព័ន្ធព្រះអាទិត្យ ច្បាប់កែប្លែ ជីវិតផ្កាយ ប្រហោងខ្មៅ និងទ្រឹស្តីបន្ទុះធំ Big Bang",
      description_en: "Solar system dynamics, Kepler's orbital laws, stellar evolution lifecycles, black holes, and the Big Bang",
      icon: "🌌",
      difficulty: "hard",
      lessonIds: ["les-g12-earth-01", "les-g12-earth-07"],
    },
  ],

  "12-khmer": [
    {
      id: "unit-g12-khmer-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ អក្សរសិល្ប៍បុរាណ ៖ រឿងរាមកេរ្តិ៍ខ្មែរ",
      title_en: "Unit 1: Classical Literature: Reamker Epic",
      description_km: "ការវិភាគតួអង្គព្រះរាម នាងសិតា ក្រុងរាពណ៍ ទស្សនវិជ្ជាសីលធម៌ និងឥទ្ធិពលពុទ្ធសាសនាក្នុងអក្សរសិល្ប៍ជាតិ",
      description_en: "Literary and ethical analysis of the Reamker epic, archetypal heroics, and Buddhist moral philosophy",
      icon: "👑",
      difficulty: "medium",
      lessonIds: ["les-g12-khmer-01", "les-g12-khmer-05"],
    },
    {
      id: "unit-g12-khmer-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ អក្សរសិល្ប៍ទំនើប និងខេមរនិយម",
      title_en: "Unit 2: Modern Realist Literature",
      description_km: "ចលនាតស៊ូកសិករក្នុងរឿងភូមិតិរច្ឆាន ទស្សនៈមនុស្សធម៌ក្នុងរឿងកុលាបប៉ៃលិន និងការអប់រំក្នុងរឿងគ្រូបង្រៀនស្រុកស្រែ",
      description_en: "Peasant anticolonial resistance in Phum Tirachan, humanist realism in Kolap Pailin, and rural uplift in Krou Bongrean Srok Sre",
      icon: "📖",
      difficulty: "medium",
      lessonIds: ["les-g12-khmer-02", "les-g12-khmer-03", "les-g12-khmer-06"],
    },
    {
      id: "unit-g12-khmer-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ វិជ្ជាតែងសេចក្តីបាក់ឌុប",
      title_en: "Unit 3: Bac II Essay Writing Methodology",
      description_km: "ក្បួនតែងសេចក្តីពន្យល់ ពិភាក្សា និងប្រៀបធៀបតួអង្គ ស្របតាមកម្រងសំណួរ និងស្តង់ដារវិញ្ញាសាជាតិ MoEYS",
      description_en: "MoEYS national examination essay frameworks: expository, discursive dialectical, and comparative literary synthesis",
      icon: "✍️",
      difficulty: "hard",
      lessonIds: ["les-g12-khmer-04", "les-g12-khmer-07"],
    },
  ],

  "12-history": [
    {
      id: "unit-g12-hist-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ប្រវត្តិសាស្ត្រពិភពលោក",
      title_en: "Unit 1: World History (1860–1991 & Globalization)",
      description_km: "សហរដ្ឋអាមេរិក អង់គ្លេស បារាំង អាល្លឺម៉ង់ អ៊ីតាលី សហភាពសូវៀត អឺរ៉ុបខាងកើត បញ្ហាពិភពលោក និងសកលភាវូបនីយកម្ម",
      description_en: "USA, UK, France, Germany, Italy, USSR, Eastern Europe, global issues, and globalization",
      icon: "🌏",
      difficulty: "medium",
      lessonIds: [
        "les-g12-hist-07",
        "les-g12-hist-08",
        "les-g12-hist-09",
        "les-g12-hist-10",
      ],
    },
    {
      id: "unit-g12-hist-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ប្រវត្តិសាស្ត្រប្រទេសកម្ពុជា",
      title_en: "Unit 2: Cambodian History (1863–1998)",
      description_km: "អាណានិគមបារាំង (1863–1953) សង្គមរាស្ត្រនិយម សាធារណរដ្ឋខ្មែរ កម្ពុជាប្រជាធិបតេយ្យ ប៉ារីស ១៩៩១ និងនយោបាយឈ្នះ-ឈ្នះ",
      description_en: "French Protectorate, Sangkum era, Khmer Republic, Democratic Kampuchea, 1991 Paris Peace Accords & Win-Win Policy",
      icon: "🏛️",
      difficulty: "medium",
      lessonIds: [
        "les-g12-hist-11",
        "les-g12-hist-12",
        "les-g12-hist-05",
        "les-g12-hist-01",
        "les-g12-hist-02",
      ],
    },
    {
      id: "unit-g12-hist-3",
      unitNumber: 3,
      title_km: "ជំពូកទី ៣ ៖ ប្រវត្តិសាស្ត្រតំបន់ក្នុងសង្គ្រាមត្រជាក់",
      title_en: "Unit 3: Regional History in the Cold War",
      description_km: "បម្រែបម្រួលសង្គមអាស៊ីអាគ្នេយ៍ក្រោយសង្គ្រាមលោកលើកទី ២ វៀតណាម ថៃ មជ្ឈិមបូព៌ា និងអ៊ីស្រាអែល",
      description_en: "Post-WWII Southeast Asia & ASEAN, Vietnam, Thailand, Middle East geopolitics, and Israel",
      icon: "🕊️",
      difficulty: "medium",
      lessonIds: [
        "les-g12-hist-13",
        "les-g12-hist-14",
        "les-g12-hist-15",
      ],
    },
  ],

  "12-geography": [
    {
      id: "unit-g12-geo-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ ភូមិសាស្ត្រសេដ្ឋកិច្ចកម្ពុជា",
      title_en: "Unit 1: Economic Geography of Cambodia",
      description_km: "វិស័យកសិកម្ម ឧស្សាហកម្ម សេវាកម្ម តំបន់សេដ្ឋកិច្ចពិសេស ច្រករបៀងដឹកជញ្ជូន និងទេសចរណ៍បេតិកភណ្ឌ",
      description_en: "Four economic pillars, special economic zones, logistics connectivity, and cultural/ecotourism revenue engines",
      icon: "🗺️",
      difficulty: "medium",
      lessonIds: ["les-g12-geo-01", "les-g12-geo-02", "les-g12-geo-05"],
    },
    {
      id: "unit-g12-geo-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ បរិស្ថាន និងការអភិវឌ្ឍប្រកបដោយចីរភាព",
      title_en: "Unit 2: Environment & Sustainable Development",
      description_km: "ប្រព័ន្ធទឹកទន្លេមេគង្គ-បឹងទន្លេសាប ការប្រែប្រួលអាកាសធាតុ នគរូបនីយកម្ម និងទីក្រុងបៃតងឆ្លាតវៃ",
      description_en: "Mekong-Tonle Sap hydrology, climate resilience adaptation, urban sprawl management, and smart green cities",
      icon: "🏙️",
      difficulty: "medium",
      lessonIds: ["les-g12-geo-03", "les-g12-geo-04", "les-g12-geo-06"],
    },
  ],

  "12-ict": [
    {
      id: "unit-g12-ict-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ មូលដ្ឋានគ្រឹះសរសេរកម្មវិធី",
      title_en: "Unit 1: Foundations of Programming",
      description_km: "ក្បួនដោះស្រាយ Algorithm គំនូសតាងលំហូរ Flowchart និងមូលដ្ឋានគ្រឹះភាសាសរសេរកូដ Python សម្រាប់វិភាគទិន្នន័យ",
      description_en: "Algorithmic thinking, flowchart logic, and fundamental Python coding constructs for data and modern applications",
      icon: "💻",
      difficulty: "medium",
      lessonIds: ["les-g12-ict-01", "les-g12-ict-03"],
    },
    {
      id: "unit-g12-ict-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ បណ្តាញ និងសន្តិសុខឌីជីថល",
      title_en: "Unit 2: Networks & Cybersecurity",
      description_km: "ប្រព័ន្ធមូលដ្ឋានទិន្នន័យ SQL បណ្តាញកុំព្យូទ័រ TCP/IP សុវត្ថិភាពព័ត៌មាន Cyber Hygiene និងច្បាប់ឌីជីថល",
      description_en: "Relational database SQL querying, computer networking TCP/IP, cybersecurity defenses, and digital ethics",
      icon: "🛡️",
      difficulty: "hard",
      lessonIds: ["les-g12-ict-02", "les-g12-ict-04"],
    },
  ],

  "12-morality": [
    {
      id: "unit-g12-moral-1",
      unitNumber: 1,
      title_km: "ជំពូកទី ១ ៖ សីលធម៌ និងតម្លៃសង្គម",
      title_en: "Unit 1: Ethics & Societal Values",
      description_km: "មនសិការវិជ្ជាជីវៈ សច្ចធម៌ វប្បធម៌សន្តិភាព និងការដោះស្រាយវិវាទដោយអហិង្សា និងការសម្រុះសម្រួល",
      description_en: "Professional ethics, civic conscience, culture of peace, and nonviolent dialogue/mediation frameworks",
      icon: "🤝",
      difficulty: "medium",
      lessonIds: ["les-g12-moral-01", "les-g12-moral-03"],
    },
    {
      id: "unit-g12-moral-2",
      unitNumber: 2,
      title_km: "ជំពូកទី ២ ៖ ច្បាប់ និងអភិបាលកិច្ច",
      title_en: "Unit 2: Law & Democratic Governance",
      description_km: "រដ្ឋធម្មនុញ្ញ នីតិរដ្ឋ សេចក្តីប្រកាសសកលស្តីពីសិទ្ធិមនុស្ស និងការចូលរួមជាពលរដ្ឋសកម្ម",
      description_en: "Constitutional democracy, rule of law, Universal Declaration of Human Rights, and active civic participation",
      icon: "⚖️",
      difficulty: "hard",
      lessonIds: ["les-g12-moral-02", "les-g12-moral-04"],
    },
  ],

  "12-english": [
    {
      id: "unit-g12-eng-1",
      unitNumber: 1,
      title_km: "Unit 1: Advanced Academic Reading & Scientific Discourse",
      title_en: "Unit 1: Advanced Academic Reading & Scientific Discourse",
      description_km: "យុទ្ធសាស្ត្រអំណាន Skimming/Scanning ការវិភាគអត្ថបទវិទ្យាសាស្ត្រ និងសេដ្ឋកិច្ចសកលក្នុងវិញ្ញាសាបាក់ឌុប",
      description_en: "Advanced reading comprehension strategies, scientific and socio-economic texts for national examination prep",
      icon: "📖",
      difficulty: "medium",
      lessonIds: ["les-g12-eng-01", "les-g12-eng-03"],
    },
    {
      id: "unit-g12-eng-2",
      unitNumber: 2,
      title_km: "Unit 2: Baccalaureate Exam Grammar & Composition",
      title_en: "Unit 2: Baccalaureate Exam Grammar & Composition",
      description_km: "វេយ្យាករណ៍បាក់ឌុប Inversion, Conditionals, Relative Clauses និងវិធីសាស្ត្រតែងសេចក្តី Argumentative ៥ កថាខណ្ឌ",
      description_en: "High-level grammatical structures and 5-paragraph argumentative essay composition with transitional cohesion",
      icon: "🎓",
      difficulty: "hard",
      lessonIds: ["les-g12-eng-02", "les-g12-eng-04"],
    },
    {
      id: "unit-g12-eng-3",
      unitNumber: 3,
      title_km: "Unit 3 (MoEYS Units 1–12): Social Life, River Ecosystems, One Planet & Space",
      title_en: "Unit 3 (MoEYS Units 1–12): Social Life, River Ecosystems, One Planet & Space",
      description_km: "Present Perfect Continuous (Units 1–3), Past Perfect (Units 4–6), Non-Defining Clauses (Units 7–9), និង Third Conditional (Units 10–12)",
      description_en: "Friends & Present Perfect Continuous (Units 1–3), growing up & Past Perfect (Units 4–6), tours & river life (Units 7–9), one planet & space (Units 10–12)",
      icon: "🚀",
      difficulty: "hard",
      lessonIds: [
        "les-g12-eng-05",
        "les-g12-eng-06",
        "les-g12-eng-07",
        "les-g12-eng-08",
      ],
    },
  ],
};

// Generic fallback unit partitioner
function buildGenericUnitsForSubject(
  lessons: LessonNode[],
  grade: number,
  subjectSlug: string,
): CurriculumUnitDefinition[] {
  if (lessons.length === 0) return [];

  // Break into 2 or 3 units (e.g. 2 lessons per unit)
  const units: CurriculumUnitDefinition[] = [];
  const chunkSize = lessons.length <= 3 ? lessons.length : 2;

  let unitNum = 1;
  for (let i = 0; i < lessons.length; i += chunkSize) {
    const chunk = lessons.slice(i, i + chunkSize);
    // If the final remaining chunk only has 1 lesson and we already have units,
    // merge it with the preceding unit so no unit ever has only 1 lonely lesson!
    if (chunk.length === 1 && units.length > 0) {
      units[units.length - 1].lessonIds.push(...chunk.map((l) => l.id));
      continue;
    }
    const firstLesson = chunk[0];
    const unitTitleKm =
      unitNum === 1
        ? `គ្រឹះមូលដ្ឋាន ${firstLesson.subject?.name_km || "មេរៀន"}`
        : unitNum === 2
          ? `ទ្រឹស្តីអនុវត្ត និងដំណោះស្រាយ ${firstLesson.subject?.name_km || "មេរៀន"}`
          : `ការអនុវត្តកម្រិតខ្ពស់ និងលំហាត់ត្រៀមប្រឡង`;

    const unitTitleEn =
      unitNum === 1
        ? `Foundations of ${firstLesson.subject?.name_en || "Subject"}`
        : unitNum === 2
          ? `Applied Principles & Problem Solving`
          : `Advanced Applications & Exam Practice`;

    units.push({
      id: `unit-g${grade}-${subjectSlug}-${unitNum}`,
      unitNumber: unitNum,
      title_km: unitTitleKm,
      title_en: unitTitleEn,
      description_km:
        firstLesson.summary_km || "សិក្សាស្វែងយល់តាមលំដាប់លំដោយ ពីកម្រិតគ្រឹះដល់កម្រិតខ្ពស់",
      description_en:
        firstLesson.summary_en ||
        "Step-by-step master track from core principles to advanced mastery",
      icon: unitNum === 1 ? "📘" : unitNum === 2 ? "📙" : "🎓",
      lessonIds: chunk.map((l) => l.id),
    });
    unitNum++;
  }

  return units;
}

export type UnitWithLessons = {
  unit: CurriculumUnitDefinition;
  lessons: LessonNode[];
  isLocked: boolean;
  isCompleted: boolean;
  completedCount: number;
  totalCount: number;
  progressPercent: number;
};

/**
 * Partitions a list of lessons into authentic, sequential Units.
 * - When `subjectSlug` is provided: breaks down that subject's lessons into Unit 1, Unit 2, Unit 3...
 * - When `subjectSlug` is NOT provided (All Subjects view): breaks down by subject across all 11 MoEYS disciplines
 */
export function groupLessonsIntoUnits(
  lessons: LessonNode[],
  grade: number,
  subjectSlug?: string,
  completedIds: Set<string> = new Set(),
): UnitWithLessons[] {
  if (lessons.length === 0) return [];

  // ============================================================================
  // CASE A: ALL SUBJECTS VIEW (No specific subject selected)
  // Each MoEYS discipline forms a dedicated sequential Unit!
  // ============================================================================
  if (!subjectSlug || subjectSlug === "all") {
    const subjectsBase = [
      { slug: "mathematics", name_km: "គណិតវិទ្យា", name_en: "Mathematics", icon: "📐" },
      { slug: "khmer", name_km: "ភាសាខ្មែរ", name_en: "Khmer Literature", icon: "📖" },
      { slug: "physics", name_km: "រូបវិទ្យា", name_en: "Physics", icon: "⚛️" },
      { slug: "chemistry", name_km: "គីមីវិទ្យា", name_en: "Chemistry", icon: "🧪" },
      { slug: "biology", name_km: "ជីវវិទ្យា", name_en: "Biology", icon: "🧬" },
      { slug: "history", name_km: "ប្រវត្តិវិទ្យា", name_en: "History", icon: "🏛️" },
      { slug: "geography", name_km: "ភូមិវិទ្យា", name_en: "Geography", icon: "🗺️" },
      { slug: "english", name_km: "ភាសាអង់គ្លេស", name_en: "English", icon: "🔤" },
      { slug: "earth", name_km: "ផែនដីវិទ្យា", name_en: "Earth Science", icon: "🌍" },
      { slug: "ict", name_km: "ព័ត៌មានវិទ្យា", name_en: "ICT & Computing", icon: "💻" },
      { slug: "morality", name_km: "សីលធម៌ និងពលរដ្ឋវិជ្ជា", name_en: "Moral & Civics", icon: "🤝" },
    ];

    const getGradeSubjectSummary = (slug: string, g: number) => {
      switch (slug) {
        case "mathematics":
          if (g === 7) return { km: "ចំនួនគត់ ប្រភាគ សមីការដឺក្រេទី ១ និងធរណីមាត្រគ្រឹះ", en: "Integers, fractions, linear equations, and basic geometry" };
          if (g === 8) return { km: "ចំនួនសនិទាន ស្វ័យគុណ កន្សោមពីជគណិត និងទ្រឹស្តីបទពីតាក័រ", en: "Rational numbers, powers, polynomials, and Pythagorean theorem" };
          if (g === 9) return { km: "សមីការដឺក្រេទី ២ ប្រព័ន្ធសមីការ ត្រីកោណមាត្រគ្រឹះ និងរង្វង់", en: "Quadratic equations, linear systems, basic trigonometry, and circle geometry" };
          if (g === 10) return { km: "អនុគមន៍ដឺក្រេទី ២ ប៉ារ៉ាបូល វ៉ិចទ័រក្នុងប្លង់ និងត្រីកោណមាត្រ", en: "Quadratic functions, parabolas, plane vectors, and trigonometry" };
          if (g === 11) return { km: "ស្វ៊ីតចំនួន លីមីត ដេរីវេគ្រឹះ និងធរណីមាត្រក្នុងលំហ", en: "Sequences, limits, introductory derivatives, and spatial geometry" };
          return { km: "អាំងតេក្រាល ចំនួនកុំផ្លិច សមីការឌីផេរ៉ង់ស្យែល និងប្រូបាប៊ីលីតេ", en: "Definite integrals, complex numbers, differential equations, and probability" };

        case "khmer":
          if (g === 7) return { km: "ច្បាប់ប្រុស ច្បាប់ស្រី សញ្ញាវណ្ណយុត្តិ និងវេយ្យាករណ៍គ្រឹះ", en: "Didactic poetry, punctuation rules, and foundational Khmer grammar" };
          if (g === 8) return { km: "រឿងកុលាបប៉ៃលិន កាព្យ ៧ ពាក្យ និងតែងសេចក្តីពណ៌នា", en: "Kolab Pailin novel, 7-word poetic meter, and descriptive essays" };
          if (g === 9) return { km: "រឿងទុំទាវ កាព្យ ៨ ពាក្យ និងតែងសេចក្តីពន្យល់", en: "Tum Teav epic, 8-word meter, and explanatory essays" };
          if (g === 10) return { km: "រឿងរាមកេរ្តិ៍ខ្មែរ ក្បួនវេយ្យាករណ៍ស៊ីជម្រៅ និងតែងសេចក្តីពិភាក្សា", en: "Reamker epic, advanced grammar, and argumentative essay composition" };
          if (g === 11) return { km: "រឿងភូមិតិរច្ឆាន រឿងថៅកែចិត្តចោរ និងតែងសេចក្តីប្រៀបធៀប", en: "Phum Tirachan, Thao Ke Chet Chor, and comparative literary essays" };
          return { km: "អក្សរសិល្ប៍ តែងសេចក្តីបាក់ឌុប និងវិចារណកថាជាតិ", en: "Bac II examination essays, literary critiques, and analytical synthesis" };

        case "physics":
          if (g === 7) return { km: "រង្វាស់រង្វាល់ ម៉ាសមាឌ ដង់ស៊ីតេ និងកម្លាំងគ្រឹះ", en: "Units of measurement, mass density, force concepts, and temperature" };
          if (g === 8) return { km: "ល្បឿន សម្ពាធ កម្លាំងរុញអាកស៊ីម៉ែត ការងារ និងអានុភាព", en: "Speed, fluid pressure, Archimedes buoyant force, work, and power" };
          if (g === 9) return { km: "ច្បាប់ញូតុន ថាមពលស៊ីនេទិច ច្បាប់អូម និងអានុភាពអគ្គិសនី", en: "Newton's laws, kinetic energy, Ohm's law, and electric power" };
          if (g === 10) return { km: "ចលនាស្ទុះស្មើ ទំនាញសកល កម្លាំងកកិត និងច្បាប់រក្សាថាមពល", en: "Accelerated motion, gravitation, friction, and mechanical energy conservation" };
          if (g === 11) return { km: "អគ្គិសនីស្ទាទិច ច្បាប់គូឡុំ ដែនម៉ាញេទិច និងអាំងឌុចស្យុង", en: "Electrostatics, Coulomb's law, magnetic fields, and induction" };
          return { km: "លំយោលមេកានិច ប៉ោល រលក សៀគ្វី RLC និងរូបវិទ្យានុយក្លេអ៊ែរ", en: "Oscillations, wave propagation, AC circuits, and nuclear physics" };

        case "chemistry":
          if (g === 7) return { km: "រូបធាតុ ភាពរូប ទឹក បរិយាកាស និងបាតុភូតរូប-គីមី", en: "States of matter, water, air composition, and physical changes" };
          if (g === 8) return { km: "អាតូម ម៉ូលេគុល វ៉ាឡង់ និងច្បាប់រក្សាម៉ាសឡាវ័រហ្ស៊ីយេ", en: "Atoms, molecules, valency, and Lavoisier conservation of mass" };
          if (g === 9) return { km: "ម៉ូល សូលុយស្យុង កំហាប់ អាស៊ីត-បាស និងស៊េរីសកម្មភាពលោហៈ", en: "Mole calculations, molarity, acids-bases, and metal reactivity series" };
          if (g === 10) return { km: "រចនាសម្ព័ន្ធអាតូម តារាងខួប សម្ព័ន្ធគីមី និងឧស្ម័នបរិសុទ្ធ", en: "Atomic structure, periodic table, chemical bonds, and ideal gases" };
          if (g === 11) return { km: "ស៊ីនេទិចគីមី ល្បឿនប្រតិកម្ម លំនឹង និងអ៊ីដ្រូកាបួ (អាល់កាន)", en: "Reaction kinetics, chemical equilibrium, and organic hydrocarbons" };
          return { km: "លំនឹងគីមី គណនា pH អេស្ទែរ ខ្លាញ់ និងសាប៊ូកម្មបាក់ឌុប", en: "Chemical equilibrium, pH titration, esters, lipids, and polymers" };

        case "biology":
          if (g === 7) return { km: "កោសិកាភាវៈរស់ រចនាសម្ព័ន្ធរុក្ខជាតិ និងការធ្វើរស្មីសំយោគ", en: "Living cells, plant structures, and photosynthesis fundamentals" };
          if (g === 8) return { km: "ប្រព័ន្ធរំលាយអាហារ ប្រព័ន្ធឈាមរត់ និងដង្ហើមមនុស្ស", en: "Human digestive, circulatory, and respiratory systems" };
          if (g === 9) return { km: "ច្បាប់តំណពូជម៉ង់ដែល ក្រូម៉ូសូម និងការបន្តពូជ", en: "Mendelian genetics, chromosome inheritance, and reproduction" };
          if (g === 10) return { km: "ម៉ាក្រូម៉ូលេគុលជីវសាស្ត្រ អង់ស៊ីម ការបែងចែកកោសិកាមីតូស និងមេយ៉ូស", en: "Macromolecules, enzyme catalysts, mitosis, and meiosis" };
          if (g === 11) return { km: "រស្មីសំយោគស៊ីជម្រៅ ដង្ហើមកោសិកា ការសំយោគប្រូតេអ៊ីន និងហ្សែន", en: "Calvin cycle, cellular respiration, protein synthesis, and mutations" };
          return { km: "ហ្សែនវិទ្យាម៉ូលេគុល ការគណនាប្រវែង DNA ភាពស៊ាំ និងវិវត្តន៍", en: "Molecular genetics, DNA calculations, immunology, and evolution" };

        case "earth":
          if (g === 7) return { km: "ស្រទាប់ផែនដី ស្រទាប់បរិយាកាស និងវដ្តទឹក", en: "Earth layers, atmosphere strata, and hydrological cycle" };
          if (g === 8) return { km: "បន្ទះតិចតូនិក រញ្ជួយដី ភ្នំភ្លើង និងធនធានរ៉ែ", en: "Plate tectonics, earthquakes, volcanoes, and mineral resources" };
          if (g === 9) return { km: "អាកាសធាតុ ឧស្ម័នផ្ទះកញ្ចក់ និងបម្រែបម្រួលអាកាសធាតុ", en: "Atmospheric dynamics, greenhouse effect, and climate resilience" };
          if (g === 10) return { km: "ភូមិវិទ្យារូបវន្ត ស្រទាប់ថ្ម ផ្នត់ កំហុស និងផូស៊ីល", en: "Physical geology, rock strata, folds, faults, and fossils" };
          if (g === 11) return { km: "មហាសមុទ្រវិទ្យា ចរន្តទឹកសមុទ្រ វដ្តជីវគីមី និងតារាសាស្ត្រ", en: "Oceanography, ocean currents, biogeochemical cycles, and astronomy" };
          return { km: "តារារូបវិទ្យា ជីវិតផ្កាយ គ្រោះមហន្តរាយធម្មជាតិ និងថាមពលកកើតឡើងវិញ", en: "Astrophysics, stellar evolution, natural hazards, and renewable energy" };

        case "history":
          if (g === 7) return { km: "បុរេប្រវត្តិសាស្ត្រកម្ពុជា នគរភ្នំ និងចេនឡា", en: "Prehistoric Cambodia, Funan, and Chenla eras" };
          if (g === 8) return { km: "ចក្រភពអង្គរ រជ្ជកាលព្រះបាទជ័យវរ្ម័នទី ៧ និងអរិយធម៌ខ្មែរ", en: "Angkorian Empire, King Jayavarman VII, and classical Khmer civilization" };
          if (g === 9) return { km: "សម័យកណ្តាល លង្វែក ឧដុង្គ និងការបែកបាក់ជាតិ", en: "Post-Angkorian middle period, Longvek, Oudong, and internal strife" };
          if (g === 10) return { km: "កម្ពុជាសម័យអាណាព្យាបាលបារាំង និងការទាមទារឯករាជ្យ", en: "French Protectorate era, administrative reforms, and anti-colonial movements" };
          if (g === 11) return { km: "សម័យសង្គមរាស្ត្រនិយម និងសម័យសាធារណរដ្ឋខ្មែរ (១៩៧០-១៩៧៥)", en: "Sangkum Reastr Niyum and the Khmer Republic period (1970–1975)" };
          return { km: "កម្ពុជាប្រជាធិបតេយ្យ កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស និងនយោបាយឈ្នះ-ឈ្នះ", en: "Democratic Kampuchea, 1991 Paris Peace Agreements, and Win-Win Policy" };

        case "geography":
          if (g === 7) return { km: "ផែនទី ភូមិសាស្ត្រធម្មជាតិកម្ពុជា ជួរភ្នំ និងប្រព័ន្ធទន្លេ", en: "Map projections, physical geography, mountain ranges, and rivers" };
          if (g === 8) return { km: "អាកាសធាតុកម្ពុជា ធនធានធម្មជាតិ និងកសិកម្មគ្រួសារ", en: "Climate patterns, natural resources, and agricultural economy" };
          if (g === 9) return { km: "ប្រជាសាស្ត្រ ការបម្លាស់ទីលំនៅ និងការអភិវឌ្ឍទីក្រុង", en: "Demographics, population migration, and urban development" };
          if (g === 10) return { km: "ភូមិសាស្ត្រសេដ្ឋកិច្ចកម្ពុជា ហេដ្ឋារចនាសម្ព័ន្ធ និងឧស្សាហកម្ម", en: "Economic geography, transport infrastructure, and industrial zones" };
          if (g === 11) return { km: "សមាហរណកម្មអាស៊ាន និងភូមិសាស្ត្រតំបន់អាស៊ីអាគ្នេយ៍", en: "ASEAN economic integration and Southeast Asian regional geography" };
          return { km: "សាកលភាវូបនីយកម្ម ភូមិសាស្ត្រនយោបាយពិពភលោក និងការអភិវឌ្ឍចីរភាព", en: "Economic globalization, world geopolitics, and sustainable development" };

        case "english":
          if (g === 7) return { km: "Present simple, classroom language, greetings & dialogs", en: "Basic present tense, classroom language, and daily conversations" };
          if (g === 8) return { km: "Past simple, comparative adjectives, and narrative reading", en: "Past narrative tenses, comparatives, and reading comprehension" };
          if (g === 9) return { km: "Present perfect, passive voice, and paragraph writing", en: "Present perfect, passive structures, and structured paragraphs" };
          if (g === 10) return { km: "Modal verbs, conditionals, and intermediate reading", en: "Modal auxiliaries, conditionals, and reading comprehension" };
          if (g === 11) return { km: "Relative clauses, reported speech, and argumentative essays", en: "Relative clauses, indirect speech, and opinion essay writing" };
          return { km: "Academic reading comprehension, advanced syntax, and Bac II mastery", en: "Advanced syntax, formal academic essays, and Bac II exam mastery" };

        case "ict":
          if (g <= 9) return { km: "មូលដ្ឋានកុំព្យូទ័រ ខ្មែរយូនីកូដ កម្មវិធីការិយាល័យ អ៊ីនធឺណិត និងសុវត្ថិភាពឌីជីថល", en: "Computer literacy, Khmer Unicode typing, Office apps, OER internet, and cyber safety" };
          return { km: "កម្មវិធីការិយាល័យកម្រិតខ្ពស់ (Word, Excel, PowerPoint) រចនារូបភាព និងសុវត្ថិភាពទិន្នន័យ", en: "Advanced Office productivity (Word, Excel spreadsheets, slides), multimedia & data security" };

        case "morality":
          if (g <= 9) return { km: "សីលធម៌ក្នុងគ្រួសារ សាលារៀន វប្បធម៌ និងសិទ្ធិកុមារ", en: "Family ethics, school discipline, cultural heritage, and child rights" };
          return { km: "នីតិរដ្ឋ រដ្ឋធម្មនុញ្ញ សិទ្ធិមនុស្ស និងសីលធម៌សកល", en: "Rule of law, constitution, democratic institutions, and human rights" };

        default:
          return { km: "មេរៀនស្តង់ដារជាតិ MoEYS", en: "Official MoEYS curriculum module" };
      }
    };

    const subjectsOrder = subjectsBase.map((s) => {
      const summary = getGradeSubjectSummary(s.slug, grade);
      return {
        ...s,
        desc_km: summary.km,
        desc_en: summary.en,
      };
    });

    const result: UnitWithLessons[] = [];
    let unitIndex = 0;
    const handledSubjectSlugs = new Set<string>();

    for (const sub of subjectsOrder) {
      const subjectLessons = lessons.filter((l) => l.subject?.slug === sub.slug);
      if (subjectLessons.length === 0) continue;

      handledSubjectSlugs.add(sub.slug);
      unitIndex++;
      const unitDef: CurriculumUnitDefinition = {
        id: `unit-all-g${grade}-${sub.slug}`,
        unitNumber: unitIndex,
        title_km: sub.name_km,
        title_en: sub.name_en,
        description_km: sub.desc_km,
        description_en: sub.desc_en,
        icon: sub.icon,
        lessonIds: subjectLessons.map((l) => l.id),
      };

      const completedInUnit = subjectLessons.filter((l) => completedIds.has(l.id)).length;
      const isCompleted = completedInUnit === subjectLessons.length;
      // Sequential unit locking: Unit 1 unlocked, Unit N unlocked when previous is completed
      const isLocked = unitIndex > 1 && !result[unitIndex - 2]?.isCompleted;

      result.push({
        unit: unitDef,
        lessons: subjectLessons,
        isLocked,
        isCompleted,
        completedCount: completedInUnit,
        totalCount: subjectLessons.length,
        progressPercent:
          subjectLessons.length > 0
            ? Math.round((completedInUnit / subjectLessons.length) * 100)
            : 0,
      });
    }

    // Safety fallback: capture any custom/unlisted subjects so no lessons are ever dropped
    const leftoverLessons = lessons.filter(
      (l) => l.subject?.slug && !handledSubjectSlugs.has(l.subject.slug),
    );
    if (leftoverLessons.length > 0) {
      unitIndex++;
      const firstL = leftoverLessons[0];
      const leftoverDef: CurriculumUnitDefinition = {
        id: `unit-all-g${grade}-custom`,
        unitNumber: unitIndex,
        title_km: firstL.subject?.name_km || "មុខវិជ្ជាបន្ថែម",
        title_en: firstL.subject?.name_en || "Additional Studies",
        description_km: "មេរៀនស្តង់ដារជាតិ MoEYS បន្ថែម",
        description_en: "Supplementary MoEYS National Curriculum modules",
        icon: "📚",
        lessonIds: leftoverLessons.map((l) => l.id),
      };
      const completedLeft = leftoverLessons.filter((l) => completedIds.has(l.id)).length;
      result.push({
        unit: leftoverDef,
        lessons: leftoverLessons,
        isLocked: unitIndex > 1 && !result[unitIndex - 2]?.isCompleted,
        isCompleted: completedLeft === leftoverLessons.length,
        completedCount: completedLeft,
        totalCount: leftoverLessons.length,
        progressPercent:
          leftoverLessons.length > 0
            ? Math.round((completedLeft / leftoverLessons.length) * 100)
            : 0,
      });
    }

    return result;
  }

  // ============================================================================
  // CASE B: SPECIFIC SUBJECT VIEW (e.g. Mathematics Grade 9, Khmer Grade 12)
  // Partition lessons into official chapters starting from Unit 1 (ជំពូកទី ១)
  // ============================================================================
  const registryKey = `${grade}-${subjectSlug}`;
  let unitDefs = MOEYS_UNITS_REGISTRY[registryKey];

  if (!unitDefs || unitDefs.length === 0) {
    unitDefs = buildGenericUnitsForSubject(lessons, grade, subjectSlug);
  }

  const result: UnitWithLessons[] = [];
  const lessonMap = new Map(lessons.map((l) => [l.id, l]));
  const claimedLessonIds = new Set<string>();

  for (let i = 0; i < unitDefs.length; i++) {
    const def = unitDefs[i];
    const unitLessons: LessonNode[] = [];

    for (const id of def.lessonIds) {
      const found = lessonMap.get(id);
      if (found) {
        unitLessons.push(found);
        claimedLessonIds.add(id);
      }
    }

    if (unitLessons.length === 0) continue;

    const completedInUnit = unitLessons.filter((l) => completedIds.has(l.id)).length;
    const isCompleted = completedInUnit === unitLessons.length;
    // Sequential unit locking: Unit 1 is always unlocked. Unit N is locked until Unit N-1 is 100% completed!
    const isLocked = i > 0 && !result[i - 1]?.isCompleted;

    result.push({
      unit: def,
      lessons: unitLessons,
      isLocked,
      isCompleted,
      completedCount: completedInUnit,
      totalCount: unitLessons.length,
      progressPercent:
        unitLessons.length > 0 ? Math.round((completedInUnit / unitLessons.length) * 100) : 0,
    });
  }

  // Handle any remaining unclaimed lessons (e.g. newly added or custom)
  const remainingLessons = lessons.filter((l) => !claimedLessonIds.has(l.id));
  if (remainingLessons.length > 0) {
    const nextUnitNum = result.length + 1;
    const fallbackDef: CurriculumUnitDefinition = {
      id: `unit-g${grade}-${subjectSlug}-extra`,
      unitNumber: nextUnitNum,
      title_km: `ការអនុវត្ត និងលំហាត់បន្ថែម`,
      title_en: `Extended Practice & Mastery`,
      description_km: `លំហាត់អនុវត្តជាក់ស្តែង និងត្រៀមប្រឡងស្ដង់ដារ MoEYS`,
      description_en: `Applied exercises and MoEYS standard exam preparation modules`,
      icon: "🎯",
      lessonIds: remainingLessons.map((l) => l.id),
    };

    const completedInRemaining = remainingLessons.filter((l) => completedIds.has(l.id)).length;
    result.push({
      unit: fallbackDef,
      lessons: remainingLessons,
      isLocked: result.length > 0 && !result[result.length - 1]?.isCompleted,
      isCompleted: completedInRemaining === remainingLessons.length,
      completedCount: completedInRemaining,
      totalCount: remainingLessons.length,
      progressPercent:
        remainingLessons.length > 0
          ? Math.round((completedInRemaining / remainingLessons.length) * 100)
          : 0,
    });
  }

  return result;
}
