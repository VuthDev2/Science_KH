import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import {
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Printer,
  ChevronDown,
  ChevronUp,
  FileText,
  Clock,
  Sparkles,
  ArrowLeft,
  Check,
} from "lucide-react";
import type { HistoricalExamPaper } from "@/types/exam";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSelection } from "@/lib/native-mobile";

interface ExamScoringRubricProps {
  paper: HistoricalExamPaper;
  userAnswers: Record<number, string>;
  timeSpentSeconds: number;
  onRetake: () => void;
  onPrint: () => void;
  onExit: () => void;
}

export const ExamScoringRubric: React.FC<ExamScoringRubricProps> = ({
  paper,
  userAnswers,
  timeSpentSeconds,
  onRetake,
  onPrint,
  onExit,
}) => {
  // Store awarded points per question number
  const questions = paper.questions || [];
  const defaultTotalMarks = paper.totalMarks || (paper.subject === "mathematics" ? 125 : 75);

  // Initialize scores per question based on max points
  const [awardedScores, setAwardedScores] = useState<Record<number, number>>(() => {
    const initial: Record<number, number> = {};
    questions.forEach((q) => {
      // Default initial score: if answer is filled, assign 0 so user reviews criteria
      initial[q.questionNumber] = 0;
    });
    return initial;
  });

  // Track checked criteria items: Record<`${qNum}_${criterionIdx}`, boolean>
  const [checkedCriteria, setCheckedCriteria] = useState<Record<string, boolean>>({});
  const [expandedSolutions, setExpandedSolutions] = useState<Record<number, boolean>>(() => {
    const init: Record<number, boolean> = {};
    questions.forEach((q) => {
      init[q.questionNumber] = true;
    });
    return init;
  });

  const totalPossiblePoints = questions.reduce(
    (acc, q) => acc + (q.points || 0),
    0
  ) || defaultTotalMarks;

  const totalEarnedPoints = Object.values(awardedScores).reduce(
    (acc, val) => acc + (val || 0),
    0
  );

  const percentage = Math.round((totalEarnedPoints / totalPossiblePoints) * 100);

  // Bac II Official Grade calculation
  const getBacIIGrade = (pct: number) => {
    if (pct >= 90) return { grade: "A", labelKm: "និទ្ទេស A (ល្អប្រសើរ)", color: "text-emerald-700 bg-emerald-50 border-emerald-300" };
    if (pct >= 80) return { grade: "B", labelKm: "និទ្ទេស B (ល្អណាស់)", color: "text-blue-700 bg-blue-50 border-blue-300" };
    if (pct >= 70) return { grade: "C", labelKm: "និទ្ទេស C (ល្អ)", color: "text-cyan-700 bg-cyan-50 border-cyan-300" };
    if (pct >= 60) return { grade: "D", labelKm: "និទ្ទេស D (ល្អបង្គួរ)", color: "text-amber-700 bg-amber-50 border-amber-300" };
    if (pct >= 50) return { grade: "E", labelKm: "និទ្ទេស E (មធ្យម - ជាប់)", color: "text-orange-700 bg-orange-50 border-orange-300" };
    return { grade: "F", labelKm: "និទ្ទេស F (ធ្លាក់)", color: "text-rose-700 bg-rose-50 border-rose-300" };
  };

  const gradeInfo = getBacIIGrade(percentage);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins} នាទី ${remSecs < 10 ? "0" : ""}${remSecs} វិនាទី`;
  };

  const handleScoreChange = (qNum: number, newScore: number, maxScore: number) => {
    const clamped = Math.max(0, Math.min(maxScore, newScore));
    setAwardedScores((prev) => ({
      ...prev,
      [qNum]: clamped,
    }));
  };

  const toggleCriterion = (qNum: number, criterionIdx: number, criteriaCount: number, qMaxPoints: number) => {
    sounds.playPop();
    triggerHapticSelection();
    const key = `${qNum}_${criterionIdx}`;
    const nextState = !checkedCriteria[key];

    setCheckedCriteria((prev) => ({
      ...prev,
      [key]: nextState,
    }));

    // Auto-calculate question score based on ratio of checked criteria
    let currentCheckedCount = 0;
    for (let i = 0; i < criteriaCount; i++) {
      const isChecked = i === criterionIdx ? nextState : !!checkedCriteria[`${qNum}_${i}`];
      if (isChecked) currentCheckedCount++;
    }

    const calculatedPoints = criteriaCount > 0
      ? Math.round((currentCheckedCount / criteriaCount) * qMaxPoints * 10) / 10
      : nextState ? qMaxPoints : 0;

    setAwardedScores((prev) => ({
      ...prev,
      [qNum]: calculatedPoints,
    }));
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Grade Result Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="text-center md:text-left space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              <Award className="w-4 h-4" />
              លទ្ធផលវាយតម្លៃតាមអត្រាកំណែផ្លូវការ MoEYS
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {paper.originalTitleKh || "វិញ្ញាសាប្រឡងបាក់ឌុប"} ({paper.examinationYear || "ថ្នាក់ជាតិ"})
            </h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-slate-400" />
                រយៈពេលប្រើប្រាស់: {formatTime(timeSpentSeconds)}
              </span>
              <span>•</span>
              <span>មុខវិជ្ជា: {paper.subject}</span>
              <span>•</span>
              <span>កម្រិត: ថ្នាក់ទី {paper.grade || 12}</span>
            </div>
          </div>

          {/* Big Grade Badge */}
          <div className="flex items-center gap-5">
            <div className="text-right">
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">
                {totalEarnedPoints} <span className="text-lg text-slate-400">/ {totalPossiblePoints}</span>
              </div>
              <div className="text-xs font-bold text-slate-500">
                ពិន្ទុសរុប ({percentage}%)
              </div>
            </div>
            <div
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border-2 flex flex-col items-center justify-center shadow-lg ${gradeInfo.color}`}
            >
              <span className="text-3xl sm:text-4xl font-black font-mono">
                {gradeInfo.grade}
              </span>
              <span className="text-[10px] font-bold text-center px-1 leading-tight">
                {gradeInfo.labelKm.split(" ")[0]}
              </span>
            </div>
          </div>
        </div>

        {/* Grade Scale Guidance */}
        <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {[
            { grade: "A", range: "90% - 100%", label: "និទ្ទេស A (ល្អប្រសើរ)" },
            { grade: "B", range: "80% - 89%", label: "និទ្ទេស B (ល្អណាស់)" },
            { grade: "C", range: "70% - 79%", label: "និទ្ទេស C (ល្អ)" },
            { grade: "D", range: "60% - 69%", label: "និទ្ទេស D (ល្អបង្គួរ)" },
            { grade: "E", range: "50% - 59%", label: "និទ្ទេស E (មធ្យម)" },
            { grade: "F", range: "< 50%", label: "និទ្ទេស F (ធ្លាក់)" },
          ].map((item) => (
            <div
              key={item.grade}
              className={`p-2.5 rounded-2xl border text-center transition-all ${
                gradeInfo.grade === item.grade
                  ? "border-emerald-500 bg-emerald-50 shadow-sm ring-2 ring-emerald-500/20"
                  : "border-slate-100 bg-slate-50 text-slate-400"
              }`}
            >
              <div className="text-base font-black font-mono text-slate-800">
                {item.grade}
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                {item.range}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-slate-100">
          <button
            onClick={onExit}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center gap-2 active:scale-95 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            ត្រឡប់ទៅបណ្ណាសារ
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={onPrint}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 shadow-sm flex items-center gap-2 active:scale-95 transition"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              បោះពុម្ព A4
            </button>
            <button
              onClick={onRetake}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 flex items-center gap-2 transition"
            >
              <RotateCcw className="w-4 h-4" />
              ធ្វើវិញ្ញាសាសាកល្បងម្ដងទៀត
            </button>
          </div>
        </div>
      </div>

      {/* Questions Breakdown */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            អត្រាកំណែនិងលក្ខណៈវិនិច្ឆ័យផ្ដល់ពិន្ទុតាមសំណួរនីមួយៗ
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            {questions.length} សំណួរ
          </span>
        </div>

        {questions.map((q, idx) => {
          const qPoints = q.points || 15;
          const userAns = userAnswers[q.questionNumber] || "";
          const isExpanded = !!expandedSolutions[q.questionNumber];
          const criteria = q.scoringCriteriaKm || [];
          const currentScore = awardedScores[q.questionNumber] || 0;

          return (
            <div
              key={q.questionNumber || idx}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Question Header Bar */}
              <div className="p-5 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-bold text-sm flex items-center justify-center font-mono">
                    {q.questionNumber}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">
                      {q.titleKm || `សំណួរទី ${q.questionNumber}`}
                    </h3>
                    <p className="text-xs text-slate-500">
                      ពិន្ទុអតិបរមា: {qPoints} ពិន្ទុ
                    </p>
                  </div>
                </div>

                {/* Score Stepper / Direct Input */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600">ពិន្ទុទទួលបាន:</span>
                  <div className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-xl border border-slate-200 shadow-sm">
                    <button
                      onClick={() => handleScoreChange(q.questionNumber, currentScore - 0.5, qPoints)}
                      className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 flex items-center justify-center text-xs"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max={qPoints}
                      value={currentScore}
                      onChange={(e) => handleScoreChange(q.questionNumber, parseFloat(e.target.value) || 0, qPoints)}
                      className="w-12 text-center font-mono font-bold text-emerald-700 text-sm focus:outline-none"
                    />
                    <button
                      onClick={() => handleScoreChange(q.questionNumber, currentScore + 0.5, qPoints)}
                      className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 flex items-center justify-center text-xs"
                    >
                      +
                    </button>
                    <span className="text-xs font-semibold text-slate-400">/ {qPoints}</span>
                  </div>
                </div>
              </div>

              {/* Problem Text */}
              <div className="p-5 border-b border-slate-100 bg-white">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  ប្រធានលំហាត់
                </div>
                <div className="prose prose-slate max-w-none text-slate-800 text-sm leading-relaxed font-sans">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm, remarkMath]}
                    rehypePlugins={[rehypeKatex]}
                  >
                    {q.problemTextKm || ""}
                  </ReactMarkdown>
                </div>
              </div>

              {/* Side-by-Side: Student Answer vs Official Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                {/* Student's Draft Answer */}
                <div className="p-5 bg-slate-50/50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-blue-500" />
                      ចម្លើយដែលប្អូនបានសរសេរ (Student Draft)
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {userAns.trim().length > 0 ? `${userAns.trim().length} តួអក្សរ` : "មិនបានឆ្លើយ"}
                    </span>
                  </div>

                  {userAns.trim().length > 0 ? (
                    <div className="p-4 bg-white rounded-2xl border border-slate-200 text-slate-800 text-sm font-sans leading-relaxed whitespace-pre-wrap min-h-[120px]">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm, remarkMath]}
                        rehypePlugins={[rehypeKatex]}
                      >
                        {userAns}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <div className="p-6 bg-rose-50/50 border border-rose-100 rounded-2xl text-center text-rose-500 text-xs font-semibold">
                      ប្អូនមិនបានសរសេរចម្លើយលើសំណួរនេះទេក្នុងអំឡុងពេលប្រឡង
                    </div>
                  )}
                </div>

                {/* MoEYS Official Solution */}
                <div className="p-5 bg-emerald-50/20">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      ដំណោះស្រាយផ្លូវការ MoEYS Official Solution
                    </span>
                    <button
                      onClick={() =>
                        setExpandedSolutions((prev) => ({
                          ...prev,
                          [q.questionNumber]: !prev[q.questionNumber],
                        }))
                      }
                      className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold flex items-center gap-1"
                    >
                      {isExpanded ? (
                        <>
                          បង្រួម <ChevronUp className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          ពង្រីក <ChevronDown className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="p-4 bg-white rounded-2xl border border-emerald-200/80 text-slate-900 text-sm leading-relaxed prose prose-emerald max-w-none">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm, remarkMath]}
                        rehypePlugins={[rehypeKatex]}
                      >
                        {q.officialSolutionKm || "ដំណោះស្រាយកំពុងត្រូវបានធ្វើបច្ចុប្បន្នភាព..."}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>

              {/* Step-by-Step Scoring Criteria Checklist */}
              {criteria.length > 0 && (
                <div className="p-5 bg-slate-50 border-t border-slate-100">
                  <div className="text-xs font-bold text-slate-700 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    លក្ខណៈវិនិច្ឆ័យផ្ដល់ពិន្ទុតាមដំណាក់កាល (MoEYS Partial Credit Rubric)
                  </div>
                  <div className="space-y-2">
                    {criteria.map((criterion, cIdx) => {
                      const key = `${q.questionNumber}_${cIdx}`;
                      const isChecked = !!checkedCriteria[key];
                      return (
                        <label
                          key={cIdx}
                          onClick={() => toggleCriterion(q.questionNumber, cIdx, criteria.length, qPoints)}
                          className={`flex items-start gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                            isChecked
                              ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                              : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border transition-colors ${
                              isChecked
                                ? "bg-emerald-600 border-emerald-600 text-white"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className="flex-1 font-medium leading-relaxed">
                            {criterion}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
