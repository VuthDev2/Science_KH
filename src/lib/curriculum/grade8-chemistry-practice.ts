// ==============================================================================
// ScienceKH — Grade 8 Chemistry Inline Concept Checks & Practice Exercises
// Distinct from 6-Stage Quiz Decks (All 20 Grade 8 Chemistry Blocks, MoEYS Aligned)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G8_CHEMISTRY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1
  "les-g8-chem-06": chk(
    "chk-g8c-06",
    "អាតូមកាបូន ¹²₆C មានចំនួនប្រូតុង និងអេឡិចត្រុងប៉ុន្មាន?",
    "How many protons and electrons does a neutral carbon atom ¹²₆C have?",
    [
      ["6 ប្រូតុង និង 6 អេឡិចត្រុង", "6 protons and 6 electrons"],
      ["12 ប្រូតុង និង 12 អេឡិចត្រុង", "12 protons and 12 electrons"],
      ["6 ប្រូតុង និង 12 អេឡិចត្រុង", "6 protons and 12 electrons"],
      ["12 ប្រូតុង និង 6 អេឡិចត្រុង", "12 protons and 6 electrons"],
    ],
    "Z = 6 នាំឱ្យ p⁺ = e⁻ = 6។",
    "Atomic number Z = 6 means 6 protons and 6 electrons.",
  ),
  "les-g8-chem-07": chk(
    "chk-g8c-07",
    "គណនាម៉ាសម៉ូលេគុលនៃអាម៉ូញាក់ NH₃ (N=14, H=1) ៖",
    "Find the molecular mass M of ammonia NH₃ (N=14, H=1):",
    [
      ["17 g/mol", "17 g/mol"],
      ["15 g/mol", "15 g/mol"],
      ["14 g/mol", "14 g/mol"],
      ["42 g/mol", "42 g/mol"],
    ],
    "14 + 3(1) = 17 g/mol។",
    "14 + 3(1) = 17 g/mol.",
  ),
  "les-g8-chem-01": chk(
    "chk-g8c-01",
    "រូបមន្តគីមីផ្សំពី កាល់ស្យូម (Ca, II) និងក្លរ (Cl, I) គឺអ្វី?",
    "Write the formula combining Calcium (II) and Chlorine (I):",
    [
      ["CaCl₂", "CaCl₂"],
      ["CaCl", "CaCl"],
      ["Ca₂Cl", "Ca₂Cl"],
      ["Ca₂Cl₂", "Ca₂Cl₂"],
    ],
    "ខ្វែងវ៉ាឡង់ II និង I បាន CaCl₂។",
    "Cross-valency of Ca(II) and Cl(I) gives CaCl₂.",
  ),
  "les-g8-chem-u1-exam": chk(
    "chk-g8c-u1",
    "តើនិមិត្តសញ្ញារបស់ **ដែក (Iron)** និង **ទង់ដែង (Copper)** គឺជាគូណាមួយ?",
    "Which symbol pair matches Iron and Copper?",
    [
      ["Fe និង Cu", "Fe and Cu"],
      ["Ir និង Co", "Ir and Co"],
      ["I និង C", "I and C"],
      ["Ag និង Au", "Ag and Au"],
    ],
    "Fe (Ferrum) = ដែក និង Cu (Cuprum) = ទង់ដែង។",
    "Fe is Iron and Cu is Copper.",
  ),

  // Unit 2
  "les-g8-chem-02": chk(
    "chk-g8c-02",
    "តាមច្បាប់ឡាវ័រហ្ស៊ីយេ បើដុត 24 g Mg ជាមួយ 16 g O₂ តើកើត MgO ប៉ុន្មានក្រាម?",
    "By Lavoisier's Law, reacting 24 g Mg completely with 16 g O₂ yields how many grams of MgO?",
    [
      ["40 g", "40 g"],
      ["8 g", "8 g"],
      ["24 g", "24 g"],
      ["32 g", "32 g"],
    ],
    "m(MgO) = 24 + 16 = 40 g។",
    "Total mass = 24 + 16 = 40 g.",
  ),
  "les-g8-chem-08": chk(
    "chk-g8c-08",
    "ប្រតិកម្ម CaO + H₂O → Ca(OH)₂ ជាប្រភេទប្រតិកម្មអ្វី?",
    "How is CaO + H₂O → Ca(OH)₂ classified?",
    [
      ["ប្រតិកម្មផ្គុំ (Combination)", "Combination"],
      ["ប្រតិកម្មបំបែក", "Decomposition"],
      ["ប្រតិកម្មជំនួសទោល", "Single Displacement"],
      ["ប្រតិកម្មប្តូរគូ", "Double Displacement"],
    ],
    "សារធាតុ ២ បូកផ្គុំគ្នាទៅជាសារធាតុថ្មី ១ ៖ ប្រតិកម្មផ្គុំ។",
    "Two reactants forming a single product is Combination.",
  ),
  "les-g8-chem-02-p1": chk(
    "chk-g8c-02p1",
    "ថ្លឹងសមីការ ___ Na + Cl₂ → ___ NaCl ៖",
    "Balance ___ Na + Cl₂ → ___ NaCl:",
    [
      ["2 Na + Cl₂ → 2 NaCl", "2 Na + Cl₂ → 2 NaCl"],
      ["Na + Cl₂ → NaCl₂", "Na + Cl₂ → NaCl₂"],
      ["Na + Cl₂ → 2 NaCl", "Na + Cl₂ → 2 NaCl"],
      ["2 Na + 2 Cl₂ → 2 NaCl", "2 Na + 2 Cl₂ → 2 NaCl"],
    ],
    "Cl₂ មាន 2 អាតូម ⇒ 2 NaCl និង 2 Na។",
    "2 Cl atoms on left require 2 NaCl and 2 Na.",
  ),
  "les-g8-chem-u2-exam": chk(
    "chk-g8c-u2",
    "ក្នុងសមីការ Fe + 2HCl → FeCl₂ + H₂↑ តើអាតូម H មានប៉ុន្មាននៅសងខាង?",
    "In Fe + 2HCl → FeCl₂ + H₂↑, how many Hydrogen atoms appear on each side?",
    [
      ["2 អាតូម H ទាំងសងខាង", "2 H atoms on each side"],
      ["1 អាតូម H", "1 H atom"],
      ["4 អាតូម H", "4 H atoms"],
      ["3 អាតូម H", "3 H atoms"],
    ],
    "2HCl មាន 2 H និង H₂ មាន 2 H។",
    "2 HCl has 2 H and H₂ has 2 H.",
  ),

  // Unit 3
  "les-g8-chem-03": chk(
    "chk-g8c-03",
    "ប្រតិកម្ម C + O₂ → CO₂ ជាការឆេះអ្វី?",
    "What happens when Carbon burns completely in excess Oxygen (C + O₂ → CO₂)?",
    [
      ["ចំហេះសព្វផ្តល់ឧស្ម័នកាបូនឌីអុកស៊ីត CO₂", "Complete combustion yielding carbon dioxide CO₂"],
      ["ចំហេះមិនសព្វផ្តល់ H₂", "Incomplete combustion giving H₂"],
      ["ប្រតិកម្មបំបែក", "Decomposition"],
      ["ប្រតិកម្មស្រូបទឹក", "Hydration"],
    ],
    "ឆេះកាបូនក្នុង O₂ គ្រប់គ្រាន់បង្កើត CO₂។",
    "Excess oxygen gives complete oxidation to CO₂.",
  ),
  "les-g8-chem-09": chk(
    "chk-g8c-09",
    "ក្នុងអេឡិចត្រូលីសទឹក 2H₂O → 2H₂ + O₂ តើសមាមាត្រមាឌ H₂ ធៀប O₂ គឺប៉ុន្មាន?",
    "In water electrolysis, what is the volume ratio of H₂ to O₂ produced?",
    [
      ["2 : 1 (H₂ ធំជាង 2 ដង)", "2 : 1 (twice as much H₂)"],
      ["1 : 2", "1 : 2"],
      ["1 : 8", "1 : 8"],
      ["1 : 1", "1 : 1"],
    ],
    "រូបមន្ត 2H₂ : 1O₂ បង្ហាញសមាមាត្រមាឌ 2 : 1។",
    "Stoichiometric gas ratio is 2 volumes H₂ : 1 volume O₂.",
  ),
  "les-g8-chem-10": chk(
    "chk-g8c-10",
    "តើ CO₂, SO₂ ជាអុកស៊ីតប្រភេទណា?",
    "How are CO₂ and SO₂ classified?",
    [
      ["អុកស៊ីតអាស៊ីត (អលោហៈ + O)", "Acidic oxides"],
      ["អុកស៊ីតបាស (លោហៈ + O)", "Basic oxides"],
      ["អំបិលណឺត", "Neutral salts"],
      ["បាសខ្លាំង", "Strong bases"],
    ],
    "C និង S ជាអលោហៈ ដូច្នេះ CO₂ និង SO₂ ជាអុកស៊ីតអាស៊ីត។",
    "Nonmetal oxides CO₂ and SO₂ are acidic oxides.",
  ),
  "les-g8-chem-u3-exam": chk(
    "chk-g8c-u3",
    "កំបោររស់ CaO ផ្សំទឹក H₂O បង្កើតបានសារធាតុអ្វី?",
    "Quicklime CaO reacts with water H₂O to form:",
    [
      ["Ca(OH)₂ (បាសទឹកកំបោរ)", "Ca(OH)₂ (calcium hydroxide base)"],
      ["H₂CO₃", "H₂CO₃"],
      ["CaCl₂", "CaCl₂"],
      ["CO₂", "CO₂"],
    ],
    "CaO + H₂O → Ca(OH)₂។",
    "CaO + H₂O → Ca(OH)₂.",
  ),

  // Unit 4
  "les-g8-chem-04": chk(
    "chk-g8c-04",
    "ឧស្ម័នអ្វីដែល **ស្រាលជាងគេបំផុត** ក្នុងធម្មជាតិ?",
    "Which gas is the LIGHTEST of all elements?",
    [
      ["អ៊ីដ្រូសែន (H₂)", "Hydrogen (H₂)"],
      ["អុកស៊ីសែន (O₂)", "Oxygen (O₂)"],
      ["កាបូនឌីអុកស៊ីត (CO₂)", "Carbon dioxide (CO₂)"],
      ["អាសូត (N₂)", "Nitrogen (N₂)"],
    ],
    "H₂ មានម៉ាសម៉ូលេគុលត្រឹម 2 g/mol ស្រាលជាងគេបំផុត។",
    "H₂ has molar mass 2 g/mol, lightest of all gases.",
  ),
  "les-g8-chem-11": chk(
    "chk-g8c-11",
    "តើអ្វីជាលក្ខណៈរូបរបស់ CO₂ ធៀបនឹងខ្យល់?",
    "How does the density of CO₂ (M = 44) compare with air (M ≈ 29)?",
    [
      ["ធ្ងន់ជាងខ្យល់ (ប្រហែល 1.5 ដង)", "Heavier than air (~1.5× denser)"],
      ["ស្រាលជាងខ្យល់ 14 ដង", "14× lighter than air"],
      ["ស្មើខ្យល់បេះបិទ", "Identical to air"],
      ["ហោះឡើងលើលំហភ្លាម", "Rises rapidly upward"],
    ],
    "44 / 29 ≈ 1.52 ដូច្នេះ CO₂ ធ្ងន់ជាងខ្យល់ (ត្រូវត្រងផ្ងារមាត់កែវ)។",
    "M(CO₂) = 44 > 29, so CO₂ sinks in air.",
  ),
  "les-g8-chem-12": chk(
    "chk-g8c-12",
    "ក្នុងសូលុយស្យុង 10% ម៉ាស 50 g មានធាតុរលាយប៉ុន្មានក្រាម?",
    "How many grams of solute are inside 50 g of a 10% solution?",
    [
      ["5 g", "5 g"],
      ["10 g", "10 g"],
      ["45 g", "45 g"],
      ["0.5 g", "0.5 g"],
    ],
    "50 × 10% = 5 g (និងទឹក 45 g)។",
    "50 × 0.10 = 5 g solute.",
  ),
  "les-g8-chem-u4-exam": chk(
    "chk-g8c-u4",
    "ពេលទម្លាក់លោហៈ Mg ចូលអាស៊ីត HCl រាវ តើពពុះឧស្ម័នអ្វីភាយចេញ?",
    "Dropping Magnesium ribbon into dilute HCl releases bubbles of which gas?",
    [
      ["H₂ (អ៊ីដ្រូសែន)", "H₂ (Hydrogen)"],
      ["O₂ (អុកស៊ីសែន)", "O₂ (Oxygen)"],
      ["CO₂", "CO₂"],
      ["Cl₂", "Cl₂"],
    ],
    "លោហៈសកម្ម + អាស៊ីត → អំបិល + ឧស្ម័ន H₂↑។",
    "Active metal + HCl → salt + H₂↑.",
  ),

  // Unit 5
  "les-g8-chem-05": chk(
    "chk-g8c-05",
    "សូលុយស្យុងណឺតដូចទឹកសុទ្ធមានតម្លៃ pH ស្មើប៉ុន្មាន?",
    "What is the pH of neutral pure water at 25°C?",
    [
      ["pH = 7", "pH = 7"],
      ["pH = 0", "pH = 0"],
      ["pH = 14", "pH = 14"],
      ["pH = 1", "pH = 1"],
    ],
    "pH = 7 គឺណឺត (< 7 អាស៊ីត, > 7 បាស)។",
    "pH = 7 is neutral.",
  ),
  "les-g8-chem-13": chk(
    "chk-g8c-13",
    "ផលិតផលនៃប្រតិកម្ម HCl + KOH → ___ + H₂O គឺអ្វី?",
    "What salt forms in HCl + KOH → ___ + H₂O?",
    [
      ["KCl (ប៉ូតាស្យូមក្លរួ)", "KCl (Potassium chloride)"],
      ["KH", "KH"],
      ["ClOH", "ClOH"],
      ["K₂Cl", "K₂Cl"],
    ],
    "K(I) + Cl(I) ⇒ KCl។",
    "K⁺ + Cl⁻ gives KCl.",
  ),
  "les-g8-chem-05-p1": chk(
    "chk-g8c-05p1",
    "តើសារធាតុណាខាងក្រោមធ្វើឱ្យក្រដាសលីតមុសក្រហមប្រែជា **ខៀវ**?",
    "Which substance turns red litmus paper BLUE?",
    [
      ["សូលុយស្យុង NaOH (បាស)", "NaOH solution (Base)"],
      ["HCl", "HCl"],
      ["H₂SO₄", "H₂SO₄"],
      ["ទឹកសុទ្ធ H₂O", "Pure water"],
    ],
    "បាស (NaOH) ប្តូរលីតមុសក្រហមទៅខៀវ។",
    "Alkaline bases like NaOH turn red litmus blue.",
  ),
  "les-g8-chem-u5-exam": chk(
    "chk-g8c-u5",
    "សារធាតុ H₂SO₄ ជាប្រភេទសមាសធាតុអ្វី?",
    "How is H₂SO₄ classified?",
    [
      ["អាស៊ីត (អាស៊ីតស៊ុលផួរិច)", "Acid (Sulfuric acid)"],
      ["បាស", "Base"],
      ["អុកស៊ីត", "Oxide"],
      ["អំបិល", "Salt"],
    ],
    "H នាំមុខរ៉ាឌីកាល់ SO₄ ⇒ អាស៊ីតស៊ុលផួរិច។",
    "H paired with sulfate forms sulfuric acid.",
  ),
};

