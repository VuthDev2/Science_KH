// ==============================================================================
// ScienceKH — STEM Virtual Laboratory Framework & Curriculum Models
// Comprehensive scientific models for Guided Experiments, Free Exploration,
// Student Lab Notebooks, and Printable Scientific Experiment Reports.
// ==============================================================================

export type LabMode = "guided" | "free_exploration";

export interface LabPrerequisite {
  titleKm: string;
  titleEn: string;
  conceptKm: string;
  conceptEn: string;
}

export interface GuidedStep {
  stepNumber: number;
  titleKm: string;
  titleEn: string;
  objectiveKm?: string;
  objectiveEn?: string;
  instructionKm: string;
  instructionEn: string;
  observeKm?: string;
  observeEn?: string;
  predictionQuestionKm: string;
  predictionQuestionEn: string;
  predictionOptionsKm: string[];
  predictionOptionsEn: string[];
  expectedPresetId?: string;
  expectedConditionKm: string;
  expectedConditionEn: string;
  explanationKm: string;
  explanationEn: string;
}

export interface AnalysisQuestion {
  id: string;
  questionKm: string;
  questionEn: string;
  hintKm: string;
  hintEn: string;
  sampleAnswerKm: string;
  sampleAnswerEn: string;
}

export interface VirtualLabMeta {
  id: string;
  slug: string;
  discipline: "physics" | "chemistry" | "biology";
  grade: number;
  titleKm: string;
  titleEn: string;
  curriculumReferenceKm: string;
  curriculumReferenceEn: string;
  overviewKm: string;
  overviewEn: string;
  learningObjectivesKm: string[];
  learningObjectivesEn: string[];
  prerequisites: LabPrerequisite[];
  guidedSteps: GuidedStep[];
  analysisQuestions: AnalysisQuestion[];
}

