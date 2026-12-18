import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Transforms raw LaTeX tokens in display titles into clean, elegant mathematical Unicode.
 * e.g., "រូបមន្តខួបប៉ោលទោល (T = 2\pi \sqrt{l / g})" -> "រូបមន្តខួបប៉ោលទោល (T = 2π √(l/g))"
 */
export function cleanLatexDisplayTitle(title: string | undefined | null): string {
  if (!title) return "";
  return title
    .replace(/\\pi\b/g, "π")
    .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
    .replace(/\\sqrt\b/g, "√")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/\\cdot/g, "·")
    .replace(/\\times/g, "×")
    .replace(/\\Delta\b/g, "Δ")
    .replace(/\\Omega\b/g, "Ω")
    .replace(/\\alpha\b/g, "α")
    .replace(/\\beta\b/g, "β")
    .replace(/\\gamma\b/g, "γ")
    .replace(/\\lambda\b/g, "λ")
    .replace(/\\rho\b/g, "ρ")
    .replace(/\\theta\b/g, "θ")
    .replace(/\\mu\b/g, "μ")
    .replace(/\\sigma\b/g, "σ")
    .replace(/\\omega\b/g, "ω")
    .replace(/\\pm\b/g, "±")
    .replace(/\\leq\b/g, "≤")
    .replace(/\\geq\b/g, "≥")
    .replace(/\\neq\b/g, "≠")
    .replace(/\\approx\b/g, "≈")
    .replace(/\\implies\b/g, "⇒")
    .replace(/\\text\{([^}]+)\}/g, "$1")
    .replace(/\\left|\\right/g, "")
    .replace(/\\quad|\\,/g, " ")
    .replace(/\\([a-zA-Z]+)/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/**
 * Sanitizes LaTeX math strings, restoring missing backslashes or tokens for KaTeX.
 */
export function cleanLatexMathString(raw: string | undefined | null): string {
  if (!raw) return "";
  let s = raw.trim();
  if (s.startsWith("$") && s.endsWith("$")) {
    s = s.slice(1, -1).trim();
  }
  return s
    .replace(/(^|[^\\a-zA-Z])mathbb\{/g, "$1\\mathbb{")
    .replace(/(^|[^\\a-zA-Z])frac\{/g, "$1\\frac{")
    .replace(/(^|[^\\a-zA-Z])sqrt\{/g, "$1\\sqrt{")
    .replace(/(^|[^\\a-zA-Z])pm\b/g, "$1\\pm")
    .replace(/(^|[^\\a-zA-Z])times\b/g, "$1\\times")
    .replace(/(^|[^\\a-zA-Z])cdot\b/g, "$1\\cdot")
    .replace(/(^|[^\\a-zA-Z])neq\b/g, "$1\\neq")
    .replace(/(^|[^\\a-zA-Z])leq\b/g, "$1\\leq")
    .replace(/(^|[^\\a-zA-Z])geq\b/g, "$1\\geq")
    .replace(/(^|[^\\a-zA-Z])approx\b/g, "$1\\approx")
    .replace(/(^|[^\\a-zA-Z])implies\b/g, "$1\\implies")
    .replace(/(^|[^\\a-zA-Z])alpha\b/g, "$1\\alpha")
    .replace(/(^|[^\\a-zA-Z])beta\b/g, "$1\\beta")
    .replace(/(^|[^\\a-zA-Z])pi\b/g, "$1\\pi")
    .replace(/(^|[^\\a-zA-Z])rho\b/g, "$1\\rho")
    .replace(/(^|[^\\a-zA-Z])theta\b/g, "$1\\theta")
    .replace(/(^|[^\\a-zA-Z])omega\b/g, "$1\\omega")
    .replace(/(^|[^\\a-zA-Z])Delta\b/g, "$1\\Delta")
    .replace(/(^|[^\\a-zA-Z])Omega\b/g, "$1\\Omega")
    .replace(/(^|[^\\a-zA-Z])Sigma\b/g, "$1\\Sigma")
    .replace(/(^|[^\\a-zA-Z])parallel\b/g, "$1\\parallel")
    .replace(/(^|[^\\a-zA-Z])perp\b/g, "$1\\perp")
    .replace(/(^|[^\\a-zA-Z])dots\b/g, "$1\\dots")
    .replace(/(^|[^\\a-zA-Z])in\b/g, "$1\\in")
    .replace(/(^|[^\\a-zA-Z])infty\b/g, "$1\\infty");
}
