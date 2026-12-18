// ==============================================================================
// @sciencekh/lab-render — 2.5D Microscope Field-of-View Scene
// Circular eyepiece viewport, micrometer reticle scale (µm), Onion & Cheek
// specimens, optical focus blur, condenser brightness, & cracked-slide state.
// ==============================================================================

import { useRef, useState } from "react";
import { Maximize2, Minimize2 } from "lucide-react";
import type { LabLocale } from "@lab-core/types";
import type { ObjectivePower, SpecimenId } from "@lab-engines/biology/src/microscope";

export interface MicroscopeBenchSceneProps {
  specimenId: SpecimenId;
  objective: ObjectivePower;
  blurPx: number;
  brightness: number; // 0.3..1.2
  cracked: boolean;
  hasAirBubbles?: boolean;
  fullScreen: boolean;
  onToggleFullScreen: () => void;
  locale: LabLocale;
}

export function MicroscopeBenchScene({
  specimenId,
  objective,
  blurPx,
  brightness,
  cracked,
  hasAirBubbles = false,
  fullScreen,
  onToggleFullScreen,
  locale,
}: MicroscopeBenchSceneProps) {
  const isKhmer = locale === "km";
  const scaleFactor = objective === 40 ? 2.6 : objective === 10 ? 1.45 : 0.8;
  // Field of view diameter in µm (4x = 4500µm, 10x = 1800µm, 40x = 450µm)
  const fovUm = objective === 40 ? 450 : objective === 10 ? 1800 : 4500;
  const tickStepUm = fovUm / 10;
  const [stagePan, setStagePan] = useState({ x: 0, y: 0 });
  const [panning, setPanning] = useState(false);
  const panStartRef = useRef({ clientX: 0, clientY: 0, x: 0, y: 0 });

  return (
    <div
      className={
        fullScreen
          ? "fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-4"
          : "relative w-full h-full min-h-[360px] rounded-xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center select-none"
      }
    >
      {/* Top-left Magnification & Reticle Badge */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
        <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700 text-xs font-mono font-bold text-emerald-400">
          {objective * 10}× total ({objective}× obj)
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700 text-[11px] font-mono text-slate-300">
          1 div = {tickStepUm} µm
        </span>
      </div>

      {/* Dedicated Full-Screen View Toggle */}
      <button
        type="button"
        onClick={onToggleFullScreen}
        aria-label={fullScreen ? (isKhmer ? "បិទពេញអេក្រង់" : "Exit Full Screen") : (isKhmer ? "ពេញអេក្រង់" : "Full Screen")}
        className="absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] px-3 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
      >
        {fullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        <span className="hidden sm:inline">
          {fullScreen ? (isKhmer ? "ចេញ" : "Exit") : isKhmer ? "ពេញអេក្រង់" : "Full View"}
        </span>
      </button>

      {/* Circular Microscope Eyepiece (drag to pan mechanical stage) */}
      <svg
        viewBox="0 0 400 400"
        className={
          fullScreen
            ? "w-full max-w-[540px] aspect-square cursor-grab active:cursor-grabbing touch-none"
            : "w-full max-w-[360px] aspect-square cursor-grab active:cursor-grabbing touch-none"
        }
        onPointerDown={(e) => {
          setPanning(true);
          panStartRef.current = {
            clientX: e.clientX,
            clientY: e.clientY,
            x: stagePan.x,
            y: stagePan.y,
          };
        }}
        onPointerMove={(e) => {
          if (!panning) return;
          const dx = (e.clientX - panStartRef.current.clientX) * 0.5;
          const dy = (e.clientY - panStartRef.current.clientY) * 0.5;
          setStagePan({
            x: Math.max(-70, Math.min(70, panStartRef.current.x + dx)),
            y: Math.max(-70, Math.min(70, panStartRef.current.y + dy)),
          });
        }}
        onPointerUp={() => setPanning(false)}
        onPointerLeave={() => setPanning(false)}
        role="img"
        aria-label={isKhmer ? "ទិដ្ឋភាពមីក្រូទស្សន៍" : "Microscope field of view"}
      >
        <defs>
          <clipPath id="eyepieceClip">
            <circle cx="200" cy="200" r="176" />
          </clipPath>
          <radialGradient id="condenserLight" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="75%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#D6D3D1" />
          </radialGradient>
        </defs>

        {/* Outer Eyepiece Rim */}
        <circle cx="200" cy="200" r="184" fill="#0F172A" stroke="#334155" strokeWidth="6" />

        {/* Illuminated Specimen Stage */}
        <g clipPath="url(#eyepieceClip)">
          <rect
            x="20"
            y="20"
            width="360"
            height="360"
            fill="url(#condenserLight)"
            opacity={brightness}
          />

          {/* Specimen Layer with Optical Focus Blur + Stage Pan */}
          <g
            style={{
              filter: blurPx > 0 ? `blur(${blurPx}px)` : "none",
              transform: `translate(${stagePan.x}px, ${stagePan.y}px) scale(${scaleFactor})`,
              transformOrigin: "200px 200px",
            }}
          >
            {specimenId === "onion" ? (
              /* Onion Epidermis — Rectangular Brick Cell Walls + Iodine-stained Nuclei */
              <g stroke="#92400E" strokeWidth="1.4" fill="#FDE68A" fillOpacity="0.35">
                {[-1, 0, 1, 2].map((row) =>
                  [-1, 0, 1].map((col) => {
                    const x = 110 + col * 62 + (row % 2 === 0 ? 15 : -10);
                    const y = 130 + row * 30;
                    return (
                      <g key={`onion-${row}-${col}`}>
                        <rect x={x} y={y} width="58" height="26" rx="3" />
                        <circle
                          cx={x + 18 + ((row + col) % 2) * 16}
                          cy={y + 13}
                          r="4.2"
                          fill="#B45309"
                          stroke="none"
                        />
                      </g>
                    );
                  }),
                )}
              </g>
            ) : (
              /* Cheek Epithelial Cells — Irregular Squamous Cells + Methylene Blue Nuclei */
              <g>
                {[
                  { x: 165, y: 175, r: 22 },
                  { x: 225, y: 190, r: 24 },
                  { x: 195, y: 235, r: 20 },
                  { x: 245, y: 240, r: 19 },
                ].map((c, idx) => (
                  <g key={`cheek-${idx}`}>
                    <ellipse
                      cx={c.x}
                      cy={c.y}
                      rx={c.r}
                      ry={c.r * 0.78}
                      fill="#93C5FD"
                      fillOpacity="0.45"
                      stroke="#2563EB"
                      strokeWidth="1.2"
                    />
                    <circle cx={c.x + 2} cy={c.y - 1} r="4.5" fill="#1D4ED8" />
                  </g>
                ))}
              </g>
            )}
          </g>

          {/* Eyepiece Micrometer Reticle (remains sharp when eye looks through ocular) */}
          <g stroke="#0F172A" strokeWidth="0.9" opacity="0.55">
            <line x1="90" y1="200" x2="310" y2="200" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
              const x = 90 + i * 22;
              return (
                <line
                  key={`ret-${i}`}
                  x1={x}
                  y1={i % 5 === 0 ? 190 : 195}
                  x2={x}
                  y2={i % 5 === 0 ? 210 : 205}
                />
              );
            })}
          </g>

          {/* Trapped Air Bubbles (penalty if cover slip was dropped flat instead of 45°) */}
          {hasAirBubbles && (
            <g fill="#FFFFFF" fillOpacity="0.45" stroke="#475569" strokeWidth="2">
              <circle cx="155" cy="165" r="24" />
              <circle cx="235" cy="215" r="30" />
              <circle cx="185" cy="255" r="16" />
            </g>
          )}

          {/* Cracked Glass Slide Overlay */}
          {cracked && (
            <g stroke="#DC2626" strokeWidth="2.2" fill="none">
              <path d="M 120 80 L 195 190 L 155 310" />
              <path d="M 195 190 L 295 150" />
              <path d="M 195 190 L 270 290" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
