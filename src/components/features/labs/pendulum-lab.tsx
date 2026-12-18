// ==============================================================================
// ScienceKH — Grade 12 Physics Virtual Lab: Simple Pendulum & SHM (Bac II)
// MoEYS Grade 12 (les-g12-phys-04): T = 2*pi*sqrt(L/g), Em = Ek + Ep
// ==============================================================================

import { useState, useMemo, useEffect } from "react";
import { RotateCcw, Plus, Activity, Play, Pause, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess } from "@/lib/native-mobile";
import { cn } from "@/lib/utils";
import { calculatePendulum } from "@/lib/labs/pendulum-engine";
import { VIRTUAL_LABS_METADATA, type LabMode, type LabNotebookTrial } from "./lab-models";
import { GuidedStepViewer } from "./guided-step-viewer";
import { LabNotebook } from "./lab-notebook";

interface PendulumLabProps {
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

export function PendulumLab({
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
}: PendulumLabProps) {
  const meta = VIRTUAL_LABS_METADATA["lab-pendulum-shm"];

  const [lengthM, setLengthM] = useState<number>(Number(initialConfig?.lengthM) || 1.0);
  const [massKg, setMassKg] = useState<number>(Number(initialConfig?.massKg) || 0.5);
  const [gravityMs2, setGravityMs2] = useState<number>(Number(initialConfig?.gravityMs2) || 9.81);
  const [amplitudeDeg, setAmplitudeDeg] = useState<number>(15);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [expandedAnalysis, setExpandedAnalysis] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isPlaying) return;
    let last = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setTimeS((prev) => prev + dt);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const result = useMemo(
    () => calculatePendulum({ lengthM, massKg, gravityMs2, amplitudeDeg, timeS }),
    [lengthM, massKg, gravityMs2, amplitudeDeg, timeS]
  );

  const resetLab = () => {
    sounds.playPop();
    setLengthM(1.0);
    setMassKg(0.5);
    setGravityMs2(9.81);
    setAmplitudeDeg(15);
    setTimeS(0);
    setIsPlaying(true);
  };

  const handleRecordTrial = () => {
    sounds.playCorrect(1);
    triggerHapticSuccess();
    onAddTrial({
      labId: "lab-pendulum-shm",
      parameters: { "L (m)": lengthM, "m (kg)": massKg, "g (m/s²)": gravityMs2 },
      measurements: {
        "T (s)": result.periodS,
        "f (Hz)": result.frequencyHz,
        "Em (J)": result.totalEnergyJ,
      },
    });
  };

  // Pendulum bob geometry
  const pivotX = 280;
  const pivotY = 24;
  const pxLen = 70 + (lengthM / 2.5) * 145;
  const rad = (result.currentAngleDeg * Math.PI) / 180;
  const bobX = pivotX + pxLen * Math.sin(rad);
  const bobY = pivotY + pxLen * Math.cos(rad);
  const bobRadius = 11 + massKg * 4;

