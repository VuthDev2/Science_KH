// ==============================================================================
// @sciencekh/lab-render — Interactive Cartesian Function Grapher Scene
// Plots y = f(x), tangent line at x0, shaded integral area [x1, x2],
// with dedicated full-screen view mode.
// ==============================================================================

import { useRef, useState } from "react";
import { Maximize2, Minimize2 } from "lucide-react";
import type { LabLocale } from "@lab-core/types";
import type { CurvePoint } from "@lab-engines/math/src/function-grapher";

export interface FunctionGraphBenchSceneProps {
  points: CurvePoint[];
  x0: number;
  y0: number | null;
  tangentSlope: number | null;
  integralRange: [number, number];
  showTangent: boolean;
  showIntegral: boolean;
  fullScreen: boolean;
  onToggleFullScreen: () => void;
  onDragX0?: (nextX0: number) => void;
  locale: LabLocale;
}

export function FunctionGraphBenchScene({
  points,
  x0,
  y0,
  tangentSlope,
  integralRange,
  showTangent,
  showIntegral,
  fullScreen,
  onToggleFullScreen,
  onDragX0,
  locale,
}: FunctionGraphBenchSceneProps) {
  const isKhmer = locale === "km";
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [draggingProbe, setDraggingProbe] = useState(false);
  const w = 600;
  const h = 400;
  const xMin = -6;
  const xMax = 6;
  const yMin = -4;
  const yMax = 4;

  const toSvgX = (x: number) => ((x - xMin) / (xMax - xMin)) * w;
  const toSvgY = (y: number) => h - ((y - yMin) / (yMax - yMin)) * h;

  // Build SVG path segments breaking on nulls/discontinuities
  const curvePath = points
    .map((pt, idx) => {
      if (pt.y === null || pt.y < yMin - 4 || pt.y > yMax + 4) return "";
      const cmd = idx === 0 || points[idx - 1]?.y === null ? "M" : "L";
      return `${cmd} ${toSvgX(pt.x).toFixed(1)} ${toSvgY(pt.y).toFixed(1)}`;
    })
    .filter(Boolean)
    .join(" ");

  // Shaded area under curve over [x1, x2]
  const [ix1, ix2] = integralRange[0] <= integralRange[1] ? integralRange : [integralRange[1], integralRange[0]];
  const areaPts = points.filter((p) => p.y !== null && p.x >= ix1 && p.x <= ix2);
  const areaPolygon =
    showIntegral && areaPts.length >= 2
      ? [
          `${toSvgX(areaPts[0].x).toFixed(1)},${toSvgY(0).toFixed(1)}`,
          ...areaPts.map((p) => `${toSvgX(p.x).toFixed(1)},${toSvgY(p.y!).toFixed(1)}`),
          `${toSvgX(areaPts[areaPts.length - 1].x).toFixed(1)},${toSvgY(0).toFixed(1)}`,
        ].join(" ")
      : "";

  // Tangent line segment around x0
  const tangentLine =
    showTangent && y0 !== null && tangentSlope !== null
      ? {
          x1: toSvgX(x0 - 2.2),
          y1: toSvgY(y0 + tangentSlope * -2.2),
          x2: toSvgX(x0 + 2.2),
          y2: toSvgY(y0 + tangentSlope * 2.2),
        }
      : null;

  return (
    <div
      className={
        fullScreen
          ? "fixed inset-0 z-50 bg-white dark:bg-slate-950 flex flex-col items-center justify-center p-4"
          : "relative w-full h-full min-h-[360px] rounded-xl overflow-hidden bg-white border border-slate-200 select-none"
      }
    >
      <button
        type="button"
        onClick={onToggleFullScreen}
        aria-label={fullScreen ? (isKhmer ? "បិទពេញអេក្រង់" : "Exit Full Screen") : (isKhmer ? "ពេញអេក្រង់" : "Full Screen")}
        className="absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] px-3 rounded-lg bg-white/95 hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 shadow-2xs cursor-pointer"
      >
        {fullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        <span className="hidden sm:inline">
          {fullScreen ? (isKhmer ? "ចេញ" : "Exit") : isKhmer ? "ពេញអេក្រង់" : "Full View"}
        </span>
      </button>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${w} ${h}`}
        className={fullScreen ? "w-full max-w-[920px] max-h-[84vh] touch-none" : "w-full h-full block touch-none"}
        onPointerMove={(e) => {
          if (!draggingProbe || !onDragX0 || !svgRef.current) return;
          const rect = svgRef.current.getBoundingClientRect();
          const frac = (e.clientX - rect.left) / rect.width;
          const rawX = xMin + frac * (xMax - xMin);
          onDragX0(Number(Math.max(-4, Math.min(4, rawX)).toFixed(1)));
        }}
        onPointerUp={() => setDraggingProbe(false)}
        onPointerLeave={() => setDraggingProbe(false)}
        role="img"
        aria-label={isKhmer ? "ផ្ទាំងក្រាបអនុគមន៍" : "Function graph canvas"}
      >
        <rect x="0" y="0" width={w} height={h} fill="#FFFFFF" />

        {/* Minor Grid */}
        <g stroke="#E2E8F0" strokeWidth="1">
          {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((gx) => (
            <line key={`gx-${gx}`} x1={toSvgX(gx)} y1="0" x2={toSvgX(gx)} y2={h} />
          ))}
          {[-3, -2, -1, 1, 2, 3].map((gy) => (
            <line key={`gy-${gy}`} x1="0" y1={toSvgY(gy)} x2={w} y2={toSvgY(gy)} />
          ))}
        </g>

        {/* Axes */}
        <line x1="0" y1={toSvgY(0)} x2={w} y2={toSvgY(0)} stroke="#475569" strokeWidth="1.8" />
        <line x1={toSvgX(0)} y1="0" x2={toSvgX(0)} y2={h} stroke="#475569" strokeWidth="1.8" />

        {/* Integral Area */}
        {areaPolygon && <polygon points={areaPolygon} fill="#7C3AED" fillOpacity="0.18" />}

        {/* Function Curve */}
        {curvePath && (
          <path d={curvePath} fill="none" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" />
        )}

        {/* Tangent Line */}
        {tangentLine && (
          <line
            x1={tangentLine.x1}
            y1={tangentLine.y1}
            x2={tangentLine.x2}
            y2={tangentLine.y2}
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeDasharray="6 3"
          />
        )}

        {/* Draggable Tangent Point */}
        {showTangent && y0 !== null && (
          <circle
            cx={toSvgX(x0)}
            cy={toSvgY(y0)}
            r={draggingProbe ? "8" : "6.5"}
            fill="#F59E0B"
            stroke="#FFFFFF"
            strokeWidth="2"
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              e.stopPropagation();
              setDraggingProbe(true);
            }}
          />
        )}
      </svg>
    </div>
  );
}
