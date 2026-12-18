// ==============================================================================
// ScienceKH — Acid-Base pH Titration Virtual Laboratory
// Senior educational chemistry architecture: 67/33 workspace, realistic laboratory
// glassware, live 51-point sigmoidal pH titration curve, separated live telemetry,
// and complete stoichiometric equivalence vs. indicator endpoint distinction.
// ==============================================================================

import { useState, useMemo, useEffect, lazy, Suspense } from "react";
import {
  RotateCcw,
  Info,
  Droplet,
  FlaskConical,
  Activity,
  Plus,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Box,
  Layers,
} from "lucide-react";
import katex from "katex";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess, triggerHapticSelection } from "@/lib/native-mobile";
import { cn, cleanLatexMathString } from "@/lib/utils";
import {
  calculateTitration,
  type IndicatorType,
  type AcidType,
  type BaseType,
} from "@/lib/labs/titration-engine";
import { VIRTUAL_LABS_METADATA, type LabMode, type LabNotebookTrial } from "./lab-models";
import { GuidedStepViewer } from "./guided-step-viewer";
import { LabNotebook } from "./lab-notebook";

const Titration3DScene = lazy(() =>
  import("./titration-3d-scene").then((m) => ({ default: m.Titration3DScene }))
);

interface TitrationLabProps {
  isKhmer?: boolean;
  mode: LabMode;
  trials: LabNotebookTrial[];
  onAddTrial: (trial: Omit<LabNotebookTrial, "id" | "timestamp">) => void;
  onDeleteTrial: (id: string) => void;
  onClearTrials: () => void;
  studentConclusion: string;
  onConclusionChange: (text: string) => void;
  onOpenReport: () => void;
  initialConfig?: Record<string, string | number>;
}

