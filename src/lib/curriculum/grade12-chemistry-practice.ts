import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_CHEM_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-chem-01": chk(
    "g12c01-chk",
    "ក្នុងប្រតិកម្ម 2 N₂O₅ -> 4 NO₂ + O₂ កំហាប់ N₂O₅ ថយចុះពី 0.10 M មក 0.04 M ក្នុង Δt = 30 s។ គណនាល្បឿនមធ្យម v_m(N₂O₅)៖",
    "In 2 N₂O₅ -> 4 NO₂ + O₂, [N₂O₅] drops from 0.10 M to 0.04 M in Δt = 30 s. Compute average rate v_m(N₂O₅):",
    [
      ["v_m = 0.002 mol/(L·s) = 2 × 10⁻³ M/s", "v_m = 2 × 10⁻³ M/s"],
      ["v_m = 0.06 M/s", "v_m = 0.06 M/s"],
      ["v_m = 0.001 M/s", "v_m = 0.001 M/s"],
      ["v_m = 4 × 10⁻³ M/s", "v_m = 4 × 10⁻³ M/s"],
    ],
    "v_m(N₂O₅) = -Δ[N₂O₅] / Δt = -(0.04 - 0.10) / 30 = 0.06 / 30 = 0.002 M/s = 2 × 10⁻³ M/s!",
    "v_m = -Δ[N₂O₅] / Δt = 0.06 / 30 = 2 × 10⁻³ M/s."
  ),
  "les-g12-chem-02": chk(
    "g12c02-chk",
    "នៅលំនឹងប្រតិកម្ម N₂O₄(g) ⇌ 2 NO₂(g) មាន [N₂O₄] = 0.05 M និង [NO₂] = 0.10 M។ គណនាថេរលំនឹង Kc៖",
    "At equilibrium for N₂O₄ ⇌ 2 NO₂, [N₂O₄] = 0.05 M and [NO₂] = 0.10 M. Compute Kc:",
    [
      ["Kc = 0.20 M", "Kc = 0.20 M"],
      ["Kc = 2.0 M", "Kc = 2.0 M"],
      ["Kc = 0.05 M", "Kc = 0.05 M"],
      ["Kc = 0.005 M", "Kc = 0.005 M"],
    ],
    "Kc = [NO₂]² / [N₂O₄] = (0.10)² / 0.05 = 0.01 / 0.05 = 0.20 M!",
    "Kc = [NO₂]² / [N₂O₄] = 0.01 / 0.05 = 0.20 M."
  ),
  "les-g12-chem-03": chk(
    "g12c03-chk",
    "គេធ្វើអត្រាកម្ម V_a = 20 mL នៃសូលុយស្យុង HCl ដោយ NaOH 0.1 M។ ត្រង់សមមូលគេចំណាយ NaOH អស់ V_b = 25 mL។ រក C_a៖",
    "Titrating V_a = 20 mL of HCl with 0.1 M NaOH requires V_b = 25 mL NaOH at equivalence. Find C_a:",
    [
      ["C_a = 0.125 M", "C_a = 0.125 M"],
      ["C_a = 0.08 M", "C_a = 0.08 M"],
      ["C_a = 0.20 M", "C_a = 0.20 M"],
      ["C_a = 0.10 M", "C_a = 0.10 M"],
    ],
    "C_a · V_a = C_b · V_b => C_a × 20 = 0.1 × 25 = 2.5 => C_a = 2.5 / 20 = 0.125 M!",
    "C_a V_a = C_b V_b => C_a = (0.1 × 25) / 20 = 0.125 M."
  ),
  "les-g12-chem-04": chk(
    "g12c04-chk",
    "តើសមាសធាតុ CH₃-COO-C₂H₅ មានឈ្មោះអន្តរជាតិ (IUPAC) យ៉ាងដូចម្តេច?",
    "What is the IUPAC name of ester CH₃-COO-C₂H₅?",
    [
      ["អេទីលអេតាណូអាត (Ethyl ethanoate ឬ Ethyl acetate)", "Ethyl ethanoate"],
      ["មេទីលប្រូប៉ាណូអាត (Methyl propanoate)", "Methyl propanoate"],
      ["អេទីលមេតាណូអាត (Ethyl methanoate)", "Ethyl methanoate"],
      ["អាស៊ីតអេតាណូអ៊ិច", "Ethanoic acid"],
    ],
    "ផ្នែកអាល់គីលភ្ជាប់អុកស៊ីសែនគឺ អេទីល (-C₂H₅); ផ្នែកអាស៊ីតមានកាបូនពីរគឺ អេតាណូអាត (CH₃COO-) នាំឱ្យឈ្មោះ អេទីលអេតាណូអាត!",
    "Alkyl on oxygen is ethyl (-C₂H₅); acyl chain has 2 carbons (ethanoate) => ethyl ethanoate."
  ),
  "les-g12-chem-05": chk(
    "g12c05-chk",
    "ក្នុងពីល Zn-Cu តើអេឡិចត្រុងរត់តាមខ្សែចម្លងក្រៅពីណាទៅណា?",
    "In a Zn-Cu galvanic cell, which way do electrons flow through the external wire?",
    [
      ["ពីបន្ទះស័ង្កសី Zn (អាណូត -) ទៅបន្ទះទង់ដែង Cu (កាតូត +)", "ពី Zn (-) ទៅ Cu (+)"],
      ["ពីបន្ទះទង់ដែង Cu ទៅបន្ទះស័ង្កសី Zn", "ពី Cu ទៅ Zn"],
      ["កាត់តាមស្ពានអំបិល", "កាត់តាមស្ពានអំបិល"],
      ["គ្មានចលនាអេឡិចត្រុងទេ", "គ្មានចលនា"],
    ],
    "អេឡិចត្រុងរបូតចេញពីអាណូត Zn (អុកស៊ីតកម្ម) រត់តាមខ្សែក្រៅទៅកាន់កាតូត Cu (រេដុកម្ម)!",
    "Electrons flow from anode Zn (oxidation) through external wire to cathode Cu (reduction)."
  ),
  "les-g12-chem-06": chk(
    "g12c06-chk",
    "តើកាតាលីករជួយបន្ថយបរិមាណថាមពលណាដើម្បីឱ្យប្រតិកម្មគីមីកើតឡើងលឿនជាងមុន?",
    "Which energy quantity does a catalyst lower to accelerate a chemical reaction?",
    [
      ["ថាមពលសកម្មកម្ម E_a (Activation Energy)", "ថាមពលសកម្មកម្ម E_a (Activation Energy)"],
      ["កម្តៅប្រតិកម្ម ΔH (Enthalpy)", "កម្តៅប្រតិកម្ម ΔH (Enthalpy)"],
      ["ថាមពលសេរី ហ្គីប ΔG", "ថាមពលសេរី ហ្គីប ΔG"],
      ["ថាមពលស៊ីនេទិចសរុប", "ថាមពលស៊ីនេទិចសរុប"],
    ],
    "កាតាលីករបន្ថយថាមពលសកម្មកម្ម E_a ដោយផ្តល់ផ្លូវប្រតិកម្មថ្មី ដោយមិនប្រែប្រួល ΔH ឡើយ!",
    "A catalyst lowers activation energy E_a without altering reaction enthalpy ΔH."
  ),
  "les-g12-chem-07": chk(
    "g12c07-chk",
    "ប្រតិកម្ម 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) បញ្ចេញកម្តៅ (ΔH < 0)។ តើត្រូវធ្វើដូចម្តេចដើម្បីទទួលបាន SO₃ កាន់តែច្រើន?",
    "2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) is exothermic (ΔH < 0). How can one maximize the yield of SO₃?",
    [
      ["បង្កើនសម្ពាធ និងបញ្ចុះសីតុណ្ហភាព", "បង្កើនសម្ពាធ និងបញ្ចុះសីតុណ្ហភាព"],
      ["បន្ថយសម្ពាធ និងបង្កើនសីតុណ្ហភាព", "បន្ថយសម្ពាធ និងបង្កើនសីតុណ្ហភាព"],
      ["បន្ថយកំហាប់ SO₂", "បន្ថយកំហាប់ SO₂"],
      ["ប្រើប្រាស់កាតាលីករតែមួយមុខ", "ប្រើប្រាស់កាតាលីករតែមួយមុខ"],
    ],
    "៣ ម៉ូល ⇌ ២ ម៉ូល (បង្កើនសម្ពាធរុញទៅស្តាំ); ΔH < 0 (បញ្ចុះសីតុណ្ហភាពរុញទៅស្តាំ)!",
    "Increasing pressure shifts right (3 -> 2 gas moles); lowering temperature shifts right (exothermic)."
  ),
  "les-g12-chem-08": chk(
    "g12c08-chk",
    "តើគូណាខ្លះជាគូអាស៊ីត-បាសឆ្លាស់ (Conjugate acid-base pair) ត្រឹមត្រូវតាមប្រុងស្ទែត-ឡូរី?",
    "Which pair represents a correct Brønsted-Lowry conjugate acid-base pair?",
    [
      ["NH₄⁺ / NH₃", "NH₄⁺ / NH₃"],
      ["H₂SO₄ / SO₄²⁻ (ខុសគ្នា ២ ប្រូតុង)", "H₂SO₄ / SO₄²⁻"],
      ["HCl / OH⁻", "HCl / OH⁻"],
      ["H₃O⁺ / OH⁻", "H₃O⁺ / OH⁻"],
    ],
    "គូអាស៊ីត-បាសឆ្លាស់ខុសគ្នាត្រឹមតែប្រូតុង H⁺ មួយគត់៖ NH₄⁺ -> H⁺ + NH₃!",
    "A conjugate pair differs by exactly one proton H⁺: NH₄⁺ / NH₃."
  ),
  "les-g12-chem-09": chk(
    "g12c09-chk",
    "សូលុយស្យុងទ្រនាប់មួយផ្សំពី 0.2 M CH₃COOH និង 0.2 M CH₃COONa (pKa = 4.75)។ គណនា pH នៃទ្រនាប់៖",
    "A buffer contains 0.2 M CH₃COOH and 0.2 M CH₃COONa (pKa = 4.75). Compute the buffer pH:",
    [
      ["pH = 4.75", "pH = 4.75"],
      ["pH = 5.05", "pH = 5.05"],
      ["pH = 7.00", "pH = 7.00"],
      ["pH = 4.45", "pH = 4.45"],
    ],
    "pH = pKa + log([A⁻]/[HA]) = 4.75 + log(0.2/0.2) = 4.75 + log(1) = 4.75!",
    "pH = pKa + log([base]/[acid]) = 4.75 + log(1) = 4.75."
  ),
  "les-g12-chem-10": chk(
    "g12c10-chk",
    "គេឱ្យ E°(Ag⁺/Ag) = +0.80 V និង E°(Fe²⁺/Fe) = -0.44 V។ គណនាកម្លាំងអគ្គិសនីចលករស្តង់ដារ E°_cell៖",
    "Given E°(Ag⁺/Ag) = +0.80 V and E°(Fe²⁺/Fe) = -0.44 V, compute standard cell potential E°_cell:",
    [
      ["E°_cell = +1.24 V", "E°_cell = +1.24 V"],
      ["E°_cell = +0.36 V", "E°_cell = +0.36 V"],
      ["E°_cell = -1.24 V", "E°_cell = -1.24 V"],
      ["E°_cell = +0.80 V", "E°_cell = +0.80 V"],
    ],
    "E°_cell = E°(កាតូត Ag) - E°(អាណូត Fe) = (+0.80 V) - (-0.44 V) = 0.80 + 0.44 = +1.24 V!",
    "E°_cell = E°_cathode - E°_anode = 0.80 - (-0.44) = +1.24 V."
  ),
  "les-g12-chem-11": chk(
    "g12c11-chk",
    "នៅពេលធ្វើអុកស៊ីតកម្មអេតាណុល CH₃-CH₂-OH ដោយ K₂Cr₂O₇ លើស តើទទួលបានផលិតផលចុងក្រោយអ្វី?",
    "When ethanol CH₃-CH₂-OH is oxidized by excess K₂Cr₂O₇, what final product is obtained?",
    [
      ["អាស៊ីតអេតាណូអ៊ិច CH₃-COOH (អាស៊ីតអាសេទិច)", "Ethanoic acid CH₃-COOH"],
      ["អេតាណាល់ CH₃-CHO", "Ethanal CH₃-CHO"],
      ["អាសេតូន CH₃-CO-CH₃", "Acetone"],
      ["អេតាន CH₃-CH₃", "Ethane"],
    ],
    "អុកស៊ីតកម្មខ្លាំង (លើសអុកស៊ីតករ) នៃអាល់កុលថ្នាក់ទី១ បំលែងអេតាណុលកាត់តាមអេតាណាល់ រហូតដល់អាស៊ីតអេតាណូអ៊ិច CH₃-COOH!",
    "Strong oxidation of primary alcohol ethanol yields ethanoic acid CH₃-COOH completely."
  ),
  "les-g12-chem-12": chk(
    "g12c12-chk",
    "តើសម្ព័ន្ធគីមីណាដែលភ្ជាប់ម៉ូណូមែអាស៊ីតអាមីណេក្នុងខ្សែសង្វាក់ប្រូតេអ៊ីន?",
    "Which chemical bond links amino acid monomers together in a protein chain?",
    [
      ["សម្ព័ន្ធប៉ិបទីត -CO-NH- (Peptide bond)", "Peptide bond -CO-NH-"],
      ["សម្ព័ន្ធអេស្ទែរ -CO-O-", "Ester bond"],
      ["សម្ព័ន្ធអ៊ីដ្រូសែន", "Hydrogen bond"],
      ["សម្ព័ន្ធកូវ៉ាឡង់ទ្វេ C=C", "Double bond C=C"],
    ],
    "សម្ព័ន្ធប៉ិបទីត -CO-NH- ភ្ជាប់ក្រុម carboxyl នៃអាស៊ីតអាមីណេមួយទៅនឹងក្រុម amino នៃអាស៊ីតអាមីណេបន្ទាប់!",
    "Peptide bond (-CO-NH-) links the carboxyl of one amino acid to the amino group of the next."
  ),
  "les-g12-chem-13": chk(
    "g12c13-chk",
    "តើម៉ូលេគុលណាមួយបង្កើតសម្ព័ន្ធអ៊ីដ្រូសែនអន្តរម៉ូលេគុលខ្លាំង?",
    "Which molecule forms strong intermolecular hydrogen bonds?",
    [
      ["H₂O (ទឹក)", "H₂O (Water)"],
      ["CH₄ (មេតាន)", "CH₄ (Methane)"],
      ["CO₂", "CO₂"],
      ["N₂", "N₂"],
    ],
    "អាតូម H ភ្ជាប់នឹង O ក្នុង H₂O បង្កើតសម្ព័ន្ធអ៊ីដ្រូសែនខ្លាំង!",
    "H bonded to electronegative O in H₂O forms strong hydrogen bonds."
  ),
  "les-g12-chem-14": chk(
    "g12c14-chk",
    "តាមច្បាប់ Boyle (T ថេរ) បើមាឌឧស្ម័នថយចុះពាក់កណ្តាល តើសម្ពាធប្រែប្រួលដូចម្តេច?",
    "By Boyle's Law (constant T), if gas volume is halved, pressure:",
    [
      ["កើនឡើង ២ ដង", "Doubles"],
      ["ថយចុះពាក់កណ្តាល", "Halves"],
      ["នៅដដែល", "Stays constant"],
      ["កើនឡើង ៤ ដង", "Quadruples"],
    ],
    "P₁V₁ = P₂V₂ ⇒ មាឌថយពាក់កណ្តាល សម្ពាធកើន ២ ដង!",
    "P₁V₁ = P₂V₂ ⇒ halving volume doubles pressure."
  ),
};

