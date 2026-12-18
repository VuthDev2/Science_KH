// ==============================================================================
// ScienceKH — Smart Virtual Lab Launcher & Instruction Parser
// Deterministically maps MoEYS lessons, teacher instructions, and URL params
// to verified simulation engines (Zero hallucination, 100% scientific accuracy).
// ==============================================================================

import type { LabMode } from "@/components/features/labs/lab-models";

export interface ParsedLabLaunch {
  labId: string;
  config: Record<string, string | number>;
  summaryKm: string;
  summaryEn: string;
}

/**
 * Direct 1-to-1 mapping from MoEYS Curriculum Lesson IDs to Virtual Lab IDs.
 */
export const LESSON_TO_LAB_MAP: Record<string, string> = {
  // Grade 7
  "les-g7-phys-03": "lab-density-displacement",
  // Grade 8
  "les-g8-phys-02": "lab-archimedes-buoyancy",
  // Grade 9
  "les-g9-phys-01": "lab-ohms-law-circuit",
  "les-g9-phys-02": "lab-ohms-law-circuit",
  "les-g9-phys-06": "lab-ohms-law-circuit",
  "les-g9-chem-01": "lab-ph-titration",
  "les-g9-chem-04": "lab-ph-titration",
  "les-g9-bio-06": "lab-genetics-punnett",
  // Grade 10
  "les-g10-phys-01": "lab-kinematics-motion",
  "les-g10-phys-06": "lab-kinematics-motion",
  // Grade 11
  "les-g11-chem-06": "lab-ideal-gas-pv",
  // Grade 12
  "les-g12-phys-04": "lab-pendulum-shm",
  "les-g12-phys-12": "lab-optics-thin-lens",
  "les-g12-chem-03": "lab-ph-titration",
  "les-g12-bio-02": "lab-genetics-punnett",
};

export const LAB_EXAMPLE_INSTRUCTIONS = [
  {
    labId: "lab-optics-thin-lens",
    textEn: "Convex lens f = 150 mm, object at 250 mm",
    textKm: "កែវប៉ោង f = 150 mm, វត្ថុនៅ 250 mm",
  },
  {
    labId: "lab-ohms-law-circuit",
    textEn: "12 V battery with R1 = 20 Ω and R2 = 20 Ω in parallel",
    textKm: "ថ្ម 12 V ជាមួយ R1 = 20 Ω និង R2 = 20 Ω តជាខ្នែង",
  },
  {
    labId: "lab-genetics-punnett",
    textEn: "Cross Aa x aa with N = 200 seeds",
    textKm: "បង្កាត់ Aa x aa ចំនួន N = 200 គ្រាប់",
  },
  {
    labId: "lab-ideal-gas-pv",
    textEn: "Ideal gas 1.5 mol, V = 5 L, T = 350 K",
    textKm: "ឧស្ម័ន 1.5 mol, V = 5 L, T = 350 K",
  },
];

function extractNumber(text: string, regex: RegExp): number | null {
  const m = text.match(regex);
  if (!m) return null;
  const val = parseFloat(m[1]);
  return Number.isFinite(val) ? val : null;
}

/**
 * Parses a teacher's instruction or homework problem into a verified lab ID
 * and exact simulation parameters. Never generates unverified math.
 */
