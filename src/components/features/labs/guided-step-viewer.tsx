// ==============================================================================
// ScienceKH — Guided Step Viewer Component
// Compact, non-intrusive Guided Bar kept directly above the simulation canvas
// so the virtual bench stays visible immediately above the fold, with expandable
// Prediction & Scientific Explanation inquiry.
// ==============================================================================

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSelection } from "@/lib/native-mobile";
import type { GuidedStep } from "./lab-models";

interface GuidedStepViewerProps {
  steps: GuidedStep[];
  currentStepIndex: number;
  onStepChange: (index: number) => void;
  onApplyPreset?: (presetId: string) => void;
  learningObjectives?: string[];
  onPredictionSelect?: (predictionText: string) => void;
  currentConfiguration?: string;
  isSetupApplied?: boolean;
  isKhmer?: boolean;
}

export function GuidedStepViewer({
  steps,
  currentStepIndex,
  onStepChange,
  onApplyPreset,
  learningObjectives,
  onPredictionSelect,
  currentConfiguration,
  isSetupApplied = true,
  isKhmer = true,
}: GuidedStepViewerProps) {
  const currentStep = steps[currentStepIndex];
  const [isPredictionOpen, setIsPredictionOpen] = useState<boolean>(false);
  const [selectedPrediction, setSelectedPrediction] = useState<number | null>(null);

  useEffect(() => {
    setSelectedPrediction(null);
    setIsPredictionOpen(false);
  }, [currentStepIndex, steps]);

  if (!currentStep) return null;

  const options = isKhmer ? currentStep.predictionOptionsKm : currentStep.predictionOptionsEn;
  const stepObjective =
    (isKhmer ? currentStep.objectiveKm : currentStep.objectiveEn) ||
    learningObjectives?.[currentStepIndex % (learningObjectives?.length || 1)] ||
    "";
  const whatToObserve =
    (isKhmer ? currentStep.observeKm : currentStep.observeEn) ||
    (isKhmer ? currentStep.expectedConditionKm : currentStep.expectedConditionEn);

  const handleSelectPrediction = (index: number) => {
    setSelectedPrediction(index);
    if (onPredictionSelect && options[index]) {
      onPredictionSelect(options[index]);
    }
    sounds.playPop();
    triggerHapticSelection();
  };

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      onStepChange(currentStepIndex + 1);
      sounds.playPop();
      triggerHapticSelection();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      onStepChange(currentStepIndex - 1);
      sounds.playPop();
      triggerHapticSelection();
    }
  };

  return (
    <section
      aria-label={isKhmer ? "ការណែនាំតាមជំហាន" : "Guided Experiment Step"}
      className="w-full bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 rounded-2xl px-4 py-3 shadow-2xs space-y-3"
    >
      {/* Slim Single-Bar Step Strip (keeps Simulation Canvas visible above the fold) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-3">
        {/* Top Row on Mobile: Step # + Title + Prev/Next */}
        <div className="flex items-start justify-between gap-2 min-w-0 flex-1">
          <div className="min-w-0 space-y-1 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#059669] text-white text-[11px] font-black tabular-nums">
                {isKhmer
                  ? `ជំហាន ${currentStep.stepNumber}/${steps.length}`
                  : `Step ${currentStep.stepNumber}/${steps.length}`}
              </span>
              <span className="text-xs sm:text-[13px] font-bold text-slate-900 dark:text-white leading-snug">
                {isKhmer ? currentStep.titleKm : currentStep.titleEn}
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {isKhmer ? currentStep.instructionKm : currentStep.instructionEn}
            </p>

            <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              <strong className="text-[#059669] dark:text-emerald-400">
                {isKhmer ? "សង្កេត៖" : "Observe:"}
              </strong>{" "}
              {whatToObserve}
            </div>

            {currentConfiguration && (
              <div
                className={cn(
                  "text-[11px] leading-relaxed",
                  isSetupApplied
                    ? "hidden sm:block text-emerald-700 dark:text-emerald-300"
                    : "text-amber-700 dark:text-amber-300 font-medium"
                )}
              >
                <strong>{isKhmer ? "ការកំណត់៖" : "Setup:"}</strong>{" "}
                {currentConfiguration}
                {!isSetupApplied &&
                  ` · ${isKhmer ? "ចុច «រៀបចំតាមជំហាន»" : "tap Apply Setup"}`}
              </div>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between lg:justify-end gap-1.5 shrink-0 pt-0.5 lg:pt-0">
          <div className="flex items-center gap-1.5">
            {currentStep.expectedPresetId && onApplyPreset && (
              <button
                type="button"
                onClick={() => {
                  onApplyPreset(currentStep.expectedPresetId!);
                  sounds.playPop();
                  triggerHapticSelection();
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer min-h-[36px]",
                  !isSetupApplied
                    ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                    : "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800 hover:bg-blue-100"
                )}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{isKhmer ? "រៀបចំតាមជំហាន" : "Apply Setup"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsPredictionOpen((prev) => !prev)}
              aria-expanded={isPredictionOpen}
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer min-h-[36px]",
                isPredictionOpen || selectedPrediction !== null
                  ? "bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800"
                  : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
              )}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{isKhmer ? "ទស្សន៍ទាយ" : "Predict"}</span>
            </button>
          </div>

          <div className="flex items-center gap-1 pl-1">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentStepIndex === 0}
              className="p-1.5 min-h-[36px] min-w-[36px] grid place-items-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-35 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
              aria-label={isKhmer ? "ជំហានមុន" : "Previous Step"}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={currentStepIndex === steps.length - 1}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-xl bg-[#059669] hover:bg-[#047857] disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white text-xs font-bold disabled:cursor-not-allowed transition cursor-pointer"
            >
              <span>{isKhmer ? "បន្ទាប់" : "Next"}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Prediction & Explanation Drawer */}
      {isPredictionOpen && (
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5 animate-in fade-in duration-150">
          {stepObjective && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              <strong className="text-slate-700 dark:text-slate-300">
                {isKhmer ? "គោលបំណងជំហាន៖" : "Objective:"}
              </strong>{" "}
              {stepObjective}
            </p>
          )}

          <p className="text-xs font-bold text-slate-900 dark:text-white">
            {isKhmer ? currentStep.predictionQuestionKm : currentStep.predictionQuestionEn}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {options.map((opt, idx) => {
              const isSelected = selectedPrediction === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPrediction(idx)}
                  className={cn(
                    "p-2.5 rounded-xl text-left text-xs font-semibold border transition cursor-pointer leading-relaxed",
                    isSelected
                      ? "bg-amber-500 text-white border-amber-600 font-bold"
                      : "bg-[#F8FAFC] dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-[#E5EAF0] dark:border-slate-700 hover:border-amber-400"
                  )}
                >
                  <span className="font-mono opacity-80 mr-1.5">{String.fromCharCode(65 + idx)}.</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {selectedPrediction !== null && (
            <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs leading-relaxed space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                <span>{isKhmer ? "ការបកស្រាយវិទ្យាសាស្ត្រ" : "Scientific Explanation"}</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                {isKhmer ? currentStep.explanationKm : currentStep.explanationEn}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
