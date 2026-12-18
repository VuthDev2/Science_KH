import React, { useEffect, useMemo, useRef, useState } from "react";
import type { LabLocale } from "@lab-core/types";
import { labAudio } from "@lab-core/audio-engine";
import { labRegistry } from "@lab-content/index";
import {
  computeHookesLaw,
  fitSpringConstant,
  computeResonanceTube,
  estimateSpeedFromResonances,
  type SpringType,
} from "@lab-engines/physics/src/index";
import {
  evaluateFlameTest,
  FLAME_CATION_DATA,
  computeReactionRate,
  type CationId,
  type KnownCationId,
} from "@lab-engines/chemistry/src/index";
import {
  computePotatoOsmosis,
  STOMATA_FIELDS,
  computeStomataDensity,
  type LeafCondition,
} from "@lab-engines/biology/src/index";
import {
  HookesLawBenchScene,
  FlameTestsBenchScene,
  OsmosisBenchScene,
  SoundResonanceBenchScene,
  ThiosulfateClockBenchScene,
  StomataBenchScene,
} from "@lab-render/Grade1011BenchScenes";
import { LabStageLayout } from "./LabStageLayout";
import { CheckCircle2, Volume2, VolumeX, RotateCcw } from "lucide-react";

export type Grade1011LabId =
  | "phys-hookes-law"
  | "chem-flame-tests"
  | "bio-osmosis"
  | "phys-sound-resonance"
  | "chem-reaction-rate"
  | "bio-stomata";

