import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G10_EARTH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g10-earth-01": chk(
    "g10e01-chk",
    "ហេតុអ្វីបន្ទះមហាសមុទ្របាសាល់មុជចូលក្រោមបន្ទះទ្វីបក្រានីតនៅតំបន់ Subduction?",
    "Why does oceanic basalt subduct beneath continental granite at convergent margins?",
    [
      ["ព្រោះបន្ទះមហាសមុទ្រមានដង់ស៊ីតេធ្ងន់ជាង (~3.0 vs ~2.7 g/cm³)", "Oceanic basalt is denser (~3.0 vs ~2.7 g/cm³)"],
      ["ព្រោះបន្ទះមហាសមុទ្រក្រាស់ជាង ១០ ដង", "Oceanic crust is 10x thicker"],
      ["ព្រោះបន្ទះទ្វីបរលាយមុន", "Continents melt first"],
      ["ព្រោះកម្លាំងខ្យល់សមុទ្ររុញចុះ", "Ocean winds push it"],
    ],
    "សំបកមហាសមុទ្រស្តើងប៉ុន្តែធ្ងន់ជាងសំបកទ្វីប ទើបលិចចុះអាវផែនដីដោយ Slab Pull។",
    "Denser oceanic lithosphere sinks beneath buoyant continental granite."
  ),
  "les-g10-earth-02": chk(
    "g10e02-chk",
    "កម្លាំងប្រភេទណាបង្កើត «កំហុសធម្មតា (Normal Fault)» និងផ្នត់ «អង់ទីគ្លីណាល់ (Anticline)» រៀងគ្នា?",
    "Which stresses produce a Normal Fault and an Anticline Fold respectively?",
    [
      ["កម្លាំងទាញញែក (Tension → Normal) និង កម្លាំងសង្កត់យឺត (Compression → Anticline)", "Tension (Normal Fault) and Compression (Anticline Fold)"],
      ["កម្លាំងសង្កត់ → Normal និង ទាញញែក → Anticline", "Compression → Normal; Tension → Anticline"],
      ["កាត់ផ្ដេក (Shear) សម្រាប់ទាំងពីរ", "Shear for both"],
      ["សំណឹកទឹកភ្លៀងសម្រាប់ទាំងពីរ", "Rainwater erosion for both"],
    ],
    "Tension ទាញពង្រីកបង្កើត Normal Fault; Compression សង្កត់ពត់ស្រទាប់ជា Anticline/Syncline។",
    "Extension drops the hanging wall (normal fault); compression arches strata (anticline)."
  ),
  "les-g10-earth-06": chk(
    "g10e06-chk",
    "ហេតុអ្វីរលករញ្ជួយដី S-Wave បាត់ស្រមោលនៅមុំ 105°–180° ម្ខាងទៀតនៃផែនដី?",
    "Why do seismic S-waves create a complete shadow zone at 105°–180° opposite an earthquake?",
    [
      ["ស្នូលក្រៅផែនដីមានភាពរាវ ដែលរលកកាត់ទទឹង S-Wave មិនអាចឆ្លងកាត់បាន", "Earth's outer core is liquid, and transverse shear S-waves cannot propagate through liquids"],
      ["S-Wave ឈប់នៅជម្រៅ ១០ ម៉ែត្រ", "S-waves stop at 10 m depth"],
      ["ស្នូលផែនដីជាប្រហោងទទេ", "Earth's core is hollow"],
      ["រលក P បំផ្លាញរលក S", "P-waves destroy S-waves"],
    ],
    "អង្គធាតុរាវគ្មានកម្លាំងកាត់ (Shear) ទើបរារាំង S-Wave ផ្តល់ភស្តុតាងស្នូលក្រៅរាវ។",
    "Liquids lack shear rigidity, blocking S-waves while refracting P-waves."
  ),
  "les-g10-earth-u1-exam": chk(
    "g10eu1-chk",
    "រញ្ជួយដីកម្រិត M=7.0 បញ្ចេញថាមពលខ្លាំងជាងកម្រិត M=5.0 ប្រមាណប៉ុន្មានដង?",
    "Approximately how much more energy does an M 7.0 quake release than an M 5.0 quake?",
    [
      ["ប្រមាណ 1,000 ដង (31.6² ថាមពល; 100 ដងអំភ្លីទុត)", "~1,000x energy (31.6²) and 100x amplitude"],
      ["២ ដង", "2 times"],
      ["២០ ដង", "20 times"],
      ["៦៤ ដង", "64 times"],
    ],
    "ΔM = +2.0 លើមាត្រដ្ឋានឡូការីតរិចទ័រ ⇒ 10² = 100× អំភ្លីទុត និង 31.6² ≈ 1,000× ថាមពល។",
    "Each +1 magnitude adds 10x amplitude and ~31.6x energy; +2 scales energy by ~1,000x."
  ),
  "les-g10-earth-07": chk(
    "g10e07-chk",
    "ហេតុអ្វីថ្មក្រានីតមានគ្រាប់រ៉ែធំៗមើលឃើញច្បាស់ ខណៈថ្មបាសាល់មានសាច់ម៉ដ្ឋល្អិត?",
    "Why does granite grow large visible crystals while basalt stays fine-grained?",
    [
      ["ក្រានីតកកយឺតជ្រៅក្រោមដី (Intrusive) ឱ្យក្រាមរីកធំ; បាសាល់កកលឿនលើផ្ទៃដី (Extrusive)", "Granite cools slowly deep underground (intrusive); basalt cools rapidly at the surface (extrusive)"],
      ["បាសាល់កើតពីដីឥដ្ឋ", "Basalt comes from clay"],
      ["ក្រានីតជាថ្មកម្ទេចកំណ", "Granite is sedimentary"],
      ["បាសាល់មានអាយុចាស់ជាង", "Basalt is older"],
    ],
    "ល្បឿនកកត្រជាក់របស់ម៉ាក់ម៉ាកំណត់ទំហំគ្រាប់ក្រាម (កកយឺត = គ្រាប់ធំ, កកលឿន = គ្រាប់ល្អិត)។",
    "Cooling rate governs mineral crystal size in igneous rocks."
  ),
  "les-g10-earth-05": chk(
    "g10e05-chk",
    "ហេតុអ្វីមិនអាចប្រើកាបូន-១៤ (T½ = 5,730 ឆ្នាំ) វាស់អាយុឆ្អឹងដាយណូស័រ ៦៦ លានឆ្នាំបាន?",
    "Why cannot Carbon-14 (T½ = 5,730 yr) date a 66-million-year-old dinosaur fossil?",
    [
      ["ក្រោយ ~50,000 ឆ្នាំ កាបូន-១៤ រលាយអស់ស្ទើរតែសូន្យ — ត្រូវប្រើ K-40 ឬ U-238 លើស្រទាប់ផេះភ្នំភ្លើង", "Past ~50,000 years, virtually all C-14 has decayed — K-40 or U-238 must be used instead"],
      ["ដាយណូស័រគ្មានកាបូនទេ", "Dinosaurs lacked carbon"],
      ["T½ នៃ C-14 វែងពេក", "C-14 half-life is too long"],
      ["C-14 វាស់បានតែថ្មក្រានីត", "C-14 only dates granite"],
    ],
    "អាយុកាលដាច់ខាត >50,000 ឆ្នាំ ត្រូវប្រើអ៊ីសូតូបពាក់កណ្តាលជីវិតវែងដូច K-40 / U-238។",
    "Short 5,730-year half-life limits C-14 reliably to ~50,000 years."
  ),
  "les-g10-earth-05-p1": chk(
    "g10e05p1-chk",
    "សំណាកឈើបុរាណមួយសល់ 12.5% នៃ C-14 ដើម (T½ = 5,730 ឆ្នាំ)។ តើវាមានអាយុប៉ុន្មាន?",
    "Ancient wood retains 12.5% of original C-14 (T½ = 5,730 yr). How old is it?",
    [
      ["17,190 ឆ្នាំ (3 ពាក់កណ្តាលជីវិត: 1/2³ = 1/8)", "17,190 years (3 half-lives: 1/2³ = 1/8)"],
      ["5,730 ឆ្នាំ", "5,730 years"],
      ["11,460 ឆ្នាំ", "11,460 years"],
      ["22,920 ឆ្នាំ", "22,920 years"],
    ],
    "12.5% = 1/8 = (1/2)³ ⇒ 3 × 5,730 = 17,190 ឆ្នាំ។",
    "12.5% remaining parent equals 3 half-lives (3 × 5,730 = 17,190 yr)."
  ),
  "les-g10-earth-u2-exam": chk(
    "g10eu2-chk",
    "ហេតុអ្វីធនធានប្រេងកាតឈូងសមុទ្រកម្ពុជាតែងស្ថិតក្នុងថ្មភក់កម្ទេចកំណ មិនមែនក្នុងថ្មក្រានីត?",
    "Why do Gulf of Cambodia petroleum pools reside in sedimentary sandstone rather than igneous granite?",
    [
      ["ថ្មភក់មានប្រហោង (Porosity) ស្តុកប្រេង ឯកម្តៅម៉ាក់ម៉ាក្រានីតដុតបំផ្លាញម៉ូលេគុលសរីរាង្គអស់", "Sandstone holds oil in pore spaces, whereas hot granite magma destroys organic hydrocarbons"],
      ["ថ្មក្រានីតទន់ពេក", "Granite is too soft"],
      ["ប្រេងកាតកើតពីក្រានីតរលាយ", "Oil comes from molten granite"],
      ["ថ្មភក់គ្មានប្រហោងទេ", "Sandstone has zero pores"],
    ],
    "ប្រេងកាតត្រូវការថ្មកម្ទេចកំណ (Source/Reservoir) + ដំបូលថ្មឥតជ្រាប (Caprock) + អន្ទាក់ Anticline/Fault។",
    "Porous sedimentary reservoirs and moderate temperatures preserve hydrocarbons."
  ),
  "les-g10-earth-03": chk(
    "g10e03-chk",
    "គ្រួសារមួយតាមមេគង្គមានអណ្តូងស្នប់ជាតិអាសេនិច 100 µg/L។ តើការដាំទឹកឱ្យពុះយូរអាចបរិភោគបានទេ?",
    "A Mekong well contains 100 µg/L arsenic. Does prolonged boiling make the water safe to drink?",
    [
      ["ទេ! ការដាំទឹកបង្កើនកំហាប់អាសេនិចកាន់តែខ្ពស់ ព្រោះទឹកហើរអស់តែលោហៈអាសេនិចនៅសល់", "NO — boiling evaporates pure water and concentrates non-volatile arsenic further"],
      ["បាន ព្រោះអាសេនិចហើរចេញតាមចំហាយ", "Yes — arsenic evaporates like steam"],
      ["បាន បើបន្ថែមអំបិល", "Yes — if salted"],
      ["អាសេនិចក្លាយជាវីតាមីនពេលពុះ", "Arsenic turns harmless when boiled"],
    ],
    "ដាំទឹកសម្លាប់តែបាក់តេរី! ទឹកមានអាសេនិចត្រូវប្រើតម្រងដែក-ខ្សាច់ ទឹកភ្លៀង ឬទឹកស្អាតទន្លេ។",
    "Boiling kills microbes only; non-volatile arsenic must be filtered out or avoided."
  ),
  "les-g10-earth-08": chk(
    "g10e08-chk",
    "នៅរដូវវស្សា និងរដូវប្រាំង តើទឹកទន្លេសាបហូរយ៉ាងដូចម្តេចនៅប្រសព្វចតុមុខ?",
    "How does the Tonle Sap River reverse direction between Cambodia's wet and dry seasons?",
    [
      ["រដូវវស្សា៖ មេគង្គឡើងខ្ពស់រុញទឹកចូលបឹងទន្លេសាប • រដូវប្រាំង៖ ទឹកបឹងហូរចេញមកមេគង្គវិញ", "Wet season: high Mekong pushes water INTO the lake • Dry season: lake drains BACK to the Mekong"],
      ["ហូរចូលបឹងពេញ ១២ ខែ", "Flows into lake 12 months"],
      ["ហូរចេញទៅមេគង្គពេញ ១២ ខែ", "Drains out 12 months"],
      ["មិនដែលហូរឡើយ", "Never flows either way"],
    ],
    "ជម្រាលកម្ពស់ផ្ទៃទឹក (Hydraulic gradient) ប្តូរទិសដៅតាមជំនន់មេគង្គរាល់ឆ្នាំ!",
    "Reversing hydraulic elevation gradient switches flow direction every rainy/dry transition."
  ),
  "les-g10-earth-03-p1": chk(
    "g10e03p1-chk",
    "ដីណាដែលមានភាពផុយខ្ពស់ (~45%) ប៉ុន្តែមានភាពជ្រាបទឹកទាបបំផុត (ប្រើទប់បាតស្រះ)?",
    "Which soil material has high porosity (~45%) yet near-zero permeability (ideal for pond liners)?",
    [
      ["ដីឥដ្ឋ (Clay)", "Clay"],
      ["ក្រួសគ្រើម (Gravel)", "Coarse gravel"],
      ["ខ្សាច់ឆ្នេរសុទ្ធ (Beach sand)", "Pure beach sand"],
      ["ថ្មភក់ប្រេះបែក", "Fractured sandstone"],
    ],
    "ប្រហោងមីក្រូតូចល្អិតក្នុងដីឥដ្ឋស្ទះលំហូរទឹក (Aquitard) បើទោះជាវាផុយខ្ពស់ក៏ដោយ!",
    "Clay traps water tightly in disconnected micro-pores, yielding negligible permeability."
  ),
  "les-g10-earth-u3-exam": chk(
    "g10eu3-chk",
    "បង្គន់អនាម័យនៅតំបន់ជនបទគួរដាក់ចម្ងាយយ៉ាងតិចប៉ុន្មានម៉ែត្រ និងទីតាំងណាធៀបនឹងអណ្តូងទឹក?",
    "Where should a rural septic latrine be sited relative to a household drinking water well?",
    [
      ["យ៉ាងតិច ≥ 30 m និងនៅផ្នែកទួលទាប (Downgradient) ពីអណ្តូង", "At least >= 30 m away and DOWNSLOPE (downgradient) from the well"],
      ["ចម្ងាយ 2 m នៅទួលខាងលើ", "2 m upslope"],
      ["ជាប់ជញ្ជាំងអណ្តូង", "Right next to the well"],
      ["ចម្ងាយ 5 m ក្នុងខ្សាច់", "5 m in sand"],
    ],
    "ទឹកក្រោមដីហូរពីទួលខ្ពស់ទៅទាប — ≥30 m downgradient ការពារ E. coli ជ្រាបចូលអណ្តូង។",
    "30 m downgradient setback ensures bacteria filter out before reaching wells."
  ),
  "les-g10-earth-09": chk(
    "g10e09-chk",
    "ហេតុអ្វីព្យុះទីហ្វុងមិនអាចកកើតឡើងនៅចំខ្សែអេក្វាទ័រ (0°–5°)?",
    "Why do tropical typhoons practically NEVER form along the equator (0°–5°)?",
    [
      ["កម្លាំង Coriolis ស្មើសូន្យនៅអេក្វាទ័រ ធ្វើឱ្យខ្យល់មិនអាចបង្វិលកួចបាន", "Coriolis deflection drops to zero at the equator, preventing cyclonic spin"],
      ["ទឹកសមុទ្រអេក្វាទ័រកក", "Equatorial oceans are frozen"],
      ["គ្មានសម្ពាធទាបនៅអេក្វាទ័រ", "No low pressure occurs there"],
      ["អេក្វាទ័រគ្មានបរិយាកាស", "Zero atmosphere at the equator"],
    ],
    "ខ្យល់បក់ចូលសម្ពាធទាបនៅអេក្វាទ័រត្រង់ឥតបង្វិលកួច ទាល់តែឃ្លាត > 5° ទើប Coriolis បង្កើតព្យុះវិល!",
    "Coriolis deflection vanishes at latitude 0°, preventing storm rotation."
  ),
  "les-g10-earth-04": chk(
    "g10e04-chk",
    "ខ្យល់មូសុងណានាំទឹកភ្លៀង >80% មកកម្ពុជា និងឆ្នាំ El Niño ប៉ះពាល់ដូចម្តេច?",
    "Which monsoon brings >80% of Cambodia's rainfall, and how does El Niño alter it?",
    [
      ["មូសុងនិរតី (SW Monsoon) នាំភ្លៀង; El Niño ធ្វើឱ្យមូសុងយឺត រាំងស្ងួត និងក្តៅខ្លាំង", "Southwest Monsoon brings rain; El Niño delays onset, cutting rain & bringing drought heat"],
      ["មូសុងឦសាននាំភ្លៀង; El Niño នាំទឹកកក", "NE Monsoon brings rain; El Niño brings snow"],
      ["ទាំងពីរនាំភ្លៀងស្មើគ្នា", "Equal rains year-round"],
      ["El Niño បង្កើនភ្លៀងនៅអាស៊ីអាគ្នេយ៍ ២ ដង", "El Niño doubles SE Asian rain"],
    ],
    "SW Monsoon (ឧសភា–តុលា) = វស្សា; El Niño ផ្លាស់ទីពពកភ្លៀងទៅប៉ាស៊ីហ្វិកកណ្តាល នាំគ្រោះរាំងស្ងួតមកកម្ពុជា!",
    "SW monsoon delivers over 80% of annual rain; El Niño suppresses regional convection."
  ),
  "les-g10-earth-10": chk(
    "g10e10-chk",
    "បែងចែកឱ្យច្បាស់៖ ផលផ្ទះកញ្ចក់ (Greenhouse) vs ការរិចរិលស្រទាប់អូហ្សូន (Ozone Hole)!",
    "Distinguish precisely between the Greenhouse Effect and Stratospheric Ozone Depletion:",
    [
      ["ផ្ទះកញ្ចក់ = CO₂/CH₄ ស្ទាក់កាំរស្មីអ៊ីនហ្វ្រារ៉េដ (IR); អូហ្សូន = CFCs បំផ្លាញ O₃ បង្កើនកាំរស្មី UV", "Greenhouse = CO₂/CH₄ trap outgoing IR heat; Ozone depletion = CFCs reduce O₃ increasing UV"],
      ["រន្ធអូហ្សូនជាមូលហេតុចម្បងនៃ Global Warming", "Ozone hole is the main driver of global warming"],
      ["ទាំងពីរបណ្តាលពីឧស្ម័នអុកស៊ីសែន", "Both caused by oxygen gas"],
      ["អូហ្សូនការពារកាំរស្មី IR", "Ozone blocks IR only"],
    ],
    "អូហ្សូន = ការពារ UV (Stratosphere); ផ្ទះកញ្ចក់ = ស្ទាក់កម្តៅ IR (Troposphere)!",
    "Separate outgoing longwave IR heat trapping from incoming shortwave UV filtration."
  ),
  "les-g10-earth-u4-exam": chk(
    "g10eu4-chk",
    "គម្រោងសាងសង់ទំនប់ការពារឆ្នេរ/ពូជស្រូវធន់រាំងស្ងួត vs រោងចក្រថាមពលព្រះអាទិត្យ ចាត់ថ្នាក់យ៉ាងណា?",
    "Classify drought-tolerant rice breeding vs utility solar farms under climate strategy:",
    [
      ["ពូជស្រូវធន់/ទំនប់ = Adaptation (បន្ស៊ាំ) • ថាមពលព្រះអាទិត្យ = Mitigation (កាត់បន្ថយឧស្ម័ន)", "Drought rice/seawalls = Adaptation • Solar power = Mitigation"],
      ["ទាំងពីរជា Mitigation", "Both are Mitigation"],
      ["ថាមពលព្រះអាទិត្យ = Adaptation", "Solar = Adaptation"],
      ["ទាំងពីរជាការដុតធ្យូងថ្ម", "Both increase fossil emissions"],
    ],
    "Mitigation កាត់បន្ថយឧស្ម័នបង្កហេតុ (CO₂/CH₄); Adaptation ជួយប្រជាជនសម្របខ្លួនទប់ផលប៉ះពាល់!",
    "Mitigation lowers emissions; adaptation prepares farms and infrastructure for climate shifts."
  ),
};

