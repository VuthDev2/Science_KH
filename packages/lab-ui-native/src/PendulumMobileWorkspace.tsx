// ==============================================================================
// @sciencekh/lab-ui-native — Mobile & Capacitor Pendulum Workspace
// Top 50-55% bench (landscape full bench), pinch-to-zoom, horizontal parameter
// strip, and expandable sheet with Steps | Data | Graph | Notebook tabs.
// ==============================================================================

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  AlertTriangle,
  ChevronUp,
  ChevronDown,
  Copy,
  Check,
  FileDown,
  Plus,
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
import { Stopwatch, PeriodSubmissionCard } from "@lab-instruments/index";
import { openPrintableLabReport } from "./LabReportPdfExport";

type MobileSheetTab = "steps" | "data" | "graph" | "notebook";

export interface PendulumMobileWorkspaceProps {
  locale: LabLocale;
  initialMode?: LabMode;
  studentName?: string;
  studentGrade?: number;
}

export function PendulumMobileWorkspace({
  locale,
  initialMode = "guided",
  studentName = "Student",
  studentGrade = 12,
}: PendulumMobileWorkspaceProps) {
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

  const [sheetTab, setSheetTab] = useState<MobileSheetTab>("steps");
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const [selectedParamId, setSelectedParamId] = useState("lengthM");
  const [observations, setObservations] = useState("");
  const [conclusion, setConclusion] = useState("");
  const [copiedCsv, setCopiedCsv] = useState(false);
  const [lastCapturedTime, setLastCapturedTime] = useState<number | null>(null);

  const [pendulumState, setPendulumState] = useState<PendulumState>({
    thetaRad: (10 * Math.PI) / 180,
    omegaRadS: 0,
    simTime: 0,
    oscillations: 0,
  });
  const [trail, setTrail] = useState<number[]>([]);
  const [angleSeries, setAngleSeries] = useState<Array<{ t: number; deg: number }>>([]);

  const stateRef = useRef<PendulumState>(pendulumState);
  const paramsRef = useRef(parameters);
  paramsRef.current = parameters;
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartZoomRef = useRef<number>(1);

  useEffect(() => {
    loadLab(labDef, initialMode);
    setTrials(repo.getTrials(labDef.id));
    setObservations(repo.getObservations(labDef.id));
    setConclusion(repo.getConclusion(labDef.id));
    setKhmerNumerals(repo.getPreferences().khmerNumerals);
  }, [labDef, initialMode, loadLab, repo, setTrials, setKhmerNumerals]);

  useEffect(() => {
    if (trials.length > 0) repo.saveTrials(labDef.id, trials);
  }, [trials, labDef.id, repo]);

  const lengthM = parameters.lengthM ?? 1.0;
  const massKg = parameters.massKg ?? 0.1;
  const angleDeg = parameters.angleDeg ?? 10;
  const gravity = parameters.gravity ?? 9.81;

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
      setAngleSeries([]);
    }
  }, [angleDeg, status]);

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
        setTrail((prev) => [...prev.slice(-12), snap.thetaRad]);
        setAngleSeries((prev) => [
          ...prev.slice(-60),
          { t: snap.simTime, deg: (snap.thetaRad * 180) / Math.PI },
        ]);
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
    setAngleSeries([]);
    setSubmissionResult(null);
  };

  const handleResetBench = () => {
    setParameter("angleDeg", 10);
    setParameter("lengthM", 1.0);
    clearConsequence();
    handleReset();
  };

  // Pinch-to-zoom handlers on bench
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDistRef.current = Math.hypot(dx, dy);
      pinchStartZoomRef.current = zoom;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDistRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / pinchStartDistRef.current;
      setZoom(pinchStartZoomRef.current * ratio);
    }
  };

  const handleTouchEnd = () => {
    pinchStartDistRef.current = null;
  };

  const activeParam =
    labDef.parameters.find((p) => p.id === selectedParamId) ?? labDef.parameters[0];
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
    } catch {}
  };

  const cycleSlowMo = () => {
    const next = timeScale === 1 ? 0.5 : timeScale === 0.5 ? 0.25 : 1;
    setTimeScale(next);
  };

  return (
    <div className="space-y-3 pb-32 text-slate-900 dark:text-slate-100">
      {/* ── Top 50-55% Realistic Bench (Landscape = Full Bench) ── */}
      <div
        className="relative h-[48dvh] min-h-[280px] landscape:h-[78dvh]"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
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
            loopRef.current?.start();
            setStatus("running");
          }}
        />

        {/* One-handed Floating Bench Toolbar (bottom-right of bench, >=44px targets) */}
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 bg-white/95 backdrop-blur-xs p-1 rounded-xl border border-slate-200 shadow-sm">
          <button
            type="button"
            onClick={handlePlayPause}
            aria-label={status === "running" ? strings.pause : strings.play}
            className="min-w-[44px] min-h-[44px] px-3 rounded-lg bg-[#0F766E] text-white text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
          >
            {status === "running" ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={cycleSlowMo}
            className="min-w-[44px] min-h-[44px] px-2 rounded-lg bg-slate-100 text-slate-800 text-xs font-mono font-bold cursor-pointer"
            aria-label={strings.slowMotion}
          >
            {timeScale}×
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label={strings.reset}
            className="min-w-[44px] min-h-[44px] grid place-items-center rounded-lg bg-slate-100 text-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Safety Consequence Banner */}
      {activeConsequence && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/50 p-3 text-xs space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-amber-900 dark:text-amber-200 inline-flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              {tText(activeConsequence.title, locale)}
            </span>
            <button
              type="button"
              onClick={handleResetBench}
              className="min-h-[36px] px-2.5 rounded-lg bg-amber-600 text-white font-bold cursor-pointer"
            >
              {strings.resetBench}
            </button>
          </div>
          <p className="text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
            {tText(activeConsequence.whyHappened, locale)}
          </p>
        </div>
      )}

      {/* ── Horizontal Parameter Strip (tap to select, slide to adjust) ── */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {labDef.parameters.map((p) => {
            const active = p.id === activeParam.id;
            const val = parameters[p.id] ?? p.defaultValue;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedParamId(p.id)}
                className={`min-h-[44px] px-3 rounded-lg text-xs font-bold shrink-0 border transition cursor-pointer ${
                  active
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
                }`}
              >
                {tText(p.label, locale)}:{" "}
                <span className="font-mono">
                  {formatLabNumber(val, { decimals: p.precision ?? 2, khmerNumerals })}
                  {p.unit}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <input
            type="range"
            min={activeParam.min}
            max={activeParam.max}
            step={activeParam.step}
            value={parameters[activeParam.id] ?? activeParam.defaultValue}
            onChange={(e) => setParameter(activeParam.id, parseFloat(e.target.value))}
            aria-label={tText(activeParam.label, locale)}
            className="w-full h-2 accent-[#0F766E]"
          />
        </div>
      </div>

      {/* ── Draggable/Expandable Sheet: Steps | Data | Graph | Notebook ── */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        {/* Sheet Header + Expand Handle */}
        <div className="flex items-center justify-between px-2 pt-2 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1 flex-1 overflow-x-auto no-scrollbar">
            {(
              [
                { id: "steps", label: strings.steps },
                { id: "data", label: strings.data },
                { id: "graph", label: strings.graph },
                { id: "notebook", label: `${strings.notebook} (${trials.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSheetTab(tab.id)}
                className={`min-h-[44px] px-3 text-xs font-bold border-b-2 transition cursor-pointer shrink-0 ${
                  sheetTab === tab.id
                    ? "border-[#0F766E] text-[#0F766E]"
                    : "border-transparent text-slate-500"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSheetExpanded((v) => !v)}
            aria-label={sheetExpanded ? "Collapse" : "Expand"}
            className="min-w-[44px] min-h-[44px] grid place-items-center text-slate-500 cursor-pointer"
          >
            {sheetExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
        </div>

        {/* Sheet Body */}
        <div className={`p-3.5 space-y-3 ${sheetExpanded ? "max-h-[65dvh] overflow-y-auto" : ""}`}>
          {sheetTab === "steps" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                {(["guided", "free"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`min-h-[38px] rounded-md text-xs font-bold cursor-pointer ${
                      mode === m
                        ? "bg-white dark:bg-slate-700 text-[#0F766E]"
                        : "text-slate-500"
                    }`}
                  >
                    {m === "guided" ? strings.guidedMode : strings.freeMode}
                  </button>
                ))}
              </div>

              {mode === "guided" && activeStep && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0F766E]">
                      {activeStep.order}/{labDef.steps.length}: {tText(activeStep.title, locale)}
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        disabled={currentStepIndex === 0}
                        onClick={() => setStepIndex(currentStepIndex - 1)}
                        className="min-w-[36px] min-h-[36px] rounded-lg border border-slate-200 text-xs font-bold disabled:opacity-40 cursor-pointer"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        disabled={currentStepIndex === labDef.steps.length - 1}
                        onClick={() => setStepIndex(currentStepIndex + 1)}
                        className="min-w-[36px] min-h-[36px] rounded-lg border border-slate-200 text-xs font-bold disabled:opacity-40 cursor-pointer"
                      >
                        ›
                      </button>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {tText(activeStep.instruction, locale)}
                  </p>
                  {activeStep.checkpoint && (
                    <div
                      className={`px-3 py-2 rounded-lg text-xs font-semibold ${
                        checkpointPassed
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {checkpointPassed ? "✓ " : "• "}
                      {tText(activeStep.checkpoint.prompt, locale)}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {sheetTab === "data" && (
            <div className="space-y-3">
              <Stopwatch
                simTime={pendulumState.simTime}
                locale={locale}
                khmerNumerals={khmerNumerals}
                onCaptureTime={(t) => setLastCapturedTime(t)}
              />

              <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-xs">
                  <span className="text-slate-500">{isKhmer ? "លំយោល៖ " : "Oscillations: "}</span>
                  <strong className="font-mono text-sm">
                    {formatLabNumber(pendulumState.oscillations, { decimals: 0, khmerNumerals })}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={handleRecordTrial}
                  className="min-h-[44px] px-4 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isKhmer ? "កត់ត្រា" : "Record"}</span>
                </button>
              </div>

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
            </div>
          )}

          {sheetTab === "graph" && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {isKhmer ? "ក្រាបមុំ θ(t)" : "Live Angle θ(t)"}
              </div>
              <svg viewBox="0 0 320 130" className="w-full h-32 rounded-lg border border-slate-200 bg-slate-50">
                <line x1="20" y1="65" x2="308" y2="65" stroke="#CBD5E1" strokeWidth="1" />
                {angleSeries.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#0F766E"
                    strokeWidth="2"
                    points={angleSeries
                      .map((pt, i) => {
                        const x = 20 + (i / Math.max(1, angleSeries.length - 1)) * 288;
                        const y = 65 - Math.max(-55, Math.min(55, pt.deg * 0.8));
                        return `${x.toFixed(1)},${y.toFixed(1)}`;
                      })
                      .join(" ")}
                  />
                )}
              </svg>
            </div>
          )}

          {sheetTab === "notebook" && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyCsv}
                  disabled={trials.length === 0}
                  className="min-h-[44px] px-3 rounded-lg border border-slate-200 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                >
                  {copiedCsv ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  <span>{strings.copyCsv}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openPrintableLabReport({
                      lab: labDef,
                      locale,
                      studentName,
                      grade: studentGrade,
                      trials,
                      observations,
                      conclusion,
                    })
                  }
                  className="min-h-[44px] px-3 rounded-lg bg-[#0F766E] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>{strings.exportPdf}</span>
                </button>
              </div>

              <textarea
                value={observations}
                onChange={(e) => {
                  setObservations(e.target.value);
                  repo.saveObservations(labDef.id, e.target.value);
                }}
                rows={2}
                placeholder={isKhmer ? "កំណត់ត្រាសង្កេត..." : "Observations..."}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-sm"
              />
              <textarea
                value={conclusion}
                onChange={(e) => {
                  setConclusion(e.target.value);
                  repo.saveConclusion(labDef.id, e.target.value);
                }}
                rows={2}
                placeholder={isKhmer ? "សេចក្តីសន្និដ្ឋាន..." : "Conclusion..."}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-sm"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
