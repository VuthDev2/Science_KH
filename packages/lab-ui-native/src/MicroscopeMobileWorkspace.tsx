// ==============================================================================
// @sciencekh/lab-ui-native — Mobile Microscope Workspace
// ==============================================================================

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import {
  LAB_UI_STRINGS,
  createConsequenceFromRule,
  tText,
  useLabStore,
  type LabLocale,
  type LabMode,
} from "@lab-core/index";
import { labRegistry } from "@lab-content/index";
import { LabLocalRepository } from "@lab-storage/index";
import {
  SPECIMEN_LIBRARY,
  computeFocusBlurPx,
  doesCoarseFocusCrackSlide,
  type ObjectivePower,
  type SpecimenId,
} from "@lab-engines/biology/src/microscope";
import { MicroscopeBenchScene } from "@lab-render/MicroscopeBenchScene";
import { PeriodSubmissionCard } from "@lab-instruments/index";

export interface MicroscopeMobileWorkspaceProps {
  locale: LabLocale;
  initialMode?: LabMode;
}

export function MicroscopeMobileWorkspace({
  locale,
  initialMode = "guided",
}: MicroscopeMobileWorkspaceProps) {
  const labDef = useMemo(() => labRegistry.getById("bio-microscope")!, []);
  const repo = useMemo(() => new LabLocalRepository(), []);
  const strings = LAB_UI_STRINGS[locale];
  const isKhmer = locale === "km";

  const {
    mode,
    activeConsequence,
    triggerConsequence,
    clearConsequence,
    lastSubmission,
    setSubmissionResult,
    khmerNumerals,
    loadLab,
  } = useLabStore();

  const [specimenId, setSpecimenId] = useState<SpecimenId>("onion");
  const [objective, setObjective] = useState<ObjectivePower>(4);
  const [focusUm, setFocusUm] = useState(25);
  const [cracked, setCracked] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);

  useEffect(() => {
    loadLab(labDef, initialMode);
  }, [labDef, initialMode, loadLab]);

  const specimen = SPECIMEN_LIBRARY[specimenId];
  const blurPx = useMemo(
    () => computeFocusBlurPx(focusUm, specimen.optimalFocusUm, objective),
    [focusUm, specimen.optimalFocusUm, objective],
  );

  const adjustFocus = (knob: "coarse" | "fine", delta: number) => {
    if (cracked) return;
    if (doesCoarseFocusCrackSlide(objective, knob, delta)) {
      setCracked(true);
      const rule = labDef.safetyRules.find((r) => r.id === "mic-cracked-slide");
      if (rule) triggerConsequence(createConsequenceFromRule(rule));
      return;
    }
    setFocusUm((prev) => Math.max(0, Math.min(100, prev + delta)));
  };

  const handleResetBench = () => {
    setCracked(false);
    setObjective(4);
    setFocusUm(25);
    clearConsequence();
    setSubmissionResult(null);
  };

  return (
    <div className="space-y-3 pb-32 text-slate-900 dark:text-slate-100">
      <div className="h-[48dvh] min-h-[280px]">
        <MicroscopeBenchScene
          specimenId={specimenId}
          objective={objective}
          blurPx={blurPx}
          brightness={0.95}
          cracked={cracked}
          fullScreen={fullScreen}
          onToggleFullScreen={() => setFullScreen((v) => !v)}
          locale={locale}
        />
      </div>

      {activeConsequence && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-3 text-xs space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-red-900 inline-flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
              {tText(activeConsequence.title, locale)}
            </span>
            <button
              type="button"
              onClick={handleResetBench}
              className="min-h-[36px] px-2.5 rounded-lg bg-red-600 text-white font-bold cursor-pointer"
            >
              {strings.resetBench}
            </button>
          </div>
          <p className="text-red-900/90 leading-relaxed">{tText(activeConsequence.whyHappened, locale)}</p>
        </div>
      )}

      {/* Horizontal Objective & Specimen Strip */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {([4, 10, 40] as const).map((pow) => (
            <button
              key={pow}
              type="button"
              onClick={() => setObjective(pow)}
              className={`min-h-[44px] px-3.5 rounded-lg text-xs font-mono font-bold border shrink-0 cursor-pointer ${
                objective === pow ? "bg-[#0F766E] text-white border-[#0F766E]" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {pow}×
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSpecimenId(specimenId === "onion" ? "cheek" : "onion")}
            className="min-h-[44px] px-3 rounded-lg text-xs font-bold border border-slate-200 bg-slate-50 shrink-0 cursor-pointer"
          >
            {tText(specimen.name, locale)}
          </button>
          <button
            type="button"
            onClick={handleResetBench}
            aria-label={strings.resetBench}
            className="min-w-[44px] min-h-[44px] grid place-items-center rounded-lg border border-slate-200 shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          <button
            type="button"
            onClick={() => adjustFocus("coarse", -8)}
            className="min-h-[44px] rounded-lg border border-slate-200 text-xs font-bold cursor-pointer"
          >
            C -8
          </button>
          <button
            type="button"
            onClick={() => adjustFocus("coarse", 8)}
            className="min-h-[44px] rounded-lg border border-slate-200 text-xs font-bold cursor-pointer"
          >
            C +8
          </button>
          <button
            type="button"
            onClick={() => adjustFocus("fine", -2)}
            className="min-h-[44px] rounded-lg bg-slate-100 text-xs font-bold cursor-pointer"
          >
            F -2
          </button>
          <button
            type="button"
            onClick={() => adjustFocus("fine", 2)}
            className="min-h-[44px] rounded-lg bg-slate-100 text-xs font-bold cursor-pointer"
          >
            F +2
          </button>
        </div>
      </div>

      <PeriodSubmissionCard
        quantityId="cellLengthUm"
        label={isKhmer ? "ប្រវែងកោសិកា" : "Cell Length"}
        unit="µm"
        expectedValue={specimen.cellLengthUm}
        tolerancePercent={15}
        locale={locale}
        khmerNumerals={khmerNumerals}
        lastSubmission={lastSubmission}
        onSubmit={(res) => {
          setSubmissionResult(res);
          repo.upsertProgress({
            labId: labDef.id,
            completed: res.withinTolerance,
            lastVisitedAt: Date.now(),
            lastMode: mode,
            bestPercentError: res.percentError,
          });
        }}
      />
    </div>
  );
}
