// ==============================================================================
// ScienceKH — Student Virtual Lab Notebook (សៀវភៅកំណត់ត្រាពិសោធន៍)
// Dedicated observation and data recording table allowing students to log
// multiple trials, review measured parameters, predictions, observations & notes.
// ==============================================================================

import { useState } from "react";
import {
  BookOpen,
  Plus,
  Trash2,
  Printer,
  FileSpreadsheet,
  Check,
  Edit3,
} from "lucide-react";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess } from "@/lib/native-mobile";
import type { LabNotebookTrial } from "./lab-models";

interface LabNotebookProps {
  labId: string;
  trials: LabNotebookTrial[];
  onAddTrial: () => void;
  onDeleteTrial: (id: string) => void;
  onClearTrials: () => void;
  studentConclusion: string;
  onConclusionChange: (text: string) => void;
  onOpenReport: () => void;
  observationDraft?: string;
  onObservationDraftChange?: (text: string) => void;
  isKhmer?: boolean;
}

export function LabNotebook({
  trials,
  onAddTrial,
  onDeleteTrial,
  onClearTrials,
  studentConclusion,
  onConclusionChange,
  onOpenReport,
  observationDraft,
  onObservationDraftChange,
  isKhmer = true,
}: LabNotebookProps) {
  const [copiedCsv, setCopiedCsv] = useState(false);

  const paramKeys = trials.length > 0 ? Object.keys(trials[0].parameters) : [];
  const measureKeys = trials.length > 0 ? Object.keys(trials[0].measurements) : [];
  const hasPredictionsOrObs = trials.some((t) => Boolean(t.prediction || t.observation));

  const exportCsv = () => {
    if (trials.length === 0) return;

    const headers = [
      "Trial",
      "Timestamp",
      ...paramKeys,
      ...measureKeys,
      ...(hasPredictionsOrObs ? ["Prediction", "Observation"] : []),
    ];
    const rows = trials.map((t, idx) => {
      const pVals = paramKeys.map((k) => `"${t.parameters[k] ?? ""}"`);
      const mVals = measureKeys.map((k) => `"${t.measurements[k] ?? ""}"`);
      const extraVals = hasPredictionsOrObs
        ? [`"${(t.prediction ?? "").replace(/"/g, '""')}"`, `"${(t.observation ?? "").replace(/"/g, '""')}"`]
        : [];
      return [idx + 1, `"${t.timestamp}"`, ...pVals, ...mVals, ...extraVals].join(",");
    });

    const csvContent = [headers.join(","), ...rows].join("\n");
    navigator.clipboard.writeText(csvContent);
    setCopiedCsv(true);
    sounds.playCorrect(1);
    triggerHapticSuccess();
    setTimeout(() => setCopiedCsv(false), 2000);
  };

  return (
    <div id="lab-notebook-section" className="w-full bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs space-y-5">
      {/* Notebook Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#059669] dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60 grid place-items-center">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span>{isKhmer ? "សៀវភៅកំណត់ត្រាពិសោធន៍" : "Lab Notebook"}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-mono font-bold">
                {trials.length} {isKhmer ? "ទិន្នន័យ" : "trials"}
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isKhmer
                ? "កត់ត្រាប៉ារ៉ាម៉ែត្រជាក់ស្តែង និងលទ្ធផលអង្កេតសម្រាប់វិភាគ"
                : "Record experimental parameters, measurements, and actual student observations."}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onAddTrial}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#059669] hover:bg-[#047857] text-white transition cursor-pointer select-none shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isKhmer ? "កត់ត្រាទិន្នន័យបច្ចុប្បន្ន" : "Record Current State"}</span>
          </button>

          {trials.length > 0 && (
            <>
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 transition cursor-pointer select-none"
                title={isKhmer ? "ចម្លង CSV" : "Copy CSV to clipboard"}
              >
                {copiedCsv ? <Check className="w-3.5 h-3.5 text-[#059669]" /> : <FileSpreadsheet className="w-3.5 h-3.5 text-slate-500" />}
                <span>{copiedCsv ? (isKhmer ? "បានចម្លង CSV" : "Copied CSV") : "CSV"}</span>
              </button>

              <button
                type="button"
                onClick={onOpenReport}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 transition cursor-pointer select-none"
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                <span>{isKhmer ? "របាយការណ៍" : "Report"}</span>
              </button>

              <button
                type="button"
                onClick={onClearTrials}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition cursor-pointer"
                title={isKhmer ? "លុបទិន្នន័យទាំងអស់" : "Clear All"}
                aria-label={isKhmer ? "លុបទិន្នន័យទាំងអស់" : "Clear all recorded trials"}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Optional Student Observation Draft Input (Never fabricated) */}
      {onObservationDraftChange && (
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 p-3 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/50 border border-[#E5EAF0] dark:border-slate-800">
          <label
            htmlFor="trial-observation-input"
            className="text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0"
          >
            {isKhmer ? "កំណត់សម្គាល់ការអង្កេត៖" : "Observation Note:"}
          </label>
          <input
            id="trial-observation-input"
            type="text"
            value={observationDraft || ""}
            onChange={(e) => onObservationDraftChange(e.target.value)}
            placeholder={
              isKhmer
                ? "សរសេរអ្វីដែលអ្នកអង្កេតឃើញ (ជម្រើស) មុនចុចកត់ត្រា..."
                : "Describe what you observe before recording (optional)..."
            }
            className="flex-1 h-8 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#059669]"
          />
        </div>
      )}

      {/* Observation Table */}
      {trials.length === 0 ? (
        <div className="text-center py-8 px-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700 space-y-2">
          <BookOpen className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
          <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
            {isKhmer ? "មិនទាន់មានទិន្នន័យពិសោធន៍ត្រូវបានកត់ត្រានៅឡើយទេ" : "No trials recorded yet."}
          </p>
          <p className="text-[11px] text-slate-400 max-w-sm mx-auto leading-relaxed">
            {isKhmer
              ? "ចុចប៊ូតុង «កត់ត្រាទិន្នន័យបច្ចុប្បន្ន» ខាងលើ ដើម្បីរក្សាទុកការសាកល្បងជាក់ស្តែង។"
              : "Click 'Record Current State' to save your actual simulation settings and measurements."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 scrollbar-thin">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-3.5 py-2.5">#</th>
                <th className="px-3.5 py-2.5 whitespace-nowrap">{isKhmer ? "ពេលវេលា" : "Time"}</th>
                {paramKeys.map((pk) => (
                  <th key={pk} className="px-3.5 py-2.5 font-mono text-blue-600 dark:text-blue-400 whitespace-nowrap">
                    {pk}
                  </th>
                ))}
                {measureKeys.map((mk) => (
                  <th key={mk} className="px-3.5 py-2.5 font-mono text-[#059669] dark:text-emerald-400 whitespace-nowrap">
                    {mk}
                  </th>
                ))}
                {hasPredictionsOrObs && (
                  <>
                    <th className="px-3.5 py-2.5 whitespace-nowrap">{isKhmer ? "ទស្សន៍ទាយ" : "Prediction"}</th>
                    <th className="px-3.5 py-2.5 whitespace-nowrap">{isKhmer ? "ការអង្កេត" : "Observation"}</th>
                  </>
                )}
                <th className="px-3.5 py-2.5 text-right">{isKhmer ? "សកម្មភាព" : "Action"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {trials.map((trial, idx) => (
                <tr key={trial.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition">
                  <td className="px-3.5 py-2.5 font-mono font-bold">{idx + 1}</td>
                  <td className="px-3.5 py-2.5 text-[11px] text-slate-400 whitespace-nowrap">{trial.timestamp}</td>
                  {paramKeys.map((pk) => (
                    <td key={pk} className="px-3.5 py-2.5 font-mono font-semibold whitespace-nowrap">
                      {trial.parameters[pk]}
                    </td>
                  ))}
                  {measureKeys.map((mk) => (
                    <td key={mk} className="px-3.5 py-2.5 font-mono font-bold text-[#059669] dark:text-emerald-300 whitespace-nowrap">
                      {trial.measurements[mk]}
                    </td>
                  ))}
                  {hasPredictionsOrObs && (
                    <>
                      <td className="px-3.5 py-2.5 max-w-[180px] text-[11px] text-slate-600 dark:text-slate-400">
                        {trial.prediction || "—"}
                      </td>
                      <td className="px-3.5 py-2.5 max-w-[220px] text-[11px] text-slate-700 dark:text-slate-300">
                        {trial.observation || "—"}
                      </td>
                    </>
                  )}
                  <td className="px-3.5 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteTrial(trial.id)}
                      className="text-slate-400 hover:text-rose-500 transition p-1 cursor-pointer"
                      title={isKhmer ? "លុប" : "Delete trial"}
                      aria-label={isKhmer ? "លុបទិន្នន័យ" : "Delete trial"}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Student Conclusion & Summary Notes */}
      <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <Edit3 className="w-3.5 h-3.5 text-[#059669]" />
          <span>{isKhmer ? "ការសន្និដ្ឋានរបស់សិស្ស" : "Experiment Conclusion & Notes"}</span>
        </label>
        <textarea
          rows={3}
          value={studentConclusion}
          onChange={(e) => onConclusionChange(e.target.value)}
          placeholder={
            isKhmer
              ? "សរសេរការសន្និដ្ឋានផ្អែកលើទិន្នន័យជាក់ស្តែងដែលអ្នកបានកត់ត្រា..."
              : "Write your scientific conclusion based on observed measurements..."
          }
          className="w-full text-xs p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-[#059669] transition leading-relaxed text-slate-800 dark:text-slate-200"
        />
      </div>
    </div>
  );
}
