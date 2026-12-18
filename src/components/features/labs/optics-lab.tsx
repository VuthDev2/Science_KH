// ==============================================================================
// ScienceKH — Geometric Optics & Thin Lens Virtual Laboratory
// Bilingual (Khmer / English) optical bench simulation with Gaussian sign
// convention, instructional Guided mode, structured A–E controls, live optical
// results, empirical Lab Notebook recording, and keyboard/screen-reader support.
// ==============================================================================

import { useState, useMemo, useRef, useCallback, useEffect } from "react";
import {
  RotateCcw,
  Info,
  Sliders,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Plus,
  Compass,
  Eye,
  Calculator,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import katex from "katex";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess, triggerHapticSelection } from "@/lib/native-mobile";
import { cn, cleanLatexMathString } from "@/lib/utils";
import {
  calculateThinLens,
  OPTICS_PRESETS,
  type LensType,
} from "@/lib/labs/optics-engine";
import { VIRTUAL_LABS_METADATA, type LabMode, type LabNotebookTrial } from "./lab-models";
import { GuidedStepViewer } from "./guided-step-viewer";
import { LabNotebook } from "./lab-notebook";

interface OpticsLabProps {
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

/**
 * Small inline SVG line-style legend swatch so ray toggles show style + color.
 */
function RayLineSwatch({
  color,
  dashArray,
}: {
  color: string;
  dashArray?: string;
}) {
  return (
    <svg width="18" height="6" viewBox="0 0 18 6" aria-hidden="true" className="shrink-0">
      <line
        x1="1"
        y1="3"
        x2="17"
        y2="3"
        stroke={color}
        strokeWidth="2"
        strokeDasharray={dashArray}
      />
    </svg>
  );
}

export function OpticsLab({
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
}: OpticsLabProps) {
  const meta = VIRTUAL_LABS_METADATA["lab-optics-thin-lens"];

  // --- Core Simulation Variables ---
  const [lensType, setLensType] = useState<LensType>((initialConfig?.lensType as LensType) || "convex");
  const [focalLength, setFocalLength] = useState<number>(Math.max(40, Math.min(180, Number(initialConfig?.focalLength) || 100)));
  const [objectDistance, setObjectDistance] = useState<number>(Math.max(20, Math.min(320, Number(initialConfig?.objectDistance) || 180)));
  const [objectHeight, setObjectHeight] = useState<number>(Math.max(15, Math.min(75, Number(initialConfig?.objectHeight) || 45)));
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  // --- Actual Student Inquiry State (Never fabricated) ---
  const [currentPrediction, setCurrentPrediction] = useState<string>("");
  const [observationDraft, setObservationDraft] = useState<string>("");

  // Reset prediction when changing steps or switching modes
  useEffect(() => {
    setCurrentPrediction("");
  }, [currentStepIndex, mode]);

  // --- Canvas Display & Zoom Toggles ---
  const [showParallelRay, setShowParallelRay] = useState<boolean>(true);
  const [showCentralRay, setShowCentralRay] = useState<boolean>(true);
  const [showFocalRay, setShowFocalRay] = useState<boolean>(true);
  const [showFocalPoints, setShowFocalPoints] = useState<boolean>(true);
  const [showOpticalAxis, setShowOpticalAxis] = useState<boolean>(true);
  const [showDistances, setShowDistances] = useState<boolean>(true);
  const [zoomScale, setZoomScale] = useState<number>(1.0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // --- Right Panel Collapsible Advanced Settings ---
  const [isAdvancedOpen, setIsAdvancedOpen] = useState<boolean>(false);
  const [expandedAnalysis, setExpandedAnalysis] = useState<Record<string, boolean>>({});

  // --- Right Panel Mode: explore | solve ---
  const [controlPanelMode, setControlPanelMode] = useState<"explore" | "solve">("explore");

  // --- Solve This Problem direct inputs (unbounded, raw teacher values) ---
  const [solveF, setSolveF] = useState<string>("100");
  const [solveDo, setSolveDo] = useState<string>("250");
  const [solveHo, setSolveHo] = useState<string>("45");
  const [solveLensType, setSolveLensType] = useState<"convex" | "concave">("convex");
  const [solveApplied, setSolveApplied] = useState<boolean>(false);

  const solveResultRef = useRef<HTMLDivElement>(null);

  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const isDraggingRef = useRef<boolean>(false);

  const toggleFullscreen = () => {
    if (!canvasContainerRef.current) return;
    if (!document.fullscreenElement) {
      canvasContainerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  // --- Scientific Calculation Engine ---
  const calculation = useMemo(() => {
    return calculateThinLens({
      lensType,
      focalLengthMm: focalLength,
      objectDistanceMm: objectDistance,
      objectHeightMm: objectHeight,
    });
  }, [lensType, focalLength, objectDistance, objectHeight]);

  // --- Solve This Problem: live computation from direct text inputs ---
  const solveCalc = useMemo(() => {
    const fNum = parseFloat(solveF);
    const doNum = parseFloat(solveDo);
    const hoNum = parseFloat(solveHo);
    if (!isFinite(fNum) || fNum <= 0 || !isFinite(doNum) || doNum <= 0) return null;
    return calculateThinLens({
      lensType: solveLensType,
      focalLengthMm: Math.abs(fNum),
      objectDistanceMm: Math.abs(doNum),
      objectHeightMm: isFinite(hoNum) && hoNum > 0 ? hoNum : 45,
    });
  }, [solveF, solveDo, solveHo, solveLensType]);

  const {
    signedFocalLengthMm,
    opticalPowerDiopters,
    imageDistanceMm,
    imageHeightMm,
    magnification,
    scale: imageScale,
    isAtFocalPoint,
  } = calculation;

  // Determine if current parameters match a preset
  const activePreset = useMemo(() => {
    return OPTICS_PRESETS.find(
      (p) =>
        p.input.lensType === lensType &&
        p.input.focalLengthMm === focalLength &&
        p.input.objectDistanceMm === objectDistance
    );
  }, [lensType, focalLength, objectDistance]);

  const convergingPresets = useMemo(
    () => OPTICS_PRESETS.filter((p) => p.group === "converging"),
    []
  );
  const divergingPresets = useMemo(
    () => OPTICS_PRESETS.filter((p) => p.group === "diverging"),
    []
  );

  // --- SVG Geometry Dimensions ---
  const svgWidth = 840;
  const svgHeight = 420;
  const originX = 420;
  const originY = 200;
  const benchScale = 1.15; // px per mm

  const lensX = originX;
  const objX = originX - objectDistance * benchScale;
  const objTopY = originY - objectHeight * benchScale;

  const f1X = originX - focalLength * benchScale;
  const f2X = originX + focalLength * benchScale;
  const twoF1X = originX - 2 * focalLength * benchScale;
  const twoF2X = originX + 2 * focalLength * benchScale;

  const isReal = isFinite(imageDistanceMm) && imageDistanceMm > 0;
  const isVirtual = isFinite(imageDistanceMm) && imageDistanceMm < 0;
  const isInverted = isFinite(magnification) && magnification < 0;
  const isUpright = isFinite(magnification) && magnification > 0;

  const imgX = isFinite(imageDistanceMm) ? originX + imageDistanceMm * benchScale : originX + 3000;
  const imgTopY = isFinite(imageHeightMm) ? originY - imageHeightMm * benchScale : originY;
  const isImageVisibleInViewport = isFinite(imageDistanceMm) && imgX >= 28 && imgX <= svgWidth - 28;

  // --- Object Drag & Keyboard Handlers ---
  const updateDistanceByClientX = useCallback(
    (clientX: number) => {
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const svgRelativeX = ((clientX - rect.left) / rect.width) * svgWidth;
      const calculatedDo = Math.round((originX - svgRelativeX) / benchScale);
      const clampedDo = Math.max(20, Math.min(320, calculatedDo));
      setObjectDistance(clampedDo);
    },
    [originX, benchScale, svgWidth]
  );

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateDistanceByClientX(e.clientX);
    sounds.playPop();
    triggerHapticSelection();
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    updateDistanceByClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  const handleObjectKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 1 : 5;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setObjectDistance((prev) => Math.min(320, prev + step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setObjectDistance((prev) => Math.max(20, prev - step));
    }
  };

  // --- Preset & Reset Handlers ---
  const applyPresetById = useCallback((presetId: string) => {
    const preset = OPTICS_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    sounds.playPop();
    triggerHapticSelection();
    setLensType(preset.input.lensType);
    setFocalLength(preset.input.focalLengthMm);
    setObjectDistance(preset.input.objectDistanceMm);
    setObjectHeight(preset.input.objectHeightMm);
  }, []);

  // Guided steps own one complete preset. Applying it on step entry means the
  // instruction, controls, ray diagram, measurements, calculations, and trial
  // record are all derived from the same simulation state.
  useEffect(() => {
    if (mode !== "guided") return;
    const presetId = meta.guidedSteps[currentStepIndex]?.expectedPresetId;
    if (presetId) applyPresetById(presetId);
  }, [applyPresetById, currentStepIndex, meta.guidedSteps, mode]);

  const resetSimulation = () => {
    sounds.playPop();
    triggerHapticSelection();
    setLensType("convex");
    setFocalLength(100);
    setObjectDistance(180);
    setObjectHeight(45);
    setZoomScale(1.0);
    setShowParallelRay(true);
    setShowCentralRay(true);
    setShowFocalRay(true);
    setShowFocalPoints(true);
    setShowOpticalAxis(true);
    setShowDistances(true);
  };

  // Apply "Solve" values directly into the interactive simulation
  const handleApplySolveToSim = () => {
    const fNum = parseFloat(solveF);
    const doNum = parseFloat(solveDo);
    const hoNum = parseFloat(solveHo);
    if (!isFinite(fNum) || fNum <= 0 || !isFinite(doNum) || doNum <= 0) return;
    setLensType(solveLensType);
    setFocalLength(Math.min(180, Math.max(40, Math.abs(fNum))));
    setObjectDistance(Math.min(320, Math.max(20, Math.abs(doNum))));
    setObjectHeight(Math.min(75, Math.max(15, isFinite(hoNum) && hoNum > 0 ? hoNum : 45)));
    setSolveApplied(true);
    sounds.playPop();
    triggerHapticSuccess();
    setTimeout(() => {
      solveResultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  // --- Save Authentic Trial to Lab Notebook (no fabricated fields) ---
  const handleRecordTrial = () => {
    sounds.playCorrect(1);
    triggerHapticSuccess();
    const natureLabel = isReal
      ? isKhmer ? "រូបភាពពិត" : "Real"
      : isVirtual
        ? isKhmer ? "រូបភាពមិនពិត" : "Virtual"
        : isKhmer ? "អនន្ត" : "Infinity";
    const orientationLabel = isInverted
      ? isKhmer ? "ផ្កាប់" : "Inverted"
      : isUpright
        ? isKhmer ? "ត្រង់" : "Upright"
        : "—";

    onAddTrial({
      labId: "lab-optics-thin-lens",
      parameters: {
        Config:
          lensType === "convex"
            ? isKhmer ? "កែវប៉ោង (+f)" : "Converging (+f)"
            : isKhmer ? "កែវផត (−f)" : "Diverging (−f)",
        "d_o (mm)": objectDistance,
        "h_o (mm)": objectHeight,
        "f (mm)": signedFocalLengthMm,
      },
      measurements: {
        "d_i (mm)": isFinite(imageDistanceMm) ? +imageDistanceMm.toFixed(1) : "∞",
        "m (mag)": isFinite(magnification) ? +magnification.toFixed(2) : "∞",
        Nature: `${natureLabel} / ${orientationLabel}`,
      },
      prediction: mode === "guided" && currentPrediction ? currentPrediction : undefined,
      observation: observationDraft.trim() || undefined,
      notes: isKhmer ? calculation.descriptionKm : calculation.descriptionEn,
    });
    setObservationDraft("");
  };

  // Localized qualitative descriptors
  const natureText = isReal
    ? isKhmer ? "រូបភាពពិត" : "Real Image"
    : isVirtual
      ? isKhmer ? "រូបភាពមិនពិត" : "Virtual Image"
      : isKhmer ? "កើតនៅអនន្ត" : "At Infinity";

  const orientationText = isInverted
    ? isKhmer ? "ផ្កាប់ចុះក្រោម" : "Inverted"
    : isUpright
      ? isKhmer ? "ត្រង់ឡើងលើ" : "Upright"
      : "—";

  const scaleText =
    imageScale === "enlarged"
      ? isKhmer ? "ធំជាងវត្ថុ" : "Enlarged"
      : imageScale === "diminished"
        ? isKhmer ? "តូចជាងវត្ថុ" : "Diminished"
        : imageScale === "same_size"
          ? isKhmer ? "ប៉ុនវត្ថុដើម" : "Same size"
          : "—";

  const guidedStep = meta.guidedSteps[currentStepIndex];
  const guidedPreset = guidedStep?.expectedPresetId
    ? OPTICS_PRESETS.find((preset) => preset.id === guidedStep.expectedPresetId)
    : undefined;
  const guidedSetupMatches = !guidedPreset || (
    lensType === guidedPreset.input.lensType &&
    focalLength === guidedPreset.input.focalLengthMm &&
    objectDistance === guidedPreset.input.objectDistanceMm &&
    objectHeight === guidedPreset.input.objectHeightMm
  );
  const currentConfiguration = isKhmer
    ? `${lensType === "convex" ? "កែវប៉ោង" : "កែវផត"} · f = ${signedFocalLengthMm > 0 ? "+" : ""}${signedFocalLengthMm} mm · d_o = ${objectDistance} mm · h_o = ${objectHeight} mm`
    : `${lensType === "convex" ? "Converging" : "Diverging"} lens · f = ${signedFocalLengthMm > 0 ? "+" : ""}${signedFocalLengthMm} mm · do = ${objectDistance} mm · ho = ${objectHeight} mm`;

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* ================================================================== */}
      {/* 1. GUIDED INSTRUCTIONAL WORKFLOW (ONLY VISIBLE IN GUIDED MODE)     */}
      {/* ================================================================== */}
      {mode === "guided" && (
        <GuidedStepViewer
          steps={meta.guidedSteps}
          currentStepIndex={currentStepIndex}
          onStepChange={setCurrentStepIndex}
          onApplyPreset={applyPresetById}
          learningObjectives={isKhmer ? meta.learningObjectivesKm : meta.learningObjectivesEn}
          onPredictionSelect={setCurrentPrediction}
          currentConfiguration={currentConfiguration}
          isSetupApplied={guidedSetupMatches}
          isKhmer={isKhmer}
        />
      )}

      {/* ================================================================== */}
      {/* 2. TWO-COLUMN LAB WORKSPACE: SIMULATION LEFT | CONTROLS RIGHT      */}
      {/* ================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full">
        {/* LEFT COLUMN (8 Cols): Simulation Canvas + Live Results */}
        <div className="order-1 lg:col-span-8 flex flex-col gap-4">
          {/* Dark Scientific Optical Bench Canvas */}
          <div
            ref={canvasContainerRef}
            className={cn(
              "relative w-full bg-[#090D16] border border-slate-800 shadow-xl overflow-hidden flex flex-col",
              isFullscreen ? "h-screen w-screen rounded-none border-0" : "rounded-3xl"
            )}
          >
            {/* Subtle Coordinate Grid */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)",
                backgroundSize: `${28 * zoomScale}px ${28 * zoomScale}px`,
              }}
            />

            {/* Top Simulation Toolbar: Ray Toggles with Line Styles & Zoom/Fullscreen */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 px-4 py-3 bg-slate-900/95 border-b border-slate-800 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider hidden sm:inline mr-1">
                  {isKhmer ? "កាំរស្មី៖" : "Rays:"}
                </span>

                <button
                  type="button"
                  onClick={() => setShowParallelRay(!showParallelRay)}
                  aria-pressed={showParallelRay}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer select-none border",
                    showParallelRay
                      ? "bg-cyan-500/15 text-cyan-300 border-cyan-500/40"
                      : "bg-slate-800/60 text-slate-500 border-transparent"
                  )}
                  title={isKhmer ? "កាំស្របអ័ក្ស — បន្ទាត់ជាប់" : "Parallel ray — Solid line"}
                >
                  <RayLineSwatch color="#06b6d4" />
                  <span>{isKhmer ? "កាំស្រប" : "Parallel ray"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowCentralRay(!showCentralRay)}
                  aria-pressed={showCentralRay}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer select-none border",
                    showCentralRay
                      ? "bg-amber-500/15 text-amber-300 border-amber-500/40"
                      : "bg-slate-800/60 text-slate-500 border-transparent"
                  )}
                  title={isKhmer ? "កាំកាត់គល់ O — បន្ទាត់ដាច់-ចុច" : "Central ray — Dash-dot line"}
                >
                  <RayLineSwatch color="#f59e0b" dashArray="5 2 1.5 2" />
                  <span>{isKhmer ? "កាំកណ្តាល" : "Central ray"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowFocalRay(!showFocalRay)}
                  aria-pressed={showFocalRay}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer select-none border",
                    showFocalRay
                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
                      : "bg-slate-800/60 text-slate-500 border-transparent"
                  )}
                  title={isKhmer ? "កាំកាត់កំណុំ — បន្ទាត់ដាច់" : "Focal ray — Dashed line"}
                >
                  <RayLineSwatch color="#10b981" dashArray="4 3" />
                  <span>{isKhmer ? "កាំកំណុំ" : "Focal ray"}</span>
                </button>
              </div>

              {/* Localized Zoom & Fullscreen Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomScale((prev) => Math.max(0.8, +(prev - 0.1).toFixed(1)))}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
                  title={isKhmer ? "បង្រួមផ្ទាំង (Zoom Out)" : "Zoom out canvas"}
                  aria-label={isKhmer ? "បង្រួម" : "Zoom out"}
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setZoomScale(1.0)}
                  className="px-2 py-1 rounded-lg bg-slate-800 text-[10px] font-mono text-slate-300 hover:text-white transition cursor-pointer min-w-[44px] text-center"
                  title={isKhmer ? "កំណត់ទំហំដើម 100%" : "Reset zoom to 100%"}
                  aria-label={isKhmer ? "ទំហំ 100%" : "Reset zoom to 100%"}
                >
                  {Math.round(zoomScale * 100)}%
                </button>

                <button
                  type="button"
                  onClick={() => setZoomScale((prev) => Math.min(1.4, +(prev + 0.1).toFixed(1)))}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
                  title={isKhmer ? "ពង្រីកផ្ទាំង (Zoom In)" : "Zoom in canvas"}
                  aria-label={isKhmer ? "ពង្រីក" : "Zoom in"}
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer ml-0.5"
                  title={
                    isFullscreen
                      ? isKhmer ? "ចាកចេញពីពេញអេក្រង់" : "Exit fullscreen"
                      : isKhmer ? "មើលពេញអេក្រង់" : "Enter fullscreen"
                  }
                  aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                >
                  {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Interactive SVG Optical Bench */}
            <div
              className={cn(
                "relative w-full flex items-center justify-center p-2 overflow-hidden",
                isFullscreen ? "flex-1 h-full" : "aspect-[16/9] min-h-[360px] lg:min-h-[440px] lg:max-h-[600px]"
              )}
            >
              <svg
                ref={svgRef}
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-full select-none"
                style={{ transform: `scale(${zoomScale})`, transformOrigin: "center center" }}
              >
                <defs>
                  <filter id="flame-glow-v2" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="5" result="glow" />
                    <feMerge>
                      <feMergeNode in="glow" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <marker
                    id="arrow-cyan-v2"
                    viewBox="0 0 10 10"
                    refX="5"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#06b6d4" />
                  </marker>
                  <marker
                    id="arrow-amber-v2"
                    viewBox="0 0 10 10"
                    refX="5"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
                  </marker>
                  <marker
                    id="arrow-emerald-v2"
                    viewBox="0 0 10 10"
                    refX="5"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
                  </marker>
                </defs>

                {/* Principal Optical Axis & Localized Space Labels */}
                {showOpticalAxis && (
                  <g id="optical-axis">
                    <line
                      x1="20"
                      y1={originY}
                      x2={svgWidth - 20}
                      y2={originY}
                      stroke="#475569"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                    />
                    <text x="24" y={originY - 10} fill="#94a3b8" fontSize="10.5" fontFamily="sans-serif" fontWeight="600">
                      {isKhmer ? "(−) តំបន់វត្ថុ" : "(-) Object Space"}
                    </text>
                    <text x={svgWidth - 24} y={originY - 10} fill="#94a3b8" fontSize="10.5" fontFamily="sans-serif" fontWeight="600" textAnchor="end">
                      {isKhmer ? "(+) តំបន់រូបភាព" : "(+) Image Space"}
                    </text>
                    <text x={svgWidth - 24} y={originY + 14} fill="#64748b" fontSize="9.5" textAnchor="end">
                      {isKhmer ? "អ័ក្សអុបទិក" : "Optical Axis"}
                    </text>
                  </g>
                )}

                {/* Thin Lens Plane & Type Badge */}
                <line x1={lensX} y1={32} x2={lensX} y2={svgHeight - 36} stroke="#3b82f6" strokeWidth="3" />
                {lensType === "convex" ? (
                  <>
                    <path d={`M ${lensX - 10} 47 L ${lensX} 32 L ${lensX + 10} 47`} stroke="#3b82f6" strokeWidth="2.5" fill="none" />
                    <path d={`M ${lensX - 10} ${svgHeight - 51} L ${lensX} ${svgHeight - 36} L ${lensX + 10} ${svgHeight - 51}`} stroke="#3b82f6" strokeWidth="2.5" fill="none" />
                  </>
                ) : (
                  <>
                    <path d={`M ${lensX - 10} 32 L ${lensX} 47 L ${lensX + 10} 32`} stroke="#3b82f6" strokeWidth="2.5" fill="none" />
                    <path d={`M ${lensX - 10} ${svgHeight - 36} L ${lensX} ${svgHeight - 51} L ${lensX + 10} ${svgHeight - 36}`} stroke="#3b82f6" strokeWidth="2.5" fill="none" />
                  </>
                )}

                <text x={lensX} y="20" fill="#93c5fd" fontSize="10.5" fontWeight="bold" textAnchor="middle">
                  {lensType === "convex"
                    ? isKhmer ? `កែវប៉ោង (+f = ${focalLength} mm)` : `Converging Lens (f = +${focalLength} mm)`
                    : isKhmer ? `កែវផត (−f = −${focalLength} mm)` : `Diverging Lens (f = −${focalLength} mm)`}
                </text>

                {/* Optical Center O */}
                <circle cx={lensX} cy={originY} r="4" fill="#60a5fa" />
                <text x={lensX + 7} y={originY + 15} fill="#93c5fd" fontSize="11" fontWeight="bold">
                  O
                </text>

                {/* Focal Points (F, F', 2F, 2F') */}
                {showFocalPoints && (
                  <g id="focal-points">
                    <line x1={f1X} y1={originY - 5} x2={f1X} y2={originY + 5} stroke="#38bdf8" strokeWidth="1.5" />
                    <circle cx={f1X} cy={originY} r="3.5" fill="#38bdf8" />
                    <text x={f1X} y={originY + 19} fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle">
                      {lensType === "convex" ? "F" : "F'"}
                    </text>

                    <line x1={f2X} y1={originY - 5} x2={f2X} y2={originY + 5} stroke="#38bdf8" strokeWidth="1.5" />
                    <circle cx={f2X} cy={originY} r="3.5" fill="#38bdf8" />
                    <text x={f2X} y={originY + 19} fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle">
                      {lensType === "convex" ? "F'" : "F"}
                    </text>

                    <circle cx={twoF1X} cy={originY} r="2.5" fill="#94a3b8" />
                    <text x={twoF1X} y={originY + 18} fill="#94a3b8" fontSize="10" textAnchor="middle">
                      {lensType === "convex" ? "2F" : "2F'"}
                    </text>

                    <circle cx={twoF2X} cy={originY} r="2.5" fill="#94a3b8" />
                    <text x={twoF2X} y={originY + 18} fill="#94a3b8" fontSize="10" textAnchor="middle">
                      {lensType === "convex" ? "2F'" : "2F"}
                    </text>
                  </g>
                )}

                {/* Ray 1: Parallel Ray (Solid Line, Cyan) */}
                {showParallelRay && (
                  <g id="ray-parallel">
                    <line
                      x1={objX}
                      y1={objTopY}
                      x2={lensX}
                      y2={objTopY}
                      stroke="#06b6d4"
                      strokeWidth="2"
                      strokeOpacity="0.95"
                      markerEnd="url(#arrow-cyan-v2)"
                    />
                    {lensType === "convex" ? (
                      <>
                        <line
                          x1={lensX}
                          y1={objTopY}
                          x2={isReal ? imgX : svgWidth}
                          y2={
                            isReal
                              ? imgTopY
                              : objTopY + ((svgWidth - lensX) * (originY - objTopY)) / (f2X - lensX)
                          }
                          stroke="#06b6d4"
                          strokeWidth="2"
                        />
                        {isVirtual && (
                          <line
                            x1={lensX}
                            y1={objTopY}
                            x2={imgX}
                            y2={imgTopY}
                            stroke="#06b6d4"
                            strokeWidth="1.5"
                            strokeDasharray="4 3"
                            strokeOpacity="0.65"
                          />
                        )}
                      </>
                    ) : (
                      <>
                        <line
                          x1={lensX}
                          y1={objTopY}
                          x2={svgWidth}
                          y2={objTopY + ((svgWidth - lensX) * (objTopY - originY)) / (lensX - f1X)}
                          stroke="#06b6d4"
                          strokeWidth="2"
                        />
                        <line
                          x1={lensX}
                          y1={objTopY}
                          x2={f1X}
                          y2={originY}
                          stroke="#06b6d4"
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                          strokeOpacity="0.65"
                        />
                      </>
                    )}
                  </g>
                )}

                {/* Ray 2: Central Ray (Dash-Dot Line, Amber) */}
                {showCentralRay && (
                  <g id="ray-central">
                    <line
                      x1={objX}
                      y1={objTopY}
                      x2={isReal ? imgX : svgWidth}
                      y2={
                        isReal
                          ? imgTopY
                          : objTopY + ((svgWidth - objX) * (originY - objTopY)) / (lensX - objX)
                      }
                      stroke="#f59e0b"
                      strokeWidth="2"
                      strokeDasharray="8 4 2 4"
                      markerMid="url(#arrow-amber-v2)"
                    />
                    {isVirtual && (
                      <line
                        x1={objX}
                        y1={objTopY}
                        x2={imgX}
                        y2={imgTopY}
                        stroke="#f59e0b"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                        strokeOpacity="0.65"
                      />
                    )}
                  </g>
                )}

                {/* Ray 3: Focal Ray (Dashed Line, Emerald) */}
                {showFocalRay && lensType === "convex" && !isAtFocalPoint && (
                  <g id="ray-focal">
                    <line
                      x1={objX}
                      y1={objTopY}
                      x2={lensX}
                      y2={originY + ((lensX - f1X) * (originY - objTopY)) / (f1X - objX)}
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      markerMid="url(#arrow-emerald-v2)"
                    />
                    <line
                      x1={lensX}
                      y1={imgTopY}
                      x2={isReal ? imgX : svgWidth}
                      y2={imgTopY}
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />
                    {isVirtual && (
                      <line
                        x1={lensX}
                        y1={imgTopY}
                        x2={imgX}
                        y2={imgTopY}
                        stroke="#10b981"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                        strokeOpacity="0.65"
                      />
                    )}
                  </g>
                )}

                {/* Distance Dimension Annotations (d_o and d_i) */}
                {showDistances && (
                  <g id="distance-annotations">
                    {/* Object distance bracket d_o */}
                    <line x1={objX} y1={svgHeight - 26} x2={lensX} y2={svgHeight - 26} stroke="#4ade80" strokeWidth="1.5" />
                    <line x1={objX} y1={svgHeight - 31} x2={objX} y2={svgHeight - 21} stroke="#4ade80" strokeWidth="1.5" />
                    <line x1={lensX} y1={svgHeight - 31} x2={lensX} y2={svgHeight - 21} stroke="#4ade80" strokeWidth="1.5" />
                    <text x={(objX + lensX) / 2} y={svgHeight - 10} fill="#86efac" fontSize="10.5" fontFamily="monospace" textAnchor="middle">
                      {isKhmer ? `d_o = ${objectDistance} mm` : `do = ${objectDistance} mm`}
                    </text>

                    {/* Image distance bracket d_i when within SVG bounds */}
                    {isImageVisibleInViewport && (
                      <>
                        <line
                          x1={lensX}
                          y1={svgHeight - 50}
                          x2={imgX}
                          y2={svgHeight - 50}
                          stroke={isReal ? "#38bdf8" : "#c084fc"}
                          strokeWidth="1.5"
                        />
                        <line x1={lensX} y1={svgHeight - 55} x2={lensX} y2={svgHeight - 45} stroke={isReal ? "#38bdf8" : "#c084fc"} strokeWidth="1.5" />
                        <line x1={imgX} y1={svgHeight - 55} x2={imgX} y2={svgHeight - 45} stroke={isReal ? "#38bdf8" : "#c084fc"} strokeWidth="1.5" />
                        <text
                          x={(lensX + imgX) / 2}
                          y={svgHeight - 56}
                          fill={isReal ? "#bae6fd" : "#e9d5ff"}
                          fontSize="10.5"
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          {isKhmer
                            ? `d_i = ${imageDistanceMm > 0 ? "+" : ""}${Math.round(imageDistanceMm)} mm`
                            : `di = ${imageDistanceMm > 0 ? "+" : ""}${Math.round(imageDistanceMm)} mm`}
                        </text>
                      </>
                    )}
                  </g>
                )}

                {/* Draggable Object Candle (Accessible Keyboard + Pointer Drag) */}
                <g
                  id="object-candle"
                  tabIndex={0}
                  role="slider"
                  aria-label={isKhmer ? "ទីតាំងវត្ថុ d_o (អូស ឬចុចព្រួញឆ្វេង/ស្តាំ)" : "Object position do (drag or use Left/Right arrow keys)"}
                  aria-valuemin={20}
                  aria-valuemax={320}
                  aria-valuenow={objectDistance}
                  onKeyDown={handleObjectKeyDown}
                  className="cursor-ew-resize focus:outline-none touch-none"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                >
                  <rect x={objX - 22} y={objTopY - 20} width="44" height={originY - objTopY + 42} fill="transparent" />
                  <rect x={objX - 5} y={objTopY} width="10" height={originY - objTopY} rx="3" fill="#22c55e" stroke="#16a34a" strokeWidth="1.5" />
                  <circle cx={objX} cy={objTopY - 6} r="5" fill="#facc15" filter="url(#flame-glow-v2)" />
                  <circle cx={objX} cy={objTopY - 6} r="2.5" fill="#f97316" />

                  <g transform={`translate(${objX - 10}, ${originY + 6})`}>
                    <rect x="0" y="0" width="20" height="14" rx="4" fill="#15803d" />
                    <text x="10" y="10" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">
                      ⇄
                    </text>
                  </g>

                  <text x={objX} y={originY + 34} fill="#4ade80" fontSize="11" fontWeight="bold" textAnchor="middle">
                    {isKhmer ? "វត្ថុ" : "Object"}
                  </text>
                  <text x={objX} y={originY + 48} fill="#86efac" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    {isKhmer ? `h_o = ${objectHeight} mm` : `ho = ${objectHeight} mm`}
                  </text>
                </g>

                {/* Formed Image */}
                {isFinite(imageDistanceMm) && Math.abs(imageDistanceMm) < 1400 && (
                  <g id="formed-image">
                    {isReal ? (
                      <>
                        <rect
                          x={imgX - 5}
                          y={isInverted ? originY : imgTopY}
                          width="10"
                          height={Math.abs(originY - imgTopY)}
                          rx="3"
                          fill="#38bdf8"
                          stroke="#0284c7"
                          strokeWidth="1.5"
                        />
                        <circle cx={imgX} cy={isInverted ? imgTopY + 6 : imgTopY - 6} r="5" fill="#facc15" filter="url(#flame-glow-v2)" />
                        <text x={imgX} y={originY - 12} fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle">
                          {isKhmer ? "រូបភាពពិត" : "Real Image"}
                        </text>
                        <text x={imgX} y={originY - 26} fill="#bae6fd" fontSize="10" fontFamily="monospace" textAnchor="middle">
                          {isKhmer
                            ? `d_i = +${Math.round(imageDistanceMm)} mm`
                            : `di = +${Math.round(imageDistanceMm)} mm`}
                        </text>
                      </>
                    ) : (
                      <>
                        <rect
                          x={imgX - 5}
                          y={imgTopY}
                          width="10"
                          height={Math.abs(originY - imgTopY)}
                          rx="3"
                          fill="#c084fc"
                          fillOpacity="0.45"
                          stroke="#a855f7"
                          strokeWidth="1.5"
                          strokeDasharray="4 2"
                        />
                        <circle cx={imgX} cy={imgTopY - 6} r="6" fill="#f472b6" fillOpacity="0.65" filter="url(#flame-glow-v2)" />
                        <text x={imgX} y={originY + 34} fill="#c084fc" fontSize="11" fontWeight="bold" textAnchor="middle">
                          {isKhmer ? "រូបភាពមិនពិត" : "Virtual Image"}
                        </text>
                        <text x={imgX} y={originY + 48} fill="#e9d5ff" fontSize="10" fontFamily="monospace" textAnchor="middle">
                          {isKhmer
                            ? `d_i = ${Math.round(imageDistanceMm)} mm`
                            : `di = ${Math.round(imageDistanceMm)} mm`}
                        </text>
                      </>
                    )}
                  </g>
                )}

                {/* Parallel Emerging Rays Notice at Focal Point (Clean Vector Box, Zero Emoji) */}
                {!isFinite(imageDistanceMm) && (
                  <g id="infinity-notice" transform={`translate(${originX + 64}, ${originY - 58})`}>
                    <rect x="0" y="0" width="275" height="34" rx="8" fill="#1e293b" stroke="#f43f5e" strokeWidth="1.2" />
                    <text x="12" y="21" fill="#fda4af" fontSize="11.5" fontWeight="bold">
                      {isKhmer
                        ? "រូបភាពកើតនៅអនន្ត (d_o = f, កាំរស្មីស្រប)"
                        : "Image at Infinity (do = f, parallel rays)"}
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* LIVE RESULTS PANEL (Immediately beneath canvas; non-redundant 5 outputs) */}
          <div className="w-full bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-2xs space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <div>
                <span className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
                  {isKhmer ? "លទ្ធផលវាស់វែងផ្ទាល់" : "Live Optical Results"}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isKhmer ? calculation.descriptionKm : calculation.descriptionEn}
                </span>
              </div>

              <button
                type="button"
                onClick={handleRecordTrial}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#059669] hover:bg-[#047857] text-white transition cursor-pointer select-none shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isKhmer ? "កត់ត្រាទិន្នន័យ" : "Record Trial"}</span>
              </button>
            </div>

            {/* State-derived measurements — every value comes from the live simulation. */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-2.5 text-xs">
              {/* 1. Object distance d_o */}
              <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5EAF0] dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                  {isKhmer ? "ចម្ងាយវត្ថុ (d_o)" : "Object Distance (do)"}
                </span>
                <span className="text-sm font-mono font-bold text-emerald-700 dark:text-emerald-400 mt-1">
                  {objectDistance} mm
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 font-mono">d_o &gt; 0</span>
              </div>

              {/* 2. Focal length f */}
              <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5EAF0] dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                  {isKhmer ? "ប្រវែងកំណុំ (f)" : "Focal Length (f)"}
                </span>
                <span className="text-sm font-mono font-bold text-blue-600 dark:text-blue-400 mt-1">
                  {signedFocalLengthMm > 0 ? "+" : ""}{signedFocalLengthMm} mm
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 font-mono">{lensType === "convex" ? "converging" : "diverging"}</span>
              </div>

              {/* 3. Image Distance d_i */}
              <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5EAF0] dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                  {isKhmer ? "ចម្ងាយរូបភាព (d_i)" : "Image Distance (di)"}
                </span>
                <span
                  className={cn(
                    "text-sm font-mono font-bold mt-1",
                    isReal
                      ? "text-sky-600 dark:text-sky-400"
                      : isVirtual
                        ? "text-purple-600 dark:text-purple-400"
                        : "text-rose-500"
                  )}
                >
                  {isFinite(imageDistanceMm)
                    ? `${imageDistanceMm > 0 ? "+" : ""}${imageDistanceMm.toFixed(1)} mm`
                    : "∞"}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 font-mono">
                  {isReal ? "di > 0" : isVirtual ? "di < 0" : "do = f"}
                </span>
              </div>

              {/* 4. Magnification m */}
              <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5EAF0] dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                  {isKhmer ? "ព្រីកលីនេអ៊ែរ (m)" : "Magnification (m)"}
                </span>
                <span className="text-sm font-mono font-bold text-amber-600 dark:text-amber-400 mt-1">
                  {isFinite(magnification) ? `${magnification > 0 ? "+" : ""}${magnification.toFixed(2)}×` : "∞"}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 font-mono">
                  {isFinite(imageHeightMm)
                    ? isKhmer ? `h_i = ${Math.abs(imageHeightMm).toFixed(1)} mm` : `|hi| = ${Math.abs(imageHeightMm).toFixed(1)} mm`
                    : "hi → ∞"}
                </span>
              </div>

              {/* 5. Image Nature */}
              <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5EAF0] dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                  {isKhmer ? "លក្ខណៈរូបភាព" : "Image Nature"}
                </span>
                <span
                  className={cn(
                    "text-xs font-bold mt-1",
                    isReal
                      ? "text-sky-600 dark:text-sky-400"
                      : isVirtual
                        ? "text-purple-600 dark:text-purple-400"
                        : "text-rose-500"
                  )}
                >
                  {natureText}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5">
                  {isReal
                    ? isKhmer ? "អាចចាប់លើផ្ទាំង" : "Projectable on screen"
                    : isVirtual
                      ? isKhmer ? "មើលឃើញក្នុងកែវ" : "Seen through lens"
                      : isKhmer ? "កាំរស្មីស្រប" : "Parallel rays"}
                </span>
              </div>

              {/* 6. Image Orientation & Scale */}
              <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5EAF0] dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                  {isKhmer ? "ទិសដៅ & ទំហំ" : "Orientation"}
                </span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">
                  {orientationText}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5">{scaleText}</span>
              </div>

              {/* 7. Optical Power P */}
              <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5EAF0] dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                  {isKhmer ? "កម្លាំងអុបទិក (P)" : "Optical Power (P)"}
                </span>
                <span className="text-sm font-mono font-bold text-blue-600 dark:text-blue-400 mt-1">
                  {opticalPowerDiopters > 0 ? `+${opticalPowerDiopters}` : opticalPowerDiopters} D
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 font-mono">P = 1 / f(m)</span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* RIGHT COLUMN (4 Cols): STRUCTURED CONTROLS A–E                  */}
        {/* ============================================================== */}
        <div className="order-2 lg:col-span-4 flex flex-col gap-4">
          <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 rounded-3xl border border-[#E5EAF0] dark:border-slate-800 shadow-2xs space-y-5">
            {/* Control Header with Explore / Solve tabs */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="grid grid-cols-2 p-0.5 bg-slate-100 dark:bg-slate-800/80 rounded-xl gap-0.5">
                <button
                  type="button"
                  onClick={() => setControlPanelMode("explore")}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer select-none",
                    controlPanelMode === "explore"
                      ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
                  )}
                >
                  <Sliders className="w-3 h-3" />
                  {isKhmer ? "ស្វែងរក" : "Explore"}
                </button>
                <button
                  type="button"
                  onClick={() => setControlPanelMode("solve")}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer select-none",
                    controlPanelMode === "solve"
                      ? "bg-[#059669] text-white shadow-2xs"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
                  )}
                >
                  <Calculator className="w-3 h-3" />
                  {isKhmer ? "គណនា" : "Solve"}
                </button>
              </div>

              <button
                type="button"
                onClick={resetSimulation}
                title={isKhmer ? "កំណត់ឡើងវិញ" : "Reset simulation"}
                aria-label={isKhmer ? "កំណត់ឡើងវិញ" : "Reset simulation"}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-[11px] font-bold transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isKhmer ? "កំណត់ដើម" : "Reset"}</span>
              </button>
            </div>

            {/* ======================================================== */}
            {/* SOLVE THIS PROBLEM PANEL                                   */}
            {/* ======================================================== */}
            {controlPanelMode === "solve" && (
              <div className="space-y-4">
                {/* Intro */}
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                  <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-0.5 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    {isKhmer ? "ដោះស្រាយលំហាត់គ្រូ" : "Solve Your Assignment"}
                  </p>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400 leading-relaxed">
                    {isKhmer
                      ? "បញ្ចូលតម្លៃពីលំហាត់គ្រូ — កម្មវិធីនឹងគណនាទទួលបានភ្លាម ហើយបង្ហាញលើការពិសោធន៍ជាផ្ទាល់។"
                      : "Enter your teacher's given values. The platform computes the answer instantly and applies it to the live simulation."}
                  </p>
                </div>

                {/* Lens type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    {isKhmer ? "ប្រភេទកែវ" : "Lens Type"}
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl">
                    <button
                      type="button"
                      onClick={() => { setSolveLensType("convex"); setSolveApplied(false); }}
                      className={cn(
                        "py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer select-none",
                        solveLensType === "convex"
                          ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs"
                          : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                      )}
                    >
                      {isKhmer ? "កែវប៉ោង (+f)" : "Convex (+f)"}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setSolveLensType("concave"); setSolveApplied(false); }}
                      className={cn(
                        "py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer select-none",
                        solveLensType === "concave"
                          ? "bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 shadow-2xs"
                          : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                      )}
                    >
                      {isKhmer ? "កែវផត (−f)" : "Concave (−f)"}
                    </button>
                  </div>
                </div>

                {/* Given value inputs */}
                <div className="space-y-3">
                  {/* Focal length f */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block">
                      {isKhmer ? "ប្រវែងកំណុំ |f|" : "Focal Length |f|"}
                      <span className="font-mono text-slate-400 ml-1">(mm)</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        step={1}
                        placeholder="e.g. 100"
                        value={solveF}
                        onChange={(e) => { setSolveF(e.target.value); setSolveApplied(false); }}
                        className="flex-1 px-3 py-2 text-sm font-mono font-bold text-blue-600 dark:text-blue-400 bg-[#F8FAFC] dark:bg-slate-800 rounded-xl border border-[#E5EAF0] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                      <span className="text-xs font-mono text-slate-400 shrink-0">mm</span>
                    </div>
                  </div>

                  {/* Object distance do */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block">
                      {isKhmer ? "ចម្ងាយវត្ថុ d_o" : "Object Distance do"}
                      <span className="font-mono text-slate-400 ml-1">(mm)</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        step={1}
                        placeholder="e.g. 250"
                        value={solveDo}
                        onChange={(e) => { setSolveDo(e.target.value); setSolveApplied(false); }}
                        className="flex-1 px-3 py-2 text-sm font-mono font-bold text-[#059669] dark:text-emerald-400 bg-[#F8FAFC] dark:bg-slate-800 rounded-xl border border-[#E5EAF0] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                      />
                      <span className="text-xs font-mono text-slate-400 shrink-0">mm</span>
                    </div>
                  </div>

                  {/* Object height ho (optional) */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block">
                      {isKhmer ? "កម្ពស់វត្ថុ h_o (ស្រេចចិត្ត)" : "Object Height ho (optional)"}
                      <span className="font-mono text-slate-400 ml-1">(mm)</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        step={1}
                        placeholder="e.g. 45"
                        value={solveHo}
                        onChange={(e) => { setSolveHo(e.target.value); setSolveApplied(false); }}
                        className="flex-1 px-3 py-2 text-sm font-mono font-bold text-amber-600 dark:text-amber-400 bg-[#F8FAFC] dark:bg-slate-800 rounded-xl border border-[#E5EAF0] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                      <span className="text-xs font-mono text-slate-400 shrink-0">mm</span>
                    </div>
                  </div>
                </div>

                {/* Compute & Apply button */}
                <button
                  type="button"
                  onClick={handleApplySolveToSim}
                  disabled={!solveCalc}
                  className={cn(
                    "w-full py-2.5 rounded-2xl text-sm font-bold transition cursor-pointer select-none flex items-center justify-center gap-2",
                    solveCalc
                      ? "bg-[#059669] hover:bg-[#047857] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                  )}
                >
                  <Calculator className="w-4 h-4" />
                  {isKhmer ? "គណនា និងដំណើរការការពិសោធន៍" : "Compute & Run Simulation"}
                </button>

                {/* Live computed answer (shown immediately as user types) */}
                {solveCalc && (
                  <div className="space-y-3 pt-1">
                    {/* Step-by-step formula */}
                    <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5EAF0] dark:border-slate-700 space-y-2">
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {isKhmer ? "ដំណាក់កាលគណនា" : "Step-by-Step Solution"}
                      </p>

                      {/* Step 1: di */}
                      <div className="space-y-1">
                        <p className="text-[10.5px] font-bold text-slate-600 dark:text-slate-300">
                          {isKhmer ? "ជំហានទី ១ — ចម្ងាយរូបភាព (d_i):" : "Step 1 — Image Distance (di):"}
                        </p>
                        <div className="text-blue-600 dark:text-blue-400 text-xs font-mono">
                          <KatexMath math="\\frac{1}{d_i} = \\frac{1}{f} - \\frac{1}{d_o}" />
                        </div>
                        <div className="text-[11px] font-mono text-slate-700 dark:text-slate-300 bg-blue-50/60 dark:bg-blue-950/30 rounded-xl px-3 py-2 border border-blue-100 dark:border-blue-900">
                          <KatexMath
                            math={`\\frac{1}{d_i} = \\frac{1}{${solveCalc.signedFocalLengthMm}} - \\frac{1}{${parseFloat(solveDo).toFixed(0)}} = ${
                              isFinite(solveCalc.imageDistanceMm) ? `\\frac{1}{${solveCalc.imageDistanceMm.toFixed(1)}}` : "0"
                            }`}
                          />
                        </div>
                        <div className="text-[12px] font-mono font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 rounded-xl px-3 py-2 border border-blue-200 dark:border-blue-800">
                          {isKhmer ? "d_i = " : "di = "}
                          {isFinite(solveCalc.imageDistanceMm)
                            ? `${solveCalc.imageDistanceMm > 0 ? "+" : ""}${solveCalc.imageDistanceMm.toFixed(1)} mm`
                            : "∞"}
                        </div>
                      </div>

                      {/* Step 2: magnification */}
                      <div className="space-y-1 pt-1 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-[10.5px] font-bold text-slate-600 dark:text-slate-300">
                          {isKhmer ? "ជំហានទី ២ — ព្រីក (m) និងកម្ពស់រូបភាព (h_i):" : "Step 2 — Magnification (m) & Image Height (hi):"}
                        </p>
                        <div className="text-[11px] font-mono text-slate-700 dark:text-slate-300 bg-amber-50/60 dark:bg-amber-950/30 rounded-xl px-3 py-2 border border-amber-100 dark:border-amber-900">
                          <KatexMath
                            math={`m = -\\frac{d_i}{d_o} = -\\frac{${
                              isFinite(solveCalc.imageDistanceMm) ? solveCalc.imageDistanceMm.toFixed(1) : "\\infty"
                            }}{${parseFloat(solveDo).toFixed(0)}} = ${
                              isFinite(solveCalc.magnification) ? solveCalc.magnification.toFixed(2) : "\\infty"
                            }`}
                          />
                        </div>
                        {isFinite(solveCalc.imageHeightMm) && (
                          <div className="text-[11px] font-mono text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 rounded-xl px-3 py-2 border border-amber-200 dark:border-amber-800">
                            <KatexMath
                              math={`h_i = m \\times h_o = ${solveCalc.magnification.toFixed(2)} \\times ${parseFloat(solveHo) || 45} = ${solveCalc.imageHeightMm.toFixed(1)}\\text{ mm}`}
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Final Answer Box */}
                    <div className={cn(
                      "p-3.5 rounded-2xl border space-y-2",
                      solveCalc.nature === "real"
                        ? "bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800"
                        : solveCalc.nature === "virtual"
                          ? "bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800"
                          : "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800"
                    )}>
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className={cn(
                          "w-4 h-4 shrink-0",
                          solveCalc.nature === "real" ? "text-sky-600 dark:text-sky-400"
                            : solveCalc.nature === "virtual" ? "text-purple-600 dark:text-purple-400"
                            : "text-rose-500"
                        )} />
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          {isKhmer ? "ចម្លើយ" : "Answer"}
                        </span>
                      </div>
                      <div className="text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                        {isKhmer ? solveCalc.descriptionKm : solveCalc.descriptionEn}
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                        <div className="bg-white/70 dark:bg-slate-800/60 rounded-xl px-2.5 py-2">
                          <div className="text-[10px] text-slate-500 font-bold uppercase">{isKhmer ? "ចម្ងាយ d_i" : "di"}</div>
                          <div className="font-mono font-bold text-sky-700 dark:text-sky-300 mt-0.5">
                            {isFinite(solveCalc.imageDistanceMm)
                              ? `${solveCalc.imageDistanceMm > 0 ? "+" : ""}${solveCalc.imageDistanceMm.toFixed(1)} mm`
                              : "∞"}
                          </div>
                        </div>
                        <div className="bg-white/70 dark:bg-slate-800/60 rounded-xl px-2.5 py-2">
                          <div className="text-[10px] text-slate-500 font-bold uppercase">{isKhmer ? "ព្រីក m" : "m"}</div>
                          <div className="font-mono font-bold text-amber-700 dark:text-amber-300 mt-0.5">
                            {isFinite(solveCalc.magnification)
                              ? `${solveCalc.magnification > 0 ? "+" : ""}${solveCalc.magnification.toFixed(2)}×`
                              : "∞"}
                          </div>
                        </div>
                        <div className="bg-white/70 dark:bg-slate-800/60 rounded-xl px-2.5 py-2">
                          <div className="text-[10px] text-slate-500 font-bold uppercase">{isKhmer ? "លក្ខណៈ" : "Nature"}</div>
                          <div className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                            {solveCalc.nature === "real"
                              ? isKhmer ? "ពិត" : "Real"
                              : solveCalc.nature === "virtual"
                                ? isKhmer ? "មិនពិត" : "Virtual"
                                : isKhmer ? "អនន្ត" : "∞"}
                          </div>
                        </div>
                        <div className="bg-white/70 dark:bg-slate-800/60 rounded-xl px-2.5 py-2">
                          <div className="text-[10px] text-slate-500 font-bold uppercase">{isKhmer ? "ទិស/ទំហំ" : "Orient."}</div>
                          <div className="font-bold text-slate-800 dark:text-slate-200 mt-0.5 text-[10.5px]">
                            {solveCalc.orientation === "inverted"
                              ? isKhmer ? "ផ្កាប់" : "Inverted"
                              : solveCalc.orientation === "upright"
                                ? isKhmer ? "ត្រង់" : "Upright"
                                : "—"}
                            {" / "}
                            {solveCalc.scale === "enlarged"
                              ? isKhmer ? "ធំ" : "Enlarged"
                              : solveCalc.scale === "diminished"
                                ? isKhmer ? "តូច" : "Diminished"
                                : solveCalc.scale === "same_size"
                                  ? isKhmer ? "ស្មើ" : "Same"
                                  : "—"}
                          </div>
                        </div>
                      </div>
                      {solveApplied && (
                        <p className="text-[10.5px] text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          {isKhmer ? "បានដំណើរការការពិសោធន៍ជាផ្ទាល់" : "Applied to live simulation above"}
                        </p>
                      )}
                    </div>

                    {/* One-sentence plain-language conclusion */}
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-0.5">
                        {isKhmer ? "ការពន្យល់ (សម្រាប់របាយការណ៍)" : "Interpretation (for your report):"}
                      </span>
                      {isKhmer
                        ? `នៅពេល d_o = ${parseFloat(solveDo).toFixed(0)} mm និង f = ${parseFloat(solveF).toFixed(0)} mm កែវវ${solveLensType === "convex" ? "ប៉ោង" : "ផត"}បង្កើតរូបភាព${
                            solveCalc.nature === "real" ? "ពិត" : solveCalc.nature === "virtual" ? "មិនពិត" : "នៅអនន្ត"
                          }${solveCalc.orientation === "inverted" ? " ផ្កាប់" : solveCalc.orientation === "upright" ? " ត្រង់" : ""}${
                            solveCalc.scale === "enlarged" ? " ធំជាងវត្ថុ" : solveCalc.scale === "diminished" ? " តូចជាងវត្ថុ" : solveCalc.scale === "same_size" ? " ប៉ុនវត្ថុ" : ""
                          } ស្ថិតនៅចម្ងាយ ${isFinite(solveCalc.imageDistanceMm) ? `${Math.abs(solveCalc.imageDistanceMm).toFixed(1)} mm` : "អនន្ត"} ${solveCalc.nature === "real" ? "ខាងម្ខាងកែវ" : "ខាងដដែលជាមួយវត្ថុ"}។`
                        : `When do = ${parseFloat(solveDo).toFixed(0)} mm and f = ${parseFloat(solveF).toFixed(0)} mm, the ${solveLensType} lens forms a ${
                            solveCalc.nature === "real" ? "real" : solveCalc.nature === "virtual" ? "virtual" : "no"
                          }${solveCalc.orientation === "inverted" ? ", inverted" : solveCalc.orientation === "upright" ? ", upright" : ""}${
                            solveCalc.scale === "enlarged" ? ", enlarged" : solveCalc.scale === "diminished" ? ", diminished" : solveCalc.scale === "same_size" ? ", same-size" : ""
                          } image ${isFinite(solveCalc.imageDistanceMm) ? `at ${Math.abs(solveCalc.imageDistanceMm).toFixed(1)} mm` : "at infinity"} ${solveCalc.nature === "real" ? "on the opposite side of the lens" : "on the same side as the object"}.`}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ======================================================== */}
            {/* EXPLORE (SLIDER) PANEL                                     */}
            {/* ======================================================== */}
            {controlPanelMode === "explore" && (<>

            {/* A. LENS CONFIGURATION */}
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {isKhmer ? "ក. ប្រភេទកែវ (Lens Configuration)" : "A. Lens Configuration"}
                </label>
                <span className="text-[10.5px] font-mono text-slate-400">
                  {lensType === "convex" ? "f > 0" : "f < 0"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl">
                <button
                  type="button"
                  onClick={() => {
                    setLensType("convex");
                    sounds.playPop();
                    triggerHapticSelection();
                  }}
                  className={cn(
                    "py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer select-none",
                    lensType === "convex"
                      ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  )}
                >
                  {isKhmer ? "កែវប៉ោង (Convex)" : "Convex (+f)"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLensType("concave");
                    sounds.playPop();
                    triggerHapticSelection();
                  }}
                  className={cn(
                    "py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer select-none",
                    lensType === "concave"
                      ? "bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 shadow-2xs"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  )}
                >
                  {isKhmer ? "កែវផត (Concave)" : "Concave (−f)"}
                </button>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {lensType === "convex"
                  ? isKhmer
                    ? "កែវប៉ោងបង្រួមកាំរស្មីពន្លឺស្របចូលគ្នាត្រង់កំណុំ F' (ប្រវែងកំណុំវិជ្ជមាន)។"
                    : "Converging lens brings parallel light rays together at real focal point F' (+f)."
                  : isKhmer
                    ? "កែវផតបំបែកកាំរស្មីពន្លឺចេញពីគ្នា ហាក់បីដូចជាចេញពីកំណុំ F' (ប្រវែងកំណុំអវិជ្ជមាន)។"
                    : "Diverging lens spreads parallel rays outward as if originating from virtual focus F' (−f)."}
              </p>
            </section>

            {/* B. EXPERIMENT SCENARIOS (GROUPED 2-COLUMN COMPACT GRID, FULL NAMES) */}
            <section className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {isKhmer ? "ខ. សេណារីយ៉ូពិសោធន៍" : "B. Experiment Scenarios"}
              </label>

              <div className="space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {convergingPresets.map((p) => {
                    const isActive = activePreset?.id === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => applyPresetById(p.id)}
                        className={cn(
                          "p-2 rounded-xl text-left border transition cursor-pointer select-none",
                          isActive
                            ? "bg-emerald-50/70 dark:bg-emerald-950/40 border-[#059669]"
                            : "border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 hover:border-emerald-300"
                        )}
                      >
                        <div className="font-bold text-slate-800 dark:text-slate-100 text-[11.5px] leading-snug">
                          {isKhmer ? p.nameKm : p.nameEn}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                          {isKhmer ? `d_o = ${p.input.objectDistanceMm} mm` : `do = ${p.input.objectDistanceMm} mm`}
                        </div>
                      </button>
                    );
                  })}

                  {divergingPresets.map((p) => {
                    const isActive = activePreset?.id === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => applyPresetById(p.id)}
                        className={cn(
                          "p-2 rounded-xl text-left border transition cursor-pointer select-none",
                          isActive
                            ? "bg-purple-50/70 dark:bg-purple-950/40 border-purple-500"
                            : "border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 hover:border-purple-300"
                        )}
                      >
                        <div className="font-bold text-slate-800 dark:text-slate-100 text-[11.5px] leading-snug">
                          {isKhmer ? p.nameKm : p.nameEn}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                          {isKhmer ? `d_o = ${p.input.objectDistanceMm} mm` : `do = ${p.input.objectDistanceMm} mm`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {activePreset?.applicationEn && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  <strong>{isKhmer ? "ការអនុវត្ត៖" : "Application:"}</strong>{" "}
                  {isKhmer ? activePreset.applicationKm : activePreset.applicationEn}
                </p>
              )}
            </section>

            {/* C. OBJECT PROPERTIES */}
            <section className="space-y-3.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {isKhmer ? "គ. លក្ខណៈវត្ថុ (Object Properties)" : "C. Object Properties"}
              </span>

              {/* Object Distance d_o */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                  <label htmlFor="optics-do-number">
                    {isKhmer ? "ចម្ងាយវត្ថុ (d_o)" : "Object Distance (do)"}
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id="optics-do-number"
                      type="number"
                      min={20}
                      max={320}
                      step={1}
                      value={objectDistance}
                      onChange={(e) =>
                        setObjectDistance(Math.max(20, Math.min(320, Number(e.target.value) || 20)))
                      }
                      className="w-16 px-2 py-0.5 text-right font-mono font-bold text-[#059669] dark:text-emerald-400 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-[#059669]"
                    />
                    <span className="text-[11px] font-mono text-slate-400">mm</span>
                  </div>
                </div>
                <input
                  type="range"
                  aria-label={isKhmer ? "គ្រាប់រំកិលចម្ងាយវត្ថុ d_o" : "Object distance slider"}
                  min={20}
                  max={320}
                  step={1}
                  value={objectDistance}
                  onChange={(e) => setObjectDistance(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#059669]"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>{isKhmer ? "20 mm (ជិត)" : "20 mm (near)"}</span>
                  <span>2F = {focalLength * 2} mm</span>
                  <span>{isKhmer ? "320 mm (ឆ្ងាយ)" : "320 mm (far)"}</span>
                </div>
              </div>

              {/* Object Height h_o */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                  <label htmlFor="optics-ho-number">
                    {isKhmer ? "កម្ពស់វត្ថុ (h_o)" : "Object Height (ho)"}
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id="optics-ho-number"
                      type="number"
                      min={15}
                      max={75}
                      step={1}
                      value={objectHeight}
                      onChange={(e) =>
                        setObjectHeight(Math.max(15, Math.min(75, Number(e.target.value) || 15)))
                      }
                      className="w-16 px-2 py-0.5 text-right font-mono font-bold text-amber-600 dark:text-amber-400 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                    <span className="text-[11px] font-mono text-slate-400">mm</span>
                  </div>
                </div>
                <input
                  type="range"
                  aria-label={isKhmer ? "គ្រាប់រំកិលកម្ពស់វត្ថុ h_o" : "Object height slider"}
                  min={15}
                  max={75}
                  step={1}
                  value={objectHeight}
                  onChange={(e) => setObjectHeight(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>
            </section>

            {/* D. VISUALIZATION */}
            <section className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {isKhmer ? "ឃ. ការបង្ហាញលើផ្ទាំង" : "D. Visualization"}
              </span>

              <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setShowFocalPoints(!showFocalPoints)}
                  aria-pressed={showFocalPoints}
                  className={cn(
                    "px-2.5 py-2 rounded-xl font-semibold border text-left transition cursor-pointer flex items-center justify-between",
                    showFocalPoints
                      ? "bg-blue-50/70 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700"
                  )}
                >
                  <span>{isKhmer ? "ចំណុច F, 2F" : "Focal points"}</span>
                  <Eye className="w-3 h-3 opacity-75" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowDistances(!showDistances)}
                  aria-pressed={showDistances}
                  className={cn(
                    "px-2.5 py-2 rounded-xl font-semibold border text-left transition cursor-pointer flex items-center justify-between",
                    showDistances
                      ? "bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700"
                  )}
                >
                  <span>{isKhmer ? "ប្រវែង d_o, d_i" : "Distances"}</span>
                  <Eye className="w-3 h-3 opacity-75" />
                </button>
              </div>
            </section>

            {/* E. ADVANCED SETTINGS (COLLAPSIBLE) */}
            <section className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsAdvancedOpen((prev) => !prev)}
                aria-expanded={isAdvancedOpen}
                className="w-full flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 py-1 cursor-pointer"
              >
                <span>{isKhmer ? "ង. ការកំណត់កម្រិតខ្ពស់ (ប្រវែងកំណុំ)" : "E. Advanced Settings (Focal Length)"}</span>
                {isAdvancedOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>

              {isAdvancedOpen && (
                <div className="space-y-3 pt-2.5">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                      <label htmlFor="optics-f-number">
                        {isKhmer ? "ប្រវែងកំណុំ (|f|)" : "Focal Length (|f|)"}
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          id="optics-f-number"
                          type="number"
                          min={40}
                          max={180}
                          step={5}
                          value={focalLength}
                          onChange={(e) =>
                            setFocalLength(Math.max(40, Math.min(180, Number(e.target.value) || 40)))
                          }
                          className="w-16 px-2 py-0.5 text-right font-mono font-bold text-blue-600 dark:text-blue-400 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <span className="text-[11px] font-mono text-slate-400">mm</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      aria-label={isKhmer ? "គ្រាប់រំកិលប្រវែងកំណុំ f" : "Focal length slider"}
                      min={40}
                      max={180}
                      step={5}
                      value={focalLength}
                      onChange={(e) => setFocalLength(Number(e.target.value))}
                      className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {isKhmer
                        ? "ប្រវែងកំណុំ f គឺជាចម្ងាយពីគល់ O ទៅកំណុំ F។ កម្លាំងអុបទិក P = 1/f គិតជា ឌីអូបទ្រី (D)។"
                        : "Focal length |f| is the distance from lens center O to F. Optical power P = 1/f(m) is measured in Diopters."}
                    </p>
                  </div>
                </div>
              )}
            </section>
          </>)}
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* 3. MATHEMATICAL PROOF & CARTESIAN SIGN CONVENTION                  */}
      {/* ================================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-[#E5EAF0] dark:border-slate-800 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
              <Compass className="w-4 h-4 text-amber-500" />
              <span>{isKhmer ? "ការផ្ទៀងផ្ទាត់រូបមន្តកែវស្តើង" : "Thin-Lens Mathematical Verification"}</span>
            </h3>
            <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md">
              1/f = 1/do + 1/di
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5EAF0] dark:border-slate-700/60 space-y-1.5 text-xs">
            <div className="font-bold text-slate-700 dark:text-slate-300">
              {isKhmer ? "១. គណនាចម្ងាយរូបភាព (d_i)៖" : "1. Image Position (di):"}
            </div>
            <div className="text-blue-600 dark:text-blue-400 font-mono">
              <KatexMath math="\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i} \\implies d_i = \\frac{f \\cdot d_o}{d_o - f}" />
            </div>
            <div className="text-slate-600 dark:text-slate-300 font-mono text-[11px] pt-1 border-t border-slate-200 dark:border-slate-700">
              <KatexMath
                math={`d_i = \\frac{(${signedFocalLengthMm}) \\cdot (${objectDistance})}{${objectDistance} - (${signedFocalLengthMm})} = ${
                  isFinite(imageDistanceMm) ? `${imageDistanceMm.toFixed(1)}\\text{ mm}` : "\\infty"
                }`}
              />
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5EAF0] dark:border-slate-700/60 space-y-1.5 text-xs">
            <div className="font-bold text-slate-700 dark:text-slate-300">
              {isKhmer ? "២. គណនាព្រីក (m)៖" : "2. Magnification (m):"}
            </div>
            <div className="text-amber-600 dark:text-amber-400 font-mono">
              <KatexMath math="m = -\\frac{d_i}{d_o} = \\frac{h_i}{h_o}" />
            </div>
            <div className="text-slate-600 dark:text-slate-300 font-mono text-[11px] pt-1 border-t border-slate-200 dark:border-slate-700">
              <KatexMath
                math={`m = -\\frac{${
                  isFinite(imageDistanceMm) ? imageDistanceMm.toFixed(1) : "\\infty"
                }}{${objectDistance}} = ${
                  isFinite(magnification) ? magnification.toFixed(2) : "\\infty"
                } \\implies h_i = ${
                  isFinite(imageHeightMm) ? `${imageHeightMm.toFixed(1)}\\text{ mm}` : "\\infty"
                }`}
              />
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-[#E5EAF0] dark:border-slate-800 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
              <Info className="w-4 h-4 text-blue-500" />
              <span>{isKhmer ? "ច្បាប់សញ្ញាក្នុងអុបទិកធរណីមាត្រ" : "Cartesian Sign Convention"}</span>
            </h3>
            <span className="text-[11px] font-bold text-[#059669] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
              MoEYS Grade 12
            </span>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <div className="p-3 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60">
              <strong className="text-blue-900 dark:text-blue-200 block mb-1">
                {isKhmer ? "ប្រវែងកំណុំ (f) និងកម្លាំងអុបទិក (P)" : "Focal Length (f) and Optical Power (P)"}
              </strong>
              {isKhmer
                ? "កែវប៉ោង (Converging): f > 0, P > 0 | កែវផត (Diverging): f < 0, P < 0។"
                : "Converging lens: f > 0, P > 0 | Diverging lens: f < 0, P < 0."}
            </div>

            <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900/60">
              <strong className="text-emerald-900 dark:text-emerald-200 block mb-1">
                {isKhmer ? "ទីតាំងរូបភាព (d_i) និងព្រីក (m)" : "Image Distance (di) and Magnification (m)"}
              </strong>
              {isKhmer
                ? "d_i > 0: រូបភាពពិត (ផ្កាប់, m < 0) | d_i < 0: រូបភាពមិនពិត (ត្រង់, m > 0)។"
                : "di > 0: Real inverted image (m < 0) | di < 0: Virtual upright image (m > 0)."}
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* 4. LAB NOTEBOOK                                                    */}
      {/* ================================================================== */}
      <LabNotebook
        labId="lab-optics-thin-lens"
        trials={trials}
        onAddTrial={handleRecordTrial}
        onDeleteTrial={onDeleteTrial}
        onClearTrials={onClearTrials}
        studentConclusion={studentConclusion}
        onConclusionChange={onConclusionChange}
        onOpenReport={onOpenReport}
        observationDraft={observationDraft}
        onObservationDraftChange={setObservationDraft}
        isKhmer={isKhmer}
      />

      {/* ================================================================== */}
      {/* 5. CONCEPTUAL ANALYSIS & REVIEW                                    */}
      {/* ================================================================== */}
      <div className="w-full bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm sm:text-base border-b border-slate-100 dark:border-slate-800 pb-3">
          <HelpCircle className="w-4 h-4 text-[#059669]" />
          <span>{isKhmer ? "សំណួរវិភាគ និងពង្រឹងការយល់ដឹង" : "Conceptual Analysis & Review"}</span>
        </div>

        <div className="space-y-3">
          {meta.analysisQuestions.map((q) => {
            const isExpanded = !!expandedAnalysis[q.id];
            return (
              <div
                key={q.id}
                className="p-4 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/40 space-y-2 text-xs"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedAnalysis((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  aria-expanded={isExpanded}
                  className="w-full flex items-start justify-between gap-3 cursor-pointer select-none font-bold text-slate-800 dark:text-slate-200 text-left"
                >
                  <p className="leading-relaxed">{isKhmer ? q.questionKm : q.questionEn}</p>
                  <span className="text-slate-400 p-0.5 shrink-0">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {isExpanded && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed">
                    <p className="text-amber-700 dark:text-amber-300 font-medium">
                      <strong>{isKhmer ? "ជំនួយ៖" : "Hint:"}</strong> {isKhmer ? q.hintKm : q.hintEn}
                    </p>
                    <p className="text-emerald-700 dark:text-emerald-300 font-medium">
                      <strong>{isKhmer ? "ចម្លើយគំរូ៖" : "Sample Answer:"}</strong>{" "}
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
