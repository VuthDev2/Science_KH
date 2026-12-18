import React, { useMemo, useState } from "react";
import type { LabLocale } from "@lab-core/types";
import { labAudio } from "@lab-core/audio-engine";
import { labRegistry } from "@lab-content/index";
import { computeGasLawState, type GasLawMode } from "@lab-engines/physics/src/gas-laws";
import {
  computeOrganicSynthesis,
  type AlcoholId,
  type CarboxylicAcidId,
  type OrganicReactionMode,
} from "@lab-engines/chemistry/src/organic-ester";
import {
  generateOnionRootTipCells,
  computeMitoticIndex,
  PHASE_LABELS,
  type MitoticPhase,
} from "@lab-engines/biology/src/mitosis";
import {
  simulateMonohybridCross,
  simulateDihybridCross,
  computeChiSquare,
} from "@lab-engines/biology/src/genetics";
import {
  GasLawsBenchScene,
  OrganicEsterBenchScene,
  MitosisBenchScene,
  GeneticsBenchScene,
} from "@lab-render/Grade12BenchScenes";
import { LabStageLayout } from "./LabStageLayout";
import { RotateCcw } from "lucide-react";

export type Grade12LabId =
  | "phys-gas-laws"
  | "chem-organic-ester"
  | "bio-mitosis"
  | "bio-genetics";

