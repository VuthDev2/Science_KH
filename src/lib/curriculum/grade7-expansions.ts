// ==============================================================================
// ScienceKH — Grade 7 Practice Labs & Unit Mastery Exams (Difficulty-Calibrated)
// Easy units keep 3 core stepping stones; Medium units include 4–6 blocks with
// targeted practice; Hard units include 6–9 blocks with practice + exam review.
// ==============================================================================

import { SUBJECT_METADATA, type CuratedLesson } from "./types";

export const GRADE_7_EXPANSION_LESSONS: CuratedLesson[] = [
  // ============================================================================
  // GRADE 7 MATHEMATICS — TARGETED PRACTICE & EXAMS (ALL 5 MOEYS UNITS)
  // ============================================================================
  {
    id: "les-g7-math-01-p1",
    grade: 7,
    sort_order: 1.5,
    title_km: "លំហាត់អនុវត្ត ៖ ការេ គូប ឫសការេ និងឫសគូប",
    title_en: "Practice: Squares, Cubes & Roots",
    summary_km: "ហាត់គណនាស្វ័យគុណការេ គូប ឫសការេ និងឫសគូប ពីកម្រិតមូលដ្ឋានដល់កម្រិតខ្ពស់",
    summary_en: "Progressive drills evaluating squares, cubes, square roots, cube roots, and combined radical expressions",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-01-p1" },
    body_km: `## គោលបំណងលំហាត់
ពង្រឹងជំនាញគណនាការេ គូប ឫសការេ និងឫសគូប ឱ្យស្ទាត់មុនចូលដល់មេរៀនប.ម.ធ និង ព.គ.ទ។

## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន៖** $\\sqrt{100} = 10$ (ព្រោះ $10^2 = 100$) និង $\\sqrt[3]{8} = 2$ (ព្រោះ $2^3 = 8$)។
2. **កម្រិតមធ្យម៖** គណនា $\\sqrt{144} - \\sqrt[3]{27} + 4^2 = 12 - 3 + 16 = 25$។
3. **កម្រិតខ្ពស់៖** ការេមួយមានផ្ទៃក្រឡា $169\\text{ cm}^2$។ ជ្រុងរបស់វា $a = \\sqrt{169} = 13\\text{ cm}$ ហើយបរិមាត្រ $P = 4 \\times 13 = 52\\text{ cm}$។

> **ចំណុចប្រយ័ត្ន៖** កុំច្រឡំ $\\sqrt{64} = 8$ ជាមួយ $\\sqrt[3]{64} = 4$! ពិនិត្យសន្ទស្សន៍ឫសជានិច្ច។`,
    body_en: `## Practice Focus
Master computing squares, cubes, and roots from single-step evaluation to geometry word problems.

## 3-Tier Worked Examples
1. **Basic:** $\\sqrt{100} = 10$ and $\\sqrt[3]{8} = 2$.
2. **Intermediate:** $\\sqrt{144} - \\sqrt[3]{27} + 4^2 = 12 - 3 + 16 = 25$.
3. **Advanced:** A square of area $169\\text{ cm}^2$ has side $a = \\sqrt{169} = 13\\text{ cm}$ and perimeter $4(13) = 52\\text{ cm}$.`,
  },
  {
    id: "les-g7-math-02-p1",
    grade: 7,
    sort_order: 2.5,
    title_km: "លំហាត់អនុវត្ត ៖ ចំណោទ ប.ម.ធ និង ព.គ.ទ",
    title_en: "Practice: GCD & LCM Word Problems",
    summary_km: "បំបែកចំនួនជាផលគុណកត្តាបឋម និងដោះស្រាយចំណោទចែករំលែកស្មើៗគ្នា ឬជួបគ្នាម្តងទៀត",
    summary_en: "Applying prime factorization, GCD, and LCM to practical scheduling and grouping word problems",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-02-p1" },
    body_km: `## គោលបំណងលំហាត់
បែងចែកឱ្យដាច់ថាតើចំណោទណាប្រើ **ប.ម.ធ (GCD)** និងចំណោទណាប្រើ **ព.គ.ទ (LCM)**។

## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន (ប.ម.ធ)៖** $18 = 2 \\times 3^2$, $24 = 2^3 \\times 3 \\implies \\text{ប.ម.ធ}(18, 24) = 2 \\times 3 = 6$។
2. **កម្រិតមធ្យម (ចែកក្រុម - ប.ម.ធ)៖** សិស្សប្រុស $24$ នាក់ និងស្រី $36$ នាក់ ចែកជាក្រុមស្មើៗគ្នា៖ $\\text{ប.ម.ធ}(24, 36) = 12$ ក្រុម (ក្នុង ១ ក្រុមមានប្រុស $2$ និងស្រី $3$)។
3. **កម្រិតខ្ពស់ (ជួបគ្នាម្តងទៀត - ព.គ.ទ)៖** រថយន្តក្រុង A ចេញរៀងរាល់ $12$ នាទី និង B រៀងរាល់ $18$ នាទី។ ពួកវាចេញព្រមគ្នាម្តងទៀតក្រោយ **ព.គ.ទ(12, 18) = 36 នាទី**។

> **គន្លឹះចំណាំ៖** ពាក្យ «ចែកអស់ស្មើគ្នាច្រើនបំផុត» $\\to$ **ប.ម.ធ**; ពាក្យ «ជួបគ្នាព្រមគ្នាម្តងទៀតតិចបំផុត» $\\to$ **ព.គ.ទ**។`,
    body_en: `## GCD & LCM Word Problems
1. **Basic:** $18 = 2 \\times 3^2$, $24 = 2^3 \\times 3 \\implies \\text{GCD}(18, 24) = 6$.
2. **Intermediate:** Split 24 boys and 36 girls into the largest equal groups $\\implies \\text{GCD}(24,36) = 12$ teams.
3. **Advanced:** Bus cycles of 12 min and 18 min align every $\\text{LCM}(12,18) = 36$ min.`,
  },
  {
    id: "les-g7-math-03-p1",
    grade: 7,
    sort_order: 3.5,
    title_km: "លំហាត់អនុវត្ត ៖ ប្រមាណវិធីចម្រុះចំនួនគត់រ៉ឺឡាទីប",
    title_en: "Practice: Mixed Signed Integer Operations",
    summary_km: "អនុវត្តលំដាប់ប្រមាណវិធី PEMDAS តម្លៃដាច់ខាត និងចំណោទបម្រែបម្រួលសីតុណ្ហភាព",
    summary_en: "Practicing order of operations, absolute value expressions, and multi-step signed arithmetic",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-03-p1" },
    body_km: `## គោលបំណងលំហាត់
ជៀសវាងកំហុសសញ្ញា (+/-) នៅពេលគណនាប្រមាណវិធីបូក ដក គុណ ចែក រួមគ្នា។

## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន៖** $(-9) + (-6) = -15$ និង $(-4) \\times (-7) = +28$។
2. **កម្រិតមធ្យម៖** $12 - (-5) + |-8| = 12 + 5 + 8 = 25$។
3. **កម្រិតខ្ពស់ (PEMDAS)៖**
   $$30 - 4 \\times (-5) + (-18) \\div 3 = 30 - (-20) + (-6) = 30 + 20 - 6 = 44$$

> **កំហុសឧស្សាហ៍ភ្លាត់៖** កុំធ្វើបូក-ដកមុនគុណ-ចែក! ត្រូវគណនាក្នុងវង់ក្រចក តម្លៃដាច់ខាត គុណ/ចែក រួចទើបបូក/ដក។`,
    body_en: `## Signed Arithmetic Practice
1. **Basic:** $(-9) + (-6) = -15$ and $(-4) \\times (-7) = +28$.
2. **Intermediate:** $12 - (-5) + |-8| = 12 + 5 + 8 = 25$.
3. **Advanced:** $30 - 4 \\times (-5) + (-18) \\div 3 = 30 + 20 - 6 = 44$.`,
  },
  {
    id: "les-g7-math-u1-exam",
    grade: 7,
    sort_order: 3.9,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ចំនួនគត់ និងចំនួនគត់រ៉ឺឡាទីប",
    title_en: "Unit 1 Exam: Integers & Signed Numbers",
    summary_km: "វិញ្ញាសាវាស់សមត្ថភាពសរុបជំពូកទី ១៖ ឫសការេ-គូប ប.ម.ធ ព.គ.ទ និងចំនួនរ៉ឺឡាទីប",
    summary_en: "Comprehensive Unit 1 checkpoint covering whole numbers, roots, GCD/LCM, and signed arithmetic",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-u1-exam" },
    body_km: `## វិញ្ញាសាសរុបជំពូកទី ១
1. គណនា៖ $\\sqrt{81} \\times \\sqrt[3]{8} - (-12) = 9 \\times 2 + 12 = 30$
2. រក ប.ម.ធ និង ព.គ.ទ នៃ $45$ និង $60$៖
   $45 = 3^2 \\times 5$, $60 = 2^2 \\times 3 \\times 5 \\implies \\text{ប.ម.ធ} = 15, \\; \\text{ព.គ.ទ} = 180$
3. សីតុណ្ហភាពពេលយប់គឺ $-4^\\circ\\text{C}$ ហើយពេលថ្ងៃកើនឡើង $15^\\circ\\text{C}$ ដល់ $+11^\\circ\\text{C}$។`,
    body_en: `## Unit 1 Mastery Checkpoint
Combines root evaluation, prime factorization (GCD=15, LCM=180 for 45 and 60), and signed integer change problems.`,
  },
  {
    id: "les-g7-math-04-p1",
    grade: 7,
    sort_order: 4.5,
    title_km: "លំហាត់អនុវត្ត ៖ សម្រួល និងប្រមាណវិធីប្រភាគ",
    title_en: "Practice: Fraction Operations & Mixed Numbers",
    summary_km: "តម្រូវភាគបែងរួម វិធីបូក-ដក-គុណ-ចែកប្រភាគ និងចំណោទប្រភាគ",
    summary_en: "Finding lowest common denominators, multiplying, dividing by reciprocals, and mixed number word problems",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-04-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន៖** $\\frac{18}{24} = \\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}$។
2. **កម្រិតមធ្យម៖** $\\frac{5}{6} - \\frac{1}{4} = \\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$ និង $\\frac{3}{8} \\div \\frac{9}{16} = \\frac{3}{8} \\times \\frac{16}{9} = \\frac{2}{3}$។
3. **កម្រិតខ្ពស់៖** ដីមួយកន្លែងទំហំ $120\\text{ m}^2$ ដាំដំណាំ $\\frac{3}{4}$ នៃផ្ទៃដី រួចយក $\\frac{1}{3}$ នៃដីដាំដំណាំនោះដាំផ្កា។ ផ្ទៃដីដាំផ្កា $= 120 \\times \\frac{3}{4} \\times \\frac{1}{3} = 30\\text{ m}^2$។`,
    body_en: `## Fraction Practice Drills
1. **Basic:** Simplify $\\frac{18}{24} = \\frac{3}{4}$.
2. **Intermediate:** $\\frac{5}{6} - \\frac{1}{4} = \\frac{7}{12}$ and $\\frac{3}{8} \\div \\frac{9}{16} = \\frac{2}{3}$.
3. **Advanced:** Multi-step fraction word problem: $120 \\times \\frac{3}{4} \\times \\frac{1}{3} = 30\\text{ m}^2$.`,
  },
  {
    id: "les-g7-math-06-p1",
    grade: 7,
    sort_order: 6.5,
    title_km: "លំហាត់អនុវត្ត ៖ ភាគរយ បញ្ចុះតម្លៃ និងការប្រាក់សាមញ្ញ",
    title_en: "Practice: Discounts, Markups & Simple Interest",
    summary_km: "អនុវត្តគណនាភាគរយទំនិញ បញ្ចុះតម្លៃ ពន្ធ និងការប្រាក់ធនាគារ I = P·r·t",
    summary_en: "Applied drills calculating percentage discounts, VAT/taxes, and annual simple interest I = P·r·t",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-06-p1" },
    body_km: `## គោលបំណងលំហាត់
អនុវត្តភាគរយក្នុងការទិញលក់ប្រចាំថ្ងៃ និងគណនាការប្រាក់សាមញ្ញតាមស្តង់ដារ MoEYS។

## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន៖** រក $15\\%$ នៃ $80{,}000$ រៀល $= 80{,}000 \\times 0.15 = 12{,}000$ រៀល។
2. **កម្រិតមធ្យម (បញ្ចុះតម្លៃ)៖** កង់មួយថ្លៃ $200{,}000$ រៀល បញ្ចុះតម្លៃ $20\\%$។ ថ្លៃត្រូវបង់ $= 200{,}000 \\times (1 - 0.20) = 160{,}000$ រៀល។
3. **កម្រិតខ្ពស់ (ការប្រាក់សាមញ្ញ)៖** ដាក់ប្រាក់ដើម $P = 500{,}000$ រៀល អត្រា $r = 8\\%$/ឆ្នាំ រយៈពេល $t = 2$ ឆ្នាំ៖
   $$I = 500{,}000 \\times 0.08 \\times 2 = 80{,}000 \\text{ រៀល} \\implies \\text{ប្រាក់សរុប} = 580{,}000 \\text{ រៀល}$$`,
    body_en: `## Percentage & Simple Interest Practice
1. **Basic:** $15\\%$ of $80{,}000$ Riel $= 12{,}000$ Riel.
2. **Intermediate:** $20\\%$ discount on $200{,}000$ Riel yields $160{,}000$ Riel.
3. **Advanced:** $P = 500{,}000$, $r = 8\\%$, $t = 2$ years $\\implies I = 80{,}000$, total $= 580{,}000$ Riel.`,
  },
  {
    id: "les-g7-math-07-p1",
    grade: 7,
    sort_order: 7.5,
    title_km: "លំហាត់អនុវត្ត ៖ បម្លែងខ្នាត SI និងខ្នាតខ្មែរ",
    title_en: "Practice: Metric & Traditional Unit Conversions",
    summary_km: "បម្លែងខ្នាតប្រវែង ផ្ទៃក្រឡា (×100) មាឌ-ចំណុះ (×1000) ពេលវេលា និងខ្នាតបុរាណខ្មែរ",
    summary_en: "Mixed conversion drills across metric length, area, volume/capacity, time, and traditional Khmer measures",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-07-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន (ប្រវែង/ម៉ាស)៖** $4.2\\text{ km} = 4{,}200\\text{ m}$ និង $3{,}500\\text{ g} = 3.5\\text{ kg}$។
2. **កម្រិតមធ្យម (ផ្ទៃក្រឡា និងចំណុះ)៖** $0.5\\text{ ha} = 5{,}000\\text{ m}^2$ និង $2.4\\text{ L} = 2{,}400\\text{ cm}^3$។
3. **កម្រិតខ្ពស់ (ពេលវេលា និងខ្នាតខ្មែរ)៖** $2\\text{ ម៉ោង } 45\\text{ នាទី} = 165\\text{ នាទី}$; ស្រូវ $3\\text{ តៅ} = 3 \\times 40 = 120\\text{ កំប៉ុង}$ ($\\approx 45\\text{ kg}$)។`,
    body_en: `## Measurement Conversion Practice
1. **Basic:** $4.2\\text{ km} = 4{,}200\\text{ m}$; $3{,}500\\text{ g} = 3.5\\text{ kg}$.
2. **Intermediate:** $0.5\\text{ ha} = 5{,}000\\text{ m}^2$; $2.4\\text{ L} = 2{,}400\\text{ cm}^3$.
3. **Advanced:** $2\\text{ h } 45\\text{ min} = 165\\text{ min}$; $3\\text{ tao} = 120\\text{ kompong}$.`,
  },
  {
    id: "les-g7-math-u2-exam",
    grade: 7,
    sort_order: 7.9,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ប្រភាគ ទសភាគ ភាគរយ និងរង្វាស់រង្វាល់",
    title_en: "Unit 2 Exam: Fractions, Percentages & Measurements",
    summary_km: "វិញ្ញាសាបូកសរុបជំពូកទី ២៖ ប្រភាគ ទសភាគ ភាគរយ ការប្រាក់ និងការបម្លែងខ្នាតរង្វាស់រង្វាល់",
    summary_en: "Unit 2 assessment synthesizing fractions, decimals, commercial percentages, and SI unit conversions",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-u2-exam" },
    body_km: `## វិញ្ញាសាសរុបជំពូកទី ២
1. គណនា៖ $\\frac{2}{5} + 0.35 + 25\\% = 0.40 + 0.35 + 0.25 = 1$
2. បម្លែង៖ $1.5\\text{ km} + 250\\text{ m} = 1{,}750\\text{ m}$ និង $3\\text{ L} = 3{,}000\\text{ cm}^3$
3. សិស្សថ្នាក់ទី ៧ មាន $40$ នាក់ ក្នុងនោះ $60\\%$ ចូលចិត្តគណិតវិទ្យា $= 24$ នាក់។`,
    body_en: `## Unit 2 Mastery Exam
Tests unified conversions between fractions, decimals, percentages, and metric length/capacity units.`,
  },
  {
    id: "les-g7-math-08-p1",
    grade: 7,
    sort_order: 8.5,
    title_km: "លំហាត់អនុវត្ត ៖ បង្រួម និងគណនាកន្សោមពីជគណិត",
    title_en: "Practice: Simplifying & Evaluating Algebraic Expressions",
    summary_km: "បង្រួមតួដូចគ្នា ពន្លាតវង់ក្រចក និងជំនួសតម្លៃអថេរអវិជ្ជមានដោយប្រុងប្រយ័ត្ន",
    summary_en: "Drills on grouping like terms, expanding brackets a(bx + c), and substituting negative values",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-08-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន៖** $6x + 4y - 2x + y = 4x + 5y$។
2. **កម្រិតមធ្យម៖** ពន្លាត និងបង្រួម $3(2x - 1) + 4(x + 2) = 6x - 3 + 4x + 8 = 10x + 5$។
3. **កម្រិតខ្ពស់៖** គណនា $A = 2x^2 - 5x + 1$ ត្រង់ $x = -2$៖
   $$A = 2(-2)^2 - 5(-2) + 1 = 2(4) + 10 + 1 = 19$$`,
    body_en: `## Algebraic Expression Practice
1. **Basic:** $6x + 4y - 2x + y = 4x + 5y$.
2. **Intermediate:** $3(2x - 1) + 4(x + 2) = 10x + 5$.
3. **Advanced:** Evaluating $2x^2 - 5x + 1$ at $x = -2$ gives $8 + 10 + 1 = 19$.`,
  },
  {
    id: "les-g7-math-09-p1",
    grade: 7,
    sort_order: 9.5,
    title_km: "លំហាត់អនុវត្ត ៖ ដោះស្រាយសមីការដឺក្រេទី ១ និងចំណោទ",
    title_en: "Practice: Linear Equations & Word Problems",
    summary_km: "ការតាំងអញ្ញាត x សម្រាប់ចំណោទអាយុ ចំណោទបរិមាត្រ និងសមីការមានវង់ក្រចក",
    summary_en: "Setting up algebraic models from word problems and solving equations with parentheses",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-09-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន៖** $5x - 10 = 15 \\implies 5x = 25 \\implies x = 5$។
2. **កម្រិតមធ្យម (មានវង់ក្រចក)៖** $3(x - 2) = x + 8 \\implies 3x - 6 = x + 8 \\implies 2x = 14 \\implies x = 7$។
3. **កម្រិតខ្ពស់ (ចំណោទតាំងអញ្ញាត x)៖** ផលបូកចំនួនគត់តគ្នាពីរគឺ $37$៖
   $x + (x + 1) = 37 \\implies 2x = 36 \\implies x = 18$ (ចំនួនទាំងពីរគឺ $18$ និង $19$)។`,
    body_en: `## Linear Equations Practice
Covers basic transposition, bracket expansion $3(x-2) = x+8$, and word problems with consecutive integers.`,
  },
  {
    id: "les-g7-math-11-p1",
    grade: 7,
    sort_order: 11.5,
    title_km: "លំហាត់អនុវត្ត ៖ ល្បឿន និងចំណោទសមាមាត្រ",
    title_en: "Practice: Speed, Direct & Inverse Proportions",
    summary_km: "គណនាល្បឿនមធ្យម v = d/t មាត្រដ្ឋានផែនទី និងសមាមាត្រច្រាសនៃចំនួនកម្មករ-ពេលវេលា",
    summary_en: "Problem sets on average speed, map scale proportions, and inverse proportion word problems",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-11-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន (ផលធៀប)៖** $\\frac{x}{8} = \\frac{15}{20} \\implies 20x = 120 \\implies x = 6$។
2. **កម្រិតមធ្យម (ល្បឿន v = d/t)៖** ម៉ូតូបរល្បឿន $45\\text{ km/h}$ រយៈពេល $2.5\\text{ ម៉ោង}$ បានចម្ងាយ $d = 45 \\times 2.5 = 112.5\\text{ km}$។
3. **កម្រិតខ្ពស់ (សមាមាត្រច្រាស)៖** កម្មករ $6$ នាក់ សង់ជញ្ជាំងរួចក្នុង $10$ ថ្ងៃ។ បើមានកម្មករ $15$ នាក់ ត្រូវការពេល $t = \\frac{6 \\times 10}{15} = 4$ ថ្ងៃ។`,
    body_en: `## Proportions & Speed Practice
1. **Basic:** Solve $\\frac{x}{8} = \\frac{15}{20} \\implies x = 6$.
2. **Intermediate:** Distance $d = 45 \\times 2.5 = 112.5\\text{ km}$.
3. **Advanced (Inverse):** 6 workers take 10 days $\\implies$ 15 workers take $\\frac{60}{15} = 4$ days.`,
  },
  {
    id: "les-g7-math-u3-exam",
    grade: 7,
    sort_order: 11.9,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ ពីជគណិត សមីការ វិសមភាព និងសមាមាត្រ",
    title_en: "Unit 3 Exam: Algebra, Equations & Proportions",
    summary_km: "វិញ្ញាសាវាស់សមត្ថភាពជំពូកទី ៣ លើកន្សោមពីជគណិត សមីការ វិសមភាព និងផលធៀប-សមាមាត្រ",
    summary_en: "Unit 3 mastery test on algebraic evaluation, linear equations, inequality reversal, and proportions",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-u3-exam" },
    body_km: `## វិញ្ញាសាសរុបជំពូកទី ៣
1. បង្រួមកន្សោម៖ $4x + 5y - 2x + 3y = 2x + 8y$
2. ដោះស្រាយវិសមភាព៖ $-5x + 10 \\le 0 \\implies -5x \\le -10 \\implies x \\ge 2$
3. សមាមាត្រ៖ $\\frac{x}{8} = \\frac{15}{20} \\implies x = \\frac{120}{20} = 6$`,
    body_en: `## Unit 3 Mastery Exam
Tests combining like terms, negative divisor sign reversal in inequalities, and cross-multiplication proportions.`,
  },
  {
    id: "les-g7-math-14-p1",
    grade: 7,
    sort_order: 14.5,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាមុំបន្ទាត់ស្រប និងបន្ទាត់ខ្វែង",
    title_en: "Practice: Angles, Parallel Lines & Transversals",
    summary_km: "អនុវត្តរកមុំបំពេញ មុំបន្ថែម មុំទល់កំពូល និងមុំឆ្លាស់ក្នុង-មុំស្របដោយប្រើសមីការ",
    summary_en: "Drills applying complementary, supplementary, vertical, and parallel transversal angle equations",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-14-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន៖** មុំបន្ថែមនៃ $115^\\circ$ គឺ $180^\\circ - 115^\\circ = 65^\\circ$។
2. **កម្រិតមធ្យម៖** បន្ទាត់ស្របពីរកាត់ដោយបន្ទាត់ខ្វែង៖ បើមុំឆ្លាស់ក្នុងមួយគឺ $72^\\circ$ នោះមុំរួមខាងក្នុងនៃវាគឺ $180^\\circ - 72^\\circ = 108^\\circ$។
3. **កម្រិតខ្ពស់៖** មុំស្របពីរស្មើគ្នា $(2x + 10)^\\circ$ និង $(3x - 20)^\\circ$ $\\implies 3x - 20 = 2x + 10 \\implies x = 30$ (មុំស្មើ $70^\\circ$)។`,
    body_en: `## Transversal Angle Practice
1. **Basic:** Supplement of $115^\\circ$ is $65^\\circ$.
2. **Intermediate:** Co-interior angle paired with $72^\\circ$ is $108^\\circ$.
3. **Advanced:** Corresponding angles $2x + 10 = 3x - 20 \\implies x = 30$, angle $= 70^\\circ$.`,
  },
  {
    id: "les-g7-math-17-p1",
    grade: 7,
    sort_order: 17.5,
    title_km: "លំហាត់អនុវត្ត ៖ ផ្ទៃក្រឡារូបផ្គុំ និងរង្វង់",
    title_en: "Practice: Composite Polygons & Circle Areas",
    summary_km: "គណនាផ្ទៃក្រឡារូបផ្គុំចតុកោណ-ត្រីកោណ ចតុកោណព្នាយ និងតំបន់សល់ក្នុងរង្វង់",
    summary_en: "Applied geometry drills for composite shapes, trapezoids, semi-circles, and shaded circular regions",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-17-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន (ចតុកោណព្នាយ)៖** $B = 12\\text{ cm}, b = 8\\text{ cm}, h = 5\\text{ cm} \\implies S = \\frac{(12+8)\\times 5}{2} = 50\\text{ cm}^2$។
2. **កម្រិតមធ្យម (កន្លះរង្វង់)៖** កាំ $r = 10\\text{ cm} \\implies$ ផ្ទៃកន្លះរង្វង់ $= \\frac{1}{2}\\pi r^2 \\approx \\frac{1}{2}(3.14)(100) = 157\\text{ cm}^2$។
3. **កម្រិតខ្ពស់ (តំបន់ស្រមោល)៖** រង្វង់កាំ $r = 5\\text{ cm}$ នៅក្នុងការេជ្រុង $a = 10\\text{ cm}$៖
   ផ្ទៃសល់ $= S_{\\text{ការេ}} - S_{\\text{រង្វង់}} = 10^2 - 3.14(5^2) = 100 - 78.5 = 21.5\\text{ cm}^2$។`,
    body_en: `## Composite Areas & Circle Practice
1. **Basic:** Trapezoid area $\\frac{(12+8)\\times 5}{2} = 50\\text{ cm}^2$.
2. **Intermediate:** Semi-circle of radius 10 cm has area $157\\text{ cm}^2$.
3. **Advanced:** Shaded corners around inscribed circle $= 100 - 78.5 = 21.5\\text{ cm}^2$.`,
  },
  {
    id: "les-g7-math-u4-exam",
    grade: 7,
    sort_order: 19.9,
    title_km: "វិញ្ញាសាជំពូកទី ៤ ៖ ធរណីមាត្រក្នុងប្លង់ និងសូលីត",
    title_en: "Unit 4 Exam: Planar Geometry & 3D Solids",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ៤៖ មុំ បន្ទាត់ស្រប ត្រីកោណ រង្វង់ មាឌ និងភាពឆ្លុះ",
    summary_en: "Unit 4 mastery challenge covering transversals, triangles, circles, 3D volumes, and symmetry",
    xp_reward: 50,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-u4-exam" },
    body_km: `## វិញ្ញាសាសរុបជំពូកទី ៤
1. មុំបំពេញគ្នា $\\alpha = 35^\\circ \\implies \\beta = 90^\\circ - 35^\\circ = 55^\\circ$
2. ត្រីកោណសមបាតមានមុំកំពូល $40^\\circ \\implies$ មុំបាតនីមួយៗ $= \\frac{180^\\circ - 40^\\circ}{2} = 70^\\circ$
3. គូបមានទ្រនុង $a = 4\\text{ cm}$៖ ផ្ទៃសរុប $S_T = 6(4)^2 = 96\\text{ cm}^2$, មាឌ $V = 4^3 = 64\\text{ cm}^3$។`,
    body_en: `## Unit 4 Mastery Exam
Assesses complementary angles, isosceles triangle angles, and cube surface area & volume.`,
  },
  {
    id: "les-g7-math-22-p1",
    grade: 7,
    sort_order: 22.5,
    title_km: "លំហាត់អនុវត្ត ៖ ប្រូបាប ប្រេកង់ និងក្រាបផ្លិត",
    title_en: "Practice: Probability & Pie Chart Data Analysis",
    summary_km: "គណនាប្រូបាបសន្លឹកបៀ-បាល់ពណ៌ ប្រេកង់ទាក់ទង និងមុំផ្ចិតនៃក្រាបផ្លិត",
    summary_en: "Applied drills on bag/dice probabilities, relative frequency tables, and pie chart sectors",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-22-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន៖** ប្រអប់មានបាល់ក្រហម 3 និងខៀវ 5។ $P(\\text{ក្រហម}) = \\frac{3}{8}$។
2. **កម្រិតមធ្យម៖** ក្នុងសិស្ស $40$ នាក់ មាន $10$ នាក់ជិះកង់។ ប្រេកង់ភាគរយ $= \\frac{10}{40} \\times 100\\% = 25\\%$ $\\to$ មុំផ្ចិត $= 90^\\circ$។
3. **កម្រិតខ្ពស់ (ព្រឹត្តិការណ៍ផ្ទុយ)៖** បើ $P(A) = 0.35$ នោះ $P(\\text{មិន } A) = 1 - 0.35 = 0.65$។`,
    body_en: `## Probability & Chart Practice
1. **Basic:** 3 red + 5 blue balls $\\implies P(\\text{red}) = \\frac{3}{8}$.
2. **Intermediate:** $10/40 = 25\\% \\to 90^\\circ$ sector.
3. **Advanced:** Complement rule $P(\\text{not } A) = 1 - 0.35 = 0.65$.`,
  },
  {
    id: "les-g7-math-u5-exam",
    grade: 7,
    sort_order: 22.9,
    title_km: "វិញ្ញាសាជំពូកទី ៥ ៖ ស្ថិតិ និងប្រូបាប",
    title_en: "Unit 5 Exam: Statistics & Probability",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ៥ លើលំហសំណាក ប្រូបាបបឋម តារាងប្រេកង់ ក្រាបសសរ និងក្រាបផ្លិត",
    summary_en: "Unit 5 capstone assessment covering sample spaces, probability rules, frequency tables, and pie charts",
    xp_reward: 50,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-u5-exam" },
    body_km: `## វិញ្ញាសាសរុបជំពូកទី ៥
1. បោះកាក់ ២ ដង៖ $S = \\{HH, HT, TH, TT\\} \\implies P(\\text{ចេញក្បាលយ៉ាងតិច ១}) = \\frac{3}{4}$។
2. តារាងប្រេកង់៖ ផលបូកប្រេកង់ទាំងអស់ស្មើចំនួនទិន្នន័យសរុប $N$ ហើយផលបូកមុំផ្ចិតក្រាបផ្លិតស្មើ $360^\\circ$។`,
    body_en: `## Unit 5 Mastery Exam
Assesses sample spaces for two coin flips, complementary probability, and pie chart angle reconstruction.`,
  },

  // ============================================================================
  // GRADE 7 PHYSICS — HARD & MEDIUM UNITS (ALL 3 MOEYS UNITS)
  // ============================================================================
  {
    id: "les-g7-phys-01-p1",
    grade: 7,
    sort_order: 1.5,
    title_km: "លំហាត់អនុវត្ត ៖ បម្លែងខ្នាត SI និងគណនាដង់ស៊ីតេ",
    title_en: "Practice: SI Conversions & Density D = m / V",
    summary_km: "អនុវត្តបម្លែងខ្នាត kg/g, m³/cm³/L និងគណនាដង់ស៊ីតេវត្ថុអណ្តែត-លិច",
    summary_en: "Metric mass/volume conversions and density problem sets for floating and sinking materials",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-01-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន (SI):** $2.5\\text{ kg} = 2{,}500\\text{ g}$ និង $1.5\\text{ L} = 1{,}500\\text{ cm}^3$។
2. **កម្រិតមធ្យម (ដង់ស៊ីតេ):** ដុំដែកម៉ាស $390\\text{ g}$, មាឌ $50\\text{ cm}^3 \\implies D = \\frac{390}{50} = 7.8\\text{ g/cm}^3 = 7{,}800\\text{ kg/m}^3$ (លិចក្នុងទឹក)។
3. **កម្រិតខ្ពស់ (ជំនួសទឹក):** ស៊ីឡាំងក្រិតមានទឹក $50\\text{ mL}$ ដាក់ដុំថ្មម៉ាស $100\\text{ g}$ ចូលឡើងដល់ $90\\text{ mL} \\implies V = 40\\text{ cm}^3 \\implies D = \\frac{100}{40} = 2.5\\text{ g/cm}^3$។`,
    body_en: `## SI & Density Practice
1. **Basic:** $2.5\\text{ kg} = 2500\\text{ g}$; $1.5\\text{ L} = 1500\\text{ cm}^3$.
2. **Intermediate:** $D = 390/50 = 7.8\\text{ g/cm}^3$.
3. **Advanced:** Water rises $50 \\to 90\\text{ mL}$ ($V = 40\\text{ cm}^3$) $\\implies D = 100/40 = 2.5\\text{ g/cm}^3$.`,
  },
  {
    id: "les-g7-phys-04-p1",
    grade: 7,
    sort_order: 4.5,
    title_km: "លំហាត់អនុវត្ត ៖ កម្លាំងផ្គួប កម្លាំងកកិត និងល្បឿន",
    title_en: "Practice: Net Force, Weight, Friction & Speed",
    summary_km: "គណនាទម្ងន់ P = m·g កម្លាំងផ្គួបតាមទិសដៅដូច/ផ្ទុយ និងល្បឿន v = d/t",
    summary_en: "Drills computing weight P = m·g, collinear net forces, friction direction, and speed v = d/t",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-04-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន (ទម្ងន់):** ម៉ាស $m = 8\\text{ kg}$ ($g = 10\\text{ N/kg}$) $\\implies P = 8 \\times 10 = 80\\text{ N}$។
2. **កម្រិតមធ្យម (កម្លាំងផ្គួប):** ទាញទៅស្តាំ $F_1 = 60\\text{ N}$ និងកម្លាំងកកិតទាញឆ្វេង $f = 15\\text{ N} \\implies F_{\\text{ផ្គួប}} = 60 - 15 = 45\\text{ N}$ (ទៅស្តាំ)។
3. **កម្រិតខ្ពស់ (ល្បឿន):** ឡានបរចម្ងាយ $90\\text{ km}$ ក្នុង $1.5\\text{ ម៉ោង} \\implies v = \\frac{90}{1.5} = 60\\text{ km/h}$។`,
    body_en: `## Force & Motion Practice
1. **Basic:** $P = m \\cdot g = 8 \\times 10 = 80\\text{ N}$.
2. **Intermediate:** $F_{\\text{net}} = 60 - 15 = 45\\text{ N}$ right.
3. **Advanced:** $v = 90 / 1.5 = 60\\text{ km/h}$.`,
  },
  {
    id: "les-g7-phys-02-p1",
    grade: 7,
    sort_order: 2.5,
    title_km: "លំហាត់អនុវត្ត ៖ លំនឹងឃ្នាស់ និងប្រយោជន៍មេកានិច",
    title_en: "Practice: Levers F₁·d₁ = F₂·d₂ & Pulleys",
    summary_km: "គណនាកម្លាំង និងប្រវែងដៃឃ្នាស់ក្នុងលំនឹង រ៉កចល័ត និងបន្ទះជម្រាល",
    summary_en: "Solving lever equilibrium equations, movable pulley tensions, and inclined plane advantage",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-02-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន (រ៉កចល័ត):** លើកទម្ងន់ $P = 300\\text{ N}$ ដោយរ៉កចល័ត $1 \\implies F = \\frac{300}{2} = 150\\text{ N}$។
2. **កម្រិតមធ្យម (ឃ្នាស់):** $F_1 = 40\\text{ N}, d_1 = 1.5\\text{ m}, d_2 = 0.5\\text{ m} \\implies F_2 = \\frac{40 \\times 1.5}{0.5} = 120\\text{ N}$។
3. **កម្រិតខ្ពស់ (ប្រយោជន៍មេកានិច):** លើកថ្មទម្ងន់ $600\\text{ N}$ ដោយកម្លាំង $150\\text{ N} \\implies$ ប្រយោជន៍មេកានិច $\\text{MA} = \\frac{600}{150} = 4$ ដង។`,
    body_en: `## Simple Machines Practice
1. **Basic:** Movable pulley $F = 300/2 = 150\\text{ N}$.
2. **Intermediate:** Lever $F_2 = (40 \\times 1.5)/0.5 = 120\\text{ N}$.
3. **Advanced:** Mechanical advantage $= 600 / 150 = 4$.`,
  },
  {
    id: "les-g7-phys-u1-exam",
    grade: 7,
    sort_order: 4.9,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ការវាស់វែង ដង់ស៊ីតេ និងម៉ាស៊ីនសាមញ្ញ",
    title_en: "Unit 1 Exam: Measurement, Density & Machines",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ១ រូបវិទ្យា ថ្នាក់ទី ៧",
    summary_en: "Unit 1 Physics assessment covering SI units, density flotation, forces, and levers",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-u1-exam" },
    body_km: `## វិញ្ញាសាជំពូកទី ១ រូបវិទ្យា
1. ផ្ទៀងផ្ទាត់ខ្នាតគោល SI ($\\text{m}, \\text{kg}, \\text{s}$), បម្លែង $D = \\frac{m}{V}$, ប្រៀបធៀប $D_{\\text{ទឹក}} = 1\\text{ g/cm}^3$។
2. គណនាទម្ងន់ $P = m \\cdot g$, កម្លាំងផ្គួប, និងច្បាប់លំនឹងឃ្នាស់ $F_1 d_1 = F_2 d_2$។`,
    body_en: `## Unit 1 Physics Mastery Exam
Tests SI units, density displacement, forces/weight, and lever equilibrium.`,
  },
  {
    id: "les-g7-phys-07-p1",
    grade: 7,
    sort_order: 7.5,
    title_km: "លំហាត់អនុវត្ត ៖ បម្លែងមាត្រដ្ឋានសីតុណ្ហភាព និងការបញ្ជូនកម្ដៅ",
    title_en: "Practice: Temperature Scales & Heat Transfer",
    summary_km: "អនុវត្តបម្លែង °C ↔ K ↔ °F និងវិភាគការចម្លង របន និងរស្មីកម្ដៅក្នុងស្ថានភាពពិត",
    summary_en: "Drills converting Celsius, Kelvin, and Fahrenheit plus identifying heat transfer mechanisms",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-07-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន:** $100^\\circ\\text{C} = 100 + 273 = 373\\text{ K}$ និង $0^\\circ\\text{C} = 32^\\circ\\text{F}$។
2. **កម្រិតមធ្យម:** $30^\\circ\\text{C} = 1.8(30) + 32 = 54 + 32 = 86^\\circ\\text{F}$។
3. **កម្រិតខ្ពស់ (បម្លែង K ទៅ °C):** $T = 310\\text{ K} \\implies t = 310 - 273 = 37^\\circ\\text{C}$។`,
    body_en: `## Temperature & Heat Practice
1. **Basic:** $100^\\circ\\text{C} = 373\\text{ K}$.
2. **Intermediate:** $30^\\circ\\text{C} = 86^\\circ\\text{F}$.
3. **Advanced:** $310\\text{ K} = 37^\\circ\\text{C}$.`,
  },
  {
    id: "les-g7-phys-u2-exam",
    grade: 7,
    sort_order: 7.9,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ សីតុណ្ហភាព និងកម្ដៅ",
    title_en: "Unit 2 Exam: Temperature, Expansion & Heat Transfer",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ២ រូបវិទ្យា ថ្នាក់ទី ៧ លើទែម៉ូម៉ែត្រ ការរីកមាឌ និងការបញ្ជូនកម្ដៅ",
    summary_en: "Unit 2 Physics checkpoint on thermometer scales, thermal expansion, and conduction/convection/radiation",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-u2-exam" },
    body_km: `## វិញ្ញាសាជំពូកទី ២ រូបវិទ្យា
1. $T(\\text{K}) = t(^\\circ\\text{C}) + 273$ និង $t(^\\circ\\text{F}) = 1.8\\,t(^\\circ\\text{C}) + 32$។
2. ការរីកមាឌ៖ ឧស្ម័ន $>$ រាវ $>$ រឹង។ ដប Thermos កាត់បន្ថយទាំង ចម្លង របន និងរស្មីកម្ដៅ។`,
    body_en: `## Unit 2 Physics Exam
Assesses temperature scale conversions, thermal expansion, and Thermos vacuum insulation principles.`,
  },
  {
    id: "les-g7-phys-08-p1",
    grade: 7,
    sort_order: 8.5,
    title_km: "លំហាត់អនុវត្ត ៖ សៀគ្វីអគ្គិសនី និងច្បាប់អូម U = R·I",
    title_en: "Practice: Circuits & Ohm's Law U = R·I",
    summary_km: "គណនាចរន្ត តង់ស្យុង រេស៊ីស្តង់ក្នុងសៀគ្វីងាយ និងការប្រើអំពែម៉ែត្រ-វ៉ុលម៉ែត្រ",
    summary_en: "Problem-solving drills using U = R·I and ammeter/voltmeter setup in simple DC circuits",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-08-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន៖** $R = 10\\ \\Omega$, $I = 0.5\\text{ A} \\implies U = 10 \\times 0.5 = 5\\text{ V}$។
2. **កម្រិតមធ្យម៖** អំពូល $R = 15\\ \\Omega$ តភ្ជាប់ថ្មពិល $U = 6\\text{ V} \\implies I = \\frac{6}{15} = 0.4\\text{ A}$។
3. **កម្រិតខ្ពស់ (បម្លែង mA):** $U = 9\\text{ V}$, $I = 300\\text{ mA} = 0.3\\text{ A} \\implies R = \\frac{9}{0.3} = 30\\ \\Omega$។`,
    body_en: `## Circuits Practice
Applies $U = R\\cdot I$, $I = U/R$, and mA-to-A conversion ($300\\text{ mA} = 0.3\\text{ A}$).`,
  },
  {
    id: "les-g7-phys-09-p1",
    grade: 7,
    sort_order: 9.5,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាសម្ពាធលើផ្ទៃ P = F/S និងសម្ពាធរាវ",
    title_en: "Practice: Mechanical & Fluid Pressure P = F / S",
    summary_km: "គណនាសម្ពាធ កម្លាំងសង្កត់ ផ្ទៃប៉ះ (បម្លែង cm² → m²) និងសម្ពាធក្នុងអង្គធាតុរាវ",
    summary_en: "Quantitative pressure drills converting cm² to m², solving P = F/S, and comparing fluid depth pressure",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-09-p1" },
    body_km: `## ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **កម្រិតមូលដ្ឋាន៖** $F = 30\\text{ N}, S = 0.02\\text{ m}^2 \\implies P = \\frac{30}{0.02} = 1{,}500\\text{ Pa}$។
2. **កម្រិតមធ្យម (រកកម្លាំង)៖** $P = 4{,}000\\text{ Pa}$ លើផ្ទៃ $S = 0.5\\text{ m}^2 \\implies F = 4{,}000 \\times 0.5 = 2{,}000\\text{ N}$។
3. **កម្រិតខ្ពស់ (បម្លែង cm²):** មនុស្សទម្ងន់ $600\\text{ N}$ ឈរលើផ្ទៃស្បែកជើងសរុប $300\\text{ cm}^2 = 0.03\\text{ m}^2 \\implies P = \\frac{600}{0.03} = 20{,}000\\text{ Pa} = 20\\text{ kPa}$។`,
    body_en: `## Pressure Practice
Solves $P = F/S$, $F = P\\cdot S$, and area conversion ($300\\text{ cm}^2 = 0.03\\text{ m}^2$).`,
  },
  {
    id: "les-g7-phys-u3-exam",
    grade: 7,
    sort_order: 9.9,
    title_km: "វិញ្ញាសាជំពូកទី ៣ ៖ អគ្គិសនីបឋម និងសម្ពាធ",
    title_en: "Unit 3 Exam: Electricity & Pressure",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ៣ លើសៀគ្វីអគ្គិសនី អាំងតង់ស៊ីតេ-តង់ស្យុង និងសម្ពាធបរិយាកាស",
    summary_en: "Unit 3 Physics capstone on circuit measurement, Ohm's relation, and hydrostatic/atmospheric pressure",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-u3-exam" },
    body_km: `## វិញ្ញាសាជំពូកទី ៣ រូបវិទ្យា
ផ្ទៀងផ្ទាត់ការតភ្ជាប់អំពែម៉ែត្រ (ស៊េរី) និងវ៉ុលម៉ែត្រ (ខ្នែង) ការគណនា $U = R \\cdot I$, សុវត្ថិភាពអគ្គិសនី, $P = F/S$ និងសម្ពាធបរិយាកាស។`,
    body_en: `## Unit 3 Physics Exam
Assesses ammeter/voltmeter wiring, $U = R\\cdot I$, electrical safety, and mechanical/atmospheric pressure.`,
  },

  // ============================================================================
  // GRADE 7 CHEMISTRY, BIOLOGY, EARTH SCIENCE
  // ============================================================================
  {
    id: "les-g7-chem-01-p1",
    grade: 7,
    sort_order: 1.5,
    title_km: "លំហាត់អនុវត្ត ៖ ចំណាត់ថ្នាក់សម្ភារៈ និងសុវត្ថិភាពគីមី",
    title_en: "Practice: Material Classes & Lab Hazard Symbols",
    summary_km: "ញែកលោហៈ ប្លាស្ទិច កែវ សេរ៉ាមិច សរសៃ និងអានសញ្ញាព្រមានគីមីក្នុងមន្ទីរពិសោធន៍",
    summary_en: "Sorting everyday materials by conductivity/strength and interpreting GHS chemical hazard pictograms",
    xp_reward: 35,
    estimated_minutes: 16,
    lessonType: "practice",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-01" },
    body_km: `## ១. ចំណាត់ថ្នាក់សម្ភារៈសំខាន់ៗ
- **លោហៈ (Metals — Cu, Fe, Al)៖** រឹង រលោង ចម្លងចរន្តអគ្គិសនី និងកម្ដៅបានល្អ ពត់ដំបាន។
- **ប្លាស្ទិច (Plastics — PVC, PE)៖** ស្រាល មិនចម្លងភ្លើង មិនច្រែះ តែមិនធន់កម្ដៅខ្លាំង។
- **កែវ និងសេរ៉ាមិច (Glass & Ceramics)៖** រឹង ធន់កម្ដៅ និងសារធាតុគីមី តែផុយងាយបែក (ជាអ៊ីសូឡង់អគ្គិសនី)។

## ២. សញ្ញាព្រមានមន្ទីរពិសោធន៍ (Lab Safety)
- **អណ្ដាតភ្លើង (Flammable)៖** ងាយឆេះ (អាល់កុល ប្រេងសាំង) $\\rightarrow$ ទុកឱ្យឆ្ងាយពីភ្លើង។
- **ដំណក់ស៊ីដៃ (Corrosive)៖** កាត់ស៊ីស្បែក និងលោហៈ (អាស៊ីតខ្លាំង បាសខ្លាំង) $\\rightarrow$ ពាក់ស្រោមដៃ និងវ៉ែនតាការពារ។
- **លលាដ៍ក្បាល (Toxic)៖** ពុលគ្រោះថ្នាក់ដល់ជីវិត។

## ៣. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ស្នូលខ្សែភ្លើងធ្វើពីទង់ដែង ហើយសំបកធ្វើពីប្លាស្ទិច ព្រោះ? **ទង់ដែងចម្លងភ្លើង ប្លាស្ទិចជាអ៊ីសូឡង់ការពារឆក់។**
2. **(មធ្យម):** ហេតុអ្វីអ្នកគីមីដាក់អាស៊ីតខ្លាំងក្នុងដបកែវជំនួសឱ្យដបដែក? **ព្រោះកែវមិនធ្វើប្រតិកម្មជាមួយអាស៊ីត ចំណែកដែករងការស៊ីរិចរឹល (Corrosive)។**
3. **(កម្រិតខ្ពស់):** ក្នុងថ្នាក់ពិសោធន៍ បើអាស៊ីតខ្ទាតលើដៃ តើត្រូវធ្វើអ្វីមុនគេ? **លាងសម្អាតនឹងទឹកស្អាតហូរច្រើនៗយ៉ាងតិច ១៥ នាទី** និងប្រាប់គ្រូភ្លាម (ហាមយកបាសខ្លាំងមកចាក់លើដៃផ្ទាល់!)។`,
    body_en: `## Material Classes & Lab Safety
Matches metals, plastics, glass, and ceramics to electrical/thermal properties and drills GHS hazard symbols (flammable, corrosive, toxic).`,
  },
  {
    id: "les-g7-chem-05-p1",
    grade: 7,
    sort_order: 5.4,
    title_km: "លំហាត់អនុវត្ត ៖ ជ្រើសរើសវិធីញែកល្បាយឱ្យត្រូវ",
    title_en: "Practice: Choosing Mixture Separation Methods",
    summary_km: "អនុវត្តជ្រើសវិធីច្រោះ ការរំហួត ការសំរាំង ការបំណិត និងដែកឆក់សម្រាប់ល្បាយច្រើនជំហាន",
    summary_en: "Multi-step separation workflows matching mixtures (sand+salt+water, oil+water, alcohol+water) to lab tools",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-05" },
    body_km: `## ១. តារាងផ្គូផ្គងល្បាយ និងវិធីញែក
1. **ខ្សាច់ + ទឹក** $\\rightarrow$ **វិធីច្រោះ (Filtration)** ដោយប្រើជីឡាវ និងក្រដាសច្រោះ។
2. **អំបិល + ទឹក (ចង់បានអំបិល)** $\\rightarrow$ **ការរំហួត (Evaporation)**។
3. **អាល់កុល ($78^\\circ\\text{C}$) + ទឹក ($100^\\circ\\text{C}$)** $\\rightarrow$ **ការបំណិត (Distillation)**។
4. **ប្រេងឆា + ទឹក** $\\rightarrow$ **ជីឡាវញែក / សំរាំង (Separating Funnel / Decantation)**។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កំទេចដែកលាយជាមួយស្ពាន់ធ័រ ប្រើអ្វីញែក? **ដែកឆក់ (Magnet)**។
2. **(មធ្យម):** បើចង់បានទឹកសាបពីទឹកសមុទ្រ (ចង់រក្សាទុកទឹក មិនឱ្យហួតបាត់) តើប្រើវិធីណា? **ការបំណិត (Distillation)** ព្រោះបំពង់ត្រជាក់ប្រមូលចំហាយទឹកឱ្យកកជាទឹកសុទ្ធវិញ។
3. **(កម្រិតខ្ពស់):** មានល្បាយ **ខ្សាច់ + អំបិល** តើត្រូវញែកតាមលំដាប់ប៉ុន្មានជំហាន? **៣ ជំហាន៖** (១) រំលាយក្នុងទឹក (អំបិលរលាយ ខ្សាច់អត់) $\\rightarrow$ (២) **ច្រោះ** យកខ្សាច់ទុកលើក្រដាស $\\rightarrow$ (៣) **រំហួត** ទឹកអំបិលដើម្បីយកអំបិលវិញ!`,
    body_en: `## Mixture Separation Practice
Covers single-step (magnet, filtration, decantation, evaporation, distillation) and 3-step sand + salt separation sequences.`,
  },
  {
    id: "les-g7-chem-05-p2",
    grade: 7,
    sort_order: 5.7,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាភាគរយម៉ាស និងទិន្នផលញែកល្បាយ",
    title_en: "Practice: Mixture Mass Percentage & Recovery",
    summary_km: "គណនាភាគរយធាតុផ្សំក្នុងល្បាយ ម៉ាសធាតុរក្សា និងបរិមាណបាត់បង់ពេលញែក",
    summary_en: "Calculating component percentages by mass in mixtures and tracking mass conservation across separation steps",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-05" },
    body_km: `## ១. រូបមន្តភាគរយធាតុផ្សំក្នុងល្បាយ
$$\\%\\text{ម៉ាសធាតុ } A = \\frac{m_A}{m_{\\text{ល្បាយសរុប}}} \\times 100\\%$$
ដោយផលបូកម៉ាសធាតុផ្សំដើមស្មើម៉ាសល្បាយសរុប (គ្មានបាត់បង់ម៉ាស)។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ល្បាយទម្ងន់ $50\\text{ g}$ មានដែក $15\\text{ g}$ និងខ្សាច់នៅសល់។ រកម៉ាសខ្សាច់៖ $50 - 15 = 35\\text{ g}$។
2. **(មធ្យម):** គណនាភាគរយម៉ាសនៃដែកក្នុងល្បាយខាងលើ៖
   $$\\%Fe = \\frac{15}{50} \\times 100\\% = 30\\%$$
3. **(កម្រិតខ្ពស់):** ល្បាយ $200\\text{ g}$ មានស្ករ $20\\%$, ខ្សាច់ $30\\%$ និងដីឥដ្ឋនៅសល់។ បើគេរំលាយក្នុងទឹក ច្រោះ រួចរំហួតទឹកស្ករ តើទទួលបានស្ករ និងដីឥដ្ឋប៉ុន្មានក្រាម?
   - $m_{\\text{ស្ករ}} = 200 \\times 20\\% = 40\\text{ g}$
   - $\\%\\text{ដីឥដ្ឋ} = 100\\% - 20\\% - 30\\% = 50\\% \\implies m_{\\text{ដីឥដ្ឋ}} = 100\\text{ g}$។`,
    body_en: `## Mixture Mass Composition
Calculates percent by mass of each component in heterogeneous mixtures and verifies total recovered mass.`,
  },
  {
    id: "les-g7-chem-u1-exam",
    grade: 7,
    sort_order: 5.9,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ រូបធាតុ ល្បាយ និងវិធីញែក",
    title_en: "Unit 1 Exam: Matter, Mixtures & Separation",
    summary_km: "វិញ្ញាសាបូកសរុបជំពូកទី ១ គីមីវិទ្យា ថ្នាក់ទី ៧ (ភាពរូប សម្ភារៈ ល្បាយ និងគណនាភាគរយ)",
    summary_en: "Unit 1 Chemistry assessment on states of matter, material safety, pure substances vs mixtures, separation workflows, and mass percentages",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-05" },
    body_km: `## ១. សង្ខេបខ្លឹមសារត្រៀមវិញ្ញាសាជំពូកទី ១
1. **ភាពរូបទាំង ៣ & កំណញើស/រលាយ/ហួត**។
2. **សម្ភារៈ & សុវត្ថិភាព៖** លោហៈ ប្លាស្ទិច កែវ សេរ៉ាមិច និងផ្លាកព្រមាន។
3. **សារធាតុបរិសុទ្ធ vs ល្បាយ៖** ចំណុចពុះថេរ ($100^\\circ\\text{C}$) ទល់នឹងល្បាយស្មើ/មិនស្មើសាច់។
4. **វិធីញែកល្បាយចម្រុះ** និង **ការគណនាភាគរយម៉ាស**។

## ២. លំហាត់សំខាន់ៗមុនប្រឡង
- ការញែក **ដែក + ខ្សាច់ + អំបិល** (៣ ដំណាក់កាល៖ ដែកឆក់ $\\rightarrow$ រំលាយក្នុងទឹក និងច្រោះ $\\rightarrow$ រំហួត)។
- សរុបល្បាយ $80\\text{ g}$ មានអំបិល $20\\text{ g} \\implies \\%\\text{អំបិល} = 25\\%$។`,
    body_en: `## Unit 1 Chemistry Exam
Comprehensive assessment of particle states, material classes, separation workflows, and mixture mass composition.`,
  },
  {
    id: "les-g7-chem-02-p1",
    grade: 7,
    sort_order: 2.5,
    title_km: "លំហាត់អនុវត្ត ៖ សញ្ញាប្រតិកម្មគីមី និងច្បាប់រក្សាម៉ាស",
    title_en: "Practice: Reaction Clues & Conservation of Mass",
    summary_km: "កំណត់បាតុភូតរូប-គីមី សង្កេតសញ្ញាប្រតិកម្ម និងគណនាម៉ាសតាមច្បាប់ឡាវ័រហ្ស៊ីយេ",
    summary_en: "Identifying physical vs chemical changes by observation cues and applying basic conservation of mass",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-02" },
    body_km: `## ១. ច្បាប់រក្សាម៉ាស (Law of Conservation of Mass — ឡាវ័រហ្ស៊ីយេ)
ក្នុងប្រព័ន្ធបិទជិត ផលបូកម៉ាសអង្គធាតុប្រតិករ **ស្មើ** ផលបូកម៉ាសផលិតផលជានិច្ច៖
$$\\sum m_{\\text{ប្រតិករ}} = \\sum m_{\\text{ផលិតផល}}$$
(ចំណាំ៖ ទោះដុតឈើ ឬភ្លើងឆេះ ប្រសិនបើថ្លឹងទាំងឧស្ម័ន $O_2$ ចូល និង $CO_2$ ចេញក្នុងកែវបិទ ម៉ាសសរុប **នៅថេរ**!)

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កាត់បន្ទះដែក រួចទុកចោលហាលភ្លៀងឱ្យច្រែះ។ មួយណាជារូប មួយណាជាគីមី? **កាត់ដែក = រូប; ច្រែះ = គីមី**។
2. **(មធ្យម):** ដុតកាបូន $12\\text{ g}$ ឆេះអស់ជាមួយអុកស៊ីសែន $32\\text{ g}$ ក្នុងប្រអប់បិទ។ រកម៉ាស $CO_2$ កកើត៖
   $$m(CO_2) = 12 + 32 = 44\\text{ g}$$
3. **(កម្រិតខ្ពស់):** ក្នុងកែវចំហ គេដាក់ម្សៅសូដា $10\\text{ g}$ ចូលទឹកខ្មេះ $50\\text{ g}$។ ក្រោយប្រតិកម្មមានពពុះឧស្ម័នហើរចេញ នៅសល់សូលុយស្យុង $56\\text{ g}$។ តើឧស្ម័ន $CO_2$ ភាយចេញអស់ប៉ុន្មានក្រាម?
   $$m(CO_2) = (10 + 50) - 56 = 4\\text{ g}$$`,
    body_en: `## Reaction Clues & Conservation of Mass
Applies reaction clues (gas, precipitate, color change) and Lavoisier's closed-system conservation of mass.`,
  },
  {
    id: "les-g7-chem-03-p1",
    grade: 7,
    sort_order: 3.5,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាកំហាប់ C% និងការពង្រាវទឹក",
    title_en: "Practice: Solution Concentration C% & Dilution",
    summary_km: "អនុវត្តគណនា C% ម៉ាសធាតុរលាយ ភាពរលាយ និងកំហាប់ថ្មីពេលថែមទឹក (ពង្រាវ)",
    summary_en: "Quantitative drills on percentage concentration, solute extraction, and dilution upon adding water",
    xp_reward: 35,
    estimated_minutes: 20,
    lessonType: "practice",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-03" },
    body_km: `## ១. ទម្រង់រូបមន្តទាំង ៣ នៃ $C\\%$
- $C\\% = \\frac{m_{\\text{ធាតុរលាយ}}}{m_{\\text{សូលុយស្យុង}}} \\times 100\\%$
- $m_{\\text{ធាតុរលាយ}} = \\frac{C\\% \\times m_{\\text{សូលុយស្យុង}}}{100\\%}$
- **ការពង្រាវ (Dilution — ថែមទឹក)៖** ម៉ាសធាតុរលាយ **នៅថេរ** តែ $m_{\\text{សូលុយស្យុង}}$ កើន $\\implies C\\%$ **ថយចុះ**។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** រំលាយស្ករ $25\\text{ g}$ ក្នុងទឹក $75\\text{ g}$។ រក $C\\%$៖ $m_{\\text{sol}} = 100\\text{ g} \\implies C\\% = 25\\%$។
2. **(មធ្យម):** មានសូលុយស្យុងអំបិល $15\\%$ ម៉ាស $200\\text{ g}$។ រកម៉ាសអំបិល និងទឹក៖
   $$m_{\\text{អំបិល}} = \\frac{15 \\times 200}{100} = 30\\text{ g}, \\quad m_{\\text{ទឹក}} = 170\\text{ g}$$
3. **(កម្រិតខ្ពស់):** ថែមទឹកសុទ្ធ $100\\text{ g}$ ចូលក្នុងសូលុយស្យុងអំបិល $200\\text{ g}$ កំហាប់ $15\\%$ ខាងលើ។ គណនាកំហាប់ថ្មី៖
   - អំបិលនៅដដែល $= 30\\text{ g}$
   - សូលុយស្យុងថ្មី $= 200 + 100 = 300\\text{ g}$
   - $C\\%_{\\text{ថ្មី}} = \\frac{30}{300} \\times 100\\% = 10\\%$។`,
    body_en: `## Concentration & Dilution Drills
Practises rearranging C% = (m_solute / m_solution) * 100% and computing new concentrations after adding water.`,
  },
  {
    id: "les-g7-chem-u2-exam",
    grade: 7,
    sort_order: 3.9,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ បាតុភូត និងសូលុយស្យុងទឹក",
    title_en: "Unit 2 Exam: Changes, Conservation & Solutions",
    summary_km: "វិញ្ញាសាបូកសរុបជំពូកទី ២ គីមីវិទ្យា ថ្នាក់ទី ៧ (រូប-គីមី រក្សាម៉ាស និង C%)",
    summary_en: "Unit 2 Chemistry assessment covering physical/chemical changes, Lavoisier mass conservation, saturation, and C% dilution",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-03" },
    body_km: `## វិញ្ញាសាជំពូកទី ២ គីមីវិទ្យា
ផ្ទៀងផ្ទាត់សមត្ថភាពញែកបាតុភូតរូប-គីមី, គណនាម៉ាសតាមច្បាប់រក្សាម៉ាស, កម្រិតឆ្អែត និងកំហាប់ភាគរយ $C\\%$ មុន-ក្រោយពង្រាវ។`,
    body_en: `## Unit 2 Chemistry Exam
Tests physical vs chemical classification, closed/open system mass conservation, solubility saturation, and solution dilution calculations.`,
  },
  {
    id: "les-g7-chem-04-p1",
    grade: 7,
    sort_order: 4.5,
    title_km: "លំហាត់អនុវត្ត ៖ ត្រីកោណអំពើឆេះ សុវត្ថិភាពភ្លើង និងបរិស្ថានខ្យល់",
    title_en: "Practice: Fire Triangle, Safety & Air Pollution",
    summary_km: "កត្តា ៣ នៃអំពើឆេះ វិធីពន្លត់អគ្គិភ័យត្រឹមត្រូវ និងផលប៉ះពាល់ការបំពុលបរិយាកាស",
    summary_en: "Combustion triangle (fuel, oxygen, ignition heat), fire extinguishing principles, and greenhouse/pollutant gases",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-04" },
    body_km: `## ១. ត្រីកោណអំពើឆេះ (Fire Triangle)
ភ្លើងអាចឆេះបាន លុះត្រាតែមានកត្តា ៣ គ្រប់ពេល៖
1. **ឥន្ធនៈ / អង្គធាតុឆេះ** (ឧ. ឈើ សាំង ហ្គាស)
2. **អុកស៊ីសែន ($O_2$)** គ្រប់គ្រាន់
3. **កម្ដៅដល់សីតុណ្ហភាពឆេះ (Ignition Heat)**
$\Rightarrow$ ដើម្បី **ពន្លត់ភ្លើង** គ្រាន់តែកាត់ផ្ដាច់កត្តាណាមួយក្នុង ៣ នេះ!

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** បំពង់ពន្លត់ភ្លើង $CO_2$ ពន្លត់ភ្លើងដោយរបៀបណា? **ដណ្ដើម/រារាំង $O_2$ មិនឱ្យប៉ះឥន្ធនៈ និងបន្ថយកម្ដៅ។**
2. **(មធ្យម):** ហេតុអ្វី **ហាមចាក់ទឹក** លើខ្ទះប្រេងឆាកំពុងឆេះ? **ព្រោះប្រេងស្រាលជាងទឹក (អណ្តែត) ហើយទឹកពុះខ្ទាតនាំភ្លើងរាលដាលធំឡើង** — ត្រូវគ្របគម្របបិតកុំឱ្យចូល $O_2$!
3. **(កម្រិតខ្ពស់):** ក្នុងថ្នាក់បិទជិត បើដុតទៀននៅក្រោមកែវកញ្ចក់ផ្កាប់ ខ្យល់ក្នុងកែវមាន $300\\text{ mL}$។ ហេតុអ្វីទៀនរលត់មុនខ្យល់អស់? **ព្រោះអុកស៊ីសែន ($21\\%$) ត្រូវបានប្រើអស់មុន នៅសល់តែអាសូត ($N_2$) និង $CO_2$ ដែលមិនទ្រទ្រង់ការឆេះ។**`,
    body_en: `## Combustion Triangle & Air Care
Drills removing fuel, oxygen, or heat to extinguish fires safely (including grease/electrical fires) and preventing CO2/CO air pollution.`,
  },
  {
    id: "les-g7-chem-u3-exam",
    grade: 7,
    sort_order: 6.9,
    title_km: "វិញ្ញាសាបូកសរុបថ្នាក់ទី ៧ ៖ ខ្យល់ អំពើឆេះ និងនិមិត្តសញ្ញាគីមី",
    title_en: "Unit 3 & Final Exam: Air, Combustion & Chemical Symbols",
    summary_km: "វិញ្ញាសាជំពូកទី ៣ និងបូកសរុបគីមីវិទ្យា ថ្នាក់ទី ៧ ទាំងមូល",
    summary_en: "Unit 3 and comprehensive Grade 7 Chemistry mastery exam covering air composition, fire safety, heating curves, and core symbols",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-06" },
    body_km: `## វិញ្ញាសាជំពូកទី ៣ និងបូកសរុបថ្នាក់ទី ៧
វាយតម្លៃសមត្ថភាពទាំងអស់៖
- គណនាមាឌ $O_2, N_2$ ក្នុងខ្យល់ និងគោលការណ៍ត្រីកោណអំពើឆេះ
- ក្រាបដុតកម្ដៅទឹក ($0^\\circ\\text{C}, 100^\\circ\\text{C}$) និងលក្ខណៈសារធាតុបរិសុទ្ធ
- និមិត្តសញ្ញាធាតុគីមីគ្រឹះ ($H, O, N, C, Na, Cl, Fe, Cu$) និងរូបមន្ត $H_2O, CO_2, NaCl$
- ការរំលឹកបូកសរុបកំហាប់ $C\\%$ និងការញែកល្បាយ។`,
    body_en: `## Unit 3 & Grade 7 Chemistry Final Exam
Comprehensive review across atmospheric percentages, fire safety, heating plateaus, element symbols, mixtures, and C%.`,
  },
  {
    id: "les-g7-bio-01-p1",
    grade: 7,
    sort_order: 1.5,
    title_km: "លំហាត់អនុវត្ត ៖ ប្រៀបធៀបកោសិកា និងពង្រីកមីក្រូទស្សន៍",
    title_en: "Practice: Cell Organelles & Microscope Magnification",
    summary_km: "ផ្ទៀងផ្ទាត់តួនាទីសរីរាង្គកោសិកា និងគណនាកម្លាំងពង្រីកសរុប $M = M_{\\text{ភ្នែក}} \\times M_{\\text{វត្ថុ}}$",
    summary_en: "Matching plant vs animal organelles and calculating microscope total magnification",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-01" },
    body_km: `## ១. កម្លាំងពង្រីកមីក្រូទស្សន៍អុបទិក (Microscope Formula)
$$M_{\\text{សរុប}} = M_{\\text{កែវភ្នែក (Eyepiece)}} \\times M_{\\text{កែវវត្ថុ (Objective)}}$$
ឧទាហរណ៍៖ កែវភ្នែក $10\\times$ និងកែវវត្ថុ $40\\times$ ពង្រីករូបភាពបាន $10 \\times 40 = 400\\times$។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កោសិកាបាក់តេរីឬសត្វមានសរីរាង្គរួមជាមួយរុក្ខជាតិអ្វីខ្លះ? **ភ្នាសកោសិកា ស៊ីតូប្លាស ណ្វៃយ៉ូ មីតូកុងឌ្រី** (សត្វ+រុក្ខជាតិ)។
2. **(មធ្យម):** កែវភ្នែក $10\\times$ ប្តូរកែវវត្ថុពី $10\\times$ ទៅ $40\\times$។ រកកម្លាំងពង្រីកថ្មី៖ **$400\\times$** (មើលឃើញកោសិកាធំជាងមុន ៤ ដង តែផ្ទៃមើលឃើញតូចចង្អៀតជាងមុន)។
3. **(កម្រិតខ្ពស់):** ក្រោមមីក្រូទស្សន៍ $400\\times$ កោសិកាមួយមើលឃើញប្រវែង $20\\text{ mm}$ ($20{,}000\\ \\mu\\text{m}$)។ ប្រវែងពិតនៃកោសិកានេះស្មើប៉ុន្មាន $\\mu\\text{m}$?
   $$L_{\\text{ពិត}} = \\frac{20{,}000\\ \\mu\\text{m}}{400} = 50\\ \\mu\\text{m}$$`,
    body_en: `## Organelles & Microscope Lab
Drills M_total = M_eyepiece * M_objective, real cell size calculation, and plant-exclusive organelle sorting.`,
  },
  {
    id: "les-g7-bio-02-p1",
    grade: 7,
    sort_order: 2.5,
    title_km: "លំហាត់អនុវត្ត ៖ សត្វឆ្អឹងកង ៥ ថ្នាក់ និងសត្វឥតឆ្អឹងកង",
    title_en: "Practice: Vertebrates (5 Classes) & Invertebrates",
    summary_km: "បែងចែកត្រី អំភីប៊ី ល្មូន បក្សី និងថនិកសត្វ ព្រមទាំងក្រុមសត្វឥតឆ្អឹងកងជុំវិញខ្លួន",
    summary_en: "Sorting vertebrate classes (fish, amphibians, reptiles, birds, mammals) and major invertebrate groups",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-02" },
    body_km: `## ១. សត្វមានឆ្អឹងកង ៥ ថ្នាក់ (Vertebrates)
1. **ត្រី (Fish)៖** ដកដង្ហើមដោយ **ស្រកី**, ឈាមត្រជាក់, មានស្រកា និងព្រុយ។
2. **អំភីប៊ី / ថលជលិក (Amphibians — កង្កែប គីង្គក់)៖** ស្បែកសើមរលោង រស់ក្នុងទឹកនិងលើគោក ពងក្នុងទឹក។
3. **ល្មូន (Reptiles — ពស់ ក្រពើ អណ្តើក)៖** ស្បែកស្ងួតមានស្រកា ដកដង្ហើមដោយសួត ពងសំបករឹងទន់។
4. **បក្សី (Birds)៖** ឈាមក្តៅ មាន **រោមស្លាប** ជើងពីរ ពងមានសំបកកំបោររឹង។
5. **ថនិកសត្វ (Mammals — គោ មនុស្ស ប្រជៀវ ត្រីបាឡែន)៖** ឈាមក្តៅ មានរោម ចិញ្ចឹមកូនដោយ **ទឹកដោះ**។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កណ្តូប និងពីងពាង ជាសត្វមានឆ្អឹងកង ឬឥតឆ្អឹងកង? **ឥតឆ្អឹងកង (សត្វជើងកង់ Arthropods)**។
2. **(មធ្យម):** ហេតុអ្វី **ផ្សោត និងត្រីបាឡែន** ចាត់ជា **ថនិកសត្វ** មិនមែនត្រី? **ព្រោះដកដង្ហើមដោយសួត កើតកូនជាសត្វ និងបំបៅកូនដោយទឹកដោះ!**
3. **(កម្រិតខ្ពស់):** ប្រៀបធៀប **កង្កែប** និង **ត្រកួត/បង្គួយ**៖ កង្កែបស្បែកសើមគ្មានស្រកា (ដកដង្ហើមតាមស្បែកនិងសួត) ជា **អំភីប៊ី**, ឯត្រកួតស្បែកស្ងួតមានស្រការឹងជា **ល្មូន**។`,
    body_en: `## Vertebrates & Invertebrates Practice
Distinguishes the 5 vertebrate classes (especially whales/bats as mammals and frogs vs reptiles) and common invertebrates.`,
  },
  {
    id: "les-g7-bio-u1-exam",
    grade: 7,
    sort_order: 2.9,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ កោសិកា មីក្រូទស្សន៍ និងចំណាត់ថ្នាក់ភាវៈរស់",
    title_en: "Unit 1 Exam: Cells, Microscopy & Classification",
    summary_km: "វិញ្ញាសាបូកសរុបជំពូកទី ១ ជីវវិទ្យា ថ្នាក់ទី ៧",
    summary_en: "Unit 1 Biology mastery assessment on cell structure, magnification, 5 kingdoms, and animal classes",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-02" },
    body_km: `## វិញ្ញាសាជំពូកទី ១ ជីវវិទ្យា
គ្របដណ្តប់កោសិការុក្ខជាតិ-សត្វ ការគណនាមីក្រូទស្សន៍ អាណាចក្រទាំង ៥ (Monera ដល់ Animalia) និងថ្នាក់សត្វឆ្អឹងកងទាំង ៥។`,
    body_en: `## Unit 1 Biology Exam
Evaluates organelles, magnification math, Whittaker 5 kingdoms, and vertebrate classification.`,
  },
  {
    id: "les-g7-bio-03-p1",
    grade: 7,
    sort_order: 3.5,
    title_km: "លំហាត់អនុវត្ត ៖ ការដឹកជញ្ជូនទឹក រំហួតទឹក និងស្តូម៉ាត",
    title_en: "Practice: Vascular Transport & Transpiration",
    summary_km: "អនុវត្តញែកស៊ីឡែម-ផ្លូអែម កត្តាបង្កើនរំហួតទឹក (Transpiration) និងតួនាទីរោមបឺត",
    summary_en: "Applied drills on xylem vs phloem direction, transpiration rate factors (wind, heat, stomata), and root hair adaptation",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-03" },
    body_km: `## ១. ការរំហួតទឹកតាមស្លឹក (Transpiration)
រុក្ខជាតិបញ្ចេញចំហាយទឹកតាម **ស្តូម៉ាត** ដើម្បី៖
1. បង្កើតកម្លាំងទាញទឹក និងអំបិលរ៉ែពីឫសឡើងដល់កំពូលដើមឈើខ្ពស់ (តាម **ស៊ីឡែម**);
2. ជួយបន្ថយកម្ដៅស្លឹកក្រោមកម្ដៅថ្ងៃខ្លាំង។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កាត់ដើមល្ហុង ឬផ្កាស្រស់ តើរោមបឺតឫសជួយរុក្ខជាតិដូចម្តេច? **បង្កើនផ្ទៃប៉ះដីដើម្បីស្រូបទឹក និងអំបិលរ៉ែបានច្រើនរហ័ស**។
2. **(មធ្យម):** ហេតុអ្វីពេលស្ទូងស្រូវ ឬដាំកូនឈើថ្មី កសិករតែងកាត់ស្លឹកចាស់ចេញខ្លះ? **កាត់បន្ថយការរំហួតទឹកតាមស្តូម៉ាត កុំឱ្យដើមស្រពោនងាប់មុនឫសថ្មីដុះរឹងមាំ។**
3. **(កម្រិតខ្ពស់):** រវាងថ្ងៃមានខ្យល់បក់ស្ងួត និងថ្ងៃសំណើមភ្លៀងជោគជាំ តើអត្រារំហួតទឹកតាមស្លឹកខ្ពស់ជាងនៅពេលណា? **ថ្ងៃមានខ្យល់បក់ស្ងួត និងពន្លឺថ្ងៃក្ដៅ** ព្រោះខ្យល់បក់នាំចំហាយទឹកជុំវិញស្លឹកចេញលឿន។`,
    body_en: `## Vascular Transport & Transpiration
Connects transpiration pull to xylem water flow, root hair surface area, and stomatal evaporation conditions.`,
  },
  {
    id: "les-g7-bio-04-p1",
    grade: 7,
    sort_order: 4.5,
    title_km: "លំហាត់អនុវត្ត ៖ ពិសោធន៍រស្មីសំយោគ និងការធ្វើតេស្តអាមីដុង",
    title_en: "Practice: Photosynthesis & Iodine Starch Test",
    summary_km: "វិភាគពិសោធន៍ស្លឹកគ្របក្រដាសខ្មៅ ការប្រើទឹកអ៊ីយ៉ូត (Iodine) រកអាមីដុង និងពពុះ $O_2$ លើសារ៉ាយ",
    summary_en: "Analyzing covered-leaf light experiments, iodine starch tests, and aquatic Elodea oxygen bubbling",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-04" },
    body_km: `## ១. ពិសោធន៍ផ្ទៀងផ្ទាត់រស្មីសំយោគ (Starch Iodine Test)
- **ទឹកអ៊ីយ៉ូត (Iodine)** ប្តូរពីពណ៌ត្នោតទៅជា **ពណ៌ខៀវ-ខ្មៅ** ពេលជួបអាមីដុង (Starch)។
- បិទក្រដាសខ្មៅលើផ្នែកមួយនៃស្លឹករុក្ខជាតិ រួចហាលថ្ងៃ ៤ ម៉ោង ស្ងោរលាងក្លរ៉ូភីលនឹងអាល់កុលក្ដៅ ហើយបន្តក់ទឹកអ៊ីយ៉ូត៖
  - ផ្នែកត្រូវថ្ងៃ $\\rightarrow$ **ឡើងពណ៌ខៀវ-ខ្មៅ** (មានអាមីដុង)។
  - ផ្នែកគ្របក្រដាសខ្មៅ $\\rightarrow$ **ពណ៌ត្នោតដដែល** (គ្មានពន្លឺ = គ្មានរស្មីសំយោគ)។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** សូលុយស្យុងអ៊ីយ៉ូតប្តូរជាពណ៌អ្វីបើស្លឹកមានផ្ទុកអាមីដុង? **ពណ៌ខៀវ-ខ្មៅ (Blue-black)**។
2. **(មធ្យម):** ដាក់សារ៉ាយទឹកក្រោមជីឡាវក្រោមពន្លឺថ្ងៃ ឃើញពពុះឧស្ម័នផុសឡើង។ បើបង្រៀកអំពូលភ្លើងចូលជិត អត្រាពពុះយ៉ាងណា? **កើនឡើងលឿនជាងមុន (ពពុះ $O_2$ ច្រើន)**។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីក្នុងពិសោធន៍ស្លឹក ត្រូវស្ងោរស្លឹកក្នុងអាល់កុលក្តៅជាមុន មុននឹងបន្តក់ទឹកអ៊ីយ៉ូត? **ដើម្បីដកពណ៌បៃតងក្លរ៉ូភីលចេញ (ឱ្យស្លឹកស) ទើបមើលឃើញពណ៌ខៀវ-ខ្មៅនៃប្រតិកម្មអ៊ីយ៉ូតបានច្បាស់!**`,
    body_en: `## Photosynthesis Lab Practice
Covers light/chlorophyll starch iodine tests, alcohol decolorization, and aquatic oxygen rate factors.`,
  },
  {
    id: "les-g7-bio-u2-exam",
    grade: 7,
    sort_order: 4.9,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ សរីរាង្គរុក្ខជាតិ ផ្កា និងរស្មីសំយោគ",
    title_en: "Unit 2 Exam: Plants, Reproduction & Photosynthesis",
    summary_km: "វិញ្ញាសាបូកសរុបជំពូកទី ២ ជីវវិទ្យា ថ្នាក់ទី ៧",
    summary_en: "Unit 2 Biology assessment covering roots/xylem/phloem, floral parts, germination, and photosynthesis",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-04" },
    body_km: `## វិញ្ញាសាជំពូកទី ២ ជីវវិទ្យា
វាយតម្លៃសមត្ថភាពលើស៊ីឡែម-ផ្លូអែម ស្តូម៉ាត កេសរឈ្មោល-ញី ដំណុះគ្រាប់ និងពិសោធន៍រស្មីសំយោគ។`,
    body_en: `## Unit 2 Biology Exam
Assesses plant vascular transport, flower anatomy, seed germination requirements, and starch test reasoning.`,
  },
  {
    id: "les-g7-bio-05-p1",
    grade: 7,
    sort_order: 5.5,
    title_km: "លំហាត់អនុវត្ត ៖ សំណាញ់អាហារ និងពីរ៉ាមីតថាមពល ១០%",
    title_en: "Practice: Food Webs & 10% Energy Pyramid",
    summary_km: "គណនាថាមពលហូរតាមកម្រិតចិញ្ចឹម (ច្បាប់ ១០%) និងវិភាគផលប៉ះពាល់ក្នុងសំណាញ់អាហារ",
    summary_en: "Applying the 10% trophic energy transfer law and predicting population cascades in complex food webs",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-05" },
    body_km: `## ១. ច្បាប់ផ្ទេរថាមពល ១០% (10% Rule)
រាល់ពេលឆ្លងពីកម្រិតចិញ្ចឹមមួយទៅកម្រិតបន្ទាប់ មានថាមពលប្រមាណ **១០% ប៉ុណ្ណោះ** ត្រូវបានស្តុកផ្ទេរទៅអ្នកស៊ី (៩០% បាត់បង់ជាកម្ដៅ ការធ្វើចលនា និងកាកសំណល់)។
$$E_{\\text{កម្រិតបន្ទាប់}} = 0.1 \\times E_{\\text{កម្រិតមុន}}$$

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** បើស្មៅផលិតថាមពល $10{,}000\\text{ kcal}$ តើកណ្តូប (អ្នកប្រើទី ១) ទទួលបានថាមពលប៉ុន្មាន? **$1{,}000\\text{ kcal}$** ($10\\%$ នៃ $10{,}000$)។
2. **(មធ្យម):** បន្តពីលំហាត់ ១ (**ស្មៅ → កណ្តូប → កង្កែប → ពស់**) តើពស់ទទួលបានថាមពលប៉ុន្មាន?
   - កណ្តូប = $1{,}000\\text{ kcal}$ $\\rightarrow$ កង្កែប = $100\\text{ kcal}$ $\\rightarrow$ ពស់ = **$10\\text{ kcal}$**!
3. **(កម្រិតខ្ពស់):** ក្នុងវាលស្រែ (**ស្រូវ → កណ្តុរ → ពស់**) បើមនុស្សបរបាញ់ពស់អស់ពីតំបន់ តើចំនួនកណ្តុរ និងទិន្នផលស្រូវប្រែប្រួលយ៉ាងណា? **ចំនួនកណ្តុរកើនឡើងយ៉ាងគំហុកព្រោះអស់សត្រូវ ហើយផលស្រូវធ្លាក់ចុះយ៉ាងធ្ងន់ធ្ងរ!**`,
    body_en: `## Food Webs & 10% Energy Rule
Teaches trophic energy attenuation ($E_{n+1} = 10\\% \\cdot E_n$) and predator-prey cascade predictions.`,
  },
  {
    id: "les-g7-bio-u3-exam",
    grade: 7,
    sort_order: 7.9,
    title_km: "វិញ្ញាសាបូកសរុបថ្នាក់ទី ៧ ៖ អេកូឡូស៊ី និងជីវវិទ្យាទូទៅ",
    title_en: "Unit 3 & Final Exam: Ecosystems, Biodiversity & Grade 7 Mastery",
    summary_km: "វិញ្ញាសាជំពូកទី ៣ និងបូកសរុបជីវវិទ្យា ថ្នាក់ទី ៧ (កោសិកា រុក្ខជាតិ អេកូឡូស៊ី និងអភិរក្ស)",
    summary_en: "Comprehensive Grade 7 Biology final covering trophic pyramids, Tonle Sap conservation, cells, and photosynthesis",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-07" },
    body_km: `## វិញ្ញាសាជំពូកទី ៣ និងបូកសរុបថ្នាក់ទី ៧
វាយតម្លៃបូកសរុបគ្រប់ជំពូក៖
1. កោសិការុក្ខជាតិ-សត្វ និងមីក្រូទស្សន៍
2. អាណាចក្រទាំង ៥ និងចំណាត់ថ្នាក់សត្វ
3. រស្មីសំយោគ និងការបន្តពូជផ្កា
4. ខ្សែច្រវាក់ចំណីអាហារ ច្បាប់ ១០% និងការអភិរក្សទន្លេសាប-ព្រៃកោងកាង។`,
    body_en: `## Unit 3 & Grade 7 Biology Final Exam
Comprehensive review across cellular biology, plant physiology, trophic energy, and Cambodian biodiversity conservation.`,
  },
  {
    id: "les-g7-earth-05-p1",
    grade: 7,
    sort_order: 5.5,
    title_km: "លំហាត់អនុវត្ត ៖ ខ្នាតតារាសាស្ត្រ AU និងល្បឿនពន្លឺ",
    title_en: "Practice: Astronomical Units (AU) & Solar Distances",
    summary_km: "គណនាចម្ងាយភពជាខ្នាត AU ($1\\text{ AU} = 150\\text{ លាន }\\text{km}$) និងរយៈពេលពន្លឺធ្វើដំណើរពីព្រះអាទិត្យ",
    summary_en: "Calculating planetary orbital radii in Astronomical Units (AU) and sunlight travel time (c = 300,000 km/s)",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-05" },
    body_km: `## ១. ខ្នាតតារាសាស្ត្រ (Astronomical Unit — AU)
- **$1\\text{ AU}$** = ចម្ងាយមធ្យមពី **ព្រះអាទិត្យ ទៅ ផែនដី** $\\approx 150{,}000{,}000\\text{ km}$ ($150\\text{ លានគីឡូម៉ែត្រ}$)។
- **ល្បឿនពន្លឺ ($c$)៖** $300{,}000\\text{ km/s}$ $\\rightarrow$ ពន្លឺព្រះអាទិត្យមកដល់ផែនដីប្រហែល $500\\text{ s} \\approx$ **៨ នាទី ២០ វិនាទី**!

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ភពអង្គារនៅចម្ងាយ $1.5\\text{ AU}$ ពីព្រះអាទិត្យ។ គិតជាគីឡូម៉ែត្រស្មើប៉ុន្មាន? **$1.5 \\times 150 = 225\\text{ លាន }\\text{km}$**។
2. **(មធ្យម):** ភពព្រហស្បតិ៍នៅចម្ងាយ $5.2\\text{ AU}$។ តើពន្លឺព្រះអាទិត្យចំណាយពេលប្រហែលប៉ុន្មាននាទីទើបដល់ព្រហស្បតិ៍? ($1\\text{ AU} \\approx 8.33\\text{ នាទី} \\implies 5.2 \\times 8.33 \\approx$ **៤៣.៣ នាទី**)។
3. **(កម្រិតខ្ពស់):** ផ្កាយមួយស្ថិតនៅចម្ងាយ $4.2\\text{ ឆ្នាំពន្លឺ (Light-years)}$ ពីផែនដី។ បើពន្លឺចេញពីផ្កាយនោះថ្ងៃនេះ តើមនុស្សមើលឃើញពន្លឺនោះនៅឆ្នាំណា? **៤.២ ឆ្នាំក្រោយ** (ពន្លឺដែលយើងឃើញយប់នេះ គឺជាអតីតកាល ៤.២ ឆ្នាំមុន!)។`,
    body_en: `## Astronomical Units & Light Speed
Applies 1 AU = 150 million km and c = 300,000 km/s (~8.3 min Earth transit) to planetary orbits and light-years.`,
  },
  {
    id: "les-g7-earth-06-p1",
    grade: 7,
    sort_order: 6.5,
    title_km: "លំហាត់អនុវត្ត ៖ សូរ្យគ្រាស ចន្ទគ្រាស និងល្វែងម៉ោង",
    title_en: "Practice: Eclipses & Earth Time Zones",
    summary_km: "ប្រៀបធៀបសូរ្យគ្រាស-ចន្ទគ្រាស និងគណនាល្វែងម៉ោងតាមរយៈបណ្ដោយ ($15^\\circ = 1\\text{ ម៉ោង}$)",
    summary_en: "Distinguishing solar (S-M-E) vs lunar (S-E-M) eclipses and calculating longitude time shifts (15° per hour)",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-06" },
    body_km: `## ១. សូរ្យគ្រាស និងចន្ទគ្រាស
- **សូរ្យគ្រាស (Solar Eclipse — ថ្ងៃដាច់ខែ)៖** **ព្រះអាទិត្យ — ព្រះច័ន្ទ — ផែនដី** (ព្រះច័ន្ទបាំងព្រះអាទិត្យ)។
- **ចន្ទគ្រាស (Lunar Eclipse — ថ្ងៃពេញបូណ៌មី)៖** **ព្រះអាទិត្យ — ផែនដី — ព្រះច័ន្ទ** (ស្រមោលផែនដីបាំងព្រះច័ន្ទ)។

## ២. ល្វែងម៉ោងតាមរយៈបណ្ដោយ ($360^\\circ / 24\\text{ h} = 15^\\circ\\text{/ម៉ោង}$)
កម្ពុជានៅរយៈបណ្ដោយប្រហែល $105^\\circ\\text{ E}$ $\\implies \\frac{105}{15} =$ **UTC + 7 ម៉ោង**។

## ៣. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ពេលកើត **ចន្ទគ្រាស** តើអ្វីស្ថិតនៅកណ្ដាល? **ផែនដី**។
2. **(មធ្យម):** នៅភ្នំពេញ (UTC+7) ម៉ោង ១៥:០០ (3 PM)។ តើនៅទីក្រុងឡុងដ៍ (UTC+0) ម៉ោងប៉ុន្មាន? **$15:00 - 7 = 08:00$ ព្រឹក** (ខាងកើតម៉ោងលឿនជាងខាងលិច)។
3. **(កម្រិតខ្ពស់):** ទីក្រុងតូក្យូស្ថិតនៅរយៈបណ្ដោយ $135^\\circ\\text{ E}$ (UTC+9)។ បើនៅតូក្យូម៉ោង ១១:០០ យប់ តើនៅភ្នំពេញ ($105^\\circ\\text{ E}$) ម៉ោងប៉ុន្មាន? **គម្លាត $30^\\circ = 2$ ម៉ោង $\\implies 11:00 - 2 = 09:00$ យប់**។`,
    body_en: `## Eclipses & Time Zones
Compares S-M-E solar eclipses vs S-E-M lunar eclipses and computes global time offsets using 15° longitude = 1 hour (Cambodia UTC+7).`,
  },
  {
    id: "les-g7-earth-u1-exam",
    grade: 7,
    sort_order: 6.9,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ប្រព័ន្ធព្រះអាទិត្យ និងចលនាផែនដី",
    title_en: "Unit 1 Exam: Solar System & Earth Motions",
    summary_km: "វិញ្ញាសាបូកសរុបជំពូកទី ១ ផែនដីវិទ្យា ថ្នាក់ទី ៧ (ភពទាំង ៨, AU, រដូវកាល, សូរ្យគ្រាស-ចន្ទគ្រាស)",
    summary_en: "Unit 1 Astronomy exam covering planetary order, AU light times, 23.5° axial tilt seasons, eclipses, and time zones",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-06" },
    body_km: `## វិញ្ញាសាជំពូកទី ១ ផែនដីវិទ្យា
វាយតម្លៃភពថ្ម-ភពឧស្ម័ន ខ្នាត AU មូលហេតុរដូវកាល ($23.5^\\circ$) វដ្តព្រះច័ន្ទ សូរ្យគ្រាស-ចន្ទគ្រាស និងល្វែងម៉ោងកម្ពុជា (UTC+7)។`,
    body_en: `## Unit 1 Astronomy Exam
Evaluates planets, AU timing, tilted-axis seasons, eclipses, and longitude time zones.`,
  },
  {
    id: "les-g7-earth-01-p1",
    grade: 7,
    sort_order: 1.5,
    title_km: "លំហាត់អនុវត្ត ៖ កម្តៅជម្រៅ រញ្ជួយដី និងផ្លាកតិចតូនិច",
    title_en: "Practice: Geothermal Depth & Tectonic Quakes",
    summary_km: "គណនាកំណើនសីតុណ្ហភាពក្នុងសំបកដី ផ្លាកតិចតូនិចរំកិល និងរង្វាស់រញ្ជួយដី Richter",
    summary_en: "Calculating geothermal gradients (30°C/km), mantle convection plate drift, and Richter seismic energy scales",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-01" },
    body_km: `## ១. កំណើនកម្ដៅតាមជម្រៅ (Geothermal Gradient)
ក្នុងសំបកផែនដី សីតុណ្ហភាពកើនឡើងប្រហែល **$30^\\circ\\text{C}$ រៀងរាល់ជម្រៅ $1\\text{ km}$**!
$$T = T_{\\text{ផ្ទៃដី}} + 30 \\times d_{\\text{km}}$$

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កម្លាំងអ្វីនៅក្នុងអាវផែនដី (Mantle) រុញផ្លាកទ្វីបឱ្យរំកិលបង្ករញ្ជួយដី? **ចរន្តរបនកម្ដៅម៉ាក់ម៉ា (Mantle Convection Currents)**។
2. **(មធ្យម):** ផ្ទៃដីខាងលើមានសីតុណ្ហភាព $25^\\circ\\text{C}$។ គណនាសីតុណ្ហភាពក្នុងអណ្តូងរ៉ែជម្រៅ $3\\text{ km}$៖
   $$T = 25 + 30 \\times 3 = 115^\\circ\\text{C}$$
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីប្រទេសកម្ពុជាកម្រមានរញ្ជួយដីធំ និងភ្នំភ្លើងផ្ទុះដូចប្រទេសជប៉ុន ឬឥណ្ឌូនេស៊ី? **ព្រោះកម្ពុជាស្ថិតនៅចំកណ្ដាលផ្លាកអឺរ៉ាស៊ី-ស៊ុនដា ឆ្ងាយពីព្រំដែនប៉ះទង្គិចផ្លាកតិចតូនិច (Ring of Fire)!**`,
    body_en: `## Geothermal Gradient & Plate Tectonics
Applies the 30°C/km crustal geothermal gradient and explains Cambodia's low seismic risk far from plate boundaries.`,
  },
  {
    id: "les-g7-earth-02-p1",
    grade: 7,
    sort_order: 2.5,
    title_km: "លំហាត់អនុវត្ត ៖ ស្រទាប់ដី (Soil Horizons) និងភូគព្ភកម្ពុជា",
    title_en: "Practice: Soil Profile (O-A-B-C) & Cambodian Geology",
    summary_km: "ស្រទាប់មមោក ដីស្រទាប់លើ ដីឥដ្ឋ សំណឹកដី និងថ្មកំបោរ-ថ្មបាសាល់នៅកម្ពុជា",
    summary_en: "Tracing O-A-B-C-R soil horizons, humus fertility, erosion control, and Cambodia's sandstone/limestone/basalt regions",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-02" },
    body_km: `## ១. ស្រទាប់ដីទាំង ៥ (Soil Profile)
- **ស្រទាប់ O (Organic)៖** ស្លឹកឈើពុក និងមមោក (Humus) សម្បូរជីជាតិ។
- **ស្រទាប់ A (Topsoil)៖** ដីខ្មៅជីជាតិ សម្បូរមមោក និងរ៉ែ — **ជាស្រទាប់ដាំដំណាំល្អបំផុត**!
- **ស្រទាប់ B (Subsoil)៖** ដីឥដ្ឋ និងរ៉ែលិចចុះ (ពណ៌ក្រហម/លឿង)។
- **ស្រទាប់ C & R៖** បំណែកថ្មពុក និងថ្មមេរឹង (Bedrock)។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ស្រទាប់ដីណាមានជីជាតិខ្ពស់បំផុតសម្រាប់ឫសដំណាំ? **ស្រទាប់ A (Topsoil) និង O (មមោក)**។
2. **(មធ្យម):** ដីក្រហមនៅខេត្តកំពង់ចាម និងរតនគិរី (សមស្របដាំកៅស៊ូ-ម្រេច) កើតពីការសឹករេចរឹលនៃថ្មប្រភេទណា? **ថ្មបាសាល់ (Basalt — ថ្មម៉ាក់ម៉ា)**។
3. **(កម្រិតខ្ពស់):** ភ្នំកំបោរនៅកំពត មានល្អាងភ្នំស្អាតៗ (ដូចល្អាងភ្នំឈ្ងោក) ដោយសារអ្វី? **ទឹកភ្លៀងលាយ $CO_2$ មានជាតិអាស៊ីតខ្សោយរំលាយថ្មកំបោរ (Limestone) រាប់លានឆ្នាំ!**`,
    body_en: `## Soil Horizons & Cambodian Geology
Covers topsoil/humus conservation against erosion, basalt-derived red soils (Kampong Cham), sandstone heritage (Phnom Kulen), and limestone caves (Kampot).`,
  },
  {
    id: "les-g7-earth-u2-exam",
    grade: 7,
    sort_order: 2.9,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ភូគព្ភផែនដី វដ្តថ្ម និងដី",
    title_en: "Unit 2 Exam: Geosphere, Rock Cycle & Soils",
    summary_km: "វិញ្ញាសាបូកសរុបជំពូកទី ២ ផែនដីវិទ្យា ថ្នាក់ទី ៧",
    summary_en: "Unit 2 Geosphere mastery exam covering interior layers, geothermal depth, rock transformations, fossils, and soil horizons",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-02" },
    body_km: `## វិញ្ញាសាជំពូកទី ២ ផែនដីវិទ្យា
គ្របដណ្តប់សំបក-អាវ-ស្នូល, គណនាកម្ដៅ $30^\\circ\\text{C/km}$, វដ្តថ្ម (ម៉ាក់ម៉ា-កម្ទេចកំណ-ប្រែក្លាយ), ផូស៊ីល និងស្រទាប់ដី O-A-B-C។`,
    body_en: `## Unit 2 Geosphere Exam
Evaluates Earth's core/mantle structure, geothermal gradient calculations, rock genesis, and soil fertility.`,
  },
  {
    id: "les-g7-earth-03-p1",
    grade: 7,
    sort_order: 3.5,
    title_km: "លំហាត់អនុវត្ត ៖ ទន្លេមេគង្គ-ទន្លេសាប និងធនធានទឹក",
    title_en: "Practice: Mekong-Tonle Sap Hydrology & Water Care",
    summary_km: "បាតុភូតទឹកហូរបញ្រ្ចាសចូលបឹងទន្លេសាប និងការគណនាបរិមាណទឹកសាប-ការពារទឹកក្រោមដី",
    summary_en: "Explaining Tonle Sap seasonal flow reversal, global freshwater math, and preventing groundwater contamination",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-03" },
    body_km: `## ១. អច្ឆរិយភាពទន្លេសាប (Seasonal Flow Reversal)
- **រដូវវស្សា (ឧសភា-តុលា)៖** ទឹកទន្លេមេគង្គឡើងខ្ពស់ជាងបឹង $\\rightarrow$ **ហូរចូលបឹងទន្លេសាប** (ពង្រីកផ្ទៃបឹងពី $\\sim 2{,}700\\text{ km}^2$ ដល់ $\\sim 15{,}000\\text{ km}^2$!)។
- **រដូវប្រាំង (វិច្ឆិកា-មេសា)៖** ទឹកមេគង្គស្រកចុះ $\\rightarrow$ **ហូរត្រឡប់ចេញពីបឹងទន្លេសាប** ទៅទន្លេមេគង្គ (បង្ហូរទឹកសាបទប់ទឹកប្រៃនៅតំបន់ដីសណ្ត!)។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** រដូវវស្សាទឹកហូរពីទន្លេមេគង្គទៅណា? **ហូរចូលបឹងទន្លេសាប**។
2. **(មធ្យម):** ក្រាលស៊ីម៉ង់ត៍គ្របដីទីក្រុងទាំងអស់ធ្វើឱ្យប៉ះពាល់អ្វីក្នុងវដ្តទឹក? **កាត់បន្ថយការជ្រាបចូលដី (Infiltration) ធ្វើឱ្យទឹកជំនន់ឆាប់លិចផ្លូវ និងទឹកក្រោមដីអណ្តូងថយចុះ។**
3. **(កម្រិតខ្ពស់):** ផ្ទៃបឹងទន្លេសាបពង្រីកពី $2{,}500\\text{ km}^2$ នៅរដូវប្រាំង ដល់ $15{,}000\\text{ km}^2$ នៅរដូវវស្សា។ តើវាពង្រីកធំជាងមុនប៉ុន្មានដង? **$15{,}000 \\div 2{,}500 = 6$ ដង!**`,
    body_en: `## Mekong-Tonle Sap Hydrology
Explains Cambodia's unique seasonal flow reversal, urban paving impacts on infiltration/flooding, and freshwater conservation.`,
  },
  {
    id: "les-g7-earth-04-p1",
    grade: 7,
    sort_order: 4.5,
    title_km: "លំហាត់អនុវត្ត ៖ ខ្យល់មូសុងកម្ពុជា និងសុវត្ថិភាពអាកាសធាតុ",
    title_en: "Practice: Cambodian Monsoons & Extreme Weather",
    summary_km: "វិភាគទិសខ្យល់មូសុងនិរតី-ឦសាន ខ្យល់ជំនោរសមុទ្រ-ដីគោក និងការការពារពេលមានព្យុះរន្ទះ",
    summary_en: "Mapping SW rainy and NE dry monsoons, day/night coastal breezes, and thunderstorm safety rules",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-04" },
    body_km: `## ១. របបខ្យល់មូសុងនៅកម្ពុជា
- **រដូវវស្សា (ឧសភា - តុលា)៖** **ខ្យល់មូសុងនិរតី (SW)** បក់ពីមហាសមុទ្រឥណ្ឌា និងឈូងសមុទ្រថៃ នាំចំហាយទឹកពេញ និងភ្លៀងធ្លាក់ជោគជាំ។
- **រដូវប្រាំង (វិច្ឆិកា - មេសា)៖** **ខ្យល់មូសុងឦសាន (NE)** បក់ពីដីគោកអាស៊ីចុះមកក្រោម នាំខ្យល់ស្ងួត និងត្រជាក់ (ខែធ្នូ-មករា)។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ខែវិច្ឆិកា (ពិធីបុណ្យអុំទូក) ត្រូវនឹងខ្យល់មូសុងអ្វី? **ខ្យល់មូសុងឦសាន** (ចូលរដូវប្រាំងត្រជាក់ស្រួល)។
2. **(មធ្យម):** នៅឆ្នេរកែបពេល **យប់ជ្រៅ** ដីត្រជាក់លឿនជាងទឹកសមុទ្រ។ តើខ្យល់បក់ពីដីគោកចេញទៅសមុទ្រ ឬពីសមុទ្រមកដី? **ដីត្រជាក់=សម្ពាធខ្ពស់ $\\rightarrow$ សមុទ្រក្តៅ=សម្ពាធទាប $\\implies$ ខ្យល់បក់ពីដីទៅសមុទ្រ (Land Breeze)**។
3. **(កម្រិតខ្ពស់):** ពេលមានផ្គររន្ទះនៅវាលស្រែ ហេតុអ្វី **ហាមឈរជ្រកក្រោមដើមឈើខ្ពស់ឯកោ**? **ព្រោះរន្ទះតែងរកចំណុចខ្ពស់បំផុតដើម្បីបញ្ចេញបន្ទុកអគ្គិសនីដល់ដី ហើយដើមឈើសើមចម្លងភ្លើងមកមនុស្សក្បែរ!**`,
    body_en: `## Cambodian Monsoons & Safety
Applies pressure gradients to SW/NE monsoons, night land breezes, and lightning safety in open fields.`,
  },
  {
    id: "les-g7-earth-u3-exam",
    grade: 7,
    sort_order: 6.99,
    title_km: "វិញ្ញាសាបូកសរុបថ្នាក់ទី ៧ ៖ តារាសាស្ត្រ ភូគព្ភ និងបរិយាកាស",
    title_en: "Unit 3 & Final Exam: Comprehensive Grade 7 Earth Science",
    summary_km: "វិញ្ញាសាជំពូកទី ៣ និងបូកសរុបផែនដីវិទ្យា ថ្នាក់ទី ៧ ទាំងមូល",
    summary_en: "Comprehensive Grade 7 Earth Science mastery exam across water cycle, atmosphere, monsoons, rocks, and solar system",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-04" },
    body_km: `## វិញ្ញាសាជំពូកទី ៣ និងបូកសរុបផែនដីវិទ្យា ថ្នាក់ទី ៧
វាយតម្លៃសមត្ថភាពទាំង ៣ ជំពូក៖
1. ប្រព័ន្ធព្រះអាទិត្យ ខ្នាត AU អ័ក្សទ្រេត $23.5^\\circ$ និងសូរ្យគ្រាស-ចន្ទគ្រាស
2. ស្រទាប់ផែនដី (Crust–Mantle–Core), កំណើនកម្ដៅ $30^\\circ\\text{C/km}$ និងវដ្តថ្ម
3. វដ្តទឹក អច្ឆរិយភាពបឹងទន្លេសាប ស្រទាប់អូហ្សូន និងខ្យល់មូសុងកម្ពុជា។`,
    body_en: `## Unit 3 & Grade 7 Earth Science Final Exam
Comprehensive review of astronomy, geosphere/rocks, Tonle Sap hydrology, atmosphere, and monsoons.`,
  },

  // ============================================================================
  // GRADE 7 KHMER, ENGLISH, HISTORY, GEOGRAPHY, ICT, MORALITY
  // ============================================================================
  {
    id: "les-g7-khmer-03-p1",
    grade: 7,
    sort_order: 100.5,
    title_km: "លំហាត់អនុវត្ត ៖ ន័យត្រង់-ន័យធៀប និងសុភាសិតខ្មែរ",
    title_en: "Practice: Literal vs Figurative Meaning & Proverbs",
    summary_km: "បកស្រាយន័យត្រង់-ន័យធៀប សុភាសិតខ្មែរ និងពាក្យបណ្តៅក្នុងព្រេងកថា",
    summary_en: "Decoding literal vs figurative meaning and moral applications of traditional Khmer proverbs",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-03" },
    body_km: `## ១. ន័យត្រង់ និងន័យធៀប (Literal vs. Figurative)
- **ន័យត្រង់៖** អត្ថន័យដើមចំៗតាមពាក្យ (ឧ. «ដៃកខ្វក់» = មានដីប្រឡាក់លើដៃ)។
- **ន័យធៀប (ន័យប្រៀប)៖** អត្ថន័យបង្កប់អប់រំ ឬសីលធម៌ (ឧ. «ដៃស្អាត» = ស្មោះត្រង់ មិនពុករលួយ; «ចិត្តល្អក្រ» = ស្រាលចិត្តទន់ជ្រាយ)។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** សុភាសិត **«តក់ៗពេញបំពង់»** អប់រំពីអ្វី? **ការសន្សំសំចៃ និងការប្រឹងប្រែងរៀនបន្តិចម្តងៗដោយព្យាយាមគង់តែសម្រេច**។
2. **(មធ្យម):** «ក្រពើលាក់ធ្មេញ» ជាន័យត្រង់ ឬន័យធៀប? **ន័យធៀប** — សំដៅលើមនុស្សធ្វើពុតស្លូត តែបង្កប់គំនិតអាក្រក់។
3. **(កម្រិតខ្ពស់):** ផ្គូផ្គង៖ «មានដំបៅទើបរុយរោម» ប្រដៅយ៉ាងណា? **ទាល់តែខ្លួនឯងមានកំហុស ឬចំណុចខ្សោយ ទើបអ្នកដទៃរិះគន់ ឬបំផ្លាញបាន**!`,
    body_en: `## Proverbs & Figurative Meaning
Practises extracting figurative lessons from Khmer proverbs and distinguishing literal vs metaphorical expressions.`,
  },
  {
    id: "les-g7-khmer-01-p1",
    grade: 7,
    sort_order: 101.5,
    title_km: "លំហាត់អនុវត្ត ៖ រាប់ព្យាង្គ កាត់ចង្វាក់ និងចំណាប់ចួនកាព្យ",
    title_en: "Practice: Khmer Poetic Meter & Rhyme",
    summary_km: "ហ្វឹកហាត់រាប់ព្យាង្គ បំពេញពាក្យចុងចួន និងផ្ទៀងផ្ទាត់បទកាកគតិ និងបទពាក្យ ៧",
    summary_en: "Interactive drills counting syllables, matching rhyme pairs, and checking meter in Kak-Kati & 7-Syllable stanzas",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-01" },
    body_km: `## ១. វិធីរាប់ព្យាង្គខ្មែរត្រឹមត្រូវ
រាប់តាមចំនួនសំឡេងបញ្ចេញ៖ «សិក្សា» = ២ ព្យាង្គ (*សិក-សា*), «អរិយធម៌» = ៤ ព្យាង្គ (*អៈ-រិ-យៈ-ធម៌*), «ប្រទេស» = ២ ព្យាង្គ (*ប្រ-ទេស*)។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ឃ្លា «ប្រឹងរៀនកុំខ្ជិល» មានប៉ុន្មានព្យាង្គ? **៤ ព្យាង្គ** (*ប្រឹង-រៀន-កុំ-ខ្ជិល*)។
2. **(មធ្យម):** បំពេញឃ្លាទី ២ ក្នុងបទកាកគតិ (ត្រូវចួនព្យាង្គទី ៤ នឹងឃ្លាទី ១)៖
   - ឃ្លា ១៖ «សូមប្អូនខំ**រៀន**» (ព្យាង្គ ៤ = រៀន)
   - ឃ្លា ២៖ «កុំបីទំ**នៀន** / ព្យាយាមឱ្យ**មាន** / ...» $\\rightarrow$ **កុំបីឥតអៀន / ព្យាយាមមានប្រាជ្ញ** (ពាក្យចួនសូរ **-ៀន** ដូចជា **អៀន / ធៀន / ឈាន**)!
3. **(កម្រិតខ្ពស់):** ឃ្លាទី ១ បទពាក្យ ៧៖ «នាពេលព្រលឹមស្រស់ត្រ**កាល**»។ តើពាក្យទី ៤ នៃឃ្លាទី ២ ត្រូវចួនសូរអ្វី? **សូរ «-ាល»** (ដូចជា កាល, វាល, ស្គាល់, បណ្ដាល)។`,
    body_en: `## Khmer Poetry Practice
Drills Khmer phonological syllable counting, caesura breaks, and completing rhyme slots cleanly.`,
  },
  {
    id: "les-g7-khmer-u1-exam",
    grade: 7,
    sort_order: 101.9,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ អំណាន សុភាសិត និងកាព្យឃ្លោង",
    title_en: "Unit 1 Exam: Reading, Proverbs & Poetry",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ១ ភាសាខ្មែរ ថ្នាក់ទី ៧",
    summary_en: "Unit 1 Khmer Literature assessment on folktale morals, figurative proverbs, and classical meters",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-01" },
    body_km: `## វិញ្ញាសាជំពូកទី ១ ភាសាខ្មែរ
វាយតម្លៃការវិភាគរឿងព្រេងខ្មែរ ការបកស្រាយន័យធៀបសុភាសិត និងក្បួនចាប់ចំណាប់ចួនបទកាកគតិ និងបទពាក្យ ៧។`,
    body_en: `## Unit 1 Khmer Exam
Tests folktale comprehension, proverb interpretation, and Khmer poetic structures.`,
  },
  {
    id: "les-g7-khmer-02-p1",
    grade: 7,
    sort_order: 102.5,
    title_km: "លំហាត់អនុវត្ត ៖ ផ្នត់ដើម ផ្នត់ជែក និងពាក្យកម្លាយខ្មែរ",
    title_en: "Practice: Khmer Affixes (Prefixes & Infixes)",
    summary_km: "វិភាគពាក្យឫស ផ្នត់ដើម (ព- ប- ក-) និងផ្នត់ជែក (-ន់- -ម- -ណ-) បង្កើតពាក្យកម្លាយខ្មែរ",
    summary_en: "Breaking down Khmer root words, prefixes, and infixes (-mn-, -n-) to form derived nouns and causative verbs",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-02" },
    body_km: `## ១. កម្លាយពាក្យខ្មែរដោយផ្នត់ (Khmer Affixation)
ភាសាខ្មែរជាភាសាមន-ខ្មែរ ប្រើ **ផ្នត់ដើម (Prefix)** និង **ផ្នត់ជែក (Infix)** ដើម្បីបង្កើតពាក្យថ្មី៖
- **ផ្នត់ដើម (ព-, ប-, ស-, ក-)៖** ដេក $\\rightarrow$ **ប**ណ្ដេក; រៀន $\\rightarrow$ **ប**ង្រៀន; ហើរ $\\rightarrow$ **ប**ង្ហើរ។
- **ផ្នត់ជែក (-ម-, -ន-, -ណ-, -ង-)៖**
  - កើត + **-ំណ-** $\\rightarrow$ **កំណើត** (កិរិយា $\\rightarrow$ នាម)
  - គិត + **-ំន-** $\\rightarrow$ **គំនិត**
  - ស្លាប់ + **-ម-** $\\rightarrow$ **សម្លាប់** (ធ្វើឱ្យស្លាប់)
  - ច្រើន + **-ម-** $\\rightarrow$ **ចម្រើន** / ដឹង + **-ណ-** $\\rightarrow$ **ដំណឹង**

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** រកពាក្យឫសនៃ **«គំនិត»** និង **«ដំណឹង»**៖ **គិត** និង **ដឹង**។
2. **(មធ្យម):** បំប្លែងពាក្យឫស «**ដើរ**» និង «**លឿន**» ដោយប្រើផ្នត់ជែក (**-ំណ-**, **-ប-**)៖ ដើរ $\\rightarrow$ **ដំណើរ**, លឿន $\\rightarrow$ **ល្បឿន**!
3. **(កម្រិតខ្ពស់):** ពាក្យ «**ពន្យល់**» មកពីពាក្យឫស និងផ្នត់អ្វី? **ពាក្យឫស «យល់» + ផ្នត់ដើម «ពន់- / ព-»** (ធ្វើឱ្យគេយល់ = បង្ហាញឱ្យយល់)!`,
    body_en: `## Khmer Morphology (Prefixes & Infixes)
Explores Khmer prefixation (ព-, ប-) and infixation (-ំណ-, -ម-, -ំន-) converting base verbs into nouns or causatives.`,
  },
  {
    id: "les-g7-khmer-04-p1",
    grade: 7,
    sort_order: 113.5,
    title_km: "លំហាត់អនុវត្ត ៖ ថ្នាក់ពាក្យ ល្បះ និងសង្ឃសព្ទ-រាជសព្ទ",
    title_en: "Practice: Khmer Grammar, Clauses & Polite Registers",
    summary_km: "អនុវត្តបែងចែកនាម-កិរិយា ល្បះទោល-ផ្សំ ករណនាម និងប្តូរពាក្យសាមញ្ញទៅសង្ឃសព្ទ-រាជសព្ទ",
    summary_en: "Grammar drills covering clause identification, instrumental nouns, and exact Sanghasap/Reachasap selection",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-04" },
    body_km: `## ១. លំហាត់វេយ្យាករណ៍ និងសង្ឃសព្ទ-រាជសព្ទ
- **សង្ឃសព្ទ (ព្រះសង្ឃ)៖** ឆាន់ (ហូប), សឹង (ដេក), និមន្ត (ទៅ/មក), គង់ (នៅ/អង្គុយ), អាពាធ (ឈឺ), សុគត / អនិច្ចធម្ម (ស្លាប់)។
- **រាជសព្ទ (ព្រះមហាក្សត្រ)៖** សោយ (ហូប), ផ្ទំ (ដេក), យាង (ទៅ/មក), ប្រឈួន (ឈឺ), សុវណ្ណគត (ស្លាប់)។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កែល្បះឱ្យសមរម្យ៖ «ព្រះសង្ឃដើរចេញពីវត្ត» $\\rightarrow$ **«ព្រះសង្ឃនិមន្តចេញពីវត្ត»**។
2. **(មធ្យម):** «ស្បែកជើង, កន្ត្រៃ, ប៊ិច» ជានាមប្រភេទណា? **ករណនាម** (នាមសម្គាល់ឧបករណ៍)។
3. **(កម្រិតខ្ពស់):** ផ្គូផ្គងត្រឹមត្រូវ៖ ព្រះសង្ឃ(១) ហូប + (២) ឈឺ; ព្រះមហាក្សត្រ(៣) ដេក + (៤) ដើរ $\\rightarrow$ **(១) ឆាន់, (២) អាពាធ, (៣) ផ្ទំ, (៤) យាង**!`,
    body_en: `## Khmer Grammar & Registers Practice
Practises accurate matching of monastic vs royal verbs and clause types.`,
  },
  {
    id: "les-g7-khmer-u2-exam",
    grade: 7,
    sort_order: 114.9,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ វេយ្យាករណ៍ ពាក្យកម្លាយ និងរាជសព្ទ",
    title_en: "Unit 2 Exam: Khmer Grammar, Morphology & Registers",
    summary_km: "វិញ្ញាសាវាស់សមត្ថភាពជំពូកទី ២ ភាសាខ្មែរ ថ្នាក់ទី ៧",
    summary_en: "Unit 2 Khmer assessment covering word classes, prefix/infix derivation, clauses, and royal/monastic registers",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-04" },
    body_km: `## វិញ្ញាសាជំពូកទី ២ ភាសាខ្មែរ
សង្ខេបថ្នាក់ពាក្យ ពាក្យឫស-ពាក្យកម្លាយ (**ពន្យល់, កំណើត, ចម្រើន**) ល្បះទោល-ល្បះផ្សំ និងរាជសព្ទ-សង្ឃសព្ទ។`,
    body_en: `## Unit 2 Khmer Exam
Evaluates parts of speech, root/affix morphology, and polite registers.`,
  },
  {
    id: "les-g7-khmer-05-p1",
    grade: 7,
    sort_order: 114.5,
    title_km: "លំហាត់អនុវត្ត ៖ គម្រោងតែងសេចក្ដី និងសំបុត្រផ្លូវការ",
    title_en: "Practice: Essay Outlining & Formal Letters",
    summary_km: "តម្រៀបគំនិតតែងសេចក្ដីពណ៌នា ៣ ផ្នែក និងសរសេរលិខិតសុំច្បាប់-សំណេរផ្លូវការ",
    summary_en: "Organizing 3-part descriptive outlines, vivid modifiers, and Cambodian formal leave-request letters",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-05" },
    body_km: `## ១. ទម្រង់សំបុត្រសុំច្បាប់ឈប់សម្រាកផ្លូវការ
១. ទីកន្លែង កាលបរិច្ឆេទ និងគោរពជូន (លោកនាយក / លោកគ្រូ-អ្នកគ្រូ)
២. ខ្លឹមសារស្នើសុំ (ថ្ងៃខែឈប់, មូលហេតុច្បាស់លាស់, ការសន្យារៀនបំពេញវិញ)
៣. ពាក្យគួរសមបញ្ចប់ (សេចក្ដីគោរពរាប់អានដ៏ខ្ពង់ខ្ពស់) និងហត្ថលេខា-ឈ្មោះសិស្ស + អាណាព្យាបាល។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ពេលសុំច្បាប់ពីគ្រូ តើត្រូវប្រើពាក្យគោរពណា? **គោរពជូន... / សូមមេត្តាអនុញ្ញាត...**។
2. **(មធ្យម):** តម្រៀបតួសេចក្ដីពណ៌នាផ្ទះ៖ «ទិដ្ឋភាពខាងក្រៅ(របង សួន) $\\rightarrow$ បន្ទប់ទទួលភ្ញៀវ $\\rightarrow$ បន្ទប់គេង/រៀន» (ពីក្រៅទៅក្នុង ជាលំដាប់ច្បាស់លាស់)។
3. **(កម្រិតខ្ពស់):** កែឃ្លាពណ៌នាសាមញ្ញឱ្យមានសោភ័ណភាព៖ «សាលាខ្ញុំមានដើមឈើ» $\\rightarrow$ **«ទីធ្លាសាលាខ្ញុំត្រជាក់ត្រឈឹងត្រឈៃដោយម្លប់ដើមក្ងោកដ៏ធំត្រសុំ»**!`,
    body_en: `## Essay Outlining & Formal Letters
Practises structuring formal leave letters and upgrading flat descriptive lines into vivid prose.`,
  },
  {
    id: "les-g7-khmer-u3-exam",
    grade: 7,
    sort_order: 115.9,
    title_km: "វិញ្ញាសាបូកសរុបថ្នាក់ទី ៧ ៖ អក្ខរាវិរុទ្ធ កាព្យ វេយ្យាករណ៍ និងសំណេរ",
    title_en: "Unit 3 & Final Exam: Grade 7 Khmer Literature Mastery",
    summary_km: "វិញ្ញាសាជំពូកទី ៣ និងបូកសរុបភាសាខ្មែរ ថ្នាក់ទី ៧ ទាំងមូល",
    summary_en: "Comprehensive Grade 7 Khmer exam covering orthography, punctuation, essays, 5W news, meters, and morphology",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-06" },
    body_km: `## វិញ្ញាសាជំពូកទី ៣ និងបូកសរុបថ្នាក់ទី ៧
វាយតម្លៃសមត្ថភាពភាសាខ្មែរទាំងមូល៖
1. អក្ខរាវិរុទ្ធវចនានុក្រម ជួន ណាត និងសទិសសូរ (**នៃ/ន័យ, អនុញ្ញាត, ឱ្យ**)
2. កាព្យឃ្លោង (បទកាកគតិ និងបទពាក្យ ៧)
3. ថ្នាក់ពាក្យ ពាក្យកម្លាយ និងរាជសព្ទ-សង្ឃសព្ទ
4. សំណេរពណ៌នា ៣ ផ្នែក និងអត្ថបទព័ត៌មាន 5W+1H។`,
    body_en: `## Unit 3 & Grade 7 Khmer Final Exam
Comprehensive Grade 7 mastery check across orthography, composition, poetry, and grammar.`,
  },
  {
    id: "les-g7-eng-03-p1",
    grade: 7,
    sort_order: 103.5,
    title_km: "Practice: Numbers, Countries, Days & There Is/Are",
    title_en: "Practice: Numbers, Countries, Days & There Is/Are",
    summary_km: "ហ្វឹកហាត់លេខ ១-១០០ ថ្ងៃក្នុងសប្ដាហ៍ សញ្ជាតិ (Cambodia/Cambodian) និង There is vs There are",
    summary_en: "Practising cardinal numbers, days of the week, countries/nationalities, and singular/plural There is / There are",
    xp_reward: 35,
    estimated_minutes: 16,
    lessonType: "practice",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-03" },
    body_km: `## ១. There is vs. There are
- **There is + នាមឯកវចនៈ (១)៖** *There is a whiteboard in our classroom.*
- **There are + នាមពហុវចនៈ (២+)៖** *There are 35 desks in the room.*
- **សំណួរ៖** *How many students are there?* — *There are forty students.*

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** *Cambodia → **Cambodian**; Japan → **Japanese**; France → **French**.*
2. **(មធ្យម):** *_____ two big libraries at our school.* (**There are**)
3. **(កម្រិតខ្ពស់):** ថ្ងៃពុធស្ថិតនៅចន្លោះថ្ងៃអង្គារ និងព្រហស្បតិ៍៖ *Wednesday is **between** Tuesday **and** Thursday.*`,
    body_en: `## Numbers, Nationalities & There Is/Are
Drills existential 'There is / There are' agreement, nationalities, and calendar expressions.`,
  },
  {
    id: "les-g7-eng-04-p1",
    grade: 7,
    sort_order: 109.5,
    title_km: "Practice: Family Trees, Rooms & Asking Directions",
    title_en: "Practice: Family Trees, Rooms & Asking Directions",
    summary_km: "អនុវត្តកម្មសិទ្ធិ ('s), បន្ទប់ផ្ទះ និងការប្រាប់ផ្លូវ (Turn left/right, Go straight, Across from)",
    summary_en: "Applied drills with family relationships, possessive apostrophe-s, and street/school directions",
    xp_reward: 35,
    estimated_minutes: 16,
    lessonType: "practice",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-04" },
    body_km: `## ១. Asking & Giving Directions
- *Excuse me, where is the post office?*
- ***Go straight** along Monivong Boulevard, then **turn left** at the corner. It is **opposite / across from** the market.*

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កូនប្រុសរបស់បងប្អូនម្ដាយ/ឪពុក គឺជា **cousin**; ប្អូនស្រីម្ដាយ គឺជា **aunt**។
2. **(មធ្យម):** បន្ទប់ណាសម្រាប់ចម្អិនអាហារ? **kitchen** (ចំណែកងូតទឹក = **bathroom**)។
3. **(កម្រិតខ្ពស់):** កែកម្មសិទ្ធិពហុវចនៈ៖ *The students books* $\\rightarrow$ *The **students'** books* (ដាក់សញ្ញា **'** ក្រោយ **-s** សម្រាប់សិស្សច្រើននាក់!)។`,
    body_en: `## Family Trees, Rooms & Directions
Practises plural possessives, family terminology, and simple direction commands.`,
  },
  {
    id: "les-g7-eng-u1-exam",
    grade: 7,
    sort_order: 109.9,
    title_km: "Unit 1 Exam: Introductions, To Be & Prepositions",
    title_en: "Unit 1 Exam: Introductions, To Be & Prepositions",
    summary_km: "វិញ្ញាសាជំពូកទី ១ ភាសាអង់គ្លេស ថ្នាក់ទី ៧ (am/is/are, There is/are, Prepositions)",
    summary_en: "Unit 1 English A1 assessment covering 'to be', possessive adjectives, There is/are, and spatial prepositions",
    xp_reward: 45,
    estimated_minutes: 18,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-04" },
    body_km: `## Unit 1 English Review
ផ្ទៀងផ្ទាត់ការប្រើ *am/is/are*, *There is/There are*, *my/his/her*, និង *in/on/under/between/next to*។`,
    body_en: `## Unit 1 English Exam
Covers introductions, 'to be' agreement, possessives, and prepositions of place.`,
  },
  {
    id: "les-g7-eng-01-p1",
    grade: 7,
    sort_order: 105.5,
    title_km: "Practice: Present Simple, Time & School Timetables",
    title_en: "Practice: Present Simple, Time & School Timetables",
    summary_km: "លំហាត់បំពេញ -s/-es, do/does, ប្រាប់ម៉ោង (quarter past / half past) និងកាលវិភាគសិក្សា",
    summary_en: "A1 grammar and vocabulary drills combining Present Simple rules with telling time and class schedules",
    xp_reward: 35,
    estimated_minutes: 16,
    lessonType: "practice",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-01" },
    body_km: `## ១. Telling Time (ការប្រាប់ម៉ោង)
- *07:00 = seven o'clock* | *07:15 = quarter past seven*
- *07:30 = half past seven* | *07:45 = quarter to eight*
- ប្រើ **at** ជាមួយម៉ោង (*Class starts **at** 7:30*) និង **on** ជាមួយថ្ងៃ (*on Monday*)។

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** *7:30* និយាយយ៉ាងណា? **half past seven** (ឬ *seven thirty*)។
2. **(មធ្យម):** *What time _____ Biology start? — It _____ at half past eight.* (**does ... starts**)
3. **(កម្រិតខ្ពស់):** ផ្គុំល្បះ៖ *at / wakes up / 5:30 / Usually / Sophea / .* $\\rightarrow$ *Usually, Sophea wakes up **at** 5:30.*`,
    body_en: `## Present Simple & Telling Time
Reinforces time prepositions (at + clock time, on + weekday), -s/-es rules, and do/does questions.`,
  },
  {
    id: "les-g7-eng-05-p1",
    grade: 7,
    sort_order: 111.5,
    title_km: "Practice: At the Market, Countable & Uncountable Nouns",
    title_en: "Practice: Shopping, Some/Any & How Much/Many",
    summary_km: "ការសួរតម្លៃ (How much is it?) នាមរាប់បាន-មិនបាន និងការប្រើប្រាស់ some / any",
    summary_en: "Market shopping dialogues (Riels), countable vs uncountable food nouns, and using some/any & How much/many",
    xp_reward: 35,
    estimated_minutes: 16,
    lessonType: "practice",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-05" },
    body_km: `## ១. Countable vs Uncountable Nouns & Some/Any
- **Countable (រាប់បាន → How many?):** *bananas, mangoes, eggs, books.*
- **Uncountable (រាប់មិនបាន → How much?):** *rice, water, sugar, milk, money.*
- **some** (ប្រយោគស្រប & ការជូន): *I need **some** rice.* | **any** (បដិសេធ & សំណួរ): *Do we have **any** eggs?*

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** *_____ mangoes do you want?* (**How many** ព្រោះ *mangoes* រាប់បាន)។
2. **(មធ្យម):** *There isn't _____ sugar left in the jar.* (**any** ព្រោះប្រយោគបដិសេធ *isn't*)។
3. **(កម្រិតខ្ពស់):** ទិញអង្ករ $5\\text{ kg}$ តម្លៃ $3{,}000\\text{ Riels/kg}$៖ *How **much** are 5 kilos of rice? — **They are 15,000 riels**.*`,
    body_en: `## Market English & Quantifiers
Differentiates How many vs How much and affirmative 'some' vs negative/question 'any'.`,
  },
  {
    id: "les-g7-eng-u2-exam",
    grade: 7,
    sort_order: 112.5,
    title_km: "Unit 2 Exam: Routines, Adverbs & Market Quantifiers",
    title_en: "Unit 2 Exam: Routines, Adverbs & Quantifiers",
    summary_km: "វិញ្ញាសាជំពូកទី ២ ភាសាអង់គ្លេស ថ្នាក់ទី ៧",
    summary_en: "Unit 2 English assessment covering Present Simple, time prepositions, frequency adverbs, and some/any",
    xp_reward: 45,
    estimated_minutes: 18,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-05" },
    body_km: `## Unit 2 English Exam
វាយតម្លៃ *Present Simple (-s/-es, doesn't)*, *at/on* ជាមួយម៉ោង/ថ្ងៃ, *on foot*, *always → never*, និង *some/any/How much-many*។`,
    body_en: `## Unit 2 English Exam
Evaluates daily routines, frequency placement, transport phrasing, and countable/uncountable quantifiers.`,
  },
  {
    id: "les-g7-eng-02-p1",
    grade: 7,
    sort_order: 113.2,
    title_km: "Practice: Irregular Past Verbs & Yesterday Stories",
    title_en: "Practice: Irregular Past Verbs & Past Narratives",
    summary_km: "លំហាត់បំប្លែងកិរិយាមិនប្រក្រតី V1 → V2 និងរៀបល្បះអតីតកាល with didn't / Did",
    summary_en: "Conjugating high-frequency irregular verbs (go, eat, buy, write, see) and fixing common did/didn't errors",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-02" },
    body_km: `## ១. High-Frequency Irregular Past Verbs (V1 → V2)
*go → went* | *see → saw* | *eat → ate* | *drink → drank* | *buy → bought* | *write → wrote* | *read → read (/red/)* | *swim → swam*

## ២. លំហាត់គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** *Yesterday, we _____ (eat) nom banh chok for breakfast.* (**ate**)។
2. **(មធ្យម):** *She _____ (not / buy) any mangoes at the market.* (**didn't buy** — ប្រើ V1!)។
3. **(កម្រិតខ្ពស់):** *Where _____ you (go) last Water Festival? — I _____ to Kampot.* (**did ... go ... went**)។`,
    body_en: `## Irregular Past Practice
Drills core irregular verb stems and reinforces V1 base form after did/didn't.`,
  },
  {
    id: "les-g7-eng-u3-exam",
    grade: 7,
    sort_order: 113.9,
    title_km: "Unit 3 & Final Exam: Tenses, Modals & Grade 7 English Mastery",
    title_en: "Unit 3 & Final Exam: Grade 7 English Mastery",
    summary_km: "វិញ្ញាសាជំពូកទី ៣ និងបូកសរុបភាសាអង់គ្លេស ថ្នាក់ទី ៧ (To Be, Present Simple/Continuous, Past Simple & Reading)",
    summary_en: "Comprehensive Grade 7 English exam contrasting Present Simple, Present Continuous, Past Simple, and reading comprehension",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-06" },
    body_km: `## Unit 3 & Grade 7 English Final Exam
គ្របដណ្តប់កាលទាំង ៣ និងវេយ្យាករណ៍ស្នូល៖
1. Verb *to be* & Prepositions (*in, on, under, between*)
2. *Present Simple* (*every day*, *-s/-es*) vs *Present Continuous* (*now*, *am/is/are + V-ing*)
3. Modals (*can / must*) & *some / any / How much / How many*
4. *Past Simple* (*yesterday*, *went, saw, bought, didn't + V1*) និងអំណានអត្ថបទខ្លី។`,
    body_en: `## Unit 3 & Grade 7 English Final Exam
Comprehensive Grade 7 assessment across tenses, quantifiers, modals, and A1/A2 reading comprehension.`,
  },
  {
    id: "les-g7-hist-03-p1",
    grade: 7,
    sort_order: 115.5,
    title_km: "លំហាត់អនុវត្ត ៖ កាលប្បវត្តិ និងអរិយធម៌ដងទន្លេបុរាណ",
    title_en: "Practice: Chronology & River-Valley Civilizations",
    summary_km: "គណនាសតវត្ស ចន្លោះឆ្នាំ មុន គ.ស.-គ.ស. និងប្រៀបធៀបអេហ្ស៊ីប-មេសូប៉ូតាមី",
    summary_en: "Practicing BCE/CE timeline calculations and contrasting Nile and Tigris-Euphrates civilizations",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-03-p1" },
    body_km: `## ១. គោលបំណងលំហាត់អនុវត្ត
- ហ្វឹកហាត់បំប្លែង **ឆ្នាំ $\\rightarrow$ សតវត្ស** និងគណនារយៈពេលឆ្លងកាត់សករាជ។
- ផ្គូផ្គងទន្លេ របៀបសរសេរ និងច្បាប់គ្រប់គ្រងនៃអរិយធម៌បុរាណ។

## ២. តារាងរូបមន្តកាលប្បវត្តិ
- **រកសតវត្ស (ស.វ.)៖** យកលេខខ្ទង់រយបូក ១ (លើកលែងឆ្នាំចុះដោយ ០០)៖ ឧ. ឆ្នាំ **១៧៩២ មុន គ.ស.** $\\rightarrow$ $17 + 1 =$ **សតវត្សទី ១៨ មុន គ.ស.**; ឆ្នាំ **៨០០ នៃ គ.ស.** $\\rightarrow$ **សតវត្សទី ៨ នៃ គ.ស.**។
- **ចម្ងាយពេលឆ្លងសករាជ៖** $\\text{ចំនួនឆ្នាំ} = \\text{ឆ្នាំមុន គ.ស.} + \\text{ឆ្នាំនៃ គ.ស.}$។

## ៣. ឧទាហរណ៍អនុវត្ត ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** បើស្តេចហាមូរ៉ាប៊ីប្រកាសក្រមច្បាប់នៅឆ្នាំ **១៧៥០ មុន គ.ស.** តើស្ថិតក្នុងសតវត្សទីប៉ុន្មានមុន គ.ស.? $17 + 1 =$ **សតវត្សទី ១៨ មុន គ.ស.**។
2. **(មធ្យម):** ភស្តុតាងល្អាងស្ពានមានអាយុប្រហែល **៧០០០ មុន គ.ស.** រហូតដល់ឆ្នាំ **២០០០ នៃ គ.ស.** តើមានអាយុសរុបប៉ុន្មានឆ្នាំ? $7000 + 2000 =$ **៩០០០ ឆ្នាំ**។
3. **(កម្រិតខ្ពស់):** ផ្គូផ្គងចំណុចខុសគ្នា៖ *Cuneiform* សង្កត់លើដីឥដ្ឋសើមដោយឫស្សី/ឈើមុខត្រីកោណនៅ **មេសូប៉ូតាមី** រីឯ *Hieroglyphs* គូរជាអក្សររូបភាពលើក្រដាស **Papyrus** នៅ **អេហ្ស៊ីប**។

## ៤. កំហុសដែលត្រូវចៀសវាង
- ឆ្នាំដែលបញ្ចប់ដោយ **០០** (ដូច ៦០០, ១៩០០) **មិនត្រូវបូក ១ ថែមទៀតទេ** ឧ. ឆ្នាំ ១៩០០ ជាឆ្នាំចុងក្រោយនៃសតវត្សទី **១៩**!`,
    body_en: `## Practice: Chronology & River Civilizations
Trains century identification, cross-era BCE-to-CE duration calculation, and comparing Egyptian vs Mesopotamian writing and legal codes.`,
  },
  {
    id: "les-g7-hist-u1-exam",
    grade: 7,
    sort_order: 116.8,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ មូលដ្ឋានប្រវត្តិវិទ្យា និងអរិយធម៌ពិភពលោកបុរាណ",
    title_en: "Unit 1 Exam: Ancient World Civilizations",
    summary_km: "វិញ្ញាសាត្រួតពិនិត្យជំពូកទី ១ គ្របដណ្តប់កាលប្បវត្តិ អេហ្ស៊ីប មេសូប៉ូតាមី ក្រិក រ៉ូម ឥណ្ឌា និងចិន",
    summary_en: "Unit 1 cumulative exam spanning chronology, river-valley civilizations, Greece, Rome, India, and China",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-u1-exam" },
    body_km: `## ១. វិសាលភាពវិញ្ញាសាជំពូកទី ១
1. **កាលប្បវត្តិ៖** បំប្លែងឆ្នាំជាសតវត្ស និងប្រៀបធៀប មុន គ.ស. vs នៃ គ.ស.។
2. **អរិយធម៌ដងទន្លេ៖** មេសូប៉ូតាមី (ទីគ្រីស-អឺប្រាត) និងអេហ្ស៊ីប (នីល)។
3. **អរិយធម៌បុរាណផ្សេងទៀត៖** ក្រិក (អាតែន-ស្ប៉ាតា) រ៉ូម (ព្រឹទ្ធសភា-ច្បាប់ ១២ បន្ទះ) ឥណ្ឌា (ពុទ្ធ-ព្រហ្មញ្ញ-លេខសូន្យ) ចិន (ខុងជឺ-ផ្លូវសូត្រ-ក្រដាស)។

## ២. លំហាត់ត្រៀមសំខាន់ ៣ កម្រិត
- **(មូលដ្ឋាន):** រាជធានីប្រជាធិបតេយ្យដំបូងនៃក្រិកគឺ **អាតែន**; ចក្រភពសាងសង់ Colosseum និងផ្លូវថ្នល់រឹងមាំគឺ **រ៉ូម**។
- **(មធ្យម):** តើអ្វីជាភស្តុតាង **ប្រភពដើម (Primary Source)**? កំណត់ត្រាផ្ទាល់របស់ទូតចិន (កាំងថាយ) ឬសិលាចារឹកថ្មពីសម័យកាលនោះផ្ទាល់ (មិនមែនសៀវភៅសិក្សាសរសេរឡើងក្រោយទេ)។
- **(កម្រិតខ្ពស់):** ផ្លូវសូត្រទាំងផ្លូវគោក និង **ផ្លូវសមុទ្រ** តភ្ជាប់អរិយធម៌ចិន ឥណ្ឌា និងរ៉ូម ដោយនាំឱ្យតំបន់អាស៊ីអាគ្នេយ៍ (នគរភ្នំ) ក្លាយជាច្រកកណ្តាលដ៏រុងរឿង!`,
    body_en: `## Unit 1 Exam: World Civilizations
Synthesizes historical source evaluation, cross-civilization achievements, and ancient global trade networks.`,
  },
  {
    id: "les-g7-hist-01-p1",
    grade: 7,
    sort_order: 103.5,
    title_km: "លំហាត់អនុវត្ត ៖ បែងចែកសម័យកាលបុរេប្រវត្តិ និងស្ថានីយកម្ពុជា",
    title_en: "Practice: Prehistoric Eras & Cambodian Sites",
    summary_km: "ផ្គូផ្គងលក្ខណៈឧបករណ៍ ថ្មបំបែក ថ្មរំលីង សំរឹទ្ធ និងដែក ទៅនឹងស្ថានីយនៅកម្ពុជា",
    summary_en: "Matching Paleolithic, Neolithic, Bronze, and Iron artifacts with Laang Spean, Samrong Sen, and Mimotian sites",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-01-p1" },
    body_km: `## ១. លំដាប់វិវត្តន៍បច្ចេកវិទ្យាបុរេប្រវត្តិ
1. **ថ្មបំបែក (Paleolithic):** ដំថ្មឱ្យមុតបរបាញ់ (ល្អាងស្ពាន — បាត់ដំបង)
2. **ថ្មរំលីង (Neolithic):** ខាត់ថ្មឱ្យរលោង ធ្វើកុលាលភាជន៍ និងកសិកម្ម (សំរោងសែន — កំពង់ឆ្នាំង)
3. **យុគសំរឹទ្ធ និងដែក (Metal Ages):** ស្លលោហៈ ធ្វើលំពែង ពូថៅសំរឹទ្ធ កងដៃ ភូមិមូល (សំរោងសែន, មេមត់, ភូមិស្នាយ)

## ២. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** កងដៃធ្វើពីលោហៈចម្រុះទង់ដែង និងសំណប៉ាហាំង ហៅថា **យុគសំរឹទ្ធ**។
2. **(មធ្យម):** តើភស្តុតាង **ក្អមឆ្នាំងដីមានក្បាច់ខ្សែ និងអង្ករជាប់** ប្រាប់អ្នកប្រវត្តិសាស្ត្រពីអ្វី? មនុស្សចេះ **ដាំដុះស្រូវ ចម្អិនអាហារ និងរក្សាស្បៀង** រស់នៅមួយកន្លែង (លែងពនេចរ)។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីទើបរចនាសម្ព័ន្ធ **ភូមិមូលដីក្រហម (Circular Earthworks)** នៅត្បូងឃ្មុំត្រូវបានលើកទំនប់ដីព័ទ្ធជុំវិញ? ដើម្បីការពារភូមិពីសត្វព្រៃ-ទឹកភ្លៀង និងជាមជ្ឈមណ្ឌលសហគមន៍ដែលមានមេដឹកនាំសមូហភាព។`,
    body_en: `## Practice: Cambodian Prehistoric Sites
Contrasts Paleolithic cave tools with Neolithic pottery and Bronze/Iron Age settlement artifacts across Battambang, Kampong Chhnang, and Tboung Khmum.`,
  },
  {
    id: "les-g7-hist-02-p1",
    grade: 7,
    sort_order: 104.5,
    title_km: "លំហាត់អនុវត្ត ៖ កំពង់ផែអូរកែវ ធារាសាស្ត្រ និងពាណិជ្ជកម្មនគរភ្នំ",
    title_en: "Practice: Oc Eo Maritime Trade & Funan Hydraulics",
    summary_km: "វិភាគផ្លូវសមុទ្ររវាងអូរកែវ-ឥណ្ឌា-ចិន-រ៉ូម កាក់រ៉ូម៉ាំង និងប្រព័ន្ធព្រែកជីកធារាសាស្ត្រនគរភ្នំ",
    summary_en: "Analyzing Oc Eo entrepot artifacts, Roman medallions, and Funan's canal engineering connecting Vyadhapura and the sea",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-02-p1" },
    body_km: `## ១. កំពង់ផែអូរកែវ (Oc Eo) — ស្ថានីយសេដ្ឋកិច្ចអន្តរជាតិ
- រកឃើញ៖ **កាក់មាសអធិរាជរ៉ូម (Antoninus Pius ឆ្នាំ ១៥២ គ.ស.)**, កញ្ចក់ហានចិន, ត្រាអក្សរព្រាហ្មីឥណ្ឌា, គ្រឿងអលង្ការមាស និងកំណាត់ថ្មកែវពណ៌។
- តភ្ជាប់តាម **ព្រែកជីកដ៏វែង** (ជីកដោយដៃមនុស្សប្រវែងរាប់សិបគីឡូម៉ែត្រ) ទៅកាន់ **អង្គរបុរី (តាកែវ)**។

## ២. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** កំពង់ផែដ៏សំខាន់បំផុតនៃអាណាចក្រនគរភ្នំមានឈ្មោះថា **កំពង់ផែអូរកែវ**។
2. **(មធ្យម):** ព្រែកជីកធំៗនៅតំបន់អូរកែវ-អង្គរបុរី មានមុខងារ ២ យ៉ាងគឺ៖ (១) **រំដោះទឹកជំនន់ទន្លេមេគង្គ/ផ្សះទឹកប្រៃសម្រាប់កសិកម្ម** និង (២) **ដឹកជញ្ជូនទំនិញតាមទូក-សំពៅ** ឆ្ពោះទៅរាជធានី!
3. **(កម្រិតខ្ពស់):** ការរកឃើញកាក់រ៉ូម៉ាំងនៅអូរកែវ **មិនមែន** មានន័យថារ៉ូមមកឈ្លានពានកម្ពុជាទេ — វាជាភស្តុតាងនៃ **បណ្តាញពាណិជ្ជកម្មសមុទ្រឆ្លងទ្វីប** ដែលនគរភ្នំធ្វើជាស្ពានតភ្ជាប់រវាងមហាសមុទ្រឥណ្ឌា និងសមុទ្រចិនខាងត្បូង!`,
    body_en: `## Practice: Oc Eo Port & Funan Canals
Examines archaeological evidence from Oc Eo and Angkor Borei linking Funan's canal infrastructure to Roman, Indian, and Chinese maritime trade.`,
  },
  {
    id: "les-g7-hist-u2-exam",
    grade: 7,
    sort_order: 105.0,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ បុរេប្រវត្តិ និងអាណាចក្រនគរភ្នំ (ហ្វូណន)",
    title_en: "Unit 2 Exam: Cambodian Prehistory & Funan",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ២ គ្របដណ្តប់ស្ថានីយបុរេប្រវត្តិ រដ្ឋដំបូងនគរភ្នំ និងកំពង់ផែអូរកែវ",
    summary_en: "Unit 2 History mastery check covering Cambodian prehistory, Funan statecraft, and Oc Eo trade",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-u2-exam" },
    body_km: `## ១. វិសាលភាពវិញ្ញាសាជំពូកទី ២
- **បុរេប្រវត្តិ៖** ល្អាងស្ពាន (ថ្មបំបែក) $\\rightarrow$ សំរោងសែន (ថ្មរំលីង-សំរឹទ្ធ) $\\rightarrow$ ភូមិមូល-ស្នាយ (ដែក)។
- **នគរភ្នំ (ស.វ.ទី ១–៦)៖** ព្រះថោងនាងនាគ រាជធានី **វ្យាធបុរៈ** កំណត់ត្រាកាំងថាយ-ជូយីន និងកំពង់ផែ **អូរកែវ**។

## ២. លំហាត់ត្រៀមសំខាន់
- ហ្វឹកហាត់ញែកឱ្យច្បាស់រវាង **សម័យបុរេប្រវត្តិ** (គ្មានអក្សរ) និង **សម័យប្រវត្តិសាស្ត្រ** (មានឯកសារសរសេរចិន និងសិលាចារឹកសំស្ក្រឹតនៅនគរភ្នំ ដូចសិលាចារឹកវ៉ូកាញ់)។`,
    body_en: `## Unit 2 Exam: Prehistory & Funan
Assess mastery of Cambodia's transition from prehistoric chiefdoms to the Southeast Asian maritime empire of Funan.`,
  },
  {
    id: "les-g7-hist-05-p1",
    grade: 7,
    sort_order: 117.3,
    title_km: "លំហាត់អនុវត្ត ៖ ចេនឡាដីគោក ចេនឡាដីទឹក និងការបង្រួបបង្រួមឆ្នាំ ៨០២",
    title_en: "Practice: Land vs Water Chenla & 802 CE Unification",
    summary_km: "ប្រៀបធៀបទីតាំងនយោបាយចេនឡាដីគោក-ដីទឹក មូលហេតុបែកបាក់ និងព្រះបាទជ័យវរ្ម័នទី ២",
    summary_en: "Analyzing the 8th-century split of Chenla, Javanese Sailendra influence, and Jayavarman II's 802 CE unification",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-05-p1" },
    body_km: `## ១. ការបែងចែកអាណាចក្រចេនឡា (ដើមសតវត្សទី ៨)
- **ចេនឡាដីគោក (ភូមិភាគខាងជើង — លាវខាងត្បូង-ឧត្តរកម្ពុជា)៖** សម្បូរភ្នំ ខ្ពង់រាប មានស្ថិរភាពជាង ដឹកនាំដោយរាជធានីនៅតំបន់ជំពូកភ្នំ និងភ្ជាប់ទូតជាមួយរាជវង្សថាំងចិន។
- **ចេនឡាដីទឹក (ភូមិភាគខាងត្បូង — បឹងទន្លេសាប-ដីសណ្តរ)៖** សម្បូរទន្លេ-បឹង ប៉ុន្តែបែកជាបុរីតូចៗច្រើន (ដូចសំភុបុរៈ-អនិន្ទិតបុរៈ) ងាយរងការឈ្លានពានពីពួក **ជ្វា (សៃលេន្ទ្រ)**។

## ២. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** នៅឆ្នាំ **៨០២ នៃ គ.ស.** ព្រះមហាក្សត្រដែលរំដោះ និងបង្រួបបង្រួមចេនឡាបង្កើតសម័យអង្គរ គឺព្រះបាទ **ជ័យវរ្ម័នទី ២**។
2. **(មធ្យម):** ពិធី **ទេវរាជ (Devaraja)** លើ **ភ្នំគូលែន (មហេន្ទ្របវ៌ត)** ឆ្នាំ ៨០២ មានគោលបំណងអ្វី? ប្រកាស **ឯករាជ្យពេញលេញ** ផុតពីឥទ្ធិពលជ្វា និងបង្កើតជា **ចក្រវាឡធិបតេយ្យតែមួយ**។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីសម័យចេនឡាត្រូវចងក្រងជាមេរៀនតភ្ជាប់មក **អង្គរ**? ព្រោះព្រះបាទជ័យវរ្ម័នទី ២ ផ្ដើមបង្កើតរាជធានីដំបូងនៅឥន្ទ្របុរៈ-ហរិហរាល័យ ដោយផ្អែកលើបណ្តាញក្សត្រី-មន្ត្រី និងធារាសាស្ត្រដែលមានឫសតាំងពី **ចេនឡា** មក!`,
    body_en: `## Practice: Land vs Water Chenla
Contrasts northern upland unity with southern fragmentation and examines how Jayavarman II unified Cambodia in 802 CE on Phnom Kulen.`,
  },
  {
    id: "les-g7-hist-u3-exam",
    grade: 7,
    sort_order: 117.9,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៧ ៖ ប្រវត្តិវិទ្យាពិភពលោក និងបុរេអង្គរ",
    title_en: "Grade 7 History Final Exam: World Civilizations & Pre-Angkor",
    summary_km: "វិញ្ញាសាសំយោគពេញលេញថ្នាក់ទី ៧៖ ពីអរិយធម៌ដងទន្លេ បុរេប្រវត្តិ នគរភ្នំ ចេនឡា ដល់ឆ្នាំ ៨០២ គ.ស.",
    summary_en: "Comprehensive Grade 7 mastery assessment from river civilizations and Cambodian prehistory through Funan and Chenla",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-u3-exam" },
    body_km: `## ១. ខ្សែសង្វាក់កាលប្បវត្តិប្រវត្តិវិទ្យា ថ្នាក់ទី ៧
1. **អរិយធម៌ពិភពលោក៖** មេសូប៉ូតាមី (Cuneiform) & អេហ្ស៊ីប (Hieroglyphs) $\\rightarrow$ ក្រិក-រ៉ូម $\\rightarrow$ ឥណ្ឌា-ចិន (ផ្លូវសូត្រ)។
2. **បុរេប្រវត្តិកម្ពុជា៖** ល្អាងស្ពាន (~៧០០០ មុន គ.ស.) $\\rightarrow$ សំរោងសែន (១៥០០ មុន គ.ស.) $\\rightarrow$ ភូមិមូល។
3. **សម័យបុរេអង្គរ៖** **នគរភ្នំ (ស.វ. ១–៦)** វ្យាធបុរៈ + អូរកែវ $\\rightarrow$ **ចេនឡា (៥៥០–៨០២ គ.ស.)** សំបូរព្រៃគុក + សិលាចារឹក K.600/K.127 $\\rightarrow$ **ការបង្រួបបង្រួមឆ្នាំ ៨០២ គ.ស.**។

## ២. ល្បិចដោះស្រាយវិញ្ញាសាបញ្ចប់ឆ្នាំ
- កុំភ្លេចផ្ទៀង **កាលបរិច្ឆេទគន្លឹះ**៖ *៦១១ គ.ស. (K.600)*, *៦៨៣ គ.ស. (លេខសូន្យ K.127)*, *៥៥០–៨០២ គ.ស. (ចេនឡា)* និង *៨០២ គ.ស. (ភ្នំគូលែន-ជ័យវរ្ម័នទី ២)*!`,
    body_en: `## Grade 7 History Final Exam
Synthesizes ancient river civilizations, Cambodian prehistory, Funan maritime networks, Chenla statecraft, epigraphy, and the 802 CE foundation of Angkor.`,
  },
  {
    id: "les-g7-geo-03-p1",
    grade: 7,
    sort_order: 118.4,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាមាត្រដ្ឋានផែនទី និងបំប្លែងខ្នាតចម្ងាយ",
    title_en: "Practice: Map Scale Calculations & Bearings",
    summary_km: "គណនាចម្ងាយពិតលើដីពីផែនទី ការរកប្រវែងលើផែនទី និងការកំណត់មាត្រដ្ឋាន",
    summary_en: "Map-to-ground distance conversion, reverse map scale problems, and unit reduction ($1\\text{ km} = 100{,}000\\text{ cm}$)",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-03-p1" },
    body_km: `## ១. រូបមន្តមាត្រដ្ឋានផែនទី ($1 : S$)
- **ចម្ងាយពិត ($D_{\\text{real}}$):** $D_{\\text{real}} = d_{\\text{map}} \\times S$ (រួចចែក $100{,}000$ ដើម្បីប្តូរពី $\\text{cm} \\rightarrow \\text{km}$)
- **ចម្ងាយលើផែនទី ($d_{\\text{map}}$):** $d_{\\text{map}} = \\frac{D_{\\text{real (cm)}}}{S}$

## ២. លំហាត់គំរូ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** លើផែនទី $1 : 200{,}000$ ($1\\text{ cm} = 2\\text{ km}$) ចម្ងាយ $5\\text{ cm}$ ស្មើចម្ងាយពិត៖ $5 \\times 2\\text{ km} =$ **១០ គីឡូម៉ែត្រ ($10\\text{ km}$)**។
2. **(មធ្យម):** ចម្ងាយពិតរវាងភ្នំពេញ និងកំពង់ស្ពឺគឺ $48\\text{ km}$។ លើផែនទីមាត្រដ្ឋាន $1 : 400{,}000$ ($1\\text{ cm} = 4\\text{ km}$) តើប្រវែងលើផែនទីប៉ុន្មាន $\\text{cm}$? $\\frac{48}{4} =$ **$12\\text{ cm}$**!
3. **(កម្រិតខ្ពស់):** ចម្ងាយលើផែនទី $4\\text{ cm}$ ត្រូវនឹងចម្ងាយពិត $20\\text{ km}$។ រកមាត្រដ្ឋានផែនទី! $1\\text{ cm} = \\frac{20\\text{ km}}{4} = 5\\text{ km} = 500{,}000\\text{ cm} \\Rightarrow$ មាត្រដ្ឋានគឺ **$1 : 500{,}000$**។

## ៣. កំហុសដែលត្រូវចៀសវាង
- កុំគុណឬចែកដោយមិនទាន់បំប្លែង $\\text{km}$ និង $\\text{cm}$ ឱ្យទៅជាខ្នាតដូចគ្នា ($1\\text{ km} = 100{,}000\\text{ cm}$)!`,
    body_en: `## Practice: Map Scale Math
Drills forward real-distance calculations, reverse map-length solving, and determining scale ratios across unit conversions.`,
  },
  {
    id: "les-g7-geo-05-p1",
    grade: 7,
    sort_order: 118.8,
    title_km: "លំហាត់អនុវត្ត ៖ គណនាល្វែងម៉ោងសកល និងកូអរដោនេ",
    title_en: "Practice: Global Time Zones & Grid Reading",
    summary_km: "ហ្វឹកហាត់គណនាម៉ោងរវាងភ្នំពេញ (UTC+7) និងទីក្រុងពិភពលោក រួមទាំងការអានអឌ្ឍគោល",
    summary_en: "Solving UTC+7 time zone shifts eastward/westward and pinpointing hemispheres from coordinates",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-05-p1" },
    body_km: `## ១. ក្បួនដោះស្រាយលំហាត់ល្វែងម៉ោង
1. រកផលសងល្វែងម៉ោងរវាងទីក្រុងគោលដៅ និងទីក្រុងដើម៖ $\\Delta h = \\text{UTC}_{\\text{target}} - \\text{UTC}_{\\text{start}}$
2. បើទៅ **កើត (+)** បូកថែមម៉ោង; បើទៅ **លិច (-)** ដកម៉ោង (បើដកឆ្លង $00:00$ ត្រូវបន្ថយ ១ ថ្ងៃ)!

## ២. លំហាត់គំរូ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** រយៈបណ្តោយខុសគ្នា $45^\\circ$។ តើខុសគ្នាប៉ុន្មានម៉ោង? $\\frac{45^\\circ}{15^\\circ} =$ **៣ ម៉ោង**។
2. **(មធ្យម):** នៅភ្នំពេញ (**UTC+7**) ម៉ោង **14:00 (២ រសៀល)**។ តើនៅប៉ារីស (**UTC+1**) ម៉ោងប៉ុន្មាន? $14 - (7 - 1) = 14 - 6 =$ **08:00 ព្រឹក**!
3. **(កម្រិតខ្ពស់):** ប្រសិនបើភ្នំពេញ (**UTC+7**) ម៉ោង **06:00 ព្រឹក ថ្ងៃសៅរ៍** តើនៅញូវយ៉ក (**UTC-5**) ម៉ោងប៉ុន្មាន ថ្ងៃអ្វី? ចន្លោះម៉ោង = $+7 - (-5) = 12\\text{ ម៉ោង}$ ទៅខាងលិច! ដក ១២ ម៉ោងពី 06:00 ព្រឹកថ្ងៃសៅរ៍ $\\rightarrow$ **18:00 (៦ ល្ងាច) ថ្ងៃសុក្រ**!`,
    body_en: `## Practice: Time Zone Calculations
Applies signed UTC differences ($\\Delta h = \\text{UTC}_2 - \\text{UTC}_1$) across the Prime Meridian and International Date boundaries.`,
  },
  {
    id: "les-g7-geo-u1-exam",
    grade: 7,
    sort_order: 118.9,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ ផែនទី កូអរដោនេ និងល្វែងម៉ោងសកល",
    title_en: "Unit 1 Exam: Maps, Coordinates & Time Zones",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ១ វាស់ស្ទង់ជំនាញអានផែនទី មាត្រដ្ឋាន និងគណនាល្វែងម៉ោង UTC+7",
    summary_en: "Unit 1 Geography exam evaluating coordinate reading, map scales, tropical climate belts, and UTC+7 math",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-u1-exam" },
    body_km: `## ១. ខ្លឹមសារស្នូលជំពូកទី ១
- **កូអរដោនេកម្ពុជា៖** $10^\\circ\\text{–}15^\\circ\\text{N}$ (រយៈទទឹង) និង $102^\\circ\\text{–}108^\\circ\\text{E}$ (រយៈបណ្តោយ)។
- **មាត្រដ្ឋាន៖** $1\\text{ km} = 100{,}000\\text{ cm}$។
- **ល្វែងម៉ោង៖** ផែនដីវិល $15^\\circ$/ម៉ោង (កម្ពុជា **UTC+7**)។

## ២. យុទ្ធសាស្ត្រប្រឡង
- ផ្ទៀងផ្ទាត់ទិស **N / E** សម្រាប់កម្ពុជាជានិច្ច ហើយពេលគណនាម៉ោងឆ្លងយប់ ($< 00:00$ ឬ $\\ge 24:00$) ត្រូវប្តូរ **ថ្ងៃ** ឱ្យត្រឹមត្រូវ!`,
    body_en: `## Unit 1 Exam: Maps & Time Zones
Validates coordinate precision, map scale arithmetic, and multi-timezone reasoning.`,
  },
  {
    id: "les-g7-geo-01-p1",
    grade: 7,
    sort_order: 105.2,
    title_km: "លំហាត់អនុវត្ត ៖ ធារាសាស្ត្រចតុមុខ និងវដ្តទឹកបឹងទន្លេសាប",
    title_en: "Practice: Chaktomuk Hydrology & Flood Regulation",
    summary_km: "វិភាគដំណើរហូរដៃទន្លេបួនមុខ ការការពារទឹកជំនន់ និងអត្ថប្រយោជន៍បឹងទន្លេសាបដល់ដីសណ្តរ",
    summary_en: "Analyzing the 4-branch Chaktomuk confluence, seasonal reverse flow direction, and floodplain fertility",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-01-p1" },
    body_km: `## ១. មែកធាងចំណុចប្រសព្វចតុមុខ
1. **ទន្លេមេគង្គលើ** (នាំទឹកពីឡាវ-កំពង់ចាម ចុះមកភ្នំពេញ)
2. **ដៃទន្លេសាប** (ហូរពីភ្នំពេញឡើងបឹងរដូវវស្សា និងហូរចុះរដូវប្រាំង)
3. **ទន្លេមេគង្គក្រោម** (ហូរចុះព្រៃវែង-វៀតណាម)
4. **ទន្លេបាសាក់** (ហូរចុះកណ្តាល-តាកែវ-វៀតណាម)

## ២. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ចាប់ពីខែ **វិច្ឆិកា ដល់ មេសា** (រដូវប្រាំង) ទឹកទន្លេសាបហូរចេញពីបឹងទៅកាន់ **ចតុមុខ-មេគង្គ** (ប្រារព្ធពិធីបុណ្យអុំទូកនៅចុងតុលា-ដើមវិច្ឆិកា)!
2. **(មធ្យម):** ទឹកទន្លេមេគង្គហូរនាំ **ដីល្បាប់ (Alluvial Silt)** ចូលវាលទំនាប ដែលជួយឱ្យដីមាន **ជីជាតិធម្មជាតិ** សម្រាប់ស្រែ។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីទើបព្រៃលិចទឹកជុំវិញបឹងទន្លេសាបសំខាន់ចំពោះធនធានត្រី? ព្រោះពេលទឹករីក $5$ ដង ព្រៃលិចទឹកក្លាយជា **ទីជម្រកពងកូន និងប្រភពចំណីដ៏សម្បូរបែប** សម្រាប់មច្ឆជាតិទឹកសាប!`,
    body_en: `## Practice: Chaktomuk & Tonle Sap Dynamics
Explores flood-pulse ecology, flooded forest fish breeding, alluvial soil replenishment, and seasonal dry-season outflow.`,
  },
  {
    id: "les-g7-geo-02-p1",
    grade: 7,
    sort_order: 106.5,
    title_km: "លំហាត់អនុវត្ត ៖ ប្រៀបធៀបសណ្ឋានដីទាំង ៤ និងឥទ្ធិពលមូសុង",
    title_en: "Practice: Contrasting Landforms & Monsoon Effects",
    summary_km: "វិភាគកម្ពស់ភ្នំ សីតុណ្ហភាព ស្រមោលភ្លៀងជួរភ្នំក្រវាញ និងដំណាំសមស្របតាមតំបន់",
    summary_en: "Analyzing altitude lapse rate, Cardamom rain shadow, basalt plateau soils, and seasonal monsoon impacts",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-02-p1" },
    body_km: `## ១. តារាងប្រៀបធៀបសណ្ឋានដីទាំង ៤ តំបន់
| តំបន់ | ខេត្តគំរូ | ដី និងអាកាសធាតុ | សកម្មភាពសំខាន់ |
| :--- | :--- | :--- | :--- |
| **ទំនាបកណ្តាល** | កណ្តាល បាត់ដំបង ព្រៃវែង | ដីល្បាប់ ក្តៅសើម មធ្យម | ស្រូវ នេសាទទឹកសាប |
| **ភ្នំ-ជួរភ្នំ** | កំពង់ស្ពឺ (ឱរ៉ាល់) ព្រះវិហារ | ត្រជាក់តាមកម្ពស់ ភ្លៀងច្រើនខាងលិច | ព្រៃឈើ វារីអគ្គិសនី |
| **ខ្ពង់រាប** | មណ្ឌលគិរី រតនគិរី | ដីក្រហមបាសាល់ | កៅស៊ូ កាហ្វេ ដំឡូងមី |
| **ឆ្នេរសមុទ្រ** | កោះកុង ព្រះសីហនុ កំពត កែប | ភ្លៀងច្រើនបំផុត (៣០០០–៥០០០ mm) | នេសាទសមុទ្រ កំពង់ផែ ម្រេច |

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កសិករដាំម្រេចល្បីល្បាញនៅតំបន់ឆ្នេរខេត្ត **កំពត និងកែប**; ចំណែកដីក្រហមនៅរតនគិរីសមសម្រាប់ **កៅស៊ូ**។
2. **(មធ្យម):** តើមូសុងណាបង្កឱ្យមានខ្យល់ត្រជាក់ល្ហឹមនៅខែធ្នូ-មករា? **ខ្យល់មូសុងឦសាន** (បក់ពីតំបន់ត្រជាក់ភាគខាងជើង)។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីបានជាកំពូលភ្នំបូកគោ ($\\approx 1{,}075\\text{ m}$) ឬមណ្ឌលគិរីមានអាកាសធាតុត្រជាក់ជាងក្រុងភ្នំពេញ? ព្រោះ **រាល់ឡើងខ្ពស់ $1{,}000\\text{ m}$ សីតុណ្ហភាពថយចុះប្រមាណ $6.5^\\circ\\text{C}$**!`,
    body_en: `## Practice: Landforms & Monsoon Impacts
Contrasts soils, rainfall disparities, agricultural specializations, and temperature drop with elevation across Cambodia's 4 zones.`,
  },
  {
    id: "les-g7-geo-u2-exam",
    grade: 7,
    sort_order: 107.0,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ភូមិសាស្ត្ររូបវន្ត និងអាកាសធាតុកម្ពុជា",
    title_en: "Unit 2 Exam: Cambodia Physical Geography & Climate",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ២ គ្របដណ្តប់ទន្លេមេគង្គ ចតុមុខ ទន្លេសាប ភ្នំឱរ៉ាល់ ឆ្នេរ ៤៤០ គម និងមូសុង",
    summary_en: "Unit 2 Geography exam spanning Mekong-Tonle Sap hydrology, 4 physiographic regions, and monsoons",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-u2-exam" },
    body_km: `## ១. ចំណុចគន្លឹះប្រឡងជំពូកទី ២
- **ប្រវែងទន្លេមេគង្គនៅកម្ពុជា៖** $\\approx 500\\text{ km}$; **ប្រវែងឆ្នេរសមុទ្រ៖** $\\approx 440\\text{ km}$ ($4$ ខេត្ត)។
- **កំពូលភ្នំខ្ពស់ជាងគេ៖** ភ្នំឱរ៉ាល់ ($1{,}813\\text{ m}$ — ជួរភ្នំក្រវាញ)។
- **បឹងទន្លេសាប៖** រដូវវស្សា $3{,}000 \\rightarrow 15{,}000\\text{ km}^2$ (ហូរចូល); រដូវប្រាំងហូរចេញ។
- **មូសុង៖** និរតី (ឧសភា–តុលា = ភ្លៀង); ឦសាន (វិច្ឆិកា–មេសា = ស្ងួត)។`,
    body_en: `## Unit 2 Exam: Physical Geography
Reviews key national hydrological, topographic, and monsoon benchmarks.`,
  },
  {
    id: "les-g7-geo-04-p1",
    grade: 7,
    sort_order: 119.3,
    title_km: "កសិកម្ម ធារាសាស្ត្រ ធនធាននេសាទ និងព្រៃឈើកម្ពុជា",
    title_en: "Agriculture, Irrigation, Fisheries & Forests in Cambodia",
    summary_km: "ស្រូវវស្សា-ប្រាំង ដំណាំឧស្សាហកម្ម មច្ឆជាតិទឹកសាប-សមុទ្រ និងការអភិរក្សធនធានធម្មជាតិ",
    summary_en: "Wet/dry rice cycles, industrial crops, Tonle Sap fisheries, coastal fishing, and forest conservation",
    xp_reward: 35,
    estimated_minutes: 20,
    lessonType: "practice",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-04-p1" },
    body_km: `## ១. កសិកម្ម និងប្រព័ន្ធធារាសាស្ត្រ
- **ស្រូវវស្សា** (ពឹងទឹកភ្លៀងមូសុងនិរតី ៨០% នៃផលិតផល) និង **ស្រូវប្រាំង** (ដាំក្បែរបឹង-ទន្លេដោយប្រើប្រព័ន្ធធារាសាស្ត្រទំនប់-ប្រឡាយ)។
- **ដំណាំកសិ-ឧស្សាហកម្ម៖** កៅស៊ូ (កំពង់ចាម-ត្បូងឃ្មុំ-រតនគិរី), ដំឡូងមី, ស្វាយចន្ទី និងម្រេចកំពត។

## ២. ធនធានមច្ឆជាតិ និងព្រៃឈើ
- **បឹងទន្លេសាប** ផ្តល់ត្រីទឹកសាបច្រើនជាងគេក្នុងតំបន់អាស៊ីអាគ្នេយ៍ (ប្រហុក ផ្អក ត្រីឆ្អើរ)។
- **វិធានការអភិរក្ស៖** ហាមនេសាទខុសច្បាប់ (ស្បៃមុង-ឆក់), ការពារព្រៃលិចទឹក-ព្រៃកោងកាង (កោះកុង) និងរដូវបិទនេសាទពេលត្រីពង (មិថុនា–កញ្ញា)។

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** រដូវហាមឃាត់នេសាទ (Closed Fishing Season: មិថុនា–កញ្ញា) ធ្វើឡើងដើម្បី **ទុកពេលឱ្យត្រីពង និងញាស់កូន** នៅរដូវទឹកឡើង!
2. **(មធ្យម):** តើព្រៃលិចទឹកជុំវិញបឹងទន្លេសាប និង **ព្រៃកោងកាង** តាមឆ្នេរសមុទ្រមានតួនាទីស្រដៀងគ្នាអ្វី? ទាំងពីរជា **ជម្រកពងកូនរបស់មច្ឆជាតិ និងការពារច្រាំងបាក់/ព្យុះ**!
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីស្រូវរដូវប្រាំងផ្តល់ទិន្នផលក្នុង ១ ហិកតាខ្ពស់ជាងស្រូវវស្សា? ព្រោះស្រូវប្រាំងទទួល **ពន្លឺថ្ងៃច្រើនសម្រាប់រស្មីសំយោគ** និងអាចគ្រប់គ្រងបរិមាណទឹកតាមប្រឡាយបានច្បាស់!`,
    body_en: `## Agriculture, Fisheries & Conservation
Covers wet vs dry rice yields, rubber/cassava plantations, freshwater & coastal mangrove fisheries, and seasonal spawning bans.`,
  },
  {
    id: "les-g7-geo-04-p2",
    grade: 7,
    sort_order: 119.6,
    title_km: "វិស័យឧស្សាហកម្ម សេវាកម្ម ទេសចរណ៍ និងការអភិវឌ្ឍចីរភាព",
    title_en: "Industry, Services, Eco-Tourism & Sustainable Land Use",
    summary_km: "បែងចែកវិស័យសេដ្ឋកិច្ចទាំង ៣ ទេសចរណ៍វប្បធម៌-ធម្មជាតិ និងការការពារបរិស្ថាន",
    summary_en: "Primary/secondary/tertiary sectors in Cambodia, cultural & eco-tourism, and sustainable resource planning",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-04-p2" },
    body_km: `## ១. វិស័យសេដ្ឋកិច្ចទាំង ៣ នៅកម្ពុជា
1. **វិស័យទី ១ (Primary — ទាញយកពីធម្មជាតិ)៖** កសិកម្ម នេសាទ រុក្ខកម្ម រ៉ែ។
2. **វិស័យទី ២ (Secondary — កែច្នៃផលិតកម្ម)៖** រោងចក្រកាត់ដេរសម្លៀកបំពាក់-ស្បែកជើង កែច្នៃកសិផល (ម៉ាស៊ីនកិនស្រូវ កៅស៊ូ) សំណង់ និងថាមពល។
3. **វិស័យទី ៣ (Tertiary — សេវាកម្ម)៖** **ទេសចរណ៍** (អង្គរ-ប្រាសាទសំបូរព្រៃគុក, ឆ្នេរសមុទ្រ, អេកូទេសចរណ៍មណ្ឌលគិរី) ធនាគារ ដឹកជញ្ជូន និងអប់រំ។

## ២. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** មគ្គុទ្ទេសក៍ទេសចរណ៍នៅខេត្តសៀមរាប ឬគ្រូបង្រៀន ស្ថិតក្នុង **វិស័យទី ៣ (សេវាកម្ម)**។
2. **(មធ្យម):** តាមដានខ្សែសង្វាក់ផលិតកម្មស្រូវ៖ កសិករដាំស្រូវ (**វិស័យទី ១**) $\\rightarrow$ រោងម៉ាស៊ីនកិនស្រូវខ្ចប់ថង់ (**វិស័យទី ២**) $\\rightarrow$ ដឹកជញ្ជូនលក់នៅផ្សារទំនើប (**វិស័យទី ៣**)!
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីទើប **អេកូទេសចរណ៍ (Eco-tourism)** នៅជួរភ្នំក្រវាញ-មណ្ឌលគិរីល្អប្រសើរសម្រាប់និរន្តរភាពជាងការកាប់ឈើ? ព្រោះវាបង្កើតចំណូលជូនសហគមន៍ **ដោយរក្សាព្រៃឈើ សត្វព្រៃ និងប្រព័ន្ធអេកូឡូស៊ីឱ្យគង់វង្សយូរអង្វែង**!`,
    body_en: `## Economic Sectors & Sustainable Development
Traces value chains from raw production through factory processing to services, highlighting eco-tourism as sustainable growth.`,
  },
  {
    id: "les-g7-geo-u3-exam",
    grade: 7,
    sort_order: 119.9,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៧ ៖ ភូមិវិទ្យាផែនទី រូបវន្ត និងសេដ្ឋកិច្ច",
    title_en: "Grade 7 Geography Final Exam",
    summary_km: "វិញ្ញាសាសំយោគថ្នាក់ទី ៧ ពេញលេញ៖ មាត្រដ្ឋាន ល្វែងម៉ោង មេគង្គ-ទន្លេសាប មូសុង និងសេដ្ឋកិច្ចកម្ពុជា",
    summary_en: "Comprehensive Grade 7 Geography final covering map skills, UTC+7, rivers, landforms, monsoons, and economy",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-u3-exam" },
    body_km: `## ១. សរុបស្នូលភូមិវិទ្យា ថ្នាក់ទី ៧
- **ទីតាំង & ផែនទី៖** $10^\\circ\\text{–}15^\\circ\\text{N}$, $102^\\circ\\text{–}108^\\circ\\text{E}$, UTC+7, $1\\text{ km} = 100{,}000\\text{ cm}$។
- **រូបវន្តកម្ពុជា៖** ចតុមុខ, ទន្លេសាបហូរចូល-ចេញ, ភ្នំឱរ៉ាល់ ($1{,}813\\text{ m}$), ឆ្នេរ $440\\text{ km}$, មូសុងនិរតី/ឦសាន។
- **មនុស្ស & សេដ្ឋកិច្ច៖** ប្រជាជនប្រមូលផ្តុំនៅទំនាបកណ្តាល និងវិស័យទាំង ៣ (កសិកម្ម-ឧស្សាហកម្ម-សេវាកម្ម)។

## ២. ត្រៀមវិញ្ញាសាថ្នាក់ជាតិ
- ផ្ទៀងផ្ទាត់ការគណនា **មាត្រដ្ឋាន**, **ដង់ស៊ីតេប្រជាជន ($D = \\frac{P}{A}$)** និង **ផលសងល្វែងម៉ោង** មុនជ្រើសរើសចម្លើយ!`,
    body_en: `## Grade 7 Geography Final Exam
Synthesizes cartography, global time math, Cambodia's river & mountain systems, population density, and economic sectors.`,
  },
  {
    id: "les-g7-ict-01-p1",
    grade: 7,
    sort_order: 106.5,
    title_km: "លំហាត់អនុវត្ត ៖ បែងចែកផ្នែករឹង Input/Output និងផ្លូវកាត់កុំព្យូទ័រ",
    title_en: "Practice: Input/Output Hardware & OS Shortcuts",
    summary_km: "បែងចែកឧបករណ៍បញ្ចូល-បង្ហាញលទ្ធផល-ផ្ទុក និងអនុវត្តផ្លូវកាត់ Ctrl+C, Ctrl+V, Ctrl+Z, Ctrl+S",
    summary_en: "Classifying peripherals (Input/Output/Storage) and mastering daily Windows/OS shortcuts",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-01-p1" },
    body_km: `## ១. តារាងបែងចែកឧបករណ៍ និងផ្លូវកាត់ក្តារចុច
- **Input (បញ្ចូលទិន្នន័យ)៖** Keyboard, Mouse, Microphone, Scanner, Webcam
- **Output (បង្ហាញលទ្ធផល)៖** Monitor, Printer, Speaker, Projector
- **Storage (ផ្ទុកទិន្នន័យ)៖** SSD, HDD, USB Flash Drive, SD Card
- **ផ្លូវកាត់សំខាន់ៗ៖** **Ctrl + C** (Copy), **Ctrl + V** (Paste), **Ctrl + X** (Cut), **Ctrl + Z** (Undo ត្រឡប់ក្រោយ), **Ctrl + S** (Save រក្សាទុក)

## ២. លំហាត់វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ម៉ាស៊ីនព្រីន (**Printer**) ជាឧបករណ៍ប្រភេទ **Output Device** ព្រោះបញ្ចេញឯកសារពីកុំព្យូទ័រមកលើក្រដាស។
2. **(មធ្យម):** សិស្សលុបកថាខណ្ឌមួយច្រឡំដៃ។ តើត្រូវចុចផ្លូវកាត់អ្វីភ្លាមដើម្បីទាញមកវិញ? ចុច **Ctrl + Z (Undo)**!
3. **(កម្រិតខ្ពស់):** តើខុសគ្នាដូចម្តេចរវាង **Copy (Ctrl + C)** និង **Cut (Ctrl + X)** មុនពេល **Paste (Ctrl + V)**? **Copy** បង្កើតច្បាប់ចម្លងរក្សាទុកឯកសារដើមនៅដដែល ឯ **Cut** ផ្លាស់ទីឯកសារពីកន្លែងចាស់ទៅកន្លែងថ្មី!`,
    body_en: `## Practice: Peripherals & Shortcuts
Classifies peripheral hardware and practices essential Copy/Cut/Paste/Undo/Save keyboard shortcuts.`,
  },
  {
    id: "les-g7-ict-u1-exam",
    grade: 7,
    sort_order: 109.0,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ មូលដ្ឋានកុំព្យូទ័រ និងការគ្រប់គ្រងឯកសារ",
    title_en: "Unit 1 Exam: Hardware, OS & File Management",
    summary_km: "វិញ្ញាសាត្រួតពិនិត្យជំពូកទី ១ វាស់ស្ទង់ចំណេះដឹង Hardware/RAM/OS ផ្លូវកាត់ និងខ្នាតទំហំ KB/MB/GB",
    summary_en: "Unit 1 ICT checkpoint on hardware roles, keyboard shortcuts, file extensions, and storage unit math",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-u1-exam" },
    body_km: `## ១. ចំណុចគន្លឹះជំពូកទី ១
- **Hardware:** CPU (គិតដំណើរការ), RAM (បណ្តោះអាសន្ន), SSD/HDD (ផ្ទុកអចិន្ត្រៃយ៍)។
- **ផ្នែកបន្ថែមឯកសារ៖** **.docx** (Word), **.pptx** (PowerPoint), **.pdf** (ឯកសារអាន), **.jpg/.png** (រូបភាព)។
- **ខ្នាតទិន្នន័យ៖** $1\\text{ KB} = 1{,}024\\text{ Bytes}$, $1\\text{ MB} = 1{,}024\\text{ KB}$, $1\\text{ GB} = 1{,}024\\text{ MB}$។`,
    body_en: `## Unit 1 ICT Exam
Tests core computer literacy, shortcut mastery, extensions, and binary storage conversions.`,
  },
  {
    id: "les-g7-ict-02-p1",
    grade: 7,
    sort_order: 111.0,
    title_km: "លំហាត់អនុវត្ត ៖ វាយព្យាង្គត្រួត ជើងអក្សរខ្មែរ និងម្រាម ១០",
    title_en: "Practice: Khmer Unicode Clusters & Touch Typing",
    summary_km: "ហ្វឹកហាត់ទីតាំងដាក់ដៃ Home Row និងលំដាប់គ្រាប់ចុចវាយពាក្យខ្មែរស្មុគស្មាញតាមក្បួនយូនីកូដ",
    summary_en: "Touch-typing hand posture (Home Row) and constructing complex Khmer Unicode consonant-subscript clusters",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-02-p1" },
    body_km: `## ១. ជំហរម្រាមដៃ ១០ (Home Row Posture)
- **ដៃឆ្វេង៖** ដាក់លើកូនសោ **A S D F** (**ា ស ដ ថ**) — មេដៃសម្រាប់ **Spacebar**
- **ដៃស្តាំ៖** ដាក់លើកូនសោ **J K L ;** (**្ ក ល ើ** — កូនសោ **J** គឺជា **Coeng** នៅចំចង្អុលដៃស្តាំតែម្តង!)

## ២. លំហាត់វាយពាក្យខ្មែរ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** វាយពាក្យ **«ផ្ទះ»**៖ **ផ** (**P**) + **្** (**j**) + **ទ** (**t**) + **ះ** (**H**)។
2. **(មធ្យម):** វាយពាក្យ **«សិស្ស»**៖ **ស** (**s**) + **ិ** (**i**) + **ស** (**s**) + **្** (**j**) + **ស** (**s**)។
3. **(កម្រិតខ្ពស់):** វាយពាក្យ **«ស្វែងយល់»**៖ **ស** (**s**) + **្** (**j**) + **វ** (**v**) + **ែ** (**E**) + **ង** (**g**) + **យ** (**y**) + **ល** (**l**) + **់** (**'**)! សង្កេតឃើញស្រៈ **ែ** ត្រូវវាយ **ក្រោយ** ជើង **្វ** ហើយសញ្ញា **់ (បន្តក់)** វាយក្រោយព្យញ្ជនៈប្រកបចុងក្រោយ!`,
    body_en: `## Practice: Khmer Unicode Clusters
Builds speed on the Home Row (where 'j' Coeng sits right under the right index finger) and checks multi-subscript Khmer spelling sequences.`,
  },
  {
    id: "les-g7-ict-u2-exam",
    grade: 7,
    sort_order: 114.0,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ ខ្មែរយូនីកូដ ឯកសារ និងស្លាយបទបង្ហាញ",
    title_en: "Unit 2 Exam: Khmer Unicode, Writer & Slides",
    summary_km: "វិញ្ញាសាត្រួតពិនិត្យជំពូកទី ២ គ្របដណ្តប់ប្លង់យូនីកូដ ទម្រង់ក្រដាស A4 តារាង និងការរចនាស្លាយ",
    summary_en: "Unit 2 ICT mastery test spanning Khmer Unicode order, Word/Writer A4 formatting, and presentation clarity",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-u2-exam" },
    body_km: `## ១. ចំណុចស្នូលជំពូកទី ២
- **យូនីកូដ៖** ព្យញ្ជនៈ $\\rightarrow$ **j (Coeng)** $\\rightarrow$ ជើងអក្សរ $\\rightarrow$ ស្រៈ $\\rightarrow$ វណ្ណយុត្តិ។
- **Word/Writer:** ក្រដាស A4, ពុម្ពអក្សរ Khmer OS Battambang, **Ctrl+S** រក្សាទុក, Export PDF។
- **Slides:** អក្សរធំ $\\ge 24\\text{ pt}$, ចំណុចសង្ខេបខ្លីៗ និងពណ៌ផ្ទុយច្បាស់។`,
    body_en: `## Unit 2 ICT Exam
Synthesizes Khmer Unicode input rules, office document formatting, and effective student slide presentations.`,
  },
  {
    id: "les-g7-ict-04-p1",
    grade: 7,
    sort_order: 121.6,
    title_km: "លំហាត់អនុវត្ត ៖ សុវត្ថិភាពពាក្យសម្ងាត់ HTTPS និងការពារ Phishing",
    title_en: "Practice: Strong Passwords, HTTPS & Anti-Phishing",
    summary_km: "វាយតម្លៃពាក្យសម្ងាត់រឹងមាំ ពិនិត្យតំណភ្ជាប់ HTTPS ក្លែងបន្លំ និងការការពារសិស្សពីការបោកប្រាស់អនឡាញ",
    summary_en: "Evaluating password security, verifying HTTPS URLs, spotting phishing scams, and safeguarding student privacy",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-04-p1" },
    body_km: `## ១. ច្បាប់សុវត្ថិភាពឌីជីថល ៣ ប្រការ
1. **ពាក្យសម្ងាត់រឹងមាំ៖** យ៉ាងតិច **៨–១២ តួ** (ផ្សំអក្សរធំ + តូច + លេខ + និមិត្តសញ្ញា ដូចជា **Kh7#Star26!**)។ កុំប្រើថ្ងៃកំណើត ឬ **12345678**!
2. **ការពារ Phishing និងសារបោកប្រាស់៖** បើមានលេខចម្លែកផ្ញើតំណភ្ជាប់ថា *"អ្នកឈ្នះរង្វាន់ទូរស័ព្ទ! សូមផ្ញើលេខកូដ OTP ៦ ខ្ទង់"* $\\rightarrow$ **គឺជាល្បិចបោកប្រាស់ ១០០% — ហាមចុច និងហាមប្រាប់លេខ OTP ជាដាច់ខាត!**
3. **ពិនិត្យ HTTPS & ភាពឯកជន៖** ត្រូវមើលសញ្ញាសោ **HTTPS** មុនវាយពាក្យសម្ងាត់ និងកុំបង្ហោះរូបភាពអត្តសញ្ញាណប័ណ្ណ ឬទីតាំងផ្ទះផ្ទាល់ខ្លួនជាសាធារណៈ។

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** រវាងពាក្យសម្ងាត់ **sokha2013** និង **S0kh@!7A9m** តើមួយណាសុវត្ថិភាពជាង? **S0kh@!7A9m** ព្រោះមានប្រវែងវែង និងចម្រុះទាំង ៤ ប្រភេទតួអក្សរ!
2. **(មធ្យម):** តើលេខកូដ **OTP (One-Time Password)** ៦ ខ្ទង់ផ្ញើមកទូរស័ព្ទមានមុខងារអ្វី? ជាសោការពារជាន់ទី ២ (**2FA**) — បើអ្នកផ្តល់ឱ្យគេ ចោរនឹងចូលយកគណនីអ្នកបានភ្លាម!
3. **(កម្រិតខ្ពស់):** ពិនិត្យតំណភ្ជាប់ទាំង ២៖ **https://moeys.gov.kh** vs **http://moeys-free-prize.xyz/login**។ តំណទី ២ ប្រើ **http (គ្មានសុវត្ថិភាព)** និងឈ្មោះ Domain ក្លែងបន្លំ (**.xyz**) ដើម្បីលួចពាក្យសម្ងាត់!`,
    body_en: `## Digital Safety Lab
Trains students to evaluate strong passwords, spot fake domain/OTP phishing traps, and uphold online privacy and respectful digital citizenship.`,
  },
  {
    id: "les-g7-ict-u3-exam",
    grade: 7,
    sort_order: 121.9,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៧ ៖ បច្ចេកវិទ្យាព័ត៌មាន និងសារគមនាគមន៍ (ICT)",
    title_en: "Grade 7 ICT Final Exam",
    summary_km: "វិញ្ញាសាសំយោគពេញលេញថ្នាក់ទី ៧៖ ផ្នែករឹង-ឯកសារ ខ្មែរយូនីកូដ កម្មវិធីការិយាល័យ OER អ៊ីមែល និងសុវត្ថិភាពអ៊ីនធឺណិត",
    summary_en: "Comprehensive Grade 7 ICT exam spanning hardware/files, Khmer Unicode, Writer/Slides, OER search, email, and safety",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-u3-exam" },
    body_km: `## ១. សរុបសមត្ថភាព ICT ថ្នាក់ទី ៧ តាមស្តង់ដារ MoEYS
1. **មូលដ្ឋានកុំព្យូទ័រ៖** CPU/RAM/SSD, Input vs Output, ផ្លូវកាត់ Ctrl+C/V/X/Z/S, ថតឯកសារ និងខ្នាតទិន្នន័យ (KB/MB/GB)។
2. **ផលិតភាពឯកសារ៖** ខ្មែរយូនីកូដ (**j** Coeng មុនស្រៈ), ទម្រង់ A4 Word/Writer និងស្លាយ PowerPoint ($\\ge 24\\text{ pt}$)។
3. **អ៊ីនធឺណិត & សុវត្ថិភាព៖** ស្វែងរក OER (**.gov.kh/.edu**), អ៊ីមែលមាន Subject+Attachment, ការពារពាក្យសម្ងាត់-OTP និងតំណភ្ជាប់ HTTPS។`,
    body_en: `## Grade 7 ICT Final Exam
Assesses complete practical MoEYS digital literacy from computer hardware and Khmer typing to safe research and cyber hygiene.`,
  },
  {
    id: "les-g7-moral-03-p1",
    grade: 7,
    sort_order: 108.5,
    title_km: "លំហាត់អនុវត្ត ៖ ករណីសិក្សាសមភាពយេនឌ័រ និងប្រឆាំងការមើលងាយក្នុងសាលា",
    title_en: "Practice: Gender Equity, Inclusion & Anti-Bullying",
    summary_km: "វិភាគករណីសិក្សាអំពីការបំបែកផ្នត់គំនិតយេនឌ័រ បរិយាបន្នសិស្សពិការ និងការជួយមិត្តរងការមើលងាយ",
    summary_en: "Case studies breaking stereotypes, supporting students with disabilities, and active bystander empathy",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-03-p1" },
    body_km: `## ១. ករណីសិក្សាសមភាព និងបរិយាបន្នក្នុងសាលា
- **បំបែកផ្នត់គំនិតយេនឌ័រ៖** ទាំងសិស្សប្រុស និងសិស្សស្រីសុទ្ធតែអាចក្លាយជាប្រធានក្រុម STEM អ្នកសរសេរ ឬជួយសម្អាតថ្នាក់ដូចគ្នា។
- **បរិយាបន្ន (Inclusion)៖** គោរពនិងជួយសម្រួលមិត្តរួមថ្នាក់មានពិការភាពឬគ្រួសារខ្វះខាត ដោយគ្មានការចំអក។

## ២. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** សិស្សស្រីពូកែគណិតវិទ្យា-ICT គួរទទួលបាន **ការលើកទឹកចិត្តស្មើសិស្សប្រុស** ដោយមិនប្រើផ្នត់គំនិតរើសអើង។
2. **(មធ្យម):** នៅផ្ទះ កូនប្រុសនិងកូនស្រីត្រូវ **ចែករំលែកការងារផ្ទះស្មើភាពគ្នា** ដើម្បីឱ្យទាំងពីរនាក់មានពេលរៀន និងចេះជំនាញរស់នៅ។
3. **(កម្រិតខ្ពស់):** ពេលឃើញគេបង្ហោះរូបចំអកមិត្តក្នុងក្រុមឆាត (Cyberbullying) ត្រូវ **ហាមចុចHaha/Share, ថត Screenshot, ការពារមិត្ត និងប្រាប់គ្រូ**!`,
    body_en: `## Practice: School Equity & Inclusion
Applies empathy, disability inclusion, shared household responsibilities, and cyberbullying intervention to real school scenarios.`,
  },
  {
    id: "les-g7-moral-u1-exam",
    grade: 7,
    sort_order: 113.0,
    title_km: "វិញ្ញាសាជំពូកទី ១ ៖ យេនឌ័រ សិទ្ធិកុមារ និងកាតព្វកិច្ចសិស្ស",
    title_en: "Unit 1 Exam: Gender Equity & Child Rights",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ១ វាស់ស្ទង់ចំណេះដឹង ភេទ vs យេនឌ័រ អនុសញ្ញា UNCRC ទាំង ៤ និងកាតព្វកិច្ច",
    summary_en: "Unit 1 Civics test covering Sex vs Gender, breaking stereotypes, UNCRC 4 pillars, and paired duties",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-u1-exam" },
    body_km: `## ១. ចំណុចគន្លឹះជំពូកទី ១
- **ភេទ vs យេនឌ័រ៖** ភេទ (ជីវសាស្ត្រពីកំណើត) vs យេនឌ័រ (តួនាទីសង្គមស្មើភាព)។
- **សិទ្ធិកុមារទាំង ៤ (UNCRC ក្រោម ១៨ ឆ្នាំ)៖** រស់រាន $\\rightarrow$ អភិវឌ្ឍន៍ $\\rightarrow$ ការពារ $\\rightarrow$ ចូលរួម។
- **សមតុល្យ៖** សិទ្ធិដើរទន្ទឹមនឹង **កាតព្វកិច្ច** គោរពវិន័យ និងសិទ្ធិអ្នកដទៃជានិច្ច!`,
    body_en: `## Unit 1 Morality & Civics Exam
Consolidates sex/gender clarity, stereotype reduction, UNCRC pillars, and civic duty pairing.`,
  },
  {
    id: "les-g7-moral-01-p1",
    grade: 7,
    sort_order: 110.2,
    title_km: "លំហាត់អនុវត្ត ៖ សន្ទនាអហិង្សា និងសុភមង្គលគ្រួសារ-មិត្តភក្តិ",
    title_en: "Practice: Peaceful Dialogue & Anger Management",
    summary_km: "ហ្វឹកហាត់វិធីគ្រប់គ្រងកំហឹង (Pause-Breathe-10s) ប្រយោគ I-Statement និងកសាងភាពកក់ក្តៅគ្រួសារ",
    summary_en: "Applying 10-second anger cooling, respectful I-statements, honest restitution, and screen-free family bonding",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-01-p1" },
    body_km: `## ១. ជំនាញដោះស្រាយជម្លោះដោយសន្តិវិធី
1. **គ្រប់គ្រងកំហឹង (១០ វិនាទី)៖** ផ្អាក ដកដង្ហើមវែង រាប់ ១–១០ មុនពេលនិយាយ។
2. **I-Statement (ពន្យល់អារម្មណ៍ជំនួសការជេរ)៖** *"ខ្ញុំព្រួយបារម្ភពេលក្រុមយឺត — សូមជួយមកម៉ោង ៨!"*
3. **សុភមង្គលគ្រួសារ៖** ជួបជុំបរិភោគអាហារដោយទុកទូរស័ព្ទមួយឡែក និយាយស្តាប់គ្នាដោយក្តីស្រឡាញ់។

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** បងប្អូនដណ្តើមមើលទូរទស្សន៍ $\\rightarrow$ ដោះស្រាយដោយ **កំណត់វេនមើលស្មើគ្នា**។
2. **(មធ្យម):** ធ្វើឱ្យសៀវភៅមិត្តទទឹក $\\rightarrow$ **សុំទោសដោយស្មោះ និងជួយជួសជុលឬសងវិញ**។
3. **(កម្រិតខ្ពស់):** ហាត់សន្សំប្រាក់សល់តិចតួចជួយសម្រាលបន្ទុកគ្រួសារ និងបែងចែក *តម្រូវការចាំបាច់ vs ចំណង់*!`,
    body_en: `## Practice: Peaceful Conflict Dialogue
Builds practical emotional regulation, empathetic I-statements, honest repair of mistakes, and family harmony routines.`,
  },
  {
    id: "les-g7-moral-u2-exam",
    grade: 7,
    sort_order: 110.9,
    title_km: "វិញ្ញាសាជំពូកទី ២ ៖ មិត្តភាពល្អ សុភមង្គលគ្រួសារ និងវិន័យសាលា",
    title_en: "Unit 2 Exam: Friendships, Family & Discipline",
    summary_km: "វិញ្ញាសាសរុបជំពូកទី ២៖ កល្យាណមិត្ត បដិសេធសម្ពាធអវិជ្ជមាន កតញ្ញូតាធម៌ និងដំណោះស្រាយអហិង្សា",
    summary_en: "Unit 2 assessment on peer pressure refusal, filial gratitude, teamwork compromise, and anger control",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-u2-exam" },
    body_km: `## ១. ចំណុចគន្លឹះជំពូកទី ២
- **មិត្តភាព៖** កល្យាណមិត្តនាំគ្នារៀនសូត្រ; បដិសេធដាច់ខាតសម្ពាធគេចសាលា ឬបារីអេឡិចត្រូនិក-គ្រឿងញៀន។
- **គ្រួសារ & វិន័យ៖** កតញ្ញូតាធម៌ គោរពពេលវេលា លើកដៃសុំអនុញ្ញាត និងដោះស្រាយទំនាស់ ៤ ជំហានអហិង្សា!`,
    body_en: `## Unit 2 Civics Exam
Integrates constructive peer solidarity, substance refusal, family duty, and structured peaceful conflict mediation.`,
  },
  {
    id: "les-g7-moral-04-p1",
    grade: 7,
    sort_order: 123.5,
    title_km: "លំហាត់អនុវត្ត ៖ សហគមន៍ស្អាត ចរាចរណ៍សុវត្ថិភាព និងទ្រព្យសាធារណៈ",
    title_en: "Practice: Community Stewardship, 3Rs & Road Safety",
    summary_km: "អនុវត្តច្បាប់ចរាចរណ៍ (មួកសុវត្ថិភាព-គំនូសសេះបង្កង់) វិធី 3Rs និងការថែរក្សាសម្បត្តិរួមសហគមន៍",
    summary_en: "Applying helmet/crosswalk safety, 3R plastic reduction, public utility care, and flood/emergency solidarity",
    xp_reward: 35,
    estimated_minutes: 18,
    lessonType: "practice",
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-04-p1" },
    body_km: `## ១. កិច្ចសហប្រតិបត្តិការក្នុងសហគមន៍ (MoEYS ជំពូកទី ៤)
- **ទ្រព្យសាធារណៈ៖** បិទភ្លើង-កង្ហារពេលចេញថ្នាក់ ថែតុ-កៅអី និងមិនបំផ្លាញសួនឬស្លាកចរាចរណ៍។
- **បរិស្ថាន 3R៖** **Reduce** (កាត់បន្ថយថង់ប្លាស្ទិក), **Reuse** (ដបទឹកប្រើឡើងវិញ), **Recycle** (ញែកសំរាមកែច្នៃ)។
- **ចរាចរណ៍៖** ពាក់មួកសុវត្ថិភាពដាក់ខ្សែដង្កៀប ជិះប្រកាន់ស្តាំ និងឆ្លងត្រង់គំនូសសេះបង្កង់។

## ២. លំហាត់វិភាគ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កាន់ដបទឹកផ្ទាល់ខ្លួនមកសាលាជាទម្លាប់ **Reduce & Reuse** កាត់បន្ថយសំរាមប្លាស្ទិក។
2. **(មធ្យម):** ក្នុងគ្រាទឹកជំនន់ភូមិ យុវជនជួយគ្រាហ៍ចាស់ជរា និងចែករំលែកទឹកស្អាតដោយស្មារតី **សាមគ្គីភាពសហគមន៍**។
3. **(កម្រិតខ្ពស់):** ឃើញភ្លើងផ្លូវមុខសាលាខូច $\\rightarrow$ ស្នើតាម **តំណាងសិស្ស និងនាយកសាលា ជូនអាជ្ញាធរមូលដ្ឋានជួសជុល** ដោយស្របច្បាប់!`,
    body_en: `## Practice: Community Care & Safety
Connects everyday 3R habits, traffic safety discipline, disaster solidarity, and constructive local civic advocacy.`,
  },
  {
    id: "les-g7-moral-u3-exam",
    grade: 7,
    sort_order: 124.5,
    title_km: "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៧ ៖ សីលធម៌ និងពលរដ្ឋវិជ្ជា",
    title_en: "Grade 7 Morality & Civics Final Exam",
    summary_km: "វិញ្ញាសាសំយោគពេញលេញថ្នាក់ទី ៧៖ យេនឌ័រ-សិទ្ធិកុមារ មិត្តភាព-គ្រួសារ ការបោះឆ្នោតថ្នាក់ ច្បាប់ចរាចរណ៍ និងសំពះខ្មែរ",
    summary_en: "Comprehensive Grade 7 final combining equity, UNCRC rights, friendships, family care, elections, road safety & Sompeah",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-u3-exam" },
    body_km: `## ១. រង្វង់ឥទ្ធិពលពលរដ្ឋឆ្នើម ថ្នាក់ទី ៧
1. **ខ្លួនឯង៖** ទប់កំហឹង បដិសេធបារី-គ្រឿងញៀន រក្សាសុជីវធម៌សំពះខ្មែរ។
2. **គ្រួសារ & មិត្ត៖** កតញ្ញូតាធម៌ ចែករំលែកការងារស្មើភាព និងកល្យាណមិត្ត។
3. **សាលា & សហគមន៍៖** សិទ្ធិកុមារទាំង ៤ បោះឆ្នោតសម្ងាត់យុត្តិធម៌ ចរាចរណ៍សុវត្ថិភាព និងថែទាំបរិស្ថាន-វប្បធម៌ជាតិ!`,
    body_en: `## Grade 7 Civics Final Exam
Synthesizes personal self-regulation, household equity, child rights, democratic elections, road safety, and Khmer heritage respect.`,
  },
];
