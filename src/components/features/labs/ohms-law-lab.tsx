// ==============================================================================
// ScienceKH — Grade 9 Physics Virtual Lab: Ohm's Law & DC Circuits
// MoEYS Grade 9 Brevet Prep (les-g9-phys-01 & 02): U = R * I, Series & Parallel
// ==============================================================================

import { useState, useMemo } from "react";
import { RotateCcw, Plus, Zap, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess, triggerHapticSelection } from "@/lib/native-mobile";
import { cn } from "@/lib/utils";
import { calculateOhmsLaw, type CircuitTopology } from "@/lib/labs/ohms-law-engine";
import { VIRTUAL_LABS_METADATA, type LabMode, type LabNotebookTrial } from "./lab-models";
import { GuidedStepViewer } from "./guided-step-viewer";
import { LabNotebook } from "./lab-notebook";

interface OhmsLawLabProps {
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

export function OhmsLawLab({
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
}: OhmsLawLabProps) {
  const meta = VIRTUAL_LABS_METADATA["lab-ohms-law-circuit"];

  const [voltageV, setVoltageV] = useState<number>(Number(initialConfig?.voltageV) || 12);
  const [r1Ohm, setR1Ohm] = useState<number>(Number(initialConfig?.r1Ohm) || 24);
  const [r2Ohm, setR2Ohm] = useState<number>(Number(initialConfig?.r2Ohm) || 24);
  const [topology, setTopology] = useState<CircuitTopology>((initialConfig?.topology as CircuitTopology) || "single");
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [expandedAnalysis, setExpandedAnalysis] = useState<Record<string, boolean>>({});

  const result = useMemo(
    () => calculateOhmsLaw({ voltageV, r1Ohm, r2Ohm, topology }),
    [voltageV, r1Ohm, r2Ohm, topology]
  );

  const resetLab = () => {
    sounds.playPop();
    setVoltageV(12);
    setR1Ohm(24);
    setR2Ohm(24);
    setTopology("single");
  };

  const handleRecordTrial = () => {
    sounds.playCorrect(1);
    triggerHapticSuccess();
    onAddTrial({
      labId: "lab-ohms-law-circuit",
      parameters: {
        Topology: topology,
        "U (V)": voltageV,
        "R1 (Ω)": r1Ohm,
        ...(topology !== "single" ? { "R2 (Ω)": r2Ohm } : {}),
      },
      measurements: {
        "R_eq (Ω)": result.equivalentResistanceOhm,
        "I (A)": result.totalCurrentA,
        "P (W)": result.powerWatts,
      },
    });
  };

  // U-I Graph Mapping
  const gW = 240;
  const gH = 160;
  const toX = (v: number) => 30 + (v / 24) * 195;
  const maxI = Math.max(2.5, result.uiCurve[result.uiCurve.length - 1]?.currentA || 2.5);
  const toY = (i: number) => 135 - (i / maxI) * 115;
  const uiPath = result.uiCurve.map((p, idx) => `${idx === 0 ? "M" : "L"} ${toX(p.voltageV)} ${toY(p.currentA)}`).join(" ");

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full">
        {/* 1. CIRCUIT + U-I GRAPH CANVAS */}
        <div className="order-1 lg:col-span-8 lg:row-start-1 flex flex-col gap-3">
          <div className="relative w-full rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden p-4 sm:p-6 text-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs">
              <span className="font-bold text-amber-300">
                {isKhmer ? "សៀគ្វីអគ្គិសនី DC & ក្រាប U–I" : "DC Circuit & U–I Characteristic"}
              </span>
              <span className="font-mono text-emerald-400 font-bold">
                I = {result.totalCurrentA} A ({result.totalCurrentMa} mA)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Circuit Schematic (7 cols) */}
              <div className="md:col-span-7 bg-slate-950/60 rounded-2xl border border-slate-800 p-3">
                <svg viewBox="0 0 320 200" className="w-full h-auto select-none">
                  {/* Outer Loop */}
                  <rect x="45" y="35" width="230" height="130" rx="8" fill="none" stroke="#475569" strokeWidth="3" />

                  {/* Parallel Branch if parallel */}
                  {topology === "parallel" && (
                    <line x1="120" y1="82" x2="245" y2="82" stroke="#475569" strokeWidth="3" />
                  )}

                  {/* Battery Left */}
                  <rect x="33" y="80" width="24" height="40" fill="#0f172a" />
                  <line x1="35" y1="92" x2="55" y2="92" stroke="#facc15" strokeWidth="4" />
                  <line x1="40" y1="106" x2="50" y2="106" stroke="#facc15" strokeWidth="2.5" />
                  <text x="20" y="104" fill="#facc15" fontSize="11" fontFamily="monospace" fontWeight="bold">
                    {voltageV}V
                  </text>

                  {/* Ammeter Bottom */}
                  <circle cx="160" cy="165" r="16" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
                  <text x="160" y="169" fill="#34d399" fontSize="11" fontWeight="bold" textAnchor="middle">
                    A
                  </text>

