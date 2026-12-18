import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import {
  Clock,
  Pause,
  Play,
  Calculator,
  BookOpen,
  Edit3,
  Flag,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  X,
  RotateCcw,
  Eye,
  EyeOff,
  Save,
  Trash2,
  Maximize2,
  Minimize2,
} from "lucide-react";
import type { HistoricalExamPaper, ExamQuestion } from "@/types/exam";
import { ExamCalculatorModal } from "./exam-calculator-modal";
import { ExamScoringRubric } from "./exam-scoring-rubric";
import { ExamPrintView } from "./exam-print-view";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSelection, triggerHapticWarning } from "@/lib/native-mobile";

interface MockExamSimulatorProps {
  paper: HistoricalExamPaper;
  onClose: () => void;
}

export const MockExamSimulator: React.FC<MockExamSimulatorProps> = ({
  paper,
  onClose,
}) => {
  const questions: ExamQuestion[] = paper.questions || [];
  
  // Duration calculation
  const totalDurationMinutes =
    paper.durationMinutes ||
    (paper.subject === "mathematics" ? 150 : 90);
  const totalDurationSeconds = totalDurationMinutes * 60;

  // LocalStorage storage keys
  const storageKey = `sciencekh_mock_exam_${paper.id}`;

  // State
  const [secondsRemaining, setSecondsRemaining] = useState<number>(totalDurationSeconds);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isWarningActive, setIsWarningActive] = useState<boolean>(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>({});
  const [showLivePreview, setShowLivePreview] = useState<boolean>(false);
  const [lastSavedTime, setLastSavedTime] = useState<string>("");

  // Modals & Drawers
  const [isCalculatorOpen, setIsCalculatorOpen] = useState<boolean>(false);
  const [isFormulasOpen, setIsFormulasOpen] = useState<boolean>(false);
  const [isScratchpadOpen, setIsScratchpadOpen] = useState<boolean>(false);
  const [isSubmitConfirmOpen, setIsSubmitConfirmOpen] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isPrintOpen, setIsPrintOpen] = useState<boolean>(false);

  // Scratchpad Canvas Ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawing = useRef<boolean>(false);

  // Load saved draft on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.answers) setAnswers(parsed.answers);
        if (parsed.flagged) setFlaggedQuestions(parsed.flagged);
        if (parsed.secondsRemaining && parsed.secondsRemaining > 0) {
          setSecondsRemaining(parsed.secondsRemaining);
        }
      }
    } catch {}
  }, [storageKey]);

  // Save to localStorage on answer change
  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          answers,
          flagged: flaggedQuestions,
          secondsRemaining,
          updatedAt: new Date().toISOString(),
        })
      );
      const now = new Date();
      setLastSavedTime(
        `${now.getHours().toString().padStart(2, "0")}:${now
          .getMinutes()
          .toString()
          .padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}`
      );
    } catch {}
  }, [answers, flaggedQuestions, secondsRemaining, storageKey]);

  // Timer Tick
  useEffect(() => {
    if (isPaused || isSubmitted || secondsRemaining <= 0) return;

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleAutoSubmit();
          return 0;
        }
        // 10 minutes warning (600s)
        if (prev === 600) {
          try {
            sounds.playHeartLost();
            triggerHapticWarning();
          } catch {}
          setIsWarningActive(true);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused, isSubmitted, secondsRemaining]);

  const handleAutoSubmit = () => {
    try {
      sounds.playWrong();
      triggerHapticWarning();
    } catch {}
    setIsSubmitted(true);
  };

  const handleManualSubmit = () => {
    sounds.playVictory();
    triggerHapticSelection();
    setIsSubmitConfirmOpen(false);
    setIsSubmitted(true);
  };

  const handleRetake = () => {
    sounds.playPop();
    setSecondsRemaining(totalDurationSeconds);
    setAnswers({});
    setFlaggedQuestions({});
    setIsSubmitted(false);
    try {
      localStorage.removeItem(storageKey);
    } catch {}
  };

  const formatTimer = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, "0")}:${mins
        .toString()
        .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const currentQ = questions[currentQuestionIndex];
  const answeredCount = Object.values(answers).filter(
    (a) => a && a.trim().length > 0
  ).length;
  const unansweredCount = questions.length - answeredCount;
  const flaggedCount = Object.values(flaggedQuestions).filter(Boolean).length;
  const timerPercentage = (secondsRemaining / totalDurationSeconds) * 100;
  const isUrgent = secondsRemaining < 600; // less than 10 mins

  // Scratchpad drawing logic
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    isDrawing.current = true;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    ctx.strokeStyle = "#059669";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  // If already submitted, show the official scoring rubric view
  if (isSubmitted) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm p-3 sm:p-6 flex items-start justify-center">
        <div className="w-full max-w-5xl bg-slate-50 rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-4">
          <ExamScoringRubric
            paper={paper}
            userAnswers={answers}
            timeSpentSeconds={totalDurationSeconds - secondsRemaining}
            onRetake={handleRetake}
            onPrint={() => setIsPrintOpen(true)}
            onExit={onClose}
          />
        </div>
        {isPrintOpen && (
          <ExamPrintView paper={paper} onClose={() => setIsPrintOpen(false)} />
        )}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/70 backdrop-blur-md flex flex-col">
      {/* Top Navbar */}
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between shrink-0 shadow-sm z-20">
        {/* Left: Exam title & badge */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm">
            {paper.subject.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-slate-800 line-clamp-1">
              {paper.originalTitleKh || "វិញ្ញាសាប្រឡងបាក់ឌុប"}
            </h2>
            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
              <span>សម័យប្រឡង៖ {paper.examinationYear || "ថ្នាក់ជាតិ"}</span>
              <span>•</span>
              <span>ពិន្ទុពេញ៖ {paper.totalMarks || (paper.subject === "mathematics" ? 125 : 75)}</span>
            </div>
          </div>
        </div>

        {/* Center: Countdown Timer */}
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-2xl border transition-all ${
              isUrgent
                ? "bg-rose-50 border-rose-300 text-rose-700 animate-pulse shadow-sm"
                : "bg-slate-100 border-slate-200 text-slate-800"
            }`}
          >
            <Clock className={`w-4 h-4 ${isUrgent ? "text-rose-600" : "text-emerald-600"}`} />
            <span className="font-mono text-base sm:text-lg font-black tracking-wider">
              {formatTimer(secondsRemaining)}
            </span>
          </div>

          <button
            onClick={() => {
              sounds.playPop();
              setIsPaused(!isPaused);
            }}
            title={isPaused ? "បន្តការប្រឡង" : "ផ្អាកបណ្ដោះអាសន្ន"}
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
          >
            {isPaused ? <Play className="w-4 h-4 fill-current text-emerald-600" /> : <Pause className="w-4 h-4" />}
          </button>
        </div>

        {/* Right: Quick Tools & Finish CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => {
              sounds.playPop();
              setIsCalculatorOpen(true);
            }}
            title="ម៉ាស៊ីនគិតលេខ (Calculator)"
            className="p-2 sm:px-3 sm:py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
          >
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span className="hidden sm:inline">ម៉ាស៊ីនគិតលេខ</span>
          </button>

          <button
            onClick={() => {
              sounds.playPop();
              setIsFormulasOpen(true);
            }}
            title="រូបមន្តគន្លឹះ (Formulas)"
            className="p-2 sm:px-3 sm:py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
          >
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span className="hidden sm:inline">រូបមន្ត</span>
          </button>

          <button
            onClick={() => {
              sounds.playPop();
              setIsScratchpadOpen(true);
            }}
            title="ក្រដាសព្រាង (Scratchpad)"
            className="p-2 sm:px-3 sm:py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
          >
            <Edit3 className="w-4 h-4 text-amber-600" />
            <span className="hidden sm:inline">ក្រដាសព្រាង</span>
          </button>

          <button
            onClick={() => {
              sounds.playPop();
              setIsSubmitConfirmOpen(true);
            }}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 flex items-center gap-1.5 transition"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>បញ្ចប់ការប្រឡង</span>
          </button>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Split Layout: Left Questions Navigation Sidebar + Right Problem Solver */}
      <div className="flex-1 flex overflow-hidden bg-slate-100">
        {/* Left Sidebar: Question Navigation Grid */}
        <aside className="w-64 sm:w-72 bg-white border-r border-slate-200 p-4 flex flex-col shrink-0 overflow-y-auto hidden md:flex">
          <div className="text-xs font-bold text-slate-600 mb-3 flex items-center justify-between">
            <span>សំណួរទាំងអស់ ({questions.length})</span>
            <span className="text-[11px] text-emerald-600 font-semibold">
              ឆ្លើយបាន {answeredCount}/{questions.length}
            </span>
          </div>

          {/* Question Pills Grid */}
          <div className="grid grid-cols-4 gap-2 mb-6">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentQuestionIndex;
              const hasAnswer = answers[q.questionNumber]?.trim().length > 0;
              const isFlagged = !!flaggedQuestions[q.questionNumber];

              return (
                <button
                  key={q.questionNumber || idx}
                  onClick={() => {
                    sounds.playPop();
                    setCurrentQuestionIndex(idx);
                  }}
                  className={`relative h-11 rounded-xl text-xs font-bold flex flex-col items-center justify-center border transition-all ${
                    isCurrent
                      ? "ring-2 ring-emerald-500 border-emerald-500 bg-emerald-50 text-emerald-900 font-black shadow-sm"
                      : hasAnswer
                      ? "bg-emerald-500 text-white border-emerald-600 shadow-sm"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span>Q{q.questionNumber}</span>
                  {isFlagged && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full ring-2 ring-white" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-auto pt-4 border-t border-slate-100 space-y-2 text-[11px] text-slate-500 font-semibold">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-emerald-500" />
              <span>បានឆ្លើយរួច ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-slate-200" />
              <span>មិនទាន់ឆ្លើយ ({unansweredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-amber-500" />
              <span>បានចំណាំទុកត្រួតពិនិត្យ ({flaggedCount})</span>
            </div>
            {lastSavedTime && (
              <div className="pt-2 text-[10px] text-slate-400 flex items-center gap-1">
                <Save className="w-3 h-3" />
                រក្សាទុកដោយស្វ័យប្រវត្តិ: {lastSavedTime}
              </div>
            )}
          </div>
        </aside>

        {/* Right Active Question & Solution Workspace */}
        <main className="flex-1 flex flex-col overflow-y-auto bg-slate-50 p-4 sm:p-6 lg:p-8">
          {currentQ ? (
            <div className="max-w-4xl mx-auto w-full space-y-6">
              {/* Question Header & Controls */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-emerald-600 text-white font-extrabold text-sm flex items-center justify-center font-mono">
                      {currentQ.questionNumber}
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {currentQ.titleKm || `សំណួរទី ${currentQ.questionNumber}`}
                      </h3>
                      <p className="text-xs text-slate-500 font-semibold">
                        ពិន្ទុពេញ: {currentQ.points || 15} ពិន្ទុ
                      </p>
                    </div>
                  </div>

                  {/* Flag toggle */}
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setFlaggedQuestions((prev) => ({
                        ...prev,
                        [currentQ.questionNumber]: !prev[currentQ.questionNumber],
                      }));
                    }}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition ${
                      flaggedQuestions[currentQ.questionNumber]
                        ? "bg-amber-50 text-amber-700 border-amber-300"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <Flag className={`w-3.5 h-3.5 ${flaggedQuestions[currentQ.questionNumber] ? "fill-current" : ""}`} />
                    <span>{flaggedQuestions[currentQ.questionNumber] ? "បានចំណាំទុក" : "ចំណាំទុកត្រួតពិនិត្យ"}</span>
                  </button>
                </div>

                {/* Problem Statement */}
                <div className="prose prose-slate max-w-none text-slate-800 text-sm leading-relaxed font-sans">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm, remarkMath]}
                    rehypePlugins={[rehypeKatex]}
                  >
                    {currentQ.problemTextKm || ""}
                  </ReactMarkdown>
                </div>
              </div>

              {/* Student Answer Box */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-slate-700 flex items-center gap-2">
                    <Edit3 className="w-4 h-4 text-emerald-600" />
                    <span>ចម្លើយនិងដំណោះស្រាយរបស់ប្អូន (Student Solution)</span>
                  </div>

                  <button
                    onClick={() => setShowLivePreview(!showLivePreview)}
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200"
                  >
                    {showLivePreview ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" /> លាក់ Preview
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" /> មើលទម្រង់គណិតវិទ្យា Live Preview
                      </>
                    )}
                  </button>
                </div>

                {/* Textarea */}
                <textarea
                  rows={8}
                  value={answers[currentQ.questionNumber] || ""}
                  onChange={(e) =>
                    setAnswers((prev) => ({
                      ...prev,
                      [currentQ.questionNumber]: e.target.value,
                    }))
                  }
                  placeholder="សរសេរចម្លើយ ការគណនា និងដំណោះស្រាយនៅទីនេះ... ប្អូនអាចប្រើរូបមន្តគណិតវិទ្យាដូចជា $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$"
                  className="w-full p-4 rounded-2xl border border-slate-200 text-slate-800 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 leading-relaxed transition"
                />

                {/* Live Markdown & Math Preview */}
                {showLivePreview && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      ទម្រង់បង្ហាញចុងក្រោយ (Live Rendered Preview):
                    </div>
                    <div className="text-sm text-slate-800 font-sans leading-relaxed prose prose-sm max-w-none">
                      {answers[currentQ.questionNumber]?.trim() ? (
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm, remarkMath]}
                          rehypePlugins={[rehypeKatex]}
                        >
                          {answers[currentQ.questionNumber]}
                        </ReactMarkdown>
                      ) : (
                        <span className="text-slate-400 italic">មិនទាន់មានចម្លើយសរសេរនៅឡើយទេ</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Pagination Controls */}
              <div className="flex items-center justify-between pt-2">
                <button
                  disabled={currentQuestionIndex === 0}
                  onClick={() => {
                    sounds.playPop();
                    setCurrentQuestionIndex((prev) => Math.max(0, prev - 1));
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5 shadow-sm transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  សំណួរមុន
                </button>

                <div className="text-xs font-semibold text-slate-500">
                  {currentQuestionIndex + 1} / {questions.length}
                </div>

                <button
                  disabled={currentQuestionIndex === questions.length - 1}
                  onClick={() => {
                    sounds.playPop();
                    setCurrentQuestionIndex((prev) =>
                      Math.min(questions.length - 1, prev + 1)
                    );
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5 shadow-sm transition"
                >
                  សំណួរបន្ទាប់
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500">មិនមានសំណួរទេ</div>
          )}
        </main>
      </div>

      {/* Paused Overlay Modal */}
      {isPaused && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center space-y-4 shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 mx-auto flex items-center justify-center">
              <Pause className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-800">
              ការប្រឡងត្រូវបានផ្អាកបណ្ដោះអាសន្ន
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              ពេលវេលាប្រឡងត្រូវបានបញ្ឈប់។ សូមចុច &quot;បន្តការប្រឡង&quot; នៅពេលប្អូនរួចរាល់ដើម្បីចូលទៅកាន់វិញ្ញាសាវិញ។
            </p>
            <button
              onClick={() => {
                sounds.playPop();
                setIsPaused(false);
              }}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 transition"
            >
              បន្តការប្រឡងឥឡូវនេះ
            </button>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {isSubmitConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  បញ្ជាក់ការប្រគល់វិញ្ញាសាប្រឡង?
                </h3>
                <p className="text-xs text-slate-500">
                  MoEYS Official Examination Submission
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between text-slate-700">
                <span>សំណួរឆ្លើយរួច៖</span>
                <span className="font-bold text-emerald-600">{answeredCount} សំណួរ</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>សំណួរមិនទាន់ឆ្លើយ៖</span>
                <span className="font-bold text-rose-500">{unansweredCount} សំណួរ</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>សំណួរចំណាំទុក៖</span>
                <span className="font-bold text-amber-500">{flaggedCount} សំណួរ</span>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
                <span>ប្អូននៅសល់ {unansweredCount} សំណួរមិនទាន់បានឆ្លើយនៅឡើយទេ។ តើប្អូនពិតជាចង់ប្រគល់មែនទេ?</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setIsSubmitConfirmOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition"
              >
                ត្រឡប់ទៅធ្វើបន្ត
              </button>
              <button
                onClick={handleManualSubmit}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 transition"
              >
                ប្រគល់វិញ្ញាសាឥឡូវនេះ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Formula Sheet Drawer / Modal */}
      {isFormulasOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-extrabold text-slate-800">
                  តារាងរូបមន្តគន្លឹះ (Formula Sheet)
                </h3>
              </div>
              <button
                onClick={() => setIsFormulasOpen(false)}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {paper.essentialFormulaSheet && paper.essentialFormulaSheet.length > 0 ? (
                paper.essentialFormulaSheet.map((item, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 leading-relaxed font-sans space-y-1"
                  >
                    <div className="font-bold text-slate-700 flex justify-between">
                      <span>{item.nameKm}</span>
                      <span className="text-slate-400 font-normal">{item.nameEn}</span>
                    </div>
                    <div className="font-mono bg-white p-2 rounded-lg border border-slate-100 text-slate-900">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm, remarkMath]}
                        rehypePlugins={[rehypeKatex]}
                      >
                        {item.formula}
                      </ReactMarkdown>
                    </div>
                    {item.noteKm && (
                      <p className="text-[11px] text-slate-500 italic">{item.noteKm}</p>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-500 text-center py-6">
                  មិនមានតារាងរូបមន្តបន្ថែមសម្រាប់វិញ្ញាសានេះទេ
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Scratchpad Canvas Modal */}
      {isScratchpadOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-3xl p-4 sm:p-6 max-w-2xl w-full flex flex-col shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-600" />
                <h3 className="text-sm font-extrabold text-slate-800">
                  ក្រដាសព្រាងគូរគំនូសបំព្រួញ (Scratchpad)
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={clearCanvas}
                  className="px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg border border-rose-200 flex items-center gap-1 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" /> សម្អាត
                </button>
                <button
                  onClick={() => setIsScratchpadOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="mt-3 bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden touch-none">
              <canvas
                ref={canvasRef}
                width={600}
                height={400}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="w-full h-[320px] sm:h-[400px] cursor-crosshair bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* Calculator Modal */}
      <ExamCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />
    </div>
  );
};
