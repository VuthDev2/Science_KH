// ==============================================================================
// @sciencekh/lab-content — Experiment Registry, Grade-First & Goal-First Search
// ==============================================================================

import type { LabDefinition, LabLocale, LabSubject, LocalizedText } from "@lab-core/types";
import physPendulum from "./experiments/phys-pendulum.json";
import physCircuits from "./experiments/phys-circuits.json";
import physDensity from "./experiments/phys-density.json";
import physSimpleMachines from "./experiments/phys-simple-machines.json";
import physHookesLaw from "./experiments/phys-hookes-law.json";
import physSoundResonance from "./experiments/phys-sound-resonance.json";
import physGasLaws from "./experiments/phys-gas-laws.json";
import chemTitration from "./experiments/chem-titration.json";
import chemReactionRate from "./experiments/chem-reaction-rate.json";
import chemSeparation from "./experiments/chem-separation.json";
import chemGasTests from "./experiments/chem-gas-tests.json";
import chemFlameTests from "./experiments/chem-flame-tests.json";
import chemOrganicEster from "./experiments/chem-organic-ester.json";
import bioMicroscope from "./experiments/bio-microscope.json";
import bioOsmosis from "./experiments/bio-osmosis.json";
import bioLeafStarch from "./experiments/bio-leaf-starch.json";
import bioFlower from "./experiments/bio-flower-dissection.json";
import bioStomata from "./experiments/bio-stomata.json";
import bioMitosis from "./experiments/bio-mitosis.json";
import bioGenetics from "./experiments/bio-genetics.json";
import earthSoil from "./experiments/earth-soil-permeability.json";
import mathFunctionGrapher from "./experiments/math-function-grapher.json";
import mathProbability from "./experiments/math-probability.json";
import curriculumMapRaw from "./curriculum-map.json";

export interface CurriculumUnitEntry {
  unitId: string;
  title: LocalizedText;
  experimentIds: string[];
}

export interface GoalSuggestionChip {
  id: string;
  queryKm: string;
  queryEn: string;
  label: LocalizedText;
}

export const GOAL_SUGGESTION_CHIPS: GoalSuggestionChip[] = [
  { id: "measure", queryKm: "វាស់", queryEn: "measure", label: { km: "វាស់", en: "Measure" } },
  { id: "plot", queryKm: "គូសក្រាប", queryEn: "plot", label: { km: "គូសក្រាប", en: "Plot" } },
  { id: "observe", queryKm: "សង្កេត", queryEn: "observe", label: { km: "សង្កេត", en: "Observe" } },
  { id: "mix", queryKm: "លាយ", queryEn: "mix", label: { km: "លាយ", en: "Mix" } },
  { id: "test", queryKm: "តេស្ត", queryEn: "test", label: { km: "តេស្ត", en: "Test" } },
];

const STARTER_EXPERIMENTS: LabDefinition[] = [
  physPendulum as unknown as LabDefinition,
  physCircuits as unknown as LabDefinition,
  physDensity as unknown as LabDefinition,
  physSimpleMachines as unknown as LabDefinition,
  physHookesLaw as unknown as LabDefinition,
  physSoundResonance as unknown as LabDefinition,
  physGasLaws as unknown as LabDefinition,
  chemTitration as unknown as LabDefinition,
  chemReactionRate as unknown as LabDefinition,
  chemSeparation as unknown as LabDefinition,
  chemGasTests as unknown as LabDefinition,
  chemFlameTests as unknown as LabDefinition,
  chemOrganicEster as unknown as LabDefinition,
  bioMicroscope as unknown as LabDefinition,
  bioOsmosis as unknown as LabDefinition,
  bioLeafStarch as unknown as LabDefinition,
  bioFlower as unknown as LabDefinition,
  bioStomata as unknown as LabDefinition,
  bioMitosis as unknown as LabDefinition,
  bioGenetics as unknown as LabDefinition,
  earthSoil as unknown as LabDefinition,
  mathFunctionGrapher as unknown as LabDefinition,
  mathProbability as unknown as LabDefinition,
];

function normalizeText(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, " ");
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      dp[j] =
        a[i - 1] === b[j - 1]
          ? prev
          : 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = temp;
    }
  }
  return dp[n];
}

/** Simple forgiving edit-distance check for short English/ASCII typos */
function isFuzzyTokenMatch(token: string, haystack: string): boolean {
  if (haystack.includes(token)) return true;
  if (token.length < 4) return false;
  const maxDist = token.length >= 6 ? 2 : 1;
  const words = haystack.split(/[\s,./-]+/);
  for (const w of words) {
    if (Math.abs(w.length - token.length) > maxDist) continue;
    if (levenshtein(token, w) <= maxDist) return true;
  }
  return false;
}

export class LabRegistry {
  private experiments = new Map<string, LabDefinition>();

  constructor(initial: LabDefinition[] = STARTER_EXPERIMENTS) {
    for (const exp of initial) {
      this.register(exp);
    }
  }

  register(experiment: LabDefinition): void {
    this.experiments.set(experiment.id, experiment);
  }

  getById(id: string): LabDefinition | undefined {
    return this.experiments.get(id);
  }

  getAll(): LabDefinition[] {
    return Array.from(this.experiments.values());
  }

  getByGradeAndSubject(
    grade?: number | "all",
    subject?: LabSubject | "all",
  ): LabDefinition[] {
    return this.getAll().filter((exp) => {
      if (grade && grade !== "all" && !exp.grades.includes(grade)) {
        return false;
      }
      if (subject && subject !== "all" && exp.subject !== subject) {
        return false;
      }
      return true;
    });
  }

  /**
   * Forgiving goal-first search across Khmer & English titles, subtitles,
   * topics, and tags (e.g. "measure gravity", "test pH", "see a cell", "plot a function").
   */
  searchByGoal(query: string, _locale?: LabLocale): LabDefinition[] {
    const clean = normalizeText(query);
    if (!clean) return this.getAll();

    const tokens = clean.split(" ").filter(Boolean);
    const scored = this.getAll()
      .map((exp) => {
        const haystack = normalizeText(
          [
            exp.title.km,
            exp.title.en,
            exp.subtitle.km,
            exp.subtitle.en,
            exp.objective.km,
            exp.objective.en,
            ...exp.topics,
            ...exp.tags.km,
            ...exp.tags.en,
          ].join(" "),
        );

        let score = 0;
        if (haystack.includes(clean)) score += 10;
        for (const tok of tokens) {
          if (haystack.includes(tok)) score += 4;
          else if (isFuzzyTokenMatch(tok, haystack)) score += 2;
        }
        return { exp, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    return scored.map((s) => s.exp);
  }

  getCurriculumUnits(grade: number, subject: LabSubject): CurriculumUnitEntry[] {
    const grades = (curriculumMapRaw as { grades: Record<string, Record<string, CurriculumUnitEntry[]>> }).grades;
    return grades[String(grade)]?.[subject] ?? [];
  }
}

export const labRegistry = new LabRegistry();
