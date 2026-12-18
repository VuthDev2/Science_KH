import { CuratedLesson, SUBJECT_METADATA } from "./types";

export const GRADE_8_LESSONS: CuratedLesson[] = [
  // ============================================================================
  // GRADE 8 — MATHEMATICS (គណិតវិទ្យា)
  // ============================================================================
  {
    id: "les-g8-math-01",
    grade: 8,
    sort_order: 1,
    title_km: "ចំនួនសនិទាន និងចំនួនអសនិទាន",
    title_en: "Rational & Irrational Numbers",
    summary_km: "សំណុំចំនួនសនិទាន Q វិធីបំប្លែងទសភាគខួបជាប្រភាគ និងចំនួនអសនិទាន √2, √3, π",
    summary_en: "Rational set Q, converting repeating decimals into p/q fractions, and irrational radicals",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-01" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បែងចែក **ចំនួនសនិទាន ($\\mathbb{Q}$)** និង **ចំនួនអសនិទាន ($\\mathbb{I}$)** ឱ្យបានច្បាស់លាស់។
- បំប្លែង **ចំនួនទសភាគខួប** (ដូច $0.\\overline{3}, 0.\\overline{12}, 0.2\\overline{7}$) ទៅជាប្រភាគ $\\frac{p}{q}$។

## ២. និយមន័យស្នូល (Core Theory)
- **ចំនួនសនិទាន ($\\mathbb{Q}$):** ចំនួនដែលសរសេរបានក្នុងទម្រង់ $\\frac{a}{b}$ ($a, b \\in \\mathbb{Z}, b \\neq 0$) ដូចជា៖
  - ចំនួនគត់៖ $-7 = \\frac{-7}{1}$; ទសភាគមានកំណត់៖ $0.75 = \\frac{3}{4}$
  - ទសភាគខួបឥតកំណត់៖ $0.\\overline{3} = 0.333... = \\frac{1}{3}$
- **ចំនួនអសនិទាន ($\\mathbb{I}$):** ទសភាគមិនកំណត់ និង **មិនខួប** មិនអាចសរសេរជា $\\frac{a}{b}$ ដូចជា $\\sqrt{2} \\approx 1.4142..., \\sqrt{5}, \\pi \\approx 3.14159...$។ *(ប្រយ័ត្ន៖ $\\sqrt{16} = 4$ ជាចំនួន **សនិទាន** ព្រោះដកឫសដាច់!)*

## ៣. វិធីបំប្លែងទសភាគខួប $\\rightarrow$ ប្រភាគ
- តាង $x = 0.\\overline{12} = 0.121212... \\implies 100x = 12.121212...$
- ដកសមីការទាំងពីរ៖ $99x = 12 \\implies x = \\frac{12}{99} = \\frac{4}{33}$!

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** បែងចែក៖ $\\frac{-5}{8}, \\sqrt{25}, 0.\\overline{6}, \\sqrt{7}$។ គឺ $\\frac{-5}{8}, \\sqrt{25}=5, 0.\\overline{6}=\\frac{2}{3}$ ជា **សនិទាន**; មានតែ $\\sqrt{7}$ ជា **អសនិទាន**!
2. **(មធ្យម):** បំប្លែង $x = 0.\\overline{45}$ ជាប្រភាគសម្រួល៖ $99x = 45 \\implies x = \\frac{45}{99} = \\frac{5}{11}$។
3. **(កម្រិតខ្ពស់):** បំប្លែងទសភាគខួបចម្រុះ $x = 0.2\\overline{7} = 0.2777...$៖
   គុណ $10$ ឱ្យចំខួប៖ $10x = 2.777...$, គុណ $100$៖ $100x = 27.777... \\implies 90x = 27 - 2 = 25 \\implies x = \\frac{25}{90} = \\frac{5}{18}$!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ឃើញសញ្ញាឫស $\\sqrt{\\phantom{x}}$ ភ្លាមថាអសនិទាន — ត្រូវពិនិត្យសិនថាឫសនោះដកដាច់ឬអត់ (ឧ. $\\sqrt{0.09} = 0.3$ ជាសនិទាន!)។
- គិតថា $\\frac{22}{7} = \\pi$ ជាអសនិទាន៖ $\\frac{22}{7}$ គឺជា **តម្លៃប្រហែលសនិទាន** រីឯ $\\pi$ ពិតជា **អសនិទាន**!`,
    body_en: `## 1. Rational vs Irrational Sets
Rational numbers ($\\mathbb{Q}$) equal $p/q$ ($q \\neq 0$), spanning integers, terminating decimals, and repeating decimals. Irrational numbers ($\\sqrt{2}, \\sqrt{7}, \\pi$) are non-terminating and non-repeating.

## 2. Converting Repeating Decimals
Multiply by $10^k$ (where $k$ is period length) and subtract to cancel the infinite tail cleanly.`,
  },
  {
    id: "les-g8-math-02",
    grade: 8,
    sort_order: 7,
    title_km: "រូបមន្តពន្លាត និងសមភាពគួរចងចាំ (a±b)², a²-b²",
    title_en: "Algebraic Expansions & Remarkable Identities",
    summary_km: "ពន្លាតពហុធា សមភាពគួរចងចាំទាំង ៣ និងការគណនាលេខរហ័សដោយមិនប្រើម៉ាស៊ីនគិតលេខ",
    summary_en: "Expanding binomials with (a+b)², (a-b)², and (a-b)(a+b), plus fast mental arithmetic",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-02" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ប្រើ **សមភាពគួរចងចាំទាំង ៣** ដើម្បីពន្លាតកន្សោមពីជគណិតបានរហ័ស និងត្រឹមត្រូវ។
- អនុវត្តរូបមន្តទាំង ៣ ក្នុងការគណនាផលគុណចំនួនធំៗដោយចិត្ត។

## ២. សមភាពគួរចងចាំទាំង ៣ (Remarkable Identities)
1. **ការេនៃផលបូក៖** $(a + b)^2 = a^2 + 2ab + b^2$
2. **ការេនៃផលដក៖** $(a - b)^2 = a^2 - 2ab + b^2$
3. **ផលដកការេពីរតួ៖** $(a - b)(a + b) = a^2 - b^2$

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ពន្លាត $(x + 5)^2 = x^2 + 2(x)(5) + 5^2 = x^2 + 10x + 25$។
2. **(មធ្យម):** ពន្លាត $(3x - 2y)^2 = (3x)^2 - 2(3x)(2y) + (2y)^2 = 9x^2 - 12xy + 4y^2$។
3. **(កម្រិតខ្ពស់ — គណនារហ័ស):** គណនា $98^2$ និង $103 \\times 97$៖
   - $98^2 = (100 - 2)^2 = 10{,}000 - 400 + 4 = 9{,}604$
   - $103 \\times 97 = (100 + 3)(100 - 3) = 100^2 - 3^2 = 10{,}000 - 9 = 9{,}991$!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- **អន្ទាក់ញឹកញាប់បំផុត៖** សរសេរ $(a + b)^2 = a^2 + b^2$ ដោយភ្លេចតួកណ្តាល **$+2ab$**! ត្រូវសូត្រជានិច្ចថា $(2x + 3)^2 = 4x^2 + 12x + 9$!
- ភ្លេចលើកមេគុណជាការេ៖ $(3x)^2 = 9x^2$ (មិនមែន $3x^2$ ទេ!)។`,
    body_en: `## Remarkable Identities
Apply $(a+b)^2 = a^2+2ab+b^2$, $(a-b)^2 = a^2-2ab+b^2$, and $(a-b)(a+b)=a^2-b^2$ to polynomials and mental calculation tricks.`,
  },
  {
    id: "les-g8-math-03",
    grade: 8,
    sort_order: 19,
    title_km: "ទ្រឹស្តីបទពីតាក័រ និងទ្រឹស្តីបទច្រាស",
    title_en: "Pythagorean Theorem & Converse",
    summary_km: "គណនាជ្រុងទី ៣ នៃត្រីកោណកែង c² = a² + b² ចំនួនត្រីគុណពីតាក័រ និងការបញ្ជាក់មុំកែង 90°",
    summary_en: "Computing right-triangle sides via c² = a² + b², Pythagorean triples, and proving right angles",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-03" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- កំណត់ **អ៊ីប៉ូតេនុស ($c$ — ជ្រុងវែងបំផុតឈមមុំកែង $90^\\circ$)** និងជ្រុងជាប់មុំកែង ($a, b$)។
- អនុវត្ត **ទ្រឹស្តីបទពីតាក័រ** និង **ទ្រឹស្តីបទច្រាសពីតាក័រ** ក្នុងចំណោទជីវភាព។

## ២. រូបមន្តពីតាក័រ និងចំនួនត្រីគុណគួរចងចាំ
$$c^2 = a^2 + b^2 \\implies c = \\sqrt{a^2 + b^2}, \\qquad a = \\sqrt{c^2 - b^2}$$
- **ចំនួនត្រីគុណពីតាក័រល្បីៗ៖** $(3, 4, 5), \\; (6, 8, 10), \\; (5, 12, 13), \\; (8, 15, 17)$។

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** រកអ៊ីប៉ូតេនុស $c$ ពេលជ្រុងជាប់មុំកែង $a = 6\\text{ cm}, b = 8\\text{ cm}$៖ $c = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ cm}$។
2. **(មធ្យម — រកជ្រុងកែង):** ជណ្តើរប្រវែង $13\\text{ m}$ ផ្អែកជញ្ជាំងដោយជើងជណ្តើរឆ្ងាយពីជញ្ជាំង $5\\text{ m}$។ រកកម្ពស់ជញ្ជាំង៖ $h = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ m}$!
3. **(កម្រិតខ្ពស់ — ទ្រឹស្តីបទច្រាស):** ត្រីកោណមានជ្រុង $7\\text{ cm}, 24\\text{ cm}, 25\\text{ cm}$។ តើជាត្រីកោណកែងឬទេ? ផ្ទៀង៖ $25^2 = 625$ និង $7^2 + 24^2 = 49 + 576 = 625$ — ស្មើគ្នា ដូច្នេះជា **ត្រីកោណកែង**!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- បូក $c^2 + b^2$ នៅពេលរកជ្រុងកែង — ពេលរកជ្រុងខ្លី ($a$ ឬ $b$) ត្រូវយកអ៊ីប៉ូតេនុសការេ **ដក** ជ្រុងកែងការេ ($a^2 = c^2 - b^2$)!`,
    body_en: `## Pythagorean Theorem & Converse
