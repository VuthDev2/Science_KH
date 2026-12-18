import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_EARTH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-earth-01": chk(
    "g12e01-chk",
    "កាឡាក់ស៊ីមួយមានចម្ងាយ d = 100 Mpc ពីផែនដី។ បើតម្លៃថេរហាបល H₀ = 70 (km/s)/Mpc គណនាល្បឿនរំកិលចេញ v របស់កាឡាក់ស៊ីនេះ៖",
    "A galaxy is at distance d = 100 Mpc. Given Hubble constant H0 = 70 km/s/Mpc, compute its recessional velocity v:",
    [
      ["v = 7,000 km/s", "v = 7,000 km/s"],
      ["v = 700 km/s", "v = 700 km/s"],
      ["v = 14,000 km/s", "v = 14,000 km/s"],
      ["v = 3,500 km/s", "v = 3,500 km/s"],
    ],
    "រូបមន្ត Hubble៖ v = H₀ · d = 70 × 100 = 7,000 km/s!",
    "v = H0 * d = 70 * 100 = 7,000 km/s."
  ),
  "les-g12-earth-02": chk(
    "g12e02-chk",
    "បើដីល្បាប់ធម្មជាតិនាំដោយទន្លេមេគង្គមាន 150 លានតោន/ឆ្នាំ ហើយទំនប់ខាងលើទប់ដីល្បាប់បាន 50% តើដីល្បាប់ប៉ុន្មានលានតោននៅតែហូរមកដល់កម្ពុជា?",
    "If the natural Mekong sediment load is 150 million tons/year and upstream dams trap 50%, how much sediment reaches Cambodia?",
    [
      ["75 លានតោន/ឆ្នាំ (75 million tons)", "75 million tons/year"],
      ["50 លានតោន/ឆ្នាំ", "50 million tons/year"],
      ["100 លានតោន/ឆ្នាំ", "100 million tons/year"],
      ["30 លានតោន/ឆ្នាំ", "30 million tons/year"],
    ],
    "ដីល្បាប់នៅសល់ = 150 × (1 - 0.50) = 75 លានតោន/ឆ្នាំ!",
    "Remaining sediment = 150 * (1 - 0.50) = 75 million tons/year."
  ),
  "les-g12-earth-03": chk(
    "g12e03-chk",
    "តើយុទ្ធសាស្ត្ររយៈពេលវែងអព្យាក្រឹតភាពកាបូន (LTS-NEUTRAL) របស់កម្ពុជាមានគោលដៅសម្រេចឱ្យបាននូវការបំភាយសូន្យសុទ្ធ (Net-Zero) នៅឆ្នាំណា?",
    "By which milestone year does Cambodia's Long-Term Strategy for Carbon Neutrality (LTS-NEUTRAL) target net-zero emissions?",
    [
      ["ឆ្នាំ ២០៥០ (Year 2050)", "Year 2050"],
      ["ឆ្នាំ ២០៣០", "Year 2030"],
      ["ឆ្នាំ ២០៤០", "Year 2040"],
      ["ឆ្នាំ ២០៦០", "Year 2060"],
    ],
    "កម្ពុជាប្តេជ្ញាសម្រេចឱ្យបាននូវអព្យាក្រឹតភាពកាបូន (Net-Zero emissions) នៅត្រឹមឆ្នាំ ២០៥០!",
    "Cambodia's LTS-NEUTRAL targets net-zero carbon emissions by 2050."
  ),
  "les-g12-earth-04": chk(
    "g12e04-chk",
    "នៅកម្ពុជា តើប្រព័ន្ធផ្តល់សារសំឡេងព្រមានគ្រោះមហន្តរាយដោយស្វ័យប្រវត្តិតាមទូរស័ព្ទរបស់ NCDM មានឈ្មោះលេខកូដអ្វី?",
    "In Cambodia, what is the official service code of NCDM's automated voice early warning system?",
    [
      ["EWS 1294", "EWS 1294"],
      ["EWS 119", "EWS 119"],
      ["EWS 911", "EWS 911"],
      ["EWS 666", "EWS 666"],
    ],
    "ប្រព័ន្ធព្រមានទុកជាមុន EWS 1294 ដំណើរការដោយគណៈកម្មាធិការជាតិគ្រប់គ្រងគ្រោះមហន្តរាយ (NCDM) ដើម្បីបញ្ជូនសារព្រមានដល់ប្រជាពលរដ្ឋ!",
    "EWS 1294 is Cambodia's national IVR automated early flood warning system."
  ),
  "les-g12-earth-05": chk(
    "g12e05-chk",
    "កសិដ្ឋានសូឡាមួយមានអនុភាព P = 50 MW ទទួលបានពន្លឺថ្ងៃពេញលេញជាមធ្យម t = 5 ម៉ោង/ថ្ងៃ។ គណនាថាមពល E ផលិតបានក្នុងមួយថ្ងៃ៖",
    "A solar farm has capacity P = 50 MW and receives t = 5 peak sun hours/day. Calculate daily energy output E:",
    [
      ["250 MWh", "250 MWh"],
      ["200 MWh", "200 MWh"],
      ["500 MWh", "500 MWh"],
      ["100 MWh", "100 MWh"],
    ],
    "E = P · t = 50 MW × 5 h = 250 MWh ក្នុងមួយថ្ងៃ!",
    "E = P * t = 50 MW * 5 h = 250 MWh/day."
  ),
  "les-g12-earth-06": chk(
    "g12e06-chk",
    "ស្ថានីយមួយកត់ត្រា v_P = 8 km/s និង v_S = 4 km/s។ បើគម្លាតពេលមកដល់ Δt = 15 s តើចម្ងាយ d ទៅចំណុចកណ្តាលរញ្ជួយស្មើប៉ុន្មាន?",
    "A seismic station detects v_P = 8 km/s and v_S = 4 km/s. If lag Δt = 15 s, compute distance d to epicenter:",
    [
      ["120 km", "120 km"],
      ["60 km", "60 km"],
      ["180 km", "180 km"],
      ["240 km", "240 km"],
    ],
    "d = Δt · (v_P · v_S) / (v_P - v_S) = 15 · (32 / 4) = 15 · 8 = 120 km!",
    "d = Δt * (v_P * v_S) / (v_P - v_S) = 15 * 8 = 120 km."
  ),
  "les-g12-earth-07": chk(
    "g12e07-chk",
    "ភពតឿមួយវិលជុំវិញព្រះអាទិត្យដោយមានកន្លះអ័ក្សធំ a = 9 AU។ តាមច្បាប់ទី ៣ កែប្លែ (T² = a³) គណនាខួបវិលជុំ T គិតជាឆ្នាំ៖",
    "A dwarf planet orbits the Sun with semi-major axis a = 9 AU. Using Kepler's 3rd Law (T² = a³), compute period T in years:",
    [
      ["27 ឆ្នាំ (27 years)", "27 years"],
      ["9 ឆ្នាំ", "9 years"],
      ["81 ឆ្នាំ", "81 years"],
      ["18 ឆ្នាំ", "18 years"],
    ],
    "T = √(a³) = √(9³) = √(729) = 27 ឆ្នាំផែនដី!",
    "T = sqrt(9³) = sqrt(729) = 27 Earth years."
  ),
};