                  {/* Resistor R1 */}
                  <rect x={topology === "series" ? "115" : "145"} y="23" width="54" height="24" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                  <text x={topology === "series" ? "142" : "172"} y="39" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                    R1:{r1Ohm}Ω
                  </text>

                  {/* Resistor R2 */}
                  {topology === "series" && (
                    <>
                      <rect x="190" y="23" width="54" height="24" rx="5" fill="#1e293b" stroke="#a855f7" strokeWidth="2" />
                      <text x="217" y="39" fill="#c084fc" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                        R2:{r2Ohm}Ω
                      </text>
                    </>
                  )}
                  {topology === "parallel" && (
                    <>
                      <rect x="145" y="70" width="54" height="24" rx="5" fill="#1e293b" stroke="#a855f7" strokeWidth="2" />
                      <text x="172" y="86" fill="#c084fc" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                        R2:{r2Ohm}Ω
                      </text>
                    </>
                  )}
                </svg>
              </div>

              {/* U-I Graph (5 cols) */}
              <div className="md:col-span-5 bg-slate-950/60 rounded-2xl border border-slate-800 p-3">
                <svg viewBox={`0 0 ${gW} ${gH}`} className="w-full h-auto select-none">
                  <line x1="30" y1="20" x2="30" y2="135" stroke="#475569" strokeWidth="1.5" />
                  <line x1="30" y1="135" x2="225" y2="135" stroke="#475569" strokeWidth="1.5" />
                  <path d={uiPath} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                  <circle cx={toX(voltageV)} cy={toY(result.totalCurrentA)} r="5" fill="#10b981" stroke="#fff" strokeWidth="1.5" />
                  <text x="130" y="152" fill="#94a3b8" fontSize="9" textAnchor="middle">
                    Voltage U (0–24 V)
                  </text>
                  <text x="16" y="75" fill="#94a3b8" fontSize="9" textAnchor="middle" transform="rotate(-90, 16, 75)">
                    I (A)
                  </text>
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
                <Zap className="w-4 h-4 text-amber-500" />
                <span>{isKhmer ? "ផ្ទាំងបញ្ជាសៀគ្វី" : "Circuit Controls"}</span>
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
                {isKhmer ? "ក. ប្រភេទសៀគ្វី (Topology)៖" : "A. Circuit Topology:"}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(["single", "series", "parallel"] as CircuitTopology[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      triggerHapticSelection();
                      setTopology(t);
                    }}
                    className={cn(
                      "py-2 rounded-xl text-[11px] font-bold border transition cursor-pointer capitalize",
                      topology === t
                        ? "bg-amber-50 dark:bg-amber-950/60 border-amber-400 text-amber-800 dark:text-amber-200"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                    )}
                  >
                    {t === "single" ? (isKhmer ? "ទោល" : "Single") : t === "series" ? (isKhmer ? "ស៊េរី" : "Series") : (isKhmer ? "ខ្នែង" : "Parallel")}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "តង់ស្យុង U (V)" : "Voltage U (V)"}</span>
                  <span className="font-mono text-amber-600">{voltageV} V</span>
                </div>
                <input
                  type="range"
                  min="1.5"
                  max="24"
                  step="1.5"
                  value={voltageV}
                  onChange={(e) => setVoltageV(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>R₁ (Ω)</span>
                  <span className="font-mono text-sky-600">{r1Ohm} Ω</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="1"
                  value={r1Ohm}
                  onChange={(e) => setR1Ohm(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              {topology !== "single" && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>R₂ (Ω)</span>
                    <span className="font-mono text-purple-600">{r2Ohm} Ω</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="1"
                    value={r2Ohm}
                    onChange={(e) => setR2Ohm(Number(e.target.value))}
                    className="w-full accent-purple-600 cursor-pointer"
                  />
                </div>
              )}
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
              <span className="text-[10px] uppercase font-bold text-slate-400 block">R_eq</span>
              <span className="text-sm font-mono font-bold text-sky-600">{result.equivalentResistanceOhm} Ω</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Current I</span>
              <span className="text-sm font-mono font-bold text-emerald-600">{result.totalCurrentA} A</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Power P</span>
              <span className="text-sm font-mono font-bold text-amber-600">{result.powerWatts} W</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">V₁ / V₂</span>
              <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">
                {result.v1Volts}V {topology !== "single" ? `/ ${result.v2Volts}V` : ""}
              </span>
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
            if (currentStepIndex === 0) {
              setTopology("single");
              setVoltageV(12);
              setR1Ohm(24);
            } else {
              setTopology("parallel");
              setVoltageV(12);
              setR1Ohm(20);
              setR2Ohm(20);
            }
          }}
          isKhmer={isKhmer}
        />
      )}

      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-2xs space-y-3">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-amber-500" />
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
          labId="lab-ohms-law-circuit"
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
