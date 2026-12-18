// ==============================================================================
// ScienceKH — Desktop Contextual Right Sidebar (បារចំហៀងស្តាំកុំព្យូទ័រ)
// Minimalist, accurate supporting sidebar structured into 2 core sections:
// A. Weekly Progress (Real weekly study activity across Mon–Sun UTC+7)
// B. Quick References (Bookmarked, recently viewed, and lesson-related records)
// ==============================================================================

import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import {
  CalendarDays,
  Check,
  Bookmark,
  BookOpen,
  ChevronRight,
  Clock,
} from "lucide-react";
import { useProfile } from "@/lib/use-profile";
import { toKhmerNumeral } from "@/lib/i18n";
import { sounds } from "@/lib/sound-effects";
import { cn } from "@/lib/utils";
import { ReferenceRepository } from "@/services/supabase/reference.repository";
import { REFERENCE_TYPE_LABELS, type ReferenceEntry } from "@/types/reference-library";

interface DesktopRightSidebarProps {
  children?: ReactNode;
}

export function DesktopRightSidebar({ children }: DesktopRightSidebarProps) {
  return (
    <aside
      className="hidden xl:block w-[280px] shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto no-scrollbar space-y-4 pb-8"
      aria-label="Contextual Study Assistant"
    >
      {children}
    </aside>
  );
}

const WEEK_DAYS = [
  { key: "mon", labelKm: "ច", labelEn: "M" },
  { key: "tue", labelKm: "អ", labelEn: "T" },
  { key: "wed", labelKm: "ព", labelEn: "W" },
  { key: "thu", labelKm: "ព្រ", labelEn: "T" },
  { key: "fri", labelKm: "សុ", labelEn: "F" },
  { key: "sat", labelKm: "ស", labelEn: "S" },
  { key: "sun", labelKm: "អា", labelEn: "S" },
];

/**
 * Returns YYYY-MM-DD dates for the current Cambodia (UTC+7) Monday–Sunday week.
 */
function getCurrentWeekDatesUtc7() {
  const nowUtc7 = new Date(Date.now() + 7 * 3600 * 1000);
  const todayStr = nowUtc7.toISOString().slice(0, 10);
  const utcDay = nowUtc7.getUTCDay(); // 0 = Sun, 1 = Mon ...
  const mondayOffset = utcDay === 0 ? -6 : 1 - utcDay;

  return WEEK_DAYS.map((day, idx) => {
    const d = new Date(nowUtc7.getTime() + (mondayOffset + idx) * 86_400_000);
    const dateStr = d.toISOString().slice(0, 10);
    return {
      ...day,
      dateStr,
      isToday: dateStr === todayStr,
    };
  });
}

export interface HomeRightSidebarWidgetsProps {
  studentGrade: number;
  studentStream?: "science" | "social";
  weeklyStudyDates?: string[];
  lessonsTouchedThisWeek?: number;
  gradeCompletedLessons?: number;
  gradeTotalLessons?: number;
  activeLesson?: {
    id: string;
    title_km: string;
    title_en: string;
    subject?: {
      slug?: string;
      name_km: string;
      name_en: string;
    };
  };
}

interface ContextualReferenceItem {
  entry: ReferenceEntry;
  contextTag: "saved" | "recent" | "related";
}

