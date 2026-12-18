import { CuratedLesson, SUBJECT_METADATA } from "./types";

export const GRADE_9_LESSONS: CuratedLesson[] = [
  // ============================================================================
  // GRADE 9 — MATHEMATICS (គណិតវិទ្យា — ត្រៀមប្រឡងឌីប្លូម)
  // ============================================================================
  {
    id: "les-g9-math-01",
    grade: 9,
    sort_order: 1,
    title_km: "ប្រព័ន្ធសមីការដឺក្រេទី១ មានពីរអញ្ញាត (ត្រៀមឌីប្លូម)",
    title_en: "Systems of Linear Equations (Diploma Exam)",
    summary_km: "វិធីជំនួស វិធីបូកបំបាត់ និងវិធីក្រាហ្វិកក្នុងការរកគូកូអរដោនេ (x, y)",
    summary_en: "Solving 2x2 linear systems using substitution, linear combination elimination, and graphing",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-01" },
    body_km: `## ១. ទម្រង់ទូទៅនៃប្រព័ន្ធសមីការ
$$\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$$

## ២. វិធីបូកបំបាត់ (Elimination Method)
គុណសមីការនឹងមេគុណសមស្រប ដើម្បីឱ្យមេគុណនៃអញ្ញាតមួយដូចគ្នា ឬផ្ទុយគ្នា រួចធ្វើប្រមាណវិធីបូក ឬដក៖

> **ឧទាហរណ៍៖**
> $$\\begin{cases} 2x + y = 7 \\quad (1) \\\\ x - y = 2 \\quad (2) \\end{cases}$$
> បូកសមីការ $(1) + (2)$៖
> $$(2x + x) + (y - y) = 7 + 2 \\implies 3x = 9 \\implies x = 3$$
> ជំនួស $x = 3$ ចូលក្នុង $(2)$៖
> $$3 - y = 2 \\implies y = 1$$
> ដូចនេះ គូដំណោះស្រាយគឺ $(x, y) = (3, 1)$។`,
    body_en: `## Systems of Linear Equations
Solve via substitution or elimination to find intersection coordinate $(x, y)$.`,
  },
  {
    id: "les-g9-math-02",
    grade: 9,
    sort_order: 2,
    title_km: "សមីការដឺក្រេទី២ និងរូបមន្តឌីសគ្រីមីណង់ Δ (ត្រៀមឌីប្លូម)",
    title_en: "Quadratic Equations & Discriminant Δ",
    summary_km: "ការគណនា Δ = b² - 4ac ការវិភាគចំនួនឬស និងរូបមន្តឬស x = (-b ± √Δ) / 2a",
    summary_en: "Discriminant formula Δ = b² - 4ac, root count analysis, and quadratic roots x = (-b ± √Δ) / 2a",
    xp_reward: 40,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-02" },
    body_km: `## ១. សមីការដឺក្រេទី២ ទម្រង់ទូទៅ
$$ax^2 + bx + c = 0 \\quad (a \\neq 0)$$

## ២. រូបមន្តឌីសគ្រីមីណង់ (Discriminant $\\Delta$)
$$\\Delta = b^2 - 4ac$$

## ៣. ការវិភាគឬសតាមសញ្ញា $\\Delta$
1. **បើ $\\Delta > 0$ ៖** សមីការមាន **ឬសពីរជាចំនួនពិតផ្សេងគ្នា**៖
   $$x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}, \\quad x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$$
2. **បើ $\\Delta = 0$ ៖** សមីការមាន **ឬសឌុបតែមួយ**៖
   $$x_1 = x_2 = -\\frac{b}{2a}$$
3. **បើ $\\Delta < 0$ ៖** សមីការ **គ្មានឬសក្នុងសំណុំចំនួនពិត $\\mathbb{R}$ ឡើយ**`,
    body_en: `## Quadratic Formula
$\\Delta = b^2 - 4ac$. If $\\Delta > 0$, two distinct real roots exist: $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$. If $\\Delta = 0$, one double root.`,
  },
  {
    id: "les-g9-math-03",
    grade: 9,
    sort_order: 3,
    title_km: "ត្រីកោណដូចគ្នា និងទ្រឹស្តីបទតាលែស",
    title_en: "Similar Triangles & Thales' Theorem",
    summary_km: "លក្ខខណ្ឌត្រីកោណដូចគ្នា មុំ-មុំ ផលធៀបសមាមាត្រ និងទ្រឹស្តីបទតាលែសក្នុងត្រីកោណ",
    summary_en: "Angle-Angle similarity criteria, proportional side segments, and Thales' theorem",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-03" },
    body_km: `## ១. ទ្រឹស្តីបទតាលែស (Thales' Theorem)
បើបន្ទាត់មួយស្របនឹងជ្រុងមួយនៃត្រីកោណ ហើយកាត់ជ្រុងពីរទៀត នោះវានឹងចែកជ្រុងទាំងពីរជាកំណាត់សមាមាត្រគ្នា៖
$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$

## ២. ករណីត្រីកោណដូចគ្នា
ត្រីកោណពីរដូចគ្នា ប្រសិនបើ៖
- មុំពីររៀងគ្នាស្មើគ្នា (ករណី ម.ម)
- ជ្រុងទាំងបីសមាមាត្ររៀងគ្នា (ករណី ជ.ជ.ជ)`,
    body_en: `## Similar Triangles
Thales' theorem ensures parallel lines create proportional segments: $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$.`,
  },
  {
    id: "les-g9-math-04",
    grade: 9,
    sort_order: 4,
    title_km: "ផលធៀបត្រីកោណមាត្រ sin, cos, tan",
    title_en: "Right-Triangle Trigonometric Ratios",
    summary_km: "និយមន័យ ស៊ីនុស កូស៊ីនុស តង់សង់ ក្នុងត្រីកោណកែង និងរូបមន្តគ្រឹះ sin²θ + cos²θ = 1",
    summary_en: "Definitions of sine (opposite/hypotenuse), cosine (adjacent/hypotenuse), tangent, and sin²θ + cos²θ = 1",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-04" },
    body_km: `## ១. ផលធៀបត្រីកោណមាត្រក្នុងត្រីកោណកែង
- **ស៊ីនុស (Sine)៖**
  $$\\sin \\theta = \\frac{\\text{ជ្រុងឈម}}{\\text{អ៊ីប៉ូតេនុស}}$$
- **កូស៊ីនុស (Cosine)៖**
  $$\\cos \\theta = \\frac{\\text{ជ្រុងជាប់}}{\\text{អ៊ីប៉ូតេនុស}}$$
- **តង់សង់ (Tangent)៖**
  $$\\tan \\theta = \\frac{\\text{ជ្រុងឈម}}{\\text{ជ្រុងជាប់}} = \\frac{\\sin \\theta}{\\cos \\theta}$$

## ២. រូបមន្តគ្រឹះ
$$\\sin^2 \\theta + \\cos^2 \\theta = 1$$`,
    body_en: `## Trigonometric Ratios
$\\sin = \\text{Opp}/\\text{Hyp}$, $\\cos = \\text{Adj}/\\text{Hyp}$, $\\tan = \\text{Opp}/\\text{Adj}$. Identity: $\\sin^2\\theta + \\cos^2\\theta = 1$.`,
  },
  {
    id: "les-g9-math-05",
    grade: 9,
    sort_order: 5,
    title_km: "រង្វង់ ៖ មុំផ្ចិត មុំចារឹកក្នុងរង្វង់ និងបន្ទាត់ប៉ះ",
    title_en: "Circles, Inscribed Angles & Tangents",
    summary_km: "ទំនាក់ទំនងរវាងមុំចារឹកក្នុងរង្វង់ និងមុំផ្ចិតស្ទាក់ធ្នូតែមួយ α = 1/2 θ",
    summary_en: "Inscribed angle theorem (inscribed angle is half the central angle), tangent perpendicularity",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-05" },
    body_km: `## ១. មុំចារឹកក្នុងរង្វង់ និងមុំផ្ចិត
រង្វាស់នៃមុំចារឹកក្នុងរង្វង់ ស្មើនឹងពាក់កណ្តាលនៃរង្វាស់មុំផ្ចិតដែលស្ទាក់ធ្នូជាមួយគ្នា៖
$$\\angle \\text{inscribed} = \\frac{1}{2} \\angle \\text{central}$$

> **លក្ខណៈពិសេស៖** មុំចារឹកក្នុងកន្លះរង្វង់ តែងតែជា **មុំកែង ($90^\\circ$)** ជានិច្ច!

## ២. បន្ទាត់ប៉ះរង្វង់ (Tangent)
បន្ទាត់ប៉ះរង្វង់កែងនឹងកាំរង្វង់ត្រង់ចំណុចប៉ះជានិច្ច។`,
    body_en: `## Circles
An inscribed angle intercepting an arc equals half the central angle. An angle inscribed in a semicircle is always $90^\\circ$.`,
  },
  {
    id: "les-g9-math-06",
    grade: 9,
    sort_order: 6,
    title_km: "ទំនាក់ទំនងវីយែត ផលបូក និងផលគុណឫសនៃសមីការដឺក្រេទី២",
    title_en: "Viète's Formulas & Factoring (Diploma)",
    summary_km: "ផលបូកឫស S = x₁ + x₂ = -b/a និងផលគុណឫស P = x₁ · x₂ = c/a ក្នុងការបង្កើតសមីការ X² - SX + P = 0",
    summary_en: "Viète's relations S = -b/a and P = c/a, finding mental roots, and reconstructing quadratic equations X² - SX + P = 0",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-06" },
    body_km: `## ១. រូបមន្តទំនាក់ទំនងវីយែត (Viète's Relations)
ចំពោះសមីការដឺក្រេទី២ $ax^2 + bx + c = 0$ ($a \\neq 0$) ដែលមានឫសពីរ $x_1, x_2$ (កាលណា $\\Delta \\ge 0$)៖
- **ផលបូកឫស (Sum of Roots)៖**
  $$S = x_1 + x_2 = -\\frac{b}{a}$$
- **ផលគុណឫស (Product of Roots)៖**
  $$P = x_1 \\cdot x_2 = \\frac{c}{a}$$

## ២. ការបង្កើតសមីការដឺក្រេទី២
បើគេស្គាល់ពីរចំនួនដែលមានផលបូក $S$ និងផលគុណ $P$ នោះចំនួនទាំងពីរគឺជាឫសនៃសមីការ៖
$$X^2 - SX + P = 0$$

## ៣. ករណីពិសេសគណនាឫសរហ័ស
- បើ $a + b + c = 0$ នោះសមីការមានឫស $x_1 = 1, \\quad x_2 = \\frac{c}{a}$
- បើ $a - b + c = 0$ នោះសមីការមានឫស $x_1 = -1, \\quad x_2 = -\\frac{c}{a}$`,
    body_en: `## Viète's Formulas
For $ax^2 + bx + c = 0$, the sum of roots is $S = -b/a$ and product is $P = c/a$. Reconstruct the quadratic via $X^2 - SX + P = 0$.`,
  },
  {
    id: "les-g9-math-07",
    grade: 9,
    sort_order: 7,
    title_km: "ចំណោទសមីការដឺក្រេទី២ ត្រៀមប្រឡងឌីប្លូម",
    title_en: "Applied Quadratic Word Problems (Brevet)",
    summary_km: "វិធីសាស្ត្រដោះស្រាយចំណោទធរណីមាត្រ ក្រឡាផ្ទៃ និងបញ្ហាល្បឿនដែលបង្កើតបានជាសមីការដឺក្រេទី២",
    summary_en: "Word problem modeling leading to quadratic forms: rectangle dimensions, speed-distance-time, and integer sequences",
    xp_reward: 40,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-07" },
    body_km: `## ១. ជំហានដោះស្រាយចំណោទដឺក្រេទី២
១. **ជ្រើសរើសអញ្ញាត៖** តាង $x$ ជាប្រវែង ឬបរិមាណមិនទាន់ស្គាល់ ($x > 0$)
២. **បង្កើតសមីការ៖** បកប្រែព័ត៌មានទៅជាសមីការដឺក្រេទី២ $ax^2 + bx + c = 0$
៣. **ដោះស្រាយរកឫស៖** គណនា $\\Delta = b^2 - 4ac$ រួចរក $x$
៤. **ជ្រើសរើសឫសសមស្រប៖** ច្រានចោលឫសអវិជ្ជមាន ឬមិនសមស្របនឹងលក្ខខណ្ឌជាក់ស្តែង។

> **ចំណោទគំរូឌីប្លូម៖** ចតុកោណកែងមួយមានបណ្តោយវែងជាងទទឹង $3\\text{ m}$ និងមានក្រឡាផ្ទៃ $54\\text{ m}^2$។ រកវិមាត្រនៃចតុកោណកែង។
> - តាងទទឹងដោយ $x$ ($x > 0$) នោះបណ្តោយគឺ $x + 3$
> - សមីការក្រឡាផ្ទៃ៖ $x(x + 3) = 54 \\iff x^2 + 3x - 54 = 0$
> - ផលបូក $S = -3$, ផលគុណ $P = -54 \\implies x_1 = 6, \\quad x_2 = -9$ (មិនយក)
> - ដូចនេះ ទទឹងគឺ $6\\text{ m}$ និងបណ្តោយគឺ $9\\text{ m}$។`,
    body_en: `## Solving Quadratic Word Problems
Assign positive variable $x$, formulate the area/distance equation, evaluate via discriminant, and discard physically impossible negative roots.`,
  },
  {
    id: "les-g9-math-08",
    grade: 9,
    sort_order: 8,
    title_km: "អនុគមន៍លីនេអ៊ែរ និងក្រាហ្វិក y = ax + b",
    title_en: "Linear Functions, Slopes & Coordinate Graphs",
    summary_km: "មេគុណប្រាប់ទិស a (Slope), កូអរដោនេដើម b, បន្ទាត់ស្របគ្នា និងបន្ទាត់កាត់កែងក្នុងប្លង់កូអរដោនេ",
    summary_en: "Slope $a$, $y$-intercept $b$, parallel slopes $a = a'$, and perpendicular slopes $a \\cdot a' = -1$",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-08" },
    body_km: `## ១. សមីការបន្ទាត់ទម្រង់ទូទៅ
$$y = ax + b$$
- $a$ ៖ **មេគុណប្រាប់ទិស (Slope)** បញ្ជាក់ពីកម្រិតជម្រាលនៃបន្ទាត់
  $$a = \\frac{y_2 - y_1}{x_2 - x_1}$$
- $b$ ៖ **អរដោនេដើម ($y$-intercept)** ជាចំណុចដែលបន្ទាត់កាត់អ័ក្ស $(y'Oy)$ ត្រង់ $(0, b)$

## ២. ទីតាំងធៀបនៃបន្ទាត់ពីរ
ចំពោះបន្ទាត់ $(d_1): y = a_1x + b_1$ និង $(d_2): y = a_2x + b_2$៖
- $(d_1) \\parallel (d_2) \\iff a_1 = a_2$ (មេគុណប្រាប់ទិសស្មើគ្នា)
- $(d_1) \\perp (d_2) \\iff a_1 \\cdot a_2 = -1$ (ផលគុណមេគុណប្រាប់ទិសស្មើ $-1$)`,
    body_en: `## Linear Functions & Lines
$y = ax + b$. Parallel lines share identical slopes: $a_1 = a_2$. Perpendicular lines satisfy $a_1 \\cdot a_2 = -1$.`,
  },
  {
    id: "les-g9-math-09",
    grade: 9,
    sort_order: 9,
    title_km: "ចតុកោណចារឹកក្នុងរង្វង់ និងមុំផ្គុំដោយបន្ទាត់ប៉ះ",
    title_en: "Cyclic Quadrilaterals & Tangent Angles",
    summary_km: "លក្ខណៈចតុកោណចារឹកក្នុងរង្វង់ មុំឈមបន្ថែមគ្នា ១៨០° និងមុំផ្គុំដោយបន្ទាត់ប៉ះនិងអង្កត់ធ្នូ",
    summary_en: "Opposite angle summation to 180° in cyclic quadrilaterals, tangent-chord angle theorems, and secant lines",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-09" },
    body_km: `## ១. ចតុកោណចារឹកក្នុងរង្វង់ (Cyclic Quadrilateral)
ចតុកោណមួយចារឹកក្នុងរង្វង់បាន លុះត្រាតែកំពូលទាំង ៤ របស់វាស្ថិតនៅលើរង្វង់តែមួយ។
- **ទ្រឹស្តីបទសំខាន់៖** ផលបូករង្វាស់មុំឈមទាំងពីរនៃចតុកោណចារឹកក្នុងរង្វង់ តែងតែស្មើនឹង $180^\\circ$៖
  $$\\angle A + \\angle C = 180^\\circ, \\quad \\angle B + \\angle D = 180^\\circ$$

## ២. មុំផ្គុំដោយបន្ទាត់ប៉ះ និងអង្កត់ធ្នូ
រង្វាស់មុំផ្គុំដោយបន្ទាត់ប៉ះ និងអង្កត់ធ្នូនៃរង្វង់មួយ ស្មើនឹងពាក់កណ្តាលនៃរង្វាស់ធ្នូដែលស្ទាក់ដោយអង្កត់ធ្នូនោះ៖
$$\\alpha = \\frac{1}{2} \\text{ធ្នូស្ទាក់}$$`,
    body_en: `## Cyclic Quadrilaterals
Opposite angles in any cyclic quadrilateral are supplementary: $\\angle A + \\angle C = 180^\\circ$.`,
  },
  {
    id: "les-g9-math-10",
    grade: 9,
    sort_order: 10,
    title_km: "ស្ថិតិអនុវត្ត និងប្រូបាប៊ីលីតេបឋម (ត្រៀមឌីប្លូម)",
    title_en: "Applied Statistics & Basic Probability (Brevet)",
    summary_km: "មធ្យមនព្វន្ត មេដ្យាន ម៉ូត និងការគណនាប្រូបាប៊ីលីតេនៃព្រឹត្តិការណ៍ P(A) = n(A) / n(S)",
    summary_en: "Arithmetic mean, median, mode, and classic Laplace probability calculation P(A) = favorable / total",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-10" },
    body_km: `## ១. ប៉ារ៉ាម៉ែត្រស្ថិតិ
- **មធ្យមនព្វន្ត (Mean $\\bar{x}$)៖** $\\bar{x} = \\frac{\\sum f_i x_i}{N}$ (ផលបូកតម្លៃទាំងអស់ចែកនឹងចំនួនសរុប)
- **មេដ្យាន (Median)៖** តម្លៃទិន្នន័យដែលស្ថិតនៅចំកណ្តាលគេក្រោយពេលតម្រៀបតាមលំដាប់កើន
- **ម៉ូត (Mode)៖** តម្លៃទិន្នន័យណាដែលមានប្រេកង់ (ចំនួនកើតឡើង) ច្រើនជាងគេ

## ២. ប្រូបាប៊ីលីតេបឋម (Probability)
ប្រូបាបនៃព្រឹត្តិការណ៍ $A$ មួយ គឺ៖
$$P(A) = \\frac{\\text{ចំនួនករណីស្រប}}{\\text{ចំនួនករណីអាច (លំហសំណាក)}} = \\frac{n(A)}{n(S)}$$
- ជានិច្ចកាល៖ $0 \\le P(A) \\le 1$
- ព្រឹត្តិការណ៍មិនអាចកើតឡើង៖ $P = 0$; ព្រឹត្តិការណ៍ប្រាកដ៖ $P = 1$។`,
    body_en: `## Statistics and Basic Probability
Mean $\\bar{x} = \\sum f_i x_i / N$. Probability of event $A$ is $P(A) = n(A)/n(S)$, with $0 \\le P(A) \\le 1$.`,
  },

  // ============================================================================
  // GRADE 9 — PHYSICS (រូបវិទ្យា — ត្រៀមប្រឡងឌីប្លូម)
  // ============================================================================
  {
    id: "les-g9-phys-01",
    grade: 9,
    sort_order: 1,
    title_km: "ច្បាប់អូម និងសៀគ្វីអគ្គិសនី (U = R · I ត្រៀមឌីប្លូម)",
    title_en: "Ohm's Law & Circuit Analysis (Diploma Exam)",
    summary_km: "ទំនាក់ទំនង U = R · I ខ្នាតអូម (Ω) វ៉ុល (V) អំពែ (A) រេស៊ីស្ទីវីតេ R = ρL/S និងឧបករណ៍វាស់អគ្គិសនី",
    summary_en: "Ohm's law U = R·I, resistance in Ohms (Ω), wire resistivity R = ρL/S, and ammeter/voltmeter wiring",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 3)
- ប្រើច្បាប់អូម $U = R \\cdot I$ គណនាតង់ស្យុង $U$, ចរន្ត $I$, និងរេស៊ីស្តង់ $R$។
- ស្គាល់រូបមន្តរេស៊ីស្តង់ខ្សែចម្លង $R = \\rho \\frac{L}{S}$ និងរបៀបតអំពែម៉ែត្រ-វ៉ុលម៉ែត្រ។

## ២. រូបមន្ត និងទ្រឹស្តីស្នូល (Core Rules)
1. **ច្បាប់អូម (Ohm's Law):**
   $$U = R \\cdot I \\implies I = \\frac{U}{R}, \\quad R = \\frac{U}{I}$$
   - $U$: តង់ស្យុង (វ៉ុល $V$), $I$: អាំងតង់ស៊ីតេចរន្ត (អំពែ $A$), $R$: រេស៊ីស្តង់ (អូម $\\Omega$)។
2. **រេស៊ីស្តង់ខ្សែចម្លង:** $R = \\rho \\frac{L}{S}$ (ខ្សែកាន់តែវែង $L$ នោះ $R$ កាន់តែធំ; ខ្សែកាន់តែធំមុខកាត់ $S$ នោះ $R$ កាន់តែតូច)។
3. **ការតឧបករណ៍វាស់:** **អំពែម៉ែត្រ ($A$)** ត **ស៊េរី**; **វ៉ុលម៉ែត្រ ($V$)** ត **ខ្នែង**។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** រេស៊ីស្ត័រ $R = 20\\,\\Omega$ ភ្ជាប់នឹង $U = 12\\text{ V} \\implies I = \\frac{12}{20} = 0.6\\text{ A}$។
- **Medium:** ខ្សែទង់ដែងប្រវែងដដែលតែមុខកាត់កើន ២ ដង $\\implies$ រេស៊ីស្តង់ថយចុះ ២ ដង ($R/2$)។
- **Advanced:** បើ $U = 6\\text{ V}$ ផ្តល់ $I = 300\\text{ mA} = 0.3\\text{ A}$ នោះ $R = \\frac{6}{0.3} = 20\\,\\Omega$។ ពេលតង់ស្យុងកើនដល់ $9\\text{ V}$ ចរន្តថ្មីគឺ $I' = \\frac{9}{20} = 0.45\\text{ A}$។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ភ្លេចបម្លែង mA ទៅ A:** $1\\text{ A} = 1000\\text{ mA}$ (ឧ. $250\\text{ mA} = 0.25\\text{ A}$)។
- **តអំពែម៉ែត្រជាខ្នែង:** អាចបណ្តាលឱ្យឆ្លងចរន្តខូចអំពែម៉ែត្រភ្លាម!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ការជ្រើសរើសទំហំមុខកាត់ខ្សែភ្លើងក្នុងផ្ទះកុំឱ្យកម្តៅខ្ពស់ និងការវិភាគសៀគ្វីឌីប្លូម។`,
    body_en: `## Ohm's Law & Circuit Analysis
$U = R \\cdot I$, wire resistance $R = \\rho L/S$, milliamp conversion, and proper series ammeter vs parallel voltmeter placement.`,
  },
  {
    id: "les-g9-phys-02",
    grade: 9,
    sort_order: 2,
    title_km: "ការតរេស៊ីស្ត័រជាស៊េរី និងជាខ្នែង (Series & Parallel)",
    title_en: "Series & Parallel Resistor Networks",
    summary_km: "ចរន្ត តង់ស្យុង និងរេស៊ីស្តង់សមមូល Req = R₁ + R₂ (ស៊េរី) ទល់នឹង 1/Req = 1/R₁ + 1/R₂ (ខ្នែង)",
    summary_en: "Current, voltage sharing, and equivalent resistance formulas in series and parallel resistor circuits",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនារេស៊ីស្តង់សមមូល $R_{\\text{eq}}$, ចរន្តតាមខ្នែងនីមួយៗ, និងតង់ស្យុងសងខាងរេស៊ីស្ត័រនីមួយៗ។

## ២. តារាងប្រៀបធៀបស៊េរី និងខ្នែង (Core Rules)
| លក្ខណៈ | តជាស៊េរី (Series) | តជាខ្នែង (Parallel) |
| :--- | :--- | :--- |
| **ចរន្ត ($I$)** | $I = I_1 = I_2$ (ស្មើគ្នាគ្រប់ទីកន្លែង) | $I = I_1 + I_2$ (បំបែកតាមខ្នែង) |
| **តង់ស្យុង ($U$)** | $U = U_1 + U_2$ (បូកបញ្ចូលគ្នា) | $U = U_1 = U_2$ (ស្មើគ្នាគ្រប់ខ្នែង) |
| **រេស៊ីស្តង់ ($R_{\\text{eq}}$)** | $R_{\\text{eq}} = R_1 + R_2$ ($R_{\\text{eq}} > R_{\\max}$) | $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\implies R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$ ($R_{\\text{eq}} < R_{\\min}$) |

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** $R_1 = 4\\,\\Omega$ និង $R_2 = 6\\,\\Omega$ ត **ស៊េរី** $\\implies R_{\\text{eq}} = 10\\,\\Omega$។
- **Medium:** $R_1 = 6\\,\\Omega$ និង $R_2 = 3\\,\\Omega$ ត **ខ្នែង** $\\implies R_{\\text{eq}} = \\frac{6\\times 3}{6+3} = 2\\,\\Omega$ ($< 3\\,\\Omega$)។
- **Advanced:** បើតភ្ជាប់ខ្នែងខាងលើនឹង $U = 12\\text{ V}$ នោះ $I_1 = 12/6 = 2\\text{ A}$, $I_2 = 12/3 = 4\\text{ A}$, និងចរន្តសរុប $I = 2 + 4 = 6\\text{ A}$ ($= 12/2$)។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ភ្លេចត្រឡប់ប្រភាគ $\\frac{1}{R_{\\text{eq}}}$:** ពេលគណនា $\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}$ នោះ $R_{\\text{eq}} = 2\\,\\Omega$ មិនមែន $0.5\\,\\Omega$ ទេ!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
អំពូលភ្លើង និងព្រីភ្លើងក្នុងផ្ទះកម្ពុជាតជា **ខ្នែង ($220\\text{ V}$)** ដើម្បីឱ្យបិទ ១ មិនរលត់ទាំងអស់ និងប្រើតង់ស្យុង $220\\text{ V}$ ស្មើគ្នា។`,
    body_en: `## Resistor Networks
Series keeps current uniform ($R_{\\text{eq}} = R_1 + R_2$); parallel keeps voltage uniform ($R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2} < R_{\\min}$).`,
  },
  {
    id: "les-g9-phys-03",
    grade: 9,
    sort_order: 4,
    title_km: "អានុភាព ថាមពលអគ្គិសនី ច្បាប់ស៊ូល និងកុងទ័រភ្លើង (P = UI, kWh)",
    title_en: "Electrical Power, Joule Heating & kWh Metering",
    summary_km: "រូបមន្ត P = U·I = RI² = U²/R ច្បាប់ស៊ូល W = RI²t ការគណនា kWh និងថ្លៃភ្លើងប្រចាំខែ",
    summary_en: "Power formulas P = UI, Joule's law W = RI²t, kilowatt-hour (kWh) conversion, and household electricity billing",
    xp_reward: 42,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 3)
- គណនាអានុភាពអគ្គិសនី $P$, កម្តៅច្បាប់ស៊ូល $Q = W$, និងប្រាក់ថ្លៃភ្លើងប្រចាំខែជា $\\text{kWh}$។

## ២. រូបមន្តស្នូល (Core Rules)
1. **អានុភាពអគ្គិសនី (Electric Power, វ៉ាត់ $W$):**
   $$P = U \\cdot I = R \\cdot I^2 = \\frac{U^2}{R}$$
2. **ថាមពលអគ្គិសនី & ច្បាប់ស៊ូល (Electric Energy, $J$ ឬ $\\text{kWh}$):**
   $$W = P \\cdot t = U \\cdot I \\cdot t = R \\cdot I^2 \\cdot t$$
   - $1\\text{ kWh} = 1\\text{ kW} \\times 1\\text{ h} = 1000\\text{ W} \\times 3600\\text{ s} = 3.6 \\times 10^6\\text{ J}$។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** អំពូល $220\\text{ V} - 110\\text{ W}$ មានចរន្តឆ្លងកាត់ $I = \\frac{P}{U} = \\frac{110}{220} = 0.5\\text{ A}$។
- **Medium:** ឆ្នាំងដាំបាយ $1000\\text{ W}$ ($1\\text{ kW}$) ប្រើ ១.៥ ម៉ោង/ថ្ងៃ រយៈពេល ៣០ ថ្ងៃ $\\implies W = 1 \\times 1.5 \\times 30 = 45\\text{ kWh}$។
- **Advanced (Joule Ratio):** រេស៊ីស្ត័រ $R$ ឆ្លងដោយចរន្ត $I$ កើន ២ ដងក្នុងពេល $t$ ដដែល $\\implies$ កម្តៅ $W = R I^2 t$ កើន **$2^2 = 4$ ដង**!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ប្រើ $W$ និង $s$ លាយជាមួយ $\\text{kW}$ និង $\\text{h}$:** ដើម្បីរក **$\\text{kWh}$** ត្រូវបម្លែង $P$ ជា **$\\text{kW}$** ($W/1000$) និង $t$ ជា **ម៉ោង ($\\text{h}$)**!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Cambodian EDC Bill)
សិស្សអាចគណនាថ្លៃប្រើប្រាស់កង្ហារ ម៉ាស៊ីនត្រជាក់ និងជ្រើសអំពូល LED ដើម្បីសន្សំសំចៃថវិកាគ្រួសារ។`,
    body_en: `## Electric Energy & Power
