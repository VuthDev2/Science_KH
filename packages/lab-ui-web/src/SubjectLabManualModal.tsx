// ==============================================================================
// @sciencekh/lab-ui-web — MoEYS Lab Management & Apparatus Manuals
// Chemistry (SalaDigital 00007898) & Physics (SalaDigital 00007902)
// ==============================================================================

import { useState } from "react";
import {
  BookOpen,
  ShieldAlert,
  FlaskConical,
  Atom,
  Dna,
  CheckCircle2,
  XCircle,
  X,
} from "lucide-react";
import type { LabLocale } from "@lab-core/types";

export type ManualSubject = "chemistry" | "physics" | "biology";

interface ApparatusItem {
  id: string;
  nameKm: string;
  nameEn: string;
  usageKm: string;
  usageEn: string;
  tipKm: string;
  tipEn: string;
}

interface SafetyRuleItem {
  id: string;
  badge: string;
  color: string;
  titleKm: string;
  titleEn: string;
  descKm: string;
  descEn: string;
}

interface ReadinessQuestion {
  id: string;
  qKm: string;
  qEn: string;
  optionsKm: string[];
  optionsEn: string[];
  correctIdx: number;
}

interface SubjectManualContent {
  code: string;
  titleKm: string;
  titleEn: string;
  subtitleKm: string;
  subtitleEn: string;
  apparatus: ApparatusItem[];
  safetyRules: SafetyRuleItem[];
  questions: ReadinessQuestion[];
}

