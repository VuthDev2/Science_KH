// ==============================================================================
// ScienceKH — Grade 9 Earth Science Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 14 Grade 9 Earth Blocks, MoEYS + Brevet)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G9_EARTH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: Freshwater Resources, Hydrology & Water Pollution
  "les-g9-earth-06": chk(
    "chk-g9e-06",
    "ក្នុងចំណោមទឹកទាំងអស់លើភពផែនដី តើ **ទឹកសាបសរុប** (រួមទាំងទឹកកកប៉ូល និងទឹកក្រោមដី) មានប្រមាណប៉ុន្មានភាគរយ?",
    "Approximately what percentage of all water on Earth is FRESHWATER (including glaciers and groundwater)?",
    [
      ["ប្រហែល 3%", "About 3%"],
      ["ប្រហែល 71%", "About 71%"],
      ["ប្រហែល 30%", "About 30%"],
      ["ប្រហែល 97%", "About 97%"],
    ],
    "៩៧% ជាទឹកប្រៃមហាសមុទ្រ នៅសល់តែប្រហែល ៣% ជាទឹកសាប (ទឹកលើដីទន្លេ-បឹង < 1%) ។",
    "97% of global water is saline oceans, leaving ~3% freshwater.",
  ),
  "les-g9-earth-03": chk(
    "chk-g9e-03",
    "នៅរដូវវស្សា ទឹកទន្លេមេគង្គហូរច្រាសចូលបឹងទន្លេសាប ។ តើចលនានេះជួយប្រទេសកម្ពុជាយ៉ាងដូចម្តេច?",
    "How does the seasonal reversal of Mekong floodwater into Tonle Sap Lake benefit Cambodia?",
    [
      [
        "កាត់បន្ថយទឹកជំនន់ធ្ងន់ធ្ងរនៅភ្នំពេញ និងស្តុកទឹកទុកប្រើនៅរដូវប្រាំង",
        "Shaves flood peaks near Phnom Penh and stores water to sustain dry-season outflow",
      ],
      ["បំប្លែងទឹកបឹងទៅជាទឹកប្រៃសមុទ្រ", "Turns lake water salty"],
      ["បញ្ឈប់ខ្យល់មូសុងនាំភ្លៀង", "Halts monsoon rains"],
      ["បង្កើតរញ្ជួយដីនៅកំពង់ឆ្នាំង", "Triggers earthquakes"],
    ],
    "បឹងទន្លេសាបដើរតួជាអាងស្តុកទឹកធម្មជាតិជួយបន្ថយជំនន់វស្សា និងទប់រាំងស្ងួតប្រាំង ។",
    "Tonle Sap naturally buffers both rainy-season floods and dry-season water shortages.",
  ),
  "les-g9-earth-07": chk(
    "chk-g9e-07",
    "ដំណាក់កាលណាមួយក្នុងរោងចក្រទឹកស្អាតដែលដាក់ **សាច់ជូរ (Alum)** ដើម្បីចាប់កម្ទេចដីល្អិតឱ្យកកធំធ្លាក់បាតអាង?",
    "Which municipal water treatment stage uses alum to clump fine suspended clay particles?",
    [
      ["កករផ្តុំ និងរង (Coagulation & Sedimentation)", "Coagulation & Sedimentation"],
      ["សម្លាប់មេរោគដោយក្លរ", "Chlorination"],
      ["អឺត្រូហ្វីកាស្យុង", "Eutrophication"],
      ["ចម្រោះឧស្ម័ន CH₄", "Methane capture"],
    ],
    "សាច់ជូរ (Alum) ប្រមូលកម្ទេចភក់ល្អិតឱ្យកកធំធ្លាក់បាតអាងមុនច្រោះខ្សាច់ ។",
    "Coagulation clumps microscopic suspended silt for rapid settling.",
  ),
  "les-g9-earth-u1-exam": chk(
    "chk-g9e-u1",
    "តើមូលហេតុអ្វីដែលជីកសិកម្ម (N, P) ហូរចូលបឹងបណ្តាលឱ្យត្រីងាប់ច្រើន?",
    "How does agricultural nutrient runoff (N, P) into a pond cause fish mortality?",
    [
      [
        "ជំរុញសារាយរីកណែន រួចពេលរលួយបាក់តេរីប្រើអស់អុកស៊ីសែនរលាយក្នុងទឹក",
        "Triggers algal blooms whose bacterial decomposition depletes dissolved oxygen",
      ],
      ["សារាយស៊ីត្រីធំៗដោយផ្ទាល់", "Algae directly consume adult fish"],
      ["ជីកសិកម្មបង្កកទឹកបឹង", "Fertilizers freeze lake water"],
      ["បង្កើនអុកស៊ីសែនរលាយ 100%", "Doubles dissolved oxygen"],
    ],
    "បាតុភូតអឺត្រូហ្វីកាស្យុងដកហូតអុកស៊ីសែនរលាយ (DO) ធ្វើឱ្យត្រីថប់ដង្ហើមងាប់ ។",
    "Eutrophication ends with microbial hypoxia starving aquatic animals of oxygen.",
  ),

  // Unit 2: Movements Within Earth & Minerals
  "les-g9-earth-08": chk(
    "chk-g9e-08",
    "ចលនានៅស្រទាប់ផ្នែកក្នុងផែនដីមួយណាដែលរុញច្រានផ្លាកតិចតូនិចឱ្យរំកិល $2\\text{–}10\\text{ cm/ឆ្នាំ}$?",
    "Convection inside which Earth layer drives tectonic plate movement across the globe?",
    [
      ["ម៉ង់តូ (Mantle convection currents)", "Mantle convection currents"],
      ["ស្នូលក្នុងរឹង (Solid inner core)", "Solid inner core"],
      ["ត្រូប៉ូស្វ៊ែ", "Troposphere"],
      ["បឹងទន្លេសាប", "Hydrological lakes"],
    ],
    "ចរន្តសំហួតកម្តៅក្នុងម៉ង់តូអូសផ្លាក Lithosphere រំកិលជាប្រចាំ ។",
    "Slow plastic thermal convection in the mantle drives plate motion.",
  ),
  "les-g9-earth-09": chk(
    "chk-g9e-09",
    "ស្រទាប់ថ្មទន់នៅជម្រៅក្រោមដីរង **កម្លាំងបង្ហាប់បុក (Compression)** កោងឡើងលើជារាងអក្សរ A ហៅថាអ្វី?",
    "Ductile rock compressed into an upward-arching A-shaped fold is called:",
    [
      ["ពំនើងផ្នត់ផុស (Anticline)", "Anticline"],
      ["ពំនើងផ្នត់លិច (Syncline)", "Syncline"],
      ["បំណាក់ស្រុតធម្មតា (Normal fault)", "Normal fault"],
      ["មាត់ភ្នំភ្លើង", "Caldera"],
    ],
    "Anticline កោងឡើងលើ; Syncline កោងចុះក្រោម (ទ្រោម U) ។",
    "Upward folds are anticlines; downward troughs are synclines.",
  ),
  "les-g9-earth-10": chk(
    "chk-g9e-10",
    "ហេតុអ្វីដីក្រហមនៅខេត្តកំពង់ចាម ត្បូងឃ្មុំ និងរតនគិរីមានជីជាតិខ្ពស់សម្រាប់ដំណាំកៅស៊ូ-កាហ្វេ?",
    "Why are red highland soils in Kampong Cham & Ratanakiri so fertile for rubber and coffee?",
    [
      [
        "កកើតពីការពុកផុយថ្មឡាវ៉ាបាហ្សាល់ភ្នំភ្លើងបុរាណសម្បូរសារធាតុរ៉ែ",
        "Weathered from ancient basaltic lava flows rich in essential plant minerals",
      ],
      ["កកើតពីសំណល់ប្លាស្ទិកសមុទ្រ", "Formed from marine plastic waste"],
      ["មានក្លរ៉ូភីលក្នុងថ្មក្រានីត", "Contains granite chlorophyll"],
      ["ទទួលជំនន់ប្រៃពីឈូងសមុទ្រ", "Flooded by seawater annually"],
    ],
    "ឡាវ៉ាបាហ្សាល់ពុកផុយផ្តល់ដីក្រហមសម្បូរដែក និងខនិជចិញ្ចឹមដំណាំ ។",
    "Basaltic volcanic weathering leaves deep, nutrient-dense red soil.",
  ),
  "les-g9-earth-11": chk(
    "chk-g9e-11",
    "រលកស៊េអ៊ីស្មិចណាមួយឆ្លងកាត់តែ **អង្គធាតុរឹង** ហើយឈប់នៅពេលប៉ះ **ស្នូលក្រៅរាវ**?",
    "Which seismic wave propagates strictly through solids and stops at Earth's liquid outer core?",
    [
      ["រលក S (Secondary / ទទឹង)", "S-waves (Secondary shear)"],
      ["រលក P (Primary / បណ្តោយ)", "P-waves (Primary compressional)"],
      ["រលកពន្លឺ", "Light waves"],
      ["រលកសមុទ្រ", "Ocean tides"],
    ],
    "រលក S មិនអាចឆ្លងកាត់រាវបាន បញ្ជាក់ថាស្នូលក្រៅផែនដីជារាវ ។",
    "S-waves fail in liquids, creating the outer-core shadow zone.",
  ),
  "les-g9-earth-02": chk(
    "chk-g9e-02",
    "ខេត្តណានៅកម្ពុជាសម្បូរ **ថ្មកំបោរ** ជាវត្ថុធាតុដើមផលិតស៊ីម៉ង់ត៍?",
    "Which Cambodian province is a leading center for limestone quarrying and cement production?",
    [
      ["ខេត្តកំពត (និងបាត់ដំបង)", "Kampot (and Battambang)"],
      ["ខេត្តស្វាយរៀង", "Svay Rieng"],
      ["ខេត្តព្រៃវែង", "Prey Veng"],
      ["ខេត្តតាកែវ", "Takeo"],
    ],
    "ភ្នំថ្មកំបោរកំពត និងបាត់ដំបងជាប្រភពកាល់ស្យូមកាបូណាតសម្រាប់ស៊ីម៉ង់ត៍កម្ពុជា ។",
    "Kampot and Battambang limestone hills supply Cambodia's cement kilns.",
  ),
  "les-g9-earth-u2-exam": chk(
    "chk-g9e-u2",
    "នៅព្រំដែនផ្លាក **បុកចូលគ្នា** រវាងផ្លាកមហាសមុទ្រធ្ងន់ និងផ្លាកទ្វីបស្រាល តើផ្លាកណាមុជចុះក្រោម?",
    "At an ocean-continent convergent boundary, which plate subducts downward into the mantle?",
    [
      ["ផ្លាកមហាសមុទ្រ (ព្រោះក្រាស់ណែនបាហ្សាល់ធ្ងន់ជាង)", "Oceanic plate (denser basaltic crust)"],
      ["ផ្លាកទ្វីប (ថ្មក្រានីត)", "Continental granite plate"],
      ["គ្មានមួយណាមុជទេ", "Neither subducts"],
      ["ទាំងពីរហោះឡើងលើ", "Both float upward"],
    ],
    "ផ្លាកមហាសមុទ្រដង់ស៊ីតេ ~3.0 g/cm³ ធ្ងន់ជាងទ្វីប (~2.7 g/cm³) ដូច្នេះមុជចុះក្រោម ។",
    "Higher density forces oceanic basalt beneath buoyant continental crust.",
  ),

  // Unit 3: Global Environmental Issues & Brevet
  "les-g9-earth-01": chk(
    "chk-g9e-01",
    "ស្រទាប់បរិយាកាសមួយណាផ្ទុក **ស្រទាប់អូហ្សូន (O₃)** ស្រូបកាំរស្មី UV គ្រោះថ្នាក់?",
    "Which atmospheric layer houses the protective O₃ shield blocking UV radiation?",
    [
      ["ស្ត្រាតូស្វ៊ែ (Stratosphere 12–50 km)", "Stratosphere (12–50 km)"],
      ["ត្រូប៉ូស្វ៊ែ (Troposphere 0–12 km)", "Troposphere (0–12 km)"],
      ["មេសូស្វ៊ែ (Mesosphere)", "Mesosphere"],
      ["ស្នូលក្រៅ", "Outer core"],
    ],
    "ត្រូប៉ូស្វ៊ែជាកន្លែងភ្លៀង-ពពក ចំណែកស្ត្រាតូស្វ៊ែផ្ទុកអូហ្សូន O₃ ។",
    "The stratosphere contains the UV-filtering ozone shield.",
  ),
  "les-g9-earth-04": chk(
    "chk-g9e-04",
    "ហេតុអ្វីមិនត្រូវដុតសំរាមប្លាស្ទិកចំហនៅផ្ទះ?",
    "Why must plastic waste never be burned openly in backyards?",
    [
      [
        "បញ្ចេញផ្សែងពុល **ឌីអុកស៊ីន (Dioxins)** និង PM2.5 បង្កមហារីក និងជំងឺផ្លូវដង្ហើម",
        "Emits carcinogenic dioxins and fine PM2.5 smoke",
      ],
      ["បង្កើតឧស្ម័នអូហ្សូនស្អាត", "Creates clean stratospheric ozone"],
      ["ប្រែផ្លាស្ទិកជាជីកំប៉ុស", "Turns plastic into compost"],
      ["បន្ថែមអុកស៊ីសែនក្នុងផ្ទះ", "Adds pure oxygen indoors"],
    ],
    "ការដុតប្លាស្ទិកនៅសីតុណ្ហភាពទាបផលិតសារធាតុគីមីពុលឌីអុកស៊ីនដ៏គ្រោះថ្នាក់ ។",
    "Low-temperature plastic combustion creates toxic dioxins and soot.",
  ),
  "les-g9-earth-05": chk(
    "chk-g9e-05",
    "តើផ្ទៃផែនដីប្រភេទណាមាន **អាល់បេដូ (Albedo) ខ្ពស់បំផុត** ឆ្លុះពន្លឺព្រះអាទិត្យច្រើនជាងគេ?",
    "Which surface exhibits the HIGHEST planetary albedo, reflecting ~85–90% of sunlight?",
    [
      ["ព្រិលស និងផ្ទាំងទឹកកកប៉ូល", "Fresh snow and polar ice"],
      ["មហាសមុទ្រងងឹត", "Dark deep ocean"],
      ["ផ្លូវកៅស៊ូខ្មៅ", "Black asphalt"],
      ["ព្រៃក្រាស់ត្រូពិច", "Dense dark forest"],
    ],
    "ផ្ទៃពណ៌សភ្លឺជះពន្លឺត្រឡប់ទៅលំហខ្ពស់បំផុត ការពារផែនដីកុំឱ្យក្តៅហួស ។",
    "Bright white snow/ice reflects up to 90% of incident sunlight.",
  ),
  "les-g9-earth-u3-exam": chk(
    "chk-g9e-u3",
    "ក្នុងវិញ្ញាសាឌីប្លូម តើឧស្ម័នណាមួយជាមូលហេតុស្នូលនៃ **ការបំផ្លាញអូហ្សូន** ទល់នឹង **ឥទ្ធិពលផ្ទះកញ្ចក់**?",
    "Pair the pollutant to the crisis: Ozone Depletion vs. Global Warming:",
    [
      ["អូហ្សូន៖ CFCs | ផ្ទះកញ្ចក់៖ CO₂ និង CH₄", "Ozone: CFCs | Global Warming: CO₂ & CH₄"],
      ["អូហ្សូន៖ CO₂ | ផ្ទះកញ្ចក់៖ N₂", "Ozone: CO₂ | Warming: N₂"],
      ["អូហ្សូន៖ CH₄ | ផ្ទះកញ្ចក់៖ O₂", "Ozone: CH₄ | Warming: O₂"],
      ["ទាំងពីរបណ្តាលពីឧស្ម័នអ៊ីល្យូម", "Both come from helium"],
    ],
    "CFC បំបែកអូហ្សូន (UV) រីឯ CO₂/CH₄ ស្រូបកម្តៅក្រហម IR ធ្វើឱ្យផែនដីឡើងកម្ដៅ ។",
    "CFCs deplete UV-shielding O₃; CO₂ & CH₄ trap outgoing IR heat.",
  ),
};

