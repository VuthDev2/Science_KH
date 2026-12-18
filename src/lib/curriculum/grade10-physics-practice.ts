import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G10_PHYSICS_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g10-phys-07": chk(
    "g10phy07-chk",
    "បើវ៉ិចទ័រកម្លាំង ២ កែងគ្នា F₁ = 5 N និង F₂ = 12 N តើអាំងតង់ស៊ីតេកម្លាំងផ្គួប R ស្មើប៉ុន្មាន?",
    "If perpendicular forces F1 = 5 N and F2 = 12 N act together, what is the resultant force R?",
    [
      ["13 N (តាមទ្រឹស្តីបទពីតាគ័រ √(5² + 12²))", "13 N (Pythagorean resultant √(5² + 12²))"],
      ["17 N (បូកលេខត្រង់)", "17 N"],
      ["7 N (ដកគ្នា)", "7 N"],
      ["60 N", "60 N"],
    ],
    "កម្លាំងកែងគ្នាគណនាតាម R = √(F₁² + F₂²) = √(25 + 144) = 13 N។",
    "Orthogonal forces add via √(5² + 12²) = 13 N."
  ),
  "les-g10-phys-01": chk(
    "g10phy01-chk",
    "ពេលរថយន្តបើកទៅមុខ (v > 0) ហើយចាប់ហ្វ្រាំងបន្ថយល្បឿន តើសំទុះ a មានសញ្ញាអ្វី?",
    "When a forward-moving car (v > 0) applies brakes and slows down, what sign does acceleration a have?",
    [
      ["អវិជ្ជមាន (a < 0 ទិសផ្ទុយពីល្បឿន)", "Negative (a < 0 opposing velocity)"],
      ["វិជ្ជមាន (a > 0)", "Positive (a > 0)"],
      ["ស្មើសូន្យ (a = 0)", "Zero (a = 0)"],
      ["អនន្ត", "Infinite"],
    ],
    "ចលនាយឺតមានវ៉ិចទ័រសំទុះផ្ទុយទិសដៅនឹងល្បឿន (a·v < 0)។",
    "Braking produces deceleration opposite to velocity (a < 0)."
  ),
  "les-g10-phys-06": chk(
    "g10phy06-chk",
    "នៅចំណុចកំពូលខ្ពស់បំផុតនៃការបោះគ្រាប់បាល់ត្រង់ឡើងលើ តើទំហំណាស្មើ ០ ហើយទំហំណាមិនស្មើ ០?",
    "At the exact peak of a vertical upward throw, which quantity is zero and which stays nonzero?",
    [
      ["ល្បឿន v = 0 m/s តែសំទុះ a = g ≈ 9.8 m/s² (ចុះក្រោម)", "Velocity v = 0 m/s, while acceleration remains g ≈ 9.8 m/s² downward"],
      ["ទាំង v និង a ស្មើ 0", "Both v and a are zero"],
      ["a = 0 តែ v = 9.8 m/s", "a = 0 while v = 9.8 m/s"],
      ["គ្មានទំនាញទេនៅកំពូល", "Gravity disappears at peak height"],
    ],
    "ល្បឿនឈប់មួយខណៈដើម្បីប្ដូរទិសចុះមកវិញ ប៉ុន្តែកម្លាំងទំនាញនៅតែបង្កើតសំទុះ g ដដែល។",
    "Gravity acts continuously even at the instant turnaround when v = 0."
  ),
  "les-g10-phys-01-p1": chk(
    "g10phy01p1-chk",
    "តើមេគុណប្រាប់ទិស (Slope) និងក្រឡាផ្ទៃក្រោមក្រាហ្វល្បឿន-ពេល (v-t) តំណាងឱ្យអ្វី?",
    "What do the slope and area under a velocity-time (v-t) graph measure?",
    [
      ["Slope = សំទុះ (a) • Area = បម្លាស់ទី (Δx)", "Slope = acceleration (a) • Area = displacement (Δx)"],
      ["Slope = ចម្ងាយ • Area = ម៉ាស", "Slope = distance • Area = mass"],
      ["Slope = ពេល • Area = កម្លាំង", "Slope = time • Area = force"],
      ["ទាំងពីរជាល្បឿនមធ្យម", "Both give average velocity"],
    ],
    "Δv/Δt = a និង ∫v dt = Δx ជានិច្ចលើក្រាហ្វ (v-t)។",
    "Gradient gives acceleration a; enclosed area gives displacement Δx."
  ),
  "les-g10-phys-u1-exam": chk(
    "g10phyu1-chk",
    "បម្លែងល្បឿន 108 km/h ទៅជាខ្នាត m/s និងគណនាបម្លាស់ទីពេលស្ទុះពីស្ងៀមដោយ a = 2 m/s² ក្នុង 3 s៖",
    "Convert 108 km/h to m/s, and find displacement starting from rest at a = 2 m/s² over 3 s:",
    [
      ["30 m/s និង Δx = 9 m", "30 m/s and Δx = 9 m"],
      ["108 m/s និង Δx = 6 m", "108 m/s and Δx = 6 m"],
      ["25 m/s និង Δx = 18 m", "25 m/s and Δx = 18 m"],
      ["15 m/s និង Δx = 3 m", "15 m/s and Δx = 3 m"],
    ],
    "108 ÷ 3.6 = 30 m/s; និង x = ½(2)(3²) = 9 m។",
    "108/3.6 = 30 m/s; x = 0.5 × 2 × 9 = 9 m."
  ),
  "les-g10-phys-02": chk(
    "g10phy02-chk",
    "ចំពោះកម្លាំងច្បាប់ទី ៣ ញូតុន F_{A/B} = -F_{B/A} ហេតុអ្វីវាមិនលុបគ្នាស្មើសូន្យ?",
    "Why do Third Law action-reaction forces not cancel each other to zero?",
    [
      ["ព្រោះកម្លាំងទាំងពីរមានអំពើលើអង្គធាតុ ២ ផ្សេងគ្នា", "Because they act on two distinct objects rather than the same body"],
      ["ព្រោះ F_{A/B} ធំជាង F_{B/A} ជានិច្ច", "Because action always exceeds reaction"],
      ["ព្រោះកម្លាំងជាទំហំស្កាលែ", "Because forces are scalars"],
      ["ព្រោះម៉ាសស្មើ 0", "Because mass equals zero"],
    ],
    "បង្គុំកម្លាំង ∑F = ma រាប់តែកម្លាំងទាំងឡាយដែលមានអំពើលើវត្ថុតែមួយ។",
    "Forces sum on a single free-body object; action and reaction sit on different objects."
  ),
  "les-g10-phys-03": chk(
    "g10phy03-chk",
    "តាមច្បាប់ទំនាញសកលញូតុន ប្រសិនបើចម្ងាយ r រវាងម៉ាស ២ កើន ៣ ដង តើកម្លាំងទំនាញ F ប្រែប្រួលយ៉ាងណា?",
    "By Newton's Universal Gravitation, if separation r triples (3r), how does gravitational force F scale?",
    [
      ["ថយចុះ 9 ដង (នៅត្រឹម F/9)", "Decreases by 9× (down to F/9)"],
      ["ថយចុះ 3 ដង", "Decreases by 3×"],
      ["កើន 9 ដង", "Increases 9×"],
      ["មិនប្រែប្រួល", "Unchanged"],
    ],
    "F ∝ 1/r² ដូច្នេះ 1/(3²) = 1/9។",
    "Inverse-square scaling: (1/3)² = 1/9."
  ),
  "les-g10-phys-08": chk(
    "g10phy08-chk",
    "លើប្លង់ទ្រេតរលោងមុំ θ តើកម្លាំងទម្ងន់ផ្នែកណាទាញវត្ថុចុះក្រោមជម្រាល និងផ្នែកណាសង្កត់កែង?",
    "On a tilted incline at angle θ, which weight component pulls downhill and which presses normal to the ramp?",
    [
      ["ចុះជម្រាល = mg sin θ • កែង = mg cos θ", "Downhill = mg sin θ • Normal = mg cos θ"],
      ["ចុះជម្រាល = mg cos θ • កែង = mg sin θ", "Downhill = mg cos θ • Normal = mg sin θ"],
      ["ទាំងពីរស្មើ mg", "Both equal mg"],
      ["mg tan θ", "mg tan θ"],
    ],
    "ពេលមុំ θ → 0° (ផ្ដេក)៖ mg sin 0° = 0 និង mg cos 0° = mg។",
    "At flat limit θ = 0°, parallel weight vanishes (sin 0° = 0) while normal becomes mg (cos 0° = 1)."
  ),
  "les-g10-phys-02-p1": chk(
    "g10phy02p1-chk",
    "កេសម៉ាស 5 kg មានកកិតទប់អតិបរមា f_{s,max} = 25 N។ បើរុញដោយកម្លាំងផ្ដេក 18 N តើកម្លាំងកកិត និងសំទុះស្មើប៉ុន្មាន?",
    "A 5 kg box has max static friction 25 N. Pushed horizontally with 18 N, find friction and acceleration:",
    [
      ["f_s = 18 N និង a = 0 m/s² (មិនទាន់រអិល)", "fs = 18 N and a = 0 m/s² (stays at rest)"],
      ["f_s = 25 N និងរុញថយក្រោយ", "fs = 25 N pushing backward"],
      ["a = 3.6 m/s²", "a = 3.6 m/s²"],
      ["f_s = 0 N", "fs = 0 N"],
    ],
    "កម្លាំងរុញ 18 N < 25 N ដូច្នេះកកិតទប់ឆ្លើយតបស្មើ 18 N ហើយ a = 0។",
    "Static friction adapts to balance applied force (18 N) up to threshold 25 N."
  ),
  "les-g10-phys-u2-exam": chk(
    "g10phyu2-chk",
    "ប្រសិនបើភពមួយមានម៉ាស 2M_E និងកាំ R_E ដូចផែនដី តើសំទុះទំនាញផ្ទៃ g' ស្មើប៉ុន្មាន?",
    "If a planet has twice Earth's mass (2ME) at the same radius (RE), what is its surface gravity g'?",
    [
      ["2 g_E (≈ 19.6 m/s²)", "2 gE (≈ 19.6 m/s²)"],
      ["0.5 g_E", "0.5 gE"],
      ["4 g_E", "4 gE"],
      ["g_E", "gE"],
    ],
    "g = GM / R² ⇒ ទ្វេម៉ាសដោយរក្សាកាំថេរធ្វើឱ្យ g' = 2g_E។",
    "Surface gravity is directly proportional to planet mass at fixed radius."
  ),
  "les-g10-phys-04": chk(
    "g10phy04-chk",
    "តើលក្ខខណ្ឌមុំ θ អ្វីខ្លះធ្វើឱ្យការងារមេកានិច W = Fd cos θ ស្មើ 0 ទោះកម្លាំង F ≠ 0 និងចម្ងាយ d ≠ 0?",
    "At what angle θ between nonzero force F and displacement d does mechanical work equal zero?",
    [
      ["θ = 90° (កម្លាំងកែងនឹងបម្លាស់ទី, cos 90° = 0)", "θ = 90° (force perpendicular to displacement, cos 90° = 0)"],
      ["θ = 0°", "θ = 0°"],
      ["θ = 180°", "θ = 180°"],
      ["θ = 60°", "θ = 60°"],
    ],
    "cos 90° = 0 ដូច្នេះកម្លាំងប្រតិកម្មកែង N និងទម្ងន់លើផ្លូវផ្ដេកមិនបំពេញការងារទេ។",
    "Perpendicular forces alter direction rather than speed, performing 0 J work."
  ),
  "les-g10-phys-05": chk(
    "g10phy05-chk",
    "ទម្លាក់កូនឃ្លីពីស្ងៀមនៅកម្ពស់ h ដោយគ្មានកកិត។ តើល្បឿនដល់បាត v = √(2gh) អាស្រ័យនឹងម៉ាស m ដែរឬទេ?",
    "Released from rest down a smooth height h, does bottom speed v = √(2gh) depend on mass m?",
    [
      ["មិនអាស្រ័យម៉ាស m ទេ ព្រោះ m សម្រួលចោលក្នុង mgh = ½mv²", "No — mass cancels cleanly out of mgh = ½mv²"],
      ["អាស្រ័យ វត្ថុធ្ងន់លឿនជាង ២ ដង", "Yes, heavier mass moves twice as fast"],
      ["វត្ថុស្រាលមិនដល់បាតទេ", "Lighter mass stops halfway"],
      ["អាស្រ័យនឹង g²", "Depends on g²"],
    ],
    "mgh = ½mv² ⇒ v = √(2gh) ឯករាជ្យពីម៉ាស m!",
    "Mass drops out algebraically so light and heavy objects reach equal speed √(2gh)."
  ),
  "les-g10-phys-05-p1": chk(
    "g10phy05p1-chk",
    "ប្រសិនបើល្បឿនរថយន្តកើន **២ ដង** លើផ្លូវដូចគ្នា តើថាមពលស៊ីនេទិច E_k និងចម្ងាយហ្វ្រាំងអប្បបរមាប្រែប្រួលប៉ុន្មានដង?",
    "If a car doubles its speed on identical road friction, how do Ek and minimum braking distance change?",
    [
      ["កើន ៤ ដង (ព្រោះ E_k ∝ v² និង d ∝ v²)", "Both increase 4× (since Ek ∝ v² and braking distance ∝ v²)"],
      ["កើន ២ ដង", "Both double"],
      ["កើន ៨ ដង", "Both scale 8×"],
      ["ថយពាក់កណ្តាល", "Halved"],
    ],
    "ដោយ ½mv² = μmg·d នោះល្បឿនកើន 2× បង្កើនចម្ងាយឈប់ 2² = 4×!",
    "Because Ek scales with v², doubling speed demands 4× stopping work and distance."
  ),
  "les-g10-phys-u3-exam": chk(
    "g10phyu3-chk",
    "ក្នុងប្រព័ន្ធមានកកិត បើវត្ថុរអិលចុះពី E_{m1} = 500 J មកដល់បាតដោយ E_{m2} = 380 J តើថាមពលកម្តៅបាត់បង់ស្មើប៉ុន្មាន?",
    "With friction, an object slides from Em1 = 500 J to Em2 = 380 J at the bottom. How much heat was dissipated?",
    [
      ["120 J (ΔEm = Em2 - Em1 = -120 J)", "120 J lost (ΔEm = -120 J)"],
      ["880 J", "880 J"],
      ["500 J", "500 J"],
      ["0 J", "0 J"],
    ],
    "ថាមពលសរុបបាត់បង់ជាកម្តៅ = 500 - 380 = 120 J។",
    "Mechanical energy lost to friction = 500 J - 380 J = 120 J."
  ),
  "les-g10-phys-09": chk(
    "g10phy09-chk",
    "ពេលដាំទឹកពុះនៅ 100 °C ហើយបន្តផ្ដល់កម្តៅឱ្យក្លាយជាចំហាយទឹក 100 °C តើកម្តៅ Q = mL_v ប្រើសម្រាប់ធ្វើអ្វី?",
    "As boiling water at 100 °C absorbs latent heat Q = mLv to become 100 °C steam, what happens to temperature?",
    [
      ["សីតុណ្ហភាពនៅថេរ 100 °C ព្រោះកម្តៅបំផ្លាញសម្ព័ន្ធរវាងម៉ូលេគុល", "Temperature remains constant at 100 °C while breaking intermolecular cohesion"],
      ["កើនដល់ 200 °C", "Jumps to 200 °C"],
      ["ធ្លាក់មក 50 °C", "Drops to 50 °C"],
      ["គ្មានការស្រូបកម្តៅ", "Zero heat absorbed"],
    ],
    "កម្តៅឡាតង់ផ្លាស់ប្តូរភាពរូបធាតុដោយរក្សាសីតុណ្ហភាពថេរ (Isothermal)។",
    "Latent heat drives phase transition at fixed temperature."
  ),
  "les-g10-phys-10": chk(
    "g10phy10-chk",
    "ត្រង់ស្វូម៉ាទ័រល្អមួយមាន N₁ = 200 ជុំ និង N₂ = 1000 ជុំ ភ្ជាប់ AC U₁ = 220 V។ តើ U₂ ស្មើប៉ុន្មាន?",
    "An ideal transformer has N1 = 200 turns (U1 = 220 V AC) and N2 = 1000 turns. Find U2:",
    [
      ["1100 V (ត្រង់ស្វូដំឡើង Step-up 5 ដង)", "1100 V (5× Step-up)"],
      ["44 V", "44 V"],
      ["220 V", "220 V"],
      ["0 V", "0 V"],
    ],
    "U₂/U₁ = N₂/N₁ = 1000/200 = 5 ⇒ U₂ = 220 × 5 = 1100 V។",
    "Voltage ratio follows turns ratio: 220 V × (1000/200) = 1100 V."
  ),
  "les-g10-phys-10-p1": chk(
    "g10phy10p1-chk",
    "ឡង់ទីបង្រួម f = +12 cm, វត្ថុនៅ p = 24 cm (= 2f)។ តើរូបភាព p' និងពង្រីក k ស្មើប៉ុន្មាន?",
    "For converging lens f = +12 cm with object at p = 24 cm (= 2f), find p' and magnification k:",
    [
      ["p' = +24 cm • k = -1 (ពិត បញ្ច្រាស ទំហំស្មើវត្ថុ)", "p' = +24 cm • k = -1 (real, inverted, same size)"],
      ["p' = ∞", "p' = ∞"],
      ["p' = -24 cm • k = +1", "p' = -24 cm • k = +1"],
      ["p' = +12 cm • k = -0.5", "p' = +12 cm • k = -0.5"],
    ],
    "នៅចម្ងាយ 2f រូបភាពកើតនៅ 2f ខាងម្ខាងទៀតដោយទំហំស្មើវត្ថុ (k = -1)។",
    "Symmetrical 2F imaging produces p' = +2f and k = -1."
  ),
  "les-g10-phys-u4-exam": chk(
    "g10phyu4-chk",
    "បើភ្ជាប់ត្រង់ស្វូម៉ាទ័រទៅនឹងអាគុយ DC 12 V ថេរ តើតង់ស្យុងអាំងឌ្វីចេញនៅរបុំទីពីរ U₂ ស្មើប៉ុន្មាន?",
    "If you connect a transformer's primary coil to a steady 12 V DC battery, what is the steady secondary voltage U2?",
    [
      ["0 V (ព្រោះ DC ថេរមិនបង្កើតបម្រែបម្រួលដែនម៉ាញេទិច)", "0 V (steady DC produces unchanging flux and zero induction)"],
      ["12 V", "12 V"],
      ["220 V", "220 V"],
      ["60 V", "60 V"],
    ],
    "ត្រង់ស្វូដំណើរការតែជាមួយចរន្តឆ្លាស់ (AC) ឬចរន្តប្រែប្រួលប៉ុណ្ណោះ។",
    "Faraday's induction requires time-varying magnetic flux (AC)."
  ),
};

