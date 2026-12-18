// ==============================================================================
// ScienceKH — Acid-Base Titration Calculation Engine (ម៉ាស៊ីនគណនាអត្រាកម្មអាស៊ីត-បាស)
// Separated, pure scientific domain logic for acid-base equilibrium & stoichiometric titration.
// Models Strong Acid (HCl) / Strong Base (NaOH) neutralization with precise equilibrium curves.
// ==============================================================================

export type AcidType = "HCl" | "HNO3";
export type BaseType = "NaOH" | "KOH";
export type IndicatorType = "phenolphthalein" | "bromothymol_blue" | "methyl_orange";

export interface TitrationInput {
  acidType: AcidType;
  baseType: BaseType;
  volAcidMl: number; // Initial volume of acid in flask (e.g. 25.0 mL)
  concAcidM: number; // Molarity of acid (e.g. 0.10 M)
  concBaseM: number; // Molarity of base in burette (e.g. 0.10 M)
  volBaseAddedMl: number; // Volume of base dispensed from burette (0 - 50 mL)
  indicator: IndicatorType;
}

export type TitrationRegion = "initial" | "pre_equivalence" | "equivalence" | "post_equivalence";

export interface TitrationPoint {
  volBaseMl: number;
  pH: number;
}

export interface TitrationOutput {
  initialPH: number;
  currentPH: number;
  equivalenceVolMl: number;
  equivalencePH: number;
  totalSolutionVolMl: number;
  hConcentrationM: number;
  ohConcentrationM: number;
  region: TitrationRegion;
  regionDescriptionKm: string;
  regionDescriptionEn: string;
  indicatorNameKm: string;
  indicatorColorRgba: string;
  isEndpointReached: boolean; // Indicator color transition threshold
  isEquivalenceReached: boolean; // Stoichiometric equivalence (pH = 7.0)
  curvePoints: TitrationPoint[];
}

const KW = 1.0e-14; // Water autoionization constant at 25 °C

/**
 * Calculates strong acid / strong base titration stoichiometry and pH.
 * Initial: pH = -log10(concAcid)
 * Pre-Equivalence: [H+] = (n_H - n_OH) / V_total
 * Equivalence: [H+] = sqrt(Kw) = 1e-7 M => pH = 7.00
 * Post-Equivalence: [OH-] = (n_OH - n_H) / V_total => pOH = -log10([OH-]) => pH = 14 - pOH
 */
export function calculateSinglePH(
  volAcidMl: number,
  concAcidM: number,
  concBaseM: number,
  volBaseAddedMl: number
): { pH: number; hConc: number; ohConc: number; region: TitrationRegion } {
  const vA = volAcidMl / 1000;
  const vB = volBaseAddedMl / 1000;
  const vTotal = Math.max(1e-6, vA + vB);

  const molesHInitial = vA * concAcidM;
  const molesOHAdded = vB * concBaseM;
  const molesDiff = molesHInitial - molesOHAdded;

  let pH = 7.0;
  let hConc = 1.0e-7;
  let ohConc = 1.0e-7;
  let region: TitrationRegion = "equivalence";

  if (vB <= 1e-6) {
    // Initial acid solution
    hConc = Math.max(1e-14, concAcidM);
    pH = -Math.log10(hConc);
    ohConc = KW / hConc;
    region = "initial";
  } else if (molesDiff > 1.0e-7) {
    // Excess H+ ions (Pre-equivalence)
    hConc = Math.max(1e-7, molesDiff / vTotal);
    pH = -Math.log10(hConc);
    ohConc = KW / hConc;
    region = "pre_equivalence";
  } else if (molesDiff < -1.0e-7) {
    // Excess OH- ions (Post-equivalence)
    ohConc = Math.max(1e-7, Math.abs(molesDiff) / vTotal);
    const pOH = -Math.log10(ohConc);
    pH = 14.0 - pOH;
    hConc = KW / ohConc;
    region = "post_equivalence";
  } else {
    // Equivalence point (within stoichiometric threshold)
    pH = 7.0;
    hConc = 1.0e-7;
    ohConc = 1.0e-7;
    region = "equivalence";
  }

  // Numerical clamping (pH strictly between 0 and 14)
  const clampedPH = +Math.max(0, Math.min(14, pH)).toFixed(2);

  return {
    pH: clampedPH,
    hConc,
    ohConc,
    region,
  };
}