$P = U \\cdot I = RI^2 = U^2/R$. Energy $W = P \\cdot t$. Electricity meters measure in $\\text{kWh} = 3.6 \\times 10^6\\text{ J}$.`,
  },
  {
    id: "les-g9-phys-04",
    grade: 9,
    sort_order: 1,
    title_km: "ដែនម៉ាញេទិចនៃចរន្តអគ្គិសនី និងសូលេណូអ៊ីត (Oersted)",
    title_en: "Magnetic Fields of Electric Currents & Solenoids",
    summary_km: "ពិសោធន៍អឺស្ទែត ខ្សែដែនម៉ាញេទិចជុំវិញខ្សែត្រង់ និងបូប៊ីនសូលេណូអ៊ីតមានស្នូលដែកទន់ (MoEYS Ch. 4 L1)",
    summary_en: "Oersted's current-compass discovery, right-hand grip rules for straight wires and solenoids, and soft-iron electromagnets",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 4 L1)
- ពន្យល់ពិសោធន៍អឺស្ទែត (ចរន្តអគ្គិសនីបង្កើតដែនម៉ាញេទិច) និងកំណត់ប៉ូលជើង-ត្បូង ($N, S$) របស់សូលេណូអ៊ីត។

## ២. ទ្រឹស្តី និងក្បួនកំណត់ទិស (Core Rules)
1. **មេដែក និងខ្សែដែន:** ខ្សែដែនម៉ាញេទិចចេញពីប៉ូលជើង ($N$) ចូលប៉ូលត្បូង ($S$) នៅខាងក្រៅមេដែក (ប៉ូលដូចគ្នាច្រាន ប៉ូលផ្ទុយគ្នាទាញ)។
2. **ដែនម៉ាញេទិចជុំវិញចរន្តត្រង់ (Right-Hand Thumb Rule):** មេដៃស្តាំចង្អុលតាមទិសចរន្ត $I$, ម្រាមដៃ ៤ ក្តោបបង្ហាញទិសខ្សែដែនម៉ាញេទិចជារង្វង់។
3. **សូលេណូអ៊ីត (Solenoid / Electromagnet):**
   - ម្រាមដៃ ៤ នៃដៃស្តាំក្តោបតាមទិសចរន្ត $I$ ក្នុងរង្វង់ខ្សែលួស $\\implies$ មេដៃស្តាំចង្អុលទៅ **ប៉ូលជើង ($N$)** របស់សូលេណូអ៊ីត!
   - វិធីបង្កើនកម្លាំងអេឡិចត្រូមេដែក ៣៖ (១) បង្កើនចរន្ត $I$, (២) បង្កើនចំនួនស្ពៀ $N$, (៣) ដាក់ស្នូល **ដែកទន់ (Soft Iron)** ខាងក្នុង។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** ពេលបើកកុងតាក់ចរន្តឆ្លងខ្សែលើត្រីវិស័យ ម្ជុលត្រីវិស័យងាកភ្លាមៗ (ពិសោធន៍ Oersted)។
- **Medium:** បើបញ្ច្រាសប៉ូលថ្មពិល ($I$ ប្តូរទិស) ប៉ូល $N$ និង $S$ របស់អេឡិចត្រូមេដែក **ប្តូរឆ្លាស់គ្នាភ្លាម**!
- **Advanced:** ហេតុអ្វីប្រើស្នូល *ដែកទន់* ជំនួសឱ្យ *ដែកថែប*? ព្រោះដែកទន់ **ម៉ាញេទិចលឿន និងបាត់ម៉ាញេទិចវិញភ្លាម** ពេលផ្តាច់ចរន្ត (ល្អសម្រាប់ស្ទូចដែក និងកណ្តឹង)។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **គិតថាបើកចរន្តជាប់មិនរំកិលបន្ទះបន្ថែមបង្កើតដែនអត់បាន:** ចរន្តជាប់ $I$ បង្កើត **ដែនម៉ាញេទិចថេរ** (មិនមែនគ្មានទេ!)។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ប្រើក្នុងកណ្តឹងអគ្គិសនី រ៉ឺឡេ (Relays) ម៉ាស៊ីនស្ទូចអេតចាយ និងឧបករណ៍បំពងសំឡេង (Speakers)។`,
    body_en: `## Electromagnetism & Solenoids
Electric currents create circular magnetic fields around straight wires and bar-like N/S poles in solenoids, strengthened by current, turns, and soft iron cores.`,
  },
  {
    id: "les-g9-phys-05",
    grade: 9,
    sort_order: 2,
    title_km: "ច្បាប់ឆ្លុះ និងចំណាំងបែរនៃពន្លឺ (i = r, Snell's Law)",
    title_en: "Laws of Reflection & Refraction (Snell-Descartes)",
    summary_km: "MoEYS Ch. 5 ៖ មុំធ្លាក់ស្មើមុំឆ្លុះ i = r ចំណាំងបែរ n₁ sin i₁ = n₂ sin i₂ និងចំណាំងផ្លាតទាំងស្រុង",
    summary_en: "Specular reflection i = r, Snell-Descartes refraction n1 sin i1 = n2 sin i2, refractive index n = c/v, and total internal reflection",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 5 L2–3)
