// ==============================================================================
// ScienceKH — Grade 10 Physics Virtual Lab: Kinematics & Free Fall
// MoEYS Grade 10 (les-g10-phys-01 & 06): v(t) = v0 + at, x(t) = v0*t + 0.5*a*t^2
// ==============================================================================

import { useState, useMemo, useEffect } from "react";
import { RotateCcw, Plus, Gauge, Play, Pause, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess } from "@/lib/native-mobile";
import { calculateKinematics } from "@/lib/labs/kinematics-engine";
import { VIRTUAL_LABS_METADATA, type LabMode, type LabNotebookTrial } from "./lab-models";
import { GuidedStepViewer } from "./guided-step-viewer";
import { LabNotebook } from "./lab-notebook";

interface KinematicsLabProps {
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

export function KinematicsLab({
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
}: KinematicsLabProps) {
  const meta = VIRTUAL_LABS_METADATA["lab-kinematics-motion"];

  const [v0, setV0] = useState<number>(Number(initialConfig?.v0) || 0);
  const [accel, setAccel] = useState<number>(Number(initialConfig?.accel) || 2.0);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [expandedAnalysis, setExpandedAnalysis] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isPlaying) return;
    let last = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setTimeS((prev) => {
        const next = prev + dt;
        if (next >= 6.0) {
          setIsPlaying(false);
          return 6.0;
        }
        return +next.toFixed(2);
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const result = useMemo(
    () => calculateKinematics({ initialVelocityMs: v0, accelerationMs2: accel, elapsedTimeS: timeS }),
    [v0, accel, timeS]
  );

  const resetLab = () => {
    sounds.playPop();
    setIsPlaying(false);
    setTimeS(0);
  };

  const handleRecordTrial = () => {
    sounds.playCorrect(1);
    triggerHapticSuccess();
    onAddTrial({
      labId: "lab-kinematics-motion",
      parameters: { "v0 (m/s)": v0, "a (m/s²)": accel, "t (s)": timeS },
      measurements: {
        "x (m)": result.positionM,
        "v (m/s)": result.velocityMs,
        "v_avg (m/s)": result.averageVelocityMs,
      },
    });
  };

  // Cart position on 0-180m track
  const trackMaxM = Math.max(60, Math.abs(result.trajectory[result.trajectory.length - 1]?.x || 60));
  const cartX = 40 + Math.max(0, Math.min(1, result.positionM / trackMaxM)) * 480;

  // x(t) and v(t) SVG paths
  const maxX = Math.max(20, ...result.trajectory.map((p) => Math.abs(p.x)));
  const maxV = Math.max(10, ...result.trajectory.map((p) => Math.abs(p.v)));
  const toGX = (t: number) => 28 + (t / 6) * 200;
  const xPath = result.trajectory.map((p, i) => `${i === 0 ? "M" : "L"} ${toGX(p.t)} ${125 - (p.x / maxX) * 100}`).join(" ");
  const vPath = result.trajectory.map((p, i) => `${i === 0 ? "M" : "L"} ${toGX(p.t)} ${125 - (p.v / maxV) * 100}`).join(" ");

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full">
        {/* 1. MOTION TRACK + GRAPHS */}
        <div className="order-1 lg:col-span-8 lg:row-start-1 flex flex-col gap-3">
          <div className="relative w-full rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden p-4 sm:p-6 text-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs">
              <span className="font-bold text-indigo-300">
                {isKhmer ? result.motionTypeKm : result.motionTypeEn}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (timeS >= 6.0) setTimeS(0);
                    setIsPlaying((p) => !p);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? (isKhmer ? "ផ្អាក" : "Pause") : (isKhmer ? "ចាប់ផ្តើម" : "Play")}</span>
                </button>
                <button
                  type="button"
                  onClick={resetLab}
                  className="p-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                  title="Reset t=0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Track */}
            <svg viewBox="0 0 560 95" className="w-full h-auto bg-slate-950/60 rounded-2xl border border-slate-800 select-none">
              <line x1="35" y1="68" x2="525" y2="68" stroke="#475569" strokeWidth="3" />
              {/* Cart */}
              <g transform={`translate(${cartX - 20}, 32)`}>
                <rect x="0" y="6" width="40" height="22" rx="5" fill="#6366f1" stroke="#a5b4fc" strokeWidth="1.5" />
                <circle cx="10" cy="31" r="5" fill="#cbd5e1" />
                <circle cx="30" cy="31" r="5" fill="#cbd5e1" />
                <text x="20" y="21" fill="#fff" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  {result.velocityMs}m/s
                </text>
              </g>
              <text x="40" y="85" fill="#94a3b8" fontSize="9" fontFamily="monospace">0 m</text>
              <text x="280" y="85" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                t = {timeS.toFixed(2)} s | x = {result.positionM} m
              </text>
              <text x="520" y="85" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="end">{Math.round(trackMaxM)} m</text>
            </svg>

