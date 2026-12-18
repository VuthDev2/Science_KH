// ==============================================================================
// @sciencekh/engines/chemistry — Flame Tests for Metal Cations (Grade 10)
// ==============================================================================

export type CationId = "Na+" | "K+" | "Ca2+" | "Cu2+" | "Ba2+" | "unknown";
export type KnownCationId = Exclude<CationId, "unknown">;

export interface FlameSpectrum {
  id: KnownCationId;
  formula: string;
  saltFormula: string;
  flameColorHex: string;
  innerConeHex: string;
  wavelengthNm: number;
  colorNameEn: string;
  colorNameKm: string;
}

export const FLAME_CATION_DATA: Record<KnownCationId, FlameSpectrum> = {
  "Na+": {
    id: "Na+",
    formula: "Na⁺",
    saltFormula: "NaCl",
    flameColorHex: "#FACC15",
    innerConeHex: "#FEF08A",
    wavelengthNm: 589,
    colorNameEn: "Intense Golden Yellow",
    colorNameKm: "លឿងមាសភ្លឺខ្លាំង",
  },
  "K+": {
    id: "K+",
    formula: "K⁺",
    saltFormula: "KCl",
    flameColorHex: "#C084FC",
    innerConeHex: "#E9D5FF",
    wavelengthNm: 766,
    colorNameEn: "Lilac / Pale Violet",
    colorNameKm: "ស្វាយស្រាល (Lilac)",
  },
  "Ca2+": {
    id: "Ca2+",
    formula: "Ca²⁺",
    saltFormula: "CaCl₂",
    flameColorHex: "#FB7185",
    innerConeHex: "#FDBA74",
    wavelengthNm: 622,
    colorNameEn: "Brick Red / Orange-Red",
    colorNameKm: "ក្រហមឥដ្ឋ",
  },
  "Cu2+": {
    id: "Cu2+",
    formula: "Cu²⁺",
    saltFormula: "CuCl₂",
    flameColorHex: "#2DD4BF",
    innerConeHex: "#6EE7B7",
    wavelengthNm: 515,
    colorNameEn: "Blue-Green",
    colorNameKm: "ខៀវ-បៃតង",
  },
  "Ba2+": {
    id: "Ba2+",
    formula: "Ba²⁺",
    saltFormula: "BaCl₂",
    flameColorHex: "#A3E635",
    innerConeHex: "#D9F99D",
    wavelengthNm: 524,
    colorNameEn: "Apple Green",
    colorNameKm: "បៃតងផ្លែប៉ោម",
  },
};

export interface FlameTestInput {
  selectedCation: CationId;
  mysteryTarget?: KnownCationId;
  wireCleanedWithHCl: boolean;
  previousCation?: KnownCationId | null;
  cobaltGlass?: boolean;
}

export interface FlameTestResult {
  resolvedCation: KnownCationId;
  flameColorHex: string;
  innerConeHex: string;
  wavelengthNm: number;
  isContaminated: boolean;
  contaminationReason?: string;
  cobaltGlassFiltered: boolean;
  observedColorEn: string;
  observedColorKm: string;
}

export function evaluateFlameTest(input: FlameTestInput): FlameTestResult {
  const resolvedCation: KnownCationId =
    input.selectedCation === "unknown" ? (input.mysteryTarget ?? "Cu2+") : input.selectedCation;

  const spec = FLAME_CATION_DATA[resolvedCation];
  const hasResidue =
    !input.wireCleanedWithHCl &&
    Boolean(input.previousCation) &&
    input.previousCation !== resolvedCation;

  // Sodium residue masks potassium and other weaker emissions unless cobalt glass is used
  const sodiumMasking =
    hasResidue && input.previousCation === "Na+" && !input.cobaltGlass;

  if (sodiumMasking) {
    const naSpec = FLAME_CATION_DATA["Na+"];
    return {
      resolvedCation,
      flameColorHex: naSpec.flameColorHex,
      innerConeHex: naSpec.innerConeHex,
      wavelengthNm: naSpec.wavelengthNm,
      isContaminated: true,
      contaminationReason: "Na⁺ residue on uncleaned nichrome wire masks the true flame color.",
      cobaltGlassFiltered: false,
      observedColorEn: "Masked by Sodium Yellow (Uncleaned Wire!)",
      observedColorKm: "ត្រូវពណ៌លឿង Na⁺ បាំង (មិនទាន់លាងលួសដោយ HCl!)",
    };
  }

  if (hasResidue && !input.cobaltGlass) {
    return {
      resolvedCation,
      flameColorHex: "#F59E0B",
      innerConeHex: spec.innerConeHex,
      wavelengthNm: spec.wavelengthNm,
      isContaminated: true,
      contaminationReason: `Trace ${input.previousCation} residue mixed into the flame. Dip wire in HCl first.`,
      cobaltGlassFiltered: false,
      observedColorEn: `Mixed / Contaminated (${spec.colorNameEn} + residue)`,
      observedColorKm: `ពណ៌លាយឡំ (${spec.colorNameKm} + កាកសំណល់)`,
    };
  }

  // Cobalt blue glass filters out 589 nm Na+ glare so K+ lilac shines clearly
  if (input.cobaltGlass && resolvedCation === "Na+") {
    return {
      resolvedCation,
      flameColorHex: "#1E293B",
      innerConeHex: "#334155",
      wavelengthNm: 589,
      isContaminated: false,
      cobaltGlassFiltered: true,
      observedColorEn: "Absorbed by Cobalt Glass (Invisible)",
      observedColorKm: "ត្រូវកញ្ចក់កូបាល់ស្រូបពន្លឺលឿង (មើលមិនឃើញ)",
    };
  }

  return {
    resolvedCation,
    flameColorHex: spec.flameColorHex,
    innerConeHex: spec.innerConeHex,
    wavelengthNm: spec.wavelengthNm,
    isContaminated: false,
    cobaltGlassFiltered: Boolean(input.cobaltGlass),
    observedColorEn: spec.colorNameEn,
    observedColorKm: spec.colorNameKm,
  };
}