In right triangles, $c^2 = a^2 + b^2$ finds hypotenuse $c$, while $a^2 = c^2 - b^2$ finds legs. The converse tests whether $c^2 = a^2 + b^2$ holds for $90^\\circ$.`,
  },
  {
    id: "les-g8-math-04",
    grade: 8,
    sort_order: 13,
    title_km: "សមីការ និងវិសមីការដឺក្រេទី១ មានមួយអញ្ញាត",
    title_en: "Linear Equations & Inequalities (Sign Reversal)",
    summary_km: "សមីការមានភាគបែង សមីការផលគុណកត្តាស្មើ ០ និងវិធានប្តូរទិសដៅវិសមីការពេលគុណ-ចែកចំនួនអវិជ្ជមាន",
    summary_en: "Solving fractional linear equations and inequalities, emphasizing sign reversal for negative multipliers",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-04" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ដោះស្រាយ **សមីការដឺក្រេទី ១ មានភាគបែង** និងសមីការផលគុណ $A(x)\\cdot B(x) = 0$។
- ដោះស្រាយ **វិសមីការដឺក្រេទី ១** និងប្រើ **វិធានប្តូរសញ្ញា** ពេលគុណ/ចែកនឹងចំនួនអវិជ្ជមាន។

## ២. វិធានគន្លឹះ
- **សមីការមានភាគបែង៖** គុណអង្គទាំងពីរនឹង **ពហុគុណរួមតូចបំផុត (LCM)** នៃភាគបែង ដើម្បីបំបាត់ប្រភាគ។
- **វិធានមាសវិសមីការ៖** បើគុណ ឬចែកនឹង **ចំនួនអវិជ្ជមាន ($< 0$)** ត្រូវ **ត្រឡប់សញ្ញាវិសមីការ ($< \\leftrightarrow >, \\le \\leftrightarrow \\ge$)** ភ្លាម!

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** $-3x \\ge 12 \\implies x \\le \\frac{12}{-3} \\implies x \\le -4$ (ចែកនឹង $-3$ ត្រូវប្តូរ $\\ge$ ទៅ $\\le$)!
2. **(មធ្យម):** ដោះស្រាយ $\\frac{x + 1}{2} - \\frac{x - 2}{3} = 2$៖ គុណទាំងពីរអង្គនឹង $6$៖
   $3(x+1) - 2(x-2) = 12 \\implies 3x + 3 - 2x + 4 = 12 \\implies x = 5$។
3. **(កម្រិតខ្ពស់):** រកតម្លៃគត់ធំបំផុតនៃ $x$ ផ្ទៀងផ្ទាត់ $5 - 2(x - 1) > x - 8$៖
   $5 - 2x + 2 > x - 8 \\implies 7 - 2x > x - 8 \\implies -3x > -15 \\implies x < 5$។ ចំនួនគត់ធំបំផុតក្រោម $5$ គឺ **$x = 4$**!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ភ្លេចគុណសញ្ញាដកមុខប្រភាគ៖ $-2(x - 2) = -2x + 4$ (សិស្សច្រើនភ្លាត់សរសេរ $-2x - 4$)!
- ភ្លេចត្រឡប់សញ្ញាវិសមីការពេលចែកនឹង $-3$!`,
    body_en: `## Equations & Inequalities
Eliminate denominators via LCM while distributing negative signs carefully; always reverse inequality symbols when multiplying or dividing by negatives.`,
  },
  {
    id: "les-g8-math-05",
    grade: 8,
    sort_order: 21,
    title_km: "ចតុកោណពិសេស និងផ្ទៃក្រឡាពហុកោណ",
    title_en: "Quadrilaterals & Polygon Angles/Areas",
    summary_km: "លក្ខណៈប្រលេឡូក្រាម ចតុកោណកែង ចតុកោណស្មើ ចតុកោណព្នាយ និងផលបូកមុំពហុកោណ (n-2)×180°",
    summary_en: "Parallelograms, rectangles, rhombuses, squares, trapezoids, and interior polygon angle sum (n-2)×180°",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-05" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បែងចែកលក្ខណៈជ្រុង-មុំ-អង្កត់ទ្រូងនៃ **ប្រលេឡូក្រាម, ចតុកោណកែង, ចតុកោណស្មើ, ការ៉េ និងចតុកោណព្នាយ**។
- គណនាផលបូកមុំក្នុងនៃពហុកោណមាន $n$ ជ្រុង៖ **$S_{\\text{angle}} = (n - 2) \\times 180^\\circ$** និងក្រឡាផ្ទៃរូបនីមួយៗ។

## ២. លក្ខណៈអង្កត់ទ្រូង និងរូបមន្តក្រឡាផ្ទៃ
- **ប្រលេឡូក្រាម៖** អង្កត់ទ្រូងកាត់គ្នាត្រង់ចំណុចកណ្តាល; $S = b \\times h$
- **ចតុកោណកែង៖** កាត់ត្រង់កណ្តាល **និងស្មើគ្នា**; $S = L \\times w$
- **ចតុកោណស្មើ (Rhombus)៖** ជ្រុង ៤ ស្មើគ្នា អង្កត់ទ្រូង **កែងគ្នា**; $S = \\frac{d_1 \\times d_2}{2}$
- **ចតុកោណព្នាយ (Trapezoid)៖** $S = \\frac{(B + b) \\times h}{2}$

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ចតុកោណស្មើមានអង្កត់ទ្រូង $d_1 = 8\\text{ cm}, d_2 = 12\\text{ cm}$។ $S = \\frac{8 \\times 12}{2} = 48\\text{ cm}^2$។
2. **(មធ្យម):** រកផលបូកមុំក្នុងនៃបញ្ចកោណ ($n=5$) និងឆកោណនិយ័ត ($n=6$)៖
   - បញ្ចកោណ៖ $(5 - 2)\\times 180^\\circ = 540^\\circ$
   - ឆកោណនិយ័ត៖ $(6 - 2)\\times 180^\\circ = 720^\\circ \\implies$ មុំមួយ $= \\frac{720^\\circ}{6} = 120^\\circ$!
3. **(កម្រិតខ្ពស់):** ចតុកោណស្មើមានអង្កត់ទ្រូង $d_1 = 10\\text{ cm}, d_2 = 24\\text{ cm}$។ រកបរិមាត្រវា! កន្លះអង្កត់ទ្រូងគឺ $5$ និង $12$ កែងគ្នា $\\implies$ ជ្រុង $a = \\sqrt{5^2 + 12^2} = 13\\text{ cm} \\implies P = 4 \\times 13 = 52\\text{ cm}$!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំថាប្រលេឡូក្រាមគ្រប់រូបមានអង្កត់ទ្រូងកែងគ្នា — មានតែ **ចតុកោណស្មើ និងការ៉េ** ប៉ុណ្ណោះដែលអង្កត់ទ្រូងកែងគ្នា!`,
    body_en: `## Quadrilaterals & Polygons
Links diagonal geometry (bisecting, equal, perpendicular) to exact area formulas and polygon angle sum $(n-2)\\times 180^\\circ$.`,
  },
  {
    id: "les-g8-math-06",
    grade: 8,
    sort_order: 8,
    title_km: "ការដាក់ជាផលគុណកត្តា និងការបំបែកតួកណ្តាល",
    title_en: "Polynomial Factorization & Middle-Term Splitting",
    summary_km: "ចាប់កត្តារួម ប្រើរូបមន្ត a² - b², (a±b)² និងបំបែកតួកណ្តាលនៃត្រីធាដឺក្រេទី ២",
    summary_en: "Factoring via GCF, grouping, difference of squares, and factoring quadratic trinomials x²+bx+c",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-06" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បំប្លែងផលបូក-ដកនៃពហុធាទៅជា **ផលគុណកត្តា (Factorization)** ដោយប្រើវិធីសាស្ត្រ ៤ យ៉ាង។
- អនុវត្តផលគុណកត្តាដើម្បីដោះស្រាយសមីការ $A \\cdot B = 0$។

## ២. វិធីសាស្ត្រទាំង ៤ (ជាលំដាប់អាទិភាព)
1. **ចាប់កត្តារួម (GCF មុនជានិច្ច!)៖** $6x^2 - 9x = 3x(2x - 3)$
2. **ចងក្រុមតួ (Grouping)៖** $ax + ay + bx + by = a(x+y) + b(x+y) = (x+y)(a+b)$
3. **សមភាពគួរចងចាំ៖** $a^2 - b^2 = (a-b)(a+b)$; $a^2 \\pm 2ab + b^2 = (a \\pm b)^2$
4. **បំបែកតួកណ្តាល ($x^2 + Sx + P$)៖** រកពីរចំនួន $m, n$ ដែល $m+n = S$ និង $m \\cdot n = P \\implies (x+m)(x+n)$!

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** $4x^2 - 49 = (2x)^2 - 7^2 = (2x - 7)(2x + 7)$។
2. **(មធ្យម):** ដាក់ $x^2 - 7x + 12$ ជាកត្តា៖ រកពីរចំនួនបូកគ្នាបាន $-7$ និងគុណគ្នាបាន $+12 \\implies -3$ និង $-4$! ដូច្នេះ $(x - 3)(x - 4)$។
3. **(កម្រិតខ្ពស់):** ដាក់ $2x^2 - 18$ ជាកត្តាឱ្យអស់៖ ចាប់ $2$ មុន $\\implies 2(x^2 - 9) = 2(x - 3)(x + 3)$! (រួចបើ $2x^2 - 18 = 0 \\implies x = 3$ ឬ $x = -3$)។

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ភ្លេចចាប់កត្តារួម $2$ មុនធ្វើឱ្យជាប់គាំងនៅ $2x^2 - 18$ (ព្រោះ $2$ មិនមែនការេប្រាកដ)!
- ច្រឡំដាក់សញ្ញាក្នុង $x^2 + bx - c$ ពេលផលគុណ $P < 0$ (ចំនួនពីរនោះត្រូវមានសញ្ញា **ផ្ទុយគ្នា**)!`,
    body_en: `## Polynomial Factorization
Always factor GCF first, then inspect grouping, remarkable identities, and sum-product pairs ($m+n=b, mn=c$).`,
  },
  {
    id: "les-g8-math-07",
    grade: 8,
    sort_order: 20,
    title_km: "ត្រីកោណប៉ុនគ្នា និងបន្ទាត់ពិសេសក្នុងត្រីកោណ",
    title_en: "Triangle Congruence (SSS, SAS, ASA, RHS) & Special Segments",
    summary_km: "លក្ខខណ្ឌប៉ុនគ្នាទាំង ៤ មេដ្យាន កំពស់ កន្លះបន្ទាត់ពុះមុំ និងមេដ្យាទ័រ",
    summary_en: "SSS, SAS, ASA, RHS congruence proofs plus medians, altitudes, and angle bisectors",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-07" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បញ្ជាក់ត្រីកោណពីរប៉ុនគ្នាតាមលក្ខខណ្ឌ **SSS, SAS, ASA, RHS (ករណីកែង)**។
- ស្គាល់បន្ទាត់ពិសេស ៤ ប្រភេទក្នុងត្រីកោណ៖ **មេដ្យាន, កម្ពស់, បន្ទាត់ពុះមុំ, មេដ្យាទ័រ**។

## ២. ករណីត្រីកោណប៉ុនគ្នា ($\\triangle ABC \\cong \\triangle DEF$)
1. **ជ្រុង-ជ្រុង-ជ្រុង (SSS):** ជ្រុងត្រូវគ្នាទាំង ៣ ស្មើគ្នា
2. **ជ្រុង-មុំ-ជ្រុង (SAS):** ជ្រុង ២ និង **មុំនៅចន្លោះជ្រុងទាំង ២** ស្មើគ្នា
3. **មុំ-ជ្រុង-មុំ (ASA):** មុំ ២ និងជ្រុងរួមជាប់មុំទាំង ២ ស្មើគ្នា
4. **ត្រីកោណកែង (RHS / Hypotenuse-Leg):** អ៊ីប៉ូតេនុសស្មើគ្នា និងជ្រុងកែង ១ ស្មើគ្នា

## ៣. បន្ទាត់ពិសេសក្នុងត្រីកោណ (MoEYS ជំពូក ១៦)
- **មេដ្យាន (Median):** ភ្ជាប់កំពូលទៅ **ចំណុចកណ្តាលជ្រុងឈម** (ជួបគ្នាត្រង់ **ទីប្រជុំទម្ងន់ $G$** — ចែកមេដ្យានតាមសមាមាត្រ $2:1$)។
- **កម្ពស់ (Altitude):** គូសពីកំពូល **កែងនឹងជ្រុងឈម**។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** $AB=DE, \\angle B = \\angle E, BC = EF \\implies \\triangle ABC \\cong \\triangle DEF$ តាមករណី **SAS (ជ្រ-ម-ជ្រ)**។
2. **(មធ្យម):** តើ **មុំ-មុំ-មុំ (AAA)** បញ្ជាក់ថាត្រីកោណពីរប៉ុនគ្នាបានទេ? **ទេ!** (ឧ. ត្រីកោណសម័ង្សតូចជ្រុង 2 cm និងធំជ្រុង 10 cm មានមុំ $60^\\circ$ ដូចគ្នា តែមិនប៉ុនគ្នាទេ — ហៅថាត្រីកោណដូចគ្នា!)
3. **(កម្រិតខ្ពស់):** ក្នុង $\\triangle ABC$ សមបាតត្រង់ $A$ ($AB=AC$) គេគូសមេដ្យាន $AM$ ទៅ $BC$។ ដោយ $AB=AC, BM=CM, AM$ រួម $\\implies \\triangle ABM \\cong \\triangle ACM$ (SSS) ដូច្នេះ $AM$ ក៏ជា **កម្ពស់ និងបន្ទាត់ពុះមុំ $A$** ដែរ!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំប្រើ **SSA** (មុំមិនស្ថិតនៅចន្លោះជ្រុងទាំង ២) ឬ **AAA** មកសន្និដ្ឋានថាប៉ុនគ្នា!`,
    body_en: `## Triangle Congruence & Special Segments
Apply SSS, SAS, ASA, and RHS (warning against AAA and non-included SSA), alongside medians (centroid) and altitudes.`,
  },
  {
    id: "les-g8-math-08",
    grade: 8,
    sort_order: 25,
    title_km: "ធរណីមាត្រមាឌ៖ ស៊ីឡាំង កោន និងស្វ៊ែរ",
    title_en: "3D Solids: Volumes & Areas of Cylinders, Cones & Spheres",
    summary_km: "រូបមន្តមាឌ និងផ្ទៃខាងនៃស៊ីឡាំង V=πr²h កោន V=(1/3)πr²h និងស្វ៊ែរ V=(4/3)πr³",
    summary_en: "Cylinder, cone, and sphere volume/surface area formulas with 1:3 cylinder-cone relation",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-08" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- គណនា **មាឌ** និង **ក្រឡាផ្ទៃ** នៃ **ស៊ីឡាំង កោន និងស្វ៊ែរ**។
- យល់ពីទំនាក់ទំនង $V_{\\text{cone}} = \\frac{1}{3} V_{\\text{cylinder}}$ ពេលមានកាំ $r$ និងកម្ពស់ $h$ ដូចគ្នា។

## ២. តារាងរូបមន្ត ៣D សំខាន់ៗ
| រូបធរណីមាត្រ | ក្រឡាផ្ទៃ | មាឌ ($V$) |
| :--- | :--- | :--- |
| **ស៊ីឡាំង** | $S_{\\text{lat}} = 2\\pi r h$, $S_{\\text{tot}} = 2\\pi r(h+r)$ | $V = \\pi r^2 h$ |
| **កោន** | $S_{\\text{lat}} = \\pi r l$ ($l = \\sqrt{r^2+h^2}$) | $V = \\frac{1}{3}\\pi r^2 h$ |
| **ស្វ៊ែរ** | $S = 4\\pi r^2$ | $V = \\frac{4}{3}\\pi r^3$ |

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ស៊ីឡាំងមាន $r = 3\\text{ cm}, h = 10\\text{ cm}$។ មាឌ $V = \\pi (3^2)(10) = 90\\pi \\approx 282.6\\text{ cm}^3$។
2. **(មធ្យម):** កោនមានកាំបាត និងកម្ពស់ដូចស៊ីឡាំងខាងលើ ($r=3, h=10$)។ រកមាឌកោន៖ $V = \\frac{1}{3}(90\\pi) = 30\\pi\\text{ cm}^3$!
3. **(កម្រិតខ្ពស់):** ស្វ៊ែរមានផ្ទៃ $S = 36\\pi\\text{ cm}^2$។ រកមាឌស្វ៊ែរ! $4\\pi r^2 = 36\\pi \\implies r^2 = 9 \\implies r = 3\\text{ cm}$។ ដូច្នេះ $V = \\frac{4}{3}\\pi (3^3) = 36\\pi\\text{ cm}^3$!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ប្រើ **អង្កត់ផ្ចិត ($d$)** ជំនួស **កាំ ($r = d/2$)** ក្នុងរូបមន្ត!
- ភ្លេចចែក $3$ ក្នុងមាឌកោន និងច្រឡំ $r^2$ (ផ្ទៃស្វ៊ែរ) ជាមួយ $r^3$ (មាឌស្វ៊ែរ)។`,
    body_en: `## Curved 3D Solids
Covers exact formulas for Cylinders ($\\pi r^2 h$), Cones ($\\frac{1}{3}\\pi r^2 h$), and Spheres ($\\frac{4}{3}\\pi r^3$, $4\\pi r^2$), emphasizing radius vs diameter checks.`,
  },
  {
    id: "les-g8-math-09",
    grade: 8,
    sort_order: 27,
    title_km: "ស្ថិតិ មធ្យមនព្វន្ត មេដ្យាន ម៉ូត និងអ៊ីស្តូក្រាម",
    title_en: "Descriptive Statistics: Mean, Median, Mode & Histograms",
    summary_km: "គណនាមធ្យមនព្វន្តទម្ងន់ មេដ្យាន ម៉ូត ថ្នាក់ទិន្នន័យ និងការអានអ៊ីស្តូក្រាម",
    summary_en: "Weighted arithmetic mean, median position, mode, grouped class midpoints, and histogram reading",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-09" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- គណនា **មធ្យមនព្វន្ត ($\\bar{x}$), មេដ្យាន ($Me$), ម៉ូត ($Mo$)** សម្រាប់ទិន្នន័យតារាងប្រេកង់ និងថ្នាក់ទិន្នន័យ។
- អាន និងសង់ **អ៊ីស្តូក្រាម (Histogram)**។

## ២. រូបមន្តស្ថិតិគ្រឹះ
- **មធ្យមនព្វន្ត៖** $\\bar{x} = \\frac{\\sum f_i x_i}{N}$ (សម្រាប់ថ្នាក់ទិន្នន័យ $[a, b)$ យកចំណុចកណ្តាល $x_i = \\frac{a+b}{2}$)
- **ម៉ូត (Mode):** តម្លៃឬថ្នាក់ដែលមាន **ប្រេកង់ ($f_i$) ច្រើនជាងគេបំផុត**
- **មេដ្យាន (Median):** តម្លៃនៅ **ចំកណ្តាល** ក្រោយតម្រៀបទិន្នន័យពីតូចទៅធំ!

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ពិន្ទុ ៥ នាក់៖ $6, 8, 8, 9, 14$។ ម៉ូត = $8$ (លេច ២ ដង); មេដ្យាន = $8$ (តួទី ៣); មធ្យម $= \\frac{6+8+8+9+14}{5} = 9$។
2. **(មធ្យម — តារាងប្រេកង់):** តម្លៃ $[10, 20]$ មាន ៤ នាក់ និង $[20, 30]$ មាន ៦ នាក់។ ចំណុចកណ្តាល $15$ និង $25 \\implies \\bar{x} = \\frac{4(15) + 6(25)}{10} = \\frac{60+150}{10} = 21$!
3. **(កម្រិតខ្ពស់):** មធ្យមពិន្ទុសិស្ស ៩ នាក់គឺ $12$។ បើបន្ថែមសិស្សទី ១០ មកធ្វើឱ្យមធ្យមថ្មីឡើងដល់ $12.5$ រកពិន្ទុសិស្សទី ១០! ផលបូកចាស់ $= 9 \\times 12 = 108$; ថ្មី $= 10 \\times 12.5 = 125 \\implies$ ពិន្ទុទី ១០ $= 125 - 108 = 17$!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ភ្លេចតម្រៀបលេខពីតូចទៅធំមុននឹងរក **មេដ្យាន**!
- ចែកនឹងចំនួនជួរ ($k$) ជំនួសឱ្យប្រេកង់សរុប ($N = \\sum f_i$) ពេលរកមធ្យម!`,
    body_en: `## Statistics & Histograms
Covers weighted mean $\\bar{x} = \\sum f_i x_i / N$, class midpoints, median ordering rules, and backward sum reasoning.`,
  },
  {
    id: "les-g8-math-10",
    grade: 8,
    sort_order: 16,
    title_km: "ប្រព័ន្ធសមីការដឺក្រេទី១ ពីរអញ្ញាត និងចំណោទ",
    title_en: "Linear Systems (2 Variables) & Applied Word Problems",
    summary_km: "វិធីជំនួស វិធីបូកបំបាត់ និងការបង្កើតសមីការដោះស្រាយចំណោទពិត",
    summary_en: "Solving 2x2 linear systems via substitution and elimination to solve real-world word problems",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-10" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ដោះស្រាយប្រព័ន្ធសមីការពីរអញ្ញាត $(x, y)$ តាម **វិធីជំនួស (Substitution)** និង **វិធីបូកបំបាត់ (Elimination)**។
- បកប្រែចំណោទទិញលក់ អាយុ និងលេខពីរខ្ទង់ជាប្រព័ន្ធសមីការ។

## ២. ជំហាន ៤ ដោះស្រាយចំណោទ
1. **តាងអញ្ញាត $x, y$** ព្រមទាំងខ្នាតច្បាស់
2. **បង្កើតសមីការ ២** ពីលក្ខខណ្ឌទាំងពីរក្នុងប្រធាន
3. **ដោះស្រាយ** ដោយបំបាត់អញ្ញាតមួយ ឬជំនួស
4. **ផ្ទៀងផ្ទាត់** ចម្លើយក្នុងប្រធានដើម

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** $x + y = 14$ និង $x - y = 4$។ បូកសមីការទាំងពីរ៖ $2x = 18 \\implies x = 9, \\; y = 5$។
2. **(មធ្យម):** សត្វមាន់ និងទន្សាយសរុប $15$ ក្បាល មានជើងសរុប $44$ ជើង។ រកចំនួនមាន់ ($x$) និងទន្សាយ ($y$)៖
   $x + y = 15$ និង $2x + 4y = 44 \\implies x + 2y = 22$។ ដកគ្នាបាន $y = 7$ ទន្សាយ, $x = 8$ មាន់!
3. **(កម្រិតខ្ពស់):** ចំណោទទិញលក់៖ សៀវភៅ ២ ក្បាល + ប៊ិច ៣ ដើម = $8{,}000\\text{ ៛}$; សៀវភៅ ៣ ក្បាល + ប៊ិច ២ ដើម = $9{,}500\\text{ ៛}$។ បូកទាំងពីរ៖ $5(x+y) = 17{,}500 \\implies x+y=3{,}500$; ដកទាំងពីរ៖ $x-y=1{,}500 \\implies x = 2{,}500\\text{ ៛}, \\; y = 1{,}000\\text{ ៛}$!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ដោះស្រាយបានតែ $x$ រួចភ្លេចជំនួសរក $y$ ឬច្រឡំគុណតែមួយតួមិនបានគុណគ្រប់តួនៃសមីការ!`,
    body_en: `## Linear Systems & Modeling
Solves 2-variable systems with elimination/substitution across quantity, leg-counting, and commercial price problems.`,
  },

  // ============================================================================
  // GRADE 8 — PHYSICS (រូបវិទ្យា)
  // ============================================================================
  {
    id: "les-g8-phys-01",
    grade: 8,
    sort_order: 5,
    title_km: "សម្ពាធក្នុងសូលីត សន្ទនីយ៍ និងច្បាប់ប៉ាស្កាល់",
    title_en: "Solid Pressure, Hydrostatics & Pascal's Principle",
    summary_km: "រូបមន្តសម្ពាធ P = F / S, សម្ពាធក្នុងអង្គធាតុរាវ P = ρ · g · h, ម៉ាស៊ីនអ៊ីដ្រូលិក និងសម្ពាធបរិយាកាស",
    summary_en: "Pressure formula P = F/S, Pascal (Pa), hydrostatic depth pressure P = ρgh, and hydraulic presses",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់និយមន័យសម្ពាធលើផ្ទៃរឹង $P = \\frac{F}{S}$ និងបម្លែងខ្នាត $1\\text{ Pa} = 1\\text{ N/m}^2$។
- គណនាសម្ពាធសន្ទនីយ៍ក្នុងជម្រៅអង្គធាតុរាវ $P = \\rho g h$ និងអនុវត្តច្បាប់ប៉ាស្កាល់លើប្រព័ន្ធអ៊ីដ្រូលិក។

## ២. ទ្រឹស្តីស្នូល និងរូបមន្ត (Core Theory)
1. **សម្ពាធលើផ្ទៃរឹង៖** $P = \\frac{F}{S}$ — កម្លាំង $F$ ($\\text{N}$) ដដែលសង្កត់លើផ្ទៃ $S$ ($\\text{m}^2$) កាន់តែតូច នាំឱ្យសម្ពាធ $P$ កាន់តែធំ (ឧ. មុខកាំបិតមុត ឬទ្រនាប់ធុងធំ)។
2. **សម្ពាធក្នុងអង្គធាតុរាវ៖** $P = \\rho g h$ អាស្រ័យលើម៉ាសមាឌរាវ $\\rho$ និងជម្រៅ $h$ មិនអាស្រ័យលើរាងបំពង់ទេ។
3. **ច្បាប់ប៉ាស្កាល់ (Hydraulic Press)៖** សម្ពាធបញ្ជូនស្មើគ្នាគ្រប់ទិសទី៖ $\\frac{F_1}{S_1} = \\frac{F_2}{S_2}$ ។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **កម្រិតមូលដ្ឋាន (Basic):** កម្លាំង $600\\text{ N}$ សង្កត់លើផ្ទៃ $0.2\\text{ m}^2$: $P = \\frac{600}{0.2} = 3,000\\text{ Pa} = 3\\text{ kPa}$។
- **កម្រិតមធ្យម (Medium):** អ្នកមុជទឹកចុះជម្រៅ $h = 5\\text{ m}$ ក្នុងទឹកសាប ($\\rho = 1000\\text{ kg/m}^3, g = 9.8\\text{ m/s}^2$) រងសម្ពាធទឹកបន្ថែម៖ $P = 1000 \\times 9.8 \\times 5 = 49,000\\text{ Pa}$។
- **កម្រិតខ្ពស់ (Advanced):** ពីស្តុងតូច $S_1 = 4\\text{ cm}^2$ ត្រូវរុញកម្លាំង $F_1 = 50\\text{ N}$ ដើម្បីលើករថយន្តលើពីស្តុងធំ $S_2 = 200\\text{ cm}^2$: $F_2 = 50 \\times \\frac{200}{4} = 2,500\\text{ N}$។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ភ្លេចបម្លែងក្រឡាផ្ទៃ $\\text{cm}^2$ ទៅ $\\text{m}^2$ ($1\\text{ m}^2 = 10,000\\text{ cm}^2$) ពេលគណនាខ្នាត $\\text{Pa}$!

## ៥. អនុវត្តន៍ជាក់ស្តែង (Real-World Application)
ហ្វ្រាំងប្រេងរថយន្ត (Hydraulic brakes) និងដងលើករថយន្តក្នុងយានដ្ឋានប្រើច្បាប់ប៉ាស្កាល់ដើម្បីបង្កើនកម្លាំងរាប់សិបដង។`,
    body_en: `## 1. Learning Objectives
- Define solid pressure $P = F/S$ in Pascals and convert $\\text{cm}^2$ to $\\text{m}^2$.
- Calculate fluid pressure at depth $P = \\rho g h$ and apply Pascal's hydraulic law $F_1/S_1 = F_2/S_2$.

## 2. Core Theory
Solid pressure grows inversely with contact area. Hydrostatic pressure depends on liquid density $\\rho$ and depth $h$, independent of container shape.

## 3. Worked Examples (Basic → Medium → Advanced)
- **Basic:** $600\\text{ N} / 0.2\\text{ m}^2 = 3,000\\text{ Pa}$.
- **Medium:** At $5\\text{ m}$ depth in freshwater, gauge pressure $= 1000 \\times 9.8 \\times 5 = 49,000\\text{ Pa}$.
- **Advanced:** Hydraulic press $S_1 = 4\\text{ cm}^2, S_2 = 200\\text{ cm}^2, F_1 = 50\\text{ N} \\Rightarrow F_2 = 2,500\\text{ N}$.

## 4. Common Pitfalls
Remember $1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$, not $10^{-2}\\text{ m}^2$!`,
  },
  {
    id: "les-g8-phys-02",
    grade: 8,
    sort_order: 6,
    title_km: "កម្លាំងរុញអាកស៊ីម៉ែត និងលក្ខខណ្ឌអណ្តែត-លិច",
    title_en: "Archimedes' Buoyancy Principle & Flotation",
    summary_km: "ច្បាប់អាកស៊ីម៉ែត F_A = ρ · V · g ទម្ងន់ជាក់ស្តែងក្នុងទឹក និងលក្ខខណ្ឌដង់ស៊ីតេអណ្តែត",
    summary_en: "Buoyant force F_A = ρ_fluid·V_sub·g equal to displaced fluid weight, apparent weight, and flotation criteria",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់មូលហេតុដែលវត្ថុស្រាលជាងពេលនៅក្នុងទឹក និងគណនាកម្លាំងរុញអាកស៊ីម៉ែត $F_A = \\rho_{\\text{fluid}} V_{\\text{sub}} g$។
- កំណត់លក្ខខណ្ឌវត្ថុអណ្តែត លិច ឬនៅលំនឹងក្នុងសន្ទនីយ៍។

## ២. ទ្រឹស្តីស្នូល និងរូបមន្ត (Core Theory)
1. **កម្លាំងរុញអាកស៊ីម៉ែត៖** $F_A = \\rho_{\\text{fluid}} \\cdot V_{\\text{sub}} \\cdot g$ (មានទិសដៅត្រង់ឡើងលើ ស្មើទម្ងន់មាឌទឹកត្រូវបានច្រានចេញ)។
2. **ទម្ងន់ជាក់ស្តែង (Apparent Weight)៖** $P' = P - F_A$ (ថ្លឹងដោយឌីណាម៉ូម៉ែត្រក្នុងទឹក)។
3. **លក្ខខណ្ឌអណ្តែត-លិច៖**
   - $\\rho_{\\text{object}} < \\rho_{\\text{fluid}} \\iff F_{A,\\max} > P$ ៖ **អណ្តែត**
   - $\\rho_{\\text{object}} = \\rho_{\\text{fluid}}$ ៖ **លំនឹងក្នុងសន្ទនីយ៍**
   - $\\rho_{\\text{object}} > \\rho_{\\text{fluid}}$ ៖ **លិចចុះបាត**

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **កម្រិតមូលដ្ឋាន (Basic):** ដុំថ្មលិចទាញចុះទម្ងន់ពិត $15\\text{ N}$ តែថ្លឹងក្នុងទឹកឃើញ $9\\text{ N}$ ⇒ កម្លាំងអាកស៊ីម៉ែត $F_A = 15 - 9 = 6\\text{ N}$។
- **កម្រិតមធ្យម (Medium):** ដុំដែកមាឌ $V = 0.002\\text{ m}^3$ លិចពេញក្នុងទឹក ($\\rho = 1000\\text{ kg/m}^3, g = 9.8\\text{ m/s}^2$) ⇒ $F_A = 1000 \\times 0.002 \\times 9.8 = 19.6\\text{ N}$។
- **កម្រិតខ្ពស់ (Advanced):** ប្លុកឈើ ($\\rho_{\\text{wood}} = 600\\text{ kg/m}^3$) អណ្តែតក្នុងទឹក។ ភាគរយមាឌលិច $= \\frac{600}{1000} = 60\\%$ រីឯ $40\\%$ អណ្តែតផុតផ្ទៃទឹក!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ប្រើម៉ាសមាឌវត្ថុជំនួសឱ្យម៉ាសមាឌ **រាវ** ក្នុងរូបមន្ត $F_A = \\rho_{\\text{fluid}} V_{\\text{sub}} g$!

## ៥. អនុវត្តន៍ជាក់ស្តែង
កប៉ាល់ដែកអណ្តែតបាន ព្រោះរាងកោងប្រហោងខាងក្នុងបង្កើនមាឌច្រានទឹកឱ្យម៉ាសមាឌមធ្យមសរុបតិចជាងទឹក។`,
    body_en: `## 1. Learning Objectives
- Calculate buoyant upthrust $F_A = \\rho_{\\text{fluid}} V_{\\text{sub}} g$ and apparent weight $W' = W - F_A$.
- Predict floating vs sinking from object vs fluid density.

## 2. Core Theory
Archimedes' force equals displaced fluid weight. Objects float when $\\rho_{\\text{obj}} < \\rho_{\\text{fluid}}$ and sink when $\\rho_{\\text{obj}} > \\rho_{\\text{fluid}}$.

## 3. Worked Examples
- **Basic:** Weight $15\\text{ N}$, submerged weight $9\\text{ N} \\Rightarrow F_A = 6\\text{ N}$.
- **Medium:** $V = 0.002\\text{ m}^3$ in water gives $F_A = 19.6\\text{ N}$.
- **Advanced:** Wood with $\\rho = 600\\text{ kg/m}^3$ submerges $60\\%$ of its volume in water.

## 4. Common Pitfalls
Always use FLUID density and SUBMERGED volume in $F_A = \\rho_{\\text{fluid}} V_{\\text{sub}} g$.`,
  },
  {
    id: "les-g8-phys-03",
    grade: 8,
    sort_order: 8,
    title_km: "ការងារ អានុភាព និងទិន្នផលមេកានិច",
    title_en: "Mechanical Work, Power & Efficiency",
    summary_km: "ការងារមេកានិច W = F · d ខ្នាតស៊ូល (J), អានុភាព P = W / t = F · v និងទិន្នផលម៉ាស៊ីន",
    summary_en: "Work W = F·d in Joules, power P = W/t = F·v in Watts, horsepower conversion, and mechanical efficiency",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់លក្ខខណ្ឌកើតមានការងារមេកានិច $W = F \\cdot d$ និងគណនាខ្នាតស៊ូល ($\\text{J}$), គីឡូស៊ូល ($\\text{kJ}$).
- គណនាអានុភាព $P = \\frac{W}{t} = F \\cdot v$ និងទិន្នផលមេកានិច $\\eta = \\frac{W_{\\text{useful}}}{W_{\\text{total}}} \\times 100\\%$។

## ២. ទ្រឹស្តីស្នូល និងរូបមន្ត (Core Theory)
1. **ការងារមេកានិច៖** $W = F \\cdot d$ — ប្រសិនបើកម្លាំងកែងនឹងទិសផ្លាស់ទី (ឧ. កាន់កាបូបដើរលើផ្លូវរាប) ឬវត្ថុមិនកម្រើក ($d = 0$) នោះ $W = 0\\text{ J}$!
2. **ការងារលើកវត្ថុប្រឆាំងទំនាញ៖** $W = P \\cdot h = m g h$។
3. **អានុភាព៖** $P = \\frac{W}{t}$ (គិតជាវ៉ាត់ $\\text{W}$); $1\\text{ kW} = 1000\\text{ W}$, $1\\text{ HP} \\approx 746\\text{ W}$។ ពេលចលនាល្បឿនថេរ៖ $P = F \\cdot v$។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **កម្រិតមូលដ្ឋាន (Basic):** រុញតុដោយកម្លាំង $40\\text{ N}$ បានចម្ងាយ $5\\text{ m}$ ⇒ $W = 40 \\times 5 = 200\\text{ J}$។
- **កម្រិតមធ្យម (Medium):** ដងស្ទូចលើកម៉ាស $100\\text{ kg}$ ($P = 980\\text{ N}$) ឡើងកម្ពស់ $6\\text{ m}$ ក្នុងពេល $12\\text{ s}$: $W = 980 \\times 6 = 5,880\\text{ J}$ ⇒ $P = \\frac{5880}{12} = 490\\text{ W}$។
- **កម្រិតខ្ពស់ (Advanced):** ម៉ាស៊ីនបូមទឹកប្រើថាមពលបញ្ចូល $10\\text{ kJ}$ តែផ្តល់ការងារមានប្រយោជន៍លើកទឹក $7.5\\text{ kJ}$ ⇒ ទិន្នផល $\\eta = \\frac{7.5}{10} \\times 100\\% = 75\\%$។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំខ្នាតពេលវេលា៖ នាទីត្រូវបម្លែងជាវិនាទី ($\\times 60$) មុនគណនាវ៉ាត់ $\\text{W} = \\text{J/s}$!

## ៥. អនុវត្តន៍ជាក់ស្តែង
អានុភាពម៉ូតូ ឬម៉ាស៊ីនបូមទឹកបង្ហាញពីល្បឿនបំពេញការងារ កាន់តែធំជួយបង្កើនទម្ងន់ឬល្បឿនកាន់តែលឿន។`,
    body_en: `## 1. Learning Objectives
- Apply $W = F \\cdot d$ when force aligns with displacement and recognize zero-work perpendicular forces.
- Compute power $P = W/t = F \\cdot v$ and efficiency $\\eta = W_{\\text{out}}/W_{\\text{in}}$.

## 2. Core Theory
Work is only done along the direction of motion ($1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$). Power measures energy transfer rate in Watts ($1\\text{ HP} \\approx 746\\text{ W}$).

## 3. Worked Examples
- **Basic:** $40\\text{ N}$ over $5\\text{ m} \\Rightarrow W = 200\\text{ J}$.
- **Medium:** Lifting $100\\text{ kg}$ ($980\\text{ N}$) by $6\\text{ m}$ in $12\\text{ s} \\Rightarrow P = 5880/12 = 490\\text{ W}$.
- **Advanced:** Efficiency of $7.5\\text{ kJ}$ useful work out of $10\\text{ kJ}$ input is $75\\%$.`,
  },
  {
    id: "les-g8-phys-04",
    grade: 8,
    sort_order: 10,
    title_km: "បរិមាណកម្តៅ កាឡូរីម៉ែត្រ (Q = mcΔT) និងការបញ្ជូនកម្តៅ",
    title_en: "Heat Capacity, Calorimetry (Q = mcΔT) & Heat Transfer",
    summary_km: "រូបមន្តបរិមាណកម្តៅ Q = m·c·ΔT កម្តៅម៉ាសនៃទឹក និងរបៀបបញ្ជូនកម្តៅទាំង ៣ យ៉ាង",
    summary_en: "Specific heat calorimetry Q = mcΔT, thermal equilibrium Q_lost = Q_gained, conduction, convection & radiation",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនាបរិមាណកម្តៅដែលវត្ថុស្រូប ឬបញ្ចេញតាមរូបមន្ត $Q = m \\cdot c \\cdot \\Delta T$។
- បែងចែករបៀបបញ្ជូនកម្តៅទាំង ៣ ៖ បន្សាយ (Conduction), ចរន្តវិលវល់ (Convection), និងវិទ្យុសកម្ម (Radiation)។

## ២. ទ្រឹស្តីស្នូល និងរូបមន្ត (Core Theory)
1. **បរិមាណកម្តៅ៖** $Q = m \\cdot c \\cdot (T_{\\text{final}} - T_{\\text{initial}})$
   - $m$ ៖ ម៉ាស ($\\text{kg}$), $c$ ៖ កម្តៅម៉ាស ($\\text{J/kg}\\cdot^\\circ\\text{C}$, ទឹក $c = 4,200\\text{ J/kg}\\cdot^\\circ\\text{C}$)។
2. **ច្បាប់លំនឹងកម្តៅ៖** ក្នុងប្រព័ន្ធបិទជិត $Q_{\\text{lost}} = Q_{\\text{gained}}$។
3. **ការបញ្ជូនកម្តៅ៖**
   - **បន្សាយ (Conduction)៖** ក្នុងអង្គធាតុរឹង ដោយការប៉ះផ្ទាល់ (លោហៈល្អជាងគេ ឈើ/ប្លាស្ទិកខ្សោយ)។
   - **ចរន្តវិលវល់ (Convection)៖** ក្នុងរាវ/ឧស្ម័ន ក្តៅហើរឡើង ត្រជាក់ចុះក្រោម។
   - **វិទ្យុសកម្ម (Radiation)៖** តាមរលកអេឡិចត្រូម៉ាញេទិច ឆ្លងកាត់សុញ្ញាកាសបាន។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **កម្រិតមូលដ្ឋាន (Basic):** ហេតុអ្វីដៃឆ្នាំងធ្វើពីប្លាស្ទិកឬឈើ? ព្រោះវាជាអ៊ីសូឡង់កម្តៅ ការពារបន្សាយកម្តៅមកដៃ។
- **កម្រិតមធ្យម (Medium):** ដាំទឹក $2\\text{ kg}$ ពី $25^\\circ\\text{C}$ ដល់ $100^\\circ\\text{C}$ ($\\Delta T = 75^\\circ\\text{C}$): $Q = 2 \\times 4,200 \\times 75 = 630,000\\text{ J} = 630\\text{ kJ}$។
- **កម្រិតខ្ពស់ (Advanced):** លាយទឹកក្តៅ $1\\text{ kg}$ ($80^\\circ\\text{C}$) ជាមួយទឹកត្រជាក់ $1\\text{ kg}$ ($20^\\circ\\text{C}$): ដោយម៉ាសនិងកម្តៅម៉ាសស្មើគ្នា សីតុណ្ហភាពលំនឹង $T = \\frac{80+20}{2} = 50^\\circ\\text{C}$។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ប្រើសីតុណ្ហភាពចុងក្រោយ $T_2$ ផ្ទាល់ជំនួសឱ្យគម្លាត $\\Delta T = T_2 - T_1$!`,
    body_en: `## 1. Learning Objectives
- Compute heat energy $Q = m \\cdot c \\cdot \\Delta T$ ($c_{\\text{water}} = 4,200\\text{ J/kg}\\cdot^\\circ\\text{C}$).
- Contrast conduction, convection, and radiation.

## 2. Core Theory
In an isolated calorimeter, $Q_{\\text{lost}} = Q_{\\text{gained}}$. Radiation alone requires no matter medium.

## 3. Worked Examples
- **Basic:** Plastic pan handles block conduction.
- **Medium:** Heating $2\\text{ kg}$ water by $75^\\circ\\text{C}$ absorbs $Q = 630\\text{ kJ}$.
- **Advanced:** Equal masses of $80^\\circ\\text{C}$ and $20^\\circ\\text{C}$ water reach $50^\\circ\\text{C}$.`,
  },
  {
    id: "les-g8-phys-05",
    grade: 8,
    sort_order: 14,
    title_km: "អគ្គិសនីស្ទាទិច និងសៀគ្វីតជាស៊េរី-ខ្នែង",
    title_en: "Electrostatics & Series vs Parallel Circuits",
    summary_km: "បន្ទុកអគ្គិសនី (+/-) អគ្គិសនីកម្មដោយកកិត ចរន្តអេឡិចត្រុង និងការតអំពូលជាស៊េរី vs ខ្នែង",
    summary_en: "Positive/negative charges, friction charging, conductors vs insulators, and series vs parallel elementary circuits",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់ការកកើតបន្ទុកអគ្គិសនីតាមរយៈការកកិត (ការផ្លាស់ប្តូរអេឡិចត្រុង) និងច្បាប់ទាញ-ច្រាននៃបន្ទុក។
- ប្រៀបធៀបសៀគ្វីតជា **ស៊េរី (Series)** និងតជា **ខ្នែង (Parallel)**។

## ២. ទ្រឹស្តីស្នូល និងគោលការណ៍ (Core Theory)
1. **បន្ទុកអគ្គិសនី៖** វត្ថុបាត់បង់អេឡិចត្រុង ($e^-$) ក្លាយជា **បន្ទុកវិជ្ជមាន ($+$)**; វត្ថុទទួលអេឡិចត្រុងបន្ថែមក្លាយជា **បន្ទុកអវិជ្ជមាន ($-$)**។ បន្ទុកដូចគ្នាច្រានគ្នា បន្ទុកផ្ទុយគ្នាទាញគ្នា។
2. **អង្គធាតុចម្លង vs អ៊ីសូឡង់៖** លោហៈ (ទង់ដែង អាលុយមីញ៉ូម) មានអេឡិចត្រុងសេរី ចម្លងចរន្តល្អ; កៅស៊ូ ប្លាស្ទិក ឈើស្ងួត ជាអ៊ីសូឡង់។
3. **សៀគ្វីស៊េរី vs ខ្នែង៖**
   - **ស៊េរី (១ ខ្សែតភ្ជាប់)៖** បើអំពូល ១ ខូច ឬដកចេញ អំពូលផ្សេងទៀត **រលត់ទាំងអស់**។
   - **ខ្នែង (ចែកមែកឯករាជ្យ)៖** បើអំពូល ១ ខូច អំពូលនៅមែកផ្សេងនៅតែ **ភ្លឺធម្មតា**!

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **កម្រិតមូលដ្ឋាន (Basic):** ត្រដុសបន្ទាត់ប្លាស្ទិកនឹងក្រណាត់រោមសត្វ⇒ បន្ទាត់ទាញអេឡិចត្រុងពីរោម ក្លាយជាបន្ទុកអវិជ្ជមាន ($-$) ហើយឆក់ក្រដាសតូចៗ។
- **កម្រិតមធ្យម (Medium):** ក្នុងរង្វិលសៀគ្វីបិទ ទិសសន្មតចរន្ត $I$ ចេញពីប៉ូលវិជ្ជមាន ($+$) ទៅប៉ូលអវិជ្ជមាន ($-$) ផ្ទុយពីទិសដៅអេឡិចត្រុង។
- **កម្រិតខ្ពស់ (Advanced):** អំពូលភ្លើងក្នុងផ្ទះទាំងអស់ត្រូវតភ្ជាប់ជា **ខ្នែង** ដើម្បីឱ្យទទួលតង់ស្យុង $220\\text{ V}$ ស្មើគ្នា និងបិទ-បើកដាច់ដោយឡែកពីគ្នា។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាប្រូតុង ($+$) ផ្លាស់ទីពេលត្រដុស! តាមពិតមានតែ **អេឡិចត្រុង ($-$)** ប៉ុណ្ណោះដែលផ្លាស់ទីរវាងវត្ថុទាំងពីរ។`,
    body_en: `## 1. Learning Objectives
- Explain static charging via electron transfer and charge attraction/repulsion.
- Compare series and parallel bulb circuits.

## 2. Core Theory
Gaining electrons makes an object negative; losing electrons makes it positive. Series circuits share one path; parallel circuits split into independent branches.

## 3. Worked Examples
- **Basic:** Plastic rubbed on wool gains electrons and attracts paper bits.
- **Medium:** Conventional current flows $+$ to $-$, opposite to electron flow.
- **Advanced:** Household outlets run in parallel so each appliance gets full mains voltage independently.`,
  },

  // ============================================================================
  // GRADE 8 — CHEMISTRY (គីមីវិទ្យា)
  // ============================================================================
  {
    id: "les-g8-chem-01",
    grade: 8,
    sort_order: 3,
    title_km: "និមិត្តសញ្ញា វ៉ាឡង់ និងការសរសេររូបមន្តគីមី",
    title_en: "Chemical Symbols, Valency Rules & Compound Formulas",
    summary_km: "វ៉ាឡង់ធាតុនិងរ៉ាឌីកាល់ វិធានខ្វែងវ៉ាឡង់ A_yB_x ការសម្រួលសន្ទស្សន៍ និងការអានរូបមន្ត",
    summary_en: "Element & polyatomic valency rules, cross-valency formula writing, index reduction, and formula reading",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ចងចាំវ៉ាឡង់សំខាន់ៗនៃធាតុលោហៈ អលោហៈ និងក្រុមអាតូម (រ៉ាឌីកាល់ $\\text{OH}, \\text{NO}_3, \\text{SO}_4, \\text{CO}_3$)។
- អនុវត្ត **វិធានខ្វែងវ៉ាឡង់** ដើម្បីសរសេររូបមន្តសមាសធាតុគីមីបានត្រឹមត្រូវ។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **វ៉ាឡង់ស្តង់ដារ៖**
   - **I:** $\\text{H, Na, K, Cl, OH, NO}_3$
   - **II:** $\\text{O, Ca, Mg, Zn, Ba, Cu(II), SO}_4, \\text{CO}_3$
   - **III:** $\\text{Al, Fe(III), PO}_4$ | **IV:** $\\text{C, Si}$
2. **វិធានខ្វែងវ៉ាឡង់៖** ធាតុ $A$ វ៉ាឡង់ $x$ ផ្សំនឹងធាតុ $B$ វ៉ាឡង់ $y$ បានរូបមន្ត **$A_y B_x$** (បើ $x, y$ ចែកដាច់រួមគ្នា ត្រូវ **សម្រួល** ឱ្យតូចបំផុត!)។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន (Basic):** សូដ្យូម ($\\text{Na}$, I) + ក្លរ ($\\text{Cl}$, I) ⇒ $\\text{NaCl}$។
- **មធ្យម (Medium):** អាលុយមីញ៉ូម ($\\text{Al}$, III) + អុកស៊ីសែន ($\\text{O}$, II) ⇒ ខ្វែងវ៉ាឡង់បាន $\\text{Al}_2\\text{O}_3$។
- **ខ្ពស់ (Advanced):** កាល់ស្យូម ($\\text{Ca}$, II) + កាបូណាត ($\\text{CO}_3$, II) ⇒ ដោយ II និង II សម្រួលបាន $1:1$ ដូច្នេះសរសេរ $\\text{CaCO}_3$ (មិនមែន $\\text{Ca}_2(\\text{CO}_3)_2$ ទេ)។ ឯ $\\text{Al}$ (III) + $\\text{SO}_4$ (II) ⇒ $\\text{Al}_2(\\text{SO}_4)_3$ (ដាក់វង់ក្រចកជុំវិញ $\\text{SO}_4$!)។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ភ្លេចដាក់វង់ក្រចកជុំវិញរ៉ាឌីកាល់ពេលសន្ទស្សន៍ $\\ge 2$៖ ត្រូវសរសេរ $\\text{Ca(OH)}_2$ មិនមែន $\\text{CaOH}_2$ ទេ!

## ៥. អនុវត្តន៍ជាក់ស្តែង
កំបោរថ្ម ($\\text{CaCO}_3$), អំបិលសម្ល ($\\text{NaCl}$), និងជីកសិកម្ម ($\\text{NH}_4\\text{NO}_3$) សុទ្ធតែសរសេរតាមវិធានវ៉ាឡង់។`,
    body_en: `## Chemical Symbols & Valency
Cross-valency $A^x + B^y \\to A_y B_x$, always simplifying common index factors and parenthesizing polyatomic groups when index $\\ge 2$.`,
  },
  {
    id: "les-g8-chem-02",
    grade: 8,
    sort_order: 5,
    title_km: "ច្បាប់រក្សាម៉ាស និងតុល្យភាពសមីការគីមី",
    title_en: "Law of Mass Conservation & Equation Balancing",
    summary_km: "ច្បាប់ឡាវ័រហ្ស៊ីយេ Σm_reactants = Σm_products និងបច្ចេកទេសដាក់មេគុណស្ទ័រគ្យូម៉េទ្រីថ្លឹងសមីការ",
    summary_en: "Lavoisier's Law of Mass Conservation, atom counting, and coefficient balancing strategies",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់ច្បាប់រក្សាម៉ាសរបស់លោកឡាវ័រហ្ស៊ីយេ និងគណនាម៉ាសអង្គធាតុបាត់ក្នុងប្រតិកម្មបិទ។
- ថ្លឹងសមីការគីមីដោយប្រើមេគុណស្ទ័រគ្យូម៉េទ្រីនៅមុខរូបមន្ត (មិនកែប្រែសន្ទស្សន៍តូចខាងក្រោមទេ)។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ច្បាប់ឡាវ័រហ្ស៊ីយេ (Lavoisier, 1789)៖** ក្នុងប្រតិកម្មគីមី ចំនួនអាតូមនៃធាតុនីមួយៗរក្សាដដែល គ្រាន់តែផ្តាច់-ភ្ជាប់សម្ព័ន្ធថ្មី៖
   $$\\sum m_{\\text{អង្គធាតុប្រតិករ}} = \\sum m_{\\text{អង្គធាតុកកើត}}$$
2. **ច្បាប់ថ្លឹងសមីការ៖** ដាក់លេខមេគុណខាង **មុខ** រូបមន្ត (ឧ. $2\\text{H}_2\\text{O}$)។ ហាមកែសន្ទស្សន៍តូច (ដូចប្តូរ $\\text{H}_2\\text{O}$ ទៅ $\\text{H}_2\\text{O}_2$ — នោះក្លាយជាសារធាតុផ្សេង!)។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន (Basic):** ថ្លឹង $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$: ឆ្វេង $4\\text{ H}, 2\\text{ O}$ = ស្តាំ $4\\text{ H}, 2\\text{ O}$។
- **មធ្យម (Medium):** ដុតកាល់ស្យូមកាបូណាត $100\\text{ g}$ បង្កើតកំបោររស់ $\\text{CaO}$ $56\\text{ g}$ និងឧស្ម័ន $\\text{CO}_2$ ⇒ ម៉ាស $\\text{CO}_2 = 100 - 56 = 44\\text{ g}$។
- **ខ្ពស់ (Advanced):** ថ្លឹងសមីការសំយោគអាម៉ូញាក់៖ $\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$ (ចាប់ផ្តើមពីធាតុ N ជាមួយគូ $\\text{H}$ ២ និង ៣ រកពហុគុណរួម $6$)។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ពេលដុតដែកក្នុងខ្យល់ ម៉ាសច្រែះកើនធ្ងន់ជាងដែកដើម៖ មិនមែនល្មើសច្បាប់រក្សាម៉ាសទេ ព្រោះវាបូកបន្ថែមម៉ាសអុកស៊ីសែនពីខ្យល់!`,
    body_en: `## Mass Conservation & Equation Balancing
Total mass of reactants equals total mass of products. Balance atoms using leading stoichiometric coefficients without altering chemical subscripts.`,
  },
  {
    id: "les-g8-chem-03",
    grade: 8,
    sort_order: 9,
    title_km: "អុកស៊ីសែន (O₂) ការផលិត និងប្រតិកម្មឆេះ",
    title_en: "Oxygen Chemistry, Preparation & Combustion",
    summary_km: "លក្ខណៈ O₂ (21% នៃខ្យល់), ការផលិតពី KClO₃/H₂O₂, តេស្តឈើគូសរងើក និងប្រតិកម្មឆេះជាមួយលោហៈ-អលោហៈ",
    summary_en: "O2 physical/chemical properties, glowing splint test, lab prep from KClO3/H2O2, and slow vs rapid oxidation",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បង្ហាញលក្ខណៈរូប-គីមីនៃឧស្ម័នអុកស៊ីសែន ($\\text{O}_2$) និងតេស្តសម្គាល់ (ធ្វើឱ្យរងើកភ្លើងឆេះឡើងវិញ)។
- សរសេរសមីការផលិត $\\text{O}_2$ ក្នុងបន្ទប់ពិសោធន៍ និងសមីការអុកស៊ីតកម្ម-ប្រតិកម្មឆេះ។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **លក្ខណៈ និងតេស្ត៖** $\\text{O}_2$ គ្មានពណ៌ គ្មានក្លិន រលាយតិចក្នុងទឹក ធ្ងន់ជាងខ្យល់បន្តិច ($M = 32$ ធៀបខ្យល់ $29$) និងជួយទ្រទ្រង់អំពើឆេះ (ធ្វើឱ្យរងើកធូប/ឈើគូសឆេះសន្ធោសន្ធៅ)។
2. **ការផលិតក្នុងមន្ទីរពិសោធន៍៖**
   - ដុតបំបែកប៉ូតាស្យូមក្លរ៉ាត (មានកាតាលីករ $\\text{MnO}_2$)៖ $2\\text{KClO}_3 \\xrightarrow{\\Delta, \\text{MnO}_2} 2\\text{KCl} + 3\\text{O}_2 \\uparrow$
   - ឬបំបែកទឹកអុកស៊ីសែន៖ $2\\text{H}_2\\text{O}_2 \\xrightarrow{\\text{MnO}_2} 2\\text{H}_2\\text{O} + \\text{O}_2 \\uparrow$
3. **ប្រតិកម្មឆេះ vs ច្រែះ (Slow Oxidation)៖** ឆេះបញ្ចេញកម្តៅ-ពន្លឺរហ័ស រីឯច្រែះដែកជាអុកស៊ីតកម្មយឺត។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន (Basic):** ឆេះស្ពាន់ធ័រក្នុង $\\text{O}_2$ ឱ្យអណ្តាតភ្លើងពណ៌ខៀវស្អាត៖ $\\text{S} + \\text{O}_2 \\to \\text{SO}_2$។
- **មធ្យម (Medium):** ដុតលួសដែកក្រហមក្នុងកែវ $\\text{O}_2$ សុទ្ធ បែកផ្កាភ្លើងផ្តល់ម៉ាញ៉េទិចអុកស៊ីត៖ $3\\text{Fe} + 2\\text{O}_2 \\to \\text{Fe}_3\\text{O}_4$។
- **ខ្ពស់ (Advanced):** ចំហេះសព្វនៃមេតាន $2\\text{CH}_4 + 4\\text{O}_2 \\to 2\\text{CO}_2 + 4\\text{H}_2\\text{O}$ (បើខ្វះ $\\text{O}_2$ កើតឧស្ម័នពុល $\\text{CO}$)។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាឧស្ម័ន $\\text{O}_2$ ផ្ទាល់ខ្លួនជាឥន្ធនៈឆេះ! តាមពិត $\\text{O}_2$ មិនឆេះខ្លួនឯងទេ វាគ្រាន់តែជាអង្គធាតុទ្រទ្រង់អំពើឆេះប៉ុណ្ណោះ។`,
    body_en: `## Oxygen & Combustion
O2 relights a glowing splint. Prepared in lab from KClO3 or H2O2 with MnO2 catalyst. Combines rapidly in combustion or slowly during rusting.`,
  },
  {
    id: "les-g8-chem-04",
    grade: 8,
    sort_order: 13,
    title_km: "អ៊ីដ្រូសែន (H₂) លក្ខណៈ និងប្រតិកម្មជំនួសលោហៈ-អាស៊ីត",
    title_en: "Hydrogen Gas (H₂), Properties & Acid-Metal Prep",
    summary_km: "ឧស្ម័នស្រាលបំផុត (M = 2), តេស្តសំឡេង «ផូង» (Pop Test), ប្រតិកម្ម Zn + 2HCl និងការរ៉េដុកម្មអុកស៊ីតលោហៈ",
    summary_en: "Lightest gas H2, squeaky pop flame test, metal-acid lab synthesis (Zn + 2HCl), and copper oxide reduction",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពណ៌នាលក្ខណៈរូប (ឧស្ម័នស្រាលជាងគេក្នុងសកលលោក $M = 2$) និងតេស្តសម្គាល់ $\\text{H}_2$ (សំឡេងផ្ទុះស្រាល «ផូង»)។
- សរសេរសមីការផលិត $\\text{H}_2$ ពីលោហៈ+អាស៊ីត និងប្រតិកម្មដណ្តើមអុកស៊ីសែនពីអុកស៊ីតលោហៈ។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **លក្ខណៈរូប៖** $\\text{H}_2$ ស្រាលជាងខ្យល់ $14.5$ ដង ($2 / 29$) ហោះឡើងលើជានិច្ច ដូច្នេះពេលត្រងឧស្ម័នត្រូវ **ដាក់កែវផ្កាប់មាត់ចុះ**!
2. **ការផលិតក្នុងមន្ទីរពិសោធន៍៖** លោហៈសកម្ម ($\\text{Zn, Fe, Mg}$) + អាស៊ីត ($\\text{HCl}, \\text{H}_2\\text{SO}_4$ រាវ)៖
   $$\\text{Zn} + 2\\text{HCl} \\rightarrow \\text{ZnCl}_2 + \\text{H}_2 \\uparrow$$
3. **ប្រតិកម្មរ៉េដុកម្ម (ក្លាយជាទឹក)៖** $\\text{H}_2$ ឆេះឱ្យទឹក ($2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$) និងដណ្តើម $\\text{O}$ ពី $\\text{CuO}$ ខ្មៅក្លាយជាទង់ដែងក្រហម៖
   $$\\text{CuO} + \\text{H}_2 \\xrightarrow{\\Delta} \\text{Cu} + \\text{H}_2\\text{O}$$

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន (Basic):** ហេតុអ្វីទង់ដែង ($\\text{Cu}$) មិនបញ្ចេញ $\\text{H}_2$ ជាមួយ $\\text{HCl}$? ព្រោះ $\\text{Cu}$ ខ្សោយជាង $\\text{H}$ ក្នុងស៊េរីសកម្មភាព។
- **មធ្យម (Medium):** $\\text{Fe} + \\text{H}_2\\text{SO}_4 \\to \\text{FeSO}_4 + \\text{H}_2\\uparrow$។
- **ខ្ពស់ (Advanced):** មុនដុត $\\text{H}_2$ ត្រូវពិនិត្យភាពសុទ្ធជាមុន ព្រោះល្បាយ $\\text{H}_2$ និង $\\text{O}_2$ សមាមាត្រ $2:1$ បង្កការផ្ទុះខ្លាំង!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ត្រង $\\text{H}_2$ ដោយដាក់កែវផ្ងារមាត់ឡើង! ឧស្ម័នស្រាលត្រូវត្រងដោយផ្កាប់បាតឡើង (ឬរុញទឹកចេញ)។`,
    body_en: `## Hydrogen Gas (H₂)
Lightest gas ($M = 2$). Prepared via active metal + dilute acid ($Zn + 2HCl \\to ZnCl_2 + H_2$). Collect by downward displacement of air (inverted jar).`,
  },
  {
    id: "les-g8-chem-05",
    grade: 8,
    sort_order: 17,
    title_km: "អាស៊ីត បាស អង្គធាតុចង្អុលពណ៌ និងមាត្រដ្ឋាន pH",
    title_en: "Acids, Bases, Color Indicators & the pH Scale",
    summary_km: "រសជាតិ-លក្ខណៈអាស៊ីតនិងបាស, លីតមុស (ក្រហម-ខៀវ), ហ្វេណុលផ្តាលេអ៊ីន និងមាត្រដ្ឋាន pH (0–14)",
    summary_en: "Acid & base behavior, litmus & phenolphthalein color indicators, and interpreting the 0-14 pH scale",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ញែកលក្ខណៈសម្គាល់នៃ **អាស៊ីត (Acids)** និង **បាស (Bases/Alkalis)**។
- ប្រើប្រាស់ក្រដាសលីតមុស, ហ្វេណុលផ្តាលេអ៊ីន និងមាត្រដ្ឋាន $\\text{pH}$ ($0$–$14$) កំណត់ភាពអាស៊ីត-ណឺត-បាស។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **អាស៊ីត ($\\text{pH} < 7$)៖** មាន $\\text{H}$ នាំមុខ (ឧ. $\\text{HCl}$, $\\text{H}_2\\text{SO}_4$, អាស៊ីតស៊ីទ្រិកក្នុងក្រូចឆ្មា); រសជាតិជូរ; ប្តូរ **លីតមុសខៀវ → ក្រហម**; ហ្វេណុលផ្តាលេអ៊ីនគ្មានពណ៌។
2. **ណឺត ($\\text{pH} = 7$)៖** ទឹកសុទ្ធ ($\\text{H}_2\\text{O}$), អំបិលណឺត ($\\text{NaCl}$); មិនប្តូរពណ៌លីតមុសទេ។
3. **បាស ($\\text{pH} > 7$)៖** មានក្រុមអ៊ីដ្រុកស៊ីត $\\text{OH}$ (ឧ. $\\text{NaOH}$, ទឹកកំបោរ $\\text{Ca(OH)}_2$); រអិលដូចសាប៊ូ; ប្តូរ **លីតមុសក្រហម → ខៀវ** និងធ្វើឱ្យ **ហ្វេណុលផ្តាលេអ៊ីនប្រែពណ៌ផ្កាឈូក/ស្វាយ**។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន (Basic):** ទឹកខ្មេះមាន $\\text{pH} \\approx 3$ (អាស៊ីត), ទឹកសាប៊ូមាន $\\text{pH} \\approx 10$ (បាស)។
- **មធ្យម (Medium):** ទម្លាក់ក្រដាសលីតមុសខៀវក្នុងសូលុយស្យុង $\\text{KOH}$ ⇒ នៅខៀវដដែល (ព្រោះ $\\text{KOH}$ ជាបាស ត្រូវយកក្រហមមកតេស្តទើបឃើញប្តូរខៀវ)។
- **ខ្ពស់ (Advanced):** ដីស្រែជូរ ($\\text{pH} = 4.5$) កសិករប្រើ **កំបោរ ($\\text{CaO}$ ឬ $\\text{Ca(OH)}_2$)** បាចលើដីដើម្បីបន្សាបអាស៊ីតឱ្យដល់ $\\text{pH} \\approx 6.5$–$7$។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាក្រូចឆ្មាជា $\\text{HCl}$! អាស៊ីតក្នុងក្រូចឆ្មាគឺអាស៊ីតសរីរាង្គ (Citric acid), រីឯ $\\text{HCl}$ នៅក្នុងទឹករំលាយក្រពះ និងមន្ទីរពិសោធន៍។`,
    body_en: `## Acids, Bases & Indicators
Acids (pH < 7) turn blue litmus red. Bases (pH > 7) turn red litmus blue and phenolphthalein pink. Pure water is neutral at pH = 7.`,
  },

  // ============================================================================
  // GRADE 8 — BIOLOGY (ជីវវិទ្យា)
  // ============================================================================
  {
    id: "les-g8-bio-01",
    grade: 8,
    sort_order: 7,
    title_km: "ប្រព័ន្ធរំលាយអាហារ និងអង់ស៊ីមបំប្លែងជីវជាតិ",
    title_en: "Human Digestive Anatomy & Enzymatic Breakdown",
    summary_km: "ការរំលាយមេកានិច និងគីមីពីមាត់ ក្រពះ ថ្លើម-លំពែង ពោះវៀនតូច និងរោមពោះវៀនស្រូបជីវជាតិ",
    summary_en: "Mechanical chewing, gastric HCl/pepsin, liver bile & pancreatic enzymes, and small intestine villi absorption",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់សរីរាង្គតាមផ្លូវរំលាយអាហារ និងក្រពេញជំនួយ (ក្រពេញទឹកមាត់ ថ្លើម លំពែង)។
- ផ្គូផ្គងអង់ស៊ីមសំខាន់ៗជាមួយសារធាតុចិញ្ចឹមដែលវាបំបែក និងកំណត់តួនាទីពោះវៀនតូច។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **លំដាប់បំពង់អាហារ៖** $\\text{មាត់} \\to \\text{បំពង់ក-អាហារ} \\to \\text{ក្រពះ} \\to \\text{ពោះវៀនតូច} \\to \\text{ពោះវៀនធំ} \\to \\text{ទ្វារធំ}$។
2. **ការរំលាយគីមីដោយអង់ស៊ីម៖**
   - **មាត់ (អាមីឡាសទឹកមាត់)៖** បំបែក **ម្សៅ (Starch)** ទៅជាស្ករម៉ាល់តូស។
   - **ក្រពះ ($\\text{HCl}$ + ប៉ិបស៊ីន)៖** សម្លាប់មេរោគ និងបំបែក **ប្រូតេអ៊ីន** ជាប៉ិបទីត។
   - **ថ្លើម (ទឹកប្រមាត់ Bile)៖** បំបែក **ខ្លាញ់** ជាដំណក់តូចៗ (មិនមែនអង់ស៊ីមទេ!) ជួយអង់ស៊ីមលីប៉ាសពីលំពែង។
   - **ពោះវៀនតូច៖** បំបែកដល់ម៉ូលេគុលតូចបំផុត (**គ្លុយកូស, អាស៊ីតអាមីណេ, អាស៊ីតខ្លាញ់**) ហើយ **រោមពោះវៀន (Villi)** ស្រូបចូលឈាម។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន (Basic):** ទំពារបាយយូរមានរសជាតិផ្អែម ព្រោះអាមីឡាសបំប្លែងម្សៅជាស្ករ។
- **មធ្យម (Medium):** ពោះវៀនធំស្រូបយក **ទឹក និងអំបិលរ៉ែ** ដែលនៅសល់ បង្កើតជាលាមក។
- **ខ្ពស់ (Advanced):** បើកាត់ថង់ទឹកប្រមាត់ចេញ អ្នកជំងឺត្រូវកាត់បន្ថយអាហារខ្លាញ់ ព្រោះទឹកប្រមាត់ជួយបំបែកខ្លាញ់ (Emulsification)។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាក្រពះជាកន្លែងស្រូបជីវជាតិចម្បង! តាមពិត **ពោះវៀនតូច** ស្រូបអាហារដល់ $>90\\%$ តាមរយៈរោមពោះវៀន (Villi)។`,
    body_en: `## Human Digestive System
Amylase digests starch in the mouth; pepsin + HCl digest proteins in the stomach; bile emulsifies fats; small intestine villi absorb glucose and amino acids.`,
  },
  {
    id: "les-g8-bio-02",
    grade: 8,
    sort_order: 13,
    title_km: "ប្រព័ន្ធរបត់ឈាម បេះដូង និងចរន្តឈាមទ្វេ",
    title_en: "Circulatory System, Heart Chambers & Blood Vessels",
    summary_km: "ថតបេះដូងទាំង ៤ ប្រឹសបេះដូង ចរន្តឈាមតូច-ធំ សរសៃអាទែ វ៉ែន និងកាពីឡែ",
    summary_en: "4 heart chambers, valves, pulmonary vs systemic double circulation, and arteries, veins & capillaries",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពណ៌នាថតបេះដូងទាំង ៤, មុខងារប្រឹសបេះដូង និងហេតុផលថតក្រោមឆ្វេងក្រាស់បំផុត។
- បែងចែកសរសៃឈាម **អាទែ (Artery)**, **វ៉ែន (Vein)** និង **កាពីឡែ (Capillary)** រួមទាំងចរន្តឈាមសួត-រាងកាយ។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **បេះដូង ៤ ថត៖** ២ ថតលើទទួលឈាម (Atria: ស្តាំ/ឆ្វេង) និង ២ ថតក្រោមបូមឈាម (Ventricles: ស្តាំ/ឆ្វេង)។ **ប្រឹស (Valves)** ការពារកុំឱ្យឈាមហូរត្រឡប់ក្រោយ។
2. **សរសៃឈាម ៣ ប្រភេទ៖**
   - **អាទែ៖** ជញ្ជាំងក្រាស់យឺត នាំឈាម **ចេញពី** បេះដូង (មានសម្ពាធខ្ពស់)។
   - **វ៉ែន៖** ជញ្ជាំងស្តើង មានប្រឹសជួយ នាំឈាម **ចូលទៅ** បេះដូង។
   - **កាពីឡែ (សរសៃឈាមឆ្មារ)៖** ភ្នាសស្តើង ១ ស្រទាប់កោសិកា ជាកន្លែង **ដោះដូរឧស្ម័ននិងជីវជាតិ**!
3. **ចរន្តឈាម ២ រង្វង់៖**
   - **រង្វង់តូច (សួត)៖** ថតក្រោមស្តាំ → សួត (ទទួល $O_2$, បញ្ចេញ $CO_2$) → ថតលើឆ្វេង។
   - **រង្វង់ធំ (រាងកាយ)៖** ថតក្រោមឆ្វេង → អាអក → រាងកាយ → ថតលើស្តាំ។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ថតក្រោមឆ្វេងមានសាច់ដុំក្រាស់បំផុត ព្រោះត្រូវបូមឈាមទៅគ្រប់សរីរាង្គពីក្បាលដល់ចុងជើង។
- **មធ្យម៖** ជាទូទៅអាទែដឹកឈាមសម្បូរ $O_2$ — លើកលែងតែ **អាទែសួត** ដែលដឹកឈាមសម្បូរ $CO_2$ ពីបេះដូងទៅលាងនៅសួត!
- **ខ្ពស់៖** សម្ពាធឈាមធម្មតាសម្រាប់មនុស្សពេញវ័យគឺ $\\approx 120/80\\text{ mmHg}$។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំនិយមន័យអាទែថាជា «សរសៃឈាមក្រហមជានិច្ច»! និយមន័យពិតប្រាកដ៖ អាទែ = ចេញពីបេះដូង; វ៉ែន = ចូលបេះដូង!`,
    body_en: `## Circulatory System
Arteries leave the heart; veins return to the heart; one-cell-thick capillaries exchange O2, CO2, and nutrients. Left ventricle pumps body-wide.`,
  },
  {
    id: "les-g8-bio-03",
    grade: 8,
    sort_order: 9,
    title_km: "ប្រដាប់ដង្ហើម ចលនាសន្ទះទ្រូង និងថង់ខ្យល់អាល់វេអូល",
    title_en: "Human Respiratory Anatomy & Alveolar Gas Exchange",
    summary_km: "ផ្លូវខ្យល់ពីច្រមុះ-បំពង់ខ្យល់-ទងសួត យន្តការដកដង្ហើមចូល-ចេញ (សន្ទះទ្រូង) និងបន្សាយ O₂/CO₂",
    summary_en: "Airway anatomy, diaphragm & rib inhalation/exhalation mechanics, and alveolar capillary O2/CO2 diffusion",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់ផ្លូវឆ្លងកាត់ខ្យល់ដង្ហើមពីច្រមុះដល់ថង់ខ្យល់សួត (Alveoli)។
- ពន្យល់ចលនា **សន្ទះទ្រូង (Diaphragm)** ពេលដកដង្ហើមចូល និងដកដង្ហើមចេញ។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ផ្លូវខ្យល់ដង្ហើម៖** $\\text{ច្រមុះ} \\to \\text{ដើមក} \\to \\text{បំពង់សំឡេង} \\to \\text{បំពង់ខ្យល់ (Trachea)} \\to \\text{ទងសួត} \\to \\text{ថង់ខ្យល់ (Alveoli)}$។
2. **មេកានិចដកដង្ហើម៖**
   - **ដកដង្ហើមចូល (Inhalation)៖** សន្ទះទ្រូង **ទាញរាបចុះក្រោម**, ឆ្អឹងជំនីរ **ងើបឡើងលើ**, មាឌប្រអប់ទ្រូង **រីកធំ**, សម្ពាធក្នុងសួត **ថយចុះទាបជាងខ្យល់ក្រៅ** ⇒ ខ្យល់ហូរចូល។
   - **ដកដង្ហើមចេញ (Exhalation)៖** សន្ទះទ្រូង **កោងឡើងលើ**, មាឌទ្រូង **រួមតូច** ⇒ ខ្យល់រុញចេញ។
3. **បន្សាយឧស្ម័ននៅអាល់វេអូល៖** $O_2$ ជ្រាបពីថង់ខ្យល់ចូលឈាម; $CO_2$ ជ្រាបពីឈាមចេញថង់ខ្យល់។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ច្រមុះមានរោមនិងស្លេស្មជួយច្រោះធូលី និងកម្តៅ-សំណើមខ្យល់មុនចូលសួត។
- **មធ្យម៖** ខ្យល់ដកចេញមាន $O_2 \\approx 16\\%$ និង $CO_2 \\approx 4\\%$ (ធៀបខ្យល់ចូល $O_2 \\approx 21\\%, CO_2 \\approx 0.04\\%$)។
- **ខ្ពស់៖** ជំងឺហឺត និងផ្សែងបារីបំផ្លាញជញ្ជាំងអាល់វេអូល បន្ថយផ្ទៃស្រូប $O_2$។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាសួតមានសាច់ដុំច្របាច់ខ្លួនឯង! សួតគ្មានសាច់ដុំទេ វារីក-រួមតាម **សន្ទះទ្រូង និងសាច់ដុំចន្លោះឆ្អឹងជំនីរ**។`,
    body_en: `## Respiratory Mechanics
Air travels Nose → Trachea → Bronchi → Alveoli. During inhalation, the diaphragm flattens downward, expanding chest volume and dropping internal air pressure.`,
  },
  {
    id: "les-g8-bio-04",
    grade: 8,
    sort_order: 15,
    title_km: "ប្រព័ន្ធបញ្ចេញចោល តម្រងនោម (Nephron) និងលំនឹងទឹក",
    title_en: "Excretory System, Renal Nephrons & Homeostasis",
    summary_km: "សរីរាង្គបញ្ចេញចោលទាំង ៤, រចនាសម្ព័ន្ធតម្រងនោម ណេប្រុង និងការស្រូបឡើងវិញនូវគ្លុយកូស-ទឹក",
    summary_en: "Excretory organs (kidneys, lungs, skin, liver), nephron filtration, reabsorption, and water-salt homeostasis",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់សរីរាង្គបញ្ចេញកាកសំណល់មេតាប៉ូលីស (តម្រងនោម សួត ស្បែក ថ្លើម)។
- ពណ៌នាជំហានច្រោះឈាម និងស្រូបទឹក-គ្លុយកូសឡើងវិញក្នុង **ណេប្រុង (Nephron)**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **សរីរាង្គបញ្ចេញចោល៖** សួតបញ្ចេញ $CO_2$; ស្បែកបញ្ចេញញើស (ទឹក-អំបិល); ថ្លើមបំប្លែងអាម៉ូញាក់ពុលជា **អ៊ុយរ៉េ (Urea)**; តម្រងនោមច្រោះអ៊ុយរ៉េជាទឹកនោម។
2. **ផ្លូវទឹកនោម៖** $\\text{តម្រងនោម (Kidneys)} \\to \\text{បំពង់នោម (Ureters)} \\to \\text{ប្លោកនោម (Bladder)} \\to \\text{បង្ហួរនោម (Urethra)}$។
3. **មុខងារណេប្រុង (លំដាប់ ២ ជំហានសំខាន់)៖**
   - **ច្រោះ (Filtration)៖** កោសិកាឈាមក្រហមនិងប្រូតេអ៊ីនធំៗនៅសល់ក្នុងឈាម, ទឹក-អំបិល-គ្លុយកូស-អ៊ុយរ៉េឆ្លងកាត់។
   - **ស្រូបឡើងវិញ (Reabsorption)៖** គ្លុយកូស $100\\%$ និងទឹកភាគច្រើនស្រូបចូលឈាមវិញ; អ៊ុយរ៉េបន្តចេញជាទឹកនោម!

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ទឹកនោមមនុស្សមានសុខភាពល្អគ្មានកោសិកាឈាមក្រហម និងគ្មានគ្លុយកូសទេ។
- **មធ្យម៖** ថ្ងៃក្តៅបែកញើសច្រើន តម្រងនោមស្រូបទឹកទុកច្រើន ⇒ ទឹកនោមខាប់មានពណ៌លឿងដិតនិងបរិមាណតិច។
- **ខ្ពស់៖** វត្តមានស្ករគ្លុយកូសក្នុងទឹកនោមជាសញ្ញានៃជំងឺ **ទឹកនោមផ្អែម**។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំការបន្ទោរបង់លាមកជាការបញ្ចេញចោលកោសិកា (Excretion)! លាមកជាកាកសំណល់មិនបានរំលាយ (Egestion), រីឯ Excretion ជាការបញ្ចេញអ៊ុយរ៉េ-$CO_2$ ពីមេតាប៉ូលីសកោសិកា។`,
    body_en: `## Excretory System & Kidneys
Nephrons filter urea, water, and salts from blood, then reabsorb 100% of glucose and needed water to maintain body fluid homeostasis.`,
  },
  {
    id: "les-g8-bio-05",
    grade: 8,
    sort_order: 17,
    title_km: "ការបន្តពូជដោយភេទ និងឥតភេទនៃរុក្ខជាតិ និងសត្វ",
    title_en: "Asexual vs Sexual Reproduction in Plants & Animals",
    summary_km: "ការបំបែកខ្លួន បណ្តុះខ្នែង-ផ្សាំ-ស្តុលុង ភាពដូចមេបា vs ការបង្កកំណើតបង្កើតស៊ីហ្គោត 2n មានភាពចម្រុះពូជ",
    summary_en: "Binary fission, budding, vegetative propagation vs gamete fertilization (n + n → 2n zygote) and genetic diversity",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ប្រៀបធៀបលក្ខណៈ ខុសគ្នានិងគុណសម្បត្តិនៃការបន្តពូជ **ឥតភេទ (Asexual)** និង **ដោយភេទ (Sexual)**។
- ស្គាល់វិធីបន្តពូជលូតលាស់ក្នុងកសិកម្មខ្មែរ (ដាក់មែក សាកមែក ផ្សាំមែក បណ្តុះមើម)។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ការបន្តពូជឥតភេទ៖** មេបាតែ **១**, គ្មានមេជីវិត-គ្មានការបង្កកំណើត ⇒ កូន **ដូចមេបា 100% (Clones)** ៖ ការពុះចែកខ្លួន (បាក់តេរី-អាមីប), បណ្តុះខ្នែង (ផ្សិតដំបែ-អ៊ីដ្រា), បន្តពូជលូតលាស់ (មើមដំឡូង-ស្តុលុងត្រកួន-ផ្សាំស្វាយ)។
2. **ការបន្តពូជដោយភេទ៖** ត្រូវការមេជីវិតឈ្មោល ($n$) + មេជីវិតញី ($n$) → **ស៊ីហ្គោត ($2n$)**។ កូនមានលក្ខណៈហ្សែនចម្រុះពីមេបាទាំងពីរ ជួយ **សម្របខ្លួននឹងបរិស្ថានប្រែប្រួល**។
3. **ការបង្កកំណើតក្រៅ vs ក្នុង៖** ត្រី-កង្កែបបង្កកំណើតក្រៅក្នុងទឹក; ល្មូន-បក្សី-ថនិកសត្វបង្កកំណើតក្នុងខ្លួន។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ដាំដំឡូងមីដោយកាត់ដើម (Cuttings) ជាការបន្តពូជឥតភេទ ដើម្បីរក្សាពូជល្អដូចដើមមេ។
- **មធ្យម៖** ផ្សាំមែកស្វាយកែវរមៀតជួយឱ្យឆាប់ផ្លែ និងបានរសជាតិដូចដើមមេដដែល។
- **ខ្ពស់៖** ដំណាំក្លូនទាំងស្រុងងាយរងគ្រោះបើមានជំងឺថ្មីរាលដាល ព្រោះគ្មានភាពចម្រុះពូជដូចការបន្តពូជដោយភេទ។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថារុក្ខជាតិមានតែការបន្តពូជឥតភេទ! រុក្ខជាតិមានផ្កាសុទ្ធតែបន្តពូជ **ដោយភេទ** តាមរយៈលំអងផ្កានិងអូវុល!`,
    body_en: `## Asexual vs Sexual Reproduction
Asexual propagation (cuttings, budding, fission) yields clones from 1 parent. Sexual reproduction fuses haploid gametes (n + n → 2n) for genetic diversity.`,
  },

  // ============================================================================
  // GRADE 8 — EARTH SCIENCE (ផែនដីវិទ្យា ថ្នាក់ទី ៨)
  // ============================================================================
  {
    id: "les-g8-earth-01",
    grade: 8,
    sort_order: 1,
    title_km: "ផ្លាកតិចតូនិច ចលនាទ្វីប និងព្រំដែនទាំង ៣",
    title_en: "Plate Tectonics, Continental Drift & Boundaries",
    summary_km: "ភស្តុតាងទ្រឹស្តីផង់ស៊ា Alfred Wegener ចរន្តវិលវល់កម្តៅក្នុងម៉ង់តូ និងព្រំដែនបន្ទះបែក បុកគ្នា កកិតគ្នា",
    summary_en: "Wegener's Pangaea evidence, mantle thermal convection driving lithospheric plates, and divergent, convergent & transform boundaries",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់ភស្តុតាងនៃការរសាត់ទ្វីបចេញពីមហាទ្វីបបុរាណ **ផង់ស៊ា (Pangaea)** របស់លោក Alfred Wegener។
- វិភាគលទ្ធផលភូមិសាស្ត្រនៅតាមព្រំដែនផ្លាកតិចតូនិចទាំង ៣ ប្រភេទ។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ភស្តុតាងទ្រឹស្តីរសាត់ទ្វីប (ប្រមាណ ២៥០ លានឆ្នាំមុន)៖** ឆ្នេរសមុទ្រអាមេរិកខាងត្បូង-អាហ្វ្រិកផ្គុំគ្នាដូចរូបផ្គុំ ហ្វូស៊ីលសត្វល្មូន *Mesosaurus* ដូចគ្នាឆ្លងមហាសមុទ្រ និងខ្សែសិលាបន្តគ្នា។
2. **ម៉ាស៊ីនរំកិលផ្លាក៖** **ចរន្តវិលវល់កម្តៅ (Mantle Convection)** ក្នុងស្រទាប់អាវផែនដីរុញបន្ទះសំបក (Lithosphere) រំកិល $1\\text{–}10\\text{ cm/ឆ្នាំ}$ (លឿនប្រហែលក្រចកដៃដុះ)។
3. **ព្រំដែនទាំង ៣៖**
   - **រំកិលចេញពីគ្នា (Divergent $\\leftarrow \\rightarrow$)៖** ម៉ាក់ម៉ាឡើងបង្កើតសំបកមហាសមុទ្រថ្មី និងជួរភ្នំកណ្តាលមហាសមុទ្រ (Mid-Ocean Ridge)។
   - **រំកិលបុកគ្នា (Convergent $\\rightarrow \\leftarrow$)៖**
     - សំបកមហាសមុទ្រក្រាស់មុជក្រោមទ្វីប (**Subduction**) → ជ្រោះជ្រៅ និងភ្នំភ្លើង។
     - ទ្វីបបុកទ្វីប → រុញលើកជា **ជួរភ្នំហិម៉ាឡៃ**។
   - **រអិលកកិតគ្នា (Transform $\\uparrow\\downarrow$)៖** គ្មានភ្នំភ្លើងខ្លាំង តែបង្ករញ្ជួយដីរាក់ខ្លាំង (ឧ. ស្នាមប្រេះ San Andreas)។

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** សំបកមហាសមុទ្រធ្វើពីថ្មបាហ្សាល់ (Basalt, $\\rho \\approx 3.0\\text{ g/cm}^3$) ធ្ងន់ជាងសំបកទ្វីបថ្មក្រានីត (Granite, $\\rho \\approx 2.7\\text{ g/cm}^3$) ទើបមុជចុះក្រោមពេលបុកគ្នា។
- **មធ្យម៖** បើបន្ទះសំបក ២ រំកិលចេញពីគ្នា $4\\text{ cm/ឆ្នាំ}$, រយៈពេល $1\\,000\\,000\\text{ ឆ្នាំ}$ ចន្លោះសមុទ្រកើនបាន $40\\,000\\text{ m} = 40\\text{ km}$។
- **ខ្ពស់៖** ភ្នំអេវឺរេស្តកំពុងខ្ពស់ឡើងបន្តិចម្តងៗរៀងរាល់ឆ្នាំ ព្រោះផ្លាកឥណ្ឌានៅតែបុករុញផ្លាកអឺរ៉ាស៊ីជាបន្តបន្ទាប់។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាព្រំដែនបង្កើតទ្វីបមុជក្រោមគ្នាគ្រប់កន្លែង! នៅពេលទ្វីបបុកទ្វីប ដង់ស៊ីតេទាបទាំងពីរធ្វើឱ្យថ្មពត់ឡើងលើជាជួរភ្នំខ្ពស់ មិនមុជចុះជ្រោះសមុទ្រទេ។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
កម្ពុជាស្ថិតនៅកណ្តាលផ្លាកស៊ុនដា-អឺរ៉ាស៊ី ឆ្ងាយពីព្រំដែនផ្លាកសកម្ម ទើបកម្ពុជាមានសុវត្ថិភាពខ្ពស់ពីភ្នំភ្លើងសកម្ម និងរញ្ជួយដីធំៗ បើធៀបនឹងឥណ្ឌូណេស៊ី ឬជប៉ុន។`,
    body_en: `## Plate Tectonics & Continental Drift
Mantle convection moves lithospheric plates (1–10 cm/yr) along divergent rifts, convergent subduction/mountain zones, and transform faults.`,
  },
  {
    id: "les-g8-earth-02",
    grade: 8,
    sort_order: 2,
    title_km: "បន្ទុះភ្នំភ្លើង រលករញ្ជួយដី P-S និងមាត្រដ្ឋានរិចទ័រ",
    title_en: "Volcanoes, Seismic Waves & Richter Magnitude",
    summary_km: "ហ្វូយេ អេពីសង់ រលក P-S-Surface កំណត់ចម្ងាយរញ្ជួយដីពី Δt មាត្រដ្ឋានរិចទ័រ និងខ្សែក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក",
    summary_en: "Magma vs lava, Focus vs Epicenter, P/S wave arrival lag time, Richter energy scaling (~31.6× per step), and Pacific Ring of Fire",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែក **ហ្វូយេ (Focus)** និង **អេពីសង់ (Epicenter)** និងប្រភេទរលករញ្ជួយដី P, S, Surface។
- គណនាការកើនថាមពលលើ **មាត្រដ្ឋានរិចទ័រ (Richter Scale)** និងការប្រមាណចម្ងាយពី $\\Delta t = t_S - t_P$។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ភ្នំភ្លើង៖** **ម៉ាក់ម៉ា (Magma)** ជាថ្មរលាយក្រោមដី; ពេលហូរផ្ទុះដល់ផ្ទៃដីហៅថា **ឡាវ៉ា (Lava)**។ ភ្នំភ្លើងនិងរញ្ជួយដី ៧៥% នៅលើ **ខ្សែក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក (Ring of Fire)**។
2. **ទីតាំងរញ្ជួយដី៖**
   - **ហ្វូយេ (Focus/Hypocenter)៖** ចំណុចបំបែកថ្មនៅជម្រៅក្រោមដី។
   - **អេពីសង់ (Epicenter)៖** ចំណុចលើផ្ទៃដីចំពីលើហ្វូយេ (ខូចខាតខ្លាំងបំផុត)។
3. **រលករញ្ជួយដី ៣ ប្រភេទ៖**
   - **រលក P (Primary, $6\\text{–}8\\text{ km/s}$)៖** លឿនបំផុត បណ្ដោយ (Longitudinal) ឆ្លងកាត់ **រឹង + រាវ**។
   - **រលក S (Secondary, $3.5\\text{–}4.5\\text{ km/s}$)៖** ទទឹង (Transverse) ឆ្លងកាត់ **តែវត្ថុរឹង** (ទើបវិទ្យាសាស្ត្រដឹងថាស្នូលក្រៅផែនដីជារាវ!)។
   - **រលកផ្ទៃ (Surface/L-waves)៖** យឺតបំផុត តែបង្កការដួលរលំអគារខ្លាំងបំផុត។
4. **មាត្រដ្ឋានរិចទ័រ (Logarithmic)៖** កើន $1.0$ កម្រិត ⇒ អំព្លីទុយរលក $\\times 10$, ថាមពលបញ្ចេញ **$\\times 31.6$ (ប្រហែល $32$ ដង)**! កើន $2.0$ កម្រិត ⇒ ថាមពល $\\times 31.6^2 \\approx 1\\,000$ ដង!

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ស្ថានីយវាស់រលករញ្ជួយ (Seismograph) ចាប់បានរលក P មុនគេជានិច្ច ព្រោះ $v_P > v_S$។
- **មធ្យម៖** រញ្ជួយដីកម្រិត $6.0$ បញ្ចេញថាមពលធំជាងកម្រិត $4.0$ ប្រហែល $1\\,000$ ដង ($100$ ដងជាអំព្លីទុយ)។
- **ខ្ពស់៖** ត្រូវការស្ថានីយយ៉ាងតិច **៣ កន្លែង (Triangulation)** ដើម្បីគូសរង្វង់ប្រសព្វរកទីតាំងអេពីសង់ពិត។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំថាថាមពលរិចទ័រកើន $1.0$ គឺកើនតែ $10$ ដង! $10$ ដងគ្រាន់តែជាកម្ពស់រលកលើក្រដាស Seismogram ប៉ុណ្ណោះ រីឯ **ថាមពលកើនប្រហែល $31.6$ ដង**។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
រលក P ដែលមកដល់មុនរលក S ពីរបីវិនាទី អនុញ្ញាតឱ្យប្រព័ន្ធប្រកាសអាសន្នរថភ្លើងល្បឿនលឿន និងរោងចក្រនុយក្លេអ៊ែរហ្វ្រាំងឈប់មុនរលកបំផ្លាញមកដល់។`,
    body_en: `## Seismology & Volcanoes
P-waves travel through solids and liquids fastest; S-waves only through solids. Each +1.0 Richter unit multiplies amplitude by 10 and energy by ~31.6×.`,
  },
  {
    id: "les-g8-earth-03",
    grade: 8,
    sort_order: 7,
    title_km: "ការសឹករិចរិល ដំណឹកនាំ និងដីល្បាប់ទន្លេមេគង្គ",
    title_en: "Weathering, Erosion & Mekong Alluvial Deposition",
    summary_km: "ការបំបែកថ្មដោយរូបវិទ្យា-គីមី រូងភ្នំថ្មកំបោរកំពត-បាត់ដំបង ដំណឹកនាំទឹក-ខ្យល់ និងកំណកដីល្បាប់កម្ពុជា",
    summary_en: "Mechanical freeze-thaw & exfoliation vs chemical acid-karst dissolution, fluvial erosion, and Mekong River nutrient-rich alluvial plains",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែកលំនាំទាំង ៣ ជាលំដាប់៖ **ការសឹករិចរិលនៅនឹងកន្លែង (Weathering)** → **ដំណឹកនាំ (Erosion)** → **កំណកល្បាប់ (Deposition)**។
- ពន្យល់ការកកើតរូងភ្នំថ្មកំបោរ និងដីល្បាប់មានជីវជាតិតាមដងទន្លេមេគង្គ-ទន្លេសាប។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ការបំបែកដោយរូបវិទ្យា (Mechanical Weathering)៖** បំបែកថ្មជាបំណែកតូចៗ **ដោយគ្មានការប្រែប្រួលធាតុគីមី** ៖ ទឹកកករីកមាឌ ($+9\\%$) ក្នុងប្រហោងថ្ម (Frost wedging), កំដៅថ្ងៃក្តៅ-យប់ត្រជាក់ (Exfoliation), ឫសឈើចាក់បំបែកថ្ម។
2. **ការបំបែកដោយគីមី (Chemical Weathering)៖** ផ្លាស់ប្តូរសមាសធាតុរ៉ែ ៖
   - ទឹកភ្លៀងលាយ $CO_2$ បង្កើត **អាស៊ីតកាបូនិកខ្សោយ ($H_2CO_3$)** រំលាយថ្មកំបោរ ($CaCO_3$) បង្កើត **រូងភ្នំការ្ស្ត (Karst caves)** នៅភ្នំសំបួរ-កំពត និងភ្នំសំពៅ-បាត់ដំបង។
   - អុកស៊ីតកម្ម (Oxidation) ធ្វើឱ្យរ៉ែដែកច្រែះឡើងពណ៌ក្រហម-ត្នោត (ដីក្រហមនៅកំពង់ចាម-រតនគិរី)។
3. **ដំណឹកនាំ & កំណកដីល្បាប់៖** ទឹកហូរលឿនហូរច្រោះ (Erosion) កម្ទេចថ្ម; ពេលដល់វាលទំនាបទឹកហូរយឺត ចុះបន្ទុកជា **ដីល្បាប់ (Alluvium)** ជីវជាតិខ្ពស់។

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ដើមពោធិ៍ដុះឫសលើកំពូលថ្មបុរាណបំបែកថ្មជា២ គឺជា **ការសឹករិចរិលរូបវិទ្យា (ជីវៈ-រូប)**។
- **មធ្យម៖** ក្លែងចំណុះថ្មបំបែកតូចៗមាន **ផ្ទៃប៉ះធំជាងមុន** ធ្វើឱ្យការរលាយគីមីប្រព្រឹត្តទៅកាន់តែលឿន។
- **ខ្ពស់៖** ទឹកជំនន់ទន្លេមេគង្គនាំដីល្បាប់ប្រចាំឆ្នាំប្រមាណ $100\\text{–}160\\text{ លានតោន}$ ជួយទ្រទ្រង់វាលស្រែកម្ពុជានិងត្រីបឹងទន្លេសាប។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំ **Weathering** (ការបំបែកថ្មនៅនឹងកន្លែង) ជាមួយ **Erosion** (ការដឹកជញ្ជូនកម្ទេចថ្មផ្លាស់ទីទៅកន្លែងថ្មីដោយទឹក ខ្យល់ ទំនាញ)។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ការដាំស្មៅវេទីវែ (Vetiver grass) និងព្រៃកោងកាងតាមមាត់ទន្លេនិងឆ្នេរសមុទ្រកម្ពុជាជួយចាប់ដីការពារការបាក់ច្រាំងទន្លេ (Erosion Control)។`,
    body_en: `## Weathering, Erosion & Deposition
Mechanical weathering splits rock physically; carbonic acid dissolves limestone into Kampot karst caves. Slowing Mekong floodwaters deposit fertile alluvium.`,
  },
  {
    id: "les-g8-earth-04",
    grade: 8,
    sort_order: 13,
    title_km: "មហាសមុទ្រ កំហាប់អំបិល និងជំនោរទឹកសមុទ្រ",
    title_en: "Oceanography, Salinity & Spring/Neap Tides",
    summary_km: "អាងបាតសមុទ្រ កំហាប់អំបិល ៣៥‰ ទំនាញព្រះចន្ទ-ព្រះអាទិត្យ ជំនោរជោរខ្លាំង (Spring Tide) និងជំនោរទាប (Neap Tide)",
    summary_en: "Ocean basin profile, 35 ppt sea salinity, twice-daily lunar tidal bulges, and Spring vs Neap tidal alignments",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់សមាសភាពទឹកសមុទ្រ ($35\\text{ ‰}$) និងទម្រង់បាតមហាសមុទ្រ (ធ្នើរទ្វីប ជម្រាលទ្វីប ជ្រោះសមុទ្រ)។
- ពន្យល់យន្តការ **ជំនោរជោរ (Spring Tide)** និង **ជំនោរនាចខ្សោយ (Neap Tide)** ដោយទីតាំងព្រះចន្ទ-ផែនដី-ព្រះអាទិត្យ។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **កំហាប់អំបិល (Salinity)៖** ទឹកសមុទ្រគ្របដណ្តប់ $71\\%$ នៃផ្ទៃផែនដី មានអំបិលមធ្យម **$35\\text{ ppt}$ ($35\\text{ g/L}$ ឬ $3.5\\%$)** ដែល $85\\%$ ជា **សូដ្យូមក្លរួ ($NaCl$)**។ ទឹករំហួតខ្លាំងនៅតំបន់ក្តៅធ្វើឱ្យកំហាប់អំបិលឡើងខ្ពស់; នៅមាត់ទន្លេធំ (ដូចដីសណ្តមេគង្គ) កំហាប់អំបិលថយចុះ។
2. **ជំនោរទឹកសមុទ្រ (Tides)៖** បង្កដោយ **កម្លាំងទំនាញព្រះចន្ទ** (ឥទ្ធិពលធំជាងព្រះអាទិត្យ ២ ដងព្រោះជិតផែនដី) បង្កើតពំនូកទឹក ២ ម្ខាងៗផែនដី ⇒ ក្នុង $24\\text{ h }50\\text{ min}$ មានទឹកឡើង **២ ដង** និងស្រក **២ ដង**។
3. **ជំនោរ ២ ប្រភេទ៖**
   - **Spring Tide (ជោរខ្លាំងបំផុត)៖** ថ្ងៃ **ពេញបូណ៌មី (Full Moon)** និង **ដាច់ខែ (New Moon)** ដែល ព្រះអាទិត្យ-ផែនដី-ព្រះចន្ទ រៀប **ត្រង់ជួរ ($180^\\circ$)**!
   - **Neap Tide (ប្រែប្រួលតិចបំផុត)៖** ថ្ងៃ **៨ កើត / ៨ រោច (Quarter Moons)** ពេលបង្កើតមុំ **កែង $90^\\circ$**។

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ទឹកសមុទ្រ $2\\text{ L}$ (កំហាប់ $35\\text{ g/L}$) មានអំបិលរលាយ $70\\text{ g}$។
- **មធ្យម៖** ថ្ងៃព្រះចន្ទពេញបូណ៌មី កំពង់ផែក្រុងព្រះសីហនុមានគម្លាតទឹកឡើង-ស្រកធំជាងថ្ងៃ ៨ កើត។
- **ខ្ពស់៖** ជ្រោះម៉ារីយ៉ាណា (Mariana Trench, $11\\text{ km}$) ជ្រៅជាងកម្ពស់ភ្នំអេវឺរេស្ត ($8.85\\text{ km}$)។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថា "Spring Tide" កើតតែរដូវផ្ការីក (Spring)! ពាក្យ "Spring" មានន័យថា "ហក់ឡើងខ្លាំង" កើតឡើង **២ ដងក្នុង ១ ខែចន្ទគតិ** (ពេញបូណ៌មី និង ១ កើត/ដាច់ខែ)។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
អ្នកនេសាទនៅកោះកុង-កំពត-ព្រះសីហនុ និងកសិករស្រែអំបិលកំពតប្រើប្រតិទិនចន្ទគតិដើម្បីដឹងថ្ងៃទឹកជោរ Spring Tide នាំទឹកប្រៃចូលវាលអំបិល។`,
    body_en: `## Oceans & Tides
Average seawater salinity is 35 ppt. Spring tides occur at Full and New Moon alignments (180°), while Neap tides occur at Quarter Moons (90°).`,
  },
  {
    id: "les-g8-earth-05",
    grade: 8,
    sort_order: 17,
    title_km: "ឥទ្ធិពលផ្ទះកញ្ចក់ កាបូន និងការប្រែប្រួលអាកាសធាតុ",
    title_en: "Greenhouse Effect, Carbon Cycle & Climate Change",
    summary_km: "តុល្យភាពកាំរស្មី UV និង IR ឧស្ម័ន CO₂-CH₄ ឥទ្ធិពលផ្ទះកញ្ចក់ធម្មជាតិ vs មនុស្ស និងផលប៉ះពាល់នៅកម្ពុជា",
    summary_en: "Incoming shortwave solar radiation vs outgoing infrared trapping by CO2, CH4 & H2O; global warming risks to Cambodian monsoons & Mekong",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់យន្តការរូបវិទ្យានៃ **ឥទ្ធិពលផ្ទះកញ្ចក់ (Greenhouse Effect)** ដោយបែងចែកកាំរស្មីពន្លឺចូល និងកាំរស្មីអាំងហ្វ្រារ៉េដចេញ។
- វិភាគភាពខុសគ្នារវាង **ឥទ្ធិពលផ្ទះកញ្ចក់ធម្មជាតិ** និង **កម្តៅសកលដោយសារមនុស្ស**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **តុល្យភាពកម្តៅ៖** ពន្លឺរលកខ្លីព្រះអាទិត្យឆ្លងចូលបរិយាកាសកម្តៅផែនដី → ផែនដីបញ្ចេញ **កាំរស្មីអាំងហ្វ្រារ៉េដ (Infrared, រលកវែង)** ឡើងវិញ → ឧស្ម័នផ្ទះកញ្ចក់ ($H_2O, CO_2, CH_4, N_2O$) ស្រូបនិងរក្សាកម្តៅទុកឱ្យផែនដីមធ្យម **$+15^\\circ\\text{C}$** (បើគ្មានវា ផែនដីកកត្រជាក់ដល់ **$-18^\\circ\\text{C}$**!)។
2. **ឧស្ម័នសំខាន់ៗ៖**
   - **$CO_2$ (កាបូនឌីអុកស៊ីត)៖** ពីការដុតប្រេង-ធ្យូងថ្ម និងការកាប់ព្រៃឈើ។
   - **$CH_4$ (មេតាន)៖** ពីវាលស្រែលិចទឹក សត្វគោពពែ និងសម្រាមរលួយ (ទប់កម្តៅខ្លាំងជាង $CO_2$ ប្រមាណ $28$ ដងក្នុង ១០០ ឆ្នាំ)។
3. **ផលវិបាកសកល និងកម្ពុជា៖** ទឹកកកប៉ូលរលាយ → កម្ពស់ទឹកសមុទ្រឡើង (គំរាមដីសណ្តទន្លេមេគង្គ), រដូវប្រាំងអូសបន្លាយក្តៅហួតហែង ឬភ្លៀងធ្លាក់ជន់លិចភ្លាមៗ។

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ដាំដើមឈើ ១ ដើមស្រូប $CO_2$ តាមរស្មីសំយោគ បន្ថយឧស្ម័នផ្ទះកញ្ចក់ក្នុងបរិយាកាស។
- **មធ្យម៖** កំហាប់ $CO_2$ បរិយាកាសកើនពី $\\sim 280\\text{ ppm}$ មុនយុគឧស្សាហកម្ម ដល់ $> 420\\text{ ppm}$ បច្ចុប្បន្ន (កើន $> 50\\%$)។
- **ខ្ពស់៖** ការសម្របខ្លួនរបស់កសិករខ្មែរ៖ ប្រើពូជស្រូវធន់នឹងភាពរាំងស្ងួត និងគ្រប់គ្រងទឹកវាលស្រែស្រោច-សម្រក (AWD) ដើម្បីកាត់បន្ថយឧស្ម័នមេតាន $CH_4$។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំ **ឥទ្ធិពលផ្ទះកញ្ចក់** (កើតក្នុងត្រូស្ពែរ ដោយសារ $CO_2/CH_4$ ទប់អាំងហ្វ្រារ៉េដ) ជាមួយ **ការធ្លុះស្រទាប់អូហ្សូន** (កើតក្នុងស្ត្រាតូស្ពែរ ដោយសារ CFCs អនុញ្ញាតឱ្យកាំរស្មី UV ចូល)! ទាំងពីរនេះជាបញ្ហាបរិស្ថានខុសគ្នា។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
កម្ពុជាបានប្តេជ្ញាឆ្ពោះទៅរកអព្យាក្រឹតភាពកាបូនត្រឹមឆ្នាំ ២០៥០ តាមរយៈការពង្រីកថាមពលពន្លឺព្រះអាទិត្យ វារីអគ្គិសនី និងការពារព្រៃឡង់-ភ្នំក្រវាញ។`,
    body_en: `## Greenhouse Effect & Climate Change
Greenhouse gases (H2O, CO2, CH4) keep Earth habitable (+15°C instead of -18°C), but fossil fuel CO2 above 420 ppm drives global warming.`,
  },

  // ============================================================================
  // GRADE 8 SCIENCE — MOEYS OFFICIAL CHAPTER COMPLETIONS (100% ORIGINAL)
  // ============================================================================

  {
    id: "les-g8-phys-06",
    grade: 8,
    sort_order: 6,
    title_km: "ល្បឿន វ៉ិចទ័រល្បឿន ល្បឿនខណៈ និងសំទុះ",
    title_en: "Speed, Velocity Vectors, Instantaneous Speed & Acceleration",
    summary_km: "ចលនាត្រង់ស្មើ $v = d/t$ ខ្នាត m/s និង km/h វ៉ិចទ័រល្បឿន និងសំទុះ $a = (v - v_0)/t$",
    summary_en: "Uniform rectilinear motion v = d/t, m/s to km/h conversion, velocity vectors, and acceleration a = Δv/t",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-06" },
    body_km: `## ១. ល្បឿន និងវ៉ិចទ័រល្បឿន
- **ល្បឿនមធ្យម ៖** $v = \\frac{d}{t}$ ($1\\text{ m/s} = 3.6\\text{ km/h}$)។
- **វ៉ិចទ័រល្បឿន $\\vec{v}$ ៖** បង្ហាញពីទំហំ ទិស និងទិសដៅនៃចលនា។

## ២. សំទុះ (Acceleration) (ScienceKH Original)
$$a = \\frac{v - v_0}{t} \\quad (\\text{m/s}^2)$$
- $a > 0$ ៖ ចលនាស្ទុះ; $a < 0$ ៖ ចលនាយឺត; $a = 0$ ៖ ចលនាត្រង់ស្មើ។
- **ឧទាហរណ៍ ៖** ម៉ូតូបង្កើនល្បឿនពី $0$ ដល់ $15\\text{ m/s}$ ក្នុង $5\\text{ s}$ $\\implies a = \\frac{15 - 0}{5} = 3\\text{ m/s}^2$។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — រូបវិទ្យា ជំពូក ១ ៖ 1–2. ល្បឿន និងសំទុះ (ទំព័រ 2–17)។`,
    body_en: `## 1. Speed & Velocity
$v = \\frac{d}{t}$ ($1\\text{ m/s} = 3.6\\text{ km/h}$). Velocity is a vector with magnitude and direction.

## 2. Acceleration (ScienceKH Original)
$a = \\frac{v - v_0}{t}$ in $\\text{m/s}^2$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Physics Chapter 1, Lessons 1–2 (pp. 2–17).`,
  },

  {
    id: "les-g8-phys-07",
    grade: 8,
    sort_order: 7,
    title_km: "ទន្លាក់សេរី (Free Fall)",
    title_en: "Free Fall & Gravitational Acceleration (g ≈ 9.8 m/s²)",
    summary_km: "ចលនាធ្លាក់ក្រោមទំនាញផែនដី សំទុះទំនាញ $g \\approx 9.8\\text{ m/s}^2$ រូបមន្ត $v = gt$ និង $h = \\frac{1}{2}gt^2$",
    summary_en: "Free fall in vacuum, gravitational acceleration g ≈ 9.8 m/s², velocity v = gt, and drop height h = ½gt²",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-07" },
    body_km: `## ១. ទន្លាក់សេរី
**ទន្លាក់សេរី** គឺជាចលនាធ្លាក់របស់អង្គធាតុក្រោមឥទ្ធិពលតែមួយគត់នៃទំនាញផែនដី ($g \\approx 9.8\\text{ m/s}^2 \\approx 10\\text{ m/s}^2$) ៖
$$v = g \\cdot t \\qquad h = \\frac{1}{2} g t^2$$

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
ដុំថ្មធ្លាក់សេរីពីកម្ពស់ $h$ រយៈពេល $t = 3\\text{ s}$ ($g = 10\\text{ m/s}^2$) ៖
- ល្បឿនពេលដល់ដី ៖ $v = 10 \\times 3 = 30\\text{ m/s}$។
- កម្ពស់ធ្លាក់ ៖ $h = \\frac{1}{2}(10)(3^2) = 45\\text{ m}$។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — រូបវិទ្យា ជំពូក ១ ៖ 3. ទន្លាក់សេរី (ទំព័រ 18–25)។`,
    body_en: `## 1. Free Fall Equations
Under gravity alone ($g \\approx 9.8\\text{ m/s}^2$): $v = gt$ and $h = \\frac{1}{2}gt^2$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Physics Chapter 1, Lesson 3 (pp. 18–25).`,
  },

  {
    id: "les-g8-phys-08",
    grade: 8,
    sort_order: 8,
    title_km: "កម្លាំង កម្លាំងកកិត និងច្បាប់ញូតុនទាំង ៣",
    title_en: "Forces, Friction & Newton's Three Laws of Motion",
    summary_km: "តំណាងកម្លាំងជាវ៉ិចទ័រ កម្លាំងកកិត និងច្បាប់ញូតុនទី ១ (និចលភាព) ទី ២ (F=ma) និងទី ៣ (អំពើ-ប្រតិកម្ម)",
    summary_en: "Force vectors, sliding/rolling friction, inertia, Newton's 2nd law F = ma, and action-reaction pairs",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-08" },
    body_km: `## ១. កម្លាំង និងកម្លាំងកកិត
- **កម្លាំង ($F$)** គិតជា **ញូតុន ($\\text{N}$)** វាស់ដោយឌីណាម៉ូម៉ែត្រ។
- **កម្លាំងកកិត ៖** ទប់ទល់នឹងចលនារវាងផ្ទៃប៉ះពីរ (មានប្រយោជន៍ពេលដើរ ឬចាប់ហ្វ្រាំង; កាត់បន្ថយដោយប្រេងរំអិល ឬកង់)។

## ២. ច្បាប់ញូតុនទាំង ៣ (ScienceKH Original)
1. **ច្បាប់ទី ១ (និចលភាព) ៖** បើ $\\sum F = 0$ អង្គធាតុនៅស្ងៀម ឬផ្លាស់ទីត្រង់ស្មើ។
2. **ច្បាប់ទី ២ ៖** $F = m \\cdot a$ (សំទុះសមាមាត្រនឹងកម្លាំង និងច្រាសនឹងម៉ាស)។
3. **ច្បាប់ទី ៣ ៖** កម្លាំងអំពើ និងប្រតិកម្មមានទំហំស្មើគ្នា តែទិសដៅផ្ទុយគ្នា ($\\vec{F}_{AB} = -\\vec{F}_{BA}$)។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — រូបវិទ្យា ជំពូក ២ ៖ កម្លាំងនិងចលនា (ទំព័រ 26–49)។`,
    body_en: `## 1. Forces & Friction
Force is measured in Newtons ($\\text{N}$); friction opposes relative surface motion.

## 2. Newton's Laws (ScienceKH Original)
1. Inertia ($\\sum F = 0$), 2. $F = ma$, 3. Action-reaction ($\\vec{F}_{AB} = -\\vec{F}_{BA}$).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Physics Chapter 2 (pp. 26–49).`,
  },

  {
    id: "les-g8-phys-09",
    grade: 8,
    sort_order: 9,
    title_km: "ថាមពល អានុភាពអគ្គិសនី និងបណ្តាញអគ្គិសនីក្នុងគេហដ្ឋាន",
    title_en: "Electrical Energy, Power (P = UI) & Home Wiring Safety",
    summary_km: "អានុភាពអគ្គិសនី P = UI ថាមពល E = P·t (គីឡូវ៉ាត់ម៉ោង kWh) ហ្វុយហ្ស៊ីប និងសុវត្ថិភាពអគ្គិសនី",
    summary_en: "Electrical power P = UI, energy E = Pt in kWh, parallel home wiring, fuses/circuit breakers, and safety",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-09" },
    body_km: `## ១. អានុភាព និងថាមពលអគ្គិសនី
- **អានុភាពអគ្គិសនី ៖** $P = U \\cdot I$ (គិតជា **វ៉ាត់ $\\text{W}$**)។
- **ថាមពលអគ្គិសនី ៖** $E = P \\cdot t = U \\cdot I \\cdot t$ ($1\\text{ kWh} = 3\\,600\\,000\\text{ J}$)។

## ២. បណ្តាញអគ្គិសនីក្នុងគេហដ្ឋាន (ScienceKH Original)
- ឧបករណ៍ក្នុងផ្ទះតភ្ជាប់ **ជាខ្នែង (Parallel)** នៅតង់ស្យុង $220\\text{ V}$ ដើម្បីឱ្យបិទ-បើកដាច់ដោយឡែកពីគ្នា។
- **ហ្វុយហ្ស៊ីប និងឌីសុងទ័រ** ការពារចរន្តលើស និងឆ្លងភ្លើង (Short Circuit)។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — រូបវិទ្យា ជំពូក ៤ ៖ ថាមពលនិងអានុភាពអគ្គិសនី (ទំព័រ 64–75)។`,
    body_en: `## 1. Electrical Power & Energy
$P = UI$ (Watts) and $E = P \\cdot t$ ($1\\text{ kWh} = 3.6\\text{ MJ}$).

## 2. Home Electrical Safety (ScienceKH Original)
Household appliances are wired in parallel at $220\\text{ V}$ and protected by fuses and circuit breakers.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Physics Chapter 4 (pp. 64–75).`,
  },

  {
    id: "les-g8-phys-10",
    grade: 8,
    sort_order: 10,
    title_km: "មេដែក និងដែនម៉ាញេទិច (Magnets & Magnetic Fields)",
    title_en: "Magnets, Magnetic Poles & Magnetic Field Lines",
    summary_km: "ប៉ូលជើង N និងប៉ូលត្បូង S នៃមេដែក ខ្សែដែនម៉ាញេទិច ត្រីវិស័យ និងដែនម៉ាញេទិចផែនដី",
    summary_en: "North and South magnetic poles, magnetic attraction/repulsion, field lines, and Earth's magnetic field",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-10" },
    body_km: `## ១. មេដែក និងប៉ូលមេដែក
- មេដែកនីមួយៗមានប៉ូល ២ ជានិច្ច ៖ **ប៉ូលជើង ($N$)** និង **ប៉ូលត្បូង ($S$)**។
- ប៉ូលដូចគ្នា **រុញច្រានគ្នា**; ប៉ូលផ្ទុយគ្នា **ទាញរកគ្នា**។
- លោហៈដែលមេដែកឆក់ ៖ ដែក នីកែល កូបាល់។

## ២. ដែនម៉ាញេទិច និងត្រីវិស័យ (ScienceKH Original)
- ខ្សែដែនម៉ាញេទិចចេញពីប៉ូល **$N$** ចូលទៅប៉ូល **$S$** នៅខាងក្រៅមេដែក។
- ម្ជុលត្រីវិស័យតម្រង់ទិសជើង-ត្បូងដោយសារ **ដែនម៉ាញេទិចផែនដី**។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — រូបវិទ្យា ជំពូក ៥ ៖ ម៉ាញេទិច (ទំព័រ 76–87)។`,
    body_en: `## 1. Magnetic Poles
Every magnet has North ($N$) and South ($S$) poles; like poles repel and opposite poles attract.

## 2. Magnetic Fields (ScienceKH Original)
Field lines emerge from $N$ and enter $S$; compasses align with Earth's magnetic field.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Physics Chapter 5 (pp. 76–87).`,
  },

  {
    id: "les-g8-phys-11",
    grade: 8,
    sort_order: 11,
    title_km: "សូរ ទំនួលសូរ និងសូរខ្ទរ (Sound & Echo)",
    title_en: "Sound Production, Propagation, Hearing & Echoes",
    summary_km: "រំញ័រជាប្រភពសូរ ល្បឿនសូរក្នុងខ្យល់-ទឹក-ដែក ($340\\text{ m/s}$) ប្រេកង់ Hz និងចំណាំងផ្លាតសូរខ្ទរ",
    summary_en: "Vibrating sources, sound speed across solids/liquids/gases, frequency (Hz) & decibels, and echo distance $d = vt/2$",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-11" },
    body_km: `## ១. ការបង្កើត និងការដំណាលសូរ
- សូរកើតពី **រំញ័រនៃអង្គធាតុ** និងត្រូវការមជ្ឈដ្ឋានរូបដើម្បីដំណាល (មិនអាចឆ្លងកាត់សុញ្ញាកាសបានទេ!)។
- ល្បឿនសូរ ៖ $v_{\\text{រឹង}} > v_{\\text{រាវ}} > v_{\\text{ឧស្ម័ន}}$ (ក្នុងខ្យល់ $v \\approx 340\\text{ m/s}$)។
- ត្រចៀកមនុស្សស្ដាប់ឮប្រេកង់ពី $20\\text{ Hz}$ ដល់ $20\\,000\\text{ Hz}$។

## ២. ចំណាំងផ្លាតនៃសូរ និងសូរខ្ទរ (ScienceKH Original)
ពេលសូរផ្លាតពីជញ្ជាំងនៅចម្ងាយ $d$ ត្រឡប់មកវិញក្នុងរយៈពេល $t$ ៖
$$d = \\frac{v \\cdot t}{2}$$
ឧ. សូរត្រឡប់មកវិញក្នុង $0.4\\text{ s}$ ($v = 340\\text{ m/s}$) $\\implies d = \\frac{340 \\times 0.4}{2} = 68\\text{ m}$។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — រូបវិទ្យា ជំពូក ៦ ៖ សូរ (ទំព័រ 88–102)។`,
    body_en: `## 1. Sound Waves
Sound originates from vibrations and cannot travel through vacuum ($v_{\\text{solid}} > v_{\\text{liquid}} > v_{\\text{gas}}$, $\\sim 340\\text{ m/s}$ in air).

## 2. Echoes (ScienceKH Original)
Distance to a reflecting wall is $d = \\frac{vt}{2}$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Physics Chapter 6 (pp. 88–102).`,
  },

  {
    id: "les-g8-chem-06",
    grade: 8,
    sort_order: 6,
    title_km: "អាតូម ម៉ូលេគុល ធាតុ អង្គធាតុសុទ្ធ និងសមាសធាតុ",
    title_en: "Atoms, Molecules, Elements, Pure Substances & Compounds",
    summary_km: "ភាពខុសគ្នារវាងអាតូម និងម៉ូលេគុល ធាតុគីមី អង្គធាតុសុទ្ធទោល និងសមាសធាតុ",
    summary_en: "Atomic-molecular theory, monoatomic vs polyatomic molecules, chemical elements, and pure elements vs compounds",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-06" },
    body_km: `## ១. អាតូម និងម៉ូលេគុល
- **អាតូម (Atom) ៖** ភាគល្អិតតូចបំផុតនៃធាតុគីមី (ឧ. $\\text{H, O, C, Fe}$)។
- **ម៉ូលេគុល (Molecule) ៖** បណ្តុំអាតូមចាប់ពី $2$ ឡើងទៅភ្ជាប់គ្នា (ឧ. $\\text{O}_2, \\text{H}_2\\text{O}, \\text{CO}_2$)។

## ២. ធាតុ អង្គធាតុសុទ្ធ និងសមាសធាតុ (ScienceKH Original)
- **អង្គធាតុសុទ្ធទោល (Elemental Substance) ៖** ផ្សំពីអាតូមតែមួយប្រភេទ (ឧ. $\\text{O}_2, \\text{Fe}$)។
- **សមាសធាតុ (Compound) ៖** ផ្សំពីអាតូមចាប់ពី ២ ប្រភេទឡើងទៅភ្ជាប់គ្នាតាមសមាមាត្រថេរ (ឧ. $\\text{H}_2\\text{O}, \\text{NaCl}$)។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — គីមីវិទ្យា ជំពូក ១ ៖ 1 & 3 (ទំព័រ 104–107, 116–123)។`,
    body_en: `## 1. Atoms & Molecules
Atoms are the smallest chemical units; molecules are two or more bonded atoms ($\\text{O}_2, \\text{H}_2\\text{O}$).

## 2. Elements vs Compounds (ScienceKH Original)
Elements contain one type of atom; compounds contain two or more chemically bonded elements in fixed ratios.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Chemistry Chapter 1, Lessons 1 & 3 (pp. 104–107, 116–123).`,
  },

  {
    id: "les-g8-chem-07",
    grade: 8,
    sort_order: 7,
    title_km: "ល្បាយ និងវិធីញែកល្បាយ (Mixtures & Separation)",
    title_en: "Mixtures & Separation Techniques: Filtration, Distillation & Decanting",
    summary_km: "ល្បាយស្មើសាច់ និងមិនស្មើសាច់ ការរងថ្លា ការច្រោះ ការរំហួត បំណិត និងការញែកដោយមេដែក",
    summary_en: "Homogeneous vs heterogeneous mixtures, decantation, filtration, evaporation, distillation, and magnetic separation",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-07" },
    body_km: `## ១. ល្បាយស្មើសាច់ និងមិនស្មើសាច់
- **ល្បាយស្មើសាច់ (Homogeneous) ៖** មើលមិនឃើញធាតុផ្សំដោយភ្នែកទទេ (ឧ. ទឹកអំបិល ខ្យល់)។
- **ល្បាយមិនស្មើសាច់ (Heterogeneous) ៖** មើលឃើញធាតុផ្សំដាច់ដោយឡែក (ឧ. ទឹកនិងខ្សាច់ ទឹកនិងប្រេង)។

## ២. វិធីញែកល្បាយសំខាន់ៗ (ScienceKH Original)
- **ការច្រោះ (Filtration) ៖** ញែកអង្គធាតុរឹងមិនរលាយចេញពីរាវ (ខ្សាច់ + ទឹក)។
- **ការរំហួត (Evaporation) ៖** ញែកអំបិលរលាយចេញពីទឹក។
- **បំណិត (Distillation) ៖** ញែកអង្គធាតុរាវមានចំណុចពុះខុសគ្នា (អាល់កុល + ទឹក)។
- **មេដែក ៖** ញែកកម្ទេចដែកចេញពីស្ពាន់ធ័រ ឬខ្សាច់។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — គីមីវិទ្យា ជំពូក ២ ៖ ល្បាយនិងវិធីញែកល្បាយ (ទំព័រ 124–135)។`,
    body_en: `## 1. Mixtures
Homogeneous mixtures are uniform throughout (saltwater); heterogeneous mixtures show distinct phases (sand + water).

## 2. Separation Methods (ScienceKH Original)
Filtration (insoluble solids), evaporation (dissolved salt), distillation (boiling point differences), and magnetic separation.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Chemistry Chapter 2 (pp. 124–135).`,
  },

  {
    id: "les-g8-chem-08",
    grade: 8,
    sort_order: 8,
    title_km: "ទឹក សមាសភាពទឹក និងសូលុយស្យុង",
    title_en: "Water, Electrolysis of Water & Solutions",
    summary_km: "លក្ខណៈរូបនៃទឹក ការវិភាគទឹកដោយចរន្តអគ្គិសនី ($2\\text{H}_2\\text{O} \\rightarrow 2\\text{H}_2 + \\text{O}_2$) សូលុយស្យុងឆ្អែត និងកំហាប់",
    summary_en: "Properties of water, electrolysis composition (2:1 H2:O2), solute/solvent, saturation, and concentration",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-08" },
    body_km: `## ១. ទឹក និងសមាសភាពទឹក ($\\text{H}_2\\text{O}$)
- ទឹកបរិសុទ្ធកកនៅ $0^\\circ\\text{C}$ និងពុះនៅ $100^\\circ\\text{C}$ ($1\\text{ atm}$)។
- **អគ្គិសនីវិភាគទឹក ៖** $2\\text{H}_2\\text{O} \\xrightarrow{\\text{អគ្គិសនី}} 2\\text{H}_2\\uparrow + \\text{O}_2\\uparrow$ (មាឌ $\\text{H}_2$ ស្មើ **២ ដង** នៃមាឌ $\\text{O}_2$)។

## ២. សូលុយស្យុង និងកំហាប់ (ScienceKH Original)
- **សូលុយស្យុង** = ធាតុរលាយ (Solute) + ធាតុរំលាយ (Solvent)។
- **កំហាប់ភាគរយម៉ាស ៖** $C\\% = \\frac{m_{\\text{ធាតុរលាយ}}}{m_{\\text{សូលុយស្យុង}}} \\times 100\\%$។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — គីមីវិទ្យា ជំពូក ៣ ៖ ទឹកនិងសូលុយស្យុង (ទំព័រ 136–152)។`,
    body_en: `## 1. Water & Electrolysis
Electrolysis splits water into hydrogen and oxygen in a $2:1$ volume ratio: $2\\text{H}_2\\text{O} \\rightarrow 2\\text{H}_2 + \\text{O}_2$.

## 2. Solutions & Concentration (ScienceKH Original)
$C\\% = \\frac{m_{\\text{solute}}}{m_{\\text{solution}}} \\times 100\\%$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Chemistry Chapter 3 (pp. 136–152).`,
  },

  {
    id: "les-g8-bio-06",
    grade: 8,
    sort_order: 6,
    title_km: "រុក្ខជាតិ សត្វល្អិត និងវិធីថែរក្សាដំណាំ",
    title_en: "Insects, Plant Diseases & Sustainable Crop Protection",
    summary_km: "សត្វល្អិតមានប្រយោជន៍-បំផ្លាញដំណាំ ជំងឺផ្សិត-វីរុសលើដំណាំ និងការកម្ចាត់សត្វល្អិតបែបជីវសាស្ត្រ (IPM)",
    summary_en: "Beneficial pollinators vs crop pests, plant diseases, and Integrated Pest Management (IPM)",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-06" },
    body_km: `## ១. សត្វល្អិត និងជំងឺរុក្ខជាតិ
- **សត្វល្អិតមានប្រយោជន៍ ៖** ឃ្មុំ (ជួយដំណើរលម្អង), កណ្តូបសេះ និងកន្ទុំរុយ (ស៊ីសត្វល្អិតចង្រៃ)។
- **សត្វល្អិតបំផ្លាញ ៖** ដង្កូវស៊ីស្លឹក មមាចត្នោត (បំផ្លាញស្រូវ) ចៃជញ្ជក់រុក្ខរស។

## ២. វិធីថែរក្សាដំណាំ (ScienceKH Original)
ប្រើ **វិធីសាស្ត្រចម្រុះ (IPM)** ៖ ដាំដំណាំបង្វិល ប្រើសត្វល្អិតមានប្រយោជន៍ស៊ីសត្វល្អិតចង្រៃ និងកាត់បន្ថយថ្នាំពុលគីមីដើម្បីការពារសុខភាពកសិករ និងដី។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ១ ៖ រុក្ខជាតិនិងសត្វល្អិត (ទំព័រ 154–169)។`,
    body_en: `## 1. Beneficial Insects vs Pests
Bees pollinate crops; ladybugs and dragonflies prey on pests like aphids and brown planthoppers.

## 2. Crop Protection (ScienceKH Original)
Integrated Pest Management (IPM) combines crop rotation and biological control to minimize chemical pesticides.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Biology Chapter 1 (pp. 154–169).`,
  },

  {
    id: "les-g8-bio-07",
    grade: 8,
    sort_order: 7,
    title_km: "ស្ថានប្រព័ន្ធតាមមូលដ្ឋាន និងទំនាក់ទំនងអាហារ",
    title_en: "Local Ecosystems & Trophic Food Relationships",
    summary_km: "ស្ថានប្រព័ន្ធព្រៃឈើ-វាលស្រែ-ទឹកសាប អ្នកផលិត អ្នកប្រើប្រាស់ អ្នកបំបែក និងបណ្តាញអាហារ",
    summary_en: "Local rice-field, forest, and freshwater ecosystems; producers, consumers, decomposers, and food webs",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-07" },
    body_km: `## ១. ស្ថានប្រព័ន្ធតាមមូលដ្ឋាន
**ស្ថានប្រព័ន្ធ (Ecosystem)** ផ្សំពីកត្តាមានជីវិត (Biotic) និងកត្តាគ្មានជីវិត (Abiotic) ដូចជា ស្ថានប្រព័ន្ធវាលស្រែ បឹងទន្លេសាប និងព្រៃឈើ។

## ២. ទំនាក់ទំនងអាហារ (ScienceKH Original)
$$\\text{ស្រូវ (អ្នកផលិត)} \\rightarrow \\text{កណ្តូប (អ្នកប្រើប្រាស់ ១)} \\rightarrow \\text{កង្កែប (អ្នកប្រើប្រាស់ ២)} \\rightarrow \\text{ពស់ (អ្នកប្រើប្រាស់ ៣)}$$
- **អ្នកបំបែក (Decomposers) ៖** បាក់តេរី និងផ្សិត បំបែកសាកសពឱ្យក្លាយជាជីជាតិដីវិញ។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ២ ៖ បរិស្ថានធម្មជាតិ (ទំព័រ 170–181)។`,
    body_en: `## 1. Local Ecosystems
An ecosystem links biotic communities with abiotic factors (water, soil, sunlight).

## 2. Food Chains & Webs (ScienceKH Original)
Producers (rice) $\\rightarrow$ Primary consumers (grasshoppers) $\\rightarrow$ Secondary consumers (frogs), recycled by decomposers.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Biology Chapter 2 (pp. 170–181).`,
  },

  {
    id: "les-g8-bio-08",
    grade: 8,
    sort_order: 8,
    title_km: "បន្សាយ និងដំណឹកនាំក្នុងរុក្ខជាតិមានសរសៃនាំ",
    title_en: "Diffusion, Osmosis & Vascular Transport in Plants",
    summary_km: "បាតុភូតបន្សាយ និងអូស្មូស ដំណឹកនាំទឹកតាមស៊ីឡែម ការរំភាយចំហាយទឹក និងដំណឹកនាំស្ករតាមផ្លូអែម",
    summary_en: "Diffusion and osmosis across membranes, xylem water transport, transpiration pull, and phloem translocation",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-08" },
    body_km: `## ១. បន្សាយ និងអូស្មូស
- **បន្សាយ (Diffusion) ៖** ចលនាភាគល្អិតពីកន្លែងកំហាប់ខ្ពស់ $\\rightarrow$ កន្លែងកំហាប់ទាប។
- **អូស្មូស (Osmosis) ៖** បន្សាយម៉ូលេគុលទឹកឆ្លងកាត់ភ្នាសជ្រើសរើស (រោមជញ្ជក់ឫសស្រូបទឹកពីដី)។

## ២. ស៊ីឡែម និងផ្លូអែម (ScienceKH Original)
- **ស៊ីឡែម (Xylem) ៖** ដឹកនាំទឹក និងអំបិលខនិជពីឫស $\\rightarrow$ ស្លឹក។
- **ផ្លូអែម (Phloem) ៖** ដឹកនាំអាហារសំយោគពីស្លឹក $\\rightarrow$ ឫស ផ្លែ និងដើម។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ៣ ៖ ដំណឹកនាំក្នុងរុក្ខជាតិ (ទំព័រ 182–195)។`,
    body_en: `## 1. Diffusion & Osmosis
Particles diffuse down concentration gradients; osmosis moves water across selectively permeable membranes into root hairs.

## 2. Xylem & Phloem (ScienceKH Original)
Xylem transports water/minerals upward; phloem distributes sugars from leaves.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Biology Chapter 3 (pp. 182–195).`,
  },

  {
    id: "les-g8-bio-09",
    grade: 8,
    sort_order: 9,
    title_km: "ដង្ហើមកោសិកា និងការផលិតថាមពល ATP",
    title_en: "Cellular Respiration & Energy Release in Living Cells",
    summary_km: "សមីការដង្ហើមកោសិកាក្នុងមីតូកុងឌ្រី គ្លុយកូស + អុកស៊ីសែន → CO₂ + ទឹក + ថាមពល",
    summary_en: "Aerobic cellular respiration inside mitochondria: glucose + O2 → CO2 + H2O + ATP energy",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-09" },
    body_km: `## ១. ដង្ហើមកោសិកា (Cellular Respiration)
គ្រប់កោសិការស់ (ទាំងសត្វ និងរុក្ខជាតិ) បំបែកគ្លុយកូសដោយប្រើអុកស៊ីសែនក្នុង **មីតូកុងឌ្រី** ដើម្បីផលិតថាមពល ៖
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{ថាមពល (ATP)}$$

## ២. ទំនាក់ទំនងរវាងដង្ហើម និងរបត់ឈាម (ScienceKH Original)
សួតស្រូប $\\text{O}_2$ ចូលឈាម $\\rightarrow$ បេះដូងបូមឈាមនាំ $\\text{O}_2$ និងគ្លុយកូសទៅគ្រប់កោសិកា $\\rightarrow$ កោសិកាបញ្ចេញ $\\text{CO}_2$ ត្រឡប់មកសួតដកដង្ហើមចេញ។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ៤ ៖ 3. ដង្ហើមកោសិកា (ទំព័រ 206–209)។`,
    body_en: `## 1. Cellular Respiration
Living cells oxidize glucose in mitochondria: $\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{ATP}$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Biology Chapter 4, Lesson 3 (pp. 206–209).`,
  },

  {
    id: "les-g8-bio-10",
    grade: 8,
    sort_order: 10,
    title_km: "អាហារ របបអាហារ ថាមពល និងអាហារមានសុវត្ថិភាព",
    title_en: "Nutrition, Balanced Diet, Energy & Food Safety",
    summary_km: "ក្រុមអាហារទាំង ៣ (ថាមពល សាងសង់ ការពារ) តម្រូវការថាមពលតាមវ័យ និងសុវត្ថិភាពចំណីអាហារ",
    summary_en: "Three food groups (energy, body-building, protective), daily caloric needs, and food safety practices",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-10" },
    body_km: `## ១. ក្រុមអាហារទាំង ៣ និងថាមពល
1. **អាហារផ្តល់ថាមពល ៖** គ្លុយស៊ីត (បាយ ដំឡូង) និងលីពីត (ខ្លាញ់ ប្រេង)។
2. **អាហារសាងសង់ ៖** ប្រូតេអ៊ីន (ត្រី សាច់ ស៊ុត សណ្តែក)។
3. **អាហារការពារ ៖** វីតាមីន និងខនិជ (បន្លែ ផ្លែឈើ)។

## ២. អាហារមានសុវត្ថិភាព (ScienceKH Original)
ជ្រើសរើសអាហារស្រស់ស្អាត គ្មានសារធាតុគីមីហាមឃាត់ មិនហួសកាលបរិច្ឆេទ និងចម្អិនឆ្អិនល្អ។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ៥ ៖ ការថែរក្សាសុខភាព (ទំព័រ 220–237)។`,
    body_en: `## 1. Balanced Diet & Energy
Combine energy foods (carbs/fats), body-building proteins, and protective vitamins/minerals.

## 2. Food Safety (ScienceKH Original)
Avoid expired or chemically adulterated foods and follow proper cooking and storage hygiene.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Biology Chapter 5 (pp. 220–237).`,
  },

  {
    id: "les-g8-bio-11",
    grade: 8,
    sort_order: 11,
    title_km: "គ្រឿងញៀន និងឥទ្ធិពលនៃគ្រឿងញៀន",
    title_en: "Drugs, Substance Abuse & Nervous System Impacts",
    summary_km: "ប្រភេទគ្រឿងញៀន ផលវិបាកលើសុខភាពរាងកាយ-ផ្លូវចិត្ត គ្រួសារ-សង្គម និងវិធីជៀសវាង",
    summary_en: "Types of addictive drugs, neurological and social harms of substance abuse, and prevention strategies",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-11" },
    body_km: `## ១. គ្រឿងញៀន និងឥទ្ធិពល
**គ្រឿងញៀន** គឺជាសារធាតុដែលផ្លាស់ប្តូរមុខងារខួរក្បាល បង្កការញៀន និងបំផ្លាញសុខភាព ៖
- **ផលប៉ះពាល់ ៖** បំផ្លាញប្រព័ន្ធប្រសាទ បាត់បង់ការចងចាំ បេះដូង-ថ្លើមខ្សោយ ប៉ះពាល់ការសិក្សា និងសណ្តាប់ធ្នាប់សង្គម។

## ២. ការបង្ការខ្លួន (ScienceKH Original)
- ចេះនិយាយ **ទេ** ចំពោះការអូសទាញ រក្សាទម្លាប់លេងកីឡា និងចូលរួមសកម្មភាពសិក្សាសហគមន៍។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ៦ ៖ គ្រឿងញៀន (ទំព័រ 238–246)។`,
    body_en: `## 1. Drug Harm & Prevention
Addictive drugs impair brain function, memory, and organ health while harming families and communities.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Biology Chapter 6 (pp. 238–246).`,
  },

  {
    id: "les-g8-earth-06",
    grade: 8,
    sort_order: 6,
    title_km: "ទម្រង់ផែនដី និងបរិយាកាសលើផែនដី",
    title_en: "Structure of Earth & Atmospheric Layers",
    summary_km: "សំបកផែនដី អាវ និងស្នូល (ក្នុង-ក្រៅ) ព្រមទាំងស្រទាប់បរិយាកាសទាំង ៥ និងស្រទាប់អូហ្សូន",
    summary_en: "Earth's crust, mantle, and core alongside the five atmospheric layers and protective ozone shield",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-06" },
    body_km: `## ១. ទម្រង់ខាងក្នុងរបស់ផែនដី
1. **សំបកផែនដី (Crust) ៖** ស្រទាប់ក្រៅស្តើងបំផុត ($5 - 70\\text{ km}$)។
2. **អាវផែនដី (Mantle) ៖** ស្រទាប់ថ្មរលាយក្ដៅក្រាស់ជាងគេ ($\sim 2900\\text{ km}$)។
3. **ស្នូល (Core) ៖** ស្នូលក្រៅ (រាវ) និងស្នូលក្នុង (រឹង ផ្សំពីដែក និងនីកែល)។

## ២. បរិយាកាសលើផែនដី (ScienceKH Original)
- **ត្រូប៉ូស្ពែរ** (កើតអាកាសធាតុ) $\\rightarrow$ **ស្ត្រាតូស្ពែរ** (មានអូហ្សូន $\\text{O}_3$ ការពារកាំរស្មី UV) $\\rightarrow$ **មេសូស្ពែរ** $\\rightarrow$ **ទែម៉ូស្ពែរ** $\\rightarrow$ **អ៊ិចសូស្ពែរ**។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — ផែនដីវិទ្យា ជំពូក ១ ៖ ផែនដី (ទំព័រ 247–259)។`,
    body_en: `## 1. Earth's Interior
Crust $\\rightarrow$ Mantle $\\rightarrow$ Outer Liquid Core $\\rightarrow$ Inner Solid Iron-Nickel Core.

## 2. Atmosphere (ScienceKH Original)
Troposphere (weather), Stratosphere (ozone $\\text{O}_3$), Mesosphere, Thermosphere, Exosphere.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Earth Science Chapter 1 (pp. 247–259).`,
  },

  {
    id: "les-g8-earth-07",
    grade: 8,
    sort_order: 7,
    title_km: "រ៉ែ ការប្រើប្រាស់រ៉ែ វដ្តសិលា និងប្រភេទសិលា",
    title_en: "Minerals, Uses, Rock Cycle & Three Rock Types",
    summary_km: "លក្ខណៈរ៉ែ (ភាពរឹង Mohs ពណ៌) ប្រភេទសិលាទាំង ៣ (អាគ្នេយ៍ កំណក កំណែ) និងវដ្តសិលា",
    summary_en: "Mineral properties and economic uses, igneous/sedimentary/metamorphic rocks, and the rock cycle",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-07" },
    body_km: `## ១. រ៉ែ និងការប្រើប្រាស់
**រ៉ែ (Minerals)** ជាសារធាតុរឹងធម្មជាតិអសរីរាង្គមានទម្រង់គ្រីស្តាល់ (ឧ. ក្វាត ហ្វែលស្ប៉ាត មាស ត្បូងកណ្តៀងប៉ៃលិន)។

## ២. ប្រភេទសិលាទាំង ៣ និងវដ្តសិលា (ScienceKH Original)
1. **សិលាអាគ្នេយ៍ (Igneous) ៖** កើតពីម៉ាក់ម៉ាឬឡាវ៉ាត្រជាក់កក (ឧ. ក្រានីត បាសាល់)។
2. **សិលាកំណក (Sedimentary) ៖** កើតពីការគរសង្កត់ដីល្បាប់ (ឧ. ថ្មកំបោរ ថ្មភក់ — ផ្ទុកផូស៊ីល)។
3. **សិលាកំណែ (Metamorphic) ៖** បំប្លែងក្រោមកម្ដៅ និងសម្ពាធខ្លាំង (ឧ. ថ្មម៉ាប)។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — ផែនដីវិទ្យា ជំពូក ២ ៖ សិលានិងរ៉ែ (ទំព័រ 260–275)។`,
    body_en: `## 1. Minerals & Uses
Naturally occurring inorganic crystalline solids used in construction, electronics, and jewelry.

## 2. Rock Cycle & Types (ScienceKH Original)
Igneous (cooled magma), Sedimentary (compacted layers, fossils), and Metamorphic (heat & pressure).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Earth Science Chapter 2 (pp. 260–275).`,
  },

  {
    id: "les-g8-earth-08",
    grade: 8,
    sort_order: 8,
    title_km: "ចលនាផែនដី-ព្រះចន្ទ វគ្គព្រះចន្ទ និងគ្រាស",
    title_en: "Earth-Moon System: Lunar Phases & Solar/Lunar Eclipses",
    summary_km: "វគ្គព្រះចន្ទ ២៩.៥ ថ្ងៃ (ខ្នើត-ពេញបូណ៌មី-រនោច) សូរ្យគ្រាស (ផែនដី-ព្រះចន្ទ-ព្រះអាទិត្យ) និងចន្ទគ្រាស",
    summary_en: "29.5-day lunar phases and geometric alignment during solar eclipses and lunar eclipses",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-08" },
    body_km: `## ១. វគ្គព្រះចន្ទ (Moon Phases)
ព្រះចន្ទវិលជុំវិញផែនដីក្នុងរយៈពេលប្រមាណ **$29.5$ ថ្ងៃ** បង្កើតជា ៖ ដាច់ខែ (New Moon) $\\rightarrow$ ខ្នើត $\\rightarrow$ ពេញបូណ៌មី (Full Moon) $\\rightarrow$ រនោច។

## ២. សូរ្យគ្រាស និងចន្ទគ្រាស (ScienceKH Original)
- **សូរ្យគ្រាស (Solar Eclipse) ៖** ព្រះចន្ទស្ថិតនៅចន្លោះព្រះអាទិត្យ និងផែនដី (ពេលដាច់ខែ) បាំងពន្លឺព្រះអាទិត្យ។
- **ចន្ទគ្រាស (Lunar Eclipse) ៖** ផែនដីស្ថិតនៅចន្លោះព្រះអាទិត្យ និងព្រះចន្ទ (ពេលពេញបូណ៌មី) ស្រមោលផែនដីបាំងព្រះចន្ទ។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — ផែនដីវិទ្យា ជំពូក ៣ ៖ 1–3 (ទំព័រ 276–287)។`,
    body_en: `## 1. Lunar Phases
The 29.5-day synodic cycle moves from New Moon through Waxing, Full Moon, and Waning phases.

## 2. Eclipses (ScienceKH Original)
Solar eclipse: Sun–Moon–Earth. Lunar eclipse: Sun–Earth–Moon.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Earth Science Chapter 3, Lessons 1–3 (pp. 276–287).`,
  },

  {
    id: "les-g8-earth-09",
    grade: 8,
    sort_order: 9,
    title_km: "ការប្រើប្រាស់ដី ព្រៃឈើ និងការគ្រប់គ្រងជម្រកសត្វព្រៃ",
    title_en: "Land & Forest Use and Wildlife Habitat Conservation",
    summary_km: "ផលប្រយោជន៍ព្រៃឈើ គុណវិបត្តិនៃការកាប់បំផ្លាញព្រៃ និងវិធានការអភិរក្សជម្រកសត្វព្រៃនៅកម្ពុជា",
    summary_en: "Benefits of forests, deforestation impacts (erosion, habitat loss), and wildlife sanctuary management in Cambodia",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-09" },
    body_km: `## ១. ផលប្រយោជន៍ និងគុណវិបត្តិនៃការប្រើប្រាស់ដី-ព្រៃឈើ
- **ផលប្រយោជន៍ ៖** ព្រៃឈើស្រូប $\\text{CO}_2$ ផលិត $\\text{O}_2$ ការពារដីពីការហូរច្រោះ រក្សាទឹកក្រោមដី និងជាជម្រកសត្វព្រៃ។
- **គុណវិបត្តិពេលកាប់បំផ្លាញ ៖** បង្កទឹកជំនន់ គ្រោះរាំងស្ងួត ការបាត់បង់ជីវចម្រុះ និងការប្រែប្រួលអាកាសធាតុ។

## ២. ការគ្រប់គ្រងជម្រកសត្វព្រៃ (ScienceKH Original)
បង្កើតតំបន់ការពារធម្មជាតិ (ឧ. ព្រៃឡង់ ភ្នំក្រវាញ) ដាំដើមឈើឡើងវិញ និងទប់ស្កាត់ការបរបាញ់សត្វព្រៃខុសច្បាប់។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៨ (MoEYS 2020) — ផែនដីវិទ្យា ជំពូក ៤ ៖ បរិស្ថាន (ទំព័រ 294–300+)។`,
    body_en: `## 1. Land & Forest Stewardship
Forests regulate climate, prevent soil erosion, and harbor biodiversity.

## 2. Wildlife Conservation (ScienceKH Original)
Protected sanctuaries, reforestation, and anti-poaching enforcement preserve Cambodia's wildlife habitats.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 8 Science (2020) — Earth Science Chapter 4 (pp. 294–300+).`,
  },
];
