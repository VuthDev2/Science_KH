// ==============================================================================
// ScienceKH — Streamlined Academic Experiment Header
// Unified compact header card: Subject / Topic / Lesson breadcrumb,
// concise title, 1-line objective, Guided/Free Explore toggle, and tools row.
// ==============================================================================

import {
  Compass,
  Printer,
  BookOpen,
  Atom,
  FlaskConical,
  Dna,
  BookMarked,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSelection } from "@/lib/native-mobile";
import type { LabMode, VirtualLabMeta } from "./lab-models";

interface LabHeaderProps {
  meta: VirtualLabMeta;
  mode: LabMode;
  onModeChange: (mode: LabMode) => void;
  recordedTrialsCount: number;
  onOpenNotebook: () => void;
  onOpenReport: () => void;
  isGuideOpen: boolean;
  onToggleGuide: () => void;
  onOpenLabPicker?: () => void;
  onShareLab?: () => void;
  isKhmer?: boolean;
}

function buildCurriculumBreadcrumb(meta: VirtualLabMeta, isKhmer: boolean): string {
  const subjectLabel =
    meta.discipline === "physics"
      ? isKhmer ? "រូបវិទ្យា" : "Physics"
      : meta.discipline === "chemistry"
        ? isKhmer ? "គីមីវិទ្យា" : "Chemistry"
        : isKhmer ? "ជីវវិទ្យា" : "Biology";

  const rawRef = isKhmer ? meta.curriculumReferenceKm : meta.curriculumReferenceEn;
  const afterDash = rawRef.includes("—") ? rawRef.split("—").slice(1).join("—").trim() : rawRef;
  const parenMatch = afterDash.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (parenMatch) {
    return `${subjectLabel} / ${parenMatch[1].trim()} / ${parenMatch[2].trim()}`;
  }
  return `${subjectLabel} / ${afterDash}`;
}

function getShortTitle(meta: VirtualLabMeta, isKhmer: boolean): string {
  const full = isKhmer ? meta.titleKm : meta.titleEn;
  const split = full.split(/[:៖]/);
  return (split[0] || full).trim();
}

export function LabHeader({
  meta,
  mode,
  onModeChange,
  recordedTrialsCount,
  onOpenNotebook,
  onOpenReport,
  isGuideOpen,
  onToggleGuide,
  onShareLab,
  isKhmer = true,
}: LabHeaderProps) {
  const DisciplineIcon =
    meta.discipline === "physics"
      ? Atom
      : meta.discipline === "chemistry"
        ? FlaskConical
        : Dna;

  const breadcrumb = buildCurriculumBreadcrumb(meta, isKhmer);
  const shortTitle = getShortTitle(meta, isKhmer);

  return (
    <header className="w-full bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 rounded-2xl p-4 sm:px-5 sm:py-4 shadow-2xs space-y-3">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Left: Breadcrumb, Short Title & 1-Line Objective */}
        <div className="space-y-1 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <DisciplineIcon className="w-3.5 h-3.5 text-[#059669] shrink-0" />
            <span className="truncate">{breadcrumb}</span>
          </div>

          <h1 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
            {shortTitle}
          </h1>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl">
            {isKhmer ? meta.learningObjectivesKm[0] : meta.learningObjectivesEn[0]}
          </p>
        </div>

        {/* Right: Mode Toggle + Inline Tools */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-700">
            <button
              type="button"
              onClick={() => {
                onModeChange("guided");
                sounds.playPop();
                triggerHapticSelection();
              }}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer select-none",
                mode === "guided"
                  ? "bg-white dark:bg-slate-700 text-[#059669] dark:text-emerald-300 shadow-2xs"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
              )}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isKhmer ? "មានការណែនាំ" : "Guided"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onModeChange("free_exploration");
                sounds.playPop();
                triggerHapticSelection();
              }}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer select-none",
                mode === "free_exploration"
                  ? "bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-2xs"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
              )}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{isKhmer ? "រុករកសេរី" : "Free Explore"}</span>
            </button>
          </div>

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />

          <button
            type="button"
            onClick={onToggleGuide}
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border",
              isGuideOpen
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-[#059669] border-emerald-300 dark:border-emerald-800"
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50"
            )}
          >
            <BookMarked className="w-3.5 h-3.5 text-[#059669] shrink-0" />
            <span>{isKhmer ? "សៀវភៅណែនាំ" : "Guide"}</span>
          </button>

          <button
            type="button"
            onClick={onOpenNotebook}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#059669] shrink-0" />
            <span>{isKhmer ? "កំណត់ត្រា" : "Notebook"}</span>
            <span className="px-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-[#059669] text-[10px] font-mono">
              {recordedTrialsCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenReport}
            title={isKhmer ? "របាយការណ៍" : "Print Report"}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="hidden sm:inline">{isKhmer ? "របាយការណ៍" : "Report"}</span>
          </button>

          {onShareLab && (
            <button
              type="button"
              onClick={onShareLab}
              title={isKhmer ? "ចែករំលែកតំណភ្ជាប់" : "Share assignment link"}
              aria-label={isKhmer ? "ចែករំលែកតំណភ្ជាប់" : "Share assignment link"}
              className="p-1.5 rounded-xl bg-white dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
