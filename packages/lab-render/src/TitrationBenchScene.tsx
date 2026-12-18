// ==============================================================================
// @sciencekh/lab-render — 2.5D Acid-Base Titration Bench
// The stopcock is the burette control: tap for a slow drip, drag up for a
// stream, drag down to close. Drag the flask to swirl so the color and pH settle.
// ==============================================================================

import { useEffect, useRef, useState, lazy, Suspense } from "react";
import type { LabLocale } from "@lab-core/types";
import { formatLabNumber } from "@lab-core/i18n";

const Titration3DBench = lazy(() =>
  import("./Titration3DBench").then((m) => ({ default: m.Titration3DBench }))
);

export interface TitrationBenchSceneProps {
  volumeAddedMl: number;
  solutionColor: string;
  /** Color of titrant that has not mixed yet. Drawn as streaks until the flask is swirled. */
  incomingColor?: string;
  mixGapMl?: number;
  swirl?: number;
  isDripping?: boolean;
  zoom?: number;
  locale: LabLocale;
  khmerNumerals?: boolean;
  /** Legacy single-tap dispense. Used only when onDispense is not provided. */
  onValveTap?: (deltaMl: number) => void;
  /** Called each frame while the stopcock is open. */
  onDispense?: (deltaMl: number) => void;
  onSwirl?: (intensity: number) => void;
  disabled?: boolean;
}

interface FallingDrop {
  id: number;
  x: number;
  y: number;
  stream: boolean;
}

const VALVE_X = 284;
const VALVE_Y = 247;

