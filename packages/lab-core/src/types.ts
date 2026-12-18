// ==============================================================================
// @sciencekh/lab-core — Core Domain-Agnostic Types
// ==============================================================================

export type LabSubject =
  | "math"
  | "physics"
  | "chemistry"
  | "biology"
  | "earth"
  | "ict";

export type LabMode = "guided" | "free";

export type LabLocale = "km" | "en";

export type LabDifficulty = "beginner" | "intermediate" | "advanced";

export type SimulationStatus = "idle" | "running" | "paused" | "faulted" | "completed";

export interface LocalizedText {
  km: string;
  en: string;
}

export interface LabParameter {
  id: string;
  label: LocalizedText;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  precision?: number;
}

export interface LabMeasuredQuantity {
  id: string;
  label: LocalizedText;
  symbol: string;
  unit: string;
  /** True when the student must read a real scale/instrument rather than getting an auto-printed answer */
  studentMeasured: boolean;
}

export interface LabCheckpoint {
  id: string;
  prompt: LocalizedText;
  hint: LocalizedText;
  /** Key in readouts or parameter state to validate against */
  targetKey?: string;
  expectedRange?: [number, number];
  /** Optional tolerance percentage when student submits a measurement */
  tolerancePercent?: number;
}

export interface LabStep {
  id: string;
  order: number;
  title: LocalizedText;
  instruction: LocalizedText;
  observe: LocalizedText;
  /** Highlights a specific apparatus/instrument on the bench */
  highlightTarget?: string;
  checkpoint?: LabCheckpoint;
}

export interface LabSafetyRule {
  id: string;
  triggerCondition: string;
  severity: "warning" | "critical";
  title: LocalizedText;
  whyHappened: LocalizedText;
  realLabAdvice: LocalizedText;
}

export interface LabConsequenceEvent {
  id: string;
  ruleId: string;
  severity: "warning" | "critical";
  title: LocalizedText;
  whyHappened: LocalizedText;
  realLabAdvice: LocalizedText;
  timestamp: number;
}

export interface LabDefinition {
  id: string;
  slug: string;
  subject: LabSubject;
  gradeRange: [number, number];
  grades: number[];
  title: LocalizedText;
  subtitle: LocalizedText;
  objective: LocalizedText;
  topics: string[];
  tags: {
    km: string[];
    en: string[];
  };
  difficulty: LabDifficulty;
  estimatedMinutes: number;
  prerequisites: LocalizedText[];
  apparatus: Array<{
    id: string;
    name: LocalizedText;
    icon?: string;
  }>;
  parameters: LabParameter[];
  measuredQuantities: LabMeasuredQuantity[];
  steps: LabStep[];
  safetyRules: LabSafetyRule[];
  safetyNotes: LocalizedText[];
  /** True once a dedicated realistic engine + 2.5D scene is implemented; false if legacy fallback */
  isFlagshipReady?: boolean;
  /** Optional legacy lab ID in src/components/features/labs/ for Phase 0-5 transition */
  legacyLabId?: string;
  /** Suggested follow-up experiment IDs */
  tryNextIds?: string[];
}

export interface TrialRecord {
  id: string;
  labId: string;
  timestamp: number;
  parameters: Record<string, number | string>;
  measuredValues: Record<string, number | string>;
  notes?: string;
}

export interface SubmissionResult {
  quantityId: string;
  studentValue: number;
  expectedValue: number;
  percentError: number;
  withinTolerance: boolean;
  submittedAt: number;
}

export interface LabEngineState {
  simTime: number;
  readouts: Record<string, number | string | boolean>;
  visualState: Record<string, unknown>;
}
