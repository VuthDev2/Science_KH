// ==============================================================================
// @sciencekh/engines/biology — Testing Green Leaf for Starch (Lab 8.1)
// ==============================================================================

export interface LeafStarchState {
  leafType: "sunlit" | "dark";
  burnerOn: boolean;
  boiled: boolean;
  ethanolDecolorized: boolean;
  rinsed: boolean;
  iodineTested: boolean;
  ethanolIgnitionHazard: boolean;
}

export function createInitialLeafState(leafType: "sunlit" | "dark" = "sunlit"): LeafStarchState {
  return {
    leafType,
    burnerOn: true,
    boiled: false,
    ethanolDecolorized: false,
    rinsed: false,
    iodineTested: false,
    ethanolIgnitionHazard: false,
  };
}

export function boilLeaf(state: LeafStarchState): LeafStarchState {
  if (!state.burnerOn) return state;
  return { ...state, boiled: true };
}

export function placeInEthanolBath(state: LeafStarchState): LeafStarchState {
  if (!state.boiled) return state;
  if (state.burnerOn) {
    return { ...state, ethanolIgnitionHazard: true };
  }
  return { ...state, ethanolDecolorized: true, ethanolIgnitionHazard: false };
}

export function rinseAndTestIodine(state: LeafStarchState): LeafStarchState {
  if (!state.ethanolDecolorized) return state;
  return { ...state, rinsed: true, iodineTested: true };
}

export function getIodineResultColor(state: LeafStarchState): "blue-black" | "yellow-brown" | "none" {
  if (!state.iodineTested) return "none";
  return state.leafType === "sunlit" ? "blue-black" : "yellow-brown";
}
