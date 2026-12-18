import React from "react";
import type { LabLocale } from "@lab-core/types";
import type {
  HookesLawResult,
  SpringType,
} from "@lab-engines/physics/src/hookes-law";
import type { ResonanceTubeResult } from "@lab-engines/physics/src/sound-resonance";
import type { FlameTestResult, CationId } from "@lab-engines/chemistry/src/flame-tests";
import type { LeafCondition, StomaCell } from "@lab-engines/biology/src/stomata";

// ============================================================================
// 10.1 Hooke's Law & Spring Constant 2.5D Bench
// ============================================================================
export function HookesLawBenchScene({
  locale,
  springType,
  massG,
  result,
  points,
}: {
  locale: LabLocale;
  springType: SpringType;
  massG: number;
  result: HookesLawResult;
  points: Array<{ forceN: number; extensionCm: number }>;
}) {
  const isKm = locale === "km";
  const coilCount = springType === "soft" ? 11 : springType === "medium" ? 12 : 14;
  const strokeW = springType === "soft" ? 2.4 : springType === "medium" ? 3.2 : 4.2;
  const topY = 48;
  const restPx = 72;
  const extPx = Math.min(135, result.measuredExtensionCm * 3.8);
  const bottomY = topY + restPx + extPx;

  // Build helical coil polyline
  const coilPoints: string[] = [`110,${topY - 10}`, `110,${topY}`];
  const stepY = (bottomY - topY) / coilCount;
  for (let i = 0; i < coilCount; i++) {
    const yMid1 = topY + i * stepY + stepY * 0.25;
    const yMid2 = topY + i * stepY + stepY * 0.75;
    coilPoints.push(`94,${yMid1.toFixed(1)}`, `126,${yMid2.toFixed(1)}`);
  }
  coilPoints.push(`110,${bottomY.toFixed(1)}`, `110,${(bottomY + 12).toFixed(1)}`);

  const springColor = result.isElasticLimitExceeded ? "#DC2626" : "#475569";

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
      {/* Left: 2.5D Spring & Ruler Rig */}
      <div className="md:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 p-3 flex items-center justify-center">
        <svg viewBox="0 0 260 310" className="w-full max-w-[260px] h-[280px]">
          {/* Stand Base & Rod */}
          <rect x="24" y="282" width="150" height="12" rx="4" fill="#334155" />
          <rect x="38" y="24" width="8" height="260" rx="3" fill="#64748B" />
          <rect x="38" y="32" width="86" height="8" rx="3" fill="#475569" />

          {/* Millimeter Ruler */}
          <rect x="158" y="42" width="34" height="232" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
          {[0, 5, 10, 15, 20, 25, 30, 35].map((cm) => {
            const ry = topY + restPx + cm * 3.8;
            if (ry > 268) return null;
            return (
              <g key={cm}>
                <line x1="158" y1={ry} x2="170" y2={ry} stroke="#92400E" strokeWidth="1.2" />
                <text x="173" y={ry + 3} fontSize="8" fill="#78350F" fontWeight="600">
                  {cm}
                </text>
              </g>
            );
          })}

          {/* Reference 0-extension dashed line */}
          <line
            x1="90"
            y1={topY + restPx}
            x2="158"
            y2={topY + restPx}
            stroke="#0F766E"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Dynamic Helical Spring */}
          <polyline
            points={coilPoints.join(" ")}
            fill="none"
            stroke={springColor}
            strokeWidth={strokeW}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Pointer arrow to ruler */}
          <line x1="110" y1={bottomY} x2="156" y2={bottomY} stroke="#0F766E" strokeWidth="1.5" />
          <polygon points={`156,${bottomY} 150,${bottomY - 3} 150,${bottomY + 3}`} fill="#0F766E" />

          {/* Slotted Brass Mass Hanger */}
          {massG > 0 && (
            <g>
              <rect
                x="92"
                y={bottomY + 12}
                width="36"
                height={Math.min(34, 12 + massG / 30)}
                rx="4"
                fill={result.isElasticLimitExceeded ? "#EF4444" : "#D97706"}
                stroke="#92400E"
                strokeWidth="1.2"
              />
              <text
                x="110"
                y={bottomY + 26}
                textAnchor="middle"
                fontSize="9"
                fontWeight="bold"
                fill="#FFFFFF"
              >
                {massG}g
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Right: Live F-DeltaX Plot */}
      <div className="md:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-col justify-between">
        <div>
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
            {isKm ? "ក្រាប F (N) ធៀបនឹង Δx (cm)" : "Live F (N) vs. Δx (cm)"}
          </div>
          <svg viewBox="0 0 180 150" className="w-full h-[160px] bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
            <line x1="28" y1="125" x2="168" y2="125" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="28" y1="12" x2="28" y2="125" stroke="#94A3B8" strokeWidth="1.2" />
            <text x="98" y="142" textAnchor="middle" fontSize="8" fill="#64748B">Δx (cm)</text>
            <text x="10" y="68" textAnchor="middle" fontSize="8" fill="#64748B" transform="rotate(-90 10 68)">F (N)</text>
            {points.map((pt, idx) => {
              const cx = Math.min(164, 28 + (pt.extensionCm / 35) * 136);
              const cy = Math.max(16, 125 - (pt.forceN / 7) * 108);
              return (
                <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="1" />
              );
            })}
            {/* Current live point */}
            {massG > 0 && (
              <circle
                cx={Math.min(164, 28 + (result.measuredExtensionCm / 35) * 136)}
                cy={Math.max(16, 125 - (result.forceN / 7) * 108)}
                r="4.5"
                fill={result.isElasticLimitExceeded ? "#DC2626" : "#F59E0B"}
              />
            )}
          </svg>
        </div>

        <div className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">{isKm ? "កម្លាំង F:" : "Force F:"}</span>
            <span className="font-mono font-bold text-slate-900 dark:text-white">{result.forceN.toFixed(2)} N</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">{isKm ? "ការលូតវែង Δx:" : "Extension Δx:"}</span>
            <span className="font-mono font-bold text-[#0F766E]">{result.measuredExtensionCm.toFixed(2)} cm</span>
          </div>
          {result.isElasticLimitExceeded && (
            <div className="rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 px-2 py-1 text-[11px] font-semibold text-red-700 dark:text-red-300">
              {isKm
                ? `លើសដែនអេឡាស្ទិក! ខូចទ្រង់ទ្រាយ +${result.permanentSetCm} cm`
                : `Elastic limit exceeded! Permanent set: +${result.permanentSetCm} cm`}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10.2 Flame Tests for Metal Cations 2.5D Bench
// ============================================================================
export function FlameTestsBenchScene({
  locale,
  selectedCation,
  wireCleaned,
  inFlame,
  cobaltGlass,
  result,
  onCleanWire,
  onToggleFlame,
}: {
  locale: LabLocale;
  selectedCation: CationId;
  wireCleaned: boolean;
  inFlame: boolean;
  cobaltGlass: boolean;
  result: FlameTestResult;
  onCleanWire: () => void;
  onToggleFlame: () => void;
}) {
  const isKm = locale === "km";
  const activeFlameColor = inFlame ? result.flameColorHex : "#38BDF8";
  const innerCone = inFlame ? result.innerConeHex : "#0284C7";

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 relative overflow-hidden">
      {/* Cobalt Glass Filter Overlay */}
      {cobaltGlass && (
        <div className="absolute inset-0 bg-blue-700/35 pointer-events-none border-4 border-blue-400/50 rounded-2xl z-10 flex items-start justify-end p-3">
          <span className="px-2 py-0.5 rounded-md bg-blue-900/90 text-blue-100 text-[11px] font-bold">
            {isKm ? "កញ្ចក់កូបាល់ពណ៌ខៀវ" : "Cobalt Blue Glass Active"}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Burner & Wire SVG */}
        <div className="md:col-span-7 flex justify-center">
          <svg viewBox="0 0 260 220" className="w-full max-w-[260px] h-[220px]">
            {/* HCl Wash Beaker on left */}
            <g className="cursor-pointer" onClick={onCleanWire}>
              <rect x="18" y="135" width="46" height="58" rx="4" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x="20" y="155" width="42" height="36" rx="2" fill="#BAE6FD" fillOpacity="0.45" />
              <text x="41" y="176" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#E0F2FE">HCl</text>
              <text x="41" y="206" textAnchor="middle" fontSize="8" fill="#94A3B8">
                {isKm ? "ចុចលាង" : "Tap to Wash"}
              </text>
            </g>

            {/* Bunsen Burner */}
            <rect x="115" y="185" width="50" height="12" rx="3" fill="#475569" />
            <rect x="133" y="130" width="14" height="56" rx="2" fill="#64748B" />

            {/* Outer & Inner Flame */}
            <path
              d="M140 36 C162 72, 160 118, 140 130 C120 118, 118 72, 140 36 Z"
              fill={activeFlameColor}
              fillOpacity={inFlame ? 0.9 : 0.65}
            />
            <path
              d="M140 74 C150 96, 149 120, 140 130 C131 120, 130 96, 140 74 Z"
              fill={innerCone}
              fillOpacity={0.9}
            />

            {/* Nichrome Wire Loop */}
            <g
              className="cursor-pointer"
              transform={inFlame ? "translate(0, 0)" : "translate(38, 18)"}
              onClick={onToggleFlame}
            >
              <line x1="215" y1="108" x2="148" y2="88" stroke="#CBD5E1" strokeWidth="2.5" />
              <circle cx="144" cy="87" r="5" fill="none" stroke="#E2E8F0" strokeWidth="2" />
              <rect x="205" y="102" width="38" height="12" rx="4" fill="#0F766E" />
            </g>
          </svg>
        </div>

        {/* Live Emission Readout */}
        <div className="md:col-span-5 space-y-2 text-white">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 space-y-1.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
              {isKm ? "លទ្ធផលអណ្តាតភ្លើង" : "Flame Observation"}
            </div>
            <div className="flex items-center gap-2">
              <span
                className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                style={{ backgroundColor: inFlame ? result.flameColorHex : "#38BDF8" }}
              />
              <span className="text-sm font-bold">
                {inFlame
                  ? isKm
                    ? result.observedColorKm
                    : result.observedColorEn
                  : isKm
                    ? "អណ្តាតភ្លើងខៀវស្អាត (មិនទាន់ដាក់លួស)"
                    : "Clean Blue Cone (Wire outside flame)"}
              </span>
            </div>
            <div className="text-xs text-slate-400">
              {isKm ? "សំណាក:" : "Sample:"}{" "}
              <span className="font-mono text-slate-200">{selectedCation}</span> ·{" "}
              {wireCleaned ? (
                <span className="text-emerald-400">{isKm ? "លួសស្អាត (HCl)" : "Wire Clean"}</span>
              ) : (
                <span className="text-amber-400">{isKm ? "មិនទាន់លាង HCl" : "Needs HCl Wash"}</span>
              )}
            </div>
            {inFlame && result.isContaminated && (
              <div className="text-[11px] text-amber-300 bg-amber-950/60 border border-amber-800 rounded-lg px-2 py-1">
                {result.contaminationReason}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10.3 Osmosis in Potato Cylinders 2.5D Bench + Cellular Inset
// ============================================================================
export function OsmosisBenchScene({
  locale,
  molarity,
  durationMin,
  initialMassG,
  finalMassG,
  percentChange,
  tonicity,
}: {
  locale: LabLocale;
  molarity: number;
  durationMin: number;
  initialMassG: number;
  finalMassG: number;
  percentChange: number;
  tonicity: "hypotonic" | "isotonic" | "hypertonic";
}) {
  const isKm = locale === "km";
  const scaleW = 1 + (percentChange / 100) * 0.9;
  const vacuoleScale = tonicity === "hypotonic" ? 1.12 : tonicity === "hypertonic" ? 0.62 : 0.92;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
      {/* Beaker & Potato Cylinder */}
      <div className="md:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 flex flex-col items-center justify-center">
        <svg viewBox="0 0 220 185" className="w-full max-w-[220px] h-[180px]">
          <rect x="48" y="34" width="124" height="132" rx="8" fill="#FFFFFF" fillOpacity="0.6" stroke="#64748B" strokeWidth="2" />
          <rect x="51" y="64" width="118" height="99" rx="4" fill="#E0F2FE" fillOpacity="0.75" />
          {/* Potato Cylinder */}
          <g transform={`translate(110, 122) scale(${scaleW.toFixed(3)}, ${scaleW.toFixed(3)})`}>
            <rect x="-36" y="-12" width="72" height="24" rx="8" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
          </g>
          <text x="110" y="54" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369A1">
            {molarity.toFixed(2)} M Sucrose · {durationMin} min
          </text>
        </svg>
        <div className="flex items-center gap-4 text-xs mt-1">
          <span className="text-slate-500">
            {isKm ? "ម៉ាសដើម:" : "Initial:"} <strong className="font-mono">{initialMassG.toFixed(2)} g</strong>
          </span>
          <span className="text-slate-900 dark:text-white">
            {isKm ? "ម៉ាសចុងក្រោយ:" : "Final:"}{" "}
            <strong className="font-mono text-[#0F766E]">{finalMassG.toFixed(3)} g</strong>{" "}
            <span className={percentChange >= 0 ? "text-emerald-600 font-bold" : "text-rose-600 font-bold"}>
              ({percentChange >= 0 ? "+" : ""}
              {percentChange.toFixed(2)}%)
            </span>
          </span>
        </div>
      </div>

      {/* Cellular Inset */}
      <div className="md:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-col items-center justify-center">
        <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
          {isKm ? "ទិដ្ឋភាពកោសិកា (Cellular Inset)" : "Cellular Inset (400×)"}
        </div>
        <svg viewBox="0 0 140 120" className="w-full max-w-[140px] h-[115px]">
          <rect x="18" y="14" width="104" height="92" rx="14" fill="#DCFCE7" stroke="#15803D" strokeWidth="3" />
          {/* Plasma membrane + vacuole */}
          <g transform={`translate(70, 60) scale(${vacuoleScale})`}>
            <rect x="-42" y="-36" width="84" height="72" rx="12" fill="#86EFAC" stroke="#16A34A" strokeWidth="1.5" />
            <ellipse cx="0" cy="0" rx="28" ry="20" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
          </g>
        </svg>
        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/50 text-[#0F766E]">
          {tonicity}
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 11.1 Speed of Sound Resonance Tube 2.5D Bench
// ============================================================================
export function SoundResonanceBenchScene({
  locale,
  frequencyHz,
  airColumnCm,
  isPlaying,
  result,
}: {
  locale: LabLocale;
  frequencyHz: number;
  airColumnCm: number;
  isPlaying: boolean;
  result: ResonanceTubeResult;
}) {
  const isKm = locale === "km";
  const maxTubeCm = 90;
  const airHeightPx = Math.min(180, (airColumnCm / maxTubeCm) * 180);
  const waterTopY = 38 + airHeightPx;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
      <div className="md:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3 flex justify-center">
        <svg viewBox="0 0 220 250" className="w-full max-w-[220px] h-[230px]">
          {/* Tuning Fork */}
          <g className={isPlaying ? "animate-pulse" : ""}>
            <rect x="108" y="18" width="4" height="14" fill="#475569" />
            <path d="M98 4 L98 18 L122 18 L122 4" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
            <text x="148" y="16" fontSize="9" fontWeight="bold" fill="#0F766E">
              {frequencyHz} Hz
            </text>
          </g>

          {/* Glass Resonance Tube */}
          <rect x="92" y="38" width="36" height="186" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          {/* Water Column */}
          <rect
            x="94"
            y={waterTopY}
            width="32"
            height={Math.max(4, 222 - waterTopY)}
            fill="#38BDF8"
            fillOpacity="0.6"
          />

          {/* Standing wave envelope when playing */}
          {isPlaying && (
            <path
              d={`M110 38 Q ${110 + 12 * result.intensity} ${(38 + waterTopY) / 2}, 110 ${waterTopY}`}
              fill="none"
              stroke={result.isAtResonance ? "#16A34A" : "#F59E0B"}
              strokeWidth="2"
            />
          )}

          {/* Scale readout */}
          <line x1="132" y1="38" x2="132" y2="224" stroke="#94A3B8" strokeWidth="1" />
          <line x1="128" y1={waterTopY} x2="140" y2={waterTopY} stroke="#0F766E" strokeWidth="2" />
          <text x="144" y={waterTopY + 3} fontSize="10" fontWeight="bold" fill="#0F766E">
            L = {airColumnCm.toFixed(1)} cm
          </text>
        </svg>
      </div>

      <div className="md:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2.5">
        <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
          {isKm ? "កម្រិតសំឡេងរ៉េសូណង់" : "Resonance Sound Meter"}
        </div>
        <div className="w-full h-4 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full transition-all duration-100"
            style={{
              width: `${Math.round(result.intensity * 100)}%`,
              backgroundColor: result.isAtResonance ? "#16A34A" : "#F59E0B",
            }}
          />
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">{isKm ? "អាំងតង់ស៊ីតេ:" : "Intensity:"}</span>
          <span className="font-mono font-bold">
            {Math.round(result.intensity * 100)}%{" "}
            {result.isAtResonance && (
              <span className="text-emerald-600">
                ({isKm ? `រ៉េសូណង់ទី ${result.nearestHarmonic}` : `Resonance #${result.nearestHarmonic}`})
              </span>
            )}
          </span>
        </div>
        <div className="text-[11px] text-slate-500">
          {isKm
            ? "ស្តាប់សំឡេងឮខ្លាំងបំផុតនៅ L₁ និង L₂ រួចគណនា v = 2f(L₂ - L₁)។"
            : "Listen for the sharpest volume peaks at L₁ and L₂, then compute v = 2f(L₂ - L₁)."}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 11.2 Chemical Kinetics Thiosulfate Clock Top-Down 'X' Bench
// ============================================================================
export function ThiosulfateClockBenchScene({
  locale,
  elapsedS,
  expectedCrossS,
  stopped,
}: {
  locale: LabLocale;
  elapsedS: number;
  expectedCrossS: number;
  stopped: boolean;
}) {
  const isKm = locale === "km";
  const progress = Math.min(1, elapsedS / Math.max(0.5, expectedCrossS));
  // Colloidal sulfur turbidity rises smoothly
  const turbidity = Math.min(0.97, Math.pow(progress, 1.7));

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 flex flex-col items-center">
      <div className="text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">
        {isKm ? "ទិដ្ឋភាពពីលើ៖ កែវលើសញ្ញា 'X' (Na₂S₂O₃ + HCl)" : "Top-Down View: Flask over 'X' Mark (Na₂S₂O₃ + HCl)"}
      </div>
      <div className="relative w-44 h-44 rounded-2xl bg-white border-2 border-slate-300 shadow-inner flex items-center justify-center">
        {/* Bold black X under the flask */}
        <span className="text-5xl font-black text-slate-900 select-none">✕</span>

        {/* Flask circle + sulfur precipitate */}
        <div
          className="absolute inset-4 rounded-full border-4 border-slate-400/70 transition-colors"
          style={{
            backgroundColor: `rgba(250, 240, 175, ${turbidity.toFixed(3)})`,
          }}
        />
      </div>
      <div className="mt-3 flex items-center gap-4 text-xs">
        <span className="font-mono text-lg font-black text-slate-900 dark:text-white">
          {elapsedS.toFixed(2)} s
        </span>
        {stopped && (
          <span className="px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-[#0F766E] font-bold">
            {isKm ? `កំហាប់ពេលពិត: ${expectedCrossS.toFixed(2)} s` : `True disappearance: ${expectedCrossS.toFixed(2)} s`}
          </span>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 11.3 Leaf Stomata Count 400x Microscope Field Bench
// ============================================================================
export function StomataBenchScene({
  locale,
  condition,
  cells,
  countedIds,
  peeled,
  onToggleCell,
}: {
  locale: LabLocale;
  condition: LeafCondition;
  cells: StomaCell[];
  countedIds: string[];
  peeled: boolean;
  onToggleCell: (id: string) => void;
}) {
  const isKm = locale === "km";

  if (!peeled) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-8 text-center space-y-2">
        <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
          {isKm ? "ស្លាយមិនទាន់បកអេពីឌែម" : "Slide Not Prepared Yet"}
        </div>
        <p className="text-xs text-slate-500">
          {isKm
            ? "សូមចុចប៊ូតុង 'លាបថ្នាំក្រចក និងបកដាក់ស្លាយ' ដើម្បីសង្កេតក្រោមមីក្រូទស្សន៍ 400×។"
            : "Tap 'Apply Nail Polish & Peel Epidermis' below to view stomata at 400×."}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 flex flex-col items-center">
      <div className="text-xs text-slate-300 font-semibold mb-2">
        {isKm
          ? `មីក្រូទស្សន៍ 400× (${condition.replace("_", " ")}) — ចុចលើស្តូម៉ាតដើម្បីរាប់`
          : `400× Field View (${condition.replace("_", " ")}) — Tap each stoma to count`}
      </div>
      <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full border-4 border-slate-700 bg-emerald-100 overflow-hidden shadow-inner">
        {cells.map((cell) => {
          const counted = countedIds.includes(cell.id);
          return (
            <button
              key={cell.id}
              type="button"
              onClick={() => onToggleCell(cell.id)}
              style={{
                left: `${cell.xPct}%`,
                top: `${cell.yPct}%`,
                transform: `translate(-50%, -50%) rotate(${cell.rotationDeg}deg)`,
              }}
              aria-label={`Stoma ${cell.isOpen ? "open" : "closed"}`}
              className={`absolute w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition ${
                counted ? "ring-2 ring-[#0F766E] bg-teal-500/20" : "hover:bg-emerald-300/30"
              }`}
            >
              {/* Guard cells + pore */}
              <span
                className={`block w-4 h-2.5 rounded-full border-2 ${
                  cell.isOpen
                    ? "border-emerald-800 bg-emerald-950"
                    : "border-emerald-700 bg-emerald-400"
                }`}
              />
            </button>
          );
        })}
      </div>
      <div className="mt-2 text-xs text-slate-300">
        {isKm ? "បានរាប់:" : "Counted:"}{" "}
        <strong className="font-mono text-emerald-400">
          {countedIds.length} / {cells.length}
        </strong>
      </div>
    </div>
  );
}
