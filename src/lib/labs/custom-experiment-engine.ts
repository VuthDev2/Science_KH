// ==============================================================================
// ScienceKH — Custom Experiment Builder Engine (Part 4: Steps 3–6)
// Deterministic Scientific Interpretation, MoEYS Curriculum Mapping,
// School Safety & Hazard Validation, and Validated Simulation Matching.
// ==============================================================================

import { parseLabInstruction } from "./lab-launcher.ts";

export type SafetyStatus =
  | "safe_virtual"
  | "requires_clarification"
  | "teacher_supervision_needed"
  | "blocked_hazardous";

export type CurriculumConnectionType =
  | "official_curriculum_match"
  | "supplementary_match"
  | "independent_supplementary";

export interface CustomExperimentSubmission {
  grade: number;
  subject: "physics" | "chemistry" | "biology" | "earth";
  title: string;
  topicOrLesson?: string;
  objective: string;
  researchQuestion?: string;
  materials: string[];
  steps: string[];
  rawInstructions?: string;
  independentVar?: string;
  dependentVar?: string;
  controlledVars?: string;
}

export interface CustomExperimentAnalysis {
  safetyStatus: SafetyStatus;
  safetyMessageKm: string;
  safetyMessageEn: string;
  safeAlternativeKm?: string;
  safeAlternativeEn?: string;
  clarificationQuestionsKm: string[];
  clarificationQuestionsEn: string[];
  interpretation: {
    objective: string;
    scientificConceptKm: string;
    scientificConceptEn: string;
    independentVariable: string;
    dependentVariable: string;
    controlledVariables: string;
    requiredMeasurements: string[];
    applicableFormulas: string[];
  };
  curriculumConnection: {
    type: CurriculumConnectionType;
    matchedLabId?: string;
    noteKm: string;
    noteEn: string;
  };
  simulationMatch: {
    isSupported: boolean;
    templateId: string | null;
    parameters: Record<string, string | number>;
    reasonKm: string;
    reasonEn: string;
  };
}

const HAZARD_RULES: Array<{
  pattern: RegExp;
  severity: "blocked_hazardous" | "teacher_supervision_needed";
  msgKm: string;
  msgEn: string;
  altKm?: string;
  altEn?: string;
}> = [
  {
    pattern: /(explod|explosive|bomb|gunpowder|chlorine\s*gas|cyanide|bleach.*ammonia|ammonia.*bleach|hydrofluoric|mercury|sodium\s*metal.*water|រំសេវ|ផ្ទុះ|ឧស្ម័នពុល|ក្លរ)/i,
    severity: "blocked_hazardous",
    msgKm: "សកម្មភាពនេះពាក់ព័ន្ធនឹងសារធាតុផ្ទុះ ឬឧស្ម័នពុលគ្រោះថ្នាក់ មិនអនុញ្ញាតឱ្យសិស្សអនុវត្តផ្ទាល់ឡើយ។",
    msgEn: "Blocked: involves explosive materials, toxic gases, or reactive hazards unsafe for school students.",
    altKm: "សូមប្រើបន្ទប់ពិសោធន៍និម្មិតសុវត្ថិភាព (ដូចជាទីត្រាស្យុង 0.1 M ឬប្រតិកម្មត្រួតពិនិត្យ) ជំនួសវិញ។",
    altEn: "Use a safe virtual simulation (such as dilute 0.1 M titration or ideal gas modeling) instead.",
  },
  {
    pattern: /(220\s*v|240\s*v|mains\s*power|wall\s*outlet|high\s*voltage|ភ្លើងរដ្ឋ|តង់ស្យុងខ្ពស់|ព្រីភ្លើង)/i,
    severity: "blocked_hazardous",
    msgKm: "គ្រោះថ្នាក់អគ្គិសនី៖ ហាមប្រើប្រភពភ្លើង 220V ផ្ទាល់ក្នុងពិសោធន៍សិស្ស។",
    msgEn: "Blocked: mains electricity (220V/240V) poses severe shock hazard.",
    altKm: "សូមប្រើសៀគ្វីតង់ស្យុងទាប DC (1.5V–24V) ក្នុងបន្ទប់ពិសោធន៍ច្បាប់អូមជំនួសវិញ។",
    altEn: "Use the safe low-voltage DC circuit simulator (1.5V–24V) in Ohm's Law Lab instead.",
  },
  {
    pattern: /(pathogen|blood\s*sample|bacteria\s*culture|mold\s*incubat|ឈាម|មេរោគ|បណ្តុះបាក់តេរី)/i,
    severity: "blocked_hazardous",
    msgKm: "គ្រោះថ្នាក់ជីវសាស្ត្រ៖ ហាមបណ្តុះមេរោគ ឬប្រើសំណាកឈាមផ្ទាល់។",
    msgEn: "Blocked: biological hazard (uncontrolled culturing of pathogens or blood samples).",
    altKm: "សូមប្រើការពិសោធន៍ពន្ធុវិទ្យានិម្មិត ឬសំណាករុក្ខជាតិសុវត្ថិភាពជំនួសវិញ។",
    altEn: "Explore Mendelian genetics or safe plant-tissue observation models instead.",
  },
  {
    pattern: /(bunsen|burner|open\s*flame|boil|acid|base|naoh|hcl|ភ្លើង|ដុត|អាស៊ីត|បាស)/i,
    severity: "teacher_supervision_needed",
    msgKm: "ត្រូវមានការណែនាំ និងត្រួតពិនិត្យពីលោកគ្រូ-អ្នកគ្រូ ប្រសិនបើអនុវត្តជាក់ស្តែងជាមួយកម្តៅ ឬអាស៊ីត-បាស។",
    msgEn: "Teacher supervision required if performed physically with heat or dilute acids/bases; safe to explore virtually.",
  },
];

