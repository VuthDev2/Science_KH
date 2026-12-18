// ==============================================================================
// ScienceKH — Official MoEYS Lesson Detail & Interactive Reader
// Aligned with the Cambodian National Curriculum (Grades 7–12)
// Features: Thematic Subject Hero, 1-Tap Bilingual Toggle (Khmer / English),
// Practical Application Callout, Formatted Math/Section Cards,
// Interactive Socratic Quick-Check, Tactile CTAs, and Sound Effects
// ==============================================================================

import { createFileRoute, Link, useNavigate, getRouteApi } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState, useEffect, useMemo, Component } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import katex from "katex";
import { cleanLatexMathString } from "@/lib/utils";
import { ScienceMascot } from "@/components/ui/science-mascot";
import { LESSON_TO_LAB_MAP } from "@/lib/labs/lab-launcher";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Loader2,
  Check,
  GraduationCap,
  ArrowRight,
  Volume2,
  Award,
  Layers,
  Calculator,
  Atom,
  FlaskConical,
  Dna,
  Globe,
  Share2,
  Zap,
  Compass,
  Lightbulb,
  Brain,
  ChevronDown,
  ChevronUp,
  PenTool,
} from "lucide-react";
import { getLessonPracticeExercises } from "@/lib/curriculum/practice-exercises";
import { G7_MATH_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-math-practice";
import { G7_PHYSICS_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-physics-practice";
import { G7_CHEMISTRY_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-chemistry-practice";
import { G7_BIOLOGY_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-biology-practice";
import { G7_EARTH_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-earth-practice";
import { G7_KHMER_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-khmer-practice";
import { G7_ENGLISH_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-english-practice";
import { G7_HISTORY_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-history-practice";
import { G7_GEOGRAPHY_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-geography-practice";
import { G7_ICT_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-ict-practice";
import { G7_MORALITY_CONCEPT_CHECKS } from "@/lib/curriculum/grade7-morality-practice";
import { G8_MATH_CONCEPT_CHECKS } from "@/lib/curriculum/grade8-math-practice";
import { G8_PHYSICS_CONCEPT_CHECKS } from "@/lib/curriculum/grade8-physics-practice";
import { G8_CHEMISTRY_CONCEPT_CHECKS } from "@/lib/curriculum/grade8-chemistry-practice";
import { G8_BIOLOGY_CONCEPT_CHECKS } from "@/lib/curriculum/grade8-biology-practice";
import { G8_EARTH_CONCEPT_CHECKS } from "@/lib/curriculum/grade8-earth-practice";
import { G8_HISTORY_CONCEPT_CHECKS } from "@/lib/curriculum/grade8-history-practice";
import { G8_GEOGRAPHY_CONCEPT_CHECKS } from "@/lib/curriculum/grade8-geography-practice";
import { G8_KHMER_CONCEPT_CHECKS } from "@/lib/curriculum/grade8-khmer-practice";
import { G8_ENGLISH_CONCEPT_CHECKS } from "@/lib/curriculum/grade8-english-practice";
import { G8_ICT_CONCEPT_CHECKS } from "@/lib/curriculum/grade8-ict-practice";
import { G10_ICT_CONCEPT_CHECKS } from "@/lib/curriculum/grade10-ict-practice";
import { G12_ICT_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-ict-practice";
import { G9_MATH_CONCEPT_CHECKS } from "@/lib/curriculum/grade9-math-practice";
import { G9_PHYSICS_CONCEPT_CHECKS } from "@/lib/curriculum/grade9-physics-practice";
import { G10_PHYSICS_CONCEPT_CHECKS } from "@/lib/curriculum/grade10-physics-practice";
import { G11_PHYS_CONCEPT_CHECKS } from "@/lib/curriculum/grade11-physics-practice";
import { G12_PHYS_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-physics-practice";
import { G9_CHEMISTRY_CONCEPT_CHECKS } from "@/lib/curriculum/grade9-chemistry-practice";
import { G10_CHEMISTRY_CONCEPT_CHECKS } from "@/lib/curriculum/grade10-chemistry-practice";
import { G11_CHEM_CONCEPT_CHECKS } from "@/lib/curriculum/grade11-chemistry-practice";
import { G12_CHEM_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-chemistry-practice";
import { G9_BIOLOGY_CONCEPT_CHECKS } from "@/lib/curriculum/grade9-biology-practice";
import { G10_BIOLOGY_CONCEPT_CHECKS } from "@/lib/curriculum/grade10-biology-practice";
import { G11_BIO_CONCEPT_CHECKS } from "@/lib/curriculum/grade11-biology-practice";
import { G12_BIO_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-biology-practice";
import { G9_EARTH_CONCEPT_CHECKS } from "@/lib/curriculum/grade9-earth-practice";
import { G10_EARTH_CONCEPT_CHECKS } from "@/lib/curriculum/grade10-earth-practice";
import { G11_EARTH_CONCEPT_CHECKS } from "@/lib/curriculum/grade11-earth-practice";
import { G12_EARTH_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-earth-practice";
import { G9_HISTORY_CONCEPT_CHECKS } from "@/lib/curriculum/grade9-history-practice";
import { G10_HISTORY_CONCEPT_CHECKS } from "@/lib/curriculum/grade10-history-practice";
import { G11_HISTORY_CONCEPT_CHECKS } from "@/lib/curriculum/grade11-history-practice";
import { G12_HISTORY_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-history-practice";
import { G9_GEOGRAPHY_CONCEPT_CHECKS } from "@/lib/curriculum/grade9-geography-practice";
import { G10_GEOGRAPHY_CONCEPT_CHECKS } from "@/lib/curriculum/grade10-geography-practice";
import { G11_GEOGRAPHY_CONCEPT_CHECKS } from "@/lib/curriculum/grade11-geography-practice";
import { G12_GEOGRAPHY_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-geography-practice";
import { G9_ENGLISH_CONCEPT_CHECKS } from "@/lib/curriculum/grade9-english-practice";
import { G10_ENGLISH_CONCEPT_CHECKS } from "@/lib/curriculum/grade10-english-practice";
import { G12_ENGLISH_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-english-practice";
import { G9_MORALITY_CONCEPT_CHECKS } from "@/lib/curriculum/grade9-morality-practice";
import { G12_MORALITY_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-morality-practice";
import { G9_KHMER_CONCEPT_CHECKS } from "@/lib/curriculum/grade9-khmer-practice";
import { G10_MATH_CONCEPT_CHECKS } from "@/lib/curriculum/grade10-math-practice";
import { G11_MATH_CONCEPT_CHECKS } from "@/lib/curriculum/grade11-math-practice";
import { G12_MATH_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-math-practice";
import { G10_KHMER_CONCEPT_CHECKS } from "@/lib/curriculum/grade10-khmer-practice";
import { G11_KHMER_CONCEPT_CHECKS } from "@/lib/curriculum/grade11-khmer-practice";
import { G12_KHMER_CONCEPT_CHECKS } from "@/lib/curriculum/grade12-khmer-practice";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { useProfile } from "@/lib/use-profile";
import { AppShell } from "@/components/layout/app-shell";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { getCuratedLesson, isUUID } from "@/lib/curated-lessons";
import { sounds } from "@/lib/sound-effects";
import { launchConfetti } from "@/lib/confetti";
import { LessonContentRenderer } from "@/components/features/curriculum/lesson-content-renderer";
import { LessonNavigationSidebar } from "@/components/features/curriculum/lesson-navigation-sidebar";
import { LessonCompletionFooter } from "@/components/features/curriculum/lesson-completion-footer";
import {
  extractLessonOutline,
  findLessonUnitContext,
} from "@/components/features/curriculum/lesson-toc";
import { ReferenceRepository } from "@/services/supabase/reference.repository";

export const Route = createFileRoute("/_authenticated/lessons/$lessonId")({
  ssr: false,
  head: () => ({ meta: [{ title: "Lesson — ScienceKH" }] }),
  component: LessonPage,
  errorComponent: LessonErrorComponent,
});

const routeApi = getRouteApi("/_authenticated/lessons/$lessonId");

class SafeMarkdownBoundary extends Component<
  { children: React.ReactNode; fallbackText: string },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallbackText: string }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err: any) {
    console.error("Markdown rendering error:", err);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap font-sans leading-relaxed">
          {this.props.fallbackText}
        </div>
      );
    }
    return this.props.children;
  }
}

class LessonContentErrorBoundary extends Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean; error: any }
> {
  constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  componentDidCatch(error: any, info: any) {
    console.error("Lesson content rendering error:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs sm:text-sm leading-relaxed">
            <p className="font-bold mb-1">មានការរអាក់រអួលក្នុងការបង្ហាញផ្នែកខ្លះនៃមេរៀន</p>
            <p className="text-xs text-amber-700 dark:text-amber-300">
              អ្នកអាចបន្តរៀន និងធ្វើតេស្ត Quiz បានជាធម្មតា។
            </p>
          </div>
        )
      );
    }
    return this.props.children;
  }
}

function SafeMathBlock({ math, className }: { math: string; className?: string }) {
  const html = useMemo(() => {
    if (!math || typeof math !== "string") return null;
    try {
      const sanitized = cleanLatexMathString(math);
      return katex.renderToString(sanitized, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return null;
    }
  }, [math]);

  if (!html) {
    return <div className={cn("max-w-full overflow-x-auto font-mono text-sm", className)}>{math || ""}</div>;
  }
  return (
    <div
      className={cn("max-w-full overflow-x-auto overflow-y-hidden text-[0.9em] sm:text-[1em]", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function LessonErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error("Lesson route error:", error);
  const params = Route.useParams({ strict: false } as any);
  const lessonId = params?.lessonId || "";
  const isKhmer = typeof window !== "undefined"
    ? (localStorage.getItem("sciencekh_lang") || "km") === "km"
    : true;

  return (
    <main className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-4">
      <div className="h-16 w-16 rounded-3xl grid place-items-center bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 text-2xl shadow-xs">
        ⚠️
      </div>
      <div className="space-y-1.5 max-w-sm">
        <h2 className="font-display font-black text-lg text-slate-900 dark:text-white">
          {isKhmer ? "មានបញ្ហាបច្ចេកទេសលើមេរៀននេះ" : "Technical Issue Loading Lesson"}
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed">
          {isKhmer
            ? "ប្រព័ន្ធមិនអាចបង្ហាញទិន្នន័យមេរៀនបានពេញលេញនៅពេលនេះទេ។ អ្នកអាចធ្វើតេស្ត Quiz ភ្លាមៗ ឬត្រឡប់ទៅកម្មវិធីសិក្សាវិញ។"
            : "The lesson content could not be fully loaded right now. You can take the interactive quiz directly or return to the curriculum roadmap."}
        </p>
      </div>

      {Boolean(error) && (
        <details open className="mt-2 text-left p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300 max-w-md w-full">
          <summary className="font-semibold cursor-pointer">
            {isKhmer ? "ព័ត៌មានលម្អិតបច្ចេកទេស (Error Details)" : "Technical Details"}
          </summary>
          <pre className="mt-2 overflow-auto max-h-40 whitespace-pre-wrap font-mono text-[10px]">
            {error instanceof Error ? error.stack || error.message : String(error)}
          </pre>
        </details>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-300 transition cursor-pointer"
        >
          {isKhmer ? "ព្យាយាមម្តងទៀត" : "Try Again"}
        </button>
        {lessonId ? (
          <Link
            to="/lessons/$lessonId/quiz"
            params={{ lessonId }}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 shadow-sm cursor-pointer"
          >
            {isKhmer ? "ធ្វើតេស្ត Quiz ជំនួសវិញ →" : "Take Quiz Instead →"}
          </Link>
        ) : null}
        <Link
          to="/lessons"
          className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold text-xs"
        >
          {isKhmer ? "ត្រឡប់ទៅកម្មវិធីសិក្សា" : "Back to Curriculum"}
        </Link>
        <Link
          to="/home"
          className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold text-xs"
        >
          {isKhmer ? "ត្រឡប់ទៅទំព័រដើម" : "Back to Home"}
        </Link>
      </div>
    </main>
  );
}

// Subject Theme Helpers
function getSubjectTheme(slug?: string) {
  switch (slug) {
    case "mathematics":
      return {
        gradient: "from-blue-600 via-indigo-600 to-blue-700",
        badgeBg: "bg-blue-50 dark:bg-blue-950/60",
        badgeText: "text-blue-700 dark:text-blue-300",
        border: "border-blue-200 dark:border-blue-800",
        icon: Calculator,
      };
    case "physics":
      return {
        gradient: "from-purple-600 via-fuchsia-600 to-purple-700",
        badgeBg: "bg-purple-50 dark:bg-purple-950/60",
        badgeText: "text-purple-700 dark:text-purple-300",
        border: "border-purple-200 dark:border-purple-800",
        icon: Atom,
      };
    case "chemistry":
      return {
        gradient: "from-emerald-600 via-teal-600 to-emerald-700",
        badgeBg: "bg-emerald-50 dark:bg-emerald-950/60",
        badgeText: "text-emerald-700 dark:text-emerald-300",
        border: "border-emerald-200 dark:border-emerald-800",
        icon: FlaskConical,
      };
    case "biology":
      return {
        gradient: "from-teal-600 via-emerald-600 to-teal-700",
        badgeBg: "bg-teal-50 dark:bg-teal-950/60",
        badgeText: "text-teal-700 dark:text-teal-300",
        border: "border-teal-200 dark:border-teal-800",
        icon: Dna,
      };
    case "earth":
      return {
        gradient: "from-amber-500 via-orange-600 to-amber-700",
        badgeBg: "bg-amber-50 dark:bg-amber-950/60",
        badgeText: "text-amber-700 dark:text-amber-300",
        border: "border-amber-200 dark:border-amber-800",
        icon: Globe,
      };
    default:
      return {
        gradient: "from-emerald-600 to-teal-700",
        badgeBg: "bg-emerald-50 dark:bg-emerald-950/60",
        badgeText: "text-emerald-700 dark:text-emerald-300",
        border: "border-emerald-200 dark:border-emerald-800",
        icon: Layers,
      };
  }
}

// Real-World Pedagogical Insights & Practical Application
function getLessonPracticalInsight(titleEn: string, titleKm: string, isKhmer: boolean): string | null {
  const text = `${titleEn} ${titleKm}`.toLowerCase();

  if (text.includes("limit") || text.includes("លីមីត")) {
    return isKhmer
      ? "លីមីត គឺជាគ្រឹះនៃគណិតវិទ្យាវិភាគទំនើប! វិស្វករប្រើវាដើម្បីគណនាអត្រាបម្រែបម្រួលភ្លាមៗ ដូចជាល្បឿនរថយន្ត និងចរន្តអគ្គិសនីឆ្លាស់។"
      : "Limits form the foundation of modern calculus, allowing engineers to determine instantaneous rates of change, velocity curves, and alternating currents.";
  }
  if (text.includes("asymptote") || text.includes("អាស៊ីមតូត")) {
    return isKhmer
      ? "អាស៊ីមតូតជួយយើងទស្សន៍ទាយនិន្នាការនៃប្រព័ន្ធនៅពេលតម្លៃកើនឡើងដល់អនន្ត ដូចជាទិន្នផលសេដ្ឋកិច្ច ឬកំហាប់ថ្នាំក្នុងរាងកាយ។"
      : "Asymptotes model long-term equilibrium as variables approach infinity, such as pharmacological clearance rates in human physiology.";
  }
  if (text.includes("continuity") || text.includes("ភាពជាប់")) {
    return isKhmer
      ? "ភាពជាប់នៃអនុគមន៍ធានាថាគ្មានការដាច់ទិន្នន័យឡើយ! ទ្រឹស្តីបទតម្លៃកណ្តាលជួយបញ្ជាក់ពីអត្ថិភាពនៃចំណុចតុល្យភាពក្នុងធម្មជាតិ។"
      : "Continuity ensures unbroken physical states; the Intermediate Value Theorem mathematically guarantees the existence of equilibrium points in nature.";
  }
  if (text.includes("derivative") || text.includes("ដេរីវេ")) {
    return isKhmer
      ? "ដេរីវេ គឺជាការគណនាល្បឿននៃបម្រែបម្រួល! គ្រប់ប្រព័ន្ធ GPS និងរ៉ុក្កែតសុទ្ធតែប្រើដេរីវេដើម្បីកែសម្រួលគន្លងធ្វើដំណើរក្នុងពេលជាក់ស្តែង។"
      : "Derivatives measure rates of change; GPS routing and aerospace guidance systems continuously apply derivatives for real-time trajectory adjustments.";
  }
  if (text.includes("integer") || text.includes("ចំនួនគត់") || text.includes("algebraic")) {
    return isKhmer
      ? "ក្នុងជីវិតពិត នៅពេលសីតុណ្ហភាពធ្លាក់ចុះក្រោមសូន្យ (-5°C) ឬក្នុងគណនេយ្យ ចំនួនអវិជ្ជមានជួយយើងគណនាយ៉ាងសុក្រឹតបំផុត។"
      : "Sub-zero temperatures (-5°C) and financial balances rely on negative integers for mathematically precise balance sheets.";
  }
  if (text.includes("fraction") || text.includes("ប្រភាគ") || text.includes("percentage")) {
    return isKhmer
      ? "ប្រភាគ និងភាគរយ គឺជាភាសារបស់វិស្វករ និងពាណិជ្ជករ! ការដឹងពីសមាមាត្រជួយយើងលាយសារធាតុ ឬគណនាទិន្នផលបានយ៉ាងត្រឹមត្រូវ។"
      : "Fractions and percentages are the universal language of ratios, chemical formulations, and financial calculations.";
  }
  if (text.includes("equation") || text.includes("សមីការ")) {
    return isKhmer
      ? "សមីការ គឺជាឧបករណ៍ស្វែងរកចម្លើយមិនស្គាល់ (x) ក្នុងវិទ្យាសាស្ត្រ និងវិស្វកម្ម ដោយបម្លែងបញ្ហាស្មុគស្មាញទៅជាដំណោះស្រាយជាក់លាក់។"
      : "Equations turn unknown questions into definite mathematical solutions across engineering and natural sciences.";
  }
  if (text.includes("integral") || text.includes("អាំងតេក្រាល")) {
    return isKhmer
      ? "អាំងតេក្រាល គឺជាវិធីបូកបញ្ចូលបំណែកតូចៗគ្មានដែនកំណត់! វិស្វករអវកាសប្រើវាដើម្បីគណនាគន្លងផ្លូវ និងកម្លាំងរុញរបស់គ្រាប់រ៉ុក្កែត។"
      : "Integrals sum infinitesimal slices, enabling aerospace engineers to compute total thrust and orbital trajectories.";
  }
  if (
    text.includes("newton") ||
    text.includes("ញូតុន") ||
    text.includes("motion") ||
    text.includes("ចលនា")
  ) {
    return isKhmer
      ? "ច្បាប់ញូតុន F = m·a បង្ហាញថាកម្លាំងបង្កើតបម្រែបម្រួលល្បឿន! រថយន្តទំនើប និងយន្តហោះសុទ្ធតែរចនាតាមសមីការនេះ។"
      : "Newton's F = m·a is the fundamental bedrock of mechanical design, vehicle safety, and aeronautical lift.";
  }
  if (text.includes("acid") || text.includes("ph") || text.includes("អាស៊ីត")) {
    return isKhmer
      ? "កម្រិត pH ក្នុងឈាមមនុស្សត្រូវតែរក្សាឱ្យបានចន្លោះ 7.35–7.45 យ៉ាងតឹងរ៉ឹង ដើម្បីឱ្យអង់ស៊ីមជីវិតដំណើរការប្រក្រតី។"
      : "Human blood pH is strictly maintained at 7.35–7.45; chemical buffer systems keep our cellular enzymes functioning.";
  }

  // Return null if no specific pedagogical insight is curated — avoids generic AI-style placeholder text!
  return null;
}

// Quick Concept Check Questions
interface ConceptCheckData {
  questionKm: string;
  questionEn: string;
  options: { labelKm: string; labelEn: string; isCorrect: boolean }[];
  explanationKm: string;
  explanationEn: string;
}

const CONCEPT_CHECKS: Record<string, ConceptCheckData> = {
  ...G7_MATH_CONCEPT_CHECKS,
  ...G7_PHYSICS_CONCEPT_CHECKS,
  ...G7_CHEMISTRY_CONCEPT_CHECKS,
  ...G7_BIOLOGY_CONCEPT_CHECKS,
  ...G7_EARTH_CONCEPT_CHECKS,
  ...G7_KHMER_CONCEPT_CHECKS,
  ...G7_ENGLISH_CONCEPT_CHECKS,
  ...G7_HISTORY_CONCEPT_CHECKS,
  ...G7_GEOGRAPHY_CONCEPT_CHECKS,
  ...G7_ICT_CONCEPT_CHECKS,
  ...G7_MORALITY_CONCEPT_CHECKS,
  ...G8_MATH_CONCEPT_CHECKS,
  ...G8_PHYSICS_CONCEPT_CHECKS,
  ...G8_CHEMISTRY_CONCEPT_CHECKS,
  ...G8_BIOLOGY_CONCEPT_CHECKS,
  ...G8_EARTH_CONCEPT_CHECKS,
  ...G8_HISTORY_CONCEPT_CHECKS,
  ...G8_GEOGRAPHY_CONCEPT_CHECKS,
  ...G8_KHMER_CONCEPT_CHECKS,
  ...G8_ENGLISH_CONCEPT_CHECKS,
  ...G8_ICT_CONCEPT_CHECKS,
  ...G9_MATH_CONCEPT_CHECKS,
  ...G9_PHYSICS_CONCEPT_CHECKS,
  ...G9_CHEMISTRY_CONCEPT_CHECKS,
  ...G9_BIOLOGY_CONCEPT_CHECKS,
  ...G9_EARTH_CONCEPT_CHECKS,
  ...G9_HISTORY_CONCEPT_CHECKS,
  ...G9_GEOGRAPHY_CONCEPT_CHECKS,
  ...G9_ENGLISH_CONCEPT_CHECKS,
  ...G9_MORALITY_CONCEPT_CHECKS,
  ...G9_KHMER_CONCEPT_CHECKS,
  ...G10_MATH_CONCEPT_CHECKS,
  ...G11_MATH_CONCEPT_CHECKS,
  ...G12_MATH_CONCEPT_CHECKS,
  ...G10_KHMER_CONCEPT_CHECKS,
  ...G11_KHMER_CONCEPT_CHECKS,
  ...G12_KHMER_CONCEPT_CHECKS,
  ...G10_PHYSICS_CONCEPT_CHECKS,
  ...G11_PHYS_CONCEPT_CHECKS,
  ...G12_PHYS_CONCEPT_CHECKS,
  ...G10_CHEMISTRY_CONCEPT_CHECKS,
  ...G11_CHEM_CONCEPT_CHECKS,
  ...G12_CHEM_CONCEPT_CHECKS,
  ...G10_BIOLOGY_CONCEPT_CHECKS,
  ...G11_BIO_CONCEPT_CHECKS,
  ...G12_BIO_CONCEPT_CHECKS,
  ...G10_EARTH_CONCEPT_CHECKS,
  ...G11_EARTH_CONCEPT_CHECKS,
  ...G12_EARTH_CONCEPT_CHECKS,
  ...G10_HISTORY_CONCEPT_CHECKS,
  ...G11_HISTORY_CONCEPT_CHECKS,
  ...G12_HISTORY_CONCEPT_CHECKS,
  ...G10_GEOGRAPHY_CONCEPT_CHECKS,
  ...G11_GEOGRAPHY_CONCEPT_CHECKS,
  ...G12_GEOGRAPHY_CONCEPT_CHECKS,
  ...G10_ENGLISH_CONCEPT_CHECKS,
  ...G12_ENGLISH_CONCEPT_CHECKS,
  ...G10_ICT_CONCEPT_CHECKS,
  ...G12_ICT_CONCEPT_CHECKS,
  ...G12_MORALITY_CONCEPT_CHECKS,
};

function LessonPage() {
  const { lessonId } = Route.useParams();
  const { user } = useAuth();
  const { lang, setLanguage } = useProfile();
  const qc = useQueryClient();
  const navigate = useNavigate();

  // 1-Tap Bilingual View State synchronized with global profile language
  const [viewLang, setViewLang] = useState<"km" | "en">(lang || "km");
  useEffect(() => {
    if (lang) {
      setViewLang(lang);
    }
  }, [lang]);
  const isKhmer = viewLang === "km";

  // Interactive Concept Check state
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [hasAnsweredCheck, setHasAnsweredCheck] = useState(false);
  const [hasPassedConceptCheck, setHasPassedConceptCheck] = useState(false);

  // Short Practice Exercises & Calculation State
  const [activeExerciseIdx, setActiveExerciseIdx] = useState(0);
  const [selectedExerciseOptionIdx, setSelectedExerciseOptionIdx] = useState<number | null>(null);
  const [hasAnsweredExercise, setHasAnsweredExercise] = useState(false);
  const [showExerciseSolution, setShowExerciseSolution] = useState(false);
  const [completedExerciseIds, setCompletedExerciseIds] = useState<Set<string>>(new Set());
  const [activeSectionId, setActiveSectionId] = useState<string>("lesson-intro");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showMobileOutline, setShowMobileOutline] = useState<boolean>(false);
  const [isDesktopOutlineOpen, setIsDesktopOutlineOpen] = useState<boolean>(true);

  useEffect(() => {
    setSelectedOptionIdx(null);
    setHasAnsweredCheck(false);
    setHasPassedConceptCheck(false);
    setActiveExerciseIdx(0);
    setSelectedExerciseOptionIdx(null);
    setHasAnsweredExercise(false);
    setShowExerciseSolution(false);
    setCompletedExerciseIds(new Set());
    setActiveSectionId("lesson-intro");
    setScrollProgress(0);
    setShowMobileOutline(false);
  }, [lessonId]);

  const { data: lesson, isLoading } = useQuery({
    queryKey: ["lesson", lessonId],
    queryFn: async () => {
      const curated = getCuratedLesson(lessonId);
      if (curated) return curated;

      if (!isUUID(lessonId)) return null;

      try {
        const { data, error } = await supabase
          .from("lessons")
          .select("*, subject:subjects(name_en, name_km, slug), quiz:quizzes(id)")
          .eq("id", lessonId)
          .maybeSingle();
        if (error) return null;
        return data;
      } catch {
        return null;
      }
    },
  });

  const practiceExercises = useMemo(() => {
    if (!lesson) return [];
    try {
      return getLessonPracticeExercises(lesson as any) || [];
    } catch (err) {
      console.warn("Failed to get practice exercises:", err);
      return [];
    }
  }, [lesson]);

  const unitContext = useMemo(
    () => findLessonUnitContext(lessonId, lesson?.grade, lesson?.subject?.slug),
    [lessonId, lesson?.grade, lesson?.subject?.slug],
  );

  const { data: relatedReferences = [] } = useQuery({
    queryKey: ["lesson-related-refs", lessonId, lesson?.grade, lesson?.subject?.slug],
    enabled: !!lesson?.grade && !!lesson?.subject?.slug,
    queryFn: async () => {
      if (!lesson?.grade || !lesson?.subject?.slug) return [];
      const refs = await ReferenceRepository.getReferences({
        grade: lesson.grade,
        stream: "all",
        subjectSlug: lesson.subject.slug,
        referenceType: "all",
        searchQuery: "",
      });

      // Rank references by keyword relevance to current lesson & unit
      const keywords = `${lesson.title_en} ${lesson.title_km} ${unitContext.unit?.title_en || ""} ${unitContext.unit?.title_km || ""}`
        .toLowerCase()
        .split(/[\s,&:·/()-]+/)
        .filter((w) => w.length >= 4 && !["functions", "grade", "lesson", "unit", "forms"].includes(w));

      const scored = refs
        .map((r) => {
          const hay = `${r.titleEn} ${r.originalTitleKh} ${(r.keyTerms || []).join(" ")} ${(r.tags || []).join(" ")}`.toLowerCase();
          const score = keywords.reduce((acc, kw) => (hay.includes(kw) ? acc + 1 : acc), 0);
          return { ref: r, score };
        })
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((item) => item.ref);

      return scored.slice(0, 3);
    },
  });

  const tocItems = useMemo(() => {
    const activeBody = lesson ? (isKhmer ? lesson.body_km : lesson.body_en) : "";
    const hasCheck = lesson ? Boolean(CONCEPT_CHECKS[lesson.id]) : false;
    return extractLessonOutline(activeBody, {
      isKhmer,
      hasConceptCheck: hasCheck,
      hasPracticeExercises: practiceExercises.length > 0,
    });
  }, [lesson, isKhmer, practiceExercises.length]);

  useEffect(() => {
    if (typeof window === "undefined" || tocItems.length === 0) return;

    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(100, Math.round((scrollTop / maxScroll) * 100)));

      let currentId = tocItems[0]?.id || "lesson-intro";
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el?.getClientRects().length) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            currentId = item.id;
          }
        }
      }
      setActiveSectionId(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tocItems]);

  const scrollToSection = (id: string) => {
    sounds.playPop();
    setActiveSectionId(id);
    setShowMobileOutline(false);
    if (typeof document !== "undefined") {
      const target = document.getElementById(id);
      const section = target?.closest<HTMLDetailsElement>("details[data-lesson-section]");
      if (section) section.open = true;
      target?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const { data: progress } = useQuery({
    queryKey: ["progress", user?.id, lessonId],
    enabled: !!user,
    queryFn: async () => {
      if (!user) return null;
      if (!isUUID(lessonId)) {
        try {
          const saved =
            typeof window !== "undefined"
              ? localStorage.getItem(`sciencekh_progress_${user.id}_${lessonId}`)
              : null;
          return saved ? { status: saved } : null;
        } catch {
          return null;
        }
      }
      try {
        const { data } = await supabase
          .from("lesson_progress")
          .select("status")
          .eq("user_id", user.id)
          .eq("lesson_id", lessonId)
          .maybeSingle();
        return data;
      } catch {
        return null;
      }
    },
  });

  // Mark in-progress automatically on view
  useEffect(() => {
    let isMounted = true;
    if (!user || !lesson) return;
    if (progress) return;
    if (!isUUID(lessonId)) {
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(`sciencekh_progress_${user.id}_${lessonId}`, "in_progress");
          if (isMounted) {
            qc.invalidateQueries({ queryKey: ["progress", user.id, lessonId] });
          }
        } catch {
          // ignore storage error
        }
      }
      return;
    }
    supabase
      .from("lesson_progress")
      .upsert(
        { user_id: user.id, lesson_id: lessonId, status: "in_progress" },
        { onConflict: "user_id,lesson_id" },
      )
      .then(
        () => {
          if (isMounted) {
            qc.invalidateQueries({ queryKey: ["progress", user.id, lessonId] });
          }
        },
        (err: unknown) => {
          console.warn("Could not save lesson progress:", err);
        },
      );

    return () => {
      isMounted = false;
    };
  }, [user, lesson, progress, lessonId, qc]);

  // Complete lesson mutation
  const complete = useMutation({
    mutationFn: async () => {
      if (!user || !lesson) throw new Error("Not ready");
      if (!isUUID(lessonId)) {
        if (typeof window !== "undefined") {
          localStorage.setItem(`sciencekh_progress_${user.id}_${lessonId}`, "completed");
          localStorage.setItem(`sciencekh_progress_${lessonId}`, "completed");
          const userKey = `sciencekh_completed_lessons_${user.id}`;
          const uList = JSON.parse(localStorage.getItem(userKey) || "[]");
          if (!uList.includes(lessonId)) {
            uList.push(lessonId);
            localStorage.setItem(userKey, JSON.stringify(uList));
          }
          const allKey = `sciencekh_completed_lessons_all`;
          const aList = JSON.parse(localStorage.getItem(allKey) || "[]");
          if (!aList.includes(lessonId)) {
            aList.push(lessonId);
            localStorage.setItem(allKey, JSON.stringify(aList));
          }
        }
        sounds.playVictory();
        launchConfetti();
        if (progress?.status !== "completed") {
          const { data: p } = await supabase
            .from("profiles")
            .select("xp")
            .eq("id", user.id)
            .maybeSingle();
          if (p) {
            await supabase
              .from("profiles")
              .update({ xp: (p.xp ?? 0) + (lesson.xp_reward ?? 0) })
              .eq("id", user.id);
          }
        }
        return;
      }
      const { error: e1 } = await supabase.from("lesson_progress").upsert(
        {
          user_id: user.id,
          lesson_id: lessonId,
          status: "completed",
          completed_at: new Date().toISOString(),
        },
        { onConflict: "user_id,lesson_id" },
      );
      if (e1) throw e1;
      if (progress?.status !== "completed") {
        const { data: p } = await supabase
          .from("profiles")
          .select("xp")
          .eq("id", user.id)
          .maybeSingle();
        if (p) {
          await supabase
            .from("profiles")
            .update({ xp: (p.xp ?? 0) + (lesson.xp_reward ?? 0) })
            .eq("id", user.id);
        }
      }
    },
    onSuccess: () => {
      sounds.playVictory();
      launchConfetti();
      toast.success(
        isKhmer
          ? `+${lesson?.xp_reward ?? 35} XP — មេរៀនបានបញ្ចប់ដោយជោគជ័យ!`
          : `+${lesson?.xp_reward ?? 35} XP — Lesson completed!`,
      );
      qc.invalidateQueries({ queryKey: ["progress", user?.id, lessonId] });
      qc.invalidateQueries({ queryKey: ["profile", user?.id] });
      qc.invalidateQueries({ queryKey: ["student-progress", user?.id] });
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Could not save"),
  });

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] dark:bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
          <p className="text-xs font-bold text-slate-500">កំពុងផ្ទុកមេរៀន MoEYS...</p>
        </div>
      </main>
    );
  }

  if (!lesson) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] dark:bg-background flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="h-14 w-14 rounded-2xl grid place-items-center bg-slate-100 dark:bg-slate-800 text-2xl">
          🔍
        </div>
        <div className="space-y-1">
          <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
            រកមិនឃើញមេរៀននេះទេ
          </h2>
          <p className="text-xs text-slate-500 max-w-xs">
            មេរៀននេះប្រហែលជាត្រូវបានផ្លាស់ប្តូរ ឬមិនទាន់មានក្នុងប្រព័ន្ធ។
          </p>
        </div>
        <Link
          to="/lessons"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>ត្រឡប់ទៅកម្មវិធីសិក្សា</span>
        </Link>
      </main>
    );
  }

  const isCompleted = progress?.status === "completed";
  const body = isKhmer ? lesson.body_km : lesson.body_en;
  const title = isKhmer ? lesson.title_km : lesson.title_en;
  const summary = isKhmer ? lesson.summary_km : lesson.summary_en;
  const quizRaw = lesson.quiz as { id: string } | { id: string }[] | null | undefined;
  const quizId = Array.isArray(quizRaw) ? quizRaw[0]?.id : quizRaw?.id;

  const subjectSlug = lesson.subject?.slug || "general";
  const theme = getSubjectTheme(subjectSlug);
  const IconComp = theme.icon;
  const practicalInsight = getLessonPracticalInsight(lesson.title_en, lesson.title_km, isKhmer);
  const checkData = CONCEPT_CHECKS[lesson.id] || null;
  const currentExercise = practiceExercises[activeExerciseIdx] || practiceExercises[0] || null;
  const hasVerifiedInlineMastery =
    (!checkData && practiceExercises.length === 0) ||
    hasPassedConceptCheck ||
    completedExerciseIds.size > 0;

  const handleMarkUnderstood = () => {
    if (!hasVerifiedInlineMastery) {
      sounds.playWrong();
      toast.info(
        isKhmer
          ? "សូមឆ្លើយសំណួរពិចារណា ឬលំហាត់អនុវត្តខាងក្រោមឱ្យត្រូវយ៉ាងតិច ១ ជាមុនសិន!"
          : "Please solve the Concept Check or at least 1 Practice Exercise below first!",
      );
      if (typeof document !== "undefined") {
        document.getElementById("lesson-mastery-check")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
      return;
    }
    complete.mutate();
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white dark:bg-slate-950 text-[#111827] dark:text-slate-100 selection:bg-emerald-500 selection:text-white flex flex-col">
      {/* ================================================================== */}
      {/* 1. DISTRACTION-FREE FULL-SCREEN READER BAR                         */}
      {/* ================================================================== */}
      <header className="sticky top-0 z-30 border-b border-[#E5EAF0] dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md pt-[max(3.25rem,calc(env(safe-area-inset-top,0px)+0.5rem))] max-[441px]:pt-[max(1rem,calc(env(safe-area-inset-top,0px)+0.25rem))] px-5 sm:px-8 lg:px-12 lg:pt-2">
        <div className="mx-auto w-full max-w-[1360px] h-13 max-[441px]:h-12 flex items-center justify-between gap-3">
          {/* Left: Back to Curriculum & Compact Context */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/lessons"
              onClick={() => sounds.playPop()}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 text-xs font-semibold leading-relaxed sm:leading-normal text-[#64748B] hover:text-[#111827] dark:hover:text-white transition min-h-[44px] shrink-0"
              aria-label={isKhmer ? "ត្រឡប់ទៅកម្មវិធីសិក្សា" : "Back to Curriculum"}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{isKhmer ? "កម្មវិធីសិក្សា" : "Curriculum"}</span>
            </Link>

            <span className="hidden sm:inline text-[#E5EAF0] dark:text-slate-700">/</span>

            <span className="hidden sm:inline text-xs text-[#64748B] truncate">
              {lesson.subject
                ? isKhmer
                  ? lesson.subject.name_km
                  : lesson.subject.name_en
                : "STEM"}{" "}
              · {isKhmer ? `ថ្នាក់ទី ${lesson.grade}` : `Grade ${lesson.grade}`}
            </span>
          </div>

          {/* Right: Outline Toggle (when collapsed) & 1-Tap Bilingual Switcher */}
          <div className="flex items-center gap-2.5 shrink-0">
            {!isDesktopOutlineOpen && (
              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setIsDesktopOutlineOpen(true);
                }}
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E5EAF0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 text-xs font-semibold text-[#111827] dark:text-slate-200 hover:border-[#059669] transition cursor-pointer"
              >
                <span>{isKhmer ? "មាតិកាមេរៀន" : "Outline"}</span>
              </button>
            )}

            <div className="inline-flex p-0.5 rounded-xl border border-[#E5EAF0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800 shrink-0">
              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setViewLang("km");
                  setLanguage("km");
                }}
                className={cn(
                  "inline-flex min-h-11 min-w-11 items-center justify-center px-2 rounded-lg font-semibold text-xs leading-relaxed transition cursor-pointer",
                  viewLang === "km"
                    ? "bg-white dark:bg-slate-900 text-[#059669] shadow-2xs"
                    : "text-[#64748B] hover:text-[#111827]",
                )}
              >
                ខ្មែរ
              </button>
              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setViewLang("en");
                  setLanguage("en");
                }}
                className={cn(
                  "inline-flex min-h-11 min-w-11 items-center justify-center px-2 rounded-lg font-semibold text-xs leading-relaxed transition cursor-pointer",
                  viewLang === "en"
                    ? "bg-white dark:bg-slate-900 text-[#059669] shadow-2xs"
                    : "text-[#64748B] hover:text-[#111827]",
                )}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* 2. FULL-SCREEN TEXTBOOK WORKSPACE                                  */}
      {/* ================================================================== */}
      <div className="flex-1 w-full max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 py-3 sm:py-6 lg:py-10 flex items-start justify-center gap-12">
        <LessonContentErrorBoundary>
          <article
            lang={isKhmer ? "km" : "en"}
            className="w-full max-w-[820px] min-w-0 pb-8 lg:pb-16"
          >
            <div className="space-y-2.5 sm:space-y-8">
              {/* Compact Lesson Header */}
              <header
                id="lesson-intro"
                className="scroll-mt-24 space-y-1.5 sm:space-y-3 pb-2 sm:pb-6 border-b-0 sm:border-b border-[#E5EAF0] dark:border-slate-800"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#059669] dark:text-emerald-400">
                  <span>
                    {lesson.subject
                      ? isKhmer
                        ? lesson.subject.name_km
                        : lesson.subject.name_en
                      : "STEM"}
                  </span>
                  <span className="text-[#E5EAF0] dark:text-slate-700">·</span>
                  <span>
                    {isKhmer ? `ថ្នាក់ទី ${lesson.grade}` : `Grade ${lesson.grade}`}
                  </span>
                  <span className="text-[#E5EAF0] dark:text-slate-700">·</span>
                  <span>
                    {isKhmer ? `មេរៀនទី ${lesson.sort_order}` : `Lesson ${lesson.sort_order}`}
                  </span>
                </div>

                <h1 className="font-display text-[23px] sm:text-[30px] font-semibold sm:font-extrabold text-[#111827] dark:text-white leading-relaxed sm:leading-snug tracking-tight">
                  {title}
                </h1>

                {summary && (
                  <p className="font-sans text-[15px] sm:text-[16.5px] text-[#64748B] dark:text-slate-400 leading-[1.65] sm:leading-[1.7]">
                    {summary}
                  </p>
                )}

                <div className="flex items-center gap-3 text-[11px] sm:text-xs leading-relaxed sm:leading-normal text-[#64748B] pt-0.5 flex-wrap">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    <span>
                      {lesson.estimated_minutes} {isKhmer ? "នាទីអាន" : "min read"}
                    </span>
                  </span>
                  {unitContext.unit && (
                    <>
                      <span className="text-[#E5EAF0] dark:text-slate-700">·</span>
                      <span className="truncate max-w-[360px]">
                        {isKhmer ? unitContext.unit.title_km : unitContext.unit.title_en}
                      </span>
                    </>
                  )}
                </div>

                {/* Two-Layer Curriculum Attribution Badge */}
                {(() => {
                  const objectiveId =
                    "objectiveId" in lesson ? lesson.objectiveId : undefined;
                  return (
                    <div className="flex items-center gap-2 pt-1 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/60 px-2.5 py-0.5 text-[11px] font-semibold leading-relaxed text-emerald-700 dark:text-emerald-300">
                        <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          {isKhmer ? "ស្របតាមកម្មវិធីសិក្សា MoEYS" : "Aligned with MoEYS Curriculum"}
                          {objectiveId ? ` · ${objectiveId}` : ""}
                        </span>
                      </span>
                      {objectiveId && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 text-[11px] font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>{isKhmer ? "អត្ថបទដើម ScienceKH" : "ScienceKH Original"}</span>
                        </span>
                      )}
                    </div>
                  );
                })()}
              </header>

              {/* Mobile & Tablet Collapsible Lesson Contents */}
              <div className="xl:hidden border-y border-[#E5EAF0] dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setShowMobileOutline(!showMobileOutline);
                  }}
                  className="w-full min-h-11 px-1 py-2 flex items-center justify-between text-xs font-bold leading-relaxed text-[#111827] dark:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
                  aria-expanded={showMobileOutline}
                  aria-controls="lesson-contents-panel"
                >
                  <span>{isKhmer ? "ក្នុងមេរៀននេះ" : "On This Lesson"}</span>
                  {showMobileOutline ? (
                    <ChevronUp className="h-4 w-4 text-[#64748B]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#64748B]" />
                  )}
                </button>
                <ul
                  id="lesson-contents-panel"
                  hidden={!showMobileOutline}
                  className="px-1 pb-2 pt-2 border-t border-[#E5EAF0] dark:border-slate-800 space-y-0.5"
                >
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={cn(
                          "w-full min-h-11 text-left py-2 rounded-lg text-xs leading-relaxed cursor-pointer transition",
                          item.level === 3 ? "pl-5 pr-2" : "px-2",
                          item.id === activeSectionId
                            ? "text-[#059669] font-semibold bg-[#ECFDF5] dark:bg-emerald-950/40"
                            : "text-[#64748B] hover:text-[#111827]",
                        )}
                      >
                        {item.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why This Matters (Compact, only shown when lesson-specific) */}
              {practicalInsight && (
                <section className="border-l-2 border-[#059669] rounded-r-lg bg-[#F8FAFC] dark:bg-slate-900/50 px-3 py-1 sm:rounded-none sm:bg-transparent sm:dark:bg-transparent sm:px-0 sm:py-1 space-y-1">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#059669] dark:text-emerald-400">
                    {isKhmer ? "ហេតុអ្វីមេរៀននេះសំខាន់" : "Why This Matters"}
                  </h2>
                  <p className="font-sans text-[15px] sm:text-[15.5px] leading-[1.65] sm:leading-[1.7] text-[#111827]/90 dark:text-slate-300">
                    {practicalInsight}
                  </p>
                </section>
              )}

              {/* Main Textbook Body */}
              <LessonContentRenderer key={lesson.id} body={body} isKhmer={isKhmer} />

              {/* Review Question (Only rendered when supported by lesson data) */}
              {checkData && (
                <section
                  id="lesson-concept-check"
                  className="scroll-mt-24 pt-5 border-t border-[#E5EAF0] dark:border-slate-800 space-y-3 sm:space-y-4"
                >
                  <div className="space-y-1">
                    <h2 className="font-display text-[18px] sm:text-lg font-semibold sm:font-bold text-[#111827] dark:text-white leading-relaxed">
                      {isKhmer ? "សំណួរត្រួតពិនិត្យការយល់ដឹង" : "Review Question"}
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      {isKhmer
                        ? "ជ្រើសរើសចម្លើយដើម្បីផ្ទៀងផ្ទាត់ចំណុចគន្លឹះ"
                        : "Check your understanding of the key concept above"}
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    <div className="text-[15.5px] font-semibold text-[#111827] dark:text-slate-100 leading-relaxed">
                      <SafeMarkdownBoundary fallbackText={isKhmer ? checkData.questionKm : checkData.questionEn}>
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm, remarkMath]}
                          rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: false }]]}
                          components={{ p: ({ children }) => <span className="block">{children}</span> }}
                        >
                          {isKhmer ? checkData.questionKm : checkData.questionEn}
                        </ReactMarkdown>
                      </SafeMarkdownBoundary>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {checkData.options.map((opt, optIdx) => {
                        const isSelected = selectedOptionIdx === optIdx;
                        const isCorrect = opt.isCorrect;

                        return (
                          <button
                            key={opt.labelEn}
                            type="button"
                            onClick={() => {
                              setSelectedOptionIdx(optIdx);
                              setHasAnsweredCheck(true);
                              if (isCorrect) {
                                setHasPassedConceptCheck(true);
                                sounds.playCorrect();
                              } else {
                                sounds.playWrong();
                              }
                            }}
                            className={cn(
                              "min-h-11 px-3 py-2 rounded-lg border text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2 text-left",
                              isSelected
                                ? isCorrect
                                  ? "bg-[#059669] text-white border-[#059669]"
                                  : "bg-red-600 text-white border-red-600"
                                : "bg-white dark:bg-slate-900 border-[#E5EAF0] dark:border-slate-700 text-[#111827] dark:text-slate-200 hover:border-[#059669]",
                            )}
                          >
                            <span>{isKhmer ? opt.labelKm : opt.labelEn}</span>
                            {isSelected && isCorrect && <Check className="h-4 w-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnsweredCheck && selectedOptionIdx !== null && (
                      <div
                        className={cn(
                          "p-3 rounded-lg text-sm leading-relaxed border flex items-start gap-3",
                          checkData.options[selectedOptionIdx].isCorrect
                            ? "bg-[#ECFDF5] dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border-[#059669]/30"
                            : "bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-800",
                        )}
                      >
                        <ScienceMascot
                          pose={checkData.options[selectedOptionIdx].isCorrect ? "great" : "need-help"}
                          size="xs"
                          className="shrink-0 mt-0.5"
                        />
                        <div className="min-w-0">
                          <p className="font-bold mb-0.5">
                            {checkData.options[selectedOptionIdx].isCorrect
                              ? isKhmer
                                ? "ត្រឹមត្រូវ!"
                                : "Correct!"
                              : isKhmer
                                ? "មិនទាន់ត្រឹមត្រូវទេ"
                                : "Not quite right"}
                          </p>
                          <p>{isKhmer ? checkData.explanationKm : checkData.explanationEn}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Practice Exercises (Only rendered when supported by lesson data) */}
              {currentExercise && (
                <section
                  id="lesson-practice-exercises"
                  className="scroll-mt-24 pt-5 border-t border-[#E5EAF0] dark:border-slate-800 space-y-3 sm:space-y-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="space-y-1">
                      <h2 className="font-display text-[18px] sm:text-lg font-semibold sm:font-bold text-[#111827] dark:text-white leading-relaxed">
                        {isKhmer ? "លំហាត់អនុវត្ត" : "Practice Exercise"}
                      </h2>
                      <p className="text-xs text-[#64748B]">
                        {isKhmer ? currentExercise.titleKm : currentExercise.titleEn}
                      </p>
                    </div>

                    {practiceExercises.length > 1 && (
                      <span className="text-xs font-semibold text-[#64748B] bg-[#F8FAFC] dark:bg-slate-800 px-3 py-1 rounded-full border border-[#E5EAF0] dark:border-slate-700 shrink-0">
                        {activeExerciseIdx + 1} / {practiceExercises.length}
                      </span>
                    )}
                  </div>

                  <div className="space-y-3.5">
                    <p className="text-[15.5px] font-semibold text-[#111827] dark:text-slate-100 leading-relaxed">
                      {isKhmer ? currentExercise.questionKm : currentExercise.questionEn}
                    </p>

                    {currentExercise.formulaOrContext && (
                      <div className="min-w-0 max-w-full overflow-x-auto border-l-2 border-[#059669]/50 pl-3 py-2">
                        <SafeMathBlock math={currentExercise.formulaOrContext} />
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {currentExercise.options?.map((opt: any, optIdx: number) => {
                        const isSelected = selectedExerciseOptionIdx === optIdx;
                        const isCorrect = opt.isCorrect;

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => {
                              setSelectedExerciseOptionIdx(optIdx);
                              setHasAnsweredExercise(true);
                              if (isCorrect) {
                                sounds.playCorrect();
                                if (!completedExerciseIds.has(currentExercise.id)) {
                                  setCompletedExerciseIds((prev) => new Set([...prev, currentExercise.id]));
                                  toast.success(isKhmer ? "ត្រឹមត្រូវ!" : "Correct!");
                                }
                              } else {
                                sounds.playWrong();
                                toast.error(
                                  isKhmer
                                    ? "មិនទាន់ត្រឹមត្រូវទេ សូមសាកល្បងម្តងទៀត"
                                    : "Not quite, try again or view the solution",
                                );
                              }
                            }}
                            className={cn(
                              "min-h-11 px-3 py-2 rounded-lg border text-sm font-semibold transition-colors text-left flex items-center justify-between gap-2 cursor-pointer",
                              isSelected
                                ? isCorrect
                                  ? "bg-[#059669] text-white border-[#059669]"
                                  : "bg-red-600 text-white border-red-600"
                                : "bg-white dark:bg-slate-900 border-[#E5EAF0] dark:border-slate-700 text-[#111827] dark:text-slate-200 hover:border-[#059669]",
                            )}
                          >
                            <span>{isKhmer ? opt.labelKm : opt.labelEn}</span>
                            {isSelected && isCorrect && <Check className="h-4 w-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>

                    {currentExercise.tipKm && (
                      <p className="text-xs text-[#64748B] leading-relaxed">
                        <strong className="text-[#111827] dark:text-slate-200">
                          {isKhmer ? "គន្លឹះ៖ " : "Hint: "}
                        </strong>
                        {currentExercise.tipKm}
                      </p>
                    )}

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playPop();
                          setShowExerciseSolution(!showExerciseSolution);
                        }}
                        className="w-full min-h-11 px-3 py-2 rounded-lg border border-[#E5EAF0] dark:border-slate-700 text-xs font-semibold text-[#111827] dark:text-slate-200 flex items-center justify-between hover:border-[#059669] transition cursor-pointer"
                      >
                        <span>
                          {showExerciseSolution
                            ? isKhmer
                              ? "លាក់ដំណោះស្រាយលម្អិត"
                              : "Hide Step-by-Step Solution"
                            : isKhmer
                              ? "មើលដំណោះស្រាយលម្អិត"
                              : "View Step-by-Step Solution"}
                        </span>
                        {showExerciseSolution ? (
                          <ChevronUp className="h-4 w-4 text-[#64748B]" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-[#64748B]" />
                        )}
                      </button>

                      {showExerciseSolution && (
                        <div className="border-l-2 border-[#E5EAF0] dark:border-slate-700 pl-3 py-2 text-[15px] leading-relaxed text-[#111827] dark:text-slate-200">
                          <SafeMarkdownBoundary
                            fallbackText={
                              isKhmer
                                ? currentExercise.stepByStepSolutionKm
                                : currentExercise.stepByStepSolutionEn
                            }
                          >
                            <ReactMarkdown
                              remarkPlugins={[remarkGfm, remarkMath]}
                              rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: false }]]}
                            >
                              {isKhmer
                                ? currentExercise.stepByStepSolutionKm
                                : currentExercise.stepByStepSolutionEn}
                            </ReactMarkdown>
                          </SafeMarkdownBoundary>
                        </div>
                      )}
                    </div>

                    {practiceExercises.length > 1 && (
                      <div className="pt-2 flex items-center justify-between border-t border-[#E5EAF0] dark:border-slate-800 text-xs">
                        <span className="text-[#64748B]">
                          {isKhmer
                            ? `ដោះស្រាយបាន ${completedExerciseIds.size}/${practiceExercises.length}`
                            : `Solved ${completedExerciseIds.size}/${practiceExercises.length}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            sounds.playPop();
                            const nextIdx = (activeExerciseIdx + 1) % practiceExercises.length;
                            setActiveExerciseIdx(nextIdx);
                            setSelectedExerciseOptionIdx(null);
                            setHasAnsweredExercise(false);
                            setShowExerciseSolution(false);
                          }}
                          className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-700 text-[#059669] font-semibold flex items-center gap-1 hover:border-[#059669] transition cursor-pointer"
                        >
                          <span>{isKhmer ? "លំហាត់បន្ទាប់" : "Next Exercise"}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Lesson Completion & Progression Section */}
              <LessonCompletionFooter
                summary={summary}
                isCompleted={isCompleted}
                isCompleting={complete.isPending}
                isKhmer={isKhmer}
                xpReward={lesson.xp_reward}
                prevLesson={unitContext.prevLesson}
                nextLesson={unitContext.nextLesson}
                onMarkComplete={handleMarkUnderstood}
                onTakeQuiz={() => {
                  sounds.playPop();
                  navigate({ to: "/lessons/$lessonId/quiz", params: { lessonId } });
                }}
              />

              {/* Compact Source Attribution (Only verified curriculum metadata) */}
              <details className="pt-4 border-t border-[#E5EAF0] dark:border-slate-800 text-xs text-[#64748B]">
                <summary className="cursor-pointer font-semibold hover:text-[#111827] dark:hover:text-slate-200 select-none py-1">
                  {isKhmer ? "ព័ត៌មានប្រភព និងកម្មវិធីសិក្សា" : "Curriculum & Source Details"}
                </summary>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/40 border border-[#E5EAF0] dark:border-slate-800">
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider">
                      {isKhmer ? "មុខវិជ្ជា & កម្រិត" : "Subject & Grade"}
                    </span>
                    <span className="font-semibold text-[#111827] dark:text-slate-200">
                      {lesson.subject
                        ? isKhmer
                          ? lesson.subject.name_km
                          : lesson.subject.name_en
                        : "STEM"}{" "}
                      · {isKhmer ? `ថ្នាក់ទី ${lesson.grade}` : `Grade ${lesson.grade}`}
                    </span>
                  </div>
                  {unitContext.unit && (
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider">
                        {isKhmer ? "ជំពូក" : "Unit / Chapter"}
                      </span>
                      <span className="font-semibold text-[#111827] dark:text-slate-200">
                        {isKhmer ? unitContext.unit.title_km : unitContext.unit.title_en}
                      </span>
                    </div>
                  )}
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider">
                      {isKhmer ? "ប្រភេទមេរៀន" : "Content Type"}
                    </span>
                    <span className="font-semibold text-[#111827] dark:text-slate-200">
                      {"lessonType" in lesson && lesson.lessonType === "practice"
                        ? isKhmer
                          ? "លំហាត់អនុវត្តបន្ថែម"
                          : "Supplementary Practice"
                        : isKhmer
                          ? "មេរៀនស្របតាមកម្មវិធីសិក្សា MoEYS"
                          : "Aligned with MoEYS National Curriculum"}
                    </span>
                  </div>
                </div>
              </details>
            </div>
          </article>
        </LessonContentErrorBoundary>

        {/* Sticky Desktop Lesson Navigation Sidebar */}
        {isDesktopOutlineOpen && (
          <aside
            className="hidden xl:block w-[280px] shrink-0 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto no-scrollbar"
            aria-label={isKhmer ? "មាតិកាមេរៀន" : "Lesson Navigation"}
          >
            <LessonNavigationSidebar
              items={tocItems}
              activeSectionId={activeSectionId}
              scrollProgress={scrollProgress}
              isCompleted={isCompleted}
              isKhmer={isKhmer}
              labId={LESSON_TO_LAB_MAP[lessonId]}
              relatedReferences={relatedReferences}
              prevLesson={unitContext.prevLesson}
              nextLesson={unitContext.nextLesson}
              onSelectSection={scrollToSection}
              onCollapse={() => setIsDesktopOutlineOpen(false)}
            />
          </aside>
        )}
      </div>
    </div>
  );
}