            {/* Synchronized x(t) and v(t) graphs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-slate-950/60 rounded-2xl border border-slate-800 p-2.5">
                <span className="text-[10px] font-bold text-emerald-400 block mb-1">Position x(t) [m]</span>
                <svg viewBox="0 0 245 145" className="w-full h-auto">
                  <line x1="28" y1="15" x2="28" y2="125" stroke="#475569" strokeWidth="1" />
                  <line x1="28" y1="125" x2="228" y2="125" stroke="#475569" strokeWidth="1" />
                  <path d={xPath} fill="none" stroke="#10b981" strokeWidth="2.5" />
                  <circle cx={toGX(timeS)} cy={125 - (result.positionM / maxX) * 100} r="4.5" fill="#fff" />
                </svg>
              </div>
              <div className="bg-slate-950/60 rounded-2xl border border-slate-800 p-2.5">
                <span className="text-[10px] font-bold text-amber-400 block mb-1">Velocity v(t) [m/s]</span>
                <svg viewBox="0 0 245 145" className="w-full h-auto">
                  <line x1="28" y1="15" x2="28" y2="125" stroke="#475569" strokeWidth="1" />
                  <line x1="28" y1="125" x2="228" y2="125" stroke="#475569" strokeWidth="1" />
                  <path d={vPath} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                  <circle cx={toGX(timeS)} cy={125 - (result.velocityMs / maxV) * 100} r="4.5" fill="#fff" />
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
                <Gauge className="w-4 h-4 text-indigo-600" />
                <span>{isKhmer ? "ផ្ទាំងបញ្ជាស៊ីនេម៉ាទិច" : "Kinematics Controls"}</span>
              </h2>
              <button
                type="button"
                onClick={() => {
                  setV0(0);
                  setAccel(9.81);
                  setTimeS(0);
                  setIsPlaying(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold cursor-pointer"
              >
                {isKhmer ? "ធ្លាក់សេរី g=9.81" : "Free Fall g=9.81"}
              </button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "ល្បឿនដើម v₀ (m/s)" : "Initial Velocity v₀"}</span>
                  <span className="font-mono text-indigo-600">{v0} m/s</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="1"
                  value={v0}
                  onChange={(e) => setV0(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "សំទុះ a (m/s²)" : "Acceleration a"}</span>
                  <span className="font-mono text-indigo-600">{accel} m/s²</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={accel}
                  onChange={(e) => setAccel(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{isKhmer ? "ពេលវេលា t (s)" : "Time Scrub t (s)"}</span>
                  <span className="font-mono text-emerald-600">{timeS.toFixed(2)} s</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  step="0.1"
                  value={timeS}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setTimeS(Number(e.target.value));
                  }}
                  className="w-full accent-emerald-600 cursor-pointer"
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
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Time t</span>
              <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">{timeS.toFixed(2)} s</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Position x</span>
              <span className="text-sm font-mono font-bold text-emerald-600">{result.positionM} m</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Velocity v</span>
              <span className="text-sm font-mono font-bold text-amber-600">{result.velocityMs} m/s</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Avg v</span>
              <span className="text-sm font-mono font-bold text-indigo-600">{result.averageVelocityMs} m/s</span>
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
            setV0(0);
            setAccel(2.0);
            setTimeS(4.0);
            setIsPlaying(false);
          }}
          isKhmer={isKhmer}
        />
      )}

      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-2xs space-y-3">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-indigo-600" />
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
          labId="lab-kinematics-motion"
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
