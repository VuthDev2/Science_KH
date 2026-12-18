// ==============================================================================
// @sciencekh/lab-ui-web — Grade 8 & 9 Interactive Game Workspaces (8.1–9.3)
// ==============================================================================

import { useMemo, useState } from "react";
import { labAudio, type LabLocale } from "@lab-core/index";
import { labRegistry } from "@lab-content/index";
import {
  createInitialLeafState,
  boilLeaf,
  placeInEthanolBath,
  rinseAndTestIodine,
} from "@lab-engines/biology/src/leaf-starch";
import {
  createInitialFlowerState,
  peelFlowerLayer,
} from "@lab-engines/biology/src/flower-dissection";
import {
  createInitialGasTestState,
  generateGas,
  testWithSplint,
  bubbleIntoLimewater,
  type GasType,
} from "@lab-engines/chemistry/src/gas-tests";
import { solveLeverBalance } from "@lab-engines/physics/src/simple-machines";
import { solveCircuit, type CircuitTopology } from "@lab-engines/physics/src/circuits";
import {
  LeafStarchBenchScene,
  GasTestsBenchScene,
  SimpleMachinesBenchScene,
  FlowerDissectionBenchScene,
  CircuitBenchScene,
} from "@lab-render/Grade89BenchScenes";
import { LabStageLayout } from "./LabStageLayout";

export type Grade89LabId =
  | "bio-leaf-starch"
  | "chem-gas-tests"
  | "phys-simple-machines"
  | "bio-flower-dissection"
  | "phys-circuits";

