// ==============================================================================
// @sciencekh/lab-render — 2.5D Density & Water Displacement Bench (Lab 7.3)
// Digital scale (0.1 g), 100 mL graduated cylinder, & zoomed meniscus loupe.
// ==============================================================================

import type { LabLocale } from "@lab-core/types";
import { formatLabNumber } from "@lab-core/i18n";
import type { SolidSample } from "@lab-engines/physics/src/density";

export interface DensityBenchSceneProps {
  sample: SolidSample;
  onScale: boolean;
  submerged: boolean;
  waterLevelMl: number;
  cracked: boolean;
  locale: LabLocale;
  khmerNumerals?: boolean;
  onPlaceOnScale: () => void;
  onLowerIntoWater: () => void;
}

export function DensityBenchScene({
  sample,
  onScale,
  submerged,
  waterLevelMl,
  cracked,
  locale,
  khmerNumerals = false,
  onPlaceOnScale,
  onLowerIntoWater,
}: DensityBenchSceneProps) {
  const isKhmer = locale === "km";
  const waterTopY = 290 - (Math.min(100, waterLevelMl) / 100) * 190;

  return (
    <div className="relative w-full h-full min-h-[340px] rounded-xl overflow-hidden bg-[#F8FAFC] border border-slate-200 select-none">
      <svg viewBox="0 0 640 380" className="w-full h-full block" role="img" aria-label="Density Bench">
        <rect x="0" y="0" width="640" height="330" fill="#F8FAFC" />
        <polygon points="0,330 640,330 640,380 0,380" fill="#CBD5E1" />
        <line x1="0" y1="330" x2="640" y2="330" stroke="#94A3B8" strokeWidth="2" />

        {/* Digital Scale */}
        <g onClick={onPlaceOnScale} className="cursor-pointer">
          <rect x="70" y="275" width="150" height="55" rx="8" fill="#334155" />
          <rect x="85" y="264" width="120" height="10" rx="3" fill="#94A3B8" />
          <rect x="95" y="290" width="100" height="28" rx="4" fill="#0F172A" />
          <text x="145" y="309" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="700" fill="#34D399">
            {onScale ? formatLabNumber(sample.massG, { decimals: 1, khmerNumerals }) : "0.0"} g
          </text>
          {onScale && (
            <rect x="125" y="232" width="40" height="32" rx="6" fill="#64748B" stroke="#1E293B" strokeWidth="1.5" />
          )}
          <text x="145" y="352" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKhmer ? "ជញ្ជីងឌីជីថល" : "Digital Balance (Tap)"}
          </text>
        </g>

        {/* 100 mL Graduated Cylinder */}
        <g onClick={onLowerIntoWater} className="cursor-pointer">
          <rect x="300" y="88" width="60" height="232" rx="4" fill="#E0F2FE" fillOpacity="0.35" stroke="#475569" strokeWidth="2" />
          <rect x="285" y="316" width="90" height="14" rx="4" fill="#64748B" />
          <rect x="302" y={waterTopY} width="56" height={316 - waterTopY} fill="#38BDF8" fillOpacity="0.45" />
          <path d={`M 302 ${waterTopY} Q 330 ${waterTopY + 5} 358 ${waterTopY}`} fill="none" stroke="#0284C7" strokeWidth="2" />

          {[20, 40, 60, 80, 100].map((ml) => {
            const ty = 290 - (ml / 100) * 190;
            return (
              <g key={`cyl-${ml}`}>
                <line x1="300" y1={ty} x2="314" y2={ty} stroke="#334155" strokeWidth="1.2" />
                <text x="275" y={ty + 4} fontSize="10" fontFamily="monospace" fill="#334155">{ml}</text>
              </g>
            );
          })}

          {submerged && (
            <rect x="315" y="280" width="30" height="28" rx="6" fill="#475569" stroke="#0F172A" strokeWidth="1.5" />
          )}
          {cracked && (
            <path d="M 310 150 L 345 210 L 320 270" stroke="#DC2626" strokeWidth="2.5" fill="none" />
          )}
          <text x="330" y="352" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKhmer ? "ស៊ីឡាំងក្រិត 100 mL" : "100 mL Cylinder (Tap)"}
          </text>
        </g>

        {/* Meniscus Loupe */}
        <g transform="translate(430, 60)">
          <rect width="180" height="120" rx="12" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <text x="14" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKhmer ? "អានម៉េនីស (mL)" : "Meniscus Reading"}
          </text>
          <text x="90" y="74" textAnchor="middle" fontSize="24" fontFamily="monospace" fontWeight="700" fill="#0284C7">
            {formatLabNumber(waterLevelMl, { decimals: 1, khmerNumerals })} mL
          </text>
        </g>
      </svg>
    </div>
  );
}