- វាស់មុំធ្លាក់ $i$ និងមុំឆ្លុះ $r$ ធៀបនឹង **បន្ទាត់កែង (Normal)** មិនមែនធៀបនឹងផ្ទៃកញ្ចក់ទេ!
- គណនាមុំងាក និងសន្ទស្សន៍ចំណាំងបែរ $n = \\frac{c}{v}$ តាមច្បាប់ដេកាត។

## ២. ច្បាប់អុបទិចស្នូល (Core Rules)
1. **ច្បាប់ឆ្លុះពន្លឺ (Reflection):** កាំធ្លាក់ កាំឆ្លុះ និងកែងស្ថិតក្នុងប្លង់តែមួយ ហើយ **$i = r$** (មុំវាស់ពីបន្ទាត់កែង!)។
2. **ច្បាប់ងាកពន្លឺ (Snell-Descartes Law):**
   $$n_1 \\sin(i_1) = n_2 \\sin(i_2), \\quad n = \\frac{c}{v} \\ge 1$$
   - ឆ្លងពីមជ្ឈដ្ឋានស្រាល (ខ្យល់ $n_1 \\approx 1$) $\\rightarrow$ ក្រាស់ (ទឹក $n=1.33$, កញ្ចក់ $n=1.5$)៖ កាំបែរ **ចូលជិតកែង** ($i_2 < i_1$)។
   - ឆ្លងពីក្រាស់ $\\rightarrow$ ស្រាល៖ កាំបែរ **ឃ្លាតឆ្ងាយពីកែង** (អាចកើត **ចំណាំងផ្លាតទាំងស្រុង** បើ $i_1 > i_{\\text{critical}}$)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** កាំពន្លឺធ្លាក់បង្កើតមុំ $35^\\circ$ ជាមួយ **ផ្ទៃកញ្ចក់** $\\implies$ មុំធ្លាក់ $i = 90^\\circ - 35^\\circ = 55^\\circ \\implies$ មុំឆ្លុះ $r = 55^\\circ$!
- **Medium:** ល្បឿនពន្លឺក្នុងពេជ្រ ($n = 2.4$): $v = \\frac{3\\times 10^8}{2.4} = 1.25 \\times 10^8\\text{ m/s}$។
- **Advanced:** ពន្លឺពីខ្យល់ ($n_1=1$) មកលើកញ្ចក់ ($n_2 = \\sqrt{2}$) ក្រោមមុំធ្លាក់ $i_1 = 45^\\circ$: $1\\cdot\\sin 45^\\circ = \\sqrt{2}\\sin i_2 \\implies \\frac{\\sqrt{2}}{2} = \\sqrt{2}\\sin i_2 \\implies \\sin i_2 = \\frac{1}{2} \\implies i_2 = 30^\\circ$។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **វាស់មុំពីផ្ទៃកញ្ចក់/ទឹក ជំនួសឱ្យបន្ទាត់កែង (Normal)!** ត្រូវដកពី $90^\\circ$ មុនប្រើច្បាប់ឆ្លុះ ឬ Snell's Law!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
បាតុភូតដំបងកោងក្នុងទឹក ចំណាំងផ្លាតទាំងស្រុងក្នុងខ្សែកាបអុបទិក (Fiber Optics) និងពេជ្រភ្លឺចែងចាំង។`,
    body_en: `## Reflection & Refraction Optics
