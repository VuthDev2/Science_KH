// ==============================================================================
// @sciencekh/lab-ui-native — Printable A4 PDF Lab Report Exporter
// Produces a clean academic report with graph, trials table, conclusion,
// student name, date, grade, and subject.
// ==============================================================================

import { SUBJECT_LABELS, tText } from "@lab-core/i18n";
import type { LabDefinition, LabLocale, TrialRecord } from "@lab-core/types";

export interface ExportLabReportOptions {
  lab: LabDefinition;
  locale: LabLocale;
  studentName: string;
  grade: number;
  trials: TrialRecord[];
  observations: string;
  conclusion: string;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildTrialsSvgPlot(trials: TrialRecord[]): string {
  const points = trials
    .map((t) => ({
      x: Number(t.parameters.lengthM ?? 0),
      y: Math.pow(Number(t.measuredValues.measuredT ?? 0), 2),
    }))
    .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y) && p.x > 0 && p.y > 0)
    .sort((a, b) => a.x - b.x);

  if (points.length === 0) return "";
  const maxX = Math.max(2.0, ...points.map((p) => p.x));
  const maxY = Math.max(8.0, ...points.map((p) => p.y));
  const w = 440;
  const h = 160;
  const pad = 28;

  const circles = points
    .map((p) => {
      const cx = pad + (p.x / maxX) * (w - pad * 2);
      const cy = h - pad - (p.y / maxY) * (h - pad * 2);
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4" fill="#0F766E" />`;
    })
    .join("");

  return `
    <div style="margin:16px 0;">
      <div style="font-size:12px;font-weight:700;margin-bottom:6px;color:#0F172A;">T² vs L Plot</div>
      <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="border:1px solid #E2E8F0;border-radius:8px;background:#F8FAFC;">
        <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="#64748B" stroke-width="1.5" />
        <line x1="${pad}" y1="${pad}" x2="${pad}" y2="${h - pad}" stroke="#64748B" stroke-width="1.5" />
        ${circles}
        <text x="${w / 2}" y="${h - 6}" font-size="10" text-anchor="middle" fill="#475569">L (m)</text>
        <text x="10" y="${h / 2}" font-size="10" text-anchor="middle" fill="#475569" transform="rotate(-90 10 ${h / 2})">T² (s²)</text>
      </svg>
    </div>
  `;
}

export function openPrintableLabReport(opts: ExportLabReportOptions): boolean {
  if (typeof window === "undefined") return false;
  const win = window.open("", "_blank", "width=860,height=960");
  if (!win) return false;

  const isKm = opts.locale === "km";
  const subjectName = tText(SUBJECT_LABELS[opts.lab.subject], opts.locale);
  const dateStr = new Date().toLocaleDateString(isKm ? "km-KH" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const rowsHtml = opts.trials
    .map(
      (t, idx) => `
      <tr>
        <td style="padding:6px 8px;border:1px solid #CBD5E1;">${idx + 1}</td>
        <td style="padding:6px 8px;border:1px solid #CBD5E1;font-family:monospace;">${escapeHtml(String(t.parameters.lengthM ?? "-"))}</td>
        <td style="padding:6px 8px;border:1px solid #CBD5E1;font-family:monospace;">${escapeHtml(String(t.parameters.angleDeg ?? "-"))}</td>
        <td style="padding:6px 8px;border:1px solid #CBD5E1;font-family:monospace;">${escapeHtml(String(t.measuredValues.oscillations ?? "-"))}</td>
        <td style="padding:6px 8px;border:1px solid #CBD5E1;font-family:monospace;">${escapeHtml(String(t.measuredValues.measuredT ?? "-"))}</td>
      </tr>`,
    )
    .join("");

  win.document.write(`<!DOCTYPE html>
<html lang="${opts.locale}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(tText(opts.lab.title, opts.locale))} — ScienceKH Report</title>
  <style>
    @page { size: A4; margin: 18mm; }
    body { font-family: 'Kantumruy Pro', 'Inter', system-ui, sans-serif; color: #0F172A; line-height: 1.6; }
  </style>
</head>
<body>
  <div style="border-bottom:2px solid #0F766E;padding-bottom:10px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:flex-end;">
    <div>
      <div style="font-size:11px;font-weight:700;color:#0F766E;text-transform:uppercase;">ScienceKH Virtual Laboratory Report</div>
      <h1 style="margin:4px 0 0;font-size:20px;">${escapeHtml(tText(opts.lab.title, opts.locale))}</h1>
    </div>
    <div style="text-align:right;font-size:12px;color:#475569;">
      <div><strong>${isKm ? "សិស្ស៖" : "Student:"}</strong> ${escapeHtml(opts.studentName)}</div>
      <div><strong>${isKm ? "ថ្នាក់ / មុខវិជ្ជា៖" : "Grade / Subject:"}</strong> ${opts.grade} · ${escapeHtml(subjectName)}</div>
      <div><strong>${isKm ? "កាលបរិច្ឆេទ៖" : "Date:"}</strong> ${escapeHtml(dateStr)}</div>
    </div>
  </div>

  <p style="font-size:13px;color:#334155;"><strong>${isKm ? "គោលបំណង៖" : "Objective:"}</strong> ${escapeHtml(tText(opts.lab.objective, opts.locale))}</p>

  <h2 style="font-size:14px;margin-top:18px;">${isKm ? "តារាងទិន្នន័យសាកល្បង" : "Recorded Trials"}</h2>
  <table style="width:100%;border-collapse:collapse;font-size:12px;">
    <thead>
      <tr style="background:#F1F5F9;">
        <th style="padding:6px 8px;border:1px solid #CBD5E1;text-align:left;">#</th>
        <th style="padding:6px 8px;border:1px solid #CBD5E1;text-align:left;">L (m)</th>
        <th style="padding:6px 8px;border:1px solid #CBD5E1;text-align:left;">θ₀ (°)</th>
        <th style="padding:6px 8px;border:1px solid #CBD5E1;text-align:left;">Osc</th>
        <th style="padding:6px 8px;border:1px solid #CBD5E1;text-align:left;">T (s)</th>
      </tr>
    </thead>
    <tbody>${rowsHtml || '<tr><td colspan="5" style="padding:8px;border:1px solid #CBD5E1;text-align:center;color:#64748B;">No trials recorded</td></tr>'}</tbody>
  </table>

  ${buildTrialsSvgPlot(opts.trials)}

  <h2 style="font-size:14px;margin-top:18px;">${isKm ? "កំណត់ត្រាសង្កេត" : "Observations"}</h2>
  <div style="min-height:48px;padding:10px;border:1px solid #CBD5E1;border-radius:8px;font-size:12px;white-space:pre-wrap;">${escapeHtml(opts.observations || "-")}</div>

  <h2 style="font-size:14px;margin-top:14px;">${isKm ? "សេចក្តីសន្និដ្ឋាន" : "Conclusion"}</h2>
  <div style="min-height:48px;padding:10px;border:1px solid #CBD5E1;border-radius:8px;font-size:12px;white-space:pre-wrap;">${escapeHtml(opts.conclusion || "-")}</div>

  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`);
  win.document.close();
  return true;
}
