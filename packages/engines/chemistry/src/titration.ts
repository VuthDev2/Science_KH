// ==============================================================================
// @sciencekh/engines/chemistry — Equilibrium Acid-Base Titration Solver
// Uses exact water autoionization (Kw = 1e-14) and weak-acid Ka equilibrium.
// ==============================================================================

import reactionsData from "./reactions.json";

export type AcidId = "hcl" | "ch3cooh";
export type IndicatorId = "phenolphthalein" | "bromothymol-blue";

export interface TitrationConfig {
  acidId: AcidId;
  acidMolarity: number; // mol/L
  acidVolumeMl: number; // mL
  baseMolarity: number; // NaOH mol/L
  baseAddedMl: number; // mL added from burette
  indicatorId: IndicatorId;
}

const KW = 1e-14;

export function getAcidInfo(acidId: AcidId) {
  return reactionsData.acids.find((a) => a.id === acidId) ?? reactionsData.acids[0];
}

export function getIndicatorInfo(indicatorId: IndicatorId) {
  return (
    reactionsData.indicators.find((i) => i.id === indicatorId) ??
    reactionsData.indicators[0]
  );
}

export function computeEquivalenceVolumeMl(config: TitrationConfig): number {
  return (config.acidMolarity * config.acidVolumeMl) / Math.max(0.001, config.baseMolarity);
}

/**
 * Computes exact equilibrium pH for strong or weak monoprotic acid titrated with NaOH.
 */
export function computeTitrationPh(config: TitrationConfig): number {
  const vaL = Math.max(1e-6, config.acidVolumeMl / 1000);
  const vbL = Math.max(0, config.baseAddedMl / 1000);
  const vTotal = vaL + vbL;

  const na = config.acidMolarity * vaL;
  const nb = config.baseMolarity * vbL;
  const acid = getAcidInfo(config.acidId);

  if (acid.strong || acid.ka === null) {
    // Charge balance: [H+] - Kw/[H+] = (na - nb)/Vtotal
    const delta = (na - nb) / vTotal;
    const hPlus = 0.5 * (delta + Math.sqrt(delta * delta + 4 * KW));
    return Number(Math.max(0, Math.min(14, -Math.log10(hPlus))).toFixed(3));
  }

  // Weak acid HA (Ka) + NaOH: solve cubic charge balance via bisection on pH in [0, 14]
  const ka = acid.ka;
  const cAcidTotal = na / vTotal;
  const cNaPlus = nb / vTotal;

  let lo = 0;
  let hi = 14;
  for (let iter = 0; iter < 50; iter++) {
    const mid = 0.5 * (lo + hi);
    const h = Math.pow(10, -mid);
    const oh = KW / h;
    const aMinus = cAcidTotal * (ka / (h + ka));
    // Charge balance: [H+] + [Na+] - [OH-] - [A-] = 0
    const f = h + cNaPlus - oh - aMinus;
    if (f > 0) lo = mid;
    else hi = mid;
  }
  return Number((0.5 * (lo + hi)).toFixed(3));
}

export function isTitrationOvershot(config: TitrationConfig, toleranceMl = 2.0): boolean {
  const vEq = computeEquivalenceVolumeMl(config);
  return config.baseAddedMl > vEq + toleranceMl;
}

/**
 * Flask contents lag the burette until the student swirls.
 * `swirl` is 0 (sitting still) to 1 (actively swirling).
 * Without swirling, mixing is slow (~0.12 mL/s). A full swirl homogenizes quickly.
 */
export function advanceMixedVolume(
  mixedMl: number,
  dispensedMl: number,
  swirl: number,
  dtSec: number,
): number {
  const gap = dispensedMl - mixedMl;
  if (gap <= 0.0005) return dispensedMl;
  const s = Math.max(0, Math.min(1, swirl));
  const rateMlPerSec = 0.12 + s * s * 22;
  return Math.min(dispensedMl, mixedMl + rateMlPerSec * Math.max(0, dtSec));
}

export function getIndicatorSolutionColor(ph: number, indicatorId: IndicatorId): string {
  const ind = getIndicatorInfo(indicatorId);
  if (ph < ind.lowPh) return ind.acidColor;
  if (ph <= ind.highPh) return ind.endpointColor;
  return ind.baseColor;
}
