// ==============================================================================
// @sciencekh/lab-ui-web — Grade 7 Interactive Game Workspaces (7.2, 7.3, 7.4)
// Shared responsive Desktop + Mobile game benches with Procedural Web Audio.
// ==============================================================================

import { useMemo, useState } from "react";
import { Volume2, VolumeX, RotateCcw, AlertTriangle } from "lucide-react";
import { labAudio, formatLabNumber, type LabLocale } from "@lab-core/index";
import { labRegistry } from "@lab-content/index";
import { LabLocalRepository } from "@lab-storage/index";
import {
  createInitialSeparationState,
  sweepMagnet,
  addWaterAndStir,
  filterMixture,
  evaporateFiltrate,
} from "@lab-engines/chemistry/src/separation";
import {
  DENSITY_SAMPLES,
  computeCylinderLevelMl,
} from "@lab-engines/physics/src/density";
import { computeSoilDrainage } from "@lab-engines/earth/src/soil";
import { SeparationBenchScene } from "@lab-render/SeparationBenchScene";
import { DensityBenchScene } from "@lab-render/DensityBenchScene";
import { SoilPermeabilityBenchScene } from "@lab-render/SoilPermeabilityBenchScene";
import { PeriodSubmissionCard } from "@lab-instruments/index";
import type { SubmissionResult } from "@lab-core/types";

export interface Grade7LabWorkspaceProps {
  labId: "chem-separation" | "phys-density" | "earth-soil-permeability";
  locale: LabLocale;
}

