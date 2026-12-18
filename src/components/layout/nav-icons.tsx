// ==============================================================================
// ScienceKH — Custom Flat-Shaded Navigation Icons (រូបតំណាងរុករកផ្ទាល់ខ្លួន)
// Crisp, flat-shaded two/three-tone geometric vector icons designed for
// ScienceKH's MoEYS STEM platform. Zero gradients; pixel-aligned on a 28x28 grid.
// ==============================================================================

import { cn } from "@/lib/utils";

export interface NavIconProps {
  className?: string;
  active?: boolean;
}

/** Home — Warm architectural study pavilion */
export function NavHomeIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* House body */}
      <path
        d="M5.5 12.5V22C5.5 23.1046 6.39543 24 7.5 24H20.5C21.6046 24 22.5 23.1046 22.5 22V12.5L14 6L5.5 12.5Z"
        fill="#FDE68A"
      />
      {/* Subtle right wall shade */}
      <path
        d="M14 6L22.5 12.5V22C22.5 23.1046 21.6046 24 20.5 24H14V6Z"
        fill="#FCD34D"
      />
      {/* Doorway */}
      <path
        d="M11.25 24V17.5C11.25 16.3954 12.1454 15.5 13.25 15.5H14.75C15.8546 15.5 16.75 16.3954 16.75 17.5V24H11.25Z"
        fill="#059669"
      />
      {/* Roof */}
      <path
        d="M3.2 12.8L12.76 4.83C13.48 4.23 14.52 4.23 15.24 4.83L24.8 12.8C25.43 13.32 25.06 14.35 24.24 14.35H22.2L14 7.5L5.8 14.35H3.76C2.94 14.35 2.57 13.32 3.2 12.8Z"
        fill="#EF4444"
      />
      {/* Attic window dot */}
      <circle cx="14" cy="11.5" r="1.4" fill="#92400E" />
    </svg>
  );
}

/** Curriculum — Open textbook with bookmark ribbon */
export function NavCurriculumIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* Outer cover */}
      <rect x="3" y="6" width="22" height="17" rx="3" fill="#0284C7" />
      {/* Left page */}
      <path
        d="M4.5 7.5C4.5 6.94772 4.94772 6.5 5.5 6.5H13.5V21.5H5.5C4.94772 21.5 4.5 21.0523 4.5 20.5V7.5Z"
        fill="#F8FAFC"
      />
      {/* Right page */}
      <path
        d="M14.5 6.5H22.5C23.0523 6.5 23.5 6.94772 23.5 7.5V20.5C23.5 21.0523 23.0523 21.5 22.5 21.5H14.5V6.5Z"
        fill="#E2E8F0"
      />
      {/* Spine */}
      <rect x="13.25" y="6.5" width="1.5" height="15" fill="#94A3B8" />
      {/* Page text lines */}
      <rect x="6.5" y="10" width="5" height="1.5" rx="0.75" fill="#94A3B8" />
      <rect x="6.5" y="13.25" width="5" height="1.5" rx="0.75" fill="#CBD5E1" />
      <rect x="6.5" y="16.5" width="3.8" height="1.5" rx="0.75" fill="#CBD5E1" />
      <rect x="16.5" y="13.25" width="5" height="1.5" rx="0.75" fill="#94A3B8" />
      <rect x="16.5" y="16.5" width="4" height="1.5" rx="0.75" fill="#94A3B8" />
      {/* Bookmark ribbon */}
      <path d="M17.5 6.5H20.5V12.5L19 11.3L17.5 12.5V6.5Z" fill="#10B981" />
    </svg>
  );
}

/** STEM Labs — Erlenmeyer flask with emerald solution & bubbles */
export function NavLabsIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* Glass flask body */}
      <path
        d="M11 5.5H17V10.4L22.5 20.1C23.2 21.35 22.3 23 20.85 23H7.15C5.7 23 4.8 21.35 5.5 20.1L11 10.4V5.5Z"
        fill="#E0F2FE"
      />
      {/* Right-side glass reflection/shade */}
      <path
        d="M14 5.5H17V10.4L22.5 20.1C23.2 21.35 22.3 23 20.85 23H14V5.5Z"
        fill="#BAE6FD"
      />
      {/* Emerald chemical liquid */}
      <path
        d="M8.35 15.5H19.65L22.15 19.95C22.72 20.96 21.98 22.25 20.8 22.25H7.2C6.02 22.25 5.28 20.96 5.85 19.95L8.35 15.5Z"
        fill="#10B981"
      />
      {/* Deeper liquid meniscus */}
      <path
        d="M8.35 15.5H19.65L20.35 16.75H7.65L8.35 15.5Z"
        fill="#059669"
      />
      {/* Flask rim */}
      <rect x="9.5" y="4" width="9" height="2.2" rx="1.1" fill="#38BDF8" />
      {/* Bubbles */}
      <circle cx="12.2" cy="19.2" r="1.2" fill="#A7F3D0" />
      <circle cx="15.8" cy="18.3" r="0.95" fill="#A7F3D0" />
      <circle cx="14.2" cy="12.5" r="1.05" fill="#34D399" />
    </svg>
  );
}

