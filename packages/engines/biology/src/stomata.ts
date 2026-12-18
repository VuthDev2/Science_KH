// ==============================================================================
// @sciencekh/engines/biology — Leaf Stomata Microscopy & Density (Grade 11)
// ==============================================================================

export type LeafCondition = "sun_leaf" | "shade_leaf" | "drought_leaf";

export interface StomaCell {
  id: string;
  xPct: number;
  yPct: number;
  rotationDeg: number;
  isOpen: boolean;
}

export interface StomataFieldSpec {
  condition: LeafCondition;
  labelEn: string;
  labelKm: string;
  fieldAreaMm2: number;
  trueCount: number;
  trueDensityPerMm2: number;
  openRatio: number;
  cells: StomaCell[];
}

function generateDeterministicStomata(
  count: number,
  openRatio: number,
  seedOffset: number
): StomaCell[] {
  const cells: StomaCell[] = [];
  // Golden-angle spiral + jitter inside [12%, 88%] circle
  for (let i = 0; i < count; i++) {
    const angle = (i * 2.39996 + seedOffset * 0.7) % (Math.PI * 2);
    const r = Math.sqrt((i + 0.5) / count) * 38;
    const xPct = Number((50 + r * Math.cos(angle)).toFixed(1));
    const yPct = Number((50 + r * Math.sin(angle)).toFixed(1));
    const rotationDeg = Math.round(((i * 53 + seedOffset * 17) % 180) - 90);
    const isOpen = ((i * 7 + seedOffset) % 10) / 10 < openRatio;
    cells.push({
      id: `stoma-${seedOffset}-${i}`,
      xPct,
      yPct,
      rotationDeg,
      isOpen,
    });
  }
  return cells;
}

// At 400x magnification, typical FOV diameter ~ 0.45 mm -> Area ~ 0.159 mm^2
export const FOV_AREA_400X_MM2 = 0.16;

export const STOMATA_FIELDS: Record<LeafCondition, StomataFieldSpec> = {
  sun_leaf: {
    condition: "sun_leaf",
    labelEn: "Sun-Exposed Leaf (Hibiscus)",
    labelKm: "ស្លឹកត្រូវពន្លឺថ្ងៃខ្លាំង (ផ្កាឈូករ័ត្ន/រំយោល)",
    fieldAreaMm2: FOV_AREA_400X_MM2,
    trueCount: 24,
    trueDensityPerMm2: 150,
    openRatio: 0.85,
    cells: generateDeterministicStomata(24, 0.85, 1),
  },
  shade_leaf: {
    condition: "shade_leaf",
    labelEn: "Shade-Grown Leaf",
    labelKm: "ស្លឹកដុះក្នុងម្លប់",
    fieldAreaMm2: FOV_AREA_400X_MM2,
    trueCount: 14,
    trueDensityPerMm2: 87.5,
    openRatio: 0.65,
    cells: generateDeterministicStomata(14, 0.65, 2),
  },
  drought_leaf: {
    condition: "drought_leaf",
    labelEn: "Water-Stressed (Drought) Leaf",
    labelKm: "ស្លឹកខ្វះទឹក (គ្រោះរាំងស្ងួត)",
    fieldAreaMm2: FOV_AREA_400X_MM2,
    trueCount: 12,
    trueDensityPerMm2: 75,
    openRatio: 0.15,
    cells: generateDeterministicStomata(12, 0.15, 3),
  },
};

export function computeStomataDensity(
  countedStomata: number,
  fieldAreaMm2: number = FOV_AREA_400X_MM2
): { densityPerMm2: number } {
  const densityPerMm2 = Number((Math.max(0, countedStomata) / Math.max(0.01, fieldAreaMm2)).toFixed(1));
  return { densityPerMm2 };
}
