// ==============================================================================
// ScienceKH — Explore: Educational Resource Discovery Center (មជ្ឈមណ្ឌលស្វែងយល់ធនធានសិក្សា)
// Unifies Study References, National Exam Archive, and Saved Resources
// Minimalist, clean academic design aligned with MoEYS Grades 7–12 Curriculum
// ==============================================================================

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import {
  Search,
  BookOpen,
  FileText,
  Bookmark,
  ChevronRight,
  ArrowRight,
  Calculator,
  Atom,
  FlaskConical,
  Dna,
  GraduationCap,
  X,
  BookmarkCheck,
  Compass,
  Award,
} from "lucide-react";
import { useProfile } from "@/lib/use-profile";
import { AppShell } from "@/components/layout/app-shell";
import { cn, cleanLatexDisplayTitle } from "@/lib/utils";
import { sounds } from "@/lib/sound-effects";
import { ReferenceRepository } from "@/services/supabase/reference.repository";
import type { ReferenceEntry } from "@/types/reference-library";
import { ALL_CURATED_LESSONS } from "@/lib/curriculum";
import { HISTORICAL_EXAM_ARCHIVE } from "@/lib/moeys-exam-bank";
import { getOfflineExamIds } from "@/lib/offline-exam";
import { getSavedLessonIds } from "@/lib/saved-resources";

type ExploreTab = "all" | "references" | "exams" | "saved";

export const Route = createFileRoute("/_authenticated/explore")({
  head: () => ({
    meta: [
      { title: "Explore Resources — ScienceKH" },
      {
        name: "description",
        content:
          "Discover Cambodian MoEYS-aligned Study References, National Exam Archive, and saved learning materials.",
      },
    ],
  }),
  component: ExplorePage,
});

const SUBJECT_SHORTCUTS = [
  {
    slug: "mathematics",
    nameKm: "គណិតវិទ្យា",
    nameEn: "Mathematics",
    icon: Calculator,
    color: "text-blue-600 bg-blue-50 dark:bg-blue-950/60 border-blue-100 dark:border-blue-900/40",
  },
  {
    slug: "physics",
    nameKm: "រូបវិទ្យា",
    nameEn: "Physics",
    icon: Atom,
    color: "text-purple-600 bg-purple-50 dark:bg-purple-950/60 border-purple-100 dark:border-purple-900/40",
  },
  {
    slug: "chemistry",
    nameKm: "គីមីវិទ្យា",
    nameEn: "Chemistry",
    icon: FlaskConical,
    color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-100 dark:border-emerald-900/40",
  },
  {
    slug: "biology",
    nameKm: "ជីវវិទ្យា",
    nameEn: "Biology",
    icon: Dna,
    color: "text-teal-600 bg-teal-50 dark:bg-teal-950/60 border-teal-100 dark:border-teal-900/40",
  },
] as const;

