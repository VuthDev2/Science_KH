// ==============================================================================
// ScienceKH — Lesson Completion & Progression Footer
// Placed cleanly at the end of the lesson reading area:
//   - Short lesson summary
//   - Mark Lesson Complete action (allows revisiting completed lessons)
//   - Knowledge-check / Quiz action
//   - Previous & Next lesson progression
// ==============================================================================

import { Link } from "@tanstack/react-router";
import { Check, CheckCircle2, ChevronLeft, ChevronRight, HelpCircle, Loader2 } from "lucide-react";
import type { CuratedLesson } from "@/lib/curriculum/types";
import { sounds } from "@/lib/sound-effects";
import { cn } from "@/lib/utils";

interface LessonCompletionFooterProps {
  summary?: string | null;
  isCompleted: boolean;
  isCompleting: boolean;
  isKhmer: boolean;
  xpReward?: number;
  prevLesson: CuratedLesson | null;
  nextLesson: CuratedLesson | null;
  onMarkComplete: () => void;
  onTakeQuiz: () => void;
}

export function LessonCompletionFooter({
  summary,
  isCompleted,
  isCompleting,
  isKhmer,
  xpReward,
  prevLesson,
  nextLesson,
  onMarkComplete,
  onTakeQuiz,
}: LessonCompletionFooterProps) {
  return (
    <section
      id="lesson-summary-footer"
      className="scroll-mt-24 pt-4 sm:pt-5 border-t border-[#E5EAF0] dark:border-slate-800 space-y-3 sm:space-y-4"
    >
      {/* Short Lesson Summary */}
      <div className="space-y-1.5 sm:space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-[#111827] dark:text-white">
            {isKhmer ? "សង្ខេបខ្លឹមសារមេរៀន" : "Lesson Summary"}
          </h3>
          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>{isKhmer ? "បានអានចប់ • អាចមើលឡើងវិញបាន" : "Completed • Revisit anytime"}</span>
            </span>
          )}
        </div>

        {summary && (
          <p className="font-sans text-base sm:text-[15px] leading-relaxed text-[#64748B] dark:text-slate-300">
            {summary}
          </p>
        )}

        {/* Completion & Quiz Actions */}
        <div className="pt-0 sm:pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          {!isCompleted ? (
            <button
              type="button"
              onClick={onMarkComplete}
              disabled={isCompleting}
              className={cn(
                "min-h-11 px-4 py-2 rounded-lg border border-[#E5EAF0] dark:border-slate-700 hover:border-[#059669] text-[#111827] dark:text-white font-semibold text-sm leading-relaxed sm:leading-normal flex items-center justify-center gap-2 transition cursor-pointer active:scale-[0.99]",
                isCompleting && "opacity-60 cursor-wait",
              )}
            >
              {isCompleting ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#059669]" />
              ) : (
                <Check className="h-4 w-4 text-[#059669]" />
              )}
              <span>{isKhmer ? "បានអានចប់មេរៀននេះ" : "Mark Lesson Complete"}</span>
              {xpReward ? (
                <span className="text-xs font-normal text-[#64748B]">(+{xpReward} XP)</span>
              ) : null}
            </button>
          ) : (
            <div className="min-h-11 px-4 py-2 rounded-lg border border-[#059669]/30 text-[#059669] dark:text-emerald-400 font-semibold text-sm flex items-center justify-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              <span>{isKhmer ? "បានបញ្ចប់ការអានមេរៀន" : "Lesson Completed"}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onTakeQuiz}
            className="min-h-11 px-4 py-2 rounded-lg bg-[#059669] hover:bg-emerald-700 text-white font-semibold text-sm leading-relaxed sm:leading-normal flex items-center justify-center gap-2 transition cursor-pointer active:scale-[0.99]"
          >
            <HelpCircle className="h-4 w-4" />
            <span>{isKhmer ? "ធ្វើតេស្តសាកល្បងចំណេះដឹង" : "Take Knowledge Check Quiz"}</span>
          </button>
        </div>
      </div>

      {/* Previous & Next Lesson Progression */}
      {(prevLesson || nextLesson) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 sm:gap-y-0">
          {prevLesson ? (
            <Link
              to="/lessons/$lessonId"
              params={{ lessonId: prevLesson.id }}
              onClick={() => sounds.playPop()}
              className="group min-h-11 border-t border-[#E5EAF0] dark:border-slate-800 py-3 hover:text-[#059669] transition flex items-center gap-3"
            >
              <ChevronLeft className="h-4 w-4 text-[#64748B] group-hover:text-[#059669] shrink-0 transition" />
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider leading-relaxed sm:leading-normal text-[#64748B] block">
                  {isKhmer ? "មេរៀនមុន" : "Previous Lesson"}
                </span>
                <span className="text-sm font-bold leading-relaxed sm:leading-normal text-[#111827] dark:text-white truncate block">
                  {isKhmer ? prevLesson.title_km : prevLesson.title_en}
                </span>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextLesson && (
            <Link
              to="/lessons/$lessonId"
              params={{ lessonId: nextLesson.id }}
              onClick={() => sounds.playPop()}
              className="group min-h-11 border-t border-[#E5EAF0] dark:border-slate-800 py-3 hover:text-[#059669] transition flex items-center justify-between gap-3"
            >
              <div className="min-w-0 text-left">
                <span className="text-[11px] font-semibold uppercase tracking-wider leading-relaxed sm:leading-normal text-[#059669] block">
                  {isKhmer ? "មេរៀនបន្ទាប់" : "Next Lesson"}
                </span>
                <span className="text-sm font-bold leading-relaxed sm:leading-normal text-[#111827] dark:text-white truncate block">
                  {isKhmer ? nextLesson.title_km : nextLesson.title_en}
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-[#059669] shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
