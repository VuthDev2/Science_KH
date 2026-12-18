// ==============================================================================
// @sciencekh/lab-ui-web — Three-Pane Desktop Titration Workspace (>= 1024px)
// ==============================================================================

import { useEffect, useMemo, useState } from "react";
import {
  RotateCcw,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  FileDown,
  Plus,
  BookOpen,
} from "lucide-react";
import {
  LAB_UI_STRINGS,
  applyMeterNoise,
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
  computeEquivalenceVolumeMl,
  computeTitrationPh,
  getIndicatorSolutionColor,
  isTitrationOvershot,
  type AcidId,
  type IndicatorId,
  type TitrationConfig,
} from "@lab-engines/chemistry/src/titration";
import { TitrationBenchScene } from "@lab-render/TitrationBenchScene";
import { useTitrationHandsOn } from "@lab-render/useTitrationHandsOn";
import { PeriodSubmissionCard } from "@lab-instruments/index";
import { openPrintableLabReport } from "@lab-ui-native/LabReportPdfExport";

export interface TitrationDesktopWorkspaceProps {
  locale: LabLocale;
  initialMode?: LabMode;
}

export function TitrationDesktopWorkspace({
  locale,
  initialMode = "guided",
}: TitrationDesktopWorkspaceProps) {
  const labDef = useMemo(() => labRegistry.getById("chem-titration")!, []);
  const repo = useMemo(() => new LabLocalRepository(), []);
  const strings = LAB_UI_STRINGS[locale];
  const isKhmer = locale === "km";

  const {
    mode,
    setMode,
    parameters,
    setParameter,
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

  const [acidId, setAcidId] = useState<AcidId>("hcl");
  const [indicatorId, setIndicatorId] = useState<IndicatorId>("phenolphthalein");
  const [phCurve, setPhCurve] = useState<Array<{ v: number; ph: number }>>([]);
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

  useEffect(() => {
    if (trials.length > 0) repo.saveTrials(labDef.id, trials);
  }, [trials, labDef.id, repo]);

  const acidMolarity = parameters.acidMolarity ?? 0.1;
  const baseMolarity = parameters.baseMolarity ?? 0.1;
  const volumeAddedMl = parameters.volumeAddedMl ?? 0;

  const config: TitrationConfig = useMemo(
    () => ({
      acidId,
      acidMolarity,
      acidVolumeMl: 25,
      baseMolarity,
      baseAddedMl: volumeAddedMl,
      indicatorId,
    }),
    [acidId, acidMolarity, baseMolarity, volumeAddedMl, indicatorId],
  );

  const expectedVeq = useMemo(() => computeEquivalenceVolumeMl(config), [config]);
  const overshot = useMemo(() => isTitrationOvershot(config, 2.0), [config]);
  const hands = useTitrationHandsOn({
    volumeAddedMl,
    setVolumeAddedMl: (ml) => setParameter("volumeAddedMl", ml),
    disabled: overshot || volumeAddedMl >= 50,
  });
  const mixedConfig = useMemo(
    () => ({ ...config, baseAddedMl: hands.mixedMl }),
    [config, hands.mixedMl],
  );
  const truePh = useMemo(() => computeTitrationPh(mixedConfig), [mixedConfig]);
  const dispensedPh = useMemo(() => computeTitrationPh(config), [config]);
  const noisyPh = useMemo(() => applyMeterNoise(truePh, 0.02, 2), [truePh]);
  const solutionColor = useMemo(
    () => getIndicatorSolutionColor(truePh, indicatorId),
    [truePh, indicatorId],
  );
  const incomingColor = useMemo(
    () => getIndicatorSolutionColor(dispensedPh, indicatorId),
    [dispensedPh, indicatorId],
  );

  useEffect(() => {
    const v = Number(hands.mixedMl.toFixed(2));
    setPhCurve((prev) => {
      if (v <= 0.001) return [{ v: 0, ph: truePh }];
      const last = prev[prev.length - 1];
      if (last && v < last.v) return [{ v: 0, ph: truePh }, { v, ph: truePh }];
      if (last && v - last.v < 0.05 && Math.abs(truePh - last.ph) < 0.04) return prev;
      return [...prev, { v, ph: truePh }];
    });
  }, [hands.mixedMl, truePh]);

  useEffect(() => {
    const rule = labDef.safetyRules.find((r) => r.id === "tit-overshoot");
    if (!rule) return;
    if (overshot) {
      if (!activeConsequence || activeConsequence.ruleId !== rule.id) {
        triggerConsequence(createConsequenceFromRule(rule));
      }
    } else if (activeConsequence?.ruleId === rule.id) {
      clearConsequence();
    }
  }, [overshot, labDef.safetyRules, activeConsequence, triggerConsequence, clearConsequence]);

  const handleResetBench = () => {
    setParameter("volumeAddedMl", 0);
    setPhCurve([]);
    clearConsequence();
    setSubmissionResult(null);
  };

  const handleRecordTrial = () => {
    recordTrial({
      volumeAddedMl,
      pH: noisyPh,
      acid: acidId,
    });
  };

  const handleCopyCsv = async () => {
    const csv = trialsToCsv(trials);
    if (!csv) return;
    try {
      await navigator.clipboard.writeText(csv);
      setCopiedCsv(true);
      setTimeout(() => setCopiedCsv(false), 1800);
    } catch {}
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
                className={`py-1.5 rounded-md text-xs font-bold transition cursor-pointer ${
                  mode === m
                    ? "bg-white dark:bg-slate-700 text-[#0F766E] shadow-2xs"
                    : "text-slate-500"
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

          {/* Acid & Indicator Selector */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="block text-xs font-bold text-slate-500">
              {isKhmer ? "ប្រភេទអាស៊ីត (25 mL)" : "Analyte Acid (25 mL)"}
            </label>
            <select
              value={acidId}
              onChange={(e) => {
                setAcidId(e.target.value as AcidId);
                handleResetBench();
              }}
              className="w-full h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 text-xs font-semibold"
            >
              <option value="hcl">HCl (Strong Acid)</option>
              <option value="ch3cooh">CH₃COOH (Weak Acid)</option>
            </select>

            <label className="block text-xs font-bold text-slate-500 pt-1">
              {isKhmer ? "សូចនាករ" : "Indicator"}
            </label>
            <select
              value={indicatorId}
              onChange={(e) => setIndicatorId(e.target.value as IndicatorId)}
              className="w-full h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 text-xs font-semibold"
            >
              <option value="phenolphthalein">Phenolphthalein (pH 8.2–10)</option>
              <option value="bromothymol-blue">Bromothymol Blue (pH 6.0–7.6)</option>
            </select>
          </div>
        </aside>

        {/* CENTER PANE */}
        <section className="space-y-3 min-w-0">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              {isKhmer
                ? "ប៉ះសន្ទះប៊ុយរ៉ែតដើម្បីបន្តក់ អូសឡើងដើម្បីបើកខ្លាំង និងអូសហ្លាស់ដើម្បីក្រឡុកមុនពេលអាន pH។"
                : "Tap the burette stopcock to drip, drag it up for a stream, and drag the flask to swirl before you read pH."}
            </p>
            <button
              type="button"
              onClick={handleResetBench}
              className="min-h-[44px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{strings.resetBench}</span>
            </button>
          </div>

          {activeConsequence && (
            <div className="rounded-xl border border-red-300 bg-red-50 dark:bg-red-950/50 p-3.5 text-xs space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-red-900 dark:text-red-200 inline-flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  {tText(activeConsequence.title, locale)}
                </span>
                <button
                  type="button"
                  onClick={handleResetBench}
                  className="px-3 py-1 rounded-lg bg-red-600 text-white font-bold cursor-pointer"
                >
                  {strings.resetBench}
                </button>
              </div>
              <p className="text-red-900/90 dark:text-red-200/90 leading-relaxed">
                <strong>{strings.whyHappened}</strong> {tText(activeConsequence.whyHappened, locale)}
              </p>
              <p className="text-red-800 dark:text-red-300 leading-relaxed">
                <strong>{strings.inRealLab}</strong> {tText(activeConsequence.realLabAdvice, locale)}
              </p>
            </div>
          )}

          <TitrationBenchScene
            volumeAddedMl={volumeAddedMl}
            solutionColor={solutionColor}
            incomingColor={incomingColor}
            mixGapMl={hands.mixGapMl}
            swirl={hands.swirl}
            locale={locale}
            khmerNumerals={khmerNumerals}
            disabled={overshot || volumeAddedMl >= 50}
            onDispense={hands.onDispense}
            onSwirl={hands.onSwirl}
          />
        </section>

        {/* RIGHT PANE */}
        <aside className="space-y-3">
          {/* Digital pH Meter */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold">
                {isKhmer ? "ឧបករណ៍វាស់ pH" : "Digital pH Meter"}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                ±0.02 pH
              </span>
            </div>
            <div className="rounded-lg bg-slate-950 text-sky-400 font-mono text-2xl font-bold text-center py-2.5">
              pH {formatLabNumber(noisyPh, { decimals: 2, khmerNumerals })}
            </div>
            {hands.mixGapMl > 0.15 && (
              <p className="mt-2 text-[11px] font-semibold text-amber-800 dark:text-amber-200 leading-relaxed">
                {isKhmer ? "ឧបករណ៍កំពុងរង់ចាំការក្រឡុក។ អូសហ្លាស់។" : "Meter is still settling. Swirl the flask."}
              </p>
            )}
            <button
              type="button"
              onClick={handleRecordTrial}
              className="mt-2.5 w-full min-h-[40px] rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isKhmer ? "កត់ត្រាចំណុច pH" : "Record pH Point"}</span>
            </button>
          </div>

          {/* Live Titration Curve */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-2">
            <span className="text-xs font-bold block">
              {isKhmer ? "ខ្សែកោង pH តាមមាឌ NaOH" : "Titration Curve (pH vs mL)"}
            </span>
            <svg viewBox="0 0 280 120" className="w-full h-28 rounded-lg border border-slate-200 bg-slate-50">
              <line x1="24" y1="104" x2="270" y2="104" stroke="#94A3B8" strokeWidth="1" />
              <line x1="24" y1="12" x2="24" y2="104" stroke="#94A3B8" strokeWidth="1" />
              {phCurve.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#DB2777"
                  strokeWidth="2"
                  points={phCurve
                    .map((pt) => {
                      const x = 24 + (pt.v / 50) * 244;
                      const y = 104 - (pt.ph / 14) * 90;
                      return `${x.toFixed(1)},${y.toFixed(1)}`;
                    })
                    .join(" ")}
                />
              )}
            </svg>
          </div>

          {/* Concentration Sliders */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-2.5">
            {labDef.parameters
              .filter((p) => p.id !== "volumeAddedMl")
              .map((param) => {
                const val = parameters[param.id] ?? param.defaultValue;
                return (
                  <div key={param.id} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">{tText(param.label, locale)}</span>
                      <span className="font-mono font-bold text-[#0F766E]">
                        {formatLabNumber(val, { decimals: 2, khmerNumerals })} {param.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={param.min}
                      max={param.max}
                      step={param.step}
                      value={val}
                      onChange={(e) => {
                        setParameter(param.id, parseFloat(e.target.value));
                        handleResetBench();
                      }}
                      className="w-full accent-[#0F766E]"
                    />
                  </div>
                );
              })}
          </div>

          <PeriodSubmissionCard
            quantityId="equivalenceMl"
            label={isKhmer ? "មាឌសមមូល V_eq" : "Equivalence V_eq"}
            unit="mL"
            expectedValue={expectedVeq}
            tolerancePercent={5}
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
          <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopyCsv}
                disabled={trials.length === 0}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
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
