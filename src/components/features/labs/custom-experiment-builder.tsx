// ==============================================================================
// ScienceKH — Custom Experiment Builder (Part 4: Steps 1–6)
// Allows students to enter Grade, Subject, Objective, Steps/Instructions,
// Materials, and Variables -> runs Scientific Interpretation, Curriculum Mapping,
// School Safety Validation, and Validated Simulation Template Matching.
// ==============================================================================

import { useRef, useState, type ReactNode } from "react";
import {
  FlaskConical,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Plus,
  Trash2,
  ArrowRight,
  Play,
  BookOpen,
  CheckCircle2,
  Maximize2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { sounds } from "@/lib/sound-effects";
import {
  analyzeCustomExperiment,
  type CustomExperimentAnalysis,
  type CustomExperimentSubmission,
} from "@/lib/labs/custom-experiment-engine";

export interface SavedCustomExperiment {
  id: string;
  createdAt: string;
  submission: CustomExperimentSubmission;
  analysis: CustomExperimentAnalysis;
}

interface CustomExperimentBuilderProps {
  isKhmer?: boolean;
  defaultGrade?: number;
  savedCustomExperiments: SavedCustomExperiment[];
  onSaveCustomExperiment: (item: SavedCustomExperiment) => void;
  onLaunchMatchedSimulation: (
    labId: string,
    config: Record<string, string | number>,
    customTitle: string
  ) => void;
  renderInlineSimulation?: (
    labId: string,
    config: Record<string, string | number>,
    launchNonce: number
  ) => ReactNode;
}

export function CustomExperimentBuilder({
  isKhmer = true,
  defaultGrade = 12,
  savedCustomExperiments,
  onSaveCustomExperiment,
  onLaunchMatchedSimulation,
  renderInlineSimulation,
}: CustomExperimentBuilderProps) {
  const [grade, setGrade] = useState<number>(defaultGrade);
  const [subject, setSubject] = useState<"physics" | "chemistry" | "biology" | "earth">("physics");
  const [title, setTitle] = useState<string>("");
  const [topicOrLesson, setTopicOrLesson] = useState<string>("");
  const [objective, setObjective] = useState<string>("");
  const [researchQuestion, setResearchQuestion] = useState<string>("");
  const [materialsText, setMaterialsText] = useState<string>("");
  const [steps, setSteps] = useState<string[]>([""]);
  const [rawInstructions, setRawInstructions] = useState<string>("");
  const [independentVar, setIndependentVar] = useState<string>("");
  const [dependentVar, setDependentVar] = useState<string>("");
  const [controlledVars, setControlledVars] = useState<string>("");

  const [analysis, setAnalysis] = useState<CustomExperimentAnalysis | null>(null);
  const [simLaunchNonce, setSimLaunchNonce] = useState<number>(0);
  const inlineSimRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playPop();

    const submission: CustomExperimentSubmission = {
      grade,
      subject,
      title,
      topicOrLesson,
      objective,
      researchQuestion,
      materials: materialsText
        .split(",")
        .map((m) => m.trim())
        .filter(Boolean),
      steps: steps.map((s) => s.trim()).filter(Boolean),
      rawInstructions,
      independentVar,
      dependentVar,
      controlledVars,
    };

    const result = analyzeCustomExperiment(submission);
    setAnalysis(result);
    if (result.simulationMatch.isSupported && result.simulationMatch.templateId) {
      setSimLaunchNonce((n) => n + 1);
      setTimeout(() => {
        inlineSimRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }

    if (result.safetyStatus !== "requires_clarification") {
      onSaveCustomExperiment({
        id: `custom-${Date.now()}`,
        createdAt: new Date().toLocaleDateString(isKhmer ? "km-KH" : "en-US"),
        submission,
        analysis: result,
      });
    }
  };

  const loadSample = (type: "optics" | "ohm" | "earth") => {
    sounds.playPop();
    setAnalysis(null);
    if (type === "optics") {
      setGrade(12);
      setSubject("physics");
      setTitle(isKhmer ? "ការបង្កើតរូបភាពតាមកែវប៉ោង" : "Convex Lens Image Formation");
      setObjective(isKhmer ? "កំណត់ទីតាំង និងទំហំរូបភាពសម្រាប់ f = 150 mm, d_o = 250 mm" : "Determine image location and magnification for f = 150 mm, object at 250 mm");
      setMaterialsText("Convex lens f = 150 mm, Candle object, Screen, Optical bench");
      setSteps(["Set convex lens f = 150 mm", "Place object at 250 mm", "Observe real inverted image"]);
      setIndependentVar("Object distance d_o (mm)");
      setDependentVar("Image distance d_i (mm)");
    } else if (type === "ohm") {
      setGrade(9);
      setSubject("physics");
      setTitle(isKhmer ? "ការផ្ទៀងផ្ទាត់ច្បាប់អូមក្នុងសៀគ្វីខ្នែង" : "Parallel Resistor Circuit Verification");
      setObjective(isKhmer ? "វាស់ចរន្តសរុបសម្រាប់ថ្ម 12 V ជាមួយ R1 = 20 Ω និង R2 = 20 Ω តជាខ្នែង" : "Measure current for 12 V battery with R1 = 20 Ω and R2 = 20 Ω in parallel");
      setMaterialsText("12 V DC battery, R1 = 20 Ω, R2 = 20 Ω, Ammeter");
      setSteps(["Connect R1 = 20 Ω and R2 = 20 Ω in parallel", "Set battery to 12 V", "Measure total current I"]);
      setIndependentVar("Voltage U (V) and Topology");
      setDependentVar("Current I (A)");
    } else {
      setGrade(11);
      setSubject("earth");
      setTitle(isKhmer ? "ការជ្រាបទឹកតាមប្រភេទដី" : "Soil Permeability & Water Retention");
      setObjective(isKhmer ? "ប្រៀបធៀបល្បឿនជ្រាបទឹករវាងដីខ្សាច់ និងដីឥដ្ឋ" : "Compare drainage rate between sandy soil and clay soil");
      setMaterialsText("Sand sample, Clay sample, Funnel, Graduated cylinder, Water");
      setSteps(["Place equal mass of sand and clay in two funnels", "Pour 100 mL water into each", "Measure drained volume after 5 minutes"]);
      setIndependentVar("Soil type (Sand vs. Clay)");
      setDependentVar("Drained water volume (mL)");
    }
  };

  return (
    <div className="space-y-6 w-full">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
      {/* LEFT / MAIN FORM: STEPS 1 & 2 */}
      <form
        onSubmit={handleAnalyze}
        className="lg:col-span-7 bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xs space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-[#059669]" />
              <span>{isKhmer ? "បង្កើតពិសោធន៍ផ្ទាល់ខ្លួន" : "Create Your Experiment"}</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {isKhmer
                ? "បញ្ចូលគោលបំណង និងជំហានពិសោធន៍របស់អ្នក ឬពីលោកគ្រូ-អ្នកគ្រូ"
                : "Enter your objective, materials, and procedure for safety check & simulation matching."}
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-semibold text-slate-400">
              {isKhmer ? "គំរូ៖" : "Sample:"}
            </span>
            <button
              type="button"
              onClick={() => loadSample("optics")}
              className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300 hover:bg-emerald-50 cursor-pointer"
            >
              Optics
            </button>
            <button
              type="button"
              onClick={() => loadSample("ohm")}
              className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300 hover:bg-emerald-50 cursor-pointer"
            >
              Ohm's Law
            </button>
            <button
              type="button"
              onClick={() => loadSample("earth")}
              className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300 hover:bg-emerald-50 cursor-pointer"
            >
              Earth Sci
            </button>
          </div>
        </div>

        {/* Step 1: Experiment Information */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {isKhmer ? "ជំហានទី ១៖ ព័ត៌មានពិសោធន៍" : "Step 1: Experiment Information"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {isKhmer ? "កម្រិតថ្នាក់" : "Grade"}
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold outline-none focus:border-emerald-500"
              >
                {[7, 8, 9, 10, 11, 12].map((g) => (
                  <option key={g} value={g}>
                    {isKhmer ? `ថ្នាក់ទី ${g}` : `Grade ${g}`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {isKhmer ? "មុខវិជ្ជា" : "Subject"}
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value as typeof subject)}
                className="w-full h-10 px-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold outline-none focus:border-emerald-500"
              >
                <option value="physics">{isKhmer ? "រូបវិទ្យា (Physics)" : "Physics"}</option>
                <option value="chemistry">{isKhmer ? "គីមីវិទ្យា (Chemistry)" : "Chemistry"}</option>
                <option value="biology">{isKhmer ? "ជីវវិទ្យា (Biology)" : "Biology"}</option>
                <option value="earth">{isKhmer ? "ផែនដី និងបរិស្ថានវិទ្យា" : "Earth & Environmental Science"}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {isKhmer ? "ចំណងជើងពិសោធន៍ *" : "Experiment Title *"}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={isKhmer ? "ឧ. ការវាស់ដង់ស៊ីតេដែក" : "e.g. Measuring Iron Density"}
                className="w-full h-10 px-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {isKhmer ? "មេរៀន / ប្រធានបទ (ស្រេចចិត្ត)" : "Topic or Lesson (Optional)"}
              </label>
              <input
                type="text"
                value={topicOrLesson}
                onChange={(e) => setTopicOrLesson(e.target.value)}
                placeholder={isKhmer ? "ឧ. មេរៀនទី ៣ ថ្នាក់ទី ៧" : "e.g. Chapter 4: Thin Lenses"}
                className="w-full h-10 px-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {isKhmer ? "គោលបំណងពិសោធន៍ *" : "Learning Objective *"}
            </label>
            <input
              type="text"
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              placeholder={isKhmer ? "តើអ្នកចង់សិក្សា ឬផ្ទៀងផ្ទាត់អ្វី?" : "What scientific relationship do you want to investigate?"}
              className="w-full h-10 px-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {isKhmer ? "សម្ភារៈប្រើប្រាស់ (Materials)" : "Materials (comma-separated)"}
            </label>
            <input
              type="text"
              value={materialsText}
              onChange={(e) => setMaterialsText(e.target.value)}
              placeholder={isKhmer ? "ឧ. កែវប៉ោង f = 150 mm, ទៀន, អេក្រង់" : "e.g. Convex lens f = 150 mm, Candle, Screen"}
              className="w-full h-10 px-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Step 2: Structured Steps & Variables */}
        <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isKhmer ? "ជំហានទី ២៖ ដំណើរការពិសោធន៍ និងអថេរ" : "Step 2: Procedure & Variables"}
            </h3>
            <button
              type="button"
              onClick={() => setSteps((s) => [...s, ""])}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#059669] hover:underline cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isKhmer ? "បន្ថែមជំហាន" : "Add Step"}</span>
            </button>
          </div>

          <div className="space-y-2">
            {steps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 grid place-items-center shrink-0">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={step}
                  onChange={(e) => {
                    const copy = [...steps];
                    copy[idx] = e.target.value;
                    setSteps(copy);
                  }}
                  placeholder={isKhmer ? `ជំហានទី ${idx + 1}...` : `Step ${idx + 1}...`}
                  className="flex-1 h-9 px-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none focus:border-emerald-500"
                />
                {steps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setSteps((s) => s.filter((_, i) => i !== idx))}
                    className="p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {isKhmer ? "ឬបិទភ្ជាប់ការណែនាំពីគ្រូ (ស្រេចចិត្ត)" : "Or paste full teacher instructions (Optional)"}
            </label>
            <textarea
              rows={2}
              value={rawInstructions}
              onChange={(e) => setRawInstructions(e.target.value)}
              placeholder={isKhmer ? "បិទភ្ជាប់ប្រធានលំហាត់ ឬការណែនាំនៅទីនេះ..." : "Paste teacher instructions or homework prompt here..."}
              className="w-full p-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              value={independentVar}
              onChange={(e) => setIndependentVar(e.target.value)}
              placeholder={isKhmer ? "អថេរឯករាជ្យ (ប្តូរ)" : "Independent var"}
              className="h-9 px-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none focus:border-emerald-500"
            />
            <input
              type="text"
              value={dependentVar}
              onChange={(e) => setDependentVar(e.target.value)}
              placeholder={isKhmer ? "អថេរអាស្រ័យ (វាស់)" : "Dependent var"}
              className="h-9 px-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none focus:border-emerald-500"
            />
            <input
              type="text"
              value={controlledVars}
              onChange={(e) => setControlledVars(e.target.value)}
              placeholder={isKhmer ? "អថេរថេរ (Control)" : "Controlled vars"}
              className="h-9 px-3 rounded-xl border border-[#E5EAF0] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full h-11 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer transition"
        >
          <span>{isKhmer ? "វិភាគ សុវត្ថិភាព និងផ្គូផ្គងពិសោធន៍" : "Validate Safety & Match Simulation"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* RIGHT: SCIENTIFIC INTERPRETATION, SAFETY & SIMULATION MATCHING */}
      <div className="lg:col-span-5 space-y-4">
        {!analysis ? (
          <div className="bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 rounded-2xl p-6 text-center space-y-2 shadow-2xs">
            <BookOpen className="w-8 h-8 text-emerald-600 mx-auto opacity-80" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {isKhmer ? "ការវិភាគ និងផ្ទៀងផ្ទាត់វិទ្យាសាស្ត្រ" : "Scientific Validation & Matching"}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isKhmer
                ? "បំពេញទម្រង់ខាងឆ្វេង ដើម្បីត្រួតពិនិត្យសុវត្ថិភាព ភ្ជាប់កម្មវិធីសិក្សា និងបើកគំរូពិសោធន៍ដែលបានផ្ទៀងផ្ទាត់។"
                : "Submit your experiment plan on the left to run safety checks, curriculum mapping, and match against validated simulation templates."}
            </p>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 rounded-2xl p-5 shadow-2xs space-y-4">
            {/* Safety Status Banner */}
            <div
              className={cn(
                "p-3.5 rounded-xl border text-xs space-y-1.5",
                analysis.safetyStatus === "blocked_hazardous"
                  ? "bg-rose-50 dark:bg-rose-950/40 border-rose-300 text-rose-800 dark:text-rose-200"
                  : analysis.safetyStatus === "requires_clarification"
                  ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 text-amber-800 dark:text-amber-200"
                  : analysis.safetyStatus === "teacher_supervision_needed"
                  ? "bg-amber-50 dark:bg-amber-950/40 border-amber-200 text-amber-800 dark:text-amber-200"
                  : "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 text-emerald-800 dark:text-emerald-200"
              )}
            >
              <div className="font-bold flex items-center gap-1.5">
                {analysis.safetyStatus === "blocked_hazardous" ? (
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                ) : analysis.safetyStatus === "safe_virtual" ? (
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
                <span>{isKhmer ? analysis.safetyMessageKm : analysis.safetyMessageEn}</span>
              </div>
              {(analysis.safeAlternativeEn || analysis.safeAlternativeKm) && (
                <p className="text-[11px] opacity-90">
                  {isKhmer ? analysis.safeAlternativeKm : analysis.safeAlternativeEn}
                </p>
              )}
              {analysis.clarificationQuestionsEn.length > 0 && (
                <ul className="list-disc pl-4 text-[11px] space-y-0.5">
                  {(isKhmer ? analysis.clarificationQuestionsKm : analysis.clarificationQuestionsEn).map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Scientific Interpretation */}
            {analysis.safetyStatus !== "requires_clarification" && (
              <>
                <div className="space-y-2 text-xs">
                  <h4 className="font-bold text-slate-900 dark:text-white">
                    {isKhmer ? "ការវិភាគវិទ្យាសាស្ត្រ" : "Scientific Interpretation"}
                  </h4>
                  <div className="grid grid-cols-1 gap-1.5 text-[11px] bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/70 dark:border-slate-800">
                    <div>
                      <strong className="text-slate-500">{isKhmer ? "គោលគំនិត៖ " : "Concept: "}</strong>
                      <span className="text-slate-900 dark:text-white font-semibold">
                        {isKhmer ? analysis.interpretation.scientificConceptKm : analysis.interpretation.scientificConceptEn}
                      </span>
                    </div>
                    <div>
                      <strong className="text-slate-500">{isKhmer ? "អថេរឯករាជ្យ៖ " : "Independent: "}</strong>
                      <span>{analysis.interpretation.independentVariable}</span>
                    </div>
                    <div>
                      <strong className="text-slate-500">{isKhmer ? "អថេរអាស្រ័យ៖ " : "Dependent: "}</strong>
                      <span>{analysis.interpretation.dependentVariable}</span>
                    </div>
                    {analysis.interpretation.applicableFormulas.length > 0 && (
                      <div>
                        <strong className="text-slate-500">{isKhmer ? "រូបមន្ត៖ " : "Formulas: "}</strong>
                        <span className="font-mono text-emerald-700 dark:text-emerald-300">
                          {analysis.interpretation.applicableFormulas.join(" · ")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Curriculum Connection */}
                <div className="text-[11px] p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-800 dark:text-white block mb-0.5">
                    {isKhmer ? "ការភ្ជាប់កម្មវិធីសិក្សា៖" : "Curriculum Connection:"}
                  </strong>
                  {isKhmer ? analysis.curriculumConnection.noteKm : analysis.curriculumConnection.noteEn}
                </div>

                {/* Simulation Match Result */}
                {analysis.simulationMatch.isSupported && analysis.simulationMatch.templateId ? (
                  <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#059669] dark:text-emerald-300">
                      <span className="flex items-center gap-1.5">
                        <Play className="w-3.5 h-3.5" />
                        <span>
                          {isKhmer ? "បានបង្ហាញពិសោធន៍អន្តរកម្មខាងក្រោម" : "Interactive Simulation Loaded Below"}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onLaunchMatchedSimulation(
                            analysis.simulationMatch.templateId!,
                            analysis.simulationMatch.parameters,
                            title
                          )
                        }
                        className="text-[11px] underline hover:opacity-80 cursor-pointer inline-flex items-center gap-1"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span>{isKhmer ? "បើកពេញ" : "Full Lab"}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2">
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>{isKhmer ? "ផែនការស៊ើបអង្កេតរចនាសម្ព័ន្ធ" : "Structured Investigation Plan"}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {isKhmer ? analysis.simulationMatch.reasonKm : analysis.simulationMatch.reasonEn}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Student's Saved Custom Experiments History */}
        {savedCustomExperiments.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 rounded-2xl p-4 shadow-2xs space-y-2.5">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {isKhmer ? "ពិសោធន៍ផ្ទាល់ខ្លួនរបស់អ្នក" : "Your Custom Experiments"} ({savedCustomExperiments.length})
            </h4>
            <div className="space-y-1.5 max-h-56 overflow-y-auto">
              {savedCustomExperiments.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {item.submission.title}
                    </div>
                    <div className="text-[10.5px] text-slate-400">
                      Grade {item.submission.grade} · {item.submission.subject} · {item.createdAt}
                    </div>
                  </div>
                  {item.analysis.simulationMatch.isSupported && item.analysis.simulationMatch.templateId && (
                    <button
                      type="button"
                      onClick={() =>
                        onLaunchMatchedSimulation(
                          item.analysis.simulationMatch.templateId!,
                          item.analysis.simulationMatch.parameters,
                          item.submission.title
                        )
                      }
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold shrink-0 cursor-pointer"
                    >
                      {isKhmer ? "បើក" : "Open"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>

    {/* INLINE VALIDATED INTERACTIVE SIMULATION (Shown immediately after matching) */}
    {renderInlineSimulation &&
      analysis &&
      analysis.safetyStatus !== "requires_clarification" &&
      analysis.safetyStatus !== "blocked_hazardous" &&
      analysis.simulationMatch.isSupported &&
      analysis.simulationMatch.templateId && (
        <section
          ref={inlineSimRef}
          className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 rounded-2xl px-4 py-3 shadow-2xs">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">
                {isKhmer ? "ការពិសោធន៍ផ្ទាល់ខ្លួន · ម៉ាស៊ីនក្លែងធ្វើអន្តរកម្ម" : "Custom Experiment · Interactive Simulation"}
              </div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                {title || analysis.interpretation.scientificConceptEn}
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                onLaunchMatchedSimulation(
                  analysis.simulationMatch.templateId!,
                  analysis.simulationMatch.parameters,
                  title
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#059669] hover:text-[#059669] transition cursor-pointer shrink-0"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>{isKhmer ? "បើកក្នុងបន្ទប់ពេញ" : "Open Full Lab Workspace"}</span>
            </button>
          </div>

          {renderInlineSimulation(
            analysis.simulationMatch.templateId,
            analysis.simulationMatch.parameters,
            simLaunchNonce
          )}
        </section>
      )}
    </div>
  );
}
