// ==============================================================================
// ScienceKH — Grade 9 Physics Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 23 Grade 9 Physics Blocks, MoEYS Brevet)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G9_PHYSICS_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: Forces, Moments & Center of Gravity
  "les-g9-phys-07": chk(
    "chk-g9p-07",
    "កម្លាំងពីរ $F_1 = 6\\text{ N}$ និង $F_2 = 8\\text{ N}$ ធ្វើអំពើលើចំណុចតែមួយតាមទិសកែងគ្នា ($90^\\circ$) ។ រកអាំងតង់ស៊ីតេនៃកម្លាំងផ្គួប $F$៖",
    "Two perpendicular forces F₁ = 6 N and F₂ = 8 N act on the same point (90°). Find the resultant force magnitude F:",
    [
      ["10 N (√(6² + 8²) = 10)", "10 N (√(6² + 8²) = 10)"],
      ["14 N (6 + 8 = 14)", "14 N (6 + 8 = 14)"],
      ["2 N (8 - 6 = 2)", "2 N (8 - 6 = 2)"],
      ["48 N (6 × 8 = 48)", "48 N (6 × 8 = 48)"],
    ],
    "កម្លាំងកែងគ្នា $F = \\sqrt{F_1^2 + F_2^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}$ ។",
    "For perpendicular forces, F = √(F₁² + F₂²) = √(36 + 64) = 10 N.",
  ),
  "les-g9-phys-08": chk(
    "chk-g9p-08",
    "ក្មេងម្នាក់រុញទ្វារដោយកម្លាំងកែង $F = 25\\text{ N}$ នៅចម្ងាយ $d = 0.8\\text{ m}$ ពីអ័ក្សបង្វិល ។ តើម៉ូម៉ង់នៃកម្លាំងស្មើប៉ុន្មាន?",
    "A student pushes a door perpendicularly with F = 25 N at distance d = 0.8 m from the hinge. What is the moment M?",
    [
      ["20 N·m", "20 N·m"],
      ["31.25 N·m", "31.25 N·m"],
      ["25.8 N·m", "25.8 N·m"],
      ["0.032 N·m", "0.032 N·m"],
    ],
    "$M = F \\cdot d = 25 \\times 0.8 = 20\\text{ N}\\cdot\\text{m}$ ។",
    "M = F · d = 25 N × 0.8 m = 20 N·m.",
  ),
  "les-g9-phys-09": chk(
    "chk-g9p-09",
    "តើលក្ខខណ្ឌណាធ្វើឱ្យវត្ថុមួយដែលស្ថិតលើផ្ទៃដេកមានលំនឹងស៊ប់ (លំនឹងស្តាទិចខ្ពស់)?",
    "Which condition gives a resting object greater stability on a horizontal surface?",
    [
      [
        "ទីប្រជុំទម្ងន់ $G$ ទាប និងផ្ទៃបាតទ្រទូលាយ",
        "Lower center of gravity G and wider support base",
      ],
      [
        "ទីប្រជុំទម្ងន់ $G$ ខ្ពស់ និងផ្ទៃបាតទ្រតូចចង្អៀត",
        "Higher center of gravity G and narrower support base",
      ],
      [
        "បន្ទាត់ឈរទម្ងន់ធ្លាក់នៅខាងក្រៅផ្ទៃបាតទ្រ",
        "Vertical weight line falls outside the support base",
      ],
      [
        "រាងកាយត្រូវតែជាស៊្វែរមូលនៅលើកំពូលភ្នំ",
        "Object must be a sphere balanced on a peak",
      ],
    ],
    "កាលណាទីប្រជុំទម្ងន់កាន់តែទាប និងផ្ទៃបាតកាន់តែធំ វត្ថុកាន់តែពិបាកដួលរលំ ។",
    "A lower center of gravity and wider base keep the line of weight inside the base when tilted.",
  ),
  "les-g9-phys-u1-exam": chk(
    "chk-g9p-u1",
    "របារស្មើសាច់គ្មានទម្ងន់មានអ័ក្សបង្វិលនៅចំណុច $O$ ។ កម្លាំង $F_1 = 40\\text{ N}$ នៅចម្ងាយ $d_1 = 0.3\\text{ m}$ ផ្នែកឆ្វេង មានលំនឹងជាមួយ $F_2$ នៅចម្ងាយ $d_2 = 0.6\\text{ m}$ ផ្នែកស្តាំ ។ រក $F_2$៖",
    "A weightless uniform bar pivots at O. F₁ = 40 N at d₁ = 0.3 m on the left balances F₂ at d₂ = 0.6 m on the right. Find F₂:",
    [
      ["20 N", "20 N"],
      ["80 N", "80 N"],
      ["12 N", "12 N"],
      ["40 N", "40 N"],
    ],
    "តាមទ្រឹស្តីបទម៉ូម៉ង់ $F_1 d_1 = F_2 d_2 \\implies 40 \\times 0.3 = F_2 \\times 0.6 \\implies F_2 = 20\\text{ N}$ ។",
    "Rotational equilibrium: F₁·d₁ = F₂·d₂ → 40 × 0.3 = F₂ × 0.6 → F₂ = 20 N.",
  ),

  // Unit 2: Simple Machines
  "les-g9-phys-10": chk(
    "chk-g9p-10",
    "ឧបករណ៍ណាជាឃ្នាស់ប្រភេទទី ២ (បន្ទុកស្ថិតនៅចន្លោះចំណុចទ្រ និងកម្លាំងចលករ)?",
    "Which tool is a Class 2 lever (load between fulcrum and effort)?",
    [
      ["រទេះរុញ និងប្រដាប់គៀបផ្លែឈើ", "Wheelbarrow and nutcracker"],
      ["កន្ត្រៃ និងជញ្ជីងដងស្មើ", "Scissors and equal-arm balance"],
      ["ដង្កៀប និងកន្ត្រៃកៀបសក់ (ចំណុចទ្រនៅចុង)", "Tweezers and fishing rod"],
      ["ដងស្ទូចត្រីដែលកាន់ដោយដៃ", "Handheld broom / fishing pole"],
    ],
    "រទេះរុញមានកង់ជាចំណុចទ្រនៅខាងមុខ បន្ទុកនៅកណ្តាល និងដៃកាន់ជាកម្លាំងចលករនៅខាងចុង ។",
    "In a wheelbarrow, the wheel axle is the fulcrum, the load sits in the tray, and effort lifts the handles.",
  ),
  "les-g9-phys-11": chk(
    "chk-g9p-11",
    "ប្លង់ទេររលោងមួយមានប្រវែង $l = 6\\text{ m}$ និងកម្ពស់ $h = 1.5\\text{ m}$ ។ គណនាផលប្រយោជន៍មេកានិចទ្រឹស្តី ($MA$)៖",
    "A frictionless inclined plane has length l = 6 m and height h = 1.5 m. Find its ideal mechanical advantage (MA):",
    [
      ["4", "4"],
      ["9", "9"],
      ["0.25", "0.25"],
      ["4.5", "4.5"],
    ],
    "$MA = \\frac{l}{h} = \\frac{6}{1.5} = 4$ (ចំណេញកម្លាំង ៤ ដង) ។",
    "Ideal MA of an inclined plane = l / h = 6 / 1.5 = 4.",
  ),
  "les-g9-phys-11-p1": chk(
    "chk-g9p-11p1",
    "ប្រព័ន្ធរ៉កចល័តមួយលើកបន្ទុក $P = 600\\text{ N}$ ឡើងកម្ពស់ $2\\text{ m}$ ដោយកម្លាំងទាញ $F = 250\\text{ N}$ កាត់ខ្សែ $6\\text{ m}$ ។ រកទិន្នផលម៉ាស៊ីន $\\eta$៖",
    "A pulley system lifts a 600 N load by 2 m using an effort of 250 N pulling 6 m of rope. Find efficiency η:",
    [
      ["80%", "80%"],
      ["75%", "75%"],
      ["125%", "125%"],
      ["41.7%", "41.7%"],
    ],
    "$W_{\\text{បានការ}} = 600 \\times 2 = 1200\\text{ J}$, $W_{\\text{សរុប}} = 250 \\times 6 = 1500\\text{ J} \\implies \\eta = \\frac{1200}{1500} = 80\\%$ ។",
    "W_out = 600 × 2 = 1200 J; W_in = 250 × 6 = 1500 J; η = 1200 / 1500 = 80%.",
  ),
  "les-g9-phys-u2-exam": chk(
    "chk-g9p-u2",
    "កង់យោងមួយមានកាំកង់ $R = 30\\text{ cm}$ និងកាំអ័ក្ស $r = 5\\text{ cm}$ ។ បើមិនគិតកកិត តើត្រូវការកម្លាំងប៉ុន្មានដើម្បីលើកធុងទឹកទម្ងន់ $180\\text{ N}$?",
    "A wheel and axle has wheel radius R = 30 cm and axle radius r = 5 cm. Ignoring friction, what effort lifts a 180 N bucket?",
    [
      ["30 N", "30 N"],
      ["1080 N", "1080 N"],
      ["6 N", "6 N"],
      ["36 N", "36 N"],
    ],
    "$F = P \\cdot \\frac{r}{R} = 180 \\times \\frac{5}{30} = 30\\text{ N}$ ។",
    "MA = R / r = 30 / 5 = 6, so ideal effort F = 180 / 6 = 30 N.",
  ),

  // Unit 3: Electricity & Ohm's Law
  "les-g9-phys-01": chk(
    "chk-g9p-01",
    "រេស៊ីស្ត័រ $R = 15\\ \\Omega$ មានចរន្ត $I = 0.4\\text{ A}$ ឆ្លងកាត់ ។ តើតង់ស្យុងរវាងគោលទាំងពីររបស់វាស្មើប៉ុន្មាន?",
    "A 15 Ω resistor carries a current of 0.4 A. What is the voltage across it?",
    [
      ["6 V", "6 V"],
      ["37.5 V", "37.5 V"],
      ["15.4 V", "15.4 V"],
      ["0.026 V", "0.026 V"],
    ],
    "តាមច្បាប់អូម $U = R \\cdot I = 15 \\times 0.4 = 6\\text{ V}$ ។",
    "By Ohm's Law, U = R · I = 15 Ω × 0.4 A = 6 V.",
  ),
  "les-g9-phys-02": chk(
    "chk-g9p-02",
    "រេស៊ីស្ត័រពីរ $R_1 = 6\\ \\Omega$ និង $R_2 = 3\\ \\Omega$ តជាខ្នែង ។ រករេស៊ីស្តង់សមមូល $R_{eq}$៖",
    "Two resistors R₁ = 6 Ω and R₂ = 3 Ω are connected in parallel. Find equivalent resistance R_eq:",
    [
      ["2 Ω", "2 Ω"],
      ["9 Ω", "9 Ω"],
      ["4.5 Ω", "4.5 Ω"],
      ["18 Ω", "18 Ω"],
    ],
    "$R_{eq} = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{6 \\times 3}{6 + 3} = \\frac{18}{9} = 2\\ \\Omega$ ។",
    "For two parallel resistors, R_eq = (6 × 3) / (6 + 3) = 2 Ω.",
  ),
  "les-g9-phys-06": chk(
    "chk-g9p-06",
    "ហេតុអ្វីហ្វុយហ្ស៊ីប (Fuse) ឬឌីសុងទ័រត្រូវភ្ជាប់ជាស៊េរីលើខ្សែភ្លើងផាស (Live wire) ក្នុងគេហដ្ឋាន?",
    "Why must a fuse or circuit breaker be connected in series on the live wire in household wiring?",
    [
      [
        "ដើម្បីផ្តាច់ចរន្តភ្លាមៗនៅពេលចរន្តលើសកំណត់ ឬឆ្លងចរន្តខ្លី",
        "To immediately cut off live voltage during overcurrent or short circuits",
      ],
      [
        "ដើម្បីបង្កើនតង់ស្យុងផ្គត់ផ្គង់ពី 220 V ទៅ 380 V",
        "To boost supply voltage from 220 V to 380 V",
      ],
      [
        "ដើម្បីតភ្ជាប់ឧបករណ៍ទាំងអស់ជាស៊េរីជាមួយម៉ែត្រភ្លើង",
        "To connect all home appliances in series with each other",
      ],
      [
        "ដើម្បីឱ្យចរន្តហូរចូលដីជានិច្ចពេលបើកកុងតាក់",
        "To continuously send current into the earth wire during normal use",
      ],
    ],
    "ដាក់លើខ្សែផាសដើម្បីពេលដាច់ សៀគ្វីខាងក្នុងផ្ទះគ្មានតង់ស្យុងគ្រោះថ្នាក់សេសសល់ ។",
    "Interrupting the live wire isolates the appliance from high potential if an overload or short circuit occurs.",
  ),
  "les-g9-phys-03": chk(
    "chk-g9p-03",
    "ម៉ាស៊ីនកម្តៅអគ្គិសនីមួយមានកម្លាំង $P = 1.5\\text{ kW}$ ប្រើរយៈពេល $2\\text{ h}$ ក្នុងមួយថ្ងៃ ។ តើវាស៊ីថាមពលប៉ុន្មាន kWh ក្នុង ១០ ថ្ងៃ?",
    "A 1.5 kW electric heater runs 2 hours per day. How many kWh does it consume in 10 days?",
    [
      ["30 kWh", "30 kWh"],
      ["3 kWh", "3 kWh"],
      ["15 kWh", "15 kWh"],
      ["7.5 kWh", "7.5 kWh"],
    ],
    "$E = P \\cdot t = 1.5\\text{ kW} \\times (2 \\times 10\\text{ h}) = 1.5 \\times 20 = 30\\text{ kWh}$ ។",
    "Total hours = 2 × 10 = 20 h; E = 1.5 kW × 20 h = 30 kWh.",
  ),
  "les-g9-phys-01-p1": chk(
    "chk-g9p-01p1",
    "រេស៊ីស្ត័រ $R_1 = 4\\ \\Omega$ តស៊េរីជាមួយក្រុមខ្នែង ($R_2 = 6\\ \\Omega \\parallel R_3 = 6\\ \\Omega$) ក្រោមតង់ស្យុង $U = 14\\text{ V}$ ។ រកចរន្តមេ $I$៖",
    "Resistor R₁ = 4 Ω is in series with parallel pair (R₂ = 6 Ω || R₃ = 6 Ω) across 14 V. Find total current I:",
    [
      ["2 A", "2 A"],
      ["0.875 A", "0.875 A"],
      ["3.5 A", "3.5 A"],
      ["1 A", "1 A"],
    ],
    "$R_{23} = 6/2 = 3\\ \\Omega \\implies R_{eq} = 4 + 3 = 7\\ \\Omega \\implies I = 14 / 7 = 2\\text{ A}$ ។",
    "Parallel pair = 6/2 = 3 Ω; total R = 4 + 3 = 7 Ω; main current I = 14 / 7 = 2 A.",
  ),
  "les-g9-phys-u3-exam": chk(
    "chk-g9p-u3",
    "ខ្សែចម្លងរេស៊ីស្តង់ $R = 10\\ \\Omega$ ឆ្លងកាត់ដោយចរន្ត $I = 3\\text{ A}$ រយៈពេល $t = 20\\text{ s}$ ។ រកបរិមាណកម្តៅស៊ូល $Q$៖",
    "A 10 Ω wire carries 3 A for 20 s. Find the Joule heat Q dissipated:",
    [
      ["1800 J", "1800 J"],
      ["600 J", "600 J"],
      ["300 J", "300 J"],
      ["900 J", "900 J"],
    ],
    "តាមច្បាប់ស៊ូល $Q = R I^2 t = 10 \\times 3^2 \\times 20 = 10 \\times 9 \\times 20 = 1800\\text{ J}$ ។",
    "Joule's Law: Q = R · I² · t = 10 × 9 × 20 = 1800 J.",
  ),

  // Unit 4: Electromagnetism & Transformers
  "les-g9-phys-04": chk(
    "chk-g9p-04",
    "ក្នុងសូលេណូអ៊ីតដែលមានចរន្តឆ្លងកាត់ តើកត្តាណា *មិន* បង្កើនអាំងតង់ស៊ីតេដែនម៉ាញេទិចខាងក្នុងស្នូល?",
    "For a current-carrying solenoid, which change does NOT increase its internal magnetic field strength?",
    [
      ["ប្រើស្នូលឈើ ឬប្លាស្ទិកជំនួសស្នូលដែកទន់", "Replacing the soft-iron core with a plastic or wood core"],
      ["បង្កើនអាំងតង់ស៊ីតេចរន្ត $I$", "Increasing current I"],
      ["បង្កើនចំនួនស្ពៀក្នុងមួយឯកតាប្រវែង $N/L$", "Increasing number of turns per unit length"],
      ["បន្ថែមស្នូលដែកទន់ចូលក្នុងសូលេណូអ៊ីត", "Inserting a soft-iron core inside the coils"],
    ],
    "ដែកទន់បង្រួមនិងពង្រីកខ្សែដែនម៉ាញេទិចខ្លាំង ចំណែកប្លាស្ទិក/ឈើមិនមែនសារធាតុម៉ាញេទិចទេ ។",
    "Soft iron strongly intensifies the magnetic field, whereas plastic or wood is non-ferromagnetic.",
  ),
  "les-g9-phys-12": chk(
    "chk-g9p-12",
    "ខ្សែចម្លងត្រង់ប្រវែង $L = 0.5\\text{ m}$ ដាក់កែងក្នុងដែនម៉ាញេទិចឯកសណ្ឋាន $B = 0.4\\text{ T}$ មានចរន្ត $I = 5\\text{ A}$ ។ រកកម្លាំងម៉ាញេទិច $F$៖",
    "A 0.5 m straight wire perpendicular to a 0.4 T magnetic field carries 5 A. Find magnetic force F:",
    [
      ["1.0 N", "1.0 N"],
      ["10 N", "10 N"],
      ["0.1 N", "0.1 N"],
      ["4.0 N", "4.0 N"],
    ],
    "$F = B I L = 0.4 \\times 5 \\times 0.5 = 1.0\\text{ N}$ ។",
    "F = B · I · L = 0.4 × 5 × 0.5 = 1.0 N.",
  ),
  "les-g9-phys-13": chk(
    "chk-g9p-13",
    "ត្រង់ស្វូម៉ាទ័រល្អឥតខ្ចោះមួយមាន $N_1 = 500$ ស្ពៀ និង $N_2 = 100$ ស្ពៀ ភ្ជាប់នឹងតង់ស្យុងចូលឆ្លាស់ $U_1 = 220\\text{ V}$ ។ រកតង់ស្យុងចេញ $U_2$៖",
    "An ideal transformer has N₁ = 500 primary turns and N₂ = 100 secondary turns with U₁ = 220 V AC. Find U₂:",
    [
      ["44 V (ត្រង់ស្វូទម្លាក់តង់ស្យុង)", "44 V (Step-down transformer)"],
      ["1100 V (ត្រង់ស្វូដំឡើងតង់ស្យុង)", "1100 V (Step-up transformer)"],
      ["220 V", "220 V"],
      ["110 V", "110 V"],
    ],
    "$\\frac{U_2}{U_1} = \\frac{N_2}{N_1} \\implies U_2 = 220 \\times \\frac{100}{500} = 44\\text{ V}$ ។",
    "U₂ = U₁ · (N₂ / N₁) = 220 × (100 / 500) = 44 V (step-down).",
  ),
  "les-g9-phys-u4-exam": chk(
    "chk-g9p-u4",
    "ហេតុអ្វីរោងចក្រអគ្គិសនីដំឡើងតង់ស្យុងឱ្យខ្ពស់ខ្លាំងមុនបញ្ជូនតាមខ្សែកាបផ្លូវឆ្ងាយ?",
    "Why do power plants step up transmission voltage to very high levels for long-distance lines?",
    [
      [
        "ដើម្បីបន្ថយចរន្ត $I$ និងបន្ថយការបាត់បង់កម្តៅ $P_{\\text{loss}} = R I^2$",
        "To reduce current I and cut resistive heating losses P_loss = R·I²",
      ],
      [
        "ដើម្បីបង្កើនរេស៊ីស្តង់ខ្សែភ្លើងតាមផ្លូវ",
        "To increase wire resistance along the transmission line",
      ],
      [
        "ដើម្បីប្តូរចរន្តឆ្លាស់ (AC) ទៅជាចរន្តជាប់ (DC) ក្នុងផ្ទះ",
        "To turn AC into DC inside household wall outlets",
      ],
      [
        "ព្រោះត្រង់ស្វូម៉ាទ័រមិនអាចដំណើរការជាមួយចរន្តតូចបានទេ",
        "Because transformers cannot operate with small currents",
      ],
    ],
    "សម្រាប់អានុភាព $P=UI$ ថេរ កាលណា $U$ កើន $I$ ថយចុះ ហើយការខាតកម្តៅ $R I^2$ ថយចុះតាមការ៉េ ។",
    "At fixed power P = UI, higher U reduces current I, slashing line heat loss R·I² dramatically.",
  ),

  // Unit 5: Optics, Mirrors & Thin Lenses
  "les-g9-phys-14": chk(
    "chk-g9p-14",
    "សិស្សម្នាក់ឈរចម្ងាយ $1.8\\text{ m}$ នៅមុខកញ្ចក់រាប ។ តើចម្ងាយរវាងសិស្សនិងរូបភាពរបស់គាត់ស្មើប៉ុន្មាន?",
    "A student stands 1.8 m in front of a plane mirror. What is the distance between the student and their image?",
    [
      ["3.6 m", "3.6 m"],
      ["1.8 m", "1.8 m"],
      ["0.9 m", "0.9 m"],
      ["0 m", "0 m"],
    ],
    "រូបភាពកញ្ចក់រាបស្ថិតនៅខាងក្រោយកញ្ចក់ចម្ងាយស្មើ $1.8\\text{ m}$ ដូច្នេះចម្ងាយសរុប $= 1.8 + 1.8 = 3.6\\text{ m}$ ។",
    "The virtual image sits 1.8 m behind the mirror, so object-to-image distance = 1.8 + 1.8 = 3.6 m.",
  ),
  "les-g9-phys-05": chk(
    "chk-g9p-05",
    "កាំពន្លឺចូលពីខ្យល់ ($n_1 \\approx 1$) ទៅកញ្ចក់ ($n_2 = 1.5$) ដោយមុំចូល $i = 45^\\circ$ ។ តើមុំចំណាំងបែរ $r$ ប្រៀបធៀបនឹង $i$ យ៉ាងដូចម្តេច?",
    "Light travels from air (n₁ ≈ 1) into glass (n₂ = 1.5) at incidence angle i = 45°. How does refracted angle r compare to i?",
    [
      [
        "$r < i$ (ងាកចូលកៀកខ្សែកែង N)",
        "r < i (bends toward the normal N)",
      ],
      [
        "$r > i$ (ងាកចេញឆ្ងាយពីខ្សែកែង N)",
        "r > i (bends away from the normal N)",
      ],
      ["$r = i = 45^\\circ$ គ្មានការបែរទិស", "r = i = 45° with no bending"],
      ["ពន្លឺឆ្លុះទាំងស្រុងត្រឡប់មកវិញ", "Total internal reflection occurs"],
    ],
    "ពន្លឺចូលមជ្ឈដ្ឋានដង់ស៊ីតេអុបទិកធំជាង ($n_2 > n_1$) ល្បឿនថយ ដូច្នេះបែរចូលកៀកខ្សែកែង ($r < i$) ។",
    "Entering an optically denser medium (n₂ > n₁) slows light down and bends the ray toward the normal (r < i).",
  ),
  "les-g9-phys-15": chk(
    "chk-g9p-15",
    "វត្ថុពិតដាក់នៅចម្ងាយ $p = 30\\text{ cm}$ មុខឡង់ទីប្រមូលមានប្រវែងកំណុំ $f = 15\\text{ cm}$ ។ រកចម្ងាយរូបភាព $q$៖",
    "A real object sits p = 30 cm before a converging lens of focal length f = 15 cm. Find image distance q:",
    [
      ["q = 30 cm (រូបភាពពិត បញ្ច្រាសទិស ទំហំប៉ុនវត្ថុ)", "q = 30 cm (Real, inverted, same size)"],
      ["q = 15 cm", "q = 15 cm"],
      ["q = -30 cm (រូបភាពមិនពិត)", "q = -30 cm (Virtual image)"],
      ["q = 45 cm", "q = 45 cm"],
    ],
    "$\\frac{1}{q} = \\frac{1}{f} - \\frac{1}{p} = \\frac{1}{15} - \\frac{1}{30} = \\frac{1}{30} \\implies q = 30\\text{ cm}$ (ករណី $p = 2f$) ។",
    "1/q = 1/15 - 1/30 = 1/30 → q = 30 cm (special case p = 2f gives real same-size inverted image).",
  ),
  "les-g9-phys-15-p1": chk(
    "chk-g9p-15p1",
    "ឡង់ទីប្រមូលមួយមានប្រវែងកំណុំ $f = 20\\text{ cm}$ ។ គណនាវើហ្សង់ (Power) $C$ នៃឡង់ទីជាដ្យូបទ្រី (dioptre, $\\delta$)៖",
    "A converging lens has focal length f = 20 cm. Calculate its optical power C in dioptres (δ):",
    [
      ["+5 δ", "+5 δ"],
      ["+0.05 δ", "+0.05 δ"],
      ["-5 δ", "-5 δ"],
      ["+20 δ", "+20 δ"],
    ],
    "ប្តូរ $f = 20\\text{ cm} = 0.2\\text{ m} \\implies C = \\frac{1}{f} = \\frac{1}{0.2} = +5\\ \\delta$ ។",
    "Convert f = 20 cm = 0.2 m, then optical power C = 1 / 0.2 = +5 δ.",
  ),
  "les-g9-phys-u5-exam": chk(
    "chk-g9p-u5",
    "កាំពន្លឺប៉ះកញ្ចក់រាបដោយបង្កើតមុំ $30^\\circ$ ជាមួយ *ផ្ទៃកញ្ចក់* ។ តើមុំឆ្លុះ $r$ ស្មើប៉ុន្មានដឺក្រេ?",
    "A light ray strikes a plane mirror making a 30° angle with the MIRROR SURFACE. What is the angle of reflection r?",
    [
      ["60° (ព្រោះ i = 90° - 30° = 60°)", "60° (since i = 90° - 30° = 60°)"],
      ["30°", "30°"],
      ["120°", "120°"],
      ["90°", "90°"],
    ],
    "មុំចូល $i$ វាស់ធៀបនឹងខ្សែកែង $N$ ដូច្នេះ $i = 90^\\circ - 30^\\circ = 60^\\circ \\implies r = i = 60^\\circ$ ។",
    "Angles of incidence and reflection are measured from the normal: i = 90° - 30° = 60°, so r = 60°.",
  ),
};

