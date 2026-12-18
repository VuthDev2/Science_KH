// ==============================================================================
// ScienceKH — Printable STEM Virtual Laboratory Report Modal
// Standardized, high-contrast academic experiment report compliant with
// MoEYS STEM guidelines and printable to A4 / PDF via window.print().
// ==============================================================================

import { useRef } from "react";
import {
  Printer,
  X,
  FileText,
  Award,
  Calendar,
  User,
  GraduationCap,
} from "lucide-react";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSelection } from "@/lib/native-mobile";
import type { VirtualLabMeta, LabNotebookTrial } from "./lab-models";

interface LabReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  meta: VirtualLabMeta;
  trials: LabNotebookTrial[];
  studentConclusion: string;
  studentName?: string;
  isKhmer?: boolean;
}

export function LabReportModal({
  isOpen,
  onClose,
  meta,
  trials,
  studentConclusion,
  studentName = "សិស្សពិសោធន៍ (Student Scientist)",
  isKhmer = true,
}: LabReportModalProps) {
  const reportRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    sounds.playPop();
    triggerHapticSelection();
    window.print();
  };

  const currentDate = new Date().toLocaleDateString(isKhmer ? "km-KH" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const paramKeys = trials.length > 0 ? Object.keys(trials[0].parameters) : [];
  const measureKeys = trials.length > 0 ? Object.keys(trials[0].measurements) : [];
  const hasPredictionsOrObs = trials.some((t) => Boolean(t.prediction || t.observation));

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto print:p-0 print:bg-white print:fixed-none">
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 my-8 overflow-hidden print:border-none print:shadow-none print:m-0 print:rounded-none">
        {/* Modal Controls Bar (Hidden during print) */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="font-bold text-sm text-slate-800 dark:text-slate-200">
              {isKhmer ? "មើលគំរូរបាយការណ៍ពិសោធន៍" : "Lab Experiment Report Preview"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition cursor-pointer select-none shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>{isKhmer ? "បោះពុម្ព / រក្សាទុកជា PDF" : "Print / Save PDF"}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ================================================================== */}
        {/* Printable Academic Document Body                                   */}
        {/* ================================================================== */}
        <div
          ref={reportRef}
          className="p-8 sm:p-12 text-slate-900 dark:text-slate-100 space-y-8 bg-white dark:bg-slate-900 print:text-black print:bg-white print:p-6"
        >
          {/* Header Banner */}
          <div className="border-b-2 border-slate-900 dark:border-slate-200 pb-6 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-bold tracking-widest text-emerald-700 uppercase">
                  ScienceKH STEM Virtual Laboratories · ក្រសួងអប់រំ យុវជន និងកីឡា
                </div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white print:text-black pt-1">
                  {isKhmer ? meta.titleKm : meta.titleEn}
                </h1>
                <p className="text-xs text-slate-500 font-medium pt-1">
                  {isKhmer ? meta.curriculumReferenceKm : meta.curriculumReferenceEn}
                </p>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 grid place-items-center shrink-0">
                <Award className="w-7 h-7" />
              </div>
            </div>

            {/* Metadata Card */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 print:bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {isKhmer ? "សិស្សពិសោធន៍" : "Student"}
                </span>
                <span className="font-bold text-slate-900 dark:text-white print:text-black truncate block mt-0.5">
                  {studentName}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 print:bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                  <GraduationCap className="w-3 h-3" />
                  {isKhmer ? "កម្រិតថ្នាក់" : "Grade"}
                </span>
                <span className="font-bold text-slate-900 dark:text-white print:text-black block mt-0.5">
                  {isKhmer ? `ថ្នាក់ទី ${meta.grade}` : `Grade ${meta.grade}`}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 print:bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {isKhmer ? "កាលបរិច្ឆេទ" : "Date"}
                </span>
                <span className="font-bold text-slate-900 dark:text-white print:text-black block mt-0.5">
                  {currentDate}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 print:bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] uppercase font-bold text-slate-400">
                  {isKhmer ? "ចំនួនទិន្នន័យ" : "Trials Recorded"}
                </span>
                <span className="font-mono font-bold text-emerald-700 block mt-0.5">
                  {trials.length} {isKhmer ? "ដង" : "trials"}
                </span>
              </div>
            </div>
          </div>

          {/* 1. Learning Objectives */}
          <div className="space-y-2">
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 print:text-black flex items-center gap-1.5">
              <span>១. គោលបំណងពិសោធន៍ (Learning Objectives)</span>
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300 print:text-black">
              {(isKhmer ? meta.learningObjectivesKm : meta.learningObjectivesEn).map((obj, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Observation Table */}
          <div className="space-y-3">
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 print:text-black">
              {isKhmer ? "២. តារាងកត់ត្រាទិន្នន័យជាក់ស្តែង (Experimental Data Table)" : "2. Observation & Data Table"}
            </h2>

            {trials.length === 0 ? (
              <p className="text-xs text-slate-400 italic">
                {isKhmer ? "គ្មានទិន្នន័យត្រូវបានកត់ត្រាទេ" : "No trials recorded."}
              </p>
            ) : (
              <table className="w-full text-left text-xs border border-slate-300 dark:border-slate-700 print:border-black">
                <thead className="bg-slate-100 dark:bg-slate-800 print:bg-slate-100 font-bold border-b border-slate-300 dark:border-slate-700 print:border-black">
                  <tr>
                    <th className="p-2 border-r border-slate-300 dark:border-slate-700">#</th>
                    <th className="p-2 border-r border-slate-300 dark:border-slate-700">{isKhmer ? "ពេល" : "Time"}</th>
                    {paramKeys.map((pk) => (
                      <th key={pk} className="p-2 border-r border-slate-300 dark:border-slate-700 font-mono">
                        {pk}
                      </th>
                    ))}
                    {measureKeys.map((mk) => (
                      <th key={mk} className="p-2 border-r border-slate-300 dark:border-slate-700 font-mono">
                        {mk}
                      </th>
                    ))}
                    {hasPredictionsOrObs && (
                      <>
                        <th className="p-2 border-r border-slate-300 dark:border-slate-700">
                          {isKhmer ? "ទស្សន៍ទាយ" : "Prediction"}
                        </th>
                        <th className="p-2 border-r border-slate-300 dark:border-slate-700">
                          {isKhmer ? "ការអង្កេត" : "Observation"}
                        </th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 print:divide-slate-300">
                  {trials.map((t, idx) => (
                    <tr key={t.id}>
                      <td className="p-2 font-mono font-bold border-r border-slate-200 dark:border-slate-800">{idx + 1}</td>
                      <td className="p-2 text-[10px] text-slate-500 border-r border-slate-200 dark:border-slate-800">{t.timestamp}</td>
                      {paramKeys.map((pk) => (
                        <td key={pk} className="p-2 font-mono border-r border-slate-200 dark:border-slate-800">
                          {t.parameters[pk]}
                        </td>
                      ))}
                      {measureKeys.map((mk) => (
                        <td key={mk} className="p-2 font-mono font-bold border-r border-slate-200 dark:border-slate-800">
                          {t.measurements[mk]}
                        </td>
                      ))}
                      {hasPredictionsOrObs && (
                        <>
                          <td className="p-2 border-r border-slate-200 dark:border-slate-800 text-[11px]">
                            {t.prediction || "—"}
                          </td>
                          <td className="p-2 border-r border-slate-200 dark:border-slate-800 text-[11px]">
                            {t.observation || "—"}
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* 3. Student Conclusion & Analysis */}
          <div className="space-y-2">
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 print:text-black">
              {isKhmer ? "៣. ការសន្និដ្ឋានរបស់សិស្ស (Student Conclusion & Analysis)" : "3. Student Conclusion"}
            </h2>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 print:bg-white border border-slate-200 dark:border-slate-700 print:border-slate-400 text-xs leading-relaxed text-slate-800 dark:text-slate-200 print:text-black min-h-[90px]">
              {studentConclusion ? (
                studentConclusion
              ) : (
                <span className="italic text-slate-400">
                  {isKhmer ? "(សិស្សមិនទាន់បានសរសេរការសន្និដ្ឋាន)" : "(No conclusion written yet)"}
                </span>
              )}
            </div>
          </div>

          {/* 4. Verification Sign-off */}
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between text-xs text-slate-500">
            <div className="text-center w-48">
              <div className="h-12 border-b border-dashed border-slate-400 mb-2" />
              <span>{isKhmer ? "ហត្ថលេខាសិស្ស" : "Student Signature"}</span>
            </div>

            <div className="text-center w-48">
              <div className="h-12 border-b border-dashed border-slate-400 mb-2" />
              <span>{isKhmer ? "ការវាយតម្លៃគ្រូបង្រៀន" : "Instructor Verification"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