export const RAW_G12_EARTH_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-earth-01": [
    ex(
      "ex-g12-earth-01-1",
      "ការគណនាល្បឿនរំកិលកាឡាក់ស៊ី និងចម្ងាយតាមច្បាប់ហាបល",
      "Hubble's Law Cosmic Expansion Velocity Drill",
      "កាឡាក់ស៊ីមួយនៅចម្ងាយ d = 120 Mpc ពីយើង។ ដោយប្រើថេរហាបល H₀ = 70 (km/s)/Mpc គណនាល្បឿនរំកិលថយក្រោយ v នៃកាឡាក់ស៊ីនោះ៖",
      "A distant galaxy is observed at d = 120 Mpc. Using H0 = 70 (km/s)/Mpc, calculate its recessional velocity v:",
      "v = H_0 \\cdot d",
      [
        ["v = 8,400 km/s", "v = 8,400 km/s"],
        ["v = 7,200 km/s", "v = 7,200 km/s"],
        ["v = 9,600 km/s", "v = 9,600 km/s"],
        ["v = 4,200 km/s", "v = 4,200 km/s"],
      ],
      "អនុវត្តច្បាប់ Hubble៖ v = H₀ · d = 70 × 120 = 8,400 km/s។ កាឡាក់ស៊ីកំពុងរំកិលចាកចេញពីយើងក្នុងល្បឿន ៨,៤០០ គីឡូម៉ែត្រក្នុងមួយវិនាទី!",
      "Applying v = H0 * d = 70 km/s/Mpc * 120 Mpc = 8,400 km/s.",
      "គុណចម្ងាយជា Mpc ជាមួយថេរហាបល H₀!"
    ),
  ],
  "les-g12-earth-02": [
    ex(
      "ex-g12-earth-02-1",
      "ការគណនាកម្រិតទប់ស្កាត់ដីល្បាប់ និងផលប៉ះពាល់លើអាងទន្លេមេគង្គ",
      "Mekong Hydropower Reservoir Sediment Trapping Drill",
      "បរិមាណដីល្បាប់ធម្មជាតិគឺ 160 លានតោន/ឆ្នាំ។ បើទំនប់សន្សំដីល្បាប់ទប់បាន 55% តើបរិមាណដីល្បាប់ដែលត្រូវបាត់បង់មិនអាចហូរមកដល់កម្ពុជាមានប៉ុន្មានលានតោន?",
      "Natural sediment transport is 160 million tons/year. If cascade dams trap 55%, how many million tons of sediment are lost/trapped upstream?",
      "\\Delta S = S_0 \\cdot \\eta_{\\text{trap}}",
      [
        ["88 លានតោន/ឆ្នាំ (88 million tons/year)", "88 million tons/year"],
        ["72 លានតោន/ឆ្នាំ", "72 million tons/year"],
        ["96 លានតោន/ឆ្នាំ", "96 million tons/year"],
        ["60 លានតោន/ឆ្នាំ", "60 million tons/year"],
      ],
      "ដីល្បាប់ដែលត្រូវទប់ស្កាត់ = 160 × 0.55 = 88 លានតោន/ឆ្នាំ! (ដីល្បាប់នៅសល់ហូរមកដល់ = 160 - 88 = 72 លានតោន)។",
      "Trapped sediment = 160 * 0.55 = 88 million tons/year. Downstream deficit severely starves agriculture.",
      "ដីល្បាប់បាត់បង់ = បរិមាណសរុប × ភាគរយទប់ស្កាត់!"
    ),
  ],
  "les-g12-earth-03": [
    ex(
      "ex-g12-earth-03-1",
      "ការគណនាការកាត់បន្ថយឧស្ម័នកាបូនិចនៃគម្រោង REDD+ ព្រៃឈើ",
      "REDD+ Forest Carbon Sequestration & Credit Drill",
      "គម្រោង REDD+ មួយការពារផ្ទៃដីព្រៃឈើបាន 50,000 ha។ បើព្រៃមួយហិកតាស្រូបយក CO₂ បាន 12 tCO₂e/ha ក្នុងមួយឆ្នាំ គណនាបរិមាណស្រូបយកសរុបប្រចាំឆ្នាំ៖",
      "A REDD+ conservation project protects 50,000 ha of rainforest. If 1 ha sequesters 12 tCO2e/year, calculate total annual avoided emissions:",
      "E_{\\text{avoided}} = A \\cdot C_{\\text{rate}}",
      [
        ["600,000 tCO₂e/ឆ្នាំ", "600,000 tCO2e/year"],
        ["500,000 tCO₂e/ឆ្នាំ", "500,000 tCO2e/year"],
        ["300,000 tCO₂e/ឆ្នាំ", "300,000 tCO2e/year"],
        ["1,200,000 tCO₂e/ឆ្នាំ", "1,200,000 tCO2e/year"],
      ],
      "ការស្រូបយកសរុប = 50,000 ha × 12 tCO₂e/ha = 600,000 tCO₂e/ឆ្នាំ ដែលអាចបំប្លែងជាឥណទានកាបូនហិរញ្ញវត្ថុសម្រាប់ការពារធនធានធម្មជាតិ!",
      "Total sequestration = 50,000 ha * 12 tCO2e/ha/year = 600,000 tCO2e/year.",
      "គុណផ្ទៃដីព្រៃជាហិកតា នឹងអត្រាស្រូបយកប្រចាំឆ្នាំ!"
    ),
  ],
  "les-g12-earth-04": [
    ex(
      "ex-g12-earth-04-1",
      "ការគណនារយៈពេលផ្តល់ដំណឹងមុនទឹកជំនន់ (Flood Early Warning Lead Time)",
      "Hydrological Flood Wave Velocity & Lead Time Drill",
      "រលកទឹកជំនន់មួយកំពុងហូរតាមដងស្ទឹងក្នុងល្បឿន v = 4 km/h ឆ្ពោះទៅកាន់សហគមន៍មួយនៅចម្ងាយ d = 80 km។ គណនារយៈពេលដែលអាជ្ញាធរមានដើម្បីជម្លៀសប្រជាជន (Lead Time)៖",
      "A flash flood wave propagates downriver at v = 4 km/h toward a town d = 80 km away. Calculate warning lead time t:",
      "t = \\frac{d}{v}",
      [
        ["20 ម៉ោង (20 hours)", "20 hours"],
        ["15 ម៉ោង", "15 hours"],
        ["25 ម៉ោង", "25 hours"],
        ["10 ម៉ោង", "10 hours"],
      ],
      "រយៈពេលហូរ៖ t = d / v = 80 km / (4 km/h) = 20 ម៉ោង! នេះជារយៈពេលគ្រប់គ្រាន់សម្រាប់ប្រព័ន្ធ EWS 1294 ផ្ញើសារព្រមាន និងជម្លៀសប្រជាពលរដ្ឋទៅទីទួលសុវត្ថិភាព។",
      "Lead time t = d / v = 80 km / 4 km/h = 20 hours.",
      "t = ចម្ងាយ / ល្បឿនលំហូរទឹក!"
    ),
  ],
  "les-g12-earth-05": [
    ex(
      "ex-g12-earth-05-1",
      "ការគណនាថាមពលអគ្គិសនីប្រចាំឆ្នាំនៃកសិដ្ឋានសូឡា",
      "Solar PV Farm Annual Energy Output Drill",
      "កសិដ្ឋានសូឡាមួយមានអនុភាព P = 80 MW ដំណើរការជាមធ្យម 4.5 ម៉ោង/ថ្ងៃ។ គណនាថាមពលអគ្គិសនីប្រចាំឆ្នាំ E_annual (យក 1 ឆ្នាំ = 365 ថ្ងៃ)៖",
      "An 80 MW solar farm operates an average of 4.5 peak sun hours per day. Compute its annual energy generation E_annual (365 days):",
      "E_{\\text{annual}} = P \\cdot t_{\\text{daily}} \\cdot 365",
      [
        ["131,400 MWh/ឆ្នាំ (131.4 GWh)", "131,400 MWh/year (131.4 GWh)"],
        ["120,000 MWh/ឆ្នាំ", "120,000 MWh/year"],
        ["360,000 MWh/ឆ្នាំ", "360,000 MWh/year"],
        ["95,000 MWh/ឆ្នាំ", "95,000 MWh/year"],
      ],
      "ថាមពលប្រចាំថ្ងៃ៖ E_day = 80 MW × 4.5 h = 360 MWh/ថ្ងៃ។ ថាមពលប្រចាំឆ្នាំ៖ E_annual = 360 × 365 = 131,400 MWh = 131.4 GWh/ឆ្នាំ!",
      "E_daily = 80 * 4.5 = 360 MWh/day => E_annual = 360 * 365 = 131,400 MWh/year (131.4 GWh).",
      "គុណអនុភាព ជាមួយម៉ោងពន្លឺថ្ងៃ រួចគុណ ៣៦៥ ថ្ងៃ!"
    ),
  ],
  "les-g12-earth-06": [
    ex(
      "ex-g12-earth-06-1",
      "ការគណនាចម្ងាយចំណុចកណ្តាលរញ្ជួយដីតាមគម្លាតពេលរលក P និង S",
      "Seismic S-P Interval & Epicenter Distance Drill",
      "ស្ថានីយវាស់រញ្ជួយដីមួយកត់ត្រាល្បឿន v_P = 7.5 km/s និង v_S = 4.5 km/s។ បើរលក S មកដល់ក្រោយរលក P រយៈពេល Δt = 12 s គណនាចម្ងាយ d ទៅចំណុចកណ្តាលរញ្ជួយដី៖",
      "A seismograph records v_P = 7.5 km/s and v_S = 4.5 km/s. If the S-P time lag is Δt = 12 s, calculate distance d to the epicenter:",
      "d = \\Delta t \\cdot \\frac{v_P \\cdot v_S}{v_P - v_S}",
      [
        ["135 km", "135 km"],
        ["90 km", "90 km"],
        ["150 km", "150 km"],
        ["180 km", "180 km"],
      ],
      "d = 12 × (7.5 × 4.5) / (7.5 - 4.5) = 12 × 33.75 / 3 = 12 × 11.25 = 135 km!",
      "d = Δt * (v_P * v_S) / (v_P - v_S) = 12 * (33.75 / 3.0) = 12 * 11.25 = 135 km.",
      "d = Δt · (v_P · v_S) / (v_P - v_S)!"
    ),
  ],
  "les-g12-earth-07": [
    ex(
      "ex-g12-earth-07-1",
      "ការគណនាចម្ងាយគន្លងភពតាមច្បាប់ទី ៣ របស់កែប្លែ",
      "Kepler's Third Law Orbital Distance Drill",
      "ភពមួយវិលជុំវិញព្រះអាទិត្យដោយមានខួប T = 64 ឆ្នាំផែនដី។ ដោយប្រើច្បាប់ទី ៣ កែប្លែ (T² = a³) គណនាកន្លះអ័ក្សធំ a នៃគន្លងភពនោះគិតជា AU៖",
      "A planet orbits the Sun with period T = 64 Earth years. Using Kepler's Third Law (T² = a³), calculate its semi-major axis a in AU:",
      "a = \\sqrt[3]{T^2}",
      [
        ["a = 16 AU", "a = 16 AU"],
        ["a = 8 AU", "a = 8 AU"],
        ["a = 32 AU", "a = 32 AU"],
        ["a = 64 AU", "a = 64 AU"],
      ],
      "តាម T² = a³ នាំឱ្យ a³ = 64² = 4096 => a = ³√4096 = 16 AU (ឬ (64)^(2/3) = (4³)^(2/3) = 4² = 16 AU)!",
      "From T² = a³: a = (T²)^(1/3) = (64²)^(1/3) = (4096)^(1/3) = 16 AU.",
      "a = (T²)^(1/3) = (4³)^(2/3) = 4² = 16 AU!"
    ),
  ],
};

export function getG12EarthInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G12_EARTH_EXERCISES[lessonId];
}
