// ==============================================================================
// ScienceKH — STEM Virtual Laboratories Platform (បន្ទប់ពិសោធន៍និម្មិត)
// Professional academic virtual laboratory environment for Cambodian Grades 7–12.
// Aligned with MoEYS Curriculum Standards. Features Guided Experiments,
// Free Exploration, Collapsible Experiment Guide, Persistent Notebook & A4 Reports.
// ==============================================================================

import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useEffect, useCallback } from "react";
import {
  FlaskConical,
  Eye,
  Dna,
  Scale,
  Anchor,
  Zap,
  Gauge,
  Thermometer,
  Activity,
  ArrowRight,
  ArrowLeft,
  Book,
  ChevronDown,
  ChevronRight,
  PenTool,
  Compass,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { useProfile } from "@/lib/use-profile";
import { AppShell } from "@/components/layout/app-shell";
import { cn } from "@/lib/utils";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSelection } from "@/lib/native-mobile";
import {
  buildShareableLabUrl,
} from "@/lib/labs/lab-launcher";
import { STEM_LABS_CATALOG, type LabSubject } from "@/components/features/labs/lab-types";
import {
  VIRTUAL_LABS_METADATA,
  type LabMode,
  type LabNotebookTrial,
} from "@/components/features/labs/lab-models";
import { LabHeader } from "@/components/features/labs/lab-header";
import { ExperimentGuide } from "@/components/features/labs/experiment-guide";
import { LabReportModal } from "@/components/features/labs/lab-report-modal";
import {
  CustomExperimentBuilder,
  type SavedCustomExperiment,
} from "@/components/features/labs/custom-experiment-builder";
import { OpticsLab } from "@/components/features/labs/optics-lab";
import { TitrationLab } from "@/components/features/labs/titration-lab";
import { GeneticsLab } from "@/components/features/labs/genetics-lab";
import { DensityLab } from "@/components/features/labs/density-lab";
import { BuoyancyLab } from "@/components/features/labs/buoyancy-lab";
import { OhmsLawLab } from "@/components/features/labs/ohms-law-lab";
import { KinematicsLab } from "@/components/features/labs/kinematics-lab";
import { IdealGasLab } from "@/components/features/labs/ideal-gas-lab";
import { PendulumLab } from "@/components/features/labs/pendulum-lab";
import { PendulumDesktopWorkspace } from "@lab-ui-web/PendulumDesktopWorkspace";
import { TitrationDesktopWorkspace } from "@lab-ui-web/TitrationDesktopWorkspace";
import { MicroscopeDesktopWorkspace } from "@lab-ui-web/MicroscopeDesktopWorkspace";
import { MathGrapherDesktopWorkspace } from "@lab-ui-web/MathGrapherDesktopWorkspace";
import { LabDiscoveryHub, LabLaunchScreen } from "@lab-ui-web/LabDiscoveryHub";
import { labRegistry } from "@lab-content/index";
import { Grade7LabWorkspace } from "@lab-ui-web/Grade7LabsWorkspace";
import { Grade89LabWorkspace } from "@lab-ui-web/Grade89LabsWorkspace";
import { Grade1011LabWorkspace } from "@lab-ui-web/Grade1011LabsWorkspace";
import { Grade12LabWorkspace } from "@lab-ui-web/Grade12LabsWorkspace";
import { PendulumMobileWorkspace } from "@lab-ui-native/PendulumMobileWorkspace";
import { TitrationMobileWorkspace } from "@lab-ui-native/TitrationMobileWorkspace";
import { MicroscopeMobileWorkspace } from "@lab-ui-native/MicroscopeMobileWorkspace";
import { MathGrapherMobileWorkspace } from "@lab-ui-native/MathGrapherMobileWorkspace";
import { LabLocalRepository } from "@lab-storage/index";
import type { LabDefinition, LabSubject as CoreLabSubject } from "@lab-core/types";

type LabsSearchParams = {
  lab?: string;
  grade?: number;
  subject?: string;
  mode?: LabMode;
};

export const Route = createFileRoute("/_authenticated/labs")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>): LabsSearchParams => ({
    lab: typeof s.lab === "string" ? s.lab : undefined,
    grade:
      typeof s.grade === "number"
        ? s.grade
        : typeof s.grade === "string" && !isNaN(Number(s.grade))
          ? Number(s.grade)
          : undefined,
    subject: typeof s.subject === "string" ? s.subject : undefined,
    mode:
      s.mode === "guided" || s.mode === "free_exploration" ? s.mode : undefined,
  }),
  head: () => ({
    meta: [
      { title: "STEM Virtual Laboratories (បន្ទប់ពិសោធន៍និម្មិត) — ScienceKH" },
      {
        name: "description",
        content:
          "MoEYS Grades 7–12 STEM virtual laboratories across Physics, Chemistry, and Biology.",
      },
    ],
  }),
  component: LabsPage,
});