export function HomeRightSidebarWidgets({
  studentGrade,
  studentStream = "science",
  weeklyStudyDates = [],
  lessonsTouchedThisWeek = 0,
  gradeCompletedLessons = 0,
  gradeTotalLessons = 0,
  activeLesson,
}: HomeRightSidebarWidgetsProps) {
  const { lang } = useProfile();
  const isKhmer = lang === "km";

  // Actual Mon–Sun weekly study activity from database timestamps
  const weeklyActivity = useMemo(() => {
    const activeDatesSet = new Set(weeklyStudyDates);
    const weekDays = getCurrentWeekDatesUtc7().map((day) => ({
      ...day,
      completed: activeDatesSet.has(day.dateStr),
    }));
    const activeDaysCount = weekDays.filter((d) => d.completed).length;
    return { weekDays, activeDaysCount };
  }, [weeklyStudyDates]);

  // Client-side bookmark & recent view IDs from ReferenceRepository
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);

  useEffect(() => {
    setBookmarkedIds(Array.from(ReferenceRepository.getBookmarkedIds()));
    setRecentIds(ReferenceRepository.getRecentReferenceIds());
  }, [studentGrade, activeLesson?.id]);

  // Authentic Quick References: Bookmarked -> Recently Viewed -> Lesson-Related
  const quickReferences = useMemo<ContextualReferenceItem[]>(() => {
    const allEntries = ReferenceRepository.getMasterReferenceEntries();
    const byIdentifier = new Map<string, ReferenceEntry>();
    for (const e of allEntries) {
      byIdentifier.set(e.id, e);
      if (e.slug) byIdentifier.set(e.slug, e);
    }

    const picked = new Map<string, ContextualReferenceItem>();
    const MAX_ITEMS = 4;

    // 1. Bookmarked references (prioritize current grade/subject if any)
    for (const id of bookmarkedIds) {
      if (picked.size >= MAX_ITEMS) break;
      const entry = byIdentifier.get(id);
      if (entry && !picked.has(entry.id)) {
        picked.set(entry.id, { entry, contextTag: "saved" });
      }
    }

    // 2. Recently viewed references
    for (const id of recentIds) {
      if (picked.size >= MAX_ITEMS) break;
      const entry = byIdentifier.get(id);
      if (entry && !picked.has(entry.id)) {
        picked.set(entry.id, { entry, contextTag: "recent" });
      }
    }

    // 3. References matching the student's current lesson / subject & grade
    if (picked.size < MAX_ITEMS) {
      const targetSubject = activeLesson?.subject?.slug;
      const lessonWords = `${activeLesson?.title_en || ""} ${activeLesson?.title_km || ""}`
        .toLowerCase()
        .split(/[\s,.:;()/-]+/)
        .filter((w) => w.length >= 3);

      const candidates = allEntries
        .filter((entry) => {
          if (picked.has(entry.id)) return false;
          if (!entry.grades.includes(studentGrade)) return false;
          if (
            studentGrade >= 10 &&
            entry.streamApplicability !== "all" &&
            entry.streamApplicability !== studentStream
          ) {
            return false;
          }
          if (targetSubject && entry.subjectSlug !== targetSubject) return false;
          return true;
        })
        .sort((a, b) => {
          const score = (entry: ReferenceEntry) => {
            let s = 0;
            const hay = `${entry.titleEn} ${entry.originalTitleKh} ${entry.keyTerms.join(" ")} ${entry.tags.join(" ")}`.toLowerCase();
            for (const w of lessonWords) {
              if (hay.includes(w)) s += 3;
            }
            return s;
          };
          return score(b) - score(a);
        });

      for (const entry of candidates) {
        if (picked.size >= MAX_ITEMS) break;
        picked.set(entry.id, { entry, contextTag: "related" });
      }
    }

    return Array.from(picked.values());
  }, [bookmarkedIds, recentIds, studentGrade, studentStream, activeLesson]);

  const contextTagLabel = (tag: ContextualReferenceItem["contextTag"]) => {
    if (tag === "saved") return isKhmer ? "បានរក្សាទុក" : "Saved";
    if (tag === "recent") return isKhmer ? "មើលថ្មីៗ" : "Recent";
    return isKhmer ? "ទាក់ទងមេរៀន" : "Lesson";
  };

  return (
    <div className="space-y-4">
      {/* ================================================================== */}
      {/* SECTION A: WEEKLY PROGRESS                                         */}
      {/* Real weekly study days & lesson activity (minimal XP/streak focus) */}
      {/* ================================================================== */}
      <section className="p-4 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-[#059669] dark:text-emerald-400 grid place-items-center shrink-0 border border-emerald-200/60 dark:border-emerald-800/60">
              <CalendarDays className="h-3.5 w-3.5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-900 dark:text-white block leading-tight">
                {isKhmer ? "វឌ្ឍនភាពប្រចាំសប្តាហ៍" : "Weekly Progress"}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5 tabular-nums">
                {weeklyActivity.activeDaysCount > 0 || lessonsTouchedThisWeek > 0
                  ? isKhmer
                    ? `${toKhmerNumeral(weeklyActivity.activeDaysCount)} ថ្ងៃសិក្សា · ${toKhmerNumeral(lessonsTouchedThisWeek)} មេរៀន`
                    : `${weeklyActivity.activeDaysCount} ${weeklyActivity.activeDaysCount === 1 ? "active day" : "active days"} · ${lessonsTouchedThisWeek} ${lessonsTouchedThisWeek === 1 ? "lesson" : "lessons"}`
                  : isKhmer
                    ? "មិនទាន់មានសកម្មភាពសប្តាហ៍នេះ"
                    : "No activity recorded this week"}
              </span>
            </div>
          </div>
        </div>

        {/* 7-Day Real Activity Strip (Mon–Sun UTC+7) */}
        <div className="grid grid-cols-7 gap-1 pt-2 border-t border-slate-100 dark:border-slate-800/80">
          {weeklyActivity.weekDays.map((day) => (
            <div key={day.key} className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  "text-[10px] font-semibold",
                  day.isToday ? "text-[#059669] dark:text-emerald-400" : "text-slate-400"
                )}
              >
                {isKhmer ? day.labelKm : day.labelEn}
              </span>
              <div
                className={cn(
                  "grid h-6 w-6 place-items-center rounded-full text-xs transition-colors",
                  day.completed
                    ? "bg-[#059669] text-white font-bold"
                    : day.isToday
                      ? "border-2 border-[#059669]/60 text-[#059669] bg-emerald-50/50 dark:bg-emerald-950/30"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                )}
              >
                {day.completed ? (
                  <Check className="h-3 w-3 stroke-[3]" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                )}
              </div>
            </div>
          ))}
        </div>

        {gradeTotalLessons > 0 && (
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            <span>{isKhmer ? `ថ្នាក់ទី ${toKhmerNumeral(studentGrade)}` : `Grade ${studentGrade} curriculum`}</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {gradeCompletedLessons}/{gradeTotalLessons} {isKhmer ? "បានបញ្ចប់" : "completed"}
            </span>
          </div>
        )}
      </section>

      {/* ================================================================== */}
      {/* SECTION B: QUICK REFERENCES                                        */}
      {/* Bookmarked, recently viewed, and current-lesson references         */}
      {/* ================================================================== */}
      <section className="p-4 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="h-7 w-7 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 grid place-items-center shrink-0 border border-slate-200/70 dark:border-slate-700">
              <BookOpen className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold text-slate-900 dark:text-white block leading-tight truncate">
                {isKhmer ? "ឯកសារយោងរហ័ស" : "Quick References"}
              </span>
              <span className="text-[11px] text-slate-400 block mt-0.5 truncate">
                {isKhmer ? "រក្សាទុក ថ្មីៗ និងតាមមេរៀន" : "Saved, recent & lesson guides"}
              </span>
            </div>
          </div>
          <Link
            to="/reference"
            search={{ grade: studentGrade }}
            onClick={() => sounds.playPop()}
            className="text-[11px] font-bold text-[#059669] hover:underline flex items-center gap-0.5 shrink-0 cursor-pointer"
          >
            <span>{isKhmer ? "ទាំងអស់" : "View all"}</span>
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>

        {quickReferences.length > 0 ? (
          <div className="space-y-1.5">
            {quickReferences.map(({ entry, contextTag }) => {
              const sc = (entry.structuredContent || {}) as {
                plainExpression?: string;
                symbol?: string;
              };
              const snippet = sc.plainExpression || sc.symbol;
              const typeMeta = REFERENCE_TYPE_LABELS[entry.referenceType];
              return (
                <Link
                  key={entry.id}
                  to="/reference/$referenceId"
                  params={{ referenceId: entry.slug || entry.id }}
                  onClick={() => sounds.playPop()}
                  className="p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:border-[#059669]/50 transition flex items-start justify-between gap-2 text-xs group cursor-pointer"
                >
                  <div className="min-w-0 space-y-0.5">
                    <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#059669] transition truncate block text-[11.5px] leading-snug">
                      {isKhmer ? entry.originalTitleKh : entry.titleEn}
                    </span>
                    <span className="text-[10.5px] text-slate-500 dark:text-slate-400 block truncate">
                      {snippet ? snippet : isKhmer ? typeMeta?.labelKm : typeMeta?.labelEn}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 font-semibold shrink-0 bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200/70 dark:border-slate-700 mt-0.5">
                    {contextTag === "saved" && (
                      <Bookmark className="h-2.5 w-2.5 text-amber-500 fill-amber-500" />
                    )}
                    {contextTag === "recent" && <Clock className="h-2.5 w-2.5 text-slate-400" />}
                    <span>{contextTagLabel(contextTag)}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            <p>
              {isKhmer
                ? "រក្សាទុកនិយមន័យ ច្បាប់ ឬរូបមន្តពីបណ្ណាល័យ ដើម្បីចូលមើលរហ័សនៅទីនេះ។"
                : "Bookmark definitions, rules, or formulas in the Reference Library for quick access here."}
            </p>
            <Link
              to="/reference"
              search={{ grade: studentGrade }}
              onClick={() => sounds.playPop()}
              className="inline-flex items-center gap-1 mt-1.5 font-bold text-[#059669] hover:underline cursor-pointer"
            >
              <span>{isKhmer ? "រុករកបណ្ណាល័យ" : "Browse Reference Library"}</span>
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
