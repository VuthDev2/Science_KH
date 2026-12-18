// ==============================================================================
// ScienceKH — Grade 7 Physics Virtual Lab: Density & Water Displacement
// MoEYS Grade 7 (les-g7-phys-03): D = m / V, Sink vs. Float Principle
// ==============================================================================

import { useState, useMemo } from "react";
import { RotateCcw, Plus, Scale, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess, triggerHapticSelection } from "@/lib/native-mobile";
import { cn } from "@/lib/utils";
import { calculateDensity, MATERIAL_PRESETS } from "@/lib/labs/density-engine";
import { VIRTUAL_LABS_METADATA, type LabMode, type LabNotebookTrial } from "./lab-models";
import { GuidedStepViewer } from "./guided-step-viewer";
import { LabNotebook } from "./lab-notebook";

interface DensityLabProps {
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

export function DensityLab({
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
}: DensityLabProps) {
  const meta = VIRTUAL_LABS_METADATA["lab-density-displacement"];

  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(initialConfig ? "custom" : "wood");
  const [massG, setMassG] = useState<number>(Number(initialConfig?.massG) || 70);
  const [volumeCm3, setVolumeCm3] = useState<number>(Number(initialConfig?.volumeCm3) || 100);
  const [initialWaterMl] = useState<number>(100);
  const [isSubmergedInCylinder, setIsSubmergedInCylinder] = useState<boolean>(true);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [expandedAnalysis, setExpandedAnalysis] = useState<Record<string, boolean>>({});

  const activeMaterial = MATERIAL_PRESETS.find((m) => m.id === selectedMaterialId);
  const result = useMemo(
    () => calculateDensity({ massG, objectVolumeCm3: volumeCm3, initialWaterMl }),
    [massG, volumeCm3, initialWaterMl]
  );

  const selectPreset = (presetId: string) => {
    const p = MATERIAL_PRESETS.find((m) => m.id === presetId);
    if (!p) return;
    sounds.playPop();
    triggerHapticSelection();
    setSelectedMaterialId(p.id);
    setMassG(p.defaultMassG);
    setVolumeCm3(+(p.defaultMassG / p.densityGcm3).toFixed(1));
  };

  const resetLab = () => {
    sounds.playPop();
    selectPreset("wood");
    setIsSubmergedInCylinder(true);
  };

  const handleRecordTrial = () => {
    sounds.playCorrect(1);
    triggerHapticSuccess();
    onAddTrial({
      labId: "lab-density-displacement",
      parameters: {
        Material: activeMaterial ? (isKhmer ? activeMaterial.nameKm : activeMaterial.nameEn) : "Custom",
        "m (g)": massG,
        "V (cm³)": volumeCm3,
      },
      measurements: {
        "D (g/cm³)": result.densityGcm3,
        "V_disp (mL)": result.displacedVolumeMl,
        "V2 (mL)": result.finalWaterMl,
        Status: isKhmer ? result.statusKm : result.statusEn,
      },
      notes: isKhmer ? result.statusKm : result.statusEn,
    });
  };

  // Water level height inside SVG cylinder (0 - 300 mL scale)
  const displayWaterMl = isSubmergedInCylinder ? result.finalWaterMl : initialWaterMl;
  const waterTopY = 230 - (Math.min(300, displayWaterMl) / 300) * 165;
  const blockSize = Math.max(26, Math.min(54, 24 + Math.cbrt(volumeCm3) * 4));
  const blockY = !isSubmergedInCylinder
    ? 25
    : result.floats
    ? waterTopY - blockSize * (1 - result.submergedFraction)
    : 228 - blockSize;

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full">
        {/* 1. SIMULATION CANVAS */}
        <div className="order-1 lg:col-span-8 lg:row-start-1 flex flex-col gap-3">
          <div className="relative w-full rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden p-4 sm:p-6 text-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
                <span className="text-xs font-bold text-slate-200">
                  {isKhmer ? result.statusKm : result.statusEn}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setIsSubmergedInCylinder((v) => !v);
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition cursor-pointer"
              >
                {isSubmergedInCylinder
                  ? isKhmer ? "ដាក់លើជញ្ជីង (Weigh)" : "Place on Scale"
                  : isKhmer ? "ដាក់ចូលទឹក (Drop in Water)" : "Drop in Cylinder"}
              </button>
            </div>

            <svg viewBox="0 0 600 270" className="w-full h-auto max-h-[300px] select-none">
              {/* Digital Balance Scale (Left) */}
              <g transform="translate(55, 165)">
                <rect x="0" y="38" width="150" height="44" rx="10" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                <rect x="18" y="28" width="114" height="10" rx="4" fill="#94a3b8" />
                <rect x="28" y="48" width="94" height="24" rx="5" fill="#0f172a" stroke="#0284c7" strokeWidth="1.5" />
                <text x="75" y="64" fill="#38bdf8" fontSize="13" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  {!isSubmergedInCylinder ? `${massG.toFixed(1)} g` : "0.0 g"}
                </text>
                {!isSubmergedInCylinder && (
                  <rect
                    x={75 - blockSize / 2}
                    y={28 - blockSize}
                    width={blockSize}
                    height={blockSize}
                    rx="6"
                    fill={activeMaterial?.colorHex || "#38bdf8"}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                )}
              </g>

              {/* Graduated Cylinder (Right) */}
              <g transform="translate(330, 15)">
                <rect x="45" y="220" width="130" height="14" rx="5" fill="#334155" />
                {/* Water Fill */}
                <rect
                  x="62"
                  y={waterTopY}
                  width="96"
                  height={230 - waterTopY}
                  fill="rgba(56, 189, 248, 0.35)"
                />
                <line x1="62" y1={waterTopY} x2="158" y2={waterTopY} stroke="#38bdf8" strokeWidth="2" />

                {/* Submerged / Floating Block */}
                {isSubmergedInCylinder && (
                  <rect
                    x={110 - blockSize / 2}
                    y={blockY}
                    width={blockSize}
                    height={blockSize}
                    rx="6"
                    fill={activeMaterial?.colorHex || "#38bdf8"}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    className="transition-all duration-300"
                  />
                )}

                {/* Glass Walls & Graduations */}
                <rect x="60" y="35" width="100" height="195" rx="4" fill="none" stroke="#94a3b8" strokeWidth="2" />
                {[50, 100, 150, 200, 250, 300].map((ml) => {
                  const y = 230 - (ml / 300) * 165;
                  return (
                    <g key={ml}>
                      <line x1="60" y1={y} x2="72" y2={y} stroke="#cbd5e1" strokeWidth="1.5" />
                      <text x="54" y={y + 3} fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="end">
                        {ml}
                      </text>
                    </g>
                  );
                })}

                {/* Water Level Badge */}
                <text x="172" y={waterTopY + 4} fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  V = {displayWaterMl} mL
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
                <Scale className="w-4 h-4 text-sky-600" />
                <span>{isKhmer ? "ផ្ទាំងបញ្ជាដង់ស៊ីតេ" : "Density Controls"}</span>
              </h2>
              <button
                type="button"
                onClick={resetLab}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 cursor-pointer"
                title="Reset"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Material Presets */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {isKhmer ? "ក. ជ្រើសរើសសារធាតុ (Material)៖" : "A. Material Presets:"}
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {MATERIAL_PRESETS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => selectPreset(m.id)}
                    className={cn(
                      "px-2.5 py-2 rounded-xl text-[11px] font-bold border text-left transition cursor-pointer flex items-center gap-2",
                      selectedMaterialId === m.id
                        ? "bg-sky-50 dark:bg-sky-950/60 border-sky-400 text-sky-800 dark:text-sky-200"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                    )}
                  >
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: m.colorHex }} />
                    <span className="truncate">{isKhmer ? m.nameKm : m.nameEn}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mass & Volume Sliders */}
            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-600 dark:text-slate-300">{isKhmer ? "ម៉ាស m (g)" : "Mass m (g)"}</span>
                  <span className="font-mono text-sky-600">{massG} g</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="400"
                  step="5"
                  value={massG}
                  onChange={(e) => {
                    setSelectedMaterialId("custom");
                    setMassG(Number(e.target.value));
                  }}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-600 dark:text-slate-300">{isKhmer ? "មាឌ V (cm³)" : "Volume V (cm³)"}</span>
                  <span className="font-mono text-sky-600">{volumeCm3} cm³</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="150"
                  step="5"
                  value={volumeCm3}
                  onChange={(e) => {
                    setSelectedMaterialId("custom");
                    setVolumeCm3(Number(e.target.value));
                  }}
                  className="w-full accent-sky-600 cursor-pointer"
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

        {/* 3. LIVE TELEMETRY (Order 3 Mobile, Left Col2 Desktop) */}
        <div className="order-3 lg:order-none lg:col-span-8 lg:row-start-2 w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
            <span className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isKhmer ? "លទ្ធផលវាស់វែងផ្ទាល់" : "Live Measurements"}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">D = m / V</span>
              <span className="text-sm font-mono font-bold text-sky-600">{result.densityGcm3} g/cm³</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">SI (kg/m³)</span>
              <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">{result.densityKgM3} kg/m³</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">V_disp</span>
              <span className="text-sm font-mono font-bold text-emerald-600">+{result.displacedVolumeMl} mL</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">V₂ Final</span>
              <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">{result.finalWaterMl} mL</span>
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
            if (currentStepIndex === 0) selectPreset("wood");
            if (currentStepIndex === 1) selectPreset("aluminum");
          }}
          isKhmer={isKhmer}
        />
      )}

      {/* Analysis Questions */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-2xs space-y-3">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-sky-600" />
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
          labId="lab-density-displacement"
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
