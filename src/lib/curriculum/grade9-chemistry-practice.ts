// ==============================================================================
// ScienceKH — Grade 9 Chemistry Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 18 Grade 9 Chemistry Blocks, MoEYS)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G9_CHEMISTRY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: Periodic Table & Mole Foundations
  "les-g9-chem-07": chk(
    "chk-g9c-07",
    "ធាតុអុកស៊ីសែន O (Z = 8) មានអេឡិចត្រុង (2, 6) ។ តើវាស្ថិតនៅខួប និងក្រុមណាក្នុងតារាងខួប?",
    "Oxygen O (Z = 8) has shells (2, 6). Which period and group does it occupy?",
    [
      ["ខួបទី ២, ក្រុម VIA", "Period 2, Group VIA"],
      ["ខួបទី ៦, ក្រុម IIA", "Period 6, Group IIA"],
      ["ខួបទី ២, ក្រុម IIA", "Period 2, Group IIA"],
      ["ខួបទី ៣, ក្រុម VIA", "Period 3, Group VIA"],
    ],
    "មាន 2 ស្រទាប់ → ខួបទី 2; អេឡិចត្រុងក្រៅបំផុត 6 → ក្រុម VIA ។",
    "2 electron shells → Period 2; 6 valence electrons → Group VIA.",
  ),
  "les-g9-chem-08": chk(
    "chk-g9c-08",
    "តើហាឡូសែនណាមួយមានសកម្មភាពគីមី **ខ្លាំងបំផុត** ក្នុងក្រុម VIIA (F₂, Cl₂, Br₂, I₂)?",
    "Which halogen is the MOST chemically reactive in Group VIIA (F₂, Cl₂, Br₂, I₂)?",
    [
      ["ភ្លុយអរ F₂", "Fluorine F₂"],
      ["អ៊ីយ៉ូត I₂", "Iodine I₂"],
      ["ប្រូម Br₂", "Bromine Br₂"],
      ["ទាំង ៤ មានសកម្មភាពដូចគ្នា", "All four react identically"],
    ],
    "សកម្មភាពអលោហៈ VIIA កើនឡើងលើ (F នៅលើគេមានអេឡិចត្រូអវិជ្ជមានធំបំផុត) ។",
    "Halogen reactivity decreases down Group VIIA, making F₂ the most reactive.",
  ),
  "les-g9-chem-02": chk(
    "chk-g9c-02",
    "ឧស្ម័នអាម៉ូញាក់ NH₃ (M = 17 g/mol) ចំនួន 3.4 g មានមាឌប៉ុន្មានលីត្រនៅ STP?",
    "What STP volume does 3.4 g of NH₃ (M = 17 g/mol) occupy?",
    [
      ["4.48 L (0.2 mol)", "4.48 L (0.2 mol)"],
      ["2.24 L (0.1 mol)", "2.24 L (0.1 mol)"],
      ["11.2 L (0.5 mol)", "11.2 L (0.5 mol)"],
      ["22.4 L (1.0 mol)", "22.4 L (1.0 mol)"],
    ],
    "$n = 3.4 / 17 = 0.2\\text{ mol} \\implies V = 0.2 \\times 22.4 = 4.48\\text{ L}$ ។",
    "n = 3.4 / 17 = 0.2 mol → STP volume V = 0.2 × 22.4 = 4.48 L.",
  ),
  "les-g9-chem-u1-exam": chk(
    "chk-g9c-u1",
    "ធាតុ X នៅខួបទី ៣ ក្រុម IA ។ តើវាបង្កើតអុកស៊ីត និងអ៊ីយ៉ុងរូបមន្តយ៉ាងណា?",
    "Element X lies in Period 3, Group IA. What are its ion and oxide formula?",
    [
      ["X⁺ និង X₂O (ដូចជា Na⁺, Na₂O)", "X⁺ and X₂O (like Na⁺, Na₂O)"],
      ["X²⁺ និង XO", "X²⁺ and XO"],
      ["X⁻ និង X₂O", "X⁻ and X₂O"],
      ["X³⁺ និង X₂O₃", "X³⁺ and X₂O₃"],
    ],
    "ក្រុម IA មានវ៉ាឡង់ I បាត់ 1 e⁻ → X⁺ រីឯ O មានវ៉ាឡង់ II → អុកស៊ីត X₂O ។",
    "Group IA loses 1 e⁻ to form X⁺; paired with O²⁻ gives formula X₂O.",
  ),

  // Unit 2: Carbon, Oxygen, Hydrogen & Aqueous Solutions
  "les-g9-chem-09": chk(
    "chk-g9c-09",
    "ហេតុអ្វីធ្យូងសកម្ម (Activated Charcoal) ត្រូវប្រើក្នុងម៉ាស៊ីនចម្រោះទឹកស្អាត និងម៉ាស់ការពារឧស្ម័ន?",
    "Why is activated charcoal widely used in water purifiers and gas-mask filters?",
    [
      [
        "ព្រោះផ្ទៃរន្ធតូចៗម៉ដ្ឋមានផ្ទៃប៉ះធំសម្រាប់ **ស្រូបយក (Adsorb)** ក្លិន ពណ៌ និងជាតិពុល",
        "Its huge porous surface area strongly adsorbs odors, pigments, and toxins",
      ],
      [
        "ព្រោះវាបញ្ចេញឧស្ម័នពុល CO ចូលក្នុងទឹក",
        "Because it releases toxic CO into water",
      ],
      [
        "ព្រោះវារលាយក្នុងទឹកបង្កើតអាស៊ីត",
        "Because it dissolves into carbonic acid",
      ],
      [
        "ព្រោះវាមានគ្រីស្តាល់រឹងជាងពេជ្រ",
        "Because its crystals are harder than diamond",
      ],
    ],
    "រចនាសម្ព័ន្ធរន្ធតូចៗរបស់ធ្យូងសកម្មស្រូបចាប់ម៉ូលេគុលពណ៌ និងក្លិនបានល្អបំផុត ។",
    "Charcoal's microporous structure physically adsorbs dyes, odors, and impurities.",
  ),
  "les-g9-chem-10": chk(
    "chk-g9c-10",
    "ក្នុងមន្ទីរពិសោធន៍ តើឧស្ម័នអ៊ីដ្រូសែន H₂ ផលិតបានយ៉ាងងាយពីប្រតិកម្មណាមួយ?",
    "How is Hydrogen gas H₂ commonly generated in a Grade 9 chemistry lab?",
    [
      [
        "Zn + 2HCl → ZnCl₂ + H₂↑",
        "Zn + 2HCl → ZnCl₂ + H₂↑",
      ],
      [
        "Cu + 2HCl → CuCl₂ + H₂↑",
        "Cu + 2HCl → CuCl₂ + H₂↑",
      ],
      [
        "CaCO₃ + 2HCl → CaCl₂ + H₂O + H₂↑",
        "CaCO₃ + 2HCl → CaCl₂ + H₂O + H₂↑",
      ],
      [
        "2KClO₃ → 2KCl + 3H₂↑",
        "2KClO₃ → 2KCl + 3H₂↑",
      ],
    ],
    "ស័ង្កសី Zn នៅខាងឆ្វេង H ប្រតិកម្មជាមួយ HCl បញ្ចេញឧស្ម័ន H₂↑ ។",
    "Active zinc displaces hydrogen gas smoothly from dilute hydrochloric acid.",
  ),
  "les-g9-chem-06": chk(
    "chk-g9c-06",
    "ចង់បានសូលុយស្យុង NaCl 0.5 M មាឌ 200 mL ។ តើត្រូវប្រើអំបិល NaCl (M = 58.5 g/mol) ប៉ុន្មានក្រាម?",
    "How many grams of NaCl (M = 58.5 g/mol) make 200 mL of a 0.5 M solution?",
    [
      ["5.85 g", "5.85 g"],
      ["58.5 g", "58.5 g"],
      ["2.925 g", "2.925 g"],
      ["11.7 g", "11.7 g"],
    ],
    "$n = 0.5 \\times 0.2 = 0.1\\text{ mol} \\implies m = 0.1 \\times 58.5 = 5.85\\text{ g}$ ។",
    "n = 0.5 × 0.2 L = 0.1 mol → mass = 0.1 × 58.5 = 5.85 g.",
  ),
  "les-g9-chem-u2-exam": chk(
    "chk-g9c-u2",
    "ដុតកាបូនសុទ្ធ 6 g (M=12) ឱ្យឆេះសព្វជាមួយ O₂ លើស (C + O₂ → CO₂) ។ រកមាឌ CO₂ កកើតនៅ STP៖",
    "Complete combustion of 6 g carbon (M = 12) in excess O₂ gives what STP volume of CO₂?",
    [
      ["11.2 L", "11.2 L"],
      ["22.4 L", "22.4 L"],
      ["5.6 L", "5.6 L"],
      ["44.8 L", "44.8 L"],
    ],
    "$n(C) = 6/12 = 0.5\\text{ mol} = n(\\text{CO}_2) \\implies V = 0.5 \\times 22.4 = 11.2\\text{ L}$ ។",
    "0.5 mol C yields 0.5 mol CO₂ → 0.5 × 22.4 = 11.2 L.",
  ),

  // Unit 3: Oxides, Acids, Bases & Salts
  "les-g9-chem-11": chk(
    "chk-g9c-11",
    "អុកស៊ីតណាមួយជា **អុកស៊ីតអព្យាក្រឹត** (មិនប្រតិកម្មនឹងទឹក អាស៊ីត ឬបាសទេ)?",
    "Which oxide is classified as a neutral oxide (neither acidic nor basic)?",
    [
      ["CO និង NO", "CO and NO"],
      ["SO₂ និង P₂O₅", "SO₂ and P₂O₅"],
      ["Na₂O និង CaO", "Na₂O and CaO"],
      ["Al₂O₃ និង ZnO", "Al₂O₃ and ZnO"],
    ],
    "CO និង NO ជាអុកស៊ីតអព្យាក្រឹត; Al₂O₃, ZnO ជាអុកស៊ីតអំផូទែ ។",
    "CO and NO are neutral oxides (Al₂O₃ and ZnO are amphoteric).",
  ),
  "les-g9-chem-01": chk(
    "chk-g9c-01",
    "សូលុយស្យុងមួយប្រែក្រដាសលីតមុសខៀវទៅក្រហម និងមាន [H⁺] ខ្ពស់ ។ តើតម្លៃ pH អាចជាលេខណា?",
    "A solution turns blue litmus red and is rich in H⁺. Which pH could it have?",
    [
      ["pH = 2", "pH = 2"],
      ["pH = 7", "pH = 7"],
      ["pH = 9", "pH = 9"],
      ["pH = 13", "pH = 13"],
    ],
    "ប្តូរលីតមុសខៀវ → ក្រហមជាសញ្ញានៃអាស៊ីត (pH < 7) ។",
    "Turning blue litmus red proves acidity (pH < 7).",
  ),
  "les-g9-chem-12": chk(
    "chk-g9c-12",
    "ទឹកដោះគោម៉ាញ៉េស្យា $\\text{Mg(OH)}_2$ ប្រើក្នុងថ្នាំលេបបំបាត់ឈឺក្រពះ (លើសអាស៊ីត HCl) ។ រូបមន្តសមីការបន្សាបគឺ៖",
    "Milk of magnesia Mg(OH)₂ relieves excess stomach HCl. Choose the balanced neutralization equation:",
    [
      ["Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O", "Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O"],
      ["Mg(OH)₂ + HCl → MgCl + H₂O", "Mg(OH)₂ + HCl → MgCl + H₂O"],
      ["Mg(OH)₂ + 2HCl → MgO + Cl₂ + 2H₂", "Mg(OH)₂ + 2HCl → MgO + Cl₂ + 2H₂"],
      ["2Mg(OH)₂ + HCl → 2MgCl₂ + H₂O", "2Mg(OH)₂ + HCl → 2MgCl₂ + H₂O"],
    ],
    "$\\text{Mg}^{2+}$ ភ្ជាប់ $2\\text{Cl}^-$ បង្កើត $\\text{MgCl}_2$ និង $2\\text{OH}^- + 2H^+ \\to 2\\text{H}_2\\text{O}$ ។",
    "One Mg(OH)₂ unit neutralizes two HCl molecules to give MgCl₂ + 2H₂O.",
  ),
  "les-g9-chem-04": chk(
    "chk-g9c-04",
    "អត្រាកម្ម៖ ប្រើ KOH 0.4 M មាឌ 25 mL ដើម្បីបន្សាបសព្វ HNO₃ មាឌ 50 mL ។ រកកំហាប់ HNO₃៖",
    "Titration: 25 mL of 0.4 M KOH exactly neutralizes 50 mL of HNO₃. Find [HNO₃]:",
    [
      ["0.20 M", "0.20 M"],
      ["0.80 M", "0.80 M"],
      ["0.40 M", "0.40 M"],
      ["0.10 M", "0.10 M"],
    ],
    "$C_a V_a = C_b V_b \\implies C_a = \\frac{0.4 \\times 25}{50} = 0.20\\text{ M}$ ។",
    "1:1 equivalence: Ca = (0.4 × 25) / 50 = 0.20 M.",
  ),
  "les-g9-chem-01-p1": chk(
    "chk-g9c-01p1",
    "លាយ 100 mL HCl 1.0 M និង 100 mL NaOH 1.0 M ចូលគ្នា ។ តើល្បាយមានតម្លៃ pH ប៉ុន្មាន និងបង្កើត NaCl ប៉ុន្មានម៉ូល?",
    "Mix 100 mL 1.0 M HCl and 100 mL 1.0 M NaOH. Find final pH and moles of NaCl:",
    [
      ["pH = 7, n(NaCl) = 0.10 mol", "pH = 7, n(NaCl) = 0.10 mol"],
      ["pH < 7, n(NaCl) = 0.20 mol", "pH < 7, n(NaCl) = 0.20 mol"],
      ["pH > 7, n(NaCl) = 0.10 mol", "pH > 7, n(NaCl) = 0.10 mol"],
      ["pH = 7, n(NaCl) = 1.00 mol", "pH = 7, n(NaCl) = 1.00 mol"],
    ],
    "$n(\\text{HCl}) = n(\\text{NaOH}) = 0.10\\text{ mol}$ បន្សាបគ្នាស្មើគ្មានសល់ → pH = 7 និងបាន 0.10 mol NaCl ។",
    "Equal moles (0.10 mol each) neutralize completely to pH 7 and 0.10 mol NaCl.",
  ),
  "les-g9-chem-u3-exam": chk(
    "chk-g9c-u3",
    "តើគូភ្នាក់ងារណាបង្កើតកករស $\\text{BaSO}_4$ មិនរលាយក្នុងអាស៊ីត?",
    "Which reagent pair yields white acid-insoluble BaSO₄ precipitate?",
    [
      ["BaCl₂ និង Na₂SO₄", "BaCl₂ and Na₂SO₄"],
      ["NaCl និង AgNO₃", "NaCl and AgNO₃"],
      ["CaCl₂ និង NaOH", "CaCl₂ and NaOH"],
      ["KNO₃ និង HCl", "KNO₃ and HCl"],
    ],
    "$\\text{Ba}^{2+} + \\text{SO}_4^{2-} \\to \\text{BaSO}_4\\downarrow$ កករសប្រើសម្គាល់អ៊ីយ៉ុងស៊ុលផាត ។",
    "Ba²⁺ + SO₄²⁻ precipitates white BaSO₄.",
  ),

  // Unit 4: Metals, Redox & Brevet Capstone
  "les-g9-chem-03": chk(
    "chk-g9c-03",
    "ក្នុងជួរសកម្មភាព $\\text{Mg} > \\text{Zn} > \\text{Fe} > (\\text{H}) > \\text{Cu} > \\text{Ag}$ តើប្រតិកម្មណាមួយ **មិនកើតឡើង**?",
    "Using Mg > Zn > Fe > (H) > Cu > Ag, which reaction does NOT proceed?",
    [
      ["Ag + CuSO₄ →", "Ag + CuSO₄ →"],
      ["Zn + FeSO₄ →", "Zn + FeSO₄ →"],
      ["Mg + 2HCl →", "Mg + 2HCl →"],
      ["Fe + Cu(NO₃)₂ →", "Fe + Cu(NO₃)₂ →"],
    ],
    "ប្រាក់ Ag ខ្សោយជាងទង់ដែង Cu មិនអាចដេញ Cu ចេញពីសូលុយស្យុងអំបិលបានទេ ។",
    "Silver is less reactive than Copper, so Ag cannot displace Cu²⁺.",
  ),
  "les-g9-chem-05": chk(
    "chk-g9c-05",
    "ក្នុងប្រតិកម្ម $\\text{Mg} + \\text{Cl}_2 \\to \\text{MgCl}_2$ តើធាតុណារង **អុកស៊ីតកម្ម**?",
    "In Mg + Cl₂ → MgCl₂, which species undergoes OXIDATION?",
    [
      ["Mg (បាត់ 2 e⁻ ក្លាយជា Mg²⁺)", "Mg (loses 2 e⁻ to form Mg²⁺)"],
      ["Cl₂ (ចាប់ 2 e⁻ ក្លាយជា 2Cl⁻)", "Cl₂ (gains 2 e⁻ to form 2Cl⁻)"],
      ["Cl⁻", "Cl⁻"],
      ["ទាំង Mg និង Cl₂ បាត់អេឡិចត្រុង", "Both Mg and Cl₂ lose electrons"],
    ],
    "OIL RIG: $\\text{Mg} \\to \\text{Mg}^{2+} + 2e^-$ (បាត់បង់អេឡិចត្រុង = អុកស៊ីតកម្ម) ។",
    "Mg loses 2 electrons (Oxidation Is Loss) while Cl₂ gains them (reduction).",
  ),
  "les-g9-chem-03-p1": chk(
    "chk-g9c-03p1",
    "លោហៈ Fe ម៉ាស 5.6 g (M = 56) រលាយអស់ក្នុង HCl លើស (Fe + 2HCl → FeCl₂ + H₂↑) ។ រកមាឌ H₂ នៅ STP៖",
    "5.6 g of Fe (M = 56) dissolves in excess HCl. Find STP volume of H₂:",
    [
      ["2.24 L", "2.24 L"],
      ["4.48 L", "4.48 L"],
      ["1.12 L", "1.12 L"],
      ["11.2 L", "11.2 L"],
    ],
    "$n(\\text{Fe}) = 5.6 / 56 = 0.1\\text{ mol} = n(\\text{H}_2) \\implies V = 2.24\\text{ L}$ ។",
    "0.1 mol Fe releases 0.1 mol H₂ = 2.24 L at STP.",
  ),
  "les-g9-chem-u4-exam": chk(
    "chk-g9c-u4",
    "សំណល់អង្គធាតុរឹងដែលនៅសល់ក្រោយដាក់ល្បាយម្សៅ (Fe + Cu + Al) ក្នុង HCl លើសគឺជាអ្វី?",
    "Adding a powder mixture of (Fe + Cu + Al) to excess HCl leaves what insoluble metal solid?",
    [
      ["ទង់ដែង Cu តែមួយ", "Only Copper (Cu)"],
      ["ដែក Fe និងទង់ដែង Cu", "Both Fe and Cu"],
      ["អាលុយមីញ៉ូម Al តែមួយ", "Only Aluminum (Al)"],
      ["គ្មានសល់អ្វីទាំងអស់", "Nothing remains undissolved"],
    ],
    "Al និង Fe នៅខាងឆ្វេង H រលាយអស់ក្នុង HCl នៅសល់តែ Cu នៅខាងស្តាំ H ។",
    "Al and Fe (> H) dissolve in HCl; only unreactive Cu (< H) stays solid.",
  ),
};