export function analyzeCustomExperiment(
  sub: CustomExperimentSubmission
): CustomExperimentAnalysis {
  const combinedText = [
    sub.title,
    sub.topicOrLesson || "",
    sub.objective,
    sub.researchQuestion || "",
    ...sub.materials,
    ...sub.steps,
    sub.rawInstructions || "",
    sub.independentVar || "",
    sub.dependentVar || "",
  ]
    .join(" ")
    .trim();

  // 1. Safety & Hazard Validation
  let safetyStatus: SafetyStatus = "safe_virtual";
  let safetyMessageKm = "ពិសោធន៍នេះមានសុវត្ថិភាពសម្រាប់ការសិក្សានិម្មិត។";
  let safetyMessageEn = "Safe for virtual investigation.";
  let safeAlternativeKm: string | undefined;
  let safeAlternativeEn: string | undefined;

  for (const rule of HAZARD_RULES) {
    if (rule.pattern.test(combinedText)) {
      safetyStatus = rule.severity;
      safetyMessageKm = rule.msgKm;
      safetyMessageEn = rule.msgEn;
      safeAlternativeKm = rule.altKm;
      safeAlternativeEn = rule.altEn;
      if (rule.severity === "blocked_hazardous") break;
    }
  }

  // 2. Check for Missing / Ambiguous / Unintelligible Input (never invent details)
  const clarificationQuestionsKm: string[] = [];
  const clarificationQuestionsEn: string[] = [];

  const looksLikeKeyboardSmash = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed || /[\u1780-\u17FF]/.test(trimmed)) return false; // Authentic Khmer Unicode is valid
    const words = trimmed.split(/\s+/);
    // Reject obvious random consonant strings (5+ consecutive Latin consonants inside a token)
    if (words.some((w) => /[bcdfghjklmnpqrstvwxz]{5,}/i.test(w))) return true;
    // Reject single-token ASCII strings without vowels
    if (words.length === 1 && !/[aeiouy0-9]/i.test(words[0])) return true;
    return false;
  };

  if (!sub.title.trim() || sub.title.trim().length < 4 || looksLikeKeyboardSmash(sub.title)) {
    clarificationQuestionsKm.push("សូមបញ្ជាក់ចំណងជើងពិសោធន៍ជាពាក្យវិទ្យាសាស្ត្រឱ្យបានច្បាស់លាស់។");
    clarificationQuestionsEn.push("Please provide a meaningful scientific experiment title.");
  }
  const objWords = sub.objective.trim().split(/\s+/).filter(Boolean);
  const objHasKhmer = /[\u1780-\u17FF]/.test(sub.objective);
  if (
    !sub.objective.trim() ||
    sub.objective.trim().length < 6 ||
    looksLikeKeyboardSmash(sub.objective) ||
    (!objHasKhmer && objWords.length < 2)
  ) {
    clarificationQuestionsKm.push("តើគោលបំណងនៃការពិសោធន៍នេះគឺជាអ្វី? (សូមសរសេរឱ្យបានច្បាស់លាស់)");
    clarificationQuestionsEn.push("Please describe the scientific objective clearly (at least a short phrase).");
  }
  const hasSteps =
    sub.steps.some((s) => s.trim().length > 3 && !looksLikeKeyboardSmash(s)) ||
    (sub.rawInstructions && sub.rawInstructions.trim().length > 8 && !looksLikeKeyboardSmash(sub.rawInstructions));
  if (!hasSteps) {
    clarificationQuestionsKm.push("សូមបន្ថែមជំហានពិសោធន៍ ឬការណែនាំច្បាស់លាស់យ៉ាងតិច ១ ជំហាន។");
    clarificationQuestionsEn.push("Please include at least one clear procedure step or instruction.");
  }

  if (clarificationQuestionsEn.length > 0 && safetyStatus !== "blocked_hazardous") {
    safetyStatus = "requires_clarification";
    safetyMessageKm = "ត្រូវការព័ត៌មានបន្ថែមមុននឹងវិភាគពិសោធន៍។";
    safetyMessageEn = "Additional details are needed before analyzing this experiment.";
  }

  // 3. Match against Validated Simulation Templates
  const parsed = parseLabInstruction(combinedText, "");
  const isTemplateMatch = Boolean(parsed && parsed.labId && safetyStatus !== "blocked_hazardous");

  const TEMPLATE_FORMULAS: Record<string, { km: string; en: string; formulas: string[]; measurements: string[] }> = {
    "lab-optics-thin-lens": {
      km: "អុបទិកធរណីមាត្រ និងសមីការកែវស្តើង",
      en: "Geometric Optics & Thin-Lens Equation",
      formulas: ["1/f = 1/d_o + 1/d_i", "m = -d_i / d_o", "P = 1/f(m)"],
      measurements: ["d_o (mm)", "d_i (mm)", "f (mm)", "Magnification m"],
    },
    "lab-ph-titration": {
      km: "អត្រាកម្មអាស៊ីត-បាស និងខ្សែកោង pH",
      en: "Acid-Base Stoichiometry & pH Curve",
      formulas: ["C_a V_a = C_b V_b", "pH = -log[H+]"],
      measurements: ["Volume NaOH (mL)", "Solution pH", "Indicator Color"],
    },
    "lab-genetics-punnett": {
      km: "ក្រឹត្យក្រមម៉ង់ដែល និងប្រូបាប៊ីលីតេសេណូទីប",
      en: "Mendelian Inheritance & Probability",
      formulas: ["F2: 1 AA : 2 Aa : 1 aa", "Phenotype: 3 : 1"],
      measurements: ["Genotype Ratio", "Phenotype Ratio", "Sample Size N"],
    },
    "lab-density-displacement": {
      km: "ដង់ស៊ីតេ និងវិធីញែកមាឌទឹក",
      en: "Mass, Volume & Density",
      formulas: ["D = m / V", "V = V₂ - V₁"],
      measurements: ["Mass m (g)", "Displaced Volume (mL)", "Density D (g/cm³)"],
    },
    "lab-archimedes-buoyancy": {
      km: "កម្លាំងរុញអាកស៊ីម៉ែត",
      en: "Archimedes' Buoyancy Principle",
      formulas: ["F_A = ρ · V_sub · g", "T = P - F_A"],
      measurements: ["True Weight P (N)", "Buoyant Force F_A (N)", "Apparent Weight T (N)"],
    },
    "lab-ohms-law-circuit": {
      km: "ច្បាប់អូម និងសៀគ្វីអគ្គិសនី DC",
      en: "Ohm's Law & Resistor Networks",
      formulas: ["U = R · I", "P = U · I"],
      measurements: ["Voltage U (V)", "Current I (A)", "Equivalent Resistance R_eq (Ω)"],
    },
    "lab-kinematics-motion": {
      km: "ស៊ីនេម៉ាទិច ចលនាត្រង់ប្រែប្រួលស្មើ",
      en: "Uniformly Accelerated Linear Motion",
      formulas: ["v = v₀ + a·t", "x = v₀·t + ½a·t²"],
      measurements: ["Time t (s)", "Position x (m)", "Velocity v (m/s)"],
    },
    "lab-ideal-gas-pv": {
      km: "ច្បាប់ឧស្ម័នបរិសុទ្ធ",
      en: "Boyle-Mariotte & Ideal Gas Law",
      formulas: ["P·V = n·R·T", "P₁V₁ = P₂V₂"],
      measurements: ["Volume V (L)", "Temperature T (K)", "Pressure P (atm)"],
    },
    "lab-pendulum-shm": {
      km: "លំយោលសេរី ប៉ោលទោល",
      en: "Simple Pendulum & Energy Conservation",
      formulas: ["T = 2π√(L/g)", "E_m = E_k + E_p"],
      measurements: ["Length L (m)", "Period T (s)", "Frequency f (Hz)"],
    },
  };

  const matchedLabId = isTemplateMatch && parsed ? parsed.labId : null;
  const metaInfo = matchedLabId ? TEMPLATE_FORMULAS[matchedLabId] : null;

  return {
    safetyStatus,
    safetyMessageKm,
    safetyMessageEn,
    safeAlternativeKm,
    safeAlternativeEn,
    clarificationQuestionsKm,
    clarificationQuestionsEn,
    interpretation: {
      objective: sub.objective.trim() || sub.title.trim(),
      scientificConceptKm: metaInfo ? metaInfo.km : `ការស៊ើបអង្កេតផ្នែក ${sub.subject}`,
      scientificConceptEn: metaInfo ? metaInfo.en : `${sub.subject.charAt(0).toUpperCase() + sub.subject.slice(1)} Investigation`,
      independentVariable: sub.independentVar?.trim() || (metaInfo ? metaInfo.measurements[0] : "Variable specified in procedure"),
      dependentVariable: sub.dependentVar?.trim() || (metaInfo ? metaInfo.measurements[1] : "Observed outcome"),
      controlledVariables: sub.controlledVars?.trim() || "Environmental & baseline conditions",
      requiredMeasurements: metaInfo ? metaInfo.measurements : ["Observed qualitative/quantitative state"],
      applicableFormulas: metaInfo ? metaInfo.formulas : [],
    },
    curriculumConnection: matchedLabId
      ? {
          type: "supplementary_match",
          matchedLabId,
          noteKm: `ភ្ជាប់ទៅកាន់គំរូពិសោធន៍ដែលបានផ្ទៀងផ្ទាត់ (${matchedLabId}) សម្រាប់ថ្នាក់ទី ${sub.grade}។`,
          noteEn: `Linked to validated ScienceKH simulation model (${matchedLabId}) for Grade ${sub.grade} context.`,
        }
      : {
          type: "independent_supplementary",
          noteKm: "ការស៊ើបអង្កេតឯករាជ្យ/បន្ថែម៖ មិនទាន់មានគំរូក្លែងធ្វើអន្តរកម្មសម្រាប់ប្រធានបទនេះទេ។",
          noteEn: "Independent / Supplementary Investigation: no interactive simulation model exists for this topic yet.",
        },
    simulationMatch: matchedLabId && parsed
      ? {
          isSupported: true,
          templateId: matchedLabId,
          parameters: parsed.config,
          reasonKm: "ត្រូវគ្នានឹងម៉ាស៊ីនគណនាវិទ្យាសាស្ត្រដែលបានផ្ទៀងផ្ទាត់។",
          reasonEn: "Matched to a mathematically validated simulation engine.",
        }
      : {
          isSupported: false,
          templateId: null,
          parameters: {},
          reasonKm:
            safetyStatus === "blocked_hazardous"
              ? "ត្រូវបានផ្អាកដោយសារហេតុផលសុវត្ថិភាព។"
              : "មិនទាន់មានកម្មវិធីក្លែងធ្វើអន្តរកម្មសម្រាប់ប្រធានបទនេះនៅឡើយទេ — បង្ហាញជាផែនការពិសោធន៍រចនាសម្ព័ន្ធជំនួសវិញ។",
          reasonEn:
            safetyStatus === "blocked_hazardous"
              ? "Blocked due to safety rules."
              : "No interactive simulation template is available for this topic yet — rendered as a structured investigation plan instead (no fake animation).",
        },
  };
}