export function Grade89LabWorkspace({
  labId,
  locale,
}: {
  labId: Grade89LabId;
  locale: LabLocale;
}) {
  const isKm = locale === "km";
  const labDef = useMemo(() => labRegistry.getById(labId)!, [labId]);
  const [muted, setMuted] = useState(labAudio.isMuted());

  // 8.1 Leaf Starch
  const [leafState, setLeafState] = useState(() => createInitialLeafState("sunlit"));

  // 8.2 Gas Tests
  const [gasState, setGasState] = useState(() => createInitialGasTestState("O2"));

  // 8.3 Simple Machines
  const [loadN, setLoadN] = useState(2.0);
  const [loadCm, setLoadCm] = useState(20);
  const [effortN, setEffortN] = useState(1.0);
  const [effortCm, setEffortCm] = useState(40);
  const leverSol = solveLeverBalance({
    loadForceN: loadN,
    loadDistanceCm: loadCm,
    effortForceN: effortN,
    effortDistanceCm: effortCm,
  });

  // 9.1 Flower Dissection
  const [flowerState, setFlowerState] = useState(createInitialFlowerState);

  // 9.3 Circuits
  const [topology, setTopology] = useState<CircuitTopology>("single");
  const [switchClosed, setSwitchClosed] = useState(false);
  const [voltageV, setVoltageV] = useState(12);
  const [r1Ohm, setR1Ohm] = useState(20);
  const [r2Ohm, setR2Ohm] = useState(20);
  const circuitSol = solveCircuit({ topology, voltageV, r1Ohm, r2Ohm, fuseRatingA: 2.0 });

  const resetCurrent = () => {
    setLeafState(createInitialLeafState("sunlit"));
    setGasState(createInitialGasTestState("O2"));
    setFlowerState(createInitialFlowerState());
    setSwitchClosed(false);
    setR1Ohm(20);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    labAudio.setMuted(next);
  };

  const alert =
    labId === "bio-leaf-starch" && leafState.ethanolIgnitionHazard
      ? {
          tone: "danger" as const,
          message: isKm
            ? "គ្រោះថ្នាក់អគ្គិភ័យ! អេតាណុលងាយឆេះណាស់ — ត្រូវបិទភ្លើងជាមុន!"
            : "Ethanol Vapor Ignition! Turn the burner OFF before placing ethanol into hot water.",
        }
      : labId === "phys-circuits" && circuitSol.blownFuse
        ? {
            tone: "danger" as const,
            message: isKm
              ? "ហ្វុយស៊ីបដាច់! ចរន្តលើស 2.0 A — បង្កើនរេស៊ីស្តង់ ឬបន្ថយតង់ស្យុង។"
              : "Fuse Blown! Current exceeded 2.0 A — increase resistance or lower voltage.",
          }
        : null;

  const stage = (
    <>
      {labId === "bio-leaf-starch" && (
        <LeafStarchBenchScene
          state={leafState}
          locale={locale}
          onToggleBurner={() => setLeafState((s) => ({ ...s, burnerOn: !s.burnerOn, ethanolIgnitionHazard: false }))}
          onBoil={() => {
            labAudio.playLiquidDrop();
            setLeafState((s) => boilLeaf(s));
          }}
          onEthanol={() => {
            const next = placeInEthanolBath(leafState);
            if (next.ethanolIgnitionHazard) labAudio.playHazardBuzzer();
            else labAudio.playGlassClink();
            setLeafState(next);
          }}
          onIodine={() => {
            labAudio.playLiquidDrop();
            setLeafState((s) => rinseAndTestIodine(s));
          }}
        />
      )}

      {labId === "chem-gas-tests" && (
        <GasTestsBenchScene
          state={gasState}
          locale={locale}
          onGenerate={() => {
            labAudio.playLiquidDrop();
            setGasState((s) => generateGas(s));
          }}
          onSplint={() => {
            const next = testWithSplint(gasState);
            if (next.splintTestResult === "relight") labAudio.playSuccessChime();
            else labAudio.playMagnetSnap();
            setGasState(next);
          }}
          onLimewater={() => {
            labAudio.playLiquidDrop();
            setGasState((s) => bubbleIntoLimewater(s));
          }}
        />
      )}

      {labId === "phys-simple-machines" && (
        <SimpleMachinesBenchScene
          solution={leverSol}
          loadForceN={loadN}
          loadDistanceCm={loadCm}
          effortForceN={effortN}
          effortDistanceCm={effortCm}
          locale={locale}
        />
      )}

      {labId === "bio-flower-dissection" && (
        <FlowerDissectionBenchScene
          state={flowerState}
          locale={locale}
          onPeel={(layer) => {
            labAudio.playMagnetSnap();
            setFlowerState((s) => peelFlowerLayer(s, layer, true));
          }}
        />
      )}

      {labId === "phys-circuits" && (
        <CircuitBenchScene
          topology={topology}
          switchClosed={switchClosed}
          voltageV={voltageV}
          r1Ohm={r1Ohm}
          r2Ohm={r2Ohm}
          solution={circuitSol}
          locale={locale}
          onToggleSwitch={() => {
            const next = !switchClosed;
            setSwitchClosed(next);
            if (next && circuitSol.blownFuse) labAudio.playHazardBuzzer();
            else labAudio.playMagnetSnap();
          }}
        />
      )}
    </>
  );

  const controls = (
    <div className="space-y-3 text-xs">
      {labId === "bio-leaf-starch" && (
        <div className="space-y-2.5">
          <div className="font-bold text-slate-700 dark:text-slate-200">
            {isKm ? "ប្រភេទស្លឹក" : "Leaf Specimen"}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(["sunlit", "dark"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setLeafState(createInitialLeafState(t))}
                className={`min-h-[44px] rounded-xl border font-bold cursor-pointer transition-colors ${
                  leafState.leafType === t
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                {t === "sunlit" ? (isKm ? "ត្រូវពន្លឺ" : "Sunlit") : isKm ? "ទីងងឹត 24h" : "Dark 24h"}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2.5 space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
            <div>1. {leafState.boiled ? "✓" : "○"} {isKm ? "ស្ងោរស្លឹកក្នុងទឹកពុះ" : "Boil leaf in water"}</div>
            <div>2. {!leafState.burnerOn ? "✓" : "○"} {isKm ? "បិទភ្លើងមុនដាក់អេតាណុល" : "Turn burner OFF before ethanol"}</div>
            <div>3. {leafState.ethanolDecolorized ? "✓" : "○"} {isKm ? "ដកក្លរ៉ូភីលក្នុងអេតាណុល" : "Decolorize in ethanol bath"}</div>
            <div>4. {leafState.iodineTested ? "✓" : "○"} {isKm ? "បន្តក់ទឹកអ៊ីយ៉ូត (I₂)" : "Drop Iodine (I₂) solution"}</div>
          </div>
        </div>
      )}

      {labId === "chem-gas-tests" && (
        <div className="space-y-2.5">
          <div className="font-bold text-slate-700 dark:text-slate-200">
            {isKm ? "ជ្រើសរើសឧស្ម័ន" : "Select Gas"}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(["O2", "CO2"] as GasType[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGasState(createInitialGasTestState(g))}
                className={`min-h-[44px] rounded-xl border font-bold cursor-pointer transition-colors ${
                  gasState.activeGas === g
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          <div className="pt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
            {gasState.splintTestResult === "relight" && (isKm ? "ឈើគូសឆេះឡើងវិញ! (O₂)" : "Splint relighted! (O₂)")}
            {gasState.splintTestResult === "extinguished" && (isKm ? "ភ្លើងរលត់! (CO₂)" : "Flame extinguished! (CO₂)")}
            {gasState.limewaterMilky && (isKm ? " · ទឹកកំបោរល្អក់ (CaCO₃↓)" : " · Limewater turned milky (CaCO₃↓)")}
          </div>
        </div>
      )}

      {labId === "phys-simple-machines" && (
        <div className="space-y-3">
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>F_L: {loadN} N</span>
              <span>d_L: {loadCm} cm</span>
            </div>
            <input type="range" min={1} max={5} step={0.5} value={loadN} onChange={(e) => setLoadN(parseFloat(e.target.value))} className="w-full accent-[#0F766E] cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>F_E: {effortN} N</span>
              <span>d_E: {effortCm} cm</span>
            </div>
            <input type="range" min={0.5} max={12} step={0.5} value={effortN} onChange={(e) => setEffortN(parseFloat(e.target.value))} className="w-full accent-[#0F766E] cursor-pointer" />
            <input type="range" min={10} max={45} step={5} value={effortCm} onChange={(e) => setEffortCm(parseFloat(e.target.value))} className="w-full accent-[#0F766E] cursor-pointer mt-2" />
          </div>
          <div className="rounded-xl bg-teal-50 dark:bg-teal-950/40 px-3 py-2 font-mono font-bold text-[#0F766E]">
            MA = {leverSol.mechanicalAdvantage}
          </div>
        </div>
      )}

      {labId === "bio-flower-dissection" && (
        <div className="space-y-2">
          <div className="font-bold text-slate-700 dark:text-slate-200">
            {isKm ? "ស្រទាប់ដែលបានបក" : "Dissected Layers"}
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 font-medium leading-relaxed">
            {flowerState.removedLayers.join(" → ") || (isKm ? "ចុចលើស្រទាប់ផ្កាដើម្បីបក" : "Tap flower layers on the bench to peel")}
          </div>
        </div>
      )}

      {labId === "phys-circuits" && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-1.5">
            {(["single", "series", "parallel"] as const).map((top) => (
              <button
                key={top}
                type="button"
                onClick={() => setTopology(top)}
                className={`min-h-[40px] rounded-xl border font-bold capitalize cursor-pointer transition-colors ${
                  topology === top
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                {top}
              </button>
            ))}
          </div>
          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>U = {voltageV} V</span>
              <span>R₁ = {r1Ohm} Ω</span>
            </div>
            <input type="range" min={3} max={24} step={3} value={voltageV} onChange={(e) => setVoltageV(parseFloat(e.target.value))} className="w-full accent-[#0F766E] cursor-pointer" />
            <input type="range" min={2} max={50} step={2} value={r1Ohm} onChange={(e) => setR1Ohm(parseFloat(e.target.value))} className="w-full accent-[#0F766E] cursor-pointer mt-2" />
          </div>
          {topology !== "single" && (
            <div>
              <div className="font-bold mb-1">R₂ = {r2Ohm} Ω</div>
              <input type="range" min={2} max={50} step={2} value={r2Ohm} onChange={(e) => setR2Ohm(parseFloat(e.target.value))} className="w-full accent-[#0F766E] cursor-pointer" />
            </div>
          )}
        </div>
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
      onReset={resetCurrent}
      stage={stage}
      controls={controls}
      alert={alert}
      guideHint={labDef.steps[0] ? (isKm ? labDef.steps[0].instruction.km : labDef.steps[0].instruction.en) : undefined}
      manualSubject={labDef.subject === "chemistry" || labDef.subject === "physics" || labDef.subject === "biology" ? labDef.subject : null}
    />
  );
}
