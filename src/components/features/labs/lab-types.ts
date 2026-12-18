// ==============================================================================
// ScienceKH — STEM Micro-Labs Data Models & Types (ប្រភេទបន្ទប់ពិសោធន៍និម្មិត)
// Defines interactive physics, chemistry, biology, and math simulations
// Aligned with Cambodia MoEYS Grades 7–12 National Curriculum
// ==============================================================================

export type LabSubject = "physics" | "chemistry" | "biology" | "mathematics";

/** What a learner can do after opening a published catalogue record. */
export type LabActivityType = "interactive_simulation";

/**
 * Keep provenance deliberately narrow: these records are ScienceKH-built models,
 * not a claim of MoEYS publication or approval.
 */
export type LabSourceClassification = "sciencekh_original_simulation";

export type LabDifficulty = "grade7_8" | "grade9_brevet" | "grade10_11" | "grade12_bacii";

export interface LabChallenge {
  id: string;
  titleKm: string;
  titleEn: string;
  descriptionKm: string;
  descriptionEn: string;
  targetCondition: string;
  targetTolerance?: number;
  hintKm: string;
  hintEn: string;
  xpReward: number;
}

export interface LabDefinition {
  id: string;
  slug: string;
  titleKm: string;
  titleEn: string;
  subject: LabSubject;
  grade: number; // 9, 10, 11, 12
  difficulty: LabDifficulty;
  badgeKm: string;
  badgeEn: string;
  summaryKm: string;
  summaryEn: string;
  iconName: string;
  colorHex: string;
  gradientBg: string;
  moeysTopicKm: string;
  moeysTopicEn: string;
  keyFormulas: string[];
  challenges: LabChallenge[];
  activityType: LabActivityType;
  sourceClassification: LabSourceClassification;
}

