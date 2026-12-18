// ==============================================================================
// ScienceKH — Grade 8 Physics Inline Concept Checks & Practice Exercises
// Distinct from 6-Stage Quiz Decks (All 21 Grade 8 Physics Blocks, MoEYS Aligned)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G8_PHYSICS_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1
  "les-g8-phys-06": chk(
    "chk-g8p-06",
    "បម្លែងល្បឿន 54 km/h ទៅជាខ្នាត m/s ៖",
    "Convert 54 km/h to m/s:",
    [
      ["15 m/s", "15 m/s"],
      ["194.4 m/s", "194.4 m/s"],
      ["5.4 m/s", "5.4 m/s"],
      ["20 m/s", "20 m/s"],
    ],
    "54 ÷ 3.6 = 15 m/s។",
    "54 ÷ 3.6 = 15 m/s.",
  ),
  "les-g8-phys-07": chk(
    "chk-g8p-07",
    "វត្ថុមួយមានម៉ាស 5 kg នៅលើផែនដី (g = 10 m/s²)។ រកទម្ងន់របស់វា៖",
    "Find the weight of a 5 kg object on Earth (use g = 10 m/s²):",
    [
      ["50 N", "50 N"],
      ["5 N", "5 N"],
      ["0.5 N", "0.5 N"],
      ["500 N", "500 N"],
    ],
    "P = m × g = 5 × 10 = 50 N។",
    "P = m × g = 5 × 10 = 50 N.",
  ),
  "les-g8-phys-06-p1": chk(
    "chk-g8p-06p1",
    "ជម្រាលនៃក្រាបចម្ងាយ-ពេល (d-t) តំណាងឱ្យបរិមាណរូបវិទ្យាអ្វី?",
    "What physical quantity does the slope of a distance-time (d-t) graph represent?",
    [
      ["ល្បឿន (v)", "Speed (v)"],
      ["សំទុះ (a)", "Acceleration (a)"],
      ["ទម្ងន់ (P)", "Weight (P)"],
      ["កម្លាំង (F)", "Force (F)"],
    ],
    "ជម្រាល = Δd / Δt = ល្បឿន v។",
    "Slope = Δd / Δt = speed v.",
  ),
  "les-g8-phys-u1-exam": chk(
    "chk-g8p-u1",
    "ទម្លាក់ថ្មសេរី (g = 10 m/s²) រយៈពេល 2 s។ តើវាមានល្បឿនប៉ុន្មាន m/s?",
    "A stone falls freely from rest (g = 10 m/s²) for 2 s. Find its speed:",
    [
      ["20 m/s", "20 m/s"],
      ["10 m/s", "10 m/s"],
      ["40 m/s", "40 m/s"],
      ["5 m/s", "5 m/s"],
    ],
    "v = g · t = 10 × 2 = 20 m/s។",
    "v = g · t = 10 × 2 = 20 m/s.",
  ),

  // Unit 2
  "les-g8-phys-01": chk(
    "chk-g8p-01",
    "កម្លាំង 200 N សង្កត់កែងលើផ្ទៃ 0.5 m²។ គណនាសម្ពាធ P ៖",
    "A 200 N force presses on 0.5 m². Calculate pressure P:",
    [
      ["400 Pa", "400 Pa"],
      ["100 Pa", "100 Pa"],
      ["40 Pa", "40 Pa"],
      ["200.5 Pa", "200.5 Pa"],
    ],
    "P = F / S = 200 ÷ 0.5 = 400 Pa។",
    "P = 200 ÷ 0.5 = 400 Pa.",
  ),
  "les-g8-phys-02": chk(
    "chk-g8p-02",
    "ដុំឈើទម្ងន់ 12 N អណ្តែតលំនឹងលើផ្ទៃទឹក។ រកកម្លាំងរុញអាកស៊ីម៉ែត F_A ៖",
    "A 12 N wooden block floats quietly on water. What is the buoyant force F_A?",
    [
      ["12 N", "12 N"],
      ["0 N", "0 N"],
      ["24 N", "24 N"],
      ["6 N", "6 N"],
    ],
    "ពេលអណ្តែតលំនឹង កម្លាំងរុញឡើងលើស្មើទម្ងន់វត្ថុ៖ F_A = 12 N។",
    "In floating equilibrium, F_A equals object weight = 12 N.",
  ),
  "les-g8-phys-01-p1": chk(
    "chk-g8p-01p1",
    "នៅជម្រៅទឹកសាប 3 m (ρ = 1000, g = 10) គណនាសម្ពាធសន្ទនីយ៍៖",
    "Find water gauge pressure at 3 m depth (ρ = 1000 kg/m³, g = 10 m/s²):",
    [
      ["30,000 Pa (30 kPa)", "30,000 Pa (30 kPa)"],
      ["3,000 Pa", "3,000 Pa"],
      ["300,000 Pa", "300,000 Pa"],
      ["300 Pa", "300 Pa"],
    ],
    "P = ρgh = 1000 × 10 × 3 = 30,000 Pa។",
    "P = 1000 × 10 × 3 = 30,000 Pa.",
  ),
  "les-g8-phys-03": chk(
    "chk-g8p-03",
    "រុញប្រអប់ដោយកម្លាំង 30 N បានចម្ងាយ 4 m តាមទិសកម្លាំង។ គណនាការងារ W ៖",
    "Push a box with 30 N over 4 m along the force direction. Find work W:",
    [
      ["120 J", "120 J"],
      ["7.5 J", "7.5 J"],
      ["34 J", "34 J"],
      ["240 J", "240 J"],
    ],
    "W = F · d = 30 × 4 = 120 J។",
    "W = 30 × 4 = 120 J.",
  ),
  "les-g8-phys-u2-exam": chk(
    "chk-g8p-u2",
    "ម៉ាស៊ីនបំពេញការងារ 2,400 J ក្នុងពេល 8 s។ គណនាអានុភាព P ៖",
    "An engine performs 2,400 J of work in 8 s. Find power P:",
    [
      ["300 W", "300 W"],
      ["19,200 W", "19,200 W"],
      ["2,408 W", "2,408 W"],
      ["30 W", "30 W"],
    ],
    "P = W / t = 2,400 ÷ 8 = 300 W។",
    "P = 2,400 ÷ 8 = 300 W.",
  ),

  // Unit 3
  "les-g8-phys-04": chk(
    "chk-g8p-04",
    "របៀបបញ្ជូនកម្តៅណាដែលកើតឡើងដោយសារភាពខុសគ្នានៃដង់ស៊ីតេសន្ទនីយ៍ (ក្តៅហើរឡើង ត្រជាក់ចុះក្រោម)?",
    "Which heat transfer mode occurs when warm fluid rises and cool fluid sinks?",
    [
      ["ចរន្តវិលវល់ (Convection)", "Convection"],
      ["បន្សាយ (Conduction)", "Conduction"],
      ["វិទ្យុសកម្ម (Radiation)", "Radiation"],
      ["ការបំបែកអេឡិចត្រុង", "Electron scattering"],
    ],
    "ចរន្តវិលវល់កើតឡើងក្នុងរាវនិងឧស្ម័នដោយសារដង់ស៊ីតេប្រែប្រួលតាមសីតុណ្ហភាព។",
    "Convection circulates fluids via buoyancy differences.",
  ),
  "les-g8-phys-08": chk(
    "chk-g8p-08",
    "ប៉ូលណានៃមេដែក២ ទាក់ទាញគ្នាទៅវិញទៅមក?",
    "Which pair of magnetic poles attract one another?",
    [
      ["ប៉ូល N និងប៉ូល S (ប៉ូលផ្ទុយគ្នា)", "North (N) and South (S)"],
      ["ប៉ូល N និងប៉ូល N", "N and N"],
      ["ប៉ូល S និងប៉ូល S", "S and S"],
      ["គ្មានប៉ូលទាញគ្នាទេ", "None"],
    ],
    "ប៉ូលផ្ទុយគ្នាទាញគ្នា (N ↔ S); ប៉ូលដូចគ្នាច្រានគ្នា។",
    "Opposite poles attract; like poles repel.",
  ),
  "les-g8-phys-09": chk(
    "chk-g8p-09",
    "វិធីណាខាងក្រោម **មិនអាច** បង្កើនកម្លាំងមេដែកអគ្គិសនីបានទេ?",
    "Which action will NOT strengthen an electromagnet?",
    [
      ["ដកស្នូលដែកទន់ចេញហើយដាក់បំពង់ប្លាស្ទិកជំនួស", "Replacing the iron core with plastic"],
      ["បង្កើនចំនួនជុំរុំខ្សែចម្លង", "Adding more coil turns"],
      ["បង្កើនអាំងតង់ស៊ីតេចរន្ត I", "Increasing electric current I"],
      ["បន្ថែមថ្មពិលតជាស៊េរី", "Adding another battery in series"],
    ],
    "ប្លាស្ទិកមិនមែនវត្ថុធាតុម៉ាញេទិចទេ ដូច្នេះវាបន្ថយដែនម៉ាញេទិចយ៉ាងខ្លាំង។",
    "Plastic is non-magnetic and removes the iron core's flux boost.",
  ),
  "les-g8-phys-u3-exam": chk(
    "chk-g8p-u3",
    "កម្តៅប៉ុន្មានស៊ូលត្រូវការដើម្បីដំឡើងសីតុណ្ហភាពទឹក 1 kg ឱ្យកើន 10°C (c = 4,200 J/kg·°C)?",
    "How much heat raises 1 kg of water by 10°C (c = 4,200 J/kg·°C)?",
    [
      ["42,000 J (42 kJ)", "42,000 J (42 kJ)"],
      ["4,200 J", "4,200 J"],
      ["420 J", "420 J"],
      ["420,000 J", "420,000 J"],
    ],
    "Q = 1 × 4,200 × 10 = 42,000 J។",
    "Q = 1 × 4,200 × 10 = 42,000 J.",
  ),

  // Unit 4
  "les-g8-phys-05": chk(
    "chk-g8p-05",
    "ក្នុងសៀគ្វីស៊េរី តើ **អំពែម៉ែត្រ** វាស់បរិមាណអ្វី និងវាស់ជាខ្នាតអ្វី?",
    "What quantity does an ammeter measure and in what unit?",
    [
      ["អាំងតង់ស៊ីតេចរន្ត — អំពែ (A)", "Electric current — Ampere (A)"],
      ["តង់ស្យុង — វ៉ុល (V)", "Voltage — Volt (V)"],
      ["អានុភាព — វ៉ាត់ (W)", "Power — Watt (W)"],
      ["បន្ទុក — គូឡុំ (C)", "Charge — Coulomb (C)"],
    ],
    "អំពែម៉ែត្រវាស់ចរន្តអគ្គិសនី I គិតជាអំពែ (A)។",
    "Ammeters measure current I in Amperes (A).",
  ),
  "les-g8-phys-10": chk(
    "chk-g8p-10",
    "ចង្ក្រានអគ្គិសនី 1,000 W (1 kW) បើករយៈពេល 3 ម៉ោង។ តើស៊ីភ្លើងអស់ប៉ុន្មាន kWh?",
    "A 1,000 W (1 kW) electric stove runs for 3 hours. Energy used in kWh:",
    [
      ["3 kWh", "3 kWh"],
      ["3,000 kWh", "3,000 kWh"],
      ["0.3 kWh", "0.3 kWh"],
      ["1/3 kWh", "1/3 kWh"],
    ],
    "E = P(kW) × t(h) = 1 × 3 = 3 kWh។",
    "E = 1 kW × 3 h = 3 kWh.",
  ),
  "les-g8-phys-11": chk(
    "chk-g8p-11",
    "ប្រព័ន្ធភ្លើងលំនៅដ្ឋានស្តង់ដារក្នុងប្រទេសកម្ពុជាប្រើតង់ស្យុងឆ្លាស់ប៉ុន្មានវ៉ុល?",
    "What is the standard household AC mains voltage in Cambodia?",
    [
      ["220 V", "220 V"],
      ["110 V", "110 V"],
      ["12 V", "12 V"],
      ["1,000 V", "1,000 V"],
    ],
    "កម្ពុជាប្រើតង់ស្យុងគេហដ្ឋាន 220 V ប្រេកង់ 50 Hz។",
    "Cambodia uses 220 V, 50 Hz AC mains.",
  ),
  "les-g8-phys-u4-exam": chk(
    "chk-g8p-u4",
    "បន្ទុក 60 C ហូរកាត់អំពូលក្នុងរយៈពេល 12 s។ គណនាអាំងតង់ស៊ីតេចរន្ត I ៖",
    "If 60 C passes through a bulb in 12 s, calculate current I:",
    [
      ["5 A", "5 A"],
      ["720 A", "720 A"],
      ["0.2 A", "0.2 A"],
      ["48 A", "48 A"],
    ],
    "I = Q / t = 60 ÷ 12 = 5 A។",
    "I = 60 ÷ 12 = 5 A.",
  ),

  // Unit 5
  "les-g8-phys-12": chk(
    "chk-g8p-12",
    "តើក្នុងមជ្ឈដ្ឋានណាខាងក្រោមដែល **សូរសំឡេងមិនអាចដាល់ឆ្លងកាត់** បាន?",
    "Through which medium can sound waves NOT propagate?",
    [
      ["សុញ្ញាកាស (Vacuum)", "Vacuum"],
      ["ទឹកសមុទ្រ", "Seawater"],
      ["ដែកថែប", "Steel"],
      ["ខ្យល់បរិយាកាស", "Air"],
    ],
    "សុញ្ញាកាសគ្មានភាគល្អិតញ័រសម្រាប់ដាល់សូរទេ។",
    "Vacuum lacks particles to transmit acoustic vibrations.",
  ),
  "les-g8-phys-13": chk(
    "chk-g8p-13",
    "បើវត្ថុមួយកម្ពស់ 40 cm ឈរមុខកញ្ចក់រាប តើរូបភាពក្នុងកញ្ចក់មានកម្ពស់ប៉ុន្មាន cm?",
    "An object 40 cm tall stands in front of a plane mirror. How tall is its image?",
    [
      ["40 cm (ទំហំស្មើវត្ថុ)", "40 cm (same size)"],
      ["20 cm", "20 cm"],
      ["80 cm", "80 cm"],
      ["អាស្រ័យចម្ងាយ", "Depends on distance"],
    ],
    "កញ្ចក់រាបបង្កើតរូបភាពនិម្មិតទំហំស្មើវត្ថុដើមជានិច្ច។",
    "Plane mirrors always produce images identical in height to the object.",
  ),
  "les-g8-phys-13-p1": chk(
    "chk-g8p-13p1",
    "បើកាំប៉ះនិងកាំផ្លាតបង្កើតបានមុំសរុប 100° រវាងគ្នា តើមុំប៉ះ i ស្មើប៉ុន្មាន?",
    "If the total angle between incident and reflected rays is 100°, what is incidence angle i?",
    [
      ["50°", "50°"],
      ["100°", "100°"],
      ["40°", "40°"],
      ["25°", "25°"],
    ],
    "ដោយ i = r និង i + r = 100° នាំឱ្យ i = 50°។",
    "Since i = r and i + r = 100°, i = 50°.",
  ),
  "les-g8-phys-u5-exam": chk(
    "chk-g8p-u5",
    "នៅចម្ងាយ 510 m ពីភ្នំ តើសំឡេងខ្ទរ (Echo) ក្នុងខ្យល់ 340 m/s ត្រឡប់មកវិញក្នុងរយៈពេលប៉ុន្មានវិនាទី?",
    "At 510 m from a cliff (v = 340 m/s), how long does an echo take to return?",
    [
      ["3.0 s", "3.0 s"],
      ["1.5 s", "1.5 s"],
      ["6.0 s", "6.0 s"],
      ["0.75 s", "0.75 s"],
    ],
    "សំឡេងរត់ 2 × 510 = 1,020 m ⇒ t = 1,020 ÷ 340 = 3.0 s។",
    "Round trip 1,020 m ÷ 340 m/s = 3.0 s.",
  ),
};