Normal-measured reflection ($i = r$) and Snell's Law ($n_1 \\sin i_1 = n_2 \\sin i_2$), plus $n = c/v$ and total internal reflection.`,
  },

  // ============================================================================
  // GRADE 9 — CHEMISTRY (គីមីវិទ្យា — ត្រៀមប្រឡងឌីប្លូម)
  // ============================================================================
  {
    id: "les-g9-chem-01",
    grade: 9,
    sort_order: 10,
    title_km: "អាស៊ីត បាស អង្គធាតុចង្អុលពណ៌ និងមាត្រដ្ឋាន pH (0–14)",
    title_en: "Acids, Bases, Indicators & The pH Scale",
    summary_km: "អ៊ីយ៉ុង H⁺ និង OH⁻ មាត្រដ្ឋាន pH 0–14 ក្រដាសឆ្លុះលីតមុស ហ្វេណុលហ្វតាលេអ៊ីន និង BBT",
    summary_en: "Hydronium H+ and hydroxide OH- ions, pH 0–14 scale, litmus, phenolphthalein, bromothymol blue, and soil pH in Cambodia",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-01" },
    body_km: `## ១. គំនិតស្នូល ៖ អាស៊ីត បាស និងមាត្រដ្ឋាន pH
- **អាស៊ីត ($0 \\le \\text{pH} < 7$)៖** ជាសារធាតុដែលផ្តល់អ៊ីយ៉ុងអ៊ីដ្រូសែន **$H^+$** ក្នុងសូលុយស្យុងទឹក (រសជាតិជូរ ប្តូរពណ៌ក្រដាសលីតមុសខៀវទៅ **ក្រហម**)។ pH កាន់តែតូច អាស៊ីតកាន់តែខ្លាំង!
- **អព្យាក្រឹត ($\\text{pH} = 7$)៖** កំហាប់ $[H^+] = [OH^-]$ ដូចជាទឹកសុទ្ធ និងសូលុយស្យុងអំបិលសម្ល $\\text{NaCl}$។
- **បាស ($7 < \\text{pH} \\le 14$)៖** ជាសារធាតុដែលផ្តល់អ៊ីយ៉ុងអ៊ីដ្រុកស៊ីត **$OH^-$** ក្នុងទឹក (រអិលដៃដូចសាប៊ូ ប្តូរក្រដាសលីតមុសក្រហមទៅ **ខៀវ**)។ pH កាន់តែធំ បាសកាន់តែខ្លាំង!

## ២. តារាងអង្គធាតុចង្អុលពណ៌ (Indicators)
- **ក្រដាសលីតមុស (Litmus)៖** អាស៊ីត → ក្រហម | បាស → ខៀវ
- **ហ្វេណុលហ្វតាលេអ៊ីន (Phenolphthalein)៖** អាស៊ីត/អព្យាក្រឹត → គ្មានពណ៌ | បាស → **ផ្កាឈូក/ស្វាយក្រហម**
- **ប្រូម៉ូទីមុលខៀវ (BTB)៖** អាស៊ីត → លឿង | អព្យាក្រឹត → បៃតង | បាស → ខៀវ

## ៣. ការប្រើប្រាស់ក្នុងជីវភាពនៅកម្ពុជា
កសិករខ្មែរវាស់ pH ដីស្រែ (បើដីជូរ $\\text{pH} < 5.5$ ដុះស្រូវមិនល្អ) ដោយបាច **កំបោរកសិកម្ម $\\text{Ca(OH)}_2$ ឬ $\\text{CaO}$** ដើម្បីបន្សាបជាតិអាស៊ីតដីឱ្យឡើងជិត 6.5–7.0។

## ៤. កំហុសឧស្សាហ៍ជួប
- ច្រឡំថា pH = 14 ជាអាស៊ីតខ្លាំង៖ តាមពិត **pH = 1 ជាអាស៊ីតខ្លាំង** ចំណែក **pH = 14 ជាបាសខ្លាំង**។
- ហ្វេណុលហ្វតាលេអ៊ីនមិនប្តូរពណ៌ក្នុងអាស៊ីតទេ (នៅគ្មានពណ៌ដូចទឹក)!`,
    body_en: `## 1. Acids, Bases & The 0–14 pH Scale
- Acids release $H^+$ in water ($0 \\le \\text{pH} < 7$); smaller pH = stronger acid.
- Neutral water has $[H^+] = [OH^-]$ at $\\text{pH} = 7$ (at 25 °C).
- Bases release $OH^-$ ($7 < \\text{pH} \\le 14$); higher pH = stronger base.

## 2. Standard Indicators
- **Litmus**: Red in acid, Blue in base.
- **Phenolphthalein**: Colorless in acid/neutral, Pink/Magenta in base.
- **BTB**: Yellow (acid), Green (neutral), Blue (base).`,
  },
  {
    id: "les-g9-chem-02",
    grade: 9,
    sort_order: 3,
    title_km: "ម៉ូល ម៉ាសម៉ូល និងមាឌម៉ូលឧស្ម័ន (n = m/M, V/22.4)",
    title_en: "The Mole Concept, Molar Mass & Gas Volume",
    summary_km: "ចំនួនអាវ៉ូហ្គាដ្រូ NA = 6.022 · 10²³ រូបមន្តម៉ូល n = m/M, មាឌឧស្ម័ន STP V = 22.4·n និងឧទាហរណ៍គណនា",
    summary_en: "Avogadro constant 6.022×10²³, molar mass M (g/mol), STP gas molar volume 22.4 L/mol, and particle conversions",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-02" },
    body_km: `## ១. និយមន័យម៉ូល (Mole) និងចំនួនអាវ៉ូហ្គាដ្រូ
**១ ម៉ូល ($1\\text{ mol}$)** គឺជាបរិមាណរូបធាតុដែលផ្ទុកភាគល្អិត (អាតូម ម៉ូលេគុល ឬអ៊ីយ៉ុង) ចំនួនស្មើនឹង **ចំនួនអាវ៉ូហ្គាដ្រូ $N_A \\approx 6.022 \\times 10^{23}\\text{ mol}^{-1}$**។

## ២. រូបមន្តមូលដ្ឋានទាំង ៣ ក្នុងគីមីឌីប្លូម
1. **ទំនាក់ទំនងម៉ាស និងម៉ូល ($m$ គិតជា g, $M$ គិតជា g/mol)៖**
   $$n = \\frac{m}{M} \\iff m = n \\cdot M$$
2. **ទំនាក់ទំនងមាឌឧស្ម័ននៅលក្ខខណ្ឌស្តង់ដារ (STP: $0^\\circ\\text{C}, 1\\text{ atm}$)៖**
   $$n = \\frac{V}{22.4} \\iff V = n \\cdot 22.4\\text{ (L)}$$
   *(ចំណាំ៖ នៅលក្ខខណ្ឌបន្ទប់ $25^\\circ\\text{C}, 1\\text{ atm}$ មាឌម៉ូល $V_m \\approx 24\\text{ L/mol}$)*
3. **ទំនាក់ទំនងចំនួនភាគល្អិត $N$៖**
   $$n = \\frac{N}{N_A} \\iff N = n \\cdot 6.022 \\times 10^{23}$$

## ៣. ឧទាហរណ៍ដោះស្រាយលំហាត់
គណនាម៉ាសឧស្ម័ន $\\text{CO}_2$ ($M = 12 + 2\\times 16 = 44\\text{ g/mol}$) ដែលមានមាឌ $V = 5.6\\text{ L}$ នៅ STP៖
- **ជំហាន ១៖** $n = \\frac{5.6}{22.4} = 0.25\\text{ mol}$
- **ជំហាន ២៖** $m = 0.25 \\times 44 = 11\\text{ g}$

## ៤. កំហុសឧស្សាហ៍ជួប
- យករូបមន្ត $V / 22.4$ ទៅប្រើសម្រាប់ **អង្គធាតុរឹង ឬរាវ**៖ វាប្រើបានតែសម្រាប់ **ឧស្ម័ន** នៅ STP ប៉ុណ្ណោះ!
- ភ្លេចគុណសន្ទស្សន៍អាតូមពេលរកម៉ាសម៉ូល (ឧ. $M(\\text{O}_2) = 32\\text{ g/mol}$ មិនមែន 16 ទេ)។`,
    body_en: `## 1. Avogadro & Mole Equations
$1\\text{ mol} = 6.022 \\times 10^{23}$ particles.
- Mass: $n = m / M$
- Gas volume at STP: $n = V / 22.4\\text{ L}$
- Particle count: $n = N / N_A$

## 2. Key Warning
Never apply $22.4\\text{ L/mol}$ to liquids or solids—only ideal gases at STP ($0^\\circ\\text{C}, 1\\text{ atm}$)!`,
  },
  {
    id: "les-g9-chem-03",
    grade: 9,
    sort_order: 15,
    title_km: "លោហៈ និងជួរសកម្មភាពគីមី (Reactivity Series)",
    title_en: "Metals & The Chemical Reactivity Series",
    summary_km: "លក្ខណៈរូប-គីមីលោហៈ ជួរសកម្មភាព K > Na > Ca > Mg > Al > Zn > Fe > H > Cu > Ag > Au និងប្រតិកម្មជំនួស",
    summary_en: "Physical/chemical properties of metals, electrochemical reactivity series, reactions with water/acids, and single displacement",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-03" },
    body_km: `## ១. ជួរសកម្មភាពលោហៈ (Metal Reactivity Series)
លោហៈត្រូវបានតម្រៀបតាមលំដាប់ពី **សកម្មខ្លាំងបំផុត** ទៅ **ខ្សោយបំផុត** ៖
$$\\text{K} > \\text{Na} > \\text{Ca} > \\text{Mg} > \\text{Al} > \\text{Zn} > \\text{Fe} > \\text{Ni} > \\text{Sn} > \\text{Pb} > (\\mathbf{H}) > \\text{Cu} > \\text{Hg} > \\text{Ag} > \\text{Pt} > \\text{Au}$$

## ២. ច្បាប់ប្រតិកម្មគីមីរបស់លោហៈ
1. **ជាមួយទឹក ($\\text{H}_2\\text{O}$)៖** លោហៈអាល់កាឡាំង/ដី ($\\text{K, Na, Ca}$) ប្រតិកម្មរហ័សនៅសីតុណ្ហភាពធម្មតា បង្កើតបាស និងឧស្ម័ន $\\text{H}_2$៖
   $$2\\text{Na} + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH} + \\text{H}_2 \\uparrow$$
2. **ជាមួយអាស៊ីតរាវ ($\\text{HCl}, \\text{H}_2\\text{SO}_4$)៖** លោហៈនៅ **ខាងឆ្វេង H** រុញអ៊ីដ្រូសែនចេញបង្កើតអំបិល + $\\text{H}_2\\uparrow$ (ដូចជា $\\text{Zn} + 2\\text{HCl} \\rightarrow \\text{ZnCl}_2 + \\text{H}_2\\uparrow$) ចំណែក **Cu, Ag, Au មិនប្រតិកម្មទេ!**
3. **ប្រតិកម្មជំនួសក្នុងសូលុយស្យុងអំបិល៖** លោហៈសកម្មជាងដេញលោហៈខ្សោយជាងចេញពីអំបិលរបស់វា៖
   $$\\text{Fe} + \\text{CuSO}_4\\text{ (ខៀវ)} \\rightarrow \\text{FeSO}_4\\text{ (បៃតងខ្ចី)} + \\text{Cu} \\downarrow\\text{ (ក្រហមត្នោត)}$$

## ៣. ឧទាហរណ៍អនុវត្ត
ដាក់បន្ទះទង់ដែង $(\\text{Cu})$ ក្នុងសូលុយស្យុង $\\text{AgNO}_3$ ៖ ដោយ $\\text{Cu} > \\text{Ag}$ សូលុយស្យុងប្រែពណ៌ **ខៀវ** ($\\text{Cu(NO}_3)_2$) ហើយមានប្រាក់ $\\text{Ag}$ ពណ៌សរលោងកកលើទង់ដែង។

## ៤. កំហុសឧស្សាហ៍ជួប
- សរសេរប្រតិកម្ម $\\text{Cu} + \\text{HCl} \\rightarrow \\text{CuCl}_2 + \\text{H}_2$ ៖ **ខុស!** ទង់ដែងនៅខាងស្តាំ H មិនអាចផ្តាច់អ៊ីដ្រូសែនពីអាស៊ីត HCl បានទេ។`,
    body_en: `## 1. Reactivity Series
$K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Ag > Au$.

## 2. Displacement Rules
- Only metals **above H** release $H_2$ gas from dilute acids ($HCl, H_2SO_4$).
- A more reactive metal displaces a less reactive metal from its aqueous salt ($Fe + CuSO_4 \\rightarrow FeSO_4 + Cu$).`,
  },
  {
    id: "les-g9-chem-04",
    grade: 9,
    sort_order: 12,
    title_km: "អំបិល ប្រតិកម្មបន្សាប និងអត្រាកម្ម (Titration)",
    title_en: "Salts, Acid-Base Neutralization & Titration",
    summary_km: "ការហៅឈ្មោះអំបិល ប្រតិកម្មបន្សាប HCl + NaOH → NaCl + H₂O វិធីទទួលអំបិល និងអត្រាកម្មអាស៊ីត-បាស",
    summary_en: "Salt nomenclature, neutralization H+ + OH- → H₂O, salt precipitation & preparation routes, and titration endpoint calculation",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-04" },
    body_km: `## ១. គំនិតស្នូល ៖ អំបិល និងប្រតិកម្មបន្សាប
- **អំបិល (Salt)** ជាសមាសធាតុអ៊ីយ៉ុងកើតពីកាចុងលោហៈ (ឬ $\\text{NH}_4^+$) ភ្ជាប់ជាមួយអានីយ៉ុងរ៉ាឌីកាល់អាស៊ីត (ឧ. $\\text{NaCl}, \\text{K}_2\\text{SO}_4, \\text{CaCO}_3$)។
- **ប្រតិកម្មបន្សាប (Neutralization)៖** អាស៊ីត + បាស → អំបិល + ទឹក (បញ្ចេញកម្តៅ)
  $$\\text{HCl} + \\text{NaOH} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O} \\qquad (H^+ + OH^- \\rightarrow H_2O)$$

## ២. រូបមន្តអត្រាកម្មអាស៊ីតខ្លាំង-បាសខ្លាំង
នៅចំណុចសមមូល (Equivalence point, $\\text{pH} = 7$) ចំនួនម៉ូល $n(H^+) = n(OH^-)$៖
$$C_a V_a = C_b V_b \\quad (\\text{សម្រាប់ម៉ូណូអាស៊ីត និងម៉ូណូបាស ដូចជា } \\text{HCl} + \\text{NaOH})$$
*(បើប្រើឌីអាស៊ីត $\\text{H}_2\\text{SO}_4$ + $\\text{NaOH}$ ត្រូវគុណមេគុណ ២៖ $2 C_a V_a = C_b V_b$)*

## ៣. វិធី ៤ យ៉ាងបង្កើតអំបិលក្នុង MoEYS
1. **អាស៊ីត + បាស** → អំបិល + ទឹក
2. **អាស៊ីត + អុកស៊ីតបាស** → អំបិល + ទឹក ($\\text{CuO} + 2\\text{HCl} \\rightarrow \\text{CuCl}_2 + \\text{H}_2\\text{O}$)
3. **អាស៊ីត + លោហៈសកម្ម (>H)** → អំបិល + $\\text{H}_2\\uparrow$
4. **អំបិល + អំបិល/បាស/អាស៊ីត** → អំបិលថ្មី + កករ/ឧស្ម័ន ($\\text{BaCl}_2 + \\text{Na}_2\\text{SO}_4 \\rightarrow \\text{BaSO}_4\\downarrow + 2\\text{NaCl}$)

## ៤. កំហុសឧស្សាហ៍ជួប
- ភ្លេចមេគុណសមីការពេលគណនាអត្រាកម្ម $\\text{H}_2\\text{SO}_4$ ជាមួយ $\\text{NaOH}$ (១ ម៉ូល $\\text{H}_2\\text{SO}_4$ ត្រូវការ **២ ម៉ូល** $\\text{NaOH}$)។`,
    body_en: `## 1. Neutralization & Salt Synthesis
$Acid + Base \\rightarrow Salt + Water$, driven by $H^+ + OH^- \\rightarrow H_2O$.

## 2. Titration Formula
At equivalence: $n(H^+) = n(OH^-)$. For 1:1 reaction ($HCl + NaOH$), $C_a V_a = C_b V_b$. For diprotic $H_2SO_4 + 2NaOH$, $2C_a V_a = C_b V_b$.`,
  },
  {
    id: "les-g9-chem-05",
    grade: 9,
    sort_order: 16,
    title_km: "ប្រតិកម្មអុកស៊ីតកម្ម និងរេដុកកម្ម (Redox)",
    title_en: "Oxidation-Reduction (Redox) Reactions",
    summary_km: "ការផ្ទេរអេឡិចត្រុង អុកស៊ីតកម្ម-រេដុកកម្ម អុកស៊ីតករ-រេដុករ និងការរុករកចំនួនអុកស៊ីតកម្ម",
    summary_en: "Electron transfer (OIL RIG), oxidizing & reducing agents, oxidation numbers, corrosion, and thermite/blast furnace reduction",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-05" },
    body_km: `## ១. និយមន័យអេឡិចត្រុង និងអុកស៊ីសែន
- **អុកស៊ីតកម្ម (Oxidation)៖** ដំណើរការ **បាត់បង់អេឡិចត្រុង ($e^-$)** ឬ **ទទួលអុកស៊ីសែន** (ចំនួនអុកស៊ីតកម្ម **កើនឡើង**)។
- **រេដុកកម្ម (Reduction)៖** ដំណើរការ **ចាប់យកអេឡិចត្រុង ($e^-$)** ឬ **បាត់បង់អុកស៊ីសែន** (ចំនួនអុកស៊ីតកម្ម **ថយចុះ**)។
- **ភ្នាក់ងាររេដុករ (Reducing Agent)៖** ជាធាតុដែល **ផ្តល់អេឡិចត្រុង** (ខ្លួនវារងអុកស៊ីតកម្ម ឧ. $\\text{Zn, Fe, C, CO, H}_2$)។
- **ភ្នាក់ងារអុកស៊ីតករ (Oxidizing Agent)៖** ជាធាតុដែល **ចាប់អេឡិចត្រុង** (ខ្លួនវារងរេដុកកម្ម ឧ. $\\text{O}_2, \\text{Cl}_2, \\text{Cu}^{2+}, H^+$)។

## ២. ឧទាហរណ៍កន្លះសមីការអេឡិចត្រុង
ក្នុងប្រតិកម្ម $\\text{Zn} + \\text{CuSO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{Cu}$៖
- **អុកស៊ីតកម្ម ($\\text{Zn}$ ជារេដុករ)៖** $\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-$
- **រេដុកកម្ម ($\\text{Cu}^{2+}$ ជាអុកស៊ីតករ)៖** $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$

## ៣. ការប្រើប្រាស់ក្នុងឧស្សាហកម្ម ៖ ឡស្លដែក
ការទាញយកដែកពីរ៉ែហេម៉ាទីតដោយ $\\text{CO}$៖
$$\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\xrightarrow{\\Delta} 2\\text{Fe} + 3\\text{CO}_2$$
($\\text{CO}$ ដណ្តើមអុកស៊ីសែនពី $\\text{Fe}_2\\text{O}_3$ ដូច្នេះ $\\text{CO}$ ជា **រេដុករ** ចំណែក $\\text{Fe}_2\\text{O}_3$ ជា **អុកស៊ីតករ**!)

## ៤. កំហុសឧស្សាហ៍ជួប
- ច្រឡំឈ្មោះភ្នាក់ងារ និងដំណើរការ៖ សារធាតុដែល **រងអុកស៊ីតកម្ម** គឺជា **ភ្នាក់ងាររេដុករ** (វាជួយរេដុកធាតុម្ខាងទៀត)!`,
    body_en: `## 1. Electron Transfer (OIL RIG)
- **Oxidation Is Loss** of electrons (oxidation number rises) → substance is the **reducing agent**.
- **Reduction Is Gain** of electrons (oxidation number falls) → substance is the **oxidizing agent**.

## 2. Blast Furnace Reduction
$Fe_2O_3 + 3CO \\rightarrow 2Fe + 3CO_2$: $CO$ removes oxygen (reducing agent); $Fe_2O_3$ is reduced to metallic $Fe$.`,
  },

  // ============================================================================
  // GRADE 9 — BIOLOGY (ជីវវិទ្យា — ត្រៀមប្រឡងឌីប្លូម)
  // ============================================================================
  {
    id: "les-g9-bio-01",
    grade: 9,
    sort_order: 5,
    title_km: "ប្រព័ន្ធប្រសាទ ណឺរ៉ូន មជ្ឈមណ្ឌល និងចលនារេផ្លិច",
    title_en: "Nervous System: Neurons, CNS/PNS & Reflex Arcs",
    summary_km: "រចនាសម្ព័ន្ធណឺរ៉ូន ស៊ីណាប់ ខួរធំ-ខួរតូច-ខួរកញ្ចឹងក ខួរឆ្អឹងខ្នង ប្រព័ន្ធប្រសាទបរិមណ្ឌល និងធ្នូរេផ្លិច",
    summary_en: "Neuron anatomy (dendrites, cell body, myelinated axon), synaptic transmission, brain lobes, spinal reflex arc, and PNS",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-01" },
    body_km: `## ១. ណឺរ៉ូន (Neuron — កោសិកាប្រសាទ)
ណឺរ៉ូនជាឯកតាមូលដ្ឋានសម្រាប់ដឹកនាំអាំងភ្លុចប្រសាទ ផ្សំពី ៣ ផ្នែកសំខាន់ៗ៖
- **ដែនឌ្រីត (Dendrites)៖** សាខាខ្លីៗទទួលព័ត៌មានចូលតួកោសិកា។
- **តួកោសិកា (Cell Body)៖** ផ្ទុកណ្វៃយ៉ូគ្រប់គ្រងសកម្មភាពណឺរ៉ូន។
- **អាក់សូន (Axon)៖** សរសៃវែងបញ្ជូនអាំងភ្លុចចេញ (ខ្លះមានស្រោមមីយ៉េលីនជួយបង្កើនល្បឿនបញ្ជូន) ឆ្លងកាត់ **ស៊ីណាប់ (Synapse)** ដោយសារធាតុគីមី។

## ២. មជ្ឈមណ្ឌលប្រសាទ និងបរិមណ្ឌលប្រសាទ
- **មជ្ឈមណ្ឌលប្រសាទ (CNS)៖** **ខួរក្បាល** (ខួរធំ៖ ការគិត-ចងចាំ-វិញ្ញាណ; ខួរតូច៖ លំនឹងរាងកាយ; ខួរកញ្ចឹងក៖ ដកដង្ហើម-ចង្វាក់បេះដូង) និង **ខួរឆ្អឹងខ្នង**។
- **បរិមណ្ឌលប្រសាទ (PNS)៖** សរសៃប្រសាទលលាដ៍ក្បាល (១២ គូ) និងសរសៃប្រសាទឆ្អឹងខ្នង (៣១ គូ) បែងជាប្រសាទវិញ្ញាណ (ចូល) និងប្រសាទចលករ (ចេញ)។

## ៣. ធ្នូរេផ្លិច (Reflex Arc — ចលនាអឆន្ទៈ)
លំដាប់បញ្ជូនពេលដៃប៉ះបន្លា ឬឆ្នាំងក្តៅ៖
**ធ្មួលវិញ្ញាណ → ណឺរ៉ូនវិញ្ញាណ → ខួរឆ្អឹងខ្នង → ណឺរ៉ូនចលករ → សាច់ដុំកន្ត្រាក់ដកដៃ** (រហ័សដោយមិនចាំខួរធំគិត)!

## ៤. កំហុសឧស្សាហ៍ជួប
- គិតថាខួរធំជាអ្នកបញ្ជាចលនារេផ្លិចដកដៃពីភ្លើង៖ **ខុស!** ចលនារេផ្លិចឆ្អឹងខ្នងបញ្ជាផ្ទាល់ដោយ **ខួរឆ្អឹងខ្នង** ដើម្បីការពាររាងកាយទាន់ពេល!`,
    body_en: `## 1. Neuron Structure & Synapses
Dendrites receive impulses → cell body processes → axon sends action potentials across chemical synapses via neurotransmitters.

## 2. CNS & Reflex Arc
- **Cerebrum:** Thought & voluntary control; **Cerebellum:** Balance; **Medulla:** Heartbeat/breathing; **Spinal Cord:** Reflex center.
- **Reflex Arc:** Receptor → Sensory neuron → Spinal interneuron → Motor neuron → Effector muscle.`,
  },
  {
    id: "les-g9-bio-02",
    grade: 9,
    sort_order: 6,
    title_km: "ប្រព័ន្ធអង់ដូគ្រីន និងអ័រម៉ូនតុល្យភាព",
    title_en: "Endocrine System & Hormonal Homeostasis",
    summary_km: "ក្រពេញអង់ដូគ្រីន អ៊ីប៉ូភីស ទីរ៉ូអ៊ីត លំពែង (អាំងស៊ុយលីន-គ្លូកាហ្គុង) អាដ្រេណាលីន និងជំងឺទឹកនោមផ្អែម-កកពក",
    summary_en: "Ductless endocrine glands, pituitary master gland, thyroid & iodine goiter prevention, insulin vs glucagon, and adrenaline",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-02" },
    body_km: `## ១. ប្រព័ន្ធអង់ដូគ្រីន (Endocrine System)
**អ័រម៉ូន (Hormones)** ជាសារធាតុគីមីផលិតដោយក្រពេញគ្មានបំពង់ បញ្ចេញផ្ទាល់ចូល **ចរន្តឈាម** ដើម្បីគ្រប់គ្រងសរីរាង្គគោលដៅ (យឺតជាងប្រព័ន្ធប្រសាទ តែមានឥទ្ធិពលយូរ)។

## ២. ក្រពេញសំខាន់ៗទាំង ៤ ក្នុង MoEYS
1. **ក្រពេញអ៊ីប៉ូភីស (Pituitary — ក្រពេញមេ)៖** នៅបាតខួរ ផលិតអ័រម៉ូនលូតលាស់ (GH) និងបញ្ជាក្រពេញដទៃ។
2. **ក្រពេញទីរ៉ូអ៊ីត (Thyroid)៖** នៅបំពង់ក ផលិត **ទីរ៉ុកស៊ីន (Thyroxine)** ត្រូវការធាតុ **អ៊ីយ៉ូត ($\\text{I}$)**។ ខ្វះអ៊ីយ៉ូតបង្កជំងឺ **កកពក (Goiter)** — អំបិលអ៊ីយ៉ូតកម្ពុជាជួយការពារ!
3. **លំពែង (Pancreas)៖** រក្សាលំនឹងជាតិស្ករឈាម ($\\approx 1\\text{ g/L}$)៖
   - **អាំងស៊ុយលីន (Insulin)៖** បញ្ចុះជាតិស្ករឈាម (ជំរុញកោសិកាស្រូប និងស្តុកគ្លីកូសែនក្នុងថ្លើម) ។ ខ្វះបង្កជំងឺ **ទឹកនោមផ្អែម**!
   - **គ្លូកាហ្គុង (Glucagon)៖** បង្កើនជាតិស្ករឈាមពេលឃ្លាន។
4. **ក្រពេញលើតម្រងកាយ (Adrenal)៖** បញ្ចេញ **អាដ្រេណាលីន** ពេលភ័យខ្លាច ធ្វើឱ្យបេះដូងលោតញាប់ និងត្រៀមប្រយុទ្ធ/រត់។

## ៣. កំហុសឧស្សាហ៍ជួប
- ច្រឡំ **អាំងស៊ុយលីន** និង **គ្លូកាហ្គុង**៖ អាំងស៊ុយលីន **បញ្ចុះ** ស្ករក្រោយញ៉ាំបាយ ចំណែកគ្លូកាហ្គុង **បង្កើន** ស្ករពេលតមអាហារ!`,
    body_en: `## 1. Major Endocrine Glands
- **Pituitary:** Master gland regulating growth and other glands.
- **Thyroid:** Requires iodine to synthesize thyroxine (deficiency causes goiter).
- **Pancreas:** **Insulin** lowers blood glucose; **Glucagon** raises blood glucose.
- **Adrenal:** Secretes adrenaline for fight-or-flight stress response.`,
  },
  {
    id: "les-g9-bio-03",
    grade: 9,
    sort_order: 7,
    title_km: "សរីរាង្គវិញ្ញាណទាំង ៥ និងការថែទាំ",
    title_en: "The Five Sensory Organs & Vision Correction",
    summary_km: "ភ្នែក (រ៉េទីន កោសិកាដំបង-កោណ មីញ៉ូប-អ៊ីពែមេត្រូប) ត្រចៀក (សោតវិញ្ញាណ-លំនឹង) ច្រមុះ អណ្តាត និងស្បែក",
    summary_en: "Eye retina photoreceptors & myopia/hyperopia lenses, ear cochlea & vestibular balance, olfactory/taste buds, and skin touch receptors",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-03" },
    body_km: `## ១. គំហើញ (ភ្នែក — Eye)
ពន្លឺឆ្លងកាត់ កញ្ចក់ភ្នែក → ប្រស្រីភ្នែក → **ឡង់ទីភ្នែក (Lens)** បត់បែន → ផ្តុំរូបភាពបញ្ច្រាសលើ **រ៉េទីន (Retina)** ដែលមានកោសិកា **ដំបង (Rods — មើលទីងងឹត)** និង **កោណ (Cones — ស្គាល់ពណ៌)**។
- **ភ្នែកមីញ៉ូប (Myopia — មើលជិតច្បាស់ ឆ្ងាយព្រិល)៖** រូបភាពផ្តុំ **មុខ** រ៉េទីន → កែដោយវ៉ែនតា **ឡង់ទីពង្រីក (Concave)**!
- **ភ្នែកអ៊ីពែមេត្រូប (Hyperopia — មើលឆ្ងាយច្បាស់ ជិតព្រិល)៖** រូបភាពផ្តុំ **ក្រោយ** រ៉េទីន → កែដោយ **ឡង់ទីប្រមូល (Convex)**!

## ២. ត្រចៀក ច្រមុះ អណ្តាត និងស្បែក
- **ត្រចៀក៖** ក្រដាសត្រចៀក + ឆ្អឹងញញួរ-ទ្រនាប់-ឈ្នាន់ បញ្ជូនរំញ័រទៅ **ខ្យងត្រចៀក (Cochlea — ស្តាប់)** រីឯ **បំពង់ពាក់កណ្តាលរង្វង់** ជួយរក្សា **លំនឹងរាងកាយ**!
- **ច្រមុះ និងអណ្តាត៖** ធ្មួលក្លិន (ប្រហោងច្រមុះលើ) និងពន្លករសជាតិ (ផ្អែម ប្រៃ ជូរ ល្វីង អ៊ូម៉ាមី)។
- **ស្បែក៖** ធ្មួលសម្ពាធ ក្តៅ-ត្រជាក់ និងឈឺចាប់ក្នុងស្រទាប់ដាម (Dermis)។

## ៣. កំហុសឧស្សាហ៍ជួប
- ភ្នែកមីញ៉ូបប្រើឡង់ទី **ពង្រីក (ដក)** មិនមែនឡង់ទីប្រមូលទេ!`,
    body_en: `## 1. Vision & Eye Defects
The retina converts focused light via **rods** (dim light) and **cones** (color vision).
- **Myopia** (nearsightedness): Image falls before retina → corrected with **diverging (concave) lens**.
- **Hyperopia** (farsightedness): Image falls behind retina → corrected with **converging (convex) lens**.

## 2. Hearing & Balance
The cochlea transduces sound waves while semicircular canals maintain spatial balance.`,
  },
  {
    id: "les-g9-bio-04",
    grade: 9,
    sort_order: 17,
    title_km: "ក្រូម៉ូសូម ហ្សែន ADN និងការកំណត់ភេទ XX/XY",
    title_en: "Chromosomes, DNA, Mitosis/Meiosis & Sex Determination",
    summary_km: "ក្រូម៉ូសូមមនុស្ស ៤៦ ដើម (២៣ គូ) ADN មីតូស-មេយ៉ូស និងការកំណត់ភេទ XX/XY (៥០% ស្រី : ៥០% ប្រុស)",
    summary_en: "Human 46 chromosomes (23 pairs), DNA genes, diploid mitosis vs haploid meiosis gametes, and XX/XY sex inheritance",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-04" },
    body_km: `## ១. ក្រូម៉ូសូមមនុស្ស ($2n = 46$) និង ADN
- កោសិកាសរីរាង្គមនុស្សមាន **៤៦ ក្រូម៉ូសូម (២៣ គូ ឌីប្លូអ៊ីត $2n$)** ផ្សំពី **ADN (DNA)** និងប្រូតេអ៊ីន ៖
  - **គូទី ១–២២ (៤៤ ដើម)៖** អូតូសូម (ក្រូម៉ូសូមធម្មតាដូចគ្នារវាងប្រុសនិងស្រី)។
  - **គូទី ២៣ (២ ដើម)៖** ក្រូម៉ូសូមភេទ — **ស្រី $44 + XX$** | **ប្រុស $44 + XY$**។

## ២. មីតូស (Mitosis) ទល់នឹង មេយ៉ូស (Meiosis)
- **មីតូស៖** ចែកកោសិកាលូតលាស់-ជួសជុល → បានកោសិកាកូន ២ រក្សាចំនួន $2n = 46$ ដដែល។
- **មេយ៉ូស៖** បង្កើតកាម៉ែត (ស៊ុត និងមេជីវិតឈ្មោល) → កាត់បន្ថយក្រូម៉ូសូមពាក់កណ្តាលជាអាប្លូអ៊ីត **$n = 23$** ៖
  - ស៊ុតម្តាយមានតែ $22 + X$
  - មេជីវិតឈ្មោលឪពុកមាន ២ ប្រភេទស្មើគ្នា ៥០%៖ $22 + X$ និង $22 + Y$!

## ៣. ការកំណត់ភេទកូន ($XX \\times XY$)
អាស្រ័យលើមេជីវិតឪពុក៖ ស៊ុត $(X)$ បង្កកំណើតជាមួយ $(X)$ → **កូនស្រី $XX$ (50%)**; ជាមួយ $(Y)$ → **កូនប្រុស $XY$ (50%)** ។

## ៤. កំហុសឧស្សាហ៍ជួប
- យល់ខុសថាស៊ុតម្តាយជាអ្នកកំណត់ភេទកូន៖ តាមវិទ្យាសាស្ត្រ **ក្រូម៉ូសូមភេទឪពុក ($X$ ឬ $Y$)** ជាអ្នកកំណត់ភេទ!`,
    body_en: `## 1. Human Karyotype ($2n = 46$)
22 pairs of autosomes + 1 pair of sex chromosomes ($XX$ female, $XY$ male).

## 2. Mitosis vs. Meiosis
Mitosis preserves diploid $2n = 46$ for growth; Meiosis halves chromosome count to haploid $n = 23$ gametes so fertilization restores 46. Fathers donate $X$ or $Y$, giving a 50:50 sex ratio.`,
  },
  {
    id: "les-g9-bio-05",
    grade: 9,
    sort_order: 9,
    title_km: "កិច្ចការពារសារពាង្គកាយ ៖ របាំងទាំង ៣ និងវ៉ាក់សាំង",
    title_en: "Body Defenses: Three Lines of Immunity & Vaccines",
    summary_km: "របាំងទី១ (ស្បែក-ទឹករំអិល) របាំងទី២ (ផាហ្គោស៊ីត-រលាក) របាំងទី៣ (ឡាំផូស៊ីត B/T អង់ទីគ័រ) និងភាពស៊ាំវ៉ាក់សាំង",
    summary_en: "Physical/chemical skin-mucus barrier, phagocyte innate engulfment, adaptive B/T lymphocytes & antibodies, and vaccine immunization",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-05" },
    body_km: `## ១. របាំងការពារទាំង ៣ ថ្នាក់នៃរាងកាយ (MoEYS Ch.3)
1. **របាំងទី ១ (មិនជាក់លាក់ — ការពារខាងក្រៅ)៖** ស្បែក ទឹករំអិលផ្លូវដង្ហើម រោមញ័រ អាស៊ីតក្រពះ ($\\text{HCl}$) និងអង់ស៊ីមលីសូស៊ីមក្នុងទឹកភ្នែក។
2. **របាំងទី ២ (មិនជាក់លាក់ — ការពារខាងក្នុង)៖** គោលិកាឈាមស **ផាហ្គោស៊ីត (Phagocytes)** រុំព័ទ្ធនិងលេបស៊ីមេរោគ (Phagocytosis) និងប្រតិកម្ម **រលាក/គ្រុនក្តៅ**។
3. **របាំងទី ៣ (ភាពស៊ាំជាក់លាក់ — Adaptive Immunity)៖**
   - **ឡាំផូស៊ីត B:** ផលិត **អង់ទីគ័រ (Antibodies)** ជាក់លាក់ចាប់បន្សាប **អង់ទីហ្សែន (Antigens)** និងបង្កើត **កោសិកាចងចាំ (Memory cells)**!
   - **ឡាំផូស៊ីត T:** សម្លាប់កោសិកាឆ្លងវីរុសដោយផ្ទាល់។

## ២. ភាពស៊ាំសកម្ម (វ៉ាក់សាំង) vs ភាពស៊ាំអកម្ម (សេរ៉ូម)
- **វ៉ាក់សាំង (Active Immunity):** ចាក់មេរោគខ្សោយ/ងាប់ ជំរុញឱ្យរាងកាយបង្កើតអង់ទីគ័រ និងកោសិកាចងចាំការពាររយៈពេល **យូរអង្វែង**!
- **សេរ៉ូម (Passive Immunity):** ចាក់អង់ទីគ័រស្រាប់សម្រាប់ព្យាបាលបន្ទាន់ (ដូចជាតេតាណូស ពស់ចឹក) — ការពារភ្លាម តែ **រយៈពេលខ្លី**។

## ៣. កំហុសឧស្សាហ៍ជួប
- យក **ថ្នាំផ្សះ (Antibiotics)** ទៅជំនួសវ៉ាក់សាំង ឬគិតថាវ៉ាក់សាំងព្យាបាលជំងឺភ្លាមៗ៖ វ៉ាក់សាំងសម្រាប់ **បង្ការមុន** មិនមែនថ្នាំព្យាបាលភ្លាមៗដូចសេរ៉ូមទេ!`,
    body_en: `## 1. Three Lines of Immune Defense
- **1st Line (Barriers):** Intact skin, respiratory mucus, tears, stomach HCl.
- **2nd Line (Innate):** Phagocytes engulf pathogens non-specifically; fever & inflammation.
- **3rd Line (Adaptive):** B cells secrete specific antibodies matching antigens and store long-term **memory cells**; T cells destroy infected cells.

## 2. Active vs. Passive Immunity
Vaccines train **active long-term immunity**; antivenom/serum supplies **passive immediate antibodies** temporarily.`,
  },

  // ============================================================================
  // GRADE 9 — EARTH SCIENCE (ផែនដីវិទ្យា — ត្រៀមប្រឡងឌីប្លូម)
  // ============================================================================
  {
    id: "les-g9-earth-01",
    grade: 9,
    sort_order: 11,
    title_km: "បរិយាកាស ស្រទាប់អូហ្សូន និងការបំពុលអាកាស",
    title_en: "Atmosphere, Ozone Shield & Air Pollution",
    summary_km: "ស្រទាប់ត្រូប៉ូស្វ៊ែ-ស្ត្រាតូស្វ៊ែ ស្រទាប់អូហ្សូន O₃ ការបំផ្លាញដោយ CFC ភ្លៀងអាស៊ីត SO₂/NOₓ និងផ្សែងពុល PM2.5",
    summary_en: "Troposphere weather vs stratosphere O₃ shield, CFC Montreal Protocol recovery, smog PM2.5, and SO₂/NOₓ acid rain",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-01" },
    body_km: `## ១. ស្រទាប់បរិយាកាស និងស្រទាប់អូហ្សូន ($\\text{O}_3$)
1. **ត្រូប៉ូស្វ៊ែ ($0\\text{–}12\\text{ km}$)៖** ផ្ទុកខ្យល់ ៧៥% និងចំហាយទឹក — កន្លែងកើតភ្លៀង ពពក ខ្យល់មូសុង (សីតុណ្ហភាពចុះតាមកម្ពស់)។
2. **ស្ត្រាតូស្វ៊ែ ($12\\text{–}50\\text{ km}$)៖** ផ្ទុក **ស្រទាប់អូហ្សូន ($\\text{O}_3$)** ដែលស្រូបកាំរស្មីយូវី ($UV$) ដ៏គ្រោះថ្នាក់ពីព្រះអាទិត្យ ការពារជំងឺមហារីកស្បែក និងភ្នែកឡើងបាយ!
3. **មេសូស្វ៊ែ & ទែម៉ូស្វ៊ែ៖** ដុតបំផ្លាញផ្កាយដុះកន្ទុយ/អាចម៍ផ្កាយ និងឆ្លុះរលកវិទ្យុ (Ionosphere)។

## ២. ការបំផ្លាញអូហ្សូន និងការបំពុលអាកាស (MoEYS Ch.3 L2)
- **ឧស្ម័ន CFCs** (ពីម៉ាស៊ីនត្រជាក់-ទូទឹកកកចាស់ៗ) បញ្ចេញរ៉ាឌីកាល់ក្លរ $\\text{Cl}$ ទៅបំបែក $\\text{O}_3 \\to \\text{O}_2$ → ពិធីសារម៉ុងត្រេអាល់ (1987) ហាមប្រើ CFCs!
- **ការបំពុលអាកាសសំខាន់ៗ៖** ធូលីល្អិត **PM2.5** (ពីដុតសំណល់-ផ្សែងម៉ូតូ/រថយន្ត), $\\text{CO}$ ពុល, និងឧស្ម័ន $\\text{SO}_2, \\text{NO}_x$ បង្ក **ភ្លៀងអាស៊ីត** ($\\text{pH} < 5.6$)។

## ៣. កំហុសឧស្សាហ៍ជួប
- ច្រឡំ **រន្ធអូហ្សូន (កាំរស្មី UV)** ជាមួយ **ឥទ្ធិពលផ្ទះកញ្ចក់ (កម្តៅក្រហម IR ដោយ $\\text{CO}_2/\\text{CH}_4$)** ៖ ទាំងពីរជាបញ្ហាបរិស្ថានផ្សេងគ្នា!`,
    body_en: `## 1. Atmosphere Layers & Stratospheric Ozone
- **Troposphere (0–12 km):** All clouds, monsoons, and weather.
- **Stratosphere (12–50 km):** Houses the $O_3$ layer absorbing harmful solar UV rays (depleted by chlorine from CFCs).

## 2. Urban Air Pollution
Vehicle exhaust and burning emit $PM_{2.5}$ particulates, toxic $CO$, and acid-rain precursors $SO_2$ and $NO_x$.`,
  },
  {
    id: "les-g9-earth-02",
    grade: 9,
    sort_order: 9,
    title_km: "ធនធានរ៉ែ និងផូស៊ីលឥន្ធនៈនៅកម្ពុជា",
    title_en: "Minerals & Fossil Fuel Energy Resources (Cambodia)",
    summary_km: "ចំណាត់ថ្នាក់រ៉ែលោហៈ-អលោហៈ រ៉ែមាសមណ្ឌលគិរី ថ្មកំបោរកំពត ត្បូងប៉ៃលិន ធ្យូងថ្ម ប្រេងកាត និងផលប៉ះពាល់បរិស្ថាន",
    summary_en: "Metallic vs nonmetallic minerals, Mondulkiri gold, Kampot cement limestone, Pailin sapphires, fossil fuel formation, and reclamation",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-02" },
    body_km: `## ១. ធនធានរ៉ែសំខាន់ៗនៅកម្ពុជា (MoEYS Ch.2 L5)
- **រ៉ែលោហៈ៖** **រ៉ែមាស** (មណ្ឌលគិរី — អូរខ្វាវ, ក្រចេះ, ព្រះវិហារ), រ៉ែដែក (ព្រះវិហារ-កំពង់ធំ), បុកស៊ីត (រតនគិរី-មណ្ឌលគិរី)។
- **រ៉ែអលោហៈ & សំណង់៖** **ថ្មកំបោរ** (កំពត និងបាត់ដំបង — វត្ថុធាតុដើមផលិតស៊ីម៉ង់ត៍), ត្បូងទទឹម/ត្បូងកណ្តៀង (ប៉ៃលិន-រតនគិរី), ថ្មក្រានីត-ខ្សាច់។

## ២. ឥន្ធនៈផូស៊ីល (ធ្យូងថ្ម ប្រេងកាត ឧស្ម័នធម្មជាតិ)
កកើតពីសាកសពរុក្ខជាតិ (ធ្យូងថ្ម) និងប្លង់តុងសមុទ្រ (ប្រេងកាត-ឧស្ម័ន) កប់ក្រោមដី-បាតសមុទ្ររាប់ **រយលានឆ្នាំ** ក្រោមសម្ពាធ និងកម្តៅខ្ពស់ ។ វាជា **ធនធានមិនកកើតឡើងវិញ (Non-renewable)** និងបញ្ចេញ $\\text{CO}_2$ ពេលដុត!

## ៣. ការអភិរក្ស និងកំហុសឧស្សាហ៍ជួប
- ជីករ៉ែដោយគ្មានការស្តារដីបង្កបាត់បង់ព្រៃឈើ និងបំពុលទឹកអូរដោយជាតិបារត ($\\text{Hg}$)/ស៊ីយ៉ានួ ។`,
    body_en: `## 1. Cambodia Mineral & Energy Wealth
- **Metallic:** Gold (Mondulkiri), Iron (Preah Vihear), Bauxite.
- **Industrial Nonmetallic:** Limestone (Kampot/Battambang for cement), gems (Pailin rubies/sapphires).

## 2. Fossil Fuels
Non-renewable coal, oil, and natural gas formed over millions of years from buried ancient biomass.`,
  },
  {
    id: "les-g9-earth-03",
    grade: 9,
    sort_order: 2,
    title_km: "បញ្ហាទឹកជំនន់ គ្រោះរាំងស្ងួត និងតួនាទីបឹងទន្លេសាប",
    title_en: "Floods, Droughts & Tonle Sap Hydrological Buffer",
    summary_km: "យន្តការទឹកជំនន់ទន្លេមេគង្គ ចរន្តហូរច្រាសនៃទន្លេសាប គ្រោះរាំងស្ងួតអែលនីញ៉ូ និងការគ្រប់គ្រងគ្រោះមហន្តរាយ",
    summary_en: "Unique seasonal flow reversal of the Tonle Sap River, flood mitigation in Phnom Penh, El Niño drought risk, and reservoir prep",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-03" },
    body_km: `## ១. បាតុភូតហូរច្រាសដ៏កម្រនៃបឹងទន្លេសាប
- **រដូវវស្សា (មិថុនា–តុលា)៖** ទឹកទន្លេមេគង្គឡើងខ្ពស់ ហូរច្រាសតាមដៃទន្លេសាបចូល **បឹងទន្លេសាប** → ផ្ទៃបឹងរីកពី ~$2\\,700\\text{ km}^2$ ដល់ ~$16\\,000\\text{ km}^2$ ជួយបន្ថយកំពូលទឹកជំនន់នៅភ្នំពេញ និងដីសណ្តមេគង្គ!
- **រដូវប្រាំង (វិច្ឆិកា–ឧសភា)៖** ទឹកបឹងហូរត្រឡប់ចុះមកទន្លេមេគង្គវិញ (ពីធីបុណ្យអុំទូក) ផ្គត់ផ្គង់ទឹកកសិកម្ម និងទប់ស្កាត់ទឹកប្រៃចូលដីសណ្ត។

## ២. មូលហេតុទឹកជំនន់ និងគ្រោះរាំងស្ងួតនៅកម្ពុជា
- **ទឹកជំនន់៖** ភ្លៀងមូសុងនិរតីធ្លាក់ខ្លាំង ការកាប់ព្រៃឈើក្បាលទឹក (ដីឈប់ជក់ទឹក) និងការលុបបឹងធម្មជាតិជុំវិញទីក្រុង។
- **គ្រោះរាំងស្ងួត៖** បាតុភូត **អែលនីញ៉ូ (El Niño)** ធ្វើឱ្យរដូវវស្សាមកយឺត-ភ្លៀងតិច ខ្វះទឹកស្រោចស្រពស្រូវ។

## ៣. ការបង្ការ និងកំហុសឧស្សាហ៍ជួប
- រក្សាព្រៃលិចទឹកជុំវិញបឹងទន្លេសាប ជីកប្រឡាយ-អាងស្តុកទឹក និងតាមដានប្រព័ន្ធព្រមានទឹកជំនន់ជាមុន ។`,
    body_en: `## 1. Tonle Sap Natural Buffer
Monsoon Mekong surges reverse into Tonle Sap Lake (expanding ~5–6× in area), shaving flood peaks; in dry months water drains back out to sustain downstream farming and salinity balance.

## 2. Watershed Deforestation & Drought
Forest loss accelerates flash runoff; El Niño cycles delay monsoon rains, underscoring reservoir and wetland protection.`,
  },
  {
    id: "les-g9-earth-04",
    grade: 9,
    sort_order: 12,
    title_km: "ការគ្រប់គ្រងសំណល់រឹង និងគោលការណ៍ 3R",
    title_en: "Solid Waste Management, Microplastics & 3R Framework",
    summary_km: "ប្រភេទសំណល់រឹងសរីរាង្គ-អសរីរាង្គ ប្លាស្ទិក ទឹករងៃគំនរសំរាម គោលការណ៍ 3R និងការធ្វើជីកំប៉ុស (Composting)",
    summary_en: "Biodegradable vs plastic persistence, landfill leachate & methane, Reduce-Reuse-Recycle hierarchy, and organic composting",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-04" },
    body_km: `## ១. ប្រភេទសំណល់រឹង និងគ្រោះថ្នាក់ (MoEYS Ch.3 L1)
- **សំណល់សរីរាង្គ (Biodegradable ៥០–៦០% ក្នុងទីក្រុងកម្ពុជា)៖** សំណល់បន្លែ-ម្ហូប ស្លឹកឈើ រលួយងាយដោយបាក់តេរី (អាចធ្វើ **ជីកំប៉ុស** ឬជីវឧស្ម័ន)។
- **សំណល់អសរីរាង្គ / ប្លាស្ទិក៖** ថង់ប្លាស្ទិក ដបជ័រ កំប៉ុង កញ្ចក់ (ត្រូវការពេល ១០០–៥០០ ឆ្នាំដើម្បីរលួយ) បំបែកជា **មីក្រូប្លាស្ទិក** ចូលក្នុងត្រីនិងច្រវាក់អាហារ!
- **សំណល់គ្រោះថ្នាក់ (Hazardous)៖** ថ្មពិល គ្រឿងអេឡិចត្រូនិក ថ្នាំកសិកម្ម ផ្ទុកលោហៈធ្ងន់ ($\\text{Pb, Hg, Cd}$) និងទឹករងៃសំរាម (Leachate) ជ្រាបចូលទឹកក្រោមដី។

## ២. លំដាប់អាទិភាព 3R (Reduce > Reuse > Recycle)
1. **Reduce (កាត់បន្ថយ — សំខាន់បំផុត!)៖** បដិសេធថង់ប្លាស្ទិកប្រើម្តងចោល យកកន្ត្រកទៅផ្សារ។
2. **Reuse (ប្រើឡើងវិញ)៖** ដបទឹកដែក/កែវ ប្រអប់អាហារលាងស្អាត។
3. **Recycle (កែច្នៃ)៖** ញែកសំរាមលក់កែច្នៃក្រដាស ដែក អាលុយមីញ៉ូម។

## ៣. កំហុសឧស្សាហ៍ជួប
- ដុតសំរាមប្លាស្ទិកនៅផ្ទះ៖ បញ្ចេញផ្សែងពុល **ឌីអុកស៊ីន (Dioxins)** បង្កជំងឺមហារីក និងបំពុលខ្យល់ខ្លាំង!`,
    body_en: `## 1. Solid Waste Classification
Organic scraps (~50%+ of municipal waste) can become nutrient-rich compost instead of generating landfill methane and leachate. Plastics persist centuries and shed microplastics into aquatic food webs.

## 2. Priority Hierarchy
**Reduce** comes first (prevent waste), then **Reuse**, then **Recycle**; never burn plastics openly (toxic dioxins).`,
  },
  {
    id: "les-g9-earth-05",
    grade: 9,
    sort_order: 13,
    title_km: "តុល្យភាពថាមពលផែនដី អាល់បេដូ និងការកើនកម្ដៅសកល",
    title_en: "Earth Energy Balance, Albedo & Global Warming",
    summary_km: "ពន្លឺរលកខ្លីព្រះអាទិត្យ កាំរស្មីក្រហម IR ផែនដី អាល់បេដូ (ទឹកកក vs សមុទ្រ) ឧស្ម័នផ្ទះកញ្ចក់ CO₂/CH₄ និងវិបត្តិអាកាសធាតុ",
    summary_en: "Planetary radiative equilibrium, high snow vs dark ocean albedo feedback, CO₂/CH₄ greenhouse trapping, and climate mitigation",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g9-earth-05" },
    body_km: `## ១. តុល្យភាពថាមពល និងអាល់បេដូ (Albedo)
សីតុណ្ហភាពមធ្យមផែនដីថេរ ($\\approx 15^\\circ\\text{C}$) នៅពេលថាមពលព្រះអាទិត្យចូល (រលកខ្លី) ស្មើថាមពលកម្តៅបញ្ចេញទៅលំហ (រលកវែង IR)។
- **អាល់បេដូ (Albedo)៖** ភាគរយពន្លឺជះត្រឡប់ — ព្រិល/ទឹកកកមាន **អាល់បេដូខ្ពស់ ($80\\text{–}90\\%$)**; ព្រៃឈើ/មហាសមុទ្រងងឹតមាន **អាល់បេដូទាប ($5\\text{–}15\\%$)** (ស្រូបកម្តៅខ្លាំង)។

## ២. ឥទ្ធិពលផ្ទះកញ្ចក់ និងការកើនកម្ដៅសកល (MoEYS Ch.3 L3)
- ឧស្ម័នផ្ទះកញ្ចក់ (**$\\text{CO}_2, \\text{CH}_4, \\text{N}_2\\text{O}, \\text{H}_2\\text{O}$**) ឱ្យពន្លឺព្រះអាទិត្យចូល តែស្រូបកម្តៅក្រហម (IR) រក្សាផែនដីកុំឱ្យកក ($-18^\\circ\\text{C} \\to +15^\\circ\\text{C}$ តាមធម្មជាតិ)។
- **ការកើនលើសកម្រិត (Enhanced Greenhouse Effect)៖** ការដុតធ្យូងថ្ម-ប្រេង និងកាប់ព្រៃឈើបង្កើន $\\text{CO}_2$ ធ្វើឱ្យរលាយទឹកកកប៉ូល (បន្ថយអាល់បេដូ → ក្តៅថែម!) កើននីវ៉ូទឹកសមុទ្រ និងព្យុះកំណាច!

## ៣. ដំណោះស្រាយ និងកំហុសឧស្សាហ៍ជួប
- ផ្សព្វផ្សាយថាមពលស្អាត (សូឡា វារីអគ្គិសនីនិរន្តរភាព) និងដាំដើមឈើស្រូប $\\text{CO}_2$ ។`,
    body_en: `## 1. Albedo & Radiative Balance
Bright ice reflects ~85% of sunlight (high albedo), while dark oceans absorb heat. Melting polar ice lowers global albedo, amplifying warming (positive feedback).

## 2. Enhanced Greenhouse Effect
Excess fossil-fuel $CO_2$ and $CH_4$ trap outgoing infrared radiation, driving sea-level rise and extreme monsoons.`,
  },

  // ============================================================================
  // ADDITIONAL OFFICIAL MOEYS NATIONAL CURRICULUM LESSONS (GRADE 9 BREVET)
  // ============================================================================

  {
    id: "les-g9-math-11",
    grade: 9,
    sort_order: 11,
    title_km: "សមីការដឺក្រេទី ២ មានប៉ារ៉ាម៉ែត្រ m និងលក្ខខណ្ឌឫស (ឌីប្លូម)",
    title_en: "Quadratic Equations with Parameter m & Root Bounds",
    summary_km: "កំណត់តម្លៃប៉ារ៉ាម៉ែត្រ m ដើម្បីឱ្យសមីការមានឫសឌុប ឫសពីរផ្សេងគ្នា សញ្ញាឫស (S, P) និងអនុវត្តវិញ្ញាសាឌីប្លូម",
    summary_en: "Determining parameter m values for distinct, repeated, or same/opposite-sign roots via Δ and Vieta S, P",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-11" },
    body_km: "## ១. លក្ខខណ្ឌឫសតាមប៉ារ៉ាម៉ែត្រ $m$\nចំពោះសមីការ $(a)x^2 + (b)x + (c) = 0$ ($a \\neq 0$)៖\n- **ឫសពីរផ្សេងគ្នា ៖** $a \\neq 0$ និង $\\Delta > 0$\n- **ឫសឌុប ៖** $a \\neq 0$ និង $\\Delta = 0$\n- **គ្មានឫសពិត ៖** $a \\neq 0$ និង $\\Delta < 0$\n\n## ២. កំណត់សញ្ញានៃឫសដោយប្រើ $S$ និង $P$\n- **ឫសពីរមានសញ្ញាផ្ទុយគ្នា ($x_1 < 0 < x_2$) ៖** ពិនិត្យ **$P = \\frac{c}{a} < 0$** ($\\Delta > 0$ ស្វ័យប្រវត្តិ)\n- **ឫសវិជ្ជមានទាំងពីរ ($0 < x_1 \\le x_2$) ៖** $\\Delta \\ge 0$, $P > 0$, និង $S > 0$\n- **ឫសអវិជ្ជមានទាំងពីរ ($x_1 \\le x_2 < 0$) ៖** $\\Delta \\ge 0$, $P > 0$, និង $S < 0$",
    body_en: "## Parameterized Quadratics\nAnalyzing parameter m using discriminant conditions and Vieta's sum/product sign rules for Brevet diploma exams.",
  },

  {
    id: "les-g9-math-12",
    grade: 9,
    sort_order: 12,
    title_km: "ទ្រឹស្តីបទតាឡែសក្នុងត្រីកោណ",
    title_en: "Thales' Theorem & Proportional Segments",
    summary_km: "ទ្រឹស្តីបទតាឡែស បន្ទាត់ស្របកាត់ជ្រុងពីរនៃត្រីកោណ និងផលធៀបសមាមាត្រ AM/AB = AN/AC = MN/BC",
    summary_en: "Thales' intercept theorem in triangles, proportional segment ratios, and computing unknown lengths",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-12" },
    body_km: "## ទ្រឹស្តីបទតាឡែសក្នុងត្រីកោណ\nក្នុងត្រីកោណ $ABC$ បើបន្ទាត់មួយកាត់ជ្រុង $AB$ ត្រង់ $M$ និងកាត់ $AC$ ត្រង់ $N$ ហើយស្របនឹងបាត $BC$ ($(MN) \\parallel (BC)$) នោះ៖\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$",
    body_en: "## Thales' Intercept Theorem\nParallel transversals cutting triangular sides producing proportional geometric segments.",
  },

  {
    id: "les-g9-phys-06",
    grade: 9,
    sort_order: 3,
    title_km: "សៀគ្វីចម្រុះ និងសុវត្ថិភាពអគ្គិសនីក្នុងគេហដ្ឋាន (Brevet)",
    title_en: "Mixed Resistor Circuits & Household Electrical Safety",
    summary_km: "MoEYS Physics Ch. 3 L2 ៖ បង្រួមសៀគ្វីចម្រុះ (ស៊េរី+ខ្នែង) ចរន្តមេ-ចរន្តខ្នែង ហ្វុយហ្ស៊ីប ឌីស្ហុងទ័រ ឆ្លងចរន្ត និងខ្សែដី",
    summary_en: "Reducing mixed series-parallel networks, household parallel wiring, short-circuit hazards, fuses/breakers, and earthing safety",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g9-phys-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 3 L2)