export const STEM_LABS_CATALOG: LabDefinition[] = [
  {
    id: "lab-optics-thin-lens",
    slug: "optics-thin-lens",
    titleKm: "អុបទិកធរណីមាត្រ",
    titleEn: "Geometric Optics",
    subject: "physics",
    grade: 12,
    difficulty: "grade12_bacii",
    badgeKm: "រូបវិទ្យា",
    badgeEn: "Physics",
    summaryKm: "ពិសោធន៍ពត់កាំរស្មីពន្លឺ រកទីតាំងរូបភាពពិត ឬមិនពិត និងគណនាព្រីកតាមរូបមន្តកែវពង្រីក។",
    summaryEn: "Simulate light ray refraction through convex and concave lenses, observe real vs virtual image formation, and calculate magnification.",
    iconName: "Eye",
    colorHex: "#3b82f6",
    gradientBg: "from-blue-500/10 via-sky-500/5 to-transparent",
    moeysTopicKm: "រូបវិទ្យា ថ្នាក់ទី១២ - ជំពូកទី ៤៖ អុបទិកធរណីមាត្រ (កែវស្តើង)",
    moeysTopicEn: "Physics Grade 12 - Chapter 4: Geometric Optics (Thin Lenses)",
    keyFormulas: [
      "\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}",
      "\\gamma = -\\frac{d_i}{d_o} = \\frac{h_i}{h_o}",
      "P = \\frac{1}{f} \\text{ (Diopters)}"
    ],
    challenges: [
      {
        id: "opt-1",
        titleKm: "បង្កើតរូបភាពពិត ទំហំប៉ុនវត្ថុ",
        titleEn: "Create 1:1 Inverted Real Image",
        descriptionKm: "កំណត់ចម្ងាយវត្ថុ d_o ឱ្យរូបភាព d_i មានទំហំប៉ុនវត្ថុដើម (gamma = -1.0)។",
        descriptionEn: "Adjust the object distance so that the image is inverted and exactly equal in height to the object (gamma = -1.0).",
        targetCondition: "d_o === 2 * f",
        hintKm: "ដាក់វត្ថុចំចំណុច 2F (d_o = 2f)",
        hintEn: "Place object at exactly double the focal length (d_o = 2f)",
        xpReward: 25
      },
      {
        id: "opt-2",
        titleKm: "ប្រើជាកែវពង្រីក (Magnifying Glass)",
        titleEn: "Act as a Magnifying Glass",
        descriptionKm: "បង្កើតរូបភាពមិនពិត (Virtual Image) ដែលមានព្រីកធំជាងវត្ថុយ៉ាងតិច ២ ដង។",
        descriptionEn: "Create a virtual upright image that is magnified at least 2x (gamma >= 2.0).",
        targetCondition: "d_o < f && gamma >= 2.0",
        hintKm: "ដាក់វត្ថុចន្លោះពីគល់ O ទៅដល់កំណុំ F (d_o < f)",
        hintEn: "Place object inside the focal length (0 < d_o < f)",
        xpReward: 35
      }
    ],
    activityType: "interactive_simulation",
    sourceClassification: "sciencekh_original_simulation",
  },
  {
    id: "lab-ph-titration",
    slug: "ph-titration",
    titleKm: "អត្រាកម្មអាស៊ីត-បាស",
    titleEn: "Acid-Base Titration",
    subject: "chemistry",
    grade: 12,
    difficulty: "grade12_bacii",
    badgeKm: "គីមីវិទ្យា",
    badgeEn: "Chemistry",
    summaryKm: "បន្តក់បាស NaOH ចូលក្នុងអាស៊ីត HCl មើលការប្តូរពណ៌សូលុយស្យុង និងតាមដានខ្សែកោង pH ត្រង់ចំណុចសមមូល។",
    summaryEn: "Titrate 0.1M HCl with 0.1M NaOH drop-by-drop, watch indicator color transitions, and trace the sigmoidal pH curve.",
    iconName: "FlaskConical",
    colorHex: "#10b981",
    gradientBg: "from-emerald-500/10 via-teal-500/5 to-transparent",
    moeysTopicKm: "គីមីវិទ្យា ថ្នាក់ទី១២ - ជំពូកទី ២៖ អាស៊ីត-បាស (អត្រាកម្ម)",
    moeysTopicEn: "Chemistry Grade 12 - Chapter 2: Acids & Bases (Titration Curve)",
    keyFormulas: [
      "\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]",
      "C_A V_A = C_B V_B",
      "K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 10^{-14}"
    ],
    challenges: [
      {
        id: "ph-1",
        titleKm: "រកចំណុចសមមូល (Equivalence Point)",
        titleEn: "Find Exact Equivalence Point",
        descriptionKm: "បន្តក់ NaOH ឱ្យសូលុយស្យុងឈានដល់ pH = 7.00 ± 0.20។",
        descriptionEn: "Titrate NaOH until the solution reaches exact neutralization at pH = 7.00.",
        targetCondition: "Math.abs(pH - 7.0) <= 0.2",
        hintKm: "បរិមាណ NaOH ត្រូវស្មើបរិមាណ HCl ដើម (២៥ មីលីលីត្រ)",
        hintEn: "Base volume should match acid volume when concentrations are equal (25 mL)",
        xpReward: 30
      }
    ],
    activityType: "interactive_simulation",
    sourceClassification: "sciencekh_original_simulation",
  },
  {
    id: "lab-genetics-punnett",
    slug: "genetics-punnett",
    titleKm: "ពន្ធុវិទ្យាម៉ង់ដែល",
    titleEn: "Mendelian Genetics",
    subject: "biology",
    grade: 12,
    difficulty: "grade12_bacii",
    badgeKm: "ជីវវិទ្យា",
    badgeEn: "Biology",
    summaryKm: "ពិសោធន៍បង្កាត់ពូជសណ្តែករបស់ម៉ង់ដែល មើលការបំបែកអាឡែល និងគណនាសមាមាត្រសេណូទីប និងភេណូទីប ៣:១។",
    summaryEn: "Cross pea plant genotypes, simulate allele segregation, and calculate exact genotypic and phenotypic ratios (3:1 / 1:2:1).",
    iconName: "Dna",
    colorHex: "#06b6d4",
    gradientBg: "from-cyan-500/10 via-sky-500/5 to-transparent",
    moeysTopicKm: "ជីវវិទ្យា ថ្នាក់ទី១២ - ជំពូកទី ១៖ ក្រឹត្យក្រមម៉ង់ដែលស្តីពីការចម្លងពន្ធុ",
    moeysTopicEn: "Biology Grade 12 - Chapter 1: Mendel's Laws of Inheritance",
    keyFormulas: [
      "P: \\text{Aa} \\times \\text{Aa}",
      "\\text{Genotype}: 1\\text{AA} : 2\\text{Aa} : 1\\text{aa}",
      "\\text{Phenotype}: 3 \\text{Dominant} : 1 \\text{Recessive}"
    ],
    challenges: [
      {
        id: "bio-1",
        titleKm: "បង្កើតសមាមាត្រ ៣:១ (Mendel's F2)",
        titleEn: "Achieve the Classic 3:1 Ratio",
        descriptionKm: "ជ្រើសរើសសេណូទីបមេបាទាំងពីរដើម្បីទទួលបានសមាមាត្រ ៣ គ្រាប់រលីង ៖ ១ គ្រាប់ជ្រួញ។",
        descriptionEn: "Select parents that yield the famous F2 generation 3:1 dominant to recessive phenotypic ratio.",
        targetCondition: "parent1 === 'Aa' && parent2 === 'Aa'",
        hintKm: "ជ្រើសរើសមេបាជា អ៊ីប្រ៊ីដកាត់ (Aa) ទាំងសងខាង",
        hintEn: "Both parents must be heterozygous (Aa x Aa)",
        xpReward: 25
      }
    ],
    activityType: "interactive_simulation",
    sourceClassification: "sciencekh_original_simulation",
  },
  {
    id: "lab-density-displacement",
    slug: "density-displacement",
    titleKm: "ដង់ស៊ីតេ និងការញែកមាឌទឹក",
    titleEn: "Density & Displacement",
    subject: "physics",
    grade: 7,
    difficulty: "grade7_8",
    badgeKm: "ថ្នាក់ទី ៧",
    badgeEn: "Grade 7",
    summaryKm: "វាស់ម៉ាសលើជញ្ជីងឌីជីថល និងមាឌដោយការញែកទឹកក្នុងស៊ីឡាំងក្រិត ដើម្បីគណនាដង់ស៊ីតេ D = m/V។",
    summaryEn: "Measure mass on a balance and volume by water displacement to compute density D = m/V and test sinking vs. floating.",
    iconName: "Scale",
    colorHex: "#0ea5e9",
    gradientBg: "from-sky-500/10 via-blue-500/5 to-transparent",
    moeysTopicKm: "រូបវិទ្យា ថ្នាក់ទី៧ - មេរៀនទី ៣៖ ម៉ាសមាឌ និងដង់ស៊ីតេ (D = m/V)",
    moeysTopicEn: "Physics Grade 7 - Lesson 3: Mass, Volume & Density (D = m/V)",
    keyFormulas: ["D = \\frac{m}{V}", "V = V_2 - V_1"],
    challenges: [],
    activityType: "interactive_simulation",
    sourceClassification: "sciencekh_original_simulation",
  },
  {
    id: "lab-archimedes-buoyancy",
    slug: "archimedes-buoyancy",
    titleKm: "កម្លាំងរុញអាកស៊ីម៉ែត",
    titleEn: "Archimedes' Buoyancy",
    subject: "physics",
    grade: 8,
    difficulty: "grade7_8",
    badgeKm: "ថ្នាក់ទី ៨",
    badgeEn: "Grade 8",
    summaryKm: "ពន្លិចដុំវត្ថុដោយឌីណាម៉ូម៉ែត្រ ដើម្បីសង្កេតទម្ងន់ទំនង T = P - F_A និងកម្លាំងរុញអាកស៊ីម៉ែត។",
    summaryEn: "Lower blocks into fluids with a dynamometer to measure apparent weight loss and verify Archimedes' principle F_A = ρVg.",
    iconName: "Anchor",
    colorHex: "#0284c7",
    gradientBg: "from-cyan-500/10 via-sky-500/5 to-transparent",
    moeysTopicKm: "រូបវិទ្យា ថ្នាក់ទី៨ - មេរៀនទី ២៖ កម្លាំងរុញអាកស៊ីម៉ែត និងលក្ខខណ្ឌអណ្តែត",
    moeysTopicEn: "Physics Grade 8 - Lesson 2: Archimedes' Buoyancy Principle",
    keyFormulas: ["F_A = \\rho \\cdot V_{\\text{sub}} \\cdot g", "T = P - F_A"],
    challenges: [],
    activityType: "interactive_simulation",
    sourceClassification: "sciencekh_original_simulation",
  },
  {
    id: "lab-ohms-law-circuit",
    slug: "ohms-law-circuit",
    titleKm: "ច្បាប់អូម និងសៀគ្វីអគ្គិសនី",
    titleEn: "Ohm's Law & Circuits",
    subject: "physics",
    grade: 9,
    difficulty: "grade9_brevet",
    badgeKm: "ថ្នាក់ទី ៩",
    badgeEn: "Grade 9",
    summaryKm: "បង្កើតសៀគ្វីតទោល ស៊េរី និងខ្នែង វាស់តង់ស្យុង U និងចរន្ត I ដើម្បីផ្ទៀងផ្ទាត់ច្បាប់អូម U = R·I។",
    summaryEn: "Build single, series, and parallel resistor circuits, measure voltage U and current I, and plot the U–I curve.",
    iconName: "Zap",
    colorHex: "#f59e0b",
    gradientBg: "from-amber-500/10 via-yellow-500/5 to-transparent",
    moeysTopicKm: "រូបវិទ្យា ថ្នាក់ទី៩ - ត្រៀមឌីប្លូម៖ ច្បាប់អូម និងសៀគ្វីតជាស៊េរី និងខ្នែង",
    moeysTopicEn: "Physics Grade 9 - Brevet Prep: Ohm's Law & Resistor Networks",
    keyFormulas: ["U = R \\cdot I", "P = U \\cdot I"],
    challenges: [],
    activityType: "interactive_simulation",
    sourceClassification: "sciencekh_original_simulation",
  },
  {
    id: "lab-kinematics-motion",
    slug: "kinematics-motion",
    titleKm: "ស៊ីនេម៉ាទិច និងការធ្លាក់សេរី",
    titleEn: "Kinematics & Free Fall",
    subject: "physics",
    grade: 10,
    difficulty: "grade10_11",
    badgeKm: "ថ្នាក់ទី ១០",
    badgeEn: "Grade 10",
    summaryKm: "សង្កេតចលនាត្រង់ប្រែប្រួលស្មើ និងការធ្លាក់សេរី g = 9.81 m/s² ព្រមទាំងក្រាប x(t) និង v(t)។",
    summaryEn: "Simulate uniformly accelerated linear motion and free fall, inspecting live x(t) and v(t) kinematics graphs.",
    iconName: "Gauge",
    colorHex: "#6366f1",
    gradientBg: "from-indigo-500/10 via-blue-500/5 to-transparent",
    moeysTopicKm: "រូបវិទ្យា ថ្នាក់ទី១០ - ចលនាត្រង់ប្រែប្រួលស្មើ និងការធ្លាក់សេរី",
    moeysTopicEn: "Physics Grade 10 - Kinematics & Uniformly Accelerated Motion",
    keyFormulas: ["v = v_0 + a t", "x = v_0 t + \\frac{1}{2} a t^2"],
    challenges: [],
    activityType: "interactive_simulation",
    sourceClassification: "sciencekh_original_simulation",
  },
  {
    id: "lab-ideal-gas-pv",
    slug: "ideal-gas-pv",
    titleKm: "ច្បាប់ឧស្ម័នបរិសុទ្ធ PV = nRT",
    titleEn: "Ideal Gas Law (PV = nRT)",
    subject: "chemistry",
    grade: 11,
    difficulty: "grade10_11",
    badgeKm: "ថ្នាក់ទី ១១",
    badgeEn: "Grade 11",
    summaryKm: "បង្ហាប់ពីស្តុង និងផ្លាស់ប្តូរសីតុណ្ហភាព ដើម្បីផ្ទៀងផ្ទាត់ច្បាប់ប៊យ-ម៉ារីយ៉ូត និង PV = nRT។",
    summaryEn: "Compress a gas piston and adjust temperature to verify Boyle-Mariotte's law and the PV = nRT isotherm curve.",
    iconName: "Thermometer",
    colorHex: "#ec4899",
    gradientBg: "from-pink-500/10 via-rose-500/5 to-transparent",
    moeysTopicKm: "គីមីវិទ្យា ថ្នាក់ទី១១ - ច្បាប់ប៊យ-ម៉ារីយ៉ូត និងសមីការឧស្ម័នបរិសុទ្ធ PV = nRT",
    moeysTopicEn: "Chemistry Grade 11 - Boyle-Mariotte & Ideal Gas Equation PV = nRT",
    keyFormulas: ["P V = n R T", "P_1 V_1 = P_2 V_2"],
    challenges: [],
    activityType: "interactive_simulation",
    sourceClassification: "sciencekh_original_simulation",
  },
  {
    id: "lab-pendulum-shm",
    slug: "pendulum-shm",
    titleKm: "ប៉ោលទោល និងលំយោលសេរី",
    titleEn: "Simple Pendulum (SHM)",
    subject: "physics",
    grade: 12,
    difficulty: "grade12_bacii",
    badgeKm: "ថ្នាក់ទី ១២",
    badgeEn: "Grade 12",
    summaryKm: "វាស់ខួប T នៃប៉ោលទោលតាមប្រវែងខ្សែ L និងទំនាញ g ដើម្បីផ្ទៀងផ្ទាត់ T = 2π√(L/g)។",
    summaryEn: "Measure simple pendulum period T vs. length L and gravity g, verifying mass independence and energy conservation.",
    iconName: "Activity",
    colorHex: "#8b5cf6",
    gradientBg: "from-violet-500/10 via-purple-500/5 to-transparent",
    moeysTopicKm: "រូបវិទ្យា ថ្នាក់ទី១២ - មេរៀនទី ៤៖ លំយោលសេរី ប៉ោលទោល (ត្រៀមបាក់ឌុប)",
    moeysTopicEn: "Physics Grade 12 - Chapter 4: Simple Pendulum & SHM (Bac II)",
    keyFormulas: ["T = 2\\pi\\sqrt{\\frac{L}{g}}", "E_m = E_k + E_p"],
    challenges: [],
    activityType: "interactive_simulation",
    sourceClassification: "sciencekh_original_simulation",
  }
];
