// ==============================================================================
// ScienceKH — Mendelian Genetics & Punnett Square Virtual Laboratory
// Senior educational biology architecture: 67/33 workspace, 2x2 Punnett matrix,
// empirical Monte Carlo sampling (N=10 to 500) demonstrating statistical sampling variance,
// separated live telemetry, and integrated empirical notebook logging.
// ==============================================================================

import { useState, useMemo } from "react";
import {
  RotateCcw,
  Info,
  Dna,
  Shuffle,
  BarChart3,
  Plus,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import katex from "katex";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess, triggerHapticSelection } from "@/lib/native-mobile";
import { cn, cleanLatexMathString } from "@/lib/utils";
import {
  calculateMonohybridCross,
  SUPPORTED_TRAITS,
  type AllelePair,
} from "@/lib/labs/genetics-engine";
import { VIRTUAL_LABS_METADATA, type LabMode, type LabNotebookTrial } from "./lab-models";
import { GuidedStepViewer } from "./guided-step-viewer";
import { LabNotebook } from "./lab-notebook";

interface GeneticsLabProps {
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

export function GeneticsLab({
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
}: GeneticsLabProps) {
  const meta = VIRTUAL_LABS_METADATA["lab-genetics-punnett"];

  // --- Genetics State ---
  const [selectedTraitId, setSelectedTraitId] = useState<string>("flower_color");
  const [parent1, setParent1] = useState<AllelePair>((initialConfig?.parent1 as AllelePair) || "Aa");
  const [parent2, setParent2] = useState<AllelePair>((initialConfig?.parent2 as AllelePair) || "Aa");
  const [sampleSize, setSampleSize] = useState<number>(Number(initialConfig?.sampleSize) || 50); // N = 10, 50, 100, 500
  const [simRandomTick, setSimRandomTick] = useState<number>(0);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [expandedAnalysis, setExpandedAnalysis] = useState<Record<string, boolean>>({});

  // Calculation Engine
  const calculation = useMemo(() => {
    return calculateMonohybridCross(
      parent1,
      parent2,
      selectedTraitId,
      sampleSize
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTraitId, parent1, parent2, sampleSize, simRandomTick]);

  const {
    trait,
    parent1Gametes,
    parent2Gametes,
    punnettSquare,
    theoreticalGenotypes,
    theoreticalPhenotypes,
    empiricalSample,
    modelAssumptionsKm,
    modelAssumptionsEn,
  } = calculation;

  // Run new Monte Carlo empirical simulation batch
  const handleRerunSample = () => {
    sounds.playPop();
    triggerHapticSelection();
    setSimRandomTick((prev) => prev + 1);
  };

  const resetGenetics = () => {
    sounds.playPop();
    triggerHapticSelection();
    setSelectedTraitId("flower_color");
    setParent1("Aa");
    setParent2("Aa");
    setSampleSize(50);
    setSimRandomTick((prev) => prev + 1);
  };

  // Quick Preset Scenarios
  const applyPresetScenario = (scenario: "f1" | "f2" | "test_cross") => {
    sounds.playPop();
    triggerHapticSelection();
    switch (scenario) {
      case "f1":
        setParent1("AA");
        setParent2("aa");
        break;
      case "f2":
        setParent1("Aa");
        setParent2("Aa");
        break;
      case "test_cross":
        setParent1("Aa");
        setParent2("aa");
        break;
    }
    setSimRandomTick((prev) => prev + 1);
  };

  // Record Cross to Lab Notebook
  const handleRecordTrial = () => {
    sounds.playCorrect(1);
    triggerHapticSuccess();
    onAddTrial({
      labId: "lab-genetics-punnett",
      parameters: {
        "Trait": isKhmer ? trait.nameKm : trait.nameEn,
        "Parent 1": parent1,
        "Parent 2": parent2,
        "Sample Size (N)": sampleSize,
      },
      measurements: {
        "Theo Ratio": isKhmer ? theoreticalPhenotypes.ratioStringKm : theoreticalPhenotypes.ratioStringEn,
        "Emp. Dominant %": `${empiricalSample.dominantPercentage.toFixed(1)}%`,
        "Emp. Recessive %": `${empiricalSample.recessivePercentage.toFixed(1)}%`,
        "Observed Dom": empiricalSample.observedDominant,
        "Observed Rec": empiricalSample.observedRecessive,
      },
      notes: isKhmer ? empiricalSample.sampleVarianceExplanationKm : empiricalSample.sampleVarianceExplanationEn,
    });
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* ================================================================== */}
      {/* 1. PROFESSIONAL TWO-COLUMN WORKSPACE: 67% LEFT | 33% RIGHT         */}
      {/* ================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full">
        {/* ============================================================== */}
        {/* PUNNETT SQUARE + SAMPLING (Order 1 Mobile, 8 Cols Left Desktop)*/}
        {/* ============================================================== */}
        <div className="order-1 lg:col-span-8 lg:row-start-1 flex flex-col gap-4">
          <div className="relative w-full rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden p-4 sm:p-6 text-white space-y-5">
            {/* Top Bar: Cross Status */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs font-bold text-slate-300">
                  {isKhmer ? "ការបង្កាត់ពូជ៖" : "Cross:"}{" "}
                  <strong className="text-cyan-400 font-mono text-sm">
                    {parent1} ♀ × {parent2} ♂
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-slate-400">
                  {isKhmer ? "សមាមាត្រទ្រឹស្តី៖" : "Expected:"}
                </span>
                <span className="text-amber-400 font-bold">
                  {isKhmer ? theoreticalPhenotypes.ratioStringKm : theoreticalPhenotypes.ratioStringEn}
                </span>
              </div>
            </div>

            {/* Split View: 2x2 Punnett Square (Left) + Empirical Sampler (Right) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* 2x2 Punnett Square Matrix (6 Cols) */}
              <div className="md:col-span-6 flex flex-col items-center p-4 bg-slate-950/60 rounded-2xl border border-slate-800">
                <div className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-1.5">
                  <Dna className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{isKhmer ? "តារាងពុណ្ណែត ២×២ (Punnett Matrix)" : "2x2 Punnett Square"}</span>
                </div>

                {/* 2x2 Matrix Grid */}
                <div className="inline-grid grid-cols-3 gap-1.5 p-2 bg-slate-900 rounded-2xl border border-slate-700/80 text-center font-mono">
                  {/* Top-Left Empty Header */}
                  <div className="w-16 h-12 flex items-center justify-center text-[10px] text-slate-500 font-sans font-bold">
                    ♀ \ ♂
                  </div>

                  {/* Parent 2 Gamete Headers (Top Columns) */}
                  {parent2Gametes.map((g, idx) => (
                    <div
                      key={`p2-g-${idx}`}
                      className="w-16 h-12 rounded-xl bg-cyan-950/80 border border-cyan-800/80 text-cyan-300 font-black text-base flex items-center justify-center shadow-xs"
                    >
                      {g}
                    </div>
                  ))}

                  {/* Row 1 */}
                  <div className="w-16 h-16 rounded-xl bg-purple-950/80 border border-purple-800/80 text-purple-300 font-black text-base flex items-center justify-center shadow-xs">
                    {parent1Gametes[0]}
                  </div>
                  {punnettSquare.slice(0, 2).map((cell, idx) => (
                    <div
                      key={`cell-${idx}`}
                      className={cn(
                        "w-16 h-16 rounded-xl flex flex-col items-center justify-center border transition-all",
                        cell.isDominantPhenotype
                          ? "bg-purple-900/50 border-purple-600/70 text-purple-200"
                          : "bg-slate-800/70 border-slate-600/60 text-slate-200"
                      )}
                    >
                      <span className="font-black text-sm">{cell.genotype}</span>
                      <span className="text-[9px] font-sans opacity-75 mt-0.5">
                        {cell.isDominantPhenotype
                          ? isKhmer ? "ត្រួត" : "Dom"
                          : isKhmer ? "លុប" : "Rec"}
                      </span>
                    </div>
                  ))}

                  {/* Row 2 */}
                  <div className="w-16 h-16 rounded-xl bg-purple-950/80 border border-purple-800/80 text-purple-300 font-black text-base flex items-center justify-center shadow-xs">
                    {parent1Gametes[1]}
                  </div>
                  {punnettSquare.slice(2, 4).map((cell, idx) => (
                    <div
                      key={`cell-2-${idx}`}
                      className={cn(
                        "w-16 h-16 rounded-xl flex flex-col items-center justify-center border transition-all",
                        cell.isDominantPhenotype
                          ? "bg-purple-900/50 border-purple-600/70 text-purple-200"
                          : "bg-slate-800/70 border-slate-600/60 text-slate-200"
                      )}
                    >
                      <span className="font-black text-sm">{cell.genotype}</span>
                      <span className="text-[9px] font-sans opacity-75 mt-0.5">
                        {cell.isDominantPhenotype
                          ? isKhmer ? "ត្រួត" : "Dom"
                          : isKhmer ? "លុប" : "Rec"}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="text-[11px] text-slate-400 mt-3 text-center">
                  {isKhmer
                    ? "កូនកាត់ F: "
                    : "Offspring: "}
                  <strong className="text-purple-300">
                    {(theoreticalPhenotypes.dominantRatio * 100).toFixed(0)}%{" "}
                    {isKhmer ? trait.dominantPhenotypeKm : trait.dominantPhenotypeEn}
                  </strong>{" "}
                  :{" "}
                  <strong className="text-slate-300">
                    {(theoreticalPhenotypes.recessiveRatio * 100).toFixed(0)}%{" "}
                    {isKhmer ? trait.recessivePhenotypeKm : trait.recessivePhenotypeEn}
                  </strong>
                </div>
              </div>

              {/* Empirical Monte Carlo Sampler (6 Cols) */}
              <div className="md:col-span-6 flex flex-col gap-3 p-4 bg-slate-950/60 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{isKhmer ? "ការបង្កើតសំណាកជាក់ស្តែង (Monte Carlo)" : "Empirical Sampling"}</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleRerunSample}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer select-none"
                  >
                    <Shuffle className="w-3 h-3 text-emerald-400" />
                    <span>{isKhmer ? "បង្កើតសារជាថ្មី" : "Re-sample"}</span>
                  </button>
                </div>

                {/* Sample Size Switcher */}
                <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-xl border border-slate-800 text-xs">
                  {[10, 50, 100, 500].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setSampleSize(n);
                        sounds.playPop();
                        triggerHapticSelection();
                        setSimRandomTick((prev) => prev + 1);
                      }}
                      className={cn(
                        "flex-1 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer select-none",
                        sampleSize === n
                          ? "bg-emerald-600 text-white shadow-2xs"
                          : "text-slate-400 hover:text-white"
                      )}
                    >
                      N={n}
                    </button>
                  ))}
                </div>

                {/* Comparison Bar: Theoretical vs Empirical */}
                <div className="space-y-3 pt-1 text-xs">
                  {/* Theoretical Probability */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{isKhmer ? "ទ្រឹស្តី (Theoretical)៖" : "Theoretical Expectation:"}</span>
                      <span className="font-mono font-bold text-slate-300">
                        {(theoreticalPhenotypes.dominantRatio * 100).toFixed(1)}% : {(theoreticalPhenotypes.recessiveRatio * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden flex border border-slate-700">
                      <div
                        className="h-full bg-purple-500 transition-all duration-300"
                        style={{ width: `${theoreticalPhenotypes.dominantRatio * 100}%` }}
                      />
                      <div
                        className="h-full bg-slate-400 transition-all duration-300"
                        style={{ width: `${theoreticalPhenotypes.recessiveRatio * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Empirical Simulated Result */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{isKhmer ? `ជាក់ស្តែង N=${sampleSize} (Observed)៖` : `Observed Sample (N=${sampleSize}):`}</span>
                      <span className="font-mono font-bold text-emerald-400">
                        {empiricalSample.dominantPercentage.toFixed(1)}% ({empiricalSample.observedDominant}) : {empiricalSample.recessivePercentage.toFixed(1)}% ({empiricalSample.observedRecessive})
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden flex border border-slate-700">
                      <div
                        className="h-full bg-purple-400 transition-all duration-300"
                        style={{ width: `${empiricalSample.dominantPercentage}%` }}
                      />
                      <div
                        className="h-full bg-slate-300 transition-all duration-300"
                        style={{ width: `${empiricalSample.recessivePercentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Sample Variance Explanation */}
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] leading-relaxed text-slate-300">
                  <span className="text-emerald-400 font-bold block mb-0.5">
                    {isKhmer ? "💡 ការវិភាគគម្លាតស្ថិតិ៖" : "💡 Statistical Analysis:"}
                  </span>
                  {isKhmer
                    ? empiricalSample.sampleVarianceExplanationKm
                    : empiricalSample.sampleVarianceExplanationEn}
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
                {isKhmer ? "លទ្ធផល និងទិន្នន័យវាស់វែងផ្ទាល់ (Live Genetics Results)" : "Live Telemetry Measurements"}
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
              {/* 1. Genotype Ratio */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">សមាមាត្រសេណូទីបទ្រឹស្តី</span>
                <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 mt-0.5">
                  {theoreticalGenotypes.homoDominantRatio * 4}AA : {theoreticalGenotypes.heteroRatio * 4}Aa : {theoreticalGenotypes.homoRecessiveRatio * 4}aa
                </span>
                <span className="text-[10px] text-slate-400 font-mono">1 : 2 : 1</span>
              </div>

              {/* 2. Phenotype Ratio */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">សមាមាត្រភេណូទីបទ្រឹស្តី</span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {isKhmer ? theoreticalPhenotypes.ratioStringKm : theoreticalPhenotypes.ratioStringEn}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">75% : 25%</span>
              </div>

              {/* 3. Observed Empirical Dominant */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">ជាក់ស្តែង N={sampleSize} (ត្រួត)</span>
                <span className="text-sm font-mono font-bold text-purple-600 dark:text-purple-400 mt-0.5">
                  {empiricalSample.observedDominant} ({empiricalSample.dominantPercentage.toFixed(1)}%)
                </span>
              </div>

              {/* 4. Observed Empirical Recessive */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">ជាក់ស្តែង N={sampleSize} (លុប)</span>
                <span className="text-sm font-mono font-bold text-slate-700 dark:text-slate-300 mt-0.5">
                  {empiricalSample.observedRecessive} ({empiricalSample.recessivePercentage.toFixed(1)}%)
                </span>
              </div>
            </div>
          </div>

        {/* ============================================================== */}
        {/* GENETICS CONTROLS (Order 2 Mobile, Right 4 Cols Desktop)       */}
        {/* ============================================================== */}
        <div className="order-2 lg:order-none lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2 flex flex-col gap-4">
          <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="font-black text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
                <Dna className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{isKhmer ? "ការកំណត់ពន្ធុវិទ្យា" : "Genetics Setup"}</span>
              </h2>

              <button
                type="button"
                onClick={resetGenetics}
                title={isKhmer ? "កំណត់ឡើងវិញ" : "Reset Genetics"}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* SECTION A: TRAIT SELECTION */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {isKhmer ? "ក. លក្ខណៈតំណពូជសណ្តែក (Trait)៖" : "A. Select Trait:"}
              </label>

              <div className="space-y-1.5">
                {SUPPORTED_TRAITS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setSelectedTraitId(t.id);
                      sounds.playPop();
                      triggerHapticSelection();
                    }}
                    className={cn(
                      "w-full p-2.5 rounded-2xl text-left text-xs font-bold border transition cursor-pointer select-none",
                      selectedTraitId === t.id
                        ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800 shadow-2xs"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700"
                    )}
                  >
                    <div>{isKhmer ? t.nameKm : t.nameEn}</div>
                    <div className="text-[10px] font-normal opacity-80 mt-0.5">
                      {isKhmer ? `ត្រួត: ${t.dominantPhenotypeKm} | លុប: ${t.recessivePhenotypeKm}` : `Dom: ${t.dominantPhenotypeEn} | Rec: ${t.recessivePhenotypeEn}`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* SECTION B: PARENT 1 GENOTYPE (FEMALE ♀) */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400 block">
                {isKhmer ? "ខ. មេបា ១ (Parent 1 ♀)៖" : "B. Parent 1 Genotype (♀):"}
              </span>

              <div className="grid grid-cols-3 gap-2">
                {(["AA", "Aa", "aa"] as AllelePair[]).map((gt) => (
                  <button
                    key={`p1-${gt}`}
                    type="button"
                    onClick={() => {
                      setParent1(gt);
                      sounds.playPop();
                      triggerHapticSelection();
                    }}
                    className={cn(
                      "p-2 rounded-xl border text-center font-mono font-bold text-sm transition cursor-pointer select-none",
                      parent1 === gt
                        ? "bg-purple-600 text-white border-purple-600 shadow-2xs"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                    )}
                  >
                    <div>{gt}</div>
                    <div className="text-[9px] font-sans font-normal opacity-80">
                      {gt === "AA" ? (isKhmer ? "ពូជសុទ្ធ" : "Homo Dom") : gt === "Aa" ? (isKhmer ? "កាត់" : "Hetero") : (isKhmer ? "លុប" : "Homo Rec")}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* SECTION C: PARENT 2 GENOTYPE (MALE ♂) */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 block">
                {isKhmer ? "គ. មេបា ២ (Parent 2 ♂)៖" : "C. Parent 2 Genotype (♂):"}
              </span>

              <div className="grid grid-cols-3 gap-2">
                {(["AA", "Aa", "aa"] as AllelePair[]).map((gt) => (
                  <button
                    key={`p2-${gt}`}
                    type="button"
                    onClick={() => {
                      setParent2(gt);
                      sounds.playPop();
                      triggerHapticSelection();
                    }}
                    className={cn(
                      "p-2 rounded-xl border text-center font-mono font-bold text-sm transition cursor-pointer select-none",
                      parent2 === gt
                        ? "bg-cyan-600 text-white border-cyan-600 shadow-2xs"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                    )}
                  >
                    <div>{gt}</div>
                    <div className="text-[9px] font-sans font-normal opacity-80">
                      {gt === "AA" ? (isKhmer ? "ពូជសុទ្ធ" : "Homo Dom") : gt === "Aa" ? (isKhmer ? "កាត់" : "Hetero") : (isKhmer ? "លុប" : "Homo Rec")}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* SECTION D: QUICK SCENARIO PRESETS */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {isKhmer ? "ឃ. គំរូពិសោធន៍ប្រឡងបាក់ឌុប៖" : "D. Standard Exam Crosses:"}
              </span>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => applyPresetScenario("f1")}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-[11px] font-medium"
                >
                  F1 (AA × aa)
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetScenario("f2")}
                  className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]"
                >
                  F2 (Aa × Aa)
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetScenario("test_cross")}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-[11px] font-medium"
                >
                  Test (Aa × aa)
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
      {/* 3. MENDEL'S LAWS & MODEL ASSUMPTIONS                               */}
      {/* ================================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
              <Dna className="w-4 h-4 text-purple-500" />
              <span>{isKhmer ? "ក្រឹត្យក្រមទាំងពីររបស់ម៉ង់ដែល (Mendel's Laws)" : "Mendelian Principles"}</span>
            </h3>
            <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded-md">
              Monohybrid
            </span>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-1">
              <strong className="text-purple-700 dark:text-purple-300 block">
                {isKhmer ? "១. ក្រឹត្យក្រមឯកសណ្ឋានភាពជំនាន់ទី ១ (Uniformity of F1)៖" : "1. Uniformity of F1:"}
              </strong>
              <p>
                {isKhmer
                  ? "នៅពេលបង្កាត់មេបាពូជសុទ្ធខុសគ្នាដោយលក្ខណៈផ្ទុយគ្នា (AA x aa) កូនកាត់ F1 ទាំងអស់មានសេណូទីប Aa និងបង្ហាញភេណូទីបត្រួត ១០០%។"
                  : "Crossing pure-breeding parents (AA x aa) yields 100% Aa offspring showing the dominant phenotype."}
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-1">
              <strong className="text-purple-700 dark:text-purple-300 block">
                {isKhmer ? "២. ក្រឹត្យក្រមបំណែងចែកអាឡែល (Law of Segregation)៖" : "2. Law of Segregation:"}
              </strong>
              <p>
                {isKhmer
                  ? "នៅពេលកូនកាត់ Aa បង្កើតហ្គាម៉ែត អាឡែល A និង a បំបែកចេញពីគ្នាដោយស្មើភាព (50% A, 50% a)។ ពេល F1 x F1 បង្កើតបាន F2 តាមសមាមាត្រ ៣ ត្រួត ៖ ១ លុប (3:1)។"
                  : "Alleles segregate equally during gametogenesis (50% A, 50% a), producing a 3:1 phenotypic ratio in F2."}
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
              <Info className="w-4 h-4 text-blue-500" />
              <span>{isKhmer ? "សន្មតិកម្មគំរូ និងច្បាប់ចំនួនធំ (Large Numbers)" : "Assumptions & Law of Large Numbers"}</span>
            </h3>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
              Scientific Method
            </span>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900/60">
              <strong className="text-emerald-900 dark:text-emerald-200 block mb-1">
                {isKhmer ? "• ហេតុអ្វីគំរូតូច (N = 10) មានគម្លាតពីទ្រឹស្តី?" : "• Why do small samples (N = 10) deviate?"}
              </strong>
              {isKhmer
                ? "ការបង្កកំណើតរវាងហ្គាម៉ែតជាព្រឹត្តិការណ៍ចៃដន្យ (ដូចការបោះកាក់)។ គំរូតូច តែងមានគម្លាតចៃដន្យ (Sampling error)។ នៅពេល N កើនដល់ 500 សមាមាត្រជាក់ស្តែងនឹងខិតទៅរក 75% : 25% យ៉ាងជិតស្និទ្ធ។"
                : "Fertilization is a stochastic event (like coin flips). Sampling variance causes deviation in small groups, converging to 3:1 as sample size grows."}
            </div>

            <div className="p-3 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60">
              <strong className="text-blue-900 dark:text-blue-200 block mb-1">
                {isKhmer ? "• សន្មតិកម្មនៃគំរូម៉ង់ដែល៖" : "• Model Assumptions:"}
              </strong>
              {isKhmer
                ? "១. ភាពត្រួតពេញលេញ (Complete Dominance) | ២. អាឡែលបំបែកដោយឯករាជ្យ | ៣. ការបង្កកំណើតចៃដន្យ គ្មានសម្ពាធជម្រើសជាតិ។"
                : "1. Complete dominance | 2. Independent allele segregation | 3. Random fertilization without selection pressure."}
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* 4. LAB NOTEBOOK: OBSERVATION TABLE                                 */}
      {/* ================================================================== */}
      <LabNotebook
        labId="lab-genetics-punnett"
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
          <span>{isKhmer ? "សំណួរវិភាគពន្ធុវិទ្យា (Genetics Analysis Questions)" : "Conceptual Analysis & Review"}</span>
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
