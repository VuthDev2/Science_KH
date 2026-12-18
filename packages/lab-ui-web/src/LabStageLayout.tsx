// ==============================================================================
// @sciencekh/lab-ui-web — Unified 2-Column Lab Stage & Control Panel Shell
// ==============================================================================

import { useState, type ReactNode } from "react";
import { RotateCcw, Volume2, VolumeX, AlertTriangle, Info, BookOpen } from "lucide-react";
import type { LabLocale } from "@lab-core/types";
import { SubjectLabManualModal, type ManualSubject } from "./SubjectLabManualModal";

export interface LabStageLayoutProps {
  locale: LabLocale;
  title: string;
  subtitle?: string;
  muted: boolean;
  onToggleMute: () => void;
  onReset: () => void;
  stage: ReactNode;
  controls: ReactNode;
  alert?: {
    tone: "danger" | "warning" | "success" | "info";
    message: string;
  } | null;
  guideHint?: string;
  showChemManual?: boolean;
  manualSubject?: ManualSubject | null;
}

export function LabStageLayout({
  locale,
  title,
  subtitle,
  muted,
  onToggleMute,
  onReset,
  stage,
  controls,
  alert,
  guideHint,
  showChemManual = false,
  manualSubject = null,
}: LabStageLayoutProps) {
  const isKm = locale === "km";
  const [manualOpen, setManualOpen] = useState(false);
  const resolvedSubject: ManualSubject | null = manualSubject ?? (showChemManual ? "chemistry" : null);

  const alertStyles =
    alert?.tone === "danger"
      ? "bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300"
      : alert?.tone === "warning"
        ? "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300"
        : alert?.tone === "success"
          ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300"
          : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300";

  return (
    <div className="space-y-3 sm:space-y-4 overflow-x-hidden">
      {/* Compact Mission & Action Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-3 sm:px-4">
        <div className="min-w-0">
          <h2 className="font-display text-sm sm:text-base font-black text-slate-900 dark:text-white leading-relaxed sm:leading-snug">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 sm:line-clamp-1 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {resolvedSubject && (
            <button
              type="button"
              onClick={() => setManualOpen(true)}
              className="min-h-[44px] px-3 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-900/50 text-xs font-bold text-[#0F766E] dark:text-teal-300 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isKm ? "សម្ភារ & សុវត្ថិភាព" : "Lab Manual"}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="min-h-[44px] px-3.5 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isKm ? "ចាប់ផ្តើមឡើងវិញ" : "Reset"}</span>
          </button>
        </div>
      </div>

      {/* Main 12-Column Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left: Simulation Bench Stage */}
        <div className="lg:col-span-8 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 sm:p-4 [&_svg]:max-h-[260px] sm:[&_svg]:max-h-[380px] [&_svg]:mx-auto">
          {stage}
        </div>

        {/* Right: Controls, Status & Guided Hint */}
        <div className="lg:col-span-4 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          {alert && (
            <div className={`rounded-xl border px-3 py-2.5 text-xs font-semibold flex items-start gap-2 leading-relaxed ${alertStyles}`}>
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{alert.message}</span>
            </div>
          )}

          <div className="space-y-3">{controls}</div>

          {guideHint && (
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 px-3 py-2.5 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2 leading-relaxed">
              <Info className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
              <span>{guideHint}</span>
            </div>
          )}
        </div>
      </div>

      {resolvedSubject && (
        <SubjectLabManualModal
          subject={resolvedSubject}
          isOpen={manualOpen}
          onClose={() => setManualOpen(false)}
          locale={locale}
        />
      )}
    </div>
  );
}
