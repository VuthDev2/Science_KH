// ==============================================================================
// @sciencekh/lab-ui-native — Mobile Function Grapher Workspace
// ==============================================================================

import { useEffect, useMemo, useState } from "react";
import {
  formatLabNumber,
  tText,
  useLabStore,
  type LabLocale,
  type LabMode,
} from "@lab-core/index";
import { labRegistry } from "@lab-content/index";
import { LabLocalRepository } from "@lab-storage/index";
import {
  compileMathExpression,
  computeTangentSlope,
  sampleFunctionCurve,
} from "@lab-engines/math/src/function-grapher";
import { FunctionGraphBenchScene } from "@lab-render/FunctionGraphBenchScene";
import { PeriodSubmissionCard } from "@lab-instruments/index";

export interface MathGrapherMobileWorkspaceProps {
  locale: LabLocale;
  initialMode?: LabMode;
}

export function MathGrapherMobileWorkspace({
  locale,
  initialMode = "guided",
}: MathGrapherMobileWorkspaceProps) {
  const labDef = useMemo(() => labRegistry.getById("math-function-grapher")!, []);
  const repo = useMemo(() => new LabLocalRepository(), []);
  const isKhmer = locale === "km";

  const {
    mode,
    parameters,
    setParameter,
    lastSubmission,
    setSubmissionResult,
    khmerNumerals,
    loadLab,
  } = useLabStore();

  const [expression, setExpression] = useState("a * x^2 + b * x + c");
  const [x0, setX0] = useState(1.0);
  const [fullScreen, setFullScreen] = useState(false);

  useEffect(() => {
    loadLab(labDef, initialMode);
  }, [labDef, initialMode, loadLab]);

  const mathParams = useMemo(
    () => ({
      a: parameters.a ?? 1,
      b: parameters.b ?? 0,
      c: parameters.c ?? 0,
    }),
    [parameters],
  );

  const points = useMemo(
    () => sampleFunctionCurve(expression, mathParams, -6, 6, 160),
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

  return (
    <div className="space-y-3 pb-32 text-slate-900 dark:text-slate-100">
      <div className="h-[46dvh] min-h-[260px]">
        <FunctionGraphBenchScene
          points={points}
          x0={x0}
          y0={y0}
          tangentSlope={tangentSlope}
          integralRange={[0, 2]}
          showTangent={true}
          showIntegral={true}
          fullScreen={fullScreen}
          onToggleFullScreen={() => setFullScreen((v) => !v)}
          onDragX0={(nextX0) => setX0(nextX0)}
          locale={locale}
        />
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-3">
        <input
          type="text"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          className="w-full min-h-[44px] px-3 rounded-lg border border-slate-200 bg-slate-50 font-mono text-sm"
        />

        {labDef.parameters.map((p) => {
          const val = parameters[p.id] ?? p.defaultValue;
          return (
            <div key={p.id} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold">{tText(p.label, locale)}</span>
                <span className="font-mono font-bold text-violet-700">
                  {formatLabNumber(val, { decimals: 2, khmerNumerals })}
                </span>
              </div>
              <input
                type="range"
                min={p.min}
                max={p.max}
                step={p.step}
                value={val}
                onChange={(e) => setParameter(p.id, parseFloat(e.target.value))}
                className="w-full accent-violet-600"
              />
            </div>
          );
        })}

        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="font-semibold">x₀</span>
            <span className="font-mono font-bold text-amber-600">{x0}</span>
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
    </div>
  );
}
