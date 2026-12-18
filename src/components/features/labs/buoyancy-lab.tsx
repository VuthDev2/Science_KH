// ==============================================================================
// ScienceKH — Grade 8 Physics Virtual Lab: Archimedes' Buoyancy Principle
// MoEYS Grade 8 (les-g8-phys-02): F_A = rho * V_sub * g, T = P - F_A
// ==============================================================================

import { useState, useMemo } from "react";
import { RotateCcw, Plus, Anchor, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess, triggerHapticSelection } from "@/lib/native-mobile";
import { cn } from "@/lib/utils";
import {
  calculateBuoyancy,
  BUOYANCY_FLUIDS,
  type BuoyancyFluidId,
} from "@/lib/labs/buoyancy-engine";
import { VIRTUAL_LABS_METADATA, type LabMode, type LabNotebookTrial } from "./lab-models";
import { GuidedStepViewer } from "./guided-step-viewer";
import { LabNotebook } from "./lab-notebook";

interface BuoyancyLabProps {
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

export function BuoyancyLab({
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
}: BuoyancyLabProps) {
  const meta = VIRTUAL_LABS_METADATA["lab-archimedes-buoyancy"];

  const [blockMassKg, setBlockMassKg] = useState<number>(Number(initialConfig?.blockMassKg) || 2.0);
  const [blockVolumeLiters, setBlockVolumeLiters] = useState<number>(Number(initialConfig?.blockVolumeLiters) || 1.0);
  const [submergedPercent, setSubmergedPercent] = useState<number>(Number(initialConfig?.submergedPercent) ?? 100);
  const [fluidId, setFluidId] = useState<BuoyancyFluidId>((initialConfig?.fluidId as BuoyancyFluidId) || "water");
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [expandedAnalysis, setExpandedAnalysis] = useState<Record<string, boolean>>({});

  const fluid = BUOYANCY_FLUIDS.find((f) => f.id === fluidId) ?? BUOYANCY_FLUIDS[0];
  const result = useMemo(
    () => calculateBuoyancy({ blockMassKg, blockVolumeLiters, submergedPercent, fluidId }),
    [blockMassKg, blockVolumeLiters, submergedPercent, fluidId]
  );

  const resetLab = () => {
    sounds.playPop();
    setBlockMassKg(2.0);
    setBlockVolumeLiters(1.0);
    setSubmergedPercent(100);
    setFluidId("water");
  };

  const handleRecordTrial = () => {
    sounds.playCorrect(1);
    triggerHapticSuccess();
    onAddTrial({
      labId: "lab-archimedes-buoyancy",
      parameters: {
        Fluid: isKhmer ? fluid.nameKm : fluid.nameEn,
        "m (kg)": blockMassKg,
        "V (L)": blockVolumeLiters,
        "Submerged (%)": submergedPercent,
      },
      measurements: {
        "P Air (N)": result.weightInAirN,
        "F_A (N)": result.buoyantForceN,
        "T App (N)": result.apparentWeightN,
        "V_disp (L)": result.displacedVolumeLiters,
      },
    });
  };

  const waterSurfaceY = 145;
  const blockH = 56;
  const blockY = waterSurfaceY - blockH + (submergedPercent / 100) * (blockH + 35);

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full">
        {/* 1. SIMULATION CANVAS */}
        <div className="order-1 lg:col-span-8 lg:row-start-1 flex flex-col gap-3">
          <div className="relative w-full rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden p-4 sm:p-6 text-white space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs">
              <span className="font-bold text-cyan-300">
                {isKhmer ? "ឌីណាម៉ូម៉ែត្រ & កម្លាំងអាកស៊ីម៉ែត" : "Dynamometer & Archimedes Force Vectors"}
              </span>
              <span className="font-mono text-slate-300">
                T = {result.apparentWeightN} N | F_A = {result.buoyantForceN} N
              </span>
            </div>

            <svg viewBox="0 0 560 270" className="w-full h-auto max-h-[300px] select-none">
              {/* Dynamometer */}
              <rect x="240" y="10" width="40" height="58" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
              <text x="260" y="36" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                {result.apparentWeightN}N
              </text>
              <text x="260" y="54" fill="#94a3b8" fontSize="9" textAnchor="middle">
                T = P - F_A
              </text>
              <line x1="260" y1="68" x2="260" y2={blockY} stroke="#cbd5e1" strokeWidth="2" />

              {/* Fluid Beaker */}
              <rect x="165" y={waterSurfaceY} width="190" height="105" fill={fluid.colorHex} fillOpacity="0.28" />
              <line x1="165" y1={waterSurfaceY} x2="355" y2={waterSurfaceY} stroke={fluid.colorHex} strokeWidth="2" />
              <rect x="163" y="120" width="194" height="132" rx="6" fill="none" stroke="#94a3b8" strokeWidth="2" />

              {/* Hanging Block */}
              <rect x="228" y={blockY} width="64" height={blockH} rx="6" fill="#475569" stroke="#e2e8f0" strokeWidth="1.5" />
              <text x="260" y={blockY + 32} fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
                {blockMassKg} kg
              </text>

              {/* Force Vectors */}
              {/* Downward Weight P */}
              <line x1="242" y1={blockY + blockH / 2} x2="242" y2={blockY + blockH / 2 + 45} stroke="#f43f5e" strokeWidth="3" />
              <text x="234" y={blockY + blockH / 2 + 42} fill="#fb7185" fontSize="10" fontWeight="bold" textAnchor="end">
                P={result.weightInAirN}N
              </text>

              {/* Upward Buoyant Force F_A */}
              {result.buoyantForceN > 0 && (
                <>
                  <line
                    x1="278"
                    y1={blockY + blockH / 2}
                    x2="278"
                    y2={blockY + blockH / 2 - Math.min(52, 15 + result.buoyantForceN * 1.5)}
                    stroke="#10b981"
                    strokeWidth="3"
                  />
                  <text x="286" y={blockY + blockH / 2 - 12} fill="#34d399" fontSize="10" fontWeight="bold">
                    F_A={result.buoyantForceN}N
                  </text>
                </>
              )}

              {/* Overflow Displaced Catch Beaker (Right) */}
              <g transform="translate(390, 175)">
                <rect x="0" y="0" width="85" height="75" rx="6" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
                <rect
                  x="2"
                  y={73 - (result.displacedVolumeLiters / 2.0) * 60}
                  width="81"
                  height={(result.displacedVolumeLiters / 2.0) * 60}
                  fill={fluid.colorHex}
                  fillOpacity="0.4"
                />
                <text x="42" y="-8" fill="#cbd5e1" fontSize="10" textAnchor="middle">
                  V_disp: {result.displacedVolumeLiters} L
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* 2. CONTROLS (Order 2 Mobile, Right 4 Cols Desktop) */}
        <div className="order-2 lg:order-none lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2 flex flex-col gap-4">
          <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="font-black text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
                <Anchor className="w-4 h-4 text-cyan-600" />
                <span>{isKhmer ? "ផ្ទាំងបញ្ជាអាកស៊ីម៉ែត" : "Buoyancy Controls"}</span>
              </h2>
              <button
                type="button"
                onClick={resetLab}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {isKhmer ? "ក. ជ្រើសរើសសន្ទនីយ៍ (Fluid)៖" : "A. Select Fluid:"}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {BUOYANCY_FLUIDS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      triggerHapticSelection();
                      setFluidId(f.id);
                    }}
                    className={cn(
                      "px-2 py-2 rounded-xl text-[11px] font-bold border transition cursor-pointer text-center",
                      fluidId === f.id
                        ? "bg-cyan-50 dark:bg-cyan-950/60 border-cyan-400 text-cyan-800 dark:text-cyan-200"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                    )}
                  >
                    {isKhmer ? f.nameKm.split(" ")[0] : f.nameEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "ជម្រៅលិច (Submersion)" : "Submersion Depth"}</span>
                  <span className="font-mono text-cyan-600">{submergedPercent}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={submergedPercent}
                  onChange={(e) => setSubmergedPercent(Number(e.target.value))}
                  className="w-full accent-cyan-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "ម៉ាសដុំវត្ថុ (m)" : "Block Mass (m)"}</span>
                  <span className="font-mono text-cyan-600">{blockMassKg} kg</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.5"
                  value={blockMassKg}
                  onChange={(e) => setBlockMassKg(Number(e.target.value))}
                  className="w-full accent-cyan-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "មាឌដុំវត្ថុ (V)" : "Block Volume (V)"}</span>
                  <span className="font-mono text-cyan-600">{blockVolumeLiters} L</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.25"
                  value={blockVolumeLiters}
                  onChange={(e) => setBlockVolumeLiters(Number(e.target.value))}
                  className="w-full accent-cyan-600 cursor-pointer"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleRecordTrial}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isKhmer ? "កត់ត្រាទិន្នន័យ (Record Trial)" : "Record Trial to Notebook"}</span>
            </button>
          </div>
        </div>

        {/* 3. LIVE TELEMETRY */}
        <div className="order-3 lg:order-none lg:col-span-8 lg:row-start-2 w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-2.5">
            <span className="font-bold text-xs uppercase tracking-wider text-slate-500">
              {isKhmer ? "លទ្ធផលវាស់វែងផ្ទាល់" : "Live Measurements"}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Weight P</span>
              <span className="text-sm font-mono font-bold text-rose-600">{result.weightInAirN} N</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Buoyant F_A</span>
              <span className="text-sm font-mono font-bold text-emerald-600">{result.buoyantForceN} N</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Apparent T</span>
              <span className="text-sm font-mono font-bold text-cyan-600">{result.apparentWeightN} N</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Fluid ρ</span>
              <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">{result.fluidDensityKgM3} kg/m³</span>
            </div>
          </div>
        </div>
      </div>

      {mode === "guided" && (
        <GuidedStepViewer
          steps={meta.guidedSteps}
          currentStepIndex={currentStepIndex}
          onStepChange={setCurrentStepIndex}
          onApplyPreset={() => {
            setBlockMassKg(2.0);
            setBlockVolumeLiters(1.0);
            setFluidId("water");
            setSubmergedPercent(currentStepIndex === 0 ? 0 : 100);
          }}
          isKhmer={isKhmer}
        />
      )}

      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-2xs space-y-3">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-cyan-600" />
          <span>{isKhmer ? "សំណួរវិភាគបន្ទាប់ពីពិសោធន៍" : "Analysis Questions"}</span>
        </h3>
        {meta.analysisQuestions.map((q) => {
          const isOpen = expandedAnalysis[q.id];
          return (
            <div key={q.id} className="rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden">
              <button
                type="button"
                onClick={() => setExpandedAnalysis((p) => ({ ...p, [q.id]: !p[q.id] }))}
                className="w-full flex items-center justify-between px-4 py-3 text-left text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <span>{isKhmer ? q.questionKm : q.questionEn}</span>
                {isOpen ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
              </button>
              {isOpen && (
                <div className="px-4 py-3 bg-slate-50/70 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                  {isKhmer ? q.sampleAnswerKm : q.sampleAnswerEn}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div id="lab-notebook-section">
        <LabNotebook
          labId="lab-archimedes-buoyancy"
          trials={trials}
          onAddTrial={handleRecordTrial}
          onDeleteTrial={onDeleteTrial}
          onClearTrials={onClearTrials}
          studentConclusion={studentConclusion}
          onConclusionChange={onConclusionChange}
          onOpenReport={onOpenReport}
          isKhmer={isKhmer}
        />
      </div>
    </div>
  );
}
