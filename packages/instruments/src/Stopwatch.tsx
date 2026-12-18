// ==============================================================================
// @sciencekh/instruments — Realistic Bench Stopwatch
// Injects human reaction-time error (~+/-0.15 s) when the student stops timing.
// ==============================================================================

import { useState } from "react";
import { Play, Square, RotateCcw, Flag } from "lucide-react";
import { applyReactionTimeNoise } from "@lab-core/noise-service";
import { formatLabNumber } from "@lab-core/i18n";
import type { LabLocale } from "@lab-core/types";

export interface StopwatchProps {
  /** Current simulation time in seconds */
  simTime: number;
  locale: LabLocale;
  khmerNumerals?: boolean;
  highlighted?: boolean;
  onCaptureTime?: (measuredSeconds: number) => void;
}

export function Stopwatch({
  simTime,
  locale,
  khmerNumerals = false,
  highlighted = false,
  onCaptureTime,
}: StopwatchProps) {
  const isKhmer = locale === "km";
  const [startSimTime, setStartSimTime] = useState<number | null>(null);
  const [stoppedElapsed, setStoppedElapsed] = useState<number | null>(null);
  const [laps, setLaps] = useState<number[]>([]);

  const isTiming = startSimTime !== null;
  const displayedTime = isTiming
    ? Math.max(0, simTime - startSimTime)
    : stoppedElapsed ?? 0;

  const handleStartStop = () => {
    if (!isTiming) {
      setStartSimTime(simTime);
      setStoppedElapsed(null);
    } else {
      const rawElapsed = Math.max(0.05, simTime - startSimTime);
      const noisy = applyReactionTimeNoise(rawElapsed, 0.15);
      setStartSimTime(null);
      setStoppedElapsed(noisy);
      onCaptureTime?.(noisy);
    }
  };

  const handleLap = () => {
    if (!isTiming) return;
    const rawElapsed = Math.max(0.05, simTime - startSimTime);
    const noisy = applyReactionTimeNoise(rawElapsed, 0.15);
    setLaps((prev) => [noisy, ...prev].slice(0, 5));
  };

  const handleReset = () => {
    setStartSimTime(null);
    setStoppedElapsed(null);
    setLaps([]);
  };

  return (
    <div
      className={`rounded-xl border p-3.5 bg-white dark:bg-slate-900 transition ${
        highlighted
          ? "border-amber-500 ring-2 ring-amber-400/30"
          : "border-slate-200 dark:border-slate-800"
      }`}
      role="region"
      aria-label={isKhmer ? "នាឡិកាកំណត់ពេល" : "Stopwatch"}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
          {isKhmer ? "នាឡិកាកំណត់ពេល (Stopwatch)" : "Bench Stopwatch"}
        </span>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
          ±0.15 s
        </span>
      </div>

      {/* LCD Readout */}
      <div className="rounded-lg bg-slate-950 text-emerald-400 font-mono text-2xl font-bold tracking-wider text-center py-2.5 px-3 mb-3 tabular-nums">
        {formatLabNumber(displayedTime, { decimals: 2, khmerNumerals })} s
      </div>

      {/* Tactile Controls (>=44px height for touch & full keyboard access) */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={handleStartStop}
          className={`min-h-[44px] rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
            isTiming
              ? "bg-red-600 hover:bg-red-700 text-white"
              : "bg-[#0F766E] hover:bg-[#0D655E] text-white"
          }`}
          aria-label={isTiming ? (isKhmer ? "ឈប់" : "Stop") : (isKhmer ? "ចាប់ផ្តើម" : "Start")}
        >
          {isTiming ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isTiming ? (isKhmer ? "ឈប់" : "Stop") : (isKhmer ? "ចាប់" : "Start")}</span>
        </button>

        <button
          type="button"
          onClick={handleLap}
          disabled={!isTiming}
          className="min-h-[44px] rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-40 inline-flex items-center justify-center gap-1 cursor-pointer"
          aria-label={isKhmer ? "កត់ជុំ" : "Lap"}
        >
          <Flag className="w-3.5 h-3.5" />
          <span>{isKhmer ? "ជុំ" : "Lap"}</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="min-h-[44px] rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 inline-flex items-center justify-center gap-1 cursor-pointer"
          aria-label={isKhmer ? "សូន្យ" : "Reset"}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{isKhmer ? "សូន្យ" : "Zero"}</span>
        </button>
      </div>

      {laps.length > 0 && (
        <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
          {laps.map((lap, idx) => (
            <span
              key={`lap-${idx}`}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              #{laps.length - idx}: {formatLabNumber(lap, { decimals: 2, khmerNumerals })}s
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