export const RAW_G12_CHEM_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-chem-01": [
    ex(
      "ex-g12-chem-01-1",
      "ល្បឿនបាត់បង់ និងល្បឿនកកើតក្នុងប្រតិកម្មគីមី",
      "Reaction Consumption and Formation Rate Drill",
      "ក្នុងប្រតិកម្ម 2 A + B -> 3 C ល្បឿនបាត់បង់នៃ A នៅខណៈមួយគឺ v(A) = 0.04 mol/(L·s)។ គណនាល្បឿនប្រតិកម្មសកល v និងល្បឿនកកើត v(C)៖",
      "In 2 A + B -> 3 C, consumption rate of A is v(A) = 0.04 M/s. Find general rate v and formation rate v(C):",
      "v = \\frac{v(A)}{2} = \\frac{v(C)}{3} \\implies v(C) = \\frac{3}{2} v(A)",
      [
        ["v = 0.02 M/s និង v(C) = 0.06 M/s", "v = 0.02 M/s and v(C) = 0.06 M/s"],
        ["v = 0.04 M/s និង v(C) = 0.04 M/s", "v = 0.04 M/s and v(C) = 0.04 M/s"],
        ["v = 0.08 M/s និង v(C) = 0.12 M/s", "v = 0.08 M/s and v(C) = 0.12 M/s"],
        ["v = 0.01 M/s និង v(C) = 0.03 M/s", "v = 0.01 M/s and v(C) = 0.03 M/s"],
      ],
      "v = v(A)/2 = 0.04 / 2 = 0.02 mol/(L·s)។ v(C) = 3 × v = 3 × 0.02 = 0.06 mol/(L·s)!",
      "General rate v = 0.04 / 2 = 0.02 M/s. Formation rate v(C) = 3 × 0.02 = 0.06 M/s.",
      "ចែកនឹងមេគុណស្តូគ្យូម៉េទ្រីដើម្បីរក v រួចគុណនឹងមេគុណ C!"
    ),
  ],
  "les-g12-chem-02": [
    ex(
      "ex-g12-chem-02-1",
      "គណនាថេរលំនឹង Kc ពីតារាងបំរែបំរួលកំហាប់",
      "Equilibrium ICE Table and Kc Calculation Drill",
      "ក្នុងធុងមាឌ V = 1 L គេដាក់ 1.0 mol SO₂ និង 1.0 mol NO₂។ នៅលំនឹងប្រតិកម្ម SO₂(g) + NO₂(g) ⇌ SO₃(g) + NO(g) គេទទួលបាន NO ចំនួន 0.8 mol។ គណនា Kc៖",
      "In a 1 L flask, 1.0 mol SO₂ and 1.0 mol NO₂ react via SO₂ + NO₂ ⇌ SO₃ + NO. At equilibrium, 0.8 mol of NO is formed. Compute Kc:",
      "K_c = \\frac{[SO_3][NO]}{[SO_2][NO_2]} = \\frac{x^2}{(1 - x)^2}",
      [
        ["Kc = 16", "Kc = 16"],
        ["Kc = 4", "Kc = 4"],
        ["Kc = 0.8", "Kc = 0.8"],
        ["Kc = 64", "Kc = 64"],
      ],
      "ត្រង់លំនឹង x = 0.8 M នាំឱ្យ [SO₃] = [NO] = 0.8 M; [SO₂] = [NO₂] = 1.0 - 0.8 = 0.2 M។ Kc = (0.8 × 0.8) / (0.2 × 0.2) = 0.64 / 0.04 = 16!",
      "Equilibrium: [SO₃] = [NO] = 0.8 M, [SO₂] = [NO₂] = 0.2 M. Kc = (0.8)² / (0.2)² = 16.",
      "Kc = [SO₃][NO] / ([SO₂][NO₂]) = (0.8/0.2)² = 4² = 16!"
    ),
  ],
  "les-g12-chem-03": [
    ex(
      "ex-g12-chem-03-1",
      "គណនា pH នៃអាស៊ីតខ្សោយ CH₃COOH",
      "Weak Acid pH Calculation Drill",
      "គណនា pH នៃសូលុយស្យុងអាស៊ីតអាសេទិច CH₃COOH កំហាប់ C_a = 0.1 M ដោយដឹងថា Ka = 1.8 × 10⁻⁵ (pKa = 4.74)៖",
      "Calculate the pH of 0.1 M acetic acid solution with Ka = 1.8 × 10⁻⁵ (pKa = 4.74):",
      "pH = \\frac{1}{2} (pK_a - \\log C_a) = -\\log \\sqrt{K_a \\cdot C_a}",
      [
        ["pH ≈ 2.87", "pH ≈ 2.87"],
        ["pH = 1.00", "pH = 1.00"],
        ["pH = 4.74", "pH = 4.74"],
        ["pH = 3.50", "pH = 3.50"],
      ],
      "[H₃O⁺] = √(Ka · Ca) = √(1.8 × 10⁻⁵ × 0.1) = √(1.8 × 10⁻⁶) ≈ 1.34 × 10⁻³ M។ pH = -log(1.34 × 10⁻³) ≈ 3 - 0.13 = 2.87 (ឬ pH = 1/2(4.74 - (-1)) = 5.74 / 2 = 2.87)!",
      "[H⁺] = √(Ka Ca) = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M => pH = 2.87.",
      "pH = 1/2 (pKa - log Ca) = 1/2 (4.74 - (-1)) = 2.87!"
    ),
  ],
  "les-g12-chem-04": [
    ex(
      "ex-g12-chem-04-1",
      "ទិន្នផលនៃប្រតិកម្មអេស្ទែរកម្ម",
      "Esterification Yield and Mass Calculation Drill",
      "គេឱ្យអាស៊ីតអេតាណូអ៊ិច CH₃COOH ចំនួន m₁ = 60 g (M = 60 g/mol, 1.0 mol) មានអំពើលើអេតាណុល C₂H₅OH លើស។ ប្រសិនបើទិន្នផលប្រតិកម្មគឺ 67% គណនាម៉ាសអេទីលអេតាណូអាត CH₃COOC₂H₅ (M = 88 g/mol) ដែលទទួលបាន៖",
      "60 g of CH₃COOH (M = 60 g/mol, 1.0 mol) reacts with excess ethanol. If reaction yield is 67%, calculate mass of ethyl ethanoate (M = 88 g/mol) obtained:",
      "m_{th} = n \\cdot M, \\quad m_{exp} = m_{th} \\cdot \\frac{\\text{Yield}}{100\\%}",
      [
        ["m = 58.96 g ≈ 59.0 g", "m = 58.96 g ≈ 59.0 g"],
        ["m = 88.0 g", "m = 88.0 g"],
        ["m = 44.0 g", "m = 44.0 g"],
        ["m = 60.0 g", "m = 60.0 g"],
      ],
      "ម៉ាសតាមទ្រឹស្តី (100%) = 1.0 mol × 88 g/mol = 88 g។ ម៉ាសជាក់ស្តែង = 88 g × 0.67 = 58.96 g ≈ 59.0 g!",
      "Theoretical mass = 1.0 × 88 = 88 g. Actual mass = 88 × 0.67 = 58.96 g.",
      "ម៉ាសជាក់ស្តែង = ម៉ាសទ្រឹស្តី × (ទិន្នផល / 100)!"
    ),
  ],
  "les-g12-chem-05": [
    ex(
      "ex-g12-chem-05-1",
      "ច្បាប់អេឡិចត្រូលីសហ្វារ៉ាដេ និងម៉ាសទង់ដែងកកើត",
      "Faraday Electrolysis Deposited Copper Drill",
      "គេធ្វើអេឡិចត្រូលីសសូលុយស្យុង CuSO₄ (Cu²⁺ + 2e⁻ -> Cu, M = 64 g/mol) ដោយចរន្ត I = 5 A ក្នុងរយៈពេល t = 1930 s (F = 96500 C/mol)។ គណនាម៉ាស m នៃ Cu កកើតនៅកាតូត៖",
      "Electrolysis of CuSO₄ (Cu²⁺ + 2e⁻ -> Cu, M = 64 g/mol) at I = 5 A for t = 1930 s (F = 96500 C/mol). Compute copper mass m deposited:",
      "m = \\frac{M \\cdot I \\cdot t}{n \\cdot F}",
      [
        ["m = 3.20 g", "m = 3.20 g"],
        ["m = 6.40 g", "m = 6.40 g"],
        ["m = 1.60 g", "m = 1.60 g"],
        ["m = 0.32 g", "m = 0.32 g"],
      ],
      "Q = I · t = 5 × 1930 = 9650 C។ ចំនួនម៉ូល e⁻ = 9650 / 96500 = 0.1 mol។ ដោយ n = 2 ម៉ូល Cu = 0.1 / 2 = 0.05 mol នាំឱ្យ m = 0.05 × 64 = 3.20 g!",
      "Q = 5 × 1930 = 9650 C => mol e⁻ = 0.1. Moles Cu = 0.1 / 2 = 0.05 mol => m = 0.05 × 64 = 3.20 g.",
      "m = (M I t) / (n F) = (64 × 5 × 1930) / (2 × 96500) = 3.20 g!"
    ),
  ],
  "les-g12-chem-06": [
    ex(
      "ex-g12-chem-06-1",
      "ថាមពលសកម្មកម្ម និងសមីការអារ៉េញ៉ុស",
      "Arrhenius Activation Energy Drill",
      "ប្រតិកម្មមួយមានថាមពលសកម្មកម្ម E_a = 50 kJ/mol = 50000 J/mol។ ប្រសិនបើសីតុណ្ហភាពកើនពី T₁ = 300 K ដល់ T₂ = 310 K (R = 8.314 J/(mol·K)) គណនាផលធៀប k₂/k₁៖",
      "A reaction has E_a = 50 kJ/mol. If temperature increases from T₁ = 300 K to T₂ = 310 K (R = 8.314 J/(mol·K)), find ratio k₂/k₁:",
      "\\ln\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{R} \\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)",
      [
        ["k₂/k₁ ≈ 1.95 (ល្បឿនកើនជិតទ្វេដង)", "k₂/k₁ ≈ 1.95 (~double)"],
        ["k₂/k₁ ≈ 1.05", "k₂/k₁ ≈ 1.05"],
        ["k₂/k₁ ≈ 3.50", "k₂/k₁ ≈ 3.50"],
        ["k₂/k₁ ≈ 10.0", "k₂/k₁ ≈ 10.0"],
      ],
      "(1/300 - 1/310) = 10 / 93000 ≈ 1.075 × 10⁻⁴ K⁻¹។ ln(k₂/k₁) = (50000 / 8.314) × 1.075 × 10⁻⁴ ≈ 6014 × 1.075 × 10⁻⁴ ≈ 0.6467 នាំឱ្យ k₂/k₁ = e^0.6467 ≈ 1.95!",
      "ln(k₂/k₁) = (50000 / 8.314)(10 / 93000) = 0.647 => k₂/k₁ = e^0.647 ≈ 1.95.",
      "ប្រើសមីការអារ៉េញ៉ុសពីរចំណុច ln(k₂/k₁) = (E_a/R)(1/T₁ - 1/T₂)!"
    ),
  ],
  "les-g12-chem-07": [
    ex(
      "ex-g12-chem-07-1",
      "ការទស្សន៍ទាយទិសដៅរំកិលតាមគោលការណ៍ឡឺឆាតឺលីយេ",
      "Le Chatelier Equilibrium Perturbation Prediction Drill",
      "ចំពោះលំនឹង PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) មាន ΔH = +92.5 kJ/mol (ស្រូបកម្តៅ)។ តើការផ្លាស់ប្តូរណាដែលធ្វើឱ្យលំនឹងរំកិលទៅទិសដៅស្រប (ទៅស្តាំ)?",
      "For PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), ΔH = +92.5 kJ/mol (endothermic). Which modification shifts equilibrium to the right?",
      "\\Delta H > 0 \\implies \\text{កម្តៅជាប្រតិករ}; \\quad \\Delta n_{gas} = 2 - 1 = +1",
      [
        ["បង្កើនសីតុណ្ហភាព ឬបន្ថយសម្ពាធ (បង្កើនមាឌ)", "បង្កើនសីតុណ្ហភាព ឬបន្ថយសម្ពាធ"],
        ["បញ្ចុះសីតុណ្ហភាព", "បញ្ចុះសីតុណ្ហភាព"],
        ["បង្កើនសម្ពាធ", "បង្កើនសម្ពាធ"],
        ["បន្ថែមឧស្ម័ន Cl₂", "បន្ថែម Cl₂"],
      ],
      "ΔH > 0 (ស្រូបកម្តៅ) នាំឱ្យការបង្កើនសីតុណ្ហភាពរុញទៅស្តាំ; 1 ម៉ូល ⇌ 2 ម៉ូល (បន្ថយសម្ពាធរុញទៅខាងម៉ូលច្រើន គឺទៅស្តាំ)!",
      "Endothermic: heating shifts right. 1 mole -> 2 moles gas: reducing pressure shifts right.",
      "ស្រូបកម្តៅ (បង្កើន T រុញទៅស្តាំ); ម៉ូលកើន (បន្ថយ P រុញទៅស្តាំ)!"
    ),
  ],
  "les-g12-chem-08": [
    ex(
      "ex-g12-chem-08-1",
      "គណនា Kb នៃបាសឆ្លាស់ពី Ka",
      "Conjugate Base Kb Calculation Drill",
      "អាស៊ីត hydrocyanic HCN មាន Ka = 4.9 × 10⁻¹⁰ នៅ 25°C (K_w = 10⁻¹⁴)។ គណនាថេរបាស Kb នៃអ៊ីយ៉ុងស្យានួ CN⁻៖",
      "Hydrocyanic acid HCN has Ka = 4.9 × 10⁻¹⁰ at 25°C (K_w = 10⁻¹⁴). Compute base constant Kb of cyanide CN⁻:",
      "K_a \\cdot K_b = K_w \\implies K_b = \\frac{K_w}{K_a}",
      [
        ["Kb ≈ 2.04 × 10⁻⁵", "Kb ≈ 2.04 × 10⁻⁵"],
        ["Kb ≈ 4.9 × 10⁻⁵", "Kb ≈ 4.9 × 10⁻⁵"],
        ["Kb ≈ 1.0 × 10⁻⁷", "Kb ≈ 1.0 × 10⁻⁷"],
        ["Kb ≈ 2.04 × 10⁻⁴", "Kb ≈ 2.04 × 10⁻⁴"],
      ],
      "Kb = K_w / Ka = 10⁻¹⁴ / (4.9 × 10⁻¹⁰) = (1 / 4.9) × 10⁻⁴ ≈ 0.204 × 10⁻⁴ = 2.04 × 10⁻⁵!",
      "Kb = 10⁻¹⁴ / (4.9 × 10⁻¹⁰) ≈ 2.04 × 10⁻⁵.",
      "Kb = Kw / Ka = 10⁻¹⁴ / Ka!"
    ),
  ],
  "les-g12-chem-09": [
    ex(
      "ex-g12-chem-09-1",
      "គណនា pH ទ្រនាប់តាមសមីការ Henderson-Hasselbalch",
      "Henderson-Hasselbalch Buffer pH Calculation Drill",
      "សូលុយស្យុងទ្រនាប់មួយមាន [CH₃COO⁻] = 0.30 M និង [CH₃COOH] = 0.15 M ដោយ pKa = 4.75 (log 2 ≈ 0.30)។ គណនា pH៖",
      "A buffer contains [CH₃COO⁻] = 0.30 M and [CH₃COOH] = 0.15 M with pKa = 4.75 (log 2 ≈ 0.30). Compute pH:",
      "pH = pK_a + \\log\\left(\\frac{[A^-]}{[HA]}\\right)",
      [
        ["pH = 5.05", "pH = 5.05"],
        ["pH = 4.75", "pH = 4.75"],
        ["pH = 4.45", "pH = 4.45"],
        ["pH = 5.35", "pH = 5.35"],
      ],
      "[A⁻] / [HA] = 0.30 / 0.15 = 2.0។ pH = pKa + log(2.0) = 4.75 + 0.30 = 5.05!",
      "pH = 4.75 + log(0.30 / 0.15) = 4.75 + 0.30 = 5.05.",
      "pH = pKa + log([A⁻]/[HA]) = 4.75 + 0.30 = 5.05!"
    ),
  ],
  "les-g12-chem-10": [
    ex(
      "ex-g12-chem-10-1",
      "ថាមពលសេរីហ្គីប ΔG° និងកម្លាំងអគ្គិសនីចលករ E°",
      "Gibbs Free Energy and Cell Potential Drill",
      "ពីលមួយមានប្រតិកម្មសរុបប្តូរ n = 2 អេឡិចត្រុង និងមាន E°_cell = +1.10 V (F = 96500 C/mol)។ គណនាបម្រែបម្រួលថាមពលសេរីហ្គីបស្តង់ដារ ΔG°៖",
      "A cell with n = 2 electrons transferred has E°_cell = +1.10 V (F = 96500 C/mol). Compute standard Gibbs free energy change ΔG°:",
      "\\Delta G^\\circ = -n \\cdot F \\cdot E^\\circ_{cell}",
      [
        ["ΔG° = -212.3 kJ/mol", "ΔG° = -212.3 kJ/mol"],
        ["ΔG° = +212.3 kJ/mol", "ΔG° = +212.3 kJ/mol"],
        ["ΔG° = -106.1 kJ/mol", "ΔG° = -106.1 kJ/mol"],
        ["ΔG° = -424.6 kJ/mol", "ΔG° = -424.6 kJ/mol"],
      ],
      "ΔG° = -n F E° = -2 × 96500 × 1.10 = -212300 J/mol = -212.3 kJ/mol (ប្រតិកម្មកើតឯកឯង)!",
      "ΔG° = -n F E° = -2(96500)(1.10) = -212.3 kJ/mol.",
      "ΔG° = -n F E°_cell < 0 បញ្ជាក់ពីប្រតិកម្មឯកឯង!"
    ),
  ],
  "les-g12-chem-11": [
    ex(
      "ex-g12-chem-11-1",
      "ការគណនាក្នុងប្រតិកម្មកញ្ចក់ប្រាក់ (Tollens)",
      "Tollens' Test Stoichiometry Drill",
      "អេតាណាល់ CH₃-CHO ចំនួន m = 4.4 g (M = 44 g/mol) មានអំពើជាមួយរេអាក់ទីហ្វតូឡិនលើស។ គណនាម៉ាសប្រាក់ Ag(s) (M = 108 g/mol) ដែលតោងជាប់ជញ្ជាំងបំពង់សាក៖",
      "4.4 g of ethanal CH₃-CHO (M = 44 g/mol) reacts with excess Tollens' reagent. Compute mass of silver Ag(s) (M = 108 g/mol) deposited:",
      "n_{ald} = \\frac{m}{M}, \\quad n_{Ag} = 2 \\cdot n_{ald}, \\quad m_{Ag} = n_{Ag} \\cdot M_{Ag}",
      [
        ["m_Ag = 21.6 g", "m_Ag = 21.6 g"],
        ["m_Ag = 10.8 g", "m_Ag = 10.8 g"],
        ["m_Ag = 43.2 g", "m_Ag = 43.2 g"],
        ["m_Ag = 5.4 g", "m_Ag = 5.4 g"],
      ],
      "n(CH₃CHO) = 4.4 / 44 = 0.1 mol។ តាមសមីការ៖ 1 mol R-CHO -> 2 mol Ag(s) នាំឱ្យ n(Ag) = 2 × 0.1 = 0.2 mol។ ម៉ាសប្រាក់ m = 0.2 mol × 108 g/mol = 21.6 g!",
      "n(ald) = 4.4 / 44 = 0.1 mol. n(Ag) = 2 × 0.1 = 0.2 mol => m(Ag) = 0.2 × 108 = 21.6 g.",
      "1 ម៉ូល អាល់ដេអ៊ីត បង្កើតបាន 2 ម៉ូល ប្រាក់ Ag!"
    ),
  ],
  "les-g12-chem-12": [
    ex(
      "ex-g12-chem-12-1",
      "ការគណនាកម្រិតប៉ូលីមែរកម្ម (Degree of Polymerization DP)",
      "Polyethylene Degree of Polymerization Drill",
      "ប៉ូលីអេទីឡែន (PE, -(CH₂-CH₂)_n-) មួយគំរូមានម៉ាសម៉ូលេគុលមធ្យម M_poly = 56000 g/mol។ ដោយដឹងថាម៉ាសម៉ូលម៉ូណូមែអេទីឡែន CH₂=CH₂ គឺ M_mono = 28 g/mol គណនាកម្រិតប៉ូលីមែរកម្ម n (DP)៖",
      "A polyethylene sample has average molar mass M_poly = 56000 g/mol. With ethylene monomer M_mono = 28 g/mol, compute degree of polymerization n (DP):",
      "n = \\frac{M_{polymer}}{M_{monomer}}",
      [
        ["n = 2000 ម៉ូណូមែ", "n = 2000 monomers"],
        ["n = 1000", "n = 1000"],
        ["n = 2800", "n = 2800"],
        ["n = 5600", "n = 5600"],
      ],
      "កម្រិតប៉ូលីមែរកម្ម n = M_poly / M_mono = 56000 / 28 = 2000!",
      "Degree of polymerization n = 56000 / 28 = 2000.",
      "n = M_ប៉ូលីមែរ / M_ម៉ូណូមែ = 2000!"
    ),
  ],
  "les-g12-chem-13": [
    ex(
      "ex-g12-chem-13-1",
      "គណនាកំហាប់ម៉ូល",
      "Molarity Calculation",
      "រំលាយ NaOH ចំនួន 8 g (M = 40 g/mol) ក្នុងទឹកបានសូលុយស្យុង 500 mL។ គណនាកំហាប់ម៉ូល C៖",
      "8 g of NaOH (M = 40 g/mol) is dissolved to make 500 mL of solution. Find molarity C:",
      "n = \\frac{m}{M}, \\quad C = \\frac{n}{V(\\text{L})}",
      [
        ["0.4 M", "0.4 M"],
        ["0.2 M", "0.2 M"],
        ["0.8 M", "0.8 M"],
        ["4.0 M", "4.0 M"],
      ],
      "n = 8 / 40 = 0.2 mol, V = 0.5 L ⇒ C = 0.2 / 0.5 = 0.4 mol/L!",
      "n = 0.2 mol, V = 0.5 L ⇒ C = 0.4 M.",
      "បំប្លែងមាឌទៅជាលីត្រ (500 mL = 0.5 L)!"
    ),
  ],
  "les-g12-chem-14": [
    ex(
      "ex-g12-chem-14-1",
      "ច្បាប់ Charles (P ថេរ)",
      "Charles's Law",
      "ឧស្ម័នមាឌ 3 L នៅ 300 K ត្រូវបានកម្ដៅដល់ 450 K នៅសម្ពាធថេរ។ រកមាឌថ្មី V₂៖",
      "3 L of gas at 300 K is heated to 450 K at constant pressure. New volume V₂?",
      "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
      [
        ["4.5 L", "4.5 L"],
        ["2.0 L", "2.0 L"],
        ["6.0 L", "6.0 L"],
        ["3.5 L", "3.5 L"],
      ],
      "V₂ = 3 × (450 / 300) = 3 × 1.5 = 4.5 L!",
      "V₂ = 3 × (450 / 300) = 4.5 L.",
      "ប្រើសីតុណ្ហភាពជា Kelvin ជានិច្ច!"
    ),
  ],
};

export function getG12ChemistryInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G12_CHEM_EXERCISES[lessonId];
}