const MANUAL_DATA: Record<ManualSubject, SubjectManualContent> = {
  chemistry: {
    code: "00007898",
    titleKm: "សៀវភៅសម្ភារ និងសុវត្ថិភាពបន្ទប់ពិសោធន៍គីមីវិទ្យា (MoEYS)",
    titleEn: "MoEYS Chemistry Apparatus & Lab Safety Manual",
    subtitleKm: "យោងតាមសៀវភៅណែនាំផ្លូវការក្រសួងអប់រំ (SalaDigital 00007898)",
    subtitleEn: "Aligned with MoEYS Chemistry Lab Manual (00007898)",
    apparatus: [
      {
        id: "burette",
        nameKm: "ប៊ុយរ៉ែត (Burette)",
        nameEn: "Burette (50 mL)",
        usageKm: "វាស់មាឌសូលុយស្យុងស្តង់ដាយ៉ាងជាក់លាក់ (±0.05 mL) ក្នុងអត្រាកម្មអាស៊ីត-បាស។",
        usageEn: "Delivers precise titrant volumes (±0.05 mL) during acid-base titrations.",
        tipKm: "អានបាតមេនីស្កុសនៅកម្រិតភ្នែក និងបំពេញចុងខាងក្រោមកុំឱ្យមានពពុះខ្យល់។",
        tipEn: "Read the bottom meniscus at eye level and remove air bubbles from the tip.",
      },
      {
        id: "pipette",
        nameKm: "ពីប៉ែតវាស់មាឌ (Volumetric Pipette)",
        nameEn: "Volumetric Pipette",
        usageKm: "បឺត និងផ្ទេរមាឌសូលុយស្យុងថេរជាក់លាក់ (ឧ. 10.0 mL ឬ 25.0 mL)។",
        usageEn: "Transfers a fixed, high-precision volume of solution (e.g., 10.0 or 25.0 mL).",
        tipKm: "ហាមបឺតដោយមាត់! ត្រូវប្រើបាល់កៅស៊ូ (Pipette Filler) ជានិច្ច។",
        tipEn: "Never pipette by mouth — always use a rubber pipette filler bulb.",
      },
      {
        id: "graduated-cylinder",
        nameKm: "ស៊ីឡាំងក្រិត (Graduated Cylinder)",
        nameEn: "Graduated Cylinder",
        usageKm: "វាស់មាឌរាវប្រហាក់ប្រហែល (10 mL – 250 mL) ក្នុងការរៀបចំល្បាយ។",
        usageEn: "Measures approximate liquid volumes (10–250 mL) for general preparation.",
        tipKm: "ដាក់លើផ្ទៃរាបស្មើមុនអានកម្រិតបាតមេនីស្កុស។",
        tipEn: "Place on a flat bench before reading the bottom of the curved meniscus.",
      },
      {
        id: "erlenmeyer",
        nameKm: "កែវរាងសាជី (Erlenmeyer Flask)",
        nameEn: "Erlenmeyer (Conical) Flask",
        usageKm: "លាយ និងក្រឡុកសូលុយស្យុងក្នុងអត្រាកម្មដោយមិនខ្ទាតកំពប់។",
        usageEn: "Ideal for swirling solutions safely during titrations without splashing.",
        tipKm: "ករាងតូចជួយកាត់បន្ថយការហួត និងងាយក្រឡុកល្បាយ។",
        tipEn: "Tapered neck prevents spills while swirling and slows evaporation.",
      },
      {
        id: "separating-funnel",
        nameKm: "ជីឡាវញែក (Separating Funnel)",
        nameEn: "Separating Funnel",
        usageKm: "ញែកសារធាតុរាវពីរដែលមិនរលាយចូលគ្នា (ឧ. ប្រេង និងទឹក) តាមដង់ស៊ីតេ។",
        usageEn: "Separates immiscible liquids (e.g., oil & water) by density layers.",
        tipKm: "បើកក្បាលរ៉ូប៊ីណេបញ្ចេញសម្ពាធឧស្ម័នជាប្រចាំពេលក្រឡុក។",
        tipEn: "Vent the stopcock periodically while shaking to release vapor pressure.",
      },
      {
        id: "condenser",
        nameKm: "បំពង់ត្រជាក់ Reflux (Liebig Condenser)",
        nameEn: "Reflux / Liebig Condenser",
        usageKm: "បង្ហាប់ចំហាយអាល់កុល ឬអេស្ទែឱ្យក្លាយជារាវធ្លាក់ចូលកែវវិញ។",
        usageEn: "Condenses volatile alcohol/ester vapors back into the reaction flask.",
        tipKm: "ទឹកត្រជាក់ត្រូវចូលពីចុងក្រោម ហើយចេញតាមចុងខាងលើ (ប្រឆាំងទិស)។",
        tipEn: "Cooling water enters at the bottom inlet and exits at the top outlet.",
      },
    ],
    safetyRules: [
      {
        id: "acid-to-water",
        badge: "CORROSIVE",
        color: "text-red-700 bg-red-50 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900",
        titleKm: "១. ច្បាប់ពន្យឺតអាស៊ីតខ្លាំង (Always Add Acid to Water)",
        titleEn: "1. Acid Dilution Rule (AAA: Always Add Acid)",
        descKm: "ត្រូវចាក់អាស៊ីត (H₂SO₄) យឺតៗចូលក្នុងទឹកជានិច្ច! ហាមចាក់ទឹកចូលអាស៊ីតខាប់ ព្រោះវាបញ្ចេញកម្ដៅខ្លាំងធ្វើឱ្យអាស៊ីតខ្ទាត។",
        descEn: "Always pour concentrated acid slowly into water while stirring — never pour water into acid (exothermic splash hazard).",
      },
      {
        id: "flammable-ethanol",
        badge: "FLAMMABLE",
        color: "text-amber-800 bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900",
        titleKm: "២. សារធាតុងាយឆេះ (Ethanol & Alcohols)",
        titleEn: "2. Flammable Solvents (Ethanol / Methanol)",
        descKm: "ហាមកម្ដៅអេតាណុលដោយផ្ទាល់លើអណ្តាតភ្លើង! ត្រូវបិទចង្កៀងប៊ុនសែនជាមុន រួចប្រើអាងទឹកក្តៅ ឬបំពង់ត្រជាក់ Reflux។",
        descEn: "Never heat ethanol over an open flame. Turn OFF the Bunsen burner first and use a hot water bath or reflux condenser.",
      },
      {
        id: "ppe-fume",
        badge: "PPE & VENTILATION",
        color: "text-sky-800 bg-sky-50 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-900",
        titleKm: "៣. ឧបករណ៍ការពារ (PPE) និងទូបឺតផ្សែង",
        titleEn: "3. PPE & Fume Hood Ventilation",
        descKm: "ពាក់វ៉ែនតាការពារ អាវពិសោធន៍ និងស្រោមដៃគ្រប់ពេល។ ពិសោធន៍ដែលបង្កើតឧស្ម័ន Cl₂, NH₃ ឬ NO₂ ត្រូវធ្វើក្នុងទូបឺតផ្សែង។",
        descEn: "Wear safety goggles, lab coat, and gloves. Perform reactions releasing Cl₂, NH₃, or NO₂ under ventilation.",
      },
      {
        id: "dryness-spitting",
        badge: "THERMAL",
        color: "text-emerald-800 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900",
        titleKm: "៤. ការរំហួត និងកែវក្តៅ",
        titleEn: "4. Evaporation & Hot Glassware",
        descKm: "បន្ថយភ្លើងពេលរំហួតជិតស្ងួត ដើម្បីកុំឱ្យគ្រីស្តាល់អំបិលខ្ទាត។ ទុកកែវឱ្យត្រជាក់មុនលាងដោយទឹកត្រជាក់។",
        descEn: "Lower heat near dryness to avoid crystal spitting, and let hot glass cool before rinsing.",
      },
    ],
    questions: [
      {
        id: "q1",
        qKm: "ពេលពន្យឺតអាស៊ីតស៊ុលផួរិចខាប់ (H₂SO₄) តើត្រូវធ្វើដូចម្តេច?",
        qEn: "How must you safely dilute concentrated H₂SO₄?",
        optionsKm: ["ចាក់អាស៊ីតយឺតៗចូលក្នុងទឹក", "ចាក់ទឹកចូលក្នុងអាស៊ីត", "លាយស្មើគ្នាភ្លាមៗ"],
        optionsEn: ["Add acid slowly into water", "Pour water into concentrated acid", "Mix rapidly without stirring"],
        correctIdx: 0,
      },
      {
        id: "q2",
        qKm: "តើឧបករណ៍ណាវាស់មាឌសូលុយស្យុងក្នុងអត្រាកម្មបានជាក់លាក់ដល់ ±0.05 mL?",
        qEn: "Which glassware delivers titrant accurately to ±0.05 mL?",
        optionsKm: ["ប៊ុយរ៉ែត (Burette)", "កែវបេស៊ែរ (Beaker)", "កែវរាងសាជី (Flask)"],
        optionsEn: ["Burette", "Beaker", "Erlenmeyer Flask"],
        correctIdx: 0,
      },
      {
        id: "q3",
        qKm: "ពេលប្រើបំពង់ត្រជាក់ Reflux តើទឹកត្រជាក់ត្រូវហូរចូលតាមណា?",
        qEn: "In a Liebig reflux condenser, where should cooling water enter?",
        optionsKm: ["ចូលពីចុងខាងក្រោម ចេញខាងលើ", "ចូលពីចុងខាងលើ ចេញខាងក្រោម", "មិនចាំបាច់បើកទឹកទេ"],
        optionsEn: ["Bottom inlet, exit at top", "Top inlet, exit at bottom", "No water needed"],
        correctIdx: 0,
      },
    ],
  },
  physics: {
    code: "00007902",
    titleKm: "សៀវភៅសម្ភារ និងសុវត្ថិភាពបន្ទប់ពិសោធន៍រូបវិទ្យា (MoEYS)",
    titleEn: "MoEYS Physics Apparatus & Lab Safety Manual",
    subtitleKm: "យោងតាមសៀវភៅណែនាំផ្លូវការក្រសួងអប់រំ (SalaDigital 00007902)",
    subtitleEn: "Aligned with MoEYS Physics Lab Manual (00007902)",
    apparatus: [
      {
        id: "vernier",
        nameKm: "ប៉ែតវាស់ Vernier & មីក្រូម៉ែត្រ",
        nameEn: "Vernier Caliper & Micrometer",
        usageKm: "វាស់ប្រវែង អង្កត់ផ្ចិត និងកម្រាស់ដោយភាពជាក់លាក់ខ្ពស់ (±0.02 mm / ±0.01 mm)។",
        usageEn: "Measures lengths, diameters, and wire thickness to ±0.02 mm / ±0.01 mm.",
        tipKm: "ពិនិត្យកំហុសសូន្យ (Zero Error) មុនពេលវាស់ និងកុំរឹតខ្លាំងពេក។",
        tipEn: "Always check for zero error first and use the ratchet stop on micrometers.",
      },
      {
        id: "multimeter",
        nameKm: "អាំពែម៉ែត្រ វ៉ុលម៉ែត្រ និងម៉ាល់ទីម៉ែត្រ",
        nameEn: "Ammeter, Voltmeter & Multimeter",
        usageKm: "វាស់អាំងតង់ស៊ីតេចរន្ត I (អាំពែម៉ែត្រ) និងតង់ស្យុង U (វ៉ុលម៉ែត្រ) ក្នុងសៀគ្វីអគ្គិសនី។",
        usageEn: "Measures circuit current I (ammeter) and potential difference U (voltmeter).",
        tipKm: "អាំពែម៉ែត្រតជា **ស៊េរី**! វ៉ុលម៉ែត្រតជា **ខ្នែង**! ចាប់ផ្តើមពីកម្រិតធំបំផុត។",
        tipEn: "Connect Ammeter in SERIES and Voltmeter in PARALLEL; start on the highest range.",
      },
      {
        id: "dynamometer",
        nameKm: "ឌីណាម៉ូម៉ែត្រ និងរ៉ឺស័រ (Dynamometer)",
        nameEn: "Spring Dynamometer & Helical Springs",
        usageKm: "វាស់កម្លាំងទាញ ទម្ងន់ (N) និងផ្ទៀងផ្ទាត់ច្បាប់ហ៊ុក F = k·Δx។",
        usageEn: "Measures force/weight in Newtons and tests Hooke's Law F = k·Δx.",
        tipKm: "កំណត់ម្ជុលត្រង់ 0 N មុនប្រើ និងកុំព្យួរលើសដែនអេឡាស្ទិក (>500 g ឬ >10 N)។",
        tipEn: "Zero the pointer before loading and never exceed the elastic limit (>500 g / >10 N).",
      },
      {
        id: "optics-bench",
        nameKm: "តុអុបទិក និងឡង់ទីស្តើង (Optics Bench)",
        nameEn: "Optical Bench & Thin Lenses",
        usageKm: "សិក្សាពីចម្ងាយកំណុំ f រូបភាពពិត-និម្មិត និងសមីការ 1/f = 1/p + 1/q។",
        usageEn: "Measures focal length f, real/virtual image formation, and thin-lens law.",
        tipKm: "កាន់ឡង់ទីតែតាមគែម កុំប៉ះផ្ទៃកញ្ចក់ និងអានទីតាំងពីចំមុខកុំឱ្យមាន parallax។",
        tipEn: "Hold lenses by the rim only and align eye perpendicular to avoid parallax error.",
      },
      {
        id: "stopwatch-pendulum",
        nameKm: "នាឡិកាកំណត់ពេល និងប៉ោលទោល",
        nameEn: "Stopwatch & Retort Stand Rig",
        usageKm: "វាស់ខួបលំយោល T = t / 10 ដើម្បីកាត់បន្ថយកំហុសប្រតិកម្មដៃមនុស្ស។",
        usageEn: "Times 10 complete oscillations (T = t / 10) to minimize human reaction error.",
        tipKm: "រក្សាមុំទោលតូច (θ ≤ 10°) និងរាប់ឆ្លងកាត់ចំណុចលំនឹងកណ្តាល។",
        tipEn: "Keep release angle small (θ ≤ 10°) and count crossings at the equilibrium center.",
      },
      {
        id: "resonance-tube",
        nameKm: "បំពង់រ៉េសូណង់ និងឌីយ៉ាប៉ាសុង",
        nameEn: "Resonance Tube & Tuning Fork",
        usageKm: "វាស់ប្រវែងរ៉េសូណង់ L₁, L₂ ដើម្បីគណនាល្បឿនសំឡេង v = 2f(L₂ - L₁)។",
        usageEn: "Locates resonance lengths L₁ and L₂ to determine sound speed v = 2f(L₂ - L₁).",
        tipKm: "គោះឌីយ៉ាប៉ាសុងលើបន្ទះកៅស៊ូ កុំគោះលើតុរឹង! កុំឱ្យបំពង់ប៉ះឌីយ៉ាប៉ាសុង។",
        tipEn: "Strike tuning forks on a rubber pad (never hard metal) and avoid touching the glass rim.",
      },
    ],
    safetyRules: [
      {
        id: "circuit-fuse",
        badge: "ELECTRICAL",
        color: "text-red-700 bg-red-50 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900",
        titleKm: "១. សុវត្ថិភាពសៀគ្វីអគ្គិសនី និងហ្វុយស៊ីប",
        titleEn: "1. Circuit Wiring & Fuse Protection",
        descKm: "បើកកុងតាក់ចំហ (Switch OFF) ពេលតសៀគ្វី! ហាមតអាំពែម៉ែត្រជាខ្នែងផ្ទាល់នឹងប្រភព ព្រោះវាបង្កជាសៀគ្វីខ្លី (Short Circuit)។",
        descEn: "Keep the switch OPEN while wiring. Never connect an ammeter in parallel across a power source (short-circuit & blown fuse).",
      },
      {
        id: "mechanical-overload",
        badge: "MECHANICAL",
        color: "text-amber-800 bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900",
        titleKm: "២. ដែនកំណត់កម្លាំង និងការរឹតត្បិតគាប",
        titleEn: "2. Mechanical Load Limits & Stand Clamps",
        descKm: "រឹតគាបជើងទម្រឱ្យណែនមុនព្យួរទម្ងន់។ ហាមព្យួរលើស 500 g លើរ៉ឺស័រ ឬលើស 10 N លើឌីណាម៉ូម៉ែត្រ។",
        descEn: "Tighten stand clamps before hanging loads. Do not exceed 500 g on springs or 10 N on dynamometers.",
      },
      {
        id: "pressure-thermal",
        badge: "PRESSURE",
        color: "text-sky-800 bg-sky-50 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-900",
        titleKm: "៣. សម្ពាធឧស្ម័ន និងអាងកម្ដៅ",
        titleEn: "3. Gas Pressure & Thermal Bath Safety",
        descKm: "កុំបង្ហាប់សឺរ៉ាំងឧស្ម័នឱ្យសម្ពាធលើស 420 kPa និងប្រយ័ត្នទឹកក្តៅពេលសិក្សាច្បាប់ Charles។",
        descEn: "Never compress sealed gas pistons past 420 kPa and handle heated water baths carefully.",
      },
      {
        id: "optical-eye",
        badge: "OPTICS",
        color: "text-emerald-800 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900",
        titleKm: "៤. ការពារភ្នែកក្នុងពិសោធន៍អុបទិក",
        titleEn: "4. Optical & Light Source Eye Safety",
        descKm: "ហាមសម្លឹងផ្ទាល់ទៅប្រភពពន្លឺឡាស៊ែរ ឬកាំរស្មីពន្លឺប្រមូលផ្តុំតាមឡង់ទីបង្រួម។",
        descEn: "Never look directly into laser sources or focused sunlight through converging lenses.",
      },
    ],
    questions: [
      {
        id: "pq1",
        qKm: "ដើម្បីវាស់ចរន្តអគ្គិសនី I តើត្រូវតអាំពែម៉ែត្រក្នុងសៀគ្វីដូចម្តេច?",
        qEn: "How must an ammeter be connected to measure circuit current I?",
        optionsKm: ["តជាស៊េរី (Series)", "តជាខ្នែង (Parallel)", "តត្រង់ប្រភពដោយគ្មានរេស៊ីស្តង់"],
        optionsEn: ["In series with the load", "In parallel across the battery", "Without any resistor"],
        correctIdx: 0,
      },
      {
        id: "pq2",
        qKm: "ហេតុអ្វីយើងវាស់ពេលវេលា 10 លំយោលពេញ រួចចែកនឹង 10 ដើម្បីរកខួប T?",
        qEn: "Why do we time 10 full pendulum oscillations and divide by 10?",
        optionsKm: ["កាត់បន្ថយកំហុសប្រតិកម្មដៃមនុស្ស", "បង្កើនទំនាញផែនដី g", "ផ្លាស់ប្តូរប្រវែងខ្សែ L"],
        optionsEn: ["Reduces human stopwatch reaction error", "Increases gravity g", "Changes string length L"],
        correctIdx: 0,
      },
      {
        id: "pq3",
        qKm: "ពេលប្រើឌីយ៉ាប៉ាសុង 512 Hz តើគួរគោះវាជាមួយអ្វី?",
        qEn: "What should you strike a 512 Hz tuning fork against?",
        optionsKm: ["បន្ទះកៅស៊ូទន់", "ជ្រុងតុដែករឹង", "កែវបំពង់រ៉េសូណង់"],
        optionsEn: ["Soft rubber pad", "Hard metal bench edge", "Glass resonance tube"],
        correctIdx: 0,
      },
    ],
  },
  biology: {
    code: "00007899",
    titleKm: "សៀវភៅសម្ភារ និងសុវត្ថិភាពបន្ទប់ពិសោធន៍ជីវវិទ្យា (MoEYS)",
    titleEn: "MoEYS Biology Apparatus & Lab Safety Manual",
    subtitleKm: "យោងតាមសៀវភៅណែនាំផ្លូវការក្រសួងអប់រំ (SalaDigital 00007899)",
    subtitleEn: "Aligned with MoEYS Biology Lab Manual (00007899)",
    apparatus: [
      {
        id: "microscope",
        nameKm: "មីក្រូទស្សន៍អុបទិក (Compound Microscope)",
        nameEn: "Compound Light Microscope",
        usageKm: "សង្កេតកោសិកា ស្តូម៉ាត និងវគ្គមីតូស (4×, 10×, 40× ជាមួយអូគុយឡែ 10×)។",
        usageEn: "Observes plant/animal cells, stomata, and mitosis at 40×, 100×, and 400× total magnification.",
        tipKm: "ចាប់ផ្តើមពី 4× ដោយវីសធំ (Coarse)! នៅ 40× ប្រើតែវីសតូច (Fine) ដើម្បីកុំឱ្យបែកស្លាយ។",
        tipEn: "Start at 4× with Coarse Focus; at 40× use Fine Focus ONLY to avoid cracking the slide.",
      },
      {
        id: "slide-coverslip",
        nameKm: "ស្លាយ និងឡាម៉ែល (Slide & Coverslip)",
        nameEn: "Glass Slide & Coverslip",
        usageKm: "ដាក់សំណាកជាលិកាស្តើងៗសម្រាប់សង្កេតក្រោមមីក្រូទស្សន៍។",
        usageEn: "Mounts thin biological tissue specimens cleanly for light microscopy.",
        tipKm: "ទម្លាក់ឡាម៉ែលនៅមុំ 45° យឺតៗ ដើម្បីកុំឱ្យមានពពុះខ្យល់បាំងកោសិកា។",
        tipEn: "Lower the coverslip slowly at a 45° angle to prevent trapped air bubbles.",
      },
      {
        id: "dissection-kit",
        nameKm: "ឈុតវះកាត់ និងតង្កៀប (Dissection Kit)",
        nameEn: "Dissection Kit & Forceps",
        usageKm: "បកស្រទាប់ផ្កា កាត់អូវែរ ឬបកអេពីឌែមស្លឹកសម្រាប់ពិនិត្យរចនាសម្ព័ន្ធ។",
        usageEn: "Peels flower whorls, sections ovaries, and strips leaf epidermis cleanly.",
        tipKm: "កាត់ចេញពីដៃជានិច្ចលើបន្ទះវះកាត់ និងប្រើតង្កៀបចាប់សំណាកទន់ៗ។",
        tipEn: "Always cut away from your fingers on a dissection tray and handle tissues with forceps.",
      },
      {
        id: "petri-dropper",
        nameKm: "ប្រអប់ប៉េទ្រី និងដំណក់ទឹកថ្នាំលាបពណ៌",
        nameEn: "Petri Dish & Staining Dropper",
        usageKm: "បន្តក់ទឹកអ៊ីយ៉ូត (I₂) ឬមេទីឡែនខៀវដើម្បីបង្ហាញម្សៅ និងណ្វៃយ៉ូកោសិកា។",
        usageEn: "Applies iodine (I₂) or methylene blue stains to highlight starch and cell nuclei.",
        tipKm: "បន្តក់ថ្នាំលាបពណ៌តែ ១–២ ដំណក់នៅគែមឡាម៉ែល រួចស្រូបដោយក្រដាសជក់។",
        tipEn: "Apply 1–2 drops at the coverslip edge and draw across with filter paper.",
      },
      {
        id: "water-bath-bio",
        nameKm: "អាងទឹកក្តៅ និងបំពង់អេតាណុល",
        nameEn: "Hot Water Bath & Ethanol Tube",
        usageKm: "ដកក្លរ៉ូភីលចេញពីស្លឹកបៃតងដោយសុវត្ថិភាពមុនធ្វើតេស្តអ៊ីយ៉ូត។",
        usageEn: "Safely extracts chlorophyll from leaves prior to iodine starch testing.",
        tipKm: "ត្រូវបិទភ្លើងចង្កៀងប៊ុនសែនជាមុនសិន ព្រោះចំហាយអេតាណុលងាយឆេះ។",
        tipEn: "Always extinguish the Bunsen flame before placing ethanol into the hot water bath.",
      },
      {
        id: "cork-borer",
        nameKm: "ឧបករណ៍ចោះដំឡូង និងជញ្ជីង",
        nameEn: "Cork Borer & Analytical Scale",
        usageKm: "កាត់សំណាកដំឡូងបារាំងប្រវែងស្មើគ្នា និងថ្លឹងម៉ាសមុន/ក្រោយអូស្មូស។",
        usageEn: "Cuts uniform potato cylinders and measures initial/final mass in osmosis labs.",
        tipKm: "ជូតសំណាកថ្នមៗឱ្យស្ងួតទឹកលើផ្ទៃមុនថ្លឹងលើជញ្ជីង។",
        tipEn: "Blot surface moisture gently with tissue paper before weighing.",
      },
    ],
    safetyRules: [
      {
        id: "slide-crush",
        badge: "OPTICS",
        color: "text-red-700 bg-red-50 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900",
        titleKm: "១. ការពារការបែកស្លាយ និងឡង់ទី 40×",
        titleEn: "1. Objective Lens & Slide Protection",
        descKm: "ហាមបង្វិលវីសធំ (Coarse Focus) ពេលប្រើអុបទិក 40× ព្រោះឡង់ទីនឹងសង្កត់បែកស្លាយកញ្ចក់។",
        descEn: "Never use the coarse focus knob under the 40× objective — it can drive the lens into and crack the slide.",
      },
      {
        id: "bio-ethanol",
        badge: "FLAMMABLE",
        color: "text-amber-800 bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900",
        titleKm: "២. សុវត្ថិភាពអេតាណុលក្នុងពិសោធន៍រស្មីសំយោគ",
        titleEn: "2. Ethanol Safety in Leaf Starch Test",
        descKm: "បិទភ្លើងជានិច្ចមុនដាក់បំពង់អេតាណុលចូលទឹកក្តៅ។ កុំដុតអេតាណុលដោយផ្ទាល់។",
        descEn: "Turn OFF all flames before warming ethanol in a water bath; never heat alcohol directly.",
      },
      {
        id: "sharps-dissection",
        badge: "SHARPS",
        color: "text-sky-800 bg-sky-50 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-900",
        titleKm: "៣. ការប្រើកាំបិតវះ និងសម្ភារមុតស្រួច",
        titleEn: "3. Scalpels & Sharp Dissection Tools",
        descKm: "កាត់ចេញពីរាងកាយ និងម្រាមដៃជានិច្ចលើបន្ទះវះកាត់ រួចលាងសម្អាត និងទុកក្នុងប្រអប់ឱ្យមានសណ្តាប់ធ្នាប់។",
        descEn: "Cut away from your hands on a firm tray and return scalpels to their protective case after use.",
      },
      {
        id: "bio-hygiene",
        badge: "HYGIENE",
        color: "text-emerald-800 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900",
        titleKm: "៤. អនាម័យជីវសាស្ត្រ និងថ្នាំលាបពណ៌",
        titleEn: "4. Biological Hygiene & Stains",
        descKm: "លាងដៃជាមួយសាប៊ូក្រោយប៉ះសំណាករុក្ខជាតិ ឬថ្នាំលាបពណ៌ និងកុំភ្លក្សសារធាតុពិសោធន៍។",
        descEn: "Wash hands thoroughly after handling specimens or iodine/methylene blue stains.",
      },
    ],
    questions: [
      {
        id: "bq1",
        qKm: "ពេលប្រើអុបទិក 40× លើមីក្រូទស្សន៍ តើគួរប្រើវីសណាមួយដើម្បីកែភាពច្បាស់?",
        qEn: "Which focus knob should you use at 40× objective magnification?",
        optionsKm: ["វីសតូច (Fine Focus) ប៉ុណ្ណោះ", "វីសធំ (Coarse Focus) លឿនៗ", "ដោះឡាម៉ែលចេញ"],
        optionsEn: ["Fine focus knob only", "Coarse focus knob rapidly", "Remove the coverslip"],
        correctIdx: 0,
      },
      {
        id: "bq2",
        qKm: "ហេតុអ្វីយើងទម្លាក់ឡាម៉ែលលើស្លាយនៅមុំ 45° យឺតៗ?",
        qEn: "Why do we lower a microscope coverslip at a 45° angle?",
        optionsKm: ["ដើម្បីកុំឱ្យជាប់ពពុះខ្យល់", "ដើម្បីបំបែកកោសិកា", "ដើម្បីបង្កើនពន្លឺ"],
        optionsEn: ["To prevent trapping air bubbles", "To crush the cells", "To increase lamp brightness"],
        correctIdx: 0,
      },
      {
        id: "bq3",
        qKm: "មុនដាក់បំពង់អេតាណុលចូលទឹកក្តៅក្នុងពិសោធន៍រស្មីសំយោគ តើត្រូវធ្វើអ្វីជាមុន?",
        qEn: "Before placing the ethanol tube into hot water in the starch test, what must you do?",
        optionsKm: ["បិទភ្លើងចង្កៀងប៊ុនសែន", "បើកភ្លើងឱ្យកាន់តែខ្លាំង", "បន្ថែមអ៊ីយ៉ូតចូលអេតាណុល"],
        optionsEn: ["Turn OFF the Bunsen burner", "Turn the flame higher", "Pour iodine into ethanol"],
        correctIdx: 0,
      },
    ],
  },
};

