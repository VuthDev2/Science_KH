import { describe, expect, it } from "vitest";
import {
  createInitialSeparationState,
  sweepMagnet,
  addWaterAndStir,
  filterMixture,
  evaporateFiltrate,
} from "../separation";

describe("Chemistry Engine: Mixture Separation (Lab 7.2)", () => {
  it("extracts Fe, filters SiO2, and crystallizes NaCl safely under gentle heat", () => {
    let s = createInitialSeparationState();
    s = sweepMagnet(s);
    expect(s.ironRemovedG).toBe(4.0);
    s = addWaterAndStir(s, 50);
    s = filterMixture(s);
    expect(s.filtered).toBe(true);
    expect(s.sandResidueG).toBe(6.0);
    s = evaporateFiltrate(s, 100, "gentle");
    expect(s.saltCrystalsG).toBe(5.0);
    expect(s.crystalSpitHazard).toBe(false);
  });

  it("triggers crystal spitting hazard on high flame at dryness", () => {
    let s = filterMixture(addWaterAndStir(sweepMagnet(createInitialSeparationState())));
    s = evaporateFiltrate(s, 98, "high");
    expect(s.crystalSpitHazard).toBe(true);
  });
});