export function Grade1011LabWorkspace({
  labId,
  locale,
}: {
  labId: Grade1011LabId;
  locale: LabLocale;
}) {
  const isKm = locale === "km";
  const labDef = useMemo(() => labRegistry.getById(labId)!, [labId]);
  const [muted, setMuted] = useState(labAudio.isMuted());

  // 10.1 Hooke's Law
  const [springType, setSpringType] = useState<SpringType>("medium");
  const [massG, setMassG] = useState<number>(150);
  const [maxOverloadMassG, setMaxOverloadMassG] = useState<number>(0);
  const [hookePoints, setHookePoints] = useState<Array<{ forceN: number; extensionCm: number }>>([]);

  // 10.2 Flame Tests
  const [selectedCation, setSelectedCation] = useState<CationId>("Na+");
  const [wireCleaned, setWireCleaned] = useState<boolean>(true);
  const [previousCation, setPreviousCation] = useState<KnownCationId | null>(null);
  const [inFlame, setInFlame] = useState<boolean>(false);
  const [cobaltGlass, setCobaltGlass] = useState<boolean>(false);
  const [mysteryTarget] = useState<KnownCationId>("Cu2+");
  const [mysteryGuess, setMysteryGuess] = useState<KnownCationId | "">("");

  // 10.3 Osmosis
  const [sucroseM, setSucroseM] = useState<number>(0.6);
  const [osmosisMin, setOsmosisMin] = useState<number>(30);
  const initialPotatoG = 4.2;

  // 11.1 Sound Resonance
  const [forkHz, setForkHz] = useState<number>(512);
  const [airTempC, setAirTempC] = useState<number>(25);
  const [airColumnCm, setAirColumnCm] = useState<number>(16);
  const [forkPlaying, setForkPlaying] = useState<boolean>(false);
  const [recordedL1, setRecordedL1] = useState<number | null>(null);
  const [recordedL2, setRecordedL2] = useState<number | null>(null);

  // 11.2 Kinetics Thiosulfate Clock
  const [thioConcM, setThioConcM] = useState<number>(0.15);
  const [thioTempC, setThioTempC] = useState<number>(25);
  const [clockRunning, setClockRunning] = useState<boolean>(false);
  const [clockStopped, setClockStopped] = useState<boolean>(false);
  const [clockElapsedS, setClockElapsedS] = useState<number>(0);
  const clockRef = useRef<number | null>(null);

  // 11.3 Stomata
  const [leafCond, setLeafCond] = useState<LeafCondition>("sun_leaf");
  const [peeled, setPeeled] = useState<boolean>(false);
  const [countedIds, setCountedIds] = useState<string[]>([]);

  const hookeRes = useMemo(
    () =>
      computeHookesLaw({
        springType,
        massG,
        previouslyOverloaded: maxOverloadMassG > 500,
        maxOverloadMassG,
      }),
    [springType, massG, maxOverloadMassG]
  );
  const hookeFit = useMemo(() => fitSpringConstant(hookePoints), [hookePoints]);

  const flameRes = useMemo(
    () =>
      evaluateFlameTest({
        selectedCation,
        mysteryTarget,
        wireCleanedWithHCl: wireCleaned,
        previousCation,
        cobaltGlass,
      }),
    [selectedCation, mysteryTarget, wireCleaned, previousCation, cobaltGlass]
  );

  const osmosisRes = useMemo(
    () =>
      computePotatoOsmosis({
        solutionMolarity: sucroseM,
        initialMassG: initialPotatoG,
        durationMin: osmosisMin,
      }),
    [sucroseM, osmosisMin]
  );

  const resonanceRes = useMemo(
    () =>
      computeResonanceTube({
        frequencyHz: forkHz,
        temperatureC: airTempC,
        airColumnCm,
      }),
    [forkHz, airTempC, airColumnCm]
  );

  useEffect(() => {
    if (labId === "phys-sound-resonance" && forkPlaying) {
      labAudio.setToneGain(resonanceRes.audioGain);
    }
  }, [labId, forkPlaying, resonanceRes.audioGain]);

  useEffect(() => {
    return () => {
      labAudio.stopTone();
    };
  }, [labId]);

  const kineticsRate = useMemo(
    () =>
      computeReactionRate({
        concentrationM: thioConcM,
        temperatureC: thioTempC,
        activationEnergyKJ: 42,
        preExponential: 1.8e6,
      }),
    [thioConcM, thioTempC]
  );
  const expectedCrossS = useMemo(
    () => Math.max(2.5, Math.min(45, 0.025 / Math.max(1e-5, kineticsRate.initialRateMs))),
    [kineticsRate.initialRateMs]
  );

  useEffect(() => {
    if (!clockRunning) return;
    const start = performance.now() - clockElapsedS * 1000;
    const tick = () => {
      setClockElapsedS((performance.now() - start) / 1000);
      clockRef.current = requestAnimationFrame(tick);
    };
    clockRef.current = requestAnimationFrame(tick);
    return () => {
      if (clockRef.current) cancelAnimationFrame(clockRef.current);
    };
  }, [clockRunning]);

  const handleReset = () => {
    labAudio.stopTone();
    setForkPlaying(false);
    setMassG(150);
    setMaxOverloadMassG(0);
    setHookePoints([]);
    setInFlame(false);
    setWireCleaned(true);
    setPreviousCation(null);
    setCobaltGlass(false);
    setMysteryGuess("");
    setSucroseM(0.6);
    setOsmosisMin(30);
    setRecordedL1(null);
    setRecordedL2(null);
    setClockRunning(false);
    setClockStopped(false);
    setClockElapsedS(0);
    setPeeled(false);
    setCountedIds([]);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    labAudio.setMuted(next);
  };

  const alert =
    labId === "phys-hookes-law" && hookeRes.isElasticLimitExceeded
      ? {
          tone: "danger" as const,
          message: isKm
            ? `លើសដែនអេឡាស្ទិក (>500 g)! រ៉ឺស័រខូចទ្រង់ទ្រាយ +${hookeRes.permanentSetCm} cm`
            : `Elastic limit exceeded (>500 g)! Permanent set: +${hookeRes.permanentSetCm} cm`,
        }
      : labId === "chem-flame-tests" && inFlame && flameRes.isContaminated
        ? {
            tone: "warning" as const,
            message: flameRes.contaminationReason ?? (isKm ? "លួសមានកាកសំណល់ — លាងដោយ HCl" : "Wire residue detected — wash in HCl."),
          }
        : null;

  const stage = (
    <>
      {labId === "phys-hookes-law" && (
        <HookesLawBenchScene
          locale={locale}
          springType={springType}
          massG={massG}
          result={hookeRes}
          points={hookePoints}
        />
      )}
      {labId === "chem-flame-tests" && (
        <FlameTestsBenchScene
          locale={locale}
          selectedCation={selectedCation}
          wireCleaned={wireCleaned}
          inFlame={inFlame}
          cobaltGlass={cobaltGlass}
          result={flameRes}
          onCleanWire={() => {
            setWireCleaned(true);
            setPreviousCation(null);
            labAudio.playLiquidDrop();
          }}
          onToggleFlame={() => {
            setInFlame((prev) => !prev);
            labAudio.playGlassClink();
          }}
        />
      )}
      {labId === "bio-osmosis" && (
        <OsmosisBenchScene
          locale={locale}
          molarity={sucroseM}
          durationMin={osmosisMin}
          initialMassG={initialPotatoG}
          finalMassG={osmosisRes.finalMassG}
          percentChange={osmosisRes.percentChange}
          tonicity={osmosisRes.tonicity}
        />
      )}
      {labId === "phys-sound-resonance" && (
        <SoundResonanceBenchScene
          locale={locale}
          frequencyHz={forkHz}
          airColumnCm={airColumnCm}
          isPlaying={forkPlaying}
          result={resonanceRes}
        />
      )}
      {labId === "chem-reaction-rate" && (
        <ThiosulfateClockBenchScene
          locale={locale}
          elapsedS={clockElapsedS}
          expectedCrossS={expectedCrossS}
          stopped={clockStopped}
        />
      )}
      {labId === "bio-stomata" && (
        <StomataBenchScene
          locale={locale}
          condition={leafCond}
          cells={STOMATA_FIELDS[leafCond].cells}
          countedIds={countedIds}
          peeled={peeled}
          onToggleCell={(id) => {
            setCountedIds((prev) =>
              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
            );
            labAudio.playScaleBeep();
          }}
        />
      )}
    </>
  );

  const controls = (
    <div className="space-y-3 text-xs">
      {labId === "phys-hookes-law" && (
        <>
          <div className="grid grid-cols-3 gap-1.5">
            {(["soft", "medium", "stiff"] as SpringType[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSpringType(s);
                  setMaxOverloadMassG(0);
                  setHookePoints([]);
                  labAudio.playGlassClink();
                }}
                className={`px-2 py-2 rounded-xl font-bold border cursor-pointer min-h-[44px] ${
                  springType === s
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                }`}
              >
                {s === "soft" ? "12 N/m" : s === "medium" ? "25 N/m" : "45 N/m"}
              </button>
            ))}
          </div>
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>{isKm ? "ទម្ងន់ព្យួរ (g)" : "Hanging Mass (g)"}</span>
              <span className={massG > 500 ? "text-red-600" : "text-[#0F766E]"}>{massG} g</span>
            </div>
            <input
              type="range"
              min={0}
              max={650}
              step={50}
              value={massG}
              onChange={(e) => {
                const next = Number(e.target.value);
                setMassG(next);
                if (next > 500) {
                  setMaxOverloadMassG((prev) => Math.max(prev, next));
                  labAudio.playHazardBuzzer();
                } else {
                  labAudio.playScaleBeep();
                }
              }}
              className="w-full accent-[#0F766E] cursor-pointer"
            />
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setHookePoints((prev) => [
                  ...prev,
                  { forceN: hookeRes.forceN, extensionCm: hookeRes.measuredExtensionCm },
                ]);
                labAudio.playSuccessChime();
              }}
              className="w-full px-4 py-2 rounded-xl bg-[#0F766E] text-white font-bold cursor-pointer min-h-[44px]"
            >
              {isKm ? "កត់ត្រាចំណុច (F, Δx)" : "Record Data Point (F, Δx)"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMassG(0);
                setMaxOverloadMassG(0);
                setHookePoints([]);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold cursor-pointer min-h-[40px] inline-flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isKm ? "ប្តូររ៉ឺស័រថ្មី" : "Replace Spring"}</span>
            </button>
            {hookeFit && (
              <div className="font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 rounded-xl text-center">
                {isKm ? `ថេរ k ប៉ាន់ស្មាន: ${hookeFit.kNm} N/m` : `Fitted k = ${hookeFit.kNm} N/m (R²=${hookeFit.rSquared})`}
              </div>
            )}
          </div>
        </>
      )}

      {labId === "chem-flame-tests" && (
        <>
          <div className="grid grid-cols-3 gap-1.5">
            {(["Na+", "K+", "Ca2+", "Cu2+", "Ba2+", "unknown"] as CationId[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  if (selectedCation !== c && inFlame) {
                    setPreviousCation(flameRes.resolvedCation);
                    setWireCleaned(false);
                  }
                  setSelectedCation(c);
                  labAudio.playLiquidDrop();
                }}
                className={`px-2 py-2 rounded-xl font-bold border cursor-pointer min-h-[44px] ${
                  selectedCation === c
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                }`}
              >
                {c === "unknown" ? (isKm ? "? អាថ៌កំបាំង" : "? Mystery") : FLAME_CATION_DATA[c].saltFormula}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setInFlame((p) => !p);
                labAudio.playGlassClink();
              }}
              className="w-full px-4 py-2 rounded-xl bg-[#0F766E] text-white font-bold cursor-pointer min-h-[44px]"
            >
              {inFlame ? (isKm ? "ដកលួសចេញ" : "Remove Wire from Flame") : isKm ? "ដាក់ចូលអណ្តាតភ្លើង" : "Hold Wire in Flame"}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setWireCleaned(true);
                  setPreviousCation(null);
                  labAudio.playLiquidDrop();
                }}
                className="px-3 py-2 rounded-xl bg-sky-600 text-white font-bold cursor-pointer min-h-[44px]"
              >
                {isKm ? "លាង HCl" : "HCl Wash"}
              </button>
              <button
                type="button"
                onClick={() => setCobaltGlass((p) => !p)}
                className={`px-3 py-2 rounded-xl font-bold border cursor-pointer min-h-[44px] ${
                  cobaltGlass ? "bg-blue-700 text-white border-blue-700" : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {isKm ? "កញ្ចក់ខៀវ" : "Cobalt Glass"}
              </button>
            </div>
          </div>
          {selectedCation === "unknown" && (
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2.5 space-y-2">
              <div className="font-bold">{isKm ? "ទាយអ៊ីយ៉ុងអាថ៌កំបាំង:" : "Identify Mystery Cation:"}</div>
              <div className="flex flex-wrap gap-1.5">
                {(["Na+", "K+", "Ca2+", "Cu2+", "Ba2+"] as KnownCationId[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setMysteryGuess(g);
                      if (g === mysteryTarget) labAudio.playSuccessChime();
                      else labAudio.playHazardBuzzer();
                    }}
                    className={`px-2.5 py-1.5 rounded-lg font-bold border cursor-pointer min-h-[36px] ${
                      mysteryGuess === g
                        ? g === mysteryTarget
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-red-600 text-white border-red-600"
                        : "border-slate-300 dark:border-slate-600"
                    }`}
                  >
                    {FLAME_CATION_DATA[g].formula}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {labId === "bio-osmosis" && (
        <>
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>{isKm ? "កំហាប់ស្ករ (M)" : "Sucrose Molarity (M)"}</span>
              <span className="text-[#0F766E]">{sucroseM.toFixed(2)} M</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.1}
              value={sucroseM}
              onChange={(e) => {
                setSucroseM(Number(e.target.value));
                labAudio.playLiquidDrop();
              }}
              className="w-full accent-[#0F766E] cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>{isKm ? "រយៈពេលត្រាំ (នាទី)" : "Soaking Time (min)"}</span>
              <span className="text-[#0F766E]">{osmosisMin} min</span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={5}
              value={osmosisMin}
              onChange={(e) => setOsmosisMin(Number(e.target.value))}
              className="w-full accent-[#0F766E] cursor-pointer"
            />
          </div>
        </>
      )}

      {labId === "phys-sound-resonance" && (
        <>
          <button
            type="button"
            onClick={() => {
              if (forkPlaying) {
                labAudio.stopTone();
                setForkPlaying(false);
              } else {
                labAudio.startTone(forkHz, resonanceRes.audioGain);
                setForkPlaying(true);
              }
            }}
            className={`w-full px-4 py-2 rounded-xl font-bold inline-flex items-center justify-center gap-2 cursor-pointer min-h-[44px] ${
              forkPlaying ? "bg-amber-600 text-white" : "bg-[#0F766E] text-white"
            }`}
          >
            {forkPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>
              {forkPlaying
                ? isKm ? "បិទសំឡេងឌីយ៉ាប៉ាសុង" : "Stop Tuning Fork"
                : isKm ? `គោះឌីយ៉ាប៉ាសុង (${forkHz} Hz)` : `Strike Fork (${forkHz} Hz)`}
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            {[440, 512].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setForkHz(f);
                  if (forkPlaying) labAudio.startTone(f, resonanceRes.audioGain);
                }}
                className={`px-3 py-2 rounded-xl font-bold border cursor-pointer min-h-[40px] ${
                  forkHz === f ? "bg-teal-50 dark:bg-teal-950/50 border-[#0F766E] text-[#0F766E]" : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {f} Hz
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>{isKm ? "ប្រវែងខ្យល់ L (cm)" : "Air Column L (cm)"}</span>
              <span className="text-[#0F766E]">{airColumnCm.toFixed(1)} cm</span>
            </div>
            <input type="range" min={5} max={85} step={0.5} value={airColumnCm} onChange={(e) => setAirColumnCm(Number(e.target.value))} className="w-full accent-[#0F766E] cursor-pointer" />
          </div>

          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>{isKm ? "សីតុណ្ហភាព T (°C)" : "Temperature T (°C)"}</span>
              <span>{airTempC} °C</span>
            </div>
            <input type="range" min={15} max={40} step={1} value={airTempC} onChange={(e) => setAirTempC(Number(e.target.value))} className="w-full accent-[#0F766E] cursor-pointer" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setRecordedL1(airColumnCm);
                labAudio.playSuccessChime();
              }}
              className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold cursor-pointer min-h-[40px]"
            >
              L₁ {recordedL1 !== null ? `(${recordedL1})` : ""}
            </button>
            <button
              type="button"
              onClick={() => {
                setRecordedL2(airColumnCm);
                labAudio.playSuccessChime();
              }}
              className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold cursor-pointer min-h-[40px]"
            >
              L₂ {recordedL2 !== null ? `(${recordedL2})` : ""}
            </button>
          </div>

          {recordedL1 !== null && recordedL2 !== null && (
            <div className="px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold text-center">
              v = {estimateSpeedFromResonances(forkHz, recordedL1, recordedL2)} m/s
            </div>
          )}
        </>
      )}

      {labId === "chem-reaction-rate" && (
        <>
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>{isKm ? "កំហាប់ Na₂S₂O₃ (M)" : "Na₂S₂O₃ (M)"}</span>
              <span className="text-[#0F766E]">{thioConcM.toFixed(2)} M</span>
            </div>
            <input
              type="range"
              min={0.05}
              max={0.3}
              step={0.05}
              value={thioConcM}
              onChange={(e) => {
                setThioConcM(Number(e.target.value));
                setClockRunning(false);
                setClockStopped(false);
                setClockElapsedS(0);
              }}
              className="w-full accent-[#0F766E] cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>{isKm ? "សីតុណ្ហភាព (°C)" : "Temperature (°C)"}</span>
              <span className="text-[#0F766E]">{thioTempC} °C</span>
            </div>
            <input
              type="range"
              min={15}
              max={55}
              step={5}
              value={thioTempC}
              onChange={(e) => {
                setThioTempC(Number(e.target.value));
                setClockRunning(false);
                setClockStopped(false);
                setClockElapsedS(0);
              }}
              className="w-full accent-[#0F766E] cursor-pointer"
            />
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setClockElapsedS(0);
                setClockStopped(false);
                setClockRunning(true);
                labAudio.playLiquidDrop();
              }}
              className="w-full px-4 py-2 rounded-xl bg-[#0F766E] text-white font-bold cursor-pointer min-h-[44px]"
            >
              {isKm ? "ចាក់ HCl និងចាប់ផ្តើមនាឡិកា" : "Add HCl & Start Timer"}
            </button>
            <button
              type="button"
              disabled={!clockRunning}
              onClick={() => {
                setClockRunning(false);
                setClockStopped(true);
                labAudio.playSuccessChime();
              }}
              className="w-full px-4 py-2 rounded-xl bg-amber-500 disabled:opacity-40 text-white font-bold cursor-pointer min-h-[44px]"
            >
              {isKm ? "សញ្ញា 'X' បាត់ហើយ!" : "Mark 'X' Disappeared!"}
            </button>
          </div>
        </>
      )}

      {labId === "bio-stomata" && (
        <>
          <div className="flex flex-col gap-1.5">
            {(["sun_leaf", "shade_leaf", "drought_leaf"] as LeafCondition[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setLeafCond(c);
                  setCountedIds([]);
                  labAudio.playGlassClink();
                }}
                className={`px-3 py-2 rounded-xl font-bold border text-left cursor-pointer min-h-[40px] ${
                  leafCond === c ? "bg-[#0F766E] text-white border-[#0F766E]" : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {isKm ? STOMATA_FIELDS[c].labelKm : STOMATA_FIELDS[c].labelEn}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setPeeled(true);
              labAudio.playSuccessChime();
            }}
            className="w-full px-4 py-2 rounded-xl bg-[#0F766E] text-white font-bold cursor-pointer min-h-[44px]"
          >
            {isKm ? "លាបថ្នាំក្រចក និងបកដាក់ស្លាយ" : "Peel Leaf Epidermis (400×)"}
          </button>
          {peeled && (
            <div className="font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 rounded-xl inline-flex items-center gap-1.5 w-full justify-center">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {computeStomataDensity(countedIds.length, STOMATA_FIELDS[leafCond].fieldAreaMm2).densityPerMm2} /mm² (N={countedIds.length})
              </span>
            </div>
          )}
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
