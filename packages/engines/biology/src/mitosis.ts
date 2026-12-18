// ==============================================================================
// @sciencekh/engines/biology — Mitosis Onion Root Tip Microscopy (Grade 12)
// ==============================================================================

export type MitoticPhase =
  | "interphase"
  | "prophase"
  | "metaphase"
  | "anaphase"
  | "telophase";

export interface RootTipCell {
  id: string;
  row: number;
  col: number;
  truePhase: MitoticPhase;
}

export const PHASE_LABELS: Record<MitoticPhase, { en: string; km: string }> = {
  interphase: { en: "Interphase", km: "អាំងទែផាស" },
  prophase: { en: "Prophase", km: "ប្រូផាស" },
  metaphase: { en: "Metaphase", km: "មេតាផាស" },
  anaphase: { en: "Anaphase", km: "អាណាផាស" },
  telophase: { en: "Telophase", km: "តេឡូផាស" },
};

// Realistic 20-cell onion root tip squash distribution (~35% mitotic index)
const DEFAULT_PHASES: MitoticPhase[] = [
  "interphase", "interphase", "prophase", "interphase", "metaphase",
  "interphase", "anaphase", "interphase", "interphase", "prophase",
  "telophase", "interphase", "interphase", "metaphase", "interphase",
  "prophase", "interphase", "interphase", "anaphase", "interphase",
];

export function generateOnionRootTipCells(): RootTipCell[] {
  return DEFAULT_PHASES.map((truePhase, idx) => ({
    id: `cell-${idx + 1}`,
    row: Math.floor(idx / 5),
    col: idx % 5,
    truePhase,
  }));
}

export function computeMitoticIndex(cells: RootTipCell[]): {
  total: number;
  dividing: number;
  mitoticIndexPct: number;
  counts: Record<MitoticPhase, number>;
} {
  const counts: Record<MitoticPhase, number> = {
    interphase: 0,
    prophase: 0,
    metaphase: 0,
    anaphase: 0,
    telophase: 0,
  };
  for (const c of cells) {
    counts[c.truePhase]++;
  }
  const dividing = cells.length - counts.interphase;
  const mitoticIndexPct =
    cells.length > 0 ? Number(((dividing / cells.length) * 100).toFixed(1)) : 0;

  return {
    total: cells.length,
    dividing,
    mitoticIndexPct,
    counts,
  };
}
