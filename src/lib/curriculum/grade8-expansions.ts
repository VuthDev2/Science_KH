// ==============================================================================
// ScienceKH — Grade 8 Official MoEYS Curriculum Expansion Pack
// Covers new lessons, hands-on practice blocks, and unit mastery checkpoints
// ==============================================================================

import { CuratedLesson, SUBJECT_METADATA } from "./types";

export const GRADE_8_EXPANSION_LESSONS: CuratedLesson[] = [
  // --------------------------------------------------------------------------
  // GRADE 8 MATHEMATICS — UNIT 1 EXPANSIONS
  // --------------------------------------------------------------------------
  {
    id: "les-g8-math-11",
    grade: 8,
    sort_order: 2,
    title_km: "ស្វ័យគុណនិទស្សន្តគត់ និងទម្រង់វិទ្យាសាស្ត្រ",
    title_en: "Integer Exponents & Scientific Notation",
    summary_km: "ក្បួនស្វ័យគុណ aᵐ·aⁿ, (aᵐ)ⁿ, និទស្សន្តសូន្យ a⁰=1, និទស្សន្តអវិជ្ជមាន a⁻ⁿ និងទម្រង់វិទ្យាសាស្ត្រ a×10ⁿ",
    summary_en: "Power laws (product, quotient, zero, negative exponents) and standard scientific notation",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-11" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- អនុវត្ត **ក្បួនស្វ័យគុណនិទស្សន្តគត់** ទាំងវិជ្ជមាន សូន្យ និងអវិជ្ជមាន។
- សរសេរចំនួនធំខ្លាំង ឬតូចខ្លាំងជា **ទម្រង់វិទ្យាសាស្ត្រ ($a \\times 10^n$)** ដែល $1 \\le |a| < 10$។

## ២. រូបមន្តស្វ័យគុណគ្រឹះ ($a, b \\neq 0$)
1. $a^m \\cdot a^n = a^{m+n}$ និង $\\frac{a^m}{a^n} = a^{m-n}$
2. $(a^m)^n = a^{m \\cdot n}$ និង $(ab)^n = a^n b^n$
3. $a^0 = 1$ និង $a^{-n} = \\frac{1}{a^n}$ *(ឧ. $2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$ — លទ្ធផលមិនមែនអវិជ្ជមានទេ!)*

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** $5^0 + 3^{-2} = 1 + \\frac{1}{9} = \\frac{10}{9}$។
2. **(មធ្យម):** សរសេរជាទម្រង់វិទ្យាសាស្ត្រ៖ $0.00045 = 4.5 \\times 10^{-4}$; $380{,}000 = 3.8 \\times 10^5$។
3. **(កម្រិតខ្ពស់):** សម្រួល $A = \\frac{2^5 \\times (2^{-2})^3}{2^{-3}} = \\frac{2^5 \\times 2^{-6}}{2^{-3}} = 2^{5-6-(-3)} = 2^2 = 4$!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- គិតថា $2^{-3} = -6$ ឬ $-8$ — និទស្សន្តអវិជ្ជមានបង្ហាញពី **ចម្រាស ($1/a^n$)** មិនមែនសញ្ញាដកមុខចំនួនទេ!
- គិតថា $5^0 = 0$ — គ្រប់ចំនួនខុសពីសូន្យស្វ័យគុណ $0$ ស្មើ **$1$**!`,
    body_en: `## Integer Exponents & Scientific Notation
Applies product, quotient, power-of-power, zero ($a^0=1$), and negative ($a^{-n}=1/a^n$) laws alongside scientific notation $a \\times 10^n$.`,
  },
  {
    id: "les-g8-math-01-p1",
    grade: 8,
    sort_order: 2.5,
    title_km: "លំហាត់អនុវត្ត ៖ ទសភាគខួប ស្វ័យគុណ និងទម្រង់វិទ្យាសាស្ត្រ",
    title_en: "Practice: Repeating Decimals, Exponents & Scientific Notation",
    summary_km: "ហ្វឹកហាត់បំប្លែងទសភាគខួប បញ្ជាក់សនិទាន-អសនិទាន និងគណនាកន្សោមស្វ័យគុណ",
    summary_en: "Hands-on drills converting repeating decimals, simplifying exponent expressions, and scientific notation math",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-01-p1" },
    body_km: `## ១. តារាងរំលឹកល្បិចគណនា
- **ទសភាគខួប $0.\\overline{abc}$៖** មាន $k$ ខ្ទង់ខួប ចែកនឹងលេខ $9$ ចំនួន $k$ ខ្ទង់ (ឧ. $0.\\overline{18} = \\frac{18}{99} = \\frac{2}{11}$)!
- **ទម្រង់វិទ្យាសាស្ត្រ៖** រំកិលក្បៀសទៅ **ឆ្វេង (+)** ឬទៅ **ស្តាំ (-)** ឱ្យនៅសល់មុខក្បៀសតែ ១ ខ្ទង់ ($1 \\le a < 10$)។

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** $0.\\overline{7} = \\frac{7}{9}$; $4 \\times 10^{-3} = 0.004$។
2. **(មធ្យម):** $(3 \\times 10^5) \\times (2 \\times 10^{-2}) = (3 \\times 2) \\times 10^{5-2} = 6 \\times 10^3 = 6{,}000$។
3. **(កម្រិតខ្ពស់):** គណនា $\\frac{4^3 \\times 8^{-2}}{2^{-4}} = \\frac{(2^2)^3 \\times (2^3)^{-2}}{2^{-4}} = \\frac{2^6 \\times 2^{-6}}{2^{-4}} = 2^{0 - (-4)} = 2^4 = 16$!`,
    body_en: `## Practice: Exponents & Rational Conversions
Builds fluency rewriting powers with a common prime base and performing scientific notation multiplication/division.`,
  },
  {
    id: "les-g8-math-12",
    grade: 8,
    sort_order: 3,
    title_km: "ទំហំសមាមាត្រ ភាគរយ និងអត្រាការប្រាក់",
    title_en: "Proportions, Percentages & Interest Math",
    summary_km: "សមាមាត្រត្រង់-ច្រាស ការបញ្ចុះតម្លៃ ពន្ធ VAT ការប្រាក់សាមញ្ញ និងការប្រាក់សមាស",
    summary_en: "Direct/inverse proportion, successive discounts, commercial markups, and simple/compound interest",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-12" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បែងចែក **សមាមាត្រផ្ទាល់ (Direct: $\\frac{y}{x} = k$)** និង **សមាមាត្រច្រាស (Inverse: $x \\cdot y = k$)**។
- គណនា **ភាគរយបញ្ចុះតម្លៃ-ឡើងថ្លៃ** និង **ការប្រាក់សាមញ្ញ ($I = P r t$)**។

## ២. រូបមន្តស្នូល
- **សមាមាត្រច្រាស៖** កម្មករ $n_1$ ធ្វើក្នុង $t_1$ ថ្ងៃ $\\implies n_1 t_1 = n_2 t_2$ *(មនុស្សកាន់តែច្រើន ថ្ងៃធ្វើកាន់តែតិច!)*
- **បញ្ចុះតម្លៃ $p\\%$៖** $\\text{តម្លៃថ្មី} = P_0 \\times (1 - \\frac{p}{100})$
- **ការប្រាក់សាមញ្ញ៖** $I = P \\cdot r \\cdot t$ និង **សមាស $n$ ឆ្នាំ៖** $A = P(1 + r)^n$

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** កាតាបតម្លៃ $80{,}000\\text{ ៛}$ បញ្ចុះ $25\\%$ $\\implies$ ថ្លៃថ្មី $= 80{,}000 \\times 0.75 = 60{,}000\\text{ ៛}$។
2. **(មធ្យម):** កម្មករ $6$ នាក់សង់របងក្នុង $10$ ថ្ងៃ។ តើកម្មករ $15$ នាក់ធ្វើប៉ុន្មានថ្ងៃ? $6 \\times 10 = 15 \\times t_2 \\implies t_2 = \\frac{60}{15} = 4$ ថ្ងៃ!
3. **(កម្រិតខ្ពស់):** ផ្ញើប្រាក់ $1{,}000\\$$ ការប្រាក់ $10\\%$ ក្នុង ១ ឆ្នាំ (ការប្រាក់សមាស) រយៈពេល $2$ ឆ្នាំ៖ $A = 1{,}000(1.1)^2 = 1{,}000(1.21) = 1{,}210\\$$!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ប្រើវិធីកែងផ្ទាល់ច្រឡំក្នុងចំណោទសមាមាត្រច្រាស (គិតថាកម្មករកាន់តែច្រើន ថ្ងៃកាន់តែច្រើន)!
- ឡើងថ្លៃ $20\\%$ រួចបញ្ចុះ $20\\%$ **មិនត្រឡប់ទៅតម្លៃដើម $100\\%$ វិញទេ** ($1.2 \\times 0.8 = 0.96 = 96\\%$)!`,
    body_en: `## Proportions & Interest
Distinguishes direct ($y/x=k$) from inverse ($xy=k$) variation and computes sequential percentage changes plus simple/compound interest.`,
  },
  {
    id: "les-g8-math-12-p1",
    grade: 8,
    sort_order: 3.5,
    title_km: "លំហាត់អនុវត្ត ៖ ចំណោទសមាមាត្រ បញ្ចុះតម្លៃ និងការប្រាក់",
    title_en: "Practice: Ratios, Commercial Percentages & Interest",
    summary_km: "ដោះស្រាយចំណោទសមាមាត្រច្រាស បញ្ចុះតម្លៃ ២ ដង និងគណនាការប្រាក់ធនាគារ",
    summary_en: "Drills inverse speed/worker variation, double discounts, and compound bank interest scenarios",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-12-p1" },
    body_km: `## ១. គន្លឹះភាគរយ ២ តង់
- បញ្ចុះ $10\\%$ រួចបញ្ចុះ $20\\%$ ទៀត $\\implies$ គុណ $(1 - 0.10)(1 - 0.20) = 0.9 \\times 0.8 = 0.72$ (បញ្ចុះសរុប **$28\\%$** មិនមែន $30\\%$ ទេ!)។

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** រក $t$ បើ $\\frac{4}{6} = \\frac{10}{t} \\implies 4t = 60 \\implies t = 15$។
2. **(មធ្យម):** ល្បឿន $60\\text{ km/h}$ ទៅដល់គោលដៅក្នុង $3\\text{ h}$ ($D = 180\\text{ km}$)។ បើបង្កើនល្បឿនដល់ $90\\text{ km/h}$ តើប្រើពេលប៉ុន្មាន? $\\frac{180}{90} = 2\\text{ h}$!
3. **(កម្រិតខ្ពស់):** ហាងលក់សៀវភៅឡើងថ្លៃ $25\\%$ រួចបញ្ចុះតម្លៃ $20\\%$។ $1.25 \\times 0.80 = 1.00 \\implies$ ស្មើដើម! (ផ្ទុយពី $1.20 \\times 0.80 = 0.96$)`,
    body_en: `## Practice: Proportions & Percentages
Trains inverse variation equations and double-discount percentage multipliers cleanly.`,
  },
  {
    id: "les-g8-math-u1-exam",
    grade: 8,
    sort_order: 4.0,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ចំនួនសនិទាន ស្វ័យគុណ និងសមាមាត្រ",
    title_en: "Unit 1 Exam: Rational Numbers, Powers & Proportions",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ១ គណិតវិទ្យា ថ្នាក់ទី ៨",
    summary_en: "Unit 1 mastery check spanning Q vs I, repeating decimals, exponent laws, and commercial percentages",
    xp_reward: 45,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-u1-exam" },
    body_km: `## ១. ខ្លឹមសារស្នូលជំពូកទី ១
- **សនិទាន-អសនិទាន៖** បំប្លែង $0.\\overline{ab}$ ជា $\\frac{ab}{99}$ និងស្គាល់ $\\sqrt{n}$ ដកមិនដាច់។
- **ស្វ័យគុណ៖** $a^0=1, a^{-n}=1/a^n$ និង $a \\times 10^n$។
- **សមាមាត្រ-ភាគរយ៖** $n_1 t_1 = n_2 t_2$ និងការគុណមេគុណភាគរយ។`,
    body_en: `## Unit 1 Math Exam
Synthesizes real-number classification, exponent simplification, scientific notation, and proportion modeling.`,
  },

  // --------------------------------------------------------------------------
  // GRADE 8 MATHEMATICS — UNIT 2 EXPANSIONS
  // --------------------------------------------------------------------------
  {
    id: "les-g8-math-06-p1",
    grade: 8,
    sort_order: 8.5,
    title_km: "លំហាត់អនុវត្ត ៖ ដាក់ជាផលគុណកត្តាចម្រុះ",
    title_en: "Practice: Multi-Step Polynomial Factoring",
    summary_km: "ហ្វឹកហាត់ជំហានចាប់ GCF + សមភាពគួរចងចាំ + ចងក្រុមតួ + បំបែកតួកណ្តាល",
    summary_en: "Chained polynomial factoring drills combining GCF, identities, grouping, and trinomial splitting",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-06-p1" },
    body_km: `## ១. លំដាប់ត្រួតពិនិត្យផលគុណកត្តា
1. រក **GCF** ចេញក្រៅជាមុនជានិច្ច
2. មើលតួ ២ ដកគ្នា ($a^2 - b^2$)? តួ ៣ ($a^2 \\pm 2ab + b^2$ ឬ $x^2+bx+c$)? តួ ៤ (ចងក្រុម ២+២)?

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** $3x^2 - 27 = 3(x^2 - 9) = 3(x - 3)(x + 3)$។
2. **(មធ្យម):** $x^2 - 2x - 15$៖ រកលេខផលគុណ $-15$ ផលបូក $-2 \\implies -5$ និង $+3 \\implies (x - 5)(x + 3)$។
3. **(កម្រិតខ្ពស់):** $x^3 + 2x^2 - x - 2 = x^2(x+2) - 1(x+2) = (x+2)(x^2 - 1) = (x+2)(x-1)(x+1)$!`,
    body_en: `## Practice: Multi-Step Factoring
Trains layered factoring: extract GCF, recognize quadratic patterns, and finish difference-of-squares splits.`,
  },
  {
    id: "les-g8-math-13",
    grade: 8,
    sort_order: 9,
    title_km: "កន្សោមសនិទាន និងប្រមាណវិធីប្រភាគពីជគណិត",
    title_en: "Rational Algebraic Expressions & Fractions",
    summary_km: "លក្ខខណ្ឌកំណត់ (ភាគបែង ≠ 0) ការសម្រួលកន្សោមសនិទាន និងប្រមាណវិធី + - × ÷",
    summary_en: "Domain restrictions (denominator != 0), simplifying rational expressions, and fractional arithmetic",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-13" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- រក **លក្ខខណ្ឌកំណត់ (Domain)** នៃកន្សោមសនិទាន $\\frac{P(x)}{Q(x)}$ ដោយដាក់ $Q(x) \\neq 0$។
- សម្រួល បូក ដក គុណ និងចែកកន្សោមសនិទានដោយដាក់ភាគយកនិងភាគបែងជាផលគុណកត្តាជាមុន។

## ២. ក្បួនសម្រួលកន្សោមសនិទាន
- **ជំហាន ១៖** រកលក្ខខណ្ឌកំណត់ ($\\text{ភាគបែង} \\neq 0$)
- **ជំហាន ២៖** ដាក់ភាគយក និងភាគបែងជា **ផលគុណកត្តា** រួចសម្រួលកត្តារួម! *(ហាមសម្រួលតួបូកដកដាច់ខាត!)*

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** កន្សោម $\\frac{x+2}{x-5}$ មានន័យកាលណា? $x - 5 \\neq 0 \\implies x \\neq 5$។
2. **(មធ្យម):** សម្រួល $F = \\frac{x^2 - 9}{x^2 + 6x + 9} = \\frac{(x - 3)(x + 3)}{(x + 3)^2} = \\frac{x - 3}{x + 3}$ (ចំពោះ $x \\neq -3$)។
3. **(កម្រិតខ្ពស់):** គណនា $\\frac{2}{x - 1} + \\frac{3}{x + 1} = \\frac{2(x + 1) + 3(x - 1)}{(x - 1)(x + 1)} = \\frac{5x - 1}{x^2 - 1}$ ($x \\neq \\pm 1$)!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- **អន្ទាក់ដ៏គ្រោះថ្នាក់៖** សម្រួល $\\frac{x + 3}{x + 5}$ ទៅជា $\\frac{3}{5}$! **ខុសទាំងស្រុង** ព្រោះ $x$ ភ្ជាប់ដោយសញ្ញាបូក មិនមែនផលគុណទេ!`,
    body_en: `## Rational Algebraic Expressions
Requires finding excluded values ($Q(x) \\neq 0$) before factoring numerator and denominator completely for cancellation or LCD addition.`,
  },
  {
    id: "les-g8-math-13-p1",
    grade: 8,
    sort_order: 9.5,
    title_km: "លំហាត់អនុវត្ត ៖ សម្រួល និងគណនាកន្សោមសនិទាន",
    title_en: "Practice: Simplifying & Operating Rational Fractions",
    summary_km: "រកភាគបែងរួមតូចបំផុត (LCD) សម្រួលកន្សោមសនិទាន និងបំប្លែងចែកជាគុណចម្រាស",
    summary_en: "Drills on rational domain checks, LCD subtraction, and flipping divisors to multiply",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-13-p1" },
    body_km: `## ១. គន្លឹះគណនាប្រភាគពីជគណិត
- **ចែកប្រភាគ៖** $\\frac{A}{B} \\div \\frac{C}{D} = \\frac{A}{B} \\times \\frac{D}{C}$ (ដាក់ជាកត្តារួចសម្រួលខ្វែង!)
- **សញ្ញាផ្ទុយគ្នា៖** $\\frac{3 - x}{x - 3} = \\frac{-(x - 3)}{x - 3} = -1$ ($x \\neq 3$)!

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** សម្រួល $\\frac{4x^2}{6x^3} = \\frac{2}{3x}$ ($x \\neq 0$)។
2. **(មធ្យម):** $\\frac{x^2 - 4}{x} \\times \\frac{x^2}{x + 2} = \\frac{(x-2)(x+2)}{x} \\times \\frac{x^2}{x+2} = x(x - 2)$។
3. **(កម្រិតខ្ពស់):** $\\frac{x}{x - 2} + \\frac{2}{2 - x} = \\frac{x}{x - 2} - \\frac{2}{x - 2} = \\frac{x - 2}{x - 2} = 1$ ($x \\neq 2$)!`,
    body_en: `## Practice: Rational Fractions
Covers reciprocal division and the $b - a = -(a - b)$ sign-flip trick in rational subtraction.`,
  },
  {
    id: "les-g8-math-u2-exam",
    grade: 8,
    sort_order: 10.0,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ពន្លាត ផលគុណកត្តា និងកន្សោមសនិទាន",
    title_en: "Unit 2 Exam: Identities, Factoring & Rational Fractions",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ២ គណិតវិទ្យា ថ្នាក់ទី ៨",
    summary_en: "Unit 2 mastery exam testing algebraic expansion, complete factorization, and rational expressions",
    xp_reward: 45,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-u2-exam" },
    body_km: `## ១. ខ្លឹមសារស្នូលជំពូកទី ២
- **សមភាព៖** $(a\\pm b)^2, a^2-b^2$ ប្រើក្នុងកន្សោម និងគណនាលេខរហ័ស។
- **ផលគុណកត្តា៖** GCF $\\rightarrow$ Identities / Splitting $\\rightarrow$ Grouping។
- **កន្សោមសនិទាន៖** លក្ខខណ្ឌកំណត់ និងសម្រួលកត្តារួម។`,
    body_en: `## Unit 2 Math Exam
Validates end-to-end algebraic manipulation across expansions, factoring, and rational expressions.`,
  },

  // --------------------------------------------------------------------------
  // GRADE 8 MATHEMATICS — UNIT 3 EXPANSIONS
  // --------------------------------------------------------------------------
  {
    id: "les-g8-math-04-p1",
    grade: 8,
    sort_order: 14,
    title_km: "លំហាត់អនុវត្ត ៖ សមីការភាគបែង វិសមីការ និងបន្ទាត់ចំនួន",
    title_en: "Practice: Equations, Inequalities & Number Lines",
    summary_km: "ហ្វឹកហាត់ដោះស្រាយវិសមីការតសញ្ញា សមីការផលគុណសូន្យ និងសំណុំចម្លើយ",
    summary_en: "Practice drills solving fractional equations, zero-product equations, and number-line solution intervals",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-04-p1" },
    body_km: `## ១. ប្រភេទសមីការ-វិសមីការសំខាន់ៗ
- **សមីការផលគុណ៖** $(x - 3)(2x + 8) = 0 \\implies x = 3$ ឬ $x = -4$។
- **វិសមីការមានភាគបែង៖** គុណនឹង LCM វិជ្ជមាន រួចផ្ទៀងសញ្ញាមេគុណ $x$ មុនចែក!

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** $4 - x > 9 \\implies -x > 5 \\implies x < -5$។
2. **(មធ្យម):** $(3x - 6)(x + 5) = 0 \\implies x = 2$ ឬ $x = -5$។
3. **(កម្រិតខ្ពស់):** តម្លៃគត់តូចបំផុតនៃ $x$ សម្រាប់ $\\frac{2x - 1}{3} \\ge x - 2$៖ $2x - 1 \\ge 3x - 6 \\implies -x \\ge -5 \\implies x \\le 5$ (ធំបំផុត $= 5$)!`,
    body_en: `## Practice: Inequalities & Factor Equations
Reinforces negative flip discipline, zero-product roots, and boundary integer solutions.`,
  },
  {
    id: "les-g8-math-14",
    grade: 8,
    sort_order: 15,
    title_km: "ប្លង់កូអរដោនេ និងក្រាបអនុគមន៍លីនេអ៊ែរ y = ax + b",
    title_en: "Coordinate Plane & Linear Function Graphs (y = ax + b)",
    summary_km: "កូអរដោនេចំណុច (x, y) មេគុណប្រាប់ទិស (Slope) ចំណុចកាត់អ័ក្ស y និងបន្ទាត់ស្របគ្នា",
    summary_en: "Cartesian quadrants, calculating slope between 2 points, y-intercepts, and graphing y = ax + b",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-14" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ដៅចំណុច $M(x, y)$ ក្នុងកាដ្រង់ទាំង ៤ នៃ **ប្លង់កូអរដោនេ**។
- គណនា **មេគុណប្រាប់ទិស ($a$ ឬ Slope)** នៃបន្ទាត់ឆ្លងកាត់ពីរចំណុច និងសង់ក្រាប **$y = ax + b$**។

## ២. រូបមន្តស្នូលបន្ទាត់ក្នុងប្លង់
- **មេគុណប្រាប់ទិស ($a$):** ឆ្លងកាត់ $A(x_1, y_1)$ និង $B(x_2, y_2)$៖
  $$a = \\frac{y_2 - y_1}{x_2 - x_1}$$
- **ចំណុចកាត់អ័ក្សឈរ ($Oy$):** $x = 0 \\implies y = b$ គឺចំណុច $(0, b)$។
- **បន្ទាត់ស្របគ្នា៖** បន្ទាត់ $y = a_1 x + b_1$ និង $y = a_2 x + b_2$ ស្របគ្នាកាលណា **$a_1 = a_2$** ($b_1 \\neq b_2$)!

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** បន្ទាត់ $y = 2x - 3$ មានមេគុណប្រាប់ទិស $a = 2$ (កើនឡើង) និងកាត់អ័ក្ស $Oy$ ត្រង់ $(0, -3)$។
2. **(មធ្យម):** រកមេគុណប្រាប់ទិសនៃបន្ទាត់កាត់ $A(1, 3)$ និង $B(4, 9)$៖ $a = \\frac{9 - 3}{4 - 1} = \\frac{6}{3} = 2$!
3. **(កម្រិតខ្ពស់):** រកសមីការបន្ទាត់ស្របនឹង $y = -3x + 5$ ហើយកាត់ចំណុច $(2, 1)$៖ ដោយស្របគ្នា $a = -3 \\implies y = -3x + b$។ ជំនួស $(2, 1)$៖ $1 = -3(2) + b \\implies b = 7 \\implies y = -3x + 7$!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំលំដាប់ $(x, y)$ ជា $(y, x)$ — $x$ ជួរដេកមុន, $y$ ជួរឈរក្រោយ!
- គណនា Slope បញ្ច្រាស $\\frac{\\Delta x}{\\Delta y}$ ជំនួស $\\frac{\\Delta y}{\\Delta x}$!`,
    body_en: `## Coordinate Plane & Linear Graphs
Computes linear slopes $a = \\Delta y / \\Delta x$, identifies intercepts, graphs lines $y=ax+b$, and constructs parallel lines with equal slopes.`,
  },
  {
    id: "les-g8-math-10-p1",
    grade: 8,
    sort_order: 17,
    title_km: "លំហាត់អនុវត្ត ៖ ចំណោទសេដ្ឋកិច្ច ចម្ងាយ និងល្បឿនប្រព័ន្ធសមីការ",
    title_en: "Practice: System Modeling Word Problems",
    summary_km: "អនុវត្តបកប្រែចំណោទអាយុ ចតុកោណកែង ទិញលក់ និងការប្រកួតទៅជាប្រព័ន្ធសមីការ",
    summary_en: "Step-by-step practice converting age, perimeter, and mixed-price scenarios into 2x2 systems",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-10-p1" },
    body_km: `## ១. គំរូតាងអញ្ញាតរហ័ស
- **ចតុកោណកែង៖** បរិមាត្រ $P = 2(L + w) \\implies L + w = \\frac{P}{2}$! *(ប្រយ័ត្នភ្លេចចែក $2$!)*
- **លេខ ២ ខ្ទង់ $\\overline{xy}$៖** មានតម្លៃស្មើ $10x + y$!

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ផលបូកពីរចំនួនស្មើ $30$ ផលដកស្មើ $8 \\implies x = \\frac{30+8}{2} = 19, \\; y = 11$។
2. **(មធ្យម):** បរិមាត្រសួនចតុកោណកែង $40\\text{ m}$ ($L + w = 20$) ដោយបណ្តោយវែងជាងទទឹង $4\\text{ m}$ ($L - w = 4$) $\\implies L = 12\\text{ m}, \\; w = 8\\text{ m}$។
3. **(កម្រិតខ្ពស់):** លេខ ២ ខ្ទង់មានផលបូកលេខខ្ទង់ $x + y = 9$។ បើប្តូរលេខទាំង ២ ទីតាំងគ្នា ចំនួនថ្មីធំជាងចំនួនដើម $27$៖ $(10y+x)-(10x+y) = 9(y-x) = 27 \\implies y - x = 3 \\implies x=3, y=6 \\implies 36$!`,
    body_en: `## Practice: Applied Systems
Solves perimeter-difference, age, and two-digit reversal word problems reliably.`,
  },
  {
    id: "les-g8-math-u3-exam",
    grade: 8,
    sort_order: 18,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ សមីការ វិសមីការ ក្រាប និងប្រព័ន្ធ",
    title_en: "Unit 3 Exam: Linear Algebra & Coordinate Systems",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ៣ គណិតវិទ្យា ថ្នាក់ទី ៨",
    summary_en: "Unit 3 exam covering linear inequalities, coordinate slope/lines, and 2x2 systems",
    xp_reward: 45,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-u3-exam" },
    body_km: `## ១. ខ្លឹមសារស្នូលជំពូកទី ៣
- **វិសមីការ៖** ចែក/គុណអវិជ្ជមានត្រូវប្តូរទិសដៅសញ្ញា។
- **បន្ទាត់ $y = ax+b$៖** $a = \\frac{y_2-y_1}{x_2-x_1}$ និងចំណុចប្រសព្វប្រព័ន្ធសមីការ។
- **ចំណោទ៖** បរិមាត្រ ទិញលក់ សត្វ-ជើង។`,
    body_en: `## Unit 3 Math Exam
Connects algebraic inequality solutions, graphical lines, and intersection points as systems.`,
  },

  // --------------------------------------------------------------------------
  // GRADE 8 MATHEMATICS — UNIT 4 & 5 EXPANSIONS
  // --------------------------------------------------------------------------
  {
    id: "les-g8-math-05-p1",
    grade: 8,
    sort_order: 22,
    title_km: "លំហាត់អនុវត្ត ៖ មុំពហុកោណ ផ្ទៃចតុកោណ និងពីតាក័រ",
    title_en: "Practice: Polygons, Quadrilaterals & Pythagoras Combined",
    summary_km: "ដោះស្រាយលំហាត់ផ្គុំពីតាក័រជាមួយចតុកោណកែង ចតុកោណស្មើ ចតុកោណព្នាយ និងពហុកោណនិយ័ត",
    summary_en: "Combined geometry drills mixing right triangles, polygon interior/exterior angles, and area problems",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-05-p1" },
    body_km: `## ១. គន្លឹះភ្ជាប់ធរណីមាត្រ
- **មុំក្រៅពហុកោណ (Exterior Angles)៖** ផលបូកមុំក្រៅគ្រប់ពហុកោណស្មើ **$360^\\circ$** ជានិច្ច!
- **រកមាត្រដ្ឋាន & អង្កត់ទ្រូង៖** អង្កត់ទ្រូងចតុកោណកែង $d = \\sqrt{L^2 + w^2}$។

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ចតុកោណកែងជ្រុង $9\\text{ cm} \\times 12\\text{ cm}$ មានអង្កត់ទ្រូង $d = \\sqrt{9^2 + 12^2} = 15\\text{ cm}$។
2. **(មធ្យម):** ពហុកោណនិយ័តមានមុំក្រៅនីមួយៗ $45^\\circ$។ រកចំនួនជ្រុង $n$! $n = \\frac{360^\\circ}{45^\\circ} = 8$ ជ្រុង (អដ្ឋកោណ)!
3. **(កម្រិតខ្ពស់):** ចតុកោណព្នាយកែងមានបាតតូច $6\\text{ cm}$, បាតធំ $14\\text{ cm}$, ជ្រុងទ្រេត $10\\text{ cm}$។ ផ្នែកបាតសល់ $= 14 - 6 = 8\\text{ cm} \\implies$ កម្ពស់ $h = \\sqrt{10^2 - 8^2} = 6\\text{ cm} \\implies S = \\frac{6+14}{2}\\times 6 = 60\\text{ cm}^2$!`,
    body_en: `## Practice: Combined Plane Geometry
Combines exterior angle sums ($360^\\circ / n$), rectangle diagonals, and Pythagorean heights in trapezoids.`,
  },
  {
    id: "les-g8-math-15",
    grade: 8,
    sort_order: 23,
    title_km: "រង្វង់ ធ្នូ មុំចារឹកក្នុងរង្វង់ និងបរិមាត្រ-ផ្ទៃរង្វង់",
    title_en: "Circles: Chords, Tangents, Inscribed Angles & Sectors",
    summary_km: "បរិមាត្រ C=2πr ផ្ទៃ S=πr² ទំនាក់ទំនងមុំផ្ចិត និងមុំចារឹកក្នុងរង្វង់ (θ = α/2) ព្រមទាំងបន្ទាត់ប៉ះ",
    summary_en: "Circumference, circle/sector area, central vs inscribed angles (Thales 90° in semicircle), and tangents",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-15" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- គណនា **បរិមាត្រ ($C = 2\\pi r$)**, **ក្រឡាផ្ទៃ ($S = \\pi r^2$)**, **ប្រវែងធ្នូ** និង **ផ្ទៃចម្រៀករង្វង់**។
- អនុវត្តទ្រឹស្តីបទ **មុំចារឹកក្នុងរង្វង់** និង **លក្ខណៈបន្ទាត់ប៉ះរង្វង់**។

## ២. ទ្រឹស្តីបទរង្វង់គ្រឹះ
1. **មុំចារឹក vs មុំផ្ចិត៖** មុំចារឹកស្កាត់ធ្នូដូចគ្នាស្មើ **ពាក់កណ្តាលមុំផ្ចិត** ($\\angle\\text{inscribed} = \\frac{1}{2}\\angle\\text{central}$)!
2. **មុំចារឹកក្នុងកន្លះរង្វង់ (អង្កត់ផ្ចិត)៖** ស្មើ **$90^\\circ$ (មុំកែង)** ជានិច្ច!
3. **បន្ទាត់ប៉ះរង្វង់ (Tangent)៖** កែងនឹងកាំត្រង់ចំណុចប៉ះ ($OT \\perp \\ell$)។
4. **ធ្នូ & ចម្រៀកមុំ $\\alpha^\\circ$៖** $L_{\\text{arc}} = \\frac{\\alpha}{360} \\cdot 2\\pi r$ និង $S_{\\text{sector}} = \\frac{\\alpha}{360} \\cdot \\pi r^2$។

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** មុំផ្ចិត $\\angle AOB = 110^\\circ$ ស្កាត់ធ្នូ $AB$។ មុំចារឹក $\\angle ACB$ ស្កាត់ធ្នូ $AB$ ស្មើ $\\frac{110^\\circ}{2} = 55^\\circ$។
2. **(មធ្យម):** ចម្រៀករង្វង់មានកាំ $r = 6\\text{ cm}$ និងមុំផ្ចិត $60^\\circ$។ ផ្ទៃ $= \\frac{60}{360} \\pi (6^2) = \\frac{1}{6}(36\\pi) = 6\\pi\\text{ cm}^2$!
3. **(កម្រិតខ្ពស់):** បន្ទាត់ $PT$ ប៉ះរង្វង់ $(O, r=5\\text{ cm})$ ត្រង់ $T$ ដោយ $OP = 13\\text{ cm}$។ ដោយ $OT \\perp PT \\implies PT = \\sqrt{13^2 - 5^2} = 12\\text{ cm}$!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំបូកគុណ $2$ ផ្ទុយ៖ មុំផ្ចិតធំជាងមុំចារឹក $2$ ដង (កុំចែក $2$ ពេលរកមុំផ្ចិត!)។`,
    body_en: `## Circles, Sectors & Inscribed Angles
Relates inscribed angles ($\\frac{1}{2}$ central angle), Thales' $90^\\circ$ semicircle property, perpendicular tangents, and arc/sector proportions.`,
  },
  {
    id: "les-g8-math-u4-exam",
    grade: 8,
    sort_order: 24,
    title_km: "វិញ្ញាសាជំពូកទី ៤ ៖ ធរណីមាត្រប្លង់ និងរង្វង់",
    title_en: "Unit 4 Exam: Plane Geometry & Circles",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ៤ ធរណីមាត្រប្លង់ ថ្នាក់ទី ៨",
    summary_en: "Unit 4 Geometry checkpoint spanning Pythagoras, triangle congruence, polygons, and circle theorems",
    xp_reward: 45,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-u4-exam" },
    body_km: `## ១. ខ្លឹមសារស្នូលជំពូកទី ៤
- **ពីតាក័រ៖** $c^2 = a^2 + b^2$ និងទ្រឹស្តីបទច្រាស។
- **ត្រីកោណប៉ុនគ្នា៖** SSS, SAS, ASA, RHS។
- **ពហុកោណ & រង្វង់៖** $(n-2)180^\\circ$, មុំចារឹក $= \\frac{1}{2}$ មុំផ្ចិត, មុំកន្លះរង្វង់ $= 90^\\circ$។`,
    body_en: `## Unit 4 Geometry Exam
Evaluates geometric proofs and calculations across triangles, quadrilaterals, polygons, and circles.`,
  },
  {
    id: "les-g8-math-08-p1",
    grade: 8,
    sort_order: 26,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាមាឌ ៣D សំណង់ផ្សំ និងកំណើនកាំ",
    title_en: "Practice: 3D Volumes, Composite Solids & Scaling",
    summary_km: "គណនាមាឌស៊ីឡាំងផ្សំកោន កម្ពស់ទឹក និងបម្រែបម្រួលមាឌពេលពង្រីកកាំ r -> 2r",
    summary_en: "Composite cylinder+cone/hemisphere volumes, fluid level problems, and 3D volume scaling factors",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-08-p1" },
    body_km: `## ១. ច្បាប់ពង្រីកមាឌ (Scaling Rule)
- បើកាំស៊ីឡាំង ឬស្វ៊ែរកើន **$k$ ដង** ($r \\to kr$, កម្ពស់ថេរ)៖
  - ផ្ទៃកើន $k^2$ (ចំពោះស្វ៊ែរ) | មាឌស្វ៊ែរកើន **$k^3$ ដង** (ឧ. កាំគុណ $2$ $\\implies$ មាឌស្វ៊ែរធំ $2^3 = 8$ ដង!)។

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កោនមាន $V = 20\\text{ cm}^3$។ ស៊ីឡាំងកាំនិងកម្ពស់ដូចគ្នាមានមាឌ $V = 3 \\times 20 = 60\\text{ cm}^3$។
2. **(មធ្យម):** ធុងស៊ីឡាំងកាំ $r = 5\\text{ cm}$ ដាក់ទឹកកម្ពស់ $4\\text{ cm}$។ មាឌទឹក $= \\pi (25)(4) = 100\\pi\\text{ cm}^3$។
3. **(កម្រិតខ្ពស់):** ឡដុតរាងស៊ីឡាំង ($r=3, h=5$) បូកដំបូលកោន ($r=3, h=3$)៖ $V = \\pi(9)(5) + \\frac{1}{3}\\pi(9)(3) = 45\\pi + 9\\pi = 54\\pi\\text{ cm}^3$!`,
    body_en: `## Practice: 3D Composite Volumes & Scaling
Solves multi-solid architecture volumes and highlights $k^3$ volume scaling effects when radii double.`,
  },
  {
    id: "les-g8-math-16",
    grade: 8,
    sort_order: 28,
    title_km: "ប្រូបាបគ្រឹះ និងព្រឹត្តិការណ៍ចៃដន្យ",
    title_en: "Foundational Probability & Random Events",
    summary_km: "លំហគំរូ Ω រូបមន្តប្រូបាប P(A) = n(A)/n(Ω), 0 ≤ P(A) ≤ 1 និងព្រឹត្តិការណ៍ផ្ទុយ P(Ā) = 1 - P(A)",
    summary_en: "Sample spaces, classical probability P(A) = favorable/total outcomes, certainty/impossibility bounds, and complements",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-16" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- រៀបរាប់ **លំហគំរូ ($\\Omega$)** នៃពិសោធន៍ចៃដន្យ (បោះកាក់ គ្រាប់ឡុកឡាក់ ចាប់បាល់ពណ៌)។
- គណនា **ប្រូបាប $P(A) = \\frac{n(A)}{n(\\Omega)}$** និងប្រូបាបផ្ទុយ **$P(\\bar{A}) = 1 - P(A)$**។

## ២. លក្ខណៈគ្រឹះនៃប្រូបាប
- ចំពោះគ្រប់ព្រឹត្តិការណ៍ $A$៖ **$0 \\le P(A) \\le 1$** *(ឬ $0\\% \\le P(A) \\le 100\\%$)*។
- $P(A) = 0$: ព្រឹត្តិការណ៍មិនអាចកើតឡើង (Impossible); $P(A) = 1$: ប្រាកដជាកើតឡើង (Certain)។

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** បោះគ្រាប់ឡុកឡាក់ ១ គ្រាប់ ($\\Omega = \\{1,2,3,4,5,6\\}$)។ រកប្រូបាបចេញលេខគូ $\\{2,4,6\\}$៖ $P = \\frac{3}{6} = \\frac{1}{2} = 0.5$។
2. **(មធ្យម):** ប្រអប់មានឃ្លីក្រហម ៤, ខៀវ ៥, ស ១ (សរុប ១០)។ រកប្រូបាបចាប់ **មិនមែនពណ៌ក្រហម**៖ $P(\\overline{\\text{Red}}) = 1 - \\frac{4}{10} = \\frac{6}{10} = \\frac{3}{5}$!
3. **(កម្រិតខ្ពស់):** បោះកាក់ ២ កាក់ព្រមគ្នា ($\\Omega = \\{\\text{HH, HT, TH, TT}\\}$, $n=4$)។ រកប្រូបាបចេញ **ក្បាល (H) យ៉ាងតិច ១ ដង**៖ $1 - P(\\text{TT}) = 1 - \\frac{1}{4} = \\frac{3}{4}$!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ចម្លើយប្រូបាបធំជាង $1$ ឬអវិជ្ជមាន ($< 0$) — មិនអាចទៅរួចទេ! $P(A)$ ត្រូវនៅចន្លោះ $0$ ដល់ $1$ ជានិច្ច!`,
    body_en: `## Basic Probability
Defines sample spaces, classical probability ratios $P(A)=n(A)/n(\\Omega)$, $[0,1]$ limits, and complementary event shortcuts.`,
  },
  {
    id: "les-g8-math-16-p1",
    grade: 8,
    sort_order: 29,
    title_km: "លំហាត់អនុវត្ត ៖ ស្ថិតិប្រេកង់ និងប្រូបាបគ្រាប់ឡុកឡាក់",
    title_en: "Practice: Statistics Tables & Two-Step Probability",
    summary_km: "ហ្វឹកហាត់គណនាមធ្យមតារាង អ៊ីស្តូក្រាម និងប្រូបាបបោះគ្រាប់ឡុកឡាក់ ២ គ្រាប់",
    summary_en: "Grouped frequency mean calculations, histogram bars, and 36-outcome two-dice probabilities",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-16-p1" },
    body_km: `## ១. តារាងលទ្ធផលគ្រាប់ឡុកឡាក់ ២ គ្រាប់ ($n(\\Omega) = 6 \\times 6 = 36$)
- ផលបូក $= 7$ មាន ៦ ករណី៖ $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1) \\implies P = \\frac{6}{36} = \\frac{1}{6}$!
- ចេញលេខដូចគ្នា (Doubles) មាន ៦ ករណី៖ $(1,1)..(6,6) \\implies P = \\frac{1}{6}$។

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** បើ $P(\\text{ភ្លៀង}) = 0.35$ តើ $P(\\text{មិនភ្លៀង}) = 1 - 0.35 = 0.65$។
2. **(មធ្យម):** តារាងទិន្នន័យ៖ ពិន្ទុ ៨ (៣ នាក់), ១០ (៥ នាក់), ១៤ (២ នាក់)។ $\\bar{x} = \\frac{24 + 50 + 28}{10} = 10.2$។
3. **(កម្រិតខ្ពស់):** បោះឡុកឡាក់ ២ គ្រាប់ រកប្រូបាបផលបូក **$\\ge 10$**៖ $(4,6),(5,5),(6,4),(5,6),(6,5),(6,6)$ — មាន ៦ ករណី $\\implies P = \\frac{6}{36} = \\frac{1}{6}$!`,
    body_en: `## Practice: Statistics & Two-Dice Probability
Drills weighted table averages and counting sample-space pairs in two-dice experiments.`,
  },
  {
    id: "les-g8-math-17",
    grade: 8,
    sort_order: 31,
    title_km: "មេរៀនទី ៤ ៖ រង្វាស់រង្វាល់ និងការបំប្លែងខ្នាត (ប្រវែង ផ្ទៃ មាឌ ម៉ាស)",
    title_en: "MoEYS Lesson 4: Measurements & Metric Unit Conversions",
    summary_km: "ការបំប្លែងខ្នាតប្រវែង ផ្ទៃក្រឡា (m², ha, អា) មាឌ-ចំណុះ (1 dm³ = 1 L, 1 cm³ = 1 mL) ម៉ាស និងពេលវេលា",
    summary_en: "Metric conversions across length, area (m², ha), volume vs capacity (1 dm³ = 1 L, 1 cm³ = 1 mL), mass, and time",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-17" },
    body_km: `## ១. ខ្នាតប្រវែង និងផ្ទៃក្រឡា (Length & Area)
- **ប្រវែង (គុណ/ចែក 10 តាមលំដាប់)៖** $\\text{km} \\to \\text{hm} \\to \\text{dam} \\to \\text{m} \\to \\text{dm} \\to \\text{cm} \\to \\text{mm}$
- **ផ្ទៃក្រឡា (គុណ/ចែក $10^2 = 100$ ក្នុងមួយជំហាន)៖**
  $$1\\text{ m}^2 = 100\\text{ dm}^2 = 10{,}000\\text{ cm}^2$$
  $$1\\text{ ha} = 1\\text{ hm}^2 = 100\\text{ a} = 10{,}000\\text{ m}^2$$

## ២. ខ្នាតមាឌ និងចំណុះ (Volume & Capacity)
- **មាឌ (គុណ/ចែក $10^3 = 1{,}000$ ក្នុងមួយជំហាន)៖** $1\\text{ m}^3 = 1{,}000\\text{ dm}^3$
- **ទំនាក់ទំនងមាឌ និងលីត្រ៖**
  $$1\\text{ dm}^3 = 1\\text{ L} \\qquad 1\\text{ m}^3 = 1{,}000\\text{ L} \\qquad 1\\text{ cm}^3 = 1\\text{ mL}$$

> **ឧទាហរណ៍ MoEYS៖** ដីស្រែមានផ្ទៃ $2.5\\text{ ha}$ ស្មើនឹង $2.5 \\times 10{,}000 = 25{,}000\\text{ m}^2$។ អាងទឹកមាឌ $3.2\\text{ m}^3$ ផ្ទុកទឹកបាន $3{,}200\\text{ L}$។`,
    body_en: `## Measurements & Metric Conversions
Master 1D (×10), 2D area (×100), and 3D volume (×1000) metric ladders, plus $1\\text{ dm}^3 = 1\\text{ L}$ and $1\\text{ ha} = 10{,}000\\text{ m}^2$.`,
  },
  {
    id: "les-g8-math-18",
    grade: 8,
    sort_order: 32,
    title_km: "មេរៀនទី ១៦ ៖ បន្ទាត់ និងអង្កត់ពិសេសជួបគ្នាក្នុងត្រីកោណ",
    title_en: "MoEYS Lesson 16: Concurrent Lines & Centers of a Triangle",
    summary_km: "មេដ្យាន-ទីប្រជុំទម្ងន់ G (AG = 2/3 AA') កម្ពស់-អ័រតូសង់ H មេដ្យាទ័រ-ផ្ចិតរង្វង់ចារឹកក្រៅ O និងពុះមុំ I",
    summary_en: "Medians & centroid G (2:1 ratio), altitudes & orthocenter H, perpendicular bisectors & circumcenter O, angle bisectors & incenter I",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-18" },
    body_km: `## ១. បន្ទាត់ពិសេសទាំង ៤ ក្នុងត្រីកោណ $ABC$
1. **មេដ្យាន (Medians):** អង្កត់ភ្ជាប់កំពូលទៅចំណុចកណ្តាលជ្រុងឈម។ មេដ្យានទាំង ៣ កាត់គ្នាត្រង់ **ទីប្រជុំទម្ងន់ $G$ (Centroid)** ដោយ៖
   $$AG = \\frac{2}{3} AA' \\qquad GA' = \\frac{1}{3} AA'$$
2. **កម្ពស់ (Altitudes):** បន្ទាត់ចេញពីកំពូលកែងនឹងជ្រុងឈម កាត់គ្នាត្រង់ **អ័រតូសង់ $H$ (Orthocenter)**។
3. **មេដ្យាទ័រ (Perpendicular Bisectors):** បន្ទាត់កែងត្រង់ចំណុចកណ្តាលជ្រុង កាត់គ្នាត្រង់ **ផ្ចិតរង្វង់ចារឹកក្រៅ $O$ (Circumcenter)** ($OA = OB = OC$)។
4. **កន្លះបន្ទាត់ពុះមុំ (Angle Bisectors):** កាត់គ្នាត្រង់ **ផ្ចិតរង្វង់ចារឹកក្នុង $I$ (Incenter)** ដែលមានចម្ងាយស្មើពីជ្រុងទាំង ៣។`,
    body_en: `## Concurrent Lines in a Triangle
Learn the 4 triangle centers: Centroid $G$ (medians, $AG = \\frac{2}{3}AA'$), Orthocenter $H$ (altitudes), Circumcenter $O$ ($OA=OB=OC$), and Incenter $I$ (angle bisectors).`,
  },
  {
    id: "les-g8-math-19",
    grade: 8,
    sort_order: 33,
    title_km: "មេរៀនទី ១៨ ៖ មាត្រដ្ឋានផែនទី និងទំហំដូចគ្នា (Scale & Ratio)",
    title_en: "MoEYS Lesson 18: Map Scale & Geometric Scaling",
    summary_km: "រូបមន្តមាត្រដ្ឋាន E = d_ផែនទី / d_ពិត ការរកចម្ងាយពិត និងផលធៀបផ្ទៃក្រឡា k² / មាឌ k³",
    summary_en: "Map scale E = map length / actual length, solving real distances, and area/volume scale laws k² and k³",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-19" },
    body_km: `## ១. និយមន័យមាត្រដ្ឋាន (Scale)
មាត្រដ្ឋាន $E$ គឺជាផលធៀបរវាងប្រវែងលើប្លង់ ឬផែនទី ($d$) និងប្រវែងពិតលើដី ($D$) **ក្នុងខ្នាតដូចគ្នា**៖
$$E = \\frac{d_{\\text{ផែនទី}}}{D_{\\text{ពិត}}} \\qquad (\\text{ឧ. } 1 : 100{,}000)$$

## ២. ការអនុវត្តរកប្រវែង និងផ្ទៃក្រឡា
- រកប្រវែងលើផែនទី៖ $d = E \\times D$
- រកប្រវែងពិត៖ $D = \\frac{d}{E}$
- បើផលធៀបប្រវែងស្មើ $k$ នោះផលធៀប **ផ្ទៃក្រឡា** ស្មើ $k^2$ និងផលធៀប **មាឌ** ស្មើ $k^3$។

> **ឧទាហរណ៍ MoEYS៖** ផែនទីមាត្រដ្ឋាន $1 : 50{,}000$។ ចម្ងាយលើផែនទី $4\\text{ cm}$ ត្រូវនឹងចម្ងាយពិត $D = 4 \\times 50{,}000 = 200{,}000\\text{ cm} = 2\\text{ km}$។`,
    body_en: `## Map Scale & Scaling Factors
Use $E = d_{\\text{map}} / D_{\\text{actual}}$ with matching units, and scale areas by $k^2$ and volumes by $k^3$.`,
  },
  {
    id: "les-g8-math-u5-exam",
    grade: 8,
    sort_order: 30,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ គណិតវិទ្យាទូទៅ (ពីជគណិត-ធរណីមាត្រ-ស្ថិតិ)",
    title_en: "Grade 8 Math Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាសំយោគថ្នាក់ទី ៨ ពេញលេញ៖ ស្វ័យគុណ ពន្លាត-កត្តា ប្រព័ន្ធសមីការ ពីតាក័រ រង្វង់ មាឌ 3D និងប្រូបាប",
    summary_en: "Grade 8 Math capstone spanning exponents, factoring, linear graphs/systems, Pythagoras, circles, 3D volumes & probability",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g8-math-u5-exam" },
    body_km: `## ១. ផែនទីរំលឹកថ្នាក់ទី ៨ ទាំង ៥ ជំពូក
1. **ចំនួន & ស្វ័យគុណ៖** $0.\\overline{ab} = \\frac{ab}{99}$, $a^{-n} = \\frac{1}{a^n}$, សមាមាត្រច្រាស $x_1 y_1 = x_2 y_2$។
2. **ពីជគណិត៖** $(a\\pm b)^2$, $a^2-b^2$, កត្តារួម-បំបែកតួ, កន្សោមសនិទាន ($Q\\neq 0$)។
3. **សមីការ & ក្រាប៖** ប្តូរសញ្ញាវិសមីការពេលចែកដក, $y = ax+b$, ប្រព័ន្ធសមីការ។
4. **ធរណីមាត្រ 2D & 3D៖** $c^2 = a^2+b^2$, SSS/SAS/ASA, រង្វង់ ($\\angle_{\\text{inscribed}} = \\frac{1}{2}\\angle_{\\text{center}}$), មាឌស៊ីឡាំង-កោន-ស្វ៊ែរ។
5. **ស្ថិតិ & ប្រូបាប៖** $\\bar{x} = \\frac{\\sum f_i x_i}{N}$ និង $0 \\le P(A) \\le 1$។`,
    body_en: `## Grade 8 Math Final Exam
Integrates all five MoEYS Grade 8 domains cleanly ahead of Grade 9 national examination prep.`,
  },

  // ============================================================================
  // GRADE 8 PHYSICS EXPANSIONS (16 blocks matching 5 MoEYS Units = 21 total)
  // ============================================================================
  {
    id: "les-g8-phys-06",
    grade: 8,
    sort_order: 1,
    title_km: "ល្បឿន វ៉ិចទ័រល្បឿន និងសំទុះក្នុងចលនាត្រង់",
    title_en: "Rectilinear Motion: Speed, Velocity & Acceleration",
    summary_km: "ល្បឿនមធ្យម v = d/t ការបម្លែងខ្នាត km/h ↔ m/s ក្រាបចលនា និងសំទុះ a = Δv/Δt",
    summary_en: "Average speed v = d/t, unit conversion km/h ↔ m/s, motion graphs, and acceleration a = Δv/Δt",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែកភាពខុសគ្នារវាងចម្ងាយផ្លូវ ($d$) និងបម្លាស់ទី ($\\vec{s}$), ល្បឿនមធ្យម និងសំទុះ។
- បម្លែងខ្នាត $1\\text{ m/s} = 3.6\\text{ km/h}$ និងគណនាសំទុះ $a = \\frac{v - v_0}{t}$។

## ២. ទ្រឹស្តីស្នូល និងរូបមន្ត (Core Theory)
1. **ល្បឿនមធ្យម (Uniform Motion)៖** $v = \\frac{d}{t}$ ($\\text{m/s}$ ឬ $\\text{km/h}$)។
2. **ការបម្លែងខ្នាត៖** ពី $\\text{km/h} \\to \\text{m/s}$ **ចែកនឹង $3.6$**; ពី $\\text{m/s} \\to \\text{km/h}$ **គុណនឹង $3.6$**។
3. **សំទុះ (Acceleration)៖** $a = \\frac{\\Delta v}{\\Delta t} = \\frac{v - v_0}{t}$ (ខ្នាត $\\text{m/s}^2$)។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **កម្រិតមូលដ្ឋាន (Basic):** ម៉ូតូបើកបាន $90\\text{ km}$ ក្នុង $1.5\\text{ h}$ ⇒ $v = \\frac{90}{1.5} = 60\\text{ km/h}$។
- **កម្រិតមធ្យម (Medium):** បម្លែង $72\\text{ km/h}$ ទៅ $\\text{m/s}$: $72 \\div 3.6 = 20\\text{ m/s}$។
- **កម្រិតខ្ពស់ (Advanced):** រថយន្តស្ទុះពីឈប់ស្ងៀម ($v_0 = 0$) ដល់ $20\\text{ m/s}$ ក្នុងពេល $5\\text{ s}$ ⇒ $a = \\frac{20 - 0}{5} = 4\\text{ m/s}^2$។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំល្បឿនមធ្យមទៅវិញទៅមក៖ បើទៅ $60\\text{ km/h}$ ហើយមកវិញ $40\\text{ km/h}$ ល្បឿនមធ្យមមិនមែន $50$ ទេ គឺ $\\frac{2 d}{d/60 + d/40} = 48\\text{ km/h}$!`,
    body_en: `## Rectilinear Motion
$v = d/t$, $1\\text{ m/s} = 3.6\\text{ km/h}$, and $a = (v - v_0)/t$. Harmonic mean applies when two equal distances have different speeds.`,
  },
  {
    id: "les-g8-phys-07",
    grade: 8,
    sort_order: 2,
    title_km: "ទន្លាក់សេរី កម្លាំងទំនាញ និចលភាព និងកកិត",
    title_en: "Free Fall, Gravity, Inertia & Friction",
    summary_km: "សំទុះទំនាញដី g ≈ 9.8 m/s² ទម្ងន់ P = m·g ច្បាប់និចលភាពញូតុន និងកម្លាំងកកិត",
    summary_en: "Free fall v = g·t and h = ½gt², weight P = mg, Newton's 1st law of inertia, and friction forces",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនាល្បឿន និងចម្ងាយធ្លាក់ក្នុងទន្លាក់សេរី ($v = g t, h = \\frac{1}{2} g t^2$)។
- ញែកម៉ាស ($m$, $\\text{kg}$) ពីទម្ងន់ ($P = mg$, $\\text{N}$) និងពន្យល់ច្បាប់ទី ១ ញូតុន (និចលភាព) និងកកិត។

## ២. ទ្រឹស្តីស្នូល និងរូបមន្ត (Core Theory)
1. **ទន្លាក់សេរី (Free Fall)៖** ក្នុងសុញ្ញាកាស វត្ថុធ្ងន់និងស្រាលធ្លាក់ក្នុងសំទុះដូចគ្នា $g \\approx 9.8\\text{ m/s}^2$ (ឬ $10\\text{ m/s}^2$)៖ $v = g t$, $h = \\frac{1}{2}g t^2$។
2. **ទម្ងន់ vs ម៉ាស៖** $P = m \\cdot g$ (ទម្ងន់ប្រែប្រួលតាមទីតាំងដូចលើផែនដី vs ព្រះចន្ទ តែម៉ាស $m$ ថេរ)។
3. **និចលភាព និងកកិត៖** វត្ថុរក្សាភាពស្ងៀមឬចលនាត្រង់ស្មើបើកម្លាំងសរុប $\\sum F = 0$។ កកិតតែងប្រឆាំងទិសចលនា។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **កម្រិតមូលដ្ឋាន (Basic):** មនុស្សម៉ាស $50\\text{ kg}$ មានទម្ងន់លើផែនដី ($g = 9.8$) គឺ $P = 50 \\times 9.8 = 490\\text{ N}$។
- **កម្រិតមធ្យម (Medium):** ទម្លាក់ដុំថ្មសេរី ($g = 10\\text{ m/s}^2$) រយៈពេល $3\\text{ s}$: ល្បឿន $v = 30\\text{ m/s}$ និងកម្ពស់ $h = \\frac{1}{2}(10)(3^2) = 45\\text{ m}$។
- **កម្រិតខ្ពស់ (Advanced):** អូសប្រអប់ដោយកម្លាំង $120\\text{ N}$ ល្បឿនថេរ ⇒ កម្លាំងកកិតស្មើគ្នា $f = 120\\text{ N}$ ទិសផ្ទុយ ($\\sum F = 0$)។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាវត្ថុធ្ងន់ធ្លាក់លឿនជាងវត្ថុស្រាលជានិច្ច៖ តាមពិតតែកម្លាំងទប់ខ្យល់ទេដែលធ្វើឱ្យស្លាបសត្វធ្លាក់យឺត!`,
    body_en: `## Free Fall & Forces
$v = gt$, $h = \\frac{1}{2}gt^2$, $P = mg$. Constant velocity means balanced forces ($F_{\\text{applied}} = f_{\\text{friction}}$).`,
  },
  {
    id: "les-g8-phys-06-p1",
    grade: 8,
    sort_order: 3,
    title_km: "អនុវត្តន៍៖ ក្រាបចលនាត្រង់ និងលំនឹងកម្លាំង",
    title_en: "Practice: Motion Graphs & Force Equilibrium",
    summary_km: "អានក្រាប (d-t) និង (v-t) គណនាចម្ងាយជាផ្ទៃក្រោមក្រាបល្បឿន និងបង្គុំកម្លាំងតាមខ្សែតែមួយ",
    summary_en: "Interpreting distance-time & speed-time graphs, area under v-t curve, and collinear net forces",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-06-p1" },
    body_km: `## ១. វិធីសាស្ត្រអានក្រាបចលនា (Graph Diagnostics)
- **ក្រាប $(d, t)$៖** ជម្រាលបន្ទាត់តំណាងឱ្យ **ល្បឿន $v$**; បន្ទាត់ដេកស្មើមានន័យថាវត្ថុ **ឈប់ស្ងៀម**។
- **ក្រាប $(v, t)$៖** ជម្រាលតំណាងឱ្យ **សំទុះ $a$**; បន្ទាត់ដេកស្មើមានន័យថា **ល្បឿនថេរ**; ឯ **ផ្ទៃក្រោមក្រាប** ស្មើនឹង **ចម្ងាយផ្លាស់ទី $d$**។
- **កម្លាំងផ្គួប៖** ទិសដូចគ្នា $F = F_1 + F_2$; ទិសផ្ទុយគ្នា $F = |F_1 - F_2|$។

## ២. ឧទាហរណ៍លំហាត់ ៣ កម្រិត
- **កម្រិតមូលដ្ឋាន៖** ពីរក្រុមទាញព្រ័ត្រ $400\\text{ N}$ ទៅស្តាំ និង $320\\text{ N}$ ទៅឆ្វេង ⇒ កម្លាំងផ្គួប $80\\text{ N}$ ទៅស្តាំ។
- **កម្រិតមធ្យម៖** ក្រាប $(v, t)$ ថេរនៅ $15\\text{ m/s}$ រយៈពេល $8\\text{ s}$ ⇒ ផ្ទៃចតុកោណកែង $d = 15 \\times 8 = 120\\text{ m}$។
- **កម្រិតខ្ពស់៖** ក្រាប $(v, t)$ កើនត្រង់ពី $0$ ដល់ $12\\text{ m/s}$ ក្នុង $4\\text{ s}$ ⇒ $a = 3\\text{ m/s}^2$, ចម្ងាយ $d = \\frac{1}{2}(4)(12) = 24\\text{ m}$។

## ៣. កំហុសដែលត្រូវជៀសវាង
- ឃើញបន្ទាត់ដេកលើក្រាប $(v, t)$ ច្រឡំថាវត្ថុឈប់! វត្ថុកំពុងរត់ក្នុងល្បឿនថេរ ($v > 0$)។`,
    body_en: `## Practice: Graphs & Net Force
Slope of d-t is speed; slope of v-t is acceleration; area under v-t is distance traveled.`,
  },
  {
    id: "les-g8-phys-u1-exam",
    grade: 8,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ចលនា កម្លាំង និងសំទុះទំនាញ",
    title_en: "Unit 1 Exam: Motion, Forces & Gravity",
    summary_km: "តេស្តសំយោគជំពូកទី ១៖ ល្បឿនមធ្យម សំទុះ ទន្លាក់សេរី ទម្ងន់-ម៉ាស និងកម្លាំងកកិត",
    summary_en: "Unit 1 assessment on average speed, unit conversion, acceleration, free fall, and net forces",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-u1-exam" },
    body_km: `## ១. សង្ខេបរូបមន្តស្នូលជំពូកទី ១
- $v = \\frac{d}{t}$, $1\\text{ m/s} = 3.6\\text{ km/h}$
- $a = \\frac{v - v_0}{t}$, ទន្លាក់សេរី $v = gt$, $h = \\frac{1}{2}gt^2$
- ទម្ងន់ $P = m \\cdot g$, លំនឹងកម្លាំង $\\sum F = 0$

## ២. ចំណុចផ្ទៀងផ្ទាត់មុនប្រឡង
- បំប្លែងគីឡូម៉ែត្រ-នាទី-ម៉ោង ឱ្យស៊ីគ្នានឹង $\\text{m}$ និង $\\text{s}$។
- ញែកដាច់រវាងម៉ាស (kg) ដែលមិនប្តូរ និងទម្ងន់ (N) ដែលអាស្រ័យលើ $g$។`,
    body_en: `## Unit 1 Exam Review
Covers speed, acceleration, free fall, weight vs mass, inertia, and balanced friction forces.`,
  },
  {
    id: "les-g8-phys-01-p1",
    grade: 8,
    sort_order: 7,
    title_km: "អនុវត្តន៍៖ សម្ពាធទឹក ម៉ាស៊ីនអ៊ីដ្រូលិក និងអាកស៊ីម៉ែត",
    title_en: "Practice: Hydrostatics, Pascal Press & Buoyancy",
    summary_km: "គណនាជម្រៅទំនប់ទឹក បម្លែងខ្នាតប៉ាស្កាល់-cm² កម្លាំងអ៊ីដ្រូលិក និងទម្ងន់ជាក់ស្តែងក្នុងទឹក",
    summary_en: "Fluid depth calculations, Pascal hydraulic force multipliers, and submerged buoyancy equilibrium drills",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-01-p1" },
    body_km: `## ១. បច្ចេកទេសដោះស្រាយលំហាត់សន្ទនីយ៍
- **បម្លែងក្រឡាផ្ទៃ៖** ក្នុងរូបមន្ត $P = \\frac{F}{S}$ ត្រូវបម្លែង $S$ ជា $\\text{m}^2$ ជានិច្ច។ ប៉ុន្តែក្នុង $\\frac{F_1}{S_1} = \\frac{F_2}{S_2}$ ប្រើ $\\text{cm}^2$ ទាំងសងខាងបាន!
- **សម្ពាធសរុបនៅបាតបឹង៖** $P_{\\text{total}} = P_{\\text{atm}} + \\rho g h$ (បើរាប់ទាំងបរិយាកាស $P_{\\text{atm}} \\approx 101,300\\text{ Pa}$)។

## ២. ឧទាហរណ៍លំហាត់ ៣ កម្រិត
- **មូលដ្ឋាន៖** ដុំដែកទម្ងន់ $25\\text{ N}$ ចូលក្នុងទឹកមានកម្លាំងរុញ $F_A = 8\\text{ N}$ ⇒ អានឌីណាម៉ូម៉ែត្រ $= 17\\text{ N}$។
- **មធ្យម៖** កម្លាំង $F = 300\\text{ N}$ លើផ្ទៃ $50\\text{ cm}^2 = 0.005\\text{ m}^2$ ⇒ $P = 60,000\\text{ Pa}$។
- **ខ្ពស់៖** អង្គត់ផ្ចិតពីស្តុងធំធំជាងពីស្តុងតូច $5$ ដង ($d_2 = 5d_1$) ⇒ ក្រឡាផ្ទៃធំជាង $5^2 = 25$ ដង!`,
    body_en: `## Practice: Fluids & Pascal
Use matching area units in Pascal ratios and remember piston area scales with diameter squared ($d^2$).`,
  },
  {
    id: "les-g8-phys-u2-exam",
    grade: 8,
    sort_order: 9,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ សម្ពាធ អាកស៊ីម៉ែត និងការងារ",
    title_en: "Unit 2 Exam: Pressure, Buoyancy & Work",
    summary_km: "តេស្តសំយោគជំពូកទី ២៖ សម្ពាធរឹង-រាវ ម៉ាស៊ីនអ៊ីដ្រូលិក កម្លាំងអាកស៊ីម៉ែត ការងារ និងអានុភាព",
    summary_en: "Unit 2 comprehensive test covering pressure, Pascal's principle, buoyancy, mechanical work, and power",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-u2-exam" },
    body_km: `## ១. សង្ខេបរូបមន្តស្នូលជំពូកទី ២
- $P = \\frac{F}{S}$, $P = \\rho g h$, $\\frac{F_1}{S_1} = \\frac{F_2}{S_2}$
- $F_A = \\rho_{\\text{fluid}} V_{\\text{sub}} g$, $P' = P - F_A$
- $W = F \\cdot d$, $P = \\frac{W}{t} = F \\cdot v$`,
    body_en: `## Unit 2 Exam Review
Check area conversions ($\\text{cm}^2 \\to \\text{m}^2$), time conversions (min $\\to$ s), and fluid vs object density.`,
  },
  {
    id: "les-g8-phys-08",
    grade: 8,
    sort_order: 11,
    title_km: "មេដែក ប៉ូលមេដែក និងដែនម៉ាញេទិចផែនដី",
    title_en: "Magnets, Poles & Earth's Magnetic Field",
    summary_km: "វត្ថុធាតុម៉ាញេទិច ប៉ូលជើង-ត្បូង (N-S) ខ្សែដែនម៉ាញេទិច និងគោលការណ៍ត្រីវិស័យ",
    summary_en: "Ferromagnetic materials, North-South magnetic poles, magnetic field lines, and Earth's compass navigation",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់វត្ថុធាតុម៉ាញេទិច (ដែក នីកែល កូបាល់) និងច្បាប់ប៉ូលមេដែក។
- គូសទិសដៅខ្សែដែនម៉ាញេទិច និងពន្យល់មូលហេតុដែលម្ជុលត្រីវិស័យចង្អុលទិសជើង-ត្បូង។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ប៉ូលមេដែក៖** គ្រប់មេដែកមានពីរប៉ូលជានិច្ច **ប៉ូលជើង (N)** និង **ប៉ូលត្បូង (S)** — បើកាត់មេដែកជាពីរ ផ្នែកនីមួយៗនៅតែមានទាំង N និង S!
2. **អន្តរកម្មប៉ូល៖** ប៉ូលដូចគ្នា **ច្រានគ្នា** (N↔N, S↔S); ប៉ូលផ្ទុយគ្នា **ទាក់ទាញគ្នា** (N→←S)។
3. **ខ្សែដែនម៉ាញេទិច៖** ខាងក្រៅមេដែក ខ្សែដែនចេញពី **N ទៅ S** ហើយញឹកខ្លាំងនៅត្រង់ប៉ូលទាំងពីរ។
4. **ត្រីវិស័យ៖** ប៉ូលជើង (N) នៃម្ជុលត្រីវិស័យចង្អុលទៅទិសជើងភូមិសាស្ត្រ ព្រោះជិតប៉ូលជើងភូមិសាស្ត្រមានប៉ូលម៉ាញេទិច **ត្បូង (S)** របស់ផែនដី!

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន៖** មេដែកទាក់ទាញដែកគោល (Fe) តែមិនទាក់ទាញស្លាបព្រាអាលុយមីញ៉ូម ឬប្រាក់ទង់ដែងទេ។
- **មធ្យម៖** ដាក់បន្ទះដែកប៉ះមេដែក វាក្លាយជាមេដែកបណ្តោះអាសន្ន (ម៉ាញេទិចកម្ម)។
- **ខ្ពស់៖** ចុងរបារដែកមិនស្គាល់ឈ្មោះ ២ ទាញគ្នា — ម្ខាងអាចជាមេដែក ហើយម្ខាងទៀតជាដែកធម្មតា! មានតែ **ការច្រានគ្នា** ប៉ុណ្ណោះជាតេស្តពិតប្រាកដបញ្ជាក់ថារបារទាំងពីរជាមេដែក!`,
    body_en: `## Magnets & Earth's Field
Opposite poles attract, like poles repel. Magnetic field lines exit North and enter South outside a magnet.`,
  },
  {
    id: "les-g8-phys-09",
    grade: 8,
    sort_order: 12,
    title_km: "អេឡិចត្រូម៉ាញេទិច និងមេដែកអគ្គិសនី",
    title_en: "Electromagnetism & Electromagnets",
    summary_km: "ពិសោធន៍អឺស្ទែត (Oersted) ចរន្តបង្កើតដែនម៉ាញេទិច បូប៊ីនមានស្នូលដែក និងកណ្តឹងអគ្គិសនី",
    summary_en: "Oersted's current-magnetism discovery, strengthening electromagnets (turns, current, iron core), and relays",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-09" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់ពិសោធន៍អឺស្ទែត (ចរន្តអគ្គិសនីហូរកាត់ខ្សែបង្កើតដែនម៉ាញេទិចជុំវិញ)។
- កំណត់កត្តា ៣ ដែលបង្កើនកម្លាំងមេដែកអគ្គិសនី (Electromagnet)។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **របកគំហើញអឺស្ទែត (១៨២០)៖** ពេលមានចរន្ត $I$ ហូរកាត់ខ្សែចម្លង ម្ជុលត្រីវិស័យក្បែរនោះងាកចេញពីទិសដើម។ បើប្តូរទិសចរន្ត ម្ជុលងាកទិសផ្ទុយ។
2. **មេដែកអគ្គិសនី (Electromagnet)៖** រុំខ្សែចម្លងជាស្ពៀ (Solenoid) ជុំវិញ **ស្នូលដែកទន់ (Soft Iron Core)**។ ពេលបិទកុងតាក់វាជាមេដែក ពេលបើកកុងតាក់វាបាត់បង់ភាពម៉ាញេទិចភ្លាម!
3. **កត្តា ៣ បង្កើនកម្លាំងឆក់៖**
   - បង្កើនចំនួនស្ពៀខ្សែរុំ ($N$)
   - បង្កើនអាំងតង់ស៊ីតេចរន្តអគ្គិសនី ($I$)
   - ដាក់ស្នូលដែកទន់នៅកណ្តាលបូប៊ីន

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន៖** ហេតុអ្វីប្រើដែកទន់មិនប្រើដែកថែបធ្វើស្នូលមេដែកអគ្គិសនី? ព្រោះដែកទន់បាត់បង់ម៉ាញេទិចភ្លាមពេលផ្តាច់ភ្លើង អាចទម្លាក់ដែកអេតចាយវិញបាន!
- **មធ្យម៖** កណ្តឹងអគ្គិសនីសាលារៀន (Electric Bell) និងឌីស្យុងទ័រ (Circuit Breaker) ប្រើអេឡិចត្រូម៉ាញេទិច។
- **ខ្ពស់៖** បើបង្កើនចំនួនជុំរុំពី 100 ជុំទៅ 300 ជុំ និងតថ្មពិលពីរស៊េរី មេដែកអគ្គិសនីអាចលើកដែកគោលបានកាន់តែច្រើន។`,
    body_en: `## Electromagnetism
Electric currents produce magnetic fields. Soft iron cores, more coil turns, and stronger current intensify electromagnets.`,
  },
  {
    id: "les-g8-phys-u3-exam",
    grade: 8,
    sort_order: 13,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ កម្តៅ ម៉ាញេទិច និងអេឡិចត្រូម៉ាញេទិច",
    title_en: "Unit 3 Exam: Heat & Magnetism",
    summary_km: "តេស្តសំយោគជំពូកទី ៣៖ កាឡូរីម៉ែត្រ Q = mcΔT ការបញ្ជូនកម្តៅ ប៉ូលមេដែក និងអេឡិចត្រូម៉ាញេទិច",
    summary_en: "Unit 3 exam covering Q = mcΔT calorimetry, heat transfer modes, magnetic poles, and electromagnets",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-u3-exam" },
    body_km: `## ១. សង្ខេបខ្លឹមសារជំពូកទី ៣
- កម្តៅ៖ $Q = m c \\Delta T$, $Q_{\\text{lost}} = Q_{\\text{gained}}$, បន្សាយ-វិលវល់-វិទ្យុសកម្ម។
- ម៉ាញេទិច៖ ប៉ូល N→S, ការច្រានគ្នាបញ្ជាក់មេដែកពិត, និងអេឡិចត្រូម៉ាញេទិច។`,
    body_en: `## Unit 3 Exam Review
Combines thermal calculations ($Q = mc\\Delta T$) with magnetism and electromagnetism.`,
  },
  {
    id: "les-g8-phys-10",
    grade: 8,
    sort_order: 15,
    title_km: "បរិមាណអគ្គិសនី ចរន្ត ថាមពល និងអានុភាពអគ្គិសនី",
    title_en: "Electric Charge, Power (P = U·I) & Energy Billing",
    summary_km: "អាំងតង់ស៊ីតេចរន្ត I = Q/t តង់ស្យុង U អានុភាព P = U·I និងការគិតថ្លៃភ្លើង kWh",
    summary_en: "Current I = Q/t, voltage U, electric power P = U·I, Joule energy E = P·t, and household kWh cost",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-10" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនាបរិមាណបន្ទុកអគ្គិសនី $Q = I \\cdot t$ ($1\\text{ C} = 1\\text{ A}\\cdot\\text{s}$)។
- គណនាអានុភាពអគ្គិសនី $P = U \\cdot I$ និងថាមពលប្រើប្រាស់ $E = P \\cdot t$ គិតជា $\\text{J}$ និង $\\text{kWh}$។

## ២. ទ្រឹស្តីស្នូល និងរូបមន្ត (Core Theory)
1. **ចរន្តអគ្គិសនី៖** $I = \\frac{Q}{t}$ ($I$ គិតជាអំពែ $\\text{A}$, $Q$ ជាគូឡុំ $\\text{C}$, $t$ ជាវិនាទី $\\text{s}$)។
2. **អានុភាពអគ្គិសនី៖** $P = U \\cdot I$ ($P$ ជាវ៉ាត់ $\\text{W}$, $U$ ជាវ៉ុល $\\text{V}$). អំពែម៉ែត្រតជា **ស៊េរី**, វ៉ុលម៉ែត្រតជា **ខ្នែង**។
3. **ថាមពល និងថ្លៃភ្លើង៖** $E = P \\cdot t$; ដោយ $1\\text{ kWh} = 1\\text{ kW} \\times 1\\text{ h} = 1000\\text{ W} \\times 3600\\text{ s} = 3.6 \\times 10^6\\text{ J}$។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន៖** ចរន្ត $0.5\\text{ A}$ ហូរកាត់ខ្សែរយៈពេល $2\\text{ min}$ ($120\\text{ s}$) ⇒ $Q = 0.5 \\times 120 = 60\\text{ C}$។
- **មធ្យម៖** កំសៀវអគ្គិសនីប្រើតង់ស្យុង $220\\text{ V}$ និងចរន្ត $5\\text{ A}$ ⇒ $P = 220 \\times 5 = 1,100\\text{ W} = 1.1\\text{ kW}$។
- **ខ្ពស់៖** បើកម៉ាស៊ីនត្រជាក់ $1.5\\text{ kW}$ រយៈពេល $4\\text{ h/ថ្ងៃ}$ ចំនួន $30$ ថ្ងៃ ⇒ $E = 1.5 \\times 4 \\times 30 = 180\\text{ kWh}$! បើ $1\\text{ kWh}$ ថ្លៃ $720\\text{៛}$ ⇒ អស់ $129,600\\text{៛}$។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ពេលគិត $\\text{kWh}$ ត្រូវប្តូរ $\\text{W}$ ទៅ $\\text{kW}$ ($\\div 1000$) និងទុកពេលជាម៉ោង ($\\text{h}$)!`,
    body_en: `## Electric Power & Billing
$I = Q/t$, $P = U \\cdot I$, and $E = P \\cdot t$. Note $1\\text{ kWh} = 3.6 \\times 10^6\\text{ J}$.`,
  },
  {
    id: "les-g8-phys-11",
    grade: 8,
    sort_order: 16,
    title_km: "បណ្តាញអគ្គិសនីក្នុងគេហដ្ឋាន និងសុវត្ថិភាព",
    title_en: "Household Electrical Networks & Safety",
    summary_km: "ខ្សែផាស-ខ្សែណឺត កុងតាក់ហ្វុយហ្ស៊ីប-ឌីស្យុងទ័រ ខ្សែដី និងការការពារឆ្លងចរន្ត",
    summary_en: "Live vs neutral wires, fuses & circuit breakers (I_max = P/U), earthing wire, and short-circuit prevention",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-11" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែកខ្សែភ្លើង ៣ ប្រភេទក្នុងផ្ទះ (ខ្សែផាស Live, ខ្សែណឺត Neutral, ខ្សែដី Earth)។
- ជ្រើសរើសហ្វុយហ្ស៊ីប-ឌីស្យុងទ័រត្រឹមត្រូវ និងពន្យល់គ្រោះថ្នាក់នៃការឆ្លងចរន្ត (Short Circuit)។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ប្រភពភ្លើងផ្ទះ៖** កម្ពុជាប្រើតង់ស្យុងឆ្លាស់ $220\\text{ V}$ ប្រេកង់ $50\\text{ Hz}$។
2. **ហ្វុយហ្ស៊ីប និងឌីស្យុងទ័រ៖** ត្រូវតភ្ជាប់លើ **ខ្សែផាស (Live Wire)** ដើម្បីផ្តាច់ភ្លើងមុនពេលចរន្តលើសកម្រិតបណ្តាលឱ្យឆេះខ្សែភ្លើង។
3. **ខ្សែដី (Earthing)៖** ភ្ជាប់សំបកលោហៈម៉ាស៊ីនបោកគក់-ទូទឹកកកចុះដី ការពារកុំឱ្យឆក់មនុស្សពេលលេចធ្លាយចរន្ត។
4. **គ្រោះថ្នាក់ ២ យ៉ាង៖** ការឆ្លងចរន្ត (Live ប៉ះ Neutral ផ្ទាល់ ធ្វើឱ្យ $I$ កើនខ្លាំងភ្លាម) និងលើសចំណុះ (Overload៖ ដោតឧបករណ៍ច្រើនពេកលើព្រីតែមួយ)។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន៖** ហេតុអ្វីមិនត្រូវប៉ះព្រីភ្លើងពេលដៃសើម? ព្រោះទឹកមានជាតិរ៉ែបន្ថយរេស៊ីស្តង់ស្បែកយ៉ាងខ្លាំង បណ្តាលឱ្យចរន្តឆក់ធ្ងន់ធ្ងរ។
- **មធ្យម៖** ម៉ាស៊ីនកម្តៅ $2,200\\text{ W}$ ប្រើ $220\\text{ V}$ ទាញចរន្ត $I = 2200/220 = 10\\text{ A}$ — គួរប្រើហ្វុយហ្ស៊ីប $13\\text{ A}$ ឬ $15\\text{ A}$ (មិនអាចប្រើ $5\\text{ A}$ ទេ ព្រោះនឹងដាច់ភ្លាម)!
- **ខ្ពស់៖** ជំនួសលួសទង់ដែងក្រាស់ចូលក្នុងហ្វុយហ្ស៊ីបដែលដាច់គឺគ្រោះថ្នាក់បំផុត ព្រោះវាមិនរលាយផ្តាច់ភ្លើងពេលលើសបន្ទុក បង្កជាអគ្គិភ័យ។`,
    body_en: `## Home Electricity & Safety
Switches and fuses go on the Live wire ($220\\text{ V}$ AC in Cambodia); Earth wires protect users from leaking metal casings.`,
  },
  {
    id: "les-g8-phys-u4-exam",
    grade: 8,
    sort_order: 17,
    title_km: "វិញ្ញាសាជំពូកទី ៤ ៖ អគ្គិសនី និងសុវត្ថិភាពគេហដ្ឋាន",
    title_en: "Unit 4 Exam: Electricity & Household Safety",
    summary_km: "តេស្តសំយោគជំពូកទី ៤៖ សៀគ្វីស៊េរី-ខ្នែង បន្ទុក Q=It អានុភាព P=UI ថ្លៃភ្លើង kWh និងសុវត្ថិភាព",
    summary_en: "Unit 4 exam covering charges, circuits, electrical power P=UI, kWh energy billing, fuses, and safety",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-u4-exam" },
    body_km: `## ១. សង្ខេបរូបមន្តស្នូលជំពូកទី ៤
- $Q = I \\cdot t$, $P = U \\cdot I$, $E = P \\cdot t$ ($1\\text{ kWh} = 3.6 \\times 10^6\\text{ J}$)
- អំពែម៉ែត្រ → ស៊េរី, វ៉ុលម៉ែត្រ → ខ្នែង, កុងតាក់-ហ្វុយហ្ស៊ីប → ខ្សែផាស`,
    body_en: `## Unit 4 Exam Review
Practice $Q = It$, $P = UI$, kWh bill estimation, fuse sizing, and series/parallel behavior.`,
  },
  {
    id: "les-g8-phys-12",
    grade: 8,
    sort_order: 18,
    title_km: "សូរសំឡេង លំញ័រ និងល្បឿនដំណាលសូរ",
    title_en: "Sound Production, Mediums & Wave Speed",
    summary_km: "ប្រភពសូរពីលំញ័រ ការដាល់ឆ្លងកាត់សូលីត-រាវ-ឧស្ម័ន សុញ្ញាកាស និងការគណនា Echo d = v·t/2",
    summary_en: "Vibrating sources, propagation in solids > liquids > gases, vacuum block, and echo range finding",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-12" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់កំណើតសូរពី **លំញ័រ (Vibration)** និងមូលហេតុដែលសូរមិនអាចឆ្លងកាត់ **សុញ្ញាកាស (Vacuum)**។
- ប្រៀបធៀបល្បឿនសូរក្នុងសូលីត រាវ និងឧស្ម័ន រួមទាំងគណនាចម្ងាយពីសំឡេងខ្ទរ (Echo)។

## ២. ទ្រឹស្តីស្នូល និងរូបមន្ត (Core Theory)
1. **ការដាល់សូរ៖** សូរជា **រលកមេកានិច** ត្រូវការមជ្ឈដ្ឋានរូបធាតុ៖ $v_{\\text{solid}} > v_{\\text{liquid}} > v_{\\text{gas}}$។
   - ខ្យល់ ($20^\\circ\\text{C}$) $\\approx 340\\text{ m/s}$, ទឹក $\\approx 1,500\\text{ m/s}$, ដែក $\\approx 5,000\\text{ m/s}$។
2. **សំឡេងខ្ទរ (Echo) និងសូណារ (Sonar)៖** សំឡេងរត់ទៅជញ្ជាំងហើយត្រឡប់មកវិញ ($2d = v \\cdot t$)៖
   $$d = \\frac{v \\cdot t}{2}$$
3. **សូរ vs ពន្លឺ៖** ពន្លឺរត់ $3 \\times 10^8\\text{ m/s}$ លឿនជាងសូរ ($340\\text{ m/s}$) ស្ទើរមួយលានដង! ដូច្នេះយើងឃើញផ្លេកបន្ទោរ **មុន** ឮផ្គរលាន់។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន៖** ដាក់កណ្តឹងអគ្គិសនីក្នុងកែវបូមខ្យល់ចេញអស់ ⇒ ឃើញញញួរគោះតែមិនឮសំឡេង!
- **មធ្យម៖** ឃើញផ្លេកបន្ទោរ ក្រោយ $5\\text{ s}$ ទើបឮផ្គរ ($v = 340\\text{ m/s}$) ⇒ ចម្ងាយពពក $d = 340 \\times 5 = 1,700\\text{ m}$ (សូររត់តែមួយជើង)។
- **ខ្ពស់៖** ស្រែកទល់មុខជ្រលងភ្នំឮខ្ទរវិញក្រោយ $3\\text{ s}$ ⇒ ចម្ងាយភ្នំ $d = \\frac{340 \\times 3}{2} = 510\\text{ m}$!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ភ្លេចចែកនឹង $2$ ក្នុងបញ្ហា Echo/Sonar ប៉ុន្តែបើជាផ្គរលាន់កុំចែកនឹង $2$ (ព្រោះផ្គររត់តែពីពពកមកយើង)!`,
    body_en: `## Sound & Echoes
Sound needs matter ($v_{\\text{solid}} > v_{\\text{liquid}} > v_{\\text{gas}}$). Echo distance uses $d = vt/2$, whereas lightning-thunder distance uses $d = vt$.`,
  },
  {
    id: "les-g8-phys-13",
    grade: 8,
    sort_order: 19,
    title_km: "ការដាល់ត្រង់នៃពន្លឺ ស្រមោល និងចំណាំងផ្លាតកញ្ចក់រាប",
    title_en: "Rectilinear Light Travel, Shadows & Plane Mirrors",
    summary_km: "កាំពន្លឺ ស្រមោលខ្មៅ-ស្រមោលព្រាល ច្បាប់ចំណាំងផ្លាត θi = θr និងលក្ខណៈរូបភាពក្នុងកញ្ចក់រាប",
    summary_en: "Rectilinear propagation, umbra/penumbra eclipses, law of reflection (i = r), and plane mirror images",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-13" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់ការកកើតស្រមោលងងឹត (Umbra), ស្រមោលព្រាល (Penumbra) និងសូរ្យគ្រាស-ចន្ទគ្រាស។
- អនុវត្តច្បាប់ចំណាំងផ្លាតពន្លឺ ($i = r$) និងកំណត់លក្ខណៈរូបភាពតាមកញ្ចក់រាប។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ការដាល់ត្រង់នៃពន្លឺ៖** ក្នុងមជ្ឈដ្ឋានស្មើសាច់និងថ្លា ពន្លឺធ្វើដំណើរតាម **បន្ទាត់ត្រង់** (គ្មានស្រមោលបើពន្លឺកោង)។
   - **សូរ្យគ្រាស៖** ព្រះចន្ទស្ថិតនៅចន្លោះព្រះអាទិត្យ និងផែនដី។
   - **ចន្ទគ្រាស៖** ផែនដីស្ថិតនៅចន្លោះព្រះអាទិត្យ និងព្រះចន្ទ។
2. **ច្បាប់ចំណាំងផ្លាតពន្លឺ (Law of Reflection)៖** មុំប៉ះ $i$ និងមុំផ្លាត $r$ វាស់ធៀបនឹង **បន្ទាត់កែង (Normal)** ហើយ **$i = r$**។
3. **រូបភាពតាមកញ្ចក់រាប៖** រូបភាពនិម្មិត ឈរត្រង់ ទំហំស្មើវត្ថុដើម ចម្ងាយពីកញ្ចក់ស្មើគ្នា តែឆ្លាស់ឆ្វេង-ស្តាំ។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន៖** ឈរចម្ងាយ $1.5\\text{ m}$ មុខកញ្ចក់រាប ⇒ ចម្ងាយរវាងអ្នកនិងរូបភាពក្នុងកញ្ចក់ $= 1.5 + 1.5 = 3.0\\text{ m}$!
- **មធ្យម៖** កាំពន្លឺចាំងប៉ះកញ្ចក់ធ្វើមុំ $30^\\circ$ ជាមួយផ្ទៃកញ្ចក់ ⇒ មុំប៉ះធៀបបន្ទាត់កែង $i = 90^\\circ - 30^\\circ = 60^\\circ$, មុំផ្លាត $r = 60^\\circ$។
- **ខ្ពស់៖** កាំពន្លឺប៉ះកញ្ចក់ ១ នៅ $i_1 = 40^\\circ$ ផ្លាតទៅកញ្ចក់ ២ ដែលកែង ($90^\\circ$) នឹងកញ្ចក់ ១ ⇒ មុំប៉ះលើកញ្ចក់ ២ គឺ $i_2 = 90^\\circ - 40^\\circ = 50^\\circ$ ហើយកាំចុងក្រោយផ្លាត **ស្របផ្ទុយទិស** នឹងកាំដើម (គោលការណ៍ចំណាំងត្រឡប់)។`,
    body_en: `## Rectilinear Optics & Mirrors
Light travels straight in uniform media. Reflection law $i = r$ measures angles from the Normal; plane mirror images sit behind the glass at equal distance.`,
  },
  {
    id: "les-g8-phys-13-p1",
    grade: 8,
    sort_order: 20,
    title_km: "អនុវត្តន៍៖ លំហាត់គណនាសំឡេងខ្ទរ និងមុំកញ្ចក់រាប",
    title_en: "Practice: Echo Range & Reflection Angle Drills",
    summary_km: "លំហាត់គណនាចម្ងាយសូណារ ផ្គរលាន់ មុំប៉ះ-មុំផ្លាតកញ្ចក់ពីរ និងចម្ងាយរូបភាពកញ្ចក់រាប",
    summary_en: "Mixed numerical drills for sonar/echo distances, thunderstorm delay, mirror geometry, and virtual images",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-13-p1" },
    body_km: `## ១. ចំណុចគន្លឹះដោះស្រាយលំហាត់រលក និងពន្លឺ
- **Echo vs ផ្គរលាន់៖** Echo/Sonar ទៅ-មក ($2d = v t$); ផ្គរលាន់ទៅតែម្ខាង ($d = v t$)។
- **មុំប៉ះ $i$៖** តែងវាស់ពី **បន្ទាត់កែង (Normal)** មិនមែនពីផ្ទៃកញ្ចក់ទេ! $i = 90^\\circ - \\text{glancing angle}$។

## ២. ឧទាហរណ៍លំហាត់
- **មូលដ្ឋាន៖** មុំប៉ះ $i = 25^\\circ$ ⇒ មុំរវាងកាំប៉ះនិងកាំផ្លាត $= i + r = 50^\\circ$។
- **មធ្យម៖** នាវាបញ្ជូនសូណារ ($v = 1,500\\text{ m/s}$) ទទួលសញ្ញាវិញក្រោយ $2.4\\text{ s}$ ⇒ ជម្រៅសមុទ្រ $d = \\frac{1500 \\times 2.4}{2} = 1,800\\text{ m}$។
- **ខ្ពស់៖** កញ្ចក់រាបបង្វិលមុំ $\\alpha = 10^\\circ$ ពេលកាំចូលថេរ ⇒ កាំផ្លាតបង្វិលមុំ $2\\alpha = 20^\\circ$!`,
    body_en: `## Practice: Sound & Mirrors
Remember: Sonar/Echo divides $vt$ by 2; mirror rotation by $\\alpha$ rotates the reflected ray by $2\\alpha$.`,
  },
  {
    id: "les-g8-phys-u5-exam",
    grade: 8,
    sort_order: 21,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ រូបវិទ្យាទូទៅ",
    title_en: "Grade 8 Physics Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ១–៥ ៖ ចលនា សម្ពាធ អាកស៊ីម៉ែត ការងារ កម្តៅ ម៉ាញេទិច អគ្គិសនី សូរ និងពន្លឺ",
    summary_en: "Capstone exam integrating rectilinear motion, hydrostatics, buoyancy, work, heat, magnetism, circuits, sound & light",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g8-phys-u5-exam" },
    body_km: `## ១. ផែនទីរំលឹករូបវិទ្យាថ្នាក់ទី ៨ ទាំង ៥ ជំពូក
1. **ចលនា & កម្លាំង៖** $v=d/t$, $a=\\Delta v/t$, $P=mg$, ទន្លាក់សេរី។
2. **សន្ទនីយ៍ & មេកានិច៖** $P=F/S=\\rho gh$, $F_A=\\rho V g$, $W=Fd$, $P=W/t$។
3. **កម្តៅ & ម៉ាញេទិច៖** $Q=mc\\Delta T$, អេឡិចត្រូម៉ាញេទិច ($N, I$, ស្នូលដែក)។
4. **អគ្គិសនី៖** $Q=It$, $P=UI$, $E=Pt$ ($\\text{kWh}$), ខ្សែផាស-ណឺត-ដី។
5. **សូរ & ពន្លឺ៖** $d_{\\text{echo}}=vt/2$, $i=r$ ធៀបបន្ទាត់កែង, កញ្ចក់រាប។`,
    body_en: `## Grade 8 Physics Final Exam
Comprehensive review across all five MoEYS Grade 8 Physics units.`,
  },

  // ============================================================================
  // GRADE 8 CHEMISTRY EXPANSIONS (15 blocks matching 5 MoEYS Units = 20 total)
  // ============================================================================
  {
    id: "les-g8-chem-06",
    grade: 8,
    sort_order: 1,
    title_km: "រចនាសម្ព័ន្ធអាតូម និងតារាងខួប ២០ ធាតុដំបូង",
    title_en: "Atomic Structure & the First 20 Periodic Elements",
    summary_km: "ប្រូតុង (+) ណឺត្រុង (0) អេឡិចត្រុង (-) លេខអាតូម Z ម៉ាសអាតូម A = Z + N និងនិមិត្តសញ្ញា 20 ធាតុ",
    summary_en: "Subatomic particles (p, n, e), atomic number Z, mass number A = Z + N, and elements 1-20",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់ធាតុផ្សំ ៣ នៃអាតូម (ប្រូតុង, ណឺត្រុង, អេឡិចត្រុង) បន្ទុក និងទីតាំងក្នុងអាតូម។
- គណនាចំនួនភាគល្អិតពីនិមិត្តសញ្ញានុយក្លេអ៊ែ $^A_Z X$ និងចាំនិមិត្តសញ្ញាធាតុទី 1–20។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ស្នូលអាតូម (Nucleus)៖** ផ្ទុក **ប្រូតុង ($p^+$)** និង **ណឺត្រុង ($n^0$)**។ ពពកខាងក្រៅផ្ទុក **អេឡិចត្រុង ($e^-$)** វិលជុំវិញ។
2. **ភាពណឺតអគ្គិសនី៖** ក្នុងអាតូមណឺត $p^+ = e^- = Z$ (លេខអាតូម)។ ម៉ាសអាតូម $A = Z + N$ ⇒ **$N = A - Z$**។
3. **២០ ធាតុដំបូង៖** $\\text{H, He, Li, Be, B, C, N, O, F, Ne, Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca}$។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន៖** សូដ្យូម $^{23}_{11}\\text{Na}$ មាន $p = 11$, $e = 11$, និងណឺត្រុង $N = 23 - 11 = 12$។
- **មធ្យម៖** និមិត្តសញ្ញាម៉ាញ៉េស្យូម (លេខ 12) គឺ $\\text{Mg}$ រីឯប៉ូតាស្យូម (លេខ 19, Kalium) គឺ $\\text{K}$។
- **ខ្ពស់៖** អ៊ីយ៉ុង $\\text{Ca}^{2+}$ ($Z = 20$) បាត់បង់អេឡិចត្រុង $2$ ដូច្នេះមាន $p = 20$ ដដែល តែ $e = 18$!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំលេខណឺត្រុង $N$ ស្មើលេខប្រូតុង $Z$ ជានិច្ច! ចំពោះធាតុធ្ងន់ជាង $\\text{Ca}$ (ឧ. $\\text{Na}, \\text{Fe}$) $N > Z$។`,
    body_en: `## Atomic Structure & Elements 1-20
Neutral atoms satisfy $p = e = Z$ and $N = A - Z$. Know the symbols for the first 20 elements including Na, K, Cl, Ca.`,
  },
  {
    id: "les-g8-chem-07",
    grade: 8,
    sort_order: 2,
    title_km: "អង្គធាតុសុទ្ធ សមាសធាតុ ម៉ូលេគុល និងម៉ាសម៉ូលេគុល",
    title_en: "Pure Substances, Compounds & Molecular Mass",
    summary_km: "អង្គធាតុទោល (O₂, Fe) vs សមាសធាតុ (H₂O, CO₂), សមាសភាពអាតូម និងការគណនាម៉ាសម៉ូលេគុល M",
    summary_en: "Elements vs compounds, atom counting in formulas with parentheses, and molecular mass calculation",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ញែករវាង **អង្គធាតុទោល (Simple Substance)**, **សមាសធាតុ (Compound)** និង **ល្បាយ (Mixture)**។
- គណនាម៉ាសម៉ូលេគុល ($M$) នៃសមាសធាតុពីម៉ាសអាតូម ($H=1, C=12, N=14, O=16, Na=23, S=32, Ca=40$)។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **អង្គធាតុទោល៖** បង្កពីអាតូមតែ **១ ប្រភេទ** (ឧ. $\\text{Fe, O}_2, \\text{O}_3, \\text{Cl}_2$)។
2. **សមាសធាតុ៖** បង្កពីអាតូម **២ ប្រភេទឡើងទៅ** ភ្ជាប់គ្នាគីមីក្នុងសមាមាត្រថេរ (ឧ. $\\text{H}_2\\text{O}, \\text{H}_2\\text{SO}_4$)។
3. **ម៉ាសម៉ូលេគុល៖** បូកម៉ាសអាតូមទាំងអស់ក្នុងរូបមន្ត។ ក្នុងវង់ក្រចក ឧ. $\\text{Ca(OH)}_2$ គឺ $1\\text{ Ca}, 2\\text{ O}, 2\\text{ H}$។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន៖** $M(\\text{CO}_2) = 12 + 2(16) = 44$។
- **មធ្យម៖** $M(\\text{H}_2\\text{SO}_4) = 2(1) + 32 + 4(16) = 98$។
- **ខ្ពស់៖** $M(\\text{Ca(NO}_3)_2) = 40 + 2(14 + 3\\times 16) = 40 + 2(62) = 164$។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ភ្លេចគុណសន្ទស្សន៍ក្រៅវង់ក្រចកចូលគ្រប់ធាតុខាងក្នុង (ឧ. $\\text{Al}_2(\\text{SO}_4)_3$ មាន $3\\text{ S}$ និង $12\\text{ O}$)!`,
    body_en: `## Pure Substances & Molecular Mass
Elements contain one atom type; compounds combine 2+ bonded elements. Multiply subscripts outside parentheses across inner atoms when summing molecular mass.`,
  },
  {
    id: "les-g8-chem-u1-exam",
    grade: 8,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ អាតូម តារាងខួប និងរូបមន្តគីមី",
    title_en: "Unit 1 Exam: Atoms, Periodic Elements & Formulas",
    summary_km: "តេស្តសំយោគជំពូកទី ១៖ គណនា p/n/e ធាតុដំបូងទាំង ២០ វ៉ាឡង់ និងម៉ាសម៉ូលេគុល",
    summary_en: "Unit 1 test on atomic particles, periodic symbols 1-20, valency formula construction, and molar mass",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-u1-exam" },
    body_km: `## ១. ចំណុចសំខាន់ៗត្រូវរំលឹកជំពូក ១
- $p^+ = e^- = Z$, $N = A - Z$
- ខ្វែងវ៉ាឡង់ $A^x + B^y \\to A_y B_x$ និងសម្រួលសន្ទស្សន៍រួម
- គណនា $M$ ដោយរាប់អាតូមក្នុងវង់ក្រចកឱ្យបានច្បាស់`,
    body_en: `## Unit 1 Exam Review
Covers subatomic counting, first 20 symbols, cross-valency formulas, and molecular mass.`,
  },
  {
    id: "les-g8-chem-08",
    grade: 8,
    sort_order: 6,
    title_km: "ប្រភេទប្រតិកម្មគីមីទាំង ៤",
    title_en: "Four Types of Chemical Reactions",
    summary_km: "ប្រតិកម្មផ្គុំ (Synthesis), បំបែក (Decomposition), ជំនួសទោល (Single Displacement) និងប្តូរគូ (Double)",
    summary_en: "Classifying combination, decomposition, single displacement, and double displacement reactions",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់ចំណាត់ថ្នាក់ប្រតិកម្មគីមីទាំង ៤ ប្រភេទសំខាន់ៗដោយផ្អែកលើលំនាំអង្គធាតុប្រតិករ និងកកើត។

## ២. លំនាំទាំង ៤ (4 Core Patterns)
1. **ប្រតិកម្មផ្គុំ / សំយោគ (Combination: $A + B \\to AB$)៖** សារធាតុ ២ ឬច្រើនផ្គុំកើតសារធាតុថ្មី ១ (ឧ. $4\\text{Na} + \\text{O}_2 \\to 2\\text{Na}_2\\text{O}$).
2. **ប្រតិកម្មបំបែក (Decomposition: $AB \\to A + B$)៖** សារធាតុ ១ បែកជាសារធាតុតូចៗ ២ ឬច្រើន (ឧ. $\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2$).
3. **ប្រតិកម្មជំនួសទោល (Single Displacement: $A + BC \\to AC + B$)៖** ធាតុទោលសកម្មដេញជំនួសធាតុខ្សោយក្នុងសមាសធាតុ (ឧ. $\\text{Fe} + \\text{CuSO}_4 \\to \\text{FeSO}_4 + \\text{Cu}$).
4. **ប្រតិកម្មប្តូរគូ (Double Displacement: $AB + CD \\to AD + CB$)៖** អ៊ីយ៉ុងពីរដូរដៃគូគ្នា (ឧ. $\\text{AgNO}_3 + \\text{NaCl} \\to \\text{AgCl}\\downarrow + \\text{NaNO}_3$).

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** $\\text{2H}_2\\text{O} \\to 2\\text{H}_2 + \\text{O}_2$ ជាប្រតិកម្ម **បំបែក** (1 ក្លាយជា 2)។
- **មធ្យម៖** ដាក់ដែកគោលក្នុងទឹកខៀវ $\\text{CuSO}_4$ ប្រែពណ៌បៃតងខ្ចីដោយស្រទាប់ទង់ដែងតោង៖ ប្រតិកម្ម **ជំនួសទោល**។
- **ខ្ពស់៖** ប្រតិកម្មបន្សាប $\\text{HCl} + \\text{NaOH} \\to \\text{NaCl} + \\text{H}_2\\text{O}$ ជាករណីពិសេសនៃ **ប្តូរគូ**!`,
    body_en: `## Four Reaction Types
Combination ($A+B \\to AB$), Decomposition ($AB \\to A+B$), Single Displacement ($A+BC \\to AC+B$), Double Displacement ($AB+CD \\to AD+CB$).`,
  },
  {
    id: "les-g8-chem-02-p1",
    grade: 8,
    sort_order: 7,
    title_km: "អនុវត្តន៍៖ ថ្លឹងសមីការគីមី និងគណនាច្បាប់រក្សាម៉ាស",
    title_en: "Practice: Equation Balancing & Mass Conservation",
    summary_km: "លំហាត់ថ្លឹងសមីការសេស-គូ អុកស៊ីតកម្មលោហៈ-អ៊ីដ្រូកាបូន និងគណនាម៉ាសសារធាតុតាមច្បាប់ឡាវ័រហ្ស៊ីយេ",
    summary_en: "Odd-even balancing strategy, polyatomic group shortcuts, hydrocarbon combustion, and Lavoisier mass puzzles",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-02-p1" },
    body_km: `## ១. បច្ចេកទេសថ្លឹងសមីការលឿន
- **វិធីសេស-គូ៖** បើម្ខាងសេស ម្ខាងគូ (ឧ. $\\text{O}_2$ vs $\\text{Fe}_2\\text{O}_3$) គុណខាងសេសនឹង **2** សិន៖ $4\\text{Fe} + 3\\text{O}_2 \\to 2\\text{Fe}_2\\text{O}_3$!
- **ចង្កោមអ៊ីយ៉ុងមិនបែក (Polyatomic Shortcut)៖** រាប់ $\\text{SO}_4, \\text{NO}_3$ ជា ១ ដុំរួម បើវាមិនផ្លាស់ប្តូររចនាសម្ព័ន្ធ។

## ២. ឧទាហរណ៍ ៣ កម្រិត
- **មូលដ្ឋាន៖** $2\\text{Mg} + \\text{O}_2 \\to 2\\text{MgO}$។
- **មធ្យម៖** $2\\text{Al} + 6\\text{HCl} \\to 2\\text{AlCl}_3 + 3\\text{H}_2\\uparrow$ (គូ 3 Cl vs 2 H តម្រូវ 6 HCl)។
- **ខ្ពស់៖** $4\\text{P} + 5\\text{O}_2 \\to 2\\text{P}_2\\text{O}_5$ (តម្រូវ $O$ បាន $10$ ទាំងសងខាង)។`,
    body_en: `## Practice: Balancing & Mass
Double odd counts first, keep unchanged polyatomic groups intact, and verify reactant mass sum = product mass sum.`,
  },
  {
    id: "les-g8-chem-u2-exam",
    grade: 8,
    sort_order: 8,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ច្បាប់រក្សាម៉ាស និងតុល្យភាពសមីការ",
    title_en: "Unit 2 Exam: Mass Conservation & Reactions",
    summary_km: "តេស្តសំយោគជំពូកទី ២៖ ប្រភេទប្រតិកម្ម ការថ្លឹងសមីការ និងច្បាប់រក្សាម៉ាសឡាវ័រហ្ស៊ីយេ",
    summary_en: "Unit 2 test covering reaction classification, multi-step balancing, and mass conservation calculations",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-u2-exam" },
    body_km: `## ១. រំលឹកជំពូក ២
- មេគុណស្ទ័រគ្យូម៉េទ្រីត្រូវធ្វើឱ្យអាតូមគ្រប់ធាតុស្មើគ្នាទាំងសងខាង។
- ម៉ាសសរុបប្រតិករដែលចូលរួម = ម៉ាសសរុបផលិតផលកកើត។`,
    body_en: `## Unit 2 Exam Review
Master reaction balancing and mass balance before moving into specific gases and oxides.`,
  },
  {
    id: "les-g8-chem-09",
    grade: 8,
    sort_order: 10,
    title_km: "ទឹក (H₂O) អេឡិចត្រូលីស និងការសំយោគទឹក",
    title_en: "Water Composition, Electrolysis & Synthesis",
    summary_km: "សមាសភាពមាឌ 2:1 (H₂ : O₂) តាមអេឡិចត្រូលីសទឹក និងសមាសភាពម៉ាស 1:8 (H : O)",
    summary_en: "Water electrolysis 2H2O → 2H2 + O2 (2:1 volume ratio) and mass ratio 1:8 (11.1% H, 88.9% O)",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-09" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់ពិសោធន៍វិភាគទឹកដោយចរន្តអគ្គិសនី (Electrolysis) និងកំណត់ឧស្ម័ននៅអេឡិចត្រូតទាំងពីរ។
- គណនាសមាមាត្រមាឌ ($2:1$) និងសមាមាត្រម៉ាស ($1:8$) ក្នុងទឹក $\\text{H}_2\\text{O}$។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **អេឡិចត្រូលីសទឹក៖** $2\\text{H}_2\\text{O} \\xrightarrow{\\text{ចរន្តអគ្គិសនី}} 2\\text{H}_2\\uparrow + \\text{O}_2\\uparrow$
   - នៅប៉ូលដក (**កាតូត $-$**) កើត **អ៊ីដ្រូសែន $\\text{H}_2$ មាឌ $2$ ភាគ**!
   - នៅប៉ូលបូក (**អាណូត $+$**) កើត **អុកស៊ីសែន $\\text{O}_2$ មាឌ $1$ ភាគ**!
   - គេបន្ថែម $\\text{H}_2\\text{SO}_4$ ឬ $\\text{NaOH}$ តិចតួចដើម្បីជួយឱ្យទឹកចម្លងចរន្តល្អ។
2. **សមាសភាពម៉ាសទឹក ($M = 18$)៖** $m_H : m_O = 2 : 16 = 1 : 8$ ($\\approx 11.1\\%$ H និង $\\approx 88.9\\%$ O)។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** បើអេឡិចត្រូលីសផ្តល់ $15\\text{ mL}$ ឧស្ម័ន $\\text{O}_2$ នៅអាណូត នោះនៅកាតូតទទួលបាន $2 \\times 15 = 30\\text{ mL}$ ឧស្ម័ន $\\text{H}_2$។
- **មធ្យម៖** ក្នុងទឹក $90\\text{ g}$ មានអ៊ីដ្រូសែន $90 \\times \\frac{1}{9} = 10\\text{ g}$ និងអុកស៊ីសែន $80\\text{ g}$។
- **ខ្ពស់៖** សំយោគ $4\\text{ g}$ $\\text{H}_2$ ជាមួយ $40\\text{ g}$ $\\text{O}_2$ ($m_H:m_O = 1:8$): ប្រើ $\\text{O}_2$ តែ $4 \\times 8 = 32\\text{ g}$ ដូច្នេះសល់ $\\text{O}_2$ $8\\text{ g}$ និងបានទឹក $36\\text{ g}$!`,
    body_en: `## Water Electrolysis & Synthesis
$2H_2O \\to 2H_2 + O_2$ produces twice the volume of $H_2$ (at cathode $-$) as $O_2$ (at anode $+$), and a $1:8$ H-to-O mass ratio.`,
  },
  {
    id: "les-g8-chem-10",
    grade: 8,
    sort_order: 11,
    title_km: "ចំណាត់ថ្នាក់ និងនាមវលីនៃអុកស៊ីត",
    title_en: "Classification & Naming of Oxides",
    summary_km: "អុកស៊ីតបាស (លោហៈ + O) vs អុកស៊ីតអាស៊ីត (អលោហៈ + O), ប្រតិកម្មជាមួយទឹក និងការហៅឈ្មោះ",
    summary_en: "Basic metal oxides (CaO, Na2O) vs acidic nonmetal oxides (CO2, SO3) and oxide reactions with water",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-10" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់អុកស៊ីតជាសមាសធាតុនៃធាតុ ១ ផ្សំជាមួយអុកស៊ីសែន ($R_x O_y$)។
- បែងចែក **អុកស៊ីតបាស (Basic Oxides)** និង **អុកស៊ីតអាស៊ីត (Acidic Oxides)** និងហៅឈ្មោះត្រឹមត្រូវ។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **អុកស៊ីតបាស (លោហៈ + O)៖** ឧ. $\\text{Na}_2\\text{O}, \\text{CaO}, \\text{Fe}_2\\text{O}_3, \\text{CuO}$។ អុកស៊ីតបាសរលាយខ្លះ ($\\text{Na}_2\\text{O}, \\text{CaO}$) បង្កើតបាសជាមួយទឹក៖ $\\text{CaO} + \\text{H}_2\\text{O} \\to \\text{Ca(OH)}_2$។
2. **អុកស៊ីតអាស៊ីត (អលោហៈ + O)៖** ឧ. $\\text{CO}_2, \\text{SO}_2, \\text{SO}_3, \\text{P}_2\\text{O}_5$។ បង្កើតអាស៊ីតជាមួយទឹក៖ $\\text{SO}_3 + \\text{H}_2\\text{O} \\to \\text{H}_2\\text{SO}_4$ (ភ្លៀងអាស៊ីត!)។
3. **ការហៅឈ្មោះ៖** លោហៈពហុវ៉ាឡង់ដាក់លេខរ៉ូម៉ាំង៖ $\\text{FeO}$ (ដែក II អុកស៊ីត), $\\text{Fe}_2\\text{O}_3$ (ដែក III អុកស៊ីត); អលោហៈប្រើបុព្វបទចំនួន៖ $\\text{CO}_2$ (កាបូនឌីអុកស៊ីត), $\\text{P}_2\\text{O}_5$ (ឌីផូស្វ័រប៉ង់តាអុកស៊ីត)។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** $\\text{MgO}$ ជាអុកស៊ីតបាស (ព្រោះ $\\text{Mg}$ ជាលោហៈ)។
- **មធ្យម៖** $\\text{SO}_2 + \\text{H}_2\\text{O} \\to \\text{H}_2\\text{SO}_3$ (អាស៊ីតស៊ុលភួរ៉ឺ)។
- **ខ្ពស់៖** កំបោររស់ $\\text{CaO}$ លាយទឹកឡើងក្តៅក្លាយជាទឹកកំបោរ $\\text{Ca(OH)}_2$ ប្តូរលីតមុសក្រហមទៅខៀវ។`,
    body_en: `## Oxides Classification
Metal oxides are typically basic ($CaO + H_2O \\to Ca(OH)_2$); nonmetal oxides are typically acidic ($SO_3 + H_2O \\to H_2SO_4$).`,
  },
  {
    id: "les-g8-chem-u3-exam",
    grade: 8,
    sort_order: 12,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ អុកស៊ីសែន ទឹក និងអុកស៊ីត",
    title_en: "Unit 3 Exam: Oxygen, Water & Oxides",
    summary_km: "តេស្តសំយោគជំពូកទី ៣៖ ការផលិត O₂ ប្រតិកម្មឆេះ អេឡិចត្រូលីសទឹក 2:1 និងអុកស៊ីតបាស-អាស៊ីត",
    summary_en: "Unit 3 exam integrating O2 lab prep, combustion equations, water electrolysis 2:1 ratio, and oxide chemistry",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-u3-exam" },
    body_km: `## ១. រំលឹកជំពូក ៣
- $2\\text{KClO}_3 \\to 2\\text{KCl} + 3\\text{O}_2$, $2\\text{H}_2\\text{O} \\to 2\\text{H}_2\\text{ (កាតូត)} + \\text{O}_2\\text{ (អាណូត)}$។
- អុកស៊ីតបាស + ទឹក → បាស; អុកស៊ីតអាស៊ីត + ទឹក → អាស៊ីត។`,
    body_en: `## Unit 3 Exam Review
Covers oxygen generation, combustion, water composition, and acidic/basic oxides.`,
  },
  {
    id: "les-g8-chem-11",
    grade: 8,
    sort_order: 14,
    title_km: "កាបូន CO, CO₂ និងតេស្តទឹកកំបោរថ្លា",
    title_en: "Carbon, CO vs CO₂ & Limewater Carbonate Test",
    summary_km: "អញ្ញរូបកាបូន (ពេជ្រ-ក្រាភីត), ឧស្ម័នពុល CO vs CO₂, ការបំប្លែងជាមួយទឹកកំបោរថ្លា និងថ្មកំបោរ",
    summary_en: "Carbon allotropes, toxic CO vs greenhouse CO2, milky CaCO3 limewater test, and carbonate decomposition",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-11" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ប្រៀបធៀបទម្រង់កាបូន (ពេជ្ររឹងបំផុត vs ក្រាភីតចម្លងភ្លើង) និងគ្រោះថ្នាក់នៃ $\\text{CO}$ ធៀបនឹង $\\text{CO}_2$។
- សរសេរសមីការតេស្ត $\\text{CO}_2$ ជាមួយទឹកកំបោរថ្លា $\\text{Ca(OH)}_2$។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **កាបូនម៉ូណូអុកស៊ីត ($\\text{CO}$)៖** កើតពេលដុតធ្យូងឬសាំង **ខ្វះអុកស៊ីសែន** ($2\\text{C} + \\text{O}_2 \\to 2\\text{CO}$); ពុលសាហាវព្រោះភ្ជាប់ហេម៉ូក្លូប៊ីនរារាំងឈាមដឹក $\\text{O}_2$!
2. **កាបូនឌីអុកស៊ីត ($\\text{CO}_2$)៖** ធ្ងន់ជាងខ្យល់ ($M = 44$ vs $29$), មិនទ្រទ្រង់អំពើឆេះ (ប្រើពន្លត់អគ្គិភ័យ) និងធ្វើឱ្យ **ទឹកកំបោរថ្លាឡើងល្អក់ស**៖
   $$\\text{CO}_2 + \\text{Ca(OH)}_2 \\rightarrow \\text{CaCO}_3\\downarrow + \\text{H}_2\\text{O}$$
3. **ដុតថ្មកំបោរ៖** $\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2\\uparrow$ (ផលិតស៊ីម៉ង់ត៍ និងកំបោររស់)។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ហេតុអ្វីមិនត្រូវដុតធ្យូងកម្តៅក្នុងបន្ទប់បិទជិត? ការពារកុំឱ្យពុលឧស្ម័ន $\\text{CO}$ គ្មានក្លិនគ្មានពណ៌!
- **មធ្យម៖** បញ្ចូល $\\text{CO}_2$ ក្នុងទឹកកំបោរថ្លា $\\text{Ca(OH)}_2$ កើតកករស $\\text{CaCO}_3$ ជាតេស្តស្តង់ដាររក $\\text{CO}_2$។
- **ខ្ពស់៖** ល្បាយសំណល់ថ្មកំបោរ $\\text{CaCO}_3$ ផ្សំអាស៊ីត $\\text{HCl}$ ផលិតឧស្ម័ន $\\text{CO}_2$ ពពុះរហ័ស៖ $\\text{CaCO}_3 + 2\\text{HCl} \\to \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$។`,
    body_en: `## Carbon, CO & CO₂
CO arises from incomplete combustion and blocks oxygen transport in blood. CO2 turns clear limewater Ca(OH)2 milky via insoluble CaCO3 precipitate.`,
  },
  {
    id: "les-g8-chem-12",
    grade: 8,
    sort_order: 15,
    title_km: "សូលុយស្យុង កំហាប់ភាគរយ (C%) និងការពង្រាវ",
    title_en: "Aqueous Solutions, Mass Percent C% & Dilution",
    summary_km: "សារធាតុរលាយ សារធាតុរំលាយ ម៉ាសសូលុយស្យុង, រូបមន្ត C% = (m_solute / m_soln) × 100% និងក្បួនពង្រាវ",
    summary_en: "Solute + solvent mass, percent concentration C% = (m_solute / m_solution) × 100%, and water dilution math",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-12" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនាកំហាប់ភាគរយម៉ាស $C\\%$ និងម៉ាសអំបិល-ទឹកសម្រាប់រៀបចំសូលុយស្យុង។
- គណនាកំហាប់ថ្មីក្រោយចាក់ទឹកបន្ថែម (ពង្រាវ) ឬបន្ថែមធាតុរលាយ។

## ២. ទ្រឹស្តីស្នូល និងរូបមន្ត (Core Formulas)
1. **ម៉ាសសូលុយស្យុង៖** $m_{\\text{dd}} = m_{\\text{ធាតុរលាយ}} + m_{\\text{ទឹក (រំលាយ)}}$
2. **កំហាប់ភាគរយម៉ាស៖**
   $$C\\% = \\frac{m_{\\text{ct}}}{m_{\\text{dd}}} \\times 100\\%$$
3. **ការពង្រាវ (បន្ថែមទឹក)៖** ម៉ាសធាតុរលាយ $m_{\\text{ct}}$ រក្សាដដែល៖ $m_1 C_1 = m_2 C_2$។

## ៣. ឧទាហរណ៍អនុវត្ត (Basic → Medium → Advanced)
- **មូលដ្ឋាន៖** រំលាយស្ករ $20\\text{ g}$ ក្នុងទឹក $80\\text{ g}$ ⇒ $m_{\\text{dd}} = 100\\text{ g}$ ⇒ $C\\% = \\frac{20}{100} \\times 100\\% = 20\\%$!
- **មធ្យម៖** ត្រូវការទឹកអំបិល $0.9\\%$ (សេរ៉ូមលាងរបួស) ចំនួន $500\\text{ g}$ ⇒ ម៉ាសអំបិល $= 500 \\times 0.009 = 4.5\\text{ g}$ និងទឹក $= 495.5\\text{ g}$។
- **ខ្ពស់៖** ចាក់ទឹក $50\\text{ g}$ ចូលសូលុយស្យុងអំបិល $20\\%$ ម៉ាស $150\\text{ g}$: អំបិលដើម $= 150 \\times 0.2 = 30\\text{ g}$, ម៉ាសសូលុយស្យុងថ្មី $= 200\\text{ g}$ ⇒ $C\\%_{\\text{new}} = \\frac{30}{200} = 15\\%$!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ចែក $m_{\\text{ct}}$ នឹងម៉ាសទឹក ($80\\text{ g}$) ជំនួសឱ្យម៉ាសសូលុយស្យុងសរុប ($100\\text{ g}$) គឺខុស!`,
    body_en: `## Solutions & Mass Concentration C%
$C\\% = \\frac{m_{\\text{solute}}}{m_{\\text{solute}} + m_{\\text{solvent}}} \\times 100\\%$. During water dilution, solute mass remains unchanged ($m_1 C_1 = m_2 C_2$).`,
  },
  {
    id: "les-g8-chem-u4-exam",
    grade: 8,
    sort_order: 16,
    title_km: "វិញ្ញាសាជំពូកទី ៤ ៖ អ៊ីដ្រូសែន កាបូន និងសូលុយស្យុង",
    title_en: "Unit 4 Exam: Hydrogen, Carbon & Solutions",
    summary_km: "តេស្តសំយោគជំពូកទី ៤៖ ប្រតិកម្ម H₂, កាបូន CO/CO₂ តេស្តទឹកកំបោរ និងគណនាកំហាប់ C%",
    summary_en: "Unit 4 exam on hydrogen generation, CO toxicity, CO2 limewater test, and mass percent solution drills",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-u4-exam" },
    body_km: `## ១. រំលឹកជំពូក ៤
- $\\text{Zn} + 2\\text{HCl} \\to \\text{ZnCl}_2 + \\text{H}_2\\uparrow$; $\\text{CO}_2 + \\text{Ca(OH)}_2 \\to \\text{CaCO}_3\\downarrow + \\text{H}_2\\text{O}$
- $C\\% = \\frac{m_{\\text{solute}}}{m_{\\text{solution}}} \\times 100\\%$`,
    body_en: `## Unit 4 Exam Review
Integrates H2 synthesis, carbon oxide reactivity, and solution dilution calculations.`,
  },
  {
    id: "les-g8-chem-13",
    grade: 8,
    sort_order: 18,
    title_km: "នាមវលីអាស៊ីត បាស អំបិល និងប្រតិកម្មបន្សាប",
    title_en: "Acid, Base & Salt Nomenclature and Neutralization",
    summary_km: "ហៅឈ្មោះអាស៊ីត-បាស-អំបិល (Cl⁻, SO₄²⁻, NO₃⁻, CO₃²⁻) និងសមីការបន្សាប Acid + Base → Salt + H₂O",
    summary_en: "Naming acids, metal hydroxides & ionic salts, plus neutralization reactions (Acid + Base → Salt + Water)",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-13" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់រូបមន្ត និងហៅឈ្មោះ **អាស៊ីត**, **បាស (អ៊ីដ្រុកស៊ីត)** និង **អំបិល** ធម្មតា។
- សរសេរនិងថ្លឹងសមីការ **ប្រតិកម្មបន្សាប (Neutralization)**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **អាស៊ីត ($\\text{H}$ + រ៉ាឌីកាល់)៖** $\\text{HCl}$ (ក្លរីឌ្រិច), $\\text{H}_2\\text{SO}_4$ (ស៊ុលផួរិច), $\\text{HNO}_3$ (នីទ្រិច), $\\text{H}_2\\text{CO}_3$ (កាបូនិច)។
2. **បាស (លោហៈ + $\\text{OH}$)៖** $\\text{NaOH}$ (សូដ្យូមអ៊ីដ្រុកស៊ីត), $\\text{KOH}$ (ប៉ូតាស្យូមអ៊ីដ្រុកស៊ីត), $\\text{Ca(OH)}_2$ (កាល់ស្យូមអ៊ីដ្រុកស៊ីត)។
3. **អំបិល (លោហៈ + រ៉ាឌីកាល់)៖** $\\text{NaCl}$ (ក្លរួ), $\\text{CuSO}_4$ (ស៊ុលផាត), $\\text{KNO}_3$ (នីត្រាត), $\\text{CaCO}_3$ (កាបូណាត)។
4. **ប្រតិកម្មបន្សាប៖**
   $$\\text{អាស៊ីត} + \\text{បាស} \\rightarrow \\text{អំបិល} + \\text{ទឹក}$$

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** $\\text{HCl} + \\text{NaOH} \\to \\text{NaCl} + \\text{H}_2\\text{O}$។
- **មធ្យម៖** ថ្នាំព្យាបាលលើសអាស៊ីតក្រពះមាន $\\text{Mg(OH)}_2$ ប្រតិកម្មបន្សាប $\\text{HCl}$៖ $\\text{Mg(OH)}_2 + 2\\text{HCl} \\to \\text{MgCl}_2 + 2\\text{H}_2\\text{O}$។
- **ខ្ពស់៖** ប្រតិកម្មបន្សាបជាមួយស៊ុលផួរិច៖ $\\text{H}_2\\text{SO}_4 + 2\\text{KOH} \\to \\text{K}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$។`,
    body_en: `## Nomenclature & Neutralization
Acid + Base → Salt + H2O. Learn common anions: -Cl (chloride), -SO4 (sulfate), -NO3 (nitrate), -CO3 (carbonate).`,
  },
  {
    id: "les-g8-chem-05-p1",
    grade: 8,
    sort_order: 19,
    title_km: "អនុវត្តន៍៖ តេស្ត pH អាស៊ីត-បាស និងល្បាយសូលុយស្យុង",
    title_en: "Practice: pH Testing, Nomenclature & Concentration Drills",
    summary_km: "លំហាត់ចម្រុះកំណត់ pH និងពណ៌អង្គធាតុចង្អុល ការបន្សាប និងការរៀបចំកំហាប់ភាគរយ C%",
    summary_en: "Mixed application drills spanning indicator colors, compound classification, neutralization, and C% solution prep",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-05-p1" },
    body_km: `## ១. តារាងវិភាគសារធាតុទាំង ៤ ក្រុម
- **អុកស៊ីតបាស ($\\text{CaO}$) vs អុកស៊ីតអាស៊ីត ($\\text{CO}_2$)**
- **អាស៊ីត ($\\text{H}_2\\text{SO}_4$)៖** $\\text{pH} < 7$, លីតមុសខៀវ→ក្រហម
- **បាស ($\\text{NaOH}$)៖** $\\text{pH} > 7$, លីតមុសក្រហម→ខៀវ, ហ្វេណុល→ផ្កាឈូក
- **អំបិល ($\\text{KCl}, \\text{Na}_2\\text{SO}_4$)៖** លោហៈ + រ៉ាឌីកាល់អាស៊ីត`,
    body_en: `## Practice: Classification & Solution Drills
Distinguish oxides, acids, bases, and salts by formula and indicator behavior alongside C% dilution calculations.`,
  },
  {
    id: "les-g8-chem-u5-exam",
    grade: 8,
    sort_order: 20,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ គីមីវិទ្យាទូទៅ",
    title_en: "Grade 8 Chemistry Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ១–៥ ៖ អាតូម វ៉ាឡង់ ថ្លឹងសមីការ O₂-H₂-ទឹក កំហាប់ C% និងអាស៊ីត-បាស-អំបិល",
    summary_en: "Comprehensive Grade 8 Chemistry capstone spanning atoms, valency, balancing, gases, solutions, and acid-base salts",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g8-chem-u5-exam" },
    body_km: `## ១. ផែនទីរំលឹកគីមីវិទ្យាថ្នាក់ទី ៨ ទាំង ៥ ជំពូក
1. **អាតូម & រូបមន្ត៖** $p = e = Z$, $N = A - Z$, ខ្វែងវ៉ាឡង់ $A_y B_x$, ម៉ាសម៉ូលេគុល $M$។
2. **សមីការ & ម៉ាស៖** $\\sum m_{\\text{in}} = \\sum m_{\\text{out}}$, ប្រភេទប្រតិកម្ម ៤។
3. **អុកស៊ីសែន & ទឹក៖** រងើកភ្លើងឆេះឡើងវិញ, $2\\text{H}_2\\text{O} \\to 2\\text{H}_2 + \\text{O}_2$, អុកស៊ីតបាស-អាស៊ីត។
4. **អ៊ីដ្រូសែន កាបូន & សូលុយស្យុង៖** $\\text{Zn}+2\\text{HCl}$, $\\text{CO}_2$+ទឹកកំបោរ, $C\\% = \\frac{m_{\\text{ct}}}{m_{\\text{dd}}}\\times 100\\%$។
5. **អាស៊ីត បាស អំបិល៖** $\\text{pH} < 7$ (ក្រហម), $\\text{pH} > 7$ (ខៀវ/ផ្កាឈូក), $\\text{Acid} + \\text{Base} \\to \\text{Salt} + \\text{H}_2\\text{O}$។`,
    body_en: `## Grade 8 Chemistry Final Exam
Full review preparing students smoothly for Grade 9 Mole & Brevet Chemistry.`,
  },

  // ============================================================================
  // GRADE 8 BIOLOGY EXPANSIONS (15 blocks matching 5 MoEYS Units = 20 total)
  // ============================================================================
  {
    id: "les-g8-bio-06",
    grade: 8,
    sort_order: 1,
    title_km: "សត្វល្អិត ជំងឺរុក្ខជាតិ និងការថែរក្សាដំណាំ",
    title_en: "Crop Pests, Plant Diseases & Sustainable Care",
    summary_km: "សត្វល្អិតបំផ្លាញ (ដង្កូវ មមាចត្នោត) vs ល្អិតមានប្រយោជន៍ (ឃ្មុំ កញ្ចែ), ជំងឺផ្សិត និងវិធី IPM",
    summary_en: "Crop pests vs beneficial pollinators, fungal/viral plant diseases, and Integrated Pest Management (IPM)",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែកសត្វល្អិតមានប្រយោជន៍ (ឃ្មុំ កញ្ចែស៊ីចៃ) និងសត្វល្អិតបំផ្លាញដំណាំ (មមាចត្នោត ដង្កូវស៊ីស្លឹក)។
- អនុវត្តវិធីគ្រប់គ្រងសត្វល្អិតចម្រុះ (**IPM**) ដើម្បីការពារដំណាំ និងបរិស្ថាន។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **សត្វល្អិតមានប្រយោជន៍៖** ឃ្មុំ-មេអំបៅជួយ **ផ្សំលំអងផ្កា**, កញ្ចែអណ្តើកមាស (Ladybug) ស៊ីចៃបៃតង, ជន្លេនជួយបំប៉នដីធូរ។
2. **ជំងឺរុក្ខជាតិ៖** បង្កដោយផ្សិត (ជំងឺរលួយ ឬដុំខ្មៅលើស្លឹកស្រូវ), បាក់តេរី និងវីរុស។
3. **វិធីថែរក្សាដំណាំប្រកបដោយចីរភាព (IPM)៖** បង្វិលមុខដំណាំ (Crop rotation), ប្រើសត្រូវធម្មជាតិ (ជីវសាស្ត្រ), ជ្រើសពូជធន់ជំងឺ និងប្រើថ្នាំគីមីតែពេលចាំបាច់បំផុត។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ឃ្មុំជួយបង្កើនទិន្នផលផ្កា-ផ្លែ ដោយនាំលំអងពីកេសរឈ្មោលទៅកេសរញី។
- **មធ្យម៖** ដាំដំណាំបង្វិល (ស្រូវ → សណ្តែកបាយ) ជួយបង្កើនជាតិអាសូតក្នុងដី និងកាត់ផ្តាច់វដ្តជីវិតសត្វល្អិត។
- **ខ្ពស់៖** ការបាញ់ថ្នាំគីមីផ្តេសផ្តាសសម្លាប់ទាំងសត្វល្អិតមានប្រយោជន៍ និងបំពុលត្រីក្នុងបឹងទន្លេសាប!`,
    body_en: `## Plant Pests & Crop Care
Distinguish pollinators/predators from pests. Integrated Pest Management blends crop rotation, biological control, and minimal targeted sprays.`,
  },
  {
    id: "les-g8-bio-07",
    grade: 8,
    sort_order: 2,
    title_km: "ស្ថានប្រព័ន្ធមូលដ្ឋាន ច្រវាក់ និងបណ្តាញអាហារ",
    title_en: "Local Ecosystems, Food Chains & Food Webs",
    summary_km: "សមាសភាពជីវៈ-អជីវៈ, អ្នកផលិត អ្នកប្រើប្រាស់ អ្នកបំបែក និងច្បាប់ផ្ទេរថាមពល 10% ក្នុងតំបន់ដីសើមកម្ពុជា",
    summary_en: "Biotic/abiotic factors, producers/consumers/decomposers, trophic food webs & 10% energy transfer pyramid",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់កត្តាជីវៈ (ភាវៈរស់) និងអជីវៈ (ពន្លឺ ទឹក សីតុណ្ហភាព ដី) ក្នុងស្ថានប្រព័ន្ធស្រែ-ព្រៃលិចទឹកកម្ពុជា។
- សង់ **ច្រវាក់អាហារ (Food Chain)** និងពន្យល់ **ច្បាប់ថាមពល 10%**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **តួនាទី ៣ ក្រុម៖**
   - **អ្នកផលិត (Producers)៖** រុក្ខជាតិបៃតង សារាយ (ធ្វើរស្មីសំយោគផលិតស្ករ)។
   - **អ្នកប្រើប្រាស់ (Consumers)៖** លំដាប់ ១ ស៊ីរុក្ខជាតិ (កណ្តូប), លំដាប់ ២ ស៊ីសត្វ (កង្កែប), លំដាប់ ៣ (ពស់ ស្ទាំង)។
   - **អ្នកបំបែក (Decomposers)៖** បាក់តេរី និងផ្សិត បំប្លែងសាកសពជាជីរ៉ែត្រឡប់ទៅដី។
2. **លំហូរថាមពល 10%៖** មានតែប្រហែល **$10\\%$** នៃថាមពលប៉ុណ្ណោះផ្ទេរទៅថ្នាក់លើ ($90\\%$ បាត់បង់ជាកម្តៅនិងដំណើរជីវិត)។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** $\\text{ស្មៅស្រូវ (10,000 kJ)} \\to \\text{កណ្តូប (1,000 kJ)} \\to \\text{កង្កែប (100 kJ)} \\to \\text{ពស់ (10 kJ)}$។
- **មធ្យម៖** ព្រួញក្នុងច្រវាក់អាហារចង្អុល **ទិសដៅលំហូរថាមពល** (ពីអាហារ → អ្នកស៊ី)។
- **ខ្ពស់៖** បើថ្នាំពុលបំផ្លាញសត្វកង្កែបអស់ ចំនួនកណ្តូបនឹងហក់ឡើងស៊ីស្រូវ ឯពស់នឹងដាច់ពោះស្លាប់!`,
    body_en: `## Local Ecosystems & Trophic Webs
Producers capture sunlight; consumers pass energy upward (~10% efficiency per level); decomposers recycle mineral nutrients.`,
  },
  {
    id: "les-g8-bio-08",
    grade: 8,
    sort_order: 3,
    title_km: "បន្សាយ អូស្មូស និងទឹកក្នុងកោសិកា",
    title_en: "Diffusion, Osmosis & Cellular Tonicity",
    summary_km: "ដំណើរបន្សាយពីកំហាប់ខ្ពស់ទៅទាប, អូស្មូសទឹកឆ្លងភ្នាស និងភាពប៉ោង-រួញកោសិកាក្នុងសូលុយស្យុង",
    summary_en: "Passive diffusion gradients, osmosis across semi-permeable membranes, and hypotonic/isotonic/hypertonic cells",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ញែកភាពខុសគ្នារវាង **បន្សាយ (Diffusion)** នៃភាគល្អិត និង **អូស្មូស (Osmosis)** នៃម៉ូលេគុលទឹក។
- ទស្សន៍ទាយការផ្លាស់ប្តូរទំហំកោសិការុក្ខជាតិ-សត្វក្នុងទឹកសុទ្ធ ទឹកអំបិលប្រៃ និងទឹកសេរ៉ូម។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **បន្សាយ (Diffusion)៖** ការផ្លាស់ទីម៉ូលេគុលពី **កំហាប់ខ្ពស់ → កំហាប់ទាប** (ឧ. ក្លិនទឹកអប់សាយភាយ, $O_2$ ជ្រាបចូលឈាម) ដោយមិនប្រើថាមពល។
2. **អូស្មូស (Osmosis)៖** បន្សាយនៃ **ទឹក** ឆ្លងកាត់ **ភ្នាសពាក់កណ្តាលជ្រាប** ពីកន្លែងទឹកច្រើន (អំបិលតិច) ទៅកន្លែងទឹកតិច (អំបិលច្រើន/ខាប់)។
3. **សូលុយស្យុង ៣ ប្រភេទ៖**
   - **អ៊ីប៉ូតូនិច (រាវជាងកោសិកា)៖** ទឹកជ្រាបចូលកោសិកា ⇒ កោសិកាឈាមក្រហម **ផ្ទុះ**, កោសិការុក្ខជាតិ **ប៉ោងតឹង (Turgid)** ដោយមានជញ្ជាំងសែលុយឡូសទប់!
   - **អ៊ីសូតូនិច (ស្មើកំហាប់ 0.9% NaCl)៖** ទឹកចេញចូលស្មើគ្នា (រក្សារាងធម្មតា)។
   - **អ៊ីពែតូនិច (ប្រៃ/ខាប់ជាងកោសិកា)៖** ទឹកហូរចេញពីកោសិកា ⇒ កោសិកា **ស្វិតរួញ (Plasmolysis)**!

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ត្រាំបន្លែស្រពោនក្នុងទឹកសាប ១ ម៉ោង វាស្រស់ឡើងវិញដោយសារអូស្មូសទឹកចូលកោសិកា។
- **មធ្យម៖** ដាក់ជីគីមីច្រើនហួសនៅគល់ដំណាំ ទឹកក្នុងឫសហូរចេញដីប្រៃវិញ ធ្វើឱ្យរុក្ខជាតិ **ងាប់ស្រពោន**!
- **ខ្ពស់៖** សេរ៉ូមចាក់សរសៃឈាមត្រូវប្រើ NaCl 0.9% (អ៊ីសូតូនិច) ការពារកុំឱ្យកោលិកាឈាមក្រហមផ្ទុះឬរួញ។`,
    body_en: `## Diffusion & Osmosis
Water moves by osmosis across membranes toward higher solute concentration. Animal cells burst in pure water; plant cell walls withstand turgor.`,
  },
  {
    id: "les-g8-bio-u1-exam",
    grade: 8,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ដំណាំ បរិស្ថាន និងអូស្មូស",
    title_en: "Unit 1 Exam: Ecosystems, Crop Care & Osmosis",
    summary_km: "តេស្តសំយោគជំពូកទី ១៖ ការពារដំណាំ IPM, ច្រវាក់អាហារ 10%, បន្សាយ និងអូស្មូសកោសិកា",
    summary_en: "Unit 1 assessment on IPM pests, ecosystem energy flow, and cellular osmosis tonicity",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-u1-exam" },
    body_km: `## ១. រំលឹកជំពូក ១
- IPM: កាត់បន្ថយថ្នាំគីមី បង្កើនសត្រូវធម្មជាតិ។
- ថាមពលផ្ទេរ $10\\%$ ក្នុងមួយថ្នាក់ច្រវាក់អាហារ។
- អូស្មូស៖ ទឹកហូរពីរាវ → ខាប់ឆ្លងភ្នាសកោសិកា។`,
    body_en: `## Unit 1 Exam Review
Integrates agriculture pests, trophic pyramids, and osmotic water transport.`,
  },
  {
    id: "les-g8-bio-09",
    grade: 8,
    sort_order: 5,
    title_km: "សារធាតុចិញ្ចឹមទាំង ៦ និងរបបអាហារមានតុល្យភាព",
    title_en: "Six Nutrients, Calories & Balanced Diets",
    summary_km: "កាបូអ៊ីដ្រាត លីពីត ប្រូតេអ៊ីន វីតាមីន រ៉ែ និងទឹក, ថាមពល kcal/g និងជំងឺកង្វះជីវជាតិ",
    summary_en: "Macronutrients vs micronutrients, 4/4/9 kcal energy math, deficiency diseases, and balanced meals",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-09" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់សារធាតុចិញ្ចឹមទាំង ៦ ក្រុម (អាហារថាមពល ស្ថាបនា និងការពារ) និងមុខងារក្នុងខ្លួន។
- គណនាថាមពលគីឡូកាឡូរីពីអាហារ ($4\\text{ kcal/g}$ កាបូអ៊ីដ្រាត/ប្រូតេអ៊ីន; $9\\text{ kcal/g}$ ខ្លាញ់)។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **៣ ក្រុមអាហារសំខាន់៖**
   - **អាហារផ្តល់ថាមពល៖** **កាបូអ៊ីដ្រាត/ម្សៅ** (បាយ នំប៉័ង — $4\\text{ kcal/g}$) និង **លីពីត/ខ្លាញ់** (ប្រេង គ្រាប់ធញ្ញជាតិ — $9\\text{ kcal/g}$).
   - **អាហារស្ថាបនាកោសិកា៖** **ប្រូតេអ៊ីន** (ត្រី សាច់ ស៊ុត សណ្តែក — $4\\text{ kcal/g}$) ជួយលូតលាស់និងជួសជុលសាច់ដុំ។
   - **អាហារការពារ៖** **វីតាមីន** និង **អំបិលរ៉ែ** (បន្លែ ផ្លែឈើ) ជំនួយប្រព័ន្ធភាពស៊ាំ (មិនផ្តល់កាឡូរីទេ តែខ្វះមិនបាន!)។ **ទឹក** បង្កើត $\\approx 60\\text{–}70\\%$ នៃម៉ាសខ្លួន។
2. **ជំងឺកង្វះជីវជាតិ៖** ខ្វះវីតាមីន A (ខ្វាក់មាន់), ខ្វះវីតាមីន C (រលាកអញ្ចាញធ្មេញ Scurvy), ខ្វះវីតាមីន D/Ca (ឆ្អឹងទន់), ខ្វះជាតិដែក Fe (ស្លេកស្លាំង), ខ្វះអ៊ីយ៉ូត I (ពកក)។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ប្រើអំបិលលាយអ៊ីយ៉ូតការពារជំងឺពកក និងជំនួយការអភិវឌ្ឍខួរក្បាលកុមារ។
- **មធ្យម៖** អាហារ ១ ចានមាន ម្សៅ $50\\text{ g}$, ប្រូតេអ៊ីន $20\\text{ g}$, ខ្លាញ់ $10\\text{ g}$ ⇒ $50(4) + 20(4) + 10(9) = 200 + 80 + 90 = 370\\text{ kcal}$!
- **ខ្ពស់៖** កុមារកំពុងលូតលាស់ត្រូវការ **ប្រូតេអ៊ីន និងកាល់ស្យូម** ច្រើនធៀបនឹងទម្ងន់ខ្លួន។`,
    body_en: `## Nutrients & Balanced Diets
Carbs & proteins provide 4 kcal/g; lipids provide 9 kcal/g. Vitamins and minerals supply zero calories but prevent deficiency disorders.`,
  },
  {
    id: "les-g8-bio-10",
    grade: 8,
    sort_order: 6,
    title_km: "សុវត្ថិភាពចំណីអាហារ និងការថែរក្សាគុណភាពម្ហូប",
    title_en: "Food Safety, Microbial Spoilage & Hygiene",
    summary_km: "តំបន់សីតុណ្ហភាពគ្រោះថ្នាក់ (5°C–60°C), វិធីរក្សាទុកអាហារ (ទូរទឹកកក ហាល ប្រឡាក់) និងសារធាតុបន្ថែមហាមឃាត់",
    summary_en: "Microbial temperature danger zone (5-60°C), safe food preservation methods, and avoiding banned chemical additives",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-10" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់មូលហេតុខូចផ្អូមនៃអាហារដោយបាក់តេរី-ផ្សិត និង **តំបន់សីតុណ្ហភាពគ្រោះថ្នាក់ ($5^\\circ\\text{C}\\text{–}60^\\circ\\text{C}$)**។
- អនុវត្តវិធីថែរក្សាអាហារដោយសុវត្ថិភាព និងចៀសវាងសារធាតុគីមីពុល (បូរ៉ាក់ ហ្វ័រម៉ុល)។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **សីតុណ្ហភាព៖** ក្រោម $5^\\circ\\text{C}$ (ទូទឹកកក) ពន្យឺតបាក់តេរី; លើស $75^\\circ\\text{C}$ ចម្អិនឆ្អិនល្អសម្លាប់បាក់តេរីភាគច្រើន។
2. **វិធីរក្សាទុកប្រពៃណី-ទំនើប៖** ហាលស្ងួត-ប្រឡាក់អំបិល (ដកទឹកដោយអូស្មូស), ផ្អាប់អាស៊ីត (ជ្រក់), ប៉ាស្ទ័រ (Pasteurization) និងបង្កក ($-18^\\circ\\text{C}$).
3. **សារធាតុពុលហាមឃាត់៖** ទឹកថ្នាំហ្វ័រម៉ុល (Formalin), បូរ៉ាក់ (Borax), និងថ្នាំជ្រលក់ពណ៌ឧស្សាហកម្មបំផ្លាញថ្លើមនិងតម្រងនោម។`,
    body_en: `## Food Safety & Hygiene
Keep cold foods below 5°C and cook thoroughly above 75°C to exit the 5-60°C bacterial danger zone. Avoid banned chemical preservatives.`,
  },
  {
    id: "les-g8-bio-u2-exam",
    grade: 8,
    sort_order: 8,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ អាហារូបត្ថម្ភ និងការរំលាយអាហារ",
    title_en: "Unit 2 Exam: Nutrition, Hygiene & Digestion",
    summary_km: "តេស្តសំយោគជំពូកទី ២៖ គណនាគីឡូកាឡូរី ជំងឺកង្វះជីវជាតិ សុវត្ថិភាពចំណី និងអង់ស៊ីមរំលាយ",
    summary_en: "Unit 2 exam integrating nutrient calories, food safety zones, and enzymatic digestion pathways",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-u2-exam" },
    body_km: `## ១. រំលឹកជំពូក ២
- កាបូអ៊ីដ្រាត/ប្រូតេអ៊ីន = $4\\text{ kcal/g}$; ខ្លាញ់ = $9\\text{ kcal/g}$។
- មាត់ (អាមីឡាស) → ក្រពះ (ប៉ិបស៊ីន + HCl) → ពោះវៀនតូច (រោមពោះវៀនស្រូប)។`,
    body_en: `## Unit 2 Exam Review
Connects diet energy math and food safety to human enzymatic digestion.`,
  },
  {
    id: "les-g8-bio-11",
    grade: 8,
    sort_order: 10,
    title_km: "ដង្ហើមកោសិកា (ATP) និងល្បឿនដង្ហើមគ្មានអុកស៊ីសែន",
    title_en: "Cellular Respiration (ATP) & Anaerobic Fermentation",
    summary_km: "សមីការដង្ហើមកោសិកាក្នុងមីតូកុងឌ្រី C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP និងការឈឺសាច់ដុំអាស៊ីតឡាក់ទិក",
    summary_en: "Mitochondrial aerobic respiration producing ATP vs lactic acid muscle fatigue & yeast alcohol fermentation",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-11" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- សរសេរសមីការ **ដង្ហើមកោសិកា (Cellular Respiration)** ក្នុង **មីតូកុងឌ្រី (Mitochondria)** និងប្រៀបធៀបនឹងរស្មីសំយោគ។
- ញែករវាងដង្ហើម **មានអុកស៊ីសែន (Aerobic)** និង **គ្មានអុកស៊ីសែន (Anaerobic Fermentation)**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ដង្ហើមមាន $O_2$ (ក្នុងមីតូកុងឌ្រី)៖**
   $$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\longrightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{ថាមពល (}\\sim 38\\text{ ATP)}$$
2. **ដង្ហើមគ្មាន $O_2$ (Anaerobic)៖** ផ្តល់ថាមពលតិចជាងឆ្ងាយ (ត្រឹម $2\\text{ ATP}$!)៖
   - **ក្នុងសាច់ដុំមនុស្សពេលរត់លឿន៖** គ្លុយកូស $\\to$ **អាស៊ីតឡាក់ទិក** + $2\\text{ ATP}$ (បណ្តាលឱ្យរួយឈឺសាច់ដុំ!)។
   - **ក្នុងផ្សិតដំបែ (Yeast)៖** គ្លុយកូស $\\to$ អេតាណុល (ស្រា) + $\\text{CO}_2$ + $2\\text{ ATP}$ (ប្រើធ្វើនំប៉័ងឱ្យឡើងផុស!)។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ដង្ហើមសួតជាការដកខ្យល់ចេញ-ចូល រីឯដង្ហើមកោសិកាជាប្រតិកម្មគីមីបំបែកគ្លុយកូសយក ATP។
- **មធ្យម៖** មេដំបែនំប៉័ងផលិតឧស្ម័ន $\\text{CO}_2$ បំប៉ោងម្សៅនំឱ្យផុសស្រួយ។
- **ខ្ពស់៖** ក្រោយរត់ប្រណាំង $400\\text{ m}$ ចប់ អ្នកអត្តពលិកដកដង្ហើមដង្ហក់ខ្លាំងដើម្បីសង **បំណុលអុកស៊ីសែន (Oxygen Debt)** និងបំប្លែងអាស៊ីតឡាក់ទិកនៅថ្លើម!`,
    body_en: `## Cellular Respiration & Fermentation
Aerobic respiration inside mitochondria oxidizes glucose into CO2, H2O, and abundant ATP (~38). Anaerobic fermentation produces lactic acid (muscles) or ethanol + CO2 (yeast).`,
  },
  {
    id: "les-g8-bio-03-p1",
    grade: 8,
    sort_order: 11,
    title_km: "អនុវត្តន៍៖ ការផ្លាស់ប្តូរឧស្ម័ន និងថាមពលកោសិកា",
    title_en: "Practice: Breathing Mechanics & Cellular Energy Drills",
    summary_km: "លំហាត់ប្រៀបធៀបសមាសភាពខ្យល់ចូល-ចេញ យន្តការសន្ទះទ្រូង និងសមីការ Aerobic vs Anaerobic",
    summary_en: "Inspired vs expired air comparisons, pressure-volume breathing drills, and respiration energy contrasts",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-03-p1" },
    body_km: `## ១. តារាងប្រៀបធៀបខ្យល់ដកចូល និងដកចេញ
- **អុកស៊ីសែន ($\\text{O}_2$)៖** ចូល $\\approx 21\\%$ → ចេញ $\\approx 16\\%$ (ស្រូបទុកប្រហែល $5\\%$)
- **កាបូនឌីអុកស៊ីត ($\\text{CO}_2$)៖** ចូល $\\approx 0.04\\%$ → ចេញ $\\approx 4\\%$ (កើន $100$ ដង!)
- **អាសូត ($\\text{N}_2$)៖** ចូល $\\approx 78\\%$ → ចេញ $\\approx 78\\%$ (មិនប្រើក្នុងខ្លួនទេ!)
- **ចំហាយទឹក៖** ចេញច្រើនជាងចូល (ដកដង្ហើមលើកញ្ចក់មានស្រអាប់ទឹក)`,
    body_en: `## Practice: Respiratory Comparisons
Nitrogen stays ~78% unchanged; O2 drops from 21% to 16%; CO2 jumps 100-fold from 0.04% to 4%.`,
  },
  {
    id: "les-g8-bio-u3-exam",
    grade: 8,
    sort_order: 12,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ ដង្ហើម និងថាមពលកោសិកា",
    title_en: "Unit 3 Exam: Respiration & Lung Health",
    summary_km: "តេស្តសំយោគជំពូកទី ៣៖ ថង់ខ្យល់អាល់វេអូល សន្ទះទ្រូង ដង្ហើម ATP និងផលប៉ះពាល់ផ្សែងបារី",
    summary_en: "Unit 3 exam covering alveoli exchange, diaphragm physics, aerobic ATP vs lactic acid, and lung health",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-u3-exam" },
    body_km: `## ១. រំលឹកជំពូក ៣
- ដកដង្ហើមចូល៖ សន្ទះទ្រូងចុះក្រោម, មាឌទ្រូងធំ, សម្ពាធសួតចុះ។
- រុក្ខជាតិធ្វើ **រស្មីសំយោគ** តែពេលថ្ងៃ តែធ្វើ **ដង្ហើមកោសិកា** ទាំងថ្ងៃទាំងយប់!`,
    body_en: `## Unit 3 Exam Review
Plants perform photosynthesis only in light, whereas they perform cellular respiration 24/7 like animals.`,
  },
  {
    id: "les-g8-bio-12",
    grade: 8,
    sort_order: 14,
    title_km: "សមាសភាពឈាម ការកកឈាម និងក្រុមឈាម ABO",
    title_en: "Blood Components, Clotting & ABO Blood Groups",
    summary_km: "ប្លាស្មា (55%), គោលិកាក្រហម (ហេម៉ូក្លូប៊ីន), គោលិកាស (ភាពស៊ាំ), ប្លាកែត និងការបញ្ចូលឈាម ABO",
    summary_en: "Plasma, erythrocytes (RBC), leukocytes (WBC), platelets (clotting), and ABO blood donation compatibility",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-12" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់មុខងារនៃផ្នែកទាំង ៤ របស់ឈាម៖ **ប្លាស្មា**, **គោលិកាក្រហម**, **គោលិកាស**, និង **ប្លាកែត**។
- អនុវត្តក្បួនបញ្ចូលឈាម **ABO** ដោយជៀសវាងការកកឈាម (Agglutination)។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **សមាសភាពឈាម៖**
   - **ប្លាស្មា (~55%)៖** សារធាតុរាវពណ៌លឿងខ្ចី (ទឹក 90%) ដឹកនាំជីវជាតិ អរម៉ូន និងកាកសំណល់អ៊ុយរ៉េ។
   - **គោលិកាក្រហម (RBC)៖** រាងថាសក្រហូងកណ្តាល **គ្មានណ្វៃយ៉ូ**, ផ្ទុក **ហេម៉ូក្លូប៊ីន (Fe)** ដឹកនាំ $\\text{O}_2$។
   - **គោលិកាស (WBC)៖** មានណ្វៃយ៉ូ, ការពាររាងកាយកម្ចាត់មេរោគ (ផលិតអង្គបដិប្រាណ និងស៊ីមេរោគ)។
   - **ប្លាកែត (Platelets)៖** បំណែកកោសិកាជួយ **បង្កកឈាម** បិទមុខរបួស។
2. **ក្រុមឈាម ABO៖**
   - **ក្រុម O៖** អាចផ្តល់ឱ្យគ្រប់ក្រុម (Universal Donor — គ្មានអង់ទីហ្សែន A ឬ B លើ RBC)។
   - **ក្រុម AB៖** អាចទទួលពីគ្រប់ក្រុម (Universal Recipient — គ្មានអង្គបដិប្រាណ anti-A ឬ anti-B ក្នុងប្លាស្មា)។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ពេលមុតដៃ ប្លាកែតផ្សំជាមួយសរសៃហ្វីប្រ៊ីន (Fibrin) បង្កកឈាមមិនឱ្យហូរឈាមអស់។
- **មធ្យម៖** ឈាមគ្រួសារក្រុម O អាចបញ្ចូលឱ្យអ្នកជំងឺក្រុម A ក្នុងករណីបន្ទាន់ (តែអ្នកជំងឺក្រុម O ទទួលបានតែ O ប៉ុណ្ណោះ!)។
- **ខ្ពស់៖** ជំងឺរលាកសួតឬដំបៅឆ្លងមេរោគធ្វើឱ្យចំនួន **គោលិកាស (WBC)** ក្នុងឈាមកើនខ្ពស់លើសធម្មតា។`,
    body_en: `## Blood & ABO Compatibility
Plasma transports nutrients/wastes; RBCs carry O2; WBCs fight infection; platelets trigger fibrin clots. Group O is the universal donor; AB is the universal recipient.`,
  },
  {
    id: "les-g8-bio-u4-exam",
    grade: 8,
    sort_order: 16,
    title_km: "វិញ្ញាសាជំពូកទី ៤ ៖ ឈាម បេះដូង និងតម្រងនោម",
    title_en: "Unit 4 Exam: Circulation, Blood & Kidneys",
    summary_km: "តេស្តសំយោគជំពូកទី ៤៖ ចរន្តឈាម ៤ ថត ក្រុមឈាម ABO ប្លាកែត និងការច្រោះឈាមក្នុងណេប្រុង",
    summary_en: "Unit 4 test on cardiac pathways, blood cell roles, ABO transfusions, and nephron filtration",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-u4-exam" },
    body_km: `## ១. រំលឹកជំពូក ៤
- ថតក្រោមឆ្វេងបូមឈាមសម្បូរ O₂ ទៅពេញខ្លួន; ថតក្រោមស្តាំបូមឈាមទៅសួត។
- O → ផ្តល់គ្រប់ក្រុម; AB → ទទួលគ្រប់ក្រុម; ណេប្រុងស្រូបគ្លុយកូស 100% វិញ។`,
    body_en: `## Unit 4 Exam Review
Connects double circulation, hematology, and kidney homeostasis.`,
  },
  {
    id: "les-g8-bio-13",
    grade: 8,
    sort_order: 18,
    title_km: "ដំណើរលំអង គ្រាប់ពូជ និងការលូតលាស់អំប្រ៊ីយ៉ុងសត្វ",
    title_en: "Pollination, Seed Dispersal & Animal Development",
    summary_km: "ដំណើរលំអងស្វ័យនិងឆ្លាស់ គ្រាប់មាន ១ ឬ ២ កូទីលេដុង, មេតាម័រហ្វូសកង្កែប-មេអំបៅ និងការការពារអំប្រ៊ីយ៉ុង",
    summary_en: "Self vs cross-pollination, seed dispersal mechanisms, complete/incomplete metamorphosis, and embryonic nutrition",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-13" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់ **ដំណើរលំអង (Pollination)** (ដោយសត្វល្អិត vs ខ្យល់) និងវិធី **សាយភាយគ្រាប់ពូជ**។
- ញែកការលូតលាស់សត្វមាន **មេតាម័រហ្វូសពេញលេញ (៤ វគ្គ)** និង **មិនពេញលេញ (៣ វគ្គ)**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ផ្កា និងគ្រាប់៖** ផ្កាទាក់ទាញសត្វល្អិតមាន **ស្រទាប់ផ្កាពណ៌ស្រស់ + ទឹកដម**, ឯផ្កាពឹងខ្យល់ (ស្រូវ ពោត) មាន **លំអងស្រាលច្រើន**។ ក្រោយបង្កកំណើត អូវុល → **គ្រាប់**, អូវែ → **ផ្លែ**!
2. **ការសាយភាយគ្រាប់៖** ខ្យល់ (គ្រាប់ស្រាលមានស្លាប/រោម), ទឹក (ដូង), សត្វ (ផ្លែផ្អែមមានគ្រាប់រឹង), ផ្ទុះបែកខ្លួន (សណ្តែក)។
3. **មេតាម័រហ្វូស (Metamorphosis)៖**
   - **ពេញលេញ (៤ ដំណាក់កាល)៖** ពង → ដង្កូវ (Larva) → ដឹកឌឿ (Pupa) → ពេញវ័យ (មេអំបៅ មូស រុយ)។
   - **មិនពេញលេញ (៣ ដំណាក់កាល)៖** ពង → កូនញាស់ (Nymph គ្មានដឹកឌឿ) → ពេញវ័យ (កណ្តូប កន្លាត)។

## ៣. ឧទាហរណ៍អនុវត្ត
- **មូលដ្ឋាន៖** ដើមដូងដុះតាមឆ្នេរសមុទ្រ ព្រោះផ្លែដូងមានសំបកស្រទាប់ខ្យល់អណ្តែតតាមទឹកបានឆ្ងាយ។
- **មធ្យម៖** មូសមានវដ្តជីវិត ៤ ដំណាក់កាល (ពង → កូនទឹក/ដង្កូវទឹក → ដឹកឌឿ → មូស)។ លុបបំបាត់ដង្កូវទឹកតាមអាងទឹកជួយបង្ការជំងឺគ្រុនឈាម!
- **ខ្ពស់៖** សត្វបញ្ចេញពងច្រើនដូចត្រី-កង្កែប ព្រោះកូនងាយត្រូវសត្រូវស៊ី មិនដូចថនិកសត្វមានសុកចិញ្ចឹមនិងការពារក្នុងស្បូនទេ។`,
    body_en: `## Pollination, Seeds & Metamorphosis
Ovules mature into seeds; ovaries become fruit. Complete metamorphosis goes Egg → Larva → Pupa → Adult; incomplete skips the pupa stage.`,
  },
  {
    id: "les-g8-bio-05-p1",
    grade: 8,
    sort_order: 19,
    title_km: "អនុវត្តន៍៖ ទំនាក់ទំនងប្រព័ន្ធសរីរាង្គមនុស្ស",
    title_en: "Practice: Integrated Human Body Systems Drills",
    summary_km: "ភ្ជាប់តួនាទី រំលាយអាហារ + ដង្ហើម + របត់ឈាម + តម្រងនោម ក្នុងដំណើរការមេតាប៉ូលីសរាងកាយ",
    summary_en: "System-integration case studies linking digestion, breathing, heart transport, cellular ATP, and kidney filtration",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-05-p1" },
    body_km: `## ១. កិច្ចសហការរវាងប្រព័ន្ធទាំង ៤ ក្នុងខ្លួនមនុស្ស
1. **ប្រព័ន្ធរំលាយអាហារ** ផ្តល់គ្លុយកូស ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) តាមរោមពោះវៀនតូច។
2. **ប្រព័ន្ធដង្ហើម** ផ្តល់អុកស៊ីសែន ($\\text{O}_2$) តាមថង់ខ្យល់អាល់វេអូលសួត។
3. **ប្រព័ន្ធរបត់ឈាម** ដឹកនាំទាំងគ្លុយកូសនិង $\\text{O}_2$ ទៅកោសិកាសាច់ដុំផលិត **ATP**។
4. **សួត & តម្រងនោម** បញ្ចេញកាកសំណល់ $\\text{CO}_2$ និងអ៊ុយរ៉េចេញពីឈាម។`,
    body_en: `## Practice: System Integration
Digestion supplies glucose, lungs supply O2, blood delivers both for cellular ATP, and lungs + kidneys clear CO2 and urea.`,
  },
  {
    id: "les-g8-bio-u5-exam",
    grade: 8,
    sort_order: 20,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ ជីវវិទ្យាទូទៅ",
    title_en: "Grade 8 Biology Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ១–៥ ៖ ស្ថានប្រព័ន្ធ អូស្មូស ជីវជាតិ-រំលាយអាហារ ដង្ហើម ATP ឈាម ABO តម្រងនោម និងការបន្តពូជ",
    summary_en: "Grade 8 Biology capstone covering ecosystems, osmosis, nutrition/digestion, respiration, circulation, excretion & reproduction",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g8-bio-u5-exam" },
    body_km: `## ១. ផែនទីរំលឹកជីវវិទ្យាថ្នាក់ទី ៨ ទាំង ៥ ជំពូក
1. **កសិកម្ម-បរិស្ថាន-អូស្មូស៖** IPM, លំហូរ 10%, ទឹកហូរពីរាវ → ខាប់។
2. **អាហារ-សុវត្ថិភាព-រំលាយអាហារ៖** 4/4/9 kcal, អាមីឡាស-ប៉ិបស៊ីន-ទឹកប្រមាត់-រោមពោះវៀន។
3. **ដង្ហើម៖** សន្ទះទ្រូង, $O_2$ 21%→16%, ដង្ហើមកោសិកា ~38 ATP ក្នុងមីតូកុងឌ្រី។
4. **ឈាម & តម្រងនោម៖** 4 ថតបេះដូង, RBC-WBC-ប្លាកែត-ABO (O ផ្តល់, AB ទទួល), ណេប្រុង។
5. **បន្តពូជ៖** ឥតភេទ (Clones) vs ភេទ ($n+n\\to 2n$), ដំណើរលំអង, មេតាម័រហ្វូស ៤ វគ្គ។`,
    body_en: `## Grade 8 Biology Final Exam
Full review preparing Grade 8 learners for Grade 9 Genetics and Ecology.`,
  },

  // ============================================================================
  // GRADE 8 EARTH SCIENCE EXPANSIONS, PRACTICE & EXAMS (15 blocks -> total 20)
  // ============================================================================
  {
    id: "les-g8-earth-02-p1",
    grade: 8,
    sort_order: 3,
    title_km: "លំហាត់អនុវត្ត ៖ ព្រំដែនផ្លាក និងមាត្រដ្ឋានរិចទ័រ",
    title_en: "Practice Drills: Tectonics & Richter Magnitude",
    summary_km: "អនុវត្តការគណនាថាមពលមាត្រដ្ឋានរិចទ័រ ចម្ងាយរញ្ជួយដីពី Δt និងការទស្សន៍ទាយភូមិសាស្ត្រតាមព្រំដែនផ្លាក",
    summary_en: "Calculating Richter energy ratios, epicentral distance from P-S lag times, and plate boundary hazard drills",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-02-p1" },
    body_km: `## ១. គោលបំណងលំហាត់ (Objectives)
ហ្វឹកហាត់វិភាគទិន្នន័យរញ្ជួយដីនិងចលនាផ្លាកតាមគោលការណ៍វិទ្យាសាស្ត្រផែនដី។

## ២. រូបមន្តស្នូល (Key Formulas)
1. **សមាមាត្រអំព្លីទុយរិចទ័រ៖** $\\Delta M = M_2 - M_1 \\Rightarrow \\text{Amplitude Ratio} = 10^{\\Delta M}$។
2. **សមាមាត្រថាមពលរិចទ័រ៖** $\\text{Energy Ratio} \\approx (31.6)^{\\Delta M}$ ($\\approx 1\\,000$ ពេល $\\Delta M = 2$)។
3. **គម្លាតចម្ងាយរហ័ស៖** $d(\\text{km}) \\approx \\Delta t(\\text{s}) \\times 8$ (ពេល $v_P \\approx 8\\text{ km/s}$, $v_S \\approx 4\\text{ km/s}$ ⇒ $d = \\Delta t \\cdot \\frac{v_P v_S}{v_P - v_S}$)!

## ៣. លំហាត់គំរូ
- **មូលដ្ឋាន៖** $\\Delta t = 15\\text{ s}$ ($v_P=8, v_S=4\\text{ km/s}$) ⇒ $d = 15 \\times 8 = 120\\text{ km}$។
- **មធ្យម៖** រញ្ជួយដី $M=7.0$ ធំជាង $M=5.0$ ប៉ុន្មានដងជាអំព្លីទុយ? $10^{7-5} = 100$ ដង (ថាមពល $\\approx 1\\,000$ ដង)។
- **ខ្ពស់៖** ហេតុអ្វីស្ថានីយនៅម្ខាងផែនដីមិនទទួលបានរលក S ត្រង់? ព្រោះស្នូលក្រៅផែនដី (Outer Core) មានភាពរាវ ដែលរលកទទឹង S មិនអាចឆ្លងកាត់បាន (S-wave Shadow Zone)។

## ៤. គន្លឹះប្រឡង
កុំភ្លេច៖ កំណត់ទីតាំងអេពីសង់ **៣ ស្ថានីយ** = ចំណុចប្រសព្វតែមួយគត់របស់រង្វង់ ៣!`,
    body_en: `## Seismology Practice Drills
Practice Richter amplitude (10^ΔM), energy (~31.6^ΔM), S-P lag epicentral distance estimation, and S-wave shadow zone logic.`,
  },
  {
    id: "les-g8-earth-u1-exam",
    grade: 8,
    sort_order: 4,
    title_km: "ប្រឡងឆមាសជំពូក ១ ៖ ផ្លាកតិចតូនិច និងរញ្ជួយដី",
    title_en: "Unit 1 Exam: Plate Tectonics & Seismology",
    summary_km: "វិញ្ញាសាសង្ខេបទ្រឹស្តីរសាត់ទ្វីប ព្រំដែនផ្លាកទាំង ៣ ភ្នំភ្លើង រលក P-S និងមាត្រដ្ឋានរិចទ័រ",
    summary_en: "Unit 1 comprehensive assessment on continental drift, plate boundaries, volcanism, P/S seismic waves, and Richter scale",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-u1-exam" },
    body_km: `## ១. ខ្លឹមសារត្រៀមប្រឡងជំពូកទី ១
- **ទ្រឹស្តី Wegener & ផង់ស៊ា៖** ភស្តុតាងឆ្នេរ ហ្វូស៊ីល សិលា និងការប្រែប្រួលអាកាសធាតុបុរាណ។
- **ព្រំដែនផ្លាក៖** Divergent (ជ្រលងបែក/ថ្មី), Convergent (ជ្រោះ/ភ្នំភ្លើង/ហិម៉ាឡៃ), Transform (រញ្ជួយដីរាក់)។
- **រញ្ជួយដី & មាត្រដ្ឋាន៖** Focus vs Epicenter, រលក P (រឹង+រាវ) vs S (រឹងតែប៉ុណ្ណោះ), $10^{\\Delta M}$ អំព្លីទុយ និង $(31.6)^{\\Delta M}$ ថាមពល។`,
    body_en: `## Unit 1 Assessment
Covers continental drift, convection, three plate boundaries, P/S wave diagnostics, and Richter calculations.`,
  },
  {
    id: "les-g8-earth-06",
    grade: 8,
    sort_order: 5,
    title_km: "ប្រភេទសិលាទាំង ៣ និងវដ្តសិលា (Rock Cycle)",
    title_en: "Igneous, Sedimentary & Metamorphic Rock Cycle",
    summary_km: "សិលាភ្នំភ្លើង (ក្រានីត-បាហ្សាល់) សិលាដីល្បាប់ (ថ្មភក់-កំបោរ-ហ្វូស៊ីល) សិលាបំលែង (ម៉ាប-គ្វាតហ្ស៊ីត) និងវដ្តសិលា",
    summary_en: "Formation mechanisms of igneous (intrusive vs extrusive), sedimentary (fossil-bearing), and metamorphic rocks in the MoEYS rock cycle",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែកសិលាទាំង ៣ ក្រុមធំៗតាម **លំនាំកកើត (Formation Process)** ក្នុងកម្មវិធីសិក្សា MoEYS។
- ពន្យល់ការវិលត្រឡប់ទៅមកក្នុង **វដ្តសិលា (Rock Cycle)**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **សិលាភ្នំភ្លើង (Igneous Rocks)៖** កើតពីការចុះត្រជាក់រឹងនៃម៉ាក់ម៉ាឬឡាវ៉ា៖
   - **សិលាក្នុង (Intrusive/Plutonic)៖** ត្រជាក់យឺតក្រោមដី ⇒ **គ្រាប់រ៉ែធំៗ** (ឧ. **ក្រានីត Granite**)។
   - **សិលាក្រៅ (Extrusive/Volcanic)៖** ត្រជាក់លឿនលើផ្ទៃដី ⇒ **គ្រាប់ល្អិត ឬកញ្ចក់** (ឧ. **បាហ្សាល់ Basalt**, Pumice អណ្តែតទឹកបាន, Obsidian)។
2. **សិលាដីល្បាប់ (Sedimentary Rocks)៖** កម្ទេចសិលា-សំបកសត្វប្រមូលផ្តុំជាស្រទាប់ → សង្កត់ណែន (Compaction) + ផ្សារភ្ជាប់ (Cementation) ៖ ថ្មភក់ (Sandstone ប្រើសាងសង់អង្គរវត្ត!), ថ្មកំបោរ (Limestone $CaCO_3$), ធ្យូងថ្ម។ **មានផ្ទុកហ្វូស៊ីល!**
3. **សិលាបំលែង (Metamorphic Rocks)៖** សិលាចាស់រង **កម្តៅខ្ពស់ + សម្ពាធខ្លាំង** (ដោយ **មិនរលាយទាំងស្រុង**) ៖
   - ថ្មកំបោរ → **ថ្មម៉ាប (Marble)**; ថ្មភក់ → **គ្វាតហ្ស៊ីត (Quartzite)**; ដីឥដ្ឋ → **Slate**។

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ប្រាសាទអង្គរវត្តសាងសង់ពី **ថ្មភក់ (Sandstone)** និង **ថ្មបាយក្រៀម (Laterite)**។
- **មធ្យម៖** ហេតុអ្វីសិលាបំលែងកម្រមានហ្វូស៊ីលល្អ? ព្រោះកម្តៅនិងសម្ពាធខ្លាំងកិនបំផ្លាញរូបរាងហ្វូស៊ីលអស់។
- **ខ្ពស់៖** សិលាណាមួយក៏អាចក្លាយជាប្រភេទ ២ ផ្សេងទៀតដែរ៖ រលាយ → ភ្នំភ្លើង; ពុកសឹកសង្កត់ → ដីល្បាប់; កម្តៅ-សម្ពាធ → បំលែង!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាសិលាបំលែងកើតពីថ្មរលាយជាម៉ាក់ម៉ា! បើថ្ម **រលាយទាំងស្រុង** ជាម៉ាក់ម៉ា ហើយកកត្រជាក់វិញ វានឹងក្លាយជា **សិលាភ្នំភ្លើង** មិនមែនសិលាបំលែងទេ។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ភ្នំគូលែនសម្បូរថ្មភក់ធម្មជាតិដែលបុព្វបុរសខ្មែរកាត់យកមកកសាងប្រាសាទអង្គរ, រីឯកំពតសម្បូរថ្មកំបោរផលិតស៊ីម៉ង់ត៍។`,
    body_en: `## Three Rock Types & Rock Cycle
Igneous cools from magma/lava (Granite vs Basalt). Sedimentary compacts/cements layers (Angkor Sandstone, Kampot Limestone). Metamorphic transforms via heat+pressure without melting.`,
  },
  {
    id: "les-g8-earth-07",
    grade: 8,
    sort_order: 6,
    title_km: "រ៉ែ លក្ខណៈសម្គាល់ និងមាត្រដ្ឋានរឹង Mohs",
    title_en: "Minerals, Physical Diagnostics & Mohs Scale",
    summary_km: "លក្ខណៈទាំង ៥ នៃរ៉ែ ការពិសោធន៍ភាពរឹង Mohs (១–១០) ឆ្នូត (Streak) ពន្លឺ និងការបំបែក Cleavage vs Fracture",
    summary_en: "5 criteria defining a mineral, diagnostic tests (color vs streak, luster, cleavage), and Mohs hardness scale (1 Talc to 10 Diamond)",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់លក្ខណៈ ៥ យ៉ាងរបស់ **រ៉ែ (Mineral)** (ធម្មជាតិ, អសរីរាង្គ, រឹង, សមាសធាតុគីមីកំណត់, រចនាសម្ព័ន្ធគ្រីស្តាល់)។
- ប្រើឧបករណ៍សាមញ្ញស្វែងរក **ភាពរឹងតាមមាត្រដ្ឋាន Mohs ($1\\text{–}10$)**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **រ៉ែ vs សិលា៖** រ៉ែជាធាតុផ្សំសុទ្ធធម្មជាតិ (ដូច ក្វាត $SiO_2$, កាល់ស៊ីត $CaCO_3$); សិលាជាល្បាយរ៉ែច្រើនមុខ (ក្រានីត = ក្វាត + ហ្វែលស្ប៉ា + មីកា)។ **ធ្យូងថ្មមិនមែនរ៉ែទេ** ព្រោះមានប្រភពសរីរាង្គពីរុក្ខជាតិ!
2. **មាត្រដ្ឋានភាពរឹង Mohs ($1\\text{–}10$)៖**
   - $1$ Talc (ទន់បំផុត) | $2$ Gypsum | **ក្រចកដៃ $\\approx 2.5$** | $3$ Calcite | **កាក់ទង់ដែង $\\approx 3.5$**
   - $4$ Fluorite | $5$ Apatite | **កញ្ចក់ / កាំបិតដែក $\\approx 5.5$** | $6$ Orthoclase
   - **$7$ Quartz (ក្វាត)** | $8$ Topaz | $9$ Corundum (**ត្បូងទទឹម-កណ្តៀង ប៉ៃលិន!**) | **$10$ Diamond (ពេជ្រ រឹងបំផុត)**។
3. **តេស្តពណ៌ឆ្នូត (Streak)៖** ពណ៌ម្សៅរ៉ែពេលគូសលើបន្ទះប៉សឺឡែន ថេរជានិច្ច ជឿជាក់ជាងពណ៌ផ្ទៃក្រៅ (Pyrite "មាសក្លែងក្លាយ" មានឆ្នូតខ្មៅ, មាសពិតមានឆ្នូតមាសលឿង)។

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ពេជ្រ ($10$) អាចឆ្កូតរ៉ែទាំងអស់ រួមទាំងក្វាត ($7$) ផង។
- **មធ្យម៖** រ៉ែអាថ៌កំបាំងមួយឆ្កូតកាក់ទង់ដែង ($3.5$) បាន តែត្រូវកាំបិតដែក ($5.5$) ឆ្កូតបាន ⇒ ភាពរឹង $3.5 < H < 5.5$ (Fluorite $4$ ឬ Apatite $5$)។
- **ខ្ពស់៖** ត្បូងទទឹម (Ruby) និងកណ្តៀង (Sapphire) នៅខេត្តប៉ៃលិន ជាប្រភេទរ៉ែ Corundum ($H = 9$) មានតម្លៃសេដ្ឋកិច្ចខ្ពស់។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំពណ៌ខាងក្រៅរបស់ក្វាត (មានទាំងស ស្វាយ ផ្កាឈូក) ថាជារ៉ែផ្សេងគ្នា! ត្រូវប្រើភាពរឹង ($H=7$) និងឆ្នូត+ការបំបែកជំនួស។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ត្បូងប៉ៃលិន ធនធានរ៉ែបុកស៊ីតនៅមណ្ឌលគិរី និងមាស-ទង់ដែងនៅកម្ពុជា ត្រូវទាញយកដោយគោរពបរិស្ថាន។`,
    body_en: `## Minerals & Mohs Hardness Scale
Minerals are natural, inorganic, crystalline solids (coal is organic, not a mineral). Mohs ranges 1 Talc to 10 Diamond; streak tests beat surface color.`,
  },
  {
    id: "les-g8-earth-u2-exam",
    grade: 8,
    sort_order: 8,
    title_km: "ប្រឡងឆមាសជំពូក ២ ៖ សិលា រ៉ែ និងការសឹករិចរិល",
    title_en: "Unit 2 Exam: Rocks, Minerals & Weathering",
    summary_km: "វិញ្ញាសាសំយោគវដ្តសិលា ប្រភេទសិលា ៣ មាត្រដ្ឋាន Mohs ការបំបែករូបវិទ្យា-គីមី និងដីល្បាប់កម្ពុជា",
    summary_en: "Unit 2 assessment on rock cycle transitions, intrusive/extrusive igneous textures, Mohs hardness logic, and Mekong alluvium",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-u2-exam" },
    body_km: `## ១. ផែនទីរំលឹកជំពូកទី ២
- **សិលាទាំង ៣៖** ភ្នំភ្លើង (ត្រជាក់លឿន-គ្រាប់ល្អិត vs ត្រជាក់យឺត-គ្រាប់ធំ), ដីល្បាប់ (ហ្វូស៊ីល-ស្រទាប់), បំលែង (កម្តៅ-សម្ពាធមិនរលាយ)។
- **រ៉ែ Mohs៖** ក្រចក $2.5$, កាក់ $3.5$, កាំបិត $5.5$, ក្វាត $7$, Corundum $9$, ពេជ្រ $10$។
- **ការសឹករិចរិល & ដីល្បាប់៖** Frost wedging, អាស៊ីត $H_2CO_3$ រំលាយថ្មកំបោរ, ដីល្បាប់ទន្លេមេគង្គ។`,
    body_en: `## Unit 2 Exam
Comprehensive check covering petrology, Mohs diagnostics, chemical vs mechanical weathering, and Mekong sedimentation.`,
  },
  {
    id: "les-g8-earth-08",
    grade: 8,
    sort_order: 9,
    title_km: "ស្រទាប់បរិយាកាស និងអត្រាថយចុះសីតុណ្ហភាព",
    title_en: "Atmospheric Layers & Thermal Lapse Rate",
    summary_km: "សមាសភាពខ្យល់ (N₂ 78%, O₂ 21%) ស្រទាប់ទាំង ៥ (ត្រូស្ពែរ-អិចសូស្ពែរ) និងការថយចុះសីតុណ្ហភាព 6.5°C/km",
    summary_en: "Dry air composition (78% N2, 21% O2), 5 thermal atmospheric layers, ozone peak in stratosphere, and -6.5°C/km tropospheric lapse rate",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់សមាសភាពគីមីនៃបរិយាកាសស្ងួត និងលក្ខណៈសីតុណ្ហភាពតាមស្រទាប់ទាំង ៥ ក្នុងសៀវភៅ MoEYS ថ្នាក់ទី ៨។
- គណនាសីតុណ្ហភាពតាមកម្ពស់ក្នុង **មណ្ឌលអាកាសរចល់ (Troposphere)** ដោយប្រើ **$6.5^\\circ\\text{C/km}$**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **សមាសភាពខ្យល់ស្ងួត៖** អាសូត $N_2$ **$78\\%$**, អុកស៊ីសែន $O_2$ **$21\\%$**, អាកុង $0.93\\%$, កាបូនឌីអុកស៊ីត $CO_2 \\approx 0.04\\%$។
2. **ស្រទាប់បរិយាកាស ៥ ជាន់ (ពីទាបទៅខ្ពស់)៖**
   - **១. មណ្ឌលអាកាសរចល់ (Troposphere, $0\\text{–}12\\text{ km}$)៖** មានពពក ភ្លៀង ព្យុះ និងជីវិតរស់នៅ។ **ឡើងកាន់តែខ្ពស់ សីតុណ្ហភាពកាន់តែថយចុះ** ($-6.5^\\circ\\text{C}$ រាល់ $1\\text{ km}$)!
   - **២. មណ្ឌលអាកាសស្ងប់ (Stratosphere, $12\\text{–}50\\text{ km}$)៖** យន្តហោះហោះលើនេះ; មាន **ស្រទាប់អូហ្សូន ($O_3$)** ស្រូបកាំរស្មី UV ⇒ សីតុណ្ហភាព **កើនឡើង** តាមកម្ពស់។
   - **៣. មេសូស្ពែរ (Mesosphere, $50\\text{–}85\\text{ km}$)៖** ត្រជាក់បំផុត ($-90^\\circ\\text{C}$), ជាកន្លែង **អាចម៍ផ្កាយ (Meteors)** ឆេះដាច់។
   - **៤. ធែម៉ូស្ពែរ (Thermosphere, $85\\text{–}600\\text{ km}$)៖** ក្តៅខ្លាំង, មាន **ពន្លឺប៉ូល (Aurora)** និងស្ថានីយអវកាស ISS។
   - **៥. អិចសូស្ពែរ (Exosphere, $>600\\text{ km}$)៖** បន្តភ្ជាប់ទៅលំហអាកាស, គន្លងផ្កាយរណប។

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ហេតុអ្វីអាចម៍ផ្កាយភាគច្រើនមិនធ្លាក់ដល់ដី? ព្រោះកកិតឆេះអស់ក្នុងស្រទាប់ **មេសូស្ពែរ**។
- **មធ្យម៖** ជើងភ្នំឱរ៉ាល់ ($h=0\\text{ km}$) មាន $30^\\circ\\text{C}$។ តើកំពូលភ្នំខ្ពស់ $h = 1.8\\text{ km}$ មានសីតុណ្ហភាពប៉ុន្មាន?
  $$T = 30 - (1.8 \\times 6.5) = 30 - 11.7 = 18.3^\\circ\\text{C}$$
- **ខ្ពស់៖** សីតុណ្ហភាពផ្លាស់ប្តូរឡើង-ចុះ-ឡើង-ឡើងតាមស្រទាប់ទាំង ៤ ព្រោះប្រភពកម្តៅខុសគ្នា (ដីនៅត្រូស្ពែរ, អូហ្សូននៅស្ត្រាតូស្ពែរ, UV ខ្លាំងនៅធែម៉ូស្ពែរ)។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាកាន់តែឡើងខ្ពស់ជិតព្រះអាទិត្យ ខ្យល់កាន់តែក្តៅជានិច្ច! ក្នុងត្រូស្ពែរ សីតុណ្ហភាព **ចុះត្រជាក់** ព្រោះកម្តៅភាគច្រើនរស្មីចេញពីផ្ទៃដី។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
អ្នកទេសចរឡើងភ្នំបូកគោ ($\\sim 1\\,075\\text{ m}$) ឬភ្នំឱរ៉ាល់ ($\\sim 1\\,813\\text{ m}$) មានអារម្មណ៍ត្រជាក់ជាងក្រុងភ្នំពេញ $6\\text{–}12^\\circ\\text{C}$ ដោយសារអត្រាថយចុះសីតុណ្ហភាពតាមកម្ពស់!`,
    body_en: `## Atmospheric Layers & Lapse Rate
Dry air is 78% N2 and 21% O2. Five layers alternate temperature trends; Troposphere cools at 6.5°C per km altitude.`,
  },
  {
    id: "les-g8-earth-09",
    grade: 8,
    sort_order: 10,
    title_km: "សម្ពាធបរិយាកាស ខ្យល់បក់ និងព្យុះត្រូពិច",
    title_en: "Air Pressure Belts, Winds & Tropical Cyclones",
    summary_km: "ខ្សែអ៊ីសូបារ សម្ពាធខ្ពស់ (H) → ទាប (L) ខ្យល់សមុទ្រ-ដីឥទ្ធិពល Coriolis និងការកកើតព្យុះទីហ្វុង",
    summary_en: "Barometers & isobars, pressure-gradient winds (High to Low), sea/land breezes, Coriolis deflection, and tropical cyclones",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-09" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់មូលហេតុកើតខ្យល់ពីភាពខុសគ្នានៃ **សម្ពាធបរិយាកាស ($H \\to L$)**។
- វិភាគខ្យល់សមុទ្រ (Sea Breeze) ខ្យល់ដី (Land Breeze) និងផែនទីអ៊ីសូបារ (Isobars)។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **សម្ពាធបរិយាកាសស្តង់ដារ៖** នៅកម្ពស់ទឹកសមុទ្រ $= 1\\text{ atm} = 1013.25\\text{ hPa} = 760\\text{ mmHg}$ វាស់ដោយ **បារ៉ូម៉ែត្រ (Barometer)**។ កាន់តែឡើងខ្ពស់ សម្ពាធថយចុះលឿន។
2. **ច្បាប់បក់ខ្យល់៖**
   - ខ្យល់ត្រជាក់ស្រុតចុះ ⇒ **សម្ពាធខ្ពស់ (High, H)** (មេឃស្រឡះ)។
   - ខ្យល់ក្តៅស្រាលអណ្តែតឡើង ⇒ **សម្ពាធទាប (Low, L)** (បង្កើតពពក និងភ្លៀង)។
   - ខ្យល់តែងបក់ពីតំបន់ **$H \\to L$**! ខ្សែអ៊ីសូបារ (Isobars) គូសកាន់តែជិតគ្នា ⇒ ខ្យល់បក់កាន់តែខ្លាំង!
3. **ឥទ្ធិពលកូរីអូលីស (Coriolis Effect)៖** រង្វិលផែនដីធ្វើឱ្យខ្យល់ងាកទៅ **ស្តាំ** នៅអឌ្ឍគោលខាងជើង (វិលប្រឆាំងទ្រនិចនាឡិកាជុំវិញព្យុះ L)។
4. **ព្យុះត្រូពិច / ទីហ្វុង (Typhoon)៖** កើតលើមហាសមុទ្រក្តៅ ($\\ge 26.5^\\circ\\text{C}$) ដោយទឹករំហួតបញ្ចេញកម្តៅលាក់កំបាំង (Latent Heat) ច្រើនមហាសាល។

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ពេលថ្ងៃដីគោកក្តៅលឿនជាងទឹកសមុទ្រ ⇒ សម្ពាធលើដីទាប (L) ⇒ **ខ្យល់សមុទ្រ (Sea Breeze)** បក់ពីសមុទ្រចូលគោក។
- **មធ្យម៖** ពេលយប់ដីគោកត្រជាក់លឿនជាងទឹក ⇒ ខ្យល់បក់ត្រឡប់ពីគោកទៅសមុទ្រវិញ (Land Breeze)។
- **ខ្ពស់៖** ហេតុអ្វីព្យុះទីហ្វុងចុះខ្សោយភ្លាមៗពេលឡើងដល់ដីគោក? ព្រោះបាត់បង់ប្រភពចំហាយទឹកសមុទ្រក្តៅ និងជួបការកកិតលើផ្ទៃដី។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាខ្យល់បក់ពីសម្ពាធទាបទៅសម្ពាធខ្ពស់! ត្រូវចាំជានិច្ច៖ ខ្យល់រុញចេញពីតំបន់ណែន (**$H$**) ទៅតំបន់ទំនេរ (**$L$**)!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
តាមដានព្រឹត្តិបត្រអាកាសធាតុក្រសួងធនធានទឹកកម្ពុជាអំពីសម្ពាធទាប (L) ពីសមុទ្រចិនខាងត្បូង ជួយកសិករត្រៀមប្រមូលផលស្រូវទាន់ពេល។`,
    body_en: `## Air Pressure, Winds & Cyclones
Winds blow from High (sinking cool air) to Low (rising warm moist air) pressure; tight isobars indicate gale winds. Sea breezes blow onshore by day.`,
  },
  {
    id: "les-g8-earth-08-p1",
    grade: 8,
    sort_order: 11,
    title_km: "លំហាត់អនុវត្ត ៖ សីតុណ្ហភាពតាមកម្ពស់ និងសម្ពាធអាកាស",
    title_en: "Practice Drills: Lapse Rate & Atmospheric Pressure",
    summary_km: "គណនាសីតុណ្ហភាពកំពូលភ្នំកម្ពុជា បារ៉ូម៉ែត្រ (hPa/mmHg) និងការវិភាគផែនទីអាកាសធាតុ",
    summary_en: "Tropospheric temperature calculation drills on Cambodian peaks, barometric unit conversions, and isobar wind reading",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-08-p1" },
    body_km: `## ១. គោលបំណងលំហាត់ (Objectives)
ហ្វឹកហាត់គណនាអត្រាប្រែប្រួលសីតុណ្ហភាព និងការវិភាគផែនទីសម្ពាធ។

## ២. រូបមន្តស្នូល (Key Formulas)
1. $T_h = T_0 - 6.5 \\times h(\\text{km})$ ឬកំណត់កម្ពស់ $\\Delta h = \\frac{T_0 - T_h}{6.5}$។
2. សម្ពាធថយប្រហែល $1\\text{ mmHg}$ រាល់កម្ពស់ $10\\text{–}12\\text{ m}$ ជិតនីវ៉ូទឹកសមុទ្រ។

## ៣. លំហាត់គំរូ
- **មូលដ្ឋាន៖** នៅដីរាប $T_0 = 32^\\circ\\text{C}$។ តើនៅកម្ពស់ $2\\text{ km}$ សីតុណ្ហភាពស្មើប៉ុន្មាន? $32 - 2 \\times 6.5 = 19^\\circ\\text{C}$។
- **មធ្យម៖** យន្តហោះវាស់ខាងក្រៅបាន $-35^\\circ\\text{C}$ ខណៈដីមាន $30^\\circ\\text{C}$។ តើយន្តហោះហោះនៅកម្ពស់ប៉ុន្មាន?
  $$h = \\frac{30 - (-35)}{6.5} = \\frac{65}{6.5} = 10\\text{ km}$$
- **ខ្ពស់៖** ចំហាយទឹកមាននៅស្ទើរតែ **ត្រូស្ពែរ ($99\\%$)** ទើបពពកភ្លៀងកើតតែក្នុងជាន់ទី ១!

## ៤. គន្លឹះប្រឡង
កុំភ្លេចបំប្លែងម៉ែត្រ ($\\text{m}$) ទៅគីឡូម៉ែត្រ ($\\text{km}$) មុនគុណនឹង $6.5$!`,
    body_en: `## Atmosphere Practice Drills
Solve altitude temperature problems with T_h = T_0 - 6.5*h(km) and interpret barometer readings.`,
  },
  {
    id: "les-g8-earth-u3-exam",
    grade: 8,
    sort_order: 12,
    title_km: "ប្រឡងឆមាសជំពូក ៣ ៖ បរិយាកាស និងធាតុអាកាស",
    title_en: "Unit 3 Exam: Atmosphere & Meteorology",
    summary_km: "វិញ្ញាសាស្រទាប់បរិយាកាស ៥ ជាន់ ការថយចុះ 6.5°C/km សមាសភាពខ្យល់ សម្ពាធ H/L និងព្យុះត្រូពិច",
    summary_en: "Unit 3 exam testing atmospheric layer profiles, nitrogen/oxygen composition, lapse rate math, and wind/pressure systems",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-u3-exam" },
    body_km: `## ១. ចំណុចស្នូលត្រៀមប្រឡងជំពូកទី ៣
- **ខ្យល់ស្ងួត៖** $78\\% N_2$, $21\\% O_2$, $0.04\\% CO_2$។
- **ស្រទាប់ ៥៖** Troposphere (អាកាសធាតុ, $-6.5^\\circ\\text{C/km}$), Stratosphere (អូហ្សូន $O_3$, ឡើងកម្តៅ), Mesosphere (ត្រជាក់បំផុត, អាចម៍ផ្កាយ), Thermosphere (ក្តៅ, Aurora/ISS), Exosphere។
- **ខ្យល់ & ព្យុះ៖** បក់ពី $H \\to L$, Sea Breeze ថ្ងៃ, ព្យុះសមុទ្រ $\\ge 26.5^\\circ\\text{C}$។`,
    body_en: `## Unit 3 Assessment
Checks layer structure, ozone location, lapse rate math, isobars, and cyclone mechanics.`,
  },
  {
    id: "les-g8-earth-10",
    grade: 8,
    sort_order: 14,
    title_km: "ចរន្តទឹកមហាសមុទ្រ និងបាតុភូត El Niño / La Niña",
    title_en: "Ocean Currents, Thermohaline Conveyor & ENSO",
    summary_km: "ចរន្តក្តៅ-ត្រជាក់លើផ្ទៃសមុទ្រ ខ្សែក្រវាត់ទឹកប្រៃ-កម្តៅ (Thermohaline) និងផលប៉ះពាល់ El Niño លើភ្លៀងនៅកម្ពុជា",
    summary_en: "Surface currents vs deep thermohaline circulation, and El Niño droughts vs La Niña floods in Cambodia",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-10" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែក **ចរន្តផ្ទៃមហាសមុទ្រ** (ដោយខ្យល់) និង **ចរន្តជ្រៅ Thermohaline** (ដោយសីតុណ្ហភាពនិងកំហាប់អំបិល)។
- វិភាគផលប៉ះពាល់នៃបាតុភូត **El Niño** និង **La Niña** ដល់រដូវវស្សានិងកសិកម្មកម្ពុជា។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ចរន្តផ្ទៃសមុទ្រ (Surface Currents)៖** រុញដោយខ្យល់និងងាកដោយ Coriolis បង្កើតជារង្វង់ធំៗ (**Gyres**)៖ **តាមទ្រនិចនាឡិកា** នៅអឌ្ឍគោលជើង, **ច្រាសទ្រនិច** នៅអឌ្ឍគោលត្បូង។ ចរន្តក្តៅ (ដូច Gulf Stream) នាំអាកាសធាតុកក់ក្តៅសើម។
2. **ចរន្តជ្រៅ (Thermohaline Circulation)៖** ទឹកត្រជាក់និងប្រៃមានដង់ស៊ីតេខ្ពស់ **លិចចុះបាត** នៅប៉ូល រួចហូរព័ទ្ធពិភពលោកចំណាយពេលប្រមាណ $1\\,000$ ឆ្នាំ!
3. **បាតុភូត ENSO (មហាសមុទ្រប៉ាស៊ីហ្វិក)៖**
   - **El Niño (អែលនីញ៉ូ)៖** ទឹកប៉ាស៊ីហ្វិកខាងកើតក្តៅខុសប្រក្រតី, ខ្យល់ពាណិជ្ជចុះខ្សោយ ⇒ **កម្ពុជានិងអាស៊ីអាគ្នេយ៍ងាយជួបគ្រោះរាំងស្ងួត ក្តៅហួតហែង**!
   - **La Niña (ឡានីញ៉ា)៖** ទឹកត្រជាក់ខ្លាំងខុសប្រក្រតី ⇒ **ភ្លៀងធ្លាក់ជោគជាំ និងទឹកជំនន់ខ្ពស់នៅកម្ពុជា**។

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ទឹកប្រៃត្រជាក់លិចក្រោមទឹកសាបក្តៅ ព្រោះដង់ស៊ីតេទឹកប្រៃត្រជាក់ខ្ពស់ជាង។
- **មធ្យម៖** ឆ្នាំមាន **El Niño ខ្លាំង** (ដូច 2015–2016 ឬ 2023–2024) ទឹកបឹងទន្លេសាបឡើងយឺតនិងទាបជាងមធ្យម។
- **ខ្ពស់៖** ការយល់ពី ENSO ជួយរដ្ឋាភិបាលរៀបចំស្តុកទឹកស្រោចស្រពទុកជាមុនមុនរដូវប្រាំងមកដល់។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថា El Niño នាំទឹកជំនន់មកគ្រប់ទីកន្លែង! នៅប៉េរូ (អាមេរិកខាងត្បូង) មានភ្លៀងធ្លាក់ខ្លាំង តែនៅ **កម្ពុជា-អាស៊ីអាគ្នេយ៍** El Niño នាំ **រាំងស្ងួត**!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
តាមដានព័ត៌មាន ENSO ជួយការពារទិន្នផលស្រូវនិងត្រីនៅជុំវិញបឹងទន្លេសាប។`,
    body_en: `## Ocean Currents & ENSO
Surface gyres flow clockwise in N. Hemisphere; deep thermohaline circulation is driven by cold salty sinking water. El Niño brings drought risks to Cambodia; La Niña increases flood risks.`,
  },
  {
    id: "les-g8-earth-11",
    grade: 8,
    sort_order: 15,
    title_km: "ទឹកក្រោមដី អាងទន្លេ និងការអភិរក្សធនធានទឹក",
    title_en: "Groundwater Aquifers, Watersheds & Water Conservation",
    summary_km: "កម្រិតទឹកជ្រាប ជាន់ថ្មស្រូបទឹក (Aquifer) ការជ្រាបទឹកប្រៃតាមឆ្នេរ និងប្រព័ន្ធមេគង្គ-ទន្លេសាប",
    summary_en: "Water table, permeable aquifers vs impermeable clay, coastal saltwater intrusion, and sustainable Cambodian watershed stewardship",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-11" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់ភាពខុសគ្នារវាង **ថ្មជ្រាបទឹក (Permeable/Aquifer)** និង **ស្រទាប់ទប់ទឹក (Impermeable Clay)**។
- វិភាគគ្រោះថ្នាក់នៃការបូមទឹកអណ្តូងលើសកម្រិត (បាក់ស្រុតដី និងទឹកប្រៃចូល)។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ការចែកចាយទឹកលើផែនដី៖** $97.5\\%$ ជាទឹកប្រៃ; ទឹកសាបមានតែ **$2.5\\%$** (ភាគច្រើនកកនៅប៉ូល, ទឹកក្រោមដី $\\sim 30\\%$ នៃទឹកសាប, ទន្លេ-បឹងមានតិចបំផុត $\\sim 0.3\\%$)។
2. **ទឹកក្រោមដី៖** ទឹកភ្លៀងជ្រាបតាមខ្សាច់-ក្រួសចូលដល់ **ស្រទាប់ផ្ទុកទឹក (Aquifer)** ដែលមាន **នីវ៉ូទឹកក្រោមដី (Water Table)** នៅខាងលើ និងស្រទាប់ដីឥដ្ឋ-ថ្មតាន់ទប់នៅខាងក្រោម។
3. **បញ្ហាទឹកក្រោមដី៖**
   - កន្លែងខ្លះនៅដីសណ្តទន្លេមេគង្គ-កណ្តាល-ព្រៃវែងមានជាតិ **អាសេនិច (Arsenic)** ធម្មជាតិ ត្រូវធ្វើតេស្តគុណភាពមុនផឹក។
   - បូមអណ្តូងក្បែរសមុទ្រខ្លាំងពេក ⇒ **ទឹកសមុទ្រជ្រាបចូល (Saltwater Intrusion)**!

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ដីខ្សាច់ជ្រាបទឹកលឿនជាងដីឥដ្ឋ (Clay ទប់ទឹកទុកជះជាត្រពាំង-អាងស្តុក)។
- **មធ្យម៖** ទីក្រុងចាក់បេតុងកៅស៊ូពេញធ្វើឱ្យទឹកភ្លៀងមិនជ្រាបដី → កើតទឹកជំនន់រហ័សក្នុងទីក្រុង និងខ្វះទឹកក្រោមដី។
- **ខ្ពស់៖** ការសង់ទំនប់វារីអគ្គិសនីធំៗលើមេគង្គលើផ្លាស់ប្តូររបបទឹកហូរបញ្ច្រាសចូលបឹងទន្លេសាប។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាទឹកក្រោមដីជាទន្លេក្រោមដីហូរលឿន! ភាគច្រើនវាស្ថិតក្នុង **ចន្លោះល្អិតៗនៃខ្សាច់និងថ្មប្រហោង (Pore spaces)** ហូរយឺតបំផុត។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ដាំព្រៃឈើនៅជួរភ្នំក្រវាញនិងខ្ពង់រាបជួយពន្យឺតទឹកភ្លៀងឱ្យជ្រាបបំពេញទឹកក្រោមដីវិញពេញមួយឆ្នាំ។`,
    body_en: `## Groundwater & Conservation
Only 2.5% of Earth's water is fresh. Porous aquifers recharge via permeable soil; over-pumping near coasts causes saltwater intrusion.`,
  },
  {
    id: "les-g8-earth-u4-exam",
    grade: 8,
    sort_order: 16,
    title_km: "ប្រឡងឆមាសជំពូក ៤ ៖ មហាសមុទ្រ និងធនធានទឹក",
    title_en: "Unit 4 Exam: Oceanography & Freshwater Resources",
    summary_km: "វិញ្ញាសាកំហាប់អំបិល ៣៥‰ ជំនោរ Spring-Neap ចរន្ត Thermohaline បាតុភូត El Niño និងអាងទឹកក្រោមដី",
    summary_en: "Unit 4 exam covering seawater salinity, lunar tide alignments, thermohaline & ENSO impacts on Cambodia, and aquifer protection",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-u4-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ៤
- **សមុទ្រ & ជំនោរ៖** អំបិល $35\\text{ g/L}$, ព្រះចន្ទជាកម្លាំងចម្បង, Spring ($180^\\circ$) vs Neap ($90^\\circ$)។
- **ចរន្ត & ENSO៖** Thermohaline (ត្រជាក់+ប្រៃលិច), El Niño = រាំងស្ងួតនៅកម្ពុជា, La Niña = ភ្លៀង-ជំនន់។
- **ទឹកសាប ($2.5\\%$)៖** Aquifer ជ្រាបទឹក, ប្រុងប្រយ័ត្នអាសេនិច និងការជ្រាបទឹកប្រៃ។`,
    body_en: `## Unit 4 Exam
Reviews marine salinity, spring/neap tides, ENSO climate oscillations, and groundwater hydrology.`,
  },
  {
    id: "les-g8-earth-12",
    grade: 8,
    sort_order: 18,
    title_km: "ស្រទាប់អូហ្សូន និងការគ្រប់គ្រងធនធានធម្មជាតិ",
    title_en: "Ozone Shield Protection & Sustainable Resources",
    summary_km: "តួនាទីស្រទាប់អូហ្សូន O₃ ប្រឆាំង UV-B ឧស្ម័ន CFCs ពិធីសារ Montreal និងថាមពលកកើតឡើងវិញ + 3R",
    summary_en: "Stratospheric ozone UV filtering, CFC breakdown & Montreal Protocol recovery, renewable vs fossil energy, and 3R resource stewardship",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-12" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់ការការពារជីវិតរបស់ **ស្រទាប់អូហ្សូន ($O_3$)** និងការស្តារឡើងវិញក្រោយពិធីសារម៉ុងរ៉េអាល់។
- បែងចែក **ធនធានកកើតឡើងវិញ (Renewable)** និង **មិនកកើតឡើងវិញ (Non-renewable)** និងអនុវត្តគោលការណ៍ **3R**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ស្រទាប់អូហ្សូន ($O_3$ នៅ Stratosphere $20\\text{–}30\\text{ km}$)៖**
   - ស្រូបយក **$97\\text{–}99\\%$ នៃកាំរស្មីអ៊ុលត្រាវីយូឡេ (UV-B/UV-C)** កាត់បន្ថយជំងឺមហារីកស្បែក ភ្នែកឡើងបាយ និងការបំផ្លាញស្លឹកដំណាំ។
   - ឧស្ម័ន **CFCs** (ពីម៉ាស៊ីនត្រជាក់-ទូទឹកកកចាស់ៗ) បញ្ចេញរ៉ាឌីកាល់ក្លរ ($Cl$) ទៅបំបែកម៉ូលេគុល $O_3$។ ក្រោយ **ពិធីសារម៉ុងរ៉េអាល់ (1987)** ហាមប្រើ CFCs រន្ធអូហ្សូនកំពុងបង្រួមជាសះស្បើយវិញ។
2. **ធនធានថាមពល៖**
   - **មិនកកើតឡើងវិញ (រាប់លានឆ្នាំ)៖** ធ្យូងថ្ម ប្រេងកាត ឧស្ម័នធម្មជាតិ រ៉ែ។
   - **កកើតឡើងវិញ៖** **ថាមពលព្រះអាទិត្យ (Solar)**, ខ្យល់, វារីអគ្គិសនី, ជីវម៉ាស់ (Biomass/Biogas)។
3. **គោលការណ៍ 3R តាមលំដាប់អាទិភាព៖** **១. Reduce (កាត់បន្ថយ)** → **២. Reuse (ប្រើឡើងវិញ)** → **៣. Recycle (កែច្នៃឡើងវិញ)**។

## ៣. ឧទាហរណ៍អនុវត្ត (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** នាំយកដបទឹកផ្ទាល់ខ្លួនទៅសាលាជំនួសទឹកដបប្លាស្ទិកប្រើតែម្តង គឺជាការអនុវត្ត **Reduce + Reuse**។
- **មធ្យម៖** ហេតុអ្វី Reduce មានប្រសិទ្ធភាពជាង Recycle? ព្រោះមិនចំណាយថាមពលដឹកជញ្ជូននិងរោងចក្រកែច្នៃទេ។
- **ខ្ពស់៖** ជីវឧស្ម័ន (Biodigester) ពីលាមកសត្វតាមជនបទកម្ពុជាផ្តល់ទាំងហ្គាសដាំបាយ (កាត់បន្ថយកាប់អុស) និងកាត់បន្ថយការបញ្ចេញមេតាន $CH_4$!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- អូហ្សូននៅលើមេឃ ($O_3$ Stratosphere) គឺ "ល្អ" ការពារ UV; ប៉ុន្តែ **អូហ្សូននៅផ្ទៃដី** (Ground-level Ozone ពីផ្សែងម៉ូតូ-រោងចក្រ) ជាឧស្ម័នពុលបំផ្លាញសួត!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
សួនថាមពលព្រះអាទិត្យនៅខេត្តកំពង់ស្ពឺ បាវិត និងពោធិ៍សាត់ជួយផលិតអគ្គិសនីស្អាតជំនួសធ្យូងថ្មនៅកម្ពុជា។`,
    body_en: `## Ozone Layer & Natural Resources
Stratospheric O3 shields Earth from harmful UV rays and is recovering thanks to the 1987 Montreal Protocol banning CFCs. Prioritize Reduce > Reuse > Recycle.`,
  },
  {
    id: "les-g8-earth-05-p1",
    grade: 8,
    sort_order: 19,
    title_km: "លំហាត់អនុវត្ត ៖ កាបូន អាកាសធាតុ និងការត្រៀមបង្ការគ្រោះមហន្តរាយ",
    title_en: "Practice Drills: Carbon Budget & Hazard Preparedness",
    summary_km: "វិភាគក្រាហ្វិកកំហាប់ CO₂ ប្រៀបធៀបសក្តានុពលផ្ទះកញ្ចក់ និងផែនការត្រៀមទប់ទល់ទឹកជំនន់-រាំងស្ងួត",
    summary_en: "Analyzing CO2 ppm anomalies, greenhouse gas warming potentials, and disaster readiness protocols",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-05-p1" },
    body_km: `## ១. គោលបំណងលំហាត់ (Objectives)
បង្កើនជំនាញបកស្រាយទិន្នន័យបរិស្ថាន និងការសម្រេចចិត្តកាត់បន្ថយហានិភ័យគ្រោះមហន្តរាយធម្មជាតិ។

## ២. តារាងប្រៀបធៀបស្នូល
- **ផ្ទះកញ្ចក់ (Troposphere):** $CO_2, CH_4, H_2O$ ទប់អាំងហ្វ្រារ៉េដ → កម្តៅផែនដីឡើង។
- **រន្ធអូហ្សូន (Stratosphere):** CFCs បំបែក $O_3$ → UV-B កើនឡើង។
- **កំណើន $CO_2$៖** ពី $280\\text{ ppm}$ (ឆ្នាំ 1750) ដល់ $420\\text{ ppm}$ (បច្ចុប្បន្ន) = កើន $+140\\text{ ppm}$ ($+50\\%$)។

## ៣. លំហាត់គំរូ
- **មូលដ្ឋាន៖** តើជម្រើសណាជួយកាត់បន្ថយទាំងផ្ទះកញ្ចក់និងបន្ថែមអុកស៊ីសែន? **ការដាំព្រៃឈើឡើងវិញ (Reforestation)**។
- **មធ្យម៖** ផ្ទះប្រើភ្លើង $100\\text{ kWh/ខែ}$ ពីធ្យូងថ្ម ($0.9\\text{ kg CO}_2/\\text{kWh}$) vs ពីសូឡា ($\\approx 0.05\\text{ kg CO}_2/\\text{kWh}$) ⇒ សន្សំបាន $85\\text{ kg CO}_2/\\text{ខែ}$!
- **ខ្ពស់៖** ពេលមានប្រកាសរញ្ជួយដីឬខ្យល់កន្ត្រាក់ក្នុងថ្នាក់រៀន៖ **ក្រាបចុះ ជ្រកក្រោមតុរឹង និងចាប់តុជាប់ (Drop, Cover, and Hold On)**!

## ៤. គន្លឹះប្រឡង
វិភាគក្រាហ្វិក CO₂ រាប់រយពាន់ឆ្នាំ៖ ចំណុចឡើងក្តៅស៊ីគ្នានឹងពេលកំហាប់ $CO_2$ ឡើងខ្ពស់។`,
    body_en: `## Climate & Hazard Drills
Compute household CO2 savings from solar transitions, interpret ppm graphs, and practice safety protocols.`,
  },
  {
    id: "les-g8-earth-u5-exam",
    grade: 8,
    sort_order: 20,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ ផែនដីវិទ្យាទូទៅ",
    title_en: "Grade 8 Earth Science Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ១–៥ ៖ ផ្លាកតិចតូនិច រញ្ជួយដី សិលា-រ៉ែ បរិយាកាស មហាសមុទ្រ ENSO និងអាកាសធាតុ",
    summary_en: "Grade 8 Earth Science final capstone covering tectonics, seismology, rocks & Mohs, atmosphere, oceans & climate change",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g8-earth-u5-exam" },
    body_km: `## ១. ផែនទីរំលឹកផែនដីវិទ្យាថ្នាក់ទី ៨ ទាំង ៥ ជំពូក
1. **ផ្លាកតិចតូនិច & រញ្ជួយដី៖** ផង់ស៊ា, ចរន្តម៉ង់តូ, ព្រំដែន ៣, រលក P (រឹង+រាវ) vs S (រឹង), រិចទ័រ ($10^{\\Delta M}, 31.6^{\\Delta M}$), ៣ ស្ថានីយ។
2. **សិលា-រ៉ែ-ដីល្បាប់៖** ភ្នំភ្លើង-ដីល្បាប់-បំលែង, មាត្រដ្ឋាន Mohs $1\\text{–}10$, Karst $H_2CO_3$, ដីល្បាប់មេគង្គ។
3. **បរិយាកាស៖** $78\\% N_2, 21\\% O_2$, ៥ ស្រទាប់, $-6.5^\\circ\\text{C/km}$, ខ្យល់ $H \\to L$។
4. **មហាសមុទ្រ & ទឹកសាប៖** អំបិល $35\\text{‰}$, Spring vs Neap Tide, Thermohaline, El Niño (រាំងស្ងួតកម្ពុជា), Aquifer។
5. **អាកាសធាតុ & ធនធាន៖** $CO_2/CH_4$ អាំងហ្វ្រារ៉េដ, $O_3$ UV-B & CFCs, ថាមពលស្អាត និង 3R។`,
    body_en: `## Grade 8 Earth Science Final Exam
Full MoEYS Grade 8 Earth Science review preparing students for Grade 9 Geology & Astronomy.`,
  },

  // ============================================================================
  // GRADE 8 HISTORY EXPANSIONS, PRACTICE & EXAMS (16 blocks -> total 18)
  // ============================================================================
  {
    id: "les-g8-hist-03",
    grade: 8,
    sort_order: 1,
    title_km: "របបសក្តិភូមិនៅអឺរ៉ុបក្នុងមជ្ឈិមសម័យ",
    title_en: "Medieval European Feudalism",
    summary_km: "រចនាសម្ព័ន្ធវណ្ណៈសក្តិភូមិ (ស្តេច នាយទុន/អភិជន ទាហានសេះ កសិករកសិទាស) ដីធ្លី និងឥទ្ធិពលវិហារកាតូលិក",
    summary_en: "Feudal hierarchy (Monarch, Lords/Vassals, Knights, Serfs), manorial economy, fief oaths, and medieval Church authority",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់មូលហេតុនៃការកកើត **របបសក្តិភូមិ (Feudalism)** នៅអឺរ៉ុបក្រោយការដួលរលំអាណាចក្ររ៉ូម។
- វិភាគទំនាក់ទំនងសម្បថភក្តីភាពដីធ្លីរវាងវណ្ណៈទាំង ៤។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ពីរ៉ាមីតសង្គមសក្តិភូមិ (ស.វ. ទី ៩–១៤)៖**
   - **ស្តេច (Monarch)៖** ម្ចាស់ដីទាំងអស់ក្នុងនាមរាជាណាចក្រ។
   - **អភិជន/ម្ចាស់ដី (Nobles/Lords)៖** ទទួលដីសក្តិភូមិ (Fief) ពីស្តេច ជាថ្នូរនឹងពន្ធនិងកងទ័ព។
   - **ទាហានសេះ (Knights)៖** ការពារទឹកដីម្ចាស់ដីតាមក្រមសីលធម៌ Chivalry។
   - **កសិករកសិទាស (Serfs/Peasants)៖** ធ្វើស្រែលើដីម្ចាស់ដី ផ្គត់ផ្គង់ស្បៀង ជាថ្នូរនឹងសន្តិសុខ (ភាគច្រើនចាកចេញពីដីដោយសេរីមិនបាន)។
2. **សេដ្ឋកិច្ចគ្រប់គ្រងដោយខ្លួនឯង (Manorialism)៖** វិមានម្ចាស់ដីជាកសិដ្ឋានបិទជិត ផលិតស្បៀង សម្លៀកបំពាក់ ស្ទើរមិនពឹងទីផ្សារក្រៅ។
3. **តួនាទីវិហារគ្រិស្តសាសនា៖** គ្រប់គ្រងអប់រំ ប្រមូលពន្ធដប់ភាគមួយ (Tithe) និងមានឥទ្ធិពលលើព្រះរាជា។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ដីសម្បទានដែលម្ចាស់ធំប្រគល់ឱ្យអ្នកនៅក្រោមបង្គាប់ហៅថា **ហ្វីហ្វ (Fief)**។
- **មធ្យម៖** វណ្ណៈកសិករកសិទាស (Serfs) មានចំនួនច្រើនបំផុត (ប្រហែល ៨៥–៩០% នៃប្រជាជនអឺរ៉ុប) ទ្រទ្រង់វណ្ណៈខាងលើទាំងអស់។
- **ខ្ពស់៖** ការងើបឡើងនៃទីក្រុងពាណិជ្ជកម្ម និងវណ្ណៈគហបតី (Bourgeoisie) ក្រោយមកធ្វើឱ្យរបបសក្តិភូមិចុះខ្សោយបន្តិចម្តងៗ។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំ **កសិករកសិទាស (Serf)** ជាមួយទាសករទិញ-លក់ (Slave)! កសិទាសជាប់នឹងដីប្រចាំវិមាន (លក់តែម្នាក់ឯងផ្តាច់ពីដីមិនបាន)។

## ៥. តម្លៃប្រវត្តិសាស្ត្រ (Historical Significance)
របបសក្តិភូមិបង្ហាញពីវិមជ្ឈការអំណាច (Decentralization) មុនការកកើតរដ្ឋជាតិទំនើប។`,
    body_en: `## Medieval European Feudalism
Decentralized feudal reciprocity bound monarchs, lords, knights, and serfs through land grants (fiefs) and manorial farming.`,
  },
  {
    id: "les-g8-hist-04",
    grade: 8,
    sort_order: 2,
    title_km: "ការរុករកដីថ្មីរបស់ពួកអឺរ៉ុបខាងលិច",
    title_en: "Western European Age of Exploration",
    summary_km: "មូលហេតុរុករកផ្លូវសមុទ្រ (មាស គ្រឿងទេស សាសនា) Vasco da Gama, Columbus, Ferdinand Magellan និងផលប៉ះពាល់សកល",
    summary_en: "Motives (Gold, God, Glory & Spice routes), Vasco da Gama, Christopher Columbus (1492), Ferdinand Magellan circumnavigation, and Columbian Exchange",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់មូលហេតុសេដ្ឋកិច្ចនិងបច្ចេកទេសជំរុញឱ្យព័រទុយហ្គាល់-អេស្ប៉ាញចេញរុករកផ្លូវសមុទ្រ (ស.វ. ទី ១៥–១៦)។
- កំណត់ស្នាដៃអ្នកនាំផ្លូវសំខាន់ៗ៖ **Vasco da Gama**, **Columbus**, **Ferdinand Magellan**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **មូលហេតុរុករក (៣ ចំណុចស្នូល)៖**
   - ក្រោយការដួលរលំ Constantinople (១៤៥៣) ចក្រភពអូតូម៉ង់បិទ/យកពន្ធខ្ពស់លើផ្លូវគោកទៅអាស៊ី ⇒ ត្រូវរកផ្លូវសមុទ្រទៅទិញ **គ្រឿងទេស (ម្រេច ក្លាំពូ មាស)**។
   - បច្ចេកវិទ្យាថ្មី៖ **ត្រីវិស័យ (Compass)**, នាវាក្តោងលឿន **Caravel**, ផែនទី និង Astrolabe។
2. **អ្នកនាំផ្លូវល្បីៗ៖**
   - **Vasco da Gama (១៤៩៨)៖** ជនជាតិព័រទុយហ្គាល់ បើកទូកព័ទ្ធអាហ្វ្រិកទៅដល់ **ឥណ្ឌា** ដោយជោគជ័យ!
   - **Christopher Columbus (១៤៩២)៖** បើកទៅទិសខាងលិចក្នុងនាមអេស្ប៉ាញ ទៅដល់ **ទ្វីបអាមេរិក (New World)**។
   - **Ferdinand Magellan (១៥១៩–១៥២២)៖** ដឹកនាំកងនាវា **វិលជុំវិញផែនដីលើកដំបូង** បញ្ជាក់ជាក់ស្តែងថាផែនដីមូល!

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ដំណាំពីអាមេរិក (ពោត ដំឡូង ម្ទេស ប៉េងប៉ោះ កៅស៊ូ) រាលដាលមកអាស៊ី–អឺរ៉ុបតាម **Columbian Exchange**។
- **មធ្យម៖** ដំណើរសមុទ្របើកសករាជពាណិជ្ជកម្មអន្តរទ្វីប ប៉ុន្តែក៏នាំមកនូវ **អាណានិគមនិយម** និងការធ្លាក់ចុះជនជាតិដើមអាមេរិកផងដែរ។
- **ខ្ពស់៖** ការមកដល់របស់ព័រទុយហ្គាល់នៅម៉ាឡាកា (១៥១១) និងក្រោយមកមកដល់កម្ពុជាសម័យលង្វែកភ្ជាប់អាស៊ីអាគ្នេយ៍ចូលប្រព័ន្ធពាណិជ្ជកម្មសមុទ្រពិភពលោក។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថា Columbus ជាមនុស្សដំបូងដឹងថាផែនដីមូល! អ្នកប្រាជ្ញក្រិកបុរាណដឹងតាំងពីយូរហើយ តែ Magellan ជាអ្នកដឹកនាំក្បួននាវាជិះជុំវិញជាក់ស្តែងលើកដំបូង (Elcano បញ្ចប់ដំណើរក្រោយ Magellan ស្លាប់នៅហ្វីលីពីន)។

## ៥. តម្លៃបច្ចុប្បន្ន (Modern Relevance)
បង្ហាញពីការចាប់ផ្តើមនៃសកលភាវូបនីយកម្ម (Globalization) និងផលវិបាកនៃអាណានិគមនិយម។`,
    body_en: `## Age of Exploration
Seeking sea spice routes after 1453, European voyages (Columbus 1492, Da Gama 1498, Magellan 1519–22) connected continents while initiating colonial expansion.`,
  },
  {
    id: "les-g8-hist-05",
    grade: 8,
    sort_order: 3,
    title_km: "បដិវត្តន៍គហបតីអង់គ្លេសក្នុងសតវត្សទី ១៧",
    title_en: "17th-Century English Bourgeois Revolution",
    summary_km: "ជម្លោះរវាងព្រះមហាក្សត្រ Charles I និងសភា ជ័យជម្នះ Oliver Cromwell និងច្បាប់ Bill of Rights (១៦៨៩)",
    summary_en: "Clashes between Crown absolutism (Charles I) and Parliament, Oliver Cromwell's Civil War, Glorious Revolution (1688), and Bill of Rights (1689)",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់មូលហេតុនៃ **បដិវត្តន៍គហបតីអង់គ្លេស (ស.វ. ទី ១៧)** ដែលកម្រិតអំណាចស្តេច។
- កំណត់សារៈសំខាន់នៃ **ច្បាប់ Bill of Rights (១៦៨៩)** បង្កើតរបបរាជានិយមអាស្រ័យរដ្ឋធម្មនុញ្ញ។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **មូលហេតុជម្លោះ៖** ស្តេច Charles I ចង់ប្រើ **អំណាចផ្តាច់មុខ (Divine Right)** យកពន្ធតាមទំនើងចិត្ត ដោយមិនសុំការយល់ព្រមពី **សភា (Parliament)** ដែលដឹកនាំដោយវណ្ណៈគហបតី (Bourgeoisie) និងម្ចាស់ដីថ្មី។
2. **ដំណាក់កាលសំខាន់ៗ៖**
   - **សង្គ្រាមស៊ីវិល (១៦៤២–១៦៤៩)៖** កងទ័ពសភាដឹកនាំដោយ **Oliver Cromwell** ផ្តួលរំលំស្តេច និងប្រកាសសាធារណរដ្ឋបណ្តោះអាសន្ន។
   - **បដិវត្តន៍រុងរឿង (Glorious Revolution, ១៦៨៨)៖** ការផ្លាស់ប្តូររាជបល្ល័ង្កដោយគ្មានការបង្ហូរឈាម នាំឱ្យសភាឈ្នះជាស្ថាពរ។
3. **លទ្ធផល (Bill of Rights ១៦៨៩)៖**
   - ស្តេចមិនអាចយកពន្ធ ឬបង្កើតច្បាប់ដោយគ្មានសភាយល់ព្រមឡើយ ⇒ ចាប់កំណើត **របបរាជានិយមអាស្រ័យសភា/រដ្ឋធម្មនុញ្ញ (Constitutional Monarchy)**!

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ពាក្យ «គហបតី (Bourgeoisie)» សំដៅលើពាណិជ្ជករ ម្ចាស់រោងចក្រ និងអ្នកជំនួញទីក្រុង។
- **មធ្យម៖** មុនឆ្នាំ ១៦៨៩ ស្តេចជាអ្នកកំពូលលើច្បាប់; ក្រោយ ១៦៨៩ **សភានិងច្បាប់** ស្ថិតនៅលើព្រះហស្តស្តេច!
- **ខ្ពស់៖** គំរូរបបរាជានិយមអាស្រ័យរដ្ឋធម្មនុញ្ញអង់គ្លេសជួយបើកផ្លូវឱ្យសេដ្ឋកិច្ចមូលធន និងបដិវត្តន៍ឧស្សាហកម្មកើតឡើងមុនគេនៅអង់គ្លេស។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាអង់គ្លេសបន្តជារបបសាធារណរដ្ឋរហូត! អង់គ្លេសរក្សាស្តេចឡើងវិញ ប៉ុន្តែក្រោមរដ្ឋធម្មនុញ្ញនិងសភា (Constitutional Monarchy)។

## ៥. តម្លៃប្រវត្តិសាស្ត្រ (Historical Significance)
បដិវត្តន៍អង់គ្លេសជាគំរូដំបូងនៃលទ្ធិប្រជាធិបតេយ្យសភា និងការបែងចែកអំណាចសម័យទំនើប។`,
    body_en: `## 17th-Century English Revolution
Parliamentary forces led by Oliver Cromwell challenged royal absolutism, culminating in the 1689 Bill of Rights and Britain's Constitutional Monarchy.`,
  },
  {
    id: "les-g8-hist-06",
    grade: 8,
    sort_order: 4,
    title_km: "ការបង្កើតសហរដ្ឋអាមេរិក (១៧៧៦) និងបដិវត្តន៍បារាំង (១៧៨៩)",
    title_en: "American Independence (1776) & French Revolution (1789)",
    summary_km: "សេចក្តីប្រកាសឯករាជ្យអាមេរិក George Washington សិទ្ធិមនុស្ស វណ្ណៈទាំង ៣ បារាំង ពន្ធនាគារ Bastille និងសិទ្ធិមនុស្ស-ពលរដ្ឋ ១៧៨៩",
    summary_en: "US Declaration of Independence (1776, George Washington) and the 1789 French Revolution (Three Estates, Storming of Bastille, Declaration of Rights)",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- វិភាគបុព្វហេតុនិងលទ្ធផលនៃ **សង្គ្រាមឯករាជ្យអាមេរិក (១៧៧៦)** និង **បដិវត្តន៍បារាំង (១៧៨៩)**។
- ប្រៀបធៀបសារៈសំខាន់នៃ **សេចក្តីប្រកាសសិទ្ធិមនុស្សនិងពលរដ្ឋឆ្នាំ ១៧៨៩**។

## ២. ទ្រឹស្តីស្នូល (Core Theory)
1. **ការកកើតសហរដ្ឋអាមេរិក (១៧៧៥–១៧៨៣)៖**
   - រដ្ឋអាណានិគម ១៣ នៅអាមេរិកខាងជើងតវ៉ាពន្ធអង់គ្លេស («No taxation without representation»)។
   - **ថ្ងៃទី ៤ កក្កដា ១៧៧៦៖** **សេចក្តីប្រកាសឯករាជ្យ** (និពន្ធដោយ Thomas Jefferson) ចែងថាមនុស្សកើតមកស្មើគ្នាមានសិទ្ធិជីវិត សេរីភាព។ **George Washington** ជាមេបញ្ជាការនិងប្រធានាធិបតីទី ១!
2. **បដិវត្តន៍បារាំង (១៧៨៩)៖**
   - សង្គមបារាំងចែកជា ៣ វណ្ណៈ (Estates)៖ ១. បព្វជិត, ២. អភិជន (ទាំង ២ មិនបង់ពន្ធ!), **៣. ប្រជារាស្ត្រ-គហបតី-កសិករ (៩៨% នៃប្រជាជន រែកពន្ធធ្ងន់តែឯង!)**។
   - **ថ្ងៃទី ១៤ កក្កដា ១៧៨៩៖** ប្រជាជនវាយកំទេច **ពន្ធនាគារ Bastille** ជានិមិត្តរូបផ្តាច់ការ!
   - អនុម័ត **សេចក្តីប្រកាសសិទ្ធិមនុស្សនិងពលរដ្ឋ** (*«សេរីភាព សមភាព ភាតរភាព»*)។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ថ្ងៃបុណ្យឯករាជ្យអាមេរិក = **៤ កក្កដា ១៧៧៦**; ថ្ងៃបុណ្យជាតិបារាំង = **១៤ កក្កដា ១៧៨៩**។
- **មធ្យម៖** វិបត្តិហិរញ្ញវត្ថុនិងភាពអយុត្តិធម៌ពន្ធដារលើវណ្ណៈទី ៣ រួមផ្សំគំនិតទស្សនវិជ្ជា Enlightenment (Montesquieu, Rousseau, Voltaire) បញ្ឆេះបដិវត្តន៍បារាំង។
- **ខ្ពស់៖** សហរដ្ឋអាមេរិកបង្កើតប្រព័ន្ធបែងចែកអំណាច ៣ (នីតិប្បញ្ញត្តិ នីតិប្រតិបត្តិ តុលាការ) ដែលជះឥទ្ធិពលដល់រដ្ឋធម្មនុញ្ញពិភពលោកទំនើប។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំលំដាប់កាលប្បវត្តិ៖ **អាមេរិក ១៧៧៦ មុន បារាំង ១៧៨៩** ១៣ ឆ្នាំ! ជ័យជម្នះអាមេរិក (ដែលបារាំងជួយទ្រទ្រង់) រឹតតែជំរុញវិបត្តិថវិកានិងគំនិតបដិវត្តន៍នៅបារាំង។

## ៥. តម្លៃប្រវត្តិសាស្ត្រ (Historical Significance)
ព្រឹត្តិការណ៍ ១៧៧៦ និង ១៧៨៩ បញ្ជាក់គោលការណ៍អធិបតេយ្យភាពរបស់ប្រជាពលរដ្ឋ និងសិទ្ធិមនុស្សជាសកល។`,
    body_en: `## American (1776) & French (1789) Revolutions
Enlightenment ideals sparked US independence (July 4, 1776) and the storming of the Bastille (July 14, 1789), abolishing French feudal privileges.`,
  },
  {
    id: "les-g8-hist-u1-exam",
    grade: 8,
    sort_order: 5,
    title_km: "ប្រឡងឆមាសជំពូក ១ ៖ ប្រវត្តិសាស្ត្រពិភពលោក",
    title_en: "Unit 1 Exam: Feudalism, Voyages & Revolutions",
    summary_km: "វិញ្ញាសាសំយោគរបបសក្តិភូមិ ការរុករកដីថ្មី បដិវត្តន៍អង់គ្លេស (១៦៨៩) អាមេរិក (១៧៧៦) និងបារាំង (១៧៨៩)",
    summary_en: "Unit 1 comprehensive assessment spanning medieval feudalism, Age of Discovery, and Democratic Revolutions",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-u1-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ១ (ពិភពលោក)
- **សក្តិភូមិ៖** ស្តេច → អភិជន (Fief) → ទាហានសេះ → កសិករកសិទាស (Serfs)។
- **រុករកដីថ្មី៖** Vasco da Gama (១៤៩៨ ឥណ្ឌា), Columbus (១៤៩២ អាមេរិក), Magellan (១៥១៩ វិលជុំពិភពលោក)។
- **បដិវត្តន៍ ៣៖** អង់គ្លេស **១៦៨៩** (Bill of Rights), អាមេរិក **១៧៧៦** (George Washington), បារាំង **១៧៨៩** (Bastille, វណ្ណៈទី ៣)។`,
    body_en: `## Unit 1 Exam
Synthesis of feudal hierarchy, 15th–16th c. sea voyages, and English, American, and French constitutional revolutions.`,
  },
  {
    id: "les-g8-hist-07",
    grade: 8,
    sort_order: 8,
    title_km: "រជ្ជកាលព្រះបាទជ័យវរ្ម័នទី ៧ បាយ័ន និងមូលហេតុឱនភាពអង្គរ",
    title_en: "Jayavarman VII, Angkor Thom & Decline of Angkor",
    summary_km: "ការរំដោះអង្គរពីទ័ពចម្ប៉ា (១១៧៧) អង្គរធំ-ប្រាសាទបាយ័ន មន្ទីរពេទ្យ ១០២ ធម្មសាលា ១២១ និងមូលហេតុចាកចោលអង្គរ ១៤៣១",
    summary_en: "Rebuilding Angkor after 1177, Angkor Thom & Bayon (1181–1218), 102 hospitals & 121 rest houses, and multi-factor causes of Angkor's 1431 decline",
    xp_reward: 38,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- វាយតម្លៃស្នាព្រះហស្ដយោធា ស្ថាបត្យកម្ម និងសង្គមកិច្ចរបស់ **ព្រះបាទជ័យវរ្ម័នទី ៧ (១១៨១–ប្រ.១២១៨)**។
- វិភាគកត្តាផ្ទៃក្នុង សង្គ្រាម បរិស្ថានធារាសាស្ត្រ និងសាសនាដែលនាំឱ្យអង្គរចុះខ្សោយដល់ឆ្នាំ **១៤៣១**។

## ២. ទ្រឹស្តីស្នូល (Core Historical Analysis)
1. **ការស្តារជាតិពីវិបត្តិ ១១៧៧៖** ក្រោយទ័ពជើងទឹកចម្ប៉ាឈ្លានពានដុតក្រុងអង្គរ (១១៧៧) ព្រះបាទជ័យវរ្ម័នទី ៧ ដឹកនាំទ័ពវាយឈ្នះ (សិលាចារឹកបន្ទាយឆ្មារ/បាយ័ន) រួចឡើងគ្រងរាជ្យឆ្នាំ **១១៨១** ពង្រីកដែនដីធំបំផុតក្នុងប្រវត្តិសាស្ត្រខ្មែរ។
2. **មនុស្សធម៌និងសំណង់សាធារណៈ (ព្រះពុទ្ធសាសនាមហាយាន)៖**
   - កសាងក្រុង **អង្គរធំ** កំពែង ៣ គ.ម. ប្រាសាទ **បាយ័ន** (ព្រះភ័ក្ត្រព្រះពោធិសត្វលោកេស្វរៈញញឹម ៤ ទិស), តាព្រហ្ម, ព្រះខ័ន, បន្ទាយឆ្មារ។
   - **មន្ទីរពេទ្យ ១០២ (អរោគ្យសាលា)** ព្យាបាលប្រជារាស្ត្រគ្រប់វណ្ណៈដោយឥតគិតថ្លៃ + **សាលាសំណាក់ (ធម្មសាលា) ១២១** តាមផ្លូវជាតិ!
3. **មូលហេតុឱនភាពអង្គរ (ស.វ. ទី ១៣–១៤៣១)៖**
   - ចំណាយធនធានពលកម្ម-សេដ្ឋកិច្ចលើសកម្រិតក្នុងការសាងសង់ប្រាសាទធំៗ។
   - បញ្ហា **ប្រែប្រួលអាកាសធាតុ (រាំងស្ងួតខ្លាំង + ជំនន់បំផ្លាញបារាយណ៍ធារាសាស្ត្រ)** នាំឱ្យខ្វះស្រូវ។
   - សង្គ្រាមញឹកញាប់ជាមួយរដ្ឋអយុធ្យានៅសតវត្សទី ១៤–១៥ (រហូតដល់ការបោះបង់អង្គរនៅឆ្នាំ **១៤៣១**) និងការរីកចម្រើនពាណិជ្ជកម្មសមុទ្រតាមដងទន្លេចតុមុខ។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ប្រាសាទបាយ័នមានកំពូលព្រះភ័ក្ត្រញញឹមមេត្តាករុណាបែរមុខ ៤ ទិស ក្នុងសម័យជ័យវរ្ម័នទី ៧។
- **មធ្យម៖** ព្រះសិលាចារឹកប្រាសាទតាព្រហ្មចែងអំពីមន្ទីរពេទ្យ ១០២ កន្លែង៖ *«ទុក្ខលំបាករបស់ប្រជារាស្ត្រ គឺជាទុក្ខលំបាករបស់ព្រះមហាក្សត្រ»*។
- **ខ្ពស់៖** ស្រាវជ្រាវរង្វង់ដើមឈើ (Dendrochronology & LIDAR) បញ្ជាក់ថាប្រព័ន្ធធារាសាស្ត្រអង្គរបាក់បែកដោយគ្រោះរាំងស្ងួតធំ-ទឹកជំនន់ឆ្លាស់គ្នាមុនការវាយលុកពីអយុធ្យា។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាអង្គរដួលរលំដោយសារសង្គ្រាមតែមួយមុខ! តាមពិតគឺជាការគួបផ្សំគ្នា៖ វិបត្តិធារាសាស្ត្រ-អាកាសធាតុ, ការថយចុះធនធានសេដ្ឋកិច្ច, ជម្លោះផ្ទៃក្នុង និងសង្គ្រាមអយុធ្យា។

## ៥. តម្លៃបច្ចុប្បន្ន (Modern Relevance)
ទស្សនវិជ្ជា «ទុក្ខរាស្ត្រជាទុក្ខស្តេច» និងប្រព័ន្ធសុខាភិបាល-ហេដ្ឋារចនាសម្ព័ន្ធសាធារណៈរបស់ជ័យវរ្ម័នទី ៧ នៅតែជាគំរូមេដឹកនាំគិតគូរពីប្រជាពលរដ្ឋ។`,
    body_en: `## Jayavarman VII & Decline of Angkor
Jayavarman VII liberated Angkor after 1177, constructed Angkor Thom/Bayon, 102 hospitals, and 121 rest houses; overextension, hydraulic climate shocks, and Ayutthaya wars led to 1431 abandonment.`,
  },
  {
    id: "les-g8-hist-u2-exam",
    grade: 8,
    sort_order: 9,
    title_km: "ប្រឡងឆមាសជំពូក ២ (ក) ៖ ចក្រភពអង្គរ",
    title_en: "Unit 2 Exam: Golden Age of Angkor",
    summary_km: "វិញ្ញាសាប្រៀបធៀបស្នាព្រះហស្ដជ័យវរ្ម័នទី ២ (៨០២) សូរ្យវរ្ម័នទី ២ (អង្គរវត្ត) ជ័យវរ្ម័នទី ៧ (បាយ័ន) និងឱនភាពអង្គរ",
    summary_en: "Unit 2 exam comparing Jayavarman II (802), Suryavarman II (Angkor Wat), Jayavarman VII (Bayon/hospitals), and 1431 decline factors",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-u2-exam" },
    body_km: `## ១. តារាងប្រៀបធៀបព្រះមហាក្សត្រអង្គរទាំង ៣
1. **ជ័យវរ្ម័នទី ២ (៨០២)៖** ភ្នំគូលែន, ពិធីទេវរាជ, ឯករាជ្យពីជ្វា, ចាប់ផ្តើមចក្រភពអង្គរ។
2. **សូរ្យវរ្ម័នទី ២ (១១១៣–១១៥០)៖** អង្គរវត្ត (ព្រហ្មញ្ញ-ព្រះវិស្ណុ, បែរលិច, កំពូល ៥ ភ្នំព្រះសុមេរុ)។
3. **ជ័យវរ្ម័នទី ៧ (១១៨១–១២១៨)៖** ឈ្នះចម្ប៉ា, អង្គរធំ/បាយ័ន (មហាយាន), មន្ទីរពេទ្យ ១០២, ធម្មសាលា ១២១។`,
    body_en: `## Unit 2 Exam
Comprehensive check on the three pinnacle Angkorian reigns and multi-causal 1431 decline.`,
  },
  {
    id: "les-g8-hist-08",
    grade: 8,
    sort_order: 10,
    title_km: "សម័យចតុមុខ (សតវត្សទី ១៥) ៖ ព្រះបាទពញាយ៉ាត",
    title_en: "Chaktomuk Era (15th Century): King Ponhea Yat",
    summary_km: "ការផ្លាស់រាជធានីពីអង្គរទៅទួលបាសាន និងចតុមុខភ្នំពេញ (១៤៣១–១៤៣៤) យុទ្ធសាស្ត្រទន្លេបួនមុខ និងវត្តភ្នំ",
    summary_en: "Post-1431 retreat from Angkor to Basan and Chaktomuk (Phnom Penh, 1434), Ponhea Yat's river-confluence trade & defense strategy",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់មូលហេតុយុទ្ធសាស្ត្រដែល **ព្រះបាទពញាយ៉ាត** សម្រេចចិត្តផ្លាស់រាជធានីពីអង្គរចុះមកទិសអាគ្នេយ៍។
- វិភាគអត្ថប្រយោជន៍ភូមិសាស្ត្រ-ពាណិជ្ជកម្មនៃ **ទីក្រុងចតុមុខ (ភ្នំពេញ)**។

## ២. ទ្រឹស្តីស្នូល (Core Historical Analysis)
1. **ការដកថយពីអង្គរ (១៤៣១)៖** បន្ទាប់ពីអយុធ្យាវាយលុកក្រុងអង្គរជាច្រើនលើក (រួមទាំងឆ្នាំ ១៤៣១) អង្គរស្ថិតនៅជិតព្រំដែនសត្រូវពេក ហើយប្រព័ន្ធធារាសាស្ត្រចាស់ខូចខាត។
2. **ដំណាក់កាលផ្លាស់រាជធានីរបស់ព្រះបាទពញាយ៉ាត៖**
   - **ទួលបាសាន (ស្រីសន្ធរ ខេត្តកំពង់ចាម ១៤៣១)៖** លិចទឹកជំនន់ខ្លាំងនៅរដូវវស្សា ⇒ គង់នៅបានត្រឹម ១–២ ឆ្នាំ។
   - **ចតុមុខ / ក្រុងភ្នំពេញ (១៤៣៤)៖** ចំណុចប្រសព្វនៃ **ទន្លេ ៤ មុខ** (មេគង្គលើ មេគង្គក្រោម ទន្លេសាប ទន្លេបាសាក់)!
3. **គុណសម្បត្តិយុទ្ធសាស្ត្រចតុមុខ៖**
   - ឆ្ងាយពីច្រកឈ្លានពានខាងលិច (សៀម), ការពារធម្មជាតិដោយទន្លេ។
   - ក្លាយជា **កំពង់ផែពាណិជ្ជកម្មសមុទ្រ-ទន្លេ** តភ្ជាប់សំពៅចិន ជប៉ុន ម៉ាឡេ និងអឺរ៉ុប។
   - ព្រះបាទពញាយ៉ាតកសាងវត្តភ្នំដូនពេញធំឡើងវិញ និងលើកព្រះពុទ្ធសាសនា **ថេរវាទ** ជាសាសនារបស់រដ្ឋ។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ពាក្យ «ចតុមុខ» មានន័យថា **មុខទាំង ៤** សំដៅលើប្រសព្វទន្លេ ៤ ខ្សែនៅមុខព្រះបរមរាជវាំងភ្នំពេញ។
- **មធ្យម៖** ស្ថាបត្យកម្មសម័យចតុមុខប្តូរពីថ្មភក់យក្សមក **វត្តអារាមឈើ-ឥដ្ឋ** ប្រកបដោយភាពស្និទ្ធនឹងសហគមន៍ភូមិស្រុក។
- **ខ្ពស់៖** ការផ្លាស់ពីអង្គរ (កសិកម្មទំនាបក្នុងដីគោក) មកចតុមុខ (ពាណិជ្ជកម្មសមុទ្រ-ទន្លេ) ឆ្លុះបញ្ចាំងការប្រែប្រួលសេដ្ឋកិច្ចតំបន់អាស៊ីអាគ្នេយ៍សតវត្សទី ១៥ ("Age of Commerce")។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាភ្នំពេញក្លាយជារាជធានីតែម្តងមិនដែលផ្លាស់ទៀត! តាមពិតរាជធានីបានប្តូរទៅលង្វែក និងឧដុង្គ មុនពេលព្រះបាទនរោត្តមផ្លាស់មកភ្នំពេញវិញជាអចិន្ត្រៃយ៍នៅឆ្នាំ **១៨៦៦**!

## ៥. តម្លៃបច្ចុប្បន្ន (Modern Relevance)
ជ្រោយចតុមុខនៅតែជាបេះដូងនយោបាយ សេដ្ឋកិច្ច និងវប្បធម៌នៃរាជធានីភ្នំពេញសព្វថ្ងៃ។`,
    body_en: `## Chaktomuk Era (15th Century)
King Ponhea Yat shifted the capital from vulnerable Angkor to Basan briefly and finally to Chaktomuk (Phnom Penh, c.1434), leveraging the 4-river trade junction.`,
  },
  {
    id: "les-g8-hist-09",
    grade: 8,
    sort_order: 11,
    title_km: "សម័យលង្វែក (សតវត្សទី ១៦) ៖ ព្រះបាទអង្គចន្ទទី ១",
    title_en: "Longvek Era (16th Century): Ang Chan I & Sovereignty",
    summary_km: "រាជធានីបន្ទាយលង្វែក ព្រះបាទអង្គចន្ទទី ១ ពាណិជ្ជកម្មអន្តរជាតិ (អេស្ប៉ាញ ព័រទុយហ្គាល់ ជប៉ុន) និងការបែកបន្ទាយលង្វែក ១៥៩៤",
    summary_en: "Reign of King Ang Chan I (1516–1566), fortified Longvek citadel, flourishing European-Asian commerce, Preah Ko & Preah Keo legend, and 1594 fall",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-09" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់សមិទ្ធផលនៃយុគស្តារជាតិក្នុងរជ្ជកាល **ព្រះបាទអង្គចន្ទទី ១** នៅក្រុងបន្ទាយលង្វែក។
- វិភាគទំនាក់ទំនងអន្តរជាតិ និងមូលហេតុនៃការបែកបន្ទាយលង្វែកនៅឆ្នាំ **១៥៩៤**។

## ២. ទ្រឹស្តីស្នូល (Core Historical Analysis)
1. **ការសាងសង់បន្ទាយលង្វែក (១៥២៨–១៥៣០)៖** ព្រះបាទអង្គចន្ទទី ១ តាំងរាជធានីនៅ **លង្វែក** (ខេត្តកំពង់ឆ្នាំងសព្វថ្ងៃ) ហ៊ុមព័ទ្ធដោយគូទឹក ជញ្ជាំងដី និងរបង **ឫស្សីក្រាស់ ២ គ.ម.** ពិបាកវាយលុក។
2. **យុគមាសក្រោយអង្គរ៖**
   - កម្ពុជាវាយរំដោះខេត្តខាងលិចមកវិញ និងឈ្នះទ័ពសៀមច្រើនលើក។
   - ក្លាយជាមជ្ឈមណ្ឌលសិក្សាព្រះត្រៃបិដក និងពាណិជ្ជកម្មជាមួយព័រទុយហ្គាល់ អេស្ប៉ាញ ចិន ជប៉ុន ម៉ាឡេ។
3. **ការបែកបន្ទាយលង្វែក (១៥៩៤)៖** ស្តេចសៀមណារេស្វរ (Naresuan) ឡោមព័ទ្ធវាយបែកបន្ទាយលង្វែកដោយសារជម្លោះផ្ទៃក្នុងនិងល្បិចដកបំផ្លាញរបងឫស្សី (រឿងនិទាន **ព្រះគោ ព្រះកែវ** និងប្រាក់ដួងឆ្លុះបញ្ចាំងការបាត់បង់គម្ពីរសាស្ត្រាខ្មែរ)។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ព្រះបាទអង្គចន្ទទី ១ ជាស្តេចខ្មែរដ៏អង់អាចដែលស្តារកិត្យានុភាពកម្ពុជាក្រោយសម័យអង្គរ។
- **មធ្យម៖** ទីតាំងលង្វែកស្ថិតលើទួលខ្ពស់ក្បែរទន្លេសាប មានអំណោយផលទាំងការពារទាហាននិងចរាចរណ៍ទូក។
- **ខ្ពស់៖** សៀមយកគម្ពីរសាស្ត្រាអ្នកប្រាជ្ញខ្មែរទៅអយុធ្យាធ្វើឱ្យកម្ពុជាបាត់បង់មូលធនបញ្ញាច្រើន ដូចរំលេចក្នុងទំនៀមនិទាន **ព្រះគោព្រះកែវ**។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថារបងឫស្សីបែកតែដោយសារកាក់ប្រាក់ពិតមែន! រឿងបាញ់ប្រាក់ដួងចូលគុម្ពឫស្សីជារឿងប្រៀបធៀបព្រមានប្រជាពលរដ្ឋខ្មែរអំពី **លោភៈបុគ្គលធ្វើឱ្យជាតិបាត់បង់ការពារ** (ប្រយ័ត្នការលួងលោមបំបែកបំបាក់)។

## ៥. តម្លៃបច្ចុប្បន្ន (Modern Relevance)
មេរៀនសម័យលង្វែករំលឹកពីសាមគ្គីភាពជាតិ និងការអភិរក្សគម្ពីរសាស្ត្រាចំណេះដឹងជាតិ។`,
    body_en: `## Longvek Era (16th Century)
Under King Ang Chan I, Longvek became a thriving Buddhist and maritime trade citadel before internal strife and siege caused its 1594 fall.`,
  },
  {
    id: "les-g8-hist-10",
    grade: 8,
    sort_order: 12,
    title_km: "សម័យឧដុង្គ (១៦១៨–១៨៦៣) ៖ ការរក្សាអធិបតេយ្យភាព",
    title_en: "Oudong Era (1618–1863): Sovereignty & Diplomacy",
    summary_km: "រាជធានីឧដុង្គមានជ័យ ព្រះបាទជ័យជេដ្ឋាទី ២ ព្រះបាទអង្គឌួង (កំណែទម្រង់-ប្រាក់ថ្មី) និងសន្ធិសញ្ញាអាណាព្យាបាលបារាំង ១៨៦៣",
    summary_en: "Capital Oudong Meanchey (1618), dual geopolitical pressure from Siam & Vietnam, King Ang Duong's national reforms, and the 1863 French Protectorate",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-10" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពណ៌នាបញ្ហាភូមិសាស្ត្រនយោបាយរបស់កម្ពុជាក្នុង **សម័យឧដុង្គ (១៦១៨–១៨៦៣)**។
- វាយតម្លៃកំណែទម្រង់ជាតិរបស់ **ព្រះបាទអង្គឌួង** និងបរិបទឈានដល់សន្ធិសញ្ញាឆ្នាំ **១៨៦៣**។

## ២. ទ្រឹស្តីស្នូល (Core Historical Analysis)
1. **ទីតាំងឧដុង្គមានជ័យ (១៦១៨)៖** ព្រះបាទជ័យជេដ្ឋាទី ២ តាំងរាជធានីនៅ **ឧដុង្គ** (ព្រំប្រទល់កំពង់ស្ពឺ-កណ្តាល) មានភ្នំឧដុង្គជាខ្នងពឹង។
2. **វិបត្តិពីរទិស (សតវត្សទី ១៧–១៩)៖** កម្ពុជាប្រឈមការប្រជែងឥទ្ធិពលរវាងប្រទេសជិតខាងទាំងសងខាង (សៀមខាងលិច និងយួនខាងកើត) ធ្វើឱ្យរាជបល្ល័ង្កខ្វះស្ថិរភាព។
3. **ព្រះបាទអង្គឌួង (១៨៤៨–១៨៦០) — ស្តេចកំណែទម្រង់និងអក្សរសាស្ត្រ៖**
   - បោះពុម្ពរូបិយវត្ថុប្រាក់ **ហង្ស** ថ្មី, សង់ផ្លូវជាតិកំពត-ឧដុង្គដំបូង, និពន្ធរឿងអក្សរសិល្ប៍ល្បីៗ (*ច្បាប់ស្រី*, *កាកី*)។
   - បើកការទូតរកមហាអំណាចបារាំង ដើម្បីរក្សាតុល្យភាពការពារប្រទេសពីការលេបត្របាក់។
4. **ថ្ងៃទី ១១ សីហា ១៨៦៣៖** ព្រះបាទ **នរោត្តម** ចុះ **សន្ធិសញ្ញាអាណាព្យាបាលបារាំង** នៅឧដុង្គ (ក្រោយមកផ្លាស់រាជធានីមកភ្នំពេញឆ្នាំ ១៨៦៦)។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ភ្នំឧដុង្គមានព្រះស្តូបតម្កល់ព្រះបរមអដ្ឋិព្រះមហាក្សត្រខ្មែរជាច្រើនអង្គ។
- **មធ្យម៖** ព្រះបាទអង្គឌួងសង់ផ្លូវឧដុង្គ–កំពតដើម្បីបើកកំពង់ផែសមុទ្រឯករាជ្យ មិនចាំបាច់ពឹងតែមាត់ទន្លេមេគង្គក្រោម។
- **ខ្ពស់៖** ទោះសន្ធិសញ្ញា ១៨៦៣ បាត់បង់ឯករាជ្យពេញលេញក្រោមបារាំង ៩០ ឆ្នាំក៏ដោយ តែវាបានទប់ស្កាត់ការបំបែកទឹកដីកម្ពុជាជាចំណែករវាងប្រទេសជិតខាង និងក្រោយមកបារាំងទាមទារខេត្តភាគពាយ័ព្យ (បាត់ដំបង សៀមរាប សិរីសោភ័ណ ១៩០៧) មកវិញ។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំអ្នកចុះសន្ធិសញ្ញា ១៨៦៣៖ ព្រះបាទ **អង្គឌួង** ជាអ្នកផ្តួចផ្តើមសំបុត្រទាក់ទងបារាំង, ប៉ុន្តែព្រះរាជបុត្រព្រះអង្គគឺព្រះបាទ **នរោត្តម** ជាអ្នកចុះហត្ថលេខាឆ្នាំ ១៨៦៣!

## ៥. តម្លៃប្រវត្តិសាស្ត្រ (Historical Significance)
សម័យឧដុង្គបង្ហាញពីការតស៊ូការពារអត្តសញ្ញាណជាតិ វប្បធម៌អក្សរសាស្ត្រ និងកិច្ចការទូតក្នុងកាលៈទេសៈដ៏តានតឹង។`,
    body_en: `## Oudong Era (1618–1863)
Established in 1618, Oudong endured dual regional rivalries until King Ang Duong's 1848–1860 reforms and King Norodom's August 11, 1863 French Protectorate treaty.`,
  },
  {
    id: "les-g8-hist-u3-exam",
    grade: 8,
    sort_order: 13,
    title_km: "ប្រឡងឆមាសជំពូក ២ (ខ) ៖ សម័យក្រោយអង្គរ",
    title_en: "Unit 3 Exam: Chaktomuk, Longvek & Oudong",
    summary_km: "វិញ្ញាសាលំដាប់រាជធានីក្រោយអង្គរ ព្រះបាទពញាយ៉ាត ១៤៣៤ អង្គចន្ទទី ១ ១៥៩៤ និងសម័យឧដុង្គ ១៨៦៣",
    summary_en: "Unit 3 exam reviewing Cambodia's post-Angkor capitals (Chaktomuk, Longvek, Oudong), trade revival, and 1863 treaty transition",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-u3-exam" },
    body_km: `## ១. ខ្សែបន្ទាត់រាជធានីខ្មែរក្រោយអង្គរ
**អង្គរ (ដល់ ១៤៣១)** → ទួលបាសាន → **ចតុមុខ (១៤៣៤)** → **លង្វែក (១៥២៨–១៥៩៤)** → **ឧដុង្គ (១៦១៨–១៨៦៦)** → **ភ្នំពេញ (១៨៦៦–បច្ចុប្បន្ន)**!`,
    body_en: `## Unit 3 Exam
Chronology and statecraft from Ponhea Yat's Chaktomuk move through Longvek and Oudong to 1863.`,
  },
  {
    id: "les-g8-hist-11",
    grade: 8,
    sort_order: 14,
    title_km: "ប្រវត្តិសាស្ត្រតំបន់ ៖ រដ្ឋចម្ប៉ា និងរដ្ឋដាយវៀត",
    title_en: "Regional History: Champa & Dai Viet Kingdoms",
    summary_km: "អរិយធម៌សមុទ្រចម្ប៉ា (ស.វ. ទី ២–១៨, មីសឺន ពោធិនគរ) និងឯករាជ្យ-អភិវឌ្ឍន៍រដ្ឋដាយវៀត (រាជវង្សលី–ត្រាន់ ស.វ. ទី ១១–១៣)",
    summary_en: "Maritime kingdom of Champa (2nd–18th c., My Son & Po Nagar) and Dai Viet's Ly-Tran dynasties resisting northern invasions (11th–13th c.)",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-11" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់ប្រវត្តិ វប្បធម៌ និងសេដ្ឋកិច្ចសមុទ្រនៃ **នគរចម្ប៉ា** និង **រដ្ឋដាយវៀត** (ស.វ. ទី ១១–១៣)។
- វិភាគទំនាក់ទំនងសេដ្ឋកិច្ច សាសនា និងសង្គ្រាមនៅដីគោកអាស៊ីអាគ្នេយ៍។

## ២. ទ្រឹស្តីស្នូល (Core Historical Analysis)
1. **រដ្ឋចម្ប៉ា (Champa, ស.វ. ទី ២–១៨, ភាគកណ្តាលវៀតណាមបច្ចុប្បន្ន)៖**
   - ប្រជាជនចាមនិយាយអម្បូរអូស្ត្រូណេស៊ី, ពូកែនាវាចរណ៍សមុទ្រនិងពាណិជ្ជកម្មគ្រឿងក្រអូបឈើខ្លឹម។
   - កសាងប្រាសាទឥដ្ឋល្បីៗដូច **មីសឺន (My Son)** និង **ពោធិនគរ (Po Nagar)** តាមគំរូព្រហ្មញ្ញ-សិវៈ (ដំបូង) មុនប្តូរមកឥស្លាមសាសនាក្រោយស.វ. ទី ១៥។
   - បាត់បង់ទឹកដីបន្តិចម្តងៗដោយការរុញច្រានចុះត្បូង (Nam Tien) រហូតដល់ដើមសតវត្សទី ១៩។
2. **រដ្ឋដាយវៀត (Dai Viet, ស.វ. ទី ១១–១៣)៖**
   - ក្រោយរំដោះពីចិន ដាយវៀតរីកចម្រើនក្រោម **រាជវង្សលី (Ly, ១០០៩–១២២៥)** (បង្កើតរាជធានីថាំងឡុង/ហាណូយ និងសាកលវិទ្យាល័យ Văn Miếu ១០៧០) និង **រាជវង្សត្រាន់ (Tran, ១២២៥–១៤០០)**។
   - **ស្នាដៃយោធាត្រាន់៖** ឧត្តមសេនីយ៍ **Tran Hung Dao** ដឹកនាំទ័ពវាយបំបាក់ **កងទ័ពម៉ុងហ្គោល-យួន (Mongol Kublai Khan)** ឈ្លានពានទាំង ៣ លើក!

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** អរិយធម៌ចម្ប៉ានិងខ្មែររួមទទួលឥទ្ធិពល **ឥណ្ឌា (ព្រហ្មញ្ញ-ពុទ្ធ)**, ឯដាយវៀតទទួលឥទ្ធិពល **ចិន (ខុងជឺ-មហាយាន)**។
- **មធ្យម៖** ជនជាតិចាមខ្លះក្រោយពេលចម្ប៉ាបាត់បង់នគរ បានផ្លាស់មករស់នៅជ្រកកោនប្រកបដោយសុខដុមរមនាក្នុងប្រទេសកម្ពុជាសម័យកណ្តាល។
- **ខ្ពស់៖** សម្របសម្រួលយុទ្ធសាស្ត្រទន្លេបាច់ដាំង (Bach Dang ១២៨៨) ដោយដាំបង្គោលឈើស្រួចក្រោមទឹកនាចជួយ Tran Hung Dao ឈ្នះនាវាចម្បាំងម៉ុងហ្គោល។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំថាប្រជាជនចម្ប៉ានិងដាយវៀតមានប្រភពវប្បធម៌ដូចគ្នា! ចម្ប៉ាជាសហព័ន្ធនគរសមុទ្រអូស្ត្រូណេស៊ី-វប្បធម៌ឥណ្ឌា, ឯដាយវៀតមានមូលដ្ឋានវាលទំនាបទន្លេក្រហម-វប្បធម៌ខុងជឺ។

## ៥. តម្លៃប្រវត្តិសាស្ត្រ (Historical Significance)
បង្ហាញពីភាពចម្រុះនៃអរិយធម៌ "ឥណ្ឌូ-អាស៊ីបូព៌ា" ជួបគ្នានៅអាស៊ីអាគ្នេយ៍ដីគោក។`,
    body_en: `## Champa & Dai Viet
Maritime Hindu-Austronesian Champa (My Son, Po Nagar) thrived along central coastal Vietnam, while Confucian-influenced Dai Viet under Ly-Tran repelled Mongol invasions.`,
  },
  {
    id: "les-g8-hist-12",
    grade: 8,
    sort_order: 15,
    title_km: "ប្រវត្តិសាស្ត្រតំបន់ ៖ រដ្ឋអយុធ្យា និងរដ្ឋឡានសាង",
    title_en: "Regional History: Ayutthaya & Lan Xang Kingdoms",
    summary_km: "រដ្ឋអយុធ្យា (១៣៥១–១៧៦៧, ពាណិជ្ជកម្មទន្លេចៅប្រាយ៉ា) និងរដ្ឋឡានសាង («ដំរីមួយលាន» ព្រះបាទហ្វាង៉ុម ១៣៥៣)",
    summary_en: "Ayutthaya Kingdom (1351–1767) on the Chao Phraya basin, and Lan Xang ('Million Elephants') founded in 1353 by Fa Ngum with Angkor support",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-12" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់ការកកើត ការរីកចម្រើន និងការដួលរលំនៃ **រដ្ឋអយុធ្យា (១៣៥១–១៧៦៧)**។
- វិភាគការបង្កើត **រដ្ឋឡានសាង (១៣៥៣)** និងទំនាក់ទំនងវប្បធម៌ជាមួយអង្គរ។

## ២. ទ្រឹស្តីស្នូល (Core Historical Analysis)
1. **រដ្ឋអយុធ្យា (Ayutthaya, ១៣៥១–១៧៦៧)៖**
   - បង្កើតនៅឆ្នាំ **១៣៥១** ដោយព្រះបាទអ៊ូថង (Ramathibodi I) លើកោះទន្លេចៅប្រាយ៉ា រួមបញ្ចូលសុខោទ័យ។
   - ក្លាយជាមហាអំណាចពាណិជ្ជកម្មអាស៊ីដ៏ធំនៅស.វ. ទី ១៦–១៧ (ទាក់ទងចិន ជប៉ុន បារាំង ហូឡង់ ព័រទុយហ្គាល់)។
   - ដួលរលំនៅឆ្នាំ **១៧៦៧** ក្រោយកងទ័ពភូមា (រាជវង្ស Konbaung) ឡោមព័ទ្ធដុតបំផ្លាញរាជធានី (មុនព្រះចៅតាក់ស៊ីនស្ដារឡើងវិញនៅធនបុរី-បាងកក)។
2. **រដ្ឋឡានសាង (Lan Xang = នគរដំរីមួយលាន, ១៣៥៣–១៧០៧)៖**
   - បង្កើតនៅឆ្នាំ **១៣៥៣** ដោយព្រះបាទ **ហ្វាង៉ុម (Fa Ngum)** ដែលធំធាត់និងទទួលការគាំទ្រទ័ពពីព្រះរាជា **អង្គរ** និងបាននាំព្រះពុទ្ធសាសនាថេរវាទ (**ព្រះពុទ្ធបដិមាព្រះបាង**) ទៅរាជធានីលួងប្រាបាង!
   - រុងរឿងក្នុងស.វ. ទី ១៧ (ព្រះបាទសុរិយាវង្សា) មុនបែកជា ៣ នគរ (លួងប្រាបាង វៀងច័ន្ទ ចំប៉ាសាក់) ក្នុងឆ្នាំ ១៧០៧។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ពាក្យ **ឡានសាង (Lan Xang)** មានន័យថា **«ដំរីមួយលាន»** តំណាងកម្លាំងទ័ពនិងកិត្យានុភាព។
- **មធ្យម៖** ព្រះបាទហ្វាង៉ុមរៀបអភិសេកជាមួយព្រះនាងកែវកេងយ៉ាបុត្រីខ្មែរនៅអង្គរ រួចនាំគម្ពីរព្រះពុទ្ធសាសនាថេរវាទទៅដល់ទឹកដីឡាវ។
- **ខ្ពស់៖** សតវត្សទី ១៤ ឃើញការរះឡើងស្ទើរដំណាលគ្នានៃរដ្ឋតៃ-ឡាវ (អយុធ្យា ១៣៥១ និងឡានសាង ១៣៥៣) ខណៈអង្គរចាប់ផ្តើមប្រែប្រួលតុល្យភាពអំណាច។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថារដ្ឋសៀមដំបូងគឺអយុធ្យា! សុខោទ័យ (១២៣៨) កើតមុនអយុធ្យា (១៣៥១) ជាង ១០០ ឆ្នាំ ហើយក្រោយមកត្រូវរួមបញ្ចូលក្នុងអាណាចក្រអយុធ្យា។

## ៥. តម្លៃបច្ចុប្បន្ន (Modern Relevance)
ពន្យល់ពីឫសគល់វប្បធម៌រួម (ព្រះពុទ្ធសាសនាថេរវាទ អក្សរ-សិល្បៈ និងភូមិសាស្ត្រទន្លេមេគង្គ) របស់ប្រទេសអាស៊ានដីគោក។`,
    body_en: `## Ayutthaya & Lan Xang
Ayutthaya (1351–1767) thrived as a cosmopolitan river port until 1767 Burmese conquest; Lan Xang (1353–1707), founded by Angkor-backed Fa Ngum, established Theravada roots in Laos.`,
  },
  {
    id: "les-g8-hist-13",
    grade: 8,
    sort_order: 16,
    title_km: "ប្រវត្តិសាស្ត្រតំបន់ ៖ ពិភពម៉ាឡេ (ស្រីវិជ័យ ម៉ាចាប៉ាហ៊ីត និងម៉ាឡាកា)",
    title_en: "Regional History: Srivijaya, Majapahit & Malacca",
    summary_km: "ចក្រភពនាវាចរណ៍ស្រីវិជ័យ (ស.វ. ទី ៧–១៣) ម៉ាចាប៉ាហ៊ីតនៅជ្វា (១២៩៣–១៥២៧) ច្រកសមុទ្រម៉ាឡាកា និងការចូលនៃឥស្លាមសាសនា",
    summary_en: "Maritime thalassocracies Srivijaya (Palembang, Sumatra), Majapahit (East Java), Malacca Sultanate (1400–1511), and Strait of Malacca trade",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-13" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់ឥទ្ធិពលពាណិជ្ជកម្មសមុទ្ររបស់ **ស្រីវិជ័យ**, **ម៉ាចាប៉ាហ៊ីត** និង **ម៉ាឡាកា** ក្នុងពិភពប្រជុំកោះម៉ាឡេ។
- វិភាគតួនាទីយុទ្ធសាស្ត្រនៃ **ច្រកសមុទ្រម៉ាឡាកា (Strait of Malacca)** ជាស្ពានពាណិជ្ជកម្មឥណ្ឌា–ចិន។

## ២. ទ្រឹស្តីស្នូល (Core Historical Analysis)
1. **ចក្រភពស្រីវិជ័យ (Srivijaya, ស.វ. ទី ៧–១៣, ស៊ូម៉ាត្រា)៖**
   - រដ្ឋសមុទ្រ (Thalassocracy) គ្រប់គ្រងច្រកម៉ាឡាកា និងស៊ុនដា, ជាមជ្ឈមណ្ឌលសិក្សាព្រះពុទ្ធសាសនាដ៏ល្បី (អ្នកដំណើរចិន Yi Jing សតវត្សទី ៧ សរសើរ)។
2. **ចក្រភពម៉ាចាប៉ាហ៊ីត (Majapahit, ១២៩៣–១៥២៧, ជ្វាខាងកើត)៖**
   - រដ្ឋសមុទ្រនិងកសិកម្មចុងក្រោយនៃវប្បធម៌ហិណ្ឌូ-ពុទ្ធដ៏ធំនៅឥណ្ឌូណេស៊ី ក្រោមឥទ្ធិពលនាយករដ្ឋមន្ត្រី **Gajah Mada**។
3. **ស៊ុលតង់ម៉ាឡាកា (Malacca, ១៤០០–១៥១១)៖**
   - បង្កើតដោយព្រះអង្គម្ចាស់ **Parameswara**, ក្លាយជាកំពង់ផែសំខាន់បំផុតតភ្ជាប់ពាណិជ្ជករចិន ឥណ្ឌា អារ៉ាប់ ខ្មែរ។
   - ការផ្លាស់ប្តូរសាសនា៖ ឈ្មួញអារ៉ាប់-ឥណ្ឌានាំ **សាសនាឥស្លាម** មកផ្សព្វផ្សាយដោយសន្តិវិធីតាមឆ្នេរម៉ាឡាកា-ប្រជុំកោះម៉ាឡេ មុនព័រទុយហ្គាល់វាយដណ្តើមម៉ាឡាកានៅឆ្នាំ **១៥១១**។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ច្រកសមុទ្រម៉ាឡាកាចង្អៀត តភ្ជាប់មហាសមុទ្រឥណ្ឌានិងសមុទ្រចិនខាងត្បូង ជាផ្លូវសំពៅខ្លីនិងសុវត្ថិភាពបំផុត។
- **មធ្យម៖** មុនឆ្នាំ ១៥១១ ម៉ាឡាកាជាកំពង់ផែពហុវប្បធម៌ដែលពាណិជ្ជករនិយាយភាសារួម **ម៉ាឡេ (Lingua Franca)**!
- **ខ្ពស់៖** ការដួលរលំម៉ាឡាកាដល់ព័រទុយហ្គាល់ (១៥១១) បញ្ចប់សម័យពាណិជ្ជកម្មសេរីអាស៊ី-អារ៉ាប់ និងបើកទ្វារឱ្យអឺរ៉ុបប្រជែងអាណានិគមនៅអាស៊ីអាគ្នេយ៍។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាឥស្លាមចូលម៉ាឡេ-ឥណ្ឌូណេស៊ីដោយសង្គ្រាមធំ! ផ្ទុយទៅវិញ វារីកសាយភាយចម្បងតាមរយៈ **ពាណិជ្ជកម្មសន្តិភាព គ្រូសាសនា និងការរៀបអភិសេក** ក្នុងកំពង់ផែម៉ាឡាកា។

## ៥. តម្លៃបច្ចុប្បន្ន (Modern Relevance)
ច្រកសមុទ្រម៉ាឡាកានៅតែជាផ្លូវសមុទ្រដ៏មមាញឹកបំផុតមួយក្នុងពិភពលោកសម្រាប់សេដ្ឋកិច្ចអាស៊ាន-ចិន-ឥណ្ឌា។`,
    body_en: `## The Malay Maritime World
Straddling the Strait of Malacca, Buddhist Srivijaya, Hindu-Buddhist Majapahit, and Islamic Malacca linked Indian Ocean and China Sea commerce until 1511 Portuguese conquest.`,
  },
  {
    id: "les-g8-hist-13-p1",
    grade: 8,
    sort_order: 17,
    title_km: "លំហាត់អនុវត្ត ៖ កាលប្បវត្តិ និងការប្រៀបធៀបពិភពលោក–កម្ពុជា–តំបន់",
    title_en: "Practice Drills: Comparative Chronology & Sources",
    summary_km: "តម្រៀបកាលប្បវត្តិឆ្នាំសំខាន់ៗ (៨០២, ១១១៣, ១១៨១, ១៣៥១, ១៤៣១, ១៤៩២, ១៥៩៤, ១៦៨៩, ១៧៧៦, ១៧៨៩, ១៨៦៣)",
    summary_en: "Timeline correlation linking Angkor, post-Angkor Cambodia, Southeast Asian kingdoms, and Western revolutions",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-13-p1" },
    body_km: `## ១. គោលបំណងលំហាត់ (Objectives)
ហ្វឹកហាត់ជំនាញប្រវត្តិវិទូ៖ ផ្គូផ្គងព្រឹត្តិការណ៍ **សមកាលគ្នា (Synchronicity)** រវាងកម្ពុជា តំបន់ និងពិភពលោក!

## ២. បន្ទាត់ពេលវេលាសំខាន់ (Master Timeline)
- **៨០២ គ.ស.៖** ជ័យវរ្ម័នទី ២ — ទេវរាជភ្នំគូលែន (កកើតអង្គរ)។
- **១១១៣–១១៥០៖** សូរ្យវរ្ម័នទី ២ — អង្គរវត្ត។
- **១១៨១–១២១៨៖** ជ័យវរ្ម័នទី ៧ — បាយ័ន, មន្ទីរពេទ្យ ១០២។
- **១៣៥១ / ១៣៥៣៖** កំណើតរដ្ឋអយុធ្យា និងឡានសាង។
- **១៤៣១–១៤៣៤៖** ចាកចោលអង្គរ → ពញាយ៉ាតមកចតុមុខភ្នំពេញ។
- **១៤៩២–១៥២២៖** Columbus (១៤៩២) & Da Gama (១៤៩៨) & ម៉ាឡាកាបែក (១៥១១) & Magellan។
- **១៥៩៤ / ១៦១៨៖** បែកបន្ទាយលង្វែក / តាំងរាជធានីឧដុង្គ។
- **១៦៨៩ / ១៧៧៦ / ១៧៨៩៖** Bill of Rights អង់គ្លេស → ឯករាជ្យអាមេរិក → បដិវត្តន៍បារាំង។
- **១១ សីហា ១៨៦៣៖** សន្ធិសញ្ញាអាណាព្យាបាលបារាំង។

## ៣. លំហាត់គំរូ
- **មូលដ្ឋាន៖** ឆ្នាំ Columbus ដល់អាមេរិក (១៤៩២) កម្ពុជាស្ថិតក្នុង **សម័យចតុមុខ**!
- **មធ្យម៖** ឆ្នាំម៉ុងហ្គោលឈ្លានពានដាយវៀត និងជប៉ុន (ចុងស.វ. ទី ១៣) ខ្មែរទទួលស្វាគមន៍បេសកជនចិន **ជីវ តាក្វាន់ (១២៩៦–១២៩៧)**!
- **ខ្ពស់៖** សិលាចារឹកស្តុកកក់ធំ (ប្រភពបឋម) vs សៀវភៅប្រវត្តិសាស្ត្រសម័យថ្មី (ប្រភពទុតិយភូមិ)។

## ៤. គន្លឹះប្រឡង
ចាំគោលឆ្នាំប្រាំបួនស្នូល (**802, 1113, 1181, 1431, 1594, 1689, 1776, 1789, 1863**) ជួយដោះស្រាយសំណួរកាលប្បវត្តិបានគ្រប់ប្រភេទ!`,
    body_en: `## Comparative Chronology Practice
Master synchronizing Cambodian dynasties with regional kingdoms and global revolutions using primary vs secondary historical sources.`,
  },
  {
    id: "les-g8-hist-u4-exam",
    grade: 8,
    sort_order: 18,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ ប្រវត្តិវិទ្យាទូទៅ",
    title_en: "Grade 8 History Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ១–៣ ៖ ពិភពលោក (សក្តិភូមិ បដិវត្តន៍) កម្ពុជា (អង្គរ ចតុមុខ លង្វែក ឧដុង្គ) និងតំបន់អាស៊ីអាគ្នេយ៍",
    summary_en: "Grade 8 History capstone synthesizing European feudalism & revolutions, Angkor through Oudong Cambodia, and regional SE Asian kingdoms",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-u4-exam" },
    body_km: `## ១. ផែនទីរំលឹកប្រវត្តិវិទ្យាថ្នាក់ទី ៨ (MoEYS ទាំង ៣ ជំពូក)
1. **ប្រវត្តិសាស្ត្រពិភពលោក៖** សក្តិភូមិ (Fief/Serfs), ផ្លូវសមុទ្រ Da Gama/Columbus/Magellan, បដិវត្តន៍ ១៦៨៩–១៧៧៦–១៧៨៩។
2. **ប្រវត្តិសាស្ត្រកម្ពុជា៖** អង្គរ (៨០២ ជ័យវរ្ម័នទី ២, អង្គរវត្ត, ជ័យវរ្ម័នទី ៧ បាយ័ន ១០២ មន្ទីរពេទ្យ) → ក្រោយអង្គរ (ចតុមុខ ១៤៣៤, លង្វែក ១៥៩៤, ឧដុង្គ ១៦១៨–១៨៦៣)។
3. **ប្រវត្តិសាស្ត្រតំបន់៖** ចម្ប៉ា (សមុទ្រឥណ្ឌា), ដាយវៀត (លី–ត្រាន់ ឈ្នះម៉ុងហ្គោល), អយុធ្យា (១៣៥១–១៧៦៧), ឡានសាង (ហ្វាង៉ុម ១៣៥៣), ពិភពម៉ាឡេ (ស្រីវិជ័យ ម៉ាចាប៉ាហ៊ីត ម៉ាឡាកា)។`,
    body_en: `## Grade 8 History Final Exam
Full MoEYS Grade 8 synthesis preparing students for Grade 9 Modern Cambodian & Contemporary World History.`,
  },

  // ============================================================================
  // GRADE 8 GEOGRAPHY EXPANSIONS, PRACTICE & EXAMS (14 blocks -> total 16)
  // ============================================================================
  {
    id: "les-g8-geo-03",
    grade: 8,
    sort_order: 3,
    title_km: "តំបន់ភូមិសាស្ត្រទាំង ៤ និងច្រករបៀងសេដ្ឋកិច្ចកម្ពុជា",
    title_en: "Cambodia's Four Zones & ASEAN Economic Corridors",
    summary_km: "វាលទំនាបកណ្តាល តំបន់ទន្លេសាប ខ្ពង់រាប-ភ្នំ និងតំបន់ឆ្នេរសមុទ្រ រួមទាំងកំពង់ផែនិងច្រកសេដ្ឋកិច្ចអាស៊ាន",
    summary_en: "Central Mekong plains, Tonle Sap basin, plateaus/mountains, 440 km coastal zone, Sihanoukville port, and ASEAN highways",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ចែកថ្នាក់សណ្ឋានដីកម្ពុជាទាំង ៤ តំបន់ធម្មជាតិ ($181\\,035\\text{ km}^2$) និងសក្តានុពលសេដ្ឋកិច្ចនីមួយៗ។
- ភ្ជាប់ **ផ្លូវល្បឿនលឿន កំពង់ផែសមុទ្រទឹកជ្រៅ និងច្រករបៀងសេដ្ឋកិច្ចអាស៊ាន**។

## ២. ទ្រឹស្តីស្នូល (Core Geographic Analysis)
1. **តំបន់ធម្មជាតិ ៤ របស់កម្ពុជា៖**
   - **១. តំបន់វាលទំនាបកណ្តាល & មេគង្គ៖** ដីល្បាប់មានជីជាតិបំផុត ប្រជាជនកកកុញបំផុត សម្រាប់ស្រូវ ឧស្សាហកម្ម និងភ្នំពេញ។
   - **២. តំបន់បឹងទន្លេសាប៖** បឹងទឹកសាបធំបំផុតនៅអាស៊ីអាគ្នេយ៍ (រីកដល់ ~13,000–16,000 km² រដូវវស្សា) ជង្រុកត្រីនិងទេសចរណ៍អង្គរ។
   - **៣. តំបន់ខ្ពង់រាប និងភ្នំ៖** ភាគឦសាន (ដីក្រហមបាហ្សាល់ដាំកៅស៊ូ-ស្វាយចន្ទី-កាហ្វេ-រ៉ែ) និងជួរភ្នំក្រវាញ (**ភ្នំឱរ៉ាល់ ១,៨១៣ ម៉ែត្រ** ខ្ពស់បំផុត)។
   - **៤. តំបន់ឆ្នេរសមុទ្រ (ប្រមាណ ៤៤០ គ.ម.)៖** កំពត កែប ព្រះសីហនុ កោះកុង — កំពង់ផែទឹកជ្រៅព្រះសីហនុ, អំបិល-ម្រេចកំពត និងព្រៃកោងកាង។
2. **ច្រកតភ្ជាប់អាស៊ាន៖** ផ្លូវល្បឿនលឿនភ្នំពេញ–ព្រះសីហនុ (បើក ២០២២) និងច្រករបៀងសេដ្ឋកិច្ចភាគខាងត្បូង (បាងកក–ភ្នំពេញ–ហូជីមិញ)។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ភ្នំខ្ពស់បំផុតនៅកម្ពុជាគឺ **ភ្នំឱរ៉ាល់ ($1\\,813\\text{ m}$)** ស្ថិតក្នុងជួរភ្នំក្រវាញ (ព្រំប្រទល់កំពង់ស្ពឺ–ពោធិ៍សាត់–កំពង់ឆ្នាំង)។
- **មធ្យម៖** កំពង់ផែស្វយ័តក្រុងព្រះសីហនុជាច្រកនាំចេញសម្លៀកបំពាក់និងអង្ករធំជាងគេតាមសមុទ្រ។
- **ខ្ពស់៖** ការវិនិយោគផ្លូវគមនាគមន៍និងតំបន់សេដ្ឋកិច្ចពិសេស (SEZ) កាត់បន្ថយថ្លៃដឹកជញ្ជូនជំរុញឧស្សាហកម្មកែច្នៃ។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំកម្ពស់ភ្នំឱរ៉ាល់ ($1\\,813\\text{ m}$) ជាមួយភ្នំបូកគោ ($1\\,075\\text{ m}$) ឬគូលែន ($\\sim 487\\text{ m}$)!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
យល់ដឹងពីអត្ថប្រយោជន៍នៃភូមិសាស្ត្រកម្ពុជាជួយរៀបចំផែនការទេសចរណ៍ធម្មជាតិ កសិ-ឧស្សាហកម្ម និងដឹកជញ្ជូនប្រចាំតំបន់។`,
    body_en: `## Four Zones & Corridors
Combines central plains, Tonle Sap basin, highlands (Mt. Aural 1,813 m), and 440 km coastline integrated via ASEAN transport corridors.`,
  },
  {
    id: "les-g8-geo-u1-exam",
    grade: 8,
    sort_order: 4,
    title_km: "ប្រឡងឆមាសជំពូក ១ (ក) ៖ ភូមិសាស្ត្រកម្ពុជា",
    title_en: "Unit 1 Exam: Cambodian Climate & Agro-Geography",
    summary_km: "វិញ្ញាសាមូសុងនិរតី-ឦសាន ស្រូវវស្សា-ប្រាំង ភ្នំឱរ៉ាល់ កោះកុង-កំពង់ស្ពឺ និងច្រកសេដ្ឋកិច្ចកម្ពុជា",
    summary_en: "Unit 1 exam testing monsoon rainfall differences, paddy systems, physiographic zones, and port connectivity",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-u1-exam" },
    body_km: `## ១. ខ្លឹមសារត្រៀមប្រឡងជំពូកទី ១ (ក)
- **មូសុង៖** និរតី (ឧសភា–តុលា, សើម 75–85% ភ្លៀង); ឦសាន (វិច្ឆិកា–មេសា, ស្ងួត)។
- **ស្រូវ៖** វស្សា (~80% ផ្ទៃដី, ផ្ការំដួល) vs ប្រាំង (ធារាសាស្ត្រ, ~90 ថ្ងៃ, ទិន្នផលខ្ពស់)។
- **៤ តំបន់៖** វាលទំនាបកណ្តាល, ទន្លេសាប, ខ្ពង់រាប-ភ្នំ (ឱរ៉ាល់ 1,813 m), ឆ្នេរ (~440 km)។`,
    body_en: `## Unit 1 Exam
Assesses Cambodian monsoon regimes, rice seasons, rain shadow patterns, and transport nodes.`,
  },
  {
    id: "les-g8-geo-04",
    grade: 8,
    sort_order: 5,
    title_km: "អាស៊ីអាគ្នេយ៍ដីគោក ៖ ប្រទេសឡាវ និងប្រទេសថៃ",
    title_en: "Mainland SE Asia: Laos & Thailand",
    summary_km: "ឡាវ («ប្រទេសគ្មានឆ្នេរសមុទ្រ Landlocked» ថាមពលវារីអគ្គិសនី) និងថៃ (អាងទន្លេចៅប្រាយ៉ា ឧស្សាហកម្ម-ទេសចរណ៍)",
    summary_en: "Landlocked Laos (Mekong hydropower & 'Land-Linked' rail corridors) vs Thailand (Chao Phraya plains, Bangkok manufacturing & tourism)",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- វិភាគលក្ខណៈភូមិសាស្ត្រនិងសេដ្ឋកិច្ចនៃ **ប្រទេសឡាវ** (គ្មានច្រកសមុទ្រ) និង **ប្រទេសថៃ** (មានទាំងឈូងសមុទ្រនិងមហាសមុទ្រឥណ្ឌា)។
- ប្រៀបធៀបយុទ្ធសាស្ត្រអភិវឌ្ឍន៍ធនធានទន្លេរបស់ប្រទេសទាំងពីរ។

## ២. ទ្រឹស្តីស្នូល (Core Geographic Analysis)
1. **ប្រទេសឡាវ (Lao PDR — វៀងច័ន្ទ)៖**
   - ផ្ទៃដី $236\\,800\\text{ km}^2$ ភាគច្រើនជាភ្នំនិងខ្ពង់រាប (ភ្នំប៊ីអា $2\\,819\\text{ m}$)។ ជាប្រទេស **តែមួយគត់នៅអាស៊ីអាគ្នេយ៍ដែលគ្មានឆ្នេរសមុទ្រ (Landlocked)**!
   - ប្រើប្រាស់ជម្រាលភ្នំ-ទន្លេមេគង្គផលិត **វារីអគ្គិសនី («Battery of ASEAN»)** លក់ទៅថៃ-វៀតណាម និងពង្រីកផ្លូវដែកប្រែខ្លួនពី *Landlocked → Land-Linked*។
2. **ប្រទេសថៃ (Thailand — បាងកក)៖**
   - ផ្ទៃដី $513\\,120\\text{ km}^2$, បេះដូងសេដ្ឋកិច្ចនៅវាលទំនាប **ទន្លេចៅប្រាយ៉ា (Chao Phraya)** ជង្រុកស្រូវនាំចេញធំលើលោក។
   - ក្លាយជាមជ្ឈមណ្ឌល **ឧស្សាហកម្មរថយន្ត-អេឡិចត្រូនិក** (Eastern Economic Corridor) កសិ-ចំណីអាហារ និងទេសចរណ៍ឈានមុខនៅអាស៊ាន។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** រដ្ឋធានីឡាវ = **វៀងច័ន្ទ** (ជាប់ទន្លេមេគង្គ); រដ្ឋធានីថៃ = **បាងកក** (ជាប់ទន្លេចៅប្រាយ៉ា)។
- **មធ្យម៖** ព្រោះគ្មានកំពង់ផែសមុទ្រផ្ទាល់ ឡាវត្រូវពឹងច្រកផ្លូវគោកឆ្លងកាត់ថៃ វៀតណាម ឬកម្ពុជា-ចិន ដើម្បីនាំទំនិញទៅសមុទ្រ។
- **ខ្ពស់៖** កសាងទំនប់វារីអគ្គិសនីច្រើនលើមេគង្គមេនៅឡាវត្រូវថ្លឹងថ្លែងយ៉ាងប្រយ័ត្នជាមួយផលប៉ះពាល់ទឹកនិងត្រីចំណាកស្រុកនៅកម្ពុជានិងវៀតណាមក្រោម។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាឡាវស្ងួតគ្មានទន្លេព្រោះគ្មានសមុទ្រ! ទន្លេមេគង្គហូរកាត់ប្រទេសឡាវជាង $1\\,800\\text{ km}$ ជំរុញកសិកម្មនិងថាមពល!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ច្រកព្រំដែនត្រពាំងក្រៀល (ស្ទឹងត្រែង–ឡាវ) និងប៉ោយប៉ែត/អូរស្មាច់ (ជាប់ថៃ) ជំរុញទេសចរណ៍និងពាណិជ្ជកម្មឆ្លងដែន។`,
    body_en: `## Laos & Thailand Geography
Landlocked Laos levers Mekong relief as Southeast Asia's hydro 'battery' and rail connector, while Thailand pairs Chao Phraya rice output with regional auto/electronics manufacturing.`,
  },
  {
    id: "les-g8-geo-05",
    grade: 8,
    sort_order: 6,
    title_km: "អាស៊ីអាគ្នេយ៍ដីគោក ៖ វៀតណាម និងមីយ៉ាន់ម៉ា",
    title_en: "Mainland SE Asia: Vietnam & Myanmar",
    summary_km: "វៀតណាម (រាងអក្សរ S ដីសណ្តទន្លេក្រហម-មេគង្គ កាហ្វេ-អេឡិចត្រូនិក) និងមីយ៉ាន់ម៉ា (ទន្លេឥរ៉ាវតី រ៉ែត្បូង-ឧស្ម័ន)",
    summary_en: "S-shaped Vietnam (Red & Mekong deltas, 3,260 km coast, coffee & tech exports) and Myanmar (Irrawaddy valley, natural gas & jade)",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់សណ្ឋានដីអក្សរ S និងដីសណ្តទន្លេធំទាំង ២ របស់ **វៀតណាម**។
- វិភាគទន្លេ **ឥរ៉ាវតី (Irrawaddy)** និងធនធានធម្មជាតិនៃ **មីយ៉ាន់ម៉ា**។

## ២. ទ្រឹស្តីស្នូល (Core Geographic Analysis)
1. **ប្រទេសវៀតណាម (Vietnam — ហាណូយ, $331\\,210\\text{ km}^2$)៖**
   - រូបរាងវែងអក្សរ **S** ឆ្នេរសមុទ្រប្រវែង $> 3\\,260\\text{ km}$, ភ្នំប្រាំមួយភាគរយ (ជួរទ្រួងសឺន, កំពូល Fansipan $3\\,143\\text{ m}$)។
   - ជង្រុកស្រូវ ២ ធំៗ៖ **ដីសណ្តទន្លេក្រហម** (ខាងជើង) និង **ដីសណ្តទន្លេមេគង្គ** (ខាងត្បូង)។
   - សេដ្ឋកិច្ចរីកលឿន៖ នាំចេញអង្ករ កាហ្វេ Robusta ជលផល កាត់ដេរ និងគ្រឿងអេឡិចត្រូនិក។
2. **ប្រទេសមីយ៉ាន់ម៉ា (Myanmar — ណៃពិដោ, $676\\,578\\text{ km}^2$)៖**
   - ប្រទេស **ធំជាងគេនៅអាស៊ីអាគ្នេយ៍ដីគោក** មានទន្លេមេ **ឥរ៉ាវតី (Irrawaddy)** ហូរពីជើងទៅត្បូង។
   - សម្បូរឈើម៉ៃសាក់ (Teak), ត្បូងថ្មកែវ (Jade & Rubies), និងឧស្ម័នធម្មជាតិ ប៉ុន្តែជួបបញ្ហាភូមិសាស្ត្រនយោបាយផ្ទៃក្នុង។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ទីក្រុងធំសេដ្ឋកិច្ចវៀតណាមគឺ **ហូជីមិញ** (ព្រៃនគរ), រីឯរដ្ឋធានីនយោបាយគឺ **ហាណូយ**; នៅមីយ៉ាន់ម៉ា ទីក្រុងសេដ្ឋកិច្ចចាស់គឺ **យ៉ាំងហ្គូន**, រដ្ឋធានីបច្ចុប្បន្នគឺ **ណៃពិដោ (Naypyidaw)**។
- **មធ្យម៖** ដីសណ្តទន្លេមេគង្គទាបខ្លាំង ($< 2\\text{ m}$ លើនីវ៉ូទឹកសមុទ្រ) កំពុងប្រឈមនឹងការកើនទឹកសមុទ្រនិងការជ្រាបទឹកប្រៃ។
- **ខ្ពស់៖** វៀតណាមខាងជើង (ហាណូយ) មាន ៤ រដូវស្រាល-រងារដូចអាស៊ីបូព៌ា ចំណែកខាងត្បូងមាន ២ រដូវមូសុងដូចកម្ពុជា។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំ **យ៉ាំងហ្គូន (Yangon)** ជារដ្ឋធានីផ្លូវការមីយ៉ាន់ម៉ាសព្វថ្ងៃ! ណៃពិដោ (Naypyidaw) គឺជារដ្ឋធានីតាំងពីឆ្នាំ ២០០៦!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ទន្លេមេគង្គភ្ជាប់ប្រទេស ៤ (ឡាវ ថៃ កម្ពុជា វៀតណាម) ក្នុងអាងទឹករួមតែមួយ។`,
    body_en: `## Vietnam & Myanmar Geography
S-shaped Vietnam spans temperate-northern Red River delta to tropical Mekong delta manufacturing hubs; Myanmar is mainland SEA's largest state anchored on the Irrawaddy.`,
  },
  {
    id: "les-g8-geo-05-p1",
    grade: 8,
    sort_order: 7,
    title_km: "លំហាត់អនុវត្ត ៖ គណៈកម្មការទន្លេមេគង្គ (MRC) និងតំបន់ដីគោក",
    title_en: "Practice Drills: Mekong Basin & Mainland Economics",
    summary_km: "វិភាគប្រវែងទន្លេមេគង្គ ៤,៣៥០–៤,៩០៩ គ.ម., គណៈកម្មការទន្លេមេគង្គ MRC (CLVT) និងប្រៀបធៀបសមាជិកដីគោក",
    summary_en: "Analyzing Mekong basin sharing under MRC (Cambodia, Laos, Thailand, Vietnam) and comparing mainland geographic strengths",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-05-p1" },
    body_km: `## ១. គោលបំណងលំហាត់ (Objectives)
ប្រើប្រាស់ទិន្នន័យភូមិសាស្ត្រប្រៀបធៀបប្រទេស ៥ នៅអាស៊ីអាគ្នេយ៍ដីគោក និងតួនាទីនៃ **គណៈកម្មការទន្លេមេគង្គ (MRC)**។

## ២. ទិន្នន័យគោលស្នូល
- **ទន្លេមេគង្គ (ប្រវែង $\\sim 4\\,350\\text{–}4\\,909\\text{ km}$)៖** ប្រភពពីខ្ពង់រាបទីបេ (ចិន) → មីយ៉ាន់ម៉ា → ឡាវ → ថៃ → កម្ពុជា → វៀតណាម។
- **សមាជិក MRC (១៩៩៥)៖** **កម្ពុជា, ឡាវ, ថៃ, វៀតណាម** (ចិននិងមីយ៉ាន់ម៉ាជាដៃគូសន្ទនាខាងលើ)។

## ៣. លំហាត់គំរូ
- **មូលដ្ឋាន៖** ប្រទេសធំជាងគេដីគោក = **មីយ៉ាន់ម៉ា**; ប្រទេសតែមួយគ្មានឆ្នេរសមុទ្រ = **ឡាវ**!
- **មធ្យម៖** កសាងទំនប់វារីអគ្គិសនីលើដងទន្លេមេនៅខ្សែទឹកលើប៉ះពាល់ដីល្បាប់និងការធ្វើដំណើរត្រីពងកូននៅកម្ពុជា (ខ្សែទឹកកណ្តាល-ក្រោម)។
- **ខ្ពស់៖** ជួរភ្នំហិម៉ាឡៃ-ទីបេផ្តល់ទឹករលាយរដូវក្តៅផ្សំមូសុងរដូវវស្សាធានាទឹកមេគង្គពេញមួយឆ្នាំ។

## ៤. គន្លឹះប្រឡង
ចងចាំ៖ CLMV = Cambodia, Laos, Myanmar, Vietnam; MRC = CLVT (បូកថៃ, គ្មានមីយ៉ាន់ម៉ាជាសមាជិកពេញ)!`,
    body_en: `## Mekong & Mainland Drills
Compare CLMVT geographical attributes and evaluate upstream-downstream river governance under MRC.`,
  },
  {
    id: "les-g8-geo-u2-exam",
    grade: 8,
    sort_order: 8,
    title_km: "ប្រឡងឆមាសជំពូក ១ (ខ) ៖ អាស៊ីអាគ្នេយ៍ដីគោក",
    title_en: "Unit 2 Exam: Mainland Southeast Asia",
    summary_km: "វិញ្ញាសាប្រៀបធៀបកម្ពុជា ឡាវ ថៃ វៀតណាម មីយ៉ាន់ម៉ា ទន្លេមេ និងធនធានសេដ្ឋកិច្ចតំបន់ដីគោក",
    summary_en: "Unit 2 exam testing mainland ASEAN capitals, river basins (Mekong, Chao Phraya, Red, Irrawaddy), and trade corridors",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-u2-exam" },
    body_km: `## ១. តារាងប្រៀបធៀបប្រទេស ៥ ដីគោក
1. **កម្ពុជា (ភ្នំពេញ)៖** មេគង្គ-ទន្លេសាប, ស្រូវផ្ការំដួល-កាត់ដេរ-ទេសចរណ៍អង្គរ។
2. **ឡាវ (វៀងច័ន្ទ)៖** គ្មានសមុទ្រ, វារីអគ្គិសនី Battery of ASEAN, ផ្លូវដែកតភ្ជាប់។
3. **ថៃ (បាងកក)៖** ទន្លេចៅប្រាយ៉ា, ឧស្សាហកម្មរថយន្ត-ម្ហូបអាហារ-ទេសចរណ៍។
4. **វៀតណាម (ហាណូយ)៖** អក្សរ S, ដីសណ្តទន្លេក្រហម-មេគង្គ, កាហ្វេ-អេឡិចត្រូនិក។
5. **មីយ៉ាន់ម៉ា (ណៃពិដោ)៖** ធំជាងគេដីគោក, ទន្លេឥរ៉ាវតី, រ៉ែ-ឧស្ម័ន-ឈើ។`,
    body_en: `## Unit 2 Exam
Master review of Mainland Southeast Asian capitals, rivers, terrain, and cooperative hydrology.`,
  },
  {
    id: "les-g8-geo-06",
    grade: 8,
    sort_order: 9,
    title_km: "អាស៊ីអាគ្នេយ៍ដីកោះ ៖ ឥណ្ឌូណេស៊ី និងហ្វីលីពីន",
    title_en: "Maritime SE Asia: Indonesia & Philippines",
    summary_km: "ប្រជុំកោះធំបំផុតលើលោក ឥណ្ឌូណេស៊ី (១៧,០០០+ កោះ ប្រជាជនច្រើនបំផុតអាស៊ាន ភ្នំភ្លើង Ring of Fire) និងហ្វីលីពីន (៧,៦០០+ កោះ ព្យុះទីហ្វុង)",
    summary_en: "Archipelagic giants Indonesia (17,000+ islands, ASEAN's largest area/population, Ring of Fire soil) & Philippines (7,600+ islands, typhoon belt)",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពណ៌នាលក្ខណៈ **រដ្ឋប្រជុំកោះ (Archipelago)** នៃឥណ្ឌូណេស៊ី និងហ្វីលីពីន។
- វិភាគទាំង **ហានិភ័យ** និង **ផលប្រយោជន៍ (ដីភ្នំភ្លើងមានជីវជាតិ)** នៃទីតាំងលើខ្សែក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក។

## ២. ទ្រឹស្តីស្នូល (Core Geographic Analysis)
1. **ប្រទេសឥណ្ឌូណេស៊ី (Indonesia — ចាកាតា/Nusantara)៖**
   - រដ្ឋប្រជុំកោះ **ធំបំផុតលើពិភពលោក** (> 17,000 កោះ: ស៊ូម៉ាត្រា ជ្វា កាលីម៉ាន់តាន់ ស៊ូឡាវ៉េស៊ី ប៉ាពួ) និងមាន **ផ្ទៃដី-ប្រជាជនធំបំផុតក្នុងអាស៊ាន** (> 275 លាននាក់!)។
   - កោះ **ជ្វា** មានប្រជាជនកកកុញបំផុតព្រោះដីផេះភ្នំភ្លើងមានជីជាតិខ្លាំង។ នាំមុខពិភពលោកខាងប្រេងដូង កៅស៊ូ រ៉ែនីកែល (ថ្មអាគុយ EV!) និងឧស្ម័ន។
2. **ប្រទេសហ្វីលីពីន (Philippines — ម៉ានីល)៖**
   - ផ្សំពីកោះជាង $7\\,600$ (កោះធំៗ៖ Luzon, Visayas, Mindanao)។
   - ស្ថិតក្នុងផ្លូវឆ្លងកាត់ **ព្យុះទីហ្វុងប៉ាស៊ីហ្វិក (~២០ លើក/ឆ្នាំ)** និងភ្នំភ្លើង-រញ្ជួយដី។
   - សេដ្ឋកិច្ចពឹងលើកសិកម្មកោះ (ចេក ដូង អំពៅ), អេឡិចត្រូនិក, និងសេវាកម្ម BPO-ប្រាក់ផ្ញើពីពលករក្រៅប្រទេស។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ប្រជុំកោះធំជាងគេក្នុងពិភពលោក = **ឥណ្ឌូណេស៊ី** (ប្រជុំកោះទាំងពីរនិយាយភាសាអូស្ត្រូណេស៊ី)។
- **មធ្យម៖** ទីក្រុងចាកាតាស្រុតដីជារៀងរាល់ឆ្នាំដោយសារការបូមទឹកក្រោមដីនិងកើនទឹកសមុទ្រ ទើបឥណ្ឌូណេស៊ីកំពុងសាងសង់រដ្ឋធានីថ្មី **Nusantara** លើកោះបរនេអូ!
- **ខ្ពស់៖** ថ្វីបើភ្នំភ្លើងនាំគ្រោះថ្នាក់ (ដូចភ្នំ Pinatubo, Krakatoa, Merapi) តែផេះភ្នំភ្លើងបង្កើតដីសម្បូររ៉ែទ្រទ្រង់ប្រជាជនជ្វារាប់រយលាននាក់!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាហ្វីលីពីនមានអាកាសធាតុស្ងួត! វាស្ថិតនៅតំបន់សមុទ្រត្រូពិចមានភ្លៀងនិងព្យុះទីហ្វុងខ្លាំងបំផុតមួយក្នុងលោក។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
យល់ដឹងពីហានិភ័យបរិស្ថានកោះ-ទីក្រុងឆ្នេរជួយឱ្យសិស្សត្រៀមបង្ការគ្រោះធម្មជាតិនិងប្រើប្រាស់ទឹកក្រោមដីដោយប្រុងប្រយ័ត្ន។`,
    body_en: `## Indonesia & Philippines Geography
Indonesia leads ASEAN in population, area, and volcanic Java fertility while shifting its capital toward Nusantara; typhoon-belt Philippines spans 7,600+ Pacific islands.`,
  },
  {
    id: "les-g8-geo-07",
    grade: 8,
    sort_order: 10,
    title_km: "ម៉ាឡេស៊ី សិង្ហបុរី ប៊្រុយណេ ទីម័រខាងកើត និងសហគមន៍អាស៊ាន",
    title_en: "Malaysia, Singapore, Brunei, Timor-Leste & ASEAN",
    summary_km: "ម៉ាឡេស៊ី (ដីគោក+បរនេអូ) សិង្ហបុរី (កោះ-ទីក្រុងសេដ្ឋកិច្ចជឿនលឿន) ប៊្រុយណេ (ប្រេងកាត) ទីម័រខាងកើត និងចក្ខុវិស័យអាស៊ាន",
    summary_en: "Split-geography Malaysia, global entrepot Singapore, oil-rich Brunei, young island Timor-Leste, and ASEAN regional integration",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែកលក្ខណៈពិសេសសេដ្ឋកិច្ចនិងភូមិសាស្ត្រនៃ **ម៉ាឡេស៊ី, សិង្ហបុរី, ប៊្រុយណេ និងទីម័រខាងកើត**។
- ពន្យល់តួនាទី **សហគមន៍អាស៊ាន (ASEAN)** ក្នុងការជំរុញសន្តិភាពនិងទីផ្សាររួម។

## ២. ទ្រឹស្តីស្នូល (Core Geographic Analysis)
1. **ម៉ាឡេស៊ី (Malaysia — កូឡាឡាំពួរ)៖** ចែកជា ២ ផ្នែកគឺឧបទ្វីបម៉ាឡេនិងភាគខាងជើងកោះបរនេអូ (Sabah/Sarawak)។ រីកចម្រើនខាងប្រេងដូង កៅស៊ូ អេឡិចត្រូនិក និងឥន្ធនៈ។
2. **សិង្ហបុរី (Singapore)៖** រដ្ឋកោះតូចបំផុតក្នុងអាស៊ាន ($\sim 734\\text{ km}^2$) គ្មានធនធានរ៉ែ-ទឹកច្រើនទេ តែប្រើ **ទីតាំងច្រកម៉ាឡាកា + ធនធានមនុស្ស-អប់រំខ្ពស់** ក្លាយជាមជ្ឈមណ្ឌលកំពង់ផែ ហិរញ្ញវត្ថុ និងបច្ចេកវិទ្យាជួរមុខលើលោក!
3. **ប៊្រុយណេ ដារូសាឡឹម (Brunei — បង់ដាសេរីបេហ្គាវ៉ាន់)៖** នគរតូចលើកោះបរនេអូ មានប្រាក់ចំណូលខ្ពស់ពី **ប្រេងកាត និងឧស្ម័នធម្មជាតិ**។
4. **ទីម័រខាងកើត (Timor-Leste — ឌីលី)៖** ប្រទេសក្មេងជាងគេនៅអាស៊ីអាគ្នេយ៍ (ឯករាជ្យពេញលេញ **២០០២**) លើកោះទីម័រ ពឹងផ្អែកប្រេងសមុទ្រនិងកាហ្វេ កំពុងធ្វើសមាហរណកម្មចូលអាស៊ាន។
5. **អាស៊ាន (ASEAN — បង្កើត ៨ សីហា ១៩៦៧, កម្ពុជាចូល ៣០ មេសា ១៩៩៩)៖** សរសរស្តម្ភ ៣ គឺ នយោបាយ-សន្តិសុខ, សេដ្ឋកិច្ច (AEC), និងសង្គម-វប្បធម៌។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** កម្ពុជាក្លាយជាសមាជិកទី ១០ នៃអាស៊ាននៅថ្ងៃ **៣០ មេសា ១៩៩៩**។
- **មធ្យម៖** មេរៀនសិង្ហបុរីបង្ហាញថា ធនធានមនុស្ស ការអប់រំវិទ្យាសាស្ត្រ និងអភិបាលកិច្ចល្អ អាចជំនះភាពខ្វះខាតធនធានធម្មជាតិបាន!
- **ខ្ពស់៖** សហគមន៍សេដ្ឋកិច្ចអាស៊ាន (AEC) កាត់បន្ថយពន្ធគយជួយឱ្យទំនិញកម្ពុជាអាចលក់ក្នុងទីផ្សារមនុស្សជិត ៦៨០ លាននាក់!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាសិង្ហបុរីធំដូចម៉ាឡេស៊ី ឬសម្បូររ៉ែ! សិង្ហបុរីតូចជាងខេត្តកំពតទៅទៀត ហើយថែមទាំងនាំចូលទឹកសាបនិងម្ហូបអាហារទៀតផង!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ភាសាអង់គ្លេស + ជំនាញឌីជីថលផ្តល់ឱកាសឱ្យយុវជនកម្ពុជាធ្វើការនិងសិក្សាទូទាំងអាស៊ាន។`,
    body_en: `## Malaysia, Singapore, Brunei, Timor-Leste & ASEAN
Split Malaysia, hub city-state Singapore, hydrocarbon-rich Brunei, young Timor-Leste (2002), and ASEAN (Cambodia joined April 30, 1999) anchor maritime Southeast Asia.`,
  },
  {
    id: "les-g8-geo-07-p1",
    grade: 8,
    sort_order: 11,
    title_km: "លំហាត់អនុវត្ត ៖ ផែនទីអាស៊ាន រដ្ឋធានី និងយុទ្ធសាស្ត្រសិង្ហបុរី",
    title_en: "Practice Drills: ASEAN Matrix & Island Geopolitics",
    summary_km: "លំហាត់ផ្គូផ្គងរដ្ឋធានី រូបិយប័ណ្ណ លក្ខណៈសេដ្ឋកិច្ច និងប្រៀបធៀបកោះធំ-តូចអាស៊ីអាគ្នេយ៍",
    summary_en: "Matching ASEAN capitals, contrasting Singapore human-capital growth vs resource-rich states, and Ring of Fire vs typhoon hazards",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-07-p1" },
    body_km: `## ១. គោលបំណងលំហាត់ (Objectives)
ហ្វឹកហាត់ផ្គូផ្គងអត្តសញ្ញាណភូមិសាស្ត្រប្រទេសអាស៊ានដីកោះ និងវាស់ស្ទង់លក្ខណៈអំណោយផល vs បញ្ហាប្រឈម។

## ២. តារាងរហ័សអាស៊ានដីកោះ
- **ឥណ្ឌូណេស៊ី៖** ចាកាតា/Nusantara | ប្រជាជនធំជាងគេ (>275M) | ភ្នំភ្លើង-ប្រេងដូង-នីកែល។
- **ហ្វីលីពីន៖** ម៉ានីល | កោះ 7,600+ | ព្យុះទីហ្វុង-BPO-អេឡិចត្រូនិក។
- **ម៉ាឡេស៊ី៖** កូឡាឡាំពួរ | ឧបទ្វីប+បរនេអូ | អេឡិចត្រូនិក-កៅស៊ូ-ប្រេងដូង។
- **សិង្ហបុរី៖** សិង្ហបុរី | កោះតូចបំផុត ($734\\text{ km}^2$) | កំពង់ផែ-ហិរញ្ញវត្ថុ-STEM។
- **ប៊្រុយណេ / ទីម័រខាងកើត៖** បង់ដាសេរីបេហ្គាវ៉ាន់ (ប្រេង-ឧស្ម័ន) / ឌីលី (ឯករាជ្យ ២០០២)។

## ៣. លំហាត់គំរូ
- **មូលដ្ឋាន៖** ថ្ងៃកម្ពុជាចូលជាសមាជិកអាស៊ាន = **៣០ មេសា ១៩៩៩**។
- **មធ្យម៖** ហេតុអ្វីកោះជ្វាដែលមានទំហំតូចជាងកោះស៊ូម៉ាត្រា តែមានមនុស្សរស់នៅ > 150 លាននាក់? ព្រោះ **ដីភ្នំភ្លើងមានជីវជាតិខ្ពស់បំផុត**!
- **ខ្ពស់៖** ជោគជ័យសិង្ហបុរីបង្ហាញថា Capital មនុស្ស (Human Capital) អាចមានតម្លៃលើសធនធានរ៉ែក្រោមដី។`,
    body_en: `## Maritime ASEAN Matrix Drills
Cross-reference capitals, Java volcanic fertility, Singapore port economics, and ASEAN accession chronology.`,
  },
  {
    id: "les-g8-geo-u3-exam",
    grade: 8,
    sort_order: 12,
    title_km: "ប្រឡងឆមាសជំពូក ១ (គ) ៖ អាស៊ីអាគ្នេយ៍ដីកោះ និងអាស៊ាន",
    title_en: "Unit 3 Exam: Maritime SE Asia & ASEAN",
    summary_km: "វិញ្ញាសាឥណ្ឌូណេស៊ី ហ្វីលីពីន ម៉ាឡេស៊ី សិង្ហបុរី ប៊្រុយណេ ទីម័រខាងកើត និងថ្ងៃកម្ពុជាចូលអាស៊ាន",
    summary_en: "Unit 3 exam reviewing island ASEAN nations, Strait of Malacca geopolitics, disaster belts, and ASEAN pillars",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-u3-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ១ (គ)
- **ធំបំផុត vs តូចបំផុតអាស៊ាន៖** ឥណ្ឌូណេស៊ី (ធំបំផុត-ប្រជាជនច្រើនបំផុត) vs សិង្ហបុរី (តូចបំផុត-GDP/មនុស្សខ្ពស់បំផុត)។
- **ហានិភ័យ៖** ឥណ្ឌូណេស៊ី/ហ្វីលីពីនលើខ្សែក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក + ហ្វីលីពីនរងព្យុះទីហ្វុងខ្លាំង។
- **អាស៊ាន៖** បង្កើត ៨ សីហា ១៩៦៧ (បាងកក); កម្ពុជាចូល ៣០ មេសា ១៩៩៩។`,
    body_en: `## Unit 3 Exam
Checks geographic contrasts across Maritime Southeast Asia and ASEAN institutional milestones.`,
  },
  {
    id: "les-g8-geo-08",
    grade: 8,
    sort_order: 13,
    title_km: "សូចនាករអភិវឌ្ឍន៍ ៖ GDP ក្នុងមនុស្សម្នាក់ និងសន្ទស្សន៍ HDI",
    title_en: "Development Indicators: GDP/Capita & HDI",
    summary_km: "ភាពខុសគ្នារវាងផលទុនក្នុងស្រុកសរុប GDP/Capita និងសន្ទស្សន៍អភិវឌ្ឍន៍មនុស្ស HDI (សុខភាព អប់រំ ចំណូល) និងវិស័យសេដ្ឋកិច្ច ៣",
    summary_en: "Distinguishing GDP per capita from the UN Human Development Index (life expectancy, schooling, GNI) and Primary/Secondary/Tertiary shifts",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនានិងបកស្រាយ **GDP ក្នុងមនុស្សម្នាក់ (GDP per capita)** ជាសូចនាករសេដ្ឋកិច្ច។
- ពន្យល់សមាសភាគទាំង **៣** នៃ **សន្ទស្សន៍អភិវឌ្ឍន៍មនុស្ស (HDI — Human Development Index)**។

## ២. ទ្រឹស្តីស្នូល (Core Geographic Analysis)
1. **ផលទុនក្នុងស្រុកសរុបក្នុងមនុស្សម្នាក់ (GDP per capita)៖**
   $$\\text{GDP per capita} = \\frac{\\text{GDP សរុប (ផលិតផល និងសេវាកម្មប្រចាំឆ្នាំ)}}{\\text{ចំនួនប្រជាជនសរុប}}$$
   *ចំណុចខ្វះខាត៖* លុយតែមួយមុខមិនបង្ហាញការបែងចែកយុត្តិធម៌ គុណភាពមន្ទីរពេទ្យ ឬអក្ខរកម្មទេ!
2. **សន្ទស្សន៍អភិវឌ្ឍន៍មនុស្ស (HDI, តម្លៃ $0 \\to 1$) របស់ UNDP៖** វាស់តាមសសរស្តម្ភ **៣**៖
   - **១. សុខភាព៖** អាយុសង្ឃឹមរស់ពីកំណើត (Life Expectancy)។
   - **២. ការអប់រំ៖** មធ្យមឆ្នាំសិក្សានិងអត្រាអក្ខរកម្ម។
   - **៣. កម្រិតជីវភាព៖** ចំណូល GNI ក្នុងមនុស្សម្នាក់ (PPP)។
3. **រចនាសម្ព័ន្ធវិស័យសេដ្ឋកិច្ច ៣៖**
   - ប្រទេសកំពុងអភិវឌ្ឍដំបូងពឹង **វិស័យទី ១ (កសិកម្ម-រ៉ែ)** ច្រើន → រួចផ្លាស់ទៅ **វិស័យទី ២ (ឧស្សាហកម្ម-រោងចក្រ)** → ប្រទេសអភិវឌ្ឍពឹង **វិស័យទី ៣ (សេវាកម្ម ហិរញ្ញវត្ថុ បច្ចេកវិទ្យា R&D)** $> 70\\%$!

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** $HDI \\ge 0.800$ ត្រូវចាត់ចូលក្រុម **អភិវឌ្ឍមនុស្សខ្ពស់បំផុត (Very High HDI)** ដូចសិង្ហបុរី ជប៉ុន អាល្លឺម៉ង់!
- **មធ្យម៖** ប្រទេស A មាន GDP ធំជាងប្រទេស B តែប្រជាជនច្រើនជាង ១០ ដង ⇒ GDP/មនុស្ស ប្រទេស A អាច **ទាបជាង** ប្រទេស B ឆ្ងាយ!
- **ខ្ពស់៖** ការវិនិយោគលើសាលារៀននិងសុខភាពកុមារបង្កើន **HDI** បានដោយផ្ទាល់ទោះចំណូលមធ្យមក៏ដោយ។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំ GDP សរុបធំជាប្រទេសអ្នកមាន! ឥណ្ឌាឬប្រេស៊ីលមាន GDP សរុបធំជាងសិង្ហបុរី តែបើចែកនឹងចំនួនប្រជាជន, **GDP/មនុស្ស** របស់សិង្ហបុរីខ្ពស់ជាងច្រើនដង!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
តាមដានតួលេខ HDI ជួយរដ្ឋាភិបាលផ្តោតថវិកាលើការអប់រំ STEM និងសុខាភិបាលជនបទ។`,
    body_en: `## GDP per Capita & HDI
GDP per capita divides national output by population, whereas UNDP's HDI integrates Life Expectancy, Education, and GNI (0 to 1) as economies transition toward Tertiary knowledge sectors.`,
  },
  {
    id: "les-g8-geo-09",
    grade: 8,
    sort_order: 14,
    title_km: "ប្រទេសកំពុងអភិវឌ្ឍ និងដំណើរអភិវឌ្ឍន៍របស់កម្ពុជា",
    title_en: "Developing Nations & Cambodia's Growth Strategy",
    summary_km: "លក្ខណៈប្រទេសកំពុងអភិវឌ្ឍ ពីរ៉ាមីតប្រជាជនវ័យក្មេង នគរូបនីយកម្ម និងចក្ខុវិស័យកម្ពុជាឆ្នាំ ២០៣០–២០៥០",
    summary_en: "Youth demographic pyramids, rapid urbanization challenges, primary-to-industrial transition, and Cambodia's 2030/2050 development vision",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-09" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់លក្ខណៈប្រជាសាស្ត្រនិងសេដ្ឋកិច្ចទូទៅនៃ **ប្រទេសកំពុងអភិវឌ្ឍ (Developing Countries)**។
- វិភាគឱកាស «ភាគលាភប្រជាសាស្ត្រ (Demographic Dividend)» និងបញ្ហាប្រឈមរបស់កម្ពុជា។

## ២. ទ្រឹស្តីស្នូល (Core Geographic Analysis)
1. **លក្ខណៈសម្គាល់ប្រទេសកំពុងអភិវឌ្ឍ៖**
   - **ពីរ៉ាមីតប្រជាជនរាងត្រីកោណបាតធំ៖** អត្រាកំណើតខ្ពស់, ប្រជាជន **វ័យក្មេងច្រើន** (នៅកម្ពុជា >60% អាយុក្រោម ៣៥ ឆ្នាំ!)។
   - កម្លាំងពលកម្មច្រើនផ្តោតលើកសិកម្មនិងរោងចក្រដំបូង (កាត់ដេរ-ស្បែកជើង), នាំចេញវត្ថុធាតុដើមឬផលិតផលពាក់កណ្តាលសម្រេច។
   - កំណើនទីក្រុងលឿន (Urbanization) ត្រូវការហេដ្ឋារចនាសម្ព័ន្ធផ្លូវថ្នល់ ទឹកស្អាត សាលារៀន និងអគ្គិសនីបន្ថែម។
2. **ដំណើរវិវត្តន៍កម្ពុជា៖**
   - សម្រេចឋានៈ **ប្រទេសចំណូលមធ្យមកម្រិតទាប (២០១៥)**; កំពុងឆ្ពោះទៅរក **ចំណូលមធ្យមកម្រិតខ្ពស់ (២០៣០)** និង **ចំណូលខ្ពស់ (២០៥០)** តាមយុទ្ធសាស្ត្របញ្ចកោណ (អភិវឌ្ឍមូលធនមនុស្ស ឌីជីថល និងបៃតង)។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ពីរ៉ាមីតប្រជាជនបាតទូលាយបង្ហាញពីចំនួនកុមារនិងយុវជនច្រើន ត្រូវការសាលារៀននិងការងារថ្មីៗរាល់ឆ្នាំ។
- **មធ្យម៖** ហេតុអ្វីកម្ពុជាលើកទឹកចិត្តការកែច្នៃកសិផល (ដូចវេចខ្ចប់ស្វាយចន្ទី កែច្នៃកៅស៊ូ អង្ករម៉ាកជាតិ) ជំនួសលក់វត្ថុធាតុដើមឆៅ? ព្រោះផ្តល់ **តម្លៃបន្ថែម (Value-Added)** និងការងារប្រាក់ខែខ្ពស់!
- **ខ្ពស់៖** «ភាគលាភប្រជាសាស្ត្រ (Demographic Dividend)» កើតឡើងតែពេលយុវជនទទួលបាន **ការអប់រំជំនាញ STEM + សុខភាពល្អ** ចូលទីផ្សារការងារផលិតភាពខ្ពស់ប៉ុណ្ណោះ!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាប្រទេសកំពុងអភិវឌ្ឍគ្មានការរីកចម្រើន! ប្រទេសដូចកម្ពុជា-វៀតណាមមានអត្រាកំណើន GDP លឿនបំផុតមួយក្នុងលោក ($5\\text{–}7\\%$/ឆ្នាំ) កាត់បន្ថយភាពក្រីក្របានយ៉ាងច្រើន។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ការខិតខំរៀនវិទ្យាសាស្ត្រ គណិតវិទ្យា អង់គ្លេស និងបច្ចេកវិទ្យារបស់សិស្សថ្នាក់ទី ៨ គឺជាគន្លឹះប្រែក្លាយកម្ពុជាដល់គោលដៅឆ្នាំ ២០៣០–២០៥០។`,
    body_en: `## Developing Nations & Cambodia's Trajectory
Wide-base youth pyramids create a potential demographic dividend if paired with STEM skills, value-added agro-processing, and green infrastructure for Cambodia's 2030/2050 targets.`,
  },
  {
    id: "les-g8-geo-10",
    grade: 8,
    sort_order: 15,
    title_km: "ប្រទេសអភិវឌ្ឍ (ជប៉ុន អាមេរិក អឺរ៉ុប) និងពាណិជ្ជកម្មសកល",
    title_en: "Developed Nations (Japan, USA, EU) & Global Trade",
    summary_km: "លក្ខណៈប្រទេសអភិវឌ្ឍ (បច្ចេកវិទ្យាខ្ពស់ វិស័យសេវាកម្ម >75% HDI > 0.9) និងបញ្ហាប្រឈមប្រជាជនវ័យចាស់នៅជប៉ុន-អឺរ៉ុប",
    summary_en: "High-income R&D economies (Japan, USA, EU), >75% tertiary service share, aging population pyramids, and fair North-South global trade",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-10" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- វិភាគលក្ខណៈសេដ្ឋកិច្ច បច្ចេកវិទ្យា និងសង្គមរបស់ **ប្រទេសអភិវឌ្ឍ (Developed Countries)**។
- កំណត់បញ្ហាប្រឈមថ្មីៗនៃប្រទេសអភិវឌ្ឍ (ប្រជាជនវ័យចាស់ និងបរិស្ថានកាបូន)។

## ២. ទ្រឹស្តីស្នូល (Core Geographic Analysis)
1. **លក្ខណៈប្រទេសអភិវឌ្ឍ (ឧ. ជប៉ុន, សហរដ្ឋអាមេរិក, អាល្លឺម៉ង់, បារាំង, សិង្ហបុរី)៖**
   - **GDP/មនុស្ស ខ្ពស់** ($> 30\\,000\\text{–}80\\,000\\$$+) និង **HDI > 0.88–0.95** (អាយុសង្ឃឹមរស់ $80\\text{–}85$ ឆ្នាំ)។
   - កសិកម្មប្រើកម្លាំងមនុស្សតិច ($< 2\\text{–}3\\%$) តែប្រើគ្រឿងយន្ត-ជីវបច្ចេកវិទ្យាទទួលផលខ្ពស់; **វិស័យទី ៣ (សេវាកម្ម ហិរញ្ញវត្ថុ AI វិទ្យាសាស្ត្រ) មាន $> 75\\%$**។
   - នាំចេញផលិតផលបច្ចេកវិទ្យាខ្ពស់ (បន្ទះឈីប យន្តហោះ ថ្នាំពេទ្យ រថយន្តអគ្គិសនី) និងកម្មសិទ្ធិបញ្ញា។
2. **បញ្ហាប្រឈមប្រជាសាស្ត្រនៅជប៉ុន-អឺរ៉ុប៖**
   - **ពីរ៉ាមីតប្រជាជនរាងស្គមបាត (Aging Population)៖** អត្រាកំណើតទាបខ្លាំង + មនុស្សចាស់អាយុ $> 65$ ឆ្នាំកើនលើស $25\\%$ (នៅជប៉ុន $\\approx 29\\%$) ⇒ ខ្វះកម្លាំងពលកម្មវ័យក្មេង និងចំណាយសោធននិវត្តន៍ខ្ពស់!

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ជប៉ុនគ្មានប្រេង-ដែកច្រើនទេ ប៉ុន្តែនាំចូលវត្ថុធាតុដើមហើយប្រើ **វិទ្យាសាស្ត្រ-វិន័យ-គុណភាព** ផលិតរថយន្ត-ម៉ាស៊ីនយន្តនាំចេញពេញពិភពលោក!
- **មធ្យម៖** នៅប្រទេសអភិវឌ្ឍ ពីរ៉ាមីតប្រជាជនមានបាតតូច-កំពូលធំ (ខុសពីប្រទេសកំពុងអភិវឌ្ឍដែលមានបាតធំ-កំពូលស្រួច)។
- **ខ្ពស់៖** សមាហរណកម្មសេដ្ឋកិច្ចដោយយុត្តិធម៌ (ផ្ទេរបច្ចេកវិទ្យាបៃតង និងពាណិជ្ជកម្មស្មើភាព) ជួយទាំងប្រទេសអភិវឌ្ឍនិងកំពុងអភិវឌ្ឍរីកចម្រើនជាមួយគ្នា។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាប្រទេសអភិវឌ្ឍមិនជួបវិបត្តិសង្គម-សេដ្ឋកិច្ច! បញ្ហាប្រជាជនចាស់ជរា តម្លៃរស់នៅខ្ពស់ និងការកាត់បន្ថយឧស្ម័នផ្ទះកញ្ចក់ជាបញ្ហាធំប្រចាំថ្ងៃ។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
កម្ពុជាសហការជាមួយប្រទេសអភិវឌ្ឍ (ដូចជប៉ុន JICA, កំពង់ផែព្រះសីហនុ, អឺរ៉ុប-អាមេរិក EBA/ទីផ្សារនាំចេញ) ទទួលបច្ចេកវិទ្យានិងការវិនិយោគ។`,
    body_en: `## Developed Nations & Global Trade
High-HDI R&D economies (>75% services, <3% mechanized farming labor) face rapid population aging (bottom-narrow pyramids) alongside clean-tech supply-chain partnerships.`,
  },
  {
    id: "les-g8-geo-u4-exam",
    grade: 8,
    sort_order: 16,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ ភូមិវិទ្យាទូទៅ",
    title_en: "Grade 8 Geography Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ១–២ ៖ មូសុង-ស្រូវកម្ពុជា ប្រទេសអាស៊ីអាគ្នេយ៍ទាំង ១១ អាស៊ាន GDP/HDI និងប្រទេសអភិវឌ្ឍ-កំពុងអភិវឌ្ឍ",
    summary_en: "Grade 8 Geography final exam integrating Cambodian agro-monsoons, mainland/maritime SE Asia, ASEAN, GDP/HDI metrics, and demographic transitions",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-u4-exam" },
    body_km: `## ១. ផែនទីរំលឹកភូមិវិទ្យាថ្នាក់ទី ៨ (MoEYS ទាំង ២ ជំពូក)
1. **កម្ពុជា៖** មូសុងនិរតី/ឦសាន, ស្រូវវស្សា (ផ្ការំដួល) vs ប្រាំង, ៤ តំបន់ (ឱរ៉ាល់ 1,813 m, ឆ្នេរ 440 km)។
2. **អាស៊ីអាគ្នេយ៍៖** ដីគោក ៥ (ឡាវ Landlocked, ថៃចៅប្រាយ៉ា, វៀតណាមដីសណ្ត ២, មីយ៉ាន់ម៉ាឥរ៉ាវតី) + ដីកោះ ៦ (ឥណ្ឌូណេស៊ី, ហ្វីលីពីន, ម៉ាឡេស៊ី, សិង្ហបុរី, ប៊្រុយណេ, ទីម័រ) + អាស៊ាន (១៩៦៧; កម្ពុជា ៣០ មេសា ១៩៩៩)។
3. **អភិវឌ្ឍន៍សកល៖** $\\text{GDP/capita}$, $\\text{HDI}$ (សុខភាព-អប់រំ-ចំណូល), វិស័យទី ១–២–៣, ពីរ៉ាមីតវ័យក្មេង vs វ័យចាស់។`,
    body_en: `## Grade 8 Geography Final Exam
Comprehensive review preparing learners for Grade 9 Global Economic Geography.`,
  },

  // ============================================================================
  // GRADE 8 KHMER EXPANSIONS, PRACTICE & EXAMS (14 blocks -> total 16)
  // ============================================================================
  {
    id: "les-g8-khmer-03",
    grade: 8,
    sort_order: 1,
    title_km: "អំណានពិតកថា ៖ ការស្វែងរកគំនិតសំខាន់ និងមោទនភាពជាតិ",
    title_en: "Nonfiction Reading: Main Idea & Cultural Pride",
    summary_km: "វិធីអានអត្ថបទពិតកថាមោទនភាពវប្បធម៌ ការទាញគំនិតធំ (Main Idea) ពីគំនិតបន្ទាប់បន្សំ និងការបែងចែកការពិត vs មតិ",
    summary_en: "Extracting thesis & supporting evidence in MoEYS factual prose, cultural pride readings, and distinguishing facts from opinions",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់ **គំនិតសំខាន់ (Main Idea)** និង **គំនិតបំភ្លឺ (Supporting Details)** ក្នុងអំណានពិតកថា។
- បែងចែក **សេចក្តីពិត (Fact)** ពី **មតិយោបល់ (Opinion)** ក្នុងអត្ថបទសង្គម-វប្បធម៌។

## ២. ទ្រឹស្តីស្នូល (Core Reading Strategies)
1. **អំណានពិតកថា (Nonfiction Prose)៖** ជាអត្ថបទពណ៌នាការពិតអំពីប្រវត្តិសាស្ត្រ វប្បធម៌ វិទ្យាសាស្ត្រ និងសង្គម (ឧ. *មោទនភាពនៃបេតិកភណ្ឌអង្គរ-របាំព្រះរាជទ្រព្យ*) មិនមែនរឿងប្រឌិតទេ។
2. **វិធីរកគំនិតសំខាន់ក្នុងកថាខណ្ឌ៖**
   - ពិនិត្យចំណងជើង និងប្រយោគដំបូង (Topic Sentence) ឬប្រយោគសន្និដ្ឋានចុងកថាខណ្ឌ។
   - សួរខ្លួនឯង៖ «តើកថាខណ្ឌនេះនិយាយអំពីអ្វីជាស្នូល?»។
3. **ការពិត (Fact) vs មតិ (Opinion)៖**
   - **ការពិត៖** អាចផ្ទៀងផ្ទាត់បានជាក់ស្តែង (*«របាំព្រះរាជទ្រព្យចុះបញ្ជី UNESCO ឆ្នាំ ២០០៣»*)។
   - **មតិ៖** ការវាយតម្លៃឬអារម្មណ៍បុគ្គល (*«តាមគំនិតខ្ញុំ របាំនេះស្អាតបំផុតក្នុងលោក»*)។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ប្រាសាទសំបូរព្រៃគុក (២០១៧) និងគុកត្បូង-ស្បែកធំជាមោទនភាពបេតិកភណ្ឌខ្មែរ។
- **មធ្យម៖** ក្នុងអត្ថបទពិតកថា តួលេខឆ្នាំ ទីតាំង និងទិន្នន័យវិទ្យាសាស្ត្រដើរតួជា **ភស្តុតាងគាំទ្រគំនិតសំខាន់**។
- **ខ្ពស់៖** សង្ខេបអត្ថបទ ៣ កថាខណ្ឌដោយប្រើសំដីផ្ទាល់ខ្លួនត្រឹម ២–៣ ប្រយោគ ដោយមិនបាត់បង់គំនិតស្នូល។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំយកឧទាហរណ៍តូចមួយក្នុងកថាខណ្ឌមកធ្វើជាគំនិតសំខាន់រួមនៃអត្ថបទទាំងមូល!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ការផ្ទៀងផ្ទាត់ការពិត vs មតិជួយសិស្សប្រុងប្រយ័ត្នចំពោះព័ត៌មានក្លែងក្លាយ (Fake News) លើបណ្តាញសង្គម។`,
    body_en: `## Nonfiction Reading & Cultural Pride
Mastering thesis extraction, supporting evidence synthesis, and fact-vs-opinion literacy in MoEYS Grade 8 factual prose.`,
  },
  {
    id: "les-g8-khmer-04",
    grade: 8,
    sort_order: 2,
    title_km: "អំណានជីវប្រវត្តិបុគ្គលល្បី ៖ សម្តេច ជួន ណាត និងក្រម ង៉ុយ",
    title_en: "Khmer Cultural Biographies: Chuon Nath & Krom Ngoy",
    summary_km: "គុណបំណាច់សម្តេចព្រះសង្ឃរាជ ជួន ណាត (វចនានុក្រមខ្មែរ-ភ្លេងជាតិ) និងលោកតា ក្រម ង៉ុយ (ច្បាប់អប់រំខ្មែរ) និងទម្រង់សរសេរជីវប្រវត្តិ",
    summary_en: "Biographies and enduring cultural legacy of Samdech Chuon Nath (Khmer Dictionary, Nokor Reach) and poet Krom Ngoy, plus biography structure",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ស្គាល់ស្នាដៃប្រវត្តិសាស្ត្ររបស់ **សម្តេចព្រះសង្ឃរាជ ជួន ណាត** និងកវី **ភិរម្យភាសាអ៊ូ (ក្រម ង៉ុយ)**។
- កំណត់ចំណុចសំខាន់ ៤ ក្នុងការអាន និងសរសេរ **ជីវប្រវត្តិ (Biography)**។

## ២. ទ្រឹស្តីស្នូល (Core Literary & Structural Analysis)
1. **សម្តេចព្រះមហាសុមេធាធិបតី ជួន ណាត (១៨៨៣–១៩៦៩)៖**
   - បិតាអក្សរសាស្ត្រខ្មែរទំនើប ស្ថាបនិក **វចនានុក្រមខ្មែរ (២ ភាគ)** បង្រួបបង្រួមអក្ខរាវិរុទ្ធជាតិ។
   - អ្នកនិពន្ធទំនុកច្រៀងភ្លេងជាតិ **«បទនគររាជ»** (១៩៤១) និងចូលរួមបកប្រែព្រះត្រៃបិដក។
2. **លោកតា ក្រម ង៉ុយ / ភិរម្យភាសា អ៊ូ (១៨៦៥–១៩៣៦)៖**
   - កវីប្រជាប្រិយដ៏ល្បី ដេញសាយដៀវ ច្រៀងកំណាព្យទូន្មានប្រៀនប្រដៅ (*ច្បាប់ល្បើកថ្មី, ច្បាប់កេរកាលថ្មី*) អំពីការខិតខំប្រឹងប្រែង ប្រយ័ត្នបំណុល និងការរក្សាដីធ្លី-វប្បធម៌។
3. **ធាតុផ្សំជីវប្រវត្តិ ៤៖** (១) ថ្ងៃ-ទីកន្លែងកំណើតនិងគ្រួសារ, (២) ការសិក្សា-តស៊ូជំនះឧបសគ្គ, (៣) ស្នាដៃចម្បងជូនជាតិ, (៤) មរណភាពនិងគុណតម្លៃចងចាំ។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ទិវាជាតិភាសាខ្មែរ (១១ មីនា) រំឭកថ្ងៃប្រសូតសម្តេចព្រះសង្ឃរាជ ជួន ណាត (១១ មីនា ១៨៨៣)!
- **មធ្យម៖** ជីវប្រវត្តិ (Biography) សរសេរដោយអ្នកដទៃប្រើបុរិសសព្ទនាមទី ៣ («លោក/ព្រះអង្គ»); ឯស្វ័យជីវប្រវត្តិ (Autobiography) សរសេរដោយខ្លួនឯង («ខ្ញុំ»)។
- **ខ្ពស់៖** ស្នាដៃក្រម ង៉ុយ ប្រើភាសាសាមញ្ញរបស់កសិករខ្មែរ តែបង្កប់ទស្សនវិជ្ជាសេដ្ឋកិច្ច-សង្គមដ៏ជ្រៅជ្រះ!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំបេតិកភណ្ឌស្នាដៃ៖ **វចនានុក្រមខ្មែរ & នគររាជ** = សម្តេច ជួន ណាត; **ច្បាប់កេរកាលថ្មី & សាយដៀវ** = ក្រម ង៉ុយ; **រឿងទុំទាវ** = ភិក្ខុសោម!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ការសិក្សាជីវប្រវត្តិបុគ្គលគំរូផ្តល់ការបំផុសគំនិតតស៊ូរៀនសូត្រនិងស្រឡាញ់ភាសាជាតិ។`,
    body_en: `## Khmer Cultural Biographies
Studies the lives and enduring works of Samdech Chuon Nath (Khmer Dictionary, Nokor Reach) and folk poet Krom Ngoy while mastering biography vs autobiography.`,
  },
  {
    id: "les-g8-khmer-05",
    grade: 8,
    sort_order: 3,
    title_km: "សិល្ប៍វិធីភាសា សំនួនវោហារសព្ទ និងខណ្ឌសញ្ញាខ្មែរ",
    title_en: "Rhetorical Devices, Idioms & Khmer Punctuation",
    summary_km: "ឧបមានវិធី (Simile) រូបារម្មណ៍-និមិត្តរូប (Metaphor) សំនួនវោហារសព្ទ និងការប្រើ ។ ៗ ៖ «» ៘ ត្រឹមត្រូវ",
    summary_en: "Simile vs metaphor/personification, rich Cambodian idioms, and proper usage of Khmer punctuation marks (។ ៗ ៖ «» ៘)",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែក **ឧបមានវិធី (Simile)** និង **រូបារម្មណ៍ផ្ទេរន័យ (Metaphor)** ក្នុងសំណេរអក្សរសិល្ប៍។
- ប្រើប្រាស់ **ខណ្ឌសញ្ញាខ្មែរ (Khmer Punctuation)** បានត្រឹមត្រូវតាមវេយ្យាករណ៍។

## ២. ទ្រឹស្តីស្នូល (Core Rhetoric & Punctuation)
1. **សិល្ប៍វិធីសំខាន់ៗ៖**
   - **ឧបមានវិធី (Simile)៖** ប្រៀបធៀបផ្ទាល់ដោយប្រើពាក្យភ្ជាប់ **«ដូច, ប្រៀបដូច, ហាក់ដូចជា»** (ឧ. *«ចិត្តស្លូតដូចផ្កា»*)។
   - **រូបារម្មណ៍ផ្ទាល់ (Metaphor)៖** ហៅផ្ទាល់ដោយ **គ្មាន** ពាក្យ «ដូច» (ឧ. *«គ្រូជាវិស្វករនៃព្រលឹង», «មេឃជាដំបូល»*)។
   - **មនុស្សនីយកម្ម (Personification)៖** ផ្តល់អាកប្បកិរិយាមនុស្សឱ្យធម្មជាតិ (ឧ. *«ព្រះអាទិត្យញញឹម»*)។
2. **ខណ្ឌសញ្ញាខ្មែរសំខាន់ៗ៖**
   - **ខណ្ឌ (។)៖** បញ្ចប់ប្រយោគឬអត្ថបទ។
   - **លេខទោ (ៗ)៖** ផ្ទួនពាក្យពីមុខ ២ ដង (ឧ. *តិចៗ, ធំៗ, សប្បាយៗ* — **មិន** ប្រើដាច់ពីពាក្យឬជាមួយពាក្យខុសគ្នាទេ!)។
   - **ចំណុចពីរគូស (៖)៖** បញ្ជាក់ការពន្យល់ ឬរាយឈ្មោះបន្ទាប់។
   - **អព្ភន្តរសញ្ញា (« »)៖** ដាក់សំដីផ្ទាល់របស់តួអង្គ ឬចំណងជើងពិសេស។
   - **លៈ (៘)៖** សម្រាប់កាត់បន្ថយការរាយឈ្មោះបន្ត («ជាដើម»)។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** «បេះដូងរឹងដូចថ្ម» = ឧបមានវិធី (មានពាក្យ «ដូច»); «គ្រូជាពន្លឺជីវិត» = Metaphor (គ្មានពាក្យ «ដូច»)!
- **មធ្យម៖** មិនអាចសរសេរ *«បាយ ៗ»* ដោយដកឃ្លាឆ្ងាយពេក ឬប្រើ «ៗ» ចំពោះពាក្យចុងឃ្លា ២ ផ្សេងគ្នាដូច *«មកទាន់ ៗ»* ក្នុងន័យ «មក ទាន់ទាន់» ទេ! ត្រូវពិនិត្យពាក្យជិតវាបំផុត (*ផ្កាស្អាតៗ = ផ្កាស្អាត ស្អាត*)។
- **ខ្ពស់៖** សំនួនវោហារសព្ទខ្មែរ (*«បេះដូងមាស», «ទឹករលកដូចកន្ទុយក្ងោក»*) បង្កើនសម្រស់អត្ថបទតែងសេចក្តី។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ប្រើសញ្ញាចុច (.) ជំនួសខណ្ឌ (។) នៅចុងប្រយោគភាសាខ្មែរផ្លូវការ! ភាសាខ្មែរប្រើ **«។»** ជាខណ្ឌបញ្ចប់!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ការប្រើខណ្ឌសញ្ញាត្រឹមត្រូវធ្វើឱ្យលិខិតរដ្ឋបាល សំណេរប្រឡង និងប្រកាសសាធារណៈមានភាពច្បាស់លាស់គួរឱ្យគោរព។`,
    body_en: `## Rhetoric & Khmer Punctuation
Differentiate similes (with ដូច/ហាក់ដូច) from direct metaphors, and master Khmer marks (។ ៗ ៖ «» ៘).`,
  },
  {
    id: "les-g8-khmer-u1-exam",
    grade: 8,
    sort_order: 4,
    title_km: "ប្រឡងឆមាសជំពូក ១ ៖ អំណាន ជីវប្រវត្តិ និងសិល្ប៍វិធី",
    title_en: "Unit 1 Exam: Nonfiction, Biographies & Rhetoric",
    summary_km: "វិញ្ញាសាវាយតម្លៃការទាញគំនិតធំ ការពិត vs មតិ សម្តេច ជួន ណាត ក្រម ង៉ុយ ឧបមានវិធី និងខណ្ឌសញ្ញាខ្មែរ",
    summary_en: "Unit 1 assessment on main-idea synthesis, Chuon Nath & Krom Ngoy works, figurative comparisons, and Khmer punctuation",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-u1-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ១
- **អំណានពិតកថា៖** គំនិតសំខាន់ + ភស្តុតាងគាំទ្រ, ការពិត (ផ្ទៀងផ្ទាត់បាន) vs មតិ។
- **បុគ្គលគំរូ៖** សម្តេច ជួន ណាត (វចនានុក្រម នគររាជ); ក្រម ង៉ុយ (ច្បាប់ល្បើក-កេរកាល សាយដៀវ)។
- **សិល្ប៍វិធី & ខណ្ឌសញ្ញា៖** ឧបមាន (មានពាក្យ «ដូច») vs រូបារម្មណ៍ (គ្មាន «ដូច»), ខណ្ឌ ។ លេខទោ ៗ លៈ ៘ ។`,
    body_en: `## Unit 1 Exam
Tests factual reading logic, key cultural biographies, rhetorical figures, and Khmer punctuation accuracy.`,
  },
  {
    id: "les-g8-khmer-06",
    grade: 8,
    sort_order: 6,
    title_km: "កំណាព្យអប់រំខ្មែរ និងក្បួនបទពាក្យ ៨ – បទពង្សាវតារ",
    title_en: "Didactic Poetry & 8-Syllable / Pongsaovada Meters",
    summary_km: "កំណាព្យអប់រំក្រម ង៉ុយ, រចនាសម្ព័ន្ធ **បទពាក្យ ៨** (៤ ឃ្លា × ៨ ព្យាង្គ) និង **បទពង្សាវតារ** (២ ឃ្លា × ៨ ព្យាង្គ) ព្រមទាំងចាប់ចុងជួន",
    summary_en: "Moral verse traditions alongside strict rhyme & caesura rules for Bot Peak 8 (4×8 syllables) and Bot Pongsaovada (2×8 couplets)",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់រចនាសម្ព័ន្ធព្យាង្គ និងច្បាប់ **ចាប់ចុងជួន (Rhyme Scheme)** នៃ **បទពាក្យ ៨** និង **បទពង្សាវតារ**។
- វិភាគសារអប់រំសង្គមក្នុងកំណាព្យទូន្មានរបស់កវី **ក្រម ង៉ុយ**។

## ២. ទ្រឹស្តីស្នូល (Core Poetic Theory)
1. **បទពាក្យ ៨ (Bot Peak 8)៖**
   - ក្នុង ១ វគ្គមាន **៤ ឃ្លា**, ឃ្លានីមួយៗមាន **៨ ព្យាង្គ** (សរុប ៣២ ព្យាង្គ/វគ្គ) ចង្វាក់កាត់ ៣–៥ ឬ ៣–២–៣។
   - **ចាប់ចុងជួនក្នុងវគ្គ៖** ព្យាង្គទី ៨ នៃឃ្លាទី ១ ជួននឹង ព្យាង្គទី ៣ (ឬទី ៥) នៃឃ្លាទី ២; ព្យាង្គទី ៨ នៃឃ្លាទី ២ ជួននឹង ព្យាង្គទី ៨ នៃឃ្លាទី ៣ និងព្យាង្គទី ៣ (ឬ ៥) នៃឃ្លាទី ៤!
   - **ជួនឆ្លងវគ្គ៖** ព្យាង្គទី ៨ នៃឃ្លាទី ៤ (វគ្គ ១) ត្រូវជួននឹង ព្យាង្គទី ៨ នៃឃ្លាទី ២ (វគ្គ ២)!
2. **បទពង្សាវតារ (Bot Pongsaovada)៖**
   - ក្នុង ១ វគ្គមានតែ **២ ឃ្លា**, ឃ្លានីមួយៗមាន **៨ ព្យាង្គ** (សរុប ១៦ ព្យាង្គ)។
   - ព្យាង្គទី ៨ ឃ្លាទី ១ ជួននឹង ព្យាង្គទី ៣ (ឬ ៥) ឃ្លាទី ២; ព្យាង្គទី ៨ ឃ្លាទី ២ (វគ្គ ១) ជួននឹងព្យាង្គទី ៨ ឃ្លាទី ១ (វគ្គ ២)!
3. **សារអប់រំក្រម ង៉ុយ៖** *«កុំខ្ជិលដេកយូរ គួរគិតរកស៊ី... ចេះដប់មិនស្មើប្រសប់មួយ»* — ជំរុញជំនាញច្បាស់លាស់និងភាពឧស្សាហ៍ព្យាយាម!

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ថ្នាក់ទី ៧ រៀនបទកាកគតិ (៧×៤) និងបទពាក្យ ៧ (៤×៧); ថ្នាក់ទី ៨ ឈានដល់ **បទពាក្យ ៨ (៤×៨)** និង **បទពង្សាវតារ (២×៨)**!
- **មធ្យម៖** «នារីជូនពរ» ឬកំណាព្យប្រវត្តិសាស្ត្រជាទូទៅប្រើបទពង្សាវតារពីរោះងាយចាំ!
- **ខ្ពស់៖** ច្បាប់ជួន **រណ្តំសំឡេង (Alliteration/Assonance)** និងចង្វាក់ដកដង្ហើម ៣/៥ ធ្វើឱ្យស្មូតមានរសជាតិខ្ពស់។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំចំនួនឃ្លារវាងបទពាក្យ ៨ (៤ ឃ្លា × ៨ ព្យាង្គ = ៣២ ព្យាង្គ) និងបទពង្សាវតារ (២ ឃ្លា × ៨ ព្យាង្គ = ១៦ ព្យាង្គ)!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
បទចម្រៀងប្រពៃណី ល្ខោនបាសាក់ និងស្មូតប្រណាំងថ្នាក់ជាតិប្រើក្បួនចាប់ចុងជួនទាំងនេះជានិច្ច។`,
    body_en: `## Didactic Poetry & 8-Syllable Meters
Compares 4×8 Bot Peak 8 with 2×8 Bot Pongsaovada rhyme chains alongside Krom Ngoy's proverbs on skill and diligence.`,
  },
  {
    id: "les-g8-khmer-06-p1",
    grade: 8,
    sort_order: 7,
    title_km: "លំហាត់អនុវត្ត ៖ រាប់ព្យាង្គ ចាប់ចុងជួន និងវិភាគរឿងទុំទាវ",
    title_en: "Practice Drills: Meter Scansion & Tum Teav Quotes",
    summary_km: "លំហាត់រាប់ព្យាង្គបទពាក្យ ៧–៨–ពង្សាវតារ ស្វែងរកពាក្យជួន និងបកស្រាយឃ្លាសុភាសិតក្នុងរឿងទុំទាវ",
    summary_en: "Counting syllables & rhyme links in Bot Peak 7/8/Pongsaovada and interpreting Tum Teav proverbs",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-06-p1" },
    body_km: `## ១. គោលបំណងលំហាត់ (Objectives)
ហ្វឹកហាត់ជំនាញកំណត់បទកាព្យ និងបកស្រាយន័យធៀបនៃទស្សនៈក្នុងអក្សរសិល្ប៍ថ្នាក់ទី ៨។

## ២. តារាងរហ័សបទកាព្យខ្មែរ
- **បទកាកគតិ៖** ៧ ឃ្លា × ៤ ព្យាង្គ = ២៨ ព្យាង្គ
- **បទពាក្យ ៧៖** ៤ ឃ្លា × ៧ ព្យាង្គ = ២៨ ព្យាង្គ
- **បទពាក្យ ៨៖** ៤ ឃ្លា × ៨ ព្យាង្គ = ៣២ ព្យាង្គ
- **បទពង្សាវតារ៖** ២ ឃ្លា × ៨ ព្យាង្គ = ១៦ ព្យាង្គ

## ៣. លំហាត់គំរូ
- **មូលដ្ឋាន៖** រាប់ព្យាង្គឃ្លា៖ «កូន-ខ្មែរ-ខំ-រៀន / ព្យា-យាម-សិក-្សា» → ៨ ព្យាង្គ!
- **មធ្យម៖** «ស្រូវណាដែលស្វិត លិតស៊ីផលផ្លែ» — ជួនព្យាង្គ «ស្វិត» (ឥត) និង «លិត» (ឥត) ជាចួនស្រៈនិងប្រកប **ត** ដូចគ្នា (ជួនស្លាបព្រា/ជួនពិត)!
- **ខ្ពស់៖** សម្រាយពាក្យស្លោកក្រម ង៉ុយ៖ *«ចេះដប់មិនស្មើប្រសប់មួយ»* មានន័យថាការស្ទាត់ជំនាញជាក់ស្តែង ១ មុខពិតប្រាកដប្រសើរជាងចេះស្ទើរៗច្រើនមុខ។`,
    body_en: `## Meter Scansion & Literary Practice
Drills on counting syllables across four classical meters, verifying rhyme consonants, and explaining classic aphorisms.`,
  },
  {
    id: "les-g8-khmer-u2-exam",
    grade: 8,
    sort_order: 8,
    title_km: "ប្រឡងឆមាសជំពូក ២ ៖ រឿងទុំទាវ និងកំណាព្យ",
    title_en: "Unit 2 Exam: Tum Teav & Khmer Poetics",
    summary_km: "វិញ្ញាសារឿងទុំទាវ (ភិក្ខុសោម ១៩១៥ តួអង្គ-សង្គម) និងក្បួនបទពាក្យ ៨ – បទពង្សាវតារ",
    summary_en: "Unit 2 assessment on Tum Teav themes/characters, Krom Ngoy didactics, and 8-syllable poetic scansion",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-u2-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ២
- **រឿងទុំទាវ (១៩១៥)៖** ភិក្ខុសោម; ទុំ (ទេពកោសល្យតែឆេវឆាវ) + ទាវ (ស្មោះត្រង់) vs យាយផាន់ (លោភបុណ្យសក្តិ) + អរជូន។
- **កំណាព្យ៖** បទពាក្យ ៨ (៤×៨ = ៣២ ព្យាង្គ) vs បទពង្សាវតារ (២×៨ = ១៦ ព្យាង្គ)។`,
    body_en: `## Unit 2 Exam
Synthesizes Tum Teav literary critique and 8-syllable Cambodian poetic structure.`,
  },
  {
    id: "les-g8-khmer-07",
    grade: 8,
    sort_order: 10,
    title_km: "វេយ្យាករណ៍ខ្មែរ ៖ គុណនាម កិរិយាសព្ទ គុណកិរិយា និងឈ្នាប់",
    title_en: "Khmer Grammar: Adjectives, Verbs, Adverbs & Conjunctions",
    summary_km: "គុណនាមប្រក្រតី-វិសេស (បង្ហាញ-សួរ-កំណត់), កិរិយាសកម្លាំង-អកម្ម-ជំនួយ, គុណកិរិយា និងឈ្នាប់ភ្ជាប់ឃ្លា",
    summary_en: "Adjective subclasses (qualitative vs demonstrative/interrogative), transitive/intransitive verbs, adverbs, and clause conjunctions",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែកប្រភេទ **គុណនាម (ប្រក្រតី vs វិសេស)** តាមកម្មវិធីវេយ្យាករណ៍ MoEYS ថ្នាក់ទី ៨។
- ស្គាល់តួនាទី **កិរិយាអំពើ-អកម្ម**, **គុណកិរិយា** និង **ឈ្នាប់ (Conjunctions)** ក្នុងប្រយោគ។

## ២. ទ្រឹស្តីស្នូល (Core Grammar Analysis)
1. **គុណនាម (Adjectives) — បញ្ជាក់លក្ខណៈឬកំណត់នាម នៅ *ខាងក្រោយ* នាម៖**
   - **គុណនាមប្រក្រតី (Qualitative)៖** បង្ហាញរូបរាង ពណ៌ គុណភាព (*ល្អ, ខ្ពស់, ក្រហម, ឆ្លាត*)។
   - **គុណនាមវិសេស (Determiners)៖**
     - ចង្អុលបង្ហាញ៖ *នេះ, នោះ, ឯណោះ* (*សៀវភៅនេះ*)។
     - សួរ៖ *ណា, អ្វី, ប៉ុន្មាន* (*ផ្ទះណា?*)។
     - មិនកំណត់៖ *ខ្លះ, គ្រប់, នីមួយៗ*។
2. **កិរិយាសព្ទ (Verbs)៖**
   - **សកម្ម / មានកម្មបទ (Transitive)៖** ត្រូវការកម្មបទ (*សុខា **សរសេរ** សំបុត្រ*)។
   - **អកម្ម / គ្មានកម្មបទ (Intransitive)៖** មិនបាច់កម្មបទ (*ទឹក **ហូរ**, កុមារ **ញញឹម***)។
   - **កិរិយាជំនួយ (Auxiliaries)៖** *បាន, កំពុង, នឹង, ត្រូវ, អាច*។
3. **គុណកិរិយា (Adverbs) & ឈ្នាប់ (Conjunctions)៖**
   - គុណកិរិយាបញ្ជាក់កិរិយា/គុណនាម (*រត់ **លឿន**, ស្អាត **ណាស់***)។
   - ឈ្នាប់ចង (Coordinating: *និង, ហើយ, ឬ, ប៉ុន្តែ*) vs ឈ្នាប់ឃ្លា (Subordinating: *ព្រោះ, បើសិនជា, ទោះបីជា*)។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ក្នុងភាសាខ្មែរ គុណនាមដាក់ **ក្រោយ** នាម (*«ផ្ទះ **ធំ**»*, ខុសពីអង់គ្លេស *«**big** house»*)!
- **មធ្យម៖** ពាក្យ «លឿន» ក្នុង «ឡានលឿន» ជា **គុណនាម** (បញ្ជាក់នាម *ឡាន*); ឯក្នុង «គាត់រត់លឿន» ជា **គុណកិរិយា** (បញ្ជាក់កិរិយា *រត់*)!
- **ខ្ពស់៖** ការប្រើឈ្នាប់ត្រឹមត្រូវ (*«ទោះបីជាភ្លៀងធ្លាក់ ក៏ពួកយើងនៅតែទៅសាលា»*) បង្កើតទំនាក់ទំនងហេតុ-ផលច្បាស់។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំ **«នេះ / នោះ»** ជាសព្វនាមរហូត! បើនៅម្នាក់ឯង (*«**នេះ** ជាសៀវភៅខ្ញុំ»*) = សព្វនាម; បើនៅក្រោយនាម (*«សៀវភៅ **នេះ** ថ្មី»*) = **គុណនាមវិសេសចង្អុល**!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ជួយកែសម្រួលវេយ្យាករណ៍សំណេរប្រឡង និងបកប្រែភាសាខ្មែរ–អង់គ្លេសបានត្រឹមត្រូវ។`,
    body_en: `## Khmer Grammar: Adjectives, Verbs & Conjunctions
Distinguishes post-nominal adjectives (qualitative vs determiners like នេះ/ណា), transitive vs intransitive verbs, context-dependent adverbs, and conjunctions.`,
  },
  {
    id: "les-g8-khmer-08",
    grade: 8,
    sort_order: 11,
    title_km: "សម្ព័ន្ធល្បះ ៖ ល្បះទោល ល្បះផ្សំ និងល្បះប្រកប",
    title_en: "Khmer Syntax: Simple, Compound & Complex Clauses",
    summary_km: "ការវិភាគធាតុស្នូលប្រធាន + កិរិយា + កម្មបទ, ល្បះទោល ១ ឃ្លា, ល្បះផ្សំឈ្នាប់ចង និងល្បះប្រកបឃ្លារណប",
    summary_en: "Parsing Subject-Verb-Object structures across Simple (ទោល), Compound (ផ្សំ), and Complex (ប្រកប with subordinate clause) Khmer sentences",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- កំណត់ធាតុផ្សំក្នុងល្បះ៖ **ប្រធាន (Subject) + កិរិយាសព្ទ (Verb) + កម្មបទ (Object) + កន្សោមកាល-ទីកន្លែង**។
- បែងចែក **ល្បះទោល**, **ល្បះផ្សំ** និង **ល្បះប្រកប**។

## ២. ទ្រឹស្តីស្នូល (Core Syntax Rules)
1. **លំដាប់ពាក្យស្នូលខ្មែរ (SVO)៖**
   - $\\text{ប្រធាន (នរណា/អ្វី)} + \\text{កិរិយា (ធ្វើអ្វី)} + \\text{កម្មបទ (លើអ្វី)}$ (ឧ. *«សុខា អាន សៀវភៅ។»*)។
2. **ល្បះទាំង ៣ ប្រភេទ៖**
   - **ល្បះទោល (Simple Sentence)៖** មានតែ **១ កន្សោមប្រធាន-កិរិយា (១ ឃ្លាច្បង)** ទោះមានវែងឬមានបន្ថែមទីកន្លែងក៏ដោយ (*«កសិករភ្ជួរស្រែនៅព្រឹកព្រលឹម។»*)។
   - **ល្បះផ្សំ (Compound Sentence)៖** ផ្សំពីឃ្លាឯករាជ្យ ២ ឬច្រើនមានតម្លៃស្មើគ្នា ភ្ជាប់ដោយឈ្នាប់ **និង, ហើយ, ឬ, ប៉ុន្តែ** (*«ដារ៉ាទិញសៀវភៅ ហើយ សុភាទិញប៊ិច។»*)។
   - **ល្បះប្រកប (Complex Sentence)៖** មាន **ឃ្លាច្បង ១** + **ឃ្លារណប (Subordinate Clause)** ចាប់ផ្តើមដោយ *ដែល, ព្រោះ, បើ, ទោះបីជា, ដើម្បីឱ្យ* (*«សិស្ស **ដែលខិតខំរៀន** តែងប្រឡងជាប់។»*)។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** «មាន់រងាវ។» = ល្បះទោលខ្លីបំផុត (ប្រធាន+កិរិយា)។
- **មធ្យម៖** «ភ្លៀងធ្លាក់ខ្លាំង **ប៉ុន្តែ** យើងទៅដល់ទាន់ម៉ោង។» = **ល្បះផ្សំ** (២ ឃ្លាឯករាជ្យភ្ជាប់ដោយ *ប៉ុន្តែ*)។
- **ខ្ពស់៖** ឃ្លា «**ព្រោះគាត់ខំប្រឹងហ្វឹកហាត់**» មិនអាចឈរតែម្នាក់ឯងពេញន័យទេ វាជា **ឃ្លារណបហេតុ** ក្នុងល្បះប្រកប!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាល្បះវែងសុទ្ធតែជាល្បះផ្សំឬប្រកប! «នារីស្លៀកសំពត់ហូលពណ៌មាសស្អាតដើរទៅវត្តអង្គរនៅខេត្តសៀមរាប។» មានកិរិយាធំតែ ១ (*ដើរទៅ*) → នៅតែជា **ល្បះទោល**!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ការបំបែកល្បះជួយឱ្យការសរសេរអត្ថបទពន្យល់មិនដាច់សេចក្តី (Sentence Fragments) និងមានតក្កវិជ្ជាហេតុ-ផលច្បាស់។`,
    body_en: `## Khmer Syntax & Clause Types
Master SVO clause parsing and distinguish Simple (1 main clause), Compound (coordinating conjunctions), and Complex (dependent clauses with ព្រោះ/ដែល/បើ) sentences.`,
  },
  {
    id: "les-g8-khmer-u3-exam",
    grade: 8,
    sort_order: 12,
    title_km: "ប្រឡងឆមាសជំពូក ៣ ៖ វេយ្យាករណ៍ និងល្បះខ្មែរ",
    title_en: "Unit 3 Exam: Grammar, Loanwords & Syntax",
    summary_km: "វិញ្ញាសាវិធានបាលី-សំស្ក្រឹត គុណនាមប្រក្រតី-វិសេស កិរិយាសព្ទ-គុណកិរិយា និងល្បះទោល-ផ្សំ-ប្រកប",
    summary_en: "Unit 3 exam checking Pali-Sanskrit spelling diagnostics, word-class ambiguity, and Khmer clause syntax",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-u3-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ៣
- **បាលី vs សំស្ក្រឹត៖** សំស្ក្រឹត (*ឫ ឬ ក្ស ស្ត្រ រេផៈ*: វិទ្យាសាស្ត្រ ក្សត្រ សូរ្យ); បាលី (*តម្រួតទ្វេ*: វិជ្ជា ខត្តិយ សុរិយា)។
- **ថ្នាក់ពាក្យ៖** គុណនាមដាក់ *ក្រោយ* នាម; «នេះ» (ក្រោយនាម = គុណនាមវិសេស, ម្នាក់ឯង = សព្វនាម)។
- **ល្បះ ៣៖** ទោល (១ ឃ្លា), ផ្សំ (ឈ្នាប់ *និង-ហើយ-ប៉ុន្តែ*), ប្រកប (មានឃ្លារណប *ព្រោះ-ដែល-បើ*)។`,
    body_en: `## Unit 3 Exam
Verifies loanword orthography, grammar classifications, and sentence-structure mastery.`,
  },
  {
    id: "les-g8-khmer-09",
    grade: 8,
    sort_order: 13,
    title_km: "សំណេរតែងសេចក្តី ៖ បែបពិពណ៌នា និងបែបរៀបរាប់",
    title_en: "Descriptive & Narrative Essay Composition",
    summary_km: "ភាពខុសគ្នារវាងតែងសេចក្តី **ពិពណ៌នា** (រូបភាព-វិញ្ញាណទាំង ៥) និង **រៀបរាប់** (ព្រឹត្តិការណ៍តាមពេលវេលា) និងរចនាសម្ព័ន្ធ ៣ ផ្នែក",
    summary_en: "Contrasting sensory Descriptive essays with chronological Narrative writing across Introduction, Body, and Conclusion",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-09" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបគម្រោងតែងសេចក្តី ៣ ផ្នែក (**សេចក្តីផ្តើម, តួសេចក្តី, សេចក្តីបញ្ចប់**) បានត្រឹមត្រូវ។
- បែងចែកបច្ចេកទេសសរសេរ **បែបពិពណ៌នា (Descriptive)** និង **បែបរៀបរាប់ (Narrative)**។

## ២. ទ្រឹស្តីស្នូល (Core Composition Method)
1. **រចនាសម្ព័ន្ធស្តង់ដារ ៣ ផ្នែក៖**
   - **សេចក្តីផ្តើម៖** លំនាំបញ្ហា (ណែនាំទីតាំង/ពេល/តួអង្គទូទៅ) + ចំណូលបញ្ហា (ភ្ជាប់ចូលប្រធាន)។
   - **តួសេចក្តី៖** ចែកជាកថាខណ្ឌតូចៗមានគំនិតធំ ១ ក្នុង ១ កថាខណ្ឌ ភ្ជាប់ដោយពាក្យតំណ (*ចាប់ពីពេលនោះ, ក្រៅពីនេះ, រីឯ*)។
   - **សេចក្តីបញ្ចប់៖** សង្ខេបអារម្មណ៍-មេរៀនទទួលបាន និងការប្តេជ្ញាចិត្ត។
2. **ពិពណ៌នា vs រៀបរាប់៖**
   - **ពិពណ៌នា (Describe — «គូររូបដោយពាក្យ»)៖** ពិពណ៌នាទេសភាព មនុស្ស វត្ថុ (*«ចូរពិពណ៌នាព្រឹកព្រលឹមនៅជនបទ»*) ⇒ ប្រើ **វិញ្ញាណទាំង ៥** (ភ្នែក-ពណ៌, ត្រចៀក-សំឡេង, ច្រមុះ-ក្លិនផ្កា) និងលំដាប់ទីកន្លែង (ពីឆ្ងាយមកជិត / ពីលើចុះក្រោម)។
   - **រៀបរាប់ (Narrate — «និទានរឿង»)៖** រៀបរាប់ដំណើរកម្សាន្ត ពិធីបុណ្យ ឬហេតុការណ៍ (*«ចូររៀបរាប់ដំណើរទស្សនកិច្ចអង្គរ»*) ⇒ ប្រើ **លំដាប់ពេលវេលា** (ដំបូង → បន្ទាប់មក → ទីបំផុត)។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ប្រធាន «ពិពណ៌នាសាលារៀនខ្ញុំ» → រៀបរាប់ពីក្លោងទ្វារ ទីធ្លា ដើមឈើ បន្ទប់រៀន បណ្ណាល័យ។
- **មធ្យម៖** កុំប្រើពាក្យ «ល្អណាស់ ស្អាតណាស់» ដដែលៗ! ប្តូរមកប្រើរូបភាពជាក់ស្តែង (*«ពន្លឺព្រះអាទិត្យព្រឹកចាំងលើស្លឹកឈើដក់តំណក់សន្សើម»*)។
- **ខ្ពស់៖** សរសេរតែងសេចក្តីល្អតែងបញ្ចូលទាំងការពិពណ៌នាជួយឱ្យរឿងរៀបរាប់កាន់តែរស់រវើក!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- សរសេរអត្ថបទទាំងមូលជាកថាខណ្ឌតែ **១** គ្មានចុះបន្ទាត់បំបែកផ្តើម-តួ-បញ្ចប់! ត្រូវដកឃ្លាចូលបន្ទាត់ (Indent) គ្រប់កថាខណ្ឌថ្មី។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ជំនាញសរសេរល្អជួយក្នុងការសរសេររបាយការណ៍សិក្សា ប្រវត្តិរូប CV និងអត្ថបទព័ត៌មាន។`,
    body_en: `## Descriptive & Narrative Essays
Use 5 senses & spatial flow for Descriptive writing, and chronological transitions for Narrative essays across a clear 3-part outline.`,
  },
  {
    id: "les-g8-khmer-10",
    grade: 8,
    sort_order: 14,
    title_km: "តែងសេចក្តីពន្យល់សុភាសិត និងការសរសេរលិខិតផ្លូវការ",
    title_en: "Explanatory Essays & Formal Letters",
    summary_km: "វិធីពន្យល់សុភាសិត-ទស្សនៈ (ចំណោទបញ្ហា បកស្រាយន័យត្រង់-ធៀប ឧទាហរណ៍អក្សរសិល្ប៍-សង្គម) និងសំបុត្រស្នើសុំច្បាប់-លិខិតរដ្ឋបាល",
    summary_en: "Proverb explanation framework (literal/figurative interpretation + historical/literary evidence) and official Cambodian administrative letters",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-10" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបចំគម្រោងតែងសេចក្តី **បែបពន្យល់ (Explanatory / Proverb Essay)** ឈានចូលកម្រិតត្រៀមប្រឡងឌីប្លូម។
- សរសេរ **លិខិតរដ្ឋបាលសាលា (ពាក្យសុំច្បាប់ឈប់សម្រាក, លិខិតអញ្ជើញ)** ត្រូវតាមឋានានុក្រមខ្មែរ។

## ២. ទ្រឹស្តីស្នូល (Core Framework)
1. **គម្រោងតែងសេចក្តីបែបពន្យល់ (ឧ. «មានចំណេះដឹង ប្រសើរជាងមានទ្រព្យ»)៖**
   - **សេចក្តីផ្តើម៖** លំនាំបញ្ហា → លើកសុភាសិតប្រធានមកទាំងស្រុង → ចំណោទបញ្ហា (*«តើហេតុអ្វីទើបពាក្យស្លោកពោលដូច្នេះ?»*)។
   - **តួសេចក្តី៖**
     - *ឃ្លាពន្យល់ពាក្យគន្លឹះ៖* ពន្យល់ន័យ «ចំណេះដឹង» និង «ទ្រព្យសម្បត្តិ»។
     - *បកស្រាយន័យធៀប & ទឡ្ហីករណ៍៖* ទ្រព្យអាចបាត់បង់ដោយចោរ-ភ្លើង-ចាយអស់; ឯវិជ្ជាជួយរកទ្រព្យបានវិញជារៀងរហូត!
     - *ឧទាហរណ៍បញ្ជាក់៖* លើកពី **អក្សរសិល្ប៍** (ព្រះមហោសថ / រឿងធនញ្ជ័យ ឬសម្តេច ជួន ណាត) និង **ជីវភាពសង្គម** (វិស្វករ-គ្រូពេទ្យ)។
   - **សេចក្តីបញ្ចប់៖** វាយតម្លៃសុភាសិត (សំយោគ) + មតិផ្ទាល់ខ្លួនរបស់សិស្ស។
2. **លិខិតរដ្ឋបាលផ្លូវការ៖** ព្រះរាជាណាចក្រកម្ពុជា (ជាតិ សាសនា ព្រះមហាក្សត្រ) → ឈ្មោះអ្នកស្នើសុំ → «សូមគោរពជូន» លោកនាយក/គ្រូបន្ទុក → កម្មវត្ថុ → ខ្លឹមសារគួរសម → កាលបរិច្ឆេទ & ហត្ថលេខា!

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ចាប់ផ្តើមតែងសេចក្តីពន្យល់ត្រូវពន្យល់ពាក្យពិបាកនិងន័យធៀបមុនលើកឧទាហរណ៍។
- **មធ្យម៖** ពាក្យគួរសមក្នុងលិខិតជូននាយកសាលាប្រើពាក្យ *«សូមគោរពជូន», «សូមលោកនាយកមេត្តាទទួល...»* មិនប្រើពាក្យស្និទ្ធស្នាលមិត្តភក្តិទេ!
- **ខ្ពស់៖** នៅក្នុងការបកស្រាយសុភាសិត ការភ្ជាប់ឧទាហរណ៍ពី **អក្សរសិល្ប៍ខ្មែរ + ប្រវត្តិសាស្ត្រ + សង្គមបច្ចុប្បន្ន** ធ្វើឱ្យអត្ថបទមានទម្ងន់ពិន្ទុខ្ពស់!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំតែងសេចក្តីពន្យល់ជាមួយ **តែងសេចក្តីពិភាក្សា**! ប្រធានពន្យល់ផ្តោតលើការបំភ្លឺ-ស្រាយបញ្ជាក់ការពិតនៃទស្សនៈ; រីឯប្រធានពិភាក្សា (ថ្នាក់ទី ៩) តម្រូវឱ្យថ្លឹងថ្លែង **មតិស្រប និងមតិផ្ទុយ**!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
គ្រប់ប្រឡងឌីប្លូមថ្នាក់ទី ៩ និងបាក់ឌុបថ្នាក់ទី ១២ សុទ្ធតែវាយតម្លៃជំនាញតែងសេចក្តីនិងលិខិតរដ្ឋបាលទាំងនេះ។`,
    body_en: `## Explanatory Essays & Official Letters
Structure proverb essays cleanly (thesis question, keyword definitions, literary & modern proofs) alongside formal Khmer civic-school correspondence.`,
  },
  {
    id: "les-g8-khmer-10-p1",
    grade: 8,
    sort_order: 15,
    title_km: "លំហាត់អនុវត្ត ៖ កែអក្ខរាវិរុទ្ធ និងកសាងគម្រោងតែងសេចក្តី",
    title_en: "Practice Drills: Khmer Orthography & Essay Outlines",
    summary_km: "លំហាត់ជួសជុលពាក្យខុសអក្ខរាវិរុទ្ធញឹកញាប់ (វិទ្យាសាស្ត្រ ឧស្សាហកម្ម សន្តិភាព បរិស្ថាន) និងតម្រៀបកថាខណ្ឌតែងសេចក្តី",
    summary_en: "Fixing common Khmer spelling errors in STEM/academic terms and sequencing 3-part essay drafts",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-10-p1" },
    body_km: `## ១. គោលបំណងលំហាត់ (Objectives)
លុបបំបាត់កំហុសអក្ខរាវិរុទ្ធញឹកញាប់ក្នុងសំណេរប្រឡង និងហ្វឹកហាត់គិតជាលំដាប់គម្រោងតែងសេចក្តី។

## ២. បញ្ជីពាក្យតែងសរសេរច្រឡំ (Common Traps)
- ត្រូវ៖ **វិទ្យាសាស្ត្រ** (មិនមែន *វិជ្ជាសាស្ត្រ*) | **អនុស្សាវរីយ៍** (មាន យ៍) | **បរិស្ថាន** (មិនមែន *បរិស្តាន*)។
- ត្រូវ៖ **សន្តិភាព** (ន+ត) | **ឧស្សាហកម្ម** (ស្ស+ហ) | **អភិវឌ្ឍន៍** (ឌ្ឍ+ន៍ សម្រាប់នាម; *អភិវឌ្ឍ* សម្រាប់កិរិយា)។
- ត្រូវ៖ **សិស្សានុសិស្ស** | **ប្រវត្តិសាស្ត្រ** (ត្ត+ស្ត្រ) | **គណិតវិទ្យា** (ណ+ត)។

## ៣. លំហាត់គំរូ
- **មូលដ្ឋាន៖** «អភិវឌ្ឍ» ប្រើជាកិរិយាសព្ទ (*យើង **អភិវឌ្ឍ** ប្រទេស*); «ការអភិវឌ្ឍ» ឬ «អភិវឌ្ឍន៍» ប្រើជានាម (*ចក្ខុវិស័យ **អភិវឌ្ឍន៍** ជាតិ*)!
- **មធ្យម៖** ដាក់លេខ ១–៤ លើកថាខណ្ឌរាយ៖ លំនាំបញ្ហា → ពន្យល់ន័យធៀប → ឧទាហរណ៍ប្រវត្តិសាស្ត្រ → សេចក្តីបញ្ចប់។
- **ខ្ពស់៖** ការប្រើពាក្យតភ្ជាប់ *«លើសពីនេះទៅទៀត», «យ៉ាងណាមិញ», «សរុបសេចក្តីមក»* បង្កើនលំហូរអត្ថបទ!`,
    body_en: `## Khmer Spelling & Essay Outlining Drills
Correct frequent academic spelling traps (វិទ្យាសាស្ត្រ, បរិស្ថាន, អភិវឌ្ឍ vs អភិវឌ្ឍន៍) and order essay transitions.`,
  },
  {
    id: "les-g8-khmer-u4-exam",
    grade: 8,
    sort_order: 16,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ ភាសាខ្មែរទូទៅ",
    title_en: "Grade 8 Khmer Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ១–៤ ៖ អំណាន-ខណ្ឌសញ្ញា រឿងទុំទាវ-បទពាក្យ ៨ បាលី-សំស្ក្រឹត-ល្បះ និងតែងសេចក្តីពន្យល់",
    summary_en: "Grade 8 Khmer final capstone integrating nonfiction reading, Tum Teav, 8-syllable poetics, grammar/loanwords, and explanatory writing",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-u4-exam" },
    body_km: `## ១. ផែនទីរំលឹកភាសាខ្មែរថ្នាក់ទី ៨ (ទាំង ៤ ជំពូក)
1. **អំណាន-ជីវប្រវត្តិ-ខណ្ឌសញ្ញា៖** គំនិតធំ, ការពិត vs មតិ, សម្តេច ជួន ណាត & ក្រម ង៉ុយ, ឧបមាន vs រូបារម្មណ៍, ។ ៗ ៖ «» ៘។
2. **អក្សរសិល្ប៍-កំណាព្យ៖** រឿងទុំទាវ (ភិក្ខុសោម ១៩១៥), បទពាក្យ ៨ (៤×៨) vs បទពង្សាវតារ (២×៨)។
3. **វេយ្យាករណ៍ & បាលី-សំស្ក្រឹត៖** គុណនាមក្រោយនាម, កិរិយា-ឈ្នាប់, ល្បះទោល-ផ្សំ-ប្រកប, សំស្ក្រឹត (*ឫ ក្ស ស្ត្រ រ*) vs បាលី។
4. **សំណេរ៖** ពិពណ៌នា (វិញ្ញាណ ៥), រៀបរាប់ (ពេលវេលា), ពន្យល់សុភាសិត (ន័យត្រង់-ធៀប+ឧទាហរណ៍) និងលិខិតរដ្ឋបាល។`,
    body_en: `## Grade 8 Khmer Final Exam
Comprehensive review preparing students seamlessly for Grade 9 Khmer Literature and the Brevet examination.`,
  },

  // ============================================================================
  // GRADE 8 ENGLISH — UNIT 1: ROUTINES, PRESENT TENSES & MARKET QUANTIFIERS
  // ============================================================================
  {
    id: "les-g8-eng-03",
    grade: 8,
    sort_order: 1,
    title_km: "បច្ចុប្បន្នកាលធម្មតា ទល់នឹង កំពុងបន្ត (Present Simple vs Continuous)",
    title_en: "Present Simple vs. Present Continuous",
    summary_km: "MoEYS Units 1–3 (A New Classmate, New Routines, Morning Ceremony) ៖ ទម្លាប់ប្រចាំថ្ងៃ vs សកម្មភាពកំពុងកើតឡើងនៅពេលនិយាយ",
    summary_en: "MoEYS Units 1–3: Daily school routines & adverbs of frequency vs actions happening right now at the moment of speech",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Units 1–3)
- បែងចែកភាពខុសគ្នារវាង **Present Simple** (ទម្លាប់ប្រចាំថ្ងៃ, ការពិតទូទៅ) និង **Present Continuous** (សកម្មភាពកំពុងកើតឥឡូវនេះ)។
- ប្រើប្រាស់កិរិយាសព្ទជំនួយ **do / does** និង **am / is / are** បានត្រឹមត្រូវ។

## ២. ក្បួនវេយ្យាករណ៍ស្នូល (Core Rules)
1. **Present Simple ($\\text{S} + \\mathbf{V_1} / \\mathbf{V_{s/es}}$):**
   - ប្រើសម្រាប់ទម្លាប់ កាលវិភាគ ឬការពិត (*always, usually, often, sometimes, every morning*).
   - ប្រធានឯកវចនៈបុរសទី ៣ (**He / She / It / Dara**): ថែម **-s / -es** (*goes, washes, studies*), បដិសេធប្រើ **doesn't + V1**, សំណួរប្រើ **Does + S + V1?**។
2. **Present Continuous ($\\text{S} + \\mathbf{am / is / are} + \\mathbf{V\\text{-ing}}$):**
   - ប្រើសម្រាប់សកម្មភាពកំពុងកើត **now, right now, at the moment, Look!, Listen!**។
   - ក្បួនថែម **-ing**: លុប **-e** ចុង (*write → writing*), គុណទ្វេព្យញ្ជនៈចុង (*sit → sitting, run → running*)។
3. **State Verbs (មិននិយមប្រើក្នុង V-ing):** *like, love, know, want, understand, need* (ឧ. *"I know the new classmate"*, មិនមែន *am knowing* ទេ)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** *"Every Monday at 7:00 AM, students **sing** the national anthem."* (ទម្លាប់ = Present Simple)
- **Medium:** *"Listen! Our new classmate **is introducing** himself to Grade 8A right now."* (កំពុងកើត = Present Continuous)
- **Advanced (Contrast):** *"Nary usually **walks** to school, but today she **is riding** her brother's bicycle because it **is raining**."*

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ខុស:** ❌ *"She **playing** badminton now."* (ភ្លេចកិរិយាសព្ទ **is**) $\\rightarrow$ **ត្រូវ:** ✅ *"She **is playing** badminton now."*
- **ខុស:** ❌ *"Does Sokha **walks** to school?"* $\\rightarrow$ **ត្រូវ:** ✅ *"Does Sokha **walk** to school?"*

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Cambodian School Context)
ប្រើសម្រាប់រៀបរាប់ពិធីគោរពទង់ជាតិពេលព្រឹក ការស្វាគមន៍សិស្សថ្មី និងការពិពណ៌នារូបភាពក្នុងថ្នាក់រៀន។`,
    body_en: `## Present Simple vs. Present Continuous (MoEYS Units 1–3)
Contrasts daily routines & frequency markers (always/usually + V1/Vs) against ongoing actions right now (am/is/are + V-ing) and non-continuous stative verbs.`,
  },
  {
    id: "les-g8-eng-04",
    grade: 8,
    sort_order: 2,
    title_km: "អាហារ ផ្សារខ្មែរ និងពាក្យបរិមាណ (How Many / How Much / Some / Any)",
    title_en: "Food, Shopping & Quantifiers (How Many / How Much)",
    summary_km: "MoEYS Units 7 & 9 (Yum, Yum, Yum!, We All Love to Shop) ៖ នាមរាប់បាន នាមរាប់មិនបាន និងសំណួរទិញទំនិញ",
    summary_en: "MoEYS Units 7 & 9: Countable vs uncountable food nouns, How many vs How much, and some/any in Cambodian market dialogues",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Units 7 & 9)
- បែងចែក **Countable Nouns** (នាមរាប់បាន មានឯកវចនៈ និងពហុវចនៈ) និង **Uncountable Nouns** (នាមរាប់មិនបាន គ្មានទម្រង់ពហុវចនៈ '-s')។
- សួរ និងឆ្លើយអំពីបរិមាណ និងតម្លៃនៅផ្សារដោយប្រើ **How many**, **How much**, **some**, **any**, និង **a lot of**។

## ២. ក្បួនវេយ្យាករណ៍ស្នូល (Core Rules)
1. **Countable vs. Uncountable Nouns:**
   - **Countable (រាប់បាន):** *mango/mangoes, banana/bananas, egg/eggs, notebook/notebooks, riel* $\\rightarrow$ សួរដោយ **How many + Plural Noun?** (*"How many bananas would you like?"*)
   - **Uncountable (រាប់មិនបាន — រាវ/ម្សៅ/សាច់):** *rice, water, sugar, fish sauce, pork, bread, money* $\\rightarrow$ សួរដោយ **How much + Uncountable Noun?** (*"How much rice do we need?"* និងសួរតម្លៃ *"How much does it cost?"*)
2. **Some vs. Any:**
   - **Some:** ប្រើក្នុង **ល្បះស្រប (+)** និង **សំណួរអញ្ជើញ/ស្នើសុំគួរសម** (*"Would you like **some** green tea?"*).
   - **Any:** ប្រើក្នុង **ល្បះបដិសេធ (-)** និង **សំណួរព័ត៌មាន (?)** (*"We don't have **any** sugar." / "Do you have **any** mangoes?"*).

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** *"**How many** notebooks do you have?" — "I have twelve notebooks."*
- **Medium:** *"**How much** water is left in the bottle?" — "There is **some** water, not much."*
- **Advanced (Market Dialogue):** *"Seller: Good morning! **How many** mangoes would you like? Buyer: Four, please. Do you have **any** sticky rice? Seller: Yes, **a lot of** sticky rice! **How much** would you like?"*

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ខុស:** ❌ *"I bought three **rices** and two **sugars**."* $\\rightarrow$ **ត្រូវ:** ✅ *"three **kilos of rice**"* / *"two **bags of sugar**"* (ប្រើឯកតាវាស់សម្រាប់នាមរាប់មិនបាន!)
- **ខុស:** ❌ *"**How many** money do you have?"* $\\rightarrow$ **ត្រូវ:** ✅ *"**How much** money do you have?"* ('money' ជានាមរាប់មិនបាន; 'riels' ឬ 'dollars' រាប់បាន)

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Cambodian Market Context)
ជួយសិស្សទិញម្ហូបអាហារ បន្លែ ផ្លែឈើ សម្លៀកបំពាក់ និងនិយាយសុំជំនួយជាភាសាអង់គ្លេសប្រកបដោយសុជីវធម៌។`,
    body_en: `## Food, Shopping & Quantifiers (MoEYS Units 7 & 9)
Distinguishes countable plural items (How many) from mass nouns and prices (How much), plus affirmative/polite-offer some versus negative/question any.`,
  },
  {
    id: "les-g8-eng-04-p1",
    grade: 8,
    sort_order: 3,
    title_km: "លំហាត់អនុវត្ត ៖ កាលបច្ចុប្បន្ន និងពាក្យបរិមាណ",
    title_en: "Practice: Everyday Routines & Market Quantifiers",
    summary_km: "អនុវត្តការជ្រើសរើស Present Simple vs Continuous និងការប្រើ How many / How much / some / any ក្នុងស្ថានភាពពិត",
    summary_en: "Apply Present Simple vs Continuous tense cues and choose accurate quantifiers in market shopping scenarios",
    xp_reward: 30,
    estimated_minutes: 14,
    lessonType: "practice",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-04-p1" },
    body_km: `## ១. តារាងពិនិត្យរហ័ស (Unit 1 Drill Matrix)
| ប្រភេទល្បះ | ពាក្យគន្លឹះ (Signal Words) | រូបមន្តត្រឹមត្រូវ |
| :--- | :--- | :--- |
| **Daily Routine** | *always, every day, on Mondays* | $\\text{S} + V_1 / V_{s/es}$ (Does/Do?) |
| **Happening Now** | *now, right now, Look!, Listen!* | $\\text{S} + am/is/are + V\\text{-ing}$ |
| **Countable Plural** | *mangoes, boats, books, eggs* | **How many** + Plural? |
| **Uncountable / Price** | *rice, sugar, water, money, cost* | **How much** + Noun? |`,
    body_en: `## Practice Drills: Unit 1 Grammar
Quick decision matrix for matching time cues to present tenses and noun types to quantifiers.`,
  },
  {
    id: "les-g8-eng-u1-exam",
    grade: 8,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ទម្លាប់ សកម្មភាពកំពុងកើត និងផ្សារ",
    title_en: "Unit 1 Assessment: Present Tenses & Quantifiers",
    summary_km: "ត្រួតពិនិត្យសមត្ថភាពគ្រប់ជ្រុងជ្រោយលើ Units 1–3, 7, 9 ៖ Present Simple vs Continuous, State Verbs និង How many/much",
    summary_en: "Unit 1 mastery check covering present tense contrasts, spelling rules, countable vs uncountable nouns, and polite offers",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-u1-exam" },
    body_km: `## ១. ចំណុចស្នូលសម្រាប់វិញ្ញាសាជំពូកទី ១
- បែងចែកកាល **Present Simple** (ទម្លាប់ + ស្ថានភាពអចិន្ត្រៃយ៍) ទល់នឹង **Present Continuous** (កំពុងកើតឥឡូវ)។
- កុំប្រើ V-ing ជាមួយ State Verbs (*know, want, like*)។
- ប្រើ **How many + plural** / **How much + mass/price**; ប្រើ **some** សម្រាប់ល្បះស្រប & ការអញ្ជើញ (*Would you like some...?*) និង **any** សម្រាប់បដិសេធ & សំណួរទូទៅ។`,
    body_en: `## Unit 1 Assessment Focus
Integrates present tense selection, third-person -s/-es accuracy, and quantifier usage in real-life dialogues.`,
  },

  // ============================================================================
  // GRADE 8 ENGLISH — UNIT 2: PRACTICE & ASSESSMENT (les-g8-eng-01, 02 IN humanities.ts)
  // ============================================================================
  {
    id: "les-g8-eng-02-p1",
    grade: 8,
    sort_order: 7,
    title_km: "លំហាត់អនុវត្ត ៖ កិរិយាសព្ទអតីតកាល និងដំបូន្មាន Modals",
    title_en: "Practice: Irregular Past Narratives & Health Advice Modals",
    summary_km: "ហ្វឹកហាត់បំបែក Irregular Verbs (V1 ↔ V2), did/didn't + V1 និងបែងចែក mustn't vs don't have to vs should",
    summary_en: "Drill irregular past verb transforms, negative/question restoration to V1, and choosing between should, mustn't, and don't have to",
    xp_reward: 30,
    estimated_minutes: 15,
    lessonType: "practice",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-02-p1" },
    body_km: `## ១. បញ្ជីកិរិយាសព្ទមិនទៀងទាត់ MoEYS និងក្បួន Modals
- **គូ V1 → V2 សំខាន់ៗ:** *go → went, buy → bought, bring → brought, teach → taught, catch → caught, leave → left, feel → felt, sleep → slept, drink → drank, swim → swam*។
- **ការកែល្បះខុស:** ក្រោយ *didn't / did / should / must / can* ត្រូវប្រើកិរិយាសព្ទដើម **V1** ជានិច្ច!
- **សីលធម៌ និងសុខភាព (Unit 10–11):**
  - ដំបូន្មានល្អ = **should**; ដំបូន្មានមិនគួរធ្វើ = **shouldn't**
  - ហាមដាច់ខាត = **mustn't**; មិនចាំបាច់ធ្វើ = **don't have to**`,
    body_en: `## Practice Drills: Past Simple & Modal Verbs
Hands-on transformation exercises on irregular past forms and modal meaning distinctions.`,
  },
  {
    id: "les-g8-eng-u2-exam",
    grade: 8,
    sort_order: 8,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ អតីតកាល និង Modal Verbs",
    title_en: "Unit 2 Assessment: Past Simple & Modal Auxiliaries",
    summary_km: "វាយតម្លៃសមត្ថភាព Units 4–6, 8, 10–11 ៖ ដំណើរកម្សាន្តអតីតកាល វេយ្យាករណ៍ didn't + V1 និងការប្រើ Modals ត្រឹមត្រូវ",
    summary_en: "Unit 2 assessment covering family trip narratives in Past Simple and accurate selection of can, must, have to, mustn't, and should",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-u2-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យវិញ្ញាសាជំពូកទី ២
- បម្លែងល្បះស្រប V2 ទៅជាបដិសេធ ('didn't + V1') និងសំណួរ ('Did + S + V1?') ឬ 'was/were'។
- ជ្រើសរើស Modal សមស្របតាមបរិបទ៖ សមត្ថភាព (**can**), ដំបូន្មាន (**should/shouldn't**), ច្បាប់ដាច់ខាត/ហាម (**must/mustn't**), មិនចាំបាច់ (**don't have to**)។`,
    body_en: `## Unit 2 Assessment Focus
Integrates irregular Past Simple grammar accuracy with modal verb semantics in health, family, and traffic contexts.`,
  },

  // ============================================================================
  // GRADE 8 ENGLISH — UNIT 3: HERITAGE COMPARISONS & GIVING DIRECTIONS
  // ============================================================================
  {
    id: "les-g8-eng-05",
    grade: 8,
    sort_order: 9,
    title_km: "ប្រាសាទបុរាណ និងការប្រៀបធៀប (Comparatives & Superlatives)",
    title_en: "Comparatives & Superlatives: Cambodian Heritage & Asia",
    summary_km: "MoEYS Units 13–15 (Traditional Temples, Beauty of Asia, Love & Music) ៖ -er/-est, more/most និងគុណនាមពិសេស",
    summary_en: "MoEYS Units 13–15: Comparing temples, lakes, and cities across Cambodia & Asia using -er/more...than and the -est/most...",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Units 13–15)
- បង្កើតទម្រង់ **Comparative** (ប្រៀបធៀបរបស់ ២) និង **Superlative** (ប្រៀបធៀបលើសគេទាំងអស់ ≥ ៣) សម្រាប់គុណនាមខ្លី វែង និងមិនទៀងទាត់។
- ពិពណ៌នាប្រាសាទបុរាណខ្មែរ (អង្គរវត្ត វត្តភ្នំ) បឹងទន្លេសាប និងទីក្រុងអាស៊ី (Senso-ji, Mekong) ជាភាសាអង់គ្លេស។

## ២. ក្បួនបង្កើត Comparative & Superlative
1. **គុណនាមខ្លី (1 syllable ឬ 2 syllables ចុះចុង '-y'):**
   - **Comparative:** $\\text{Adj-er} + \\mathbf{than}$ (*old $\\rightarrow$ older than*, *big $\\rightarrow$ bigger than*, *busy $\\rightarrow$ busier than*)
   - **Superlative:** $\\mathbf{the} + \\text{Adj-est}$ (*the oldest*, *the biggest*, *the busiest*)
2. **គុណនាមវែង (2+ syllables ដូចជា famous, peaceful, ancient, beautiful):**
   - **Comparative:** $\\mathbf{more} + \\text{Adj} + \\mathbf{than}$ (*more famous than*)
   - **Superlative:** $\\mathbf{the\ most} + \\text{Adj}$ (*the most famous*)
3. **គុណនាមមិនទៀងទាត់ (Irregular Adjectives):**
   - *good $\\rightarrow$ better $\\rightarrow$ the best*
   - *bad $\\rightarrow$ worse $\\rightarrow$ the worst*
   - *far $\\rightarrow$ farther/further $\\rightarrow$ the farthest/furthest*

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** *"Wat Phnom is **older than** many modern buildings in Phnom Penh."*
- **Medium:** *"Tonle Sap is **the largest** freshwater lake in Southeast Asia."*
- **Advanced:** *"Angkor Wat is **more famous than** any other Khmer monument and represents **the best** classical Khmer architecture in the world."*

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ខុស:** ❌ *"more better"* ឬ *"the most biggest"* (ប្រើ **more/most** ជាន់លើ **-er/-est**!) $\\rightarrow$ **ត្រូវ:** ✅ *"better"*, *"the biggest"*។
- **ខុស:** ❌ *"Angkor Wat is oldest temple in Siem Reap."* (ភ្លេចពាក្យ **the**) $\\rightarrow$ **ត្រូវ:** ✅ *"**the** oldest temple"*។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Heritage & Tourism)
ប្រើដើម្បីណែនាំភ្ញៀវទេសចរ និងប្រៀបធៀបសំណង់វប្បធម៌ ភ្នំ ទន្លេ និងសិល្បៈតន្ត្រីក្នុងតំបន់អាស៊ាន។`,
    body_en: `## Comparatives & Superlatives (MoEYS Units 13–15)
Master regular (-er/-est, y -> ier/iest, CVC doubling), multi-syllable (more/the most), and irregular (good/better/best, bad/worse/worst) comparison forms.`,
  },
  {
    id: "les-g8-eng-06",
    grade: 8,
    sort_order: 10,
    title_km: "ទីតាំង ការប្រាប់ទិសដៅ និងម៉ោងពេល (Directions, Prepositions & Time)",
    title_en: "Prepositions of Place, Directions & Time Expressions",
    summary_km: "MoEYS Units 16–19 (Water Festival Boats, Where Is It?, How Do We Get There?, What's the Time?) ៖ ការប្រាប់ផ្លូវ និងបុព្វបទ at/on/in",
    summary_en: "MoEYS Units 16–19: Giving street directions, spatial prepositions (opposite, between, next to), Water Festival scenes, and telling time with at/on/in",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Units 16–19)
- ប្រាប់ទីតាំងលើផែនទីដោយប្រើ **next to, opposite / across from, between ... and, behind, in front of, on the corner**។
- ប្រាប់ទិសដៅផ្លូវ (Imperatives): **Go straight ahead, Turn left/right at the traffic lights, Cross the bridge**។
- ប្រើបុព្វបទពេលវេលា **at / on / in** និងអានម៉ោង (*half past, quarter to/past*) បានត្រឹមត្រូវ។

## ២. ក្បួនស្នូល ៖ ទីតាំង ផ្លូវ និងម៉ោង
1. **Giving Directions & Asking the Way:**
   - Question: *"Excuse me, how do I get to the Royal Palace?"* / *"Could you tell me the way to the pagoda?"*
   - Answer: *"Go straight along Norodom Boulevard, then turn left at the second street. It is **opposite** the park."*
2. **Prepositions of Place (ទីតាំង):**
   - **between A and B** (នៅចន្លោះទីកន្លែង ២); **opposite / across from** (នៅទល់មុខផ្លូវ); **next to** (នៅជាប់)។
3. **Time Prepositions Triangle ('at' < 'on' < 'in'):**
   - **at** + ម៉ោងជាក់លាក់ / ពេលថ្ងៃត្រង់/យប់ (*at 7:30 AM, at noon, at night, at quarter past two*)
   - **on** + ថ្ងៃសប្តាហ៍ / កាលបរិច្ឆេទ (*on Monday, on November 9, on Water Festival Day*)
   - **in** + ខែ រដូវ ឆ្នាំ ពេលព្រឹក/រសៀល (*in November, in the rainy season, in 2026, in the morning*)

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** *"The boat races start **at** 1:30 PM (half past one) **on** Friday **in** November."*
- **Medium:** *"The post office is **between** the school **and** the clinic, right **across from** the central market."*
- **Advanced:** *"To see the Dragon Boats at Chaktomuk River, go straight down Street 154, turn right onto Sisowath Quay, and the riverside park is on your left."*

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ខុស:** ❌ *"My English class starts **in** 8:00 AM **at** Monday."* $\\rightarrow$ **ត្រូវ:** ✅ *"**at** 8:00 AM **on** Monday."*
- **ប្រយ័ត្ន៖** **in front of** = នៅខាងមុខ (បែរទៅទិសដូចគ្នា ឬគ្មានផ្លូវកាត់); **opposite / across from** = នៅទល់មុខគ្នាឆ្លងផ្លូវ!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Navigation & Civic Life)
ជួយសិស្សអានផែនទីទីក្រុង ប្រាប់ផ្លូវក្នុងព្រះរាជពិធីបុណ្យអុំទូក និងរៀបចំកាលវិភាគប្រឡង។`,
    body_en: `## Directions, Place Prepositions & Time Expressions (MoEYS Units 16–19)
Combines street-navigation imperatives and map prepositions with the at/on/in time pyramid and clock expressions.`,
  },
  {
    id: "les-g8-eng-06-p1",
    grade: 8,
    sort_order: 11,
    title_km: "លំហាត់អនុវត្ត ៖ ការប្រៀបធៀប និងការប្រាប់ទិសដៅលើផែនទី",
    title_en: "Practice: Heritage Comparisons & Map Navigation",
    summary_km: "ហ្វឹកហាត់បង្កើតប្រយោគ Comparative/Superlative ប្រាសាទកម្ពុជា និងអានផែនទីជាមួយ at/on/in និងទីតាំង",
    summary_en: "Guided comparison transformations for Cambodian/Asian landmarks plus step-by-step map direction and time preposition exercises",
    xp_reward: 30,
    estimated_minutes: 15,
    lessonType: "practice",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-06-p1" },
    body_km: `## ១. តារាងអនុវត្តរហ័ស (Unit 3 Practice Check)
- **១ ព្យាង្គ CVC (big/hot):** double consonant + '-er/-est' (*bigger, the hottest*)
- **ចុះចុង '-y' (busy/happy):** '-ier/-iest' (*busier, the happiest*)
- **ពាក្យវែង (peaceful/beautiful):** 'more ... than' / 'the most ...'
- **at / on / in:** *at 6:45 (quarter to seven)* | *on 15 May* | *in 1953 / in the afternoon*`,
    body_en: `## Practice Drills: Unit 3 Comparison & Navigation
Targeted drills combining adjective comparison rules, irregulars, street directions, and time prepositions.`,
  },
  {
    id: "les-g8-eng-u3-exam",
    grade: 8,
    sort_order: 12,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ ការប្រៀបធៀប និងការប្រាប់ផ្លូវ",
    title_en: "Unit 3 Assessment: Comparisons & Giving Directions",
    summary_km: "វាយតម្លៃ Units 13–19 ៖ ប្រៀបធៀបទីតាំងប្រវត្តិសាស្ត្រ ប្រាប់ទិសដៅ និងបុព្វបទ at/on/in",
    summary_en: "Unit 3 checkpoint covering heritage comparatives/superlatives, map navigation, clock reading, and at/on/in accuracy",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-u3-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យវិញ្ញាសាជំពូកទី ៣
- ត្រួតពិនិត្យ **Comparative vs Superlative** កុំឱ្យប្រើ 'more' ជាន់ជាមួយ '-er' ឬភ្លេច 'the'។
- អានផែនទីដោយបែងចែក **between A and B**, **opposite**, **next to** និងជ្រើសបុព្វបទពេលវេលា **at / on / in** ឱ្យត្រូវតាមខ្នាតពេល។`,
    body_en: `## Unit 3 Assessment Focus
Evaluates accurate comparison grammar, navigation prepositions, and time phrases in Cambodian contexts.`,
  },

  // ============================================================================
  // GRADE 8 ENGLISH — UNIT 4: FUTURE FORMS, WH-QUESTIONS & READING MASTERY
  // ============================================================================
  {
    id: "les-g8-eng-07",
    grade: 8,
    sort_order: 13,
    title_km: "អនាគតកាល ៖ Will, Going to និងគម្រោងកំណត់ច្បាស់ (Future Forms)",
    title_en: "Talking About the Future: Will, Going to & Arrangements",
    summary_km: "MoEYS Units 20–21 (A Look into the Future, Future Arrangements) ៖ ការទស្សន៍ទាយ គម្រោងទុកជាមុន និងការណាត់ជួប",
    summary_en: "MoEYS Units 20–21: Contrasting will/won't predictions, be going to intentions, and Present Continuous for fixed future arrangements",
    xp_reward: 42,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Units 20–21)
- បែងចែកទម្រង់អនាគតទាំង ៣ ក្នុង MoEYS ថ្នាក់ទី ៨ ៖ **will / won't**, **be going to**, និង **Present Continuous with future time**។
- សរសេរការទស្សន៍ទាយអំពីអនាគតកម្ពុជា និងគម្រោងណាត់ជួបច្បាស់លាស់។

## ២. ក្បួនប្រើប្រាស់ទម្រង់អនាគតទាំង ៣
1. **Will / Won't ($\\text{S} + \\text{will / won't} + \\mathbf{V_1}$):**
   - **ការទស្សន៍ទាយទូទៅ / គំនិត (*think, believe, probably, in 2040*):** *"In 2040, Oudong cycling trails **will be** greener and safer."*
   - **ការសម្រេចចិត្តភ្លាមៗ (Instant Decision):** *"The classroom is hot — I **will open** the window!"*
2. **Be going to ($\\text{S} + \\text{am/is/are} + \\text{going to} + \\mathbf{V_1}$):**
   - **គម្រោងទុកជាមុន / ចេតនា (Prior Plan/Intention):** *"Sokha **is going to study** engineering after high school."*
   - **ការទស្សន៍ទាយមានភស្តុតាងជាក់ស្តែង:** *"Look at those dark rain clouds! It **is going to rain** soon."*
3. **Present Continuous for Fixed Future Arrangements (Unit 21):**
   - **ការណាត់ជួប ឬកម្មវិធីកំណត់ម៉ោង និងទីកន្លែងរួចរាល់:** *"We **are visiting** the National Museum at 9:00 AM tomorrow (we already booked tickets)."*

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** *"I **am going to visit** my uncle in Battambang this weekend."* (គម្រោងទុកមុន)
- **Medium:** *"I think electric buses **will reduce** traffic pollution in Phnom Penh."* (ការទស្សន៍ទាយដោយ 'I think')
- **Advanced (All 3 Contrasted):** *"Look! The bus **is leaving** at 6:30 AM tomorrow (fixed schedule/arrangement); we **are going to bring** water bottles (intention), and I'm sure we **will have** a great time (prediction)!"*

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ខុស:** ❌ *"She **will going** to Battambang tomorrow."* $\\rightarrow$ **ត្រូវ:** ✅ *"She **will go**"* ឬ *"She **is going to go**"* (មិនអាចប្រើ 'will' ជាមួយ 'going' ដោយគ្មាន 'be' ទេ)។
- **ខុស:** ❌ *"Will he **comes** tomorrow?"* $\\rightarrow$ **ត្រូវ:** ✅ *"Will he **come** tomorrow?"* (ក្រោយ 'will' ប្រើ V1 ជានិច្ច)។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Career & Civic Planning)
ប្រើសម្រាប់សរសេរគម្រោងសិក្សា STEM រៀបចំដំណើរទស្សនកិច្ចសិក្សា និងពិពណ៌នាអនាគតបៃតងនៅកម្ពុជា។`,
    body_en: `## Talking About the Future (MoEYS Units 20–21)
Differentiates predictions & spontaneous decisions (will/won't + V1), prior intentions & evidence-based predictions (be going to + V1), and fixed diary arrangements (Present Continuous).`,
  },
  {
    id: "les-g8-eng-08",
    grade: 8,
    sort_order: 14,
    title_km: "រចនាសម្ព័ន្ធសំណួរ Wh- និងយុទ្ធសាស្ត្រអានអត្ថបទ (Units 22–24)",
    title_en: "Wh-Questions, Auxiliaries & Reading Comprehension",
    summary_km: "MoEYS Units 22–24 (What Are They Doing?, When Does It Happen?, Why So Many Questions?) ៖ ក្បួនបង្កើតសំណួរ និងការអានយល់ន័យ",
    summary_en: "MoEYS Units 22–24: Accurate Wh-question word order (QUASM), matching auxiliaries across tenses, and skimming/scanning reading passages",
    xp_reward: 42,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Units 22–24)
- បង្កើតសំណួរ **Wh-** បានត្រឹមត្រូវតាមរូបមន្ត **Q-A-S-M** (*Question Word + Auxiliary + Subject + Main Verb*)។
- បែងចែកមុខងាររបស់ **Who, What, Where, When, Why, How, How often, How long**។
- អនុវត្តបច្ចេកទេស **Skimming** (អានរហ័សរកគំនិតធំ) និង **Scanning** (ស្វែងរកព័ត៌មានលម្អិតជាក់លាក់) លើអត្ថបទ MoEYS។

## ២. រូបមន្តសំណួរ QUASM & Subject Questions
$$\\mathbf{Q}\\text{uestion word} + \\mathbf{A}\\text{uxiliary} + \\mathbf{S}\\text{ubject} + \\mathbf{M}\\text{ain verb}?$$
1. **Present Simple Question:** *"**Where does** Aunt Sokna **buy** vegetables?"* (ប្រើ 'do/does' + V1)
2. **Present Continuous Question (Unit 22):** *"**What are** the students **doing** in the science lab?"* (ប្រើ 'am/is/are' + V-ing)
3. **Past Simple Question:** *"**When did** the boat arrive at Kratie?"* (ប្រើ 'did' + V1)
4. **Future Question:** *"**Why will** they **plant** trees tomorrow?"* (ប្រើ 'will' + V1)
5. **ករណីពិសេស — Subject Question (Who/What ដើរតួជាប្រធាន):**
   - មិនថែម 'do/does/did' ទេ! ឧ. *"**Who teaches** Grade 8 English?"* (*Mr. Vibol teaches it.*)

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** *"**How often** do you practice English reading?" — "Three times a week."*
- **Medium:** *"**Why did** Dara stay home yesterday?" — "Because he had a headache."*
- **Advanced (Reading Comprehension + Question Match):**
  - Passage: *"Every morning at 5:30 AM, Aunt Sokna sweeps the courtyard, boils water for tea, and prepares rice before her children wake up for school."*
  - *Question:* *"**What time does** Aunt Sokna start her morning chores?"* $\\rightarrow$ *Scan target: **5:30 AM**.*

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ខុស:** ❌ *"**Where you went** yesterday?"* (ភ្លេចកិរិយាសព្ទជំនួយ **did**!) $\\rightarrow$ **ត្រូវ:** ✅ *"**Where did you go** yesterday?"*
- **ខុស:** ❌ *"**Why they are** laughing?"* (ភ្លេចប្តូរទីតាំង Auxiliary មុខ Subject) $\\rightarrow$ **ត្រូវ:** ✅ *"**Why are they** laughing?"*

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Academic Reading & Interviews)
ផ្តល់គ្រឹះដល់សិស្សថ្នាក់ទី ៨ សម្រាប់សម្ភាសន៍ ការអានសៀវភៅស្រាវជ្រាវ និងការឆ្លើយសំណួរអត្ថបទប្រឡងឌីប្លូមថ្នាក់ទី ៩។`,
    body_en: `## Wh-Questions & Reading Mastery (MoEYS Units 22–24)
Teaches Q-A-S-M auxiliary inversion across Present Simple, Continuous, Past Simple, and Future tenses, plus subject questions and skimming/scanning comprehension.`,
  },
  {
    id: "les-g8-eng-08-p1",
    grade: 8,
    sort_order: 15,
    title_km: "លំហាត់អនុវត្ត ៖ អនាគតកាល និងការបង្កើតសំណួរ Wh-",
    title_en: "Practice: Future Forms & Question Transformation Lab",
    summary_km: "ហ្វឹកហាត់ជ្រើសរើស will / going to / Present Continuous និងបម្លែងចម្លើយទៅជាសំណួរ Q-A-S-M",
    summary_en: "Hands-on drills selecting future forms by evidence/context and converting target answers into grammatically inverted Wh-questions",
    xp_reward: 35,
    estimated_minutes: 15,
    lessonType: "practice",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-08-p1" },
    body_km: `## ១. ក្បួនកាត់សេចក្តីរហ័ស (Future & Question Lab)
- **Future Clue:** 'Look at those clouds!' $\\rightarrow$ 'is going to rain' (ភស្តុតាងភ្នែកឃើញ); 'I think / in 2050' $\\rightarrow$ 'will' (គំនិត/ទស្សន៍ទាយ); 'bought tickets / meeting at 3 PM' $\\rightarrow$ 'is/are + V-ing' (ការណាត់ច្បាស់)។
- **QUASM Check:** ប្រយ័ត្នលំដាប់ **Wh- + (do/does/did/is/are/will) + Subject + Verb**។`,
    body_en: `## Practice Drills: Future Forms & Wh-Inversion
Rapid decision drills pairing contextual cues to future forms and checking Q-A-S-M question word order.`,
  },
  {
    id: "les-g8-eng-u4-exam",
    grade: 8,
    sort_order: 16,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ ភាសាអង់គ្លេសទូទៅ",
    title_en: "Grade 8 English Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាសំយោគ Units 1–24 ៖ Present Simple/Continuous, Quantifiers, Past Simple, Modals, Comparatives, Prepositions, Future & Wh-Questions",
    summary_en: "Comprehensive Grade 8 capstone synthesizing all 4 MoEYS units from present habits and market quantifiers to future plans and reading comprehension",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-u4-exam" },
    body_km: `## ១. ផែនទីរំលឹកភាសាអង់គ្លេសថ្នាក់ទី ៨ (MoEYS Units 1–24)
1. **Unit 1 (Present & Quantifiers):** Daily habits ('V1/Vs') vs happening now ('am/is/are + V-ing'); 'How many' (countable) vs 'How much' (uncountable/price); 'some' vs 'any'.
2. **Unit 2 (Past Simple & Modals):** Irregular V2 ('went, bought, took') + 'didn't/did + V1'; 'should' (advice), 'mustn't' (forbidden), 'don't have to' (optional).
3. **Unit 3 (Comparisons & Directions):** '-er/more...than', 'the -est/most...', 'good/better/best'; 'opposite, between, next to', time 'at/on/in'.
4. **Unit 4 (Future & Questions):** 'will' (prediction) vs 'going to' (plan/evidence) vs 'Present Continuous' (arrangement); 'Q-A-S-M' Wh-questions & reading scan.`,
    body_en: `## Grade 8 English Final Comprehensive Exam
Complete synthesis preparing lower secondary students for Grade 9 Brevet English.`,
  },

  // ============================================================================
  // GRADE 8 ICT — UNIT 1: WORD PROCESSING, TABLES & DOCUMENT SECURITY
  // ============================================================================
  {
    id: "les-g8-ict-03",
    grade: 8,
    sort_order: 1,
    title_km: "ការរចនាឯកសារ Word ៖ WordArt, ជួរឈរ និង Header/Footer",
    title_en: "Word Processing: WordArt, Columns & Headers/Footers",
    summary_km: "MoEYS ICT Ch. 1 (មេរៀនទី ១–២) ៖ ការបង្កើតចំណងជើង WordArt ការបែងចែកកថាខណ្ឌជាជួរឈរ និងការដាក់លេខទំព័រ",
    summary_en: "MoEYS Ch. 1: WordArt titles, multi-column newspaper layouts, paragraph spacing, and automatic Headers/Footers with page numbers",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 1)
- រចនាចំណងជើងទាក់ទាញដោយ **WordArt** (Insert → WordArt) និងកែពណ៌ផ្ទៃអក្សរ។
- បែងចែកអត្ថបទជា **Columns** (២ ឬ ៣ ជួរឈរដូចកាសែតសាលា) និងដាក់ **Drop Cap** លើអក្សរដើម។
- បន្ថែម **Header** (ក្បាលទំព័រ), **Footer** (ជើងទំព័រ), និង **Page Number** (លេខទំព័រស្វ័យប្រវត្តិ)។

## ២. បច្ចេកទេសរៀបចំឯកសារកម្រិតមធ្យម (Core Tools)
1. **Header & Footer (Insert Tab):**
   - អ្វីដែលសរសេរក្នុង Header/Footer នឹងបង្ហាញលើ **គ្រប់ទំព័រ** ដោយស្វ័យប្រវត្តិ (ឧ. ឈ្មោះសាលា លេខទំព័រ Page 1 of 5)។
   - បន្ទាត់ខ័ណ្ឌអាចប្រើ **Different First Page** ដើម្បីលាក់លេខទំព័រលើទំព័រក្រប (Cover Page)។
2. **Multi-Column Layout (Layout Tab → Columns):**
   - ជ្រើសរើស **Two / Three Columns** បន្ទាប់ពី Select កថាខណ្ឌ (បើមិន Select វានឹងប្តូរឯកសារទាំងមូល!)។
3. **Line Spacing & Khmer Unicode:**
   - សម្រាប់ពុម្ពអក្សរខ្មែរ (Khmer OS Siemreap / Battambang) គួរកំណត់ **Line Spacing 1.15–1.5** ដើម្បីកុំឱ្យដាច់ជើងអក្សរ ឬវណ្ណយុត្តិខាងលើ-ខាងក្រោម។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** ដាក់ឈ្មោះ "ព្រឹត្តិបត្រសាលា" ដោយ Insert → WordArt និងតម្រឹមសងខាង **Justify (Ctrl + J)**។
- **Medium:** ដាក់ Header "វិទ្យាល័យព្រះស៊ីសុវត្ថិ" និង Footer មានលេខទំព័រស្វ័យប្រវត្តិ (Page Number → Bottom of Page)។
- **Advanced (Section Break):** ប្រើ **Layout → Breaks → Next Page** មុននឹងប្តូរទំព័រទី ៣ តែមួយពី **Portrait** (បញ្ឈរ) ទៅ **Landscape** (ផ្តេក) សម្រាប់ដាក់តារាងធំ!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **វាយលេខទំព័រដោយដៃ:** បើសរសេរលេខ ១ នៅជើងទំព័រដោយដៃ គ្រប់ទំព័រទាំងអស់នឹងចេញលេខ "១" ដូចគ្នា! ត្រូវប្រើ **Insert → Page Number** ជានិច្ច។
- **ចុច Enter ច្រើនដងដើម្បីឆ្លងទំព័រ:** ត្រូវប្រើ **Ctrl + Enter (Page Break)** ដើម្បីកុំឱ្យរអិលទំព័រពេលបន្ថែមអត្ថបទ។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (School Reports)
ជួយសិស្សរចនាព្រឹត្តិបត្រសាលា កំណត់ហេតុប្រជុំ និងសៀវភៅរាយការណ៍ស្រាវជ្រាវបានស្អាតតាមស្តង់ដារ MoEYS។`,
    body_en: `## Word Processing: WordArt, Columns & Headers/Footers
Covers MoEYS Ch. 1 tools: WordArt headings, newspaper Columns, automatic Page Numbers in Headers/Footers, Khmer-safe line spacing, and Page/Section Breaks.`,
  },
  {
    id: "les-g8-ict-04",
    grade: 8,
    sort_order: 2,
    title_km: "តារាង រូបភាព ការដាក់លេខសម្ងាត់ និងការបោះពុម្ព (Tables & Security)",
    title_en: "Tables, Image Editing, Password Protection & Printing",
    summary_km: "MoEYS ICT Ch. 1 (មេរៀនទី ៣–៥) ៖ Merge/Split Cells រូបភាព Wrap Text, Compress Picture, Encrypt Password និង Print A4",
    summary_en: "MoEYS Ch. 1 Lessons 3–5: Table Merge/Split & basic totals, Wrap Text & Compress Pictures, file password encryption, and A4 Print Preview",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 1)
- កែច្នៃតារាង៖ **Insert Table**, **Merge Cells** (បញ្ចូលក្រឡាច្រើនជា ១), **Split Cells** (ពុះក្រឡា ១ ជាច្រើន) និងតម្រឹមអក្សរកណ្តាលក្រឡា។
- គ្រប់គ្រងរូបភាព៖ **Text Wrapping** (In Front of Text / Square / Tight), កែពន្លឺ Brightness/Contrast និង **Compress Pictures** បន្ថយទំហំឯកសារ។
- ការពារឯកសារដោយលេខសម្ងាត់ (**Encrypt with Password**) និងពិនិត្យ **Print Preview (A4)** មុនបោះពុម្ព។

## ២. ក្បួនប្រើប្រាស់សំខាន់ៗ (Core Operations)
1. **Tables (តារាង):**
   - **Merge Cells:** បញ្ចូលក្រឡាជួរដេកលើគេ ដើម្បីធ្វើក្បាលតារាងធំតែមួយ (ឧ. "តារាងពិន្ទុថ្នាក់ ៨ក")។
   - **Split Cells:** បំបែកក្រឡាមួយទៅជា ២ ឬច្រើនជួរឈរ (ឧ. ពុះក្រឡា "ពិន្ទុ" ជា "ប្រុស | ស្រី")។
   - **Repeat Header Rows:** កំណត់ឱ្យក្បាលតារាងលេចឡើងឡើងវិញលើទំព័រថ្មី បើតារាងវែងឆ្លងទំព័រ។
2. **Images & Size Management:**
   - រូបភាពទើប Insert មិនអាចទាញផ្លាស់ទីសេរីបានទេ (In Line with Text) $\\rightarrow$ ប្តូរ **Wrap Text → Square / In Front of Text**!
   - **Compress Pictures:** បង្រួមទំហំ KB/MB នៃរូបភាពក្នុងឯកសារ ងាយស្រួលផ្ញើតាម Email ឬ Telegram។
3. **Password Protection & A4 Print (Ctrl + P):**
   - **File → Info → Protect Document → Encrypt with Password** (កុំភ្លេចលេខសម្ងាត់ បើភ្លេចគឺបើកលែងបាន!)។
   - **Page Setup:** កំណត់ Paper Size = **A4** (ស្តង់ដារកម្ពុជា, មិនមែន US Letter ទេ!) មុនចុច Print។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** Select ក្រឡា ៤ ជួរលើគេ → Right Click → **Merge Cells** ដើម្បីដាក់ចំណងជើងកណ្តាល។
- **Medium:** បង្រួមឯកសារ Word ២០ MB ដោយ Picture Format → **Compress Pictures (Email 96 ppi / Web 150 ppi)**។
- **Advanced:** មុន Print ចូល **Ctrl + P** ជ្រើស A4, Pages **1-3**, Double-Sided, និង **Save As PDF** ដើម្បីកុំឱ្យខូចពុម្ពអក្សរខ្មែរនៅម៉ាស៊ីនផ្សេង។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ទុកខ្នាតក្រដាស US Letter:** ពេល Print លើក្រដាស A4 នៅកម្ពុជា អាចកាត់ជើងទំព័រឬសល់គែមមិនស្មើ!
- **សរសេរឈ្មោះរក្សាទុកហើយភ្លេចកន្លែង៖** ប្រើ Ctrl + S រៀងរាល់ ៥ នាទី។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Office & School Documents)
សិស្សអាចបង្កើតតារាងកាលវិភាគសិក្សា ផ្ញើឯកសារ PDF មិនខូចពុម្ពខ្មែរ និងចាក់សោឯកសារសំខាន់។`,
    body_en: `## Tables, Image Editing, Password Protection & Printing
Master Merge/Split table cells, Wrap Text & Compress Pictures, Document Encryption, Cambodian A4 page setup, and PDF export to preserve Khmer Unicode fonts.`,
  },
  {
    id: "les-g8-ict-04-p1",
    grade: 8,
    sort_order: 3,
    title_km: "លំហាត់អនុវត្ត ៖ តារាង Word រូបភាព និងការរៀបចំបោះពុម្ព",
    title_en: "Practice: Word Tables, Picture Wrapping & A4 Setup",
    summary_km: "អនុវត្តជ្រើសឧបករណ៍ Word ត្រូវតាមស្ថានភាព ៖ Merge vs Split, Page Break vs Enter និង A4 vs Letter",
    summary_en: "Applied troubleshooting for multi-page Khmer Word documents, table merging/splitting, image compression, and A4 print prep",
    xp_reward: 30,
    estimated_minutes: 14,
    lessonType: "practice",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-04-p1" },
    body_km: `## ១. តារាងសម្រេចចិត្ត Word/Writer (Quick Fix Table)
| បញ្ហាជួបប្រទះ | ដំណោះស្រាយត្រឹមត្រូវ |
| :--- | :--- |
| រូបភាពរឹង ទាញមិនព្រមទៅទីតាំងថ្មី | Picture Format → **Wrap Text → Square / In Front of Text** |
| ចង់បូកបញ្ចូលក្រឡា ៣ ជាក្រឡាចំណងជើង ១ | Select ៣ ក្រឡា → **Merge Cells** |
| ឯកសារមានទំហំ 25 MB ផ្ញើមិនចូលអ៊ីមែល | **Compress Pictures** + ឬ Export **PDF** |
| ផ្ញើ .docx ទៅម៉ាស៊ីនផ្សេង ពុម្ពខ្មែររត់រាយ | **Save As PDF** (រក្សាប្លង់និងពុម្ពដូចដើម ១០០%) |`,
    body_en: `## Practice Drills: Document Layout & Formatting
Rapid troubleshooting guide pairing Word layout issues with the exact menu command.`,
  },
  {
    id: "les-g8-ict-u1-exam",
    grade: 8,
    sort_order: 4,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ការរចនា Word និងសុវត្ថិភាពឯកសារ",
    title_en: "Unit 1 Assessment: Word Processing & Document Security",
    summary_km: "វាយតម្លៃជំពូកទី ១ ៖ Header/Footer, Columns, Merge/Split Cells, Compress Pictures, Password Encryption & A4 Print",
    summary_en: "Unit 1 mastery exam testing multi-column Khmer formatting, table editing, image wrapping, file encryption, and A4 print setup",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-u1-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យវិញ្ញាសាជំពូកទី ១
- **Ctrl + Enter (Page Break):** ឆ្លងទំព័រស្អាត មិនរអិលទំព័រ។
- **Header/Footer & Page Number:** លេខទំព័រស្វ័យប្រវត្តិ (កុំវាយដៃ)។
- **Merge Cells vs Split Cells:** បញ្ចូលក្រឡាទល់នឹងបំបែកក្រឡា។
- **A4 & PDF:** ខ្នាតក្រដាស A4 និង Save As PDF ដើម្បីរក្សាអក្សរខ្មែរ។`,
    body_en: `## Unit 1 Assessment Focus
Synthesizes Word document layout, table management, image compression, encryption, and A4 printing.`,
  },

  // ============================================================================
  // GRADE 8 ICT — UNIT 2: SPREADSHEETS PRACTICE & EXAM (01 & 02 IN humanities.ts)
  // ============================================================================
  {
    id: "les-g8-ict-02-p1",
    grade: 8,
    sort_order: 7,
    title_km: "លំហាត់អនុវត្ត ៖ រូបមន្ត Excel/Sheets និងគំនូសតាងពិន្ទុ",
    title_en: "Practice: Student Gradebook Formulas & Chart Selection",
    summary_km: "ហ្វឹកហាត់គណនា =SUM, =AVERAGE, =MAX, =COUNT, =IF(>=50, \"Pass\", \"Fail\") និងការជ្រើស Chart ត្រឹមត្រូវ",
    summary_en: "Step-by-step practice solving gradebook calculations, error debugging (#NAME?, #DIV/0!), and matching datasets to Charts",
    xp_reward: 30,
    estimated_minutes: 15,
    lessonType: "practice",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-02-p1" },
    body_km: `## ១. លំហាត់សៀវភៅពិន្ទុសិស្ស (Classroom Gradebook)
- **តារាងគំរូ៖** A2 = "សុខា", B2 = 75 (គណិត), C2 = 85 (រូប), D2 = 80 (ខ្មែរ)
  - សរុប E2: **=SUM(B2:D2)** $\\rightarrow$ 240
  - មធ្យម F2: **=AVERAGE(B2:D2)** $\\rightarrow$ 80
  - លទ្ធផល G2: **=IF(F2>=50, "Pass", "Fail")** $\\rightarrow$ "Pass"
- **ការជ្រើស Chart:** ប្រៀបធៀបពិន្ទុសិស្ស ៥ នាក់ $\\rightarrow$ **Column Chart**; មើលបម្រែបម្រួលពិន្ទុតាមខែ ១–៦ $\\rightarrow$ **Line Chart**; មើលភាគរយសិស្សប្រុស/ស្រី $\\rightarrow$ **Pie Chart**។`,
    body_en: `## Practice Drills: Gradebook Formulas & Charts
Applies SUM, AVERAGE, IF, and chart selection to realistic Cambodian school gradebooks.`,
  },
  {
    id: "les-g8-ict-u2-exam",
    grade: 8,
    sort_order: 8,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ សន្លឹកកិច្ចការអេឡិចត្រូនិក",
    title_en: "Unit 2 Assessment: Spreadsheets & Charts",
    summary_km: "វាយតម្លៃសមត្ថភាពគ្រប់ជ្រុងជ្រោយលើ Spreadsheets ៖ Cell Range, Absolute $A$1, SUM/AVERAGE/COUNT/IF, Sort/Filter & Charts",
    summary_en: "Comprehensive Unit 2 spreadsheet checkpoint testing formula syntax, absolute references, conditional IF, sorting, and charts",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-u2-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យវិញ្ញាសាជំពូកទី ២
- រូបមន្តចាប់ផ្តើមដោយ '='; ពាក្យអក្សរក្នុង '=IF' ត្រូវមានសញ្ញា "..."។
- '=COUNT' រាប់តែ **លេខ** (មិនរាប់អក្សរទេ!)។
- សញ្ញា **$** ដូចជា **$B$1** ចាក់សោក្រឡាមិនឱ្យប្តូរពេលអូស Fill Handle។
- Line Chart (ពេលវេលា), Pie Chart (% នៃ ១០០%), Column Chart (ប្រៀបធៀបក្រុម)។`,
    body_en: `## Unit 2 Assessment Focus
Evaluates Excel/Sheets formulas, error recognition, cell locking ($), and data visualization best practices.`,
  },

  // ============================================================================
  // GRADE 8 ICT — UNIT 3: PRESENTATIONS, MULTIMEDIA & ANIMATIONS (MoEYS Ch. 3)
  // ============================================================================
  {
    id: "les-g8-ict-05",
    grade: 8,
    sort_order: 9,
    title_km: "ការរៀបចំស្លាយ PowerPoint ៖ Slide Master, SmartArt និងក្បួន ៦×៦",
    title_en: "Slide Design: Master Layouts, SmartArt & Visual Hierarchy",
    summary_km: "MoEYS ICT Ch. 3 (មេរៀនទី ១–២) ៖ រចនាសម្ព័ន្ធផ្ទាំងការងារ 16:9, ក្បួនអានងាយ 6x6, Shapes & SmartArt និង Save As",
    summary_en: "MoEYS Ch. 3 Lessons 1–2: 16:9 aspect ratio, Slide Master consistency, 6x6 readability rule, Shapes & SmartArt diagrams",
    xp_reward: 40,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 3)
- ស្គាល់តំបន់សំខាន់ៗក្នុង PowerPoint / LibreOffice Impress (**Slide Pane, Notes Pane, Ribbon**).
- រចនាស្លាយស្អាតតាមក្បួន **6×6 Rule**, ប្រើ **Slide Master**, និងគូរដ្យាក្រាមដោយ **SmartArt & Shapes** ។

## ២. ក្បួនមាសនៃការរចនាស្លាយល្អ (Design Rules)
1. **ក្បួន ៦×៦ (6×6 Rule):** ក្នុង ១ ស្លាយ គួរមានមិនលើស **៦ បន្ទាត់** និង ១ បន្ទាត់មិនលើស **៦–៨ ពាក្យ**! ស្លាយជាជំនួយភ្នែក មិនមែនទំព័រសៀវភៅអានឱ្យពេញអេក្រង់ទេ។
2. **Slide Size & Contrast:** ប្រើខ្នាត **Widescreen 16:9** សម្រាប់ Projector/ទូរទស្សន៍ទំនើប និងរក្សាកម្រិតពណ៌ច្បាស់ (អក្សរខ្មៅលើផ្ទៃស ឬអក្សរសលើផ្ទៃខៀវចាស់) ទំហំអក្សរ ≥ **24 pt** ។
3. **Slide Master (View → Slide Master):** កែពុម្ពអក្សរ Logo សាលា ឬពណ៌ក្បាលស្លាយ **តែម្តង** អនុវត្តលើគ្រប់ស្លាយទាំងអស់!
4. **SmartArt & Shapes (Insert Tab):** បំប្លែងបញ្ជីអត្ថបទធម្មតាជាដ្យាក្រាមដំណើរការ (**Process / Hierarchy / Cycle** ឧ. វដ្តទឹក)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** ចុច **Ctrl + M** ដើម្បីបង្កើតស្លាយថ្មី និង **Duplicate Slide** ពេលចង់ចម្លងប្លង់ដូចគ្នា។
- **Medium:** បង្ហាញជំហានការធ្វើពិសោធន៍ ៤ ដំណាក់កាលដោយ **Insert → SmartArt → Process** ជំនួសឱ្យកថាខណ្ឌវែងៗ។
- **Advanced (Speaker Notes):** សរសេរសេចក្តីលម្អិតសម្រាប់និយាយក្នុង **Notes Pane** ខាងក្រោមស្លាយ (Presenter View នឹងបង្ហាញកំណត់ត្រានោះតែលើអេក្រង់អ្នកនិយាយ!)។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ចម្លងកថាខណ្ឌ ១៥ បន្ទាត់ដាក់លើស្លាយ (Wall of Text):** ទស្សនិកជនរវល់អានអក្សរ មិនស្តាប់អ្នកនិយាយទេ។
- **អក្សរតូចជាង 16 pt:** សិស្សអង្គុយជួរក្រោយមើលមិនឃើញឡើយ!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Classroom Presentations)
សិស្សថ្នាក់ទី ៨ អាចធ្វើបទបង្ហាញគម្រោង STEM ប្រវត្តិសាស្ត្រ និងភូមិវិទ្យាប្រកបដោយទំនុកចិត្ត។`,
    body_en: `## Slide Design, Master Layouts & SmartArt (MoEYS Ch. 3)
Covers PowerPoint/Impress workspace, 16:9 widescreen setup, 6x6 readability, font size contrast (>=24 pt), Slide Master branding, SmartArt diagrams, and Speaker Notes.`,
  },
  {
    id: "les-g8-ict-06",
    grade: 8,
    sort_order: 10,
    title_km: "ចលនា Transitions & Animations សំឡេង វីដេអូ និងតំណភ្ជាប់",
    title_en: "Transitions, Animations, Audio/Video & Hyperlinks",
    summary_km: "MoEYS ICT Ch. 3 (មេរៀនទី ៣–៥) ៖ ភាពខុសគ្នារវាង Transition និង Animation ការដាក់ Audio/Video តំណភ្ជាប់ និងប៊ូតុង F5",
    summary_en: "MoEYS Ch. 3 Lessons 3–5: Slide Transitions vs Object Animations (Entrance/Emphasis/Exit), embedding media, Action Hyperlinks, and F5 presenter keys",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 3)
- បែងចែកភាពខុសគ្នារវាង **Slide Transition** (ចលនាប្តូរពីស្លាយ ១ ទៅស្លាយ ១) និង **Animation** (ចលនារបស់អក្សរ ឬរូបភាពនៅក្នុងស្លាយ)។
- បញ្ចូល **Audio / Video** និង **Hyperlink / Action Button** សម្រាប់បង្កើតល្បែងសំណួរអន្តរកម្ម (Interactive Quiz) ក្នុង PowerPoint!

## ២. ក្បួនស្នូល Multimedia & Interactive Slides
1. **Transitions vs. Animations:**
   - **Transition:** អនុវត្តលើ **ស្លាយទាំងមូល** នៅពេលផ្លាស់ប្តូរទំព័រ (ឧ. *Fade, Push, Wipe*)។
   - **Animation:** អនុវត្តលើ **វត្ថុក្នុងស្លាយ** មាន ៤ ប្រភេទ (ពណ៌បៃតង **Entrance** ចូល, លឿង **Emphasis** សង្កត់ន័យ, ក្រហម **Exit** ចេញ, **Motion Paths** ផ្លូវរំកិល)។
2. **Hyperlinks & Action Buttons (MoEYS Interactive Quiz/Game):**
   - ដាក់ Link លើ Shape ប៊ូតុង "ចម្លើយ A / ចម្លើយ B" $\\rightarrow$ លោតទៅកាន់ **Place in This Document → Slide "ត្រឹមត្រូវ!"** ឬ **"សាកល្បងម្តងទៀត"**!
3. **Media (Audio/Video) & Slideshow Keys:**
   - បញ្ចូលសំឡេងពន្យល់ឬវីដេអូពិសោធន៍ (Insert → Video / Audio → This Device) ដើម្បីកុំឱ្យដាច់ពេលថ្នាក់គ្មានអ៊ីនធឺណិត។
   - **F5:** បញ្ចាំងចាប់ពីស្លាយទី ១ | **Shift + F5:** បញ្ចាំងចាប់ពីស្លាយបច្ចុប្បន្ន | **Esc:** ចាកចេញ។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** ដាក់ Transition **Fade** ដូចគ្នាលើគ្រប់ស្លាយ (ចុច Apply To All) ដើម្បីមើលទៅរលូនវិជ្ជាជីវៈ។
- **Medium:** កំណត់ចលនាចំណុច ៣ ឱ្យចេញម្តងមួយៗ (**Start: On Click**) នៅពេលអ្នកនិយាយពន្យល់ដល់ចំណុចនោះ។
- **Advanced (Blinking Screen Help):** ពេលកំពុងបញ្ចាំង (F5) ចុចអក្សរ **B** លើក្តារចុចដើម្បីធ្វើឱ្យអេក្រង់ខ្មៅមួយភ្លែត (Black Screen) ទាញចំណាប់អារម្មណ៍សិស្សមកស្តាប់គ្រូវិញ!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ដាក់ចលនាហោះក្រវិលក្រវល់គ្រប់ពាក្យ (Animation Overload):** ធ្វើឱ្យវិលមុខនិងខាតពេល! ប្រើចលនាតែលើចំណុចសំខាន់ៗបានហើយ។
- **ភ្លេចចម្លង File វីដេអូ ឬប្រើ Link YouTube ពេលគ្មាន Wi-Fi៖** គួរ Embed វីដេអូចូលក្នុងឯកសារ .pptx ដោយផ្ទាល់។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (MoEYS Interactive Lessons)
គ្រូនិងសិស្សបង្កើតហ្គេមសំណួរចម្លើយពហុជ្រើសរើសងាយៗដោយប្រើ Hyperlinks និង Animations ក្នុង PowerPoint!`,
    body_en: `## Transitions, Animations, Media & Hyperlinks (MoEYS Ch. 3)
Distinguishes page Transitions from object Animations (Entrance/Emphasis/Exit/Motion), covers Hyperlink Action Buttons for interactive slide games, and slideshow shortcuts (F5, Shift+F5, B).`,
  },
  {
    id: "les-g8-ict-06-p1",
    grade: 8,
    sort_order: 11,
    title_km: "លំហាត់អនុវត្ត ៖ កែសម្រួលស្លាយ PowerPoint និងចលនា",
    title_en: "Practice: Slide Cleanup, SmartArt & Animation Timing",
    summary_km: "អនុវត្តវិនិច្ឆ័យប្លង់ស្លាយល្អ-អាក្រក់ ជ្រើស F5 vs Shift+F5 និងដោះស្រាយបញ្ហា Link/Video ក្នុង PowerPoint",
    summary_en: "Interactive critique of slide density, selecting Transition vs Animation, and configuring Action links cleanly",
    xp_reward: 30,
    estimated_minutes: 15,
    lessonType: "practice",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-06-p1" },
    body_km: `## ១. តារាងប្រៀបធៀប PowerPoint (Unit 3 Quick Drill)
- **Transition** = ផ្លាស់ប្តូរ **ស្លាយមួយទៅស្លាយបន្ទាប់** (Slide level)
- **Animation (Entrance = បៃតង)** = វត្ថុ **បង្ហាញខ្លួនចូល** ក្នុងស្លាយ (Object level)
- **F5** = ចាប់ពីស្លាយទី ១ | **Shift + F5** = ចាប់ពីស្លាយកំពុងកែ | **B** = ផ្ទាំងខ្មៅបណ្តោះអាសន្ន`,
    body_en: `## Practice Drills: Presentation Mastery
Quick reference reinforcing Transition vs Animation roles, font legibility, and slideshow presenter shortcuts.`,
  },
  {
    id: "les-g8-ict-u3-exam",
    grade: 8,
    sort_order: 12,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ កម្មវិធីបទបង្ហាញ PowerPoint",
    title_en: "Unit 3 Assessment: Presentations & Multimedia",
    summary_km: "វាយតម្លៃ Units 3៖ ក្បួន 6x6, Slide Master, SmartArt, Transitions vs Animations, Action Links និងការបញ្ចាំង",
    summary_en: "Unit 3 checkpoint covering 6x6 rule, Slide Master, SmartArt, Transition vs Animation types, hyperlinks, and presenter shortcuts",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-u3-exam" },
    body_km: `## ១. ចំណុចត្រួតពិនិត្យវិញ្ញាសាជំពូកទី ៣
- ប្រើ **Slide Master** ដើម្បីរក្សាប្លង់/Logo ដូចគ្នាលើគ្រប់ស្លាយ។
- គោរព **6×6 Rule** និងអក្សរ ≥ **24 pt**។
- **Hyperlink → Place in This Document** ភ្ជាប់ស្លាយក្នុងហ្គេមសំណួរចម្លើយ។`,
    body_en: `## Unit 3 Assessment Focus
Verifies clean visual presentation principles alongside interactive animation and navigation mechanics.`,
  },

  // ============================================================================
  // GRADE 8 ICT — UNIT 4: WEB BASICS, CLOUD & CYBER SAFETY (NON-CODING FOCUS)
  // ============================================================================
  {
    id: "les-g8-ict-07",
    grade: 8,
    sort_order: 13,
    title_km: "មូលដ្ឋានគ្រឹះគេហទំព័រ URL និងស្គាល់ស្លាក HTML ងាយៗ (MoEYS Ch. 2)",
    title_en: "How Websites Work: URLs, Browsers & Introductory HTML Tags",
    summary_km: "MoEYS ICT Ch. 2 (Web Basics កម្រិតថ្នាក់ទី ៨) ៖ យល់ពី Domain, HTTPS, កម្មវិធីរុករក Browser និងស្គាល់ស្លាក <html>, <h1>, <p>, <img>, <table>",
    summary_en: "MoEYS Ch. 2 foundational web literacy: parts of a URL, HTTPS padlocks, web browsers, and recognizing basic HTML document tags (<html>, <h1>, <p>, <img>)",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-07" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Ch. 2 Non-Coding Literacy)
- ស្គាល់រចនាសម្ព័ន្ធអាសយដ្ឋានគេហទំព័រ (**URL**) និងភាពខុសគ្នារវាង **HTTP** និង **HTTPS** (មានសុវត្ថិភាព)។
- ស្គាល់តួនាទីកម្មវិធី **Web Browser** (Chrome, Firefox, Edge) និង **Search Engine** (Google Search)។
- ស្គាល់រចនាសម្ព័ន្ធស្លាកឯកសារគេហទំព័រមូលដ្ឋាន (**HTML Tags** ក្នុងកម្រិតមូលដ្ឋាន MoEYS ថ្នាក់ទី ៨)។

## ២. យល់ដឹងពី URL, Browser & HTML មូលដ្ឋាន
1. **ផ្នែកនៃ URL:** *https://moeys.gov.kh/curriculum*
   - **https://** ៖ ពិធីសារសុវត្ថិភាព (សោបិទ 🔒 — ទិន្នន័យត្រូវបានបម្លែងកូដការពារ)។
   - **.gov.kh** ៖ គេហទំព័ររដ្ឋាភិបាលផ្លូវការនៃប្រទេសកម្ពុជា (.edu.kh = សាលារៀន/សាកលវិទ្យាល័យ)។
2. **Browser vs Search Engine:**
   - **Web Browser (Chrome, Safari, Firefox):** កម្មវិធីបើកមើលទំព័រគេហទំព័រ។
   - **Search Engine (Google, Bing):** គេហទំព័រជួយស្វែងរកព័ត៌មានដោយពាក្យគន្លឹះ (ប្រើសញ្ញា **"..."** ដើម្បីរកឃ្លាដូចគ្នាទាំងស្រុង)។
3. **ស្លាក HTML ងាយៗដែលសិស្សថ្នាក់ទី ៨ ត្រូវស្គាល់ (កម្រិតស្គាល់រចនាសម្ព័ន្ធ មិនមែនសរសេរកម្មវិធីស្មុគស្មាញទេ!)៖**
   - **<html> ... </html>** ៖ ប្រអប់ធំរុំឯកសារគេហទំព័រទាំងមូល (បើក និងបិទដោយសញ្ញា / )។
   - **<h1> ... </h1>** ៖ ចំណងជើងធំបំផុត (Heading 1)។
   - **<p> ... </p>** ៖ កថាខណ្ឌអត្ថបទ (Paragraph)។
   - **<img>** ៖ បង្ហាញរូបភាព | **<table>** ៖ បង្កើតតារាងព័ត៌មានលើគេហទំព័រ (MoEYS Ch. 2 Lesson 4)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** ស្លាក **<h1>សួស្តីកម្ពុជា</h1>** បង្ហាញចំណងជើងធំដាច់ដោយឡែកពីកថាខណ្ឌ **<p>...</p>**។
- **Medium:** ចង់រកឯកសារប្រវត្តិសាស្ត្រខ្មែរផ្លូវការ គួរពិនិត្យ Domain **gov.kh** ឬ **edu.kh** ជំនួសឱ្យតំណភ្ជាប់ចម្លែក។
- **Advanced (Evaluating Web Links):** តំណភ្ជាប់ *http://moeys-free-prize-gift.xyz* គ្មាន HTTPS និងប្រើ Domain ក្លែងក្លាយ (បន្លំប្រើឈ្មោះ moeys) $\\rightarrow$ **ហាមចុចដាច់ខាត!**

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ច្រឡំ Browser (Chrome) ជា Search Engine (Google):** Chrome ជាកម្មវិធីបើកវេបសាយ; Google ជាសេវាស្វែងរកក្នុងវេបសាយ។
- **ភ្លេចស្លាកបិទ </p> ឬ </h1>:** ស្លាក HTML ភាគច្រើនមានស្លាកបើក <tag> និងស្លាកបិទ </tag> (លើកលែង <img>, <br>)។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Information Literacy)
ជួយសិស្សស្វែងរកធនធាន MoEYS E-Learning / OER បានលឿន ត្រឹមត្រូវ និងចៀសផុតពីគេហទំព័របោកប្រាស់។`,
    body_en: `## Web Basics: URLs, Browsers & Introductory HTML Tags
Teaches authentic Grade 8 ICT web literacy: reading HTTPS/domain endings (.gov.kh/.edu.kh), Browser vs Search Engine, and recognizing structural HTML tags (<html>, <h1>, <p>, <img>, <table>).`,
  },
  {
    id: "les-g8-ict-08",
    grade: 8,
    sort_order: 14,
    title_km: "ពពកសហការ (Google Drive) និងសុវត្ថិភាពឌីជីថល (Cyber Safety)",
    title_en: "Cloud Collaboration, Strong Passwords & Cyber Safety",
    summary_km: "ការប្រើ Google Drive/Docs សហការជាក្រុម (Viewer vs Commenter vs Editor) កំណត់លេខសម្ងាត់រឹងមាំ 2FA និងការទប់ស្កាត់ Phishing",
    summary_en: "Sharing Google Drive permissions safely (Viewer/Commenter/Editor), strong password & 2FA hygiene, Khmer Unicode file naming, and spotting phishing scams",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-08" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបចំឯកសារសាលាលើ Cloud (**Google Drive / OneDrive**) និងកំណត់សិទ្ធិចែករំលែក (**Viewer, Commenter, Editor**) បានត្រឹមត្រូវ។
- បង្កើត **លេខសម្ងាត់រឹងមាំ (Strong Password)** + បើក **Two-Factor Authentication (2FA)** និងសម្គាល់ការបោកប្រាស់ **Phishing** ។

## ២. ក្បួនស្នូល Cloud & សុវត្ថិភាពអ៊ីនធឺណិត
1. **សិទ្ធិចែករំលែកលើ Google Drive (Sharing Permissions):**
   - **Viewer (អ្នកមើល):** អាន និងទាញយកបានតែប៉ុណ្ណោះ កែមិនបានទេ (សុវត្ថិភាពបំផុតសម្រាប់ចែករំលែកសាធារណៈ!)។
   - **Commenter (អ្នកផ្តល់យោបល់):** សរសេរ Comment លើគែមឯកសារ មិនកែអក្សរដើមទេ (ល្អសម្រាប់គ្រូពិនិត្យកិច្ចការសិស្ស!)។
   - **Editor (អ្នកកែសម្រួល):** កែ ឬលុបឯកសារបានពេញលេញ (ផ្តល់ឱ្យតែសមាជិកក្រុមទុកចិត្ត!)។
2. **ក្បួនលេខសម្ងាត់រឹងមាំ & 2FA:**
   - យ៉ាងតិច **១២ តួអក្សរ** ផ្សំអក្សរធំ (A-Z) អក្សរតូច (a-z) លេខ (0-9) និងនិមិត្តសញ្ញា (!@#$)។
   - ហាមប្រើថ្ងៃខែឆ្នាំកំណើត លេខទូរសព្ទ ឬ "12345678"!
   - **2FA (ផ្ទៀងផ្ទាត់ ២ ជំហាន):** បើទោះជាចោរដឹងលេខសម្ងាត់ក៏ចូលមិនបានដែរ បើគ្មានកូដ OTP ផ្ញើមកទូរសព្ទយើង។
3. **សម្គាល់ Phishing & ព័ត៌មានក្លែងក្លាយ:**
   - សារបន្លំថា "អ្នកឈ្នះរង្វាន់! ចុច Link ហើយវាយ Password ធនាគារ/Facebook ឥឡូវនេះ!" $\\rightarrow$ ជាការបោកប្រាស់ (**Phishing**)!

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** ចែករំលែកស្លាយក្រុមទៅមិត្តភក្តិទាំងថ្នាក់មើលមុនប្រជុំ $\\rightarrow$ ជ្រើស **Anyone with the link → Viewer** (កុំដាក់ Editor ប្រយ័ត្នគេច្រឡំលុប)។
- **Medium:** ដាក់ឈ្មោះឯកសារស្អាត៖ *2026-11_G8A_Biology_Group3.docx* (ងាយរក មិនប្រើ *final2_new_real.docx*)។
- **Advanced:** ប្រសិនបើប្រើកុំព្យូទ័ររួមនៅបន្ទប់ Lab សាលារៀន ត្រូវប្រើ **Incognito/Guest Mode** ឬ **Sign Out** គណនី Google មុនងើបចេញជានិច្ច!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ប្រើ Password ដូចគ្នាលើគ្រប់កម្មវិធី៖** បើបែកធ្លាយ ១ គេអាចចូលទាំង Email និងគណនីផ្សេងទៀត។
- **កំណត់ Google Doc ជា Public Editor:** នរណាក៏អាចលុបកិច្ចការយើងចោលបានដែរ!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Responsible Digital Citizen)
ធានាសុវត្ថិភាពព័ត៌មានផ្ទាល់ខ្លួនរបស់សិស្ស គ្រូ និងការសហការធ្វើកិច្ចការសាលាតាមអ៊ីនធឺណិតដោយទំនុកចិត្ត។`,
    body_en: `## Cloud Collaboration & Cyber Safety
Teaches Google Drive permission roles (Viewer/Commenter/Editor), strong 12-char password & 2FA defense, smart file naming, shared-lab logout habits, and phishing scam detection.`,
  },
  {
    id: "les-g8-ict-08-p1",
    grade: 8,
    sort_order: 15,
    title_km: "លំហាត់អនុវត្ត ៖ ស្គាល់ស្លាក Web និងស្ថានភាពសុវត្ថិភាពអ៊ីនធឺណិត",
    title_en: "Practice: Web Tag Recognition & Digital Safety Scenarios",
    summary_km: "អនុវត្តផ្គូផ្គង HTML Tags (<h1>, <p>, <img>, <table>) កម្រិតងាយ និងវិនិច្ឆ័យស្ថានភាព Share Link, 2FA & Phishing",
    summary_en: "Interactive matching of introductory HTML tags alongside real-world student scenarios on Drive permissions, 2FA, and phishing warnings",
    xp_reward: 35,
    estimated_minutes: 15,
    lessonType: "practice",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-08-p1" },
    body_km: `## ១. តារាងអនុវត្តរហ័ស (Unit 4 Practice Check)
- **Web Basics:** HTTPS 🔒 = សុវត្ថិភាព | **.gov.kh** = រដ្ឋាភិបាល | **<h1>** = ចំណងជើងធំ | **<p>** = កថាខណ្ឌ | **<img>** = រូបភាព។
- **Drive Roles:** មើលប៉ុណ្ណោះ = **Viewer** | សរសេរយោបល់ = **Commenter** | កែឯកសារ = **Editor**។
- **សុវត្ថិភាព:** ២ ជំហាន = **2FA**; អ៊ីមែលបន្លំលួច Password = **Phishing**។`,
    body_en: `## Practice Drills: Web & Cyber Hygiene
Quick scenarios reinforcing introductory web tags, permission levels, and scam prevention.`,
  },
  {
    id: "les-g8-ict-u4-exam",
    grade: 8,
    sort_order: 16,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ ព័ត៌មានវិទ្យាទូទៅ (ICT)",
    title_en: "Grade 8 ICT Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាសំយោគជំពូក ១–៤ ៖ Word (Tables/A4/Password), Excel (=SUM/AVERAGE/IF/Charts), PowerPoint (Animations/Master) & Web/Cyber Safety",
    summary_en: "Comprehensive Grade 8 ICT capstone integrating Word office formatting, Spreadsheet formulas & charts, PowerPoint multimedia, and Web/Cyber safety",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-u4-exam" },
    body_km: `## ១. ផែនទីរំលឹកព័ត៌មានវិទ្យាថ្នាក់ទី ៨ (MoEYS Units 1–4)
1. **Word Processing:** WordArt, Columns, Header/Footer Page Numbers, Merge/Split Cells, Wrap Text, Compress Pictures, Password Encryption, **A4 & PDF**។
2. **Spreadsheets (Excel/Sheets):** '=', Cell Range (B2:B10), **$B$1** Absolute, '=SUM', '=AVERAGE', '=MIN', '=MAX', '=COUNT', '=IF(test,"Pass","Fail")', Column/Line/Pie Charts។
3. **PowerPoint / Impress:** ក្បួន 6×6, ≥24pt, Slide Master, SmartArt, Transitions (ស្លាយ) vs Animations (វត្ថុ), Hyperlinks, F5 / Shift+F5 / B។
4. **Web & Cyber Safety:** HTTPS 🔒, .gov.kh/.edu.kh, <html>/<h1>/<p>/<img>/<table>, Viewer/Commenter/Editor, Strong Password + 2FA, Phishing Defense។`,
    body_en: `## Grade 8 ICT Final Comprehensive Exam
Synthesizes real-world MoEYS Grade 8 office productivity, spreadsheet analytics, multimedia presentations, and safe web literacy.`,
  },
];
