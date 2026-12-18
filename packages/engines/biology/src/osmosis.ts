// ==============================================================================
// @sciencekh/engines/biology — Potato Osmosis & Tonicity Model
// ==============================================================================

export interface OsmosisInput {
  solutionMolarity: number; // External sucrose mol/L (isotonic ~ 0.30 M)
  cellMolarity?: number;
  initialMassG: number;
  durationMin: number;
}

export function computePotatoOsmosis(input: OsmosisInput): {
  finalMassG: number;
  percentChange: number;
  tonicity: "hypotonic" | "isotonic" | "hypertonic";
} {
  const cCell = input.cellMolarity ?? 0.3;
  const diff = cCell - input.solutionMolarity;
  const tonicity =
    Math.abs(diff) < 0.02
      ? "isotonic"
      : diff > 0
        ? "hypotonic"
        : "hypertonic";

  // Asymptotic mass change up to ~25% over 60 minutes
  const timeFactor = 1 - Math.exp(-input.durationMin / 25);
  const maxFracChange = Math.max(-0.25, Math.min(0.25, diff * 0.45));
  const fracChange = maxFracChange * timeFactor;
  const finalMassG = Number((input.initialMassG * (1 + fracChange)).toFixed(3));
  const percentChange = Number((fracChange * 100).toFixed(2));

  return { finalMassG, percentChange, tonicity };
}
