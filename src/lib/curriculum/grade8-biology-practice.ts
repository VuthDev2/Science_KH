// ==============================================================================
// ScienceKH — Grade 8 Biology Inline Concept Checks & Practice Exercises
// Distinct from 6-Stage Quiz Decks (All 20 Grade 8 Biology Blocks, MoEYS Aligned)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G8_BIOLOGY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1
  "les-g8-bio-06": chk(
    "chk-g8b-06",
    "វិធី IPM (Integrated Pest Management) មានគោលដៅសំខាន់អ្វី?",
    "What is the primary goal of Integrated Pest Management (IPM)?",
    [
      ["ផ្សំវិធីធម្មជាតិ ជីវសាស្ត្រ និងកាត់បន្ថយថ្នាំគីមីពុល", "Combine natural/biological controls while minimizing chemical sprays"],
      ["បាញ់ថ្នាំគីមីច្រើនបំផុតរាល់ថ្ងៃ", "Maximize daily chemical spraying"],
      ["សម្លាប់ឃ្មុំនិងកញ្ចែទាំងអស់", "Eliminate all pollinators"],
      ["ដាំដំណាំដដែលៗដោយមិនបង្វិល", "Never rotate crops"],
    ],
    "IPM ប្រើសត្រូវធម្មជាតិ បង្វិលដំណាំ និងប្រើថ្នាំគីមីតិចបំផុត។",
    "IPM integrates biological predators and crop rotation to cut pesticide reliance.",
  ),
  "les-g8-bio-07": chk(
    "chk-g8b-07",
    "ក្នុងច្រវាក់អាហារ សត្វកណ្តូបស៊ីស្លឹកស្រូវស្ថិតក្នុងក្រុមណា?",
    "In a rice food chain, what trophic role does a plant-eating grasshopper fill?",
    [
      ["អ្នកប្រើប្រាស់លំដាប់ទី ១ (Primary Consumer)", "Primary Consumer (Herbivore)"],
      ["អ្នកផលិត (Producer)", "Producer"],
      ["អ្នកបំបែក (Decomposer)", "Decomposer"],
      ["អ្នកប្រើប្រាស់លំដាប់ទី ៣", "Tertiary Consumer"],
    ],
    "សត្វស៊ីរុក្ខជាតិជាអ្នកប្រើប្រាស់លំដាប់ទី ១។",
    "Herbivores eating producers are primary consumers.",
  ),
  "les-g8-bio-08": chk(
    "chk-g8b-08",
    "ដាក់ដំឡូងមីឬការ៉ុតក្នុងទឹកសាបសុទ្ធ (អ៊ីប៉ូតូនិច) តើទឹកផ្លាស់ទីតាមអូស្មូសទៅណា?",
    "If fresh carrot slices sit in pure water (hypotonic), which way does water move by osmosis?",
    [
      ["ទឹកហូរចូលក្នុងកោសិកាការ៉ុត ធ្វើឱ្យរឹងប៉ោង (Turgid)", "Into the carrot cells, making them crisp/turgid"],
      ["ទឹកហូរចេញពីការ៉ុត", "Out of the carrot cells"],
      ["ទឹកមិនហូរទេ", "No net water flow"],
      ["កោសិកាការ៉ុតផ្ទុះបែក", "Carrot cells burst open"],
    ],
    "ទឹករាវខាងក្រៅហូរចូលក្នុងកោសិកា ហើយជញ្ជាំងសែលុយឡូសទប់ឱ្យប៉ោងតឹង។",
    "Water moves into the cells; rigid cell walls stop bursting and make slices crisp.",
  ),
  "les-g8-bio-u1-exam": chk(
    "chk-g8b-u1",
    "ស្មៅមាន 5,000 kJ ផ្តល់ឱ្យសត្វស៊ីស្មៅ ១ ជាន់។ តាមច្បាប់ 10% តើសត្វស៊ីស្មៅបានប៉ុន្មាន kJ?",
    "Grass contains 5,000 kJ. Under the 10% energy transfer rule, how much reaches the herbivore?",
    [
      ["500 kJ", "500 kJ"],
      ["50 kJ", "50 kJ"],
      ["4,500 kJ", "4,500 kJ"],
      ["5,000 kJ", "5,000 kJ"],
    ],
    "5,000 × 10% = 500 kJ។",
    "5,000 × 0.10 = 500 kJ.",
  ),

  // Unit 2
  "les-g8-bio-09": chk(
    "chk-g8b-09",
    "តើជីវជាតិណាមួយផ្តល់ថាមពល **9 kcal ក្នុង ១ ក្រាម** (ខ្ពស់ជាងម្សៅ 2.25 ដង)?",
    "Which nutrient supplies 9 kcal per gram (more than double carbs/protein)?",
    [
      ["លីពីត / ខ្លាញ់ (Lipids/Fats)", "Lipids / Fats"],
      ["កាបូអ៊ីដ្រាត", "Carbohydrates"],
      ["ប្រូតេអ៊ីន", "Proteins"],
      ["វីតាមីន", "Vitamins"],
    ],
    "ខ្លាញ់ផ្តល់ 9 kcal/g រីឯកាបូអ៊ីដ្រាត និងប្រូតេអ៊ីនផ្តល់ 4 kcal/g។",
    "Fats yield 9 kcal/g; carbs and proteins yield 4 kcal/g.",
  ),
  "les-g8-bio-10": chk(
    "chk-g8b-10",
    "ទូទឹកកករក្សាសីតុណ្ហភាពត្រឹម ~4°C ដើម្បីអ្វី?",
    "Why are refrigerators kept at ~4°C (below 5°C)?",
    [
      ["ពន្យឺតល្បឿនលូតលាស់ និងការបំបែកខ្លួននៃបាក់តេរីខូចអាហារ", "Slow down bacterial growth and multiplication"],
      ["សម្លាប់បាក់តេរីទាំងអស់ 100%", "Sterilize food 100%"],
      ["បង្កើនជាតិប្រៃ", "Increase saltiness"],
      ["ចម្អិនសាច់ឆៅ", "Cook raw meat"],
    ],
    "ត្រជាក់ (<5°C) មិនសម្លាប់មេរោគទាំងអស់ទេ តែបង្អាក់ការបំបែកខ្លួនយ៉ាងខ្លាំង។",
    "Chilling slows bacterial division dramatically without sterilizing.",
  ),
  "les-g8-bio-01": chk(
    "chk-g8b-01",
    "អង់ស៊ីម **ប៉ិបស៊ីន (Pepsin)** ក្នុងក្រពះបំបែកសារធាតុចិញ្ចឹមប្រភេទណា?",
    "Which macronutrient does stomach Pepsin digest?",
    [
      ["ប្រូតេអ៊ីន (Proteins)", "Proteins"],
      ["ម្សៅ", "Starch"],
      ["ខ្លាញ់", "Fats"],
      ["ទឹក", "Water"],
    ],
    "ប៉ិបស៊ីនក្នុងអាស៊ីត HCl បំបែកប្រូតេអ៊ីន។",
    "Gastric pepsin breaks down proteins.",
  ),
  "les-g8-bio-u2-exam": chk(
    "chk-g8b-u2",
    "សារធាតុ **ទឹកប្រមាត់ (Bile)** ផលិតដោយថ្លើមជួយរំលាយអ្វី?",
    "Bile produced by the liver assists digestion of which nutrient?",
    [
      ["ខ្លាញ់ / លីពីត (បំបែកជាដំណក់តូចៗ)", "Fats / Lipids (emulsification)"],
      ["ម្សៅបាយ", "Rice starch"],
      ["វីតាមីន C", "Vitamin C"],
      ["សរសៃ cellulose", "Cellulose fiber"],
    ],
    "ទឹកប្រមាត់បំបែកដំណក់ខ្លាញ់ធំឱ្យតូចសម្រាប់អង់ស៊ីមលីប៉ាស។",
    "Bile emulsifies fats into tiny droplets for lipase.",
  ),

  // Unit 3
  "les-g8-bio-03": chk(
    "chk-g8b-03",
    "ខ្យល់ដកចូលមានអុកស៊ីសែន ~21%។ តើខ្យល់ដកចេញមានអុកស៊ីសែនប្រហែលប៉ុន្មាន %?",
    "Inhaled air contains ~21% O₂. Roughly what % of O₂ remains in exhaled air?",
    [
      ["~16%", "~16%"],
      ["0%", "0%"],
      ["~21%", "~21%"],
      ["~4%", "~4%"],
    ],
    "~5% ត្រូវបានស្រូបចូលឈាម ដូច្នេះខ្យល់ចេញនៅសល់ ~16% O₂។",
    "Roughly 5% is absorbed, leaving ~16% O₂ in exhaled breath.",
  ),
  "les-g8-bio-11": chk(
    "chk-g8b-11",
    "ដង្ហើមកោសិកាមានអុកស៊ីសែនផលិតឧស្ម័នកាកសំណល់អ្វី?",
    "What waste gas is produced by cellular respiration?",
    [
      ["កាបូនឌីអុកស៊ីត (CO₂)", "Carbon dioxide (CO₂)"],
      ["អុកស៊ីសែន (O₂)", "Oxygen (O₂)"],
      ["អ៊ីដ្រូសែន (H₂)", "Hydrogen (H₂)"],
      ["អាសូត (N₂)", "Nitrogen (N₂)"],
    ],
    "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP។",
    "Aerobic breakdown of glucose releases CO₂ and H₂O.",
  ),
  "les-g8-bio-03-p1": chk(
    "chk-g8b-03p1",
    "ពេលដកដង្ហើមចូល សម្ពាធខ្យល់ក្នុងសួតធៀបនឹងសម្ពាធខ្យល់ក្រៅយ៉ាងណា?",
    "During inhalation, how does internal lung air pressure compare with outside atmospheric pressure?",
    [
      ["ទាបជាងខ្យល់ក្រៅ (ទាញខ្យល់ចូល)", "Lower than outside pressure (drawing air in)"],
      ["ខ្ពស់ជាងខ្យល់ក្រៅ", "Higher than outside"],
      ["ស្មើគ្នាជានិច្ច", "Always equal"],
      ["ស្មើសូន្យ", "Zero vacuum"],
    ],
    "សន្ទះទ្រូងចុះ → មាឌទ្រូងធំ → សម្ពាធសួតទាបជាងក្រៅ ⇒ ខ្យល់ហូរចូល។",
    "Chest expansion drops lung pressure below ambient air, pulling air inside.",
  ),
  "les-g8-bio-u3-exam": chk(
    "chk-g8b-u3",
    "ក្នុងដង្ហើមគ្មានអុកស៊ីសែនរបស់ **ផ្សិតដំបែ (Yeast)** ឧស្ម័នអ្វីធ្វើឱ្យនំប៉័ងឡើងផុស?",
    "Which gas released by yeast fermentation makes bread dough rise?",
    [
      ["កាបូនឌីអុកស៊ីត (CO₂)", "Carbon dioxide (CO₂)"],
      ["អុកស៊ីសែន (O₂)", "Oxygen (O₂)"],
      ["អាស៊ីតឡាក់ទិក", "Lactic acid"],
      ["មេតាន", "Methane"],
    ],
    "ផ្សិតដំបែផលិតអេតាណុល + CO₂។",
    "Yeast fermentation traps CO₂ bubbles in dough.",
  ),

  // Unit 4
  "les-g8-bio-02": chk(
    "chk-g8b-02",
    "សរសៃឈាមប្រភេទណាមានភ្នាសស្តើងបំផុត (១ ស្រទាប់កោសិកា) សម្រាប់ដោះដូរឧស្ម័ន-ជីវជាតិ?",
    "Which blood vessels have 1-cell-thick walls for exchanging oxygen and nutrients with tissues?",
    [
      ["សរសៃឈាមឆ្មារ កាពីឡែ (Capillaries)", "Capillaries"],
      ["អាទែធំ អាអក", "Aorta"],
      ["វ៉ែនធំ", "Vena cava"],
      ["ទងសួត", "Bronchi"],
    ],
    "កាពីឡែភ្ជាប់អាទែទៅវ៉ែន និងផ្លាស់ប្តូរ O₂/CO₂/គ្លុយកូស។",
    "Capillaries bridge arteries to veins and mediate tissue exchange.",
  ),
  "les-g8-bio-12": chk(
    "chk-g8b-12",
    "អ្នកជំងឺក្រុមឈាម **AB** អាចទទួលគោលិកាក្រហមពីក្រុមឈាមណាខ្លះ?",
    "Which ABO blood types can a Type AB recipient receive?",
    [
      ["គ្រប់ក្រុម (A, B, AB, និង O)", "All types (A, B, AB, and O)"],
      ["តែក្រុម O ប៉ុណ្ណោះ", "Only Type O"],
      ["តែក្រុម AB ប៉ុណ្ណោះ", "Only Type AB"],
      ["តែក្រុម A និង B", "Only A and B"],
    ],
    "AB គ្មានអង្គបដិប្រាណ anti-A ឬ anti-B ទេ ដូច្នេះទទួលបានគ្រប់ក្រុម។",
    "Type AB is the universal recipient.",
  ),
  "les-g8-bio-04": chk(
    "chk-g8b-04",
    "អង្គភាពច្រោះឈាមមីក្រូទស្សន៍ក្នុងតម្រងនោមមានឈ្មោះថាអ្វី?",
    "What is the microscopic filtering unit inside the human kidney?",
    [
      ["ណេប្រុង (Nephron)", "Nephron"],
      ["អាល់វេអូល", "Alveolus"],
      ["រោមពោះវៀន Villi", "Villus"],
      ["ហេម៉ូក្លូប៊ីន", "Hemoglobin"],
    ],
    "តម្រងនោមម្ខាងមានណេប្រុង ~1 លានដើមច្រោះអ៊ុយរ៉េ។",
    "Each kidney uses ~1 million nephrons to filter blood.",
  ),
  "les-g8-bio-u4-exam": chk(
    "chk-g8b-u4",
    "តើសរសៃឈាមណានាំឈាម **សម្បូរអុកស៊ីសែន** ពីសួតចូលបេះដូងថតលើឆ្វេង?",
    "Which vessel delivers oxygen-rich blood from the lungs into the Left Atrium?",
    [
      ["វ៉ែនសួត (Pulmonary Vein)", "Pulmonary Vein"],
      ["អាទែសួត", "Pulmonary Artery"],
      ["វ៉ែនកាវ", "Vena Cava"],
      ["បំពង់នោម", "Ureter"],
    ],
    "វ៉ែនសួតជាវ៉ែនតែមួយគត់ដែលដឹកឈាមសម្បូរ O₂ ចូលបេះដូងឆ្វេង។",
    "Pulmonary veins return oxygenated blood to the left atrium.",
  ),

  // Unit 5
  "les-g8-bio-05": chk(
    "chk-g8b-05",
    "ការបណ្តុះដើមដំឡូងដោយកាត់ដើមដាំ (Cuttings) ជាការបន្តពូជប្រភេទណា?",
    "Growing cassava or sugarcane from stem cuttings is what type of reproduction?",
    [
      ["ការបន្តពូជឥតភេទ (Asexual / Vegetative)", "Asexual (Vegetative)"],
      ["ការបន្តពូជដោយភេទ", "Sexual reproduction"],
      ["ការបង្កកំណើតក្រៅ", "External fertilization"],
      ["មេតាម័រហ្វូស", "Metamorphosis"],
    ],
    "ប្រើតែផ្នែកដើមពីដើមមេតែ ១ បង្កើតកូនដូចដើម 100% ជាបន្តពូជឥតភេទ។",
    "Vegetative propagation from one parent stem is asexual.",
  ),
  "les-g8-bio-13": chk(
    "chk-g8b-13",
    "ក្រោយការបង្កកំណើតក្នុងផ្កា តើផ្នែក **អូវុល (Ovule)** និង **អូវែ (Ovary)** ក្លាយជាអ្វី?",
    "After plant fertilization, what do the Ovule and Ovary respectively become?",
    [
      ["អូវុល → គ្រាប់ពូជ និង អូវែ → ផ្លែ", "Ovule → Seed and Ovary → Fruit"],
      ["អូវុល → ផ្លែ និង អូវែ → គ្រាប់", "Ovule → Fruit and Ovary → Seed"],
      ["ទាំងពីរក្លាយជាស្លឹក", "Both become leaves"],
      ["ទាំងពីរក្លាយជាលំអង", "Both become pollen"],
    ],
    "អូវុលបង្កើតគ្រាប់ ឯជញ្ជាំងអូវែរីកជាសាច់ផ្លែការពារគ្រាប់។",
    "Ovule becomes seed; ovary develops into fruit.",
  ),
  "les-g8-bio-05-p1": chk(
    "chk-g8b-05p1",
    "តើប្រព័ន្ធណា២ សហការគ្នាផ្តល់ **O₂** និង **គ្លុយកូស** ចូលក្នុងឈាមសម្រាប់មីតូកុងឌ្រី?",
    "Which two organ systems supply O₂ and Glucose respectively into the blood?",
    [
      ["ប្រព័ន្ធដង្ហើម (O₂) និង ប្រព័ន្ធរំលាយអាហារ (គ្លុយកូស)", "Respiratory (O₂) and Digestive (Glucose)"],
      ["តម្រងនោម និង បេះដូង", "Excretory and Circulatory"],
      ["ស្បែក និង ឆ្អឹង", "Skin and Skeletal"],
      ["ភ្នែក និង ត្រចៀក", "Sensory organs"],
    ],
    "សួតផ្តល់ O₂, ពោះវៀនតូចផ្តល់គ្លុយកូស។",
    "Lungs supply O₂; digestive tract supplies glucose.",
  ),
  "les-g8-bio-u5-exam": chk(
    "chk-g8b-u5",
    "សត្វកណ្តូប (Grasshopper) ឆ្លងកាត់ ៣ ដំណាក់កាល (ពង → កូនញាស់ → ពេញវ័យ)។ តើហៅថាមេតាម័រហ្វូសអ្វី?",
    "Grasshoppers undergo 3 stages (Egg → Nymph → Adult) without a pupa. What type of metamorphosis is this?",
    [
      ["មេតាម័រហ្វូសមិនពេញលេញ (Incomplete)", "Incomplete Metamorphosis"],
      ["មេតាម័រហ្វូសពេញលេញ (Complete)", "Complete Metamorphosis"],
      ["ការពុះចែកខ្លួន", "Binary Fission"],
      ["បន្សាយអូស្មូស", "Osmosis"],
    ],
    "គ្មានវគ្គដឹកឌឿ (Pupa) គឺមេតាម័រហ្វូសមិនពេញលេញ ៣ វគ្គ។",
    "3-stage development lacking a pupa is incomplete metamorphosis.",
  ),
};

