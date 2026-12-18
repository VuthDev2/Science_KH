import { useState } from "react";
import { cn } from "@/lib/utils";
import { sounds } from "@/lib/sound-effects";

export type MascotPose =
  | "hero"
  | "studying"
  | "thinking"
  | "excited"
  | "great"
  | "congrats"
  | "need-help";

export type MascotSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_CLASSES: Record<MascotSize, string> = {
  xs: "w-10 h-10",
  sm: "w-14 h-14",
  md: "w-20 h-20",
  lg: "w-28 h-28",
  xl: "w-36 h-36 sm:w-44 sm:h-44",
};

const POSE_LABELS: Record<MascotPose, string> = {
  hero: "ScienceKH Learning Buddy Mascot",
  studying: "ScienceKH Mascot Studying",
  thinking: "ScienceKH Mascot Thinking",
  excited: "ScienceKH Mascot Excited",
  great: "ScienceKH Mascot Great Job",
  congrats: "ScienceKH Mascot Congratulations",
  "need-help": "ScienceKH Mascot Encouraging",
};

const CHEERS_KM = [
  "ស៊ូៗ! អ្នកធ្វើបាន!",
  "ពូកែណាស់!",
  "បន្តរៀនជារៀងរាល់ថ្ងៃ!",
  "ចំណេះដឹងគឺជាអំណាច!",
];

const CHEERS_EN = [
  "You've got this!",
  "Keep exploring STEM!",
  "Every step counts!",
  "Curiosity wins!",
];

interface ScienceMascotProps {
  pose?: MascotPose;
  size?: MascotSize;
  animate?: boolean;
  interactive?: boolean;
  isKhmer?: boolean;
  speechKm?: string;
  speechEn?: string;
  className?: string;
  alt?: string;
}

/**
 * Reusable ScienceKH Rabbit Mascot ("សុភាទន្សាយវិទ្យាសាស្ត្រ") component.
 * Supports optional tap-to-react bounce & motivational speech bubble when `interactive` is true.
 */
export function ScienceMascot({
  pose = "hero",
  size = "md",
  animate = false,
  interactive = false,
  isKhmer = true,
  speechKm,
  speechEn,
  className,
  alt,
}: ScienceMascotProps) {
  const [popping, setPopping] = useState(false);
  const [cheerIdx, setCheerIdx] = useState<number | null>(null);

  const handleInteract = () => {
    if (!interactive) return;
    sounds.playPop();
    setPopping(true);
    setCheerIdx((prev) => (prev === null ? 0 : (prev + 1) % CHEERS_KM.length));
    window.setTimeout(() => setPopping(false), 450);
  };

  const bubbleText =
    cheerIdx !== null
      ? isKhmer
        ? speechKm ?? CHEERS_KM[cheerIdx]
        : speechEn ?? CHEERS_EN[cheerIdx]
      : null;

  const imgEl = (
    <img
      src={`/mascot/${pose}.png`}
      alt={alt ?? POSE_LABELS[pose]}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cn(
        "object-contain select-none drop-shadow-sm transition-transform duration-200",
        SIZE_CLASSES[size],
        animate && "animate-bounce",
        interactive && "pointer-events-auto cursor-pointer hover:scale-105 active:scale-95",
        !interactive && "pointer-events-none",
        popping && "scale-110 -rotate-3",
        className
      )}
    />
  );

  if (!interactive) return imgEl;

  return (
    <button
      type="button"
      onClick={handleInteract}
      aria-label={alt ?? POSE_LABELS[pose]}
      className="relative inline-flex flex-col items-center focus:outline-none pointer-events-auto cursor-pointer group"
    >
      {bubbleText && (
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-xl bg-white dark:bg-slate-800 border border-emerald-300 dark:border-emerald-700 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300 shadow-md whitespace-nowrap animate-in fade-in zoom-in-95 duration-150 z-20">
          {bubbleText}
        </span>
      )}
      {imgEl}
    </button>
  );
}