/** STEM Mentor — Academic mortarboard cap with golden tassel */
export function NavMentorIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* Cap base */}
      <path
        d="M8 14V19.2C8 20.85 10.68 22.2 14 22.2C17.32 22.2 20 20.85 20 19.2V14H8Z"
        fill="#4338CA"
      />
      {/* Right half shade on base */}
      <path
        d="M14 14V22.2C17.32 22.2 20 20.85 20 19.2V14H14Z"
        fill="#3730A3"
      />
      {/* Mortarboard top */}
      <path
        d="M3.2 11.4L13.3 6.8C13.75 6.6 14.25 6.6 14.7 6.8L24.8 11.4C25.35 11.65 25.35 12.45 24.8 12.7L14.7 17.3C14.25 17.5 13.75 17.5 13.3 17.3L3.2 12.7C2.65 12.45 2.65 11.65 3.2 11.4Z"
        fill="#6366F1"
      />
      {/* Center button */}
      <circle cx="14" cy="12" r="1.35" fill="#FBBF24" />
      {/* Tassel cord & drop */}
      <path
        d="M14 12L21.5 14.2V19.2"
        stroke="#F59E0B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="20.2" y="18.5" width="2.6" height="3.6" rx="1.1" fill="#FBBF24" />
    </svg>
  );
}

/** Explore — Precision compass dial with coral north pointer */
export function NavExploreIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* Outer bezel */}
      <circle cx="14" cy="14" r="10.5" fill="#0EA5E9" />
      {/* Inner dial */}
      <circle cx="14" cy="14" r="8" fill="#F8FAFC" />
      {/* Subtle cardinal ticks */}
      <rect x="13.4" y="6.8" width="1.2" height="1.8" rx="0.6" fill="#94A3B8" />
      <rect x="13.4" y="19.4" width="1.2" height="1.8" rx="0.6" fill="#94A3B8" />
      <rect x="6.8" y="13.4" width="1.8" height="1.2" rx="0.6" fill="#94A3B8" />
      <rect x="19.4" y="13.4" width="1.8" height="1.2" rx="0.6" fill="#94A3B8" />
      {/* North pointer (coral red) */}
      <path d="M18.2 9.8L15.6 15.6L12.4 12.4L18.2 9.8Z" fill="#EF4444" />
      {/* South pointer (slate) */}
      <path d="M9.8 18.2L12.4 12.4L15.6 15.6L9.8 18.2Z" fill="#64748B" />
      {/* Center pivot */}
      <circle cx="14" cy="14" r="1.4" fill="#0F172A" />
    </svg>
  );
}

/** Progress — Academic achievement trophy cup */
export function NavProgressIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* Left & right handles */}
      <path
        d="M8 7.5H5.5C4.67 7.5 4 8.17 4 9V10.8C4 12.57 5.43 14 7.2 14H8.5"
        stroke="#D97706"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M20 7.5H22.5C23.33 7.5 24 8.17 24 9V10.8C24 12.57 22.57 14 20.8 14H19.5"
        stroke="#D97706"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Pedestal stem & base */}
      <rect x="12.25" y="17.5" width="3.5" height="3.5" fill="#D97706" />
      <rect x="8.5" y="20.75" width="11" height="2.75" rx="1.2" fill="#B45309" />
      {/* Cup body */}
      <path
        d="M8 6C8 5.45 8.45 5 9 5H19C19.55 5 20 5.45 20 6V12.2C20 15.51 17.31 18.2 14 18.2C10.69 18.2 8 15.51 8 12.2V6Z"
        fill="#FBBF24"
      />
      {/* Right half warm amber shade */}
      <path
        d="M14 5H19C19.55 5 20 5.45 20 6V12.2C20 15.51 17.31 18.2 14 18.2V5Z"
        fill="#F59E0B"
      />
      {/* Center emblem */}
      <path
        d="M14 8.2L14.95 10.12L17.07 10.43L15.54 11.92L15.9 14.03L14 13.03L12.1 14.03L12.46 11.92L10.93 10.43L13.05 10.12L14 8.2Z"
        fill="#FEF3C7"
      />
    </svg>
  );
}

/** Profile — Student badge icon (used in Mobile BottomNav) */
export function NavProfileIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="10.5" fill="#10B981" />
      <circle cx="14" cy="10.8" r="3.4" fill="#F8FAFC" />
      <path
        d="M7.6 20.6C8.85 17.85 11.22 16.4 14 16.4C16.78 16.4 19.15 17.85 20.4 20.6C18.75 22.35 16.48 23.4 14 23.4C11.52 23.4 9.25 22.35 7.6 20.6Z"
        fill="#F8FAFC"
      />
    </svg>
  );
}