const RAW_G10_EARTH_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g10-earth-01": [
    ex(
      "ex-g10-earth-01-1",
      "គណនាចលនាបន្ទះតិចតូនិចរយៈពេលលានឆ្នាំ",
      "Plate Tectonic Displacement Drill",
      "បន្ទះឥណ្ឌា-អូស្ត្រាលីរំកិលទៅទិសឦសានក្នុងល្បឿន $6.5\\text{ cm/ឆ្នាំ}$។ ក្នុង $4\\text{ លានឆ្នាំ}$, តើបន្ទះរំកិលបានប៉ុន្មានគីឡូម៉ែត្រ?",
      "The Indo-Australian plate moves at 6.5 cm/year. How many kilometers does it travel in 4 million years?",
      "d = v × t | 1 km = 10⁵ cm",
      [
        ["260 km (6.5 × 4 × 10⁶ cm ÷ 10⁵)", "260 km (6.5 × 4 × 10⁶ cm ÷ 10⁵)"],
        ["26 km", "26 km"],
        ["2,600 km", "2,600 km"],
        ["65 km", "65 km"],
      ],
      "$6.5\\text{ cm/ឆ្នាំ} \\times 4,000,000\\text{ ឆ្នាំ} = 26,000,000\\text{ cm} = 260\\text{ km}$។",
      "Multiply rate by 4×10⁶ yr and divide by 100,000 cm/km to obtain 260 km.",
      "បំប្លែង $1\\text{ km} = 100\\text{ m} \\times 1,000 = 10^5\\text{ cm}$ កុំឱ្យខុសខ្ទង់ ០!"
    ),
  ],
  "les-g10-earth-02": [
    ex(
      "ex-g10-earth-02-1",
      "វិនិច្ឆ័យផ្នត់អន្ទាក់ប្រេង និងប្រភេទកំហុស",
      "Anticline Trap & Fault Classification",
      "នៅឈូងសមុទ្រកម្ពុជា ខួងឃើញស្រទាប់ថ្មភក់ប៉ោងឡើងក្រោមដីឥដ្ឋឥតជ្រាប៖ ចំណុចកំពូលបំផុតមានឧស្ម័ន បន្ទាប់មកប្រេង និងទឹកប្រៃនៅខាងក្រោម។ ហេតុអ្វី?",
      "An offshore arch fold holds gas at the crest, oil in the middle, and brine below under clay caprock. Name the structure and density order:",
      "Anticline + Caprock | ρ(Gas) < ρ(Oil) < ρ(Water)",
      [
        ["ផ្នត់ **Anticline** រៀបតាមដង់ស៊ីតេ៖ ឧស្ម័នស្រាលលើគេ $\\rightarrow$ ប្រេងកណ្តាល $\\rightarrow$ ទឹកប្រៃធ្ងន់ក្រោម", "**Anticline** trap sorted by density: light gas atop oil atop dense saline water"],
        ["ផ្នត់ Syncline ព្រោះទឹកស្រាលជាងប្រេង", "Syncline trap because water floats on oil"],
        ["កំហុស Strike-Slip លើភ្នំ", "Surface strike-slip fault"],
        ["ដីក្រហមបាសាល់", "Volcanic basalt cone"],
      ],
      "ប្រេងមិនរលាយក្នុងទឹក និងមានដង់ស៊ីតេទាបជាងទឹកប្រៃ ទើបអណ្តែតប្រមូលផ្តុំនៅកំពូល Anticline!",
      "Buoyant hydrocarbons rise to the anticline crest beneath impermeable caprock.",
      "ក្នុងផ្នត់ Anticline ស្រទាប់ **ចាស់ជាងគេ** ស្ថិតនៅស្នូលកណ្តាល!"
    ),
  ],
  "les-g10-earth-06": [
    ex(
      "ex-g10-earth-06-1",
      "គណនាប្រៀបធៀបមាត្រដ្ឋានរិចទ័រ",
      "Richter Magnitude Amplitude & Energy",
      "រញ្ជួយដី A ($M=7.2$) ធៀបនឹង B ($M=5.2$)៖ គណនាផលធៀប **អំភ្លីទុត** និង **ថាមពល** រវាង A និង B៖",
      "Compare Earthquake A (M = 7.2) with Earthquake B (M = 5.2) in wave amplitude and released energy:",
      "ΔM = 2.0 | Amp = 10^ΔM | E ≈ 31.6^ΔM",
      [
        ["អំភ្លីទុតធំជាង 100 ដង និងថាមពលខ្លាំងជាង ~1,000 ដង", "100x wave amplitude and ~1,000x released energy"],
        ["អំភ្លីទុត 2 ដង និងថាមពល 10 ដង", "2x amplitude and 10x energy"],
        ["អំភ្លីទុត 10 ដង និងថាមពល 32 ដង", "10x amplitude and 32x energy"],
        ["អំភ្លីទុត 1,000 ដង និងថាមពល 100 ដង", "1,000x amplitude and 100x energy"],
      ],
      "$\\Delta M = 7.2 - 5.2 = 2.0 \\implies 10^2 = 100\\times$ អំភ្លីទុត, $(31.6)^2 \\approx 1,000\\times$ ថាមពល!",
      "ΔM = 2 steps equals 10² = 100x amplitude and 31.6² ≈ 1,000x energy.",
      "ចាំគូ៖ $\\Delta M = 1 \\rightarrow (10\\times, 32\\times)$; $\\Delta M = 2 \\rightarrow (100\\times, 1,000\\times)$!"
    ),
  ],
  "les-g10-earth-u1-exam": [
    ex(
      "ex-g10-earth-u1-1",
      "សំយោគជំពូក ១ ៖ ព្រំដែនបន្ទះ កម្លាំង និងរញ្ជួយដី",
      "Unit 1 Plate Mechanics Synthesis",
      "នៅអាងក្រាប៊ែនសមុទ្រក្រហម បន្ទះឃ្លាតចេញពីគ្នាបង្កើតកំហុសធម្មតា (Normal Fault)។ ហេតុអ្វីមិនមានភ្នំហិម៉ាឡៃនៅទីនោះ?",
      "Along the Red Sea rift, diverging plates produce normal faults. Why do no Himalayan mountains rise there?",
      "Tension = ទាញញែកបើកសមុទ្រថ្មី | Compression = រុញលើកជួរភ្នំ",
      [
        ["ព្រោះព្រំដែនឃ្លាតគ្នាប្រើ **កម្លាំងទាញញែក (Tension)** បើកអាងស្រុតចុះ មិនមែនកម្លាំងសង្កត់ទ្វីបបុកគ្នាទេ", "Divergence exerts tensional stretching that opens rift valleys, whereas compression builds fold-thrust belts"],
        ["ព្រោះបន្ទះអាហ្វ្រិកគ្មានក្រានីត", "Africa has no granite"],
        ["ព្រោះរលក S បំបែកភ្នំ", "S-waves dissolve mountains"],
        ["ព្រោះទំនាញកើនទ្វេដង", "Gravity doubled"],
      ],
      "ប្រភេទព្រំដែន និងកម្លាំងមេកានិចកំណត់ថាតើសំបកដីនឹងស្រុតចុះ (Rift) ឬងើបឡើង (Orogeny)។",
      "Tensional rifts thin crust downward; compressional collision thickens crust upward.",
      "ភ្ជាប់ **កម្លាំង + កំហុស + លក្ខណៈដី** ឱ្យត្រូវគ្នាជានិច្ច!"
    ),
  ],
  "les-g10-earth-07": [
    ex(
      "ex-g10-earth-07-1",
      "វិភាគមាត្រដ្ឋាន Mohs និងសាច់ថ្មកម្ពុជា",
      "Mohs Hardness & Rock ID Lab",
      "សិស្សម្នាក់សាកល្បងរ៉ែ A៖ ក្រចកដៃ ($2.5$) កោសមិនឆ្កូត, កាក់ស្ពាន់ ($3.5$) កោសមិនឆ្កូត, កញ្ចក់ ($5.5$) ត្រូវរ៉ែ A កោសដាច់, តែត្បូងកណ្តៀងប៉ៃលិន ($9$) កោសលើ A ដាច់។ តើរ៉ែ A ទំនងជាអ្វី?",
      "Mineral A scratches glass (5.5) easily, yet Pailin sapphire (9) scratches Mineral A. Identify Mineral A:",
      "5.5 < H < 9 → Quartz = 7!",
      [
        ["**ក្វាត (Quartz, Mohs = 7)**", "**Quartz (Mohs = 7)**"],
        ["តាល់ (Talc = 1)", "Talc (1)"],
        ["កាល់ស៊ីត (Calcite = 3)", "Calcite (3)"],
        ["ពេជ្រ (Diamond = 10)", "Diamond (10)"],
      ],
      "ភាពរឹងនៅចន្លោះ $5.5$ និង $9$ ជាលក្ខណៈសម្គាល់របស់ **ក្វាត ($H=7$)** ដែលជាគ្រាប់ស្នូលនៃថ្មភក់ភ្នំគូលែន។",
      "Hardness 7 lies strictly between glass (5.5) and corundum (9).",
      "Mohs 10 ធំបំផុត៖ រ៉ែលេខខ្ពស់កោសរ៉ែលេខទាបជាងដាច់!"
    ),
  ],
  "les-g10-earth-05": [
    ex(
      "ex-g10-earth-05-1",
      "គណនាអាយុផូស៊ីលដោយ C-14 ពីប្រភាគនៅសល់",
      "C-14 Fraction & Era Selection",
      "សំណល់ឆ្អឹងបុរាណពីល្អាងស្ពានមាន $^{14}\\text{C}$ នៅសល់ **$6.25\\%$** ($1/16$) នៃតម្លៃដើម ($T_{1/2}=5,730\\text{ ឆ្នាំ}$)។ គណនាអាយុកាលដាច់ខាត៖",
      "Bone charcoal retains 6.25% (1/16) of original C-14 (T½ = 5,730 yr). Calculate its absolute age:",
      "(1/2)^n = 1/16 → n = 4 | t = n × 5,730",
      [
        ["22,920 ឆ្នាំ (4 ពាក់កណ្តាលជីវិត × 5,730)", "22,920 years (4 half-lives × 5,730)"],
        ["5,730 ឆ្នាំ", "5,730 years"],
        ["11,460 ឆ្នាំ", "11,460 years"],
        ["17,190 ឆ្នាំ", "17,190 years"],
      ],
      "$6.25\\% = \\frac{1}{16} = \\left(\\frac{1}{2}\\right)^4 \\implies n=4 \\implies 4 \\times 5,730 = 22,920\\text{ ឆ្នាំ}$។",
      "1/16 equals 4 half-lives, giving 4 × 5,730 = 22,920 years.",
      "នៅក្រោម $50,000\\text{ ឆ្នាំ}$, $^{14}\\text{C}$ មានភាពជាក់លាក់ល្អបំផុត!"
    ),
  ],
  "les-g10-earth-05-p1": [
    ex(
      "ex-g10-earth-05-p1-1",
      "ដោះស្រាយលំហាត់សមាមាត្រ មេ:កូន (1:7)",
      "Parent-Daughter Ratio Half-Life Drill",
      "ថ្មភ្នំភ្លើងមួយមានអាតូមមេ $^{40}\\text{K}$ និងអាតូមកូន $^{40}\\text{Ar}$ ក្នុងសមាមាត្រ **$1 : 7$** ($T_{1/2} = 1.25\\text{ ពាន់លានឆ្នាំ}$)។ គណនាអាយុថ្ម៖",
      "Volcanic biotite holds K-40 to Ar-40 in a 1 : 7 ratio (T½ = 1.25 billion years). Determine the rock's age:",
      "N_parent / N_total = 1 / (1 + 7) = 1/8 = (1/2)³",
      [
        ["3.75 ពាន់លានឆ្នាំ (n = 3 ដង × 1.25)", "3.75 billion years (n = 3 half-lives)"],
        ["1.25 ពាន់លានឆ្នាំ", "1.25 billion years"],
        ["2.50 ពាន់លានឆ្នាំ", "2.50 billion years"],
        ["8.75 ពាន់លានឆ្នាំ", "8.75 billion years"],
      ],
      "បូក មេ + កូន = $1 + 7 = 8$ ផ្នែក; មេសល់ $1/8 = (1/2)^3 \\implies t = 3 \\times 1.25 = 3.75\\text{ ពាន់លានឆ្នាំ}$!",
      "1/(1+7) = 1/8 = (1/2)³ yields 3 × 1.25 = 3.75 Ga.",
      "កុំយកលេខ $7$ ទៅគុណផ្ទាល់ — បូក $1+7=8$ សិនដើម្បីរកស្វ័យគុណ $(1/2)^n$!"
    ),
  ],
  "les-g10-earth-u2-exam": [
    ex(
      "ex-g10-earth-u2-1",
      "សំយោគជំពូក ២ ៖ កំណត់អាយុស្រទាប់ដោយផេះភ្នំភ្លើង",
      "Ash-Layer Stratigraphic Bracketing",
      "ស្រទាប់ថ្មកំបោរមានផូស៊ីលសត្វសមុទ្រ L ស្ថិតនៅ **ពីលើ** ផេះភ្នំភ្លើង A ($260\\text{ Ma}$), និងត្រូវកាត់ដោយសរសៃម៉ាក់ម៉ា B ($250\\text{ Ma}$)។ រកអាយុ L៖",
      "Fossiliferous limestone L overlies volcanic ash A (260 Ma) and is cross-cut by igneous dyke B (250 Ma). Bracket the age of L:",
      "L ថ្មីជាង A (Superposition) តែចាស់ជាង B (Cross-cutting)",
      [
        ["ចន្លោះ **250 ទៅ 260 លានឆ្នាំ** (យុគចុង Permian នៃ Paleozoic)", "Between **250 and 260 million years** (late Paleozoic Permian)"],
        ["ចាស់ជាង 260 លានឆ្នាំ", "Older than 260 Ma"],
        ["ថ្មីជាង 250 លានឆ្នាំ", "Younger than 250 Ma"],
        ["អាយុ 11,460 ឆ្នាំ", "11,460 years old"],
      ],
      "តាមច្បាប់ជាន់លើ L ថ្មីជាង 260 Ma ហើយតាមច្បាប់កាត់ឆ្លង L ត្រូវមានវត្តមានមុន B កាត់វានៅ 250 Ma!",
      "Superposition + Cross-cutting tightly bracket limestone L to 250–260 Ma.",
      "ថ្មកំបោរកំពត-បាត់ដំបងជាច្រើនកកើតក្នុងសម័យ Permian ចន្លោះ 250–299 លានឆ្នាំមុន!"
    ),
  ],
  "les-g10-earth-03": [
    ex(
      "ex-g10-earth-03-1",
      "វិនិច្ឆ័យសុវត្ថិភាពទឹកអណ្តូងតំបន់អាសេនិច",
      "Arsenic Treatment Triage",
      "អណ្តូង A មាន E. coli ប៉ុន្តែ $\\text{As}=3\\,\\mu\\text{g/L}$; អណ្តូង B គ្មាន E. coli ប៉ុន្តែ $\\text{As}=140\\,\\mu\\text{g/L}$ (ពណ៌ក្រហម)។ មួយណាអាច **ដាំពុះ** ផឹកបានដោយសុវត្ថិភាព?",
      "Well A has E. coli with As = 3 µg/L; Well B has zero E. coli yet As = 140 µg/L (red pump). Which can BOILING make safe?",
      "Boiling kills microbes; Boiling CONCENTRATES arsenic!",
      [
        ["**អណ្តូង A ប៉ុណ្ណោះ** (ដាំពុះសម្លាប់ E. coli ឯ As=3 < 10 សុវត្ថិភាព; ហាមដាំអណ្តូង B!)", "**Only Well A** (boiling kills E. coli while As=3 is safe; NEVER boil Well B)"],
        ["អណ្តូង B ប៉ុណ្ណោះ", "Only Well B"],
        ["ទាំងពីរផឹកបានក្រោយដាំពុះ", "Both once boiled"],
        ["ទាំងពីរមិនអាចដាំបានទេ", "Neither can be treated"],
      ],
      "កម្តៅ $100^\\circ\\text{C}$ សម្លាប់មេរោគជីវសាស្ត្រក្នុងអណ្តូង A តែមិនបំបាត់អាតូម $\\text{As}$ ក្នុងអណ្តូង B ទេ!",
      "Thermal sterilization fixes biological E. coli (Well A) but worsens toxic arsenic (Well B).",
      "ចាំក្បួនមាសជលសាស្ត្រមេគង្គ៖ ហាមដាំទឹកពណ៌ក្រហមមានជាតិអាសេនិចផឹក!"
    ),
  ],
  "les-g10-earth-08": [
    ex(
      "ex-g10-earth-08-1",
      "គណនាបរិមាណពង្រីកបឹងទន្លេសាបតាមរដូវ",
      "Tonle Sap Seasonal Expansion Ratio",
      "ផ្ទៃបឹងទន្លេសាបនៅរដូវប្រាំងប្រមាណ $2,500\\text{ km}^2$ និងឡើងដល់ $15,000\\text{ km}^2$ នៅកំពូលរដូវវស្សា។ តើវាពង្រីកប៉ុន្មានដង និងទិសដៅទឹកខែតុលាបែបណា?",
      "Tonle Sap expands from 2,500 km² (dry) to 15,000 km² (wet). Calculate expansion factor and October–November shift:",
      "15,000 ÷ 2,500 = 6× | Flow turns lake → Mekong",
      [
        ["ពង្រីក **6 ដង** — ចុងខែតុលា/វិច្ឆិកា មេគង្គស្រកធ្វើឱ្យទឹក **ប្តូរទិសហូរចេញពីបឹងទៅមេគង្គ**", "Expands **6x** — around Oct/Nov, falling Mekong levels reverse flow out of the lake to the sea"],
        ["ពង្រីក 2 ដង — ហូរចូលបឹងពេញរដូវប្រាំង", "2x — flows into lake all dry season"],
        ["ពង្រីក 100 ដង", "100x"],
        ["មិនប្រែប្រួលផ្ទៃបឹងទេ", "Zero area change"],
      ],
      "ភាពពង្រីក $6\\times$ ស្រូបយកទឹកជំនន់ធំពីមេគង្គ និងជំរុញទិន្នផលត្រីទឹកសាបឈានមុខគេលើពិភពលោក!",
      "A 6x wet-season swell buffers downstream floods and powers freshwater ecosystems.",
      "នៅពេលទឹកហូរចេញពីបឹង (តុលា–វិច្ឆិកា) ជាពិធីបុណ្យអុំទូកសម្តែងការដឹងគុណទឹក!"
    ),
  ],
  "les-g10-earth-03-p1": [
    ex(
      "ex-g10-earth-03-p1-1",
      "គណនា Porosity ដីខ្សាច់ពីបទពិសោធន៍កែវវាស់",
      "Bulk Soil Porosity Experiment Drill",
      "ដាក់ក្រួសស្ងួតពេញប្រអប់មាឌ $V_{\\text{total}} = 500\\text{ mL}$។ ចាក់ទឹកចូលបាន $190\\text{ mL}$ រហូតពេញស្មើមាត់។ គណនា Porosity ($n$)៖",
      "Dry gravel fills a 500 mL cylinder and holds 190 mL of water up to the rim. Compute its porosity n:",
      "n = (V_void / V_total) × 100%",
      [
        ["38% (190 ÷ 500 × 100%)", "38% (190 ÷ 500 × 100%)"],
        ["19%", "19%"],
        ["62%", "62%"],
        ["50%", "50%"],
      ],
      "$n = \\frac{190}{500} \\times 100\\% = 38\\%$ (ចំណែក $62\\%$ ជាមាឌគ្រាប់ថ្មរឹង)។",
      "190 mL / 500 mL = 0.38 = 38% pore space.",
      "Porosity + មាឌរឹង = $100\\%$ ជានិច្ច!"
    ),
  ],
  "les-g10-earth-u3-exam": [
    ex(
      "ex-g10-earth-u3-1",
      "សំយោគជំពូក ៣ ៖ ការពារឆ្នេរពី Saltwater Intrusion",
      "Coastal Aquifer & Mangrove Synthesis",
      "សណ្ឋាគារនៅកំពតជីកអណ្តូងបូមទឹកក្រោមដី $24\\text{ ម៉ោង}$ ចម្ងាយ $200\\text{ m}$ ពីឆ្នេរសមុទ្រ។ ក្រោយ ៦ ខែ អណ្តូងប្រែជា **ប្រៃ**។ ហេតុអ្វី?",
      "A resort 200 m from the Kampot coast pumps groundwater continuously for 6 months until wells turn salty. Why?",
      "Cone of Depression → ទាញទឹកប្រៃសមុទ្រជ្រាបចូល (Saltwater Intrusion)",
      [
        ["ការបូមលើសកម្រិតបង្កើត **Cone of Depression** បន្ថយសម្ពាធទឹកសាប ទាញ **ទឹកប្រៃសមុទ្រហូរជ្រាបចូលដីគោក**", "Overpumping lowers freshwater head via a cone of depression, pulling saline seawater inland"],
        ["ទឹកភ្លៀងមានជាតិអំបិល", "Rainwater carries sea salt"],
        ["ដីឥដ្ឋបញ្ចេញអំបិល", "Clay manufactures salt"],
        ["ខ្យល់មូសុងឦសានបង្កើតអំបិល", "NE monsoon blows sea crystals underground"],
      ],
      "សម្ពាធទឹកសាបទប់ទឹកប្រៃសមុទ្រតាមឆ្នេរ; ពេលបូមអស់ ទឹកប្រៃហូរជំនួសកន្លែងភ្លាម!",
      "Loss of freshwater hydraulic pressure permits brackish ocean intrusion.",
      "ការពារព្រៃកោងកាង + ស្តុកទឹកភ្លៀងលើដី កាត់បន្ថយការពឹងផ្អែកលើអណ្តូងឆ្នេរ!"
    ),
  ],
  "les-g10-earth-09": [
    ex(
      "ex-g10-earth-09-1",
      "គណនាសីតុណ្ហភាពឡើងភ្នំក្នុងស្រទាប់ Troposphere",
      "Tropospheric Lapse Rate Calculation",
      "ក្នុងស្រទាប់ Troposphere សីតុណ្ហភាពថយចុះប្រមាណ $6.5^\\circ\\text{C}$ រាល់កម្ពស់ $1\\text{ km}$។ នៅជើងភ្នំឱរ៉ាល់ ($0\\text{ km}$) មានសីតុណ្ហភាព $32^\\circ\\text{C}$ តើនៅកម្ពស់ជិតកំពូល $1.8\\text{ km}$ មានសីតុណ្ហភាពប៉ុន្មាន?",
      "Tropospheric air cools at ~6.5 °C per km of ascent. If Phnom Aural's base (0 km) is 32 °C, estimate the temperature at 1.8 km:",
      "T(h) = T₀ - (6.5 × h)",
      [
        ["20.3 °C (32 - 11.7)", "20.3 °C (32 - 11.7)"],
        ["43.7 °C", "43.7 °C"],
        ["12.0 °C", "12.0 °C"],
        ["30.2 °C", "30.2 °C"],
      ],
      "$32 - (6.5 \\times 1.8) = 32 - 11.7 = 20.3^\\circ\\text{C}$ — ទើបកំពូលភ្នំខ្ពស់ៗត្រជាក់ជាងវាលទំនាប!",
      "6.5 °C/km × 1.8 km = 11.7 °C cooling, leaving 20.3 °C.",
      "នៅស្រទាប់ Stratosphere បន្ទាប់ សីតុណ្ហភាពបែរជា **កើនឡើងវិញ** ដោយសារអូហ្សូនស្រូប UV!"
    ),
  ],
  "les-g10-earth-04": [
    ex(
      "ex-g10-earth-04-1",
      "អានឥទ្ធិពលជួរភ្នំក្រវាញ និងមូសុងកម្ពុជា",
      "Cardamom Orographic Monsoon Drill",
      "ភូមិ A (កោះកុង ខាងមុខជួរភ្នំក្រវាញទល់ខ្យល់ SW) vs ភូមិ B (កំពង់ស្ពឺ ខាងក្រោយភ្នំ)៖ ពន្យល់ពីភាពខុសគ្នានៃទឹកភ្លៀងប្រចាំឆ្នាំ៖",
      "Compare Village A (Koh Kong windward coast) vs Village B (Kampong Speu leeward interior) during the SW monsoon:",
      "Windward (កោះកុង) = ងើបឡើងភ្លៀងច្រើន | Leeward (កំពង់ស្ពឺ) = Rain Shadow",
      [
        ["ភូមិ A ទទួលភ្លៀងខ្លាំង (>3,000 mm) ពីខ្យល់សើមងើបឡើងប៉ះភ្នំ; ភូមិ B ស្ថិតក្នុង **Rain Shadow (~1,300 mm)**", "Village A receives heavy orographic rain (>3,000 mm); Village B sits in a drier leeward rain shadow (~1,300 mm)"],
        ["ភូមិ B មានភ្លៀងច្រើនជាងភូមិ A ៣ ដង", "Village B gets 3x more rain"],
        ["ទាំងពីរមានភ្លៀងស្មើគ្នា", "Identical rainfall"],
        ["កោះកុងស្ថិតក្នុងតំបន់ Rain Shadow", "Koh Kong lies in the rain shadow"],
      ],
      "ជួរភ្នំក្រវាញទប់ច្រោះសំណើមមូសុង SW មុនពេលខ្យល់ឆ្លងចូលតំបន់ទំនាបកណ្តាល។",
      "Rising windward air cools and drops heavy rain along Koh Kong's slopes.",
      "នោះជាមូលហេតុខេត្តកំពង់ស្ពឺត្រូវការប្រព័ន្ធស្រះស្តុកទឹក-ធារាសាស្ត្រច្រើនជាងខេត្តឆ្នេរ!"
    ),
  ],
  "les-g10-earth-10": [
    ex(
      "ex-g10-earth-10-1",
      "វិភាគ Ice-Albedo Positive Feedback & Sea-Level",
      "Albedo & Sea-Level Physics Drill",
      "ពិសោធន៍ ២ កែវទឹក៖ កែវ X ដាក់ **ទឹកកកអណ្តែត** ក្នុងទឹក; កែវ Y ដាក់ **ទឹកកកលើដុំថ្ម (លើដីគោក)** ផុតពីទឹក។ ពេលទឹកកករលាយអស់ តើកែវណាទឹកឡើងខ្ពស់?",
      "Two cups fill with water: Cup X holds floating ice cubes; Cup Y rests ice cubes on a 'rock continent' above the water. Which cup overflows when melted?",
      "Floating = Archimedes Equal Displacement | Land Ice = Adds New Volume",
      [
        ["**កែវ Y ប៉ុណ្ណោះ** កើនកម្ពស់ទឹក (ដូចទឹកកកលើដី Greenland); កែវ X ទឹកនៅកម្ពស់ដដែល", "**Only Cup Y** rises (analogous to Greenland land ice); Cup X stays unchanged"],
        ["កែវ X ឡើងខ្ពស់ កែវ Y នៅដដែល", "Cup X rises; Cup Y unchanged"],
        ["ទាំងពីរមិនឡើងទេ", "Neither changes"],
        ["ទឹកកករលាយបន្ថយកម្ពស់ទឹកពាក់កណ្តាល", "Melting halves water height"],
      ],
      "ទឹកកកលើដីទ្វីប (កែវ Y) + ការរីកមាឌដោយកម្តៅនៃទឹកសមុទ្រ បង្កើនកម្ពស់ទឹកសមុទ្រពិភពលោក!",
      "Melting land glaciers adds new water mass, whereas floating sea ice displaces its own liquid weight.",
      "នៅកម្ពុជា កំណើនកម្ពស់ទឹកសមុទ្រប៉ះពាល់តំបន់ឆ្នេរកំពត កែប កោះកុង និងដីសណ្តរ!"
    ),
  ],
  "les-g10-earth-u4-exam": [
    ex(
      "ex-g10-earth-u4-1",
      "សំយោគបញ្ចប់ថ្នាក់ទី ១០ ៖ អន្តរកម្មប្រព័ន្ធផែនដីទាំង ៤",
      "Grade 10 Earth Systems Capstone",
      "នៅក្នុងវដ្តបរិស្ថានកម្ពុជា តើសកម្មភាពណាបង្កើត **ប្រយោជន៍ត្រួតគ្នា (Co-Benefits)** ទាំងការការពារឆ្នេរ ការបន្ស៊ាំព្យុះ និងការកាត់បន្ថយឧស្ម័នផ្ទះកញ្ចក់?",
      "Which single coastal restoration strategy in Cambodia simultaneously buffers typhoon erosion, protects wells from salt, AND sequesters Blue Carbon?",
      "Mangrove Restoration = Erosion Shield + Salt Barrier + Carbon Sink",
      [
        ["**ការដាំ និងអភិរក្សព្រៃកោងកាង (Mangroves)** តាមឆ្នេរកោះកុង-កំពត-កែប", "**Restoring coastal mangrove ecosystems** across Koh Kong–Kampot–Kep"],
        ["ការបូមទឹកអណ្តូងឆ្នេរ $24/7$", "Pumping coastal wells 24/7"],
        ["ការកាប់ព្រៃឈើដាំដំណាំតែមួយមុខ", "Monoculture deforestation"],
        ["ការដាំទឹកអាសេនិចមេគង្គ", "Boiling Mekong arsenic water"],
      ],
      "ព្រៃកោងកាងទប់រលកព្យុះ បង្ការទឹកប្រៃ ជាជម្រកកូនត្រី-ក្តាម និងស្តុកកាបូន (Mitigation + Adaptation រួមគ្នា)!",
      "Mangroves unite coastal storm adaptation with high-density Blue Carbon mitigation.",
      "វិទ្យាសាស្ត្រផែនដីភ្ជាប់ភូគព្ភសាស្ត្រ ទឹក និងអាកាសធាតុដើម្បីអភិវឌ្ឍប្រកបដោយចីរភាព!"
    ),
  ],
};

export function getG10EarthInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G10_EARTH_EXERCISES[lessonId];
}
