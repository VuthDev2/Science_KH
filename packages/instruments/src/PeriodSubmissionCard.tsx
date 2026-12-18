// ==============================================================================
// @sciencekh/instruments — Post-Submission Result Verification Card
// Reveals expected value & % error ONLY AFTER student submits their measurement.
// ==============================================================================

import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { evaluateStudentSubmission } from "@lab-core/step-engine";
import { LAB_UI_STRINGS, formatLabNumber } from "@lab-core/i18n";
import type { LabLocale, SubmissionResult } from "@lab-core/types";

export interface PeriodSubmissionCardProps {
  quantityId: string;
  label: string;
  unit: string;
  expectedValue: number;
  tolerancePercent?: number;
  locale: LabLocale;
  khmerNumerals?: boolean;
  lastSubmission: SubmissionResult | null;
  onSubmit: (result: SubmissionResult) => void;
}

export function PeriodSubmissionCard({
  quantityId,
  label,
  unit,
  expectedValue,
  tolerancePercent = 5,
  locale,
  khmerNumerals = false,
  lastSubmission,
  onSubmit,
}: PeriodSubmissionCardProps) {
  const strings = LAB_UI_STRINGS[locale];
  const [inputVal, setInputVal] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(inputVal);
    if (!Number.isFinite(num) || num <= 0) return;
    const res = evaluateStudentSubmission(quantityId, num, expectedValue, tolerancePercent);
    onSubmit(res);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-2.5"
    >
      <label
        htmlFor={`submit-${quantityId}`}
        className="block text-xs font-bold text-slate-800 dark:text-slate-100"
      >
        {strings.submitResult} ({label})
      </label>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            id={`submit-${quantityId}`}
            type="number"
            step="0.01"
            min="0.01"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="0.00"
            className="w-full min-h-[44px] px-3 pr-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-[#0F766E]"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
            {unit}
          </span>
        </div>
        <button
          type="submit"
          className="min-h-[44px] px-4 rounded-lg bg-[#0F766E] hover:bg-[#0D655E] text-white text-xs font-bold cursor-pointer shrink-0 transition"
        >
          {locale === "km" ? "ពិនិត្យ" : "Check"}
        </button>
      </div>

      {lastSubmission && (
        <div
          className={`rounded-lg p-2.5 text-xs space-y-1 border ${
            lastSubmission.withinTolerance
              ? "bg-green-50 dark:bg-green-950/40 border-green-200 dark:border-green-800 text-green-900 dark:text-green-200"
              : "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200"
          }`}
        >
          <div className="flex items-center gap-1.5 font-bold">
            {lastSubmission.withinTolerance ? (
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <span>
              {strings.percentError}:{" "}
              {formatLabNumber(lastSubmission.percentError, { decimals: 2, khmerNumerals })}%
            </span>
          </div>
          <div className="text-[11px] opacity-90">
            {strings.expectedResult}:{" "}
            <strong className="font-mono">
              {formatLabNumber(lastSubmission.expectedValue, { decimals: 3, khmerNumerals })} {unit}
            </strong>
          </div>
        </div>
      )}
    </form>
  );
}
