// ==============================================================================
// @sciencekh/engines/physics — Density of Regular & Irregular Solids (Lab 7.3)
// ==============================================================================

export interface SolidSample {
  id: string;
  nameKm: string;
  nameEn: string;
  massG: number;
  trueDensityGcm3: number;
}

export const DENSITY_SAMPLES: SolidSample[] = [
  { id: "stone", nameKm: "ថ្មមិនស្មើរាង", nameEn: "Irregular Stone", massG: 62.5, trueDensityGcm3: 2.5 },
  { id: "aluminum", nameKm: "ដុំអាលុយមីញ៉ូម", nameEn: "Aluminum Block", massG: 54.0, trueDensityGcm3: 2.7 },
  { id: "iron", nameKm: "ដុំដែក", nameEn: "Iron Cube", massG: 78.7, trueDensityGcm3: 7.87 },
  { id: "copper", nameKm: "ដុំស្ពាន់", nameEn: "Copper Block", massG: 89.6, trueDensityGcm3: 8.96 },
];

export function computeDisplacedVolumeCm3(sample: SolidSample): number {
  return Number((sample.massG / sample.trueDensityGcm3).toFixed(2));
}

export function computeCylinderLevelMl(
  initialMl: number,
  sample: SolidSample,
  submerged: boolean,
): number {
  if (!submerged) return initialMl;
  return Number((initialMl + computeDisplacedVolumeCm3(sample)).toFixed(2));
}

export function computeDensity(massG: number, volumeCm3: number): number {
  return Number((massG / Math.max(0.01, volumeCm3)).toFixed(3));
}