export function Grade12LabWorkspace({
  labId,
  locale,
}: {
  labId: Grade12LabId;
  locale: LabLocale;
}) {
  const isKm = locale === "km";
  const labDef = useMemo(() => labRegistry.getById(labId)!, [labId]);
  const [muted, setMuted] = useState(labAudio.isMuted());

  // 12.2 Gas Laws
  const [gasMode, setGasMode] = useState<GasLawMode>("boyle");
  const [volumeL, setVolumeL] = useState<number>(2.5);
  const [gasTempC, setGasTempC] = useState<number>(25);
  const [gasPoints, setGasPoints] = useState<Array<{ volumeL: number; pressureKpa: number; temperatureK: number }>>([]);

  // 12.4 Esterification
  const [orgMode, setOrgMode] = useState<OrganicReactionMode>("esterification");
  const [acid, setAcid] = useState<CarboxylicAcidId>("ethanoic");
  const [alcohol, setAlcohol] = useState<AlcoholId>("ethanol");
  const [hasCatalyst, setHasCatalyst] = useState<boolean>(true);
  const [refluxOn, setRefluxOn] = useState<boolean>(true);
  const [orgTempC, setOrgTempC] = useState<number>(75);
  const [orgTimeMin, setOrgTimeMin] = useState<number>(25);

  // 12.5 Mitosis
  const rootCells = useMemo(() => generateOnionRootTipCells(), []);
  const [selectedCellId, setSelectedCellId] = useState<string | null>(rootCells[2]?.id ?? null);
  const [classifications, setClassifications] = useState<Record<string, MitoticPhase>>({});

  // 12.6 Genetics
  const [genMode, setGenMode] = useState<"mono" | "di">("mono");
  const [parent1, setParent1] = useState<string>("Aa");
  const [parent2, setParent2] = useState<string>("Aa");
  const [sampleSize, setSampleSize] = useState<number>(400);
  const [sampleNonce, setSampleNonce] = useState<number>(0);

  const gasRes = useMemo(
    () => computeGasLawState({ mode: gasMode, molesN: 0.1, volumeL, temperatureC: gasTempC }),
    [gasMode, volumeL, gasTempC]
  );

  const orgRes = useMemo(
    () =>
      computeOrganicSynthesis({
        mode: orgMode,
        acid,
        alcohol,
        hasH2SO4Catalyst: hasCatalyst,
        refluxCondenserOn: refluxOn,
        temperatureC: orgTempC,
        timeMin: orgTimeMin,
      }),
    [orgMode, acid, alcohol, hasCatalyst, refluxOn, orgTempC, orgTimeMin]
  );

  const mitoticSummary = useMemo(() => computeMitoticIndex(rootCells), [rootCells]);

  const monoResult = useMemo(() => {
    void sampleNonce;
    if (genMode !== "mono") return null;
    return simulateMonohybridCross(parent1, parent2, sampleSize);
  }, [genMode, parent1, parent2, sampleSize, sampleNonce]);

  const diResult = useMemo(() => {
    void sampleNonce;
    if (genMode !== "di") return null;
    return simulateDihybridCross(sampleSize);
  }, [genMode, sampleSize, sampleNonce]);

  const chiResult = useMemo(() => {
    if (genMode === "mono" && monoResult) {
      if (parent1 === "Aa" && parent2 === "Aa") {
        return computeChiSquare([monoResult.dominantCount, monoResult.recessiveCount], [3, 1]);
      }
      if ((parent1 === "Aa" && parent2 === "aa") || (parent1 === "aa" && parent2 === "Aa")) {
        return computeChiSquare([monoResult.dominantCount, monoResult.recessiveCount], [1, 1]);
      }
      return null;
    }
    if (genMode === "di" && diResult) {
      return computeChiSquare([diResult.AB, diResult.Ab, diResult.aB, diResult.ab], [9, 3, 3, 1]);
    }
    return null;
  }, [genMode, monoResult, diResult, parent1, parent2]);

  const handleReset = () => {
    setVolumeL(2.5);
    setGasTempC(25);
    setGasPoints([]);
    setOrgTempC(75);
    setOrgTimeMin(25);
    setRefluxOn(true);
    setHasCatalyst(true);
    setClassifications({});
    setSampleNonce((c) => c + 1);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    labAudio.setMuted(next);
  };

  const alert =
    labId === "phys-gas-laws" && gasRes.isOverpressurized
      ? {
          tone: "danger" as const,
          message: isKm ? "ប្រយ័ត្ន! សម្ពាធលើស 420 kPa!" : "Over-pressurized (>420 kPa)! Increase piston volume.",
        }
      : labId === "chem-organic-ester" && orgRes.isBoilOffHazard
        ? {
            tone: "danger" as const,
            message: isKm ? orgRes.hazardMessageKm! : orgRes.hazardMessageEn!,
          }
        : null;

  const stage = (
    <>
      {labId === "phys-gas-laws" && <GasLawsBenchScene locale={locale} result={gasRes} points={gasPoints} />}
      {labId === "chem-organic-ester" && (
        <OrganicEsterBenchScene
          locale={locale}
          mode={orgMode}
          temperatureC={orgTempC}
          refluxOn={refluxOn}
          hasCatalyst={hasCatalyst}
          result={orgRes}
        />
      )}
      {labId === "bio-mitosis" && (
        <MitosisBenchScene
          locale={locale}
          cells={rootCells}
          selectedCellId={selectedCellId}
          classifications={classifications}
          onSelectCell={(id) => {
            setSelectedCellId(id);
            labAudio.playScaleBeep();
          }}
        />
      )}
      {labId === "bio-genetics" && (
        <GeneticsBenchScene
          locale={locale}
          parent1={parent1}
          parent2={parent2}
          mode={genMode}
          monoResult={monoResult}
          diResult={diResult}
          chiResult={chiResult}
        />
      )}
    </>
  );

  const selectedCell = rootCells.find((c) => c.id === selectedCellId) ?? null;
  const correctCount = rootCells.filter((c) => classifications[c.id] === c.truePhase).length;

  const controls = (
    <div className="space-y-3 text-xs">
      {labId === "phys-gas-laws" && (
        <>
          <div className="grid grid-cols-2 gap-2">
            {(["boyle", "charles"] as GasLawMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setGasMode(m);
                  setGasPoints([]);
                  labAudio.playGlassClink();
                }}
                className={`px-2.5 py-2 rounded-xl font-bold border cursor-pointer min-h-[44px] ${
                  gasMode === m ? "bg-[#0F766E] text-white border-[#0F766E]" : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {m === "boyle" ? "Boyle (P–V)" : "Charles (V–T)"}
              </button>
            ))}
          </div>
          {gasMode === "boyle" ? (
            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>{isKm ? "មាឌ V (L)" : "Volume V (L)"}</span>
                <span className="text-[#0F766E]">{volumeL.toFixed(1)} L</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={6}
                step={0.1}
                value={volumeL}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setVolumeL(next);
                  const test = computeGasLawState({ mode: "boyle", molesN: 0.1, volumeL: next, temperatureC: gasTempC });
                  if (test.isOverpressurized) labAudio.playHazardBuzzer();
                }}
                className="w-full accent-[#0F766E] cursor-pointer"
              />
            </div>
          ) : (
            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>{isKm ? "សីតុណ្ហភាព (°C)" : "Temperature (°C)"}</span>
                <span className="text-[#0F766E]">{gasTempC} °C</span>
              </div>
              <input
                type="range"
                min={-20}
                max={120}
                step={5}
                value={gasTempC}
                onChange={(e) => setGasTempC(Number(e.target.value))}
                className="w-full accent-[#0F766E] cursor-pointer"
              />
            </div>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setGasPoints((prev) => [
                  ...prev,
                  { volumeL: gasRes.volumeL, pressureKpa: gasRes.pressureKpa, temperatureK: gasRes.temperatureK },
                ]);
                labAudio.playSuccessChime();
              }}
              className="flex-1 px-3 py-2 rounded-xl bg-[#0F766E] text-white font-bold cursor-pointer min-h-[44px]"
            >
              {isKm ? "កត់ត្រាចំណុច" : "Log Point"}
            </button>
            <button
              type="button"
              onClick={() => setGasPoints([])}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold cursor-pointer min-h-[44px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </>
      )}

      {labId === "chem-organic-ester" && (
        <>
          <div className="grid grid-cols-2 gap-2">
            {(["esterification", "saponification"] as OrganicReactionMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setOrgMode(m)}
                className={`px-2 py-2 rounded-xl font-bold border cursor-pointer min-h-[44px] ${
                  orgMode === m ? "bg-[#0F766E] text-white border-[#0F766E]" : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {m === "esterification" ? (isKm ? "អេស្ទែកម្ម" : "Esterification") : isKm ? "សាប៊ូកម្ម" : "Saponification"}
              </button>
            ))}
          </div>
          {orgMode === "esterification" && (
            <>
              <div className="flex flex-wrap gap-1.5">
                {(["ethanoic", "butanoic", "salicylic"] as CarboxylicAcidId[]).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAcid(a)}
                    className={`px-2.5 py-1.5 rounded-lg border font-bold cursor-pointer ${
                      acid === a ? "bg-teal-50 border-[#0F766E] text-[#0F766E]" : "border-slate-200"
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["methanol", "ethanol", "butanol"] as AlcoholId[]).map((al) => (
                  <button
                    key={al}
                    type="button"
                    onClick={() => setAlcohol(al)}
                    className={`px-2.5 py-1.5 rounded-lg border font-bold cursor-pointer ${
                      alcohol === al ? "bg-teal-50 border-[#0F766E] text-[#0F766E]" : "border-slate-200"
                    }`}
                  >
                    {al}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setHasCatalyst((p) => !p);
                    labAudio.playLiquidDrop();
                  }}
                  className={`px-2.5 py-2 rounded-xl font-bold border cursor-pointer min-h-[40px] ${
                    hasCatalyst ? "bg-amber-50 border-amber-500 text-amber-800" : "border-slate-200"
                  }`}
                >
                  H₂SO₄: {hasCatalyst ? "ON" : "OFF"}
                </button>
                <button
                  type="button"
                  onClick={() => setRefluxOn((p) => !p)}
                  className={`px-2.5 py-2 rounded-xl font-bold border cursor-pointer min-h-[40px] ${
                    refluxOn ? "bg-sky-50 border-sky-500 text-sky-800" : "border-slate-200"
                  }`}
                >
                  Reflux: {refluxOn ? "ON" : "OFF"}
                </button>
              </div>
            </>
          )}
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>{isKm ? "សីតុណ្ហភាព (°C)" : "Temperature (°C)"}</span>
              <span>{orgTempC} °C</span>
            </div>
            <input
              type="range"
              min={25}
              max={95}
              step={5}
              value={orgTempC}
              onChange={(e) => {
                const next = Number(e.target.value);
                setOrgTempC(next);
                if (orgMode === "esterification" && next > 78 && !refluxOn) labAudio.playHazardBuzzer();
              }}
              className="w-full accent-[#0F766E] cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>{isKm ? "រយៈពេល (min)" : "Time (min)"}</span>
              <span>{orgTimeMin} min</span>
            </div>
            <input type="range" min={5} max={45} step={5} value={orgTimeMin} onChange={(e) => setOrgTimeMin(Number(e.target.value))} className="w-full accent-[#0F766E] cursor-pointer" />
          </div>
        </>
      )}

      {labId === "bio-mitosis" && (
        <>
          {selectedCell && (
            <div className="space-y-2">
              <div className="font-bold">
                {isKm ? `សម្គាល់វគ្គសម្រាប់ ${selectedCell.id}:` : `Classify ${selectedCell.id}:`}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(PHASE_LABELS) as MitoticPhase[]).map((ph) => (
                  <button
                    key={ph}
                    type="button"
                    onClick={() => {
                      setClassifications((prev) => ({ ...prev, [selectedCell.id]: ph }));
                      if (ph === selectedCell.truePhase) labAudio.playSuccessChime();
                      else labAudio.playHazardBuzzer();
                    }}
                    className={`px-2.5 py-2 rounded-xl font-bold border cursor-pointer min-h-[40px] ${
                      classifications[selectedCell.id] === ph ? "bg-[#0F766E] text-white border-[#0F766E]" : "border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {isKm ? PHASE_LABELS[ph].km : PHASE_LABELS[ph].en}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 flex justify-between font-bold">
            <span>{correctCount} / {rootCells.length}</span>
            <span className="text-[#0F766E]">MI = {mitoticSummary.mitoticIndexPct}%</span>
          </div>
        </>
      )}

      {labId === "bio-genetics" && (
        <>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setGenMode("mono")}
              className={`px-2.5 py-2 rounded-xl font-bold border cursor-pointer min-h-[44px] ${
                genMode === "mono" ? "bg-[#0F766E] text-white border-[#0F766E]" : "border-slate-200"
              }`}
            >
              {isKm ? "ម៉ូណូអ៊ីប្រ៊ីដ" : "Monohybrid"}
            </button>
            <button
              type="button"
              onClick={() => setGenMode("di")}
              className={`px-2.5 py-2 rounded-xl font-bold border cursor-pointer min-h-[44px] ${
                genMode === "di" ? "bg-[#0F766E] text-white border-[#0F766E]" : "border-slate-200"
              }`}
            >
              {isKm ? "ឌីអ៊ីប្រ៊ីដ" : "Dihybrid"}
            </button>
          </div>
          {genMode === "mono" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold">P₁:</span>
                <div className="flex gap-1">
                  {["AA", "Aa", "aa"].map((g) => (
                    <button key={g} type="button" onClick={() => setParent1(g)} className={`px-2.5 py-1.5 rounded-lg border font-mono font-bold cursor-pointer ${parent1 === g ? "bg-teal-50 border-[#0F766E] text-[#0F766E]" : "border-slate-200"}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold">P₂:</span>
                <div className="flex gap-1">
                  {["AA", "Aa", "aa"].map((g) => (
                    <button key={g} type="button" onClick={() => setParent2(g)} className={`px-2.5 py-1.5 rounded-lg border font-mono font-bold cursor-pointer ${parent2 === g ? "bg-teal-50 border-[#0F766E] text-[#0F766E]" : "border-slate-200"}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div className="grid grid-cols-3 gap-1.5">
            {[100, 400, 1000].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setSampleSize(n);
                  setSampleNonce((c) => c + 1);
                  labAudio.playSuccessChime();
                }}
                className={`px-2 py-2 rounded-xl font-bold border cursor-pointer min-h-[44px] ${
                  sampleSize === n ? "bg-[#0F766E] text-white border-[#0F766E]" : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );

  return (
    <LabStageLayout
      locale={locale}
      title={isKm ? labDef.title.km : labDef.title.en}
      subtitle={isKm ? labDef.objective.km : labDef.objective.en}
      muted={muted}
      onToggleMute={toggleMute}
      onReset={handleReset}
      stage={stage}
      controls={controls}
      alert={alert}
      guideHint={labDef.steps[0] ? (isKm ? labDef.steps[0].instruction.km : labDef.steps[0].instruction.en) : undefined}
      manualSubject={labDef.subject === "chemistry" || labDef.subject === "physics" || labDef.subject === "biology" ? labDef.subject : null}
    />
  );
}
