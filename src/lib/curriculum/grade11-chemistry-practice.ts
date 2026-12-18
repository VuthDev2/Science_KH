import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G11_CHEM_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // =========================================================================
  // UNIT 1: IDEAL GAS LAWS & PV = nRT (2)
  // =========================================================================

  // Lesson 06: Boyle-Mariotte Law & Ideal Gas Equation PV = nRT
  "les-g11-chem-06": chk(
    "g11c06-chk",
    "ឧស្ម័នមួយម៉ាសមានមាឌ V₁ = 6.0 L នៅសម្ពាធ P₁ = 1.0 atm។ បើគេបង្ហាប់មាឌឱ្យនៅសល់ V₂ = 2.0 L នៅសីតុណ្ហភាពថេរ តើសម្ពាធថ្មី P₂ ស្មើប៉ុន្មាន?",
    "A gas sample occupies V₁ = 6.0 L at P₁ = 1.0 atm. If compressed to V₂ = 2.0 L at constant temperature, find new pressure P₂:",
    [
      ["P₂ = 3.0 atm", "P₂ = 3.0 atm"],
      ["P₂ = 0.33 atm", "P₂ = 0.33 atm"],
      ["P₂ = 12.0 atm", "P₂ = 12.0 atm"],
      ["P₂ = 1.5 atm", "P₂ = 1.5 atm"],
    ],
    "តាមច្បាប់ Boyle-Mariotte៖ P₁V₁ = P₂V₂ នាំឱ្យ P₂ = (1.0 × 6.0) / 2.0 = 3.0 atm។ មាឌថយចុះ ៣ ដង សម្ពាធកើនឡើង ៣ ដង!",
    "By Boyle's Law: P₁V₁ = P₂V₂ $\\implies$ P₂ = (1.0 × 6.0) / 2.0 = 3.0 atm. Reducing volume by 3x triples pressure."
  ),

  // Lesson 08: Gas Stoichiometry, Molar Volume & Dalton's Law
  "les-g11-chem-08": chk(
    "g11c08-chk",
    "ឧស្ម័ន CO₂ មួយគំរូមានមាឌ V = 4.48 L នៅលក្ខខណ្ឌធម្មតា (STP: 0 °C, 1 atm)។ គណនាចំនួនម៉ូល n នៃឧស្ម័ននេះ៖",
    "A sample of CO₂ gas occupies V = 4.48 L at STP (0 °C, 1 atm). Calculate the number of moles n:",
    [
      ["n = 0.20 mol", "n = 0.20 mol"],
      ["n = 0.10 mol", "n = 0.10 mol"],
      ["n = 0.50 mol", "n = 0.50 mol"],
      ["n = 2.0 mol", "n = 2.0 mol"],
    ],
    "នៅ STP មាឌម៉ូល Vm = 22.4 L/mol នាំឱ្យ n = V / Vm = 4.48 / 22.4 = 0.20 mol!",
    "At STP, molar volume Vm = 22.4 L/mol $\\implies$ n = V / Vm = 4.48 / 22.4 = 0.20 mol."
  ),

  // =========================================================================
  // UNIT 2: CHEMICAL KINETICS & EQUILIBRIUM (2)
  // =========================================================================

  // Lesson 01: Chemical Kinetics & Reaction Rates
  "les-g11-chem-01": chk(
    "g11c01-chk",
    "កំហាប់ប្រតិករ A ថយចុះពី 0.60 M មកនៅត្រឹម 0.45 M ក្នុងរយៈពេល 15 s។ គណនាល្បឿនមធ្យមនៃការបាត់បង់ A៖",
    "Reactant A concentration decreases from 0.60 M to 0.45 M over 15 s. Compute average disappearance rate v(A):",
    [
      ["v(A) = 0.010 M/s", "v(A) = 0.010 M/s"],
      ["v(A) = 0.020 M/s", "v(A) = 0.020 M/s"],
      ["v(A) = 0.030 M/s", "v(A) = 0.030 M/s"],
      ["v(A) = 0.005 M/s", "v(A) = 0.005 M/s"],
    ],
    "v(A) = -Δ[A]/Δt = -(0.45 - 0.60) / 15 = 0.15 / 15 = 0.010 M/s (ឬ mol·L⁻¹·s⁻¹)!",
    "v(A) = -Δ[A]/Δt = -(0.45 - 0.60) / 15 = 0.15 / 15 = 0.010 M/s."
  ),

  // Lesson 02: Chemical Equilibrium & Le Chatelier's Principle
  "les-g11-chem-02": chk(
    "g11c02-chk",
    "ចំពោះប្រតិកម្ម N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = -92 kJ) តើលក្ខខណ្ឌណាជួយបង្កើនទិន្នផល NH₃ អតិបរមា?",
    "For N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = -92 kJ), which condition maximizes NH₃ equilibrium yield?",
    [
      ["បង្កើនសម្ពាធ និងបន្ថយសីតុណ្ហភាព", "High pressure and lower temperature"],
      ["បន្ថយសម្ពាធ និងបង្កើនសីតុណ្ហភាព", "Low pressure and high temperature"],
      ["បង្កើនសីតុណ្ហភាពតែមួយមុខ", "High temperature alone"],
      ["បន្ថែមសារធាតុកាតាលីករតែមួយមុខ", "Adding catalyst alone"],
    ],
    "ខាងស្តាំមានម៉ូលឧស្ម័នតិចជាង (2 < 4) ដូច្នេះបង្កើនសម្ពាធរំកិលទៅមុខ។ ប្រតិកម្មបញ្ចេញកម្តៅ (ΔH < 0) ដូច្នេះបន្ថយសីតុណ្ហភាពរំកិលទៅមុខ!",
    "Right side has fewer gas moles (2 < 4), favored by high pressure. Exothermic reaction (ΔH < 0) is favored by lower temperature."
  ),

  // =========================================================================
  // UNIT 3: HYDROCARBONS: ALKANES, ALKENES & AROMATICS (3)
  // =========================================================================

  // Lesson 03: Organic Chemistry: Alkanes (CnH2n+2)
  "les-g11-chem-03": chk(
    "g11c03-chk",
    "តើសមាសធាតុ CH₃-CH(CH₃)-CH₂-CH₃ មានឈ្មោះជាផ្លូវការតាម IUPAC ដូចម្តេច?",
    "What is the systematic IUPAC name for CH₃-CH(CH₃)-CH₂-CH₃?",
    [
      ["2-methylbutane", "2-methylbutane"],
      ["3-methylbutane", "3-methylbutane"],
      ["pentane", "pentane"],
      ["2,2-dimethylpropane", "2,2-dimethylpropane"],
    ],
    "ខ្សែចម្បងមានកាបូន ៤ (butane) ហើយខ្នែងមេទីលស្ថិតនៅកាបូនទី ២ (រាប់ពីឆ្វេងមកជិតខ្នែងជាង) ឈ្មោះគឺ 2-methylbutane!",
    "Longest chain has 4 carbons (butane) with methyl substituent at carbon 2: 2-methylbutane."
  ),

  // Lesson 04: Unsaturated Hydrocarbons: Alkenes & Alkynes
  "les-g11-chem-04": chk(
    "g11c04-chk",
    "តាមច្បាប់ម៉ាកូនិកូវ តើប្រតិកម្មបូករវាងប្រូពែន (CH₃-CH=CH₂) ជាមួយ HBr ផ្តល់ផលចម្បងជាសមាសធាតុអ្វី?",
    "By Markovnikov's rule, what is the major product of HBr addition to propene (CH₃-CH=CH₂)?",
    [
      ["2-bromopropane (CH₃-CHBr-CH₃)", "2-bromopropane (CH₃-CHBr-CH₃)"],
      ["1-bromopropane (CH₃-CH₂-CH₂Br)", "1-bromopropane (CH₃-CH₂-CH₂Br)"],
      ["1,2-dibromopropane", "1,2-dibromopropane"],
      ["propane", "propane"],
    ],
    "អាតូម H ចូលភ្ជាប់នឹងកាបូន =CH₂ (មាន H ច្រើនជាង) ក្លាយជា -CH₃ ហើយ Br ចូលភ្ជាប់នឹង -CH= ក្លាយជា -CHBr- បង្កើត 2-bromopropane!",
    "H adds to the double-bonded carbon with more hydrogens (=CH₂ $\\to$ -CH₃), while Br bonds to the secondary carbon yielding 2-bromopropane."
  ),

  // Lesson 07: Aromatic Hydrocarbons: Benzene C6H6 & Substitution
  "les-g11-chem-07": chk(
    "g11c07-chk",
    "តើគេត្រូវការរេអាក់ទីហ្វ និងកាតាលីករអ្វីដើម្បីសំយោគប្រូម៉ូបង់សែន (C₆H₅Br) ពីបង់សែន (C₆H₆)?",
    "What reagent and catalyst are required to synthesize bromobenzene (C₆H₅Br) from benzene (C₆H₆)?",
    [
      ["Br₂ ដោយមានកាតាលីករ FeBr₃", "Br₂ with FeBr₃ catalyst"],
      ["ទឹកប្រូម (Br₂ aq) ក្នុងទីងងឹតគ្មានកាតាលីករ", "Bromine water without catalyst in darkness"],
      ["HBr ដោយមានកាតាលីករ Ni", "HBr with Ni catalyst"],
      ["NaBr ក្នុងមជ្ឈដ្ឋានអាស៊ីត", "NaBr in acidic solution"],
    ],
    "បង់សែនមានស្ថេរភាពរ៉េសូណង់ខ្ពស់ ទាមទារកាតាលីករអាស៊ីត Lewis ដូចជា FeBr₃ ដើម្បីបង្កើតអេឡិចត្រូភីល Br⁺ ធ្វើប្រតិកម្មជំនួស!",
    "Benzene requires a Lewis acid catalyst such as FeBr₃ to polarize Br₂ and form the Br⁺ electrophile for substitution."
  ),

  // =========================================================================
  // UNIT 4: OXYGEN ORGANICS: ALCOHOLS, ETHERS & CARBONYLS (3)
  // =========================================================================

  // Lesson 05: Alcohols: Classification, Properties & Oxidation
  "les-g11-chem-05": chk(
    "g11c05-chk",
    "តើសមាសធាតុ CH₃-CH(OH)-CH₃ (propan-2-ol) ជាអាល់កុលថ្នាក់ទីប៉ុន្មាន?",
    "What class of alcohol is propan-2-ol, CH₃-CH(OH)-CH₃?",
    [
      ["អាល់កុលថ្នាក់ទី II (Secondary 2°)", "Secondary alcohol (2°)"],
      ["អាល់កុលថ្នាក់ទី I (Primary 1°)", "Primary alcohol (1°)"],
      ["អាល់កុលថ្នាក់ទី III (Tertiary 3°)", "Tertiary alcohol (3°)"],
      ["មិនមែនជាអាល់កុលទេ", "Not an alcohol"],
    ],
    "កាបូនដែលផ្ទុកបង្គុំ -OH ភ្ជាប់នឹងកាបូន ២ ទៀត (-CH₃ ពីរ) ដូច្នេះវាជាអាល់កុលថ្នាក់ទី II (Secondary)!",
    "The carbon bonded to the -OH group is directly attached to 2 other carbons, making it a secondary (2°) alcohol."
  ),

  // Lesson 09: Ethers & Esterification Synthesis
  "les-g11-chem-09": chk(
    "g11c09-chk",
    "ហេតុអ្វីបានជាឌីមេទីលអេទែ (CH₃-O-CH₃) មានចំណុចរំពុះ (-24 °C) ទាបជាងអេតាណុល (C₂H₅OH, 78 °C) ដែលជាអ៊ីសូមែរបស់វា?",
    "Why does dimethyl ether (bp -24 °C) boil at a much lower temperature than its isomer ethanol (bp 78 °C)?",
    [
      ["អេទែគ្មានបង្គុំ -OH មិនអាចបង្កើតសម្ព័ន្ធអ៊ីដ្រូសែនរវាងម៉ូលេគុលខ្លួនឯង", "Ethers lack -OH and cannot form intermolecular hydrogen bonds with themselves"],
      ["អេទែមានម៉ាសម៉ូលតូចជាងអេតាណុល", "Ethers have lower molar mass"],
      ["អេតាណុលជាសមាសធាតុអ៊ីយ៉ុង", "Ethanol is an ionic compound"],
      ["អេទែមិនរលាយក្នុងខ្យល់", "Ethers are insoluble in air"],
    ],
    "ម៉ូលេគុលអេទែគ្មានអាតូម H ភ្ជាប់នឹង O ឡើយ ដូច្នេះមិនអាចបង្កើតសម្ព័ន្ធអ៊ីដ្រូសែនរវាងម៉ូលេគុលខ្លួនឯងបានទេ នាំឱ្យចំណុចរំពុះទាបខ្លាំង!",
    "Lacking hydroxyl groups, ether molecules cannot hydrogen-bond among themselves, yielding much weaker cohesive forces and lower boiling points."
  ),

  // Lesson 10: Aldehydes & Ketones: Carbonyl Chemistry & Identification Tests
  "les-g11-chem-10": chk(
    "g11c10-chk",
    "តើរេអាក់ទីហ្វណាអាចប្រើដើម្បីសម្គាល់អាល់ដេអ៊ីត (R-CHO) ពីសេតូន (R-CO-R')?",
    "Which reagents can definitively distinguish aldehydes (R-CHO) from ketones (R-CO-R')?",
    [
      ["រេអាក់ទីហ្វ Tollens (កញ្ចក់ប្រាក់) ឬ សូលុយស្យុង Fehling (កករក្រហមក្បឿង)", "Tollens' reagent (silver mirror) or Fehling's solution (brick-red precipitate)"],
      ["រេអាក់ទីហ្វ 2,4-DNP", "2,4-DNP reagent"],
      ["ក្រដាសសូចនាករ pH", "pH indicator paper"],
      ["ទឹកប្រូមក្នុងទីងងឹត", "Bromine water in darkness"],
    ],
    "អាល់ដេអ៊ីតមានលក្ខណៈរេដុករឹងមាំ អាចរេដុក Tollens (កញ្ចក់ប្រាក់) និង Fehling (កករក្រហមក្បឿង Cu₂O)។ រីឯសេតូនមិនមានប្រតិកម្មឡើយ!",
    "Aldehydes possess reducing ability, giving positive silver mirror (Tollens) and brick-red Cu₂O precipitate (Fehling) tests; ketones do not react."
  ),
  "les-g11-chem-11": chk(
    "g11c11-chk",
    "គណនាចំនួនម៉ូលនៃ CO₂ ដែលមានម៉ាស m = 22 g (M = 44 g/mol) ៖",
    "Calculate moles of CO₂ in 22 g (M = 44 g/mol):",
    [
      ["0.5 mol", "0.5 mol"],
      ["2.0 mol", "2.0 mol"],
      ["1.0 mol", "1.0 mol"],
      ["0.25 mol", "0.25 mol"],
    ],
    "n = m / M = 22 / 44 = 0.5 mol!",
    "n = 22 / 44 = 0.5 mol."
  ),
  "les-g11-chem-12": chk(
    "g11c12-chk",
    "តើលោហៈមួយណា **មិន** ធ្វើប្រតិកម្មជាមួយអាស៊ីត HCl រាវដើម្បីបញ្ចេញឧស្ម័ន H₂?",
    "Which metal does NOT react with dilute HCl to release H₂ gas?",
    [
      ["Cu (ទង់ដែង)", "Cu (Copper)"],
      ["Zn (ស័ង្កសី)", "Zn (Zinc)"],
      ["Fe (ដែក)", "Fe (Iron)"],
      ["Mg (ម៉ាញេស្យូម)", "Mg (Magnesium)"],
    ],
    "Cu ស្ថិតនៅក្រោយអ៊ីដ្រូសែន (H) ក្នុងស៊េរីសកម្មភាព ដូច្នេះមិនបញ្ចេញ H₂ ទេ!",
    "Copper lies below hydrogen in the activity series, so it does not displace H₂."
  ),
  "les-g11-chem-13": chk(
    "g11c13-chk",
    "ក្នុងថ្មពិល Zn-Cu (E°Cu = +0.34 V, E°Zn = -0.76 V) តើ E°cell ស្មើប៉ុន្មាន?",
    "In a Zn-Cu galvanic cell (E°Cu = +0.34 V, E°Zn = -0.76 V), find E°cell:",
    [
      ["+1.10 V", "+1.10 V"],
      ["-0.42 V", "-0.42 V"],
      ["+0.42 V", "+0.42 V"],
      ["+0.76 V", "+0.76 V"],
    ],
    "E°cell = E°cathode - E°anode = 0.34 - (-0.76) = +1.10 V!",
    "E°cell = 0.34 - (-0.76) = +1.10 V."
  ),
  "les-g11-chem-14": chk(
    "g11c14-chk",
    "ប្រតិកម្មដែលមាន ΔH < 0 ជាប្រតិកម្មប្រភេទណា?",
    "A chemical reaction with ΔH < 0 is:",
    [
      ["ប្រតិកម្មបញ្ចេញកម្ដៅ (Exothermic)", "Exothermic"],
      ["ប្រតិកម្មស្រូបកម្ដៅ (Endothermic)", "Endothermic"],
      ["ប្រតិកម្មលំនឹង", "At equilibrium"],
      ["គ្មានបម្រែបម្រួលថាមពល", "Thermoneutral"],
    ],
    "ΔH < 0 មានន័យថាប្រព័ន្ធបញ្ចេញកម្ដៅទៅបរិស្ថាន!",
    "ΔH < 0 means heat is released (exothermic)."
  ),
  "les-g11-chem-15": chk(
    "g11c15-chk",
    "តើកាតាលីករអ្វីដែលប្រើក្នុងលំនាំ Haber ផលិតអាម៉ូញ៉ាក់ NH₃?",
    "Which catalyst is used in the Haber process to make NH₃?",
    [
      ["ដែក (Fe)", "Iron (Fe)"],
      ["V₂O₅", "V₂O₅"],
      ["ផ្លាទីន (Pt)", "Platinum (Pt)"],
      ["MnO₂", "MnO₂"],
    ],
    "លំនាំ Haber (N₂ + 3H₂ ⇌ 2NH₃) ប្រើកាតាលីករ Fe!",
    "The Haber process uses an iron (Fe) catalyst."
  ),
  "les-g11-chem-16": chk(
    "g11c16-chk",
    "តាមគំរូ VSEPR តើម៉ូលេគុល CH₄ មានរាងធរណីមាត្រ និងមុំសម្ព័ន្ធប៉ុន្មាន?",
    "By VSEPR, what is the geometry and bond angle of CH₄?",
    [
      ["ចតុមុខ (109.5°)", "Tetrahedral (109.5°)"],
      ["បន្ទាត់ត្រង់ (180°)", "Linear (180°)"],
      ["ត្រីកោណរាប (120°)", "Trigonal planar (120°)"],
      ["មុំកែង (90°)", "Square planar (90°)"],
    ],
    "CH₄ មានសម្ព័ន្ធទោល ៤ ជុំវិញ C បង្កើតរាងចតុមុខមុំ 109.5°!",
    "CH₄ has 4 bonding pairs around C, giving tetrahedral geometry (109.5°)."
  ),
  "les-g11-chem-17": chk(
    "g11c17-chk",
    "អាស៊ីតអាសេទិច (CH₃COOH) ធ្វើប្រតិកម្មជាមួយអេតាណុល (C₂H₅OH) បង្កើតបានផលិតផលសរីរាង្គអ្វី?",
    "Acetic acid (CH₃COOH) reacting with ethanol (C₂H₅OH) forms:",
    [
      ["អេទីលអាសេតាត (អេស្ទែរ)", "Ethyl acetate (an ester)"],
      ["អេទែ", "An ether"],
      ["អាល់ដេអ៊ីត", "An aldehyde"],
      ["សេតូន", "A ketone"],
    ],
    "អាស៊ីតកាបុកស៊ីលិច + អាល់កុល ⇌ អេស្ទែរ + ទឹក!",
    "Carboxylic acid + alcohol ⇌ ester + water."
  ),
};

