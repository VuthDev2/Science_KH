// ==============================================================================
// @sciencekh/lab-core — Internationalization (Khmer default + English toggle)
// ==============================================================================

import type { LabLocale, LabSubject, LocalizedText } from "./types";

const KHMER_DIGITS = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"] as const;

export function toKhmerDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => KHMER_DIGITS[Number(d)] ?? d);
}

export function formatLabNumber(
  value: number,
  options?: {
    decimals?: number;
    khmerNumerals?: boolean;
  },
): string {
  const decimals = options?.decimals ?? 2;
  const formatted = Number.isFinite(value) ? value.toFixed(decimals) : "0";
  return options?.khmerNumerals ? toKhmerDigits(formatted) : formatted;
}

export function tText(text: LocalizedText, locale: LabLocale): string {
  return locale === "km" ? text.km : text.en;
}

export const SUBJECT_LABELS: Record<LabSubject, LocalizedText> = {
  math: { km: "គណិតវិទ្យា", en: "Mathematics" },
  physics: { km: "រូបវិទ្យា", en: "Physics" },
  chemistry: { km: "គីមីវិទ្យា", en: "Chemistry" },
  biology: { km: "ជីវវិទ្យា", en: "Biology" },
  earth: { km: "ផែនដីវិទ្យា", en: "Earth Science" },
  ict: { km: "បច្ចេកវិទ្យា ICT", en: "ICT" },
};

export const LAB_UI_STRINGS = {
  km: {
    title: "បន្ទប់ពិសោធន៍និម្មិត",
    subtitle: "ពិសោធន៍វិទ្យាសាស្ត្រពិតប្រាកដ សម្រាប់ថ្នាក់ទី ៧–១២",
    gradeLabel: "ថ្នាក់ទី",
    allGrades: "គ្រប់ថ្នាក់",
    allSubjects: "គ្រប់មុខវិជ្ជា",
    continueWhereLeftOff: "បន្តពីកន្លែងដែលអ្នកបានឈប់",
    recommendedForGrade: "ណែនាំសម្រាប់ថ្នាក់របស់អ្នក",
    searchPlaceholder: "ស្វែងរកតាមគោលបំណង ឧ. វាស់ទំនាញ តេស្ត pH មើលកោសិកា គូសក្រាប...",
    guidedMode: "មានការណែនាំ",
    freeMode: "រុករកសេរី",
    enterLab: "ចូលបន្ទប់ពិសោធន៍",
    play: "ចាប់ផ្តើម",
    pause: "ផ្អាក",
    reset: "កំណត់ឡើងវិញ",
    resetBench: "សម្អាតតុពិសោធន៍",
    slowMotion: "ចលនាយឺត",
    zoomIn: "ពង្រីក",
    zoomOut: "បង្រួម",
    steps: "ជំហាន",
    data: "ទិន្នន័យ",
    graph: "ក្រាប",
    notebook: "សៀវភៅកំណត់ត្រា",
    instruments: "ឧបករណ៍វាស់",
    submitResult: "បញ្ជូនលទ្ធផលរបស់អ្នក",
    yourResult: "លទ្ធផលរបស់អ្នក",
    expectedResult: "តម្លៃទ្រឹស្តី",
    percentError: "កម្រិតលម្អៀង (%)",
    safetyAlert: "ហេតុការណ៍សុវត្ថិភាព",
    whyHappened: "ហេតុអ្វីបានជាកើតឡើង៖",
    inRealLab: "នៅក្នុងបន្ទប់ពិសោធន៍ពិត អ្នកគួរ៖",
    copyCsv: "ចម្លង CSV",
    exportPdf: "រក្សាទុក PDF",
    minutes: "នាទី",
    completed: "បានបញ្ចប់",
    tryNext: "សាកល្បងបន្ទាប់",
    khmerNumerals: "លេខខ្មែរ",
  },
  en: {
    title: "Virtual Laboratory",
    subtitle: "Realistic STEM experiments for Grades 7–12",
    gradeLabel: "Grade",
    allGrades: "All Grades",
    allSubjects: "All Subjects",
    continueWhereLeftOff: "Continue where you left off",
    recommendedForGrade: "Recommended for your grade",
    searchPlaceholder: "Search by goal: measure gravity, test pH, see a cell, plot a function...",
    guidedMode: "Guided",
    freeMode: "Free Explore",
    enterLab: "Enter Lab",
    play: "Play",
    pause: "Pause",
    reset: "Reset",
    resetBench: "Reset Bench",
    slowMotion: "Slow-Mo",
    zoomIn: "Zoom In",
    zoomOut: "Zoom Out",
    steps: "Steps",
    data: "Data",
    graph: "Graph",
    notebook: "Notebook",
    instruments: "Instruments",
    submitResult: "Submit Your Measurement",
    yourResult: "Your Result",
    expectedResult: "Expected Value",
    percentError: "Percentage Error",
    safetyAlert: "Safety & Consequence",
    whyHappened: "Why this happened:",
    inRealLab: "In a real lab, you would:",
    copyCsv: "Copy CSV",
    exportPdf: "Export PDF",
    minutes: "min",
    completed: "Completed",
    tryNext: "Try Next",
    khmerNumerals: "Khmer Numerals",
  },
} as const;
