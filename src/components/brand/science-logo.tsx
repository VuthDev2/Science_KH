import { cn } from "@/lib/utils";

interface ScienceLogoProps {
  className?: string;
  /** Use the light-on-dark mark for surfaces that are always dark in both themes. */
  onDark?: boolean;
}

const IMG_BASE = "shrink-0 select-none object-contain";

/**
 * ScienceKH brand mark (flask · open book · orbit).
 * Renders the shared vector assets from /public, swapping to the light variant
 * on dark surfaces so the dark emerald shapes never sink into the background.
 */
export function ScienceLogo({ className, onDark = false }: ScienceLogoProps) {
  if (onDark) {
    return <img src="/logo-light.svg" alt="" aria-hidden="true" draggable={false} className={cn(IMG_BASE, className)} />;
  }

  return (
    <>
      <img
        src="/logo.svg"
        alt=""
        aria-hidden="true"
        draggable={false}
        className={cn(IMG_BASE, "dark:hidden", className)}
      />
      <img
        src="/logo-light.svg"
        alt=""
        aria-hidden="true"
        draggable={false}
        className={cn(IMG_BASE, "hidden dark:block", className)}
      />
    </>
  );
}
