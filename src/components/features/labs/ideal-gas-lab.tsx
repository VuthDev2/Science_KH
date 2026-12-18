// ==============================================================================
// ScienceKH — Grade 11 Chemistry/Physics Virtual Lab: Ideal Gas Law (PV = nRT)
// MoEYS Grade 11 (les-g11-chem-06): Boyle-Mariotte & PV = nRT
// ==============================================================================

import { useState, useMemo } from "react";
import { RotateCcw, Plus, Thermometer, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess } from "@/lib/native-mobile";
import { calculateIdealGas } from "@/lib/labs/ideal-gas-engine";
import { VIRTUAL_LABS_METADATA, type LabMode, type LabNotebookTrial } from "./lab-models";
import { GuidedStepViewer } from "./guided-step-viewer";
import { LabNotebook } from "./lab-notebook";

interface IdealGasLabProps {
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

export function IdealGasLab({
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
}: IdealGasLabProps) {
  const meta = VIRTUAL_LABS_METADATA["lab-ideal-gas-pv"];

  const [moles, setMoles] = useState<number>(Number(initialConfig?.moles) || 1.0);
  const [volumeLiters, setVolumeLiters] = useState<number>(Number(initialConfig?.volumeLiters) || 10.0);
  const [temperatureK, setTemperatureK] = useState<number>(Number(initialConfig?.temperatureK) || 300);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [expandedAnalysis, setExpandedAnalysis] = useState<Record<string, boolean>>({});

  const result = useMemo(
    () => calculateIdealGas({ moles, volumeLiters, temperatureK }),
    [moles, volumeLiters, temperatureK]
  );

  const resetLab = () => {
    sounds.playPop();
    setMoles(1.0);
    setVolumeLiters(10.0);
    setTemperatureK(300);
  };

  const handleRecordTrial = () => {
    sounds.playCorrect(1);
    triggerHapticSuccess();
    onAddTrial({
      labId: "lab-ideal-gas-pv",
      parameters: { "n (mol)": moles, "V (L)": volumeLiters, "T (K)": temperatureK },
      measurements: {
        "P (atm)": result.pressureAtm,
        "P (kPa)": result.pressureKpa,
        "P·V": result.pvConstant,
      },
    });
  };

  // Piston height mapping (V: 2 - 20 L)
  const chamberHeight = 40 + ((volumeLiters - 2) / 18) * 125;
  const pistonY = 205 - chamberHeight;

  // P-V Isotherm curve
  const maxP = Math.max(10, result.isothermCurve[0]?.pressureAtm || 10);
  const toVX = (v: number) => 28 + ((v - 2) / 18) * 200;
  const toPY = (p: number) => 135 - Math.min(1, p / maxP) * 110;
  const pvPath = result.isothermCurve.map((pt, i) => `${i === 0 ? "M" : "L"} ${toVX(pt.volumeL)} ${toPY(pt.pressureAtm)}`).join(" ");

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full">
        {/* 1. PISTON + P-V ISOTHERM CANVAS */}
        <div className="order-1 lg:col-span-8 lg:row-start-1 flex flex-col gap-3">
          <div className="relative w-full rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden p-4 sm:p-6 text-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs">
              <span className="font-bold text-pink-300">
                {isKhmer ? "ស៊ីឡាំងពីស្តុង & ក្រាប P–V Isotherm" : "Gas Piston & P–V Isotherm"}
              </span>
              <span className="font-mono text-emerald-400 font-bold">
                P = {result.pressureAtm} atm ({result.pressureKpa} kPa)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Piston Chamber */}
              <div className="md:col-span-6 bg-slate-950/60 rounded-2xl border border-slate-800 p-3">
                <svg viewBox="0 0 240 225" className="w-full h-auto select-none">
                  {/* Cylinder */}
                  <rect x="60" y="30" width="120" height="175" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
                  {/* Gas Volume */}
                  <rect x="62" y={pistonY} width="116" height={chamberHeight} fill="rgba(236, 72, 153, 0.18)" />
                  {/* Gas Particles */}
                  {Array.from({ length: Math.round(moles * 10) }).map((_, idx) => {
                    const px = 74 + ((idx * 37 + Math.round(temperatureK)) % 92);
                    const py = pistonY + 12 + ((idx * 29) % Math.max(16, Math.round(chamberHeight - 20)));
                    return <circle key={idx} cx={px} cy={py} r="3.5" fill="#f472b6" />;
                  })}
                  {/* Movable Piston */}
                  <rect x="62" y={pistonY - 10} width="116" height="10" rx="2" fill="#cbd5e1" />
                  <rect x="115" y="10" width="10" height={pistonY - 20} fill="#64748b" />
                  <text x="120" y="218" fill="#cbd5e1" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    V = {volumeLiters.toFixed(1)} L | T = {temperatureK} K
                  </text>
                </svg>
              </div>

