// ==============================================================================
// @sciencekh/lab-storage — Autosaved Local Lab Notebook, Progress & Custom Labs
// ==============================================================================

import type { TrialRecord } from "@lab-core/types";
import { WebLocalStorageAdapter, type LabStorageAdapter } from "./adapter";

export interface LabProgressEntry {
  labId: string;
  completed: boolean;
  lastVisitedAt: number;
  lastMode: "guided" | "free";
  bestPercentError?: number;
}

export interface CustomLabPreset {
  id: string;
  labId: string;
  title: string;
  parameters: Record<string, number>;
  createdAt: number;
}

export interface LabPreferences {
  grade: number;
  khmerNumerals: boolean;
  lastLabId?: string;
}

const KEYS = {
  trials: (labId: string) => `sciencekh_v2_trials_${labId}`,
  conclusion: (labId: string) => `sciencekh_v2_conclusion_${labId}`,
  observations: (labId: string) => `sciencekh_v2_observations_${labId}`,
  progress: "sciencekh_v2_lab_progress",
  customPresets: "sciencekh_v2_custom_presets",
  preferences: "sciencekh_v2_preferences",
};

export class LabLocalRepository {
  constructor(private adapter: LabStorageAdapter = new WebLocalStorageAdapter()) {}

  private readJson<T>(key: string, fallback: T): T {
    try {
      const raw = this.adapter.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }

  private writeJson<T>(key: string, value: T): void {
    try {
      this.adapter.setItem(key, JSON.stringify(value));
    } catch {
      // ignore quota errors gracefully
    }
  }

  getTrials(labId: string): TrialRecord[] {
    return this.readJson<TrialRecord[]>(KEYS.trials(labId), []);
  }

  saveTrials(labId: string, trials: TrialRecord[]): void {
    this.writeJson(KEYS.trials(labId), trials);
  }

  getConclusion(labId: string): string {
    return this.adapter.getItem(KEYS.conclusion(labId)) ?? "";
  }

  saveConclusion(labId: string, text: string): void {
    this.adapter.setItem(KEYS.conclusion(labId), text);
  }

  getObservations(labId: string): string {
    return this.adapter.getItem(KEYS.observations(labId)) ?? "";
  }

  saveObservations(labId: string, text: string): void {
    this.adapter.setItem(KEYS.observations(labId), text);
  }

  getProgressMap(): Record<string, LabProgressEntry> {
    return this.readJson<Record<string, LabProgressEntry>>(KEYS.progress, {});
  }

  upsertProgress(entry: LabProgressEntry): void {
    const map = this.getProgressMap();
    const existing = map[entry.labId];
    map[entry.labId] = {
      ...existing,
      ...entry,
      completed: Boolean(existing?.completed || entry.completed),
      bestPercentError:
        existing?.bestPercentError !== undefined && entry.bestPercentError !== undefined
          ? Math.min(existing.bestPercentError, entry.bestPercentError)
          : entry.bestPercentError ?? existing?.bestPercentError,
    };
    this.writeJson(KEYS.progress, map);
  }

  getCustomPresets(): CustomLabPreset[] {
    return this.readJson<CustomLabPreset[]>(KEYS.customPresets, []);
  }

  saveCustomPreset(preset: CustomLabPreset): void {
    const list = this.getCustomPresets().filter((p) => p.id !== preset.id);
    this.writeJson(KEYS.customPresets, [preset, ...list]);
  }

  deleteCustomPreset(id: string): void {
    const list = this.getCustomPresets().filter((p) => p.id !== id);
    this.writeJson(KEYS.customPresets, list);
  }

  getPreferences(): LabPreferences {
    return this.readJson<LabPreferences>(KEYS.preferences, {
      grade: 12,
      khmerNumerals: false,
    });
  }

  savePreferences(partial: Partial<LabPreferences>): LabPreferences {
    const next = { ...this.getPreferences(), ...partial };
    this.writeJson(KEYS.preferences, next);
    return next;
  }
}

export function trialsToCsv(trials: TrialRecord[]): string {
  if (trials.length === 0) return "";
  const paramKeys = Array.from(new Set(trials.flatMap((t) => Object.keys(t.parameters))));
  const measuredKeys = Array.from(new Set(trials.flatMap((t) => Object.keys(t.measuredValues))));
  const headers = ["trial_id", "timestamp", ...paramKeys, ...measuredKeys, "notes"];
  const escapeCell = (v: unknown) => {
    const s = String(v ?? "");
    return s.includes(",") || s.includes('"') || s.includes("\n")
      ? `"${s.replace(/"/g, '""')}"`
      : s;
  };
  const rows = trials.map((t) =>
    [
      t.id,
      new Date(t.timestamp).toISOString(),
      ...paramKeys.map((k) => t.parameters[k] ?? ""),
      ...measuredKeys.map((k) => t.measuredValues[k] ?? ""),
      t.notes ?? "",
    ]
      .map(escapeCell)
      .join(","),
  );
  return [headers.join(","), ...rows].join("\n");
}
