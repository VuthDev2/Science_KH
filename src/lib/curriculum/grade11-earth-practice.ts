import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G11_EARTH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // =========================================================================
  // UNIT 1: OCEANOGRAPHY & GLOBAL CLIMATE CIRCULATION (2)
  // =========================================================================

  // Lesson 01: Thermohaline Circulation & Ocean Density Stratification
  "les-g11-earth-01": chk(
    "g11e01-chk",
    "តើកត្តារូបវន្តណាដែលធ្វើឱ្យទឹកសមុទ្រនៅតំបន់ប៉ូលខាងជើងមានដង់ស៊ីតេខ្ពស់បំផុត និងស្រុតចុះជ្រៅបង្កើតជា NADW?",
    "Which physical parameters make polar seawater exceptionally dense, triggering deep convection to form NADW?",
    [
      ["សីតុណ្ហភាពចុះត្រជាក់ខ្លាំង និងកម្រិតជាតិប្រៃខ្ពស់ដោយសារការកកទឹកកក", "Severe subpolar cooling and brine rejection during sea ice formation"],
      ["សីតុណ្ហភាពឡើងក្តៅ និងទឹកសាបហូរចូលច្រើន", "Warm surface heating and heavy freshwater runoff"],
      ["ពន្លឺព្រះអាទិត្យខ្លាំង និងល្បឿនខ្យល់ស្ងប់ស្ងាត់", "High solar insolation and calm atmospheric winds"],
      ["ទំនាញព្រះចន្ទខ្លាំងនៅតំបន់ប៉ូល", "Enhanced polar lunar gravitational pull"],
    ],
    "ទឹកត្រជាក់មានដង់ស៊ីតេខ្ពស់ ហើយនៅពេលទឹកកកសមុទ្រកក វាបញ្ចេញអំបិលចោល (Brine rejection) ធ្វើឱ្យទឹកជុំវិញប្រៃខ្លាំង នាំឱ្យទឹកស្រុតចុះជ្រៅបង្កើតជា NADW!",
    "Intense atmospheric cooling combined with brine rejection during ice freezing increases seawater density, driving deep convective sinking."
  ),

  // Lesson 02: ENSO: El Niño, La Niña & Ocean-Atmosphere Coupling
  "les-g11-earth-02": chk(
    "g11e02-chk",
    "ក្នុងដំណាក់កាលអែលនីញ៉ូ (El Niño) តើមានអ្វីកើតឡើងចំពោះខ្យល់ជំនួញ និងសីតុណ្ហភាពផ្ទៃទឹកសមុទ្រនៅប៉ាស៊ីហ្វិកខាងកើត?",
    "During an El Niño event, what occurs to the equatorial trade winds and eastern Pacific sea surface temperatures?",
    [
      ["ខ្យល់ជំនួញចុះខ្សោយ ហើយទឹកសមុទ្រប៉ាស៊ីហ្វិកខាងកើតឡើងកម្តៅខុសប្រក្រតី", "Trade winds weaken and eastern Pacific waters experience anomalous warming"],
      ["ខ្យល់ជំនួញបក់ខ្លាំងឡើង ហើយទឹកសមុទ្រចុះត្រជាក់ខ្លាំង", "Trade winds strengthen and surface waters cool dramatically"],
      ["ខ្យល់ជំនួញបក់ទៅទិសជើង ហើយសីតុណ្ហភាពនៅថេរ", "Trade winds veer northward with unchanged temperatures"],
      ["គ្មានការប្រែប្រួលខ្យល់ទេ មានតែព្យុះព្រិល", "No wind alteration occurs, only localized snowstorms"],
    ],
    "El Niño ត្រូវបានសម្គាល់ដោយការចុះខ្សោយនៃខ្យល់ជំនួញ ធ្វើឱ្យទឹកក្តៅរសាត់ទៅកើត នាំមកនូវគ្រោះរាំងស្ងួតនៅកម្ពុជា និងអាស៊ីអាគ្នេយ៍!",
    "El Niño features relaxed easterly trade winds, allowing the western Pacific warm pool to surge eastward toward South America."
  ),

  // =========================================================================
  // UNIT 2: METEOROLOGY, MONSOON DYNAMICS & ATMOSPHERIC HAZARDS (3)
  // =========================================================================

  // Lesson 07: Southeast Asian Monsoon Dynamics & Tonle Sap Hydrology
  "les-g11-earth-07": chk(
    "g11e07-chk",
    "តើមូលហេតុចម្បងអ្វីដែលធ្វើឱ្យទឹកទន្លេសាបហូរបញ្ច្រាសចូលបឹងទន្លេសាបនៅរដូវវស្សា?",
    "What is the primary hydrological mechanism causing the Tonle Sap River to reverse flow into the lake during the wet season?",
    [
      ["កម្ពស់ទឹកទន្លេមេគង្គហក់ឡើងខ្ពស់ជាងកម្ពស់ទឹកបឹងទន្លេសាបនៅចំណុចចតុមុខ", "Mekong River flood stage rises higher than the lake water level at Chaktomuk"],
      ["កម្លាំងខ្យល់មូសុងនិរតីរុញទឹកបឹងឱ្យហូរឡើងភ្នំ", "Southwest monsoon winds push lake water uphill"],
      ["ការបាក់ដីនៅមាត់ទន្លេបិទផ្លូវទឹកហូរ", "Riverbank landslides blocking the downstream drainage channel"],
      ["ជំនោរសមុទ្ររុញច្រានទឹកប្រៃចូលពេញបឹង", "Marine ocean tides flooding salt wedges into the lake"],
    ],
    "ទឹកជំនន់ទន្លេមេគង្គហក់ឡើងខ្ពស់ខ្លាំង ធ្វើឱ្យជម្រាលទឹកនៅចតុមុខខ្ពស់ជាងបឹង បណ្តាលឱ្យទឹកហូរបញ្ច្រាសចូលបឹងទន្លេសាប រីកផ្ទៃក្រឡាដល់ជាង ១៥,០០០ គ.ម²!",
    "When the Mekong River reaches peak flood stage at Chaktomuk, its hydraulic head exceeds the lake's stage, reversing flow northward."
  ),

  // Lesson 08: Tropical Cyclones, Typhoons & Atmospheric Thermodynamics
  "les-g11-earth-08": chk(
    "g11e08-chk",
    "តើហេតុអ្វីបានជាព្យុះស៊ីក្លូនត្រូពិចត្រូវការសីតុណ្ហភាពទឹកសមុទ្រយ៉ាងហោចណាស់ ២៦.៥ អង្សាសេ?",
    "Why do tropical cyclones strictly require sea surface temperatures of at least 26.5°C?",
    [
      ["ដើម្បីផ្គត់ផ្គង់ចំហាយទឹក និងកម្តៅទម្រាំ (Latent Heat) គ្រប់គ្រាន់សម្រាប់ម៉ាស៊ីនកម្តៅព្យុះ", "To provide continuous water vapor and latent heat of condensation powering the vortex"],
      ["ដើម្បីឱ្យទឹកសមុទ្រពុះបញ្ចេញឧស្ម័នអុកស៊ីសែន", "To boil seawater and generate oxygen plumes"],
      ["ដើម្បីរំលាយអំបិលទាំងអស់ក្នុងសមុទ្រ", "To dissolve all oceanic halite salts"],
      ["ដើម្បីកាត់បន្ថយកម្លាំងទំនាញផែនដី", "To reduce planetary gravitational acceleration"],
    ],
    "ទឹកសមុទ្រ $T \\ge 26.5^\\circ\\text{C}$ ផ្តល់ចំហាយទឹកឥតឈប់ឈរ។ ពេលកកកុញជាពពក វាបញ្ចេញកម្តៅទម្រាំ $L_v$ បង្កើតកម្លាំងបឺតខ្យល់ និងពង្រឹងព្យុះ!",
    "SSTs $\\ge 26.5^\\circ\\text{C}$ fuel massive moisture evaporation; subsequent latent heat release upon condensation drives the cyclone heat engine."
  ),

  // Lesson 06: Stratospheric Ozone & The Montreal Protocol
  "les-g11-earth-06": chk(
    "g11e06-chk",
    "តើសារធាតុគីមីណាដែលទទួលខុសត្រូវចម្បងក្នុងការបំផ្លាញស្រទាប់អូហ្សូនស្ត្រាតូស៊្វែរតាមយន្តការកាតាលីករ?",
    "Which chemical agents are primarily responsible for the catalytic destruction of stratospheric ozone?",
    [
      ["សារធាតុក្លរ៉ូភ្លុយអរ៉ូកាបូន (CFCs) ដែលបញ្ចេញរ៉ាឌីកាល់ក្លរ Cl•", "Chlorofluorocarbons (CFCs) releasing catalytic chlorine radicals Cl•"],
      ["ឧស្ម័នកាបូនិក (CO₂) ពីការដុតធ្យូងថ្ម", "Carbon dioxide (CO₂) from coal combustion"],
      ["ចំហាយទឹកធម្មជាតិពីមហាសមុទ្រ", "Natural water vapor evaporating from open oceans"],
      ["ឧស្ម័នអាសូត N₂ ក្នុងបរិយាកាស", "Inert atmospheric dinitrogen gas N₂"],
    ],
    "CFCs ត្រូវពន្លឺ UV បំបែកបញ្ចេញរ៉ាឌីកាល់ក្លរ $Cl^\\bullet$ ដែលអាចបំផ្លាញម៉ូលេគុលអូហ្សូនរហូតដល់ ១០០,០០០ ម៉ូលេគុលក្នុងមួយអាតូមក្លរ!",
    "Photolyzed CFCs yield active chlorine radicals ($Cl^\\bullet$) that catalytically destroy up to 100,000 ozone molecules per radical."
  ),

  // =========================================================================
  // UNIT 3: BIOGEOCHEMICAL CYCLES & GLOBAL CLIMATE CHANGE (3)
  // =========================================================================

  // Lesson 03: Biogeochemical Cycles: Carbon & Nitrogen
  "les-g11-earth-03": chk(
    "g11e03-chk",
    "តើដំណើរការបាក់តេរីណាដែលបំប្លែងអ៊ីយ៉ុងនីត្រាត (NO₃⁻) ត្រឡប់ទៅជាឧស្ម័ន N₂ បញ្ចេញទៅបរិយាកាសវិញ?",
    "Which bacterial metabolic pathway reduces nitrate ions (NO₃⁻) back into atmospheric N₂ gas?",
    [
      ["ដឺនីត្រាតកម្ម (Denitrification) ក្នុងលក្ខខណ្ឌខ្វះអុកស៊ីសែន", "Denitrification under anaerobic environmental conditions"],
      ["ការចាប់យកអាសូត (Nitrogen fixation) ដោយ Rhizobium", "Nitrogen fixation by symbiotic Rhizobium"],
      ["នីត្រាតកម្ម (Nitrification) ដោយ Nitrosomonas", "Aerobic nitrification by Nitrosomonas"],
      ["រស្មីសំយោគ (Photosynthesis)", "Oxygenic photosynthesis in green plants"],
    ],
    "ដឺនីត្រាតកម្ម (Denitrification) អនុវត្តដោយបាក់តេរី anaerobic បំប្លែង $NO_3^- \\to N_2$ បញ្ចេញទៅបរិយាកាសវិញ ដើម្បីរក្សាតុល្យភាពវដ្តអាសូត!",
    "Anaerobic denitrifying bacteria reduce nitrate ($NO_3^-$) back to dinitrogen gas ($N_2$), completing the global biogeochemical nitrogen cycle."
  ),

  // Lesson 04: Enhanced Greenhouse Effect & Cryosphere Melting
  "les-g11-earth-04": chk(
    "g11e04-chk",
    "តើរង្វិលកម្តៅបញ្ច្រាសវិជ្ជមាននៃអាល់បេដូទឹកកក (Ice-Albedo Feedback) ពន្លឿនការឡើងកម្តៅផែនដីតាមរបៀបណា?",
    "How does the ice-albedo positive feedback loop accelerate global climate warming?",
    [
      ["ទឹកកករលាយលេចផ្ទៃទឹកងងឹតដែលស្រូបកម្តៅកាន់តែច្រើន ធ្វើឱ្យទឹកកករលាយកាន់តែលឿន", "Melting bright ice exposes dark ocean water, increasing solar absorption and further melting"],
      ["ទឹកកករលាយបង្កើតជាខ្យល់ព្យុះត្រជាក់រំលាយកម្តៅ", "Melting ice creates cold winds that dissipate global heat"],
      ["ទឹកកករលាយបញ្ចេញឧស្ម័នអុកស៊ីសែនត្រជាក់", "Melting ice releases massive reservoirs of cold oxygen"],
      ["ទឹកកករលាយជះពន្លឺព្រះអាទិត្យចេញទាំងអស់", "Melting ice reflects 100% of solar radiation into space"],
    ],
    "ទឹកកកជះពន្លឺ (អាល់បេដូខ្ពស់) ពេលរលាយលេចចេញទឹកងងឹត (អាល់បេដូទាប) ដែលស្រូបកម្តៅព្រះអាទិត្យកាន់តែខ្លាំង បង្កើនការឡើងកម្តៅទ្វេឡើង!",
    "Replacing reflective sea ice (albedo ~0.85) with dark ocean water (albedo ~0.06) drastically amplifies solar absorption, fueling runaway warming."
  ),

  // Lesson 09: Ocean Acidification, Carbonate Saturation & Coral Bleaching
  "les-g11-earth-09": chk(
    "g11e09-chk",
    "តើការរលាយនៃឧស្ម័ន CO₂ បង្កឱ្យមានការថយចុះអ៊ីយ៉ុងណា ដែលចាំបាច់បំផុតសម្រាប់ការកសាងគ្រោងឆ្អឹងផ្កាថ្ម?",
    "The dissolution of anthropogenic CO₂ triggers a steep depletion in which essential marine ion required for coral skeleton calcification?",
    [
      ["អ៊ីយ៉ុងកាបូណាត (CO₃²⁻)", "Carbonate ions (CO₃²⁻)"],
      ["អ៊ីយ៉ុងសូដ្យូម (Na⁺)", "Sodium cations (Na⁺)"],
      ["អ៊ីយ៉ុងក្លរួ (Cl⁻)", "Chloride anions (Cl⁻)"],
      ["អ៊ីយ៉ុងប៉ូតាស្យូម (K⁺)", "Potassium cations (K⁺)"],
    ],
    "អ៊ីយ៉ុង $H^+$ បន្ថែមពីអាស៊ីតកាបូនិចចូលប្រតិកម្មជាមួយ $CO_3^{2-}$ បង្កើតជា $HCO_3^-$ ធ្វើឱ្យកំហាប់ $CO_3^{2-}$ ថយចុះ រារាំងការបង្កើត $CaCO_3$ របស់ផ្កាថ្ម!",
    "Excess aqueous protons react with free carbonate: $H^+ + CO_3^{2-} \\rightleftharpoons HCO_3^-$, starving calcifying corals of carbonate ions."
  ),

  // =========================================================================
  // UNIT 4: ASTRONOMY & STELLAR ASTROPHYSICS (2)
  // =========================================================================

  // Lesson 05: Solar System Architecture & Milky Way Galaxy
  "les-g11-earth-05": chk(
    "g11e05-chk",
    "តើប្រហោងខ្មៅយក្សដែលស្ថិតនៅចំកណ្តាលកាឡាក់ស៊ី Milky Way របស់យើងមានឈ្មោះអ្វី?",
    "What is the designated astronomical name of the supermassive black hole anchoring the center of our Milky Way Galaxy?",
    [
      ["Sagittarius A* (Sgr A*)", "Sagittarius A* (Sgr A*)"],
      ["Cygnus X-1", "Cygnus X-1"],
      ["Andromeda Core", "Andromeda Core"],
      ["Alpha Centauri", "Alpha Centauri"],
    ],
    "Sagittarius A* ($Sgr\\,A^*$) ជាប្រហោងខ្មៅយក្សចំកណ្តាលកាឡាក់ស៊ី Milky Way ដែលមានម៉ាសស្មើនឹងប្រមាណ ៤ លានដងនៃម៉ាសព្រះអាទិត្យ ($4.1 \\times 10^6 M_\\odot$)!",
    "Sagittarius A* is the supermassive black hole at the galactic dynamical center of the Milky Way, with a mass of roughly 4.15 million solar masses."
  ),

  // Lesson 10: Stellar Evolution, Supernovae & Cosmic Expansion
  "les-g11-earth-10": chk(
    "g11e10-chk",
    "តើសមីការច្បាប់ហាប់ប៊ល (Hubble's Law: v = H₀ · d) បញ្ជាក់ពីបាតុភូតអ្វីនៃសកលលោក?",
    "What cosmological reality does Hubble's Law (v = H₀ · d) mathematically verify regarding our universe?",
    [
      ["ល្បឿនថយចេញនៃកាឡាក់ស៊ីសមាមាត្រនឹងចម្ងាយ បញ្ជាក់ថាលំហសកលលោកកំពុងរីកធំគ្រប់ទិសទី", "Galactic recessional velocity is proportional to distance, proving metric expansion of space"],
      ["កាឡាក់ស៊ីទាំងអស់កំពុងវិលមករកចំណុចកណ្តាលនៃផែនដី", "All distant galaxies are collapsing gravitationally toward Earth"],
      ["សកលលោកមានទំហំថេរដដែលតាំងពីដើមរៀងមក", "The universe is completely static and unvarying in volume"],
      ["ពន្លឺកាឡាក់ស៊ីធ្វើដំណើរយឺតជាងមុនដោយសារកកិត", "Light travels progressively slower over cosmic time due to friction"],
    ],
    "ច្បាប់ហាប់ប៊ល $v = H_0 \\cdot d$ បង្ហាញថាកាឡាក់ស៊ីកាន់តែឆ្ងាយ កាន់តែថយចេញពីយើងលឿន បញ្ជាក់ថាលំហសកលលោកកំពុងរីកធំធាត់តាំងពីបន្ទុះ Big Bang!",
    "Hubble's law demonstrates that the fabric of space itself is expanding uniformly, carrying distant galaxies away at velocities directly proportional to distance."
  ),
};

