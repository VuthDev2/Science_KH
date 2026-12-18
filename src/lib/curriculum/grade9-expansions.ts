import { CuratedLesson, SUBJECT_METADATA } from "./types";

export const GRADE_9_EXPANSION_LESSONS: CuratedLesson[] = [
  // ============================================================================
  // GRADE 9 MATHEMATICS — EXPANSIONS, PRACTICE & UNIT/BREVET EXAMS
  // ============================================================================
  {
    id: "les-g9-math-28",
    grade: 9,
    sort_order: 1,
    title_km: "ចំនួនអសនិទាន ឫសការេ និងឫសគូប (MoEYS Ch. 1)",
    title_en: "Irrational Numbers, Square Roots & Cube Roots",
    summary_km: "ភាពខុសគ្នារវាងចំនួនសនិទាន ℚ និងអសនិទាន ℝ\\ℚ ការគណនាឫសការេ √a និងឫសគូប ∛a ព្រមទាំងលក្ខណៈ √(a²) = |a|",
    summary_en: "Distinguishing rational vs irrational numbers, exact & estimated square roots, cube roots of negatives, and √(a²) = |a|",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-28" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 1)
- បែងចែក **ចំនួនសនិទាន ($\\mathbb{Q}$)** និង **ចំនួនអសនិទាន** (ទសភាគអនន្តមិនខួប ដូចជា $\\sqrt{2}, \\sqrt{3}, \\pi$)។
- គណនា **ឫសការេ ($\\sqrt{a}$)** និង **ឫសគូប ($\\sqrt[3]{a}$)** ដោយប្រើលក្ខណៈត្រឹមត្រូវ។

## ២. ក្បួនគ្រឹះ និងរូបមន្តសំខាន់ៗ
1. **ឫសការេ (Square Root):**
   - $\\sqrt{a}$ មានន័យលុះត្រាតែ **$a \\ge 0$** និង $\\sqrt{a} \\ge 0$ ជានិច្ច។
   - អត្តសញ្ញាណសំខាន់៖ **$\\sqrt{a^2} = |a|$** (ដូច្នេះ $\\sqrt{(-5)^2} = |-5| = 5$, មិនមែន $-5$ ទេ!)។
2. **ឫសគូប (Cube Root $\\sqrt[3]{a}$):**
   - មានន័យចំពោះគ្រប់ចំនួនពិត $a \\in \\mathbb{R}$ (រួមទាំងចំនួនអវិជ្ជមានផង!) ៖ $\\sqrt[3]{-27} = -3$ ព្រោះ $(-3)^3 = -27$ ។
3. **ការប៉ាន់ស្មានចំនួនអសនិទាន:**
   - $4 < 7 < 9 \\implies 2 < \\sqrt{7} < 3$ ($\\sqrt{7} \\approx 2.65$)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** $\\sqrt{144} = 12$ និង $\\sqrt[3]{64} = 4$ ។
- **Medium:** គណនា $\\sqrt[3]{-125} + \\sqrt{(-4)^2} = -5 + |-4| = -5 + 4 = -1$ ។
- **Advanced (Algebraic Domain):** កន្សោម $\\sqrt{2x - 6}$ មានន័យកាលណា $2x - 6 \\ge 0 \\iff x \\ge 3$ ។ ចំពោះ $x < 2$ នោះ $\\sqrt{(x - 2)^2} = |x - 2| = 2 - x$ ។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ច្រឡំ $\\sqrt{a + b}$ ជា $\\sqrt{a} + \\sqrt{b}$:** ❌ $\\sqrt{9 + 16} \\neq 3 + 4$ ទេ! ត្រូវបូកខាងក្នុងសិន៖ $\\sqrt{25} = 5$។
- **ភ្លេចតម្លៃដាច់ខាតលើ $\\sqrt{a^2}$:** ❌ $\\sqrt{(-7)^2} \\neq -7$ ត្រូវស្មើ $7$។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
គណនាជ្រុងដីរាងការេពីផ្ទៃក្រឡា អង្កត់ទ្រូងប្លង់សាងសង់ និងកាំស៊ីឡាំងពីមាឌ ($r = \\sqrt{V/(\\pi h)}$ ឬ $a = \\sqrt[3]{V}$)។`,
    body_en: `## Irrational Numbers, Square & Cube Roots
Contrasts rational fractions against non-repeating decimals (√2, π), evaluates √(a²) = |a| and negative cube roots ∛(-27) = -3, and determines radical domains.`,
  },
  {
    id: "les-g9-math-29",
    grade: 9,
    sort_order: 4,
    title_km: "សមាមាត្រ ចំណោទភាគរយ និងអត្រាការប្រាក់ (MoEYS Ch. 2)",
    title_en: "Proportions, Percentage Change & Interest (MoEYS)",
    summary_km: "MoEYS Ch. 2 ៖ គោលការណ៍ផលគុណខ្វែង a/b = c/d ភាគរយកើន-ថយជាប់គ្នា ការបញ្ចុះតម្លៃ និងការប្រាក់ធម្មតា I = C·r·t",
    summary_en: "Cross-multiplication proportions, sequential percent increase/decrease, retail discounts, and simple interest I = Prt",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-29" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 2)
- ដោះស្រាយសមាមាត្រ និងចំណោទផលធៀបដោយគុណខ្វែង ($ad = bc$) និងច្បាប់សមាមាត្ររួម។
- គណនាភាគរយកើន ភាគរយចុះ និងការប្រាក់ក្នុងស្ថានភាពហិរញ្ញវត្ថុពិត។

## ២. រូបមន្តស្នូល (Core Formulas)
1. **លក្ខណៈសមាមាត្រ:** $\\frac{a}{b} = \\frac{c}{d} \\iff ad = bc \\quad (b, d \\neq 0)$ និង $\\frac{a}{b} = \\frac{c}{d} = \\frac{a + c}{b + d}$។
2. **មេគុណកើន-ថយជាភាគរយ:**
   - កើន $p\\%$ ៖ $\\text{តម្លៃថ្មី} = \\text{ដើម} \\times (1 + \\frac{p}{100})$
   - ចុះ $p\\%$ ៖ $\\text{តម្លៃថ្មី} = \\text{ដើម} \\times (1 - \\frac{p}{100})$
3. **ការប្រាក់ធម្មតា (Simple Interest):** $I = C \\cdot r \\cdot t$ ($C$ ប្រាក់ដើម, $r$ អត្រាក្នុង ១ ឆ្នាំជាទសភាគ, $t$ ចំនួនឆ្នាំ)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** $\\frac{x}{12} = \\frac{15}{20} \\implies 20x = 180 \\implies x = 9$។
- **Medium:** កង់តម្លៃ $100\\$$ បញ្ចុះ $20\\%$ រួចឡើងថ្លៃ $20\\%$ វិញ $\\rightarrow$ $100 \\times 0.8 \\times 1.2 = 96\\$$ (មិនត្រលប់ទៅ $100\\$$ ទេ!)។
- **Advanced:** ចែកប្រាក់ $630\\$$ តាមផលធៀប $2 : 3 : 4$ ៖ $\\frac{a}{2} = \\frac{b}{3} = \\frac{c}{4} = \\frac{630}{2+3+4} = 70 \\implies a=140\\$, b=210\\$, c=280\\$$។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **បូកដកភាគរយជាប់គ្នាត្រង់ៗ:** ចុះ $10\\%$ ហើយចុះ $10\\%$ ទៀតមិនមែនចុះ $20\\%$ ទេ គឺ $0.9 \\times 0.9 = 0.81$ (ចុះ $19\\%$)។
- **បរិមាណច្រាសសមាមាត្រ:** កម្មករកាន់តែច្រើន $\\rightarrow$ ថ្ងៃធ្វើការកាន់តែតិច ($n_1 t_1 = n_2 t_2$, មិនគុណខ្វែងទេ!)។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Finance & Surveying)
ប្រើគណនាប្រាក់សន្សំ តម្លៃលក់បញ្ចុះ និងខ្នាតមាត្រដ្ឋានផែនទីកម្ពុជា។`,
    body_en: `## Proportions, Percentage Change & Interest
Covers cross-products, compound proportion sums, multiplicative percent factors (1 ± p/100), inverse work ratios, and simple interest I = C·r·t.`,
  },
  {
    id: "les-g9-math-14-p1",
    grade: 9,
    sort_order: 5,
    title_km: "លំហាត់អនុវត្ត ៖ សម្រួលរ៉ាឌីកាល់ និងបំបាត់រ៉ាឌីកាល់ភាគបែង",
    title_en: "Practice: Radical Simplification & Rationalization",
    summary_km: "អនុវត្តបូក-ដករ៉ាឌីកាល់ √50 + √18, ពន្លាត (√a ± √b)² និងគុណកន្សោមឆ្លាស់បំបាត់ភាគបែង",
    summary_en: "Targeted Brevet drills combining radical extraction, binomial radical expansion, and conjugate denominator rationalization",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-14-p1" },
    body_km: `## ១. គន្លឹះដោះស្រាយលំហាត់រ៉ាឌីកាល់ឌីប្លូម
1. **បូក-ដករ៉ាឌីកាល់៖** ទាញកត្តាការេចេញក្រៅឱ្យមានរ៉ាឌីកាល់ដូចគ្នា (ដូចជា $\\sqrt{50} = 5\\sqrt{2},\\ \\sqrt{18} = 3\\sqrt{2}$)។
2. **បំបាត់ភាគបែង៖**
   - $\\frac{k}{\\sqrt{a}} = \\frac{k\\sqrt{a}}{a}$
   - $\\frac{k}{\\sqrt{a} - \\sqrt{b}} = \\frac{k(\\sqrt{a} + \\sqrt{b})}{a - b}$ (ប្រយ័ត្នសញ្ញាផលដកការេនៅភាគបែង!)។
3. **ពិនិត្យសញ្ញា $|X|$:** ពេលដកឫស $\\sqrt{(3 - \\sqrt{10})^2}$ ដោយ $\\sqrt{10} > 3$ នោះលទ្ធផលគឺ $\\sqrt{10} - 3$ ។`,
    body_en: `## Practice Drills: Unit 1 Radicals
Sharpen radical extraction, like-term combining, conjugate multiplication, and positive absolute-value sign checks.`,
  },
  {
    id: "les-g9-math-u1-exam",
    grade: 9,
    sort_order: 6,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ចំនួនអសនិទាន រ៉ាឌីកាល់ និងសមាមាត្រ",
    title_en: "Unit 1 Assessment: Radicals & Proportions",
    summary_km: "ត្រួតពិនិត្យជំពូកទី ១ ឌីប្លូម ៖ លក្ខខណ្ឌ √(ax+b) ប្រមាណវិធីរ៉ាឌីកាល់ កន្សោមឆ្លាស់ ភាគរយ និងសមាមាត្រ",
    summary_en: "Unit 1 mastery exam testing square/cube roots, conjugate rationalization, |x| radical simplification, and multi-step proportions",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-u1-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យវិញ្ញាសាជំពូកទី ១
- កំណត់លក្ខខណ្ឌអថេរឱ្យ $\\sqrt{E(x)}$ មានន័យ ($E(x) \\ge 0$)។
- ប្រើ $\\sqrt{a^2} = |a|$ មុនដោះតម្លៃដាច់ខាត។
- សម្រួលកន្សោមប្រភាគរ៉ាឌីកាល់ដោយគុណកន្សោមឆ្លាស់ $(A - B)(A + B) = A^2 - B^2$។`,
    body_en: `## Unit 1 Assessment Focus
Integrates irrational number properties, radical domain constraints, conjugate rationalization, and percent/proportion modeling.`,
  },
  {
    id: "les-g9-math-01-p1",
    grade: 9,
    sort_order: 11,
    title_km: "លំហាត់អនុវត្ត ៖ ប្រព័ន្ធសមីការ តម្លៃដាច់ខាត និងបន្ទាត់",
    title_en: "Practice: 2x2 Systems, Absolute Value & Lines",
    summary_km: "ហ្វឹកហាត់ដោះស្រាយ |ax+b|=c, បង្កើតសមីការបន្ទាត់ស្រប-កែង y=ax+b និងដោះស្រាយប្រព័ន្ធ 2×2 រហ័ស",
    summary_en: "Applied Unit 2 drills covering piecewise absolute equations, parallel/perpendicular line equations, and elimination in 2x2 systems",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-01-p1" },
    body_km: `## ១. តារាងយុទ្ធសាស្ត្រជំពូកទី ២
- **សមីការ $|A| = c$:** បើ $c < 0$ គ្មានឬសភ្លាម! បើ $c \\ge 0$ បំបែកជា $A = c$ ឬ $A = -c$ ។
- **បន្ទាត់កែង:** $a_1 \\cdot a_2 = -1 \\implies a_2 = -\\frac{1}{a_1}$ ។
- **បូកលុបប្រព័ន្ធសមីការ:** គុណមេគុណឱ្យផ្ទុយគ្នា រួចបូកកម្ចាត់អញ្ញាត ១។`,
    body_en: `## Practice Drills: Unit 2 Linear Systems & Lines
Exercises on sign checks for |ax+b|, slope inversion for perpendicular lines, and elimination.",`,
  },
  {
    id: "les-g9-math-u2-exam",
    grade: 9,
    sort_order: 12,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ សមីការ វិសមីការ ក្រាប និងប្រព័ន្ធសមីការ",
    title_en: "Unit 2 Assessment: Linear Systems, Inequalities & Graphs",
    summary_km: "វាយតម្លៃជំពូកទី ២ ឌីប្លូម ៖ តម្លៃដាច់ខាត វិសមីការ សមីការបន្ទាត់ y=ax+b និងចំណោទប្រព័ន្ធសមីការ ២ អញ្ញាត",
    summary_en: "Unit 2 Brevet checkpoint synthesizing absolute inequalities, coordinate slopes, 2x2 systems, and classic word problems",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-u2-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យវិញ្ញាសាជំពូកទី ២
- បម្លែងវិសមីការតម្លៃដាច់ខាត $|X| \\le c$ vs $|X| \\ge c$ ឱ្យច្បាស់។
- រកសមីការបន្ទាត់កាត់តាម ២ ចំណុច ឬកែងនឹងបន្ទាត់ដើម។
- ប្រើវិធីបូកលុប និងផ្ទៀងផ្ទាត់ប្រព័ន្ធសមីការក្នុងចំណោទអាយុ លុយ និងបរិមាត្រ។`,
    body_en: `## Unit 2 Assessment Focus
Tests linear inequalities, coordinate line intersections, and 2x2 system modeling.`,
  },
  {
    id: "les-g9-math-u3-exam",
    grade: 9,
    sort_order: 21,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ សមីការដឺក្រេទី ២ និងវីយែត (ឌីប្លូម)",
    title_en: "Unit 3 Assessment: Quadratic Equations & Vieta (Brevet)",
    summary_km: "វិញ្ញាសាសំយោគជំពូកទី ៣ ៖ Δ និង Δ' ការបង្កើតសមីការ X² - SX + P = 0 ប៉ារ៉ាម៉ែត្រ m សមីការទ្វេដឺក្រេ និងចំណោទផ្ទៃក្រឡា",
    summary_en: "Comprehensive Unit 3 Brevet exam covering Δ/Δ', Viète root symmetry expressions, parameter m bounds, biquadratics, and area modeling",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-u3-exam" },
    body_km: `## ១. កញ្ចប់រូបមន្តស្នូលជំពូកទី ៣ ឌីប្លូម
- $\\Delta = b^2 - 4ac$ | ករណី $b = 2b'$ ប្រើ $\\Delta' = (b')^2 - ac$ ។
- **វីយែត ($S, P$):** $x_1^2 + x_2^2 = S^2 - 2P$; $\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{S}{P}$ ។
- **សមីការទ្វេដឺក្រេ:** $t = x^2 \\ge 0$ (ច្រាន $t < 0$ ចោល)។`,
    body_en: `## Unit 3 Assessment Focus
Combines quadratic solving, Viète algebraic identities, parameter discriminant analysis, and biquadratics.`,
  },
  {
    id: "les-g9-math-u4-exam",
    grade: 9,
    sort_order: 28,
    title_km: "វិញ្ញាសាជំពូកទី ៤ ៖ ពីតាក័រ តាឡែស ត្រីកោណដូចគ្នា និងម៉េទ្រិច",
    title_en: "Unit 4 Assessment: Pythagoras, Thales & Similarity",
    summary_km: "វិញ្ញាសាធរណីមាត្រប្លង់ជំពូកទី ៤ ៖ ពីតាក័រ តាឡែសក្នុងចតុកោណព្នាយ ករណីដំណូច (k, k²) និងម៉េទ្រិចត្រីកោណកែង",
    summary_en: "Unit 4 geometry checkpoint synthesizing Pythagorean triples, Thales & trapezoid ratios, similar triangle k² areas, and altitude metric laws",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-u4-exam" },
    body_km: `## ១. ចំណុចស្នូលធរណីមាត្រជំពូកទី ៤
- ពិនិត្យលំដាប់កំពូលនៃត្រីកោណដូចគ្នា $\\triangle ABC \\sim \\triangle MNP$ ឱ្យត្រូវជ្រុងសមាមាត្រ។
- ផលធៀបផ្ទៃក្រឡាស្មើការេនៃផលធៀបដំណូច៖ $S'/S = k^2$ ។
- រូបមន្តម៉េទ្រិច $h^2 = b'c',\\ ah = bc,\\ b^2 = ab',\\ c^2 = ac'$។`,
    body_en: `## Unit 4 Assessment Focus
Evaluates geometric proofs and metric calculations across triangles and trapezoids.`,
  },
  {
    id: "les-g9-math-u5-exam",
    grade: 9,
    sort_order: 36,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ ត្រៀមប្រឡងឌីប្លូម (គណិតវិទ្យា)",
    title_en: "Grade 9 Mathematics Brevet Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាធំបញ្ចប់ថ្នាក់ទី ៩ ៖ រ៉ាឌីកាល់ ប្រព័ន្ធសមីការ សមីការដឺក្រេទី២-វីយែត ធរណីមាត្ររង្វង់-ត្រីកោណមាត្រ ស្ថិតិ និងប្រូបាប",
    summary_en: "Full MoEYS Brevet capstone synthesizing Grade 9 Algebra (radicals, systems, quadratics) and Geometry/Trig/Stats/Probability",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-u5-exam" },
    body_km: `## ១. រចនាសម្ព័ន្ធវិញ្ញាសាប្រឡងឌីប្លូមគណិតវិទ្យា (១០០ ពិន្ទុ)
1. **រ៉ាឌីកាល់ & ពីជគណិត:** បង្រួមរ៉ាឌីកាល់ បំបាត់ភាគបែង ដាក់ជាកត្តា។
2. **សមីការ & ប្រព័ន្ធសមីការ:** សមីការដឺក្រេទី ២ ($\\Delta, \\Delta'$, វីយែត, ប៉ារ៉ាម៉ែត្រ $m$), ទ្វេដឺក្រេ, ប្រព័ន្ធ $2\\times 2$ និងចំណោទ។
3. **ធរណីមាត្រ & ត្រីកោណមាត្រ:** ពីតាក័រ-តាឡែស-ម៉េទ្រិច, មុំក្នុងរង្វង់-ចតុកោណចារឹក, $\\sin/\\cos/\\tan$។
4. **ស្ថិតិ & ប្រូបាប:** មធ្យមនព្វន្ត មេដ្យាន ម៉ូត និង $P(A) = n(A)/n(S)$។`,
    body_en: `## Grade 9 Mathematics Brevet Final Exam
National Diploma readiness capstone integrating all five Grade 9 MoEYS math units.`,
  },

  // ============================================================================
  // GRADE 9 PHYSICS — UNIT 1: ROTATIONAL EFFECTS OF FORCES & MOMENTS
  // ============================================================================
  {
    id: "les-g9-phys-07",
    grade: 9,
    sort_order: 1,
    title_km: "បង្គុំ និងបំបែកកម្លាំង (Composition & Resolution of Forces)",
    title_en: "Composition & Resolution of Forces",
    summary_km: "MoEYS Physics Ch. 1 L1 ៖ បង្គុំកម្លាំងលើបន្ទាត់តែមួយ កម្លាំងកែងគ្នា F = √(F₁² + F₂²) និងវិធានប្រលេឡូក្រាម",
    summary_en: "Collinear force addition, perpendicular resultant F = √(F₁² + F₂²), parallelogram rule, and Fx/Fy components",
    xp_reward: 38,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 1 L1)
- រក **កម្លាំងផ្គួប ($\\vec{F}$)** នៃកម្លាំង ២ ឬច្រើនដែលមានទិសដៅដូចគ្នា ផ្ទុយគ្នា កែងគ្នា ឬបង្កើតមុំ $\\alpha$ ។
- បំបែកកម្លាំងទ្រេត $F$ ជាពីរកម្លាំងកែង $F_x$ (ដេក) និង $F_y$ (ឈរ)។

## ២. រូបមន្តស្នូល (Core Vector Rules)
1. **ទិសដៅដូចគ្នា:** $F = F_1 + F_2$ | **ទិសដៅផ្ទុយគ្នា:** $F = |F_1 - F_2|$ (តាមទិសកម្លាំងធំ)។
2. **កម្លាំងពីរកែងគ្នា ($90^\\circ$):**
   $$F = \\sqrt{F_1^2 + F_2^2}$$
3. **បំបែកកម្លាំងទ្រេតមុំ $\\alpha$ ធៀបនឹងអ័ក្សដេក៖**
   $$F_x = F \\cos\\alpha, \\quad F_y = F \\sin\\alpha$$

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** សិស្សពីរនាក់ទាញខ្សែទិសដៅផ្ទុយគ្នា $120\\text{ N}$ (ស្តាំ) និង $80\\text{ N}$ (ឆ្វេង) $\\implies F = 40\\text{ N}$ ទៅស្តាំ។
- **Medium:** កម្លាំង $F_1 = 6\\text{ N}$ (កើត) និង $F_2 = 8\\text{ N}$ (ជើង) កែងគ្នា $\\implies F = \\sqrt{6^2+8^2} = 10\\text{ N}$។
- **Advanced:** ក្មេងទាញរទេះដោយកម្លាំង $50\\text{ N}$ បង្កើតមុំ $60^\\circ$ ជាមួយដី $\\implies$ កម្លាំងអូសដេក $F_x = 50\\cos 60^\\circ = 25\\text{ N}$។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **បូកលេខត្រង់ៗពេលកម្លាំងកែងគ្នា:** ❌ $6\\text{ N} + 8\\text{ N} \\neq 14\\text{ N}$ ទេ! ត្រូវប្រើពីតាក័រ $10\\text{ N}$។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
គណនាកម្លាំងសំណង់ស្ពាន កប៉ាល់សណ្តោងពីរគ្រឿង និងកម្លាំងលើចំណោតផ្លូវ។`,
    body_en: `## Composition & Resolution of Forces
Collinear, perpendicular ($\\sqrt{F_1^2+F_2^2}$), and trigonometric component decomposition ($F\\cos\\alpha, F\\sin\\alpha$).`,
  },
  {
    id: "les-g9-phys-08",
    grade: 9,
    sort_order: 2,
    title_km: "ម៉ូម៉ង់នៃកម្លាំង និងលំនឹងរង្វិល (M = F · d)",
    title_en: "Moment of a Force & Rotational Equilibrium",
    summary_km: "MoEYS Physics Ch. 1 L2 ៖ រូបមន្ត M = F·d ខ្នាត N·m ដៃឃ្នាស់កម្លាំង និងលក្ខខណ្ឌលំនឹង ΣM_cw = ΣM_ccw",
    summary_en: "Torque/moment M = F·d (N·m), perpendicular lever arm d, and rotational equilibrium ΣM_clockwise = ΣM_counterclockwise",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 1 L2)
- គណនា **ម៉ូម៉ង់នៃកម្លាំង ($M$)** ជុំវិញអ័ក្សរង្វិល (N·m) និងអនុវត្តច្បាប់លំនឹងម៉ូម៉ង់លើដងថ្លឹង។

## ២. រូបមន្តស្នូល (Core Rules)
1. **ម៉ូម៉ង់នៃកម្លាំង (Moment of a Force):**
   $$M = F \\cdot d$$
   - $F$: កម្លាំង ($\\text{N}$), $d$: **ដៃកម្លាំង (ចម្ងាយកែង)** ពីអ័ក្សរង្វិលទៅបន្ទាត់សកម្មភាពនៃកម្លាំង ($\\text{m}$)។
   - បើកម្លាំងកាត់តាមអ័ក្សរង្វិល ($d = 0$) នោះ **$M = 0$** (មិនធ្វើឱ្យវិលទេ!)។
2. **លក្ខខណ្ឌលំនឹងរង្វិល:** $\\sum M_{\\text{ទ្រនិចនាឡិកា}} = \\sum M_{\\text{ច្រាសទ្រនិចនាឡិកា}}$។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** ប្រើសោមូលវីសប្រវែង $d = 0.25\\text{ m}$ ដោយកម្លាំងកែង $F = 40\\text{ N} \\implies M = 40 \\times 0.25 = 10\\text{ N}\\cdot\\text{m}$។
- **Medium:** ដងថ្លឹងស្មើសាច់មានក្មេង ២ នាក់អង្គុយ៖ $300\\text{ N}$ ចម្ងាយ $2\\text{ m}$ ម្ខាង ទល់នឹង $400\\text{ N}$ ចម្ងាយ $d_2$ ម្ខាងទៀត $\\implies 300(2) = 400 d_2 \\implies d_2 = 1.5\\text{ m}$។
- **Advanced (Uniform Beam Weight):** របារឯកសណ្ឋានវែង $4\\text{ m}$ ទម្ងន់ $100\\text{ N}$ ទ្រត្រង់ចម្ងាយ $1\\text{ m}$ ពីចុងឆ្វេង៖ ទម្ងន់ $100\\text{ N}$ ប្រព្រឹត្តត្រង់ចំណុចកណ្តាល ($2\\text{ m}$ ពីចុង $\\implies d_G = 1\\text{ m}$ ពីចំណុចទ្រ)!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ប្រើ cm ជំនួសឱ្យ m ក្នុង M = F·d:** ខ្នាតស្តង់ដារ N·m តម្រូវឱ្យបម្លែង $d$ ពី $\\text{cm}$ ទៅ $\\text{m}$ (ឧ. $20\\text{ cm} = 0.2\\text{ m}$)!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ហេតុអ្វីដៃទ្វារដាក់នៅឆ្ងាយពីត្រចៀកទ្វារ និងសោធំៗមានដងវែង? ដើម្បីបង្កើន $d$ និងបន្ថយកម្លាំង $F$ ប្រើ!`,
    body_en: `## Moment of a Force
Torque $M = F \\cdot d$ in $\\text{N}\\cdot\\text{m}$ using perpendicular lever arm $d$, plus balanced clockwise vs counterclockwise moments.`,
  },
  {
    id: "les-g9-phys-09",
    grade: 9,
    sort_order: 3,
    title_km: "ទីប្រជុំទម្ងន់ និងលំនឹងនៃវត្ថុ (Center of Gravity)",
    title_en: "Center of Gravity & Stability Types",
    summary_km: "MoEYS Physics Ch. 1 L3 ៖ ទីប្រជុំទម្ងន់ G វិធីខ្សែទ្រនិចរក G និងលំនឹងទាំង ៣ (ស្ថិរ មិនស្ថិរ ឧទាសីន)",
    summary_en: "Locating Center of Gravity (G) in regular & irregular shapes using plumb lines, and Stable/Unstable/Neutral equilibrium",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-09" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 1 L3)
- កំណត់ទីតាំង **ទីប្រជុំទម្ងន់ ($G$)** នៃបន្ទះស្តើងរាងធរណីមាត្រ និងរាងមិនស្មើ។
- បែងចែកលំនឹង **ស្ថិរ (Stable)**, **មិនស្ថិរ (Unstable)**, និង **ឧទាសីន (Neutral)**។

## ២. ទ្រឹស្តីស្នូល (Core Concepts)
1. **ទីប្រជុំទម្ងន់ ($G$):** ចំណុចប្រព្រឹត្តនៃកម្លាំងទំនាញផែនដីសរុបលើវត្ថុ៖
   - ចតុកោណកែង / រង្វង់៖ ត្រង់ផ្ចិតស៊ីមេទ្រី។
   - ត្រីកោណឯកសណ្ឋាន៖ ចំណុចប្រសព្វនៃមេដ្យានទាំង ៣ ($2/3$ ពីកំពូល)។
   - បន្ទះមិនស្មើ៖ ប្រើវិធីព្យួរ **ខ្សែទ្រនិច (Plumb Line)** ពីរចំណុចផ្សេងគ្នា ចំណុចប្រសព្វបន្ទាត់គឺ $G$។
2. **លក្ខខណ្ឌដួលរលំ & លំនឹង ៣ ប្រភេទ៖**
   - វត្ថុមិនដួលទេ ដរាបណា **ខ្សែឈរទម្លាក់ពី $G$ ធ្លាក់ចូលក្នុងផ្ទៃទ្រ (Base of Support)**។
   - **លំនឹងស្ថិរ:** $G$ ទាប + បាតទ្រធំទូលាយ (រុញបន្តិចត្រលប់មកវិញ)។
   - **លំនឹងមិនស្ថិរ:** $G$ ខ្ពស់ + បាតតូច (កោណឈរលើកំពូល — ផ្លាស់ទីបន្តិចដួលភ្លាម)។
   - **លំនឹងឧទាសីន:** បាល់រមៀលលើផ្ទៃរាប (កម្ពស់ $G$ មិនប្រែប្រួល)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់
- **Basic:** កូនតុក្កតាបាតធ្ងន់មូល (Roly-poly toy) មិនងាយដួល ព្រោះ $G$ នៅទាបជិតបាត។
- **Medium:** ហេតុអ្វីឡានដឹកទំនិញផ្ទុកខ្ពស់ពេកងាយក្រឡាប់ពេលបត់? ព្រោះ $G$ ឡើងខ្ពស់ ធ្វើឱ្យខ្សែឈរពី $G$ ចេញក្រៅកង់ឡាន!

## ៤. កំហុសឧស្សាហ៍ជួប
- **គិតថា $G$ ត្រូវតែនៅក្នុងសាច់វត្ថុជានិច្ច:** កងរង្វង់ប្រហោង (Ring) មាន $G$ នៅចំផ្ចិតប្រហោងខាងក្រៅសាច់លោហៈ!`,
    body_en: `## Center of Gravity & Equilibrium
Geometric vs plumb-line center of gravity $G$, base-of-support tipping condition, and Stable/Unstable/Neutral states.`,
  },
  {
    id: "les-g9-phys-u1-exam",
    grade: 9,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ កម្លាំង ម៉ូម៉ង់ និងទីប្រជុំទម្ងន់",
    title_en: "Unit 1 Assessment: Moments & Force Equilibrium",
    summary_km: "វាយតម្លៃ MoEYS Ch. 1 ៖ បង្គុំ-បំបែកកម្លាំង ម៉ូម៉ង់ M = Fd លំនឹងរបារ និងទីប្រជុំទម្ងន់ G",
    summary_en: "Unit 1 mastery check synthesizing vector resultants, torque equilibrium ΣMcw = ΣMccw, and stability criteria",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-u1-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យជំពូកទី ១
- $F = \\sqrt{F_1^2 + F_2^2}$ (កែងគ្នា) និង $F_x = F\\cos\\alpha$ ។
- $M = F \\cdot d$ ($d$ ជាម៉ែត្រ, ចម្ងាយកែងដល់អ័ក្សរង្វិល)។
- $G$ កាន់តែទាប និងបាតទ្រកាន់តែធំ $\\implies$ ស្ថិរភាពកាន់តែខ្ពស់។`,
    body_en: `## Unit 1 Assessment Focus
Tests vector composition, perpendicular lever-arm torque calculations, and center-of-gravity stability.`,
  },

  // ============================================================================
  // GRADE 9 PHYSICS — UNIT 2: SIMPLE MACHINES (MOEYS CH. 2)
  // ============================================================================
  {
    id: "les-g9-phys-10",
    grade: 9,
    sort_order: 5,
    title_km: "ឃ្នាស់ ៣ ប្រភេទ និងគោលការណ៍លំនឹង (Levers)",
    title_en: "Levers: 3 Classes & Mechanical Advantage",
    summary_km: "MoEYS Physics Ch. 2 L1 ៖ ចំណុចទ្រ Fulcrum, កម្លាំងទប់ L, កម្លាំងគាស់ E, ឃ្នាស់ប្រភេទ ១-២-៣ និង F₁d₁ = F₂d₂",
    summary_en: "Fulcrum-Load-Effort arrangements across Class 1, 2, and 3 levers, equilibrium F₁d₁ = F₂d₂, and Mechanical Advantage MA = dE / dL",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-10" },
    body_km: `## ១. គោលការណ៍ឃ្នាស់ (Law of the Lever — MoEYS Ch. 2 L1)
នៅពេលឃ្នាស់មានលំនឹង៖
$$F_1 \\cdot d_1 = F_2 \\cdot d_2 \\implies \\text{MA} = \\frac{F_{\\text{load}}}{F_{\\text{effort}}} = \\frac{d_{\\text{effort}}}{d_{\\text{load}}}$$

## ២. ឃ្នាស់ទាំង ៣ ប្រភេទ (ចងចាំ៖ F-L-E នៅកណ្តាល!)
1. **ប្រភេទទី ១ (Fulcrum នៅកណ្តាល):** កន្ត្រៃ ដង្កាប់ ដងថ្លឹងទោង ដែកគាស់ដែកគោល។
2. **ប្រភេទទី ២ (Load នៅកណ្តាល):** រទេះរុញដី ១ កង់ (Wheelbarrow) កន្ត្រៃកាត់ក្រដាស ដង្កៀបកាច់គ្រាប់រឹង (MA > 1 ចំណេញកម្លាំងជានិច្ច!)។
3. **ប្រភេទទី ៣ (Effort នៅកណ្តាល):** ដង្កៀបចាប់ធ្យូង ចង្កឹះ ដៃមនុស្ស ចបកាប់/អំបោស (MA < 1 បង្កើនល្បឿន/ចម្ងាយផ្លាស់ទី!)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់
- **Basic:** ប្រើដែកគាស់លើកថ្ម $600\\text{ N}$ នៅចម្ងាយ $d_L = 0.3\\text{ m}$ ដោយចុចចម្ងាយ $d_E = 1.5\\text{ m} \\implies F_E = \\frac{600 \\times 0.3}{1.5} = 120\\text{ N}$ ($\\text{MA} = 5$)។
- **Medium:** រទេះរុញផ្ទុកបន្ទុក $400\\text{ N}$ ចម្ងាយ $0.5\\text{ m}$ ពីកង់ (Fulcrum), ដៃកាន់នៅ $2.0\\text{ m} \\implies$ កម្លាំងលើក $= 400 \\times 0.5 / 2.0 = 100\\text{ N}$!

## ៤. កំហុសឧស្សាហ៍ជួប
- **ច្រឡំដាក់ចម្ងាយរវាងកម្លាំងទប់-កម្លាំងគាស់ ជំនួសឱ្យចម្ងាយដល់ចំណុចទ្រ Fulcrum!**`,
    body_en: `## Three Classes of Levers
Memory key F-L-E for center component: Class 1 (Fulcrum center), Class 2 (Load center, MA>1), Class 3 (Effort center, speed gain), governed by $F_1 d_1 = F_2 d_2$.`,
  },
  {
    id: "les-g9-phys-11",
    grade: 9,
    sort_order: 6,
    title_km: "ប្លង់ទេរ រ៉ក កង់យោង និងស្ពឺ (Inclined Planes, Pulleys & Gears)",
    title_en: "Inclined Planes, Pulleys, Wheel-Axle & Gears",
    summary_km: "MoEYS Physics Ch. 2 L2–4 ៖ ប្លង់ទេរ F = Ph/L រ៉កអចល័ត-ចល័ត-ប្រព័ន្ធរ៉ក (n ខ្សែ) និងផលធៀបជុំស្ពឺ",
    summary_en: "Ideal inclined plane F = mgh/L, fixed vs movable & block-and-tackle pulleys, gears speed ratio, and real machine efficiency η = W_out / W_in",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-11" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 2 L2–4)
- គណនាកម្លាំង និងផលប្រយោជន៍មេកានិចនៃ **ប្លង់ទេរ រ៉ក កង់យោង និងស្ពឺ**។
- គណនា **ទិន្នផលម៉ាស៊ីន ($\\eta$)** ពេលមានកកិត៖ $\\eta = \\frac{W_{\\text{មានប្រយោជន៍}}}{W_{\\text{សរុប}}} \\times 100\\%$។

## ២. រូបមន្តម៉ាស៊ីនងាយ (Core Rules)
1. **ប្លង់ទេរគ្មានកកិត (Inclined Plane, ប្រវែង $L$, កម្ពស់ $h$):**
   $$F \\cdot L = P \\cdot h \\implies F = \\frac{P \\cdot h}{L}, \\quad \\text{MA} = \\frac{L}{h}$$
   *(ច្បាប់មាសមេកានិច៖ ចំណេញកម្លាំងប៉ុន្មានដង ខាតប្រវែងអូសប៉ុណ្ណោះដង!)*
2. **រ៉ក (Pulleys) គ្មានកកិត៖**
   - **រ៉កអចល័ត (Fixed Pulley):** ប្តូរតែទិសដៅកម្លាំង ($\\text{MA} = 1$, $F = P$, $s = h$)។
   - **រ៉កចល័ត (Movable Pulley):** ខ្សែ ២ ទ្របន្ទុក ($\\text{MA} = 2$, $F = P/2$, ទាញខ្សែ $s = 2h$)។
   - **ប្រព័ន្ធរ៉ក $n$ ខ្សែទ្រ (Block & Tackle):** $F = \\frac{P}{n},\\ s = n \\cdot h$។
3. **ស្ពឺ (Gears):** $\\frac{\\text{ល្បឿនជុំស្ពឺ ២}}{\\text{ល្បឿនជុំស្ពឺ ១}} = \\frac{Z_1}{Z_2}$ ($Z$: ចំនួនធ្មេញស្ពឺ — ស្ពឺធំវិលយឺតតែកម្លាំងខ្លាំង!)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់
- **Basic:** រុញធុងទម្ងន់ $500\\text{ N}$ ឡើងប្លង់ទេរវែង $5\\text{ m}$ កម្ពស់ $1\\text{ m}$ (គ្មានកកិត) $\\implies F = \\frac{500\\times 1}{5} = 100\\text{ N}$។
- **Medium:** បើប្រើប្រព័ន្ធរ៉កមាន ៤ ខ្សែទ្រដើម្បីលើកបន្ទុក $800\\text{ N}$ ឡើង $2\\text{ m}$ $\\implies F = 800/4 = 200\\text{ N}$, ប្រវែងទាញខ្សែ $= 4 \\times 2 = 8\\text{ m}$។
- **Advanced (Friction Efficiency):** បើមានកកិត ត្រូវប្រើកម្លាំងពិត $F_{\\text{real}} = 125\\text{ N}$ លើប្លង់ទេរខាងលើ ($100\\text{ N}$ ទ្រឹស្តី) $\\implies \\eta = \\frac{100\\times 5}{125\\times 5} = 80\\%$។

## ៤. កំហុសឧស្សាហ៍ជួប
- **គិតថាម៉ាស៊ីនងាយចំណេញ *ការងារ*:** ❌ ម៉ាស៊ីនងាយមិនដែលចំណេញការងារ ($W$) ទេ ($W_{\\text{out}} \\le W_{\\text{in}}$ ជានិច្ច)! វាចំណេញតែ *កម្លាំង* ឬ *ទិសដៅ/ល្បឿន* ប៉ុណ្ណោះ។`,
    body_en: `## Inclined Planes, Pulleys, Wheel-Axle & Gears
Inclined plane $FL=Ph$, pulley strand counting $F=P/n$, gear teeth speed ratios, and real efficiency $\\eta < 100\\%$ under friction.`,
  },
  {
    id: "les-g9-phys-11-p1",
    grade: 9,
    sort_order: 7,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាម៉ាស៊ីនងាយ ផលប្រយោជន៍ និងទិន្នផល",
    title_en: "Practice: Simple Machines MA & Efficiency",
    summary_km: "លំហាត់ប្រឡងឌីប្លូមលើឃ្នាស់ ប្លង់ទេរ រ៉កចល័ត-អចល័ត និងទិន្នផលម៉ាស៊ីនមានកកិត",
    summary_en: "Brevet practice drills on lever equilibrium, inclined plane forces, pulley rope travel, and efficiency calculations",
    xp_reward: 32,
    estimated_minutes: 16,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-11-p1" },
    body_km: `## ១. តារាងរំលឹកម៉ាស៊ីនងាយ (Unit 2 Drill Sheet)
- **ឃ្នាស់:** $F_1 d_1 = F_2 d_2$
- **ប្លង់ទេរ (គ្មានកកិត):** $F_{\\text{ideal}} = \\frac{P \\cdot h}{L}$
- **ប្រព័ន្ធរ៉ក $n$ ខ្សែទ្រ:** $F_{\\text{ideal}} = \\frac{P}{n},\\ s = n h$
- **ទិន្នផល ($\\eta$):** $\\eta = \\frac{W_{\\text{out}}}{W_{\\text{in}}} \\times 100\\% = \\frac{P \\cdot h}{F_{\\text{real}} \\cdot L} \\times 100\\%$`,
    body_en: `## Practice Drills: Simple Machines
Formula summary and diagnostic step-by-step drills for Unit 2 mechanisms.`,
  },
  {
    id: "les-g9-phys-u2-exam",
    grade: 9,
    sort_order: 8,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ម៉ាស៊ីនងាយ (ឌីប្លូម)",
    title_en: "Unit 2 Assessment: Simple Machines",
    summary_km: "ត្រួតពិនិត្យជំពូកទី ២ ៖ ចំណាត់ថ្នាក់ឃ្នាស់ ៣ ប្រភេទ កង់យោង ប្លង់ទេរ រ៉ក ស្ពឺ និងទិន្នផលម៉ាស៊ីន",
    summary_en: "Unit 2 mastery exam testing lever classifications, pulley mechanics, gears, inclined planes, and energy conservation",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-u2-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យជំពូកទី ២
- បែងចែក F-L-E សម្រាប់ឃ្នាស់ប្រភេទ ១, ២, ៣។
- ខ្សែទាញរ៉កអចល័តមិនបន្ថយកម្លាំងទេ; រ៉កចល័តកាត់បន្ថយកម្លាំង ២ ដង តែទាញខ្សែវែង ២ ដង។
- គ្មានម៉ាស៊ីនណាមានទិន្នផលលើស $100\\%$ ឡើយ។`,
    body_en: `## Unit 2 Assessment Focus
Integrates mechanical advantage, distance trade-offs, and thermodynamic realism.`,
  },

  // ============================================================================
  // GRADE 9 PHYSICS — UNIT 3: MIXED CIRCUITS, SAFETY, PRACTICE & EXAM (01..03, 06 IN grade9.ts)
  // ============================================================================
  {
    id: "les-g9-phys-01-p1",
    grade: 9,
    sort_order: 13,
    title_km: "លំហាត់អនុវត្ត ៖ សៀគ្វីអគ្គិសនី និងថ្លៃភ្លើងក្នុងផ្ទះ",
    title_en: "Practice: Circuits, Mixed Networks & kWh Billing",
    summary_km: "ហ្វឹកហាត់វិភាគសៀគ្វីស៊េរី-ខ្នែង-ចម្រុះ រក I, U, P និងគណនាប្រាក់វិក្កយបត្រភ្លើង EDC ជា kWh",
    summary_en: "Guided Brevet drills combining equivalent resistance, branch current splitting, Joule heating, and monthly utility billing",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-01-p1" },
    body_km: `## ១. ជំហានវិភាគសៀគ្វីឌីប្លូម
1. បង្រួមផ្នែកត **ខ្នែង** ជាមុនដោយ $R_p = \\frac{R_2 R_3}{R_2 + R_3}$, រួចបូក **ស៊េរី** នឹង $R_1$: $R_{\\text{eq}} = R_1 + R_p$។
2. រកចរន្តមេ $I = \\frac{U}{R_{\\text{eq}}}$។
3. រកតង់ស្យុងតាមផ្នែក $U_1 = R_1 I$, $U_p = U - U_1 = R_p I$, រួចទាញ $I_2 = U_p / R_2$, $I_3 = U_p / R_3$!`,
    body_en: `## Practice Drills: Brevet Electricity
Step-by-step mixed resistor network reduction and household kWh energy computation.`,
  },
  {
    id: "les-g9-phys-u3-exam",
    grade: 9,
    sort_order: 14,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ អគ្គិសនី និងច្បាប់អូម (ឌីប្លូម)",
    title_en: "Unit 3 Assessment: Electricity & Circuits (Brevet)",
    summary_km: "វិញ្ញាសាស្នូលប្រឡងឌីប្លូមលើច្បាប់អូម សៀគ្វីស៊េរី-ខ្នែង-ចម្រុះ ឌីស្ហុងទ័រ-ហ្វុយហ្ស៊ីប អានុភាព និងថាមពល kWh",
    summary_en: "High-yield Unit 3 Brevet assessment covering Ohm's law, mixed circuits, home safety breakers, Joule heating, and kWh billing",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-u3-exam" },
    body_km: `## ១. ចំណុចស្នូលវិញ្ញាសាអគ្គិសនីឌីប្លូម
- $U = R I$, $R = \\rho L / S$
- ស៊េរី ($I$ ស្មើ, $R_{\\text{eq}} = \\sum R_i$) vs ខ្នែង ($U$ ស្មើ, $R_{\\text{eq}} < R_{\\min}$)
- $P = U I = R I^2 = U^2 / R$, $W = P t$ (kWh), និងតួនាទីហ្វុយហ្ស៊ីប-ឌីស្ហុងទ័រ-ខ្សែដី។`,
    body_en: `## Unit 3 Assessment Focus
Comprehensive Brevet exam check on electric circuits, household safety, and power/energy.",`,
  },

  // ============================================================================
  // GRADE 9 PHYSICS — UNIT 4: ELECTROMAGNETISM (les-g9-phys-04 IN grade9.ts)
  // ============================================================================
  {
    id: "les-g9-phys-12",
    grade: 9,
    sort_order: 16,
    title_km: "កម្លាំងម៉ាញេទិចលើចរន្តអគ្គិសនី (F = BIL) និងម៉ូទ័រ DC",
    title_en: "Magnetic Force on Currents (F = BIL) & DC Motors",
    summary_km: "MoEYS Physics Ch. 4 L2 ៖ កម្លាំងឡាផ្លាស F = B·I·L វិធានបាតដៃស្តាំ/ឆ្វេង កូមុយតាទ័រ និងម៉ូទ័រអគ្គិសនី",
    summary_en: "Laplace-Ampère magnetic force F = BIL, Fleming's left-hand motor rule, split-ring commutators, and electrical-to-mechanical conversion",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-12" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 4 L2)
- គណនាកម្លាំងម៉ាញេទិច (កម្លាំងឡាផ្លាស) លើខ្សែចម្លងមានចរន្តក្នុងដែនម៉ាញេទិច៖ $F = B \\cdot I \\cdot L$ ។
- យល់ពីគោលការណ៍ដំណើរការ **ម៉ូទ័រអគ្គិសនី DC** និងតួនាទី **កូមុយតាទ័រ (Split-ring Commutator)** ។

## ២. រូបមន្ត និងក្បួនកំណត់ទិស (Core Rules)
1. **រូបមន្តកម្លាំងម៉ាញេទិច (ពេលខ្សែចម្លងកែងនឹងដែនម៉ាញេទិច $\\vec{B} \\perp \\vec{I}$):**
   $$F = B \\cdot I \\cdot L$$
   - $F$: កម្លាំង ($\\text{N}$), $B$: អាំងឌុចស្យុងម៉ាញេទិច (តេស្លា $\\text{T}$), $I$: ចរន្ត ($\\text{A}$), $L$: ប្រវែងខ្សែក្នុងដែន ($\\text{m}$)។
   - បើខ្សែចម្លងដាក់ **ស្រប** នឹងខ្សែដែនម៉ាញេទិច ($0^\\circ$) នោះ **$F = 0$**!
2. **វិធានដៃឆ្វេង Fleming (ម៉ូទ័រ):** មេដៃ = ចលនា ($\\vec{F}$), ម្រាមចង្អុល = ដែន ($N \\to S$), ម្រាមកណ្តាល = ចរន្ត ($I$)។
3. **ម៉ូទ័រ DC:** បំប្លែង **ថាមពលអគ្គិសនី $\\rightarrow$ ថាមពលមេកានិច (រង្វិល)**; កូមុយតាទ័រ **ប្តូរទិសចរន្តរៀងរាល់កន្លះជុំ** ដើម្បីឱ្យរង្វិលបន្តទិសដៅតែមួយ!

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់
- **Basic:** ខ្សែប្រវែង $L = 0.5\\text{ m}$ មានចរន្ត $I = 4\\text{ A}$ កែងនឹងដែន $B = 0.2\\text{ T} \\implies F = 0.2 \\times 4 \\times 0.5 = 0.4\\text{ N}$។
- **Medium:** បើប្តូរទិសចរន្ត ឬឆ្លាស់ប៉ូលមេដែក ទិសកម្លាំង $\\vec{F}$ ប្តូរផ្ទុយវិញ; បើប្តូរ **ទាំងពីរព្រមគ្នា** ទិសកម្លាំងនៅដដែល!

## ៤. កំហុសឧស្សាហ៍ជួប
- **ប្រើ cm ជំនួសឱ្យ m ក្នុង $F = BIL$:** ត្រូវបម្លែងប្រវែង $L$ ជាម៉ែត្រ ($\\text{m}$) ជានិច្ច។`,
    body_en: `## Magnetic Force on Currents & DC Motors
$F = BIL$ when perpendicular (zero when parallel), Fleming's Left-Hand Motor Rule, and split-ring commutator half-turn reversal.`,
  },
  {
    id: "les-g9-phys-13",
    grade: 9,
    sort_order: 17,
    title_km: "អាំងឌុចស្យុងអេឡិចត្រូម៉ាញេទិច ឌីណាម៉ូ និងត្រង់ស្វូម៉ាទ័រ",
    title_en: "Electromagnetic Induction, Generators & Transformers",
    summary_km: "MoEYS Physics Ch. 4 L3 ៖ ច្បាប់ហ្វារ៉ាដេយ (បំប្លែងបម្រែបម្រួលភ្លុចម៉ាញេទិច) AC Generator និងរូបមន្តត្រង់ស្វូ U₂/U₁ = N₂/N₁",
    summary_en: "Faraday's induction law, AC dynamo/generators, and ideal step-up/step-down transformer turns & power equations",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-13" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 4 L3)
- យល់លក្ខខណ្ឌកើត **ចរន្តអាំងឌុយ (Induced Current)** ពេលដែនម៉ាញេទិចឆ្លងកាត់បូប៊ីន **ផ្លាស់ប្តូរ**។
- គណនាតង់ស្យុង និងចំនួនស្ពៀនៃ **ត្រង់ស្វូម៉ាទ័រ (Transformer)**។

## ២. ទ្រឹស្តី និងរូបមន្តស្នូល (Core Rules)
1. **អាំងឌុចស្យុងហ្វារ៉ាដេយ (Faraday's Law):** ចរន្តអាំងឌុយកើតឡើងតែពេលមាន **ចលនាឬបម្រែបម្រួលដែនម៉ាញេទិច** ឆ្លងកាត់សៀគ្វីបិទ (បើមេដែកឈប់ស្ងៀមក្នុងបូប៊ីន ចរន្ត = $0$!)។
2. **ម៉ាស៊ីនភ្លើង / ឌីណាម៉ូ (Generator):** បំប្លែង **ថាមពលមេកានិច $\\rightarrow$ អគ្គិសនី (AC ឆ្លាស់, 50 Hz នៅកម្ពុជា)**។
3. **ត្រង់ស្វូម៉ាទ័រល្អឥតខ្ចោះ (Ideal Transformer, ប្រើតែចរន្តឆ្លាស់ AC!):**
   $$\\frac{U_2}{U_1} = \\frac{N_2}{N_1}, \\quad U_1 I_1 = U_2 I_2$$
   - $N_2 > N_1 \\implies U_2 > U_1$: **ត្រង់ស្វូដំឡើងតង់ស្យុង (Step-Up)**
   - $N_2 < N_1 \\implies U_2 < U_1$: **ត្រង់ស្វូបន្ថយតង់ស្យុង (Step-Down)**។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់
- **Basic:** ត្រង់ស្វូបញ្ចូល $U_1 = 220\\text{ V}$, $N_1 = 1000$ ស្ពៀ, $N_2 = 100$ ស្ពៀ $\\implies U_2 = 220 \\times \\frac{100}{1000} = 22\\text{ V}$ (Step-Down)។
- **Medium:** បើបញ្ជូនថាមពល $P = 11\\text{ kW}$ តាមខ្សែតង់ស្យុងខ្ពស់ $22,000\\text{ V}$ ជំនួសឱ្យ $220\\text{ V}$ ចរន្តថយចុះ **១០០ ដង** ធ្វើឱ្យការបាត់បង់កម្តៅ $R I^2 t$ ថយចុះ **$100^2 = 10,000$ ដង**!

## ៤. កំហុសឧស្សាហ៍ជួប
- **ប្រើត្រង់ស្វូម៉ាទ័រជាមួយថ្មពិល DC ថេរ:** ❌ មិនដំណើរការទេ! ព្រោះ DC ថេរមិនបង្កើតបម្រែបម្រួលដែនម៉ាញេទិចទេ!`,
    body_en: `## Electromagnetic Induction & Transformers
Faraday's law requires changing magnetic flux (AC only for transformers: $U_2/U_1 = N_2/N_1$, $U_1 I_1 = U_2 I_2$, reducing $I^2R$ grid losses).`,
  },
  {
    id: "les-g9-phys-u4-exam",
    grade: 9,
    sort_order: 18,
    title_km: "វិញ្ញាសាជំពូកទី ៤ ៖ អេឡិចត្រូម៉ាញេទិច និងអាំងឌុចស្យុង",
    title_en: "Unit 4 Assessment: Electromagnetism & Transformers",
    summary_km: "វាយតម្លៃ MoEYS Ch. 4 ៖ សូលេណូអ៊ីត កម្លាំង F=BIL ម៉ូទ័រ DC ឌីណាម៉ូ និងការគណនាត្រង់ស្វូម៉ាទ័រ",
    summary_en: "Unit 4 checkpoint contrasting motors vs generators, Laplace force F=BIL, solenoid polarity, and transformer turns calculations",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-u4-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យជំពូកទី ៤
- **ម៉ូទ័រ DC** (អគ្គិសនី $\\to$ មេកានិច) vs **ឌីណាម៉ូ/ម៉ាស៊ីនភ្លើង** (មេកានិច $\\to$ អគ្គិសនី)។
- $F = B I L$ (កែង $\\to$ អតិបរមា, ស្រប $\\to 0$)។
- ត្រង់ស្វូម៉ាទ័រ $\\frac{U_2}{U_1} = \\frac{N_2}{N_1}$ ប្រើតែចរន្ត **AC** ប៉ុណ្ណោះ។`,
    body_en: `## Unit 4 Assessment Focus
Covers motor vs generator energy conversions, Laplace force, and high-voltage grid efficiency.`,
  },

  // ============================================================================
  // GRADE 9 PHYSICS — UNIT 5: LIGHT OPTICS & THIN LENSES (les-g9-phys-05 IN grade9.ts)
  // ============================================================================
  {
    id: "les-g9-phys-14",
    grade: 9,
    sort_order: 19,
    title_km: "ដំណាលត្រង់នៃពន្លឺ ស្រមោល និងកញ្ចក់រាប",
    title_en: "Rectilinear Propagation, Shadows & Plane Mirrors",
    summary_km: "MoEYS Physics Ch. 5 L1–2 ៖ ពន្លឺរត់ជាបន្ទាត់ត្រង់ក្នុងមជ្ឈដ្ឋានស្មើសាច់ ល្បឿន c = 3×10⁸ m/s សូរ្យគ្រាស-ចន្ទគ្រាស និងលក្ខណៈរូបភាពកញ្ចក់រាប",
    summary_en: "Rectilinear light propagation, umbra/penumbra eclipses, c = 3×10^8 m/s, and virtual upright equal-size plane mirror images",
    xp_reward: 38,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-14" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 5 L1–2)
- ពន្យល់ការកើតស្រមោលងងឹត (Umbra), ស្រមោលព្រាល (Penumbra), **សូរ្យគ្រាស** និង **ចន្ទគ្រាស**។
- បញ្ជាក់លក្ខណៈរូបភាពបង្កើតដោយ **កញ្ចក់រាប (Plane Mirror)**។

## ២. ទ្រឹស្តីស្នូល (Core Concepts)
1. **ដំណាលត្រង់នៃពន្លឺ:** ក្នុងមជ្ឈដ្ឋានថ្លាឯកសណ្ឋាន ពន្លឺរត់ជាបន្ទាត់ត្រង់ដោយល្បឿន $c = 3\\times 10^8\\text{ m/s}$ ($300,000\\text{ km/s}$) ក្នុងសុញ្ញាកាស។
2. **សូរ្យគ្រាស vs ចន្ទគ្រាស:**
   - **សូរ្យគ្រាស (Solar Eclipse):** ព្រះច័ន្ទនៅកណ្តាលបាំងពន្លឺថ្ងៃ (ព្រះអាទិត្យ – ព្រះច័ន្ទ – ផែនដី)។
   - **ចន្ទគ្រាស (Lunar Eclipse):** ផែនដីនៅកណ្តាលបោះស្រមោលលើព្រះច័ន្ទ (ព្រះអាទិត្យ – ផែនដី – ព្រះច័ន្ទ)។
3. **រូបភាពក្នុងកញ្ចក់រាប:**
   - **រូបភាពមិនពិត (Virtual Image)**, **ត្រង់ (Upright)**, **ទំហំស្មើវត្ថុ ($A'B' = AB$)**, និង **ឆ្លុះចម្ងាយស្មើគ្នា ($d' = d$)** តែឆ្លាស់ឆ្វេង-ស្តាំ (Lateral Inversion)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់
- **Basic:** អ្នកឈរចម្ងាយ $1.5\\text{ m}$ មុខកញ្ចក់រាប $\\implies$ ចម្ងាយរវាង **អ្នក និងរូបភាពរបស់អ្នក** គឺ $1.5 + 1.5 = 3.0\\text{ m}$!
- **Medium:** ដើរចូលទៅជិតកញ្ចក់រាប $0.4\\text{ m}$ នោះរូបភាពក៏រំកិលចូលជិត $0.4\\text{ m}$ ដែរ (ចម្ងាយរវាងវត្ថុ-រូបភាពថយចុះ $0.8\\text{ m}$)។

## ៤. កំហុសឧស្សាហ៍ជួប
- **ឆ្លើយចម្ងាយដល់កញ្ចក់ ($1.5\\text{ m}$) ពេលសួរចម្ងាយដល់រូបភាព ($3.0\\text{ m}$)!**`,
    body_en: `## Rectilinear Propagation & Plane Mirrors
Light travels straight at c = 3×10^8 m/s in vacuum, forming eclipses and plane mirror images (virtual, upright, equal size, symmetric distance).`,
  },
  {
    id: "les-g9-phys-15",
    grade: 9,
    sort_order: 21,
    title_km: "ឡង់ទីស្តើងប្រមូល-ពង្រីក និងរូបមន្តឡង់ទី (1/f = 1/p + 1/q)",
    title_en: "Thin Lenses: Ray Diagrams & Lens Formula",
    summary_km: "MoEYS Physics Ch. 5 L4 ៖ ឡង់ទីប្រមូល (ប៉ោង f>0) ទល់នឹងឡង់ទីពង្រីក (ផត f<0) កាំពិសេស ៣ កម្លាំងបំបែរ C = 1/f និងរូបមន្ត 1/f = 1/p + 1/q",
    summary_en: "Converging (f>0) vs diverging (f<0) lenses, 3 principal rays, optical power D = 1/f (diopters), and thin lens equation 1/f = 1/p + 1/q",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-15" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 5 L4)
- បែងចែក **ឡង់ទីប្រមូល (Converging/Convex, $f > 0$)** និង **ឡង់ទីពង្រីក (Diverging/Concave, $f < 0$)**។
- គណនាទីតាំងរូបភាព $q$ (ឬ $d_i$), ការពង្រីក $k$, និងកម្លាំងបំបែរ $C = \\frac{1}{f}$ (ដ្យូបទ្រី $\\delta$)។

## ២. កាំពិសេស ៣ និងរូបមន្តឡង់ទីស្តើង
1. **កាំរស្មីពិសេស ៣ នៃឡង់ទីប្រមូល៖**
   - (១) ស្របអ័ក្សមេ $\\rightarrow$ ងាកកាត់តាម **កំណុំរូបភាព ($F'$)**។
   - (២) កាត់តាម **ផ្ចិតអុបទិក ($O$)** $\\rightarrow$ រត់ត្រង់មិនងាកទិស។
   - (៣) កាត់តាមកំណុំវត្ថុ ($F$) $\\rightarrow$ ងាកចេញស្របអ័ក្សមេ។
2. **រូបមន្តឡង់ទីស្តើង (Thin Lens Formula) & កម្លាំងបំបែរ៖**
   $$\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{q}, \\quad m = \\frac{A'B'}{AB} = -\\frac{q}{p}, \\quad C = \\frac{1}{f\\text{ (m)}}$$
   - $q > 0$: **រូបភាពពិត (Real)** ត្រឡប់ក្រោម; $q < 0$: **រូបភាពមិនពិត (Virtual)** ត្រង់ (ដូចវ៉ែនតាពង្រីក $p < f$ ឬឡង់ទីពង្រីកទាំងអស់)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** ឡង់ទីប្រមូលមានចម្ងាយកំណុំ $f = 20\\text{ cm} = 0.2\\text{ m} \\implies$ កម្លាំងបំបែរ $C = \\frac{1}{0.2} = +5\\,\\delta$ (ដ្យូបទ្រី)។
- **Medium:** ដាក់វត្ថុនៅ $p = 30\\text{ cm}$ មុខឡង់ទី $f = 10\\text{ cm}$: $\\frac{1}{q} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30} \\implies q = +15\\text{ cm}$ (រូបភាពពិត បញ្ច្រាស តូចជាងវត្ថុ $1/2$)។
- **Advanced (Magnifier p < f):** ដាក់វត្ថុនៅ $p = 6\\text{ cm}$ មុខឡង់ទី $f = 10\\text{ cm}$: $\\frac{1}{q} = \\frac{1}{10} - \\frac{1}{6} = -\\frac{2}{30} \\implies q = -15\\text{ cm}$ (រូបភាពមិនពិត ត្រង់ ធំជាងវត្ថុ ២.៥ ដង)!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ប្រើ cm ក្នុងរូបមន្តកម្លាំងបំបែរ $C = 1/f$:** ❌ ត្រូវបម្លែង $f$ ពី $\\text{cm}$ ទៅ **ម៉ែត្រ ($\\text{m}$)** ជាមុនទើបបានខ្នាតដ្យូបទ្រី ($\\text{D}$ ឬ $\\delta$)!`,
    body_en: `## Thin Lenses & Optical Power
3 principal rays, thin-lens formula 1/f = 1/p + 1/q, magnification -q/p, optical power C = 1/f(m), and real vs virtual image regimes.`,
  },
  {
    id: "les-g9-phys-15-p1",
    grade: 9,
    sort_order: 22,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាឡង់ទី ចំណាំងផ្លាត និងកញ្ចក់រាប",
    title_en: "Practice: Snell's Law & Thin Lens Ray Drills",
    summary_km: "ហ្វឹកហាត់គណនា 1/f = 1/p + 1/q ករណី 2f, p<f (កែវពង្រីក), ឡង់ទីពង្រីក f<0 និងមុំងាក Snell's Law",
    summary_en: "Step-by-step calculations for lens image location, magnification, diverging negative focal length, and Snell's refraction",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-15-p1" },
    body_km: `## ១. ករណីសំខាន់ៗនៃឡង់ទីប្រមូល ($f > 0$)
- $p > 2f \\implies$ រូបភាពពិត, តូចជាងវត្ថុ, នៅចន្លោះ $f$ និង $2f$ (កាមេរ៉ា / ភ្នែក)។
- $p = 2f \\implies$ រូបភាពពិត, **ទំហំស្មើវត្ថុ ($q = 2f$)**។
- $f < p < 2f \\implies$ រូបភាពពិត, **ធំជាងវត្ថុ** ($q > 2f$, ម៉ាស៊ីនបញ្ចាំង Projector)។
- $p < f \\implies$ **រូបភាពមិនពិត, ត្រង់, ធំជាងវត្ថុ** ($q < 0$, កែវពង្រីក Magnifier)។`,
    body_en: `## Practice Drills: Optics & Thin Lenses
Categorizes converging lens regimes ($p > 2f, p = 2f, f < p < 2f, p < f$) and sign conventions.`,
  },
  {
    id: "les-g9-phys-u5-exam",
    grade: 9,
    sort_order: 23,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ រូបវិទ្យាប្រឡងឌីប្លូម",
    title_en: "Grade 9 Physics Brevet Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាធំបញ្ចប់ថ្នាក់ទី ៩ ៖ ម៉ូម៉ង់-ឃ្នាស់-ម៉ាស៊ីនងាយ អគ្គិសនីសៀគ្វី-kWh អេឡិចត្រូម៉ាញេទិច-ត្រង់ស្វូ និងអុបទិច-ឡង់ទី",
    summary_en: "Complete MoEYS Brevet Physics capstone integrating Moments, Simple Machines, Ohm's Law & Power, Electromagnetism, and Optics/Lenses",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-u5-exam" },
    body_km: `## ១. ផែនទីរំលឹកវិញ្ញាសាប្រឡងឌីប្លូម រូបវិទ្យា ថ្នាក់ទី ៩
1. **ម៉ូម៉ង់ & ម៉ាស៊ីនងាយ:** $M = F\\cdot d$, $F_1 d_1 = F_2 d_2$, ប្លង់ទេរ $FL = Ph$, រ៉ក $F = P/n$, $\\eta = W_{\\text{out}}/W_{\\text{in}}$។
2. **អគ្គិសនីឌីប្លូម:** $U = RI$, ស៊េរី-ខ្នែង, $P = UI = RI^2$, $W = Pt\\ (\\text{kWh})$។
3. **អេឡិចត្រូម៉ាញេទិច:** សូលេណូអ៊ីត, $F = BIL$, ម៉ូទ័រ vs ឌីណាម៉ូ, ត្រង់ស្វូ $U_2/U_1 = N_2/N_1$។
4. **អុបទិច:** $i = r$, $n_1 \\sin i_1 = n_2 \\sin i_2$, $\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{q}$, $C = \\frac{1}{f(\\text{m})}$។`,
    body_en: `## Grade 9 Physics Brevet Final Exam
National Diploma mastery synthesis across all 5 MoEYS Physics units.`,
  },

  // ============================================================================
  // GRADE 9 CHEMISTRY EXPANDED MASTERY ROADMAP (MOEYS TEXTBOOK + BREVET)
  // ============================================================================

  // Unit 1: Periodic Table & Mole Foundations (Ch.1 + Base 02)
  {
    id: "les-g9-chem-07",
    grade: 9,
    sort_order: 1,
    title_km: "តារាងខួបនៃធាតុគីមី ៖ ខួប និងក្រុម",
    title_en: "The Periodic Table: Periods, Groups & Valence Electrons",
    summary_km: "ការតម្រៀបធាតុតាមលេខអាតូម Z ខួប (១–៧) ក្រុម (IA–VIIIA) និងទំនាក់ទំនងរវាងអេឡិចត្រុងស្រទាប់ក្រៅនឹងទីតាំងធាតុ",
    summary_en: "Atomic number ordering Z, horizontal periods (electron shells), vertical groups (valence electrons), and metals vs. nonmetals",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-07" },
    body_km: `## ១. គំនិតស្នូល ៖ រចនាសម្ព័ន្ធតារាងខួបទំនើប
Dmitri Mendeleev បានបង្កើតតារាងខួបដំបូងតាមម៉ាសអាតូម ប៉ុន្តែតារាងខួបទំនើបតម្រៀបធាតុតាម **លេខអាតូម $Z$ (ចំនួនប្រូតុង) កើនឡើង** ពីឆ្វេងទៅស្តាំ។
- **ខួប (Periods 1–7)៖** ជួរដេកបង្ហាញពី **ចំនួនស្រទាប់អេឡិចត្រុង** របស់អាតូម (ឧ. ធាតុនៅខួបទី ៣ មាន ៣ ស្រទាប់ K, L, M)។
- **ក្រុម (Groups IA–VIIIA)៖** ជួរឈរសម្រាប់ធាតុគីមី ដែលធាតុក្នុងក្រុមតែមួយមាន **ចំនួនអេឡិចត្រុងស្រទាប់ក្រៅ (Valence electrons) ស្មើគ្នា** និងលក្ខណៈគីមីប្រហាក់ប្រហែលគ្នា!

## ២. ក្បួនកំណត់ទីតាំងធាតុពីទម្រង់អេឡិចត្រុង
- **លេខខួប** $= \\text{ចំនួនស្រទាប់អេឡិចត្រុង}$
- **លេខក្រុម (A)** $= \\text{ចំនួនអេឡិចត្រុងស្រទាប់ក្រៅបំផុត}$
- **ផ្នែកឆ្វេង/កណ្តាល៖** លោហៈ (Metals ងាយបាត់ $e^-$) | **ផ្នែកស្តាំ៖** អលោហៈ (Nonmetals ងាយចាប់/សហ $e^-$) | **ខ្សែបន្ទាត់ជណ្តើរ៖** ធាតុពាក់កណ្តាលលោហៈ ($\\text{B, Si, Ge}$)។

## ៣. ឧទាហរណ៍អនុវត្ត
ធាតុសូដ្យូម $^{23}_{11}\\text{Na}$ មានអេឡិចត្រុង ១១ តម្រៀបតាមស្រទាប់ $(2, 8, 1)$ ៖
- មាន ៣ ស្រទាប់ $\\implies$ នៅ **ខួបទី ៣**
- ស្រទាប់ក្រៅមាន ១ អេឡិចត្រុង $\\implies$ នៅ **ក្រុម IA** (លោហៈអាល់កាឡាំង)។

## ៤. កំហុសឧស្សាហ៍ជួប
- ច្រឡំ **ខួប (ជួរដេក)** ជាមួយ **ក្រុម (ជួរឈរ)** ៖ «ក្រុមឈរ ខួបដេក» ។`,
    body_en: `## 1. Modern Periodic Law
Elements are ordered by increasing atomic number $Z$.
- **Periods (rows 1–7):** Indicate the number of electron shells.
- **Main Groups (columns IA–VIIIA):** Equal valence electrons and similar chemical behavior.

## 2. Example ($Z = 11$, Na)
Electron configuration $(2, 8, 1)$ puts Sodium in **Period 3, Group IA** (alkali metal).`,
  },
  {
    id: "les-g9-chem-08",
    grade: 9,
    sort_order: 2,
    title_km: "លក្ខណៈធាតុតាមក្រុម (IA, VIIA, VIIIA)",
    title_en: "Periodic Group Trends: Alkali Metals, Halogens & Noble Gases",
    summary_km: "លោហៈអាល់កាឡាំងក្រុម IA (Li, Na, K) ហាឡូសែនក្រុម VIIA (F, Cl, Br, I) ឧស្ម័នកម្រ VIIIA (He, Ne, Ar) និងនិន្នាការសកម្មភាព",
    summary_en: "Reactivity trends down Group IA (alkali metals) vs Group VIIA (halogens) and the octet stability of Group VIIIA noble gases",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-08" },
    body_km: `## ១. ក្រុមសំខាន់ៗទាំង ៣ ក្នុង MoEYS ថ្នាក់ទី ៩
1. **ក្រុម IA — លោហៈអាល់កាឡាំង ($\\text{Li, Na, K}$)៖**
   - មានអេឡិចត្រុងវ៉ាឡង់ ១ ងាយបោះបង់បង្កើតកាចុង $+1$ ($\\text{Na}^+, \\text{K}^+$)។
   - ទន់ កាត់នឹងកាំបិតបាន ប្រតិកម្មខ្លាំងជាមួយទឹក ($\\text{2K} + 2\\text{H}_2\\text{O} \\to 2\\text{KOH} + \\text{H}_2\\uparrow$) ហើយ **សកម្មភាពកើនពីលើចុះក្រោម** ($\\text{Li} < \\text{Na} < \\text{K}$)!
2. **ក្រុម VIIA — ហាឡូសែន ($\\text{F}_2, \\text{Cl}_2, \\text{Br}_2, \\text{I}_2$)៖**
   - មានអេឡិចត្រុងវ៉ាឡង់ ៧ ងាយចាប់ ១ អេឡិចត្រុងបង្កើតអានីយ៉ុង $-1$ ($\\text{Cl}^-, \\text{Br}^-$) និងប្រើ $\\text{Cl}_2$ សម្លាប់មេរោគទឹកស្អាត។
   - **សកម្មភាពថយចុះពីលើចុះក្រោម** ($\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$)។
3. **ក្រុម VIIIA — ឧស្ម័នកម្រ ($\\text{He, Ne, Ar}$)៖**
   - ស្រទាប់ក្រៅពេញ (2 សម្រាប់ He និង 8 សម្រាប់ Ne, Ar) **អសកម្មគីមីខ្លាំង** ប្រើក្នុងប៉េងប៉ោង (He) និងអំពូលភ្លើង (Ne, Ar)។

## ២. និន្នាការឆ្លងខួប (ពីឆ្វេងទៅស្តាំ)
ឆ្លងកាត់ក្នុងខួបតែមួយពីឆ្វេងទៅស្តាំ៖ **លក្ខណៈលោហៈថយចុះ** និង **លក្ខណៈអលោហៈកើនឡើង**!

## ៣. ឧទាហរណ៍ប្រតិកម្មជំនួសហាឡូសែន
$\\text{Cl}_2 + 2\\text{NaBr} \\rightarrow 2\\text{NaCl} + \\text{Br}_2$ (ដោយ $\\text{Cl}_2$ សកម្មជាង $\\text{Br}_2$)។

## ៤. កំហុសឧស្សាហ៍ជួប
- ទន្ទេញទិសដៅខុស៖ លោហៈ **IA សកម្មកើនចុះក្រោម** ($\\text{K} > \\text{Na}$) ចំណែកអលោហៈ **VIIA សកម្មថយចុះក្រោម** ($\\text{F} > \\text{Cl}$)!`,
    body_en: `## 1. Key MoEYS Periodic Families
- **Group IA (Alkali Metals):** 1 valence $e^-$, reactive with water, reactivity **increases** down the group ($Li < Na < K$).
- **Group VIIA (Halogens):** 7 valence $e^-$, form $X^-$ anions, reactivity **decreases** down ($F_2 > Cl_2 > Br_2 > I_2$).
- **Group VIIIA (Noble Gases):** Full valence shell (octet/duplet), chemically inert.`,
  },
  {
    id: "les-g9-chem-u1-exam",
    grade: 9,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ តារាងខួប និងការគណនាម៉ូល",
    title_en: "Unit 1 Assessment: Periodic Table & Mole Foundations",
    summary_km: "សំយោគមេរៀនជំពូកទី ១ ៖ ទីតាំងធាតុក្នុងតារាងខួប និន្នាការក្រុម IA-VIIA-VIIIA និងរូបមន្តម៉ូល n = m/M = V/22.4",
    summary_en: "Chapter 1 assessment synthesizing electron-shell group placement, periodic trends, and quantitative mole conversions",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-u1-exam" },
    body_km: `## ១. សង្ខេបរូបមន្តស្នូលជំពូកទី ១
1. **ទីតាំងធាតុ៖** ស្រទាប់អេឡិចត្រុង = ខួប | អេឡិចត្រុងវ៉ាឡង់ = ក្រុម A។
2. **ក្រុម IA** បង្កើតអ៊ីយ៉ុង $+1$ និង **ក្រុម VIIA** បង្កើតអ៊ីយ៉ុង $-1$។
3. **ទំនាក់ទំនងម៉ូលស្តង់ដារ៖**
   $$n = \\frac{m}{M} = \\frac{V_{\\text{STP}}}{22.4} = \\frac{N}{6.022 \\times 10^{23}}$$

## ២. លំហាត់គំរូប្រឡងជំពូក
ធាតុ X មានអេឡិចត្រុង $(2, 8, 2)$ និងម៉ាសអាតូម $24\\text{ g/mol}$ ($\\text{Mg}$)៖
- ទីតាំង៖ **ខួបទី ៣, ក្រុម IIA** (លោហៈដីអាល់កាឡាំង)។
- បើមាន $m = 6\\text{ g}$៖ $n = 6 / 24 = 0.25\\text{ mol}$, ផ្ទុក $0.25 \\times 6.022 \\times 10^{23} = 1.5055 \\times 10^{23}$ អាតូម!`,
    body_en: `## Unit 1 Checkpoint
Tests Periodic Table period/group inference alongside mass, STP gas volume ($22.4\\text{ L/mol}$), and Avogadro particle count calculations.`,
  },

  // Unit 2: Carbon, Oxygen, Hydrogen & Solutions (MoEYS Ch.2 + Base 06)
  {
    id: "les-g9-chem-09",
    grade: 9,
    sort_order: 5,
    title_km: "កាបូន អាល់ឡូត្រូប និងកាបូនឌីអុកស៊ីត (C, CO₂)",
    title_en: "Carbon Allotropes, CO & Carbon Dioxide (CO₂)",
    summary_km: "ទម្រង់អាល់ឡូត្រូបកាបូន (ពេជ្រ ក្រាភីត ធ្យូង) លក្ខណៈរេដុករនៃកាបូន កាបូនម៉ូណូអុកស៊ីត (CO) និងការធ្វើតេស្ត CO₂ នឹងទឹកកំបោរថ្លា",
    summary_en: "Diamond vs. graphite bonding, charcoal adsorption, toxic CO vs. greenhouse CO₂, and the Ca(OH)₂ limewater test",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-09" },
    body_km: `## ១. អាល់ឡូត្រូបនៃកាបូន (Allotropes of Carbon)
- **ពេជ្រ (Diamond)៖** កាបូននីមួយៗភ្ជាប់ដោយចំណងកូវ៉ាឡង់ ៤ ទិសជារចនាសម្ព័ន្ធតេត្រាអែត — រឹងបំផុតលើលោក មិនចម្លងអគ្គិសនី។
- **ក្រាភីត (Graphite — បណ្តូលខ្មៅដៃ)៖** រៀបជាស្រទាប់ឆកោណរាបរអិលលើគ្នា មានអេឡិចត្រុងសេរី — ទន់ និង **ចម្លងអគ្គិសនីបាន**!
- **ធ្យូងឈើ / ធ្យូងសកម្ម (Charcoal)៖** ផ្ទៃរន្ធតូចៗច្រើន ស្រូបក្លិន ពណ៌ និងឧស្ម័នពុលបានល្អ (ប្រើក្នុងតម្រងទឹក)។

## ២. លក្ខណៈគីមីកាបូន និងកាបូនអុកស៊ីត
1. **ចំហេះកាបូន៖** $\\text{C} + \\text{O}_2 \\xrightarrow{\\Delta} \\text{CO}_2$ (លើស $\\text{O}_2$) | $2\\text{C} + \\text{O}_2 \\to 2\\text{CO}$ (ខ្វះ $\\text{O}_2$ → **ពុលខ្លាំង!**)
2. **តេស្តសម្គាល់ឧស្ម័ន $\\text{CO}_2$ ដោយទឹកកំបោរថ្លា ($\\text{Ca(OH)}_2$)៖**
   $$\\text{CO}_2 + \\text{Ca(OH)}_2 \\rightarrow \\text{CaCO}_3 \\downarrow\\text{ (កករសល្អក់)} + \\text{H}_2\\text{O}$$
   *(បើបញ្ចូល $\\text{CO}_2$ លើសបន្ថែមទៀត កកររលាយវិញបង្កើត $\\text{Ca(HCO}_3)_2$ ថ្លា!)*

## ៣. ឧទាហរណ៍ឧស្ម័នកែវទឹកក្នុងជីវភាព
ការដុតធ្យូងក្នុងបន្ទប់បិទជិតបណ្តាលឱ្យខ្វះ $\\text{O}_2$ កើតឧស្ម័នពុល $\\text{CO}$ ដែលភ្ជាប់នឹងអេម៉ូក្លូប៊ីនក្នុងឈាម រារាំងការដឹកនាំអុកស៊ីសែន!

## ៤. កំហុសឧស្សាហ៍ជួប
- ច្រឡំ **ពេជ្រ** និង **ក្រាភីត** ជាធាតុគីមីខុសគ្នា៖ ទាំងពីរសុទ្ធតែជា **អាតូមកាបូនសុទ្ធ ($\\text{C}$)** ខុសគ្នាត្រឹមរបៀបតម្រៀបអាតូម។`,
    body_en: `## 1. Diamond vs. Graphite
Both are pure carbon allotropes: **diamond** has a rigid 3D tetrahedral network (hardest, insulator); **graphite** has layered hexagonal sheets with delocalized electrons (soft, conducts electricity).

## 2. CO vs. CO₂
Incomplete combustion yields toxic **CO**; complete combustion gives **CO₂**, detected by turning clear limewater $\\text{Ca(OH)}_2$ milky white ($\\text{CaCO}_3\\downarrow$).`,
  },
  {
    id: "les-g9-chem-10",
    grade: 9,
    sort_order: 6,
    title_km: "អុកស៊ីសែន អ៊ីដ្រូសែន និងអ៊ីដ្រូកាប៊ួ (O₂, H₂, CH₄)",
    title_en: "Oxygen, Hydrogen Gas Preparation & Hydrocarbons",
    summary_km: "ការផលិតនិងធ្វើតេស្ត O₂ (ចំហេះភ្លើង) និង H₂ (សំឡេងផុស pop) អ៊ីដ្រូកាប៊ួមេតាន CH₄ និងចំហេះឥន្ធនៈ",
    summary_en: "Laboratory prep & splint tests for O₂ and H₂, alkanes/hydrocarbons combustion (CH₄ + 2O₂ → CO₂ + 2H₂O), and gas collection",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-10" },
    body_km: `## ១. ឧស្ម័នអុកស៊ីសែន ($\\text{O}_2, M = 32\\text{ g/mol}$)
- **ផលិតក្នុងមន្ទីរពិសោធន៍៖** ដុតបំបែក $\\text{KMnO}_4$ ឬ $\\text{KClO}_3$ (មានកាតាលីករ $\\text{MnO}_2$) ឬបំបែក $\\text{H}_2\\text{O}_2$៖
  $$2\\text{H}_2\\text{O}_2 \\xrightarrow{\\text{MnO}_2} 2\\text{H}_2\\text{O} + \\text{O}_2\\uparrow$$
- **តេស្តសម្គាល់៖** ដាក់ធូបមានរងើកភ្លើងចូល → **ឆេះបញ្ឆេះភ្លើងឡើងវិញភ្លឺ**! ធ្ងន់ជាងខ្យល់ ($32 > 29$) ត្រងដោយដាក់មាត់កែវឡើងលើ។

## ២. ឧស្ម័នអ៊ីដ្រូសែន ($\\text{H}_2, M = 2\\text{ g/mol}$) និងអ៊ីដ្រូកាប៊ួ
- **ផលិតក្នុងមន្ទីរពិសោធន៍៖** $\\text{Zn} + 2\\text{HCl} \\to \\text{ZnCl}_2 + \\text{H}_2\\uparrow$ (ឬអគ្គិសនីវិភាគទឹក $2\\text{H}_2\\text{O} \\to 2\\text{H}_2 + \\text{O}_2$)។
- **តេស្តសម្គាល់៖** ដាក់ឈើគូសឆេះនៅមាត់បំពង់សាក → ផ្ទុះស្រាលជាសំឡេង **«ផុស!» (Pop)** បង្កើតចំហាយទឹក។ ស្រាលបំផុត ($2 < 29$) ត្រងដោយ **ផ្កាប់មាត់កែវចុះក្រោម**!
- **អ៊ីដ្រូកាប៊ួមូលដ្ឋាន (មេតាន $\\text{CH}_4$, ប្រូប៉ាន $\\text{C}_3\\text{H}_8$)៖** ឆេះសព្វផ្តល់ $\\text{CO}_2$ និង $\\text{H}_2\\text{O}$៖
  $$\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$$

## ៣. កំហុសឧស្សាហ៍ជួប
- ច្រឡំរបៀបត្រងឧស្ម័ន៖ $\\text{H}_2$ និង $\\text{CH}_4$ **ស្រាលជាងខ្យល់** ត្រូវផ្កាប់បំពង់កែវ; $\\text{O}_2$ និង $\\text{CO}_2$ **ធ្ងន់ជាងខ្យល់** ត្រូវដាក់ងើយឡើងលើ!`,
    body_en: `## 1. Lab Gas Preparation & Tests
- **Oxygen ($O_2, M=32$):** From $H_2O_2 / KClO_3$; relights a **glowing splint**.
- **Hydrogen ($H_2, M=2$):** From $Zn + 2HCl$; gives a squeaky **pop** with a burning splint; collected upside-down because it is lighter than air.

## 2. Hydrocarbon Combustion
Methane (natural/biogas) burns cleanly: $CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O$.`,
  },
  {
    id: "les-g9-chem-u2-exam",
    grade: 9,
    sort_order: 8,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ អរីយធាតុ C-O-H និងកំហាប់សូលុយស្យុង",
    title_en: "Unit 2 Assessment: Carbon-Oxygen-Hydrogen & Solutions",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ២ ៖ តេស្តឧស្ម័ន O₂-H₂-CO₂ ចំហេះអ៊ីដ្រូកាប៊ួ កំហាប់ C = n/V និងច្បាប់ពង្រាវ C₁V₁ = C₂V₂",
    summary_en: "Chapter 2 exam combining gas test identification, hydrocarbon combustion stoichiometry, and solution dilution calculations",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-u2-exam" },
    body_km: `## ១. ផែនទីសង្ខេបជំពូកទី ២
- **តេស្តឧស្ម័ន៖** $\\text{O}_2$ (ឆេះភ្លើងធូប) | $\\text{H}_2$ (ផ្ទុះ pop) | $\\text{CO}_2$ (ល្អក់ទឹកកំបោរថ្លា $\\text{CaCO}_3\\downarrow$)។
- **កំហាប់សូលុយស្យុង៖** $C = \\frac{n}{V(\\text{L})}$, ម៉ាសរលាយ $m = C \\cdot M \\cdot V$។
- **ច្បាប់ពង្រាវ៖** $C_1 V_1 = C_2 V_2 \\implies V_{\\text{ទឹកថែម}} = V_2 - V_1$។

## ២. លំហាត់គំរូសំយោគ
ដុតមេតាន $\\text{CH}_4$ ចំនួន $8\\text{ g}$ ($0.5\\text{ mol}$) ឱ្យឆេះសព្វ ផ្តល់ឧស្ម័ន $\\text{CO}_2$ ចំនួន $0.5\\text{ mol}$។ បើបង្ហូរ $\\text{CO}_2$ នេះចូលទឹកកំបោរថ្លា $\\text{Ca(OH)}_2$ គ្រប់គ្រាន់ បង្កើតកករ $\\text{CaCO}_3$ ($M=100$) បានម៉ាស $0.5 \\times 100 = 50\\text{ g}$!`,
    body_en: `## Unit 2 Synthesis
Integrates gas identification tests ($O_2, H_2, CO_2$), combustion stoichiometry, and molarity/dilution conservation ($C_1 V_1 = C_2 V_2$).`,
  },

  // Unit 3: Oxides, Acids, Bases & Salts (MoEYS Ch.3 + Base 01, 04 + Practice + Exam)
  {
    id: "les-g9-chem-11",
    grade: 9,
    sort_order: 9,
    title_km: "អុកស៊ីត ៖ អុកស៊ីតបាស អុកស៊ីតអាស៊ីត និងអុកស៊ីតអំផូទែ",
    title_en: "Oxides: Basic, Acidic, Amphoteric & Neutral Classification",
    summary_km: "ការចាត់ថ្នាក់អុកស៊ីតទាំង ៤ ប្រភេទ ប្រតិកម្មអុកស៊ីតជាមួយទឹក អាស៊ីត បាស និងការកើតភ្លៀងអាស៊ីត SO₂/NO₂",
    summary_en: "Classifying metal vs. nonmetal oxides, amphoteric Al₂O₃/ZnO, water hydration to bases or acids, and acid rain chemistry",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-11" },
    body_km: `## ១. ចំណាត់ថ្នាក់អុកស៊ីតទាំង ៤ ប្រភេទ (MoEYS Ch.3 L1)
**អុកស៊ីត** ជាសមាសធាតុផ្សំដោយធាតុ ២ ដែលមួយជាអុកស៊ីសែន (ដូចជា $\\text{M}_x\\text{O}_y$)៖
1. **អុកស៊ីតបាស (Basic Oxides — អុកស៊ីតលោហៈ)៖** $\\text{Na}_2\\text{O}, \\text{K}_2\\text{O}, \\text{CaO}, \\text{CuO}, \\text{Fe}_2\\text{O}_3$។
   - អុកស៊ីតលោហៈសកម្មរលាយក្នុងទឹកបង្កើត **បាស**៖ $\\text{CaO} + \\text{H}_2\\text{O} \\to \\text{Ca(OH)}_2$
   - គ្រប់អុកស៊ីតបាសប្រតិកម្មជាមួយអាស៊ីតបង្កើត **អំបិល + ទឹក**៖ $\\text{CuO} + 2\\text{HCl} \\to \\text{CuCl}_2 + \\text{H}_2\\text{O}$
2. **អុកស៊ីតអាស៊ីត (Acidic Oxides — អុកស៊ីតអលោហៈ)៖** $\\text{CO}_2, \\text{SO}_2, \\text{SO}_3, \\text{P}_2\\text{O}_5$។
   - រលាយក្នុងទឹកបង្កើត **អាស៊ីត**៖ $\\text{SO}_3 + \\text{H}_2\\text{O} \\to \\text{H}_2\\text{SO}_4$ (មូលហេតុ **ភ្លៀងអាស៊ីត**!)
   - ប្រតិកម្មជាមួយបាសបង្កើត **អំបិល + ទឹក**៖ $\\text{CO}_2 + 2\\text{NaOH} \\to \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O}$
3. **អុកស៊ីតអំផូទែ (Amphoteric Oxides)៖** ប្រតិកម្មជាមួយ **ទាំងអាស៊ីត ទាំងបាស** ដូចជា $\\mathbf{Al_2O_3}$ និង $\\mathbf{ZnO}$។
4. **អុកស៊ីតអព្យាក្រឹត (Neutral Oxides)៖** មិនបង្កើតអំបិលជាមួយអាស៊ីត/បាស ដូចជា $\\mathbf{CO}, \\mathbf{NO}$។

## ២. កំហុសឧស្សាហ៍ជួប
- គិតថា $\\text{CuO}$ និង $\\text{Fe}_2\\text{O}_3$ រលាយក្នុងទឹកបង្កើតបាស៖ អត់ទេ! មានតែអុកស៊ីតលោហៈអាល់កាឡាំង/ដី ($\\text{Na}_2\\text{O, K}_2\\text{O, CaO, BaO}$) ប៉ុណ្ណោះដែលរលាយក្នុងទឹកបង្កើតបាស!`,
    body_en: `## 1. Four Classes of Oxides
- **Basic (metal oxides like CaO, CuO):** React with acids → salt + water. Reactive ones hydrate to bases.
- **Acidic (nonmetal oxides like CO₂, SO₂, SO₃):** React with bases → salt + water; hydrate to acids.
- **Amphoteric ($Al_2O_3, ZnO$):** React with both strong acids and strong bases.
- **Neutral ($CO, NO$):** Form neither acids nor bases.`,
  },
  {
    id: "les-g9-chem-12",
    grade: 9,
    sort_order: 11,
    title_km: "លក្ខណៈគីមីនៃអាស៊ីត និងបាស (HCl, H₂SO₄, NaOH, Ca(OH)₂)",
    title_en: "Chemical Properties of Common Acids & Bases",
    summary_km: "អាស៊ីតខ្លាំង-ខ្សោយ (HCl, H₂SO₄, CH₃COOH) បាសរលាយ-មិនរលាយ (NaOH, Cu(OH)₂) និងវិធានសុវត្ថិភាពពង្រាវ H₂SO₄ ខាប់",
    summary_en: "Strong vs. weak acids, soluble alkalis vs. insoluble hydroxides (thermal decomposition of Cu(OH)₂), and safe H₂SO₄ acid dilution",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-12" },
    body_km: `## ១. លក្ខណៈគីមីសំខាន់ៗនៃអាស៊ីត ($\\text{HCl}, \\text{H}_2\\text{SO}_4$)
1. ប្តូរពណ៌លីតមុសខៀវ → **ក្រហម**។
2. ប្រតិកម្មជាមួយ **លោហៈសកម្ម ($>$H)** → អំបិល + $\\text{H}_2\\uparrow$។
3. ប្រតិកម្មជាមួយ **បាស ឬអុកស៊ីតបាស** → អំបិល + ទឹក។
4. ប្រតិកម្មជាមួយ **អំបិលកាបូណាត ($\\text{CaCO}_3$)** → អំបិល + $\\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$ (មានពពុះហុយ)។

## ២. បាសរលាយ (Alkalis) ទល់នឹង បាសមិនរលាយ
- **បាសរលាយ ($\\text{NaOH, KOH, Ba(OH)}_2, \\text{Ca(OH)}_2$)៖** ប្តូរលីតមុសក្រហម → ខៀវ, ហ្វេណុលហ្វតាលេអ៊ីន → ផ្កាឈូក, ប្រតិកម្មជាមួយអុកស៊ីតអាស៊ីត ($\\text{CO}_2$) និងអាស៊ីត។
- **បាសមិនរលាយ ($\\text{Cu(OH)}_2, \\text{Fe(OH)}_3$)៖** មិនប្តូរពណ៌លីតមុសទេ ប៉ុន្តែរលាយក្នុងអាស៊ីត និង **បំបែកពេលដុតកម្តៅ**៖
  $$\\text{Cu(OH)}_2\\text{ (កករខៀវ)} \\xrightarrow{\\Delta} \\text{CuO}\\text{ (ខ្មៅ)} + \\text{H}_2\\text{O}$$

## ៣. វិធានសុវត្ថិភាពមន្ទីរពិសោធន៍ ៖ ពង្រាវ $\\text{H}_2\\text{SO}_4$ ខាប់
**«ចាក់អាស៊ីតតិចៗចូលទឹក មិនមែនចាក់ទឹកចូលអាស៊ីតខាប់ទេ!»** ព្រោះ $\\text{H}_2\\text{SO}_4$ បញ្ចេញកម្តៅខ្លាំងពេលប៉ះទឹក បើចាក់ទឹកចូល ទឹកនឹងពុះខ្ទាតអាស៊ីតរលាកមុខ។`,
    body_en: `## 1. Acids vs. Bases
- Acids liberate $CO_2$ from carbonates ($CaCO_3 + 2HCl \\rightarrow CaCl_2 + H_2O + CO_2$).
- Insoluble bases like $Cu(OH)_2$ decompose upon heating into oxide + water ($CuO + H_2O$).

## 2. Critical Lab Safety
Always pour **acid slowly into water** while stirring—never water into concentrated $H_2SO_4$!`,
  },
  {
    id: "les-g9-chem-01-p1",
    grade: 9,
    sort_order: 13,
    title_km: "លំហាត់អនុវត្ត ៖ ស្តូយ៉ូម៉ែត្រី អាស៊ីត-បាស-អំបិល",
    title_en: "Practice: Acid-Base Neutralization & Salt Yield Drills",
    summary_km: "លំហាត់គណនាម៉ាសកករ មាឌអាស៊ីត-បាសក្នុងប្រតិកម្មបន្សាប អត្រាកម្ម C₁V₁ = C₂V₂ និងរូបមន្តសារធាតុលើស",
    summary_en: "Quantitative neutralization stoichiometry, precipitate mass yields, titration equivalence, and limiting-reactant analysis",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "practice",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-01-p1" },
    body_km: `## ១. ជំហាន ៤ ដោះស្រាយលំហាត់ស្តូយ៉ូម៉ែត្រីឌីប្លូម
1. **សរសេរ និងថ្លឹងសមីការគីមី** ឱ្យត្រឹមត្រូវបំផុត (ពិនិត្យមេគុណ $1:1$ ឬ $1:2$)។
2. **គណនាចំនួនម៉ូលធាតុស្គាល់** ដោយប្រើ $n = m/M$, $n = C \\cdot V(\\text{L})$ ឬ $n = V_{\\text{STP}}/22.4$។
3. **ប្រៀបធៀបសមាមាត្រ $n/\\text{មេគុណ}$** (បើឱ្យបរិមាណប្រតិករទាំង ២ → គណនាតាម **ធាតុអស់មុន / Limiting Reagent**!)។
4. **គណនាសំណួរសួរ** (ម៉ាសកករ, មាឌឧស្ម័ន, ឬកំហាប់សូលុយស្យុង)។`,
    body_en: `## 4-Step Stoichiometry Workflow
Balance equation → compute moles → identify limiting reagent ($n/\\text{coeff}$) → convert product moles to mass, gas volume, or molarity.`,
  },
  {
    id: "les-g9-chem-u3-exam",
    grade: 9,
    sort_order: 14,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ អុកស៊ីត អាស៊ីត បាស និងអំបិល",
    title_en: "Unit 3 Assessment: Oxides, Acids, Bases & Salts (Brevet)",
    summary_km: "វិញ្ញាសាជំពូកធំបំផុតក្នុងថ្នាក់ទី ៩ ៖ អុកស៊ីត ៤ ប្រភេទ pH ចង្អុលពណ៌ ប្រតិកម្មបង្កើតអំបិល និងអត្រាកម្ម",
    summary_en: "Comprehensive Unit 3 Brevet exam covering oxide classification, pH indicators, salt precipitation/neutralization, and titration",
    xp_reward: 55,
    estimated_minutes: 28,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-u3-exam" },
    body_km: `## ១. ប្រភេទប្រតិកម្មស្នូលជំពូកទី ៣
- **អុកស៊ីតបាស** + អាស៊ីត → អំបិល + ទឹក
- **អុកស៊ីតអាស៊ីត** + បាស → អំបិល + ទឹក
- **អាស៊ីត** + **បាស** → អំបិល + ទឹក (ប្រតិកម្មបន្សាប $\\Delta T > 0$)
- **សម្គាល់អ៊ីយ៉ុងស៊ុលផាត $\\text{SO}_4^{2-}$៖** ប្រើ $\\text{BaCl}_2$ កើតកករស **$\\text{BaSO}_4$** មិនរលាយក្នុងអាស៊ីត!
- **សម្គាល់អ៊ីយ៉ុងក្លរួ $\\text{Cl}^-$៖** ប្រើ $\\text{AgNO}_3$ កើតកករស **$\\text{AgCl}$**!`,
    body_en: `## Unit 3 Assessment Synthesis
Covers acidic/basic/amphoteric oxides, pH & indicator transitions, qualitative ion tests ($BaSO_4, AgCl$), and quantitative titration.`,
  },

  // Unit 4: Metals, Redox & Brevet Capstone
  {
    id: "les-g9-chem-03-p1",
    grade: 9,
    sort_order: 17,
    title_km: "លំហាត់អនុវត្ត ៖ ប្រតិកម្មលោហៈ និងស្តូយ៉ូម៉ែត្រីឧស្ម័ន H₂",
    title_en: "Practice: Metal Reactivity & H₂ Gas Stoichiometry Drills",
    summary_km: "លំហាត់លោហៈល្បាយក្នុងអាស៊ីត (ឧ. Cu-Zn ក្នុង HCl) ការកើនម៉ាសបន្ទះលោហៈក្នុងអំបិល និងការថ្លឹងរេដុក",
    summary_en: "Practice drills for metal-alloy acid mixtures (only metals above H react), electrode mass change in Fe+CuSO₄, and redox stoichiometry",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "practice",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-03-p1" },
    body_km: `## ១. លំហាត់ល្បាយលោហៈគំរូប្រឡងឌីប្លូម (Al/Zn + Cu ក្នុង HCl)
ពេលដាក់ល្បាយម្សៅ **$\\text{Zn} + \\text{Cu}$** ចូលក្នុងសូលុយស្យុង $\\text{HCl}$ លើស៖
- **$\\text{Zn}$ ប្រតិកម្មរលាយអស់** បង្កើតឧស្ម័ន $\\text{H}_2$៖ $\\text{Zn} + 2\\text{HCl} \\to \\text{ZnCl}_2 + \\text{H}_2\\uparrow$ ($n(\\text{Zn}) = n(\\text{H}_2)$)
- **$\\text{Cu}$ មិនប្រតិកម្មទេ** នៅសល់ជាអង្គធាតុរឹងមិនរលាយ → ថ្លឹងម៉ាសសំណល់នោះបាន $m(\\text{Cu})$ ដោយផ្ទាល់!

## ២. ករណីកើនម៉ាសបន្ទះដែកក្នុង $\\text{CuSO}_4$
ដាក់បន្ទះដែក $\\text{Fe}$ ($M=56$) ក្នុង $\\text{CuSO}_4$៖ រៀងរាល់ $1\\text{ mol Fe}$ រលាយ (បាត់ $56\\text{ g}$) មាន $1\\text{ mol Cu}$ មកតោង ($+64\\text{ g}$) $\\implies \\Delta m_{\\text{កើន}} = (64 - 56) \\cdot n = 8n\\text{ (g)}$!`,
    body_en: `## Metal Reactivity Exam Strategies
1. In an alloy with Cu, Ag, or Au, dilute $HCl$ dissolves only metals **above H**—the insoluble solid left equals pure Cu/Ag/Au!
2. In $Fe + CuSO_4$, every mole of dissolved Fe ($56\\text{ g}$) deposits $1\\text{ mol Cu}$ ($64\\text{ g}$), yielding a net $+8\\text{ g/mol}$ gain.`,
  },
  {
    id: "les-g9-chem-u4-exam",
    grade: 9,
    sort_order: 18,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ គីមីវិទ្យាប្រឡងឌីប្លូម",
    title_en: "Grade 9 Chemistry Brevet Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាធំបញ្ចប់ថ្នាក់ទី ៩ ៖ តារាងខួប ម៉ូល-កំហាប់ C-O-H អុកស៊ីត-អាស៊ីត-បាស-អំបិល និងលោហៈ-រេដុក",
    summary_en: "Complete MoEYS Grade 9 Brevet Chemistry capstone synthesizing Periodic Table, Mole/Molarity, C-O-H, Oxides-Acids-Bases-Salts, and Metals-Redox",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-u4-exam" },
    body_km: `## ១. ផែនទីរំលឹកវិញ្ញាសាប្រឡងឌីប្លូម គីមីវិទ្យា ថ្នាក់ទី ៩
1. **តារាងខួប & ម៉ូល៖** ខួប = ស្រទាប់ $e^-$, ក្រុម = វ៉ាឡង់ $e^-$, $n = m/M = V_{\\text{STP}}/22.4$។
2. **កាបូន-អុកស៊ីសែន-អ៊ីដ្រូសែន & សូលុយស្យុង៖** តេស្ត $\\text{O}_2/\\text{H}_2/\\text{CO}_2$, $C = n/V$, $C_1 V_1 = C_2 V_2$។
3. **អុកស៊ីត-អាស៊ីត-បាស-អំបិល៖** pH 0–14, ចង្អុលពណ៌, អុកស៊ីត ៤ ប្រភេទ, អត្រាកម្ម។
4. **លោហៈ & រេដុក៖** ជួរសកម្មភាពលោហៈ (>H + អាស៊ីត), ប្រតិកម្មជំនួស និងអុកស៊ីត-រេដុក (OIL RIG)។`,
    body_en: `## Grade 9 Chemistry Brevet Final Exam
National Diploma mastery synthesis across all 4 MoEYS Grade 9 Chemistry units.`,
  },

  // ============================================================================
  // GRADE 9 BIOLOGY EXPANDED MASTERY ROADMAP (MOEYS CH.1–4 + GENETICS BREVET)
  // ============================================================================

  // Unit 1: Photosynthesis & Plant Respiration (MoEYS Ch.1)
  {
    id: "les-g9-bio-07",
    grade: 9,
    sort_order: 1,
    title_km: "រូបផ្គុំនៃស្លឹករុក្ខជាតិ ស្តូម៉ាត និងក្លរ៉ូប្លាស",
    title_en: "Leaf Anatomy, Stomata Guard Cells & Chloroplasts",
    summary_km: "អេពីឌែមលើ-ក្រោម ស្រទាប់ប៉ាលីសាត ស្រទាប់ស្ពោត កោសិកាឆ្មាំស្តូម៉ាត សរសៃនាំ (Xylem/Phloem) និងក្លរ៉ូប្លាស",
    summary_en: "Cross-sectional leaf layers (cuticle, palisade & spongy mesophyll), vascular xylem/phloem, stomata gas exchange, and chloroplasts",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-07" },
    body_km: `## ១. រចនាសម្ព័ន្ធខាងក្នុងនៃស្លឹករុក្ខជាតិ (MoEYS Ch.1 L1)
- **ស្រទាប់គុយទីគុល (Cuticle) និងអេពីឌែមលើ៖** ថ្លាការពារការហួតទឹក និងឱ្យពន្លឺឆ្លងកាត់ដល់កោសិកាខាងក្នុង។
- **ជាលិកាប៉ាលីសាត (Palisade Mesophyll)៖** កោសិកាឈររៀងជិតគ្នា ផ្ទុក **ក្លរ៉ូប្លាស (Chloroplasts)** ច្រើនបំផុត — ជាកន្លែងធ្វើរស្មីសំយោគស្នូល!
- **ជាលិកាស្ពោត (Spongy Mesophyll)៖** មានចន្លោះខ្យល់ធំសម្រាប់សាយភាយឧស្ម័ន $\\text{CO}_2$ និង $\\text{O}_2$ ។
- **សរសៃនាំ (Vascular Bundles)៖** **ស៊ីឡែម (Xylem)** ដឹកនាំទឹក និងអំបិលខនិជពីឫសឡើងលើ; **ផ្លូអែម (Phloem)** ដឹកនាំស្ករពីស្លឹកចុះក្រោម។

## ២. ស្តូម៉ាត (Stomata) និងកោសិកាឆ្មាំ
រន្ធតូចៗភាគច្រើននៅ **អេពីឌែមក្រោម** បើកបិទដោយ **កោសិកាឆ្មាំ (Guard Cells)** ៖ បើកនៅពេលថ្ងៃដើម្បីស្រូប $\\text{CO}_2$ និងបញ្ចេញ $\\text{O}_2$ និងចំហាយទឹក; បិទនៅពេលក្តៅខ្លាំង ឬយប់ដើម្បីសន្សំទឹក។

## ៣. កំហុសឧស្សាហ៍ជួប
- ច្រឡំ **ស៊ីឡែម** និង **ផ្លូអែម**៖ ស៊ីឡែមដឹក **ទឹក** ពីឫសឡើងលើ ចំណែកផ្លូអែមដឹក **អាហារ (ស្ករ)** ពីស្លឹកទៅគ្រប់ផ្នែក!`,
    body_en: `## 1. Leaf Cross-Section
- **Cuticle & Epidermis:** Transparent waterproof barrier.
- **Palisade Mesophyll:** Tightly packed chloroplast-rich cells performing maximum photosynthesis.
- **Spongy Mesophyll & Stomata:** Air spaces and guard-cell pores (mainly lower epidermis) for $CO_2/O_2$ exchange.
- **Xylem vs. Phloem:** Xylem transports water up; phloem distributes synthesized sugars.`,
  },
  {
    id: "les-g9-bio-08",
    grade: 9,
    sort_order: 2,
    title_km: "ដំណើររស្មីសំយោគ និងកត្តាជះឥទ្ធិពល",
    title_en: "Photosynthesis Process, Starch Test & Limiting Factors",
    summary_km: "សមីការរស្មីសំយោគ 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ ក្លរ៉ូភីល ការធ្វើតេស្តម្សៅអាមីដុងដោយអ៊ីយ៉ូត និងកត្តាពន្លឺ-សីតុណ្ហភាព",
    summary_en: "Photosynthesis chemical equation, chlorophyll light absorption, boiling-alcohol iodine starch test, and light/CO₂/temperature rates",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-08" },
    body_km: `## ១. សមីការរស្មីសំយោគ (Photosynthesis — MoEYS Ch.1 L2)
រុក្ខជាតិបៃតងប្រើថាមពលពន្លឺ និង **ក្លរ៉ូភីល (Chlorophyll)** បំប្លែង $\\text{CO}_2$ និង $\\text{H}_2\\text{O}$ ទៅជា **គ្លុយកូស** និងបញ្ចេញ **អុកស៊ីសែន**៖
$$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{ពន្លឺព្រះអាទិត្យ, ក្លរ៉ូភីល}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\uparrow$$

## ២. កត្តាកំណត់ល្បឿន និងតេស្តសម្គាល់ម្សៅអាមីដុង
- **កត្តា ៣ សំខាន់៖** អាំងតង់ស៊ីតេពន្លឺ, កំហាប់ $\\text{CO}_2$, និងសីតុណ្ហភាព (អង់ស៊ីមធ្វើការល្អនៅ $25–35^\\circ\\text{C}$; លើស $45^\\circ\\text{C}$ អង់ស៊ីមខូចទម្រង់!)។
- **ពិសោធន៍តេស្តស្លឹក៖** ស្ងោរស្លឹកក្នុងទឹកពុះ (សម្លាប់កោសិកា) → ស្ងោរក្នុង **អាល់កុលក្តៅ** (ដកក្លរ៉ូភីល) → បន្តក់ទឹក **អ៊ីយ៉ូត (Iodine)** → ផ្នែកត្រូវពន្លឺប្រែជា **ខៀវចាស់/ខ្មៅ** (មានម្សៅអាមីដុង)!

## ៣. កំហុសឧស្សាហ៍ជួប
- យកថ្នាំអ៊ីយ៉ូតបន្តក់លើស្លឹកស្រស់ដោយផ្ទាល់៖ ត្រូវដកពណ៌បៃតងក្លរ៉ូភីលក្នុង **អាល់កុលក្តៅ** ជាមុនទើបមើលពណ៌ខៀវខ្មៅច្បាស់!`,
    body_en: `## 1. Photosynthesis Equation
$6CO_2 + 6H_2O \\xrightarrow{\\text{light, chlorophyll}} C_6H_{12}O_6 + 6O_2$.

## 2. Starch Iodine Assay & Limiting Factors
Boil leaf in water → decolorize chlorophyll in warm ethanol → iodine turns light-exposed regions dark blue-black. Photosynthesis drops above ~45 °C as enzymes denature.`,
  },
  {
    id: "les-g9-bio-09",
    grade: 9,
    sort_order: 3,
    title_km: "ដង្ហើមរុក្ខជាតិ និងតុល្យភាពឧស្ម័នក្នុងបរិស្ថាន",
    title_en: "Plant Cellular Respiration vs. Photosynthesis Balance",
    summary_km: "ដង្ហើមកោសិការុក្ខជាតិ C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP ការដកដង្ហើមទាំងថ្ងៃទាំងយប់ និងតុល្យភាពធម្មជាតិ",
    summary_en: "Mitochondrial respiration in plants 24/7, germinating seed CO₂ limewater experiment, and diurnal day/night gas balance",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-09" },
    body_km: `## ១. ដង្ហើមរុក្ខជាតិ (Plant Respiration — MoEYS Ch.1 L3)
គ្រប់កោសិការុក្ខជាតិរស់ (ឫស ដើម ស្លឹក គ្រាប់ពូជ) ដកដង្ហើម **ទាំងថ្ងៃទាំងយប់ (២៤ ម៉ោង)** ក្នុង **មីតូកុងឌ្រី (Mitochondria)** ដើម្បីផលិតថាមពល **ATP**：
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{ថាមពល (ATP + កម្តៅ)}$$

## ២. ប្រៀបធៀបពេលថ្ងៃ vs ពេលយប់
- **ពេលថ្ងៃមានពន្លឺ៖** រុក្ខជាតិធ្វើ **ទាំងរស្មីសំយោគ និងដង្ហើម** ប៉ុន្តែរស្មីសំយោគខ្លាំងជាងច្រើន → សរុបស្រូប $\\text{CO}_2$ និងបញ្ចេញ **$\\text{O}_2$** ។
- **ពេលយប់ងងឹត៖** គ្មានពន្លឺ → **ឈប់ធ្វើរស្មីសំយោគ** នៅតែដកដង្ហើម → ស្រូប $\\text{O}_2$ និងបញ្ចេញ **$\\text{CO}_2$** (ហេតុនេះមិនគួរដាក់រុក្ខជាតិច្រើនក្នុងបន្ទប់គេងបិទជិតពេលយប់)!

## ៣. កំហុសឧស្សាហ៍ជួប
- គិតថារុក្ខជាតិដកដង្ហើមតែពេលយប់ ឬដកដង្ហើមចូល $\\text{CO}_2$ ៖ **ខុស!** ដង្ហើមដូចសត្វដែរគឺស្រូប $\\text{O}_2$ បញ្ចេញ $\\text{CO}_2$ ទាំងថ្ងៃទាំងយប់!`,
    body_en: `## 1. Plant Respiration (24/7 in Mitochondria)
$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{ATP}$.

## 2. Diurnal Balance
During daylight, photosynthesis outpaces respiration (net $O_2$ output). At night, photosynthesis halts while respiration continues (net $CO_2$ release).`,
  },
  {
    id: "les-g9-bio-u1-exam",
    grade: 9,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ រស្មីសំយោគ និងដង្ហើមរុក្ខជាតិ",
    title_en: "Unit 1 Assessment: Photosynthesis & Plant Respiration",
    summary_km: "សំយោគជំពូកទី ១ ៖ ស្រទាប់ស្លឹក ស្តូម៉ាត ពិសោធន៍អ៊ីយ៉ូតម្សៅ កត្តាប៉ះពាល់រស្មីសំយោគ និងដង្ហើមគ្រាប់ពូជ",
    summary_en: "Chapter 1 checkpoint assessing leaf structure, starch iodine assays, enzyme limiting curves, and plant respiration",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-u1-exam" },
    body_km: `## ១. តារាងប្រៀបធៀបស្នូលជំពូកទី ១
- **រស្មីសំយោគ (ក្លរ៉ូប្លាស មានពន្លឺ)៖** $\\text{CO}_2 + \\text{H}_2\\text{O} \\to$ គ្លុយកូស $+\\ \\text{O}_2$ (ស្តុកថាមពល)
- **ដង្ហើមកោសិកា (មីតូកុងឌ្រី ២៤ ម៉ោង)៖** គ្លុយកូស $+\\ \\text{O}_2 \\to \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{ATP}$ (បញ្ចេញថាមពល)

## ២. ករណីសិក្សាពិសោធន៍
ពន្លកសណ្តែកដុះក្នុងដបបិទជិតងងឹតផលិត $\\text{CO}_2$ ធ្វើឱ្យទឹកកំបោរថ្លាប្រែជា **ល្អក់ស** ព្រោះគ្រាប់ពូជដកដង្ហើមខ្លាំងដើម្បីលូតលាស់!`,
    body_en: `## Unit 1 Checkpoint
Synthesizes chloroplast photosynthesis vs. mitochondrial respiration, leaf tissues, and germination CO₂ tests.`,
  },

  // Unit 2 Exam (follows base 01, 02, 03)
  {
    id: "les-g9-bio-u2-exam",
    grade: 9,
    sort_order: 8,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ប្រព័ន្ធប្រសាទ អង់ដូគ្រីន និងវិញ្ញាណ",
    title_en: "Unit 2 Assessment: Nervous, Endocrine & Sensory Control",
    summary_km: "វិញ្ញាសាជំពូក ២ ៖ ណឺរ៉ូន-ធ្នូរេផ្លិច ក្រពេញអង់ដូគ្រីន (អាំងស៊ុយលីន-ទីរ៉ុកស៊ីន) និងភ្នែក-ត្រចៀក",
    summary_en: "Chapter 2 integration quiz covering reflex arc pathways, insulin/glucagon homeostasis, myopia/hyperopia optics, and sensory organs",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-u2-exam" },
    body_km: `## ១. ប្រៀបធៀបការសម្របសម្រួលប្រសាទ vs អង់ដូគ្រីន
- **ប្រព័ន្ធប្រសាទ៖** សញ្ញាអគ្គិសនី-គីមីតាមណឺរ៉ូន → **លឿនបំផុត (មីលីវិនាទី)** រយៈពេលខ្លី។
- **ប្រព័ន្ធអង់ដូគ្រីន៖** អ័រម៉ូនតាមចរន្តឈាម → **យឺតជាង** តែឥទ្ធិពល **យូរអង្វែង** (លូតលាស់ មេតាបូលីស)។

## ២. ចំណុចសំខាន់ឌីប្លូម
ខួរតូច (លំនឹង) vs ខួរកញ្ចឹងក (ដង្ហើម-បេះដូង) | ភ្នែកមីញ៉ូប (កញ្ចក់ដក) vs អ៊ីពែមេត្រូប (កញ្ចក់បូក)។`,
    body_en: `## Unit 2 Synthesis
Contrasts rapid neuronal reflexes with sustained bloodstream hormonal signals and maps sensory eye/ear structures.`,
  },

  // Unit 3: Body Defenses, Blood Groups & Immunity (MoEYS Ch.3 + Base 05)
  {
    id: "les-g9-bio-10",
    grade: 9,
    sort_order: 10,
    title_km: "ក្រុមឈាម ABO អង់ទីគ័រ-អង់ទីហ្សែន និងការចងចាំស៊ាំ",
    title_en: "ABO Blood Groups, Antigens-Antibodies & Immune Memory",
    summary_km: "អង់ទីហ្សែនលើគោលិកាក្រហម A, B អង់ទីគ័រក្នុងប្លាស្មា ក្បួនបញ្ចូលឈាម O-AB និងការឆ្លើយតបទី១-ទី២នៃវ៉ាក់សាំង",
    summary_en: "ABO blood compatibility (universal donor O vs recipient AB), agglutination, Rh factor, and primary vs secondary immune memory graphs",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-10" },
    body_km: `## ១. ប្រព័ន្ធក្រុមឈាម ABO (Karl Landsteiner)
- **ក្រុមឈាម A៖** គោលិកាក្រហមមានអង់ទីហ្សែន **A** | ប្លាស្មាមានអង់ទីគ័រ **anti-B**
- **ក្រុមឈាម B៖** គោលិកាក្រហមមានអង់ទីហ្សែន **B** | ប្លាស្មាមានអង់ទីគ័រ **anti-A**
- **ក្រុមឈាម AB៖** មានអង់ទីហ្សែន **A & B** | **គ្មានអង់ទីគ័រ** → **ទទួលឈាមបានពីគ្រប់ក្រុម!**
- **ក្រុមឈាម O៖** **គ្មានអង់ទីហ្សែន A/B** | មានអង់ទីគ័រ anti-A & anti-B → **ផ្តល់ឈាមបានឱ្យគ្រប់ក្រុម (ម្ចាស់បរិច្ចាគសកល)!**

## ២. ការឆ្លើយតបស៊ាំលើកទី ១ និងលើកទី ២ (Secondary Response)
- **ចាក់វ៉ាក់សាំងដូសទី ១៖** បង្កើតអង់ទីគ័រតិចៗ យឺត (៥–១០ ថ្ងៃ) រួចសល់ **កោសិកាចងចាំ**។
- **ចាក់រំលឹក (Booster) ឬប៉ះមេរោគម្តងទៀត៖** កោសិកាចងចាំផលិតអង់ទីគ័រ **រហ័សជាង និងខ្ពស់ជាង ១០–១០០ ដង** កម្ចាត់មេរោគមុនឈឺ!

## ៣. កំហុសឧស្សាហ៍ជួប
- យកឈាម **AB** ទៅបញ្ចូលឱ្យអ្នកជំងឺ **O**៖ ខុសធ្ងន់! anti-A និង anti-B របស់ O នឹងកកឈាម (Agglutination) គ្រោះថ្នាក់ដល់ជីវិត!`,
    body_en: `## 1. ABO Transfusion Compatibility
Blood clotting (agglutination) happens if donor RBC antigens meet matching recipient plasma antibodies. Type **O** lacks A/B surface antigens (universal RBC donor); type **AB** lacks anti-A/anti-B plasma antibodies (universal recipient).

## 2. Immune Memory Curves
Secondary antigen exposure triggers memory B cells to produce far higher antibody levels much faster.`,
  },
  {
    id: "les-g9-bio-10-p1",
    grade: 9,
    sort_order: 11,
    title_km: "លំហាត់អនុវត្ត ៖ ប្រព័ន្ធស៊ាំ ក្រាហ្វអង់ទីគ័រ និងឈាម ABO",
    title_en: "Practice: ABO Blood Compatibility & Antibody Response Graphs",
    summary_km: "លំហាត់វិភាគតារាងកកឈាម ABO បញ្ចូលឈាមសុវត្ថិភាព និងក្រាហ្វកំហាប់អង់ទីគ័រពេលចាក់វ៉ាក់សាំងរំលឹក",
    summary_en: "Practice drills solving ABO agglutination test grids, safe transfusion pairs, and primary/secondary antibody curve interpretation",
    xp_reward: 50,
    estimated_minutes: 24,
    lessonType: "practice",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-10-p1" },
    body_km: `## ១. វិធីអានតារាងតេស្តឈាម (Agglutination Test)
- បន្តក់សេរ៉ូម **anti-A** កកឈាម + **anti-B** មិនកក → **ក្រុម A**
- បន្តក់ **anti-A** មិនកក + **anti-B** កក → **ក្រុម B**
- កកទាំង **anti-A និង anti-B** → **ក្រុម AB** | មិនកកទាំងពីរ → **ក្រុម O**!

## ២. ក្បួនមាសបញ្ចូលឈាម
- ពិនិត្យ **អង់ទីហ្សែនអ្នកឱ្យ** ទល់នឹង **អង់ទីគ័រអ្នកទទួល**៖ ហាមប៉ះពាល់គូ A↔anti-A ឬ B↔anti-B (និង $\\text{Rh}^+ \\to \\text{Rh}^-$)!`,
    body_en: `## Practical Diagnostics
Match agglutination results with anti-A / anti-B serums and always compare donor RBC antigens against recipient plasma antibodies.`,
  },
  {
    id: "les-g9-bio-u3-exam",
    grade: 9,
    sort_order: 12,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ កិច្ចការពារសារពាង្គកាយ និងភាពស៊ាំ",
    title_en: "Unit 3 Assessment: Immune Defenses & Blood Compatibility",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ៣ ៖ របាំងការពារទាំង ៣ ផាហ្គោស៊ីត-ឡាំផូស៊ីត វ៉ាក់សាំង vs សេរ៉ូម និងក្រុមឈាម ABO",
    summary_en: "Chapter 3 exam integrating nonspecific barriers, phagocytes, antibody specificity, active vs passive immunization, and ABO safety",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-u3-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យជំពូកទី ៣
- **របាំងទី ១៖** ស្បែក ទឹករំអិល អាស៊ីតក្រពះ។ **របាំងទី ២៖** ផាហ្គោស៊ីត និងការរលាក។ **របាំងទី ៣៖** អង់ទីគ័រពីឡាំផូស៊ីត B និងកោសិកា T។
- **វ៉ាក់សាំង (សកម្ម យូរ)** vs **សេរ៉ូម (អកម្ម ភ្លាម ខ្លី)**។
- **បញ្ចូលឈាម៖** $\\text{O} \\to \\text{A, B, AB, O}$ | $\\text{AB}$ ទទួលបានពីគ្រប់ក្រុម។`,
    body_en: `## Unit 3 Assessment Review
Combines immune line classification, vaccination immunology graphs, and blood transfusion matching.`,
  },

  // Unit 4: Pathogens, Infectious & Non-Communicable Diseases (MoEYS Ch.4)
  {
    id: "les-g9-bio-11",
    grade: 9,
    sort_order: 13,
    title_km: "ភ្នាក់ងារបង្ករោគ ៖ វីរុស បាក់តេរី ប្រូតូសូអ៊ែ និងផ្សិត",
    title_en: "Pathogens: Viruses, Bacteria, Protozoa & Fungi",
    summary_km: "លក្ខណៈជីវសាស្ត្រនៃភ្នាក់ងារបង្ករោគទាំង ៤ ក្រុម ការបន្តពូជ និងហេតុអ្វីថ្នាំផ្សះសម្លាប់តែបាក់តេរីមិនសម្លាប់វីរុស",
    summary_en: "Structural comparison of viruses (acellular), bacteria (prokaryotes), protozoa (eukaryotic parasites), and fungi; antibiotic stewardship",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-11" },
    body_km: `## ១. ភ្នាក់ងារបង្ករោគទាំង ៤ ប្រភេទ (MoEYS Ch.4 L1)
1. **វីរុស (Viruses)៖** តូចបំផុត គ្មានរចនាសម្ព័ន្ធកោសិកា មានតែ ADN/ARN + ស្រោមប្រូតេអ៊ីន — បង្កើនចំនួនបាន **លុះត្រាតែជ្រៀតចូលក្នុងកោសិការស់** (ឧ. គ្រុនឈាម គ្រុនផ្តាសាយ កូវីដ-១៩ អេដស៍ ឆ្កែឆ្កួត)។
2. **បាក់តេរី (Bacteria)៖** កោសិកាតែមួយគ្មានស្រោមណ្វៃយ៉ូ (Prokaryote) បំបែកខ្លួនលឿន (ឧ. របេង អាសន្នរោគ គ្រុនពោះវៀន តេតាណូស)។
3. **ប្រូតូសូអ៊ែ (Protozoa)៖** សត្វឯកកោសិកាមានណ្វៃយ៉ូ (Eukaryote) (ឧ. **ប្លាស្មូដ្យូម** បង្កជំងឺគ្រុនចាញ់; **អាមីប** បង្ករាគមួល)។
4. **ផ្សិត (Fungi)៖** កោសិកាផ្សិតដុះតាមស្បែកសើម (ឧ. ភ្លឺ ស្រែង ជើងរមាស់)។

## ២. ថ្នាំផ្សះ (Antibiotics) និងភាពស៊ាំថ្នាំ
**ថ្នាំផ្សះសម្លាប់តែបាក់តេរី** (បំផ្លាញជញ្ជាំងកោសិកា ឬការសំយោគប្រូតេអ៊ីនបាក់តេរី) — **មិនអាចសម្លាប់វីរុសបានទេ!** ការលេបថ្នាំផ្សះផ្តេសផ្តាស ឬមិនអស់ថ្ងៃបណ្តាលឱ្យកើត **បាក់តេរីស៊ាំថ្នាំ**។

## ៣. កំហុសឧស្សាហ៍ជួប
- ឈឺផ្តាសាយ (វីរុស) ទៅទិញថ្នាំផ្សះលេប៖ មិនជួយជាជំងឺវីរុសទេ ថែមទាំងបង្កើតមេរោគស៊ាំថ្នាំ!`,
    body_en: `## 1. Four Pathogen Groups
- **Viruses:** Acellular obligate intracellular parasites (Dengue, HIV, Influenza).
- **Bacteria:** Prokaryotic cells killed selectively by **antibiotics** (TB, Cholera, Typhoid).
- **Protozoa:** Unicellular eukaryotes (*Plasmodium* malaria, *Amoeba* dysentery).
- **Fungi:** Eukaryotic yeasts/molds causing skin ringworm/athlete's foot.`,
  },
  {
    id: "les-g9-bio-12",
    grade: 9,
    sort_order: 14,
    title_km: "ជំងឺឆ្លង ជំងឺកាមរោគ និងការការពារ (គ្រុនឈាម គ្រុនចាញ់ អេដស៍)",
    title_en: "Infectious Diseases, Vectors, STIs & Prevention",
    summary_km: "ផ្លូវចម្លងរោគ ភ្នាក់ងារចម្លងមូស Aedes (គ្រុនឈាម) vs Anopheles (គ្រុនចាញ់) ជំងឺរបេង មេរោគអេដស៍ HIV និងអនាម័យបង្ការ",
    summary_en: "Transmission routes, vector ecology (Aedes vs Anopheles mosquitoes), TB droplet prevention, HIV/AIDS modes, and public hygiene",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-12" },
    body_km: `## ១. ជំងឺឆ្លងសំខាន់ៗនៅកម្ពុជា (MoEYS Ch.4 L2)
- **គ្រុនឈាម (Dengue Fever)៖** បង្កដោយ **វីរុស Dengue**, ចម្លងដោយ **មូសខ្លាញី (Aedes aegypti)** ខាំពេល **ថ្ងៃ** — បង្ការដោយកប់សំបកកង់ឡាន និងគ្របពាងទឹកស្អាត!
- **គ្រុនចាញ់ (Malaria)៖** បង្កដោយ **ប្រូតូសូអ៊ែ Plasmodium**, ចម្លងដោយ **មូសដែកគោលញី (Anopheles)** ខាំពេល **យប់** នៅតំបន់ព្រៃភ្នំ — បង្ការដោយដេកក្នុងមុងជ្រលក់ថ្នាំ!
- **របេង (Tuberculosis)៖** បាក់តេរីឆ្លងតាមដំណក់ទឹកមាត់ក្អក-កណ្តាស់ → បង្ការដោយវ៉ាក់សាំង BCG និងព្យាបាលពេញ ៦ ខែ។

## ២. មេរោគអេដស៍ (HIV/AIDS) និងជំងឺកាមរោគ
HIV បំផ្លាញ **គោលិកាឈាមសឡាំផូស៊ីត T (CD4)** ធ្វើឱ្យប្រព័ន្ធការពារចុះខ្សោយ ។ ឆ្លងតាមផ្លូវតែ **៣** ប៉ុណ្ណោះ៖ (១) ផ្លូវភេទគ្មានការការពារ (២) ឈាម/ម្ជុលរួមគ្នា (៣) ម្តាយទៅកូន ។ **មិនឆ្លងតាមការចាប់ដៃ ញ៉ាំបាយរួមតុ ឬមូសខាំឡើយ!**

## ៣. កំហុសឧស្សាហ៍ជួប
- ច្រឡំមូស **Aedes (ថ្ងៃ — គ្រុនឈាម)** និង **Anopheles (យប់ — គ្រុនចាញ់)** និងរើសអើងអ្នកផ្ទុកមេរោគអេដស៍ក្នុងការរស់នៅធម្មតា។`,
    body_en: `## 1. Endemic Vectors & Pathogens
- **Dengue:** Virus carried by daytime-biting **Aedes** mosquitoes.
- **Malaria:** *Plasmodium* protozoon carried by nighttime-biting **Anopheles** mosquitoes.

## 2. HIV/AIDS Transmission
HIV destroys T-helper lymphocytes and spreads strictly via blood, unprotected sex, or mother-to-child—never casual contact.`,
  },
  {
    id: "les-g9-bio-13",
    grade: 9,
    sort_order: 15,
    title_km: "ជំងឺមិនឆ្លង និងសុខភាពសាធារណៈ (NCDs)",
    title_en: "Non-Communicable Diseases, Nutrition & Preventive Health",
    summary_km: "ជំងឺទល់លាមក កង្វះសារធាតុចិញ្ចឹម (កកពក ខ្វះឈាមក្រហម) ធាត់ហួស ទឹកនោមផ្អែមប្រភេទ ២ លើសឈាម និងមហារីក",
    summary_en: "Non-infectious diseases in Cambodia: Type 2 diabetes, hypertension, dietary fiber & micronutrient deficiencies, and tobacco carcinogenesis",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-13" },
    body_km: `## ១. ជំងឺមិនឆ្លង (Non-Communicable Diseases — MoEYS Ch.4 L3)
**ជំងឺមិនឆ្លង** មិនបង្កដោយមេរោគឆ្លងពីមនុស្សម្នាក់ទៅម្នាក់ទេ តែកើតពីរបបអាហារ កង្វះសកម្មភាពរាងកាយ បរិស្ថាន ឬតំណពូជ៖
1. **ជំងឺកង្វះអាហារូបត្ថម្ភ៖** ខ្វះជាតិដែក → **ខ្វះឈាមក្រហម**; ខ្វះអ៊ីយ៉ូត → **កកពក**; ខ្វះវីតាមីន A → **ខ្វាក់មាន់**; ខ្វះកាកសរសៃ/ទឹក → **ទល់លាមក**។
2. **ជំងឺលើសសម្ពាធឈាម និងបេះដូង៖** បណ្តាលពីការញ៉ាំប្រៃខ្លាំង ខ្លាញ់ឆ្អែត និងភាពតានតឹង។
3. **ជំងឺទឹកនោមផ្អែមប្រភេទ ២ និងជំងឺធាត់៖** កើតពីស្ករច្រើន កង្វះលំហាត់ប្រាណ កោសិកាមិនឆ្លើយតបអាំងស៊ុយលីន។
4. **ជំងឺមហារីក (Cancer)៖** ការបំបែកកោសិកាខុសប្រក្រតីឥតឈប់ឈរ (បណ្តាលពីផ្សែងបារី ជាតិគីមីពុល កាំរស្មី UV)។

## ២. កំហុសឧស្សាហ៍ជួប
- គិតថា «ក្តៅខ្លួនគ្រុនចាញ់» ជាជំងឺមិនឆ្លង ឬគិតថាជំងឺទឹកនោមផ្អែមឆ្លងតាមការហូបបាយជាមួយគ្នា ។`,
    body_en: `## 1. Major Non-Communicable Diseases (NCDs)
- **Nutritional:** Anemia (low Fe), Goiter (low Iodine), Night blindness (low Vitamin A), Constipation (low fiber/water).
- **Metabolic & Cardiovascular:** Hypertension, Type 2 diabetes, atherosclerosis, and cancers triggered by carcinogens like tobacco smoke.`,
  },
  {
    id: "les-g9-bio-u4-exam",
    grade: 9,
    sort_order: 16,
    title_km: "វិញ្ញាសាជំពូកទី ៤ ៖ មីក្រុប ជំងឺឆ្លង និងមិនឆ្លង",
    title_en: "Unit 4 Assessment: Pathogens & Public Health",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ៤ ៖ បែងចែកវីរុស-បាក់តេរី-ប្រូតូសូអ៊ែ ថ្នាំផ្សះ ជំងឺមូសចម្លង អេដស៍ និងជំងឺមិនឆ្លង",
    summary_en: "Chapter 4 exam testing pathogen-drug matching, malaria vs dengue vector control, HIV facts, and lifestyle NCD prevention",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-u4-exam" },
    body_km: `## ១. តារាងរំលឹកមេរោគ និងវិធានបង្ការ
- **វីរុស** (គ្រុនឈាម អេដស៍) → បង្ការដោយ **វ៉ាក់សាំង / កម្ចាត់ដង្កូវទឹក / សុវត្ថិភាព** (ថ្នាំផ្សះមិនប្រសិទ្ធភាព)។
- **បាក់តេរី** (របេង អាសន្នរោគ) → ព្យាបាលដោយ **ថ្នាំផ្សះតាមវេជ្ជបញ្ជា**។
- **ប្រូតូសូអ៊ែ** (*Plasmodium*) → មូស Anopheles ខាំយប់; **ជំងឺមិនឆ្លង** → បង្ការដោយអាហារតុល្យភាព និងហាត់ប្រាណ។`,
    body_en: `## Unit 4 Synthesis
Matches viruses, bacteria, protozoa, and lifestyle factors to accurate clinical and public-health interventions.`,
  },

  // Unit 5: Chromosomes, Mendelian Genetics & Brevet Capstone (follows base 04, 06)
  {
    id: "les-g9-bio-06-p1",
    grade: 9,
    sort_order: 19,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាប្រូបាប៊ីលីតេហ្សែនម៉ង់ដែល (Punnett)",
    title_en: "Practice: Punnett Squares & Pedigree Probability Drills",
    summary_km: "លំហាត់គណនាជំនាន់ F1/F2 ការរកហ្សែនណូទីបមេបាពីផលធៀបកូន 3:1 និង 1:1 រួមទាំងសែស្រឡាយជំងឺតំណពូជ",
    summary_en: "Brevet practice drills solving monohybrid Punnett squares, reverse-engineering parent genotypes from 3:1 / 1:1 offspring ratios, and pedigrees",
    xp_reward: 55,
    estimated_minutes: 25,
    lessonType: "practice",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-06-p1" },
    body_km: `## ១. តារាងកូន ៣ ករណីមាសប្រឡងឌីប្លូម (Mendel Reverse Rules)
1. **កូនចេញ 100% លេចធ្លោ ($A\\_$)** $\\implies$ មេបាយ៉ាងតិចម្នាក់ជា $AA$ (ឧ. $AA \\times AA$ ឬ $AA \\times Aa$ ឬ $AA \\times aa$)។
2. **កូនចេញផលធៀប 3 លេចធ្លោ : 1 អន់ (25%)** $\\implies$ មេបាទាំងពីរសុទ្ធតែជា **$Aa \\times Aa$**!
3. **កូនចេញផលធៀប 1 លេចធ្លោ : 1 អន់ (50% : 50%)** $\\implies$ បង្កាត់សាក **$Aa \\times aa$**!

## ២. សែស្រឡាយតំណពូជ (Pedigree Analysis)
បើឪពុកម្តាយមាន **រូបរាងធម្មតាទាំងពីរ** បង្កើតបាន **កូនឈឺជំងឺតំណពូជ ($aa$)** $\\implies$ អាឡែលជំងឺនោះជា **អាឡែលអន់ ($a$)** ហើយឪពុកម្តាយទាំងពីរជាអ្នកផ្ទុក **$Aa$**!`,
    body_en: `## 3 Golden Monohybrid Shortcuts
- **3:1 offspring** → Both parents must be **$Aa \\times Aa$**.
- **1:1 offspring** → Test cross **$Aa \\times aa$**.
- **Pedigree Rule:** Two unaffected parents having an affected child proves a **recessive trait ($aa$)** with both parents heterozygous carriers ($Aa$).`,
  },
  {
    id: "les-g9-bio-u5-exam",
    grade: 9,
    sort_order: 20,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ ជីវវិទ្យាប្រឡងឌីប្លូម",
    title_en: "Grade 9 Biology Brevet Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាធំបញ្ចប់ថ្នាក់ទី ៩ ៖ រស្មីសំយោគ-ដង្ហើមរុក្ខជាតិ ប្រព័ន្ធប្រសាទ-អង់ដូគ្រីន ភាពស៊ាំ-ឈាម មីក្រុប និងតំណពូជម៉ង់ដែល",
    summary_en: "Complete MoEYS Grade 9 Brevet Biology capstone synthesizing Photosynthesis, Neuro-Endocrine control, Immunity/ABO, Pathogens, and Mendelian Genetics",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-u5-exam" },
    body_km: `## ១. ផែនទីរំលឹកវិញ្ញាសាប្រឡងឌីប្លូម ជីវវិទ្យា ថ្នាក់ទី ៩
1. **រស្មីសំយោគ & ដង្ហើម:** ក្លរ៉ូប្លាស + ពន្លឺ vs មីតូកុងឌ្រី ២៤ ម៉ោង, តេស្តអ៊ីយ៉ូត។
2. **ប្រសាទ-អង់ដូគ្រីន-វិញ្ញាណ:** ធ្នូរេផ្លិច, អាំងស៊ុយលីន-គ្លូកាហ្គុង, ទីរ៉ុកស៊ីន, ភ្នែកមីញ៉ូប-អ៊ីពែមេត្រូប។
3. **ភាពស៊ាំ & ឈាម:** របាំង ៣ ថ្នាក់, វ៉ាក់សាំង vs សេរ៉ូម, បញ្ចូលឈាម O→AB។
4. **ភ្នាក់ងារបង្ករោគ & ជំងឺ:** វីរុស vs បាក់តេរី, មូស Aedes vs Anopheles, NCDs។
5. **តំណពូជម៉ង់ដែល & ភេទ:** ក្រូម៉ូសូម ២៣ គូ (XX/XY), បង្កាត់ $F_2$ (3:1 និង 1:2:1)។`,
    body_en: `## Grade 9 Biology Brevet Final Exam
National Diploma synthesis across all 5 MoEYS Grade 9 Biology units.`,
  },

  // ============================================================================
  // GRADE 9 EARTH SCIENCE EXPANDED MASTERY ROADMAP (MOEYS CH.1–3 + BREVET)
  // ============================================================================

  // Unit 1: Freshwater Resources, Hydrology & Water Pollution (MoEYS Ch.1)
  {
    id: "les-g9-earth-06",
    grade: 9,
    sort_order: 1,
    title_km: "ទឹកលើភពផែនដី វដ្តទឹក និងប្រភពទឹកសាប",
    title_en: "Water on Earth, Hydrologic Cycle & Freshwater Reserves",
    summary_km: "ការបែងចែកទឹកប្រៃ 97% vs ទឹកសាប 3% ទឹកកកប៉ូល ទឹកក្រោមដី (Aquifer) ទន្លេ-បឹង និងវដ្តទឹកធម្មជាតិ",
    summary_en: "97% ocean salt vs 3% freshwater distribution, glaciers, groundwater aquifers vs surface rivers, and solar-driven water cycle",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-06" },
    body_km: `## ១. ការបែងចែកទឹកលើភពផែនដី (MoEYS Ch.1 L1)
ផែនដីគ្របដណ្តប់ដោយទឹក ~$71\\%$ ប៉ុន្តែទឹកដែលប្រើប្រាស់បានមានតិចណាស់៖
- **ទឹកប្រៃមហាសមុទ្រ៖** **$97\\%$** (មិនអាចផឹក ឬស្រោចស្រពផ្ទាល់បានទេ)
- **ទឹកសាបសរុប៖** **$3\\%$** (ក្នុងនោះជិត $69\\%$ កកនៅប៉ូល និងកំពូលភ្នំខ្ពស់; $30\\%$ ជា **ទឹកក្រោមដី Aquifer**; នៅសល់តិចជាង **$1\\%$** ជាទឹកទន្លេ បឹង និងស្ទឹងលើផ្ទៃដី!)

## ២. វដ្តទឹកធម្មជាតិ (Hydrologic Cycle)
ដំណើរវិលជុំគ្មានទីបញ្ចប់ជំរុញដោយ **កម្តៅព្រះអាទិត្យ** និង **ទំនាញផែនដី**：
**រំហួត (Evaporation / Transpiration) $\\to$ កំណកអាកាស (Condensation) $\\to$ កំណកទឹកភ្លៀង (Precipitation) $\\to$ លំហូរលើដី & ជ្រាបចូលដី (Runoff & Infiltration)**។

## ៣. កំហុសឧស្សាហ៍ជួប
- គិតថាទឹកទន្លេមេគង្គនិងបឹងទន្លេសាបមានបរិមាណច្រើនជាងទឹកសាបក្រោមដី៖ តាមពិតទឹកក្រោមដីមានបរិមាណច្រើនជាងទឹកទន្លេ-បឹងលើដីរាប់សិបដង!`,
    body_en: `## 1. Global Water Distribution
97% of Earth's water is saline ocean water. Only 3% is freshwater—mostly locked in polar ice caps (~69%) and groundwater aquifers (~30%), leaving <1% accessible in lakes and rivers.

## 2. Hydrologic Cycle
Solar energy evaporates water (plus leaf transpiration); condensation forms clouds; gravity drives precipitation, surface runoff, and aquifer recharge.`,
  },
  {
    id: "les-g9-earth-07",
    grade: 9,
    sort_order: 3,
    title_km: "ការបំពុលទឹក ការបន្សុទ្ធ និងការគ្រប់គ្រងប្រភពទឹក",
    title_en: "Water Pollution, Purification & Resource Stewardship",
    summary_km: "ប្រភពបំពុលទឹក (លូសំរាម ថ្នាំកសិកម្ម លោហៈធ្ងន់ អាសេនិច) អឺត្រូហ្វីកាស្យុង (Eutrophication) និងដំណាក់កាលផលិតទឹកស្អាត",
    summary_en: "Point/nonpoint water pollutants, agricultural algal eutrophication, Cambodian groundwater arsenic awareness, and municipal water purification",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-07" },
    body_km: `## ១. ប្រភពបំពុលទឹកសាប (MoEYS Ch.1 L2)
- **ទឹកកខ្វក់លូផ្ទះបាយ និងជំងឺឆ្លង៖** ផ្ទុកបាក់តេរី (*E. coli, Vibrio cholerae*) បង្កជំងឺរាករូស-អាសន្នរោគ។
- **ជីគីមីកសិកម្ម ($\\text{N, P}$) និងអឺត្រូហ្វីកាស្យុង (Eutrophication)៖** នីត្រាត-ផូស្វាតហូរចូលបឹងធ្វើឱ្យសារាយបៃតងដុះណែន → ពេលងាប់បាក់តេរីប្រើអស់ **$\\text{O}_2$** ក្នុងទឹក → **ត្រីងាប់ផុតពូជ!**
- **សារធាតុពុលឧស្សាហកម្ម និងអាសេនិច (Arsenic)៖** អណ្តូងស្នប់ជ្រៅតាមដងទន្លេមេគង្គមួយចំនួនមានជាតិ **អាសេនិច** ធម្មជាតិ ត្រូវធ្វើតេស្តពណ៌សម្គាល់មុនផឹក។

## ២. ដំណាក់កាល ៤ ផលិតទឹកស្អាត (រោងចក្រទឹកស្អាត)
1. **កករផ្តុំ (Coagulation/Flocculation)៖** ដាក់សារធាតុសាច់ជូរ (Alum) ប្រមូលដីល្អិតឱ្យកកធំ។
2. **រង (Sedimentation)៖** ទុកឱ្យដីកកធ្លាក់បាតអាង។
3. **ច្រោះ (Filtration)៖** ឆ្លងកាត់ស្រទាប់ខ្សាច់-ក្រួស-ធ្យូងសកម្ម។
4. **សម្លាប់មេរោគ (Disinfection)៖** បញ្ចូល **ក្លរ ($\\text{Cl}_2$)** សម្លាប់បាក់តេរីមុនចែកចាយតាមទុយោ!

## ៣. កំហុសឧស្សាហ៍ជួប
- យកទឹកអណ្តូងថ្លាស្អាតភ្លាមមកផឹកដោយមិនដាំពុះ ឬតេស្តអាសេនិច៖ ភាពថ្លាភ្នែកមើលមិនឃើញមេរោគ និងជាតិគីមីរលាយទេ!`,
    body_en: `## 1. Freshwater Pollution & Eutrophication
Excess fertilizer N/P washes into lakes, causing dense algal blooms whose microbial decay depletes dissolved $O_2$ and suffocates aquatic life.

## 2. Four-Stage Municipal Water Treatment
Coagulation (alum) → Sedimentation → Sand/charcoal Filtration → Chlorination disinfection.`,
  },
  {
    id: "les-g9-earth-u1-exam",
    grade: 9,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ធនធានទឹកសាប និងជលសាស្ត្រ",
    title_en: "Unit 1 Assessment: Freshwater & Hydrology",
    summary_km: "វិញ្ញាសាជំពូក ១ ៖ ភាគរយទឹកសាប-ប្រៃ វដ្តទឹក ទន្លេសាបទប់ទឹកជំនន់ អឺត្រូហ្វីកាស្យុង និងរោងចក្រទឹកស្អាត",
    summary_en: "Chapter 1 assessment synthesizing water distribution, hydrological flow reversal, eutrophication prevention, and treatment plants",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-u1-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យជំពូកទី ១
- **ទឹកសាបប្រើផ្ទាល់លើដី** មានតិចជាង $1\\%$ នៃទឹកសរុបលើភពផែនដី!
- **បឹងទន្លេសាប៖** ស្រូបទឹកជំនន់វស្សា និងផ្គត់ផ្គង់ទឹករាំងស្ងួតរដូវប្រាំង។
- **ការបន្សុទ្ធទឹក៖** សាច់ជូរកក → រង → ច្រោះខ្សាច់ → ក្លរសម្លាប់មេរោគ ។`,
    body_en: `## Unit 1 Synthesis
Covers global water budgets, Tonle Sap seasonal reversal, eutrophication dissolved-O₂ loss, and purification.`,
  },

  // Unit 2: Movements Within Earth & Minerals (MoEYS Ch.2 L1–L4 + Base 02)
  {
    id: "les-g9-earth-08",
    grade: 9,
    sort_order: 5,
    title_km: "ទ្រឹស្តីផ្លាកតិចតូនិច និងរចនាសម្ព័ន្ធផែនដី",
    title_en: "Plate Tectonics Theory & Earth's Interior",
    summary_km: "សំបក-ម៉ង់តូ-ស្នូលផែនដី ចរន្តសំហួតម៉ាក់ម៉ា ទ្វីបប៉ង់ស៊េ (Pangaea) និងព្រំដែនផ្លាកទាំង ៣ ប្រភេទ",
    summary_en: "Crust, mantle convection, liquid/solid core, Wegener's Pangaea drift, and divergent, convergent, transform boundaries",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-08" },
    body_km: `## ១. រចនាសម្ព័ន្ធផ្នែកក្នុងផែនដី (MoEYS Ch.2 L1)
1. **សំបកផែនដី (Crust — ស្តើង និងរឹង)៖** សំបកទ្វីប (ក្រាស់ ថ្មក្រានីត) និងសំបកមហាសមុទ្រ (ស្តើង ណែន ថ្មបាហ្សាល់)។
2. **ម៉ង់តូ (Mantle)៖** ស្រទាប់ក្រាស់បំផុតមាន **ចរន្តសំហួតកម្តៅ (Convection Currents)** អូសផ្លាកតិចតូនិចឱ្យរំកិល ($2\\text{–}10\\text{ cm/ឆ្នាំ}$)!
3. **ស្នូល (Core — ដែក-នីកែល)៖** ស្នូលក្រៅ **រាវ** (បង្កើតដែនម៉ាញេទិចផែនដី) និងស្នូលក្នុង **រឹង** ដោយសម្ពាធខ្លាំង។

## ២. ព្រំដែនផ្លាកតិចតូនិចទាំង ៣ ប្រភេទ
- **ព្រំដែនញែកចេញពីគ្នា (Divergent $\\leftarrow \\to$)៖** ម៉ាក់ម៉ាផុសបង្កើតជួរភ្នំបាតសមុទ្រអាត្លង់ទិក ។
- **ព្រំដែនបុកចូលគ្នា (Convergent $\\to \\leftarrow$)៖** ផ្លាកមហាសមុទ្រធ្ងន់ជ្រមុជចុះក្រោម (Subduction → ភ្នំភ្លើង-រណ្តៅមហាសមុទ្រ) ឬទ្វីបបុកទ្វីបឡើងជាជួរភ្នំហិមាល័យ!
- **ព្រំដែនរអិលឆ្លាស់ទិស (Transform $\\uparrow\\downarrow$)៖** បង្ករញ្ជួយដីខ្លាំង (ដូចជា San Andreas Fault) ។

## ៣. កំហុសឧស្សាហ៍ជួប
- គិតថាស្នូលផែនដីទាំងមូលរាវ ឬផ្លាកផែនដីអណ្តែតលើទឹកមហាសមុទ្រ៖ ផ្លាកជាសំបក+ម៉ង់តូលើរឹង (Lithosphere) រំកិលលើស្រទាប់ Asthenosphere ក្តៅទន់!`,
    body_en: `## 1. Earth's Layered Interior
Rigid **Crust** → convecting **Mantle** (driving plate drift at cm/year) → liquid outer **Core** (Earth's magnetic field) & solid inner core.

## 2. Three Tectonic Boundaries
Divergent (seafloor spreading), Convergent (subduction trenches/volcanoes or Himalaya collision), and Transform (shearing earthquakes).`,
  },
  {
    id: "les-g9-earth-09",
    grade: 9,
    sort_order: 6,
    title_km: "បំណាក់ស្រុត និងពំនើងផ្នត់នៃសំបកផែនដី",
    title_en: "Crustal Deformation: Faults & Folds",
    summary_km: "កម្លាំងបង្ហាប់-ទាញ-រអិល ពំនើងផ្នត់លិច-ផុស (Anticline & Syncline) និងបំណាក់ស្រុតធម្មតា-បញ្ច្រាស-រអិលដេក",
    summary_en: "Ductile folding (anticlines/synclines) vs brittle faulting (normal, reverse, strike-slip) and horst/graben landforms",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-09" },
    body_km: `## ១. ពំនើងផ្នត់ (Folds — កម្លាំងបង្ហាប់ស្រទាប់ថ្មទន់) (MoEYS Ch.2 L2)
នៅជម្រៅក្តៅ ស្រទាប់ថ្មកំណើតកករកោងក្លាយជាពំនើងផ្នត់ ២ ផ្នែក៖
- **ផ្នត់ផុស (Anticline)៖** កោងឡើងលើជារាងអក្សរ A (ច្រើនផ្តុំជាកំពូលភ្នំ ឬកន្លែងទប់ប្រេងកាត-ឧស្ម័ន)។
- **ផ្នត់លិច (Syncline)៖** កោងចុះក្រោមជារាងអក្សរ U (ជាជ្រលង ឬអាងទឹក)។

## ២. បំណាក់ស្រុត (Faults — ស្រទាប់ថ្មរឹងបែកបាក់)
1. **បំណាក់ស្រុតធម្មតា (Normal Fault)៖** កើតពី **កម្លាំងទាញញែក (Tension)** — ផ្ទាំងថ្មលើរអិលធ្លាក់ចុះក្រោម (បង្កើតជ្រលងបំណាក់ស្រុត Graben)។
2. **បំណាក់ស្រុតបញ្ច្រាស (Reverse Fault)៖** កើតពី **កម្លាំងបង្ហាប់បុក (Compression)** — ផ្ទាំងថ្មលើត្រូវរុញឡើងលើ។
3. **បំណាក់ស្រុតរអិលដេក (Strike-Slip Fault)៖** កើតពី **កម្លាំងកាត់រអិល (Shear)** ផ្ទុយទិសតាមបន្ទាត់ដេក ។

## ៣. កំហុសឧស្សាហ៍ជួប
- ច្រឡំ **ពំនើងផ្នត់** (ថ្មកោងមិនបែក ដោយកម្លាំងបង្ហាប់) ជាមួយ **បំណាក់ស្រុត** (ថ្មប្រេះបែករអិលផុតពីគ្នា)!`,
    body_en: `## 1. Folds vs. Faults
- **Folds:** Ductile bending under compression into up-arched **anticlines** and down-troughed **synclines**.
- **Faults:** Brittle rock fractures: **Normal** (tension), **Reverse** (compression), and **Strike-slip** (horizontal shear).`,
  },
  {
    id: "les-g9-earth-10",
    grade: 9,
    sort_order: 7,
    title_km: "ភ្នំភ្លើង ខ្សែក្រវាត់ភ្លើង និងប្រភេទម៉ាក់ម៉ា",
    title_en: "Volcanoes, Magma Viscosity & The Pacific Ring of Fire",
    summary_km: "ម៉ាក់ម៉ា vs ឡាវ៉ា ប្រភេទភ្នំភ្លើងខែល-កោណសមាស-ផេះ ខ្សែក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក និងដីក្រហមជីជាតិបាហ្សាល់កម្ពុជា",
    summary_en: "Magma vs lava, shield vs composite stratovolcano eruptions, Ring of Fire subduction, and Cambodia's fertile basaltic red soils",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-10" },
    body_km: `## ១. ម៉ាក់ម៉ា ឡាវ៉ា និងប្រភេទភ្នំភ្លើង (MoEYS Ch.2 L3)
- **ម៉ាក់ម៉ា (Magma)៖** ថ្មរលាយក្រោមដី (មានឧស្ម័ន) | **ឡាវ៉ា (Lava)៖** ម៉ាក់ម៉ាហូរចេញដល់ផ្ទៃផែនដី!
- **ភ្នំភ្លើងខែល (Shield — ដូចហាវ៉ៃ)៖** ឡាវ៉ាបាហ្សាល់រាវស៊ីលីកាទាប ហូរស្ងៀមរាលដាលជាជម្រាលទាប។
- **ភ្នំភ្លើងកោណសមាស (Composite / Stratovolcano — ហ្វូជី មេរ៉ាពី)៖** ម៉ាក់ម៉ាស្អិតស៊ីលីកាខ្ពស់ ស្ទះឧស្ម័នផ្ទុះកក្រើកខ្លាំង បាញ់ផេះ និងគ្រោះថ្នាក់ (Pyroclastic flow)!

## ២. ភូមិសាស្ត្រនៅកម្ពុជា ៖ ដីក្រហមបាហ្សាល់
ភ្នំភ្លើងបុរាណនៅកម្ពុជាស្ងប់ស្ងាត់អស់រាប់លានឆ្នាំហើយ ប៉ុន្តែឡាវ៉ាបាហ្សាល់បុរាណបន្សល់ទុក **ដីក្រហមជីជាតិខ្ពស់** នៅ **កំពង់ចាម ត្បូងឃ្មុំ មណ្ឌលគិរី និងរតនគិរី (បឹងយក្សឡោមជាមាត់ភ្នំភ្លើងបុរាណ)** សម្រាប់ដាំកៅស៊ូ កាហ្វេ និងម្រេច!

## ៣. កំហុសឧស្សាហ៍ជួប
- ខ្លាចបឹងយក្សឡោមផ្ទុះវិញ៖ វាជាមាត់ភ្នំភ្លើងផុតរលត់ (Extinct volcano crater) រាប់សែនឆ្នាំហើយ; ភ្នំភ្លើងសកម្មប្រមូលផ្តុំនៅ **ខ្សែក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក (Ring of Fire)** ។`,
    body_en: `## 1. Eruption Styles & Viscosity
Low-silica basaltic magma flows gently (**shield volcanoes**). High-silica sticky magma traps gas pressure, erupting explosively (**composite stratovolcanoes**).

## 2. Cambodia's Basaltic Red Soil & Boeng Yeak Laom
Ancient extinct volcanism created Cambodia's fertile red soil plateaus and Ratanakiri's volcanic crater lake Boeng Yeak Laom.`,
  },
  {
    id: "les-g9-earth-11",
    grade: 9,
    sort_order: 8,
    title_km: "រញ្ជួយដី រលកស៊េអ៊ីស្មិច និងស៊ូណាមិ",
    title_en: "Earthquakes, Seismic Waves & Tsunami Preparedness",
    summary_km: "ចំណុចកំណើត (Focus) vs ចំណុចលើដី (Epicenter) រលក P-S-ផ្ទៃដី មាត្រដ្ឋានរីចទ័រ និងយន្តការកើតស៊ូណាមិ",
    summary_en: "Hypocenter vs epicenter, P/S/Surface wave travel speeds, Richter/Moment magnitude logarithmic scale, and megathrust tsunamis",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-11" },
    body_km: `## ១. កំណើត និងរលករញ្ជួយដី (MoEYS Ch.2 L4)
- **ចំណុចកំណើត (Focus / Hypocenter)៖** ចំណុចក្នុងដីដែលថ្មប្រេះបាក់បញ្ចេញថាមពល។
- **ចំណុចកណ្តាលលើដី (Epicenter)៖** ចំណុចលើផ្ទៃដីត្រង់ពីលើ Focus — រងការបំផ្លាញខ្លាំងជាងគេ!
- **រលកស៊េអ៊ីស្មិច ៣ ប្រភេទ៖**
  1. **រលក P (Primary — បណ្តោយ)៖** លឿនបំផុត ឆ្លងកាត់ទាំង **រឹង រាវ ឧស្ម័ន**។
  2. **រលក S (Secondary — ទទឹង)៖** យឺតជាង P ឆ្លងកាត់តែ **អង្គធាតុរឹង** (ឈប់នៅស្នូលក្រៅរាវ!)។
  3. **រលកផ្ទៃដី (Surface Waves)៖** យឺតជាងគេ តែបំផ្លាញអគារខ្លាំងបំផុត!

## ២. មាត្រដ្ឋានរីចទ័រ (Richter) និងស៊ូណាមិ
- រៀងរាល់ 1 កម្រិតលើមាត្រដ្ឋានរីចទ័រ ($5 \\to 6$) ថាមពលរញ្ជួយដីកើនប្រហែល **៣២ ដង** (និងអំព្លីទុតរលកកើន 10 ដង)។
- **រលកយក្សស៊ូណាមិ (Tsunami)៖** កើតពីរញ្ជួយដីបាតសមុទ្រលើកចុះឡើងរុញទឹកសមុទ្រ — កម្ពុជាស្ថិតនៅលើស្នូលផ្លាកអឺរ៉ាស៊ីស្ថិរភាព ឆ្ងាយពីព្រំដែនផ្លាក។

## ៣. កំហុសឧស្សាហ៍ជួប
- យល់ច្រឡំថា **រលក P** បំផ្លាញផ្ទះខ្លាំងជាងគេ៖ តាមពិត P មកដល់មុនផ្តល់សញ្ញាព្រមាន ឯ **រលកផ្ទៃដី** រំញ័របំផ្លាញសំណង់ខ្លាំងបំផុត!`,
    body_en: `## 1. Seismic Waves
- **P-waves:** Fastest longitudinal waves traveling through solids and liquids.
- **S-waves:** Slower transverse waves passing **only through solids** (proving Earth's outer core is liquid!).
- **Surface waves:** Slowest yet cause the strongest building damage.

## 2. Magnitude Scaling
Each +1 Richter/Moment step increases wave amplitude 10× and released seismic energy ~32×.`,
  },
  {
    id: "les-g9-earth-u2-exam",
    grade: 9,
    sort_order: 10,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ផ្លាកតិចតូនិច រញ្ជួយដី និងរ៉ែ",
    title_en: "Unit 2 Assessment: Plate Tectonics, Hazards & Minerals",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ២ ៖ ស្រទាប់ផែនដី ព្រំដែនផ្លាក ៣ បំណាក់ស្រុត-ពំនើងផ្នត់ រលក P-S និងធនធានរ៉ែ-ឥន្ធនៈកម្ពុជា",
    summary_en: "Chapter 2 integration quiz covering tectonic plate mechanics, fault-fold forces, seismic wave shadow zones, and Khmer mineral deposits",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-u2-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ២
- **សំបក-ម៉ង់តូ-ស្នូលក្រៅរាវ** (រលក S បាត់នៅស្នូលក្រៅ)។
- **កម្លាំងបង្ហាប់** → ពំនើងផ្នត់ & បំណាក់ស្រុតបញ្ច្រាស | **កម្លាំងទាញញែក** → បំណាក់ស្រុតធម្មតា ។
- **កម្ពុជា៖** ដីក្រហមបាហ្សាល់កំពង់ចាម-រតនគិរី, មាសមណ្ឌលគិរី, ថ្មកំបោរកំពត។`,
    body_en: `## Unit 2 Synthesis
Links mantle convection and boundary forces to folds, faults, seismic S-wave diagnostics, and national mineral wealth.`,
  },

  // Unit 3 Brevet Final Exam (follows upgraded base 01, 04, 05)
  {
    id: "les-g9-earth-u3-exam",
    grade: 9,
    sort_order: 14,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ ផែនដីវិទ្យាប្រឡងឌីប្លូម",
    title_en: "Grade 9 Earth Science Brevet Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាធំបញ្ចប់ថ្នាក់ទី ៩ ៖ ទឹកសាប-ទន្លេសាប ផ្លាកតិចតូនិច-រញ្ជួយដី-រ៉ែ បរិយាកាស-អូហ្សូន 3R និងការកើនកម្ដៅសកល",
    summary_en: "Complete MoEYS Grade 9 Brevet Earth Science capstone synthesizing Hydrology, Plate Tectonics & Hazards, Ozone/Waste 3R, and Global Warming",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-u3-exam" },
    body_km: `## ១. ផែនទីរំលឹកវិញ្ញាសាប្រឡងឌីប្លូម ផែនដីវិទ្យា ថ្នាក់ទី ៩
1. **ទឹកសាប & ទន្លេសាប៖** $97\\%$ ប្រៃ / $<1\\%$ ទឹកសាបលើដី, អឺត្រូហ្វីកាស្យុង, រោងចក្រទឹកស្អាត ៤ ជំហាន។
2. **ចលនាផែនដី & រ៉ែ៖** ចរន្តសំហួតម៉ង់តូ, ផ្លាកបុក-ញែក-រអិល, រលក P vs S, ធនធានរ៉ែកម្ពុជា។
3. **បរិស្ថានសកល៖** ស្ត្រាតូស្វ៊ែ $O_3$ (ការពារ UV, CFC), សំណល់ 3R (Reduce > Reuse > Recycle), អាល់បេដូ និងឥទ្ធិពលផ្ទះកញ្ចក់ $\\text{CO}_2/\\text{CH}_4$ ។`,
    body_en: `## Grade 9 Earth Science Brevet Final Exam
National Diploma mastery synthesis across Hydrology, Geodynamics & Resources, and Atmospheric/Climate Stewardship.`,
  },

  // ============================================================================
  // GRADE 9 EARTH SCIENCE EXPANDED MASTERY ROADMAP (MOEYS CH.1–3 + BREVET)
  // ============================================================================

  // Unit 1: Freshwater Resources, Hydrology & Water Pollution (MoEYS Ch.1)
  {
    id: "les-g9-earth-06",
    grade: 9,
    sort_order: 1,
    title_km: "ទឹកលើភពផែនដី វដ្តទឹក និងប្រភពទឹកសាប",
    title_en: "Water on Earth, Hydrologic Cycle & Freshwater Reserves",
    summary_km: "ការបែងចែកទឹកប្រៃ 97% vs ទឹកសាប 3% ទឹកកកប៉ូល ទឹកក្រោមដី (Aquifer) ទន្លេ-បឹង និងវដ្តទឹកធម្មជាតិ",
    summary_en: "97% ocean salt vs 3% freshwater distribution, glaciers, groundwater aquifers vs surface rivers, and solar-driven water cycle",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-06" },
    body_km: `## ១. ការបែងចែកទឹកលើភពផែនដី (MoEYS Ch.1 L1)
ផែនដីគ្របដណ្តប់ដោយទឹក ~$71\\%$ ប៉ុន្តែទឹកដែលប្រើប្រាស់បានមានតិចណាស់៖
- **ទឹកប្រៃមហាសមុទ្រ៖** **$97\\%$** (មិនអាចផឹក ឬស្រោចស្រពផ្ទាល់បានទេ)
- **ទឹកសាបសរុប៖** **$3\\%$** (ក្នុងនោះជិត $69\\%$ កកនៅប៉ូល និងកំពូលភ្នំខ្ពស់; $30\\%$ ជា **ទឹកក្រោមដី Aquifer**; នៅសល់តិចជាង **$1\\%$** ជាទឹកទន្លេ បឹង និងស្ទឹងលើផ្ទៃដី!)

## ២. វដ្តទឹកធម្មជាតិ (Hydrologic Cycle)
ដំណើរវិលជុំគ្មានទីបញ្ចប់ជំរុញដោយ **កម្តៅព្រះអាទិត្យ** និង **ទំនាញផែនដី**：
**រំហួត (Evaporation / Transpiration) $\\to$ កំណកអាកាស (Condensation) $\\to$ កំណកទឹកភ្លៀង (Precipitation) $\\to$ លំហូរលើដី & ជ្រាបចូលដី (Runoff & Infiltration)**។

## ៣. កំហុសឧស្សាហ៍ជួប
- គិតថាទឹកទន្លេមេគង្គនិងបឹងទន្លេសាបមានបរិមាណច្រើនជាងទឹកសាបក្រោមដី៖ តាមពិតទឹកក្រោមដីមានបរិមាណច្រើនជាងទឹកទន្លេ-បឹងលើដីរាប់សិបដង!`,
    body_en: `## 1. Global Water Distribution
97% of Earth's water is saline ocean water. Only 3% is freshwater—mostly locked in polar ice caps (~69%) and groundwater aquifers (~30%), leaving <1% accessible in lakes and rivers.

## 2. Hydrologic Cycle
Solar energy evaporates water (plus leaf transpiration); condensation forms clouds; gravity drives precipitation, surface runoff, and aquifer recharge.`,
  },
  {
    id: "les-g9-earth-07",
    grade: 9,
    sort_order: 3,
    title_km: "ការបំពុលទឹក ការបន្សុទ្ធ និងការគ្រប់គ្រងប្រភពទឹក",
    title_en: "Water Pollution, Purification & Resource Stewardship",
    summary_km: "ប្រភពបំពុលទឹក (លូសំរាម ថ្នាំកសិកម្ម លោហៈធ្ងន់ អាសេនិច) អឺត្រូហ្វីកាស្យុង (Eutrophication) និងដំណាក់កាលផលិតទឹកស្អាត",
    summary_en: "Point/nonpoint water pollutants, agricultural algal eutrophication, Cambodian groundwater arsenic awareness, and municipal water purification",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-07" },
    body_km: `## ១. ប្រភពបំពុលទឹកសាប (MoEYS Ch.1 L2)
- **ទឹកកខ្វក់លូផ្ទះបាយ និងជំងឺឆ្លង៖** ផ្ទុកបាក់តេរី (*E. coli, Vibrio cholerae*) បង្កជំងឺរាករូស-អាសន្នរោគ។
- **ជីគីមីកសិកម្ម ($\\text{N, P}$) និងអឺត្រូហ្វីកាស្យុង (Eutrophication)៖** នីត្រាត-ផូស្វាតហូរចូលបឹងធ្វើឱ្យសារាយបៃតងដុះណែន → ពេលងាប់បាក់តេរីប្រើអស់ **$\\text{O}_2$** ក្នុងទឹក → **ត្រីងាប់ផុតពូជ!**
- **សារធាតុពុលឧស្សាហកម្ម និងអាសេនិច (Arsenic)៖** អណ្តូងស្នប់ជ្រៅតាមដងទន្លេមេគង្គមួយចំនួនមានជាតិ **អាសេនិច** ធម្មជាតិ ត្រូវធ្វើតេស្តពណ៌សម្គាល់មុនផឹក។

## ២. ដំណាក់កាល ៤ ផលិតទឹកស្អាត (រោងចក្រទឹកស្អាត)
1. **កករផ្តុំ (Coagulation/Flocculation)៖** ដាក់សារធាតុសាច់ជូរ (Alum) ប្រមូលដីល្អិតឱ្យកកធំ។
2. **រង (Sedimentation)៖** ទុកឱ្យដីកកធ្លាក់បាតអាង។
3. **ច្រោះ (Filtration)៖** ឆ្លងកាត់ស្រទាប់ខ្សាច់-ក្រួស-ធ្យូងសកម្ម។
4. **សម្លាប់មេរោគ (Disinfection)៖** បញ្ចូល **ក្លរ ($\\text{Cl}_2$)** សម្លាប់បាក់តេរីមុនចែកចាយតាមទុយោ!

## ៣. កំហុសឧស្សាហ៍ជួប
- យកទឹកអណ្តូងថ្លាស្អាតភ្លាមមកផឹកដោយមិនដាំពុះ ឬតេស្តអាសេនិច៖ ភាពថ្លាភ្នែកមើលមិនឃើញមេរោគ និងជាតិគីមីរលាយទេ!`,
    body_en: `## 1. Freshwater Pollution & Eutrophication
Excess fertilizer N/P washes into lakes, causing dense algal blooms whose microbial decay depletes dissolved $O_2$ and suffocates aquatic life.

## 2. Four-Stage Municipal Water Treatment
Coagulation (alum) → Sedimentation → Sand/charcoal Filtration → Chlorination disinfection.`,
  },
  {
    id: "les-g9-earth-u1-exam",
    grade: 9,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ធនធានទឹកសាប និងជលសាស្ត្រ",
    title_en: "Unit 1 Assessment: Freshwater & Hydrology",
    summary_km: "វិញ្ញាសាជំពូក ១ ៖ ភាគរយទឹកសាប-ប្រៃ វដ្តទឹក ទន្លេសាបទប់ទឹកជំនន់ អឺត្រូហ្វីកាស្យុង និងរោងចក្រទឹកស្អាត",
    summary_en: "Chapter 1 assessment synthesizing water distribution, hydrological flow reversal, eutrophication prevention, and treatment plants",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-u1-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យជំពូកទី ១
- **ទឹកសាបប្រើផ្ទាល់លើដី** មានតិចជាង $1\\%$ នៃទឹកសរុបលើភពផែនដី!
- **បឹងទន្លេសាប៖** ស្រូបទឹកជំនន់វស្សា និងផ្គត់ផ្គង់ទឹករាំងស្ងួតរដូវប្រាំង។
- **ការបន្សុទ្ធទឹក៖** សាច់ជូរកក → រង → ច្រោះខ្សាច់ → ក្លរសម្លាប់មេរោគ ។`,
    body_en: `## Unit 1 Synthesis
Covers global water budgets, Tonle Sap seasonal reversal, eutrophication dissolved-O₂ loss, and purification.",`,
  },

  // Unit 2: Movements Within Earth & Minerals (MoEYS Ch.2 L1–L4 + Base 02)
  {
    id: "les-g9-earth-08",
    grade: 9,
    sort_order: 5,
    title_km: "ទ្រឹស្តីផ្លាកតិចតូនិច និងរចនាសម្ព័ន្ធផែនដី",
    title_en: "Plate Tectonics Theory & Earth's Interior",
    summary_km: "សំបក-ម៉ង់តូ-ស្នូលផែនដី ចរន្តសំហួតម៉ាក់ម៉ា ទ្វីបប៉ង់ស៊េ (Pangaea) និងព្រំដែនផ្លាកទាំង ៣ ប្រភេទ",
    summary_en: "Crust, mantle convection, liquid/solid core, Wegener's Pangaea drift, and divergent, convergent, transform boundaries",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-08" },
    body_km: `## ១. រចនាសម្ព័ន្ធផ្នែកក្នុងផែនដី (MoEYS Ch.2 L1)
1. **សំបកផែនដី (Crust — ស្តើង និងរឹង)៖** សំបកទ្វីប (ក្រាស់ ថ្មក្រានីត) និងសំបកមហាសមុទ្រ (ស្តើង ណែន ថ្មបាហ្សាល់)។
2. **ម៉ង់តូ (Mantle)៖** ស្រទាប់ក្រាស់បំផុតមាន **ចរន្តសំហួតកម្តៅ (Convection Currents)** អូសផ្លាកតិចតូនិចឱ្យរំកិល ($2\\text{–}10\\text{ cm/ឆ្នាំ}$)!
3. **ស្នូល (Core — ដែក-នីកែល)៖** ស្នូលក្រៅ **រាវ** (បង្កើតដែនម៉ាញេទិចផែនដី) និងស្នូលក្នុង **រឹង** ដោយសម្ពាធខ្លាំង។

## ២. ព្រំដែនផ្លាកតិចតូនិចទាំង ៣ ប្រភេទ
- **ព្រំដែនញែកចេញពីគ្នា (Divergent $\\leftarrow \\to$)៖** ម៉ាក់ម៉ាផុសបង្កើតជួរភ្នំបាតសមុទ្រអាត្លង់ទិក ។
- **ព្រំដែនបុកចូលគ្នា (Convergent $\\to \\leftarrow$)៖** ផ្លាកមហាសមុទ្រធ្ងន់ជ្រមុជចុះក្រោម (Subduction → ភ្នំភ្លើង-រណ្តៅមហាសមុទ្រ) ឬទ្វីបបុកទ្វីបឡើងជាជួរភ្នំហិមាល័យ!
- **ព្រំដែនរអិលឆ្លាស់ទិស (Transform $\\uparrow\\downarrow$)៖** បង្ករញ្ជួយដីខ្លាំង (ដូចជា San Andreas Fault) ។

## ៣. កំហុសឧស្សាហ៍ជួប
- គិតថាស្នូលផែនដីទាំងមូលរាវ ឬផ្លាកផែនដីអណ្តែតលើទឹកមហាសមុទ្រ៖ ផ្លាកជាសំបក+ម៉ង់តូលើរឹង (Lithosphere) រំកិលលើស្រទាប់ Asthenosphere ក្តៅទន់!`,
    body_en: `## 1. Earth's Layered Interior
Rigid **Crust** → convecting **Mantle** (driving plate drift at cm/year) → liquid outer **Core** (Earth's magnetic field) & solid inner core.

## 2. Three Tectonic Boundaries
Divergent (seafloor spreading), Convergent (subduction trenches/volcanoes or Himalaya collision), and Transform (shearing earthquakes).`,
  },
  {
    id: "les-g9-earth-09",
    grade: 9,
    sort_order: 6,
    title_km: "បំណាក់ស្រុត និងពំនើងផ្នត់នៃសំបកផែនដី",
    title_en: "Crustal Deformation: Faults & Folds",
    summary_km: "កម្លាំងបង្ហាប់-ទាញ-រអិល ពំនើងផ្នត់លិច-ផុស (Anticline & Syncline) និងបំណាក់ស្រុតធម្មតា-បញ្ច្រាស-រអិលដេក",
    summary_en: "Ductile folding (anticlines/synclines) vs brittle faulting (normal, reverse, strike-slip) and horst/graben landforms",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-09" },
    body_km: `## ១. ពំនើងផ្នត់ (Folds — កម្លាំងបង្ហាប់ស្រទាប់ថ្មទន់) (MoEYS Ch.2 L2)
នៅជម្រៅក្តៅ ស្រទាប់ថ្មកំណើតកករកោងក្លាយជាពំនើងផ្នត់ ២ ផ្នែក៖
- **ផ្នត់ផុស (Anticline)៖** កោងឡើងលើជារាងអក្សរ A (ច្រើនផ្តុំជាកំពូលភ្នំ ឬកន្លែងទប់ប្រេងកាត-ឧស្ម័ន)។
- **ផ្នត់លិច (Syncline)៖** កោងចុះក្រោមជារាងអក្សរ U (ជាជ្រលង ឬអាងទឹក)។

## ២. បំណាក់ស្រុត (Faults — ស្រទាប់ថ្មរឹងបែកបាក់)
1. **បំណាក់ស្រុតធម្មតា (Normal Fault)៖** កើតពី **កម្លាំងទាញញែក (Tension)** — ផ្ទាំងថ្មលើរអិលធ្លាក់ចុះក្រោម (បង្កើតជ្រលងបំណាក់ស្រុត Graben)។
2. **បំណាក់ស្រុតបញ្ច្រាស (Reverse Fault)៖** កើតពី **កម្លាំងបង្ហាប់បុក (Compression)** — ផ្ទាំងថ្មលើត្រូវរុញឡើងលើ។
3. **បំណាក់ស្រុតរអិលដេក (Strike-Slip Fault)៖** កើតពី **កម្លាំងកាត់រអិល (Shear)** ផ្ទុយទិសតាមបន្ទាត់ដេក ។

## ៣. កំហុសឧស្សាហ៍ជួប
- ច្រឡំ **ពំនើងផ្នត់** (ថ្មកោងមិនបែក ដោយកម្លាំងបង្ហាប់) ជាមួយ **បំណាក់ស្រុត** (ថ្មប្រេះបែករអិលផុតពីគ្នា)!`,
    body_en: `## 1. Folds vs. Faults
- **Folds:** Ductile bending under compression into up-arched **anticlines** and down-troughed **synclines**.
- **Faults:** Brittle rock fractures: **Normal** (tension), **Reverse** (compression), and **Strike-slip** (horizontal shear).`,
  },
  {
    id: "les-g9-earth-10",
    grade: 9,
    sort_order: 7,
    title_km: "ភ្នំភ្លើង ខ្សែក្រវាត់ភ្លើង និងប្រភេទម៉ាក់ម៉ា",
    title_en: "Volcanoes, Magma Viscosity & The Pacific Ring of Fire",
    summary_km: "ម៉ាក់ម៉ា vs ឡាវ៉ា ប្រភេទភ្នំភ្លើងខែល-កោណសមាស-ផេះ ខ្សែក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក និងដីក្រហមជីជាតិបាហ្សាល់កម្ពុជា",
    summary_en: "Magma vs lava, shield vs composite stratovolcano eruptions, Ring of Fire subduction, and Cambodia's fertile basaltic red soils",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-10" },
    body_km: `## ១. ម៉ាក់ម៉ា ឡាវ៉ា និងប្រភេទភ្នំភ្លើង (MoEYS Ch.2 L3)
- **ម៉ាក់ម៉ា (Magma)៖** ថ្មរលាយក្រោមដី (មានឧស្ម័ន) | **ឡាវ៉ា (Lava)៖** ម៉ាក់ម៉ាហូរចេញដល់ផ្ទៃផែនដី!
- **ភ្នំភ្លើងខែល (Shield — ដូចហាវ៉ៃ)៖** ឡាវ៉ាបាហ្សាល់រាវស៊ីលីកាទាប ហូរស្ងៀមរាលដាលជាជម្រាលទាប។
- **ភ្នំភ្លើងកោណសមាស (Composite / Stratovolcano — ហ្វូជី មេរ៉ាពី)៖** ម៉ាក់ម៉ាស្អិតស៊ីលីកាខ្ពស់ ស្ទះឧស្ម័នផ្ទុះកក្រើកខ្លាំង បាញ់ផេះ និងគ្រោះថ្នាក់ (Pyroclastic flow)!

## ២. ភូមិសាស្ត្រនៅកម្ពុជា ៖ ដីក្រហមបាហ្សាល់
ភ្នំភ្លើងបុរាណនៅកម្ពុជាស្ងប់ស្ងាត់អស់រាប់លានឆ្នាំហើយ ប៉ុន្តែឡាវ៉ាបាហ្សាល់បុរាណបន្សល់ទុក **ដីក្រហមជីជាតិខ្ពស់** នៅ **កំពង់ចាម ត្បូងឃ្មុំ មណ្ឌលគិរី និងរតនគិរី (បឹងយក្សឡោមជាមាត់ភ្នំភ្លើងបុរាណ)** សម្រាប់ដាំកៅស៊ូ កាហ្វេ និងម្រេច!

## ៣. កំហុសឧស្សាហ៍ជួប
- ខ្លាចបឹងយក្សឡោមផ្ទុះវិញ៖ វាជាមាត់ភ្នំភ្លើងផុតរលត់ (Extinct volcano crater) រាប់សែនឆ្នាំហើយ; ភ្នំភ្លើងសកម្មប្រមូលផ្តុំនៅ **ខ្សែក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក (Ring of Fire)** ។`,
    body_en: `## 1. Eruption Styles & Viscosity
Low-silica basaltic magma flows gently (**shield volcanoes**). High-silica sticky magma traps gas pressure, erupting explosively (**composite stratovolcanoes**).

## 2. Cambodia's Basaltic Red Soil & Boeng Yeak Laom
Ancient extinct volcanism created Cambodia's fertile red soil plateaus and Ratanakiri's volcanic crater lake Boeng Yeak Laom.`,
  },
  {
    id: "les-g9-earth-11",
    grade: 9,
    sort_order: 8,
    title_km: "រញ្ជួយដី រលកស៊េអ៊ីស្មិច និងស៊ូណាមិ",
    title_en: "Earthquakes, Seismic Waves & Tsunami Preparedness",
    summary_km: "ចំណុចកំណើត (Focus) vs ចំណុចលើដី (Epicenter) រលក P-S-ផ្ទៃដី មាត្រដ្ឋានរីចទ័រ និងយន្តការកើតស៊ូណាមិ",
    summary_en: "Hypocenter vs epicenter, P/S/Surface wave travel speeds, Richter/Moment magnitude logarithmic scale, and megathrust tsunamis",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-11" },
    body_km: `## ១. កំណើត និងរលករញ្ជួយដី (MoEYS Ch.2 L4)
- **ចំណុចកំណើត (Focus / Hypocenter)៖** ចំណុចក្នុងដីដែលថ្មប្រេះបាក់បញ្ចេញថាមពល។
- **ចំណុចកណ្តាលលើដី (Epicenter)៖** ចំណុចលើផ្ទៃដីត្រង់ពីលើ Focus — រងការបំផ្លាញខ្លាំងជាងគេ!
- **រលកស៊េអ៊ីស្មិច ៣ ប្រភេទ៖**
  1. **រលក P (Primary — បណ្តោយ)៖** លឿនបំផុត ឆ្លងកាត់ទាំង **រឹង រាវ ឧស្ម័ន**។
  2. **រលក S (Secondary — ទទឹង)៖** យឺតជាង P ឆ្លងកាត់តែ **អង្គធាតុរឹង** (ឈប់នៅស្នូលក្រៅរាវ!)។
  3. **រលកផ្ទៃដី (Surface Waves)៖** យឺតជាងគេ តែបំផ្លាញអគារខ្លាំងបំផុត!

## ២. មាត្រដ្ឋានរីចទ័រ (Richter) និងស៊ូណាមិ
- រៀងរាល់ 1 កម្រិតលើមាត្រដ្ឋានរីចទ័រ ($5 \\to 6$) ថាមពលរញ្ជួយដីកើនប្រហែល **៣២ ដង** (និងអំព្លីទុតរលកកើន 10 ដង)។
- **រលកយក្សស៊ូណាមិ (Tsunami)៖** កើតពីរញ្ជួយដីបាតសមុទ្រលើកចុះឡើងរុញទឹកសមុទ្រ — កម្ពុជាស្ថិតនៅលើស្នូលផ្លាកអឺរ៉ាស៊ីស្ថិរភាព ឆ្ងាយពីព្រំដែនផ្លាក។

## ៣. កំហុសឧស្សាហ៍ជួប
- យល់ច្រឡំថា **រលក P** បំផ្លាញផ្ទះខ្លាំងជាងគេ៖ តាមពិត P មកដល់មុនផ្តល់សញ្ញាព្រមាន ឯ **រលកផ្ទៃដី** រំញ័របំផ្លាញសំណង់ខ្លាំងបំផុត!`,
    body_en: `## 1. Seismic Waves
- **P-waves:** Fastest longitudinal waves traveling through solids and liquids.
- **S-waves:** Slower transverse waves passing **only through solids** (proving Earth's outer core is liquid!).
- **Surface waves:** Slowest yet cause the strongest building damage.

## 2. Magnitude Scaling
Each +1 Richter/Moment step increases wave amplitude 10× and released seismic energy ~32×.`,
  },
  {
    id: "les-g9-earth-u2-exam",
    grade: 9,
    sort_order: 10,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ផ្លាកតិចតូនិច រញ្ជួយដី និងរ៉ែ",
    title_en: "Unit 2 Assessment: Plate Tectonics, Hazards & Minerals",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ២ ៖ ស្រទាប់ផែនដី ព្រំដែនផ្លាក ៣ បំណាក់ស្រុត-ពំនើងផ្នត់ រលក P-S និងធនធានរ៉ែ-ឥន្ធនៈកម្ពុជា",
    summary_en: "Chapter 2 integration quiz covering tectonic plate mechanics, fault-fold forces, seismic wave shadow zones, and Khmer mineral deposits",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-u2-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ២
- **សំបក-ម៉ង់តូ-ស្នូលក្រៅរាវ** (រលក S បាត់នៅស្នូលក្រៅ)។
- **កម្លាំងបង្ហាប់** → ពំនើងផ្នត់ & បំណាក់ស្រុតបញ្ច្រាស | **កម្លាំងទាញញែក** → បំណាក់ស្រុតធម្មតា ។
- **កម្ពុជា៖** ដីក្រហមបាហ្សាល់កំពង់ចាម-រតនគិរី, មាសមណ្ឌលគិរី, ថ្មកំបោរកំពត។`,
    body_en: `## Unit 2 Synthesis
Links mantle convection and boundary forces to folds, faults, seismic S-wave diagnostics, and national mineral wealth.`,
  },

  // Unit 3 Brevet Final Exam (follows upgraded base 01, 04, 05)
  {
    id: "les-g9-earth-u3-exam",
    grade: 9,
    sort_order: 14,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ ផែនដីវិទ្យាប្រឡងឌីប្លូម",
    title_en: "Grade 9 Earth Science Brevet Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាធំបញ្ចប់ថ្នាក់ទី ៩ ៖ ទឹកសាប-ទន្លេសាប ផ្លាកតិចតូនិច-រញ្ជួយដី-រ៉ែ បរិយាកាស-អូហ្សូន 3R និងការកើនកម្ដៅសកល",
    summary_en: "Complete MoEYS Grade 9 Brevet Earth Science capstone synthesizing Hydrology, Plate Tectonics & Hazards, Ozone/Waste 3R, and Global Warming",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-u3-exam" },
    body_km: `## ១. ផែនទីរំលឹកវិញ្ញាសាប្រឡងឌីប្លូម ផែនដីវិទ្យា ថ្នាក់ទី ៩
1. **ទឹកសាប & ទន្លេសាប៖** $97\\%$ ប្រៃ / $<1\\%$ ទឹកសាបលើដី, អឺត្រូហ្វីកាស្យុង, រោងចក្រទឹកស្អាត ៤ ជំហាន។
2. **ចលនាផែនដី & រ៉ែ៖** ចរន្តសំហួតម៉ង់តូ, ផ្លាកបុក-ញែក-រអិល, រលក P vs S, ធនធានរ៉ែកម្ពុជា។
3. **បរិស្ថានសកល៖** ស្ត្រាតូស្វ៊ែ $O_3$ (ការពារ UV, CFC), សំណល់ 3R (Reduce > Reuse > Recycle), អាល់បេដូ និងឥទ្ធិពលផ្ទះកញ្ចក់ $\\text{CO}_2/\\text{CH}_4$ ។`,
    body_en: `## Grade 9 Earth Science Brevet Final Exam
National Diploma mastery synthesis across Hydrology, Geodynamics & Resources, and Atmospheric/Climate Stewardship.`,
  },

  // ============================================================================
  // GRADE 9 HISTORY EXPANDED MASTERY ROADMAP (MOEYS CH.1–3 + BREVET)
  // ============================================================================

  // Unit 1: World Wars & Peace Organizations (follows upgraded base 01)
  {
    id: "les-g9-hist-03",
    grade: 9,
    sort_order: 2,
    title_km: "វិបត្តិសេដ្ឋកិច្ច ១៩២៩ និងសង្គ្រាមលោកលើកទី ២ (១៩៣៩–១៩៤៥)",
    title_en: "The 1929 Great Depression & World War II (1939–1945)",
    summary_km: "វិបត្តិសេដ្ឋកិច្ចពិភពលោក ១៩២៩ ការងើបឡើងរបបផ្តាច់ការហ្វាស៊ីស សម្ព័ន្ធមិត្ត vs អ័ក្ស និងផលវិបាកនៅអាស៊ីអាគ្នេយ៍",
    summary_en: "1929 Wall Street crash, rise of Axis fascism (Hitler/Mussolini/Imperial Japan), Allied victory, and decolonization sparks in Asia",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-03" },
    body_km: `## ១. វិបត្តិសេដ្ឋកិច្ចឆ្នាំ ១៩២៩ និងរបបផ្តាច់ការ (MoEYS Ch.1 L2)
- ថ្ងៃទី **២៤ តុលា ១៩២៩ (Black Thursday)** ផ្សារភាគហ៊ុនញូវយ៉កដួលរលំ បង្កើតភាពអត់ការងារធ្វើរាប់សិបលាននាក់ជុំវិញពិភពលោក។
- វិបត្តិនេះជំរុញឱ្យរបបផ្តាច់ការឈ្លានពានងើបឡើង៖ ណាស៊ី **Adolf Hitler** (អាល្លឺម៉ង់), ហ្វាស៊ីស **Benito Mussolini** (អ៊ីតាលី) និងយោធានិយម **ជប៉ុន** បង្កើត **បក្សសម្ព័ន្ធអ័ក្ស (Axis Powers)**។

## ២. សង្គ្រាមលោកលើកទី ២ (១៩៣៩–១៩៤៥) និងអាស៊ីអាគ្នេយ៍
- **១ កញ្ញា ១៩៣៩៖** អាល្លឺម៉ង់វាយលុកប៉ូឡូញ → អង់គ្លេស និងបារាំងប្រកាសសង្គ្រាម (ភាគី **សម្ព័ន្ធមិត្ត Allies:** អង់គ្លេស-បារាំង-សូវៀត-អាមេរិក)។
- **១៩៤១–១៩៤៥៖** ជប៉ុនវាយ Pearl Harbor និងកាន់កាប់អាស៊ីអាគ្នេយ៍ (ឥណ្ឌូចិន បារាំងត្រូវជប៉ុនផ្តួលរំលំនៅ **៩ មីនា ១៩៤៥**)។
- **លទ្ធផល៖** អាល្លឺម៉ង់ចុះចាញ់ខែឧសភា ១៩៤៥; ជប៉ុនចុះចាញ់ខែសីហា ១៩៤៥ ក្រោយគ្រាប់បែកបរមាណូ Hiroshima និង Nagasaki (មនុស្សស្លាប់ជាង ៦០ លាននាក់ — ជំរុញចលនាទាមទារឯករាជ្យអាស៊ីអាគ្នេយ៍!)។`,
    body_en: `## 1. Great Depression & Axis Rise
The 1929 economic crash fueled aggressive regimes in Germany, Italy, and Imperial Japan against the Allied democracies and Soviet Union.

## 2. WWII Outcome & Asian Decolonization
Beginning September 1, 1939 and ending in August 1945 after over 60 million deaths, WWII shattered European colonial prestige and ignited Southeast Asian independence movements.`,
  },
  {
    id: "les-g9-hist-04",
    grade: 9,
    sort_order: 3,
    title_km: "អង្គការសហប្រជាជាតិ (UN) និងសមាគមអាស៊ាន (ASEAN)",
    title_en: "The United Nations (UN) & ASEAN Regional Cooperation",
    summary_km: "កំណើត UN ២៤ តុលា ១៩៤៥ ស្ថាប័នស្នូលទាំង ៦ សេចក្តីប្រកាសទីក្រុងបាងកក ១៩៦៧ និងកម្ពុជាជាសមាជិកអាស៊ានទី ១០ (១៩៩៩)",
    summary_en: "UN 1945 founding & 6 principal organs, Cambodia UN peacekeeping, ASEAN 1967 Bangkok Declaration, and Cambodia's 1999 entry",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-04" },
    body_km: `## ១. អង្គការសហប្រជាជាតិ (UN — ២៤ តុលា ១៩៤៥) (MoEYS Ch.1 L4)
- បង្កើតនៅ San Francisco (៥១ ប្រទេសដំបូង; កម្ពុជាចូលជាសមាជិកថ្ងៃទី **១៤ ធ្នូ ១៩៥៥**) ដើម្បីរក្សាសន្តិភាពពិភពលោក លើកស្ទួយសិទ្ធិមនុស្ស និងអភិវឌ្ឍន៍។
- **ស្ថាប័នស្នូល ៦：** មហាសន្និបាត, **ក្រុមប្រឹក្សាសន្តិសុខ** (៥ សមាជិកអចិន្ត្រៃយ៍មានសិទ្ធិ Veto៖ អាមេរិក អង់គ្លេស បារាំង រុស្ស៊ី ចិន), ក្រុមប្រឹក្សាសេដ្ឋកិច្ច-សង្គម, តុលាការយុត្តិធម៌អន្តរជាតិ (ICJ — កាត់ក្តីប្រាសាទព្រះវិហារ ១៩៦២ ជូនកម្ពុជា!), អគ្គលេខាធិការដ្ឋាន។
- កម្ពុជាបច្ចុប្បន្នបញ្ជូនទ័ព **មួកខៀវ UN** ទៅបេសកកម្មដោះមីន និងរក្សាសន្តិភាពនៅអាហ្វ្រិក និងមជ្ឈិមបូព៌ា!

## ២. សមាគមអាស៊ាន (ASEAN — ៨ សីហា ១៩៦៧) (MoEYS Ch.1 L5)
- បង្កើតតាម **សេចក្តីប្រកាសទីក្រុងបាងកក** ដោយស្ថាបនិក **៥ ប្រទេស** (ឥណ្ឌូណេស៊ី ម៉ាឡេស៊ី ហ្វីលីពីន សិង្ហបុរី ថៃ)។
- **៣០ មេសា ១៩៩៩៖** **កម្ពុជាចូលជាសមាជិកទី ១០** នៃអាស៊ាន ឈរលើសសរស្តម្ភ ៣៖ នយោបាយ-សន្តិសុខ, សេដ្ឋកិច្ច (AEC), និងសង្គម-វប្បធម៌។`,
    body_en: `## 1. United Nations (Oct 24, 1945)
Headquartered in New York, the UN unites nations to prevent war. Cambodia joined Dec 14, 1955, benefited from the 1962 ICJ Preah Vihear ruling, hosted UNTAC (1992–93), and contributes UN Blue Helmet peacekeepers globally.

## 2. ASEAN (Aug 8, 1967)
Founded by 5 Southeast Asian nations in Bangkok; **Cambodia joined as the 10th member on 30 April 1999**.`,
  },
  {
    id: "les-g9-hist-u1-exam",
    grade: 9,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ សង្គ្រាមលោក អង្គការ UN និងអាស៊ាន",
    title_en: "Unit 1 Assessment: World Wars, UN & ASEAN",
    summary_km: "វិញ្ញាសាជំពូក ១ ៖ ប្រៀបធៀប WWI-WWII មូលហេតុបរាជ័យសង្គមប្រជាជាតិ តួនាទី UN និងកម្ពុជាក្នុងអាស៊ាន",
    summary_en: "Chapter 1 exam integrating WWI/WWII turning points, Versailles vs. UN institutions, and ASEAN integration milestones",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-u1-exam" },
    body_km: `## ១. កាលប្បវត្តិសំខាន់ជំពូកទី ១
- **១៩១៤–១៩១៨:** សង្គ្រាមលោកលើកទី ១ (វែរសៃ ១៩១៩ → សង្គមប្រជាជាតិ)។
- **១៩៣៩–១៩៤៥:** សង្គ្រាមលោកលើកទី ២ (សម្ព័ន្ធមិត្តឈ្នះអ័ក្ស)។
- **២៤ តុលា ១៩៤៥:** បង្កើត UN (កម្ពុជាចូល **១៤ ធ្នូ ១៩៥៥**) | **៨ សីហា ១៩៦៧:** អាស៊ាន (កម្ពុជាចូល **៣០ មេសា ១៩៩៩**) ។`,
    body_en: `## Unit 1 Timeline Checkpoint
Synthesizes 1914–1945 global conflicts alongside Cambodia's 1955 UN and 1999 ASEAN accessions.`,
  },

  // Unit 2: Modern Cambodian History 1863–Present (follows upgraded base 02)
  {
    id: "les-g9-hist-05",
    grade: 9,
    sort_order: 6,
    title_km: "សម័យសង្គមរាស្ត្រនិយម (១៩៥៥–១៩៧០)",
    title_en: "The Sangkum Reastr Niyum Era (1955–1970)",
    summary_km: "សមិទ្ធផលយុគមាសអប់រំ-សុខាភិបាល-ស្ថាបត្យកម្ម វណ្ណ មូលីវណ្ណ នយោបាយអព្យាក្រឹត ប្រាសាទព្រះវិហារ ១៩៦២ និងការវិវត្តដល់ ១៩៧០",
    summary_en: "Sangkum nation-building, schools & university boom, Vann Molyvann architecture, 1962 ICJ Preah Vihear victory, neutrality, and late-1960s tensions",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-05" },
    body_km: `## ១. កំណើត និងសមិទ្ធផលអភិវឌ្ឍន៍ (MoEYS Ch.2 L2)
ក្រោយដាក់រាជ្យថ្វាយព្រះបិតា ព្រះបាទ **នរោត្តម សីហនុ** បង្កើតចលនា **សង្គមរាស្ត្រនិយម** (២៣ មីនា ១៩៥៥) ឈ្នះឆ្នោតគ្រប់អាសនៈ៖
- **អប់រំ & សុខាភិបាល៖** បង្កើនថវិកាជាតិជាង ២០% លើការអប់រំ កសាងសាលាបឋម-វិទ្យាល័យទូទាំងខេត្ត និងសាកលវិទ្យាល័យ ៩ (RUMP/RUPP, ITC តិចណូ...)។
- **ស្ថាបត្យកម្មខ្មែរទំនើប (លោកតា វណ្ណ មូលីវណ្ណ)៖** ពហុកីឡដ្ឋានជាតិអូឡាំពិក, សាលមហោស្រពចតុមុខ, វិមានឯករាជ្យ, កំពង់ផែស្វយ័តក្រុងព្រះសីហនុ។
- **ការទូត & អធិបតេយ្យ៖** អនុវត្ត **នយោបាយអព្យាក្រឹត** មិនចូលបក្សសម្ព័ន្ធ (ទីក្រុងបានឌុង ១៩៥៥) និង **ឈ្នះក្តីប្រាសាទព្រះវិហារនៅតុលាការ ICJ ថ្ងៃទី ១៥ មិថុនា ១៩៦២**!

## ២. បញ្ហាប្រឈមចុងទសវត្សរ៍ ១៩៦០
វិបត្តិសេដ្ឋកិច្ច សង្គ្រាមវៀតណាមឆ្លងព្រំដែន (ផ្លូវលំហូជីមិញ-ទម្លាក់គ្រាប់បែកអាមេរិក) និងការបែកបាក់នយោបាយផ្ទៃក្នុងនាំឱ្យមានរដ្ឋប្រហារថ្ងៃ ១៨ មីនា ១៩៧០ ។`,
    body_en: `## 1. Golden Age Infrastructure & Neutrality
Founded in 1955 under Prince Norodom Sihanouk, Sangkum rapidly expanded schools, universities, Sihanoukville deepwater port, and Vann Molyvann's New Khmer Architecture, while winning the June 15, 1962 ICJ Preah Vihear ruling.

## 2. Pressures Ending the Era
Cold War Vietnam spillover and domestic political polarization triggered the March 18, 1970 crisis.`,
  },
  {
    id: "les-g9-hist-06",
    grade: 9,
    sort_order: 7,
    title_km: "សម័យសាធារណរដ្ឋខ្មែរ (១៩៧០–១៩៧៥) និងសង្គ្រាមស៊ីវិល",
    title_en: "The Khmer Republic (1970–1975) & Civil War Crisis",
    summary_km: "រដ្ឋប្រហារ ១៨ មីនា ១៩៧០ របបលន់ នល់ រណសិរ្ស FUNK ការទម្លាក់គ្រាប់បែកលើជនបទ និងការដួលរលំ ១៧ មេសា ១៩៧៥",
    summary_en: "March 18, 1970 Lon Nol coup, US B-52 rural bombing devastation, civil war inflation & refugee flight, and collapse on April 17, 1975",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-06" },
    body_km: `## ១. រដ្ឋប្រហារ ១៨ មីនា ១៩៧០ និងសង្គ្រាមផ្ទៃក្នុង (MoEYS Ch.2 L3)
- **១៨ មីនា ១៩៧០៖** ឧត្តមសេនីយ៍ **លន់ នល់** និងទ្រង់ ស៊ីសុវត្ថិ សិរិមតៈ ធ្វើរដ្ឋប្រហារទម្លាក់សម្តេច នរោត្តម សីហនុ រួចប្រកាសបង្កើត **សាធារណរដ្ឋខ្មែរ (៩ តុលា ១៩៧០)**។
- **សម្តេច សីហនុ** បង្កើតរណសិរ្សរួបរួមជាតិកម្ពុជា (FUNK) នៅប៉េកាំងដើម្បីតស៊ូ។
- កម្ពុជាធ្លាក់ក្នុងសង្គ្រាមស៊ីវិលដ៏សាហាវ រួមផ្សំនឹងការទម្លាក់គ្រាប់បែក B-52 របស់អាមេរិកលើតំបន់ជនបទ (បំផ្លាញភូមិ-ស្រែ និងបង្កគ្រាប់មិនទាន់ផ្ទុះ UXO!)។

## ២. ការដួលរលំ (១៧ មេសា ១៩៧៥)
ប្រជាជនរាប់លាននាក់រត់ភៀសខ្លួនចូលភ្នំពេញ (ឡើងដល់ជាង ២ លាននាក់) អតិផរណាហក់ឡើងខ្លាំង អំពើពុករលួយ និងការកាត់ផ្តាច់ផ្លូវដឹកនាំ — កងទ័ពសាធារណរដ្ឋខ្មែរចុះចាញ់នៅ **ថ្ងៃទី ១៧ ខែមេសា ឆ្នាំ ១៩៧៥** ។`,
    body_en: `## 1. March 18, 1970 Coup & Civil War
General Lon Nol ousted Prince Sihanouk and proclaimed the Khmer Republic (Oct 1970), plunging Cambodia into five years of civil war compounded by heavy rural B-52 bombing.

## 2. Collapse on April 17, 1975
Hyperinflation, siege isolation, and refugee overcrowding in Phnom Penh led to the Republic's collapse on April 17, 1975.`,
  },
  {
    id: "les-g9-hist-07",
    grade: 9,
    sort_order: 8,
    title_km: "របបកម្ពុជាប្រជាធិបតេយ្យ (១៩៧៥–១៩៧៩) និងថ្ងៃជ័យជម្នះ ៧ មករា",
    title_en: "Democratic Kampuchea (1975–1979) & Jan 7 Liberation",
    summary_km: "ជម្លៀសប្រជាជនពីទីក្រុង «ឆ្នាំសូន្យ» លុបបំបាត់រូបិយវត្ថុ-សាសនា-សាលា ទួលស្លែង S-21 អំពើប្រល័យពូជសាសន៍ និងជ័យជម្នះ ៧ មករា ១៩៧៩",
    summary_en: "Year Zero city evacuations, abolition of money/schools/religion, S-21 genocide memory, and liberation on January 7, 1979",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-07" },
    body_km: `## ១. សោកនាដកម្មរបបខ្មែរក្រហម (៣ ឆ្នាំ ៨ ខែ ២០ ថ្ងៃ) (MoEYS Ch.2 L4)
ដឹកនាំដោយ **ប៉ុល ពត** (អង្គការ) ប្រកាសអនុវត្ត «ឆ្នាំសូន្យ» បំផ្លាញរចនាសម្ព័ន្ធសង្គមទាំងមូល៖
- **ជម្លៀសប្រជាជនទាំងអស់ចេញពីទីក្រុងភ្នំពេញ និងទីប្រជុំជន** ឱ្យធ្វើពលកម្មធ្ងន់តាមសហករណ៍ជនបទ។
- **លុបបំបាត់៖** ប្រាក់រៀល-ទីផ្សារ, កម្មសិទ្ធិឯកជន, សាលារៀន-មន្ទីរពេទ្យទំនើប និងសាសនាព្រះពុទ្ធ (បំផ្លាញវត្តអារាម ផ្សឹកព្រះសង្ឃ)។
- **ការសម្លាប់រង្គាល៖** មន្ទីរឃុំឃាំងទួលស្លែង **S-21** និងវាលពិឃាដជើងឯក បណ្តាលឱ្យប្រជាជនស្លូតត្រង់ជិត **១.៧ ទៅ ២ លាននាក់** បាត់បង់ជីវិតដោយការសម្លាប់ អត់អាហារ និងជំងឺ!

## ២. ថ្ងៃរំដោះ ៧ មករា ១៩៧៩ និងយុត្តិធម៌ ECCC
រណសិរ្សសាមគ្គីសង្គ្រោះជាតិកម្ពុជា (បង្កើត ២ ធ្នូ ១៩៧៨) ដោយកិច្ចសហការកងទ័ពស្ម័គ្រចិត្តវៀតណាមបានវាយរំដោះប្រទេសនៅ **ថ្ងៃទី ៧ មករា ១៩៧៩** — ក្រោយមក អ.វ.ត.ក (ECCC) កាត់ទោសមេដឹកនាំកំពូលខ្មែរក្រហមផ្តល់យុត្តិធម៌ដល់ជនរងគ្រោះ និងទប់ស្កាត់កុំឱ្យកើតឡើងវិញ!`,
    body_en: `## 1. Democratic Kampuchea (Apr 1975 – Jan 1979)
Under Pol Pot's Angkar regime, cities were emptied, currency/schools/pagodas abolished, and ~1.7–2 million Cambodians perished from forced labor, starvation, and executions (such as S-21 Tuol Sleng).

## 2. Liberation & Historical Justice
The United Front (FUNSK) liberated Phnom Penh on **7 January 1979**, and the UN-backed ECCC tribunal later prosecuted top regime leaders for genocide and crimes against humanity.`,
  },
  {
    id: "les-g9-hist-08",
    grade: 9,
    sort_order: 9,
    title_km: "ការស្តារជាតិ កិច្ចព្រមព្រៀងប៉ារីស (១៩៩១) និងនយោបាយឈ្នះ-ឈ្នះ",
    title_en: "Reconstruction, 1991 Paris Peace Accords & Win-Win Peace",
    summary_km: "ការកសាងជាតិពីបាតដៃទទេ ១៩៧៩-៩១ កិច្ចព្រមព្រៀងសន្តិភាពប៉ារីស ២៣ តុលា ១៩៩១ UNTAC ១៩៩៣ និងនយោបាយឈ្នះ-ឈ្នះ ១៩៩៨",
    summary_en: "1979–91 reconstruction, 23 October 1991 Paris Peace Agreements, 1993 Constitution & Kingdom restoration, and 1998 Win-Win full integration",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-08" },
    body_km: `## ១. ការស្តារប្រទេសពីបាតដៃទទេ (១៩៧៩–១៩៩១) (MoEYS Ch.2 L5)
រដ្ឋាភិបាលសាធារណរដ្ឋប្រជាមានិតកម្ពុជា (ក្រោយមក រដ្ឋកម្ពុជា ១៩៨៩) បើកសាលារៀន-មន្ទីរពេទ្យ-វត្តអារាមឡើងវិញ បោះពុម្ពប្រាក់រៀលឡើងវិញ (១៩៨០) និងស្តារសេដ្ឋកិច្ចគ្រួសារ ។

## ២. កិច្ចព្រមព្រៀងសន្តិភាពប៉ារីស និងព្រះរាជាណាចក្រកម្ពុជាទី ២
- **២៣ តុលា ១៩៩១៖** ភាគីខ្មែរទាំង ៤ និងប្រទេស ១៨ ចុះហត្ថលេខាលើ **កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស** បញ្ចប់ជម្លោះអន្តរជាតិ និងរៀបចំអាជ្ញាធរបណ្តោះអាសន្ន UN (**UNTAC ១៩៩២–១៩៩៣**)។
- **២៤ កញ្ញា ១៩៩៣៖** ប្រកាសប្រើប្រាស់ **រដ្ឋធម្មនុញ្ញប្រជាធិបតេយ្យសេរីពហុបក្ស** និងស្តារ **ព្រះរាជាណាចក្រកម្ពុជាទី ២** ក្រោមព្រះរាជបល្ល័ង្កព្រះបាទ នរោត្តម សីហនុ។
- **២៩ ធ្នូ ១៩៩៨៖** **នយោបាយឈ្នះ-ឈ្នះ (Win-Win Policy)** ផ្តួចផ្តើមដោយសម្តេច ហ៊ុន សែន បញ្ចប់អង្គការចាត់តាំងនយោបាយ-យោធាខ្មែរក្រហមដោយគ្មានការបង្ហូរឈាម នាំមកនូវ **សន្តិភាព និងឯកភាពទឹកដីពេញលេញលើកដំបូងក្នុងប្រវត្តិសាស្ត្រសម័យទំនើប**!`,
    body_en: `## 1. Peace Agreements & Constitutional Restoration
After 1979–91 rebuilding, all factions signed the **23 October 1991 Paris Peace Accords**, leading to UN-supervised 1993 elections and Cambodia's democratic 1993 Constitution.

## 2. Complete Integration (1998 Win-Win Policy)
Completed on 29 December 1998, the Win-Win Policy ended decades of civil conflict peacefully, ushering in sustained national unity and economic growth.`,
  },
  {
    id: "les-g9-hist-u2-exam",
    grade: 9,
    sort_order: 10,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ប្រវត្តិសាស្ត្រកម្ពុជា ១៨៦៣–បច្ចុប្បន្ន",
    title_en: "Unit 2 Assessment: Modern Cambodian History (Brevet)",
    summary_km: "វិញ្ញាសាឌីប្លូមជំពូក ២ ៖ កាលប្បវត្តិប្រវត្តិសាស្ត្រខ្មែរពី ១៨៦៣, ១៩៥៣, ១៩៥៥-៧០, ១៩៧០-៧៥, ១៩៧៥-៧៩, ១៩៩១ និង ១៩៩៨",
    summary_en: "Brevet Unit 2 capstone verifying causal links and key dates across every modern Cambodian historical regime",
    xp_reward: 55,
    estimated_minutes: 28,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-u2-exam" },
    body_km: `## ១. កាលប្បវត្តិមាសប្រឡងឌីប្លូម (១៨៦៣–១៩៩៨)
- **១១ សីហា ១៨៦៣：** អាណាព្យាបាលបារាំង | **៩ វិច្ឆិកា ១៩៥៣：** ឯករាជ្យជាតិ
- **១៥ មិថុនា ១៩៦២：** ឈ្នះក្តីព្រះវិហារ (ICJ) | **១៨ មីនា ១៩៧០：** រដ្ឋប្រហារលន់ នល់
- **១៧ មេសា ១៩៧៥ – ៧ មករា ១៩៧៩：** របបប្រល័យពូជសាសន៍ខ្មែរក្រហម
- **២៣ តុលា ១៩៩១：** សន្តិភាពប៉ារីស | **២៤ កញ្ញា ១៩៩៣：** រដ្ឋធម្មនុញ្ញថ្មី | **២៩ ធ្នូ ១៩៩៨：** សន្តិភាពឈ្នះ-ឈ្នះពេញលេញ ។`,
    body_en: `## Unit 2 Essential Chronology
Consolidates Cambodia's sovereignty arc from protectorate and independence through tragedy to Paris Peace and full national unity.`,
  },

  // Unit 3: Regional ASEAN History & Brevet Capstone (MoEYS Ch.3 L1–5)
  {
    id: "les-g9-hist-09",
    grade: 9,
    sort_order: 11,
    title_km: "ឥណ្ឌូណេស៊ី និងម៉ាឡេស៊ី ៖ ពីអាណានិគមទៅរដ្ឋឯករាជ្យ",
    title_en: "Indonesia & Malaysia: From Colonialism to Independence",
    summary_km: "អាណានិគមហូឡង់នៅឥណ្ឌូណេស៊ី (Sukarno ១៧ សីហា ១៩៤៥, ប៉ាន់កាស៊ីឡា) និងអាណានិគមអង់គ្លេសនៅម៉ាឡេស៊ី (Tunku Abdul Rahman ១៩៥៧–៦៣)",
    summary_en: "Sukarno's 1945 Indonesian independence struggle & Pancasila vs Tunku Abdul Rahman's 1957–63 Malaysian federation transition",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-09" },
    body_km: `## ១. ប្រទេសឥណ្ឌូណេស៊ី (ប្រជាជាតិកោះធំបំផុតក្នុងអាស៊ាន) (MoEYS Ch.3 L1)
- ធ្លាប់ស្ថិតក្រោមអាណានិគម **ហូឡង់** (Dutch East Indies) ជាង ៣០០ ឆ្នាំ និងត្រូវជប៉ុនកាន់កាប់ឆ្នាំ ១៩៤២–៤៥។
- **១៧ សីហា ១៩៤៥៖** លោក **ស៊ូកាណូ (Sukarno)** និង **ម៉ូហាម៉ាត់ ហាតា** ប្រកាសឯករាជ្យ (ហូឡង់ប្រឆាំងទាល់ដល់ឆ្នាំ **១៩៤៩** ទើបទទួលស្គាល់) ដោយឈរលើគោលការណ៍ ៥ យ៉ាង **ប៉ាន់កាស៊ីឡា (Pancasila)** ៖ «ឯកភាពក្នុងភាពចម្រុះ»។

## ២. ប្រទេសម៉ាឡេស៊ី (MoEYS Ch.3 L2)
- ធ្លាប់ស្ថិតក្រោមអាណានិគម **អង់គ្លេស** (សម្បូររ៉ែសំណប៉ាហាំង និងកៅស៊ូ)។
- **៣១ សីហា ១៩៥៧៖** ទទួលឯករាជ្យដោយសន្តិវិធីដឹកនាំដោយលោក **Tunku Abdul Rahman** (បិតាឯករាជ្យម៉ាឡេស៊ី)។
- **១៦ កញ្ញា ១៩៦៣៖** បង្កើត **សហព័ន្ធម៉ាឡេស៊ី** (រួមបញ្ចូលសាបា និងសារ៉ាវ៉ាក់លើកោះប័រណេអូ; សិង្ហបុរីចូលរួម ១៩៦៣–៦៥)។`,
    body_en: `## 1. Indonesia (Dutch East Indies)
Proclaimed independence under Sukarno on **17 August 1945**, achieving Dutch recognition in 1949 under the unifying **Pancasila** principles across thousands of islands.

## 2. Malaysia (British Malaya)
Gained peaceful independence on **31 August 1957** under Tunku Abdul Rahman and expanded into the Federation of Malaysia on **16 September 1963**.`,
  },
  {
    id: "les-g9-hist-10",
    grade: 9,
    sort_order: 12,
    title_km: "ប្រទេសសិង្ហបុរី ៖ កំណើតរដ្ឋទំនើប និងការអភិវឌ្ឍសេដ្ឋកិច្ច",
    title_en: "Singapore: Independence & Economic Transformation",
    summary_km: "ស្ថានីយ៍ពាណិជ្ជកម្ម Raffles ១៨១៩ ការចាកចេញពីម៉ាឡេស៊ី ៩ សីហា ១៩៦៥ និងការអភិវឌ្ឍក្រោមការដឹកនាំរបស់ Lee Kuan Yew",
    summary_en: "1965 separation from Malaysia, Lee Kuan Yew's meritocracy, anti-corruption, port/finance strategy, and human capital investment",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-10" },
    body_km: `## ១. ពីកោះតូចក្រោមអាណានិគមដល់រដ្ឋឯករាជ្យ (MoEYS Ch.3 L3)
- ចក្រភពអង់គ្លេស (Stamford Raffles, ១៨១៩) អភិវឌ្ឍសិង្ហបុរីនៅច្រកម៉ាឡាកាជាកំពង់ផែពាណិជ្ជកម្ម។
- ចូលរួមក្នុងសហព័ន្ធម៉ាឡេស៊ីឆ្នាំ ១៩៦៣ ប៉ុន្តែដោយភាពខុសគ្នាផ្នែកនយោបាយ-សេដ្ឋកិច្ច បានចាកចេញជារដ្ឋឯករាជ្យនៅថ្ងៃទី **៩ សីហា ១៩៦៥** ។

## ២. កត្តានាំសិង្ហបុរីក្លាយជា «នាគសេដ្ឋកិច្ចអាស៊ី»
ទោះបី **គ្មានធនធានរ៉ែ ប្រេងកាត ឬដីកសិកម្មធំ** នាយករដ្ឋមន្ត្រី **លី ក្វាន់យូ (Lee Kuan Yew)** បានប្រែសិង្ហបុរីពីប្រទេសកំពុងអភិវឌ្ឍទៅជាប្រទេសអភិវឌ្ឍន៍តាមរយៈ៖
1. **ធនធានមនុស្ស និងអប់រំ STEM-ភាសាអង់គ្លេស** កម្រិតខ្ពស់។
2. **អភិបាលកិច្ចស្អាតស្អំ នីតិរដ្ឋ និងប្រឆាំងអំពើពុករលួយដាច់ខាត**។
3. ប្រើទីតាំងយុទ្ធសាស្ត្រកំពង់ផែអន្តរជាតិ និងមជ្ឈមណ្ឌលហិរញ្ញវត្ថុទាក់ទាញវិនិយោគបរទេស!`,
    body_en: `## 1. Birth of Singapore (9 August 1965)
Separating from Malaysia in 1965 with scarce land and zero natural minerals, Singapore turned its Strait of Malacca port location into a strength.

## 2. Pillars of Rapid Development
Under Lee Kuan Yew, strict anti-corruption rule of law, bilingual technical education, and open trade transformed Singapore into a global financial hub.`,
  },
  {
    id: "les-g9-hist-11",
    grade: 9,
    sort_order: 13,
    title_km: "ប្រទេសថៃ និងវៀតណាម ៖ ប្រវត្តិសាស្ត្រសម័យទំនើបក្នុងតំបន់",
    title_en: "Thailand & Vietnam: Modern Regional History",
    summary_km: "កំណែទម្រង់រក្សាឯករាជ្យថៃ (រ៉ាម៉ាទី ៥, បដិវត្តន៍ ១៩៣២) និងប្រវត្តិវៀតណាម (ហូជីមិញ ១៩៤៥, ឌៀនបៀនភូ ១៩៥៤, បង្រួបបង្រួម ១៩៧៥, ដូយម៉ឺយ ១៩៨៦)",
    summary_en: "Thailand's non-colonized diplomacy & 1932 constitutional shift vs Vietnam's 1945–1975 independence/unification & 1986 Doi Moi reforms",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-11" },
    body_km: `## ១. ប្រទេសថៃ (សៀម) ៖ រក្សាឯករាជ្យ និងរដ្ឋធម្មនុញ្ញ ១៩៣២ (MoEYS Ch.3 L4)
- ជាប្រទេស **តែមួយគត់នៅអាស៊ីអាគ្នេយ៍ដែលមិនធ្លាប់ធ្លាក់ក្រោមអាណានិគមអឺរ៉ុប** ដោយសារការធ្វើទំនើបកម្មរបស់ព្រះបាទជូឡាឡុងកន (រ៉ាម៉ាទី ៥) និងការទូតតុល្យភាពអំណាចរវាងអង់គ្លេស (ភូមា-ម៉ាឡេ) និងបារាំង (ឥណ្ឌូចិន)។
- **២៤ មិថុនា ១៩៣២៖** បដិវត្តន៍ដោយសន្តិវិធីផ្លាស់ប្តូរពីរាជាធិបតេយ្យផ្តាច់ការមកជា **រាជាធិបតេយ្យអាស្រ័យរដ្ឋធម្មនុញ្ញ** និងប្តូរឈ្មោះពីសៀមមក **ប្រទេសថៃ** (១៩៣៩)។

## ២. ប្រទេសវៀតណាម (១៩៤៥–បច្ចុប្បន្ន) (MoEYS Ch.3 L5)
- **២ កញ្ញា ១៩៤៥៖** **ហូជីមិញ (Ho Chi Minh)** ប្រកាសឯករាជ្យនៅទីក្រុងហាណូយ; ឈ្នះសមរភូមិ **ឌៀនបៀនភូ (៧ ឧសភា ១៩៥៤)** → កិច្ចព្រមព្រៀងហ្សឺណែវបែងចែកបណ្តោះអាសន្នខាងជើង-ខាងត្បូង (ខ្សែស្របទី ១៧)។
- **៣០ មេសា ១៩៧៥៖** បង្រួបបង្រួមប្រទេសទាំងមូល; **ឆ្នាំ ១៩៨៦** អនុវត្តកំណែទម្រង់សេដ្ឋកិច្ចទីផ្សារ **ដូយម៉ឺយ (Doi Moi)** អភិវឌ្ឍសេដ្ឋកិច្ចយ៉ាងឆាប់រហ័ស ។`,
    body_en: `## 1. Thailand: Uncolonized Sovereignty
King Chulalongkorn's institutional reforms and buffer-state diplomacy between Britain and France preserved independence; the 1932 revolution instituted constitutional monarchy.

## 2. Vietnam: Reunification & Doi Moi
Ho Chi Minh declared independence Sept 2, 1945; the 1954 Dien Bien Phu victory ended French rule, 1975 unified North and South, and 1986 Doi Moi modernized the economy.`,
  },
  {
    id: "les-g9-hist-u3-exam",
    grade: 9,
    sort_order: 14,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ ប្រវត្តិវិទ្យាប្រឡងឌីប្លូម",
    title_en: "Grade 9 History Brevet Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាធំបញ្ចប់ថ្នាក់ទី ៩ ៖ សង្គ្រាមលោកទី ១-២ អង្គការ UN-អាស៊ាន ប្រវត្តិសាស្ត្រកម្ពុជា ១៨៦៣–១៩៩៨ និងប្រទេសជិតខាងអាស៊ីអាគ្នេយ៍",
    summary_en: "Complete MoEYS Grade 9 Brevet History capstone synthesizing World Wars, UN/ASEAN, Modern Cambodia 1863–Present, and ASEAN Neighbors",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-u3-exam" },
    body_km: `## ១. ផែនទីរំលឹកវិញ្ញាសាប្រឡងឌីប្លូម ប្រវត្តិវិទ្យា ថ្នាក់ទី ៩
1. **សង្គ្រាមលោក & សន្តិភាព៖** WWI (១៩១៤–១៨) vs WWII (១៩៣៩–៤៥), UN (២៤ តុលា ១៩៤៥, កម្ពុជា ១៩៥៥), អាស៊ាន (១៩៦៧, កម្ពុជា ៣០ មេសា ១៩៩៩)។
2. **ប្រវត្តិសាស្ត្រកម្ពុជា៖** ១៨៦៣ → ៩ វិច្ឆិកា ១៩៥៣ → សង្គមរាស្ត្រនិយម ១៩៥៥-៧០ (ឈ្នះព្រះវិហារ ១៩៦២) → សាធារណរដ្ឋខ្មែរ ១៩៧០-៧៥ → ខ្មែរក្រហម ១៩៧៥-៧៩ → ៧ មករា ១៩៧៩ → ប៉ារីស ២៣ តុលា ១៩៩១ → រដ្ឋធម្មនុញ្ញ ១៩៩៣ → ឈ្នះ-ឈ្នះ ១៩៩៨។
3. **តំបន់អាស៊ាន៖** ឥណ្ឌូណេស៊ី ១៩៤៥, ម៉ាឡេស៊ី ១៩៥៧/៦៣, សិង្ហបុរី ១៩៦៥, ថៃ (គ្មានអាណានិគម, រដ្ឋធម្មនុញ្ញ ១៩៣២), វៀតណាម ១៩៤៥/១៩៧៥/១៩៨៦។`,
    body_en: `## Grade 9 History Brevet Final Exam
National Diploma mastery synthesis across Global Conflicts, Cambodia's Modern Sovereign Evolution, and ASEAN Comparative History.`,
  },
  // ==========================================
  // GRADE 9 GEOGRAPHY — MoEYS EXPANSIONS & EXAMS
  // ==========================================
  {
    id: "les-g9-geo-03",
    grade: 9,
    sort_order: 106,
    title_km: "ធនធានរ៉ែ ភោគទ្រព្យទេសចរណ៍ធម្មជាតិ និងកសិកម្មកម្ពុជា",
    title_en: "Cambodian Minerals, Natural Tourism Treasures & Agriculture",
    summary_km: "រ៉ែលោហៈ-អលោហៈ ថ្មពិល កៅស៊ូ-ស្រូវ-នេសាទ តំបន់អេកូទេសចរណ៍ និងរចនាសម្ព័ន្ធវិស័យសេដ្ឋកិច្ចទាំង ៣",
    summary_en: "Metallic & non-metallic minerals, agricultural sub-sectors, ecotourism hubs, and Cambodia's 3-sector economic balance",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-03" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភូមិវិទ្យា ថ្នាក់ទី ៩ - ជំពូកទី ១)
- កំណត់ទីតាំងសំខាន់ៗនៃ **ធនធានរ៉ែនៅកម្ពុជា** (មាស ដែក ថ្មកំបោរ បុកស៊ីត ត្បូងថ្ម ប្រេងកាត-ឧស្ម័ន)។
- រៀបរាប់ **ភោគទ្រព្យទេសចរណ៍ធម្មជាតិ** និងសមាសធាតុនៃ **សេដ្ឋកិច្ចកម្ពុជា** (កសិកម្ម ឧស្សាហកម្ម សេវាកម្ម)។

## ២. ធនធានរ៉ែនៅកម្ពុជា (Mineral Resources)
- **រ៉ែលោហៈ៖** មាស (អូរខ្វាវ/មណ្ឌលគិរី រតនគិរី ព្រះវិហារ កំពង់ធំ), ដែក (ភ្នំដែក/ព្រះវិហារ ស្ទឹងត្រែង), បុកស៊ីត (មណ្ឌលគិរី), ស្ពាន់ និងសំណ។
- **រ៉ែអលោហៈ និងត្បូង៖** ថ្មកំបោរសម្រាប់ស៊ីម៉ង់ត៍ (កំពត បាត់ដំបង), ត្បូងទទឹម-ត្បូងកណ្តៀង (ប៉ៃលិន រតនគិរី), ថ្មម៉ាប-ក្រានីត និងប្រេងកាត/ឧស្ម័នក្រោមបាតសមុទ្រឈូងសមុទ្រថៃ។

## ៣. ភោគទ្រព្យទេសចរណ៍ធម្មជាតិ និងវិស័យកសិកម្ម
- **ទេសចរណ៍ធម្មជាតិ (Ecotourism):** ឆ្នេរសមុទ្រ (ព្រះសីហនុ កំពត កែប កោះកុង — «តារារះនាទិសនិរតី»), ជួរភ្នំក្រវាញ-បូកគោ-គូលែន, បឹងទន្លេសាប, តំបន់ផ្សោតទន្លេមេគង្គ (ក្រចេះ-ស្ទឹងត្រែង) និងឧទ្យានជាតិនៅមណ្ឌលគិរី-រតនគិរី (បឹងយក្សឡោម ទឹកធ្លាក់ប៊ូស្រា)។
- **វិស័យសេដ្ឋកិច្ច ៣ (GDP Shares):**
  1. **កសិកម្ម (Primary):** ស្រូវ (៨០%+ នៃផ្ទៃដីដំណាំ), ដំណាំឧស្សាហកម្ម (កៅស៊ូ ស្វាយចន្ទី ដំឡូងមី ម្រេចកំពត), នេសាទទឹកសាប (ទន្លេសាប-មេគង្គ) និងព្រៃឈើ។
  2. **ឧស្សាហកម្ម (Secondary):** កាត់ដេរ សំណង់ ថាមពលវារីអគ្គិសនី និងស៊ីម៉ង់ត៍។
  3. **សេវាកម្ម (Tertiary):** ទេសចរណ៍ ធនាគារ ដឹកជញ្ជូន និងទូរគមនាគមន៍។

## ៤. កំណត់ចំណាំសំខាន់
ប្រព័ន្ធធារាសាស្ត្រ គ្រឿងយន្តកសិកម្ម និងផ្លូវថ្នល់កំពុងបង្វែរកសិកម្មកម្ពុជាពី «កសិកម្មយ៉ាងយឺតដើម្បីចិញ្ចឹមគ្រួសារ» ទៅជា «កសិ-ពាណិជ្ជកម្មសម្រាប់នាំចេញ»។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. **ប៉ៃលិន** ល្បីខាងត្បូងទទឹម/កណ្តៀង; **កំពត-បាត់ដំបង** មានថ្មកំបោរផលិតស៊ីម៉ង់ត៍; **ភ្នំដែក (ព្រះវិហារ)** មានរ៉ែដែក និង **អូរខ្វាវ (មណ្ឌលគិរី)** មានរ៉ែមាសឧស្សាហកម្ម។
2. កម្ពុជាជាសមាជិកនៃក្លឹប «ឆ្នេរសមុទ្រស្អាតជាងគេលើសកលលោក» តាមរយៈឆ្នេរសមុទ្រទាំង ៤ ខេត្តភាគនិរតី។`,
    body_en: `## 1. Mineral Resources & Ecotourism
Cambodia holds metallic minerals (gold in Okvau/Mondulkiri, iron at Phnom Dek/Preah Vihear, bauxite), non-metallic industrial minerals (limestone in Kampot/Battambang), and gems (Pailin/Ratanakiri), alongside UNESCO/ecotourism assets across the Tonle Sap, Southwest Bays, Mekong dolphins, and Cardamom/Kulen ranges.

## 2. Three Economic Sectors
Transitioning workforce from primary agriculture (rice, rubber, cashew, Tonle Sap freshwater fisheries) toward secondary industry and tertiary tourism/services.`,
  },
  {
    id: "les-g9-geo-u1-exam",
    grade: 9,
    sort_order: 109,
    title_km: "វិញ្ញាសាវាយតម្លៃជំពូកទី ១ ៖ ភូមិវិទ្យាកម្ពុជា",
    title_en: "Unit 1 Assessment: Geography of Cambodia",
    summary_km: "រំលឹក និងសាកល្បងសមត្ថភាព៖ ប្រជាសាស្ត្រ ធនធានរ៉ែ ទេសចរណ៍ កសិកម្ម ឧស្សាហកម្ម និងពាណិជ្ជកម្មកម្ពុជា",
    summary_en: "Checkpoint test synthesizing Cambodian demographics, minerals, ecotourism, agriculture, manufacturing, and foreign trade",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-u1-exam" },
    body_km: `## ១. ផែនទីសង្ខេបជំពូកទី ១ (កម្ពុជា)
1. **ប្រជាសាស្ត្រ៖** $>60\\%$ វ័យ $15-64$ ឆ្នាំ (ភាគលាភប្រជាសាស្ត្រ); $\\text{RNI} = \\text{CBR} - \\text{CDR}$; ដង់ស៊ីតេខ្ពស់នៅទំនាបកណ្តាល ទាបនៅខ្ពង់រាបឥសាន។
2. **ធនធានរ៉ែ & ទេសចរណ៍៖** រ៉ែមាស (មណ្ឌលគិរី), ដែក (ព្រះវិហារ), ថ្មកំបោរ (កំពត-បាត់ដំបង), ត្បូង (ប៉ៃលិន); អេកូទេសចរណ៍ឆ្នេរសមុទ្រ (៤ ខេត្ត), បឹងទន្លេសាប និងផ្សោតមេគង្គ។
3. **សេដ្ឋកិច្ច & ពាណិជ្ជកម្ម៖** វិស័យកាត់ដេរ-ស្បែកជើង (GFT), តំបន់ SEZ, កំពង់ផែទឹកជ្រៅក្រុងព្រះសីហនុ និងការធ្វើពិពិធកម្មកសិ-ឧស្សាហកម្ម។`,
    body_en: `## Unit 1 Synthesis: Cambodia
Integrated review across demographic indicators, mineral locations, ecotourism zones, GFT manufacturing, SEZs, and trade corridors.`,
  },
  {
    id: "les-g9-geo-04",
    grade: 9,
    sort_order: 110,
    title_km: "ប្រទេសចិន ៖ សណ្ឋានដី ប្រជាសាស្ត្រ និងកំណែទម្រង់សេដ្ឋកិច្ច",
    title_en: "China: Physical Geography, Population & Economic Reform",
    summary_km: "ជណ្តើរសណ្ឋានដី ៣ ថ្នាក់ ទន្លេហួងហេ-យ៉ាងសេ គោលនយោបាយប្រជាជន និងការក្លាយជារោងចក្រពិភពលោក",
    summary_en: "Three topographical steps, Yellow & Yangtze basins, population policies, and post-1978 coastal Open-Door economic zones",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-04" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភូមិវិទ្យា ថ្នាក់ទី ៩ - ជំពូកទី ២)
- ពណ៌នាសណ្ឋានដីចិនដែលទេរពីលិចទៅកើតជា **ជណ្តើរ ៣ ថ្នាក់** និងទន្លេធំៗ។
- វិភាគការប្រែប្រួលប្រជាសាស្ត្រ និងកំណែទម្រង់សេដ្ឋកិច្ចឆ្នាំ **១៩៧៨** របស់លោក តេង សៀវភីង។

## ២. សណ្ឋានដី ៣ ថ្នាក់ និងបណ្តុំទន្លេ
1. **ថ្នាក់ខ្ពស់បំផុត (ខាងលិច)៖** ខ្ពង់រាបទីបេ (ដំបូលពិភពលោក កម្ពស់ $>4,000\\text{ m}$) និងជួរភ្នំហិមាល័យ។
2. **ថ្នាក់កណ្តាល៖** អាងតារីម វាលខ្សាច់ហ្គោប៊ី និងខ្ពង់រាបឡូស ($1,000-2,000\\text{ m}$)។
3. **ថ្នាក់ទាបបំផុត (ខាងកើត)៖** វាលទំនាបកសិកម្មមានជីជាតិ (ភាគឦសាន វាលទំនាបចិនខាងជើង និងដីសណ្តទន្លេយ៉ាងសេ/គុជ) ជាកន្លែងប្រមូលផ្តុំប្រជាជន $>90\\%$។
- **ទន្លេធំៗ៖** **ទន្លេយ៉ាងសេ (Yangtze / ឆាងជាំង)** វែងជាងគេនៅអាស៊ី និង **ទន្លេហួងហេ (Yellow River)** ដែលដឹកល្បប់ពណ៌លឿង។

## ៣. ប្រជាសាស្ត្រ និងកំណែទម្រង់សេដ្ឋកិច្ច (១៩៧៨)
- **ប្រជាជន $>1.4$ ពាន់លាននាក់៖** ចែកចាយមិនស្មើគ្នា (កកកុញនៅតំបន់ឆ្នេរខាងកើត និងជ្រលងទន្លេ)។ គោលនយោបាយកូនមួយ (១៩៧៩–២០១៥) បានកាត់បន្ថយកំណើនលឿន ប៉ុន្តែបច្ចុប្បន្នប្រឈមនឹងបញ្ហាមនុស្សចាស់កើនឡើង។
- **កំណែទម្រង់ "បើកទ្វារសេដ្ឋកិច្ច" (១៩៧៨):** បង្កើត **តំបន់សេដ្ឋកិច្ចពិសេស (SEZs)** នៅឆ្នេរសមុទ្រ (ស៊ិនជិន ស៊ូហៃ ស៊ាវមិន...) ទាក់ទាញទុនបរទេស និងបច្ចេកវិទ្យា ធ្វើឱ្យចិនក្លាយជាមហាអំណាចផលិតកម្ម និងនាំចេញលំដាប់ពិភពលោក។

## ៤. កសិកម្ម និងថាមពល
- ខាងជើង (ស្ងួតត្រជាក់) ដាំស្រូវសាលី ពោត សណ្តែកសៀង; ខាងត្បូង (សើមមូសុង) ដាំស្រូវ តែ អំពៅ។
- ចិនជាប្រទេសផលិតធ្យូងថ្ម ដែកថែប វារីអគ្គិសនី (ទំនប់ Three Gorges) និងថាមពលព្រះអាទិត្យ/រថយន្តអគ្គិសនីដ៏ធំបំផុត។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. សណ្ឋានដីចិនទេរពីលិចទៅកើត ដូច្នេះទន្លេធំៗហូរពីលិចទៅកើតចូលមហាសមុទ្រប៉ាស៊ីហ្វិក។
2. កំណែទម្រង់ឆ្នាំ ១៩៧៨ បានបើកឆ្នេរសមុទ្រខាងកើតទទួល FDI នាំមុខគេដោយទីក្រុងស៊ិនជិន (Shenzhen)។`,
    body_en: `## 1. Three-Step Topography & River Basins
China slopes eastward from the Tibetan Plateau down through central basins/deserts to fertile eastern monsoon plains fed by the Yangtze (Asia's longest) and Yellow rivers, where > 90% of citizens reside.

## 2. Demographic Shift & 1978 Open-Door Reform
From rapid post-1978 SEZ-led industrialization (Shenzhen, coastal hubs) to high-tech manufacturing, renewables, and managing an aging workforce today.`,
  },
  {
    id: "les-g9-geo-05",
    grade: 9,
    sort_order: 112,
    title_km: "ប្រទេសឥណ្ឌា ៖ សណ្ឋានដី មូសុង ប្រជាជន និងបដិវត្តន៍បៃតង",
    title_en: "India: Relief, Monsoon Climate, Population & Green Revolution",
    summary_km: "ហិមាល័យ-ឥណ្ឌូគង្គា-ដេកង់ អាកាសធាតុមូសុង បញ្ហាប្រជាជន $>1.4$ ពាន់លាន និងបដិវត្តន៍បៃតង",
    summary_en: "Himalayas, Indo-Gangetic Plain, Deccan Plateau, monsoon variability, rapid population growth, and the Green Revolution",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-05" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភូមិវិទ្យា ថ្នាក់ទី ៩ - ជំពូកទី ២)
- បែងចែកសណ្ឋានដី ៣ តំបន់ធំៗរបស់ប្រទេសឥណ្ឌា និងយល់ពីឥទ្ធិពល **ខ្យល់មូសុង**។
- វិភាគកំណើនប្រជាជន និងលទ្ធផលនៃ **បដិវត្តន៍បៃតង (Green Revolution)**។

## ២. សណ្ឋានដី និងអាកាសធាតុមូសុង
1. **ជួរភ្នំហិមាល័យ (ភាគខាងជើង)៖** ជារបាំងការពារខ្យល់ត្រជាក់ពីអាស៊ីកណ្តាល និងជាប្រភពទឹកទន្លេធំៗ (គង្គា ឥណ្ឌុស ព្រហ្មបុត្រ)។
2. **វាលទំនាបឥណ្ឌូ-គង្គា (កណ្តាល)៖** ដីល្បប់មានជីជាតិបំផុត ប្រមូលផ្តុំប្រជាជន និងកសិកម្មស្នូល។
3. **ខ្ពង់រាបដេកង់ (ភាគខាងត្បូង)៖** ឧបទ្វីបត្រីកោណអមដោយជួរភ្នំ Ghats ខាងកើត-លិច សម្បូររ៉ែដែក ធ្យូងថ្ម និងដីខ្មៅដាំកប្បាស។
- **អាកាសធាតុ៖** មូសុងនិរតី (ខែមិថុនា–កញ្ញា) នាំភ្លៀងធ្លាក់យ៉ាងសំខាន់សម្រាប់កសិកម្ម ប៉ុន្តែអាចបង្កទឹកជំនន់ ឬគ្រោះរាំងស្ងួតប្រសិនបើខ្យល់យឺត។

## ៣. ប្រជាសាស្ត្រឥណ្ឌា
- បច្ចុប្បន្នឥណ្ឌាមានប្រជាជន **ច្រើនជាងគេលើពិភពលោក ($>1.42$ ពាន់លាននាក់)** ជាមួយរចនាសម្ព័ន្ធវ័យក្មេងច្រើន (ភាគលាភប្រជាសាស្ត្រ) ផ្ទុយពីចិនដែលកំពុងចាស់ទុំលឿន។
- បញ្ហាប្រឈម៖ វិសមភាពសង្គម-សេដ្ឋកិច្ច ទីក្រុងចង្អៀតណែន (មុំបៃ ដេលី កាល់កាតា) និងការបង្កើតការងារឱ្យយុវជន។

## ៤. បដិវត្តន៍បៃតង (Green Revolution)
ចាប់ពីទសវត្សរ៍ឆ្នាំ **១៩៦០** ឥណ្ឌាបានប្រើប្រាស់ពូជស្រូវសាលី-ស្រូវទិន្នផលខ្ពស់ (HYV) ជីគីមី ថ្នាំសម្លាប់សត្វល្អិត និងប្រព័ន្ធធារាសាស្ត្រ (ជាពិសេសនៅរដ្ឋ Punjab និង Haryana) ប្រែក្លាយឥណ្ឌាពីប្រទេសខ្វះស្បៀង ទៅជា **ប្រទេសគ្រប់គ្រាន់ស្បៀង និងនាំចេញអង្ករធំជាងគេលើលោក**។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. សណ្ឋានដីឥណ្ឌា ៣ ធំៗ៖ ហិមាល័យ (ជើង), វាលទំនាបឥណ្ឌូ-គង្គា (កណ្តាល), ខ្ពង់រាបដេកង់ (ត្បូង)។
2. បដិវត្តន៍បៃតងដោះស្រាយវិបត្តិអាហារតាមរយៈ HYV + ធារាសាស្ត្រ + ជី និងគ្រឿងយន្ត។`,
    body_en: `## 1. Three Relief Regions & Monsoon Dependency
Northern Himalayas (cold-wind barrier and river source), fertile Indo-Gangetic alluvial plain, and mineral-rich triangular Deccan Plateau, all shaped by the southwest summer monsoon (June–September).

## 2. Population Leadership & Green Revolution
Now the world's most populous nation (>1.42B) with a younger workforce than China; overcame 1960s food deficits via the Green Revolution (HYV seeds, irrigation, fertilizers).`,
  },
  {
    id: "les-g9-geo-06",
    grade: 9,
    sort_order: 114,
    title_km: "ឥណ្ឌា ៖ ឧស្សាហកម្ម បច្ចេកវិទ្យាព័ត៌មាន (IT) និងការប្រៀបធៀប ចិន–ឥណ្ឌា",
    title_en: "India's IT & Industry Sector vs China: Comparative Analysis",
    summary_km: "ទីក្រុងបច្ចេកវិទ្យា Bangalore ឧស្សាហកម្មឱសថ-រថយន្ត និងការប្រៀបធៀបគំរូអភិវឌ្ឍន៍ ចិន vs ឥណ្ឌា",
    summary_en: "Bengaluru IT corridor, pharmaceuticals & heavy industry, and structured comparison between China and India's growth models",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-06" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភូមិវិទ្យា ថ្នាក់ទី ៩ - ជំពូកទី ២)
- ពន្យល់ពីកត្តាជំរុញវិស័យ **បច្ចេកវិទ្យាព័ត៌មាន (IT)** និងសេវាកម្មនៅឥណ្ឌា។
- ប្រៀបធៀបភាពដូចគ្នា និងខុសគ្នារវាងគំរូសេដ្ឋកិច្ច **ប្រទេសចិន** និង **ប្រទេសឥណ្ឌា**។

## ២. ឧស្សាហកម្ម និងមជ្ឈមណ្ឌល IT ឥណ្ឌា
- **សួនឧស្សាហកម្មសូហ្វវែរ ("Silicon Valley of India"):** ទីក្រុង **បាងហ្គាឡូ (Bengaluru/Bangalore)** ហ៊ីដឺរ៉ាបាដ និងប៉ូនេ។ កម្លាំងជំរុញគឺ **វិស្វករ IT ច្រើន + ជំនាញភាសាអង់គ្លេស + តម្លៃពលកម្មប្រកួតប្រជែង**។
- **ឧស្សាហកម្មសំខាន់ៗផ្សេងទៀត៖** ឱសថ ("Pharmacy of the World"), រថយន្ត (Tata, Mahindra), ដែកថែប (Jamshedpur), វាយនភណ្ឌ-កប្បាស (មុំបៃ-អាមេដាបាដ) និងភាពយន្ត **Bollywood**។

## ៣. តារាងប្រៀបធៀប ចិន vs ឥណ្ឌា
| លក្ខណៈប្រៀបធៀប | ប្រទេសចិន | ប្រទេសឥណ្ឌា |
|---|---|---|
| **សសរស្តម្ភសេដ្ឋកិច្ចចម្បង** | ផលិតកម្មឧស្សាហកម្ម & ការនាំចេញទំនិញ ("រោងចក្រពិភពលោក") | សេវាកម្ម បច្ចេកវិទ្យាព័ត៌មាន (IT) និងទីផ្សារក្នុងស្រុក ("ការិយាល័យពិភពលោក") |
| **រចនាសម្ព័ន្ធប្រជាសាស្ត្រ** | កំពុងចាស់ទុំលឿន ($>65$ កើនឡើង) | វ័យក្មេងច្រើន (ភាគលាភប្រជាសាស្ត្រវែង) |
| **ហេដ្ឋារចនាសម្ព័ន្ធ** | ផ្លូវដែកល្បឿនលឿន កំពង់ផែ អគ្គិសនីទំនើបខ្លាំង | កំពុងវិនិយោគពង្រីកផ្លូវថ្នល់ ផ្លូវដែក និងឌីជីថល (UPI) |

## ៤. ចំណុចរួមក្នុងអាស៊ី
ប្រទេសទាំងពីរគឺជាមហាអំណាចនុយក្លេអ៊ែរ មានកម្មវិធីអវកាសឈានមុខ និងជាអ្នកនាំមុខក្នុងការកាត់បន្ថយភាពក្រីក្រនៅអាស៊ី។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. **Bengaluru (Bangalore)** ត្រូវបានគេស្គាល់ថាជា «Silicon Valley របស់ឥណ្ឌា»។
2. ភាពខុសគ្នាស្នូល៖ **ចិននាំមុខខាងផលិតកម្មឧស្សាហកម្ម-ហេដ្ឋារចនាសម្ព័ន្ធ** ខណៈ **ឥណ្ឌានាំមុខខាងសេវាកម្ម IT-កម្មវិធី និងប្រជាជនវ័យក្មេង**។`,
    body_en: `## 1. India's IT & Industrial Clusters
Bengaluru leads India's global software and BPO exports, backed by English proficiency and engineering universities, alongside globally significant generic pharmaceuticals, steel, textiles, and automotive manufacturing.

## 2. China vs India Growth Models
China scaled via state-backed infrastructure and coastal manufacturing ("World's Factory"), whereas India expanded faster in software/services ("World's Back Office") with a younger demographic runway.`,
  },
  {
    id: "les-g9-geo-u2-exam",
    grade: 9,
    sort_order: 115,
    title_km: "វិញ្ញាសាវាយតម្លៃជំពូកទី ២ ៖ ប្រទេសចិន និងឥណ្ឌា",
    title_en: "Unit 2 Assessment: Asian Economic Giants (China & India)",
    summary_km: "ប្រឡងសាកល្បងជំពូកទី ២ ៖ សណ្ឋានដី ទន្លេ កំណែទម្រង់ចិន ១៩៧៨ មូសុង បដិវត្តន៍បៃតង និង IT ឥណ្ឌា",
    summary_en: "Unit 2 synthesis covering China's 3 relief steps and 1978 SEZs alongside India's monsoon relief, Green Revolution, and Bengaluru IT",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-u2-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ២ (ចិន & ឥណ្ឌា)
1. **ចិន៖** សណ្ឋានដី ៣ ថ្នាក់ទេរពីលិចទៅកើត (ខ្ពង់រាបទីបេ → អាង/ខ្ពង់រាប → វាលទំនាបខាងកើត), ទន្លេយ៉ាងសេ និងហួងហេ, កំណែទម្រង់ ១៩៧៨ នៅឆ្នេរសមុទ្រ (Shenzhen)។
2. **ឥណ្ឌា៖** ហិមាល័យ-ឥណ្ឌូគង្គា-ដេកង់, ខ្យល់មូសុងនិរតី, ប្រជាជនច្រើនបំផុតលើលោក ($>1.42\\text{B}$), បដិវត្តន៍បៃតង (HYV), មជ្ឈមណ្ឌល IT Bengaluru។`,
    body_en: `## Unit 2 Synthesis: China & India
Integrated exam checkpoint contrasting relief zones, river systems, demographic trajectories, agricultural modernization, and manufacturing vs services specialization.`,
  },
  {
    id: "les-g9-geo-07",
    grade: 9,
    sort_order: 116,
    title_km: "ប្រទេសម៉ាឡេស៊ី និងប្រ៊ុយណេ ៖ ឧស្សាហកម្មទំនើប និងសេដ្ឋកិច្ចប្រេង",
    title_en: "Malaysia & Brunei: High-Tech Manufacturing vs Oil Economy",
    summary_km: "ម៉ាឡេស៊ី (អេឡិចត្រូនិក ប្រេងដូង កៅស៊ូ) និងប្រ៊ុយណេ (ប្រេង-ឧស្ម័ន ប្រាក់ចំណូលខ្ពស់ និងសុខុមាលភាព)",
    summary_en: "Peninsular & East Malaysia (electronics, palm oil, PETRONAS) contrasted with Brunei Darussalam's hydrocarbon wealth",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-07" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភូមិវិទ្យា ថ្នាក់ទី ៩ - ជំពូកទី ២)
- វិភាគលក្ខណៈភូមិសាស្ត្រ និងការប្រែក្លាយសេដ្ឋកិច្ចរបស់ **ម៉ាឡេស៊ី** ទៅជាប្រទេសឧស្សាហកម្មទំនើប។
- ស្វែងយល់ពីភាពខ្លាំង និងហានិភ័យនៃ **សេដ្ឋកិច្ចពឹងផ្អែកប្រេងកាត-ឧស្ម័ននៅប្រ៊ុយណេ**។

## ២. ប្រទេសម៉ាឡេស៊ី (Malaysia)
- **ទីតាំងភូមិសាស្ត្រ ២ ផ្នែក៖** ម៉ាឡេស៊ីឧបទ្វីប (ជាប់ថៃ-សិង្ហបុរី) និងម៉ាឡេស៊ីខាងកើត (រដ្ឋ Sabah និង Sarawak លើកោះប័រណេអូ) ខណ្ឌដោយសមុទ្រចិនខាងត្បូង។
- **កសិកម្មពាណិជ្ជកម្ម៖** អ្នកផលិត **ប្រេងដូង (Palm Oil)** កំពូលលើលោក (ជាមួយឥណ្ឌូណេស៊ី) និងកៅស៊ូធម្មជាតិ។
- **ឧស្សាហកម្ម និងសេវាកម្ម៖** នាំចេញគ្រឿងអេឡិចត្រូនិក-បន្ទះឈីប (Penang, Kuala Lumpur), ប្រេង-ឧស្ម័ន (PETRONAS) និងទេសចរណ៍។ ច្រកសមុទ្រម៉ាឡាកា (Strait of Malacca) ជាផ្លូវទឹកពាណិជ្ជកម្មដ៏មមាញឹកបំផុត។

## ៣. ប្រទេសប្រ៊ុយណេដារូសាឡាម (Brunei Darussalam)
- **ទីតាំង និងទំហំ៖** រដ្ឋស៊ុលតង់តូចមួយលើកោះប័រណេអូ (ហ៊ុមព័ទ្ធដោយម៉ាឡេស៊ី) មានប្រជាជនប្រមាណ ៤៥ ម៉ឺននាក់ (តូចជាងគេក្នុងអាស៊ានតាមប្រជាជន)។
- **សេដ្ឋកិច្ច៖** $>90\\%$ នៃការនាំចេញ និងចំណូលរដ្ឋមកពី **ប្រេងឆៅ និងឧស្ម័នធម្មជាតិ (LNG)**។ ប្រជាពលរដ្ឋទទួលបានសុខុមាលភាពសង្គមខ្ពស់ (សុខាភិបាល អប់រំឥតគិតថ្លៃ និងគ្មានពន្ធលើប្រាក់ចំណូលបុគ្គល)។
- **បញ្ហាប្រឈម៖** ងាយរងគ្រោះនៅពេលតម្លៃប្រេងធ្លាក់ចុះ ឬធនធានរីងស្ងួត ទើបអនុវត្តចក្ខុវិស័យ **Wawasan Brunei 2035** ដើម្បីធ្វើពិពិធកម្មសេដ្ឋកិច្ច (ហាឡាល់ ទេសចរណ៍ អាយធី)។

## ៤. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ម៉ាឡេស៊ីមានរូបរាងទឹកដីបែងចែកជា ២ ផ្នែក (ឧបទ្វីប និងកោះប័រណេអូ); រាជធានីគឺ **កូឡាឡាំពួ (Kuala Lumpur)** និងមជ្ឈមណ្ឌលរដ្ឋបាល Putrajaya។
2. ប្រ៊ុយណេមាន GDP ក្នុងមនុស្សម្នាក់ខ្ពស់លំដាប់ទី ២ ក្នុងអាស៊ាន (បន្ទាប់ពីសិង្ហបុរី) ដោយសារប្រេងកាត និងឧស្ម័នធម្មជាតិ។`,
    body_en: `## 1. Malaysia: Diversified Industrializer
Split between Peninsular Malaysia and Sabah/Sarawak on Borneo across the South China Sea; shifted from rubber and tin to global palm oil exports, semiconductor assembly, and PETRONAS energy along the busy Strait of Malacca.

## 2. Brunei Darussalam: Hydrocarbon Wealth & Diversification
Tiny Borneo sultanate (~450k people) with ASEAN's second-highest GDP per capita funded > 90% by crude oil and LNG, pursuing Wawasan Brunei 2035 to diversify beyond fossil fuels.`,
  },
  {
    id: "les-g9-geo-08",
    grade: 9,
    sort_order: 118,
    title_km: "ប្រទេសមីយ៉ាន់ម៉ា និងច្រករបៀងសេដ្ឋកិច្ចមហាអនុតំបន់ទន្លេមេគង្គ (GMS)",
    title_en: "Myanmar & Greater Mekong Subregion (GMS) Corridors",
    summary_km: "ទន្លេអ៊ីរ៉ាវ៉ាឌី ធនធានធម្មជាតិមីយ៉ាន់ម៉ា (ត្បូង-ឧស្ម័ន-កសិកម្ម) និងតួនាទីតភ្ជាប់អាស៊ីខាងត្បូង-អាស៊ីអាគ្នេយ៍",
    summary_en: "Irrawaddy basin, teak, jade/rubies, natural gas, agriculture, and GMS regional connectivity corridors",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-08" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភូមិវិទ្យា ថ្នាក់ទី ៩ - ជំពូកទី ២)
- សិក្សាសណ្ឋានដី ទន្លេសំខាន់ៗ ធនធានធម្មជាតិ និងសេដ្ឋកិច្ចប្រទេស **មីយ៉ាន់ម៉ា**។
- វិភាគការតភ្ជាប់ **មហាអនុតំបន់ទន្លេមេគង្គ (GMS)** រវាងកម្ពុជា ថៃ ឡាវ វៀតណាម មីយ៉ាន់ម៉ា និងចិន។

## ២. ភូមិសាស្ត្រ និងសេដ្ឋកិច្ចមីយ៉ាន់ម៉ា (Myanmar)
- **ទីតាំងយុទ្ធសាស្ត្រ៖** ជាប្រទេសធំជាងគេលើដីគោកអាស៊ីអាគ្នេយ៍ មានព្រំដែនជាប់ឥណ្ឌា បង់ក្លាដែស ចិន ឡាវ និងថៃ (ស្ពានតភ្ជាប់អាស៊ីខាងត្បូង និងអាស៊ីអាគ្នេយ៍)។
- **សណ្ឋានដី និងទន្លេ៖** ហ៊ុមព័ទ្ធដោយជួរភ្នំជារាងក្រចកសេះ; កណ្តាលជាវាលទំនាប **ទន្លេអ៊ីរ៉ាវ៉ាឌី (Irrawaddy)** និងដីសណ្តសម្បូរជីជាតិ។ រដ្ឋធានីថ្មីគឺ **ណៃពិដោ (Naypyidaw)** (ប្តូរពីយ៉ាំងហ្គោនឆ្នាំ ២០០៥)។
- **ធនធាន និងសេដ្ឋកិច្ច៖** សេដ្ឋកិច្ចពឹងផ្អែកខ្លាំងលើកសិកម្ម (ស្រូវ សណ្តែក ឈើគ្រញូង/ឈើម៉ៃសាក់ Teak), រ៉ែត្បូងថ្មមានតម្លៃ (ត្បូងកណ្តៀង-ថ្មជេដនៅ Kachin/Mogok) និងឧស្ម័នធម្មជាតិនៅសមុទ្រ Andaman លក់ឱ្យថៃ-ចិន។

## ៣. មហាអនុតំបន់ទន្លេមេគង្គ (GMS)
- **ប្រទេសសមាជិក ៦៖** កម្ពុជា ឡាវ មីយ៉ាន់ម៉ា ថៃ វៀតណាម និងចិន (ខេត្តយូណាន-ក្វាងស៊ី)។
- **ច្រករបៀងសេដ្ឋកិច្ចសំខាន់ៗ (២ ឆ្លងកាត់កម្ពុជា)៖**
  1. **ច្រករបៀងសេដ្ឋកិច្ចភាគខាងត្បូង (SEC):** បាងកក → ប៉ោយប៉ែត → ភ្នំពេញ → បាវិត → ហូជីមិញ (និងបែកទៅព្រះសីហនុ/កំពត)។
  2. **ច្រករបៀងខាងកើត-លិច (EWEC):** ម៉ៅឡាម្យាញ់ (មីយ៉ាន់ម៉ា) → ថៃ → ឡាវ → ដាណាំង (វៀតណាម)។

## ៤. ការប្រៀបធៀបសង្ខេប ប្រទេសអាស៊ានទាំង ៣ ក្នុងកម្មវិធីថ្នាក់ទី ៩
- **ម៉ាឡេស៊ី:** ឧស្សាហកម្មអេឡិចត្រូនិក + ប្រេងដូង + ប្រេង-ឧស្ម័ន។
- **ប្រ៊ុយណេ:** រដ្ឋតូចសម្បូរប្រេង-ឧស្ម័ន ($>90\\%$ នាំចេញ) ប្រាក់ចំណូលខ្ពស់។
- **មីយ៉ាន់ម៉ា:** កសិកម្មទន្លេអ៊ីរ៉ាវ៉ាឌី + ឈើម៉ៃសាក់ + ត្បូងជេដ/ទទឹម + ឧស្ម័ន។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ទន្លេស្នូលរបស់មីយ៉ាន់ម៉ាគឺ **អ៊ីរ៉ាវ៉ាឌី (Irrawaddy)** ហើយរដ្ឋធានីផ្លូវការគឺ **ណៃពិដោ**។
2. **SEC (Southern Economic Corridor)** តភ្ជាប់ផ្លូវគោកកម្ពុជាដោយផ្ទាល់ជាមួយថៃ (ប៉ោយប៉ែត) និងវៀតណាម (បាវិត)។`,
    body_en: `## 1. Myanmar Physical & Resource Profile
Mainland Southeast Asia's largest state bridging South and Southeast Asia around the fertile Irrawaddy valley and delta, rich in rice, teak, jade/rubies, and Andaman offshore gas, with Naypyidaw as administrative capital.

## 2. GMS Economic Corridors
GMS brings together Cambodia, Laos, Myanmar, Thailand, Vietnam, and China (Yunnan/Guangxi); Cambodia anchors the Southern Economic Corridor (Bangkok–Phnom Penh–Ho Chi Minh City).`,
  },
  {
    id: "les-g9-geo-02-p1",
    grade: 9,
    sort_order: 119,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាប្រជាសាស្ត្រ ជញ្ជីងពាណិជ្ជកម្ម និងវិភាគទិន្នន័យអាស៊ី",
    title_en: "Practice Drill: Demography, Trade Balance & Asian GDP Sectors",
    summary_km: "អនុវត្តគណនាដង់ស៊ីតេ កំណើនធម្មជាតិ RNI អនុបាតបន្ទុក ជញ្ជីងពាណិជ្ជកម្ម និងអានតារាងសេដ្ឋកិច្ចអាស៊ី",
    summary_en: "Step-by-step drills on population density, RNI, dependency ratio, trade surplus/deficit, and interpreting Asian GDP structure tables",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "practice",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-02-p1" },
    body_km: `## ១. កញ្ចប់រូបមន្តស្នូលភូមិវិទ្យាប្រឡងឌីប្លូម
1. **ដង់ស៊ីតេប្រជាជន:** $D = \\frac{P}{S}$ (នាក់/$\\text{km}^2$)
2. **អត្រាកំណើនធម្មជាតិ:** $\\text{RNI} = \\text{CBR} - \\text{CDR}$ (គិតជា $\\‰$ ឬ $\\%$, ចំណាំ៖ $10\\‰ = 1\\%$)
3. **អនុបាតបន្ទុក ($\\text{DR}$):** $\\text{DR} = \\frac{P_{0-14} + P_{65+}}{P_{15-64}} \\times 100\\%$
4. **ជញ្ជីងពាណិជ្ជកម្ម:** $B = \\text{Exports} - \\text{Imports}$

## ២. លំហាត់គំរូដោះស្រាយលម្អិត
- **ឧទាហរណ៍ ១ (ប្រជាសាស្ត្រ):** តំបន់មួយមានផ្ទៃដី $2,500\\text{ km}^2$ ប្រជាជន $450,000$ នាក់; $\\text{CBR} = 19\\‰$, $\\text{CDR} = 5\\‰$៖
  - $D = \\frac{450,000}{2,500} = 180\\text{ នាក់/km}^2$
  - $\\text{RNI} = 19\\‰ - 5\\‰ = 14\\‰ = 1.4\\%$ ក្នុង ១ ឆ្នាំ។
- **ឧទាហរណ៍ ២ (ពាណិជ្ជកម្ម):** ប្រទេសមួយនាំចេញ $24.5$ ពាន់លានដុល្លារ និងនាំចូល $26.0$ ពាន់លានដុល្លារ $\\implies B = 24.5 - 26.0 = -1.5$ ពាន់លានដុល្លារ (**ឱនភាពពាណិជ្ជកម្ម**)។

## ៣. ការបកស្រាយរចនាសម្ព័ន្ធ GDP (កសិកម្ម–ឧស្សាហកម្ម–សេវាកម្ម)
- ប្រទេសអភិវឌ្ឍន៍/ចំណូលខ្ពស់៖ សេវាកម្ម ($60-75\\%$) និងឧស្សាហកម្មខ្ពស់ កសិកម្មតិច ($<5\\%$)។
- ប្រទេសកំពុងអភិវឌ្ឍន៍៖ សមាមាត្រកសិកម្មថយចុះជាបន្តបន្ទាប់ ខណៈឧស្សាហកម្ម និងសេវាកម្មរីកធំ។

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លេច
1. កុំច្រឡំ **$\\‰$ (ក្នុងមួយពាន់)** ជាមួយ **$\\%$ (ក្នុងមួយរយ)** — ត្រូវចែកនឹង $10$ ដើម្បីបម្លែង $\\‰ \\to \\%$។
2. ក្នុងអនុបាតបន្ទុក ភាគបែងត្រូវដាក់តែប្រជាជនវ័យធ្វើការ ($15-64$ ឆ្នាំ) មិនមែនប្រជាជនសរុបទេ។

## ៥. គន្លឹះប្រឡងឌីប្លូម
ត្រូវសរសេររូបមន្តមុនជំនួសលេខជានិច្ច និងបញ្ជាក់ឯកតា (នាក់/$\\text{km}^2$, $\\%$, ពាន់លាន USD) ឱ្យបានត្រឹមត្រូវ។`,
    body_en: `## 1. Core Quantitative Toolkit
Master population density ($P/S$), RNI ($\\text{CBR} - \\text{CDR}$, converting $\\‰ \\to \\%$ via $\\div 10$), dependency ratio ($(P_{0-14}+P_{65+})/P_{15-64} \\times 100\\%$), and trade balance ($\\text{Exports} - \\text{Imports}$).

## 2. Structural Interpretation
Read 3-sector GDP tables to classify economies transitioning from primary agriculture toward secondary industry and tertiary services.`,
  },
  {
    id: "les-g9-geo-u3-exam",
    grade: 9,
    sort_order: 120,
    title_km: "វិញ្ញាសាប្រឡងសាកល្បងឌីប្លូម ៖ ភូមិវិទ្យា ថ្នាក់ទី ៩",
    title_en: "Grade 9 Geography Brevet Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ ភូមិវិទ្យាកម្ពុជា ចិន ឥណ្ឌា ម៉ាឡេស៊ី ប្រ៊ុយណេ មីយ៉ាន់ម៉ា និងការគណនាប្រជាសាស្ត្រ-សេដ្ឋកិច្ច",
    summary_en: "Complete MoEYS Grade 9 Brevet Geography capstone synthesizing Cambodia, China, India, Malaysia, Brunei, Myanmar, and quantitative analysis",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-u3-exam" },
    body_km: `## ១. ផែនទីរំលឹកវិញ្ញាសាប្រឡងឌីប្លូម ភូមិវិទ្យា ថ្នាក់ទី ៩
1. **ប្រទេសកម្ពុជា (ជំពូកទី ១)៖**
   - ប្រជាសាស្ត្រ $>60\\%$ វ័យធ្វើការ (ភាគលាភប្រជាសាស្ត្រ), $\\text{RNI}$, ដង់ស៊ីតេទំនាប vs ខ្ពង់រាប។
   - រ៉ែមាស (អូរខ្វាវ), ដែក (ភ្នំដែក), ថ្មកំបោរ (កំពត-បាត់ដំបង), ត្បូង (ប៉ៃលិន); អេកូទេសចរណ៍; វិស័យ GFT, SEZ, កំពង់ផែស្វយ័តក្រុងព្រះសីហនុ។
2. **ប្រទេសអាស៊ីធំៗ (ជំពូកទី ២ - ក)៖**
   - **ចិន៖** សណ្ឋានដី ៣ ថ្នាក់ទេរទៅកើត, ទន្លេយ៉ាងសេ-ហួងហេ, កំណែទម្រង់ ១៩៧៨ (SEZ ឆ្នេរ), មហាអំណាចឧស្សាហកម្ម។
   - **ឥណ្ឌា៖** ហិមាល័យ-ឥណ្ឌូគង្គា-ដេកង់, មូសុងនិរតី, ប្រជាជន $>1.42\\text{B}$, បដិវត្តន៍បៃតង, សួន IT Bengaluru។
3. **អាស៊ានជ្រើសរើស (ជំពូកទី ២ - ខ)៖**
   - **ម៉ាឡេស៊ី៖** ឧបទ្វីប + កោះប័រណេអូ, ប្រេងដូង + អេឡិចត្រូនិក + PETRONAS។
   - **ប្រ៊ុយណេ៖** ប្រេង-ឧស្ម័ន $>90\\%$ នាំចេញ, GDP ខ្ពស់, Wawasan 2035។
   - **មីយ៉ាន់ម៉ា៖** ទន្លេអ៊ីរ៉ាវ៉ាឌី, កសិកម្ម-ត្បូង-ឈើម៉ៃសាក់-ឧស្ម័ន, ណៃពិដោ, ច្រក GMS/SEC។`,
    body_en: `## Grade 9 Geography Brevet Final Exam
National Diploma mastery synthesis across Cambodia's demographic-economic geography, Asian Giants (China & India), ASEAN focus nations (Malaysia, Brunei, Myanmar), and demographic-trade calculations.`,
  },
  // ==========================================
  // GRADE 9 ENGLISH — MoEYS EXPANSIONS & EXAMS
  // ==========================================
  {
    id: "les-g9-eng-03",
    grade: 9,
    sort_order: 106,
    title_km: "Present Perfect, Past Tenses & Comparative Adjectives",
    title_en: "Present Perfect (Since/For), Past Tenses & Comparatives",
    summary_km: "ភាពខុសគ្នា Present Perfect vs Past Simple ពាក្យ since/for/already/yet និងការប្រៀបធៀប",
    summary_en: "Present Perfect vs Past Simple aspect, time markers (since/for/already/yet), Past Continuous, and comparatives/superlatives",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-03" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាអង់គ្លេស ថ្នាក់ទី ៩)
- បែងចែកការប្រើ **Present Perfect** និង **Past Simple** បានត្រឹមត្រូវ។
- ប្រើ *since, for, already, yet, just, ever, never* និង *Comparative / Superlative Adjectives*។

## ២. Present Perfect vs Past Simple
- **Present Perfect ($S + \\text{have/has} + V_3$):** សកម្មភាពអតីតកាលដែលពាក់ព័ន្ធបច្ចុប្បន្ន ឬមិនបញ្ជាក់ពេលច្បាស់លាស់។
  - *for + រយៈពេល (duration):* *for 3 years, for two hours*
  - *since + ចំណុចពេលចាប់ផ្តើម (starting point):* *since 2021, since Monday, since she arrived*
  - *yet (ចុងល្បះបដិសេធ/សំណួរ)* vs *already / just (មុន $V_3$)*។
- **Past Simple ($S + V_2$):** សកម្មភាពបានបញ្ចប់ដាច់នៅអតីតកាលដោយមានពេលជាក់លាក់ (*yesterday, last week, in 2019, two days ago*)។
  - *ឧ. Correct:* *She **visited** Siem Reap last month.* (មិនមែន *has visited*)។

## ៣. Past Continuous vs Past Simple (When / While)
- សកម្មភាពកំពុងកើតឡើង (**was/were + V-ing**) ត្រូវកាត់ផ្តាច់ដោយសកម្មភាពខ្លី (**$V_2$**):
  - *I **was reading** when my friend **knocked** at the door.*

## ៤. ការប្រៀបធៀប (Comparatives & Superlatives)
- គុណនាមខ្លី ១–២ ព្យាង្គ៖ *tall → taller → the tallest*; *busy → busier → the busiest*។
- គុណនាមវែង៖ *important → more important → the most important*។
- មិនទៀងទាត់៖ *good → better → the best*; *bad → worse → the worst*; *far → farther/further → the farthest*។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. កាលណាឃើញ *ago, yesterday, last..., in + ឆ្នាំអតីត* ត្រូវប្រើ **Past Simple ($V_2$)** ជានិច្ច។
2. ប្រយ័ត្ន *for* + ចំនួនពេល vs *since* + ពេលចាប់ផ្តើម។`,
    body_en: `## 1. Present Perfect vs Past Simple
Use **Present Perfect** ($\\text{have/has} + V_3$) with *since* (start point), *for* (duration), *already*, and *yet*; switch to **Past Simple** ($V_2$) whenever definite past timestamps (*yesterday, last year, ago, in 2020*) appear.

## 2. Past Interruption & Adjectives
Combine Past Continuous ($\\text{was/were + V-ing}$) with *when* + Past Simple, and apply regular/irregular comparative and superlative forms.`,
  },
  {
    id: "les-g9-eng-04",
    grade: 9,
    sort_order: 107,
    title_km: "Conditionals (Types 0, 1, 2), Relative Clauses & Reported Speech",
    title_en: "Conditionals (0/1/2), Relative Clauses & Reported Speech",
    summary_km: "ល្បះលក្ខខណ្ឌ ៣ ប្រភេទ ឈ្នាប់ទំនាក់ទំនង who/which/where និងការរាយការណ៍សម្តីអ្នកដទៃ",
    summary_en: "Zero, First, and Second Conditionals, defining relative clauses (who/which/that/where), and reported statements",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-04" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាអង់គ្លេស ថ្នាក់ទី ៩)
- បង្កើតល្បះលក្ខខណ្ឌ **Zero, First, and Second Conditionals** បានត្រឹមត្រូវ។
- ភ្ជាប់ល្បះដោយប្រើ **Relative Pronouns** (*who, whom, which, that, whose, where*) និងបម្លែង **Reported Speech** គ្រឹះ។

## ២. ល្បះលក្ខខណ្ឌ (Conditional Sentences)
- **Type 0 (ការពិតវិទ្យាសាស្ត្រ/ទូទៅ):** $\\text{If} + \\text{Present Simple},\\; \\text{Present Simple}$
  - *If you heat ice, it **melts**.*
- **Type 1 (លទ្ធភាពពិតនាអនាគត):** $\\text{If} + \\text{Present Simple},\\; \\text{will/can} + V_0$
  - *If it **rains** tomorrow, we **will stay** home.* (កុំដាក់ *will* ក្នុង *If-clause*)។
- **Type 2 (ស្រមៃ/ផ្ទុយពីការពិតបច្ចុប្បន្ន):** $\\text{If} + \\text{Past Simple } (were),\\; \\text{would/could} + V_0$
  - *If I **were** you, I **would study** harder.*

## ៣. ឈ្នាប់ទំនាក់ទំនង (Relative Clauses)
- **who:** មនុស្ស (ប្រធាន) — *The student **who** won the medal is my cousin.*
- **which / that:** វត្ថុ/សត្វ — *The book **which** lies on the desk is mine.*
- **where:** ទីកន្លែង — *This is the school **where** I studied.* (ស្មើ *in which*)
- **whose:** កម្មសិទ្ធិ — *The girl **whose** bike was stolen called her dad.*

## ៤. Reported Speech (Direct → Indirect)
នៅពេលកិរិយារាយការណ៍ជាអតីត (*said, told*) កាលខាងក្នុងថយមួយជំហាន (Backshift):
- *Dara said, "I **am** tired."* $\\to$ *Dara said (that) he **was** tired.*
- *will* $\\to$ *would*, *can* $\\to$ *could*, *today* $\\to$ *that day*, *tomorrow* $\\to$ *the next day*។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ក្នុង First Conditional ហាមដាក់ *will* ក្រោយ *If* ឬ *unless* (*unless = if not*)។
2. *said* មិនតាមដោយ Object មនុស្សផ្ទាល់ (*said to me*), ឯ *told* ត្រូវមាន Object (*told me*)។`,
    body_en: `## 1. Conditionals Overview
- **Zero:** $\\text{If} + V_1, V_1$ | **First:** $\\text{If} + V_1, \\text{will} + V_0$ | **Second:** $\\text{If} + V_2/\\text{were}, \\text{would} + V_0$.

## 2. Relative Clauses & Reported Speech
Select *who* (people), *which* (things), *where* (places), and *whose* (possession); apply tense backshift (*am → was, will → would*) and *say vs tell* distinctions in reported statements.`,
  },
  {
    id: "les-g9-eng-u1-exam",
    grade: 9,
    sort_order: 108,
    title_km: "វិញ្ញាសាវាយតម្លៃជំពូកទី ១ ៖ វេយ្យាករណ៍អង់គ្លេសឌីប្លូម",
    title_en: "Unit 1 Assessment: Brevet Grammar Mastery",
    summary_km: "រំលឹក និងសាកល្បង៖ Modals, Passive Voice, Present Perfect, Conditionals, Relative Clauses & Reported Speech",
    summary_en: "Grammar checkpoint covering modals, passives, tenses, conditionals, relative clauses, and reported speech",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-u1-exam" },
    body_km: `## ១. ផែនទីសង្ខេបវេយ្យាករណ៍ជំពូកទី ១
1. **Modals & Passive:** *mustn't* (ហាម) vs *don't have to* (មិនបាច់); Passive = $\\text{be} + V_3$។
2. **Tenses:** *since* (ចំណុចចាប់ផ្តើម) vs *for* (រយៈពេល); Past Simple ជាមួយ *ago, yesterday, last...*។
3. **Conditionals & Clauses:** Type 1 (*If + V1, will V0*), Type 2 (*If + V2/were, would V0*); *who/which/where/whose*; *told me* vs *said to me*។`,
    body_en: `## Unit 1 Synthesis: Brevet Grammar
Unified checkpoint testing verb aspect accuracy, passive structure agreement, conditional tense pairing, relative pronoun choice, and indirect speech backshift.`,
  },
  {
    id: "les-g9-eng-05",
    grade: 9,
    sort_order: 109,
    title_km: "សុខភាព អាហារូបត្ថម្ភ និងការងារសហគមន៍ (MoEYS Ch. 7–9)",
    title_en: "Healthy Eating, Lifestyle & Village Health Volunteers",
    summary_km: "វាក្យសព្ទសុខភាព អាហារ ៣ ក្រុម ដំបូន្មានពេទ្យ និងការងារអ្នកស្ម័គ្រចិត្តភូមិនៅកម្ពុជា",
    summary_en: "MoEYS Grade 9 Units 7–9 contexts: nutrition groups, hygiene, medical advice, and Cambodian village volunteer dialogues",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-05" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS English Grade 9 Units 7–9)
- ស្គាល់វាក្យសព្ទស្នូលស្តីពី **Healthy Eating, Healthy Lifestyle & Community Health Volunteers**។
- យល់ការប្រើ *Imperatives*, *should / shouldn't* និង *Quantity expressions* (*too much, too many, enough*)។

## ២. វាក្យសព្ទ និងបរិបទកម្ពុជា
- **Nutrition & Hygiene:** *balanced diet* (របបអាហារមានតុល្យភាព), *vitamins, protein, carbohydrates*, *boil water* (ដាំទឹកឱ្យពុះ), *wash hands with soap*។
- **Symptoms & Prevention:** *fever, cough, headache, malaria, dengue fever*, *mosquito net* (មុង), *check-up* (ពិនិត្យសុខភាព), *vaccine*។
- **Village Health Volunteer:** ជួយផ្សព្វផ្សាយអនាម័យ អាហារូបត្ថម្ភកុមារ និងការបង្ការជំងឺឆ្លងតាមភូមិ។

## ៣. Countable vs Uncountable Quantifiers
- **ប្រើជាមួយ Uncountable Nouns (*sugar, salt, oil, water*):** *too much, a little, less*។
  - *Do not eat **too much** sugar or **too much** salt.*
- **ប្រើជាមួយ Countable Nouns (*vegetables, apples, vitamins*):** *too many, a few, fewer*។
  - *We should eat **a lot of** fresh vegetables.*

## ៤. ការផ្តល់ដំបូន្មាន (Giving Health Advice)
- *Why don't you exercise regularly?*
- *You had better (` + "'d better" + `) drink clean boiled water.* (តាមដោយ $V_0$)។
- *It is important **to sleep** at least eight hours a night.*

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. *had better + V₀* (មិនប្រើ *to*) សម្រាប់ដំបូន្មានបន្ទាន់។
2. បែងចែក *much / little* (រាប់មិនបាន) និង *many / few* (រាប់បានពហុវចនៈ)។`,
    body_en: `## 1. Cambodian Health & Nutrition Contexts
Covers MoEYS Grade 9 thematic vocabulary on balanced diets, disease prevention (dengue/malaria nets, hygiene), and community health outreach.

## 2. Quantifiers & Advice Structures
Distinguish *too much / a little* (uncountable) from *too many / a few* (countable), alongside *had better + V0* and polite advice forms.`,
  },
  {
    id: "les-g9-eng-06",
    grade: 9,
    sort_order: 111,
    title_km: "បរិស្ថាន ទេសចរណ៍វប្បធម៌ និងបច្ចេកទេសអានអត្ថបទឌីប្លូម",
    title_en: "Environment, Cambodian Heritage & Reading Strategies",
    summary_km: "បច្ចេកទេស Skimming, Scanning, Context Clues និងសំណួរអានអំពីការធ្វើដំណើរ-បរិស្ថានកម្ពុជា",
    summary_en: "Skimming for gist, scanning for facts, guessing vocabulary in context, and reading passages on Cambodia's heritage & environment",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-06" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាអង់គ្លេស ថ្នាក់ទី ៩)
- អនុវត្តបច្ចេកទេសអានវិញ្ញាសាឌីប្លូម៖ **Skimming**, **Scanning**, **Reference Words** និង **Inference**។
- ស្គាល់វាក្យសព្ទស្តីពី *ការធ្វើដំណើរទៅភ្នំពេញ/សៀមរាប បេតិកភណ្ឌ និងការការពារបរិស្ថាន*។

## ២. បច្ចេកទេសអាន ៤ ជំហាន (Brevet Reading Toolkit)
1. **Skimming (អានរហ័សរកគំនិតរួម):** មើលចំណងជើង ប្រយោគដំបូងនៃកថាខណ្ឌនីមួយៗ ដើម្បីឆ្លើយ *"What is the best title / main idea?"*។
2. **Scanning (ស្វែងរកព័ត៌មានជាក់លាក់):** រកឈ្មោះមនុស្ស (*Who*), ទីកន្លែង (*Where*), ឆ្នាំ/ពេល (*When*), ចំនួន (*How many/much*)។
3. **Pronoun Reference (*it, they, their, which*):** អានប្រយោគមុនពាក្យជំនួស ដើម្បីរកថាតើវាសំដៅលើនាមណា (ឯកវចនៈ vs ពហុវចនៈ)។
4. **Word Meaning in Context:** មើលពាក្យជុំវិញ និងសញ្ញាផ្ទុយ/ពន្យល់ ដើម្បីទាយន័យពាក្យថ្មីដោយមិនចាំបាច់វចនានុក្រម។

## ៣. វាក្យសព្ទបរិស្ថាន និងទេសចរណ៍ (MoEYS Ch. 10)
- *heritage site* (តំបន់បេតិកភណ្ឌ), *ecotourism* (ទេសចរណ៍ធម្មជាតិ), *reduce–reuse–recycle*, *deforestation*, *plastic waste*, *renewable energy*។

## ៤. ឧទាហរណ៍វិភាគ Reference & Fact
*"Angkor Wat welcomes millions of tourists every year. **It** was built in the 12th century."*
$\\implies$ **It** refers to **Angkor Wat** (singular proper noun).

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ឆ្លើយសំណួរអាន **ផ្អែកលើអត្ថបទសុទ្ធសាធ** កុំយកចំណេះដឹងខាងក្រៅដែលអត្ថបទមិនបានសរសេរមកជ្រើស *True*។
2. ចំណាំភាពខុសគ្នារវាង *False* (ផ្ទុយពីអត្ថបទ) និង *True* (ដូចន័យអត្ថបទ ទោះប្រើពាក្យ Synonym ក៏ដោយ)។`,
    body_en: `## 1. Brevet Reading Toolkit
Apply **Skimming** (main idea), **Scanning** (names, dates, quantities), **Pronoun Reference** resolution, and **Contextual Guessing** for unknown words.

## 2. True/False & Paraphrase Discipline
Correct reading answers often paraphrase the passage using synonyms rather than repeating exact words; never mark an option True if it contradicts or lies outside the passage.`,
  },
  {
    id: "les-g9-eng-07",
    grade: 9,
    sort_order: 112,
    title_km: "លំហាត់បំពេញចន្លោះ (Cloze), Prepositions & Word Families",
    title_en: "Cloze Tests, Prepositions, Phrasal Verbs & Word Families",
    summary_km: "ប្រភេទពាក្យ Noun–Verb–Adjective–Adverb, ធ្នាក់ in/on/at, Phrasal Verbs ញឹកញាប់ និង Cloze Passages",
    summary_en: "Parts of speech suffixes, time/place prepositions, high-frequency phrasal verbs, and Brevet Cloze passage tactics",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-07" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាអង់គ្លេស ថ្នាក់ទី ៩)
- បែងចែកមុខងារពាក្យ (**Noun, Verb, Adjective, Adverb**) សម្រាប់លំហាត់ Cloze Test ឌីប្លូម។
- ប្រើ **Prepositions** និង **Phrasal Verbs** ប្រចាំថ្ងៃបានត្រឹមត្រូវ។

## ២. Word Families (ប្រភេទពាក្យតាមទីតាំង)
- **Noun** (*-tion, -ment, -ness, -ity*): នៅក្រោយ *a/an/the*, គុណនាម ឬកម្មសិទ្ធិ (*my, our*)។ ឧ. *educate (V) $\\to$ education (N)*។
- **Adjective** (*-ful, -less, -ous, -al, -ive*): នៅមុខ Noun ឬក្រោយ *be/look/feel*។ ឧ. *careful (Adj)*។
- **Adverb** (*-ly*): ពង្រីកន័យឱ្យ Verb, Adjective ឬល្បះទាំងមូល។ ឧ. *carefully (Adv)*។

## ៣. Prepositions & Common Collocations
- **ពេលវេលា:** *at* (ម៉ោង *at 7:00, at night*), *on* (ថ្ងៃ/កាលបរិច្ឆេទ *on Monday, on 9 November*), *in* (ខែ/ឆ្នាំ/រដូវ *in May, in 2026*)។
- **កន្សោមញឹកញាប់:** *interested **in***, *good **at***, *afraid **of***, *proud **of***, *famous **for***, *look forward **to + V-ing***។

## ៤. Phrasal Verbs ប្រឡងឌីប្លូម
- *look after* (ថែទាំ), *give up* (បោះបង់), *turn off* (បិទភ្លើង/ម៉ាស៊ីន), *look up* (រកពាក្យក្នុងវចនានុក្រម), *put on* (ពាក់/ស្លៀក), *run out of* (អស់ស្តុក)។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ក្រោយធ្នាក់ (*in, on, at, for, about, without*) កិរិយាសព្ទត្រូវតែនៅទម្រង់ **V-ing (Gerund)**! ឧ. *good at **speaking** English*។
2. ក្នុង Cloze Test ត្រូវពិនិត្យទាំង **វេយ្យាករណ៍មុខ-ក្រោយចន្លោះ** និង **អត្ថន័យកថាខណ្ឌទាំងមូល**។`,
    body_en: `## 1. Word Families & Prepositions
Identify required parts of speech from grammatical slots (articles → Noun; after *be*/before Noun → Adjective; modifying verbs → Adverb). Follow *at/on/in* time rules and Gerund (*V-ing*) after prepositions.

## 2. Core Phrasal Verbs
Master everyday verbs including *look after, give up, look up, turn off,* and *run out of* used in MoEYS dialogues and Brevet Cloze passages.`,
  },
  {
    id: "les-g9-eng-u2-exam",
    grade: 9,
    sort_order: 113,
    title_km: "វិញ្ញាសាវាយតម្លៃជំពូកទី ២ ៖ អំណាន និងវាក្យសព្ទ",
    title_en: "Unit 2 Assessment: Reading Comprehension & Vocabulary",
    summary_km: "សាកល្បងអំណានអត្ថបទ វាក្យសព្ទសុខភាព-បរិស្ថាន-ទេសចរណ៍ និងលំហាត់ Cloze ប្រឡងឌីប្លូម",
    summary_en: "Checkpoint integrating reading inference, pronoun reference, quantifiers, prepositions, phrasal verbs, and word families",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-u2-exam" },
    body_km: `## ១. ផែនទីសង្ខេបជំពូកទី ២
1. **សុខភាព & Quantifiers:** *much/little* (រាប់មិនបាន) vs *many/few* (រាប់បាន), *had better + V₀*។
2. **អំណានឌីប្លូម:** Skimming (Main idea), Scanning (Details), Pronoun Reference និង Context Clues។
3. **Word Families & Prepositions:** *in/on/at*, *preposition + V-ing*, *good at, interested in, look after*។`,
    body_en: `## Unit 2 Synthesis: Reading & Lexis
Assesses passage comprehension accuracy, contextual synonym identification, quantifier pairing, and grammatical Cloze selection.`,
  },
  {
    id: "les-g9-eng-08",
    grade: 9,
    sort_order: 114,
    title_km: "ការស្វែងរកកំហុសវេយ្យាករណ៍ (Error Analysis) និងការបម្លែងល្បះ",
    title_en: "Error Identification, Sentence Transformation & Dialogues",
    summary_km: "វិភាគកំហុសញឹកញាប់ក្នុងវិញ្ញាសាឌីប្លូម ការសរសេរល្បះន័យដូចគ្នា និងការបំពេញកិច្ចសន្ទនា",
    summary_en: "Spotting high-frequency Brevet grammar errors, equivalent sentence rewriting, and conversational responses",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-08" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាអង់គ្លេស ថ្នាក់ទី ៩)
- រកកំហុសវេយ្យាករណ៍ស្នូល ៥ ប្រភេទក្នុងល្បះ (Error Spotting)។
- សរសេរល្បះថ្មីដែលមាន **ន័យដូចគ្នា (Sentence Transformation)** និងឆ្លើយសំណួរ **Dialogue** សមរម្យ។

## ២. កំហុស ៥ ប្រភេទញឹកញាប់បំផុតក្នុងវិញ្ញាសាឌីប្លូម
1. **Subject–Verb Agreement:** ប្រធានឯកវចនៈ (*Everyone, Neither Sok nor Dara, The number of...*) ត្រូវប្រើកិរិយាឯកវចនៈ (*is/has/V-s*)។
2. **Double Connectors:** *Although she was tired, ~~but~~ she worked.* (ត្រូវលុប *but*)។
3. **Tense Mismatch:** *He has arrived ~~yesterday~~.* $\\to$ *He **arrived** yesterday.*
4. **Wrong Verb Pattern:** *enjoy/finish/avoid + V-ing* (មិនមែន *to V*) ឯ *decide/want/hope + to V*។
5. **Adjective vs Adverb Confusion:** *She speaks English **fluent** (ខុស) $\\to$ **fluently** (ត្រូវ)*។

## ៣. រូបមន្ត Sentence Transformation សំខាន់ៗ
- *Although + Clause* $\\leftrightarrow$ *Despite / In spite of + Noun/V-ing*
- *too + adj + to V* $\\leftrightarrow$ *so + adj + that + S + cannot V* (ឧ. *The box is too heavy to lift* = *so heavy that I cannot lift it*)។
- *spend (time) + V-ing* $\\leftrightarrow$ *It takes (someone) (time) + to V*។
- *Active* $\\leftrightarrow$ *Passive*; *Direct* $\\leftrightarrow$ *Reported Speech*។

## ៤. Conversational Dialogue Registers
- ការអរគុណ → *You're welcome / My pleasure.*
- ការសុំទោស → *Never mind / That's all right.*
- ការជូនពរប្រឡង → *Thank you! Same to you / Wish me luck!*

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. *Everyone / Everybody / Someone / Nobody* តែងតែយកកិរិយាសព្ទ **ឯកវចនៈ** (*Everyone **is** ready*)។
2. *used to + V₀* (ទម្លាប់អតីតកាល) vs *be/get used to + V-ing* (ស៊ាំនឹងអ្វីមួយបច្ចុប្បន្ន)។`,
    body_en: `## 1. Five High-Yield Brevet Error Traps
Inspect subject-verb agreement (*Everyone is*), double conjunctions, past timestamps with Present Perfect, gerund/infinitive patterns (*enjoy + V-ing*), and adjective vs adverb forms.

## 2. Equivalent Rewriting & Dialogues
Practice transforming *Although ↔ Despite*, *too...to ↔ so...that*, *spend ↔ It takes*, and choosing natural polite responses in dialogue items.`,
  },
  {
    id: "les-g9-eng-02-p1",
    grade: 9,
    sort_order: 115,
    title_km: "លំហាត់អនុវត្ត ៖ បម្លែងល្បះ កែតម្រូវកំហុស និងអំណាន-សំណេរឌីប្លូម",
    title_en: "Brevet Practice Lab: Transformations, Error Fixes & Composition",
    summary_km: "ហ្វឹកហាត់ដោះស្រាយលំហាត់វេយ្យាករណ៍ បម្លែង Passive/Conditional/Reported និងរៀបលំដាប់កថាខណ្ឌ",
    summary_en: "Applied drills across sentence rewriting, error spotting, Cloze selection, and organizing coherent Brevet paragraphs",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "practice",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-02-p1" },
    body_km: `## ១. ផែនការដោះស្រាយវិញ្ញាសាភាសាអង់គ្លេសឌីប្លូម (៦០ នាទី)
1. **Grammar & Vocabulary (២០%–៣០%):** រកពាក្យគន្លឹះកាល (*yesterday, since, tomorrow*) និង Subject-Verb Agreement។
2. **Cloze & Error Correction (២០%):** មើលមុខ-ក្រោយចន្លោះ (Preposition + V-ing, Modal + V0, Passive = be + V3)។
3. **Reading Comprehension (២៥%):** អានសំណួរមុន រួច Scan រកចម្លើយក្នុងអត្ថបទ។
4. **Writing / Paragraph (២៥%–៣០%):** គម្រោង ៣ ផ្នែក (Topic + 2-3 Supporting points with *First, Second, Therefore* + Conclusion)។

## ២. លំហាត់គំរូដោះស្រាយលម្អិត
- **Active → Passive:** *"People speak Khmer in Cambodia."* $\\to$ *"Khmer **is spoken** in Cambodia."* (បច្ចុប្បន្ន, speak $\\to$ spoken)។
- **Conditional 1 → 2:** ពិត៖ *"If we save electricity, bills drop."* | ស្រមៃ៖ *"If we **saved** energy, bills **would drop**."*
- **Although → Despite:** *"Although it rained heavily, he arrived early."* $\\to$ *"Despite the **heavy rain**, he arrived early."*

## ៣. ការត្រួតពិនិត្យកថាខណ្ឌមុនដាក់ពិន្ទុ
- មាន Topic Sentence ច្បាស់? (១–២ ពិន្ទុ)
- មាន Linking Words យ៉ាងតិច ២–៣? (*First, Moreover, In conclusion*)
- គ្មានកំហុស Tense ឬ Spelling ច្រើន?

## ៤. កំហុសត្រូវជៀសវាង
1. ហាមប្រើ *Although* + *but* ជាមួយគ្នា!
2. ប្រយ័ត្ន *It's* (= It is) ខុសពី *Its* (របស់វា)។

## ៥. គន្លឹះប្រឡង
កុំទុកចន្លោះទំនេរក្នុងសំណេរ! សរសេរប្រយោគខ្លី ច្បាស់ និងត្រឹមត្រូវវេយ្យាករណ៍ល្អជាងប្រយោគវែងតែខុសរចនាសម្ព័ន្ធ។`,
    body_en: `## 1. Brevet Exam Execution Strategy
Allocate time cleanly across Grammar/Lexis, Cloze/Error fixes, Reading scanning, and structured 80–120 word Writing.

## 2. Worked Transformation Models
Review live transformations across Passive Voice, *Although ↔ Despite*, Conditionals, and paragraph assembly checks.`,
  },
  {
    id: "les-g9-eng-u3-exam",
    grade: 9,
    sort_order: 116,
    title_km: "វិញ្ញាសាប្រឡងសាកល្បងឌីប្លូម ៖ ភាសាអង់គ្លេស ថ្នាក់ទី ៩",
    title_en: "Grade 9 English Brevet Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាពេញលេញថ្នាក់ទី ៩ ៖ Grammar (Modals, Passive, Tenses, Conditionals), Reading, Cloze, Error Spotting និង Writing",
    summary_en: "Complete MoEYS Grade 9 Brevet English capstone synthesizing grammar, vocabulary, reading inference, error analysis, and essay writing",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-u3-exam" },
    body_km: `## ១. ផែនទីរំលឹកវិញ្ញាសាប្រឡងឌីប្លូម ភាសាអង់គ្លេស ថ្នាក់ទី ៩
1. **វេយ្យាករណ៍ (Grammar):**
   - Modals + $V_0$ (*mustn't* vs *don't have to*); Passive = $\\text{be} + V_3$។
   - Present Perfect (*since/for/already/yet*) vs Past Simple (*yesterday/ago/last...*)។
   - Conditionals 0/1/2, Relative Clauses (*who/which/where/whose*), Reported Speech (Backshift)។
2. **វាក្យសព្ទ & Cloze:** Quantifiers (*much/many*), Word Families (*N/V/Adj/Adv*), Prepositions + $V\\text{-ing}$, Phrasal Verbs (*look after, give up, look up*)។
3. **អំណាន និងសំណេរ:** Skimming/Scanning, Reference Words, Error Spotting (*Everyone is*, no *Although... but...*), និង Paragraph ៣ ផ្នែក។`,
    body_en: `## Grade 9 English Brevet Final Exam
Comprehensive mastery check spanning tenses, modals, passives, conditionals, reported speech, reading comprehension, lexical precision, and structured academic paragraphs.`,
  },
  // ==========================================
  // GRADE 9 MORALITY & CIVICS — MoEYS EXPANSIONS & EXAMS
  // ==========================================
  {
    id: "les-g9-moral-03",
    grade: 9,
    sort_order: 103,
    title_km: "ការគោរពអ្នកដទៃ សីលធម៌ទំនាក់ទំនង និងឥរិយាបថខ្មែរ",
    title_en: "Respecting Others, Empathy & Khmer Etiquette",
    summary_km: "អត្ថន័យនៃការគោរពអ្នកដទៃ សំពះ ៥ បែប កាយវិការ-វាចា-ចិត្តស្លូតបូត និងការទទួលយកភាពចម្រុះ",
    summary_en: "Respecting human dignity, the 5 Khmer Sampeah greetings, polite speech/conduct, and inclusivity across differences",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-03" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩ - ជំពូកទី ១)
- ពន្យល់ពីតម្លៃនៃ **ការគោរពអ្នកដទៃ (Respect & Tolerance)** ក្នុងសង្គមពហុវប្បធម៌។
- អនុវត្ត **ឥរិយាបថខ្មែរ (កាយ វាចា ចិត្ត)** និងការសំពះគោរពទាំង ៥ កម្រិតបានត្រឹមត្រូវ។

## ២. ការគោរពអ្នកដទៃ និងភាពស្មើភាព
- **ការគោរពខ្លួនឯង និងអ្នកដទៃ៖** ការទទួលស្គាល់តម្លៃមនុស្សដោយមិនរើសអើងពណ៌សម្បុរ ភេទ សាសនា ឋានៈ ឬពិការភាព។
- **សីលធម៌វាចា និងកាយវិការ៖** និយាយពាក្យសុភាព (*បាទ/ចាស, អរគុណ, សូមទោស*) ស្តាប់មតិអ្នកដទៃដោយយកចិត្តទុកដាក់ និងជៀសវាងការបង្អាប់បន្ទាប (Bullying)។

## ៣. ឥរិយាបថខ្មែរ និងរបៀបសំពះ ៥ បែប (Khmer Sampeah)
1. **ចុងម្រាមដៃត្រឹមទ្រូង៖** គោរពមិត្តភក្តិ ឬអ្នកមានវ័យប្រហាក់ប្រហែលគ្នា។
2. **ចុងម្រាមដៃត្រឹមមាត់៖** គោរពចាស់ទុំ ឬអ្នកមានតួនាទីខ្ពស់ជាង។
3. **ចុងម្រាមដៃត្រឹមចុងច្រមុះ៖** គោរពមាតាបិតា ជីដូនជីតា និងគ្រូបង្រៀន។
4. **ចុងម្រាមដៃត្រឹមចិញ្ចើម៖** គោរពព្រះសង្ឃ ឬព្រះមហាក្សត្រ។
5. **ចុងម្រាមដៃត្រឹមថ្ងាស (ចន្លោះចិញ្ចើមលើ)៖** បួងសួងគោរពព្រះរតនត្រ័យ ឬព្រះពុទ្ធបដិមា។

## ៤. ឥរិយាបថថ្លៃថ្នូរក្នុងសង្គមទំនើប
ពេលដើរកាត់មុខចាស់ទុំ-គ្រូ ត្រូវឱនកាយបន្តិច; ក្នុងថ្នាក់រៀន ត្រូវរក្សាសណ្តាប់ធ្នាប់ និងលើកដៃមុនសួរសំណួរ។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. សំពះ **ត្រឹមចុងច្រមុះ** ប្រើសម្រាប់គោរពឪពុកម្តាយ ជីដូនជីតា និងគ្រូបង្រៀន។
2. ការគោរពអ្នកដទៃមិនមែនជាភាពទន់ខ្សោយទេ តែជាគ្រឹះនៃសន្តិភាព និងទំនុកចិត្តក្នុងសង្គម។`,
    body_en: `## 1. Mutual Respect & Non-Discrimination
True respect honors every person regardless of wealth, gender, ethnicity, religion, or disability, balancing polite speech with active listening and empathy.

## 2. Khmer Etiquette & The 5 Sampeah Levels
Chest (peers), Mouth (elders/officials), Nose tip (parents, grandparents, teachers), Eyebrows (monks, Monarch), Forehead (Triple Gem/sacred worship).`,
  },
  {
    id: "les-g9-moral-04",
    grade: 9,
    sort_order: 104,
    title_km: "ជំនឿ ពិធីបុណ្យប្រពៃណី ទំនាក់ទំនងគ្រួសារ និងភាពជាអ្នកដឹកនាំ",
    title_en: "Beliefs, Khmer Festivals, Family & Ethical Leadership",
    summary_km: "អត្ថន័យបុណ្យចូលឆ្នាំ-ភ្ជុំបិណ្ឌ-អុំទូក កតញ្ញូក្នុងគ្រួសារ និងលក្ខណៈសម្បត្តិអ្នកដឹកនាំល្អ",
    summary_en: "Khmer festivals (Khmer New Year, Pchum Ben, Water Festival), filial duty, family communication, and ethical leadership traits",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-04" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩ - ជំពូកទី ១)
- បកស្រាយអត្ថន័យសីលធម៌ និងសាមគ្គីភាពនៃ **ពិធីបុណ្យប្រពៃណីខ្មែរ**។
- លើកកម្ពស់ **កតញ្ញូតាធម៌ក្នុងគ្រួសារ** និងវិភាគគុណសម្បត្តិនៃ **ភាពជាអ្នកដឹកនាំប្រកបដោយសីលធម៌**។

## ២. ជំនឿ និងពិធីបុណ្យជាតិសំខាន់ៗ
- **ពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិ (ខែមេសា)៖** សម្អាតផ្ទះសម្បែង ជួបជុំគ្រួសារ ស្រង់ព្រះ-បង្សុកូល និងលេងល្បែងប្រជាប្រិយ (ចោលឈូង បោះអង្គញ់ ទាញព្រ័ត្រ)។
- **ពិធីបុណ្យភ្ជុំបិណ្ឌ (ខែភទ្របទ/កញ្ញា-តុលា)៖** បង្ហាញកតញ្ញូតាធម៌ឧទ្ទិសកុសលដល់បុព្វការីជន ៧ សន្តាន និងការចែករំលែកទាន។
- **ព្រះរាជពិធីបុណ្យអុំទូក (ខែកត្តិក/វិច្ឆិកា)៖** ដឹងគុណទន្លេមេគង្គ-ទន្លេសាប អបអរផលដំណាំស្រូវ និងរំលឹកវីរភាពកងទ័ពជើងទឹកសម័យអង្គរ។

## ៣. ទំនាក់ទំនងគ្រួសារ និងភាពជាអ្នកដឹកនាំល្អ
- **ទំនាក់ទំនងគ្រួសារ៖** ស្តាប់យោបល់គ្នាដោយក្តីស្រឡាញ់ គោរពមាតាបិតា និងចេះដោះស្រាយបញ្ហាដោយសន្តិវិធីគ្មានអំពើហិង្សា។
- **ភាពជាអ្នកដឹកនាំល្អ (ទសពិធរាជធម៌-ប្រជាធិបតេយ្យ)៖** មានភាពស្មោះត្រង់ យុត្តិធម៌ គំរូល្អ ស្តាប់មតិក្រុម ទទួលខុសត្រូវ និងចែករំលែកកិត្តិយស។

## ៤. ការជៀសវាងអបិយជំនឿហួសហេតុ
ត្រូវគោរពប្រពៃណីវប្បធម៌ល្អៗ ប៉ុន្តែប្រើប្រាស់ **វិចារណញ្ញាណវិទ្យាសាស្ត្រ និងពេទ្យ** ពេលមានជំងឺជំនួសការព្យាបាលតាមជំនឿងងឹតងងុល។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. បុណ្យភ្ជុំបិណ្ឌផ្សារភ្ជាប់នឹង **កតញ្ញូតាធម៌** ឯបុណ្យអុំទូកផ្សារភ្ជាប់នឹង **ដឹងគុណធម្មជាតិទឹក-កសិកម្ម និងសាមគ្គីភាពជាតិ**។
2. អ្នកដឹកនាំប្រជាធិបតេយ្យសម្របសម្រួលស្តាប់យោបល់សមាជិក និងដាក់ផលប្រយោជន៍រួមជាធំ។`,
    body_en: `## 1. National Traditions & Moral Meaning
Khmer New Year strengthens family unity and heritage games; Pchum Ben expresses filial gratitude toward ancestors; the Water Festival honors river ecology, harvests, and historical naval unity.

## 2. Family Harmony & Ethical Leadership
Healthy families pair mutual respect with non-violent dialogue; effective democratic leaders model integrity, accountability, and shared decision-making.`,
  },
  {
    id: "les-g9-moral-u1-exam",
    grade: 9,
    sort_order: 107,
    title_km: "វិញ្ញាសាវាយតម្លៃជំពូកទី ១ ៖ សីលធម៌ ប្រពៃណី និងនីតិរដ្ឋ",
    title_en: "Unit 1 Assessment: Ethics, Tradition, Child Rights & Traffic Law",
    summary_km: "រំលឹក និងសាកល្បង៖ ការគោរពអ្នកដទៃ សំពះ ៥ បែប ពិធីបុណ្យ ភាពជាអ្នកដឹកនាំ UN CRC និងច្បាប់ចរាចរណ៍",
    summary_en: "Checkpoint assessing Khmer etiquette, Sampeah levels, cultural festivals, leadership, UN Child Rights, and traffic safety",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-u1-exam" },
    body_km: `## ១. ផែនទីសង្ខេបជំពូកទី ១
1. **ឥរិយាបថខ្មែរ:** សំពះ ៥ កម្រិត (ទ្រូង → មាត់ → ចុងច្រមុះ → ចិញ្ចើម → ថ្ងាស), វាចាសុភាព និងការមិនរើសអើង។
2. **ប្រពៃណី & គ្រួសារ:** ចូលឆ្នាំ-ភ្ជុំបិណ្ឌ-អុំទូក, កតញ្ញូតាធម៌ និងភាពជាអ្នកដឹកនាំល្អ (ស្មោះត្រង់ យុត្តិធម៌ ស្តាប់ក្រុម)។
3. **ច្បាប់ & សិទ្ធិកុមារ:** UN CRC ៤ ប្រការ (រស់រាន ការពារ អភិវឌ្ឍ ចូលរួម) និងសុវត្ថិភាពចរាចរណ៍ (មួកសុវត្ថិភាព ភ្លើងស្តុប ហាមស្រវឹង)។`,
    body_en: `## Unit 1 Synthesis: Personal Ethics & Rule of Law
Evaluates mastery of cultural norms, family harmony, leadership values, UN Child Rights, and road safety obligations.`,
  },
  {
    id: "les-g9-moral-05",
    grade: 9,
    sort_order: 110,
    title_km: "ជីវភាពសហគមន៍ ការបង្ការគ្រឿងញៀន និងសុវត្ថិភាពសង្គម",
    title_en: "Community Harmony, Drug Prevention & Non-Violence",
    summary_km: "ទំនាក់ទំនងក្នុងសហគមន៍ គ្រោះថ្នាក់នៃគ្រឿងញៀន-គ្រឿងស្រវឹង និងវិធីដោះស្រាយជម្លោះដោយសន្តិវិធី",
    summary_en: "Community solidarity, health/legal hazards of narcotics and alcohol, and peaceful conflict resolution",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-05" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩ - ជំពូកទី ២)
- ពន្យល់ពីកាតព្វកិច្ច និងសាមគ្គីភាពក្នុងការរស់នៅ **សហគមន៍ (Community)**។
- វិភាគផលប៉ះពាល់ធ្ងន់ធ្ងរនៃ **គ្រឿងញៀន បារី និងគ្រឿងស្រវឹង** និងជំនាញបដិសេធ (Say No)។

## ២. ជីវភាពរស់នៅក្នុងសហគមន៍
- **សាមគ្គីភាពសង្គម៖** ការជួយយកអាសាគ្នា (ប្រវាស់ដៃ កិច្ចការសាលា ពិធីបុណ្យភូមិ) ការរក្សាអនាម័យទីសាធារណៈ និងការគោរពកម្មសិទ្ធិអ្នកជិតខាង។
- **ការដោះស្រាយជម្លោះដោយសន្តិវិធី៖** ចរចា ការសម្របសម្រួល មិនប្រើអំពើហិង្សា និងស្វែងរកជំនួយពីចាស់ទុំ-អាជ្ញាធរភូមិឃុំ។

## ៣. គ្រោះថ្នាក់នៃគ្រឿងញៀន និងការបង្ការ
- **ផលវិបាក ៣ ផ្នែក៖**
  1. **សុខភាពផ្ទាល់ខ្លួន៖** បំផ្លាញប្រព័ន្ធប្រសាទ ថ្លើម សួត វង្វេងស្មារតី និងបាត់បង់ការចងចាំ។
  2. **គ្រួសារ និងអនាគត៖** បោះបង់ការសិក្សា បាត់បង់ប្រាក់ចំណូល បង្កហិង្សាក្នុងគ្រួសារ។
  3. **សង្គម និងច្បាប់៖** កើនអំពើចោរកម្ម-អំពើហិង្សា និងប្រឈមទោសទណ្ឌធ្ងន់ធ្ងរតាមច្បាប់។
- **គោលការណ៍ «៣ កុំ» ចំពោះគ្រឿងញៀន៖** កុំសាកល្បង, កុំសេពគប់មិត្តភក្តិអូសទាញគ្រឿងញៀន, កុំជួញដូរ/ដឹកជញ្ជូនគ្រឿងញៀន។

## ៤. ជំនាញបដិសេធប្រកបដោយភាពវៃឆ្លាត (Refusal Skills)
ប្រកែកដោយម៉ឺងម៉ាត់សុភាព (*"ទេ អរគុណ ខ្ញុំត្រូវទៅរៀន/លេងកីឡា"*), ចាកចេញពីស្ថានភាពគ្រោះថ្នាក់ភ្លាមៗ និងរាយការណ៍ទៅគ្រូ ឬមាតាបិតា។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. គ្រឿងញៀនប៉ះពាល់ជាប្រព័ន្ធលើ **បុគ្គល + គ្រួសារ + សង្គមជាតិ**; ការចូលរួមប្រឆាំងគ្រឿងញៀនជាកាតព្វកិច្ចពលរដ្ឋគ្រប់រូប។
2. ការដោះស្រាយទំនាស់ល្អបំផុតគឺ **ការស្តាប់និងចរចាដោយសន្តិវិធី (Win–Win Mediation)**។`,
    body_en: `## 1. Community Solidarity & Peaceful Conflict Resolution
Thriving neighborhoods share civic maintenance, mutual aid, and non-violent mediation rather than physical or verbal aggression.

## 2. Drug & Substance Abuse Prevention
Narcotics damage brain/organ health, shatter family stability, and fuel crime; apply the '3 Nos' (Never try, avoid peer pressure, never traffic) with confident refusal skills.`,
  },
  {
    id: "les-g9-moral-06",
    grade: 9,
    sort_order: 113,
    title_km: "ច្បាប់ភូមិបាល សិទ្ធិកម្មសិទ្ធិ និងការអភិវឌ្ឍមូលដ្ឋាន",
    title_en: "Land Law, Property Rights & Local Commune Development",
    summary_km: "ប្រភេទដីធ្លីតាមច្បាប់ភូមិបាលកម្ពុជា ប្លង់កម្មសិទ្ធិស្របច្បាប់ និងតួនាទីក្រុមប្រឹក្សាឃុំ-សង្កាត់",
    summary_en: "Cambodian Land Law classifications (State vs Private), legal land titles, and Commune/Sangkat participatory development",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-06" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩ - ជំពូកទី ៣)
- បែងចែកប្រភេទដីធ្លីស្នូលតាម **ច្បាប់ភូមិបាលឆ្នាំ ២០០១ (Cambodian Land Law)**។
- យល់ដឹងពីសារៈសំខាន់នៃ **បណ្ណកម្មសិទ្ធិដីធ្លី** និងតួនាទី **ក្រុមប្រឹក្សាឃុំ-សង្កាត់**។

## ២. ប្រភេទដីធ្លីតាមច្បាប់ភូមិបាលកម្ពុជា
1. **ដីសាធារណៈរបស់រដ្ឋ (State Public Land):** ទ្រព្យបម្រើផលប្រយោជន៍សាធារណៈ (ផ្លូវថ្នល់ ទន្លេ បឹង សាលារៀន មន្ទីរពេទ្យ ព្រៃការពារ) — **មិនអាចលក់ដូរ ឬក្លាយជាកម្មសិទ្ធិឯកជនបានទេ**។
2. **ដីឯកជនរបស់រដ្ឋ (State Private Land):** ដីរដ្ឋដែលអាចជួល ឬផ្តល់សម្បទានដីសង្គមកិច្ច/សេដ្ឋកិច្ចស្របតាមច្បាប់។
3. **ដីកម្មសិទ្ធិឯកជន (Private Land):** ដីស្រែ ចម្ការ លំនៅឋានរបស់ប្រជាពលរដ្ឋដែលមានបណ្ណកម្មសិទ្ធិស្របច្បាប់ (ប្លង់រឹង/បណ្ណសម្គាល់សិទ្ធិកាន់កាប់)។
4. **ដីសហគមន៍ជនជាតិដើមភាគតិច & ដីវត្តអារាម៖** ការពារសិទ្ធិប្រើប្រាស់សមូហភាព និងសាសនា។

## ៣. ការអភិវឌ្ឍមូលដ្ឋាន និងវិមជ្ឈការ (ឃុំ-សង្កាត់)
- **ក្រុមប្រឹក្សាឃុំ-សង្កាត់ (ជាប់ឆ្នោតអាណត្តិ ៥ ឆ្នាំ):** គ្រប់គ្រងផែនការអភិវឌ្ឍន៍មូលដ្ឋាន (ផ្លូវលំ ប្រឡាយទឹក សន្តិសុខភូមិ និងសេវាអត្រានុកូលដ្ឋាន)។
- **ការចូលរួមរបស់ពលរដ្ឋ៖** ផ្តល់យោបល់ក្នុងកិច្ចប្រជុំភូមិ-ឃុំ ថែរក្សាសមិទ្ធផលសាធារណៈ និងបង់ពន្ធស្របច្បាប់។

## ៤. ការដោះស្រាយទំនាស់ដីធ្លីដោយសន្តិវិធី
មិនត្រូវរំលោភបំពានដីសាធារណៈរដ្ឋ ឬប្រើអំពើហិង្សាឡើយ ត្រូវប្រើឯកសារបញ្ជាក់កម្មសិទ្ធិ និងដោះស្រាយតាមអាជ្ញាធរមូលដ្ឋាន-គណៈកម្មការសុរិយោដី ឬតុលាការ។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. **ផ្លូវសាធារណៈ ទន្លេ បឹង និងសាលារៀន** ជា **ដីសាធារណៈរបស់រដ្ឋ** ហាមរំលោភយកធ្វើកម្មសិទ្ធិឯកជន។
2. ការចុះបញ្ជីបណ្ណកម្មសិទ្ធិដីធ្លី (ប្លង់រឹង) ការពារសុវត្ថិភាពផ្លូវច្បាប់ និងកាត់បន្ថយជម្លោះដីធ្លី។`,
    body_en: `## 1. Land Classifications (2001 Land Law)
- **State Public Land:** Roads, rivers, schools, public parks (inalienable for public benefit).
- **State Private Land:** State holdings transferable/leasable via social or legal concessions.
- **Private Land:** Citizen residences and farms protected by formal legal titles.

## 2. Commune/Sangkat Local Governance
Elected every 5 years to deliver local roads, canals, civil registration, and participatory community planning.`,
  },
  {
    id: "les-g9-moral-u2-exam",
    grade: 9,
    sort_order: 114,
    title_km: "វិញ្ញាសាវាយតម្លៃជំពូកទី ២ ៖ សហគមន៍ ស្ថាប័នរដ្ឋ និងច្បាប់ភូមិបាល",
    title_en: "Unit 2 Assessment: Community, State Organs & Land Law",
    summary_km: "ប្រឡងសាកល្បងជំពូកទី ២ ៖ បង្ការគ្រឿងញៀន ស្ថាប័ន ៣ អំណាច ការបោះឆ្នោត ១៨+ និងច្បាប់ភូមិបាល",
    summary_en: "Mid-course checkpoint testing drug prevention, constitutional powers, voting rights, and land law protections",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-u2-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ២
1. **សហគមន៍ & គ្រឿងញៀន:** គោលការណ៍ «៣ កុំ» និងជំនាញដោះស្រាយទំនាស់ដោយសន្តិវិធី។
2. **ស្ថាប័នរដ្ឋ (១៩៩៣):** នីតិប្បញ្ញត្តិ (រដ្ឋសភា-ព្រឹទ្ធសភា), នីតិប្រតិបត្តិ (រាជរដ្ឋាភិបាល), តុលាការ (ឯករាជ្យ); បោះឆ្នោត ១៨+, ឈរឈ្មោះ ២៥+។
3. **ច្បាប់ភូមិបាល & ឃុំ-សង្កាត់:** ដីសាធារណៈរដ្ឋ vs ដីឯកជនរដ្ឋ vs ដីកម្មសិទ្ធិឯកជន; អាណត្តិក្រុមប្រឹក្សាឃុំ-សង្កាត់ ៥ ឆ្នាំ។`,
    body_en: `## Unit 2 Synthesis: State & Community
Comprehensive checkpoint linking non-violent communities, constitutional separation of powers, and legal land stewardship.`,
  },
  {
    id: "les-g9-moral-07",
    grade: 9,
    sort_order: 115,
    title_km: "សិទ្ធិមនុស្ស តម្លាភាព ការប្រឆាំងអំពើពុករលួយ និងពលរដ្ឋឌីជីថល",
    title_en: "Human Rights, Anti-Corruption & Responsible Digital Citizenship",
    summary_km: "សេចក្តីប្រកាសសិទ្ធិមនុស្សសកល (UDHR ១៩៤៨) ផលវិបាកអំពើពុករលួយ និងសីលធម៌ប្រើប្រាស់បណ្តាញសង្គម",
    summary_en: "Universal Declaration of Human Rights (1948), integrity against corruption, media literacy, and cyber-ethics",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-07" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩ - ជំពូកទី ៣)
- ស្គាល់គោលការណ៍ស្នូលនៃ **សិទ្ធិមនុស្សសកល (UDHR ១៩៤៨)** និងសមភាពយេនឌ័រ។
- វិភាគផលប៉ះពាល់នៃ **អំពើពុករលួយ** និងអនុវត្តសីលធម៌ **ពលរដ្ឋឌីជីថល (Digital Citizenship)**។

## ២. សិទ្ធិមនុស្ស និងសមភាពយេនឌ័រ
- មនុស្សគ្រប់រូបកើតមកមានសេរីភាព និងសមភាពក្នុងសេចក្តីថ្លៃថ្នូរ និងសិទ្ធិ (មាត្រា ១ UDHR ១០ ធ្នូ ១៩៤៨)។
- **សមភាពយេនឌ័រ (Gender Equality):** ស្ត្រី និងបុរសមានសិទ្ធិស្មើគ្នាក្នុងការទទួលការអប់រំ ការងារ ប្រាក់ឈ្នួល និងតួនាទីដឹកនាំសង្គម។

## ៣. តម្លាភាព និងការប្រឆាំងអំពើពុករលួយ
- អំពើពុករលួយ (សូកប៉ាន់ បក្ខពួកនិយម កេងបន្លំទ្រព្យសាធារណៈ) បំផ្លាញយុត្តិធម៌សង្គម បន្ទាបគុណភាពអប់រំ-សុខាភិបាល និងរារាំងការអភិវឌ្ឍជាតិ។
- សិស្សអាចចូលរួមចាប់ពីថ្ងៃនេះតាមរយៈ **ភាពស្មោះត្រង់ក្នុងការប្រឡង (មិនលួចចម្លង/សូកប៉ាន់)** និងការរក្សាតម្លាភាព។

## ៤. សីលធម៌ពលរដ្ឋឌីជីថល (Digital Ethics)
- **ការផ្ទៀងផ្ទាត់ព័ត៌មាន (Fact-Checking):** កុំចែករំលែកព័ត៌មានក្លែងក្លាយ (Fake News) ដោយមិនបានពិនិត្យប្រភពផ្លូវការ។
- **ការការពារភាពឯកជន និងសុវត្ថិភាព៖** មិនបង្ហោះរូបភាព/ទិន្នន័យផ្ទាល់ខ្លួនអ្នកដទៃ មិនប្រើពាក្យប្រមាថតាមអ៊ីនធឺណិត (Cyberbullying) និងគោរពកម្មសិទ្ធិបញ្ញា។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ទិវាសិទ្ធិមនុស្សអន្តរជាតិប្រារព្ធនៅថ្ងៃទី **១០ ខែធ្នូ** ជារៀងរាល់ឆ្នាំ (UDHR ១៩៤៨)។
2. សុចរិតភាពសិក្សា និងការប្រើប្រាស់ប្រព័ន្ធឌីជីថលដោយទំនួលខុសត្រូវគឺជាគ្រឹះនៃពលរដ្ឋគំរូសតវត្សទី ២១។`,
    body_en: `## 1. Human Rights & Anti-Corruption Integrity
UDHR (December 10, 1948) affirms universal human dignity and gender equality. Corruption undermines schools, clinics, and public trust; civic integrity begins with academic honesty and fairness.

## 2. Digital Citizenship
Verify official sources before sharing news, prevent cyberbullying, safeguard personal data, and respect intellectual property.`,
  },
  {
    id: "les-g9-moral-08",
    grade: 9,
    sort_order: 116,
    title_km: "ការចូលរួមអភិវឌ្ឍន៍សហគមន៍ ការងារស្ម័គ្រចិត្ត និងការថែរក្សាបរិស្ថាន",
    title_en: "Civic Volunteerism, Environmental Ethics & Sustainable Communities",
    summary_km: "តួនាទីយុវជនក្នុងសហគមន៍ កាកបាទក្រហម-កាយរឹទ្ធិ ការការពារបរិស្ថាន និងការថែរក្សាសម្បត្តិសាធារណៈ",
    summary_en: "Youth civic volunteerism (Youth Red Cross, Scouts), environmental stewardship, and protecting public heritage",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-08" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩ - ជំពូកទី ៣)
- រៀបរាប់ពីតួនាទីយុវជនក្នុង **ការងារស្ម័គ្រចិត្ត** និងកិច្ចការអភិវឌ្ឍន៍សហគមន៍។
- អនុវត្តសីលធម៌បរិស្ថាន និងការការពារទ្រព្យសម្បត្តិសាធារណៈ-បេតិកភណ្ឌជាតិ។

## ២. ការងារស្ម័គ្រចិត្ត និងសមាគមយុវជន
- ការចូលរួម **កាកបាទក្រហមយុវជនកម្ពុជា**, **កាយរឹទ្ធិ**, ក្រុមស្ម័គ្រចិត្តអនាម័យ និងយុទ្ធនាការបង្រៀនសិស្សប្អូន បណ្តុះស្មារតីមេត្តាធម៌ និងភាពជាអ្នកដឹកនាំ។
- ការស្ម័គ្រចិត្តជួយកសាងបណ្ណាល័យសាលា ជួយចាស់ជរាគ្មានទីពឹង និងជនរងគ្រោះធម្មជាតិ។

## ៣. សីលធម៌បរិស្ថាន និងការការពារទ្រព្យសម្បត្តិសាធារណៈ
- **ទ្រព្យសម្បត្តិសាធារណៈ៖** តុ-កៅអីសាលារៀន ផ្លូវថ្នល់ ភ្លើងបំភ្លឺផ្លូវ សួនច្បារ និងប្រាសាទបុរាណ — ត្រូវថែរក្សាជំនួសឱ្យការបំផ្លិចបំផ្លាញ ឬគូសវាសផ្តេសផ្តាស។
- **កាតព្វកិច្ចបរិស្ថាន៖** កាត់បន្ថយថង់ប្លាស្ទិក ញែកសំរាមតាមធុង ដាំដើមឈើ មិនបោះសំរាមចូលទន្លេ-ប្រឡាយ និងសន្សំសំចៃទឹក-អគ្គិសនី។

## ៤. ការអភិវឌ្ឍប្រកបដោយចីរភាព (SDGs) នៅថ្នាក់សាលា
គម្រោង «សាលារៀនបៃតង» (សាលាស្អាត គ្មានប្លាស្ទិក រុក្ខជាតិបៃតង និងសុវត្ថិភាព) ជួយទាំងសុខភាពសិស្ស និងកាត់បន្ថយបម្រែបម្រួលអាកាសធាតុ។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. យុវជនជា «ទំពាំងស្នងឫស្សី» មិនត្រឹមតែជាអ្នកទទួលផលទេ តែជា **ដៃគូសកម្មក្នុងការអភិវឌ្ឍសហគមន៍**។
2. ការការពារទ្រព្យសាធារណៈ និងបរិស្ថានជាកាតព្វកិច្ចរួមរបស់ពលរដ្ឋល្អទាំងអស់គ្នា។`,
    body_en: `## 1. Youth Volunteerism
Active participation in Youth Red Cross, Scouts, peer tutoring, and disaster relief fosters empathy, leadership, and strong community resilience.

## 2. Public Property & Eco-Stewardship
Safeguarding school furniture, roads, heritage monuments, and clean waterways fulfills every citizen's shared environmental and civic duty.`,
  },
  {
    id: "les-g9-moral-02-p1",
    grade: 9,
    sort_order: 117,
    title_km: "លំហាត់ករណីសិក្សា ៖ ច្បាប់រដ្ឋធម្មនុញ្ញ សិទ្ធិពលរដ្ឋ និងសីលធម៌សង្គម",
    title_en: "Applied Case Studies: Constitutional Law, Traffic & Civic Ethics",
    summary_km: "វិភាគស្ថានភាពជាក់ស្តែងប្រឡងឌីប្លូម៖ តួនាទី ៣ អំណាច ករណីចរាចរណ៍-ដីធ្លី និងសីលធម៌ឌីជីថល",
    summary_en: "Scenario-based case analysis testing constitutional organs, traffic laws, UN CRC situations, land titles, and digital ethics",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "practice",
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-02-p1" },
    body_km: `## ១. វិធីសាស្ត្រឆ្លើយសំណួរ «ករណីសិក្សា (Case Study)» ប្រឡងឌីប្លូម
1. **កំណត់បញ្ហា និងភាគីពាក់ព័ន្ធ៖** តើជម្លោះ ឬស្ថានភាពនោះទាក់ទងនឹងច្បាប់អ្វី (ចរាចរណ៍, UN CRC, ច្បាប់ភូមិបាល, សិទ្ធិពលរដ្ឋ)?
2. **យោងគោលការណ៍ច្បាប់ ឬសីលធម៌៖** បញ្ជាក់ស្ថាប័ន ឬមាត្រាច្បាប់ពាក់ព័ន្ធ (ឧ. រដ្ឋសភា/តុលាការ, ដីសាធារណៈរដ្ឋ, មិនហិង្សា)។
3. **ស្នើដំណោះស្រាយស្ថាបនា៖** ដំណោះស្រាយដោយសន្តិវិធី និងគោរពនីតិរដ្ឋ។

## ២. ករណីសិក្សាគំរូ ៣ ប្រភេទ
- **ករណីទី ១ (ស្ថាប័នរដ្ឋ)៖** ជនល្មើសបំពានកម្មសិទ្ធិដីសាធារណៈរដ្ឋតាមដងផ្លូវ $\\implies$ ជាតួនាទីអាជ្ញាធរមូលដ្ឋាន-ប្រតិបត្តិទប់ស្កាត់ និង **តុលាការ** ជំនុំជម្រះស្របច្បាប់ (មិនមែនរដ្ឋសភាកាត់ក្តីទេ)។
- **ករណីទី ២ (សិទ្ធិកុមារ)៖** កុមារអាយុ ១២ ឆ្នាំត្រូវបង្ខំឈប់រៀនទៅធ្វើការងារធ្ងន់ $\\implies$ រំលោភលើ **សិទ្ធិការពារ** និង **សិទ្ធិអភិវឌ្ឍ (ការអប់រំ)** ក្រោម UN CRC។
- **ករណីទី ៣ (ពលរដ្ឋឌីជីថល)៖** មិត្តភក្តិផ្ញើព័ត៌មានមិនពិតគ្មានប្រភព $\\implies$ ផ្ទៀងផ្ទាត់ប្រភពផ្លូវការ និងមិនចុច Share បន្តដើម្បីកុំឱ្យសង្គមច្របូកច្របល់។

## ៣. កំហុសដែលសិស្សឧស្សាហ៍ភ្លេច
1. កុំច្រឡំមុខងារ **រដ្ឋសភា** (អនុម័តច្បាប់) ជាមួយ **តុលាការ** (កាត់ក្តី)។
2. អាយុបោះឆ្នោត (**១៨ ឆ្នាំ**) ខុសពីអាយុឈរឈ្មោះតំណាងរាស្ត្រ (**២៥ ឆ្នាំ**)។

## ៤. គន្លឹះប្រឡងឌីប្លូម
ឆ្លើយច្បាស់លាស់ដោយភ្ជាប់ **«សិទ្ធិ + កាតព្វកិច្ច + ដំណោះស្រាយដោយសន្តិវិធី»** ជានិច្ច។`,
    body_en: `## 1. Case-Study Method
1) Identify the issue and applicable legal/ethical framework; 2) Distinguish state institutional powers (Legislature makes law, Courts adjudicate); 3) Propose peaceful, law-abiding resolution.

## 2. Core Distinctions
Verify voting (18+) vs candidacy (25+) thresholds, State Public Land protections, and fact-checking before sharing digital posts.`,
  },
  {
    id: "les-g9-moral-u3-exam",
    grade: 9,
    sort_order: 118,
    title_km: "វិញ្ញាសាប្រឡងសាកល្បងឌីប្លូម ៖ សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩",
    title_en: "Grade 9 Morality & Civics Brevet Final Exam",
    summary_km: "វិញ្ញាសាសមាសបញ្ចប់ថ្នាក់ទី ៩ ៖ ឥរិយាបថខ្មែរ គ្រួសារ សិទ្ធិកុមារ ចរាចរណ៍ ស្ថាប័នរដ្ឋ ១៩៩៣ ច្បាប់ភូមិបាល និងសិទ្ធិមនុស្ស",
    summary_en: "Complete MoEYS Grade 9 Brevet Morality & Civics final assessment spanning personal ethics, traditions, constitutional law, and citizenship",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-u3-exam" },
    body_km: `## ១. ផែនទីរំលឹកវិញ្ញាសាប្រឡងឌីប្លូម សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩
1. **សីលធម៌ និងប្រពៃណី (ជំពូកទី ១)៖** ការគោរពអ្នកដទៃ សំពះ ៥ បែប បុណ្យចូលឆ្នាំ-ភ្ជុំបិណ្ឌ-អុំទូក កតញ្ញូគ្រួសារ ភាពជាអ្នកដឹកនាំល្អ។
2. **ច្បាប់ និងសហគមន៍ (ជំពូកទី ២)៖** នីតិរដ្ឋ, UN CRC ៤ ប្រការ (<18 ឆ្នាំ), ច្បាប់ចរាចរណ៍, បង្ការគ្រឿងញៀន («៣ កុំ»), សន្តិវិធី។
3. **ស្ថាប័នរដ្ឋ និងពលរដ្ឋសកល (ជំពូកទី ៣)៖** រដ្ឋធម្មនុញ្ញ ១៩៩៣, បាវចនា «ជាតិ សាសនា ព្រះមហាក្សត្រ», ៣ អំណាច, បោះឆ្នោត ១៨+/ឈរឈ្មោះ ២៥+, ច្បាប់ភូមិបាល ២០០១, UDHR ១០ ធ្នូ ១៩៤៨, តម្លាភាព ពលរដ្ឋឌីជីថល និងបរិស្ថាន។`,
    body_en: `## Grade 9 Morality & Civics Brevet Final Exam
National Diploma mastery synthesis connecting personal values, Khmer cultural ethics, UN Child Rights, constitutional democracy, Land Law, and modern civic stewardship.`,
  },
  // ==========================================
  // GRADE 9 KHMER LITERATURE — MoEYS EXPANSIONS & EXAMS
  // ==========================================
  {
    id: "les-g9-khmer-05",
    grade: 9,
    sort_order: 102,
    title_km: "កាព្យសាស្ត្រខ្មែរ ៖ បទបន្ទោលកាក បទភុជង្គលីលា និងបទពាក្យ ៨",
    title_en: "Khmer Poetics: Bantol Kak, Phuchong Lila & 8-Syllable Meters",
    summary_km: "រចនាសម្ព័ន្ធឃ្លា-ព្យាង្គ ចំណាប់ចួនផ្ទៃក្នុង-ឆ្លងវគ្គ និងការចុះចង្វាក់ក្នុងបទកំណាព្យថ្នាក់ទី ៩",
    summary_en: "Stanza-syllable structures, internal and interlocking rhymes, and scansion of MoEYS Grade 9 classical Khmer meters",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-05" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាខ្មែរ ថ្នាក់ទី ៩)
- វិភាគរចនាសម្ព័ន្ធព្យាង្គ ចំណាប់ចួន និងចង្វាក់នៃកំណាព្យ **បទបន្ទោលកាក**, **បទភុជង្គលីលា** និង **បទពាក្យ ៨**។
- សូត្រ និងតែងកំណាព្យខ្លីៗត្រឹមត្រូវតាមក្បួនកាព្យសាស្ត្រខ្មែរ។

## ២. បទបន្ទោលកាក (៤ ឃ្លា៖ ៤–៦–៤–៦ ព្យាង្គ = ២០ ព្យាង្គ/ល្បះ)
- **ចំនួនឃ្លា និងព្យាង្គ៖** ក្នុង ១ ល្បះមាន ៤ ឃ្លា៖ ឃ្លាទី ១ (៤ ព្យាង្គ), ឃ្លាទី ២ (៦ ព្យាង្គ), ឃ្លាទី ៣ (៤ ព្យាង្គ), ឃ្លាទី ៤ (៦ ព្យាង្គ)។
- **ចំណាប់ចួនក្នុងល្បះ៖** ព្យាង្គទី ៤ នៃឃ្លាទី ១ ចួននឹងព្យាង្គទី ៣ ឬ ៤ នៃឃ្លាទី ២; ព្យាង្គទី ៦ នៃឃ្លាទី ២ ចួននឹងព្យាង្គទី ៤ នៃឃ្លាទី ៣ និងព្យាង្គទី ៣ នៃឃ្លាទី ៤។
- **ចួនឆ្លងវគ្គ៖** ព្យាង្គទី ៦ នៃឃ្លាទី ៤ នៃវគ្គទី ១ ចួននឹងព្យាង្គទី ៤ នៃឃ្លាទី ១ នៃវគ្គបន្ទាប់។

## ៣. បទភុជង្គលីលា (៣ ឃ្លា៖ ៦–៤–៤ ព្យាង្គ = ១៤ ព្យាង្គ/ល្បះ)
- **រចនាសម្ព័ន្ធ៖** ១ ល្បះមាន ៣ ឃ្លា៖ ឃ្លាទី ១ (៦ ព្យាង្គ) + ឃ្លាទី ២ (៤ ព្យាង្គ) + ឃ្លាទី ៣ (៤ ព្យាង្គ)។
- **ចំណាប់ចួន៖** ព្យាង្គទី ៦ នៃឃ្លាទី ១ ចួននឹងព្យាង្គទី ៤ នៃឃ្លាទី ២; ព្យាង្គទី ៤ នៃឃ្លាទី ៣ ចួនឆ្លងទៅព្យាង្គទី ៤ នៃឃ្លាទី ១ វគ្គបន្ទាប់ (ប្រើសូត្របទទំនួញឬពិពណ៌នាស្លុតចិត្តដូចដំណើរស្តេចពស់លូន)។

## ៤. បទពាក្យ ៨ (៤ ឃ្លា × ៨ ព្យាង្គ = ៣២ ព្យាង្គ/ល្បះ)
- **ចង្វាក់ឈប់ (Caesura):** ក្នុង ១ ឃ្លាអាចចែកជា ៣–៥ ឬ ៤–៤ ព្យាង្គ។
- **ចំណាប់ចួនក្នុងវគ្គ៖** ព្យាង្គទី ៨ (ឃ្លា ១) → ព្យាង្គទី ៣ ឬ ៥ (ឃ្លា ២); ព្យាង្គទី ៨ (ឃ្លា ២) → ព្យាង្គទី ៨ (ឃ្លា ៣) និងព្យាង្គទី ៣ ឬ ៥ (ឃ្លា ៤); ព្យាង្គទី ៨ (ឃ្លា ៤) ចួនឆ្លងវគ្គទៅព្យាង្គទី ៨ (ឃ្លា ២ វគ្គថ្មី)។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ចាំចំនួនព្យាង្គប្រចាំបទ៖ **បន្ទោលកាក = 4-6-4-6 (២០ ព្យាង្គ)**, **ភុជង្គលីលា = 6-4-4 (១៤ ព្យាង្គ)**, **ពាក្យ ៨ = 8-8-8-8 (៣២ ព្យាង្គ)**។
2. ការចួន «រលាស់» (ជួនមុខ/ជួនក្នុង) និង «ចួនឆ្លងវគ្គ» បង្កើតសូររណ្តំពីរោះក្នុងអក្សរសិល្ប៍កាព្យ។`,
    body_en: `## 1. Classical Poetic Syllable Matrix
- **Bantol Kak:** 4 lines of 4-6-4-6 syllables (20 syllables/stanza).
- **Phuchong Lila:** 3 lines of 6-4-4 syllables (14 syllables/stanza), gliding rhythm named after a serpent's movement.
- **8-Syllable Meter (Pouk 8):** 4 lines × 8 syllables (32/stanza), pairing 3-5 pauses with strict stanza-to-stanza linking rhymes.`,
  },
  {
    id: "les-g9-khmer-06",
    grade: 9,
    sort_order: 103,
    title_km: "អំណានយល់ន័យ អត្ថបទអប់រំ និងរឿងព្រេងប្រៀបធៀប",
    title_en: "Reading Comprehension: Literary Themes, Proverb & Fable Morality",
    summary_km: "វិភាគតម្លៃអប់រំក្នុងអត្ថបទអក្សរសិល្ប៍ ន័យត្រង់-ន័យធៀប ទំនាស់តួអង្គ និងការទាញមេរៀនជីវិត",
    summary_en: "Extracting literal/figurative layers, character conflicts, author tone, and ethical lessons from Khmer tales and essays",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-06" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាខ្មែរ ថ្នាក់ទី ៩)
- បែងចែក **ប្រធានបទ (Topic)** និង **គំនិតអប់រំស្នូល (Theme/Message)** នៃអត្ថបទអំណាន។
- វិភាគរចនាសម្ព័ន្ធ **រឿងខ្លី/រឿងព្រេង** (ផ្តើមរឿង → ចំណុចវិបត្តិ → កំពូលរឿង → ដំណោះស្រាយ)។

## ២. ន័យត្រង់ ន័យធៀប និងតម្លៃអប់រំ
- **ន័យត្រង់៖** ខ្លឹមសារពិតតាមន័យវចនានុក្រមនៃពាក្យក្នុងអត្ថបទ។ ឧ. «ដើមឈើធំរមែងរងខ្យល់ព្យុះខ្លាំង» = ដើមឈើខ្ពស់ប៉ះខ្យល់ច្រើន។
- **ន័យធៀប៖** អត្ថន័យបង្កប់ជ្រៅអប់រំជីវិត។ ឧ. អ្នកមានឋានៈខ្ពស់ ឬអ្នកទទួលខុសត្រូវធំ តែងជួបឧបសគ្គ និងការសាកល្បងធំ។

## ៣. ធាតុផ្សំ ៥ នៃរឿងនិទាន/ប្រលោមលោក
1. **តួអង្គ (Characters):** តួអង្គឯកវិជ្ជមាន vs អវិជ្ជមាន (វិភាគតាម *សម្តី អំពើ គំនិត*)។
2. **កាល-អាកាស (Setting):** សម័យកាល ទីតាំង បរិយាកាសសង្គម។
3. **ដំណើររឿង (Plot):** ផ្តើម → បញ្ហាចោទ → វិបត្តិកំពូល → បញ្ចប់។
4. **ទំនាស់ (Conflict):** ទំនាស់មនុស្ស-មនុស្ស ឬមនុស្ស-សង្គម។
5. **ឧត្តមគតិរឿង (Moral Theme):** សារដាស់តឿនរបស់អ្នកនិពន្ធ។

## ៤. ការវិភាគតួអង្គប្រកបដោយភាពសត្យានុម័ត
កុំវិនិច្ឆ័យតួអង្គតាមអារម្មណ៍ផ្ទាល់ខ្លួនដោយគ្មានភស្តុតាង — ត្រូវលើក **សកម្មភាព និងពាក្យសម្តីជាក់ស្តែងក្នុងរឿង** មកបញ្ជាក់ជានិច្ច។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. សំណួរវិញ្ញាសាឌីប្លូមតែងសួរ៖ *«ចូរបង្ហាញគុណសម្បត្តិ/គុណវិបត្តិតួអង្គ X ដោយលើកភស្តុតាងក្នុងរឿង»* — ត្រូវរៀបរាប់ **ចរិតលក្ខណៈ + សកម្មភាពបញ្ជាក់**។
2. ការអានសំណួរឱ្យចំអ្វីដែលសំណួរសួរ (*ហេតុអ្វី / ដូចម្តេច / តម្លៃអប់រំ*) ជួយសន្សំពេល និងទទួលពិន្ទុពេញ។`,
    body_en: `## 1. Story Architecture & Character Evidence
Analyze narratives across Setting, Plot arc (exposition, rising conflict, climax, resolution), and Conflict, supporting every character judgment with direct textual actions and dialogue.

## 2. Literal vs Figurative Proverb Layers
Distinguish surface dictionary semantics from deep ethical metaphors frequently evaluated on Brevet comprehension sections.`,
  },
  {
    id: "les-g9-khmer-u1-exam",
    grade: 9,
    sort_order: 104,
    title_km: "វិញ្ញាសាវាយតម្លៃជំពូកទី ១ ៖ អក្សរសិល្ប៍ កំណាព្យ និងអំណាន",
    title_en: "Unit 1 Assessment: Kulap Pailin, Poetics & Literary Reading",
    summary_km: "សាកល្បងចំណេះដឹងជំពូកទី ១ ៖ កុលាបប៉ៃលិន ចង្វាក់កាព្យ បន្ទោលកាក-ភុជង្គលីលា-ពាក្យ ៨ និងន័យធៀប",
    summary_en: "Checkpoint exam on Kulap Pailin themes, classical Khmer poetic meters, and literal-figurative reading skills",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-u1-exam" },
    body_km: `## ១. ផែនទីរំលឹកជំពូកទី ១
1. **កុលាបប៉ៃលិន (ញ៉ុក ថែម)៖** ចៅចិត្រ-ឃុននារី-ហ្លួងរតនសម្បត្តិ; គំនិតគោល *«អត្តាហិ អត្តនោ នាថោ»*។
2. **កាព្យសាស្ត្រ៖** បន្ទោលកាក (4-6-4-6), ភុជង្គលីលា (6-4-4), ពាក្យ ៨ (8-8-8-8)។
3. **អំណានវិញ្ញាសា៖** ន័យត្រង់-ន័យធៀប, រចនាសម្ព័ន្ធរឿង ៥ ធាតុ និងការដកស្រង់ភស្តុតាងតួអង្គ។`,
    body_en: `## Unit 1 Synthesis: Literature & Poetry
Integrated checkpoint verifying character comprehension, classical meter syllable/rhyme counting, and figurative proverb decoding.`,
  },
  {
    id: "les-g9-khmer-07",
    grade: 9,
    sort_order: 106,
    title_km: "វេយ្យាករណ៍ខ្មែរ ៖ នាមគ្រប់ប្រភេទ ករណនាម និងការកនាម",
    title_en: "Khmer Grammar: Noun Classes, Instrumental & Agentive Nouns",
    summary_km: "នាមជីវចល-អជីវចល រូបី-អរូបី សាធារណ៍-អសាធារណ៍ ករណនាម (ឧបករណ៍) និងការកនាម (អ្នកធ្វើ)",
    summary_en: "Animate/inanimate, concrete/abstract, common/proper nouns, plus Khmer morphological instrumental and agentive nouns",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-07" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាខ្មែរ ថ្នាក់ទី ៩)
- បែងចែកប្រភេទនៃ **នាម** តាមន័យ និងមុខងារក្នុងវេយ្យាករណ៍ខ្មែរ។
- សម្គាល់ **ករណនាម (នាមករណ៍)** និង **ការកនាម (នាមការក៍)** កើតពីផ្នត់កម្លាយខ្មែរ។

## ២. ការចាត់ថ្នាក់នាម ៣ គូស្នូល
1. **នាមជីវចល vs នាមអជីវចល៖** មានជីវិត (*មនុស្ស ត្រី សត្វព្រៃ*) vs គ្មានជីវិត (*តុ សៀវភៅ ថ្ម ទឹក*)។
2. **នាមរូបី vs នាមអរូបី៖** មានរូបរាងប៉ះ-មើលឃើញ (*ផ្ទះ ដើមឈើ ដី*) vs គ្មានរូបរាង (*សេចក្តីស្រឡាញ់ យុត្តិធម៌ គំនិត ប្រាជ្ញា*)។
3. **នាមសាធារណ៍ vs នាមអសាធារណ៍៖** ឈ្មោះទូទៅ (*ខេត្ត ទន្លេ សិស្ស*) vs ឈ្មោះចំជាក់លាក់ (*ខេត្តប៉ៃលិន ទន្លេមេគង្គ ចៅចិត្រ*)។

## ៣. នាមករណ៍ (ករណនាម) និង នាមការក៍ (ការកនាម)
- **ករណនាម (នាមប្រាប់ប្រដាប់ប្រដា/ឧបករណ៍ប្រើប្រាស់)៖** កើតពីកិរិយាសព្ទបន្ថែមផ្នត់ មានន័យថា *ប្រដាប់សម្រាប់ធ្វើអ្វីមួយ*។
  - *ឧទាហរណ៍៖* **បុក** $\\to$ *ត្បាល់/ប្រដាប់* (**ទ្រនប់, ចំណុច, ប្រដាប់**); **ដាំ/ដេរ** $\\to$ **ចំណារ, កំណាត់, ទំនប់, រនាស់** (*រាស់ $\\to$ រនាស់*: ប្រដាប់សម្រាប់រាស់ដី), **ច្រូត $\\to$ កណ្តៀវ**។
- **ការកនាម (នាមប្រាប់អ្នកប្រព្រឹត្តអំពើ / អ្នកជំនាញ)៖** កើតពីពាក្យ «អ្នក / ជាង / មេ» + កិរិយាសព្ទ ឬផ្នត់សម្គាល់បុគ្គលធ្វើសកម្មភាព។
  - *ឧទាហរណ៍៖* *អ្នកនិពន្ធ, អ្នកដឹកនាំ, ជាងឈើ, កសិករ, កម្មករ, ចំណុះ (អ្នកនៅក្រោម), ស្មៀន, មេភូមិ*។

## ៤. ការប្រើប្រាស់នាមកំណត់ឯកវចនៈ-ពហុវចនៈក្នុងភាសាខ្មែរ
ភាសាខ្មែរមិនថែម *-s* លើនាមទេ គឺប្រើបរិមាណសព្ទ ឬរណបនាម (*សៀវភៅពីរក្បាល, សិស្សទាំងឡាយ, គោមួយហ្វូង*)។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. **នាមអរូបី** (*ភាពស្មោះត្រង់ ចំណេះវិជ្ជា ទុក្ខសោក*) ឧស្សាហ៍ចេញសួរញឹកញាប់ — ចំណាំទម្រង់ *សេចក្តី... / ភាព...*។
2. **ករណនាម** = ប្រដាប់/ឧបករណ៍ (*រនាស់ កំណល់ ទំនប់*), **ការកនាម** = បុគ្គល/អ្នកធ្វើ (*អ្នកនិពន្ធ កសិករ*)។`,
    body_en: `## 1. Three Core Noun Dichotomies
Classify Khmer nouns by animacy (*ជីវចល/អជីវចល*), tangibility (*រូបី/អរូបី* — notably abstract qualities formed with *សេចក្តី/ភាព*), and common vs proper designation (*សាធារណ៍/អសាធារណ៍*).

## 2. Instrumental vs Agentive Nouns
- **Instrumental (*ករណនាម*):** Tools or devices formed via infix/prefix (e.g., *រាស់ $\\to$ រនាស់*).
- **Agentive (*ការកនាម*):** Doers or specialists formed with *អ្នក / ជាង / -ករ* (*អ្នកនិពន្ធ, កសិករ*).`,
  },
  {
    id: "les-g9-khmer-08",
    grade: 9,
    sort_order: 107,
    title_km: "ពាក្យកម្លាយ (ផ្នត់ដើម-ផ្នត់ជែក) សទិសសព្ទ និងន័យដូច-ន័យផ្ទុយ",
    title_en: "Khmer Morphology (Prefixes & Infixes), Homophones & Semantics",
    summary_km: "វិធីបង្កើតពាក្យកម្លាយដោយផ្នត់ដើម (ប-, ព-, សំ-, អំ-) និងផ្នត់ជែក (-ន-, -ម-, -អំ-) ព្រមទាំងសទិសសព្ទ",
    summary_en: "Khmer word derivation via prefixes and infixes (-ន-, -ម-, -អំ-), homophones, synonyms, and antonyms",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-08" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាខ្មែរ ថ្នាក់ទី ៩)
- បំបែក **ពាក្យកម្លាយ** ទៅជា **ពាក្យឫស + ផ្នត់ដើម ឬ ផ្នត់ជែក** (MoEYS ថ្នាក់ទី ៩)។
- បែងចែក **សទិសសព្ទ (សូរដូច-សរសេរផ្សេង)**, **វេវចនសព្ទ (ន័យដូច)** និង **បដិសព្ទ (ន័យផ្ទុយ)**។

## ២. ពាក្យកម្លាយ (Derivation by Prefix & Infix)
1. **ផ្នត់ដើម (Prefixes: [ប-], [ព-], [កំ-], [សំ-], [ប្រ-])៖** ដាក់ពីមុខពាក្យឫស ដើម្បីផ្លាស់ប្តូរន័យ ឬធ្វើឱ្យអ្នកដទៃធ្វើ (*កិរិយាហេតុ/សកម្ម*)។
   - *រៀន $\\to$ **ប**ង្រៀន* (*[ប-]* ធ្វើឱ្យរៀន)
   - *កើត $\\to$ **ប**ង្កើត* | *ស្លាប់ $\\to$ **ស**ម្លាប់* | *យល់ $\\to$ **ព**ន្យល់* | *ជាក់ $\\to$ **ប**ញ្ជាក់*
2. **ផ្នត់ជែក (Infixes: [-ន-], [-ម-], [-អំ-], [-ង-])៖** ស៊កចូលកណ្តាលពាក្យឫស ភាគច្រើនបង្កើតជានាម!
   - *រាស់ $\\to$ រ**ន**ាស់* (ផ្នត់ *-ន-*)
   - *កើត $\\to$ ក**ំណ**ើត* (ផ្នត់ *-អំណ-* / *-ម-ន-*)
   - *ដាំ $\\to$ ដ**ំណ**ាំ* | *គិត $\\to$ គ**ំន**ិត* | *ទប់ $\\to$ ទ**ំន**ប់*

## ៣. សទិសសព្ទ វេវចនសព្ទ និងបដិសព្ទ
- **សទិសសព្ទ (Homophones — សូរដូច ន័យខុស)៖**
  - *កាល* (ពេលវេលា) vs *ការណ៍* (ហេតុ/រឿង) vs *ការ* (ការងារ/ការពារ)
  - *សត្វ* (ភាវៈមានជីវិត) vs *ស័ព្ទ* (សំឡេង/ពាក្យ) vs *សត្យ* (សេចក្តីពិត)
- **វេវចនសព្ទ (Synonyms — ន័យដូច/ប្រហែល)៖** *មាតា–ម្តាយ–អ្នកម្តាយ*, *ព្រះអាទិត្យ–សុរិយា–ថ្ងៃ*, *ឧស្សាហ៍–ព្យាយាម–ប្រឹងប្រែង*។
- **បដិសព្ទ (Antonyms — ន័យផ្ទុយ)៖** *សុចរិត ↔ ទុច្ចរិត*, *រីកចម្រើន ↔ អន់ថយ*, *សាមគ្គី ↔ បែកបាក់*។

## ៤. ការប្រើប្រាស់ផ្នត់ឱ្យត្រឹមត្រូវតាមវចនានុក្រម
ពិនិត្យ *ំ* និង *ន្ទ/ម្ភ* ក្នុងពាក្យកម្លាយ៖ *គិត $\\to$ គំនិត* (នាម), *ដឹង $\\to$ ដំណឹង*, *សាង $\\to$ សំណង់*។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ផ្នត់ដើម **[ប-/ព-]** លើកិរិយាសព្ទតែងបង្កើតន័យ *«ធ្វើឱ្យគេ...»* (*យល់ → ពន្យល់*, *រៀន → បង្រៀន*)។
2. ផ្នត់ជែក **[-ំន-]** បង្កើតនាមលទ្ធផល ឬករណនាម (*ដាំ → ដំណាំ, គិត → គំនិត, តប → តំណប*)។`,
    body_en: `## 1. Prefix & Infix Derivation
Khmer creates causative verbs with prefixes (*រៀន $\\to$ បង្រៀន, យល់ $\\to$ ពន្យល់*) and derives nouns or tools using infixes *-ន-* and *-ំណ-* (*រាស់ $\\to$ រនាស់, ដាំ $\\to$ ដំណាំ, គិត $\\to$ គំនិត*).

## 2. Semantic Relations
Distinguish homophones (*កាល/ការ/ការណ៍*), synonyms (*វេវចនសព្ទ*), and antonyms (*បដិសព្ទ*) in Brevet lexical items.`,
  },
  {
    id: "les-g9-khmer-u2-exam",
    grade: 9,
    sort_order: 109,
    title_km: "វិញ្ញាសាវាយតម្លៃជំពូកទី ២ ៖ វេយ្យាករណ៍ ពាក្យកម្លាយ និងល្បះ",
    title_en: "Unit 2 Assessment: Khmer Nouns, Affixation & Syntax",
    summary_km: "រំលឹក និងសាកល្បង៖ នាមរូបី-អរូបី ករណនាម-ការកនាម ផ្នត់ដើម-ផ្នត់ជែក ល្បះទោល-ល្បះផ្សំ និងតែងសេចក្តីពិភាក្សា",
    summary_en: "Unit 2 exam evaluating noun classification, prefix/infix word decomposition, clause syntax, and discussion essay structure",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-u2-exam" },
    body_km: `## ១. ផែនទីសង្ខេបជំពូកទី ២
1. **នាម:** ជីវចល/អជីវចល, រូបី/អរូបី, សាធារណ៍/អសាធារណ៍, ករណនាម (ឧបករណ៍) vs ការកនាម (អ្នកធ្វើ)។
2. **កម្លាយពាក្យ:** ផ្នត់ដើម (*ប-, ព-* ធ្វើឱ្យ) និងផ្នត់ជែក (*-ន-, -ំណ-* បង្កើតនាម), សទិសសព្ទ (*កាល/ការ/ការណ៍*)។
3. **ល្បះ & ពិភាក្សា:** ល្បះទោល vs ល្បះផ្សំ; តួសេចក្តីពិភាក្សា = មតិស្រប + មតិផ្ទុយ + សំយោគ។`,
    body_en: `## Unit 2 Synthesis: Grammar & Morphology
Evaluates word formation, semantic precision, sentence coordination/subordination, and balanced dialectical composition.`,
  },
  {
    id: "les-g9-khmer-04-p1",
    grade: 9,
    sort_order: 113,
    title_km: "លំហាត់អនុវត្ត ៖ បំបែកផ្នត់កម្លាយ វិភាគកាព្យ និងគម្រោងតែងសេចក្តីឌីប្លូម",
    title_en: "Practice Lab: Word Derivation, Poetic Scansion & Essay Blueprints",
    summary_km: "អនុវត្តបំបែកពាក្យឫស-ផ្នត់ រាប់ព្យាង្គ-ចួនកំណាព្យ កែអក្ខរាវិរុទ្ធ និងសង់គម្រោងប្រធានពន្យល់-ពិភាក្សា",
    summary_en: "Applied exercises in Khmer affix breakdown, classical scansion checking, orthographic error fixes, and essay outlining",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-04-p1" },
    body_km: `## ១. ប្រមូលផ្តុំលំហាត់គំរូប្រឡងឌីប្លូម (៣ ជំនាញ)
1. **បំបែកពាក្យកម្លាយ៖**
   - *ចំណេះ* $\\leftarrow$ ពាក្យឫស **ចេះ** + ផ្នត់ជែក **-ំណ-** (នាមអរូបី)។
   - *ប្រដាប់* / *កំណើត* $\\leftarrow$ **កើត** + **-ំណ-**; *បង្រៀន* $\\leftarrow$ **ប-** + **រៀន**។
2. **ផ្ទៀងផ្ទាត់កាព្យ៖** រាប់ព្យាង្គក្នុង ១ ឃ្លាដោយបំបែកព្យាង្គពិតប្រាកដ (ឧ. «ប្រ-ទេស» = ២ ព្យាង្គ; «សិក្សា» = ២ ព្យាង្គ)។
3. **សង់គម្រោងតែងសេចក្តី (ពន្យល់ vs ពិភាក្សា)៖**
   - បើឃើញ *«ចូរពន្យល់»* / *«ចូរបកស្រាយ»* $\\implies$ ពន្យល់គាំទ្រ (គ្មានមតិប្រឆាំង)។
   - បើឃើញ *«តើ...ពិតឬទេ? ចូរពិភាក្សា»* $\\implies$ មតិស្រប + មតិប្រឆាំង/កម្រិត + សំយោគ។

## ២. លំហាត់កែអក្ខរាវិរុទ្ធគំរូ
- *ខុស៖* ~~ប្រវត្តសាស្រ្ត~~ $\\to$ *ត្រូវ៖* **ប្រវត្តិសាស្ត្រ**
- *ខុស៖* ~~កាអភិវឌ្ឍ~~ $\\to$ *ត្រូវ៖* **ការអភិវឌ្ឍ** (មាន *រ* លើ «ការ»)
- *ខុស៖* ~~ទទួលស្គាល់ការវិនិយោគទុន~~ (សម្គាល់៖ *សមាគម* គ្មាន *ន៍*, *សហគមន៍* មាន *ន៍*)។

## ៣. ចំណុចសំខាន់ចងចាំ
1. ពេលរាប់ព្យាង្គកំណាព្យ ពាក្យតម្រួតដូចជា «ស្រុក» = ១ ព្យាង្គ, «ប្រទេស» = ២ ព្យាង្គ, «សន្តិភាព» = ៣ ព្យាង្គ។
2. សរសេរតែងសេចក្តីត្រូវបែងចែកកថាខណ្ឌច្បាស់ និងប្រើអក្សរស្អាតត្រឹមត្រូវតាមក្បួន ជួន ណាត។`,
    body_en: `## 1. Brevet Practice Workshop
Applies affix segmentation (*ចេះ → ចំណេះ*), accurate Khmer syllable counting in verse, orthographic corrections (*សមាគម vs សហគមន៍*), and instant classification of expository vs discussion essay prompts.`,
  },
  {
    id: "les-g9-khmer-u3-exam",
    grade: 9,
    sort_order: 114,
    title_km: "វិញ្ញាសាប្រឡងសាកល្បងឌីប្លូម ៖ ភាសាខ្មែរ ថ្នាក់ទី ៩",
    title_en: "Grade 9 Khmer Literature Brevet Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាពេញលេញថ្នាក់ទី ៩ ៖ កុលាបប៉ៃលិន កាព្យសាស្ត្រ នាម-ផ្នត់កម្លាយ ល្បះ សំនួនវោហារ អក្ខរាវិរុទ្ធ និងតែងសេចក្តី",
    summary_en: "Complete MoEYS Grade 9 Brevet Khmer capstone synthesizing literature, poetics, grammar, morphology, spelling, and composition",
    xp_reward: 60,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-u3-exam" },
    body_km: `## ១. ផែនទីរំលឹកវិញ្ញាសាប្រឡងឌីប្លូម ភាសាខ្មែរ ថ្នាក់ទី ៩
1. **អក្សរសិល្ប៍ & អំណាន (ជំពូកទី ១)៖** រឿង *កុលាបប៉ៃលិន* (ញ៉ុក ថែម — ចៅចិត្រ, ឃុននារី, «អត្តាហិ អត្តនោ នាថោ»), ន័យត្រង់-ន័យធៀប, រូបកវោហារ vs ឧបមានវោហារ។
2. **កាព្យសាស្ត្រ៖** បទ *បន្ទោលកាក* (4-6-4-6), បទ *ភុជង្គលីលា* (6-4-4), បទ *ពាក្យ ៨* (8-8-8-8)។
3. **វេយ្យាករណ៍ & អក្ខរាវិរុទ្ធ (ជំពូកទី ២)៖** នាម (រូបី/អរូបី, ករណនាម/ការកនាម), ផ្នត់ដើម-ផ្នត់ជែក, ល្បះទោល-ល្បះផ្សំ, សទិសសព្ទ, វចនានុក្រម ជួន ណាត។
4. **តែងសេចក្តី (ជំពូកទី ៣)៖** ពន្យល់-សុភាសិត (គ្មានមតិផ្ទុយ) vs ពិភាក្សា (ស្រប-ផ្ទុយ-សំយោគ) vs ពិពណ៌នា។`,
    body_en: `## Grade 9 Khmer Literature Brevet Final Exam
National Diploma mastery synthesis uniting literary appreciation, classical meters, Khmer grammar/morphology, Choun Nath orthography, and structured essay composition.`,
  },
];