export const G8_CHEMISTRY_PRACTICE_EXERCISES: Record<
  string,
  PracticeExercise[]
> = {
  // Unit 1
  "les-g8-chem-06": [
    ex(
      "ex-g8c06-1",
      "លំហាត់៖ កំណត់ភាគល្អិតពីនិមិត្តសញ្ញានុយក្លេអ៊ែ",
      "Practice: Subatomic Count in ³⁵₁₇Cl",
      "អាតូមណឺតក្លរ ³⁵₁₇Cl មានប្រូតុង ណឺត្រុង និងអេឡិចត្រុងប៉ុន្មានតាមលំដាប់?",
      "Count protons, neutrons, and electrons in neutral ³⁵₁₇Cl:",
      "Z = 17,\\ A = 35",
      [
        ["17 p⁺, 18 n⁰, 17 e⁻", "17 p⁺, 18 n⁰, 17 e⁻"],
        ["17 p⁺, 17 n⁰, 18 e⁻", "17 p⁺, 17 n⁰, 18 e⁻"],
        ["18 p⁺, 17 n⁰, 18 e⁻", "18 p⁺, 17 n⁰, 18 e⁻"],
        ["35 p⁺, 17 n⁰, 35 e⁻", "35 p⁺, 17 n⁰, 35 e⁻"],
      ],
      "**ជំហានទី ១៖** $p^+ = Z = 17$ និងអាតូមណឺត $e^- = 17$\n**ជំហានទី ២៖** $N = A - Z = 35 - 17 = 18$ ណឺត្រុង",
      "p⁺ = e⁻ = 17; N = 35 - 17 = 18.",
      "ណឺត្រុង = លេខលើ (A) - លេខក្រោម (Z)!",
    ),
  ],
  "les-g8-chem-07": [
    ex(
      "ex-g8c07-1",
      "លំហាត់៖ ម៉ាសម៉ូលេគុលទង់ដែងស៊ុលផាត CuSO₄",
      "Practice: Molar Mass of CuSO₄",
      "គណនាម៉ាសម៉ូលេគុលនៃ CuSO₄ (Cu=64, S=32, O=16) ៖",
      "Compute molar mass M of CuSO₄ (Cu=64, S=32, O=16):",
      "64 + 32 + 4(16)",
      [
        ["160 g/mol", "160 g/mol"],
        ["112 g/mol", "112 g/mol"],
        ["96 g/mol", "96 g/mol"],
        ["176 g/mol", "176 g/mol"],
      ],
      "**ជំហានទី ១៖** $4 \\times 16 = 64$\n**ជំហានទី ២៖** $M = 64 + 32 + 64 = 160\\text{ g/mol}$",
      "64 + 32 + 4(16) = 160 g/mol.",
      "សង្កេត O₄ មាន 4 អាតូមអុកស៊ីសែន!",
    ),
  ],
  "les-g8-chem-01": [
    ex(
      "ex-g8c01-1",
      "លំហាត់៖ សរសេររូបមន្តអាលុយមីញ៉ូមស៊ុលផាត",
      "Practice: Aluminum Sulfate Formula",
      "អាលុយមីញ៉ូម (Al) មានវ៉ាឡង់ III និងស៊ុលផាត (SO₄) មានវ៉ាឡង់ II។ សរសេររូបមន្តត្រឹមត្រូវ៖",
      "Write the compound formula for Aluminum (III) and Sulfate (II):",
      "\\text{Al}^{III} + (\\text{SO}_4)^{II}",
      [
        ["Al₂(SO₄)₃", "Al₂(SO₄)₃"],
        ["Al₃(SO₄)₂", "Al₃(SO₄)₂"],
        ["AlSO₄", "AlSO₄"],
        ["Al₂SO₁₂", "Al₂SO₁₂"],
      ],
      "**ជំហានទី ១៖** ខ្វែង 2 មកក្រោម $\\text{Al}$ និង 3 មកក្រៅ $\\text{SO}_4$\n**ជំហានទី ២៖** ដាក់វង់ក្រចកជុំវិញ $\\text{SO}_4$ បាន **$\\text{Al}_2(\\text{SO}_4)_3$**",
      "Cross-valency gives Al₂(SO₄)₃ with parentheses around SO₄.",
      "មិនត្រូវគុណ 3 ចូលទៅក្នុងសន្ទស្សន៍ 4 ជា SO₁₂ ឡើយ — ដាក់វង់ក្រចក!",
    ),
  ],
  "les-g8-chem-u1-exam": [
    ex(
      "ex-g8cu1-1",
      "លំហាត់ជំពូក ១៖ រកម៉ាសម៉ូលេគុលបាស Ca(OH)₂",
      "Unit 1 Drill: Molar Mass of Slaked Lime",
      "គណនាម៉ាសម៉ូលេគុល Ca(OH)₂ (Ca=40, O=16, H=1) ៖",
      "Calculate molar mass M of Ca(OH)₂ (Ca=40, O=16, H=1):",
      "40 + 2(16 + 1)",
      [
        ["74 g/mol", "74 g/mol"],
        ["57 g/mol", "57 g/mol"],
        ["58 g/mol", "58 g/mol"],
        ["114 g/mol", "114 g/mol"],
      ],
      "**ជំហានទី ១៖** ក្រុម $OH = 16 + 1 = 17$\n**ជំហានទី ២៖** $M = 40 + 2(17) = 74\\text{ g/mol}$",
      "40 + 2(16 + 1) = 40 + 34 = 74 g/mol.",
      "កុំភ្លេចគុណ 2 ទាំង O និង H!",
    ),
  ],

  // Unit 2
  "les-g8-chem-02": [
    ex(
      "ex-g8c02-1",
      "លំហាត់៖ ថ្លឹងសមីការ Cu + O₂ → CuO",
      "Practice: Balancing Copper Oxidation",
      "ថ្លឹងសមីការ ___ Cu + ___ O₂ → ___ CuO ៖",
      "Balance ___ Cu + ___ O₂ → ___ CuO:",
      "2\\text{ O on left} \\implies 2\\text{ CuO on right}",
      [
        ["2Cu + O₂ → 2CuO", "2Cu + O₂ → 2CuO"],
        ["Cu + O₂ → CuO", "Cu + O₂ → CuO"],
        ["Cu + 2O₂ → CuO₂", "Cu + 2O₂ → CuO₂"],
        ["4Cu + O₂ → 2CuO", "4Cu + O₂ → 2CuO"],
      ],
      "**ជំហានទី ១៖** ម្ខាងឆ្វេងមាន $2\\text{ O}$ ដូច្នេះដាក់ $2$ មុខ $\\text{CuO}$\n**ជំហានទី ២៖** ដាក់ $2$ មុខ $\\text{Cu}$ ដើម្បីស្មើ $2\\text{ Cu}$ ៖ $2\\text{Cu} + \\text{O}_2 \\to 2\\text{CuO}$",
      "2Cu + O₂ → 2CuO matches 2 Cu and 2 O on each side.",
      "ចាប់ផ្តើមពីធាតុ O ដែលមានសន្ទស្សន៍ 2 ជាមុន!",
    ),
  ],
  "les-g8-chem-08": [
    ex(
      "ex-g8c08-1",
      "លំហាត់៖ កំណត់ប្រភេទប្រតិកម្មពីសមីការ",
      "Practice: Identify Reaction Type",
      "សមីការ Cu(OH)₂ → CuO + H₂O (ពេលដុតកម្តៅ) ជាប្រតិកម្មប្រភេទណា?",
      "When blue Cu(OH)₂ is heated: Cu(OH)₂ → CuO + H₂O. Which reaction type is this?",
      "1\\text{ Reactant} \\to 2\\text{ Products}",
      [
        ["ប្រតិកម្មបំបែក (Decomposition)", "Decomposition"],
        ["ប្រតិកម្មផ្គុំ (Combination)", "Combination"],
        ["ប្រតិកម្មជំនួសទោល", "Single Displacement"],
        ["ប្រតិកម្មប្តូរគូ", "Double Displacement"],
      ],
      "**ជំហានទី ១៖** សង្កេតមានអង្គធាតុប្រតិករតែ $1$ ($\\text{Cu(OH)}_2$)\n**ជំហានទី ២៖** បែកចេញជា $2$ ផលិតផល ($\\text{CuO} + \\text{H}_2\\text{O}$) ⇒ **ប្រតិកម្មបំបែក**!",
      "One compound breaking into two simpler compounds is Decomposition.",
      "1 ក្លាយជា 2 = បំបែក; 2 ក្លាយជា 1 = ផ្គុំ!",
    ),
  ],
  "les-g8-chem-02-p1": [
    ex(
      "ex-g8c02p1-1",
      "លំហាត់៖ ថ្លឹងសមីការ Fe + Cl₂ → FeCl₃",
      "Practice: Balancing Iron + Chlorine Gas",
      "ថ្លឹងសមីការ ___ Fe + ___ Cl₂ → ___ FeCl₃ ជាចំនួនគត់តូចបំផុត៖",
      "Balance ___ Fe + ___ Cl₂ → ___ FeCl₃ with smallest integers:",
      "\\text{LCM}(2\\text{ Cl},\\ 3\\text{ Cl}) = 6\\text{ Cl}",
      [
        ["2Fe + 3Cl₂ → 2FeCl₃", "2Fe + 3Cl₂ → 2FeCl₃"],
        ["Fe + Cl₂ → FeCl₃", "Fe + Cl₂ → FeCl₃"],
        ["Fe + 3Cl₂ → 2FeCl₃", "Fe + 3Cl₂ → 2FeCl₃"],
        ["2Fe + 2Cl₂ → 2FeCl₃", "2Fe + 2Cl₂ → 2FeCl₃"],
      ],
      "**ជំហានទី ១៖** តម្រូវអាតូមក្លរ $2$ និង $3$ រកពហុគុណរួម $6$: $3\\text{Cl}_2$ និង $2\\text{FeCl}_3$\n**ជំហានទី ២៖** ថ្លឹងដែក $2\\text{Fe} + 3\\text{Cl}_2 \\to 2\\text{FeCl}_3$",
      "Match 6 Cl atoms via 3 Cl₂ and 2 FeCl₃, then put 2 before Fe.",
      "លេខសេស-គូ (3 vs 2) តែងតែរកពហុគុណរួម 6!",
    ),
  ],
  "les-g8-chem-u2-exam": [
    ex(
      "ex-g8cu2-1",
      "លំហាត់ជំពូក ២៖ រកម៉ាសប្រតិករដែលប្រើ",
      "Unit 2 Drill: Mass of Oxygen Consumed",
      "ដុត 31 g ផូស្វ័រ (P) អស់ស្រុងបង្កើតបាន P₂O₅ ម៉ាស 71 g។ តើត្រូវការអុកស៊ីសែន O₂ ប៉ុន្មានក្រាម?",
      "Burning 31 g P completely yields 71 g P₂O₅. How many grams of O₂ reacted?",
      "m(\\text{P}) + m(\\text{O}_2) = m(\\text{P}_2\\text{O}_5)",
      [
        ["40 g O₂", "40 g O₂"],
        ["102 g O₂", "102 g O₂"],
        ["31 g O₂", "31 g O₂"],
        ["20 g O₂", "20 g O₂"],
      ],
      "**ជំហានទី ១៖** $31 + m(\\text{O}_2) = 71$\n**ជំហានទី ២៖** $m(\\text{O}_2) = 71 - 31 = 40\\text{ g}$",
      "m(O₂) = 71 - 31 = 40 g.",
      "ច្បាប់រក្សាម៉ាស៖ ម៉ាស O₂ = ម៉ាសផលិតផល - ម៉ាសផូស្វ័រ!",
    ),
  ],

  // Unit 3
  "les-g8-chem-03": [
    ex(
      "ex-g8c03-1",
      "លំហាត់៖ ដុតលួសដែកក្នុងកែវ O₂",
      "Practice: Iron Burning in Pure Oxygen",
      "សរសេរនិងថ្លឹងសមីការឆេះដែកក្នុង O₂ ៖ ___ Fe + ___ O₂ → Fe₃O₄ ៖",
      "Balance iron burning in oxygen: ___ Fe + ___ O₂ → Fe₃O₄:",
      "3\\text{ Fe},\\ 4\\text{ O in Fe}_3\\text{O}_4",
      [
        ["3Fe + 2O₂ → Fe₃O₄", "3Fe + 2O₂ → Fe₃O₄"],
        ["Fe + O₂ → FeO₂", "Fe + O₂ → FeO₂"],
        ["2Fe + 3O₂ → Fe₃O₄", "2Fe + 3O₂ → Fe₃O₄"],
        ["3Fe + 4O₂ → Fe₃O₄", "3Fe + 4O₂ → Fe₃O₄"],
      ],
      "**ជំហានទី ១៖** $4\\text{ O}$ ក្នុង $\\text{Fe}_3\\text{O}_4 \\Rightarrow$ ដាក់ $2$ មុខ $\\text{O}_2$\n**ជំហានទី ២៖** $3\\text{ Fe} \\Rightarrow$ ដាក់ $3$ មុខ $\\text{Fe}$",
      "3 Fe + 2 O₂ → Fe₃O₄ balances 3 Fe and 4 O.",
      "O₂ មាន 2 អាតូមក្នុង 1 ម៉ូលេគុល ដូច្នេះ 2 O₂ = 4 អាតូម O!",
    ),
  ],
  "les-g8-chem-09": [
    ex(
      "ex-g8c09-1",
      "លំហាត់៖ អេឡិចត្រូលីសទឹករកមាឌ H₂",
      "Practice: Finding H₂ from Anode O₂",
      "អេឡិចត្រូលីសទឹកទទួលបានឧស្ម័ននៅអាណូត (O₂) ចំនួន 12 mL។ តើនៅកាតូតទទួលបាន H₂ ប៉ុន្មាន mL?",
      "Water electrolysis yields 12 mL O₂ at the anode. How much H₂ forms at the cathode?",
      "V(\\text{H}_2) = 2 \\times V(\\text{O}_2)",
      [
        ["24 mL H₂", "24 mL H₂"],
        ["6 mL H₂", "6 mL H₂"],
        ["12 mL H₂", "12 mL H₂"],
        ["36 mL H₂", "36 mL H₂"],
      ],
      "**ជំហានទី ១៖** សមាមាត្រ $V(H_2) : V(O_2) = 2 : 1$\n**ជំហានទី ២៖** $V(H_2) = 2 \\times 12 = 24\\text{ mL}$",
      "V(H₂) = 2 × 12 = 24 mL.",
      "H₂ តែងតែច្រើនជាង O₂ ទ្វេដង!",
    ),
  ],
  "les-g8-chem-10": [
    ex(
      "ex-g8c10-1",
      "លំហាត់៖ សរសេរអាស៊ីតពីអុកស៊ីត P₂O₅",
      "Practice: Acid Formed by P₂O₅ + H₂O",
      "រំលាយម្សៅស P₂O₅ ក្នុងទឹកក្តៅ៖ P₂O₅ + 3H₂O → 2 ___ ។ តើកើតអាស៊ីតអ្វី?",
      "Dissolving phosphorus pentoxide in water: P₂O₅ + 3H₂O → 2 ___. Identify the acid:",
      "2\\text{ P},\\ 6\\text{ H},\\ 8\\text{ O} \\div 2",
      [
        ["H₃PO₄ (អាស៊ីតផូស្វ័រិច)", "H₃PO₄ (Phosphoric acid)"],
        ["HPO₃", "HPO₃"],
        ["H₂SO₄", "H₂SO₄"],
        ["P(OH)₅", "P(OH)₅"],
      ],
      "**ជំហានទី ១៖** រាប់អាតូមឆ្វេង៖ $6\\text{ H}, 2\\text{ P}, (5+3)=8\\text{ O}$\n**ជំហានទី ២៖** ចែក ២ ម៉ូលេគុលស្មើ **$2\\text{H}_3\\text{PO}_4$**",
      "6 H, 2 P, 8 O divide cleanly into 2 H₃PO₄.",
      "ចាំរាប់អាតូមសរុបរួចចែកនឹងមេគុណ 2!",
    ),
  ],
  "les-g8-chem-u3-exam": [
    ex(
      "ex-g8cu3-1",
      "លំហាត់ជំពូក ៣៖ ម៉ាសអុកស៊ីសែនក្នុង 90 g ទឹក",
      "Unit 3 Drill: Mass Composition of Water",
      "អេឡិចត្រូលីសបំបែកទឹក 90 g ទាំងស្រុង (m_H : m_O = 1 : 8)។ គណនាម៉ាស H₂ ទទួលបាន៖",
      "Completely electrolyze 90 g water (H : O = 1 : 8 by mass). Mass of H₂ obtained:",
      "m_H = \\frac{1}{1+8} \\times 90\\text{ g}",
      [
        ["10 g H₂", "10 g H₂"],
        ["80 g H₂", "80 g H₂"],
        ["30 g H₂", "30 g H₂"],
        ["45 g H₂", "45 g H₂"],
      ],
      "**ជំហានទី ១៖** សរុប $1 + 8 = 9$ ចំណែក\n**ជំហានទី ២៖** $m(H_2) = \\frac{1}{9} \\times 90 = 10\\text{ g}$ (និង $\\text{O}_2 = 80\\text{ g}$)",
      "1/9 × 90 = 10 g H₂ (and 80 g O₂).",
      "បូកម៉ាស 10 + 80 = 90 g ត្រឹមត្រូវតាមច្បាប់រក្សាម៉ាស!",
    ),
  ],

  // Unit 4
  "les-g8-chem-04": [
    ex(
      "ex-g8c04-1",
      "លំហាត់៖ រ៉េដុកម្មសំណ PbO ដោយ H₂",
      "Practice: Reducing Lead(II) Oxide with H₂",
      "បញ្ចូល H₂ កាត់ម្សៅ PbO ក្តៅ៖ PbO + H₂ → ___ + H₂O ៖",
      "Complete PbO + H₂ → ___ + H₂O:",
      "\\text{H}_2\\text{ strips O from PbO}",
      [
        ["Pb (លោហៈសំណ)", "Pb (Lead metal)"],
        ["PbO₂", "PbO₂"],
        ["PbH₂", "PbH₂"],
        ["Pb(OH)₂", "Pb(OH)₂"],
      ],
      "**ជំហានទី ១៖** $\\text{H}_2$ ដណ្តើមអាតូម $\\text{O}$ ពី $\\text{PbO}$ បង្កើតទឹក $\\text{H}_2\\text{O}$\n**ជំហានទី ២៖** នៅសល់លោហៈសំណសុទ្ធ **$\\text{Pb}$**",
      "Hydrogen removes oxygen to form H₂O, leaving pure Lead metal (Pb).",
      "H₂ ជាអង្គធាតុរ៉េដុករដណ្តើម O ពីអុកស៊ីតលោហៈ!",
    ),
  ],
  "les-g8-chem-11": [
    ex(
      "ex-g8c11-1",
      "លំហាត់៖ បំបែកថ្មកំបោរ CaCO₃",
      "Practice: Thermal Decomposition of Limestone",
      "ដុតថ្មកំបោរ CaCO₃ នៅ 900°C បង្កើតកំបោររស់ និងឧស្ម័ន៖ CaCO₃ → ___ + CO₂↑ ៖",
      "At 900°C, limestone breaks down: CaCO₃ → ___ + CO₂↑:",
      "\\text{Subtract C and 2 O from CaCO}_3",
      [
        ["CaO (កំបោររស់)", "CaO (Quicklime)"],
        ["Ca(OH)₂", "Ca(OH)₂"],
        ["CaCl₂", "CaCl₂"],
        ["CaC₂", "CaC₂"],
      ],
      "**ជំហានទី ១៖** $\\text{CaCO}_3$ ដក $\\text{CO}_2$ នៅសល់ $\\text{Ca}$ និង $1\\text{ O}$\n**លទ្ធផល៖** **$\\text{CaO}$** (កាល់ស្យូមអុកស៊ីត)",
      "Subtracting CO₂ from CaCO₃ leaves CaO.",
      "ផ្ទៀងផ្ទាត់អាតូម៖ 1 Ca, 1 C, 3 O = 1 CaO + 1 CO₂!",
    ),
  ],
  "les-g8-chem-12": [
    ex(
      "ex-g8c12-1",
      "លំហាត់៖ រកម៉ាសទឹក និងអំបិលសម្រាប់ 400 g សូលុយស្យុង 5%",
      "Practice: Scaling a 5% Solution",
      "ត្រូវការសូលុយស្យុងទឹកស្ករ 5% ម៉ាស 400 g។ តើត្រូវប្រើ **ស្ករ** និង **ទឹក** ប៉ុន្មានក្រាម?",
      "Prepare 400 g of 5% sugar solution. How much sugar and water are needed?",
      "m_{\\text{sugar}} = 400 \\times 0.05",
      [
        ["ស្ករ 20 g និង ទឹក 380 g", "20 g sugar and 380 g water"],
        ["ស្ករ 20 g និង ទឹក 400 g", "20 g sugar and 400 g water"],
        ["ស្ករ 5 g និង ទឹក 395 g", "5 g sugar and 395 g water"],
        ["ស្ករ 40 g និង ទឹក 360 g", "40 g sugar and 360 g water"],
      ],
      "**ជំហានទី ១៖** $m_{\\text{sugar}} = 400 \\times 0.05 = 20\\text{ g}$\n**ជំហានទី ២៖** $m_{\\text{water}} = 400 - 20 = 380\\text{ g}$",
      "Sugar = 400 × 0.05 = 20 g; Water = 400 - 20 = 380 g.",
      "បូក 20 + 380 = 400 g សូលុយស្យុងសរុប!",
    ),
  ],
  "les-g8-chem-u4-exam": [
    ex(
      "ex-g8cu4-1",
      "លំហាត់ជំពូក ៤៖ គណនាកំហាប់បន្ទាប់ពីបន្ថែមទឹក",
      "Unit 4 Drill: Halving Concentration by Doubling Mass",
      "ចាក់ទឹក 200 g ចូលសូលុយស្យុង NaCl 18% ម៉ាស 200 g។ រកកំហាប់ថ្មី៖",
      "Add 200 g water to 200 g of 18% NaCl solution. Find new C%:",
      "m_{\\text{new}} = 400\\text{ g}",
      [
        ["9%", "9%"],
        ["18%", "18%"],
        ["36%", "36%"],
        ["6%", "6%"],
      ],
      "**ជំហានទី ១៖** អំបិល $= 200 \\times 0.18 = 36\\text{ g}$\n**ជំហានទី ២៖** ម៉ាសថ្មី $= 200 + 200 = 400\\text{ g} \\Rightarrow C\\% = \\frac{36}{400} = 9\\%$",
      "Doubling total mass from 200 g to 400 g halves C% from 18% to 9%.",
      "គុណម៉ាសសូលុយស្យុង ២ ដង នាំឱ្យកំហាប់ថយពាក់កណ្តាល!",
    ),
  ],

  // Unit 5
  "les-g8-chem-05": [
    ex(
      "ex-g8c05-1",
      "លំហាត់៖ កំណត់ភាពអាស៊ីត-បាសពីលទ្ធផលចង្អុលពណ៌",
      "Practice: Dual Indicator Diagnostic",
      "សូលុយស្យុង X ធ្វើឱ្យលីតមុសក្រហមប្រែខៀវ និងហ្វេណុលផ្តាលេអ៊ីនប្រែផ្កាឈូក។ តើ pH របស់ X ស្ថិតក្នុងចន្លោះណា?",
      "Solution X turns red litmus blue and phenolphthalein pink. What is its pH range?",
      "\\text{Base} \\implies \\text{pH} > 7",
      [
        ["pH > 7 (ឧ. pH = 8–14)", "pH > 7 (e.g., 8–14)"],
        ["pH < 7 (ឧ. pH = 1–6)", "pH < 7"],
        ["pH = 7 គត់", "pH = 7 exactly"],
        ["pH = 0", "pH = 0"],
      ],
      "**ជំហានទី ១៖** លីតមុសក្រហម → ខៀវ និងហ្វេណុល → ផ្កាឈូក ជាលក្ខណៈ **បាស**\n**ជំហានទី ២៖** បាសតែងមាន **$\\text{pH} > 7$**",
      "Both indicator colors confirm X is alkaline, so pH > 7.",
      "pH = 7 មិនប្តូរពណ៌ទាំងលីតមុស និងហ្វេណុលផ្តាលេអ៊ីនទេ!",
    ),
  ],
  "les-g8-chem-13": [
    ex(
      "ex-g8c13-1",
      "លំហាត់៖ ប្រតិកម្មបន្សាបអាស៊ីតក្រពះ Mg(OH)₂",
      "Practice: Milk of Magnesia Neutralizing Stomach Acid",
      "ថ្នាំក្រពះ Mg(OH)₂ បន្សាបអាស៊ីតក្រពះ HCl ៖ Mg(OH)₂ + 2HCl → ___ + 2H₂O ៖",
      "Antacid Mg(OH)₂ neutralizes HCl: Mg(OH)₂ + 2HCl → ___ + 2H₂O:",
      "\\text{Mg}^{II} + \\text{Cl}^I",
      [
        ["MgCl₂", "MgCl₂"],
        ["MgCl", "MgCl"],
        ["Mg₂Cl", "Mg₂Cl"],
        ["MgO", "MgO"],
      ],
      "**ជំហានទី ១៖** $\\text{Mg}$ វ៉ាឡង់ II និង $\\text{Cl}$ វ៉ាឡង់ I\n**ជំហានទី ២៖** អំបិលកកើតគឺ **$\\text{MgCl}_2$**",
      "Mg(II) + Cl(I) yields Magnesium Chloride MgCl₂.",
      "ផ្ទៀងផ្ទាត់អាតូម៖ 1 Mg, 2 O, 4 H, 2 Cl ស្មើគ្នាទាំងសងខាង!",
    ),
  ],
  "les-g8-chem-05-p1": [
    ex(
      "ex-g8c05p1-1",
      "លំហាត់៖ រំលឹកប្រភេទសារធាតុអសរីរាង្គ ៤ ក្រុម",
      "Practice: Match Formula to Chemical Family",
      "ក្នុងបញ្ជី៖ SO₃, H₃PO₄, Ba(OH)₂, K₂CO₃ តើមួយណាជា **បាស**?",
      "From SO₃, H₃PO₄, Ba(OH)₂, K₂CO₃, identify the BASE:",
      "\\text{Metal} + (\\text{OH})_n",
      [
        ["Ba(OH)₂ (បារ្យូមអ៊ីដ្រុកស៊ីត)", "Ba(OH)₂ (Barium hydroxide)"],
        ["SO₃", "SO₃"],
        ["H₃PO₄", "H₃PO₄"],
        ["K₂CO₃", "K₂CO₃"],
      ],
      "**ជំហានទី ១៖** $\\text{SO}_3$ ជាអុកស៊ីតអាស៊ីត, $\\text{H}_3\\text{PO}_4$ ជាអាស៊ីត, $\\text{K}_2\\text{CO}_3$ ជាអំបិល\n**ជំហានទី ២៖** **$\\text{Ba(OH)}_2$** ជាបាស",
      "Ba(OH)₂ contains metal Ba and hydroxide groups OH⁻ ⇒ Base.",
      "ស្គាល់ក្រុម OH នៅខាងចុងគឺបាស (អ៊ីដ្រុកស៊ីត)!",
    ),
  ],
  "les-g8-chem-u5-exam": [
    ex(
      "ex-g8cu5-1",
      "លំហាត់បញ្ចប់ថ្នាក់ទី ៨៖ រកម៉ាសធាតុរលាយ និងបន្សាប",
      "Final Drill: Molecular Mass of Na₂CO₃",
      "គណនាម៉ាសម៉ូលេគុលនៃសូដ្យូមកាបូណាត Na₂CO₃ (Na=23, C=12, O=16) ៖",
      "Compute molar mass of washing soda Na₂CO₃ (Na=23, C=12, O=16):",
      "2(23) + 12 + 3(16)",
      [
        ["106 g/mol", "106 g/mol"],
        ["83 g/mol", "83 g/mol"],
        ["100 g/mol", "100 g/mol"],
        ["74 g/mol", "74 g/mol"],
      ],
      "**ជំហានទី ១៖** $2(23) = 46$, $C = 12$, $3(16) = 48$\n**ជំហានទី ២៖** $M = 46 + 12 + 48 = 106\\text{ g/mol}$",
      "46 + 12 + 48 = 106 g/mol.",
      "Na₂CO₃ ជាអំបិលប្រើក្នុងការផលិតកញ្ចក់ និងសាប៊ូ!",
    ),
  ],
};

export function getG8ChemistryInlinePractice(
  lessonId: string,
): PracticeExercise[] | null {
  return G8_CHEMISTRY_PRACTICE_EXERCISES[lessonId] || null;
}
