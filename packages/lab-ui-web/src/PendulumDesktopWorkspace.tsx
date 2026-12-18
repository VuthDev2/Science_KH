// ==============================================================================
// @sciencekh/lab-ui-web — Three-Pane Desktop Pendulum Workspace (>= 1024px)
// Left (280px): Steps & Apparatus | Center (~60%): 2.5D Bench + Toolbar
// Right (320px): Stopwatch, Parameters, Trials & Submission
// Bottom: Collapsible Autosaved Lab Notebook Drawer
// ==============================================================================

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Plus,
  BookOpen,
  Gauge,
  FileDown,
} from "lucide-react";
import {
  FixedTimestepLoop,
  LAB_UI_STRINGS,
  createConsequenceFromRule,
  evaluateCheckpoint,
  formatLabNumber,
  tText,
  useLabStore,
  type LabLocale,
  type LabMode,
} from "@lab-core/index";
import { labRegistry } from "@lab-content/index";
import { LabLocalRepository, trialsToCsv } from "@lab-storage/index";
import {
  stepPendulumRK4,
  theoreticalExactPeriod,
  type PendulumState,
} from "@lab-engines/physics/src/pendulum";
import { PendulumBenchScene } from "@lab-render/PendulumBenchScene";
import {
  Stopwatch,
  PeriodSubmissionCard,
  ApparatusShelf,
  LabMissionHeader,
} from "@lab-instruments/index";
import { openPrintableLabReport } from "@lab-ui-native/LabReportPdfExport";
import type { BenchSocketItem, HypothesisQuestion } from "@lab-core/game-mechanics";

const PENDULUM_SOCKETS: BenchSocketItem[] = [
  { id: "stand", label: { km: "ជើងទម្រ", en: "Retort Stand" } },
  { id: "protractor", label: { km: "រ៉ាប៉ទ័រ", en: "Protractor" }, requires: ["stand"] },
  { id: "string", label: { km: "ខ្សែ", en: "String" }, requires: ["stand"] },
  { id: "bob", label: { km: "ប៉ោលលោហៈ", en: "Metal Bob" }, requires: ["string"] },
];

const PENDULUM_HYPOTHESIS: HypothesisQuestion = {
  id: "hyp-mass",
  prompt: {
    km: "បើអ្នកបង្កើនម៉ាសប៉ោល m ទ្វេដង តើខួប T នឹងទៅជាយ៉ាងណា?",
    en: "If you double the bob mass m, what happens to the period T?",
  },
  options: [
    { id: "double", label: { km: "កើនឡើង ២ ដង", en: "Doubles" } },
    { id: "same", label: { km: "នៅដដែល", en: "Stays the same" } },
    { id: "halve", label: { km: "ថយចុះពាក់កណ្តាល", en: "Halves" } },
  ],
  correctOptionId: "same",
  explanation: {
    km: "ខួប T = 2π√(L/g) មិនអាស្រ័យលើម៉ាស m ទេ! សាកល្បងផ្លាស់ប្តូរ m លើតុពិសោធន៍ដើម្បីផ្ទៀងផ្ទាត់។",
    en: "Period T = 2π√(L/g) is independent of mass m! Test changing mass on the bench to verify.",
  },
};

export interface PendulumDesktopWorkspaceProps {
  locale: LabLocale;
  initialMode?: LabMode;
}