export function calculateTitration(input: TitrationInput): TitrationOutput {
  const { volAcidMl, concAcidM, concBaseM, volBaseAddedMl, indicator } = input;

  // Equivalence volume V_eq = (C_A * V_A) / C_B
  const equivalenceVolMl = +( (concAcidM * volAcidMl) / concBaseM ).toFixed(2);
  const equivalencePH = 7.0; // Theoretical neutral equivalence for strong-strong

  // Initial pH at V_B = 0
  const initial = calculateSinglePH(volAcidMl, concAcidM, concBaseM, 0);

  // Current pH at V_B = volBaseAddedMl
  const current = calculateSinglePH(volAcidMl, concAcidM, concBaseM, volBaseAddedMl);

  // Indicator color physics
  let indicatorNameKm = "ហ្វេណុលផ្តាឡេអ៊ីន";
  let indicatorColorRgba = "rgba(226, 232, 240, 0.4)"; // Clear
  let isEndpointReached = false;

  if (indicator === "phenolphthalein") {
    indicatorNameKm = "ហ្វេណុលផ្តាឡេអ៊ីន (Phenolphthalein)";
    if (current.pH < 8.2) {
      indicatorColorRgba = "rgba(241, 245, 249, 0.4)"; // Colorless in acid
      isEndpointReached = false;
    } else if (current.pH <= 10.0) {
      indicatorColorRgba = "rgba(244, 114, 182, 0.75)"; // Light pink at endpoint
      isEndpointReached = true;
    } else {
      indicatorColorRgba = "rgba(219, 39, 119, 0.9)"; // Deep magenta in strong base
      isEndpointReached = true;
    }
  } else if (indicator === "bromothymol_blue") {
    indicatorNameKm = "ប្រូម៉ូទីម៉ូលខៀវ (Bromothymol Blue)";
    if (current.pH < 6.0) {
      indicatorColorRgba = "rgba(234, 179, 8, 0.75)"; // Yellow in acid
      isEndpointReached = false;
    } else if (current.pH <= 7.6) {
      indicatorColorRgba = "rgba(34, 197, 94, 0.8)"; // Green transition (pH 6-7.6)
      isEndpointReached = true;
    } else {
      indicatorColorRgba = "rgba(37, 99, 235, 0.85)"; // Blue in base
      isEndpointReached = true;
    }
  } else {
    // Methyl Orange
    indicatorNameKm = "មេទីលទឹកក្រូច (Methyl Orange)";
    if (current.pH < 3.1) {
      indicatorColorRgba = "rgba(239, 68, 68, 0.85)"; // Red in strong acid
      isEndpointReached = false;
    } else if (current.pH <= 4.4) {
      indicatorColorRgba = "rgba(249, 115, 22, 0.85)"; // Orange endpoint
      isEndpointReached = true;
    } else {
      indicatorColorRgba = "rgba(234, 179, 8, 0.85)"; // Yellow
      isEndpointReached = true;
    }
  }

  // Pre-generate 51 points for the complete titration curve (0 to 50 mL in 1.0 mL steps)
  const curvePoints: TitrationPoint[] = [];
  const maxPlotVol = Math.max(50, equivalenceVolMl * 2);
  const step = maxPlotVol / 50;

  for (let v = 0; v <= maxPlotVol + 1e-4; v += step) {
    const pt = calculateSinglePH(volAcidMl, concAcidM, concBaseM, v);
    curvePoints.push({
      volBaseMl: +v.toFixed(1),
      pH: pt.pH,
    });
  }

  // Academic descriptions
  let regKm = "";
  let regEn = "";
  switch (current.region) {
    case "initial":
      regKm = `សូលុយស្យុងអាស៊ីតសុទ្ធ (pH = ${current.pH}) មិនទាន់បន្ថែមបាស`;
      regEn = `Initial pure acid solution (pH = ${current.pH}) before base addition`;
      break;
    case "pre_equivalence":
      regKm = `តំបន់មុនចំណុចសមមូល៖ អ៊ីយ៉ុង H+ លើស បន្សាបបន្តិចម្តងៗ`;
      regEn = `Pre-equivalence buffer region: excess H+ ions being gradually neutralized`;
      break;
    case "equivalence":
      regKm = `ចំណុចសមមូលគីមី (Equivalence Point, pH = 7.00)៖ n(H+) = n(OH-) បន្សាបសព្វ`;
      regEn = `Stoichiometric Equivalence Point (pH = 7.00): exact mole neutralization`;
      break;
    case "post_equivalence":
      regKm = `តំបន់ក្រោយចំណុចសមមូល៖ អ៊ីយ៉ុង OH- លើស សូលុយស្យុងឡើងកំហាប់បាសខ្លាំង`;
      regEn = `Post-equivalence region: excess OH- ions determine basic pH`;
      break;
  }

  return {
    initialPH: initial.pH,
    currentPH: current.pH,
    equivalenceVolMl,
    equivalencePH,
    totalSolutionVolMl: +(volAcidMl + volBaseAddedMl).toFixed(1),
    hConcentrationM: current.hConc,
    ohConcentrationM: current.ohConc,
    region: current.region,
    regionDescriptionKm: regKm,
    regionDescriptionEn: regEn,
    indicatorNameKm,
    indicatorColorRgba,
    isEndpointReached,
    isEquivalenceReached: Math.abs(volBaseAddedMl - equivalenceVolMl) <= 0.2,
    curvePoints,
  };
}
