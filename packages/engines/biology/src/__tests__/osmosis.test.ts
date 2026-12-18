import { describe, expect, it } from "vitest";
import { computePotatoOsmosis } from "../osmosis";

describe("Biology Engine: Potato Osmosis", () => {
  it("gains mass in hypotonic, stays constant in isotonic, and loses mass in hypertonic", () => {
    const hypo = computePotatoOsmosis({ solutionMolarity: 0.0, initialMassG: 10, durationMin: 40 });
    expect(hypo.tonicity).toBe("hypotonic");
    expect(hypo.finalMassG).toBeGreaterThan(10);

    const iso = computePotatoOsmosis({ solutionMolarity: 0.3, initialMassG: 10, durationMin: 40 });
    expect(iso.tonicity).toBe("isotonic");
    expect(iso.percentChange).toBe(0);

    const hyper = computePotatoOsmosis({ solutionMolarity: 0.7, initialMassG: 10, durationMin: 40 });
    expect(hyper.tonicity).toBe("hypertonic");
    expect(hyper.finalMassG).toBeLessThan(10);
  });
});