const RAW_G11_CHEM_EXERCISES: Record<string, PracticeExercise[]> = {
  // =========================================================================
  // UNIT 1: IDEAL GAS LAWS & PV = nRT (2)
  // =========================================================================

  "les-g11-chem-06": [
    ex(
      "ex-g11-chem-06-1",
      "គណនាសម្ពាធឧស្ម័នតាមសមីការសភាព PV = nRT",
      "Gas Pressure Calculation via Ideal Gas Law",
      "ធុងមួយមានមាឌ V = 10.0 L ផ្ទុកឧស្ម័នបរិសុទ្ធ n = 0.50 mol នៅសីតុណ្ហភាព T = 300 K។ គណនាសម្ពាធ P ក្នុងធុង (យក R = 0.0821 L·atm/(mol·K))៖",
      "A 10.0 L container holds 0.50 mol of ideal gas at T = 300 K. Compute pressure P in atm (R = 0.0821 L·atm/(mol·K)):",
      "P = \\frac{n \\cdot R \\cdot T}{V}",
      [
        ["P ≈ 1.23 atm", "P ≈ 1.23 atm"],
        ["P ≈ 2.46 atm", "P ≈ 2.46 atm"],
        ["P ≈ 0.62 atm", "P ≈ 0.62 atm"],
        ["P ≈ 12.3 atm", "P ≈ 12.3 atm"],
      ],
      "P = (n · R · T) / V = (0.50 × 0.0821 × 300) / 10.0 = 12.315 / 10.0 ≈ 1.23 atm។",
      "P = (0.50 × 0.0821 × 300) / 10.0 = 12.315 / 10.0 ≈ 1.23 atm.",
      "P = nRT / V ដោយ R = 0.0821 L·atm/(mol·K)!"
    ),
  ],

  "les-g11-chem-08": [
    ex(
      "ex-g11-chem-08-1",
      "គណនាសម្ពាធដោយឡែក Dalton ក្នុងល្បាយឧស្ម័ន",
      "Dalton's Partial Pressure Calculation in Gas Mixture",
      "ធុងមួយផ្ទុកឧស្ម័ន N₂ ចំនួន 3.0 mol និង O₂ ចំនួន 1.0 mol នៅក្រោមសម្ពាធសរុប P_total = 8.0 atm។ គណនាសម្ពាធដោយឡែកនៃឧស្ម័ននីមួយៗ៖",
      "A container holds 3.0 mol N₂ and 1.0 mol O₂ under total pressure P_total = 8.0 atm. Find the partial pressures:",
      "P_i = X_i \\cdot P_{\\text{total}} = \\frac{n_i}{n_{\\text{total}}} \\cdot P_{\\text{total}}",
      [
        ["P(N₂) = 6.0 atm និង P(O₂) = 2.0 atm", "P(N₂) = 6.0 atm and P(O₂) = 2.0 atm"],
        ["P(N₂) = 4.0 atm និង P(O₂) = 4.0 atm", "P(N₂) = 4.0 atm and P(O₂) = 4.0 atm"],
        ["P(N₂) = 5.0 atm និង P(O₂) = 3.0 atm", "P(N₂) = 5.0 atm and P(O₂) = 3.0 atm"],
        ["P(N₂) = 2.0 atm និង P(O₂) = 6.0 atm", "P(N₂) = 2.0 atm and P(O₂) = 6.0 atm"],
      ],
      "n_total = 3.0 + 1.0 = 4.0 mol។ X(N₂) = 3/4 = 0.75 នាំឱ្យ P(N₂) = 0.75 × 8.0 = 6.0 atm។ X(O₂) = 1/4 = 0.25 នាំឱ្យ P(O₂) = 0.25 × 8.0 = 2.0 atm!",
      "n_total = 4.0 mol. P(N₂) = (3/4) × 8.0 = 6.0 atm. P(O₂) = (1/4) × 8.0 = 2.0 atm.",
      "Pi = (ni / n_total) × P_total!"
    ),
  ],

  // =========================================================================
  // UNIT 2: CHEMICAL KINETICS & EQUILIBRIUM (2)
  // =========================================================================

  "les-g11-chem-01": [
    ex(
      "ex-g11-chem-01-1",
      "ទំនាក់ទំនងស្តូស៊ូម៉ែត្រនៃល្បឿនប្រតិកម្ម",
      "Stoichiometric Reaction Rate Relations",
      "ចំពោះប្រតិកម្ម 2NO₂(g) → 2NO(g) + O₂(g) ប្រសិនបើល្បឿនបាត់បង់ NO₂ គឺ v(NO₂) = 0.040 M/s គណនាល្បឿនកកើត O₂៖",
      "For 2NO₂(g) → 2NO(g) + O₂(g), if disappearance rate v(NO₂) = 0.040 M/s, compute appearance rate v(O₂):",
      "v = -\\frac{1}{2} \\frac{\\Delta [\\text{NO}_2]}{\\Delta t} = +\\frac{\\Delta [\\text{O}_2]}{\\Delta t} \\implies v(\\text{O}_2) = \\frac{1}{2} v(\\text{NO}_2)",
      [
        ["v(O₂) = 0.020 M/s", "v(O₂) = 0.020 M/s"],
        ["v(O₂) = 0.040 M/s", "v(O₂) = 0.040 M/s"],
        ["v(O₂) = 0.080 M/s", "v(O₂) = 0.080 M/s"],
        ["v(O₂) = 0.010 M/s", "v(O₂) = 0.010 M/s"],
      ],
      "តាមសមីការមេគុណ NO₂ គឺ ២ ឯ O₂ គឺ ១។ ដូច្នេះ v(O₂) = 1/2 × v(NO₂) = 0.5 × 0.040 = 0.020 M/s!",
      "Stoichiometric ratio: v(O₂) = (1/2) × v(NO₂) = 0.5 × 0.040 = 0.020 M/s.",
      "ល្បឿនកកើត O₂ ស្មើនឹងពាក់កណ្តាលនៃល្បឿនបាត់បង់ NO₂!"
    ),
  ],

  "les-g11-chem-02": [
    ex(
      "ex-g11-chem-02-1",
      "គណនាថេរលំនឹង Kc នៃប្រតិកម្មសមតុល្យ",
      "Equilibrium Constant Kc Calculation",
      "ចំពោះប្រតិកម្ម A(aq) + B(aq) ⇌ C(aq) + D(aq) នៅលំនឹងគេវាស់កំហាប់ [A] = 0.20 M, [B] = 0.20 M, [C] = 0.40 M, [D] = 0.40 M។ គណនា Kc៖",
      "For A(aq) + B(aq) ⇌ C(aq) + D(aq), equilibrium concentrations are [A] = 0.20 M, [B] = 0.20 M, [C] = 0.40 M, [D] = 0.40 M. Find Kc:",
      "K_c = \\frac{[C] \\cdot [D]}{[A] \\cdot [B]}",
      [
        ["Kc = 4.0", "Kc = 4.0"],
        ["Kc = 2.0", "Kc = 2.0"],
        ["Kc = 1.0", "Kc = 1.0"],
        ["Kc = 0.25", "Kc = 0.25"],
      ],
      "Kc = ([C] · [D]) / ([A] · [B]) = (0.40 × 0.40) / (0.20 × 0.20) = 0.16 / 0.04 = 4.0!",
      "Kc = (0.40 × 0.40) / (0.20 × 0.20) = 0.16 / 0.04 = 4.0.",
      "Kc = [ផល] / [ប្រតិករ]!"
    ),
  ],

  // =========================================================================
  // UNIT 3: HYDROCARBONS: ALKANES, ALKENES & AROMATICS (3)
  // =========================================================================

  "les-g11-chem-03": [
    ex(
      "ex-g11-chem-03-1",
      "ស្តូស៊ូម៉ែត្រចំហេះសព្វនៃមេតាន CH4",
      "Stoichiometric Combustion of Methane CH4",
      "ដុតមេតាន m = 16.0 g (CH₄, M = 16.0 g/mol) ក្នុងអុកស៊ីសែនលើសតាម CH₄ + 2O₂ → CO₂ + 2H₂O។ គណនាម៉ាស CO₂ និង H₂O ទទួលបាន៖",
      "Burning 16.0 g of methane (CH₄, M = 16.0 g/mol) via CH₄ + 2O₂ → CO₂ + 2H₂O yields what masses of CO₂ and H₂O?",
      "n(\\text{CH}_4) = \\frac{m}{M} = 1.0\\,\\text{mol} \\implies m(\\text{CO}_2) = n \\cdot M_{\\text{CO}_2}, \\quad m(\\text{H}_2\\text{O}) = 2n \\cdot M_{\\text{H}_2\\text{O}}",
      [
        ["m(CO₂) = 44.0 g និង m(H₂O) = 36.0 g", "m(CO₂) = 44.0 g and m(H₂O) = 36.0 g"],
        ["m(CO₂) = 22.0 g និង m(H₂O) = 18.0 g", "m(CO₂) = 22.0 g and m(H₂O) = 18.0 g"],
        ["m(CO₂) = 44.0 g និង m(H₂O) = 18.0 g", "m(CO₂) = 44.0 g and m(H₂O) = 18.0 g"],
        ["m(CO₂) = 88.0 g និង m(H₂O) = 72.0 g", "m(CO₂) = 88.0 g and m(H₂O) = 72.0 g"],
      ],
      "n(CH₄) = 16.0 / 16.0 = 1.0 mol។ n(CO₂) = 1.0 mol នាំឱ្យ m = 1.0 × 44.0 = 44.0 g។ n(H₂O) = 2.0 mol នាំឱ្យ m = 2.0 × 18.0 = 36.0 g!",
      "n(CH₄) = 1.0 mol. Yields 1.0 mol CO₂ (44.0 g) and 2.0 mol H₂O (36.0 g).",
      "1 mol CH₄ បង្កើត 1 mol CO₂ (44 g) និង 2 mol H₂O (36 g)!"
    ),
  ],

  "les-g11-chem-04": [
    ex(
      "ex-g11-chem-04-1",
      "ប្រតិកម្មបូកទឹកប្រូមលើអេទីឡែន C2H4",
      "Bromine Addition Stoichiometry on Ethene C2H4",
      "គេឱ្យអេទីឡែន m = 2.80 g (C₂H₄, M = 28.0 g/mol) ធ្វើប្រតិកម្មបូកសព្វជាមួយ Br₂ តាម C₂H₄ + Br₂ → C₂H₄Br₂។ រកម៉ាស Br₂ ចូលរួម (M = 160.0 g/mol)៖",
      "2.80 g of ethene (C₂H₄, M = 28.0 g/mol) reacts completely via C₂H₄ + Br₂ → C₂H₄Br₂. Find mass of Br₂ consumed (M = 160.0 g/mol):",
      "n(\\text{C}_2\\text{H}_4) = \\frac{m}{M} = 0.10\\,\\text{mol} \\implies m(\\text{Br}_2) = n \\cdot M_{\\text{Br}_2}",
      [
        ["m(Br₂) = 16.0 g", "m(Br₂) = 16.0 g"],
        ["m(Br₂) = 32.0 g", "m(Br₂) = 32.0 g"],
        ["m(Br₂) = 8.0 g", "m(Br₂) = 8.0 g"],
        ["m(Br₂) = 1.60 g", "m(Br₂) = 1.60 g"],
      ],
      "n(C₂H₄) = 2.80 / 28.0 = 0.10 mol។ សមាមាត្រ ១:១ នាំឱ្យ n(Br₂) = 0.10 mol។ ម៉ាស Br₂ = 0.10 × 160.0 = 16.0 g!",
      "n(ethene) = 2.80 / 28.0 = 0.10 mol. Consumes 0.10 mol Br₂: m = 0.10 × 160.0 = 16.0 g.",
      "សមាមាត្រម៉ូល ១:១ រវាង C₂H₄ និង Br₂!"
    ),
  ],

  "les-g11-chem-07": [
    ex(
      "ex-g11-chem-07-1",
      "ស្តូស៊ូម៉ែត្រនីត្រាតកម្មបង់សែន C6H6",
      "Nitration Stoichiometry of Benzene C6H6",
      "គេឱ្យបង់សែន m = 7.80 g (C₆H₆, M = 78.0 g/mol) ធ្វើប្រតិកម្មនីត្រាតកម្មតាម C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O។ រកម៉ាសនីត្រូបង់សែនតាមទ្រឹស្តី (M = 123.0 g/mol)៖",
      "7.80 g of benzene (M = 78.0 g/mol) is nitrated via C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O. Find theoretical yield of nitrobenzene (M = 123.0 g/mol):",
      "n(\\text{C}_6\\text{H}_6) = \\frac{7.80}{78.0} = 0.10\\,\\text{mol} \\implies m = n \\cdot M_{\\text{nitrobenzene}}",
      [
        ["m = 12.3 g", "m = 12.3 g"],
        ["m = 24.6 g", "m = 24.6 g"],
        ["m = 6.15 g", "m = 6.15 g"],
        ["m = 15.6 g", "m = 15.6 g"],
      ],
      "n(បង់សែន) = 7.80 / 78.0 = 0.10 mol។ តាមសមីការ n(C₆H₅NO₂) = 0.10 mol។ ម៉ាស = 0.10 × 123.0 = 12.3 g!",
      "n(benzene) = 7.80 / 78.0 = 0.10 mol $\\implies$ n(nitrobenzene) = 0.10 mol. Mass = 0.10 × 123.0 = 12.3 g.",
      "n = 0.10 mol គុណនឹង 123 g/mol!"
    ),
  ],

  // =========================================================================
  // UNIT 4: OXYGEN ORGANICS: ALCOHOLS, ETHERS & CARBONYLS (3)
  // =========================================================================

  "les-g11-chem-05": [
    ex(
      "ex-g11-chem-05-1",
      "អុកស៊ីតកម្មអេតាណុលជាអាស៊ីតអេតាណូអ៊ិច",
      "Ethanol Oxidation to Ethanoic Acid",
      "គេអុកស៊ីតកម្មអេតាណុល m = 9.20 g (C₂H₅OH, M = 46.0 g/mol) សព្វទៅជាអាស៊ីតអេតាណូអ៊ិចតាម C₂H₅OH + 2[O] → CH₃COOH + H₂O។ រកម៉ាសអាស៊ីតទទួលបាន (M = 60.0 g/mol)៖",
      "Completely oxidizing 9.20 g ethanol (M = 46.0 g/mol) via C₂H₅OH + 2[O] → CH₃COOH + H₂O yields what mass of ethanoic acid (M = 60.0 g/mol)?",
      "n(\\text{C}_2\\text{H}_5\\text{OH}) = \\frac{9.20}{46.0} = 0.20\\,\\text{mol} \\implies m(\\text{acid}) = n \\cdot M_{\\text{acid}}",
      [
        ["m = 12.0 g", "m = 12.0 g"],
        ["m = 6.0 g", "m = 6.0 g"],
        ["m = 24.0 g", "m = 24.0 g"],
        ["m = 9.20 g", "m = 9.20 g"],
      ],
      "n(អេតាណុល) = 9.20 / 46.0 = 0.20 mol។ តាមសមីការ n(CH₃COOH) = 0.20 mol។ ម៉ាសអាស៊ីត = 0.20 × 60.0 = 12.0 g!",
      "n(ethanol) = 9.20 / 46.0 = 0.20 mol $\\implies$ n(ethanoic acid) = 0.20 mol. Mass = 0.20 × 60.0 = 12.0 g.",
      "n = 0.20 mol គុណនឹង 60 g/mol!"
    ),
  ],

  "les-g11-chem-09": [
    ex(
      "ex-g11-chem-09-1",
      "គណនាបរិមាណអេស្ទែនៅលំនឹងអេស្ទែរកម្ម",
      "Equilibrium Ester Quantity Calculation",
      "គេលាយអាស៊ីត CH₃COOH ចំនួន 1.0 mol និងអេតាណុល C₂H₅OH ចំនួន 1.0 mol ដោយមានថេរលំនឹង Kc = 4.0។ គណនាចំនួនម៉ូលអេស្ទែកកើតនៅលំនឹង៖",
      "Mixing 1.0 mol CH₃COOH and 1.0 mol C₂H₅OH with Kc = 4.0 yields what moles of ethyl ethanoate at equilibrium?",
      "K_c = \\frac{x^2}{(1 - x)^2} = 4.0 \\implies \\frac{x}{1 - x} = 2.0 \\implies x = 2 - 2x \\implies 3x = 2",
      [
        ["x ≈ 0.67 mol", "x ≈ 0.67 mol"],
        ["x = 0.50 mol", "x = 0.50 mol"],
        ["x = 0.80 mol", "x = 0.80 mol"],
        ["x = 0.33 mol", "x = 0.33 mol"],
      ],
      "Kc = x² / (1 - x)² = 4.0 នាំឱ្យ x / (1 - x) = 2.0 នាំឱ្យ x = 2 - 2x នាំឱ្យ 3x = 2 នាំឱ្យ x = 2/3 ≈ 0.67 mol!",
      "Kc = x² / (1 - x)² = 4.0 $\\implies$ x / (1 - x) = 2.0 $\\implies$ 3x = 2 $\\implies$ x ≈ 0.67 mol.",
      "បំពាក់រ៉ាឌីកាល់ការ៉េ៖ x/(1-x) = √4 = 2!"
    ),
  ],

  "les-g11-chem-10": [
    ex(
      "ex-g11-chem-10-1",
      "ស្តូស៊ូម៉ែត្រតេស្តកញ្ចក់ប្រាក់ Tollens",
      "Tollens' Silver Mirror Test Stoichiometry",
      "អេតាណាល់ n = 0.10 mol (CH₃CHO) ធ្វើប្រតិកម្មសព្វជាមួយរេអាក់ទីហ្វ Tollens តាម CH₃CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → CH₃COO⁻ + 2Ag↓ + 4NH₃ + 2H₂O។ រកម៉ាសប្រាក់ Ag កកើត (M = 108 g/mol)៖",
      "0.10 mol of ethanal reacts completely with Tollens' reagent yielding metallic silver: CH₃CHO + 2Ag⁺ → 2Ag↓. Find mass of silver deposited (M = 108 g/mol):",
      "n(\\text{Ag}) = 2 \\times n(\\text{aldehyde}) = 2 \\times 0.10 = 0.20\\,\\text{mol} \\implies m(\\text{Ag}) = n \\cdot M_{\\text{Ag}}",
      [
        ["m(Ag) = 21.6 g", "m(Ag) = 21.6 g"],
        ["m(Ag) = 10.8 g", "m(Ag) = 10.8 g"],
        ["m(Ag) = 43.2 g", "m(Ag) = 43.2 g"],
        ["m(Ag) = 5.4 g", "m(Ag) = 5.4 g"],
      ],
      "តាមសមីការ ១ mol អាល់ដេអ៊ីត បង្កើត ២ mol ប្រាក់ Ag។ នាំឱ្យ n(Ag) = 2 × 0.10 = 0.20 mol។ ម៉ាសប្រាក់ = 0.20 × 108 = 21.6 g!",
      "Stoichiometry: 1 mol aldehyde yields 2 mol Ag $\\implies$ n(Ag) = 0.20 mol. Mass = 0.20 × 108 = 21.6 g.",
      "n(Ag) = 2 × n(aldehyde) = 0.20 mol!"
    ),
  ],
  "les-g11-chem-11": [
    ex(
      "ex-g11-chem-11-1",
      "មាឌឧស្ម័ននៅលក្ខខណ្ឌស្តង់ដារ",
      "Gas Volume at STP",
      "គណនាមាឌឧស្ម័ន O₂ ចំនួន 0.25 mol នៅលក្ខខណ្ឌធម្មតា STP (V_m = 22.4 L/mol) ៖",
      "Find the volume of 0.25 mol O₂ gas at STP (V_m = 22.4 L/mol):",
      "V = n \\times V_m",
      [
        ["5.6 L", "5.6 L"],
        ["11.2 L", "11.2 L"],
        ["22.4 L", "22.4 L"],
        ["44.8 L", "44.8 L"],
      ],
      "$V = 0.25 \\times 22.4 = 5.6\\text{ L}$។",
      "V = 0.25 × 22.4 = 5.6 L.",
      "1 mol ឧស្ម័ននៅ STP មានមាឌ 22.4 L!"
    ),
  ],
  "les-g11-chem-12": [
    ex(
      "ex-g11-chem-12-1",
      "យោបកលោហៈដែក",
      "Iron Extraction",
      "ក្នុងឡស្លដែក រ៉ែអេម៉ាទីត Fe₂O₃ ត្រូវបានរេដុកដោយឧស្ម័នអ្វី?",
      "In a blast furnace, hematite Fe₂O₃ is reduced primarily by:",
      "\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\to 2\\text{Fe} + 3\\text{CO}_2",
      [
        ["CO (កាបូនម៉ូណូអុកស៊ីត)", "CO (Carbon monoxide)"],
        ["O₂ (អុកស៊ីសែន)", "O₂ (Oxygen)"],
        ["N₂ (អាសូត)", "N₂ (Nitrogen)"],
        ["H₂O (ចំហាយទឹក)", "H₂O (Steam)"],
      ],
      "$\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\to 2\\text{Fe} + 3\\text{CO}_2$។",
      "CO reduces Fe₂O₃ to metallic iron.",
      "លោហៈមធ្យមយោបកដោយរេដុកម្មនឹង C ឬ CO!"
    ),
  ],
  "les-g11-chem-13": [
    ex(
      "ex-g11-chem-13-1",
      "រកចំនួនអុកស៊ីតកម្ម",
      "Oxidation Number",
      "រកចំនួនអុកស៊ីតកម្មរបស់ Mn ក្នុង KMnO₄ (K = +1, O = -2) ៖",
      "Find the oxidation number of Mn in KMnO₄ (K = +1, O = -2):",
      "+1 + x + 4(-2) = 0",
      [
        ["+7", "+7"],
        ["+5", "+5"],
        ["+4", "+4"],
        ["+6", "+6"],
      ],
      "$1 + x - 8 = 0 \\implies x = +7$។",
      "1 + x - 8 = 0 ⇒ x = +7.",
      "ផលបូកចំនួនអុកស៊ីតកម្មក្នុងម៉ូលេគុលណឺតស្មើ 0!"
    ),
  ],
  "les-g11-chem-14": [
    ex(
      "ex-g11-chem-14-1",
      "កម្ដៅប្រតិកម្ម",
      "Enthalpy of Combustion",
      "ចំហេះមេតាន CH₄ បញ្ចេញកម្ដៅ 890 kJ/mol (ΔH = -890 kJ/mol)។ ដុតមេតាន 0.5 mol បញ្ចេញកម្ដៅប៉ុន្មាន?",
      "Methane combustion has ΔH = -890 kJ/mol. Burning 0.5 mol releases:",
      "Q = n \\times |\\Delta H|",
      [
        ["445 kJ", "445 kJ"],
        ["890 kJ", "890 kJ"],
        ["1780 kJ", "1780 kJ"],
        ["222.5 kJ", "222.5 kJ"],
      ],
      "$0.5 \\times 890 = 445\\text{ kJ}$។",
      "0.5 × 890 = 445 kJ.",
      "ថាមពលបញ្ចេញសមាមាត្រនឹងចំនួនម៉ូល!"
    ),
  ],
  "les-g11-chem-15": [
    ex(
      "ex-g11-chem-15-1",
      "លំនាំ Contact ផលិត H₂SO₄",
      "Contact Process",
      "ក្នុងលំនាំ Contact ផលិតអាស៊ីតស៊ុលផួរិច តើកាតាលីករអ្វីត្រូវបានប្រើដើម្បីបំប្លែង SO₂ ទៅ SO₃?",
      "Which catalyst converts SO₂ to SO₃ in the Contact process?",
      "2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3",
      [
        ["V₂O₅", "V₂O₅"],
        ["Fe", "Fe"],
        ["Cu", "Cu"],
        ["NaOH", "NaOH"],
      ],
      "ប្រើកាតាលីករវ៉ាណាដ្យូមប៉ង់តាអុកស៊ីត $\\text{V}_2\\text{O}_5$!",
      "Vanadium(V) oxide (V₂O₅) is the Contact process catalyst.",
      "Contact = V₂O₅; Haber = Fe!"
    ),
  ],
  "les-g11-chem-16": [
    ex(
      "ex-g11-chem-16-1",
      "មុំសម្ព័ន្ធក្នុងទឹក H₂O",
      "Water Bond Angle",
      "ហេតុអ្វីមុំសម្ព័ន្ធ H-O-H ក្នុង H₂O (104.5°) តូចជាងមុំក្នុង CH₄ (109.5°)?",
      "Why is the H-O-H bond angle in H₂O (104.5°) smaller than in CH₄ (109.5°)?",
      "\\text{2 lone pairs on O}",
      [
        ["គូអេឡិចត្រុងសេរី ២ លើ O រុញច្រានខ្លាំង", "2 lone pairs on O repel bonding pairs more strongly"],
        ["O មានម៉ាសធំជាង C", "Oxygen is heavier than carbon"],
        ["ទឹកជាវត្ថុរាវ", "Water is a liquid"],
        ["H₂O មានសម្ព័ន្ធទ្វេ", "H₂O has double bonds"],
      ],
      "អុកស៊ីសែនមានគូអេឡិចត្រុងសេរី ២ គូ ដែលរុញច្រានសម្ព័ន្ធ O-H ឱ្យខិតជិតគ្នា!",
      "Two lone pairs on oxygen exert stronger repulsion, compressing the H-O-H angle.",
      "Lone-pair repulsion > bonding-pair repulsion!"
    ),
  ],
  "les-g11-chem-17": [
    ex(
      "ex-g11-chem-17-1",
      "អាស៊ីតកាបុកស៊ីលិច + បាស",
      "Carboxylic Acid Neutralization",
      "អាស៊ីតអាសេទិច 0.2 mol ធ្វើប្រតិកម្មសព្វជាមួយ NaOH ។ រកចំនួនម៉ូលអំបិល CH₃COONa កកើត៖",
      "0.2 mol of CH₃COOH reacts completely with NaOH. Moles of CH₃COONa formed?",
      "\\text{CH}_3\\text{COOH} + \\text{NaOH} \\to \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O}",
      [
        ["0.2 mol", "0.2 mol"],
        ["0.1 mol", "0.1 mol"],
        ["0.4 mol", "0.4 mol"],
        ["0.05 mol", "0.05 mol"],
      ],
      "សមាមាត្រ 1:1 $\\implies n(\\text{CH}_3\\text{COONa}) = 0.2\\text{ mol}$។",
      "1:1 stoichiometry gives 0.2 mol.",
      "អាស៊ីតម៉ូណូកាបុកស៊ីលិច + NaOH (1:1)!"
    ),
  ],
};

export function getG11ChemistryInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G11_CHEM_EXERCISES[lessonId];
}
