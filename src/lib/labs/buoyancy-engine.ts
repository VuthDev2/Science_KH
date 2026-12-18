// ==============================================================================
// ScienceKH — Pure Scientific Engine: Archimedes' Buoyancy Principle (Grade 8)
// MoEYS Grade 8 Physics (les-g8-phys-02): F_A = rho * V_sub * g, T = P - F_A
// ==============================================================================

export type BuoyancyFluidId = "water" | "saltwater" | "oil";

export interface BuoyancyFluid {
  id: BuoyancyFluidId;
  nameKm: string;
  nameEn: string;
  densityKgM3: number;
  colorHex: string;
}

export const BUOYANCY_FLUIDS: BuoyancyFluid[] = [
  { id: "water", nameKm: "ទឹកសាប (Water)", nameEn: "Fresh Water", densityKgM3: 1000, colorHex: "#38bdf8" },
  { id: "saltwater", nameKm: "ទឹកប្រៃ (Saltwater)", nameEn: "Saltwater", densityKgM3: 1030, colorHex: "#0ea5e9" },
  { id: "oil", nameKm: "ប្រេងឆា (Vegetable Oil)", nameEn: "Oil", densityKgM3: 800, colorHex: "#facc15" },
];

export interface BuoyancyInput {
  blockMassKg: number;       // 0.2 - 5.0 kg
  blockVolumeLiters: number; // 0.1 - 2.0 L (1 L = 0.001 m³)
  submergedPercent: number;  // 0 to 100% (controlled by lowering dynamometer)
  fluidId: BuoyancyFluidId;
  gravity?: number;          // Default 9.81 m/s²
}

export interface BuoyancyResult {
  weightInAirN: number;        // P = m * g
  buoyantForceN: number;       // F_A = rho * V_sub * g
  apparentWeightN: number;     // T = max(0, P - F_A)
  displacedVolumeLiters: number;
  displacedFluidMassKg: number;
  willFloatNaturally: boolean; // True if P <= max F_A
  fluidDensityKgM3: number;
}

export function calculateBuoyancy(input: BuoyancyInput): BuoyancyResult {
  const g = input.gravity ?? 9.81;
  const fluid = BUOYANCY_FLUIDS.find((f) => f.id === input.fluidId) ?? BUOYANCY_FLUIDS[0];

  const volumeM3 = Math.max(0.00005, input.blockVolumeLiters / 1000);
  const subFraction = Math.max(0, Math.min(1, input.submergedPercent / 100));
  const submergedM3 = volumeM3 * subFraction;

  const weightInAirN = +(input.blockMassKg * g).toFixed(2);
  const buoyantForceN = +(fluid.densityKgM3 * submergedM3 * g).toFixed(2);
  const apparentWeightN = +Math.max(0, weightInAirN - buoyantForceN).toFixed(2);

  const displacedVolumeLiters = +(input.blockVolumeLiters * subFraction).toFixed(2);
  const displacedFluidMassKg = +(fluid.densityKgM3 * submergedM3).toFixed(3);
  const maxBuoyantN = fluid.densityKgM3 * volumeM3 * g;
  const willFloatNaturally = weightInAirN <= maxBuoyantN;

  return {
    weightInAirN,
    buoyantForceN,
    apparentWeightN,
    displacedVolumeLiters,
    displacedFluidMassKg,
    willFloatNaturally,
    fluidDensityKgM3: fluid.densityKgM3,
  };
}
