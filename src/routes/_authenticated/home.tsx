// ==============================================================================
// ScienceKH — Unified Home Route (ទំព័រដើម ScienceKH)
// MOBILE (< 1024px): 100% Exact Original Mobile UI from HEAD (69da624)
// DESKTOP (>= 1024px): Modern SaaS 3-Column Academic Learning Dashboard
// ==============================================================================

import { createFileRoute, Link } from "@tanstack/react-router";
import { ScienceMascot } from "@/components/ui/science-mascot";
import { StudentGiftModal } from "@/components/features/rewards/student-gift-modal";
import {
  loadStudentGifts,
  canClaimDailyGift,
  pickMysteryGift,
  claimStudentGift,
  getTodayDateKey,
  getScienceKhDailyChestInfo,
  type StudentGiftState,
} from "@/lib/student-gifts";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState, useEffect } from "react";
import * as Icons from "lucide-react";
import {
  Flame,
  UserRound,
  BookOpen,
  ChevronRight,
  Heart,
  Coins,
  Compass,
  Trophy,
  Target,
  ArrowRight,
  Layers,
  Clock,
  FileText,
  Atom,
  FlaskConical,
  Dna,
  Calculator,
  Globe2,
  Languages,
  Landmark,
  Laptop,
  Scale,
  GraduationCap,
  ChevronDown,
  Check,
  CheckCircle2,
} from "lucide-react";
import { GradePickerSheet } from "@/components/features/curriculum/grade-picker-sheet";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { useProfile } from "@/lib/use-profile";
import { BottomNav } from "@/components/bottom-nav";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { tx, toKhmerNumeral } from "@/lib/i18n";
import { AppShell } from "@/components/layout/app-shell";
import { ScienceLogo } from "@/components/brand/science-logo";
import { HomeRightSidebarWidgets } from "@/components/layout/desktop-right-sidebar";
import { ALL_CURATED_LESSONS, getCuratedLesson } from "@/lib/curriculum";
import { MOEYS_UNITS_REGISTRY } from "@/lib/curriculum/units";
import { getStudentProgress } from "@/lib/gamification.functions";
import { sounds } from "@/lib/sound-effects";
import { checkAndTriggerStreakGuardian } from "@/lib/streak-guardian";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/home")({
  head: () => ({ meta: [{ title: "Home — ScienceKH" }] }),
  component: HomePage,
});

// Official MoEYS National Curriculum Disciplines (Desktop Grid)
const ALL_DISCIPLINES = [
  {
    slug: "mathematics",
    nameKm: "គណិតវិទ្យា",
    nameEn: "Mathematics",
    icon: Calculator,
    iconColor: "text-blue-600 dark:text-blue-400",
    iconBg: "bg-blue-50 dark:bg-blue-950/60 border-blue-100 dark:border-blue-900/50",
    progressColor: "bg-blue-600 dark:bg-blue-500",
    cardBorder: "hover:border-blue-400/50",
  },
  {
    slug: "physics",
    nameKm: "រូបវិទ្យា",
    nameEn: "Physics",
    icon: Atom,
    iconColor: "text-purple-600 dark:text-purple-400",
    iconBg: "bg-purple-50 dark:bg-purple-950/60 border-purple-100 dark:border-purple-900/50",
    progressColor: "bg-purple-600 dark:bg-purple-500",
    cardBorder: "hover:border-purple-400/50",
  },
  {
    slug: "chemistry",
    nameKm: "គីមីវិទ្យា",
    nameEn: "Chemistry",
    icon: FlaskConical,
    iconColor: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-100 dark:border-emerald-900/50",
    progressColor: "bg-emerald-600 dark:bg-emerald-500",
    cardBorder: "hover:border-emerald-400/50",
  },
  {
    slug: "biology",
    nameKm: "ជីវវិទ្យា",
    nameEn: "Biology",
    icon: Dna,
    iconColor: "text-teal-600 dark:text-teal-400",
    iconBg: "bg-teal-50 dark:bg-teal-950/60 border-teal-100 dark:border-teal-900/50",
    progressColor: "bg-teal-600 dark:bg-teal-500",
    cardBorder: "hover:border-teal-400/50",
  },
  {
    slug: "khmer",
    nameKm: "ភាសាខ្មែរ",
    nameEn: "Khmer Literature",
    icon: BookOpen,
    iconColor: "text-rose-600 dark:text-rose-400",
    iconBg: "bg-rose-50 dark:bg-rose-950/60 border-rose-100 dark:border-rose-900/50",
    progressColor: "bg-rose-600 dark:bg-rose-500",
    cardBorder: "hover:border-rose-400/50",
  },
  {
    slug: "history",
    nameKm: "ប្រវត្តិវិទ្យា",
    nameEn: "History",
    icon: Landmark,
    iconColor: "text-amber-700 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-950/60 border-amber-100 dark:border-amber-900/50",
    progressColor: "bg-amber-600 dark:bg-amber-500",
    cardBorder: "hover:border-amber-400/50",
  },
  {
    slug: "geography",
    nameKm: "ភូមិវិទ្យា",
    nameEn: "Geography",
    icon: Compass,
    iconColor: "text-teal-700 dark:text-teal-400",
    iconBg: "bg-teal-50 dark:bg-teal-950/60 border-teal-100 dark:border-teal-900/50",
    progressColor: "bg-teal-600 dark:bg-teal-500",
    cardBorder: "hover:border-teal-400/50",
  },
  {
    slug: "english",
    nameKm: "ភាសាអង់គ្លេស",
    nameEn: "English",
    icon: Languages,
    iconColor: "text-indigo-600 dark:text-indigo-400",
    iconBg: "bg-indigo-50 dark:bg-indigo-950/60 border-indigo-100 dark:border-indigo-900/50",
    progressColor: "bg-indigo-600 dark:bg-indigo-500",
    cardBorder: "hover:border-indigo-400/50",
  },
  {
    slug: "earth",
    nameKm: "ផែនដីវិទ្យា",
    nameEn: "Earth Science",
    icon: Globe2,
    iconColor: "text-amber-600 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-950/60 border-amber-100 dark:border-amber-900/50",
    progressColor: "bg-amber-600 dark:bg-amber-500",
    cardBorder: "hover:border-amber-400/50",
  },
  {
    slug: "ict",
    nameKm: "ព័ត៌មានវិទ្យា (ICT)",
    nameEn: "ICT & Computing",
    icon: Laptop,
    iconColor: "text-cyan-600 dark:text-cyan-400",
    iconBg: "bg-cyan-50 dark:bg-cyan-950/60 border-cyan-100 dark:border-cyan-900/50",
    progressColor: "bg-cyan-600 dark:bg-cyan-500",
    cardBorder: "hover:border-cyan-400/50",
  },
  {
    slug: "morality",
    nameKm: "សីលធម៌-ពលរដ្ឋ",
    nameEn: "Moral & Civics",
    icon: Scale,
    iconColor: "text-emerald-700 dark:text-emerald-300",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-100 dark:border-emerald-900/50",
    progressColor: "bg-emerald-600 dark:bg-emerald-500",
    cardBorder: "hover:border-emerald-400/50",
  },
];

