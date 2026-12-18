import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { Printer, X, FileText, CheckCircle2 } from "lucide-react";
import type { HistoricalExamPaper } from "@/types/exam";

interface ExamPrintViewProps {
  paper: HistoricalExamPaper;
  onClose: () => void;
}

export const ExamPrintView: React.FC<ExamPrintViewProps> = ({ paper, onClose }) => {
  const [includeSolutions, setIncludeSolutions] = useState<boolean>(false);
  const questions = paper.questions || [];

  const handlePrint = () => {
    window.print();
  };

  const subjectNamesKm: Record<string, string> = {
    mathematics: "គណិតវិទ្យា",
    physics: "រូបវិទ្យា",
    chemistry: "គីមីវិទ្យា",
    biology: "ជីវវិទ្យា",
    earth: "ផែនដីនិងបរិស្ថានវិទ្យា",
    khmer: "អក្សរសាស្ត្រខ្មែរ",
    english: "ភាសាអង់គ្លេស",
    history: "ប្រវត្តិវិទ្យា",
    geography: "ភូមិវិទ្យា",
    moral_civics: "សីលធម៌-ពលរដ្ឋវិជ្ជា",
    french: "ភាសាបារាំង",
  };

  const subjectKm = subjectNamesKm[paper.subject] || paper.subject;
  const examDuration = paper.durationMinutes || (paper.subject === "mathematics" ? 150 : 90);
  const totalScore = paper.totalMarks || (paper.subject === "mathematics" ? 125 : 75);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm print:bg-white print:p-0 print:static print:overflow-visible">
      {/* Control Bar (hidden in print) */}
      <div className="no-print sticky top-0 z-20 bg-white border-b border-slate-200 px-4 py-3 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <Printer className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              ទម្រង់បោះពុម្ព A4 វិញ្ញាសា MoEYS Official
            </h3>
            <p className="text-[11px] text-slate-500">
              សមស្របសម្រាប់ម៉ាស៊ីនបោះពុម្ព A4 ស្តង់ដារក្រសួងអប់រំ
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer bg-slate-100 px-3 py-1.5 rounded-xl hover:bg-slate-200 transition">
            <input
              type="checkbox"
              checked={includeSolutions}
              onChange={(e) => setIncludeSolutions(e.target.checked)}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            ភ្ជាប់អត្រាកំណែផ្លូវការ (With Solutions)
          </label>
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md border-b-[3px] border-emerald-800 active:border-b-0 active:translate-y-0.5 flex items-center gap-2 transition"
          >
            <Printer className="w-4 h-4" />
            បោះពុម្ពឥឡូវនេះ (Print)
          </button>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Printable Sheet (Simulated A4 Paper on screen) */}
      <div className="max-w-[210mm] mx-auto my-6 p-8 sm:p-12 bg-white shadow-2xl rounded-2xl print:m-0 print:p-0 print:shadow-none print:rounded-none print:max-w-none text-slate-900 font-sans">
        {/* Style injection for exact A4 print rules */}
        <style dangerouslySetInnerHTML={{ __html: `
          @media print {
            .no-print { display: none !important; }
            html, body {
              background: white !important;
              color: black !important;
              font-size: 11pt !important;
            }
            @page {
              size: A4 portrait;
              margin: 15mm 15mm 15mm 15mm;
            }
            .page-break {
              page-break-before: always;
            }
            .avoid-break {
              page-break-inside: avoid;
            }
          }
        `}} />

        {/* Official MoEYS Header */}
        <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4 mb-6">
          {/* Left: Ministry Details */}
          <div className="text-left space-y-1">
            <div className="font-bold text-sm tracking-wide text-slate-900">
              ក្រសួងអប់រំ យុវជន និងកីឡា
            </div>
            <div className="text-xs text-slate-700 font-medium">
              នាយកដ្ឋានកិច្ចការប្រឡង
            </div>
            <div className="text-xs font-semibold text-slate-800 pt-1">
              សម័យប្រឡង៖ {paper.examinationYear || "ថ្នាក់ជាតិ"}
            </div>
          </div>

          {/* Right: Kingdom Motto */}
          <div className="text-center space-y-0.5">
            <div className="font-bold text-sm text-slate-900 tracking-wider">
              ព្រះរាជាណាចក្រកម្ពុជា
            </div>
            <div className="text-xs font-semibold text-slate-800 tracking-widest">
              ជាតិ សាសនា ព្រះមហាក្សត្រ
            </div>
            <div className="pt-0.5 text-xs font-mono font-bold text-slate-600">
              3 3 3
            </div>
          </div>
        </div>

        {/* Candidate Information Box */}
        <div className="border border-slate-800 rounded-lg p-3 mb-6 text-xs text-slate-800 grid grid-cols-2 gap-y-2 avoid-break">
          <div>ឈ្មោះបេក្ខជន៖ ..............................................................</div>
          <div>ហត្ថលេខាបេក្ខជន៖ ..............................................</div>
          <div>ថ្ងៃខែឆ្នាំកំណើត៖ ...........................................................</div>
          <div>
            បន្ទប់លេខ៖ ............ លេខតុ៖ ............
          </div>
          <div className="col-span-2">
            មណ្ឌលប្រឡង៖ ............................................................................................................
          </div>
        </div>

        {/* Exam Title & Parameters */}
        <div className="text-center my-6 space-y-1 avoid-break">
          <h1 className="text-lg font-black tracking-tight text-slate-900 underline underline-offset-4">
            វិញ្ញាសា៖ {subjectKm} (ថ្នាក់ទី {paper.grade || 12})
          </h1>
          <p className="text-xs font-semibold text-slate-700">
            {paper.examinationCategory === "bacii" ? "ប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)" : "ការប្រឡងជ្រើសរើសសិស្សពូកែទូទាំងប្រទេស"}
          </p>
          <div className="flex items-center justify-center gap-6 text-xs font-bold text-slate-800 pt-1">
            <span>រយៈពេល៖ {examDuration} នាទី</span>
            <span>•</span>
            <span>ពិន្ទុពេញ៖ {totalScore} ពិន្ទុ</span>
            <span>•</span>
            <span>មេគុណ៖ {paper.coefficient || (paper.subject === "mathematics" ? 2 : 1.5)}</span>
          </div>
        </div>

        {/* Questions Section */}
        <div className="space-y-6">
          {questions.map((q, idx) => (
            <div key={q.questionNumber || idx} className="space-y-3 avoid-break">
              <div className="flex items-start justify-between gap-3 font-bold text-sm border-b border-slate-200 pb-1">
                <span>
                  {q.titleKm || `សំណួរទី ${q.questionNumber}`}
                </span>
                <span className="text-xs font-semibold text-slate-600 font-mono">
                  ({q.points || 15} ពិន្ទុ)
                </span>
              </div>

              {/* Problem Statement */}
              <div className="text-xs sm:text-sm leading-relaxed text-slate-900 font-sans prose prose-sm max-w-none">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm, remarkMath]}
                  rehypePlugins={[rehypeKatex]}
                >
                  {q.problemTextKm || ""}
                </ReactMarkdown>
              </div>

              {/* Ruled lines for answer space (if in Exam Only mode) */}
              {!includeSolutions && (
                <div className="py-2 space-y-3 opacity-40">
                  <div className="border-b border-dashed border-slate-400 h-4"></div>
                  <div className="border-b border-dashed border-slate-400 h-4"></div>
                  <div className="border-b border-dashed border-slate-400 h-4"></div>
                  <div className="border-b border-dashed border-slate-400 h-4"></div>
                </div>
              )}

              {/* Official Solution if toggled */}
              {includeSolutions && q.officialSolutionKm && (
                <div className="mt-3 p-3 bg-slate-50 border border-slate-300 rounded-lg text-xs leading-relaxed space-y-1">
                  <div className="font-bold text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    ដំណោះស្រាយនិងអត្រាកំណែ MoEYS៖
                  </div>
                  <div className="prose prose-xs max-w-none text-slate-800">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm, remarkMath]}
                      rehypePlugins={[rehypeKatex]}
                    >
                      {q.officialSolutionKm}
                    </ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Notes */}
        <div className="mt-12 pt-4 border-t border-slate-300 text-center text-[10px] text-slate-500 avoid-break">
          បណ្ណាសារវិញ្ញាសាផ្លូវការ MoEYS Cambodia • រៀបចំនិងបោះពុម្ពចេញពីថ្នាលអប់រំ ScienceKH (sciencekh.com)
        </div>
      </div>
    </div>
  );
};
