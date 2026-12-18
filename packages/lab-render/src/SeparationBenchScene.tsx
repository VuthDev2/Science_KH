// ==============================================================================
// @sciencekh/lab-render — 2.5D Mixture Separation Bench (Lab 7.2)
// Magnet sweep (Fe), Water/Stir (NaCl), Filtration (SiO2), Evaporation (NaCl)
// ==============================================================================

import type { LabLocale } from "@lab-core/types";
import type { SeparationState } from "@lab-engines/chemistry/src/separation";

export interface SeparationBenchSceneProps {
  state: SeparationState;
  flameIntensity: "gentle" | "high";
  locale: LabLocale;
  onSweepMagnet: () => void;
  onAddWater: () => void;
  onFilter: () => void;
  onHeat: () => void;
}

export function SeparationBenchScene({
  state,
  flameIntensity,
  locale,
  onSweepMagnet,
  onAddWater,
  onFilter,
  onHeat,
}: SeparationBenchSceneProps) {
  const isKhmer = locale === "km";

  return (
    <div className="relative w-full h-full min-h-[340px] rounded-xl overflow-hidden bg-[#F8FAFC] border border-slate-200 select-none">
      <svg viewBox="0 0 640 380" className="w-full h-full block" role="img" aria-label="Separation Bench">
        <rect x="0" y="0" width="640" height="330" fill="#F8FAFC" />
        <polygon points="0,330 640,330 640,380 0,380" fill="#CBD5E1" />
        <line x1="0" y1="330" x2="640" y2="330" stroke="#94A3B8" strokeWidth="2" />

        {/* Station 1: Mixture Dish + Bar Magnet */}
        <g onClick={onSweepMagnet} className="cursor-pointer">
          <ellipse cx="105" cy="316" rx="58" ry="12" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
          {/* Sand & Salt granules */}
          <circle cx="90" cy="314" r="3" fill="#D97706" />
          <circle cx="115" cy="316" r="3" fill="#D97706" />
          <circle cx="102" cy="312" r="2.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="0.6" />
          {/* Iron filings disappear once magnet swept */}
          {state.ironRemovedG === 0 && (
            <g fill="#1E293B">
              <circle cx="82" cy="316" r="2.5" />
              <circle cx="96" cy="317" r="2.5" />
              <circle cx="110" cy="313" r="2.5" />
              <circle cx="124" cy="316" r="2.5" />
            </g>
          )}
          {/* Bar Magnet */}
          <g transform={state.ironRemovedG > 0 ? "translate(65, 195)" : "translate(65, 245)"}>
            <rect x="0" y="0" width="40" height="16" rx="2" fill="#DC2626" />
            <rect x="40" y="0" width="40" height="16" rx="2" fill="#2563EB" />
            <text x="16" y="12" fontSize="10" fontWeight="700" fill="#FFFFFF">N</text>
            <text x="56" y="12" fontSize="10" fontWeight="700" fill="#FFFFFF">S</text>
          </g>
          <text x="105" y="352" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKhmer ? "១. ឆក់ដែក (Fe)" : "1. Magnet (Fe)"}
          </text>
        </g>

        {/* Station 2: Dissolving Beaker */}
        <g onClick={onAddWater} className="cursor-pointer">
          <rect x="210" y="210" width="84" height="110" rx="6" fill="#E0F2FE" fillOpacity="0.4" stroke="#64748B" strokeWidth="1.8" />
          {state.waterAddedMl > 0 && (
            <rect x="212" y="245" width="80" height="73" rx="4" fill="#BAE6FD" fillOpacity="0.7" />
          )}
          <text x="252" y="352" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKhmer ? "២. រំលាយ + H₂O" : "2. Dissolve H₂O"}
          </text>
        </g>

        {/* Station 3: Filter Funnel */}
        <g onClick={onFilter} className="cursor-pointer">
          <polygon points="348,180 432,180 396,245 384,245" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.6" />
          <rect x="364" y="248" width="52" height="72" rx="4" fill="#E0F2FE" fillOpacity="0.4" stroke="#64748B" strokeWidth="1.6" />
          {state.filtered && (
            <>
              <ellipse cx="390" cy="200" rx="18" ry="5" fill="#D97706" />
              <rect x="366" y="280" width="48" height="38" fill="#BAE6FD" fillOpacity="0.75" />
            </>
          )}
          <text x="390" y="352" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKhmer ? "៣. ច្រោះ (SiO₂)" : "3. Filter SiO₂"}
          </text>
        </g>

        {/* Station 4: Evaporating Dish + Burner */}
        <g onClick={onHeat} className="cursor-pointer">
          <path d="M 490 230 Q 535 262 580 230 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          {state.saltCrystalsG > 0 && (
            <g fill="#FFFFFF" stroke="#94A3B8" strokeWidth="0.8">
              <rect x="520" y="232" width="7" height="7" />
              <rect x="532" y="234" width="6" height="6" />
              <rect x="542" y="231" width="7" height="7" />
            </g>
          )}
          {/* Burner & Flame */}
          <rect x="522" y="284" width="26" height="36" rx="3" fill="#475569" />
          {state.evaporatedPct > 0 && (
            <path
              d={flameIntensity === "high" ? "M 526 284 Q 535 246 544 284 Z" : "M 528 284 Q 535 260 542 284 Z"}
              fill={flameIntensity === "high" ? "#F97316" : "#38BDF8"}
            />
          )}
          <text x="535" y="352" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKhmer ? "៤. រំហួត (NaCl)" : "4. Evaporate NaCl"}
          </text>
        </g>
      </svg>
    </div>
  );
}