export const VIRTUAL_LABS_METADATA: Record<string, VirtualLabMeta> = {
  "lab-optics-thin-lens": {
    id: "lab-optics-thin-lens",
    slug: "optics-thin-lens",
    discipline: "physics",
    grade: 12,
    titleKm: "អុបទិកធរណីមាត្រ៖ រូបមន្តកែវស្តើង និងការកកើតរូបភាព",
    titleEn: "Geometric Optics: Thin-Lens Equation & Image Formation",
    curriculumReferenceKm: "រូបវិទ្យា ថ្នាក់ទី១២ — ជំពូកទី ៤៖ អុបទិកធរណីមាត្រ (មេរៀនទី ១៖ កែវស្តើង)",
    curriculumReferenceEn: "Physics Grade 12 — Chapter 4: Geometric Optics (Lesson 1: Thin Lenses)",
    overviewKm:
      "ពិសោធន៍ជាក់ស្តែងលើការចំណាំងកាំរស្មីពន្លឺតាមកែវប៉ោង (Convex) និងកែវផត (Concave)។ ផ្ទៀងផ្ទាត់រូបមន្តកែវស្តើង 1/f = 1/d_o + 1/d_i និងគណនាព្រីកលីនេអ៊ែរ m = -d_i/d_o សម្រាប់គ្រប់ទីតាំងវត្ថុ។",
    overviewEn:
      "Conduct virtual ray-tracing through converging and diverging lenses. Verify the Gaussian thin-lens equation 1/f = 1/do + 1/di and measure linear magnification m = -di/do.",
    learningObjectivesKm: [
      "កំណត់ទីតាំង និងលក្ខណៈនៃរូបភាព (ពិត ឬមិនពិត, ត្រង់ ឬផ្កាប់) តាមរយៈចម្ងាយវត្ថុ d_o ប្រៀបធៀបនឹងកំណុំ f",
      "ផ្ទៀងផ្ទាត់ទំនាក់ទំនងគណិតវិទ្យា 1/f = 1/d_o + 1/d_i ជាមួយទិន្នន័យជាក់ស្តែងក្នុងតារាងពិសោធន៍",
      "យល់ដឹងពីគោលការណ៍នៃឧបករណ៍អុបទិកជាក់ស្តែងដូចជា កែវពង្រីកដៃ ម៉ាស៊ីនថតរូប និងម៉ាស៊ីនបញ្ចាំងស្លាយ",
      "អនុវត្តច្បាប់សញ្ញាក្នុងការប្រឡងបាក់ឌុបជាតិ (d_i > 0 រូបភាពពិត, d_i < 0 រូបភាពមិនពិត)",
    ],
    learningObjectivesEn: [
      "Determine image location, orientation, and nature (real vs. virtual) as a function of object distance relative to focal points.",
      "Experimentally verify the thin-lens formula 1/f = 1/do + 1/di using an empirical measurement table.",
      "Relate lens ray tracing to everyday optical instruments (camera, projector, magnifying glass).",
      "Apply the standard Cartesian sign convention used in MoEYS Bac II examinations.",
    ],
    prerequisites: [
      {
        titleKm: "កាំរស្មីចម្បងទាំង ៣ (Principal Rays)",
        titleEn: "The 3 Principal Rays",
        conceptKm: "១. កាំស្របអ័ក្សចាំងកាត់កំណុំ F' | ២. កាំកាត់គល់ O មិនវៀច | ៣. កាំកាត់កំណុំ F ចាំងស្របអ័ក្ស។",
        conceptEn: "1. Parallel ray refracts through focal point F' | 2. Central ray passes straight through O | 3. Focal ray emerges parallel.",
      },
      {
        titleKm: "កម្លាំងពង្រីកកែវ (Optical Power)",
        titleEn: "Optical Power (Diopters)",
        conceptKm: "P = 1/f (ខ្នាត ឌីអូបទ្រី δ, f គិតជាម៉ែត្រ m)។ កែវប៉ោង P > 0, កែវផត P < 0។",
        conceptEn: "P = 1/f in meters (Diopters δ). Convex lenses have P > 0; concave have P < 0.",
      },
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        titleKm: "វត្ថុហួស 2F",
        titleEn: "Object beyond 2F",
        objectiveKm: "កំណត់លក្ខណៈរូបភាពពិតនៅពេលវត្ថុស្ថិតនៅឆ្ងាយជាង 2F នៃកែវប៉ោង",
        objectiveEn: "Determine the image position and nature when a real object sits beyond 2F.",
        instructionKm: "កំណត់កែវប៉ោង (Convex), កំណុំ f = +100 mm និងដាក់វត្ថុនៅ d_o = 250 mm (ហួស 2F)។",
        instructionEn: "Set a converging lens with f = +100 mm and move the object to do = 250 mm (beyond 2F).",
        observeKm: "សង្កេតទីតាំងរូបភាពនៅចន្លោះ F' និង 2F' ទិសដៅផ្កាប់ចុះក្រោម និងកម្ពស់រូបភាពតូចជាងវត្ថុ។",
        observeEn: "Watch where the three rays converge between F' and 2F', inverted and smaller than the object.",
        predictionQuestionKm: "តើរូបភាពដែលកើតឡើងមានលក្ខណៈដូចម្តេច?",
        predictionQuestionEn: "What is the expected nature and scale of the image?",
        predictionOptionsKm: [
          "រូបភាពពិត ផ្កាប់ តូចជាងវត្ថុ",
          "រូបភាពមិនពិត ត្រង់ ធំជាងវត្ថុ",
          "រូបភាពពិត ផ្កាប់ ប៉ុនវត្ថុដើម",
        ],
        predictionOptionsEn: [
          "Real, Inverted, Diminished",
          "Virtual, Upright, Magnified",
          "Real, Inverted, Same Size",
        ],
        expectedPresetId: "beyond_2f",
        expectedConditionKm: "d_o = 250 mm => d_i = +166.7 mm, m = -0.67 (តូចជាងវត្ថុ)",
        expectedConditionEn: "do = 250 mm => di = +166.7 mm, m = -0.67 (diminished)",
        explanationKm: "នៅពេលវត្ថុស្ថិតនៅហួស 2F រូបភាពពិតតែងតែកើតនៅចន្លោះ F' និង 2F' ជានិច្ច ផ្កាប់ និងតូចជាងវត្ថុ។",
        explanationEn: "When the object is beyond 2F, the real image forms between F' and 2F', inverted and diminished.",
      },
      {
        stepNumber: 2,
        titleKm: "វត្ថុចំ 2F (សមមាត្រ ១:១)",
        titleEn: "Object at 2F (1:1 symmetry)",
        objectiveKm: "ផ្ទៀងផ្ទាត់ទីតាំងសមមាត្រដែលរូបភាពមានទំហំស្មើវត្ថុដើម",
        objectiveEn: "Verify the symmetrical configuration where image height equals object height.",
        instructionKm: "រំកិលវត្ថុមកចំ d_o = 200 mm (ស្មើ 2f) រួចប្រៀបធៀបកម្ពស់ h_i និង h_o។",
        instructionEn: "Move the object to do = 200 mm (exactly 2f) and compare image height hi to object height ho.",
        observeKm: "សង្កេតរូបភាពកើតចំ 2F' (d_i = +200 mm) មានកម្ពស់ស្មើវត្ថុដើមប៉ុន្តែផ្កាប់ចុះក្រោម។",
        observeEn: "Observe the image forming exactly at 2F' (di = +200 mm) with |hi| = ho and inverted orientation.",
        predictionQuestionKm: "តើព្រីក m នឹងស្មើនឹងប៉ុន្មាននៅពេល d_o = 2f?",
        predictionQuestionEn: "What will the magnification m be when do = 2f?",
        predictionOptionsKm: ["m = -1.0 (ទំហំប៉ុនវត្ថុ)", "m = -2.0 (ធំពីរដង)", "m = +1.0 (ត្រង់ឡើងលើ)"],
        predictionOptionsEn: ["m = -1.0 (equal size)", "m = -2.0 (double size)", "m = +1.0 (upright)"],
        expectedPresetId: "at_2f",
        expectedConditionKm: "d_o = 200 mm => d_i = +200 mm, m = -1.0",
        expectedConditionEn: "do = 200 mm => di = +200 mm, m = -1.0",
        explanationKm: "នៅចំណុច 2F ចម្ងាយរូបភាព d_i = 2f = 200 mm។ រូបភាពមានទំហំប៉ុនវត្ថុដើមបេះបិទ ប៉ុន្តែផ្កាប់ចុះក្រោម (m = -1.0)។",
        explanationEn: "At 2F, di = 2f = 200 mm. The real image is inverted and identical in height to the object (m = -1.0).",
      },
      {
        stepNumber: 3,
        titleKm: "វត្ថុចន្លោះ F និង 2F",
        titleEn: "Object between F and 2F",
        objectiveKm: "សង្កេតការពង្រីករូបភាពពិតនៅពេលរំកិលវត្ថុខិតជិតកំណុំ F",
        objectiveEn: "Observe real-image magnification as the object approaches the focal point.",
        instructionKm: "ដាក់វត្ថុនៅចម្ងាយ d_o = 140 mm (ចន្លោះ F = 100 mm និង 2F = 200 mm)។",
        instructionEn: "Set object distance to do = 140 mm (between F = 100 mm and 2F = 200 mm).",
        observeKm: "សង្កេតរូបភាពពិតរំកិលទៅហួស 2F' (d_i = +350 mm) ហើយកម្ពស់រូបភាពធំជាងវត្ថុដើម។",
        observeEn: "Notice the real image moves far beyond 2F' (di = +350 mm) and becomes much taller than the object.",
        predictionQuestionKm: "តើចម្ងាយរូបភាព d_i នឹងស្ថិតនៅតំបន់ណា?",
        predictionQuestionEn: "Where will the image form and how will its size compare?",
        predictionOptionsKm: [
          "ហួស 2F' (d_i = +350 mm, ព្រីក m = -2.50)",
          "ចន្លោះ F' និង 2F' (តូចជាងវត្ថុ)",
          "នៅខាងវត្ថុ d_i < 0 (រូបភាពមិនពិត)",
        ],
        predictionOptionsEn: [
          "Beyond 2F' (di = +350 mm, m = -2.50, enlarged)",
          "Between F' and 2F' (diminished)",
          "On the object side di < 0 (virtual)",
        ],
        expectedPresetId: "between_f_and_2f",
        expectedConditionKm: "d_i = (100 * 140) / (140 - 100) = +350 mm, m = -2.50",
        expectedConditionEn: "di = (100 * 140) / (140 - 100) = +350 mm, m = -2.50",
        explanationKm: "នៅពេល d_o ស្ថិតចន្លោះ F និង 2F រូបភាពពិតកើតនៅហួស 2F' ផ្កាប់ និងធំជាងវត្ថុដើម (|m| > 1)។",
        explanationEn: "With do between F and 2F, the real image forms beyond 2F', inverted and enlarged (|m| > 1).",
      },
      {
        stepNumber: 4,
        titleKm: "វត្ថុក្នុងកំណុំ F",
        titleEn: "Object inside focal point",
        objectiveKm: "ស្វែងយល់ពីការកកើតរូបភាពមិនពិតតាមរយៈកាំរស្មីបន្លាយត្រឡប់ក្រោយ",
        objectiveEn: "Examine how diverging refracted rays form an enlarged virtual image when traced backward.",
        instructionKm: "រំកិលវត្ថុឱ្យជិតកែវ d_o = 60 mm (d_o < f = 100 mm)។",
        instructionEn: "Move the object inside the focal point to do = 60 mm (do < f = 100 mm).",
        observeKm: "សង្កេតកាំរស្មីខាងស្តាំបែកចេញពីគ្នា និងបន្ទាត់ដាច់បន្លាយត្រឡប់ក្រោយប្រសព្វគ្នាបង្កើតរូបភាពមិនពិតត្រង់។",
        observeEn: "Watch the outgoing rays diverge on the right while dashed backward extensions meet to form an upright virtual image.",
        predictionQuestionKm: "តើកាំរស្មីចាំងនឹងជួបគ្នាដោយរបៀបណា?",
        predictionQuestionEn: "How do the refracted rays behave?",
        predictionOptionsKm: [
          "កាំរស្មីបែកចេញពីគ្នា បង្កើតរូបភាពមិនពិត ត្រង់ ធំជាងវត្ថុ",
          "កាំរស្មីជួបគ្នា បង្កើតរូបភាពពិត ផ្កាប់",
          "កាំរស្មីស្របគ្នា គ្មានរូបភាព",
        ],
        predictionOptionsEn: [
          "Diverge and form a virtual, upright, enlarged image (m > +1)",
          "Converge and form a real inverted image",
          "Parallel rays with no image",
        ],
        expectedPresetId: "inside_f",
        expectedConditionKm: "d_i = (100 * 60) / (60 - 100) = -150 mm (រូបភាពមិនពិត, m = +2.50)",
        expectedConditionEn: "di = (100 * 60) / (60 - 100) = -150 mm (virtual image, m = +2.50)",
        explanationKm: "កាំរស្មីឆ្លងកាត់កែវហើយបែកចេញពីគ្នា។ កាំរស្មីបន្លាយត្រឡប់ក្រោយប្រសព្វគ្នាបង្កើតរូបភាពមិនពិត ត្រង់ ធំជាងវត្ថុ (m = +2.50) នៅ d_i = -150 mm។",
        explanationEn: "Refracted rays diverge on exit; their backward extensions intersect on the incident side at di = -150 mm (m = +2.50).",
      },
    ],
    analysisQuestions: [
      {
        id: "q-opt-1",
        questionKm: "ហេតុអ្វីបានជាចម្ងាយរូបភាព d_i មានតម្លៃអវិជ្ជមាន (-) នៅពេលវត្ថុស្ថិតនៅចន្លោះគល់ O និងកំណុំ F?",
        questionEn: "Why is image distance di negative when the object is located inside the focal length (do < f)?",
        hintKm: "គិតអំពីនិយមន័យនៃរូបភាពមិនពិត និងការជួបគ្នានៃកាំរស្មីពន្លឺបន្លាយត្រឡប់ក្រោយ។",
        hintEn: "Consider the definition of a virtual image formed by diverging refracted rays projected backwards.",
        sampleAnswerKm: "ព្រោះកាំរស្មីឆ្លងកាត់កែវហើយរីកបែកចេញពីគ្នា មិនអាចជួបគ្នាជាក់ស្តែងនៅលើផ្ទាំងបានទេ។ កាំរស្មីបន្លាយត្រឡប់ក្រោយទើបប្រសព្វគ្នា បង្កើតជារូបភាពមិនពិត (Virtual Image) ដែលតាមច្បាប់សញ្ញាកំណត់ d_i < 0។",
        sampleAnswerEn: "Because the refracted rays diverge on the transmission side and do not physically converge on a screen. Their backward virtual extensions intersect on the incident side, representing a virtual image with di < 0.",
      },
      {
        id: "q-opt-2",
        questionKm: "តើកែវផត (Concave Lens) អាចបង្កើតរូបភាពពិតបានដែរឬទេ ចំពោះវត្ថុពិត? ចូរបកស្រាយ។",
        questionEn: "Can a concave (diverging) lens ever produce a real image of a real object? Explain.",
        hintKm: "សាកល្បងពិនិត្យរូបមន្ត d_i = (-|f| * d_o) / (d_o + |f|)។",
        hintEn: "Examine the sign of di = (-|f| * do) / (do + |f|) for all positive do.",
        sampleAnswerKm: "មិនអាចទេ! ចំពោះវត្ថុពិត (d_o > 0) កែវផតមាន f < 0 នាំឱ្យភាគយកអវិជ្ជមាន និងភាគបែងវិជ្ជមានជានិច្ច ធ្វើឱ្យ d_i < 0 ជានិច្ច។ ដូច្នេះកែវផតបង្កើតបានតែរូបភាពមិនពិត ត្រង់ និងតូចជាងវត្ថុប៉ុណ្ណោះ។",
        sampleAnswerEn: "No. For any real object (do > 0), because f < 0, di is strictly negative for all distances. Hence, a concave lens always yields a virtual, upright, and diminished image.",
      },
    ],
  },

  "lab-ph-titration": {
    id: "lab-ph-titration",
    slug: "ph-titration",
    discipline: "chemistry",
    grade: 12,
    titleKm: "អត្រាកម្មអាស៊ីត-បាស៖ ការបន្សាប និងខ្សែកោង pH",
    titleEn: "Acid-Base Titration: Neutralization & pH Curve",
    curriculumReferenceKm: "គីមីវិទ្យា ថ្នាក់ទី១២ — ជំពូកទី ២៖ អាស៊ីត-បាស (មេរៀនទី ៣៖ អត្រាកម្ម)",
    curriculumReferenceEn: "Chemistry Grade 12 — Chapter 2: Acids and Bases (Lesson 3: Titration)",
    overviewKm:
      "ពិសោធន៍អត្រាកម្មអាស៊ីតខ្លាំង (HCl 0.1 M) ដោយបាសខ្លាំង (NaOH 0.1 M) តាមរយៈប៊ុយរ៉ែត។ តាមដានការប្រែប្រួល pH ការប្តូរពណ៌អង្គចង្អុលពណ៌ និងកំណត់ចំណុចសមមូលគីមី។",
    overviewEn:
      "Simulate the titration of a strong acid (0.1 M HCl) with a strong base (0.1 M NaOH). Track pH evolution, observe indicator transitions, and identify stoichiometric equivalence.",
    learningObjectivesKm: [
      "ពន្យល់ពីភាពខុសគ្នារវាងចំណុចសមមូល (Equivalence Point) និងចំណុចបញ្ចប់អត្រាកម្ម (Endpoint)",
      "គណនាកំហាប់សូលុយស្យុងអាស៊ីតតាមរូបមន្ត C_A * V_A = C_B * V_B",
      "វិភាគលក្ខណៈខ្សែកោង pH៖ តំបន់មុនសមមូល ការកើនឡើង pH គំហុក និងតំបន់ក្រោយសមមូល",
      "ជ្រើសរើសអង្គចង្អុលពណ៌សមស្រប (Phenolphthalein vs. Bromothymol Blue)",
    ],
    learningObjectivesEn: [
      "Distinguish between theoretical equivalence point and experimental indicator endpoint.",
      "Calculate unknown acid concentration using CA * VA = CB * VB stoichiometry.",
      "Analyze the sigmoidal pH curve: buffer region, steep vertical inflection, and plateau.",
      "Select appropriate chemical indicators based on pH transition range.",
    ],
    prerequisites: [
      {
        titleKm: "និយមន័យ pH និងផលគុណអ៊ីយ៉ុងនៃទឹក",
        titleEn: "pH Definition & Water Ion Product",
        conceptKm: "pH = -log[H3O+], pOH = -log[OH-], pH + pOH = 14 (នៅសីតុណ្ហភាព 25 °C)។",
        conceptEn: "pH = -log[H3O+], pOH = -log[OH-], pH + pOH = 14 (at 25 °C).",
      },
      {
        titleKm: "សមីការបន្សាបអាស៊ីតខ្លាំង-បាសខ្លាំង",
        titleEn: "Neutralization Stoichiometry",
        conceptKm: "H3O+ + OH- -> 2 H2O (នៅចំណុចសមមូល n(H+) = n(OH-) នាំឱ្យ pH = 7.00)។",
        conceptEn: "H3O+ + OH- -> 2 H2O. At equivalence point, moles H+ = moles OH- yielding pH = 7.00.",
      },
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        titleKm: "ជំហានទី ១៖ វាស់កម្រិត pH ដើមនៃអាស៊ីត",
        titleEn: "Step 1: Measure Initial Acid pH",
        instructionKm: "ពិនិត្យសូលុយស្យុង 25 mL នៃ HCl 0.1 M ក្នុងប្លាកុង មុនពេលបន្ថែមបាស NaOH (V_B = 0 mL)។",
        instructionEn: "Observe the 25 mL aliquot of 0.1 M HCl before adding any NaOH titrant (VB = 0 mL).",
        predictionQuestionKm: "តើកម្រិត pH ដើមនៃ HCl 0.1 M គួរស្មើនឹងប៉ុន្មាន?",
        predictionQuestionEn: "What is the theoretical initial pH of 0.1 M HCl?",
        predictionOptionsKm: ["pH = 1.00", "pH = 7.00", "pH = 0.10"],
        predictionOptionsEn: ["pH = 1.00", "pH = 7.00", "pH = 0.10"],
        expectedConditionKm: "pH = -log(0.1) = 1.00",
        expectedConditionEn: "pH = -log(0.1) = 1.00",
        explanationKm: "HCl ជាអាស៊ីតខ្លាំងដែលបំបែកជាអ៊ីយ៉ុងសព្វ [H3O+] = C_A = 0.1 M នាំឱ្យ pH = -log(0.1) = 1.00។",
        explanationEn: "HCl is a strong monoprotic acid that fully dissociates. [H3O+] = 0.1 M, yielding pH = -log(0.1) = 1.00.",
      },
      {
        stepNumber: 2,
        titleKm: "ជំហានទី ២៖ បន្ថែមបាសបន្តិចម្តងៗ (តំបន់មុនសមមូល)",
        titleEn: "Step 2: Gradual Base Addition (Pre-Equivalence)",
        instructionKm: "បន្ថែម NaOH 10.0 mL ចូលក្នុងប្លាកុង រួចសង្កេតកម្រិត pH និងពណ៌នៃសូលុយស្យុង។",
        instructionEn: "Add 10.0 mL of NaOH into the flask and observe pH and indicator color.",
        predictionQuestionKm: "តើហេតុអ្វីបានជា pH កើនឡើងតិចតួច (pH ≈ 1.37) បើទោះជាបន្ថែមបាសដល់ទៅ 10 mL?",
        predictionQuestionEn: "Why does the pH rise slowly (pH ≈ 1.37) despite adding 10 mL of base?",
        predictionOptionsKm: [
          "ដោយសារមាត្រដ្ឋាន pH ជាលោការីត (Logarithmic Scale) ហើយអ៊ីយ៉ុង H+ នៅសល់ច្រើន",
          "ដោយសារបាស NaOH មិនមានប្រតិកម្ម",
          "ដោយសារសីតុណ្ហភាពត្រជាក់",
        ],
        predictionOptionsEn: [
          "Because pH is logarithmic and remaining [H+] is still very high",
          "Because NaOH didn't react",
          "Because of temperature effects",
        ],
        expectedConditionKm: "V_B = 10 mL => pH ≈ 1.37 (សូលុយស្យុងនៅតែថ្លា)",
        expectedConditionEn: "VB = 10 mL => pH ≈ 1.37 (solution remains clear)",
        explanationKm: "មាត្រដ្ឋាន pH ជាអនុគមន៍លោការីត។ ពេល H+ នៅសល់ 1.5 mmol ក្នុងមាឌសរុប 35 mL កំហាប់ [H+] = 0.043 M នាំឱ្យ pH = 1.37។",
        explanationEn: "pH is a base-10 logarithmic scale. The residual 1.5 mmol of H+ in 35 mL maintains [H+] = 0.043 M, keeping pH low.",
      },
      {
        stepNumber: 3,
        titleKm: "ជំហានទី ៣៖ ឈានដល់ចំណុចសមមូលគីមី (V_B = 25.0 mL)",
        titleEn: "Step 3: Reaching Stoichiometric Equivalence",
        instructionKm: "បន្តក់ NaOH រហូតដល់ V_B = 25.0 mL (ចំណុចសមមូល stoichiometric)។",
        instructionEn: "Titrate until exactly VB = 25.0 mL is reached (stoichiometric equivalence point).",
        predictionQuestionKm: "តើ pH នៅចំណុចសមមូលរវាង HCl និង NaOH ស្មើនឹងប៉ុន្មាននៅ 25 °C?",
        predictionQuestionEn: "What is the pH at the equivalence point of HCl and NaOH at 25 °C?",
        predictionOptionsKm: ["pH = 7.00 (ណឺត)", "pH = 8.20 (ផ្កាឈូក)", "pH = 1.00 (អាស៊ីត)"],
        predictionOptionsEn: ["pH = 7.00 (Neutral)", "pH = 8.20 (Pink)", "pH = 1.00 (Acidic)"],
        expectedConditionKm: "V_B = 25.0 mL => n(H+) = n(OH-) => pH = 7.00",
        expectedConditionEn: "VB = 25.0 mL => n(H+) = n(OH-) => pH = 7.00",
        explanationKm: "អំបិល NaCl និងទឹកដែលកកើតជាសារធាតុណឺត មិនធ្វើអ៊ីដ្រូលីសទេ។ ដូច្នេះ pH ត្រូវបានកំណត់ដោយស្វ័យអ៊ីយ៉ុងកម្មនៃទឹក [H3O+] = 10^-7 M នាំឱ្យ pH = 7.00។",
        explanationEn: "NaCl does not undergo hydrolysis. The pH is dictated solely by water autoionization [H3O+] = 10^-7 M, yielding neutral pH = 7.00.",
      },
    ],
    analysisQuestions: [
      {
        id: "q-ph-1",
        questionKm: "ហេតុអ្វីបានជាគេអាចប្រើ Phenolphthalein (ដែលប្តូរពណ៌នៅ pH 8.2 - 10) សម្រាប់អត្រាកម្មអាស៊ីតខ្លាំង-បាសខ្លាំង ទោះបីជាចំណុចសមមូលគឺ pH 7.00 ក៏ដោយ?",
        questionEn: "Why is phenolphthalein suitable for strong acid-strong base titration even though its transition range (pH 8.2-10) is above pH 7.00?",
        hintKm: "ពិនិត្យមើលជម្រាលដ៏ចោទនៃខ្សែកោង pH នៅក្បែរចំណុចសមមូល (ពី pH 4 ដល់ pH 10 ត្រឹមតែ ១ ដំណក់)។",
        hintEn: "Examine the steepness of the pH jump around 25 mL: a fraction of a drop shifts pH from ~4 to ~10.",
        sampleAnswerKm: "ដោយសារនៅក្បែរចំណុចសមមូល ខ្សែកោង pH មានជម្រាលកើនឡើងយ៉ាងគំហុក (Inflection)។ ត្រឹមតែមួយដំណក់នៃ NaOH អាចធ្វើឱ្យ pH លោតផ្លោះពី pH 4 ទៅលើស pH 9 ភ្លាមៗ ធ្វើឱ្យកំហុសអត្រាកម្ម (Titration error) តូចបំផុតស្ទើរតែស្មើសូន្យ។",
        sampleAnswerEn: "Because the pH curve has a near-vertical inflection around the equivalence point. A single drop of NaOH abruptly surges the pH from ~4 to ~10, causing negligible titration error between the stoichiometric equivalence point and the indicator endpoint.",
      },
    ],
  },

  "lab-genetics-punnett": {
    id: "lab-genetics-punnett",
    slug: "genetics-punnett",
    discipline: "biology",
    grade: 12,
    titleKm: "ពន្ធុវិទ្យាម៉ង់ដែល៖ ក្រឹត្យក្រមបំណែងចែក និងតារាងពុណ្ណែត",
    titleEn: "Mendelian Genetics: Law of Segregation & Punnett Squares",
    curriculumReferenceKm: "ជីវវិទ្យា ថ្នាក់ទី១២ — ជំពូកទី ១៖ ក្រឹត្យក្រមម៉ង់ដែល (មេរៀនទី ១៖ ការបង្កាត់ពូជមួយគូគុណសម្បត្តិ)",
    curriculumReferenceEn: "Biology Grade 12 — Chapter 1: Mendel's Laws (Lesson 1: Monohybrid Cross)",
    overviewKm:
      "ពិសោធន៍បង្កាត់ពូជសណ្តែករបស់ហ្គ្រេហ្គ័រ ម៉ង់ដែល។ សង្កេតការបំបែកអាឡែលក្នុងមេយ៉ូស ការគណនាប្រូបាប៊ីលីតេសេណូទីប/ភេណូទីប និងធ្វើតេស្តគំរូចៃដន្យ (Monte Carlo) ដើម្បីយល់ពីភាពខុសគ្នារវាងទ្រឹស្តី និងការអង្កេតជាក់ស្តែង។",
    overviewEn:
      "Simulate Gregor Mendel's monohybrid pea plant crosses. Model allele segregation, compute theoretical Punnett probabilities, and test empirical random samples to understand statistical variance.",
    learningObjectivesKm: [
      "ពន្យល់ពីក្រឹត្យក្រមបំណែងចែកនៃអាឡែល (Law of Segregation) ក្នុងពេលកកើតហ្គាម៉ែត",
      "កសាង និងបកស្រាយតារាងពុណ្ណែត ២x២ សម្រាប់ការបង្កាត់ពូជមួយគូគុណសម្បត្តិ",
      "គណនាសមាមាត្រសេណូទីប (1:2:1) និងសមាមាត្រភេណូទីប (3:1) ក្នុងជំនាន់ F2",
      "ប្រៀបធៀបប្រូបាប៊ីលីតេទ្រឹស្តី ទៅនឹងទិន្នន័យជាក់ស្តែងនៃគំរូតូច និងគំរូធំ (Law of Large Numbers)",
    ],
    learningObjectivesEn: [
      "Explain Mendel's Law of Segregation during gametogenesis.",
      "Construct and interpret 2x2 Punnett square matrices for monohybrid crosses.",
      "Calculate 1:2:1 genotypic and 3:1 phenotypic ratios in the F2 generation.",
      "Compare theoretical mathematical probabilities with empirical random sample frequencies.",
    ],
    prerequisites: [
      {
        titleKm: "សេណូទីប និងភេណូទីប",
        titleEn: "Genotype vs. Phenotype",
        conceptKm: "សេណូទីប៖ ហ្សែនក្នុងកោសិកា (AA, Aa, aa) | ភេណូទីប៖ លក្ខណៈរូបរាងក្រៅ (ផ្កាស្វាយ, ផ្កាស)។",
        conceptEn: "Genotype: genetic makeup (AA, Aa, aa) | Phenotype: observable physical trait (Purple, White).",
      },
      {
        titleKm: "ភាពត្រួត និងភាពលុប",
        titleEn: "Dominance and Recessiveness",
        conceptKm: "អាឡែលត្រួត (A) បង្ហាញលក្ខណៈទោះជាមានតែមួយ (Aa)។ អាឡែលលុប (a) បង្ហាញលក្ខណៈតែពេលជា (aa) ប៉ុណ្ណោះ។",
        conceptEn: "Dominant allele masks recessive allele in heterozygote (Aa). Recessive expressed only in homozygote (aa).",
      },
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        titleKm: "ជំហានទី ១៖ បង្កាត់ពូជសុទ្ធ (P: AA x aa)",
        titleEn: "Step 1: Purebred Parental Cross (P: AA x aa)",
        instructionKm: "ជ្រើសរើសមេបាទី១ ជាពូជសុទ្ធស្វាយ (AA) និងមេបាទី២ ជាពូជសុទ្ធស (aa)។",
        instructionEn: "Select Parent 1 as Homozygous Dominant (AA) and Parent 2 as Homozygous Recessive (aa).",
        predictionQuestionKm: "តើកូនជំនាន់ F1 ទាំងអស់នឹងមានភេណូទីបបែបណា?",
        predictionQuestionEn: "What phenotype will all F1 offspring exhibit?",
        predictionOptionsKm: [
          "១០០% ផ្កាស្វាយ (ឯកសណ្ឋានភាព F1)",
          "៥០% ស្វាយ, ៥០% ស",
          "១០០% ផ្កាស",
        ],
        predictionOptionsEn: [
          "100% Purple (F1 Uniformity)",
          "50% Purple, 50% White",
          "100% White",
        ],
        expectedConditionKm: "F1: 100% Aa (សេណូទីបកាត់) => 100% ផ្កាស្វាយ",
        expectedConditionEn: "F1: 100% Aa (heterozygous) => 100% Purple",
        explanationKm: "នេះជាក្រឹត្យក្រមទី ១ របស់ម៉ង់ដែល (ឯកសណ្ឋានភាពជំនាន់ទី ១)។ កូនកាត់ F1 ទាំងអស់ទទួលបានអាឡែល A ពីមេបាទី១ និង a ពីមេបាទី២ ធ្វើឱ្យសេណូទីបគឺ 100% Aa (បង្ហាញភេណូទីបស្វាយទាំងអស់)។",
        explanationEn: "Mendel's First Law (Uniformity of F1): All F1 progeny inherit allele A from one parent and a from the other, resulting in 100% Aa heterozygous purple flowers.",
      },
      {
        stepNumber: 2,
        titleKm: "ជំហានទី ២៖ បង្កាត់ជំនាន់ F1 ជាមួយគ្នា (F1 x F1: Aa x Aa)",
        titleEn: "Step 2: F1 Self-Cross (F1 x F1: Aa x Aa)",
        instructionKm: "ជ្រើសរើសមេបាទាំងពីរជាសេណូទីបកាត់ (Aa x Aa) ដើម្បីបង្កើតជំនាន់ F2។",
        instructionEn: "Select both parents as Heterozygous (Aa x Aa) to produce the F2 generation.",
        predictionQuestionKm: "តើសមាមាត្រភេណូទីបទ្រឹស្តីក្នុងជំនាន់ F2 ស្មើនឹងប៉ុន្មាន?",
        predictionQuestionEn: "What is the theoretical F2 phenotypic ratio?",
        predictionOptionsKm: [
          "៣ ស្វាយ ៖ ១ ស (3:1)",
          "១ ស្វាយ ៖ ១ ស (1:1)",
          "១ ស្វាយ ៖ ២ កាត់ ៖ ១ ស",
        ],
        predictionOptionsEn: [
          "3 Purple : 1 White (3:1)",
          "1 Purple : 1 White (1:1)",
          "1:2:1 Genotypic Ratio",
        ],
        expectedConditionKm: "F2: 1 AA : 2 Aa : 1 aa => 3 ស្វាយ (75%) : 1 ស (25%)",
        expectedConditionEn: "F2: 1 AA : 2 Aa : 1 aa => 3 Purple (75%) : 1 White (25%)",
        explanationKm: "តាមក្រឹត្យក្រមបំណែងចែក អាឡែល A និង a បំបែកចេញពីគ្នាដោយស្មើភាព (50% : 50%) ក្នុងហ្គាម៉ែត។ ការជួបគ្នាចៃដន្យបង្កើតបានសេណូទីប 1 AA : 2 Aa : 1 aa និងភេណូទីប 3 ស្វាយ ៖ 1 ស។",
        explanationEn: "Alleles segregate equally during gametogenesis (50% A, 50% a). Random union yields 1 AA : 2 Aa : 1 aa genotypic ratio and 3:1 phenotypic ratio.",
      },
      {
        stepNumber: 3,
        titleKm: "ជំហានទី ៣៖ ការធ្វើតេស្តក្រូស (Test Cross: Aa x aa)",
        titleEn: "Step 3: Test Cross (Aa x aa)",
        instructionKm: "ជ្រើសរើសមេបាទី១ ជា (Aa) និងមេបាទី២ ជាពូជលុប (aa)។",
        instructionEn: "Select Parent 1 as Heterozygous (Aa) and Parent 2 as Homozygous Recessive (aa).",
        predictionQuestionKm: "តើសមាមាត្រកូនដែលទទួលបាននឹងមានលក្ខណៈដូចម្តេច?",
        predictionQuestionEn: "What ratio will result from this test cross?",
        predictionOptionsKm: [
          "១ ស្វាយ ៖ ១ ស (50% : 50%)",
          "៣ ស្វាយ ៖ ១ ស",
          "១០០% ស្វាយ",
        ],
        predictionOptionsEn: [
          "1 Purple : 1 White (50% : 50%)",
          "3 Purple : 1 White",
          "100% Purple",
        ],
        expectedConditionKm: "Test-cross: 50% Aa (ស្វាយ) : 50% aa (ស)",
        expectedConditionEn: "Test-cross: 50% Aa (Purple) : 50% aa (White)",
        explanationKm: "តេស្តក្រូស គឺជាការបង្កាត់រវាងបុគ្គលដែលមានភេណូទីបត្រួតជាមួយបុគ្គលពូជសុទ្ធលុប (aa)។ បើកូនចេញមកមាន ៥០% ស បញ្ជាក់ថាមេបាជាពូជកាត់ Aa ពិតប្រាកដ។",
        explanationEn: "A test cross pairs an individual of dominant phenotype with a homozygous recessive (aa). A 1:1 outcome confirms the parent was heterozygous Aa.",
      },
    ],
    analysisQuestions: [
      {
        id: "q-bio-1",
        questionKm: "ហេតុអ្វីបានជានៅពេលយើងរើសគំរូតូច (N = 10 គ្រាប់) សមាមាត្រជាក់ស្តែងអាចជា 7 ស្វាយ : 3 ស ឬ 8 : 2 ខុសពី 75% : 25%?",
        questionEn: "Why does an empirical sample of 10 seeds deviate from the theoretical 75%:25% (e.g. 7:3 or 8:2)?",
        hintKm: "គិតអំពីកត្តាចៃដន្យនៃការបោះកាក់ ឬការបង្កកំណើតនៃមេជីវិត។",
        hintEn: "Consider the statistical nature of independent random fertilization events, similar to coin tosses.",
        sampleAnswerKm: "ដោយសារប្រូបាប៊ីលីតេគឺជាតម្លៃមធ្យមនៃព្រឹត្តិការណ៍ចៃដន្យ។ ចំពោះគំរូតូច គម្លាតចៃដន្យ (Sampling variance) តែងតែកើតមាន។ នៅពេលចំនួនគំរូកើនឡើងដល់ N = 500 (តាមច្បាប់ចំនួនធំ) សមាមាត្រជាក់ស្តែងនឹងខិតទៅរក 75% : 25% យ៉ាងជិតស្និទ្ធ។",
        sampleAnswerEn: "Because theoretical ratios represent probabilistic expectations, not deterministic outcomes. In small samples, statistical variance is pronounced. As sample size grows to N=500 (Law of Large Numbers), empirical frequencies converge to the expected 75%:25%.",
      },
    ],
  },

  // ============================================================================
  // 4. GRADE 7 PHYSICS: DENSITY & WATER DISPLACEMENT
  // ============================================================================
  "lab-density-displacement": {
    id: "lab-density-displacement",
    slug: "density-displacement",
    discipline: "physics",
    grade: 7,
    titleKm: "ដង់ស៊ីតេ និងការញែកមាឌទឹក (D = m / V)",
    titleEn: "Density & Water Displacement (D = m / V)",
    curriculumReferenceKm: "រូបវិទ្យា ថ្នាក់ទី៧ — ម៉ាស មាឌ និងដង់ស៊ីតេ",
    curriculumReferenceEn: "Physics Grade 7 — Mass, Volume & Density (les-g7-phys-03)",
    overviewKm: "វាស់ម៉ាសលើជញ្ជីង និងមាឌដោយវិធីញែកទឹក ដើម្បីគណនាដង់ស៊ីតេ និងព្យាករណ៍ការអណ្តែត ឬលិចក្នុងទឹក។",
    overviewEn: "Measure mass and displaced water volume to calculate density D = m/V and determine why materials sink or float.",
    learningObjectivesKm: [
      "គណនាដង់ស៊ីតេតាមរូបមន្ត D = m / V ជា g/cm³ និង kg/m³",
      "ប្រើស៊ីឡាំងក្រិតវាស់មាឌវត្ថុតាមវិធីញែកទឹក V = V₂ - V₁",
      "ពន្យល់លក្ខខណ្ឌអណ្តែត (D < 1 g/cm³) និងលិច (D > 1 g/cm³)"
    ],
    learningObjectivesEn: [
      "Calculate density D = m / V in g/cm³ and kg/m³.",
      "Determine irregular volume via water displacement V = V₂ - V₁.",
      "Predict floating (D < 1.0 g/cm³) vs. sinking (D > 1.0 g/cm³) in water."
    ],
    prerequisites: [
      {
        titleKm: "រូបមន្តដង់ស៊ីតេ",
        titleEn: "Density Formula",
        conceptKm: "D = m / V ដែល m គិតជាក្រាម (g) និង V គិតជា cm³ ឬ mL។",
        conceptEn: "D = m / V where mass m is in grams (g) and volume V is in cm³ (1 mL = 1 cm³)."
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        titleKm: "សង្កេតដុំឈើក្នុងទឹក",
        titleEn: "Test Oak Wood (D = 0.70 g/cm³)",
        instructionKm: "ជ្រើសរើស Oak Wood (ឈើ) ដែលមាន m = 70 g និង V = 100 cm³ រួចសង្កេតកម្ពស់ទឹកកើនឡើង។",
        instructionEn: "Select Oak Wood (m = 70 g, V = 100 cm³) and observe how much water it displaces.",
        predictionQuestionKm: "តើដុំឈើនឹងអណ្តែត ឬលិច?",
        predictionQuestionEn: "Will the oak wood block sink or float?",
        predictionOptionsKm: ["អណ្តែត (លិច 70%)", "លិចដល់បាត"],
        predictionOptionsEn: ["Floats (70% submerged)", "Sinks to bottom"],
        expectedConditionKm: "D = 0.70 g/cm³ < 1.00 g/cm³ → អណ្តែត",
        expectedConditionEn: "D = 0.70 g/cm³ < 1.00 g/cm³ → Floats",
        explanationKm: "ដោយសារ D = 0.70 < 1.00 g/cm³ ដុំឈើអណ្តែតដោយលិច 70% និងញែកទឹក 70 mL។",
        explanationEn: "Because D = 0.70 < 1.00 g/cm³, oak wood floats with 70% submerged, displacing 70 mL of water."
      },
      {
        stepNumber: 2,
        titleKm: "វាស់ដង់ស៊ីតេអាលុយមីញ៉ូម",
        titleEn: "Measure Aluminum (D = 2.70 g/cm³)",
        instructionKm: "ជ្រើសរើស Aluminum (m = 135 g, V = 50 cm³) ដើម្បីផ្ទៀងផ្ទាត់ការលិច។",
        instructionEn: "Select Aluminum (m = 135 g, V = 50 cm³) to observe full displacement.",
        predictionQuestionKm: "តើកម្ពស់ទឹកថ្មី V₂ ឡើងដល់ប៉ុន្មាន បើ V₁ = 100 mL?",
        predictionQuestionEn: "What is the final water level V₂ if V₁ = 100 mL?",
        predictionOptionsKm: ["150 mL", "235 mL"],
        predictionOptionsEn: ["150 mL", "235 mL"],
        expectedConditionKm: "V₂ = 100 + 50 = 150 mL",
        expectedConditionEn: "V₂ = 100 + 50 = 150 mL",
        explanationKm: "អង្គធាតុលិចទាំងស្រុងញែកមាឌទឹកស្មើនឹងមាឌខ្លួនវា (50 cm³ = 50 mL)។",
        explanationEn: "A completely submerged sinking object displaces water equal to its full volume (50 cm³ = 50 mL)."
      }
    ],
    analysisQuestions: [
      {
        id: "q-dens-1",
        questionKm: "ហេតុអ្វីបានជាទឹកកក (D = 0.92 g/cm³) អណ្តែតលើទឹក?",
        questionEn: "Why does ice (D = 0.92 g/cm³) float on liquid water?",
        hintKm: "ប្រៀបធៀប D របស់ទឹកកក ជាមួយ D របស់ទឹក (1.00 g/cm³)។",
        hintEn: "Compare the density of ice to liquid water (1.00 g/cm³).",
        sampleAnswerKm: "ដោយសារទឹកកកមានដង់ស៊ីតេ 0.92 g/cm³ តូចជាងដង់ស៊ីតេទឹក 1.00 g/cm³ ទើបវាអណ្តែតដោយលិច 92%។",
        sampleAnswerEn: "Ice has a lower density (0.92 g/cm³) than liquid water (1.00 g/cm³), so it floats with 92% submerged."
      }
    ]
  },

  // ============================================================================
  // 5. GRADE 8 PHYSICS: ARCHIMEDES' BUOYANCY
  // ============================================================================
  "lab-archimedes-buoyancy": {
    id: "lab-archimedes-buoyancy",
    slug: "archimedes-buoyancy",
    discipline: "physics",
    grade: 8,
    titleKm: "កម្លាំងរុញអាកស៊ីម៉ែត (F_A = ρ · V · g)",
    titleEn: "Archimedes' Buoyancy Principle",
    curriculumReferenceKm: "រូបវិទ្យា ថ្នាក់ទី៨ — កម្លាំងរុញអាកស៊ីម៉ែត និងលក្ខខណ្ឌអណ្តែត",
    curriculumReferenceEn: "Physics Grade 8 — Archimedes' Buoyancy (les-g8-phys-02)",
    overviewKm: "សង្កេតតម្លៃឌីណាម៉ូម៉ែត្រថយចុះពេលពន្លិចវត្ថុក្នុងទឹក និងផ្ទៀងផ្ទាត់ F_A = ទម្ងន់ទឹកដែលញែកចេញ។",
    overviewEn: "Lower a hanging block into different fluids and verify that buoyant force equals the weight of displaced fluid.",
    learningObjectivesKm: [
      "វាស់ទម្ងន់ពិត P និងទម្ងន់ទំនង T = P - F_A លើឌីណាម៉ូម៉ែត្រ",
      "ផ្ទៀងផ្ទាត់កម្លាំងរុញអាកស៊ីម៉ែត F_A = ρ · V_sub · g",
      "ប្រៀបធៀបកម្លាំងរុញក្នុងទឹកសាប ទឹកប្រៃ និងប្រេង"
    ],
    learningObjectivesEn: [
      "Measure true weight P and apparent weight T = P - F_A on a dynamometer.",
      "Verify F_A = ρ · V_sub · g across submerged depth.",
      "Compare buoyancy in fresh water, saltwater, and oil."
    ],
    prerequisites: [
      {
        titleKm: "ទម្ងន់ និងដង់ស៊ីតេសន្ទនីយ៍",
        titleEn: "Weight & Fluid Density",
        conceptKm: "P = m · g (g ≈ 9.81 m/s²) និង ρ_water = 1000 kg/m³។",
        conceptEn: "Weight P = m · g (g ≈ 9.81 m/s²); water density ρ = 1000 kg/m³."
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        titleKm: "វាស់ទម្ងន់ក្នុងខ្យល់ (0% Submerged)",
        titleEn: "Measure Weight in Air (0% Submerged)",
        instructionKm: "កំណត់ជម្រៅលិច = 0% សម្រាប់ដុំ m = 2.0 kg, V = 1.0 L ដើម្បីអាន P។",
        instructionEn: "Set submersion to 0% for m = 2.0 kg, V = 1.0 L to record true weight P.",
        predictionQuestionKm: "តើ P ស្មើប៉ុន្មានញូតុន?",
        predictionQuestionEn: "What is true weight P in Newtons?",
        predictionOptionsKm: ["19.62 N", "2.00 N"],
        predictionOptionsEn: ["19.62 N", "2.00 N"],
        expectedConditionKm: "P = 2.0 × 9.81 = 19.62 N",
        expectedConditionEn: "P = 2.0 × 9.81 = 19.62 N",
        explanationKm: "ក្នុងខ្យល់ មិនទាន់មានកម្លាំងរុញអាកស៊ីម៉ែតពីសន្ទនីយ៍ទេ ដូច្នេះ T = P = 19.62 N។",
        explanationEn: "In air, fluid buoyancy is negligible, so the dynamometer reads P = 19.62 N."
      },
      {
        stepNumber: 2,
        titleKm: "ពន្លិច 100% ក្នុងទឹកសាប",
        titleEn: "Submerge 100% in Fresh Water",
        instructionKm: "រំកិលជម្រៅលិចដល់ 100% ក្នុងទឹកសាប រួចអាន F_A និង T។",
        instructionEn: "Lower the block to 100% submersion in fresh water and read F_A and T.",
        predictionQuestionKm: "តើ F_A សម្រាប់ V = 1.0 L ស្មើប៉ុន្មាន?",
        predictionQuestionEn: "What is F_A for 1.0 L of displaced water?",
        predictionOptionsKm: ["9.81 N", "19.62 N"],
        predictionOptionsEn: ["9.81 N", "19.62 N"],
        expectedConditionKm: "F_A = 1000 × 0.001 × 9.81 = 9.81 N",
        expectedConditionEn: "F_A = 1000 × 0.001 × 9.81 = 9.81 N",
        explanationKm: "ទឹក 1.0 L មានម៉ាស 1.0 kg និងទម្ងន់ 9.81 N ដូច្នេះទម្ងន់ទំនង T = 19.62 - 9.81 = 9.81 N។",
        explanationEn: "1.0 L of water weighs 9.81 N, reducing the dynamometer reading to T = 9.81 N."
      }
    ],
    analysisQuestions: [
      {
        id: "q-arch-1",
        questionKm: "ហេតុអ្វីបានជាការហែលក្នុងទឹកប្រៃងាយស្រួលអណ្តែតជាងទឹកសាប?",
        questionEn: "Why is it easier to float in saltwater than in fresh water?",
        hintKm: "ពិនិត្យតម្លៃ ρ_saltwater = 1030 kg/m³ ធៀបនឹង ρ_water = 1000 kg/m³។",
        hintEn: "Compare ρ_saltwater (1030 kg/m³) with ρ_water (1000 kg/m³).",
        sampleAnswerKm: "ទឹកប្រៃមានដង់ស៊ីតេធំជាងទឹកសាប (1030 > 1000 kg/m³) ដូច្នេះកម្លាំងរុញ F_A = ρVg កើនឡើងធំជាង។",
        sampleAnswerEn: "Saltwater has higher density (1030 vs. 1000 kg/m³), producing a greater upward buoyant force F_A = ρVg."
      }
    ]
  },

  // ============================================================================
  // 6. GRADE 9 PHYSICS: OHM'S LAW & DC CIRCUITS
  // ============================================================================
  "lab-ohms-law-circuit": {
    id: "lab-ohms-law-circuit",
    slug: "ohms-law-circuit",
    discipline: "physics",
    grade: 9,
    titleKm: "ច្បាប់អូម និងសៀគ្វីតស៊េរី-ខ្នែង (U = R · I)",
    titleEn: "Ohm's Law & DC Resistor Networks",
    curriculumReferenceKm: "រូបវិទ្យា ថ្នាក់ទី៩ (ត្រៀមឌីប្លូម) — ច្បាប់អូម និងសៀគ្វី",
    curriculumReferenceEn: "Physics Grade 9 (Brevet) — Ohm's Law & Circuits (les-g9-phys-01)",
    overviewKm: "ផ្លាស់ប្តូរតង់ស្យុង U និងរេស៊ីស្តង់ R₁, R₂ ក្នុងសៀគ្វីទោល ស៊េរី និងខ្នែង ដើម្បីវាស់ចរន្ត I និងអានុភាព P។",
    overviewEn: "Vary voltage U and resistors R₁, R₂ across single, series, and parallel topologies to verify U = R·I.",
    learningObjectivesKm: [
      "ផ្ទៀងផ្ទាត់ទំនាក់ទំនងសមាមាត្ររវាង U និង I (U = R · I)",
      "គណនារេស៊ីស្តង់សមមូលស៊េរី R_eq = R₁ + R₂ និងខ្នែង 1/R_eq = 1/R₁ + 1/R₂",
      "គណនាអានុភាពអគ្គិសនី P = U · I"
    ],
    learningObjectivesEn: [
      "Verify linear proportionality I = U / R across the U–I curve.",
      "Compare equivalent resistance in series (R₁ + R₂) vs. parallel.",
      "Compute electrical power dissipation P = U · I."
    ],
    prerequisites: [
      {
        titleKm: "ខ្នាតអគ្គិសនីស្តង់ដារ",
        titleEn: "Electrical Units",
        conceptKm: "តង់ស្យុង U (Volt, V), ចរន្ត I (Ampere, A), រេស៊ីស្តង់ R (Ohm, Ω)។",
        conceptEn: "Voltage U in Volts (V), Current I in Amperes (A), Resistance R in Ohms (Ω)."
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        titleKm: "ផ្ទៀងផ្ទាត់ច្បាប់អូមក្នុងសៀគ្វីទោល",
        titleEn: "Verify Ohm's Law (Single Resistor)",
        instructionKm: "ជ្រើស Single (R₁ = 24 Ω) និង U = 12 V ដើម្បីអានតម្លៃអំពែម៉ែត្រ I។",
        instructionEn: "Select Single topology (R₁ = 24 Ω) and set U = 12 V to read current I.",
        predictionQuestionKm: "តើចរន្ត I ស្មើប៉ុន្មានអំពែ?",
        predictionQuestionEn: "What is the current I?",
        predictionOptionsKm: ["0.50 A", "2.00 A"],
        predictionOptionsEn: ["0.50 A", "2.00 A"],
        expectedConditionKm: "I = 12 / 24 = 0.500 A",
        expectedConditionEn: "I = 12 / 24 = 0.500 A",
        explanationKm: "តាមច្បាប់អូម I = U / R = 12 V / 24 Ω = 0.500 A (500 mA)។",
        explanationEn: "By Ohm's Law, I = U / R = 12 V / 24 Ω = 0.500 A."
      },
      {
        stepNumber: 2,
        titleKm: "ប្រៀបធៀបសៀគ្វីស៊េរី និងខ្នែង",
        titleEn: "Compare Series vs. Parallel",
        instructionKm: "ប្តូរពី Series ទៅ Parallel ដោយ R₁ = 20 Ω, R₂ = 20 Ω, U = 12 V។",
        instructionEn: "Switch from Series to Parallel with R₁ = 20 Ω, R₂ = 20 Ω, U = 12 V.",
        predictionQuestionKm: "តើ R_eq ក្នុងសៀគ្វីខ្នែងកើនឡើង ឬថយចុះ?",
        predictionQuestionEn: "Does R_eq increase or decrease in parallel?",
        predictionOptionsKm: ["ថយចុះ (10 Ω)", "កើនឡើង (40 Ω)"],
        predictionOptionsEn: ["Decreases (10 Ω)", "Increases (40 Ω)"],
        expectedConditionKm: "Parallel R_eq = 10 Ω → I = 1.20 A",
        expectedConditionEn: "Parallel R_eq = 10 Ω → I = 1.20 A",
        explanationKm: "ការតខ្នែងផ្តល់ផ្លូវចរន្តពីរ ធ្វើឱ្យ R_eq = 10 Ω ថយចុះ និងចរន្តសរុបកើនដល់ 1.20 A។",
        explanationEn: "Parallel branches provide two paths, halving R_eq to 10 Ω and increasing total current to 1.20 A."
      }
    ],
    analysisQuestions: [
      {
        id: "q-ohm-1",
        questionKm: "ហេតុអ្វីបានជាឧបករណ៍អគ្គិសនីក្នុងផ្ទះត្រូវបានតជាខ្នែង មិនតជាស៊េរី?",
        questionEn: "Why are household appliances wired in parallel instead of series?",
        hintKm: "ពិនិត្យតង់ស្យុងលើ R₁ និង R₂ ក្នុងសៀគ្វីខ្នែង។",
        hintEn: "Compare the voltage across each branch in a parallel circuit.",
        sampleAnswerKm: "ព្រោះក្នុងសៀគ្វីខ្នែង ឧបករណ៍នីមួយៗទទួលតង់ស្យុងពេញ 220 V ស្មើគ្នា ហើយបើមួយខូច ឧបករណ៍ផ្សេងទៀតនៅដំណើរការធម្មតា។",
        sampleAnswerEn: "In parallel, every appliance receives the full source voltage independently, and turning one off does not cut power to others."
      }
    ]
  },

  // ============================================================================
  // 7. GRADE 10 PHYSICS: KINEMATICS & FREE FALL
  // ============================================================================
  "lab-kinematics-motion": {
    id: "lab-kinematics-motion",
    slug: "kinematics-motion",
    discipline: "physics",
    grade: 10,
    titleKm: "ស៊ីនេម៉ាទិច ៖ ចលនាត្រង់ប្រែប្រួលស្មើ និងការធ្លាក់សេរី",
    titleEn: "Kinematics: Accelerated Motion & Free Fall",
    curriculumReferenceKm: "រូបវិទ្យា ថ្នាក់ទី១០ — ស៊ីនេម៉ាទិច (les-g10-phys-01 & 06)",
    curriculumReferenceEn: "Physics Grade 10 — Kinematics & Free Fall (les-g10-phys-01)",
    overviewKm: "សង្កេតចលនារទេះតាមរយៈ v₀ និងសំទុះ a (ឬការធ្លាក់សេរី g = 9.81 m/s²) ជាមួយក្រាប x(t) និង v(t)។",
    overviewEn: "Control initial velocity v₀ and acceleration a (or free fall g = 9.81 m/s²) while observing x(t) and v(t) graphs.",
    learningObjectivesKm: [
      "អនុវត្តសមីការល្បឿន v = v₀ + at និងសមីការទីតាំង x = v₀t + ½at²",
      "បែងចែកក្រាបប៉ារ៉ាបូល x(t) និងក្រាបបន្ទាត់ត្រង់ v(t)",
      "វិភាគការធ្លាក់សេរីក្រោមសំទុះទំនាញដី g = 9.81 m/s²"
    ],
    learningObjectivesEn: [
      "Apply v = v₀ + at and x = v₀t + ½at².",
      "Interpret parabolic x(t) curves and linear v(t) slopes.",
      "Analyze vertical free fall with a = g = 9.81 m/s²."
    ],
    prerequisites: [
      {
        titleKm: "ខ្នាតល្បឿន និងសំទុះ",
        titleEn: "Velocity & Acceleration Units",
        conceptKm: "v គិតជា m/s, សំទុះ a គិតជា m/s², រយៈពេល t គិតជា s។",
        conceptEn: "Velocity v in m/s, acceleration a in m/s², time t in seconds."
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        titleKm: "ចលនាត្រង់ស្ទុះស្មើពីស្ងៀម (v₀ = 0)",
        titleEn: "Uniformly Accelerated from Rest",
        instructionKm: "កំណត់ v₀ = 0 m/s, a = 2.0 m/s² រួចចុច Play រហូតដល់ t = 4.0 s។",
        instructionEn: "Set v₀ = 0 m/s, a = 2.0 m/s² and advance to t = 4.0 s.",
        predictionQuestionKm: "នៅ t = 4.0 s តើទីតាំង x និងល្បឿន v ស្មើប៉ុន្មាន?",
        predictionQuestionEn: "At t = 4.0 s, what are position x and velocity v?",
        predictionOptionsKm: ["x = 16 m, v = 8 m/s", "x = 8 m, v = 4 m/s"],
        predictionOptionsEn: ["x = 16 m, v = 8 m/s", "x = 8 m, v = 4 m/s"],
        expectedConditionKm: "x = ½(2)(4²) = 16 m, v = 8 m/s",
        expectedConditionEn: "x = ½(2)(4²) = 16 m, v = 8 m/s",
        explanationKm: "ចម្ងាយចរកើនឡើងតាមការ៉េនៃពេលវេលា (t²) ដូច្នេះក្រាប x(t) មានរាងជាប៉ារ៉ាបូល។",
        explanationEn: "Position grows with t², forming a parabolic curve, while velocity grows linearly."
      }
    ],
    analysisQuestions: [
      {
        id: "q-kin-1",
        questionKm: "តើជម្រាល (Slope) នៃក្រាប v(t) តំណាងឱ្យបរិមាណអ្វី?",
        questionEn: "What physical quantity does the slope of the v(t) graph represent?",
        hintKm: "ពិនិត្យរូបមន្ត a = Δv / Δt។",
        hintEn: "Recall a = Δv / Δt.",
        sampleAnswerKm: "ជម្រាលនៃក្រាប v(t) តំណាងឱ្យសំទុះ a (m/s²) ហើយផ្ទៃក្រោមក្រាប v(t) តំណាងឱ្យចម្ងាយចរ Δx។",
        sampleAnswerEn: "The slope of v(t) is acceleration a (m/s²), and the area under v(t) is displacement Δx."
      }
    ]
  },

  // ============================================================================
  // 8. GRADE 11 CHEMISTRY/PHYSICS: IDEAL GAS LAW (PV = nRT)
  // ============================================================================
  "lab-ideal-gas-pv": {
    id: "lab-ideal-gas-pv",
    slug: "ideal-gas-pv",
    discipline: "chemistry",
    grade: 11,
    titleKm: "ច្បាប់ប៊យ-ម៉ារីយ៉ូត និងសមីការឧស្ម័នបរិសុទ្ធ (PV = nRT)",
    titleEn: "Boyle-Mariotte & Ideal Gas Law (PV = nRT)",
    curriculumReferenceKm: "គីមីវិទ្យា ថ្នាក់ទី១១ — ច្បាប់ឧស្ម័នបរិសុទ្ធ (les-g11-chem-06)",
    curriculumReferenceEn: "Chemistry Grade 11 — Ideal Gas Law (les-g11-chem-06)",
    overviewKm: "បង្ហាប់ពីស្តុងឧស្ម័ន និងផ្លាស់ប្តូរសីតុណ្ហភាព ដើម្បីផ្ទៀងផ្ទាត់សម្ពាធ P តាមសមីការ PV = nRT។",
    overviewEn: "Compress a movable gas piston and vary temperature T to inspect particle motion and the P–V isotherm curve.",
    learningObjectivesKm: [
      "ផ្ទៀងផ្ទាត់ច្បាប់ប៊យ-ម៉ារីយ៉ូត P₁V₁ = P₂V₂ នៅសីតុណ្ហភាពថេរ",
      "គណនាសម្ពាធ P តាមសមីការ PV = nRT (R = 0.08206 L·atm/mol·K)",
      "យល់ដឹងពីទំនាក់ទំនងរវាងសីតុណ្ហភាព T និងល្បឿនម៉ូលេគុលឧស្ម័ន"
    ],
    learningObjectivesEn: [
      "Verify Boyle-Mariotte's inverse relationship P₁V₁ = P₂V₂ at constant T.",
      "Compute pressure P using PV = nRT.",
      "Observe how higher temperature T increases molecular speed and pressure."
    ],
    prerequisites: [
      {
        titleKm: "ខ្នាត Kelvin និងបរិមាណម៉ូល",
        titleEn: "Kelvin Scale & Moles",
        conceptKm: "T(K) = T(°C) + 273.15; 1 atm = 101.325 kPa។",
        conceptEn: "T(K) = T(°C) + 273.15; 1 atm = 101.325 kPa."
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        titleKm: "ផ្ទៀងផ្ទាត់ច្បាប់ប៊យ-ម៉ារីយ៉ូត (បន្ថយមាឌពាក់កណ្តាល)",
        titleEn: "Boyle-Mariotte: Halving Volume",
        instructionKm: "កំណត់ n = 1.0 mol, T = 300 K ហើយបន្ថយមាឌ V ពី 10.0 L មក 5.0 L។",
        instructionEn: "Keep n = 1.0 mol, T = 300 K, and compress V from 10.0 L to 5.0 L.",
        predictionQuestionKm: "តើសម្ពាធ P នឹងប្រែប្រួលដូចម្តេច?",
        predictionQuestionEn: "What happens to pressure P when V is halved?",
        predictionOptionsKm: ["កើនឡើង ២ ដង (2.46 → 4.92 atm)", "ថយចុះពាក់កណ្តាល"],
        predictionOptionsEn: ["Doubles (2.46 → 4.92 atm)", "Halves"],
        expectedConditionKm: "P₁V₁ = P₂V₂ = 24.62 L·atm",
        expectedConditionEn: "P₁V₁ = P₂V₂ = 24.62 L·atm",
        explanationKm: "នៅពេលមាឌថយពាក់កណ្តាល ម៉ូលេគុលទង្គិចជញ្ជាំងស៊ីឡាំងញឹកជាងមុន ២ ដង ធ្វើឱ្យសម្ពាធកើន ២ ដង។",
        explanationEn: "Halving the volume doubles collision frequency with the walls, doubling the pressure."
      }
    ],
    analysisQuestions: [
      {
        id: "q-gas-1",
        questionKm: "ហេតុអ្វីបានជាកង់ឡានងាយផ្ទុះនៅថ្ងៃក្តៅខ្លាំង បើសប់ខ្យល់ពេញពេក?",
        questionEn: "Why can over-inflated tires burst on a very hot day?",
        hintKm: "មាឌ V ថេរ ហើយ T កើនឡើង តាម PV = nRT។",
        hintEn: "With fixed volume V, examine what happens to P as T increases.",
        sampleAnswerKm: "ព្រោះមាឌកង់ឡានស្ទើរតែថេរ នៅពេលសីតុណ្ហភាព T កើនឡើង សម្ពាធខ្យល់ P ក្នុងកង់ក៏កើនឡើងសមាមាត្រដែរ (P ∝ T)។",
        sampleAnswerEn: "At roughly constant volume, rising temperature T increases kinetic energy and pressure P proportionally (P ∝ T)."
      }
    ]
  },

  // ============================================================================
  // 9. GRADE 12 PHYSICS: SIMPLE PENDULUM & SHM (BAC II)
  // ============================================================================
  "lab-pendulum-shm": {
    id: "lab-pendulum-shm",
    slug: "pendulum-shm",
    discipline: "physics",
    grade: 12,
    titleKm: "លំយោលសេរី ៖ ប៉ោលទោល (T = 2π√(L/g))",
    titleEn: "Simple Pendulum & SHM (Bac II)",
    curriculumReferenceKm: "រូបវិទ្យា ថ្នាក់ទី១២ — ជំពូកទី ៤៖ លំយោលសេរី (les-g12-phys-04)",
    curriculumReferenceEn: "Physics Grade 12 — Simple Pendulum & SHM (les-g12-phys-04)",
    overviewKm: "សង្កេតចលនាប៉ោលទោល និងរក្សាថាមពលមេកានិច ដើម្បីផ្ទៀងផ្ទាត់ថាខួប T អាស្រ័យលើ L និង g តែមិនអាស្រ័យលើម៉ាស m ទេ។",
    overviewEn: "Investigate simple pendulum oscillations, verify that period T = 2π√(L/g) is independent of mass m, and track Ek/Ep exchange.",
    learningObjectivesKm: [
      "ផ្ទៀងផ្ទាត់រូបមន្តខួបប៉ោលទោល T = 2π√(L/g)",
      "បង្ហាញថាខួប T មិនអាស្រ័យលើម៉ាស m របស់គ្រាប់ប៉ោលឡើយ",
      "សង្កេតការបម្លែងថាមពលប៉ូតង់ស្យែល Ep និងស៊ីនេទិច Ek"
    ],
    learningObjectivesEn: [
      "Verify the small-angle pendulum period T = 2π√(L/g).",
      "Demonstrate that period T does not depend on bob mass m.",
      "Observe continuous conservation of mechanical energy Em = Ek + Ep."
    ],
    prerequisites: [
      {
        titleKm: "ខួប និងប្រេកង់",
        titleEn: "Period & Frequency",
        conceptKm: "T = 1 / f គិតជាវិនាទី (s) និង ω = 2π / T (rad/s)។",
        conceptEn: "Period T = 1/f in seconds (s) and angular frequency ω = √(g/L)."
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        titleKm: "វាស់ខួបសម្រាប់ប្រវែង L = 1.0 m",
        titleEn: "Measure Period at L = 1.0 m",
        instructionKm: "កំណត់ L = 1.00 m, g = 9.81 m/s² (Earth) រួចសង្កេតខួប T។",
        instructionEn: "Set L = 1.00 m on Earth (g = 9.81 m/s²) and record the period T.",
        predictionQuestionKm: "តើខួប T ប្រហែលប៉ុន្មានវិនាទី?",
        predictionQuestionEn: "Approximately what is the period T?",
        predictionOptionsKm: ["≈ 2.01 s", "≈ 1.00 s"],
        predictionOptionsEn: ["≈ 2.01 s", "≈ 1.00 s"],
        expectedConditionKm: "T = 2π√(1.0 / 9.81) = 2.006 s",
        expectedConditionEn: "T = 2π√(1.0 / 9.81) = 2.006 s",
        explanationKm: "ប៉ោលទោលប្រវែង 1 m លើផែនដីមានខួបប្រហែល 2.01 វិនាទី (កន្លះខួប 1 វិនាទី)។",
        explanationEn: "A 1.0 m pendulum on Earth has a period of ~2.01 s (1 second per half-swing)."
      },
      {
        stepNumber: 2,
        titleKm: "សាកល្បងផ្លាស់ប្តូរម៉ាស m",
        titleEn: "Test Mass Independence",
        instructionKm: "ដំឡើងម៉ាស m ពី 0.2 kg ទៅ 2.0 kg ដោយរក្សា L = 1.00 m ដដែល។",
        instructionEn: "Increase bob mass m from 0.2 kg to 2.0 kg while keeping L = 1.00 m.",
        predictionQuestionKm: "តើខួប T ផ្លាស់ប្តូរដែរឬទេ?",
        predictionQuestionEn: "Does changing bob mass m change period T?",
        predictionOptionsKm: ["មិនផ្លាស់ប្តូរទេ (T នៅដដែល)", "យឺតជាងមុន"],
        predictionOptionsEn: ["No change (T stays 2.006 s)", "Swings slower"],
        expectedConditionKm: "T មិនអាស្រ័យលើម៉ាស m ទេ",
        expectedConditionEn: "T is independent of bob mass m",
        explanationKm: "ដោយសារ m កាត់គ្នាក្នុងសមីការថាមពល និងឌីណាមិច ខួប T មិនអាស្រ័យលើម៉ាសទេ។",
        explanationEn: "Mass cancels out in the equation of motion, so period T depends only on L and g."
      }
    ],
    analysisQuestions: [
      {
        id: "q-pend-1",
        questionKm: "បើយកនាឡិកាប៉ោលទោលទៅដាក់លើព្រះចន្ទ (g = 1.62 m/s²) តើវាដើរលឿន ឬយឺតជាងនៅផែនដី?",
        questionEn: "Would a pendulum clock run faster or slower on the Moon (g = 1.62 m/s²)?",
        hintKm: "ពិនិត្យទំនាក់ទំនង T ∝ 1/√g។",
        hintEn: "Check how T depends on g in T = 2π√(L/g).",
        sampleAnswerKm: "ដើរយឺតជាងមុន ព្រោះ g តូចជាង ៦ ដង ធ្វើឱ្យខួប T កើនឡើង √6 ≈ 2.46 ដង (T ≈ 4.94 s)។",
        sampleAnswerEn: "It runs slower because weaker gravity increases the period by √(9.81/1.62) ≈ 2.46×."
      }
    ]
  },
};

export interface LabNotebookTrial {
  id: string;
  labId: string;
  timestamp: string;
  parameters: Record<string, string | number>;
  measurements: Record<string, string | number>;
  prediction?: string;
  observation?: string;
  notes?: string;
}
