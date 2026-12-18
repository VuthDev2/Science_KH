// ==============================================================================
// ScienceKH — Pure Scientific Engine: Density & Water Displacement (Grade 7)
// MoEYS Grade 7 Physics (les-g7-phys-03): D = m / V, Sink vs. Float Principle
// ==============================================================================

export interface MaterialPreset {
  id: string;
  nameKm: string;
  nameEn: string;
  densityGcm3: number;
  colorHex: string;
  defaultMassG: number;
}

export const MATERIAL_PRESETS: MaterialPreset[] = [
  { id: "wood", nameKm: "ឈើ (Oak Wood)", nameEn: "Oak Wood", densityGcm3: 0.7, colorHex: "#b45309", defaultMassG: 70 },
  { id: "ice", nameKm: "ទឹកកក (Ice)", nameEn: "Ice", densityGcm3: 0.92, colorHex: "#7dd3fc", defaultMassG: 92 },
  { id: "aluminum", nameKm: "អាលុយមីញ៉ូម (Aluminum)", nameEn: "Aluminum", densityGcm3: 2.7, colorHex: "#94a3b8", defaultMassG: 135 },
  { id: "iron", nameKm: "ដែក (Iron)", nameEn: "Iron", densityGcm3: 7.87, colorHex: "#475569", defaultMassG: 157.4 },
  { id: "copper", nameKm: "ទង់ដែង (Copper)", nameEn: "Copper", densityGcm3: 8.96, colorHex: "#ea580c", defaultMassG: 179.2 },
  { id: "gold", nameKm: "មាស (Gold)", nameEn: "Gold", densityGcm3: 19.3, colorHex: "#eab308", defaultMassG: 193 },
];

export interface DensityInput {
  massG: number;           // Mass in grams (10 - 500 g)
  objectVolumeCm3: number; // True object volume in cm³ (5 - 200 cm³)
  initialWaterMl: number;  // Initial water level in graduated cylinder (e.g., 100 mL)
  fluidDensityGcm3?: number; // Default water = 1.00 g/cm³
}

export interface DensityResult {
  densityGcm3: number;
  densityKgM3: number;
  floats: boolean;
  submergedFraction: number;    // 0 to 1
  displacedVolumeMl: number;    // Actual water displaced (mL = cm³)
  finalWaterMl: number;         // initialWaterMl + displacedVolumeMl
  statusKm: string;
  statusEn: string;
}

export function calculateDensity(input: DensityInput): DensityResult {
  const massG = Math.max(0.1, input.massG);
  const objectVolumeCm3 = Math.max(0.1, input.objectVolumeCm3);
  const fluidDensity = input.fluidDensityGcm3 ?? 1.0;

  const densityGcm3 = +(massG / objectVolumeCm3).toFixed(2);
  const densityKgM3 = Math.round(densityGcm3 * 1000);
  const floats = densityGcm3 < fluidDensity;

  // Floating objects displace their weight in water; sinking objects displace their full volume
  const submergedFraction = floats ? Math.min(1, densityGcm3 / fluidDensity) : 1.0;
  const displacedVolumeMl = +(objectVolumeCm3 * submergedFraction).toFixed(1);
  const finalWaterMl = +(input.initialWaterMl + displacedVolumeMl).toFixed(1);

  const statusKm = floats
    ? `អណ្តែតលើទឹក (D = ${densityGcm3} < ${fluidDensity.toFixed(2)} g/cm³)`
    : densityGcm3 === fluidDensity
    ? `លិចស្មើក្នុងទឹក (D = ${densityGcm3} g/cm³)`
    : `លិចដល់បាត (D = ${densityGcm3} > ${fluidDensity.toFixed(2)} g/cm³)`;

  const statusEn = floats
    ? `Floats (${(submergedFraction * 100).toFixed(0)}% submerged)`
    : densityGcm3 === fluidDensity
    ? "Neutrally buoyant"
    : "Sinks to bottom";

  return {
    densityGcm3,
    densityKgM3,
    floats,
    submergedFraction: +submergedFraction.toFixed(3),
    displacedVolumeMl,
    finalWaterMl,
    statusKm,
    statusEn,
  };
}