- បង្រួម **សៀគ្វីចម្រុះ (Mixed Circuit)** មានរេស៊ីស្ត័រតស៊េរីលាយខ្នែង រក $R_{\\text{eq}}$, ចរន្ត $I$, និងតង់ស្យុងតាមផ្នែក។
- ពន្យល់មុខងារឧបករណ៍សុវត្ថិភាពអគ្គិសនីក្នុងផ្ទះ៖ **ហ្វុយហ្ស៊ីប (Fuse)**, **ឌីស្ហុងទ័រ (Circuit Breaker)**, និង **ខ្សែដី (Ground Wire)**។

## ២. ក្បួនស្នូល ៖ សៀគ្វីចម្រុះ និងសុវត្ថិភាពផ្ទះ
1. **បង្រួមសៀគ្វីចម្រុះ ($R_1$ ស៊េរីនឹង $[R_2 \\parallel R_3]$):**
   - ជំហាន ១៖ $R_{23} = \\frac{R_2 R_3}{R_2 + R_3}$, ជំហាន ២៖ $R_{\\text{eq}} = R_1 + R_{23}$។
   - ជំហាន ៣៖ $I = \\frac{U}{R_{\\text{eq}}}$, $U_1 = R_1 I$, $U_{23} = U - U_1$, $I_2 = U_{23}/R_2$, $I_3 = U_{23}/R_3$។