export const G8_BIOLOGY_PRACTICE_EXERCISES: Record<
  string,
  PracticeExercise[]
> = {
  // Unit 1
  "les-g8-bio-06": [
    ex(
      "ex-g8b06-1",
      "លំហាត់៖ កំណត់វិធានការការពារដំណាំ IPM",
      "Practice: Choosing Eco-Friendly Crop Care",
      "វាលស្រែមួយមានដង្កូវស៊ីស្លឹកចាប់ផ្តើមរាតត្បាតស្រាល។ តើជម្រើសណាសមស្របតាមគោលការណ៍ IPM មុនគេ?",
      "Minor leaf-eating caterpillars appear in a rice field. What IPM step comes FIRST?",
      "\\text{Observe} \\to \\text{Natural Predators / Cultural} \\to \\text{Targeted Action}",
      [
        ["ពិនិត្យដង់ស៊ីតេសត្វល្អិត និងប្រើសត្រូវធម្មជាតិ/ទា-កង្កែបសិន", "Monitor pest threshold and promote natural predators (frogs, ducks, beetles) first"],
        ["បាញ់ថ្នាំពុលគីមីកម្រិតខ្ពស់ពេញស្រែភ្លាម", "Spray heavy broad-spectrum toxins immediately"],
        ["ដុតស្រូវចោលទាំងអស់", "Burn the entire crop"],
        ["ដាក់អំបិលចូលទឹកស្រែ", "Add salt into paddy water"],
      ],
      "**ជំហានទី ១៖** រាប់ចំនួនសត្វល្អិតធៀបកម្រិតគ្រោះថ្នាក់សេដ្ឋកិច្ច\n**ជំហានទី ២៖** ប្រើវិធីសាស្ត្ររូបនិងជីវសាស្ត្រជាមុន (រក្សាកង្កែប-សត្វស្លាប) បង្ការកុំឱ្យប៉ះពាល់សត្វល្អិតមានប្រយោជន៍",
      "Assess thresholds and rely on biological/cultural methods before resorting to targeted chemicals.",
      "គោលការណ៍ IPM ចាត់ទុកថ្នាំគីមីជាជម្រើសចុងក្រោយបំផុត!",
    ),
  ],
  "les-g8-bio-07": [
    ex(
      "ex-g8b07-1",
      "លំហាត់៖ គណនាថាមពលពីបាតដល់ជាន់ទី ៣",
      "Practice: Aquatic Food Chain Energy Pyramid",
      "ប្លង់តុងរុក្ខជាតិផលិត 50,000 kJ ៖ ប្លង់តុង → កូនត្រី → ត្រីឆ្តោរ។ គណនាថាមពលដល់ **ត្រីឆ្តោរ** (១០% ក្នុង ១ ជាន់) ៖",
      "Phytoplankton holds 50,000 kJ in: Plankton → Minnows → Snakehead Fish. Energy reaching Snakehead:",
      "50,000 \\times 0.10 \\times 0.10",
      [
        ["500 kJ", "500 kJ"],
        ["5,000 kJ", "5,000 kJ"],
        ["50 kJ", "50 kJ"],
        ["45,000 kJ", "45,000 kJ"],
      ],
      "**ជំហានទី ១៖** កូនត្រីទទួល $50,000 \\times 10\\% = 5,000\\text{ kJ}$\n**ជំហានទី ២៖** ត្រីឆ្តោរទទួល $5,000 \\times 10\\% = 500\\text{ kJ}$",
      "Minnows get 5,000 kJ ⇒ Snakehead fish gets 500 kJ.",
      "រំកិលលេខសូន្យចេញ ១ ខ្ទង់សម្រាប់ ១ ជាន់ឡើងលើ!",
    ),
  ],
  "les-g8-bio-08": [
    ex(
      "ex-g8b08-1",
      "លំហាត់៖ ព្យាករណ៍សភាពកោសិកាក្នុងសូលុយស្យុង ៣ ប្រភេទ",
      "Practice: Osmotic Prediction in Saline vs Pure Water",
      "កោសិកាឈាមក្រហមត្រូវដាក់ក្នុងកែវទឹកអំបិល **5% NaCl** (ធៀបកោសិកា 0.9%)។ តើវាទៅជាយ៉ាងណា?",
      "Red blood cells (0.9% internal salt) are dropped into 5% NaCl brine. What happens?",
      "5\\% > 0.9\\%\\ (\\text{Hypertonic})",
      [
        ["ស្វិតរួញ (Crenation) ព្រោះទឹកហូរចេញតាមអូស្មូស", "Shrink/shrivel (crenation) as water exits by osmosis"],
        ["ប៉ោងផ្ទុះ (Lysis)", "Swell and burst"],
        ["រក្សារាងដដែល", "Stay unchanged"],
        ["បំបែកជាកោសិកា ២", "Divide into 2 cells"],
      ],
      "**ជំហានទី ១៖** ទឹកក្រៅ ($5\\%$) ខាប់ជាងក្នុង ($0.9\\%$) ⇒ មជ្ឈដ្ឋាន **អ៊ីពែតូនិច**\n**ជំហានទី ២៖** ទឹករត់ចេញពី RBC ⇒ កោសិកា **ស្វិតរួញ**",
      "5% outside is hypertonic to 0.9% inside ⇒ water exits ⇒ RBCs shrivel.",
      "ទឹករត់ទៅរកផ្នែកខាប់ជាង (អំបិលច្រើនជាង) ជានិច្ច!",
    ),
  ],
  "les-g8-bio-u1-exam": [
    ex(
      "ex-g8bu1-1",
      "លំហាត់ជំពូក ១៖ សមាសភាពកត្តាជីវៈ-អជីវៈ",
      "Unit 1 Drill: Classifying Wetland Factors",
      "ក្នុងស្រះទឹកមួយមាន៖ ត្រីប្រា, ទឹកភ្លៀង, pH = 7.0, កំប្លោក, ពន្លឺថ្ងៃ, និងបាក់តេរី។ តើមាន **កត្តាជីវៈ (Biotic)** ប៉ុន្មានមុខ?",
      "In a pond: catfish, rainwater, pH 7.0, water hyacinth, sunlight, bacteria. How many are BIOTIC?",
      "\\text{Biotic = Living Organisms}",
      [
        ["3 មុខ (ត្រីប្រា, កំប្លោក, បាក់តេរី)", "3 items (catfish, hyacinth, bacteria)"],
        ["2 មុខ", "2 items"],
        ["4 មុខ", "4 items"],
        ["6 មុខ", "6 items"],
      ],
      "**ជំហានទី ១៖** កត្តាជីវៈ = ភាវៈមានជីវិត៖ ត្រីប្រា, កំប្លោក, បាក់តេរី ($3$ មុខ)\n**ជំហានទី ២៖** ទឹកភ្លៀង, pH, ពន្លឺថ្ងៃ ជាកត្តាអជីវៈ ($3$ មុខ)",
      "Catfish, water hyacinth, and bacteria are living biotic components (3).",
      "កុំភ្លេចរាប់បាក់តេរី និងរុក្ខជាតិជាកត្តាជីវៈផង!",
    ),
  ],

  // Unit 2
  "les-g8-bio-09": [
    ex(
      "ex-g8b09-1",
      "លំហាត់៖ គណនាថាមពលសាច់ត្រី និងបាយ ១ ពេល",
      "Practice: Computing Total Meal Calories",
      "អាហារថ្ងៃត្រង់មាន កាបូអ៊ីដ្រាត 60 g, ប្រូតេអ៊ីន 25 g, និង ខ្លាញ់ 10 g។ គណនាថាមពលសរុប (kcal) ៖",
      "Lunch provides 60 g carbs, 25 g protein, and 10 g fat. Total calories (kcal):",
      "(60+25)\\times 4 + 10 \\times 9",
      [
        ["430 kcal", "430 kcal"],
        ["380 kcal", "380 kcal"],
        ["520 kcal", "520 kcal"],
        ["340 kcal", "340 kcal"],
      ],
      "**ជំហានទី ១៖** $60(4) + 25(4) = 240 + 100 = 340\\text{ kcal}$\n**ជំហានទី ២៖** ខ្លាញ់ $10(9) = 90\\text{ kcal} \\Rightarrow 340 + 90 = 430\\text{ kcal}$",
      "240 + 100 + 90 = 430 kcal.",
      "ចងចាំតម្លៃ 4-4-9 (កាបូ 4, ប្រូតេអ៊ីន 4, ខ្លាញ់ 9)!",
    ),
  ],
  "les-g8-bio-10": [
    ex(
      "ex-g8b10-1",
      "លំហាត់៖ ការពារទឹកដោះគោតាមវិធីប៉ាស្ទ័រ",
      "Practice: Choosing Safe Food Preservation",
      "តើវិធី **ប៉ាស្ទ័រ (Pasteurization)** កម្តៅទឹកដោះគោត្រឹម ~72°C រយៈពេល 15 វិនាទីមានប្រយោជន៍អ្វី?",
      "Why does flash-heating milk to ~72°C for 15 seconds (Pasteurization) keep it safer without spoiling taste?",
      "72^\\circ\\text{C} > \\text{Danger Zone } 60^\\circ\\text{C}",
      [
        ["សម្លាប់បាក់តេរីបង្កជំងឺភាគច្រើនដោយរក្សារសជាតិ និងវីតាមីនទឹកដោះគោ", "Kills pathogenic bacteria while preserving fresh taste & nutrients"],
        ["បង្កកទឹកដោះគោជាទឹកកក", "Freezes milk solid"],
        ["បន្ថែមជាតិបូរ៉ាក់", "Adds borax"],
        ["ដកទឹកចេញ 100%", "Removes 100% water"],
      ],
      "**ជំហានទី ១៖** $72^\\circ\\text{C}$ លើសតំបន់គ្រោះថ្នាក់ $60^\\circ\\text{C}$ សម្លាប់មេរោគបង្កជំងឺ\n**ជំហានទី ២៖** ត្រឹម 15 វិនាទីមិនធ្វើឱ្យប្រូតេអ៊ីនខ្លោចខូចរសជាតិទេ",
      "Brief heating above 72°C kills pathogens while keeping taste intact.",
      "ប៉ាស្ទ័រ (Louis Pasteur) រកឃើញវិធីសម្លាប់មេរោគដោយកម្តៅកម្រិតល្មម!",
    ),
  ],
  "les-g8-bio-01": [
    ex(
      "ex-g8b01-1",
      "លំហាត់៖ ផ្គូផ្គងអង់ស៊ីម និងសរីរាង្គបញ្ចេញ",
      "Practice: Matching Digestive Enzymes",
      "បើលំពែងផលិត **លីប៉ាស (Lipase)** ចូលពោះវៀនតូច តើវាបំប្លែងសារធាតុអ្វីទៅជាអ្វី?",
      "Pancreatic Lipase acts in the small intestine to convert what molecule?",
      "\\text{Lipids} \\xrightarrow{\\text{Lipase}} ?",
      [
        ["ខ្លាញ់ → អាស៊ីតខ្លាញ់ + គ្លីសេរ៉ុល", "Fats/Lipids → Fatty acids + Glycerol"],
        ["ម្សៅ → ម៉ាល់តូស", "Starch → Maltose"],
        ["ប្រូតេអ៊ីន → អាស៊ីតអាមីណេ", "Protein → Amino acids"],
        ["ទឹក → H₂ + O₂", "Water → H₂ + O₂"],
      ],
      "**ជំហានទី ១៖** Lipid = ខ្លាញ់ ⇒ Lipase បំបែក **ខ្លាញ់**\n**ជំហានទី ២៖** ផលិតផលគឺ **អាស៊ីតខ្លាញ់ និងគ្លីសេរ៉ុល**",
      "Lipase breaks emulsified fats into fatty acids + glycerol.",
      "ឈ្មោះអង់ស៊ីមចុះទំនង *-ase* តែងត្រូវនឹងឈ្មោះសារធាតុដើម (Lipid → Lipase, Amylose → Amylase)!",
    ),
  ],
  "les-g8-bio-u2-exam": [
    ex(
      "ex-g8bu2-1",
      "លំហាត់ជំពូក ២៖ គណនាផលប៉ះពាល់ពេលកាត់បន្ថយខ្លាញ់",
      "Unit 2 Drill: Calorie Swap Calculation",
      "ប្តូរពីអាហារបំពងមានខ្លាញ់ 20 g មកញ៉ាំផ្លែឈើមានកាបូអ៊ីដ្រាត 20 g។ តើកាត់បន្ថយកាឡូរីបានប៉ុន្មាន kcal?",
      "Swapping 20 g of fat for 20 g of carbohydrate reduces calorie intake by how many kcal?",
      "20(9 - 4)",
      [
        ["100 kcal (ពី 180 មក 80 kcal)", "100 kcal (from 180 to 80 kcal)"],
        ["0 kcal", "0 kcal"],
        ["180 kcal", "180 kcal"],
        ["80 kcal", "80 kcal"],
      ],
      "**ជំហានទី ១៖** ខ្លាញ់ $20\\text{ g} = 20 \\times 9 = 180\\text{ kcal}$\n**ជំហានទី ២៖** កាបូអ៊ីដ្រាត $20\\text{ g} = 20 \\times 4 = 80\\text{ kcal} \\Rightarrow$ ចុះបាន $100\\text{ kcal}$",
      "180 kcal - 80 kcal = 100 kcal saved.",
      "ម៉ាសស្មើគ្នា (20 g) តែខ្លាញ់មានថាមពលខ្ពស់ជាងកាបូអ៊ីដ្រាតច្រើន!",
    ),
  ],

  // Unit 3
  "les-g8-bio-03": [
    ex(
      "ex-g8b03-1",
      "លំហាត់៖ តាមដានការប្រែប្រួលមាឌទ្រូង",
      "Practice: Chest Measurement & Breathing",
      "ពេលគ្រូពេទ្យឱ្យ «ដកដង្ហើមចូលជ្រៅៗ» រង្វាស់ជុំវិញដើមទ្រូងកើនពី 80 cm ទៅ 86 cm។ តើសន្ទះទ្រូង និងឆ្អឹងជំនីរធ្វើចលនាយ៉ាងណា?",
      "During a deep breath, chest circumference expands from 80 to 86 cm. What moved?",
      "V_{\\text{chest}}\\uparrow \\implies P_{\\text{lung}}\\downarrow",
      [
        ["ឆ្អឹងជំនីរងើបឡើងលើ-ចេញក្រៅ និងសន្ទះទ្រូងកន្ត្រាក់រាបចុះក្រោម", "Ribs lift up/out and diaphragm flattens downward"],
        ["ឆ្អឹងជំនីរទម្លាក់ចុះ និងសន្ទះទ្រូងឡើងលើ", "Ribs drop and diaphragm rises"],
        ["សួតបូមឈាមចូល", "Lungs pump blood"],
        ["គ្មានសាច់ដុំកន្ត្រាក់ទេ", "No muscles contract"],
      ],
      "**ជំហានទី ១៖** សាច់ដុំចន្លោះឆ្អឹងជំនីរលើកទ្រូងឡើង និងសន្ទះទ្រូងទាញចុះ\n**ជំហានទី ២៖** មាឌប្រអប់ទ្រូងរីកធំ (ពី 80 cm → 86 cm) បឺតខ្យល់ចូលអាល់វេអូល",
      "External intercostals lift ribs while the diaphragm contracts downward.",
      "ដកដង្ហើមចូលជាសកម្មភាពប្រើកម្លាំងសាច់ដុំកន្ត្រាក់!",
    ),
  ],
  "les-g8-bio-11": [
    ex(
      "ex-g8b11-1",
      "លំហាត់៖ គណនាម៉ូលេគុល O₂ ក្នុងដង្ហើមកោសិកា",
      "Practice: Balancing Cellular Respiration Stoichiometry",
      "ក្នុងសមីការដង្ហើម C₆H₁₂O₆ + ___ O₂ → 6CO₂ + 6H₂O ត្រូវការម៉ូលេគុល O₂ ប៉ុន្មានសម្រាប់ 2 ម៉ូលេគុលគ្លុយកូស?",
      "In C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O, how many O₂ molecules are needed to oxidize 2 glucose molecules?",
      "2 \\times 6\\text{ O}_2",
      [
        ["12 ម៉ូលេគុល O₂", "12 O₂ molecules"],
        ["6 ម៉ូលេគុល O₂", "6 O₂ molecules"],
        ["2 ម៉ូលេគុល O₂", "2 O₂ molecules"],
        ["24 ម៉ូលេគុល O₂", "24 O₂ molecules"],
      ],
      "**ជំហានទី ១៖** $1$ គ្លុយកូស ត្រូវការ $6\\text{ O}_2$\n**ជំហានទី ២៖** $2$ គ្លុយកូស $\\Rightarrow 2 \\times 6 = 12\\text{ O}_2$ (ផលិត $12\\text{ CO}_2$)",
      "2 × 6 = 12 O₂ molecules.",
      "គុណមេគុណសមីការនឹង 2 គ្រប់តួ!",
    ),
  ],
  "les-g8-bio-03-p1": [
    ex(
      "ex-g8b03p1-1",
      "លំហាត់៖ គណនាមាឌ CO₂ បញ្ចេញក្នុង ១ នាទី",
      "Practice: Exhaled CO₂ Volume Rate",
      "មនុស្សដកដង្ហើមចេញ 8.0 លីត្រ/នាទី ដែលខ្យល់ចេញមាន CO₂ 4%។ គណនាមាឌឧស្ម័ន CO₂ បញ្ចេញក្នុង 1 នាទី (mL) ៖",
      "If minute ventilation is 8.0 L/min with 4% exhaled CO₂, how many mL of CO₂ exit per minute?",
      "8,000\\text{ mL} \\times 0.04",
      [
        ["320 mL/នាទី", "320 mL/min"],
        ["32 mL/នាទី", "32 mL/min"],
        ["400 mL/នាទី", "400 mL/min"],
        ["160 mL/នាទី", "160 mL/min"],
      ],
      "**ជំហានទី ១៖** $8.0\\text{ L} = 8,000\\text{ mL}$\n**ជំហានទី ២៖** $8,000 \\times 0.04 = 320\\text{ mL CO}_2\\text{/min}$",
      "8,000 mL × 0.04 = 320 mL/min.",
      "ប្តូរ 8 L = 8,000 mL មុនគុណ 4% (0.04)!",
    ),
  ],
  "les-g8-bio-u3-exam": [
    ex(
      "ex-g8bu3-1",
      "លំហាត់ជំពូក ៣៖ ប្រៀបធៀបទិន្នផលដង្ហើមគ្មាន O₂",
      "Unit 3 Drill: Anaerobic ATP Output",
      "បើបាក់តេរីធ្វើដង្ហើមគ្មាន O₂ បំបែកគ្លុយកូស 15 ម៉ូលេគុល (2 ATP/ម៉ូលេគុល) តើទទួលបានសរុបប៉ុន្មាន ATP?",
      "If anaerobic fermentation consumes 15 glucose molecules (2 ATP each), how many ATP form?",
      "15 \\times 2\\text{ ATP}",
      [
        ["30 ATP", "30 ATP"],
        ["570 ATP", "570 ATP"],
        ["15 ATP", "15 ATP"],
        ["60 ATP", "60 ATP"],
      ],
      "**ជំហានទី ១៖** $15 \\times 2\\text{ ATP} = 30\\text{ ATP}$",
      "15 × 2 = 30 ATP.",
      "Anaerobic ផលិតត្រឹម 2 ATP ក្នុង ១ គ្លុយកូស (ទល់នឹង ~38 ពេលមាន O₂)!",
    ),
  ],

  // Unit 4
  "les-g8-bio-02": [
    ex(
      "ex-g8b02-1",
      "លំហាត់៖ កំណត់ចង្វាក់បេះដូងក្នុង ១ ថ្ងៃ",
      "Practice: Daily Heartbeats Calculation",
      "បើបេះដូងលោតជាមធ្យម 70 ដង/នាទី តើក្នុង 1 ម៉ោង បេះដូងលោតប៉ុន្មានដង?",
      "If a resting heart beats 70 times per minute, how many beats occur in 1 hour?",
      "70 \\times 60\\text{ min}",
      [
        ["4,200 ដង/ម៉ោង", "4,200 beats/hour"],
        ["1,400 ដង/ម៉ោង", "1,400 beats/hour"],
        ["100,800 ដង/ម៉ោង", "100,800 beats/hour"],
        ["700 ដង/ម៉ោង", "700 beats/hour"],
      ],
      "**ជំហានទី ១៖** $1\\text{ ម៉ោង} = 60\\text{ នាទី}$\n**ជំហានទី ២៖** $70 \\times 60 = 4,200\\text{ ដង/ម៉ោង}$ (ស្មើ ~100,800 ដងក្នុង 1 ថ្ងៃ!)",
      "70 × 60 = 4,200 beats/hr (~100,800 beats/day!).",
      "សាច់ដុំបេះដូង (Cardiac muscle) ធ្វើការមិនចេះនឿយហត់ពេញមួយជីវិត!",
    ),
  ],
  "les-g8-bio-12": [
    ex(
      "ex-g8b12-1",
      "លំហាត់៖ ពិនិត្យភាពត្រូវគ្នានៃក្រុមឈាម ABO",
      "Practice: Checking Safe Blood Donation",
      "អ្នកជំងឺមានឈាម **ក្រុម A**។ តើគាត់អាចទទួលឈាមពីអ្នកបរិច្ចាគក្រុមណាខ្លះបាន?",
      "Which donor blood types are SAFE for a Type A patient?",
      "\\text{Recipient A has anti-B antibodies}",
      [
        ["ក្រុម A និង ក្រុម O", "Type A and Type O"],
        ["ក្រុម A និង ក្រុម B", "Type A and Type B"],
        ["ក្រុម AB និង ក្រុម B", "Type AB and Type B"],
        ["តែក្រុម AB ប៉ុណ្ណោះ", "Only Type AB"],
      ],
      "**ជំហានទី ១៖** ក្រុម A មានអង្គបដិប្រាណ anti-B (ដូច្នេះហាមឈាមមាន B គឺក្រុម B និង AB)\n**ជំហានទី ២៖** ក្រុម A និង O គ្មានអង់ទីហ្សែន B ទេ ⇒ អាចទទួលបាន",
      "Recipient A carries anti-B, so Type A and Type O are safe (rejecting B and AB).",
      "ពិនិត្យថាឈាមអ្នកផ្តល់គ្មានអង់ទីហ្សែនដែលផ្ទុយនឹងអង្គបដិប្រាណអ្នកទទួល!",
    ),
  ],
  "les-g8-bio-04": [
    ex(
      "ex-g8b04-1",
      "លំហាត់៖ វិភាគសារធាតុក្នុងប្លាស្មា vs ទឹកនោមធម្មតា",
      "Practice: Plasma vs Normal Urine Table",
      "ប្រៀបធៀបសមាសភាពក្នុងប្លាស្មាឈាម vs ទឹកនោមមនុស្សមានសុខភាពល្អ៖ គ្លុយកូស 0.1% → 0%, ប្រូតេអ៊ីន 8% → 0%, អ៊ុយរ៉េ 0.03% → 2.0%។ ហេតុអ្វីកំហាប់អ៊ុយរ៉េក្នុងទឹកនោមខ្ពស់ជាងក្នុងឈាមដល់ ~67 ដង?",
      "Why is urea concentration in urine (2.0%) roughly 67× higher than in blood plasma (0.03%)?",
      "\\text{Water reabsorbed (99\\%)} \\implies \\text{Urea concentrates}",
      [
        ["ណេប្រុងស្រូបទឹក 99% ត្រឡប់ចូលឈាមវិញ ខណៈអ៊ុយរ៉េត្រូវទុកបញ្ចេញចោល", "Nephrons reabsorb 99% of filtered water back to blood while leaving urea in urine"],
        ["តម្រងនោមផលិតអ៊ុយរ៉េថ្មីបន្ថែម", "Kidneys create new urea"],
        ["អ៊ុយរ៉េជាប្រូតេអ៊ីន", "Urea is a large protein"],
        ["ប្លាស្មាស្រូបអ៊ុយរ៉េចូល", "Blood absorbs urea from air"],
      ],
      "**ជំហានទី ១៖** ទឹកត្រូវស្រូបចូលឈាមវិញជិតអស់ ($99\\%$)\n**ជំហានទី ២៖** អ៊ុយរ៉េនៅសល់រលាយក្នុងទឹកនោមបរិមាណតិច ធ្វើឱ្យកំហាប់អ៊ុយរ៉េកើនខ្ពស់!",
      "Reclaiming 99% of water leaves urea concentrated inside a small urine volume.",
      "កំហាប់ខ្ពស់កើតពីការស្រូបទឹកត្រឡប់វិញ ដោយរក្សាកាកសំណល់ទុកក្នុងបំពង់ណេប្រុង!",
    ),
  ],
  "les-g8-bio-u4-exam": [
    ex(
      "ex-g8bu4-1",
      "លំហាត់ជំពូក ៤៖ គណនាចរន្តឈាម និងកោសិកាក្រហម",
      "Unit 4 Drill: RBC Volume Estimation",
      "ឈាមមនុស្ស 1 mm³ មាន RBC ~5,000,000 កោសិកា និង WBC ~7,000 កោសិកា។ តើ RBC ច្រើនជាង WBC ប្រហែលប៉ុន្មានដង?",
      "Blood has ~5,000,000 RBCs and ~7,000 WBCs per mm³. Roughly how many RBCs exist per WBC?",
      "\\frac{5,000,000}{7,000}",
      [
        ["ប្រហែល 700 ដង (~714:1)", "Roughly 700 RBCs per WBC (~714:1)"],
        ["ប្រហែល 10 ដង", "Roughly 10:1"],
        ["ស្មើគ្នា 1:1", "Equal 1:1"],
        ["WBC ច្រើនជាង RBC", "More WBCs than RBCs"],
      ],
      "**ជំហានទី ១៖** ចែក $5,000,000 \\div 7,000 = 5,000 \\div 7 \\approx 714$ ដង!",
      "5,000,000 ÷ 7,000 ≈ 714 RBCs for every 1 WBC.",
      "ហេតុនេះឈាមមនុស្សមានពណ៌ក្រហមដោយសារចំនួន RBC ច្រើនលើសលប់!",
    ),
  ],

  // Unit 5
  "les-g8-bio-05": [
    ex(
      "ex-g8b05-1",
      "លំហាត់៖ កំណត់ចំនួនក្រូម៉ូសូមក្រោយការបង្កកំណើត",
      "Practice: Chromosome Count in Zygote",
      "អូវុលផ្កាម្ខាងមានក្រូម៉ូសូម n = 12 និងលំអងឈ្មោលមាន n = 12។ តើកោសិកាស្លឹកនៃដើមកូនថ្មី (2n) មានក្រូម៉ូសូមប៉ុន្មាន?",
      "A plant egg cell (n) has 12 chromosomes and pollen sperm (n) has 12. How many in a new leaf cell (2n)?",
      "n + n = 2n",
      [
        ["24 ក្រូម៉ូសូម", "24 chromosomes"],
        ["12 ក្រូម៉ូសូម", "12 chromosomes"],
        ["6 ក្រូម៉ូសូម", "6 chromosomes"],
        ["48 ក្រូម៉ូសូម", "48 chromosomes"],
      ],
      "**ជំហានទី ១៖** ស៊ីហ្គោត $2n = 12 + 12 = 24$\n**ជំហានទី ២៖** កោសិកាស្លឹកបន្តពូជដោយមីតូសរក្សា $2n = 24$ ដដែល!",
      "12 + 12 = 24 chromosomes in the zygote and all body cells.",
      "ស្រូវ (Oryza sativa) ក៏មាន 2n = 24 ក្រូម៉ូសូមដែរ!",
    ),
  ],
  "les-g8-bio-13": [
    ex(
      "ex-g8b13-1",
      "លំហាត់៖ បង្ការជំងឺគ្រុនឈាមពីវដ្តជីវិតមូសខ្លា",
      "Practice: Breaking the Mosquito Lifecycle",
      "មូសខ្លាញីពងក្នុងទឹកថ្លានឹងដូចពាង-សំបកកង់ឡាន និងឆ្លង ៤ វគ្គ។ តើវិធានការសុខភាពសាធារណៈណាមានប្រសិទ្ធភាពបំផុតបង្ការជំងឺគ្រុនឈាម?",
      "Aedes mosquitoes breed in standing rainwater via 4-stage metamorphosis. Most effective prevention?",
      "\\text{Remove Standing Water} \\implies \\text{Break Larva/Pupa Stage}",
      [
        ["គ្របពាងទឹកជិត លុបបំបាត់ទឹកដក់ក្នុងសំបកកង់-ត្រឡោកដូង និងដាក់ត្រីកន្ធរស៊ីដង្កូវទឹក", "Cover water jars, empty stagnant tires/tins, and use guppies to eat water larvae"],
        ["ផឹកទឹកអំបិលច្រើន", "Drink salty water"],
        ["បើកទ្វារផ្ទះពេលព្រឹក-ល្ងាច", "Open unscreened doors at dusk"],
        ["ដាំដើមចេកក្នុងបន្ទប់", "Grow indoor plants"],
      ],
      "**ជំហានទី ១៖** កាត់ផ្តាច់វគ្គ **ដង្កូវទឹក (Larva)** និង **ដឹកឌឿ (Pupa)** មុនវាក្លាយជាមូសហើរ\n**ជំហានទី ២៖** គ្មានទឹកដក់ = គ្មានកូនទឹក = កាត់បន្ថយជំងឺគ្រុនឈាម",
      "Eliminating standing water and introducing larvivorous fish breaks the aquatic larval stages.",
      "«គ្មានដង្កូវទឹក គ្មានមូសខ្លា គ្មានគ្រុនឈាម!»",
    ),
  ],
  "les-g8-bio-05-p1": [
    ex(
      "ex-g8b05p1-1",
      "លំហាត់៖ តាមដានប្រព័ន្ធ ៤ ដំណើរការព្រមគ្នា",
      "Practice: Multi-System Case Diagnosis",
      "កីឡាកររត់ម៉ារ៉ាតុងដួលវិលមុខដោយសារកម្រិតស្ករឈាមទាប និងខ្វះជាតិទឹក។ តើប្រព័ន្ធសរីរាង្គណាខ្លះជួយស្តារថាមពលឡើងវិញក្រោយផឹកទឹកផ្អែម ORS?",
      "After drinking sweet ORS rehydration fluid, which organ pathway restores muscle ATP energy?",
      "\\text{Gut Villi} \\to \\text{Portal Vein / Heart} \\to \\text{Muscle Mitochondria}",
      [
        ["ពោះវៀនតូចស្រូបគ្លុយកូស-ទឹក → ឈាម-បេះដូងបូមទៅសាច់ដុំ → មីតូកុងឌ្រីដុតជាមួយ O₂ ផលិត ATP", "Small intestine absorbs glucose/water → Blood & Heart deliver to muscles → Mitochondria make ATP"],
        ["តម្រងនោមផលិតគ្លុយកូស → ក្រពះបូមទៅខួរក្បាល", "Kidneys make glucose → Stomach pumps to brain"],
        ["សួតស្រូបទឹកផ្អែម → ស្បែកបញ្ចេញចោល", "Lungs absorb sugar water → Skin sweats it"],
        ["បេះដូងរំលាយម្សៅ", "Heart digests starch"],
      ],
      "**ជំហានទី ១៖** គ្លុយកូសនិងទឹកមិនបាច់រំលាយទៀតទេ — ពោះវៀនតូចស្រូបភ្លាមចូលឈាម\n**ជំហានទី ២៖** បេះដូងបូមទៅសាច់ដុំនិងខួរក្បាលប្រើជាមួយ $O_2$ បង្កើត ATP ឡើងវិញ",
      "Simple glucose + water absorb rapidly through small intestine villi into blood for cellular ATP.",
      "គ្លុយកូសជាម៉ូលេគុលតូចរួចស្រេច ផ្តល់ថាមពលរហ័សជាងបាយ!",
    ),
  ],
  "les-g8-bio-u5-exam": [
    ex(
      "ex-g8bu5-1",
      "លំហាត់បញ្ចប់ថ្នាក់ទី ៨៖ សំយោគសមាសភាពជីវវិទ្យា",
      "Final Drill: Integrated Biology Review",
      "គណនាថាមពល ATP និងតុល្យភាព៖ ប្រសិនបើកោសិកាសាច់ដុំប្រើគ្លុយកូស 4 ម៉ូលេគុលដោយ **មាន O₂ (~38 ATP/គ្លុយកូស)** តើផលិតបានប្រហែលប៉ុន្មាន ATP?",
      "If muscle cells aerobically respire 4 glucose molecules (~38 ATP each), about how much ATP is generated?",
      "4 \\times 38\\text{ ATP}",
      [
        ["~152 ATP", "~152 ATP"],
        ["8 ATP", "8 ATP"],
        ["76 ATP", "76 ATP"],
        ["38 ATP", "38 ATP"],
      ],
      "**ជំហានទី ១៖** $4 \\times 38 = 152\\text{ ATP}$ (ធៀបនឹងដង្ហើមគ្មាន $O_2$ ដែលបានត្រឹម $4 \\times 2 = 8\\text{ ATP}$!)",
      "4 × 38 = ~152 ATP (compared to only 8 ATP anaerobically).",
      "ដង្ហើមមានអុកស៊ីសែនគឺជាប្រភពថាមពលចម្បងនៃភាវៈរស់ពហុកោសិកា!",
    ),
  ],
};

export function getG8BiologyInlinePractice(
  lessonId: string,
): PracticeExercise[] | null {
  return G8_BIOLOGY_PRACTICE_EXERCISES[lessonId] || null;
}
