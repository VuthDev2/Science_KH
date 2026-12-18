// ==============================================================================
// @sciencekh/engines/biology — Hibiscus Flower Dissection (Lab 9.1)
// ==============================================================================

export type FlowerLayer = "sepals" | "petals" | "stamen" | "pistil" | "ovary-sliced";

export const FLOWER_LAYER_ORDER: FlowerLayer[] = [
  "sepals",
  "petals",
  "stamen",
  "pistil",
  "ovary-sliced",
];

export interface FlowerDissectionState {
  removedLayers: FlowerLayer[];
  ovaryDamaged: boolean;
  matchedLabels: string[];
}

export function createInitialFlowerState(): FlowerDissectionState {
  return {
    removedLayers: [],
    ovaryDamaged: false,
    matchedLabels: [],
  };
}

export function peelFlowerLayer(
  state: FlowerDissectionState,
  layer: FlowerLayer,
  cleanCut = true,
): FlowerDissectionState {
  if (layer === "ovary-sliced" && !cleanCut) {
    return { ...state, ovaryDamaged: true };
  }
  if (state.removedLayers.includes(layer)) return state;
  return {
    ...state,
    removedLayers: [...state.removedLayers, layer],
    ovaryDamaged: false,
  };
}