const RAW_G9_EARTH_EXERCISES: Record<string, PracticeExercise[]> = {
  // Unit 1: Freshwater Resources, Hydrology & Water Pollution
  "les-g9-earth-06": [
    ex(
      "ex-g9e-06-1",
      "គណនាភាគរយទឹកសាបអាចប្រើប្រាស់បានលើផ្ទៃដី",
      "Calculating Earth's Accessible Surface Freshwater",
      "ទឹកសរុបលើភពផែនដីមានប្រមាណ $1{,}400$ លាន $\\text{km}^3$ ។ ទឹកសាបសរុបមាន 3% ហើយក្នុងនោះទឹកទន្លេ-បឹងលើដីមានត្រឹម $0.3\\%$ នៃទឹកសាបសរុប ។ រកបរិមាណទឹកទន្លេ-បឹងលើផែនដី៖",
      "Earth holds 1,400 million km³ water; 3% is freshwater, and 0.3% of freshwater sits in rivers/lakes. Find surface lake/river volume:",
      "V_{\\text{surface}} = V_{\\text{total}} \\times 0.03 \\times 0.003",
      [
        ["0.126 លាន km³ (តិចជាង 0.01% នៃទឹកផែនដី!)", "0.126 million km³ (<0.01% of Earth's water!)"],
        ["42 លាន km³", "42 million km³"],
        ["12.6 លាន km³", "12.6 million km³"],
        ["1.4 លាន km³", "1.4 million km³"],
      ],
      "ទឹកសាបសរុប $= 1400 \\times 0.03 = 42$ លាន $\\text{km}^3$; ទឹកទន្លេ-បឹង $= 42 \\times 0.003 = 0.126$ លាន $\\text{km}^3$ (ប្រមាណ 0.009% នៃទឹកពិភពលោក)!",
      "Total freshwater = 42M km³; surface lakes/rivers = 42M × 0.003 = 0.126M km³ (~0.009% overall).",
      "លំហាត់នេះបង្ហាញថាទឹកទន្លេ-បឹងដែលយើងងាយស្រួលប្រើប្រាស់ពិតជាមានតម្លៃកម្របំផុត!",
    ),
  ],
  "les-g9-earth-03": [
    ex(
      "ex-g9e-03-1",
      "គណនាបរិមាណទឹកបឹងទន្លេសាបស្តុករដូវវស្សា",
      "Estimating Tonle Sap Flood Storage Volume",
      "នៅរដូវប្រាំងបឹងទន្លេសាបមានផ្ទៃ $2\\,700\\text{ km}^2$ ជម្រៅមធ្យម 1 m ($2.7\\text{ km}^3$) ។ នៅរដូវវស្សាបឹងរីកដល់ $15\\,000\\text{ km}^2$ និងជម្រៅមធ្យមឡើងដល់ 6 m ។ តើបឹងស្រូបស្តុកទឹកជំនន់បន្ថែមប្រហែលប៉ុន្មាន $\\text{km}^3$?",
      "Tonle Sap grows from 2,700 km² (1 m deep = 2.7 km³) to 15,000 km² (6 m average depth) in monsoon. Estimate extra floodwater stored:",
      "\\Delta V = (A_{\\text{wet}} h_{\\text{wet}}) - (A_{\\text{dry}} h_{\\text{dry}})",
      [
        ["ប្រហែល +87.3 km³ (ស្រូបទឹកជំនន់ជិត 90 ពាន់លានម៉ែត្រគូប!)", "~+87.3 km³ (~87 billion m³ absorbed!)"],
        ["+15.0 km³", "+15.0 km³"],
        ["+27.0 km³", "+27.0 km³"],
        ["+180.0 km³", "+180.0 km³"],
      ],
      "មាឌវស្សា $= 15\\,000\\text{ km}^2 \\times 0.006\\text{ km} = 90\\text{ km}^3$; ដកមាឌប្រាំង $2.7\\text{ km}^3 \\implies +87.3\\text{ km}^3$ ជួយបន្ថយទឹកជំនន់ភ្នំពេញ និងដីសណ្តយ៉ាងធំធេង!",
      "Wet volume = 15,000 × 0.006 = 90 km³; extra stored = 90 - 2.7 = +87.3 km³.",
      "ប្តូរជម្រៅពី **ម៉ែត្រ (6 m)** ទៅ **គីឡូម៉ែត្រ (0.006 km)** មុនគុណនឹង $\\text{km}^2$!",
    ),
  ],
  "les-g9-earth-07": [
    ex(
      "ex-g9e-07-1",
      "ប្រៀបធៀបកម្រិត BOD ស្ទឹងស្អាត vs ស្ទឹងកខ្វក់",
      "Diagnosing River Health via DO & BOD",
      "ស្ទឹង A មានអុកស៊ីសែនរលាយ DO = 8.5 mg/L, BOD = 1.5 mg/L; ស្ទឹង B ក្រោមរោងចក្រមាន DO = 1.8 mg/L, BOD = 45 mg/L ។ វិភាគគុណភាពទឹកស្ទឹងទាំងពីរ៖",
      "Stream A shows DO = 8.5 mg/L, BOD = 1.5 mg/L; Stream B below a factory shows DO = 1.8 mg/L, BOD = 45 mg/L. Compare stream health:",
      "\\text{Healthy Fish}: \\text{DO} > 5\\text{ mg/L},\\ \\text{Low BOD}",
      [
        ["ស្ទឹង A ស្អាតត្រីរស់ល្អ | ស្ទឹង B បំពុលសរីរាង្គធ្ងន់ធ្ងរ ត្រីថប់ដង្ហើមងាប់", "Stream A healthy for fish | Stream B heavily polluted, hypoxic dead zone"],
        ["ស្ទឹង B ស្អាតជាងស្ទឹង A ព្រោះ BOD ខ្ពស់", "Stream B is cleaner due to higher BOD"],
        ["ទាំងពីរស្ទឹងគ្មានបាក់តេរីទេ", "Both streams are sterile"],
        ["DO 1.8 mg/L គ្រប់គ្រាន់សម្រាប់ត្រីធំ", "1.8 mg/L DO easily supports large fish"],
      ],
      "ស្ទឹង A មាន DO ខ្ពស់ (> 5 mg/L) និង BOD ទាប → ស្អាត; ស្ទឹង B មាន BOD 45 mg/L បង្ហាញថាបាក់តេរីដកដង្ហើមប្រើ O₂ អស់នៅសល់ DO ត្រឹម 1.8 mg/L ត្រីមិនអាចរស់បាន ។",
      "Stream A's high DO (8.5) and low BOD (1.5) indicate clean water; Stream B's 45 mg/L BOD strips DO to lethal 1.8 mg/L.",
      "ចងចាំទំនាក់ទំនងច្រាស៖ BOD កាន់តែខ្ពស់ $\\implies$ DO រលាយធ្លាក់ចុះទាប!",
    ),
  ],
  "les-g9-earth-u1-exam": [
    ex(
      "ex-g9e-u1-1",
      "វិញ្ញាសាជំពូក ១ ៖ ដំណើរការបន្សុទ្ធទឹកអណ្តូង និងទឹកទន្លេ",
      "Unit 1 Capstone: Selecting Water Treatment Pipeline",
      "ភូមិមួយជាប់ទន្លេល្អក់មានដីភក់ និងបាក់តេរី ។ រៀបលំដាប់ត្រឹមត្រូវនៃប្រព័ន្ធទឹកស្អាតសហគមន៍ ៤ ជំហាន៖",
      "A riverside village uses muddy, bacteria-laden river water. Order the 4 community purification stages:",
      "\\text{Alum} \\to \\text{Settle} \\to \\text{Sand/Charcoal} \\to \\text{Chlorine/Boil}",
      [
        ["១. លាយសាច់ជូរកកភក់ → ២. រងបាតអាង → ៣. ច្រោះខ្សាច់-ធ្យូង → ៤. បន្ថែមក្លរ/ដាំពុះ", "1. Alum coagulation → 2. Sedimentation → 3. Sand/charcoal filtration → 4. Chlorine/boil"],
        ["១. ដាក់ក្លរ → ២. លាយភក់ → ៣. ផឹកភ្លាម", "1. Chlorine → 2. Mix mud → 3. Drink"],
        ["១. ច្រោះខ្សាច់ → ២. ថែមសាច់ជូរចុងក្រោយ", "1. Sand filter → 2. Add alum last"],
        ["ដាំពុះដោយមិនរងភក់ជាមុន", "Boil thick mud directly"],
      ],
      "ត្រូវដកកករដីភក់ (សាច់ជូរ → រង → ច្រោះខ្សាច់-ធ្យូង) មុនដាក់ក្លរ ឬដាំពុះសម្លាប់មេរោគដើម្បីឱ្យទឹកថ្លាស្អាត ១០០% ។",
      "Clarify turbidity first (alum → settle → filter), then disinfect microbes (chlorine/boiling).",
      "កុំដាក់ក្លរមុនច្រោះភក់ ព្រោះសារធាតុសរីរាង្គក្នុងភក់ស៊ីក្លរអស់!",
    ),
  ],

  // Unit 2: Movements Within Earth & Minerals
  "les-g9-earth-08": [
    ex(
      "ex-g9e-08-1",
      "គណនាអាយុបែកគ្នានៃមហាសមុទ្រអាត្លង់ទិក",
      "Plate Drift Time & Distance Calculation",
      "អាមេរិកខាងត្បូង និងអាហ្វ្រិកកំពុងញែកចេញពីគ្នាក្នុងល្បឿន $4\\text{ cm/ឆ្នាំ}$ ។ ប្រសិនបើបច្ចុប្បន្នទ្វីបទាំងពីរឃ្លាតគ្នា $4\\,800\\text{ km}$ តើទ្វីបទាំងពីរចាប់ផ្តើមបែកចេញពីទ្វីបប៉ង់ស៊េប្រហែលប៉ុន្មានលានឆ្នាំមុន?",
      "South America and Africa diverge at 4 cm/year and sit 4,800 km apart today. Estimate when rifting began:",
      "t = \\frac{d(\\text{cm})}{v(\\text{cm/yr})}",
      [
        ["ប្រហែល 120 លានឆ្នាំមុន (យុគគ្រីតាសេ)", "~120 million years ago"],
        ["12 លានឆ្នាំមុន", "12 million years ago"],
        ["1,200 លានឆ្នាំមុន", "1,200 million years ago"],
        ["48,000 ឆ្នាំមុន", "48,000 years ago"],
      ],
      "ប្តូរ $4\\,800\\text{ km} = 4.8\\times 10^8\\text{ cm} \\implies t = \\frac{4.8\\times 10^8}{4} = 1.2\\times 10^8\\text{ ឆ្នាំ} = 120\\text{ លានឆ្នាំ}$!",
      "4,800 km = 4.8 × 10⁸ cm; time = 4.8 × 10⁸ / 4 cm/yr = 120 million years.",
      "កុំភ្លេច $1\\text{ km} = 100\\,000\\text{ cm}$ ($10^5\\text{ cm}$)!",
    ),
  ],
  "les-g9-earth-09": [
    ex(
      "ex-g9e-09-1",
      "សម្គាល់ប្រភេទបំណាក់ស្រុតពីទិសដៅផ្ទាំងថ្ម",
      "Fault Geometry Diagnostic Drill",
      "វិស្វករសង្កេតឃើញផ្ទាំងថ្មលើប្លង់ប្រេះទេរ (Hanging wall) ត្រូវ **រុញឡើងលើ** ធៀបនឹងផ្ទាំងក្រោម (Footwall) និងមានថ្មចាស់ស្ថិតលើថ្មថ្មី ។ កំណត់ប្រភេទបំណាក់ស្រុត និងកម្លាំងបង្ក៖",
      "Along a sloping fault plane, the hanging wall moved UP over the footwall, placing older rock atop younger rock. Identify fault & stress:",
      "\\text{Hanging Wall UP} \\implies \\text{Reverse Fault (Compression)}",
      [
        ["បំណាក់ស្រុតបញ្ច្រាស (Reverse Fault) បង្កដោយ **កម្លាំងបង្ហាប់បុក**", "Reverse fault caused by horizontal Compression"],
        ["បំណាក់ស្រុតធម្មតា បង្កដោយកម្លាំងទាញញែក", "Normal fault caused by Tension"],
        ["បំណាក់ស្រុតរអិលដេក", "Strike-slip fault"],
        ["ពំនើងផ្នត់លិច Syncline", "Syncline fold"],
      ],
      "បង្ហាប់ចូលគ្នារុញផ្ទាំងថ្មលើឡើងលើបង្កើតបំណាក់ស្រុតបញ្ច្រាស (ជារឿយៗកើតនៅតំបន់ផ្លាកបុកគ្នា ដូចជាហិមាល័យ និងតំបន់ជ្រមុជ) ។",
      "Horizontal compression squeezes rock horizontally and forces the hanging wall up (reverse fault).",
      "ធម្មតា (ទាញ-ចុះ) vs បញ្ច្រាស (បង្ហាប់-ឡើង)!",
    ),
  ],
  "les-g9-earth-10": [
    ex(
      "ex-g9e-10-1",
      "ព្យាករណ៍ប្រភេទភ្នំភ្លើងពីភាគរយស៊ីលីកា SiO₂",
      "Predicting Eruption Style from Magma Silica %",
      "សំណាកម៉ាក់ម៉ា A មានស៊ីលីកា $48\\%\\ \\text{SiO}_2$ (រាវស្រួល) ចំណែក B មាន $70\\%\\ \\text{SiO}_2$ (ខាប់ស្អិតសម្បូរឧស្ម័ន) ។ ផ្គូផ្គងទ្រង់ទ្រាយភ្នំភ្លើង៖",
      "Magma A has 48% SiO₂ (fluid) while Magma B has 70% SiO₂ (viscous, gas-rich). Match volcano cone & eruption style:",
      "\\uparrow \\text{SiO}_2 \\implies \\uparrow \\text{Viscosity} \\implies \\text{Explosive}",
      [
        ["A៖ ភ្នំភ្លើងខែលហូរស្ងៀម (ហាវ៉ៃ) | B៖ ភ្នំភ្លើងកោណសមាសផ្ទុះខ្លាំង (ភ្នំហ្វូជី)", "A: Gentle Shield volcano | B: Explosive Stratovolcano"],
        ["A៖ ផ្ទុះខ្លាំង | B៖ ហូររាបស្ងៀម", "A: Explosive | B: Gentle Shield"],
        ["ទាំងពីរមិនដែលផ្ទុះទេ", "Neither erupts magma"],
        ["B មិនអាចកកជាថ្មបាន", "B never solidifies"],
      ],
      "ស៊ីលីកាទាប (បាហ្សាល់) ហូរស្រួលសាយធំជារាងខែល; ស៊ីលីកាខ្ពស់ស្អិតឃាំងឧស្ម័នផ្ទុះកក្រើកបង្កើតកោណចោតខ្ពស់ ។",
      "Fluid low-silica basalt builds broad shield cones; viscous 70%-silica magma builds explosive stratovolcanoes.",
      "$\\text{SiO}_2$ កាន់តែខ្ពស់ ម៉ាក់ម៉ាកាន់តែស្អិត និងគ្រោះថ្នាក់ផ្ទុះកាន់តែខ្លាំង!",
    ),
  ],
  "les-g9-earth-11": [
    ex(
      "ex-g9e-11-1",
      "គណនាពេលមកដល់នៃរលក P និងរលក S",
      "Computing S-Wave Lag Arrival Time",
      "ស្ថានីយ៍វាស់រញ្ជួយដីស្ថិតនៅចម្ងាយ $d = 240\\text{ km}$ ពី Epicenter ។ ដឹងថាល្បឿន $v_P = 8\\text{ km/s}$ និង $v_S = 4.8\\text{ km/s}$ ។ តើរលក P មកដល់មុនរលក S ប៉ុន្មានវិនាទី?",
      "A seismograph sits 240 km from an epicenter (vP = 8.0 km/s, vS = 4.8 km/s). How many seconds earlier does P arrive than S?",
      "\\Delta t = t_S - t_P = \\frac{d}{v_S} - \\frac{d}{v_P}",
      [
        ["20 វិនាទី (t_P = 30 s, t_S = 50 s)", "20 s (tP = 30 s, tS = 50 s)"],
        ["30 វិនាទី", "30 s"],
        ["50 វិនាទី", "50 s"],
        ["10 វិនាទី", "10 s"],
      ],
      "$t_P = 240 / 8 = 30\\text{ s}$; $t_S = 240 / 4.8 = 50\\text{ s} \\implies \\Delta t = 50 - 30 = 20\\text{ s}$ ។",
      "tP = 240/8 = 30 s; tS = 240/4.8 = 50 s → S-P arrival lag = 20 s.",
      "២០ វិនាទីមុនរលកផ្ទៃ-S មកដល់គ្រប់គ្រាន់ឱ្យប្រព័ន្ធស្វ័យប្រវត្តិបញ្ឈប់រថភ្លើងល្បឿនលឿនបាន!",
    ),
  ],
  "les-g9-earth-02": [
    ex(
      "ex-g9e-02-1",
      "គណនាអាយុកាលបម្រុងរ៉ែ និងផែនការស្តារអណ្តូងរ៉ែ",
      "Calculating Finite Mineral Reserve Lifespan",
      "អណ្តូងរ៉ែដែកមួយមានបម្រុង $12$ លានតោន ។ បើក្រុមហ៊ុនជីកទាញយក $0.8$ លានតោន/ឆ្នាំ តើរ៉ែនោះអស់ក្នុងរយៈពេលប៉ុន្មានឆ្នាំ ហើយតើត្រូវធ្វើអ្វីក្រោយជីកអស់?",
      "An iron mine holds 12 million tonnes extracted at 0.8 million tonnes/year. Find reserve lifespan and post-closure action:",
      "T = \\frac{\\text{Total Reserve}}{\\text{Annual Rate}}",
      [
        ["15 ឆ្នាំ; ត្រូវស្តារដី (Reclamation) ដាំដើមឈើឡើងវិញ និងទប់ទឹកអាស៊ីតរ៉ែ", "15 years; must perform land reclamation, reforestation & runoff treatment"],
        ["9.6 ឆ្នាំ; បោះបង់រណ្តៅចោល", "9.6 years; abandon open pit"],
        ["150 ឆ្នាំ", "150 years"],
        ["1.5 ឆ្នាំ", "1.5 years"],
      ],
      "រយៈពេលប្រើ $= 12 / 0.8 = 15\\text{ ឆ្នាំ}$ ។ ច្បាប់រ៉ែតម្រូវឱ្យមានមូលនិធិ **ស្តារបរិស្ថាន (Mine reclamation)** បំពេញដី និងដាំព្រៃឈើឡើងវិញ ។",
      "12 / 0.8 = 15 years; environmental mining regulations mandate pit reclamation and revegetation.",
      "រ៉ែជាធនធានមិនកកើតវិញ ដូច្នេះត្រូវគ្រប់គ្រងប្រកបដោយនិរន្តរភាព និងការទទួលខុសត្រូវ!",
    ),
  ],
  "les-g9-earth-u2-exam": [
    ex(
      "ex-g9e-u2-1",
      "វិញ្ញាសាជំពូក ២ ៖ សំយោគស៊េអ៊ីស្មិច + ប្រភេទព្រំដែនផ្លាក",
      "Unit 2 Capstone: Identifying Boundary Types from Data",
      "តំបន់ X មាន៖ រណ្តៅមហាសមុទ្រជ្រៅ 10 km, រញ្ជួយដីពីរាក់ដល់ជម្រៅ 600 km, និងភ្នំភ្លើងកោណសមាសផ្ទុះខ្លាំង ។ តើ X ជាព្រំដែនផ្លាកអ្វី?",
      "Region X shows a 10 km ocean trench, quakes from shallow to 600 km deep, and explosive stratovolcanoes. Identify X:",
      "\\text{Trench} + 600\\text{ km Quakes} + \\text{Arc Volcanoes} \\implies \\text{Subduction}",
      [
        ["ព្រំដែនផ្លាកបុកជ្រមុជចូលគ្នា (Convergent Subduction Zone)", "Convergent Subduction Zone"],
        ["ព្រំដែនញែកបាតសមុទ្រ (Divergent)", "Divergent mid-ocean ridge"],
        ["ព្រំដែនរអិលដេក (Transform)", "Transform fault"],
        ["កណ្តាលផ្លាកអឺរ៉ាស៊ីស្ថិរភាព", "Stable intraplate shelf"],
      ],
      "មានតែតំបន់ **ជ្រមុជផ្លាក (Subduction)** ប៉ុណ្ណោះដែលមានរញ្ជួយដីជ្រៅ (Wadati-Benioff zone ដល់ 600 km) រណ្តៅមហាសមុទ្រ និងភ្នំភ្លើងផ្ទុះខ្លាំង ។",
      "Only convergent subduction slabs sink deep enough for 600 km quakes alongside ocean trenches and explosive arcs.",
      "តំបន់ញែក និងរអិលដេកមានតែរញ្ជួយដីរាក់ ($< 70\\text{ km}$) ប៉ុណ្ណោះ!",
    ),
  ],

  // Unit 3: Global Environmental Issues & Brevet
  "les-g9-earth-01": [
    ex(
      "ex-g9e-01-1",
      "វិភាគអត្រាបាត់បង់ និងការស្តារស្រទាប់អូហ្សូនដោយពិធីសារម៉ុងត្រេអាល់",
      "Ozone Recovery & Montreal Protocol Impact",
      "នៅឆ្នាំ ១៩៧០–១៩៩៥ អូហ្សូនតំបន់ប៉ូលធ្លាក់ចុះខ្លាំងដោយ CFCs ប៉ុន្តែក្រោយឆ្នាំ ១៩៨៧ ពិភពលោកប្តូរមកប្រើសារធាតុត្រជាក់គ្មានក្លរ/ប្រូម ។ ហេតុអ្វីស្រទាប់អូហ្សូនចំណាយពេលដល់ ~២០៦០ ទើបជាសះស្បើយពេញ?",
      "Why does the stratospheric ozone layer take until ~2060 to recover fully even though CFCs were phased out after 1987?",
      "\\text{Cl}\\cdot + \\text{O}_3 \\to \\text{ClO} + \\text{O}_2\\ (\\text{Long atmospheric lifetime})",
      [
        [
          "ម៉ូលេគុល CFC រស់នៅក្នុងបរិយាកាសបាន ៥០–១០០ ឆ្នាំ ហើយអាតូម Cl ១ បំបែក O₃ រាប់ម៉ឺនម៉ូលេគុលម្តងហើយម្តងទៀត",
          "CFCs persist 50–100 years aloft, and each Cl radical catalytically destroys thousands of O₃ molecules",
        ],
        ["ព្រោះ CO₂ បង្កើតក្លរថ្មី", "CO₂ generates fresh chlorine"],
        ["ព្រោះត្រូប៉ូស្វ៊ែហាម O₃ កកើត", "Troposphere blocks sunlight"],
        ["ព្រោះម៉ាស៊ីនត្រជាក់ផលិតកាំរស្មី UV", "Air conditioners emit UV"],
      ],
      "CFC មានអាយុយូរក្នុងស្ត្រាតូស្វ៊ែ និងប្រតិកម្មបំបែក $\\text{O}_3$ ជាកាតាលីករដដែលៗ ទើបត្រូវការពេលច្រើនទសវត្សរ៍ដើម្បីស្តារឡើងវិញ ។",
      "Catalytic chlorine recycling and 50–100 year CFC residence time mean gradual multi-decade recovery.",
      "ពិធីសារម៉ុងត្រេអាល់គឺជាកិច្ចព្រមព្រៀងបរិស្ថានសកលជោគជ័យបំផុតក្នុងប្រវត្តិសាស្ត្រមនុស្ស!",
    ),
  ],
  "les-g9-earth-04": [
    ex(
      "ex-g9e-04-1",
      "គណនាការកាត់បន្ថយប្លាស្ទិកប្រើប្រាស់ប្រចាំឆ្នាំតាម 3R",
      "Quantifying Personal 3R Plastic Reduction",
      "សិស្សម្នាក់ធ្លាប់ប្រើថង់ប្លាស្ទិក ២ និងដបទឹកប្លាស្ទិក ១ ប្រចាំថ្ងៃ ។ បើគាត់ប្តូរមកប្រើ **ដបទឹកផ្ទាល់ខ្លួន និងថង់ក្រណាត់ (Reuse/Reduce)** រយៈពេល ១ ឆ្នាំ (365 ថ្ងៃ) តើគាត់កាត់បន្ថយសំរាមប្លាស្ទិកប៉ុន្មានមុខ?",
      "A student replaces 2 daily disposable plastic bags and 1 plastic bottle with reusable cloth bag & flask for 365 days. How many plastic items are avoided?",
      "N_{\\text{saved}} = (2 + 1) \\times 365",
      [
        ["១,០៩៥ មុខក្នុង ១ ឆ្នាំ (ជាង ១ លានមុខសម្រាប់សិស្ស ១,០០០ នាក់!)", "1,095 plastic items/year (>1 million items for 1,000 students!)"],
        ["៣៦៥ មុខ", "365 items"],
        ["៧៣០ មុខ", "730 items"],
        ["១០៩ មុខ", "109 items"],
      ],
      "៣ មុខ/ថ្ងៃ $\\times 365 = 1\\,095$ មុខ/ឆ្នាំ ។ សាលារៀន 1,000 នាក់កាត់បន្ថយបានជាង ១ លានសំណល់ប្លាស្ទិករៀងរាល់ឆ្នាំ!",
      "3 items/day × 365 days = 1,095 single-use items avoided per student annually.",
      "ទម្លាប់តូចប្រចាំថ្ងៃ (Reuse) បង្កើតផលប៉ះពាល់បរិស្ថានដ៏ធំធេង!",
    ),
  ],
  "les-g9-earth-05": [
    ex(
      "ex-g9e-05-1",
      "គណនាថាមពលពន្លឺជះចេញតាមអាល់បេដូភពផែនដី",
      "Planetary Albedo Reflected Energy Drill",
      "ថាមពលព្រះអាទិត្យចូលលើបរិយាកាសផែនដីមធ្យម $340\\text{ W/m}^2$ ។ បើអាល់បេដូមធ្យមផែនដីស្មើ $0.30$ (៣០%) គណនាថាមពលដែល **ជះត្រឡប់** និងថាមពល **ស្រូបចូលផែនដី**៖",
      "Average solar irradiance entering Earth's atmosphere is 340 W/m². With planetary albedo = 0.30 (30%), find reflected vs. absorbed power:",
      "E_{\\text{reflected}} = 0.30 \\cdot E_{\\text{in}},\\ E_{\\text{absorbed}} = 0.70 \\cdot E_{\\text{in}}",
      [
        ["ជះត្រឡប់ 102 W/m² | ស្រូបចូល 238 W/m²", "Reflected 102 W/m² | Absorbed 238 W/m²"],
        ["ជះត្រឡប់ 238 W/m² | ស្រូបចូល 102 W/m²", "Reflected 238 W/m² | Absorbed 102 W/m²"],
        ["ជះត្រឡប់ 30 W/m² | ស្រូបចូល 310 W/m²", "Reflected 30 W/m² | Absorbed 310 W/m²"],
        ["ទាំងអស់ស្រូបចូល 340 W/m²", "340 W/m² absorbed completely"],
      ],
      "ជះត្រឡប់ $= 340 \\times 0.30 = 102\\text{ W/m}^2$; ស្រូបចូលប្រព័ន្ធផែនដី $= 340 - 102 = 238\\text{ W/m}^2$ ។",
      "Reflected = 340 × 0.30 = 102 W/m²; absorbed = 340 × 0.70 = 238 W/m².",
      "បើអាល់បេដូចុះពី 0.30 មក 0.28 ដោយការរលាយទឹកកក ផែនដីស្រូបកម្តៅបន្ថែមជិត $7\\text{ W/m}^2$!",
    ),
  ],
  "les-g9-earth-u3-exam": [
    ex(
      "ex-g9e-u3-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ ផែនដីវិទ្យាឌីប្លូមសំយោគ",
      "Grade 9 Brevet Final Earth Science Capstone",
      "វិភាគសេណារីយ៉ូរួម៖ (១) កើន $\\text{CO}_2$ បន្ថយអាល់បេដូទឹកកក → ឡើងនីវ៉ូទឹកសមុទ្រ; (២) លុបព្រៃលិចទឹកទន្លេសាប; (៣) បង្ហូរជីនីត្រាត-ផូស្វាតចូលបឹង ។ ជ្រើសសេចក្តីពណ៌នាត្រឹមត្រូវបំផុត៖",
      "Synthesize 3 stressors: (1) Rising CO₂ lowering polar ice albedo, (2) Clearing Tonle Sap flooded forest, (3) Excess N/P runoff. Choose correct chain:",
      "\\text{Atmosphere} \\leftrightarrow \\text{Hydrosphere} \\leftrightarrow \\text{Biosphere}",
      [
        [
          "(១) ជំរុញកើនកម្ដៅ-ទឹកប្រៃចូលឆ្នេរ | (២) បង្កើនជំនន់-ថយជម្រកត្រី | (៣) បង្កអឺត្រូហ្វីកាស្យុងបាត់ O₂",
          "(1) Amplifies warming & coastal salinity | (2) Raises flood risk & cuts fish habitat | (3) Drives hypoxic eutrophication",
        ],
        [
          "សកម្មភាពទាំង ៣ ជួយបង្កើនត្រីទឹកសាប",
          "All three enrich inland fisheries",
        ],
        [
          "អឺត្រូហ្វីកាស្យុងបង្កើតអូហ្សូន O₃",
          "Eutrophication heals stratospheric ozone",
        ],
        [
          "ការរលាយទឹកកកបង្កើនអាល់បេដូដល់ 95%",
          "Melting ice raises ocean albedo to 95%",
        ],
      ],
      "ផែនដីជាប្រព័ន្ធតភ្ជាប់គ្នា (Earth Systems): បរិយាកាស (CO₂/Albedo) ↔ ជលសាស្ត្រ (ទន្លេសាប/អឺត្រូហ្វីកាស្យុង) ↔ ជីវមណ្ឌល (ជម្រកត្រី-មនុស្ស) ។",
      "Atmosphere, hydrosphere, geosphere, and biosphere interlock—protecting forests, waters, and climate requires holistic management.",
      "ប្រើទស្សនវិស័យ **ប្រព័ន្ធផែនដីតភ្ជាប់គ្នា** ដើម្បីដោះស្រាយសំណួរសំយោគឌីប្លូម!",
    ),
  ],
};

export function getG9EarthInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G9_EARTH_EXERCISES[lessonId];
}