export function PendulumDesktopWorkspace({
  locale,
  initialMode = "guided",
}: PendulumDesktopWorkspaceProps) {
  const labDef = useMemo(() => labRegistry.getById("phys-pendulum")!, []);
  const repo = useMemo(() => new LabLocalRepository(), []);
  const strings = LAB_UI_STRINGS[locale];
  const isKhmer = locale === "km";

  const {
    mode,
    setMode,
    status,
    setStatus,
    timeScale,
    setTimeScale,
    zoom,
    setZoom,
    parameters,
    setParameter,
    currentStepIndex,
    setStepIndex,
    trials,
    setTrials,
    recordTrial,
    activeConsequence,
    triggerConsequence,
    clearConsequence,
    lastSubmission,
    setSubmissionResult,
    khmerNumerals,
    setKhmerNumerals,
    loadLab,
  } = useLabStore();

  const [notebookOpen, setNotebookOpen] = useState(false);
  const [observations, setObservations] = useState("");
  const [conclusion, setConclusion] = useState("");
  const [copiedCsv, setCopiedCsv] = useState(false);
  const [lastCapturedTime, setLastCapturedTime] = useState<number | null>(null);
  const [placedParts, setPlacedParts] = useState<string[]>(["stand", "protractor", "string", "bob"]);
  const [mysteryMode, setMysteryMode] = useState(false);
  const [mysterySolved, setMysterySolved] = useState(false);
  const [mysteryGuess, setMysteryGuess] = useState<string | null>(null);

  // Live physics state for 60fps canvas rendering
  const [pendulumState, setPendulumState] = useState<PendulumState>({
    thetaRad: (10 * Math.PI) / 180,
    omegaRadS: 0,
    simTime: 0,
    oscillations: 0,
  });
  const [trail, setTrail] = useState<number[]>([]);

  const stateRef = useRef<PendulumState>(pendulumState);
  const paramsRef = useRef(parameters);
  paramsRef.current = parameters;

  // Initialize store & load autosaved notebook data
  useEffect(() => {
    loadLab(labDef, initialMode);
    setTrials(repo.getTrials(labDef.id));
    setObservations(repo.getObservations(labDef.id));
    setConclusion(repo.getConclusion(labDef.id));
    const prefs = repo.getPreferences();
    setKhmerNumerals(prefs.khmerNumerals);
  }, [labDef, initialMode, loadLab, repo, setTrials, setKhmerNumerals]);

  // Autosave trials when updated
  useEffect(() => {
    if (trials.length > 0) {
      repo.saveTrials(labDef.id, trials);
    }
  }, [trials, labDef.id, repo]);

  const lengthM = parameters.lengthM ?? 1.0;
  const massKg = parameters.massKg ?? 0.1;
  const angleDeg = parameters.angleDeg ?? 10;
  const gravity = parameters.gravity ?? 9.81;
  const damping = parameters.damping ?? 0.02;

  // Reset initial angle whenever user adjusts angleDeg while idle
  useEffect(() => {
    if (status === "idle") {
      const next: PendulumState = {
        thetaRad: (angleDeg * Math.PI) / 180,
        omegaRadS: 0,
        simTime: 0,
        oscillations: 0,
      };
      stateRef.current = next;
      setPendulumState(next);
      setTrail([]);
    }
  }, [angleDeg, status]);

  // Safety rule: extreme angle warning (> 60 deg)
  useEffect(() => {
    const extremeRule = labDef.safetyRules.find((r) => r.id === "pend-extreme-angle");
    if (!extremeRule) return;
    if (angleDeg > 60) {
      if (!activeConsequence || activeConsequence.ruleId !== extremeRule.id) {
        triggerConsequence(createConsequenceFromRule(extremeRule));
      }
    } else if (activeConsequence?.ruleId === extremeRule.id) {
      clearConsequence();
    }
  }, [angleDeg, labDef.safetyRules, activeConsequence, triggerConsequence, clearConsequence]);

  // Fixed-timestep simulation loop
  const loopRef = useRef<FixedTimestepLoop | null>(null);
  useEffect(() => {
    const loop = new FixedTimestepLoop({
      fixedDt: 1 / 120,
      timeScale,
      onStep: (dt) => {
        const p = paramsRef.current;
        stateRef.current = stepPendulumRK4(
          stateRef.current,
          {
            lengthM: p.lengthM ?? 1.0,
            massKg: p.massKg ?? 0.1,
            gravity: p.gravity ?? 9.81,
            damping: p.damping ?? 0.02,
          },
          dt,
        );
      },
      onRender: () => {
        const snap = stateRef.current;
        setPendulumState(snap);
        setTrail((prev) => [...prev.slice(-14), snap.thetaRad]);
      },
    });
    loopRef.current = loop;
    return () => loop.pause();
  }, []);

  useEffect(() => {
    loopRef.current?.setTimeScale(timeScale);
  }, [timeScale]);

  const handlePlayPause = () => {
    if (status === "running") {
      loopRef.current?.pause();
      setStatus("paused");
    } else {
      loopRef.current?.start();
      setStatus("running");
    }
  };

  const handleReset = () => {
    loopRef.current?.reset();
    setStatus("idle");
    const initial: PendulumState = {
      thetaRad: (angleDeg * Math.PI) / 180,
      omegaRadS: 0,
      simTime: 0,
      oscillations: 0,
    };
    stateRef.current = initial;
    setPendulumState(initial);
    setTrail([]);
    setSubmissionResult(null);
  };

  const handleResetBench = () => {
    setParameter("angleDeg", 10);
    setParameter("lengthM", 1.0);
    clearConsequence();
    handleReset();
  };

  const activeStep = labDef.steps[currentStepIndex];
  const checkpointPassed = activeStep?.checkpoint
    ? evaluateCheckpoint(activeStep.checkpoint, {}, parameters)
    : true;
  const expectedPeriod = theoreticalExactPeriod(lengthM, gravity, angleDeg);

  const handleRecordTrial = () => {
    const measuredT =
      lastCapturedTime !== null
        ? Number((lastCapturedTime / Math.max(1, pendulumState.oscillations || 10)).toFixed(3))
        : Number(pendulumState.simTime.toFixed(2));
    recordTrial({
      measuredT,
      oscillations: pendulumState.oscillations,
      stopwatchS: lastCapturedTime ?? 0,
    });
  };

  const handleCopyCsv = async () => {
    const csv = trialsToCsv(trials);
    if (!csv) return;
    try {
      await navigator.clipboard.writeText(csv);
      setCopiedCsv(true);
      setTimeout(() => setCopiedCsv(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-3 text-slate-900 dark:text-slate-100">
      {/* ── Game Mission Header (3 Stars, Predict Hypothesis, Mystery Gravity) ── */}
      <LabMissionHeader
        stars={{
          assembled: placedParts.length === PENDULUM_SOCKETS.length,
          verified: Boolean(lastSubmission?.withinTolerance),
          mysterySolved,
        }}
        hypothesis={PENDULUM_HYPOTHESIS}
        locale={locale}
        mysteryActive={mysteryMode}
        mysteryLabel={isKhmer ? "ភពអាថ៌កំបាំង (រក g)" : "Mystery Planet (Find g)"}
        onToggleMystery={() => {
          const next = !mysteryMode;
          setMysteryMode(next);
          setMysteryGuess(null);
          setParameter("gravity", next ? 3.72 : 9.81);
          handleReset();
        }}
      />

      {mysteryMode && (
        <div className="rounded-xl border border-violet-300 bg-violet-50 dark:bg-violet-950/30 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-violet-900 dark:text-violet-200">
            {isKhmer
              ? "បេសកកម្មអាថ៌កំបាំង៖ វាស់ខួប T រួចគណនា g ដើម្បីទាយថាប៉ោលកំពុងយោលនៅភពណា?"
              : "Mystery Challenge: Measure period T, compute g = 4π²L/T², and identify which planet this is!"}
          </span>
          <div className="flex items-center gap-1.5">
            {[
              { id: "moon", label: isKhmer ? "ព្រះច័ន្ទ (1.62)" : "Moon" },
              { id: "mars", label: isKhmer ? "ភពអង្គារ (3.72)" : "Mars" },
              { id: "earth", label: isKhmer ? "ផែនដី (9.81)" : "Earth" },
            ].map((pl) => (
              <button
                key={pl.id}
                type="button"
                onClick={() => {
                  setMysteryGuess(pl.id);
                  if (pl.id === "mars") setMysterySolved(true);
                }}
                className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${
                  mysteryGuess === pl.id
                    ? pl.id === "mars"
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-red-600 text-white border-red-600"
                    : "bg-white border-violet-200 text-violet-900"
                }`}
              >
                {pl.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Three-Pane Desktop Lab Workspace ── */}
      <div className="grid grid-cols-[280px_minmax(0,1fr)_320px] gap-4 items-start">
        {/* LEFT PANE (280px): Mode, Steps & Apparatus Tray */}
        <aside className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-4">
          {/* Guided vs Free Mode Switch */}
          <div className="grid grid-cols-2 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {(["guided", "free"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`py-1.5 rounded-md text-xs font-bold transition cursor-pointer ${
                  mode === m
                    ? "bg-white dark:bg-slate-700 text-[#0F766E] dark:text-teal-300 shadow-2xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {m === "guided" ? strings.guidedMode : strings.freeMode}
              </button>
            ))}
          </div>

          {mode === "guided" ? (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {strings.steps}
                </span>
                <span className="text-xs font-mono font-bold text-[#0F766E]">
                  {currentStepIndex + 1}/{labDef.steps.length}
                </span>
              </div>

              <div className="space-y-2">
                {labDef.steps.map((step, idx) => {
                  const isCurrent = idx === currentStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setStepIndex(idx)}
                      className={`w-full text-left rounded-xl p-2.5 border transition cursor-pointer ${
                        isCurrent
                          ? "border-[#0F766E] bg-teal-50/70 dark:bg-teal-950/30"
                          : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">
                        {step.order}. {tText(step.title, locale)}
                      </div>
                      {isCurrent && (
                        <div className="mt-1.5 space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          <p>{tText(step.instruction, locale)}</p>
                          <p className="text-[#0F766E] dark:text-teal-400 font-medium">
                            {tText(step.observe, locale)}
                          </p>
                          {step.checkpoint && (
                            <div
                              className={`px-2 py-1 rounded-md text-[11px] font-semibold ${
                                checkpointPassed
                                  ? "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300"
                                  : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                              }`}
                            >
                              {checkpointPassed ? "✓ " : "• "}
                              {tText(step.checkpoint.prompt, locale)}
                            </div>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {isKhmer
                ? "អ្នកកំពុងស្ថិតក្នុងរបៀបរុករកសេរី។ សាកល្បងផ្លាស់ប្តូរប្រវែង មុំ ទំនាញ និងកម្លាំងទប់ខ្យល់ដោយសេរី!"
                : "Free Explore mode active. Experiment with any string length, release angle, gravity, or air damping."}
            </div>
          )}

          {/* Apparatus Shelf (Drag & Drop or Tap to Place) */}
          <ApparatusShelf
            items={PENDULUM_SOCKETS}
            placedIds={placedParts}
            onPlaceItem={(id) =>
              setPlacedParts((prev) => (prev.includes(id) ? prev : [...prev, id]))
            }
            onQuickAssembleAll={() =>
              setPlacedParts(PENDULUM_SOCKETS.map((s) => s.id))
            }
            locale={locale}
          />
          <button
            type="button"
            onClick={() => {
              loopRef.current?.reset();
              setStatus("idle");
              setPlacedParts([]);
            }}
            className="w-full text-[11px] font-semibold text-slate-500 hover:text-slate-800 underline cursor-pointer"
          >
            {isKhmer ? "រុះរើសម្ភារដើម្បីដំឡើងសាជាថ្មី" : "Clear bench & assemble from scratch"}
          </button>
        </aside>

        {/* CENTER PANE (~60%): Realistic 2.5D Bench Canvas & Toolbar */}
        <section className="space-y-3 min-w-0">
          {/* Bench Control Toolbar */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayPause}
                className="min-h-[44px] px-4 rounded-lg bg-[#0F766E] hover:bg-[#0D655E] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
              >
                {status === "running" ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>{strings.pause}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{strings.play}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{strings.reset}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {/* Slow-motion selector */}
              <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-50 dark:bg-slate-800">
                {[0.25, 0.5, 1].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setTimeScale(s)}
                    className={`px-2 py-1 rounded-md text-[11px] font-mono font-bold cursor-pointer ${
                      timeScale === s
                        ? "bg-white dark:bg-slate-700 text-[#0F766E] shadow-2xs"
                        : "text-slate-500"
                    }`}
                  >
                    {s}×
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setZoom(zoom - 0.15)}
                aria-label={strings.zoomOut}
                className="min-h-[36px] min-w-[36px] grid place-items-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(zoom + 0.15)}
                aria-label={strings.zoomIn}
                className="min-h-[36px] min-w-[36px] grid place-items-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !khmerNumerals;
                  setKhmerNumerals(next);
                  repo.savePreferences({ khmerNumerals: next });
                }}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                  khmerNumerals
                    ? "bg-teal-50 border-[#0F766E] text-[#0F766E]"
                    : "border-slate-200 text-slate-500"
                }`}
              >
                {strings.khmerNumerals}
              </button>
            </div>
          </div>

          {/* Safety Consequence Banner */}
          {activeConsequence && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/50 p-3.5 text-xs space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{tText(activeConsequence.title, locale)}</span>
                </div>
                <button
                  type="button"
                  onClick={handleResetBench}
                  className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold cursor-pointer"
                >
                  {strings.resetBench}
                </button>
              </div>
              <p className="text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
                <strong>{strings.whyHappened}</strong>{" "}
                {tText(activeConsequence.whyHappened, locale)}
              </p>
              <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
                <strong>{strings.inRealLab}</strong>{" "}
                {tText(activeConsequence.realLabAdvice, locale)}
              </p>
            </div>
          )}

          {/* 2.5D Interactive Game Bench Canvas */}
          <PendulumBenchScene
            thetaRad={pendulumState.thetaRad}
            lengthM={lengthM}
            massKg={massKg}
            releaseAngleDeg={angleDeg}
            zoom={zoom}
            highlightTarget={activeStep?.highlightTarget}
            locale={locale}
            khmerNumerals={khmerNumerals}
            trailAngles={trail}
            placedParts={placedParts}
            onDropPart={(id) =>
              setPlacedParts((prev) => (prev.includes(id) ? prev : [...prev, id]))
            }
            onPullAngleChange={(deg) => {
              loopRef.current?.pause();
              setStatus("idle");
              setParameter("angleDeg", deg);
              const pulled: PendulumState = {
                thetaRad: (deg * Math.PI) / 180,
                omegaRadS: 0,
                simTime: 0,
                oscillations: 0,
              };
              stateRef.current = pulled;
              setPendulumState(pulled);
            }}
            onReleaseBob={() => {
              if (placedParts.includes("bob")) {
                loopRef.current?.start();
                setStatus("running");
              }
            }}
          />
        </section>

        {/* RIGHT PANE (320px): Instruments, Parameters, Live Readouts & Submission */}
        <aside className="space-y-3">
          {/* Realistic Stopwatch */}
          <Stopwatch
            simTime={pendulumState.simTime}
            locale={locale}
            khmerNumerals={khmerNumerals}
            highlighted={activeStep?.highlightTarget === "stopwatch"}
            onCaptureTime={(t) => setLastCapturedTime(t)}
          />

          {/* Live Oscillation Counter + Record Trial */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4 text-[#0F766E]" />
              <div>
                <div className="text-[11px] text-slate-500">
                  {isKhmer ? "ចំនួនលំយោលពេញ" : "Oscillations"}
                </div>
                <div className="text-base font-mono font-bold">
                  {formatLabNumber(pendulumState.oscillations, { decimals: 0, khmerNumerals })}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRecordTrial}
              className="min-h-[40px] px-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isKhmer ? "កត់ត្រា" : "Record"}</span>
            </button>
          </div>

          {/* Parameter Sliders */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-3">
            {labDef.parameters.map((param) => {
              const val = parameters[param.id] ?? param.defaultValue;
              return (
                <div key={param.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor={`param-${param.id}`} className="font-semibold text-slate-700 dark:text-slate-200">
                      {tText(param.label, locale)}
                    </label>
                    <span className="font-mono font-bold text-[#0F766E]">
                      {formatLabNumber(val, { decimals: param.precision ?? 2, khmerNumerals })}{" "}
                      {param.unit}
                    </span>
                  </div>
                  <input
                    id={`param-${param.id}`}
                    type="range"
                    min={param.min}
                    max={param.max}
                    step={param.step}
                    value={val}
                    onChange={(e) => setParameter(param.id, parseFloat(e.target.value))}
                    className="w-full accent-[#0F766E] cursor-pointer"
                  />
                </div>
              );
            })}
          </div>

          {/* Student Measurement Submission (reveals error ONLY after submit) */}
          <PeriodSubmissionCard
            quantityId="periodS"
            label={isKhmer ? "ខួប T" : "Period T"}
            unit="s"
            expectedValue={expectedPeriod}
            tolerancePercent={5}
            locale={locale}
            khmerNumerals={khmerNumerals}
            lastSubmission={lastSubmission}
            onSubmit={(res) => {
              setSubmissionResult(res);
              repo.upsertProgress({
                labId: labDef.id,
                completed: res.withinTolerance,
                lastVisitedAt: Date.now(),
                lastMode: mode,
                bestPercentError: res.percentError,
              });
            }}
          />
        </aside>
      </div>

      {/* ── Bottom Collapsible Notebook Drawer ── */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <button
          type="button"
          onClick={() => setNotebookOpen((v) => !v)}
          className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#0F766E]" />
            <span>
              {strings.notebook} ({trials.length})
            </span>
          </span>
          {notebookOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {notebookOpen && (
          <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                {isKhmer ? "តារាងទិន្នន័យសាកល្បង" : "Recorded Trials"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCsv}
                  disabled={trials.length === 0}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                >
                  {copiedCsv ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{strings.copyCsv}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openPrintableLabReport({
                      lab: labDef,
                      locale,
                      studentName: isKhmer ? "សិស្សពិសោធន៍" : "Student Scientist",
                      grade: 12,
                      trials,
                      observations,
                      conclusion,
                    })
                  }
                  className="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>{strings.exportPdf}</span>
                </button>
              </div>
            </div>

            {trials.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500">
                      <th className="py-1.5 pr-3">L (m)</th>
                      <th className="py-1.5 pr-3">θ₀ (°)</th>
                      <th className="py-1.5 pr-3">Osc</th>
                      <th className="py-1.5 pr-3">T (s)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trials.map((t) => (
                      <tr key={t.id} className="border-b border-slate-100 dark:border-slate-800 font-mono">
                        <td className="py-1.5 pr-3">{t.parameters.lengthM}</td>
                        <td className="py-1.5 pr-3">{t.parameters.angleDeg}</td>
                        <td className="py-1.5 pr-3">{t.measuredValues.oscillations}</td>
                        <td className="py-1.5 pr-3">{t.measuredValues.measuredT}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <textarea
                value={observations}
                onChange={(e) => {
                  setObservations(e.target.value);
                  repo.saveObservations(labDef.id, e.target.value);
                }}
                rows={2}
                placeholder={isKhmer ? "កំណត់ត្រាសង្កេត..." : "Observations..."}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-xs"
              />
              <textarea
                value={conclusion}
                onChange={(e) => {
                  setConclusion(e.target.value);
                  repo.saveConclusion(labDef.id, e.target.value);
                }}
                rows={2}
                placeholder={isKhmer ? "សេចក្តីសន្និដ្ឋាន..." : "Conclusion..."}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-xs"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