const STORAGE_KEY_TRIALS = "sciencekh_virtual_labs_trials_v2";
const STORAGE_KEY_CONCLUSIONS = "sciencekh_virtual_labs_conclusions_v2";
const STORAGE_KEY_CUSTOM_EXPS = "sciencekh_custom_experiments_v1";

// --- Subject metadata ---
const SUBJECT_META: Record<
  LabSubject | "all",
  { labelKm: string; labelEn: string; color: string; bg: string }
> = {
  all: { labelKm: "ទាំងអស់", labelEn: "All", color: "text-slate-700", bg: "bg-slate-100" },
  physics: { labelKm: "រូបវិទ្យា", labelEn: "Physics", color: "text-blue-700", bg: "bg-blue-50" },
  chemistry: { labelKm: "គីមីវិទ្យា", labelEn: "Chemistry", color: "text-emerald-700", bg: "bg-emerald-50" },
  biology: { labelKm: "ជីវវិទ្យា", labelEn: "Biology", color: "text-green-700", bg: "bg-green-50" },
  mathematics: { labelKm: "គណិតវិទ្យា", labelEn: "Mathematics", color: "text-violet-700", bg: "bg-violet-50" },
};

function getLabIcon(lab: (typeof STEM_LABS_CATALOG)[0]) {
  if (lab.iconName === "Scale") return Scale;
  if (lab.iconName === "Anchor") return Anchor;
  if (lab.iconName === "Zap") return Zap;
  if (lab.iconName === "Gauge") return Gauge;
  if (lab.iconName === "Thermometer") return Thermometer;
  if (lab.iconName === "Activity") return Activity;
  if (lab.subject === "physics") return Eye;
  if (lab.subject === "chemistry") return FlaskConical;
  return Dna;
}

function getActivityLabel(isKhmer: boolean) {
  return isKhmer ? "កម្មវិធីក្លែងធ្វើអន្តរកម្ម" : "Interactive simulation";
}

function getSourceLabel(isKhmer: boolean) {
  return isKhmer ? "កម្មវិធីក្លែងធ្វើដើមរបស់ ScienceKH" : "ScienceKH original simulation";
}