const RAW_G9_CHEMISTRY_EXERCISES: Record<string, PracticeExercise[]> = {
  // Unit 1: Periodic Table & Mole Foundations
  "les-g9-chem-07": [
    ex(
      "ex-g9c-07-1",
      "សន្និដ្ឋានខួប ក្រុម និងរូបមន្តសមាសធាតុពី Z",
      "Deducing Formula from Periodic Position",
      "ធាតុ A មានអេឡិចត្រុង (2, 8, 2) ប្រតិកម្មជាមួយធាតុ B មានអេឡិចត្រុង (2, 7) ។ កំណត់ទីតាំង A, B និងរូបមន្តសមាសធាតុអ៊ីយ៉ុង៖",
      "Element A has shells (2, 8, 2) and B has shells (2, 7). Find their positions and resulting ionic compound:",
      "\\text{A}^{2+} + 2\\text{B}^- \\to \\text{AB}_2",
      [
        ["A នៅខួប ៣ ក្រុម IIA; B នៅខួប ២ ក្រុម VIIA → រូបមន្ត AB₂", "A: Period 3 IIA; B: Period 2 VIIA → formula AB₂"],
        ["A នៅខួប ២ ក្រុម IIIA; B នៅខួប ៧ ក្រុម IIA → A₂B", "A: Period 2 IIIA; B: Period 7 IIA → A₂B"],
        ["A និង B ទាំងពីរជាឧស្ម័នកម្រ VIIIA", "Both A and B are noble gases"],
        ["រូបមន្តសមាសធាតុគឺ AB", "Compound formula is AB"],
      ],
      "A(2,8,2) = Mg (ខួប 3, IIA → វ៉ាឡង់ 2⁺); B(2,7) = F (ខួប 2, VIIA → វ៉ាឡង់ 1⁻) → ឆ្លាស់វ៉ាឡង់បាន AB₂ (MgF₂) ។",
      "A (IIA) forms +2 ions; B (VIIA) forms -1 ions → criss-crossing valences yields AB₂.",
      "រាប់លេខស្រទាប់រក *ខួប* រាប់លេខចុងក្រោយរក *ក្រុម A*!",
    ),
  ],
  "les-g9-chem-08": [
    ex(
      "ex-g9c-08-1",
      "គណនាប្រតិកម្មលោហៈអាល់កាឡាំង K នឹងទឹក",
      "Potassium + Water Stoichiometry",
      "ដាក់ប៉ូតាស្យូម K ចំនួន 7.8 g (M = 39 g/mol) ក្នុងទឹកលើស (2K + 2H₂O → 2KOH + H₂↑) ។ រកមាឌ H₂ នៅ STP និងម៉ាសបាស KOH (M = 56)៖",
      "7.8 g of K (M = 39) reacts completely in water (2K + 2H₂O → 2KOH + H₂↑). Find STP H₂ volume and KOH mass (M = 56):",
      "n(\\text{H}_2) = \\frac{1}{2} n(\\text{K}),\\ n(\\text{KOH}) = n(\\text{K})",
      [
        ["V(H₂) = 2.24 L, m(KOH) = 11.2 g", "V(H₂) = 2.24 L, m(KOH) = 11.2 g"],
        ["V(H₂) = 4.48 L, m(KOH) = 11.2 g", "V(H₂) = 4.48 L, m(KOH) = 11.2 g"],
        ["V(H₂) = 2.24 L, m(KOH) = 5.6 g", "V(H₂) = 2.24 L, m(KOH) = 5.6 g"],
        ["V(H₂) = 1.12 L, m(KOH) = 22.4 g", "V(H₂) = 1.12 L, m(KOH) = 22.4 g"],
      ],
      "$n(\\text{K}) = 7.8 / 39 = 0.2\\text{ mol} \\implies n(\\text{H}_2) = 0.1\\text{ mol} \\to 2.24\\text{ L}$; $n(\\text{KOH}) = 0.2\\text{ mol} \\to 0.2 \\times 56 = 11.2\\text{ g}$ ។",
      "n(K) = 0.2 mol → n(H₂) = 0.1 mol (2.24 L) and n(KOH) = 0.2 mol (11.2 g).",
      "ប្រយ័ត្នមេគុណ 2 : 1 រវាងលោហៈអាល់កាឡាំង ($+1$) និង $\\text{H}_2$!",
    ),
  ],
  "les-g9-chem-02": [
    ex(
      "ex-g9c-02-1",
      "បំប្លែង 3 រូបមន្តម៉ូលគន្លឹះ (g, L, ភាគល្អិត)",
      "Three-Way Mole Conversion Drill",
      "ដបមួយផ្ទុកឧស្ម័ន $\\text{SO}_2$ ($M = 64\\text{ g/mol}$) មាឌ $5.6\\text{ L}$ នៅ STP ។ គណនាម៉ាស $m$ និងចំនួនម៉ូលេគុល $N$៖",
      "A flask holds 5.6 L of SO₂ (M = 64 g/mol) at STP. Find mass m and molecule count N:",
      "n = \\frac{V}{22.4} = \\frac{m}{M} = \\frac{N}{N_A}",
      [
        ["m = 16 g, N = 1.5055 × 10²³", "m = 16 g, N = 1.5055 × 10²³"],
        ["m = 32 g, N = 3.011 × 10²³", "m = 32 g, N = 3.011 × 10²³"],
        ["m = 8 g, N = 6.022 × 10²³", "m = 8 g, N = 6.022 × 10²³"],
        ["m = 16 g, N = 6.022 × 10²²", "m = 16 g, N = 6.022 × 10²²"],
      ],
      "$n = 5.6 / 22.4 = 0.25\\text{ mol} \\implies m = 0.25 \\times 64 = 16\\text{ g}$, $N = 0.25 \\times 6.022\\times 10^{23} = 1.5055\\times 10^{23}$ ម៉ូលេគុល ។",
      "n = 5.6 / 22.4 = 0.25 mol → m = 16 g and N = 1.5055 × 10²³ molecules.",
      "តែងតែរក *ចំនួនម៉ូល $n$* ជាស្ពានកណ្តាលមុនបម្លែងទៅម៉ាស ឬចំនួនភាគល្អិត!",
    ),
  ],
  "les-g9-chem-u1-exam": [
    ex(
      "ex-g9c-u1-1",
      "វិញ្ញាសាសំយោគជំពូក ១ ៖ ម៉ូលល្បាយឧស្ម័ន",
      "Unit 1 Capstone: Gas Mixture Stoichiometry",
      "ល្បាយឧស្ម័នមាន $0.3\\text{ mol O}_2$ ($M=32$) និង $0.2\\text{ mol N}_2$ ($M=28$) នៅ STP ។ គណនាមាឌសរុប និងម៉ាសសរុបនៃល្បាយ៖",
      "A gas mixture contains 0.3 mol O₂ (M=32) and 0.2 mol N₂ (M=28) at STP. Find total volume and total mass:",
      "V_{\\text{total}} = (n_1 + n_2) \\cdot 22.4",
      [
        ["V = 11.2 L, m = 15.2 g", "V = 11.2 L, m = 15.2 g"],
        ["V = 6.72 L, m = 14.0 g", "V = 6.72 L, m = 14.0 g"],
        ["V = 22.4 L, m = 60.0 g", "V = 22.4 L, m = 60.0 g"],
        ["V = 11.2 L, m = 12.0 g", "V = 11.2 L, m = 12.0 g"],
      ],
      "$n_{\\text{សរុប}} = 0.3 + 0.2 = 0.5\\text{ mol} \\implies V = 0.5 \\times 22.4 = 11.2\\text{ L}$; $m = (0.3\\times 32) + (0.2\\times 28) = 9.6 + 5.6 = 15.2\\text{ g}$ ។",
      "n_total = 0.5 mol → V = 11.2 L; m = 9.6 + 5.6 = 15.2 g.",
      "មាឌឧស្ម័ន STP បូកម៉ូលសរុបគុណ 22.4 ចំណែកម៉ាសគណនាមួយមុខៗតាម $M$ រៀងខ្លួន!",
    ),
  ],

  // Unit 2: Carbon, Oxygen, Hydrogen & Aqueous Solutions
  "les-g9-chem-09": [
    ex(
      "ex-g9c-09-1",
      "ប្រតិកម្មធ្យូងរេដុក CuO និងតេស្ត CO₂",
      "Carbon Reduction of Copper Oxide",
      "ដុតម្សៅ CuO 16 g ($M=80$) ជាមួយកាបូន C លើស ($2\\text{CuO} + \\text{C} \\to 2\\text{Cu} + \\text{CO}_2\\uparrow$) ។ រកម៉ាស Cu កកើត ($M=64$) និងមាឌ CO₂ (STP)៖",
      "16 g CuO (M=80) reacts completely with excess carbon (2CuO + C → 2Cu + CO₂). Find Cu mass (M=64) and STP CO₂ volume:",
      "n(\\text{Cu}) = n(\\text{CuO}),\\ n(\\text{CO}_2) = \\frac{1}{2} n(\\text{CuO})",
      [
        ["m(Cu) = 12.8 g, V(CO₂) = 2.24 L", "m(Cu) = 12.8 g, V(CO₂) = 2.24 L"],
        ["m(Cu) = 6.4 g, V(CO₂) = 4.48 L", "m(Cu) = 6.4 g, V(CO₂) = 4.48 L"],
        ["m(Cu) = 12.8 g, V(CO₂) = 4.48 L", "m(Cu) = 12.8 g, V(CO₂) = 4.48 L"],
        ["m(Cu) = 16.0 g, V(CO₂) = 2.24 L", "m(Cu) = 16.0 g, V(CO₂) = 2.24 L"],
      ],
      "$n(\\text{CuO}) = 16/80 = 0.2\\text{ mol} \\implies n(\\text{Cu}) = 0.2 \\to m = 12.8\\text{ g}$; $n(\\text{CO}_2) = 0.1\\text{ mol} \\to 2.24\\text{ L}$ ។",
      "n(CuO) = 0.2 mol → 0.2 mol Cu (12.8 g) and 0.1 mol CO₂ (2.24 L).",
      "ពិនិត្យមេគុណ $2\\text{CuO} : 1\\text{CO}_2$ មុនរកមាឌឧស្ម័ន!",
    ),
  ],
  "les-g9-chem-10": [
    ex(
      "ex-g9c-10-1",
      "គណនា O₂ ផលិតពីដុតបំបែក KClO₃",
      "Lab Oxygen Yield from KClO₃",
      "ដុតបំបែកប៉ូតាស្យូមក្លរ៉ាត $2\\text{KClO}_3 \\xrightarrow{\\text{MnO}_2} 2\\text{KCl} + 3\\text{O}_2\\uparrow$ ចំនួន $24.5\\text{ g}$ ($M(\\text{KClO}_3) = 122.5\\text{ g/mol}$) ។ រកមាឌ O₂ នៅ STP៖",
      "Decomposing 24.5 g KClO₃ (M = 122.5) via 2KClO₃ → 2KCl + 3O₂↑ gives what STP O₂ volume?",
      "n(\\text{O}_2) = \\frac{3}{2} n(\\text{KClO}_3)",
      [
        ["6.72 L (0.3 mol)", "6.72 L (0.3 mol)"],
        ["4.48 L (0.2 mol)", "4.48 L (0.2 mol)"],
        ["2.99 L", "2.99 L"],
        ["13.44 L (0.6 mol)", "13.44 L (0.6 mol)"],
      ],
      "$n(\\text{KClO}_3) = 24.5 / 122.5 = 0.2\\text{ mol} \\implies n(\\text{O}_2) = \\frac{3}{2}(0.2) = 0.3\\text{ mol} \\implies V = 0.3 \\times 22.4 = 6.72\\text{ L}$ ។",
      "n(KClO₃) = 0.2 mol → n(O₂) = 0.3 mol → V = 6.72 L.",
      "ប្រើផលធៀបសមីការ 2 : 3 ឱ្យត្រឹមត្រូវ!",
    ),
  ],
  "les-g9-chem-06": [
    ex(
      "ex-g9c-06-1",
      "គណនាកំហាប់ម៉ូល និងការពង្រាវសូលុយស្យុង",
      "Molarity & Dilution Calculation",
      "រំលាយ $\\text{H}_2\\text{SO}_4$ ចំនួន $4.9\\text{ g}$ ($M=98$) ទៅជាសូលុយស្យុង $250\\text{ mL}$ រួចថែមទឹកឱ្យឡើងមាឌសរុប $1\\text{ L}$ ។ រកកំហាប់ដើម $C_1$ និងកំហាប់ថ្មី $C_2$៖",
      "4.9 g H₂SO₄ (M = 98) is dissolved to 250 mL, then diluted to 1.0 L total. Find initial C₁ and diluted C₂:",
      "C_1 = \\frac{n}{V_1},\\ C_1 V_1 = C_2 V_2",
      [
        ["C₁ = 0.20 M, C₂ = 0.05 M", "C₁ = 0.20 M, C₂ = 0.05 M"],
        ["C₁ = 0.05 M, C₂ = 0.20 M", "C₁ = 0.05 M, C₂ = 0.20 M"],
        ["C₁ = 0.40 M, C₂ = 0.10 M", "C₁ = 0.40 M, C₂ = 0.10 M"],
        ["C₁ = 0.20 M, C₂ = 0.20 M", "C₁ = 0.20 M, C₂ = 0.20 M"],
      ],
      "$n = 4.9 / 98 = 0.05\\text{ mol}$; $C_1 = 0.05 / 0.25 = 0.20\\text{ M}$; ពង្រាវទៅ 1 L $\\implies C_2 = 0.05 / 1 = 0.05\\text{ M}$ ។",
      "n = 0.05 mol; C₁ = 0.05 / 0.25 L = 0.20 M; diluted to 1 L → C₂ = 0.05 M.",
      "មាឌកើនពី 0.25 L ទៅ 1.0 L (4 ដង) → កំហាប់ចុះ 4 ដង!",
    ),
  ],
  "les-g9-chem-u2-exam": [
    ex(
      "ex-g9c-u2-1",
      "វិញ្ញាសាជំពូក ២ ៖ លាយសូលុយស្យុង + ប្រតិកម្ម",
      "Unit 2 Capstone: Dilution & Gas Evolution",
      "លាយ 150 mL KOH 2.0 M និង 250 mL KOH 0.4 M ចូលគ្នា ។ គណនាកំហាប់ម៉ូលល្បាយថ្មី៖",
      "150 mL of 2.0 M KOH is mixed with 250 mL of 0.4 M KOH. Find the final mixture molarity:",
      "C = \\frac{C_1 V_1 + C_2 V_2}{V_1 + V_2}",
      [
        ["1.0 M", "1.0 M"],
        ["1.2 M", "1.2 M"],
        ["2.4 M", "2.4 M"],
        ["0.8 M", "0.8 M"],
      ],
      "$n = (2.0\\times 0.15) + (0.4\\times 0.25) = 0.30 + 0.10 = 0.40\\text{ mol}$; $V = 0.40\\text{ L} \\implies C = 0.40 / 0.40 = 1.0\\text{ M}$ ។",
      "n_total = 0.30 + 0.10 = 0.40 mol; V_total = 0.40 L → C = 1.0 M.",
      "បូកម៉ូលធាតុរលាយមុន ចែកនឹងមាឌសរុប!",
    ),
  ],

  // Unit 3: Oxides, Acids, Bases & Salts
  "les-g9-chem-11": [
    ex(
      "ex-g9c-11-1",
      "កំណត់មាឌទឹកកំបោរទទួល CO₂ នៃដង្ហើម",
      "Acidic Oxide CO₂ Capture Calculation",
      "បង្ហូរឧស្ម័ន $\\text{CO}_2$ 1.12 L (STP) ចូលសូលុយស្យុង $\\text{NaOH}$ 0.5 M ដើម្បីបង្កើតអំបិលណឺត ($\\text{CO}_2 + 2\\text{NaOH} \\to \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O}$) ។ រកមាឌ NaOH អប្បបរមា៖",
      "1.12 L CO₂ (STP) reacts with 0.5 M NaOH via CO₂ + 2NaOH → Na₂CO₃ + H₂O. Find minimum NaOH volume:",
      "n(\\text{NaOH}) = 2 \\cdot n(\\text{CO}_2),\\ V = \\frac{n}{C}",
      [
        ["200 mL (0.20 L)", "200 mL (0.20 L)"],
        ["100 mL (0.10 L)", "100 mL (0.10 L)"],
        ["50 mL (0.05 L)", "50 mL (0.05 L)"],
        ["400 mL (0.40 L)", "400 mL (0.40 L)"],
      ],
      "$n(\\text{CO}_2) = 1.12 / 22.4 = 0.05\\text{ mol} \\implies n(\\text{NaOH}) = 2 \\times 0.05 = 0.10\\text{ mol} \\implies V = 0.10 / 0.5 = 0.20\\text{ L} = 200\\text{ mL}$ ។",
      "n(CO₂) = 0.05 mol → needs 0.10 mol NaOH → V = 0.10 / 0.5 = 200 mL.",
      "អុកស៊ីតអាស៊ីត + បាស ក៏ជាប្រតិកម្មបន្សាបត្រូវការមេគុណ 2 NaOH!",
    ),
  ],
  "les-g9-chem-01": [
    ex(
      "ex-g9c-01-1",
      "កំណត់ pH ក្រោយពង្រាវអាស៊ីត ១០ ដង",
      "10× Acid Dilution & pH Shift",
      "សូលុយស្យុង HCl មាន $[H^+] = 0.01\\text{ M}$ (pH = 2) ។ ពង្រាវមាឌពី 10 mL ទៅ 1000 mL (១០០ ដង) ។ រក $[H^+]$ និង pH ថ្មី៖",
      "An HCl solution at [H⁺] = 0.01 M (pH = 2) is diluted 100-fold (10 mL to 1000 mL). Find new [H⁺] and pH:",
      "\\text{pH} = -\\log_{10}[H^+]",
      [
        ["[H⁺] = 10⁻⁴ M, pH = 4", "[H⁺] = 10⁻⁴ M, pH = 4"],
        ["[H⁺] = 10⁻⁴ M, pH = 0.02", "[H⁺] = 10⁻⁴ M, pH = 0.02"],
        ["[H⁺] = 10⁻² M, pH = 200", "[H⁺] = 10⁻² M, pH = 200"],
        ["[H⁺] = 10⁻³ M, pH = 3", "[H⁺] = 10⁻³ M, pH = 3"],
      ],
      "ពង្រាវ 100 ដង ($10^2$) បន្ថយ $[H^+]$ ពី $10^{-2}$ ទៅ $10^{-4}\\text{ M} \\implies \\text{pH} = 4$ ។",
      "100× dilution lowers [H⁺] from 10⁻² to 10⁻⁴ M, increasing pH by 2 units from 2 to 4.",
      "ពង្រាវអាស៊ីត 10 ដង = pH កើន +1 ខ្នាត; 100 ដង = +2 ខ្នាត!",
    ),
  ],
  "les-g9-chem-12": [
    ex(
      "ex-g9c-12-1",
      "ដុតបំបែកបាសមិនរលាយ និងកំណត់ផលិតផល",
      "Thermal Dehydration of Fe(OH)₃",
      "កករពណ៌ត្នោតក្រហម $\\text{Fe(OH)}_3$ ចំនួន $21.4\\text{ g}$ ($M = 107$) ដុតបំបែកសព្វ ($2\\text{Fe(OH)}_3 \\to \\text{Fe}_2\\text{O}_3 + 3\\text{H}_2\\text{O}$) ។ រកម៉ាសអុកស៊ីត $\\text{Fe}_2\\text{O}_3$ ($M = 160$)៖",
      "Heating 21.4 g brown Fe(OH)₃ precipitate (M = 107) yields Fe₂O₃ (M = 160) via 2Fe(OH)₃ → Fe₂O₃ + 3H₂O. Find Fe₂O₃ mass:",
      "n(\\text{Fe}_2\\text{O}_3) = \\frac{1}{2} n(\\text{Fe(OH)}_3)",
      [
        ["16 g", "16 g"],
        ["32 g", "32 g"],
        ["8 g", "8 g"],
        ["10.7 g", "10.7 g"],
      ],
      "$n(\\text{Fe(OH)}_3) = 21.4 / 107 = 0.2\\text{ mol} \\implies n(\\text{Fe}_2\\text{O}_3) = 0.1\\text{ mol} \\implies m = 0.1 \\times 160 = 16\\text{ g}$ ។",
      "0.2 mol Fe(OH)₃ decomposes into 0.1 mol Fe₂O₃ → 16 g.",
      "ពិនិត្យសន្ទស្សន៍ ២ អាតូមដែកក្នុង $\\text{Fe}_2\\text{O}_3$!",
    ),
  ],
  "les-g9-chem-04": [
    ex(
      "ex-g9c-04-1",
      "គណនាអត្រាកម្មឌីអាស៊ីត និងម៉ាសអំបិល",
      "Titration & Salt Mass Crystallization",
      "ប្រើ $200\\text{ mL}$ HCl 1.0 M បន្សាបជាមួយបាស $\\text{Ba(OH)}_2$ 0.5 M ។ រកមាឌ $\\text{Ba(OH)}_2$ ត្រូវប្រើ និងម៉ូលអំបិល $\\text{BaCl}_2$ កកើត៖",
      "200 mL of 1.0 M HCl is neutralized by 0.5 M Ba(OH)₂ (2HCl + Ba(OH)₂ → BaCl₂ + 2H₂O). Find Ba(OH)₂ volume and BaCl₂ moles:",
      "n(\\text{Ba(OH)}_2) = n(\\text{BaCl}_2) = \\frac{1}{2} n(\\text{HCl})",
      [
        ["V = 200 mL, n(BaCl₂) = 0.10 mol", "V = 200 mL, n(BaCl₂) = 0.10 mol"],
        ["V = 400 mL, n(BaCl₂) = 0.20 mol", "V = 400 mL, n(BaCl₂) = 0.20 mol"],
        ["V = 100 mL, n(BaCl₂) = 0.10 mol", "V = 100 mL, n(BaCl₂) = 0.10 mol"],
        ["V = 200 mL, n(BaCl₂) = 0.20 mol", "V = 200 mL, n(BaCl₂) = 0.20 mol"],
      ],
      "$n(\\text{HCl}) = 0.20\\text{ mol} \\implies n(\\text{Ba(OH)}_2) = 0.10\\text{ mol} \\implies V = 0.10/0.5 = 0.20\\text{ L} = 200\\text{ mL}$; $n(\\text{BaCl}_2) = 0.10\\text{ mol}$ ។",
      "0.20 mol HCl needs 0.10 mol Ba(OH)₂ (200 mL of 0.5 M) and produces 0.10 mol BaCl₂.",
      "១ ម៉ូល $\\text{Ba(OH)}_2$ ផ្ទុក ២ ម៉ូល $OH^-$!",
    ),
  ],
  "les-g9-chem-01-p1": [
    ex(
      "ex-g9c-01p1-1",
      "ស្តូយ៉ូម៉ែត្រីបង្កើតកករអំបិល + រកធាតុលើស",
      "Precipitation Limiting Reagent Drill",
      "លាយ $100\\text{ mL BaCl}_2$ 1.0 M ($0.10\\text{ mol}$) ជាមួយ $150\\text{ mL Na}_2\\text{SO}_4$ 1.0 M ($0.15\\text{ mol}$) ។ រកម៉ាសកករ $\\text{BaSO}_4$ ($M=233$) និងធាតុនៅសល់៖",
      "Mix 100 mL 1.0 M BaCl₂ (0.10 mol) with 150 mL 1.0 M Na₂SO₄ (0.15 mol). Find BaSO₄ mass (M=233) and excess left:",
      "\\text{BaCl}_2 + \\text{Na}_2\\text{SO}_4 \\to \\text{BaSO}_4\\downarrow + 2\\text{NaCl}",
      [
        ["23.3 g BaSO₄; សល់ Na₂SO₄ 0.05 mol", "23.3 g BaSO₄; 0.05 mol Na₂SO₄ excess"],
        ["34.95 g BaSO₄; គ្មានធាតុសល់", "34.95 g BaSO₄; zero excess"],
        ["23.3 g BaSO₄; សល់ BaCl₂ 0.05 mol", "23.3 g BaSO₄; 0.05 mol BaCl₂ excess"],
        ["11.65 g BaSO₄; សល់ Na₂SO₄ 0.10 mol", "11.65 g BaSO₄; 0.10 mol Na₂SO₄ excess"],
      ],
      "ប្រតិកម្ម 1:1 ធ្វើឱ្យ $\\text{BaCl}_2$ អស់មុន ($0.10\\text{ mol}$) $\\implies m(\\text{BaSO}_4) = 0.10 \\times 233 = 23.3\\text{ g}$, សល់ $\\text{Na}_2\\text{SO}_4 = 0.15 - 0.10 = 0.05\\text{ mol}$ ។",
      "1:1 reaction limits at 0.10 mol BaCl₂ → 23.3 g BaSO₄ precipitate and 0.05 mol Na₂SO₄ excess.",
      "ផលិតផលកកើតតាម *ធាតុអស់មុន* ជានិច្ច!",
    ),
  ],
  "les-g9-chem-u3-exam": [
    ex(
      "ex-g9c-u3-1",
      "វិញ្ញាសាជំពូក ៣ ៖ សម្គាល់និងគណនាអំបិល",
      "Unit 3 Exam: Multi-Reaction Salt Yield",
      "បង្ហូរឧស្ម័ន $\\text{CO}_2$ ចេញពីប្រតិកម្ម $\\text{CaCO}_3$ លើស + HCl 1.0 M មាឌ $200\\text{ mL}$ ចូលទឹកកំបោរថ្លា $\\text{Ca(OH)}_2$ លើស ។ រកម៉ាសកករស $\\text{CaCO}_3$ ថ្មី ($M=100$)៖",
      "CO₂ released from 200 mL of 1.0 M HCl + excess CaCO₃ is bubbled into excess Ca(OH)₂. Find new CaCO₃ precipitate mass (M = 100):",
      "2\\text{HCl} \\to 1\\text{CO}_2 \\to 1\\text{CaCO}_3",
      [
        ["10 g (0.1 mol)", "10 g (0.1 mol)"],
        ["20 g (0.2 mol)", "20 g (0.2 mol)"],
        ["5 g (0.05 mol)", "5 g (0.05 mol)"],
        ["40 g (0.4 mol)", "40 g (0.4 mol)"],
      ],
      "$n(\\text{HCl}) = 1.0 \\times 0.2 = 0.2\\text{ mol} \\implies n(\\text{CO}_2) = 0.1\\text{ mol} \\implies n(\\text{CaCO}_3) = 0.1\\text{ mol} \\to 10\\text{ g}$ ។",
      "0.2 mol HCl generates 0.1 mol CO₂, forming 0.1 mol CaCO₃ = 10 g.",
      "ប្រតិកម្ម $\\text{CaCO}_3 + 2\\text{HCl}$ ផ្តល់ $\\text{CO}_2$ ស្មើពាក់កណ្តាលម៉ូល HCl!",
    ),
  ],

  // Unit 4: Metals, Redox & Brevet Capstone
  "les-g9-chem-03": [
    ex(
      "ex-g9c-03-1",
      "ប្រៀបធៀបសកម្មភាពលោហៈតាមអត្រាកម្ម H₂",
      "Comparing H₂ Evolution per Gram Metal",
      "យក Mg 2.4 g ($M=24$) និង Fe 5.6 g ($M=56$) ដាក់ក្នុង HCl លើសរៀងខ្លួន ។ ប្រៀបធៀបមាឌឧស្ម័ន $\\text{H}_2$ (STP) ដែលចេញពីលោហៈទាំងពីរ៖",
      "2.4 g Mg (M = 24) and 5.6 g Fe (M = 56) dissolve separately in excess HCl. Compare STP H₂ volumes:",
      "\\text{M} + 2\\text{HCl} \\to \\text{MCl}_2 + \\text{H}_2\\uparrow",
      [
        ["ស្មើគ្នា (ទាំងពីរចេញ 2.24 L = 0.1 mol)", "Equal (both yield 2.24 L = 0.1 mol)"],
        ["Fe ចេញច្រើនជាង ២ ដង", "Fe releases twice as much"],
        ["Mg ចេញច្រើនជាង ២ ដង", "Mg releases twice as much"],
        ["Fe មិនចេញ H₂ ទេ", "Fe releases zero H₂"],
      ],
      "$n(\\text{Mg}) = 2.4/24 = 0.1\\text{ mol}$, $n(\\text{Fe}) = 5.6/56 = 0.1\\text{ mol}$ ហើយទាំងពីរមានវ៉ាឡង់ II ដូច្នេះសុទ្ធតែចេញ $0.1\\text{ mol H}_2 = 2.24\\text{ L}$ ។",
      "Both equal 0.1 mol of divalent metal (+2), producing identical 0.1 mol H₂ (2.24 L).",
      "ពិនិត្យ *ម៉ូល* និង *វ៉ាឡង់* លោហៈ មុនប្រៀបធៀបមាឌ $\\text{H}_2$!",
    ),
  ],
  "les-g9-chem-05": [
    ex(
      "ex-g9c-05-1",
      "ថ្លឹងរេដុក និងរាប់ចំនួនអេឡិចត្រុងផ្ទេរ",
      "Counting Electrons in Thermite Redox",
      "ក្នុងប្រតិកម្មទែមីតផ្សារផ្លូវដែក $2\\text{Al} + \\text{Fe}_2\\text{O}_3 \\xrightarrow{\\Delta} \\text{Al}_2\\text{O}_3 + 2\\text{Fe}$ តើ $2\\text{ mol Al}$ បោះបង់អេឡិចត្រុងសរុបប៉ុន្មានម៉ូល ហើយធាតុណាជាអុកស៊ីតករ?",
      "In thermite welding 2Al + Fe₂O₃ → Al₂O₃ + 2Fe, how many moles of electrons do 2 mol Al transfer, and which is the oxidizing agent?",
      "\\text{Al} \\to \\text{Al}^{3+} + 3e^-",
      [
        ["ផ្ទេរ 6 mol e⁻; Fe₂O₃ ជាអុកស៊ីតករ", "6 mol e⁻ transferred; Fe₂O₃ is oxidizing agent"],
        ["ផ្ទេរ 3 mol e⁻; Al ជាអុកស៊ីតករ", "3 mol e⁻ transferred; Al is oxidizing agent"],
        ["ផ្ទេរ 2 mol e⁻; Al₂O₃ ជាអុកស៊ីតករ", "2 mol e⁻ transferred; Al₂O₃ is oxidizing agent"],
        ["ផ្ទេរ 6 mol e⁻; Al ជាអុកស៊ីតករ", "6 mol e⁻ transferred; Al is oxidizing agent"],
      ],
      "$1\\text{ Al} \\to \\text{Al}^{3+} + 3e^- \\implies 2\\text{ mol Al}$ បោះបង់ $6\\text{ mol } e^-$ (ជារេដុករ); $\\text{Fe}_2\\text{O}_3$ ចាប់ $6e^-$ ជាអុកស៊ីតករ ។",
      "Each Al loses 3 e⁻ → 2 mol Al loses 6 mol e⁻ to reduce Fe³⁺ in Fe₂O₃ (oxidizing agent).",
      "រេដុករជាធាតុបោះបង់អេឡិចត្រុង ($\\text{Al}$); អុកស៊ីតករជាធាតុចាប់អេឡិចត្រុង ($\\text{Fe}_2\\text{O}_3$)!",
    ),
  ],
  "les-g9-chem-03-p1": [
    ex(
      "ex-g9c-03p1-1",
      "លំហាត់បន្ទះទង់ដែងក្នុង AgNO₃",
      "Copper Strip Mass Gain in AgNO₃",
      "ដាក់បន្ទះ Cu ក្នុង $\\text{AgNO}_3$ ($\\text{Cu} + 2\\text{AgNO}_3 \\to \\text{Cu(NO}_3)_2 + 2\\text{Ag}\\downarrow$) ។ បើ Cu រលាយ $0.05\\text{ mol}$ ($M(\\text{Cu})=64, M(\\text{Ag})=108$) តើបន្ទះលោហៈកើនម៉ាសប៉ុន្មានក្រាម?",
      "0.05 mol Cu reacts in AgNO₃ (Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓; Cu=64, Ag=108). Find net strip mass gain:",
      "\\Delta m = m_{\\text{Ag តោង}} - m_{\\text{Cu រលាយ}}",
      [
        ["+7.6 g", "+7.6 g"],
        ["+2.2 g", "+2.2 g"],
        ["+10.8 g", "+10.8 g"],
        ["+3.2 g", "+3.2 g"],
      ],
      "$n(\\text{Ag}) = 2 \\times 0.05 = 0.10\\text{ mol} \\to 10.8\\text{ g}$; $m(\\text{Cu រលាយ}) = 0.05 \\times 64 = 3.2\\text{ g} \\implies \\Delta m = 10.8 - 3.2 = +7.6\\text{ g}$ ។",
      "0.10 mol Ag deposits (10.8 g) while 0.05 mol Cu dissolves (3.2 g) → +7.6 g gain.",
      "ប្រយ័ត្ន! $1\\text{ mol Cu}$ បញ្ចេញ **$2\\text{ mol Ag}$** ($2 \\times 108 = 216\\text{ g}$ ទល់នឹង $64\\text{ g}$)!",
    ),
  ],
  "les-g9-chem-u4-exam": [
    ex(
      "ex-g9c-u4-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ គីមីវិទ្យាឌីប្លូមសំយោគ",
      "Grade 9 Brevet Final Chemistry Capstone",
      "លាយល្បាយម្សៅ $(Al + Cu)$ ម៉ាស $9.1\\text{ g}$ ដាក់ក្នុង HCl លើស រលាយបង្កើត H₂ 6.72 L (STP) ($Al=27$) ។ រកម៉ាស Al និងភាគរយ Cu ក្នុងល្បាយ៖",
      "9.1 g of (Al + Cu) powder reacts with excess HCl releasing 6.72 L STP H₂ (Al = 27). Find Al mass and % Cu:",
      "2\\text{Al} + 6\\text{HCl} \\to 2\\text{AlCl}_3 + 3\\text{H}_2\\uparrow",
      [
        ["m(Al) = 5.4 g, %Cu = 40.7%", "m(Al) = 5.4 g, %Cu = 40.7%"],
        ["m(Al) = 8.1 g, %Cu = 11.0%", "m(Al) = 8.1 g, %Cu = 11.0%"],
        ["m(Al) = 2.7 g, %Cu = 70.3%", "m(Al) = 2.7 g, %Cu = 70.3%"],
        ["m(Al) = 3.7 g, %Cu = 59.3%", "m(Al) = 3.7 g, %Cu = 59.3%"],
      ],
      "$n(\\text{H}_2) = 6.72 / 22.4 = 0.3\\text{ mol} \\implies n(\\text{Al}) = \\frac{2}{3}(0.3) = 0.2\\text{ mol} \\to m(\\text{Al}) = 5.4\\text{ g}$; $m(\\text{Cu}) = 9.1 - 5.4 = 3.7\\text{ g} \\implies \\%\\text{Cu} = \\frac{3.7}{9.1}\\times 100\\% \\approx 40.7\\%$ ។",
      "0.3 mol H₂ → 0.2 mol Al (5.4 g), leaving 3.7 g Cu → 3.7 / 9.1 = 40.7% Cu.",
      "Al មានវ៉ាឡង់ III ($2\\text{Al} : 3\\text{H}_2$) ហើយ Cu មិនប្រតិកម្មនឹង HCl ទេ!",
    ),
  ],
};

export function getG9ChemistryInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G9_CHEMISTRY_EXERCISES[lessonId];
}
