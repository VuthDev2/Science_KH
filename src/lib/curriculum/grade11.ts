import { CuratedLesson, SUBJECT_METADATA } from "./types";

export const GRADE_11_LESSONS: CuratedLesson[] = [
  // ============================================================================
  // GRADE 11 — MATHEMATICS (គណិតវិទ្យា)
  // ============================================================================
  {
    id: "les-g11-math-01",
    objectiveId: "G11-MATH-C1-L1",
    grade: 11,
    sort_order: 1,
    title_km: "ស្វ៊ីតចំនួនពិត ៖ ស្វ៊ីតនព្វន្ត និងស្វ៊ីតធរណីមាត្រ",
    title_en: "Arithmetic & Geometric Sequences",
    summary_km: "តួទី n នៃស្វ៊ីតនព្វន្ត un = u₁ + (n-1)d ស្វ៊ីតធរណីមាត្រ un = u₁ · qⁿ⁻¹ និងផលបូក n តួដំបូង Sn",
    summary_en: "Arithmetic general term un = u1 + (n-1)d, geometric term un = u1·qⁿ⁻¹, and partial series sums Sn",
    xp_reward: 40,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-01" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះដោះស្រាយសមីការដឺក្រេទី ១ និងស្វ័យគុណពីថ្នាក់ទី ៩–១០។
- **គោលបំណង៖** កំណត់តួទី $n$ និងគណនាផលបូក $n$ តួដំបូងនៃស្វ៊ីតនព្វន្ត និងស្វ៊ីតធរណីមាត្រ។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **ស្វ៊ីតនព្វន្ត (Arithmetic Sequence):** ស្វ៊ីតដែលមានផលសងរួម $d = u_{n+1} - u_n$ ថេរ
- **ស្វ៊ីតធរណីមាត្រ (Geometric Sequence):** ស្វ៊ីតដែលមានផលធៀបរួម $q = \\frac{u_{n+1}}{u_n}$ ថេរ

## ២. រូបមន្តសំខាន់ៗ
- **ស្វ៊ីតនព្វន្ត៖** $u_n = u_1 + (n - 1)d$ និង $S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n - 1)d]}{2}$
- **ស្វ៊ីតធរណីមាត្រ ($q \\ne 1$)៖** $u_n = u_1 \\cdot q^{n-1}$ និង $S_n = u_1 \\cdot \\frac{1 - q^n}{1 - q}$

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (សន្សំប្រាក់ប្រចាំសប្តាហ៍)៖** សប្តាហ៍ទី ១ សន្សំ $5{,}000$ ៛ ហើយបន្ថែម $2{,}000$ ៛ រៀងរាល់សប្តាហ៍។ សប្តាហ៍ទី $10$ សន្សំបាន $u_{10} = 5000 + 9(2000) = 23{,}000$ ៛ ហើយសន្សំសរុប $S_{10} = \\frac{10(5000 + 23000)}{2} = 140{,}000$ ៛។
- **កម្រិតមូលដ្ឋាន៖** ស្វ៊ីតនព្វន្ត $u_1 = 3, d = 4 \\implies u_6 = 3 + 5(4) = 23$។
- **កម្រិតខ្ពស់៖** ស្វ៊ីតធរណីមាត្រ $u_1 = 2, q = 3 \\implies S_4 = 2 \\cdot \\frac{1 - 3^4}{1 - 3} = 2 \\cdot \\frac{-80}{-2} = 80$។

## ៤. សង្ខេបមេរៀន
- បូក/ដកថេរ $\\rightarrow$ **នព្វន្ត**; គុណ/ចែកថេរ $\\rightarrow$ **ធរណីមាត្រ**។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 1 ៖ ស្វ៊ីតនិងអនុមានរួម (ទំព័រ 1–23)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Linear equations and exponent laws from Grades 9–10.
- **Objectives:** Find the $n$-th term and partial sum $S_n$ of arithmetic and geometric sequences.

## 1. Key Terminology
- **Arithmetic Sequence (ស្វ៊ីតនព្វន្ត):** Constant common difference $d = u_{n+1} - u_n$
- **Geometric Sequence (ស្វ៊ីតធរណីមាត្រ):** Constant common ratio $q = \\frac{u_{n+1}}{u_n}$

## 2. Core Formulas
- **Arithmetic:** $u_n = u_1 + (n - 1)d$ and $S_n = \\frac{n(u_1 + u_n)}{2}$
- **Geometric ($q \\ne 1$):** $u_n = u_1 \\cdot q^{n-1}$ and $S_n = u_1 \\cdot \\frac{1 - q^n}{1 - q}$

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Weekly Savings):** Starting at $5{,}000\\text{ Riel}$ and adding $2{,}000\\text{ Riel}$ weekly gives $u_{10} = 23{,}000\\text{ Riel}$ and $S_{10} = 140{,}000\\text{ Riel}$.
- **Basic:** Arithmetic $u_1 = 3, d = 4 \\implies u_6 = 23$.
- **Advanced:** Geometric $u_1 = 2, q = 3 \\implies S_4 = 2 \\cdot \\frac{1 - 81}{1 - 3} = 80$.

## 4. Lesson Summary
- Constant addition $\\rightarrow$ arithmetic; constant multiplication $\\rightarrow$ geometric.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 1 (pp. 1–23).`,
  },
  {
    id: "les-g11-math-02",
    objectiveId: "G11-MATH-C5-L1",
    grade: 11,
    sort_order: 2,
    title_km: "លីមីតនៃអនុគមន៍ និងភាពជាប់",
    title_en: "Limits of Functions & Continuity",
    summary_km: "រាងមិនកំណត់ 0/0, ∞/∞ វិធីបំបែកជាកត្តា គុណកន្សោមឆ្លាស់ និងលីមីតត្រីកោណមាត្រ lim (sin x)/x = 1",
    summary_en: "Indeterminate forms 0/0 and ∞/∞, factoring, conjugate multiplication, and trigonometric limit lim (sin x)/x = 1",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-02" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះដាក់ពហុធាជាផលគុណកត្តា និងគណនាកន្សោមរ៉ាឌីកាល់។
- **គោលបំណង៖** បំបាត់រាងមិនកំណត់ $\\frac{0}{0}$ និង $\\frac{\\infty}{\\infty}$ និងប្រើលីមីតគ្រឹះត្រីកោណមាត្រ។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **លីមីត (Limit $\\lim_{x \\to a} f(x)$):** តម្លៃដែល $f(x)$ ខិតទៅជិតនៅពេល $x$ ខិតទៅជិត $a$
- **រាងមិនកំណត់ (Indeterminate Form):** ទម្រង់ $\\frac{0}{0}$, $\\frac{\\infty}{\\infty}$, $\\infty - \\infty$ ដែលត្រូវសម្រួលមុនសន្និដ្ឋាន

## ២. វិធីបំបាត់រាងមិនកំណត់ និងលីមីតគ្រឹះ
- **ពហុធា $\\frac{0}{0}$៖** ដាក់កត្តារួម $(x - a)$ រួចសម្រួលចោល។
- **រ៉ាឌីកាល់ $\\frac{0}{0}$៖** គុណនឹងកន្សោមឆ្លាស់ $(\\sqrt{A} + B)$។
- **ត្រីកោណមាត្រ៖** $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ និង $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$។

## ៣. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **កម្រិតមូលដ្ឋាន (ដាក់កត្តា)៖** $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} (x + 2) = 4$។
- **កម្រិតមធ្យម (កន្សោមឆ្លាស់)៖** $\\lim_{x \\to 0} \\frac{\\sqrt{x + 1} - 1}{x} = \\lim_{x \\to 0} \\frac{x}{x(\\sqrt{x + 1} + 1)} = \\frac{1}{2}$។
- **កម្រិតខ្ពស់ (ត្រីកោណមាត្រ)៖** $\\lim_{x \\to 0} \\frac{\\sin 3x}{x} = 3 \\cdot \\lim_{x \\to 0} \\frac{\\sin 3x}{3x} = 3$។

## ៤. សង្ខេបមេរៀន
- កុំឈប់ត្រឹម $\\frac{0}{0}$ — ត្រូវដាក់កត្តា គុណឆ្លាស់ ឬប្រើ $\\lim \\frac{\\sin u}{u} = 1$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 5 ៖ លីមីតនិងដេរីវេ (ទំព័រ 103–116)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Polynomial factoring and rationalizing radicals.
- **Objectives:** Resolve indeterminate forms $\\frac{0}{0}$ and $\\frac{\\infty}{\\infty}$ and apply fundamental trigonometric limits.

## 1. Key Terminology
- **Limit ($\\lim_{x \\to a} f(x)$):** Value approached by $f(x)$ as $x$ approaches $a$
- **Indeterminate Form:** Expressions like $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ requiring algebraic simplification

## 2. Core Techniques
- **Factoring:** Cancel common factor $(x - a)$.
- **Conjugate:** Multiply numerator and denominator by $\\sqrt{A} + B$.
- **Trig Limits:** $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ and $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$.

## 3. Worked Examples (ScienceKH Original)
- **Basic:** $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = 4$.
- **Intermediate:** $\\lim_{x \\to 0} \\frac{\\sqrt{x + 1} - 1}{x} = \\frac{1}{2}$.
- **Advanced:** $\\lim_{x \\to 0} \\frac{\\sin 3x}{x} = 3$.

## 4. Lesson Summary
- Always simplify $\\frac{0}{0}$ forms before substituting the limit value.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 5 (pp. 103–116).`,
  },
  {
    id: "les-g11-math-03",
    objectiveId: "G11-MATH-C5-L1",
    grade: 11,
    sort_order: 3,
    title_km: "ដេរីវេ និងរូបមន្តដេរីវេ",
    title_en: "Derivatives & Differentiation Rules",
    summary_km: "និយមន័យដេរីវេជាលីមីត រូបមន្ត (xⁿ)' = n · xⁿ⁻¹, (u · v)', (u / v)' និងដេរីវេបណ្តាក់",
    summary_en: "Limit definition of derivative, power rule (xⁿ)' = n·xⁿ⁻¹, product rule (uv)', quotient rule (u/v)', and chain rule",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-03" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះគណនាលីមីត (មេរៀនទី ២)។
- **គោលបំណង៖** អនុវត្តរូបមន្តដេរីវេគ្រឹះ វិធានផលគុណ ផលចែក និងដេរីវេបណ្តាក់។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **ដេរីវេ (Derivative $f'(x)$):** អត្រាប្រែប្រួលភ្លាមៗ ឬមេគុណប្រាប់ទិសបន្ទាត់ប៉ះ
- **ដេរីវេបណ្តាក់ (Chain Rule):** ដេរីវេនៃអនុគមន៍បណ្តាក់ $(u^n)' = n u' u^{n-1}$

## ២. រូបមន្តដេរីវេគ្រឹះ និងវិធានប្រមាណវិធី
- $(c)' = 0$, $(x^n)' = n x^{n-1}$, $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$
- $(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$
- **ផលគុណ៖** $(u \\cdot v)' = u'v + uv'$
- **ផលចែក៖** $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ល្បឿនភ្លាមៗ)៖** បើចម្ងាយ $s(t) = 5t^2$ នោះល្បឿនភ្លាមៗគឺ $v(t) = s'(t) = 10t$។
- **កម្រិតមូលដ្ឋាន៖** $(x^3 - 4x + 7)' = 3x^2 - 4$។
- **កម្រិតខ្ពស់៖** $((2x + 1)^3)' = 3(2)(2x + 1)^2 = 6(2x + 1)^2$។

## ៤. សង្ខេបមេរៀន
- កុំភ្លេចគុណនឹង $u'$ នៅពេលប្រើដេរីវេបណ្តាក់ $(u^n)' = n u' u^{n-1}$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 5 ៖ លីមីតនិងដេរីវេ (ទំព័រ 103–116)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Limits (Lesson 2).
- **Objectives:** Differentiate polynomials, radicals, trigonometric functions, products, quotients, and composite functions.

## 1. Key Terminology
- **Derivative ($f'(x)$):** Instantaneous rate of change / tangent slope
- **Chain Rule:** $(u^n)' = n \\cdot u' \\cdot u^{n-1}$

## 2. Core Differentiation Rules
- $(c)' = 0$, $(x^n)' = n x^{n-1}$, $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$, $(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$
- **Product:** $(uv)' = u'v + uv'$ | **Quotient:** $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Velocity):** Position $s(t) = 5t^2$ gives instantaneous velocity $v(t) = s'(t) = 10t$.
- **Basic:** $(x^3 - 4x + 7)' = 3x^2 - 4$.
- **Advanced:** $((2x + 1)^3)' = 6(2x + 1)^2$.

## 4. Lesson Summary
- Always multiply by the inner derivative $u'$ when applying the chain rule.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 5 (pp. 103–116).`,
  },
  {
    id: "les-g11-math-04",
    objectiveId: "G11-MATH-C5-L1",
    grade: 11,
    sort_order: 4,
    title_km: "ការអនុវត្តដេរីវេ ៖ អថេរភាព បរមា និងខ្សែកោង",
    title_en: "Applications of Derivatives: Extrema & Graphing",
    summary_km: "ទិសដៅអថេរភាពតាមសញ្ញានៃ f'(x) ចំណុចអតិបរមា អប្បបរមា និងសមីការបន្ទាត់ប៉ះ y = f'(x₀)(x - x₀) + y₀",
    summary_en: "Monotonicity tests using f'(x) sign, local extrema, critical points, and tangent line equation y = f'(x0)(x - x0) + y0",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-04" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះគណនាដេរីវេ (មេរៀនទី ៣)។
- **គោលបំណង៖** សិក្សាទិសដៅអថេរភាព រកបរមា និងសរសេរសមីការបន្ទាត់ប៉ះត្រង់ចំណុច $M(x_0, y_0)$។

## ១. ទិសដៅអថេរភាព និងបរមា
- បើ $f'(x) > 0$ លើចន្លោះ $I$ $\\implies f$ **កើន**; បើ $f'(x) < 0 \\implies f$ **ចុះ**។
- បើ $f'(x_0) = 0$ ហើយប្តូរសញ្ញាឆ្លងកាត់ $x_0$ $\\implies f$ មាន **បរមា (Extremum)** ត្រង់ $x_0$។

## ២. សមីការបន្ទាត់ប៉ះ (Tangent Line)
$$y = f'(x_0)(x - x_0) + f(x_0)$$

## ៣. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **សិក្សាអថេរភាព៖** $f(x) = x^2 - 4x + 3 \\implies f'(x) = 2x - 4 = 0 \\implies x = 2$។ អនុគមន៍ចុះលើ $(-\\infty, 2)$ និងកើនលើ $(2, +\\infty)$ មានអប្បបរមា $f(2) = -1$។
- **បន្ទាត់ប៉ះ៖** ត្រង់ $x_0 = 3$: $f(3) = 0, f'(3) = 2 \\implies y = 2(x - 3) + 0 = 2x - 6$។

## ៤. សង្ខេបមេរៀន
- $f'(x_0)$ គឺជាមេគុណប្រាប់ទិសនៃបន្ទាត់ប៉ះត្រង់ $x_0$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 5 (ទំព័រ 104–116)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Derivative formulas (Lesson 3).
- **Objectives:** Determine increasing/decreasing intervals, locate extrema, and write tangent line equations.

## 1. Monotonicity & Extrema
- $f'(x) > 0 \\implies f$ increasing; $f'(x) < 0 \\implies f$ decreasing.
- A sign change of $f'(x)$ at $f'(x_0) = 0$ identifies a local maximum or minimum.

## 2. Tangent Line Formula
$$y = f'(x_0)(x - x_0) + f(x_0)$$

## 3. Worked Example (ScienceKH Original)
For $f(x) = x^2 - 4x + 3$, $f'(x) = 2x - 4 = 0$ at $x = 2$, giving minimum $f(2) = -1$. At $x_0 = 3$, $f(3) = 0$ and $f'(3) = 2$, so the tangent is $y = 2x - 6$.

## 4. Lesson Summary
- $f'(x_0)$ is the slope of the tangent line at $(x_0, f(x_0))$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 5 (pp. 104–116).`,
  },
  {
    id: "les-g11-math-05",
    objectiveId: "G11-MATH-C3-L1",
    grade: 11,
    sort_order: 5,
    title_km: "ត្រីកោណមាត្រកម្រិតខ្ពស់ ៖ សមីការត្រីកោណមាត្រ",
    title_en: "Advanced Trigonometric Equations",
    summary_km: "ការដោះស្រាយសមីការ sin x = sin α, cos x = cos α និងសមីការលីនេអ៊ែរ a sin x + b cos x = c",
    summary_en: "Solving fundamental periodic equations sin x = a, cos x = b, and auxiliary angle reduction a sin x + b cos x = c",
    xp_reward: 40,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-05" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់តម្លៃមុំពិសេសលើរង្វង់ត្រីកោណមាត្រ ($0, \\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}, \\frac{\\pi}{2}$)។
- **គោលបំណង៖** ដោះស្រាយសមីការ $\\sin x = \\sin \\alpha$, $\\cos x = \\cos \\alpha$ និង $a\\sin x + b\\cos x = c$។

## ១. សមីការគ្រឹះត្រីកោណមាត្រ
- $\\sin x = \\sin \\alpha \\iff x = \\alpha + 2k\\pi \\quad \\text{ឬ} \\quad x = \\pi - \\alpha + 2k\\pi \\quad (k \\in \\mathbb{Z})$
- $\\cos x = \\cos \\alpha \\iff x = \\pm \\alpha + 2k\\pi \\quad (k \\in \\mathbb{Z})$

## ២. សមីការ $a \\sin x + b \\cos x = c$
ចែកអង្គទាំងពីរនឹង $\\sqrt{a^2 + b^2}$ ដើម្បីបំប្លែងជា $\\sin(x + \\varphi) = \\frac{c}{\\sqrt{a^2 + b^2}}$ (មានឫសលុះត្រាតែ $a^2 + b^2 \\ge c^2$)។

## ៣. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **កម្រិតមូលដ្ឋាន៖** $\\sin x = \\frac{1}{2} = \\sin\\frac{\\pi}{6} \\implies x = \\frac{\\pi}{6} + 2k\\pi$ ឬ $x = \\frac{5\\pi}{6} + 2k\\pi$។
- **កម្រិតខ្ពស់៖** $\\sqrt{3}\\sin x + \\cos x = 1$ (ចែកនឹង $\\sqrt{3+1} = 2$) $\\implies \\sin(x + \\frac{\\pi}{6}) = \\frac{1}{2}$។

## ៤. សង្ខេបមេរៀន
- កុំភ្លេចបន្ថែម $+ 2k\\pi$ ($k \\in \\mathbb{Z}$) លើគ្រប់ឫសទូទៅនៃ $\\sin$ និង $\\cos$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 3 ៖ សមីការនិងវិសមីការត្រីកោណមាត្រ (ទំព័រ 57–72)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Unit circle special angles ($\\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}, \\frac{\\pi}{2}$).
- **Objectives:** Solve $\\sin x = \\sin\\alpha$, $\\cos x = \\cos\\alpha$, and auxiliary-angle equations $a\\sin x + b\\cos x = c$.

## 1. Fundamental Equations
- $\\sin x = \\sin \\alpha \\iff x = \\alpha + 2k\\pi$ or $x = \\pi - \\alpha + 2k\\pi$ ($k \\in \\mathbb{Z}$)
- $\\cos x = \\cos \\alpha \\iff x = \\pm\\alpha + 2k\\pi$ ($k \\in \\mathbb{Z}$)

## 2. Auxiliary Angle Method
Divide $a\\sin x + b\\cos x = c$ by $\\sqrt{a^2 + b^2}$ to rewrite as $\\sin(x + \\varphi) = \\frac{c}{\\sqrt{a^2 + b^2}}$ (solvable iff $a^2 + b^2 \\ge c^2$).

## 3. Worked Examples (ScienceKH Original)
- **Basic:** $\\sin x = \\frac{1}{2} \\implies x = \\frac{\\pi}{6} + 2k\\pi$ or $\\frac{5\\pi}{6} + 2k\\pi$.
- **Advanced:** $\\sqrt{3}\\sin x + \\cos x = 1$ (divide by $2$) $\\implies \\sin(x + \\frac{\\pi}{6}) = \\frac{1}{2}$.

## 4. Lesson Summary
- Always include $+2k\\pi$ ($k \\in \\mathbb{Z}$) for general periodic solutions.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 3 (pp. 57–72).`,
  },

  // ============================================================================
  // GRADE 11 — PHYSICS (រូបវិទ្យា)
  // ============================================================================
  {
    id: "les-g11-phys-01",
    grade: 11,
    sort_order: 1,
    title_km: "អគ្គិសនីស្ទាទិច និងច្បាប់គូឡុំ (Coulomb's Law)",
    title_en: "Electrostatics & Coulomb's Law",
    summary_km: "ច្បាប់គូឡុំ F = k · |q₁q₂| / r² ថេរ k = 9 · 10⁹ N · m² / C² អន្តរកម្មរវាងបន្ទុក និងគោលការណ៍ត្រួតស៊ីគ្នា",
    summary_en: "Coulomb's electrostatic force law F = k|q1q2|/r², dielectric permittivity, and vector superposition of charges",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g11-phys-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់និយមន័យបន្ទុកអគ្គិសនី បន្ទុកធាតុ $e = 1.6 \\times 10^{-19}\\text{ C}$ និងច្បាប់រក្សាបន្ទុកអគ្គិសនី។
- អនុវត្តច្បាប់គូឡុំគណនាកម្លាំងអន្តរកម្មអេឡិចត្រូស្ទាទិចរវាងបន្ទុកចំនុចពីរក្នុងសុញ្ញាកាស និងក្នុងមជ្ឈដ្ឋានឌីអេឡិចទ្រិច។
- អនុវត្តគោលការណ៍ត្រួតស៊ីគ្នានៃកម្លាំងអគ្គិសនី $\\vec{F} = \\vec{F}_1 + \\vec{F}_2$ លើបន្ទុកចំនុចមួយ។

## ២. ខ្លឹមសារស្នូល (Core Content & Formulas)
1. **បន្ទុកអគ្គិសនី (Electric Charge) ៖**
   - បន្ទុកអគ្គិសនីបរិមាណ $q = n \\cdot e$ (ខ្នាតគូឡុំ $\\text{C}$) ដែល $e = 1.6 \\times 10^{-19}\\text{ C}$ ជាបន្ទុកធាតុ។
   - បន្ទុកសញ្ញាដូចគ្នាច្រានគ្នា ($++$ ឬ $--$); បន្ទុកសញ្ញាផ្ទុយគ្នាទាញគ្នា ($+-$)។
2. **ច្បាប់គូឡុំក្នុងសុញ្ញាកាស (Coulomb's Law in Vacuum) ៖**
   $$F = k \\cdot \\frac{|q_1 \\cdot q_2|}{r^2}$$
   - $F$ ៖ កម្លាំងអន្តរកម្មអេឡិចត្រូស្ទាទិច (ញូតុន $\\text{N}$)
   - $k = \\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$ ៖ ថេរគូឡុំ
   - $q_1, q_2$ ៖ បរិមាណបន្ទុកអគ្គិសនី ($\\text{C}$)
   - $r$ ៖ ចម្ងាយរវាងបន្ទុកចំនុចទាំងពីរ (ម៉ែត្រ $\\text{m}$)
3. **ឥទ្ធិពលនៃមជ្ឈដ្ឋានឌីអេឡិចទ្រិច (Dielectric Medium) ៖**
   $$F = \\frac{k \\cdot |q_1 \\cdot q_2|}{\\varepsilon_r \\cdot r^2}$$
   - $\\varepsilon_r$ ៖ ថេរឌីអេឡិចទ្រិចនៃមជ្ឈដ្ឋាន (សុញ្ញាកាស $\\varepsilon_r = 1$, ទឹកសុទ្ធ $\\varepsilon_r \\approx 81$, ប្រេងកាត $\\varepsilon_r \\approx 2$)។

## ៣. ឧទាហរណ៍គំរូ និងដំណោះស្រាយលម្អិត (Progressive Worked Examples)
**ឧទាហរណ៍ ៖** បន្ទុកចំនុចពីរ $q_1 = +3\\,\\mu\\text{C} = 3 \\times 10^{-6}\\text{ C}$ និង $q_2 = -5\\,\\mu\\text{C} = -5 \\times 10^{-6}\\text{ C}$ ស្ថិតនៅចម្ងាយ $r = 30\\text{ cm} = 0.3\\text{ m}$ ពីគ្នាក្នុងខ្យល់ ($\\varepsilon_r \\approx 1$)។
1. គណនាកម្លាំងអន្តរកម្មរវាងបន្ទុកទាំងពីរ។ តើកម្លាំងនោះជាកម្លាំងទាញ ឬច្រាន?
2. ប្រសិនបើដាក់បន្ទុកទាំងពីរក្នុងប្រេងកាតដែលមាន $\\varepsilon_r = 2$ ដោយរក្សាចម្ងាយដដែល តើកម្លាំងអន្តរកម្មប្រែប្រួលដូចម្តេច?

*ដំណោះស្រាយ ៖*
1. តាមច្បាប់គូឡុំ ៖
   $$F = 9 \\times 10^9 \\times \\frac{|(3 \\times 10^{-6}) \\times (-5 \\times 10^{-6})|}{(0.3)^2} = 9 \\times 10^9 \\times \\frac{15 \\times 10^{-12}}{0.09} = 1.5\\text{ N}$$
   ដោយ $q_1$ និង $q_2$ មានសញ្ញាផ្ទុយគ្នា នាំឱ្យកម្លាំងនេះជា **កម្លាំងទាញគ្នា**។
2. ក្នុងប្រេងកាត $\\varepsilon_r = 2$ ៖
   $$F' = \\frac{F}{\\varepsilon_r} = \\frac{1.5}{2} = 0.75\\text{ N}$$
   កម្លាំងអន្តរកម្មថយចុះពាក់កណ្តាល។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ភ្លេចប្តូរខ្នាត $r$ ៖** ចម្ងាយត្រូវតែជាម៉ែត្រ ($\\text{m}$) ជានិច្ច មិនមែន $\\text{cm}$ ឡើយ ($30\\text{ cm} = 0.3\\text{ m}$ រួចលើកជាការេ $(0.3)^2 = 0.09\\text{ m}^2$)។
- **ដាក់សញ្ញាដកក្នុងរូបមន្តកម្លាំង ៖** រូបមន្តគណនាម៉ូឌុលកម្លាំងប្រើតម្លៃដាច់ខាត $|q_1 q_2|$ ដូច្នេះ $F$ តែងតែវិជ្ជមានជានិច្ច។ សញ្ញានៃបន្ទុកប្រើសម្រាប់កំណត់ទិសដៅ (ទាញ ឬច្រាន) ប៉ុណ្ណោះ។

## ៥. ការអនុវត្តក្នុងជីវិតជាក់ស្តែង និង STEM (Real-World Applications)
- **ម៉ាស៊ីនថតចម្លង (Xerox Photocopier) ៖** ប្រើបន្ទុកអេឡិចត្រូស្ទាទិចទាក់ទាញម្សៅថ្នាំពណ៌ខ្មៅ (Toner) ឱ្យជាប់លើក្រដាសតាមលំនាំអក្សរ។
- **ការបាញ់ថ្នាំអេឡិចត្រូស្ទាទិច (Electrostatic Spray Painting) ៖** បន្ទុកផ្ទុយគ្នារវាងធូលីថ្នាំនិងតួឡានធ្វើឱ្យថ្នាំតោងស្មើល្អ និងមិនហើរខ្ជះខ្ជាយ។`,
    body_en: `## 1. Learning Objectives
- Define electric charge, elementary charge e = 1.6 x 10^-19 C, and charge conservation.
- Apply Coulomb's law F = k|q1q2|/r^2 to calculate electrostatic forces in vacuum and dielectrics.
- Apply superposition principle to resolve net electric forces on point charges.

## 2. Core Content & Formulas
- Coulomb's Law: F = k|q1q2|/r^2 where k = 9 x 10^9 N m^2/C^2.
- In dielectric medium: F' = F / ε_r.
- Opposite charges attract; like charges repel.

## 3. Worked Example
For q1 = +3 µC and q2 = -5 µC at r = 30 cm = 0.3 m:
F = (9 x 10^9)(15 x 10^-12) / 0.09 = 1.5 N (attractive).

## 4. Common Pitfalls
- Always convert r to meters before squaring.
- Magnitude of force uses absolute value |q1q2|; signs indicate attraction vs repulsion.

## 5. Applications
Photocopiers, electrostatic precipitators, and automotive electrostatic powder painting.`,
  },
  {
    id: "les-g11-phys-02",
    grade: 11,
    sort_order: 2,
    title_km: "ដែនអគ្គិសនី និងប៉ូតង់ស្យែល (E = F / q, V = E · d)",
    title_en: "Electric Fields & Electric Potential",
    summary_km: "វ៉ិចទ័រដែនអគ្គិសនី E = k · |q| / r² ដែនអគ្គិសនីស្មើ U = E · d និងការងារផ្លាស់ទីបន្ទុក W = q · U",
    summary_en: "Electric field vector E = F/q (V/m or N/C), uniform fields between parallel plates, and electric potential V",
    xp_reward: 40,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g11-phys-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់និយមន័យវ៉ិចទ័រដែនអគ្គិសនី $\\vec{E} = \\frac{\\vec{F}}{q}$ និងខ្នាតរបស់វា ($\\text{V/m}$ ឬ $\\text{N/C}$)។
- គណនាដែនអគ្គិសនីបង្កើតដោយបន្ទុកចំនុច $E = k \\frac{|q|}{r^2}$ និងយល់ពីលក្ខណៈខ្សែដែន។
- គណនាដែនអគ្គិសនីស្មើក្នុងបន្ទះលោហៈស្រប $E = \\frac{U}{d}$ និងការងារកម្លាំងអគ្គិសនី $W = q \\cdot U$។

## ២. ខ្លឹមសារស្នូល (Core Content & Formulas)
1. **ដែនអគ្គិសនី (Electric Field $\\vec{E}$) ៖**
   $$\\vec{E} = \\frac{\\vec{F}}{q} \\implies \\vec{F} = q \\cdot \\vec{E}$$
   - បើ $q > 0$ នាំឱ្យ $\\vec{F}$ ស្របទិសដៅនឹង $\\vec{E}$។
   - បើ $q < 0$ នាំឱ្យ $\\vec{F}$ ច្រាសទិសដៅនឹង $\\vec{E}$។
2. **ដែនអគ្គិសនីនៃបន្ទុកចំនុច (Field of Point Charge) ៖**
   $$E = k \\cdot \\frac{|q|}{r^2}$$
   - ខ្សែដែនសាយចេញក្រៅចំពោះបន្ទុកវិជ្ជមាន ($+$) និងទាញចូលក្នុងចំពោះបន្ទុកអវិជ្ជមាន ($-$)។
3. **ដែនអគ្គិសនីស្មើ និងផលសងប៉ូតង់ស្យែល (Uniform Field & Voltage) ៖**
   $$U = E \\cdot d \\iff E = \\frac{U}{d}$$
   - $U$ ៖ ផលសងប៉ូតង់ស្យែលរវាងបន្ទះទាំងពីរ (វ៉ុល $\\text{V}$)
   - $d$ ៖ ចម្ងាយរវាងបន្ទះលោហៈស្របទាំងពីរ (ម៉ែត្រ $\\text{m}$)
   - $E$ ៖ ដែនអគ្គិសនីស្មើ ($\\text{V/m}$)
4. **ការងារនៃកម្លាំងអគ្គិសនី (Work of Electric Force) ៖**
   $$W_{A \\to B} = q(V_A - V_B) = q \\cdot U_{AB}$$

## ៣. ឧទាហរណ៍គំរូ និងដំណោះស្រាយលម្អិត (Progressive Worked Examples)
**ឧទាហរណ៍ ៖** បន្ទះលោហៈស្របពីរដាក់ឃ្លាតពីគ្នា $d = 4\\text{ cm} = 0.04\\text{ m}$ ភ្ជាប់នឹងប្រភពតង់ស្យុង $U = 200\\text{ V}$។
1. គណនាម៉ូឌុលនៃដែនអគ្គិសនីស្មើ $E$ រវាងបន្ទះទាំងពីរ។
2. បន្ទុក $q = +2 \\times 10^{-8}\\text{ C}$ ផ្លាស់ទីពីបន្ទះវិជ្ជមានទៅបន្ទះអវិជ្ជមាន។ គណនាកម្លាំងអគ្គិសនី $F$ និងការងារ $W$។

*ដំណោះស្រាយ ៖*
1. ដែនអគ្គិសនីស្មើ ៖
   $$E = \\frac{U}{d} = \\frac{200}{0.04} = 5000\\text{ V/m}$$
2. កម្លាំងអគ្គិសនី ៖
   $$F = q \\cdot E = (2 \\times 10^{-8}) \\times 5000 = 10^{-4}\\text{ N}$$
   ការងារកម្លាំងអគ្គិសនី ៖
   $$W = q \\cdot U = (2 \\times 10^{-8}) \\times 200 = 4 \\times 10^{-6}\\text{ J} = 4\\,\\mu\\text{J}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំទិសដៅកម្លាំងលើអេឡិចត្រុង ៖** ដោយសារអេឡិចត្រុងមានបន្ទុកអវិជ្ជមាន ($q = -e$) កម្លាំង $\\vec{F} = q\\vec{E}$ មានទិសដៅ **ច្រាសនឹង $\\vec{E}$** ជានិច្ច (រត់ទៅរកបន្ទះវិជ្ជមាន)។
- **ច្រឡំរូបមន្ត $E$ និង $V$ ៖** $E = k|q|/r^2$ អាស្រ័យនឹង $r^2$ ចំណែកប៉ូតង់ស្យែល $V = kq/r$ អាស្រ័យនឹង $r$។

## ៥. ការអនុវត្តក្នុងជីវិតជាក់ស្តែង និង STEM (Real-World Applications)
- **បំពង់កាំរស្មីកាតូត (Cathode Ray Tube / CRT) ៖** ប្រើដែនអគ្គិសនីស្មើដើម្បីបង្វែរគន្លងអេឡិចត្រុងបង្កើតរូបភាពលើអេក្រង់។
- **ទ្រុងហ្វារ៉ាដេ (Faraday Cage) ៖** ដែនអគ្គិសនីខាងក្នុងអង្គធាតុចម្លងបិទជិតស្មើនឹងសូន្យ ការពារមនុស្សក្នុងយន្តហោះ ឬរថយន្តពេលរន្ទះបាញ់។`,
    body_en: `## 1. Learning Objectives
- Define electric field vector E = F/q (V/m or N/C).
- Calculate point charge field E = k|q|/r^2 and analyze field line configurations.
- Apply uniform field relation E = U/d and compute work W = q U.

## 2. Core Content & Formulas
- E = F/q, F = qE.
- Point charge: E = kq/r^2.
- Uniform field between plates: U = Ed => E = U/d.
- Electric work: W = qU.

## 3. Worked Example
Between parallel plates separated by d = 4 cm (0.04 m) with U = 200 V:
E = 200 / 0.04 = 5000 V/m.
For q = 2 x 10^-8 C: F = qE = 10^-4 N, W = qU = 4 x 10^-6 J.

## 4. Common Pitfalls
- Negative charges experience electric force opposite to electric field lines.
- Field strength uses r^2 in denominator; potential uses r.

## 5. Applications
Cathode ray tubes, particle accelerators, and Faraday shielding in aviation.`,
  },
  {
    id: "les-g11-phys-03",
    grade: 11,
    sort_order: 3,
    title_km: "កុងដង់សាទ័រ និងសមត្ថភាព (C = Q / U)",
    title_en: "Capacitors & Energy Storage",
    summary_km: "និយមន័យសមត្ថភាព C = Q / U កុងដង់សាទ័របន្ទះស្រប ការផ្គុំស៊េរី-ខ្នែង និងថាមពលស្តុក W = 1/2 CU²",
    summary_en: "Capacitance C = Q/U measured in Farads (F), parallel-plate geometry C = εA/d, series/parallel grouping, and energy W = 1/2 CU²",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g11-phys-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់និយមន័យសមត្ថភាពកុងដង់សាទ័រ (Capacitance $C$) និងខ្នាតហ្វារ៉ាត់ ($\\text{F}$)។
- គណនាសមត្ថភាពកុងដង់សាទ័របន្ទះស្រប $C = \\frac{\\varepsilon_0 \\varepsilon_r A}{d}$។
- គណនាសមត្ថភាពសមមូលនៃការផ្គុំកុងដង់សាទ័រជាស៊េរី និងជាខ្នែង។
- គណនាថាមពលអគ្គិសនីស្តុកទុកក្នុងកុងដង់សាទ័រ $W = \\frac{1}{2} C U^2$។

## ២. ខ្លឹមសារស្នូល (Core Content & Formulas)
1. **និយមន័យសមត្ថភាព (Capacitance) ៖**
   $$C = \\frac{Q}{U} \\iff Q = C \\cdot U$$
   - $C$ ៖ សមត្ថភាព (ហ្វារ៉ាត់ $\\text{F}$); ឧបពហុគុណ៖ $1\\,\\mu\\text{F} = 10^{-6}\\text{ F}$, $1\\text{ nF} = 10^{-9}\\text{ F}$, $1\\text{ pF} = 10^{-12}\\text{ F}$
   - $Q$ ៖ បន្ទុកអគ្គិសនីផ្ទុក (គូឡុំ $\\text{C}$)
   - $U$ ៖ តង់ស្យុងរវាងបន្ទះទាំងពីរ (វ៉ុល $\\text{V}$)
2. **កុងដង់សាទ័របន្ទះស្រប (Parallel-Plate Capacitor) ៖**
   $$C = \\frac{\\varepsilon_0 \\cdot \\varepsilon_r \\cdot A}{d}$$
   - $A$ ៖ ផ្ទៃក្រឡាប្រឈមនៃបន្ទះ ($\\text{m}^2$)
   - $d$ ៖ កម្រាស់ឌីអេឡិចទ្រិច ឬចម្ងាយរវាងបន្ទះ ($\\text{m}$)
   - $\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ F/m}$ ៖ ថេរពែរមីទីវីតេសុញ្ញាកាស
3. **ការផ្គុំកុងដង់សាទ័រ (Grouping of Capacitors) ៖**
   - **ផ្គុំជាខ្នែង (Parallel) ៖** $C_{eq} = C_1 + C_2 + \\dots$ (តង់ស្យុង $U$ ស្មើគ្នា, បន្ទុក $Q = Q_1 + Q_2$)
   - **ផ្គុំជាស៊េរី (Series) ៖** $\\frac{1}{C_{eq}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots$ (បន្ទុក $Q$ ស្មើគ្នា, តង់ស្យុង $U = U_1 + U_2$)
   - ករណីពិសេស ២ កុងដង់សាទ័រជាស៊េរី៖ $C_{eq} = \\frac{C_1 \\cdot C_2}{C_1 + C_2}$
4. **ថាមពលអគ្គិសនីស្តុកទុក (Stored Electrostatic Energy) ៖**
   $$W = \\frac{1}{2} C U^2 = \\frac{1}{2} Q U = \\frac{Q^2}{2C} \\quad (\\text{Joule})$$

## ៣. ឧទាហរណ៍គំរូ និងដំណោះស្រាយលម្អិត (Progressive Worked Examples)
**ឧទាហរណ៍ ៖** គេមានកុងដង់សាទ័រពីរ $C_1 = 3\\,\\mu\\text{F}$ និង $C_2 = 6\\,\\mu\\text{F}$ ភ្ជាប់ជាស៊េរីទៅនឹងប្រភពតង់ស្យុង $U = 90\\text{ V}$។
1. គណនាសមត្ថភាពសមមូល $C_{eq}$ នៃបណ្តុំ។
2. គណនាបន្ទុក $Q$ និងតង់ស្យុងលើកុងដង់សាទ័រនីមួយៗ ($U_1, U_2$)។
3. គណនាថាមពលសរុប $W$ ដែលស្តុកក្នុងបណ្តុំ។

*ដំណោះស្រាយ ៖*
1. សមត្ថភាពសមមូលជាស៊េរី ៖
   $$C_{eq} = \\frac{C_1 \\cdot C_2}{C_1 + C_2} = \\frac{3 \\times 6}{3 + 6} = \\frac{18}{9} = 2\\,\\mu\\text{F} = 2 \\times 10^{-6}\\text{ F}$$
2. បន្ទុកអគ្គិសនីសរុប (ស្មើគ្នាក្នុងការតជាស៊េរី) ៖
   $$Q = C_{eq} \\cdot U = (2 \\times 10^{-6}) \\times 90 = 1.8 \\times 10^{-4}\\text{ C} = 180\\,\\mu\\text{C}$$
   តង់ស្យុងនីមួយៗ ៖
   $$U_1 = \\frac{Q}{C_1} = \\frac{180\\,\\mu\\text{C}}{3\\,\\mu\\text{F}} = 60\\text{ V}, \\quad U_2 = \\frac{Q}{C_2} = \\frac{180\\,\\mu\\text{C}}{6\\,\\mu\\text{F}} = 30\\text{ V} \\quad (60 + 30 = 90\\text{ V})$$
3. ថាមពលសរុប ៖
   $$W = \\frac{1}{2} C_{eq} U^2 = \\frac{1}{2} (2 \\times 10^{-6}) \\times 90^2 = 10^{-6} \\times 8100 = 8.1 \\times 10^{-3}\\text{ J} = 8.1\\text{ mJ}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំជាមួយរូបមន្តរេស៊ីស្តង់ ៖** កុងដង់សាទ័រផ្គុំជាខ្នែងបូកផ្ទាល់ ($C_1 + C_2$), ចំណែកជាស៊េរីបូកផលបញ្ច្រាស (ផ្ទុយពីរេស៊ីស្តង់ $R$!)។
- **ច្រឡំកុងដង់សាទ័រផ្តាច់ និងនៅភ្ជាប់ប្រភព ៖**
  - បើផ្តាច់ចេញពីប្រភព ៖ បន្ទុក $Q$ នៅថេរ។
  - បើនៅភ្ជាប់ប្រភព ៖ តង់ស្យុង $U$ នៅថេរ។

## ៥. ការអនុវត្តក្នុងជីវិតជាក់ស្តែង និង STEM (Real-World Applications)
- **ឧបករណ៍ឆក់បេះដូងសង្គ្រោះបន្ទាន់ (Defibrillator) ៖** បញ្ចេញថាមពលរាប់រយស៊ូល ($J$) ក្នុងរយៈពេលត្រឹមតែប៉ុន្មានមីលីវិនាទីដើម្បីស្តារចង្វាក់បេះដូងឡើងវិញ។
- **ភ្លើងហ្វ្លាសកាមេរ៉ា (Camera Flash) ៖** សាកយឺតៗពីថ្មតូច រួចបញ្ចេញថាមពលយ៉ាងរហ័សបង្កើតពន្លឺភ្លឺចាំង។`,
    body_en: `## 1. Learning Objectives
- Define capacitance C = Q/U in Farads (F).
- Calculate parallel-plate capacitance C = ε0 εr A / d.
- Determine equivalent capacitance for series and parallel networks.
- Calculate stored electrostatic energy W = 1/2 CU^2.

## 2. Core Content & Formulas
- Capacitance: C = Q/U.
- Geometry: C = ε0 εr A / d.
- Parallel: C_eq = C1 + C2.
- Series: 1/C_eq = 1/C1 + 1/C2 (or C1 C2 / (C1 + C2) for two).
- Stored Energy: W = 1/2 C U^2 = 1/2 Q U = Q^2 / (2C).

## 3. Worked Example
C1 = 3 µF, C2 = 6 µF in series with U = 90 V:
C_eq = (3 x 6) / (3 + 6) = 2 µF.
Q = C_eq U = 180 µC. U1 = 60 V, U2 = 30 V.
Energy W = 1/2 (2 x 10^-6)(90^2) = 8.1 mJ.

## 4. Common Pitfalls
- Remember capacitance formulas are dual to resistors (parallel adds, series inverts).
- Disconnected capacitors keep Q constant; connected capacitors keep U constant.

## 5. Applications
Medical defibrillators, camera flashes, and power supply decoupling capacitors.`,
  },
  {
    id: "les-g11-phys-04",
    grade: 11,
    sort_order: 4,
    title_km: "ដែនម៉ាញេទិច និងកម្លាំងឡូរ៉ិន (Lorentz Force)",
    title_en: "Magnetic Fields & Lorentz Force",
    summary_km: "កម្លាំងឡូរ៉ិនលើបន្ទុកផ្លាស់ទី F = |q| · v · B · sin α វិធានដៃស្តាំ និងចលនារង្វង់ស្មើ R = mv / (|q|B)",
    summary_en: "Lorentz force on moving charges F = q v B sin α, right-hand rule, and circular trajectory in uniform magnetic fields",
    xp_reward: 40,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g11-phys-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់លក្ខណៈនៃដែនម៉ាញេទិច $\\vec{B}$ (ខ្នាតតេស្លា $\\text{T}$) និងកម្លាំងម៉ាញេទិច។
- គណនាកម្លាំងឡូរ៉ិន $F = |q| v B \\sin\\alpha$ លើបន្ទុកអគ្គិសនីដែលផ្លាស់ទីក្នុងដែនម៉ាញេទិច។
- អនុវត្តវិធានដៃស្តាំកំណត់ទិសដៅនៃកម្លាំងលើបន្ទុកវិជ្ជមាន និងអវិជ្ជមាន។
- គណនាកាំគន្លងរង្វង់ស្មើ $R = \\frac{m v}{|q| B}$ និងខួប $T = \\frac{2\\pi m}{|q| B}$ ពេល $\\vec{v} \\perp \\vec{B}$។

## ២. ខ្លឹមសារស្នូល (Core Content & Formulas)
1. **កម្លាំងឡូរ៉ិន (Lorentz Magnetic Force) ៖**
   $$F = |q| \\cdot v \\cdot B \\cdot \\sin(\\alpha)$$
   - $F$ ៖ កម្លាំងឡូរ៉ិន (ញូតុន $\\text{N}$)
   - $q$ ៖ បន្ទុកអគ្គិសនី ($\\text{C}$)
   - $v$ ៖ ល្បឿននៃភាគល្អិត ($\\text{m/s}$)
   - $B$ ៖ អាំងឌុចស្យុងម៉ាញេទិច (តេស្លា $\\text{T}$)
   - $\\alpha = (\\vec{v}, \\vec{B})$ ៖ មុំរវាងវ៉ិចទ័រល្បឿន និងដែនម៉ាញេទិច
2. **វិធានដៃស្តាំសម្រាប់កំណត់ទិសដៅ ៖**
   - មេដៃចង្អុលតាមទិសដៅល្បឿន $\\vec{v}$។
   - ម្រាមដៃទាំងបួនចង្អុលតាមខ្សែដែន $\\vec{B}$។
   - កម្លាំង $\\vec{F}$ ចេញពីបាតដៃចំពោះបន្ទុកវិជ្ជមាន ($q > 0$); ច្រាសទិសបាតដៃចំពោះបន្ទុកអវិជ្ជមាន ($q < 0$)។
3. **ចលនារង្វង់ស្មើក្នុងដែនម៉ាញេទិចស្មើ (Circular Motion when $\\vec{v} \\perp \\vec{B}$) ៖**
   - ដោយសារ $\\vec{F} \\perp \\vec{v}$ នាំឱ្យកម្លាំងមិនធ្វើការងារ ($W = 0$) ដូច្នេះល្បឿន $v = \\text{ថេរ}$។
   - កម្លាំងឡូរ៉ិនដើរតួជាកម្លាំងផ្ចិត $F = m \\frac{v^2}{R} = |q| v B$៖
     $$R = \\frac{m \\cdot v}{|q| \\cdot B}$$
   - ខួបនៃការវិល (Period) ៖
     $$T = \\frac{2\\pi R}{v} = \\frac{2\\pi m}{|q| \\cdot B}$$
     (ខួប $T$ មិនអាស្រ័យនឹងល្បឿន $v$ ឡើយ!)

## ៣. ឧទាហរណ៍គំរូ និងដំណោះស្រាយលម្អិត (Progressive Worked Examples)
**ឧទាហរណ៍ ៖** ប្រូតុងមួយ ($q = +1.6 \\times 10^{-19}\\text{ C}, m = 1.67 \\times 10^{-27}\\text{ kg}$) បាញ់ចូលដោយកែង ($\\\\alpha = 90^\\circ$) ទៅក្នុងដែនម៉ាញេទិចស្មើ $B = 0.2\\text{ T}$ ដោយល្បឿន $v = 4 \\times 10^6\\text{ m/s}$។
1. គណនាកម្លាំងឡូរ៉ិន $F$ ដែលមានអំពើលើប្រូតុង។
2. គណនាកាំគន្លងរង្វង់ $R$ នៃចលនារបស់ប្រូតុង។

*ដំណោះស្រាយ ៖*
1. កម្លាំងឡូរ៉ិន ៖
   $$F = |q| v B \\sin(90^\\circ) = (1.6 \\times 10^{-19}) \\times (4 \\times 10^6) \\times 0.2 \\times 1 = 1.28 \\times 10^{-13}\\text{ N}$$
2. កាំគន្លងរង្វង់ ៖
   $$R = \\frac{m \\cdot v}{|q| \\cdot B} = \\frac{(1.67 \\times 10^{-27}) \\times (4 \\times 10^6)}{(1.6 \\times 10^{-19}) \\times 0.2} = \\frac{6.68 \\times 10^{-21}}{3.2 \\times 10^{-20}} \\approx 0.209\\text{ m} = 20.9\\text{ cm}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ភ្លេចត្រឡប់ទិសដៅសម្រាប់បន្ទុកអវិជ្ជមាន ៖** ចំពោះអេឡិចត្រុង ($q < 0$) ទិសដៅកម្លាំង $\\vec{F}$ ត្រូវតែ **ផ្ទុយពីទិសដៅបាតដៃ** នៃវិធានដៃស្តាំ។
- **ច្រឡំថាដែនម៉ាញេទិចបង្កើនល្បឿនបន្ទុក ៖** កម្លាំងម៉ាញេទិចកែងនឹង $\\vec{v}$ ជានិច្ច ដូច្នេះវា **មិនអាចផ្លាស់ប្តូរទំហំល្បឿន ឬថាមពលស៊ីនេទិច** របស់ភាគល្អិតបានទេ (វាប្តូរតែទិសដៅចលនាប៉ុណ្ណោះ)។

## ៥. ការអនុវត្តក្នុងជីវិតជាក់ស្តែង និង STEM (Real-World Applications)
- **ម៉ាស៊ីនវាស់ម៉ាសភាគល្អិត (Mass Spectrometer) ៖** បំបែកអ៊ីយ៉ុងតាមផលធៀបម៉ាសនិងបន្ទុក $m/q$ ដោយវាស់កាំគន្លង $R$។
- **ស៊ីក្លូត្រុង (Cyclotron) ៖** ប្រើដែនម៉ាញេទិចបង្វិលភាគល្អិតជាវង់មូលដើម្បីបង្កើនល្បឿនសម្រាប់វេជ្ជសាស្ត្រនុយក្លេអ៊ែរ។`,
    body_en: `## 1. Learning Objectives
- Characterize magnetic flux density B (Tesla).
- Calculate Lorentz force F = |q| v B sin α on moving charges.
- Apply the right-hand rule for positive and negative charges.
- Derive orbital radius R = mv / (|q|B) and period T = 2πm / (|q|B).

## 2. Core Content & Formulas
- Lorentz force: F = |q| v B sin α.
- Perpendicular injection yields uniform circular motion with R = mv / (|q|B).
- Magnetic forces do zero work; kinetic energy remains constant.

## 3. Worked Example
A proton (q = 1.6 x 10^-19 C, m = 1.67 x 10^-27 kg) injected at v = 4 x 10^6 m/s perpendicular to B = 0.2 T:
F = (1.6 x 10^-19)(4 x 10^6)(0.2) = 1.28 x 10^-13 N.
Radius R = (1.67 x 10^-27)(4 x 10^6) / (3.2 x 10^-20) = 0.209 m = 20.9 cm.

## 4. Common Pitfalls
- Reverse force direction for negatively charged particles like electrons.
- Magnetic forces only alter trajectory direction, never scalar speed or kinetic energy.

## 5. Applications
Mass spectrometry, particle accelerators (cyclotrons), and auroras.`,
  },
  {
    id: "les-g11-phys-05",
    grade: 11,
    sort_order: 5,
    title_km: "អាំងឌុចស្យុងអេឡិចត្រូម៉ាញេទិច និងច្បាប់ហ្វារ៉ាដេ",
    title_en: "Electromagnetic Induction & Faraday's Law",
    summary_km: "ភ្លុចម៉ាញេទិច Φ = B · S · cos θ ច្បាប់ហ្វារ៉ាដេ e = -ΔΦ / Δt ច្បាប់ឡិន្ស និងកម្លាំងអគ្គិសនីចលករ e = BLv",
    summary_en: "Magnetic flux Φ = B·S·cos θ (Weber), Faraday's law of induced EMF e = -dΦ/dt, Lenz's direction law, and moving rod EMF e = BLv",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g11-phys-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនាហ្វ្លុចម៉ាញេទិច $\\Phi = B \\cdot S \\cdot \\cos\\theta$ (ខ្នាតវ៉េប៊ែរ $\\text{Wb}$) កាត់ផ្ទៃសៀគ្វី។
- អនុវត្តច្បាប់ហ្វារ៉ាដេគណនាកម្លាំងអគ្គិសនីចលករអាំងឌ្វី $e = -\\frac{\\Delta\\Phi}{\\Delta t}$។
- អនុវត្តច្បាប់ឡិន្ស (Lenz's Law) កំណត់ទិសដៅនៃចរន្តអាំងឌ្វី។
- គណនាកម្លាំងអគ្គិសនីចលករលើរបារលោហៈផ្លាស់ទីកាត់ដែនម៉ាញេទិច $e = B \\cdot L \\cdot v$។

## ២. ខ្លឹមសារស្នូល (Core Content & Formulas)
1. **ហ្វ្លុចម៉ាញេទិច (Magnetic Flux $\\Phi$) ៖**
   $$\\Phi = N \\cdot B \\cdot S \\cdot \\cos(\\theta)$$
   - $\\Phi$ ៖ ហ្វ្លុចម៉ាញេទិច (វ៉េប៊ែរ $\\text{Wb}$)
   - $N$ ៖ ចំនួនជុំនៃរបុំខ្សែ
   - $B$ ៖ អាំងឌុចស្យុងម៉ាញេទិច ($\\text{T}$)
   - $S$ ៖ ផ្ទៃក្រឡារបុំខ្សែ ($\\text{m}^2$)
   - $\\theta = (\\vec{n}, \\vec{B})$ ៖ មុំរវាងវ៉ិចទ័រណរម៉ាល់នៃផ្ទៃ $\\vec{n}$ និងខ្សែដែន $\\vec{B}$
2. **ច្បាប់ហ្វារ៉ាដេ (Faraday's Law of Induction) ៖**
   $$e = -\\frac{\\Delta\\Phi}{\\Delta t}$$
   - $e$ ៖ កម្លាំងអគ្គិសនីចលករអាំងឌ្វី (វ៉ុល $\\text{V}$)
   - អាំងតង់ស៊ីតេចរន្តអាំងឌ្វី ៖ $I_i = \\frac{|e|}{R}$ (ដែល $R$ ជារេស៊ីស្តង់សៀគ្វី)
3. **ច្បាប់ឡិន្ស (Lenz's Law) ៖**
   - សញ្ញាដក ($-$) ក្នុងច្បាប់ហ្វារ៉ាដេបញ្ជាក់ពីច្បាប់ឡិន្ស ៖ **ចរន្តអាំងឌ្វីតែងតែបង្កើតដែនម៉ាញេទិចប្រឆាំងនឹងបម្រែបម្រួលហ្វ្លុចដែលបង្កើតវា**។
   - បើ $\\Phi$ កើនឡើង ៖ ដែនអាំងឌ្វី $\\vec{B}_i$ មានទិសដៅ **ច្រាស** នឹង $\\vec{B}$។
   - បើ $\\Phi$ ថយចុះ ៖ ដែនអាំងឌ្វី $\\vec{B}_i$ មានទិសដៅ **ស្រប** នឹង $\\vec{B}$។
4. **កម្លាំងអគ្គិសនីចលករលើរបារផ្លាស់ទី (Motional EMF) ៖**
   $$e = B \\cdot L \\cdot v$$
   - របារប្រវែង $L$ រអិលដោយល្បឿន $v$ កែងនឹងដែនម៉ាញេទិច $B$ បង្កើតតង់ស្យុងអាំងឌ្វី $e = BLv$។

## ៣. ឧទាហរណ៍គំរូ និងដំណោះស្រាយលម្អិត (Progressive Worked Examples)
**ឧទាហរណ៍ ៖** របុំខ្សែមួយមាន $N = 200$ ជុំ មានផ្ទៃក្រឡា $S = 50\\text{ cm}^2 = 50 \\times 10^{-4}\\text{ m}^2 = 5 \\times 10^{-3}\\text{ m}^2$ ដាក់កាត់កែងនឹងខ្សែដែនម៉ាញេទិច ($\\theta = 0^\\circ$)។ ដែនម៉ាញេទិចថយចុះពី $B_1 = 0.8\\text{ T}$ ទៅ $B_2 = 0.2\\text{ T}$ ក្នុងរយៈពេល $\\Delta t = 0.1\\text{ s}$។ រេស៊ីស្តង់របុំខ្សែគឺ $R = 4\\,\\Omega$។
1. គណនាបម្រែបម្រួលហ្វ្លុចម៉ាញេទិច $\\Delta\\Phi$។
2. គណនាកម្លាំងអគ្គិសនីចលករអាំងឌ្វី $e$ និងអាំងតង់ស៊ីតេចរន្ត $I_i$។

*ដំណោះស្រាយ ៖*
1. បម្រែបម្រួលហ្វ្លុចម៉ាញេទិច ៖
   $$\\Delta\\Phi = N \\cdot S \\cdot (B_2 - B_1) \\cos(0^\\circ) = 200 \\times (5 \\times 10^{-3}) \\times (0.2 - 0.8) \\times 1 = 1 \\times (-0.6) = -0.6\\text{ Wb}$$
2. កម្លាំងអគ្គិសនីចលករអាំងឌ្វី ៖
   $$e = -\\frac{\\Delta\\Phi}{\\Delta t} = -\\frac{-0.6}{0.1} = +6\\text{ V}$$
   អាំងតង់ស៊ីតេចរន្តអាំងឌ្វី ៖
   $$I_i = \\frac{e}{R} = \\frac{6}{4} = 1.5\\text{ A}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំមុំ $\\theta$ ៖** ប្រសិនបើប្រធានប្រាប់ថា «ដែន $\\vec{B}$ ស្របនឹងប្លង់របុំ» នោះ $\\vec{B} \\perp \\vec{n} \\implies \\theta = 90^\\circ \\implies \\Phi = 0$! $\\theta$ ត្រូវតែគិតធៀបនឹងវ៉ិចទ័រណរម៉ាល់ $\\vec{n}$ មិនមែនធៀបនឹងប្លង់របុំទេ។
- **យល់ច្រឡំថាមានដែន $B$ ធំគឺមានចរន្តអាំងឌ្វី ៖** បើទោះជា $B$ ធំប៉ុនណាក៏ដោយ បើ $B = \\text{ថេរ}$ គ្មានបម្រែបម្រួល ($\\Delta\\Phi = 0$) នោះគ្មានចរន្តអាំងឌ្វី ($e = 0$) កើតឡើងឡើយ!

## ៥. ការអនុវត្តក្នុងជីវិតជាក់ស្តែង និង STEM (Real-World Applications)
- **ម៉ាស៊ីនភ្លើង និងឌីណាម៉ូ (Electric Generators & Dynamos) ៖** បំប្លែងថាមពលមេកានិច (ទួរប៊ីនទឹក/ខ្យល់) ទៅជាថាមពលអគ្គិសនីតាមច្បាប់ហ្វារ៉ាដេ។
- **ចង្ក្រានអាំងឌុចស្យុង (Induction Cooktop) ៖** បង្កើតចរន្តហ្វូកូ (Eddy Currents) ក្នុងបាតឆ្នាំងដែកដើម្បីបង្កើតកម្តៅចម្អិនអាហារយ៉ាងរហ័ស និងសុវត្ថិភាព។`,
    body_en: `## 1. Learning Objectives
- Calculate magnetic flux Φ = B S cos θ (Weber).
- Apply Faraday's law of induction e = -ΔΦ / Δt.
- Deduce induced current direction using Lenz's law.
- Calculate motional EMF e = BLv for sliding conductors.

## 2. Core Content & Formulas
- Magnetic flux: Φ = N B S cos θ.
- Faraday's Law: e = -dΦ/dt.
- Induced current: I_i = |e| / R.
- Lenz's Law: Induced currents create opposing magnetic flux.
- Motional EMF: e = B L v.

## 3. Worked Example
For coil of N = 200 turns, S = 50 cm^2 = 5 x 10^-3 m^2 with B dropping from 0.8 T to 0.2 T in 0.1 s:
ΔΦ = 200(5 x 10^-3)(-0.6) = -0.6 Wb.
EMF e = -(-0.6 / 0.1) = +6 V.
Current I = 6 / 4 = 1.5 A.

## 4. Common Pitfalls
- Angle θ is measured relative to the surface NORMAL vector n, not the plane itself.
- High constant magnetic fields do not induce EMF; flux must change (dΦ/dt ≠ 0).

## 5. Applications
Hydroelectric turbine generators, bicycle dynamos, and induction cooktops.`,
  },

  // ============================================================================
  // GRADE 11 — CHEMISTRY (គីមីវិទ្យា)
  // ============================================================================
  {
    id: "les-g11-chem-01",
    grade: 11,
    sort_order: 1,
    title_km: "ស៊ីនេទិចគីមី និងល្បឿនប្រតិកម្ម",
    title_en: "Chemical Kinetics & Reaction Rates",
    summary_km: "ល្បឿនមធ្យមនៃការបាត់បង់ប្រតិករ និងការកកើតផល v = -Δ[A]/Δt = +Δ[P]/Δt កត្តាជះឥទ្ធិពលលើល្បឿន",
    summary_en: "Average and instantaneous reaction rate definitions, concentration curves, collision theory, and kinetic influencing factors",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-01" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- កំណត់និយមន័យល្បឿនមធ្យមនៃការបាត់បង់ប្រតិករ និងល្បឿនកកើតផលនៃប្រតិកម្មគីមី។
- សរសេរកន្សោមល្បឿនប្រតិកម្មទូទៅតាមទ្រឹស្តីស្តូស៊ូម៉ែត្រ។
- ពន្យល់ពីឥទ្ធិពលនៃកំហាប់ សីតុណ្ហភាព ផ្ទៃប៉ះ និងកាតាលីករតាមទ្រឹស្តីទង្គិច (Collision Theory)។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. និយមន័យល្បឿនប្រតិកម្ម
ចំពោះប្រតិកម្មទូទៅ៖ $aA + bB \\rightarrow cC + dD$
- ល្បឿនមធ្យមនៃការបាត់បង់ប្រតិករ $A$ (សញ្ញាដកបញ្ជាក់ពីការថយចុះកំហាប់)៖
  $$v(A) = -\\frac{\\Delta [A]}{\\Delta t} = -\\frac{[A]_2 - [A]_1}{t_2 - t_1}$$
- ល្បឿនមធ្យមនៃការកកើតផល $C$ (សញ្ញាបូកបញ្ជាក់ពីការកើនឡើងកំហាប់)៖
  $$v(C) = +\\frac{\\Delta [C]}{\\Delta t} = +\\frac{[C]_2 - [C]_1}{t_2 - t_1}$$
- ល្បឿនទូទៅនៃប្រតិកម្ម (គិតតាមមេគុណស្តូស៊ូម៉ែត្រ)៖
  $$v = -\\frac{1}{a}\\frac{\\Delta [A]}{\\Delta t} = -\\frac{1}{b}\\frac{\\Delta [B]}{\\Delta t} = +\\frac{1}{c}\\frac{\\Delta [C]}{\\Delta t} = +\\frac{1}{d}\\frac{\\Delta [D]}{\\Delta t}$$
- ខ្នាតអន្តរជាតិ (SI) នៃល្បឿនប្រតិកម្មគឺ $\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$ ឬ $M/s$ ($M = \\text{mol/L}$)។

### ២.២. កត្តាជះឥទ្ធិពលលើល្បឿនប្រតិកម្ម
1. **កំហាប់ប្រតិករ (Concentration) ៖** កាលណាកំហាប់កើនឡើង ចំនួនភាគល្អិតក្នុងមួយឯកតាមាឌកើនឡើង នាំឱ្យចំនួនទង្គិចប្រសិទ្ធភាពកើនឡើង $\\implies$ ល្បឿនប្រតិកម្មកើនឡើង។
2. **សីតុណ្ហភាព (Temperature) ៖** កាលណាសីតុណ្ហភាពកើនឡើង ថាមពលស៊ីនេទិចរបស់ម៉ូលេគុលកើនឡើង នាំឱ្យភាគរយម៉ូលេគុលដែលមានថាមពលធំជាងថាមពលសកម្មកម្ម ($E \\geq E_a$) កើនឡើង $\\implies$ ល្បឿនប្រតិកម្មកើនឡើងលឿន។
3. **ផ្ទៃប៉ះ (Surface Area) ៖** ចំពោះអង្គធាតុរឹង កាលណាកិនឱ្យម៉ដ្ឋ ផ្ទៃប៉ះកាន់តែធំ នាំឱ្យប្រតិកម្មកើតឡើងកាន់តែលឿន។
4. **កាតាលីករ (Catalyst) ៖** បន្ថយថាមពលសកម្មកម្ម $E_a$ នៃប្រតិកម្ម ដោយបង្កើតផ្លូវប្រតិកម្មថ្មី ដោយមិនផ្លាស់ប្តូររូបធាតុរបស់វាឡើយនៅពេលចប់ប្រតិកម្ម។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** គេឱ្យប្រតិកម្មបំបែកឌីអាសូតប៉ង់តុកស៊ីត៖
$$2\\text{N}_2\\text{O}_5(g) \\rightarrow 4\\text{NO}_2(g) + \\text{O}_2(g)$$
នៅខណៈ $t_1 = 0\\,\\text{s}$ កំហាប់ $[\\text{N}_2\\text{O}_5] = 0.20\\,\\text{mol/L}$។ នៅខណៈ $t_2 = 50\\,\\text{s}$ កំហាប់ $[\\text{N}_2\\text{O}_5] = 0.12\\,\\text{mol/L}$។
- ក. គណនាល្បឿនមធ្យមនៃការបាត់បង់ $\\text{N}_2\\text{O}_5$ ក្នុងចន្លោះពេល $0\\,\\text{s}$ ដល់ $50\\,\\text{s}$។
- ខ. ទាញរកល្បឿនកកើតឧស្ម័ន $\\text{NO}_2$ ក្នុងចន្លោះពេលដដែល។

**ដំណោះស្រាយជាជំហានៗ ៖**
- ក. ល្បឿនមធ្យមនៃការបាត់បង់ $\\text{N}_2\\text{O}_5$៖
  $$v(\\text{N}_2\\text{O}_5) = -\\frac{[\\text{N}_2\\text{O}_5]_2 - [\\text{N}_2\\text{O}_5]_1}{t_2 - t_1} = -\\frac{0.12 - 0.20}{50 - 0} = -\\frac{-0.08}{50} = 1.6 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$$
- ខ. តាមទំនាក់ទំនងស្តូស៊ូម៉ែត្រ៖
  $$v = \\frac{1}{2} v(\\text{N}_2\\text{O}_5) = \\frac{1}{4} v(\\text{NO}_2) \\implies v(\\text{NO}_2) = 2 \\times v(\\text{N}_2\\text{O}_5) = 2 \\times 1.6 \\times 10^{-3} = 3.2 \\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ភ្លេចសញ្ញាដកចំពោះប្រតិករ ៖** ល្បឿនប្រតិកម្មជាទំហំវិជ្ជមានជានិច្ច ($v > 0$) ដូច្នេះរូបមន្តប្រតិករត្រូវតែមានសញ្ញាដកពីមុខ $(-)$ ដើម្បីទូទាត់តម្លៃ $\\Delta [A] < 0$។
- **ភ្លេចចែកមេគុណស្តូស៊ូម៉ែត្រ ៖** ល្បឿនបាត់បង់ប្រតិករ ឬកកើតផលនីមួយៗមិនចាំបាច់ស្មើគ្នាទេ លើកលែងតែមេគុណស្មើគ្នា។ ដើម្បីរកល្បឿនប្រតិកម្មរួម $v$ ត្រូវចែកនឹងមេគុណរៀងៗខ្លួន។
- **ច្រឡំថាកាតាលីករផ្លាស់ប្តូរផលនៃប្រតិកម្ម ៖** កាតាលីករជួយឱ្យប្រតិកម្មដើរលឿនទៅដល់លំនឹងប៉ុណ្ណោះ វាមិនបង្កើនបរិមាណផលអតិបរមាឡើយ។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ការរក្សាទុកអាហារក្នុងទូទឹកកក ៖** បន្ថយសីតុណ្ហភាពធ្វើឱ្យល្បឿននៃប្រតិកម្មរលួយ និងការលូតលាស់នៃបាក់តេរីថយចុះយ៉ាងខ្លាំង ជួយឱ្យម្ហូបអាហារទុកបានយូរ។
- **កាតាលីទិកក្នុងបំពង់ផ្សែងរថយន្ត (Catalytic Converters) ៖** ប្រើលោហៈថ្លៃ (Pt, Pd, Rh) ជាកាតាលីករដើម្បីបំប្លែងឧស្ម័នពុល $\\text{CO}$ និង $\\text{NO}_x$ ទៅជា $\\text{CO}_2$ និង $\\text{N}_2$ ក្នុងរយៈពេលត្រឹមតែមួយពព្រិចភ្នែក។`,
    body_en: `## 1. Lesson Objectives
- Define average and instantaneous reaction rates for chemical reactants and products.
- Formulate the general reaction rate expression incorporating stoichiometric coefficients.
- Explain the macroscopic and microscopic effects of concentration, temperature, surface area, and catalysts using collision theory.

## 2. Core Theory
### 2.1 Reaction Rate Expressions
For a general reaction: $aA + bB \\rightarrow cC + dD$
- Rate of disappearance of reactant $A$:
  $$v(A) = -\\frac{\\Delta [A]}{\\Delta t} = -\\frac{[A]_2 - [A]_1}{t_2 - t_1}$$
- Rate of formation of product $C$:
  $$v(C) = +\\frac{\\Delta [C]}{\\Delta t} = +\\frac{[C]_2 - [C]_1}{t_2 - t_1}$$
- General reaction rate matching stoichiometry:
  $$v = -\\frac{1}{a}\\frac{\\Delta [A]}{\\Delta t} = +\\frac{1}{c}\\frac{\\Delta [C]}{\\Delta t}$$
- Units: $\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$ ($M/s$).

### 2.2 Kinetic Factors
1. **Concentration:** Higher concentration increases collisions per unit volume per second $\\implies$ higher rate.
2. **Temperature:** Increases average kinetic energy; the fraction of molecules with $E \\geq E_a$ grows exponentially.
3. **Surface Area:** Heterogeneous solid-liquid or solid-gas reactions accelerate with finely powdered solids.
4. **Catalyst:** Provides an alternative reaction path with lower activation energy $E_a$ without being consumed.

## 3. Step-by-Step Example
**Problem:** In the thermal decomposition $2\\text{N}_2\\text{O}_5(g) \\rightarrow 4\\text{NO}_2(g) + \\text{O}_2(g)$, the concentration of $\\text{N}_2\\text{O}_5$ decreases from $0.20\\,\\text{M}$ to $0.12\\,\\text{M}$ over $50\\,\\text{s}$.
- Find the rate of disappearance of $\\text{N}_2\\text{O}_5$.
- Determine the rate of appearance of $\\text{NO}_2$.

**Solution:**
- $v(\\text{N}_2\\text{O}_5) = -\\frac{0.12 - 0.20}{50} = 1.6 \\times 10^{-3}\\,\\text{M/s}$.
- $v(\\text{NO}_2) = 2 \\times v(\\text{N}_2\\text{O}_5) = 3.2 \\times 10^{-3}\\,\\text{M/s}$.

## 4. Common Pitfalls
- Omitting negative signs for reactant rates (reaction rates are strictly positive scalar values).
- Forgetting to multiply/divide by stoichiometric coefficients when converting between species rates.

## 5. Real-World Applications
- Food refrigeration slows down bacterial spoilage kinetics by depressing reaction rates.
- Automotive catalytic converters (platinum-rhodium beds) rapidly catalyze toxic CO and NOx combustion in milliseconds.`,
  },
  {
    id: "les-g11-chem-02",
    grade: 11,
    sort_order: 2,
    title_km: "សមតុល្យគីមី និងគោលការណ៍ Le Chatelier",
    title_en: "Chemical Equilibrium & Le Chatelier's Principle",
    summary_km: "ប្រតិកម្មទៅមក ថេរលំនឹង Kc និងឥទ្ធិពលនៃកំហាប់ សម្ពាធ និងសីតុណ្ហភាពតាមគោលការណ៍ Le Chatelier",
    summary_en: "Reversible reactions, dynamic equilibrium constant Kc, and Le Chatelier's stress response shifts under concentration, pressure, and temperature changes",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-02" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ស្វែងយល់ពីលក្ខណៈនៃប្រតិកម្មទៅមក និងសមតុល្យគីមីឌីណាមិច ($v_{\\text{ទៅ}} = v_{\\text{មក}}$)។
- សរសេរកន្សោម និងគណនាថេរលំនឹង $K_c$។
- ប្រើប្រាស់គោលការណ៍ Le Chatelier ដើម្បីទស្សន៍ទាយទិសដៅរំកិលលំនឹងនៅពេលប្រែប្រួលកំហាប់ សម្ពាធ និងសីតុណ្ហភាព។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. សមតុល្យគីមីឌីណាមិច
សមតុល្យគីមីកើតឡើងចំពោះប្រតិកម្មទៅមកក្នុងប្រព័ន្ធបិទ នៅពេលដែលល្បឿនប្រតិកម្មទៅមុខស្មើនឹងល្បឿនប្រតិកម្មត្រឡប់មកវិញ៖
$$v_{\\text{ទៅ}} = v_{\\text{មក}} \\neq 0$$
នៅពេលដល់លំនឹង កំហាប់នៃគ្រប់អង្គធាតុទាំងអស់នៅក្នុងប្រព័ន្ធលែងប្រែប្រួលទៀតហើយ។

### ២.២. ថេរលំនឹង ($K_c$)
ចំពោះប្រតិកម្មសមតុល្យទូទៅក្នុងសូលុយស្យុង ឬឧស្ម័ន៖
$$aA + bB \\rightleftharpoons cC + dD$$
កន្សោមថេរលំនឹងគិតជាកំហាប់ម៉ូល៖
$$K_c = \\frac{[C]^c \\cdot [D]^d}{[A]^a \\cdot [B]^b}$$
- ចំណាំ៖ អង្គធាតុរឹងសុទ្ធ (Solid) និងអង្គធាតុរាវសុទ្ធ (Pure Liquid/Solvent ដូចជា $\\text{H}_2\\text{O}$) មិនត្រូវបានដាក់ក្នុងកន្សោម $K_c$ ឡើយ ព្រោះកំហាប់របស់វាថេរ។
- តម្លៃ $K_c$ អាស្រ័យតែលើ **សីតុណ្ហភាព** តែមួយគត់។

### ២.៣. គោលការណ៍ Le Chatelier
នៅពេលប្រព័ន្ធមួយដែលស្ថិតក្នុងលំនឹងរងនូវការរំខានពីកត្តាខាងក្រៅ (កំហាប់ សម្ពាធ សីតុណ្ហភាព) ប្រព័ន្ធនោះនឹងរំកិលតាមទិសដៅណាដែល **ប្រឆាំងនឹងការរំខាននោះ**៖
1. **ការប្រែប្រួលកំហាប់ ៖**
   - បន្ថែមប្រតិករ (ឬដកផលចេញ) $\\implies$ លំនឹងរំកិលទៅ **ទិសដៅមុខ (បង្កើតផល)**។
   - បន្ថែមផល (ឬដកប្រតិករចេញ) $\\implies$ លំនឹងរំកិលទៅ **ទិសដៅបញ្ច្រាស (បង្កើតប្រតិករ)**។
2. **ការប្រែប្រួលសម្ពាធ (ចំពោះប្រព័ន្ធឧស្ម័ន) ៖**
   - បង្កើនសម្ពាធ (បន្ថយមាឌ) $\\implies$ លំនឹងរំកិលទៅរកទិសដៅដែលមាន **ចំនួនម៉ូលឧស្ម័នតិចជាង**។
   - បន្ថយសម្ពាធ (បង្កើនមាឌ) $\\implies$ លំនឹងរំកិលទៅរកទិសដៅដែលមាន **ចំនួនម៉ូលឧស្ម័នច្រើនជាង**។
3. **ការប្រែប្រួលសីតុណ្ហភាព ៖**
   - បង្កើនសីតុណ្ហភាព $\\implies$ លំនឹងរំកិលទៅរកទិសដៅ **ស្រូបកម្តៅ (Endothermic, $\\Delta H > 0$)**។
   - បន្ថយសីតុណ្ហភាព $\\implies$ លំនឹងរំកិលទៅរកទិសដៅ **បញ្ចេញកម្តៅ (Exothermic, $\\Delta H < 0$)**។
4. **កាតាលីករ ៖** មិនធ្វើឱ្យលំនឹងរំកិលទេ និងមិនធ្វើឱ្យតម្លៃ $K_c$ ប្រែប្រួលឡើយ គឺគ្រាន់តែជួយឱ្យប្រព័ន្ធឈានដល់លំនឹងបានលឿនជាងមុន។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ពិចារណាប្រតិកម្មសំយោគអាម៉ូញាក់តាមវិធី Haber-Bosch៖
$$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) \\quad (\\Delta H = -92\\,\\text{kJ/mol})$$
ចូរទស្សន៍ទាយទិសដៅរំកិលលំនឹងនៅពេល៖
1. បង្កើនសម្ពាធទៅលើប្រព័ន្ធ។
2. បង្កើនសីតុណ្ហភាព។
3. បូមយកឧស្ម័ន $\\text{NH}_3$ ចេញជាបន្តបន្ទាប់។

**ដំណោះស្រាយ ៖**
1. ចំនួនម៉ូលឧស្ម័នខាងឆ្វេងគឺ $1 + 3 = 4\\,\\text{mol}$ ឯខាងស្តាំគឺ $2\\,\\text{mol}$។ នៅពេលបង្កើនសម្ពាធ លំនឹងរំកិលទៅរកទិសដៅដែលមានចំនួនម៉ូលឧស្ម័នតិច គឺ **រំកិលទៅទិសដៅមុខ (បង្កើត $\\text{NH}_3$)**។
2. ប្រតិកម្មទៅមុខបញ្ចេញកម្តៅ ($\\Delta H < 0$)។ ដូច្នេះនៅពេលបង្កើនសីតុណ្ហភាព ប្រព័ន្ធនឹងរំកិលទៅទិសដៅស្រូបកម្តៅ គឺ **រំកិលទៅទិសដៅបញ្ច្រាស (បំបែក $\\text{NH}_3$)**។
3. នៅពេលដកផល $\\text{NH}_3$ ចេញ កំហាប់ផលថយចុះ ដូច្នេះប្រព័ន្ធ **រំកិលទៅទិសដៅមុខ** ដើម្បីបង្កើត $\\text{NH}_3$ បន្ថែម។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ដាក់អង្គធាតុរឹងចូលក្នុងកន្សោម $K_c$ ៖** ឧ. $\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g) \\implies K_c = [\\text{CO}_2]$ ប៉ុណ្ណោះ មិនមែន $\\frac{[\\text{CaO}][\\text{CO}_2]}{[\\text{CaCO}_3]}$ ឡើយ។
- **ច្រឡំឥទ្ធិពលសម្ពាធពេលចំនួនម៉ូលឧស្ម័នស្មើគ្នា ៖** ប្រសិនបើ $\\Delta n_{\\text{gas}} = 0$ (ដូចជា $\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)$) ការប្រែប្រួលសម្ពាធមិនធ្វើឱ្យលំនឹងរំកិលឡើយ។
- **គិតថាកាតាលីករផ្លាស់ប្តូរ $K_c$ ៖** មានតែកត្តាសីតុណ្ហភាពមួយគត់ដែលអាចកែប្រែតម្លៃលេខនៃ $K_c$ បាន។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ឧស្សាហកម្មជីគីមី Haber-Bosch ៖** ដើម្បីទទួលបានទិន្នផល $\\text{NH}_3$ ខ្ពស់បំផុត វិស្វករគីមីប្រើប្រាស់សម្ពាធខ្ពស់ខ្លាំង ($150-250\\,\\text{atm}$) និងបូមយក $\\text{NH}_3$ ចេញជាប្រចាំ។
- **ការផលិតអាស៊ីតស៊ុលផួរិច (Contact Process) ៖** សមតុល្យ $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$ ត្រូវបានបង្កើនទិន្នផលដោយប្រើអុកស៊ីសែនលើស និងកាតាលីករ $\\text{V}_2\\text{O}_5$។`,
    body_en: `## 1. Lesson Objectives
- Understand dynamic equilibrium states where forward and reverse reaction rates equalize ($v_f = v_r$).
- Formulate equilibrium expressions and calculate equilibrium constants $K_c$.
- Apply Le Chatelier's principle to predict shifts induced by concentration, pressure, and temperature changes.

## 2. Core Theory
### 2.1 Dynamic Equilibrium & $K_c$
For a general reversible system: $aA + bB \\rightleftharpoons cC + dD$
The equilibrium constant is given by:
$$K_c = \\frac{[C]^c \\cdot [D]^d}{[A]^a \\cdot [B]^b}$$
- Pure solids and pure liquid solvents are omitted from the expression.
- $K_c$ depends strictly on **temperature**.

### 2.2 Le Chatelier's Principle
When an equilibrium system is subjected to external stress, it shifts in the direction that counteracts the stress:
1. **Concentration:** Adding reactants shifts forward; removing products shifts forward.
2. **Pressure/Volume:** Increasing pressure shifts towards the side with fewer moles of gas.
3. **Temperature:** Increasing temperature favors the endothermic direction ($\\Delta H > 0$).
4. **Catalysts:** Accelerate both forward and reverse rates equally; do not change equilibrium composition or $K_c$.

## 3. Step-by-Step Example
**Problem:** For the Haber synthesis $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ with $\\Delta H = -92\\,\\text{kJ/mol}$, predict the shift when:
1. Pressure increases.
2. Temperature increases.
3. $\\text{NH}_3$ is continuously liquefied and removed.

**Solution:**
1. Left side has 4 gas moles, right side has 2 moles. Increasing pressure shifts to the side with fewer gas moles $\\implies$ **shifts right (favors $\\text{NH}_3$)**.
2. Exothermic forward reaction; raising temperature shifts in the endothermic direction $\\implies$ **shifts left**.
3. Removing product decreases $[\\text{NH}_3] \\implies$ **shifts right** to replenish ammonia.

## 4. Common Pitfalls
- Incorporating solid phases into equilibrium constant expressions.
- Expecting pressure shifts when gas mole counts are identical on both sides ($\\Delta n_g = 0$).

## 5. Real-World Applications
- Industrial ammonia Haber-Bosch synthesis utilizes high pressures ($200\\,\\text{atm}$) to drive equilibrium toward maximum fertilizer yield.
- Hemoglobin oxygenation in human blood shifts according to pulmonary oxygen partial pressure.`,
  },
  {
    id: "les-g11-chem-03",
    grade: 11,
    sort_order: 3,
    title_km: "គីមីសរីរាង្គ ៖ អ៊ីដ្រូកាបួឆ្អែត អាល់កាន (CnH2n+2)",
    title_en: "Organic Chemistry: Alkanes (CnH2n+2)",
    summary_km: "រូបមន្តទូទៅ CnH2n+2 ការហៅឈ្មោះតាម IUPAC អ៊ីសូមែទម្រង់ និងប្រតិកម្មជំនួសជាមួយ halogen",
    summary_en: "Alkane homologous series CnH2n+2, IUPAC systematic nomenclature, structural isomers, and free-radical substitution halogenation",
    xp_reward: 40,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-03" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- កំណត់លក្ខណៈនៃអ៊ីដ្រូកាបួឆ្អែត និងសរសេររូបមន្តទូទៅនៃអាល់កាន ($C_n H_{2n+2}$)។
- ហៅឈ្មោះអាល់កានខ្នែងតាមក្បួនអន្តរជាតិ IUPAC។
- សរសេររូបមន្តទម្រង់អ៊ីសូមែ និងសមីការប្រតិកម្មចំហេះ និងប្រតិកម្មជំនួសជាមួយហាឡូសែន។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. រូបមន្តទូទៅ និងស៊េរីអូម៉ូឡូក
អាល់កាន (Alkanes) គឺជាអ៊ីដ្រូកាបួឆ្អែត ដែលគ្រប់អាតូមកាបូនទាំងអស់ភ្ជាប់គ្នាដោយសម្ព័ន្ធកូវ៉ាឡង់ទោល (Single $\\sigma$ bonds)៖
$$C_n H_{2n+2} \\quad (n \\geq 1)$$
- $n = 1$ ៖ មេតាន (Methane, $\\text{CH}_4$)
- $n = 2$ ៖ អេតាន (Ethane, $\\text{C}_2\\text{H}_6$)
- $n = 3$ ៖ ប្រូប៉ាន (Propane, $\\text{C}_3\\text{H}_8$)
- $n = 4$ ៖ ប៊ុយតាន (Butane, $\\text{C}_4\\text{H}_{10}$)
- $n = 5$ ៖ ប៉ង់តាន (Pentane, $\\text{C}_5\\text{H}_{12}$)

### ២.២. ក្បួនហៅឈ្មោះតាម IUPAC ចំពោះអាល់កានខ្នែង
1. ជ្រើសរើស **ខ្សែច្រវាក់កាបូនដែលវែងជាងគេ** ជាខ្សែចម្បង។
2. ដាក់លេខរៀងលើអាតូមកាបូននៃខ្សែចម្បង ដោយចាប់ផ្តើមពីចុងម្ខាងណាដែល **នៅជិតខ្នែង (Substituent) ជាងគេ**។
3. បញ្ជាក់ទីតាំងខ្នែង + ឈ្មោះខ្នែងអាល់គីល (Alkyl group: មេទីល $-\\text{CH}_3$, អេទីល $-\\text{C}_2\\text{H}_5$) + ឈ្មោះខ្សែចម្បង។
4. បើមានខ្នែងដូចគ្នាជាច្រើន ប្រើបុព្វបទ di-, tri-, tetra- (ឧ. 2,2-dimethylpropane)។

### ២.៣. អ៊ីសូមែទម្រង់ (Structural Isomerism)
ចាប់ពី $n = 4$ ឡើងទៅ អាល់កានមានអ៊ីសូមែទម្រង់៖
- $C_4H_{10}$ មាន ២ អ៊ីសូមែ៖ ប៊ុយតានខ្សែត្រង់ និង 2-methylpropane (isobutane)។
- $C_5H_{12}$ មាន ៣ អ៊ីសូមែ៖ ប៉ង់តាន, 2-methylbutane (isopentane), និង 2,2-dimethylpropane (neopentane)។

### ២.៤. លក្ខណៈគីមីនៃអាល់កាន
1. **ប្រតិកម្មចំហេះសព្វ ៖** បញ្ចេញកម្តៅយ៉ាងច្រើន៖
   $$C_n H_{2n+2} + \\frac{3n+1}{2} \\text{O}_2 \\xrightarrow{\\Delta} n \\text{CO}_2 + (n+1) \\text{H}_2\\text{O} + Q$$
2. **ប្រតិកម្មជំនួសជាមួយហាឡូសែន (Halogenation) ៖** កើតឡើងក្រោមឥទ្ធិពលពន្លឺព្រះអាទិត្យ ឬកាំរស្មី UV៖
   $$\\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{\\text{UV}} \\text{CH}_3\\text{Cl} + \\text{HCl}$$
   (អាចបន្តរហូតដល់ $\\text{CH}_2\\text{Cl}_2$, $\\text{CHCl}_3$, និង $\\text{CCl}_4$)។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ចូរហៅឈ្មោះសមាសធាតុខាងក្រោមតាម IUPAC៖
$$\\text{CH}_3 - \\text{CH}(\\text{CH}_3) - \\text{CH}_2 - \\text{CH}_3$$
**ដំណោះស្រាយ ៖**
- ខ្សែចម្បងវែងជាងគេមានកាបូន ៤ ($n = 4$) ឈ្មោះថាប៊ុយតាន (Butane)។
- ចាប់ផ្តើមដាក់លេខពីខាងឆ្វេង ដើម្បីឱ្យខ្នែងនៅលេខតូចបំផុត៖
  - $\\text{C}_1$ គឺ $\\text{CH}_3$, $\\text{C}_2$ ភ្ជាប់នឹងខ្នែងមេទីល ($-\\text{CH}_3$), $\\text{C}_3$ គឺ $\\text{CH}_2$, $\\text{C}_4$ គឺ $\\text{CH}_3$។
- ឈ្មោះពេញ IUPAC គឺ ៖ **2-methylbutane**។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **រាប់ខ្សែចម្បងតែតាមបន្ទាត់ផ្ដេក ៖** ជួនកាលខ្សែវែងជាងគេកោងចុះក្រោម ឬឡើងលើ ត្រូវរាប់រកខ្សែវែងបំផុតពិតប្រាកដ។
- **ដាក់លេខបញ្ច្រាសទិស ៖** បើដាក់លេខពីចុងឆ្ងាយពីខ្នែង នឹងបានលេខតំណែងធំ (ឧ. ហៅ 3-methylbutane គឺខុស ត្រូវហៅ 2-methylbutane)។
- **ច្រឡំថាអាល់កានអាចបំបាត់ពណ៌ទឹកប្រូម ៖** អាល់កានជាអ៊ីដ្រូកាបួឆ្អែត មិនចូលរួមក្នុងប្រតិកម្មបូកជាមួយទឹកប្រូមក្នុងទីងងឹតឡើយ។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ឧស្ម័នចម្អិនអាហារ (LPG) ៖** ធុងហ្គាសដែលប្រើប្រាស់តាមផ្ទះក្នុងប្រទេសកម្ពុជា គឺជាល្បាយនៃឧស្ម័នប្រូប៉ាន ($C_3H_8$) និងប៊ុយតាន ($C_4H_{10}$) ដែលងាយបង្ហាប់ជាអង្គធាតុរាវ។
- **ប្រេងឥន្ធនៈសាំង និងម៉ាស៊ូត ៖** សាំងសម្រាប់យានយន្តមានសមាសធាតុសំខាន់ជាអាល់កានរាវពី $C_7$ ដល់ $C_9$ (ដូចជា octane)។`,
    body_en: `## 1. Lesson Objectives
- Define saturated hydrocarbons and master the alkane general formula $C_n H_{2n+2}$.
- Apply IUPAC systematic nomenclature to branched alkanes.
- Deduce structural isomers and formulate combustion and free-radical substitution reactions.

## 2. Core Theory
### 2.1 Homologous Series
Alkanes are saturated acyclic hydrocarbons containing exclusively single covalent $\\sigma$ bonds:
$$C_n H_{2n+2} \\quad (n \\geq 1)$$
Names: Methane ($CH_4$), Ethane ($C_2H_6$), Propane ($C_3H_8$), Butane ($C_4H_{10}$), Pentane ($C_5H_{12}$).

### 2.2 IUPAC Nomenclature Rules
1. Identify the longest continuous chain of carbon atoms as parent.
2. Number carbons sequentially from the end closest to the first branching substituent.
3. Specify locant number, hyphen, alkyl prefix (methyl, ethyl), and parent alkane name.
4. Use multiplier prefixes (di-, tri-) for identical substituents.

### 2.3 Structural Isomerism
Butane ($C_4H_{10}$) possesses 2 isomers: butane and 2-methylpropane.
Pentane ($C_5H_{12}$) possesses 3 isomers: pentane, 2-methylbutane, and 2,2-dimethylpropane.

### 2.4 Chemical Properties
- **Combustion:** High enthalpy release yielding $CO_2$ and $H_2O$.
- **Halogenation:** Photochemical substitution under UV irradiation: $\\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{h\\nu} \\text{CH}_3\\text{Cl} + \\text{HCl}$.

## 3. Step-by-Step Example
**Problem:** Name the branched alkane $\\text{CH}_3-\\text{CH}(\\text{CH}_3)-\\text{CH}_2-\\text{CH}_3$ using IUPAC rules.
**Solution:**
- Longest continuous carbon chain contains 4 carbons (butane).
- Numbering from left gives locant 2 to the methyl substituent.
- Systematic IUPAC name: **2-methylbutane**.

## 4. Common Pitfalls
- Assuming the longest chain is always horizontal without checking branches.
- Numbering from the wrong side resulting in higher substituent locants.
- Expecting alkanes to decolorize bromine water without UV light.

## 5. Real-World Applications
- Liquefied Petroleum Gas (LPG) canisters across Cambodian households consist of propane ($C_3H_8$) and butane ($C_4H_{10}$) blends.
- Liquid transportation fuels (gasoline octane ratings) are defined by branched alkane combustion characteristics.`,
  },
  {
    id: "les-g11-chem-04",
    grade: 11,
    sort_order: 4,
    title_km: "គីមីសរីរាង្គ ៖ អាល់សែន និងអាល់ស៊ីន",
    title_en: "Unsaturated Hydrocarbons: Alkenes & Alkynes",
    summary_km: "សម្ព័ន្ធពីរ CnH2n (អាល់សែន) សម្ព័ន្ធបី CnH2n-2 (អាល់ស៊ីន) ប្រតិកម្មបូក និងច្បាប់ម៉ាកូនិកូវ",
    summary_en: "Unsaturated double bond alkenes CnH2n, triple bond alkynes CnH2n-2, bromine water addition test, and Markovnikov's regioselectivity rule",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-04" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- កំណត់សម្ព័ន្ធមិនឆ្អែត សម្ព័ន្ធពីរ ($C=C$) នៃអាល់សែន និងសម្ព័ន្ធបី ($C\\equiv C$) នៃអាល់ស៊ីន។
- សរសេរសមីការប្រតិកម្មបូក ($H_2, Br_2, H_2O, HX$) លើអាល់សែន និងអាល់ស៊ីន។
- អនុវត្តច្បាប់ម៉ាកូនិកូវ (Markovnikov's Rule) ដើម្បីកំណត់ផលចម្បងនៃប្រតិកម្មបូកមិនស៊ីមេទ្រី។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. រូបមន្តទូទៅ
- **អាល់សែន (Alkenes) ៖** $C_n H_{2n}$ ($n \\geq 2$) មានសម្ព័ន្ធពីរ $C=C$ (១ សម្ព័ន្ធ $\\sigma$ និង ១ សម្ព័ន្ធ $\\pi$)។ ឧ. អេទីឡែន (Ethene, $\\text{C}_2\\text{H}_4$), ប្រូពែន (Propene, $\\text{C}_3\\text{H}_6$)។
- **អាល់ស៊ីន (Alkynes) ៖** $C_n H_{2n-2}$ ($n \\geq 2$) មានសម្ព័ន្ធបី $C\\equiv C$ (១ សម្ព័ន្ធ $\\sigma$ និង ២ សម្ព័ន្ធ $\\pi$)។ ឧ. អាសេទីឡែន (Ethyne, $\\text{C}_2\\text{H}_2$), ប្រូពីន (Propyne, $\\text{C}_3\\text{H}_4$)។

### ២.២. ប្រតិកម្មបូកលក្ខណៈ (Addition Reactions)
ដោយសារសម្ព័ន្ធ $\\pi$ មានថាមពលខ្សោយ ងាយនឹងដាច់ អាល់សែន និងអាល់ស៊ីនងាយចូលរួមក្នុងប្រតិកម្មបូក៖
1. **ប្រតិកម្មបូកទឹកប្រូម (Bromine Water Test) ៖** ប្រើសម្រាប់សម្គាល់អ៊ីដ្រូកាបួមិនឆ្អែត (ធ្វើឱ្យពណ៌ក្រហមត្នោតនៃទឹកប្រូមប្រែជាគ្មានពណ៌ភ្លាមៗ)៖
   $$\\text{CH}_2=\\text{CH}_2 + \\text{Br}_2 \\rightarrow \\text{CH}_2\\text{Br}-\\text{CH}_2\\text{Br} \\quad (\\text{1,2-dibromoethane គ្មានពណ៌})$$
2. **ប្រតិកម្មអ៊ីដ្រូសែនកម្ម (Hydrogenation) ៖**
   $$\\text{CH}_2=\\text{CH}_2 + \\text{H}_2 \\xrightarrow{\\text{Ni}, \\Delta} \\text{CH}_3-\\text{CH}_3$$
3. **ប្រតិកម្មបូកទឹក (Hydration) ៖** បង្កើតបានជាអាល់កុល៖
   $$\\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}_2\\text{SO}_4} \\text{CH}_3-\\text{CH}_2\\text{OH}$$

### ២.៣. ច្បាប់ម៉ាកូនិកូវ (Markovnikov's Rule)
នៅពេលបូកសមាសធាតុមិនស៊ីមេទ្រី ($HX$ ឬ $H_2O$) ទៅលើអាល់សែនមិនស៊ីមេទ្រី អាតូមអ៊ីដ្រូសែន ($H$) នឹងចូលទៅភ្ជាប់ជាមួយ **កាបូននៃសម្ព័ន្ធពីរណាដែលមានចំនួនអាតូមអ៊ីដ្រូសែនច្រើនជាង** (Rich gets richer) ហើយ $X$ ឬ $-OH$ ចូលភ្ជាប់ជាមួយកាបូនណាដែលមានអ៊ីដ្រូសែនតិចជាង ដើម្បីបង្កើតផលចម្បង (Major product)។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** សរសេរសមីការប្រតិកម្មបូករវាងប្រូពែន (Propene) ជាមួយអ៊ីដ្រូសែនប្រូមីត ($\\text{HBr}$) និងកំណត់ផលចម្បង។
$$\\text{CH}_3 - \\text{CH}=\\text{CH}_2 + \\text{HBr} \\rightarrow ?$$

**ដំណោះស្រាយ ៖**
- ពិនិត្យកាបូននៃសម្ព័ន្ធពីរ៖
  - កាបូនទី ១ ($=\\text{CH}_2$) មាន $2\\text{H}$
  - កាបូនទី ២ ($-\\text{CH}=$) មាន $1\\text{H}$
- តាមច្បាប់ម៉ាកូនិកូវ $H$ ចូលទៅភ្ជាប់កាបូនទី ១ ($=\\text{CH}_2 \\to -\\text{CH}_3$) ហើយ $\\text{Br}$ ចូលទៅភ្ជាប់កាបូនទី ២ ($-\\text{CH}- \\to -\\text{CH(Br)}-$):
  $$\\text{CH}_3-\\text{CH}=\\text{CH}_2 + \\text{HBr} \\rightarrow \\text{CH}_3-\\text{CHBr}-\\text{CH}_3 \\quad (\\text{2-bromopropane ផលចម្បង})$$
  ផលបន្ទាប់បន្សំគឺ 1-bromopropane (បរិមាណតិចតួច)។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **អនុវត្តច្បាប់ម៉ាកូនិកូវលើអាល់សែនស៊ីមេទ្រី ៖** បើអាល់សែនស៊ីមេទ្រី (ដូចជា But-2-ene $\\text{CH}_3-\\text{CH}=\\text{CH}-\\text{CH}_3$) ផលទាំងសងខាងគឺដូចគ្នា គ្មានផលចម្បង ឬបន្ទាប់បន្សំឡើយ។
- **ច្រឡំផលិតផលបូកទឹកប្រូមលើអាល់ស៊ីន ៖** អាល់ស៊ីនមានសម្ព័ន្ធបី ដូច្នេះវាត្រូវការ $2\\,\\text{mol}$ នៃ $\\text{Br}_2$ ក្នុងប្រតិកម្មបូកសព្វ (បង្កើតជាតេត្រាប្រូម៉ូ)។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ឧស្ម័នបំភ្លឺ និងផ្សារដែក (Oxy-Acetylene Welding) ៖** អាសេទីឡែន ($C_2H_2$) ឆេះជាមួយអុកស៊ីសែនបរិសុទ្ធផ្តល់សីតុណ្ហភាពអណ្តាតភ្លើងលើសពី $3000^\\circ\\text{C}$ ដែលប្រើសម្រាប់ផ្សារ និងកាត់ដែកថែប។
- **ការទុំផ្លែឈើ និងឧស្សាហកម្មផ្លាស្ទិក ៖** អេទីឡែន ($C_2H_4$) ជាអ័រម៉ូនរុក្ខជាតិជំរុញការទុំនៃផ្លែចេក និងស្វាយ ហើយជាម៉ូណូមែសម្រាប់ផលិតប៉ូលីអេទីឡែន (PE plastic)។`,
    body_en: `## 1. Lesson Objectives
- Characterize unsaturated bonds in alkenes ($C=C$) and alkynes ($C\\equiv C$).
- Formulate electrophilic addition reactions ($H_2, Br_2, H_2O, HX$).
- Apply Markovnikov's rule to determine the regioselective major product in asymmetric alkene additions.

## 2. Core Theory
### 2.1 General Formulas
- **Alkenes:** $C_n H_{2n}$ ($n \\geq 2$) containing one double bond ($1\\sigma + 1\\pi$). E.g., Ethene ($C_2H_4$), Propene ($C_3H_6$).
- **Alkynes:** $C_n H_{2n-2}$ ($n \\geq 2$) containing one triple bond ($1\\sigma + 2\\pi$). E.g., Ethyne / Acetylene ($C_2H_2$).

### 2.2 Addition Reactions
1. **Bromine Water Decolorization:** Diagnostic test for unsaturation:
   $$\\text{CH}_2=\\text{CH}_2 + \\text{Br}_2 \\rightarrow \\text{CH}_2\\text{Br}-\\text{CH}_2\\text{Br} \\quad (\\text{colorless 1,2-dibromoethane})$$
2. **Hydrogenation:** Catalytic saturation to alkanes over Ni/Pt catalysts.
3. **Hydration:** Addition of water across double bonds under acid catalysis yielding alcohols.

### 2.3 Markovnikov's Regioselectivity
When an unsymmetrical reagent $HX$ adds to an unsymmetrical alkene, the acidic hydrogen attaches to the double-bonded carbon bearing the greater number of hydrogen atoms, while the halide $X$ bonds to the more substituted carbon.

## 3. Step-by-Step Example
**Problem:** Formulate the addition of $\\text{HBr}$ to propene and identify the major product.
**Solution:**
- Propene has an asymmetric double bond: $C_1$ has $2\\text{H}$, $C_2$ has $1\\text{H}$.
- Applying Markovnikov's rule, $H^+$ attaches to $C_1$ and $Br^-$ attaches to $C_2$:
  $$\\text{CH}_3-\\text{CH}=\\text{CH}_2 + \\text{HBr} \\rightarrow \\text{CH}_3-\\text{CHBr}-\\text{CH}_3 \\quad (\\text{2-bromopropane, major})$$

## 4. Common Pitfalls
- Misapplying Markovnikov's rule to symmetrical alkenes where both alkene carbons are identically substituted.
- Forgetting that complete saturation of an alkyne requires 2 molar equivalents of halogen or hydrogen.

## 5. Real-World Applications
- High-temperature oxy-acetylene torch welding ($>3000^\\circ\\text{C}$) utilizes acetylene combustion.
- Ethene gas accelerates fruit ripening in agriculture and serves as monomer for polyethylene plastic production.`,
  },
  {
    id: "les-g11-chem-05",
    grade: 11,
    sort_order: 5,
    title_km: "អាល់កុល ៖ ចំណាត់ថ្នាក់ លក្ខណៈគីមី និងអុកស៊ីតកម្ម",
    title_en: "Alcohols: Classification, Properties & Oxidation",
    summary_km: "បង្គុំមុខងារអ៊ីដ្រុកស៊ីល -OH ថ្នាក់អាល់កុល (ថ្នាក់ I, II, III) សម្ព័ន្ធអ៊ីដ្រូសែន និងប្រតិកម្មអុកស៊ីតកម្ម",
    summary_en: "Hydroxyl functional group -OH, primary/secondary/tertiary alcohol classification, intermolecular hydrogen bonding, and oxidation pathways",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-05" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- កំណត់បង្គុំមុខងារអ៊ីដ្រុកស៊ីល ($-OH$) និងបែងចែកថ្នាក់អាល់កុល (ថ្នាក់ទី I, II, III)។
- ពន្យល់ពីចំណុចរំពុះខ្ពស់ និងភាពរលាយក្នុងទឹកនៃអាល់កុលដោយសារសម្ព័ន្ធអ៊ីដ្រូសែន។
- សរសេរសមីការប្រតិកម្មជាមួយលោហៈសកម្ម និងប្រតិកម្មអុកស៊ីតកម្មកម្រិតស្រាលនៃអាល់កុលតាមថ្នាក់នីមួយៗ។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. រូបមន្តទូទៅ និងចំណាត់ថ្នាក់អាល់កុល
អាល់កុល (Alcohols) ជាសមាសធាតុសរីរាង្គដែលមានបង្គុំមុខងារ **អ៊ីដ្រុកស៊ីល ($-OH$)** ភ្ជាប់ផ្ទាល់នឹងអាតូមកាបូនឆ្អែត ($sp^3$)៖
$$R-OH \\quad \\text{ឬ} \\quad C_n H_{2n+1}OH$$
ចំណាត់ថ្នាក់តាមចំនួនរ៉ាឌីកាល់អាល់គីលភ្ជាប់នឹងកាបូនបង្គុំមុខងារ ($C-\\alpha$)៖
1. **អាល់កុលថ្នាក់ទី I (Primary, $1^\\circ$) ៖** $C-\\alpha$ ភ្ជាប់នឹងកាបូន ១ ទៀត៖ $R-\\text{CH}_2-\\text{OH}$ (ឧ. អេតាណុល $\\text{CH}_3\\text{CH}_2\\text{OH}$)។
2. **អាល់កុលថ្នាក់ទី II (Secondary, $2^\\circ$) ៖** $C-\\alpha$ ភ្ជាប់នឹងកាបូន ២ ទៀត៖ $R-\\text{CH(OH)}-R'$ (ឧ. ប្រូប៉ង់-2-អូល $\\text{CH}_3-\\text{CH(OH)}-\\text{CH}_3$)។
3. **អាល់កុលថ្នាក់ទី III (Tertiary, $3^\\circ$) ៖** $C-\\alpha$ ភ្ជាប់នឹងកាបូន ៣ ទៀត៖ $R_3\\text{C}-\\text{OH}$ (ឧ. 2-មេទីលប្រូប៉ង់-2-អូល)។

### ២.២. លក្ខណៈរូបវិទ្យា
- ម៉ូលេគុលអាល់កុលអាចបង្កើត **សម្ព័ន្ធអ៊ីដ្រូសែនអន្តរម៉ូលេគុល** រវាងគ្នាបាន ធ្វើឱ្យវាមានចំណុចរំពុះខ្ពស់ជាងអាល់កាន និងអេទែដែលមានម៉ាសម៉ូលប្រហាក់ប្រហែលគ្នា។
- អាល់កុលខ្សែខ្លី ($C_1 \\to C_3$) រលាយក្នុងទឹកគ្មានកម្រិត ដោយសារបង្កើតសម្ព័ន្ធអ៊ីដ្រូសែនជាមួយម៉ូលេគុលទឹក។

### ២.៣. លក្ខណៈគីមីនៃអាល់កុល
1. **ប្រតិកម្មជាមួយលោហៈសកម្ម (Na, K) ៖** បញ្ចេញឧស្ម័នអ៊ីដ្រូសែន $\\text{H}_2$៖
   $$2R-\\text{OH} + 2\\text{Na} \\rightarrow 2R-\\text{ONa} + \\text{H}_2 \\uparrow$$
2. **ប្រតិកម្មអុកស៊ីតកម្មកម្រិតស្រាល (Mild Oxidation ជាមួយ $\\text{KMnO}_4$ ឬ $\\text{K}_2\\text{Cr}_2\\text{O}_7$ ក្នុងមជ្ឈដ្ឋានអាស៊ីត) ៖**
   - **អាល់កុលថ្នាក់ទី I ៖** $\\rightarrow$ អាល់ដេអ៊ីត $\\rightarrow$ អាស៊ីតកាបុកស៊ីលិច
     $$\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{[O]} \\text{CH}_3\\text{CHO} \\xrightarrow{[O]} \\text{CH}_3\\text{COOH}$$
   - **អាល់កុលថ្នាក់ទី II ៖** $\\rightarrow$ សេតូន (Ketone)
     $$\\text{CH}_3-\\text{CH(OH)}-\\text{CH}_3 \\xrightarrow{[O]} \\text{CH}_3-\\text{CO}-\\text{CH}_3 + \\text{H}_2\\text{O}$$
   - **អាល់កុលថ្នាក់ទី III ៖** គ្មានប្រតិកម្មអុកស៊ីតកម្មក្នុងលក្ខខណ្ឌស្រាលឡើយ (ព្រោះគ្មានអាតូម $H$ នៅលើកាបូន $C-\\alpha$)។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** សារធាតុសរីរាង្គ $A$ មានរូបមន្តដុល $C_3H_8O$។ នៅពេលអុកស៊ីតកម្មស្រាល $A$ ជាមួយ $\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+$ គេទទួលបានសមាសធាតុ $B$ ដែលមិនអាចរងអុកស៊ីតកម្មបន្តទៀតឡើយ ហើយ $B$ ជាសេតូន។
- ក. កំណត់រូបមន្តស្ថាបត្យកម្ម និងហៅឈ្មោះ $A$ និង $B$។

**ដំណោះស្រាយ ៖**
- ដោយសារ $B$ ជាសេតូន នាំឱ្យ $A$ ត្រូវតែជា **អាល់កុលថ្នាក់ទី II**។
- រូបមន្តស្ថាបត្យកម្មនៃ $A$ ($C_3H_8O$) គឺ៖
  $$\\text{CH}_3 - \\text{CH(OH)} - \\text{CH}_3 \\quad (\\text{ប្រូប៉ង់-2-អូល ឬ Propan-2-ol})$$
- សមាសធាតុ $B$ គឺសេតូន៖
  $$\\text{CH}_3 - \\text{CO} - \\text{CH}_3 \\quad (\\text{ប្រូប៉ាណូន ឬ អាសេតូន})$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថាអាល់កុលមានលក្ខណៈបាសដូច $\\text{NaOH}$ ៖** បង្គុំ $-OH$ ក្នុងអាល់កុលភ្ជាប់ដោយសម្ព័ន្ធកូវ៉ាឡង់ វាមិនបែកខ្ញែកជាអ៊ីយ៉ុង $\\text{OH}^-$ ក្នុងទឹកឡើយ ដូច្នេះសូលុយស្យុងអាល់កុលមាន pH ណឺត។
- **ព្យាយាមអុកស៊ីតកម្មអាល់កុលថ្នាក់ទី III ៖** អាល់កុលថ្នាក់ទី III មិនអាចរងអុកស៊ីតកម្មស្រាលបានទេ ព្រោះកាបូនផ្ទុក $-OH$ គ្មានអ៊ីដ្រូសែន។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **អាល់កុលសម្លាប់មេរោគ ៧០% ៖** អេតាណុល ឬអ៊ីសូប្រូពីលអាល់កុល កំហាប់ $70\\%$ មានប្រសិទ្ធភាពជ្រាបចូលបំផ្លាញភ្នាសកោសិកាបាក់តេរី និងវីរុសបានល្អបំផុត។
- **ប្រេងឥន្ធនៈជីវៈ (Gasohol E10) ៖** ល្បាយអេតាណុល ១០% ជាមួយសាំងធម្មតា ជួយកាត់បន្ថយការបំភាយឧស្ម័នផ្ទះកញ្ចក់។`,
    body_en: `## 1. Lesson Objectives
- Identify the hydroxyl functional group ($-OH$) and classify primary ($1^\\circ$), secondary ($2^\\circ$), and tertiary ($3^\\circ$) alcohols.
- Explain elevated boiling points and water miscibility through intermolecular hydrogen bonding.
- Formulate active metal reactions and differentiate oxidation behaviors across alcohol classes.

## 2. Core Theory
### 2.1 Classification
Alcohols possess a hydroxyl group bonded to a saturated $sp^3$ carbon ($R-OH$):
1. **Primary ($1^\\circ$):** $C-\\alpha$ attached to 1 alkyl group ($R-\\text{CH}_2\\text{OH}$). E.g., Ethanol.
2. **Secondary ($2^\\circ$):** $C-\\alpha$ attached to 2 alkyl groups ($R-\\text{CH(OH)}-R'$). E.g., Propan-2-ol.
3. **Tertiary ($3^\\circ$):** $C-\\alpha$ attached to 3 alkyl groups ($R_3\\text{C}-\\text{OH}$). E.g., 2-methylpropan-2-ol.

### 2.2 Physical Properties & Hydrogen Bonding
Intermolecular hydrogen bonds ($R-O-H \\cdots O(H)-R$) yield high boiling points and complete water solubility for low molar mass alcohols ($C_1 - C_3$).

### 2.3 Chemical Properties & Oxidation Pathways
1. **Active Metals:** $2ROH + 2Na \\rightarrow 2RONa + H_2 \\uparrow$.
2. **Mild Oxidation:**
   - $1^\\circ$ Alcohol $\\xrightarrow{[O]} \\text{Aldehyde} \\xrightarrow{[O]} \\text{Carboxylic acid}$.
   - $2^\\circ$ Alcohol $\\xrightarrow{[O]} \\text{Ketone}$.
   - $3^\\circ$ Alcohol $\\xrightarrow{[O]} \\text{No reaction}$ (no $\\alpha$-hydrogen).

## 3. Step-by-Step Example
**Problem:** An alcohol of formula $C_3H_8O$ oxidizes to give a ketone. Identify and name the precursor alcohol.
**Solution:**
- Ketones are exclusively synthesized by oxidizing secondary ($2^\\circ$) alcohols.
- The only secondary 3-carbon alcohol is **propan-2-ol** ($\\text{CH}_3\\text{CH(OH)}\\text{CH}_3$).

## 4. Common Pitfalls
- Mistaking covalent organic $-OH$ for basic hydroxide ions (alcohols do not dissociate to form basic solutions).
- Attempting to oxidize tertiary alcohols under mild conditions.

## 5. Real-World Applications
- 70% ethanol/isopropanol formulations serve as clinical hospital disinfectants.
- Bio-ethanol (E10) fuel blending decreases fossil carbon footprint in combustion engines.`,
  },

  // ============================================================================
  // GRADE 11 — BIOLOGY (ជីវវិទ្យា)
  // ============================================================================
  {
    id: "les-g11-bio-01",
    grade: 11,
    sort_order: 1,
    title_km: "រស្មីសំយោគស៊ីជម្រៅ ៖ ដំណាក់កាលពន្លឺ និងវដ្ត Calvin",
    title_en: "Deep Photosynthesis: Light Reactions & Calvin Cycle",
    summary_km: "ទីឡាកូអ៊ីត ផូតូស៊ីស្ទែម II និង I ការបំបែកទឹកដោយពន្លឺ NADPH និងការផលិតគ្លុយកូសក្នុងស្ត្រូម៉ា",
    summary_en: "Thylakoid light-dependent ATP/NADPH photolysis and stroma light-independent Calvin cycle (RuBisCO fixation)",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-01" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ពិពណ៌នាអំពីរចនាសម្ព័ន្ធក្លរ៉ូប្លាស និងទីតាំងកើតឡើងនៃដំណាក់កាលពន្លឺ និងវដ្ត Calvin។
- ពន្យល់ពីយន្តការបំបែកម៉ូលេគុលទឹក (Photolysis) និងការបង្កើត ATP ព្រមទាំង NADPH។
- រៀបរាប់ពីដំណាក់កាលទាំង ៣ នៃវដ្ត Calvin (Carbon fixation, Reduction, Regeneration of RuBP) និងតួនាទីអង់ស៊ីម RuBisCO។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. សមីការទូទៅនៃរស្មីសំយោគ
$$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{ពន្លឺព្រះអាទិត្យ, ក្លរ៉ូភីល}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$$

### ២.២. ដំណាក់កាលពន្លឺ (Light-Dependent Reactions)
កើតឡើងនៅលើ **ភ្នាសទីឡាកូអ៊ីត (Thylakoid Membrane)** ក្នុងក្លរ៉ូប្លាស៖
1. **ការស្រូបថាមពលពន្លឺ ៖** ក្លរ៉ូភីលក្នុង Photosystem II (P680) ស្រូបហ្វូតុងពន្លឺ ធ្វើឱ្យអេឡិចត្រុងមានថាមពលខ្ពស់លោតចេញ។
2. **ការបំបែកម៉ូលេគុលទឹកដោយពន្លឺ (Photolysis of Water) ៖**
   $$2\\text{H}_2\\text{O} \\rightarrow 4\\text{H}^+ + 4e^- + \\text{O}_2 \\uparrow$$
   (ឧស្ម័នអុកស៊ីសែន $\\text{O}_2$ ត្រូវបានបញ្ចេញទៅក្នុងបរិយាកាសតាមស្តូម៉ាត)។
3. **ការសំយោគ ATP និង NADPH ៖** លំហូរអេឡិចត្រុងតាមច្រវាក់ដឹកនាំអេឡិចត្រុងបូមប្រូតុង $\\text{H}^+$ ចូលក្នុងលូមែនទីឡាកូអ៊ីត បង្កើតជម្រាលកំហាប់ជំរុញអង់ស៊ីម **ATP Synthase** ឱ្យសំយោគ $\\text{ATP}$ ហើយ $\\text{NADP}^+$ ចាប់យកអេឡិចត្រុងក្លាយជា $\\text{NADPH}$។

### ២.៣. ដំណាក់កាលងងឹត ឬ វដ្ត Calvin (Light-Independent Reactions)
កើតឡើងនៅក្នុង **ស្ត្រូម៉ា (Stroma)** នៃក្លរ៉ូប្លាស ដោយមិនត្រូវការពន្លឺផ្ទាល់ឡើយ ប៉ុន្តែត្រូវការ $\\text{ATP}$ និង $\\text{NADPH}$ ពីដំណាក់កាលពន្លឺ៖
1. **ការចាប់យកកាបូន (Carbon Fixation) ៖** អង់ស៊ីម **RuBisCO** ចងភ្ជាប់ម៉ូលេគុល $\\text{CO}_2$ ជាមួយស្ករ 5-កាបូន RuBP (Ribulose 1,5-bisphosphate) បង្កើតបានជាសមាសធាតុ 3-PGA។
2. **ដំណាក់កាលរេដុកម្ម (Reduction) ៖** 3-PGA ប្រើប្រាស់ ATP និង NADPH ដើម្បីក្លាយជាស្ករទ្រីអូស **G3P (Glyceraldehyde 3-phosphate)**។
3. **ការបង្កើត RuBP ឡើងវិញ (Regeneration of RuBP) ៖** ម៉ូលេគុល G3P ភាគច្រើនត្រូវបានបម្លែងឡើងវិញជា RuBP ដើម្បីបន្តវដ្ត រីឯ G3P សល់ត្រូវបានប្រើដើម្បីសំយោគគ្លុយកូស ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) និងម្សៅ។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ដើម្បីសំយោគម៉ូលេគុលគ្លុយកូសមួយ ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) តើវដ្ត Calvin ត្រូវបង្វិលប៉ុន្មានជុំ និងត្រូវការម៉ូលេគុល $\\text{CO}_2$, $\\text{ATP}$, និង $\\text{NADPH}$ ចំនួនប៉ុន្មាន?

**ដំណោះស្រាយ ៖**
- គ្លុយកូសមួយម៉ូលេគុលមានកាបូន ៦ ($6\\text{C}$)។
- វដ្ត Calvin មួយជុំចាប់យក $\\text{CO}_2$ មួយ ($1\\text{C}$) ដូច្នេះដើម្បីបានគ្លុយកូសមួយម៉ូលេគុល វដ្ត Calvin ត្រូវដំណើរការ **៦ ជុំ** (ឬចាប់យក $6\\,\\text{CO}_2$)។
- ក្នុង ៦ ជុំនោះ តម្រូវការថាមពលគីមីសរុបគឺ៖
  - **$6\\,\\text{CO}_2$**
  - **$18\\,\\text{ATP}$**
  - **$12\\,\\text{NADPH}$**
- បង្កើតបានម៉ូលេគុលគ្លុយកូសសុទ្ធ ១ ម៉ូលេគុល ($1\\,\\text{C}_6\\text{H}_{12}\\text{O}_6$)។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថាដំណាក់កាលងងឹតកើតឡើងតែពេលយប់ ៖** ពាក្យថា "ដំណាក់កាលងងឹត" មានន័យថាមិនត្រូវការថាមពលពន្លឺព្រះអាទិត្យផ្ទាល់ ប៉ុន្តែវាកើតឡើងនៅពេលថ្ងៃ ព្រោះវាត្រូវការ $\\text{ATP}$ និង $\\text{NADPH}$ ស្រស់ៗដែលទើបផលិតបានពីដំណាក់កាលពន្លឺ។
- **ច្រឡំប្រភពនៃ $\\text{O}_2$ ៖** ឧស្ម័នអុកស៊ីសែនដែលរុក្ខជាតិបញ្ចេញមកក្រៅ កើតចេញពី **ការបំបែកម៉ូលេគុលទឹក ($\\text{H}_2\\text{O}$)** ក្នុងដំណាក់កាលពន្លឺ មិនមែនចេញពី $\\text{CO}_2$ ឡើយ។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ការបង្កើនទិន្នផលផ្ទះកញ្ចក់ (Greenhouse Agriculture) ៖** កសិករសម័យថ្មីបាញ់ឧស្ម័ន $\\text{CO}_2$ បន្ថែមចូលក្នុងផ្ទះកញ្ចក់ដើម្បីបង្កើនអត្រាចាប់យកកាបូនរបស់អង់ស៊ីម RuBisCO ជួយឱ្យដំណាំដូចជាប៉េងប៉ោះ និងស្ត្របឺរីលូតលាស់លឿនជាងមុនទ្វេដង។
- **ការស្រូបយកកាបូន និងការប្រែប្រួលអាកាសធាតុ ៖** ព្រៃឈើ និងសារាយបៃតងក្នុងសមុទ្រដើរតួជា "សួតនៃភពផែនដី" ដោយស្រូបយកឧស្ម័នផ្ទះកញ្ចក់ $\\text{CO}_2$ រាប់ពាន់លានតោនក្នុងមួយឆ្នាំៗតាមរយៈរស្មីសំយោគ។`,
    body_en: `## 1. Lesson Objectives
- Describe chloroplast ultrastructure and compartmentalization of light reactions and the Calvin cycle.
- Explain the photolysis of water, electron transport chains, and chemiosmotic ATP/NADPH synthesis.
- Detail the three phases of the Calvin cycle (carbon fixation, reduction, RuBP regeneration) catalyzed by RuBisCO.

## 2. Core Theory
### 2.1 General Equation
$$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{light, chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$$

### 2.2 Light-Dependent Reactions (Thylakoids)
- Photolysis of water: $2\\text{H}_2\\text{O} \\to 4\\text{H}^+ + 4e^- + \\text{O}_2\\uparrow$.
- Non-cyclic photophosphorylation generates ATP and NADPH across the thylakoid proton gradient via ATP synthase.

### 2.3 Calvin Cycle (Stroma)
1. **Carbon Fixation:** RuBisCO fixes atmospheric $\\text{CO}_2$ onto ribulose 1,5-bisphosphate (RuBP) forming 3-PGA.
2. **Reduction:** 3-PGA is phosphorylated and reduced by ATP and NADPH to glyceraldehyde 3-phosphate (G3P).
3. **Regeneration:** Most G3P molecules are rearranged into RuBP using ATP, while excess G3P forms glucose.

## 3. Step-by-Step Example
**Problem:** How many turns of the Calvin cycle and how much ATP and NADPH are required to produce one glucose molecule?
**Solution:**
- Generating one hexose glucose ($C_6H_{12}O_6$) requires 6 turns of the Calvin cycle (fixing $6\\text{CO}_2$).
- Total energetic cost: $6\\,\\text{CO}_2 + 18\\,\\text{ATP} + 12\\,\\text{NADPH} \\to 1\\,\\text{Glucose}$.

## 4. Common Pitfalls
- Assuming the "dark reactions" occur exclusively at night (they require daytime ATP and NADPH supply).
- Believing evolved oxygen gas originates from carbon dioxide rather than water photolysis.

## 5. Real-World Applications
- Commercial greenhouse carbon dioxide enrichment elevates RuBisCO carboxylation velocity, boosting horticultural crop yields.
- Terrestrial forests and marine phytoplankton mitigate anthropogenic global warming by sequestering billions of metric tons of atmospheric carbon annually.`,
  },
  {
    id: "les-g11-bio-02",
    grade: 11,
    sort_order: 2,
    title_km: "ដង្ហើមកោសិកា ៖ Glycolysis, Krebs Cycle & ETC",
    title_en: "Cellular Respiration: Glycolysis, Krebs & ETC",
    summary_km: "គ្លីកូលីសក្នុងស៊ីតូប្លាស វដ្ត Krebs ក្នុងម៉ាទ្រីស និងច្រវាក់ដឹកនាំអេឡិចត្រុងបង្កើត ៣៦ ទៅ ៣៨ ATP",
    summary_en: "Cytosolic glycolysis (pyruvate), mitochondrial matrix Krebs cycle, and inner membrane oxidative phosphorylation",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-02" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- កំណត់សមីការរួមនៃដង្ហើមកោសិកាអុកស៊ីសែន (Aerobic Respiration)។
- រៀបរាប់ពីទីតាំង និងដំណើរការនៃដំណាក់កាលទាំង ៣៖ គ្លីកូលីស (Glycolysis), វដ្ត Krebs, និងច្រវាក់ដឹកនាំអេឡិចត្រុង (ETC)។
- គណនាទិន្នផលថាមពល ATP សរុបដែលផលិតបានពីការបំបែកម៉ូលេគុលគ្លុយកូសមួយ។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. សមីការទូទៅនៃដង្ហើមកោសិកា
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + 36-38\\,\\text{ATP}$$

### ២.២. ដំណាក់កាលទាំង ៣ នៃដង្ហើមកោសិកា
1. **គ្លីកូលីស (Glycolysis) ៖**
   - **ទីតាំង ៖** កើតឡើងក្នុង **ស៊ីតូប្លាស (Cytoplasm)** ដោយមិនត្រូវការអុកស៊ីសែនឡើយ។
   - **ដំណើរការ ៖** បំបែកស្ករគ្លុយកូស ($6\\text{C}$) ទៅជាអាស៊ីតពីរូវិច ២ ម៉ូលេគុល (Pyruvate, $2 \\times 3\\text{C}$)។
   - **ទិន្នផល ៖** បង្កើតបាន **$2\\,\\text{ATP}$ សុទ្ធ** និង **$2\\,\\text{NADH}$**។
2. **វដ្តក្រិប (Krebs Cycle / Citric Acid Cycle) ៖**
   - **ទីតាំង ៖** កើតឡើងក្នុង **ម៉ាទ្រីស (Matrix)** នៃមីតូកុងឌ្រី។
   - **ដំណើរការ ៖** ពីរូវ៉ាតបម្លែងជា Acetyl-CoA ($2\\text{C}$) រួចចូលផ្សំជាមួយ Oxaloacetate ($4\\text{C}$) ក្លាយជា Citrate ($6\\text{C}$)។ វដ្តនេះកាត់ផ្តាច់អាតូមកាបូនបញ្ចេញជាឧស្ម័ន $\\text{CO}_2$។
   - **ទិន្នផល (ក្នុង ១ គ្លុយកូស = ២ ជុំ) ៖** បង្កើតបាន **$2\\,\\text{ATP}$**, **$6\\,\\text{NADH}$**, **$2\\,\\text{FADH}_2$**, និង **$4\\,\\text{CO}_2$**។
3. **ច្រវាក់ដឹកនាំអេឡិចត្រុង និងផូស្វ័ររីឡាស៊ុងអុកស៊ីតកម្ម (ETC & Oxidative Phosphorylation) ៖**
   - **ទីតាំង ៖** កើតឡើងនៅលើ **ភ្នាសក្នុង ឬ គ្រីស្តា (Cristae)** នៃមីតូកុងឌ្រី។
   - **ដំណើរការ ៖** NADH និង $\\text{FADH}_2$ បញ្ជូនអេឡិចត្រុងកាត់តាមកុំផ្លិចប្រូតេអ៊ីន បូមប្រូតុង $\\text{H}^+$ ទៅចន្លោះភ្នាស បង្កើតកម្លាំងចលករប្រូតុង (Proton-Motive Force)។ ប្រូតុងហូរត្រឡប់តាម **ATP Synthase** សំយោគ ATP យ៉ាងច្រើន។
   - អុកស៊ីសែន ($\\text{O}_2$) ដើរតួជា **អ្នកទទួលអេឡិចត្រុងចុងក្រោយបង្អស់ (Final Electron Acceptor)** រួមផ្សំជាមួយ $\\text{H}^+$ បង្កើតជាទឹក ($\\text{H}_2\\text{O}$)។
   - **ទិន្នផល ៖** បង្កើតបាន **$32-34\\,\\text{ATP}$**។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** គណនាចំនួន ATP សរុបដែលទទួលបានពីដង្ហើមកោសិកាអុកស៊ីសែនពេញលេញនៃគ្លុយកូស ១ ម៉ូលេគុល ដោយដឹងថា $1\\,\\text{NADH} \\approx 3\\,\\text{ATP}$ និង $1\\,\\text{FADH}_2 \\approx 2\\,\\text{ATP}$។

**ដំណោះស្រាយ ៖**
- ពី Glycolysis ៖ $2\\,\\text{ATP} + 2\\,\\text{NADH} \\to 2 + 2(3) = 8\\,\\text{ATP}$
- ពី Transition step (បំប្លែង Pyruvate ជា Acetyl-CoA) ៖ $2\\,\\text{NADH} \\to 2(3) = 6\\,\\text{ATP}$
- ពី Krebs Cycle ៖ $2\\,\\text{ATP} + 6\\,\\text{NADH} + 2\\,\\text{FADH}_2 \\to 2 + 6(3) + 2(2) = 24\\,\\text{ATP}$
- ផលបូកសរុបតាមទ្រឹស្តី MoEYS ៖ $8 + 6 + 24 = 38\\,\\text{ATP}$ (ឬ $36\\,\\text{ATP}$ ក្នុងកោសិកាមួយចំនួនដោយសារការដឹកជញ្ជូន NADH ចូលមីតូកុងឌ្រី)។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **គិតថាគ្លីកូលីសកើតឡើងក្នុងមីតូកុងឌ្រី ៖** គ្លីកូលីសកើតឡើងក្នុងស៊ីតូប្លាសសុទ្ធសាធ មិនត្រូវការមីតូកុងឌ្រី និងមិនត្រូវការអុកស៊ីសែនឡើយ។
- **ភ្លេចតួនាទីរបស់អុកស៊ីសែន ៖** អុកស៊ីសែនមិនចូលរួមក្នុងវដ្ត Krebs ផ្ទាល់ទេ ប៉ុន្តែវាជាអ្នកទទួលអេឡិចត្រុងចុងក្រោយក្នុង ETC បើគ្មាន $O_2$ ទេ ETC នឹងកកស្ទះ នាំឱ្យវដ្ត Krebs ឈប់ដំណើរការដែរ។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ការពុលសារធាតុស៊ីយ៉ានួរ (Cyanide Poisoning) ៖** ជាតិពុល Cyanide រារាំងអង់ស៊ីម Cytochrome c Oxidase ក្នុង ETC មិនឱ្យបញ្ជូនអេឡិចត្រុងទៅ $\\text{O}_2$ ធ្វើឱ្យកោសិការលត់ការផលិត ATP ភ្លាមៗ បណ្តាលឱ្យស្លាប់ក្នុងរយៈពេលប៉ុន្មាននាទី។
- **ការហ្វឹកហាត់កីឡាបង្កើនដង្ហើមអុកស៊ីសែន ៖** ការហាត់ប្រាណបែប Cardiorespiratory ជួយបង្កើនដង់ស៊ីតេមីតូកុងឌ្រីក្នុងសរសៃសាច់ដុំ ជួយឱ្យរាងកាយផលិតថាមពល ATP បានលឿន និងមិនងាយហត់នឿយ។`,
    body_en: `## 1. Lesson Objectives
- Formulate the overall aerobic cellular respiration stoichiometric equation.
- Detail the cellular locations and metabolic flows of glycolysis, the citric acid (Krebs) cycle, and oxidative phosphorylation.
- Calculate net ATP bioenergetic yield per mole of oxidized glucose.

## 2. Core Theory
### 2.1 General Equation
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + 36-38\\,\\text{ATP}$$

### 2.2 Respiration Stages
1. **Glycolysis (Cytosol):** Anaerobic breakdown of 1 glucose ($6C$) into 2 pyruvates ($3C$), yielding net $2\\,\\text{ATP}$ and $2\\,\\text{NADH}$.
2. **Krebs Cycle (Mitochondrial Matrix):** Acetyl-CoA condensation releasing $4\\,\\text{CO}_2$ per glucose, generating $2\\,\\text{ATP}$, $6\\,\\text{NADH}$, and $2\\,\\text{FADH}_2$.
3. **Electron Transport Chain & Chemiosmosis (Cristae):** High-energy electrons from NADH/FADH2 establish a proton gradient across the inner membrane. Protons return via ATP synthase driving bulk ATP synthesis ($32-34\\,\\text{ATP}$). Molecular oxygen acts as the **final electron acceptor**, forming water.

## 3. Step-by-Step Example
**Problem:** Tally theoretical ATP output from complete aerobic oxidation of one glucose molecule.
**Solution:**
- Glycolysis: $2\\,\\text{ATP}$ (substrate-level) $+ 2\\,\\text{NADH} (6\\,\\text{ATP})$.
- Pyruvate link reaction: $2\\,\\text{NADH} (6\\,\\text{ATP})$.
- Krebs cycle: $2\\,\\text{ATP} + 6\\,\\text{NADH} (18\\,\\text{ATP}) + 2\\,\\text{FADH}_2 (4\\,\\text{ATP})$.
- Net theoretical biological maximum: $36-38\\,\\text{ATP}$.

## 4. Common Pitfalls
- Assuming glycolysis occurs inside mitochondria (it is strictly cytosolic and oxygen-independent).
- Overlooking oxygen's vital role as the terminal electron acceptor in the mitochondrial inner membrane.

## 5. Real-World Applications
- Cyanide toxicity halts cytochrome c oxidase in the ETC, causing rapid cellular asphyxiation and death within minutes.
- Endurance athletic conditioning induces mitochondrial biogenesis, maximizing aerobic aerobic ATP production capacity.`,
  },
  {
    id: "les-g11-bio-03",
    grade: 11,
    sort_order: 3,
    title_km: "ការសំយោគប្រូតេអ៊ីន ៖ ចម្លងកូដ និងបកប្រែកូដ",
    title_en: "Protein Synthesis: Transcription & Translation",
    summary_km: "ការចម្លងកូដ DNA → mRNA ក្នុងណ្វៃយ៉ូ និងការបកប្រែកូដ mRNA → អាស៊ីតអាមីណេនៅរីបូសូម",
    summary_en: "RNA polymerase transcription from DNA template, mRNA codons, tRNA anticodons, and ribosome peptide translation",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-03" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ស្វែងយល់ពីគោលការណ៍គ្រឹះនៃពន្ធុវិទ្យាម៉ូលេគុល (Central Dogma: $\\text{DNA} \\to \\text{RNA} \\to \\text{Protein}$)។
- ពិពណ៌នាពីដំណើរការចម្លងកូដ (Transcription) ក្នុងណ្វៃយ៉ូដោយអង់ស៊ីម RNA Polymerase។
- ពន្យល់ពីដំណើរការបកប្រែកូដ (Translation) នៅលើរីបូសូម តួនាទីនៃកូដុង កូដុងផ្តើម និងកូដុងបញ្ចប់។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. ទ្រឹស្តីកណ្តាលនៃជីវវិទ្យាម៉ូលេគុល (Central Dogma)
$$\\text{DNA} \\xrightarrow{\\text{ចម្លងកូដ (Transcription)}} \\text{mRNA} \\xrightarrow{\\text{បកប្រែកូដ (Translation)}} \\text{ប្រូតេអ៊ីន (Polypeptide)}$$

### ២.២. ការចម្លងកូដ (Transcription)
កើតឡើងនៅក្នុង **ណ្វៃយ៉ូកោសិកា** (ចំពោះកោសិកាអឺការីយ៉ូត)៖
1. **ផ្តើម ៖** អង់ស៊ីម **RNA Polymerase** ស្គាល់តំបន់ Promoter នៅលើ DNA រួចបើកខ្សែស្រឡាយ DNA ទ្វេ។
2. **ពន្លាត ៖** RNA Polymerase រត់លើខ្សែពុម្ព DNA ($3' \\to 5'$) និងសំយោគខ្សែស្រឡាយ **mRNA** ($5' \\to 3'$) តាមគោលការណ៍បំពេញបាស៖
   - បាស $A$ លើ DNA ផ្គូជាមួយ **$U$ (Uracil)** លើ RNA
   - បាស $T$ លើ DNA ផ្គូជាមួយ **$A$ (Adenine)** លើ RNA
   - បាស $G$ លើ DNA ផ្គូជាមួយ **$C$ (Cytosine)** លើ RNA
   - បាស $C$ លើ DNA ផ្គូជាមួយ **$G$ (Guanine)** លើ RNA
3. **បញ្ចប់ ៖** RNA Polymerase ជួបសញ្ញា Termination រួចព្រលែងខ្សែស្រឡាយ mRNA ឱ្យចាកចេញពីណ្វៃយ៉ូតាមរន្ធណ្វៃយ៉ូទៅកាន់ស៊ីតូប្លាស។

### ២.៣. ការបកប្រែកូដ (Translation)
កើតឡើងនៅលើ **រីបូសូម (Ribosomes)** ក្នុងស៊ីតូប្លាស៖
- **កូដពន្ធុ (Genetic Code) ៖** ជាកូដត្រីធាតុបាស (Triplet Codon) លើ mRNA ដែលកំណត់អាស៊ីតអាមីណេមួយ។ មានកូដុងសរុប $4^3 = 64$ កូដុង៖
  - **កូដុងផ្តើម (Start Codon) ៖** **AUG** (កំណត់អាស៊ីតអាមីណេ Methionine, Met)។
  - **កូដុងបញ្ចប់ (Stop Codons) ៖** **UAA, UAG, UGA** (មិនកំណត់អាស៊ីតអាមីណេឡើយ បញ្ឈប់ការសំយោគ)។
- **តួនាទី tRNA (transfer RNA) ៖** ចុងម្ខាងផ្ទុក **អង់ទីកូដុង (Anticodon)** ផ្គូផ្គងនឹងកូដុងលើ mRNA ហើយចុងម្ខាងទៀតដឹកនាំអាស៊ីតអាមីណេដែលត្រូវគ្នាមកភ្ជាប់គ្នាដោយ **សម្ព័ន្ធប៉ិបទីត (Peptide bond)** បង្កើតជាខ្សែប្រូតេអ៊ីន។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** គេមានខ្សែពុម្ព DNA មួយកំណាត់៖
$$3' - \\text{TAC - TTT - CGA - ACT} - 5'$$
- ក. កំណត់លំដាប់តម្រៀបបាសលើខ្សែ mRNA ដែលចម្លងចេញពីខ្សែពុម្ពនេះ។
- ខ. រកចំនួន និងប្រភេទអាស៊ីតអាមីណេដែលទទួលបាន (គេឱ្យ AUG = Met, AAA = Lys, GCU = Ala, UGA = Stop)។

**ដំណោះស្រាយ ៖**
- ក. តាមគោលការណ៍បំពេញបាស ($A-U, T-A, C-G, G-C$) ខ្សែ mRNA សំយោគទិស $5' \\to 3'$ គឺ៖
  $$5' - \\text{AUG - AAA - GCU - UGA} - 3'$$
- ខ. ការបកប្រែកូដ៖
  - AUG $\\to$ Methionine (Met) [កូដុងផ្តើម]
  - AAA $\\to$ Lysine (Lys)
  - GCU $\\to$ Alanine (Ala)
  - UGA $\\to$ Stop codon (បញ្ឈប់ការបកប្រែកូដ គ្មានអាស៊ីតអាមីណេ)
- ដូច្នេះ ខ្សែប៉ិបទីតទទួលបានអាស៊ីតអាមីណេចំនួន **៣** គឺ ៖ **Met - Lys - Ala**។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំដាក់បាស T លើ RNA ៖** ម៉ូលេគុល RNA គ្មានបាសធីមីន ($T$) ឡើយ គឺត្រូវជំនួសដោយបាសអ៊ុយរ៉ាស៊ីល ($U$) ជានិច្ច។
- **រាប់បញ្ចូលកូដុងបញ្ចប់ Stop codon ថាជាអាស៊ីតអាមីណេ ៖** កូដុង Stop (UAA, UAG, UGA) គ្រាន់តែជាសញ្ញាបញ្ឈប់ មិនកំណត់អាស៊ីតអាមីណេឡើយ ដូច្នេះមិនត្រូវរាប់ចូលក្នុងចំនួនអាស៊ីតអាមីណេទេ។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **វ៉ាក់សាំង mRNA (COVID-19 Vaccines) ៖** វ៉ាក់សាំងដូចជា Pfizer និង Moderna ប្រើប្រាស់បច្ចេកវិទ្យា mRNA សំយោគបញ្ចូលទៅក្នុងកោសិកាមនុស្ស ដើម្បីឱ្យរីបូសូមបកប្រែកូដបង្កើតប្រូតេអ៊ីនបន្លា (Spike Protein) ជំរុញប្រព័ន្ធភាពស៊ាំបង្កើតអង់ទីគ័រការពារជំងឺ។
- **ថ្នាំអង់ទីប៊ីយ៉ូទិកប្រឆាំងបាក់តេរី ៖** ថ្នាំមួយចំនួនដូចជា Streptomycin និង Tetracycline សម្លាប់បាក់តេរីដោយរារាំងរីបូសូមរបស់បាក់តេរីមិនឱ្យសំយោគប្រូតេអ៊ីនបាន។`,
    body_en: `## 1. Lesson Objectives
- Understand the Central Dogma of Molecular Biology: $\\text{DNA} \\to \\text{mRNA} \\to \\text{Protein}$.
- Describe nuclear transcription catalyzed by RNA Polymerase.
- Explain ribosomal translation, triplet codons, tRNA anticodons, start and stop signals.

## 2. Core Theory
### 2.1 Central Dogma
$$\\text{DNA} \\xrightarrow{\\text{Transcription}} \\text{mRNA} \\xrightarrow{\\text{Translation}} \\text{Polypeptide Protein}$$

### 2.2 Transcription (Nucleus)
- RNA Polymerase reads template DNA ($3' \\to 5'$) synthesizing single-stranded mRNA ($5' \\to 3'$).
- Base-pairing: A pairs with U, T pairs with A, C pairs with G, G pairs with C.

### 2.3 Translation (Ribosomes)
- Genetic code consists of 64 triplet codons.
- Start codon: **AUG** (Methionine).
- Stop codons: **UAA, UAG, UGA** (terminate polypeptide elongation without coding for amino acids).
- Transfer RNA (tRNA) delivers matching amino acids via complementary anticodons, linking peptides sequentially.

## 3. Step-by-Step Example
**Problem:** Transcribe and translate DNA template $3'-\\text{TAC-TTT-CGA-ACT}-5'$.
**Solution:**
- mRNA transcript: $5'-\\text{AUG-AAA-GCU-UGA}-3'$.
- Translated peptide: Met - Lys - Ala (UGA is stop, non-coding). Total = 3 amino acids.

## 4. Common Pitfalls
- Writing Thymine (T) on RNA transcripts instead of Uracil (U).
- Counting termination stop codons as amino acids in peptide length tallies.

## 5. Real-World Applications
- mRNA vaccine platforms deliver synthetic transcripts directly to host ribosomes to express antigenic viral spike proteins.
- Therapeutic antibiotics target bacterial ribosomal subunits, selectively arresting pathogen protein synthesis.`,
  },
  {
    id: "les-g11-bio-04",
    grade: 11,
    sort_order: 4,
    title_km: "ហ្សែន និងការបំប្លែងហ្សែន Mutations",
    title_en: "Gene Mutations & Genetic Variations",
    summary_km: "ការបំប្លែងហ្សែនចំនុច ជំនួស បាត់ ថែមបាស កាំរស្មីយូវី និងជំងឺពន្ធុ",
    summary_en: "Point mutations (substitution, insertion, deletion), frameshift errors, mutagenic agents, and sickle cell anemia",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-04" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- កំណត់និយមន័យនៃការបំប្លែងហ្សែន (Gene Mutation) និងភ្នាក់ងារបង្កបំប្លែង (Mutagens)។
- បែងចែកប្រភេទបំប្លែងចំនុច៖ ការជំនួសបាស (Substitution), ការបន្ថែមបាស (Insertion), និងការបាត់បង់បាស (Deletion)។
- ពន្យល់ពីផលវិបាកនៃការបំប្លែង Frameshift និងយន្តការម៉ូលេគុលនៃជំងឺស្លេកស្លាំងគ្រាប់ឈាមរាងកណ្តៀវ (Sickle Cell Anemia)។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. និយមន័យ
ការបំប្លែងហ្សែន (Gene Mutation) គឺជាបម្រែបម្រួលជាអចិន្ត្រៃយ៍នៃលំដាប់តម្រៀបនុយក្លេអូទីតនៅលើម៉ូលេគុល DNA ដែលអាចនាំឱ្យមានការប្រែប្រួលលំដាប់អាស៊ីតអាមីណេនៃប្រូតេអ៊ីន។

### ២.២. ប្រភេទនៃការបំប្លែងហ្សែនចំនុច (Point Mutations)
1. **ការជំនួសបាស (Base Substitution) ៖**
   - **Silent Mutation ៖** ប្តូរបាសតែមិនប្រែប្រួលអាស៊ីតអាមីណេ (ដោយសារកូដពន្ធុមានលក្ខណៈអតិរេក Degeneracy)។
   - **Missense Mutation ៖** ប្តូរបាសនាំឱ្យប្តូរអាស៊ីតអាមីណេមួយទៅជាអាស៊ីតអាមីណេមួយផ្សេងទៀត (ឧ. ជំងឺ Sickle Cell)។
   - **Nonsense Mutation ៖** ប្តូរបាសបង្កើតជាកូដុងបញ្ចប់ (Stop Codon) មុនកំណត់ ធ្វើឱ្យខ្សែប្រូតេអ៊ីនខ្លីមិនពេញលេញ។
2. **ការបន្ថែមបាស និងការបាត់បង់បាស (Insertion & Deletion) ៖**
   - ប្រសិនបើការបន្ថែម ឬបាត់បាសមិនមែនជាពហុគុណនៃ ៣ វានឹងធ្វើឱ្យរង្គោះក្របខ័ណ្ឌអានកូដុងទាំងស្រុង (**Frameshift Mutation**) ចាប់ពីចំណុចនោះទៅ ធ្វើឱ្យប្រូតេអ៊ីនបាត់បង់មុខងារទាំងស្រុង។

### ២.៣. ឧទាហរណ៍ជាក់ស្តែង ៖ ជំងឺ Sickle Cell Anemia
- កើតឡើងដោយសារការជំនួសបាសទោលមួយនៅលើហ្សែន $\\beta$-globin៖ នុយក្លេអូទីត $T$ ត្រូវបានជំនួសដោយ $A$ (កូដុង $\\text{GAG} \\to \\text{GUG}$ លើ mRNA)។
- អាស៊ីតអាមីណេទី ៦ នៃខ្សែ $\\beta$-globin ប្រែប្រួលពី **Glutamic acid** (ប៉ូលែ ស្រឡាញ់ទឹក) ទៅជា **Valine** (មិនប៉ូលែ ខ្លាចទឹក) ធ្វើឱ្យអេម៉ូក្លូប៊ីនកកស្ទះ និងគ្រាប់ឈាមក្រហមប្រែរាងដូចកណ្តៀវ ងាយបែក និងស្ទះសរសៃឈាម។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ខ្សែ mRNA ប្រក្រតីមានលំដាប់កូដុង៖
$$5' - \\text{AUG - AAG - UUU - GGC} - 3'$$
ប្រសិនបើមានការបាត់បង់បាស $A$ មួយនៅត្រង់កូដុងទីពីរ ក្លាយជា៖
$$5' - \\text{AUG - AGU - UUG - GC...} - 3'$$
តើនេះជាប្រភេទបំប្លែងអ្វី ហើយជះឥទ្ធិពលដូចម្តេចលើប្រូតេអ៊ីន?

**ដំណោះស្រាយ ៖**
- នេះជាការបំប្លែងប្រភេទ **Deletion** (បាត់បង់បាស)។
- ដោយសារបាត់បាស ១ វានាំឱ្យកើតមានបាតុភូត **Frameshift Mutation** (រង្គោះក្របខ័ណ្ឌអានកូដ)។
- គ្រប់កូដុងទាំងអស់ចាប់ពីចំណុចបាត់បាសទៅត្រូវបានប្រែប្រួលទាំងស្រុង (AAG $\\to$ AGU, UUU $\\to$ UUG, ...) នាំឱ្យលំដាប់អាស៊ីតអាមីណេខុសពីធម្មតាទាំងស្រុង ប្រូតេអ៊ីនខូចមុខងារ។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **គិតថាការបំប្លែងហ្សែនទាំងអស់សុទ្ធតែបង្កគ្រោះថ្នាក់ ៖** ការបំប្លែងស្ងាត់ (Silent mutation) មិនបង្កផលប៉ះពាល់អ្វីឡើយ ហើយការបំប្លែងខ្លះផ្តល់គុណសម្បត្តិដល់សារពាង្គកាយក្នុងការរស់រាន (ជាកម្លាំងចលករនៃការវិវត្តន៍ Evolution)។
- **ច្រឡំបំប្លែងកោសិកាកាយ (Somatic) និងកោសិកាបន្តពូជ (Germline) ៖** ការបំប្លែងលើកោសិកាកាយ (ដូចជាមហារីកស្បែក) មិនឆ្លងទៅកូនចៅជំនាន់ក្រោយទេ មានតែការបំប្លែងលើកោសិកាបន្តពូជ (មេជីវិតឈ្មោល ឬអូវុល) ទើបអាចតពូជបាន។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ការការពារស្បែកពីកាំរស្មី UV ៖** ពន្លឺព្រះអាទិត្យខ្លាំងមានកាំរស្មី UV ដែលអាចបំប្លែងបាស DNA បង្កើតជា Thymine Dimers បង្កជាជំងឺមហារីកស្បែក (Melanoma) ការលាបឡេការពារកម្តៅថ្ងៃជួយស្រូបកាំរស្មី UV ការពារ DNA។
- **ការបង្កាត់ពូជដំណាំតាមបច្ចេកទេសបំប្លែងសិប្បនិម្មិត (Mutation Breeding) ៖** អ្នកវិទ្យាសាស្ត្រកសិកម្មប្រើកាំរស្មីហ្គាម៉ាដើម្បីជំរុញឱ្យកើតការបំប្លែងហ្សែន បង្កើតបានពូជស្រូវថ្មីដែលធន់នឹងភាពរាំងស្ងួត និងផ្តល់ទិន្នផលខ្ពស់។`,
    body_en: `## 1. Lesson Objectives
- Define gene mutations and identify physical and chemical mutagens.
- Classify point mutations: silent, missense, nonsense, and frameshift.
- Explain the molecular pathology of Sickle Cell Anemia ($GAG \\to GUG$).

## 2. Core Theory
### 2.1 Definition
Permanent alterations in nucleotide sequence of genomic DNA that modify the downstream amino acid sequence.

### 2.2 Point Mutation Classes
1. **Base Substitutions:**
   - **Silent:** Redundant codon change preserving wild-type amino acid.
   - **Missense:** Single amino acid replacement (e.g. Sickle Cell Disease).
   - **Nonsense:** Premature stop codon truncation.
2. **Frameshift Mutations:** Insertions or deletions not divisible by 3 disrupt triplet reading frames globally.

### 2.3 Case Study: Sickle Cell Anemia
A single thymine-to-adenine transversion in the beta-globin gene changes codon 6 from $GAG$ to $GUG$, substituting hydrophilic glutamic acid with hydrophobic valine, causing sickle polymer erythrocyte sickling.

## 3. Step-by-Step Example
**Problem:** A deletion shifts mRNA $5'-\\text{AUG-AAG-UUU-GGC}-3'$ to $5'-\\text{AUG-AGU-UUG-GC...}-3'$. Classify mutation.
**Solution:** Single-nucleotide deletion causes a **frameshift mutation**, completely altering downstream translation.

## 4. Common Pitfalls
- Assuming all mutations are deleterious (silent mutations are neutral; beneficial mutations drive natural selection).
- Confounding non-heritable somatic mutations with heritable germline mutations.

## 5. Real-World Applications
- Sunscreen application mitigates ultraviolet pyrimidine dimer formation linked to cutaneous melanomas.
- Agricultural radiation-induced mutation breeding creates drought-resilient and pest-resistant rice cultivars.`,
  },
  {
    id: "les-g11-bio-05",
    grade: 11,
    sort_order: 5,
    title_km: "ការដឹកជញ្ជូនសារធាតុក្នុងរុក្ខជាតិ ៖ Xylem & Phloem",
    title_en: "Plant Vascular Transport: Xylem & Phloem",
    summary_km: "លំហូរទឹកតាមស៊ីឡែម (កម្លាំងបឺតពីការបញ្ចេញចំហាយទឹក) និងលំហូរអាហារតាមផ្លូអែម",
    summary_en: "Transpirational pull in xylem vessels, cohesion-tension theory, and pressure-flow hypothesis in phloem sieve tubes",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-05" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ប្រៀបធៀបរចនាសម្ព័ន្ធ និងមុខងាររវាងជាលិកាស៊ីឡែម (Xylem) និងផ្លូអែម (Phloem)។
- ពន្យល់ពីទ្រឹស្តីកម្លាំងទាញនៃការបញ្ចេញចំហាយទឹក (Cohesion-Tension Theory) ក្នុងការដឹកជញ្ជូនទឹកឡើងលើ។
- ពិពណ៌នាពីយន្តការលំហូរសម្ពាធ (Pressure-Flow Hypothesis) នៃការបញ្ជូនសារធាតុសរីរាង្គក្នុងផ្លូអែម។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. ស៊ីឡែម (Xylem) ៖ ដឹកជញ្ជូនទឹក និងអំបិលខនិជ
- **រចនាសម្ព័ន្ធ ៖** កោសិកាស្លាប់ (Tracheids និង Vessel Elements) ដែលមានជញ្ជាំងក្រាស់ផ្ទុកសារធាតុលីញីន (Lignin) គ្មានស៊ីតូប្លាស បង្កើតជាបំពង់ប្រហោងវែង។
- **ទិសដៅ ៖** ដឹកជញ្ជូន **តែមួយទិសឡើងលើ** (Unidirectional: ពីឫស $\\to$ ដើម $\\to$ ស្លឹក)។
- **យន្តការដឹកជញ្ជូន (Cohesion-Tension Model) ៖**
  1. **កម្លាំងបឺតនៃការបញ្ចេញចំហាយទឹក (Transpirational Pull) ៖** ទឹកហួតចេញតាមស្តូម៉ាតនៃស្លឹក បង្កើតសម្ពាធអវិជ្ជមានបឺតទឹកពីក្រោមឡើងលើ។
  2. **កម្លាំងកូអេស៊ុង (Cohesion) ៖** សម្ព័ន្ធអ៊ីដ្រូសែនរវាងម៉ូលេគុលទឹកនិងទឹក ទាញភ្ជាប់គ្នាជាខ្សែទឹកជាប់មិនដាច់។
  3. **កម្លាំងអាដេស៊ុង (Adhesion) ៖** ម៉ូលេគុលទឹកទាញតោងជាប់នឹងជញ្ជាំងស៊ីឡែម ប្រឆាំងនឹងទំនាញផែនដី។

### ២.២. ផ្លូអែម (Phloem) ៖ ដឹកជញ្ជូនអាហារសរីរាង្គ
- **រចនាសម្ព័ន្ធ ៖** កោសិការស់ (Sieve-Tube Elements) មានបន្ទះរន្ធ Sieve plates និងកោសិកាអម (Companion Cells) ដែលផ្ទុកមីតូកុងឌ្រីជាច្រើនសម្រាប់ផលិត ATP។
- **ទិសដៅ ៖** ដឹកជញ្ជូន **ពីរទិស** (Bidirectional: ពីប្រភព Source $\\to$ អាង Sink)។
- **យន្តការលំហូរសម្ពាធ (Pressure-Flow Hypothesis) ៖**
  1. **នៅប្រភព (Source ឧ. ស្លឹក) ៖** ស្ករស៊ុយក his (Sucrose) ត្រូវបានផ្ទុកចូលក្នុងផ្លូអែមដោយប្រើថាមពល ATP $\\implies$ កំហាប់ខ្ពស់ទាញទឹកពីស៊ីឡែមចូលតាមអូស្មូស បង្កើតសម្ពាធអ៊ីដ្រូស្តាទិចខ្ពស់។
  2. **នៅអាង (Sink ឧ. ឫស ផ្លែ មើម) ៖** ស្ករត្រូវបានដកចេញដើម្បីប្រើប្រាស់ ឬស្តុកទុក $\\implies$ ទឹកហូរត្រឡប់ទៅស៊ីឡែមវិញ បង្កើតសម្ពាធទាប។
  3. ភាពខុសគ្នានៃសម្ពាធរុញច្រានសារធាតុរាវក្នុងផ្លូអែមឱ្យហូរពីប្រភពទៅកាន់អាង។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** នៅថ្ងៃក្តៅស្ងួតខ្លាំង និងមានខ្យល់បក់ តើអត្រានៃការបញ្ចេញចំហាយទឹក និងល្បឿននៃការស្រូបទឹករបស់រុក្ខជាតិប្រែប្រួលដូចម្តេច?

**ដំណោះស្រាយ ៖**
- កម្តៅខ្ពស់ ខ្យល់បក់ និងសំណើមបរិយាកាសទាប បង្កើនអត្រាហួតទឹកចេញពីស្លឹកតាមស្តូម៉ាត។
- ការកើនឡើងនៃការបញ្ចេញចំហាយទឹកបង្កើន **កម្លាំងបឺត Transpirational Pull** ក្នុងស៊ីឡែម។
- ជាលទ្ធផល ល្បឿននៃការបឺតស្រូបទឹក និងអំបិលខនិជពីដីតាមឫសកើនឡើងខ្ពស់ ដើម្បីទូទាត់ការបាត់បង់ទឹក។
- ទោះជាយ៉ាងណា ប្រសិនបើដីខ្វះទឹក រុក្ខជាតិនឹងបញ្ចេញអ័រម៉ូន ABA បិទស្តូម៉ាតដើម្បីទប់ស្កាត់ការក្រៀមស្វិត។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថាស៊ីឡែមដឹកជញ្ជូនអាហារ ៖** ស៊ីឡែមដឹកជញ្ជូនតែទឹក និងរ៉ែខនិជប៉ុណ្ណោះ រីឯផ្លូអែមទើបដឹកជញ្ជូនអាហារសរីរាង្គ (ស្ករស៊ុយក his)។
- **គិតថាកោសិកាស៊ីឡែមជាកោសិការស់ ៖** បំពង់ស៊ីឡែមចាស់ទុំគឺជាកោសិកាងាប់ដែលសល់តែជញ្ជាំងកោសិកាលីញីនរឹងមាំប៉ុណ្ណោះ។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ដើមឈើយក្ស Redwood កម្ពស់ជាង ១០០ ម៉ែត្រ ៖** អាចដឹកជញ្ជូនទឹករាប់រយលីត្រពីក្រោមដីឡើងទៅចុងស្លឹកខ្ពស់បំផុត ដោយសារកម្លាំង Cohesion-Tension និង Transpiration Pull ដោយមិនបាច់ប្រើម៉ាស៊ីនបូមមេកានិចឡើយ។
- **ការចៀរជ័រ និងការប្រមូលទឹកត្នោត ៖** ការគោះ និងកាត់ត្រួយត្នោត ឬផ្កាត្នោត គឺកាត់ផ្តាច់ជាលិកាផ្លូអែម ដើម្បីឱ្យទឹកផ្អែម (សម្បូរដោយស្ករស៊ុយក his ពីផ្លូអែម) ហូរចូលក្នុងបំពង់ត្រីដុត។`,
    body_en: `## 1. Lesson Objectives
- Contrast the vascular anatomy and functions of xylem and phloem tissues.
- Detail the cohesion-tension model driven by transpirational pull in upward water ascent.
- Explain the pressure-flow hypothesis governing source-to-sink sucrose translocation in phloem.

## 2. Core Theory
### 2.1 Xylem Vessels
- Dead lignified vessels and tracheids.
- Unidirectional transport of water and inorganic minerals from roots to leaves.
- **Cohesion-Tension Mechanism:** Negative pressure suction from leaf stomatal transpiration pulls unbroken cohesive hydrogen-bonded water columns upwards against gravity.

### 2.2 Phloem Sieve Tubes
- Living sieve-tube elements supported by companion cells.
- Bidirectional translocation of organic photosynthate (sucrose).
- **Pressure-Flow Hypothesis:** Active sucrose loading at source creates high osmotic turgor pressure; unloading at sink creates low pressure, driving mass fluid flow.

## 3. Step-by-Step Example
**Problem:** How do hot, dry, and windy conditions affect plant water transport dynamics?
**Solution:**
- Elevated vapor pressure deficits accelerate stomatal transpiration.
- Transpirational pull steepens, accelerating upward xylem sap ascent and root water uptake until stomata close via abscisic acid signaling.

## 4. Common Pitfalls
- Believing xylem vessels are living cells (functional xylem conduits are dead, hollowed lignified cell walls).
- Confounding unidirectional xylem water flow with bidirectional phloem mass flow.

## 5. Real-World Applications
- Coastal giant redwood trees ($>100\\,\\text{m}$) elevate hundreds of liters of water daily solely through physical solar-powered cohesion-tension physics.
- Cambodian palm sugar tapping collects concentrated phloem sap exuding from severed inflorescence vascular bundles.`,
  },

  // ============================================================================
  // GRADE 11 — EARTH SCIENCE (ផែនដីវិទ្យា)
  // ============================================================================
  {
    id: "les-g11-earth-01",
    grade: 11,
    sort_order: 1,
    title_km: "មហាសមុទ្រវិទ្យា និងចរន្តទឹកសមុទ្រពិភពលោក",
    title_en: "Global Ocean Thermohaline Circulation",
    summary_km: "ខ្សែពានដឹកជញ្ជូនសកល ចរន្តទឹកក្តៅ Gulf Stream កំហាប់អំបិល ដង់ស៊ីតេ និងតុល្យភាពកម្តៅផែនដី",
    summary_en: "Thermohaline conveyor belt driven by water density and salinity gradients, North Atlantic deep water formation, and Gulf Stream heat transport",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g11-earth-01" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ពិពណ៌នាពីយន្តការនៃចរន្តទឹកសមុទ្រពិភពលោក Thermohaline Circulation (ខ្សែពានមហាសមុទ្រសកល)។
- ពន្យល់ពីកត្តាទាំងពីរដែលកំណត់ដង់ស៊ីតេទឹកសមុទ្រ៖ សីតុណ្ហភាព (Thermo) និងកំហាប់អំបិល (Haline)។
- ស្វែងយល់ពីតួនាទីនៃចរន្តទឹកក្តៅ Gulf Stream ក្នុងការរក្សាលំនឹងកម្តៅនៃទ្វីបអឺរ៉ុប និងពិភពលោក។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. ចរន្តទឹកសមុទ្រ Thermohaline (Global Conveyor Belt)
គឺជាប្រព័ន្ធចលនាទឹកសមុទ្រកម្រិតជ្រៅដ៏ធំបំផុតនៅលើភពផែនដី ដែលធ្វើដំណើរឆ្លងកាត់មហាសមុទ្រទាំងអស់ និងចំណាយពេលប្រហែល ១០០០ ឆ្នាំដើម្បីបញ្ចប់មួយជុំ៖
- **មូលហេតុចលនា ៖** បង្កឡើងដោយ **ភាពខុសគ្នានៃដង់ស៊ីតេទឹក** ($\\rho$)៖
  1. **សីតុណ្ហភាព (Temperature) ៖** ទឹកត្រជាក់មានដង់ស៊ីតេធ្ងន់ជាងទឹកក្តៅ ($\\rho_{\\text{ត្រជាក់}} > \\rho_{\\text{ក្តៅ}}$)។
  2. **កំហាប់អំបិល (Salinity) ៖** ទឹកប្រៃមានដង់ស៊ីតេធ្ងន់ជាងទឹកសាប (កំហាប់អំបិលមធ្យមនៃទឹកសមុទ្រគឺប្រហែល $35\\,\\text{g/kg}$ ឬ $35\\,\\text{psu}$)។
- **តំបន់ទឹកលិចចុះ (Deep Water Formation) ៖** នៅអាត្លង់ទិកខាងជើង (ជិតហ្គ្រោអង់ឡង់) ទឹកត្រជាក់ខ្លាំង ហើយពេលទឹកកកបង្កើតឡើង អំបិលត្រូវបានច្រានចេញធ្វើឱ្យទឹកដែលនៅសល់ប្រៃខ្លាំង $\\implies$ ទឹកធ្លាក់ចុះបាតសមុទ្រជ្រៅ (North Atlantic Deep Water, NADW)។

### ២.២. ចរន្តទឹកក្តៅ Gulf Stream
- ហូរនាំកម្តៅ និងសំណើមដ៏ច្រើនលើសលប់ពីតំបន់ត្រូពិចនៃឈូងសមុទ្រម៉ិកស៊ិក កាត់តាមអាត្លង់ទិក ទៅកាន់ទ្វីបអឺរ៉ុបភាគពាយព្យ។
- ធ្វើឱ្យអាកាសធាតុនៅអង់គ្លេស និងអឺរ៉ុបខាងលិចមានភាពកក់ក្តៅជាងតំបន់ដទៃដែលមានខ្សែស្រប (Latitude) ដូចគ្នា (ឧ. មិនកកកុញដូចនៅកាណាដា)។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ប្រសិនបើតំបន់ប៉ូលខាងជើងរលាយទឹកកកសាបយ៉ាងគំហុកដោយសារការឡើងកម្តៅសកល តើចរន្តទឹក Thermohaline អាចរងផលប៉ះពាល់ដូចម្តេច?

**ដំណោះស្រាយ ៖**
- ការរលាយផ្ទាំងទឹកកកសាបដ៏ធំធេងនៅហ្គ្រោអង់ឡង់ នឹងបញ្ចេញទឹកសាបយ៉ាងច្រើនចូលទៅក្នុងមហាសមុទ្រអាត្លង់ទិកខាងជើង។
- ទឹកសាបមានដង់ស៊ីតេស្រាលជាងទឹកប្រៃ ធ្វើឱ្យកំហាប់អំបិល (Salinity) នៃផ្ទៃទឹកធ្លាក់ចុះយ៉ាងគំហុក។
- ទឹកលែងមានដង់ស៊ីតេធ្ងន់គ្រប់គ្រាន់ដើម្បីលិចចុះបាតសមុទ្រទៀតហើយ $\\implies$ ខ្សែពានចរន្ត Thermohaline និងចរន្ត Gulf Stream នឹងចុះខ្សោយ ឬអាចឈប់ដំណើរការ។
- ជាលទ្ធផល អឺរ៉ុបខាងលិចអាចប្រឈមនឹងអាកាសធាតុត្រជាក់ធ្លាក់ចុះខ្លាំងខុសធម្មតា ហើយតំបន់ត្រូពិចកាន់តែក្តៅខ្លាំង។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថាចរន្ត Thermohaline បង្កឡើងដោយខ្យល់ ៖** ចរន្តលើផ្ទៃទឹកសមុទ្រ (Surface currents ជម្រៅលើស $400\\,\\text{m}$) ទើបបក់ដោយសារខ្យល់ រីឯចរន្ត Thermohaline ជាចរន្តទឹកជ្រៅដែលបណ្តាលមកពីដង់ស៊ីតេទឹកសុទ្ធសាធ។
- **គិតថាទឹកកកសមុទ្រមានជាតិប្រៃដូចទឹកសមុទ្រ ៖** នៅពេលទឹកសមុទ្រកក រចនាសម្ព័ន្ធក្រាមទឹកកកច្រានម៉ូលេគុលអំបិលចេញ ដូច្នេះផ្ទាំងទឹកកកសមុទ្រភាគច្រើនជាទឹកសាប។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ការធ្វើនាវាចរណ៍ពាណិជ្ជកម្មអន្តរជាតិ ៖** នាវាដឹកទំនិញធុនធំទូទាំងពិភពលោកប្រើប្រាស់ផែនទីចរន្តទឹកសមុទ្រដើម្បីជ្រើសរើសផ្លូវធ្វើដំណើរដែលជួយសន្សំសំចៃប្រេងឥន្ធនៈបានរាប់សិបភាគរយ។
- **ជលផល និងរបបជីវចម្រុះ ៖** ចរន្ត Thermohaline នាំអុកស៊ីសែនពីផ្ទៃលើទៅបាតសមុទ្រជ្រៅ និងរុញច្រានសារធាតុចិញ្ចឹមឡើងលើ (Upwelling) ផ្គត់ផ្គង់ដល់សារាយ និងមច្ឆាជាតិ។`,
    body_en: `## 1. Lesson Objectives
- Explain the physical driving mechanisms of the global ocean Thermohaline Circulation conveyor belt.
- Describe the coupled role of water temperature (thermo) and salinity (haline) in dictating seawater density.
- Detail the Gulf Stream's role in North Atlantic climate regulation and poleward heat redistribution.

## 2. Core Theory
### 2.1 Thermohaline Driving Forces
Seawater density ($\\rho$) increases with cooling temperatures and elevated salinity (average ocean salinity $\\approx 35\\,\\text{g/kg}$ or psu). Intense polar surface brine rejection during sea-ice freezing drives deep-water sinking in the subpolar North Atlantic.

### 2.2 Gulf Stream Heat Transport
A swift, warm western boundary current transporting tropical warmth from the Gulf of Mexico toward Western Europe, raising regional temperatures significantly above latitudinal averages.

## 3. Step-by-Step Example
**Problem:** What oceanographic feedback occurs if massive Greenland ice sheet melt discharges into the North Atlantic?
**Solution:** Massive freshwater influx lowers sea surface salinity and density, inhibiting vertical convective sinking, weakening the Atlantic Meridional Overturning Circulation (AMOC).

## 4. Common Pitfalls
- Confounding wind-driven surface gyres with density-driven deep thermohaline conveyor currents.
- Assuming sea ice incorporates oceanic salt (freezing excludes brine crystals into underlying seawater).

## 5. Real-World Applications
- Commercial maritime routing optimizes oceanic current paths to minimize container ship fuel consumption.
- Deep thermohaline ventilation delivers oxygen to benthic ecosystems and drives nutrient upwelling zones.`,
  },
  {
    id: "les-g11-earth-02",
    grade: 11,
    sort_order: 2,
    title_km: "បាតុភូតអែលនីញ៉ូ និងឡានីញ៉ា (ENSO)",
    title_en: "El Niño & La Niña Dynamics (ENSO)",
    summary_km: "ការកើនឡើងកម្តៅទឹកសមុទ្រប៉ាស៊ីហ្វិក ខ្យល់ជំនួញ គ្រោះរាំងស្ងួត និងទឹកជំនន់នៅអាស៊ីអាគ្នេយ៍ និងកម្ពុជា",
    summary_en: "El Niño Southern Oscillation (ENSO), equatorial Pacific sea surface temperature anomalies, Walker circulation, and Cambodian climate impacts",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g11-earth-02" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ស្វែងយល់ពីបាតុភូតអូស៊ីឡាស្យុងប៉ាស៊ីហ្វិកខាងត្បូង ENSO (El Niño-Southern Oscillation)។
- ប្រៀបធៀបលក្ខខណ្ឌអាកាសធាតុធម្មតា លក្ខខណ្ឌ El Niño និងលក្ខខណ្ឌ La Niña។
- វិភាគផលប៉ះពាល់នៃ El Niño និង La Niña មកលើវិស័យកសិកម្ម ធនធានទឹក និងជីវភាពប្រជាជនកម្ពុជា។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. វដ្ត ENSO និងចលនាខ្យល់ Walker
- **លក្ខខណ្ឌប្រក្រតី (Normal Conditions) ៖**
  - ខ្យល់ជំនួញ (Trade Winds) បក់ពីកើតទៅលិច រុញទឹកក្តៅលើផ្ទៃសមុទ្រទៅកកកុញនៅប៉ាស៊ីហ្វិកខាងលិច (អាស៊ីអាគ្នេយ៍/អូស្ត្រាលី) បង្កឱ្យមានភ្លៀងធ្លាក់ទៀងទាត់។
  - នៅឆ្នេរប៉ាស៊ីហ្វិកខាងកើត (ប៉េរូ) ទឹកត្រជាក់សម្បូរសារធាតុចិញ្ចឹមហក់ឡើងលើ (Upwelling) ផ្តល់ទិន្នផលត្រីច្រើន។

### ២.២. បាតុភូតអែលនីញ៉ូ (El Niño - ដំណាក់កាលក្តៅ)
- ខ្យល់ជំនួញចុះខ្សោយខ្លាំង ឬបក់បញ្ច្រាសទិស ធ្វើឱ្យផ្ទៃទឹកក្តៅហូរត្រឡប់ទៅប្រមូលផ្តុំនៅប៉ាស៊ីហ្វិកកណ្តាល និងខាងកើត (ឆ្នេរប៉េរូ)។
- **ផលប៉ះពាល់នៅកម្ពុជា និងអាស៊ីអាគ្នេយ៍ ៖** កើតមាន **គ្រោះរាំងស្ងួតយូរអង្វែង**, រលកកម្តៅកើនឡើងខ្ពស់ ($>40^\\circ\\text{C}$), របបទឹកភ្លៀងធ្លាក់យឺតជាងធម្មតា, និងកម្រិតទឹកទន្លេមេគង្គធ្លាក់ចុះទាប។
- **ផលប៉ះពាល់នៅឆ្នេរប៉េរូ ៖** ទឹកសមុទ្រឡើងក្តៅបំបាត់ Upwelling បំផ្លាញជលផល និងបង្កឱ្យមានភ្លៀងធ្លាក់ជន់លិចលង់។

### ២.៣. បាតុភូតឡានីញ៉ា (La Niña - ដំណាក់កាលត្រជាក់)
- ខ្យល់ជំនួញបក់ខ្លាំងក្លាជាងធម្មតា រុញច្រានទឹកក្តៅមកកកកុញយ៉ាងសម្បើមនៅប៉ាស៊ីហ្វិកខាងលិច។
- **ផលប៉ះពាល់នៅកម្ពុជា ៖** បង្កឱ្យមាន **ភ្លៀងធ្លាក់ជោកជាំខ្លាំង**, ព្យុះត្រូពិចកើតឡើងញឹកញាប់, និង **ទឹកជំនន់ធ្ងន់ធ្ងរ** នៅតាមដងទន្លេមេគង្គ និងបឹងទន្លេសាប។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ក្នុងឆ្នាំដែលមានបាតុភូត El Niño ខ្លាំង តើកសិករខ្មែរដែលធ្វើស្រែវស្សាគួរមានវិធានការបន្សាំបែបណា?

**ដំណោះស្រាយ ៖**
- El Niño បង្កឱ្យរដូវវស្សាមកដល់យឺត និងមានកូនរដូវប្រាំងអូសបន្លាយ (Dry spells) ក្នុងខែកក្កដា-សីហា។
- វិធានការបន្សាំ ៖
  1. ជ្រើសរើសពូជស្រូវស្រាល ឬពូជស្រូវមិនប្រកាន់រដូវដែលធន់នឹងភាពរាំងស្ងួត និងប្រើប្រាស់ទឹករយៈពេលខ្លី (៩០-១០០ ថ្ងៃ)។
  2. ស្តារ និងស្តុកទឹកទុកក្នុងស្រះ អាង និងប្រឡាយមេឱ្យបានអតិបរមាពីដើមរដូវ។
  3. ប្តូរទៅដាំដំណាំរួមផ្សំដែលប្រើប្រាស់ទឹកតិច (ដូចជាពោត សណ្តែក ដំឡូង) នៅតំបន់ខ្វះទឹកស្រោចស្រព។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថា El Niño បង្កទឹកជំនន់នៅកម្ពុជា ៖** នៅកម្ពុជា El Niño បង្កឱ្យមាន **ភាពរាំងស្ងួត និងកម្តៅហួតហែង** រីឯ La Niña ទើបជាអ្នកបង្ក **ភ្លៀងធ្លាក់ខ្លាំង និងទឹកជំនន់**។
- **គិតថា ENSO កើតឡើងជារៀងរាល់ឆ្នាំ ៖** វដ្ត ENSO កើតឡើងមិនទៀងទាត់ឡើយ ជាមធ្យមចន្លោះពី ២ ទៅ ៧ ឆ្នាំម្តង។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ប្រព័ន្ធព្យាករណ៍ និងប្រកាសអាសន្នជាមុន (Early Warning Systems) ៖** ក្រសួងធនធានទឹក និងឧតុនិយមកម្ពុជា តាមដានសន្ទស្សន៍សីតុណ្ហភាពផ្ទៃទឹកសមុទ្រប៉ាស៊ីហ្វិក (ONI index) ដើម្បីជូនដំណឹងជាមុនរាប់ខែដល់កសិករអំពីគ្រោះរាំងស្ងួត ឬទឹកជំនន់។
- **ការគ្រប់គ្រងវារីអគ្គិសនី ៖** ក្នុងឆ្នាំ El Niño អាងស្តុកទឹកទំនប់វារីអគ្គិសនីមានទឹកតិច ការព្យាករណ៍ជួយរៀបចំផែនការផ្គត់ផ្គង់ថាមពលអគ្គិសនីទូទាំងប្រទេសមិនឱ្យដាច់ភ្លើង។`,
    body_en: `## 1. Lesson Objectives
- Understand coupled atmospheric-oceanic teleconnections of the El Niño-Southern Oscillation (ENSO).
- Contrast atmospheric Walker circulation patterns across neutral, El Niño, and La Niña phases.
- Analyze meteorological and socio-economic ramifications of ENSO on Cambodian monsoon agriculture.

## 2. Core Theory
### 2.1 Walker Circulation Dynamics
Under neutral conditions, easterly trade winds push warm surface waters westward into the Indo-Pacific warm pool, driving regular monsoons, while driving nutrient-rich coastal upwelling along Peru.

### 2.2 El Niño Phase (Warm Anomaly)
Trade winds weaken or reverse. Warm equatorial waters slosh eastward across the Pacific.
- **Cambodian Impacts:** Severe precipitation deficits, delayed monsoon onset, extended agricultural droughts, and Mekong basin discharge drops.
- **Eastern Pacific Impacts:** Disrupted marine fisheries upwelling and torrential flooding along coastal South America.

### 2.3 La Niña Phase (Cold Anomaly)
Strengthened easterly trade winds pile excess warm water into the Western Pacific, generating intense tropical low-pressure systems, typhoons, and widespread riverine flooding across Cambodia.

## 3. Step-by-Step Example
**Problem:** What adaptive agricultural agronomy is recommended for Cambodian farmers during forecast El Niño drought years?
**Solution:** Transitioning to short-cycle drought-tolerant rice cultivars (90-day duration), water retention harvesting in local ponds, and micro-irrigation vegetable diversification.

## 4. Common Pitfalls
- Inverting regional ENSO impacts (El Niño causes droughts in Cambodia; La Niña brings excessive rainfall and flooding).
- Assuming ENSO follows rigid annual periodicity (it oscillates quasi-periodically every 2 to 7 years).

## 5. Real-World Applications
- National early-warning systems track Pacific sea-surface temperature indices to alert agricultural communities months in advance.
- Hydroelectric reservoir management balances flood control and dry-season turbine power generation based on ENSO forecasting.`,
  },
  {
    id: "les-g11-earth-03",
    grade: 11,
    sort_order: 3,
    title_km: "វដ្តជីវគីមី ៖ វដ្តកាបូន និងអាសូត",
    title_en: "Biogeochemical Cycles: Carbon & Nitrogen",
    summary_km: "ការផ្លាស់ប្តូរកាបូនរវាងបរិយាកាស ជីវមណ្ឌល និងសមុទ្រ ព្រមទាំងបាក់តេរីចាប់អាសូតក្នុងដី",
    summary_en: "Biogeochemical fluxes, atmospheric carbon reservoirs, oceanic carbonate equilibria, biological nitrogen fixation by Rhizobium, and human perturbations",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g11-earth-03" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ពិពណ៌នាពីអាងស្តុក និងលំហូរកាបូនរវាងបរិយាកាស ជីវមណ្ឌល ជលមណ្ឌល និងធរណីមណ្ឌល។
- ពន្យល់ពីដំណាក់កាលទាំង ៤ នៃវដ្តអាសូត៖ ការចាប់អាសូត, នីត្រាតកម្ម, ការស្រូបយក, និងដេនីត្រាតកម្ម។
- វិភាគពីផលប៉ះពាល់នៃសកម្មភាពមនុស្ស (ការដុតឥន្ធនៈហ្វូស៊ីល និងការប្រើប្រាស់ជីគីមី) លើតុល្យភាពវដ្តទាំងពីរ។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. វដ្តកាបូន (Global Carbon Cycle)
កាបូនជាឆ្អឹងខ្នងនៃសារធាតុសរីរាង្គទាំងអស់ ធ្វើដំណើរឆ្លងកាត់អាងស្តុកធំៗ៖
1. **អាងស្តុក (Reservoirs) ៖**
   - ធរណីមណ្ឌល (ថ្មកំបោរ $\\text{CaCO}_3$ និងប្រេងឥន្ធនៈហ្វូស៊ីល) ៖ ផ្ទុកកាបូនច្រើនជាងគេបំផុតលើផែនដី។
   - មហាសមុទ្រ ៖ ស្រូបយក $\\text{CO}_2$ រលាយជាអ៊ីយ៉ុងប៊ីកាបូណាត ($\\text{HCO}_3^-$)។
   - ជីវមណ្ឌល ៖ ព្រៃឈើ និងរុក្ខជាតិ។
   - បរិយាកាស ៖ ឧស្ម័ន $\\text{CO}_2$ និង $\\text{CH}_4$។
2. **លំហូរ (Fluxes) ៖**
   - **ស្រូបយក ៖** រស្មីសំយោគ ($6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\to \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$) និងការរលាយចូលទឹកសមុទ្រ។
   - **បញ្ចេញ ៖** ដង្ហើមកោសិកា, ការរលួយនៃសាកសព, បន្ទុះភ្នំភ្លើង, និង **ការដុតឥន្ធនៈហ្វូស៊ីល (ប្រេង ធ្យូងថ្ម ឧស្ម័នធម្មជាតិ)** របស់មនុស្ស។

### ២.២. វដ្តអាសូត (Global Nitrogen Cycle)
ឧស្ម័នអាសូត ($\\text{N}_2$) គ្របដណ្តប់ $78\\%$ នៃបរិយាកាស ប៉ុន្តែរុក្ខជាតិមិនអាចស្រូបយកផ្ទាល់បានទេ ព្រោះសម្ព័ន្ធបី $N\\equiv N$ រឹងមាំខ្លាំង៖
1. **ការចាប់អាសូត (Nitrogen Fixation) ៖** បាក់តេរីចាប់អាសូត (ដូចជា *Rhizobium* រស់នៅសហជីវិតក្នុងដុំឫសរុក្ខជាតិអំបូរផ្កាសណ្តែក ឬ *Azotobacter*) បម្លែង $\\text{N}_2 \\to \\text{NH}_4^+$ (អាម៉ូញ៉ូម)។
2. **នីត្រាតកម្ម (Nitrification) ៖** បាក់តេរីក្នុងដីបម្លែង $\\text{NH}_4^+ \\to \\text{NO}_2^-$ (នីទ្រីត ដោយ *Nitrosomonas*) រួចបន្តទៅ $\\text{NO}_3^-$ (នីត្រាត ដោយ *Nitrobacter*) ដែលជាទម្រង់រុក្ខជាតិស្រូបយកបានល្អបំផុត។
3. **ការស្រូបយក និងសំយោគ (Assimilation) ៖** រុក្ខជាតិស្រូបយកនីត្រាតដើម្បីសំយោគអាស៊ីតអាមីណេ និងប្រូតេអ៊ីន។
4. **ដេនីត្រាតកម្ម (Denitrification) ៖** បាក់តេរីដេនីត្រាតកម្មបំប្លែងនីត្រាតក្នុងដីត្រឡប់ទៅជាឧស្ម័ន $\\text{N}_2$ បញ្ចេញទៅក្នុងបរិយាកាសវិញ។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ហេតុអ្វីបានជាកសិករខ្មែរតែងតែដាំដំណាំបង្វិលមុខ ដោយដាំសណ្តែកបាយ ឬសណ្តែកដី ឆ្លាស់គ្នាជាមួយស្រូវ?

**ដំណោះស្រាយ ៖**
- ដំណាំស្រូវស្រូបយកជីជាតិអាសូតយ៉ាងច្រើនពីដីដើម្បីលូតលាស់ ធ្វើឱ្យដីអស់ជីវជាតិ។
- រុក្ខជាតិអំបូរផ្កាសណ្តែក (Legumes) មានដុំឫសផ្ទុកបាក់តេរីសហជីវិត **Rhizobium** ដែលមានសមត្ថភាពចាប់យកឧស្ម័ន $\\text{N}_2$ ពីបរិយាកាសមកបម្លែងជាសមាសធាតុអាសូតក្នុងដី។
- ក្រោយពេលប្រមូលផលសណ្តែក សំណល់ដើម និងឫសរលួយក្លាយជាជីធម្មជាតិដ៏សំបូរបែប ជួយបង្កើនកម្រិតនីត្រាតក្នុងដីឡើងវិញដោយមិនចាំបាច់ទិញជីគីមីថ្លៃ។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថារុក្ខជាតិអាចស្រូប $\\text{N}_2$ តាមស្លឹក ៖** រុក្ខជាតិស្រូបតែ $\\text{CO}_2$ តាមស្លឹកប៉ុណ្ណោះ អាសូតត្រូវតែស្រូបតាមឫសក្រោមទម្រង់ជាអ៊ីយ៉ុង $\\text{NO}_3^-$ ឬ $\\text{NH}_4^+$។
- **គិតថាការដុតព្រៃឈើគ្រាន់តែបាត់បង់ដើមឈើ ៖** វាក៏បំភាយកាបូនរាប់លានតោនដែលស្តុកទុកជាច្រើនទសវត្សរ៍ឱ្យទៅជាឧស្ម័ន $\\text{CO}_2$ ក្នុងបរិយាកាសក្នុងពេលតែប៉ុន្មានម៉ោង។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **បាតុភូតអឺត្រូភីកាស៊ុង (Eutrophication) ៖** ការប្រើប្រាស់ជីគីមីអាសូតលើសកម្រិត ហូរចូលទៅក្នុងបឹងបួរ បណ្តាលឱ្យសារាយរីកសាយកើនឡើងយ៉ាងគំហុក ប្លន់យកអុកស៊ីសែនក្នុងទឹក ធ្វើឱ្យត្រី និងពពួកសត្វទឹកស្លាប់គរជើង។
- **ការស្តុកទុកកាបូនក្នុងព្រៃលិចទឹកកម្ពុជា (Blue Carbon) ៖** ព្រៃកោងកាងតាមឆ្នេរសមុទ្រកោះកុង និងកំពត មានសមត្ថភាពស្តុកទុកកាបូនក្នុងដីភក់ខ្ពស់ជាងព្រៃគោកដល់ទៅ ៤ ដង។`,
    body_en: `## 1. Lesson Objectives
- Trace global carbon pools and biogeochemical exchange fluxes across biosphere and geosphere.
- Detail the biochemical pathway of biological nitrogen fixation, nitrification, and denitrification.
- Assess anthropogenic impacts of synthetic nitrogen fertilizers and fossil hydrocarbon combustion.

## 2. Core Theory
### 2.1 Global Carbon Cycle
- **Major Reservoirs:** Lithosphere sedimentary carbonates ($>99\\%$ of planetary carbon), oceans (dissolved inorganic bicarbonate), terrestrial biosphere, and atmosphere ($CO_2, CH_4$).
- **Anthropogenic Disruption:** Industrial fossil fuel combustion transfers deep geologic carbon into the active atmospheric pool far faster than natural photosynthetic and oceanic sinks can absorb.

### 2.2 Global Nitrogen Cycle
Triple-bonded atmospheric dinitrogen ($N_2$, 78% of air) is chemically inaccessible to autotrophs:
1. **Fixation:** Diazotrophic symbiotic bacteria (*Rhizobium*) reduce $N_2$ to ammonium ($NH_4^+$).
2. **Nitrification:** Soil chemoautotrophs convert $NH_4^+ \\to NO_2^-$ (*Nitrosomonas*) and $NO_2^- \\to NO_3^-$ (*Nitrobacter*).
3. **Assimilation:** Root absorption of nitrate for plant amino acid biosynthesis.
4. **Denitrification:** Anaerobic bacteria reduce nitrates back to atmospheric dinitrogen gas ($N_2$).

## 3. Step-by-Step Example
**Problem:** Why is agricultural legume crop rotation (soybean/peanut with rice) agronomically advantageous?
**Solution:** Legume root nodules harbor symbiotic *Rhizobium* fixing gaseous dinitrogen into bioavailable organic nitrogen, replenishing soil nitrates without synthetic fertilizer inputs.

## 4. Common Pitfalls
- Assuming plants absorb atmospheric dinitrogen gas through stomata (plants exclusively take up soil nitrate and ammonium via root systems).
- Overlooking the immense carbonate rock reservoir when identifying planetary carbon sinks.

## 5. Real-World Applications
- Synthetic nitrogen runoff causes eutrophication, triggering algal blooms and hypoxic dead zones in lakes.
- Coastal mangrove "blue carbon" soils sequester carbon at rates 4 to 10 times higher than terrestrial forests.`,
  },
  {
    id: "les-g11-earth-04",
    grade: 11,
    sort_order: 4,
    title_km: "ការប្រែប្រួលអាកាសធាតុសកល និងការរលាយទឹកកកប៉ូល",
    title_en: "Global Climate Change & Cryosphere Loss",
    summary_km: "ការកើនឡើងកំហាប់ CO₂ លើស ៤២០ ppm ការរលាយផ្ទាំងទឹកកកប៉ូល បាតុភូត Albedo និងកម្ពស់ទឹកសមុទ្រឡើង",
    summary_en: "Keeling curve greenhouse forcing, atmospheric CO2 exceeding 420 ppm, positive ice-albedo feedbacks, polar sheet disintegration, and sea level rise",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g11-earth-04" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- វិភាគខ្សែកោង Keeling Curve និងការកើនឡើងកំហាប់ឧស្ម័នផ្ទះកញ្ចក់ $\\text{CO}_2$ ក្នុងបរិយាកាសលើស $420\\,\\text{ppm}$។
- ពន្យល់ពីយន្តការជះត្រឡប់វិជ្ជមាននៃការរលាយទឹកកក (Ice-Albedo Positive Feedback Loop)។
- វាយតម្លៃផលវិបាកនៃការកើនឡើងកម្ពស់ទឹកសមុទ្រមកលើតំបន់ទំនាប និងដីសណ្តទន្លេមេគង្គកម្ពុជា-វៀតណាម។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. ឥទ្ធិពលផ្ទះកញ្ចក់ និងខ្សែកោង Keeling
- ឧស្ម័នផ្ទះកញ្ចក់ ($\\text{CO}_2, \\text{CH}_4, \\text{N}_2\\text{O}, \\text{H}_2\\text{O}$) ស្រូបយកកាំរស្មីអាំងហ្វ្រាក្រហម (Infrared Heat) ដែលភពផែនដីបញ្ចេញទៅវិញ ហើយជះកម្តៅនោះត្រឡប់មកផ្ទៃដីវិញ។
- **ខ្សែកោង Keeling (Mauna Loa Observatory) ៖**
  - សម័យមុនបដិវត្តន៍ឧស្សាហកម្ម ៖ កំហាប់ $\\text{CO}_2$ មានប្រហែល **$280\\,\\text{ppm}$**។
  - បច្ចុប្បន្ន ៖ កំហាប់ $\\text{CO}_2$ បានកើនឡើងលើស **$420\\,\\text{ppm}$** (កើនឡើងជាង $50\\%$ ក្នុងរយៈពេលត្រឹមតែ ២០០ ឆ្នាំ) ដោយសារការដុតធ្យូងថ្ម ប្រេងកាត និងឧស្ម័ន។

### ២.២. យន្តការរលាយទឹកកក និងចំណាំងផ្លាត Albedo (Ice-Albedo Feedback)
- **Albedo ៖** គឺជាសមត្ថភាពនៃផ្ទៃមួយក្នុងការជះពន្លឺព្រះអាទិត្យត្រឡប់ទៅវិញ។ ផ្ទាំងទឹកកកពណ៌សមាន Albedo ខ្ពស់ខ្លាំង ($85-90\\%$) ជួយការពារកុំឱ្យផែនដីឡើងកម្តៅ។
- **រង្វិលជុំ Feedback វិជ្ជមាន ៖**
  $$\\text{ផែនដីឡើងកម្តៅ} \\to \\text{ទឹកកកសមុទ្ររលាយ} \\to \\text{ផ្ទៃទឹកសមុទ្រងងឹតលាតត្រដាង (Albedo ធ្លាក់ចុះមកនៅត្រឹម } 10\\%)$$
  $$\\to \\text{សមុទ្រស្រូបកម្តៅកាន់តែច្រើន} \\to \\text{ផែនដីកាន់តែក្តៅឡើងថែមទៀត}$$

### ២.៣. ការកើនឡើងកម្ពស់ទឹកសមុទ្រ (Sea Level Rise)
បណ្តាលមកពីកត្តាសំខាន់ពីរ៖
1. **ការពង្រីកមាឌដោយសារកម្តៅ (Thermal Expansion) ៖** នៅពេលទឹកសមុទ្រឡើងកម្តៅ មាឌរបស់វាពង្រីកធំឡើង (ប្រហែល $50\\%$ នៃការកើនឡើងកម្ពស់ទឹកសមុទ្រ)។
2. **ការរលាយផ្ទាំងទឹកកកគោក ៖** ការរលាយផ្ទាំងទឹកកកនៅ Greenland និង Antarctica បញ្ចូលបរិមាណទឹករាប់ពាន់ពាន់លានតោនចូលក្នុងមហាសមុទ្រ។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ហេតុអ្វីបានជាដីសណ្តទន្លេមេគង្គ (Mekong Delta) ត្រូវបានចាត់ទុកថាជាតំបន់ដែលងាយរងគ្រោះបំផុតមួយនៅលើពិភពលោកដោយសារការកើនឡើងកម្ពស់ទឹកសមុទ្រ?

**ដំណោះស្រាយ ៖**
- ដីសណ្តទន្លេមេគង្គមានកម្ពស់ទាបខ្លាំងធៀបនឹងនីវ៉ូសមុទ្រ (កន្លែងជាច្រើនមានកម្ពស់ក្រោម $1-2\\,\\text{m}$)។
- នៅពេលទឹកសមុទ្រកើនឡើងកម្ពស់ $0.5$ ទៅ $1.0\\,\\text{m}$៖
  1. ទឹកប្រៃនឹងជ្រាបចូលជ្រៅក្នុងដីស្រែរាប់សិបគីឡូម៉ែត្រ (Saline Intrusion) បំផ្លាញដំណាំស្រូវ និងទឹកសាបប្រើប្រាស់។
  2. ការបាត់បង់ដីកសិកម្មផលិតស្បៀងធំជាងគេក្នុងតំបន់ គំរាមកំហែងដល់សន្តិសុខស្បៀងនៃប្រជាជនកម្ពុជា និងវៀតណាមរាប់សិបលាននាក់។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថាការរលាយទឹកកកអណ្តែតបង្កើនកម្ពស់ទឹកសមុទ្រ ៖** ទឹកកកសមុទ្រអណ្តែតលើទឹក (Sea ice ដូចជានៅប៉ូលខាងជើង Arctic) នៅពេលរលាយ **មិនបង្កើនកម្ពស់ទឹកសមុទ្រឡើយ** (តាមគោលការណ៍ Archimedes)។ មានតែការរលាយ **ផ្ទាំងទឹកកកគោក (Ice Sheets / Glaciers ដូចជានៅ Greenland និង Antarctica)** ទើបបង្កើនកម្ពស់ទឹកសមុទ្រ។
- **ច្រឡំអាកាសធាតុ (Weather) និងធាតុអាកាស (Climate) ៖** ថ្ងៃត្រជាក់មួយថ្ងៃមិនមែនមានន័យថាការឡើងកម្តៅផែនដីមិនពិតនោះទេ ព្រោះអាកាសធាតុ (Climate) គិតជាមធ្យមភាគរយៈពេល ៣០ ឆ្នាំឡើងទៅ។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **កិច្ចព្រមព្រៀងទីក្រុងប៉ារីស (Paris Agreement 2015) ៖** កិច្ចសន្យាពិភពលោកប្តេជ្ញាទប់ស្កាត់កុំឱ្យការកើនឡើងកម្តៅសកលលើសពី $1.5^\\circ\\text{C}$ ធៀបនឹងសម័យមុនបដិវត្តន៍ឧស្សាហកម្ម។
- **ការវិនិយោគលើថាមពលកកើតឡើងវិញនៅកម្ពុជា ៖** ការកសាងកសិដ្ឋានសូឡាពន្លឺព្រះអាទិត្យ (Solar Farms) និងវារីអគ្គិសនី ដើម្បីកាត់បន្ថយការដុតធ្យូងថ្ម និងប្រេងឥន្ធនៈ។`,
    body_en: `## 1. Lesson Objectives
- Analyze the atmospheric carbon dioxide trajectory via the Mauna Loa Keeling curve exceeding 420 ppm.
- Explain the mechanics of the polar ice-albedo positive feedback destabilization loop.
- Evaluate environmental consequences of sea level rise on low-lying estuarine delta ecosystems.

## 2. Core Theory
### 2.1 Greenhouse Forcing & Keeling Curve
Anthropogenic greenhouse emissions ($\\text{CO}_2, \\text{CH}_4, \\text{N}_2\\text{O}$) absorb and reradiate thermal infrared wavelengths. Atmospheric carbon dioxide has risen from pre-industrial levels of $280\\,\\text{ppm}$ to over $420\\,\\text{ppm}$.

### 2.2 Ice-Albedo Positive Feedback
High-albedo ice sheets ($85-90\\%$ reflectivity) reflect solar radiation. Melting exposes low-albedo open ocean water ($10\\%$ reflectivity), which absorbs more thermal energy, accelerating planetary heating.

### 2.3 Mechanisms of Sea Level Rise
Thermal expansion of warming seawater accounts for $\sim 50\\%$ of global sea level rise, coupled with gravitational terrestrial meltwater runoff from Greenland and Antarctic continental ice sheets.

## 3. Step-by-Step Example
**Problem:** Why is the lower Mekong Delta extremely vulnerable to accelerated sea level rise?
**Solution:** Low topographic relief ($<1-2\\,\\text{m}$ elevation) exposes vast agricultural floodplains to severe saltwater intrusion, threatening rice productivity and freshwater supplies.

## 4. Common Pitfalls
- Believing melting Arctic floating sea ice directly elevates sea levels (Archimedes' principle; only grounded terrestrial ice sheets elevate sea levels).
- Confusing daily weather fluctuations with multi-decadal climatic trends.

## 5. Real-World Applications
- The 2015 Paris Climate Agreement mandates holding global temperature anomalies well below $1.5^\\circ\\text{C}$.
- Rapid grid decarbonization transitioning from fossil thermal combustion toward utility-scale solar photovoltaics.`,
  },
  {
    id: "les-g11-earth-05",
    grade: 11,
    sort_order: 5,
    title_km: "តារាសាស្ត្រ ៖ ប្រព័ន្ធព្រះអាទិត្យ និងកាឡាក់ស៊ី Milky Way",
    title_en: "Astronomy: Stellar Systems & The Milky Way",
    summary_km: "កាឡាក់ស៊ីគូទខ្យង Milky Way ឆ្នាំពន្លឺ ផ្កាយព្រះអាទិត្យ ប្រហោងខ្មៅយក្ស Sagittarius A* និងរចនាសម្ព័ន្ធសកល",
    summary_en: "Spiral barred galaxy Milky Way, light-year distances, Sagittarius A* supermassive black hole, and interstellar matter",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g11-earth-05" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ពិពណ៌នារចនាសម្ព័ន្ធ និងទំហំនៃកាឡាក់ស៊ី Milky Way (មីលគីវេ)៖ ថាស, ប៉ោងកណ្តាល, និងហាឡូ។
- កំណត់និយមន័យខ្នាតតារាសាស្ត្រ៖ ខ្នាតតារាសាស្ត្រ (AU) និង ឆ្នាំពន្លឺ (Light-Year)។
- ស្គាល់ទីតាំងនៃប្រព័ន្ធព្រះអាទិត្យក្នុងកាឡាក់ស៊ី និងវត្តមាននៃប្រហោងខ្មៅយក្ស Sagittarius A*។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. រចនាសម្ព័ន្ធនៃកាឡាក់ស៊ី Milky Way
- **ប្រភេទ ៖** កាឡាក់ស៊ីគូទខ្យងមានរបារកណ្តាល (Barred Spiral Galaxy - SBb)។
- **សមាសធាតុ ៖** ផ្ទុកផ្កាយចន្លោះពី ១០០ ទៅ ៤០០ ពាន់លានដួង ព្រមទាំងពពកធូលី និងឧស្ម័នអន្តរផ្កាយ។
- **ទំហំ ៖** មានអង្កត់ផ្ចិតប្រហែល **១០០ ០០០ ឆ្នាំពន្លឺ (Light-years)** និងកម្រាស់ប្រហែល ១ ០០០ ឆ្នាំពន្លឺនៅត្រង់ថាស។
- **រចនាសម្ព័ន្ធសំខាន់ៗ ៖**
  1. **ថាសកាឡាក់ស៊ី (Disk) ៖** មានដៃគូទខ្យងធំៗ (Perseus, Scutum-Centaurus) សម្បូរផ្កាយក្មេងៗ និងឧស្ម័នបង្កើតផ្កាយថ្មី។
  2. **ប៉ោងកណ្តាល (Bulge) ៖** ដុំពកក្រាស់នៅកណ្តាល សម្បូរផ្កាយចាស់ៗ។
  3. **ហាឡូ (Halo) ៖** តំបន់ស្វ៊ែរព័ទ្ធជុំវិញកាឡាក់ស៊ី សម្បូរកញ្ចុំផ្កាយស្វ៊ែរ (Globular Clusters) និងរូបធាតុខ្មៅ (Dark Matter)។
- **ប្រហោងខ្មៅយក្ស ៖** នៅចំកណ្តាលកាឡាក់ស៊ីមានប្រហោងខ្មៅយក្ស **Sagittarius A*** (ម៉ាសប្រហែល ៤ លានដងនៃម៉ាសព្រះអាទិត្យ)។

### ២.២. ខ្នាតចម្ងាយក្នុងតារាសាស្ត្រ
1. **ខ្នាតតារាសាស្ត្រ (Astronomical Unit - AU) ៖**
   ចម្ងាយមធ្យមពីផែនដីទៅព្រះអាទិត្យ៖
   $$1\\,\\text{AU} \\approx 1.496 \\times 10^8\\,\\text{km} \\approx 150\\,\\text{លានគីឡូម៉ែត្រ}$$
2. **ឆ្នាំពន្លឺ (Light-Year - ly) ៖**
   ចម្ងាយដែលពន្លឺ (ល្បឿន $c = 3 \\times 10^5\\,\\text{km/s}$) ធ្វើដំណើរក្នុងរយៈពេលមួយឆ្នាំ៖
   $$1\\,\\text{ly} = c \\times t = 3 \\times 10^5\\,\\text{km/s} \\times (365.25 \\times 24 \\times 3600\\,\\text{s}) \\approx 9.46 \\times 10^{12}\\,\\text{km}$$

### ២.៣. ទីតាំងនៃប្រព័ន្ធព្រះអាទិត្យ
- ព្រះអាទិត្យស្ថិតនៅលើដៃគូទខ្យងតូចមួយឈ្មោះ **ដៃ Orion (Orion Spur)** នៅចម្ងាយប្រហែល **២៦ ០០០ ទៅ ២៧ ០០០ ឆ្នាំពន្លឺ** ពីចំណុចកណ្តាលកាឡាក់ស៊ី។
- ព្រះអាទិត្យធ្វើដំណើរជុំវិញកណ្តាលកាឡាក់ស៊ីក្នុងល្បឿន $220\\,\\text{km/s}$ និងចំណាយពេលប្រហែល **២៣០ លានឆ្នាំ** សម្រាប់មួយជុំ (ហៅថា ១ ឆ្នាំកាឡាក់ស៊ី Galactic Year)។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ផ្កាយដែលនៅជិតប្រព័ន្ធព្រះអាទិត្យជាងគេគឺ Proxima Centauri ស្ថិតនៅចម្ងាយ $4.24\\,\\text{ឆ្នាំពន្លឺ}$។ គណនាចម្ងាយនេះគិតជាគីឡូម៉ែត្រ (km)។

**ដំណោះស្រាយ ៖**
- យើងដឹងថា $1\\,\\text{ly} \\approx 9.46 \\times 10^{12}\\,\\text{km}$។
- ចម្ងាយគិតជាគីឡូម៉ែត្រគឺ៖
  $$d = 4.24 \\times (9.46 \\times 10^{12}\\,\\text{km}) \\approx 4.01 \\times 10^{13}\\,\\text{km} \\quad (\\text{ប្រហែល ៤០ ទ្រីលានគីឡូម៉ែត្រ!})$$
- បើទោះបីជាយើងជិះយានអវកាសល្បឿនលឿនបំផុតបច្ចុប្បន្ន ($60\\,\\text{km/s}$) ក៏ត្រូវចំណាយពេលជាង ៧០ ០០០ ឆ្នាំទើបទៅដល់!

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថាឆ្នាំពន្លឺជាខ្នាតពេលវេលា ៖** ឆ្នាំពន្លឺ (Light-Year) គឺជា **ខ្នាតចម្ងាយផ្លូវ (Distance)** មិនមែនជាខ្នាតវាស់ពេលវេលាឡើយ។
- **គិតថាប្រព័ន្ធព្រះអាទិត្យស្ថិតនៅចំកណ្តាលកាឡាក់ស៊ី ៖** យើងស្ថិតនៅជាយៗកាឡាក់ស៊ី ចម្ងាយជាង ២៦ ០០០ ឆ្នាំពន្លឺពីកណ្តាល។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **កែវយឺតអវកាស James Webb (JWST) ៖** ថតយករូបភាពកាឡាក់ស៊ីដំបូងៗដែលកកើតឡើងតាំងពីជាង ១៣ ពាន់លានឆ្នាំមុន ជួយឱ្យមនុស្សជាតិយល់ដឹងពីដើមកំណើតនៃសកលលោក។
- **ប្រព័ន្ធកំណត់ទីតាំងសកល (GPS) ៖** ទាមទារការយល់ដឹងច្បាស់លាស់ពីច្បាប់ចលនារបស់ញូតុន និងទ្រឹស្តីរ៉ឺឡាទីវីតេរបស់ Einstein ក្នុងការគណនាគន្លងផ្កាយរណបជុំវិញផែនដី។`,
    body_en: `## 1. Lesson Objectives
- Describe the morphological components of the Milky Way galaxy: disk, central bulge, and spherical halo.
- Define astronomical distance units: the Astronomical Unit (AU) and the Light-Year (ly).
- Locate the Solar System's position along the Orion spur and recognize central supermassive black hole Sagittarius A*.

## 2. Core Theory
### 2.1 Milky Way Architecture
A barred spiral galaxy containing 100-400 billion stars:
- Diameter $\\sim 100{,}000$ light-years; thickness $\\sim 1{,}000$ light-years at disk.
- Central supermassive black hole: **Sagittarius A*** ($M \\approx 4 \\times 10^6 M_\\odot$).
- Three components: thin disk (gas and active star formation), central bulge (older population II stars), and halo (globular clusters and dark matter envelope).

### 2.2 Astronomical Metrics
- **Astronomical Unit (AU):** Mean Earth-Sun orbital separation: $1\\,\\text{AU} \\approx 1.496 \\times 10^8\\,\\text{km}$.
- **Light-Year (ly):** Distance vacuum photons travel over one Julian year: $1\\,\\text{ly} \\approx 9.46 \\times 10^{12}\\,\\text{km}$.

### 2.3 Solar Galactic Orbital Kinematics
Located on the Orion Spur roughly 26,000 light-years from the galactic core, completing one galactic orbit every $\sim 230$ million years at an orbital speed of $220\\,\\text{km/s}$.

## 3. Step-by-Step Example
**Problem:** Calculate the physical distance in kilometers to our nearest stellar neighbor, Proxima Centauri ($4.24\\,\\text{ly}$).
**Solution:** $d = 4.24 \\times (9.46 \\times 10^{12}\\,\\text{km}) \\approx 4.01 \\times 10^{13}\\,\\text{km}$ ($\sim 40$ trillion kilometers).

## 4. Common Pitfalls
- Assuming a light-year is a temporal unit of time rather than a spatial unit of cosmological distance.
- Believing the Sun sits at the center of the Milky Way rather than out in the disk suburbs.

## 5. Real-World Applications
- Deep-space space observatories (Hubble, JWST) capture infrared photons emitted billions of years ago to study cosmic genesis.
- Satellite orbital mechanics and interplanetary trajectory calculations rely on fundamental celestial mechanics.`,
  },

  // ============================================================================
  // ADDITIONAL OFFICIAL MOEYS NATIONAL CURRICULUM LESSONS (GRADE 11 COMPREHENSIVE)
  // ============================================================================

  {
    id: "les-g11-math-06",
    objectiveId: "G11-MATH-C3-L1",
    grade: 11,
    sort_order: 6,
    title_km: "រង្វង់ត្រីកោណមាត្រ និងរូបមន្តគ្រឹះ",
    title_en: "Trigonometric Circle & Fundamental Identities",
    summary_km: "និយមន័យស៊ីនុស កូស៊ីនុស តង់សង់ លើរង្វង់ត្រីកោណមាត្រ និងរូបមន្ត sin² x + cos² x = 1",
    summary_en: "Unit trigonometric circle definitions of sine, cosine, tangent, and fundamental Pythagorean trigonometric identities",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-06" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់អនុគមន៍ត្រីកោណមាត្រក្នុងត្រីកោណកែង និងរង្វាស់មុំជារ៉ាដ្យង់។
- **គោលបំណង៖** កំណត់ $\\cos x, \\sin x, \\tan x$ លើរង្វង់ត្រីកោណមាត្រ និងប្រើរូបមន្តគ្រឹះ $\\sin^2 x + \\cos^2 x = 1$។

## ១. រង្វង់ត្រីកោណមាត្រ (Unit Circle)
រង្វង់មានផ្ចិតត្រង់គល់ $O(0, 0)$ កាំ $R = 1$ តម្រង់ទិសវិជ្ជមានច្រាសទ្រនិចនាឡិកា៖
- **អ័ក្សដេក $Ox$ ៖** អ័ក្សកូស៊ីនុស ($\\cos x$) | **អ័ក្សឈរ $Oy$ ៖** អ័ក្សស៊ីនុស ($\\sin x$)
- $-1 \\le \\cos x \\le 1$ និង $-1 \\le \\sin x \\le 1$ ជានិច្ច។

## ២. រូបមន្តគ្រឹះត្រីកោណមាត្រ
- $\\sin^2 x + \\cos^2 x = 1$
- $\\tan x = \\frac{\\sin x}{\\cos x}$ ($\\cos x \\ne 0$) និង $1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$

## ៣. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **គណនា $\\cos x$ ពី $\\sin x$៖** គេមាន $\\sin x = \\frac{3}{5}$ និង $x \\in (0, \\frac{\\pi}{2})$ (កាដ្រង់ទី ១ ដូច្នេះ $\\cos x > 0$)។ នោះ $\\cos x = \\sqrt{1 - (\\frac{3}{5})^2} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$ និង $\\tan x = \\frac{3/5}{4/5} = \\frac{3}{4}$។

## ៤. សង្ខេបមេរៀន
- ត្រូវពិនិត្យ **កាដ្រង់** ដើម្បីកំណត់សញ្ញា $(+)$ ឬ $(-)$ របស់ $\\sin x$ និង $\\cos x$ មុនដកឫសការេ!

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 3 (ទំព័រ 57–72)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Right-triangle trigonometry and radian angle measure.
- **Objectives:** Locate $\\cos x, \\sin x, \\tan x$ on the unit circle and apply Pythagorean trigonometric identities.

## 1. Unit Circle Definitions
Circle centered at $O(0,0)$ with radius $R = 1$ and counter-clockwise positive orientation:
- Horizontal axis $Ox$: $\\cos x$ | Vertical axis $Oy$: $\\sin x$, both bounded in $[-1, 1]$.

## 2. Fundamental Identities
- $\\sin^2 x + \\cos^2 x = 1$
- $\\tan x = \\frac{\\sin x}{\\cos x}$ and $1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$

## 3. Worked Example (ScienceKH Original)
Given $\\sin x = \\frac{3}{5}$ in Quadrant I ($0 < x < \\frac{\\pi}{2}$, so $\\cos x > 0$): $\\cos x = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$, and $\\tan x = \\frac{3}{4}$.

## 4. Lesson Summary
- Always check the quadrant sign before taking the square root.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 3 (pp. 57–72).`,
  },

  {
    id: "les-g11-math-07",
    objectiveId: "G11-MATH-C1-L1",
    grade: 11,
    sort_order: 7,
    title_km: "ផលបូកតួនៃស្វ៊ីតនព្វន្ត និងស្វ៊ីតធរណីមាត្រ Sn",
    title_en: "Series Sums of Arithmetic & Geometric Sequences",
    summary_km: "រូបមន្តផលបូក n តួដំបូង Sn = n/2(u1 + un) និង Sn = u1(1 - q^n)/(1 - q) ព្រមទាំងអនុវត្តន៍",
    summary_en: "Formulas for finite partial sums of arithmetic progressions Sn = n/2(u1 + un) and geometric sequences Sn = u1(1 - q^n)/(1 - q)",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-07" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះរកតួទី $n$ នៃស្វ៊ីតនព្វន្ត និងធរណីមាត្រ (មេរៀនទី ១)។
- **គោលបំណង៖** គណនាផលបូក $n$ តួដំបូង $S_n$ និងប្រើនិមិត្តសញ្ញា $\\sum$ ក្នុងស្វ៊ីតចំនួនពិត។

## ១. រូបមន្តផលបូក $n$ តួដំបូង ($S_n$)
- **ស្វ៊ីតនព្វន្ត៖**
  $$S_n = u_1 + u_2 + \\dots + u_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n - 1)d]}{2}$$
- **ស្វ៊ីតធរណីមាត្រ ($q \\ne 1$)៖**
  $$S_n = u_1 + u_2 + \\dots + u_n = u_1 \\frac{1 - q^n}{1 - q}$$

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **នព្វន្ត៖** គណនា $S = 2 + 5 + 8 + \\dots + 29$។ មាន $d = 3$, រកចំនួនតួ $n = \\frac{29 - 2}{3} + 1 = 10$ តួ $\\implies S_{10} = \\frac{10(2 + 29)}{2} = 155$។
- **ធរណីមាត្រ៖** $1 + 2 + 4 + 8 + 16 + 32 = 1 \\cdot \\frac{1 - 2^6}{1 - 2} = 63$។

## ៣. សង្ខេបមេរៀន
- រកចំនួនតួ $n$ ឱ្យច្បាស់មុនជំនួសចូលរូបមន្ត $S_n$ (ឧ. $u_1$ ដល់ $u_n$ មាន $n$ តួ)។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 1 ៖ 1. ផលបូកតួនៃស្វ៊ីតផ្សេងៗ (ទំព័រ 2–15)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** General terms $u_n$ for arithmetic and geometric sequences (Lesson 1).
- **Objectives:** Compute finite series sums $S_n$ and determine the number of terms $n$ accurately.

## 1. Partial Sum Formulas
- **Arithmetic:** $S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n-1)d]}{2}$
- **Geometric ($q \\ne 1$):** $S_n = u_1\\frac{1 - q^n}{1 - q}$

## 2. Worked Examples (ScienceKH Original)
- **Arithmetic:** $2 + 5 + 8 + \\dots + 29$ has $n = \\frac{29 - 2}{3} + 1 = 10$ terms, so $S_{10} = \\frac{10(2 + 29)}{2} = 155$.
- **Geometric:** $1 + 2 + 4 + 8 + 16 + 32 = \\frac{1 - 2^6}{1 - 2} = 63$.

## 3. Lesson Summary
- Always verify the exact term count $n$ before applying $S_n$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 1, Section 1 (pp. 2–15).`,
  },

  {
    id: "les-g11-math-08",
    objectiveId: "G11-MATH-C8-L2",
    grade: 11,
    sort_order: 8,
    title_km: "បន្ទាត់ និងប្លង់ក្នុងលំហ",
    title_en: "Lines & Planes in Spatial Geometry",
    summary_km: "ទីតាំងធៀបរវាងបន្ទាត់ និងប្លង់ ភាពស្របគ្នាក្នុងលំហ និងលក្ខខណ្ឌបន្ទាត់កាត់ប្លង់",
    summary_en: "Relative spatial positions of lines and planes, parallelism theorems, and piercing intersections in 3D geometry",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-08" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់បន្ទាត់ស្របក្នុងប្លង់ (ថ្នាក់ទី ៧–៩) និងរូបសូលីត 3D។
- **គោលបំណង៖** កំណត់ទីតាំងធៀបរវាងបន្ទាត់ $(d)$ និងប្លង់ $(P)$ និងលក្ខខណ្ឌស្របគ្នាក្នុងលំហ។

## ១. ទីតាំងធៀបរវាងបន្ទាត់ $(d)$ និងប្លង់ $(P)$
1. **ស្របគ្នា ៖** $(d) \\cap (P) = \\emptyset$
2. **កាត់គ្នាត្រង់ចំណុចមួយ ៖** $(d) \\cap (P) = \\{M\\}$
3. **ស្ថិតក្នុងប្លង់ ៖** $(d) \\subset (P)$ (មានចំណុចរួមយ៉ាងតិច ២)

## ២. លក្ខណៈបន្ទាត់ស្របនឹងប្លង់ និងឧទាហរណ៍ (ScienceKH Original)
- **ទ្រឹស្តីបទ៖** បើ $(d) \\not\\subset (P)$ ហើយ $(d)$ ស្របនឹងបន្ទាត់ $(d') \\subset (P)$ នោះ $(d) \\parallel (P)$។
- **ជីវិតពិត (បន្ទប់រៀន)៖** ជ្រុងខាងលើនៃក្ដារខៀនស្របនឹងជ្រុងផ្ទាល់ដី $(d')$ នៃប្លង់កម្រាលឥដ្ឋ $\\implies$ ជ្រុងខាងលើក្ដារខៀនស្របនឹងប្លង់កម្រាលឥដ្ឋ។

## ៣. សង្ខេបមេរៀន
- បន្ទាត់ពីរក្នុងលំហអាចកាត់គ្នា ស្របគ្នា ឬ **ខ្វែងគ្នា (Skew)** (មិនកាត់ មិនស្រប មិនរួមប្លង់)។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 8 ៖ វ៉ិចទ័រក្នុងលំហ និងប្លង់ (ទំព័រ 189–234)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Coplanar parallel lines and basic 3D solids.
- **Objectives:** Classify relative positions of lines and planes in 3D space and prove line-plane parallelism.

## 1. Line–Plane Relative Positions
1. **Parallel:** $(d) \\cap (P) = \\emptyset$
2. **Intersecting:** $(d) \\cap (P) = \\{M\\}$ (single piercing point)
3. **Contained:** $(d) \\subset (P)$ (at least two points in common)

## 2. Parallelism Criterion & Real-Life Context (ScienceKH Original)
- **Theorem:** If $(d) \\not\\subset (P)$ is parallel to some line $(d') \\subset (P)$, then $(d) \\parallel (P)$.
- **Real-Life:** The top edge of a wall is parallel to the floor baseboard, so it is parallel to the floor plane.

## 3. Lesson Summary
- In 3D space, two lines can intersect, be parallel, or be **skew** (non-coplanar).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 8 (pp. 189–234).`,
  },

  {
    id: "les-g11-math-09",
    objectiveId: "G11-MATH-C8-L1",
    grade: 11,
    sort_order: 9,
    title_km: "បន្ទាត់កែងនឹងប្លង់ និងទ្រឹស្តីបទមុំបីកែង",
    title_en: "Perpendicular Lines to Planes & Three Perpendiculars Theorem",
    summary_km: "លក្ខខណ្ឌបន្ទាត់កែងនឹងប្លង់ ទ្រឹស្តីបទមុំបីកែង និងការគណនាមុំរវាងបន្ទាត់និងប្លង់",
    summary_en: "Criteria for perpendicularity between lines and planes, the theorem of three perpendiculars, and dihedral angles",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-09" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់ទីតាំងធៀបបន្ទាត់ និងប្លង់ (មេរៀនទី ៨)។
- **គោលបំណង៖** ស្រាយបញ្ជាក់បន្ទាត់កែងនឹងប្លង់ និងអនុវត្តទ្រឹស្តីបទបន្ទាត់កែងទាំងបី។

## ១. លក្ខណៈបន្ទាត់កែងនឹងប្លង់
បន្ទាត់ $(d)$ កែងនឹងប្លង់ $(P)$ លុះត្រាតែ $(d)$ កែងនឹង **បន្ទាត់កាត់គ្នាពីរ** ដែលស្ថិតក្នុងប្លង់ $(P)$។
- បើ $(d) \\perp (P)$ នោះ $(d)$ កែងនឹង **គ្រប់បន្ទាត់ទាំងអស់** ក្នុងប្លង់ $(P)$។

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត (ScienceKH Original)
- **បង្គោលទង់ជាតិ៖** ដើម្បីដឹងថាបង្គោលទង់ជាតិឈរកែងនឹងទីធ្លា ជាងសំណង់ប្រើកែងវាស់ត្រឹមតែ **២ ទិសកាត់គ្នា** នៅគល់បង្គោលជាការស្រេច (មិនបាច់វាស់គ្រប់ទិសទេ)។
- **គូប $ABCD.A'B'C'D'$៖** ទ្រនុង $AA' \\perp AB$ និង $AA' \\perp AD \\implies AA' \\perp (ABCD)$។

## ៣. សង្ខេបមេរៀន
- កែងនឹងប្លង់ $=$ កែងនឹងបន្ទាត់កាត់គ្នា ២ ក្នុងប្លង់នោះ។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 8 (ទំព័រ 190–215)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Relative positions of lines and planes (Lesson 8).
- **Objectives:** Prove line-to-plane perpendicularity and apply perpendicularity in 3D solids.

## 1. Perpendicularity Criterion
A line $(d)$ is perpendicular to a plane $(P)$ if and only if $(d)$ is perpendicular to **two intersecting lines** in $(P)$. Once $(d) \\perp (P)$, it is perpendicular to every line in $(P)$.

## 2. Real-Life & Worked Example (ScienceKH Original)
- **Flagpole Check:** A builder only needs to check $90^\\circ$ against two intersecting ground directions to verify a flagpole is vertical to the courtyard.
- **Cube $ABCD.A'B'C'D'$:** Since $AA' \\perp AB$ and $AA' \\perp AD$, we get $AA' \\perp (ABCD)$.

## 3. Lesson Summary
- Perpendicular to two intersecting lines in $(P)$ $\\implies$ perpendicular to the whole plane $(P)$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 8, Section 1 (pp. 190–215).`,
  },

  {
    id: "les-g11-math-10",
    objectiveId: "G11-MATH-C6-L1",
    grade: 11,
    sort_order: 10,
    title_km: "ព្រឹត្តិការណ៍ និងការគណនាប្រូបាប៊ីលីតេគ្រឹះ",
    title_en: "Events, Sample Space & Introductory Probability",
    summary_km: "លំហសំណាក Ω ព្រឹត្តិការណ៍ ច្បាប់ឡាប្លាស P(A) = n(A) / n(Ω) និងផលបូកប្រូបាប",
    summary_en: "Sample space Ω, event subsets, classical Laplace probability P(A) = n(A) / n(Ω), and addition rule of probability",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-10" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះរាប់ចំនួនករណី (បន្សំ $C_n^k$ និងចម្លាស់)។
- **គោលបំណង៖** គណនាប្រូបាប៊ីលីតេក្លាស៊ិក អនុវត្តវិធានបូក និងប្រូបាបមានលក្ខខណ្ឌ $P(A|B)$។

## ១. រូបមន្តប្រូបាប៊ីលីតេសំខាន់ៗ
- **ឡាប្លាស៖** $P(A) = \\frac{n(A)}{n(\\Omega)}$ ($0 \\le P(A) \\le 1$, $P(\\emptyset) = 0$, $P(\\Omega) = 1$)
- **វិធានបូក៖** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$
- **ប្រូបាបមានលក្ខខណ្ឌ៖** $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$)

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **វិធានបូក៖** ក្នុងថ្នាក់មួយ $P(\\text{គណិត}) = 0.6$, $P(\\text{រូប}) = 0.5$, និង $P(\\text{ទាំងពីរ}) = 0.3$។ ប្រូបាបសិស្សចូលចិត្តយ៉ាងតិចមួយមុខគឺ $0.6 + 0.5 - 0.3 = 0.8$។
- **មានលក្ខខណ្ឌ៖** បើដឹងថាសិស្សនោះចូលចិត្តរូប ($B$) ឱកាសដែលគាត់ចូលចិត្តគណិត ($A$) ផងគឺ $P(A|B) = \\frac{0.3}{0.5} = 0.6$។

## ៣. សង្ខេបមេរៀន
- កុំភ្លេចដក $P(A \\cap B)$ ចេញកុំឱ្យរាប់ស្ទួននៅពេលគណនា $P(A \\cup B)$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 6 ៖ ប្រូបាបមានលក្ខខណ្ឌ (ទំព័រ 117–134)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Counting principles and combinations $C_n^k$.
- **Objectives:** Compute classical probability, apply the addition rule, and evaluate conditional probability $P(A|B)$.

## 1. Core Probability Formulas
- **Laplace:** $P(A) = \\frac{n(A)}{n(\\Omega)}$ ($0 \\le P(A) \\le 1$)
- **Addition Rule:** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$
- **Conditional Probability:** $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$)

## 2. Worked Example (ScienceKH Original)
In a class, $P(\\text{Math}) = 0.6$, $P(\\text{Physics}) = 0.5$, and $P(\\text{Both}) = 0.3$.
- At least one: $P(M \\cup P) = 0.6 + 0.5 - 0.3 = 0.8$.
- Given Physics, probability of Math: $P(M|P) = \\frac{0.3}{0.5} = 0.6$.

## 3. Lesson Summary
- Subtract $P(A \\cap B)$ to avoid double-counting overlapping events.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 6 (pp. 117–134).`,
  },

  {
    id: "les-g11-phys-06",
    grade: 11,
    sort_order: 6,
    title_km: "ច្បាប់អូមសម្រាប់សៀគ្វីទាំងមូល",
    title_en: "Ohm's Law for Complete Closed Circuits",
    summary_km: "កម្លាំងអគ្គិសនីចលករ E រេស៊ីស្តង់ក្នុង r ច្បាប់អូម I = E / (R + r) តង់ស្យុងរវាងប៉ូល U = E - rI និងបាតុភូតកាត់សៀគ្វី",
    summary_en: "Electromotive force E, internal resistance r, closed loop Ohm's law I = E/(R+r), terminal voltage U = E - rI, and short circuits",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g11-phys-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់និយមន័យកម្លាំងអគ្គិសនីចលករ $E$ (EMF) និងរេស៊ីស្តង់ក្នុង $r$ នៃប្រភពអគ្គិសនី។
- អនុវត្តច្បាប់អូមសម្រាប់សៀគ្វីបិទទាំងមូល $I = \\frac{E}{R_{\\text{ext}} + r}$។
- គណនាតង់ស្យុងរវាងប៉ូលនៃប្រភព $U = E - rI$ និងពន្យល់ពីបាតុភូតកាត់សៀគ្វី (Short-circuit)។

## ២. ខ្លឹមសារស្នូល (Core Content & Formulas)
1. **កម្លាំងអគ្គិសនីចលករនៃប្រភព (Electromotive Force $E$) ៖**
   - $E$ គឺជាការងារដែលកម្លាំងក្រៅធ្វើដើម្បីផ្លាស់ទីបន្ទុក $1\\text{ C}$ ជុំវិញសៀគ្វីបិទទាំងមូល ($E$ គិតជាវ៉ុល $\\text{V}$)។
   - គ្រប់ប្រភពចរន្តពិតប្រាកដតែងតែមាន **រេស៊ីស្តង់ក្នុង $r$** (គិតជាអូម $\\Omega$)។
2. **ច្បាប់អូមសម្រាប់សៀគ្វីទាំងមូល (Ohm's Law for Complete Circuit) ៖**
   $$I = \\frac{E}{R_{\\text{ext}} + r}$$
   - $I$ ៖ អាំងតង់ស៊ីតេចរន្តក្នុងសៀគ្វី (Ampere - $\\text{A}$)
   - $E$ ៖ កម្លាំងអគ្គិសនីចលករ ($\\text{V}$)
   - $R_{\\text{ext}}$ ៖ រេស៊ីស្តង់សរុបនៃបន្ទុកខាងក្រៅ ($\\Omega$)
   - $r$ ៖ រេស៊ីស្តង់ក្នុងនៃប្រភព ($\\Omega$)
3. **តង់ស្យុងរវាងប៉ូលនៃប្រភព (Terminal Voltage $U$) ៖**
   $$U = E - r \\cdot I \\iff U = R_{\\text{ext}} \\cdot I$$
   - ពេលសៀគ្វីចំហ ($I = 0$) ៖ $U = E$ (តង់ស្យុងរវាងប៉ូលស្មើនឹងកម្លាំងអគ្គិសនីចលករ)។
   - ពេលសៀគ្វីដំណើរការ ($I > 0$) ៖ $U < E$ (តង់ស្យុងរវាងប៉ូលតែងតែតូចជាង $E$ ដោយសារការធ្លាក់តង់ស្យុង $rI$ ក្នុងប្រភព)។
4. **បាតុភូតកាត់សៀគ្វី (Short Circuit) ៖**
   - កើតឡើងនៅពេលប៉ូលទាំងពីរនៃប្រភពត្រូវភ្ជាប់គ្នាដោយផ្ទាល់គ្មានបន្ទុកក្រៅ ($R_{\\text{ext}} \\approx 0$) ៖
     $$I_{\\text{sc}} = \\frac{E}{r}$$
   - ដោយសារ $r$ តូចខ្លាំង នាំឱ្យ $I_{\\text{sc}}$ កើនឡើងធំមហិមា បង្កជាកម្តៅខ្លាំងអាចឆេះថ្ម ឬខ្សែភ្លើង!

## ៣. ឧទាហរណ៍គំរូ និងដំណោះស្រាយលម្អិត (Progressive Worked Examples)
**ឧទាហរណ៍ ៖** អាគុយមួយមានកម្លាំងអគ្គិសនីចលករ $E = 12\\text{ V}$ និងរេស៊ីស្តង់ក្នុង $r = 0.5\\,\\Omega$ ផ្គត់ផ្គង់ចរន្តទៅកាន់អំពូលភ្លើងខាងក្រៅដែលមានរេស៊ីស្តង់ $R = 5.5\\,\\Omega$។
1. គណនាអាំងតង់ស៊ីតេចរន្ត $I$ ក្នុងសៀគ្វី។
2. គណនាតង់ស្យុងរវាងប៉ូល $U$ នៃអាគុយ។
3. គណនាចរន្តកាត់សៀគ្វី $I_{\\text{sc}}$ ប្រសិនបើចៃដន្យខ្សែភ្លើងប៉ះគ្នាផ្ទាល់។

*ដំណោះស្រាយ ៖*
1. តាមច្បាប់អូមសម្រាប់សៀគ្វីទាំងមូល ៖
   $$I = \\frac{E}{R + r} = \\frac{12}{5.5 + 0.5} = \\frac{12}{6} = 2\\text{ A}$$
2. តង់ស្យុងរវាងប៉ូលអាគុយ ៖
   $$U = E - r \\cdot I = 12 - (0.5 \\times 2) = 12 - 1 = 11\\text{ V}$$
   (ផ្ទៀងផ្ទាត់ ៖ $U = R \\cdot I = 5.5 \\times 2 = 11\\text{ V}$ ដូចគ្នា)។
3. ចរន្តកាត់សៀគ្វី ៖
   $$I_{\\text{sc}} = \\frac{E}{r} = \\frac{12}{0.5} = 24\\text{ A}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំរវាង $E$ និង $U$ ៖** $E$ គឺជាលក្ខណៈថេរនៃប្រភព ចំណែក $U = E - rI$ ថយចុះនៅពេលចរន្តប្រើប្រាស់ $I$ កើនឡើង។
- **ភ្លេចបូករេស៊ីស្តង់ក្នុង $r$ ៖** ភាគបែងត្រូវតែជា $(R + r)$ ជានិច្ច មិនមែនត្រឹមតែ $R$ ទេ។

## ៥. ការអនុវត្តក្នុងជីវិតជាក់ស្តែង និង STEM (Real-World Applications)
- **ការធ្វើតេស្តសុខភាពអាគុយរថយន្ត (Battery Load Testing) ៖** វាស់ការធ្លាក់ចុះនៃ $U$ ពេលបញ្ឆេះម៉ាស៊ីន ដើម្បីដឹងថារេស៊ីស្តង់ក្នុង $r$ កើនឡើងខូចអាគុយឬនៅ។
- **ប្រព័ន្ធហ្វុយស៊ីប និងឌីសង់ទ័រ (Fuses & Breakers) ៖** កាត់ផ្តាច់សៀគ្វីភ្លាមៗពេលមានចរន្តកាត់សៀគ្វី $I_{\\text{sc}}$ ខ្ពស់ដើម្បីការពារគ្រោះអគ្គិភ័យ។`,
    body_en: `## 1. Learning Objectives
- Define EMF E (Volts) and internal resistance r (Ohms).
- Apply closed loop Ohm's law: I = E / (R_ext + r).
- Calculate terminal voltage U = E - rI and short-circuit current I_sc = E/r.

## 2. Core Content & Formulas
- Closed loop: I = E / (R + r).
- Terminal voltage: U = E - rI = RI.
- Short-circuit current: I_sc = E / r (when R = 0).

## 3. Worked Example
E = 12 V, r = 0.5 Ω, R = 5.5 Ω:
I = 12 / (5.5 + 0.5) = 2 A.
U = 12 - 0.5(2) = 11 V.
Short-circuit current I_sc = 12 / 0.5 = 24 A.

## 4. Common Pitfalls
- EMF E is constant for a given cell; terminal voltage U drops as current load increases.
- Internal resistance r cannot be neglected under high-current loads.

## 5. Applications
Automotive starter batteries, circuit breaker design, and internal resistance degradation monitoring.`,
  },

  {
    id: "les-g11-phys-07",
    grade: 11,
    sort_order: 7,
    title_km: "កម្លាំងអេឡិចត្រូម៉ាញេទិច ឬកម្លាំងឡាប្លាស",
    title_en: "Laplace Electromagnetic Force on Conductors",
    summary_km: "កម្លាំងឡាប្លាស F = I L B sin θ វិធានដៃស្តាំ ម៉ូម៉ង់គូកម្លាំង និងគោលការណ៍ដំណើរការនៃម៉ូទ័រអគ្គិសនី",
    summary_en: "Laplace force F = I L B sin θ acting on current-carrying conductors in magnetic fields and DC electric motors",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g11-phys-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- យល់ពីអន្តរកម្មរវាងដែនម៉ាញេទិច និងចរន្តអគ្គិសនីក្នុងខ្សែចម្លង។
- អនុវត្តរូបមន្តកម្លាំងឡាប្លាស $F = I \\cdot L \\cdot B \\cdot \\sin\\theta$ គណនាកម្លាំងលើអង្កត់ខ្សែចម្លង។
- ប្រើប្រាស់វិធានដៃស្តាំកំណត់ទិសដៅនៃកម្លាំងឡាប្លាស។
- ពន្យល់ពីគោលការណ៍ដំណើរការនៃម៉ូទ័រអគ្គិសនីចរន្តជាប់ (DC Motor) តាមរយៈគូកម្លាំងឡាប្លាស។

## ២. ខ្លឹមសារស្នូល (Core Content & Formulas)
1. **រូបមន្តកម្លាំងឡាប្លាស (Laplace Force Formula) ៖**
   $$F = I \\cdot L \\cdot B \\cdot \\sin(\\theta)$$
   - $F$ ៖ កម្លាំងឡាប្លាស (ញូតុន $\\text{N}$)
   - $I$ ៖ អាំងតង់ស៊ីតេចរន្តឆ្លងកាត់ខ្សែ (Ampere - $\\text{A}$)
   - $L$ ៖ ប្រវែងខ្សែចម្លងដែលស្ថិតក្នុងដែនម៉ាញេទិច (ម៉ែត្រ $\\text{m}$)
   - $B$ ៖ អាំងឌុចស្យុងម៉ាញេទិច (តេស្លា $\\text{T}$)
   - $\\theta = (\\vec{I}, \\vec{B})$ ៖ មុំរវាងទិសដៅចរន្ត និងខ្សែដែនម៉ាញេទិច
2. **ករណីពិសេសនៃមុំ $\\theta$ ៖**
   - បើ $\\vec{I} \\perp \\vec{B}$ ($\\theta = 90^\\circ$) ៖ $F_{\\text{max}} = I \\cdot L \\cdot B$ (កម្លាំងអតិបរមា)
   - បើ $\\vec{I} \\parallel \\vec{B}$ ($\\theta = 0^\\circ$ ឬ $180^\\circ$) ៖ $F = 0$ (គ្មានកម្លាំងម៉ាញេទិចទេ)
3. **វិធានដៃស្តាំសម្រាប់កម្លាំងឡាប្លាស ៖**
   - ដាក់បាតដៃស្តាំបែរទទួលខ្សែដែន $\\vec{B}$ (ខ្សែដែនធ្លាក់ចំកណ្តាលបាតដៃ)។
   - ម្រាមដៃទាំងបួនចង្អុលតាមទិសដៅចរន្ត $I$។
   - មេដៃលាតកែង $90^\\circ$ ចង្អុលតាមទិសដៅនៃកម្លាំងឡាប្លាស $\\vec{F}$។
4. **គូកម្លាំងម៉ាញេទិចលើស៊ុមខ្សែចរន្ត (Torque on a Current Loop) ៖**
   $$M = I \\cdot S \\cdot B \\cdot \\sin(\\alpha)$$
   - បង្កើតម៉ូម៉ង់វិលធ្វើឱ្យស៊ុមខ្សែវិលជុំវិញអ័ក្ស (ជាគោលការណ៍គ្រឹះនៃម៉ូទ័រអគ្គិសនី)។

## ៣. ឧទាហរណ៍គំរូ និងដំណោះស្រាយលម្អិត (Progressive Worked Examples)
**ឧទាហរណ៍ ៖** របារចម្លងមួយមានប្រវែង $L = 25\\text{ cm} = 0.25\\text{ m}$ ផ្ទុកចរន្ត $I = 4\\text{ A}$ ស្ថិតក្នុងដែនម៉ាញេទិចស្មើ $B = 0.5\\text{ T}$។
1. គណនាកម្លាំងឡាប្លាស $F$ បើខ្សែចម្លងកាត់កែងនឹងដែនម៉ាញេទិច ($\\theta = 90^\\circ$)។
2. គណនាកម្លាំងឡាប្លាស $F'$ បើខ្សែចម្លងទ្រេតបង្កើតមុំ $\\theta = 30^\\circ$ ជាមួយដែនម៉ាញេទិច។

*ដំណោះស្រាយ ៖*
1. ពេលកាត់កែង ($\\theta = 90^\\circ$) ៖
   $$F = I \\cdot L \\cdot B \\cdot \\sin(90^\\circ) = 4 \\times 0.25 \\times 0.5 \\times 1 = 0.5\\text{ N}$$
2. ពេលបង្កើតមុំ $\\theta = 30^\\circ$ ៖
   $$F' = I \\cdot L \\cdot B \\cdot \\sin(30^\\circ) = 4 \\times 0.25 \\times 0.5 \\times 0.5 = 0.25\\text{ N}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថាខ្សែស្របនឹងដែនរងកម្លាំងខ្លាំង ៖** កាលណាខ្សែចម្លងស្របនឹងខ្សែដែនម៉ាញេទិច ($\\theta = 0^\\circ$) នោះ $\\sin(0^\\circ) = 0$ នាំឱ្យ $F = 0$ គ្មានកម្លាំងកើតឡើងឡើយ!
- **ភ្លេចប្តូរប្រវែង $L$ ជាម៉ែត្រ ៖** ត្រូវតែប្តូរពី $\\text{cm}$ ទៅ $\\text{m}$ ជានិច្ចមុននឹងគុណ។

## ៥. ការអនុវត្តក្នុងជីវិតជាក់ស្តែង និង STEM (Real-World Applications)
- **ម៉ូទ័រអគ្គិសនី (Electric Motors) ៖** បំប្លែងថាមពលអគ្គិសនីទៅជាថាមពលមេកានិចក្នុងកង្ហារ រថយន្តអគ្គិសនី ម៉ាស៊ីនបោកគក់។
- **ឧបករណ៍បំពងសំឡេង (Loudspeakers) ៖** ចរន្តសញ្ញាសំឡេងឆ្លងកាត់បូប៊ីនក្នុងដែនមេដែកបង្កើតកម្លាំងឡាប្លាសញ័រភ្នាសបំពងបង្កើតរលកសំឡេង។`,
    body_en: `## 1. Learning Objectives
- Analyze interaction between magnetic fields and electric currents.
- Apply Laplace force formula: F = I L B sin θ.
- Use the right-hand rule to find force direction on conductor segments.
- Understand DC motor operation based on magnetic torque.

## 2. Core Content & Formulas
- Laplace Force: F = I L B sin θ.
- Max force at θ = 90° (perpendicular); zero force at θ = 0° (parallel).
- Right-hand rule: Palm receives B, fingers along I, thumb points to F.
- Torque on current loop: M = I S B sin α.

## 3. Worked Example
L = 25 cm = 0.25 m, I = 4 A, B = 0.5 T:
At θ = 90°: F = 4(0.25)(0.5)(1) = 0.5 N.
At θ = 30°: F = 4(0.25)(0.5)(0.5) = 0.25 N.

## 4. Common Pitfalls
- When current runs parallel to B (θ = 0°), force is zero, not maximum.
- Length L must be in meters.

## 5. Applications
DC electric motors, audio speaker voice coils, and analog galvanometers.`,
  },

  {
    id: "les-g11-phys-08",
    grade: 11,
    sort_order: 8,
    title_km: "ការផ្គុំប្រភពចរន្ត ថាមពល និងទិន្នផលនៃប្រភព",
    title_en: "Grouping of Cells, Electric Power & Efficiency",
    summary_km: "ការផ្គុំប្រភពជាស៊េរី និងជាខ្នែង ថាមពលអគ្គិសនីសរុប P = EI អានុភាពមានប្រយោជន៍ P = UI និងទិន្នផល η = U / E",
    summary_en: "Series and parallel cell grouping, total generated power P = EI, load power P = UI, and electrical efficiency η = U/E",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g11-phys-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនាកម្លាំងអគ្គិសនីចលករសមមូល $E_{\\text{eq}}$ និងរេស៊ីស្តង់ក្នុងសមមូល $r_{\\text{eq}}$ នៃការផ្គុំប្រភពជាស៊េរី និងជាខ្នែង។
- គណនាអានុភាពសរុបដែលប្រភពផលិត $P_{\\text{total}} = E \\cdot I$ និងអានុភាពមានប្រយោជន៍ $P_u = U \\cdot I$។
- គណនាអានុភាពបាត់បង់តាមកម្តៅហ្សូលក្នុងប្រភព $P_j = r \\cdot I^2$ និងសមីការតុល្យភាពអានុភាព។
- គណនាទិន្នផលនៃប្រភពអគ្គិសនី $\\eta = \\frac{P_u}{P_{\\text{total}}} = \\frac{U}{E} = \\frac{R}{R + r}$។

## ២. ខ្លឹមសារស្នូល (Core Content & Formulas)
1. **ការផ្គុំប្រភពចរន្តអគ្គិសនី (Grouping of Cells) ៖**
   - **ផ្គុំជាស៊េរី ($n$ ថ្មដូចគ្នា) ៖**
     $$E_{\\text{eq}} = n \\cdot E, \\quad r_{\\text{eq}} = n \\cdot r$$
     (ប្រើដើម្បីទទួលបានតង់ស្យុងខ្ពស់)។
   - **ផ្គុំជាខ្នែង ($n$ ថ្មដូចគ្នា) ៖**
     $$E_{\\text{eq}} = E, \\quad r_{\\text{eq}} = \\frac{r}{n}$$
     (ប្រើដើម្បីកាត់បន្ថយរេស៊ីស្តង់ក្នុង ផ្តល់ចរន្តខ្លាំងបានយូរ)។
2. **អានុភាព និងថាមពលក្នុងសៀគ្វី (Power & Energy Balance) ៖**
   - អានុភាពសរុបផលិតដោយប្រភព ៖ $P_{\\text{total}} = E \\cdot I$
   - អានុភាពមានប្រយោជន៍លើបន្ទុកក្រៅ ៖ $P_u = U \\cdot I = R \\cdot I^2$
   - អានុភាពកម្តៅសាយភាយក្នុងប្រភព (Joule loss) ៖ $P_j = r \\cdot I^2$
   - តុល្យភាពអានុភាព ៖ $P_{\\text{total}} = P_u + P_j \\iff E \\cdot I = U \\cdot I + r \\cdot I^2$
3. **ទិន្នផលនៃប្រភព (Generator Electrical Efficiency $\\eta$) ៖**
   $$\\eta = \\frac{P_u}{P_{\\text{total}}} = \\frac{U \\cdot I}{E \\cdot I} = \\frac{U}{E} = \\frac{R}{R + r}$$
   - ទិន្នផលតែងតែ $\\eta < 1$ (ឬ $< 100\\%$) ជានិច្ច ព្រោះមានការបាត់បង់កម្តៅក្នុងរេស៊ីស្តង់ក្នុង $r$។

## ៣. ឧទាហរណ៍គំរូ និងដំណោះស្រាយលម្អិត (Progressive Worked Examples)
**ឧទាហរណ៍ ៖** គេមានថ្មពិល ៤ គ្រាប់ដូចគ្នា ដែលគ្រាប់នីមួយៗមាន $E = 1.5\\text{ V}$ និង $r = 0.5\\,\\Omega$ ផ្គុំជាស៊េរី ភ្ជាប់ទៅនឹងរេស៊ីស្តង់បន្ទុកក្រៅ $R = 8\\,\\Omega$។
1. គណនា $E_{\\text{eq}}$, $r_{\\text{eq}}$ និងចរន្ត $I$ ក្នុងសៀគ្វី។
2. គណនាអានុភាពសរុប $P_{\\text{total}}$ អានុភាពមានប្រយោជន៍ $P_u$ និងទិន្នផល $\\eta$ នៃបណ្តុំថ្ម។

*ដំណោះស្រាយ ៖*
1. ផ្គុំជាស៊េរី ៖
   $$E_{\\text{eq}} = 4 \\times 1.5 = 6\\text{ V}, \\quad r_{\\text{eq}} = 4 \\times 0.5 = 2\\,\\Omega$$
   ចរន្តក្នុងសៀគ្វី ៖
   $$I = \\frac{E_{\\text{eq}}}{R + r_{\\text{eq}}} = \\frac{6}{8 + 2} = \\frac{6}{10} = 0.6\\text{ A}$$
2. អានុភាព និងទិន្នផល ៖
   $$P_{\\text{total}} = E_{\\text{eq}} \\cdot I = 6 \\times 0.6 = 3.6\\text{ W}$$
   $$P_u = R \\cdot I^2 = 8 \\times (0.6)^2 = 8 \\times 0.36 = 2.88\\text{ W}$$
   (អានុភាពបាត់បង់ ៖ $P_j = r_{\\text{eq}} \\cdot I^2 = 2 \\times 0.36 = 0.72\\text{ W}$; ពិនិត្យ $2.88 + 0.72 = 3.6\\text{ W}$)
   ទិន្នផល ៖
   $$\\eta = \\frac{P_u}{P_{\\text{total}}} = \\frac{2.88}{3.6} = 0.80 = 80\\% \\quad \\left(\\text{ឬ } \\frac{R}{R + r} = \\frac{8}{10} = 80\\%\\right)$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថាការផ្គុំជាខ្នែងបូកកម្លាំងអគ្គិសនីចលករ ៖** ពេលផ្គុំជាខ្នែង $E_{\\text{eq}} = E$ ដដែល មិនមែន $nE$ ទេ (មានតែការផ្គុំជាស៊េរីទេដែលបូក $E$)។
- **ច្រឡំអានុភាពសរុប និងអានុភាពមានប្រយោជន៍ ៖** $P_{\\text{total}} = EI$ ធំជាង $P_u = UI$ ជានិច្ច។

## ៥. ការអនុវត្តក្នុងជីវិតជាក់ស្តែង និង STEM (Real-World Applications)
- **កញ្ចប់អាគុយរថយន្តអគ្គិសនី (Electric Vehicle Battery Packs) ៖** ផ្គុំកោសិកា Li-ion រាប់ពាន់គ្រាប់ជាស៊េរីដើម្បីបានតង់ស្យុងខ្ពស់ ($400\\text{ V} - 800\\text{ V}$) និងជាខ្នែងដើម្បីបានសមត្ថភាពផ្ទុកធំ។
- **ប្រព័ន្ធបន្ទះស្រូបពន្លឺព្រះអាទិត្យ (Solar Photovoltaic Strings) ៖** តជាស៊េរីដើម្បីបង្កើនតង់ស្យុងផ្គត់ផ្គង់ទៅអាំងវែទ័រ (Inverter)។`,
    body_en: `## 1. Learning Objectives
- Calculate equivalent EMF E_eq and resistance r_eq for series and parallel cell networks.
- Determine total generated power P_total = E I and load power P_u = U I.
- Account for internal Joule loss P_j = r I^2.
- Compute generator electrical efficiency η = P_u / P_total = U / E = R / (R + r).

## 2. Core Content & Formulas
- Series cells: E_eq = nE, r_eq = nr.
- Parallel identical cells: E_eq = E, r_eq = r/n.
- Power balance: P_total = P_u + P_j => E I = U I + r I^2.
- Efficiency: η = P_u / P_total = U / E = R / (R + r).

## 3. Worked Example
Four 1.5 V, 0.5 Ω cells in series with R = 8 Ω load:
E_eq = 6 V, r_eq = 2 Ω => I = 6 / 10 = 0.6 A.
P_total = 6(0.6) = 3.6 W.
P_u = 8(0.36) = 2.88 W.
Efficiency η = 2.88 / 3.6 = 80%.

## 4. Common Pitfalls
- Parallel grouping does not multiply EMF; E_eq remains E while internal resistance decreases to r/n.
- Efficiency is strictly less than 100% due to internal dissipation rI^2.

## 5. Applications
EV battery arrays (Tesla/BYD modules), laptop battery multi-cell packs, and solar PV strings.`,
  },

  {
    id: "les-g11-phys-09",
    grade: 11,
    sort_order: 9,
    title_km: "ដែនម៉ាញេទិចបង្កើតដោយចរន្តអគ្គិសនី",
    title_en: "Magnetic Fields Created by Electric Currents",
    summary_km: "ការពិសោធន៍អូស្តែត ច្បាប់ប៊ីយ៉ូ-សាវ៉ា ដែនម៉ាញេទិចនៃខ្សែចម្លងត្រង់វែង រង្វង់ចរន្ត និងសូឡេណូអ៊ីត",
    summary_en: "Oersted experiment, Biot-Savart law, magnetic fields of long straight wires, circular coils, and solenoids",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g11-phys-09" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- យល់ពីការពិសោធន៍អូស្តែត (Oersted Experiment) ៖ ចរន្តអគ្គិសនីបង្កើតដែនម៉ាញេទិចនៅជុំវិញវា។
- គណនាអាំងឌុចស្យុងម៉ាញេទិច $B$ នៃខ្សែចម្លងត្រង់វែងអនន្ត $B = 2 \\times 10^{-7} \\frac{I}{r}$។
- គណនាដែនម៉ាញេទិចនៅផ្ចិតរង្វង់ចរន្ត $B = 2\\pi \\times 10^{-7} \\frac{N \\cdot I}{R}$។
- គណនាដែនម៉ាញេទិចខាងក្នុងសូឡេណូអ៊ីត $B = 4\\pi \\times 10^{-7} n \\cdot I$។

## ២. ខ្លឹមសារស្នូល (Core Content & Formulas)
1. **ដែនម៉ាញេទិចនៃខ្សែចម្លងត្រង់វែងអនន្ត (Long Straight Wire) ៖**
   $$B = 2 \\times 10^{-7} \\cdot \\frac{I}{r}$$
   - $B$ ៖ អាំងឌុចស្យុងម៉ាញេទិច (តេស្លា $\\text{T}$)
   - $I$ ៖ អាំងតង់ស៊ីតេចរន្ត ($\\text{A}$)
   - $r$ ៖ ចម្ងាយកែងពីខ្សែចម្លងទៅចំណុចគិត (ម៉ែត្រ $\\text{m}$)
   - ខ្សែដែនជារង្វង់រួមផ្ចិតលើខ្សែចម្លង (ទិសដៅកំណត់តាមវិធានក្តាប់ដៃស្តាំ)។
2. **ដែនម៉ាញេទិចនៅផ្ចិតរង្វង់ចរន្ត (Center of Circular Coil) ៖**
   $$B = 2\\pi \\times 10^{-7} \\cdot \\frac{N \\cdot I}{R}$$
   - $N$ ៖ ចំនួនជុំនៃរង្វង់ខ្សែ
   - $R$ ៖ កាំនៃរង្វង់ខ្សែ ($\\text{m}$)
3. **ដែនម៉ាញេទិចខាងក្នុងសូឡេណូអ៊ីត (Inside a Solenoid) ៖**
   $$B = 4\\pi \\times 10^{-7} \\cdot \\frac{N}{L} \\cdot I = 4\\pi \\times 10^{-7} \\cdot n \\cdot I$$
   - $N$ ៖ ចំនួនជុំសរុប
   - $L$ ៖ ប្រវែងសូឡេណូអ៊ីត ($\\text{m}$)
   - $n = \\frac{N}{L}$ ៖ ដង់ស៊ីតេជុំ (ចំនួនជុំក្នុងមួយម៉ែត្រ $\\text{ជុំ/m}$)
   - ដែនម៉ាញេទិចខាងក្នុងសូឡេណូអ៊ីតវែងជា **ដែនម៉ាញេទិចស្មើ** (Uniform Field)។

## ៣. ឧទាហរណ៍គំរូ និងដំណោះស្រាយលម្អិត (Progressive Worked Examples)
**ឧទាហរណ៍ ៖** សូឡេណូអ៊ីតមួយមានប្រវែង $L = 40\\text{ cm} = 0.4\\text{ m}$ មាន $N = 800$ ជុំ ផ្ទុកចរន្ត $I = 2.5\\text{ A}$ ក្នុងខ្យល់។
1. គណនាដង់ស៊ីតេជុំ $n$ ក្នុងមួយម៉ែត្រ។
2. គណនាអាំងឌុចស្យុងម៉ាញេទិច $B$ ខាងក្នុងសូឡេណូអ៊ីត។

*ដំណោះស្រាយ ៖*
1. ដង់ស៊ីតេជុំ ៖
   $$n = \\frac{N}{L} = \\frac{800}{0.4} = 2000\\text{ ជុំ/m}$$
2. អាំងឌុចស្យុងម៉ាញេទិច ៖
   $$B = 4\\pi \\times 10^{-7} \\cdot n \\cdot I = 4\\pi \\times 10^{-7} \\times 2000 \\times 2.5 = 4\\pi \\times 10^{-7} \\times 5000 = 2\\pi \\times 10^{-3}\\text{ T} \\approx 6.28\\text{ mT}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំមេគុណរូបមន្តទាំង ៣ ៖**
  - ខ្សែត្រង់ ៖ $2 \\times 10^{-7}$ (គ្មាន $\\pi$)
  - រង្វង់ចរន្ត ៖ $2\\pi \\times 10^{-7}$ (មាន $\\pi$)
  - សូឡេណូអ៊ីត ៖ $4\\pi \\times 10^{-7}$ (មាន $4\\pi$)
- **ច្រឡំរវាង $N$ និង $n$ ៖** ក្នុងសូឡេណូអ៊ីត $n = N/L$ ជាចំនួនជុំក្នុងមួយម៉ែត្រ មិនមែនចំនួនជុំសរុប $N$ ឡើយ។

## ៥. ការអនុវត្តក្នុងជីវិតជាក់ស្តែង និង STEM (Real-World Applications)
- **មេដែកអគ្គិសនី (Electromagnets) ៖** បង្កើតដែនម៉ាញេទិចខ្លាំងមហិមាដោយស៊កស្នូលដែកទន់ក្នុងសូឡេណូអ៊ីត ប្រើលើកកម្ទេចដែកសំណល់រាប់តោន។
- **ម៉ាស៊ីនស្កេនរូបភាពវេជ្ជសាស្ត្រ MRI (Magnetic Resonance Imaging) ៖** ប្រើសូឡេណូអ៊ីតអេឡិចត្រូនិកទំនើបបង្កើតដែនម៉ាញេទិចស្មើ $1.5\\text{ T} - 3.0\\text{ T}$ ថតឆ្លុះសរីរាង្គមនុស្ស។`,
    body_en: `## 1. Learning Objectives
- Understand Oersted's discovery: electric currents induce magnetic fields.
- Compute magnetic flux density of long straight wires: B = 2 x 10^-7 I / r.
- Compute field at center of circular coils: B = 2π x 10^-7 N I / R.
- Compute uniform field inside solenoids: B = 4π x 10^-7 n I.

## 2. Core Content & Formulas
- Straight wire: B = 2 x 10^-7 I / r.
- Circular coil: B = 2π x 10^-7 N I / R.
- Solenoid: B = 4π x 10^-7 n I (where n = N / L turns per meter).

## 3. Worked Example
Solenoid L = 0.4 m, N = 800 turns, I = 2.5 A:
n = 800 / 0.4 = 2000 turns/m.
B = (4π x 10^-7)(2000)(2.5) = 2π x 10^-3 T ≈ 6.28 mT.

## 4. Common Pitfalls
- Don't confuse constant factors: 2 x 10^-7 (wire) vs 2π x 10^-7 (loop) vs 4π x 10^-7 (solenoid).
- Distinguish total turns N from turns per unit length n = N/L.

## 5. Applications
Electromagnets, magnetic levitation (Maglev trains), and MRI scanners.`,
  },

  {
    id: "les-g11-phys-10",
    grade: 11,
    sort_order: 10,
    title_km: "អូតូអាំងឌុចស្យុង និងថាមពលដែនម៉ាញេទិច",
    title_en: "Self-Induction, Inductance L & Stored Magnetic Energy",
    summary_km: "បាតុភូតអូតូអាំងឌុចស្យុង អាំងឌុចតង់ L = 4π · 10⁻⁷ (N²/l) S កម្លាំងអគ្គិសនីចលករ etc = -L ΔI/Δt និងថាមពល W = 1/2 LI²",
    summary_en: "Self-induction phenomenon, inductance L in Henrys (H), self-induced EMF e = -L dI/dt, and stored magnetic energy W = 1/2 LI²",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g11-phys-10" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់និយមន័យបាតុភូតអូតូអាំងឌុចស្យុង (Self-Induction) ពេលចរន្តក្នុងសៀគ្វីប្រែប្រួល។
- គណនាអាំងឌុចតង់នៃបូប៊ីន $L = 4\\pi \\times 10^{-7} \\frac{N^2}{l} S$ (ខ្នាតហង់រី $\\text{H}$)។
- គណនាកម្លាំងអគ្គិសនីចលករអូតូអាំងឌ្វី $e_{\\text{tc}} = -L \\frac{\\Delta I}{\\Delta t}$។
- គណនាថាមពលដែនម៉ាញេទិចស្តុកទុកក្នុងបូប៊ីន $W_m = \\frac{1}{2} L I^2$។

## ២. ខ្លឹមសារស្នូល (Core Content & Formulas)
1. **បាតុភូតអូតូអាំងឌុចស្យុង (Self-Induction) ៖**
   - គឺជាបាតុភូតអាំងឌុចស្យុងអេឡិចត្រូម៉ាញេទិចដែលកើតឡើងក្នុងសៀគ្វីមួយ ដោយសារការប្រែប្រួលនៃអាំងតង់ស៊ីតេចរន្តក្នុងសៀគ្វីនោះផ្ទាល់។
   - ហ្វ្លុចម៉ាញេទិចផ្ទាល់ខ្លួន ៖ $\\Phi = L \\cdot I$
2. **អាំងឌុចតង់នៃសូឡេណូអ៊ីត (Self-Inductance $L$) ៖**
   $$L = 4\\pi \\times 10^{-7} \\cdot \\frac{N^2}{l} \\cdot S$$
   - $L$ ៖ អាំងឌុចតង់ (ហង់រី $\\text{H}$, $1\\text{ mH} = 10^{-3}\\text{ H}$)
   - $N$ ៖ ចំនួនជុំនៃបូប៊ីន
   - $l$ ៖ ប្រវែងបូប៊ីន ($\\text{m}$)
   - $S$ ៖ ផ្ទៃមុខកាត់បូប៊ីន ($\\text{m}^2$)
   - បើស៊កស្នូលដែកដែលមាន $\\mu_r$ ៖ $L = \\mu_r \\cdot L_0$ (អាំងឌុចតង់កើនឡើងរាប់ពាន់ដង)។
3. **កម្លាំងអគ្គិសនីចលករអូតូអាំងឌ្វី (Self-Induced EMF) ៖**
   $$e_{\\text{tc}} = -L \\cdot \\frac{dI}{dt} \\approx -L \\cdot \\frac{\\Delta I}{\\Delta t}$$
   - ពេលបិទកុងតាក់ ($I$ កើន) ៖ $e_{\\text{tc}} < 0$ រារាំងមិនឱ្យចរន្តកើនឡើងភ្លាមៗ។
   - ពេលបើកកុងតាក់ ($I$ ធ្លាក់ចុះដល់ 0) ៖ $e_{\\text{tc}} > 0$ បង្កើតជា **តង់ស្យុងលើស (Overvoltage)** ខ្ពស់ខ្លាំងបង្កជាផ្កាភ្លើងអគ្គិសនីត្រង់កុងតាក់។
4. **ថាមពលដែនម៉ាញេទិចក្នុងបូប៊ីន (Stored Magnetic Energy) ៖**
   $$W_m = \\frac{1}{2} L \\cdot I^2 \\quad (\\text{Joule})$$

## ៣. ឧទាហរណ៍គំរូ និងដំណោះស្រាយលម្អិត (Progressive Worked Examples)
**ឧទាហរណ៍ ៖** សូឡេណូអ៊ីតមួយមានប្រវែង $l = 50\\text{ cm} = 0.5\\text{ m}$ ផ្ទៃមុខកាត់ $S = 20\\text{ cm}^2 = 2 \\times 10^{-3}\\text{ m}^2$ និងមាន $N = 500$ ជុំ។
1. គណនាអាំងឌុចតង់ $L$ នៃសូឡេណូអ៊ីត។
2. បើចរន្តឆ្លងកាត់បូប៊ីនគឺ $I = 4\\text{ A}$ គណនាថាមពលម៉ាញេទិច $W_m$ ស្តុកទុកក្នុងបូប៊ីន។
3. បើគេផ្តាច់ចរន្តក្នុងរយៈពេល $\\Delta t = 0.02\\text{ s}$ គណនាកម្លាំងអគ្គិសនីចលករអូតូអាំងឌ្វី $e_{\\text{tc}}$។

*ដំណោះស្រាយ ៖*
1. អាំងឌុចតង់ ៖
   $$L = 4\\pi \\times 10^{-7} \\times \\frac{500^2}{0.5} \\times (2 \\times 10^{-3}) = 4\\pi \\times 10^{-7} \\times \\frac{250000}{0.5} \\times (2 \\times 10^{-3})$$
   $$L = 4\\pi \\times 10^{-7} \\times 500000 \\times (2 \\times 10^{-3}) = 4\\pi \\times 10^{-7} \\times 1000 = 4\\pi \\times 10^{-4}\\text{ H} \\approx 1.26\\text{ mH}$$
2. ថាមពលម៉ាញេទិច ៖
   $$W_m = \\frac{1}{2} L \\cdot I^2 = \\frac{1}{2} (1.26 \\times 10^{-3}) \\times 4^2 = (0.63 \\times 10^{-3}) \\times 16 \\approx 0.01\\text{ J} = 10\\text{ mJ}$$
3. កម្លាំងអគ្គិសនីចលករអូតូអាំងឌ្វី ៖
   $$e_{\\text{tc}} = -L \\cdot \\frac{\\Delta I}{\\Delta t} = -(1.26 \\times 10^{-3}) \\times \\frac{0 - 4}{0.02} = -(1.26 \\times 10^{-3}) \\times (-200) = +0.252\\text{ V}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំ $W_e$ និង $W_m$ ៖** ថាមពលកុងដង់សាទ័រជាថាមពលដែនអគ្គិសនី $W_e = \\frac{1}{2} C U^2$; ថាមពលបូប៊ីនជាថាមពលដែនម៉ាញេទិច $W_m = \\frac{1}{2} L I^2$។
- **ភ្លេចលើកជាការេ $N^2$ ៖** ក្នុងរូបមន្ត $L$ ចំនួនជុំត្រូវលើកជាការេ $N^2$។

## ៥. ការអនុវត្តក្នុងជីវិតជាក់ស្តែង និង STEM (Real-World Applications)
- **បូប៊ីនបញ្ឆេះក្នុងម៉ាស៊ីនរថយន្ត (Automotive Ignition Coils) ៖** បំប្លែងតង់ស្យុងអាគុយ $12\\text{ V}$ ទៅជាតង់ស្យុងអូតូអាំងឌ្វីខ្ពស់រាប់ម៉ឺនវ៉ុល ($20,000\\text{ V}$) បង្កើតផ្កាភ្លើងត្រង់ប៊ូស៊ីបញ្ឆេះសាំង។
- **សៀគ្វីចម្រោះរលក (Choke Inductors) ៖** ទប់ទល់នឹងបម្រែបម្រួលចរន្តយ៉ាងរហ័ស ការពារគ្រឿងអេឡិចត្រូនិករសើបពីការកើនឡើងតង់ស្យុងភ្លាមៗ។`,
    body_en: `## 1. Learning Objectives
- Define self-induction when current changes within a circuit.
- Calculate solenoid inductance L = 4π x 10^-7 (N^2/l) S in Henrys (H).
- Calculate self-induced EMF e_tc = -L ΔI / Δt.
- Calculate stored magnetic energy W_m = 1/2 L I^2.

## 2. Core Content & Formulas
- Self-induced flux: Φ = L I.
- Solenoid inductance: L = 4π x 10^-7 (N^2 / l) S.
- Self-induced EMF: e_tc = -L dI/dt.
- Stored magnetic energy: W_m = 1/2 L I^2.

## 3. Worked Example
l = 0.5 m, S = 2 x 10^-3 m^2, N = 500, I = 4 A:
L = (4π x 10^-7)(250000 / 0.5)(2 x 10^-3) ≈ 1.26 mH.
Stored energy W_m = 1/2 (1.26 x 10^-3)(16) ≈ 10 mJ.
If disconnected in Δt = 0.02 s: e_tc = -(1.26 x 10^-3)(-200) = +0.252 V.

## 4. Common Pitfalls
- Contrast capacitor electric energy (1/2 CU^2) with inductor magnetic energy (1/2 LI^2).
- Remember N is squared (N^2) in inductance calculations.

## 5. Applications
Automotive ignition coils, fluorescent light chokes, and switching power supply inductors.`,
  },

  {
    id: "les-g11-chem-06",
    grade: 11,
    sort_order: 6,
    title_km: "ច្បាប់ប៊យ-ម៉ារីយ៉ូត និងសមីការឧស្ម័នបរិសុទ្ធ PV = nRT",
    title_en: "Boyle-Mariotte Law & Ideal Gas Equation PV = nRT",
    summary_km: "លក្ខណៈនៃឧស្ម័នបរិសុទ្ធ ច្បាប់ Boyle-Mariotte ច្បាប់ Charles និងសមីការសភាព PV = nRT",
    summary_en: "Thermodynamic state equations for ideal gases, isothermal compression, Charles's isobaric law, and universal gas constant R = 0.082",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-06" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ស្វែងយល់ពីលក្ខណៈនៃឧស្ម័នបរិសុទ្ធ (Ideal Gas) និងអថេរសភាព ($P, V, T, n$)។
- អនុវត្តច្បាប់ Boyle-Mariotte, ច្បាប់ Charles, និងច្បាប់ Gay-Lussac។
- ប្រើប្រាស់សមីការសភាពឧស្ម័នបរិសុទ្ធ $P \\cdot V = n \\cdot R \\cdot T$ និងគណនាម៉ាសមាឌនៃឧស្ម័ន។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. ច្បាប់ឧស្ម័នគ្រឹះ
1. **ច្បាប់ Boyle-Mariotte (លក្ខខណ្ឌសីតុណ្ហភាពថេរ $T = \\text{const}$) ៖**
   មាឌនៃឧស្ម័នមួយម៉ាសកំណត់ច្រាសសមាមាត្រនឹងសម្ពាធរបស់វា៖
   $$P_1 \\cdot V_1 = P_2 \\cdot V_2 = \\text{const}$$
2. **ច្បាប់ Charles (លក្ខខណ្ឌសម្ពាធថេរ $P = \\text{const}$) ៖**
   មាឌនៃឧស្ម័នមួយម៉ាសកំណត់សមាមាត្រត្រង់នឹងសីតុណ្ហភាពដាច់ខាត (Kelvin)៖
   $$\\frac{V_1}{T_1} = \\frac{V_2}{T_2} = \\text{const} \\quad (T = t^\\circ\\text{C} + 273.15)$$
3. **ច្បាប់ Gay-Lussac (លក្ខខណ្ឌមាឌថេរ $V = \\text{const}$) ៖**
   $$\\frac{P_1}{T_1} = \\frac{P_2}{T_2} = \\text{const}$$

### ២.២. សមីការសភាពឧស្ម័នបរិសុទ្ធ (Ideal Gas Law)
ដោយបូកបញ្ចូលច្បាប់ទាំងបី គេទទួលបានសមីការសភាពឧស្ម័នបរិសុទ្ធ Clapeyron-Mendeleev៖
$$P \\cdot V = n \\cdot R \\cdot T$$
- $P$ ៖ សម្ពាធគិតជាអាំងស្យុង ($\\text{atm}$) ឬ ប៉ាស្កាល់ ($\\text{Pa}$)
- $V$ ៖ មាឌគិតជាលីត្រ ($\\text{L}$) ឬ ម៉ែត្រគូប ($\\text{m}^3$)
- $n$ ៖ ចំនួនម៉ូល ($\\text{mol}$) ដែល $n = \\frac{m}{M}$
- $R$ ៖ ថេរឧស្ម័នសកល ($R = 0.0821\\,\\text{L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$ ឬ $R = 8.314\\,\\text{J}/(\\text{mol}\\cdot\\text{K})$)
- $T$ ៖ សីតុណ្ហភាពដាច់ខាតគិតជា Kelvin ($T(\\text{K}) = t(^\\circ\\text{C}) + 273.15$)

### ២.៣. ទំនាក់ទំនងម៉ាសមាឌ (Density $\\rho$)
$$\\rho = \\frac{m}{V} = \\frac{P \\cdot M}{R \\cdot T}$$

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ធុងដែកថែបមួយមានមាឌ $10.0\\,\\text{L}$ ផ្ទុកឧស្ម័នអុកស៊ីសែន ($\\text{O}_2$) ម៉ាស $32.0\\,\\text{g}$ នៅសីតុណ្ហភាព $27.0^\\circ\\text{C}$។ គណនាសម្ពាធនៃឧស្ម័នក្នុងធុងគិតជា $\\text{atm}$ (គេឱ្យ $R = 0.0821\\,\\text{L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$ និង $M(\\text{O}_2) = 32.0\\,\\text{g/mol}$)។

**ដំណោះស្រាយ ៖**
- ចំនួនម៉ូលឧស្ម័ន $\\text{O}_2$៖
  $$n = \\frac{m}{M} = \\frac{32.0}{32.0} = 1.00\\,\\text{mol}$$
- សីតុណ្ហភាពដាច់ខាត៖
  $$T = 27.0 + 273.15 = 300.15\\,\\text{K}$$
- តាមសមីការ $PV = nRT$ ទាញបានសម្ពាធ $P$៖
  $$P = \\frac{n \\cdot R \\cdot T}{V} = \\frac{1.00 \\times 0.0821 \\times 300.15}{10.0} = \\frac{24.64}{10.0} \\approx 2.46\\,\\text{atm}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ប្រើប្រាស់សីតុណ្ហភាពជាអង្សាសេ ($^\\circ\\text{C}$) ផ្ទាល់ ៖** ត្រូវតែបម្លែងជា Kelvin ជានិច្ច ($T = t + 273.15$) មុននឹងជំនួសក្នុងរូបមន្ត។
- **ច្រឡំខ្នាតនៃថេរ $R$ ៖** បើប្រើ $R = 0.0821$ មាឌត្រូវតែគិតជា $\\text{L}$ និងសម្ពាធជា $\\text{atm}$។ បើប្រើ $R = 8.314$ មាឌជា $\\text{m}^3$ និងសម្ពាធជា $\\text{Pa}$។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ធុងខ្យល់អ្នកមុជទឹក (Scuba Diving) ៖** ខ្យល់ត្រូវបានបង្ហាប់ក្នុងសម្ពាធខ្ពស់ ($200\\,\\text{atm}$) ចូលក្នុងធុងតូចដើម្បីឱ្យអ្នកមុជទឹកមានបរិមាណអុកស៊ីសែនគ្រប់គ្រាន់ដកដង្ហើមក្រោមទឹកបានរាប់ម៉ោង។
- **សម្ពាធកង់រថយន្ត ៖** នៅពេលរថយន្តបើកបរផ្លូវឆ្ងាយ កកិតធ្វើឱ្យសីតុណ្ហភាពខ្យល់ក្នុងកង់កើនឡើង នាំឱ្យសម្ពាធកើនឡើងតាមច្បាប់ Gay-Lussac។`,
    body_en: `## 1. Lesson Objectives
- Define the physical behavior of ideal gases and thermodynamic variables ($P, V, T, n$).
- Apply Boyle's isothermal law, Charles's isobaric law, and Gay-Lussac's isochoric law.
- Formulate and solve problems with the Ideal Gas Law equation $P \\cdot V = n \\cdot R \\cdot T$.

## 2. Core Theory
### 2.1 Fundamental Gas Laws
1. **Boyle's Law ($T = \\text{const}$):** $P_1 V_1 = P_2 V_2$ (inverse relationship between pressure and volume).
2. **Charles's Law ($P = \\text{const}$):** $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ ($T$ strictly in Kelvin).
3. **Gay-Lussac's Law ($V = \\text{const}$):** $\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$.

### 2.2 Ideal Gas Equation
$$P \\cdot V = n \\cdot R \\cdot T = \\frac{m}{M} \\cdot R \\cdot T$$
- Gas constant $R = 0.0821\\,\\text{L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$.
- Absolute temperature $T(\\text{K}) = t(^\\circ\\text{C}) + 273.15$.
- Density: $\\rho = \\frac{P \\cdot M}{R \\cdot T}$.

## 3. Step-by-Step Example
**Problem:** A $10.0\\,\\text{L}$ steel vessel contains $32.0\\,\\text{g}$ of oxygen gas ($\\text{O}_2$) at $27.0^\\circ\\text{C}$. Calculate its internal pressure in atm.
**Solution:**
- Moles: $n = \\frac{32.0}{32.0} = 1.00\\,\\text{mol}$.
- Temperature: $T = 27.0 + 273.15 = 300.15\\,\\text{K}$.
- Pressure: $P = \\frac{1.00 \\times 0.0821 \\times 300.15}{10.0} \\approx 2.46\\,\\text{atm}$.

## 4. Common Pitfalls
- Calculating with Celsius degrees instead of Kelvin.
- Incompatible unit sets (pairing $R = 0.0821$ with Pascals or $\\text{m}^3$).

## 5. Real-World Applications
- Scuba breathing cylinders compress massive ambient gas volumes at $200\\,\\text{atm}$ into compact portable tanks.
- Automobile tire pressure elevations occur during long highway travel due to tire friction heat.`,
  },
  {
    id: "les-g11-chem-07",
    grade: 11,
    sort_order: 7,
    title_km: "អ៊ីដ្រូកាបួក្រអូប ៖ បង់សែន C6H6 និងប្រតិកម្មជំនួស",
    title_en: "Aromatic Hydrocarbons: Benzene C6H6 & Substitution",
    summary_km: "រចនាសម្ព័ន្ធបង់សែន Kekulé ភាពរ៉េសូណង់នៃសម្ព័ន្ធ π ប្រតិកម្មជំនួសនីត្រាតកម្ម ក្លរកម្ម និងអាល់គីលកម្ម",
    summary_en: "Benzene planar ring geometry, conjugated pi-electron resonance delocalization, and aromatic electrophilic substitution mechanisms",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-07" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ពិពណ៌នារចនាសម្ព័ន្ធប្លង់ឆកោនស្មើនៃបង់សែន ($C_6H_6$) និងទ្រឹស្តីរ៉េសូណង់ (Aromaticity)។
- ពន្យល់ពីមូលហេតុដែលបង់សែនពិបាកចូលរួមប្រតិកម្មបូក ប៉ុជាងាយចូលរួមប្រតិកម្មជំនួសអេឡិចត្រូភីល។
- សរសេរសមីការប្រតិកម្មជំនួសលើបង់សែន៖ ហាឡូសែនកម្ម, នីត្រាតកម្ម, និងអាល់គីលកម្ម Friedel-Crafts។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. រចនាសម្ព័ន្ធ និងលក្ខណៈក្រអូបនៃបង់សែន
- រូបមន្តដុល៖ $\\text{C}_6\\text{H}_6$
- បង់សែនមានទម្រង់ជារង្វង់ឆកោនស្មើប្លង់ (Planar regular hexagon) ដោយមុំសម្ព័ន្ធនីមួយៗស្មើ $120^\\circ$។
- ប្រវែងសម្ព័ន្ធ $C-C$ ទាំង ៦ គឺស្មើគ្នាទាំងអស់ ($1.39\\,\\text{\\AA}$) ស្ថិតនៅចន្លោះសម្ព័ន្ធទោល ($1.54\\,\\text{\\AA}$) និងសម្ព័ន្ធពីរ ($1.34\\,\\text{\\AA}$)។
- អេឡិចត្រុង $\\pi$ ចំនួន ៦ មិននៅនឹងកន្លែងទេ គឺរត់វិលវល់សេរីពាសពេញរង្វង់ទាំងមូល (Delocalized $\\pi$-electron cloud) បង្កើតបានជា **ភាពរ៉េសូណង់** ដែលធ្វើឱ្យបង់សែនមានស្ថេរភាពទែម៉ូឌីណាមិចខ្ពស់ខ្លាំង (ភាពក្រអូប Aromaticity)។

### ២.២. ប្រតិកម្មជំនួសអេឡិចត្រូភីល (Electrophilic Aromatic Substitution)
ដោយសារស្ថេរភាពរ៉េសូណង់ បង់សែន **មិនធ្វើឱ្យទឹកប្រូមបាត់ពណ៌ក្នុងលក្ខខណ្ឌធម្មតាឡើយ** (មិនចូលចិត្តប្រតិកម្មបូក) ប៉ុន្តែចូលរួមយ៉ាងងាយក្នុងប្រតិកម្មជំនួសដោយមានកាតាលីករអាស៊ីត Lewis៖
1. **ហាឡូសែនកម្ម (Halogenation) ៖**
   $$\\text{C}_6\\text{H}_6 + \\text{Br}_2 \\xrightarrow{\\text{FeBr}_3} \\text{C}_6\\text{H}_5\\text{Br} + \\text{HBr} \\quad (\\text{ប្រូម៉ូបង់សែន})$$
2. **នីត្រាតកម្ម (Nitration) ៖**
   $$\\text{C}_6\\text{H}_6 + \\text{HNO}_3 \\xrightarrow{\\text{H}_2\\text{SO}_4, 50-60^\\circ\\text{C}} \\text{C}_6\\text{H}_5\\text{NO}_2 + \\text{H}_2\\text{O} \\quad (\\text{នីត្រូបង់សែន សារធាតុរាវពណ៌លឿងស្រាល})$$
3. **អាល់គីលកម្ម Friedel-Crafts ៖**
   $$\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{Cl} \\xrightarrow{\\text{AlCl}_3} \\text{C}_6\\text{H}_5-\\text{CH}_3 + \\text{HCl} \\quad (\\text{តូលុយអែន ឬ មេទីលបង់សែន})$$

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** គេឱ្យបង់សែន $7.80\\,\\text{g}$ ធ្វើប្រតិកម្មនីត្រាតកម្មជាមួយល្បាយស៊ុលហ្វូនីទ្រីកលើស។ រកម៉ាសនីត្រូបង់សែន ($\\text{C}_6\\text{H}_5\\text{NO}_2$) ទទួលបានតាមទ្រឹស្តី (គេឱ្យ $M(\\text{C}_6\\text{H}_6) = 78.0\\,\\text{g/mol}$, $M(\\text{C}_6\\text{H}_5\\text{NO}_2) = 123.0\\,\\text{g/mol}$)។

**ដំណោះស្រាយ ៖**
- សមីការតុល្យការ៖
  $$\\text{C}_6\\text{H}_6 + \\text{HNO}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{NO}_2 + \\text{H}_2\\text{O}$$
- ចំនួនម៉ូលបង់សែន៖
  $$n(\\text{C}_6\\text{H}_6) = \\frac{7.80}{78.0} = 0.100\\,\\text{mol}$$
- តាមសមីការ $n(\\text{C}_6\\text{H}_5\\text{NO}_2) = n(\\text{C}_6\\text{H}_6) = 0.100\\,\\text{mol}$។
- ម៉ាសនីត្រូបង់សែនទទួលបានតាមទ្រឹស្តី៖
  $$m = n \\times M = 0.100 \\times 123.0 = 12.3\\,\\text{g}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំបង់សែនជាមួយអាល់សែន ៖** បង់សែនមិនបំបាត់ពណ៌ទឹកប្រូមក្នុងទីងងឹតដោយគ្មានកាតាលីករឡើយ (វាត្រូវការ $\\text{FeBr}_3$ ដើម្បីបង្កើតអេឡិចត្រូភីល $\\text{Br}^+$)។
- **ភ្លេចតួនាទីរបស់ $\\text{H}_2\\text{SO}_4$ កំហាប់ក្នុងប្រតិកម្មនីត្រាតកម្ម ៖** អាស៊ីតស៊ុលផួរិចដើរតួបង្កើតអ៊ីយ៉ុងនីត្រូនីញ៉ូម $\\text{NO}_2^+$ ដែលជាភ្នាក់ងារអេឡិចត្រូភីលដ៏ខ្លាំង។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ឧស្សាហកម្មឱសថ និងថ្នាំបំបាត់ការឈឺចាប់ ៖** រង្វង់បង់សែនជាឆ្អឹងខ្នងនៃឱសថសំខាន់ៗរាប់ពាន់មុខ ដូចជាប៉ារ៉ាសេតាមុល (Paracetamol) និងអាស្ពីរីន (Aspirin)។
- **វត្ថុធាតុប៉ូលីមែ ៖** បង់សែនជាវត្ថុធាតុដើមសំយោគស្ទីរ៉ែន ដើម្បីផលិតប៉ូលីស្ទីរ៉ែន (Styrofoam cups and packaging)។`,
    body_en: `## 1. Lesson Objectives
- Describe the planar hexagonal geometry of benzene ($C_6H_6$) and pi-electron resonance delocalization.
- Explain why benzene resists addition reactions but readily undergoes electrophilic aromatic substitutions.
- Formulate aromatic halogenation, nitration, and Friedel-Crafts alkylation reactions.

## 2. Core Theory
### 2.1 Benzene Geometry & Resonance
- Molecular formula $C_6H_6$; regular planar hexagon with $120^\\circ$ bond angles.
- All six $C-C$ bonds possess identical length ($1.39\\,\\text{\\AA}$), intermediate between single and double bonds.
- A cyclic cloud of 6 delocalized $\\pi$-electrons confers immense resonance stabilization energy.

### 2.2 Electrophilic Aromatic Substitution (EAS)
1. **Halogenation:** $\\text{C}_6\\text{H}_6 + \\text{Br}_2 \\xrightarrow{\\text{FeBr}_3} \\text{C}_6\\text{H}_5\\text{Br} + \\text{HBr}$.
2. **Nitration:** $\\text{C}_6\\text{H}_6 + \\text{HNO}_3 \\xrightarrow{\\text{H}_2\\text{SO}_4, 55^\\circ\\text{C}} \\text{C}_6\\text{H}_5\\text{NO}_2 + \\text{H}_2\\text{O}$ (nitrobenzene).
3. **Friedel-Crafts Alkylation:** $\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{Cl} \\xrightarrow{\\text{AlCl}_3} \\text{C}_6\\text{H}_5\\text{CH}_3 + \\text{HCl}$ (toluene).

## 3. Step-by-Step Example
**Problem:** Calculate the theoretical yield of nitrobenzene from nitrating $7.80\\,\\text{g}$ of benzene with excess mixed acid ($M_{\\text{benzene}} = 78.0\\,\\text{g/mol}$, $M_{\\text{nitrobenzene}} = 123.0\\,\\text{g/mol}$).
**Solution:**
- Moles of benzene: $n = \\frac{7.80}{78.0} = 0.100\\,\\text{mol}$.
- Stoichiometric ratio is 1:1 $\\implies n_{\\text{product}} = 0.100\\,\\text{mol}$.
- Yield: $m = 0.100 \\times 123.0 = 12.3\\,\\text{g}$.

## 4. Common Pitfalls
- Assuming benzene behaves like a localized triene alkene and decolorizes bromine water spontaneously.
- Overlooking the required Lewis acid catalysts ($\\text{FeBr}_3, \\text{AlCl}_3$).

## 5. Real-World Applications
- Pharmaceutical benzene ring scaffolding powers global analgesics including aspirin and paracetamol.
- Monomer synthesis for polystyrene resins and expanded thermal insulating foams.`,
  },
  {
    id: "les-g11-chem-08",
    grade: 11,
    sort_order: 8,
    title_km: "ស្តូស៊ូម៉ែត្រឧស្ម័ន មាឌម៉ូល និងច្បាប់ដាល់តុន",
    title_en: "Gas Stoichiometry, Molar Volume & Dalton's Law",
    summary_km: "មាឌម៉ូលឧស្ម័ននៅលក្ខខណ្ឌ STP (22.4 L/mol) ស្តូស៊ូម៉ែត្រប្រតិកម្មឧស្ម័ន និងច្បាប់សម្ពាធដោយឡែក Dalton",
    summary_en: "Molar volume at standard temperature and pressure (22.4 L/mol), stoichiometric gas transformations, and Dalton's law of partial pressures",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-08" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ប្រើប្រាស់មាឌម៉ូលនៃឧស្ម័ននៅលក្ខខណ្ឌធម្មតា ($V_m = 22.4\\,\\text{L/mol}$ នៅ STP) ក្នុងការគណនាស្តូស៊ូម៉ែត្រ។
- ដោះស្រាយចំណោទគណនាមាឌឧស្ម័នក្នុងប្រតិកម្មគីមីក្រោមលក្ខខណ្ឌមិនមែន STP ដោយប្រើ $PV = nRT$។
- អនុវត្តច្បាប់សម្ពាធដោយឡែករបស់ Dalton ចំពោះល្បាយឧស្ម័ន និងការប្រមូលឧស្ម័នលើទឹក។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. សម្មតិកម្ម Avogadro និងមាឌម៉ូលនៅ STP
នៅសីតុណ្ហភាព និងសម្ពាធដូចគ្នា មាឌស្មើគ្នានៃឧស្ម័នផ្សេងៗគ្នាផ្ទុកនូវចំនួនភាគល្អិត (ម៉ូលេគុល) ស្មើគ្នា។
- **លក្ខខណ្ឌធម្មតា (STP ៖ $T = 0^\\circ\\text{C} = 273.15\\,\\text{K}, P = 1\\,\\text{atm}$) ៖**
  $$V_m = 22.4\\,\\text{L/mol}$$
  $$n = \\frac{V}{V_m} = \\frac{V}{22.4}$$

### ២.២. ច្បាប់សម្ពាធដោយឡែក Dalton (Dalton's Law of Partial Pressures)
សម្ពាធសរុបនៃល្បាយឧស្ម័នដែលមិនធ្វើប្រតិកម្មនឹងគ្នា ស្មើនឹងផលបូកនៃសម្ពាធដោយឡែកនៃឧស្ម័ននីមួយៗក្នុងល្បាយ៖
$$P_{\\text{total}} = P_1 + P_2 + P_3 + \\cdots + P_k$$
សម្ពាធដោយឡែកនៃឧស្ម័នទី $i$ អាស្រ័យនឹងប្រភាគម៉ូល $X_i$៖
$$P_i = X_i \\cdot P_{\\text{total}} \\quad \\text{ដែល} \\quad X_i = \\frac{n_i}{n_{\\text{total}}}$$

### ២.៣. ការប្រមូលឧស្ម័នលើផ្ទៃទឹក (Gas Collected Over Water)
នៅពេលប្រមូលឧស្ម័នលើផ្ទៃទឹក សម្ពាធវាស់បានគឺជាសម្ពាធរួមនៃឧស្ម័នស្ងួត និងចំហាយទឹកឆ្អែត៖
$$P_{\\text{total}} = P_{\\text{gas}} + P_{\\text{H}_2\\text{O(ចំហាយ)}} \\implies P_{\\text{gas}} = P_{\\text{total}} - P_{\\text{H}_2\\text{O}}$$

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ដុតបំបែកប៉ូតាស្យូមក្លរ៉ាត $\\text{KClO}_3$ ចំនួន $24.5\\,\\text{g}$ ដោយមានកាតាលីករ $\\text{MnO}_2$៖
$$2\\text{KClO}_3(s) \\xrightarrow{\\Delta, \\text{MnO}_2} 2\\text{KCl}(s) + 3\\text{O}_2(g)$$
- ក. គណនាមាឌឧស្ម័ន $\\text{O}_2$ ទទួលបាននៅលក្ខខណ្ឌធម្មតា (STP)។
- ខ. ប្រសិនបើឧស្ម័ន $\\text{O}_2$ នេះត្រូវបានប្រមូលក្នុងធុងចំណុះ $5.0\\,\\text{L}$ នៅសីតុណ្ហភាព $27^\\circ\\text{C}$ តើសម្ពាធក្នុងធុងមានតម្លៃប៉ុន្មាន $\\text{atm}$? (គេឱ្យ $M(\\text{KClO}_3) = 122.5\\,\\text{g/mol}$)

**ដំណោះស្រាយ ៖**
- ក. ចំនួនម៉ូល $\\text{KClO}_3$៖
  $$n(\\text{KClO}_3) = \\frac{24.5}{122.5} = 0.200\\,\\text{mol}$$
  តាមសមីការតុល្យការ៖
  $$n(\\text{O}_2) = \\frac{3}{2} \\times n(\\text{KClO}_3) = \\frac{3}{2} \\times 0.200 = 0.300\\,\\text{mol}$$
  មាឌឧស្ម័ន $\\text{O}_2$ នៅ STP៖
  $$V(\\text{O}_2) = n \\times 22.4 = 0.300 \\times 22.4 = 6.72\\,\\text{L}$$
- ខ. នៅលក្ខខណ្ឌ $V = 5.0\\,\\text{L}, T = 27 + 273.15 = 300.15\\,\\text{K}$៖
  $$P = \\frac{n \\cdot R \\cdot T}{V} = \\frac{0.300 \\times 0.0821 \\times 300.15}{5.0} = \\frac{7.393}{5.0} \\approx 1.48\\,\\text{atm}$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ប្រើ $22.4\\,\\text{L/mol}$ ពេលមិនមែននៅ STP ៖** តម្លៃ $22.4\\,\\text{L}$ ត្រឹមត្រូវតែនៅ $0^\\circ\\text{C}$ និង $1\\,\\text{atm}$ ប៉ុណ្ណោះ។ បើសីតុណ្ហភាពផ្សេង ត្រូវតែប្រើរូបមន្ត $PV = nRT$។
- **ភ្លេចដកសម្ពាធចំហាយទឹក ៖** ពេលប្រមូលឧស្ម័នលើទឹក បើមិនដក $P_{\\text{H}_2\\text{O}}$ ចេញទេ សម្ពាធ និងចំនួនម៉ូលឧស្ម័នដែលរកឃើញនឹងលើសការពិត។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ខ្យល់ដកដង្ហើមសម្រាប់អ្នកជំងឺ ៖** ការលាយឧស្ម័នអុកស៊ីសែន និងអាសូតសម្រាប់អ្នកជំងឺក្នុងបន្ទប់សង្គ្រោះបន្ទាន់ ប្រើគោលការណ៍ច្បាប់ Dalton ដើម្បីធានាសម្ពាធដោយឡែកនៃ $O_2$ ត្រឹមត្រូវ។
- **ពោងសុវត្ថិភាពរថយន្ត (Airbags) ៖** ប្រតិកម្មបំបែកសូដ្យូមអាស៊ីត ($\\text{NaN}_3$) បង្កើតឧស្ម័នអាសូត $\\text{N}_2$ ក្នុងមាឌស្តូស៊ូម៉ែត្រជាក់លាក់មួយយ៉ាងលឿនបំផុត (ប្រហែល ៤០ មីលីវិនាទី) ដើម្បីបំប៉ោងពោងទប់អ្នកបើកបរ។`,
    body_en: `## 1. Lesson Objectives
- Apply the standard molar volume of gases ($V_m = 22.4\\,\\text{L/mol}$ at STP) to chemical stoichiometry.
- Calculate gas volumes under non-standard conditions using the ideal gas equation.
- Apply Dalton's law of partial pressures to gas mixtures and pneumatic trough water collection.

## 2. Core Theory
### 2.1 Avogadro's Principle & Molar Volume
Equal volumes of all gases under identical temperature and pressure contain identical numbers of particles.
- At STP ($0^\\circ\\text{C} = 273.15\\,\\text{K}, 1\\,\\text{atm}$):
  $$V_m = 22.4\\,\\text{L/mol} \\implies n = \\frac{V}{22.4}$$

### 2.2 Dalton's Law of Partial Pressures
$$P_{\\text{total}} = \\sum_{i} P_i \\quad \\text{and} \\quad P_i = X_i \\cdot P_{\\text{total}} \\quad \\left(X_i = \\frac{n_i}{n_{\\text{total}}}\\right)$$

### 2.3 Gas Collection over Water
Wet gas pressure accounts for saturated water vapor:
$$P_{\\text{gas}} = P_{\\text{total}} - P_{\\text{H}_2\\text{O}}$$

## 3. Step-by-Step Example
**Problem:** Thermal decomposition of $24.5\\,\\text{g}$ of $\\text{KClO}_3$ ($M = 122.5\\,\\text{g/mol}$) yields oxygen gas via $2\\text{KClO}_3 \\to 2\\text{KCl} + 3\\text{O}_2$.
- Find the volume of $\\text{O}_2$ produced at STP.
- Determine the pressure if collected into a $5.0\\,\\text{L}$ container at $27^\\circ\\text{C}$.

**Solution:**
- Moles $\\text{KClO}_3$: $n = \\frac{24.5}{122.5} = 0.200\\,\\text{mol}$.
- Moles $\\text{O}_2$: $n = \\frac{3}{2} \\times 0.200 = 0.300\\,\\text{mol}$.
- Volume at STP: $V = 0.300 \\times 22.4 = 6.72\\,\\text{L}$.
- Pressure at $300.15\\,\\text{K}$ in $5.0\\,\\text{L}$: $P = \\frac{0.300 \\times 0.0821 \\times 300.15}{5.0} \\approx 1.48\\,\\text{atm}$.

## 4. Common Pitfalls
- Utilizing $22.4\\,\\text{L/mol}$ for non-STP conditions instead of $PV = nRT$.
- Omitting vapor pressure correction when gas is collected over water.

## 5. Real-World Applications
- Automobile airbag deployment calculates exact sodium azide decomposition stoichiometry to generate precise nitrogen volume in 40 ms.
- Medical gas blending (Entonox, Nitrox) calculates Dalton partial pressures for patient anesthesia.`,
  },
  {
    id: "les-g11-chem-09",
    grade: 11,
    sort_order: 9,
    title_km: "អេទែ និងប្រតិកម្មអេស្ទែរកម្ម",
    title_en: "Ethers & Esterification Synthesis",
    summary_km: "រចនាសម្ព័ន្ធអេទែ R-O-R' លក្ខណៈរូបវិទ្យាប្រៀបធៀបនឹងអាល់កុល និងយន្តការប្រតិកម្មអេស្ទែរកម្ម",
    summary_en: "Ether structure R-O-R', intermolecular force comparison with isomeric alcohols, and reversible Fischer esterification synthesis",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-09" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- កំណត់បង្គុំមុខងារអេទែ ($R-O-R'$) និងហៅឈ្មោះអេទែធម្មតា។
- ប្រៀបធៀបចំណុចរំពុះរវាងអេទែ និងអាល់កុលអ៊ីសូមែ ដោយផ្អែកលើសម្ព័ន្ធអ៊ីដ្រូសែន។
- សរសេរសមីការប្រតិកម្មអេស្ទែរកម្មរវាងអាស៊ីតកាបុកស៊ីលិច និងអាល់កុល ព្រមទាំងពន្យល់ពីលក្ខណៈទៅមកនៃប្រតិកម្ម។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. អេទែ (Ethers)
អេទែជាសមាសធាតុសរីរាង្គដែលមានអាតូមអុកស៊ីសែនមួយភ្ជាប់រវាងរ៉ាឌីកាល់អ៊ីដ្រូកាបួពីរ៖
$$R - O - R'$$
- ឧទាហរណ៍៖ អេទីលមេទីលអេទែ ($\\text{CH}_3-O-\\text{C}_2\\text{H}_5$), ឌីអេទីលអេទែ ($\\text{C}_2\\text{H}_5-O-\\text{C}_2\\text{H}_5$)។
- **លក្ខណៈរូបវិទ្យា ៖** ម៉ូលេគុលអេទែគ្មានបង្គុំ $-OH$ ឡើយ ដូច្នេះ **មិនអាចបង្កើតសម្ព័ន្ធអ៊ីដ្រូសែនរវាងម៉ូលេគុលខ្លួនឯងបានទេ**។ ហេតុនេះ ចំណុចរំពុះរបស់អេទែទាបជាងឆ្ងាយបើធៀបនឹងអាល់កុលអ៊ីសូមែរបស់វា (ឧ. ឌីមេទីលអេទែជាឧស្ម័ននៅសីតុណ្ហភាពបន្ទប់ ចំណែកអេតាណុលជាអង្គធាតុរាវ)។
- ការរៀបចំអេទែតាមប្រតិកម្មបន្សាបជាតិទឹកនៃអាល់កុល៖
  $$2\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{H}_2\\text{SO}_4, 140^\\circ\\text{C}} \\text{C}_2\\text{H}_5-O-\\text{C}_2\\text{H}_5 + \\text{H}_2\\text{O}$$

### ២.២. ប្រតិកម្មអេស្ទែរកម្ម (Esterification)
ប្រតិកម្មអេស្ទែរកម្ម គឺជាប្រតិកម្មរវាងអាស៊ីតកាបុកស៊ីលិចជាមួយអាល់កុល បង្កើតបានជាអេស្ទែ និងទឹក៖
$$R-\\text{COOH} + R'-\\text{OH} \\underset{\\text{H}_2\\text{SO}_4, \\Delta}{\\rightleftharpoons} R-\\text{COO}-R' + \\text{H}_2\\text{O}$$
លក្ខណៈនៃប្រតិកម្មអេស្ទែរកម្ម៖
1. **ជាប្រតិកម្មទៅមក (Reversible) ៖** មិនកើតឡើងសព្វឡើយ ឈានដល់សភាពលំនឹង។
2. **យឺត (Slow) ៖** ត្រូវការកម្តៅ និងកាតាលីករអាស៊ីត $\\text{H}_2\\text{SO}_4$ កំហាប់។
3. **តួនាទីនៃ $\\text{H}_2\\text{SO}_4$ ៖** ដើរតួជាកាតាលីករផង និងជាភ្នាក់ងារស្រូបទឹកផង (Dehydrating agent) ដើម្បីរំកិលលំនឹងទៅទិសដៅមុខ បង្កើនទិន្នផលអេស្ទែ។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** គេឱ្យអាស៊ីតអេតាណូអ៊ិច ($\\text{CH}_3\\text{COOH}$) ប្រតិកម្មជាមួយអេតាណុល ($\\text{C}_2\\text{H}_5\\text{OH}$) ដោយមានវត្តមាន $\\text{H}_2\\text{SO}_4$ កំហាប់ និងកម្តៅ។
- ក. សរសេរសមីការប្រតិកម្ម និងហៅឈ្មោះអេស្ទែកកើត។
- ខ. បើគេប្រើអាស៊ីត $1.0\\,\\text{mol}$ និងអាល់កុល $1.0\\,\\text{mol}$ នៅពេលដល់លំនឹងទទួលបានអេស្ទែ $0.67\\,\\text{mol}$។ គណនាថេរលំនឹង $K_c$ នៃប្រតិកម្ម។

**ដំណោះស្រាយ ៖**
- ក. សមីការប្រតិកម្ម៖
  $$\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\rightleftharpoons \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$$
  អេស្ទែកកើតមានឈ្មោះថា ៖ **អេទីលអេតាណូអាត (Ethyl ethanoate)** មានក្លិនក្រអូបផ្លែឈើ។
- ខ. គណនាថេរលំនឹង $K_c$៖
  - នៅពេលលំនឹង៖
    - $n(\\text{អេស្ទែ}) = 0.67\\,\\text{mol}$
    - $n(\\text{ទឹក}) = 0.67\\,\\text{mol}$
    - $n(\\text{អាស៊ីត}) = 1.0 - 0.67 = 0.33\\,\\text{mol}$
    - $n(\\text{អាល់កុល}) = 1.0 - 0.67 = 0.33\\,\\text{mol}$
  - កន្សោម $K_c$ (មាឌ $V$ សម្រួលគ្នា)៖
    $$K_c = \\frac{0.67 \\times 0.67}{0.33 \\times 0.33} \\approx 4.12$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំប្រតិកម្មអេស្ទែរកម្មជាមួយប្រតិកម្មបន្សាប ៖** ប្រតិកម្មបន្សាបអាស៊ីត-បាសកើតឡើងភ្លាមៗ និងសព្វ រីឯប្រតិកម្មអេស្ទែរកម្មជាប្រតិកម្មសរីរាង្គទៅមក យឺត និងមិនសព្វឡើយ។
- **ច្រឡំរូបមន្តអេទែ និងអេស្ទែ ៖** អេទែមានរូបមន្ត $R-O-R'$ (គ្មានបង្គុំកាបូនីល) ចំណែកអេស្ទែមានរូបមន្ត $R-\\text{COO}-R'$ (មានបង្គុំកាបូនីលភ្ជាប់នឹងអុកស៊ីសែន)។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ក្លិនក្រអូបធម្មជាតិ និងរសជាតិសិប្បនិម្មិត ៖** អេស្ទែមានក្លិនក្រអូបដូចផ្លែឈើ (Isoamyl acetate មានក្លិនចេកទុំ, Ethyl butyrate មានក្លិនម្នាស់) ត្រូវបានប្រើប្រាស់យ៉ាងទូលំទូលាយក្នុងឧស្សាហកម្មទឹកអប់ និងស្ករគ្រាប់។
- **ថ្នាំសណ្តំ ៖** ឌីអេទីលអេទែ ($\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$) ធ្លាប់ជាថ្នាំសណ្តំដំបូងបង្អស់ក្នុងការវះកាត់វេជ្ជសាស្ត្រសម័យទំនើប។`,
    body_en: `## 1. Lesson Objectives
- Identify ether functional groups ($R-O-R'$) and apply systematic ether nomenclature.
- Contrast boiling points between ethers and isomeric alcohols based on hydrogen bonding capacity.
- Formulate Fischer esterification equilibrium mechanisms between carboxylic acids and alcohols.

## 2. Core Theory
### 2.1 Ethers ($R-O-R'$)
Ethers possess an oxygen bridge linking two alkyl or aryl radicals.
- Inability to form intermolecular hydrogen bonds among themselves yields significantly lower boiling points compared to isomeric alcohols (e.g., dimethyl ether is a gas at room temperature, while ethanol is a liquid).
- Dehydration synthesis of alcohols to ethers:
  $$2R-\\text{OH} \\xrightarrow{\\text{H}_2\\text{SO}_4, 140^\\circ\\text{C}} R-O-R + \\text{H}_2\\text{O}$$

### 2.2 Esterification Equilibrium
Condensation of a carboxylic acid with an alcohol yields an ester and water:
$$R-\\text{COOH} + R'-\\text{OH} \\underset{\\text{H}_2\\text{SO}_4, \\Delta}{\\rightleftharpoons} R-\\text{COO}-R' + \\text{H}_2\\text{O}$$
- Reversible dynamic equilibrium system.
- Concentrated $\\text{H}_2\\text{SO}_4$ acts both as acid catalyst and dehydrating agent, shifting equilibrium toward ester products.

## 3. Step-by-Step Example
**Problem:** Ethanoic acid ($1.0\\,\\text{mol}$) and ethanol ($1.0\\,\\text{mol}$) react to equilibrium producing $0.67\\,\\text{mol}$ of ethyl ethanoate. Calculate $K_c$.
**Solution:**
- At equilibrium: $[\\text{ester}] = 0.67$, $[\\text{water}] = 0.67$, $[\\text{acid}] = 0.33$, $[\\text{alcohol}] = 0.33$.
- $K_c = \\frac{0.67 \\times 0.67}{0.33 \\times 0.33} \\approx 4.12$.

## 4. Common Pitfalls
- Confusing slow reversible organic esterification with instantaneous quantitative acid-base neutralization.
- Confounding ether linkages ($-O-$) with ester linkages ($-COO-$).

## 5. Real-World Applications
- Volatile fruity esters provide characteristic aromas in commercial flavorings (isoamyl acetate for banana, ethyl butyrate for pineapple).
- Diethyl ether historical application as the pioneering clinical inhalation general anesthetic.`,
  },
  {
    id: "les-g11-chem-10",
    grade: 11,
    sort_order: 10,
    title_km: "អាល់ដេអ៊ីត និងសេតូន ៖ បង្គុំកាបូនីល និងតេស្តសម្គាល់",
    title_en: "Aldehydes & Ketones: Carbonyl Chemistry & Identification Tests",
    summary_km: "បង្គុំកាបូនីល C=O ភាពខុសគ្នារវាងអាល់ដេអ៊ីត និងសេតូន តេស្តកញ្ចក់ប្រាក់ Tollens និងតេស្ត Fehling",
    summary_en: "Carbonyl functional group C=O, structural distinction between aldehydes and ketones, Tollens silver mirror, and Fehling cuprous oxide redox tests",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-10" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- កំណត់លក្ខណៈនៃបង្គុំកាបូនីល ($>C=O$) និងបែងចែករវាងអាល់ដេអ៊ីត ($R-\\text{CHO}$) និងសេតូន ($R-\\text{CO}-R'$)។
- ពន្យល់ពីលក្ខណៈរេដុកម្មនៃអាល់ដេអ៊ីតធៀបនឹងសេតូន។
- សរសេរសមីការប្រតិកម្មសម្គាល់អាល់ដេអ៊ីតដោយប្រើរេអាក់ទីហ្វ Tollens (តេស្តកញ្ចក់ប្រាក់) និងសូលុយស្យុង Fehling។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. បង្គុំកាបូនីល (Carbonyl Group)
បង្គុំកាបូនីលមានសម្ព័ន្ធពីររវាងកាបូន និងអុកស៊ីសែន ($>C=O$) ដែលជាសម្ព័ន្ធប៉ូលែខ្លាំង ($C^{\\delta+} = O^{\\delta-}$):
- **អាល់ដេអ៊ីត (Aldehydes) ៖** បង្គុំកាបូនីលស្ថិតនៅ **ចុងខ្សែច្រវាក់កាបូន** ភ្ជាប់នឹងអាតូមអ៊ីដ្រូសែនយ៉ាងតិចមួយ៖
  $$R-\\text{CHO} \\quad (C_n H_{2n}O)$$
  ឧទាហរណ៍៖ មេតាណាល់ (Formaldehyde, $\\text{HCHO}$), អេតាណាល់ (Acetaldehyde, $\\text{CH}_3\\text{CHO}$)។
- **សេតូន (Ketones) ៖** បង្គុំកាបូនីលស្ថិតនៅ **កណ្តាលខ្សែច្រវាក់កាបូន** ភ្ជាប់នឹងរ៉ាឌីកាល់កាបូនពីរ៖
  $$R-\\text{CO}-R' \\quad (C_n H_{2n}O)$$
  ឧទាហរណ៍៖ ប្រូប៉ាណូន (Acetone, $\\text{CH}_3-\\text{CO}-\\text{CH}_3$)។

### ២.២. ប្រតិកម្មសម្គាល់រវាងអាល់ដេអ៊ីត និងសេតូន
ដោយសារអាល់ដេអ៊ីតមានអាតូម $H$ ភ្ជាប់នឹងកាបូនកាបូនីល វាមាន **លក្ខណៈរេដុករឹងមាំ** ងាយរងអុកស៊ីតកម្មទៅជាអាស៊ីតកាបុកស៊ីលិច។ ផ្ទុយទៅវិញ សេតូនពិបាករងអុកស៊ីតកម្មខ្លាំង។
1. **តេស្តកញ្ចក់ប្រាក់ (Tollens' Test) ៖**
   រេអាក់ទីហ្វ Tollens គឺជាសូលុយស្យុងអាម៉ូញ៉ាកាល់នៃប្រាក់នីត្រាត $[\\text{Ag}(\\text{NH}_3)_2]^+$។
   - អាល់ដេអ៊ីតរេដុក $\\text{Ag}^+$ ឱ្យក្លាយជា **លោហៈប្រាក់សុទ្ធភ្លឺចាំងដូចកញ្ចក់** តោងជាប់នឹងជញ្ជាំងបំពង់សាកល្បង៖
     $$R-\\text{CHO} + 2[\\text{Ag}(\\text{NH}_3)_2]^+ + 3\\text{OH}^- \\xrightarrow{\\Delta} R-\\text{COO}^- + 2\\text{Ag}\\downarrow (\\text{កញ្ចក់ប្រាក់}) + 4\\text{NH}_3 + 2\\text{H}_2\\text{O}$$
   - សេតូន **មិនមានប្រតិកម្មឡើយ** (គ្មានកញ្ចក់ប្រាក់)។
2. **តេស្តហ្វេលីង (Fehling's Test) ៖**
   សូលុយស្យុង Fehling (ពណ៌ខៀវស្រស់ដោយសារអ៊ីយ៉ុង $\\text{Cu}^{2+}$) ត្រូវបានអាល់ដេអ៊ីតរេដុកនៅពេលដុតកម្តៅ បង្កើតជា **កករពណ៌ក្រហមក្បឿង** នៃទង់ដែង(I) អុកស៊ីត ($\\text{Cu}_2\\text{O}\\downarrow$)៖
   $$R-\\text{CHO} + 2\\text{Cu}^{2+} + 5\\text{OH}^- \\xrightarrow{\\Delta} R-\\text{COO}^- + \\text{Cu}_2\\text{O}\\downarrow (\\text{កករក្រហមក្បឿង}) + 3\\text{H}_2\\text{O}$$
   - សេតូន **មិនមានប្រតិកម្មឡើយ** (សូលុយស្យុងនៅតែរក្សាពណ៌ខៀវ)។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** គេមានសារធាតុរាវគ្មានពណ៌ពីរដប $X$ និង $Y$ ដែលមានរូបមន្តដុលដូចគ្នា $C_3H_6O$។ សារធាតុទាំងពីរធ្វើតេស្តជាមួយ 2,4-DNP សុទ្ធតែបង្កើតកករពណ៌លឿង។ ប៉ុន្តែមានតែដប $X$ មួយគត់ដែលអាចបង្កើតកករក្រហមក្បឿងជាមួយសូលុយស្យុង Fehling ក្តៅ។ ចូររកឈ្មោះ និងរូបមន្តស្ថាបត្យកម្មនៃ $X$ និង $Y$។

**ដំណោះស្រាយ ៖**
- ទាំង $X$ និង $Y$ មានរូបមន្ត $C_3H_6O$ និងបង្កើតកករជាមួយ 2,4-DNP បញ្ជាក់ថាទាំងពីរជាសមាសធាតុកាបូនីល (អាល់ដេអ៊ីត ឬសេតូន)។
- ដប $X$ បង្កើតកករក្រហមក្បឿងជាមួយ Fehling $\\implies X$ គឺជា **អាល់ដេអ៊ីត**៖
  $$\\text{CH}_3 - \\text{CH}_2 - \\text{CHO} \\quad (\\text{ប្រូប៉ាណាល់ ឬ Propanal})$$
- ដប $Y$ មិនមានប្រតិកម្មជាមួយ Fehling $\\implies Y$ គឺជា **សេតូន**៖
  $$\\text{CH}_3 - \\text{CO} - \\text{CH}_3 \\quad (\\text{ប្រូប៉ាណូន ឬ អាសេតូន})$$

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថាសេតូនអាចរេដុក Fehling ៖** សេតូនធម្មតាមិនអាចរេដុក Fehling ឬ Tollens បានទេ ព្រោះគ្មានអាតូមអ៊ីដ្រូសែនភ្ជាប់នឹងកាបូនកាបូនីលដើម្បីបំប្លែងទៅជា $-OH$ ឡើយ។
- **កម្តៅសូលុយស្យុង Tollens ខ្លាំងពេក ៖** អាចធ្វើឱ្យប្រាក់បែកខ្ចាត់ខ្ចាយជាកករខ្មៅ ជំនួសឱ្យការតោងជាប់ជាបន្ទះកញ្ចក់ប្រាក់ភ្លឺចាំង។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ការផលិតកញ្ចក់ឆ្លុះ ៖** ប្រតិកម្ម Tollens ត្រូវបានប្រើប្រាស់ក្នុងឧស្សាហកម្មផលិតកញ្ចក់ឆ្លុះមុខ និងកែវដបទឹកក្តៅ (Thermos flasks) ដើម្បីស្រោបស្រទាប់ប្រាក់ការពារការបាត់បង់កម្តៅ។
- **តេស្តស្ករគ្លុយកូសក្នុងវេជ្ជសាស្ត្រ ៖** គ្លុយកូសជាស្ករអាល់ដូស (មានបង្គុំ $-CHO$) អាចរេដុកសូលុយស្យុង Benedict/Fehling បាន ប្រើសម្រាប់វិភាគរកជាតិស្ករក្នុងទឹកនោមអ្នកជំងឺទឹកនោមផ្អែម។`,
    body_en: `## 1. Lesson Objectives
- Characterize the carbonyl group ($>C=O$) and differentiate aldehydes ($R-\\text{CHO}$) from ketones ($R-\\text{CO}-R'$).
- Explain the strong reducing capability of aldehydes compared to ketones.
- Formulate Tollens silver mirror and Fehling cuprous oxide redox identification reactions.

## 2. Core Theory
### 2.1 Carbonyl Geometry & Distinction
The carbonyl group ($>C=O$) possesses a strongly polarized double bond:
- **Aldehydes ($R-\\text{CHO}$):** Carbonyl carbon bonds to at least one hydrogen atom at the chain terminus. E.g., Methanal (Formaldehyde), Ethanal.
- **Ketones ($R-\\text{CO}-R'$):** Carbonyl carbon bonds to two hydrocarbon groups internally. E.g., Propanone (Acetone).

### 2.2 Diagnostic Redox Tests
1. **Tollens' Silver Mirror Test:**
   Diamminesilver(I) complex $[\\text{Ag}(\\text{NH}_3)_2]^+$ oxidizes aldehydes to carboxylates while precipitating reflective metallic silver mirrors:
   $$R-\\text{CHO} + 2[\\text{Ag}(\\text{NH}_3)_2]^+ + 3\\text{OH}^- \\xrightarrow{\\Delta} R-\\text{COO}^- + 2\\text{Ag}\\downarrow (\\text{mirror}) + 4\\text{NH}_3 + 2\\text{H}_2\\text{O}$$
   Ketones yield no reaction.
2. **Fehling's Test:**
   Alkaline copper(II) tartrate complex $[\\text{Cu}^{2+}]$ is reduced by aldehydes upon heating to yield a characteristic brick-red cuprous oxide precipitate:
   $$R-\\text{CHO} + 2\\text{Cu}^{2+} + 5\\text{OH}^- \\xrightarrow{\\Delta} R-\\text{COO}^- + \\text{Cu}_2\\text{O}\\downarrow (\\text{brick-red}) + 3\\text{H}_2\\text{O}$$
   Ketones yield no reaction.

## 3. Step-by-Step Example
**Problem:** Differentiate isomeric $C_3H_6O$ liquids $X$ and $Y$ when only $X$ reduces Fehling's solution.
**Solution:**
- $X$ is the aldehyde **propanal** ($\\text{CH}_3\\text{CH}_2\\text{CHO}$).
- $Y$ is the ketone **propanone / acetone** ($\\text{CH}_3\\text{COCH}_3$).

## 4. Common Pitfalls
- Assuming ketones can reduce Tollens' or Fehling's reagents under standard conditions.
- Confusing the yellow 2,4-DNP carbonyl precipitate test with selective aldehyde redox tests.

## 5. Real-World Applications
- Industrial silvering of commercial vanity mirrors and vacuum insulation flasks via Tollens chemistry.
- Clinical urinalysis diabetes screening utilizing Benedict's copper reduction tests for urinary glucose.`,
  },

  {
    id: "les-g11-bio-06",
    grade: 11,
    sort_order: 6,
    title_km: "ការ fermentation ឬការឡើងមេ ៖ ស្រា និងឡាក់ទិច",
    title_en: "Anaerobic Fermentation: Alcoholic & Lactic Pathways",
    summary_km: "ការដោះដូរថាមពលក្នុងលក្ខខណ្ឌគ្មានអុកស៊ីសែន ការឡើងមេស្រា (Alcoholic) និងការឡើងមេឡាក់ទិច (Lactic)",
    summary_en: "Anaerobic cellular respiration pathways, pyruvate conversion in yeast brewing and muscle lactic acidification yielding net 2 ATP",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-06" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ស្វែងយល់ពីលក្ខខណ្ឌកើតឡើងនៃការឡើងមេ (Fermentation) ក្នុងលក្ខខណ្ឌអវត្តមានអុកស៊ីសែន ($O_2$)។
- ប្រៀបធៀបដំណើរការ និងទិន្នផលរវាងការឡើងមេស្រា (Alcoholic Fermentation) និងការឡើងមេឡាក់ទិច (Lactic Acid Fermentation)។
- ពន្យល់ពីតម្រូវការបង្កើត $\\text{NAD}^+$ ឡើងវិញ ដើម្បីបន្តដំណើរការគ្លីកូលីស (Glycolysis)។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. និយមន័យ និងគោលបំណងនៃការឡើងមេ
ការឡើងមេកើតឡើងនៅក្នុង **ស៊ីតូប្លាស** នៅពេលដែលកោសិកាគ្មានអុកស៊ីសែនគ្រប់គ្រាន់។
- ក្នុងលក្ខខណ្ឌគ្មាន $O_2$ ច្រវាក់ដឹកនាំអេឡិចត្រុង (ETC) មិនដំណើរការ ធ្វើឱ្យ $\\text{NADH}$ មិនអាចព្រលែងអេឡិចត្រុងបាន។
- ដើម្បីកុំឱ្យគ្លីកូលីសគាំង កោសិកាត្រូវប្រើពីរូវ៉ាត (Pyruvate) ជាអ្នកទទួលអេឡិចត្រុងពី $\\text{NADH}$ ដើម្បីបង្កើត **$\\text{NAD}^+$ ឡើងវិញ**។
- ទិន្នផលថាមពលសុទ្ធបានតែ **$2\\,\\text{ATP}$** ប៉ុណ្ណោះ (ពី Glycolysis)។

### ២.២. ការឡើងមេស្រា (Alcoholic Fermentation)
កើតឡើងនៅក្នុង **ផ្សិតមេដំបែ (Yeast)** និងបាក់តេរីមួយចំនួន៖
1. អាស៊ីតពីរូវិច ($3\\text{C}$) បាត់បង់ម៉ូលេគុល $\\text{CO}_2$ ក្លាយជា Acetaldehyde ($2\\text{C}$)។
2. Acetaldehyde ទទួលអេឡិចត្រុងពី $\\text{NADH}$ ក្លាយជា **អេតាណុល (Ethanol, $\\text{C}_2\\text{H}_5\\text{OH}$)**៖
   $$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\rightarrow 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2 + 2\\text{ATP}$$

### ២.៣. ការឡើងមេឡាក់ទិច (Lactic Acid Fermentation)
កើតឡើងនៅក្នុង **កោសិកាសាច់ដុំមនុស្ស និងថនិកសត្វ** (ពេលធ្វើលំហាត់ប្រាណខ្លាំងខ្វះអុកស៊ីសែន) និងនៅក្នុង **បាក់តេរីអាស៊ីតឡាក់ទិច (Lactobacillus)**៖
- អាស៊ីតពីរូវិច ($3\\text{C}$) ទទួលអេឡិចត្រុងផ្ទាល់ពី $\\text{NADH}$ ក្លាយជា **អាស៊ីតឡាក់ទិច (Lactate, $\\text{C}_3\\text{H}_6\\text{O}_3$)** ដោយគ្មានការបញ្ចេញឧស្ម័ន $\\text{CO}_2$ ឡើយ៖
   $$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\rightarrow 2\\text{CH}_3\\text{CH(OH)COOH (Lactic acid)} + 2\\text{ATP}$$

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** នៅពេលមនុស្សរត់ប្រណាំងចម្ងាយ ១០០ ម៉ែត្រល្បឿនលឿនបំផុត តើសាច់ដុំប្រើប្រាស់យន្តការថាមពលអ្វី ហើយហេតុអ្វីបានជាមានអារម្មណ៍ចុកស្រពន់សាច់ដុំក្រោយពេលរត់?

**ដំណោះស្រាយ ៖**
- ពេលប្រឹងប្រែងខ្លាំងក្នុងរយៈពេលខ្លី ប្រព័ន្ធដង្ហើម និងឈាមមិនអាចបញ្ជូន $\\text{O}_2$ ទាន់តម្រូវការសាច់ដុំឡើយ។
- កោសិកាសាច់ដុំប្តូរទៅប្រើ **ការឡើងមេឡាក់ទិច (Lactic Acid Fermentation)** ក្នុងស៊ីតូប្លាសដើម្បីផលិត ATP យ៉ាងលឿន ($2\\,\\text{ATP}$ ក្នុងមួយម៉ូលេគុលគ្លុយកូស)។
- អាស៊ីតឡាក់ទិចដែលកកើតប្រមូលផ្តុំច្រើនក្នុងជាលិកាសាច់ដុំ ធ្វើឱ្យ pH ក្នុងសាច់ដុំធ្លាក់ចុះ បង្កឱ្យមានអារម្មណ៍ចុកស្រពន់ និងអស់កម្លាំង។
- ក្រោយពេលសម្រាក រាងកាយដកដង្ហើមវែងៗ (សងបំណុលអុកស៊ីសែន Oxygen Debt) ដើម្បីបញ្ជូនអាស៊ីតឡាក់ទិចទៅថ្លើមបម្លែងជាគ្លុយកូសឡើងវិញ (វដ្ត Cori)។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំថាការឡើងមេឡាក់ទិចបញ្ចេញ $\\text{CO}_2$ ៖** មានតែការឡើងមេស្រាទេដែលបញ្ចេញឧស្ម័ន $\\text{CO}_2$ រីឯការឡើងមេឡាក់ទិចមិនបញ្ចេញឧស្ម័ន $\\text{CO}_2$ ឡើយ។
- **គិតថាការឡើងមេបង្កើត ATP បន្ថែមក្រៅពីគ្លីកូលីស ៖** ដំណើរការឡើងមេមិនផលិត ATP ថ្មីឡើយ តួនាទីចម្បងរបស់វាគឺបង្កើត $\\text{NAD}^+$ ឡើងវិញ ដើម្បីកុំឱ្យគ្លីកូលីសឈប់ដំណើរការ។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ឧស្សាហកម្មផលិតស្រា និងនំប៉័ង ៖** មេដំបែឡើងមេស្ករផលិតអេតាណុលសម្រាប់ផលិតស្រាបៀរ និងស្រាទំពាំងបាយជូរ ហើយឧស្ម័ន $\\text{CO}_2$ ដែលភាយឡើងជួយឱ្យម្សៅនំប៉័ងឡើងប៉ោងទន់គួរឱ្យចង់ទទួលទាន។
- **ការផលិតទឹកដោះគោជូរ និងម្ហូបផ្អាប់ ៖** បាក់តេរី *Lactobacillus* បំប្លែងជាតិស្ករ lactose ក្នុងទឹកដោះគោឱ្យទៅជាអាស៊ីតឡាក់ទិច បង្កើតជារសជាតិជូរនៃយ៉ាអួ (Yogurt), គីមឈី, និងត្រីប្រហុក/ផ្អកខ្មែរ។`,
    body_en: `## 1. Lesson Objectives
- Understand cellular metabolic conditions triggering anaerobic fermentation in the absence of oxygen.
- Contrast biochemical mechanisms and outputs of alcoholic versus lactic acid fermentation.
- Explain the vital necessity of regenerating cytosolic $\\text{NAD}^+$ to sustain glycolysis.

## 2. Core Theory
### 2.1 Purpose of Fermentation
In hypoxic conditions, the mitochondrial electron transport chain stalls. Fermentation couples NADH oxidation to pyruvate reduction, recycling $\\text{NAD}^+$ so substrate-level glycolysis can continuously yield net $2\\,\\text{ATP}$.

### 2.2 Alcoholic Fermentation (Yeast)
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\rightarrow 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2 + 2\\text{ATP}$$
Pyruvate decarboxylates to acetaldehyde, which is reduced to ethanol.

### 2.3 Lactic Acid Fermentation (Mammalian Muscle & Bacteria)
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\rightarrow 2\\text{Lactate} + 2\\text{ATP}$$
Pyruvate is directly reduced to lactate without carbon dioxide gas evolution.

## 3. Step-by-Step Example
**Problem:** Why do sprinting athletes accumulate muscular fatigue and soreness?
**Solution:** Extreme anaerobic exertion outpaces cardiopulmonary oxygen delivery. Skeletal myocytes switch to lactic acid fermentation. Intracellular lactate accumulation lowers cytosolic pH, inducing muscle fatigue until post-exercise oxygen debt metabolizes lactate via the hepatic Cori cycle.

## 4. Common Pitfalls
- Assuming lactic fermentation generates carbon dioxide gas (only alcoholic fermentation evolves $\\text{CO}_2$).
- Believing fermentation steps yield ATP directly beyond initial glycolysis.

## 5. Real-World Applications
- Yeast brewing and baking leverage ethanol synthesis and leavening $\\text{CO}_2$ gas expansion.
- Bacterial lactic fermentation preserves dairy yogurts, cheeses, and traditional fermented foods.`,
  },
  {
    id: "les-g11-bio-07",
    grade: 11,
    sort_order: 7,
    title_km: "បច្ចេកវិទ្យាជីវៈ ៖ ក្លូនីង និងវិស្វកម្មពន្ធុ",
    title_en: "Biotechnology: Recombinant DNA & Genetic Engineering",
    summary_km: "អង់ស៊ីមកាត់បំបែក Restriction Enzymes ប្លាស្មីត PCR វិស្វកម្មពន្ធុ និងការក្លូនីងសារពាង្គកាយ",
    summary_en: "Restriction endonuclease digestion, DNA ligase, plasmid vectors, PCR thermocycling, and transgenic organism cloning",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-07" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ស្វែងយល់ពីឧបករណ៍គោលនៃវិស្វកម្មពន្ធុ៖ អង់ស៊ីមកាត់ Restriction Enzyme, អង់ស៊ីមភ្ជាប់ DNA Ligase, និងវ៉ិចទ័រប្លាស្មីត (Plasmids)។
- ពិពណ៌នាពីដំណាក់កាលនៃបច្ចេកវិទ្យាសំយោគ DNA បញ្ចូលគ្នា (Recombinant DNA Technology)។
- ពន្យល់ពីគោលការណ៍នៃប្រតិកម្មច្រវាក់ប៉ូលីមេរ៉ាស (PCR) និងការក្លូនីងសារពាង្គកាយ (Cloning)។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. ឧបករណ៍សំខាន់ៗនៃវិស្វកម្មពន្ធុ
1. **អង់ស៊ីមកាត់បំបែក (Restriction Enzymes / Endonucleases) ៖** ដើរតួជា "កន្ត្រៃម៉ូលេគុល" កាត់ខ្សែ DNA នៅត្រង់លំដាប់បាសជាក់លាក់ (Recognition site ដែលជា Palindrome) បង្កើតបានជាចុងស្អិត (Sticky ends) ឬចុងទាល (Blunt ends)។ ឧ. EcoRI។
2. **អង់ស៊ីមភ្ជាប់ (DNA Ligase) ៖** ដើរតួជា "កាវម៉ូលេគុល" ភ្ជាប់សម្ព័ន្ធ phosphodiester រវាងបំណែក DNA ផ្សេងគ្នា។
3. **វ៉ិចទ័រដឹកនាំ (Vectors ឧ. Plasmids) ៖** រង្វង់ DNA តូចរបស់បាក់តេរីដែលប្រើសម្រាប់ដឹកហ្សែនចង់បានចូលទៅក្នុងកោសិកាម្ចាស់។

### ២.២. ជំហានបង្កើត DNA បញ្ចូលគ្នា (Recombinant DNA)
1. កាត់ប្លាស្មីតរបស់បាក់តេរី និងហ្សែនគោលដៅ (ឧ. ហ្សែនអាំងស៊ុយលីនមនុស្ស) ដោយប្រើអង់ស៊ីមកាត់ Restriction Enzyme តែមួយ។
2. ផ្គុំបំណែកទាំងពីរចូលគ្នាដោយអង់ស៊ីម DNA Ligase បង្កើតបានជា **Recombinant Plasmid**។
3. បញ្ចូលប្លាស្មីតនោះទៅក្នុងបាក់តេរីម្ចាស់ (Transformation ឧ. *E. coli*)។
4. បំប៉នបាក់តេរីឱ្យកើនចំនួនយ៉ាងច្រើនដើម្បីទាញយកប្រូតេអ៊ីនដែលចង់បាន (ឧ. អាំងស៊ុយលីនសម្រាប់ព្យាបាលជំងឺទឹកនោមផ្អែម)។

### ២.៣. ប្រតិកម្មច្រវាក់ប៉ូលីមេរ៉ាស (PCR - Polymerase Chain Reaction)
ជាបច្ចេកទេសបង្កើនបរិមាណកំណាត់ DNA រាប់លានដងក្នុងរយៈពេលប៉ុន្មានម៉ោង តាម ៣ ជំហានកម្តៅ៖
1. **Denaturation ($95^\\circ\\text{C}$) ៖** កម្តៅបំបែកខ្សែស្រឡាយ DNA ទ្វេឱ្យក្លាយជាខ្សែទោល។
2. **Annealing ($55^\\circ\\text{C}$) ៖** បញ្ចុះកម្តៅឱ្យ Primer ចូលទៅភ្ជាប់នឹងចុងខ្សែ DNA។
3. **Extension ($72^\\circ\\text{C}$) ៖** អង់ស៊ីម **Taq Polymerase** សំយោគខ្សែ DNA ថ្មីបំពេញបន្ថែម។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** គេមានម៉ូលេគុល DNA មួយកំណាត់។ គេយកវាទៅធ្វើប្រតិកម្ម PCR ចំនួន ៣០ វដ្ត (Cycles)។ គណនាចំនួនម៉ូលេគុល DNA ទទួលបានតាមទ្រឹស្តី។

**ដំណោះស្រាយ ៖**
- ក្នុងវដ្តនីមួយៗនៃ PCR ចំនួនម៉ូលេគុល DNA កើនឡើងទ្វេដង ($2^n$)។
- ចំពោះ $n = 30$ វដ្ត ចំនួនម៉ូលេគុល DNA ទទួលបានគឺ៖
  $$N = 2^{30} \\approx 1.07 \\times 10^9 \\,\\text{ម៉ូលេគុល (ជាង ១ ពាន់លានច្បាប់!)}$$
- នេះជាមូលហេតុដែល PCR មានប្រសិទ្ធភាពខ្ពស់ក្នុងការពិនិត្យកោសល្យវិច័យ និងតេស្តរកមេរោគ។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ប្រើអង់ស៊ីមកាត់ពីរផ្សេងគ្នាសម្រាប់ប្លាស្មីត និងហ្សែន ៖** ត្រូវតែប្រើ Restriction enzyme តែមួយមុខដូចគ្នា ដើម្បីឱ្យចុងស្អិត (Sticky ends) មានលំដាប់បំពេញគ្នា ទើបអាចភ្ជាប់គ្នាបាន។
- **ច្រឡំអង់ស៊ីម DNA Polymerase ធម្មតាជាមួយ Taq Polymerase ៖** អង់ស៊ីមធម្មតានឹងខូចគុណភាពនៅ $95^\\circ\\text{C}$ ដូច្នេះត្រូវតែប្រើ Taq Polymerase ដែលចម្រាញ់ចេញពីបាក់តេរីទឹកក្តៅ *Thermus aquaticus*។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ការផលិតអាំងស៊ុយលីនសិប្បនិម្មិត ៖** ពីមុនគេចម្រាញ់អាំងស៊ុយលីនពីលំពែងសត្វជ្រូកដែលមានតម្លៃថ្លៃ និងងាយប្រតិកម្ម ឥឡូវគេផលិតតាមបាក់តេរីកែច្នៃពន្ធុបានបរិសុទ្ធ ១០០% និងតម្លៃសមរម្យ។
- **កោសល្យវិច័យ និងពិនិត្យឪពុកម្តាយកូន (DNA Fingerprinting) ៖** បច្ចេកទេស PCR រួមផ្សំជាមួយជែលអេឡិចត្រូហ្វរ៉េស ជួយឱ្យនគរបាលរកឃើញអត្តសញ្ញាណជនល្មើសពីតំណក់ឈាម ឬកោសិកាសក់តូចមួយនៅកន្លែងកើតហេតុ។`,
    body_en: `## 1. Lesson Objectives
- Master core genetic engineering tools: restriction endonucleases, DNA ligase, and plasmid cloning vectors.
- Detail the workflow for constructing recombinant DNA molecules.
- Explain the principles of the Polymerase Chain Reaction (PCR) and reproductive organism cloning.

## 2. Core Theory
### 2.1 Molecular Toolset
- **Restriction Endonucleases:** Molecular scissors cleaving DNA at specific palindromic recognition sequences, generating sticky overhangs.
- **DNA Ligase:** Molecular glue reforming phosphodiester backbone linkages.
- **Plasmids:** Autonomous extrachromosomal circular DNA vectors mediating bacterial transformation.

### 2.2 Recombinant DNA Protocol
1. Digest donor gene and vector plasmid with identical restriction enzymes.
2. Ligate cohesive ends via DNA ligase creating recombinant plasmids.
3. Transform into competent bacterial hosts (*E. coli*) and culture for recombinant therapeutic protein harvest.

### 2.3 Polymerase Chain Reaction (PCR)
Thermal cycling exponential amplification ($2^n$):
1. **Denaturation ($95^\\circ\\text{C}$):** Strand separation.
2. **Annealing ($55^\\circ\\text{C}$):** Oligonucleotide primer binding.
3. **Extension ($72^\\circ\\text{C}$):** Thermostable Taq polymerase elongation.

## 3. Step-by-Step Example
**Problem:** Calculate theoretical DNA copy yield after 30 PCR amplification cycles from 1 starting molecule.
**Solution:** $N = 2^{30} \\approx 1.07 \\times 10^9$ copies (over one billion DNA molecules).

## 4. Common Pitfalls
- Utilizing disparate restriction enzymes that produce incompatible, non-hybridizing sticky overhangs.
- Using heat-labile eukaryotic DNA polymerases instead of extremophile Taq polymerase in automated thermocyclers.

## 5. Real-World Applications
- Commercial recombinant human insulin synthesis in transgenic bioreactors.
- Forensic DNA profiling from trace crime scene biological samples.`,
  },
  {
    id: "les-g11-bio-08",
    grade: 11,
    sort_order: 8,
    title_km: "អ័រម៉ូនរុក្ខជាតិ និងការឆ្លើយតប Tropisms",
    title_en: "Plant Phytohormones: Auxin, Gibberellin & Tropisms",
    summary_km: "អ័រម៉ូនលូតលាស់ អុកស៊ីន (Auxin) ជីប៊ែររេលីន ស៊ីតូគីនីន អាស៊ីតអាប់ស៊ីស៊ិច និងចលនាត្រូប៉ីស",
    summary_en: "Phytohormone physiology: auxin apical dominance and phototropism, gibberellin stem elongation, ABA stomatal stress, and ethylene fruit ripening",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-08" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- កំណត់តួនាទី និងឥទ្ធិពលសរីរវិទ្យានៃអ័រម៉ូនរុក្ខជាតិសំខាន់ៗទាំង ៥៖ អុកស៊ីន (Auxin), ជីប៊ែររេលីន (Gibberellin), ស៊ីតូគីនីន (Cytokinin), អាស៊ីតអាប់ស៊ីស៊ិច (ABA), និងអេទីឡែន (Ethylene)។
- ពន្យល់ពីយន្តការនៃចលនាត្រូប៉ីសពន្លឺ (Phototropism) និងត្រូប៉ីសទំនាញដី (Gravitropism) ដោយសារអុកស៊ីន។
- ស្វែងយល់ពីបាតុភូតអំណាចត្រួយចុង (Apical Dominance)។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. អ័រម៉ូនរុក្ខជាតិចម្បងទាំង ៥
1. **អុកស៊ីន (Auxin / IAA) ៖**
   - ផលិតនៅត្រួយចុង (Shoot apical meristem)។
   - ជំរុញការលូតលាតសន្ធឹងនៃកោសិកាដើម បង្កើតឫស និងបង្កើន **អំណាចត្រួយចុង (Apical Dominance)** ដោយរារាំងការលូតលាស់នៃពន្លកចំហៀង។
2. **ជីប៊ែររេលីន (Gibberellins / GA) ៖**
   - ជំរុញការលូតកម្ពស់ដើមយ៉ាងលឿន (Bolting) និងជំរុញការដុះពន្លកនៃគ្រាប់ពូជ (បំបែកដំណេកគ្រាប់)។
3. **ស៊ីតូគីនីន (Cytokinins) ៖**
   - ផលិតនៅឫស ជំរុញ **ការចែកកោសិកា (Cytokinesis)** និងពន្យឺតភាពចាស់ជរារបស់ស្លឹក។
4. **អាស៊ីតអាប់ស៊ីស៊ិច (Abscisic Acid / ABA) ៖**
   - "អ័រម៉ូនស្រ្តេស" ជំរុញឱ្យ **ស្តូម៉ាតបិទភ្លាមៗ** នៅពេលរុក្ខជាតិខ្វះជាតិទឹក និងជំរុញដំណេកគ្រាប់ពូជ។
5. **អេទីឡែន (Ethylene) ៖**
   - ជាឧស្ម័នអ័រម៉ូន ជំរុញ **ការទុំនៃផ្លែឈើ** និងការជ្រុះនៃស្លឹក និងផ្កា។

### ២.២. យន្តការត្រូប៉ីសពន្លឺ (Phototropism)
- នៅពេលពន្លឺចាំងមកពីទិសតែម្ខាង អុកស៊ីន (Auxin) នឹងធ្វើដំណើរផ្លាស់ទីទៅ **ផ្នែកស្រមោល (ផ្នែកងងឹត)** នៃដើម។
- កំហាប់អុកស៊ីនខ្ពស់នៅផ្នែកងងឹតជំរុញឱ្យកោសិកានៅផ្នែកនោះរីកវែងលឿនជាងផ្នែកត្រូវពន្លឺ ធ្វើឱ្យចុងត្រួយកោងងាកទៅរកពន្លឺព្រះអាទិត្យ (Positive Phototropism)។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ហេតុអ្វីបានជាអ្នកដាំដំណាំតែងតែកាត់ត្រួយចុងនៃដើមឈើហូបផ្លែ ឬផ្កា (Pruning)?

**ដំណោះស្រាយ ៖**
- ត្រួយចុងគឺជាកន្លែងផលិតអ័រម៉ូន **Auxin** ដែលគ្រប់គ្រងបាតុភូត **Apical Dominance** (អំណាចត្រួយចុង) រារាំងមិនឱ្យពន្លកចំហៀងដុះ។
- នៅពេលគេកាត់ត្រួយចុងចេញ ប្រភពផ្គត់ផ្គង់អុកស៊ីនត្រូវបានកាត់ផ្តាច់។
- អ័រម៉ូន **Cytokinin** ពីឫសឡើងមកទទួលបានឧត្តមភាព ជំរុញឱ្យពន្លកចំហៀងបែកមែកសាខាជាច្រើន ធ្វើឱ្យដើមឈើបែកមែកក្រាស់ ផ្តល់ផ្កា និងផ្លែបានច្រើនជាងមុន។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំឥទ្ធិពលអុកស៊ីនលើដើម និងឫស ៖** កំហាប់អុកស៊ីនខ្ពស់ជំរុញការលូតកោសិកាដើម ប៉ុន្តែវា **រារាំង** ការលូតលាតកោសិកាឫសទៅវិញ។
- **ច្រឡំអ័រម៉ូនទុំផ្លែ ៖** អេទីឡែនជាឧស្ម័នតែមួយគត់ដែលជំរុញការទុំផ្លែឈើ (Auxin និង Gibberellin មិនមែនជាអ័រម៉ូនទុំផ្លែទេ)។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ការបន្ទុំផ្លែឈើពាណិជ្ជកម្ម ៖** ផ្លែចេក និងស្វាយត្រូវបានប្រមូលផលពេលនៅខ្ចីរឹង ដើម្បីងាយស្រួលដឹកជញ្ជូនផ្លូវឆ្ងាយ។ នៅពេលដល់ទីផ្សារ គេបាញ់ឧស្ម័នអេទីឡែនចូលក្នុងបន្ទប់ត្រជាក់ដើម្បីឱ្យផ្លែឈើទុំព្រមគ្នាស្អាត។
- **ការផលិតទំពាំងបាយជូរគ្មានគ្រាប់ ៖** កសិករ phun ថ្នាំអ័រម៉ូន Gibberellin លើកញ្ចុំផ្កាទំពាំងបាយជូរ ដើម្បីឱ្យផ្លែរីកធំធាត់ល្អដោយមិនបាច់មានការបង្កកំណើតគ្រាប់ (Parthenocarpy)។`,
    body_en: `## 1. Lesson Objectives
- Analyze physiological functions of five major phytohormones: auxins, gibberellins, cytokinins, abscisic acid, and ethylene.
- Detail the differential growth mechanism of auxin-mediated phototropism and gravitropism.
- Explain apical dominance and hormonal antagonism.

## 2. Core Theory
### 2.1 Five Key Phytohormones
1. **Auxin (IAA):** Shoot apical meristem origin; drives cell elongation, root initiation, and maintains apical dominance.
2. **Gibberellins (GA):** Accelerate internodal stem elongation and break seed dormancy.
3. **Cytokinins:** Promote active cytokinesis cell division and delay foliar senescence.
4. **Abscisic Acid (ABA):** Stress hormone mediating rapid stomatal guard cell closure during drought.
5. **Ethylene:** Gaseous hormone accelerating climacteric fruit ripening and abscission.

### 2.2 Phototropism Mechanism
Unilateral illumination triggers lateral polar auxin transport toward the shaded side of the shoot, accelerating asymmetric cell elongation and bending the tip toward light.

## 3. Step-by-Step Example
**Problem:** Why does horticultural decapitation (pruning) induce bushy lateral branching?
**Solution:** Decapitating apical shoots removes the primary source of auxin, releasing lateral buds from apical dominance and allowing root-derived cytokinins to stimulate branching.

## 4. Common Pitfalls
- Assuming auxin acts identically in roots and stems (high auxin stimulates stem elongation but inhibits root elongation).
- Misidentifying ethylene's unique gaseous state among plant regulators.

## 5. Real-World Applications
- Controlled commercial fruit ripening chambers apply ethylene gas to synchronize banana batches.
- Exogenous gibberellin spray applications enlarge seedless table grape berry clusters.`,
  },
  {
    id: "les-g11-bio-09",
    grade: 11,
    sort_order: 9,
    title_km: "ប្រព័ន្ធប្រសាទ ៖ ណឺរ៉ុន ស៊ីណាប់ និងអាំងភ្លុចប្រសាទ",
    title_en: "Nervous System: Neurons, Action Potentials & Synapses",
    summary_km: "រចនាសម្ព័ន្ធណឺរ៉ុន ប៉ូតង់ស្យែលសម្រាក ប៉ូតង់ស្យែលសកម្មភាព និងការចម្លងតាមស៊ីណាប់គីមី",
    summary_en: "Neuron anatomy, resting membrane potential, voltage-gated ion channels, action potential propagation, and neurotransmitter synapses",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-09" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- ពិពណ៌នារចនាសម្ព័ន្ធនៃកោសិកាប្រសាទ (Neuron)៖ ដង់ឌ្រីត តួកោសិកា អាក់សូន និងស្រទាប់មីយេលីន។
- ពន្យល់ពីប្រភពនៃប៉ូតង់ស្យែលសម្រាក (Resting Potential $-70\\,\\text{mV}$) ដោយសារបូម $\\text{Na}^+/\\text{K}^+$។
- រៀបរាប់ពីដំណាក់កាលនៃប៉ូតង់ស្យែលសកម្មភាព (Depolarization, Repolarization) និងការបញ្ជូនព័ត៌មានឆ្លងកាត់ស៊ីណាប់គីមី (Chemical Synapse)។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. រចនាសម្ព័ន្ធនៃណឺរ៉ុន (Neuron Structure)
- **ដង់ឌ្រីត (Dendrites) ៖** សរសៃឆ្មារខ្លីៗទទួលដំណឹងពីកោសិកាផ្សេង។
- **តួកោសិកា (Soma) ៖** ផ្ទុកណ្វៃយ៉ូ និងធានាមេតាប៉ូលីសកោសិកា។
- **អាក់សូន (Axon) ៖** សរសៃវែងបញ្ជូនអាំងភ្លុចប្រសាទចេញពីតួកោសិកា។
- **ស្រទាប់មីយេលីន (Myelin Sheath) ៖** ស្រទាប់ខ្លាញ់ការពារ និងជួយឱ្យអាំងភ្លុចប្រសាទលោតផ្លោះតាម Node of Ranvier យ៉ាងលឿន (Saltatory conduction រហូតដល់ $120\\,\\text{m/s}$)។

### ២.២. ប៉ូតង់ស្យែលសម្រាក (Resting Membrane Potential)
នៅពេលណឺរ៉ុនមិនទាន់មានរំញោច ផ្នែកខាងក្នុងភ្នាសមានបន្ទុកអវិជ្ជមានធៀបនឹងខាងក្រៅ ($-70\\,\\text{mV}$)៖
- រក្សាដោយ **បូមសូដ្យូម-ប៉ូតាស្យូម ($\\text{Na}^+/\\text{K}^+$ Pump)** ដោយប្រើប្រាស់ថាមពល ATP៖ បូម $\\text{3 Na}^+$ ចេញក្រៅ និងបូម $\\text{2 K}^+$ ចូលក្នុង។

### ២.៣. ប៉ូតង់ស្យែលសកម្មភាព (Action Potential)
នៅពេលមានរំញោចដល់កម្រិតកំណត់ (Threshold $-55\\,\\text{mV}$)៖
1. **ដេប៉ូឡារីកម្ម (Depolarization) ៖** ច្រក $\\text{Na}^+$ បើក នាំឱ្យអ៊ីយ៉ុង $\\text{Na}^+$ ហូរចូលយ៉ាងគំហុកក្នុងកោសិកា ធ្វើឱ្យប៉ូតង់ស្យែលឡើងដល់ $+30\\,\\text{mV}$។
2. **រីប៉ូឡារីកម្ម (Repolarization) ៖** ច្រក $\\text{Na}^+$ បិទ ច្រក $\\text{K}^+$ បើក នាំឱ្យអ៊ីយ៉ុង $\\text{K}^+$ ហូរចេញក្រៅកោសិកា បញ្ចុះប៉ូតង់ស្យែលមកអវិជ្ជមានវិញ។

### ២.៤. ការបញ្ជូនតាមស៊ីណាប់គីមី (Chemical Synaptic Transmission)
នៅចុងអាក់សូន អាំងភ្លុចប្រសាទជំរុញឱ្យច្រក $\\text{Ca}^{2+}$ បើក៖
- អ៊ីយ៉ុង $\\text{Ca}^{2+}$ ហូរចូលជំរុញថង់ស៊ីណាប់ឱ្យបញ្ចេញ **សារធាតុបញ្ជូនសរសៃប្រសាទ (Neurotransmitters ឧ. Acetylcholine)** ចូលក្នុងប្រហោងស៊ីណាប់ (Synaptic cleft)។
- សារធាតុបញ្ជូនភ្ជាប់នឹងរេសិបទ័រលើភ្នាសណឺរ៉ុនបន្ទាប់ បង្កើតអាំងភ្លុចប្រសាទថ្មី។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** តើថ្នាំស្ពឹកដែលទន្តពេទ្យចាក់មុនពេលដកធ្មេញ (ដូចជា Lidocaine ឬ Novocaine) មានយន្តការទប់ស្កាត់ការឈឺចាប់ដូចម្តេចនៅលើណឺរ៉ុន?

**ដំណោះស្រាយ ៖**
- Lidocaine ជ្រាបចូលទៅរារាំង **ច្រកទ្វារអ៊ីយ៉ុង $\\text{Na}^+$ (Voltage-gated Sodium Channels)** លើភ្នាសណឺរ៉ុនវិញ្ញាណ។
- នៅពេលច្រក $\\text{Na}^+$ ត្រូវបានបិទ អ៊ីយ៉ុង $\\text{Na}^+$ មិនអាចហូរចូលកោសិកាបាន ដូច្នេះដំណាក់កាល **Depolarization មិនអាចកើតឡើងឡើយ**។
- គ្មានប៉ូតង់ស្យែលសកម្មភាព (អាំងភ្លុចប្រសាទនៃការឈឺចាប់) ត្រូវបានបង្កើត ឬបញ្ជូនទៅកាន់ខួរក្បាលឡើយ ធ្វើឱ្យអ្នកជំងឺមិនមានអារម្មណ៍ឈឺចាប់។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំទិសដៅលំហូរអ៊ីយ៉ុង ៖** ក្នុង Depolarization គឺ $\\text{Na}^+$ ហូរចូលក្នុងកោសិកា (មិនមែនហូរចេញទេ) ហើយក្នុង Repolarization គឺ $\\text{K}^+$ ហូរចេញក្រៅ។
- **គិតថាចរន្តប្រសាទជាចរន្តអេឡិចត្រុង ៖** អាំងភ្លុចប្រសាទមិនមែនជាលំហូរអេឡិចត្រុងដូចខ្សែភ្លើងទេ ប៉ុន្តែជាលំហូរឆ្លងកាត់ភ្នាសនៃអ៊ីយ៉ុង $\\text{Na}^+$ និង $\\text{K}^+$។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ជំងឺក្រិនសរសៃប្រសាទច្រើនកន្លែង (Multiple Sclerosis) ៖** ជាជំងឺអូតូអុយមីនដែលប្រព័ន្ធភាពស៊ាំបំផ្លាញស្រទាប់ស្រោប Myelin Sheath ធ្វើឱ្យការបញ្ជូនអាំងភ្លុចប្រសាទយឺត ឬកកស្ទះ បង្កឱ្យខ្វិន និងបាត់បង់ការគ្រប់គ្រងសាច់ដុំ។
- **ជាតិពុលសត្វសមុទ្រ (Tetrodotoxin ក្នុងត្រីក្រពត) ៖** បិទច្រក $\\text{Na}^+$ លើណឺរ៉ុន បណ្តាលឱ្យពិការប្រព័ន្ធប្រសាទ និងពិបាកដកដង្ហើមរហូតដល់ស្លាប់។`,
    body_en: `## 1. Lesson Objectives
- Describe neuron structural anatomy: dendrites, soma, axon, and myelin sheaths.
- Explain resting potential generation ($-70\\,\\text{mV}$) via the ATP-driven $\\text{Na}^+/\\text{K}^+$ pump.
- Detail the phases of action potentials and chemical neurotransmission across synapses.

## 2. Core Theory
### 2.1 Neuron Architecture
- **Dendrites:** Receive synaptic inputs.
- **Axon:** Propagates action potentials away from the soma.
- **Myelin Sheath:** Insulating lipid layer formed by Schwann cells facilitating rapid saltatory conduction across nodes of Ranvier ($120\\,\\text{m/s}$).

### 2.2 Membrane Potentials
- **Resting Potential ($-70\\,\\text{mV}$):** Maintained by active electrogenic pumping of $3\\,\\text{Na}^+$ out for every $2\\,\\text{K}^+$ pumped in.
- **Depolarization:** Voltage-gated $\\text{Na}^+$ channels open; rapid sodium influx flips voltage to $+30\\,\\text{mV}$.
- **Repolarization:** $\\text{Na}^+$ gates close; voltage-gated $\\text{K}^+$ channels open allowing potassium efflux.

### 2.3 Synaptic Transmission
Terminal depolarization triggers $\\text{Ca}^{2+}$ influx, driving exocytosis of neurotransmitters (e.g. acetylcholine) into the synaptic cleft to bind postsynaptic receptors.

## 3. Step-by-Step Example
**Problem:** How do clinical local anesthetics (e.g. lidocaine) block sensory pain signals?
**Solution:** Lidocaine reversibly blocks neuronal voltage-gated sodium channels, preventing threshold depolarization and terminating nociceptive action potential propagation to the central nervous system.

## 4. Common Pitfalls
- Confusing ion directions (depolarization is $\\text{Na}^+$ influx; repolarization is $\\text{K}^+$ efflux).
- Assuming nerve impulses are electron currents rather than electrochemical transmembrane ion fluxes.

## 5. Real-World Applications
- Multiple Sclerosis autoimmune demyelination disrupts saltatory conduction, leading to motor deficits.
- Pufferfish tetrodotoxin blocks voltage-gated sodium channels, causing lethal neuro-muscular paralysis.`,
  },
  {
    id: "les-g11-bio-10",
    grade: 11,
    sort_order: 10,
    title_km: "ប្រព័ន្ធអង់ដូគ្រីន និងលំនឹងរាងកាយ Homeostasis",
    title_en: "Endocrine System: Hormonal Regulation & Homeostasis",
    summary_km: "ក្រពេញអង់ដូគ្រីន អាំងស៊ុយលីន-ក្លុយកាកុង យន្តការ Feedback អវិជ្ជមាន និងលំនឹងរាងកាយ",
    summary_en: "Endocrine glands, pancreatic insulin-glucagon blood glucose regulation, negative feedback loops, and physiological homeostasis",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-10" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Lesson Objectives)
- កំណត់និយមន័យនៃលំនឹងរាងកាយ (Homeostasis) និងយន្តការតបត្រឡប់អវិជ្ជមាន (Negative Feedback Loop)។
- រៀបរាប់ពីក្រពេញអង់ដូគ្រីនសំខាន់ៗ និងអ័រម៉ូនដែលបញ្ចេញចូលក្នុងចរន្តឈាម។
- ពន្យល់ពីយន្តការគ្រប់គ្រងកម្រិតជាតិស្ករក្នុងឈាមដោយអ័រម៉ូនអាំងស៊ុយលីន និងក្លុយកាកុងរបស់លំពែង។

## ២. ខ្លឹមសារស្នូល និងទ្រឹស្តី (Core Theory)
### ២.១. និយមន័យលំនឹងរាងកាយ (Homeostasis)
លំនឹងរាងកាយគឺជាសមត្ថភាពរបស់សារពាង្គកាយក្នុងការរក្សាបរិស្ថានខាងក្នុង (សីតុណ្ហភាព, កំហាប់ជាតិស្ករ, pH, សម្ពាធឈាម) ឱ្យនៅថេរក្នុងកម្រិតសមស្រប ទោះបីបរិស្ថានខាងក្រៅប្រែប្រួលយ៉ាងណាក៏ដោយ។ ភាគច្រើនត្រូវបានគ្រប់គ្រងដោយ **យន្តការតបត្រឡប់អវិជ្ជមាន (Negative Feedback)**។

### ២.២. ក្រពេញអង់ដូគ្រីនសំខាន់ៗ
- **អ៊ីប៉ូតាឡាមុស និងក្រពេញអ៊ីប៉ូភីស (Pituitary Gland) ៖** ជា "មេបញ្ជាការ" គ្រប់គ្រងក្រពេញដទៃ (បញ្ចេញ TSH, ACTH, GH, ADH)។
- **ក្រពេញទីរ៉ូអ៊ីត (Thyroid) ៖** បញ្ចេញ Thyroxine គ្រប់គ្រងល្បឿនមេតាប៉ូលីសកោសិកា។
- **ក្រពេញលើតម្រងនោម (Adrenal Glands) ៖** បញ្ចេញ Adrenaline ពេលមានអាសន្ន (Fight or Flight response)។
- **លំពែង (Pancreas) ៖** បញ្ចេញអាំងស៊ុយលីន និងក្លុយកាកុង។

### ២.៣. ការរក្សាលំនឹងជាតិស្ករក្នុងឈាម (Blood Glucose Regulation: $0.8-1.0\\,\\text{g/L}$)
1. **នៅពេលជាតិស្ករក្នុងឈាមឡើងខ្ពស់ (ក្រោយពេលញ៉ាំបាយ) ៖**
   - កោសិកាបេតា ($\\beta$-cells) នៃកោះឡង់ស៊ែរហង់ក្នុងលំពែងបញ្ចេញអ័រម៉ូន **អាំងស៊ុយលីន (Insulin)**។
   - អាំងស៊ុយលីនជំរុញកោសិកាថ្លើម និងសាច់ដុំឱ្យស្រូបយកគ្លុយកូសបំប្លែងទៅជា **គ្លីកូសែន (Glycogen)** ស្តុកទុក $\\implies$ ជាតិស្ករក្នុងឈាមធ្លាក់ចុះមកកម្រិតធម្មតាវិញ។
2. **នៅពេលជាតិស្ករក្នុងឈាមធ្លាក់ចុះទាប (ពេលឃ្លាន ឬហាត់ប្រាណ) ៖**
   - កោសិកាអាល់ហ្វា ($\\alpha$-cells) ក្នុងលំពែងបញ្ចេញអ័រម៉ូន **ក្លុយកាកុង (Glucagon)**។
   - ក្លុយកាកុងជំរុញថ្លើមឱ្យបំបែកគ្លីកូសែនទៅជាគ្លុយកូសបញ្ចេញទៅក្នុងចរន្តឈាម $\\implies$ ជាតិស្ករក្នុងឈាមឡើងមកកម្រិតធម្មតាវិញ។

## ៣. គំរូលំហាត់អនុវត្តជាជំហានៗ (Step-by-Step Examples)
**លំហាត់គំរូ ៖** ប្រៀបធៀបមូលហេតុបង្កនៃជំងឺទឹកនោមផ្អែមប្រភេទទី ១ (Type 1 Diabetes) និងប្រភេទទី ២ (Type 2 Diabetes)។

**ដំណោះស្រាយ ៖**
- **ជំងឺទឹកនោមផ្អែមប្រភេទទី ១ (Type 1) ៖**
  - ជាជំងឺអូតូអុយមីន ដែលប្រព័ន្ធភាពស៊ាំខ្លួនឯងបំផ្លាញកោសិកាបេតា ($\\beta$-cells) ក្នុងលំពែង ធ្វើឱ្យលំពែង **មិនអាចផលិតអាំងស៊ុយលីនបានទាល់តែសោះ**។ អ្នកជំងឺត្រូវការចាក់អាំងស៊ុយលីនរាល់ថ្ងៃ។
- **ជំងឺទឹកនោមផ្អែមប្រភេទទី ២ (Type 2) ៖**
  - លំពែងនៅតែផលិតអាំងស៊ុយលីនបាន ប៉ុន្តែកោសិកាគោលដៅ (ថ្លើម សាច់ដុំ) **ស៊ាំនឹងអាំងស៊ុយលីន (Insulin Resistance)** មិនឆ្លើយតបនឹងអាំងស៊ុយលីន។ មូលហេតុចម្បងទាក់ទងនឹងការលើសទម្ងន់ របបអាហារផ្អែមខ្លាំង និងកង្វះការធ្វើលំហាត់ប្រាណ។

## ៤. កំហុសទូទៅ និងការយល់ច្រឡំ (Common Pitfalls)
- **ច្រឡំតួនាទីរវាងអាំងស៊ុយលីន និងក្លុយកាកុង ៖** អាំងស៊ុយលីនជួយ **បន្ថយ** ជាតិស្ករក្នុងឈាម (ពេលឆ្អែត) រីឯក្លុយកាកុងជួយ **បង្កើន** ជាតិស្ករក្នុងឈាម (ពេលឃ្លាន)។
- **ច្រឡំក្រពេញអង់ដូគ្រីន និងអិចសូគ្រីន ៖** ក្រពេញអង់ដូគ្រីន (គ្មានបំពង់នាំ) បញ្ចេញអ័រម៉ូនផ្ទាល់ទៅក្នុងចរន្តឈាម រីឯក្រពេញអិចសូគ្រីន (មានបំពង់នាំ) បញ្ចេញអង់ស៊ីមទៅលើផ្ទៃស្បែក ឬក្នុងបំពង់រំលាយអាហារ។

## ៥. ការអនុវត្តក្នុងជីវភាពជាក់ស្តែង (Real-World Applications)
- **ឧបករណ៍វាស់ជាតិស្ករគ្លុយកូសចល័ត (Glucometers) ៖** ជួយឱ្យអ្នកជំងឺទឹកនោមផ្អែមរាប់លាននាក់អាចត្រួតពិនិត្យជាតិស្ករក្នុងឈាមដោយខ្លួនឯងនៅផ្ទះ ដើម្បីកែតម្រូវកម្រិតចាក់អាំងស៊ុយលីនឱ្យបានត្រឹមត្រូវ។
- **ការរក្សាលំនឹងកម្តៅពេលក្តៅខ្លាំង ៖** នៅពេលរាងកាយឡើងកម្តៅ អ៊ីប៉ូតាឡាមុសបញ្ជាឱ្យសរសៃឈាមក្រោមស្បែករីកធំ (Vasodilation) និងក្រពេញញើសបញ្ចេញញើសដើម្បីរំភាយកម្តៅ រក្សាសីតុណ្ហភាពរាងកាយនៅ $37^\\circ\\text{C}$។`,
    body_en: `## 1. Lesson Objectives
- Define physiological homeostasis and negative feedback control loops.
- Identify major endocrine glands and hormones secreted into the bloodstream.
- Explain reciprocal glycemic regulation by pancreatic insulin and glucagon.

## 2. Core Theory
### 2.1 Homeostasis
The dynamic maintenance of internal physiological constancy (blood glucose, temperature, osmolarity) via negative feedback loops counteracting environmental perturbations.

### 2.2 Major Endocrine Glands
- **Hypothalamus-Pituitary Axis:** Master neuroendocrine coordination.
- **Thyroid:** Thyroxine controls basal metabolic rate.
- **Adrenal Gland:** Epinephrine adrenaline mediates acute sympathetic stress responses.
- **Pancreatic Islets:** Regulate energy carbohydrate metabolism.

### 2.3 Blood Glucose Homeostasis
1. **Hyperglycemia (Postprandial):** Beta cells secrete **insulin**, stimulating cellular glucose uptake and hepatic glycogen storage, lowering blood sugar.
2. **Hypoglycemia (Fasting):** Alpha cells secrete **glucagon**, stimulating hepatic glycogenolysis into glucose, restoring normal glycemic levels.

## 3. Step-by-Step Example
**Problem:** Contrast etiology of Type 1 vs Type 2 diabetes mellitus.
**Solution:**
- **Type 1:** Autoimmune destruction of pancreatic beta cells yields absolute insulin deficiency.
- **Type 2:** Target peripheral tissue insulin resistance combined with progressive secretory dysfunction, strongly linked to adiposity and lifestyle.

## 4. Common Pitfalls
- Inverting insulin and glucagon roles (insulin depresses blood glucose; glucagon elevates it).
- Confusing ductless endocrine signaling with ducted exocrine secretion.

## 5. Real-World Applications
- Point-of-care digital glucometers monitor glycemic levels to guide subcutaneous insulin titration.
- Autonomous thermoregulation deploys peripheral vasodilation and sweat evaporation to maintain internal core body temperature around $37^\\circ\\text{C}$.`,
  },

  {
    id: "les-g11-earth-06",
    grade: 11,
    sort_order: 6,
    title_km: "ស្រទាប់អូហ្សូន និងកិច្ចព្រមព្រៀងម៉ុងត្រេអាល់",
    title_en: "Stratospheric Ozone & The Montreal Protocol",
    summary_km: "តួនាទីស្រទាប់អូហ្សូន O3 ក្នុងការស្រូបកាំរស្មី UV ឧស្ម័ន CFCs និងជោគជ័យនៃកិច្ចព្រមព្រៀង Montreal",
    summary_en: "Stratospheric ozone UV filtration, CFC catalytic destruction mechanisms, and global recovery via the Montreal Protocol",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g11-earth-06" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Learning Objectives)
- ពន្យល់ពីយន្តការបង្កើត និងបំផ្លាញអូហ្សូនក្នុងស្ត្រាតូស៊្វែរតាមវដ្ត Chapman Cycle ($O_2 + h\\nu \\to 2O$, $O + O_2 \\to O_3$)។
- វិភាគយន្តការកាតាលីករនៃរ៉ាឌីកាល់ក្លរ ($Cl^\\bullet$) ពីសារធាតុ CFCs ក្នុងការបំផ្លាញម៉ូលេគុល $O_3$ រាប់សែនម៉ូលេគុល។
- ស្វែងយល់ពីកិច្ចព្រមព្រៀងអន្តរជាតិម៉ុងត្រេអាល់ (Montreal Protocol 1987) ក្នុងការស្តារស្រទាប់ការពារជីវិតលើផែនដីឡើងវិញ។

## ២. ខ្លឹមសារស្នូល (Core Content)
### ក. វដ្តបង្កើតអូហ្សូន (Chapman Mechanism)
ស្រទាប់អូហ្សូនស្ថិតក្នុងស្រទាប់ស្ត្រាតូស៊្វែរ (កម្ពស់ពី $15 - 35\\text{ km}$)៖
1. កាំរស្មី UV-C ($\\lambda < 242\\text{ nm}$) បំបែកម៉ូលេគុលអុកស៊ីសែន៖
   $$O_2 + h\\nu \\to O + O$$
2. អាតូមអុកស៊ីសែនសេរីប្រតិកម្មជាមួយ $O_2$ បង្កើតជាអូហ្សូន $O_3$៖
   $$O + O_2 + M \\to O_3 + M$$
   (ដែល $M$ ជាម៉ូលេគុលទីបីដូចជា $N_2$ ឬ $O_2$ ស្រូបយកថាមពលលើស)
3. $O_3$ ស្រូបកាំរស្មី UV-B ($\\lambda \\approx 200 - 315\\text{ nm}$)៖
   $$O_3 + h\\nu \\to O_2 + O$$

### ខ. យន្តការបំផ្លាញដោយ CFCs (Catalytic Ozone Depletion)
សារធាតុក្លរ៉ូភ្លុយអរ៉ូកាបូន (CFCs ដូចជា $CFCl_3$, $CF_2Cl_2$) មានស្ថិរភាពខ្ពស់នៅត្រូប៉ូស៊្វែរ ប៉ុន្តែពេលឡើងដល់ស្ត្រាតូស៊្វែរ ពួកវារងការបំបែកដោយ UV បញ្ចេញរ៉ាឌីកាល់ $Cl^\\bullet$៖
$$CFCl_3 + h\\nu \\to CFCl_2^\\bullet + Cl^\\bullet$$
វដ្តបំផ្លាញកាតាលីករ៖
$$Cl^\\bullet + O_3 \\to ClO^\\bullet + O_2$$
$$ClO^\\bullet + O \\to Cl^\\bullet + O_2$$
**ប្រតិកម្មសរុប (Net reaction)**៖
$$O_3 + O \\to 2O_2$$
អាតូមក្លរ $Cl^\\bullet$ មួយអាចបំផ្លាញម៉ូលេគុល $O_3$ រហូតដល់ $100,000$ ម៉ូលេគុល មុនពេលបន្សាបខ្លួន។

### គ. ពពកស្ត្រាតូស៊្វែរប៉ូល (Polar Stratospheric Clouds - PSCs) និងប្រហោងអូហ្សូន
នៅប៉ូលខាងត្បូង (Antarctica) ក្នុងរដូវរងា សីតុណ្ហភាពធ្លាក់ចុះទាបជាង $-78^\\circ\\text{C}$ បង្កើតបានជាពពក PSCs ផ្សំពីទឹកកក និង $HNO_3$។ ផ្ទៃនៃពពក PSCs ជំរុញឱ្យកើតប្រតិកម្មបញ្ចេញក្លរក្លាយជាទម្រង់សកម្ម ($Cl_2$) ហើយនៅពេលព្រះអាទិត្យរះឡើងវិញក្នុងខែកញ្ញា-តុលា ពន្លឺ UV បំបែក $Cl_2 \\to 2Cl^\\bullet$ បង្កឱ្យមានការបំផ្លាញអូហ្សូនយ៉ាងគំហុក បង្កើតជា **ប្រហោងអូហ្សូន (Ozone Hole)** ដែលមានកម្រិតអូហ្សូនធ្លាក់ចុះក្រោម $220\\text{ Dobson Units (DU)}$។

## ៣. ឧទាហរណ៍ជាក់ស្តែង និងលំហាត់គំរូ (Progressive Examples)
**ឧទាហរណ៍**៖ កម្រិតកម្រាស់ស្រទាប់អូហ្សូនធម្មតាគឺ $300\\text{ Dobson Units (DU)}$។ ប្រសិនបើ $1\\text{ DU} = 0.01\\text{ mm}$ នៃឧស្ម័ន $O_3$ បរិសុទ្ធនៅលក្ខខណ្ឌស្ដង់ដារ (STP) ចូរកំណត់កម្រាស់ស្រទាប់ $O_3$ បរិសុទ្ធនេះជាមីលីម៉ែត្រ។
- **ដំណោះស្រាយ**៖
  $$\\text{កម្រាស់} = 300\\text{ DU} \\times 0.01\\text{ mm/DU} = 3.0\\text{ mm}$$
  ស្រទាប់អូហ្សូនដ៏សំខាន់សម្រាប់ការពារជីវិតផែនដី គឺស្តើងត្រឹមតែប្រមាណ $3\\text{ mm}$ ប៉ុណ្ណោះនៅសម្ពាធផ្ទៃដីស្ដង់ដារ!

## ៤. កំហុសទូទៅដែលត្រូវជៀសវាង (Common Pitfalls)
- ច្រឡំរវាង **អូហ្សូនក្នុងស្ត្រាតូស៊្វែរ (Good Ozone)** ដែលការពារកាំរស្មី UV ជាមួយ **អូហ្សូនក្នុងត្រូប៉ូស៊្វែរ (Bad Ozone / Photochemical Smog)** ដែលជាសារធាតុពុលបង្កគ្រោះថ្នាក់ដល់ផ្លូវដង្ហើមមនុស្ស និងរុក្ខជាតិ។
- ច្រឡំថាការបំផ្លាញអូហ្សូនជាមូលហេតុចម្បងនៃការឡើងកម្តៅផែនដី (Global Warming)។ ការស្តើងនៃអូហ្សូនបណ្តាលឱ្យកាំរស្មី UV-B ឆ្លងកាត់កាន់តែច្រើន បង្កជំងឺមហារីកស្បែក និងភ្នែកឡើងបាយ មិនមែនជាមូលហេតុចម្បងនៃឥទ្ធិពលផ្ទះកញ្ចក់ឡើយ។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Applications)
- **កិច្ចព្រមព្រៀងម៉ុងត្រេអាល់ (Montreal Protocol, 1987)**៖ សន្ធិសញ្ញាបរិស្ថានជោគជ័យបំផុតលើពិភពលោក ដែលបានលុបបំបាត់ការផលិតសារធាតុ CFCs ជាង $99\\%$ ដោយជំនួសដោយ HFCs និងសារធាតុ Hydrocarbon ជួយឱ្យស្រទាប់អូហ្សូនងើបឡើងវិញជាលំដាប់។
- សន្ទស្សន៍កាំរស្មីស្វាយអ៊ុលត្រា (UV Index) ត្រូវបានព្យាករណ៍ប្រចាំថ្ងៃ ដើម្បីណែនាំពលរដ្ឋឱ្យប្រើក្រែមការពារកម្តៅថ្ងៃ វ៉ែនតា និងមួកការពារស្បែក។`,
    body_en: `## 1. Learning Objectives
- Explain the natural stratospheric Chapman cycle regulating ozone equilibrium ($O_2 + h\\nu \\to 2O$, $O + O_2 \\to O_3$).
- Formulate the catalytic destruction of stratospheric ozone by chlorine free radicals ($Cl^\\bullet$) derived from CFCs.
- Evaluate the atmospheric chemistry over polar stratospheric clouds (PSCs) and the environmental legacy of the Montreal Protocol.

## 2. Core Content
- Chapman mechanism maintaining stratospheric ozone equilibrium and filtering lethal solar UV-C and UV-B flux.
- Anthropogenic chlorofluorocarbon (CFC) photolysis releasing catalytic chlorine radicals capable of destroying $>100,000$ ozone molecules per radical.
- Polar vortex dynamics, ice cloud heterogeneous catalysis, and the springtime Antarctic ozone hole ($<220\\text{ DU}$).

## 3. Progressive Examples
- Quantitative derivation of Dobson Units: normal $300\\text{ DU}$ corresponds to an atmospheric column of pure $O_3$ measuring just $3.0\\text{ mm}$ at standard temperature and pressure (STP).

## 4. Common Pitfalls
- Conflating stratospheric UV-shielding ozone with tropospheric photochemical smog pollution.
- Confusing ozone depletion with the greenhouse effect.

## 5. Real-World Applications
- Montreal Protocol (1987) phaseout of ozone-depleting substances.
- Global UV Index monitoring systems protecting human health against erythema, cataracts, and melanoma.`,
  },

  {
    id: "les-g11-earth-07",
    grade: 11,
    sort_order: 7,
    title_km: "ខ្យល់មូសុងអាស៊ីអាគ្នេយ៍ និងរបបជលសាស្ត្របឹងទន្លេសាប",
    title_en: "Southeast Asian Monsoon Dynamics & Tonle Sap Hydrology",
    summary_km: "យន្តការខ្យល់មូសុងរដូវវស្សា-ប្រាំង កម្តៅជាក់លាក់ដី-ទឹក និងបាតុភូតទឹកហូរបញ្ច្រាសទន្លេសាប",
    summary_en: "Differential thermal inertia driving summer/winter monsoons and Tonle Sap bi-directional hydrological reversal",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g11-earth-07" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Learning Objectives)
- ពន្យល់ពីយន្តការបង្កើតខ្យល់មូសុងអាស៊ីអាគ្នេយ៍ដោយសារភាពខុសគ្នានៃកម្តៅជាក់លាក់រវាងដីគោក និងសមុទ្រ ($c_{\\text{water}} > c_{\\text{land}}$)។
- បកស្រាយពីការប្តូរទិសដៅខ្យល់មូសុងនិរតី (Southwest Monsoon) និងខ្យល់មូសុងឦសាន (Northeast Monsoon) មកលើប្រទេសកម្ពុជា។
- វិភាគរបបជលសាស្ត្រពិសេសនៃបឹងទន្លេសាប និងបាតុភូតទឹកហូរបញ្ច្រាសទន្លេសាបរវាងរដូវវស្សា និងរដូវប្រាំង។

## ២. ខ្លឹមសារស្នូល (Core Content)
### ក. យន្តការកម្តៅនៃខ្យល់មូសុង (Monsoon Thermodynamics)
ទឹកមានកម្តៅជាក់លាក់ធំជាងដី ($c_{\\text{water}} \\approx 4184\\text{ J/(kg}\\cdot\\text{K)}$ ធៀបនឹងដី $c_{\\text{rock/soil}} \\approx 800 - 1000\\text{ J/(kg}\\cdot\\text{K)}$)៖
1. **ខ្យល់មូសុងនិរតី (រដូវវស្សា ឧសភា-តុលា)**៖
   - ទ្វីបអាស៊ីឡើងកម្តៅលឿនជាងមហាសមុទ្រឥណ្ឌា បង្កើតតំបន់សម្ពាធទាបកម្ដៅ (Thermal Low Pressure) លើដីគោក។
   - មហាសមុទ្រមានសីតុណ្ហភាពត្រជាក់ជាង ក្លាយជាតំបន់សម្ពាធខ្ពស់ (High Pressure)។
   - ខ្យល់បក់ពីមហាសមុទ្រឥណ្ឌា និងឈូងសមុទ្រថៃឆ្លងកាត់ខ្សែអេក្វាទ័រ (បត់ស្តាំដោយសារកម្លាំងកូរីយ៉ូលីស Coriolis force) ក្លាយជាខ្យល់បក់ពីទិសនិរតី ពាំនាំសំណើមយ៉ាងជោកជាំមកបង្អុរភ្លៀងលើប្រទេសកម្ពុជា ($70-80\\%$ នៃទឹកភ្លៀងប្រចាំឆ្នាំ)។
2. **ខ្យល់មូសុងឦសាន (រដូវប្រាំង វិច្ឆិកា-មេសា)**៖
   - ទ្វីបស៊ីបេរី និងអាស៊ីត្រជាក់ខ្លាំង បង្កើតប្រព័ន្ធសម្ពាធខ្ពស់ (Siberian High)។
   - ខ្យល់ស្ងួត និងត្រជាក់បក់ពីទិសឦសានឆ្ពោះទៅកាន់តំបន់សម្ពាធទាបនៅតំបន់ត្រូពិច ធ្វើឱ្យកម្ពុជាមានអាកាសធាតុស្ងួត និងរាំងស្ងួត។

### ខ. របបជលសាស្ត្រប្លែកគេនៃបឹងទន្លេសាប (Tonle Sap Flow Reversal)
ទន្លេសាបជាប្រព័ន្ធធម្មជាតិដ៏កម្របំផុតលើពិភពលោក ដែលមានចរន្តទឹកហូរបញ្ច្រាសទិសតាមរដូវ៖
- **នៅរដូវវស្សា (មិថុនា-តុលា)**៖ ទឹកជំនន់ពីទន្លេមេគង្គ (កើនឡើងដោយសារទឹកភ្លៀងមូសុង និងទឹកកករលាយពីទីបេ) ហក់ឡើងខ្ពស់ខ្លាំង រហូតដល់កម្រិតកម្ពស់ទឹកទន្លេមេគង្គនៅចំណុចចតុមុខខ្ពស់ជាងកម្ពស់ទឹកបឹងទន្លេសាប។ ទឹកទន្លេមេគង្គបាន **ហូរបញ្ច្រាស** ចូលទៅក្នុងបឹងទន្លេសាបវិញ តាមដងទន្លេសាប!
  - ផ្ទៃក្រឡាបឹងទន្លេសាបរីកធំពីប្រមាណ $2,500\\text{ km}^2$ (រដូវប្រាំង) ដល់ជាង $12,000 - 16,000\\text{ km}^2$ (រដូវវស្សា)។
  - ជម្រៅទឹកកើនពី $1\\text{ m}$ ដល់ $8 - 10\\text{ m}$។
- **នៅរដូវប្រាំង (វិច្ឆិកា-ឧសភា)**៖ កម្រិតទឹកទន្លេមេគង្គស្រកចុះទាប ទឹកក្នុងបឹងទន្លេសាបចាប់ផ្តើម **ហូរត្រឡប់មកវិញ** ចាក់ចូលទៅទន្លេមេគង្គឆ្ពោះទៅសមុទ្រវិញ។

## ៣. ឧទាហរណ៍ជាក់ស្តែង និងលំហាត់គំរូ (Progressive Examples)
**លំហាត់គំរូ**៖ បឹងទន្លេសាបផ្ទុកបរិមាណទឹកប្រមាណ $V_{\\text{dry}} = 1.5\\text{ km}^3$ នៅរដូវប្រាំង និងកើនឡើងដល់ $V_{\\text{wet}} = 60\\text{ km}^3$ នៅរដូវវស្សាដោយសារទឹកទន្លេមេគង្គហូរបញ្ច្រាសចូល។
1. គណនាបរិមាណទឹកបន្ថែម $\\Delta V$ ដែលបឹងទន្លេសាបស្រូបយកក្នុងរដូវវស្សា។
2. បើដង់ស៊ីតេទឹកគឺ $\\rho = 10^3\\text{ kg/m}^3$ ចូរគណនាម៉ាសទឹកបន្ថែមគិតជាតោន ($1\\text{ km}^3 = 10^9\\text{ m}^3$)។
- **ដំណោះស្រាយ**៖
  1. $\\Delta V = 60\\text{ km}^3 - 1.5\\text{ km}^3 = 58.5\\text{ km}^3$
  2. $\\Delta V = 58.5 \\times 10^9\\text{ m}^3$
     $$M = \\rho \\times \\Delta V = 10^3 \\times 58.5 \\times 10^9 = 5.85 \\times 10^{13}\\text{ kg} = 5.85 \\times 10^{10}\\text{ តោន}$$
  បឹងទន្លេសាបដើរតួជាអាងស្តុក និងកាត់បន្ថយជំនន់ធម្មជាតិដ៏ធំមហិមាសម្រាប់តំបន់ដីសណ្តទន្លេមេគង្គ!

## ៤. កំហុសទូទៅដែលត្រូវជៀសវាង (Common Pitfalls)
- យល់ច្រឡំថាទន្លេសាបហូរចូលបឹងគ្រប់រដូវកាល។ តាមពិតវាជាបាតុភូត **ហូរបញ្ច្រាសទិស (Reverse Flow)** តែនៅរដូវវស្សាប៉ុណ្ណោះ ហើយហូរត្រឡប់ចេញមកវិញនៅរដូវប្រាំង។
- ច្រឡំទិសដៅខ្យល់៖ ខ្យល់មូសុងនិរតីបក់មកពីទិស **និរតី (Southwest)** នាំភ្លៀង ចំណែកខ្យល់មូសុងឦសានបក់ពីទិស **ឦសាន (Northeast)** នាំមកនូវភាពរាំងស្ងួត និងត្រជាក់។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Applications)
- **សន្តិសុខស្បៀង និងជលផលកម្ពុជា**៖ បឹងទន្លេសាបជាប្រភពប្រូតេអ៊ីនត្រីទឹកសាបជាង $70\\%$ នៃប្រទេសកម្ពុជា ដោយសារព្រៃលិចទឹករដូវវស្សាផ្តល់ជាជម្រកពងកូន និងចំណីដ៏សម្បូរបែប។
- **កសិកម្មស្រូវវស្សា**៖ វដ្តមូសុងនិរតីកំណត់ប្រតិទិនកសិកម្មដាំដុះស្រូវទូទាំងប្រទេសកម្ពុជា។`,
    body_en: `## 1. Learning Objectives
- Formulate the thermodynamic driving forces of Southeast Asian monsoons caused by differential heat capacities ($c_{\\text{water}} > c_{\\text{land}}$).
- Contrast the southwest wet monsoon regime with the northeast dry continental monsoon.
- Analyze the bi-directional reverse hydrological flow of the Tonle Sap lake system.

## 2. Core Content
- Thermal inertia differences creating continental thermal lows in boreal summer and Siberian high-pressure ridges in winter.
- Southwest monsoon steering moist maritime air masses from the Indian Ocean, responsible for $\\sim 80\\%$ of Cambodia's annual precipitation.
- Tonle Sap reverse hydrological pulse: floodwaters from the Mekong reverse the Tonle Sap river flow, expanding the lake surface from $2,500\\text{ km}^2$ to over $15,000\\text{ km}^2$.

## 3. Progressive Examples
- Volumetric flood buffering calculation: evaluating the $\\approx 58.5\\text{ km}^3$ seasonal pulse buffering downstream Mekong delta flooding.

## 4. Common Pitfalls
- Assuming unidirectional river drainage year-round.
- Inverting monsoon seasonal compass vectors.

## 5. Real-World Applications
- Cambodia's inland fisheries sustaining food security and protein supply.
- National rainfed rice cultivation calendars aligned with the monsoon onset.`,
  },

  {
    id: "les-g11-earth-08",
    grade: 11,
    sort_order: 8,
    title_km: "ព្យុះស៊ីក្លូនត្រូពិច ព្យុះទីហ្វុង និងទែរម៉ូឌីណាមិចបរិយាកាស",
    title_en: "Tropical Cyclones, Typhoons & Atmospheric Thermodynamics",
    summary_km: "លក្ខខណ្ឌកកើតព្យុះត្រូពិច សីតុណ្ហភាពផ្ទៃទឹកសមុទ្រ SST >= 26.5 C កម្លាំងកូរីយ៉ូលីស និងរចនាសម្ព័ន្ធភ្នែកព្យុះ",
    summary_en: "Genesis criteria for tropical cyclones, sea surface temperature thresholds, Coriolis acceleration, and eye-wall thermodynamics",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g11-earth-08" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Learning Objectives)
- ពន្យល់ពីលក្ខខណ្ឌរូបវន្តទាំង ៤ ក្នុងការកកើតព្យុះស៊ីក្លូនត្រូពិច (Tropical Cyclone / Typhoon)។
- វិភាគទែរម៉ូឌីណាមិចនៃម៉ាស៊ីនកម្តៅធម្មជាតិ (Carnot Heat Engine) របស់ព្យុះ ដំណើរការដោយកម្តៅរំហួតនៃទឹក ($L_v$)។
- ពណ៌នារចនាសម្ព័ន្ធផ្ទៃក្នុងរបស់ព្យុះ៖ ភ្នែកព្យុះ (Eye), ជញ្ជាំងភ្នែក (Eye Wall), និងបន្ទះពពកវិល (Spiral Rainbands)។

## ២. ខ្លឹមសារស្នូល (Core Content)
### ក. លក្ខខណ្ឌកកើតព្យុះស៊ីក្លូនត្រូពិច
ព្យុះស៊ីក្លូនត្រូពិច (ហៅថា *ទីហ្វុង Typhoons* នៅមហាសមុទ្រប៉ាស៊ីហ្វិកពាយព្យ, *ហារីខេន Hurricanes* នៅអាត្លង់ទិក) ត្រូវការលក្ខខណ្ឌចាំបាច់៖
1. **សីតុណ្ហភាពផ្ទៃទឹកសមុទ្រ (SST)**៖ យ៉ាងហោចណាស់ $T \\ge 26.5^\\circ\\text{C}$ រហូតដល់ជម្រៅយ៉ាងតិច $50\\text{ m}$ ដើម្បីផ្គត់ផ្គង់ចំហាយទឹក និងកម្តៅ។
2. **កម្លាំងកូរីយ៉ូលីស (Coriolis Effect)**៖ ត្រូវស្ថិតនៅរយៈទទឹងលើសពី $5^\\circ$ ពីខ្សែអេក្វាទ័រ ($|\\phi| > 5^\\circ$) ដើម្បីឱ្យកម្លាំងរង្វិលផែនដីអាចបង្វិលម៉ាសខ្យល់ឱ្យវិលបាន។ (នៅអេក្វាទ័រកម្លាំង Coriolis ស្មើ ០ ទើបមិនដែលកើតព្យុះ)។
3. **កាត់បន្ថយខ្យល់កាត់បញ្ឈរ (Low Vertical Wind Shear)**៖ ខ្យល់នៅកម្ពស់ខ្ពស់ និងទាបត្រូវមានល្បឿន និងទិសដៅប្រហាក់ប្រហែលគ្នា ដើម្បីកុំឱ្យបំបែករចនាសម្ព័ន្ធបញ្ឈររបស់ព្យុះ។
4. **សំណើមខ្ពស់ក្នុងស្រទាប់កណ្តាលបរិយាកាស (Mid-troposphere)**។

### ខ. ដំណើរការទែរម៉ូឌីណាមិច (The Carnot Heat Engine)
ព្យុះស៊ីក្លូនដើរតួដូចម៉ាស៊ីនកម្តៅ Carno:
- សមុទ្រក្តៅផ្គត់ផ្គង់ថាមពលកម្តៅរំហួត ($L_v \\approx 2.5 \\times 10^6\\text{ J/kg}$)។
- ខ្យល់ក្តៅសើមបក់ចូលកណ្តាលសម្ពាធទាប ហើយស្ទុះឡើងលើតាមចលនា convective យ៉ាងខ្លាំង។
- ពេលឡើងដល់កម្ពស់ខ្ពស់ ចំហាយទឹកកកកុញជាពពក បញ្ចេញ **កម្តៅទម្រាំ (Latent Heat of Condensation)** ដែលកម្តៅខ្យល់ជុំវិញ បន្ថយសម្ពាធកណ្តាលបន្ថែមទៀត និងបង្កើនល្បឿនបឺតខ្យល់ចូល។

### គ. រចនាសម្ព័ន្ធរូបវន្តនៃព្យុះ
- **ភ្នែកព្យុះ (Eye)**៖ តំបន់កណ្តាលសម្ពាធទាបបំផុត ($P_{\\min} < 950\\text{ hPa}$) មានអង្កត់ផ្ចិតពី $20 - 50\\text{ km}$ មេឃស្រឡះ ខ្យល់ស្ងប់ស្ងាត់ មានចលនាខ្យល់ស្រុតចុះយឺតៗ (Subsidence)។
- **ជញ្ជាំងភ្នែក (Eyewall)**៖ រង្វង់ពពក Cumulonimbus ក្រាស់ព័ទ្ធជុំវិញភ្នែកព្យុះ ជាកន្លែងដែលមានខ្យល់បក់បោកខ្លាំងបំផុត និងភ្លៀងធ្លាក់ខ្លាំងបំផុត។
- **រង្វិលខ្យល់**៖ នៅអឌ្ឍគោលខាងជើង ខ្យល់វិល **ច្រាសទ្រនិចនាឡិកា (Counter-clockwise)** ដោយសារកម្លាំង Coriolis បត់ស្តាំ។

## ៣. ឧទាហរណ៍ជាក់ស្តែង និងលំហាត់គំរូ (Progressive Examples)
**លំហាត់គំរូ**៖ ព្យុះទីហ្វុងមួយបញ្ចេញថាមពលកម្តៅទម្រាំតាមរយៈការកកកុញនៃចំហាយទឹកក្នុងអត្រា $1.0 \\times 10^9\\text{ kg/s}$ នៃទឹកភ្លៀង។ ប្រសិនបើកម្តៅរំហួតនៃទឹកគឺ $L_v = 2.5 \\times 10^6\\text{ J/kg}$ ចូរគណនាអានុភាពកម្តៅ (Thermal Power, $P$) ដែលព្យុះនេះបញ្ចេញ។
- **ដំណោះស្រាយ**៖
  $$P = \\frac{dQ}{dt} = \\frac{dm}{dt} \\times L_v$$
  $$P = (1.0 \\times 10^9\\text{ kg/s}) \\times (2.5 \\times 10^6\\text{ J/kg}) = 2.5 \\times 10^{15}\\text{ Watts} = 2.5 \\times 10^6\\text{ GW}$$
  អានុភាពនេះលើសពីថាមពលអគ្គិសនីដែលពិភពលោកទាំងមូលផលិតរាប់ពាន់ដង!

## ៤. កំហុសទូទៅដែលត្រូវជៀសវាង (Common Pitfalls)
- ច្រឡំថាព្យុះស៊ីក្លូនអាចកកើតនៅចំខ្សែអេក្វាទ័រ ($0^\\circ$)។ នៅខ្សែអេក្វាទ័រកម្លាំងកូរីយ៉ូលីសស្មើ $0$ ($f = 2\\Omega \\sin 0^\\circ = 0$) ដូច្នេះខ្យល់មិនអាចវិលជាគន្លងគួចបានឡើយ។
- ច្រឡំទិសដៅរង្វិល៖ នៅអឌ្ឍគោលខាងជើង ព្យុះវិល **ច្រាសទ្រនិចនាឡិកា** ចំណែកនៅអឌ្ឍគោលខាងត្បូង ព្យុះវិល **ស្របទ្រនិចនាឡិកា**។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Applications)
- **ប្រព័ន្ធតាមដានតាមផ្កាយរណប និងរ៉ាដាអាកាសធាតុ (Doppler Radar)** ជួយព្យាករណ៍ទិសដៅ និងគន្លងផ្លូវព្យុះ ដើម្បីជម្លៀសប្រជាពលរដ្ឋទាន់ពេលវេលា។
- **ការរចនាទំនប់ និងហេដ្ឋារចនាសម្ព័ន្ធឆ្នេរសមុទ្រ** ដើម្បីទប់ទល់នឹងរលកព្យុះសង្ឃរា (Storm Surge) ដែលជាមូលហេតុស្លាប់បាត់បង់ជីវិតធំបំផុតពេលព្យុះបោកបក់លើគោក។`,
    body_en: `## 1. Learning Objectives
- Define the thermodynamic and geographic criteria essential for tropical cyclogenesis ($SST \\ge 26.5^\\circ\\text{C}$, Coriolis $|\\phi| > 5^\\circ$).
- Formulate the latent heat release driving cyclone intensification as a natural Carnot engine.
- Diagram the structural anatomy: low-pressure eye, violent convective eyewall, and spiral rainbands.

## 2. Core Content
- Tropical cyclogenesis environmental criteria: thermal energy reservoir ($SST \\ge 26.5^\\circ\\text{C}$ to $50\\text{ m}$ depth), low tropospheric vertical shear.
- Latent heat of condensation ($L_v \\approx 2.5 \\times 10^6\\text{ J/kg}$) feeding continuous convective updrafts.
- Planetary vorticity and Coriolis acceleration directing counter-clockwise vortex rotation in the Northern Hemisphere.

## 3. Progressive Examples
- Power budget calculation demonstrating latent heat release rates reaching $10^{15}\\text{ W}$.

## 4. Common Pitfalls
- Expecting cyclone genesis directly over the equator where Coriolis parameter $f = 0$.
- Inverting hemispheric vorticity directions.

## 5. Real-World Applications
- Geostationary satellite tracking, Doppler radar wind profiling, and storm surge engineering.`,
  },

  {
    id: "les-g11-earth-09",
    grade: 11,
    sort_order: 9,
    title_km: "ការឡើងជាតិអាស៊ីតនៃមហាសមុទ្រ និងការប្រែពណ៌ផ្កាថ្ម",
    title_en: "Ocean Acidification, Carbonate Saturation & Coral Bleaching",
    summary_km: "គីមីវិទ្យានៃការរលាយ CO2 ក្នុងទឹកសមុទ្រ ការថយចុះអ៊ីយ៉ុងកាបូណាត CO3(2-) និងផលប៉ះពាល់លើថ្មប៉ប្រះទឹក",
    summary_en: "Oceanic CO2 dissolution equilibria, carbonic acid formation, carbonate ion depletion, and coral bleaching cascades",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g11-earth-09" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Learning Objectives)
- ពន្យល់ពីសមីការគីមីនៃការរលាយឧស្ម័ន $CO_2$ ក្នុងទឹកសមុទ្រ បង្កើតជាអាស៊ីតកាបូនិច ($H_2CO_3$) និងអ៊ីដ្រូសែនអ៊ីយ៉ុង ($H^+$)។
- វិភាគយន្តការថយចុះកំហាប់អ៊ីយ៉ុងកាបូណាត ($CO_3^{2-}$) និងផលប៉ះពាល់ដល់ការបង្កើតគ្រោងឆ្អឹងកាល់ស្យូមកាបូណាត ($CaCO_3$) របស់សត្វសមុទ្រ។
- ស្វែងយល់ពីបាតុភូតការប្រែពណ៌ផ្កាថ្ម (Coral Bleaching) ដោយសារការកើនឡើងកម្តៅទឹកសមុទ្រ និងការបាត់បង់សារាយ Zooxanthellae។

## ២. ខ្លឹមសារស្នូល (Core Content)
### ក. គីមីវិទ្យានៃការឡើងជាតិអាស៊ីតនៃមហាសមុទ្រ (Ocean Acidification Chemistry)
មហាសមុទ្រស្រូបយកប្រមាណ $25-30\\%$ នៃឧស្ម័ន $CO_2$ ដែលមនុស្សបញ្ចេញ៖
1. $CO_2$ រលាយក្នុងទឹកសមុទ្របង្កើតជាអាស៊ីតកាបូនិចខ្សោយ៖
   $$CO_2\\text{ (aq)} + H_2O \\rightleftharpoons H_2CO_3$$
2. អាស៊ីតកាបូនិចបំបែកជាអ៊ីយ៉ុងប៊ីកាបូណាត និងបញ្ចេញប្រូតុង $H^+$៖
   $$H_2CO_3 \\rightleftharpoons H^+ + HCO_3^-$$
3. អ៊ីយ៉ុង $H^+$ បន្ថែមប្រតិកម្មជាមួយអ៊ីយ៉ុងកាបូណាត ($CO_3^{2-}$) ដែលមានស្រាប់ក្នុងទឹកសមុទ្រ៖
   $$H^+ + CO_3^{2-} \\rightleftharpoons HCO_3^-$$
**ផលវិបាក**៖
- កំហាប់ $H^+$ កើនឡើង $\\to$ $pH$ ទឹកសមុទ្រធ្លាក់ចុះ (មុនសម័យឧស្សាហកម្ម $pH \\approx 8.25$ បច្ចុប្បន្នធ្លាក់មកត្រឹម $\\approx 8.14$ ដែលជាការកើនឡើងជាតិអាស៊ីត $30\\%$ តាមមាត្រដ្ឋានលោការីត)។
- កំហាប់អ៊ីយ៉ុងកាបូណាតសេរី ($CO_3^{2-}$) **ថយចុះយ៉ាងខ្លាំង**។

### ខ. ផលប៉ះពាល់លើការបង្កើតសំបកកាល់ស្យូម ($CaCO_3$ Calcification)
សត្វសមុទ្រដូចជាផ្កាថ្ម (Corals), ខ្យង, ខ្ចៅ, និងផ្លង់តុង (Coccolithophores, Pteropods) បង្កើតគ្រោងឆ្អឹងពីកាល់ស្យូមកាបូណាត៖
$$Ca^{2+} + CO_3^{2-} \\rightleftharpoons CaCO_3\\text{ (s)}$$
នៅពេលកំហាប់ $CO_3^{2-}$ ធ្លាក់ចុះ កម្រិតឆ្អែតអារ៉ាហ្គោនីត (Aragonite Saturation State, $\\Omega_{\\text{arag}}$) ធ្លាក់ចុះក្រោម ១ ធ្វើឱ្យគ្រោងឆ្អឹងកាល់ស្យូមកាបូណាតរលាយចូលក្នុងទឹកវិញ!

### គ. បាតុភូតការប្រែពណ៌ផ្កាថ្ម (Coral Bleaching)
ផ្កាថ្មរស់នៅដោយស៊ីមប៊ីយ៉ូស (Symbiosis) ជាមួយសារាយមីក្រូទស្សន៍ **Zooxanthellae** ដែលផ្តល់ពណ៌ និងអាហាររហូតដល់ $90\\%$ តាមរយៈរស្មីសំយោគ៖
- នៅពេលសីតុណ្ហភាពទឹកសមុទ្រកើនឡើងខ្ពស់ជាងធម្មតាត្រឹម $1 - 2^\\circ\\text{C}$ រយៈពេលប៉ុន្មានសប្តាហ៍ សារាយ Zooxanthellae បញ្ចេញសារធាតុពុល Reactive Oxygen Species (ROS)។
- ផ្កាថ្មត្រូវបង្ខំចិត្តបណ្តេញសារាយនេះចេញពីកោសិកា បណ្តាលឱ្យផ្កាថ្មក្លាយជាពណ៌សក្បុស (Bleached)។
- ប្រសិនបើសីតុណ្ហភាពមិនវិលមករកប្រក្រតីភាពទេ ផ្កាថ្មនឹងដាច់ពោះស្លាប់ និងរលំរលាយប្រព័ន្ធអេកូឡូស៊ីទាំងមូល។

## ៣. ឧទាហរណ៍ជាក់ស្តែង និងលំហាត់គំរូ (Progressive Examples)
**លំហាត់គំរូ**៖ កាលពីសម័យបុរេឧស្សាហកម្ម $pH_1 = 8.20$។ បច្ចុប្បន្ន $pH_2 = 8.10$។ ដោយដឹងថា $pH = -\\log_{10}[H^+]$ ចូរគណនាថាតើកំហាប់អ៊ីយ៉ុង $[H^+]$ ក្នុងទឹកសមុទ្រកើនឡើងប៉ុន្មានភាគរយ?
- **ដំណោះស្រាយ**៖
  $$[H^+]_1 = 10^{-8.20} \\approx 6.31 \\times 10^{-9}\\text{ M}$$
  $$[H^+]_2 = 10^{-8.10} \\approx 7.94 \\times 10^{-9}\\text{ M}$$
  $$\\text{កំណើនភាគរយ} = \\frac{[H^+]_2 - [H^+]_1}{[H^+]_1} \\times 100\\% = \\frac{7.94 - 6.31}{6.31} \\times 100\\% \\approx 25.8\\%$$
  ការថយចុះ $pH$ ត្រឹម $0.1$ ឯកតា ស្មើនឹងការកើនឡើងកំហាប់ជាតិអាស៊ីតជាង $25\\%$ ក្នុងមហាសមុទ្រ!

## ៤. កំហុសទូទៅដែលត្រូវជៀសវាង (Common Pitfalls)
- យល់ច្រឡំថាទឹកសមុទ្រប្រែទៅជាអាស៊ីតពិតប្រាកដ ($pH < 7$)។ តាមពិតទឹកសមុទ្រនៅតែជាបាសខ្សោយ ($pH \\approx 8.1$) ប៉ុន្តែវាថយចុះភាពជាបាសឆ្ពោះទៅរកអព្យាក្រឹត ទើបគេហៅថា "ការឡើងជាតិអាស៊ីត" (Acidification)។
- ច្រឡំរវាងការប្រែពណ៌ផ្កាថ្ម (បណ្តាលមកពីកម្តៅទឹកកើនឡើង) និងការឡើងជាតិអាស៊ីត (បណ្តាលមកពីការរលាយ $CO_2$)។ ទាំងពីរនេះកើតឡើងទន្ទឹមគ្នាដោយសារការបំភាយឧស្ម័នផ្ទះកញ្ចក់។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Applications)
- **ការអភិរក្សថ្មប៉ប្រះទឹកកោះរ៉ុង និងកោះតាង (ប្រទេសកម្ពុជា)**៖ ការបង្កើតតំបន់ការពារជលផលសមុទ្រ (Marine Protected Areas) ដើម្បីកាត់បន្ថយសម្ពាធនេសាទ និងការបំពុល ជួយឱ្យផ្កាថ្មមានភាពធន់នឹងការប្រែប្រួលអាកាសធាតុ។
- ការចិញ្ចឹមអយស្ទ័រ និងគ្រំសមុទ្រ ត្រូវការការត្រួតពិនិត្យជាតិ $pH$ ទឹកសមុទ្រជាប្រចាំ ដើម្បីការពារកុំឱ្យកូនអយស្ទ័រខូចសំបក។`,
    body_en: `## 1. Learning Objectives
- Formulate the chemical equilibrium cascades of anthropogenic $CO_2$ dissolution in seawater producing $H_2CO_3$ and $H^+$.
- Explain the stoichiometric depletion of marine carbonate ions ($CO_3^{2-}$) and its impact on calcification ($CaCO_3$).
- Analyze the cellular thermal breakdown of coral-zooxanthellae endosymbiosis causing mass bleaching.

## 2. Core Content
- Chemical carbonate system: $CO_2 + H_2O \\rightleftharpoons H_2CO_3 \\rightleftharpoons H^+ + HCO_3^-$.
- Acidification buffering depletion: $H^+ + CO_3^{2-} \\rightleftharpoons HCO_3^-$, shifting aragonite saturation states.
- Thermal stress triggering reactive oxygen species (ROS) in photosynthetic Zooxanthellae, expelling symbionts and leaving bleached calcium carbonate skeletons.

## 3. Progressive Examples
- Logarithmic pH calculation: demonstrating how a $0.1\\text{ pH}$ drop represents a $\\sim 26\\%$ increase in free aqueous $[H^+]$ hydronium ions.

## 4. Common Pitfalls
- Assuming seawater becomes literally acidic ($pH < 7$) rather than shifting toward neutrality from an alkaline baseline.
- Conflating thermal bleaching with chemical calcification dissolution.

## 5. Real-World Applications
- Coral reef biodiversity protection in the Gulf of Thailand (Koh Rong archipelago).
- Commercial bivalve shellfish aquaculture monitoring.`,
  },

  {
    id: "les-g11-earth-10",
    grade: 11,
    sort_order: 10,
    title_km: "វដ្តជីវិតផ្កាយ ស៊ុបពែរណូវ៉ា និងការរីកធំនៃសកលលោក",
    title_en: "Stellar Evolution, Supernovae & Cosmic Expansion",
    summary_km: "លំនឹងអ៊ីដ្រូស្តាទិច ប្រតិកម្មញូវក្លេអ៊ែរបញ្ចូលគ្នា ផ្កាយណឺត្រុង ប្រហោងខ្មៅ និងច្បាប់ Hubble",
    summary_en: "Hydrostatic stellar equilibrium, thermonuclear fusion cascades, supernova nucleosynthesis, and Hubble's cosmic expansion law",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g11-earth-10" },
    body_km: `## ១. វត្ថុបំណងមេរៀន (Learning Objectives)
- ពន្យល់ពីលំនឹងអ៊ីដ្រូស្តាទិច (Hydrostatic Equilibrium) របស់ផ្កាយរវាងទំនាញចូលក្នុង និងសម្ពាធកម្តៅរុញចេញក្រៅ។
- តាមដានវដ្តជីវិតរបស់ផ្កាយម៉ាសមធ្យម (ដូចព្រះអាទិត្យ) និងផ្កាយម៉ាសធំ (Massive Stars) រហូតដល់ដំណាក់កាលស៊ុបពែរណូវ៉ា (Supernova)។
- វិភាគច្បាប់ហាប់ប៊ល (Hubble's Law, $v = H_0 d$) និងបាតុភូតផ្លាស់ប្តូរពណ៌ទៅក្រហម (Redshift) បញ្ជាក់ពីការរីកធំនៃសកលលោក។

## ២. ខ្លឹមសារស្នូល (Core Content)
### ក. លំនឹងអ៊ីដ្រូស្តាទិច និងប្រតិកម្មបញ្ចូលគ្នានៃផ្កាយ (Stellar Nucleosynthesis)
ផ្កាយមួយស្ថិតក្នុងលំនឹងស្ថិរភាព (Main Sequence) ដរាបណាមានតុល្យភាពរវាង៖
$$\\text{កម្លាំងទំនាញទាញចូល} \\rightleftharpoons \\text{សម្ពាធវិទ្យុសកម្ម និងឧស្ម័នរុញចេញ}$$
- នៅក្នុងស្នូលផ្កាយ កម្តៅរាប់សិបលានកែលវិនជំរុញឱ្យកើត **ប្រតិកម្មបញ្ចូលគ្នានៃអ៊ីដ្រូសែន (p-p chain / CNO cycle)** បង្កើតជាអេល្យូម៖
  $$4\\,^1\\text{H} \\to \\,^4\\text{He} + 2e^+ + 2\\nu_e + \\gamma + 26.7\\text{ MeV}$$
- ម៉ាសដែលបាត់បង់បំប្លែងទៅជាថាមពលតាមសមីការអែងស្តែង $E = \\Delta m \\cdot c^2$។

### ខ. វដ្តជីវិតផ្កាយអាស្រ័យលើម៉ាស (Stellar Evolution)
1. **ផ្កាយម៉ាសមធ្យម ($M < 8 M_\\odot$ ដូចព្រះអាទិត្យ)**៖
   - អ៊ីដ្រូសែនក្នុងស្នូលអស់ $\\to$ រីកធំក្លាយជាយក្សក្រហម (Red Giant) ដុតបំផ្លាញអេល្យូម $\\to$ បញ្ចេញស្រទាប់ក្រៅក្លាយជា **នេប៊ុយឡាភព (Planetary Nebula)** $\\to$ សល់ស្នូលរួញតូចក្លាយជា **តឿស (White Dwarf)** គាំទ្រដោយសម្ពាធបន្សាបអេឡិចត្រុង (Electron degeneracy pressure, ដែនកំណត់ Chandrasekhar $M \\le 1.44 M_\\odot$)។
2. **ផ្កាយម៉ាសធំ ($M > 8 M_\\odot$)**៖
   - បន្តសំយោគធាតុធ្ងន់ៗជាស្រទាប់ៗ ($He \\to C \\to O \\to Ne \\to Mg \\to Si$) រហូតដល់បង្កើតស្នូលដែក ($^{56}\\text{Fe}$) ដែលមិនអាចបញ្ចេញថាមពលតទៅទៀតបាន។
   - ស្នូលបាក់ស្រុតចុះក្រោមទំនាញផ្ទាល់ខ្លួនក្នុងរយៈពេលត្រឹមប៉ុន្មានមីលីវិនាទី បង្កជាបន្ទុះ **ស៊ុបពែរណូវ៉ា (Supernova Type II)** បញ្ចេញធាតុគីមីធ្ងន់ៗទៅក្នុងលំហអាកាស។
   - សំណល់ស្នូលក្លាយជា **ផ្កាយណឺត្រុង (Neutron Star / Pulsar)** ឬ **ប្រហោងខ្មៅ (Black Hole)** ប្រសិនបើម៉ាសលើសដែនកំណត់ Tolman-Oppenheimer-Volkoff ($M > 3 M_\\odot$)។

### គ. ការរីកធំនៃសកលលោក និងច្បាប់ហាប់ប៊ល (Hubble's Law)
នៅឆ្នាំ ១៩២៩ លោក Edwin Hubble បានរកឃើញថាពន្លឺពីកាឡាក់ស៊ីឆ្ងាយៗរងបាតុភូត **ផ្លាស់ប្តូរទៅក្រហម (Cosmological Redshift, $z$)**៖
$$z = \\frac{\\lambda_{\\text{obs}} - \\lambda_{\\text{emit}}}{\\lambda_{\\text{emit}}} = \\frac{v}{c}$$
- **ច្បាប់ហាប់ប៊ល**៖ ល្បឿនថយចេញ ($v$) នៃកាឡាក់ស៊ីសមាមាត្រនឹងចម្ងាយពីយើង ($d$)៖
  $$v = H_0 \\cdot d$$
  (ដែល $H_0 \\approx 70\\text{ km/s/Mpc}$ ជាថេរហាប់ប៊ល)
- នេះបញ្ជាក់ថាលំហសកលលោកទាំងមូលកំពុងរីកធំធាត់គ្រប់ទិសទី ចាប់តាំងពីបន្ទុះធំ (Big Bang) កាលពី $13.8$ ពាន់លានឆ្នាំមុន។

## ៣. ឧទាហរណ៍ជាក់ស្តែង និងលំហាត់គំរូ (Progressive Examples)
**លំហាត់គំរូ**៖ កាឡាក់ស៊ីមួយស្ថិតនៅចម្ងាយ $d = 100\\text{ Mpc}$ (មេហ្គាប៉ាសិក) ពីផែនដី។ ដោយយកថេរហាប់ប៊ល $H_0 = 70\\text{ (km/s)/Mpc}$ និងល្បឿនពន្លឺ $c = 3.0 \\times 10^5\\text{ km/s}$៖
1. គណនាល្បឿនថយចេញ ($v$) នៃកាឡាក់ស៊ីនេះ។
2. គណនាតម្លៃ Redshift ($z$) នៃកាឡាក់ស៊ីនេះ។
- **ដំណោះស្រាយ**៖
  1. $v = H_0 \\cdot d = 70 \\times 100 = 7,000\\text{ km/s}$
  2. $z = \\frac{v}{c} = \\frac{7,000}{3.0 \\times 10^5} \\approx 0.0233$
  កាឡាក់ស៊ីនេះកំពុងថយចេញពីយើងក្នុងល្បឿន $7,000\\text{ គីឡូម៉ែត្រក្នុងមួយវិនាទី}$!

## ៤. កំហុសទូទៅដែលត្រូវជៀសវាង (Common Pitfalls)
- យល់ច្រឡំថាការរីកធំនៃសកលលោកគឺកាឡាក់ស៊ីធ្វើចលនាក្នុងលំហទទេ។ ការពិតគឺ **ផ្ទៃលំហអាកាសខ្លួនឯងកំពុងរីកធំ** រវាងកាឡាក់ស៊ី។
- ច្រឡំថាព្រះអាទិត្យអាចផ្ទុះជាស៊ុបពែរណូវ៉ា។ ព្រះអាទិត្យមានម៉ាសតូច ($1 M_\\odot$) មិនគ្រប់គ្រាន់ដើម្បីបង្កើតស៊ុបពែរណូវ៉ាទេ វានឹងបញ្ចប់ជីវិតជាផ្កាយតឿស (White Dwarf) ប៉ុណ្ណោះ។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Applications)
- **ប្រភពដើមនៃធាតុគីមីក្នុងរាងកាយយើង (Cosmic Origin of Elements)**៖ ជាតិដែកក្នុងគ្រាប់ឈាមក្រហម កាល់ស្យូមក្នុងឆ្អឹង និងមាសក្នុងគ្រឿងអលង្ការសុទ្ធសឹងតែកើតចេញពីបន្ទុះស៊ុបពែរណូវ៉ា និងការបុកគ្នានៃផ្កាយណឺត្រុងកាលពីរាប់ពាន់លានឆ្នាំមុន ("យើងជាកម្ទេចផ្កាយ - We are stardust")។
- កែវយឺតអវកាស James Webb (JWST) និង Hubble កំពុងសង្កេតមើលកាឡាក់ស៊ីដំបូងបំផុតដែលកកើតឡើងក្រោយបន្ទុះ Big Bang។`,
    body_en: `## 1. Learning Objectives
- Formulate hydrostatic equilibrium balancing inward gravitational collapse against outward thermal fusion radiation pressure.
- Contrast intermediate-mass stellar lifecycles (white dwarfs) with massive star supernovae nucleosynthesis.
- Derive galaxy recessional velocities and cosmic expansion using Hubble's law ($v = H_0 d$).

## 2. Core Content
- Hydrogen thermonuclear fusion via proton-proton chains and the CNO cycle governed by mass-energy equivalence ($E = \\Delta m \\cdot c^2$).
- Chandrasekhar mass limit ($1.44 M_\\odot$) for electron-degenerate white dwarfs versus core-collapse Type II supernovae producing neutron stars or stellar-mass black holes.
- Cosmological redshift ($z = v/c$) verifying Hubble's expansion rate ($v = H_0 d$) originating from the Big Bang $\\sim 13.8$ billion years ago.

## 3. Progressive Examples
- Galactic recession problem applying $H_0 = 70\\text{ (km/s)/Mpc}$ to calculate radial velocity and optical redshift.

## 4. Common Pitfalls
- Assuming galaxies travel through static space rather than spacetime metric expansion.
- Predicting a supernova fate for our Sun, which terminates as a white dwarf.

## 5. Real-World Applications
- Cosmic nucleosynthesis explaining terrestrial elements and biological molecules.
- Deep space exploration via the James Webb Space Telescope (JWST).`,
  },

  // ============================================================================
  // GRADE 11 MATHEMATICS EXPANDED MASTERY ROADMAP (MOEYS NATIONAL STANDARDS)
  // ============================================================================

  // Unit 1: Trigonometry Expanded
  {
    id: "les-g11-math-11",
    grade: 11,
    sort_order: 11,
    title_km: "រូបមន្តបម្លែងផលបូកទៅជាផលគុណ និងផលគុណទៅជាផលបូក",
    title_en: "Sum-to-Product & Product-to-Sum Trigonometric Identities",
    summary_km: "រូបមន្ត Simpson បម្លែង cos a + cos b, sin a + sin b និងការអនុវត្តសម្រួលកន្សោមត្រីកោណមាត្រ",
    summary_en: "Simpson's trigonometric transformation identities: converting sums to products and products to sums for algebraic simplification",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-11" },
    body_km: `## ១. រូបមន្តបម្លែងផលបូកទៅជាផលគុណ
- $\\cos p + \\cos q = 2\\cos\\frac{p+q}{2}\\cos\\frac{p-q}{2}$
- $\\cos p - \\cos q = -2\\sin\\frac{p+q}{2}\\sin\\frac{p-q}{2}$
- $\\sin p + \\sin q = 2\\sin\\frac{p+q}{2}\\cos\\frac{p-q}{2}$
- $\\sin p - \\sin q = 2\\sin\\frac{p-q}{2}\\cos\\frac{p+q}{2}$

## ២. រូបមន្តបម្លែងផលគុណទៅជាផលបូក
- $\\cos a \\cos b = \\frac{1}{2}[\\cos(a+b) + \\cos(a-b)]$
- $\\sin a \\sin b = -\\frac{1}{2}[\\cos(a+b) - \\cos(a-b)]$
- $\\sin a \\cos b = \\frac{1}{2}[\\sin(a+b) + \\sin(a-b)]$`,
    body_en: "## Simpson Trigonometric Transformations\nFormulas for converting trigonometric sums to products and products to sums, essential for solving trigonometric equations.",
  },

  {
    id: "les-g11-math-12",
    grade: 11,
    sort_order: 12,
    title_km: "សមីការលីនេអ៊ែរត្រីកោណមាត្រ a cos x + b sin x = c",
    title_en: "Linear Trigonometric Equations a cos x + b sin x = c",
    summary_km: "វិធីសាស្ត្រមុំជំនួយ ចែកអង្គទាំងពីរនឹង √(a² + b²) និងលក្ខខណ្ឌមានឫស a² + b² ≥ c²",
    summary_en: "Auxiliary angle method, dividing both sides by sqrt(a^2 + b^2), and solvability condition a^2 + b^2 >= c^2",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-12" },
    body_km: `## ១. ទម្រង់សមីការ
$$a\\cos x + b\\sin x = c \\quad (a^2 + b^2 \\neq 0)$$

## ២. លក្ខខណ្ឌមានឫស
សមីការមានឫសលុះត្រាតែ $a^2 + b^2 \\ge c^2$។

## ៣. វិធីសាស្ត្រដោះស្រាយ
ចែកអង្គទាំងពីរនឹង $\\sqrt{a^2 + b^2}$៖
$$\\frac{a}{\\sqrt{a^2+b^2}}\\cos x + \\frac{b}{\\sqrt{a^2+b^2}}\\sin x = \\frac{c}{\\sqrt{a^2+b^2}}$$
តាង $\\cos\\varphi = \\frac{a}{\\sqrt{a^2+b^2}}$ និង $\\sin\\varphi = \\frac{b}{\\sqrt{a^2+b^2}}$៖
$$\\cos(x - \\varphi) = \\frac{c}{\\sqrt{a^2+b^2}}$$`,
    body_en: "## Auxiliary Angle Method\nSolve a cos x + b sin x = c by dividing by sqrt(a^2+b^2) and reducing to a simple cosine equation.",
  },

  {
    id: "les-g11-math-13",
    grade: 11,
    sort_order: 13,
    title_km: "វិសមីការត្រីកោណមាត្រលើរង្វង់ត្រីកោណមាត្រ",
    title_en: "Trigonometric Inequalities on the Unit Circle",
    summary_km: "ការដោះស្រាយ sin x > a, cos x ≤ a តាមរយៈធ្នូរង្វង់ត្រីកោណមាត្រ និងកំណត់ចន្លោះចម្លើយ",
    summary_en: "Solving basic and compound trigonometric inequalities using circular arc projections on the unit circle",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-13" },
    body_km: `## ១. វិសមីការ $\\sin x > a$
- បើ $a > 1$ ៖ វិសមីការគ្មានចម្លើយ
- បើ $a < -1$ ៖ ផ្ទៀងផ្ទាត់គ្រប់ $x \\in \\mathbb{R}$
- បើ $-1 \\le a \\le 1$ ៖ គូសបន្ទាត់ដេក $y = a$ កាត់រង្វង់ត្រីកោណមាត្រ រួចយកធ្នូដែលនៅខាងលើបន្ទាត់នេះ។

## ២. វិសមីការ $\\cos x > a$
- គូសបន្ទាត់ឈរ $x = a$ កាត់រង្វង់ត្រីកោណមាត្រ រួចយកធ្នូដែលនៅខាងស្តាំបន្ទាត់នេះ។`,
    body_en: "## Circular Arc Inequalities\nDetermine solution sets for sin x > a and cos x > a using vertical and horizontal cutoff lines on the unit trigonometric circle.",
  },

  {
    id: "les-g11-math-14",
    grade: 11,
    sort_order: 14,
    title_km: "អនុគមន៍ខួប និងការអនុវត្តរលកស៊ីនុស",
    title_en: "Periodic Trigonometric Functions & Real-world Sine Waves",
    summary_km: "ខួប T = 2π/|ω| អំព្លីទុត A ដំណាក់ផាស និងការគំរូនីយកម្មរលកសំឡេង ចរន្តអគ្គិសនីឆ្លាស់",
    summary_en: "Period T = 2pi/|omega|, amplitude A, phase shift, and mathematical modeling of sound waves and AC alternating current",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-14" },
    body_km: `## ១. អនុគមន៍ស៊ីនុសទូទៅ
$$y = A\\sin(\\omega x + \\varphi) + D$$
- **អំព្លីទុត (Amplitude) ៖** $|A|$
- **ខួប (Period) ៖** $T = \\frac{2\\pi}{|\\omega|}$
- **ប្រេកង់ (Frequency) ៖** $f = \\frac{1}{T} = \\frac{|\\omega|}{2\\pi}$
- **ផាសដើម (Phase angle) ៖** $\\varphi$`,
    body_en: "## Sinusoidal Wave Modeling\nParameters of harmonic sinusoidal functions: Amplitude A, angular frequency omega, period T, and phase angle phi.",
  },

  // Unit 2: Sequences Expanded
  {
    id: "les-g11-math-15",
    grade: 11,
    sort_order: 15,
    title_km: "ស្វ៊ីតនព្វន្ត ៖ ផលសងរួម d និងតួទូទៅ un",
    title_en: "Arithmetic Progressions: Common Difference d & General Term un",
    summary_km: "និយមន័យ un+1 = un + d រូបមន្ត un = u1 + (n - 1)d និងការកំណត់ស្វ៊ីតពីតួពីរផ្សេងគ្នា",
    summary_en: "Arithmetic recurrence relation un+1 = un + d, general nth term formula un = u1 + (n - 1)d, and determining terms",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-15" },
    body_km: `## ១. និយមន័យស្វ៊ីតនព្វន្ត
ស្វ៊ីត $(u_n)$ ជាស្វ៊ីតនព្វន្ត លុះត្រាតែគ្រប់ $n \\ge 1$ ៖
$$u_{n+1} - u_n = d \\quad (d = \\text{ចំនួនថេរ ហៅថាផលសងរួម})$$

## ២. រូបមន្តតួទូទៅ
$$u_n = u_1 + (n - 1)d$$
បើគេស្គាល់តួទី $p$ ៖
$$u_n = u_p + (n - p)d$$

## ៣. លក្ខណៈសម្បត្តិ ៣ តួជាប់គ្នា
បើ $a, b, c$ ជាបីតួជាប់គ្នានៃស្វ៊ីតនព្វន្ត នោះ៖
$$a + c = 2b \\iff b = \\frac{a + c}{2}$$`,
    body_en: "## Arithmetic Progressions\nGeneral term un = u1 + (n - 1)d and arithmetic mean property: three consecutive terms satisfy a + c = 2b.",
  },

  {
    id: "les-g11-math-16",
    grade: 11,
    sort_order: 16,
    title_km: "ស្វ៊ីតធរណីមាត្រ ៖ ផលធៀបរួម q និងតួទូទៅ un",
    title_en: "Geometric Progressions: Common Ratio q & General Term un",
    summary_km: "និយមន័យ un+1 = un × q រូបមន្ត un = u1 × q^(n-1) និងលក្ខណៈ ៣ តួជាប់គ្នា b² = ac",
    summary_en: "Geometric recurrence un+1 = un * q, general term un = u1 * q^(n-1), and geometric mean property b^2 = ac",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-16" },
    body_km: `## ១. និយមន័យស្វ៊ីតធរណីមាត្រ
ស្វ៊ីត $(u_n)$ ជាស្វ៊ីតធរណីមាត្រ លុះត្រាតែគ្រប់ $n \\ge 1$ ៖
$$\\frac{u_{n+1}}{u_n} = q \\quad (q = \\text{ចំនួនថេរ ហៅថាផលធៀបរួម})$$

## ២. រូបមន្តតួទូទៅ
$$u_n = u_1 \\cdot q^{n-1}$$
បើគេស្គាល់តួទី $p$ ៖
$$u_n = u_p \\cdot q^{n-p}$$

## ៣. លក្ខណៈសម្បត្តិ ៣ តួជាប់គ្នា
បើ $a, b, c$ ជាបីតួជាប់គ្នានៃស្វ៊ីតធរណីមាត្រ នោះ៖
$$b^2 = ac \\iff b = \\pm\\sqrt{ac}$$`,
    body_en: "## Geometric Progressions\nGeneral nth term formula un = u1 * q^(n-1) and geometric mean property b^2 = ac.",
  },

  {
    id: "les-g11-math-17",
    grade: 11,
    sort_order: 17,
    title_km: "ផលបូកអនន្តនៃស្វ៊ីតធរណីមាត្រចុះអនន្ត |q| < 1",
    title_en: "Infinite Geometric Series Sum (|q| < 1)",
    summary_km: "លក្ខខណ្ឌរួមចូល |q| < 1 រូបមន្ត S = u1 / (1 - q) និងការបម្លែងចំនួនទសភាគខួបទៅជាប្រភាគ",
    summary_en: "Convergence condition |q| < 1, sum of infinite geometric series S = u1 / (1 - q), and converting repeating decimals to fractions",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-17" },
    body_km: `## ១. ផលបូកអនន្តនៃស្វ៊ីតធរណីមាត្រ
នៅពេល $n \\to +\\infty$ និង $|q| < 1$ នោះ $q^n \\to 0$៖
$$S = \\lim_{n\\to +\\infty} S_n = \\lim_{n\\to +\\infty} u_1\\frac{1 - q^n}{1 - q} = \\frac{u_1}{1 - q}$$

## ២. ការអនុវត្ត ៖ សរសេរចំនួនទសភាគខួបជាប្រភាគ
ឧទាហរណ៍ ៖ $0.333\\dots = 0.3 + 0.03 + 0.003 + \\dots$
- $u_1 = 0.3 = \\frac{3}{10}$
- $q = 0.1 = \\frac{1}{10} < 1$
$$S = \\frac{0.3}{1 - 0.1} = \\frac{0.3}{0.9} = \\frac{1}{3}$$`,
    body_en: "## Infinite Geometric Series\nWhen |q| < 1, the infinite geometric series converges to S = u1 / (1 - q). Applied to recurring decimal conversions.",
  },

  {
    id: "les-g11-math-18",
    grade: 11,
    sort_order: 18,
    title_km: "វិចារអនុមានរួមគណិតវិទ្យា (Mathematical Induction)",
    title_en: "Proof by Mathematical Induction",
    summary_km: "គោលការណ៍ ៣ ជំហាន ៖ ផ្ទៀងផ្ទាត់មូលដ្ឋាន n=1 សន្មតពិតចំពោះ n=k និងស្រាយបញ្ជាក់ចំពោះ n=k+1",
    summary_en: "Three-step principle of mathematical induction: base case n=1, inductive hypothesis n=k, and inductive step n=k+1",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-18" },
    body_km: `## ១. គោលការណ៍វិចារអនុមានរួមគណិតវិទ្យា
ដើម្បីស្រាយបញ្ជាក់ថាសំណើ $P(n)$ ពិតចំពោះគ្រប់ចំនួនគត់ធម្មជាតិ $n \\ge n_0$ ៖
1. **ជំហានទី ១ (មូលដ្ឋាន) ៖** បង្ហាញថា $P(n_0)$ ពិត។
2. **ជំហានទី ២ (សម្មតិកម្ម) ៖** សន្មតថា $P(k)$ ពិតចំពោះចំនួនគត់ $k \\ge n_0$។
3. **ជំហានទី ៣ (ការសន្និដ្ឋាន) ៖** បង្ហាញថា $P(k+1)$ ក៏ពិតដែរ។
ដូចនេះ $P(n)$ ពិតចំពោះគ្រប់ $n \\ge n_0$។`,
    body_en: "## Mathematical Induction\nRigorous proof technique verifying mathematical propositions for all integers n >= n0 in three formal steps.",
  },

  // Unit 3: Limits & Derivatives Expanded
  {
    id: "les-g11-math-19",
    grade: 11,
    sort_order: 19,
    title_km: "លីមីតរាងមិនកំណត់ 0/0 និង ∞/∞ ក្នុងថ្នាក់ទី ១១",
    title_en: "Indeterminate Limits 0/0 & Infinity/Infinity in Grade 11",
    summary_km: "វិធីសាស្ត្របំបែកជាកត្តា (x - a) គុណកន្សោមកំប្លេ និងការដាក់តួមានស្វ័យគុណធំបំផុតជាកត្តារួម",
    summary_en: "Techniques for 0/0 and inf/inf limits: polynomial factoring, radical conjugates, and highest-degree factorization",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-19" },
    body_km: `## ១. រាងមិនកំណត់ $\\left[\\frac{0}{0}\\right]$
- **កន្សោមពហុធា ៖** បំបែកភាគយក និងភាគបែងជាកត្តា $(x - a)$ រួចសម្រួលចោល។
- **កន្សោមមានរ៉ាឌីកាល់ ៖** គុណភាគយក និងភាគបែងនឹងកន្សោមកំប្លេ $(\\sqrt{A} + B)$ រួចសម្រួលកត្តាដែលធ្វើឱ្យស្មើ 0។

## ២. រាងមិនកំណត់ $\\left[\\frac{\\infty}{\\infty}\\right]$
- ទាញតួដែលមានស្វ័យគុណធំបំផុតនៅភាគយក និងភាគបែងជាកត្តា រួចប្រើលក្ខណៈ $\\lim_{x\\to\\infty} \\frac{1}{x^n} = 0$។`,
    body_en: "## Indeterminate Limits Techniques\nFactoring, rationalizing conjugates, and highest-power asymptotic dominance for solving Grade 11 limits.",
  },

  {
    id: "les-g11-math-20",
    grade: 11,
    sort_order: 20,
    title_km: "សមីការបន្ទាត់ប៉ះក្រាបតំណាងអនុគមន៍",
    title_en: "Equations of Tangent Lines to Function Curves",
    summary_km: "រូបមន្តបន្ទាត់ប៉ះ (T): y = f'(x0)(x - x0) + f(x0) មេគុណប្រាប់ទិសបន្ទាត់ប៉ះ k = f'(x0) និងចំណុចប៉ះ",
    summary_en: "Tangent line formula (T): y = f'(x0)(x - x0) + f(x0), slope of tangent k = f'(x0), and contact point coordinates",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-20" },
    body_km: `## ១. រូបមន្តសមីការបន្ទាត់ប៉ះ
សមីការបន្ទាត់ប៉ះ $(T)$ ទៅនឹងក្រាប $(C)$ នៃអនុគមន៍ $y = f(x)$ ត្រង់ចំណុច $M_0(x_0, y_0)$ គឺ៖
$$(T) : y = f'(x_0)(x - x_0) + y_0 \\quad (\\text{ដោយ } y_0 = f(x_0))$$

- **មេគុណប្រាប់ទិសនៃបន្ទាត់ប៉ះ ៖** $k = f'(x_0)$
- បើ $f'(x_0) = 0$ ៖ បន្ទាត់ប៉ះជា **បន្ទាត់ដេក** $y = y_0$ (ត្រង់ចំណុចបរមា)។`,
    body_en: "## Tangent Line Equations\nFormula (T): y = f'(x0)(x - x0) + f(x0). Geometric interpretation of derivative as slope of tangent.",
  },

  {
    id: "les-g11-math-21",
    grade: 11,
    sort_order: 21,
    title_km: "ទិសដៅអថេរភាព និងចំណុចបរមាធៀបនៃអនុគមន៍",
    title_en: "Monotonicity & Local Extrema of Functions",
    summary_km: "សញ្ញានៃ f'(x) អនុគមន៍ឡើង (f' > 0) អនុគមន៍ចុះ (f' < 0) និងលក្ខខណ្ឌមានតម្លៃអតិបរមា/អប្បបរមាធៀប",
    summary_en: "Sign of f'(x), increasing intervals (f' > 0), decreasing intervals (f' < 0), and local extrema criteria",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-21" },
    body_km: `## ១. ទិសដៅអថេរភាព
- បើ $f'(x) > 0$ លើចន្លោះ $I$ នោះ $f$ ជា **អនុគមន៍កើន** លើ $I$។
- បើ $f'(x) < 0$ លើចន្លោះ $I$ នោះ $f$ ជា **អនុគមន៍ចុះ** លើ $I$។
- បើ $f'(x) = 0$ លើចន្លោះ $I$ នោះ $f$ ជា **អនុគមន៍ថេរ** លើ $I$។

## ២. ចំណុចបរមាធៀប
បើ $f'(x_0) = 0$ ហើយ $f'(x)$ ប្តូរសញ្ញាកាត់តាម $x_0$ ៖
- ពី $(+)$ ទៅ $(-)$ ៖ $f(x_0)$ ជា **តម្លៃអតិបរមាធៀប**
- ពី $(-)$ ទៅ $(+)$ ៖ $f(x_0)$ ជា **តម្លៃអប្បបរមាធៀប**`,
    body_en: "## Function Monotonicity & Extrema\nFirst derivative test for increasing/decreasing intervals and classifying local maxima and minima.",
  },

  // Unit 4: Spatial Geometry Expanded
  {
    id: "les-g11-math-22",
    grade: 11,
    sort_order: 22,
    title_km: "ភាពស្របគ្នាក្នុងលំហ ៖ បន្ទាត់ និងប្លង់ស្របគ្នា",
    title_en: "Parallelism in 3D Space: Parallel Lines & Planes",
    summary_km: "បន្ទាត់ពីរស្របគ្នា បន្ទាត់ស្របនឹងប្លង់ ប្លង់ពីរស្របគ្នា និងទ្រឹស្តីបទដំបូលផ្ទះ (Roof Theorem)",
    summary_en: "Parallel spatial lines, line parallel to plane criteria, parallel planes, and the roof intersection theorem",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-22" },
    body_km: `## ១. បន្ទាត់ស្របនឹងប្លង់
បន្ទាត់ $(d)$ ស្របនឹងប្លង់ $(P)$ លុះត្រាតែ $(d)$ មិនស្ថិតក្នុង $(P)$ ហើយ $(d)$ ស្របនឹងបន្ទាត់ $(d')$ ណាមួយក្នុង $(P)$។

## ២. ប្លង់ពីរស្របគ្នា
ប្លង់ $(P)$ ស្របនឹងប្លង់ $(Q)$ លុះត្រាតែ $(P)$ មានផ្ទុកបន្ទាត់កាត់គ្នាពីរដែលស្របនឹងប្លង់ $(Q)$។
- បើប្លង់ទីបី $(R)$ កាត់ប្លង់ស្របគ្នាពីរ $(P)$ និង $(Q)$ នោះបន្ទាត់ប្រសព្វទាំងពីរស្របគ្នាជានិច្ច។`,
    body_en: "## Spatial Parallelism\nTheorems governing parallel lines, lines parallel to planes, and parallel plane configurations in solid geometry.",
  },

  {
    id: "les-g11-math-23",
    grade: 11,
    sort_order: 23,
    title_km: "ចម្ងាយក្នុងលំហ ៖ ពីចំណុចទៅបន្ទាត់ និងពីចំណុចទៅប្លង់",
    title_en: "Distances in 3D Space: Point to Line & Point to Plane",
    summary_km: "ចំណោលកែងលើប្លង់ ចម្ងាយខ្លីបំផុត និងការគណនាប្រវែងចំណោលកែងតាមទ្រឹស្តីបទពីតាករ",
    summary_en: "Orthogonal projection on planes, shortest spatial distance, and computing projection lengths via Pythagorean theorem",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-23" },
    body_km: `## ១. ចម្ងាយពីចំណុច $A$ ទៅប្លង់ $(P)$
តាង $H$ ជាចំណោលកែងនៃ $A$ លើប្លង់ $(P)$ ($AH \\perp (P)$ ត្រង់ $H$)៖
$$d(A, (P)) = AH$$
ចម្ងាយ $AH$ ជាចម្ងាយខ្លីបំផុតពីចំណុច $A$ ទៅកាន់ចំណុចទាំងឡាយនៃប្លង់ $(P)$។

## ២. ចម្ងាយរវាងបន្ទាត់ស្របពីរ និងប្លង់ស្របពីរ
ចម្ងាយរវាងប្លង់ស្របគ្នាពីរ $(P)$ និង $(Q)$ ស្មើនឹងចម្ងាយពីចំណុចណាមួយនៃ $(P)$ ទៅកាន់ $(Q)$។`,
    body_en: "## Spatial Distances\nDefinition and calculation of orthogonal projections and minimal Euclidean distance from points to planes.",
  },

  {
    id: "les-g11-math-24",
    grade: 11,
    sort_order: 24,
    title_km: "មាឌ និងផ្ទៃក្រឡានៃសូលីតក្នុងលំហ (ព្រីស ពីរ៉ាមីត កោន)",
    title_en: "Volumes & Surface Areas of Polyhedra (Prisms, Pyramids, Cones)",
    summary_km: "រូបមន្តមាឌ V = B × h (ព្រីស), V = 1/3 B × h (ពីរ៉ាមីត និងកោន) និងផ្ទៃក្រឡាខាង",
    summary_en: "Volume formulas V = B * h (prisms/cylinders), V = 1/3 B * h (pyramids/cones), and lateral surface areas",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-24" },
    body_km: `## ១. ព្រីសត្រង់ និងស៊ីឡាំង
- **មាឌ ៖** $V = B \\times h$ ($B$ = ក្រឡាផ្ទៃបាត, $h$ = កម្ពស់)
- **ផ្ទៃក្រឡាខាង ៖** $S_{\\text{lat}} = p \\times h$ ($p$ = បរិមាត្របាត)

## ២. ពីរ៉ាមីត និងកោន
- **មាឌ ៖** $V = \\frac{1}{3} B \\times h$
- **ផ្ទៃក្រឡាខាងកោន ៖** $S_{\\text{lat}} = \\pi r g$ ($g$ = អាប៉ូតែម $\\sqrt{r^2 + h^2}$)`,
    body_en: "## Solid Geometry Formulas\nVolume and surface area computations for standard polyhedra: prisms, cylinders, pyramids, and circular cones.",
  },

  // Unit 5: Combinatorics & Probability Expanded
  {
    id: "les-g11-math-25",
    grade: 11,
    sort_order: 25,
    title_km: "គោលការណ៍បូក និងគោលការណ៍គុណនៃការរាប់",
    title_en: "Fundamental Counting Principles: Addition & Multiplication",
    summary_km: "គោលការណ៍បូក (ករណីដាច់ដោយឡែក) និងគោលការណ៍គុណ (ដំណាក់កាលបន្តបន្ទាប់ m × n)",
    summary_en: "Rule of sum for mutually exclusive choices and rule of product for sequential multi-stage decision procedures",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-25" },
    body_km: `## ១. គោលការណ៍បូក (Rule of Sum)
បើកិច្ចការមួយអាចសម្រេចបានតាមវិធី $A$ ចំនួន $m$ របៀប ឬតាមវិធី $B$ ចំនួន $n$ របៀប ដោយវិធីទាំងពីរមិនអាចធ្វើព្រមគ្នាបានទេ នោះចំនួនរបៀបសរុបគឺ៖
$$N = m + n$$

## ២. គោលការណ៍គុណ (Rule of Product)
បើកិច្ចការមួយត្រូវឆ្លងកាត់ពីរដំណាក់កាល ៖ ដំណាក់កាលទី១ មាន $m$ ជម្រើស ហើយចំពោះជម្រើសនីមួយៗ ដំណាក់កាលទី២ មាន $n$ ជម្រើស នោះចំនួនជម្រើសសរុបគឺ៖
$$N = m \\times n$$`,
    body_en: "## Counting Foundations\nFundamental sum rule for disjoint alternative sets and product rule for multi-stage independent events.",
  },

  {
    id: "les-g11-math-26",
    grade: 11,
    sort_order: 26,
    title_km: "ចម្លាស់ Pn = n! និងការរៀប Ank",
    title_en: "Permutations Pn = n! & Arrangements Ank",
    summary_km: "កត្តាតាម n! ចម្លាស់នៃ n ធាតុ និងការរៀប k ធាតុចេញពី n ធាតុ Ank = n! / (n - k)!",
    summary_en: "Factorial n!, permutations of n distinct elements Pn = n!, and arrangements Ank = n! / (n - k)!",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-26" },
    body_km: `## ១. កត្តាតាម (Factorial)
$$n! = n \\times (n - 1) \\times (n - 2) \\times \\dots \\times 2 \\times 1 \\quad (0! = 1)$$

## ២. ចម្លាស់ (Permutations)
ចម្លាស់នៃ $n$ ធាតុខុសៗគ្នា គិតលំដាប់លំដោយ៖
$$P_n = n!$$

## ៣. ការរៀប (Arrangements)
ការជ្រើសរើស $k$ ធាតុចេញពី $n$ ធាតុខុសៗគ្នា ដោយ **គិតលំដាប់លំដោយ** ($0 \\le k \\le n$)៖
$$A_n^k = \\frac{n!}{(n - k)!} = n(n - 1)(n - 2)\\dots(n - k + 1)$$`,
    body_en: "## Permutations & Arrangements\nFormulas for ordered arrangements Ank and full permutations Pn = n!.",
  },

  {
    id: "les-g11-math-27",
    grade: 11,
    sort_order: 27,
    title_km: "បន្សំ Cnk និងត្រីកោណប៉ាស្កាល់",
    title_en: "Combinations Cnk & Pascal's Triangle",
    summary_km: "រូបមន្តបន្សំ Cnk = n! / [k!(n - k)!] លក្ខណៈ Cnk = Cnn-k និងរូបមន្តត្រីកោណប៉ាស្កាល់",
    summary_en: "Combination formula Cnk = n! / (k!(n - k)!), symmetry identity Cnk = Cnn-k, and Pascal's addition triangle",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-27" },
    body_km: `## ១. រូបមន្តបន្សំ (Combinations)
ការជ្រើសរើស $k$ ធាតុចេញពី $n$ ធាតុខុសៗគ្នា ដោយ **មិនគិតលំដាប់លំដោយ** ៖
$$C_n^k = \\binom{n}{k} = \\frac{n!}{k!(n - k)!}$$

## ២. លក្ខណៈសម្បត្តិសំខាន់ៗ
1. $C_n^0 = C_n^n = 1$
2. $C_n^k = C_n^{n - k}$ (លក្ខណៈឆ្លុះ)
3. $C_n^k + C_n^{k + 1} = C_{n + 1}^{k + 1}$ (រូបមន្តប៉ាស្កាល់)`,
    body_en: "## Combinations & Pascal Identity\nUnordered selection count Cnk and Pascal triangle recurrence relation Cnk + Cnk+1 = Cn+1k+1.",
  },

  {
    id: "les-g11-math-28",
    grade: 11,
    sort_order: 28,
    title_km: "ប្រូបាបនៃព្រឹត្តិការណ៍ផ្ទុយ និងព្រឹត្តិការណ៍មិនចុះសម្រុង",
    title_en: "Probabilities of Complementary & Disjoint Events",
    summary_km: "រូបមន្ត P(Ā) = 1 - P(A) ផលបូកប្រូបាប P(A ∪ B) = P(A) + P(B) និងលក្ខខណ្ឌឯករាជ្យ",
    summary_en: "Complementary event probability P(A_bar) = 1 - P(A), addition rule for disjoint events, and independent probability",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-28" },
    body_km: `## ១. ព្រឹត្តិការណ៍ផ្ទុយ (Complementary Event)
តាង $\\bar{A}$ ជាព្រឹត្តិការណ៍ផ្ទុយនៃ $A$ ៖
$$P(\\bar{A}) = 1 - P(A)$$
- ប្រើប្រាស់ញឹកញាប់ពេលឃើញពាក្យ៖ «យ៉ាងហោចណាស់មួយ» ព្រោះ $P(\\text{យ៉ាងហោច១}) = 1 - P(\\text{គ្មានសោះ})$។

## ២. ព្រឹត្តិការណ៍មិនចុះសម្រុង (Disjoint Events)
បើ $A \\cap B = \\emptyset$ ៖
$$P(A \\cup B) = P(A) + P(B)$$

បើ $A$ និង $B$ ជាព្រឹត្តិការណ៍ទូទៅ ៖
$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$`,
    body_en: "## Probability Rules\nComplementary event trick P(at least one) = 1 - P(none), and general addition rule P(A U B) = P(A) + P(B) - P(A ∩ B).",
  },

  {
    id: "les-g11-math-29",
    objectiveId: "G11-MATH-C2-L1",
    grade: 11,
    sort_order: 29,
    title_km: "អនុគមន៍អិចស្ប៉ូណង់ស្យែល",
    title_en: "Exponential Functions",
    summary_km: "និយមន័យអនុគមន៍ y = a^x (a > 0, a ≠ 1) លក្ខណៈក្រាប សមីការ និងវិសមីការអិចស្ប៉ូណង់ស្យែល",
    summary_en: "Exponential function y = a^x (a > 0, a ≠ 1), graph behavior, and exponential equations and inequalities",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-29" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះវិធានស្វ័យគុណ $a^m \\cdot a^n = a^{m+n}$ និង $(a^m)^n = a^{mn}$។
- **គោលបំណង៖** ស្គាល់អនុគមន៍ $f(x) = a^x$ ($a > 0, a \\ne 1$) និងដោះស្រាយសមីការ-វិសមីការអិចស្ប៉ូណង់ស្យែល។

## ១. និយមន័យ និងអថេរភាព
- **ដែនកំណត់៖** $\\mathbb{R} = (-\\infty, +\\infty)$ | **សំណុំតម្លៃ៖** $(0, +\\infty)$ ($a^x > 0$ ជានិច្ច!)
- **បើ $a > 1$៖** អនុគមន៍ **កើនដាច់ខាត** ($a^u = a^v \\iff u = v$, $a^u > a^v \\iff u > v$)
- **បើ $0 < a < 1$៖** អនុគមន៍ **ចុះដាច់ខាត** ($a^u > a^v \\iff u < v$ — ត្រឡប់សញ្ញា!)

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **សមីការ៖** $2^{x+1} = 16 = 2^4 \\implies x + 1 = 4 \\implies x = 3$។
- **វិសមីការ៖** $(0.5)^{x} > (0.5)^{3} \\implies x < 3$ (ព្រោះគោល $0 < 0.5 < 1$ ត្រូវត្រឡប់សញ្ញា)។

## ៣. សង្ខេបមេរៀន
- $a^x > 0$ ជានិច្ច; ពេលដោះស្រាយវិសមីការត្រូវមើលគោល $a > 1$ ឬ $0 < a < 1$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 2 ៖ 1. អនុគមន៍អិចស្ប៉ូណង់ស្យែល (ទំព័រ 36–45)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Exponent laws ($a^m \\cdot a^n = a^{m+n}$, $(a^m)^n = a^{mn}$).
- **Objectives:** Analyze $f(x) = a^x$ ($a > 0, a \\ne 1$) and solve exponential equations and inequalities.

## 1. Properties & Monotonicity
- Domain: $\\mathbb{R}$; Range: $(0, +\\infty)$ ($a^x > 0$ always).
- If $a > 1$: strictly **increasing** ($a^u > a^v \\iff u > v$).
- If $0 < a < 1$: strictly **decreasing** ($a^u > a^v \\iff u < v$).

## 2. Worked Examples (ScienceKH Original)
- **Equation:** $2^{x+1} = 16 = 2^4 \\implies x = 3$.
- **Inequality:** $(0.5)^x > (0.5)^3 \\implies x < 3$ (base $0.5 < 1$ reverses the sign).

## 3. Lesson Summary
- Always check whether base $a > 1$ or $0 < a < 1$ before dropping the base in an inequality.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 2, Section 1 (pp. 36–45).`,
  },

  {
    id: "les-g11-math-30",
    objectiveId: "G11-MATH-C2-L2",
    grade: 11,
    sort_order: 30,
    title_km: "អនុគមន៍លោការីត",
    title_en: "Logarithmic Functions",
    summary_km: "និយមន័យ y = log_a(x) លក្ខណៈលោការីតផលគុណ-ផលចែក-ស្វ័យគុណ សមីការ និងវិសមីការលោការីត",
    summary_en: "Logarithm definition y = log_a(x), product/quotient/power rules, change of base, and logarithmic equations",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-30" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះអនុគមន៍អិចស្ប៉ូណង់ស្យែល (មេរៀនទី ២៩)។
- **គោលបំណង៖** បំប្លែងរវាង $\\log_a x = y \\iff x = a^y$ អនុវត្តលក្ខណៈលោការីត និងដោះស្រាយសមីការ។

## ១. និយមន័យ និងរូបមន្តសំខាន់ៗ ($a > 0, a \\ne 1, x > 0$)
- $\\log_a x = y \\iff x = a^y$ (លក្ខខណ្ឌកំណត់៖ $x > 0$!)
- $\\log_a(xy) = \\log_a x + \\log_a y$ | $\\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y$
- $\\log_a(x^k) = k \\log_a x$ | **ប្តូរគោល៖** $\\log_a b = \\frac{\\ln b}{\\ln a}$

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **គណនា៖** $\\log_2 8 + \\log_2 4 = 3 + 2 = 5$ (ឬ $\\log_2(32) = 5$)។
- **សមីការ៖** $\\log_3(2x - 1) = 2$ (លក្ខខណ្ឌ $x > \\frac{1}{2}$) $\\implies 2x - 1 = 3^2 = 9 \\implies x = 5$។

## ៣. សង្ខេបមេរៀន
- កុំភ្លេចរក **លក្ខខណ្ឌកំណត់ (អង្គុយក្នុង $\\log$ ត្រូវ $> 0$)** មុនដោះស្រាយសមីការលោការីត!

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 2 ៖ 2. អនុគមន៍លោការីត (ទំព័រ 46–56)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Exponential functions (Lesson 29).
- **Objectives:** Convert between exponential and logarithmic forms, apply log laws, and solve log equations with domain checks.

## 1. Core Logarithm Rules ($a > 0, a \\ne 1, x, y > 0$)
- $\\log_a x = y \\iff x = a^y$
- $\\log_a(xy) = \\log_a x + \\log_a y$, $\\log_a(x/y) = \\log_a x - \\log_a y$, $\\log_a(x^k) = k\\log_a x$

## 2. Worked Examples (ScienceKH Original)
- $\\log_2 8 + \\log_2 4 = 3 + 2 = 5$.
- Solve $\\log_3(2x - 1) = 2$: domain $x > \\frac{1}{2}$, then $2x - 1 = 9 \\implies x = 5$.

## 3. Lesson Summary
- Always enforce the domain condition ($\\text{argument} > 0$) when solving log equations.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 2, Section 2 (pp. 46–56).`,
  },

  {
    id: "les-g11-math-31",
    objectiveId: "G11-MATH-C4-L1",
    grade: 11,
    sort_order: 31,
    title_km: "បំលែងលីនេអ៊ែរក្នុងប្លង់",
    title_en: "Linear Transformations in the Plane",
    summary_km: "និយមន័យបំលែងលីនេអ៊ែរ ម៉ាទ្រីស 2×2 ការបង្វិល ឆ្លុះ ពង្រីក និងរូបភាពចំណុច",
    summary_en: "Linear transformations in R², 2×2 transformation matrices, rotations, reflections, scaling, and image points",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-31" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះវ៉ិចទ័រក្នុងប្លង់ និងម៉ាទ្រីស $2 \\times 2$។
- **គោលបំណង៖** កំណត់បំលែងលីនេអ៊ែរ $T(\\vec{u} + \\vec{v}) = T(\\vec{u}) + T(\\vec{v})$ និងគណនារូបភាពតាមម៉ាទ្រីស។

## ១. និយមន័យ និងទម្រង់ម៉ាទ្រីស
បំលែង $T : \\mathbb{R}^2 \\to \\mathbb{R}^2$ ជាបំលែងលីនេអ៊ែរលុះត្រាតែ៖
1. $T(\\vec{u} + \\vec{v}) = T(\\vec{u}) + T(\\vec{v})$ និង $T(k\\vec{u}) = kT(\\vec{u})$
2. តាងដោយម៉ាទ្រីស $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$៖ $\\begin{pmatrix} x' \\\\ y' \\end{pmatrix} = \\begin{pmatrix} ax + by \\\\ cx + dy \\end{pmatrix}$។

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **បង្វិលមុំ $90^\\circ$ ជុំវិញគល់ $O$៖** $R_{90^\\circ} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$។ រូបភាពនៃ $M(3, 2)$ គឺ $M'(-2, 3)$។

## ៣. សង្ខេបមេរៀន
- បំលែងលីនេអ៊ែររក្សាគល់កូអរដោនេ $T(0,0) = (0,0)$ ជានិច្ច។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 4 ៖ បំលែងលីនេអ៊ែរ (ទំព័រ 73–102)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Plane vectors and $2 \\times 2$ matrix multiplication.
- **Objectives:** Verify linearity properties and compute image coordinates using $2 \\times 2$ transformation matrices.

## 1. Matrix Representation
$T$ is linear iff $T(\\vec{u}+\\vec{v}) = T(\\vec{u}) + T(\\vec{v})$ and $T(k\\vec{u}) = kT(\\vec{u})$, represented by $x' = ax + by, \\; y' = cx + dy$.

## 2. Worked Example (ScienceKH Original)
A $90^\\circ$ counter-clockwise rotation matrix $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ maps $M(3, 2)$ to $M'(-2, 3)$.

## 3. Lesson Summary
- Every linear transformation fixes the origin: $T(0, 0) = (0, 0)$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 4 (pp. 73–102).`,
  },

  {
    id: "les-g11-math-32",
    objectiveId: "G11-MATH-C7-L1",
    grade: 11,
    sort_order: 32,
    title_km: "ចំនួនកុំផ្លិចទម្រង់ពីជគណិត",
    title_en: "Complex Numbers in Algebraic Form",
    summary_km: "ឯកតានិម្មិត i² = -1 ផ្នែកពិត ផ្នែកនិម្មិត កុំផ្លិចឆ្លាស់ និងប្រមាណវិធី + - × ÷",
    summary_en: "Imaginary unit i² = -1, real and imaginary parts, complex conjugates, and algebraic operations",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-32" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះពហុធា និងសមីការដឺក្រេទី ២។
- **គោលបំណង៖** អនុវត្ត $i^2 = -1$, កុំផ្លិចឆ្លាស់ $\\bar{z}$ និងប្រមាណវិធីបូក ដក គុណ ចែកចំនួនកុំផ្លិច។

## ១. និយមន័យ និងប្រមាណវិធី
- **ទម្រង់ពីជគណិត៖** $z = a + bi$ ($a, b \\in \\mathbb{R}$, $i^2 = -1$)។ $a = \\text{Re}(z)$, $b = \\text{Im}(z)$។
- **កុំផ្លិចឆ្លាស់៖** $\\bar{z} = a - bi$ ហើយ $z \\cdot \\bar{z} = a^2 + b^2$។
- **ចែកចំនួនកុំផ្លិច៖** គុណភាគយក និងភាគបែងនឹងកុំផ្លិចឆ្លាស់នៃភាគបែង!

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **គុណ៖** $(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i$។
- **ចែក៖** $\\frac{4 + 2i}{1 + i} = \\frac{(4 + 2i)(1 - i)}{1^2 + 1^2} = \\frac{6 - 2i}{2} = 3 - i$។

## ៣. សង្ខេបមេរៀន
- $i^2 = -1$ ជានិច្ច; កុំភ្លេចប្រើ $z\\bar{z} = a^2 + b^2$ ដើម្បីបំបាត់ $i$ នៅភាគបែង។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 7 ៖ 1. ចំនួនកុំផ្លិចទម្រង់ពីជគណិត (ទំព័រ 136–143)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Polynomial arithmetic and quadratic equations.
- **Objectives:** Operate with $i^2 = -1$, conjugates $\\bar{z}$, and $+, -, \\times, \\div$ in algebraic form.

## 1. Core Definitions
- $z = a + bi$ with $i^2 = -1$; conjugate $\\bar{z} = a - bi$ gives $z\\bar{z} = a^2 + b^2$.

## 2. Worked Examples (ScienceKH Original)
- **Multiply:** $(2 + 3i)(1 - i) = 5 + i$.
- **Divide:** $\\frac{4 + 2i}{1 + i} = \\frac{(4 + 2i)(1 - i)}{2} = 3 - i$.

## 3. Lesson Summary
- Multiply numerator and denominator by the denominator's conjugate to divide complex numbers.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 7, Section 1 (pp. 136–143).`,
  },

  {
    id: "les-g11-math-33",
    objectiveId: "G11-MATH-C7-L2",
    grade: 11,
    sort_order: 33,
    title_km: "ចំនួនកុំផ្លិចទម្រង់ត្រីកោណមាត្រ",
    title_en: "Complex Numbers in Trigonometric Form",
    summary_km: "ម៉ូឌុល r = √(a² + b²) អាគុយម៉ង់ θ និងទម្រង់ z = r(cos θ + i sin θ)",
    summary_en: "Modulus r = √(a² + b²), argument θ, polar representation z = r(cos θ + i sin θ), and product/quotient rules",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-33" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះទម្រង់ពីជគណិត (មេរៀនទី ៣២) និងរង្វង់ត្រីកោណមាត្រ (មេរៀនទី ៦)។
- **គោលបំណង៖** គណនាម៉ូឌុល $r$ និងអាគុយម៉ង់ $\\theta$ រួចសរសេរ $z = r(\\cos\\theta + i\\sin\\theta)$។

## ១. រូបមន្តបំប្លែង
- **ម៉ូឌុល៖** $r = |z| = \\sqrt{a^2 + b^2}$
- **អាគុយម៉ង់ $\\theta$៖** $\\cos\\theta = \\frac{a}{r}$, $\\sin\\theta = \\frac{b}{r}$
- **ទម្រង់ត្រីកោណមាត្រ៖** $z = r(\\cos\\theta + i\\sin\\theta)$

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- បំប្លែង $z = 1 + i\\sqrt{3}$៖ $r = \\sqrt{1 + 3} = 2$, $\\cos\\theta = \\frac{1}{2}, \\sin\\theta = \\frac{\\sqrt{3}}{2} \\implies \\theta = \\frac{\\pi}{3}$។ ដូច្នេះ $z = 2\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right)$។

## ៣. សង្ខេបមេរៀន
- ពេលគុណកុំផ្លិចក្នុងទម្រង់ត្រីកោណមាត្រ៖ **គុណម៉ូឌុល បូកអាគុយម៉ង់**។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 7 ៖ 2. ទម្រង់ត្រីកោណមាត្រ (ទំព័រ 144–163)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Algebraic complex form (Lesson 32) and unit circle (Lesson 6).
- **Objectives:** Compute modulus $r$ and argument $\\theta$ to convert between algebraic and trigonometric forms.

## 1. Conversion Formulas
- $r = |z| = \\sqrt{a^2 + b^2}$, $\\cos\\theta = \\frac{a}{r}$, $\\sin\\theta = \\frac{b}{r}$
- $z = r(\\cos\\theta + i\\sin\\theta)$

## 2. Worked Example (ScienceKH Original)
For $z = 1 + i\\sqrt{3}$: $r = 2$ and $\\theta = \\frac{\\pi}{3}$, so $z = 2(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3})$.

## 3. Lesson Summary
- Multiplying in polar form multiplies moduli and adds arguments.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 7, Section 2 (pp. 144–163).`,
  },

  {
    id: "les-g11-math-34",
    objectiveId: "G11-MATH-C7-L3",
    grade: 11,
    sort_order: 34,
    title_km: "ស្វ័យគុណទី n និងឫសទី n នៃចំនួនកុំផ្លិច (រូបមន្ត De Moivre)",
    title_en: "nth Powers & nth Roots of Complex Numbers",
    summary_km: "រូបមន្ត De Moivre (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ) និងការរកឫសទី n",
    summary_en: "De Moivre's theorem for complex powers and finding all n distinct complex nth roots",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-34" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះទម្រង់ត្រីកោណមាត្រនៃចំនួនកុំផ្លិច (មេរៀនទី ៣៣)។
- **គោលបំណង៖** អនុវត្តរូបមន្ត De Moivre ដើម្បីគណនា $z^n$ និងរកឫសទី $n$ ទាំង $n$ តម្លៃ។

## ១. រូបមន្ត De Moivre និងឫសទី $n$
- **ស្វ័យគុណទី $n$៖** $z^n = r^n(\\cos n\\theta + i\\sin n\\theta)$
- **ឫសទី $n$ ($k = 0, 1, \\dots, n - 1$)៖**
  $$w_k = \\sqrt[n]{r}\\left[\\cos\\left(\\frac{\\theta + 2k\\pi}{n}\\right) + i\\sin\\left(\\frac{\\theta + 2k\\pi}{n}\\right)\\right]$$

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- គណនា $(1 + i)^4$៖ មាន $r = \\sqrt{2}, \\theta = \\frac{\\pi}{4} \\implies (\\sqrt{2})^4(\\cos\\pi + i\\sin\\pi) = 4(-1 + 0) = -4$។

## ៣. សង្ខេបមេរៀន
- ចំនួនកុំផ្លិចមិនសូន្យនីមួយៗមានឫសទី $n$ ខុសគ្នាចំនួន **$n$** តម្លៃគត់។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 7 ៖ 3. ស្វ័យគុណទី n និងឫសទី n (ទំព័រ 164–173)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Polar form of complex numbers (Lesson 33).
- **Objectives:** Compute $z^n$ via De Moivre's theorem and find all $n$ complex $n$-th roots.

## 1. De Moivre's Theorem & Roots
- $z^n = r^n(\\cos n\\theta + i\\sin n\\theta)$
- $n$-th roots ($k = 0, 1, \\dots, n-1$): $w_k = \\sqrt[n]{r}[\\cos(\\frac{\\theta+2k\\pi}{n}) + i\\sin(\\frac{\\theta+2k\\pi}{n})]$

## 2. Worked Example (ScienceKH Original)
$(1 + i)^4$: $r = \\sqrt{2}, \\theta = \\frac{\\pi}{4} \\implies (\\sqrt{2})^4(\\cos\\pi + i\\sin\\pi) = -4$.

## 3. Lesson Summary
- Every non-zero complex number has exactly $n$ distinct $n$-th roots spaced equally around a circle.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 7, Section 3 (pp. 164–173).`,
  },

  {
    id: "les-g11-math-35",
    objectiveId: "G11-MATH-C7-L4",
    grade: 11,
    sort_order: 35,
    title_km: "អនុវត្តន៍ចំនួនកុំផ្លិចក្នុងធរណីមាត្រ",
    title_en: "Applications of Complex Numbers in Geometry",
    summary_km: "ប្លង់កុំផ្លិច ចម្ងាយរវាងពីរចំណុច |zB - zA| មុំ និងការកំណត់រាងធរណីមាត្រ",
    summary_en: "Complex plane geometry, distance |zB - zA|, angle interpretation of arg((zC - zA)/(zB - zA)), and geometric loci",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g11-math-35" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះម៉ូឌុល និងអាគុយម៉ង់ (មេរៀនទី ៣៣)។
- **គោលបំណង៖** ប្រើម៉ូឌុលដើម្បីរកប្រវែងអង្កត់ និងប្រើអាគុយម៉ង់ដើម្បីបញ្ជាក់ភាពកែង ឬសម័ង្ស។

## ១. ទំនាក់ទំនងគ្រឹះក្នុងប្លង់កុំផ្លិច
- **ប្រវែងអង្កត់ $AB$៖** $AB = |z_B - z_A|$
- **សំណុំចំណុចរង្វង់៖** $|z - z_0| = R$ តាងរង្វង់ផ្ចិត $z_0$ កាំ $R$។
- **លក្ខខណ្ឌកែង / ត្រីកោណកែង៖** បើ $\\frac{z_C - z_A}{z_B - z_A}$ ជាចំនួននិម្មិតសុទ្ធ ($ki$) នោះ $AC \\perp AB$។

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- រកប្រវែង $AB$ ដែល $z_A = 1 + 2i, z_B = 4 + 6i$: $AB = |(4 + 6i) - (1 + 2i)| = |3 + 4i| = \\sqrt{3^2 + 4^2} = 5$។

## ៣. សង្ខេបមេរៀន
- $|z - z_A| = |z - z_B|$ តាង **មេឌីយ៉ាទ័រ** នៃអង្កត់ $[AB]$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី ១១ (MoEYS 2012, ISBN 9-789-995-000-691) — ជំពូកទី 7 ៖ 4. អនុវត្តន៍ក្នុងធរណីមាត្រ (ទំព័រ 174–188)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Modulus and argument (Lesson 33).
- **Objectives:** Compute distances, identify circles/perpendicular bisectors, and prove right angles in the complex plane.

## 1. Geometric Interpretations
- Distance: $AB = |z_B - z_A|$
- Circle: $|z - z_0| = R$ | Perpendicular bisector: $|z - z_A| = |z - z_B|$
- Right angle at $A$: $\\frac{z_C - z_A}{z_B - z_A}$ is purely imaginary.

## 2. Worked Example (ScienceKH Original)
For $z_A = 1 + 2i$ and $z_B = 4 + 6i$: $AB = |3 + 4i| = \\sqrt{9 + 16} = 5$.

## 3. Lesson Summary
- Complex moduli and ratios turn plane geometry problems into clean algebra.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Advanced Mathematics (2012 Edition, ISBN 9-789-995-000-691) — Chapter 7, Section 4 (pp. 174–188).`,
  },

  // ============================================================================
  // GRADE 11 — CHEMISTRY (MoEYS 2020 Chapters 1–7 Additions)
  // ============================================================================
  {
    id: "les-g11-chem-11",
    objectiveId: "G11-CHEM-C1-L1",
    grade: 11,
    sort_order: 11,
    title_km: "ការគណនាក្នុងគីមី ៖ រូបមន្ត សមីការ និងចំនួនម៉ូល",
    title_en: "Chemical Calculations: Formulas, Equations & The Mole",
    summary_km: "រូបមន្តគីមី ការថ្លឹងសមីការគីមី ចំនួនម៉ូល n = m/M = V/Vm និងសមាមាត្រស្តូគ្យូម៉េទ្រី",
    summary_en: "Chemical formulas, balancing equations, mole calculations n = m/M = V/Vm, and reaction stoichiometry",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-11" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់និមិត្តសញ្ញាធាតុគីមី និងម៉ាសអាតូមធៀប ($A_r$)។
- **គោលបំណង៖** គណនាចំនួនម៉ូល ថ្លឹងសមីការគីមី និងរកម៉ាស ឬមាឌអង្គធាតុកកើត។

## ១. រូបមន្តម៉ូលគ្រឹះ
- **តាមម៉ាស៖** $n = \\frac{m}{M}$ ($\\text{mol}$) | **តាមមាឌឧស្ម័ន (STP)៖** $n = \\frac{V}{22.4}$ ($\\text{L}$)
- **តាមចំនួនភាគល្អិត៖** $n = \\frac{N}{N_A}$ ($N_A = 6.02 \\times 10^{23}\\text{ mol}^{-1}$)
- **កំហាប់ម៉ូល៖** $C = \\frac{n}{V_{\\text{dd}}}$ ($\\text{mol/L}$)

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- ចំហេះកាបូន $C + O_2 \\to CO_2$: ដុតកាបូន $6\\text{ g}$ ($M = 12\\text{ g/mol}$) នោះ $n(C) = \\frac{6}{12} = 0.5\\text{ mol} \\implies n(CO_2) = 0.5\\text{ mol} \\implies m(CO_2) = 0.5 \\times 44 = 22\\text{ g}$។

## ៣. សង្ខេបមេរៀន
- ជានិច្ចកាលត្រូវបម្លែងទិន្នន័យទៅជា **ម៉ូល ($n$)** ជាមុន មុនប្រៀបធៀបតាមមេគុណស្តូគ្យូម៉េទ្រី!

> **ប្រភពយោង (Layer 1 Curriculum):** គីមីវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020, ISBN 9-789-995-000-745) — ជំពូក 1 (ទំព័រ 1–30)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Element symbols and relative atomic masses ($A_r$).
- **Objectives:** Calculate moles from mass, gas volume, or particle count and solve stoichiometric equations.

## 1. Core Mole Formulas
- $n = \\frac{m}{M}$ | Gas at STP: $n = \\frac{V}{22.4\\text{ L/mol}}$ | Particles: $n = \\frac{N}{6.02 \\times 10^{23}}$

## 2. Worked Example (ScienceKH Original)
Burning $6\\text{ g}$ of carbon ($C + O_2 \\to CO_2$): $n(C) = \\frac{6}{12} = 0.5\\text{ mol} \\implies m(CO_2) = 0.5 \\times 44 = 22\\text{ g}$.

## 3. Lesson Summary
- Always convert given quantities to **moles** first before applying equation coefficients.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Chemistry (2020, ISBN 9-789-995-000-745) — Chapter 1 (pp. 1–30).`,
  },

  {
    id: "les-g11-chem-12",
    objectiveId: "G11-CHEM-C2-L1",
    grade: 11,
    sort_order: 12,
    title_km: "លោហៈ ៖ លក្ខណៈលោហៈ និងយោបកលោហៈ",
    title_en: "Metals: Properties & Metallurgy",
    summary_km: "លក្ខណៈរូប និងគីមីនៃលោហៈ ស៊េរីសកម្មភាពគីមី ការច្រេះលោហៈ និងវិធីយោបកលោហៈពីរ៉ែ",
    summary_en: "Physical and chemical properties of metals, activity series, corrosion protection, and metal extraction",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-12" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះសមីការគីមី និងម៉ូល (មេរៀនទី ១១)។
- **គោលបំណង៖** ប្រៀបធៀបសកម្មភាពលោហៈ និងជ្រើសរើសវិធីយោបកលោហៈសមស្របតាមស៊េរីសកម្មភាព។

## ១. ស៊េរីសកម្មភាព និងវិធីយោបកលោហៈ
$$\\text{K, Na, Ca, Mg, Al} \\mid \\text{Zn, Fe, Pb} \\mid \\text{(H)} \\mid \\text{Cu, Ag, Au}$$
- **លោហៈសកម្មខ្លាំង ($\\text{K} \\to \\text{Al}$):** យោបកដោយ **អគ្គិសនីវិភាគអំបិល/អុកស៊ីតរលាយ**។
- **លោហៈមធ្យម ($\\text{Zn, Fe, Pb}$):** យោបកដោយ **រេដុកម្មនឹង $\\text{C}$ ឬ $\\text{CO}$** ក្នុងឡស្ល។
- **លោហៈអសកម្ម ($\\text{Ag, Au}$):** មានក្នុងធម្មជាតិជា **លោហៈសេរី**។

## ២. សង្ខេបមេរៀន
- លោហៈនៅខាងមុខ $\\text{H}$ មានប្រតិកម្មជាមួយអាស៊ីតរាវបញ្ចេញឧស្ម័ន $\\text{H}_2$; ចំណែក $\\text{Cu, Ag, Au}$ មិនបញ្ចេញ $\\text{H}_2$ ទេ។

> **ប្រភពយោង (Layer 1 Curriculum):** គីមីវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020, ISBN 9-789-995-000-745) — ជំពូក 2 ៖ លោហៈ (ទំព័រ 31–62)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Balancing equations and mole calculations (Lesson 11).
- **Objectives:** Use the metal activity series to predict acid reactions and select industrial extraction methods.

## 1. Activity Series & Extraction Methods
- **Highly reactive ($\\text{K} \\to \\text{Al}$):** Extracted by **electrolysis** of molten salts/oxides.
- **Moderately reactive ($\\text{Zn, Fe, Pb}$):** Reduced with **carbon or $\\text{CO}$** in a blast furnace.
- **Unreactive ($\\text{Ag, Au}$):** Found native in elemental form.

## 2. Lesson Summary
- Metals above hydrogen displace $\\text{H}_2$ from dilute acids; $\\text{Cu, Ag, Au}$ do not.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Chemistry (2020, ISBN 9-789-995-000-745) — Chapter 2 (pp. 31–62).`,
  },

  {
    id: "les-g11-chem-13",
    objectiveId: "G11-CHEM-C3-L1",
    grade: 11,
    sort_order: 13,
    title_km: "អុកស៊ីតកម្ម រេដុកម្ម និងអេឡិចត្រូគីមី",
    title_en: "Oxidation, Reduction & Electrochemistry",
    summary_km: "ចំនួនអុកស៊ីតកម្ម អុកស៊ីតករ និងរេដុករ ប៉ូតង់ស្យែលស្តង់ដារ E° ថ្មពិលអេឡិចត្រូគីមី និងអគ្គិសនីវិភាគ",
    summary_en: "Oxidation numbers, oxidizing/reducing agents, standard electrode potentials E°, galvanic cells, and electrolysis",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-13" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់ស៊េរីសកម្មភាពលោហៈ (មេរៀនទី ១២)។
- **គោលបំណង៖** កំណត់ចំនួនអុកស៊ីតកម្ម ថ្លឹងសមីការរេដុក និងគណនា $E^\\circ_{\\text{ថ្មពិល}}$។

## ១. អុកស៊ីតកម្ម រេដុកម្ម និងថ្មពិលអេឡិចត្រូគីមី
- **អុកស៊ីតកម្ម (Oxidation):** បោះបង់អេឡិចត្រុង (ចំនួនអុកស៊ីតកម្ម **កើន**) — កើតនៅ **អាណូត ($-$)** នៃថ្មពិល។
- **រេដុកម្ម (Reduction):** ចាប់យកអេឡិចត្រុង (ចំនួនអុកស៊ីតកម្ម **ថយ**) — កើតនៅ **កាតូត ($+$)** នៃថ្មពិល។
- **កម្លាំងអគ្គិសនីចលករស្តង់ដារ៖** $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{កាតូត}} - E^\\circ_{\\text{អាណូត}} > 0$

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- ថ្មពិល $\\text{Zn}/\\text{Zn}^{2+} \\parallel \\text{Cu}^{2+}/\\text{Cu}$ ($E^\\circ_{\\text{Cu}} = +0.34\\text{ V}$, $E^\\circ_{\\text{Zn}} = -0.76\\text{ V}$):
  $E^\\circ_{\\text{cell}} = 0.34 - (-0.76) = +1.10\\text{ V}$។

## ៣. សង្ខេបមេរៀន
- ចាំពាក្យគន្លឹះ៖ **OIL RIG** (*Oxidation Is Loss, Reduction Is Gain* of electrons)។

> **ប្រភពយោង (Layer 1 Curriculum):** គីមីវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020, ISBN 9-789-995-000-745) — ជំពូក 3 (ទំព័រ 63–114)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Metal activity series (Lesson 12).
- **Objectives:** Assign oxidation numbers, balance redox equations, and calculate galvanic cell EMF $E^\\circ_{\\text{cell}}$.

## 1. Redox & Galvanic Cells
- **Oxidation:** Loss of electrons (occurs at the **anode**).
- **Reduction:** Gain of electrons (occurs at the **cathode**).
- **Standard Cell EMF:** $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$

## 2. Worked Example (ScienceKH Original)
For a $\\text{Zn-Cu}$ Daniell cell ($E^\\circ_{\\text{Cu}} = +0.34\\text{ V}$, $E^\\circ_{\\text{Zn}} = -0.76\\text{ V}$):
$E^\\circ_{\\text{cell}} = 0.34 - (-0.76) = +1.10\\text{ V}$.

## 3. Lesson Summary
- Remember **OIL RIG**: Oxidation Is Loss, Reduction Is Gain (of electrons).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Chemistry (2020, ISBN 9-789-995-000-745) — Chapter 3 (pp. 63–114).`,
  },

  {
    id: "les-g11-chem-14",
    objectiveId: "G11-CHEM-C4-L1",
    grade: 11,
    sort_order: 14,
    title_km: "ប្រតិកម្មគីមី និងថាមពល (អង់តាល់ពី ΔH)",
    title_en: "Chemical Reactions & Energy (Enthalpy ΔH)",
    summary_km: "ប្រតិកម្មបញ្ចេញកម្ដៅ (ΔH < 0) និងស្រូបកម្ដៅ (ΔH > 0) កម្ដៅប្រតិកម្ម និងច្បាប់ Hess",
    summary_en: "Exothermic (ΔH < 0) vs endothermic (ΔH > 0) reactions, calorimetry, and Hess's Law",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-14" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះសមីការគីមី និងម៉ូល (មេរៀនទី ១១)។
- **គោលបំណង៖** បែងចែកប្រតិកម្មបញ្ចេញកម្ដៅ និងស្រូបកម្ដៅ និងគណនាកម្ដៅប្រតិកម្ម $\\Delta H$។

## ១. អង់តាល់ពី $\\Delta H$ និងច្បាប់ Hess
- **ប្រតិកម្មបញ្ចេញកម្ដៅ (Exothermic):** $\\Delta H < 0$ (ឧ. ចំហេះឥន្ធនៈ)
- **ប្រតិកម្មស្រូបកម្ដៅ (Endothermic):** $\\Delta H > 0$ (ឧ. ការបំបែក $\\text{CaCO}_3$)
- **គណនាពីអង់តាល់ពីកកើត៖** $\\Delta H_{\\text{rxn}} = \\sum \\Delta H_f^\\circ(\\text{ផលិតផល}) - \\sum \\Delta H_f^\\circ(\\text{ប្រតិករ})$

## ២. សង្ខេបមេរៀន
- $\\Delta H < 0$ មានន័យថាថាមពលផលិតផលទាបជាងប្រតិករ (បញ្ចេញកម្ដៅទៅបរិស្ថាន)។

> **ប្រភពយោង (Layer 1 Curriculum):** គីមីវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020, ISBN 9-789-995-000-745) — ជំពូក 4 (ទំព័រ 115–144)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Stoichiometry and mole calculations (Lesson 11).
- **Objectives:** Distinguish exothermic vs. endothermic processes and compute reaction enthalpy $\\Delta H$ via Hess's law.

## 1. Reaction Enthalpy ($\\Delta H$)
- **Exothermic:** $\\Delta H < 0$ (releases heat) | **Endothermic:** $\\Delta H > 0$ (absorbs heat)
- **Standard Enthalpy:** $\\Delta H_{\\text{rxn}} = \\sum \\Delta H_f^\\circ(\\text{products}) - \\sum \\Delta H_f^\\circ(\\text{reactants})$

## 2. Lesson Summary
- Negative $\\Delta H$ indicates heat released to the surroundings.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Chemistry (2020, ISBN 9-789-995-000-745) — Chapter 4 (pp. 115–144).`,
  },

  {
    id: "les-g11-chem-15",
    objectiveId: "G11-CHEM-C5-L1",
    grade: 11,
    sort_order: 15,
    title_km: "សមាសធាតុអសរីរាង្គ ៖ NH₃, H₂SO₄ និង CaCO₃",
    title_en: "Inorganic Compounds: Ammonia, Sulfuric Acid & Calcium",
    summary_km: "ការផលិតអាម៉ូញ៉ាក់ (លំនាំ Haber) អាស៊ីតស៊ុលផួរិច (លំនាំ Contact) និងសមាសធាតុកាល់ស្យូម (កំបោរ ស៊ីម៉ងត៍)",
    summary_en: "Industrial synthesis of ammonia (Haber process), sulfuric acid (Contact process), and calcium compounds",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-15" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះសមីការគីមី និងលំនឹង។
- **គោលបំណង៖** ស្គាល់លក្ខណៈ និងលំនាំផលិតឧស្សាហកម្មនៃ $\\text{NH}_3$, $\\text{H}_2\\text{SO}_4$ និង $\\text{CaO/Ca(OH)}_2$។

## ១. សមាសធាតុអសរីរាង្គសំខាន់ៗទាំង ៣
1. **អាម៉ូញ៉ាក់ ($\\text{NH}_3$) — លំនាំ Haber:** $\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$ (កាតាលីករ $\\text{Fe}$, សម្ពាធខ្ពស់) — ប្រើផលិតជីកសិកម្ម។
2. **អាស៊ីតស៊ុលផួរិច ($\\text{H}_2\\text{SO}_4$) — លំនាំ Contact:** $2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3$ (កាតាលីករ $\\text{V}_2\\text{O}_5$) $\\to \\text{H}_2\\text{SO}_4$។
3. **សមាសធាតុកាល់ស្យូម:** $\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2$ (កំបោររស់) និង $\\text{CaO} + \\text{H}_2\\text{O} \\to \\text{Ca(OH)}_2$ (កំបោរងាប់)។

## ២. សង្ខេបមេរៀន
- ចងចាំកាតាលីករ៖ **$\\text{Fe}$** សម្រាប់ $\\text{NH}_3$ និង **$\\text{V}_2\\text{O}_5$** សម្រាប់ $\\text{H}_2\\text{SO}_4$។

> **ប្រភពយោង (Layer 1 Curriculum):** គីមីវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020, ISBN 9-789-995-000-745) — ជំពូក 5 (ទំព័រ 145–170)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Balanced chemical reactions.
- **Objectives:** Explain the industrial synthesis and uses of $\\text{NH}_3$, $\\text{H}_2\\text{SO}_4$, and calcium compounds.

## 1. Key Industrial Processes
1. **Ammonia (Haber):** $\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$ using $\\text{Fe}$ catalyst.
2. **Sulfuric Acid (Contact):** $2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3$ using $\\text{V}_2\\text{O}_5$ catalyst.
3. **Calcium Cycle:** Limestone $\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2$, slaked with water to $\\text{Ca(OH)}_2$.

## 2. Lesson Summary
- Haber uses $\\text{Fe}$; Contact uses $\\text{V}_2\\text{O}_5$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Chemistry (2020, ISBN 9-789-995-000-745) — Chapter 5 (pp. 145–170).`,
  },

  {
    id: "les-g11-chem-16",
    objectiveId: "G11-CHEM-C6-L1",
    grade: 11,
    sort_order: 16,
    title_km: "ស្តេរ៉េអូគីមី ៖ ធរណីមាត្រនៃម៉ូលេគុល",
    title_en: "Stereochemistry & Molecular Geometry",
    summary_km: "គំរូ VSEPR រាងបន្ទាត់ (180°) ត្រីកោណស្មើ (120°) ចតុមុខ (109.5°) និងអ៊ីសូមែរធរណីមាត្រ cis-trans",
    summary_en: "VSEPR molecular geometry (linear 180°, trigonal planar 120°, tetrahedral 109.5°) and cis-trans isomerism",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-16" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះរូបមន្ត Lewis និងសម្ព័ន្ធកូវ៉ាឡង់។
- **គោលបំណង៖** ទស្សន៍ទាយរាងម៉ូលេគុលតាមគំរូ VSEPR និងស្គាល់អ៊ីសូមែរ cis/trans។

## ១. ធរណីមាត្រម៉ូលេគុលសំខាន់ៗ (VSEPR)
- **បន្ទាត់ត្រង់ ($180^\\circ$):** $\\text{CO}_2, \\text{BeCl}_2$ ($2$ ទិសអេឡិចត្រុង)
- **ត្រីកោណរាប ($120^\\circ$):** $\\text{BF}_3, \\text{C}_2\\text{H}_4$ ($3$ ទិសអេឡិចត្រុង)
- **ចតុមុខ ($109.5^\\circ$):** $\\text{CH}_4$ ($4$ សម្ព័ន្ធទោល)
- **ពីរ៉ាមីតត្រីកោណ ($107^\\circ$):** $\\text{NH}_3$ | **មុំកែង/V ($104.5^\\circ$):** $\\text{H}_2\\text{O}$

## ២. សង្ខេបមេរៀន
- គូអេឡិចត្រុងសេរីរុញច្រានខ្លាំងជាងគូសម្ព័ន្ធ ធ្វើឱ្យមុំ $\\text{H}_2\\text{O}$ ($104.5^\\circ$) តូចជាង $\\text{CH}_4$ ($109.5^\\circ$)។

> **ប្រភពយោង (Layer 1 Curriculum):** គីមីវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020, ISBN 9-789-995-000-745) — ជំពូក 6 ៖ ស្តេរ៉េអូគីមី (ទំព័រ 171–192)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Lewis dot structures and covalent bonding.
- **Objectives:** Predict 3D molecular shapes and bond angles using VSEPR theory.

## 1. VSEPR Shapes & Bond Angles
- **Linear ($180^\\circ$):** $\\text{CO}_2$ | **Trigonal Planar ($120^\\circ$):** $\\text{BF}_3$
- **Tetrahedral ($109.5^\\circ$):** $\\text{CH}_4$ | **Trigonal Pyramidal ($107^\\circ$):** $\\text{NH}_3$ | **Bent ($104.5^\\circ$):** $\\text{H}_2\\text{O}$

## 2. Lesson Summary
- Lone-pair repulsion compresses bond angles from $109.5^\\circ$ ($\\text{CH}_4$) down to $104.5^\\circ$ ($\\text{H}_2\\text{O}$).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Chemistry (2020, ISBN 9-789-995-000-745) — Chapter 6 (pp. 171–192).`,
  },

  {
    id: "les-g11-chem-17",
    objectiveId: "G11-CHEM-C7-L3",
    grade: 11,
    sort_order: 17,
    title_km: "អាស៊ីតកាបុកស៊ីលិច (Carboxylic Acids)",
    title_en: "Carboxylic Acids (R-COOH)",
    summary_km: "ក្រុមនាទី -COOH នាមវលី អាស៊ីតខ្សោយ ប្រតិកម្មជាមួយបាស-លោហៈ និងប្រតិកម្មអេស្ទែរកម្ម",
    summary_en: "Carboxyl functional group -COOH, IUPAC naming, weak acidity, salt reactions, and esterification",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g11-chem-17" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះអាល់កុល និងអាល់ដេអ៊ីត (មេរៀនទី ៥, ៩, ១០)។
- **គោលបំណង៖** ហៅឈ្មោះអាស៊ីតកាបុកស៊ីលិច និងសរសេរប្រតិកម្មបន្សាប និងអេស្ទែរកម្ម។

## ១. ក្រុមនាទី និងប្រតិកម្មសំខាន់ៗ
- **រូបមន្តទូទៅ៖** $C_n H_{2n} O_2$ ($n \\ge 1$) ឬ $R-\\text{COOH}$ (ឧ. $\\text{CH}_3\\text{COOH}$ អាស៊ីតអាសេទិច)។
- **ប្រតិកម្មបន្សាប៖** $\\text{CH}_3\\text{COOH} + \\text{NaOH} \\to \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O}$
- **អេស្ទែរកម្ម៖** $\\text{R-COOH} + \\text{R'-OH} \\rightleftharpoons \\text{R-COO-R'} + \\text{H}_2\\text{O}$ (កាតាលីករ $\\text{H}_2\\text{SO}_4$ ខាប់)

## ២. សង្ខេបមេរៀន
- អាស៊ីតកាបុកស៊ីលិចជាអាស៊ីតខ្សោយដែលធ្វើឱ្យក្រដាសលីតមុសខៀវប្រែជា **ក្រហម**។

> **ប្រភពយោង (Layer 1 Curriculum):** គីមីវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020, ISBN 9-789-995-000-745) — ជំពូក 7 ៖ 3. អាស៊ីតកាបុកស៊ីលិច (ទំព័រ 232–248)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Alcohols and aldehydes (Lessons 5, 9, 10).
- **Objectives:** Name carboxylic acids and write neutralization and esterification equations.

## 1. Functional Group & Reactions
- **Formula:** $R-\\text{COOH}$ ($C_n H_{2n} O_2$), e.g., ethanoic acid $\\text{CH}_3\\text{COOH}$ (vinegar).
- **Esterification:** $\\text{R-COOH} + \\text{R'-OH} \\rightleftharpoons \\text{R-COO-R'} + \\text{H}_2\\text{O}$ (conc. $\\text{H}_2\\text{SO}_4$).

## 2. Lesson Summary
- Carboxylic acids are weak organic acids that turn blue litmus red and form esters with alcohols.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Chemistry (2020, ISBN 9-789-995-000-745) — Chapter 7, Section 3 (pp. 232–248).`,
  },

  // ============================================================================
  // GRADE 11 BIOLOGY — MOEYS 8-CHAPTER CURRICULUM (100% ORIGINAL SCIENCEKH)
  // ============================================================================

  {
    id: "les-g11-bio-11",
    grade: 11,
    sort_order: 11,
    title_km: "សមាសធាតុគីមីក្នុងកោសិកា (Chemical Components of Cells)",
    title_en: "Chemical Components of Cells: Water, Minerals & Biomolecules",
    summary_km: "សារធាតុអសរីរាង្គ (ទឹក និងអំបិលខនិជ) និងសារធាតុសរីរាង្គទាំង ៤ (កាបូអ៊ីដ្រាត លីពីត ប្រូតេអ៊ីន និងអាស៊ីតនុយក្លេអ៊ិច)",
    summary_en: "Inorganic water and mineral ions versus the four major organic macromolecules: carbohydrates, lipids, proteins, and nucleic acids",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-11" },
    body_km: `## ១. សារធាតុអសរីរាង្គក្នុងកោសិកា
- **ទឹក ($\\text{H}_2\\text{O}$) ៖** ផ្ទុក $70\\% - 90\\%$ នៃម៉ាសកោសិកា ជាធាតុរំលាយដ៏ល្អ និងជួយរក្សាកម្តៅសារពាង្គកាយ។
- **អំបិលខនិជ ៖** $\\text{Ca}^{2+}$ (ឆ្អឹង កំណកឈាម), $\\text{Fe}^{2+}$ (អេម៉ូក្លូប៊ីន), $\\text{Mg}^{2+}$ (ក្លរ៉ូភីល)។

## ២. ម៉ាក្រូម៉ូលេគុលសរីរាង្គទាំង ៤ (ScienceKH Original)
1. **កាបូអ៊ីដ្រាត (Carbohydrates) ៖** ផ្តល់ថាមពលរហ័ស (គ្លុយកូស $\\text{C}_6\\text{H}_{12}\\text{O}_6$, អាមីដុង, សែលុយឡូស)។
2. **លីពីត (Lipids) ៖** ស្តុកថាមពលយូរអង្វែង និងបង្កើតភ្នាសកោសិកា (ផូស្វូលីពីត)។
3. **ប្រូតេអ៊ីន (Proteins) ៖** ផ្សំពីអាស៊ីតអាមីណេ សាងសង់ជាលិកា និងធ្វើជាអង់ស៊ីម។
4. **អាស៊ីតនុយក្លេអ៊ិច (DNA & RNA) ៖** ផ្ទុក និងបញ្ជូនព័ត៌មានសេនេទិច។

## ៣. សង្ខេបមេរៀន
- កោសិកាផ្សំឡើងពីទឹក ខនិជ និងម៉ាក្រូម៉ូលេគុលសរីរាង្គទាំង ៤ ប្រភេទ។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 1 ៖ 1. សមាសធាតុគីមីក្នុងកោសិកា (ទំព័រ 2–9)។`,
    body_en: `## 1. Inorganic Components
- **Water:** Makes up $70\\%-90\\%$ of cell mass; universal biological solvent and thermal buffer.
- **Minerals:** $\\text{Ca}^{2+}$ (bones), $\\text{Fe}^{2+}$ (hemoglobin), $\\text{Mg}^{2+}$ (chlorophyll).

## 2. Four Organic Macromolecules (ScienceKH Original)
- **Carbohydrates:** Primary quick energy ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, starch).
- **Lipids:** Long-term energy storage and phospholipid bilayers.
- **Proteins:** Amino acid polymers for structure and enzymatic catalysis.
- **Nucleic Acids:** DNA and RNA store and express genetic information.

## 3. Lesson Summary
- Cells combine inorganic water/ions with four classes of organic macromolecules.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 1, Lesson 1 (pp. 2–9).`,
  },

  {
    id: "les-g11-bio-12",
    grade: 11,
    sort_order: 12,
    title_km: "រូបផ្ដុំ និងនាទីកោសិកា (Cell Structure & Function)",
    title_en: "Cell Structure & Organelles: Prokaryotes vs Eukaryotes",
    summary_km: "កោសិកាប្រូការីយ៉ូត និងអឺការីយ៉ូត ភ្នាសកោសិកា ណ្វៃយ៉ូ មីតូកុងឌ្រី ក្លរ៉ូប្លាស រីបូសូម និងការដឹកជញ្ជូនឆ្លងភ្នាស",
    summary_en: "Prokaryotic vs eukaryotic cells, fluid mosaic membrane, nucleus, mitochondria, chloroplasts, and membrane transport",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-12" },
    body_km: `## ១. ប្រូការីយ៉ូត និងអឺការីយ៉ូត
- **ប្រូការីយ៉ូត (Prokaryotes) ៖** គ្មានភ្នាសណ្វៃយ៉ូ និងគ្មានធាតុកោសិកាមានភ្នាស (ឧ. បាក់តេរី)។
- **អឺការីយ៉ូត (Eukaryotes) ៖** មានណ្វៃយ៉ូពិតប្រាកដ (កោសិកាសត្វ និងរុក្ខជាតិ)។

## ២. ធាតុកោសិកាសំខាន់ៗ (ScienceKH Original)
- **ណ្វៃយ៉ូ (Nucleus) ៖** មជ្ឈមណ្ឌលបញ្ជា និងផ្ទុក DNA។
- **មីតូកុងឌ្រី (Mitochondria) ៖** រោងចក្រផលិតថាមពល $\\text{ATP}$ តាមដង្ហើមកោសិកា។
- **ក្លរ៉ូប្លាស (Chloroplast) ៖** មានតែក្នុងកោសិការុក្ខជាតិ ធ្វើរស្មីសំយោគ។
- **រីបូសូម (Ribosome) ៖** សំយោគប្រូតេអ៊ីន។
- **ការដឹកជញ្ជូនឆ្លងភ្នាស ៖** អូស្មូស (Osmosis) និងបន្សាយ (Diffusion) មិនប្រើ ATP; ដំណឹកនាំសកម្មប្រើ ATP។

## ៣. សង្ខេបមេរៀន
- កោសិការុក្ខជាតិមានជញ្ជាំងសែលុយឡូស ក្លរ៉ូប្លាស និងវ៉ាគុយអូលធំ ដែលកោសិកាសត្វគ្មាន។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 1 ៖ 2. រូបផ្ដុំនិងនាទីកោសិកា (ទំព័រ 10–23)។`,
    body_en: `## 1. Prokaryotes vs Eukaryotes
- **Prokaryotes:** Lack a membrane-bound nucleus (bacteria).
- **Eukaryotes:** Possess a true nucleus and membrane-bound organelles (plants, animals).

## 2. Key Organelles & Transport (ScienceKH Original)
- **Nucleus:** DNA storage. **Mitochondria:** $\\text{ATP}$ synthesis. **Chloroplast:** Photosynthesis (plants). **Ribosome:** Protein synthesis.
- **Membrane Transport:** Passive diffusion/osmosis vs ATP-driven active transport.

## 3. Lesson Summary
- Plant cells differ from animal cells by having a cell wall, chloroplasts, and a large central vacuole.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 1, Lesson 2 (pp. 10–23).`,
  },

  {
    id: "les-g11-bio-13",
    grade: 11,
    sort_order: 13,
    title_km: "ដំណុះដំណាលកោសិកា និងរូបផ្ដុំសារពាង្គកាយរស់",
    title_en: "Cell Division (Mitosis) & Levels of Biological Organization",
    summary_km: "វដ្តកោសិកា ដំណាក់កាលមីតូសទាំង ៤ (PMAT) និងលំដាប់រៀបចំ កោសិកា → ជាលិកា → សរីរាង្គ → ប្រព័ន្ធសរីរាង្គ",
    summary_en: "Cell cycle interphase, mitosis stages (PMAT), cytokinesis, and hierarchy from cells to tissues, organs, and organ systems",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-13" },
    body_km: `## ១. ចំណែកកោសិកាតាមមីតូស (Mitosis)
មីតូសបង្កើតកោសិកាកូន $2$ ដែលមានចំនួនក្រូម៉ូសូមដូចកោសិកាមេ ($2n \\rightarrow 2n$) ៖
1. **ប្រូផាស (Prophase) ៖** ក្រូម៉ូសូមរួមខ្លី ភ្នាសណ្វៃយ៉ូរលាយ។
2. **មេតាផាស (Metaphase) ៖** ក្រូម៉ូសូមតម្រៀបនៅប្លង់អេក្វាទ័រ។
3. **អាណាផាស (Anaphase) ៖** ក្រូម៉ាទីតបងប្អូនញែកចេញទៅប៉ូលទាំងសងខាង។
4. **តេឡូផាស (Telophase) ៖** ភ្នាសណ្វៃយ៉ូកកើតឡើងវិញ និងចែកស៊ីតូប្លាស (Cytokinesis)។

## ២. កម្រិតរៀបចំនៃសារពាង្គកាយ (ScienceKH Original)
$$\\text{កោសិកា} \\rightarrow \\text{ជាលិកា} \\rightarrow \\text{សរីរាង្គ} \\rightarrow \\text{ប្រព័ន្ធសរីរាង្គ} \\rightarrow \\text{សារពាង្គកាយ}$$

## ៣. សង្ខេបមេរៀន
- មីតូសធានាការលូតលាស់ និងការជួសជុលជាលិកាក្នុងសារពាង្គកាយពហុកោសិកា។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 1 ៖ 3. ដំណុះដំណាលកោសិកានិងរូបផ្ដុំសារពាង្គកាយរស់ (ទំព័រ 24–36)។`,
    body_en: `## 1. Mitosis (PMAT)
Mitosis produces two genetically identical diploid ($2n$) daughter cells:
- **Prophase:** Chromosomes condense. **Metaphase:** Align at equator. **Anaphase:** Sister chromatids separate. **Telophase:** Nuclei reform.

## 2. Structural Hierarchy (ScienceKH Original)
$$\\text{Cell} \\rightarrow \\text{Tissue} \\rightarrow \\text{Organ} \\rightarrow \\text{Organ System} \\rightarrow \\text{Organism}$$

## 3. Lesson Summary
- Mitotic cell division enables organism growth and tissue repair.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 1, Lesson 3 (pp. 24–36).`,
  },

  {
    id: "les-g11-bio-14",
    grade: 11,
    sort_order: 14,
    title_km: "កំណកោសិកាបន្តពូជ (Gametogenesis & Meiosis)",
    title_en: "Meiosis & Gametogenesis: Spermatogenesis & Oogenesis",
    summary_km: "ចំណែកមេយ៉ូស ($2n \\rightarrow n$) ការកកើតស្ពែម៉ាតូសូអ៊ីត និងការកកើតអូវុល",
    summary_en: "Meiosis I & II reduction division ($2n \\rightarrow n$), crossing-over, spermatogenesis (4 sperm), and oogenesis (1 ovum + polar bodies)",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-14" },
    body_km: `## ១. ចំណែកមេយ៉ូស (Meiosis)
មេយ៉ូសបន្ថយចំនួនក្រូម៉ូសូមពាក់កណ្តាល ($2n \\rightarrow n$) ដើម្បីបង្កើតកាម៉ែតអាប្លូអ៊ីត ($n$) ៖
- **មេយ៉ូស I ៖** ក្រូម៉ូសូមអូម៉ូឡូកប្តូរកង់គ្នា (Crossing-over) បង្កើតភាពចម្រុះសេនេទិច រួចញែកចេញពីគ្នា។
- **មេយ៉ូស II ៖** ញែកក្រូម៉ាទីតបងប្អូនដូចមីតូស។

## ២. កំណស្ពែម និងកំណអូវុល (ScienceKH Original)
- **កំណស្ពែម៉ាតូសូអ៊ីត (Spermatogenesis) ៖** កោសិកាមេ $1$ ($2n$) $\\rightarrow$ **ស្ពែម៉ាតូសូអ៊ីតសកម្ម $4$** ($n$)។
- **កំណអូវុល (Oogenesis) ៖** កោសិកាមេ $1$ ($2n$) $\\rightarrow$ **អូវុល $1$** ($n$) + ក្លូប៊ុលប៉ូលែ $3$ (រលាយបាត់)។

## ៣. សង្ខេបមេរៀន
- មេយ៉ូសរក្សាចំនួនក្រូម៉ូសូម $2n$ ឱ្យថេរពីជំនាន់មួយទៅជំនាន់មួយពេលបង្កកំណើត ($n + n = 2n$)។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 2 ៖ 1. កំណកោសិកាបន្តពូជ (ទំព័រ 38–53)។`,
    body_en: `## 1. Meiosis ($2n \\rightarrow n$)
- **Meiosis I:** Homologous chromosomes pair, undergo crossing-over, and separate.
- **Meiosis II:** Sister chromatids separate, yielding haploid ($n$) gametes.

## 2. Spermatogenesis vs Oogenesis (ScienceKH Original)
- **Spermatogenesis:** 1 primary spermatocyte yields **4 functional sperm**.
- **Oogenesis:** 1 primary oocyte yields **1 large ovum** and polar bodies.

## 3. Lesson Summary
- Meiosis halves chromosome number so fertilization restores diploidy ($n + n = 2n$).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 2, Lesson 1 (pp. 38–53).`,
  },

  {
    id: "les-g11-bio-15",
    grade: 11,
    sort_order: 15,
    title_km: "ការលូតលាស់របស់អំប្រ៊ីយ៉ុង (Embryonic Development)",
    title_en: "Fertilization, Cleavage, Gastrulation & Organogenesis",
    summary_km: "ការបង្កកំណើត ដំណាក់កាលម៉ូរុយឡា ប្លាស្ទុយឡា ហ្កាស្ទ្រុយឡា និងស្រទាប់កោសិកាទាំង ៣ (Ectoderm, Mesoderm, Endoderm)",
    summary_en: "Zygote formation, morula, blastula, gastrula germ layers (ectoderm, mesoderm, endoderm), and placenta function",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-15" },
    body_km: `## ១. ដំណាក់កាលលូតលាស់ដំបូងនៃអំប្រ៊ីយ៉ុង
1. **ស៊ីហ្កូត (Zygote, $2n$) ៖** កើតពីការរួមបញ្ចូលស្ពែម៉ាតូសូអ៊ីត និងអូវុល។
2. **ម៉ូរុយឡា (Morula) ៖** ដុំកោសិកាតាន់ក្រោយចំណែកមីតូសជាបន្តបន្ទាប់។
3. **ប្លាស្ទុយឡា (Blastula) ៖** បាល់កោសិកាប្រហោងខាងក្នុង (Blastocyst តោងជាប់ភ្នាសស្បូន)។
4. **ហ្កាស្ទ្រុយឡា (Gastrula) ៖** បង្កើតស្រទាប់កោសិកាទាំង ៣។

## ២. ស្រទាប់កោសិកាទាំង ៣ និងសុក (ScienceKH Original)
- **អ៊ិចតូឌែម (Ectoderm) ៖** ស្បែក និងប្រព័ន្ធប្រសាទ។
- **មេសូឌែម (Mesoderm) ៖** ឆ្អឹង សាច់ដុំ បេះដូង និងឈាម។
- **អង់ដូឌែម (Endoderm) ៖** បំពង់រំលាយអាហារ និងសួត។
- **សុក (Placenta) ៖** ផ្លាស់ប្តូរអាហារ អុកស៊ីសែន និងកាកសំណល់រវាងម្តាយ និងគភ៌។

## ៣. សង្ខេបមេរៀន
- អំប្រ៊ីយ៉ុងវិវត្តពីស៊ីហ្កូត $\\rightarrow$ ម៉ូរុយឡា $\\rightarrow$ ប្លាស្ទុយឡា $\\rightarrow$ ហ្កាស្ទ្រុយឡា $\\rightarrow$ សរីរាង្គ។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 2 ៖ 2. ការលូតលាស់របស់អំប្រ៊ីយ៉ុង (ទំព័រ 54–72)។`,
    body_en: `## 1. Early Embryogenesis
$$\\text{Zygote} \\rightarrow \\text{Morula} \\rightarrow \\text{Blastula} \\rightarrow \\text{Gastrula}$$

## 2. Three Germ Layers & Placenta (ScienceKH Original)
- **Ectoderm:** Skin & nervous system. **Mesoderm:** Muscle, bone, blood. **Endoderm:** Gut & lungs.
- **Placenta:** Mediates nutrient, gas, and waste exchange between mother and fetus.

## 3. Lesson Summary
- Gastrulation establishes the three germ layers that differentiate into all body organs.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 2, Lesson 2 (pp. 54–72).`,
  },

  {
    id: "les-g11-bio-16",
    grade: 11,
    sort_order: 16,
    title_km: "ច្បាប់តំណពូជរបស់ម៉ង់ដែល (Laws of Inheritance)",
    title_en: "Mendel's Laws: Monohybrid, Dihybrid & Incomplete Dominance",
    summary_km: "ច្បាប់ឯកសណ្ឋាន $F_1$ ច្បាប់បំបែកលក្ខណៈ $F_2$ (3:1) ច្បាប់ផ្គុំដោយឯករាជ្យ (9:3:3:1) និងតំណពូជគ្មានលក្ខណៈត្រួតពេញលេញ",
    summary_en: "Mendel's law of segregation (3:1), independent assortment (9:3:3:1), test cross, and incomplete/codominance",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-16" },
    body_km: `## ១. ច្បាប់ម៉ង់ដែល (Mendel's Laws)
- **ច្បាប់ឯកសណ្ឋាន $F_1$ ៖** កូនកាត់ $AA \\times aa$ ផ្តល់ $100\\% Aa$ (រូបរាងដូចលក្ខណៈត្រួត)។
- **ច្បាប់បំបែកលក្ខណៈ $F_2$ ៖** $Aa \\times Aa$ ផ្តល់ផលធៀបរូប $3 : 1$ និងផលធៀបពន្ធុ $1 AA : 2 Aa : 1 aa$។
- **កូនកាត់ពីរគូ ($AaBb \\times AaBb$) ៖** ផ្តល់ផលធៀបរូប $9 : 3 : 3 : 1$។

## ២. ករណីពិសេស និងការបង្កាត់ត្រឡប់ (ScienceKH Original)
- **តំណពូជមិនត្រួតពេញលេញ (Incomplete Dominance) ៖** ផ្កាក្រហម ($RR$) $\\times$ ស ($rr$) $\\rightarrow$ ផ្កាឈូក ($Rr$) និង $F_2$ ផ្តល់ $1 : 2 : 1$។
- **ការបង្កាត់ពិសោធន៍ (Test Cross) ៖** បង្កាត់ជាមួយអូម៉ូស៊ីហ្កូតអន់ ($aa$) ដើម្បីដឹងសេណូទីប។

## ៣. សង្ខេបមេរៀន
- តារាង Punnett ជួយគណនាប្រូបាបនៃសេណូទីប និងផេណូទីបក្នុងជំនាន់កូន។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 3 ៖ 1. ច្បាប់តំណពូជ (ទំព័រ 74–91)។`,
    body_en: `## 1. Mendelian Ratios
- **Monohybrid $F_2$ ($Aa \\times Aa$):** $3:1$ phenotypic, $1:2:1$ genotypic.
- **Dihybrid $F_2$ ($AaBb \\times AaBb$):** $9:3:3:1$ phenotypic ratio.

## 2. Incomplete Dominance & Test Cross (ScienceKH Original)
- **Incomplete dominance:** Heterozygotes show an intermediate phenotype ($1:2:1$ in $F_2$).
- **Test cross:** Cross with homozygous recessive ($aa$) to reveal unknown genotype.

## 3. Lesson Summary
- Punnett squares predict genetic inheritance probabilities accurately.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 3, Lesson 1 (pp. 74–91).`,
  },

  {
    id: "les-g11-bio-17",
    grade: 11,
    sort_order: 17,
    title_km: "ក្រូម៉ូសូម និងតំណពូជភ្ជាប់ភេទ (Chromosomes & Sex-Linked Traits)",
    title_en: "Chromosomes, Sex Determination & Sex-Linked Inheritance",
    summary_km: "ក្រូម៉ូសូមមនុស្ស ៤៦ (២៣ គូ) ការកំណត់ភេទ XX/XY តំណពូជភ្ជាប់ក្រូម៉ូសូម X និងជំងឺក្រូម៉ូសូម (Down Syndrome)",
    summary_en: "Human karyotype (46 chromosomes), XX/XY sex determination, X-linked hemophilia/color blindness, and trisomy 21",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-17" },
    body_km: `## ១. ក្រូម៉ូសូម និងការកំណត់ភេទ
- មនុស្សមានក្រូម៉ូសូម **$46$ ($23$ គូ)** ៖ $22$ គូជាអូតូសូម និង $1$ គូជាក្រូម៉ូសូមភេទ។
- **ស្ត្រី ($XX$)** បង្កើតអូវុលផ្ទុក $X$ ទាំងអស់; **បុរស ($XY$)** បង្កើតស្ពែមផ្ទុក $X$ ($50\\%$) និង $Y$ ($50\\%$)។

## ២. តំណពូជភ្ជាប់ក្រូម៉ូសូម $X$ និងបម្រែបម្រួល (ScienceKH Original)
- **ជំងឺភ្ជាប់ $X$ ៖** ខ្វាក់ពណ៌ និងជំងឺឈាមមិនកក (Hemophilia) កើតលើបុរសច្រើនជាងស្ត្រី ព្រោះបុរសមាន $X$ តែមួយ ($X^h Y$)។
- **រោគសញ្ញាដោន (Down Syndrome) ៖** មានក្រូម៉ូសូមគូទី $21$ ចំនួន $3$ (Trisomy 21, សរុប $47$ ក្រូម៉ូសូម)។

## ៣. សង្ខេបមេរៀន
- កូនប្រុសឬស្រីកើតឡើងដោយឱកាស $50\\%$ ស្មើគ្នា អាស្រ័យលើស្ពែម $X$ ឬ $Y$។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 3 ៖ 2. ក្រូម៉ូសូម (ទំព័រ 92–114)។`,
    body_en: `## 1. Karyotype & Sex Determination
- Humans have $46$ chromosomes ($22$ pairs of autosomes + $1$ sex pair: $XX$ female, $XY$ male).

## 2. X-Linked Traits & Trisomy 21 (ScienceKH Original)
- **X-linked recessive:** Color blindness and hemophilia affect males ($X^h Y$) more frequently.
- **Down syndrome:** Nondisjunction causes trisomy 21 ($47$ chromosomes).

## 3. Lesson Summary
- Chromosomal behavior during meiosis explains sex inheritance and genetic disorders.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 3, Lesson 2 (pp. 92–114).`,
  },

  {
    id: "les-g11-bio-18",
    grade: 11,
    sort_order: 18,
    title_km: "អាហារ និងសារធាតុចិញ្ចឹម (Food & Nutrients)",
    title_en: "Human Nutrition: Macronutrients, Vitamins & Energy",
    summary_km: "ក្រុមសារធាតុចិញ្ចឹមទាំង ៦ តម្លៃថាមពលនៃគ្លុយស៊ីត-ប្រូតេអ៊ីន-លីពីត និងជំងឺកង្វះវីតាមីន-ខនិជ",
    summary_en: "Six essential nutrient classes, caloric energy values (4-4-9 kcal/g), and vitamin/mineral deficiency disorders",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-18" },
    body_km: `## ១. សារធាតុចិញ្ចឹមទាំង ៦ ប្រភេទ
1. **គ្លុយស៊ីត ($4\\text{ kcal/g}$)** ៖ ប្រភពថាមពលចម្បង (បាយ នំប៉័ង)។
2. **ប្រូតេអ៊ីន ($4\\text{ kcal/g}$)** ៖ សាងសង់ និងជួសជុលកោសិកា (សាច់ ត្រី ស៊ុត សណ្តែក)។
3. **លីពីត ($9\\text{ kcal/g}$)** ៖ ប្រភពថាមពលខ្ពស់បំផុត (ប្រេង ខ្លាញ់)។
4. **វីតាមីន ខនិជ និងទឹក** ៖ ការពារជំងឺ និងជួយប្រតិកម្មមេតាបូលីស។

## ២. កង្វះវីតាមីន និងខនិជ (ScienceKH Original)
- ខ្វះ **វីតាមីន A** $\\rightarrow$ ខ្វាក់មាន់; ខ្វះ **វីតាមីន C** $\\rightarrow$ ហូរឈាមអញ្ចាញធ្មេញ (Scurvy); ខ្វះ **វីតាមីន D** $\\rightarrow$ ទន់ឆ្អឹង (Rickets); ខ្វះ **អ៊ីយ៉ូត (I)** $\\rightarrow$ ពកក (Goiter)។

## ៣. សង្ខេបមេរៀន
- អាហារមានតុល្យភាពត្រូវផ្សំពីក្រុមសារធាតុចិញ្ចឹមទាំង ៦ ក្នុងសមាមាត្រសមស្រប។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 4 ៖ 1. អាហារ (ទំព័រ 116–123)។`,
    body_en: `## 1. Six Essential Nutrients
- **Carbohydrates ($4\\text{ kcal/g}$)**, **Proteins ($4\\text{ kcal/g}$)**, **Lipids ($9\\text{ kcal/g}$)**, plus **Vitamins, Minerals, and Water**.

## 2. Deficiency Diseases (ScienceKH Original)
- Vitamin A $\\rightarrow$ night blindness; Vitamin C $\\rightarrow$ scurvy; Vitamin D $\\rightarrow$ rickets; Iodine $\\rightarrow$ goiter.

## 3. Lesson Summary
- A balanced diet supplies energy, building blocks, and protective micronutrients.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 4, Lesson 1 (pp. 116–123).`,
  },

  {
    id: "les-g11-bio-19",
    grade: 11,
    sort_order: 19,
    title_km: "ការរំលាយអាហាររបស់មនុស្ស (Human Digestion)",
    title_en: "Human Digestive System: Enzymes & Intestinal Absorption",
    summary_km: "ការរំលាយមេកានិច និងគីមីក្នុងមាត់ ក្រពះ ពោះវៀនតូច អង់ស៊ីមអាមីឡាស-ប៉ិបស៊ីន-លីប៉ាស និងការស្រូបតាមវីឡុស",
    summary_en: "Mechanical vs chemical digestion across mouth, stomach, and small intestine, digestive enzymes, bile, and villi absorption",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-19" },
    body_km: `## ១. ដំណើរការរំលាយអាហារតាមសរីរាង្គ
1. **មាត់ ៖** ធ្មេញទំពា និង **អាមីឡាសទឹកមាត់** បំប្លែងអាមីដុង $\\rightarrow$ ម៉ាល់តូស។
2. **ក្រពះ ៖** អាស៊ីត $\\text{HCl}$ ($\\text{pH} \\approx 2$) សម្លាប់មេរោគ និង **ប៉ិបស៊ីន** រំលាយប្រូតេអ៊ីន $\\rightarrow$ ប៉ិបទីត។
3. **ពោះវៀនតូច ៖** ទឹកប្រមាត់ (ពីថ្លើម) បំបែកខ្លាញ់ជាដំណក់តូចៗ; អង់ស៊ីមលំពែងបញ្ចប់ការរំលាយ ៖
   - គ្លុយស៊ីត $\\rightarrow$ **គ្លុយកូស**
   - ប្រូតេអ៊ីន $\\rightarrow$ **អាស៊ីតអាមីណេ**
   - លីពីត $\\rightarrow$ **អាស៊ីតខ្លាញ់ + គ្លីសេរ៉ុល**

## ២. ការស្រូបអាហារ (Villi) (ScienceKH Original)
ពោះវៀនតូចមានរោមស្រូប (**វីឡុស Villi**) រាប់លានដើម្បីបង្កើនផ្ទៃស្រូបយកសារធាតុចិញ្ចឹមចូលទៅក្នុងឈាម និងទឹករងៃ។

## ៣. សង្ខេបមេរៀន
- ការរំលាយ និងការស្រូបសារធាតុចិញ្ចឹមភាគច្រើនកើតឡើងនៅក្នុង **ពោះវៀនតូច**។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 4 ៖ 2. ការរំលាយអាហារ (ទំព័រ 124–136)។`,
    body_en: `## 1. Digestive Enzymes by Organ
- **Mouth:** Salivary amylase breaks starch to maltose.
- **Stomach:** $\\text{HCl}$ and pepsin digest proteins into peptides.
- **Small Intestine:** Bile emulsifies fats; pancreatic enzymes yield glucose, amino acids, fatty acids, and glycerol.

## 2. Absorption via Villi (ScienceKH Original)
Finger-like **villi** maximize surface area in the small intestine for nutrient absorption into blood and lymph.

## 3. Lesson Summary
- Most chemical digestion and nutrient absorption occur in the small intestine.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 4, Lesson 2 (pp. 124–136).`,
  },

  {
    id: "les-g11-bio-20",
    grade: 11,
    sort_order: 20,
    title_km: "បណ្ដូរឧស្ម័នរបស់សត្វ (Gas Exchange in Animals)",
    title_en: "Animal Gas Exchange: Gills, Tracheae & Human Alveoli",
    summary_km: "ផ្លូវដង្ហើមសត្វ (ស្បែក ស្រកី បំពង់ខ្យល់ សួត) យន្តការដកដង្ហើមចេញ-ចូល និងបណ្ដូរឧស្ម័ន O₂/CO₂ នៅថង់សួត",
    summary_en: "Respiratory surfaces (skin, gills, tracheae, lungs), diaphragm ventilation mechanics, and alveolar O₂/CO₂ diffusion",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-20" },
    body_km: `## ១. សរីរាង្គដង្ហើមរបស់សត្វ
- **ជន្លេន ៖** ស្បែកសើម; **សត្វល្អិត ៖** បំពង់ខ្យល់ (Tracheae); **ត្រី ៖** ស្រកី (Gills, លំហូរបញ្ច្រាស Countercurrent); **មនុស្ស ៖** សួត។

## ២. បណ្ដូរឧស្ម័ននៅថង់សួតមនុស្ស (ScienceKH Original)
- **ដកដង្ហើមចូល ៖** សន្ទះទ្រូង (Diaphragm) កន្ត្រាក់ទាញចុះក្រោម ទ្រូងរីក សម្ពាធក្នុងសួតថយចុះ ខ្យល់ហូរចូល។
- **ថង់សួត (Alveoli) ៖** $\\text{O}_2$ សាយចូលឈាមទៅភ្ជាប់នឹង **អេម៉ូក្លូប៊ីន**; $\\text{CO}_2$ សាយពីឈាមចេញទៅថង់សួត។

## ៣. សង្ខេបមេរៀន
- គ្រប់ផ្ទៃបណ្ដូរឧស្ម័នត្រូវតែ **ស្តើង សើម និងមានផ្ទៃក្រឡាធំ** ដើម្បីងាយស្រួលបន្សាយ។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 5 ៖ 1. បណ្ដូរឧស្ម័នរបស់សត្វ (ទំព័រ 138–149)។`,
    body_en: `## 1. Respiratory Surfaces
- Earthworms use moist skin, insects use tracheae, fish use countercurrent gills, and mammals use lungs.

## 2. Human Breathing & Alveoli (ScienceKH Original)
- Inhalation occurs as the diaphragm contracts downward, lowering thoracic pressure.
- At **alveoli**, $\\text{O}_2$ diffuses into blood (binding hemoglobin) while $\\text{CO}_2$ diffuses out.

## 3. Lesson Summary
- Efficient gas exchange requires thin, moist, high-surface-area membranes.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 5, Lesson 1 (pp. 138–149).`,
  },

  {
    id: "les-g11-bio-21",
    grade: 11,
    sort_order: 21,
    title_km: "ការបញ្ចេញចោល និងតម្រងនោម (Excretion & Kidneys)",
    title_en: "Excretion: Nitrogenous Wastes & Nephron Filtration",
    summary_km: "កាកសំណល់អាសូត (NH₃, អ៊ុយរ៉េ, អាស៊ីតអ៊ុយរិក) រចនាសម្ព័ន្ធតម្រងនោម និងដំណាក់កាលទាំង ៣ នៃណេផ្រុង",
    summary_en: "Nitrogenous wastes (ammonia, urea, uric acid) and nephron urine formation: filtration, reabsorption, and secretion",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-21" },
    body_km: `## ១. កាកសំណល់អាសូត
- **អាម៉ូញ៉ាក់ ($\\text{NH}_3$) ៖** ពុលខ្លាំង (ត្រី); **អ៊ុយរ៉េ (Urea) ៖** ថនិកសត្វ (មនុស្ស); **អាស៊ីតអ៊ុយរិក ៖** បក្សី និងល្មូន (សន្សំទឹក)។

## ២. ណេផ្រុង (Nephron) ក្នុងតម្រងនោម (ScienceKH Original)
ណេផ្រុងបង្កើតទឹកនោមតាម ៣ ដំណាក់កាល ៖
1. **ការច្រោះ (Filtration) ៖** នៅក្លូមេរុល ច្រោះទឹក អ៊ុយរ៉េ គ្លុយកូស អំបិលចូលបំពង់។
2. **ការស្រូបឡើងវិញ (Reabsorption) ៖** ស្រូបយកគ្លុយកូស $100\\%$ និងទឹក-អំបិលចាំបាច់ត្រឡប់ចូលឈាម។
3. **ការបញ្ចេញ (Secretion) ៖** បញ្ចេញអ៊ីយ៉ុង $\\text{H}^+$ និងជាតិពុលបន្ថែមទៅក្នុងទឹកនោម។

## ៣. សង្ខេបមេរៀន
- តម្រងនោមច្រោះឈាម បញ្ចេញអ៊ុយរ៉េ និងរក្សាតុល្យភាពទឹក-អំបិលក្នុងខ្លួន។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 5 ៖ 2. ការបញ្ចេញចោល (ទំព័រ 150–162)។`,
    body_en: `## 1. Nitrogenous Wastes
- Aquatic animals excrete toxic $\\text{NH}_3$, mammals excrete **urea**, and birds/reptiles excrete water-conserving **uric acid**.

## 2. Nephron Function (ScienceKH Original)
1. **Filtration** at the glomerulus.
2. **Reabsorption** of glucose, water, and needed ions.
3. **Secretion** of excess $\\text{H}^+$ and wastes into urine.

## 3. Lesson Summary
- Kidneys filter blood via millions of nephrons to excrete urea and regulate water balance.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 5, Lesson 2 (pp. 150–162).`,
  },

  {
    id: "les-g11-bio-22",
    grade: 11,
    sort_order: 22,
    title_km: "របត់ឈាម និងភាពស៊ាំ (Circulation & Immunity)",
    title_en: "Circulatory System, Heart, Blood & Immune Defenses",
    summary_km: "បេះដូង ៤ ថត របត់ឈាមតូច-ធំ សមាសធាតុឈាម (គោលិកាក្រហម ស ប្លាកែត) ក្រុមឈាម ABO និងភាពស៊ាំ",
    summary_en: "Four-chambered heart, pulmonary vs systemic circulation, blood cells, ABO blood groups, and innate/adaptive immunity",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-22" },
    body_km: `## ១. បេះដូង និងរបត់ឈាម
- បេះដូងមនុស្សមាន **$4$ ថត** (ថតលើ $2$ ថតក្រោម $2$) ។
- **របត់ឈាមតូច (សួត) ៖** ថតក្រោមស្តាំ $\\rightarrow$ សួត (ទទួល $\\text{O}_2$) $\\rightarrow$ ថតលើឆ្វេង។
- **របត់ឈាមធំ (សារពាង្គកាយ) ៖** ថតក្រោមឆ្វេង $\\rightarrow$ អាអ័រត $\\rightarrow$ គ្រប់កោសិកា $\\rightarrow$ ថតលើស្តាំ។

## ២. ឈាម និងប្រព័ន្ធការពារ (ScienceKH Original)
- **គោលិកាក្រហម ៖** ដឹកនាំ $\\text{O}_2$; **គោលិកាស ៖** កម្ទេចមេរោគ និងផលិតអង់ទីគ័រ; **ប្លាកែត ៖** ធ្វើឱ្យឈាមកក។
- **ក្រុមឈាម ABO ៖** ក្រុម $O$ ជាអ្នកឱ្យសកល; ក្រុម $AB$ ជាអ្នកទទួលសកល។

## ៣. សង្ខេបមេរៀន
- ឈាមដឹកនាំអុកស៊ីសែន សារធាតុចិញ្ចឹម អ័រម៉ូន និងការពាររាងកាយពីមេរោគ។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 6 ៖ 1. របត់ឈាមនិងភាពស៊ាំ (ទំព័រ 164–185)។`,
    body_en: `## 1. Heart & Double Circulation
- **Pulmonary circuit:** Right ventricle $\\rightarrow$ lungs $\\rightarrow$ left atrium.
- **Systemic circuit:** Left ventricle $\\rightarrow$ body $\\rightarrow$ right atrium.

## 2. Blood Components & Immunity (ScienceKH Original)
- Red blood cells transport $\\text{O}_2$; white blood cells fight pathogens; platelets clot blood.
- Type $O$ is the universal RBC donor; type $AB$ is the universal recipient.

## 3. Lesson Summary
- The circulatory and immune systems work together to transport substances and defend against infection.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 6, Lesson 1 (pp. 164–185).`,
  },

  {
    id: "les-g11-bio-23",
    grade: 11,
    sort_order: 23,
    title_km: "ថេរលំនឹងនៃសារពាង្គកាយ (Homeostasis)",
    title_en: "Homeostasis: Thermoregulation, Osmoregulation & Blood Glucose",
    summary_km: "យន្តការត្រឡប់អវិជ្ជមាន ការរក្សាសីតុណ្ហភាព $37^\\circ\\text{C}$ ការរក្សាជាតិទឹកដោយ ADH និងជាតិស្ករដោយអាំងស៊ុយលីន",
    summary_en: "Negative feedback loops maintaining core temperature ($37^\\circ\\text{C}$), ADH osmoregulation, and insulin/glucagon balance",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-23" },
    body_km: `## ១. គោលការណ៍ថេរលំនឹង (Homeostasis)
**ថេរលំនឹង** គឺជាការរក្សាបរិស្ថានខាងក្នុងសារពាង្គកាយឱ្យថេរ តាមរយៈ **យន្តការត្រឡប់អវិជ្ជមាន (Negative Feedback)** ។

## ២. ឧទាហរណ៍សំខាន់ៗទាំង ៣ (ScienceKH Original)
1. **សីតុណ្ហភាព ($37^\\circ\\text{C}$) ៖** ក្តៅ $\\rightarrow$ បែកញើស + សរសៃឈាមរីក; ត្រជាក់ $\\rightarrow$ ញ័រសាច់ដុំ + សរសៃឈាមរួម។
2. **តុល្យភាពទឹក ៖** ខ្វះទឹក $\\rightarrow$ អ៊ីប៉ូភីសបញ្ចេញ **អ័រម៉ូន ADH** ឱ្យតម្រងនោមស្រូបទឹកឡើងវិញ។
3. **ជាតិស្ករក្នុងឈាម ៖** អាំងស៊ុយលីនបញ្ចុះស្ករ; គ្លុយកាកុងបង្កើនស្ករ។

## ៣. សង្ខេបមេរៀន
- ប្រព័ន្ធប្រសាទ និងប្រព័ន្ធអង់ដូគ្រីនសហការគ្នារក្សាថេរលំនឹង។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 6 ៖ 2. ថេរលំនឹង (ទំព័រ 186–194)។`,
    body_en: `## 1. Negative Feedback
Homeostasis maintains stable internal conditions despite external fluctuations.

## 2. Three Key Examples (ScienceKH Original)
- **Thermoregulation ($37^\\circ\\text{C}$):** Sweating/vasodilation vs shivering/vasoconstriction.
- **Osmoregulation:** **ADH** increases kidney water reabsorption when dehydrated.
- **Glucose:** Insulin and glucagon maintain blood sugar.

## 3. Lesson Summary
- Nervous and hormonal feedback loops preserve internal physiological stability.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 6, Lesson 2 (pp. 186–194).`,
  },

  {
    id: "les-g11-bio-24",
    grade: 11,
    sort_order: 24,
    title_km: "ជាលិការុក្ខជាតិ (Plant Tissues)",
    title_en: "Vascular Plant Tissues: Meristematic, Dermal, Ground & Vascular",
    summary_km: "ជាលិកាលូតលាស់ ជាលិកាការពារ (អេពីឌែម) ជាលិកាទ្រទ្រង់ (ប៉ារ៉ង់ស៊ីម កូឡង់ស៊ីម ស្ក្លេរ៉ង់ស៊ីម) និងសរសៃនាំ",
    summary_en: "Apical/lateral meristems, epidermis with stomata, parenchyma/collenchyma/sclerenchyma ground tissues, and xylem/phloem",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-24" },
    body_km: `## ១. ក្រុមជាលិការុក្ខជាតិទាំង ៤
1. **ជាលិកាលូតលាស់ (Meristematic) ៖** ចែកខ្លួនបង្កើតកោសិកាថ្មី (ចុងឫស ចុងដើម កាំប៊ីយ៉ូម)។
2. **ជាលិកាការពារ (Dermal) ៖** អេពីឌែម និងស្តូម៉ាត ការពារការបាត់បង់ទឹក។
3. **ជាលិកាមូលដ្ឋាន (Ground) ៖** ប៉ារ៉ង់ស៊ីម (រស្មីសំយោគ/ស្តុក) កូឡង់ស៊ីម និងស្ក្លេរ៉ង់ស៊ីម (ទ្រទ្រង់)។
4. **ជាលិកានាំ (Vascular) ៖** ស៊ីឡែម (ទឹក) និងផ្លូអែម (អាហារ)។

## ២. លក្ខណៈពិសេសនៃជាលិកានាំ (ScienceKH Original)
កោសិកាស៊ីឡែមជាកោសិកាស្លាប់មានជញ្ជាំងលីញីនរឹងមាំ ឯកោសិកាផ្លូអែមជាកោសិការស់មានកោសិកាអម។

## ៣. សង្ខេបមេរៀន
- ជាលិកាទាំង ៤ ធ្វើឱ្យរុក្ខជាតិមានសរសៃនាំអាចរស់នៅលើដីគោកបានល្អ។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 7 ៖ 1. ជាលិការុក្ខជាតិ (ទំព័រ 196–203)។`,
    body_en: `## 1. Four Plant Tissue Systems
- **Meristematic:** Actively dividing growth zones. **Dermal:** Epidermis & cuticle.
- **Ground:** Parenchyma, collenchyma, sclerenchyma. **Vascular:** Xylem & phloem.

## 2. Xylem vs Phloem Cells (ScienceKH Original)
Xylem vessels are dead, lignified tubes; phloem sieve-tube elements are living and supported by companion cells.

## 3. Lesson Summary
- Specialized tissues enable vascular plants to grow tall and thrive on land.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 7, Lesson 1 (pp. 196–203).`,
  },

  {
    id: "les-g11-bio-25",
    grade: 11,
    sort_order: 25,
    title_km: "រចនាសម្ព័ន្ធ និងនាទីនៃឫស (Roots)",
    title_en: "Plant Roots: Taproot vs Fibrous, Anatomy & Water Uptake",
    summary_km: "ប្រភេទឫសកែវ និងឫសស្ញែ រចនាសម្ព័ន្ធកាត់ទទឹងឫស (រោមជញ្ជក់ ក័រតិច អង់ដូឌែម ស៊ីឡាំងកណ្តាល) និងការស្រូបទឹក",
    summary_en: "Taproot vs fibrous root systems, root cap, root hairs, cortex, endodermis (Casparian strip), and mineral uptake",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-25" },
    body_km: `## ១. ប្រភេទឫស និងតំបន់លូតលាស់
- **ឫសកែវ (Taproot) ៖** រុក្ខជាតិឌីកូទីលេដូន (ស្វាយ សណ្តែក)។
- **ឫសស្ញែ (Fibrous Root) ៖** រុក្ខជាតិម៉ូណូកូទីលេដូន (ស្រូវ ពោត ស្មៅ)។
- **មួកឫស (Root Cap) ៖** ការពារចុងឫសពេលចាក់ចូលដី។

## ២. ផ្លូវស្រូបទឹករបស់ឫស (ScienceKH Original)
$$\\text{រោមជញ្ជក់} \\xrightarrow{\\text{អូស្មូស}} \\text{ក័រតិច} \\rightarrow \\text{អង់ដូឌែម} \\rightarrow \\text{ស៊ីឡែម}$$

## ៣. សង្ខេបមេរៀន
- រោមជញ្ជក់ (Root Hairs) បង្កើនផ្ទៃស្រូបទឹក និងអំបិលខនិជពីដីយ៉ាងខ្លាំង។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 7 ៖ 2. ឫស (ទំព័រ 204–211)។`,
    body_en: `## 1. Root Systems & Zones
- **Taproots** characterize dicots; **fibrous roots** characterize monocots.
- The **root cap** shields the apical meristem as the root penetrates soil.

## 2. Water Uptake Pathway (ScienceKH Original)
$$\\text{Root Hairs} \\xrightarrow{\\text{Osmosis}} \\text{Cortex} \\rightarrow \\text{Endodermis} \\rightarrow \\text{Xylem}$$

## 3. Lesson Summary
- Roots anchor the plant and absorb water and minerals via root hairs.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 7, Lesson 2 (pp. 204–211).`,
  },

  {
    id: "les-g11-bio-26",
    grade: 11,
    sort_order: 26,
    title_km: "រចនាសម្ព័ន្ធដើម និងស្លឹក (Stems & Leaves)",
    title_en: "Stems & Leaves: Vascular Bundles, Stomata & Mesophyll",
    summary_km: "ការរៀបចំបាច់សរសៃនាំក្នុងដើមម៉ូណូកូត-ឌីកូត រចនាសម្ព័ន្ធស្លឹក ប៉ារ៉ង់ស៊ីមបង្គោល-ស្ពោត និងស្តូម៉ាត",
    summary_en: "Monocot scattered vs dicot ringed vascular bundles, leaf palisade/spongy mesophyll, and guard-cell stomatal regulation",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-26" },
    body_km: `## ១. ដើមម៉ូណូកូទីលេដូន និងឌីកូទីលេដូន
- **ដើមម៉ូណូកូត ៖** បាច់សរសៃនាំរាយប៉ាយពាសពេញដើម។
- **ដើមឌីកូត ៖** បាច់សរសៃនាំតម្រៀប **ជារង្វង់** មានកាំប៊ីយ៉ូមសម្រាប់រីកទទឹង។

## ២. រចនាសម្ព័ន្ធស្លឹក និងស្តូម៉ាត (ScienceKH Original)
- **ប៉ារ៉ង់ស៊ីមបង្គោល (Palisade Mesophyll) ៖** ផ្ទុកក្លរ៉ូប្លាសច្រើនបំផុតសម្រាប់រស្មីសំយោគ។
- **ប៉ារ៉ង់ស៊ីមស្ពោត (Spongy Mesophyll) ៖** មានចន្លោះខ្យល់សម្រាប់បណ្ដូរ $\\text{CO}_2$ និង $\\text{O}_2$។
- **ស្តូម៉ាត (Stomata) ៖** បើកនៅពេលថ្ងៃដើម្បីស្រូប $\\text{CO}_2$ និងបញ្ចេញចំហាយទឹក។

## ៣. សង្ខេបមេរៀន
- ដើមទ្រទ្រង់ និងដឹកនាំ; ស្លឹកជាសរីរាង្គចម្បងសម្រាប់រស្មីសំយោគ និងរំភាយទឹក។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 7 ៖ 3. ដើមនិងស្លឹក (ទំព័រ 212–224)។`,
    body_en: `## 1. Monocot vs Dicot Stems
- **Monocots:** Scattered vascular bundles. **Dicots:** Vascular bundles arranged in a ring with cambium.

## 2. Leaf Anatomy & Stomata (ScienceKH Original)
- **Palisade mesophyll** performs peak photosynthesis; **spongy mesophyll** facilitates gas diffusion through **stomata**.

## 3. Lesson Summary
- Stems transport and support; leaves optimize light capture and gas exchange.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 7, Lesson 3 (pp. 212–224).`,
  },

  {
    id: "les-g11-bio-27",
    grade: 11,
    sort_order: 27,
    title_km: "ការប្រយុទ្ធប្រឆាំងនឹងជំងឺ (Fighting Disease)",
    title_en: "Pathogens, Infectious Diseases, Vaccines & Antibiotics",
    summary_km: "ភ្នាក់ងារបង្កជំងឺ (វីរុស បាក់តេរី ផ្សិត ប៉ារ៉ាស៊ីត) វិធីឆ្លង វ៉ាក់សាំងបង្ការ និងការប្រើប្រាស់ថ្នាំផ្សះឱ្យបានត្រឹមត្រូវ",
    summary_en: "Pathogen classes (viruses, bacteria, fungi, parasites), transmission routes, vaccination, and antibiotic resistance prevention",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-27" },
    body_km: `## ១. ភ្នាក់ងារបង្កជំងឺ (Pathogens)
- **វីរុស ៖** ផ្តាសាយ គ្រុនឈាម កូវីដ-១៩ ជំងឺអេដស៍ (**ថ្នាំផ្សះមិនអាចសម្លាប់វីរុសបានទេ!**)។
- **បាក់តេរី ៖** របេង អាសន្នរោគ តេតាណូស (ព្យាបាលដោយ **ថ្នាំផ្សះ Antibiotics**)។
- **ប៉ារ៉ាស៊ីត ៖** គ្រុនចាញ់ (មូសដែកគោលជាភ្នាក់ងារចម្លង)។

## ២. ការបង្ការ និងភាពស៊ាំនឹងថ្នាំផ្សះ (ScienceKH Original)
- **វ៉ាក់សាំង ៖** ជំរុញប្រព័ន្ធភាពស៊ាំឱ្យបង្កើតអង់ទីគ័រ និងកោសិកាចងចាំទុកជាមុន។
- **កុំប្រើថ្នាំផ្សះផ្តេសផ្តាស ៖** ការផឹកថ្នាំផ្សះមិនគ្រប់កម្រិតបង្កើតជា **បាក់តេរីស៊ាំថ្នាំ**។

## ៣. សង្ខេបមេរៀន
- អនាម័យ ទឹកស្អាត វ៉ាក់សាំង និងការប្រើថ្នាំតាមវេជ្ជបញ្ជា គឺជាខែលការពារជំងឺដ៏មានប្រសិទ្ធភាព។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 8 ៖ 1. ការប្រយុទ្ធប្រឆាំងនឹងជំងឺ (ទំព័រ 226–237)។`,
    body_en: `## 1. Pathogens
- **Viruses:** Influenza, dengue, HIV (unaffected by antibiotics).
- **Bacteria:** Tuberculosis, cholera (treated with **antibiotics**).
- **Parasites:** Malaria (*Plasmodium* via *Anopheles* mosquitoes).

## 2. Prevention & Resistance (ScienceKH Original)
- Vaccines prime immunological memory; completing prescribed antibiotics prevents bacterial resistance.

## 3. Lesson Summary
- Hygiene, vaccination, and responsible antibiotic use protect public health.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 8, Lesson 1 (pp. 226–237).`,
  },

  {
    id: "les-g11-bio-28",
    grade: 11,
    sort_order: 28,
    title_km: "អាហារ និងសុខភាព (Nutrition & Health)",
    title_en: "Nutrition, Health, BMI & Lifestyle Disease Prevention",
    summary_km: "តុល្យភាពអាហារតាមវ័យ ការគណនាសន្ទស្សន៍ម៉ាសរាងកាយ BMI និងការបង្ការជំងឺទឹកនោមផ្អែម-សម្ពាធឈាម",
    summary_en: "Balanced dietary planning, Body Mass Index (BMI) calculation, food safety, and preventing diabetes and hypertension",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g11-bio-28" },
    body_km: `## ១. សន្ទស្សន៍ម៉ាសរាងកាយ (BMI)
$$\\text{BMI} = \\frac{\\text{ម៉ាស (kg)}}{\\text{កម្ពស់ (m)}^2}$$
- ធម្មតាសម្រាប់មនុស្សពេញវ័យអាស៊ី ៖ $18.5 - 22.9\\text{ kg/m}^2$។

## ២. ការបង្ការជំងឺមិនឆ្លង (ScienceKH Original)
- កាត់បន្ថយ **ស្ករ អំបិល និងខ្លាញ់ឆ្អែត** ដើម្បីបង្ការជំងឺទឹកនោមផ្អែម លើសឈាម និងជំងឺបេះដូង។
- បរិភោគបន្លែ ផ្លែឈើ សាច់-ត្រីសម្បូរប្រូតេអ៊ីន និងហាត់ប្រាណទៀងទាត់។

## ៣. សង្ខេបមេរៀន
- អាហារូបត្ថម្ភល្អ សុវត្ថិភាពចំណីអាហារ និងលំហាត់ប្រាណធានាសុខភាពរឹងមាំ។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូក 8 ៖ 2. អាហារនិងសុខភាព (ទំព័រ 238–247)។`,
    body_en: `## 1. Body Mass Index (BMI)
$$\\text{BMI} = \\frac{\\text{mass (kg)}}{\\text{height (m)}^2}$$

## 2. Preventing Non-Communicable Diseases (ScienceKH Original)
- Limiting excess sugar, salt, and saturated fats reduces risks of type 2 diabetes, hypertension, and cardiovascular disease.

## 3. Lesson Summary
- Balanced nutrition, food hygiene, and regular exercise sustain lifelong health.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 Biology (2020) — Chapter 8, Lesson 2 (pp. 238–247).`,
  },
];
