// ==============================================================================
// @sciencekh/lab-ui-web — Three-Pane Desktop Microscope Workspace (>= 1024px)
// ==============================================================================

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, RotateCcw, BookOpen, ChevronDown, ChevronUp, Copy, Check, FileDown } from "lucide-react";
import {
  LAB_UI_STRINGS,
  createConsequenceFromRule,
  formatLabNumber,
  tText,
  useLabStore,
  type LabLocale,
  type LabMode,
} from "@lab-core/index";
import { labRegistry } from "@lab-content/index";
import { LabLocalRepository, trialsToCsv } from "@lab-storage/index";
import {
  SPECIMEN_LIBRARY,
  computeFocusBlurPx,
  doesCoarseFocusCrackSlide,
  type ObjectivePower,
  type SpecimenId,
} from "@lab-engines/biology/src/microscope";
import { MicroscopeBenchScene } from "@lab-render/MicroscopeBenchScene";
import { PeriodSubmissionCard } from "@lab-instruments/index";
import { openPrintableLabReport } from "@lab-ui-native/LabReportPdfExport";

export interface MicroscopeDesktopWorkspaceProps {
  locale: LabLocale;
  initialMode?: LabMode;
}

export function MicroscopeDesktopWorkspace({
  locale,
  initialMode = "guided",
}: MicroscopeDesktopWorkspaceProps) {
  const labDef = useMemo(() => labRegistry.getById("bio-microscope")!, []);
  const repo = useMemo(() => new LabLocalRepository(), []);
  const strings = LAB_UI_STRINGS[locale];
  const isKhmer = locale === "km";

  const {
    mode,
    setMode,
    trials,
    setTrials,
    recordTrial,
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
  const [brightness, setBrightness] = useState(0.95);
  const [cracked, setCracked] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [observations, setObservations] = useState("");
  const [conclusion, setConclusion] = useState("");
  const [copiedCsv, setCopiedCsv] = useState(false);

  useEffect(() => {
    loadLab(labDef, initialMode);
    setTrials(repo.getTrials(labDef.id));
    setObservations(repo.getObservations(labDef.id));
    setConclusion(repo.getConclusion(labDef.id));
  }, [labDef, initialMode, loadLab, repo, setTrials]);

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
    <div className="space-y-3 text-slate-900 dark:text-slate-100">
      <div className="grid grid-cols-[280px_minmax(0,1fr)_320px] gap-4 items-start">
        {/* LEFT PANE */}
        <aside className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-4">
          <div className="grid grid-cols-2 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {(["guided", "free"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`py-1.5 rounded-md text-xs font-bold cursor-pointer ${
                  mode === m ? "bg-white dark:bg-slate-700 text-[#0F766E]" : "text-slate-500"
                }`}
              >
                {m === "guided" ? strings.guidedMode : strings.freeMode}
              </button>
            ))}
          </div>

          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            <div className="font-bold text-slate-900 dark:text-white">
              {tText(labDef.steps[0].title, locale)}
            </div>
            <p>{tText(labDef.steps[0].instruction, locale)}</p>
            <p className="text-[#0F766E] font-medium">{tText(labDef.steps[0].observe, locale)}</p>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="block text-xs font-bold text-slate-500">
              {isKhmer ? "សំណាកកោសិកា" : "Specimen Slide"}
            </label>
            <select
              value={specimenId}
              onChange={(e) => {
                setSpecimenId(e.target.value as SpecimenId);
                handleResetBench();
              }}
              className="w-full h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 text-xs font-semibold"
            >
              <option value="onion">{tText(SPECIMEN_LIBRARY.onion.name, locale)}</option>
              <option value="cheek">{tText(SPECIMEN_LIBRARY.cheek.name, locale)}</option>
            </select>
          </div>
        </aside>

        {/* CENTER PANE */}
        <section className="space-y-3 min-w-0">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-500 mr-1">
                {isKhmer ? "កែវពង្រីក៖" : "Objective:"}
              </span>
              {([4, 10, 40] as const).map((pow) => (
                <button
                  key={pow}
                  type="button"
                  onClick={() => setObjective(pow)}
                  className={`min-h-[40px] px-3 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                    objective === pow
                      ? "bg-[#0F766E] text-white border-[#0F766E]"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200"
                  }`}
                >
                  {pow}×
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetBench}
              className="min-h-[40px] px-3 rounded-lg border border-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{strings.resetBench}</span>
            </button>
          </div>

          {activeConsequence && (
            <div className="rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-red-900 inline-flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  {tText(activeConsequence.title, locale)}
                </span>
                <button
                  type="button"
                  onClick={handleResetBench}
                  className="px-3 py-1 rounded-lg bg-red-600 text-white font-bold cursor-pointer"
                >
                  {isKhmer ? "ប្តូរឡាមថ្មី" : "Replace Slide"}
                </button>
              </div>
              <p className="text-red-900/90 leading-relaxed">
                <strong>{strings.whyHappened}</strong> {tText(activeConsequence.whyHappened, locale)}
              </p>
              <p className="text-red-800 leading-relaxed">
                <strong>{strings.inRealLab}</strong> {tText(activeConsequence.realLabAdvice, locale)}
              </p>
            </div>
          )}

          <MicroscopeBenchScene
            specimenId={specimenId}
            objective={objective}
            blurPx={blurPx}
            brightness={brightness}
            cracked={cracked}
            fullScreen={fullScreen}
            onToggleFullScreen={() => setFullScreen((v) => !v)}
            locale={locale}
          />
        </section>

        {/* RIGHT PANE */}
        <aside className="space-y-3">
          {/* Focus Knobs */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-3">
            <div className="flex justify-between text-xs">
              <span className="font-bold">{isKhmer ? "កង់កែហ្វូកឹស" : "Focus Controls"}</span>
              <span className="font-mono text-[#0F766E] font-bold">
                {formatLabNumber(focusUm, { decimals: 0, khmerNumerals })} µm
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-slate-500 block">
                {isKhmer ? "កង់ធំ (Coarse Focus)" : "Coarse Focus Knob"}
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => adjustFocus("coarse", -8)}
                  className="min-h-[40px] rounded-lg border border-slate-200 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                >
                  -8 µm
                </button>
                <button
                  type="button"
                  onClick={() => adjustFocus("coarse", 8)}
                  className="min-h-[40px] rounded-lg border border-slate-200 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                >
                  +8 µm
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-slate-500 block">
                {isKhmer ? "កង់លម្អិត (Fine Focus)" : "Fine Focus Knob"}
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => adjustFocus("fine", -2)}
                  className="min-h-[40px] rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-slate-200 cursor-pointer"
                >
                  -2 µm
                </button>
                <button
                  type="button"
                  onClick={() => adjustFocus("fine", 2)}
                  className="min-h-[40px] rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-slate-200 cursor-pointer"
                >
                  +2 µm
                </button>
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <span className="text-[11px] font-semibold text-slate-500 block">
                {isKhmer ? "ពន្លឺកុងដង់សាទ័រ" : "Condenser Light"}
              </span>
              <input
                type="range"
                min={0.3}
                max={1.1}
                step={0.05}
                value={brightness}
                onChange={(e) => setBrightness(parseFloat(e.target.value))}
                className="w-full accent-[#0F766E]"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                recordTrial({
                  specimen: specimenId,
                  objective,
                  focusUm,
                })
              }
              className="w-full min-h-[40px] rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
            >
              {isKhmer ? "កត់ត្រាការសង្កេត" : "Record Observation"}
            </button>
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
        </aside>
      </div>

      {/* Bottom Notebook Drawer */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <button
          type="button"
          onClick={() => setNotebookOpen((v) => !v)}
          className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#0F766E]" />
            <span>
              {strings.notebook} ({trials.length})
            </span>
          </span>
          {notebookOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {notebookOpen && (
          <div className="p-4 border-t border-slate-100 space-y-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={async () => {
                  const csv = trialsToCsv(trials);
                  if (!csv) return;
                  await navigator.clipboard.writeText(csv);
                  setCopiedCsv(true);
                  setTimeout(() => setCopiedCsv(false), 1800);
                }}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedCsv ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{strings.copyCsv}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  openPrintableLabReport({
                    lab: labDef,
                    locale,
                    studentName: isKhmer ? "សិស្សពិសោធន៍" : "Student Scientist",
                    grade: 12,
                    trials,
                    observations,
                    conclusion,
                  })
                }
                className="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>{strings.exportPdf}</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <textarea
                value={observations}
                onChange={(e) => {
                  setObservations(e.target.value);
                  repo.saveObservations(labDef.id, e.target.value);
                }}
                rows={2}
                placeholder={isKhmer ? "កំណត់ត្រាសង្កេត..." : "Observations..."}
                className="w-full rounded-lg border border-slate-200 p-2 text-xs"
              />
              <textarea
                value={conclusion}
                onChange={(e) => {
                  setConclusion(e.target.value);
                  repo.saveConclusion(labDef.id, e.target.value);
                }}
                rows={2}
                placeholder={isKhmer ? "សេចក្តីសន្និដ្ឋាន..." : "Conclusion..."}
                className="w-full rounded-lg border border-slate-200 p-2 text-xs"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
