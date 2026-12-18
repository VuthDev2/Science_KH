// ==============================================================================
// ScienceKH — Grade 8 Earth Science Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 20 Grade 8 Earth Blocks, MoEYS Aligned)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G8_EARTH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1
  "les-g8-earth-01": chk(
    "chk-g8e-01",
    "នៅព្រំដែនផ្លាក **រំកិលចេញពីគ្នា (Divergent)** កណ្តាលមហាសមុទ្រ តើអ្វីកើតឡើង?",
    "What forms when two oceanic plates move apart at a Divergent boundary?",
    [
      ["ម៉ាក់ម៉ាឡើងចន្លោះបង្កើតសំបកមហាសមុទ្រថ្មី និងជួរភ្នំកណ្តាលសមុទ្រ", "Magma wells up to form new oceanic crust & a mid-ocean ridge"],
      ["ជួរភ្នំហិម៉ាឡៃខ្ពស់លើទ្វីប", "Continental fold mountains like the Himalayas"],
      ["សំបកផែនដីរលាយបាត់ទាំងអស់", "The entire lithosphere vanishes"],
      ["គ្មានបាតុភូតភូគព្ភសាស្ត្រទេ", "Zero geological activity occurs"],
    ],
    "នៅ Mid-Ocean Ridge បន្ទះឃ្លាតចេញបង្កើតសំបកបាហ្សាល់ថ្មីជាបន្តបន្ទាប់។",
    "Divergent rifts erupt basaltic magma to build new oceanic seafloor.",
  ),
  "les-g8-earth-02": chk(
    "chk-g8e-02",
    "ហេតុអ្វីប្រជាជននៅ **អេពីសង់ (Epicenter)** តែងរងគ្រោះញ័រខ្លាំងជាងតំបន់ឆ្ងាយ?",
    "Why is shaking typically strongest near the earthquake Epicenter?",
    [
      ["ព្រោះវាស្ថិតនៅលើផ្ទៃដីជិតហ្វូយេ (ចំណុចកំណើតរញ្ជួយ) បំផុត មុនរលកបាត់បង់ថាមពល", "It lies on Earth's surface closest to the Focus before seismic waves attenuate"],
      ["ព្រោះអេពីសង់ស្ថិតនៅក្នុងស្នូលផែនដី", "Because the epicenter sits inside the inner core"],
      ["ព្រោះរលក P ប្តូរទៅជាអុកស៊ីសែន", "Because P-waves convert into oxygen"],
      ["ព្រោះកម្លាំងទំនាញទ្វេដងនៅទីនោះ", "Because gravity doubles at the epicenter"],
    ],
    "អេពីសង់ចំពីលើហ្វូយេ ចម្ងាយឆ្លងកាត់ខ្លី ថាមពលរលកនៅខ្ពស់បំផុត។",
    "Being closest to the underground focus yields maximum seismic wave intensity.",
  ),
  "les-g8-earth-02-p1": chk(
    "chk-g8e-02p1",
    "ត្រូវការស្ថានីយវាស់រញ្ជួយដីយ៉ាងតិចប៉ុន្មានកន្លែងដើម្បីរកទីតាំងអេពីសង់ច្បាស់លាស់ ១ គត់?",
    "At least how many seismic stations are required to pinpoint a single epicenter by triangulation?",
    [
      ["៣ ស្ថានីយ (៣ រង្វង់ប្រសព្វនៅ ១ ចំណុច)", "3 stations (3 circles intersect at 1 unique point)"],
      ["១ ស្ថានីយ", "1 station"],
      ["២ ស្ថានីយ", "2 stations (leaves 2 ambiguous points)"],
      ["១០ ស្ថានីយ", "At least 10 stations"],
    ],
    "រង្វង់ ២ ប្រសព្វបាន ២ ចំណុច; រង្វង់ទី ៣ បញ្ជាក់ ១ ចំណុចពិតប្រាកដ។",
    "Two circles cross at two points; the third circle uniquely resolves one epicenter.",
  ),
  "les-g8-earth-u1-exam": chk(
    "chk-g8e-u1",
    "ប្រៀបធៀបរលក P និងរលក S៖ តើរលកណាឆ្លងកាត់ **រាវ** បាន ហើយរលកណាឆ្លងបានតែ **រឹង**?",
    "Between P and S seismic waves, which passes through liquids and which travels only through solids?",
    [
      ["រលក P ឆ្លងរឹង+រាវ; រលក S ឆ្លងតែរឹង", "P-waves travel through solids & liquids; S-waves only through solids"],
      ["រលក S ឆ្លងរាវ; រលក P ឆ្លងតែរឹង", "S-waves pass liquids; P-waves solids only"],
      ["ទាំងពីរឆ្លងបានតែឧស្ម័ន", "Both propagate only in gas"],
      ["គ្មានមួយណាឆ្លងកាត់ថ្មរឹងទេ", "Neither travels through rock"],
    ],
    "រលកបណ្តោយ P រុញមុខ-ក្រោយ (រឹង+រាវ); រលកទទឹង S ញ័រទទឹង (តែរឹង)។",
    "Compressional P-waves cross fluids; transverse S-waves cannot pass through liquids.",
  ),

  // Unit 2
  "les-g8-earth-06": chk(
    "chk-g8e-06",
    "សិលា **Pumice** អណ្តែតលើទឹកបានដោយសាររន្ធពពុះឧស្ម័នល្អិតៗ ក្រោយឡាវ៉ាត្រជាក់ភ្លាមៗ។ តើវាជាសិលាប្រភេទណា?",
    "Pumice cools rapidly from frothy volcanic lava and floats on water. Which rock family is it?",
    [
      ["សិលាភ្នំភ្លើងក្រៅ (Extrusive Igneous Rock)", "Extrusive Igneous Rock"],
      ["សិលាដីល្បាប់", "Sedimentary Rock"],
      ["សិលាបំលែង", "Metamorphic Rock"],
      ["រ៉ែកាល់ស៊ីត", "Calcite mineral"],
    ],
    "ត្រជាក់ពីឡាវ៉ាភ្នំភ្លើងលើផ្ទៃដី = សិលាភ្នំភ្លើងក្រៅ (Extrusive)។",
    "Rapid surface cooling of gas-rich volcanic lava forms extrusive igneous pumice.",
  ),
  "les-g8-earth-07": chk(
    "chk-g8e-07",
    "ក្រចកដៃមានភាពរឹង Mohs $\\approx 2.5$។ តើអ្នកអាចឆ្កូតរ៉ែ **ហ្គីបស៊ុម Gypsum ($H=2$)** ដោយក្រចកដៃបានទេ?",
    "A fingernail has Mohs hardness ~2.5. Can your fingernail scratch Gypsum (H = 2)?",
    [
      ["បាន ព្រោះ 2.5 រឹងជាង 2.0", "Yes, because 2.5 > 2.0"],
      ["មិនបានទេ ព្រោះក្រចកទន់ជាងហ្គីបស៊ុម", "No, fingernail is softer than Gypsum"],
      ["ឆ្កូតបានតែពេលដុតកម្តៅ 500°C", "Only if heated to 500°C"],
      ["រ៉ែ Gypsum រឹងស្មើពេជ្រ", "Gypsum equals diamond hardness"],
    ],
    "2.5 > 2 ដូច្នេះក្រចកអាចឆ្កូត Gypsum ($H=2$) និង Talc ($H=1$) បាន។",
    "Because 2.5 > 2, a fingernail scratches both talc and gypsum.",
  ),
  "les-g8-earth-03": chk(
    "chk-g8e-03",
    "ឫសដើមឈើដុះចាក់បំបែកផ្ទាំងថ្មជា ២ កំណាត់ដោយមិនប្តូរធាតុគីមី។ តើវាជាលំនាំអ្វី?",
    "Tree roots wedging apart a boulder physically without altering mineral chemistry is an example of:",
    [
      ["ការសឹករិចរិលដោយរូបវិទ្យា (Mechanical Weathering)", "Mechanical (Physical) Weathering"],
      ["អុកស៊ីតកម្មគីមី", "Chemical Oxidation"],
      ["កំណកដីល្បាប់សមុទ្រ", "Marine Deposition"],
      ["ការបន្ទុះម៉ាក់ម៉ា", "Magmatic Intrusion"],
    ],
    "ការបំបែកទ្រង់ទ្រាយរាងកាយដោយមិនប្តូរធាតុផ្សំថ្ម = Mechanical Weathering។",
    "Root wedging fractures rock physically without changing chemical composition.",
  ),
  "les-g8-earth-u2-exam": chk(
    "chk-g8e-u2",
    "ហេតុអ្វី **ទឹកកករ៉ែធម្មជាតិ** រាប់ជារ៉ែ តែ **ស្ករសគ្រាប់** មិនរាប់ជារ៉ែតាមភូគព្ភសាស្ត្រ?",
    "Why does glacial ice count as a mineral while table sugar crystals do not?",
    [
      ["ទឹកកកកើតឡើងធម្មជាតិនិងអសរីរាង្គ ឯស្ករជាសារធាតុសរីរាង្គពីរុក្ខជាតិ", "Glacial ice is naturally inorganic, whereas sugar is an organic plant compound"],
      ["ទឹកកកមានពណ៌ខ្មៅ", "Ice is black"],
      ["ស្ករសរាវនៅសីតុណ្ហភាពបន្ទប់", "Sugar is liquid at room temperature"],
      ["ទឹកកកមានភាពរឹង Mohs 10", "Ice has Mohs hardness 10"],
    ],
    "រ៉ែត្រូវតែជាវត្ថុរឹង **អសរីរាង្គ** កើតតាមធម្មជាតិ; ស្ករមកពីដើមអំពៅ (សរីរាង្គ)។",
    "Minerals must be inorganic; organic sucrose fails the inorganic criterion.",
  ),

  // Unit 3
  "les-g8-earth-08": chk(
    "chk-g8e-08",
    "ក្នុងមណ្ឌលអាកាសរចល់ (Troposphere) កាលណាយើងឡើងភ្នំខ្ពស់ជាងមុន $1\\text{ km}$ តើសីតុណ្ហភាពខ្យល់ថយចុះប៉ុន្មានអង្សា?",
    "In the Troposphere, how much does average temperature drop for every 1 km climbed?",
    [
      ["ថយប្រមាណ 6.5°C", "Drops ~6.5°C"],
      ["កើនឡើង 6.5°C", "Increases +6.5°C"],
      ["ថយ 100°C", "Drops 100°C"],
      ["មិនប្រែប្រួលទេ", "Remains unchanged"],
    ],
    "អត្រាថយស្តង់ដារ (Environmental Lapse Rate) = $6.5^\\circ\\text{C/km}$។",
    "The standard tropospheric environmental lapse rate is -6.5°C per km.",
  ),
  "les-g8-earth-09": chk(
    "chk-g8e-09",
    "នៅពេលយប់ ដីគោកឆ្នេរសមុទ្រចុះត្រជាក់លឿនជាងទឹកសមុទ្រ ($H$ លើដី, $L$ លើសមុទ្រ)។ តើខ្យល់បក់យ៉ាងណា?",
    "At night, coastal land cools faster than the ocean (H over land, L over sea). Which breeze blows?",
    [
      ["ខ្យល់ដី (Land Breeze) បក់ពីដីគោកចេញទៅសមុទ្រ", "Offshore Land Breeze blowing from land to sea"],
      ["ខ្យល់សមុទ្របក់ចូលដីគោកខ្លាំង", "Onshore Sea Breeze"],
      ["ព្យុះទឹកកក", "Blizzard"],
      ["ខ្យល់បក់ចុះក្នុងដី", "Downward ground wind"],
    ],
    "ពេលយប់ $H$ នៅលើដីត្រជាក់ ⇒ ខ្យល់បក់ចេញទៅ $L$ លើសមុទ្រកក់ក្តៅ។",
    "Wind blows H → L: cool land air blows offshore toward warmer sea air.",
  ),
  "les-g8-earth-08-p1": chk(
    "chk-g8e-08p1",
    "កាន់តែឡើងកម្ពស់ខ្ពស់លើភ្នំ តើ **សម្ពាធបរិយាកាស** ប្រែប្រួលដូចម្តេច?",
    "What happens to atmospheric air pressure as you hike up a high mountain?",
    [
      ["សម្ពាធថយចុះ ព្រោះបរិមាណខ្យល់សង្កត់ពីលើក្បាលតិចជាងមុន", "Pressure decreases because there is less air mass pushing down from above"],
      ["សម្ពាធកើនឡើងទ្វេដង", "Pressure doubles"],
      ["សម្ពាធថេរ 760 mmHg គ្រប់ទីកន្លែង", "Stays fixed at 760 mmHg everywhere"],
      ["សម្ពាធកើនឡើង ១០ ដង", "Increases 10×"],
    ],
    "ខ្យល់កាន់តែខ្ពស់ កាន់តែស្តើង → ទម្ងន់សង្កត់កាន់តែតិច → សម្ពាធថយចុះ។",
    "Fewer air molecules overhead means lower barometric weight and pressure.",
  ),
  "les-g8-earth-u3-exam": chk(
    "chk-g8e-u3",
    "ស្រទាប់បរិយាកាសណាត្រជាក់បំផុត ($-90^\\circ\\text{C}$) ហើយដុតកំទេចអាចម៍ផ្កាយមុនធ្លាក់ដល់ដី?",
    "Which atmospheric layer reaches -90°C and burns up most incoming meteors?",
    [
      ["មេសូស្ពែរ (Mesosphere)", "Mesosphere"],
      ["ត្រូស្ពែរ (Troposphere)", "Troposphere"],
      ["ស្ត្រាតូស្ពែរ (Stratosphere)", "Stratosphere"],
      ["អិចសូស្ពែរ (Exosphere)", "Exosphere"],
    ],
    "Mesosphere ($50\\text{–}85\\text{ km}$) មានកកិតគ្រប់គ្រាន់ដុតអាចម៍ផ្កាយឆេះអស់។",
    "The frigid Mesosphere vaporizes incoming meteoroids via air friction.",
  ),

  // Unit 4
  "les-g8-earth-04": chk(
    "chk-g8e-04",
    "ហេតុអ្វីឥទ្ធិពលជំនោរទឹកសមុទ្ររបស់ **ព្រះចន្ទ** ខ្លាំងជាងព្រះអាទិត្យដល់ទៅ ~2 ដង ទោះព្រះអាទិត្យធំជាងឆ្ងាយក៏ដោយ?",
    "Why does the Moon drive ocean tides ~2× more strongly than the massive Sun?",
    [
      ["ព្រោះព្រះចន្ទស្ថិតនៅ **ជិតផែនដីខ្លាំងណាស់** ធៀបនឹងព្រះអាទិត្យ", "Because the Moon is ~390× closer to Earth than the Sun"],
      ["ព្រោះព្រះអាទិត្យគ្មានទំនាញទេ", "Because the Sun has zero gravity"],
      ["ព្រោះព្រះចន្ទធ្វើពីទឹក", "Because the Moon is made of water"],
      ["ព្រោះទឹកសមុទ្រខ្លាចពន្លឺថ្ងៃ", "Because water avoids sunlight"],
    ],
    "កម្លាំងជំនោរប្រែប្រួលច្រាសនឹង **$r^3$** នៃចម្ងាយ ដូច្នេះភាពជិតផែនដីរបស់ព្រះចន្ទឈ្នះដាច់!",
    "Tidal gradients scale inversely as distance cubed (1/r³), so proximity wins.",
  ),
  "les-g8-earth-10": chk(
    "chk-g8e-10",
    "រវាង El Niño និង La Niña តើមួយណានាំឱ្យអាកាសធាតុកម្ពុជាងាយជួប **ភ្លៀងធ្លាក់ច្រើននិងទឹកជំនន់**?",
    "Between El Niño and La Niña, which phase raises heavy monsoon rainfall and flood risk in Cambodia?",
    [
      ["La Niña (ឡានីញ៉ា)", "La Niña"],
      ["El Niño (អែលនីញ៉ូ)", "El Niño"],
      ["ទាំងពីរបង្កគ្រោះរាំងស្ងួតដូចគ្នា", "Both trigger severe drought"],
      ["គ្មានមួយណាទាក់ទងទឹកភ្លៀងទេ", "Neither affects rainfall"],
    ],
    "នៅកម្ពុជា៖ El Niño = ក្តៅរាំងស្ងួត; La Niña = ភ្លៀងជោគជាំនិងជំនន់។",
    "La Niña intensifies monsoon rains over Southeast Asia; El Niño dries them.",
  ),
  "les-g8-earth-11": chk(
    "chk-g8e-11",
    "តើការដាំទឹកអណ្តូងឱ្យពុះអាចកម្ចាត់ជាតិ **អាសេនិច (Arsenic)** ចេញពីទឹកផឹកបានទេ?",
    "Does boiling groundwater remove dissolved natural Arsenic?",
    [
      ["ទេ! ការដាំពុះហួតទឹកកាន់តែធ្វើឱ្យកំហាប់អាសេនិចកាន់តែខាប់ឡើង", "No! Boiling evaporates pure water and actually concentrates arsenic"],
      ["បាន ១០០% គ្រាន់តែពុះ ១០ វិនាទី", "Yes, completely in 10 seconds"],
      ["បាន ព្រោះអាសេនិចជាបាក់តេរី", "Yes, because arsenic is bacteria"],
      ["ដាំពុះប្រែអាសេនិចទៅជាវីតាមីន C", "Boiling converts arsenic into Vitamin C"],
    ],
    "ដាំពុះសម្លាប់មេរោគជីវៈបាន តែមិនហួតធាតុគីមីរលាយដូចអាសេនិចនិងអំបិលទេ!",
    "Boiling kills microbes, never non-volatile dissolved toxins like arsenic.",
  ),
  "les-g8-earth-u4-exam": chk(
    "chk-g8e-u4",
    "ក្នុងទឹកសាបទាំងអស់ $2.5\\%$ លើផែនដី តើទឹកសាបភាគច្រើនបំផុត ($\sim 69\\%$) ស្ថិតនៅឯណា?",
    "Of all freshwater on Earth (2.5%), where is the largest share (~69%) stored?",
    [
      ["ផ្ទាំងទឹកកកប៉ូល និងកំពូលភ្នំខ្ពស់ (Glaciers & Ice Caps)", "Glaciers and polar ice sheets"],
      ["ទន្លេមេគង្គនិងបឹងទន្លេសាប", "Rivers and surface lakes"],
      ["ពពកលើមេឃ", "Atmospheric clouds"],
      ["ក្នុងខ្លួនមនុស្ស", "Inside human bodies"],
    ],
    "ទឹកសាបជិត ៧០% កកនៅប៉ូលអង់តាក់ទិក-ហ្គ្រីនឡែន និង ៣០% នៅក្រោមដី!",
    "Nearly 69% of freshwater is frozen in ice sheets and ~30% sits in groundwater.",
  ),

  // Unit 5
  "les-g8-earth-05": chk(
    "chk-g8e-05",
    "ប្រៀបធៀប $CO_2$ ១ គីឡូក្រាម និង $CH_4$ ១ គីឡូក្រាមក្នុង ១០០ ឆ្នាំ តើឧស្ម័នណាទប់កម្តៅខ្លាំងជាងក្នុងមួយម៉ូលេគុល?",
    "Comparing equal masses over 100 years, which traps far more heat per kilogram: CO2 or Methane (CH4)?",
    [
      ["មេតាន $CH_4$ ទប់កម្តៅខ្លាំងជាង $CO_2$ ប្រមាណ ២៨ ដង", "Methane (CH4) is ~28× stronger at trapping heat than CO2"],
      ["$CO_2$ ខ្លាំងជាង $CH_4$ ១០០ ដង", "CO2 is 100× stronger"],
      ["ស្មើគ្នា ១ ទល់ ១", "Identical 1:1 warming potential"],
      ["$CH_4$ ធ្វើឱ្យផែនដីត្រជាក់", "Methane cools Earth"],
    ],
    "ម៉ូលេគុល $CH_4$ ស្រូបរលកអាំងហ្វ្រារ៉េដខ្លាំងណាស់ (GWP ≈ 28) តែ $CO_2$ នៅក្នុងខ្យល់យូរជាងច្រើន។",
    "Per kilogram, methane has ~28× higher 100-year global warming potential than CO2.",
  ),
  "les-g8-earth-12": chk(
    "chk-g8e-12",
    "តើស្រទាប់អូហ្សូន ($O_3$) ការពារជីវិតលើផែនដីដោយច្រោះរារាំងកាំរស្មីប្រភេទណា?",
    "Which harmful solar radiation does the stratospheric ozone layer filter out?",
    [
      ["កាំរស្មីអ៊ុលត្រាវីយូឡេ (UV-B និង UV-C)", "Ultraviolet radiation (UV-B & UV-C)"],
      ["រលកវិទ្យុ FM", "FM radio waves"],
      ["ពន្លឺពណ៌បៃតងសម្រាប់រុក្ខជាតិ", "Green light for plants"],
      ["កម្តៅអាំងហ្វ្រារ៉េដពីដី", "Terrestrial infrared heat"],
    ],
    "បើគ្មាន $O_3$ ច្រោះ UV ជីវិតលើដីគោកនឹងរងមហារីកស្បែកនិងការខូច DNA ធ្ងន់ធ្ងរ។",
    "Ozone blocks 97–99% of high-energy solar UV-B/UV-C radiation.",
  ),
  "les-g8-earth-05-p1": chk(
    "chk-g8e-05p1",
    "ទឹកកកសនៅតំបន់ប៉ូលរលាយបង្ហាញទឹកសមុទ្រពណ៌ខៀវចាស់ដែលស្រូបកម្តៅព្រះអាទិត្យកាន់តែច្រើន។ តើវាបង្កផលវិបាកអ្វី?",
    "When bright Arctic ice melts to expose dark ocean water absorbing more sunlight, what happens?",
    [
      ["ពន្លឿនកម្តៅផែនដីនិងការរលាយទឹកកកបន្ថែមទៀត (Ice-Albedo Feedback)", "Accelerates further warming and ice melt (positive Ice-Albedo Feedback)"],
      ["បង្កកសមុទ្រឡើងវិញភ្លាម", "Freezes Earth immediately"],
      ["កាត់បន្ថយឧស្ម័ន $CO_2$ អស់ពីខ្យល់", "Removes all CO2 instantly"],
      ["គ្មានឥទ្ធិពលលើកម្តៅទាល់តែសោះ", "Has zero thermal effect"],
    ],
    "ផ្ទៃងងឹត (Albedo ទាប) ស្រូបកម្តៅច្រើនជាងផ្ទៃទឹកកកសឆ្លុះពន្លឺ!",
    "Dark ocean absorbs solar energy while bright white ice reflects it.",
  ),
  "les-g8-earth-u5-exam": chk(
    "chk-g8e-u5",
    "ក្នុងគោលការណ៍ 3R ដើម្បីការពារធនធានធម្មជាតិ តើការយកដបកែវស្អាតទៅដាក់ទឹកប្រើឡើងវិញរាប់ចូលជំហានណា?",
    "Within the 3R framework, washing and refilling a durable glass water bottle belongs to:",
    [
      ["Reuse — ការប្រើប្រាស់ឡើងវិញ", "Reuse"],
      ["Landfill — ការកប់ចោល", "Landfill dumping"],
      ["CFC Emission — ការបញ្ចេញហ្គាស", "CFC venting"],
      ["Mining — ការជីករ៉ែថ្មី", "New mining"],
    ],
    "ប្រើវត្ថុដដែលឡើងវិញដោយមិនបាច់រំលាយកែច្នៃរោងចក្រ = Reuse!",
    "Reusing intact durable containers directly avoids single-use plastic waste.",
  ),
};

