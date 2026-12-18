import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G10_CHEMISTRY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g10-chem-01": chk(
    "g10chm01-chk",
    "អាតូមដែក ⁵⁶₂₆Fe មានប្រូតុង ណឺត្រុង និងអេឡិចត្រុងក្នុងអ៊ីយ៉ុង Fe³⁺ ចំនួនប៉ុន្មានរៀងគ្នា?",
    "How many protons, neutrons, and electrons are in an iron(III) ion ⁵⁶₂₆Fe³⁺?",
    [
      ["p = 26, n = 30, e⁻ = 23", "p = 26, n = 30, e⁻ = 23"],
      ["p = 26, n = 30, e⁻ = 29", "p = 26, n = 30, e⁻ = 29"],
      ["p = 30, n = 26, e⁻ = 23", "p = 30, n = 26, e⁻ = 23"],
      ["p = 26, n = 56, e⁻ = 26", "p = 26, n = 56, e⁻ = 26"],
    ],
    "ប្រូតុង Z = 26; ណឺត្រុង = 56 - 26 = 30; កាចុង +3 បោះបង់ 3 e⁻ សល់ 26 - 3 = 23 e⁻។",
    "Z = 26 protons; N = 56 - 26 = 30 neutrons; +3 ion loses 3 electrons (23 left)."
  ),
  "les-g10-chem-06": chk(
    "g10chm06-chk",
    "ហេតុអ្វីទង់ដែង ²⁹Cu មានកម្រងអេឡិចត្រុង [Ar] 3d¹⁰ 4s¹ ជំនួសឱ្យ [Ar] 3d⁹ 4s²?",
    "Why does copper ²⁹Cu adopt [Ar] 3d¹⁰ 4s¹ instead of [Ar] 3d⁹ 4s²?",
    [
      ["ស្រទាប់រង 3d¹⁰ ឆ្អែតពេញផ្តល់ស្ថិរភាពថាមពលទាបជាង 3d⁹ 4s²", "A completely filled 3d¹⁰ subshell provides superior stability"],
      ["4s មិនអាចផ្ទុក 2 អេឡិចត្រុងបានទេ", "4s cannot hold 2 electrons"],
      ["Cu មានតែ 28 អេឡិចត្រុង", "Cu has 28 electrons"],
      ["ច្បាប់ Hund ហាមបំពេញ 4s", "Hund's rule forbids 4s"],
    ],
    "ករណីពិសេសកើតឡើងនៅ Cr (3d⁵ 4s¹) និង Cu (3d¹⁰ 4s¹) ដើម្បីឱ្យស្រទាប់រង d កន្លះឆ្អែត ឬឆ្អែតពេញ។",
    "Filled (3d¹⁰) and half-filled (3d⁵) d-subshells stabilize Cr and Cu."
  ),
  "les-g10-chem-02": chk(
    "g10chm02-chk",
    "ធាតុមួយមានកម្រងអេឡិចត្រុង 1s² 2s² 2p⁶ 3s² 3p³។ តើវាស្ថិតនៅក្នុងខួប និងក្រុមណា?",
    "An atom ends in 1s² 2s² 2p⁶ 3s² 3p³. Locate its Period and Group:",
    [
      ["ខួបទី ៣, ក្រុម VA (ផូស្វ័រ P)", "Period 3, Group VA (Phosphorus P)"],
      ["ខួបទី ៣, ក្រុម IIIA", "Period 3, Group IIIA"],
      ["ខួបទី ២, ក្រុម VA", "Period 2, Group VA"],
      ["ខួបទី ៥, ក្រុម IIIA", "Period 5, Group IIIA"],
    ],
    "ស្រទាប់ខ្ពស់បំផុត n = 3 (ខួប ៣); 3s² + 3p³ = 5 អេឡិចត្រុងវ៉ាឡង់ (ក្រុម VA)។",
    "Highest shell n=3 gives Period 3; 2+3=5 valence electrons give Group VA."
  ),
  "les-g10-chem-01-p1": chk(
    "g10chm01p1-chk",
    "ពេលលោហៈឆ្លង Sc (Z=21) ដល់ Zn (Z=30) បង្កើតជាអ៊ីយ៉ុងកាចុង (ដូចជា Mn²⁺ ឬ Fe³⁺) តើអេឡិចត្រុងត្រូវដកចេញពីស្រទាប់រងណាមុន?",
    "When first-row transition metals form cations (e.g., Mn²⁺, Fe³⁺), which subshell loses electrons first?",
    [
      ["ស្រទាប់រង 4s មុន 3d (ព្រោះ n = 4 នៅខាងក្រៅបំផុត)", "4s subshell first (since n=4 sits outermost)"],
      ["ស្រទាប់រង 3d មុន 4s", "3d first"],
      ["ស្រទាប់រង 1s មុន", "1s first"],
      ["ដកពី 3p", "3p first"],
    ],
    "ទោះបំពេញ 4s មុន 3d ក៏ដោយ ពេលអ៊ីយ៉ុងកម្មត្រូវដកចេញពី 4s (n=4) មុន 3d (n=3) ជានិច្ច!",
    "Although 4s fills before 3d, outer n=4 electrons always ionize before inner 3d."
  ),
  "les-g10-chem-u1-exam": chk(
    "g10chmu1-chk",
    "ក្នុងក្រុមហាឡូសែន VIIA (F, Cl, Br, I) តើធាតុណាមួយមានសកម្មភាពគីមីទាញអេឡិចត្រុងខ្លាំងបំផុត?",
    "Among Group VIIA halogens (F, Cl, Br, I), which has the strongest oxidizing electron affinity?",
    [
      ["ហ្វ្លុយអរ (F — កាំតូចបំផុត និង EN = 4.0 ខ្ពស់ជាងគេ)", "Fluorine (smallest radius, highest electronegativity 4.0)"],
      ["អ៊ីយ៉ូត (I)", "Iodine (I)"],
      ["ប្រូម (Br)", "Bromine (Br)"],
      ["ស្មើគ្នាទាំងអស់", "All equal"],
    ],
    "អលោហៈ VIIA មានសកម្មភាពខ្លាំងពីក្រោមឡើងលើ (F > Cl > Br > I) ផ្ទុយពីលោហៈ IA!",
    "Nonmetal oxidizing reactivity peaks at the top of VIIA (F > Cl > Br > I)."
  ),
  "les-g10-chem-03": chk(
    "g10chm03-chk",
    "តើម៉ូលេគុលណាមួយមានសម្ព័ន្ធកូវ៉ាឡង់ប៉ូលែ ប៉ុន្តែម៉ូលេគុលទាំងមូល **មិនប៉ូលែ** ដោយសាររាងស៊ីមេទ្រីត្រង់?",
    "Which molecule contains polar covalent bonds yet is nonpolar overall due to linear symmetry?",
    [
      ["CO₂ (O=C=O រាងត្រង់ 180° ឌីប៉ូលលុបគ្នា)", "CO2 (linear 180° bond dipoles cancel)"],
      ["H₂O (រាងកោង 104.5°)", "H2O (bent 104.5°)"],
      ["NH₃ (ពីរ៉ាមីត)", "NH3 (pyramidal)"],
      ["HCl (ម៉ូលេគុល ២ អាតូមខុសគ្នា)", "HCl"],
    ],
    "វ៉ិចទ័រឌីប៉ូលពីរទិសដៅផ្ទុយ 180° ក្នុង CO₂ លុបគ្នាស្មើ 0 ដូចជា CH₄ និង CCl₄ ដែរ!",
    "Symmetrical linear geometry cancels equal opposing C=O dipoles."
  ),
  "les-g10-chem-07": chk(
    "g10chm07-chk",
    "ហេតុអ្វី **ក្រាភីត** ចម្លងចរន្តអគ្គិសនីបាន ឯ **ពេជ្រ** មិនចម្លងទោះសុទ្ធតែជាកាបូន C ដូចគ្នា?",
    "Why does graphite conduct electricity whereas diamond insulates despite both being pure carbon?",
    [
      ["ក្រាភីតមានអេឡិចត្រុងសេរី ១ ក្នុងមួយអាតូមរត់តាមស្រទាប់ឆកោណ; ពេជ្រប្រើទាំង ៤ អេឡិចត្រុងចង 3D តឹងអស់", "Graphite retains 1 delocalized e⁻ per C along 2D sheets; diamond locks all 4 in 3D covalent bonds"],
      ["ពេជ្រជាក្រាមម៉ូលេគុល", "Diamond is a molecular crystal"],
      ["ក្រាភីតមានអ៊ីយ៉ុង Na⁺", "Graphite contains Na⁺ ions"],
      ["ពេជ្ររលាយនៅសីតុណ្ហភាពបន្ទប់", "Diamond melts at room temperature"],
    ],
    "អេឡិចត្រុង π សេរីក្នុងស្រទាប់ sp² របស់ក្រាភីតជាអ្នកដឹកនាំចរន្តអគ្គិសនី។",
    "Delocalized π electrons in sp² graphite sheets enable conduction."
  ),
  "les-g10-chem-03-p1": chk(
    "g10chm03p1-chk",
    "សារធាតុរឹងមួយរលាយនៅ 801 °C មិនចម្លងភ្លើងពេលរឹង តែចម្លងភ្លើងពេលរលាយ។ តើវាជាក្រាមអ្វី?",
    "A solid melting at 801 °C insulates as a solid yet conducts strongly when molten. Classify its crystal type:",
    [
      ["ក្រាមអ៊ីយ៉ុង (Ionic Lattice)", "Ionic crystal lattice"],
      ["ក្រាមលោហៈ (Metallic)", "Metallic crystal"],
      ["ក្រាមម៉ូលេគុល", "Molecular solid"],
      ["ក្រាភីត", "Graphite"],
    ],
    "អ៊ីយ៉ុងជាប់គាំងពេលរឹង តែចល័តសេរីពេលរលាយ → លក្ខណៈសម្គាល់ក្រាមអ៊ីយ៉ុង។",
    "Molten/aqueous conduction with solid insulation hallmarks ionic lattices."
  ),
  "les-g10-chem-u2-exam": chk(
    "g10chmu2-chk",
    "តើរូបមន្តឡឺវីសនៃម៉ូលេគុលអាម៉ូញ៉ាក់ NH₃ មានគូអេឡិចត្រុងសេរីជុំវិញអាសូត N ប៉ុន្មានគូ?",
    "How many nonbonding lone pairs sit on Nitrogen inside NH3?",
    [
      ["1 គូសេរី (និង 3 គូសម្ព័ន្ធ N–H)", "1 lone pair (and 3 N–H bonding pairs)"],
      ["2 គូសេរី", "2 lone pairs"],
      ["0 គូសេរី", "0 lone pairs"],
      ["3 គូសេរី", "3 lone pairs"],
    ],
    "N (5e⁻ វ៉ាឡង់) ចង 3 ជាមួយ H សល់ 2e⁻ = 1 គូសេរី។",
    "5 valence electrons minus 3 N–H bonds leaves 2 nonbonding electrons (1 pair)."
  ),
  "les-g10-chem-05": chk(
    "g10chm05-chk",
    "ពេលពង្រាវសូលុយស្យុង 100 mL ពី 2 M ឱ្យនៅសល់ 0.5 M តើត្រូវបន្ថែមទឹកសុទ្ធប៉ុន្មាន mL (ប្រយ័ត្ន V₂ vs ΔV)?",
    "To dilute 100 mL of 2 M solution down to 0.5 M, how many mL of pure water must be ADDED?",
    [
      ["300 mL (ព្រោះ V₂ = 400 mL ដក V₁ = 100 mL)", "300 mL (final 400 mL minus starting 100 mL)"],
      ["400 mL", "400 mL"],
      ["100 mL", "100 mL"],
      ["200 mL", "200 mL"],
    ],
    "V₂ = (2 × 100)/0.5 = 400 mL; មាឌទឹកថែម = 400 - 100 = 300 mL។",
    "Total volume reaches 400 mL, requiring 300 mL added water."
  ),
  "les-g10-chem-04": chk(
    "g10chm04-chk",
    "គណនាលេខអុកស៊ីតកម្ម N.O នៃស្ពាន់ធ័រ S ក្នុងអ៊ីយ៉ុងស៊ុលផាត SO₄²⁻៖",
    "Find the oxidation state of sulfur (S) inside sulfate SO4²⁻:",
    [
      ["+6", "+6"],
      ["+4", "+4"],
      ["-2", "-2"],
      ["+2", "+2"],
    ],
    "x + 4(-2) = -2 ⇒ x - 8 = -2 ⇒ x = +6។",
    "x + 4(-2) = -2 solves to +6."
  ),
  "les-g10-chem-04-p1": chk(
    "g10chm04p1-chk",
    "ក្នុងប្រតិកម្ម Zn + 2HCl → ZnCl₂ + H₂ តើ Zn រងដំណើរការអ្វី និងមានតួនាទីជាអ្វី?",
    "In Zn + 2HCl → ZnCl2 + H2, identify zinc's process and role:",
    [
      ["Zn រងអុកស៊ីតកម្ម (0 → +2) និងជា **រេដុករ (Reductant)**", "Zn undergoes oxidation (0 → +2) and acts as the **reductant**"],
      ["Zn រងរេដុកកម្ម និងជាអុកស៊ីតករ", "Zn undergoes reduction as oxidant"],
      ["Zn ជាអ៊ីយ៉ុងទស្សនា", "Zn is a spectator ion"],
      ["មិនមែនរេដុកទេ", "Not redox"],
    ],
    "OIL RIG: Zn បាត់ 2e⁻ (N.O កើន) ហៅថា រងអុកស៊ីតកម្ម ដើម្បីផ្តល់ e⁻ ឱ្យ H⁺ រងរេដុកកម្ម (រេដុករ)។",
    "Zinc loses electrons (oxidizes), reducing H⁺ to H2."
  ),
  "les-g10-chem-08": chk(
    "g10chm08-chk",
    "ប្រតិកម្ម BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄↓ + 2NaCl(aq) មានសមីការអ៊ីយ៉ុងសម្រួលដូចម្តេច?",
    "Write the net ionic equation for BaCl2(aq) + Na2SO4(aq) → BaSO4(s)↓ + 2NaCl(aq):",
    [
      ["Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)↓", "Ba²⁺(aq) + SO4²⁻(aq) → BaSO4(s)↓"],
      ["Na⁺ + Cl⁻ → NaCl", "Na⁺ + Cl⁻ → NaCl"],
      ["Ba²⁺ + 2Cl⁻ → BaCl₂", "Ba²⁺ + 2Cl⁻ → BaCl2"],
      ["គ្មានប្រតិកម្មកករ", "No precipitate forms"],
    ],
    "ដកអ៊ីយ៉ុងទស្សនា 2Na⁺ និង 2Cl⁻ ចេញ នៅសល់អ៊ីយ៉ុងដែលបង្កើតកករ BaSO₄↓។",
    "Canceling spectator Na⁺ and Cl⁻ isolates Ba²⁺ + SO4²⁻ → BaSO4↓."
  ),
  "les-g10-chem-u3-exam": chk(
    "g10chmu3-chk",
    "ប្រសិនបើលាយ 1 mol N₂ និង 2 mol H₂ ក្នុង N₂ + 3H₂ → 2NH₃ តើឧស្ម័នណាអស់មុន (Limiting Reagent)?",
    "Mixing 1 mol N2 with 2 mol H2 in N2 + 3H2 → 2NH3, which reactant is limiting?",
    [
      ["H₂ អស់មុន (ព្រោះ 2/3 < 1/1)", "H2 is limiting (since 2/3 < 1/1)"],
      ["N₂ អស់មុន", "N2 is limiting"],
      ["ទាំងពីរអស់ដំណាលគ្នា", "Stoichiometric equivalence"],
      ["NH₃ អស់មុន", "NH3 is limiting"],
    ],
    "1 mol N₂ ត្រូវការ 3 mol H₂ តែយើងមានត្រឹម 2 mol H₂ ដូច្នេះ H₂ អស់មុន!",
    "1 mol N2 requires 3 mol H2, so 2 mol H2 runs out first."
  ),
  "les-g10-chem-09": chk(
    "g10chm09-chk",
    "តើអ៊ីដ្រូកាបូនណាខ្លះស្ថិតក្នុងស៊េរីអល់កាន CₙH₂ₙ₊₂ និងមានអ៊ីសូមែប៉ុន្មានសម្រាប់ C₄H₁₀?",
    "Which formula follows CnH2n+2, and how many structural isomers does C4H10 have?",
    [
      ["C₃H₈, C₄H₁₀ • មាន 2 អ៊ីសូមែ (ប៊ុយតានត្រង់ និង 2-មេទីលប្រូប៉ាន)", "C3H8, C4H10 • C4H10 has 2 isomers"],
      ["C₃H₆ • 1 អ៊ីសូមែ", "C3H6 • 1 isomer"],
      ["C₂H₂ • 3 អ៊ីសូមែ", "C2H2 • 3 isomers"],
      ["C₆H₆ • 4 អ៊ីសូមែ", "C6H6 • 4 isomers"],
    ],
    "អល់កាន CₙH₂ₙ₊₂ ចាប់ពី C₄ ទើបមានអ៊ីសូមែ (C₄H₁₀ មាន 2)។",
    "Isomerism begins at C4H10 with n-butane and isobutane (2 isomers)."
  ),
  "les-g10-chem-10": chk(
    "g10chm10-chk",
    "តើភ្នាក់ងារណាបែងចែកឧស្ម័នអេតាន (C₂H₆) ពីអេទីឡែន (C₂H₄) ដោយការប្រែពណ៌រហ័ស?",
    "Which reagent quickly separates alkane C2H6 from alkene C2H4 by color change?",
    [
      ["សូលុយស្យុងទឹកប្រូម Br₂ (អេទីឡែនបំបាត់ពណ៌ទឹកក្រូចភ្លាម)", "Bromine water Br2 (ethene rapidly decolorizes orange Br2)"],
      ["ទឹកកំបោរថ្លា", "Limewater"],
      ["ទឹកសុទ្ធ", "Pure water"],
      ["ដុំដែក", "Iron nail"],
    ],
    "អល់សែនមានសម្ព័ន្ធទ្វេ C=C បូកប្រូមភ្លាមៗ បំបាត់ពណ៌ Br₂!",
    "Unsaturated C=C undergoes rapid addition with Br2."
  ),
  "les-g10-chem-10-p1": chk(
    "g10chm10p1-chk",
    "ដុតចំហេះសព្វអ៊ីដ្រូកាបូន X ទទួលបាន n_H₂O > n_CO₂។ តើ X ស្ថិតក្នុងស៊េរីអ្វី?",
    "Complete combustion of hydrocarbon X yields n_H2O > n_CO2. Identify X's series:",
    [
      ["អល់កាន (CₙH₂ₙ₊₂ — ព្រោះ (n+1) H₂O > n CO₂ ជានិច្ច)", "Alkane (CnH2n+2 — always produces n+1 H2O > n CO2)"],
      ["អល់សែន (n_H₂O = n_CO₂)", "Alkene (equal moles)"],
      ["អល់គីន (n_H₂O < n_CO₂)", "Alkyne (less H2O)"],
      ["ប៉ែនសែន", "Benzene"],
    ],
    "គ្រាន់តែប្រៀបធៀប n_H₂O និង n_CO₂ អាចដឹងស៊េរីអ៊ីដ្រូកាបូនភ្លាម!",
    "n_H2O > n_CO2 uniquely identifies saturated alkanes."
  ),
  "les-g10-chem-u4-exam": chk(
    "g10chmu4-chk",
    "ក្នុងជី N-P-K (ឧ. អ៊ុយរ៉េ 46-0-0), តើ N, P និង K ជួយផ្នែកណាខ្លះនៃដំណាំ?",
    "What plant growth roles do Nitrogen (N), Phosphorus (P), and Potassium (K) play in fertilizers?",
    [
      ["N = ដើម-ស្លឹក • P = ឫស-ផ្កា • K = ផ្លែ-គ្រាប់ និងធន់ជំងឺ", "N = stems/leaves • P = roots/flowers • K = grain/fruit & resilience"],
      ["N = ឫស • P = ស្លឹក", "N = roots • P = leaves"],
      ["K = ស្លឹកខ្ចី", "K = young leaves"],
      ["គ្មានប្រយោជន៍ដំណាំ", "No plant benefit"],
    ],
    "សមាមាត្រ N-P-K ត្រូវនឹងដំណាក់កាលលូតលាស់ស្លឹក ផ្កា និងផ្លែ។",
    "N promotes foliage, P builds roots/blooms, and K improves yield quality."
  ),
};

