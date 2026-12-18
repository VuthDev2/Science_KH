// ==============================================================================
// @sciencekh/lab-ui-web — Grade-First & Goal-First Lab Discovery + Launch Screen
// ==============================================================================

import { useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  ShieldAlert,
  Play,
} from "lucide-react";
import {
  LAB_TOKENS,
  LAB_UI_STRINGS,
  SUBJECT_LABELS,
  tText,
  type LabDefinition,
  type LabLocale,
  type LabMode,
  type LabSubject,
} from "@lab-core/index";
import { GOAL_SUGGESTION_CHIPS, labRegistry } from "@lab-content/index";
import type { LabProgressEntry } from "@lab-storage/index";

export interface LabDiscoveryHubProps {
  locale: LabLocale;
  selectedGrade: number | "all";
  onGradeChange: (grade: number | "all") => void;
  selectedSubject: LabSubject | "all";
  onSubjectChange: (subject: LabSubject | "all") => void;
  progressMap: Record<string, LabProgressEntry>;
  lastLabId?: string;
  onSelectLab: (lab: LabDefinition) => void;
  onResumeLastLab: (lab: LabDefinition, mode: LabMode) => void;
}

export function LabDiscoveryHub({
  locale,
  selectedGrade,
  onGradeChange,
  selectedSubject,
  onSubjectChange,
  progressMap,
  lastLabId,
  onSelectLab,
  onResumeLastLab,
}: LabDiscoveryHubProps) {
  const strings = LAB_UI_STRINGS[locale];
  const isKhmer = locale === "km";
  const [goalQuery, setGoalQuery] = useState("");

  const lastLab = lastLabId ? labRegistry.getById(lastLabId) : undefined;
  const lastProgress = lastLabId ? progressMap[lastLabId] : undefined;

  const filteredLabs = useMemo(() => {
    const base = goalQuery.trim()
      ? labRegistry.searchByGoal(goalQuery, locale)
      : labRegistry.getByGradeAndSubject(selectedGrade, selectedSubject);

    if (!goalQuery.trim()) return base;
    return base.filter((l) => {
      if (selectedGrade !== "all" && !l.grades.includes(selectedGrade)) return false;
      if (selectedSubject !== "all" && l.subject !== selectedSubject) return false;
      return true;
    });
  }, [goalQuery, locale, selectedGrade, selectedSubject]);

  const subjectCards: Array<{ id: LabSubject; count: number }> = (
    ["math", "physics", "chemistry", "biology"] as const
  ).map((sub) => ({
    id: sub,
    count: labRegistry.getByGradeAndSubject(selectedGrade, sub).length,
  }));

  const totalCount = useMemo(
    () => labRegistry.getByGradeAndSubject(selectedGrade, "all").length,
    [selectedGrade],
  );

  const groupedBySubject = useMemo(() => {
    const order: LabSubject[] = ["physics", "chemistry", "biology", "math"];
    return order
      .map((subject) => ({
        subject,
        labs: filteredLabs.filter((l) => l.subject === subject),
      }))
      .filter((g) => g.labs.length > 0);
  }, [filteredLabs]);

  const renderLabCard = (lab: LabDefinition) => {
    const theme = LAB_TOKENS.subjects[lab.subject];
    const done = Boolean(progressMap[lab.id]?.completed);
    return (
      <button
        key={lab.id}
        type="button"
        onClick={() => onSelectLab(lab)}
        className="group relative overflow-hidden text-left rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between hover:border-[#059669]/60 hover:shadow-xs transition-all cursor-pointer"
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span
              className="px-2 py-0.5 rounded-md text-[11px] font-bold"
              style={{ backgroundColor: theme.softBg, color: theme.text }}
            >
              {tText(SUBJECT_LABELS[lab.subject], locale)}
            </span>
            {done ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {strings.completed}
              </span>
            ) : (
              <span className="text-[11px] text-slate-400 font-medium">
                {isKhmer
                  ? `ទី ${lab.gradeRange[0]}–${lab.gradeRange[1]}`
                  : `G${lab.gradeRange[0]}–${lab.gradeRange[1]}`}
              </span>
            )}
          </div>

          <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#059669] transition-colors leading-snug">
            {tText(lab.title, locale)}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {tText(lab.subtitle, locale)}
          </p>
        </div>

        <div className="mt-3.5 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {lab.estimatedMinutes} {strings.minutes}
          </span>
          <span className="font-bold text-[#059669] inline-flex items-center gap-0.5">
            {strings.enterLab}
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-5">
      {/* 1. Single Unified Toolbar: Subject Tabs (Left) + Search & Grade Select (Right) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Subject Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
          <button
            type="button"
            onClick={() => onSubjectChange("all")}
            className={`min-h-[36px] px-3 rounded-lg text-xs font-bold border transition shrink-0 cursor-pointer ${
              selectedSubject === "all"
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300"
            }`}
          >
            {isKhmer ? `ទាំងអស់ (${totalCount})` : `All (${totalCount})`}
          </button>

          {subjectCards.map((sc) => {
            const theme = LAB_TOKENS.subjects[sc.id];
            const active = selectedSubject === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => onSubjectChange(active ? "all" : sc.id)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-bold border transition shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? "shadow-2xs"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                }`}
                style={
                  active
                    ? {
                        borderColor: theme.accent,
                        backgroundColor: theme.softBg,
                        color: theme.text,
                      }
                    : undefined
                }
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: theme.accent }}
                />
                <span>{tText(SUBJECT_LABELS[sc.id], locale)}</span>
                <span className="text-[11px] opacity-65 tabular-nums">{sc.count}</span>
              </button>
            );
          })}
        </div>

        {/* Search + Grade Select */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative flex-1 sm:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={goalQuery}
              onChange={(e) => setGoalQuery(e.target.value)}
              placeholder={isKhmer ? "ស្វែងរកពិសោធន៍..." : "Search experiments..."}
              aria-label={strings.searchPlaceholder}
              className="w-full min-h-[38px] pl-8.5 pr-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#059669]"
            />
            {goalQuery && (
              <button
                type="button"
                onClick={() => setGoalQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {isKhmer ? "សម្អាត" : "Clear"}
              </button>
            )}
          </div>

          <select
            value={selectedGrade === "all" ? "all" : String(selectedGrade)}
            onChange={(e) =>
              onGradeChange(e.target.value === "all" ? "all" : Number(e.target.value))
            }
            aria-label={isKhmer ? "ជ្រើសរើសថ្នាក់" : "Select grade"}
            className="min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#059669] cursor-pointer"
          >
            <option value="all">{strings.allGrades}</option>
            {([7, 8, 9, 10, 11, 12] as const).map((g) => (
              <option key={g} value={String(g)}>
                {isKhmer ? `ថ្នាក់ទី ${g}` : `Grade ${g}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. Slim Resume Bar (Only when lastLab exists) */}
      {lastLab && (
        <div className="rounded-xl border border-emerald-200/80 border-l-[3px] border-l-[#059669] dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/30 px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0 text-xs">
            <span className="font-bold text-[#059669] uppercase tracking-wider shrink-0">
              {isKhmer ? "បន្តពីមុន៖" : "Continue:"}
            </span>
            <span className="font-bold text-slate-900 dark:text-white truncate">
              {tText(lastLab.title, locale)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onResumeLastLab(lastLab, lastProgress?.lastMode ?? "guided")}
            className="min-h-[32px] px-3 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isKhmer ? "បន្ត" : "Resume"}</span>
          </button>
        </div>
      )}

      {/* 3. Organized Experiments: Grouped by Subject when viewing All, or Clean 3-Col Grid */}
      {selectedSubject === "all" && !goalQuery.trim() ? (
        <div className="space-y-7">
          {groupedBySubject.map((group) => {
            const theme = LAB_TOKENS.subjects[group.subject];
            return (
              <section key={group.subject} className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {tText(SUBJECT_LABELS[group.subject], locale)}
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">
                    {group.labs.length} {isKhmer ? "ពិសោធន៍" : "labs"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {group.labs.map(renderLabCard)}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredLabs.map(renderLabCard)}
        </div>
      )}
    </div>
  );
}

export interface LabLaunchScreenProps {
  lab: LabDefinition;
  locale: LabLocale;
  onBack: () => void;
  onLaunch: (mode: LabMode) => void;
}

export function LabLaunchScreen({
  lab,
  locale,
  onBack,
  onLaunch,
}: LabLaunchScreenProps) {
  const strings = LAB_UI_STRINGS[locale];
  const isKhmer = locale === "km";
  const [chosenMode, setChosenMode] = useState<LabMode>("guided");
  const theme = LAB_TOKENS.subjects[lab.subject];

  return (
    <div className="relative overflow-hidden max-w-2xl mx-auto rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5 shadow-2xs">
      {/* Subject Accent Top Bar */}
      <div
        className="absolute top-0 inset-x-0 h-1"
        style={{ backgroundColor: theme.accent }}
      />

      {/* Top Navigation & Duration */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer min-h-[36px] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isKhmer ? "ត្រឡប់ទៅបញ្ជី" : "Back to Labs"}</span>
        </button>

        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Clock className="w-3.5 h-3.5" />
          <span>
            {lab.estimatedMinutes} {strings.minutes}
          </span>
        </span>
      </div>

      {/* Title & Objective */}
      <div className="space-y-2">
        <span
          className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold"
          style={{ backgroundColor: theme.softBg, color: theme.text }}
        >
          {tText(SUBJECT_LABELS[lab.subject], locale)} ·{" "}
          {isKhmer
            ? `ថ្នាក់ទី ${lab.gradeRange[0]}–${lab.gradeRange[1]}`
            : `Grades ${lab.gradeRange[0]}–${lab.gradeRange[1]}`}
        </span>
        <h1 className="font-display text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
          {tText(lab.title, locale)}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {tText(lab.objective, locale)}
        </p>
      </div>

      {/* Apparatus Preview */}
      <div className="space-y-2 pt-1">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
          {isKhmer ? "សម្ភារពិសោធន៍" : "Apparatus"}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {lab.apparatus.map((a) => (
            <span
              key={a.id}
              className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              {tText(a.name, locale)}
            </span>
          ))}
        </div>
      </div>

      {/* Safety Notes */}
      {lab.safetyNotes.length > 0 && (
        <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 border-l-[3px] border-l-amber-400 dark:border-amber-900 px-3.5 py-3 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5 leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{tText(lab.safetyNotes[0], locale)}</span>
        </div>
      )}

      {/* Choose Guided vs Free Mode */}
      <div className="space-y-2 pt-1">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
          {isKhmer ? "របៀបពិសោធន៍" : "Experiment Mode"}
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {(["guided", "free"] as const).map((m) => {
            const active = chosenMode === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setChosenMode(m)}
                className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer min-h-[44px] ${
                  active
                    ? "border-[#059669] bg-emerald-50/60 dark:bg-emerald-950/30"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-xs font-bold ${
                      active ? "text-[#064E3B] dark:text-emerald-300" : "text-slate-900 dark:text-white"
                    }`}
                  >
                    {m === "guided" ? strings.guidedMode : strings.freeMode}
                  </span>
                  {active && <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                  {m === "guided"
                    ? isKhmer
                      ? "មានជំហាន និងការផ្ទៀងផ្ទាត់"
                      : "Step-by-step instructions & checkpoints"
                    : isKhmer
                      ? "កែប្រែប៉ារ៉ាម៉ែត្រដោយសេរី"
                      : "Change any parameter freely"}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onLaunch(chosenMode)}
        className="w-full min-h-[48px] rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
      >
        <Play className="w-4 h-4 fill-current" />
        <span>{strings.enterLab}</span>
      </button>
    </div>
  );
}
