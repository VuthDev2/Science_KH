// ==============================================================================
// @sciencekh/lab-ui-web — Three-Pane Desktop Function Grapher Workspace
// ==============================================================================

import { useEffect, useMemo, useState } from "react";
import { BookOpen, ChevronDown, ChevronUp, Copy, Check, FileDown } from "lucide-react";
import {
  LAB_UI_STRINGS,
  formatLabNumber,
  tText,
  useLabStore,
  type LabLocale,
  type LabMode,
} from "@lab-core/index";
import { labRegistry } from "@lab-content/index";
import { LabLocalRepository, trialsToCsv } from "@lab-storage/index";
import {
  compileMathExpression,
  computeDefiniteIntegral,
  computeTangentSlope,
  sampleFunctionCurve,
} from "@lab-engines/math/src/function-grapher";
import { FunctionGraphBenchScene } from "@lab-render/FunctionGraphBenchScene";
import { PeriodSubmissionCard } from "@lab-instruments/index";
import { openPrintableLabReport } from "@lab-ui-native/LabReportPdfExport";

const PRESET_EXPRESSIONS = [
  { id: "quad", label: "a·x² + b·x + c", expr: "a * x^2 + b * x + c" },
  { id: "linear", label: "a·x + b", expr: "a * x + b" },
  { id: "trig", label: "a·sin(b·x) + c", expr: "a * sin(b * x) + c" },
];

export interface MathGrapherDesktopWorkspaceProps {
  locale: LabLocale;
  initialMode?: LabMode;
}

export function MathGrapherDesktopWorkspace({
  locale,
  initialMode = "guided",
}: MathGrapherDesktopWorkspaceProps) {
  const labDef = useMemo(() => labRegistry.getById("math-function-grapher")!, []);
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
    lastSubmission,
    setSubmissionResult,
    khmerNumerals,
    loadLab,
  } = useLabStore();

  const [expression, setExpression] = useState("a * x^2 + b * x + c");
  const [x0, setX0] = useState(1.0);
  const [integralX1, setIntegralX1] = useState(0);
  const [integralX2, setIntegralX2] = useState(2);
  const [showTangent, setShowTangent] = useState(true);
  const [showIntegral, setShowIntegral] = useState(true);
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

  const mathParams = useMemo(
    () => ({
      a: parameters.a ?? 1,
      b: parameters.b ?? 0,
      c: parameters.c ?? 0,
    }),
    [parameters],
  );

  const points = useMemo(
    () => sampleFunctionCurve(expression, mathParams, -6, 6, 180),
    [expression, mathParams],
  );
  const y0 = useMemo(
    () => compileMathExpression(expression)(x0, mathParams),
    [expression, mathParams, x0],
  );
  const tangentSlope = useMemo(
    () => computeTangentSlope(expression, mathParams, x0),
    [expression, mathParams, x0],
  );
  const areaValue = useMemo(
    () => computeDefiniteIntegral(expression, mathParams, integralX1, integralX2),
    [expression, mathParams, integralX1, integralX2],
  );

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

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 block">
              {isKhmer ? "សមីការ f(x)" : "Expression f(x)"}
            </label>
            <input
              type="text"
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs"
            />
            <div className="flex flex-wrap gap-1.5">
              {PRESET_EXPRESSIONS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setExpression(p.expr)}
                  className="px-2 py-1 rounded-md border border-slate-200 text-[11px] font-mono hover:border-violet-500 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100">
            <div className="font-bold text-slate-900 dark:text-white">
              {tText(labDef.steps[0].title, locale)}
            </div>
            <p>{tText(labDef.steps[0].instruction, locale)}</p>
          </div>
        </aside>

        {/* CENTER PANE */}
        <section className="space-y-3 min-w-0">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3 text-xs">
              <label className="inline-flex items-center gap-1.5 font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTangent}
                  onChange={(e) => setShowTangent(e.target.checked)}
                  className="accent-amber-500"
                />
                <span>{isKhmer ? "បន្ទាត់ប៉ះ" : "Tangent Line"}</span>
              </label>
              <label className="inline-flex items-center gap-1.5 font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={showIntegral}
                  onChange={(e) => setShowIntegral(e.target.checked)}
                  className="accent-violet-600"
                />
                <span>{isKhmer ? "ផ្ទៃក្រោមខ្សែកោង" : "Area Under Curve"}</span>
              </label>
            </div>

            {showIntegral && areaValue !== null && (
              <span className="text-xs font-mono font-bold text-violet-700">
                ∫ f(x)dx ≈ {formatLabNumber(areaValue, { decimals: 3, khmerNumerals })}
              </span>
            )}
          </div>

          <FunctionGraphBenchScene
            points={points}
            x0={x0}
            y0={y0}
            tangentSlope={tangentSlope}
            integralRange={[integralX1, integralX2]}
            showTangent={showTangent}
            showIntegral={showIntegral}
            fullScreen={fullScreen}
            onToggleFullScreen={() => setFullScreen((v) => !v)}
            onDragX0={(nextX0) => setX0(nextX0)}
            locale={locale}
          />
        </section>

        {/* RIGHT PANE */}
        <aside className="space-y-3">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-3">
            {labDef.parameters.map((param) => {
              const val = parameters[param.id] ?? param.defaultValue;
              return (
                <div key={param.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold">{tText(param.label, locale)}</span>
                    <span className="font-mono font-bold text-violet-700">
                      {formatLabNumber(val, { decimals: 2, khmerNumerals })}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={param.min}
                    max={param.max}
                    step={param.step}
                    value={val}
                    onChange={(e) => setParameter(param.id, parseFloat(e.target.value))}
                    className="w-full accent-violet-600"
                  />
                </div>
              );
            })}

            <div className="pt-2 border-t border-slate-100 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold">x₀ (Tangent)</span>
                <span className="font-mono font-bold text-amber-600">
                  {formatLabNumber(x0, { decimals: 1, khmerNumerals })}
                </span>
              </div>
              <input
                type="range"
                min={-4}
                max={4}
                step={0.2}
                value={x0}
                onChange={(e) => setX0(parseFloat(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
              <label className="space-y-1">
                <span className="text-[11px] text-slate-500">x₁</span>
                <input
                  type="number"
                  step="0.5"
                  value={integralX1}
                  onChange={(e) => setIntegralX1(parseFloat(e.target.value) || 0)}
                  className="w-full h-9 px-2 rounded-lg border border-slate-200 font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[11px] text-slate-500">x₂</span>
                <input
                  type="number"
                  step="0.5"
                  value={integralX2}
                  onChange={(e) => setIntegralX2(parseFloat(e.target.value) || 0)}
                  className="w-full h-9 px-2 rounded-lg border border-slate-200 font-mono"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() =>
                recordTrial({
                  expression,
                  x0,
                  y0: y0 ?? 0,
                  area: areaValue ?? 0,
                })
              }
              className="w-full min-h-[40px] rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
            >
              {isKhmer ? "កត់ត្រាចំណុច" : "Record Point"}
            </button>
          </div>

          {tangentSlope !== null && (
            <PeriodSubmissionCard
              quantityId="tangentSlope"
              label={isKhmer ? "មេគុណប្រាប់ទិស f'(x₀)" : "Tangent Slope f'(x₀)"}
              unit=""
              expectedValue={tangentSlope}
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
          )}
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