const RAW_G10_CHEMISTRY_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g10-chem-01": [
    ex(
      "ex-g10-chem-01-1",
      "គណនាភាគល្អិត និងម៉ាសអ៊ីសូតូប",
      "Atomic Particles & Isotope Average Drill",
      "ធាតុអង់ទីម័នមានអ៊ីសូតូបពីរគឺ ¹²¹Sb (60%) និង ¹²³Sb (40%)។ រកម៉ាសអាតូមមធ្យម៖",
      "Antimony naturally occurs as ¹²¹Sb (60%) and ¹²³Sb (40%). Compute average atomic mass:",
      "M_avg = (121 × 60 + 123 × 40) / 100",
      [
        ["121.8 amu", "121.8 amu"],
        ["122.0 amu", "122.0 amu"],
        ["121.2 amu", "121.2 amu"],
        ["122.5 amu", "122.5 amu"],
      ],
      "$\\overline{M} = \\frac{121(60) + 123(40)}{100} = \\frac{7260 + 4920}{100} = 121.8\\text{ amu}$។",
      "0.60(121) + 0.40(123) = 72.6 + 49.2 = 121.8 amu.",
      "តម្លៃមធ្យមត្រូវស្ថិតជិតអ៊ីសូតូបដែលមានភាគរយខ្ពស់ជាង (60%)!"
    ),
  ],
  "les-g10-chem-06": [
    ex(
      "ex-g10-chem-06-1",
      "សរសេរកម្រងអេឡិចត្រុងអាតូម និងអ៊ីយ៉ុង",
      "Aufbau & Transition Ion Drill",
      "កំណត់កម្រងអេឡិចត្រុងនៃ $^{25}\\text{Mn}$ និងអ៊ីយ៉ុង $\\text{Mn}^{2+}$ ព្រមទាំងចំនួនអេឡិចត្រុងទោលក្នុង $\\text{Mn}^{2+}$៖",
      "Determine electron configurations of ²⁵Mn and Mn²⁺, and count unpaired electrons in Mn²⁺:",
      "Mn: [Ar] 3d⁵ 4s² | ដក 4s មុន 3d",
      [
        ["Mn = [Ar] 3d⁵ 4s² • Mn²⁺ = [Ar] 3d⁵ • មាន 5 អេឡិចត្រុងទោល", "Mn = [Ar] 3d⁵ 4s² • Mn²⁺ = [Ar] 3d⁵ • 5 unpaired electrons"],
        ["Mn²⁺ = [Ar] 3d³ 4s² • 3 ទោល", "Mn²⁺ = [Ar] 3d³ 4s²"],
        ["Mn = [Ar] 3d⁷", "Mn = [Ar] 3d⁷"],
        ["0 អេឡិចត្រុងទោល", "0 unpaired electrons"],
      ],
      "$^{25}\\text{Mn} = [\\text{Ar}] 3d^5 4s^2$; ពេលបាត់ $2e^-$ ពី $4s^2$ សល់ $\\text{Mn}^{2+} = [\\text{Ar}] 3d^5$ មាន $5$ អេឡិចត្រុងទោល (កន្លះឆ្អែត)។",
      "Removing 4s² leaves Mn²⁺ = [Ar] 3d⁵ with 5 parallel unpaired spins.",
      "ចាំ៖ លោហៈឆ្លងបំពេញ $4s$ មុន តែពេលក្លាយជាអ៊ីយ៉ុងត្រូវដក $4s$ ចេញមុន!"
    ),
  ],
  "les-g10-chem-02": [
    ex(
      "ex-g10-chem-02-1",
      "ប្រៀបធៀបកាំអាតូម និងអេឡិចត្រូអវិជ្ជមាន",
      "Periodic Radius & EN Ordering Drill",
      "រៀបលំដាប់កើននៃ **អេឡិចត្រូអវិជ្ជមាន (EN)** សម្រាប់ធាតុខួបទី ៣៖ $^{11}\\text{Na},\\ ^{14}\\text{Si},\\ ^{16}\\text{S},\\ ^{17}\\text{Cl}$៖",
      "Rank Period 3 elements ¹¹Na, ¹⁴Si, ¹⁶S, ¹⁷Cl in INCREASING electronegativity:",
      "ឆ្វេង → ស្តាំក្នុងខួប៖ EN កើនឡើង",
      [
        ["Na < Si < S < Cl", "Na < Si < S < Cl"],
        ["Cl < S < Si < Na", "Cl < S < Si < Na"],
        ["Si < Na < Cl < S", "Si < Na < Cl < S"],
        ["S < Cl < Na < Si", "S < Cl < Na < Si"],
      ],
      "ក្នុងខួបទី ៣ ពីឆ្វេង ($\\text{Na},\\ Z=11$) ទៅស្តាំ ($\\text{Cl},\\ Z=17$), អេឡិចត្រូអវិជ្ជមានកើនឡើងជាលំដាប់។",
      "Across Period 3, increasing nuclear pull raises electronegativity from Na to Cl.",
      "ឆ្វេង → ស្តាំ៖ កាំថយ ឯ IE និង EN កើនឡើង!"
    ),
  ],
  "les-g10-chem-01-p1": [
    ex(
      "ex-g10-chem-01-p1-1",
      "គណនាភាគល្អិត និងស្គាល់ធាតុពី Z",
      "Subatomic Deduction Drill",
      "អ៊ីយ៉ុង $X^{3-}$ មានអេឡិចត្រុង $10$ គ្រាប់ ($1s^2 2s^2 2p^6$) និងណឺត្រុង $7$។ កំណត់ $Z, A$ និងទីតាំងតារាងខួបនៃ $X$៖",
      "Anion X³⁻ has 10 electrons and 7 neutrons. Deduce Z, A, and periodic position of neutral X:",
      "X³⁻ ទទួល 3e⁻ ⇒ Z = 10 - 3 = 7",
      [
        ["Z = 7 (អាសូត N), A = 14 • ខួប ២, ក្រុម VA", "Z = 7 (Nitrogen), A = 14 • Period 2, Group VA"],
        ["Z = 10 (Ne), A = 17 • ក្រុម VIIIA", "Z = 10 (Ne)"],
        ["Z = 13 (Al), A = 20 • ក្រុម IIIA", "Z = 13 (Al)"],
        ["Z = 7, A = 10", "Z = 7, A = 10"],
      ],
      "អាតូមណឺត $X$ មាន $Z = 10 - 3 = 7$ ($1s^2 2s^2 2p^3 \\implies$ ខួប ២ ក្រុម VA គឺ $\\text{N}$) និង $A = 7 + 7 = 14$។",
      "Neutral atom holds 10 - 3 = 7 protons (N), A = 14, Period 2 Group VA.",
      "អានីយ៉ុង $X^{n-}$ មាន $e^- = Z + n \\implies Z = e^- - n$!"
    ),
  ],
  "les-g10-chem-u1-exam": [
    ex(
      "ex-g10-chem-u1-1",
      "សំយោគជំពូក ១ ៖ ពីអេឡិចត្រុងដល់ប្រតិកម្ម",
      "Unit 1 Synthesis Drill",
      "ធាតុ A ($Z=19$) និងធាតុ B ($Z=17$) បង្កើតសមាសធាតុអ្វី ហើយប្រភេទសម្ព័ន្ធណា?",
      "Element A (Z = 19) reacts with Element B (Z = 17). Predict formula and bond type:",
      "19 = K (IA, +1) | 17 = Cl (VIIA, -1)",
      [
        ["រូបមន្ត KCl (A⁺B⁻) • សម្ព័ន្ធអ៊ីយ៉ុងរវាងលោហៈ IA និងអាឡូសែន VIIA", "Formula KCl • Ionic bond between Group IA and VIIA"],
        ["KCl₂ • កូវ៉ាឡង់", "KCl2 • Covalent"],
        ["K₂Cl • សម្ព័ន្ធលោហៈ", "K2Cl • Metallic"],
        ["មិនប្រតិកម្មទេ", "No reaction"],
      ],
      "K ($4s^1$) បោះ $1e^-$ ឱ្យ Cl ($3s^2 3p^5$) បង្កើតអំបិល $\\text{KCl}$។",
      "Potassium donates 4s¹ electron to Chlorine yielding ionic KCl.",
      "ប្រើលេខក្រុម (IA → +1, VIIA → -1) ដើម្បីទាយរូបមន្តភ្លាម!"
    ),
  ],
  "les-g10-chem-03": [
    ex(
      "ex-g10-chem-03-1",
      "គូសរូបមន្តឡឺវីស និងវិនិច្ឆ័យប៉ូល",
      "Lewis Dot & Bond Type Drill",
      "វិភាគម៉ូលេគុល $\\text{CO}_2$, $\\text{H}_2\\text{O}$ និង $\\text{N}_2$៖ តើមួយណាមានសម្ព័ន្ធត្រី មួយណាប៉ូលែ និងមួយណាមានគូសេរី $2$ គូ?",
      "Compare CO2, H2O, and N2: identify which holds a triple bond vs molecular polarity vs 2 lone pairs on center:",
      "N₂ (5+5=10 e⁻) | H₂O (កោង 104.5°)",
      [
        ["N₂ មានសម្ព័ន្ធត្រី (N≡N) • H₂O ប៉ូលែខ្លាំង និងមានគូសេរី ២ គូលើ O • CO₂ ត្រង់មិនប៉ូលែ", "N2 has triple bond • H2O is polar with 2 lone pairs on O • CO2 is linear nonpolar"],
        ["CO₂ មានសម្ព័ន្ធត្រី", "CO2 has triple bond"],
        ["CO₂ ប៉ូលែជាង H₂O", "CO2 is more polar than H2O"],
        ["N₂ ជាអ៊ីយ៉ុង", "N2 is ionic"],
      ],
      "$\\text{N}\\equiv\\text{N}$ ចែករំលែក ៣ គូ; $\\text{H}_2\\text{O}$ កោងដោយសារ ២ គូសេរីលើ O ទើបប៉ូលែខ្លាំង; $\\text{CO}_2$ ត្រង់ស៊ីមេទ្រីមិនប៉ូលែ។",
      "N2 shares 3 pairs; bent H2O with 2 lone pairs is polar; linear CO2 cancels dipoles.",
      "ស៊ីមេទ្រីត្រង់ ១៨០° = លុបប៉ូល ($\\text{CO}_2$)!"
    ),
  ],
  "les-g10-chem-07": [
    ex(
      "ex-g10-chem-07-1",
      "បែងចែកលក្ខណៈក្រាមទាំង ៤ ប្រភេទ",
      "Solid Crystal Classification Drill",
      "ផ្គូផ្គងត្រឹមត្រូវ៖ (១) $\\text{SiO}_2$ ក្វាត, (២) $\\text{Cu}$, (៣) $\\text{KBr}$, (៤) ក្រាភីត៖",
      "Classify correctly: (1) SiO2 quartz, (2) Cu copper, (3) KBr salt, (4) Graphite:",
      "កូវ៉ាឡង់យក្ស | លោហៈ | អ៊ីយ៉ុង | 2D ចម្លងភ្លើង",
      [
        ["(១) កូវ៉ាឡង់យក្ស-រឹងមិនចម្លង • (២) លោហៈ • (៣) អ៊ីយ៉ុងផុយ • (៤) កូវ៉ាឡង់ស្រទាប់ចម្លងភ្លើង", "(1) Giant covalent insulator • (2) Metallic • (3) Brittle ionic • (4) Layered conductive covalent"],
        ["(១) ម៉ូលេគុល • (៣) លោហៈ", "(1) Molecular • (3) Metallic"],
        ["ទាំង ៤ ជាក្រាមអ៊ីយ៉ុង", "All 4 are ionic"],
        ["(៤) មិនចម្លងភ្លើង", "(4) Nonconductor"],
      ],
      "$\\text{SiO}_2$ ជាបណ្ដាញ 3D; Cu មានសមុទ្រ $e^-$; KBr រឹងផុយចម្លងពេលរលាយ; ក្រាភីតមាន $e^-$ សេរីក្នុងស្រទាប់។",
      "Each solid class exhibits distinct mechanical and electrical conductivity behavior.",
      "កំណត់លក្ខណៈខុសគ្នារវាង ក្រាភីត (ចម្លង) និង SiO₂/ពេជ្រ (អ៊ីសូឡង់)!"
    ),
  ],
  "les-g10-chem-03-p1": [
    ex(
      "ex-g10-chem-03-p1-1",
      "តម្រៀបចំណុចរំពុះតាមកម្លាំងអន្តរម៉ូលេគុល",
      "Boiling Point & Intermolecular Drill",
      "ហេតុអ្វី $\\text{HF}$ ($+19.5^\\circ\\text{C}$) រំពុះខ្ពស់ជាង $\\text{HCl}$ ($-85^\\circ\\text{C}$) ទាំង $\\text{M}(\\text{HCl})$ ធំជាង $\\text{M}(\\text{HF})$?",
      "Why does HF (+19.5 °C) boil much higher than heavier HCl (-85 °C)?",
      "សម្ព័ន្ធអ៊ីដ្រូសែន៖ H ភ្ជាប់ F, O, N",
      [
        ["HF បង្កើតសម្ព័ន្ធអ៊ីដ្រូសែនខ្លាំងរវាងម៉ូលេគុល (មាន H–F) ឯ HCl មានត្រឹម Dipole-dipole", "HF forms strong intermolecular hydrogen bonds while HCl relies only on weaker dipole-dipole forces"],
        ["HF ជាសមាសធាតុអ៊ីយ៉ុង", "HF is ionic"],
        ["F ធ្ងន់ជាង Cl", "F is heavier than Cl"],
        ["HCl គ្មានប៉ូល", "HCl is nonpolar"],
      ],
      "សម្ព័ន្ធអ៊ីដ្រូសែនកើតច្បាស់តែលើម៉ូលេគុលដែលមាន $\\text{H–F}$, $\\text{H–O}$, ឬ $\\text{H–N}$។",
      "Hydrogen bonding only forms strongly with F, O, or N.",
      "ចាំពាក្យគន្លឹះ **FON** (ហ្វ្លុយអរ អុកស៊ីសែន អាសូត)!"
    ),
  ],
  "les-g10-chem-u2-exam": [
    ex(
      "ex-g10-chem-u2-1",
      "សំយោគជំពូក ២ ៖ សម្ព័ន្ធ និងលក្ខណៈរូប",
      "Unit 2 Bonding Synthesis Drill",
      "ប្រៀបធៀបសម្ព័ន្ធគីមីក្នុង **$\\text{CaCl}_2$**, **$\\text{NH}_3$**, និង **$\\text{Fe}$**។ តើមួយណាចម្លងភ្លើងពេលរឹង និងមួយណារាងពីរ៉ាមីត?",
      "Compare CaCl2, NH3, and Fe: which conducts when solid, which is pyramidal, and which is brittle ionic?",
      "Fe (លោហៈ) | NH₃ (ពីរ៉ាមីត ១ គូសេរី) | CaCl₂ (អ៊ីយ៉ុង)",
      [
        ["Fe ចម្លងពេលរឹង • NH₃ រាងពីរ៉ាមីតប៉ូលែ • CaCl₂ ជាក្រាមអ៊ីយ៉ុងផុយ", "Fe conducts solid • NH3 is polar pyramidal • CaCl2 is a brittle ionic crystal"],
        ["CaCl₂ ចម្លងពេលរឹង", "CaCl2 conducts solid"],
        ["NH₃ ជាក្រាមអ៊ីយ៉ុង", "NH3 is ionic"],
        ["Fe ជាក្រាមម៉ូលេគុល", "Fe is molecular"],
      ],
      "ដែក ($\\text{Fe}$) មានអេឡិចត្រុងសេរី; $\\text{NH}_3$ មាន ១ គូសេរីលើអាសូត; $\\text{CaCl}_2$ ជាអំបិលអ៊ីយ៉ុង។",
      "Metallic electron sea, polar covalent trigonal pyramid, and ionic lattice neatly distinguish all three.",
      "ទម្រង់សម្ព័ន្ធគីមីពន្យល់ពីចំណុចរលាយ និងចរន្តអគ្គិសនី!"
    ),
  ],
  "les-g10-chem-05": [
    ex(
      "ex-g10-chem-05-1",
      "គណនាពង្រាវ និងលាយសូលុយស្យុង",
      "Dilution & Water Addition Drill",
      "មាន $\\text{H}_2\\text{SO}_4$ $3\\text{ M}$ មាឌ $150\\text{ mL}$។ ចង់ពង្រាវឱ្យសល់ $0.5\\text{ M}$ ត្រូវថែមទឹកសុទ្ធប៉ុន្មាន $\\text{mL}$?",
      "Start with 150 mL of 3.0 M H2SO4. How many mL of water must be added to reach 0.5 M?",
      "C₁V₁ = C₂V₂ ⇒ V₂ = 900 mL; ΔV = V₂ - V₁",
      [
        ["750 mL (V₂ = 900 mL, ថែមទឹក = 900 - 150)", "750 mL added water (V2 = 900 mL total)"],
        ["900 mL", "900 mL"],
        ["450 mL", "450 mL"],
        ["150 mL", "150 mL"],
      ],
      "$V_2 = \\frac{3.0 \\times 150}{0.5} = 900\\text{ mL} \\implies V_{\\text{ទឹក}} = 900 - 150 = 750\\text{ mL}$។",
      "Total volume V2 = 900 mL minus initial 150 mL leaves 750 mL water added.",
      "អានសំណួរឱ្យច្បាស់៖ «មាឌសរុប $V_2$» vs «មាឌទឹកបន្ថែម $V_2 - V_1$»!"
    ),
  ],
  "les-g10-chem-04": [
    ex(
      "ex-g10-chem-04-1",
      "រក N.O និងថ្លឹងសមីការ Zn + NO₃⁻",
      "Oxidation Number & Half-Reaction Drill",
      "ក្នុង $\\text{KNO}_3, \\text{NO}_2, \\text{NH}_3$, រក $\\text{N.O}$ នៃអាសូត $\\text{N}$ តាមលំដាប់៖",
      "Compute nitrogen's oxidation states in KNO3, NO2, and NH3 in order:",
      "+1 + N - 6 = 0 | N - 4 = 0 | N + 3 = 0",
      [
        ["+5, +4, -3", "+5, +4, -3"],
        ["+3, +4, +3", "+3, +4, +3"],
        ["+5, +2, -3", "+5, +2, -3"],
        ["-5, -4, +3", "-5, -4, +3"],
      ],
      "$\\text{KNO}_3: +5$; $\\text{NO}_2: +4$; $\\text{NH}_3: -3$។",
      "+5 in nitrate, +4 in nitrogen dioxide, and -3 in ammonia.",
      "លេខអុកស៊ីតកម្ម N ប្រែប្រួលពី $-3$ ដល់ $+5$ អាស្រ័យលើសមាសធាតុ!"
    ),
  ],
  "les-g10-chem-04-p1": [
    ex(
      "ex-g10-chem-04-p1-1",
      "ថ្លឹងសមីការអុកស៊ីដូរេដុក Ag + HNO₃",
      "Redox Equation Balancing Drill",
      "ថ្លឹងសមីការ $a\\text{Fe} + b\\text{HCl} \\rightarrow c\\text{FeCl}_2 + d\\text{H}_2$ និង $x\\text{Cu} + y\\text{HNO}_3(\\text{ខាប់}) \\rightarrow x\\text{Cu(NO}_3)_2 + z\\text{NO}_2 + w\\text{H}_2\\text{O}$។ រក $(x, y, z)$៖",
      "Balance Cu + HNO3(conc.) → Cu(NO3)2 + NO2↑ + H2O. Find (x, y, z):",
      "Cu (0→+2): 2e⁻ | N (+5→+4): 1e⁻ ⇒ 1 Cu : 2 NO₂",
      [
        ["x = 1, y = 4, z = 2 (Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O)", "x = 1, y = 4, z = 2"],
        ["x = 3, y = 8, z = 2 (នោះសម្រាប់ NO រាវ!)", "x = 3, y = 8, z = 2 (for dilute NO)"],
        ["x = 1, y = 2, z = 1", "x = 1, y = 2, z = 1"],
        ["x = 2, y = 6, z = 3", "x = 2, y = 6, z = 3"],
      ],
      "Cu បោះ $2e^-$ ឱ្យ $2\\text{NO}_2$ (ចាប់ $2\\times 1e^-$) រួចថែម $2\\text{NO}_3^-$ បង្កើតអំបិល $\\implies 4\\text{HNO}_3$។",
      "1 Cu supplies 2 electrons to reduce 2 NO3⁻ into 2 NO2 while 2 more NO3⁻ form Cu(NO3)2.",
      "ញែកប្រយ័ត្ន៖ $\\text{HNO}_3$ **រាវ** ផលិត $\\text{NO}$ ($3,8,2$); **ខាប់** ផលិត $\\text{NO}_2$ ($1,4,2$)!"
    ),
  ],
  "les-g10-chem-08": [
    ex(
      "ex-g10-chem-08-1",
      "គណនាប្រតិកម្មករកំណត់ និងអ៊ីយ៉ុងកករ",
      "Limiting Reagent & Net Ionic Drill",
      "លាយ $100\\text{ mL}$ $\\text{AgNO}_3$ $0.1\\text{ M}$ ($10\\text{ mmol}$) ជាមួយ $100\\text{ mL}$ $\\text{NaCl}$ $0.15\\text{ M}$ ($15\\text{ mmol}$)។ រកម៉ាសកករ $\\text{AgCl}$ ($M = 143.5$)៖",
      "Mix 100 mL 0.1 M AgNO3 (10 mmol) with 100 mL 0.15 M NaCl (15 mmol). Find AgCl precipitate mass (M = 143.5):",
      "Ag⁺ + Cl⁻ → AgCl↓ | 10 mmol < 15 mmol",
      [
        ["1.435 g (Ag⁺ អស់មុន 0.01 mol)", "1.435 g (0.01 mol Ag⁺ limiting)"],
        ["2.1525 g", "2.1525 g"],
        ["14.35 g", "14.35 g"],
        ["0 g", "0 g"],
      ],
      "$\\text{Ag}^+$ ($0.01\\text{ mol}$) អស់មុន $\\text{Cl}^-$ ($0.015\\text{ mol}$) $\\implies m_{\\text{AgCl}} = 0.01 \\times 143.5 = 1.435\\text{ g}$។",
      "0.01 mol Ag⁺ limits reaction, forming 0.01 × 143.5 = 1.435 g AgCl.",
      "សមីការអ៊ីយ៉ុងសម្រួល៖ $\\text{Ag}^+ + \\text{Cl}^- \\rightarrow \\text{AgCl}\\downarrow$ (1:1)!"
    ),
  ],
  "les-g10-chem-u3-exam": [
    ex(
      "ex-g10-chem-u3-1",
      "សំយោគជំពូក ៣ ៖ ស្តូយ៉ូម៉ែត្រី និងរេដុក",
      "Unit 3 Quantitative Chemistry Drill",
      "បោះបន្ទះ $\\text{Mg}$ ($M=24$) ចូល $200\\text{ mL}$ $\\text{HCl}$ $0.5\\text{ M}$ ($n_{\\text{HCl}} = 0.1\\text{ mol}$)។ បើបានឧស្ម័ន $\\text{H}_2$ អតិបរមា ($\\text{Mg} + 2\\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2$), រកមាឌ $\\text{H}_2$ នៅ STP ($22.4\\text{ L/mol}$):",
      "Excess Mg reacts with 200 mL of 0.5 M HCl (0.1 mol). Find H2 volume formed at STP (22.4 L/mol):",
      "n(H₂) = ½ n(HCl) = 0.05 mol | V = n × 22.4",
      [
        ["1.12 L (0.05 mol × 22.4)", "1.12 L (0.05 mol × 22.4)"],
        ["2.24 L", "2.24 L"],
        ["0.56 L", "0.56 L"],
        ["4.48 L", "4.48 L"],
      ],
      "$n_{\\text{H}_2} = \\frac{1}{2}(0.1) = 0.05\\text{ mol} \\implies V = 0.05 \\times 22.4 = 1.12\\text{ L}$។",
      "0.1 mol HCl gives 0.05 mol H2 = 1.12 L at STP.",
      "ពិនិត្យមេគុណ $2\\text{ HCl} \\rightarrow 1\\text{ H}_2$ មុនគុណ $22.4\\text{ L}$!"
    ),
  ],
  "les-g10-chem-09": [
    ex(
      "ex-g10-chem-09-1",
      "ហៅឈ្មោះអ៊ីសូមែ និងគណនាចំហេះអល់កាន",
      "Alkane Nomenclature & Combustion Drill",
      "ដុតចំហេះសព្វ $0.2\\text{ mol}$ អេតាន $\\text{C}_2\\text{H}_6$៖ $2\\text{C}_2\\text{H}_6 + 7\\text{O}_2 \\rightarrow 4\\text{CO}_2 + 6\\text{H}_2\\text{O}$។ រកម៉ូល $\\text{CO}_2$ និង $\\text{H}_2\\text{O}$៖",
      "Combust 0.2 mol ethane (C2H6) completely. Find moles of CO2 and H2O produced:",
      "1 C₂H₆ → 2 CO₂ + 3 H₂O",
      [
        ["0.4 mol CO₂ និង 0.6 mol H₂O", "0.4 mol CO2 and 0.6 mol H2O"],
        ["0.2 mol CO₂ និង 0.3 mol H₂O", "0.2 mol CO2 and 0.3 mol H2O"],
        ["0.6 mol CO₂ និង 0.4 mol H₂O", "0.6 mol CO2 and 0.4 mol H2O"],
        ["0.4 mol CO₂ និង 0.4 mol H₂O", "0.4 mol CO2 and 0.4 mol H2O"],
      ],
      "$n_{\\text{CO}_2} = 2(0.2) = 0.4\\text{ mol}$; $n_{\\text{H}_2\\text{O}} = 3(0.2) = 0.6\\text{ mol}$ (ផ្ទៀង៖ $0.6 - 0.4 = 0.2\\text{ mol}$ អេតាន!)។",
      "0.2 mol C2H6 produces 0.4 mol CO2 and 0.6 mol H2O.",
      "ផ្ទៀងផ្ទាត់អល់កាន៖ $n_{\\text{អល់កាន}} = n_{\\text{H}_2\\text{O}} - n_{\\text{CO}_2}$!"
    ),
  ],
  "les-g10-chem-10": [
    ex(
      "ex-g10-chem-10-1",
      "ញែកប្រតិកម្មអល់សែន អល់គីន និងប៉ែនសែន",
      "Alkene, Alkyne & Benzene Reactivity Drill",
      "បង្ហូរ $0.1\\text{ mol}$ ប្រូប៉ែន ($\\text{C}_3\\text{H}_6$) និង $0.1\\text{ mol}$ អាសេទីឡែន ($\\text{C}_2\\text{H}_2$) ដាច់ដោយឡែកចូលទឹកប្រូមលើស។ តើមួយណាស៊ី $\\text{Br}_2$ ប៉ុន្មានម៉ូល?",
      "0.1 mol propene (C3H6) and 0.1 mol acetylene (C2H2) separately react completely with excess Br2. Find Br2 consumed by each:",
      "C=C (1π): 1 Br₂ | C≡C (2π): 2 Br₂",
      [
        ["C₃H₆ ស៊ី 0.1 mol Br₂ • C₂H₂ ស៊ី 0.2 mol Br₂", "Propene consumes 0.1 mol Br2 • Acetylene consumes 0.2 mol Br2"],
        ["ទាំងពីរស៊ី 0.1 mol Br₂", "Both consume 0.1 mol Br2"],
        ["C₃H₆ ស៊ី 0.2 mol Br₂", "Propene consumes 0.2 mol"],
        ["មិនស៊ី Br₂ ទេ", "No reaction"],
      ],
      "ប្រូប៉ែនមាន $1$ សម្ព័ន្ធ $\\pi$ ($0.1\\text{ mol Br}_2$); អាសេទីឡែនមាន $2$ សម្ព័ន្ធ $\\pi$ ($0.2\\text{ mol Br}_2$)។",
      "One π-bond takes 1 Br2; triple-bond acetylene takes 2 Br2.",
      "រាប់ចំនួនសម្ព័ន្ធ $\\pi$ ឱ្យច្បាស់៖ ទ្វេ $= 1\\pi$, ត្រី $= 2\\pi$!"
    ),
  ],
  "les-g10-chem-10-p1": [
    ex(
      "ex-g10-chem-10-p1-1",
      "គណនាជីគីមី N-P-K និងចំហេះអ៊ីដ្រូកាបូន",
      "Hydrocarbon Formula & Urea %N Drill",
      "ដុតអ៊ីដ្រូកាបូន $A$ បាន $0.6\\text{ mol CO}_2$ និង $0.4\\text{ mol H}_2\\text{O}$ ($n_{\\text{CO}_2} > n_{\\text{H}_2\\text{O}}$)។ បើ $A$ ជាអល់គីន ចូររកម៉ូល $A$ និងរូបមន្តម៉ូលេគុល៖",
      "Alkyne A burns cleanly yielding 0.6 mol CO2 and 0.4 mol H2O. Determine moles of A and its molecular formula:",
      "n_A = n_CO₂ - n_H₂O = 0.2 mol | C = 0.6 / 0.2 = 3",
      [
        ["n_A = 0.2 mol និងរូបមន្ត C₃H₄ (ប្រូពីន)", "nA = 0.2 mol and formula C3H4 (Propyne)"],
        ["n_A = 0.4 mol និង C₂H₂", "nA = 0.4 mol and C2H2"],
        ["n_A = 0.2 mol និង C₃H₆", "nA = 0.2 mol and C3H6"],
        ["n_A = 0.1 mol និង C₆H₆", "nA = 0.1 mol and C6H6"],
      ],
      "ចំពោះអល់គីន $n_A = n_{\\text{CO}_2} - n_{\\text{H}_2\\text{O}} = 0.6 - 0.4 = 0.2\\text{ mol} \\implies n_C = 0.6 / 0.2 = 3 \\implies \\text{C}_3\\text{H}_4$!",
      "For alkynes, n_A = n_CO2 - n_H2O = 0.2 mol; carbon atoms = 0.6/0.2 = 3 → C3H4.",
      "សមមូលងាយចាំ៖ អល់កាន ($\\text{H}_2\\text{O}-\\text{CO}_2$), អល់គីន ($\\text{CO}_2-\\text{H}_2\\text{O}$)!"
    ),
  ],
  "les-g10-chem-u4-exam": [
    ex(
      "ex-g10-chem-u4-1",
      "វិញ្ញាសាសមាសគីមីវិទ្យាថ្នាក់ទី ១០ ទូទាំងកម្មវិធី",
      "Full Grade 10 Chemistry Capstone Drill",
      "ផ្ទៀងផ្ទាត់ ៣ ផ្នែក៖ (១) អេឡិចត្រុងក្នុង $^{27}_{13}\\text{Al}^{3+}$, (២) N.O នៃ Mn ក្នុង $\\text{MnO}_4^-$, (៣) រូបមន្តអេទីឡែន + តួនាទីជី N៖",
      "3-part review: (1) electrons in Al³⁺ (Z=13), (2) N.O of Mn in MnO4⁻, (3) Ethene formula & role of Nitrogen (N):",
      "13 - 3 = 10 | Mn - 8 = -1 | C₂H₄",
      [
        ["(១) 10 e⁻ • (២) +7 • (៣) C₂H₄, N ជំនួយដើម-ស្លឹកបៃតង", "(1) 10 e⁻ • (2) +7 • (3) C2H4, N boosts leaves & stems"],
        ["(១) 16 e⁻ • (២) +4 • (៣) C₂H₆", "(1) 16 e⁻ • (2) +4 • (3) C2H6"],
        ["(១) 13 e⁻ • (២) +6", "(1) 13 e⁻ • (2) +6"],
        ["(២) -7 • (៣) C₂H₂", "(2) -7 • (3) C2H2"],
      ],
      "(១) $13 - 3 = 10e^-$; (២) $x + 4(-2) = -1 \\implies +7$; (៣) អេទីឡែន $\\text{C}_2\\text{H}_4$, ជីអាសូត N ជួយស្លឹក-ដើម។",
      "10 e⁻, +7 oxidation state, ethene C2H4, and leafy N growth synthesize all 4 Grade 10 units.",
      "ត្រៀមខ្លួនរួចរាល់សម្រាប់គីមីវិទ្យាថ្នាក់ទី ១១!"
    ),
  ],
};

export function getG10ChemistryInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G10_CHEMISTRY_EXERCISES[lessonId];
}