2. **សៀគ្វីគេហដ្ឋាន ($220\\text{ V},\\ 50\\text{ Hz}$):**
   - **ខ្សែភ្លើង ២ សរសៃ៖** ខ្សែភ្លើង (**Live/Phase $220\\text{ V}$** — កុងតាក់ និងហ្វុយហ្ស៊ីបត្រូវតលើខ្សែនេះជានិច្ច!) និងខ្សែណឺត (**Neutral $0\\text{ V}$**)។
   - **ឆ្លងចរន្ត (Short Circuit):** ខ្សែ Live ប៉ះខ្សែ Neutral ($R \\approx 0 \\implies I$ កើនឡើងខ្ពស់ខ្លាំង បង្កអគ្គិភ័យ)។
   - **ហ្វុយហ្ស៊ីប & ឌីស្ហុងទ័រ:** ផ្តាច់សៀគ្វីស្វ័យប្រវត្តិពេលចរន្តលើសកម្រិត (Overload/Short Circuit); **ខ្សែដី (Earthing)** បង្ហូរចរន្តលេចធ្លាយពីសំបកលោហៈទូរទឹកកក-ម៉ាស៊ីនបោកខោអាវចុះដី ការពារមនុស្សកុំឱ្យឆក់!

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់
- **Basic:** ហេតុអ្វីហ្វុយហ្ស៊ីបត្រូវត **ស៊េរី** លើខ្សែ Live? ព្រោះពេលវាផ្តាច់ គ្មានចរន្ត $220\\text{ V}$ រត់ដល់គ្រឿងប្រើប្រាស់ទេ!
- **Medium:** $R_1 = 4\\,\\Omega$ តស៊េរីនឹង $R_2 = 6\\,\\Omega \\parallel R_3 = 3\\,\\Omega$ ក្រោម $U = 12\\text{ V}$: $R_{23} = 2\\,\\Omega \\implies R_{\\text{eq}} = 6\\,\\Omega \\implies I = 2\\text{ A}$, $U_{23} = 2\\times 2 = 4\\text{ V}$។

## ៤. កំហុសឧស្សាហ៍ជួប
- **តហ្វុយហ្ស៊ីបធំជ្រុល ឬយកលួសទង់ដែងក្រាស់មកដូរជំនួសហ្វុយហ្ស៊ីបដាច់:** មិនផ្តាច់ពេលឆ្លងចរន្ត នាំឱ្យឆេះផ្ទះ!`,
    body_en: `## Mixed Circuits & Household Safety
Mixed series-parallel network analysis plus household 220 V wiring: Live-wire switch/fuse placement, circuit breakers, short-circuit protection, and earthing.`,
  },

  {
    id: "les-g9-chem-06",
    grade: 9,
    sort_order: 7,
    title_km: "សូលុយស្យុង កំហាប់ម៉ូល និងច្បាប់ពង្រាវ (C = n/V, C₁V₁ = C₂V₂)",
    title_en: "Aqueous Solutions, Molarity & Dilution Law",
    summary_km: "អង្គធាតុរលាយ ធាតុរំលាយ សូលុយស្យុង រូបមន្តកំហាប់ម៉ូល C = n/V កំហាប់ជាម៉ាស Cm និងច្បាប់ពង្រាវ C₁V₁ = C₂V₂",
    summary_en: "Solute & solvent roles, molar concentration C = n/V (mol/L), mass concentration Cm = m/V, and dilution conservation C₁V₁ = C₂V₂",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g9-chem-06" },
    body_km: `## ១. គំនិតស្នូល ៖ សូលុយស្យុងទឹក (Aqueous Solution)
**សូលុយស្យុង** កើតពីការរលាយស្មើសាច់នៃ **អង្គធាតុរលាយ (Solute)** ក្នុង **ធាតុរំលាយ (Solvent ជាទូទៅគឺទឹក)**។
- **សូលុយស្យុងឆ្អែត (Saturated):** សូលុយស្យុងមិនអាចរំលាយអង្គធាតុរលាយបន្ថែមទៀតបាននៅសីតុណ្ហភាពកំណត់មួយ។

## ២. រូបមន្តកំហាប់ និងច្បាប់ពង្រាវ
1. **កំហាប់ជាម៉ូល (Molarity $C$ ឬ $C_M$)៖**
   $$C = \\frac{n}{V} = \\frac{m}{M \\cdot V} \\qquad (\\text{mol/L ឬ } M)$$
   *(ប្រយ័ត្ន៖ $V$ ត្រូវតែប្តូរពី $mL$ ទៅ **លីត្រ L** ដោយចែកនឹង $1000$!)*
2. **កំហាប់ជាម៉ាស ($C_m$) និងកំហាប់ភាគរយ ($C\\%$)៖**
   $$C_m = \\frac{m_{\\text{រលាយ}}}{V(\\text{L})} = C \\cdot M, \\qquad C\\% = \\frac{m_{\\text{រលាយ}}}{m_{\\text{សូលុយស្យុង}}} \\times 100\\%$$
3. **ច្បាប់ពង្រាវសូលុយស្យុង (Dilution)៖** ពេលបន្ថែមទឹកចូល កំហាប់ថយចុះ ប៉ុន្តែចំនួនម៉ូល $n$ នៅថេរជានិច្ច៖
   $$C_1 V_1 = C_2 V_2 \\qquad (V_2 = V_1 + V_{\\text{ទឹកបន្ថែម}})$$

