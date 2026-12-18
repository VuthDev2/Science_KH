import React from "react";
import type { LabLocale } from "@lab-core/types";
import type { GasLawResult } from "@lab-engines/physics/src/gas-laws";
import type { EsterificationResult, OrganicReactionMode } from "@lab-engines/chemistry/src/organic-ester";
import type { MitoticPhase, RootTipCell } from "@lab-engines/biology/src/mitosis";
import type { MonohybridResult, DihybridResult } from "@lab-engines/biology/src/genetics";

// ============================================================================
// 12.2 Boyle's & Charles's Gas Laws 2.5D Piston & P-V/V-T Bench
// ============================================================================
export function GasLawsBenchScene({
  locale,
  result,
  points,
}: {
  locale: LabLocale;
  result: GasLawResult;
  points: Array<{ volumeL: number; pressureKpa: number; temperatureK: number }>;
}) {
  const isKm = locale === "km";
  const pistonHeightPx = Math.max(32, Math.min(148, (result.volumeL / 6.0) * 148));
  const pistonTopY = 175 - pistonHeightPx;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
      {/* Piston Cylinder & Thermal Bath */}
      <div className="md:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3 flex flex-col items-center justify-center">
        <svg viewBox="0 0 240 220" className="w-full max-w-[240px] h-[210px]">
          {/* Thermal Water Bath */}
          <rect
            x="44"
            y="145"
            width="152"
            height="60"
            rx="8"
            fill={result.temperatureC > 50 ? "#FCA5A5" : "#BAE6FD"}
            fillOpacity="0.45"
            stroke="#64748B"
            strokeWidth="1.5"
          />

          {/* Glass Gas Cylinder */}
          <rect x="74" y="24" width="92" height="154" rx="4" fill="#FFFFFF" fillOpacity="0.7" stroke="#475569" strokeWidth="2" />

          {/* Gas Chamber */}
          <rect
            x="76"
            y={pistonTopY}
            width="88"
            height={176 - pistonTopY}
            fill={result.isOverpressurized ? "#FEE2E2" : "#CCFBF1"}
            fillOpacity="0.7"
          />

          {/* Piston Head & Rod */}
          <rect x="76" y={pistonTopY - 10} width="88" height="10" rx="2" fill="#334155" />
          <rect x="115" y="10" width="10" height={Math.max(8, pistonTopY - 20)} fill="#64748B" />

          {/* Gas Molecules */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const mx = 86 + ((i * 23 + Math.round(result.temperatureK)) % 68);
            const span = Math.max(12, 168 - pistonTopY);
            const my = pistonTopY + 8 + ((i * 19 + Math.round(result.pressureKpa)) % span);
            return (
              <circle
                key={i}
                cx={mx}
                cy={my}
                r="3.2"
                fill={result.isOverpressurized ? "#DC2626" : "#0F766E"}
              />
            );
          })}

          {/* Gauge Readout */}
          <rect x="174" y="34" width="58" height="36" rx="6" fill="#0F172A" />
          <text x="203" y="50" textAnchor="middle" fontSize="10" fontWeight="bold" fill={result.isOverpressurized ? "#F87171" : "#34D399"}>
            {result.pressureKpa} kPa
          </text>
          <text x="203" y="63" textAnchor="middle" fontSize="8" fill="#94A3B8">
            V={result.volumeL} L
          </text>
        </svg>

        {result.isOverpressurized && (
          <div className="mt-1 px-3 py-1 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs font-bold text-red-700 dark:text-red-300">
            {isKm ? "ប្រយ័ត្ន! សម្ពាធលើស 420 kPa!" : "Warning: Over-pressurized (>420 kPa)!"}
          </div>
        )}
      </div>

      {/* Live Curve & Constants */}
      <div className="md:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-col justify-between">
        <div>
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
            {result.mode === "boyle"
              ? isKm ? "ក្រាប Boyle (P ធៀបនឹង V)" : "Boyle Curve (P vs. V)"
              : isKm ? "ក្រាប Charles (V ធៀបនឹង T)" : "Charles Curve (V vs. T)"}
          </div>
          <svg viewBox="0 0 180 140" className="w-full h-[145px] bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
            <line x1="26" y1="120" x2="168" y2="120" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="26" y1="12" x2="26" y2="120" stroke="#94A3B8" strokeWidth="1.2" />
            {points.map((pt, i) => {
              const cx =
                result.mode === "boyle"
                  ? 26 + (pt.volumeL / 6) * 136
                  : 26 + ((pt.temperatureK - 220) / 200) * 136;
              const cy =
                result.mode === "boyle"
                  ? Math.max(14, 120 - (pt.pressureKpa / 450) * 102)
                  : Math.max(14, 120 - (pt.volumeL / 6) * 102);
              return <circle key={i} cx={cx} cy={cy} r="3.5" fill="#0F766E" />;
            })}
          </svg>
        </div>

        <div className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">T (Kelvin):</span>
            <span className="font-mono font-bold">{result.temperatureK} K ({result.temperatureC} °C)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">P · V:</span>
            <span className="font-mono font-bold text-[#0F766E]">{result.pvProduct} kPa·L</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">V / T:</span>
            <span className="font-mono font-bold text-[#0F766E]">{result.vOverTRatio} L/K</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 12.4 Esterification & Saponification Reflux Bench
