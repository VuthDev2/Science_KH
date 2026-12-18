// ==============================================================================
// ScienceKH — Collapsible Experiment Guide Component
// Clean, organized academic drawer/accordion containing detailed prerequisites,
// full learning objectives, and experiment instructions without cluttering workspace.
// ==============================================================================

import { useEffect, useState } from "react";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Target,
  GraduationCap,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { VirtualLabMeta } from "./lab-models";

interface ExperimentGuideProps {
  meta: VirtualLabMeta;
  isOpen: boolean;
  onToggle: () => void;
  prioritizeInstructions?: boolean;
  isKhmer?: boolean;
}

export function ExperimentGuide({
  meta,
  isOpen,
  onToggle,
  prioritizeInstructions = false,
  isKhmer = true,
}: ExperimentGuideProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "theory" | "instructions" | "objectives">("overview");

  useEffect(() => {
    if (prioritizeInstructions) setActiveTab("instructions");
  }, [prioritizeInstructions]);

  if (!isOpen) return null;

  return (
    <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden transition-all duration-200 shadow-2xs">
      {/* Header bar to close */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-50/70 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer select-none text-left"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200 truncate">
            {isKhmer ? "សេចក្តីណែនាំពិសោធន៍លម្អិត" : "Detailed Experiment Guide"}
          </span>
          <span className="text-[11px] text-slate-400 hidden sm:inline">
            — {isKhmer ? "ទិដ្ឋភាពទូទៅ ទ្រឹស្តី ការណែនាំ និងគោលបំណង" : "Overview, theory, instructions & objectives"}
          </span>
        </div>

        <div className="flex items-center gap-1 text-xs text-slate-500 font-medium shrink-0">
          <span>{isKhmer ? "បង្រួម" : "Hide"}</span>
          <ChevronUp className="w-4 h-4" />
        </div>
      </button>

      {/* Collapsible Content */}
      <div className="p-4 sm:p-5 border-t border-slate-200/80 dark:border-slate-800 space-y-4">
          {/* Sub-tabs */}
          <div className="flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer select-none",
                activeTab === "overview"
                  ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
              )}
            >
              <span className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                <span>{isKhmer ? "១. ទិដ្ឋភាពទូទៅ" : "1. Overview"}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("theory")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer select-none",
                activeTab === "theory"
                  ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
              )}
            >
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>{isKhmer ? "២. ទ្រឹស្តី" : "2. Theory"}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("instructions")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer select-none",
                activeTab === "instructions"
                  ? "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
              )}
            >
              <span className="flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                <span>{isKhmer ? "៣. ការណែនាំ" : "3. Instructions"}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("objectives")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer select-none",
                activeTab === "objectives"
                  ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
              )}
            >
              <span className="flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                <span>{isKhmer ? "៤. គោលបំណង" : "4. Objectives"}</span>
              </span>
            </button>
          </div>

          {/* Tab 1: Overview */}
          {activeTab === "overview" && (
            <div className="space-y-2 text-xs">
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {isKhmer ? meta.overviewKm : meta.overviewEn}
              </p>
            </div>
          )}

          {/* Tab 2: Scientific theory */}
          {activeTab === "theory" && (
            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {meta.prerequisites.map((p, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-900/50 space-y-1"
                  >
                    <strong className="text-blue-900 dark:text-blue-200 font-bold block">
                      {isKhmer ? p.titleKm : p.titleEn}
                    </strong>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {isKhmer ? p.conceptKm : p.conceptEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Experiment instructions */}
          {activeTab === "instructions" && (
            <div className="space-y-2 text-xs">
              <div className="space-y-1.5">
                {meta.guidedSteps.map((s) => (
                  <div
                    key={s.stepNumber}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[10px] grid place-items-center shrink-0 mt-0.5">
                      {s.stepNumber}
                    </span>
                    <div className="space-y-0.5">
                      <strong className="text-slate-900 dark:text-white font-bold block">
                        {isKhmer ? s.titleKm : s.titleEn}
                      </strong>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        {isKhmer ? s.instructionKm : s.instructionEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Learning objectives */}
          {activeTab === "objectives" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {(isKhmer ? meta.learningObjectivesKm : meta.learningObjectivesEn).map((objective, index) => (
                <div key={index} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span className="text-slate-700 dark:text-slate-300 leading-relaxed">{objective}</span>
                </div>
              ))}
            </div>
          )}
        </div>
    </div>
  );
}
