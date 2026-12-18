// ==============================================================================
// ScienceKH — Compact Lesson Navigation Sidebar
// Replaces cluttered action cards with a calm, collapsible textbook outline:
//   A. Reading Progress (scroll/section progress & status)
//   B. On This Lesson (anchored Table of Contents)
//   C. Related Resources (Virtual Lab, Reference Library, Prev/Next lessons)
// ==============================================================================

import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  PanelRightClose,
  PanelRightOpen,
  BookOpen,
  FlaskConical,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Bookmark,
} from "lucide-react";
import type { CuratedLesson } from "@/lib/curriculum/types";
import type { ReferenceEntry } from "@/types/reference-library";
import type { LessonTocItem } from "./lesson-toc";
import { cn } from "@/lib/utils";
import { sounds } from "@/lib/sound-effects";

interface LessonNavigationSidebarProps {
  items: LessonTocItem[];
  activeSectionId: string;
  scrollProgress: number;
  isCompleted: boolean;
  isKhmer: boolean;
  labId?: string;
  relatedReferences: ReferenceEntry[];
  prevLesson: CuratedLesson | null;
  nextLesson: CuratedLesson | null;
  onSelectSection: (id: string) => void;
  onCollapse?: () => void;
}

export function LessonNavigationSidebar({
  items,
  activeSectionId,
  scrollProgress,
  isCompleted,
  isKhmer,
  labId,
  relatedReferences,
  prevLesson,
  nextLesson,
  onSelectSection,
  onCollapse,
}: LessonNavigationSidebarProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(false);

  const activeItem = items.find((i) => i.id === activeSectionId) || items[0];

  if (!onCollapse && internalCollapsed) {
    return (
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            sounds.playPop();
            setInternalCollapsed(false);
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 text-xs font-semibold text-[#111827] dark:text-slate-200 hover:border-[#059669] transition shadow-2xs cursor-pointer"
          aria-label={isKhmer ? "បង្ហាញមាតិកាមេរៀន" : "Expand lesson navigation"}
        >
          <PanelRightOpen className="h-4 w-4 text-[#059669]" />
          <span>{isKhmer ? "មាតិកាមេរៀន" : "Lesson Outline"}</span>
        </button>
      </div>
    );
  }

  return (
    <nav
      aria-label={isKhmer ? "ការរុករកក្នុងមេរៀន" : "Lesson Navigation"}
      className="rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-[#F8FAFC]/70 dark:bg-slate-900 divide-y divide-[#E5EAF0] dark:divide-slate-800"
    >
      {/* A. Reading Progress */}
      <div className="p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            {isKhmer ? "វឌ្ឍនភាពអាន" : "Reading Progress"}
          </span>
          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              if (onCollapse) {
                onCollapse();
              } else {
                setInternalCollapsed(true);
              }
            }}
            className="p-1 rounded-lg text-[#64748B] hover:text-[#111827] dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 transition cursor-pointer"
            title={isKhmer ? "បង្រួម" : "Collapse sidebar"}
            aria-label={isKhmer ? "បង្រួម" : "Collapse sidebar"}
          >
            <PanelRightClose className="h-4 w-4" />
          </button>
        </div>

        <div className="w-full h-1.5 rounded-full bg-[#F8FAFC] dark:bg-slate-800 overflow-hidden border border-[#E5EAF0]/60 dark:border-slate-700">
          <div
            className="h-full bg-[#059669] transition-all duration-200 rounded-full"
            style={{ width: `${Math.max(4, Math.min(100, scrollProgress))}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-[#64748B] truncate max-w-[165px]">
            {activeItem?.title}
          </span>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1 text-[#059669] font-semibold shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{isKhmer ? "បានអានចប់" : "Completed"}</span>
            </span>
          ) : (
            <span className="font-mono text-[11px] font-semibold text-[#64748B] shrink-0">
              {Math.round(scrollProgress)}%
            </span>
          )}
        </div>
      </div>

      {/* B. On This Lesson (Table of Contents) */}
      <div className="p-4 space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
          {isKhmer ? "ក្នុងមេរៀននេះ" : "On This Lesson"}
        </span>
        <ul className="space-y-0.5">
          {items.map((item) => {
            const isActive = item.id === activeSectionId;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={cn(
                    "w-full text-left py-1.5 rounded-lg text-xs transition-colors cursor-pointer flex items-start gap-2",
                    item.level === 3 ? "pl-5 pr-2" : "px-2",
                    isActive
                      ? "bg-[#ECFDF5] dark:bg-emerald-950/40 text-[#059669] dark:text-emerald-400 font-semibold"
                      : "text-[#64748B] dark:text-slate-400 hover:text-[#111827] dark:hover:text-slate-200 hover:bg-[#F8FAFC] dark:hover:bg-slate-800/60",
                  )}
                >
                  <span
                    className={cn(
                      "mt-1.5 h-1.5 w-1.5 rounded-full shrink-0",
                      isActive ? "bg-[#059669]" : "bg-transparent",
                    )}
                  />
                  <span className="leading-snug line-clamp-2">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* C. Related Resources */}
      {(labId || relatedReferences.length > 0 || prevLesson || nextLesson) && (
        <div className="p-4 space-y-2.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
            {isKhmer ? "ឯកសារពាក់ព័ន្ធ" : "Related Resources"}
          </span>

          <div className="space-y-1.5">
            {labId && (
              <Link
                to="/labs"
                search={{ lab: labId }}
                onClick={() => sounds.playPop()}
                className="flex items-center gap-2 px-2.5 py-2 rounded-xl border border-[#E5EAF0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 hover:border-[#059669] text-xs font-semibold text-[#111827] dark:text-slate-200 transition"
              >
                <FlaskConical className="h-3.5 w-3.5 text-[#059669] shrink-0" />
                <span className="truncate">
                  {isKhmer ? "បន្ទប់ពិសោធន៍ពាក់ព័ន្ធ" : "Related Virtual Lab"}
                </span>
              </Link>
            )}

            {relatedReferences.map((ref) => (
              <Link
                key={ref.id}
                to="/reference/$referenceId"
                params={{ referenceId: ref.slug || ref.id }}
                onClick={() => sounds.playPop()}
                className="flex items-center gap-2 px-2.5 py-2 rounded-xl border border-[#E5EAF0] dark:border-slate-800 hover:border-[#059669] text-xs text-[#111827] dark:text-slate-200 transition"
              >
                <Bookmark className="h-3.5 w-3.5 text-[#64748B] shrink-0" />
                <span className="truncate">
                  {isKhmer ? ref.originalTitleKh : ref.titleEn || ref.originalTitleKh}
                </span>
              </Link>
            ))}

            {prevLesson && (
              <Link
                to="/lessons/$lessonId"
                params={{ lessonId: prevLesson.id }}
                onClick={() => sounds.playPop()}
                className="flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs text-[#64748B] hover:text-[#111827] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-slate-800/60 transition"
              >
                <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  {isKhmer ? prevLesson.title_km : prevLesson.title_en}
                </span>
              </Link>
            )}

            {nextLesson && (
              <Link
                to="/lessons/$lessonId"
                params={{ lessonId: nextLesson.id }}
                onClick={() => sounds.playPop()}
                className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs text-[#059669] dark:text-emerald-400 font-semibold hover:bg-[#ECFDF5] dark:hover:bg-emerald-950/40 transition"
              >
                <span className="truncate flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">
                    {isKhmer ? nextLesson.title_km : nextLesson.title_en}
                  </span>
                </span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