export function Grade7LabWorkspace({ labId, locale }: Grade7LabWorkspaceProps) {
  const isKhmer = locale === "km";
  const repo = useMemo(() => new LabLocalRepository(), []);
  const labDef = useMemo(() => labRegistry.getById(labId)!, [labId]);
  const [muted, setMuted] = useState(labAudio.isMuted());
  const [submission, setSubmission] = useState<SubmissionResult | null>(null);

  // 7.2 Separation state
  const [sepState, setSepState] = useState(createInitialSeparationState);
  const [flame, setFlame] = useState<"gentle" | "high">("gentle");

  // 7.3 Density state
  const [sampleIdx, setSampleIdx] = useState(0);
  const [onScale, setOnScale] = useState(false);
  const [submerged, setSubmerged] = useState(false);
  const [cracked, setCracked] = useState(false);
  const sample = DENSITY_SAMPLES[sampleIdx];
  const waterLevel = computeCylinderLevelMl(50, sample, submerged);

  // 7.4 Soil state
  const [minutes, setMinutes] = useState(0);
  const [hasPlug, setHasPlug] = useState(true);
  const clayRes = computeSoilDrainage("clay", minutes, 100, hasPlug);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    labAudio.setMuted(next);
  };

  const handleSubmit = (res: SubmissionResult) => {
    setSubmission(res);
    if (res.withinTolerance) labAudio.playSuccessChime();
    repo.upsertProgress({
      labId: labDef.id,
      completed: res.withinTolerance,
      lastVisitedAt: Date.now(),
      lastMode: "guided",
      bestPercentError: res.percentError,
    });
  };

  return (
    <div className="space-y-3 pb-24 lg:pb-8 text-slate-900 dark:text-slate-100">
      {/* Top Toolbar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">
          {isKhmer ? labDef.title.km : labDef.title.en}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute" : "Mute"}
            className="min-w-[44px] min-h-[44px] grid place-items-center rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-[#0F766E]" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setSepState(createInitialSeparationState());
              setOnScale(false);
              setSubmerged(false);
              setCracked(false);
              setMinutes(0);
              setHasPlug(true);
              setSubmission(null);
            }}
            className="min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isKhmer ? "កំណត់ឡើងវិញ" : "Reset"}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-4 items-start">
        <div className="space-y-3 [&_svg]:max-h-[260px] sm:[&_svg]:max-h-[380px] [&_svg]:mx-auto">
          {labId === "chem-separation" && (
            <>
              {sepState.crystalSpitHazard && (
                <div className="rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>
                    {isKhmer
                      ? "គ្រោះថ្នាក់! អំបិលក្តៅខ្ទាតចេញដោយសារភ្លើងខ្លាំងពេក។ សូមប្រើភ្លើងតិចៗ!"
                      : "Crystal Spitting Hazard! Heating aggressively at dryness causes hot NaCl crystals to pop."}
                  </span>
                </div>
              )}
              <SeparationBenchScene
                state={sepState}
                flameIntensity={flame}
                locale={locale}
                onSweepMagnet={() => {
                  labAudio.playMagnetSnap();
                  setSepState((s) => sweepMagnet(s));
                }}
                onAddWater={() => {
                  labAudio.playLiquidDrop();
                  setSepState((s) => addWaterAndStir(s, 50));
                }}
                onFilter={() => {
                  labAudio.playGlassClink();
                  setSepState((s) => filterMixture(s));
                }}
                onHeat={() => {
                  const next = evaporateFiltrate(sepState, 35, flame);
                  if (next.crystalSpitHazard) labAudio.playHazardBuzzer();
                  else labAudio.playLiquidDrop();
                  setSepState(next);
                }}
              />
            </>
          )}

          {labId === "phys-density" && (
            <DensityBenchScene
              sample={sample}
              onScale={onScale}
              submerged={submerged}
              waterLevelMl={waterLevel}
              cracked={cracked}
              locale={locale}
              onPlaceOnScale={() => {
                labAudio.playScaleBeep();
                setOnScale(true);
              }}
              onLowerIntoWater={() => {
                labAudio.playWaterSplash();
                setSubmerged(true);
              }}
            />
          )}

          {labId === "earth-soil-permeability" && (
            <>
              {!hasPlug && minutes > 0 && (
                <div className="rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>
                    {isKhmer
                      ? "ភ្លេចញាត់សំឡី! ដីបានហូរធ្លាក់ចូលក្នុងកែវ។"
                      : "Cotton plug omitted! Soil washed straight into the measuring cup."}
                  </span>
                </div>
              )}
              <SoilPermeabilityBenchScene
                minutesElapsed={minutes}
                hasCottonPlug={hasPlug}
                locale={locale}
              />
            </>
          )}
        </div>

        {/* Right Controls & Submission */}
        <aside className="space-y-3">
          {labId === "chem-separation" && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-2.5 text-xs">
              <div className="font-bold">{isKhmer ? "កម្រិតភ្លើង" : "Burner Flame"}</div>
              <div className="grid grid-cols-2 gap-2">
                {(["gentle", "high"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFlame(f)}
                    className={`min-h-[40px] rounded-lg border font-bold cursor-pointer ${
                      flame === f ? "bg-[#0F766E] text-white border-[#0F766E]" : "border-slate-200"
                    }`}
                  >
                    {f === "gentle" ? (isKhmer ? "ភ្លើងតិច" : "Gentle") : isKhmer ? "ភ្លើងខ្លាំង" : "High"}
                  </button>
                ))}
              </div>
              <div>Fe: {sepState.ironRemovedG} g · SiO₂: {sepState.sandResidueG} g · NaCl: {sepState.saltCrystalsG} g</div>
              <PeriodSubmissionCard
                quantityId="saltCrystalsG"
                label="m_NaCl"
                unit="g"
                expectedValue={5.0}
                locale={locale}
                lastSubmission={submission}
                onSubmit={handleSubmit}
              />
            </div>
          )}

          {labId === "phys-density" && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-3 text-xs">
              <label className="block font-bold">{isKhmer ? "ជ្រើសរើសវត្ថុ" : "Select Sample"}</label>
              <select
                value={sampleIdx}
                onChange={(e) => {
                  setSampleIdx(Number(e.target.value));
                  setOnScale(false);
                  setSubmerged(false);
                  setSubmission(null);
                }}
                className="w-full h-10 rounded-lg border border-slate-200 px-2.5 font-semibold"
              >
                {DENSITY_SAMPLES.map((s, idx) => (
                  <option key={s.id} value={idx}>
                    {isKhmer ? s.nameKm : s.nameEn}
                  </option>
                ))}
              </select>
              <PeriodSubmissionCard
                quantityId="density"
                label="ρ = m / V"
                unit="g/cm³"
                expectedValue={sample.trueDensityGcm3}
                locale={locale}
                lastSubmission={submission}
                onSubmit={handleSubmit}
              />
            </div>
          )}

          {labId === "earth-soil-permeability" && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-3 text-xs">
              <div className="flex justify-between font-bold">
                <span>{isKhmer ? "ពេលវេលា" : "Time-Lapse"}</span>
                <span className="font-mono text-[#0F766E]">{formatLabNumber(minutes, { decimals: 1 })} min</span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                step={0.5}
                value={minutes}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setMinutes(v);
                  if (v > 0) labAudio.playLiquidDrop();
                }}
                className="w-full accent-[#0F766E]"
              />
              <label className="flex items-center gap-2 font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasPlug}
                  onChange={(e) => setHasPlug(e.target.checked)}
                  className="accent-[#0F766E]"
                />
                <span>{isKhmer ? "ញាត់សំឡីក្នុងជីឡាវ" : "Cotton plug in funnel"}</span>
              </label>
              <PeriodSubmissionCard
                quantityId="clayRetentionPct"
                label={isKhmer ? "ការរក្សាទឹកដីឥដ្ឋ" : "Clay Retention"}
                unit="%"
                expectedValue={clayRes.retentionPct}
                locale={locale}
                lastSubmission={submission}
                onSubmit={handleSubmit}
              />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