const RAW_G10_PHYSICS_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g10-phys-07": [
    ex(
      "ex-g10-phys-07-1",
      "បំប្លែងខ្នាត SI និងបូកកម្លាំងកែង",
      "SI Conversion & Perpendicular Vector Drill",
      "កម្លាំងពីរ $F_1 = 9\\text{ N}$ (ខាងកើត) និង $F_2 = 12\\text{ N}$ (ខាងជើង) មានអំពើលើដុំដែកម៉ាស $m = 500\\text{ g}$។ គណនាកម្លាំងផ្គួប $F$ និងសំទុះ $a$ (គិតជាខ្នាត SI)៖",
      "Forces F1 = 9 N East and F2 = 12 N North pull a 500 g metal block. Find resultant force F and SI acceleration a:",
      "R = √(9² + 12²) | m = 0.5 kg | a = F/m",
      [
        ["F = 15 N និង a = 30 m/s² (ព្រោះ 500 g = 0.5 kg)", "F = 15 N and a = 30 m/s² (with m = 0.5 kg)"],
        ["F = 21 N និង a = 0.042 m/s²", "F = 21 N and a = 0.042 m/s²"],
        ["F = 15 N និង a = 0.03 m/s²", "F = 15 N and a = 0.03 m/s²"],
        ["F = 3 N និង a = 6 m/s²", "F = 3 N and a = 6 m/s²"],
      ],
      "$F = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = 15\\text{ N}$។ បម្លែង $500\\text{ g} = 0.5\\text{ kg} \\implies a = \\frac{15}{0.5} = 30\\text{ m/s}^2$។",
      "Pythagorean resultant = √225 = 15 N; converting 500 g = 0.5 kg gives a = 15/0.5 = 30 m/s².",
      "កុំភ្លេចបម្លែងក្រាម (g) ទៅគីឡូក្រាម (kg) មុនគណនា $a$!"
    ),
  ],
  "les-g10-phys-01": [
    ex(
      "ex-g10-phys-01-1",
      "គណនាពេលឈប់ និងចម្ងាយហ្វ្រាំងរថយន្ត",
      "Braking Kinematics Drill",
      "រថយន្តបើកក្នុងល្បឿន $54\\text{ km/h}$ ($15\\text{ m/s}$) ចាប់ហ្វ្រាំងដោយ $a = -3\\text{ m/s}^2$។ រកពេល $t$ និងចម្ងាយ $d$ មុនពេលឈប់ ($v = 0$)៖",
      "A car at 54 km/h (15 m/s) decelerates at -3 m/s² until stopping (v = 0). Compute braking time t and distance d:",
      "0 = -3t + 15 | d = ½ a t² + v₀ t",
      [
        ["t = 5 s និង d = 37.5 m", "t = 5 s and d = 37.5 m"],
        ["t = 5 s និង d = 75 m", "t = 5 s and d = 75 m"],
        ["t = 18 s និង d = 150 m", "t = 18 s and d = 150 m"],
        ["t = 3 s និង d = 22.5 m", "t = 3 s and d = 22.5 m"],
      ],
      "ពេលឈប់៖ $0 = -3t + 15 \\implies t = 5\\text{ s}$។ ចម្ងាយ៖ $d = \\frac{1}{2}(-3)(5^2) + 15(5) = -37.5 + 75 = 37.5\\text{ m}$។",
      "Stop time t = 15/3 = 5 s; d = -37.5 + 75 = 37.5 m (or average speed 7.5 × 5 = 37.5 m).",
      "ពិនិត្យល្បឿនមធ្យម៖ $(15+0)/2 \\times 5 = 37.5\\text{ m}$ លឿននិងត្រឹមត្រូវ!"
    ),
  ],
  "les-g10-phys-06": [
    ex(
      "ex-g10-phys-06-1",
      "គណនាការបោះឡើងលើ និងធ្លាក់សេរី",
      "Vertical Launch & Peak Drill",
      "បោះបាល់ត្រង់ឡើងលើពីដីដោយ $v_0 = 20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$)។ រកពេលឡើងដល់កំពូល $t_{\\text{ឡើង}}$ និងកម្ពស់អតិបរមា $h_{\\max}$៖",
      "A ball is thrown vertically up at v0 = 20 m/s (g = 10 m/s²). Find time to peak and max height:",
      "នៅកំពូល v = 0 | h_max = v₀² / (2g)",
      [
        ["t = 2 s និង h_max = 20 m", "t = 2 s and h_max = 20 m"],
        ["t = 4 s និង h_max = 40 m", "t = 4 s and h_max = 40 m"],
        ["t = 2 s និង h_max = 40 m", "t = 2 s and h_max = 40 m"],
        ["t = 1 s និង h_max = 10 m", "t = 1 s and h_max = 10 m"],
      ],
      "$0 = 20 - 10t \\implies t = 2\\text{ s}$; កម្ពស់អតិបរមា $h_{\\max} = \\frac{20^2}{2(10)} = \\frac{400}{20} = 20\\text{ m}$។",
      "Peak reached in t = 20/10 = 2 s at height 400/20 = 20 m.",
      "នៅកំពូល $v = 0$, តែសំទុះនៅតែ $a = -g = -10\\text{ m/s}^2$!"
    ),
  ],
  "les-g10-phys-01-p1": [
    ex(
      "ex-g10-phys-01-p1-1",
      "អានក្រាហ្វ (v-t) រកសំទុះ និងចម្ងាយចរ",
      "Velocity-Time Graph Analysis Drill",
      "ក្រាហ្វ $(v-t)$ កើនត្រង់ពី $v_0 = 4\\text{ m/s}$ ដល់ $v = 16\\text{ m/s}$ ក្នុង $t = 6\\text{ s}$។ គណនាសំទុះ (Slope) និងចម្ងាយចរ (Area)៖",
      "A v-t line climbs uniformly from 4 m/s to 16 m/s over 6 s. Compute acceleration (slope) and displacement (trapezoid area):",
      "a = Δv/Δt | Area = ½(v₀ + v)·t",
      [
        ["a = 2 m/s² និង Δx = 60 m", "a = 2 m/s² and Δx = 60 m"],
        ["a = 2.67 m/s² និង Δx = 96 m", "a = 2.67 m/s² and Δx = 96 m"],
        ["a = 2 m/s² និង Δx = 36 m", "a = 2 m/s² and Δx = 36 m"],
        ["a = 12 m/s² និង Δx = 72 m", "a = 12 m/s² and Δx = 72 m"],
      ],
      "ជម្រាល៖ $a = \\frac{16 - 4}{6} = 2\\text{ m/s}^2$។ ក្រឡាផ្ទៃព្នាយ៖ $\\Delta x = \\frac{4 + 16}{2} \\times 6 = 60\\text{ m}$។",
      "Slope a = (16 - 4)/6 = 2 m/s²; trapezoid area = 10 × 6 = 60 m.",
      "ក្រឡាផ្ទៃចតុកោណព្នាយ = មធ្យមបាត × កម្ពស់!"
    ),
  ],
  "les-g10-phys-u1-exam": [
    ex(
      "ex-g10-phys-u1-1",
      "វិញ្ញាសាជំពូក ១ ៖ ចលនាស៊ីនេម៉ាទិច ២ ដំណាក់កាល",
      "Unit 1 Two-Stage Motion Capstone",
      "រថភ្លើងស្ទុះពីស្ងៀមដោយ $a = 2\\text{ m/s}^2$ អស់ $10\\text{ s}$ រួចរត់ដោយល្បឿនថេរអស់ $20\\text{ s}$ ទៀត។ រកចម្ងាយសរុប៖",
      "A train accelerates from rest at 2 m/s² for 10 s, then cruises at constant velocity for 20 s. Find total distance:",
      "Stage 1: ½at² | Cruise v = at | Stage 2: v·t₂",
      [
        ["500 m (100 m + 400 m)", "500 m (100 m + 400 m)"],
        ["400 m", "400 m"],
        ["300 m", "300 m"],
        ["600 m", "600 m"],
      ],
      "ដំណាក់ទី ១៖ $x_1 = \\frac{1}{2}(2)(10^2) = 100\\text{ m}$, ល្បឿនចុង $v = 20\\text{ m/s}$។ ដំណាក់ទី ២៖ $x_2 = 20 \\times 20 = 400\\text{ m}$ → សរុប $500\\text{ m}$។",
      "Stage 1 = 100 m reaching 20 m/s; Stage 2 = 20 × 20 = 400 m; total = 500 m.",
      "គណនាដាច់ដោយឡែកតាមដំណាក់កាល $a \\neq 0$ និង $a = 0$!"
    ),
  ],
  "les-g10-phys-02": [
    ex(
      "ex-g10-phys-02-1",
      "គណនាកម្លាំងទ្រក្នុងជណ្ដើរយន្ត",
      "Elevator Apparent Weight Drill",
      "ក្មេងម៉ាស $40\\text{ kg}$ ($g = 10\\text{ m/s}^2$) នៅក្នុងជណ្ដើរយន្តដែលស្ទុះ **ចុះក្រោម** ដោយ $a = 3\\text{ m/s}^2$។ តើកម្លាំងសង្កត់លើជញ្ជីង $N$ ស្មើប៉ុន្មាន?",
      "A 40 kg rider stands in an elevator accelerating DOWNWARD at 3 m/s² (g = 10 m/s²). Find normal force N:",
      "mg - N = ma ⇒ N = m(g - a)",
      [
        ["280 N", "280 N"],
        ["520 N", "520 N"],
        ["400 N", "400 N"],
        ["120 N", "120 N"],
      ],
      "ពេលស្ទុះចុះក្រោម៖ $mg - N = ma \\implies N = 40(10 - 3) = 280\\text{ N}$។",
      "Downward acceleration lowers normal support: N = 40(10 - 3) = 280 N.",
      "ស្ទុះឡើងប្រើ $m(g+a)$; ស្ទុះចុះប្រើ $m(g-a)$!"
    ),
  ],
  "les-g10-phys-03": [
    ex(
      "ex-g10-phys-03-1",
      "គណនាកកិតរអិល និងទំនាញសកល",
      "Kinetic Friction & Gravitation Ratio Drill",
      "ដោះស្រាយ ២ ចំណុច៖ (១) កេស $8\\text{ kg}$ លើផ្ទៃផ្ដេក $\\mu_k = 0.3$ ($g=10$) រងកម្លាំងទាញ $44\\text{ N}$ → រក $a$, (២) បើចម្ងាយ $r$ កើន $2$ ដង តើ $F_{\\text{ទំនាញ}}$ សល់ប៉ុន្មានភាគរយ?",
      "Solve 2 parts: (1) Acceleration of 8 kg crate pulled by 44 N (μk = 0.3, g = 10); (2) Fraction of gravitational force when distance r doubles:",
      "f_k = μk mg | a = (F - f_k)/m | F ∝ 1/r²",
      [
        ["(១) a = 2.5 m/s² (f_k = 24 N) • (២) សល់ 25% (1/4)", "(1) a = 2.5 m/s² (fk = 24 N) • (2) 25% (1/4)"],
        ["(១) a = 5.5 m/s² • (២) 50%", "(1) a = 5.5 m/s² • (2) 50%"],
        ["(១) a = 3.0 m/s² • (២) 12.5%", "(1) a = 3.0 m/s² • (2) 12.5%"],
        ["(១) a = 0 m/s²", "(1) a = 0"],
      ],
      "(១) $f_k = 0.3(80) = 24\\text{ N} \\implies a = \\frac{44 - 24}{8} = 2.5\\text{ m/s}^2$; (២) $1/2^2 = 1/4 = 25\\%$។",
      "fk = 24 N yields a = 20/8 = 2.5 m/s²; doubling distance cuts gravity to 1/4 = 25%.",
      "កុំភ្លេច $N = mg$ មុនគណនា $f_k = \\mu_k N$!"
    ),
  ],
  "les-g10-phys-08": [
    ex(
      "ex-g10-phys-08-1",
      "ដោះស្រាយប្រព័ន្ធប្លង់ទ្រេត និងរ៉ក Atwood",
      "Inclined Plane & Atwood Tension Drill",
      "ប្រព័ន្ធម៉ាស $m_1 = 3\\text{ kg}$ និង $m_2 = 7\\text{ kg}$ ($g = 10\\text{ m/s}^2$) ព្យួរលើរ៉កគ្មានកកិត។ គណនាសំទុះ $a$ និងតំណឹងខ្សែ $T$៖",
      "Masses 3 kg and 7 kg hang over a frictionless Atwood pulley (g = 10 m/s²). Compute system acceleration a and tension T:",
      "a = (m₂ - m₁)g / (m₁ + m₂) | T = m₁(g + a)",
      [
        ["a = 4 m/s² និង T = 42 N", "a = 4 m/s² and T = 42 N"],
        ["a = 4 m/s² និង T = 70 N", "a = 4 m/s² and T = 70 N"],
        ["a = 10 m/s² និង T = 30 N", "a = 10 m/s² and T = 30 N"],
        ["a = 2 m/s² និង T = 36 N", "a = 2 m/s² and T = 36 N"],
      ],
      "$a = \\frac{(7 - 3)(10)}{3 + 7} = \\frac{40}{10} = 4\\text{ m/s}^2$។ $T = 3(10 + 4) = 42\\text{ N}$ (ផ្ទៀងលើ $7\\text{ kg}$៖ $7(10 - 4) = 42\\text{ N}$ ត្រូវគ្នា!)។",
      "a = 40/10 = 4 m/s²; T = 3(10 + 4) = 42 N (and 7(10 - 4) = 42 N confirms!).",
      "ផ្ទៀង $T$ លើម៉ាសទាំង ២ ជានិច្ច៖ $m_1(g+a) = m_2(g-a)$!"
    ),
  ],
  "les-g10-phys-02-p1": [
    ex(
      "ex-g10-phys-02-p1-1",
      "កំណត់តុល្យភាពកម្លាំង ៣ ដំណាក់កាល",
      "Net Dynamics & Slope Calculation Drill",
      "រថយន្តម៉ាស $1000\\text{ kg}$ ឡើងប្លង់ទ្រេតមុំ $\\sin\\theta = 0.1$ ($g=10$) ដោយ **ល្បឿនថេរ** ក្រោមកម្លាំងកកិត $f_k = 500\\text{ N}$។ រកកម្លាំងរុញម៉ាស៊ីន $F$៖",
      "A 1000 kg car climbs a slope (sin θ = 0.1, g = 10) at CONSTANT velocity against 500 N drag. Find engine thrust F:",
      "ល្បឿនថេរ ⇒ F = mg sin θ + f_k",
      [
        ["1,500 N (1,000 N ទប់ទម្ងន់ + 500 N ទប់កកិត)", "1,500 N (1,000 N gravity slope + 500 N drag)"],
        ["1,000 N", "1,000 N"],
        ["500 N", "500 N"],
        ["10,500 N", "10,500 N"],
      ],
      "ដោយ $a = 0$: $F = mg\\sin\\theta + f_k = 1000(10)(0.1) + 500 = 1000 + 500 = 1,500\\text{ N}$។",
      "Constant uphill speed balances gravity component (1000 N) plus drag (500 N) = 1500 N.",
      "ពេលឡើងចំណោត កម្លាំងម៉ាស៊ីនត្រូវយកឈ្នះទាំងកកិត និងទម្ងន់ស្របជម្រាល $mg\\sin\\theta$!"
    ),
  ],
  "les-g10-phys-u2-exam": [
    ex(
      "ex-g10-phys-u2-1",
      "វិញ្ញាសាសមាសជំពូក ២ ៖ កម្លាំងទំនាញ និងកកិត",
      "Unit 2 Synthesis Capstone",
      "ប្លុក $5\\text{ kg}$ រអិលចុះប្លង់ទ្រេត $30^\\circ$ ($\\sin 30^\\circ = 0.5, \\cos 30^\\circ = 0.87, g=10$) មាន $\\mu_k = 0.2$។ គណនាកម្លាំងផ្គួបចុះជម្រាល៖",
      "A 5 kg block slides down a 30° incline (g = 10, μk = 0.2, cos 30° = 0.87). Compute net downhill force:",
      "F_net = mg sin 30° - μk mg cos 30°",
      [
        ["16.3 N (25 N - 8.7 N)", "16.3 N (25 N - 8.7 N)"],
        ["25.0 N", "25.0 N"],
        ["8.7 N", "8.7 N"],
        ["33.7 N", "33.7 N"],
      ],
      "ទម្ងន់ចុះជម្រាល $= 50(0.5) = 25\\text{ N}$; កកិត $f_k = 0.2(50)(0.87) = 8.7\\text{ N} \\implies F_{\\text{net}} = 25 - 8.7 = 16.3\\text{ N}$។",
      "Downhill component 25 N minus friction 8.7 N leaves 16.3 N net force.",
      "ជានិច្ចកាល ប្រតិកម្មកែងលើប្លង់ទ្រេតគឺ $N = mg\\cos\\theta$ មិនមែន $mg$ ទេ!"
    ),
  ],
  "les-g10-phys-04": [
    ex(
      "ex-g10-phys-04-1",
      "គណនាការងារ អានុភាព និងថាមពលស៊ីនេទិច",
      "Work, Power & Kinetic Energy Drill",
      "គោរយន្តអូសរទេះម៉ាស $500\\text{ kg}$ ចម្ងាយ $20\\text{ m}$ ដោយកម្លាំងផ្ដេក $300\\text{ N}$ ក្នុងពេល $10\\text{ s}$ ($v_0 = 0$, គ្មានកកិត)។ គណនា $W, P$ និង $E_k$ ចុងក្រោយ៖",
      "A tractor pulls a 500 kg cart 20 m with 300 N in 10 s from rest (frictionless). Compute W, average power P, and final Ek:",
      "W = F·d | P = W/t | ΔEk = W",
      [
        ["W = 6,000 J • P = 600 W • Ek = 6,000 J", "W = 6,000 J • P = 600 W • Ek = 6,000 J"],
        ["W = 600 J • P = 60 W", "W = 600 J • P = 60 W"],
        ["W = 3,000 J • Ek = 3,000 J", "W = 3,000 J • Ek = 3,000 J"],
        ["P = 60,000 W", "P = 60,000 W"],
      ],
      "$W = 300 \\times 20 = 6,000\\text{ J}$; $P = 6,000/10 = 600\\text{ W}$; ដោយគ្មានកកិត $E_k = W = 6,000\\text{ J}$។",
      "W = 6 kJ, P = 600 W, and by work-energy theorem final Ek = 6 kJ.",
      "ប្រើ $\\Delta E_k = \\sum W$ មិនបាច់គណនា $v$ សិនក៏រក $E_k$ ឃើញដែរ!"
    ),
  ],
  "les-g10-phys-05": [
    ex(
      "ex-g10-phys-05-1",
      "អនុវត្តច្បាប់អភិរក្ស $E_m = E_k + E_p$",
      "Mechanical Energy Conservation Drill",
      "ដុំថ្ម $2\\text{ kg}$ ($g = 10$) បោះឡើងលើដោយ $v_0 = 20\\text{ m/s}$។ គណនាថាមពលមេកានិចសរុប $E_m$ និងកម្ពស់ដែល $E_k$ ស្មើ $E_p$៖",
      "A 2 kg stone is launched up at 20 m/s (g = 10). Find total mechanical energy Em and height h where Ek equals Ep:",
      "Em = ½ m v₀² | នៅ Ek = Ep ⇒ mgh = ½ Em",
      [
        ["Em = 400 J និង h = 10 m", "Em = 400 J and h = 10 m"],
        ["Em = 200 J និង h = 20 m", "Em = 200 J and h = 20 m"],
        ["Em = 400 J និង h = 20 m", "Em = 400 J and h = 20 m"],
        ["Em = 800 J និង h = 5 m", "Em = 800 J and h = 5 m"],
      ],
      "$E_m = \\frac{1}{2}(2)(20^2) = 400\\text{ J}$។ ពេល $E_p = E_k = 200\\text{ J} \\implies 2(10)h = 200 \\implies h = 10\\text{ m}$។",
      "Em = 400 J; when half converts to PE (200 J), h = 200/20 = 10 m.",
      "ពាក់កណ្តាលកម្ពស់អតិបរមា ($20/2 = 10\\text{ m}$) មាន $E_k = E_p$ ជានិច្ច!"
    ),
  ],
  "les-g10-phys-05-p1": [
    ex(
      "ex-g10-phys-05-p1-1",
      "គណនាទំហំកម្លាំងកកិតពីបម្រែបម្រួលថាមពល",
      "Work-Energy Braking Friction Drill",
      "កង់ $80\\text{ kg}$ (រួមទាំងអ្នកជិះ) រត់ $10\\text{ m/s}$ ឈប់ក្នុងចម្ងាយ $20\\text{ m}$ លើផ្លូវផ្ដេក។ រកកម្លាំងកកិតទប់មធ្យម $f$៖",
      "An 80 kg bike-and-rider moving at 10 m/s stops over 20 m on level ground. Find average braking friction f:",
      "-f · d = 0 - ½ m v₀²",
      [
        ["200 N", "200 N"],
        ["400 N", "400 N"],
        ["100 N", "100 N"],
        ["4,000 N", "4,000 N"],
      ],
      "$E_{k1} = \\frac{1}{2}(80)(10^2) = 4,000\\text{ J} \\implies f = \\frac{4,000}{20} = 200\\text{ N}$។",
      "Initial KE 4,000 J divided by 20 m braking track gives 200 N.",
      "ប្រើ $f \\cdot d = E_{k1}$ លឿនជាងរកសំទុះ $a$!"
    ),
  ],
  "les-g10-phys-u3-exam": [
    ex(
      "ex-g10-phys-u3-1",
      "វិញ្ញាសាសមាសជំពូក ៣ ៖ ថាមពល និងទិន្នផល",
      "Unit 3 Power & Efficiency Synthesis",
      "ម៉ាស៊ីនស្ទូចអគ្គិសនីទទួលថាមពល $50\\text{ kJ}$ ដើម្បីលើកសម្ភារៈ $200\\text{ kg}$ ($g=10$) ឡើងកម្ពស់ $20\\text{ m}$។ គណនាទិន្នផល $\\eta$៖",
      "An electric hoist consumes 50 kJ to lift a 200 kg load 20 m vertically (g = 10). Find efficiency η:",
      "W_បានការ = mgh | η = (W_បានការ / W_ចូល) × 100%",
      [
        ["80% (W_បានការ = 40 kJ ធៀបនឹង 50 kJ)", "80% (40 kJ useful / 50 kJ input)"],
        ["40%", "40%"],
        ["90%", "90%"],
        ["100%", "100%"],
      ],
      "$W_{\\text{បានការ}} = 200(10)(20) = 40,000\\text{ J} = 40\\text{ kJ} \\implies \\eta = \\frac{40}{50} \\times 100\\% = 80\\%$។",
      "Useful mgh = 40 kJ out of 50 kJ input = 80% efficiency.",
      "ទិន្នផល $\\eta$ តែងតែ $\\le 100\\%$ ជានិច្ច!"
    ),
  ],
  "les-g10-phys-09": [
    ex(
      "ex-g10-phys-09-1",
      "គណនាកម្តៅដាំទឹក និងការប្រែប្រួលថាមពលក្នុង",
      "Thermal Heat & First Law Drill",
      "ដោះស្រាយ ២ ចំណុច៖ (១) ដាំទឹក $2\\text{ kg}$ ($c = 4200$) ឡើង $\\Delta T = 10\\text{ K}$, (២) ប្រព័ន្ធស្រូប $Q = +400\\text{ J}$ និងទទួលការងារបង្ហាប់ $W = +150\\text{ J}$ → រក $\\Delta U$៖",
      "Solve 2 thermal items: (1) Heat for 2 kg water ΔT = 10 K (c = 4200); (2) First Law ΔU when Q = +400 J and W_on_gas = +150 J:",
      "Q = mcΔT | ΔU = Q + W",
      [
        ["(១) 84 kJ • (២) ΔU = +550 J", "(1) 84 kJ • (2) ΔU = +550 J"],
        ["(១) 42 kJ • (២) +250 J", "(1) 42 kJ • (2) +250 J"],
        ["(១) 840 J • (២) -250 J", "(1) 840 J • (2) -250 J"],
        ["(១) 8.4 kJ", "(1) 8.4 kJ"],
      ],
      "$Q = 2(4200)(10) = 84,000\\text{ J} = 84\\text{ kJ}$; ចំណែក $\\Delta U = 400 + 150 = +550\\text{ J}$ (ទទួលទាំងកម្តៅ និងការងារបង្ហាប់)។",
      "84,000 J = 84 kJ; ΔU = +400 + 150 = +550 J.",
      "ពិនិត្យសញ្ញា $W$: បង្ហាប់ឧស្ម័ន ($W > 0$), រីកមាឌរុញចេញ ($W < 0$)!"
    ),
  ],
  "les-g10-phys-10": [
    ex(
      "ex-g10-phys-10-1",
      "ត្រង់ស្វូម៉ាទ័រ AC និងសមីការឡង់ទី",
      "Transformer & Thin Lens Verification Drill",
      "គណនា៖ (១) ត្រង់ស្វូល្អ $N_1 = 400$ ជុំ ($U_1 = 220\\text{ V}$), ចង់បាន $U_2 = 11\\text{ V}$ ត្រូវរុំ $N_2$ ប៉ុន្មានជុំ?, (២) ឡង់ទី $f = +15\\text{ cm}$, វត្ថុនៅ $p = 30\\text{ cm}$ → រក $p'$៖",
      "Compute: (1) Secondary turns N2 for U2 = 11 V from N1 = 400 (220 V AC); (2) Image p' for f = +15 cm at p = 30 cm:",
      "N₂ = N₁(U₂/U₁) | 1/p' = 1/f - 1/p",
      [
        ["(១) N₂ = 20 ជុំ • (២) p' = +30 cm (រូបភាព ១:១)", "(1) N2 = 20 turns • (2) p' = +30 cm (1:1)"],
        ["(១) N₂ = 8000 ជុំ • (២) p' = +15 cm", "(1) N2 = 8000 turns • (2) p' = +15 cm"],
        ["(១) N₂ = 100 ជុំ • (២) p' = -30 cm", "(1) N2 = 100 turns • (2) p' = -30 cm"],
        ["(១) N₂ = 10 ជុំ", "(1) N2 = 10 turns"],
      ],
      "$N_2 = 400 \\times \\frac{11}{220} = 20$ ជុំ; វត្ថុនៅ $p = 2f = 30\\text{ cm} \\implies p' = +30\\text{ cm}$ ($k = -1$)។",
      "N2 = 400 × (11/220) = 20 turns; object at 2F yields real 1:1 image at +30 cm.",
      "ករណី $p = 2f \\implies p' = 2f$ លឿនមិនបាច់គណនាប្រភាគ!"
    ),
  ],
  "les-g10-phys-10-p1": [
    ex(
      "ex-g10-phys-10-p1-1",
      "កែវពង្រីក និងតុល្យភាពកាឡូរីម៉ែត្រ",
      "Magnifier & Heat Balance Combined Drill",
      "វត្ថុនៅ $p = 5\\text{ cm}$ មុខកែវពង្រីក $f = +10\\text{ cm}$។ គណនាទីតាំងរូបភាព $p'$ និងមេគុណពង្រីក $k$៖",
      "An object rests 5 cm in front of a +10 cm magnifying lens. Compute image position p' and magnification k:",
      "1/p' = 1/10 - 1/5 | k = -p'/p",
      [
        ["p' = -10 cm • k = +2 (រូបភាពមិនពិត ត្រង់ ធំ ២ ដង)", "p' = -10 cm • k = +2 (virtual, upright, 2×)"],
        ["p' = +10 cm • k = -2", "p' = +10 cm • k = -2"],
        ["p' = +3.3 cm • k = -0.67", "p' = +3.3 cm • k = -0.67"],
        ["p' = -5 cm • k = +1", "p' = -5 cm • k = +1"],
      ],
      "$\\frac{1}{p'} = \\frac{1}{10} - \\frac{1}{5} = -\\frac{1}{10} \\implies p' = -10\\text{ cm}$, ពង្រីក $k = -\\frac{-10}{5} = +2$។",
      "1/p' = -1/10 gives p' = -10 cm; k = -(-10)/5 = +2.",
      "សញ្ញា $p' < 0$ និង $k > 0$ បញ្ជាក់ជារូបភាពមិនពិត ត្រង់!"
    ),
  ],
  "les-g10-phys-u4-exam": [
    ex(
      "ex-g10-phys-u4-1",
      "វិញ្ញាសាសមាសរូបវិទ្យាថ្នាក់ទី ១០ ទូទាំងកម្មវិធី",
      "Full Grade 10 Physics Final Exam Drill",
      "សង្ខេបគណនារហ័ស ៣ ផ្នែក៖ (១) ថ្មធ្លាក់សេរីពី $80\\text{ m}$ ($g=10$) ដល់ដីល្បឿនប៉ុន្មាន?, (២) ប្លុក $2\\text{ kg}$ រង $10\\text{ N}$ គ្មានកកិត $a = ?$, (៣) លាយទឹក $1\\text{ kg}$ ($90^\\circ\\text{C}$) + $1\\text{ kg}$ ($10^\\circ\\text{C}$) → $t = ?$",
      "Rapid 3-unit check: (1) Free-fall speed from 80 m (g=10), (2) a of 2 kg under 10 N frictionless, (3) Mixing equal water at 90 °C & 10 °C:",
      "v = √(2gh) | a = F/m | t_avg = (90+10)/2",
      [
        ["(១) 40 m/s • (២) 5 m/s² • (៣) 50 °C", "(1) 40 m/s • (2) 5 m/s² • (3) 50 °C"],
        ["(១) 20 m/s • (២) 20 m/s² • (៣) 45 °C", "(1) 20 m/s • (2) 20 m/s² • (3) 45 °C"],
        ["(១) 80 m/s • (២) 2 m/s² • (៣) 80 °C", "(1) 80 m/s • (2) 2 m/s² • (3) 80 °C"],
        ["(១) 16 m/s • (៣) 40 °C", "(1) 16 m/s • (3) 40 °C"],
      ],
      "(១) $\\sqrt{2(10)(80)} = \\sqrt{1600} = 40\\text{ m/s}$; (២) $10/2 = 5\\text{ m/s}^2$; (៣) $(90+10)/2 = 50^\\circ\\text{C}$។",
      "√1600 = 40 m/s; 10/2 = 5 m/s²; equal water masses settle at 50 °C.",
      "ស្ទាត់រូបមន្តស្នូលទាំង ៤ ជំពូក មុនឈានទៅរូបវិទ្យាថ្នាក់ទី ១១!"
    ),
  ],
};

export function getG10PhysicsInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G10_PHYSICS_EXERCISES[lessonId];
}