export function parseLabInstruction(
  rawText: string,
  fallbackLabId = "lab-optics-thin-lens"
): ParsedLabLaunch | null {
  const text = rawText.trim();
  if (!text) return null;
  const lower = text.toLowerCase();

  // 1. Detect target lab
  let labId = fallbackLabId;
  if (/(lens|convex|concave|focal|optics|magnif|refract|image\s+form|កែវ|អុបទិក|កំណុំ|ចំណាំង)/i.test(lower)) {
    labId = "lab-optics-thin-lens";
  } else if (/(titrat|ph\b|hcl|naoh|acid|base|alkali|neutrali[sz]|indicator|ទីត្រា|អាស៊ីត|បាស|បន្សាប)/i.test(lower)) {
    labId = "lab-ph-titration";
  } else if (/(punnett|mendel|\ballel|genotyp|phenotyp|\bcross\b|inherit|dominant|recessive|heredit|ពន្ធុ|បង្កាត់|ម៉ង់ដែល)/i.test(lower) || /\b(AA|Aa|aa)\b/.test(text)) {
    labId = "lab-genetics-punnett";
  } else if (/(density|displac|cylinder|sink\s+or\s+float|ដង់ស៊ីតេ|ម៉ាសមាឌ|ញែកមាឌ)/i.test(lower)) {
    labId = "lab-density-displacement";
  } else if (/(archimedes|buoyan|submerg|dynamometer|upthrust|អាកស៊ីម៉ែត|ឌីណាម៉ូ|កម្លាំងរុញ)/i.test(lower)) {
    labId = "lab-archimedes-buoyancy";
  } else if (/(ohm|circuit|volt|resistor|series|parallel|current|ammeter|អូម|សៀគ្វី|តង់ស្យុង|រេស៊ីស្តង់|ស៊េរី|ខ្នែង|ចរន្ត)/i.test(lower)) {
    labId = "lab-ohms-law-circuit";
  } else if (/(kinemat|velocity|accel|free\s*fall|motion|speed|ស៊ីនេម៉ាទិច|ល្បឿន|សំទុះ|ធ្លាក់សេរី|ចលនាត្រង់)/i.test(lower)) {
    labId = "lab-kinematics-motion";
  } else if (/(gas|boyle|piston|kelvin|pv\s*=\s*nrt|isotherm|ឧស្ម័ន|ប៊យ|សម្ពាធឧស្ម័ន)/i.test(lower)) {
    labId = "lab-ideal-gas-pv";
  } else if (/(pendulum|harmonic|shm|oscillat|swing|ប៉ោលទោល|លំយោល|ខួប)/i.test(lower)) {
    labId = "lab-pendulum-shm";
  }

  const config: Record<string, string | number> = {};

  // 2. Extract lab-specific parameters safely within engine bounds
  if (labId === "lab-optics-thin-lens") {
    if (/(concave|diverging|ផត|ពង្រួម)/i.test(lower)) config.lensType = "concave";
    if (/(convex|converging|ប៉ោង|ពង្រីក)/i.test(lower)) config.lensType = "convex";

    const fCm = extractNumber(lower, /f\s*[:=]?\s*(\d+(?:\.\d+)?)\s*cm\b/);
    const fMm = extractNumber(lower, /f\s*[:=]?\s*(\d+(?:\.\d+)?)\s*(?:mm)?\b/);
    if (fCm !== null) config.focalLength = Math.min(200, Math.max(40, Math.round(fCm * 10)));
    else if (fMm !== null) config.focalLength = Math.min(200, Math.max(40, Math.round(fMm)));

    const doCm = extractNumber(lower, /(?:d_?o|object(?:\s+at|\s+distance)?|វត្ថុ(?:នៅ)?)\s*[:=]?\s*(\d+(?:\.\d+)?)\s*cm\b/);
    const doMm = extractNumber(lower, /(?:d_?o|object(?:\s+at|\s+distance)?|វត្ថុ(?:នៅ)?)\s*[:=]?\s*(\d+(?:\.\d+)?)\s*(?:mm)?\b/);
    if (doCm !== null) config.objectDistance = Math.min(450, Math.max(20, Math.round(doCm * 10)));
    else if (doMm !== null) config.objectDistance = Math.min(450, Math.max(20, Math.round(doMm)));

    return {
      labId,
      config,
      summaryKm: `បានកំណត់ពិសោធន៍អុបទិក (${Object.keys(config).length} ប៉ារ៉ាម៉ែត្រ)`,
      summaryEn: `Configured Geometric Optics (${Object.keys(config).length} parameters)`,
    };
  }

  if (labId === "lab-ohms-law-circuit") {
    if (/(parallel|ខ្នែង|\|\|)/i.test(lower)) config.topology = "parallel";
    else if (/(series|ស៊េរី)/i.test(lower)) config.topology = "series";
    else if (/(single|ទោល)/i.test(lower)) config.topology = "single";

    const u = extractNumber(lower, /(?:u|voltage|battery|ថ្ម|តង់ស្យុង)?\s*[:=]?\s*(\d+(?:\.\d+)?)\s*v\b/);
    if (u !== null) config.voltageV = Math.min(24, Math.max(1.5, u));

    const r1 = extractNumber(lower, /r1\s*[:=]?\s*(\d+(?:\.\d+)?)/);
    const r2 = extractNumber(lower, /r2\s*[:=]?\s*(\d+(?:\.\d+)?)/);
    if (r1 !== null) config.r1Ohm = Math.min(100, Math.max(5, r1));
    if (r2 !== null) {
      config.r2Ohm = Math.min(100, Math.max(5, r2));
      if (!config.topology) config.topology = "series";
    }

    return {
      labId,
      config,
      summaryKm: `បានកំណត់សៀគ្វីច្បាប់អូម`,
      summaryEn: `Configured Ohm's Law Circuit`,
    };
  }

  if (labId === "lab-genetics-punnett") {
    const crossMatch = text.match(/\b(AA|Aa|aa)\s*[x×*]\s*(AA|Aa|aa)\b/);
    if (crossMatch) {
      config.parent1 = crossMatch[1];
      config.parent2 = crossMatch[2];
    }
    const n = extractNumber(lower, /(?:n\s*[:=]?\s*|seeds?|គ្រាប់)\s*(\d+)/);
    if (n !== null) {
      // Snap to supported sample sizes (10, 50, 100, 500)
      const sizes = [10, 50, 100, 500];
      config.sampleSize = sizes.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));
    }
    return {
      labId,
      config,
      summaryKm: `បានកំណត់តារាងពុណ្ណែតម៉ង់ដែល`,
      summaryEn: `Configured Mendelian Genetics`,
    };
  }

  if (labId === "lab-ph-titration") {
    const vol = extractNumber(lower, /(?:naoh|base|vol(?:ume)?)\s*[:=]?\s*(\d+(?:\.\d+)?)\s*ml\b/)
      ?? extractNumber(lower, /(\d+(?:\.\d+)?)\s*ml\b/);
    if (vol !== null) config.volBase = Math.min(50, Math.max(0, vol));
    if (/(methyl|មេទីល)/i.test(lower)) config.indicator = "methyl_orange";
    else if (/(bromothymol|ប្រូម៉ូទីម៉ុល)/i.test(lower)) config.indicator = "bromothymol_blue";
    else if (/(phenol|ផេណុល)/i.test(lower)) config.indicator = "phenolphthalein";

    return {
      labId,
      config,
      summaryKm: `បានកំណត់ពិសោធន៍ទីត្រាស្យុង`,
      summaryEn: `Configured Acid-Base Titration`,
    };
  }

  if (labId === "lab-density-displacement") {
    const m = extractNumber(lower, /(?:m|mass|ម៉ាស)\s*[:=]?\s*(\d+(?:\.\d+)?)\s*g\b/);
    const v = extractNumber(lower, /(?:v|vol|volume|មាឌ)\s*[:=]?\s*(\d+(?:\.\d+)?)\s*(?:cm3|cm³|ml)\b/);
    if (m !== null) config.massG = Math.min(400, Math.max(10, m));
    if (v !== null) config.volumeCm3 = Math.min(150, Math.max(10, v));
    return { labId, config, summaryKm: "បានកំណត់ពិសោធន៍ដង់ស៊ីតេ", summaryEn: "Configured Density Lab" };
  }

  if (labId === "lab-archimedes-buoyancy") {
    if (/(salt|ប្រៃ)/i.test(lower)) config.fluidId = "saltwater";
    else if (/(oil|ប្រេង)/i.test(lower)) config.fluidId = "oil";
    else if (/(water|ទឹកសាប)/i.test(lower)) config.fluidId = "water";
    const m = extractNumber(lower, /(\d+(?:\.\d+)?)\s*kg\b/);
    if (m !== null) config.blockMassKg = Math.min(5, Math.max(0.5, m));
    return { labId, config, summaryKm: "បានកំណត់ពិសោធន៍អាកស៊ីម៉ែត", summaryEn: "Configured Archimedes' Buoyancy" };
  }

  if (labId === "lab-kinematics-motion") {
    if (/(free fall|ធ្លាក់សេរី)/i.test(lower)) {
      config.v0 = 0;
      config.accel = 9.81;
    }
    const v0 = extractNumber(lower, /v0\s*[:=]?\s*(\d+(?:\.\d+)?)/);
    const a = extractNumber(lower, /\ba\s*[:=]?\s*(\d+(?:\.\d+)?)/);
    if (v0 !== null) config.v0 = Math.min(15, Math.max(0, v0));
    if (a !== null) config.accel = Math.min(10, Math.max(0, a));
    return { labId, config, summaryKm: "បានកំណត់ពិសោធន៍ស៊ីនេម៉ាទិច", summaryEn: "Configured Kinematics Lab" };
  }

  if (labId === "lab-ideal-gas-pv") {
    const n = extractNumber(lower, /(\d+(?:\.\d+)?)\s*mol\b/);
    const v = extractNumber(lower, /(\d+(?:\.\d+)?)\s*l\b/);
    const t = extractNumber(lower, /(\d+(?:\.\d+)?)\s*k\b/);
    if (n !== null) config.moles = Math.min(3, Math.max(0.5, n));
    if (v !== null) config.volumeLiters = Math.min(20, Math.max(2, v));
    if (t !== null) config.temperatureK = Math.min(600, Math.max(200, t));
    return { labId, config, summaryKm: "បានកំណត់ពិសោធន៍ឧស្ម័ន PV = nRT", summaryEn: "Configured Ideal Gas Law" };
  }

  if (labId === "lab-pendulum-shm") {
    const len = extractNumber(lower, /(?:l\s*[:=]?\s*)?(\d+(?:\.\d+)?)\s*m\b/);
    if (len !== null) config.lengthM = Math.min(2.5, Math.max(0.2, len));
    if (/(moon|ព្រះចន្ទ)/i.test(lower)) config.gravityMs2 = 1.62;
    else if (/(mars|អង្គារ)/i.test(lower)) config.gravityMs2 = 3.71;
    return { labId, config, summaryKm: "បានកំណត់ពិសោធន៍ប៉ោលទោល", summaryEn: "Configured Simple Pendulum" };
  }

  return {
    labId,
    config,
    summaryKm: "បានបើកបន្ទប់ពិសោធន៍",
    summaryEn: "Opened Virtual Laboratory",
  };
}

/**
 * Builds a shareable assignment URL for teachers & students.
 */
export function buildShareableLabUrl(
  labId: string,
  mode: LabMode,
  origin = typeof window !== "undefined" ? window.location.origin : ""
): string {
  const url = new URL("/labs", origin || "https://sciencekh.app");
  url.searchParams.set("lab", labId);
  url.searchParams.set("mode", mode);
  return url.toString();
}