function LabsPage() {
  const { lang, data: profile } = useProfile();
  const isKhmer = lang === "km";
  const search = Route.useSearch();

  // --- Section: explore vs create ---
  const [labSection, setLabSection] = useState<"explore" | "create">("explore");

  // --- Page view: "browse" (catalog), "launch" (pre-lab screen), or "lab" (active experiment) ---
  const [pageView, setPageView] = useState<"browse" | "launch" | "lab">(
    search.lab && (VIRTUAL_LABS_METADATA[search.lab] || search.lab === "bio-microscope" || search.lab === "math-function-grapher")
      ? "lab"
      : "browse"
  );
  const [launchTargetLab, setLaunchTargetLab] = useState<LabDefinition | null>(null);
  const labRepo = useMemo(() => new LabLocalRepository(), []);
  const [coreSubjectFilter, setCoreSubjectFilter] = useState<CoreLabSubject | "all">("all");

  // --- Mobile tab within lab view: "sim" or "guide" ---
  const [mobileTab, setMobileTab] = useState<"sim" | "guide">("sim");

  // --- Active lab ---
  const [activeLabId, setActiveLabId] = useState<string>(
    search.lab && VIRTUAL_LABS_METADATA[search.lab]
      ? search.lab
      : "lab-optics-thin-lens"
  );
  const [mode, setMode] = useState<LabMode>(search.mode || "guided");
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(true);
  const [isReportOpen, setIsReportOpen] = useState<boolean>(false);

  // --- Filter state ---
  const [selectedGradeFilter, setSelectedGradeFilter] = useState<number | "all">(
    search.grade && search.grade >= 7 && search.grade <= 12 ? search.grade : "all"
  );
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<LabSubject | "all">(
    search.subject === "physics" ||
      search.subject === "chemistry" ||
      search.subject === "biology" ||
      search.subject === "mathematics"
      ? search.subject
      : "all"
  );

  // Catalogue search is intentionally isolated from the custom-experiment workflow.
  const [catalogueSearch, setCatalogueSearch] = useState<string>("");
  const [externalConfig, setExternalConfig] = useState<
    Record<string, string | number> | undefined
  >(undefined);
  const [configNonce, setConfigNonce] = useState<number>(0);

  // --- Custom experiments ---
  const [savedCustomExperiments, setSavedCustomExperiments] = useState<SavedCustomExperiment[]>(
    () => {
      if (typeof window !== "undefined") {
        try {
          const saved = localStorage.getItem(STORAGE_KEY_CUSTOM_EXPS);
          if (saved) return JSON.parse(saved);
        } catch { }
      }
      return [];
    }
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CUSTOM_EXPS, JSON.stringify(savedCustomExperiments));
    } catch { }
  }, [savedCustomExperiments]);

  // --- Persistent trials ---
  const [trialsByLab, setTrialsByLab] = useState<Record<string, LabNotebookTrial[]>>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_TRIALS);
        if (saved) return JSON.parse(saved);
      } catch { }
    }
    return {
      "lab-optics-thin-lens": [],
      "lab-ph-titration": [],
      "lab-genetics-punnett": [],
    };
  });

  const [conclusionsByLab, setConclusionsByLab] = useState<Record<string, string>>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_CONCLUSIONS);
        if (saved) return JSON.parse(saved);
      } catch { }
    }
    return {
      "lab-optics-thin-lens": "",
      "lab-ph-titration": "",
      "lab-genetics-punnett": "",
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TRIALS, JSON.stringify(trialsByLab));
    } catch { }
  }, [trialsByLab]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CONCLUSIONS, JSON.stringify(conclusionsByLab));
    } catch { }
  }, [conclusionsByLab]);

  const activeDef = useMemo(() => labRegistry.getById(activeLabId) ?? null, [activeLabId]);

  const activeMeta = useMemo(
    () => VIRTUAL_LABS_METADATA[activeLabId] || VIRTUAL_LABS_METADATA["lab-optics-thin-lens"],
    [activeLabId]
  );

  const activeHeaderGrade = useMemo(() => {
    if (activeDef) {
      return activeDef.gradeRange[0] === activeDef.gradeRange[1]
        ? `${activeDef.gradeRange[0]}`
        : `${activeDef.gradeRange[0]}–${activeDef.gradeRange[1]}`;
    }
    return `${activeMeta.grade}`;
  }, [activeDef, activeMeta]);

  const currentTrials = trialsByLab[activeLabId] || [];
  const currentConclusion = conclusionsByLab[activeLabId] || "";

  // --- Trial handlers ---
  const makeNewTrial = useCallback(
    (trialData: Omit<LabNotebookTrial, "id" | "timestamp">): LabNotebookTrial => ({
      ...trialData,
      id: `trial-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleTimeString(isKhmer ? "km-KH" : "en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
    }),
    [isKhmer]
  );

  const handleAddTrial = useCallback(
    (trialData: Omit<LabNotebookTrial, "id" | "timestamp">) => {
      setTrialsByLab((prev) => ({
        ...prev,
        [activeLabId]: [makeNewTrial(trialData), ...(prev[activeLabId] || [])],
      }));
    },
    [activeLabId, makeNewTrial]
  );

  const handleDeleteTrial = useCallback(
    (trialId: string) => {
      setTrialsByLab((prev) => ({
        ...prev,
        [activeLabId]: (prev[activeLabId] || []).filter((t) => t.id !== trialId),
      }));
    },
    [activeLabId]
  );

  const handleClearTrials = useCallback(() => {
    setTrialsByLab((prev) => ({ ...prev, [activeLabId]: [] }));
  }, [activeLabId]);

  const handleConclusionChange = useCallback(
    (text: string) => {
      setConclusionsByLab((prev) => ({ ...prev, [activeLabId]: text }));
    },
    [activeLabId]
  );

  const handleCopyShareLink = async () => {
    const url = buildShareableLabUrl(activeLabId, mode);
    try {
      await navigator.clipboard.writeText(url);
      sounds.playPop();
      toast.success(isKhmer ? "បានចម្លងតំណភ្ជាប់ពិសោធន៍!" : "Assignment link copied!");
    } catch {
      toast.info(url);
    }
  };

  // --- Filtered labs ---
  const visibleLabs = useMemo(
    () =>
      STEM_LABS_CATALOG.filter((l) => {
        if (selectedGradeFilter !== "all" && l.grade !== selectedGradeFilter) return false;
        if (selectedSubjectFilter !== "all" && l.subject !== selectedSubjectFilter) return false;
        const query = catalogueSearch.trim().toLocaleLowerCase();
        if (query) {
          const searchableText = [
            l.titleEn,
            l.titleKm,
            l.summaryEn,
            l.summaryKm,
            l.moeysTopicEn,
            l.moeysTopicKm,
          ].join(" ").toLocaleLowerCase();
          if (!searchableText.includes(query)) return false;
        }
        return true;
      }),
    [catalogueSearch, selectedGradeFilter, selectedSubjectFilter]
  );

  const availableSubjects = useMemo(
    () => Array.from(new Set(STEM_LABS_CATALOG.map((lab) => lab.subject))),
    []
  );

  // --- Open a lab ---
  const openLab = (labId: string) => {
    setActiveLabId(labId);
    setExternalConfig(undefined);
    setPageView("lab");
    setMobileTab("sim");
    sounds.playPop();
    triggerHapticSelection();
  };

  // --- Shared simulator renderer ---
  const renderSimulatorWorkspace = (
    labIdToRender: string,
    simConfig: Record<string, string | number> | undefined,
    nonce: number,
    simMode: LabMode = mode
  ) => {
    const labTrials = trialsByLab[labIdToRender] || [];
    const labConclusion = conclusionsByLab[labIdToRender] || "";
    const addTrialForLab = (trialData: Omit<LabNotebookTrial, "id" | "timestamp">) => {
      setTrialsByLab((prev) => ({
        ...prev,
        [labIdToRender]: [makeNewTrial(trialData), ...(prev[labIdToRender] || [])],
      }));
    };
    const deleteTrialForLab = (trialId: string) => {
      setTrialsByLab((prev) => ({
        ...prev,
        [labIdToRender]: (prev[labIdToRender] || []).filter((t) => t.id !== trialId),
      }));
    };
    const clearTrialsForLab = () => {
      setTrialsByLab((prev) => ({ ...prev, [labIdToRender]: [] }));
    };
    const updateConclusionForLab = (text: string) => {
      setConclusionsByLab((prev) => ({ ...prev, [labIdToRender]: text }));
    };

    const commonProps = {
      initialConfig: simConfig,
      isKhmer,
      mode: simMode,
      trials: labTrials,
      onAddTrial: addTrialForLab,
      onDeleteTrial: deleteTrialForLab,
      onClearTrials: clearTrialsForLab,
      studentConclusion: labConclusion,
      onConclusionChange: updateConclusionForLab,
      onOpenReport: () => {
        setActiveLabId(labIdToRender);
        setIsReportOpen(true);
      },
    };

    switch (labIdToRender) {
      case "lab-optics-thin-lens":
        return <OpticsLab key={`optics-${nonce}`} {...commonProps} />;
      case "lab-ph-titration":
        return <TitrationLab key={`titration-${nonce}`} {...commonProps} />;
      case "lab-genetics-punnett":
        return <GeneticsLab key={`genetics-${nonce}`} {...commonProps} />;
      case "lab-density-displacement":
        return <DensityLab key={`density-${nonce}`} {...commonProps} />;
      case "lab-archimedes-buoyancy":
        return <BuoyancyLab key={`buoyancy-${nonce}`} {...commonProps} />;
      case "lab-ohms-law-circuit":
        return <OhmsLawLab key={`ohm-${nonce}`} {...commonProps} />;
      case "lab-kinematics-motion":
        return <KinematicsLab key={`kinematics-${nonce}`} {...commonProps} />;
      case "lab-ideal-gas-pv":
        return <IdealGasLab key={`gas-${nonce}`} {...commonProps} />;
      case "lab-pendulum-shm":
        return <PendulumLab key={`pendulum-${nonce}`} {...commonProps} />;
      default:
        return null;
    }
  };

  // ============================================================
  // BROWSE VIEW — Lab Catalog
  // ============================================================
  const prefs = labRepo.getPreferences();
  const progressMap = labRepo.getProgressMap();

  const resolveLegacyOrFlagshipId = (coreLab: LabDefinition): string => {
    if (coreLab.id === "phys-pendulum") return "lab-pendulum-shm";
    if (coreLab.id === "chem-titration") return "lab-ph-titration";
    return coreLab.id;
  };

  const BrowseView = () => (
    <div className="space-y-6 pb-36 lg:pb-10">
      <LabDiscoveryHub
        locale={isKhmer ? "km" : "en"}
        selectedGrade={selectedGradeFilter}
        onGradeChange={(g) => {
          setSelectedGradeFilter(g);
          if (typeof g === "number") labRepo.savePreferences({ grade: g });
        }}
        selectedSubject={coreSubjectFilter}
        onSubjectChange={(sub) => {
          setCoreSubjectFilter(sub);
          setSelectedSubjectFilter(
            sub === "math" ? "mathematics" : sub === "earth" || sub === "ict" ? "all" : sub
          );
        }}
        progressMap={progressMap}
        lastLabId={prefs.lastLabId}
        onSelectLab={(coreLab) => {
          setLaunchTargetLab(coreLab);
          setPageView("launch");
        }}
        onResumeLastLab={(coreLab, lastMode) => {
          setMode(lastMode === "free" ? "free_exploration" : "guided");
          setActiveLabId(resolveLegacyOrFlagshipId(coreLab));
          setPageView("lab");
        }}
      />

      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {isKhmer ? "ពិសោធន៍កម្មវិធីសិក្សាបន្ថែម" : "More Curriculum Simulations"}
          </h3>
          <span className="text-[11px] font-mono text-slate-400">
            {visibleLabs.filter((l) => l.id !== "lab-pendulum-shm" && l.id !== "lab-ph-titration").length}
          </span>
        </div>

        {/* Lab cards grid */}
        {visibleLabs.filter((l) => l.id !== "lab-pendulum-shm" && l.id !== "lab-ph-titration").length === 0 ? (
          <div className="py-10 text-center text-slate-400 dark:text-slate-500">
            <FlaskConical className="w-8 h-8 mx-auto mb-2 opacity-30" />
            <p className="text-xs">{isKhmer ? "មិនមានពិសោធន៍ត្រូវនឹងការជ្រើស" : "No additional simulations match your filters"}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {visibleLabs
              .filter((l) => l.id !== "lab-pendulum-shm" && l.id !== "lab-ph-titration")
              .map((lab) => {
                const Icon = getLabIcon(lab);
                const subMeta = SUBJECT_META[lab.subject] || SUBJECT_META.physics;
                return (
                  <button
                    key={lab.id}
                    type="button"
                    onClick={() => openLab(lab.id)}
                    className="group flex min-h-[272px] h-full flex-col text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                  >
                    {/* Subject badge + grade */}
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border-0",
                          subMeta.bg,
                          subMeta.color,
                          "dark:bg-slate-800 dark:text-slate-300"
                        )}
                      >
                        <Icon className="w-3 h-3" />
                        {isKhmer ? subMeta.labelKm : subMeta.labelEn}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                        {isKhmer ? `ថ្នាក់ទី ${lab.grade}` : `Grade ${lab.grade}`}
                      </span>
                    </div>

                    {/* Lab icon + title */}
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-xl grid place-items-center shrink-0 transition"
                        style={{ backgroundColor: `${lab.colorHex}18`, color: lab.colorHex }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug break-words">
                          {isKhmer ? lab.titleKm : lab.titleEn}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                          {isKhmer ? lab.summaryKm : lab.summaryEn}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      <p>{isKhmer ? `ប្រភេទ៖ ${getActivityLabel(true)}` : `Activity: ${getActivityLabel(false)}`}</p>
                      <p>{isKhmer ? `ប្រភព៖ ${getSourceLabel(true)}` : `Source: ${getSourceLabel(false)}`}</p>
                    </div>

                    {/* CTA row */}
                    <div className="mt-auto pt-3 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight">
                        {isKhmer ? `ថ្នាក់ទី ${lab.grade}` : `Grade ${lab.grade}`}
                      </span>
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-0.5 shrink-0 group-hover:gap-1 transition-all">
                        {isKhmer ? "បើកពិសោធន៍" : "Open experiment"}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );

  // ============================================================
  // LAB WORKSPACE VIEW — Active Experiment
  // ============================================================
  const shortLabTitle = useMemo(() => {
    const full = activeDef
      ? isKhmer
        ? activeDef.title.km
        : activeDef.title.en
      : isKhmer
        ? activeMeta.titleKm
        : activeMeta.titleEn;
    return (full.split(/[:៖]/)[0] || full).trim();
  }, [activeDef, activeMeta, isKhmer]);

  const LabWorkspaceView = () => (
    <div className="pb-36 lg:pb-10">
      {/* Desktop-Only Back + Lab info bar (Mobile uses the sticky top header) */}
      <div className="hidden lg:flex items-center gap-3 mb-4">
        <button
          type="button"
          onClick={() => {
            sounds.playPop();
            setPageView("browse");
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition cursor-pointer min-h-[44px] px-1"
        >
          <ArrowLeft className="w-4 h-4" />
          {isKhmer ? "ត្រឡប់" : "Back"}
        </button>
        <div className="h-4 w-px bg-slate-200 dark:bg-slate-700" />
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm font-black text-slate-900 dark:text-white truncate">
            {shortLabTitle}
          </span>
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 shrink-0">
            · {isKhmer ? `ថ្នាក់ទី ${activeHeaderGrade}` : `Grade ${activeHeaderGrade}`}
          </span>
        </div>
      </div>

      {/* Desktop Lab Workspace */}
      {activeLabId === "lab-pendulum-shm" ? (
        <div className="hidden lg:block">
          <PendulumDesktopWorkspace
            locale={isKhmer ? "km" : "en"}
            initialMode={mode === "guided" ? "guided" : "free"}
          />
        </div>
      ) : activeLabId === "lab-ph-titration" ? (
        <div className="hidden lg:block">
          <TitrationDesktopWorkspace
            locale={isKhmer ? "km" : "en"}
            initialMode={mode === "guided" ? "guided" : "free"}
          />
        </div>
      ) : activeLabId === "bio-microscope" ? (
        <div className="hidden lg:block">
          <MicroscopeDesktopWorkspace
            locale={isKhmer ? "km" : "en"}
            initialMode={mode === "guided" ? "guided" : "free"}
          />
        </div>
      ) : activeLabId === "math-function-grapher" ? (
        <div className="hidden lg:block">
          <MathGrapherDesktopWorkspace
            locale={isKhmer ? "km" : "en"}
            initialMode={mode === "guided" ? "guided" : "free"}
          />
        </div>
      ) : activeLabId === "chem-separation" || activeLabId === "phys-density" || activeLabId === "earth-soil-permeability" ? (
        <div className="hidden lg:block">
          <Grade7LabWorkspace labId={activeLabId} locale={isKhmer ? "km" : "en"} />
        </div>
      ) : activeLabId === "bio-leaf-starch" || activeLabId === "chem-gas-tests" || activeLabId === "phys-simple-machines" || activeLabId === "bio-flower-dissection" || activeLabId === "phys-circuits" ? (
        <div className="hidden lg:block">
          <Grade89LabWorkspace labId={activeLabId} locale={isKhmer ? "km" : "en"} />
        </div>
      ) : activeLabId === "phys-hookes-law" || activeLabId === "chem-flame-tests" || activeLabId === "bio-osmosis" || activeLabId === "phys-sound-resonance" || activeLabId === "chem-reaction-rate" || activeLabId === "bio-stomata" ? (
        <div className="hidden lg:block">
          <Grade1011LabWorkspace labId={activeLabId} locale={isKhmer ? "km" : "en"} />
        </div>
      ) : activeLabId === "phys-gas-laws" || activeLabId === "chem-organic-ester" || activeLabId === "bio-mitosis" || activeLabId === "bio-genetics" ? (
        <div className="hidden lg:block">
          <Grade12LabWorkspace labId={activeLabId} locale={isKhmer ? "km" : "en"} />
        </div>
      ) : (
        <>
          <div className="hidden lg:block">
            <LabHeader
              meta={activeMeta}
              mode={mode}
              onModeChange={setMode}
              recordedTrialsCount={currentTrials.length}
              onOpenNotebook={() => {
                const el = document.getElementById("lab-notebook-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              onOpenReport={() => setIsReportOpen(true)}
              isGuideOpen={isGuideOpen}
              onToggleGuide={() => setIsGuideOpen((p) => !p)}
              onShareLab={handleCopyShareLink}
              isKhmer={isKhmer}
            />
          </div>

          <div className="hidden lg:block mt-4 space-y-4">
            {isGuideOpen && (
              <ExperimentGuide
                meta={activeMeta}
                isOpen={true}
                onToggle={() => setIsGuideOpen(false)}
                prioritizeInstructions={mode === "guided"}
                isKhmer={isKhmer}
              />
            )}
            <div className="min-w-0">
              {renderSimulatorWorkspace(activeLabId, externalConfig, configNonce)}
            </div>
          </div>
        </>
      )}

      {/* ===== MOBILE: Clean, Uncluttered Lab Workspace ===== */}
      {activeLabId === "lab-pendulum-shm" ? (
        <div className="lg:hidden">
          <PendulumMobileWorkspace
            locale={isKhmer ? "km" : "en"}
            initialMode={mode === "guided" ? "guided" : "free"}
            studentName={profile?.full_name || (isKhmer ? "សិស្សពិសោធន៍" : "Student Scientist")}
            studentGrade={profile?.grade ?? 12}
          />
        </div>
      ) : activeLabId === "lab-ph-titration" ? (
        <div className="lg:hidden">
          <TitrationMobileWorkspace
            locale={isKhmer ? "km" : "en"}
            initialMode={mode === "guided" ? "guided" : "free"}
            studentName={profile?.full_name || (isKhmer ? "សិស្សពិសោធន៍" : "Student Scientist")}
            studentGrade={profile?.grade ?? 12}
          />
        </div>
      ) : activeLabId === "bio-microscope" ? (
        <div className="lg:hidden">
          <MicroscopeMobileWorkspace
            locale={isKhmer ? "km" : "en"}
            initialMode={mode === "guided" ? "guided" : "free"}
          />
        </div>
      ) : activeLabId === "math-function-grapher" ? (
        <div className="lg:hidden">
          <MathGrapherMobileWorkspace
            locale={isKhmer ? "km" : "en"}
            initialMode={mode === "guided" ? "guided" : "free"}
          />
        </div>
      ) : activeLabId === "chem-separation" || activeLabId === "phys-density" || activeLabId === "earth-soil-permeability" ? (
        <div className="lg:hidden">
          <Grade7LabWorkspace labId={activeLabId} locale={isKhmer ? "km" : "en"} />
        </div>
      ) : activeLabId === "bio-leaf-starch" || activeLabId === "chem-gas-tests" || activeLabId === "phys-simple-machines" || activeLabId === "bio-flower-dissection" || activeLabId === "phys-circuits" ? (
        <div className="lg:hidden">
          <Grade89LabWorkspace labId={activeLabId} locale={isKhmer ? "km" : "en"} />
        </div>
      ) : activeLabId === "phys-hookes-law" || activeLabId === "chem-flame-tests" || activeLabId === "bio-osmosis" || activeLabId === "phys-sound-resonance" || activeLabId === "chem-reaction-rate" || activeLabId === "bio-stomata" ? (
        <div className="lg:hidden">
          <Grade1011LabWorkspace labId={activeLabId} locale={isKhmer ? "km" : "en"} />
        </div>
      ) : activeLabId === "phys-gas-laws" || activeLabId === "chem-organic-ester" || activeLabId === "bio-mitosis" || activeLabId === "bio-genetics" ? (
        <div className="lg:hidden">
          <Grade12LabWorkspace labId={activeLabId} locale={isKhmer ? "km" : "en"} />
        </div>
      ) : (
        <div className="lg:hidden space-y-3">
          {/* Compact Tab + Mode Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            {/* Primary View Tabs: Simulation vs Guide */}
            <div className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setMobileTab("sim");
                }}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer min-h-[36px]",
                  mobileTab === "sim"
                    ? "bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-2xs"
                    : "text-slate-500 dark:text-slate-400"
                )}
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>{isKhmer ? "ពិសោធន៍" : "Simulation"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setMobileTab("guide");
                }}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer min-h-[36px]",
                  mobileTab === "guide"
                    ? "bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-2xs"
                    : "text-slate-500 dark:text-slate-400"
                )}
              >
                <Book className="w-3.5 h-3.5" />
                <span>{isKhmer ? "ការណែនាំ" : "Guide"}</span>
              </button>
            </div>

            {/* Compact Guided / Free Explore Toggle */}
            <button
              type="button"
              onClick={() => {
                const nextMode = mode === "guided" ? "free_exploration" : "guided";
                setMode(nextMode);
                sounds.playPop();
                triggerHapticSelection();
              }}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer min-h-[36px] shrink-0",
                mode === "guided"
                  ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                  : "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
              )}
            >
              {mode === "guided"
                ? isKhmer ? "មានការណែនាំ" : "Guided"
                : isKhmer ? "រុករកសេរី" : "Free Explore"}
            </button>
          </div>

          {/* Tab content */}
          {mobileTab === "sim" ? (
            <div>
              {renderSimulatorWorkspace(activeLabId, externalConfig, configNonce)}
            </div>
          ) : (
            <div>
              <ExperimentGuide
                meta={activeMeta}
                isOpen={true}
                onToggle={() => setMobileTab("sim")}
                prioritizeInstructions={mode === "guided"}
                isKhmer={isKhmer}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );

  // ============================================================
  // CREATE EXPERIMENT VIEW
  // ============================================================
  const CreateView = () => (
    <div className="pb-36 lg:pb-10">
      <div className="pt-1 mb-5">
        <h1 className="font-display text-xl font-black text-slate-900 dark:text-white leading-tight">
          {isKhmer ? "បង្កើតពិសោធន៍ផ្ទាល់ខ្លួន" : "Create Your Experiment"}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
          {isKhmer
            ? "រចនាពិសោធន៍ ដោយជ្រើសរើសសម្ភារ និងប៉ារ៉ាម៉ែត្រ"
            : "Choose a grade and subject, then submit your objective and step-by-step plan for scientific validation."}
        </p>
      </div>
      <CustomExperimentBuilder
        isKhmer={isKhmer}
        defaultGrade={profile?.grade ?? 12}
        savedCustomExperiments={savedCustomExperiments}
        onSaveCustomExperiment={(exp: SavedCustomExperiment) =>
          setSavedCustomExperiments((prev) => [exp, ...prev.filter((e) => e.id !== exp.id)])
        }
        onLaunchMatchedSimulation={(labId: string, config: Record<string, string | number>, customTitle: string) => {
          setActiveLabId(labId);
          setExternalConfig(config);
          setConfigNonce((n) => n + 1);
          setLabSection("explore");
          setPageView("lab");
          setMobileTab("sim");
          toast.success(
            isKhmer
              ? `បានបើកការពិសោធន៍ "${customTitle}"`
              : `Launched validated simulation for "${customTitle}"`
          );
        }}
        renderInlineSimulation={(labId: string, config: Record<string, string | number>, launchNonce: number) =>
          renderSimulatorWorkspace(labId, config, launchNonce, "free_exploration")
        }
      />
    </div>
  );

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <AppShell
      wide
      breadcrumbs={[{ label: isKhmer ? "បន្ទប់ពិសោធន៍ STEM" : "STEM Labs" }]}
      hideGamification={true}
    >
      {/* ── Mobile sticky top bar ── */}
      <header
        className="lg:hidden sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-colors"
        style={{ paddingTop: "max(3.25rem, calc(env(safe-area-inset-top, 0px) + 0.5rem))" }}
      >
        <div className="mx-auto flex h-13 w-full max-w-md sm:max-w-lg md:max-w-xl items-center justify-between gap-2 px-4 sm:px-6">
          {pageView === "lab" && labSection === "explore" ? (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setPageView("browse");
                  }}
                  className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 transition cursor-pointer"
                  aria-label={isKhmer ? "ត្រឡប់" : "Back"}
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="min-w-0">
                  <h1 className="font-display text-sm font-black text-slate-900 dark:text-white leading-tight truncate">
                    {shortLabTitle}
                  </h1>
                  <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 leading-none">
                    {isKhmer ? `ថ្នាក់ទី ${activeMeta.grade}` : `Grade ${activeMeta.grade}`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("lab-notebook-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    else setIsReportOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 h-9 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                  aria-label={isKhmer ? "កំណត់ត្រា" : "Notebook"}
                >
                  <Book className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="font-mono">{currentTrials.length}</span>
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white shadow-sm">
                <FlaskConical className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h1 className="font-display text-sm font-black text-slate-900 dark:text-white leading-tight">
                  {isKhmer ? "បន្ទប់ពិសោធន៍ STEM" : "STEM Labs"}
                </h1>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-none truncate">
                  {labSection === "create"
                    ? isKhmer ? "ស្នើពិសោធន៍ផ្ទាល់ខ្លួន" : "Create an experiment request"
                    : isKhmer ? "ជ្រើសរើសពិសោធន៍" : "Choose an experiment"}
                </p>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ── Main content ── */}
      <div className="mx-auto w-full max-w-[1536px] px-4 pt-2 sm:px-6 lg:px-8 lg:py-3">
        {/* ── Section tab switcher (Explore / Create) — hidden inside active lab ── */}
        <div
          className={cn(
            "mb-3 flex items-center justify-between gap-2",
            (pageView === "lab" || pageView === "launch") && labSection === "explore" && "hidden",
          )}
        >
          <h1 className="min-w-0 font-display text-xl font-black leading-relaxed tracking-tight text-slate-900 dark:text-white sm:text-2xl">
            {isKhmer ? "បន្ទប់ពិសោធន៍ STEM" : "STEM Labs"}
          </h1>
          <div
            role="tablist"
            aria-label={isKhmer ? "ជម្រើស STEM Labs" : "STEM Labs mode"}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E5EAF0] bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                setLabSection("explore");
                setPageView("browse");
              }}
              role="tab"
              aria-selected={labSection === "explore"}
              className={cn(
                "inline-flex min-h-11 items-center justify-center gap-1 px-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:px-3",
                labSection === "explore"
                  ? "bg-white text-[#059669] shadow-sm dark:bg-slate-800 dark:text-emerald-400"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
              )}
            >
              <Compass className="h-3.5 w-3.5 shrink-0" />
              <span>{isKhmer ? "ស្វែងរក" : "Explore"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                setLabSection("create");
                setPageView("browse");
              }}
              role="tab"
              aria-selected={labSection === "create"}
              className={cn(
                "inline-flex min-h-11 items-center justify-center gap-1 px-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:px-3",
                labSection === "create"
                  ? "bg-white text-[#059669] shadow-sm dark:bg-slate-800 dark:text-emerald-400"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
              )}
            >
              <PenTool className="h-3.5 w-3.5 shrink-0" />
              <span>{isKhmer ? "បង្កើត" : "Create"}</span>
            </button>
          </div>
        </div>

        {/* ── Page content ── */}
        {labSection === "create" ? (
          <CreateView />
        ) : pageView === "launch" && launchTargetLab ? (
          <div className="pb-32">
            <LabLaunchScreen
              lab={launchTargetLab}
              locale={isKhmer ? "km" : "en"}
              onBack={() => setPageView("browse")}
              onLaunch={(chosenMode) => {
                labRepo.savePreferences({ lastLabId: launchTargetLab.id });
                setMode(chosenMode === "free" ? "free_exploration" : "guided");
                setActiveLabId(resolveLegacyOrFlagshipId(launchTargetLab));
                setPageView("lab");
                setMobileTab("sim");
              }}
            />
          </div>
        ) : pageView === "browse" ? (
          <BrowseView />
        ) : (
          <LabWorkspaceView />
        )}
      </div>

      {/* ── A4 Report Modal ── */}
      <LabReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        meta={activeMeta}
        trials={currentTrials}
        studentConclusion={currentConclusion}
        studentName={profile?.full_name || (isKhmer ? "សិស្សពិសោធន៍" : "Student Scientist")}
        isKhmer={isKhmer}
      />
    </AppShell>
  );
}
