// ==============================================================================
// ScienceKH — Zero-AI Deterministic Misconception & Mistake Review Engine
// Provides instant misconception diagnosis ("Why This Is Wrong") and
// deterministic option shuffling for Mistake Review without calling any LLM.
// ==============================================================================

export interface WrongChoiceInput {
  questionType: "concept_choice" | "lab_calculation" | "synthesizer" | "derivation_chain" | string;
  selectedTextKm?: string;
  selectedTextEn?: string;
  correctTextKm?: string;
  correctTextEn?: string;
  explicitReasonKm?: string;
  explicitReasonEn?: string;
  fallbackExplanationKm?: string;
  fallbackExplanationEn?: string;
}

export interface WrongChoiceAnalysis {
  whyWrongKm: string;
  whyWrongEn: string;
  category:
    | "explicit"
    | "sign_error"
    | "unit_scale"
    | "factor_of_two"
    | "formula_structure"
    | "sequence_order"
    | "concept_distractor";
}

function extractFirstNumber(text?: string): number | null {
  if (!text) return null;
  const cleaned = text.replace(/,/g, "");
  const match = cleaned.match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const n = Number(match[0]);
  return Number.isFinite(n) ? n : null;
}

export function analyzeWrongChoice(input: WrongChoiceInput): WrongChoiceAnalysis {
  if (input.explicitReasonKm || input.explicitReasonEn) {
    return {
      category: "explicit",
      whyWrongKm:
        input.explicitReasonKm ||
        input.explicitReasonEn ||
        "ជម្រើសនេះមិនត្រូវនឹងលក្ខខណ្ឌនៃលំហាត់ទេ។",
      whyWrongEn:
        input.explicitReasonEn ||
        input.explicitReasonKm ||
        "This choice does not match the problem conditions.",
    };
  }

  if (input.questionType === "synthesizer") {
    return {
      category: "formula_structure",
      whyWrongKm:
        "លំដាប់អថេរ ឬប្រមាណវិធីក្នុងរូបមន្តរបស់ប្អូនមិនទាន់ត្រឹមត្រូវទេ — សូមពិនិត្យភាគយក និងភាគបែងឡើងវិញ។",
      whyWrongEn:
        "Your variable order or operation does not match the target formula — check which quantities belong in the numerator vs. denominator.",
    };
  }

  if (input.questionType === "derivation_chain") {
    return {
      category: "sequence_order",
      whyWrongKm:
        "លំដាប់ជំហានដោះស្រាយនៅខុសទីតាំង — សូមផ្ទៀងផ្ទាត់ថាតើជំហានណាត្រូវសរសេរមុនគេ។",
      whyWrongEn:
        "One or more derivation steps are out of sequence — check which step must come first before substituting or concluding.",
    };
  }

  const chosenNum = extractFirstNumber(input.selectedTextEn || input.selectedTextKm);
  const correctNum = extractFirstNumber(input.correctTextEn || input.correctTextKm);

  if (chosenNum !== null && correctNum !== null && chosenNum !== correctNum) {
    // 1. Sign inversion (-x vs +x)
    if (Math.abs(chosenNum + correctNum) < 1e-6 && chosenNum !== 0) {
      return {
        category: "sign_error",
        whyWrongKm: `ប្អូនជ្រើសរើស (${input.selectedTextKm || chosenNum}) ដែលមានសញ្ញាផ្ទុយពីចម្លើយត្រឹមត្រូវ — សូមពិនិត្យសញ្ញា (+) ឬ (-) និងទិសដៅឡើងវិញ។`,
        whyWrongEn: `You selected (${input.selectedTextEn || chosenNum}), which has the opposite sign — check your (+) / (-) sign or direction.`,
      };
    }

    // 2. Factor of 10 / 100 / 1000 (SI unit conversion)
    if (correctNum !== 0) {
      const ratio = Math.abs(chosenNum / correctNum);
      if (
        Math.abs(ratio - 10) < 1e-4 ||
        Math.abs(ratio - 100) < 1e-4 ||
        Math.abs(ratio - 1000) < 1e-4 ||
        Math.abs(ratio - 0.1) < 1e-5 ||
        Math.abs(ratio - 0.01) < 1e-6 ||
        Math.abs(ratio - 0.001) < 1e-7
      ) {
        return {
          category: "unit_scale",
          whyWrongKm: `តម្លៃ (${input.selectedTextKm || chosenNum}) ខុសគ្នាតាមស្វ័យគុណនៃ 10 — សូមពិនិត្យការបំប្លែងខ្នាត SI (ដូចជា cm ↔ m, g ↔ kg, mL ↔ L) ឡើងវិញ។`,
          whyWrongEn: `(${input.selectedTextEn || chosenNum}) is off by a power of 10 — check your SI unit conversion (e.g., cm ↔ m, g ↔ kg, or mL ↔ L).`,
        };
      }

      // 3. Factor of 2 (missed 1/2, radius vs diameter)
      if (Math.abs(ratio - 2) < 1e-4 || Math.abs(ratio - 0.5) < 1e-4) {
        return {
          category: "factor_of_two",
          whyWrongKm: `តម្លៃ (${input.selectedTextKm || chosenNum}) ខុសគ្នា 2 ដង — សូមពិនិត្យមើលថាតើប្អូនភ្លេចមេគុណ ½ ឬច្រឡំកាំ (r) និងអង្កត់ផ្ចិត (d) ដែរឬទេ។`,
          whyWrongEn: `(${input.selectedTextEn || chosenNum}) is off by a factor of 2 — check whether a ½ coefficient was missed or radius/diameter was swapped.`,
        };
      }
    }
  }

  const chosenRaw = (input.selectedTextEn || input.selectedTextKm || "").toLowerCase();
  if (chosenRaw.includes("\\infty + \\infty") || chosenRaw.includes("∞ + ∞")) {
    return {
      category: "concept_distractor",
      whyWrongKm: `កន្សោម ${input.selectedTextKm || "$\\infty + \\infty$"} ជាទម្រង់ **កំណត់** (តម្លៃវិជ្ជមានធំបូកគ្នានៅតែបាន $+\\infty$) មិនមែនជារាងមិនកំណត់ដូច $\\frac{0}{0}$ ឬ $\\infty - \\infty$ ទេ។`,
      whyWrongEn: `${input.selectedTextEn || "$\\infty + \\infty$"} is **determinate** (two large positives always sum to $+\\infty$), unlike indeterminate forms such as $\\frac{0}{0}$ or $\\infty - \\infty$.`,
    };
  }

  if (input.fallbackExplanationKm || input.fallbackExplanationEn) {
    return {
      category: "concept_distractor",
      whyWrongKm: input.fallbackExplanationKm || input.fallbackExplanationEn || "",
      whyWrongEn: input.fallbackExplanationEn || input.fallbackExplanationKm || "",
    };
  }

  const chosenLabelKm = input.selectedTextKm ? `«${input.selectedTextKm}»` : "ជម្រើសនេះ";
  const chosenLabelEn = input.selectedTextEn ? `"${input.selectedTextEn}"` : "this option";

  return {
    category: "concept_distractor",
    whyWrongKm: `${chosenLabelKm} មិនត្រូវនឹងគោលការណ៍វិទ្យាសាស្ត្រនៃសំណួរនេះទេ — សូមពិនិត្យលក្ខខណ្ឌដើម រួចសាកល្បងម្តងទៀត។`,
    whyWrongEn: `${chosenLabelEn} does not satisfy the conditions of this problem — re-check the given values and try again.`,
  };
}

/**
 * Deterministic shuffle using a string seed so Mistake Review options
 * are never always in index 0, yet stay stable during a single render.
 */
export function deterministicShuffleOptions(options: string[], seed: string): string[] {
  const unique = Array.from(new Set(options.filter((o) => o && o.trim().length > 0)));
  if (unique.length <= 1) return unique;

  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const arr = [...unique];
  for (let i = arr.length - 1; i > 0; i--) {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    const j = Math.abs(hash) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