function ExplorePage() {
  const { lang, data: profile } = useProfile();
  const isKhmer = lang === "km";

  const [activeTab, setActiveTab] = useState<ExploreTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState<number>(profile?.grade ?? 12);

  // Sync grade when profile finishes loading
  useEffect(() => {
    if (profile?.grade) {
      setSelectedGrade(profile.grade);
    }
  }, [profile?.grade]);

  // References Data
  const [allReferences, setAllReferences] = useState<ReferenceEntry[]>([]);
  const [isLoadingReferences, setIsLoadingReferences] = useState(true);

  // Saved resources ids
  const [bookmarkedRefIds, setBookmarkedRefIds] = useState<Set<string>>(new Set());
  const [savedExamIds, setSavedExamIds] = useState<Set<string>>(new Set());
  const [savedLessonIds, setSavedLessonIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    let mounted = true;
    setIsLoadingReferences(true);
    ReferenceRepository.getReferences({
      grade: selectedGrade,
      stream: "all",
      subjectSlug: "all",
      referenceType: "all",
      searchQuery: "",
    })
      .then((data: ReferenceEntry[]) => {
        if (mounted) {
          setAllReferences(data);
          setIsLoadingReferences(false);
        }
      })
      .catch(() => {
        if (mounted) setIsLoadingReferences(false);
      });

    if (typeof window !== "undefined") {
      setBookmarkedRefIds(ReferenceRepository.getBookmarkedIds());
      setSavedExamIds(new Set(getOfflineExamIds()));
      setSavedLessonIds(getSavedLessonIds());
    }

    return () => {
      mounted = false;
    };
  }, [selectedGrade]);

  // Unified Filtered Results
  const filteredReferences = useMemo(() => {
    if (!searchQuery.trim()) return allReferences;
    const q = searchQuery.toLowerCase();
    return allReferences.filter(
      (r) =>
        r.originalTitleKh.toLowerCase().includes(q) ||
        (r.titleEn && r.titleEn.toLowerCase().includes(q)) ||
        r.keyTerms.some((t) => t.toLowerCase().includes(q)) ||
        r.subjectSlug.toLowerCase().includes(q)
    );
  }, [allReferences, searchQuery]);

  const filteredExams = useMemo(() => {
    if (!searchQuery.trim()) return HISTORICAL_EXAM_ARCHIVE;
    const q = searchQuery.toLowerCase();
    return HISTORICAL_EXAM_ARCHIVE.filter(
      (e) =>
        e.originalTitleKh.toLowerCase().includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        (e.examinationYear && e.examinationYear.toString().includes(q))
    );
  }, [searchQuery]);

  // Saved Items collection
  const savedReferencesList = useMemo(() => {
    return allReferences.filter((r) => bookmarkedRefIds.has(r.id) || (r.slug && bookmarkedRefIds.has(r.slug)));
  }, [allReferences, bookmarkedRefIds]);

  const savedExamsList = useMemo(() => {
    return HISTORICAL_EXAM_ARCHIVE.filter((e) => savedExamIds.has(e.id));
  }, [savedExamIds]);

  const savedLessonsList = useMemo(() => {
    return ALL_CURATED_LESSONS.filter((l) => savedLessonIds.has(l.id));
  }, [savedLessonIds]);

  const totalSavedCount = savedReferencesList.length + savedExamsList.length + savedLessonsList.length;

  const tabs: Array<{ id: ExploreTab; labelKm: string; labelEn: string; count?: number }> = [
    { id: "all", labelKm: "ទាំងអស់", labelEn: "All" },
    { id: "references", labelKm: "ឯកសារយោង", labelEn: "References", count: allReferences.length },
    { id: "exams", labelKm: "វិញ្ញាសាជាតិ", labelEn: "Exams", count: HISTORICAL_EXAM_ARCHIVE.length },
    { id: "saved", labelKm: "បានរក្សាទុក", labelEn: "Saved", count: totalSavedCount },
  ];

  const getReferenceTitle = (ref: ReferenceEntry) => {
    const raw = !isKhmer && ref.titleEn ? ref.titleEn : ref.originalTitleKh;
    return cleanLatexDisplayTitle(raw);
  };

  return (
    <AppShell
      wide
      breadcrumbs={[
        { label: isKhmer ? "ទំព័រដើម" : "Home", href: "/home" },
        { label: isKhmer ? "ស្វែងយល់" : "Explore" },
      ]}
      activeGrade={selectedGrade}
      onGradeChange={setSelectedGrade}
    >
      {/* ================================================================== */}
      {/* 1. MOBILE-ONLY TOP HEADER: SAFE AREA INSET + SEARCH + TABS         */}
      {/* ================================================================== */}
      <header
        className="lg:hidden sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-colors header-safe-top mb-4"
        style={{ paddingTop: "max(2.75rem, calc(env(safe-area-inset-top, 0px) + 0.35rem))" }}
      >
        <div className="mx-auto w-full max-w-md sm:max-w-lg md:max-w-xl px-4 sm:px-6 pt-3 pb-2.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white shadow-2xs">
                <Compass className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h1 className="font-display text-sm font-black text-slate-900 dark:text-white leading-tight">
                  {isKhmer ? "ស្វែងយល់" : "Explore"}
                </h1>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-none truncate">
                  {isKhmer ? "ឯកសារយោង & វិញ្ញាសាជាតិ" : "References & Exam Archive"}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 shrink-0">
              <GraduationCap className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{isKhmer ? `ថ្នាក់ទី ${selectedGrade}` : `Grade ${selectedGrade}`}</span>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isKhmer
                  ? "ស្វែងរករូបមន្ត វិញ្ញាសា..."
                  : "Search formulas, exams..."
              }
              className="w-full h-10 pl-9.5 pr-9 rounded-xl border border-slate-200/90 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 -mx-4 px-4 sm:mx-0 sm:px-0">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setActiveTab(tab.id);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition active:scale-95 shrink-0 cursor-pointer border",
                    isSelected
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white font-bold"
                      : "bg-white dark:bg-slate-800 border-slate-200/90 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  )}
                >
                  <span>{isKhmer ? tab.labelKm : tab.labelEn}</span>
                  {typeof tab.count === "number" && (
                    <span
                      className={cn(
                        "text-[10px] font-bold px-1.5 py-0.2 rounded-full",
                        isSelected
                          ? "bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-900"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300"
                      )}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* 2. MAIN CONTENT CONTAINER                                          */}
      {/* ================================================================== */}
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-none mx-auto px-4 sm:px-6 lg:px-0 space-y-6 pb-36 lg:pb-10">
        {/* Desktop Header */}
        <header className="hidden lg:flex lg:items-end justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {isKhmer ? "ស្វែងយល់ធនធានសិក្សា" : "Explore Resources"}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {isKhmer
                ? `រូបមន្ត ឯកសារយោង និងវិញ្ញាសាជាតិសម្រាប់ថ្នាក់ទី ${selectedGrade}`
                : `Formulas, study references, and national exam papers for Grade ${selectedGrade}`}
            </p>
          </div>

          {/* Clean Segmented Tabs on Desktop */}
          <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-[#E5EAF0] dark:border-slate-800 shrink-0">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setActiveTab(tab.id);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer select-none",
                    isSelected
                      ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold shadow-2xs"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  )}
                >
                  <span>{isKhmer ? tab.labelKm : tab.labelEn}</span>
                  {typeof tab.count === "number" && (
                    <span className="text-[10.5px] font-bold text-slate-400 dark:text-slate-500">
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </header>

        {/* Desktop Search Bar */}
        <div className="hidden lg:block relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isKhmer
                ? "ស្វែងរករូបមន្ត និមិត្តសញ្ញា ឬវិញ្ញាសា (ឧ. ល្បឿន, អាំងតេក្រាល, បាក់ឌុប 2023)..."
                : "Search formulas, symbols, or exam papers (e.g. speed, integral, Bac II 2023)..."
            }
            className="w-full h-11 pl-10 pr-10 rounded-xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 shadow-2xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* ================================================================== */}
        {/* 3. SEARCH RESULTS VIEW                                             */}
        {/* ================================================================== */}
        {searchQuery.trim() ? (
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold">
                {isKhmer
                  ? `លទ្ធផលស្វែងរកសម្រាប់ "${searchQuery}" (${filteredReferences.length + filteredExams.length})`
                  : `Results for "${searchQuery}" (${filteredReferences.length + filteredExams.length})`}
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline cursor-pointer"
              >
                {isKhmer ? "សម្អាត" : "Clear"}
              </button>
            </div>

            {filteredReferences.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {isKhmer ? "ឯកសារយោង & រូបមន្ត" : "References & Formulas"}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
                  {filteredReferences.slice(0, 9).map((ref) => (
                    <Link
                      key={ref.id}
                      to="/reference/$referenceId"
                      params={{ referenceId: ref.slug || ref.id }}
                      onClick={() => sounds.playPop()}
                      className="p-3.5 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 transition flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition truncate">
                            {getReferenceTitle(ref)}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-400 shrink-0">
                            {isKhmer ? `ថ្នាក់ទី ${ref.grades.join(", ")}` : `Gr. ${ref.grades.join(", ")}`}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {ref.shortDescriptionKh}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {filteredExams.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {isKhmer ? "វិញ្ញាសាជាតិ MoEYS" : "National Exam Papers"}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
                  {filteredExams.slice(0, 9).map((exam) => (
                    <Link
                      key={exam.id}
                      to="/exams"
                      onClick={() => sounds.playPop()}
                      className="p-3.5 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 transition flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition truncate block">
                          {exam.originalTitleKh} {exam.examinationYear ? `(${exam.examinationYear})` : ""}
                        </span>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5 capitalize">
                          {exam.subject} · {exam.examinationCategory === "bacii" ? (isKhmer ? "បាក់ឌុប" : "Bac II") : (isKhmer ? "សិស្សពូកែ" : "Outstanding")}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {filteredReferences.length === 0 && filteredExams.length === 0 && (
              <div className="p-10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-1.5">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  {isKhmer ? "រកមិនឃើញធនធានដែលត្រូវនឹងពាក្យគន្លឹះនេះទេ" : "No resources found"}
                </p>
                <p className="text-xs text-slate-400">
                  {isKhmer
                    ? "សូមសាកល្បងពាក្យគន្លឹះផ្សេង (ឧ. ល្បឿន, អាំងតេក្រាល, បាក់ឌុប)"
                    : "Try another term such as speed, integral, or Bac II."}
                </p>
              </div>
            )}
          </div>
        ) : (
          /* ================================================================ */
          /* 4. ORGANIZED HUB & PREVIEW SECTIONS                              */
          /* ================================================================ */
          <div className="space-y-6">
            {/* TOP 2-COLUMN HUB CARDS (Shown on All, or single focus on tab) */}
            {(activeTab === "all" || activeTab === "references" || activeTab === "exams") && (
              <div
                className={cn(
                  "grid gap-4",
                  activeTab === "all" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
                )}
              >
                {/* HUB CARD 1: REFERENCE LIBRARY */}
                {(activeTab === "all" || activeTab === "references") && (
                  <section className="p-5 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs flex flex-col justify-between gap-4">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 grid place-items-center shrink-0 border border-emerald-100 dark:border-emerald-900/40">
                            <BookOpen className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <h2 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                              {isKhmer ? "បណ្ណាល័យឯកសារយោង" : "Reference Library"}
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              {isKhmer
                                ? "រូបមន្ត និមិត្តសញ្ញា និងខ្នាត SI"
                                : "Formulas, symbols, laws & SI units"}
                            </p>
                          </div>
                        </div>

                        <Link
                          to="/reference"
                          search={{ grade: selectedGrade }}
                          onClick={() => sounds.playPop()}
                          className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 shrink-0 py-1"
                        >
                          <span>{isKhmer ? "មើលទាំងអស់" : "Browse all"}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {SUBJECT_SHORTCUTS.map((sub) => {
                          const IconComp = sub.icon;
                          return (
                            <Link
                              key={sub.slug}
                              to="/reference"
                              search={{ grade: selectedGrade, subject: sub.slug }}
                              onClick={() => sounds.playPop()}
                              className="p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:border-emerald-400 dark:hover:border-emerald-700 transition flex items-center gap-2.5 group"
                            >
                              <div className={cn("h-7 w-7 rounded-lg grid place-items-center shrink-0 border", sub.color)}>
                                <IconComp className="h-3.5 w-3.5" />
                              </div>
                              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 transition truncate">
                                {isKhmer ? sub.nameKm : sub.nameEn}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </section>
                )}

                {/* HUB CARD 2: NATIONAL EXAM ARCHIVE */}
                {(activeTab === "all" || activeTab === "exams") && (
                  <section className="p-5 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs flex flex-col justify-between gap-4">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 grid place-items-center shrink-0 border border-blue-100 dark:border-blue-900/40">
                            <FileText className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <h2 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                              {isKhmer ? "បណ្ណសារវិញ្ញាសាជាតិ" : "National Exam Archive"}
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              {isKhmer
                                ? "វិញ្ញាសាបាក់ឌុប និងសិស្សពូកែ (2011–2024)"
                                : "Past Bac II & Outstanding papers (2011–2024)"}
                            </p>
                          </div>
                        </div>

                        <Link
                          to="/exams"
                          onClick={() => sounds.playPop()}
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 shrink-0 py-1"
                        >
                          <span>{isKhmer ? "មើលទាំងអស់" : "Browse all"}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <Link
                          to="/exams"
                          onClick={() => sounds.playPop()}
                          className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:border-blue-400 dark:hover:border-blue-700 transition flex items-center gap-2.5 group"
                        >
                          <div className="h-8 w-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/40 text-blue-600 dark:text-blue-400 grid place-items-center shrink-0">
                            <GraduationCap className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 transition block truncate">
                              {isKhmer ? "វិញ្ញាសាបាក់ឌុប" : "Bac II Exams"}
                            </span>
                            <span className="text-[11px] text-slate-400 block truncate">
                              {isKhmer ? "វិទ្យាសាស្ត្រពិត & សង្គម" : "Science & Social"}
                            </span>
                          </div>
                        </Link>

                        <Link
                          to="/exams"
                          onClick={() => sounds.playPop()}
                          className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:border-amber-400 dark:hover:border-amber-700 transition flex items-center gap-2.5 group"
                        >
                          <div className="h-8 w-8 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-900/40 text-amber-600 dark:text-amber-400 grid place-items-center shrink-0">
                            <Award className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-amber-600 transition block truncate">
                              {isKhmer ? "សិស្សពូកែជាតិ" : "Outstanding"}
                            </span>
                            <span className="text-[11px] text-slate-400 block truncate">
                              {isKhmer ? "ថ្នាក់ទី ៩ និង ១២" : "Grades 9 & 12"}
                            </span>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </section>
                )}
              </div>
            )}

            {/* DIRECT QUICK-ACCESS REFERENCES FOR SELECTED GRADE */}
            {(activeTab === "all" || activeTab === "references") && (
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {isKhmer
                      ? `ឯកសារយោងសម្រាប់ថ្នាក់ទី ${selectedGrade}`
                      : `Key References · Grade ${selectedGrade}`}
                  </h2>
                  <Link
                    to="/reference"
                    search={{ grade: selectedGrade }}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>{isKhmer ? "ទាំងអស់" : "View all"}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {isLoadingReferences ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <div
                        key={n}
                        className="h-16 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse"
                      />
                    ))}
                  </div>
                ) : allReferences.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
                    {allReferences.slice(0, activeTab === "references" ? 12 : 6).map((ref) => (
                      <Link
                        key={ref.id}
                        to="/reference/$referenceId"
                        params={{ referenceId: ref.slug || ref.id }}
                        onClick={() => sounds.playPop()}
                        className="p-3.5 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 transition flex items-center justify-between gap-3 group"
                      >
                        <div className="min-w-0">
                          <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition truncate block">
                            {getReferenceTitle(ref)}
                          </span>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {ref.shortDescriptionKh}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 py-2">
                    {isKhmer ? "មិនមានឯកសារយោងសម្រាប់ថ្នាក់នេះទេ" : "No references found for this grade."}
                  </p>
                )}
              </section>
            )}

            {/* DIRECT QUICK-ACCESS EXAM PAPERS */}
            {(activeTab === "all" || activeTab === "exams") && (
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {isKhmer ? "វិញ្ញាសាប្រឡងថ្មីៗ" : "Recent Exam Papers"}
                  </h2>
                  <Link
                    to="/exams"
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>{isKhmer ? "ទាំងអស់" : "View all"}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
                  {HISTORICAL_EXAM_ARCHIVE.slice(0, activeTab === "exams" ? 12 : 6).map((exam) => (
                    <Link
                      key={exam.id}
                      to="/exams"
                      onClick={() => sounds.playPop()}
                      className="p-3.5 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 transition flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition truncate block">
                          {exam.originalTitleKh} {exam.examinationYear ? `(${exam.examinationYear})` : ""}
                        </span>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5 capitalize">
                          {exam.subject} · {exam.examinationCategory === "bacii" ? (isKhmer ? "បាក់ឌុប" : "Bac II") : (isKhmer ? "សិស្សពូកែ" : "Outstanding")}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* SAVED RESOURCES (Shown on Saved tab, or on All tab only when items exist) */}
            {(activeTab === "saved" || (activeTab === "all" && totalSavedCount > 0)) && (
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <BookmarkCheck className="h-3.5 w-3.5 text-amber-500" />
                    <span>
                      {isKhmer ? `ធនធានបានរក្សាទុក (${totalSavedCount})` : `Saved Resources (${totalSavedCount})`}
                    </span>
                  </h2>
                </div>

                {totalSavedCount === 0 ? (
                  <div className="p-8 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-1.5">
                    <Bookmark className="h-5 w-5 text-slate-300 dark:text-slate-600 mx-auto" />
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {isKhmer ? "មិនទាន់មានធនធានបានរក្សាទុកទេ" : "No saved items yet"}
                    </p>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto">
                      {isKhmer
                        ? "ចុចលើរូបសញ្ញា Bookmark លើមេរៀន រូបមន្ត ឬវិញ្ញាសា ដើម្បីរក្សាទុកអានក្រៅបណ្តាញ។"
                        : "Bookmark any lesson, formula, or exam paper to access it offline here."}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {savedReferencesList.map((ref) => (
                      <Link
                        key={ref.id}
                        to="/reference/$referenceId"
                        params={{ referenceId: ref.slug || ref.id }}
                        onClick={() => sounds.playPop()}
                        className="p-3.5 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-400 transition flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0 flex items-center gap-2.5">
                          <BookmarkCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {getReferenceTitle(ref)}
                          </span>
                        </div>
                        <span className="text-[10.5px] font-semibold text-slate-400 shrink-0">
                          {isKhmer ? "ឯកសារយោង" : "Reference"}
                        </span>
                      </Link>
                    ))}

                    {savedLessonsList.map((lesson) => (
                      <Link
                        key={lesson.id}
                        to="/lessons/$lessonId"
                        params={{ lessonId: lesson.id }}
                        onClick={() => sounds.playPop()}
                        className="p-3.5 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-400 transition flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0 flex items-center gap-2.5">
                          <BookOpen className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {lesson.title_km}
                          </span>
                        </div>
                        <span className="text-[10.5px] font-semibold text-slate-400 shrink-0">
                          {lesson.subject?.name_km || "STEM"}
                        </span>
                      </Link>
                    ))}

                    {savedExamsList.map((exam) => (
                      <Link
                        key={exam.id}
                        to="/exams"
                        onClick={() => sounds.playPop()}
                        className="p-3.5 rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400 transition flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0 flex items-center gap-2.5">
                          <FileText className="h-4 w-4 text-blue-600 shrink-0" />
                          <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {exam.originalTitleKh} {exam.examinationYear ? `(${exam.examinationYear})` : ""}
                          </span>
                        </div>
                        <span className="text-[10.5px] font-semibold text-blue-500 shrink-0">
                          {isKhmer ? "វិញ្ញាសា" : "Exam"}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