const RAW_G11_EARTH_EXERCISES: Record<string, PracticeExercise[]> = {
  // =========================================================================
  // UNIT 1: OCEANOGRAPHY & GLOBAL CLIMATE CIRCULATION
  // =========================================================================

  "les-g11-earth-01": [
    ex(
      "ex-g11-earth-01-1",
      "គណនាបំលាស់ប្តូរដង់ស៊ីតេទឹកសមុទ្រតាមកម្រិតជាតិប្រៃ",
      "Seawater Salinity & Density Calculation Drill",
      "គំរូទឹកសមុទ្រមួយមានមាឌ V = 1.000 m³ និងម៉ាស m = 1025.0 kg។ ក្រោយរងរំហួតខ្លាំង ទឹកសាបបាត់បង់ 0.015 m³ (15 L) ដោយម៉ាសអំបិលនៅថេរដដែល។ គណនាដង់ស៊ីតេថ្មី ρ₂ នៃទឹកសមុទ្រដែលនៅសល់ (ដង់ស៊ីតេទឹកសាបដែលហួត = 1000 kg/m³)។",
      "A seawater parcel has volume V = 1.000 m³ and mass m = 1025.0 kg. Following intense evaporation, 0.015 m³ (15 kg) of pure freshwater evaporates leaving salt behind. Calculate the new density ρ₂ of the remaining concentrated brine.",
      "\\rho_2 = \\frac{m_{\\text{remain}}}{V_{\\text{remain}}} = \\frac{m_1 - m_{\\text{evap}}}{V_1 - V_{\\text{evap}}}",
      [
        ["\\rho_2 = 1025.4\\text{ kg/m}^3", "\\rho_2 = 1025.4\\text{ kg/m}^3"],
        ["\\rho_2 = 1010.0\\text{ kg/m}^3", "\\rho_2 = 1010.0\\text{ kg/m}^3"],
        ["\\rho_2 = 1040.0\\text{ kg/m}^3", "\\rho_2 = 1040.0\\text{ kg/m}^3"],
        ["\\rho_2 = 1000.0\\text{ kg/m}^3", "\\rho_2 = 1000.0\\text{ kg/m}^3"],
      ],
      "ម៉ាសសល់ = 1025.0 - 15.0 = 1010.0 kg; មាឌសល់ = 1.000 - 0.015 = 0.985 m³; ρ₂ = 1010.0 / 0.985 ≈ 1025.38 kg/m³ ≈ 1025.4 kg/m³!",
      "m₂ = 1025 - 15 = 1010 kg; V₂ = 1 - 0.015 = 0.985 m³; ρ₂ = 1010 / 0.985 = 1025.38 kg/m³.",
      "\\rho_2 = \\frac{1010}{0.985} \\approx 1025.4\\text{ kg/m}^3!"
    ),
  ],

  "les-g11-earth-02": [
    ex(
      "ex-g11-earth-02-1",
      "គណនាសន្ទស្សន៍លំយោលខាងត្បូង SOI (Tahiti vs Darwin)",
      "Southern Oscillation Index (SOI) Barometric Drill",
      "ក្នុងអំឡុងខែវិច្ឆិកា សម្ពាធបរិយាកាសស្តង់ដារធៀបនៅ Tahiti គឺ P_T = 1010.2 hPa (ធម្មតា 1012.0 hPa) ហើយនៅ Darwin គឺ P_D = 1013.8 hPa (ធម្មតា 1009.5 hPa)។ គណនាគម្លាតសម្ពាធមិនប្រក្រតីសរុប ΔP_anomaly = (P_T - \\bar{P}_T) - (P_D - \\bar{P}_D)។",
      "During November, normalized sea-level pressure at Tahiti is P_T = 1010.2 hPa (baseline 1012.0 hPa) and at Darwin is P_D = 1013.8 hPa (baseline 1009.5 hPa). Calculate the combined pressure anomaly ΔP_anomaly.",
      "\\Delta P_{\\text{anomaly}} = (P_T - \\bar{P}_T) - (P_D - \\bar{P}_D)",
      [
        ["\\Delta P = -6.1\\text{ hPa (ស្ថានភាព El Niño ខ្លាំង)}", "\\Delta P = -6.1\\text{ hPa (Strong El Niño signature)}"],
        ["\\Delta P = +6.1\\text{ hPa (ស្ថានភាព La Niña)}", "\\Delta P = +6.1\\text{ hPa (La Niña signature)}"],
        ["\\Delta P = 0.0\\text{ hPa (អព្យាក្រឹត)}", "\\Delta P = 0.0\\text{ hPa (Neutral condition)}"],
        ["\\Delta P = -1.8\\text{ hPa}", "\\Delta P = -1.8\\text{ hPa}"],
      ],
      "គម្លាត Tahiti = 1010.2 - 1012.0 = -1.8 hPa; គម្លាត Darwin = 1013.8 - 1009.5 = +4.3 hPa; ΔP = -1.8 - (+4.3) = -6.1 hPa (អវិជ្ជមានខ្លាំង សម្គាល់ El Niño)!",
      "Anomaly Tahiti = -1.8 hPa; Anomaly Darwin = +4.3 hPa; Combined anomaly = -1.8 - 4.3 = -6.1 hPa indicating a strong El Niño episode.",
      "\\Delta P = -1.8 - 4.3 = -6.1\\text{ hPa} < 0!"
    ),
  ],

  // =========================================================================
  // UNIT 2: METEOROLOGY, MONSOON DYNAMICS & ATMOSPHERIC HAZARDS
  // =========================================================================

  "les-g11-earth-07": [
    ex(
      "ex-g11-earth-07-1",
      "គណនាម៉ាសទឹកជំនន់ដែលបឹងទន្លេសាបស្រូបយក",
      "Tonle Sap Flood Pulse Water Mass Absorption Drill",
      "បឹងទន្លេសាបផ្ទុកមាឌទឹក V_dry = 1.5 km³ នៅរដូវប្រាំង និងកើនដល់ V_wet = 60.0 km³ នៅរដូវវស្សាពេលទឹកទន្លេមេគង្គហូរបញ្ច្រាសចូល។ ដោយដឹងថាដង់ស៊ីតេទឹកគឺ ρ = 1.0 × 10³ kg/m³ និង 1 km³ = 10⁹ m³ ចូរគណនាម៉ាសទឹកបន្ថែម M_add គិតជាតោន (1 តោន = 10³ kg)។",
      "The Tonle Sap Lake holds volume V_dry = 1.5 km³ in the dry season and swells to V_wet = 60.0 km³ during peak monsoon reversal. Given water density ρ = 1.0 × 10³ kg/m³ and 1 km³ = 10⁹ m³, calculate the net added floodwater mass M_add in metric tons.",
      "M_{\\text{add}} = \\rho \\times (V_{\\text{wet}} - V_{\\text{dry}}) \\times 10^9\\text{ m}^3 / 10^3\\text{ kg/ton}",
      [
        ["M_{\\text{add}} = 5.85 \\times 10^{10}\\text{ តោន (58.5 ពាន់លានតោន)}", "M_{\\text{add}} = 5.85 \\times 10^{10}\\text{ metric tons (58.5 billion tons)}"],
        ["M_{\\text{add}} = 5.85 \\times 10^7\\text{ តោន}", "M_{\\text{add}} = 5.85 \\times 10^7\\text{ metric tons}"],
        ["M_{\\text{add}} = 6.00 \\times 10^{10}\\text{ តោន}", "M_{\\text{add}} = 6.00 \\times 10^{10}\\text{ metric tons}"],
        ["M_{\\text{add}} = 1.50 \\times 10^9\\text{ តោន}", "M_{\\text{add}} = 1.50 \\times 10^9\\text{ metric tons}"],
      ],
      "ΔV = 60.0 - 1.5 = 58.5 km³ = 58.5 × 10⁹ m³; M = 10³ × 58.5 × 10⁹ kg = 5.85 × 10¹³ kg = 5.85 × 10¹⁰ តោន (បឹងទន្លេសាបជួយកាត់បន្ថយទឹកជំនន់ទន្លេមេគង្គបានរហូតដល់ ៥៨.៥ ពាន់លានតោន!)!",
      "ΔV = 58.5 km³ = 5.85 × 10¹⁰ m³; M = 1000 × 5.85 × 10¹⁰ kg = 5.85 × 10¹³ kg = 5.85 × 10¹⁰ metric tons.",
      "M = 58.5 \\times 10^9 \\times 10^3 / 10^3 = 5.85 \\times 10^{10}\\text{ តោន}!"
    ),
  ],

  "les-g11-earth-08": [
    ex(
      "ex-g11-earth-08-1",
      "គណនាអានុភាពកម្តៅទម្រាំនៃព្យុះទីហ្វុង (Carnot Heat Engine)",
      "Typhoon Latent Heat Power Budget Drill",
      "ព្យុះទីហ្វុងមួយបង្កើតទឹកភ្លៀងកកកុញក្នុងអត្រា dm/dt = 1.2 × 10⁹ kg/s។ ដោយដឹងថាកម្តៅរំហួតនៃទឹកគឺ L_v = 2.5 × 10⁶ J/kg ចូរគណនាអានុភាពកម្តៅ P_thermal ដែលព្យុះនេះបញ្ចេញគិតជា Terawatts (1 TW = 10¹² W)។",
      "A typhoon condenses atmospheric water vapor into rainfall at a rate dm/dt = 1.2 × 10⁹ kg/s. Given latent heat of condensation L_v = 2.5 × 10⁶ J/kg, calculate the total thermal power release P_thermal in Terawatts (1 TW = 10¹² W).",
      "P_{\\text{thermal}} = \\frac{dm}{dt} \\times L_v",
      [
        ["P = 3,000\\text{ TW} = 3.0 \\times 10^{15}\\text{ W}", "P = 3,000\\text{ TW} = 3.0 \\times 10^{15}\\text{ W}"],
        ["P = 300\\text{ TW}", "P = 300\\text{ TW}"],
        ["P = 30\\text{ TW}", "P = 30\\text{ TW}"],
        ["P = 3.0 \\times 10^{12}\\text{ W}", "P = 3.0 \\times 10^{12}\\text{ W}"],
      ],
      "P = (1.2 × 10⁹ kg/s) × (2.5 × 10⁶ J/kg) = 3.0 × 10¹⁵ W = 3,000 TW (អានុភាពនេះធំជាងសមត្ថភាពផលិតអគ្គិសនីពិភពលោកទាំងមូលប្រមាណ ១៥០ ដង!)!",
      "P = 1.2 × 10⁹ × 2.5 × 10⁶ = 3.0 × 10¹⁵ W = 3,000 Terawatts.",
      "P = 1.2 \\times 2.5 \\times 10^{15} = 3.0 \\times 10^{15}\\text{ W} = 3,000\\text{ TW}!"
    ),
  ],

  "les-g11-earth-06": [
    ex(
      "ex-g11-earth-06-1",
      "គណនាកម្រាស់ស្រទាប់អូហ្សូនជាឯកតាដុបសុន (Dobson Units)",
      "Dobson Units to Pure Ozone Physical Thickness Drill",
      "កម្រិតកម្រាស់ស្រទាប់អូហ្សូនធម្មតាលើពិភពលោកគឺ 300 DU។ ក្នុងប្រហោងអូហ្សូនអង់តាក់ទិក កម្រាស់ធ្លាក់ចុះមកត្រឹម 120 DU។ ដោយដឹងថា 1 DU = 0.01 mm នៃឧស្ម័ន O₃ បរិសុទ្ធនៅ STP ចូរគណនាកម្រាស់ស្រទាប់អូហ្សូនដែលបាត់បង់ Δh គិតជាមីលីម៉ែត្រ (mm)។",
      "Normal global stratospheric ozone is ~300 DU. Over the Antarctic ozone hole, it plummets to 120 DU. Given 1 DU = 0.01 mm of pure O₃ gas at STP, calculate the thickness deficit Δh in millimeters (mm).",
      "\\Delta h = (\\text{DU}_{\\text{normal}} - \\text{DU}_{\\text{hole}}) \\times 0.01\\text{ mm/DU}",
      [
        ["\\Delta h = 1.80\\text{ mm (កម្រាស់បច្ចុប្បន្នសល់ត្រឹមតែ 1.20 mm)}", "\\Delta h = 1.80\\text{ mm (leaving only 1.20 mm intact)}"],
        ["\\Delta h = 3.00\\text{ mm}", "\\Delta h = 3.00\\text{ mm}"],
        ["\\Delta h = 0.18\\text{ mm}", "\\Delta h = 0.18\\text{ mm}"],
        ["\\Delta h = 12.0\\text{ mm}", "\\Delta h = 12.0\\text{ mm}"],
      ],
      "ΔDU = 300 - 120 = 180 DU; Δh = 180 × 0.01 mm = 1.80 mm (ស្រទាប់ការពារអូហ្សូនដែលស្តើងត្រឹម 3.0 mm ត្រូវបានបាត់បង់អស់ជាងពាក់កណ្តាល!)!",
      "ΔDU = 300 - 120 = 180 DU; Δh = 180 × 0.01 mm = 1.80 mm.",
      "\\Delta h = (300 - 120) \\times 0.01 = 1.80\\text{ mm}!"
    ),
  ],

  // =========================================================================
  // UNIT 3: BIOGEOCHEMICAL CYCLES & GLOBAL CLIMATE CHANGE
  // =========================================================================

  "les-g11-earth-03": [
    ex(
      "ex-g11-earth-03-1",
      "គណនារយៈពេលស្នាក់នៅមធ្យមនៃកាបូនក្នុងបរិយាកាស (Residence Time)",
      "Atmospheric Carbon Residence Time Drill",
      "បរិយាកាសផែនដីផ្ទុកបរិមាណកាបូនសរុប M = 850 Gt C (ជីហ្គាតោនកាបូន)។ អត្រាស្រូបយកកាបូនសរុបចេញពីបរិយាកាសតាមរយៈរស្មីសំយោគ និងការរលាយក្នុងសមុទ្រគឺ F_out = 212.5 Gt C/ឆ្នាំ។ គណនារយៈពេលស្នាក់នៅមធ្យម τ = M / F_out នៃកាបូនក្នុងបរិយាកាសគិតជាឆ្នាំ។",
      "The terrestrial atmosphere holds a carbon reservoir mass M = 850 Gt C. The aggregate carbon outflow flux via gross photosynthesis and ocean dissolution is F_out = 212.5 Gt C/year. Calculate the mean carbon residence time τ = M / F_out in years.",
      "\\tau = \\frac{M}{F_{\\text{out}}}",
      [
        ["\\tau = 4.0\\text{ ឆ្នាំ (Years)}", "\\tau = 4.0\\text{ years}"],
        ["\\tau = 40.0\\text{ ឆ្នាំ}", "\\tau = 40.0\\text{ years}"],
        ["\\tau = 0.25\\text{ ឆ្នាំ}", "\\tau = 0.25\\text{ years}"],
        ["\\tau = 100.0\\text{ ឆ្នាំ}", "\\tau = 100.0\\text{ years}"],
      ],
      "τ = 850 Gt C / 212.5 Gt C/ឆ្នាំ = 4.0 ឆ្នាំ (ម៉ូលេគុលកាបូនឌីអុកស៊ីតនីមួយៗស្នាក់នៅក្នុងបរិយាកាសជាមធ្យមប្រមាណ ៤ ឆ្នាំ មុនពេលរងការស្រូបចូលរុក្ខជាតិ ឬសមុទ្រ)!",
      "τ = 850 / 212.5 = 4.0 years.",
      "\\tau = \\frac{850}{212.5} = 4.0\\text{ ឆ្នាំ}!"
    ),
  ],

  "les-g11-earth-04": [
    ex(
      "ex-g11-earth-04-1",
      "គណនាការកើនឡើងកម្ពស់ទឹកសមុទ្រតាមការពង្រីកមាឌកម្តៅ",
      "Steric Thermal Expansion Sea-Level Rise Drill",
      "ស្រទាប់ទឹកសមុទ្រលើផ្ទៃជម្រៅ H = 500 m មានមេគុណពង្រីកមាឌកម្តៅ thermal expansion coefficient α = 2.0 × 10⁻⁴ K⁻¹។ ប្រសិនបើសីតុណ្ហភាពជាមធ្យមនៃស្រទាប់នេះកើនឡើង ΔT = 1.5 K (°C) ចូរគណនាកម្ពស់ទឹកសមុទ្រដែលហក់ឡើងដោយសារការពង្រីកកម្តៅ ΔH = α · H · ΔT គិតជាសង់ទីម៉ែត្រ (cm)។",
      "An upper ocean layer of depth H = 500 m has thermal expansion coefficient α = 2.0 × 10⁻⁴ K⁻¹. If mean temperature warms by ΔT = 1.5 K (°C), calculate steric sea level rise ΔH = α · H · ΔT in centimeters (cm).",
      "\\Delta H = \\alpha \\times H \\times \\Delta T",
      [
        ["\\Delta H = 15.0\\text{ cm} = 0.150\\text{ m}", "\\Delta H = 15.0\\text{ cm} = 0.150\\text{ m}"],
        ["\\Delta H = 1.50\\text{ cm}", "\\Delta H = 1.50\\text{ cm}"],
        ["\\Delta H = 150\\text{ cm}", "\\Delta H = 150\\text{ cm}"],
        ["\\Delta H = 3.00\\text{ cm}", "\\Delta H = 3.00\\text{ cm}"],
      ],
      "ΔH = (2.0 × 10⁻⁴ K⁻¹) × 500 m × 1.5 K = 0.150 m = 15.0 cm (ត្រឹមតែស្រទាប់លើ ៥០០ ម៉ែត្រឡើងកម្តៅ ១.៥ អង្សា ទឹកសមុទ្រអាចហក់ឡើងដល់ ១៥ សង់ទីម៉ែត្រ!)!",
      "ΔH = (2.0 × 10⁻⁴) × 500 × 1.5 = 0.15 m = 15.0 cm.",
      "\\Delta H = 2.0 \\times 10^{-4} \\times 500 \\times 1.5 = 0.15\\text{ m} = 15\\text{ cm}!"
    ),
  ],

  "les-g11-earth-09": [
    ex(
      "ex-g11-earth-09-1",
      "គណនាកំណើនកំហាប់អ៊ីដ្រូសែនអ៊ីយ៉ុង [H+] ពីការធ្លាក់ចុះ pH ទឹកសមុទ្រ",
      "Seawater pH Drop & Hydronium Ion Surge Drill",
      "ទឹកសមុទ្រមុនបដិវត្តន៍ឧស្សាហកម្មមាន pH₁ = 8.25 ([H⁺]₁ = 10⁻⁸·²⁵ M ≈ 5.62 × 10⁻⁹ M)។ បច្ចុប្បន្ន pH₂ = 8.14 ([H⁺]₂ = 10⁻⁸·¹⁴ M ≈ 7.24 × 10⁻⁹ M)។ គណនាកំណើនភាគរយនៃកំហាប់ [H⁺] ក្នុងទឹកសមុទ្រ៖ % = ([H⁺]₂ - [H⁺]₁) / [H⁺]₁ × 100%។",
      "Pre-industrial seawater had pH₁ = 8.25 ([H⁺]₁ ≈ 5.62 × 10⁻⁹ M). Modern seawater has pH₂ = 8.14 ([H⁺]₂ ≈ 7.24 × 10⁻⁹ M). Calculate the percentage increase in seawater hydronium concentration.",
      "\\%\\text{ surge} = \\frac{[H^+]_2 - [H^+]_1}{[H^+]_1} \\times 100\\%",
      [
        ["\\%\\text{ surge} \\approx 28.8\\% \\approx 29\\%", "\\%\\text{ surge} \\approx 28.8\\% \\approx 29\\%"],
        ["\\%\\text{ surge} = 1.1\\%", "\\%\\text{ surge} = 1.1\\%"],
        ["\\%\\text{ surge} = 50.0\\%", "\\%\\text{ surge} = 50.0\\%"],
        ["\\%\\text{ surge} = 0.11\\%", "\\%\\text{ surge} = 0.11\\%"],
      ],
      "កំណើន = (7.24 - 5.62) / 5.62 × 100% = 1.62 / 5.62 × 100% ≈ 28.8% ≈ 29% (ការធ្លាក់ចុះ pH ត្រឹម 0.11 ឯកតា ស្មើនឹងការកើនឡើងជាតិអាស៊ីតជិត ៣០%!)!",
      "Ratio = (7.24 - 5.62) / 5.62 × 100% = 28.8% increase in free hydronium ion concentration.",
      "\\% = \\frac{7.24 - 5.62}{5.62} \\times 100\\% \\approx 28.8\\%!"
    ),
  ],

  // =========================================================================
  // UNIT 4: ASTRONOMY & STELLAR ASTROPHYSICS
  // =========================================================================

  "les-g11-earth-05": [
    ex(
      "ex-g11-earth-05-1",
      "បម្លែងចម្ងាយតារាសាស្ត្រពីគីឡូប៉ាសិក (kpc) ទៅជាឆ្នាំពន្លឺ (ly)",
      "Kiloparsec to Light-Year Galactic Distance Drill",
      "ប្រព័ន្ធព្រះអាទិត្យស្ថិតនៅចម្ងាយ d = 8.20 kpc ពីស្នូល Sagittarius A* នៃកាឡាក់ស៊ី Milky Way។ ដោយដឹងថា 1 parsec (pc) = 3.26 light-years (ឆ្នាំពន្លឺ ly) ចូរគណនាចម្ងាយ d នេះគិតជាឆ្នាំពន្លឺ (ly)។",
      "Our solar system lies at distance d = 8.20 kpc from Sagittarius A* at the galactic core. Given 1 parsec (pc) = 3.26 light-years (ly), calculate distance d in light-years.",
      "d_{\\text{ly}} = d_{\\text{kpc}} \\times 1000\\text{ pc/kpc} \\times 3.26\\text{ ly/pc}",
      [
        ["d = 26,732\\text{ ឆ្នាំពន្លឺ (ly)} \\approx 2.67 \\times 10^4\\text{ ly}", "d = 26,732\\text{ light-years (ly)} \\approx 2.67 \\times 10^4\\text{ ly}"],
        ["d = 8,200\\text{ ly}", "d = 8,200\\text{ ly}"],
        ["d = 2,515\\text{ ly}", "d = 2,515\\text{ ly}"],
        ["d = 82,000\\text{ ly}", "d = 82,000\\text{ ly}"],
      ],
      "d = 8.20 × 1000 × 3.26 = 26,732 ly ≈ 26,700 ឆ្នាំពន្លឺ (ពន្លឺត្រូវចំណាយពេលជាង ២៦,៧០០ ឆ្នាំ ទើបធ្វើដំណើរពីស្នូលកាឡាក់ស៊ីមកដល់ផែនដី!)!",
      "d = 8.20 × 1000 × 3.26 = 26,732 light-years.",
      "d = 8.20 \\times 1000 \\times 3.26 = 26,732\\text{ ly}!"
    ),
  ],

  "les-g11-earth-10": [
    ex(
      "ex-g11-earth-10-1",
      "គណនាល្បឿនថយចេញ និង Redshift តាមច្បាប់ហាប់ប៊ល (Hubble's Law)",
      "Hubble's Law Recessional Velocity & Redshift Drill",
      "កាឡាក់ស៊ីឆ្ងាយមួយស្ថិតនៅចម្ងាយ d = 150 Mpc (មេហ្គាប៉ាសិក) ពីផែនដី។ យកថេរហាប់ប៊ល H₀ = 70.0 (km/s)/Mpc និងល្បឿនពន្លឺ c = 3.0 × 10⁵ km/s។ គណនាល្បឿនថយចេញ v (km/s) និងតម្លៃផ្លាស់ប្តូរទៅក្រហម z = v / c។",
      "A distant galaxy lies at d = 150 Mpc from Earth. Taking Hubble constant H₀ = 70.0 (km/s)/Mpc and light speed c = 3.0 × 10⁵ km/s, calculate recessional velocity v (km/s) and redshift z = v / c.",
      "v = H_0 \\times d, \\quad z = \\frac{v}{c}",
      [
        ["v = 10,500\\text{ km/s}, \\quad z = 0.0350", "v = 10,500\\text{ km/s}, \\quad z = 0.0350"],
        ["v = 1,050\\text{ km/s}, \\quad z = 0.0035", "v = 1,050\\text{ km/s}, \\quad z = 0.0035"],
        ["v = 21,000\\text{ km/s}, \\quad z = 0.0700", "v = 21,000\\text{ km/s}, \\quad z = 0.0700"],
        ["v = 7,000\\text{ km/s}, \\quad z = 0.0233", "v = 7,000\\text{ km/s}, \\quad z = 0.0233"],
      ],
      "v = 70.0 × 150 = 10,500 km/s; z = 10,500 / 300,000 = 0.0350 (កាឡាក់ស៊ីនេះកំពុងថយចេញពីយើងក្នុងល្បឿន ១០,៥០០ គីឡូម៉ែត្រក្នុងមួយវិនាទី!)!",
      "v = 70.0 × 150 = 10,500 km/s; z = 10,500 / 300,000 = 0.0350.",
      "v = 70 \\times 150 = 10,500\\text{ km/s}; \\; z = \\frac{10,500}{300,000} = 0.035!"
    ),
  ],
};

export function getG11EarthInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G11_EARTH_EXERCISES[lessonId];
}
