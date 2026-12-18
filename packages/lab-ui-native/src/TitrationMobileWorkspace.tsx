// ==============================================================================
// @sciencekh/lab-ui-native — Mobile Acid-Base Titration Workspace
// ==============================================================================

import { useEffect, useMemo, useState } from "react";
import { RotateCcw, AlertTriangle, Copy, Check, FileDown } from "lucide-react";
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
  type TitrationConfig,
} from "@lab-engines/chemistry/src/titration";
import { TitrationBenchScene } from "@lab-render/TitrationBenchScene";
import { useTitrationHandsOn } from "@lab-render/useTitrationHandsOn";
import { PeriodSubmissionCard } from "@lab-instruments/index";
import { openPrintableLabReport } from "./LabReportPdfExport";

type SheetTab = "steps" | "data" | "graph" | "notebook";

export interface TitrationMobileWorkspaceProps {
  locale: LabLocale;
  initialMode?: LabMode;
  studentName?: string;
  studentGrade?: number;
}

export function TitrationMobileWorkspace({
  locale,
  initialMode = "guided",
  studentName = "Student",
  studentGrade = 12,
}: TitrationMobileWorkspaceProps) {
  const labDef = useMemo(() => labRegistry.getById("chem-titration")!, []);
  const repo = useMemo(() => new LabLocalRepository(), []);
  const strings = LAB_UI_STRINGS[locale];
  const isKhmer = locale === "km";

  const {
    mode,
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

  const [sheetTab, setSheetTab] = useState<SheetTab>("data");
  const [phCurve, setPhCurve] = useState<Array<{ v: number; ph: number }>>([]);
  const [observations, setObservations] = useState("");
  const [conclusion, setConclusion] = useState("");
  const [copiedCsv, setCopiedCsv] = useState(false);

  useEffect(() => {
    loadLab(labDef, initialMode);
    setTrials(repo.getTrials(labDef.id));
    setObservations(repo.getObservations(labDef.id));
    setConclusion(repo.getConclusion(labDef.id));
  }, [labDef, initialMode, loadLab, repo, setTrials]);

  const acidMolarity = parameters.acidMolarity ?? 0.1;
  const baseMolarity = parameters.baseMolarity ?? 0.1;
  const volumeAddedMl = parameters.volumeAddedMl ?? 0;

  const config: TitrationConfig = useMemo(
    () => ({
      acidId: "hcl",
      acidMolarity,
      acidVolumeMl: 25,
      baseMolarity,
      baseAddedMl: volumeAddedMl,
      indicatorId: "phenolphthalein",
    }),
    [acidMolarity, baseMolarity, volumeAddedMl],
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
    () => getIndicatorSolutionColor(truePh, "phenolphthalein"),
    [truePh],
  );
  const incomingColor = useMemo(
    () => getIndicatorSolutionColor(dispensedPh, "phenolphthalein"),
    [dispensedPh],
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

  return (
    <div className="space-y-3 pb-32 text-slate-900 dark:text-slate-100">
      <div className="relative h-[48dvh] min-h-[280px] landscape:h-[78dvh]">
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
        <button
          type="button"
          onClick={handleResetBench}
          aria-label={strings.resetBench}
          className="absolute top-2.5 right-2.5 min-w-[44px] min-h-[44px] grid place-items-center rounded-xl bg-white/95 border border-slate-200 text-slate-800 shadow-sm cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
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

      {/* Bottom Sheet Tabs */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="flex border-b border-slate-100 dark:border-slate-800 px-2">
          {(
            [
              { id: "steps", label: strings.steps },
              { id: "data", label: strings.data },
              { id: "graph", label: strings.graph },
              { id: "notebook", label: strings.notebook },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSheetTab(t.id)}
              className={`min-h-[44px] flex-1 text-xs font-bold border-b-2 cursor-pointer ${
                sheetTab === t.id ? "border-[#0F766E] text-[#0F766E]" : "border-transparent text-slate-500"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-3.5 space-y-3">
          {sheetTab === "steps" && (
            <p className="text-sm leading-relaxed">{tText(labDef.steps[0].instruction, locale)}</p>
          )}
          {sheetTab === "data" && (
            <div className="space-y-3">
              <div className="rounded-lg bg-slate-950 text-sky-400 font-mono text-xl font-bold text-center py-2">
                pH {formatLabNumber(noisyPh, { decimals: 2, khmerNumerals })}
              </div>
              {hands.mixGapMl > 0.15 && (
                <p className="text-[11px] font-semibold text-amber-800 leading-relaxed">
                  {isKhmer ? "ឧបករណ៍កំពុងរង់ចាំការក្រឡុក។ អូសហ្លាស់។" : "Meter is still settling. Swirl the flask."}
                </p>
              )}
              <button
                type="button"
                onClick={() => recordTrial({ volumeAddedMl, pH: noisyPh })}
                className="w-full min-h-[44px] rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
              >
                {isKhmer ? "កត់ត្រាទិន្នន័យ" : "Record Point"}
              </button>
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
            </div>
          )}
          {sheetTab === "graph" && (
            <svg viewBox="0 0 280 120" className="w-full h-32 rounded-lg border border-slate-200 bg-slate-50">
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
          )}
          {sheetTab === "notebook" && (
            <div className="space-y-2.5">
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
                  className="min-h-[44px] px-3 rounded-lg border border-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedCsv ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  <span>{strings.copyCsv}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openPrintableLabReport({
                      lab: labDef,
                      locale,
                      studentName,
                      grade: studentGrade,
                      trials,
                      observations,
                      conclusion,
                    })
                  }
                  className="min-h-[44px] px-3 rounded-lg bg-[#0F766E] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>{strings.exportPdf}</span>
                </button>
              </div>
              <textarea
                value={observations}
                onChange={(e) => {
                  setObservations(e.target.value);
                  repo.saveObservations(labDef.id, e.target.value);
                }}
                rows={2}
                placeholder={isKhmer ? "កំណត់ត្រាសង្កេត..." : "Observations..."}
                className="w-full rounded-lg border border-slate-200 p-2 text-sm"
              />
              <textarea
                value={conclusion}
                onChange={(e) => {
                  setConclusion(e.target.value);
                  repo.saveConclusion(labDef.id, e.target.value);
                }}
                rows={2}
                placeholder={isKhmer ? "សេចក្តីសន្និដ្ឋាន..." : "Conclusion..."}
                className="w-full rounded-lg border border-slate-200 p-2 text-sm"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