// ============================================================================
export function OrganicEsterBenchScene({
  locale,
  mode,
  temperatureC,
  refluxOn,
  hasCatalyst,
  result,
}: {
  locale: LabLocale;
  mode: OrganicReactionMode;
  temperatureC: number;
  refluxOn: boolean;
  hasCatalyst: boolean;
  result: EsterificationResult;
}) {
  const isKm = locale === "km";

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 flex justify-center">
          <svg viewBox="0 0 220 230" className="w-full max-w-[220px] h-[215px]">
            {/* Heating Mantle */}
            <rect x="65" y="182" width="90" height="24" rx="6" fill={temperatureC > 45 ? "#EA580C" : "#475569"} />
            <text x="110" y="198" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFFFFF">
              {temperatureC} °C
            </text>

            {/* Round-bottom Flask */}
            <circle cx="110" cy="148" r="38" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
            <path d="M74 152 A36 36 0 0 0 146 152 Z" fill={mode === "saponification" ? "#E2E8F0" : "#FEF3C7"} />
            {/* Ester floating layer */}
            {mode === "esterification" && result.yieldPercent > 5 && (
              <rect
                x="78"
                y="142"
                width="64"
                height={Math.min(14, 3 + result.yieldPercent / 6)}
                rx="3"
                fill={result.ester.layerColorHex}
              />
            )}

            {/* Reflux Condenser Column */}
            <rect
              x="98"
              y="26"
              width="24"
              height="88"
              rx="4"
              fill={refluxOn ? "#BAE6FD" : "#F1F5F9"}
              fillOpacity="0.65"
              stroke={refluxOn ? "#0284C7" : "#94A3B8"}
              strokeWidth="2"
            />
            <line x1="110" y1="22" x2="110" y2="116" stroke="#475569" strokeWidth="3" />
            <text x="155" y="70" fontSize="9" fontWeight="bold" fill={refluxOn ? "#0284C7" : "#64748B"}>
              {refluxOn ? (isKm ? "Reflux បើក" : "Reflux ON") : isKm ? "Reflux បិទ" : "Reflux OFF"}
            </text>
          </svg>
        </div>

        <div className="md:col-span-6 space-y-2">
          <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 space-y-1.5">
            <div className="text-xs font-bold text-[#0F766E]">
              {mode === "esterification"
                ? isKm ? result.ester.esterNameKm : result.ester.esterNameEn
                : isKm ? "សាប៊ូ និងគ្លីសេរ៉ុល (Saponification)" : "Sodium Carboxylate Soap + Glycerol"}
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-300">
              {mode === "esterification" ? result.ester.formula : "R-COO⁻Na⁺ + Glycerol"}
            </div>
            <div className="text-xs text-slate-500">
              {mode === "esterification"
                ? `${isKm ? "ក្លិន:" : "Aroma:"} ${isKm ? result.ester.aromaKm : result.ester.aromaEn}`
                : `${isKm ? "បរិមាណសាប៊ូ:" : "Soap Yield:"} ${result.soapFormedG} g`}
            </div>
            <div className="text-sm font-black text-slate-900 dark:text-white">
              {isKm ? `ទិន្នផល: ${result.yieldPercent}%` : `Yield: ${result.yieldPercent}%`}
              {!hasCatalyst && mode === "esterification" && (
                <span className="ml-2 text-xs font-semibold text-amber-600">
                  ({isKm ? "គ្មានកាតាលីករ H₂SO₄" : "No H₂SO₄ catalyst"})
                </span>
              )}
            </div>
          </div>

          {result.isBoilOffHazard && (
            <div className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 p-2.5 text-xs font-bold text-red-700 dark:text-red-300">
              {isKm ? result.hazardMessageKm : result.hazardMessageEn}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 12.5 Mitosis Onion Root Tip 400x Bench
// ============================================================================
export function MitosisBenchScene({
  locale,
  cells,
  selectedCellId,
  classifications,
  onSelectCell,
}: {
  locale: LabLocale;
  cells: RootTipCell[];
  selectedCellId: string | null;
  classifications: Record<string, MitoticPhase>;
  onSelectCell: (id: string) => void;
}) {
  const isKm = locale === "km";

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4">
      <div className="text-xs text-slate-300 font-semibold text-center mb-3">
        {isKm
          ? "មីក្រូទស្សន៍ 400× ចុងឫសខ្ទឹមក្រហម — ចុចលើកោសិកានីមួយៗដើម្បីសម្គាល់វគ្គមីតូស"
          : "400× Onion Root Tip Squash — Tap a cell to inspect & classify its mitotic phase"}
      </div>
      <div className="grid grid-cols-5 gap-2 max-w-[340px] mx-auto">
        {cells.map((cell) => {
          const isSelected = cell.id === selectedCellId;
          const userGuess = classifications[cell.id];
          const isCorrect = userGuess === cell.truePhase;

          return (
            <button
              key={cell.id}
              type="button"
              onClick={() => onSelectCell(cell.id)}
              className={`h-14 rounded-xl border-2 flex items-center justify-center relative cursor-pointer transition bg-rose-100 ${
                isSelected
                  ? "border-[#0F766E] ring-2 ring-teal-400"
                  : userGuess
                    ? isCorrect
                      ? "border-emerald-500"
                      : "border-red-500"
                    : "border-rose-300 hover:border-teal-500"
              }`}
            >
              {/* Stylized chromosome visual per truePhase */}
              {cell.truePhase === "interphase" && (
                <span className="w-5 h-5 rounded-full bg-purple-700/80" />
              )}
              {cell.truePhase === "prophase" && (
                <span className="w-6 h-6 rounded-full border-2 border-dashed border-purple-900 bg-purple-500/40" />
              )}
              {cell.truePhase === "metaphase" && (
                <span className="w-7 h-1.5 rounded-full bg-purple-950" />
              )}
              {cell.truePhase === "anaphase" && (
                <div className="flex gap-2">
                  <span className="w-1.5 h-4 rounded bg-purple-900" />
                  <span className="w-1.5 h-4 rounded bg-purple-900" />
                </div>
              )}
              {cell.truePhase === "telophase" && (
                <div className="flex flex-col gap-1 items-center">
                  <span className="w-4 h-2.5 rounded-full bg-purple-900" />
                  <span className="w-6 h-0.5 bg-rose-500" />
                  <span className="w-4 h-2.5 rounded-full bg-purple-900" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 12.6 Mendelian Genetics & Punnett Square Bench
// ============================================================================
export function GeneticsBenchScene({
  locale,
  parent1,
  parent2,
  mode,
  monoResult,
  diResult,
  chiResult,
}: {
  locale: LabLocale;
  parent1: string;
  parent2: string;
  mode: "mono" | "di";
  monoResult: MonohybridResult | null;
  diResult: DihybridResult | null;
  chiResult: { chiSquare: number; degreesOfFreedom: number; passesAt05: boolean } | null;
}) {
  const isKm = locale === "km";
  const a1 = parent1.slice(0, 2).split("");
  const a2 = parent2.slice(0, 2).split("");

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
      {/* Punnett Square */}
      <div className="md:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
          {mode === "mono"
            ? isKm ? `តារាង Punnett (${parent1} × ${parent2})` : `Punnett Square (${parent1} × ${parent2})`
            : isKm ? "ឌីអ៊ីប្រ៊ីដ (AaBb × AaBb → 9:3:3:1)" : "Dihybrid Cross (AaBb × AaBb → 9:3:3:1)"}
        </div>
        {mode === "mono" ? (
          <div className="grid grid-cols-3 gap-1.5 text-center text-xs font-bold">
            <div />
            <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-[#0F766E]">{a1[0]}</div>
            <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-[#0F766E]">{a1[1]}</div>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700">{a2[0]}</div>
            <div className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 font-mono">
              {[a1[0], a2[0]].sort().join("")}
            </div>
            <div className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 font-mono">
              {[a1[1], a2[0]].sort().join("")}
            </div>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700">{a2[1]}</div>
            <div className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 font-mono">
              {[a1[0], a2[1]].sort().join("")}
            </div>
            <div className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 font-mono">
              {[a1[1], a2[1]].sort().join("")}
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-xs space-y-1">
            <div>A_B_ : <strong>9/16</strong> (56.25%)</div>
            <div>A_bb : <strong>3/16</strong> (18.75%)</div>
            <div>aaB_ : <strong>3/16</strong> (18.75%)</div>
            <div>aabb : <strong>1/16</strong> (6.25%)</div>
          </div>
        )}
      </div>

      {/* Stochastic Sample & Chi-Square */}
      <div className="md:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
        <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
          {isKm ? "លទ្ធផលបង្កាត់សំណាក និងតេស្ត Chi-Square (χ²)" : "Sampled Offspring & Chi-Square (χ²)"}
        </div>

        {mode === "mono" && monoResult && (
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-2.5">
              <div className="text-slate-500">{isKm ? "លក្ខណៈលេច" : "Dominant"}</div>
              <div className="text-base font-black text-emerald-700 dark:text-emerald-300">{monoResult.dominantCount}</div>
            </div>
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 p-2.5">
              <div className="text-slate-500">{isKm ? "លក្ខណៈអន់" : "Recessive"}</div>
              <div className="text-base font-black text-amber-700 dark:text-amber-300">{monoResult.recessiveCount}</div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-2.5">
              <div className="text-slate-500">AA / Aa / aa</div>
              <div className="text-xs font-mono font-bold mt-0.5">
                {monoResult.genotypes.AA}/{monoResult.genotypes.Aa}/{monoResult.genotypes.aa}
              </div>
            </div>
          </div>
        )}

        {mode === "di" && diResult && (
          <div className="grid grid-cols-4 gap-2 text-xs">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-2"><strong>AB:</strong> {diResult.AB}</div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-2"><strong>Ab:</strong> {diResult.Ab}</div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-2"><strong>aB:</strong> {diResult.aB}</div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-2"><strong>ab:</strong> {diResult.ab}</div>
          </div>
        )}

        {chiResult && (
          <div
            className={`rounded-xl px-3 py-2 text-xs font-bold border ${
              chiResult.passesAt05
                ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 text-emerald-700 dark:text-emerald-300"
                : "bg-amber-50 dark:bg-amber-950/40 border-amber-200 text-amber-700 dark:text-amber-300"
            }`}
          >
            χ² = {chiResult.chiSquare} (df={chiResult.degreesOfFreedom}) —{" "}
            {chiResult.passesAt05
              ? isKm ? "សមស្របតាមច្បាប់ម៉ង់ដែល (p > 0.05)" : "Fits Mendelian Ratio (p > 0.05)"
              : isKm ? "ខុសពីសមាមាត្ររំពឹងទុក (p ≤ 0.05)" : "Deviates from Expected Ratio (p ≤ 0.05)"}
          </div>
        )}
      </div>
    </div>
  );
}