export function SubjectLabManualModal({
  subject,
  isOpen,
  onClose,
  locale,
}: {
  subject: ManualSubject;
  isOpen: boolean;
  onClose: () => void;
  locale: LabLocale;
}) {
  const isKm = locale === "km";
  const [tab, setTab] = useState<"apparatus" | "safety" | "quiz">("apparatus");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const data = MANUAL_DATA[subject];
  const HeaderIcon = subject === "physics" ? Atom : subject === "biology" ? Dna : FlaskConical;

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm"
    >
      <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-[#E5EAF0] dark:border-slate-800 shadow-2xl p-4 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-[#0F766E] grid place-items-center shrink-0">
              <HeaderIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
                {isKm ? data.titleKm : data.titleEn}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {isKm ? data.subtitleKm : data.subtitleEn}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 grid place-items-center text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { id: "apparatus" as const, icon: BookOpen, labelKm: "សម្ភារពិសោធន៍", labelEn: "Apparatus" },
            { id: "safety" as const, icon: ShieldAlert, labelKm: "សុវត្ថិភាព", labelEn: "Lab Safety" },
            { id: "quiz" as const, icon: CheckCircle2, labelKm: "តេស្តត្រៀម", labelEn: "Safety Check" },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`min-h-[44px] px-2.5 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  tab === t.id
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{isKm ? t.labelKm : t.labelEn}</span>
              </button>
            );
          })}
        </div>

        {tab === "apparatus" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.apparatus.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E5EAF0] dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 space-y-1.5"
              >
                <div className="text-xs font-black text-slate-900 dark:text-white">
                  {isKm ? item.nameKm : item.nameEn}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isKm ? item.usageKm : item.usageEn}
                </p>
                <div className="text-[11px] font-semibold text-[#0F766E] leading-relaxed pt-1 border-t border-slate-200/70 dark:border-slate-700">
                  {isKm ? item.tipKm : item.tipEn}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "safety" && (
          <div className="space-y-2.5">
            {data.safetyRules.map((r) => (
              <div key={r.id} className={`rounded-2xl border p-3.5 space-y-1 ${r.color}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black">{isKm ? r.titleKm : r.titleEn}</span>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/70 dark:bg-black/30">
                    {r.badge}
                  </span>
                </div>
                <p className="text-xs leading-relaxed opacity-95">{isKm ? r.descKm : r.descEn}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "quiz" && (
          <div className="space-y-3">
            {data.questions.map((q) => {
              const picked = answers[q.id];
              const opts = isKm ? q.optionsKm : q.optionsEn;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-[#E5EAF0] dark:border-slate-800 p-3.5 space-y-2"
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">
                    {isKm ? q.qKm : q.qEn}
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {opts.map((opt, idx) => {
                      const isPicked = picked === idx;
                      const isRight = idx === q.correctIdx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`min-h-[40px] px-3 py-2 rounded-xl border text-left text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                            isPicked
                              ? isRight
                                ? "bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                                : "bg-red-50 border-red-500 text-red-800 dark:bg-red-950/40 dark:text-red-300"
                              : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                          }`}
                        >
                          <span>{opt}</span>
                          {isPicked &&
                            (isRight ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                            ))}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
