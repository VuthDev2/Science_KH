// ==============================================================================
// @sciencekh/lab-render — 2.5D Interactive Benches for Grades 8 & 9 (8.1–9.3)
// ==============================================================================

import type { LabLocale } from "@lab-core/types";
import { getIodineResultColor, type LeafStarchState } from "@lab-engines/biology/src/leaf-starch";
import type { FlowerDissectionState, FlowerLayer } from "@lab-engines/biology/src/flower-dissection";
import type { GasTestState } from "@lab-engines/chemistry/src/gas-tests";
import type { LeverSolution } from "@lab-engines/physics/src/simple-machines";
import type { CircuitSolution, CircuitTopology } from "@lab-engines/physics/src/circuits";

/** Lab 8.1 — Testing Green Leaf for Starch */
export function LeafStarchBenchScene({
  state,
  locale,
  onToggleBurner,
  onBoil,
  onEthanol,
  onIodine,
}: {
  state: LeafStarchState;
  locale: LabLocale;
  onToggleBurner: () => void;
  onBoil: () => void;
  onEthanol: () => void;
  onIodine: () => void;
}) {
  const isKm = locale === "km";
  const resultColor = getIodineResultColor(state);
  const leafFill =
    resultColor === "blue-black"
      ? "#1E1B4B"
      : resultColor === "yellow-brown"
        ? "#D97706"
        : state.ethanolDecolorized
          ? "#F1F5F9"
          : "#16A34A";

  return (
    <div className="rounded-xl overflow-hidden bg-[#F8FAFC] border border-slate-200 select-none">
      <svg viewBox="0 95 640 265" className="w-full h-auto block" role="img" aria-label="Leaf Starch Bench">
        <rect x="0" y="95" width="640" height="215" fill="#F8FAFC" />
        <polygon points="0,310 640,310 640,360 0,360" fill="#CBD5E1" />

        {/* Water Bath + Burner */}
        <g onClick={onBoil} className="cursor-pointer">
          <rect x="75" y="150" width="110" height="110" rx="8" fill="#E0F2FE" fillOpacity="0.5" stroke="#64748B" strokeWidth="1.8" />
          <rect x="77" y="190" width="106" height="68" fill="#BAE6FD" fillOpacity="0.65" />
          <text x="130" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKm ? "១. ទឹកពុះ (ចុច)" : "1. Boiling Water (Tap)"}
          </text>
        </g>

        <g onClick={onToggleBurner} className="cursor-pointer">
          <rect x="115" y="274" width="30" height="36" rx="4" fill="#334155" />
          {state.burnerOn && <path d="M 120 274 Q 130 245 140 274 Z" fill="#F97316" />}
          <text x="130" y="335" textAnchor="middle" fontSize="11" fontWeight="700" fill={state.burnerOn ? "#DC2626" : "#0F766E"}>
            {state.burnerOn ? (isKm ? "ភ្លើង៖ បើក (ចុចបិទ)" : "Burner: ON (Tap OFF)") : isKm ? "ភ្លើង៖ បិទ ✓" : "Burner: OFF ✓"}
          </text>
        </g>

        {/* Ethanol Tube */}
        <g onClick={onEthanol} className="cursor-pointer">
          <rect x="275" y="140" width="44" height="130" rx="22" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <rect x="277" y="195" width="40" height="72" rx="18" fill={state.ethanolDecolorized ? "#BBF7D0" : "#E2E8F0"} />
          <text x="297" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKm ? "២. អេតាណុល" : "2. Ethanol Bath"}
          </text>
        </g>

        {/* White Tile + Leaf + Iodine */}
        <g onClick={onIodine} className="cursor-pointer">
          <rect x="405" y="185" width="170" height="105" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
          <path d="M 440 245 Q 490 200 545 240 Q 490 280 440 245 Z" fill={leafFill} stroke="#334155" strokeWidth="1.4" />
          <text x="490" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKm ? "៣. បន្តក់អ៊ីយ៉ូត (I₂)" : "3. Drop Iodine (I₂)"}
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Lab 8.2 — O2 & CO2 Gas Preparation & Tests */
export function GasTestsBenchScene({
  state,
  locale,
  onGenerate,
  onSplint,
  onLimewater,
}: {
  state: GasTestState;
  locale: LabLocale;
  onGenerate: () => void;
  onSplint: () => void;
  onLimewater: () => void;
}) {
  const isKm = locale === "km";

  return (
    <div className="rounded-xl overflow-hidden bg-[#F8FAFC] border border-slate-200 select-none">
      <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label="Gas Tests Bench">
        <rect x="0" y="0" width="640" height="310" fill="#F8FAFC" />
        <polygon points="0,310 640,310 640,360 0,360" fill="#CBD5E1" />

        {/* Generator Flask */}
        <g onClick={onGenerate} className="cursor-pointer">
          <path d="M 105 180 L 105 215 L 70 295 L 175 295 L 140 215 L 140 180 Z" fill="#E0F2FE" fillOpacity="0.55" stroke="#475569" strokeWidth="1.8" />
          {state.stopperSealed && <rect x="103" y="172" width="38" height="14" rx="3" fill="#334155" />}
          <text x="122" y="335" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKm ? `១. បង្កើតឧស្ម័ន ${state.activeGas}` : `1. Generate ${state.activeGas}`}
          </text>
        </g>

        {/* Delivery Tube */}
        <path d="M 122 172 L 122 135 L 300 135 L 300 225" fill="none" stroke="#64748B" strokeWidth="4" />

        {/* Inverted Gas Collection Tube + Splint Test */}
        <g onClick={onSplint} className="cursor-pointer">
          <rect x="275" y="110" width="54" height="150" rx="22" fill={state.collectedPct > 0 ? "#DBEAFE" : "#F1F5F9"} stroke="#475569" strokeWidth="1.8" />
          {state.splintTestResult === "relight" && (
            <path d="M 294 210 Q 302 175 310 210 Z" fill="#F59E0B" />
          )}
          <text x="302" y="335" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKm ? "២. តេស្តឈើគូស" : "2. Splint Test"}
          </text>
        </g>

        {/* Limewater Tube */}
        <g onClick={onLimewater} className="cursor-pointer">
          <rect x="445" y="160" width="70" height="135" rx="8" fill={state.limewaterMilky ? "#F8FAFC" : "#E0F2FE"} stroke="#475569" strokeWidth="1.8" />
          <rect x="447" y="215" width="66" height="78" fill={state.limewaterMilky ? "#FFFFFF" : "#BAE6FD"} />
          <text x="480" y="335" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKm ? "៣. ទឹកកំបោរថ្លា Ca(OH)₂" : "3. Limewater Test"}
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Lab 8.3 — Torque Lever Balance */
export function SimpleMachinesBenchScene({
  solution,
  loadForceN,
  loadDistanceCm,
  effortForceN,
  effortDistanceCm,
  locale,
}: {
  solution: LeverSolution;
  loadForceN: number;
  loadDistanceCm: number;
  effortForceN: number;
  effortDistanceCm: number;
  locale: LabLocale;
}) {
  const isKm = locale === "km";
  const loadX = 320 - loadDistanceCm * 4.2;
  const effortX = 320 + effortDistanceCm * 4.2;

  return (
    <div className="rounded-xl overflow-hidden bg-[#F8FAFC] border border-slate-200 select-none">
      <svg viewBox="0 0 640 340" className="w-full h-full block" role="img" aria-label="Lever Bench">
        <rect x="0" y="0" width="640" height="295" fill="#F8FAFC" />
        <polygon points="0,295 640,295 640,340 0,340" fill="#CBD5E1" />

        {/* Fulcrum Triangle */}
        <polygon points="320,185 292,295 348,295" fill="#334155" />
        <circle cx="320" cy="40" r="12" fill={solution.isBalanced ? "#16A34A" : "#94A3B8"} />
        <text x="340" y="44" fontSize="11" fontWeight="700" fill="#0F172A">
          {solution.isBalanced ? (isKm ? "លំនឹង!" : "Balanced!") : isKm ? "មិនទាន់មានលំនឹង" : "Tilted"}
        </text>

        {/* Rotating Lever Beam */}
        <g transform={`rotate(${solution.tiltDeg}, 320, 185)`}>
          <rect x="80" y="177" width="480" height="14" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
          {/* Load Weight */}
          <rect x={loadX - 18} y="191" width="36" height="38" rx="4" fill="#2563EB" />
          <text x={loadX} y="214" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
            {loadForceN}N
          </text>
          {/* Effort Force Arrow */}
          <rect x={effortX - 18} y="191" width="36" height="38" rx="4" fill="#0F766E" />
          <text x={effortX} y="214" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
            {effortForceN}N
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Lab 9.1 — Hibiscus Flower Dissection */
export function FlowerDissectionBenchScene({
  state,
  locale,
  onPeel,
}: {
  state: FlowerDissectionState;
  locale: LabLocale;
  onPeel: (layer: FlowerLayer) => void;
}) {
  const isKm = locale === "km";
  const hasSepals = !state.removedLayers.includes("sepals");
  const hasPetals = !state.removedLayers.includes("petals");
  const hasStamen = !state.removedLayers.includes("stamen");
  const ovarySliced = state.removedLayers.includes("ovary-sliced");

  return (
    <div className="rounded-xl overflow-hidden bg-[#F8FAFC] border border-slate-200 select-none">
      <svg viewBox="0 0 640 340" className="w-full h-full block" role="img" aria-label="Hibiscus Dissection">
        <rect x="0" y="0" width="640" height="340" fill="#F8FAFC" />
        {/* Dissection Mat */}
        <rect x="60" y="30" width="520" height="280" rx="16" fill="#E0F2FE" stroke="#94A3B8" strokeWidth="2" />

        {/* Petals */}
        {hasPetals && (
          <g onClick={() => onPeel("petals")} className="cursor-pointer" fill="#E11D48" fillOpacity="0.85">
            <ellipse cx="260" cy="145" rx="58" ry="42" />
            <ellipse cx="380" cy="145" rx="58" ry="42" />
            <ellipse cx="320" cy="105" rx="46" ry="52" />
          </g>
        )}

        {/* Sepals */}
        {hasSepals && (
          <g onClick={() => onPeel("sepals")} className="cursor-pointer" fill="#16A34A">
            <polygon points="270,225 320,255 370,225 320,205" />
          </g>
        )}

        {/* Pistil & Ovary */}
        <g onClick={() => onPeel("ovary-sliced")} className="cursor-pointer">
          <ellipse cx="320" cy="205" rx="28" ry="34" fill={ovarySliced ? "#FECDD3" : "#4ADE80"} stroke="#15803D" strokeWidth="2" />
          <rect x="315" y="95" width="10" height="80" fill="#4ADE80" />
          {ovarySliced && (
            <g fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.2">
              <circle cx="312" cy="198" r="5" />
              <circle cx="328" cy="198" r="5" />
              <circle cx="312" cy="214" r="5" />
              <circle cx="328" cy="214" r="5" />
            </g>
          )}
        </g>

        {/* Staminal Tube */}
        {hasStamen && (
          <g onClick={() => onPeel("stamen")} className="cursor-pointer">
            <circle cx="298" cy="120" r="6" fill="#FACC15" />
            <circle cx="342" cy="120" r="6" fill="#FACC15" />
            <circle cx="304" cy="140" r="6" fill="#FACC15" />
            <circle cx="336" cy="140" r="6" fill="#FACC15" />
          </g>
        )}

        <text x="320" y="292" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
          {isKm ? "ចុចលើស្រទាប់ផ្កាដើម្បីបកចេញ និងវះអូវែ" : "Tap flower layers to peel & slice the ovary"}
        </text>
      </svg>
    </div>
  );
}

/** Lab 9.3 — Snap-Wire DC Circuit Bench */
export function CircuitBenchScene({
  topology,
  switchClosed,
  voltageV,
  r1Ohm,
  r2Ohm,
  solution,
  locale,
  onToggleSwitch,
}: {
  topology: CircuitTopology;
  switchClosed: boolean;
  voltageV: number;
  r1Ohm: number;
  r2Ohm: number;
  solution: CircuitSolution;
  locale: LabLocale;
  onToggleSwitch: () => void;
}) {
  const isKm = locale === "km";
  const bulbGlow = switchClosed && !solution.blownFuse ? Math.min(1, solution.powerW / 12) : 0;

  return (
    <div className="rounded-xl overflow-hidden bg-[#0F172A] border border-slate-800 select-none">
      <svg viewBox="0 0 640 340" className="w-full h-full block" role="img" aria-label="DC Circuit Bench">
        {/* Wires */}
        <path
          d="M 120 250 L 120 90 L 520 90 L 520 250 L 120 250"
          fill="none"
          stroke={switchClosed && !solution.blownFuse ? "#38BDF8" : "#475569"}
          strokeWidth="5"
        />
        {topology === "parallel" && (
          <line x1="360" y1="90" x2="360" y2="250" stroke={switchClosed && !solution.blownFuse ? "#38BDF8" : "#475569"} strokeWidth="4" />
        )}

        {/* Battery */}
        <rect x="92" y="145" width="56" height="50" rx="6" fill="#F59E0B" />
        <text x="120" y="175" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0F172A">
          {voltageV}V
        </text>

        {/* Toggle Switch */}
        <g onClick={onToggleSwitch} className="cursor-pointer">
          <rect x="200" y="72" width="60" height="36" rx="8" fill={switchClosed ? "#16A34A" : "#DC2626"} />
          <text x="230" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
            {switchClosed ? "ON" : "OFF"}
          </text>
        </g>

        {/* Bulb / R1 */}
        <circle cx="360" cy="170" r="26" fill={bulbGlow > 0 ? "#FACC15" : "#334155"} opacity={0.3 + bulbGlow * 0.7} />
        <text x="360" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
          R₁ {r1Ohm}Ω
        </text>

        {/* R2 */}
        {topology !== "single" && (
          <g>
            <rect x="490" y="145" width="60" height="44" rx="6" fill="#3B82F6" />
            <text x="520" y="171" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
              R₂ {r2Ohm}Ω
            </text>
          </g>
        )}

        {/* Ammeter Readout */}
        <rect x="255" y="232" width="130" height="36" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="320" y="255" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="700" fill={solution.blownFuse ? "#F87171" : "#34D399"}>
          {solution.blownFuse
            ? isKm ? "ឆេះហ្វុយស៊ីប!" : "FUSE BLOWN!"
            : `I = ${switchClosed ? solution.totalCurrentA : 0} A`}
        </text>
      </svg>
    </div>
  );
}