## ៣. ឧទាហរណ៍ដោះស្រាយលំហាត់
រំលាយ $\\text{NaOH}$ ម៉ាស $8\\text{ g}$ ($M = 40\\text{ g/mol}$) ក្នុងទឹកបង្កើតសូលុយស្យុង $500\\text{ mL}$ ។
- **កំហាប់ដើម៖** $n = 8 / 40 = 0.2\\text{ mol}$, $V_1 = 0.5\\text{ L} \\implies C_1 = 0.2 / 0.5 = 0.4\\text{ M}$
- **បើថែមទឹក $500\\text{ mL}$ ($V_2 = 1.0\\text{ L}$)៖** $C_2 = \\frac{0.4 \\times 0.5}{1.0} = 0.2\\text{ M}$ (កំហាប់ចុះពាក់កណ្តាល!)

## ៤. កំហុសឧស្សាហ៍ជួប
- ជំនួសមាឌ $V = 250\\text{ mL}$ ចូលរូបមន្ត $C = n/V$ ដោយភ្លេចប្តូរជា $0.25\\text{ L}$ នាំឱ្យខុសចម្លើយ **1000 ដង**!`,
    body_en: `## 1. Molarity & Mass Concentration
$C = n / V$ (mol/L or M), with solution volume $V$ always converted to liters ($1\\text{ L} = 1000\\text{ mL}$). Mass concentration $C_m = C \\cdot M$.

## 2. Dilution Law
Adding solvent keeps moles of solute constant: $n_1 = n_2 \\implies C_1 V_1 = C_2 V_2$, where $V_2 = V_1 + V_{\\text{water added}}$.`,
  },

  {
    id: "les-g9-bio-06",
    grade: 9,
    sort_order: 18,
    title_km: "ច្បាប់តំណពូជម៉ង់ដែល ៖ ការបង្កាត់កូនមួយលក្ខណៈ (Punnett)",
    title_en: "Mendel's Laws: Monohybrid Cross & Punnett Square",
    summary_km: "ការពិសោធន៍បង្កាត់សណ្តែកហោឡង់របស់ម៉ង់ដែល ហ្សែនណូទីប-ផេណូទីប ជំនាន់ F1 100% លេចធ្លោ ផលធៀប 3:1 នៅ F2 និងបង្កាត់សាក",
    summary_en: "Mendelian monohybrid pea crosses, genotype vs phenotype, homozygous vs heterozygous, uniform F1, 3:1 F2 ratio, and test cross",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-06" },
    body_km: `## ១. គំនិតស្នូល និងវាក្យស័ព្ទម៉ង់ដែល
- **អាឡែលលេចធ្លោ ($A$) vs អាឡែលអន់ ($a$)៖** $AA$ (សុទ្ធលេចធ្លោ), $Aa$ (កូនកាត់លេចធ្លោ — អេតេរ៉ូស៊ីកូត), $aa$ (សុទ្ធអន់ — អូម៉ូស៊ីកូតអន់)។
- **ហ្សែនណូទីប (Genotype) vs ផេណូទីប (Phenotype)៖** ហ្សែនណូទីបជាគូអាឡែល ($AA, Aa, aa$); ផេណូទីបជារូបរាងខាងក្រៅ (ឧ. គ្រាប់មូល ឬជ្រួញ)។

## ២. ច្បាប់ឯកសណ្ឋានភាព $F_1$ និងការបំបែកលក្ខណៈ $F_2$
- **បង្កាត់ $P$: $AA$ (មូល) $\\times$ $aa$ (ជ្រួញ) $\\to F_1$: 100% $Aa$ (គ្រាប់មូលទាំងអស់!)**
- **បង្កាត់ $F_1 \\times F_1$ ($Aa \\times Aa$) តាមតារាង Punnett៖**
  - កាម៉ែតឪពុក/ម្តាយនីមួយៗ៖ $50\\%\\ A$ និង $50\\%\\ a$
  - **ផលធៀបហ្សែនណូទីប $F_2$៖** $1\\,AA : 2\\,Aa : 1\\,aa$ ($25\\% : 50\\% : 25\\%$)
  - **ផលធៀបផេណូទីប $F_2$៖** **៣ លេចធ្លោ (75%) : ១ អន់ (25%)**

## ៣. ការបង្កាត់សាក (Test Cross — $A\\_ \\times aa$)
ដើម្បីដឹងថាបុគ្គលលេចធ្លោជា $AA$ ឬ $Aa$ គេបង្កាត់វាជាមួយបុគ្គលអន់ **$aa$** ៖ បើចេញកូន **50% លេចធ្លោ : 50% អន់** នោះមេបាជា **$Aa$**!

## ៤. កំហុសឧស្សាហ៍ជួប
- ច្រឡំផលធៀប **ហ្សែនណូទីប ($1:2:1$)** ជាមួយផលធៀប **ផេណូទីប ($3:1$)** នៅជំនាន់ $F_2$!`,
    body_en: `## 1. Monohybrid Inheritance (P → F1 → F2)
- Crossing pure-breeding $AA \\times aa$ gives 100% heterozygous $Aa$ in $F_1$ (Law of Dominance).
- Selfing $F_1$ ($Aa \\times Aa$) gives **1 AA : 2 Aa : 1 aa** genotypic ratio and **3 dominant : 1 recessive (75% : 25%)** phenotypic ratio.

## 2. Test Cross ($A\\_ \\times aa$)
If offspring segregate **1:1 (50% dominant : 50% recessive)**, the tested parent is heterozygous $Aa$.`,
  },

  // ============================================================================
  // GRADE 9 MATHEMATICS EXPANDED MASTERY ROADMAP (MOEYS BREVET DIPLOMA)
  // ============================================================================

  // Unit 1: Radicals Expanded
  {
    id: "les-g9-math-13",
    grade: 9,
    sort_order: 13,
    title_km: "ប្រមាណវិធីលើរ៉ាឌីកាល់ និងការសម្រួលកន្សោម",
    title_en: "Radical Operations & Algebraic Simplifications",
    summary_km: "ប្រមាណវិធីបូក ដក គុណ ចែករ៉ាឌីកាល់ ការទាញកត្តាចេញក្រៅរ៉ាឌីកាល់ √(a²b) = |a|√b",
    summary_en: "Radical arithmetic, extracting perfect squares from radicals sqrt(a^2*b) = |a|*sqrt(b), and expression simplification",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-13" },
    body_km: `## ១. លក្ខណៈគ្រឹះនៃរ៉ាឌីកាល់
- $\\sqrt{a^2} = |a| = a$ (បើ $a \\ge 0$)
- $\\sqrt{ab} = \\sqrt{a} \\cdot \\sqrt{b} \\quad (a \\ge 0, b \\ge 0)$
- $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}} \\quad (a \\ge 0, b > 0)$
- $\\sqrt{a^2 b} = a\\sqrt{b} \\quad (a \\ge 0, b \\ge 0)$`,
    body_en: "## Radical Simplification\nFundamental properties for factoring square roots and simplifying radical expressions.",
  },

  {
    id: "les-g9-math-14",
    grade: 9,
    sort_order: 14,
    title_km: "ការបំបាត់រ៉ាឌីកាល់ពីភាគបែងនៃប្រភាគ",
    title_en: "Rationalizing Radical Denominators",
    summary_km: "វិធីគុណកន្សោមកំប្លេ √a/√a និង (√a - √b)/(√a - √b) ដើម្បីបំបាត់ឫសការេពីភាគបែង",
    summary_en: "Rationalization techniques using conjugates to eliminate square roots from denominators",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-14" },
    body_km: `## ១. ករណីភាគបែងមានទម្រង់ $\\sqrt{b}$
គុណភាគយក និងភាគបែងនឹង $\\sqrt{b}$៖
$$\\frac{a}{\\sqrt{b}} = \\frac{a\\sqrt{b}}{b} \\quad (b > 0)$$

## ២. ករណីភាគបែងមានទម្រង់ $\\sqrt{a} \\pm \\sqrt{b}$
គុណភាគយក និងភាគបែងនឹងកន្សោមកំប្លេ $(\\sqrt{a} \\mp \\sqrt{b})$៖
$$\\frac{c}{\\sqrt{a} + \\sqrt{b}} = \\frac{c(\\sqrt{a} - \\sqrt{b})}{(\\sqrt{a}+\\sqrt{b})(\\sqrt{a}-\\sqrt{b})} = \\frac{c(\\sqrt{a} - \\sqrt{b})}{a - b}$$`,
    body_en: "## Rationalizing Fractions\nMultiplying by conjugate pairs (sqrt(a) - sqrt(b)) using the difference of squares identity.",
  },

  // Unit 2: Linear Systems Expanded
  {
    id: "les-g9-math-15",
    grade: 9,
    sort_order: 15,
    title_km: "សមីការ និងវិសមីការដឺក្រេទី ១ មានតម្លៃដាច់ខាត",
    title_en: "Linear Equations & Inequalities with Absolute Values",
    summary_km: "ដោះស្រាយ |ax + b| = c និង |ax + b| ≤ c ដោយបំបែកជាពីរករណីពិជគណិត",
    summary_en: "Solving absolute value equations |ax + b| = c and inequalities using piecewise definitions",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-15" },
    body_km: `## ១. សមីការ $|ax + b| = c$ ($c \\ge 0$)
$$|ax + b| = c \\iff ax + b = c \\quad \\text{ឬ} \\quad ax + b = -c$$

## ២. វិសមីការ $|ax + b| \\le c$ ($c > 0$)
$$|ax + b| \\le c \\iff -c \\le ax + b \\le c$$

## ៣. វិសមីការ $|ax + b| \\ge c$ ($c > 0$)
$$|ax + b| \\ge c \\iff ax + b \\le -c \\quad \\text{ឬ} \\quad ax + b \\ge c$$`,
    body_en: "## Absolute Value Equations\nRules for solving equations and double inequalities involving absolute values.",
  },

  {
    id: "les-g9-math-16",
    grade: 9,
    sort_order: 16,
    title_km: "ចំណោទប្រព័ន្ធសមីការដឺក្រេទី ១ ក្នុងវិញ្ញាសាឌីប្លូម",
    title_en: "Word Problems with 2x2 Linear Systems in Brevet",
    summary_km: "វិធីសាស្ត្រ ៤ ជំហាន ៖ តាងអថេរ x, y បង្កើតប្រព័ន្ធសមីការ ដោះស្រាយតាមវិធីបូកលុប និងផ្ទៀងផ្ទាត់",
    summary_en: "Four-step methodology: variable definition, constructing 2x2 equations, elimination/substitution solution, and verification",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-16" },
    body_km: `## វិធីសាស្ត្រដោះស្រាយចំណោទ ៤ ជំហាន
1. **ជំហានទី ១ ៖** ជ្រើសរើសអញ្ញាត $x$ និង $y$ ព្រមទាំងដាក់លក្ខខណ្ឌ និងខ្នាតរង្វាស់។
2. **ជំហានទី ២ ៖** បកប្រែប្រធានចំណោទទៅជាប្រព័ន្ធសមីការដឺក្រេទី ១ មានពីរអញ្ញាត។
3. **ជំហានទី ៣ ៖** ដោះស្រាយប្រព័ន្ធសមីការតាមវិធីបូកលុប (Elimination) ឬវិធីជំនួស (Substitution)។
4. **ជំហានទី ៤ ៖** ផ្ទៀងផ្ទាត់ចម្លើយនឹងលក្ខខណ្ឌដើម រួចឆ្លើយសំណួរចំណោទ។`,
    body_en: "## 2x2 Linear Word Problems\nStep-by-step mathematical modeling for age, coin, mixture, and perimeter word problems in Grade 9 Brevet.",
  },

  // Unit 3: Quadratic Brevet Mastery Expanded
  {
    id: "les-g9-math-17",
    grade: 9,
    sort_order: 17,
    title_km: "ការបំបែកត្រីធាដឺក្រេទី ២ ជាកត្តា a(x - x1)(x - x2)",
    title_en: "Factoring Quadratic Trinomials a(x - x1)(x - x2)",
    summary_km: "បំបែកកត្តាតាមផលបូក ផលគុណ និងតាមឫសនៃសមីការ ax² + bx + c = a(x - x1)(x - x2)",
    summary_en: "Factoring quadratic polynomials via sum/product grouping and roots factorization formula a(x - x1)(x - x2)",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-17" },
    body_km: `## រូបមន្តបំបែកជាកត្តា
បើត្រីធា $P(x) = ax^2 + bx + c$ ($a \\neq 0$) មានឌីសគ្រីមីណង់ $\\Delta \\ge 0$ និងមានឫសពីរ $x_1, x_2$ នោះ៖
$$ax^2 + bx + c = a(x - x_1)(x - x_2)$$
- បើ $\\Delta = 0$ (ឫសឌុប $x_1 = x_2 = x_0$) ៖ $ax^2 + bx + c = a(x - x_0)^2$
- បើ $\\Delta < 0$ ៖ មិនអាចបំបែកជាកត្តាដឺក្រេទី ១ ក្នុង $\\mathbb{R}$ បានឡើយ។`,
    body_en: "## Trinomial Factorization\nFactoring quadratics into linear factors using roots x1 and x2.",
  },

  {
    id: "les-g9-math-18",
    grade: 9,
    sort_order: 18,
    title_km: "ឌីសគ្រីមីណង់សម្រួល Δ' និងទំនាក់ទំនងវ្យែតថ្នាក់ទី ៩",
    title_en: "Reduced Discriminant Δ' & Grade 9 Vieta's Relations",
    summary_km: "ករណី b = 2b' រូបមន្ត Δ' = b'² - ac គណនាឫស x = (-b' ± √Δ')/a និងផលបូក-ផលគុណ S, P",
    summary_en: "Reduced discriminant formula Δ' = b'^2 - ac when b is even, and Vieta's relations S = -b/a, P = c/a",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-18" },
    body_km: `## ១. ឌីសគ្រីមីណង់សម្រួល $\\Delta'$ (នៅពេល $b$ ជាចំនួនគូ $b = 2b'$)
