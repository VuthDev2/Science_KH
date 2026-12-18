import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G11_PHYS_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // =========================================================================
  // UNIT 1: ELECTROSTATICS & CAPACITANCE (3)
  // =========================================================================

  // Lesson 01: Electrostatics & Coulomb's Law
  "les-g11-phys-01": chk(
    "g11p01-chk",
    "បន្ទុកចំនុចពីរ q₁ = +1 µC និង q₂ = -2 µC ស្ថិតនៅចម្ងាយ r = 0.3 m ពីគ្នាក្នុងខ្យល់។ គណនាកម្លាំងអន្តរកម្ម F៖",
    "Two charges q₁ = +1 µC and q₂ = -2 µC are 0.3 m apart in air. Compute interaction force F:",
    [
      ["F = 0.2 N (កម្លាំងទាញ)", "F = 0.2 N (attractive)"],
      ["F = 0.2 N (កម្លាំងច្រាន)", "F = 0.2 N (repulsive)"],
      ["F = 0.06 N", "F = 0.06 N"],
      ["F = 2 N", "F = 2 N"],
    ],
    "F = (9 × 10⁹) × |(10⁻⁶)(-2 × 10⁻⁶)| / (0.3)² = (1.8 × 10⁻²) / 0.09 = 0.2 N។ សញ្ញាផ្ទុយគ្នាទាញគ្នា!",
    "F = (9 × 10⁹)(2 × 10⁻¹²) / 0.09 = 0.2 N. Opposite charges attract."
  ),

  // Lesson 02: Electric Fields & Electric Potential
  "les-g11-phys-02": chk(
    "g11p02-chk",
    "ដែនអគ្គិសនីស្មើ E = 4000 V/m រវាងបន្ទះលោហៈស្របពីរដែលឃ្លាតពីគ្នា d = 2 cm = 0.02 m។ គណនាតង់ស្យុង U៖",
    "Uniform electric field E = 4000 V/m between plates separated by d = 2 cm (0.02 m). Find voltage U:",
    [
      ["U = 80 V", "U = 80 V"],
      ["U = 200 V", "U = 200 V"],
      ["U = 800 V", "U = 800 V"],
      ["U = 20 V", "U = 20 V"],
    ],
    "U = E · d = 4000 V/m × 0.02 m = 80 V។",
    "U = E · d = 4000 × 0.02 = 80 V."
  ),

  // Lesson 03: Capacitors & Energy Storage
  "les-g11-phys-03": chk(
    "g11p03-chk",
    "កុងដង់សាទ័រមួយមាន C = 20 µF ត្រូវបានសាកដល់តង់ស្យុង U = 50 V។ គណនាថាមពលអគ្គិសនីស្តុកទុក W៖",
    "A capacitor C = 20 µF is charged to voltage U = 50 V. Compute stored energy W:",
    [
      ["W = 0.025 J = 25 mJ", "W = 0.025 J = 25 mJ"],
      ["W = 0.05 J = 50 mJ", "W = 0.05 J = 50 mJ"],
      ["W = 0.5 J", "W = 0.5 J"],
      ["W = 0.001 J", "W = 0.001 J"],
    ],
    "W = 1/2 C U² = 1/2 (20 × 10⁻⁶) × 50² = 10⁻⁵ × 2500 = 0.025 J = 25 mJ!",
    "W = 1/2 C U² = 1/2 (20 × 10⁻⁶)(2500) = 0.025 J = 25 mJ."
  ),

  // =========================================================================
  // UNIT 2: DC CIRCUITS & CLOSED LOOP OHM'S LAW (2)
  // =========================================================================

  // Lesson 06: Ohm's Law for Complete Closed Circuits
  "les-g11-phys-06": chk(
    "g11p06-chk",
    "ថ្មមួយមាន E = 9 V, r = 0.5 Ω ភ្ជាប់នឹងរេស៊ីស្តង់ R = 4 Ω។ គណនាចរន្ត I និងតង់ស្យុងរវាងប៉ូល U៖",
    "A cell with E = 9 V, r = 0.5 Ω connects to R = 4 Ω. Find current I and terminal voltage U:",
    [
      ["I = 2 A និង U = 8 V", "I = 2 A and U = 8 V"],
      ["I = 2.25 A និង U = 9 V", "I = 2.25 A and U = 9 V"],
      ["I = 2 A និង U = 9 V", "I = 2 A and U = 9 V"],
      ["I = 1.8 A និង U = 7.2 V", "I = 1.8 A and U = 7.2 V"],
    ],
    "I = E / (R + r) = 9 / (4 + 0.5) = 9 / 4.5 = 2 A។ U = E - rI = 9 - 0.5(2) = 8 V (ឬ U = RI = 4 × 2 = 8 V)!",
    "I = 9 / 4.5 = 2 A; U = 9 - 1 = 8 V (or U = RI = 8 V)."
  ),

  // Lesson 08: Grouping of Cells, Electric Power & Efficiency
  "les-g11-phys-08": chk(
    "g11p08-chk",
    "ថ្មពិល ២ គ្រាប់ដូចគ្នា (គ្រាប់នីមួយៗ E = 1.5 V, r = 0.5 Ω) ផ្គុំជាស៊េរី ភ្ជាប់នឹងអំពូល R = 2 Ω។ គណនាទិន្នផល η៖",
    "Two identical cells (each E = 1.5 V, r = 0.5 Ω) in series power bulb R = 2 Ω. Find efficiency η:",
    [
      ["η = 66.7% (2/3)", "η = 66.7% (2/3)"],
      ["η = 80%", "η = 80%"],
      ["η = 50%", "η = 50%"],
      ["η = 75%", "η = 75%"],
    ],
    "r_eq = 2 × 0.5 = 1 Ω។ η = R / (R + r_eq) = 2 / (2 + 1) = 2/3 ≈ 66.7%!",
    "r_eq = 1 Ω. η = R / (R + r_eq) = 2 / 3 ≈ 66.7%."
  ),

  // =========================================================================
  // UNIT 3: MAGNETIC FIELDS & ELECTROMAGNETIC FORCES (3)
  // =========================================================================

  // Lesson 04: Magnetic Fields & Lorentz Force
  "les-g11-phys-04": chk(
    "g11p04-chk",
    "ភាគល្អិតបន្ទុក q = 2 µC បាញ់កាត់កែង (α = 90°) ក្នុងដែន B = 0.1 T ដោយល្បឿន v = 5 × 10⁵ m/s។ គណនាកម្លាំងឡូរ៉ិន F៖",
    "Charge q = 2 µC moves at v = 5 × 10⁵ m/s perpendicular (α = 90°) to B = 0.1 T. Find Lorentz force F:",
    [
      ["F = 0.1 N", "F = 0.1 N"],
      ["F = 1 N", "F = 1 N"],
      ["F = 0.01 N", "F = 0.01 N"],
      ["F = 0.5 N", "F = 0.5 N"],
    ],
    "F = |q| v B sin(90°) = (2 × 10⁻⁶) × (5 × 10⁵) × 0.1 = 1 × 0.1 = 0.1 N!",
    "F = (2 × 10⁻⁶)(5 × 10⁵)(0.1) = 0.1 N."
  ),

  // Lesson 07: Laplace Electromagnetic Force on Conductors
  "les-g11-phys-07": chk(
    "g11p07-chk",
    "ខ្សែចម្លងត្រង់ប្រវែង L = 0.3 m ផ្ទុកចរន្ត I = 2 A ស្ថិតកាត់កែងក្នុងដែន B = 0.5 T។ គណនាកម្លាំងឡាប្លាស F៖",
    "Straight wire L = 0.3 m carries I = 2 A perpendicularly in B = 0.5 T. Find Laplace force F:",
    [
      ["F = 0.3 N", "F = 0.3 N"],
      ["F = 3 N", "F = 3 N"],
      ["F = 0.15 N", "F = 0.15 N"],
      ["F = 0.6 N", "F = 0.6 N"],
    ],
    "F = I · L · B · sin(90°) = 2 × 0.3 × 0.5 × 1 = 0.3 N!",
    "F = I L B = 2 × 0.3 × 0.5 = 0.3 N."
  ),

  // Lesson 09: Magnetic Fields Created by Electric Currents
  "les-g11-phys-09": chk(
    "g11p09-chk",
    "គណនាអាំងឌុចស្យុងម៉ាញេទិច B នៅចម្ងាយ r = 5 cm = 0.05 m ពីខ្សែចម្លងត្រង់វែងអនន្តផ្ទុកចរន្ត I = 10 A៖",
    "Compute magnetic field B at r = 5 cm (0.05 m) from a long straight wire carrying I = 10 A:",
    [
      ["B = 4 × 10⁻⁵ T", "B = 4 × 10⁻⁵ T"],
      ["B = 2 × 10⁻⁵ T", "B = 2 × 10⁻⁵ T"],
      ["B = 4π × 10⁻⁵ T", "B = 4π × 10⁻⁵ T"],
      ["B = 1 × 10⁻⁴ T", "B = 1 × 10⁻⁴ T"],
    ],
    "B = 2 × 10⁻⁷ × (I / r) = 2 × 10⁻⁷ × (10 / 0.05) = 2 × 10⁻⁷ × 200 = 4 × 10⁻⁵ T!",
    "B = 2 × 10⁻⁷ (10 / 0.05) = 4 × 10⁻⁵ T."
  ),

  // =========================================================================
  // UNIT 4: ELECTROMAGNETIC INDUCTION & SELF-INDUCTION (2)
  // =========================================================================

  // Lesson 05: Electromagnetic Induction & Faraday's Law
  "les-g11-phys-05": chk(
    "g11p05-chk",
    "ហ្វ្លុចម៉ាញេទិចកាត់របុំខ្សែមួយប្រែប្រួលពី Φ₁ = 0.6 Wb ទៅ Φ₂ = 0.2 Wb ក្នុងរយៈពេល Δt = 0.05 s។ គណនា e៖",
    "Magnetic flux drops from 0.6 Wb to 0.2 Wb in Δt = 0.05 s. Compute induced EMF e:",
    [
      ["e = +8 V", "e = +8 V"],
      ["e = -8 V", "e = -8 V"],
      ["e = +0.8 V", "e = +0.8 V"],
      ["e = +4 V", "e = +4 V"],
    ],
    "e = -ΔΦ / Δt = -(0.2 - 0.6) / 0.05 = -(-0.4) / 0.05 = +8 V!",
    "e = -ΔΦ / Δt = -(-0.4) / 0.05 = +8 V."
  ),

  // Lesson 10: Self-Induction, Inductance L & Stored Magnetic Energy
  "les-g11-phys-10": chk(
    "g11p10-chk",
    "បូប៊ីនមួយមាន L = 0.1 H ផ្ទុកចរន្ត I = 4 A។ គណនាថាមពលម៉ាញេទិចស្តុកទុកក្នុងបូប៊ីន W_m៖",
    "A coil with L = 0.1 H carries current I = 4 A. Find stored magnetic energy W_m:",
    [
      ["W_m = 0.8 J", "W_m = 0.8 J"],
      ["W_m = 1.6 J", "W_m = 1.6 J"],
      ["W_m = 0.4 J", "W_m = 0.4 J"],
      ["W_m = 0.08 J", "W_m = 0.08 J"],
    ],
    "W_m = 1/2 L I² = 1/2 (0.1) × 4² = 0.05 × 16 = 0.8 J!",
    "W_m = 1/2 L I² = 1/2 (0.1)(16) = 0.8 J."
  ),
};