const RAW_G9_PHYSICS_EXERCISES: Record<string, PracticeExercise[]> = {
  // Unit 1: Forces, Moments & Center of Gravity
  "les-g9-phys-07": [
    ex(
      "ex-g9p-07-1",
      "បំបែកកម្លាំងទាញរទេះតាមអ័ក្សដេក និងឈរ",
      "Resolve Pulling Force Into Horizontal & Vertical Components",
      "សិស្សម្នាក់ទាញខ្សែរទេះដោយកម្លាំង $F = 100\\text{ N}$ បង្កើតមុំ $60^\\circ$ ធៀបនឹងផ្ទៃដេក ($\\cos 60^\\circ = 0.5$) ។ រកផ្នែកកម្លាំងទាញទៅមុខ $F_x$៖",
      "A student pulls a cart with F = 100 N at 60° above horizontal (cos 60° = 0.5). Find forward horizontal component Fₓ:",
      "F_x = F \\cos\\alpha",
      [
        ["50 N", "50 N"],
        ["86.6 N", "86.6 N"],
        ["100 N", "100 N"],
        ["200 N", "200 N"],
      ],
      "$F_x = F \\cos 60^\\circ = 100 \\times 0.5 = 50\\text{ N}$ ចំណែកផ្នែកឈរ $F_y = 100 \\sin 60^\\circ \\approx 86.6\\text{ N}$ ។",
      "Fₓ = F cos 60° = 100 × 0.5 = 50 N (while vertical lift component F_y ≈ 86.6 N).",
      "កម្លាំងតាមអ័ក្សដេកជាប់មុំ $\\alpha$ ប្រើ $\\cos\\alpha$!",
    ),
  ],
  "les-g9-phys-08": [
    ex(
      "ex-g9p-08-1",
      "លំនឹងរង្វិលនៃរបារដងថ្លឹង",
      "Rotational Equilibrium of a Balanced Beam",
      "ដងឈើស្រាលប្រវែង $1.5\\text{ m}$ មានអ័ក្សនៅត្រង់ $O$ ។ ព្យួរម៉ាស $m_1 = 6\\text{ kg}$ ចម្ងាយ $0.5\\text{ m}$ ពី $O$ ($g = 10\\text{ N/kg}$) ។ ត្រូវទប់ចុងម្ខាងទៀតចម្ងាយ $1.0\\text{ m}$ ពី $O$ ដោយកម្លាំងកែង $F_2$ ប៉ុន្មានញូតុន?",
      "A light beam pivots at O. A 6 kg mass hangs 0.5 m left of O (g = 10 N/kg). What perpendicular force F₂ at 1.0 m right of O keeps balance?",
      "F_1 d_1 = F_2 d_2",
      [
        ["30 N", "30 N"],
        ["60 N", "60 N"],
        ["120 N", "120 N"],
        ["15 N", "15 N"],
      ],
      "ទម្ងន់ $P_1 = 6 \\times 10 = 60\\text{ N}$ ។ ម៉ូម៉ង់ $60 \\times 0.5 = F_2 \\times 1.0 \\implies F_2 = 30\\text{ N}$ ។",
      "P₁ = 60 N; torque balance 60 × 0.5 = F₂ × 1.0 → F₂ = 30 N.",
      "កុំភ្លេចប្តូរម៉ាស $m$ (kg) ទៅជាទម្ងន់ $P = m g$ (N) មុនគណនាម៉ូម៉ង់!",
    ),
  ],
  "les-g9-phys-09": [
    ex(
      "ex-g9p-09-1",
      "កំណត់លំនឹងឡានដឹកទំនិញលើផ្លូវទេរ",
      "Stability of a Loaded Truck on a Slope",
      "ហេតុអ្វីរថយន្តដឹកកុងតឺន័រខ្ពស់ៗងាយក្រឡាប់នៅផ្លូវកោង ជាងរថយន្តស្ព័រទាប?",
      "Why do tall cargo trucks tip over more easily on sharp curves than low sports cars?",
      "G\\text{ ខ្ពស់} \\implies \\text{ងាយហួសផ្ទៃបាត}",
      [
        [
          "ព្រោះទីប្រជុំទម្ងន់ $G$ នៅខ្ពស់ ធ្វើឱ្យបន្ទាត់ឈរទម្ងន់ងាយធ្លាក់ចេញក្រៅផ្ទៃបាតកង់",
          "Higher G makes the vertical weight vector leave the wheelbase more easily",
        ],
        [
          "ព្រោះរថយន្តស្ព័រគ្មានទម្ងន់ទាញចុះក្រោមទេ",
          "Because sports cars have zero downward gravitational force",
        ],
        [
          "ព្រោះទីប្រជុំទម្ងន់របស់ឡានធំស្ថិតនៅក្រោមកង់",
          "Because a tall truck's center of gravity sits below the tires",
        ],
        [
          "ព្រោះកម្លាំងកកិតកង់ប្រែជាកម្លាំងរុញឡើងលើ",
          "Because tire friction turns into an upward lift force",
        ],
      ],
      "ទីប្រជុំទម្ងន់ $G$ កាន់តែខ្ពស់ មុំផ្អៀងអតិបរមាមុនដួលកាន់តែតូច ព្រោះខ្សែឈរពី $G$ ឆាប់ហួសគែមកង់ខាងក្រៅ ។",
      "A higher center of gravity needs a smaller tilt angle for the weight vector to fall outside the support base.",
      "ផ្ទុកទំនិញធ្ងន់នៅជាន់ក្រោមជួយបញ្ចុះទីប្រជុំទម្ងន់ $G$!",
    ),
  ],
  "les-g9-phys-u1-exam": [
    ex(
      "ex-g9p-u1-1",
      "លំហាត់សំយោគជំពូក ១ ៖ បង្គុំកម្លាំង និងម៉ូម៉ង់",
      "Unit 1 Capstone: Force Resultant & Beam Moment",
      "កម្លាំងកែងគ្នា $F_x = 12\\text{ N}$ និង $F_y = 5\\text{ N}$ ធ្វើអំពើលើដងគន្លាស់ចម្ងាយ $d = 0.4\\text{ m}$ ។ គណនាកម្លាំងផ្គួប $F$ រួចរកម៉ូម៉ង់អតិបរមា $M = F\\cdot d$៖",
      "Perpendicular forces Fₓ = 12 N and F_y = 5 N combine at lever arm d = 0.4 m. Find resultant F and maximum moment M = F·d:",
      "F = \\sqrt{F_x^2 + F_y^2},\\ M = F d",
      [
        ["F = 13 N, M = 5.2 N·m", "F = 13 N, M = 5.2 N·m"],
        ["F = 17 N, M = 6.8 N·m", "F = 17 N, M = 6.8 N·m"],
        ["F = 7 N, M = 2.8 N·m", "F = 7 N, M = 2.8 N·m"],
        ["F = 13 N, M = 32.5 N·m", "F = 13 N, M = 32.5 N·m"],
      ],
      "$F = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\text{ N}$; $M = 13 \\times 0.4 = 5.2\\text{ N}\\cdot\\text{m}$ ។",
      "F = √(144 + 25) = 13 N; M = 13 × 0.4 = 5.2 N·m.",
      "ស្គាល់ត្រីកោណពិតាហ្គ័រពិសេស (5, 12, 13) ជួយដោះស្រាយបានរហ័ស!",
    ),
  ],

  // Unit 2: Simple Machines
  "les-g9-phys-10": [
    ex(
      "ex-g9p-10-1",
      "គណនាឃ្នាស់ប្រភេទទី ១ លើកថ្មធំ",
      "Class 1 Lever Force Calculation",
      "កម្មករម្នាក់ប្រើដំបងដែកប្រវែងសរុប $2.4\\text{ m}$ គាស់ថ្មទម្ងន់ $P = 1500\\text{ N}$ ដោយដាក់ថ្មទ្រចម្ងាយ $d_P = 0.4\\text{ m}$ ពីថ្មធំ ។ រកកម្លាំងចលករ $F$ នៅចុងដៃ៖",
      "A worker uses a 2.4 m crowbar to pry a 1500 N rock with the fulcrum d_P = 0.4 m from the rock. Find effort F at the handle end:",
      "d_F = L - d_P,\\ F \\cdot d_F = P \\cdot d_P",
      [
        ["300 N", "300 N"],
        ["250 N", "250 N"],
        ["375 N", "375 N"],
        ["600 N", "600 N"],
      ],
      "ដៃឃ្នាស់កម្លាំងចលករ $d_F = 2.4 - 0.4 = 2.0\\text{ m}$ ។ តាម $F \\times 2.0 = 1500 \\times 0.4 \\implies F = 300\\text{ N}$ ។",
      "Effort arm d_F = 2.4 - 0.4 = 2.0 m; F × 2.0 = 1500 × 0.4 → F = 300 N.",
      "ប្រយ័ត្ន! $d_F$ ជាចម្ងាយពី *ចំណុចទ្រ* ទៅ *ដៃ* ($2.4 - 0.4 = 2.0\\text{ m}$) មិនមែនប្រវែងដំបងសរុបទេ!",
    ),
  ],
  "les-g9-phys-11": [
    ex(
      "ex-g9p-11-1",
      "ល្បឿនរង្វិលស្ពឺបញ្ជូនចលនា (Gear Ratio)",
      "Gear Ratio & Angular Speed",
      "ស្ពឺចលករ $Z_1 = 20$ ធ្មេញ វិលដោយល្បឿន $300\\text{ rpm}$ ទាក់ទងនឹងស្ពឺទទួល $Z_2 = 60$ ធ្មេញ ។ រកល្បឿនរង្វិលនៃស្ពឺទី ២ ($n_2$)៖",
      "A driving gear with Z₁ = 20 teeth spins at 300 rpm and meshes with a Z₂ = 60 teeth gear. Find driven gear speed n₂:",
      "n_1 Z_1 = n_2 Z_2",
      [
        ["100 rpm", "100 rpm"],
        ["900 rpm", "900 rpm"],
        ["200 rpm", "200 rpm"],
        ["50 rpm", "50 rpm"],
      ],
      "តាម $n_1 Z_1 = n_2 Z_2 \\implies n_2 = 300 \\times \\frac{20}{60} = 100\\text{ rpm}$ (យឺតជាង ៣ ដង តែកម្លាំងបង្វិលធំជាង ៣ ដង) ។",
      "n₂ = 300 × (20 / 60) = 100 rpm (3× slower speed, 3× higher torque).",
      "ស្ពឺធំជាងវិលយឺតជាង ប៉ុន្តែផ្តល់ម៉ូម៉ង់បង្វិលខ្លាំងជាង!",
    ),
  ],
  "les-g9-phys-11-p1": [
    ex(
      "ex-g9p-11p1-1",
      "គណនាកម្មន្ត និងទិន្នផលលើប្លង់ទេរមានកកិត",
      "Work, Friction Loss & Efficiency on an Inclined Plane",
      "គេអូសធុងទំនិញទម្ងន់ $P = 800\\text{ N}$ ឡើងប្លង់ទេរប្រវែង $l = 5\\text{ m}$ កម្ពស់ $h = 2\\text{ m}$ ដោយកម្លាំងទាញ $F = 400\\text{ N}$ ។ រកទិន្នផល $\\eta$ និងកម្លាំងកកិត $f$៖",
      "An 800 N crate is pulled up a 5 m ramp of height 2 m with effort F = 400 N. Find efficiency η and friction force f:",
      "\\eta = \\frac{P h}{F l},\\ W_{in} = W_{out} + f\\cdot l",
      [
        ["η = 80%, f = 80 N", "η = 80%, f = 80 N"],
        ["η = 40%, f = 160 N", "η = 40%, f = 160 N"],
        ["η = 80%, f = 400 N", "η = 80%, f = 400 N"],
        ["η = 50%, f = 200 N", "η = 50%, f = 200 N"],
      ],
      "$W_{\\text{បានការ}} = 800 \\times 2 = 1600\\text{ J}$, $W_{\\text{សរុប}} = 400 \\times 5 = 2000\\text{ J} \\implies \\eta = 80\\%$ ។ កម្មន្តកកិត $f \\cdot 5 = 2000 - 1600 = 400\\text{ J} \\implies f = 80\\text{ N}$ ។",
      "W_out = 1600 J, W_in = 2000 J → η = 80%. Friction work = 400 J over 5 m → f = 80 N.",
      "កម្មន្តខាតបង់ = កម្មន្តសរុប − កម្មន្តបានការ = $f \\cdot l$!",
    ),
  ],
  "les-g9-phys-u2-exam": [
    ex(
      "ex-g9p-u2-1",
      "វិញ្ញាសាប៉ាឡាំងរ៉ក (Block & Tackle)",
      "Unit 2 Exam: Compound Pulley System",
      "ប៉ាឡាំងមានខ្សែទ្របន្ទុក $n = 4$ ខ្សែ ប្រើលើកទំនិញ $P = 1200\\text{ N}$ ឡើងកម្ពស់ $3\\text{ m}$ ។ បើទិន្នផលម៉ាស៊ីនស្មើ $75\\%$ តើត្រូវទាញដោយកម្លាំង $F$ ប៉ុន្មានញូតុន?",
      "A 4-strand pulley system lifts 1200 N by 3 m with 75% efficiency. What effort F is required?",
      "MA_{\\text{ideal}} = n,\\ F = \\frac{P}{n \\cdot \\eta}",
      [
        ["400 N", "400 N"],
        ["300 N", "300 N"],
        ["225 N", "225 N"],
        ["900 N", "900 N"],
      ],
      "កម្លាំងទ្រឹស្តី $F_0 = 1200 / 4 = 300\\text{ N}$ ។ ដោយ $\\eta = 0.75$ ដូច្នេះ $F = \\frac{300}{0.75} = 400\\text{ N}$ ។",
      "Ideal effort = 1200 / 4 = 300 N; with 75% efficiency, actual F = 300 / 0.75 = 400 N.",
      "ទិន្នផលក្រោម 100% ធ្វើឱ្យកម្លាំងទាញពិតប្រាកដធំជាងកម្លាំងទ្រឹស្តី!",
    ),
  ],

  // Unit 3: Electricity & Ohm's Law
  "les-g9-phys-01": [
    ex(
      "ex-g9p-01-1",
      "គណនារេស៊ីស្តង់ និងបន្ទុកអគ្គិសនីហូរឆ្លងកាត់",
      "Resistance & Total Charge Flow Calculation",
      "អំពូលភ្លើងមួយដំណើរការក្រោមតង់ស្យុង $U = 12\\text{ V}$ មានចរន្ត $I = 0.5\\text{ A}$ ឆ្លងកាត់រយៈពេល $2\\text{ នាទី}$ ។ រករេស៊ីស្តង់ $R$ និងបន្ទុកអគ្គិសនី $q = I t$៖",
      "A 12 V lamp draws 0.5 A for 2 minutes. Find filament resistance R and total charge q = I·t:",
      "R = \\frac{U}{I},\\ q = I t",
      [
        ["R = 24 Ω, q = 60 C", "R = 24 Ω, q = 60 C"],
        ["R = 6 Ω, q = 1 C", "R = 6 Ω, q = 1 C"],
        ["R = 24 Ω, q = 1 C", "R = 24 Ω, q = 1 C"],
        ["R = 12.5 Ω, q = 120 C", "R = 12.5 Ω, q = 120 C"],
      ],
      "$R = 12 / 0.5 = 24\\ \\Omega$ ។ ពេល $t = 2 \\times 60 = 120\\text{ s} \\implies q = 0.5 \\times 120 = 60\\text{ C}$ ។",
      "R = 12 / 0.5 = 24 Ω; t = 120 s → charge q = 0.5 × 120 = 60 C.",
      "កុំភ្លេចប្តូរនាទីទៅជាវិនាទី (s) មុនគណនាបន្ទុកគូឡុំ $q$!",
    ),
  ],
  "les-g9-phys-02": [
    ex(
      "ex-g9p-02-1",
      "ចែកតង់ស្យុង និងចែកចរន្តក្នុងសៀគ្វីស៊េរី-ខ្នែង",
      "Voltage & Current Divider in Series-Parallel Resistors",
      "រេស៊ីស្ត័រ $R_1 = 10\\ \\Omega$ និង $R_2 = 20\\ \\Omega$ តជាខ្នែង ភ្ជាប់នឹងប្រភព $U = 20\\text{ V}$ ។ គណនាចរន្ត $I_1$, $I_2$ និងចរន្តមេ $I$៖",
      "Resistors R₁ = 10 Ω and R₂ = 20 Ω are in parallel across 20 V. Find I₁, I₂, and total current I:",
      "I_1 = \\frac{U}{R_1},\\ I_2 = \\frac{U}{R_2},\\ I = I_1 + I_2",
      [
        ["I₁ = 2 A, I₂ = 1 A, I = 3 A", "I₁ = 2 A, I₂ = 1 A, I = 3 A"],
        ["I₁ = 1 A, I₂ = 2 A, I = 3 A", "I₁ = 1 A, I₂ = 2 A, I = 3 A"],
        ["I₁ = 0.67 A, I₂ = 0.67 A, I = 0.67 A", "I₁ = 0.67 A, I₂ = 0.67 A, I = 0.67 A"],
        ["I₁ = 2 A, I₂ = 1 A, I = 1.5 A", "I₁ = 2 A, I₂ = 1 A, I = 1.5 A"],
      ],
      "ខ្នែងមានតង់ស្យុងស្មើគ្នា $20\\text{ V}$៖ $I_1 = 20/10 = 2\\text{ A}$, $I_2 = 20/20 = 1\\text{ A} \\implies I = 2 + 1 = 3\\text{ A}$ ។",
      "In parallel both branches see 20 V: I₁ = 20/10 = 2 A, I₂ = 20/20 = 1 A, total I = 3 A.",
      "សាខាណាមានរេស៊ីស្តង់តូចជាង ស្រូបចរន្តធំជាង!",
    ),
  ],
  "les-g9-phys-06": [
    ex(
      "ex-g9p-06-1",
      "ជ្រើសរើសហ្វុយហ្ស៊ីបការពារសៀគ្វីក្នុងផ្ទះ 220 V",
      "Sizing Household Circuit Fuse (220 V)",
      "ខ្សែភ្លើងមេក្នុងបន្ទប់មួយផ្គត់ផ្គង់ $U = 220\\text{ V}$ ភ្ជាប់ជាខ្នែងនូវម៉ាស៊ីនត្រជាក់ $1100\\text{ W}$ ទូទឹកកក $440\\text{ W}$ និងកង្ហារ $220\\text{ W}$ ។ តើចរន្តមេសរុបស្មើប៉ុន្មាន និងគួរប្រើឌីសុងទ័រប៉ុន្មានអំពែ?",
      "A 220 V household branch powers an 1100 W AC, 440 W fridge, and 220 W fan in parallel. Find total current and safe breaker rating:",
      "P_{\\text{total}} = \\sum P_i,\\ I = \\frac{P_{\\text{total}}}{U}",
      [
        ["I = 8 A → ប្រើឌីសុងទ័រ 10 A", "I = 8 A → use 10 A breaker"],
        ["I = 8 A → ប្រើឌីសុងទ័រ 5 A", "I = 8 A → use 5 A breaker"],
        ["I = 17.6 A → ប្រើឌីសុងទ័រ 20 A", "I = 17.6 A → use 20 A breaker"],
        ["I = 4 A → ប្រើឌីសុងទ័រ 6 A", "I = 4 A → use 6 A breaker"],
      ],
      "$P_{\\text{total}} = 1100 + 440 + 220 = 1760\\text{ W} \\implies I = \\frac{1760}{220} = 8\\text{ A}$ ដូច្នេះប្រើ 10 A ទើបមិនលោតផ្ទុះពេលបើកព្រមគ្នា ។",
      "P_total = 1760 W → I = 1760 / 220 = 8 A, so choose the next higher standard rating (10 A).",
      "ជ្រើសរើសហ្វុយហ្ស៊ីបខ្ពស់ជាងចរន្តអតិបរមាប្រើការធម្មតាបន្តិច!",
    ),
  ],
  "les-g9-phys-03": [
    ex(
      "ex-g9p-03-1",
      "អានុភាពកម្តៅលើរេស៊ីស្ត័រ និងពេលដាំទឹក",
      "Heating Power & Time to Boil Water",
      "កំសៀវអគ្គិសនី $(220\\text{ V} - 1100\\text{ W})$ ប្រើដាំទឹក $1\\text{ kg}$ ($c = 4200\\text{ J/kg}\\cdot^\\circ\\text{C}$) ពី $20^\\circ\\text{C}$ ដល់ $100^\\circ\\text{C}$ ដោយទិន្នផល $80\\%$ ។ គណនារយៈពេលដាំទឹក $t$៖",
      "A 1100 W electric kettle heats 1 kg of water (c = 4200 J/kg·°C) from 20°C to 100°C at 80% efficiency. Find heating time t:",
      "Q_{\\text{useful}} = m c \\Delta T,\\ t = \\frac{Q_{\\text{useful}}}{\\eta P}",
      [
        ["381.8 s (ប្រហែល 6 នាទី 22 វិនាទី)", "381.8 s (~6 min 22 s)"],
        ["305.5 s", "305.5 s"],
        ["420 s", "420 s"],
        ["244.4 s", "244.4 s"],
      ],
      "$Q_{\\text{useful}} = 1 \\times 4200 \\times (100 - 20) = 336\\,000\\text{ J}$; $P_{\\text{useful}} = 0.8 \\times 1100 = 880\\text{ W} \\implies t = 336000 / 880 \\approx 381.8\\text{ s}$ ។",
      "Q = 1 × 4200 × 80 = 336,000 J; useful power = 0.8 × 1100 = 880 W → t = 381.8 s.",
      "ចំណាយអានុភាពបានការ $\\eta P$ ទើបគណនាពេលពិតប្រាកដត្រូវ!",
    ),
  ],
  "les-g9-phys-01-p1": [
    ex(
      "ex-g9p-01p1-1",
      "គណនាវិក្កយបត្រថ្លៃភ្លើងប្រចាំខែ (30 ថ្ងៃ)",
      "Monthly Electricity Bill Calculation (30 Days)",
      "គ្រួសារមួយប្រើអំពូល LED 4 គ្រាប់ ($15\\text{ W}$ មួយគ្រាប់) $5\\text{ h/ថ្ងៃ}$ និងឆ្នាំងបាយ $600\\text{ W}$ $1\\text{ h/ថ្ងៃ}$ ។ បើភ្លើងថ្លៃ $650\\text{ រៀល/kWh}$ តើអស់ប្រាក់ប៉ុន្មានក្នុង ៣០ ថ្ងៃ?",
      "A home runs four 15 W LED bulbs for 5 h/day and a 600 W rice cooker for 1 h/day. At 650 KHR/kWh, find the 30-day bill:",
      "E_{\\text{month}} = 30 \\sum (P_{\\text{kW}} \\cdot t_{\\text{h/day}})",
      [
        ["17,550 KHR (27 kWh)", "17,550 KHR (27 kWh)"],
        ["11,700 KHR (18 kWh)", "11,700 KHR (18 kWh)"],
        ["19,500 KHR (30 kWh)", "19,500 KHR (30 kWh)"],
        ["5,850 KHR (9 kWh)", "5,850 KHR (9 kWh)"],
      ],
      "អំពូល: $0.06\\text{ kW} \\times 5 = 0.3\\text{ kWh/ថ្ងៃ}$; ឆ្នាំងបាយ: $0.6 \\times 1 = 0.6\\text{ kWh/ថ្ងៃ}$ ។ សរុប ១ ថ្ងៃ $= 0.9\\text{ kWh} \\implies$ ៣០ ថ្ងៃ $= 27\\text{ kWh} \\times 650 = 17\\,550\\text{ រៀល}$ ។",
      "Daily = 4×0.015×5 + 0.6×1 = 0.9 kWh/day; 30 days = 27 kWh × 650 = 17,550 KHR.",
      "ប្តូរវ៉ាត់ (W) ទៅគីឡូវ៉ាត់ (kW) ដោយចែកនឹង 1000 ជាមុនសិន!",
    ),
  ],
  "les-g9-phys-u3-exam": [
    ex(
      "ex-g9p-u3-1",
      "វិញ្ញាសាឌីប្លូម ៖ សៀគ្វីចម្រុះ និងអានុភាព",
      "Unit 3 Brevet Exam: Mixed Circuit & Power",
      "រេស៊ីស្ត័រ $R_1 = 6\\ \\Omega$ តស៊េរីជាមួយ $(R_2 = 12\\ \\Omega \\parallel R_3 = 4\\ \\Omega)$ ក្រោមតង់ស្យុង $U = 18\\text{ V}$ ។ រកចរន្តមេ $I$ និងអានុភាពលើ $R_1$ ($P_1 = R_1 I^2$)៖",
      "R₁ = 6 Ω is in series with (R₂ = 12 Ω || R₃ = 4 Ω) across U = 18 V. Find total current I and power P₁ in R₁:",
      "R_{23} = \\frac{R_2 R_3}{R_2 + R_3},\\ I = \\frac{U}{R_1 + R_{23}}",
      [
        ["I = 2 A, P₁ = 24 W", "I = 2 A, P₁ = 24 W"],
        ["I = 0.82 A, P₁ = 4 W", "I = 0.82 A, P₁ = 4 W"],
        ["I = 3 A, P₁ = 54 W", "I = 3 A, P₁ = 54 W"],
        ["I = 2 A, P₁ = 12 W", "I = 2 A, P₁ = 12 W"],
      ],
      "$R_{23} = \\frac{12 \\times 4}{12 + 4} = 3\\ \\Omega \\implies R_{eq} = 6 + 3 = 9\\ \\Omega \\implies I = 18 / 9 = 2\\text{ A}$; $P_1 = 6 \\times 2^2 = 24\\text{ W}$ ។",
      "R₂₃ = (12×4)/16 = 3 Ω; R_eq = 9 Ω; I = 18/9 = 2 A; P₁ = 6 × 4 = 24 W.",
      "បង្រួមប្លុកខ្នែងជាមុន រួចបូកបញ្ចូលផ្នែកស៊េរី!",
    ),
  ],

  // Unit 4: Electromagnetism & Transformers
  "les-g9-phys-04": [
    ex(
      "ex-g9p-04-1",
      "កំណត់ប៉ូលសូលេណូអ៊ីតដោយវិធានដៃស្តាំ",
      "Finding Solenoid Poles with Right-Hand Rule",
      "សូលេណូអ៊ីតមួយមានចរន្តហូរចូលនៅចុងខាងឆ្វេង ហើយរុំតាមទិសទ្រនិចនាឡិកាពេលមើលពីមុខចុងខាងឆ្វេង ។ តើចុងខាងឆ្វេងជាប៉ូលម៉ាញេទិចអ្វី?",
      "Looking directly into the left end of a solenoid, current circulates clockwise. Which magnetic pole is the left face?",
      "\\text{ទ្រនិចនាឡិកា} \\to S,\\ \\text{ច្រាស} \\to N",
      [
        ["ប៉ូលត្បូង (S)", "South pole (S)"],
        ["ប៉ូលជើង (N)", "North pole (N)"],
        ["គ្មានប៉ូលម៉ាញេទិច", "No magnetic poles"],
        ["ផ្លាស់ប្តូររៀងរាល់ ១ វិនាទី", "Flips poles every second with DC"],
      ],
      "ប្រើក្បួនអក្សរ S-N៖ មើលមុខចុងសូលេណូអ៊ីត បើចរន្តវិលតាមទ្រនិចនាឡិកា ជាប៉ូលត្បូង S ហើយចុងម្ខាងទៀតជាប៉ូលជើង N ។",
      "By the clock-face rule, clockwise current seen head-on corresponds to a South (S) pole.",
      "សរសេរអក្សរ S មានព្រួញវិលស្របទ្រនិចនាឡិកា និង N មានព្រួញច្រាសទ្រនិចនាឡិកា!",
    ),
  ],
  "les-g9-phys-12": [
    ex(
      "ex-g9p-12-1",
      "រកទិសនិងអាំងតង់ស៊ីតេកម្លាំងឡាផ្លាស (F = BIL)",
      "Laplace Magnetic Force Calculation (F = BIL)",
      "កំណាត់ខ្សែភ្លើងទង់ដែង $L = 20\\text{ cm}$ ស្ថិតកែងក្នុងដែនម៉ាញេទិច $B = 0.25\\text{ T}$ រងកម្លាំង $F = 0.1\\text{ N}$ ។ រកអាំងតង់ស៊ីតេចរន្ត $I$៖",
      "A 20 cm copper wire perpendicular to B = 0.25 T experiences force F = 0.1 N. Find current I:",
      "I = \\frac{F}{B L}",
      [
        ["2 A", "2 A"],
        ["0.02 A", "0.02 A"],
        ["20 A", "20 A"],
        ["0.5 A", "0.5 A"],
      ],
      "ប្តូរ $L = 20\\text{ cm} = 0.2\\text{ m} \\implies I = \\frac{0.1}{0.25 \\times 0.2} = \\frac{0.1}{0.05} = 2\\text{ A}$ ។",
      "Convert L = 0.2 m; I = 0.1 / (0.25 × 0.2) = 2 A.",
      "តែងតែប្តូរប្រវែងពី cm ទៅម៉ែត្រ (m) មុនជំនួសចូលរូបមន្ត $F = BIL$!",
    ),
  ],
  "les-g9-phys-13": [
    ex(
      "ex-g9p-13-1",
      "គណនាស្ពៀ និងចរន្តត្រង់ស្វូម៉ាទ័រល្អឥតខ្ចោះ",
      "Ideal Transformer Turns & Current Ratios",
      "ត្រង់ស្វូម៉ាទ័រដំឡើងតង់ស្យុងពី $U_1 = 220\\text{ V}$ ទៅ $U_2 = 1100\\text{ V}$ ផ្គត់ផ្គង់អានុភាព $P = 2.2\\text{ kW}$ ដល់បន្ទុក ។ រកចរន្តបឋម $I_1$ និងចរន្តមធ្យម $I_2$៖",
      "An ideal transformer steps 220 V up to 1100 V while delivering P = 2.2 kW. Find primary current I₁ and secondary current I₂:",
      "U_1 I_1 = U_2 I_2 = P",
      [
        ["I₁ = 10 A, I₂ = 2 A", "I₁ = 10 A, I₂ = 2 A"],
        ["I₁ = 2 A, I₂ = 10 A", "I₁ = 2 A, I₂ = 10 A"],
        ["I₁ = 10 A, I₂ = 10 A", "I₁ = 10 A, I₂ = 10 A"],
        ["I₁ = 5 A, I₂ = 1 A", "I₁ = 5 A, I₂ = 1 A"],
      ],
      "$I_1 = \\frac{2200}{220} = 10\\text{ A}$ និង $I_2 = \\frac{2200}{1100} = 2\\text{ A}$ (តង់ស្យុងកើន ៥ ដង ចរន្តថយ ៥ ដង) ។",
      "P = 2200 W → I₁ = 2200/220 = 10 A and I₂ = 2200/1100 = 2 A.",
      "ត្រង់ស្វូម៉ាទ័រមិនបង្កើតថាមពលថ្មីទេ៖ $U_1 I_1 = U_2 I_2$!",
    ),
  ],
  "les-g9-phys-u4-exam": [
    ex(
      "ex-g9p-u4-1",
      "វិញ្ញាសាបញ្ជូនថាមពលអគ្គិសនីផ្លូវឆ្ងាយ",
      "Unit 4 Exam: Long-Distance Transmission Line Loss",
      "ខ្សែបញ្ជូនមានរេស៊ីស្តង់ $R = 4\\ \\Omega$ បញ្ជូនអានុភាព $P = 20\\text{ kW}$ ។ ប្រៀបធៀបការបាត់បង់អានុភាពកម្តៅ $\\Delta P = R I^2$ ពេលបញ្ជូននៅ $U = 1000\\text{ V}$ ធៀបនឹង $U' = 10\\,000\\text{ V}$៖",
      "A 4 Ω line carries P = 20 kW. Compare heat loss ΔP = R·I² when transmitted at 1000 V vs. 10,000 V:",
      "I = \\frac{P}{U},\\ \\Delta P = R I^2",
      [
        ["1600 W ធៀបនឹង 16 W (បន្ថយ 100 ដង)", "1600 W vs. 16 W (100× lower loss)"],
        ["160 W ធៀបនឹង 16 W (បន្ថយ 10 ដង)", "160 W vs. 16 W (10× lower loss)"],
        ["80 W ធៀបនឹង 8 W", "80 W vs. 8 W"],
        ["400 W ធៀបនឹង 4 W", "400 W vs. 4 W"],
      ],
      "នៅ 1000 V៖ $I = 20\\text{ A} \\implies \\Delta P = 4 \\times 20^2 = 1600\\text{ W}$ ។ នៅ 10,000 V៖ $I' = 2\\text{ A} \\implies \\Delta P' = 4 \\times 2^2 = 16\\text{ W}$ ។",
      "At 1 kV: I = 20 A → 4×400 = 1600 W lost. At 10 kV: I' = 2 A → 4×4 = 16 W lost.",
      "តង់ស្យុងកើន 10 ដង បន្ថយការខាតកម្តៅលើខ្សែភ្លើងបាន $10^2 = 100$ ដង!",
    ),
  ],

  // Unit 5: Optics, Mirrors & Thin Lenses
  "les-g9-phys-14": [
    ex(
      "ex-g9p-14-1",
      "គណនាប្រវែងស្រមោលដងទង់ជាតិ (ត្រីកោណដូច)",
      "Flagpole Shadow Height via Similar Triangles",
      "បង្គោលឈើកម្ពស់ $1.5\\text{ m}$ ចាំងស្រមោលប្រវែង $1.2\\text{ m}$ លើដីរាប ។ នៅពេលជាមួយគ្នា ដងទង់ជាតិចាំងស្រមោល $6\\text{ m}$ ។ រកកម្ពស់ដងទង់ជាតិ $H$៖",
      "A 1.5 m vertical stick casts a 1.2 m shadow while a nearby flagpole casts a 6 m shadow. Find flagpole height H:",
      "\\frac{H}{h} = \\frac{L_{\\text{shadow}}}{l_{\\text{shadow}}}",
      [
        ["7.5 m", "7.5 m"],
        ["4.8 m", "4.8 m"],
        ["9.0 m", "9.0 m"],
        ["5.0 m", "5.0 m"],
      ],
      "$\\frac{H}{1.5} = \\frac{6}{1.2} = 5 \\implies H = 1.5 \\times 5 = 7.5\\text{ m}$ ។",
      "By rectilinear propagation (similar triangles), H = 1.5 × (6 / 1.2) = 7.5 m.",
      "ពន្លឺដាលជាបន្ទាត់ត្រង់បង្កើតត្រីកោណកែងដូចគ្នាទាំងពីរ!",
    ),
  ],
  "les-g9-phys-05": [
    ex(
      "ex-g9p-05-1",
      "ចំណាំងបែរ Snell-Descartes និងល្បឿនពន្លឺក្នុងទឹក",
      "Snell's Law & Speed of Light in Water",
      "ពន្លឺឆ្លងកាត់ពីខ្យល់ ($n_1 = 1$) ចូលទឹក ($n_2 = 4/3$) ដោយ $\\sin i = 0.6$ ($c = 3\\times 10^8\\text{ m/s}$) ។ គណនា $\\sin r$ និងល្បឿនពន្លឺក្នុងទឹក $v$៖",
      "Light enters water (n₂ = 4/3) from air (n₁ = 1) at sin i = 0.6 (c = 3×10⁸ m/s). Find sin r and speed v in water:",
      "n_1 \\sin i = n_2 \\sin r,\\ v = \\frac{c}{n_2}",
      [
        ["sin r = 0.45, v = 2.25×10⁸ m/s", "sin r = 0.45, v = 2.25×10⁸ m/s"],
        ["sin r = 0.80, v = 4.0×10⁸ m/s", "sin r = 0.80, v = 4.0×10⁸ m/s"],
        ["sin r = 0.45, v = 3.0×10⁸ m/s", "sin r = 0.45, v = 3.0×10⁸ m/s"],
        ["sin r = 0.30, v = 1.5×10⁸ m/s", "sin r = 0.30, v = 1.5×10⁸ m/s"],
      ],
      "$1 \\times 0.6 = \\frac{4}{3} \\sin r \\implies \\sin r = 0.45$; $v = \\frac{3\\times 10^8}{4/3} = 2.25\\times 10^8\\text{ m/s}$ ។",
      "sin r = 0.6 / (4/3) = 0.45; v = c / n = (3×10⁸) × (3/4) = 2.25×10⁸ m/s.",
      "ល្បឿនពន្លឺក្នុងមជ្ឈដ្ឋានណាមួយតែងតែតូចជាង $c = 3\\times 10^8\\text{ m/s}$!",
    ),
  ],
  "les-g9-phys-15": [
    ex(
      "ex-g9p-15-1",
      "រូបមន្តឡង់ទីស្តើង និងពង្រីក $k$ (Magnification)",
      "Thin Lens Formula & Linear Magnification",
      "វត្ថុ $AB$ កម្ពស់ $2\\text{ cm}$ ដាក់នៅចម្ងាយ $p = 20\\text{ cm}$ មុខឡង់ទីប្រមូលមាន $f = 12\\text{ cm}$ ។ រកចម្ងាយរូបភាព $q$ និងកម្ពស់រូបភាព $A'B'$៖",
      "A 2 cm tall object sits p = 20 cm from a converging lens (f = 12 cm). Find image distance q and image height h':",
      "\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{q},\\ |k| = \\frac{q}{p}",
      [
        ["q = 30 cm, A'B' = 3 cm (រូបភាពពិត បញ្ច្រាស)", "q = 30 cm, h' = 3 cm (real, inverted)"],
        ["q = 7.5 cm, A'B' = 0.75 cm", "q = 7.5 cm, h' = 0.75 cm"],
        ["q = -30 cm, A'B' = 3 cm", "q = -30 cm, h' = 3 cm"],
        ["q = 24 cm, A'B' = 2.4 cm", "q = 24 cm, h' = 2.4 cm"],
      ],
      "$\\frac{1}{q} = \\frac{1}{12} - \\frac{1}{20} = \\frac{5 - 3}{60} = \\frac{2}{60} \\implies q = 30\\text{ cm}$ ។ កម្រិតពង្រីក $k = 30/20 = 1.5 \\implies A'B' = 2 \\times 1.5 = 3\\text{ cm}$ ។",
      "1/q = 1/12 - 1/20 = 1/30 → q = 30 cm; |k| = 30/20 = 1.5 → h' = 3 cm.",
      "នៅពេល $f < p < 2f$ ឡង់ទីប្រមូលតែងបង្កើតរូបភាពពិតធំជាងវត្ថុ!",
    ),
  ],
  "les-g9-phys-15-p1": [
    ex(
      "ex-g9p-15p1-1",
      "លំហាត់ឡង់ទីពង្រីក (រូបភាពមិនពិត) និងវ៉ែនតា",
      "Converging Magnifier Virtual Image Drill",
      "គេប្រើឡង់ទីប្រមូលមាន $f = 15\\text{ cm}$ ជាកែវពង្រីក មើលអក្សរតូចនៅចម្ងាយ $p = 10\\text{ cm}$ ($p < f$) ។ គណនាទីតាំងរូបភាព $q$ និងកម្រិតពង្រីក៖",
      "A converging lens (f = 15 cm) acts as a magnifying glass for text at p = 10 cm (p < f). Find image distance q and magnification:",
      "\\frac{1}{q} = \\frac{1}{f} - \\frac{1}{p}",
      [
        ["q = -30 cm (រូបភាពមិនពិត ធំជាង ៣ ដង)", "q = -30 cm (Virtual, 3× upright)"],
        ["q = +6 cm (រូបភាពពិត តូចជាង)", "q = +6 cm (Real, diminished)"],
        ["q = +30 cm", "q = +30 cm"],
        ["q = -6 cm", "q = -6 cm"],
      ],
      "$\\frac{1}{q} = \\frac{1}{15} - \\frac{1}{10} = -\\frac{1}{30} \\implies q = -30\\text{ cm}$ ។ កម្រិតពង្រីក $|k| = \\frac{30}{10} = 3$ ដង ។",
      "1/q = 1/15 - 1/10 = -1/30 → q = -30 cm (virtual upright); |k| = 30/10 = 3×.",
      "សញ្ញាដក $q < 0$ បញ្ជាក់ថារូបភាពជា *រូបភាពមិនពិត* ស្ថិតនៅខាងវត្ថុ!",
    ),
  ],
  "les-g9-phys-u5-exam": [
    ex(
      "ex-g9p-u5-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ អគ្គិសនី និងអុបទិកសំយោគ",
      "Brevet Final Comprehensive Physics Drill",
      "បាល់តូចមួយដាក់នៅមុខឡង់ទីពង្រីក (Diverging lens) ដែលមាន $f = -20\\text{ cm}$ នៅចម្ងាយ $p = 20\\text{ cm}$ ។ គណនា $q$ និងវើហ្សង់ $C$ នៃឡង់ទី៖",
      "A small object sits p = 20 cm in front of a diverging lens of focal length f = -20 cm. Find q and optical power C:",
      "\\frac{1}{q} = \\frac{1}{f} - \\frac{1}{p},\\ C = \\frac{1}{f(\\text{m})}",
      [
        ["q = -10 cm, C = -5 δ", "q = -10 cm, C = -5 δ"],
        ["q = +10 cm, C = +5 δ", "q = +10 cm, C = +5 δ"],
        ["q = -20 cm, C = -5 δ", "q = -20 cm, C = -5 δ"],
        ["q = 0 cm, C = -20 δ", "q = 0 cm, C = -20 δ"],
      ],
      "$\\frac{1}{q} = -\\frac{1}{20} - \\frac{1}{20} = -\\frac{1}{10} \\implies q = -10\\text{ cm}$ (មិនពិត តូចជាងវត្ថុ ២ ដង); $C = \\frac{1}{-0.2} = -5\\ \\delta$ ។",
      "1/q = -1/20 - 1/20 = -1/10 → q = -10 cm; power C = 1 / (-0.2 m) = -5 δ.",
      "ឡង់ទីពង្រីកមាន $f < 0$ និង $C < 0$ ប្រើសម្រាប់កែភ្នែកមីញ៉ូប!",
    ),
  ],
};

export function getG9PhysicsInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G9_PHYSICS_EXERCISES[lessonId];
}