export const G8_EARTH_PRACTICE_EXERCISES: Record<string, PracticeExercise[]> = {
  // Unit 1
  "les-g8-earth-01": [
    ex(
      "ex-g8e01-1",
      "លំហាត់គណនា៖ ចលនាផ្លាកតិចតូនិច",
      "Plate Spreading Distance",
      "ផ្លាកអាមេរិកខាងជើង និងអឺរ៉ាស៊ីរំកិលឃ្លាតចេញពីគ្នាជាមធ្យម $2.5\\text{ cm/ឆ្នាំ}$។ តើក្នុងរយៈពេល $4\\,000\\,000\\text{ ឆ្នាំ}$ ចន្លោះមហាសមុទ្រអាត្លង់ទិកកើនបានប៉ុន្មានគីឡូម៉ែត្រ?",
      "North America and Eurasia diverge at ~2.5 cm/year. How many kilometers wider does the Atlantic grow in 4,000,000 years?",
      "d = 2.5\\text{ cm/yr} \\times 4\\,000\\,000\\text{ yr}",
      [
        ["100 km", "100 km"],
        ["10 km", "10 km"],
        ["1,000 km", "1,000 km"],
        ["1.0 km", "1.0 km"],
      ],
      "**ជំហានទី ១៖** $2.5 \\times 4\\,000\\,000 = 10\\,000\\,000\\text{ cm}$។\n**ជំហានទី ២៖** ចែក $100\\,000\\text{ cm/km}$ ⇒ $100\\text{ km}$!",
      "2.5 × 4,000,000 = 10,000,000 cm = 100,000 m = 100 km.",
      "អត្រារំកិលយឺតប៉ុនក្រចកដៃដុះ តែក្នុងពេលវេលាភូគព្ភសាស្ត្ររាប់លានឆ្នាំបង្កើតមហាសមុទ្រទាំងមូល!",
    ),
  ],
  "les-g8-earth-02": [
    ex(
      "ex-g8e02-1",
      "លំហាត់៖ អំព្លីទុយមាត្រដ្ឋានរិចទ័រ",
      "Richter Amplitude Scaling",
      "តើអំព្លីទុយរលករញ្ជួយដីកម្រិត $M = 8.0$ ធំជាងកម្រិត $M = 5.0$ ប៉ុន្មានដង?",
      "How many times larger is a Magnitude 8.0 earthquake's wave amplitude compared to a Magnitude 5.0 earthquake?",
      "\\text{Ratio} = 10^{8.0 - 5.0}",
      [
        ["1,000 ដង", "1,000×"],
        ["30 ដង", "30×"],
        ["3 ដង", "3×"],
        ["100 ដង", "100×"],
      ],
      "**ជំហានទី ១៖** $\\Delta M = 8.0 - 5.0 = 3.0$ កម្រិត។\n**ជំហានទី ២៖** អំព្លីទុយ $= 10^3 = 1\\,000$ ដង! (ថាមពល $31.6^3 \\approx 31\\,600$ ដង!)",
      "ΔM = 8.0 − 5.0 = 3.0 ⇒ wave amplitude scales by 10³ = 1,000×.",
      "មាត្រដ្ឋានរិចទ័រជាលោការីតគោល ១០ ទើបខុសតែ ៣ លេខក៏ធំជាង ១,០០០ ដងដែរ!",
    ),
  ],
  "les-g8-earth-02-p1": [
    ex(
      "ex-g8e02p1-1",
      "លំហាត់អនុវត្ត៖ ចម្ងាយស្ថានីយពី Δt",
      "Epicentral Radius from S-P Lag",
      "ស្ថានីយវាស់រលករញ្ជួយដីមួយទទួលបានរលក P មុនរលក S រយៈពេល $\\Delta t = 35\\text{ s}$។ ប្រើ $d \\approx 8\\Delta t$, តើអេពីសង់នៅឆ្ងាយប៉ុន្មានគីឡូម៉ែត្រ?",
      "A seismograph records S-waves arriving 35 s after P-waves. Using d ≈ 8 × Δt km, find the distance to the epicenter:",
      "d \\approx 35\\text{ s} \\times 8\\text{ km/s}",
      [
        ["280 km", "280 km"],
        ["43 km", "43 km"],
        ["4.37 km", "4.37 km"],
        ["350 km", "350 km"],
      ],
      "**ជំហានទី ១៖** $d \\approx 35 \\times 8 = 280\\text{ km}$ ជាកាំរង្វង់ជុំវិញស្ថានីយនោះ។",
      "35 × 8 = 280 km radius centered on the seismic station.",
      "ប្រសព្វរង្វង់ទាំង ៣ ស្ថានីយផ្តល់ទីតាំងអេពីសង់ពិត!",
    ),
  ],
  "les-g8-earth-u1-exam": [
    ex(
      "ex-g8eu1-1",
      "វិញ្ញាសាជំពូក ១៖ គូព្រំដែន-ដីបង្កើត",
      "Plate Boundary Matching",
      "តើគូណាមួយត្រឹមត្រូវសម្រាប់សំបកមហាសមុទ្រមុជក្រោមទ្វីបអាមេរិកខាងត្បូងបង្កើតជួរភ្នំភ្លើង Andes?",
      "Which boundary process creates the Peru-Chile deep ocean trench and Andes volcanoes?",
      "\\text{Dense Basalt} \\rightarrow\\leftarrow \\text{Granite}",
      [
        ["Subduction (Convergent មហាសមុទ្របុកទ្វីប)", "Oceanic-Continental Convergent Subduction"],
        ["Divergent Spreading Ridge", "Divergent Rift"],
        ["Transform Strike-Slip", "Transform Fault"],
        ["Continental-Continental Collision", "Continental-Continental Only"],
      ],
      "**ជំហានទី ១៖** សំបកបាហ្សាល់មហាសមុទ្រធ្ងន់ ($\\rho \\approx 3.0$) មុជក្រោមអាមេរិកខាងត្បូង ($\\rho \\approx 2.7$) បង្កើតជ្រោះនិងម៉ាក់ម៉ា Andes!",
      "Denser oceanic Nazca plate subducts beneath South America, melting mantle to feed Andes volcanoes.",
      "តំបន់មុជចុះគឺជាផ្នែកសកម្មបំផុតនៃខ្សែក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក។",
    ),
  ],

  // Unit 2
  "les-g8-earth-06": [
    ex(
      "ex-g8e06-1",
      "លំហាត់៖ កំណត់ប្រភេទសិលា",
      "Igneous Grain Size Drill",
      "ក្រុមភូគព្ភវិទូជីកឃើញថ្មរឹងមួយមានគ្រីស្តាល់ធំៗមើលឃើញច្បាស់នៅជម្រៅ ៣ គីឡូម៉ែត្រ ជិតអាងម៉ាក់ម៉ាចាស់។ តើវាជាសិលាអ្វី?",
      "Geologists uncover a coarse-grained crystalline rock cooled slowly 3 km underground. Identify its rock classification:",
      "\\text{Slow Cooling Underground}",
      [
        ["សិលាភ្នំភ្លើងក្នុង (Intrusive Igneous, ឧ. Granite)", "Intrusive Igneous Rock (e.g., Granite)"],
        ["សិលាភ្នំភ្លើងក្រៅ (Extrusive Basalt)", "Extrusive Basalt"],
        ["សិលាដីល្បាប់ថ្មភក់", "Sedimentary Sandstone"],
        ["ធ្យូងថ្ម", "Coal"],
      ],
      "**ជំហានទី ១៖** ចុះត្រជាក់យឺតក្នុងសំបកដីផ្តល់ពេលគ្រប់គ្រាន់ឱ្យអាតូមរៀបជាគ្រីស្តាល់ធំៗ (Intrusive/Plutonic)។",
      "Slow underground cooling grows large crystals characteristic of intrusive granite.",
      "ថ្មក្រានីតរឹងមាំប្រើធ្វើតុថ្ម ក្បាលសសរ និងគ្រឹះស្ពានធំៗ។",
    ),
  ],
  "les-g8-earth-07": [
    ex(
      "ex-g8e07-1",
      "លំហាត់៖ តេស្ត Mohs បីដំណាក់កាល",
      "Field Mohs Range Drill",
      "រ៉ែ Z អាចឆ្កូត Calcite ($H=3$) បាន ហើយកាក់ទង់ដែង ($H=3.5$) មិនអាចឆ្កូត Z បានទេ; ប៉ុន្តែ Z ត្រូវ Fluorite ($H=4$) ឆ្កូតបាន។ តើភាពរឹង Z នៅចន្លោះណា?",
      "Mineral Z scratches Calcite (H=3), resists a copper coin (H=3.5), yet gets scratched by Fluorite (H=4). Estimate H_Z:",
      "3.5 < H_Z < 4.0",
      [
        ["ប្រហែល 3.5 ដល់ 4.0", "Between 3.5 and 4.0"],
        ["ទន់ជាង Talc (1.0)", "Softer than 1.0"],
        ["រឹងស្មើ Quartz (7.0)", "Equal to Quartz (7.0)"],
        ["រឹងស្មើ Diamond (10.0)", "Equal to Diamond (10.0)"],
      ],
      "**ជំហានទី ១៖** $Z$ ធន់នឹងកាក់ $3.5$ តែចាញ់ Fluorite $4.0 \\Rightarrow 3.5 < H_Z < 4.0$។",
      "Between copper (3.5) and fluorite (4.0) narrows hardness to 3.5–4.0.",
      "វិធីដង្កៀបចន្លោះលើមាត្រដ្ឋាន Mohs ងាយស្រួលអនុវត្តនៅទីវាល។",
    ),
  ],
  "les-g8-earth-03": [
    ex(
      "ex-g8e03-1",
      "លំហាត់៖ បែងចែក Weathering vs Erosion",
      "Process Identification Drill",
      "ក្រោយទឹកភ្លៀងអាស៊ីតរំលាយថ្មកំបោរជាកម្ទេចល្បាប់ ទឹកស្ទឹងកំពតហូរនាំកម្ទេចនោះចុះទៅសមុទ្រ។ តើដំណើរហូរនាំនោះហៅថាអ្វី?",
      "After rain dissolves limestone, river currents carry sediment downstream to the Gulf. What process is the transport?",
      "\\text{Weathering} \\to \\text{Erosion} \\to \\text{Deposition}",
      [
        ["ដំណឹកនាំ / សំណឹក (Erosion)", "Erosion"],
        ["ការកកម៉ាក់ម៉ា (Cooling)", "Magma cooling"],
        ["ការបំបែកបំលែង (Metamorphism)", "Metamorphism"],
        ["អូស្មូសកោសិកា", "Cellular osmosis"],
      ],
      "**ជំហានទី ១៖** រំលាយនៅកន្លែង = Weathering; **ដឹកជញ្ជូនហូរទៅមុខ** = **Erosion**; ឈប់កកនៅបាតឆ្នេរ = Deposition!",
      "Movement/transport of weathered rock fragments by river current is Erosion.",
      "លំដាប់ទាំង ៣ សម្រួលសណ្ឋានដីផែនដីឥតឈប់ឈរ។",
    ),
  ],
  "les-g8-earth-u2-exam": [
    ex(
      "ex-g8eu2-1",
      "វិញ្ញាសាជំពូក ២៖ តេស្តរ៉ែចុងក្រោយ",
      "Field Geology Case Study",
      "ត្បូងមួយនៅប៉ៃលិនឆ្កូតក្វាត ($H=7$) បានយ៉ាងស្រួល តែត្រូវពេជ្រ ($H=10$) ឆ្កូតបាន។ តើវាជារ៉ែអ្វី?",
      "A gemstone from Pailin scratches Quartz (H=7) yet is scratched by Diamond (H=10). Which mineral is it?",
      "7 < H \\le 9 < 10",
      [
        ["Corundum (H=9: ត្បូងទទឹម / កណ្តៀង)", "Corundum (H=9: Ruby/Sapphire)"],
        ["Calcite (H=3)", "Calcite (H=3)"],
        ["Gypsum (H=2)", "Gypsum (H=2)"],
        ["Talc (H=1)", "Talc (H=1)"],
      ],
      "**ជំហានទី ១៖** ទទឹមនិងកណ្តៀងប៉ៃលិនគឺជាប្រភេទ Corundum មានភាពរឹង Mohs = 9 (រឹងជាងក្វាត 7, ទន់ជាងពេជ្រ 10)។",
      "Pailin rubies and sapphires are Corundum (Mohs 9), neatly between 7 and 10.",
      "ភាពរឹង 9 ធ្វើឱ្យត្បូងកណ្តៀងធន់នឹងសំណឹកខ្សាច់ប្រើប្រាស់គ្រឿងអលង្ការនិងនាឡិកា!",
    ),
  ],

  // Unit 3
  "les-g8-earth-08": [
    ex(
      "ex-g8e08-1",
      "លំហាត់៖ សីតុណ្ហភាពកំពូលភ្នំគូលែន",
      "Kulen Altitude Temp Calc",
      "ក្រុងសៀមរាប ($h=0\\text{ km}$) មានសីតុណ្ហភាព $34^\\circ\\text{C}$។ បើអ្នកឡើងដល់កំពូលភ្នំកម្ពស់ $1.6\\text{ km}$ តើសីតុណ្ហភាពខ្យល់ស្មើប៉ុន្មាន?",
      "Siem Reap valley is 34°C. Calculate air temperature at 1.6 km altitude using -6.5°C/km:",
      "T = 34 - (6.5 \\times 1.6)",
      [
        ["23.6°C", "23.6°C"],
        ["27.5°C", "27.5°C"],
        ["44.4°C", "44.4°C"],
        ["18.0°C", "18.0°C"],
      ],
      "**ជំហានទី ១៖** បរិមាណថយ $= 6.5 \\times 1.6 = 10.4^\\circ\\text{C}$។\n**ជំហានទី ២៖** $34 - 10.4 = 23.6^\\circ\\text{C}$!",
      "6.5 × 1.6 = 10.4°C drop; 34 − 10.4 = 23.6°C.",
      "ហេតុនេះតំបន់ភ្នំនិងខ្ពង់រាបតែងមានអាកាសធាតុត្រជាក់ស្រួលជាងវាលទំនាប។",
    ),
  ],
  "les-g8-earth-09": [
    ex(
      "ex-g8e09-1",
      "លំហាត់៖ អានគម្លាតសម្ពាធអាកាស",
      "Isobar Gradient Comparison",
      "ទីតាំង A មានសម្ពាធ $1020\\text{ hPa}$ និងទីតាំង B នៅចម្ងាយ $200\\text{ km}$ មាន $996\\text{ hPa}$។ តើខ្យល់បក់ពីណាទៅណា?",
      "City A measures 1020 hPa while City B sits at 996 hPa. Which direction does the surface wind blow?",
      "\\text{Wind: } H \\to L",
      [
        ["ពីទីតាំង A (H: 1020 hPa) → ទៅទីតាំង B (L: 996 hPa)", "From A (High 1020 hPa) toward B (Low 996 hPa)"],
        ["ពីទីតាំង B → ទៅទីតាំង A", "From B toward A"],
        ["ខ្យល់នៅស្ងៀមឈឹង", "Zero wind motion"],
        ["ឡើងលើទាំងពីរដោយគ្មានបក់", "Straight up only"],
      ],
      "**ជំហានទី ១៖** $1020 > 996$ ⇒ A ជាសម្ពាធខ្ពស់ (H), B ជាសម្ពាធទាប (L)។\n**ជំហានទី ២៖** ខ្យល់តែងបក់ពី **$A (H) \\to B (L)$**!",
      "1020 > 996 means A is higher pressure, so wind blows from A to B.",
      "គម្លាត $24\\text{ hPa}$ ក្នុងចម្ងាយ $200\\text{ km}$ ជាគម្លាតចោតបង្កខ្យល់បក់ខ្លាំង។",
    ),
  ],
  "les-g8-earth-08-p1": [
    ex(
      "ex-g8e08p1-1",
      "លំហាត់៖ គណនាកម្ពស់ឡើងភ្នំពីទែម៉ូម៉ែត្រ",
      "Thermometer Altimeter Drill",
      "អ្នកឡើងភ្នំវាស់បាន $30^\\circ\\text{C}$ នៅជើងភ្នំ និង $10.5^\\circ\\text{C}$ នៅកំពូលភ្នំ។ តើភ្នំនោះមានកម្ពស់ប៉ុន្មានគីឡូម៉ែត្រ?",
      "Hikers measure 30°C at a mountain base and 10.5°C at the summit. How tall is the mountain (-6.5°C/km)?",
      "h = \\frac{T_0 - T_h}{6.5}",
      [
        ["3.0 km (3,000 m)", "3.0 km (3,000 m)"],
        ["1.95 km", "1.95 km"],
        ["6.5 km", "6.5 km"],
        ["2.0 km", "2.0 km"],
      ],
      "**ជំហានទី ១៖** គម្លាតសីតុណ្ហភាព $= 30 - 10.5 = 19.5^\\circ\\text{C}$។\n**ជំហានទី ២៖** $h = 19.5 / 6.5 = 3.0\\text{ km}$!",
      "ΔT = 30 − 10.5 = 19.5°C; 19.5 / 6.5 = 3.0 km height.",
      "វិធីនេះបង្ហាញពីទំនាក់ទំនងលីនេអ៊ែរច្បាស់លាស់រវាងកម្ពស់និងសីតុណ្ហភាពក្នុង Troposphere។",
    ),
  ],
  "les-g8-earth-u3-exam": [
    ex(
      "ex-g8eu3-1",
      "វិញ្ញាសាជំពូក ៣៖ សីតុណ្ហភាពចម្រុះស្រទាប់",
      "Atmosphere Profile Matching",
      "តើស្រទាប់បរិយាកាស ២ ណាដែលសីតុណ្ហភាព **ថយចុះ** តាមកម្ពស់ (ត្រជាក់ទៅៗ)?",
      "In which two atmospheric layers does temperature generally DECREASE as altitude increases?",
      "\\downarrow T \\text{ with } \\uparrow h",
      [
        ["Troposphere (ជាន់ ១) និង Mesosphere (ជាន់ ៣)", "Troposphere (Layer 1) and Mesosphere (Layer 3)"],
        ["Stratosphere (ជាន់ ២) និង Thermosphere (ជាន់ ៤)", "Stratosphere (2) and Thermosphere (4)"],
        ["Troposphere និង Stratosphere", "Troposphere and Stratosphere"],
        ["Thermosphere និង Exosphere", "Thermosphere and Exosphere"],
      ],
      "**ជំហានទី ១៖** សីតុណ្ហភាពឆ្លាស់គ្នា៖ ១ Troposphere (ចុះ), ២ Stratosphere (ឡើង), ៣ Mesosphere (ចុះដល់ -90°C), ៤ Thermosphere (ឡើង)!",
      "Layers alternate: 1 Troposphere (cools), 2 Stratosphere (warms), 3 Mesosphere (cools), 4 Thermosphere (warms).",
      "ចំណេះដឹងនេះជាសំណួរចេញញឹកញាប់ក្នុងការប្រឡងជ្រើសរើសសិស្សពូកែផែនដីវិទ្យា!",
    ),
  ],

  // Unit 4
  "les-g8-earth-04": [
    ex(
      "ex-g8e04-1",
      "លំហាត់៖ កំហាប់អំបិលស្រែអំបិលកំពត",
      "Salinity Salt Mass Yield",
      "ទឹកសមុទ្រឈូងសមុទ្រថៃមានកំហាប់អំបិល $34\\text{ g/L}$។ បើបូមចូលស្រែអំបិល $500\\text{ L}$ រួចហាលថ្ងៃរហូតហួតទឹកអស់ តើទទួលបានអំបិលប៉ុន្មានគីឡូក្រាម?",
      "Seawater at 34 g/L fills a 500 L solar evaporation pan. How many kilograms of salt crystallize when dried?",
      "m = 34\\text{ g/L} \\times 500\\text{ L}",
      [
        ["17 kg", "17 kg"],
        ["170 kg", "170 kg"],
        ["1.7 kg", "1.7 kg"],
        ["34 kg", "34 kg"],
      ],
      "**ជំហានទី ១៖** $34 \\times 500 = 17\\,000\\text{ g}$។\n**ជំហានទី ២៖** បំប្លែងជាគីឡូក្រាម $17\\,000 / 1\\,000 = 17\\text{ kg}$!",
      "34 g/L × 500 L = 17,000 g = 17 kg sea salt.",
      "ព្រះអាទិត្យក្តៅក្នុងរដូវប្រាំងផ្តល់ថាមពលឥតគិតថ្លៃបង្កើតគ្រីស្តាល់អំបិលកំពតល្បីល្បាញ!",
    ),
  ],
  "les-g8-earth-10": [
    ex(
      "ex-g8e10-1",
      "លំហាត់៖ ព្យាករណ៍ ENSO កសិកម្ម",
      "ENSO Agricultural Decision",
      "ការព្យាករណ៍សកលប្រាប់ថានឹងមាន **El Niño ខ្លាំង** ចូលដល់ឆ្នាំ ២០២៦–២០២៧។ តើក្រសួងធនធានទឹកនិងកសិករកម្ពុជាគួរណែនាំអ្វី?",
      "Global buoys predict a strong El Niño developing. What guidance should Cambodian agricultural planners prioritize?",
      "\\text{El Niño} \\Rightarrow \\downarrow\\text{Rain Risk}",
      [
        ["ស្តុកទឹកក្នុងអាងទុកជាមុន និងប្រើពូជស្រូវខ្លីធន់នឹងភាពរាំងស្ងួត", "Fill reservoirs early and promote short-duration drought-tolerant rice"],
        ["បើកទ្វារទឹកចោលទទេទាំងអស់", "Drain all irrigation canals immediately"],
        ["ដាំតែដំណាំត្រូវការទឹកជន់ជ្រៅ", "Switch purely to deepwater flood rice"],
        ["ត្រៀមទប់ទល់ព្យុះទឹកកក", "Prepare snowplows"],
      ],
      "**ជំហានទី ១៖** នៅកម្ពុជា El Niño កាត់បន្ថយខ្យល់មូសុងនាំភាពរាំងស្ងួត ⇒ ត្រូវសន្សំទឹកនិងរើសពូជធន់ប្រាំង!",
      "Because El Niño suppresses SE Asian monsoons, water conservation and drought-tolerant crops cut losses.",
      "វិទ្យាសាស្ត្រមហាសមុទ្រប៉ាស៊ីហ្វិកជួយការពារសន្តិសុខស្បៀងនៅវាលស្រែកម្ពុជា។",
    ),
  ],
  "les-g8-earth-11": [
    ex(
      "ex-g8e11-1",
      "លំហាត់៖ តុល្យភាពទឹកសាបសរុប",
      "Liquid Freshwater Fraction",
      "ភពផែនដីមានទឹកសាប $2.5\\%$ ប៉ុន្តែ $\\sim 69\\%$ កកនៅប៉ូល និង $\\sim 30\\%$ នៅក្រោមដី។ តើទឹកទន្លេ-បឹងលើផ្ទៃដីមានប្រហែលប៉ុន្មានភាគរយនៃទឹកសាប?",
      "Out of Earth's freshwater, ~69% is frozen and ~30% is underground. About what fraction remains in surface rivers & lakes?",
      "100\\% - (69\\% + 30\\%)",
      [
        ["ប្រមាណ 1% (ឬ <1% នៃទឹកសាប!)", "Only ~1% of freshwater"],
        ["50% នៃទឹកសាប", "50% of freshwater"],
        ["25% នៃទឹកសាប", "25% of freshwater"],
        ["75% នៃទឹកសាប", "75% of freshwater"],
      ],
      "**ជំហានទី ១៖** $100\\% - 99\\% = 1\\%$ ប៉ុណ្ណោះ! (ធៀបនឹងទឹកសរុបលើផែនដី គឺត្រឹម $\\sim 0.007\\%$ ប៉ុណ្ណោះ!)",
      "69% ice + 30% groundwater leaves only ~1% of freshwater in rivers and lakes.",
      "តួលេខដ៏តូចនេះពន្យល់ថាហេតុអ្វីទន្លេមេគង្គនិងបឹងទន្លេសាបមានតម្លៃមហាសាល!",
    ),
  ],
  "les-g8-earth-u4-exam": [
    ex(
      "ex-g8eu4-1",
      "វិញ្ញាសាជំពូក ៤៖ ប្រៀបធៀបកម្រិតជំនោរ",
      "Spring vs Neap Tide Timing",
      "ថ្ងៃនេះជាថ្ងៃ **ដាច់ខែ (New Moon)** មានជំនោរជោរ $3.4\\text{ m}$ និងនាច $0.4\\text{ m}$ (គម្លាត $3.0\\text{ m}$)។ តើ ៧ ថ្ងៃក្រោយ (ថ្ងៃ ៨ កើត) គម្លាតជំនោរនឹងប្រែប្រួលបែបណា?",
      "Today is New Moon with a 3.0 m tidal range (Spring Tide). Seven days later (First Quarter), how does the range change?",
      "\\text{Day 0: }180^\\circ \\to \\text{Day 7: }90^\\circ",
      [
        ["ថយចុះតូចជាង $3.0\\text{ m}$ ព្រោះចូលដល់ **Neap Tide** ($90^\\circ$)", "Decreases well below 3.0 m because it enters a perpendicular Neap Tide"],
        ["កើនឡើងដល់ $10\\text{ m}$", "Surges to 10 m"],
        ["ទឹកឈប់ឡើង-ស្រករយៈពេល ១ ខែ", "All tides vanish for a month"],
        ["រក្សាតម្លៃ $3.0\\text{ m}$ ដដែល", "Remains identical at 3.0 m"],
      ],
      "**ជំហានទី ១៖** រំលង ៧ ថ្ងៃ ($\\frac{1}{4}$ ខែចន្ទគតិ) ព្រះចន្ទផ្លាស់ទីពីជួរ $180^\\circ$ (Spring) ទៅមុំកែង $90^\\circ$ (Neap Tide) ⇒ គម្លាតថយចុះ!",
      "One quarter-month (7 days) shifts alignment from 180° Spring to 90° Neap, reducing tidal range.",
      "វដ្តជំនោរ Spring ↔ Neap ឆ្លាស់គ្នារៀងរាល់ ៧ ថ្ងៃម្តង។",
    ),
  ],

  // Unit 5
  "les-g8-earth-05": [
    ex(
      "ex-g8e05-1",
      "លំហាត់៖ កម្តៅខុសគ្នានៃឥទ្ធិពលផ្ទះកញ្ចក់",
      "Natural Greenhouse Boost Calc",
      "ផែនដីគ្មានផ្ទះកញ្ចក់ធម្មជាតិមានសីតុណ្ហភាព $-18^\\circ\\text{C}$ ហើយដោយសារផ្ទះកញ្ចក់ធម្មជាតិផែនដីមាន $+15^\\circ\\text{C}$។ តើផ្ទះកញ្ចក់ធម្មជាតិជួយផ្តល់ភាពកក់ក្តៅប៉ុន្មានអង្សា?",
      "Without greenhouse gases Earth would average -18°C instead of +15°C. How many °C does the natural greenhouse warm Earth?",
      "\\Delta T = 15 - (-18)",
      [
        ["+33°C", "+33°C"],
        ["+3°C", "+3°C"],
        ["-3°C", "-3°C"],
        ["+15°C", "+15°C"],
      ],
      "**ជំហានទី ១៖** $\\Delta T = 15 - (-18) = 15 + 18 = 33^\\circ\\text{C}$!",
      "15 − (−18) = +33°C natural warming blanket.",
      "ប្រសិនបើគ្មាន +33°C នេះ មហាសមុទ្រនឹងកកស្ទើរទាំងអស់ គ្មានជីវិតស្មុគស្មាញដូចសព្វថ្ងៃទេ!",
    ),
  ],
  "les-g8-earth-12": [
    ex(
      "ex-g8e12-1",
      "លំហាត់៖ ប្រសិទ្ធភាពឧស្ម័នជីវៈ vs កាប់អុស",
      "Energy & Ozone Safety Drill",
      "សាលារៀនមួយចង់កាត់បន្ថយវិក្កយបត្រភ្លើងដែលផលិតពីធ្យូងថ្ម និងការពារបរិស្ថាន។ តើជម្រើសប្រភពថាមពលណាកកើតឡើងវិញនិងគ្មានការបញ្ចេញ $CO_2$ ពេលដំណើរការ?",
      "A Cambodian school wants clean zero-emission electricity from renewable energy. Which installation fits best?",
      "\\text{Clean Renewable Power}",
      [
        ["ដំឡើងផ្ទាំងពន្លឺព្រះអាទិត្យលើដំបូល (Rooftop Solar PV)", "Install Rooftop Solar Photovoltaic (PV) panels"],
        ["ទិញម៉ាស៊ីនភ្លើងប្រេងម៉ាស៊ូតចាស់", "Run an old diesel generator"],
        ["ដុតសំរាមប្លាស្ទិកដាំទឹក", "Burn plastic waste for steam"],
        ["បង្ហូរហ្គាស CFC ចាស់ចូលថ្នាក់", "Vent legacy CFC coolants"],
      ],
      "**ជំហានទី ១៖** ថាមពលសូឡាកកើតឡើងវិញរាល់ថ្ងៃពីព្រះអាទិត្យ គ្មានផ្សែង $CO_2$ និងប្រើបាន ២៥+ ឆ្នាំ!",
      "Rooftop solar PV harvests abundant Cambodian sunlight with zero operational carbon emissions.",
      "សាលារៀនបៃតងជាគំរូអនុវត្តថាមពលស្អាតដ៏ល្អក្នុងសហគមន៍។",
    ),
  ],
  "les-g8-earth-05-p1": [
    ex(
      "ex-g8e05p1-1",
      "លំហាត់៖ គណនាផលប៉ះពាល់សន្សំកាបូន",
      "Annual Carbon Reduction Calc",
      "បើបន្ទះសូឡាលើដំបូលកាត់បន្ថយ $CO_2$ បាន $85\\text{ kg/ខែ}$ តើក្នុងរយៈពេល **២ ឆ្នាំ (២៤ ខែ)** កាត់បន្ថយបានសរុបប៉ុន្មានគីឡូក្រាម?",
      "If rooftop solar cuts CO2 emissions by 85 kg/month, how many kg are avoided over 2 years (24 months)?",
      "m_{CO_2} = 85 \\times 24",
      [
        ["2,040 kg (~2.04 តោន)", "2,040 kg (~2.04 metric tons)"],
        ["1,020 kg", "1,020 kg"],
        ["850 kg", "850 kg"],
        ["204 kg", "204 kg"],
      ],
      "**ជំហានទី ១៖** $85 \\times 24 = 2\\,040\\text{ kg} = 2.04\\text{ metric tons}$!",
      "85 kg/month × 24 months = 2,040 kg (2.04 metric tons CO2 avoided).",
      "ចំនួននេះស្មើនឹងការស្រូបកាបូនរបស់ដើមឈើធំប្រមាណ ៨០–១០០ ដើមក្នុង ១ ឆ្នាំ!",
    ),
  ],
  "les-g8-earth-u5-exam": [
    ex(
      "ex-g8eu5-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨៖ សំយោគតួលេខផែនដីវិទ្យា",
      "Final Exam Multi-Unit Calculation",
      "ភ្នំមួយខ្ពស់ $2.0\\text{ km}$ (ជើងភ្នំ $30^\\circ\\text{C}$) ហើយស្ថានីយចាប់រញ្ជួយដីវាស់ $\\Delta t = 10\\text{ s}$ ($d \\approx 8\\Delta t$)។ តើកំពូលភ្នំមានសីតុណ្ហភាពប៉ុន្មាន និងចម្ងាយអេពីសង់ប៉ុន្មាន?",
      "A peak is 2.0 km tall (30°C base), and its seismograph logs S-P lag Δt = 10 s (d ≈ 8Δt). Find summit temp and epicenter distance:",
      "T = T_0 - 6.5h,\\; d \\approx 8\\Delta t",
      [
        ["17°C និង 80 km", "17°C and 80 km"],
        ["23.5°C និង 18 km", "23.5°C and 18 km"],
        ["17°C និង 1.25 km", "17°C and 1.25 km"],
        ["43°C និង 80 km", "43°C and 80 km"],
      ],
      "**ជំហានទី ១៖** សីតុណ្ហភាព $= 30 - (6.5 \\times 2) = 30 - 13 = 17^\\circ\\text{C}$។\n**ជំហានទី ២៖** ចម្ងាយ $= 8 \\times 10 = 80\\text{ km}$!",
      "T = 30 − 13 = 17°C; d = 8 × 10 = 80 km.",
      "អបអរសាទរ! អ្នកត្រៀមខ្លួនរួចជាស្រេចសម្រាប់ផែនដីវិទ្យា ថ្នាក់ទី ៩!",
    ),
  ],
};

export function getG8EarthInlinePractice(
  lessonId: string,
): PracticeExercise[] | null {
  return G8_EARTH_PRACTICE_EXERCISES[lessonId] || null;
}