export const G8_PHYSICS_PRACTICE_EXERCISES: Record<
  string,
  PracticeExercise[]
> = {
  // Unit 1
  "les-g8-phys-06": [
    ex(
      "ex-g8p06-1",
      "លំហាត់៖ បម្លែងល្បឿន និងគណនាសំទុះ",
      "Practice: Speed Conversion & Braking Deceleration",
      "រថយន្តបើកក្នុងល្បឿន 72 km/h ហើយចាប់ហ្វ្រាំងឈប់ស្ងៀមក្នុងពេល 5 s។ រកសំទុះហ្វ្រាំង a ៖",
      "A car at 72 km/h brakes to a full stop in 5 s. Find deceleration a:",
      "v_0 = 72\\text{ km/h} = 20\\text{ m/s}",
      [
        ["-4 m/s²", "-4 m/s²"],
        ["-14.4 m/s²", "-14.4 m/s²"],
        ["4 m/s²", "4 m/s²"],
        ["-10 m/s²", "-10 m/s²"],
      ],
      "**ជំហានទី ១៖** បម្លែង $v_0 = 72 \\div 3.6 = 20\\text{ m/s}$, $v = 0\\text{ m/s}$\n**ជំហានទី ២៖** $a = \\frac{0 - 20}{5} = -4\\text{ m/s}^2$",
      "Convert 72 km/h = 20 m/s, then a = (0 - 20)/5 = -4 m/s².",
      "ត្រូវបម្លែង km/h ទៅ m/s មុនចែកនឹងវិនាទី!",
    ),
  ],
  "les-g8-phys-07": [
    ex(
      "ex-g8p07-1",
      "លំហាត់៖ គណនាម៉ាស និងទម្ងន់លើភពផ្សេង",
      "Practice: Mass & Weight Across Planets",
      "វត្ថុមួយមានទម្ងន់ 294 N លើផែនដី (g = 9.8 m/s²)។ រកទម្ងន់វានៅលើឋានព្រះចន្ទ (g_moon = 1.6 m/s²) ៖",
      "An object weighs 294 N on Earth (g = 9.8 m/s²). Find its weight on the Moon (g_moon = 1.6 m/s²):",
      "m = \\frac{294}{9.8},\\ P_{\\text{moon}} = m \\cdot 1.6",
      [
        ["48 N", "48 N"],
        ["30 kg", "30 kg"],
        ["294 N", "294 N"],
        ["183.75 N", "183.75 N"],
      ],
      "**ជំហានទី ១៖** រកម៉ាសមិនប្រែប្រួល $m = 294 \\div 9.8 = 30\\text{ kg}$\n**ជំហានទី ២៖** ទម្ងន់លើព្រះចន្ទ $P_{\\text{moon}} = 30 \\times 1.6 = 48\\text{ N}$",
      "Find mass m = 294 / 9.8 = 30 kg, then Moon weight = 30 × 1.6 = 48 N.",
      "ម៉ាស m = 30 kg ថេរគ្រប់ទីកន្លែង — រក m មុនជានិច្ច!",
    ),
  ],
  "les-g8-phys-06-p1": [
    ex(
      "ex-g8p06p1-1",
      "លំហាត់៖ ផ្ទៃក្រោមក្រាបល្បឿនពីរដំណាក់កាល",
      "Practice: Two-Phase Distance Under v-t Graph",
      "រថយន្តរត់ថេរនៅ 15 m/s រយៈពេល 10 s រួចបន្ថយស្មើដល់ 0 m/s ក្នុង 4 s។ គណនាចម្ងាយសរុប៖",
      "A car cruises at 15 m/s for 10 s, then brakes uniformly to rest in 4 s. Total distance:",
      "d = (15 \\times 10) + \\frac{1}{2}(4)(15)",
      [
        ["180 m", "180 m"],
        ["150 m", "150 m"],
        ["210 m", "210 m"],
        ["165 m", "165 m"],
      ],
      "**ជំហានទី ១៖** ចម្ងាយល្បឿនថេរ = $15 \\times 10 = 150\\text{ m}$\n**ជំហានទី ២៖** ចម្ងាយពេលហ្វ្រាំង (ត្រីកោណ) = $\\frac{1}{2}(4)(15) = 30\\text{ m}$\n**សរុប៖** $150 + 30 = 180\\text{ m}$",
      "Cruise 15×10 = 150 m plus braking triangle 0.5×4×15 = 30 m ⇒ 180 m.",
      "ចែកក្រាប (v-t) ជាចតុកោណកែង + ត្រីកោណ រួចបូកផ្ទៃទាំងពីរ!",
    ),
  ],
  "les-g8-phys-u1-exam": [
    ex(
      "ex-g8pu1-1",
      "លំហាត់ជំពូក ១៖ រកពេលធ្លាក់ពីកម្ពស់",
      "Unit 1 Drill: Free Fall Time from Height",
      "ទម្លាក់ដុំថ្មសេរីពីអគារកម្ពស់ 80 m (g = 10 m/s²)។ តើប្រើពេលប៉ុន្មានវិនាទីទើបដល់ដី?",
      "Drop a stone from rest off an 80 m building (g = 10 m/s²). Time to hit ground:",
      "80 = \\frac{1}{2}(10)t^2 = 5t^2",
      [
        ["4 s", "4 s"],
        ["8 s", "8 s"],
        ["16 s", "16 s"],
        ["2.8 s", "2.8 s"],
      ],
      "**ជំហានទី ១៖** $80 = 5t^2 \\Rightarrow t^2 = 16$\n**ជំហានទី ២៖** $t = \\sqrt{16} = 4\\text{ s}$",
      "80 = 5t² ⇒ t² = 16 ⇒ t = 4 s.",
      "កុំភ្លេចបំពាក់ឫសការេលើ t² = 16!",
    ),
  ],

  // Unit 2
  "les-g8-phys-01": [
    ex(
      "ex-g8p01-1",
      "លំហាត់៖ កម្លាំងប៉ាស្កាល់ក្នុងហ្វ្រាំងរថយន្ត",
      "Practice: Hydraulic Brake Force Multiplier",
      "ឈ្នាន់ហ្វ្រាំងសង្កត់កម្លាំង F₁ = 120 N លើពីស្តុង S₁ = 2 cm²។ គណនាកម្លាំងសង្កត់ឌីសកង់ S₂ = 30 cm² ៖",
      "A brake pedal applies 120 N on piston S₁ = 2 cm². Find force on wheel caliper piston S₂ = 30 cm²:",
      "\\frac{120}{2} = \\frac{F_2}{30}",
      [
        ["1,800 N", "1,800 N"],
        ["3,600 N", "3,600 N"],
        ["8 N", "8 N"],
        ["600 N", "600 N"],
      ],
      "**ជំហានទី ១៖** សម្ពាធដូចគ្នា $P = 120 / 2 = 60\\text{ N/cm}^2$\n**ជំហានទី ២៖** $F_2 = 60 \\times 30 = 1,800\\text{ N}$",
      "F₂ = 120 × (30/2) = 1,800 N.",
      "សមាមាត្រផ្ទៃ 30/2 = 15 បង្កើនកម្លាំងជើង 15 ដង!",
    ),
  ],
  "les-g8-phys-02": [
    ex(
      "ex-g8p02-1",
      "លំហាត់៖ កំណត់ថាវត្ថុអណ្តែត ឬលិច",
      "Practice: Predict Floating or Sinking",
      "ដុំដែកម៉ាស 4 kg មានមាឌ 0.001 m³ ទម្លាក់ចូលទឹក (ρ = 1000, g = 10)។ តើវាលិច ឬអណ្តែត?",
      "A 4 kg block has volume 0.001 m³ in water (ρ = 1000, g = 10). Does it float or sink?",
      "P = 40\\text{ N},\\ F_{A,\\max} = 1000(0.001)(10)",
      [
        ["លិច (ព្រោះ P = 40 N > F_A,max = 10 N)", "Sinks (P = 40 N > F_A,max = 10 N)"],
        ["អណ្តែត (ព្រោះ F_A = 40 N)", "Floats"],
        ["លំនឹងកណ្តាលទឹក", "Neutral suspension"],
        ["អណ្តែត 75%", "75% floating"],
      ],
      "**ជំហានទី ១៖** ទម្ងន់ $P = 4 \\times 10 = 40\\text{ N}$\n**ជំហានទី ២៖** កម្លាំងរុញអតិបរមា $F_A = 1000 \\times 0.001 \\times 10 = 10\\text{ N}$\n**សន្និដ្ឋាន៖** $P > F_A$ (ម៉ាសមាឌ $4,000 > 1,000$) ⇒ **លិច**!",
      "Weight = 40 N > max buoyant force 10 N (density 4000 > 1000) ⇒ sinks!",
      "ប្រៀបធៀបទម្ងន់ពិត P ជាមួយ F_A,max ពេលលិចពេញ!",
    ),
  ],
  "les-g8-phys-01-p1": [
    ex(
      "ex-g8p01p1-1",
      "លំហាត់៖ ទម្ងន់ក្នុងខ្យល់ និងប្រេង vs ទឹក",
      "Practice: Buoyancy in Oil vs Water",
      "ដុំលោហៈមាឌ 0.005 m³ លិចពេញក្នុងប្រេង (ρ = 800 kg/m³, g = 10 m/s²)។ គណនាកម្លាំងរុញអាកស៊ីម៉ែត៖",
      "A 0.005 m³ block submerges completely in oil (ρ = 800 kg/m³, g = 10). Find F_A:",
      "F_A = 800 \\times 0.005 \\times 10",
      [
        ["40 N", "40 N"],
        ["50 N", "50 N"],
        ["80 N", "80 N"],
        ["4 N", "4 N"],
      ],
      "**ជំហានទី ១៖** ប្រើម៉ាសមាឌប្រេង $\\rho = 800\\text{ kg/m}^3$\n**ជំហានទី ២៖** $F_A = 800 \\times 0.005 \\times 10 = 40\\text{ N}$",
      "F_A = 800 × 0.005 × 10 = 40 N.",
      "អង្គធាតុដដែលក្នុងប្រេងរងកម្លាំងរុញតិចជាងក្នុងទឹក (40 N vs 50 N) ព្រោះប្រេងស្រាលជាងទឹក!",
    ),
  ],
  "les-g8-phys-03": [
    ex(
      "ex-g8p03-1",
      "លំហាត់៖ អានុភាពដើរឡើងជណ្ដើរ",
      "Practice: Student Climbing Stairs Power",
      "សិស្សម្នាក់ទម្ងន់ 450 N រត់ឡើងជណ្ដើរកម្ពស់ 4 m ក្នុងរយៈពេល 6 s។ គណនាអានុភាពជើងគាត់៖",
      "A 450 N student runs up a 4 m staircase in 6 s. Find average leg power:",
      "P = \\frac{450 \\times 4}{6}",
      [
        ["300 W", "300 W"],
        ["1,800 W", "1,800 W"],
        ["112.5 W", "112.5 W"],
        ["675 W", "675 W"],
      ],
      "**ជំហានទី ១៖** ការងារ $W = 450 \\times 4 = 1,800\\text{ J}$\n**ជំហានទី ២៖** អានុភាព $P = \\frac{1,800}{6} = 300\\text{ W}$",
      "Work = 450 × 4 = 1,800 J; Power = 1,800 / 6 = 300 W.",
      "ប្រើកម្ពស់បញ្ឈរ 4 m ព្រោះទម្ងន់មានទិសបញ្ឈរ!",
    ),
  ],
  "les-g8-phys-u2-exam": [
    ex(
      "ex-g8pu2-1",
      "លំហាត់ជំពូក ២៖ រកកម្លាំងពីកំពស់ស្នប់",
      "Unit 2 Drill: Finding Displacement from Work",
      "កម្មករផលិតការងារ 1,500 J ដោយរុញរទេះកម្លាំង 75 N។ តើរទេះផ្លាស់ទីបានចម្ងាយប៉ុន្មាន m?",
      "A worker does 1,500 J of work pushing with 75 N. Find displacement d:",
      "d = \\frac{W}{F} = \\frac{1,500}{75}",
      [
        ["20 m", "20 m"],
        ["15 m", "15 m"],
        ["25 m", "25 m"],
        ["112.5 m", "112.5 m"],
      ],
      "**ជំហានទី ១៖** ទាញ $d = \\frac{W}{F}$\n**ជំហានទី ២៖** $d = \\frac{1,500}{75} = 20\\text{ m}$",
      "d = 1,500 / 75 = 20 m.",
      "W = F · d ⇒ d = W / F!",
    ),
  ],

  // Unit 3
  "les-g8-phys-04": [
    ex(
      "ex-g8p04-1",
      "លំហាត់៖ កម្តៅបង្កើនសីតុណ្ហភាពដែក",
      "Practice: Heating Iron Rod",
      "ដុំដែក 4 kg (c = 450 J/kg·°C) កើនពី 25°C ដល់ 125°C។ គណនាថាមពលកម្តៅ Q ៖",
      "4 kg of iron (c = 450 J/kg·°C) warms from 25°C to 125°C. Find heat absorbed Q:",
      "\\Delta T = 100^\\circ\\text{C},\\ Q = 4 \\times 450 \\times 100",
      [
        ["180 kJ", "180 kJ"],
        ["18 kJ", "18 kJ"],
        ["225 kJ", "225 kJ"],
        ["1,800 kJ", "1,800 kJ"],
      ],
      "**ជំហានទី ១៖** $\\Delta T = 125 - 25 = 100^\\circ\\text{C}$\n**ជំហានទី ២៖** $Q = 4 \\times 450 \\times 100 = 180,000\\text{ J} = 180\\text{ kJ}$",
      "4 × 450 × 100 = 180,000 J = 180 kJ.",
      "ដែកមានកម្តៅម៉ាសតិចជាងទឹកជិត 10 ដង ដូច្នេះឡើងក្តៅលឿនជាងទឹក!",
    ),
  ],
  "les-g8-phys-08": [
    ex(
      "ex-g8p08-1",
      "លំហាត់៖ កំណត់ប៉ូលមេដែកជិតគ្នា",
      "Practice: Deduce Poles by Repulsion",
      "មេដែក A មានចុងឆ្វេង N និងចុងស្តាំ S ។ ចុងឆ្វេងរបស់មេដែក B ច្រានចុងស្តាំរបស់មេដែក A ។ តើចុងស្តាំរបស់មេដែក B ជាប៉ូលអ្វី?",
      "Magnet A is [N — S]. Magnet B's left end REPELS Magnet A's right end. What pole is Magnet B's right end?",
      "A:[N\\text{-}S] \\;\\xleftrightarrow{\\text{repel}}\\; B:[\\text{?}-\\text{?}]",
      [
        ["ប៉ូលជើង (N)", "North pole (N)"],
        ["ប៉ូលត្បូង (S)", "South pole (S)"],
        ["អព្យាក្រឹត", "Neutral"],
        ["មិនអាចដឹងបាន", "Cannot be determined"],
      ],
      "**ជំហានទី ១៖** ចុងស្តាំរបស់ A ជា $S$ ហើយច្រានចុងឆ្វេង B ⇒ ចុងឆ្វេង B ត្រូវតែជា $S$ ដែរ\n**ជំហានទី ២៖** ដោយមេដែកមានប៉ូលផ្ទុយគ្នានៅចុងទាំងពីរ ចុងស្តាំ B គឺជា **ប៉ូលជើង (N)**!",
      "A's right end is S and repels B's left end ⇒ B's left end is S ⇒ B's right end must be N.",
      "តែងរកប៉ូលចុងដែលប៉ះទំនាក់ទំនងគ្នាមុន រួចទើបទាញរកប៉ូលចុងម្ខាងទៀត!",
    ),
  ],
  "les-g8-phys-09": [
    ex(
      "ex-g8p09-1",
      "លំហាត់៖ អនុវត្តអេឡិចត្រូម៉ាញេទិចក្នុងឧស្សាហកម្ម",
      "Practice: Scrapyard Crane Electromagnet",
      "ហេតុអ្វីរថយន្តស្ទូចនៅរោងចក្រអេតចាយជ្រើសប្រើមេដែកអគ្គិសនីជំនួសមេដែកអចិន្ត្រៃយ៍?",
      "Why do scrapyard cranes use an electromagnet instead of a permanent magnet?",
      "\\text{On: Pick Up Steel} \\longleftrightarrow \\text{Off: Drop Steel}",
      [
        ["អាចបើកភ្លើងឆក់ដែក និងបិទភ្លើងទម្លាក់ដែកតាមត្រូវការ", "Can switch magnetism ON to lift and OFF to drop"],
        ["ព្រោះមេដែកអគ្គិសនីឆក់ប្លាស្ទិកផង", "Because electromagnets also attract plastics"],
        ["ព្រោះមេដែកអចិន្ត្រៃយ៍មិនឆក់ដែក", "Because permanent magnets cannot attract iron"],
        ["ព្រោះវាមិនត្រូវការថាមពល", "Because it requires no electricity"],
      ],
      "**ជំហានទី ១៖** បិទកុងតាក់ → ចរន្តហូរ → ស្នូលដែកទន់ក្លាយជាមេដែកខ្លាំង ឆក់ដែកអេតចាយឡើង\n**ជំហានទី ២៖** បើកកុងតាក់ផ្តាច់ភ្លើង → ម៉ាញេទិចរលាយភ្លាម → ដែកធ្លាក់ចុះកន្លែងទម្លាក់",
      "Switching current ON/OFF lets operators lift steel scrap and drop it precisely.",
      "មេដែកអគ្គិសនីអាចបិទ-បើក និងកែតម្រូវកម្លាំងបានតាមតម្រូវការ!",
    ),
  ],
  "les-g8-phys-u3-exam": [
    ex(
      "ex-g8pu3-1",
      "លំហាត់ជំពូក ៣៖ រកសីតុណ្ហភាពចុងក្រោយនៃទឹក",
      "Unit 3 Drill: Final Temperature After Heating",
      "ទឹក 2 kg នៅសីតុណ្ហភាព 25°C (c = 4,200 J/kg·°C) ទទួលកម្តៅ 168 kJ។ រកសីតុណ្ហភាពចុងក្រោយ៖",
      "2 kg of water at 25°C (c = 4,200) absorbs 168 kJ. Find final temperature:",
      "\\Delta T = \\frac{168,000}{2 \\times 4,200}",
      [
        ["45°C", "45°C"],
        ["20°C", "20°C"],
        ["50°C", "50°C"],
        ["65°C", "65°C"],
      ],
      "**ជំហានទី ១៖** $\\Delta T = \\frac{168,000}{8,400} = 20^\\circ\\text{C}$\n**ជំហានទី ២៖** $T_{\\text{final}} = 25^\\circ\\text{C} + 20^\\circ\\text{C} = 45^\\circ\\text{C}$",
      "ΔT = 168,000 / 8,400 = 20°C; T_final = 25 + 20 = 45°C.",
      "សំណួរសួរសីតុណ្ហភាពចុងក្រោយ ត្រូវបូក ΔT នឹង 25°C!",
    ),
  ],

  // Unit 4
  "les-g8-phys-05": [
    ex(
      "ex-g8p05-1",
      "លំហាត់៖ កម្លាំងរវាងបន្ទុក ៣ គ្រាប់",
      "Practice: Deduce Unknown Charge Signs",
      "ស្វ៊ែរ A (+) ទាញស្វ៊ែរ B ហើយស្វ៊ែរ B ច្រានស្វ៊ែរ C ។ តើ C មានបន្ទុកប្រភេទណា?",
      "Sphere A (+) attracts B, and B repels C. What charge sign does C carry?",
      "A(+) \\leftrightarrow B(-) \\mid B(-) \\leftarrow\\rightarrow C(?)",
      [
        ["បន្ទុកអវិជ្ជមាន (-)", "Negative charge (-)"],
        ["បន្ទុកវិជ្ជមាន (+)", "Positive charge (+)"],
        ["អព្យាក្រឹត (0)", "Neutral (0)"],
        ["មិនអាចកំណត់បាន", "Cannot determine"],
      ],
      "**ជំហានទី ១៖** ដោយ B ច្រាន C ⇒ B និង C ត្រូវតែមានបន្ទុកដូចគ្នា (មិនមែនអព្យាក្រឹតទេ)\n**ជំហានទី ២៖** ដោយ A(+) ទាញ B ⇒ B ជា (-)\n**លទ្ធផល៖** C ជាបន្ទុក **អវិជ្ជមាន (-)**!",
      "Because B repels C, both have the same charge sign. Since A(+) attracts charged B, B is (-) and C is (-).",
      "ការច្រានគ្នាបញ្ជាក់ 100% ថាវត្ថុទាំងពីរមានបន្ទុកប្រភេទដូចគ្នា!",
    ),
  ],
  "les-g8-phys-10": [
    ex(
      "ex-g8p10-1",
      "លំហាត់៖ គណនាថាមពលស៊ូលនៃចង្កៀង LED",
      "Practice: Calculating Energy from Power & Minutes",
      "អំពូល LED 20 W បើកភ្លឺរយៈពេល 15 នាទី។ គណនាថាមពលអគ្គិសនីសរុបគិតជាស៊ូល (J) ៖",
      "A 20 W LED bulb glows for 15 minutes. Calculate energy consumed in Joules:",
      "E = P \\cdot t\\ (\\text{seconds!})",
      [
        ["18,000 J (18 kJ)", "18,000 J (18 kJ)"],
        ["300 J", "300 J"],
        ["1,200 J", "1,200 J"],
        ["9,000 J", "9,000 J"],
      ],
      "**ជំហានទី ១៖** បម្លែង $t = 15 \\times 60 = 900\\text{ s}$\n**ជំហានទី ២៖** $E = 20 \\times 900 = 18,000\\text{ J} = 18\\text{ kJ}$",
      "t = 15 × 60 = 900 s; E = 20 × 900 = 18,000 J.",
      "ខ្នាតស៊ូល (J) = វ៉ាត់ (W) × វិនាទី (s)!",
    ),
  ],
  "les-g8-phys-11": [
    ex(
      "ex-g8p11-1",
      "លំហាត់៖ រកចរន្តសរុបព្រីភ្លើងផ្ទះបាយ",
      "Practice: Kitchen Socket Total Current",
      "លើព្រីភ្លើង 220 V តែមួយ ដោតឆ្នាំងដាំបាយ 880 W និងកំសៀវ 1,320 W។ រកចរន្តសរុប I ៖",
      "On one 220 V outlet, an 880 W cooker and 1,320 W kettle run in parallel. Total current:",
      "P_{\\text{tot}} = 880 + 1320,\\ I = P_{\\text{tot}}/220",
      [
        ["10 A", "10 A"],
        ["4 A", "4 A"],
        ["6 A", "6 A"],
        ["20 A", "20 A"],
      ],
      "**ជំហានទី ១៖** អានុភាពសរុប $P_{\\text{tot}} = 880 + 1,320 = 2,200\\text{ W}$\n**ជំហានទី ២៖** $I = \\frac{2,200}{220} = 10\\text{ A}$ (ឬ $4\\text{ A} + 6\\text{ A} = 10\\text{ A}$)",
      "Total P = 2,200 W ⇒ I = 2,200 / 220 = 10 A.",
      "ក្នុងការតខ្នែង អានុភាព និងចរន្តសរុបស្មើផលបូកមែកទាំងអស់!",
    ),
  ],
  "les-g8-phys-u4-exam": [
    ex(
      "ex-g8pu4-1",
      "លំហាត់ជំពូក ៤៖ គណនាបរិមាណបន្ទុក និងថ្លៃភ្លើង",
      "Unit 4 Drill: Household Fan Monthly Cost",
      "កង្ហារ 50 W បើក 8 ម៉ោងក្នុង 1 ថ្ងៃ រយៈពេល 30 ថ្ងៃ (តម្លៃភ្លើង 700៛/kWh)។ តើអស់ថ្លៃប៉ុន្មានរៀល?",
      "A 50 W fan runs 8 h/day for 30 days at 700 KHR/kWh. Total cost:",
      "E = 0.05\\text{ kW} \\times 240\\text{ h}",
      [
        ["8,400៛", "8,400 KHR"],
        ["84,000៛", "84,000 KHR"],
        ["4,200៛", "4,200 KHR"],
        ["12,000៛", "12,000 KHR"],
      ],
      "**ជំហានទី ១៖** $P = 50\\text{ W} = 0.05\\text{ kW}$, $t = 8 \\times 30 = 240\\text{ h}$\n**ជំហានទី ២៖** $E = 0.05 \\times 240 = 12\\text{ kWh}$\n**ជំហានទី ៣៖** ថ្លៃ $= 12 \\times 700 = 8,400\\text{៛}$",
      "0.05 kW × 240 h = 12 kWh × 700 KHR = 8,400 KHR.",
      "50 W = 0.05 kW មិនមែន 0.5 kW ទេ!",
    ),
  ],

  // Unit 5
  "les-g8-phys-12": [
    ex(
      "ex-g8p12-1",
      "លំហាត់៖ គណនាល្បឿនសូរក្នុងទឹក",
      "Practice: Measuring Wave Speed in Water",
      "ឧបករណ៍សូណារបញ្ជូនសូរចុះបាតបឹងជម្រៅ 750 m ហើយទទួលខ្ទរវិញក្រោយ 1.0 s។ គណនាល្បឿនសូរក្នុងទឹក៖",
      "A sonar sends a pulse 750 m deep and receives its echo in 1.0 s. Calculate sound speed in water:",
      "v = \\frac{2d}{t} = \\frac{2 \\times 750}{1.0}",
      [
        ["1,500 m/s", "1,500 m/s"],
        ["750 m/s", "750 m/s"],
        ["3,000 m/s", "3,000 m/s"],
        ["340 m/s", "340 m/s"],
      ],
      "**ជំហានទី ១៖** ចម្ងាយទៅ-មក = $2 \\times 750 = 1,500\\text{ m}$\n**ជំហានទី ២៖** $v = 1,500 \\div 1.0 = 1,500\\text{ m/s}$",
      "Total path 2d = 1,500 m in 1.0 s ⇒ v = 1,500 m/s.",
      "រលកទៅដល់បាត 750 m ហើយត្រឡប់ 750 m មកវិញ!",
    ),
  ],
  "les-g8-phys-13": [
    ex(
      "ex-g8p13-1",
      "លំហាត់៖ ចម្ងាយរូបភាពកញ្ចក់រាប",
      "Practice: Stepping Away from Plane Mirror",
      "កញ្ចក់រាបដាក់បញ្ឈរ។ ផ្កាដាក់ចម្ងាយ 80 cm ពីកញ្ចក់។ បើរំកិលផ្កាថយក្រោយ 30 cm ទៀត រកចម្ងាយរវាងផ្កា និងរូបភាពថ្មី៖",
      "A flower sits 80 cm from a plane mirror and is moved 30 cm farther back. Distance between flower & image:",
      "d_{\\text{new}} = 80 + 30 = 110\\text{ cm}",
      [
        ["220 cm (2.2 m)", "220 cm (2.2 m)"],
        ["110 cm", "110 cm"],
        ["160 cm", "160 cm"],
        ["190 cm", "190 cm"],
      ],
      "**ជំហានទី ១៖** ចម្ងាយថ្មីពីផ្កាទៅកញ្ចក់ = $80 + 30 = 110\\text{ cm}$\n**ជំហានទី ២៖** ចម្ងាយរូបភាពទៅកញ្ចក់ = $110\\text{ cm}$\n**សរុប៖** $110 + 110 = 220\\text{ cm}$",
      "New object distance = 110 cm ⇒ distance between flower and image = 220 cm.",
      "ចម្ងាយពីវត្ថុទៅរូបភាពតែងស្មើ 2 × ចម្ងាយវត្ថុទៅកញ្ចក់!",
    ),
  ],
  "les-g8-phys-13-p1": [
    ex(
      "ex-g8p13p1-1",
      "លំហាត់៖ កាំប៉ះនិងកាំផ្លាតបង្កើតមុំកែង",
      "Practice: Finding Incidence Angle from Surface Angle",
      "កាំពន្លឺចូល និងកាំផ្លាតកែងគ្នា (មុំ 90° រវាងកាំទាំងពីរ)។ គណនាមុំប៉ះ i ៖",
      "An incident ray and its reflected ray are perpendicular (90° apart). Find incidence angle i:",
      "i + r = 90^\\circ,\\ i = r",
      [
        ["45°", "45°"],
        ["90°", "90°"],
        ["30°", "30°"],
        ["60°", "60°"],
      ],
      "**ជំហានទី ១៖** $i + r = 90^\\circ$ និង $i = r$\n**ជំហានទី ២៖** $2i = 90^\\circ \\Rightarrow i = 45^\\circ$",
      "2i = 90° ⇒ i = 45°.",
      "បន្ទាត់កែងពុះមុំរវាងកាំប៉ះ និងកាំផ្លាតជាពីរស្មើគ្នាជានិច្ច!",
    ),
  ],
  "les-g8-phys-u5-exam": [
    ex(
      "ex-g8pu5-1",
      "លំហាត់ជំពូក ៥៖ រំលឹករូបវិទ្យាចុងឆ្នាំថ្នាក់ទី ៨",
      "Final Drill: Integrated Energy & Pressure Review",
      "អំពូលភ្លើង 110 W ដោតភ្លើង 220 V បំភ្លឺពេលសិក្សា 4 ម៉ោង។ តើវាប្រើថាមពលប៉ុន្មាន kWh និងចរន្តប៉ុន្មាន A?",
      "A 110 W lamp runs at 220 V for 4 hours. Find energy in kWh and current in A:",
      "E = 0.11\\text{ kW} \\times 4\\text{ h},\\ I = 110/220",
      [
        ["0.44 kWh និង 0.5 A", "0.44 kWh and 0.5 A"],
        ["440 kWh និង 2 A", "440 kWh and 2 A"],
        ["0.44 kWh និង 2 A", "0.44 kWh and 2 A"],
        ["4.4 kWh និង 0.5 A", "4.4 kWh and 0.5 A"],
      ],
      "**ជំហានទី ១៖** $E = 0.11\\text{ kW} \\times 4\\text{ h} = 0.44\\text{ kWh}$\n**ជំហានទី ២៖** $I = \\frac{110}{220} = 0.5\\text{ A}$",
      "E = 0.11 × 4 = 0.44 kWh; I = 110 / 220 = 0.5 A.",
      "ផ្ទៀងផ្ទាត់ខ្នាត៖ W → kW (÷1000) និង I = P / U!",
    ),
  ],
};

export function getG8PhysicsInlinePractice(
  lessonId: string,
): PracticeExercise[] | null {
  return G8_PHYSICS_PRACTICE_EXERCISES[lessonId] || null;
}