// Fallback MoEYS subjects for mobile tiles if database is slow
const DEFAULT_MOBILE_SUBJECTS = [
  { id: "sub-math", slug: "mathematics", name_en: "Mathematics", name_km: "គណិតវិទ្យា", icon: "Calculator", sort_order: 1 },
  { id: "sub-phys", slug: "physics", name_en: "Physics", name_km: "រូបវិទ្យា", icon: "Atom", sort_order: 2 },
  { id: "sub-chem", slug: "chemistry", name_en: "Chemistry", name_km: "គីមីវិទ្យា", icon: "FlaskConical", sort_order: 3 },
  { id: "sub-bio", slug: "biology", name_en: "Biology", name_km: "ជីវវិទ្យា", icon: "Dna", sort_order: 4 },
];

function HomePage() {
  const { user } = useAuth();
  const { data: profile, lang } = useProfile();
  const isKhmer = lang === "km";

  // Desktop active student grade & stream state
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const [selectedStream, setSelectedStream] = useState<"science" | "social">("science");

  const studentGrade = selectedGrade ?? profile?.grade ?? 12;

  // Streak Guardian: Check daily retention risk & dispatch 7:00 PM reminder if inactive
  useEffect(() => {
    if (profile) {
      checkAndTriggerStreakGuardian(
        profile.display_name || profile.full_name || (isKhmer ? "សិស្ស" : "Student"),
        profile.streak_days || 1,
        isKhmer
      );
    }
  }, [profile, isKhmer]);

  // Mobile subjects query (exact same query as HEAD)
  const { data: dbSubjects } = useQuery({
    queryKey: ["subjects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("subjects")
        .select("id, slug, name_en, name_km, icon, sort_order")
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const subjects = (dbSubjects && dbSubjects.length > 0) ? dbSubjects : DEFAULT_MOBILE_SUBJECTS;

  // Mobile in-progress lessons query (exact same query as HEAD)
  const { data: inProgress } = useQuery({
    queryKey: ["in-progress", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("lesson_progress")
        .select("status, updated_at, lesson:lessons(id, title_en, title_km, estimated_minutes)")
        .eq("user_id", user!.id)
        .eq("status", "in_progress")
        .order("updated_at", { ascending: false })
        .limit(2);
      if (error) throw error;
      return data;
    },
  });

  // Query published DB lessons for active grade (consistent with /lessons catalog)
  const { data: dbGradeLessons } = useQuery({
    queryKey: ["home-grade-lessons", studentGrade],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from("lessons")
          .select(
            "id, title_en, title_km, summary_en, summary_km, grade, estimated_minutes, xp_reward, sort_order, subject:subjects(slug, name_en, name_km)"
          )
          .eq("is_published", true)
          .eq("grade", studentGrade)
          .order("sort_order", { ascending: true });
        if (error || !data) return [];
        return data;
      } catch {
        return [];
      }
    },
    staleTime: 60_000,
  });

  // Real lesson progress from Supabase (full rows with updated_at for weekly activity & recents)
  const { data: lessonProgressRows } = useQuery({
    queryKey: ["home-lesson-progress-rows", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("lesson_progress")
        .select(
          "lesson_id, status, updated_at, lesson:lessons(id, title_en, title_km, estimated_minutes, grade, subject:subjects(slug, name_en, name_km))"
        )
        .eq("user_id", user!.id)
        .order("updated_at", { ascending: false });
      if (error || !data) return [];
      return data;
    },
    staleTime: 30_000,
  });

  // ServerFn progress fallback for completed/in-progress IDs
  const { data: studentProgress } = useQuery({
    queryKey: ["student-progress", user?.id],
    enabled: !!user,
    queryFn: async () => {
      try {
        return await getStudentProgress({ data: undefined });
      } catch {
        return { completedIds: [] as string[], inProgressIds: [] as string[] };
      }
    },
    staleTime: 30_000,
  });

  // Completed & in-progress sets synchronized with Supabase + offline localStorage (matching /lessons)
  const { completedIdsSet, inProgressIdsSet } = useMemo(() => {
    const completed = new Set<string>(studentProgress?.completedIds ?? []);
    const inProg = new Set<string>(studentProgress?.inProgressIds ?? []);

    if (lessonProgressRows) {
      for (const row of lessonProgressRows) {
        if (row.status === "completed" && row.lesson_id) completed.add(row.lesson_id);
        if (row.status === "in_progress" && row.lesson_id) inProg.add(row.lesson_id);
      }
    }

    if (typeof window !== "undefined") {
      try {
        const uid = user?.id || "guest";
        const stored = localStorage.getItem(`sciencekh_completed_lessons_${uid}`);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) parsed.forEach((id: string) => completed.add(id));
        }
        const storedAll = localStorage.getItem("sciencekh_completed_lessons_all");
        if (storedAll) {
          const parsedAll = JSON.parse(storedAll);
          if (Array.isArray(parsedAll)) parsedAll.forEach((id: string) => completed.add(id));
        }
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key?.startsWith("sciencekh_progress_") && localStorage.getItem(key) === "completed") {
            const suffix = key.slice("sciencekh_progress_".length);
            completed.add(uid && suffix.startsWith(`${uid}_`) ? suffix.slice(`${uid}_`.length) : suffix);
          }
        }
      } catch {
        // ignore storage errors
      }
    }

    return { completedIdsSet: completed, inProgressIdsSet: inProg };
  }, [lessonProgressRows, studentProgress, user?.id]);

  const hasAnyCompleted = completedIdsSet.size > 0;

  // Unified lesson pool for the active grade & stream (consistent across header, cards, and /lessons)
  const activeGradeLessonsPool = useMemo(() => {
    const curatedForGrade = ALL_CURATED_LESSONS.filter((l) => l.grade === studentGrade);
    const existingIds = new Set(curatedForGrade.map((c) => c.id));
    const extraFromDb = (dbGradeLessons || [])
      .filter((d: any) => d?.id && !existingIds.has(d.id) && d?.subject?.slug)
      .map((d: any) => ({
        id: d.id,
        title_en: d.title_en,
        title_km: d.title_km,
        summary_en: d.summary_en || "",
        summary_km: d.summary_km || "",
        grade: d.grade || studentGrade,
        estimated_minutes: d.estimated_minutes || 15,
        xp_reward: d.xp_reward || 20,
        subject: d.subject,
      }));
    const merged = [...curatedForGrade, ...extraFromDb];

    if (studentGrade < 11) return merged;
    const allowedSlugs =
      selectedStream === "science"
        ? new Set(["mathematics", "physics", "chemistry", "biology", "khmer", "english", "earth"])
        : new Set(["khmer", "history", "geography", "morality", "mathematics", "english", "earth"]);
    return merged.filter((l) => l.subject?.slug && allowedSlugs.has(l.subject.slug));
  }, [studentGrade, selectedStream, dbGradeLessons]);

  // Active Lesson recommendation based on real progress within active grade/stream
  const activeLesson = useMemo(() => {
    if (inProgress && inProgress.length > 0 && inProgress[0]?.lesson?.id) {
      const inStreamMatch = activeGradeLessonsPool.find((l) => l.id === inProgress[0].lesson.id);
      if (inStreamMatch) return inStreamMatch;
    }
    const nextIncomplete = activeGradeLessonsPool.find((l) => !completedIdsSet.has(l.id));
    return nextIncomplete || activeGradeLessonsPool[0] || ALL_CURATED_LESSONS[0];
  }, [inProgress, activeGradeLessonsPool, completedIdsSet]);

  const activeLessonActionState: "start" | "continue" | "review" = useMemo(() => {
    if (!activeLesson) return "start";
    if (completedIdsSet.has(activeLesson.id)) return "review";
    if (inProgressIdsSet.has(activeLesson.id)) return "continue";
    return "start";
  }, [activeLesson, completedIdsSet, inProgressIdsSet]);

  // Authentic Unit resolution for the active lesson
  const activeLessonUnit = useMemo(() => {
    if (!activeLesson) return null;
    const units = MOEYS_UNITS_REGISTRY[`${studentGrade}-${activeLesson.subject.slug}`] || [];
    const found = units.find((u) => u.lessonIds.includes(activeLesson.id));
    if (found) {
      return {
        unitNumber: found.unitNumber,
        titleKm: found.title_km,
        titleEn: found.title_en,
      };
    }
    return {
      unitNumber: 1,
      titleKm: isKhmer ? "ជំពូកទី ១ ៖ មេរៀនមូលដ្ឋានគ្រឹះ" : "Unit 1: Core Fundamentals",
      titleEn: "Unit 1: Core Fundamentals",
    };
  }, [activeLesson, studentGrade, isKhmer]);

  // Recent studied lessons directly from authentic database lesson_progress rows
  const recentStudiedLessons = useMemo(() => {
    if (!lessonProgressRows || lessonProgressRows.length === 0) return [];

    return lessonProgressRows
      .slice(0, 6)
      .map((row: any) => {
        const lessonData = row.lesson as {
          id: string;
          title_en: string;
          title_km: string;
          estimated_minutes: number;
          grade?: number;
          subject?: { slug?: string; name_km?: string; name_en?: string };
        } | null;

        const curated =
          getCuratedLesson(row.lesson_id) ||
          ALL_CURATED_LESSONS.find(
            (l) =>
              l.id === row.lesson_id ||
              (lessonData?.title_km && l.title_km === lessonData.title_km) ||
              (lessonData?.title_en && l.title_en === lessonData.title_en)
          );

        const id = curated?.id || row.lesson_id || lessonData?.id || "";
        const titleKm = curated?.title_km || lessonData?.title_km || "";
        const titleEn = curated?.title_en || lessonData?.title_en || "";
        const grade = curated?.grade || lessonData?.grade || studentGrade;
        const minutes = curated?.estimated_minutes || lessonData?.estimated_minutes || 15;
        const subjectNameKm = curated?.subject?.name_km || lessonData?.subject?.name_km || "";
        const subjectNameEn = curated?.subject?.name_en || lessonData?.subject?.name_en || "";

        return {
          id,
          status: row.status as "completed" | "in_progress",
          updatedAt: row.updated_at as string | null,
          titleKm,
          titleEn,
          grade,
          minutes,
          subjectNameKm,
          subjectNameEn,
        };
      })
      .filter((r) => r.id && (r.titleKm || r.titleEn))
      .slice(0, 4);
  }, [lessonProgressRows, studentGrade]);

  // Real Mon–Sun (UTC+7) weekly activity derived from lesson_progress updated_at timestamps
  const { weeklyStudyDates, lessonsTouchedThisWeek } = useMemo(() => {
    if (!lessonProgressRows || lessonProgressRows.length === 0) {
      return { weeklyStudyDates: [] as string[], lessonsTouchedThisWeek: 0 };
    }
    const nowUtc7 = new Date(Date.now() + 7 * 3600 * 1000);
    const utcDay = nowUtc7.getUTCDay();
    const mondayOffset = utcDay === 0 ? -6 : 1 - utcDay;
    const mondayMs = Date.UTC(
      nowUtc7.getUTCFullYear(),
      nowUtc7.getUTCMonth(),
      nowUtc7.getUTCDate() + mondayOffset
    );
    const sundayEndMs = mondayMs + 7 * 86_400_000;

    const datesSet = new Set<string>();
    const lessonsSet = new Set<string>();

    for (const row of lessonProgressRows) {
      if (!row.updated_at) continue;
      const utc7Ms = new Date(row.updated_at).getTime() + 7 * 3600 * 1000;
      if (utc7Ms >= mondayMs && utc7Ms < sundayEndMs) {
        datesSet.add(new Date(utc7Ms).toISOString().slice(0, 10));
        if (row.lesson_id) lessonsSet.add(row.lesson_id);
      }
    }

    return {
      weeklyStudyDates: Array.from(datesSet),
      lessonsTouchedThisWeek: lessonsSet.size,
    };
  }, [lessonProgressRows]);

  const greetingName =
    profile?.display_name ||
    user?.user_metadata?.display_name ||
    user?.email?.split("@")[0] ||
    (isKhmer ? "សិស្ស" : "Student");

  // Learning stats
  const currentXp = profile?.xp ?? 0;
  const streakDays = profile?.streak_days ?? 1;
  const dailyGoal = 50;
  const questProgress = Math.min(100, Math.round(((currentXp % dailyGoal) / dailyGoal) * 100));
  const todayProgressXp =
    currentXp % dailyGoal === 0 && currentXp > 0 ? dailyGoal : currentXp % dailyGoal;

  // Subject progress & consistent grade totals derived directly from activeGradeLessonsPool
  const activeCurriculumSubjects = useMemo(() => {
    const subjectMap = new Map<
      string,
      {
        slug: string;
        nameKm: string;
        nameEn: string;
        icon: any;
        iconColor: string;
        iconBg: string;
        progressColor: string;
        cardBorder: string;
      }
    >();

    for (const l of activeGradeLessonsPool) {
      if (l.subject?.slug && !subjectMap.has(l.subject.slug)) {
        const matchingDiscipline = ALL_DISCIPLINES.find((d) => d.slug === l.subject.slug);
        subjectMap.set(l.subject.slug, {
          slug: l.subject.slug,
          nameKm: l.subject.name_km,
          nameEn: l.subject.name_en,
          icon: matchingDiscipline?.icon || BookOpen,
          iconColor: matchingDiscipline?.iconColor || "text-emerald-600 dark:text-emerald-400",
          iconBg:
            matchingDiscipline?.iconBg ||
            "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-100 dark:border-emerald-900/50",
          progressColor: matchingDiscipline?.progressColor || "bg-emerald-600 dark:bg-emerald-500",
          cardBorder: matchingDiscipline?.cardBorder || "hover:border-emerald-400/50",
        });
      }
    }

    return Array.from(subjectMap.values()).map((sub) => {
      const subLessons = activeGradeLessonsPool.filter((l) => l.subject?.slug === sub.slug);
      const total = subLessons.length;
      const completed = subLessons.filter((l) => completedIdsSet.has(l.id)).length;
      const inProgressCount = subLessons.filter((l) => inProgressIdsSet.has(l.id)).length;
      const percent = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
      const state: "not_started" | "in_progress" | "completed" =
        total > 0 && completed >= total
          ? "completed"
          : completed > 0 || inProgressCount > 0
            ? "in_progress"
            : "not_started";
      return {
        ...sub,
        total,
        completed,
        inProgressCount,
        percent,
        state,
      };
    });
  }, [activeGradeLessonsPool, completedIdsSet, inProgressIdsSet]);

  const { gradeTotalLessons, gradeCompletedLessons } = useMemo(() => {
    return {
      gradeTotalLessons: activeCurriculumSubjects.reduce((acc, s) => acc + s.total, 0),
      gradeCompletedLessons: activeCurriculumSubjects.reduce((acc, s) => acc + s.completed, 0),
    };
  }, [activeCurriculumSubjects]);

  const activeSubjectDiscipline = useMemo(
    () => ALL_DISCIPLINES.find((d) => d.slug === activeLesson?.subject?.slug) || ALL_DISCIPLINES[0],
    [activeLesson]
  );

  const subjectStats = activeCurriculumSubjects;

  // Top 4 prioritized subjects based on actual student activity:
  // 1. Recently studied subjects
  // 2. In-progress subjects
  // 3. Subjects with completed lessons
  // 4. Default curriculum order
  const overviewSubjects = useMemo(() => {
    const recentSlugs = new Set(
      recentStudiedLessons
        .map((r) => {
          const curated = getCuratedLesson(r.id);
          return curated?.subject?.slug;
        })
        .filter(Boolean)
    );

    const inProgressSlugs = new Set<string>();
    for (const id of inProgressIdsSet) {
      const curated = getCuratedLesson(id);
      if (curated?.subject?.slug) inProgressSlugs.add(curated.subject.slug);
    }

    const sorted = [...activeCurriculumSubjects].sort((a, b) => {
      // Priority 1: Recent activity
      const aRecent = recentSlugs.has(a.slug) ? 1 : 0;
      const bRecent = recentSlugs.has(b.slug) ? 1 : 0;
      if (aRecent !== bRecent) return bRecent - aRecent;

      // Priority 2: In-progress lessons
      const aInProg = inProgressSlugs.has(a.slug) ? 1 : 0;
      const bInProg = inProgressSlugs.has(b.slug) ? 1 : 0;
      if (aInProg !== bInProg) return bInProg - aInProg;

      // Priority 3: Completed lessons count
      if (a.completed !== b.completed) return b.completed - a.completed;

      return 0;
    });

    return sorted.slice(0, 4);
  }, [activeCurriculumSubjects, recentStudiedLessons, inProgressIdsSet]);

  const [giftState, setGiftState] = useState<StudentGiftState>(() => loadStudentGifts());
  const [isDailyGiftOpen, setIsDailyGiftOpen] = useState(false);
  const dailyGiftReady = canClaimDailyGift(giftState);
  const windowChest = useMemo(() => getScienceKhDailyChestInfo(), []);
  const todayGiftType = useMemo(
    () => pickMysteryGift(`${windowChest.id}-${getTodayDateKey()}`),
    [windowChest.id]
  );

  return (
    <>
      <StudentGiftModal
        isOpen={isDailyGiftOpen}
        isKhmer={isKhmer}
        titleKm={windowChest.titleKm}
        titleEn={windowChest.titleEn}
        xpBonus={25}
        giftType={todayGiftType}
        alreadyClaimed={!dailyGiftReady}
        onClaim={() => {
          const next = claimStudentGift(todayGiftType, 25, true, 15);
          setGiftState(next);
        }}
        onClose={() => setIsDailyGiftOpen(false)}
      />
      {/* ================================================================== */}
      {/* 1. MOBILE APP SCREEN (< 1024px / lg:hidden)                       */}
      {/* 100% Exact Original Mobile UI from HEAD (69da624)                 */}
      {/* Untouched, pristine mobile experience for phones and tablets       */}
      {/* ================================================================== */}
      <div className="lg:hidden">
        <MobileHomeScreen
          profile={profile}
          lang={lang}
          greetingName={greetingName}
          isKhmer={isKhmer}
          currentXp={currentXp}
          dailyGoal={dailyGoal}
          questProgress={questProgress}
          studentGrade={studentGrade}
          selectedStream={selectedStream}
          onGradeChange={(g) => setSelectedGrade(g)}
          onStreamChange={(s) => setSelectedStream(s)}
          activeLesson={activeLesson}
          hasAnyCompleted={hasAnyCompleted}
          subjectStats={subjectStats}
          streakDays={streakDays}
          todayXp={todayProgressXp}
          inProgress={inProgress}
        />
      </div>

      {/* ================================================================== */}
      {/* 2. DESKTOP WEB APPLICATION (>= 1024px / hidden lg:block)          */}
      {/* Minimal, Calm & Professional Student Dashboard                     */}
      {/* ================================================================== */}
      <div className="hidden lg:block">
        <AppShell
          breadcrumbs={[{ label: isKhmer ? "ទំព័រដើម" : "Home" }]}
          activeGrade={studentGrade}
          onGradeChange={(g) => setSelectedGrade(g)}
          activeStream={selectedStream}
          onStreamChange={setSelectedStream}
          hideGamification={true}
          rightSidebar={
            <HomeRightSidebarWidgets
              studentGrade={studentGrade}
              studentStream={selectedStream}
              weeklyStudyDates={weeklyStudyDates}
              lessonsTouchedThisWeek={lessonsTouchedThisWeek}
              gradeCompletedLessons={gradeCompletedLessons}
              gradeTotalLessons={gradeTotalLessons}
              activeLesson={activeLesson}
            />
          }
        >
          <div className="w-full space-y-7 pb-12">
            {/* 1. CLEAN GREETING HEADER */}
            <header className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-3">
                <ScienceMascot pose="hero" size="sm" className="shrink-0" />
                <div className="space-y-1">
                  <h1 className="font-display text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                    {isKhmer ? `សួស្តី, ${greetingName}` : `Welcome back, ${greetingName}`}
                  </h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {isKhmer
                      ? `ថ្នាក់ទី ${toKhmerNumeral(studentGrade)}${studentGrade >= 11 ? ` · ${selectedStream === "science" ? "វិទ្យាសាស្ត្រពិត" : "វិទ្យាសាស្ត្រសង្គម"}` : ""} · កម្មវិធីសិក្សាជាតិ MoEYS`
                      : `Grade ${studentGrade}${studentGrade >= 11 ? ` · ${selectedStream === "science" ? "Science Stream" : "Social Stream"}` : ""} · MoEYS National Curriculum`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                {/* Real Learning Streak (only shown when streakDays > 0) */}
                {streakDays > 0 && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 text-xs font-bold text-orange-600 dark:text-orange-400">
                    <Flame className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
                    <span className="tabular-nums">
                      {isKhmer ? `${toKhmerNumeral(streakDays)} ថ្ងៃ` : `${streakDays}d streak`}
                    </span>
                  </div>
                )}

                <Link
                  to="/lessons"
                  search={{ grade: studentGrade }}
                  onClick={() => sounds.playPop()}
                  className="px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/60 text-xs font-bold text-[#064E3B] dark:text-emerald-300 hover:bg-emerald-100/80 transition-colors cursor-pointer tabular-nums"
                >
                  {isKhmer
                    ? `បានបញ្ចប់ ${toKhmerNumeral(gradeCompletedLessons)} / ${toKhmerNumeral(gradeTotalLessons)} មេរៀន`
                    : `${gradeCompletedLessons} of ${gradeTotalLessons} lessons completed`}
                </Link>
              </div>
            </header>

            {/* 2. CONTINUE LEARNING (Primary Dashboard Action — Deep Emerald Focal Card) */}
            <section className="rounded-2xl border border-[#064E3B] bg-[#064E3B] text-white p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4 min-w-0">
                  {(() => {
                    const SubjectIcon = activeSubjectDiscipline.icon;
                    return (
                      <div className="h-12 w-12 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 mt-0.5 text-white">
                        <SubjectIcon className="h-5 w-5" />
                      </div>
                    );
                  })()}

                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className="px-2 py-0.5 rounded-md bg-white/15 text-emerald-50 font-bold">
                        {isKhmer ? activeLesson.subject.name_km : activeLesson.subject.name_en}
                      </span>
                      <span className="text-emerald-200/70">·</span>
                      <span className="font-medium text-emerald-100/90">
                        {isKhmer ? `ថ្នាក់ទី ${toKhmerNumeral(studentGrade)}` : `Grade ${studentGrade}`}
                      </span>
                      <span className="text-emerald-200/70">·</span>
                      <span className="font-medium text-emerald-100/90">
                        {isKhmer
                          ? activeLessonUnit?.titleKm || "ជំពូកទី ១"
                          : activeLessonUnit?.titleEn || "Unit 1"}
                      </span>
                    </div>

                    <h2 className="font-display text-lg sm:text-xl font-black text-white leading-snug">
                      {isKhmer ? activeLesson.title_km : activeLesson.title_en}
                    </h2>

                    <p className="text-xs sm:text-[13px] text-emerald-100/85 leading-relaxed max-w-2xl">
                      {isKhmer ? activeLesson.summary_km : activeLesson.summary_en}
                    </p>
                  </div>
                </div>

                <Link
                  to="/lessons/$lessonId"
                  params={{ lessonId: activeLesson.id }}
                  onClick={() => sounds.playPop()}
                  className="shrink-0 h-11 px-5 rounded-xl bg-white hover:bg-emerald-50 text-[#064E3B] font-bold text-xs tracking-wide shadow-sm transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {activeLessonActionState === "review"
                      ? isKhmer ? "រំលឹកមេរៀន" : "Review Lesson"
                      : activeLessonActionState === "continue"
                        ? isKhmer ? "បន្តការរៀន" : "Continue Lesson"
                        : isKhmer ? "ចាប់ផ្តើមរៀន" : "Start Lesson"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </Link>
              </div>
            </section>

            {/* 3. SUBJECT OVERVIEW (4-Card Grid with Clear Counts, Learning State, and Conditional Progress Bar) */}
            <section className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-sm font-black text-slate-900 dark:text-white">
                  {isKhmer
                    ? `មុខវិជ្ជាស្នូល (ថ្នាក់ទី ${toKhmerNumeral(studentGrade)})`
                    : `Your Subjects (Grade ${studentGrade})`}
                </h2>
                <Link
                  to="/lessons"
                  search={{ grade: studentGrade }}
                  onClick={() => sounds.playPop()}
                  className="text-xs font-bold text-slate-500 hover:text-[#059669] transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <span>{isKhmer ? "មើលមុខវិជ្ជាទាំងអស់" : "View All Subjects"}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {overviewSubjects.map((sub) => {
                  const Icon = sub.icon;
                  const stateLabel =
                    sub.state === "completed"
                      ? isKhmer ? "បានបញ្ចប់" : "Completed"
                      : sub.state === "in_progress"
                        ? isKhmer ? "កំពុងរៀន" : "In Progress"
                        : isKhmer ? "មិនទាន់ចាប់ផ្តើម" : "Not Started";

                  return (
                    <Link
                      key={sub.slug}
                      to="/lessons"
                      search={{ subject: sub.slug, grade: studentGrade }}
                      onClick={() => sounds.playPop()}
                      className="group relative overflow-hidden p-4 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#059669]/50 hover:shadow-sm transition-all duration-200 flex flex-col justify-between gap-3 cursor-pointer"
                    >
                      <div className={cn("absolute top-0 inset-x-0 h-1", sub.progressColor)} />
                      <div className="flex items-start justify-between gap-2 min-w-0">
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={cn(
                              "w-9 h-9 rounded-xl border flex items-center justify-center shrink-0",
                              sub.iconBg,
                              sub.iconColor
                            )}
                          >
                            <Icon className="h-4.5 w-4.5" />
                          </div>

                          <div className="min-w-0 flex-1 space-y-1">
                            <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-[#059669] transition-colors leading-snug">
                              {isKhmer ? sub.nameKm : sub.nameEn}
                            </h3>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium tabular-nums">
                              {isKhmer
                                ? `${toKhmerNumeral(sub.completed)} / ${toKhmerNumeral(sub.total)} មេរៀន`
                                : `${sub.completed} / ${sub.total} lessons`}
                            </p>
                          </div>
                        </div>

                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                          {sub.percent}%
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span
                            className={cn(
                              "font-semibold",
                              sub.state === "completed"
                                ? "text-[#059669] dark:text-emerald-400"
                                : sub.state === "in_progress"
                                  ? "text-slate-700 dark:text-slate-300"
                                  : "text-slate-400 dark:text-slate-500"
                            )}
                          >
                            {stateLabel}
                          </span>
                          {sub.completed > 0 && (
                            <span className="font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                              {sub.percent}%
                            </span>
                          )}
                        </div>

                        <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all duration-300",
                              sub.progressColor
                            )}
                            style={{ width: `${sub.percent}%` }}
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* 3B. QUICK-LAUNCH STUDY SHORTCUTS (Ported from Mobile Home UI) */}
            <section className="grid grid-cols-3 gap-3.5">
              <Link
                to="/labs"
                onClick={() => sounds.playPop()}
                className="group p-4 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-400/70 transition-all duration-150 flex items-center gap-3 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-800/60 flex items-center justify-center shrink-0">
                  <FlaskConical className="h-5 w-5 text-[#059669]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#059669] transition-colors truncate">
                    {isKhmer ? "បន្ទប់ពិសោធន៍" : "STEM Labs"}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {isKhmer ? "ពិសោធន៍ 3D" : "3D & Interactive"}
                  </p>
                </div>
              </Link>

              <Link
                to="/tutor"
                onClick={() => sounds.playPop()}
                className="group p-4 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-amber-400/70 transition-all duration-150 flex items-center gap-3 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200/70 dark:border-amber-800/60 flex items-center justify-center shrink-0">
                  <GraduationCap className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-700 transition-colors truncate">
                    {isKhmer ? "លោកគ្រូ វុឌ្ឍ" : "Kru Vuth"}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {isKhmer ? "សួរសំណួរ STEM" : "STEM Mentor"}
                  </p>
                </div>
              </Link>

              <Link
                to="/exams"
                onClick={() => sounds.playPop()}
                className="group p-4 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400/70 transition-all duration-150 flex items-center gap-3 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/60 flex items-center justify-center shrink-0">
                  <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-700 transition-colors truncate">
                    {isKhmer ? "វិញ្ញាសាប្រឡង" : "Exams"}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {isKhmer ? "បាក់ឌុប & សិស្សពូកែ" : "Past Papers"}
                  </p>
                </div>
              </Link>
            </section>

            {/* 4. RECENTLY STUDIED (Excludes featured activeLesson to avoid duplication) */}
            {(() => {
              const otherRecentLessons = recentStudiedLessons.filter(
                (item) => item.id !== activeLesson.id,
              );
              return (
                <section className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-sm font-black text-slate-900 dark:text-white">
                      {isKhmer ? "ទើបបានរៀនថ្មីៗ" : "Recently Studied"}
                    </h2>
                    {otherRecentLessons.length > 0 && (
                      <Link
                        to="/lessons"
                        search={{ grade: studentGrade }}
                        onClick={() => sounds.playPop()}
                        className="text-xs font-semibold text-slate-400 hover:text-[#059669] transition-colors cursor-pointer"
                      >
                        {isKhmer ? "មើលមេរៀនទាំងអស់" : "All lessons"}
                      </Link>
                    )}
                  </div>

                  {otherRecentLessons.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {otherRecentLessons.map((item) => {
                        const isCompleted = item.status === "completed";
                        return (
                          <Link
                            key={item.id}
                            to="/lessons/$lessonId"
                            params={{ lessonId: item.id }}
                            onClick={() => sounds.playPop()}
                            className="p-4 rounded-2xl border border-[#E2E8F0] border-l-[3px] border-l-[#059669] dark:border-slate-800 dark:border-l-emerald-500 bg-white dark:bg-slate-900 hover:border-[#059669]/60 transition-colors duration-200 flex items-center justify-between gap-4 group cursor-pointer"
                          >
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
                                <span className="font-bold text-[#059669] dark:text-emerald-400">
                                  {isKhmer ? item.subjectNameKm : item.subjectNameEn}
                                </span>
                                <span className="text-slate-300 dark:text-slate-700">·</span>
                                <span className="text-slate-500 dark:text-slate-400">
                                  {isKhmer
                                    ? `ថ្នាក់ទី ${toKhmerNumeral(item.grade)}`
                                    : `Grade ${item.grade}`}
                                </span>
                                <span className="text-slate-300 dark:text-slate-700">·</span>
                                <span className="text-slate-400 font-medium">
                                  {isCompleted
                                    ? isKhmer ? "បានបញ្ចប់" : "Completed"
                                    : isKhmer ? "កំពុងរៀន" : "In Progress"}
                                </span>
                              </div>
                              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-[#059669] transition-colors leading-snug">
                                {isKhmer ? item.titleKm : item.titleEn}
                              </h3>
                            </div>

                            <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-slate-500 group-hover:text-[#059669] transition-colors">
                              <span>
                                {isCompleted
                                  ? isKhmer ? "រំលឹក" : "Review"
                                  : isKhmer ? "បន្ត" : "Continue"}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-5 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-0.5">
                        <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          {isKhmer ? "មិនទាន់មានប្រវត្តិសិក្សាផ្សេងទៀតទេ" : "No other recent lesson activity yet"}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {isKhmer
                            ? "មេរៀនផ្សេងទៀតដែលអ្នកចូលរៀន ឬបញ្ចប់នឹងបង្ហាញនៅទីនេះ។"
                            : "Additional lessons you start or complete will appear here for quick continuation."}
                        </p>
                      </div>
                      <Link
                        to="/lessons"
                        search={{ grade: studentGrade }}
                        onClick={() => sounds.playPop()}
                        className="shrink-0 text-xs font-bold text-[#059669] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>{isKhmer ? "ស្វែងរកមេរៀន" : "Browse lessons"}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </section>
              );
            })()}

            {/* 5. DAILY STUDY GIFT (Calm, non-distracting card below core learning flow) */}
            <section
              onClick={() => {
                sounds.playPop();
                setIsDailyGiftOpen(true);
              }}
              className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-4 cursor-pointer hover:border-[#059669]/50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ScienceMascot
                  pose={dailyGiftReady ? "excited" : "great"}
                  size="xs"
                  className="shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                    {dailyGiftReady
                      ? isKhmer
                        ? windowChest.titleKm
                        : windowChest.titleEn
                      : isKhmer
                        ? "បានបើកកាដូប្រចាំថ្ងៃរួចរាល់"
                        : "Daily Gift Claimed"}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {dailyGiftReady
                      ? isKhmer
                        ? "ចុចដើម្បីបើកយក +25 XP និងឧបករណ៍ជំនួយសិក្សា"
                        : "Tap to unwrap +25 XP and a study perk"
                      : isKhmer
                        ? `ប្រាក់រង្វាន់ XP សរុប៖ +${giftState.bonusXp} XP`
                        : `Total gift bonus: +${giftState.bonusXp} XP`}
                  </p>
                </div>
              </div>

              <span
                className={cn(
                  "px-3.5 py-2 rounded-xl text-xs font-bold shrink-0",
                  dailyGiftReady
                    ? "bg-[#059669] text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                )}
              >
                {dailyGiftReady
                  ? isKhmer ? "បើកកាដូ" : "Open Gift"
                  : isKhmer ? "បានទទួល" : "Claimed"}
              </span>
            </section>
          </div>
        </AppShell>
      </div>
    </>
  );
}

// ==============================================================================
// ScienceKH — Mobile Home Screen (ទំព័រដើមកម្មវិធីទូរស័ព្ទ)
// Duolingo & Apple HIG-grade academic experience:
// 1. Safe-area gamification status bar with tactile stat capsules
// 2. Clear academic orientation (Grade & MoEYS stream + 1-tap power tools)
// 3. Today's primary recommended Target Lesson with 3D tactile push-down CTA
// 4. 7-day study habit streak rhythm with daily XP goal progress
// 5. Official MoEYS core curriculum subjects bento with real progress bars
// 6. National Bac II / Brevet exam countdown and archive card
// 7. Kru Vuth STEM Mentor quick prompt card
// ==============================================================================

const WEEK_DAYS = [
  { key: "mon", labelKm: "ច", labelEn: "M" },
  { key: "tue", labelKm: "អ", labelEn: "T" },
  { key: "wed", labelKm: "ព", labelEn: "W" },
  { key: "thu", labelKm: "ព្រ", labelEn: "T" },
  { key: "fri", labelKm: "សុ", labelEn: "F" },
  { key: "sat", labelKm: "ស", labelEn: "S" },
  { key: "sun", labelKm: "អា", labelEn: "S" },
];

function MobileHomeScreen({
  profile,
  lang,
  greetingName,
  isKhmer,
  currentXp,
  dailyGoal,
  questProgress,
  studentGrade,
  selectedStream,
  onGradeChange,
  onStreamChange,
  activeLesson,
  hasAnyCompleted,
  subjectStats,
  streakDays,
  todayXp,
  inProgress,
}: {
  profile: any;
  lang: any;
  greetingName: string;
  isKhmer: boolean;
  currentXp: number;
  dailyGoal: number;
  questProgress: number;
  studentGrade: number;
  selectedStream: "science" | "social";
  onGradeChange: (grade: number) => void;
  onStreamChange: (stream: "science" | "social") => void;
  activeLesson: any;
  hasAnyCompleted: boolean;
  subjectStats: any[];
  streakDays: number;
  todayXp: number;
  inProgress: any;
}) {
  const [showGradeSheet, setShowGradeSheet] = useState(false);

  // 7-Day Habit Tracker dynamic array
  const dynamicWeekDays = useMemo(() => {
    return WEEK_DAYS.map((day, i) => ({
      ...day,
      completed: i < Math.min(streakDays, 7),
      isToday: i === Math.min(Math.max(0, streakDays - 1), 6),
    }));
  }, [streakDays]);

  const goalPercent = Math.min(100, Math.round((todayXp / dailyGoal) * 100));

  // Top core subjects for current grade (first 4 subjects for minimalist focus)
  const coreSubjects = useMemo(() => {
    return subjectStats.slice(0, 4);
  }, [subjectStats]);

  // Distinct in-progress lessons (exclude the focal activeLesson)
  const secondaryInProgress = useMemo(() => {
    if (!inProgress || !Array.isArray(inProgress)) return [];
    return inProgress.filter((p: any) => p?.lesson?.id && p.lesson.id !== activeLesson?.id);
  }, [inProgress, activeLesson?.id]);

  const [giftState, setGiftState] = useState<StudentGiftState>(() => loadStudentGifts());
  const [isDailyGiftOpen, setIsDailyGiftOpen] = useState(false);
  const dailyGiftReady = canClaimDailyGift(giftState);
  const windowChest = useMemo(() => getScienceKhDailyChestInfo(), []);
  const todayGiftType = useMemo(
    () => pickMysteryGift(`${windowChest.id}-${getTodayDateKey()}`),
    [windowChest.id]
  );

  return (
    <>
      <StudentGiftModal
        isOpen={isDailyGiftOpen}
        isKhmer={isKhmer}
        titleKm={windowChest.titleKm}
        titleEn={windowChest.titleEn}
        xpBonus={25}
        giftType={todayGiftType}
        alreadyClaimed={!dailyGiftReady}
        onClaim={() => {
          const next = claimStudentGift(todayGiftType, 25, true, 15);
          setGiftState(next);
        }}
        onClose={() => setIsDailyGiftOpen(false)}
      />
      <main className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 pb-36">
        {/* Sticky Top Bar: Brand (Logo + ScienceKH) + Gamification Stats */}
        <header
          className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all shadow-2xs"
          style={{
            paddingTop: "max(2.75rem, calc(env(safe-area-inset-top, 0px) + 0.35rem))",
          }}
        >
          <div className="mx-auto flex h-14 w-full max-w-md items-center justify-between px-4 sm:px-6">
            {/* BRAND: LOGO & APP NAME */}
            <Link
              to="/home"
              onClick={() => sounds.playPop()}
              className="flex items-center gap-2.5 transition active:scale-95 group cursor-pointer select-none"
            >
              <ScienceLogo className="h-8 w-8 shrink-0 group-hover:scale-105 transition-transform" />
              <div className="flex flex-col text-left">
                <span className="font-display font-black text-base tracking-tight text-slate-900 dark:text-white leading-tight">
                  Science<span className="text-emerald-600 dark:text-emerald-400">KH</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider leading-none">
                  {isKhmer ? "អប់រំជាតិ MoEYS" : "MoEYS STEM"}
                </span>
              </div>
            </Link>

            {/* GAMIFICATION STATS CAPSULE */}
            <Link
              to="/leaderboard"
              onClick={() => sounds.playPop()}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 shrink-0 text-xs font-bold active:scale-95 transition"
              aria-label="View progress and leaderboard"
            >
              {/* Day Streak */}
              <div
                className="flex items-center gap-1 text-orange-600 dark:text-orange-400"
                title={isKhmer ? `${streakDays} ថ្ងៃបន្តបន្ទាប់` : `${streakDays} days streak`}
              >
                <Flame className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
                <span>{streakDays}</span>
              </div>

              <span className="h-3 w-px bg-slate-200 dark:bg-slate-700" />

              {/* XP */}
              <div
                className="flex items-center gap-1 text-amber-600 dark:text-amber-400"
                title="XP"
              >
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                <span>{currentXp}</span>
              </div>

              <span className="h-3 w-px bg-slate-200 dark:bg-slate-700" />

              {/* Hearts */}
              <div
                className="flex items-center gap-1 text-rose-500"
                title="Hearts"
              >
                <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                <span>5</span>
              </div>
            </Link>
          </div>
        </header>

        <div className="mx-auto w-full max-w-md px-4 sm:px-6 space-y-5 pt-4">
          {/* SECTION 1: STUDENT GREETING & ACADEMIC DIRECTION */}
          <section className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <ScienceMascot
                pose="hero"
                size="xs"
                interactive
                isKhmer={isKhmer}
                speechKm="សួស្តី! តោះរៀន!"
                speechEn="Let's learn!"
                className="shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  {isKhmer ? "សូមស្វាគមន៍" : "Welcome back"}
                </p>
                <h1 className="font-display text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-tight truncate">
                  {greetingName}
                </h1>
              </div>
            </div>

            {/* Sleek Minimalist Grade Switcher */}
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                setShowGradeSheet(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-[#E5EAF0] dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition hover:border-emerald-500 active:scale-95 cursor-pointer shrink-0 shadow-2xs"
              title={isKhmer ? "ចុចដើម្បីប្តូរថ្នាក់រៀន" : "Tap to change grade"}
            >
              <GraduationCap className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>
                {studentGrade >= 11
                  ? isKhmer
                    ? `ថ្នាក់ទី ${toKhmerNumeral(studentGrade)} · ${selectedStream === "science" ? "វិទ្យាសាស្ត្រពិត" : "សង្គម"}`
                    : `Grade ${studentGrade} · ${selectedStream === "science" ? "Science" : "Social"}`
                  : isKhmer
                    ? `ថ្នាក់ទី ${toKhmerNumeral(studentGrade)}`
                    : `Grade ${studentGrade}`}
              </span>
              <ChevronDown className="h-3 w-3 text-slate-400" />
            </button>
          </section>

          {/* SECTION 2: TODAY'S PRIMARY TARGET LESSON */}
          <section className="rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold uppercase tracking-wider shrink-0 border border-emerald-200/60 dark:border-emerald-800/60">
                  {isKhmer ? "មេរៀនបន្ទាប់" : "Up Next"}
                </span>
                <span className="font-bold text-slate-700 dark:text-slate-300 text-xs truncate">
                  {isKhmer ? activeLesson.subject.name_km : activeLesson.subject.name_en}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] shrink-0 font-semibold text-slate-400">
                <span>{activeLesson.estimated_minutes} {isKhmer ? "នាទី" : "min"}</span>
                <span>•</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">+{activeLesson.xp_reward} XP</span>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="font-display text-base font-black text-slate-900 dark:text-white leading-snug tracking-tight">
                {isKhmer ? activeLesson.title_km : activeLesson.title_en}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed font-normal">
                {isKhmer ? activeLesson.summary_km : activeLesson.summary_en}
              </p>
            </div>

            <Link
              to="/lessons/$lessonId"
              params={{ lessonId: activeLesson.id }}
              onClick={() => sounds.playPop()}
              className="h-11 w-full rounded-xl bg-[#059669] hover:bg-emerald-600 text-white font-bold text-xs tracking-wide transition border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 shadow-xs flex items-center justify-center gap-2 cursor-pointer select-none"
            >
              <BookOpen className="h-4 w-4" />
              <span>
                {hasAnyCompleted
                  ? isKhmer
                    ? "បន្តការរៀន"
                    : "Continue Lesson"
                  : isKhmer
                    ? "ចាប់ផ្តើមរៀន"
                    : "Start Lesson"}
              </span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </Link>
          </section>

          {/* SECTION 3: MOEYS CURRICULUM CORE SUBJECTS (HIGHER UP FOR FAST ACCESS) */}
          <section className="space-y-2.5">
            <div className="flex items-end justify-between px-0.5">
              <div>
                <h2 className="font-display text-sm font-black text-slate-900 dark:text-white">
                  {isKhmer
                    ? `មុខវិជ្ជាស្នូល ថ្នាក់ទី ${toKhmerNumeral(studentGrade)}`
                    : `Core Subjects · Grade ${studentGrade}`}
                </h2>
              </div>

              <Link
                to="/lessons"
                search={{ grade: studentGrade }}
                onClick={() => sounds.playPop()}
                className="text-xs font-bold text-[#059669] dark:text-emerald-400 hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                <span>{isKhmer ? "មើលទាំងអស់" : "View all"}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {coreSubjects.map((sub: any) => {
                const Icon = sub.icon;
                return (
                  <Link
                    key={sub.slug}
                    to="/lessons"
                    search={{ subject: sub.slug, grade: studentGrade }}
                    onClick={() => sounds.playPop()}
                    className={cn(
                      "p-3.5 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs hover:shadow-xs transition duration-150 flex flex-col justify-between space-y-2.5 cursor-pointer active:scale-[0.98]",
                      sub.cardBorder
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-xl flex items-center justify-center border",
                          sub.iconBg
                        )}
                      >
                        <Icon className={cn("h-4 w-4", sub.iconColor)} />
                      </div>
                      <span className="text-[11px] font-bold text-slate-400">
                        {sub.percent}%
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {isKhmer ? sub.nameKm : sub.nameEn}
                      </h3>
                      <p className="text-[10.5px] text-slate-400 mt-0.5">
                        {sub.completed}/{sub.total} {isKhmer ? "មេរៀន" : "lessons"}
                      </p>
                    </div>

                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={cn("h-full transition-all duration-300", sub.progressColor)}
                        style={{ width: `${sub.percent}%` }}
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* SECTION 4: QUICK TOOLS STRIP (LABS · MENTOR · EXAMS) */}
          <section className="grid grid-cols-3 gap-2.5">
            <Link
              to="/labs"
              search={{ grade: studentGrade }}
              onClick={() => sounds.playPop()}
              className="p-3 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs flex flex-col items-center justify-center gap-1.5 text-center min-h-[72px] active:scale-[0.98] transition cursor-pointer"
            >
              <FlaskConical className="h-4.5 w-4.5 text-[#059669]" />
              <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate w-full">
                {isKhmer ? "ពិសោធន៍" : "Labs"}
              </span>
            </Link>

            <Link
              to="/tutor"
              onClick={() => sounds.playPop()}
              className="p-3 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs flex flex-col items-center justify-center gap-1.5 text-center min-h-[72px] active:scale-[0.98] transition cursor-pointer"
            >
              <GraduationCap className="h-4.5 w-4.5 text-amber-600 dark:text-amber-400" />
              <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate w-full">
                {isKhmer ? "លោកគ្រូ វុឌ្ឍ" : "Kru Vuth"}
              </span>
            </Link>

            <Link
              to="/exams"
              onClick={() => sounds.playPop()}
              className="p-3 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs flex flex-col items-center justify-center gap-1.5 text-center min-h-[72px] active:scale-[0.98] transition cursor-pointer"
            >
              <FileText className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
              <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate w-full">
                {isKhmer ? "វិញ្ញាសា" : "Exams"}
              </span>
            </Link>
          </section>

          {/* SECTION 5: DAILY STUDY HABIT & 7-DAY STREAK RHYTHM */}
          <section className="p-4 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Flame className="h-4 w-4 fill-amber-500 text-amber-500 shrink-0" />
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {streakDays} {isKhmer ? "ថ្ងៃជាប់គ្នា" : "day streak"}
                </span>
              </div>

              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                {todayXp}/{dailyGoal} XP
              </span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#059669] transition-all duration-300"
                style={{ width: `${goalPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-7 gap-1.5 pt-1">
              {dynamicWeekDays.map((day) => (
                <div key={day.key} className="flex flex-col items-center gap-1">
                  <span className="text-[10.5px] font-semibold text-slate-400">
                    {isKhmer ? day.labelKm : day.labelEn}
                  </span>
                  <div
                    className={cn(
                      "grid h-7 w-7 place-items-center rounded-full text-xs transition-all",
                      day.completed
                        ? "bg-[#059669] text-white font-bold"
                        : day.isToday
                          ? "border-2 border-[#059669] text-[#059669] font-black bg-emerald-50 dark:bg-emerald-950/40"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                    )}
                  >
                    {day.completed ? (
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 6: IN-PROGRESS LESSONS (ONLY IF DISTINCT FROM FOCAL LESSON) */}
          {secondaryInProgress.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="font-display text-sm font-black text-slate-900 dark:text-white px-0.5">
                {tx(lang, "continueLearning")}
              </h2>
              <div className="space-y-2">
                {secondaryInProgress.map((p: any) => {
                  const lesson = p.lesson as {
                    id: string;
                    title_en: string;
                    title_km: string;
                    estimated_minutes: number;
                  } | null;
                  if (!lesson) return null;
                  return (
                    <Link
                      key={lesson.id}
                      to="/lessons/$lessonId"
                      params={{ lessonId: lesson.id }}
                      onClick={() => sounds.playPop()}
                      className="flex items-center justify-between rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 shadow-2xs transition active:scale-[0.99] cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                          {isKhmer ? lesson.title_km : lesson.title_en}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          {lesson.estimated_minutes} {tx(lang, "minutes")} · {tx(lang, "inProgress")}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Grade Picker Bottom Sheet for Mobile */}
      {showGradeSheet && (
        <GradePickerSheet
          currentGrade={studentGrade}
          profileGrade={profile?.grade ?? 12}
          isKhmer={isKhmer}
          onSelect={(g) => {
            sounds.playPop();
            onGradeChange(g);
            setShowGradeSheet(false);
          }}
          onClose={() => setShowGradeSheet(false)}
        />
      )}

      {/* Thumb-Reachable Mobile Bottom Navigation */}
      <BottomNav />
    </>
  );
}
