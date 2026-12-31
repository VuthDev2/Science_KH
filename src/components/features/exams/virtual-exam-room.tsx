import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import {
  AlertTriangle,
  ArrowLeft,
  Calculator,
  Camera,
  CheckCircle2,
  Clock,
  Eraser,
  Flag,
  History,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  PenTool,
  Play,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { ExamQuestion, HistoricalExamPaper } from "@/types/exam";
import { ExamCalculatorModal } from "./exam-calculator-modal";
import { ExamScoringRubric } from "./exam-scoring-rubric";
import { ExamPrintView } from "./exam-print-view";
import { sounds } from "@/lib/sound-effects";
import {
  triggerHapticLight,
  triggerHapticSelection,
  triggerHapticSuccess,
  triggerHapticWarning,
} from "@/lib/native-mobile";
import { idbDelete, idbGet, idbSet } from "@/lib/offline";

export type VirtualExamMode = "strict" | "guided";
type RoomStage = "lobby" | "active" | "submitted";

export interface VirtualExamAttemptSummary {
  paperId: string;
  paperTitleKm: string;
  mode: VirtualExamMode;
  answeredCount: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  tabSwitches: number;
  focusIntegrityPct: number;
  completedAt: string;
}

interface VirtualExamDraft {
  answers: Record<number, string>;
  subAnswers: Record<number, Record<string, string>>;
  photoAnswers: Record<number, string[]>;
  flagged: Record<number, boolean>;
  secondsRemaining: number;
  tabSwitches: number;
  updatedAt: string;
}

interface VirtualExamRoomProps {
  paper: HistoricalExamPaper;
  candidateName?: string;
  isKhmer?: boolean;
  onClose: () => void;
}

const HISTORY_KEY = "virtual_exam_history_v1";

function formatClock(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Extracts MoEYS sub-parts (e.g. ក., ខ., គ., ឃ., or 1., 2., a., b.) from a question's prompt.
 */
function extractSubParts(text: string): Array<{ label: string; prompt: string }> {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const parts: Array<{ label: string; prompt: string }> = [];
  const subPartRegex = /^([កខគឃងចឆជឈញ]|1|2|3|4|5|[a-e])[.)៖]\s*(.+)$/;

  for (const line of lines) {
    const match = line.match(subPartRegex);
    if (match) {
      parts.push({ label: match[1], prompt: match[2] });
    }
  }
  return parts;
}

export const VirtualExamRoom: React.FC<VirtualExamRoomProps> = ({
  paper,
  candidateName,
  isKhmer = true,
  onClose,
}) => {
  const displayCandidateName =
    candidateName || (isKhmer ? "បេក្ខជន ScienceKH" : "ScienceKH Candidate");

  const questions: ExamQuestion[] = paper.questions || [];
  const totalDurationMinutes =
    paper.durationMinutes || (paper.subject === "mathematics" ? 150 : 90);
  const totalDurationSeconds = totalDurationMinutes * 60;
  const draftKey = `virtual_exam_draft_${paper.id}`;

  const totalPoints = useMemo(
    () => questions.reduce((sum, q) => sum + (q.points || 0), 0),
    [questions]
  );

  const roomNumber = useMemo(() => {
    const code = paper.id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return String((code % 18) + 1).padStart(2, "0");
  }, [paper.id]);

  const seatNumber = useMemo(() => {
    const code = paper.id.split("").reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 1), 0);
    return `SKH-${100 + (code % 899)}`;
  }, [paper.id]);

  const [stage, setStage] = useState<RoomStage>("lobby");
  const [mode, setMode] = useState<VirtualExamMode>("strict");

  const [secondsRemaining, setSecondsRemaining] = useState(totalDurationSeconds);
  const [isPaused, setIsPaused] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [subAnswers, setSubAnswers] = useState<Record<number, Record<string, string>>>({});
  const [photoAnswers, setPhotoAnswers] = useState<Record<number, string[]>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [lastSavedLabel, setLastSavedLabel] = useState("");

  const [tabSwitches, setTabSwitches] = useState(0);
  const [proctorAlert, setProctorAlert] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isSubmitConfirmOpen, setIsSubmitConfirmOpen] = useState(false);
  const [isPrintOpen, setIsPrintOpen] = useState(false);

  const [pastAttempts, setPastAttempts] = useState<VirtualExamAttemptSummary[]>([]);
  const [savedDraft, setSavedDraft] = useState<VirtualExamDraft | null>(null);

  const roomContainerRef = useRef<HTMLDivElement | null>(null);
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const questionRefs = useRef<Record<number, HTMLElement | null>>({});
  const fileInputRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const isDrawingRef = useRef(false);

  const combinedAnswers = useMemo(() => {
    const merged: Record<number, string> = {};
    questions.forEach((_, idx) => {
      const subs = subAnswers[idx] || {};
      const subLines = Object.entries(subs)
        .filter(([, val]) => val.trim().length > 0)
        .map(([label, val]) => `${label}. ${val.trim()}`);
      const freeText = (answers[idx] || "").trim();
      const photos = photoAnswers[idx] || [];
      const photoNote =
        photos.length > 0
          ? `[${photos.length} ${isKhmer ? "រូបភាពកិច្ចការសរសេរដៃ" : "handwritten solution photo(s)"}]`
          : "";
      merged[idx] = [...subLines, freeText, photoNote].filter(Boolean).join("\n");
    });
    return merged;
  }, [questions, subAnswers, answers, photoAnswers, isKhmer]);

  const isQuestionAnswered = useCallback(
    (idx: number) => Boolean(combinedAnswers[idx]?.trim()),
    [combinedAnswers]
  );

  const answeredCount = useMemo(
    () => questions.filter((_, idx) => isQuestionAnswered(idx)).length,
    [questions, isQuestionAnswered]
  );

  const timeSpentSeconds = Math.max(0, totalDurationSeconds - secondsRemaining);
  const focusIntegrityPct = Math.max(0, 100 - tabSwitches * 5);

  useEffect(() => {
    let active = true;
    Promise.all([
      idbGet<VirtualExamAttemptSummary[]>("exams", HISTORY_KEY),
      idbGet<VirtualExamDraft>("exams", draftKey),
    ]).then(([history, draft]) => {
      if (!active) return;
      if (history) {
        setPastAttempts(history.filter((h) => h.paperId === paper.id).slice(0, 3));
      }
      if (draft && draft.secondsRemaining > 0) {
        setSavedDraft(draft);
      }
    });
    return () => {
      active = false;
    };
  }, [paper.id, draftKey]);

  const handleSubmitExam = useCallback(async () => {
    setStage("submitted");
    setIsSubmitConfirmOpen(false);
    setShowMobileNav(false);
    void triggerHapticSuccess();
    sounds.playVictory();

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    const summary: VirtualExamAttemptSummary = {
      paperId: paper.id,
      paperTitleKm: paper.originalTitleKh,
      mode,
      answeredCount,
      totalQuestions: questions.length,
      timeSpentSeconds,
      tabSwitches,
      focusIntegrityPct,
      completedAt: new Date().toISOString(),
    };

    try {
      await idbDelete("exams", draftKey);
      const existing =
        (await idbGet<VirtualExamAttemptSummary[]>("exams", HISTORY_KEY)) ?? [];
      const updated = [summary, ...existing].slice(0, 30);
      await idbSet("exams", HISTORY_KEY, updated);
      setPastAttempts(updated.filter((h) => h.paperId === paper.id).slice(0, 3));
    } catch {}
  }, [
    answeredCount,
    draftKey,
    focusIntegrityPct,
    mode,
    paper.id,
    paper.originalTitleKh,
    questions.length,
    tabSwitches,
    timeSpentSeconds,
  ]);

  useEffect(() => {
    if (stage !== "active" || isPaused || secondsRemaining <= 0) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev === 900 || prev === 300) {
          void triggerHapticWarning();
          sounds.playPop();
        }
        if (prev <= 1) {
          clearInterval(timer);
          void handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [stage, isPaused, secondsRemaining, handleSubmitExam]);

  useEffect(() => {
    if (stage !== "active") return;
    const timeout = setTimeout(() => {
      const draft: VirtualExamDraft = {
        answers,
        subAnswers,
        photoAnswers,
        flagged,
        secondsRemaining,
        tabSwitches,
        updatedAt: new Date().toISOString(),
      };
      void idbSet("exams", draftKey, draft).then((ok) => {
        if (ok) {
          const now = new Date();
          setLastSavedLabel(
            `${now.getHours().toString().padStart(2, "0")}:${now
              .getMinutes()
              .toString()
              .padStart(2, "0")}`
          );
        }
      });
    }, 800);
    return () => clearTimeout(timeout);
  }, [stage, answers, subAnswers, photoAnswers, flagged, secondsRemaining, tabSwitches, draftKey]);

  useEffect(() => {
    if (stage !== "active") return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitches((prev) => prev + 1);
        void triggerHapticWarning();
        setProctorAlert(
          isKhmer
            ? "ការព្រមានអនុរក្ស៖ អ្នកបានចាកចេញពីបន្ទប់ប្រឡង។ សូមរក្សាការផ្តោតអារម្មណ៍លើវិញ្ញាសា។"
            : "Proctor Notice: You navigated away from the exam room. Please stay on this screen."
        );
      }
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [stage, isKhmer]);

  const scrollToQuestion = (idx: number) => {
    questionRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "start" });
    setShowMobileNav(false);
  };

  const handlePhotoUpload = (qIdx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setPhotoAnswers((prev) => ({
            ...prev,
            [qIdx]: [...(prev[qIdx] || []), reader.result as string],
          }));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const removePhoto = (qIdx: number, photoIdx: number) => {
    setPhotoAnswers((prev) => ({
      ...prev,
      [qIdx]: (prev[qIdx] || []).filter((_, i) => i !== photoIdx),
    }));
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    isDrawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#0F172A";
    ctx.lineTo((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
    ctx.stroke();
  };

  const endDraw = () => {
    isDrawingRef.current = false;
  };

  const clearScratchpad = () => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
  };

  const toggleFullscreen = async () => {
    if (!roomContainerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await roomContainerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {}
  };

  const startExam = (resumeDraft = false) => {
    void triggerHapticLight();
    sounds.playPop();

    if (resumeDraft && savedDraft) {
      setAnswers(savedDraft.answers || {});
      setSubAnswers(savedDraft.subAnswers || {});
      setPhotoAnswers(savedDraft.photoAnswers || {});
      setFlagged(savedDraft.flagged || {});
      setSecondsRemaining(savedDraft.secondsRemaining || totalDurationSeconds);
      setTabSwitches(savedDraft.tabSwitches || 0);
    } else {
      setAnswers({});
      setSubAnswers({});
      setPhotoAnswers({});
      setFlagged({});
      setSecondsRemaining(totalDurationSeconds);
      setTabSwitches(0);
    }

    setProctorAlert(null);
    setIsPaused(false);
    setStage("active");
  };

  const handleRetake = () => {
    setAnswers({});
    setSubAnswers({});
    setPhotoAnswers({});
    setFlagged({});
    setSecondsRemaining(totalDurationSeconds);
    setTabSwitches(0);
    setProctorAlert(null);
    setSavedDraft(null);
    setStage("lobby");
  };

  const renderExerciseNavigator = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            {isKhmer ? "សន្លឹកកិច្ចការប្រឡង" : "Exam Paper Outline"}
          </div>
          <div className="text-[11px] text-slate-400">
            {isKhmer ? `តុលេខ ${seatNumber}` : `Seat ${seatNumber}`} • {answeredCount}/{questions.length}
          </div>
        </div>
        {totalPoints > 0 && (
          <span className="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-[#059669] text-[11px] font-bold">
            {totalPoints} {isKhmer ? "ពិន្ទុ" : "pts"}
          </span>
        )}
      </div>

      <div className="space-y-1.5">
        {questions.map((q, idx) => {
          const answered = isQuestionAnswered(idx);
          const isFlagged = Boolean(flagged[idx]);
          return (
            <button
              key={q.questionNumber}
              type="button"
              onClick={() => scrollToQuestion(idx)}
              className={`w-full px-3 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-2 transition cursor-pointer ${
                answered
                  ? "border-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-800"
                  : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-extrabold flex items-center gap-1.5">
                  <span>
                    {isKhmer ? `លំហាត់ទី ${q.questionNumber}` : `Exercise ${q.questionNumber}`}
                  </span>
                  {isFlagged && <span className="w-2 h-2 rounded-full bg-amber-500" />}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {isKhmer ? q.titleKm : q.titleEn}
                </div>
              </div>
              {q.points && (
                <span className="text-[11px] font-bold text-[#059669] shrink-0">
                  {q.points}p
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div
      ref={roomContainerRef}
      className="fixed inset-0 h-[100dvh] z-50 flex flex-col bg-[#F1F5F9] dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden"
    >
      {/* ================================================================ */}
      {/* STAGE 1: OFFICIAL MOEYS EXAM HALL ENTRY                          */}
      {/* ================================================================ */}
      {stage === "lobby" && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex items-center justify-center">
          <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl border border-[#E5EAF0] dark:border-slate-800 shadow-xl overflow-hidden">
            <div className="bg-emerald-50/70 dark:bg-slate-800/80 px-6 py-4 flex items-center justify-between border-b border-[#E5EAF0] dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#059669] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-[#059669] dark:text-emerald-400 uppercase">
                    {isKhmer
                      ? "មណ្ឌលប្រឡងឌីជីថល • វិញ្ញាសាផ្លូវការ MoEYS"
                      : "Digital Exam Hall • Official MoEYS Paper"}
                  </div>
                  <div className="text-sm font-extrabold text-[#111827] dark:text-white mt-0.5">
                    {isKhmer
                      ? `បន្ទប់ទី ${roomNumber} • តុលេខ ${seatNumber}`
                      : `Room #${roomNumber} • Seat ${seatNumber}`}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Virtual Exam Room"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 border border-[#E5EAF0] dark:border-slate-700 hover:bg-slate-100 text-slate-600 dark:text-slate-200 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold leading-relaxed">
                  {isKhmer ? paper.originalTitleKh : paper.titleEn}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {isKhmer
                    ? "វិញ្ញាសាប្រឡងពេញលេញ (មានលំហាត់ខ្លី និងវែងតាមស្តង់ដារបាក់ឌុប) ជាមួយអត្រាកំណែផ្លូវការ MoEYS។"
                    : "Authentic full-length MoEYS exam paper (mixed short & multi-part problems) with official marking rubric."}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase">
                    {isKhmer ? "បេក្ខជន" : "Candidate"}
                  </div>
                  <div className="text-xs sm:text-sm font-bold truncate mt-0.5">
                    {displayCandidateName}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase">
                    {isKhmer ? "លំហាត់" : "Exercises"}
                  </div>
                  <div className="text-xs sm:text-sm font-bold mt-0.5">
                    {questions.length} {isKhmer ? "លំហាត់" : "items"}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase">
                    {isKhmer ? "ពិន្ទុសរុប" : "Total Score"}
                  </div>
                  <div className="text-xs sm:text-sm font-bold mt-0.5">
                    {totalPoints > 0 ? `${totalPoints} pts` : "Standard"}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase">
                    {isKhmer ? "រយៈពេល" : "Duration"}
                  </div>
                  <div className="text-xs sm:text-sm font-bold mt-0.5">
                    {totalDurationMinutes} {isKhmer ? "នាទី" : "min"}
                  </div>
                </div>
              </div>

              {savedDraft && (
                <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm">
                    <div className="font-bold text-sky-900 dark:text-sky-200">
                      {isKhmer ? "មានកិច្ចការដែលមិនទាន់បញ្ជូន" : "Unfinished Exam Paper Found"}
                    </div>
                    <div className="text-sky-700 dark:text-sky-300 text-xs">
                      {isKhmer
                        ? `នៅសល់ពេល ${formatClock(savedDraft.secondsRemaining)}`
                        : `${formatClock(savedDraft.secondsRemaining)} remaining`}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => startExam(true)}
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
                  >
                    {isKhmer ? "បន្តធ្វើវិញ" : "Resume Paper"}
                  </button>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    void triggerHapticSelection();
                    setMode("strict");
                  }}
                  className={`text-left p-4 rounded-2xl border-2 transition cursor-pointer ${
                    mode === "strict"
                      ? "border-[#059669] bg-emerald-50/70 dark:bg-emerald-950/30"
                      : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                  }`}
                >
                  <div className="font-bold text-sm flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#059669]" />
                    {isKhmer ? "ប្រឡងផ្លូវការ (Strict)" : "Strict National Exam"}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {isKhmer
                      ? "មិនអាចផ្អាកម៉ោង និងមានអនុរក្សតាមដានការប្តូរផ្ទាំង។"
                      : "No pause, tab-switch proctoring active, auto-submits at 00:00."}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    void triggerHapticSelection();
                    setMode("guided");
                  }}
                  className={`text-left p-4 rounded-2xl border-2 transition cursor-pointer ${
                    mode === "guided"
                      ? "border-[#059669] bg-emerald-50/70 dark:bg-emerald-950/30"
                      : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                  }`}
                >
                  <div className="font-bold text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    {isKhmer ? "ហ្វឹកហាត់ (Guided)" : "Guided Practice"}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {isKhmer
                      ? "អនុញ្ញាតឱ្យផ្អាកម៉ោង ប្រើក្រដាសព្រាង និងថតរូបកិច្ចការដៃ។"
                      : "Allows pausing timer while using scratchpad and handwritten photo upload."}
                  </p>
                </button>
              </div>

              {pastAttempts.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <History className="w-3.5 h-3.5" />
                    {isKhmer ? "ប្រវត្តិប្រឡងថ្មីៗ" : "Recent Attempts"}
                  </div>
                  {pastAttempts.map((att, i) => (
                    <div
                      key={att.completedAt + i}
                      className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 text-xs"
                    >
                      <span className="font-bold">
                        {att.answeredCount}/{att.totalQuestions} {isKhmer ? "លំហាត់" : "exercises"}
                      </span>
                      <span className="font-mono text-slate-500">
                        {formatClock(att.timeSpentSeconds)} • {att.focusIntegrityPct}% Focus
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-4 py-2.5 rounded-2xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  {isKhmer ? "បិទ" : "Cancel"}
                </button>
                <button
                  type="button"
                  disabled={questions.length === 0}
                  onClick={() => startExam(false)}
                  className="min-h-[44px] px-6 py-2.5 rounded-2xl bg-[#059669] hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-sm border-b-[4px] border-emerald-800 active:border-b-0 active:translate-y-1 transition cursor-pointer"
                >
                  {isKhmer ? "បើកវិញ្ញាសាប្រឡង" : "Open Exam Paper"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* STAGE 2: AUTHENTIC FULL-LENGTH MOEYS EXAM PAPER SHEET            */}
      {/* ================================================================ */}
      {stage === "active" && questions.length > 0 && (
        <>
          <header className="shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 pt-safe-top py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-[#059669] dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-xs font-extrabold whitespace-nowrap shrink-0">
                {isKhmer ? `បន្ទប់ ${roomNumber}` : `Room ${roomNumber}`}
              </span>
              <span className="text-xs font-bold truncate hidden md:inline text-slate-700 dark:text-slate-200">
                {isKhmer ? paper.originalTitleKh : paper.titleEn}
              </span>
              {lastSavedLabel && (
                <span className="hidden lg:inline text-[11px] text-slate-400 font-medium whitespace-nowrap">
                  {isKhmer ? `រក្សាទុក ${lastSavedLabel}` : `Saved ${lastSavedLabel}`}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border ${
                  tabSwitches === 0
                    ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                    : "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    tabSwitches === 0 ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
                {focusIntegrityPct}%
              </span>

              <div
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl font-mono font-extrabold text-xs sm:text-sm border ${
                  secondsRemaining <= 300
                    ? "bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-800 animate-pulse"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-slate-200 dark:border-slate-700"
                }`}
              >
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {formatClock(secondsRemaining)}
              </div>

              {mode === "guided" && (
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Resume exam" : "Pause exam"}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowScratchpad((s) => !s)}
                title={isKhmer ? "ក្រដាសព្រាង" : "Scratchpad"}
                className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border cursor-pointer ${
                  showScratchpad
                    ? "border-[#059669] bg-emerald-50 dark:bg-emerald-950/40 text-[#059669]"
                    : "border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <PenTool className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsCalculatorOpen(true)}
                aria-label="Open scientific calculator"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Calculator className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen"
                className="hidden sm:flex min-w-[40px] min-h-[40px] items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsSubmitConfirmOpen(true)}
                className="hidden sm:inline-flex px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-extrabold border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 transition cursor-pointer whitespace-nowrap"
              >
                {isKhmer ? "បញ្ជូនកិច្ចការ" : "Hand In"}
              </button>
            </div>
          </header>

          {/* Slim Progress Bar */}
          <div className="h-1 w-full bg-slate-200 dark:bg-slate-800 shrink-0">
            <div
              className="h-full bg-[#059669] transition-all duration-300"
              style={{
                width: `${Math.round((answeredCount / questions.length) * 100)}%`,
              }}
            />
          </div>

          {proctorAlert && (
            <div className="bg-amber-50 dark:bg-amber-950/60 border-b border-amber-200 dark:border-amber-800 px-4 py-2 flex items-center justify-between gap-3 text-xs font-semibold text-amber-800 dark:text-amber-200">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
                <span>{proctorAlert}</span>
              </div>
              <button
                type="button"
                onClick={() => setProctorAlert(null)}
                className="text-amber-700 dark:text-amber-300 font-bold hover:underline cursor-pointer"
              >
                {isKhmer ? "យល់ព្រម" : "Dismiss"}
              </button>
            </div>
          )}

          {/* Main Layout: Full A4 Exam Paper + Sticky Exercise Outline */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-6 pb-24 lg:pb-8">
            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-6 items-start">
              {/* LEFT: FULL MOEYS EXAM PAPER SHEET */}
              <div className="space-y-4 min-w-0 w-full">
                {showScratchpad && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-4 space-y-2 shadow-2xs">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                      <span>{isKhmer ? "ក្រដាសព្រាង (Scratchpad)" : "Rough Work Scratchpad"}</span>
                      <button
                        type="button"
                        onClick={clearScratchpad}
                        className="inline-flex items-center gap-1 text-rose-600 hover:underline cursor-pointer"
                      >
                        <Eraser className="w-3.5 h-3.5" />
                        {isKhmer ? "លុប" : "Clear"}
                      </button>
                    </div>
                    <canvas
                      ref={scratchCanvasRef}
                      width={720}
                      height={190}
                      onPointerDown={startDraw}
                      onPointerMove={moveDraw}
                      onPointerUp={endDraw}
                      onPointerLeave={endDraw}
                      className="w-full h-40 bg-amber-50/40 rounded-2xl border border-slate-200 touch-none cursor-crosshair"
                    />
                  </div>
                )}

                {/* Official MoEYS Exam Paper Header */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-[#E5EAF0] dark:border-slate-800 p-5 sm:p-7 text-center space-y-1.5 shadow-2xs">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-[#059669]">
                    {isKhmer
                      ? "ព្រះរាជាណាចក្រកម្ពុជា • ក្រសួងអប់រំ យុវជន និងកីឡា"
                      : "Ministry of Education, Youth and Sport (MoEYS)"}
                  </div>
                  <h2 className="text-base sm:text-xl font-extrabold leading-relaxed">
                    {isKhmer ? paper.originalTitleKh : paper.titleEn}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isKhmer
                      ? `រយៈពេល ${totalDurationMinutes} នាទី • ${totalPoints > 0 ? `ពិន្ទុសរុប ${totalPoints}` : `${questions.length} លំហាត់`} • ដោះស្រាយលើក្រដាស រួចកត់ត្រាចម្លើយ ឬថតរូបកិច្ចការ`
                      : `Duration: ${totalDurationMinutes} mins • ${totalPoints > 0 ? `Total: ${totalPoints} pts` : `${questions.length} Exercises`} • Solve on paper, then record results or attach photos`}
                  </p>
                </div>

                {/* All Realistic Exercises (Short & Long Multi-Part) */}
                {questions.map((q, qIdx) => {
                  const subParts = extractSubParts(q.problemTextKm || q.problemTextEn);
                  const photos = photoAnswers[qIdx] || [];
                  const isFlagged = Boolean(flagged[qIdx]);

                  return (
                    <article
                      key={q.questionNumber}
                      ref={(el) => {
                        questionRefs.current[qIdx] = el;
                      }}
                      className="bg-white dark:bg-slate-900 rounded-3xl border border-[#E5EAF0] dark:border-slate-800 p-4 sm:p-7 space-y-4 shadow-2xs scroll-mt-4 min-w-0 w-full overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold whitespace-nowrap">
                            {isKhmer ? `លំហាត់ទី ${q.questionNumber}` : `Exercise ${q.questionNumber}`}
                          </span>
                          {q.points && (
                            <span className="text-xs font-bold text-[#059669] whitespace-nowrap">
                              ({q.points} {isKhmer ? "ពិន្ទុ" : "pts"})
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            void triggerHapticSelection();
                            setFlagged((prev) => ({ ...prev, [qIdx]: !prev[qIdx] }));
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border transition cursor-pointer shrink-0 ${
                            isFlagged
                              ? "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700"
                              : "border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50"
                          }`}
                        >
                          <Flag className="w-3 h-3" />
                          <span>{isKhmer ? "សម្គាល់" : "Flag"}</span>
                        </button>
                      </div>

                      {(q.titleKm || q.titleEn) && (
                        <h3 className="text-sm sm:text-base font-extrabold leading-relaxed">
                          {isKhmer ? q.titleKm : q.titleEn || q.titleKm}
                        </h3>
                      )}

                      <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none leading-relaxed break-words overflow-x-auto [&_.katex-display]:overflow-x-auto [&_.katex-display]:py-1">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm, remarkMath]}
                          rehypePlugins={[rehypeKatex]}
                        >
                          {q.problemTextKm || q.problemTextEn}
                        </ReactMarkdown>
                      </div>

                      {/* Realistic Student Answer Section: Sub-Part Final Answers + Optional Paper Photo */}
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                        {subParts.length > 0 ? (
                          <div className="grid sm:grid-cols-2 gap-2.5">
                            {subParts.map((part) => (
                              <div key={part.label} className="flex items-center gap-2">
                                <span className="w-10 h-11 sm:w-8 sm:h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[#059669] font-extrabold text-xs flex items-center justify-center shrink-0">
                                  {part.label}.
                                </span>
                                <input
                                  type="text"
                                  value={subAnswers[qIdx]?.[part.label] || ""}
                                  onChange={(e) =>
                                    setSubAnswers((prev) => ({
                                      ...prev,
                                      [qIdx]: {
                                        ...(prev[qIdx] || {}),
                                        [part.label]: e.target.value,
                                      },
                                    }))
                                  }
                                  placeholder={
                                    isKhmer
                                      ? `លទ្ធផលផ្នែក ${part.label}...`
                                      : `Result (${part.label})...`
                                  }
                                  className="flex-1 min-w-0 h-11 sm:h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm sm:text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <textarea
                            rows={3}
                            value={answers[qIdx] || ""}
                            onChange={(e) =>
                              setAnswers((prev) => ({ ...prev, [qIdx]: e.target.value }))
                            }
                            placeholder={
                              isKhmer
                                ? "កត់ត្រាចម្លើយចុងក្រោយ ឬសង្ខេបដំណោះស្រាយ..."
                                : "Record your final answer or summary steps..."
                            }
                            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3 text-sm sm:text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          />
                        )}

                        {/* Handwritten Paper Photo Attachment */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <input
                            ref={(el) => {
                              fileInputRefs.current[qIdx] = el;
                            }}
                            type="file"
                            accept="image/*"
                            multiple
                            capture="environment"
                            onChange={(e) => handlePhotoUpload(qIdx, e)}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRefs.current[qIdx]?.click()}
                            className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-[#059669] text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
                          >
                            <Camera className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#059669]" />
                            <span>
                              {isKhmer ? "ថតរូបកិច្ចការដៃ" : "Attach Paper Photo"}
                              {photos.length > 0 && ` (${photos.length})`}
                            </span>
                          </button>
                        </div>

                        {photos.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {photos.map((src, pIdx) => (
                              <div
                                key={pIdx}
                                className="relative w-24 h-24 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700"
                              >
                                <img
                                  src={src}
                                  alt={`Paper ${pIdx + 1}`}
                                  className="w-full h-full object-cover"
                                />
                                <button
                                  type="button"
                                  onClick={() => removePhoto(qIdx, pIdx)}
                                  aria-label="Remove photo"
                                  className="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center shadow cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* RIGHT: STICKY EXERCISE OUTLINE */}
              <aside className="hidden lg:block sticky top-4 bg-white dark:bg-slate-900 rounded-3xl border border-[#E5EAF0] dark:border-slate-800 p-5 shadow-2xs">
                {renderExerciseNavigator()}
                <button
                  type="button"
                  onClick={() => setIsSubmitConfirmOpen(true)}
                  className="mt-4 w-full py-3 rounded-2xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-extrabold border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 transition cursor-pointer"
                >
                  {isKhmer ? "បញ្ជូនក្រដាសកិច្ចការ" : "Hand In Exam Paper"}
                </button>
              </aside>
            </div>
          </div>

          {/* Mobile Sticky Bottom Navigator Bar */}
          <footer className="lg:hidden shrink-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-2.5 pb-safe flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowMobileNav(true)}
              className="min-h-[44px] px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4 text-[#059669]" />
              <span>
                {isKhmer
                  ? `លំហាត់ (${answeredCount}/${questions.length})`
                  : `Exercises (${answeredCount}/${questions.length})`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsSubmitConfirmOpen(true)}
              className="min-h-[44px] px-5 rounded-2xl bg-[#059669] text-white text-xs font-extrabold border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isKhmer ? "បញ្ជូនកិច្ចការ" : "Hand In"}</span>
            </button>
          </footer>

          {showMobileNav && (
            <div className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end">
              <div className="w-full max-h-[80vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-t-3xl p-5 pb-safe space-y-4">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowMobileNav(false)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {renderExerciseNavigator()}
              </div>
            </div>
          )}

          {isSubmitConfirmOpen && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-md w-full p-6 space-y-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-[#059669]">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base">
                      {isKhmer ? "បញ្ជូនក្រដាសកិច្ចការ?" : "Hand In Exam Paper?"}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {isKhmer
                        ? `អ្នកបានបំពេញ ${answeredCount}/${questions.length} លំហាត់`
                        : `You recorded ${answeredCount} of ${questions.length} exercises`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitConfirmOpen(false)}
                    className="px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {isKhmer ? "ត្រឡប់ទៅពិនិត្យ" : "Keep Working"}
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmitExam}
                    className="px-5 py-2.5 rounded-2xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-extrabold border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 cursor-pointer"
                  >
                    {isKhmer ? "បញ្ជូន និងពិនិត្យអត្រាកំណែ" : "Hand In & Grade"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* ================================================================ */}
      {/* STAGE 3: OFFICIAL MOEYS SCORING RUBRIC & SOLUTION REVIEW         */}
      {/* ================================================================ */}
      {stage === "submitted" && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-[#E5EAF0] dark:border-slate-800 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold text-[#059669] uppercase">
                    {isKhmer
                      ? `លទ្ធផលបន្ទប់ប្រឡងទី ${roomNumber} • ${seatNumber}`
                      : `Room #${roomNumber} • ${seatNumber} Exam Submission`}
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold mt-0.5">
                    {isKhmer ? paper.originalTitleKh : paper.titleEn}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {isKhmer ? "ចាកចេញ" : "Exit Room"}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {isKhmer ? "លំហាត់បានធ្វើ" : "Exercises"}
                  </div>
                  <div className="text-lg font-extrabold text-[#059669]">
                    {answeredCount}/{questions.length}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {isKhmer ? "ភាពស្មោះត្រង់" : "Focus"}
                  </div>
                  <div className="text-lg font-extrabold">{focusIntegrityPct}%</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {isKhmer ? "ពេលវេលា" : "Time Spent"}
                  </div>
                  <div className="text-lg font-extrabold font-mono">
                    {formatClock(timeSpentSeconds)}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {isKhmer ? "ពិន្ទុសរុប" : "Max Points"}
                  </div>
                  <div className="text-lg font-extrabold">
                    {totalPoints > 0 ? totalPoints : "Standard"}
                  </div>
                </div>
              </div>
            </div>

            <ExamScoringRubric
              paper={paper}
              userAnswers={combinedAnswers}
              timeSpentSeconds={timeSpentSeconds}
              onRetake={handleRetake}
              onPrint={() => setIsPrintOpen(true)}
              onExit={onClose}
            />
          </div>
        </div>
      )}

      {isCalculatorOpen && (
        <ExamCalculatorModal
          isOpen={isCalculatorOpen}
          onClose={() => setIsCalculatorOpen(false)}
        />
      )}

      {isPrintOpen && (
        <ExamPrintView paper={paper} onClose={() => setIsPrintOpen(false)} />
      )}
    </div>
  );
};
