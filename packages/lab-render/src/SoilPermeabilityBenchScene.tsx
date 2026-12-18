// ==============================================================================
// @sciencekh/lab-render — 2.5D Soil Permeability Bench (Lab 7.4)
// Simultaneous Sand, Loam, and Clay drainage with animated wet front.
// ==============================================================================

import type { LabLocale } from "@lab-core/types";
import { formatLabNumber } from "@lab-core/i18n";
import { computeSoilDrainage, type SoilType } from "@lab-engines/earth/src/soil";

export interface SoilPermeabilityBenchSceneProps {
  minutesElapsed: number;
  hasCottonPlug: boolean;
  locale: LabLocale;
  khmerNumerals?: boolean;
}

const SOILS: Array<{ id: SoilType; km: string; en: string; color: string; x: number }> = [
  { id: "sand", km: "ដីខ្សាច់", en: "Sand", color: "#FDE68A", x: 110 },
  { id: "loam", km: "ដីល្បាយ", en: "Garden Loam", color: "#A16207", x: 320 },
  { id: "clay", km: "ដីឥដ្ឋ", en: "Clay", color: "#9A3412", x: 530 },
];

export function SoilPermeabilityBenchScene({
  minutesElapsed,
  hasCottonPlug,
  locale,
  khmerNumerals = false,
}: SoilPermeabilityBenchSceneProps) {
  const isKhmer = locale === "km";

  return (
    <div className="relative w-full h-full min-h-[340px] rounded-xl overflow-hidden bg-[#F8FAFC] border border-slate-200 select-none">
      <svg viewBox="0 0 640 380" className="w-full h-full block" role="img" aria-label="Soil Permeability Bench">
        <rect x="0" y="0" width="640" height="330" fill="#F8FAFC" />
        <polygon points="0,330 640,330 640,380 0,380" fill="#CBD5E1" />
        <line x1="0" y1="330" x2="640" y2="330" stroke="#94A3B8" strokeWidth="2" />

        {SOILS.map((s) => {
          const res = computeSoilDrainage(s.id, minutesElapsed, 100, hasCottonPlug);
          const cupWaterH = Math.min(82, (res.drainedMl / 100) * 82);
          return (
            <g key={s.id} transform={`translate(${s.x}, 0)`}>
              {/* Funnel */}
              <polygon points="-50,70 50,70 12,165 -12,165" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.8" />
              {/* Soil inside funnel */}
              <polygon points="-38,95 38,95 14,155 -14,155" fill={s.color} opacity="0.85" />
              {/* Cotton plug */}
              {hasCottonPlug && <circle cx="0" cy="160" r="8" fill="#FFFFFF" stroke="#94A3B8" />}

              {/* Measuring Cup */}
              <rect x="-34" y="220" width="68" height="100" rx="6" fill="#E0F2FE" fillOpacity="0.35" stroke="#64748B" strokeWidth="1.8" />
              <rect
                x="-32"
                y={318 - cupWaterH}
                width="64"
                height={cupWaterH}
                fill={hasCottonPlug ? "#38BDF8" : "#92400E"}
                fillOpacity="0.65"
              />
              <text x="0" y="205" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#0F766E">
                {formatLabNumber(res.drainedMl, { decimals: 1, khmerNumerals })} mL
              </text>
              <text x="0" y="354" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
                {isKhmer ? s.km : s.en}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
