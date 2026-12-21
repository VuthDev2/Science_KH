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
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  FileText,
  Flag,
  History,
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
type AnswerTab = "structured" | "photo" | "scratchpad";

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
  questionSeconds: Record<number, number>;
  updatedAt: string;
}

interface VirtualExamRoomProps {
  paper: HistoricalExamPaper;
  candidateName?: string;
  isKhmer?: boolean;
  onClose: () => void;
}

const HISTORY_KEY = "virtual_exam_history_v1";

const MATH_SYMBOLS = [
  "√",
  "π",
  "²",
  "³",
  "±",
  "×",
  "÷",
  "≤",
  "≥",
  "≠",
  "→",
  "⇌",
  "Δ",
  "θ",
  "∫",
  "∑",
  "∈",
  "ℂ",
  "ℝ",
];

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
 * Extracts MoEYS sub-parts (e.g., ក., ខ., គ., ឃ., or 1., 2., a., b.) from problem text
 * so students can enter each sub-answer cleanly rather than writing a wall of text.
 */
function extractSubParts(text: string): Array<{ label: string; prompt: string }> {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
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
  const [rulesAccepted, setRulesAccepted] = useState(false);

  const [secondsRemaining, setSecondsRemaining] = useState(totalDurationSeconds);
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [subAnswers, setSubAnswers] = useState<Record<number, Record<string, string>>>({});
  const [photoAnswers, setPhotoAnswers] = useState<Record<number, string[]>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [questionSeconds, setQuestionSeconds] = useState<Record<number, number>>({});
  const [answerTab, setAnswerTab] = useState<AnswerTab>("structured");
  const [focusedSubLabel, setFocusedSubLabel] = useState<string | null>(null);
  const [lastSavedLabel, setLastSavedLabel] = useState<string>("");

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
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isDrawingRef = useRef(false);

  const activeQuestion = questions[currentIndex];

  const activeSubParts = useMemo(() => {
    if (!activeQuestion) return [];
    return extractSubParts(activeQuestion.problemTextKm || activeQuestion.problemTextEn);
  }, [activeQuestion]);

  // Combine sub-part answers, freeform notes, and photo counts into rubric-compatible text
  const combinedAnswersForRubric = useMemo(() => {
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
          ? `[${photos.length} ${isKhmer ? "រូបភាពកិច្ចការសរសេរដៃ" : "handwritten sheet(s) attached"}]`
          : "";
      merged[idx] = [...subLines, freeText, photoNote].filter(Boolean).join("\n");
    });
    return merged;
  }, [questions, subAnswers, answers, photoAnswers, isKhmer]);

  const isQuestionAnswered = useCallback(
    (idx: number) => Boolean(combinedAnswersForRubric[idx]?.trim()),
    [combinedAnswersForRubric]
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
      setQuestionSeconds((prev) => ({
        ...prev,
        [currentIndex]: (prev[currentIndex] || 0) + 1,
      }));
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
  }, [stage, isPaused, secondsRemaining, currentIndex, handleSubmitExam]);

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
        questionSeconds,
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
  }, [
    stage,
    answers,
    subAnswers,
    photoAnswers,
    flagged,
    secondsRemaining,
    tabSwitches,
    questionSeconds,
    draftKey,
  ]);

  useEffect(() => {
    if (stage !== "active") return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitches((prev) => prev + 1);
        void triggerHapticWarning();
        setProctorAlert(
          isKhmer
            ? "ការព្រមានអនុរក្ស៖ អ្នកបានចាកចេញពីបន្ទប់ប្រឡង។ សូមរក្សាការផ្តោតអារម្មណ៍លើវិញ្ញាសា។"
            : "Proctor Notice: You navigated away from the exam room. Please remain on this screen."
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
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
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

  const enterExamRoom = (resumeDraft = false) => {
    void triggerHapticLight();
    sounds.playPop();

    if (resumeDraft && savedDraft) {
      setAnswers(savedDraft.answers || {});
      setSubAnswers(savedDraft.subAnswers || {});
      setPhotoAnswers(savedDraft.photoAnswers || {});
      setFlagged(savedDraft.flagged || {});
      setSecondsRemaining(savedDraft.secondsRemaining || totalDurationSeconds);
      setTabSwitches(savedDraft.tabSwitches || 0);
      setQuestionSeconds(savedDraft.questionSeconds || {});
    } else {
      setAnswers({});
      setSubAnswers({});
      setPhotoAnswers({});
      setFlagged({});
      setSecondsRemaining(totalDurationSeconds);
      setTabSwitches(0);
      setQuestionSeconds({});
    }

    setProctorAlert(null);
    setIsPaused(false);
    setStage("active");
  };

  const insertSymbol = (symbol: string) => {
    void triggerHapticSelection();
    if (focusedSubLabel && activeSubParts.length > 0) {
      setSubAnswers((prev) => {
        const currentQ = prev[currentIndex] || {};
        return {
          ...prev,
          [currentIndex]: {
            ...currentQ,
            [focusedSubLabel]: (currentQ[focusedSubLabel] || "") + symbol,
          },
        };
      });
      return;
    }
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: (prev[currentIndex] || "") + symbol,
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setPhotoAnswers((prev) => ({
            ...prev,
            [currentIndex]: [...(prev[currentIndex] || []), reader.result as string],
          }));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const removePhoto = (photoIdx: number) => {
    setPhotoAnswers((prev) => ({
      ...prev,
      [currentIndex]: (prev[currentIndex] || []).filter((_, i) => i !== photoIdx),
    }));
  };

  const handleRetake = () => {
    setAnswers({});
    setSubAnswers({});
    setPhotoAnswers({});
    setFlagged({});
    setQuestionSeconds({});
    setCurrentIndex(0);
    setSecondsRemaining(totalDurationSeconds);
    setTabSwitches(0);
    setProctorAlert(null);
    setSavedDraft(null);
    setStage("lobby");
  };

  return (
    <div
      ref={roomContainerRef}
      className="fixed inset-0 z-50 flex flex-col bg-[#F1F5F9] dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden"
    >
      {/* ================================================================ */}
      {/* STAGE 1: OFFICIAL MOEYS VIRTUAL EXAM ADMISSION LOBBY             */}
      {/* ================================================================ */}
      {stage === "lobby" && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex items-center justify-center">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
            <div className="bg-emerald-50/70 dark:bg-slate-800/80 px-6 py-4 flex items-center justify-between border-b border-[#E5EAF0] dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#059669] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-[#059669] dark:text-emerald-400 uppercase">
                    {isKhmer
                      ? "មណ្ឌលប្រឡងឌីជីថល • កម្មវិធីសិក្សា MoEYS"
                      : "Digital Examination Center • MoEYS Standard"}
                  </div>
                  <div className="text-sm font-extrabold text-[#111827] dark:text-white mt-0.5">
                    {isKhmer
                      ? `បង្កាន់ដៃចូលបន្ទប់ប្រឡងទី ${roomNumber}`
                      : `Examination Hall Admission — Room #${roomNumber}`}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Virtual Exam Room"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 border border-[#E5EAF0] dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-200 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold leading-relaxed">
                  {paper.originalTitleKh}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {paper.titleEn}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase">
                    {isKhmer ? "បេក្ខជន" : "Candidate"}
                  </div>
                  <div className="text-sm font-bold truncate mt-0.5">{displayCandidateName}</div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase">
                    {isKhmer ? "លេខតុ" : "Seat No."}
                  </div>
                  <div className="text-sm font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">
                    {seatNumber}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase">
                    {isKhmer ? "រយៈពេល" : "Duration"}
                  </div>
                  <div className="text-sm font-bold mt-0.5">
                    {totalDurationMinutes} {isKhmer ? "នាទី" : "min"}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase">
                    {isKhmer ? "សំណួរ / ពិន្ទុ" : "Items / Pts"}
                  </div>
                  <div className="text-sm font-bold mt-0.5">
                    {questions.length} {totalPoints > 0 ? `(${totalPoints} pts)` : ""}
                  </div>
                </div>
              </div>

              {savedDraft && (
                <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm">
                    <div className="font-bold text-sky-900 dark:text-sky-200">
                      {isKhmer ? "មានកិច្ចការដែលមិនទាន់បញ្ជូន" : "Unfinished Exam Session Found"}
                    </div>
                    <div className="text-sky-700 dark:text-sky-300 text-xs">
                      {isKhmer
                        ? `នៅសល់ពេល ${formatClock(savedDraft.secondsRemaining)}`
                        : `${formatClock(savedDraft.secondsRemaining)} remaining`}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => enterExamRoom(true)}
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
                  >
                    {isKhmer ? "បន្តប្រឡងវិញ" : "Resume Session"}
                  </button>
                </div>
              )}

              <div className="space-y-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {isKhmer ? "ជ្រើសរើសរបៀបប្រឡង" : "Select Examination Mode"}
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      void triggerHapticSelection();
                      setMode("strict");
                    }}
                    className={`text-left p-4 rounded-2xl border-2 transition cursor-pointer ${
                      mode === "strict"
                        ? "border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/30"
                        : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="font-bold text-sm flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      {isKhmer ? "ប្រឡងផ្លូវការ (Strict)" : "Strict National Exam"}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {isKhmer
                        ? "មិនអាចផ្អាកម៉ោង តាមដានការប្តូរផ្ទាំង និងបញ្ជូនស្វ័យប្រវត្តិពេលអស់ម៉ោង។"
                        : "No pause, tab-switch proctoring, and automatic submission when time expires."}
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
                        ? "border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/30"
                        : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="font-bold text-sm flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      {isKhmer ? "វាស់ស្ទង់សមត្ថភាព (Guided)" : "Guided Capability Test"}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {isKhmer
                        ? "អនុញ្ញាតឱ្យផ្អាកម៉ោង ប្រើក្រដាសព្រាង ម៉ាស៊ីនគិតលេខ និងថតរូបកិច្ចការ។"
                        : "Allows pausing timer, rough scratchpad, calculator, and handwritten photo upload."}
                    </p>
                  </button>
                </div>
              </div>

              {pastAttempts.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <History className="w-3.5 h-3.5" />
                    {isKhmer ? "ប្រវត្តិប្រឡងថ្មីៗ" : "Recent Room Attempts"}
                  </div>
                  <div className="space-y-1.5">
                    {pastAttempts.map((att, i) => (
                      <div
                        key={att.completedAt + i}
                        className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 text-xs"
                      >
                        <span className="font-semibold">
                          {att.mode === "strict" ? "Strict" : "Guided"} • {att.answeredCount}/
                          {att.totalQuestions} {isKhmer ? "សំណួរ" : "answered"}
                        </span>
                        <span className="font-mono text-slate-500">
                          {formatClock(att.timeSpentSeconds)} • {att.focusIntegrityPct}% Focus
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rulesAccepted}
                  onChange={(e) => setRulesAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-emerald-600 rounded"
                />
                <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {isKhmer
                    ? "ខ្ញុំយល់ព្រមគោរពវិន័យបន្ទប់ប្រឡង MoEYS មិនបើកឯកសារជំនួយខាងក្រៅ និងធ្វើតេស្តដោយស្មោះត្រង់។"
                    : "I agree to abide by MoEYS examination room regulations and complete this assessment honestly."}
                </span>
              </label>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-3 rounded-2xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  {isKhmer ? "ត្រឡប់ក្រោយ" : "Cancel"}
                </button>
                <button
                  type="button"
                  disabled={!rulesAccepted || questions.length === 0}
                  onClick={() => enterExamRoom(false)}
                  className="px-6 py-3 rounded-2xl bg-[#059669] hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm border-b-[4px] border-emerald-800 active:border-b-0 active:translate-y-1 transition cursor-pointer"
                >
                  {isKhmer ? "ចូលបន្ទប់ប្រឡង" : "Enter Exam Room"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* STAGE 2: REALISTIC SPLIT-SCREEN EXAM HALL                        */}
      {/* ================================================================ */}
      {stage === "active" && activeQuestion && (
        <>
          <header className="shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2.5 py-1 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-extrabold shrink-0">
                {isKhmer ? `បន្ទប់ ${roomNumber} • ${seatNumber}` : `Room ${roomNumber} • ${seatNumber}`}
              </span>
              <span className="text-xs font-bold truncate hidden md:inline text-slate-700 dark:text-slate-200">
                {isKhmer ? paper.originalTitleKh : paper.titleEn}
              </span>
              {lastSavedLabel && (
                <span className="hidden lg:inline text-[11px] text-slate-400 font-medium">
                  {isKhmer ? `រក្សាទុក ${lastSavedLabel}` : `Saved ${lastSavedLabel}`}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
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
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-extrabold text-sm border ${
                  secondsRemaining <= 300
                    ? "bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-800 animate-pulse"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-slate-200 dark:border-slate-700"
                }`}
              >
                <Clock className="w-4 h-4" />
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
                className="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-extrabold border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 transition cursor-pointer"
              >
                {isKhmer ? "បញ្ជូនកិច្ចការ" : "Submit"}
              </button>
            </div>
          </header>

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

          {/* Question Palette Strip */}
          <div className="shrink-0 bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 py-2 flex items-center justify-between gap-3 overflow-x-auto">
            <div className="flex items-center gap-1.5">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const answered = isQuestionAnswered(idx);
                const isFlagged = Boolean(flagged[idx]);
                return (
                  <button
                    key={q.questionNumber}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`min-w-[36px] h-9 px-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer relative ${
                      isCurrent
                        ? "border-emerald-600 bg-[#059669] text-white"
                        : answered
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    {isKhmer ? `លំហាត់ ${q.questionNumber}` : `Q${q.questionNumber}`}
                    {isFlagged && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 border border-white dark:border-slate-900" />
                    )}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-bold text-slate-500 shrink-0">
              {answeredCount}/{questions.length} {isKhmer ? "បានឆ្លើយ" : "answered"}
            </span>
          </div>

          {/* Split-Screen Exam Desk: Left = Official Exam Sheet, Right = Student Workspace */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-5">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-5 h-full">
              {/* LEFT PANE: Official Exam Paper */}
              <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 flex flex-col justify-between shadow-2xs">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">
                        <FileText className="w-3.5 h-3.5 text-emerald-600" />
                        {isKhmer
                          ? `លំហាត់ទី ${activeQuestion.questionNumber}`
                          : `Question ${activeQuestion.questionNumber}`}
                      </span>
                      {activeQuestion.points && (
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          ({activeQuestion.points} {isKhmer ? "ពិន្ទុ" : "pts"})
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-slate-400">
                        {formatClock(questionSeconds[currentIndex] || 0)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        void triggerHapticSelection();
                        setFlagged((prev) => ({
                          ...prev,
                          [currentIndex]: !prev[currentIndex],
                        }));
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        flagged[currentIndex]
                          ? "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700"
                          : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      {isKhmer ? "សម្គាល់ទុក" : "Flag"}
                    </button>
                  </div>

                  {activeQuestion.titleKm && (
                    <h3 className="text-base sm:text-lg font-bold leading-relaxed">
                      {activeQuestion.titleKm}
                    </h3>
                  )}

                  <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none leading-relaxed">
                    <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>
                      {activeQuestion.problemTextKm || activeQuestion.problemTextEn}
                    </ReactMarkdown>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-5 mt-5 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs font-bold disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {isKhmer ? "លំហាត់មុន" : "Previous"}
                  </button>
                  <button
                    type="button"
                    disabled={currentIndex >= questions.length - 1}
                    onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    {isKhmer ? "លំហាត់បន្ទាប់" : "Next"}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </section>

              {/* RIGHT PANE: Realistic Student Answer Workspace */}
              <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 flex flex-col gap-4 shadow-2xs">
                {/* Workspace Mode Tabs: Final Answers | Photo of Paper Work | Scratchpad */}
                <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setAnswerTab("structured")}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                      answerTab === "structured"
                        ? "bg-white dark:bg-slate-900 text-[#059669] shadow-2xs"
                        : "text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {isKhmer ? "ចម្លើយតាមផ្នែក" : "Final Answers"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnswerTab("photo")}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                      answerTab === "photo"
                        ? "bg-white dark:bg-slate-900 text-[#059669] shadow-2xs"
                        : "text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>
                      {isKhmer ? "រូបកិច្ចការដៃ" : "Paper Photo"}
                      {(photoAnswers[currentIndex]?.length || 0) > 0 &&
                        ` (${photoAnswers[currentIndex].length})`}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnswerTab("scratchpad")}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                      answerTab === "scratchpad"
                        ? "bg-white dark:bg-slate-900 text-[#059669] shadow-2xs"
                        : "text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>{isKhmer ? "ក្រដាសព្រាង" : "Scratchpad"}</span>
                  </button>
                </div>

                {/* TAB 1: STRUCTURED SUB-PART FINAL ANSWERS + NOTES */}
                {answerTab === "structured" && (
                  <div className="space-y-4 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {MATH_SYMBOLS.map((sym) => (
                        <button
                          key={sym}
                          type="button"
                          onClick={() => insertSymbol(sym)}
                          className="min-w-[30px] h-7 px-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-[#059669] border border-slate-200 dark:border-slate-700 text-xs font-bold transition cursor-pointer"
                        >
                          {sym}
                        </button>
                      ))}
                    </div>

                    {activeSubParts.length > 0 && (
                      <div className="space-y-2.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          {isKhmer
                            ? "បំពេញចម្លើយចុងក្រោយតាមផ្នែក (ដោះស្រាយលើក្រដាស រួចវាយលទ្ធផល)"
                            : "Enter final answers per sub-part (solve on paper, record results here)"}
                        </div>
                        {activeSubParts.map((part) => (
                          <div key={part.label} className="flex items-center gap-2.5">
                            <span className="w-8 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[#059669] font-extrabold text-xs flex items-center justify-center shrink-0">
                              {part.label}.
                            </span>
                            <input
                              type="text"
                              value={subAnswers[currentIndex]?.[part.label] || ""}
                              onFocus={() => setFocusedSubLabel(part.label)}
                              onChange={(e) =>
                                setSubAnswers((prev) => ({
                                  ...prev,
                                  [currentIndex]: {
                                    ...(prev[currentIndex] || {}),
                                    [part.label]: e.target.value,
                                  },
                                }))
                              }
                              placeholder={
                                isKhmer
                                  ? `ចម្លើយផ្នែក ${part.label}...`
                                  : `Final result for (${part.label})...`
                              }
                              className="flex-1 h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex-1 flex flex-col space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {isKhmer
                          ? "កំណត់ត្រា ឬជំហានសង្ខេប (ស្រេចចិត្ត)"
                          : "Working Notes / Summary Steps (Optional)"}
                      </label>
                      <textarea
                        rows={activeSubParts.length > 0 ? 4 : 8}
                        value={answers[currentIndex] || ""}
                        onFocus={() => setFocusedSubLabel(null)}
                        onChange={(e) =>
                          setAnswers((prev) => ({ ...prev, [currentIndex]: e.target.value }))
                        }
                        placeholder={
                          isKhmer
                            ? "សរសេរជំហានសង្ខេប ឬប្រើផ្ទាំង 'រូបកិច្ចការដៃ' ដើម្បីថតរូបក្រដាសដំណោះស្រាយ..."
                            : "Type brief working steps, or use the Paper Photo tab to snap your handwritten sheet..."
                        }
                        className="w-full flex-1 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3.5 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                )}

                {/* TAB 2: PHOTO UPLOAD OF HANDWRITTEN PAPER WORK */}
                {answerTab === "photo" && (
                  <div className="space-y-4 flex-1 flex flex-col">
                    <div className="p-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-center space-y-3">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-[#059669] mx-auto flex items-center justify-center">
                        <Camera className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-bold">
                          {isKhmer
                            ? "ដោះស្រាយលើក្រដាស រួចថតរូបកិច្ចការរបស់អ្នក"
                            : "Solve on Real Paper, Then Snap Your Solution"}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {isKhmer
                            ? "ដូចការប្រឡងបាក់ឌុបពិតប្រាកដ — បញ្ចូលរូបភាពដំណោះស្រាយសរសេរដៃសម្រាប់លំហាត់នេះ។"
                            : "Just like the real Bac II exam — attach photos of your handwritten derivation for this question."}
                        </p>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        capture="environment"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                      >
                        <Upload className="w-4 h-4" />
                        <span>
                          {isKhmer ? "ជ្រើសរើស ឬថតរូបកិច្ចការ" : "Upload / Take Photo"}
                        </span>
                      </button>
                    </div>

                    {(photoAnswers[currentIndex]?.length || 0) > 0 && (
                      <div className="grid grid-cols-2 gap-3">
                        {photoAnswers[currentIndex].map((src, pIdx) => (
                          <div
                            key={pIdx}
                            className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100"
                          >
                            <img
                              src={src}
                              alt={`Handwritten answer ${pIdx + 1}`}
                              className="w-full h-36 object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removePhoto(pIdx)}
                              aria-label="Remove photo"
                              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-rose-600 text-white flex items-center justify-center shadow cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 3: ROUGH SCRATCHPAD CANVAS */}
                {answerTab === "scratchpad" && (
                  <div className="space-y-2 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                      <span>{isKhmer ? "ក្រដាសព្រាង (Scratchpad)" : "Rough Work Canvas"}</span>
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
                      height={360}
                      onPointerDown={startDraw}
                      onPointerMove={moveDraw}
                      onPointerUp={endDraw}
                      onPointerLeave={endDraw}
                      className="w-full flex-1 min-h-[260px] bg-amber-50/30 rounded-2xl border border-slate-200 touch-none cursor-crosshair"
                    />
                  </div>
                )}
              </section>
            </div>
          </div>

          {isSubmitConfirmOpen && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-md w-full p-6 space-y-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base">
                      {isKhmer ? "បញ្ជូនកិច្ចការប្រឡង?" : "Submit Exam Paper?"}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {isKhmer
                        ? `អ្នកបានឆ្លើយ ${answeredCount}/${questions.length} សំណួរ`
                        : `You answered ${answeredCount} of ${questions.length} questions`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitConfirmOpen(false)}
                    className="px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {isKhmer ? "បន្តធ្វើទៀត" : "Keep Working"}
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmitExam}
                    className="px-5 py-2.5 rounded-2xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-extrabold border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 cursor-pointer"
                  >
                    {isKhmer ? "បញ្ជាក់ការបញ្ជូន" : "Confirm Submit"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* ================================================================ */}
      {/* STAGE 3: CAPABILITY & FOCUS INTEGRITY REPORT                     */}
      {/* ================================================================ */}
      {stage === "submitted" && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold text-emerald-600 uppercase">
                    {isKhmer
                      ? `លទ្ធផលបន្ទប់ប្រឡងទី ${roomNumber} • ${seatNumber}`
                      : `Room #${roomNumber} • ${seatNumber} Capability Report`}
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
                    {isKhmer ? "សំណួរបានឆ្លើយ" : "Answered"}
                  </div>
                  <div className="text-lg font-extrabold text-emerald-600">
                    {answeredCount}/{questions.length}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {isKhmer ? "ភាពស្មោះត្រង់ (Focus)" : "Focus Integrity"}
                  </div>
                  <div className="text-lg font-extrabold">{focusIntegrityPct}%</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {isKhmer ? "ពេលវេលាប្រើប្រាស់" : "Time Spent"}
                  </div>
                  <div className="text-lg font-extrabold font-mono">
                    {formatClock(timeSpentSeconds)}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {isKhmer ? "ល្បឿនមធ្យម/សំណួរ" : "Avg Pace / Item"}
                  </div>
                  <div className="text-lg font-extrabold font-mono">
                    {questions.length > 0
                      ? formatClock(Math.round(timeSpentSeconds / questions.length))
                      : "00:00"}
                  </div>
                </div>
              </div>
            </div>

            <ExamScoringRubric
              paper={paper}
              userAnswers={combinedAnswersForRubric}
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