export function TitrationBenchScene({
  volumeAddedMl,
  solutionColor,
  incomingColor,
  mixGapMl = 0,
  swirl = 0,
  zoom = 1,
  locale,
  khmerNumerals = false,
  onValveTap,
  onDispense,
  onSwirl,
  disabled = false,
}: TitrationBenchSceneProps) {
  const isKhmer = locale === "km";
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [opening, setOpening] = useState(0);
  const [drops, setDrops] = useState<FallingDrop[]>([]);
  const [valveFocused, setValveFocused] = useState(false);
  const [wobble, setWobble] = useState(0);
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const openingRef = useRef(0);
  const disabledRef = useRef(disabled);
  const onDispenseRef = useRef(onDispense);
  const onValveTapRef = useRef(onValveTap);
  const onSwirlRef = useRef(onSwirl);
  const swirlRef = useRef(swirl);
  const gestureRef = useRef<{
    kind: "valve" | "flask";
    pointerId: number;
    startX: number;
    startY: number;
    startOpening: number;
    moved: boolean;
    lastX: number;
    lastY: number;
  } | null>(null);
  const dropIdRef = useRef(1);

  disabledRef.current = disabled;
  onDispenseRef.current = onDispense;
  onValveTapRef.current = onValveTap;
  onSwirlRef.current = onSwirl;
  swirlRef.current = swirl;

  const clampedVol = Math.max(0, Math.min(50, volumeAddedMl));
  const buretteTopY = 58;
  const buretteHeight = 165;
  const meniscusY = buretteTopY + (clampedVol / 50) * buretteHeight;
  const floorMl = Math.floor(clampedVol);
  const fracMl = clampedVol - floorMl;
  const valveOpen = opening >= 0.06 && !disabled;
  const stream = opening >= 0.55;
  const showStreak = mixGapMl > 0.18 && !!incomingColor;

  useEffect(() => {
    if (disabled || volumeAddedMl === 0) {
      openingRef.current = 0;
      setOpening(0);
    }
  }, [disabled, volumeAddedMl]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let sinceDrop = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const open = openingRef.current;
      const blocked = disabledRef.current;
      if (open >= 0.06 && !blocked) {
        const rate = 0.045 + open * open * 1.35;
        if (onDispenseRef.current) onDispenseRef.current(rate * dt);
        else if (sinceDrop > 0.22) onValveTapRef.current?.(0.1);
        sinceDrop += dt;
        const dropEvery = Math.max(0.045, 0.22 - open * 0.16);
        if (sinceDrop >= dropEvery) {
          sinceDrop = 0;
          const id = dropIdRef.current++;
          setDrops((prev) =>
            [...prev, { id, x: 284 + (id % 3) - 1, y: 276, stream: open >= 0.55 }].slice(-14),
          );
        }
      } else {
        sinceDrop = 0;
      }
      setDrops((prev) => {
        if (prev.length === 0) return prev;
        const next = prev
          .map((drop) => ({ ...drop, y: drop.y + (drop.stream ? 220 : 150) * dt }))
          .filter((drop) => drop.y < 348);
        return next.length === prev.length && next.every((d, i) => d.y === prev[i].y) ? prev : next;
      });
      if (swirlRef.current > 0.04) {
        setWobble((w) => w + dt * (4 + swirlRef.current * 9));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const toSvg = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: clientX, y: clientY };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / Math.max(1, rect.width)) * 640,
      y: ((clientY - rect.top) / Math.max(1, rect.height)) * 420,
    };
  };

  const setValveOpening = (value: number) => {
    const next = Math.max(0, Math.min(1, value));
    openingRef.current = next;
    setOpening(next);
  };

  const onPointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    const target = event.target as Element | null;
    const kind = target?.closest("[data-bench]")?.getAttribute("data-bench");
    if (kind !== "valve" && kind !== "flask") return;
    if (kind === "valve" && disabled) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const pt = toSvg(event.clientX, event.clientY);
    gestureRef.current = {
      kind,
      pointerId: event.pointerId,
      startX: pt.x,
      startY: pt.y,
      startOpening: openingRef.current,
      moved: false,
      lastX: pt.x,
      lastY: pt.y,
    };
  };

  const onPointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    const pt = toSvg(event.clientX, event.clientY);
    if (Math.hypot(pt.x - gesture.startX, pt.y - gesture.startY) > 5) gesture.moved = true;
    if (gesture.kind === "valve") {
      const dragged = (gesture.startY - pt.y) / 72;
      setValveOpening(gesture.startOpening + dragged);
      return;
    }
    const speed = Math.hypot(pt.x - gesture.lastX, pt.y - gesture.lastY);
    gesture.lastX = pt.x;
    gesture.lastY = pt.y;
    if (speed > 1.5) onSwirlRef.current?.(Math.min(1, speed / 18));
  };

  const endGesture = (event: React.PointerEvent<SVGSVGElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    if (gesture.kind === "valve" && !gesture.moved) {
      setValveOpening(gesture.startOpening < 0.12 ? 0.22 : 0);
    }
    gestureRef.current = null;
  };

  const onValveKeyDown = (event: React.KeyboardEvent<SVGGElement>) => {
    if (disabled) return;
    if (event.key === "ArrowUp" || event.key === "ArrowRight") {
      event.preventDefault();
      setValveOpening(openingRef.current + 0.12);
    } else if (event.key === "ArrowDown" || event.key === "ArrowLeft") {
      event.preventDefault();
      setValveOpening(openingRef.current - 0.12);
    } else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      setValveOpening(openingRef.current < 0.12 ? 0.22 : 0);
    } else if (event.key === "Escape") {
      setValveOpening(0);
    }
  };

  const valveLabel = !valveOpen
    ? isKhmer
      ? "សន្ទះបិទ។ ប៉ះដើម្បីបន្តក់ ឬអូសឡើងដើម្បីបើកខ្លាំង។"
      : "Stopcock closed. Tap to drip, or drag up for a faster stream."
    : stream
      ? isKhmer
        ? "សន្ទះបើកខ្លាំង។ អូសចុះដើម្បីបិទ។"
        : "Stopcock wide open. Drag down to close it."
      : isKhmer
        ? "កំពុងបន្តក់។ អូសចុះដើម្បីបិទសន្ទះ។"
        : "Dripping. Drag down to close the stopcock.";

  const flaskTilt = swirl > 0.04 ? Math.sin(wobble) * swirl * 8 : 0;

  const bench2D = (
    <div className="relative w-full h-full min-h-[360px] rounded-xl overflow-hidden bg-[#F8FAFC] border border-slate-200 select-none">
      <svg
        ref={svgRef}
        viewBox="0 0 640 420"
        className="w-full h-full block touch-none"
        style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
        role="img"
        aria-label={isKhmer ? "តុពិសោធន៍អត្រាកម្ម" : "Acid-base titration bench"}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endGesture}
        onPointerCancel={endGesture}
      >
        <defs>
          <linearGradient id="chemBench" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="glassShine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="640" height="368" fill="#F8FAFC" />
        <polygon points="0,368 640,368 640,420 0,420" fill="url(#chemBench)" />
        <line x1="0" y1="368" x2="640" y2="368" stroke="#94A3B8" strokeWidth="2" />

        <rect x="148" y="368" width="160" height="14" rx="4" fill="#334155" />
        <rect x="172" y="34" width="10" height="334" rx="3" fill="#64748B" />
        <rect x="172" y="102" width="110" height="8" rx="3" fill="#475569" />
        <rect x="272" y="96" width="24" height="20" rx="4" fill="#1E293B" />

        <g>
          <rect x="278" y="48" width="12" height="190" rx="2" fill="#E0F2FE" fillOpacity="0.45" stroke="#64748B" strokeWidth="1.4" />
          <rect
            x="279"
            y={meniscusY}
            width="10"
            height={Math.max(4, 236 - meniscusY)}
            fill="#BAE6FD"
            fillOpacity="0.7"
          />
          <path
            d={`M 279 ${meniscusY} Q 284 ${meniscusY + 3.5} 289 ${meniscusY}`}
            fill="none"
            stroke="#0284C7"
            strokeWidth="1.6"
          />
          {[0, 10, 20, 30, 40, 50].map((ml) => {
            const ty = buretteTopY + (ml / 50) * buretteHeight;
            return (
              <g key={`b-${ml}`}>
                <line x1="278" y1={ty} x2="285" y2={ty} stroke="#475569" strokeWidth="1" />
                <text x="263" y={ty + 3} fontSize="8" fill="#475569" fontFamily="monospace">
                  {ml}
                </text>
              </g>
            );
          })}

          <g
            data-bench="valve"
            tabIndex={0}
            role="slider"
            aria-label={isKhmer ? "សន្ទះប៊ុយរ៉ែត" : "Burette stopcock"}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(opening * 100)}
            aria-valuetext={valveLabel}
            className="cursor-grab focus:outline-none"
            onKeyDown={onValveKeyDown}
            onFocus={() => setValveFocused(true)}
            onBlur={() => setValveFocused(false)}
          >
            <circle
              cx={VALVE_X}
              cy={VALVE_Y}
              r="26"
              fill={valveFocused ? "rgba(15,118,110,0.16)" : "transparent"}
            />
            {!valveOpen && volumeAddedMl === 0 && (
              <circle cx={VALVE_X} cy={VALVE_Y} r="20" fill="none" stroke="#0F766E" strokeWidth="1.4" strokeDasharray="3 3" />
            )}
            <g transform={`rotate(${opening * 90} ${VALVE_X} ${VALVE_Y})`}>
              <rect x="281" y="238" width="6" height="18" fill="#CBD5E1" stroke="#64748B" />
              <rect x="258" y="241" width="52" height="12" rx="4" fill={valveOpen ? "#F59E0B" : "#0F766E"} />
              <circle cx="306" cy="247" r="3.5" fill="#FFFFFF" />
            </g>
          </g>
          <polygon points="282,256 286,256 284,274" fill="#94A3B8" />
        </g>

        {stream && valveOpen && (
          <line x1="284" y1="274" x2="284" y2="338" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        )}
        {drops.map((drop) => (
          <circle key={drop.id} cx={drop.x} cy={drop.y} r={drop.stream ? 2.2 : 3.1} fill="#38BDF8" />
        ))}

        <ellipse cx="284" cy="378" rx="64" ry="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

        <g className="cursor-grab" transform={`rotate(${flaskTilt} 284 340)`}>
          <path
            d="M 244 344 L 324 344 L 336 368 Q 338 375 328 375 L 240 375 Q 230 375 232 368 Z"
            fill={solutionColor}
          />
          {showStreak && (
            <path
              d="M 300 332 C 292 348 276 352 268 360"
              fill="none"
              stroke={incomingColor}
              strokeWidth="7"
              strokeLinecap="round"
              opacity={Math.min(0.9, mixGapMl / 1.4)}
            />
          )}
          <path
            d="M 268 292 L 268 314 L 231 367 Q 228 376 239 376 L 329 376 Q 340 376 337 367 L 300 314 L 300 292 Z"
            fill="url(#glassShine)"
            stroke="#475569"
            strokeWidth="1.8"
          />
          <rect x="265" y="288" width="38" height="5" rx="2" fill="#E2E8F0" stroke="#475569" />
        </g>

        <path d="M 308 250 L 296 355" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <path d="M 308 250 Q 345 190 390 210" fill="none" stroke="#334155" strokeWidth="2.5" />

        <g transform="translate(424, 34)">
          <rect width="184" height="148" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <text x="14" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            {isKhmer ? "ពង្រីកម៉េនីសប៊ុយរ៉ែត" : "Meniscus Reader (mL)"}
          </text>
          <g transform="translate(36, 36)">
            <rect x="0" y="0" width="52" height="96" rx="6" fill="#F1F5F9" stroke="#94A3B8" />
            <rect
              x="1"
              y={38 + fracMl * 26}
              width="50"
              height={Math.max(4, 95 - (38 + fracMl * 26))}
              fill="#BAE6FD"
              fillOpacity="0.8"
            />
            <path
              d={`M 1 ${35 + fracMl * 26} Q 26 ${42 + fracMl * 26} 51 ${35 + fracMl * 26}`}
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.2"
            />
            {[-1, 0, 1, 2].map((offset) => {
              const tickMl = floorMl + offset;
              if (tickMl < 0 || tickMl > 50) return null;
              const y = 38 + offset * 26;
              if (y < 8 || y > 90) return null;
              return (
                <g key={`loupe-${tickMl}`}>
                  <line x1="0" y1={y} x2="20" y2={y} stroke="#0F172A" strokeWidth="1.4" />
                  <text x="60" y={y + 4} fontSize="11" fontFamily="monospace" fill="#0F172A">
                    {formatLabNumber(tickMl, { decimals: 0, khmerNumerals })} mL
                  </text>
                </g>
              );
            })}
          </g>
        </g>
        <path
          data-bench="flask"
          d="M 250 300 L 250 320 L 220 378 L 348 378 L 318 320 L 318 300 Z"
          fill="transparent"
          className="cursor-grab"
        />
      </svg>

      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-white/95 border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-700 leading-relaxed shadow-sm">
          {valveLabel}
        </span>
        {mixGapMl > 0.15 && (
          <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1.5 text-[11px] font-semibold text-amber-900 leading-relaxed shadow-sm">
            {isKhmer ? "អូសហ្លាស់ដើម្បីក្រឡុក មុនពេលអាន pH" : "Drag the flask to swirl before reading pH"}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative w-full">
      {/* 3D / 2D Toggle */}
      <div className="absolute top-3 right-14 lg:right-3 z-20 flex items-center gap-1 rounded-xl bg-slate-900/80 backdrop-blur-md p-0.5 border border-slate-700 shadow-sm">
        <button
          type="button"
          onClick={() => setViewMode("3d")}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer select-none ${
            viewMode === "3d" ? "bg-cyan-500 text-slate-950" : "text-slate-300 hover:text-white"
          }`}
        >
          3D Lab
        </button>
        <button
          type="button"
          onClick={() => setViewMode("2d")}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer select-none ${
            viewMode === "2d" ? "bg-cyan-500 text-slate-950" : "text-slate-300 hover:text-white"
          }`}
        >
          2D
        </button>
      </div>

      {viewMode === "3d" && isClient ? (
        <Suspense fallback={bench2D}>
          <Titration3DBench
            volumeAddedMl={volumeAddedMl}
            solutionColor={solutionColor}
            incomingColor={incomingColor}
            mixGapMl={mixGapMl}
            swirl={swirl}
            locale={locale}
            khmerNumerals={khmerNumerals}
            onValveTap={onValveTap}
            onDispense={onDispense}
            onSwirl={onSwirl}
            disabled={disabled}
            fallback2D={bench2D}
          />
        </Suspense>
      ) : (
        bench2D
      )}
    </div>
  );
}