function KatexMath({
  math,
  className,
  displayMode = false,
}: {
  math: string;
  className?: string;
  displayMode?: boolean;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(cleanLatexMathString(math), {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return null;
    }
  }, [math, displayMode]);

  if (!html) return <span className={className}>{math}</span>;
  return (
    <span
      className={cn("katex-inline inline-block", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function TitrationLab({
  isKhmer = true,
  mode,
  trials,
  onAddTrial,
  onDeleteTrial,
  onClearTrials,
  studentConclusion,
  onConclusionChange,
  onOpenReport,
  initialConfig,
}: TitrationLabProps) {
  const meta = VIRTUAL_LABS_METADATA["lab-ph-titration"];

  // --- Titration State ---
  const [acidType] = useState<AcidType>("HCl");
  const [baseType] = useState<BaseType>("NaOH");
  const [volAcid] = useState<number>(25.0); // 25.0 mL
  const [concAcid] = useState<number>(0.1); // 0.10 M
  const [concBase] = useState<number>(0.1); // 0.10 M
  const [volBase, setVolBase] = useState<number>(Number(initialConfig?.volBase) || 0); // 0 to 50 mL added
  const [indicator, setIndicator] = useState<IndicatorType>((initialConfig?.indicator as IndicatorType) || "phenolphthalein");
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isDropping, setIsDropping] = useState<boolean>(false);
  const [isContinuousDrip, setIsContinuousDrip] = useState<boolean>(false);
  const [isStirring, setIsStirring] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");
  const [isClient, setIsClient] = useState<boolean>(false);
  const [expandedAnalysis, setExpandedAnalysis] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isContinuousDrip) return;
    if (volBase >= 50) {
      setIsContinuousDrip(false);
      return;
    }
    const timer = window.setInterval(() => {
      setVolBase((prev) => {
        const next = +(prev + 0.2).toFixed(2);
        if (next >= 50) {
          setIsContinuousDrip(false);
          return 50.0;
        }
        return next;
      });
    }, 220);
    return () => window.clearInterval(timer);
  }, [isContinuousDrip, volBase]);

  // Calculation Engine
  const calculation = useMemo(() => {
    return calculateTitration({
      acidType,
      baseType,
      volAcidMl: volAcid,
      concAcidM: concAcid,
      concBaseM: concBase,
      volBaseAddedMl: volBase,
      indicator,
    });
  }, [acidType, baseType, volAcid, concAcid, concBase, volBase, indicator]);

  const {
    initialPH,
    currentPH,
    equivalenceVolMl,
    equivalencePH,
    totalSolutionVolMl,
    hConcentrationM,
    ohConcentrationM,
    region,
    regionDescriptionKm,
    regionDescriptionEn,
    indicatorColorRgba,
    isEndpointReached,
    isEquivalenceReached,
    curvePoints,
  } = calculation;

  // Add Titrant in controlled batches
  const addTitrant = (amount: number) => {
    sounds.playPop();
    triggerHapticSelection();
    setIsDropping(true);
    setTimeout(() => setIsDropping(false), 450);

    setVolBase((prev) => {
      const next = +(prev + amount).toFixed(2);
      return Math.min(50.0, Math.max(0, next));
    });
  };

  const resetTitration = () => {
    sounds.playPop();
    triggerHapticSelection();
    setIsContinuousDrip(false);
    setVolBase(0);
  };

  // Preset scenarios
  const applyPresetScenario = (scenario: "initial" | "pre_equiv" | "equiv" | "post_equiv") => {
    sounds.playPop();
    triggerHapticSelection();
    switch (scenario) {
      case "initial":
        setVolBase(0);
        break;
      case "pre_equiv":
        setVolBase(15.0);
        break;
      case "equiv":
        setVolBase(25.0);
        break;
      case "post_equiv":
        setVolBase(35.0);
        break;
    }
  };

  // Record to Lab Notebook
  const handleRecordTrial = () => {
    sounds.playCorrect(1);
    triggerHapticSuccess();
    onAddTrial({
      labId: "lab-ph-titration",
      parameters: {
        "V_Base Added (mL)": +volBase.toFixed(1),
        "Indicator": indicator === "phenolphthalein" ? "Phenolphthalein" : "Bromothymol Blue",
        "V_Acid Initial (mL)": volAcid,
      },
      measurements: {
        "pH": +currentPH.toFixed(2),
        "[H+] (M)": hConcentrationM.toExponential(2),
        "[OH-] (M)": ohConcentrationM.toExponential(2),
        "Region": region,
        "Color": isEndpointReached ? "Endpoint Reached" : "Initial Color",
      },
      notes: isKhmer ? regionDescriptionKm : regionDescriptionEn,
    });
  };

  // SVG Curve Coordinate Mapping
  const curveW = 440;
  const curveH = 220;
  const padLeft = 40;
  const padBottom = 30;
  const padTop = 15;
  const padRight = 15;

  const plotW = curveW - padLeft - padRight;
  const plotH = curveH - padBottom - padTop;

  const toSvgX = (v: number) => padLeft + (v / 50) * plotW;
  const toSvgY = (ph: number) => padTop + ((14 - ph) / 14) * plotH;

  const pathD = useMemo(() => {
    if (!curvePoints || curvePoints.length === 0) return "";
    return curvePoints
      .map((p, idx) => `${idx === 0 ? "M" : "L"} ${toSvgX(p.volBaseMl)} ${toSvgY(p.pH)}`)
      .join(" ");
  }, [curvePoints]);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* ================================================================== */}
      {/* 1. PROFESSIONAL TWO-COLUMN WORKSPACE: 67% LEFT | 33% RIGHT         */}
      {/* ================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full">
        {/* ============================================================== */}
        {/* SIMULATION CANVAS (Order 1 Mobile, 8 Cols Left Desktop)        */}
        {/* ============================================================== */}
        <div className="order-1 lg:col-span-8 lg:row-start-1 flex flex-col gap-4">
          <div className="relative w-full rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden p-4 sm:p-6 text-white space-y-5">
            {/* Top Workspace Bar: Status & Telemetry */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "w-2.5 h-2.5 rounded-full animate-pulse",
                    isEquivalenceReached
                      ? "bg-emerald-400"
                      : isEndpointReached
                      ? "bg-pink-400"
                      : "bg-blue-400"
                  )}
                />
                <span className="text-xs font-bold text-slate-300">
                  {isKhmer ? "ស្ថានភាពគីមី៖" : "Chemical State:"}{" "}
                  <strong
                    className={cn(
                      "font-mono text-xs sm:text-sm",
                      isEquivalenceReached
                        ? "text-emerald-400"
                        : currentPH < 7
                        ? "text-rose-400"
                        : "text-blue-400"
                    )}
                  >
                    {isKhmer ? regionDescriptionKm : regionDescriptionEn}
                  </strong>
                </span>
              </div>

              {/* Equivalence Milestone Indicator & 3D/2D Toggle */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="text-slate-400">V_eq = 25.0 mL</span>
                <span className="text-slate-600">|</span>
                <span className="text-emerald-400 font-bold">pH_eq = 7.00</span>

                <div className="flex items-center gap-1 ml-2 bg-slate-800/80 p-0.5 rounded-xl border border-slate-700 font-sans">
                  <button
                    type="button"
                    onClick={() => setViewMode("3d")}
                    className={cn(
                      "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer select-none",
                      viewMode === "3d"
                        ? "bg-cyan-500 text-slate-950 shadow-2xs"
                        : "text-slate-300 hover:text-white"
                    )}
                  >
                    <Box className="w-3 h-3" />
                    <span>3D Lab</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("2d")}
                    className={cn(
                      "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer select-none",
                      viewMode === "2d"
                        ? "bg-cyan-500 text-slate-950 shadow-2xs"
                        : "text-slate-300 hover:text-white"
                    )}
                  >
                    <Layers className="w-3 h-3" />
                    <span>2D</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsStirring((s) => !s)}
                  className={cn(
                    "px-2.5 py-1 rounded-xl text-[11px] font-sans font-bold border transition cursor-pointer select-none",
                    isStirring
                      ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-300"
                      : "bg-slate-800 border-slate-700 text-slate-400"
                  )}
                >
                  {isStirring
                    ? isKhmer
                      ? "🌀 កូរម៉ាញ៉េទិច: បើក"
                      : "🌀 Stirrer: ON"
                    : isKhmer
                    ? "🌀 កូរម៉ាញ៉េទិច: បិទ"
                    : "🌀 Stirrer: OFF"}
                </button>
              </div>
            </div>

            {/* Split Screen: 3D/2D Chemical Glassware (Left) + SVG pH Curve (Right) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Chemistry Glassware Visualizer (6 Cols for 3D clarity) */}
              <div className="md:col-span-6">
                {(() => {
                  const glassware2D = (
                    <div className="flex flex-col items-center justify-center p-4 bg-slate-950/60 rounded-2xl border border-slate-800 relative min-h-[360px]">
                      {/* 50mL Graduated Burette */}
                      <div className="relative w-12 h-44 rounded-t-lg bg-slate-800/60 border border-slate-600 flex flex-col justify-end overflow-hidden shadow-inner">
                        <div className="absolute inset-0 flex flex-col justify-between py-2 px-1 text-[8px] font-mono text-slate-400 opacity-60 pointer-events-none">
                          <span>0mL</span>
                          <span>10mL</span>
                          <span>25mL</span>
                          <span>40mL</span>
                          <span>50mL</span>
                        </div>

                        <div
                          className="w-full bg-cyan-400/70 transition-all duration-300 rounded-b"
                          style={{
                            height: `${Math.max(4, ((50 - volBase) / 50) * 100)}%`,
                          }}
                        />
                      </div>

                      {/* Stopcock Valve & Tip */}
                      <div className="relative flex flex-col items-center z-10">
                        <div className="w-8 h-3 rounded bg-slate-700 border border-slate-500 my-0.5" />
                        <div className="w-1.5 h-4 bg-slate-600 rounded-b" />

                        {(isDropping || isContinuousDrip) && (
                          <div className="absolute top-8 w-2 h-3 rounded-full bg-cyan-400 animate-bounce" />
                        )}
                      </div>

                      {/* 250mL Erlenmeyer Flask */}
                      <div className="relative w-36 h-28 mt-2 flex flex-col items-center justify-end">
                        <div className="absolute -right-6 -top-12 z-20 bg-slate-800 border-2 border-emerald-500 rounded-xl p-2 shadow-lg text-center">
                          <span className="text-[9px] uppercase font-bold text-slate-400 block">
                            Digital pH
                          </span>
                          <span className="text-base font-black font-mono text-emerald-400">
                            {currentPH.toFixed(2)}
                          </span>
                        </div>

                        <svg viewBox="0 0 120 90" className="w-full h-full">
                          <path
                            d="M 45 5 L 75 5 L 75 22 L 108 78 C 112 85 106 88 100 88 L 20 88 C 14 88 8 85 12 78 L 45 22 Z"
                            fill="rgba(30, 41, 59, 0.4)"
                            stroke="#94a3b8"
                            strokeWidth="2.5"
                          />
                          <path
                            d="M 28 55 L 92 55 L 105 78 C 108 85 104 86 98 86 L 22 86 C 16 86 12 85 15 78 Z"
                            fill={indicatorColorRgba}
                            className="transition-colors duration-500"
                          />
                          <rect x="52" y="80" width="16" height="4" rx="2" fill="#ffffff" opacity="0.8" />
                        </svg>

                        <span className="text-[10px] font-mono font-semibold text-slate-300 mt-1">
                          V_total = {totalSolutionVolMl.toFixed(1)} mL
                        </span>
                      </div>
                    </div>
                  );

                  if (viewMode === "3d" && isClient) {
                    return (
                      <Suspense fallback={glassware2D}>
                        <Titration3DScene
                          volBase={volBase}
                          totalSolutionVolMl={totalSolutionVolMl}
                          currentPH={currentPH}
                          indicator={indicator}
                          indicatorColorRgba={indicatorColorRgba}
                          isDropping={isDropping}
                          isContinuousDrip={isContinuousDrip}
                          isStirring={isStirring}
                          isKhmer={isKhmer}
                          onToggleContinuousDrip={() => setIsContinuousDrip((d) => !d)}
                          onDispenseDrop={() => addTitrant(0.1)}
                          fallback2D={glassware2D}
                        />
                      </Suspense>
                    );
                  }

                  return glassware2D;
                })()}
              </div>

              {/* Dynamic SVG pH Titration Curve (6 Cols) */}
              <div className="md:col-span-6 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-300 px-1">
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-blue-400" />
                    <span>{isKhmer ? "ខ្សែកោងអត្រាកម្ម pH = f(V_b)" : "pH Titration Curve"}</span>
                  </span>
                  <span className="text-[11px] font-mono text-cyan-400">
                    V_b = {volBase.toFixed(1)} mL
                  </span>
                </div>

                <div className="relative w-full aspect-[4/3] bg-slate-950/80 rounded-2xl border border-slate-800 p-2">
                  <svg viewBox={`0 0 ${curveW} ${curveH}`} className="w-full h-full select-none">
                    {/* Y Axis Grid (pH: 0, 7, 14) */}
                    {[0, 2, 4, 6, 7, 8, 10, 12, 14].map((ph) => {
                      const y = toSvgY(ph);
                      return (
                        <g key={ph}>
                          <line
                            x1={padLeft}
                            y1={y}
                            x2={curveW - padRight}
                            y2={y}
                            stroke={ph === 7 ? "#059669" : "#334155"}
                            strokeWidth={ph === 7 ? "1.5" : "0.5"}
                            strokeDasharray={ph === 7 ? "4 3" : undefined}
                          />
                          <text
                            x={padLeft - 6}
                            y={y + 3}
                            fill={ph === 7 ? "#10b981" : "#64748b"}
                            fontSize="9"
                            fontFamily="monospace"
                            textAnchor="end"
                          >
                            {ph}
                          </text>
                        </g>
                      );
                    })}

                    {/* X Axis Grid (V_base: 0, 10, 25, 40, 50 mL) */}
                    {[0, 10, 20, 25, 30, 40, 50].map((v) => {
                      const x = toSvgX(v);
                      return (
                        <g key={v}>
                          <line
                            x1={x}
                            y1={padTop}
                            x2={x}
                            y2={curveH - padBottom}
                            stroke={v === 25 ? "#059669" : "#334155"}
                            strokeWidth={v === 25 ? "1.5" : "0.5"}
                            strokeDasharray={v === 25 ? "4 3" : undefined}
                          />
                          <text
                            x={x}
                            y={curveH - padBottom + 14}
                            fill={v === 25 ? "#10b981" : "#64748b"}
                            fontSize="9"
                            fontFamily="monospace"
                            textAnchor="middle"
                          >
                            {v}
                          </text>
                        </g>
                      );
                    })}

                    {/* Indicator Transition Band */}
                    {indicator === "phenolphthalein" && (
                      <rect
                        x={padLeft}
                        y={toSvgY(10.0)}
                        width={plotW}
                        height={toSvgY(8.2) - toSvgY(10.0)}
                        fill="rgba(244, 114, 182, 0.12)"
                        stroke="rgba(244, 114, 182, 0.3)"
                        strokeDasharray="2 2"
                      />
                    )}

                    {/* Titration Curve Path */}
                    <path d={pathD} fill="none" stroke="#38bdf8" strokeWidth="2.5" />

                    {/* Equivalence Point Fixed Marker */}
                    <circle cx={toSvgX(25.0)} cy={toSvgY(7.0)} r="4" fill="#10b981" />
                    <text
                      x={toSvgX(25.0) + 8}
                      y={toSvgY(7.0) - 6}
                      fill="#34d399"
                      fontSize="9"
                      fontWeight="bold"
                    >
                      Eq (25mL, pH 7.00)
                    </text>

                    {/* Current Live Point Indicator */}
                    <circle
                      cx={toSvgX(volBase)}
                      cy={toSvgY(currentPH)}
                      r="6"
                      fill="#f43f5e"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                <div className="flex justify-between text-[11px] text-slate-400 px-1 font-mono">
                  <span>អាស៊ីត HCl (pH=1.00)</span>
                  <span>សមមូល V=25mL</span>
                  <span>បាសលើស (pH=12.5)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* DEDICATED LIVE MEASUREMENTS (Order 3 Mobile, Left Col2 Desktop)*/}
        {/* ============================================================== */}
        <div className="order-3 lg:order-none lg:col-span-8 lg:row-start-2 w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <span className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isKhmer ? "លទ្ធផល និងទិន្នន័យវាស់វែងផ្ទាល់ (Live Chemistry Results)" : "Live Telemetry Measurements"}
              </span>

              <button
                type="button"
                onClick={handleRecordTrial}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition cursor-pointer select-none"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isKhmer ? "កត់ត្រាទិន្នន័យ" : "Record Trial"}</span>
              </button>
            </div>

            {/* Complete Academic Measurement Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              {/* 1. Volume NaOH Added */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">បរិមាណបាសបានបន្ថែម</span>
                <span className="text-sm font-mono font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">
                  {volBase.toFixed(1)} mL
                </span>
                <span className="text-[10px] text-slate-400 font-mono">V_eq = 25.0 mL</span>
              </div>

              {/* 2. Digital pH */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">pH សូលុយស្យុង</span>
                <span className={cn("text-sm font-mono font-bold mt-0.5", currentPH === 7 ? "text-emerald-600 dark:text-emerald-400" : currentPH < 7 ? "text-rose-600 dark:text-rose-400" : "text-blue-600 dark:text-blue-400")}>
                  {currentPH.toFixed(2)}
                </span>
                <span className="text-[10px] text-slate-400">{currentPH < 7 ? "អាស៊ីត" : currentPH === 7 ? "ណឺត" : "បាស"}</span>
              </div>

              {/* 3. [H+] Molarity */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">កំហាប់ [H+]</span>
                <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 mt-0.5">
                  {hConcentrationM.toExponential(2)} M
                </span>
              </div>

              {/* 4. [OH-] Molarity */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">កំហាប់ [OH-]</span>
                <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 mt-0.5">
                  {ohConcentrationM.toExponential(2)} M
                </span>
              </div>
            </div>
        </div>

        {/* ============================================================== */}
        {/* TITRATION CONTROLS (Order 2 Mobile, Right 4 Cols Desktop)      */}
        {/* ============================================================== */}
        <div className="order-2 lg:order-none lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2 flex flex-col gap-4">
          <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="font-black text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
                <FlaskConical className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{isKhmer ? "ការគ្រប់គ្រងអត្រាកម្ម" : "Titration Controls"}</span>
              </h2>

              <button
                type="button"
                onClick={resetTitration}
                title={isKhmer ? "កំណត់ឡើងវិញ" : "Reset Titration"}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* SECTION A: CONTROLLED TITRANT DISPENSER (DROP BUTTONS + SLIDER) */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Droplet className="w-3.5 h-3.5 text-cyan-500" />
                <span>{isKhmer ? "ក. បន្ថែមតំណក់បាស (Dispense NaOH)៖" : "A. Dispense Titrant:"}</span>
              </label>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => addTitrant(0.1)}
                  disabled={volBase >= 50}
                  className="py-2.5 px-3 rounded-xl text-xs font-bold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-900 hover:bg-cyan-100 transition cursor-pointer select-none active:scale-95 disabled:opacity-40"
                >
                  💧 +0.1 mL (តំណក់តូច)
                </button>

                <button
                  type="button"
                  onClick={() => addTitrant(0.5)}
                  disabled={volBase >= 50}
                  className="py-2.5 px-3 rounded-xl text-xs font-bold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-900 hover:bg-cyan-100 transition cursor-pointer select-none active:scale-95 disabled:opacity-40"
                >
                  💧 +0.5 mL
                </button>

                <button
                  type="button"
                  onClick={() => addTitrant(1.0)}
                  disabled={volBase >= 50}
                  className="py-2.5 px-3 rounded-xl text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900 hover:bg-blue-100 transition cursor-pointer select-none active:scale-95 disabled:opacity-40"
                >
                  🧪 +1.0 mL
                </button>

                <button
                  type="button"
                  onClick={() => addTitrant(5.0)}
                  disabled={volBase >= 50}
                  className="py-2.5 px-3 rounded-xl text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900 hover:bg-blue-100 transition cursor-pointer select-none active:scale-95 disabled:opacity-40"
                >
                  ⚡ +5.0 mL
                </button>
              </div>

              {/* Volume Slider */}
              <div className="pt-2">
                <input
                  type="range"
                  min="0"
                  max="50"
                  step="0.1"
                  value={volBase}
                  onChange={(e) => setVolBase(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                  <span>0 mL</span>
                  <span>V_eq = 25.0 mL</span>
                  <span>50 mL</span>
                </div>
              </div>
            </div>

            {/* SECTION B: INDICATOR SELECTION */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {isKhmer ? "ខ. អង្គធាតុចង្អុលពណ៌ (Indicator)៖" : "B. Select Indicator:"}
              </label>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setIndicator("phenolphthalein");
                    sounds.playPop();
                    triggerHapticSelection();
                  }}
                  className={cn(
                    "w-full p-2.5 rounded-2xl text-left text-xs font-bold border transition cursor-pointer select-none",
                    indicator === "phenolphthalein"
                      ? "bg-pink-50 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 border-pink-300 dark:border-pink-800 shadow-2xs"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700"
                  )}
                >
                  <div>{isKhmer ? "ភេណុលផ្តាឡេអ៊ីន (Phenolphthalein)" : "Phenolphthalein"}</div>
                  <div className="text-[10px] font-normal opacity-80 mt-0.5">
                    {isKhmer ? "គ្មានពណ៌ (pH < 8.2) ➔ ពណ៌ផ្កាឈូក (pH > 8.2)" : "Colorless (pH < 8.2) ➔ Pink (pH > 8.2)"}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIndicator("bromothymol_blue");
                    sounds.playPop();
                    triggerHapticSelection();
                  }}
                  className={cn(
                    "w-full p-2.5 rounded-2xl text-left text-xs font-bold border transition cursor-pointer select-none",
                    indicator === "bromothymol_blue"
                      ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800 shadow-2xs"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700"
                  )}
                >
                  <div>{isKhmer ? "ប្រូម៉ូទីម៉ូលខៀវ (Bromothymol Blue)" : "Bromothymol Blue"}</div>
                  <div className="text-[10px] font-normal opacity-80 mt-0.5">
                    {isKhmer ? "លឿង (អាស៊ីត) ➔ បៃតង (សមមូល pH 7) ➔ ខៀវ (បាស)" : "Yellow (Acid) ➔ Green (pH 7) ➔ Blue (Base)"}
                  </div>
                </button>
              </div>
            </div>

            {/* SECTION C: QUICK STANDARD EXAM SCENARIOS */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {isKhmer ? "គ. សេណារីយ៉ូគន្លឹះ៖" : "C. Quick States:"}
              </span>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => applyPresetScenario("initial")}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-[11px] font-medium"
                >
                  {isKhmer ? "១. ដើម (0 mL)" : "Initial (0mL)"}
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetScenario("pre_equiv")}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-[11px] font-medium"
                >
                  {isKhmer ? "២. មុនសមមូល (15mL)" : "Pre-Equiv (15mL)"}
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetScenario("equiv")}
                  className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]"
                >
                  {isKhmer ? "៣. ចំណុចសមមូល (25mL)" : "Equivalence (25mL)"}
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetScenario("post_equiv")}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-[11px] font-medium"
                >
                  {isKhmer ? "៤. ក្រោយសមមូល (35mL)" : "Post-Equiv (35mL)"}
                </button>
              </div>
            </div>

            {/* Action Button: Log to Notebook */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleRecordTrial}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition cursor-pointer select-none shadow-xs border-b-2 border-emerald-800 active:border-b-0 active:translate-y-0.5"
              >
                <Plus className="w-4 h-4" />
                <span>{isKhmer ? "+ កត់ត្រាទិន្នន័យចូលសៀវភៅ" : "+ Record to Notebook"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* 2. GUIDED MODE STEP-BY-STEP VIEWER (IF GUIDED MODE)                */}
      {/* ================================================================== */}
      {mode === "guided" && (
        <GuidedStepViewer
          steps={meta.guidedSteps}
          currentStepIndex={currentStepIndex}
          onStepChange={setCurrentStepIndex}
          isKhmer={isKhmer}
        />
      )}

      {/* ================================================================== */}
      {/* 3. STOICHIOMETRIC FORMULAS & CHEMICAL EQUILIBRIUM NOTES            */}
      {/* ================================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
              <FlaskConical className="w-4 h-4 text-emerald-500" />
              <span>{isKhmer ? "សមីការតុល្យការ និងការគណនាស្ដូក្យូមេទ្រី" : "Stoichiometric & Equilibrium Model"}</span>
            </h3>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
              CaVa = CbVb
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-1">
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isKhmer ? "១. សមីការប្រតិកម្មបន្សាបអាស៊ីត-បាសខ្លាំង៖" : "1. Neutralization Reaction:"}
              </div>
              <div className="text-emerald-600 dark:text-emerald-400 font-mono">
                <KatexMath math="\\text{HCl} + \\text{NaOH} \longrightarrow \\text{NaCl} + \\text{H}_2\\text{O} \\quad (\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O})" />
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-1">
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isKhmer ? "២. គណនាបរិមាណបាសនៅចំណុចសមមូល (V_eq)៖" : "2. Equivalence Volume Calculation:"}
              </div>
              <div className="text-blue-600 dark:text-blue-400 font-mono">
                <KatexMath math="C_A \\cdot V_A = C_B \\cdot V_B \\implies V_{eq} = \\frac{C_A \\cdot V_A}{C_B} = \\frac{0.10 \\times 25.0}{0.10} = 25.0\\text{ mL}" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
              <Info className="w-4 h-4 text-blue-500" />
              <span>{isKhmer ? "ភាពខុសគ្នារវាងចំណុចសមមូល និងចំណុចប្តូរពណ៌" : "Equivalence Point vs. Endpoint"}</span>
            </h3>
            <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md">
              MoEYS Exam Rule
            </span>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900/60">
              <strong className="text-emerald-900 dark:text-emerald-200 block mb-1">
                {isKhmer ? "• ចំណុចសមមូលស្ដូក្យូមេទ្រី (Equivalence Point)៖" : "• Equivalence Point:"}
              </strong>
              {isKhmer
                ? "ជាចំណុចគីមីដែលចំនួនម៉ូល n(H+) = n(OH-)។ ចំពោះអាស៊ីតខ្លាំង និងបាសខ្លាំង pH = 7.00 ពិតប្រាកដ។"
                : "The theoretical point where moles of H+ strictly equal moles of OH- (pH = 7.00 for strong acid/base)."}
            </div>

            <div className="p-3 rounded-2xl bg-pink-50/70 dark:bg-pink-950/40 border border-pink-200/80 dark:border-pink-900/60">
              <strong className="text-pink-900 dark:text-pink-200 block mb-1">
                {isKhmer ? "• ចំណុចប្តូរពណ៌ (Endpoint)៖" : "• Indicator Endpoint:"}
              </strong>
              {isKhmer
                ? "ជាចំណុចដែលអង្គធាតុចង្អុលប្តូរពណ៌ (ឧ. ភេណុលផ្តាឡេអ៊ីនប្តូរនៅ pH ≈ 8.2 - 10.0)។ ដោយសារលោតផ្លោះ pH ខ្លាំង (ពី pH 4 ទៅ 10 ត្រឹមតែ 1 តំណក់) ភាពលម្អៀងរវាងចំណុចទាំងពីរគឺតូចបំផុត។"
                : "The observable color change. The steep sigmoidal jump (pH 4 to 10 in 1 drop) ensures indicator endpoint closely matches equivalence."}
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* 4. LAB NOTEBOOK: OBSERVATION TABLE                                 */}
      {/* ================================================================== */}
      <LabNotebook
        labId="lab-ph-titration"
        trials={trials}
        onAddTrial={handleRecordTrial}
        onDeleteTrial={onDeleteTrial}
        onClearTrials={onClearTrials}
        studentConclusion={studentConclusion}
        onConclusionChange={onConclusionChange}
        onOpenReport={onOpenReport}
        isKhmer={isKhmer}
      />

      {/* ================================================================== */}
      {/* 5. CONCEPTUAL ANALYSIS QUESTIONS                                   */}
      {/* ================================================================== */}
      <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm sm:text-base border-b border-slate-100 dark:border-slate-800 pb-3">
          <HelpCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>{isKhmer ? "សំណួរវិភាគគីមីវិទ្យា (Chemistry Analysis Questions)" : "Conceptual Analysis & Review"}</span>
        </div>

        <div className="space-y-3">
          {meta.analysisQuestions.map((q) => {
            const isExpanded = !!expandedAnalysis[q.id];
            return (
              <div
                key={q.id}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2 text-xs"
              >
                <div
                  onClick={() =>
                    setExpandedAnalysis((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="flex items-start justify-between gap-3 cursor-pointer select-none font-bold text-slate-800 dark:text-slate-200"
                >
                  <p className="leading-relaxed">{isKhmer ? q.questionKm : q.questionEn}</p>
                  <button type="button" className="text-slate-400 p-0.5">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {isExpanded && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2 text-slate-600 dark:text-slate-300">
                    <p className="text-amber-700 dark:text-amber-300 font-medium">
                      💡 <strong>{isKhmer ? "ជំនួយ៖" : "Hint:"}</strong> {isKhmer ? q.hintKm : q.hintEn}
                    </p>
                    <p className="text-emerald-700 dark:text-emerald-300 font-medium">
                      ✅ <strong>{isKhmer ? "ចម្លើយគំរូ៖" : "Sample Answer:"}</strong>{" "}
                      {isKhmer ? q.sampleAnswerKm : q.sampleAnswerEn}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
