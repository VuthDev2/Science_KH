// ==============================================================================
// @sciencekh/lab-core — Design System Tokens
// Calm, neutral UI chrome so the realistic bench is the hero.
// ==============================================================================

import type { LabSubject } from "./types";

export const LAB_TOKENS = {
  colors: {
    primary: "#0F766E",
    primaryHover: "#0D655E",
    primarySoft: "#CCFBF1",
    accent: "#F59E0B",
    accentSoft: "#FEF3C7",
    danger: "#DC2626",
    dangerSoft: "#FEE2E2",
    success: "#16A34A",
    successSoft: "#DCFCE7",
    surface: "#F8FAFC",
    surfaceElevated: "#FFFFFF",
    ink: "#0F172A",
    inkMuted: "#475569",
    border: "#E2E8F0",
  },
  subjects: {
    math: {
      accent: "#7C3AED",
      softBg: "#F3E8FF",
      border: "#DDD6FE",
      text: "#6D28D9",
    },
    physics: {
      accent: "#2563EB",
      softBg: "#DBEAFE",
      border: "#BFDBFE",
      text: "#1D4ED8",
    },
    chemistry: {
      accent: "#DB2777",
      softBg: "#FCE7F3",
      border: "#FBCFE8",
      text: "#BE185D",
    },
    biology: {
      accent: "#16A34A",
      softBg: "#DCFCE7",
      border: "#BBF7D0",
      text: "#15803D",
    },
    earth: {
      accent: "#0D9488",
      softBg: "#CCFBF1",
      border: "#99F6E4",
      text: "#0F766E",
    },
    ict: {
      accent: "#4F46E5",
      softBg: "#E0E7FF",
      border: "#C7D2FE",
      text: "#4338CA",
    },
  } satisfies Record<
    LabSubject,
    { accent: string; softBg: string; border: string; text: string }
  >,
  layout: {
    desktopLeftWidth: 280,
    desktopRightWidth: 320,
    cardRadius: 12,
    minTouchTarget: 44,
    transitionMs: 200,
  },
} as const;