$$\\Delta' = (b')^2 - ac$$
- បើ $\\Delta' > 0$ ៖ $x_1 = \\frac{-b' - \\sqrt{\\Delta'}}{a}, \\quad x_2 = \\frac{-b' + \\sqrt{\\Delta'}}{a}$
- បើ $\\Delta' = 0$ ៖ $x_0 = -\\frac{b'}{a}$

## ២. ទំនាក់ទំនងវ្យែត (Vieta's Formulas)
$$S = x_1 + x_2 = -\\frac{b}{a}, \\quad P = x_1 \\cdot x_2 = \\frac{c}{a}$$`,
    body_en: "## Reduced Discriminant & Vieta\nFaster computation for even coefficients using Δ' = b'^2 - ac and root relations S and P.",
  },

  {
    id: "les-g9-math-19",
    grade: 9,
    sort_order: 19,
    title_km: "ចំណោទសមីការដឺក្រេទី ២ ក្នុងវិញ្ញាសាប្រឡងឌីប្លូម",
    title_en: "Quadratic Equation Word Problems in Brevet",
    summary_km: "ចំណោទផ្ទៃក្រឡាចតុកោណកែង ទ្រឹស្តីបទពីតាក័រក្នុងចំណោទ និងល្បឿនមធ្យម",
    summary_en: "Solving Brevet geometric area, motion speed, and Pythagorean word problems leading to quadratic equations",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-19" },
    body_km: `## គន្លឹះដោះស្រាយចំណោទធរណីមាត្រ
- **ចតុកោណកែង ៖** បើបណ្តោយ $x$ និងទទឹង $y$ មានបរិមាត្រ $2p$ នោះ $x + y = p \\implies y = p - x$។
  - ផ្ទៃក្រឡា ៖ $S = x(p - x) = px - x^2 \\implies x^2 - px + S = 0$។
- **ជ្រើសរើសឫសសមហេតុផល ៖** បោះបង់ឫសអវិជ្ជមាន ($x < 0$) ចោល ព្រោះប្រវែងជ្រុងមិនអាចអវិជ្ជមានឡើយ។`,
    body_en: "## Geometric Word Problems\nSetting up and solving quadratic equations derived from rectangular perimeters and area formulas.",
  },

  {
    id: "les-g9-math-20",
    grade: 9,
    sort_order: 20,
    title_km: "សមីការទ្វេដឺក្រេ ax⁴ + bx² + c = 0",
    title_en: "Biquadratic Equations ax⁴ + bx² + c = 0",
    summary_km: "វិធីសាស្ត្រផ្លាស់ប្តូរអថេរ តាង t = x² (t ≥ 0) ដោះស្រាយសមីការដឺក្រេទី ២ រួចទាញរកឫស x",
    summary_en: "Change of variable method: setting t = x^2 (t >= 0), solving the auxiliary quadratic, and extracting x roots",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-20" },
    body_km: `## វិធីសាស្ត្រដោះស្រាយសមីការទ្វេដឺក្រេ
$$ax^4 + bx^2 + c = 0 \\quad (a \\neq 0)$$
1. **ជំហានទី ១ ៖** តាង $t = x^2$ ដោយមានលក្ខខណ្ឌ $t \\ge 0$។
2. **ជំហានទី ២ ៖** ជំនួសចូលសមីការដើម បានសមីការដឺក្រេទី ២ ៖
   $$at^2 + bt + c = 0$$
3. **ជំហានទី ៣ ៖** រកឫស $t_1, t_2$ ហើយរក្សាទុកតែឫសវិជ្ជមាន ($t \\ge 0$)។
4. **ជំហានទី ៤ ៖** ទាញរក $x = \\pm\\sqrt{t}$។`,
    body_en: "## Biquadratic Equations\nSolve ax^4 + bx^2 + c = 0 by substitution t = x^2 (t >= 0) and taking square roots.",
  },

  // Unit 4: Pythagoras & Thales Mastery Expanded
  {
    id: "les-g9-math-21",
    grade: 9,
    sort_order: 21,
    title_km: "ច្រាសទ្រឹស្តីបទពីតាក័រ និងការបង្ហាញត្រីកោណកែង",
    title_en: "Converse Pythagorean Theorem for Right Triangles",
    summary_km: "លក្ខខណ្ឌបង្ហាញត្រីកោណកែង BC² = AB² + AC² និងត្រីកោណមាត្រកែង",
    summary_en: "Converse Pythagorean theorem criteria BC^2 = AB^2 + AC^2 to prove a triangle has a 90-degree right angle",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-21" },
    body_km: `## ច្រាសទ្រឹស្តីបទពីតាក័រ
ក្នុងត្រីកោណ $ABC$ បើជ្រុងវែងជាងគេគឺ $BC$ ហើយផ្ទៀងផ្ទាត់៖
$$BC^2 = AB^2 + AC^2$$
នោះត្រីកោណ $ABC$ ជា **ត្រីកោណកែងត្រង់ $A$**។
- បើ $BC^2 > AB^2 + AC^2$ ៖ មុំ $A$ ជា **មុំទាល** ($> 90^\\circ$)
- បើ $BC^2 < AB^2 + AC^2$ ៖ ត្រីកោណ $ABC$ ជា **ត្រីកោណស្រួច** ($< 90^\\circ$)`,
    body_en: "## Converse Pythagorean Theorem\nTesting if a triangle is a right, obtuse, or acute triangle using side length squares.",
  },

  {
    id: "les-g9-math-22",
    grade: 9,
    sort_order: 22,
    title_km: "ទ្រឹស្តីបទតាឡែសក្នុងចតុកោណព្នាយ និងច្រាសតាឡែស",
    title_en: "Thales' Theorem in Trapezoids & Converse Thales",
    summary_km: "ច្រាសទ្រឹស្តីបទតាឡែសដើម្បីបង្ហាញបន្ទាត់ស្របគ្នា និងការអនុវត្តក្នុងចតុកោណព្នាយ",
    summary_en: "Converse Thales' theorem to prove parallelism, and proportional segment applications in trapezoids",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-22" },
    body_km: `## ១. ច្រាសទ្រឹស្តីបទតាឡែស
ក្នុងត្រីកោណ $ABC$ បើចំណុច $M \\in AB$ និង $N \\in AC$ តាមលំដាប់ដូចគ្នា ហើយផ្ទៀងផ្ទាត់៖
$$\\frac{AM}{AB} = \\frac{AN}{AC}$$
នោះបន្ទាត់ $(MN)$ **ស្របនឹងបន្ទាត់** $(BC)$ ($(MN) \\parallel (BC)$)។

## ២. អនុវត្តក្នុងចតុកោណព្នាយ
បន្ទាត់កាត់ទ្រូងស្របនឹងបាតទាំងពីរ ចែកជ្រុងទ្រេតជាអង្កត់សមាមាត្រគ្នា។`,
    body_en: "## Converse Thales' Theorem\nProving parallel lines via equal segment ratios and applications in trapezoids.",
  },

  {
    id: "les-g9-math-23",
    grade: 9,
    sort_order: 23,
    title_km: "ត្រីកោណដូចគ្នា ៖ ករណីដំណូចទាំង ៣ (ម.ម, ជ.ម.ជ, ជ.ជ.ជ)",
    title_en: "Similar Triangles: AA, SAS, SSS Similarity Criteria",
    summary_km: "លក្ខខណ្ឌត្រីកោណដូចគ្នា ផលធៀបដំណូច k ផលធៀបផ្ទៃក្រឡា k² និងការគណនាប្រវែងជ្រុង",
    summary_en: "Three triangle similarity theorems (AA, SAS, SSS), similarity ratio k, and area ratio k^2",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-23" },
    body_km: `## ករណីដំណូចនៃត្រីកោណ
1. **ករណីទី ១ (ម.ម) ៖** បើត្រីកោណពីរមានមុំពីររៀងគ្នាស្មើគ្នា នោះត្រីកោណទាំងពីរដូចគ្នា។
2. **ករណីទី ២ (ជ.ម.ជ) ៖** បើត្រីកោណពីរមានមុំមួយស្មើគ្នា ហើយជ្រុងជាប់មុំនោះសមាមាត្រគ្នា នោះត្រីកោណទាំងពីរដូចគ្នា។
3. **ករណីទី ៣ (ជ.ជ.ជ) ៖** បើជ្រុងទាំងបីនៃត្រីកោណមួយសមាមាត្រនឹងជ្រុងទាំងបីនៃត្រីកោណមួយទៀត នោះត្រីកោណទាំងពីរដូចគ្នា។
- **ផលធៀបផ្ទៃក្រឡា ៖** $\\frac{S'}{S} = k^2$ ($k$ ជាផលធៀបដំណូច)`,
    body_en: "## Triangle Similarity\nCriteria for triangle similarity and the square proportionality of areas S'/S = k^2.",
  },

  {
    id: "les-g9-math-24",
    grade: 9,
    sort_order: 24,
    title_km: "ទំនាក់ទំនងម៉េទ្រិចក្នុងត្រីកោណកែង",
    title_en: "Metric Relations in Right Triangles",
    summary_km: "រូបមន្ត h² = b'c', b² = ab', c² = ac', ah = bc និង 1/h² = 1/b² + 1/c²",
    summary_en: "Metric formulas in right triangles with altitude h: h^2 = b'c', b^2 = ab', c^2 = ac', ah = bc, and 1/h^2 = 1/b^2 + 1/c^2",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-24" },
    body_km: `## ទំនាក់ទំនងម៉េទ្រិចក្នុងត្រីកោណកែង $ABC$ កែងត្រង់ $A$ កម្ពស់ $AH = h$
តាង $BC = a, AC = b, AB = c$ និងចំណោលកែង $CH = b', BH = c'$៖
1. $b^2 = a \\cdot b' \\quad$ និង $\\quad c^2 = a \\cdot c'$
2. $h^2 = b' \\cdot c'$
3. $a \\cdot h = b \\cdot c$
4. $a^2 = b^2 + c^2$ (ពីតាក័រ)
5. $\\frac{1}{h^2} = \\frac{1}{b^2} + \\frac{1}{c^2}$`,
    body_en: "## Right Triangle Metric Relations\nGeometric relationships connecting legs, hypotenuse, altitude, and orthogonal projections.",
  },

  // Unit 5: Circles & Trigonometry Expanded
  {
    id: "les-g9-math-25",
    grade: 9,
    sort_order: 25,
    title_km: "មុំផ្ចិត មុំចារឹកក្នុងរង្វង់ និងធ្នូស្ទាក់",
    title_en: "Inscribed Angles, Central Angles & Intercepted Arcs",
    summary_km: "ទំនាក់ទំនងមុំចារឹកស្មើកន្លះមុំផ្ចិត មុំចារឹកក្នុងកន្លះរង្វង់ជាមុំកែង និងចតុកោណចារឹកក្នុងរង្វង់",
    summary_en: "Inscribed angle theorem (half the central angle), right angles subtending diameters, and cyclic quadrilaterals",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-25" },
    body_km: `## ១. ទ្រឹស្តីបទមុំចារឹកក្នុងរង្វង់
រង្វាស់មុំចារឹកក្នុងរង្វង់ស្មើនឹងកន្លះរង្វាស់មុំផ្ចិតដែលស្ទាក់ធ្នូជាមួយគ្នា៖
$$\\widehat{AMB} = \\frac{1}{2}\\widehat{AOB} = \\frac{1}{2}\\text{sd}\\wideparen{AB}$$

## ២. លក្ខណៈពិសេស ធ្នូ និងចម្រៀកថាស
- មុំចារឹកទាំងឡាយណាដែលស្ទាក់ធ្នូតែមួយ មានរង្វាស់ស្មើគ្នា។
- មុំចារឹកដែលស្ទាក់កន្លះរង្វង់ (អង្កត់ផ្ចិត) គឺជា **មុំកែង** ($90^\\circ$)។
- ក្នុងចតុកោណចារឹកក្នុងរង្វង់ ផលបូកមុំទល់មុខស្មើ $180^\\circ$។
- **ប្រវែងធ្នូ និងផ្ទៃចម្រៀកថាស (កាំ $r$, មុំផ្ចិត $\\alpha^\\circ$)៖** $L = \\frac{\\alpha}{360^\\circ} \\cdot 2\\pi r$, $\\quad S_{\\text{sector}} = \\frac{\\alpha}{360^\\circ} \\cdot \\pi r^2$។`,
    body_en: "## Circle Inscribed Angles\nInscribed angle measures half the central angle. Triangles inscribed in semicircles are right triangles.",
  },

  {
    id: "les-g9-math-26",
    grade: 9,
    sort_order: 26,
    title_km: "អនុវត្តអនុបាតត្រីកោណមាត្រ ៖ មុំងើយ និងមុំទម្លាក់",
    title_en: "Applied Trigonometry: Angles of Elevation & Depression",
    summary_km: "ការគណនាកម្ពស់អគារ ដើមឈើ ចម្ងាយទូក ដោយប្រើ tan θ = ឈម/ជាប់ និង sin, cos",
    summary_en: "Real-world surveying calculations for building heights, tree elevations, and navigation distances using tangent ratios",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-26" },
    body_km: `## ១. មុំងើយ (Angle of Elevation)
មុំដែលបង្កើតឡើងរវាងខ្សែភ្នែកសម្លឹងឡើងលើ និងខ្សែបន្ទាត់ដេក។
$$\\tan\\alpha = \\frac{\\text{កម្ពស់ (ជ្រុងឈម)}}{\\text{ចម្ងាយដេក (ជ្រុងជាប់)}} \\implies \\text{កម្ពស់} = \\text{ចម្ងាយដេក} \\times \\tan\\alpha$$

## ២. មុំទម្លាក់ និងចម្ងាយប្លង់កូអរដោនេ
មុំដែលបង្កើតឡើងរវាងខ្សែភ្នែកសម្លឹងចុះក្រោម និងខ្សែបន្ទាត់ដេក៖
- មុំទម្លាក់ពីកំពូលស្មើនឹងមុំងើយពីបាត (មុំឆ្លាស់ក្នុង)។
- **ចម្ងាយរវាងពីរចំណុច $A(x_A, y_A)$ និង $B(x_B, y_B)$ ៖** $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ (ទាញពីពីតាក័រ)។`,
    body_en: "## Elevation & Depression Angles\nTrigonometric height and distance indirect surveying measurements.",
  },

  {
    id: "les-g9-math-27",
    grade: 9,
    sort_order: 27,
    title_km: "ស្ថិតិ ៖ មធ្យមនព្វន្ត តារាងប្រេកង់ និងអ៊ីស្តូក្រាមសម្រាប់ឌីប្លូម",
    title_en: "Descriptive Statistics: Mean, Frequencies & Histograms",
    summary_km: "ការគណនាមធ្យមនព្វន្ត x̄ = Σ(ni·xi)/N មេដ្យាន ម៉ូត និងការអានក្រាហ្វិកអ៊ីស្តូក្រាមក្នុងវិញ្ញាសាឌីប្លូម",
    summary_en: "Weighted arithmetic mean x_bar = sum(ni*xi)/N, median, mode, and frequency histogram interpretation for Brevet exams",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g9-math-27" },
    body_km: `## ១. មធ្យមនព្វន្តនៃទិន្នន័យមានប្រេកង់
$$\\bar{x} = \\frac{n_1 x_1 + n_2 x_2 + \\dots + n_k x_k}{n_1 + n_2 + \\dots + n_k} = \\frac{\\sum n_i x_i}{N}$$
- $x_i$ ៖ តម្លៃទិន្នន័យ (ឬតម្លៃកណ្តាលថ្នាក់)
- $n_i$ ៖ ប្រេកង់ (ចំនួនដងដែលតម្លៃកើតឡើង)
- $N = \\sum n_i$ ៖ ប្រេកង់សរុប (ចំនួនទិន្នន័យសរុប)

## ២. ម៉ូត (Mode) និងមេដ្យាន (Median)
- **ម៉ូត ($M_o$) ៖** តម្លៃទិន្នន័យណាដែលមានប្រេកង់ធំបំផុត។
- **មេដ្យាន ($M_e$) ៖** តម្លៃទិន្នន័យដែលស្ថិតនៅចំកណ្តាលគេ បន្ទាប់ពីរៀបតាមលំដាប់កើន។`,
    body_en: "## Grade 9 Statistics\nWeighted mean calculations, mode, median, and cumulative frequency analysis for national Brevet exams.",
  },

  // ============================================================================
  // GRADE 9 BIOLOGY — CHAPTER 5: HUMAN IMPACT ON ECOSYSTEMS (100% ORIGINAL)
  // ============================================================================

  {
    id: "les-g9-bio-14",
    grade: 9,
    sort_order: 14,
    title_km: "អំពើរបស់មនុស្សលើបរិស្ថាន និងឋានប្រព័ន្ធធម្មជាតិ",
    title_en: "Human Actions on the Environment & Natural Ecosystems",
    summary_km: "កំណើនប្រជាជន ការកាប់បំផ្លាញព្រៃឈើ ការពង្រីកកសិកម្ម-នគរូបនីយកម្ម និងផលប៉ះពាល់លើជីវចម្រុះ",
    summary_en: "Population growth, deforestation, agricultural/urban expansion, overharvesting, and biodiversity loss",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-14" },
    body_km: `## ១. អំពើរបស់មនុស្សលើឋានប្រព័ន្ធធម្មជាតិ
ការកើនឡើងនៃចំនួនប្រជាជន និងតម្រូវការសេដ្ឋកិច្ចបានបង្កឱ្យមាន ៖
- **ការកាប់បំផ្លាញព្រៃឈើ ៖** បាត់បង់ជម្រកសត្វព្រៃ និងបង្កើនឧស្ម័ន $\\text{CO}_2$ ក្នុងបរិយាកាស។
- **ការនេសាទ និងបរបាញ់លើសកម្រិត ៖** ធ្វើឱ្យប្រភេទត្រី និងសត្វព្រៃកម្រឈានទៅរកការផុតពូជ។
- **ការប្រើប្រាស់ថ្នាំពុលកសិកម្ម និងជីគីមីហួសហេតុ ៖** បំផ្លាញសត្វល្អិតមានប្រយោជន៍ និងគុណភាពដី។

## ២. ដំណោះស្រាយអភិវឌ្ឍន៍ប្រកបដោយចីរភាព (ScienceKH Original)
ដាំដើមឈើឡើងវិញ ប្រើប្រាស់ថាមពលកកើតឡើងវិញ និងការពារតំបន់អភិរក្សធម្មជាតិ។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៩ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ៥ ៖ 1. អំពើរបស់មនុស្សលើបរិស្ថាន (ទំព័រ 244–247)។`,
    body_en: `## 1. Human Pressures on Ecosystems
Deforestation, habitat fragmentation, overfishing/poaching, and excessive agrochemicals reduce biodiversity and disrupt food webs.

## 2. Sustainable Solutions (ScienceKH Original)
Reforestation, protected sanctuaries, and sustainable resource management help restore ecological balance.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 9 Science (2020) — Biology Chapter 5, Lesson 1 (pp. 244–247).`,
  },

  {
    id: "les-g9-bio-15",
    grade: 9,
    sort_order: 15,
    title_km: "ការបំពុលបរិស្ថាន (ទឹក ខ្យល់ ដី) និងការការពារ",
    title_en: "Environmental Pollution (Water, Air, Soil) & Mitigation",
    summary_km: "ប្រភពនៃការបំពុលទឹក ខ្យល់ និងដី បាតុភូតអឺត្រូហ្វីកកម្ម ភ្លៀងអាស៊ីត និងវិធានការកាត់បន្ថយការបំពុល",
    summary_en: "Water eutrophication, air pollutants (SO2, NOx, PM2.5, acid rain), soil contamination, and pollution control",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g9-bio-15" },
    body_km: `## ១. ប្រភេទនៃការបំពុលបរិស្ថាន
1. **ការបំពុលទឹក ៖** ទឹកស្អុយឧស្សាហកម្ម និងជីគីមីហូរចូលបឹង-ទន្លេ បង្ក **អឺត្រូហ្វីកកម្ម (Eutrophication)** (សារាយដុះក្រាស់ដណ្តើមអុកស៊ីសែនពីត្រី)។
2. **ការបំពុលខ្យល់ ៖** ផ្សែងរោងចក្រ-យានយន្ត ($\\text{CO, SO}_2, \\text{NO}_x$) បង្ក **ភ្លៀងអាស៊ីត** និងជំងឺផ្លូវដង្ហើម។
3. **ការបំពុលដី ៖** សំណល់ប្លាស្ទិក ថ្មពិល និងសារធាតុគីមីពុល។

## ២. វិធានការកាត់បន្ថយការបំពុល (ScienceKH Original)
អនុវត្តគោលការណ៍ **3R (កាត់បន្ថយ ប្រើឡើងវិញ កែច្នៃឡើងវិញ)** និងព្យាបាលទឹកស្អុយមុនបង្ហូរចូលប្រភពទឹកធម្មជាតិ។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៩ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ៥ ៖ 2. ការបំពុលបរិស្ថាន (ទំព័រ 248–260)។`,
    body_en: `## 1. Forms of Pollution
- **Water:** Industrial effluent and fertilizer runoff causing **eutrophication**.
- **Air:** $\\text{SO}_2$ and $\\text{NO}_x$ emissions causing **acid rain** and respiratory illness.
- **Soil:** Plastics, heavy metals, and persistent pesticides.

## 2. Mitigation (ScienceKH Original)
Apply the **3Rs** (Reduce, Reuse, Recycle) and treat wastewater before discharge.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 9 Science (2020) — Biology Chapter 5, Lesson 2 (pp. 248–260).`,
  },
];