const RAW_G11_PHYS_EXERCISES: Record<string, PracticeExercise[]> = {
  // =========================================================================
  // UNIT 1: ELECTROSTATICS & CAPACITANCE
  // =========================================================================

  "les-g11-phys-01": [
    ex(
      "ex-g11-phys-01-1",
      "ច្បាប់គូឡុំក្នុងមជ្ឈដ្ឋានឌីអេឡិចទ្រិច",
      "Coulomb Force in Dielectric Medium",
      "បន្ទុកពីរ q₁ = +2 µC និង q₂ = +6 µC នៅចម្ងាយ r = 0.3 m ពីគ្នាក្នុងប្រេងកាត (ε_r = 2)។ គណនាកម្លាំង F៖",
      "Two charges q₁ = +2 µC and q₂ = +6 µC are 0.3 m apart in kerosene (ε_r = 2). Compute repulsive force F:",
      "F = \\frac{k |q_1 q_2|}{\\varepsilon_r r^2}",
      [
        ["F = 0.6 N", "F = 0.6 N"],
        ["F = 1.2 N", "F = 1.2 N"],
        ["F = 0.3 N", "F = 0.3 N"],
        ["F = 2.4 N", "F = 2.4 N"],
      ],
      "ក្នុងសុញ្ញាកាស F₀ = (9 × 10⁹) × (12 × 10⁻¹²) / 0.09 = 1.2 N។ ក្នុងប្រេងកាត F = F₀ / ε_r = 1.2 / 2 = 0.6 N។",
      "In vacuum F₀ = 1.2 N. In kerosene with ε_r = 2, F = 1.2 / 2 = 0.6 N.",
      "កុំភ្លេចចែកនឹងថេរឌីអេឡិចទ្រិច ε_r = 2!"
    ),
  ],

  "les-g11-phys-02": [
    ex(
      "ex-g11-phys-02-1",
      "ដែនអគ្គិសនីស្មើ និងល្បឿនភាគល្អិត",
      "Uniform Electric Field Work Drill",
      "ប្រូតុង (q = 1.6 × 10⁻¹⁹ C) ផ្លាស់ទីឆ្លងកាត់ដែនស្មើ E = 5000 V/m លើចម្ងាយ d = 4 cm = 0.04 m ស្របទិសដៅដែន។ គណនាការងារ W៖",
      "A proton (q = 1.6 × 10⁻¹⁹ C) moves d = 4 cm (0.04 m) parallel to uniform E = 5000 V/m. Calculate work W:",
      "W = q \\cdot E \\cdot d",
      [
        ["W = 3.2 × 10⁻¹៧ J", "W = 3.2 × 10⁻¹7 J"],
        ["W = 1.6 × 10⁻¹៧ J", "W = 1.6 × 10⁻¹7 J"],
        ["W = 6.4 × 10⁻¹៧ J", "W = 6.4 × 10⁻¹7 J"],
        ["W = 3.2 × 10⁻¹⁵ J", "W = 3.2 × 10⁻¹5 J"],
      ],
      "U = E · d = 5000 × 0.04 = 200 V។ W = q · U = (1.6 × 10⁻¹⁹) × 200 = 3.2 × 10⁻¹⁷ J។",
      "U = Ed = 5000 × 0.04 = 200 V. W = qU = (1.6 × 10⁻¹⁹)(200) = 3.2 × 10⁻¹⁷ J.",
      "W = q · E · d = 1.6 × 10⁻¹⁹ × 200 = 3.2 × 10⁻¹⁷ J!"
    ),
  ],

  "les-g11-phys-03": [
    ex(
      "ex-g11-phys-03-1",
      "បណ្តុំកុងដង់សាទ័រចម្រុះ ស៊េរី-ខ្នែង",
      "Capacitor Network Equivalent and Charge",
      "កុងដង់សាទ័រ C₁ = 4 µF ផ្គុំជាខ្នែងជាមួយ C₂ = 6 µF រួចបណ្តុំនេះតជាស៊េរីជាមួយ C₃ = 10 µF។ គណនា C_eq នៃសៀគ្វីទាំងមូល៖",
      "C₁ = 4 µF parallel with C₂ = 6 µF, then connected in series with C₃ = 10 µF. Find total C_eq:",
      "C_{12} = C_1 + C_2, \\quad C_{eq} = \\frac{C_{12} \\cdot C_3}{C_{12} + C_3}",
      [
        ["C_eq = 5 µF", "C_eq = 5 µF"],
        ["C_eq = 20 µF", "C_eq = 20 µF"],
        ["C_eq = 2.4 µF", "C_eq = 2.4 µF"],
        ["C_eq = 10 µF", "C_eq = 10 µF"],
      ],
      "C₁₂ = 4 + 6 = 10 µF។ C_eq = (10 × 10) / (10 + 10) = 100 / 20 = 5 µF។",
      "C₁₂ = 4 + 6 = 10 µF in parallel. In series with C₃ = 10 µF: C_eq = (10 × 10) / 20 = 5 µF.",
      "គណនាបណ្តុំខ្នែង C₁ + C₂ = 10 µF ជាមុន រួចគណនាស៊េរីជាមួយ C₃!"
    ),
  ],

  // =========================================================================
  // UNIT 2: DC CIRCUITS & CLOSED LOOP OHM'S LAW
  // =========================================================================

  "les-g11-phys-06": [
    ex(
      "ex-g11-phys-06-1",
      "ច្បាប់អូមសៀគ្វីបិទ និងការធ្លាក់តង់ស្យុង",
      "Ohm's Law for Complete Circuit Drill",
      "ប្រភព E = 24 V, r = 2 Ω ភ្ជាប់នឹងរេស៊ីស្តង់ពីរ R₁ = 4 Ω និង R₂ = 6 Ω តជាស៊េរី។ គណនាចរន្ត I និងតង់ស្យុងលើ R₂៖",
      "Source E = 24 V, r = 2 Ω connected to series loads R₁ = 4 Ω and R₂ = 6 Ω. Find I and U₂:",
      "I = \\frac{E}{R_1 + R_2 + r}, \\quad U_2 = R_2 \\cdot I",
      [
        ["I = 2 A និង U₂ = 12 V", "I = 2 A and U₂ = 12 V"],
        ["I = 2 A និង U₂ = 8 V", "I = 2 A and U₂ = 8 V"],
        ["I = 2.4 A និង U₂ = 14.4 V", "I = 2.4 A and U₂ = 14.4 V"],
        ["I = 1.5 A និង U₂ = 9 V", "I = 1.5 A and U₂ = 9 V"],
      ],
      "R_total = 4 + 6 + 2 = 12 Ω។ I = 24 / 12 = 2 A។ U₂ = R₂ · I = 6 × 2 = 12 V។",
      "R_total = 12 Ω. Current I = 24 / 12 = 2 A. Voltage U₂ = 6(2) = 12 V.",
      "បូករេស៊ីស្តង់ទាំងអស់ចូលគ្នា រួចគណនា I = E / R_total!"
    ),
  ],

  "les-g11-phys-08": [
    ex(
      "ex-g11-phys-08-1",
      "ការផ្គុំថ្មជាខ្នែង និងទិន្នផល",
      "Parallel Battery Grouping and Efficiency",
      "ថ្មពិល ២ គ្រាប់ដូចគ្នា (គ្រាប់នីមួយៗ E = 6 V, r = 1 Ω) ផ្គុំជាខ្នែង ភ្ជាប់នឹងបន្ទុក R = 4.5 Ω។ គណនាចរន្ត I និងទិន្នផល η៖",
      "Two identical cells (E = 6 V, r = 1 Ω) in parallel power load R = 4.5 Ω. Compute current I and efficiency η:",
      "E_{eq} = E, \\quad r_{eq} = \\frac{r}{2}, \\quad \\eta = \\frac{R}{R + r_{eq}}",
      [
        ["I = 1.2 A និង η = 90%", "I = 1.2 A and η = 90%"],
        ["I = 1.0 A និង η = 80%", "I = 1.0 A and η = 80%"],
        ["I = 1.2 A និង η = 81.8%", "I = 1.2 A and η = 81.8%"],
        ["I = 2.4 A និង η = 90%", "I = 2.4 A and η = 90%"],
      ],
      "E_eq = 6 V; r_eq = 1/2 = 0.5 Ω។ I = 6 / (4.5 + 0.5) = 6 / 5 = 1.2 A។ η = 4.5 / (4.5 + 0.5) = 4.5 / 5 = 0.90 = 90%។",
      "E_eq = 6 V, r_eq = 0.5 Ω. I = 6 / 5 = 1.2 A. Efficiency η = 4.5 / 5 = 90%.",
      "ផ្គុំជាខ្នែង E_eq = E និង r_eq = r / 2 = 0.5 Ω!"
    ),
  ],

  // =========================================================================
  // UNIT 3: MAGNETIC FIELDS & ELECTROMAGNETIC FORCES
  // =========================================================================

  "les-g11-phys-04": [
    ex(
      "ex-g11-phys-04-1",
      "គណនាកាំគន្លង និងខួបវិលក្នុងដែនម៉ាញេទិច",
      "Magnetic Orbital Radius and Period Drill",
      "អេឡិចត្រុង (m = 9.1 × 10⁻³¹ kg, q = -1.6 × 10⁻¹⁹ C) បាញ់កាត់កែងក្នុង B = 10⁻³ T ដោយ v = 2 × 10⁶ m/s។ គណនាកាំ R នៃគន្លង៖",
      "An electron (m = 9.1 × 10⁻³¹ kg) injected perpendicularly into B = 10⁻³ T at v = 2 × 10⁶ m/s. Compute radius R:",
      "R = \\frac{m \\cdot v}{|q| \\cdot B}",
      [
        ["R ≈ 0.0114 m = 1.14 cm", "R ≈ 0.0114 m = 1.14 cm"],
        ["R ≈ 0.0228 m = 2.28 cm", "R ≈ 0.0228 m = 2.28 cm"],
        ["R ≈ 0.114 m = 11.4 cm", "R ≈ 0.114 m = 11.4 cm"],
        ["R ≈ 0.0057 m = 0.57 cm", "R ≈ 0.0057 m = 0.57 cm"],
      ],
      "R = [(9.1 × 10⁻³¹) × (2 × 10⁶)] / [(1.6 × 10⁻¹⁹) × 10⁻³] = (1.82 × 10⁻²⁴) / (1.6 × 10⁻²²) = 0.011375 m ≈ 1.14 cm។",
      "R = (9.1 × 10⁻³¹)(2 × 10⁶) / (1.6 × 10⁻²²) ≈ 0.0114 m = 1.14 cm.",
      "R = mv / (|q|B) គិតជាម៉ែត្រ!"
    ),
  ],

  "les-g11-phys-07": [
    ex(
      "ex-g11-phys-07-1",
      "កម្លាំងឡាប្លាស និងតុល្យភាពកម្លាំងទម្ងន់",
      "Laplace Force Levitating Conductor",
      "របារដែកប្រវែង L = 0.2 m មានម៉ាស m = 10 g = 0.01 kg ដាក់កាត់កែងក្នុងដែនដេក B = 0.5 T (យក g = 10 m/s²)។ គណនាចរន្ត I ដើម្បីឱ្យកម្លាំងឡាប្លាសទប់ទម្ងន់របារបាន៖",
      "A rod L = 0.2 m with mass m = 10 g (0.01 kg) is suspended horizontally in B = 0.5 T (g = 10 m/s²). Find current I to balance gravity:",
      "F = I \\cdot L \\cdot B = m \\cdot g",
      [
        ["I = 1 A", "I = 1 A"],
        ["I = 0.5 A", "I = 0.5 A"],
        ["I = 2 A", "I = 2 A"],
        ["I = 0.1 A", "I = 0.1 A"],
      ],
      "P = m · g = 0.01 × 10 = 0.1 N។ F = I · L · B = P ⇒ I × 0.2 × 0.5 = 0.1 ⇒ 0.1 · I = 0.1 ⇒ I = 1 A។",
      "P = mg = 0.1 N. I(0.2)(0.5) = 0.1 ⇒ 0.1 I = 0.1 ⇒ I = 1 A.",
      "ទម្ងន់ P = mg ត្រូវស្មើកម្លាំងឡាប្លាស F = ILB!"
    ),
  ],

  "les-g11-phys-09": [
    ex(
      "ex-g11-phys-09-1",
      "ដែនម៉ាញេទិចរង្វង់ចរន្ត N ជុំ",
      "Circular Coil Magnetic Field Drill",
      "រង្វង់ខ្សែចរន្តមួយមានកាំ R = 10 cm = 0.1 m មាន N = 50 ជុំ ផ្ទុកចរន្ត I = 2 A។ គណនា B នៅផ្ចិតរង្វង់ខ្សែ៖",
      "A circular coil of radius R = 10 cm (0.1 m) with N = 50 turns carries I = 2 A. Calculate B at its center:",
      "B = 2\\pi \\times 10^{-7} \\cdot \\frac{N \\cdot I}{R}",
      [
        ["B = 2π × 10⁻⁴ T ≈ 6.28 × 10⁻⁴ T", "B = 2π × 10⁻⁴ T ≈ 6.28 × 10⁻⁴ T"],
        ["B = π × 10⁻⁴ T", "B = π × 10⁻⁴ T"],
        ["B = 4π × 10⁻⁴ T", "B = 4π × 10⁻⁴ T"],
        ["B = 2 × 10⁻⁴ T", "B = 2 × 10⁻⁴ T"],
      ],
      "B = 2π × 10⁻⁷ × (50 × 2 / 0.1) = 2π × 10⁻⁷ × (100 / 0.1) = 2π × 10⁻⁷ × 1000 = 2π × 10⁻⁴ T ≈ 6.28 × 10⁻⁴ T។",
      "B = 2π × 10⁻⁷ (50 × 2 / 0.1) = 2π × 10⁻⁴ T ≈ 6.28 × 10⁻⁴ T.",
      "កុំភ្លេចគុណនឹងចំនួនជុំ N = 50!"
    ),
  ],

  // =========================================================================
  // UNIT 4: ELECTROMAGNETIC INDUCTION & SELF-INDUCTION
  // =========================================================================

  "les-g11-phys-05": [
    ex(
      "ex-g11-phys-05-1",
      "កម្លាំងអគ្គិសនីចលករ និងចរន្តអាំងឌ្វីក្នុងសៀគ្វី",
      "Induced EMF and Circuit Current Drill",
      "ស៊ុមខ្សែរាងការេជ្រុង a = 10 cm = 0.1 m (S = 0.01 m²) មាន R = 2 Ω កាត់កែងក្នុងដែន B (θ = 0°)។ បើ B កើនឡើងស្មើពី 0.2 T ដល់ 1.0 T ក្នុង Δt = 0.04 s គណនា I_i៖",
      "Square loop a = 10 cm (S = 0.01 m²) with R = 2 Ω perpendicular to B. Field increases from 0.2 T to 1.0 T in 0.04 s. Find induced current I_i:",
      "e = -\\frac{\\Delta \\Phi}{\\Delta t} = -S \\cdot \\frac{\\Delta B}{\\Delta t}, \\quad I_i = \\frac{|e|}{R}",
      [
        ["|e| = 0.2 V និង I_i = 0.1 A", "|e| = 0.2 V and I_i = 0.1 A"],
        ["|e| = 0.4 V និង I_i = 0.2 A", "|e| = 0.4 V and I_i = 0.2 A"],
        ["|e| = 0.2 V និង I_i = 0.4 A", "|e| = 0.2 V and I_i = 0.4 A"],
        ["|e| = 2.0 V និង I_i = 1.0 A", "|e| = 2.0 V and I_i = 1.0 A"],
      ],
      "ΔΦ = S · ΔB = 0.01 × (1.0 - 0.2) = 0.008 Wb។ |e| = 0.008 / 0.04 = 0.2 V។ I_i = 0.2 / 2 = 0.1 A។",
      "ΔΦ = 0.01(0.8) = 0.008 Wb. |e| = 0.008 / 0.04 = 0.2 V. Current I_i = 0.2 / 2 = 0.1 A.",
      "|e| = S ΔB / Δt រួចចែកនឹង R ដើម្បីរកចរន្ត!"
    ),
  ],

  "les-g11-phys-10": [
    ex(
      "ex-g11-phys-10-1",
      "គណនាអាំងឌុចតង់ និងថាមពលសូឡេណូអ៊ីត",
      "Solenoid Inductance and Energy Drill",
      "សូឡេណូអ៊ីតមួយមានប្រវែង l = 0.4 m, ផ្ទៃមុខកាត់ S = 10 cm² = 10⁻³ m², ចំនួនជុំ N = 400។ គណនា L និងថាមពល W_m ពេល I = 5 A៖",
      "A solenoid of l = 0.4 m, S = 10 cm² (10⁻³ m²), N = 400 turns. Compute L and energy W_m at I = 5 A:",
      "L = 4\\pi \\times 10^{-7} \\cdot \\frac{N^2}{l} \\cdot S, \\quad W_m = \\frac{1}{2} L \\cdot I^2",
      [
        ["L ≈ 0.503 mH និង W_m ≈ 6.28 mJ", "L ≈ 0.503 mH and W_m ≈ 6.28 mJ"],
        ["L ≈ 1.0 mH និង W_m ≈ 12.5 mJ", "L ≈ 1.0 mH and W_m ≈ 12.5 mJ"],
        ["L ≈ 0.25 mH និង W_m ≈ 3.14 mJ", "L ≈ 0.25 mH and W_m ≈ 3.14 mJ"],
        ["L ≈ 0.503 mH និង W_m ≈ 1.26 mJ", "L ≈ 0.503 mH and W_m ≈ 1.26 mJ"],
      ],
      "N² = 160000; L = 4π × 10⁻⁷ × (160000 / 0.4) × 10⁻³ = 4π × 10⁻⁷ × 400000 × 10⁻³ = 4π × 10⁻⁷ × 400 = 1.6π × 10⁻⁴ H ≈ 0.5027 mH។ W_m = 1/2 (1.6π × 10⁻⁴) × 25 = 2π × 10⁻³ J ≈ 6.28 mJ!",
      "L = (4π × 10⁻⁷)(400000)(10⁻³) = 1.6π × 10⁻⁴ H ≈ 0.503 mH. W_m = 1/2 (1.6π × 10⁻⁴)(25) ≈ 6.28 mJ.",
      "L = 4π × 10⁻⁷ (N²/l) S រួច W_m = 1/2 L I²!"
    ),
  ],
};

export function getG11PhysicsInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G11_PHYS_EXERCISES[lessonId];
}
