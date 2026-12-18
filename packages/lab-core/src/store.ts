// ==============================================================================
// @sciencekh/lab-core — Zustand Runtime Store
// ==============================================================================

import { create } from "zustand";
import type {
  LabConsequenceEvent,
  LabDefinition,
  LabLocale,
  LabMode,
  SimulationStatus,
  SubmissionResult,
  TrialRecord,
} from "./types";
import { labEventBus } from "./event-bus";

export interface LabRuntimeStore {
  activeLab: LabDefinition | null;
  mode: LabMode;
  locale: LabLocale;
  khmerNumerals: boolean;
  status: SimulationStatus;
  timeScale: number;
  zoom: number;
  simTime: number;
  currentStepIndex: number;
  completedStepIds: string[];
  parameters: Record<string, number>;
  readouts: Record<string, number | string | boolean>;
  trials: TrialRecord[];
  activeConsequence: LabConsequenceEvent | null;
  lastSubmission: SubmissionResult | null;

  loadLab: (lab: LabDefinition, mode?: LabMode, initialParams?: Record<string, number>) => void;
  setMode: (mode: LabMode) => void;
  setLocale: (locale: LabLocale) => void;
  setKhmerNumerals: (enabled: boolean) => void;
  setStatus: (status: SimulationStatus) => void;
  setTimeScale: (scale: number) => void;
  setZoom: (zoom: number) => void;
  setParameter: (id: string, value: number) => void;
  updateSimulationFrame: (simTime: number, readouts: Record<string, number | string | boolean>) => void;
  setStepIndex: (index: number) => void;
  markStepCompleted: (stepId: string) => void;
  recordTrial: (measuredValues: Record<string, number | string>, notes?: string) => void;
  setTrials: (trials: TrialRecord[]) => void;
  triggerConsequence: (event: LabConsequenceEvent) => void;
  clearConsequence: () => void;
  setSubmissionResult: (result: SubmissionResult | null) => void;
  resetBench: () => void;
}

function buildDefaultParams(lab: LabDefinition, overrides?: Record<string, number>): Record<string, number> {
  const params: Record<string, number> = {};
  for (const p of lab.parameters) {
    const val = overrides?.[p.id];
    params[p.id] =
      typeof val === "number" && Number.isFinite(val)
        ? Math.min(p.max, Math.max(p.min, val))
        : p.defaultValue;
  }
  return params;
}

export const useLabStore = create<LabRuntimeStore>((set, get) => ({
  activeLab: null,
  mode: "guided",
  locale: "km",
  khmerNumerals: false,
  status: "idle",
  timeScale: 1,
  zoom: 1,
  simTime: 0,
  currentStepIndex: 0,
  completedStepIds: [],
  parameters: {},
  readouts: {},
  trials: [],
  activeConsequence: null,
  lastSubmission: null,

  loadLab: (lab, mode = "guided", initialParams) => {
    set({
      activeLab: lab,
      mode,
      status: "idle",
      timeScale: 1,
      zoom: 1,
      simTime: 0,
      currentStepIndex: 0,
      completedStepIds: [],
      parameters: buildDefaultParams(lab, initialParams),
      readouts: {},
      activeConsequence: null,
      lastSubmission: null,
    });
  },

  setMode: (mode) => set({ mode }),
  setLocale: (locale) => set({ locale }),
  setKhmerNumerals: (khmerNumerals) => set({ khmerNumerals }),
  setStatus: (status) => set({ status }),
  setTimeScale: (timeScale) => set({ timeScale: Math.max(0.1, Math.min(4, timeScale)) }),
  setZoom: (zoom) => set({ zoom: Math.max(0.5, Math.min(2.5, zoom)) }),

  setParameter: (id, value) => {
    const lab = get().activeLab;
    const def = lab?.parameters.find((p) => p.id === id);
    const clamped = def ? Math.min(def.max, Math.max(def.min, value)) : value;
    set((state) => ({
      parameters: { ...state.parameters, [id]: clamped },
    }));
  },

  updateSimulationFrame: (simTime, readouts) => {
    set({ simTime, readouts });
  },

  setStepIndex: (index) => {
    const total = get().activeLab?.steps.length ?? 0;
    if (total === 0) return;
    set({ currentStepIndex: Math.max(0, Math.min(total - 1, index)) });
  },

  markStepCompleted: (stepId) => {
    set((state) => {
      if (state.completedStepIds.includes(stepId)) return state;
      labEventBus.emit("step:completed", { stepId });
      return { completedStepIds: [...state.completedStepIds, stepId] };
    });
  },

  recordTrial: (measuredValues, notes) => {
    const state = get();
    if (!state.activeLab) return;
    const trial: TrialRecord = {
      id: `trial-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      labId: state.activeLab.id,
      timestamp: Date.now(),
      parameters: { ...state.parameters },
      measuredValues,
      notes,
    };
    labEventBus.emit("trial:recorded", { trialId: trial.id });
    set({ trials: [trial, ...state.trials] });
  },

  setTrials: (trials) => set({ trials }),

  triggerConsequence: (event) => {
    labEventBus.emit("consequence:triggered", event);
    set({
      activeConsequence: event,
      status: event.severity === "critical" ? "faulted" : get().status,
    });
  },

  clearConsequence: () => set({ activeConsequence: null }),

  setSubmissionResult: (result) => {
    if (result) {
      labEventBus.emit("result:submitted", {
        quantityId: result.quantityId,
        percentError: result.percentError,
      });
    }
    set({ lastSubmission: result });
  },

  resetBench: () => {
    const lab = get().activeLab;
    if (!lab) return;
    labEventBus.emit("sim:reset", { labId: lab.id });
    set({
      status: "idle",
      simTime: 0,
      readouts: {},
      activeConsequence: null,
      lastSubmission: null,
      parameters: buildDefaultParams(lab),
    });
  },
}));