              {/* P-V Curve */}
              <div className="md:col-span-6 bg-slate-950/60 rounded-2xl border border-slate-800 p-3">
                <svg viewBox="0 0 245 160" className="w-full h-auto select-none">
                  <line x1="28" y1="20" x2="28" y2="135" stroke="#475569" strokeWidth="1.5" />
                  <line x1="28" y1="135" x2="228" y2="135" stroke="#475569" strokeWidth="1.5" />
                  <path d={pvPath} fill="none" stroke="#ec4899" strokeWidth="2.5" />
                  <circle cx={toVX(volumeLiters)} cy={toPY(result.pressureAtm)} r="5" fill="#10b981" stroke="#fff" strokeWidth="1.5" />
                  <text x="128" y="152" fill="#94a3b8" fontSize="9" textAnchor="middle">Volume V (2–20 L)</text>
                  <text x="14" y="75" fill="#94a3b8" fontSize="9" textAnchor="middle" transform="rotate(-90, 14, 75)">P (atm)</text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* 2. CONTROLS */}
        <div className="order-2 lg:order-none lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2 flex flex-col gap-4">
          <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="font-black text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
                <Thermometer className="w-4 h-4 text-pink-600" />
                <span>{isKhmer ? "ផ្ទាំងបញ្ជាឧស្ម័ន" : "Ideal Gas Controls"}</span>
              </h2>
              <button
                type="button"
                onClick={resetLab}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "មាឌ V (L)" : "Volume V (L)"}</span>
                  <span className="font-mono text-pink-600">{volumeLiters.toFixed(1)} L</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="20"
                  step="0.5"
                  value={volumeLiters}
                  onChange={(e) => setVolumeLiters(Number(e.target.value))}
                  className="w-full accent-pink-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "សីតុណ្ហភាព T (K)" : "Temperature T (K)"}</span>
                  <span className="font-mono text-amber-600">{temperatureK} K ({result.temperatureC}°C)</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="600"
                  step="10"
                  value={temperatureK}
                  onChange={(e) => setTemperatureK(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "បរិមាណម៉ូល n (mol)" : "Moles n (mol)"}</span>
                  <span className="font-mono text-indigo-600">{moles.toFixed(1)} mol</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3.0"
                  step="0.5"
                  value={moles}
                  onChange={(e) => setMoles(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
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
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Pressure P</span>
              <span className="text-sm font-mono font-bold text-pink-600">{result.pressureAtm} atm</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">kPa</span>
              <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">{result.pressureKpa} kPa</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">P · V = nRT</span>
              <span className="text-sm font-mono font-bold text-emerald-600">{result.pvConstant} L·atm</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Temp °C</span>
              <span className="text-sm font-mono font-bold text-amber-600">{result.temperatureC} °C</span>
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
            setMoles(1.0);
            setTemperatureK(300);
            setVolumeLiters(5.0);
          }}
          isKhmer={isKhmer}
        />
      )}

      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-2xs space-y-3">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-pink-600" />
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
          labId="lab-ideal-gas-pv"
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