  const ekPct = result.totalEnergyJ > 0 ? (result.kineticEnergyJ / result.totalEnergyJ) * 100 : 0;
  const epPct = result.totalEnergyJ > 0 ? (result.potentialEnergyJ / result.totalEnergyJ) * 100 : 0;

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full">
        {/* 1. PENDULUM SIMULATION CANVAS */}
        <div className="order-1 lg:col-span-8 lg:row-start-1 flex flex-col gap-3">
          <div className="relative w-full rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden p-4 sm:p-6 text-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs">
              <span className="font-bold text-violet-300">
                {isKhmer ? "ប៉ោលទោល & ការរក្សាថាមពលមេកានិច" : "Simple Pendulum & Energy Conservation"}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-emerald-400 font-bold mr-1">
                  T = {result.periodS} s
                </span>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? (isKhmer ? "ផ្អាក" : "Pause") : (isKhmer ? "លេង" : "Play")}</span>
                </button>
              </div>
            </div>

            <svg viewBox="0 0 560 270" className="w-full h-auto max-h-[290px] bg-slate-950/60 rounded-2xl border border-slate-800 select-none">
              {/* Support Beam */}
              <rect x="210" y="14" width="140" height="10" rx="4" fill="#475569" />
              {/* Vertical Equilibrium Axis */}
              <line x1={pivotX} y1={pivotY} x2={pivotX} y2="255" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
              {/* String */}
              <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#cbd5e1" strokeWidth="2.5" />
              {/* Bob */}
              <circle cx={bobX} cy={bobY} r={bobRadius} fill="#8b5cf6" stroke="#ddd6fe" strokeWidth="2" />
              <text x={bobX} y={bobY + 4} fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle">
                {massKg}kg
              </text>

              {/* Live Energy Bars (Left) */}
              <g transform="translate(24, 40)">
                <text x="0" y="-8" fill="#94a3b8" fontSize="10" fontWeight="bold">Energy (Ek + Ep)</text>
                <rect x="0" y="5" width="22" height="130" rx="4" fill="#1e293b" />
                <rect x="0" y={135 - (ekPct / 100) * 130} width="22" height={(ekPct / 100) * 130} rx="4" fill="#10b981" />
                <text x="11" y="150" fill="#34d399" fontSize="9" textAnchor="middle">Ek</text>

                <rect x="34" y="5" width="22" height="130" rx="4" fill="#1e293b" />
                <rect x="34" y={135 - (epPct / 100) * 130} width="22" height={(epPct / 100) * 130} rx="4" fill="#38bdf8" />
                <text x="45" y="150" fill="#38bdf8" fontSize="9" textAnchor="middle">Ep</text>
              </g>

              <text x="530" y="40" fill="#cbd5e1" fontSize="11" fontFamily="monospace" textAnchor="end">
                L = {lengthM.toFixed(2)} m
              </text>
              <text x="530" y="58" fill="#a78bfa" fontSize="11" fontFamily="monospace" textAnchor="end">
                θ = {result.currentAngleDeg.toFixed(1)}°
              </text>
            </svg>
          </div>
        </div>

        {/* 2. CONTROLS */}
        <div className="order-2 lg:order-none lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2 flex flex-col gap-4">
          <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="font-black text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
                <Activity className="w-4 h-4 text-violet-600" />
                <span>{isKhmer ? "ផ្ទាំងបញ្ជាប៉ោលទោល" : "Pendulum Controls"}</span>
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
                {isKhmer ? "ក. ទំនាញផែនដី/ភព (Gravity g)៖" : "A. Gravity Preset:"}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { label: "Earth 9.81", g: 9.81 },
                  { label: "Moon 1.62", g: 1.62 },
                  { label: "Mars 3.71", g: 3.71 },
                ].map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setGravityMs2(p.g)}
                    className={cn(
                      "py-2 rounded-xl text-[11px] font-bold border transition cursor-pointer",
                      gravityMs2 === p.g
                        ? "bg-violet-50 dark:bg-violet-950/60 border-violet-400 text-violet-800 dark:text-violet-200"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "ប្រវែងខ្សែ L (m)" : "Length L (m)"}</span>
                  <span className="font-mono text-violet-600">{lengthM.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="2.5"
                  step="0.1"
                  value={lengthM}
                  onChange={(e) => setLengthM(Number(e.target.value))}
                  className="w-full accent-violet-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "ម៉ាសគ្រាប់ប៉ោល m (kg)" : "Bob Mass m (kg)"}</span>
                  <span className="font-mono text-slate-600 dark:text-slate-300">{massKg.toFixed(1)} kg</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="2.0"
                  step="0.2"
                  value={massKg}
                  onChange={(e) => setMassKg(Number(e.target.value))}
                  className="w-full accent-slate-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "មុំអតិបរមា θ₀" : "Amplitude θ₀"}</span>
                  <span className="font-mono text-sky-600">{amplitudeDeg}°</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="25"
                  step="1"
                  value={amplitudeDeg}
                  onChange={(e) => setAmplitudeDeg(Number(e.target.value))}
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

        {/* 3. LIVE TELEMETRY */}
        <div className="order-3 lg:order-none lg:col-span-8 lg:row-start-2 w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-2.5">
            <span className="font-bold text-xs uppercase tracking-wider text-slate-500">
              {isKhmer ? "លទ្ធផលវាស់វែងផ្ទាល់" : "Live Measurements"}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Period T</span>
              <span className="text-sm font-mono font-bold text-violet-600">{result.periodS} s</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Freq f</span>
              <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">{result.frequencyHz} Hz</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">v_max</span>
              <span className="text-sm font-mono font-bold text-emerald-600">{result.maxSpeedMs} m/s</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Em</span>
              <span className="text-sm font-mono font-bold text-sky-600">{result.totalEnergyJ} J</span>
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
            setLengthM(1.0);
            setGravityMs2(9.81);
            setMassKg(currentStepIndex === 0 ? 0.5 : 2.0);
          }}
          isKhmer={isKhmer}
        />
      )}

      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-2xs space-y-3">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-violet-600" />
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
          labId="lab-pendulum-shm"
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
