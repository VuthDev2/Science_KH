// ==============================================================================
// @sciencekh/lab-render — Interactive 2.5D Pendulum Game Bench
// Supports:
//   1. Drag-and-drop / tap assembly onto glowing snap sockets
//   2. Grab-and-pull the metal bob directly with mouse/touch & release to swing
//   3. Draggable meter ruler on the bench
// ==============================================================================

import { useRef, useState } from "react";
import type { LabLocale } from "@lab-core/types";
import { formatLabNumber } from "@lab-core/i18n";

export interface PendulumBenchSceneProps {
  thetaRad: number;
  lengthM: number;
  massKg: number;
  releaseAngleDeg: number;
  zoom: number;
  highlightTarget?: string;
  locale: LabLocale;
  khmerNumerals?: boolean;
  trailAngles?: number[];
  /** Placed apparatus parts: "stand" | "string" | "bob" | "protractor" */
  placedParts?: string[];
  onDropPart?: (partId: string) => void;
  onPullAngleChange?: (angleDeg: number) => void;
  onReleaseBob?: () => void;
}

const ALL_PARTS = ["stand", "string", "bob", "protractor"];

export function PendulumBenchScene({
  thetaRad,
  lengthM,
  massKg,
  releaseAngleDeg,
  zoom,
  highlightTarget,
  locale,
  khmerNumerals = false,
  trailAngles = [],
  placedParts = ALL_PARTS,
  onDropPart,
  onPullAngleChange,
  onReleaseBob,
}: PendulumBenchSceneProps) {
  const isKhmer = locale === "km";
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [draggingBob, setDraggingBob] = useState(false);
  const [draggingRuler, setDraggingRuler] = useState(false);
  const [rulerPos, setRulerPos] = useState({ x: 470, y: 74 });
  const rulerOffsetRef = useRef({ dx: 0, dy: 0 });

  const hasStand = placedParts.includes("stand");
  const hasString = placedParts.includes("string");
  const hasBob = placedParts.includes("bob");
  const hasProtractor = placedParts.includes("protractor");

  const pivotX = 320;
  const pivotY = 74;
  const pxPerMeter = 128 * zoom;
  const stringPx = Math.min(280, Math.max(48, lengthM * pxPerMeter));

  const bobX = pivotX + Math.sin(thetaRad) * stringPx;
  const bobY = pivotY + Math.cos(thetaRad) * stringPx;
  const bobRadius = 11 + massKg * 18;
  const currentAngleDeg = (thetaRad * 180) / Math.PI;
  const protractorHighlighted = highlightTarget === "protractor";

  const toSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 320, y: 200 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 640,
      y: ((clientY - rect.top) / rect.height) * 420,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draggingBob && onPullAngleChange) {
      const pt = toSvgCoords(e.clientX, e.clientY);
      const dx = pt.x - pivotX;
      const dy = Math.max(20, pt.y - pivotY);
      const deg = Math.round(
        Math.max(-75, Math.min(75, (Math.atan2(dx, dy) * 180) / Math.PI)),
      );
      onPullAngleChange(deg);
    } else if (draggingRuler) {
      const pt = toSvgCoords(e.clientX, e.clientY);
      setRulerPos({
        x: Math.max(20, Math.min(590, pt.x - rulerOffsetRef.current.dx)),
        y: Math.max(20, Math.min(120, pt.y - rulerOffsetRef.current.dy)),
      });
    }
  };

  const handlePointerUp = () => {
    if (draggingBob) {
      setDraggingBob(false);
      onReleaseBob?.();
    }
    if (draggingRuler) {
      setDraggingRuler(false);
    }
  };

  return (
    <div
      className="relative w-full h-full min-h-[380px] rounded-xl overflow-hidden bg-[#F1F5F9] border border-slate-200 select-none touch-none"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const partId = e.dataTransfer.getData("text/plain");
        if (partId && onDropPart) onDropPart(partId);
      }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 640 420"
        className="w-full h-full block"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        role="img"
        aria-label={isKhmer ? "តុពិសោធន៍ប៉ោលទោល" : "Interactive pendulum laboratory bench"}
      >
        <defs>
          <radialGradient id="bobMetal" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="35%" stopColor="#94A3B8" />
            <stop offset="85%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </radialGradient>
          <linearGradient id="standSteel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="45%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="benchTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="640" height="368" fill="#F8FAFC" />
        <g stroke="#E2E8F0" strokeWidth="1" opacity="0.7">
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="368" />
          ))}
          {[74, 148, 222, 296].map((y) => (
            <line key={`hy-${y}`} x1="0" y1={y} x2="640" y2={y} />
          ))}
        </g>

        <polygon points="0,368 640,368 640,420 0,420" fill="url(#benchTop)" />
        <line x1="0" y1="368" x2="640" y2="368" stroke="#94A3B8" strokeWidth="2" />

        {/* Glowing Snap Socket when Stand not yet placed */}
        {!hasStand && (
          <g
            onClick={() => onDropPart?.("stand")}
            className="cursor-pointer"
          >
            <rect
              x="120"
              y="340"
              width="130"
              height="36"
              rx="8"
              fill="#FEF3C7"
              fillOpacity="0.6"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <text x="185" y="362" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">
              {isKhmer ? "+ ដាក់ជើងទម្រ" : "+ Place Stand"}
            </text>
          </g>
        )}

        {/* Retort Stand */}
        {hasStand && (
          <g>
            <ellipse cx="184" cy="388" rx="70" ry="9" fill="#0F172A" opacity="0.14" />
            <rect x="122" y="370" width="124" height="16" rx="4" fill="#334155" />
            <rect x="122" y="366" width="124" height="8" rx="3" fill="#475569" />
            <rect x="152" y="48" width="10" height="320" rx="3" fill="url(#standSteel)" />
            <rect x="146" y="64" width="22" height="18" rx="4" fill="#1E293B" />
            <rect x="166" y="69" width="166" height="8" rx="3" fill="url(#standSteel)" />
            <circle cx="320" cy="74" r="6" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        )}

        {/* Glowing Socket for Protractor */}
        {hasStand && !hasProtractor && (
          <g onClick={() => onDropPart?.("protractor")} className="cursor-pointer">
            <path
              d={`M ${pivotX - 48} ${pivotY} A 48 48 0 0 0 ${pivotX + 48} ${pivotY} Z`}
              fill="#FEF3C7"
              fillOpacity="0.45"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
          </g>
        )}

        {/* Protractor */}
        {hasProtractor && (
          <g>
            {protractorHighlighted && (
              <circle
                cx={pivotX}
                cy={pivotY}
                r="58"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
                strokeDasharray="5 4"
              />
            )}
            <path
              d={`M ${pivotX - 48} ${pivotY} A 48 48 0 0 0 ${pivotX + 48} ${pivotY}`}
              fill="#FFFFFF"
              fillOpacity="0.72"
              stroke={protractorHighlighted ? "#D97706" : "#64748B"}
              strokeWidth="1.4"
            />
            {[-60, -45, -30, -15, 0, 15, 30, 45, 60].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={`deg-${deg}`}
                  x1={pivotX + Math.sin(rad) * 41}
                  y1={pivotY + Math.cos(rad) * 41}
                  x2={pivotX + Math.sin(rad) * 48}
                  y2={pivotY + Math.cos(rad) * 48}
                  stroke="#475569"
                  strokeWidth={deg === 0 ? "1.8" : "1"}
                />
              );
            })}
          </g>
        )}

        {/* Draggable Meter Ruler */}
        <g
          transform={`translate(${rulerPos.x}, ${rulerPos.y})`}
          className="cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            e.stopPropagation();
            const pt = toSvgCoords(e.clientX, e.clientY);
            rulerOffsetRef.current = { dx: pt.x - rulerPos.x, dy: pt.y - rulerPos.y };
            setDraggingRuler(true);
          }}
        >
          <rect x="0" y="0" width="26" height="260" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
          {[0, 0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0].map((m) => {
            const y = Math.min(252, m * 124);
            return (
              <g key={`tick-${m}`}>
                <line x1="0" y1={y} x2="9" y2={y} stroke="#92400E" strokeWidth="1.2" />
                <text x="11" y={y + 3} fontSize="8" fill="#78350F" fontFamily="monospace">
                  {formatLabNumber(m, { decimals: 1, khmerNumerals })}
                </text>
              </g>
            );
          })}
        </g>

        {/* Equilibrium line */}
        {hasString && (
          <line
            x1={pivotX}
            y1={pivotY}
            x2={pivotX}
            y2={pivotY + stringPx + 22}
            stroke="#94A3B8"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
        )}

        {/* Trail */}
        {hasBob &&
          trailAngles.length > 1 &&
          trailAngles.map((ang, idx) => (
            <circle
              key={`trail-${idx}`}
              cx={pivotX + Math.sin(ang) * stringPx}
              cy={pivotY + Math.cos(ang) * stringPx}
              r={Math.max(2, bobRadius * 0.24)}
              fill="#0F766E"
              opacity={(idx + 1) / (trailAngles.length * 4)}
            />
          ))}

        {/* String */}
        {hasString && (
          <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#334155" strokeWidth="2.2" />
        )}

        {/* Socket for Bob */}
        {hasString && !hasBob && (
          <g onClick={() => onDropPart?.("bob")} className="cursor-pointer">
            <circle
              cx={bobX}
              cy={bobY}
              r="16"
              fill="#FEF3C7"
              fillOpacity="0.65"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <text x={bobX} y={bobY + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
              +Bob
            </text>
          </g>
        )}

        {/* Bob (Directly Grabbable & Pullable!) */}
        {hasBob && (
          <g
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              e.stopPropagation();
              setDraggingBob(true);
            }}
          >
            <ellipse
              cx={bobX}
              cy={384}
              rx={Math.max(10, bobRadius * 0.95)}
              ry={4.5}
              fill="#0F172A"
              opacity="0.16"
            />
            <circle
              cx={bobX}
              cy={bobY}
              r={bobRadius}
              fill="url(#bobMetal)"
              stroke={draggingBob ? "#F59E0B" : "#0F172A"}
              strokeWidth={draggingBob ? "2.5" : "1"}
            />
          </g>
        )}

        {/* Live scale badge */}
        <g transform="translate(16, 16)">
          <rect width="176" height="52" rx="10" fill="#FFFFFF" fillOpacity="0.92" stroke="#CBD5E1" />
          <text x="12" y="21" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKhmer ? "មុំ θ:" : "Angle θ:"}{" "}
            {formatLabNumber(currentAngleDeg, { decimals: 1, khmerNumerals })}°
          </text>
          <text x="12" y="39" fontSize="10" fontWeight="600" fill="#475569">
            {hasBob
              ? isKhmer
                ? "ទាញប៉ោលដោយដៃ ហើយលែង!"
                : "Drag bob & release to swing!"
              : isKhmer
                ? "ដំឡើងសម្ភារលើតុជាមុន"
                : "Assemble apparatus on bench"}
          </text>
        </g>
      </svg>
    </div>
  );
}
