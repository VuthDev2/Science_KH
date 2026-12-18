import { CuratedLesson, SUBJECT_METADATA } from "./types";

export const GRADE_7_LESSONS: CuratedLesson[] = [
  // ============================================================================
  // GRADE 7 — MATHEMATICS (គណិតវិទ្យា ថ្នាក់ទី ៧) — Official MoEYS Curriculum
  // Based on the Official MoEYS Student Textbook (សៀវភៅសិក្សាគោល ក្រសួងអប់រំ យុវជន និងកីឡា)
  // Structured into 5 Official Units (ជំពូក) and 22 Standard Lessons
  // ============================================================================

  // ----------------------------------------------------------------------------
  // ជំពូកទី ១ ៖ ចំនួនគត់ និងចំនួនគត់រ៉ឺឡាទីប (Unit 1: Integers & Signed Numbers)
  // ----------------------------------------------------------------------------
  {
    id: "les-g7-math-01",
    objectiveId: "G7-MATH-L01",
    grade: 7,
    sort_order: 1,
    title_km: "មេរៀនទី ១ ៖ ចំនួនគត់ (សញ្ញាណ ឫសការេ និងឫសគូប)",
    title_en: "Lesson 1: Whole Numbers, Square Roots & Cube Roots",
    summary_km: "ស្វែងយល់ចំនួនគត់ធម្មជាតិ បន្ទាត់ចំនួន ស្វ័យគុណការេ គូប ឫសការេ និងឫសគូប",
    summary_en: "Natural whole numbers, number lines, square numbers, cube numbers, and evaluating square & cube roots",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-01" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះរាប់ និងធ្វើប្រមាណវិធីបូក ដក គុណ ចែកលើចំនួនគត់ពីថ្នាក់បឋមសិក្សា។
- **គោលបំណង៖** ប្រៀបធៀបចំនួនគត់លើបន្ទាត់ចំនួន គណនាការេ-គូបប្រាកដ និងដកឫសការេ-ឫសគូបបានត្រឹមត្រូវ។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **ចំនួនគត់ធម្មជាតិ (Whole / Natural Numbers):** $\\mathbb{N} = \\{0, 1, 2, 3, 4, \\dots\\}$
- **ចំនួនការេប្រាកដ (Perfect Square):** ចំនួនដែលបានមកពី $a^2 = a \\times a$
- **ឫសការេ (Square Root $\\sqrt{b}$):** ចំនួនមិនអវិជ្ជមាន $a$ ដែល $a^2 = b$
- **ឫសគូប (Cube Root $\\sqrt[3]{b}$):** ចំនួន $a$ ដែល $a^3 = b$

## ២. រូបមន្ត និងគោលការណ៍សំខាន់ៗ
- **បន្ទាត់ចំនួន៖** ចំនួននៅខាងស្តាំតែងតែធំជាងចំនួននៅខាងឆ្វេង។
- **ការេ និងឫសការេ៖** $b = a^2 \\iff \\sqrt{b} = a$ ($a \\ge 0$)។ ការេប្រាកដសំខាន់ៗ៖ $1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144$។
- **គូប និងឫសគូប៖** $b = a^3 \\iff \\sqrt[3]{b} = a$។ គូបប្រាកដសំខាន់ៗ៖ $1, 8, 27, 64, 125, 216$។

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ការ៉ូផ្ទះ)៖** បន្ទប់រាងការេមួយមានក្រឡាផ្ទៃ $36\\text{ m}^2$។ ជ្រុងនីមួយៗមានប្រវែង $\\sqrt{36} = 6\\text{ m}$ (ត្រូវការការ៉ូប្រវែង $1\\text{ m}$ ចំនួន $6$ សន្លឹកតាមជ្រុងនីមួយៗ)។
- **កម្រិតមូលដ្ឋាន៖** $\\sqrt{49} = 7$ (ព្រោះ $7^2 = 49$) និង $\\sqrt[3]{27} = 3$ (ព្រោះ $3^3 = 27$)។
- **កម្រិតមធ្យម៖** គណនា $\\sqrt{81} + \\sqrt[3]{64} - 2^3 = 9 + 4 - 8 = 5$។
- **កម្រិតខ្ពស់៖** ធុងទឹករាងគូបមួយដាក់ទឹកបាន $125\\text{ m}^3$។ ប្រវែងទ្រនុងរបស់វាគឺ $a = \\sqrt[3]{125} = 5\\text{ m}$។

## ៤. សង្ខេបមេរៀន
- $\\sqrt{b}$ សួរថា «តើចំនួនណាគុណនឹងខ្លួនវា $2$ ដងបាន $b$?» (ប្រយ័ត្ន៖ $\\sqrt{36} = 6$ មិនមែន $36 \\div 2 = 18$ ទេ!)
- $\\sqrt[3]{b}$ សួរថា «តើចំនួនណាគុណនឹងខ្លួនវា $3$ ដងបាន $b$?»

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 1 ៖ ចំនួនគត់ (ទំព័រ 1–14)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Whole-number counting and basic arithmetic ($+, -, \\times, \\div$) from primary school.
- **Objectives:** Order whole numbers on a number line, compute squares and cubes, and evaluate square roots and cube roots accurately.

## 1. Key Terminology
- **Whole Numbers (ចំនួនគត់ធម្មជាតិ):** $\\mathbb{N} = \\{0, 1, 2, 3, 4, \\dots\\}$
- **Perfect Square (ចំនួនការេប្រាកដ):** A number of the form $a^2 = a \\times a$
- **Square Root ($\\sqrt{b}$, ឫសការេ):** Non-negative $a$ such that $a^2 = b$
- **Cube Root ($\\sqrt[3]{b}$, ឫសគូប):** Value $a$ such that $a^3 = b$

## 2. Key Formulas & Principles
- **Number Line Ordering:** Values further to the right are always greater.
- **Squares & Square Roots:** $b = a^2 \\iff \\sqrt{b} = a$ ($a \\ge 0$). Key squares: $1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144$.
- **Cubes & Cube Roots:** $b = a^3 \\iff \\sqrt[3]{b} = a$. Key cubes: $1, 8, 27, 64, 125, 216$.

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Room Tiling):** A square room has area $36\\text{ m}^2$. Each wall measures $\\sqrt{36} = 6\\text{ m}$.
- **Basic:** $\\sqrt{49} = 7$ (since $7^2 = 49$) and $\\sqrt[3]{27} = 3$ (since $3^3 = 27$).
- **Intermediate:** $\\sqrt{81} + \\sqrt[3]{64} - 2^3 = 9 + 4 - 8 = 5$.
- **Advanced:** A cubic water tank with volume $125\\text{ m}^3$ has edge length $\\sqrt[3]{125} = 5\\text{ m}$.

## 4. Lesson Summary
- $\\sqrt{b}$ is the inverse of squaring (avoid the common trap: $\\sqrt{36} = 6$, never $36 \\div 2$).
- $\\sqrt[3]{b}$ is the inverse of cubing.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 1: Whole Numbers (pp. 1–14).`,
  },
  {
    id: "les-g7-math-02",
    objectiveId: "G7-MATH-L02",
    grade: 7,
    sort_order: 2,
    title_km: "មេរៀនទី ២ ៖ តួចែក និងពហុគុណ (ប.ម.ធ និង ព.គ.ទ)",
    title_en: "Lesson 2: Divisors & Multiples (GCD & LCM)",
    summary_km: "កត្តាបឋម ការបំបែកជាផលគុណកត្តាបឋម តួចែករួមធំបំផុត (ប.ម.ធ) និងពហុគុណរួមតូចបំផុត (ព.គ.ទ)",
    summary_en: "Prime numbers, prime factorization, greatest common divisor (GCD), and least common multiple (LCM)",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-02" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះតារាងមេគុណ និងការចែកដាច់ពីមេរៀនទី ១។
- **គោលបំណង៖** ស្គាល់ចំនួនបឋម បំបែកចំនួនជាផលគុណកត្តាបឋម និងគណនា ប.ម.ធ និង ព.គ.ទ ដើម្បីដោះស្រាយបញ្ហា។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **ចំនួនបឋម (Prime Number):** ចំនួនធំជាង $1$ ដែលមានតួចែកតែ $1$ និងខ្លួនវា ($2, 3, 5, 7, 11, 13, \\dots$)
- **ប.ម.ធ — តួចែករួមធំបំផុត (GCD):** តួចែកធំបំផុតដែលចែកដាច់ចំនួនទាំងអស់ព្រមគ្នា
- **ព.គ.ទ — ពហុគុណរួមតូចបំផុត (LCM):** ពហុគុណវិជ្ជមានតូចបំផុតដែលចែកដាច់នឹងចំនួនទាំងអស់

## ២. វិធាន និងរូបមន្តសំខាន់ៗ
- **លក្ខខណ្ឌចែកដាច់៖** ចែកដាច់នឹង $2$ (ខ្ទង់រាយគូ), $3$ (ផលបូកខ្ទង់ចែកដាច់នឹង $3$), $5$ (ខ្ទង់រាយ $0$ ឬ $5$)។
- **រក ប.ម.ធ (GCD)៖** យក **កត្តាបឋមរួម ស្វ័យគុណតូចជាងគេ** មកគុណគ្នា។
- **រក ព.គ.ទ (LCM)៖** យក **កត្តាបឋមទាំងអស់ (រួម និងមិនរួម) ស្វ័យគុណធំជាងគេ** មកគុណគ្នា។
- **ទំនាក់ទំនងពិសេស៖** $a \\times b = \\text{ប.ម.ធ}(a,b) \\times \\text{ព.គ.ទ}(a,b)$។

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (រៀបកញ្ចប់សៀវភៅ)៖** គ្រូមានប៊ិច $24$ ដើម និងសៀវភៅ $36$ ក្បាល ចង់ចែកជាកញ្ចប់ស្មើៗគ្នាឱ្យបានច្រើនបំផុតដោយគ្មានសំណល់។ ចំនួនកញ្ចប់អតិបរមាគឺ $\\text{ប.ម.ធ}(24, 36) = 12$ កញ្ចប់ (មួយកញ្ចប់មានប៊ិច $2$ និងសៀវភៅ $3$)។
- **កម្រិតមូលដ្ឋាន៖** $24 = 2^3 \\times 3$, $36 = 2^2 \\times 3^2$។
- **កម្រិតមធ្យម៖** $\\text{ប.ម.ធ}(24, 36) = 2^2 \\times 3 = 12$ និង $\\text{ព.គ.ទ}(24, 36) = 2^3 \\times 3^2 = 72$។
- **កម្រិតខ្ពស់៖** ផ្ទៀងផ្ទាត់ $24 \\times 36 = 864$ និង $12 \\times 72 = 864$។

## ៤. សង្ខេបមេរៀន
- $1$ **មិនមែនជាចំនួនបឋម** ទេ; $2$ ជាចំនួនបឋមគូតែមួយគត់។
- ប្រើ **ប.ម.ធ** សម្រាប់ការបែងចែកស្មើៗគ្នា និងប្រើ **ព.គ.ទ** សម្រាប់ព្រឹត្តិការណ៍ជួបគ្នាឡើងវិញ។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 2 ៖ តួចែកនិងពហុគុណ (ទំព័រ 15–24)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Multiplication tables and basic division from Lesson 1.
- **Objectives:** Identify prime numbers, write prime factorizations, and compute GCD and LCM for problem solving.

## 1. Key Terminology
- **Prime Number (ចំនួនបឋម):** Integer $> 1$ with exactly two positive divisors ($2, 3, 5, 7, 11, \\dots$)
- **GCD (ប.ម.ធ — Greatest Common Divisor):** Largest integer dividing all given numbers evenly
- **LCM (ព.គ.ទ — Least Common Multiple):** Smallest positive multiple shared by all given numbers

## 2. Key Rules & Formulas
- **Divisibility Checks:** By $2$ (even last digit), $3$ (digit sum divisible by $3$), $5$ (ends in $0$ or $5$).
- **GCD:** Product of **common** prime factors using the **smallest** exponents.
- **LCM:** Product of **all** prime factors using the **largest** exponents.
- **Identity:** $a \\times b = \\text{GCD}(a, b) \\times \\text{LCM}(a, b)$.

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Gift Packs):** A teacher has $24$ pens and $36$ notebooks to pack identically with zero leftovers. Maximum packs $= \\text{GCD}(24, 36) = 12$ packs ($2$ pens + $3$ notebooks each).
- **Basic:** $24 = 2^3 \\times 3$, $36 = 2^2 \\times 3^2$.
- **Intermediate:** $\\text{GCD}(24, 36) = 2^2 \\times 3 = 12$; $\\text{LCM}(24, 36) = 2^3 \\times 3^2 = 72$.
- **Advanced:** Verify $24 \\times 36 = 12 \\times 72 = 864$.

## 4. Lesson Summary
- $1$ is neither prime nor composite; $2$ is the only even prime.
- Use **GCD** for fair grouping/simplifying and **LCM** for repeating schedules.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 2: Divisors and Multiples (pp. 15–24).`,
  },
  {
    id: "les-g7-math-03",
    objectiveId: "G7-MATH-L03",
    grade: 7,
    sort_order: 3,
    title_km: "មេរៀនទី ៣ ៖ ចំនួនគត់រ៉ឺឡាទីប និងប្រមាណវិធី",
    title_en: "Lesson 3: Signed Integers & Operations",
    summary_km: "ចំនួនគត់វិជ្ជមាន ចំនួនសូន្យ ចំនួនគត់អវិជ្ជមាន តម្លៃដាច់ខាត វិធីបូក ដក គុណ ចែក",
    summary_en: "Signed integers, order on the number line, absolute value |a|, and basic integer arithmetic (+, -, ×, ÷)",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-03" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះប្រៀបធៀប និងគណនាលើចំនួនគត់ធម្មជាតិ (មេរៀនទី ១)។
- **គោលបំណង៖** អាន និងប្រៀបធៀបចំនួនគត់រ៉ឺឡាទីប គណនាតម្លៃដាច់ខាត និងអនុវត្តវិធានសញ្ញា $+, -, \\times, \\div$។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **ចំនួនគត់រ៉ឺឡាទីប (Integers):** $\\mathbb{Z} = \\{\\dots, -3, -2, -1, 0, +1, +2, +3, \\dots\\}$
- **ចំនួនផ្ទុយ (Opposite Number):** ចំនួនពីរមានចម្ងាយស្មើគ្នាពី $0$ ប៉ុន្តែទិសផ្ទុយគ្នា (ឧ. $+5$ និង $-5$)
- **តម្លៃដាច់ខាត (Absolute Value $|a|$):** ចម្ងាយពី $a$ ទៅ $0$ លើបន្ទាត់ចំនួន ($|a| \\ge 0$ ជានិច្ច)

## ២. វិធានប្រមាណវិធីសំខាន់ៗ
- **ប្រៀបធៀប៖** កាន់តែឆ្ងាយទៅខាងឆ្វេង កាន់តែតូច (ឧ. $-9 < -4 < 0 < +2$)។
- **បូក៖** សញ្ញាដូចគ្នាបូកតម្លៃដាច់ខាត; សញ្ញាផ្ទុយយកតម្លៃដាច់ខាតធំដកតូច រួចយកសញ្ញាតាមចំនួនធំ។
- **ដក៖** $a - b = a + (-b)$ និង $a - (-b) = a + b$។
- **គុណ និងចែក៖** សញ្ញាដូចគ្នាបាន $(+)$; សញ្ញាផ្ទុយគ្នាបាន $(-)$។

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ជណ្តើរយន្តក្រោមដី)៖** ជាន់ផ្ទាល់ដីគឺ $0$ ជាន់ក្រោមដីទី ២ គឺ $-2$។ ឡើងពីជាន់ $-2$ ទៅជាន់ $+5$ គឺផ្លាស់ទី $5 - (-2) = 7$ ជាន់។
- **កម្រិតមូលដ្ឋាន៖** $(-7) + (+15) = +8$ និង $(-6) \\times (+4) = -24$។
- **កម្រិតមធ្យម៖** $5 - (-4) + |-10| = 5 + 4 + 10 = 19$។
- **កម្រិតខ្ពស់៖** សីតុណ្ហភាពពេលព្រឹក $-3^\\circ\\text{C}$ ពេលថ្ងៃត្រង់ឡើងដល់ $+14^\\circ\\text{C}$ នោះប្រែប្រួល $14 - (-3) = 17^\\circ\\text{C}$។

## ៤. សង្ខេបមេរៀន
- $(-3) + (-5) = -8$ (បូកសញ្ញាដកនៅតែដក); លុះត្រាតែគុណឬចែក $(-3) \\times (-5) = +15$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 3 ៖ ចំនួនគត់រ៉ឺឡាទីប (ទំព័រ 25–40)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Whole number ordering and basic operations from Lesson 1.
- **Objectives:** Order positive and negative integers, compute absolute values, and apply sign rules across $+, -, \\times, \\div$.

## 1. Key Terminology
- **Integers (ចំនួនគត់រ៉ឺឡាទីប):** $\\mathbb{Z} = \\{\\dots, -3, -2, -1, 0, +1, +2, +3, \\dots\\}$
- **Opposite Numbers (ចំនួនផ្ទុយ):** Same distance from $0$ in opposite directions (e.g., $+5$ and $-5$)
- **Absolute Value ($|a|$, តម្លៃដាច់ខាត):** Distance from $a$ to $0$ ($|a| \\ge 0$ always)

## 2. Key Rules
- **Ordering:** Further left is smaller ($-9 < -4 < 0 < +2$).
- **Addition:** Same signs add magnitudes; opposite signs subtract magnitudes and keep the sign of the larger magnitude.
- **Subtraction:** $a - (-b) = a + b$.
- **Multiplication/Division:** Same signs give $+$; opposite signs give $-$.

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Basement Elevator):** Moving from basement level $-2$ up to floor $+5$ is a rise of $5 - (-2) = 7$ floors.
- **Basic:** $(-7) + (+15) = +8$ and $(-6) \\times (+4) = -24$.
- **Intermediate:** $5 - (-4) + |-10| = 5 + 4 + 10 = 19$.
- **Advanced:** Temperature rising from $-3^\\circ\\text{C}$ to $+14^\\circ\\text{C}$ changes by $14 - (-3) = 17^\\circ\\text{C}$.

## 4. Lesson Summary
- Adding two negatives stays negative: $(-3) + (-5) = -8$. Two negatives only yield positive when multiplying or dividing.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 3: Integers (pp. 25–40).`,
  },
  {
    id: "les-g7-math-04",
    objectiveId: "G7-MATH-L04",
    grade: 7,
    sort_order: 4,
    title_km: "មេរៀនទី ៤ ៖ ប្រភាគ និងប្រមាណវិធីលើប្រភាគ",
    title_en: "Lesson 4: Fractions & Fraction Operations",
    summary_km: "ប្រភាគស្មើគ្នា ការសម្រួលប្រភាគ វិធីបូក ដក គុណ និងចែកប្រភាគចម្រុះ",
    summary_en: "Equivalent fractions, simplest forms, mixed numbers, and arithmetic (+, -, ×, ÷) across unlike denominators",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-04" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះរក ប.ម.ធ និង ព.គ.ទ ពីមេរៀនទី ២។
- **គោលបំណង៖** សម្រួលប្រភាគ បំប្លែងចំនួនចម្រុះ និងអនុវត្តប្រមាណវិធី $+, -, \\times, \\div$ លើប្រភាគ។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **ភាគយក / ភាគបែង (Numerator / Denominator):** ក្នុង $\\frac{a}{b}$ ($b \\ne 0$), $a$ ជាភាគយក, $b$ ជាភាគបែង
- **ប្រភាគសម្រួលលែងបាន (Simplest Form):** ប្រភាគដែល $\\text{ប.ម.ធ}(a, b) = 1$
- **ចំនួនចម្រុះ (Mixed Number):** ផលបូកនៃចំនួនគត់ និងប្រភាគ (ឧ. $1\\frac{1}{2} = \\frac{3}{2}$)
- **ចម្រាសប្រភាគ (Reciprocal):** ចម្រាសនៃ $\\frac{c}{d}$ គឺ $\\frac{d}{c}$

## ២. រូបមន្ត និងវិធានសំខាន់ៗ
- **សម្រួលប្រភាគ៖** ចែកភាគយក និងភាគបែងនឹង ប.ម.ធ។
- **បូក/ដក៖** តម្រូវភាគបែងរួម (ប្រើ ព.គ.ទ) រួចបូក ឬដកភាគយក។
- **គុណ៖** $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$ (សម្រួលខ្វែងមុនគុណកាន់តែងាយ)។
- **ចែក៖** $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$ ($c \\ne 0$)។

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ចែកនំអន្សម)៖** នំអន្សមមួយដើមកាត់ជា $8$ កង់ស្មើគ្នា។ អ្នកញ៉ាំ $3$ កង់ ($\\frac{3}{8}$) និងប្អូនញ៉ាំ $2$ កង់ ($\\frac{2}{8}$); សរុបអស់ $\\frac{5}{8}$ នៅសល់ $\\frac{3}{8}$។
- **កម្រិតមូលដ្ឋាន៖** $\\frac{24}{36} = \\frac{24 \\div 12}{36 \\div 12} = \\frac{2}{3}$។
- **កម្រិតមធ្យម៖** $\\frac{3}{4} + \\frac{1}{6} = \\frac{9}{12} + \\frac{2}{12} = \\frac{11}{12}$។
- **កម្រិតខ្ពស់៖** $1\\frac{1}{2} \\div \\frac{3}{4} = \\frac{3}{2} \\times \\frac{4}{3} = 2$។

## ៤. សង្ខេបមេរៀន
- ហាមបូកភាគបែងចូលគ្នា ($\\frac{1}{3} + \\frac{1}{4} \\ne \\frac{2}{7}$)! ត្រូវតម្រូវភាគបែងរួមជានិច្ច។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 4 ៖ ប្រភាគ (ទំព័រ 41–52)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** GCD and LCM from Lesson 2.
- **Objectives:** Simplify fractions, convert mixed numbers, and perform $+, -, \\times, \\div$ on fractions with unlike denominators.

## 1. Key Terminology
- **Numerator / Denominator (ភាគយក / ភាគបែង):** In $\\frac{a}{b}$ ($b \\ne 0$), $a$ is numerator, $b$ is denominator
- **Simplest Form (ប្រភាគសម្រួលលែងបាន):** $\\text{GCD}(a, b) = 1$
- **Mixed Number (ចំនួនចម្រុះ):** Whole number plus fraction (e.g., $1\\frac{1}{2} = \\frac{3}{2}$)
- **Reciprocal (ចម្រាស):** Flipping $\\frac{c}{d}$ gives $\\frac{d}{c}$

## 2. Key Rules & Formulas
- **Simplify:** Divide top and bottom by their GCD.
- **Add/Subtract:** Convert to a common denominator (LCM) first.
- **Multiply:** $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}$.
- **Divide:** Multiply by the reciprocal: $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Sharing Cake):** A cake cut into $8$ equal slices: you eat $\\frac{3}{8}$ and your sibling eats $\\frac{2}{8}$, leaving $1 - \\frac{5}{8} = \\frac{3}{8}$.
- **Basic:** $\\frac{24}{36} = \\frac{2}{3}$.
- **Intermediate:** $\\frac{3}{4} + \\frac{1}{6} = \\frac{9}{12} + \\frac{2}{12} = \\frac{11}{12}$.
- **Advanced:** $1\\frac{1}{2} \\div \\frac{3}{4} = \\frac{3}{2} \\times \\frac{4}{3} = 2$.

## 4. Lesson Summary
- Never add denominators directly ($\\frac{1}{3} + \\frac{1}{4} \\ne \\frac{2}{7}$); always find the common denominator first.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 4: Fractions (pp. 41–52).`,
  },
  {
    id: "les-g7-math-05",
    objectiveId: "G7-MATH-L05",
    grade: 7,
    sort_order: 5,
    title_km: "មេរៀនទី ៥ ៖ ចំនួនទសភាគ និងការបំប្លែង",
    title_en: "Lesson 5: Decimals & Decimal Conversions",
    summary_km: "សញ្ញាណចំនួនទសភាគ ប្រមាណវិធីលើទសភាគ និងការបំប្លែងរវាងប្រភាគនិងទសភាគ",
    summary_en: "Decimal place values, rounding rules, arithmetic operations, and converting fractions to decimals",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-05" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះប្រភាគ និងការសម្រួលប្រភាគពីមេរៀនទី ៤។
- **គោលបំណង៖** កំណត់ខ្ទង់ទសភាគ បង្គត់លេខ អនុវត្តប្រមាណវិធីលើទសភាគ និងបំប្លែងរវាងប្រភាគ និងទសភាគ។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **ខ្ទង់ភាគដប់ / ភាគរយ / ភាគពាន់ (Tenths / Hundredths / Thousandths):** ខ្ទង់ទី ១, ២, ៣ ក្រោយក្បៀស ($0.1, 0.01, 0.001$)
- **ការបង្គត់ (Rounding):** បើខ្ទង់បន្ទាប់ $\\ge 5$ បន្ថែម $1$ លើខ្ទង់ដែលបង្គត់; បើ $< 5$ រក្សាដដែល

## ២. វិធានប្រមាណវិធី និងការបំប្លែង
- **ប្រភាគ $\\rightarrow$ ទសភាគ៖** ចែកភាគយកនឹងភាគបែង ($\\frac{3}{4} = 0.75$)។
- **ទសភាគ $\\rightarrow$ ប្រភាគ៖** សរសេរលើភាគបែង $10, 100, 1000$ រួចសម្រួល ($0.35 = \\frac{35}{100} = \\frac{7}{20}$)។
- **បូក/ដក៖** តម្រង់ក្បៀសឱ្យចំជួរគ្នា។
- **គុណ៖** គុណដូចចំនួនគត់ រួចរាប់ខ្ទង់ទសភាគសរុបនៃកត្តាទាំងពីរ។
- **ចែក៖** រំកិលក្បៀសទាំងតួចែក និងតំណាងចែកឱ្យតួចែកក្លាយជាចំនួនគត់។

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ថ្លឹងទំនិញ)៖** ទិញស្វាយ $1.5\\text{ kg}$ និងត្របែក $0.75\\text{ kg}$ សរុបទម្ងន់ $1.50 + 0.75 = 2.25\\text{ kg}$។
- **កម្រិតមូលដ្ឋាន៖** $3.45 + 1.2 = 4.65$។
- **កម្រិតមធ្យម៖** $2.4 \\times 0.3 = 0.72$ (មាន $1 + 1 = 2$ ខ្ទង់ទសភាគ)។
- **កម្រិតខ្ពស់៖** $3.6 \\div 0.12 = 360 \\div 12 = 30$។

## ៤. សង្ខេបមេរៀន
- ពេលគុណ $0.2 \\times 0.3$ លទ្ធផលគឺ $0.06$ (២ ខ្ទង់ទសភាគ) មិនមែន $0.6$ ទេ!

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 5 ៖ ចំនួនទសភាគ (ទំព័រ 53–62)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Fractions and simplification from Lesson 4.
- **Objectives:** Identify decimal place values, round decimals, compute $+, -, \\times, \\div$, and convert between fractions and decimals.

## 1. Key Terminology
- **Tenths / Hundredths / Thousandths:** First, second, and third digits after the decimal point ($0.1, 0.01, 0.001$)
- **Rounding (ការបង្គត់):** Round up if the next digit is $\\ge 5$; keep unchanged if $< 5$

## 2. Key Rules & Conversions
- **Fraction $\\rightarrow$ Decimal:** Divide numerator by denominator ($\\frac{3}{4} = 0.75$).
- **Decimal $\\rightarrow$ Fraction:** Place over $10, 100, 1000, \\dots$ and simplify ($0.35 = \\frac{35}{100} = \\frac{7}{20}$).
- **Add/Subtract:** Align decimal points vertically.
- **Multiply:** Multiply as whole numbers, then count total decimal places across both factors.
- **Divide:** Shift the decimal point equally in divisor and dividend until the divisor is whole.

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Market Weight):** $1.5\\text{ kg}$ of mangoes plus $0.75\\text{ kg}$ of guava equals $1.50 + 0.75 = 2.25\\text{ kg}$.
- **Basic:** $3.45 + 1.2 = 4.65$.
- **Intermediate:** $2.4 \\times 0.3 = 0.72$ ($1 + 1 = 2$ decimal places).
- **Advanced:** $3.6 \\div 0.12 = 360 \\div 12 = 30$.

## 4. Lesson Summary
- $0.2 \\times 0.3 = 0.06$ ($2$ decimal places), not $0.6$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 5: Decimals (pp. 53–62).`,
  },
  {
    id: "les-g7-math-06",
    objectiveId: "G7-MATH-L06",
    grade: 7,
    sort_order: 6,
    title_km: "មេរៀនទី ៦ ៖ ភាគរយ និងចំណោទជាក់ស្តែង",
    title_en: "Lesson 6: Percentages & Real-World Applications",
    summary_km: "សញ្ញាណភាគរយ (%) ការគណនាភាគរយនៃការបញ្ចុះតម្លៃ ពន្ធ និងការប្រាក់សាមញ្ញ",
    summary_en: "Percentage calculations, sales discounts, taxes, markups, and simple interest formulas",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-06" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះប្រភាគ (មេរៀនទី ៤) និងចំនួនទសភាគ (មេរៀនទី ៥)។
- **គោលបំណង៖** បំប្លែងរវាងភាគរយ ប្រភាគ និងទសភាគ រួចដោះស្រាយចំណោទបញ្ចុះតម្លៃ និងការប្រាក់សាមញ្ញ។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **ភាគរយ (Percent $\\%$):** ប្រភាគដែលមានភាគបែងស្មើ $100$ ($P\\% = \\frac{P}{100}$)
- **ប្រាក់ដើម (Principal $P$):** ទឹកប្រាក់ដាក់ផ្ញើ ឬខ្ចីដំបូង
- **អត្រាការប្រាក់ (Interest Rate $r$):** ភាគរយការប្រាក់ក្នុង ១ ឆ្នាំ

## ២. រូបមន្តសំខាន់ៗ
- **រកអត្រាភាគរយ៖** $P = \\frac{\\text{ផ្នែក}}{\\text{សរុប}} \\times 100\\%$
- **តម្លៃបញ្ចុះ៖** $\\text{ថ្លៃថ្មី} = \\text{ថ្លៃដើម} \\times (1 - r)$
- **ការប្រាក់សាមញ្ញ៖** $I = P \\times r \\times t$

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ផ្សារទំនើប)៖** កាតាបថ្លៃ $60{,}000$ រៀល បញ្ចុះ $15\\%$ នោះថ្លៃត្រូវបង់ $= 60{,}000 \\times 0.85 = 51{,}000$ រៀល។
- **កម្រិតមូលដ្ឋាន៖** $20\\%$ នៃ $150{,}000$ រៀល $= 150{,}000 \\times 0.20 = 30{,}000$ រៀល។
- **កម្រិតមធ្យម៖** ដាក់ប្រាក់ $200{,}000$ រៀល ការប្រាក់ $5\\%$/ឆ្នាំ រយៈពេល $2$ ឆ្នាំ។ ការប្រាក់ $I = 200{,}000 \\times 0.05 \\times 2 = 20{,}000$ រៀល។
- **កម្រិតខ្ពស់ (បញ្ច្រាសភាគរយ)៖** សិស្សស្រីមាន $24$ នាក់ ត្រូវនឹង $60\\%$ នៃថ្នាក់។ សិស្សសរុប $= 24 \\div 0.60 = 40$ នាក់។

## ៤. សង្ខេបមេរៀន
- ប្រយ័ត្ន៖ $5\\% = 0.05$ មិនមែន $0.5$ ($50\\%$) ទេ!

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 6 ៖ ភាគរយ (ទំព័រ 63–72)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Fractions (Lesson 4) and decimals (Lesson 5).
- **Objectives:** Convert between percentages, fractions, and decimals, and solve discount and simple interest problems.

## 1. Key Terminology
- **Percent ($\\%$, ភាគរយ):** Parts per hundred ($P\\% = \\frac{P}{100}$)
- **Principal ($P$, ប្រាក់ដើម):** Initial amount deposited or borrowed
- **Interest Rate ($r$, អត្រាការប្រាក់):** Annual percentage rate

## 2. Core Formulas
- **Rate:** $P = \\frac{\\text{Part}}{\\text{Whole}} \\times 100\\%$
- **Discounted Price:** $\\text{New Price} = \\text{Original} \\times (1 - r)$
- **Simple Interest:** $I = P \\cdot r \\cdot t$

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Market Discount):** A $60{,}000\\text{ Riel}$ backpack with $15\\%$ off costs $60{,}000 \\times 0.85 = 51{,}000\\text{ Riel}$.
- **Basic:** $20\\%$ of $150{,}000 = 30{,}000$.
- **Intermediate:** $200{,}000\\text{ Riel}$ at $5\\%$/year for $2$ years earns $I = 200{,}000 \\times 0.05 \\times 2 = 20{,}000\\text{ Riel}$.
- **Advanced (Reverse %):** If $24$ students represent $60\\%$ of the class, total $= 24 \\div 0.60 = 40$ students.

## 4. Lesson Summary
- Remember $5\\% = 0.05$, never $0.5$ ($50\\%$).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 6: Percentages (pp. 63–72).`,
  },
  {
    id: "les-g7-math-07",
    objectiveId: "G7-MATH-L07",
    grade: 7,
    sort_order: 7,
    title_km: "មេរៀនទី ៧ ៖ រង្វាស់រង្វាល់ (ប្រវែង ម៉ាស ចំណុះ និងពេលវេលា)",
    title_en: "Lesson 7: Measurements (Length, Mass, Capacity & Time)",
    summary_km: "ខ្នាតស្តង់ដារ SI ខ្នាតបុរាណខ្មែរ ការបម្លែងខ្នាតប្រវែង ផ្ទៃក្រឡា មាឌ ម៉ាស និងពេលវេលា",
    summary_en: "Metric unit conversions for length, area, volume, capacity, mass, time, and traditional Khmer measures",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-07" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះគុណ និងចែកចំនួនទសភាគនឹង $10, 100, 1000$ (មេរៀនទី ៥)។
- **គោលបំណង៖** បម្លែងខ្នាតប្រវែង ផ្ទៃក្រឡា មាឌ ចំណុះ ម៉ាស ពេលវេលា និងស្គាល់ខ្នាតបុរាណខ្មែរ។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **ខ្នាតប្រវែង / ផ្ទៃ / មាឌ (Length / Area / Volume):** ខ្នាត $1\\text{D}$ ($\\times 10$), $2\\text{D}$ ($\\times 100$), $3\\text{D}$ ($\\times 1000$)
- **ចំណុះ (Capacity):** $1\\text{ L} = 1\\text{ dm}^3 = 1000\\text{ mL}$
- **ខ្នាតបុរាណខ្មែរ (Khmer Traditional Units):** ថាំង, តៅ, កំប៉ុង, ព្យាម, ហត្ថ

## ២. តារាងបម្លែងសំខាន់ៗ
- **ប្រវែង (១ ជំហាន $= 10$)៖** $1\\text{ km} = 1000\\text{ m}, \\; 1\\text{ m} = 100\\text{ cm} = 1000\\text{ mm}$
- **ផ្ទៃក្រឡា (១ ជំហាន $= 100$)៖** $1\\text{ m}^2 = 10{,}000\\text{ cm}^2, \\; 1\\text{ ha} = 10{,}000\\text{ m}^2$
- **មាឌ-ចំណុះ (១ ជំហាន $= 1000$)៖** $1\\text{ m}^3 = 1000\\text{ L}, \\; 1\\text{ dm}^3 = 1\\text{ L} = 1000\\text{ cm}^3$
- **ម៉ាស និងពេលវេលា៖** $1\\text{ t} = 1000\\text{ kg}$, $1\\text{ ម៉ោង} = 60\\text{ នាទី} = 3{,}600\\text{ វិនាទី}$
- **ខ្នាតខ្មែរ៖** $1\\text{ ថាំង} = 2\\text{ តៅ}$, $1\\text{ តៅ} = 40\\text{ កំប៉ុង}$ ($\\approx 15\\text{ kg}$ ស្រូវ), $1\\text{ ព្យាម} = 4\\text{ ហត្ថ} \\approx 2\\text{ m}$

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (វាលស្រែ និងអង្ករ)៖** កសិករប្រមូលស្រូវបាន $3\\text{ ថាំង} = 6\\text{ តៅ} = 240\\text{ កំប៉ុង}$។
- **កម្រិតមូលដ្ឋាន៖** $2.5\\text{ L} = 2{,}500\\text{ mL}$។
- **កម្រិតមធ្យម៖** $3\\text{ m}^2 = 30{,}000\\text{ cm}^2$ (២ ជំហាន គុណ $100 \\times 100$)។
- **កម្រិតខ្ពស់៖** អាងទឹកមាឌ $1.2\\text{ m}^3$ ផ្ទុកទឹកបាន $1{,}200\\text{ L}$។

## ៤. សង្ខេបមេរៀន
- ចងចាំមេគុណប្រចាំជំហាន៖ ប្រវែង ($10$), ផ្ទៃ ($100$), មាឌ ($1000$)។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 7 ៖ រង្វាស់រង្វាល់ (ទំព័រ 73–80)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Multiplying and dividing decimals by powers of $10$ (Lesson 5).
- **Objectives:** Convert metric units of length, area, volume, capacity, mass, and time, plus recognize traditional Khmer units.

## 1. Key Terminology
- **Length / Area / Volume:** $1\\text{D}$ ($\\times 10$), $2\\text{D}$ ($\\times 100$), and $3\\text{D}$ ($\\times 1000$) unit ladders
- **Capacity:** $1\\text{ L} = 1\\text{ dm}^3 = 1000\\text{ mL}$
- **Khmer Traditional Units:** thang (ថាំង), tao (តៅ), kompong (កំប៉ុង), phyeam (ព្យាម), hat (ហត្ថ)

## 2. Core Conversion Rules
- Length steps by $10$; Area steps by $100$; Volume steps by $1000$.
- Capacity bridge: $1\\text{ m}^3 = 1000\\text{ L}$, $1\\text{ L} = 1\\text{ dm}^3 = 1000\\text{ cm}^3 = 1000\\text{ mL}$.
- Mass & Time: $1\\text{ t} = 1000\\text{ kg}$; $1\\text{ h} = 60\\text{ min} = 3600\\text{ s}$.
- Khmer units: $1\\text{ thang} = 2\\text{ tao} = 80\\text{ kompong}$; $1\\text{ phyeam} = 4\\text{ hat} \\approx 2\\text{ m}$.

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Rice Harvest):** $3\\text{ thang} = 6\\text{ tao} = 240\\text{ kompong}$ of rice.
- **Basic:** $2.5\\text{ L} = 2{,}500\\text{ mL}$.
- **Intermediate:** $3\\text{ m}^2 = 30{,}000\\text{ cm}^2$.
- **Advanced:** A $1.2\\text{ m}^3$ tank holds $1{,}200\\text{ L}$ of water.

## 4. Lesson Summary
- Match the step multiplier to the dimension: $10$ (length), $100$ (area), $1000$ (volume).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 7: Measurements (pp. 73–80).`,
  },
  {
    id: "les-g7-math-08",
    objectiveId: "G7-MATH-L08",
    grade: 7,
    sort_order: 8,
    title_km: "មេរៀនទី ៨ ៖ កន្សោមពីជគណិត និងតម្លៃលេខ",
    title_en: "Lesson 8: Algebraic Expressions & Evaluation",
    summary_km: "សញ្ញាណអថេរ កន្សោមពីជគណិត ការជំនួសតម្លៃលេខ ឯកធា និងពហុធា",
    summary_en: "Variables, forming algebraic expressions, numerical substitution, and grouping like terms",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-08" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះប្រមាណវិធីចំនួនគត់រ៉ឺឡាទីប (មេរៀនទី ៣)។
- **គោលបំណង៖** សរសេរកន្សោមពីជគណិតពីល្បះ ផ្តុំតួដូចគ្នា ពន្លាតវង់ក្រចក និងគណនាតម្លៃលេខ។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **អថេរ (Variable):** អក្សរតាងចំនួនមិនស្គាល់ ($x, y, a, b$)
- **មេគុណ (Coefficient):** លេខគុណនៅខាងមុខអថេរ (ឧ. ក្នុង $5x$ មេគុណគឺ $5$)
- **តួដូចគ្នា (Like Terms):** តួដែលមានផ្នែកអថេរ និងស្វ័យគុណដូចគ្នាបេះបិទ (ឧ. $5x$ និង $-2x$, ប៉ុន្តែ $5x$ និង $5x^2$ មិនដូចគ្នាទេ)

## ២. វិធាន និងលក្ខណៈបំណែក
- **លក្ខណៈបំណែក៖** $k(a + b) = ka + kb$
- **ការជំនួសតម្លៃលេខ៖** ពេលជំនួសចំនួនអវិជ្ជមាន ត្រូវដាក់ក្នុងវង់ក្រចកជានិច្ច៖ $(-3)^2 = +9$ (ខុសពី $-3^2 = -9$)។

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ទិញសម្ភារៈសិក្សា)៖** សៀវភៅ ១ ក្បាលថ្លៃ $x$ រៀល និងប៊ិច ១ ដើមថ្លៃ $y$ រៀល។ ទិញសៀវភៅ $4$ និងប៊ិច $3$ ត្រូវចំណាយ $4x + 3y$ រៀល។
- **កម្រិតមូលដ្ឋាន៖** $5x + 3y + 2x - y = 7x + 2y$។
- **កម្រិតមធ្យម៖** $E = 2x^2 - 3x + 4$ ត្រង់ $x = 3 \\implies 2(9) - 9 + 4 = 13$។
- **កម្រិតខ្ពស់៖** $4(2a - b) - 2(a - 3b) = 8a - 4b - 2a + 6b = 6a + 2b$។

## ៤. សង្ខេបមេរៀន
- បូក-ដកបានតែ **តួដូចគ្នា** ប៉ុណ្ណោះ ហើយប្រយ័ត្នសញ្ញាដកនៅមុខវង់ក្រចក!

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 8 ៖ កន្សោមពីជគណិត (ទំព័រ 81–90)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Signed integer arithmetic (Lesson 3).
- **Objectives:** Translate word phrases into algebraic expressions, combine like terms, expand parentheses, and evaluate expressions.

## 1. Key Terminology
- **Variable (អថេរ):** Letter representing an unknown number ($x, y, a, b$)
- **Coefficient (មេគុណ):** Numerical factor in front of a variable
- **Like Terms (តួដូចគ្នា):** Terms with identical variables and exponents ($5x$ and $-2x$, not $5x^2$)

## 2. Distributive Property & Evaluation
- **Distributive Law:** $k(a + b) = ka + kb$.
- **Substitution Rule:** Always wrap negative values in parentheses: $(-3)^2 = +9$.

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (School Supplies):** $4$ notebooks at $x$ Riel each and $3$ pens at $y$ Riel each cost $4x + 3y$.
- **Basic:** $5x + 3y + 2x - y = 7x + 2y$.
- **Intermediate:** $2(3)^2 - 3(3) + 4 = 13$.
- **Advanced:** $4(2a - b) - 2(a - 3b) = 6a + 2b$.

## 4. Lesson Summary
- Combine only like terms, and distribute negative signs across every term inside parentheses.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 8: Algebraic Expressions (pp. 81–90).`,
  },
  {
    id: "les-g7-math-09",
    objectiveId: "G7-MATH-L09",
    grade: 7,
    sort_order: 9,
    title_km: "មេរៀនទី ៩ ៖ សមីការដឺក្រេទី១ មានមួយអញ្ញាត",
    title_en: "Lesson 9: Linear Equations with One Unknown",
    summary_km: "ទម្រង់ទូទៅ ax + b = c វិធានប្តូរអង្គ ឫសសមីការ និងចំណោទអនុវត្ត",
    summary_en: "Solving linear equations ax + b = c, transposition principles, root verification, and real-world word problems",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-09" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះពន្លាត និងបង្រួមកន្សោមពីជគណិត (មេរៀនទី ៨)។
- **គោលបំណង៖** ដោះស្រាយសមីការដឺក្រេទី ១ ទម្រង់ $ax + b = c$ មានវង់ក្រចក ឬប្រភាគ និងផ្ទៀងផ្ទាត់ឫស។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **សមីការដឺក្រេទី ១ (Linear Equation):** សមភាពមានអញ្ញាត $x$ ស្វ័យគុណ $1$ ($ax + b = c$, $a \\ne 0$)
- **ឫសសមីការ (Root / Solution):** តម្លៃរបស់ $x$ ដែលធ្វើឱ្យអង្គទាំងពីរស្មើគ្នា

## ២. វិធានប្តូរអង្គ និងតុល្យភាពជញ្ជីង
សមីការប្រៀបដូចជញ្ជីងមានលំនឹង៖
- ផ្ទេរតួឆ្លងសញ្ញា $(=)$ ត្រូវ **ប្តូរសញ្ញា** ($+ \\leftrightarrow -$)។
- គុណក្លាយជាចែក ($3x = 18 \\implies x = 6$); ចែកក្លាយជាគុណ ($\\frac{x}{5} = 7 \\implies x = 35$)។

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (គណនាថ្លៃតាក់ស៊ី)៖** ថ្លៃជិះតាក់ស៊ីដើម $4{,}000$ ៛ បូក $2{,}000$ ៛/គ.ម។ បើបង់សរុប $14{,}000$ ៛ នោះ $2000x + 4000 = 14000 \\implies x = 5\\text{ km}$។
- **កម្រិតមូលដ្ឋាន៖** $x + 5 = 12 \\implies x = 7$។
- **កម្រិតមធ្យម៖** $4x - 7 = 2x + 9 \\implies 2x = 16 \\implies x = 8$។
- **កម្រិតខ្ពស់៖** $\\frac{x}{3} + 4 = 9 \\implies \\frac{x}{3} = 5 \\implies x = 15$។

## ៤. សង្ខេបមេរៀន
- ប្រមូលតួមានអញ្ញាត $x$ មកអង្គម្ខាង តួលេខទៅអង្គម្ខាងទៀត រួចផ្ទៀងផ្ទាត់ចម្លើយជានិច្ច។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 9 ៖ សមីការដឺក្រេទីមួយមានមួយអញ្ញាត (ទំព័រ 91–100)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Algebraic expressions and distribution (Lesson 8).
- **Objectives:** Solve linear equations $ax + b = c$ (including parentheses and fractions) and verify solutions.

## 1. Key Terminology
- **Linear Equation (សមីការដឺក្រេទី ១):** Equation of degree $1$ in $x$ ($ax + b = c$, $a \\ne 0$)
- **Solution / Root (ឫសសមីការ):** The value of $x$ making both sides equal

## 2. Balancing Rules
An equation works like a balanced scale: move terms across $=$ by flipping operations ($+ \\leftrightarrow -$, $\\times \\leftrightarrow \\div$).

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Ride Fare):** Base fare $4{,}000\\text{ Riel}$ plus $2{,}000\\text{ Riel/km}$. A $14{,}000\\text{ Riel}$ trip gives $2000x + 4000 = 14000 \\implies x = 5\\text{ km}$.
- **Basic:** $x + 5 = 12 \\implies x = 7$.
- **Intermediate:** $4x - 7 = 2x + 9 \\implies 2x = 16 \\implies x = 8$.
- **Advanced:** $\\frac{x}{3} + 4 = 9 \\implies \\frac{x}{3} = 5 \\implies x = 15$.

## 4. Lesson Summary
- Isolate variable terms on one side, constants on the other, and substitute back to verify.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 9: Linear Equations in One Variable (pp. 91–100).`,
  },
  {
    id: "les-g7-math-10",
    objectiveId: "G7-MATH-L10",
    grade: 7,
    sort_order: 10,
    title_km: "មេរៀនទី ១០ ៖ វិសមភាព និងលក្ខណៈ",
    title_en: "Lesson 10: Inequalities & Properties",
    summary_km: "សញ្ញាណវិសមភាព (<, >, ≤, ≥) លក្ខណៈបូក ដក គុណ ចែក និងការតាងលើបន្ទាត់ចំនួន",
    summary_en: "Inequality symbols, addition/multiplication properties, sign reversals with negative multipliers, and number line graphs",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-10" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះដោះស្រាយសមីការដឺក្រេទី ១ (មេរៀនទី ៩)។
- **គោលបំណង៖** អានសញ្ញា $<, >, \\le, \\ge$ ដោះស្រាយវិសមភាព និងតាងចម្លើយលើបន្ទាត់ចំនួន។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **វិសមភាព (Inequality):** ទំនាក់ទំនងប្រៀបធៀបដោយប្រើ $<, >, \\le, \\ge$
- **សំណុំឫស (Solution Set):** តម្លៃទាំងអស់របស់ $x$ ដែលផ្ទៀងផ្ទាត់វិសមភាព

## ២. លក្ខណៈសំខាន់បំផុតនៃវិសមភាព
1. **បូក ឬដកចំនួនដូចគ្នា៖** ទិសដៅវិសមភាព **រក្សាដដែល** ($a < b \\iff a + c < b + c$)។
2. **គុណ ឬចែកនឹងចំនួនវិជ្ជមាន ($c > 0$)៖** ទិសដៅ **រក្សាដដែល**។
3. **គុណ ឬចែកនឹងចំនួនអវិជ្ជមាន ($c < 0$)៖** ត្រូវ **ត្រឡប់ទិសដៅវិសមភាព** ($< \\leftrightarrow >$, $\\le \\leftrightarrow \\ge$)!

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ថវិកាទិញសៀវភៅ)៖** មានប្រាក់ $20{,}000$ ៛ ទិញសៀវភៅ $x$ ក្បាលថ្លៃ $3{,}000$ ៛/ក្បាល និងប៊ិច $2{,}000$ ៛៖ $3000x + 2000 \\le 20000 \\implies x \\le 6$ ក្បាល។
- **កម្រិតមូលដ្ឋាន៖** $x + 4 > 9 \\implies x > 5$។
- **កម្រិតមធ្យម៖** $3x - 5 \\le 10 \\implies 3x \\le 15 \\implies x \\le 5$។
- **កម្រិតខ្ពស់ (មេគុណអវិជ្ជមាន)៖** $-2x + 3 < 11 \\implies -2x < 8 \\implies x > -4$ (ត្រឡប់សញ្ញា!)។

## ៤. សង្ខេបមេរៀន
- ច្បាប់មាស៖ គុណ ឬចែកនឹង **លេខដក** ត្រូវ **ត្រឡប់សញ្ញាវិសមភាព** ជានិច្ច។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 10 ៖ វិសមភាព (ទំព័រ 101–106)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Solving linear equations (Lesson 9).
- **Objectives:** Interpret $<, >, \\le, \\ge$, solve linear inequalities, and represent solution sets on a number line.

## 1. Key Terminology
- **Inequality (វិសមភាព):** Comparison statement using $<, >, \\le, \\ge$
- **Solution Set (សំណុំឫស):** All values of $x$ satisfying the inequality

## 2. Inequality Direction Rules
- Adding/subtracting any number preserves the inequality sign.
- Multiplying/dividing by a **positive** number preserves the sign.
- **CRITICAL:** Multiplying or dividing by a **negative** number **reverses** the sign ($< \\leftrightarrow >$, $\\le \\leftrightarrow \\ge$).

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Budget):** With $20{,}000\\text{ Riel}$, buying $x$ books at $3{,}000\\text{ Riel}$ each plus a $2{,}000\\text{ Riel}$ pen requires $3000x + 2000 \\le 20000 \\implies x \\le 6$ books.
- **Basic:** $x + 4 > 9 \\implies x > 5$.
- **Intermediate:** $3x - 5 \\le 10 \\implies x \\le 5$.
- **Advanced:** $-2x + 3 < 11 \\implies -2x < 8 \\implies x > -4$.

## 4. Lesson Summary
- Golden rule: Flip the inequality sign whenever you multiply or divide both sides by a negative number.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 10: Inequalities (pp. 101–106).`,
  },
  {
    id: "les-g7-math-11",
    objectiveId: "G7-MATH-L11",
    grade: 7,
    sort_order: 11,
    title_km: "មេរៀនទី ១១ ៖ ផលធៀប និងសមាមាត្រ",
    title_en: "Lesson 11: Ratios, Rates & Proportions",
    summary_km: "ផលធៀបពីរទំហំ អត្រាល្បឿន v = d/t សមាមាត្រ a/b = c/d និងសមាមាត្រច្រាស",
    summary_en: "Ratios of quantities, unit rates, speed relations, proportion cross-multiplication, and inverse variation",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-11" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះប្រភាគ (មេរៀនទី ៤) និងសមីការ (មេរៀនទី ៩)។
- **គោលបំណង៖** សរសេរផលធៀប $a:b$ អនុវត្តផលគុណខ្វែងនៃសមាមាត្រ ល្បឿនមធ្យម និងបែងចែកសមាមាត្រផ្ទាល់-ច្រាស។

## ១. ពាក្យគន្លឹះ (Key Terminology)
- **ផលធៀប (Ratio):** ការប្រៀបធៀបទំហំពីរមានខ្នាតដូចគ្នា $a:b = \\frac{a}{b}$
- **សមាមាត្រ (Proportion):** សមភាពនៃផលធៀបពីរ $\\frac{a}{b} = \\frac{c}{d}$
- **មាត្រដ្ឋាន (Scale):** ផលធៀបរវាងប្រវែងលើផែនទី និងប្រវែងពិត

## ២. រូបមន្តសំខាន់ៗ
- **ផលគុណខ្វែង៖** $\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c$
- **ល្បឿនមធ្យម៖** $v = \\frac{d}{t} \\implies d = v \\times t, \\; t = \\frac{d}{v}$
- **សមាមាត្រផ្ទាល់ vs ច្រាស៖** ផ្ទាល់ ($\\frac{y}{x} = k$); ច្រាស ($x \\cdot y = k$)

## ៣. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ផែនទីខេត្ត)៖** លើផែនទីមាត្រដ្ឋាន $1:200{,}000$ ចម្ងាយ $3\\text{ cm}$ ត្រូវនឹងចម្ងាយពិត $3 \\times 200{,}000\\text{ cm} = 600{,}000\\text{ cm} = 6\\text{ km}$។
- **កម្រិតមូលដ្ឋាន៖** សម្រួលផលធៀប $12:18 = 2:3$។
- **កម្រិតមធ្យម៖** $\\frac{x}{6} = \\frac{10}{15} \\implies 15x = 60 \\implies x = 4$។
- **កម្រិតខ្ពស់ (សមាមាត្រច្រាស)៖** កម្មករ $4$ នាក់ធ្វើការហើយក្នុង $6$ ថ្ងៃ; បើប្រើកម្មករ $8$ នាក់ ត្រូវការពេល $\\frac{4 \\times 6}{8} = 3$ ថ្ងៃ។

## ៤. សង្ខេបមេរៀន
- ត្រូវបំប្លែងខ្នាតឱ្យដូចគ្នាមុនសរសេរផលធៀប ហើយប្រើផលគុណខ្វែងដើម្បីរកអញ្ញាតក្នុងសមាមាត្រ។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 11 ៖ ផលធៀបនិងសមាមាត្រ (ទំព័រ 107–116)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Fractions (Lesson 4) and linear equations (Lesson 9).
- **Objectives:** Simplify ratios $a:b$, solve proportions via cross-multiplication, apply $v = d/t$, and distinguish direct vs. inverse variation.

## 1. Key Terminology
- **Ratio (ផលធៀប):** Comparison of two quantities in the same unit ($a:b = \\frac{a}{b}$)
- **Proportion (សមាមាត្រ):** Equality of two ratios ($\\frac{a}{b} = \\frac{c}{d}$)
- **Scale (មាត្រដ្ឋាន):** Ratio of map distance to real-world distance

## 2. Core Formulas
- **Cross-Multiplication:** $\\frac{a}{b} = \\frac{c}{d} \\iff ad = bc$
- **Speed:** $v = \\frac{d}{t} \\implies d = vt$
- **Direct vs. Inverse:** Direct ($y/x = k$) vs. Inverse ($x \\cdot y = k$)

## 3. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Map Scale):** On a $1:200{,}000$ map, $3\\text{ cm}$ represents $600{,}000\\text{ cm} = 6\\text{ km}$.
- **Basic:** Simplify $12:18 = 2:3$.
- **Intermediate:** $\\frac{x}{6} = \\frac{10}{15} \\implies x = 4$.
- **Advanced (Inverse):** $4$ workers finish in $6$ days; $8$ workers finish in $\\frac{4 \\times 6}{8} = 3$ days.

## 4. Lesson Summary
- Always match units before forming a ratio, and use $ad = bc$ to solve proportions cleanly.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 11: Ratios and Proportions (pp. 107–116).`,
  },
  {
    id: "les-g7-math-12",
    objectiveId: "G7-MATH-L12",
    grade: 7,
    sort_order: 12,
    title_km: "មេរៀនទី ១២ ៖ សញ្ញាណដំបូងនៃរូបធរណីមាត្រ",
    title_en: "Lesson 12: Basic Geometric Concepts",
    summary_km: "ចំណុច បន្ទាត់ កន្លះបន្ទាត់ អង្កត់ ចំណុចកណ្តាល និងប្លង់",
    summary_en: "Fundamental geometric elements: points, lines, rays, segments, midpoints, and collinear relations",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-12" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះវាស់ប្រវែងជា $\\text{cm}$ និង $\\text{m}$ (មេរៀនទី ៧)។
- **គោលបំណង៖** ស្គាល់និមិត្តសញ្ញា និងភាពខុសគ្នារវាង ចំណុច បន្ទាត់ កន្លះបន្ទាត់ អង្កត់ និងចំណុចកណ្តាល។

## ១. ពាក្យគន្លឹះ និងនិមិត្តសញ្ញា (Key Terminology)
- **បន្ទាត់ $(AB)$ (Line):** លាតសន្ធឹងគ្មានដែនកំណត់ទាំងសងខាង
- **កន្លះបន្ទាត់ $[Ax)$ (Ray):** មានគល់ $A$ លាតសន្ធឹងតែម្ខាង
- **អង្កត់ $[AB]$ (Line Segment):** ខណ្ឌដោយចំណុចចុង $A, B$ មានប្រវែងកំណត់ $AB$
- **ចំណុចកណ្តាល $M$ (Midpoint):** $M \\in [AB]$ និង $AM = MB = \\frac{AB}{2}$

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ខ្សែស្តង់ទង់ជាតិ)៖** ចម្ងាយពីគល់ទង់ជាតិដល់កំពូលគឺជា **អង្កត់** មានប្រវែងកំណត់; ចំណែកពន្លឺឡាស៊ែរចេញពីចំណុចមួយទៅមុខគឺជា **កន្លះបន្ទាត់**។
- **កម្រិតមូលដ្ឋាន៖** ចំណុច $A, B, C$ នៅលើបន្ទាត់តែមួយហៅថា **ចំណុចរត់ត្រង់ជួរ (Collinear)**។
- **កម្រិតមធ្យម៖** $B$ ស្ថិតលើ $[AC]$ ដោយ $AB = 5\\text{ cm}, BC = 3\\text{ cm} \\implies AC = 8\\text{ cm}$។
- **កម្រិតខ្ពស់៖** $M$ ជាចំណុចកណ្តាល $[AB]$ ($AB = 14\\text{ cm}$) និង $N$ ជាចំណុចកណ្តាល $[AM] \\implies AN = \\frac{7}{2} = 3.5\\text{ cm}$។

## ៣. សង្ខេបមេរៀន
- $(AB)$ គ្មានចុង, $[Ax)$ មានចុងម្ខាង, $[AB]$ មានចុងសងខាង និងវាស់ប្រវែងបាន។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 12 ៖ សញ្ញាណដំបូងនៃរូបធរណីមាត្រ (ទំព័រ 117–126)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Measuring lengths in $\\text{cm}$ and $\\text{m}$ (Lesson 7).
- **Objectives:** Distinguish points, lines, rays, line segments, collinear points, and midpoints using standard notation.

## 1. Key Terminology & Notation
- **Line $(AB)$ (បន្ទាត់):** Extends infinitely in both directions
- **Ray $[Ax)$ (កន្លះបន្ទាត់):** Starts at endpoint $A$ and extends one way
- **Segment $[AB]$ (អង្កត់):** Bounded by $A$ and $B$ with finite length $AB$
- **Midpoint $M$ (ចំណុចកណ្តាល):** $M \\in [AB]$ with $AM = MB = \\frac{AB}{2}$

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life:** A stretched measuring tape between two stakes is a **segment**; a laser beam from a pointer is a **ray**.
- **Basic:** Points lying on the same line are **collinear**.
- **Intermediate:** $B \\in [AC]$ with $AB=5\\text{ cm}, BC=3\\text{ cm} \\implies AC = 8\\text{ cm}$.
- **Advanced:** Midpoint of midpoint cuts a $14\\text{ cm}$ segment to $3.5\\text{ cm}$.

## 3. Lesson Summary
- Only segments $[AB]$ have finite measurable length; lines $(AB)$ and rays $[Ax)$ extend endlessly.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 12: Basic Geometric Concepts (pp. 117–126).`,
  },
  {
    id: "les-g7-math-13",
    objectiveId: "G7-MATH-L13",
    grade: 7,
    sort_order: 13,
    title_km: "មេរៀនទី ១៣ ៖ មុំ និងប្រភេទមុំ",
    title_en: "Lesson 13: Angles & Angle Classifications",
    summary_km: "រង្វាស់មុំ (ដឺក្រេ) មុំស្រួច មុំកែង មុំទាល មុំរាប មុំជាប់ មុំបន្ថែម មុំបំពេញ និងមុំទល់កំពូល",
    summary_en: "Angle measurement in degrees, classifications (acute, right, obtuse, straight), complementary, supplementary, and vertical angles",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-13" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់កន្លះបន្ទាត់ (មេរៀនទី ១២)។
- **គោលបំណង៖** វាស់មុំ ចែកប្រភេទមុំ និងប្រើទំនាក់ទំនងមុំបំពេញ មុំបន្ថែម និងមុំទល់កំពូល។

## ១. ពាក្យគន្លឹះ និងចំណាត់ថ្នាក់មុំ
- **មុំស្រួច / កែង / ទាល / រាប (Acute / Right / Obtuse / Straight):** $0^\\circ < \\alpha < 90^\\circ$, $90^\\circ$, $90^\\circ < \\alpha < 180^\\circ$, $180^\\circ$
- **មុំបំពេញគ្នា (Complementary):** $\\angle A + \\angle B = 90^\\circ$
- **មុំបន្ថែមគ្នា (Supplementary):** $\\angle A + \\angle B = 180^\\circ$
- **មុំទល់កំពូល (Vertical Angles):** ស្មើគ្នាជានិច្ច ($\\angle A = \\angle B$)

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ទ្រនិចនាឡិកា)៖** នៅម៉ោង 3:00 ទ្រនិចម៉ោង និងទ្រនិចនាទីបង្កើតបាន **មុំកែង $90^\\circ$**; នៅម៉ោង 6:00 បង្កើតបាន **មុំរាប $180^\\circ$**។
- **កម្រិតមូលដ្ឋាន៖** មុំ $135^\\circ$ ជា **មុំទាល**។
- **កម្រិតមធ្យម៖** មុំបំពេញនៃ $38^\\circ$ គឺ $90^\\circ - 38^\\circ = 52^\\circ$។
- **កម្រិតខ្ពស់៖** កន្លះបន្ទាត់ពុះមុំចែកមុំ $120^\\circ$ ជាពីរមុំស្មើគ្នា $\\implies$ មុំនីមួយៗ $= 60^\\circ$។

## ៣. សង្ខេបមេរៀន
- **បំពេញ** បូកគ្នាបាន $90^\\circ$; **បន្ថែម** បូកគ្នាបាន $180^\\circ$; **ទល់កំពូល** ស្មើគ្នា។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 13 ៖ មុំ (ទំព័រ 127–138)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Rays and vertex notation (Lesson 12).
- **Objectives:** Classify angles and solve for unknown angles using complementary, supplementary, and vertical angle relations.

## 1. Key Terminology & Angle Types
- **Acute / Right / Obtuse / Straight:** $<90^\\circ$, $90^\\circ$, $90^\\circ$–$180^\\circ$, $180^\\circ$
- **Complementary (មុំបំពេញ):** Sum to $90^\\circ$ | **Supplementary (មុំបន្ថែម):** Sum to $180^\\circ$
- **Vertical Angles (មុំទល់កំពូល):** Opposite angles at an intersection are equal

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Clock Hands):** At 3:00, clock hands form a $90^\\circ$ right angle; at 6:00, they form a $180^\\circ$ straight angle.
- **Basic:** $135^\\circ$ is obtuse.
- **Intermediate:** Complement of $38^\\circ$ is $90^\\circ - 38^\\circ = 52^\\circ$.
- **Advanced:** An angle bisector splits $120^\\circ$ into two $60^\\circ$ angles.

## 3. Lesson Summary
- Complementary $= 90^\\circ$, Supplementary $= 180^\\circ$, Vertical $=$ equal.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 13: Angles (pp. 127–138).`,
  },
  {
    id: "les-g7-math-14",
    objectiveId: "G7-MATH-L14",
    grade: 7,
    sort_order: 14,
    title_km: "មេរៀនទី ១៤ ៖ បន្ទាត់ស្រប និងបន្ទាត់កែង",
    title_en: "Lesson 14: Parallel & Perpendicular Lines",
    summary_km: "និយមន័យបន្ទាត់ស្រប កែង បន្ទាត់ខ្វែង មុំឆ្លាស់ក្នុង មុំឆ្លាស់ក្រៅ និងមុំស្រប",
    summary_en: "Parallel and perpendicular line properties, transversal lines, alternate interior/exterior angles, and corresponding angles",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-14" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះវាស់មុំ និងមុំទល់កំពូល (មេរៀនទី ១៣)។
- **គោលបំណង៖** ស្គាល់បន្ទាត់ស្រប-កែង និងគណនាមុំពេលបន្ទាត់ខ្វែងកាត់បន្ទាត់ស្របពីរ។

## ១. ពាក្យគន្លឹះ និងទ្រឹស្តីបទ
- **បន្ទាត់កែង ($d_1 \\perp d_2$, Perpendicular):** កាត់គ្នាបង្កើតមុំ $90^\\circ$
- **បន្ទាត់ស្រប ($d_1 \\parallel d_2$, Parallel):** មិនកាត់គ្នាក្នុងប្លង់តែមួយ
- ពេលបន្ទាត់ខ្វែង $(\\Delta)$ កាត់បន្ទាត់ស្រប $d_1 \\parallel d_2$៖
  - **មុំឆ្លាស់ក្នុង (Alternate Interior):** ស្មើគ្នា
  - **មុំឆ្លាស់ក្រៅ (Alternate Exterior):** ស្មើគ្នា
  - **មុំស្របគ្នា (Corresponding):** ស្មើគ្នា
  - **មុំរួមខាងក្នុង (Co-interior):** បូកគ្នាស្មើ $180^\\circ$

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ផ្លូវរថភ្លើង និងជណ្តើរ)៖** ដែកផ្លូវរថភ្លើងទាំងសងខាងជា **បន្ទាត់ស្រប**; កាំជណ្តើរឈើកាត់ដៃជណ្តើរជា **បន្ទាត់កែង**។
- **កម្រិតមូលដ្ឋាន៖** បើ $d_1 \\perp d_3$ និង $d_2 \\perp d_3$ ក្នុងប្លង់តែមួយ នោះ $d_1 \\parallel d_2$។
- **កម្រិតមធ្យម៖** មុំឆ្លាស់ក្នុងស្មើគ្នា $= 65^\\circ$។
- **កម្រិតខ្ពស់៖** មុំរួមខាងក្នុងពីរគឺ $70^\\circ$ និង $x \\implies x = 180^\\circ - 70^\\circ = 110^\\circ$។

## ៣. សង្ខេបមេរៀន
- ឆ្លាស់ក្នុង ឆ្លាស់ក្រៅ និងស្របគ្នា $= \\text{ស្មើគ្នា}$; រួមខាងក្នុង $= 180^\\circ$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 14 ៖ បន្ទាត់ស្រប បន្ទាត់កែង (ទំព័រ 139–150)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Angle pairs and vertical angles (Lesson 13).
- **Objectives:** Identify perpendicular/parallel lines and solve angle relationships formed by a transversal.

## 1. Key Terminology & Transversal Theorems
- **Perpendicular ($d_1 \\perp d_2$):** Intersect at $90^\\circ$ | **Parallel ($d_1 \\parallel d_2$):** Coplanar lines that never intersect
- When a transversal cuts parallel lines:
  - **Alternate interior, alternate exterior, and corresponding angles** are **equal**.
  - **Co-interior (same-side interior) angles** sum to $180^\\circ$.

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life:** Railway tracks are parallel; rungs on a straight ladder are perpendicular to the side rails.
- **Basic:** Two lines perpendicular to the same line in a plane are parallel.
- **Intermediate:** Corresponding angles are equal ($65^\\circ = 65^\\circ$).
- **Advanced:** Co-interior angle to $70^\\circ$ is $180^\\circ - 70^\\circ = 110^\\circ$.

## 3. Lesson Summary
- Alternate/corresponding angles match; co-interior angles are supplementary ($180^\\circ$).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 14: Parallel and Perpendicular Lines (pp. 139–150).`,
  },
  {
    id: "les-g7-math-15",
    objectiveId: "G7-MATH-L15",
    grade: 7,
    sort_order: 15,
    title_km: "មេរៀនទី ១៥ ៖ រូបធរណីមាត្រដែលមានវិមាត្រពីរ",
    title_en: "Lesson 15: 2D Geometric Shapes (Triangles & Polygons)",
    summary_km: "លក្ខណៈត្រីកោណសម័ង្ស សមបាត កែង ផលបូកមុំក្នុងត្រីកោណ ១៨០° និងចតុកោណ",
    summary_en: "Properties of triangles (equilateral, isosceles, right), triangle angle sum theorem (180°), and polygon classifications",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-15" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់មុំ និងបន្ទាត់ស្រប (មេរៀនទី ១៣–១៤)។
- **គោលបំណង៖** ចែកប្រភេទត្រីកោណ ចតុកោណ និងគណនាមុំដោយប្រើ $\\sum \\angle = 180^\\circ$ (ត្រីកោណ) និង $360^\\circ$ (ចតុកោណ)។

## ១. ពាក្យគន្លឹះ និងទ្រឹស្តីបទ
- **ត្រីកោណសមបាត (Isosceles):** ជ្រុង $2$ ស្មើគ្នា មុំបាត $2$ ស្មើគ្នា
- **ត្រីកោណសម័ង្ស (Equilateral):** ជ្រុង $3$ ស្មើគ្នា មុំនីមួយៗ $= 60^\\circ$
- **ផលបូកមុំក្នុង៖** ត្រីកោណ $= 180^\\circ$; ចតុកោណ $= 360^\\circ$
- **វិសមភាពត្រីកោណ៖** ផលបូកជ្រុងពីរត្រូវធំជាងជ្រុងទី ៣ ជានិច្ច

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ដំបូលផ្ទះខ្មែរ)៖** ហោជាងដំបូលផ្ទះរាង **ត្រីកោណសមបាត** ជួយទប់លំនឹងស្មើសងខាង។
- **កម្រិតមូលដ្ឋាន៖** $\\angle A = 50^\\circ, \\angle B = 70^\\circ \\implies \\angle C = 180^\\circ - 120^\\circ = 60^\\circ$។
- **កម្រិតមធ្យម៖** ត្រីកោណសមបាតមានមុំកំពូល $40^\\circ \\implies$ មុំបាត $= \\frac{180^\\circ - 40^\\circ}{2} = 70^\\circ$។
- **កម្រិតខ្ពស់៖** ជ្រុង $3\\text{ cm}, 4\\text{ cm}, 8\\text{ cm}$ មិនអាចសង់ជាត្រីកោណបានទេ ព្រោះ $3 + 4 = 7 < 8$!

## ៣. សង្ខេបមេរៀន
- មុំក្នុងត្រីកោណ $= 180^\\circ$, ចតុកោណ $= 360^\\circ$, ហើយជ្រុងពីរត្រូវបូកធំជាងជ្រុងទី ៣។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 15 ៖ រូបធរណីមាត្រដែលមានវិមាត្រពីរ (ទំព័រ 151–166)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Angles and parallel lines (Lessons 13–14).
- **Objectives:** Classify triangles and quadrilaterals, apply angle sums ($180^\\circ$ / $360^\\circ$), and check the triangle inequality.

## 1. Key Terminology & Theorems
- **Isosceles (សមបាត):** Two equal sides and two equal base angles
- **Equilateral (សម័ង្ស):** Three equal sides and three $60^\\circ$ angles
- **Angle Sums:** Triangle $= 180^\\circ$; Quadrilateral $= 360^\\circ$
- **Triangle Inequality:** Sum of any two sides must exceed the third side

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Roof Truss):** Symmetric roof gables use isosceles triangles for balanced support.
- **Basic:** $180^\\circ - (50^\\circ + 70^\\circ) = 60^\\circ$.
- **Intermediate:** Isosceles vertex $40^\\circ \\implies$ base angles $= 70^\\circ$ each.
- **Advanced:** Lengths $3, 4, 8$ cannot form a triangle because $3 + 4 < 8$.

## 3. Lesson Summary
- Triangles sum to $180^\\circ$, quadrilaterals sum to $360^\\circ$, and $a + b > c$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 15: Two-Dimensional Geometric Figures (pp. 151–166).`,
  },
  {
    id: "les-g7-math-16",
    objectiveId: "G7-MATH-L16",
    grade: 7,
    sort_order: 16,
    title_km: "មេរៀនទី ១៦ ៖ បរិមាត្រ និងផ្ទៃក្រឡាពហុកោណ",
    title_en: "Lesson 16: Perimeters & Areas of Polygons",
    summary_km: "រូបមន្តបរិមាត្រ និងផ្ទៃក្រឡាចតុកោណកែង ការេ ប្រលេឡូក្រាម ត្រីកោណ និងចតុកោណព្នាយ",
    summary_en: "Standard formulas for perimeters and areas of rectangles, squares, parallelograms, triangles, and trapezoids",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-16" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់ប្រភេទពហុកោណ (មេរៀនទី ១៥) និងខ្នាតផ្ទៃក្រឡា (មេរៀនទី ៧)។
- **គោលបំណង៖** គណនាបរិមាត្រ និងផ្ទៃក្រឡាការេ ចតុកោណកែង ត្រីកោណ ប្រលេឡូក្រាម ចតុកោណស្មើ និងចតុកោណព្នាយ។

## ១. រូបមន្តបរិមាត្រ ($P$) និងផ្ទៃក្រឡា ($S$)
- **ការេ (Square):** $P = 4a$, $S = a^2$
- **ចតុកោណកែង (Rectangle):** $P = 2(a + b)$, $S = a \\times b$
- **ត្រីកោណ (Triangle):** $S = \\frac{b \\times h}{2}$
- **ប្រលេឡូក្រាម (Parallelogram):** $S = b \\times h$ | **ចតុកោណស្មើ (Rhombus):** $S = \\frac{d_1 \\times d_2}{2}$
- **ចតុកោណព្នាយ (Trapezoid):** $S = \\frac{(B + b) \\times h}{2}$

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (វាស់ដីស្រែ)៖** ដីស្រែរាងចតុកោណព្នាយ $B = 20\\text{ m}, b = 12\\text{ m}, h = 8\\text{ m}$ មានផ្ទៃក្រឡា $S = \\frac{(20+12)\\times 8}{2} = 128\\text{ m}^2$។
- **កម្រិតមូលដ្ឋាន៖** ត្រីកោណ $b = 10\\text{ cm}, h = 6\\text{ cm} \\implies S = 30\\text{ cm}^2$។
- **កម្រិតមធ្យម៖** ចតុកោណកែងបរិមាត្រ $26\\text{ cm}$ បណ្តោយ $8\\text{ cm} \\implies$ ទទឹង $= 13 - 8 = 5\\text{ cm} \\implies S = 40\\text{ cm}^2$។
- **កម្រិតខ្ពស់៖** ចតុកោណស្មើមានអង្កត់ទ្រូង $d_1 = 10\\text{ cm}, d_2 = 6\\text{ cm} \\implies S = \\frac{10 \\times 6}{2} = 30\\text{ cm}^2$។

## ៣. សង្ខេបមេរៀន
- ប្រាកដថាខ្នាតជ្រុង និងកម្ពស់ដូចគ្នា (ឧ. $\\text{cm}$ ទាំងអស់) មុនគណនាផ្ទៃក្រឡា។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 16 ៖ បរិមាត្រនិងផ្ទៃក្រឡាពហុកោណ (ទំព័រ 167–176)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** 2D shape classifications (Lesson 15) and area units (Lesson 7).
- **Objectives:** Compute perimeters and areas of squares, rectangles, triangles, parallelograms, rhombuses, and trapezoids.

## 1. Core Area Formulas
- Square $a^2$, Rectangle $ab$, Triangle $\\frac{bh}{2}$, Parallelogram $bh$, Rhombus $\\frac{d_1 d_2}{2}$, Trapezoid $\\frac{(B+b)h}{2}$.

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Land Plot):** A trapezoid field with $B=20\\text{ m}, b=12\\text{ m}, h=8\\text{ m}$ has area $\\frac{(20+12)\\times 8}{2} = 128\\text{ m}^2$.
- **Basic:** Triangle $b=10\\text{ cm}, h=6\\text{ cm} \\implies S = 30\\text{ cm}^2$.
- **Intermediate:** Rectangle perimeter $26\\text{ cm}$, length $8\\text{ cm} \\implies$ width $= 5\\text{ cm} \\implies S = 40\\text{ cm}^2$.
- **Advanced:** Rhombus diagonals $10\\text{ cm}$ and $6\\text{ cm} \\implies S = 30\\text{ cm}^2$.

## 3. Lesson Summary
- Always match linear units before multiplying to get square units ($\\text{cm}^2, \\text{m}^2$).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 16: Perimeter and Area of Polygons (pp. 167–176).`,
  },
  {
    id: "les-g7-math-17",
    objectiveId: "G7-MATH-L17",
    grade: 7,
    sort_order: 17,
    title_km: "មេរៀនទី ១៧ ៖ រង្វង់ បរិមាត្រ និងផ្ទៃក្រឡា",
    title_en: "Lesson 17: Circles, Circumference & Area",
    summary_km: "កាំ (r) អង្កត់ផ្ចិត (d = 2r) ចំនួន π ≈ 3.14 បរិមាត្រ C = 2πr និងផ្ទៃក្រឡា S = πr²",
    summary_en: "Circle definitions, diameter, circumference formula C = 2πr, area formula S = πr², and circular sectors",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-17" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះស្វ័យគុណការេ (មេរៀនទី ១) និងទសភាគ (មេរៀនទី ៥)។
- **គោលបំណង៖** ប្រើទំនាក់ទំនង $d = 2r$, បរិមាត្រ $C = 2\\pi r = \\pi d$ និងផ្ទៃក្រឡា $S = \\pi r^2$។

## ១. ពាក្យគន្លឹះ និងរូបមន្តរង្វង់
- **កាំ ($r$, Radius) និងអង្កត់ផ្ចិត ($d$, Diameter):** $d = 2r \\iff r = \\frac{d}{2}$។ យក $\\pi \\approx 3.14$ ឬ $\\frac{22}{7}$។
- **បរិមាត្ររង្វង់ (Circumference):** $C = 2\\pi r = \\pi d$
- **ផ្ទៃក្រឡារង្វង់ (Area):** $S = \\pi r^2$

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (កង់ម៉ូតូ)៖** កង់កង់រង្វង់មានអង្កត់ផ្ចិត $d = 70\\text{ cm}$ វិល ១ ជុំបានចម្ងាយ $C = \\frac{22}{7} \\times 70 = 220\\text{ cm} = 2.2\\text{ m}$។
- **កម្រិតមូលដ្ឋាន៖** កាំ $r = 7\\text{ cm} \\implies C = 2 \\times \\frac{22}{7} \\times 7 = 44\\text{ cm}$។
- **កម្រិតមធ្យម៖** អង្កត់ផ្ចិត $d = 20\\text{ cm} \\implies r = 10\\text{ cm} \\implies S = 3.14 \\times 10^2 = 314\\text{ cm}^2$។
- **កម្រិតខ្ពស់ (រកកាំបញ្ច្រាស)៖** បរិមាត្រ $C = 62.8\\text{ cm} \\implies r = \\frac{62.8}{2 \\times 3.14} = 10\\text{ cm}$។

## ៣. សង្ខេបមេរៀន
- ហាមជំនួសអង្កត់ផ្ចិត $d$ ចូលក្នុង $S = \\pi r^2$! ត្រូវរកកាំ $r = d \\div 2$ ជាមុន។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 17 ៖ រង្វង់ (ទំព័រ 177–184)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Squaring numbers (Lesson 1) and decimals (Lesson 5).
- **Objectives:** Relate $d = 2r$, compute circumference $C = 2\\pi r = \\pi d$, and compute area $S = \\pi r^2$.

## 1. Key Terminology & Formulas
- **Radius ($r$) & Diameter ($d$):** $d = 2r$, $\\pi \\approx 3.14$ or $\\frac{22}{7}$
- **Circumference:** $C = 2\\pi r = \\pi d$ | **Area:** $S = \\pi r^2$

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Bicycle Wheel):** A wheel with $d = 70\\text{ cm}$ rolls $C = \\frac{22}{7} \\times 70 = 220\\text{ cm} = 2.2\\text{ m}$ per turn.
- **Basic:** $r = 7\\text{ cm} \\implies C = 44\\text{ cm}$.
- **Intermediate:** $d = 20\\text{ cm} \\implies r = 10\\text{ cm} \\implies S = 314\\text{ cm}^2$.
- **Advanced:** If $C = 62.8\\text{ cm}$, then $r = \\frac{62.8}{6.28} = 10\\text{ cm}$.

## 3. Lesson Summary
- Always halve the diameter ($r = d/2$) before substituting into $S = \\pi r^2$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 17: Circles (pp. 177–184).`,
  },
  {
    id: "les-g7-math-18",
    objectiveId: "G7-MATH-L18",
    grade: 7,
    sort_order: 18,
    title_km: "មេរៀនទី ១៨ ៖ មាឌ និងផ្ទៃក្រឡាខាងនៃសូលីត",
    title_en: "Lesson 18: Surface Area & Volume of 3D Solids",
    summary_km: "គូប ប្រលេពីប៉ែតកែង ផ្ទៃក្រឡាខាង ផ្ទៃក្រឡាសរុប និងមាឌ V = a³ ឬ V = l × w × h",
    summary_en: "Surface area and volume of three-dimensional solids: cubes and rectangular parallelepipeds/prisms",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-18" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះផ្ទៃក្រឡាចតុកោណ (មេរៀនទី ១៦) និងខ្នាតមាឌ $1\\text{ dm}^3 = 1\\text{ L}$ (មេរៀនទី ៧)។
- **គោលបំណង៖** គណនាផ្ទៃក្រឡាខាង ផ្ទៃក្រឡាសរុប និងមាឌនៃគូប និងប្រលេពីប៉ែតកែង។

## ១. ពាក្យគន្លឹះ និងរូបមន្តសូលីត
- **គូប (Cube, ទ្រនុង $a$)៖** $S_L = 4a^2$, $S_T = 6a^2$, $V = a^3$
- **ប្រលេពីប៉ែតកែង (Rectangular Prism, $l, w, h$)៖** $S_L = 2(l + w)h$, $S_T = S_L + 2lw$, $V = l \\times w \\times h$

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (អាងចិញ្ចឹមត្រី)៖** អាងត្រី $l = 50\\text{ cm}, w = 30\\text{ cm}, h = 40\\text{ cm} \\implies V = 60{,}000\\text{ cm}^3 = 60\\text{ L}$។
- **កម្រិតមូលដ្ឋាន៖** គូបទ្រនុង $a = 3\\text{ cm} \\implies V = 27\\text{ cm}^3$, $S_T = 6(9) = 54\\text{ cm}^2$។
- **កម្រិតមធ្យម៖** ប្រលេពីប៉ែតកែង $l=5, w=4, h=3\\text{ cm} \\implies S_L = 2(5+4)(3) = 54\\text{ cm}^2, \\; V = 60\\text{ cm}^3$។

## ៣. សង្ខេបមេរៀន
- ផ្ទៃក្រឡាខាង ($S_L$) មិនរាប់បាតលើ-ក្រោមទេ; ផ្ទៃសរុប ($S_T$) បូកបាតទាំងពីរ; $1000\\text{ cm}^3 = 1\\text{ L}$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 18 ៖ មាឌនិងផ្ទៃក្រឡាខាងនៃសូលីត (ទំព័រ 185–192)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Rectangle areas (Lesson 16) and $1\\text{ dm}^3 = 1\\text{ L}$ (Lesson 7).
- **Objectives:** Compute lateral surface area ($S_L$), total surface area ($S_T$), and volume ($V$) of cubes and rectangular prisms.

## 1. Key Formulas
- **Cube (edge $a$):** $S_L = 4a^2$, $S_T = 6a^2$, $V = a^3$
- **Rectangular Prism ($l, w, h$):** $S_L = 2(l+w)h$, $S_T = S_L + 2lw$, $V = lwh$

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Aquarium):** A $50\\text{ cm} \\times 30\\text{ cm} \\times 40\\text{ cm}$ tank holds $60{,}000\\text{ cm}^3 = 60\\text{ L}$.
- **Basic:** Cube $a=3\\text{ cm} \\implies V=27\\text{ cm}^3, S_T=54\\text{ cm}^2$.
- **Intermediate:** Prism $5 \\times 4 \\times 3\\text{ cm} \\implies S_L = 54\\text{ cm}^2, V = 60\\text{ cm}^3$.

## 3. Lesson Summary
- Lateral area excludes top and bottom faces; $1000\\text{ cm}^3 = 1\\text{ L}$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 18: Volume and Lateral Surface Area of Solids (pp. 185–192).`,
  },
  {
    id: "les-g7-math-19",
    objectiveId: "G7-MATH-L19",
    grade: 7,
    sort_order: 19,
    title_km: "មេរៀនទី ១៩ ៖ ភាពឆ្លុះក្នុងប្លង់",
    title_en: "Lesson 19: Planar Reflections & Symmetry",
    summary_km: "អ័ក្សឆ្លុះ ភាពឆ្លុះធៀបនឹងបន្ទាត់ ភាពឆ្លុះធៀបនឹងចំណុច និងរូបភាពឆ្លុះនៃអង្កត់/មុំ",
    summary_en: "Axial symmetry, central point symmetry, mirror image reflections, and preserving length and angle measures",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-19" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់បន្ទាត់កែង និងចំណុចកណ្តាល (មេរៀនទី ១២–១៤)។
- **គោលបំណង៖** សម្គាល់អ័ក្សឆ្លុះ ផ្ចិតឆ្លុះ និងប្រើលក្ខណៈរក្សាប្រវែង និងរង្វាស់មុំ។

## ១. ពាក្យគន្លឹះ និងលក្ខណៈគ្រឹះ
- **អ័ក្សឆ្លុះ $(d)$ (Axis of Symmetry):** $(d)$ ជាមេឌីយ៉ាទ័រនៃ $[AA']$
- **ផ្ចិតឆ្លុះ $O$ (Center of Symmetry):** $O$ ជាចំណុចកណ្តាលនៃ $[AA']$
- **លក្ខណៈរក្សា៖** ភាពឆ្លុះរក្សា **ប្រវែង ($AB = A'B'$)**, **រង្វាស់មុំ**, និង **ផ្ទៃក្រឡា**។

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ក្បាច់ចម្លាក់ខ្មែរ)៖** ក្បាច់ផ្កាភ្ញី និងខ្លោងទ្វារប្រាសាទភាគច្រើនមាន **អ័ក្សឆ្លុះឈរ** ធ្វើឱ្យរូបមានសមាមាត្រស្អាត។
- **កម្រិតមូលដ្ឋាន៖** ការេមានអ័ក្សឆ្លុះ **$4$**, ចតុកោណកែងមាន **$2$**, រង្វង់មាន **រាប់មិនអស់**។
- **កម្រិតមធ្យម៖** $\\triangle A'B'C'$ ឆ្លុះនឹង $\\triangle ABC$ បើ $AB = 6\\text{ cm}$ នោះ $A'B' = 6\\text{ cm}$។
- **កម្រិតខ្ពស់៖** ចំណុច $M(3, 4)$ ឆ្លុះធៀបអ័ក្សដេក $Ox$ បាន $M'(3, -4)$។

## ៣. សង្ខេបមេរៀន
- រូបភាពឆ្លុះមានទំហំ និងរាងដូចរូបដើមបេះបិទ។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 19 ៖ ភាពឆ្លុះ (ទំព័រ 193–200)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Perpendicular bisectors and midpoints (Lessons 12–14).
- **Objectives:** Identify lines and centers of symmetry, and apply congruence preservation under reflection.

## 1. Key Terminology & Properties
- **Axial Symmetry (អ័ក្សឆ្លុះ):** Mirror line $d$ is the perpendicular bisector of $[AA']$
- **Point Symmetry (ផ្ចិតឆ្លុះ):** Center $O$ is the midpoint of $[AA']$
- **Invariants:** Reflections preserve segment lengths, angle measures, and area

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Khmer Architecture):** Temple gates and traditional carvings often use a vertical axis of symmetry.
- **Basic:** Square has $4$ symmetry axes, rectangle $2$, circle infinitely many.
- **Intermediate:** Reflected $\\triangle A'B'C'$ keeps $A'B' = AB = 6\\text{ cm}$.
- **Advanced:** Reflecting $M(3, 4)$ across the $x$-axis gives $M'(3, -4)$.

## 3. Lesson Summary
- Symmetry transformations preserve exact size and shape.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 19: Symmetry (pp. 193–200).`,
  },
  {
    id: "les-g7-math-20",
    objectiveId: "G7-MATH-L20",
    grade: 7,
    sort_order: 20,
    title_km: "មេរៀនទី ២០ ៖ ប្រូបាបបឋម",
    title_en: "Lesson 20: Introduction to Probability",
    summary_km: "ការពិសោធន៍ចៃដន្យ លំហសំណាក ព្រឹត្តិការណ៍ និងរូបមន្តប្រូបាប P(A) = m / n",
    summary_en: "Random experiments, sample spaces, favorable outcomes, and classical probability calculation P(A) = m / n",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-20" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះប្រភាគ (មេរៀនទី ៤) និងភាគរយ (មេរៀនទី ៦)។
- **គោលបំណង៖** កំណត់លំហសំណាក $S$ គណនាប្រូបាប $P(A) = \\frac{n(A)}{n(S)}$ និងប្រើព្រឹត្តិការណ៍ផ្ទុយ។

## ១. ពាក្យគន្លឹះ និងរូបមន្ត
- **លំហសំណាក (Sample Space $S$):** សំណុំនៃលទ្ធផលអាចកើតឡើងទាំងអស់
- **ប្រូបាបបឋម៖** $P(A) = \\frac{n(A)}{n(S)} = \\frac{\\text{ករណីស្រប}}{\\text{ករណីអាច}}$ ($0 \\le P(A) \\le 1$)
- **ព្រឹត្តិការណ៍ផ្ទុយ (Complement):** $P(\\text{មិន } A) = 1 - P(A)$

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ចាប់ឆ្នោតថ្នាក់រៀន)៖** ក្នុងប្រអប់មានសំបុត្រ $10$ សន្លឹក រង្វាន់ធំមាន $2$ សន្លឹក។ ឱកាសឈ្នះគឺ $P = \\frac{2}{10} = \\frac{1}{5} = 20\\%$។
- **កម្រិតមូលដ្ឋាន៖** បោះគ្រាប់ឡុកឡាក់ $1$ គ្រាប់៖ $P(\\text{លេខគូ}) = \\frac{3}{6} = \\frac{1}{2}$។
- **កម្រិតមធ្យម៖** ថង់មានបាល់ស $4$, ក្រហម $6 \\implies P(\\text{ស}) = \\frac{4}{10} = \\frac{2}{5} = 40\\%$។
- **កម្រិតខ្ពស់៖** $P(\\text{ធំជាង } 2) = \\frac{4}{6} = \\frac{2}{3} \\implies P(\\le 2) = 1 - \\frac{2}{3} = \\frac{1}{3}$។

## ៣. សង្ខេបមេរៀន
- ប្រូបាបស្ថិតចន្លោះ $0$ (មិនអាចកើត) ដល់ $1$ (ប្រាកដ $100\\%$) ជានិច្ច។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 20 ៖ ប្រូបាប (ទំព័រ 201–208)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Fractions (Lesson 4) and percentages (Lesson 6).
- **Objectives:** List sample spaces $S$, compute $P(A) = \\frac{n(A)}{n(S)}$, and apply complementary probability.

## 1. Key Terminology & Formulas
- **Sample Space ($S$, លំហសំណាក):** Set of all possible outcomes
- **Probability:** $P(A) = \\frac{n(A)}{n(S)}$ with $0 \\le P(A) \\le 1$
- **Complement:** $P(\\text{not } A) = 1 - P(A)$

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Raffle):** $2$ winning tickets in $10$ total gives $P = \\frac{2}{10} = 20\\%$.
- **Basic:** Fair die even roll: $P = \\frac{3}{6} = \\frac{1}{2}$.
- **Intermediate:** $4$ white, $6$ red balls $\\implies P(\\text{white}) = \\frac{4}{10} = 40\\%$.
- **Advanced:** $P(>2) = \\frac{2}{3} \\implies P(\\le 2) = 1 - \\frac{2}{3} = \\frac{1}{3}$.

## 3. Lesson Summary
- Probability always lies in $[0, 1]$ ($0\\%$ to $100\\%$).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 20: Probability (pp. 201–208).`,
  },
  {
    id: "les-g7-math-21",
    objectiveId: "G7-MATH-L21",
    grade: 7,
    sort_order: 21,
    title_km: "មេរៀនទី ២១ ៖ ក្រាបសសរ និងការបកស្រាយទិន្នន័យ",
    title_en: "Lesson 21: Bar Charts & Frequency Distributions",
    summary_km: "ការប្រមូលទិន្នន័យ តារាងប្រេកង់ ដ្យាក្រាមសសរទោល និងដ្យាក្រាមសសរទ្វេ",
    summary_en: "Data organization, frequency distribution tables, single and double bar charts, and data interpretation",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-21" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះភាគរយ (មេរៀនទី ៦)។
- **គោលបំណង៖** រៀបចំតារាងប្រេកង់ គណនាប្រេកង់ភាគរយ មធ្យមនព្វន្ត និងអានក្រាបសសរទោល-ទ្វេ។

## ១. ពាក្យគន្លឹះ និងរូបមន្ត
- **ប្រេកង់ ($f_i$, Frequency):** ចំនួនដងដែលតម្លៃមួយកើតឡើង; **ប្រេកង់សរុប $N = \\sum f_i$**
- **ប្រេកង់ភាគរយ៖** $\\frac{f_i}{N} \\times 100\\%$
- **មធ្យមនព្វន្ត (Mean $\\bar{x}$):** $\\frac{\\text{ផលបូកទិន្នន័យ}}{\\text{ចំនួនទិន្នន័យ}}$

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (មធ្យោបាយទៅសាលា)៖** ក្នុងថ្នាក់មាន $30$ នាក់៖ ជិះកង់ $12$, ដើរ $10$, ម៉ូតូ $8$។ ក្រាបសសរជួយមើលឃើញភ្លាមថាសិស្សជិះកង់ច្រើនជាងគេ ($40\\%$)។
- **កម្រិតមូលដ្ឋាន៖** $N = 12 + 10 + 8 = 30$។
- **កម្រិតមធ្យម៖** $\\frac{12}{30} \\times 100\\% = 40\\%$។
- **កម្រិតខ្ពស់៖** មធ្យមភាគ $\{6, 8, 9, 9, 8\} \\implies \\bar{x} = \\frac{40}{5} = 8$។

## ៣. សង្ខេបមេរៀន
- កម្ពស់សសរនីមួយៗសមាមាត្រនឹងប្រេកង់ ហើយផលបូកប្រេកង់ភាគរយត្រូវស្មើ $100\\%$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 21 ៖ ក្រាបសសរ (ទំព័រ 209–216)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Percentages (Lesson 6).
- **Objectives:** Build frequency tables, compute relative percentages and arithmetic means, and interpret single/double bar charts.

## 1. Key Terminology & Formulas
- **Frequency ($f_i$):** Count of occurrences; total $N = \\sum f_i$
- **Relative Percentage:** $\\frac{f_i}{N} \\times 100\\%$ | **Mean:** $\\bar{x} = \\frac{\\sum x_i}{N}$

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Commute Survey):** Out of $30$ students ($12$ bicycle, $10$ walk, $8$ motorbike), a bar chart highlights cycling as the top mode ($40\\%$).
- **Basic:** Total $N = 12 + 10 + 8 = 30$.
- **Intermediate:** $\\frac{12}{30} \\times 100\\% = 40\\%$.
- **Advanced:** Mean of $\{6, 8, 9, 9, 8\}$ is $\\frac{40}{5} = 8$.

## 3. Lesson Summary
- Bar heights represent frequencies directly, and relative percentages always sum to $100\\%$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 21: Bar Graphs (pp. 209–216).`,
  },
  {
    id: "les-g7-math-22",
    objectiveId: "G7-MATH-L22",
    grade: 7,
    sort_order: 22,
    title_km: "មេរៀនទី ២២ ៖ ក្រាបផ្លិត និងដ្យាក្រាមរង្វង់",
    title_en: "Lesson 22: Pie Charts & Circular Diagrams",
    summary_km: "ការគណនាមុំផ្ចិតតាមភាគរយ (360° × %) ការគូរដ្យាក្រាមរង្វង់ និងការវិភាគទិន្នន័យស្ថិតិ",
    summary_en: "Converting percentages to central angles (360° × %), drawing circular pie charts, and statistical inference",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g7-math-22" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះរង្វាស់មុំ (មេរៀនទី ១៣) និងប្រេកង់ភាគរយ (មេរៀនទី ២១)។
- **គោលបំណង៖** បម្លែងភាគរយ ឬប្រេកង់ទៅជាមុំផ្ចិត ($360^\\circ$) និងគណនាបរិមាណពិតចេញពីក្រាបផ្លិត។

## ១. រូបមន្តមុំផ្ចិតក្រាបផ្លិត (Pie Chart)
$$\\text{មុំផ្ចិត} = \\frac{f_i}{N} \\times 360^\\circ = \\text{ភាគរយ} \\times 3.6^\\circ$$
($100\\% = 360^\\circ \\implies 1\\% = 3.6^\\circ$)

## ២. ឧទាហរណ៍ក្នុងជីវិតពិត និងលំហាត់គំរូ (ScienceKH Original)
- **ជីវិតពិត (ចំណាយប្រចាំខែ)៖** បើចំណាយលើអាហារ $50\\%$ នៃប្រាក់ខែ នោះលើក្រាបផ្លិតត្រូវគូសមុំ $50 \\times 3.6^\\circ = 180^\\circ$ (ពាក់កណ្តាលរង្វង់)។
- **កម្រិតមូលដ្ឋាន៖** $25\\% = 25 \\times 3.6^\\circ = 90^\\circ$។
- **កម្រិតមធ្យម៖** ក្នុងសិស្ស $60$ នាក់ មាន $15$ នាក់ជិះម៉ូតូ $\\implies \\text{មុំ} = \\frac{15}{60} \\times 360^\\circ = 90^\\circ$។
- **កម្រិតខ្ពស់ (គណនាបញ្ច្រាស)៖** ក្នុងសិស្ស $120$ នាក់ ចម្រៀកអក្សរសាស្ត្រមានមុំ $108^\\circ \\implies \\text{សិស្ស} = 120 \\times \\frac{108^\\circ}{360^\\circ} = 36$ នាក់។

## ៣. សង្ខេបមេរៀន
- ផលបូកមុំផ្ចិតទាំងអស់ក្នុងក្រាបផ្លិតត្រូវតែស្មើ $360^\\circ$ គត់។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ៧ (MoEYS, បោះពុម្ពឆ្នាំ ២០២០) — មេរៀនទី 22 ៖ ក្រាបផ្ចិត (ទំព័រ 217–220)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Angle measurement (Lesson 13) and relative percentages (Lesson 21).
- **Objectives:** Convert frequencies and percentages into central angles ($360^\\circ$) and recover counts from pie chart angles.

## 1. Pie Chart Central Angle Formula
$$\\text{Angle} = \\frac{f_i}{N} \\times 360^\\circ = \\text{Percentage} \\times 3.6^\\circ$$
($100\\% = 360^\\circ \\implies 1\\% = 3.6^\\circ$)

## 2. Real-Life & Worked Examples (ScienceKH Original)
- **Real-Life (Monthly Budget):** Food taking $50\\%$ of expenses spans $50 \\times 3.6^\\circ = 180^\\circ$ (half the circle).
- **Basic:** $25\\% = 90^\\circ$.
- **Intermediate:** $15$ of $60$ students $\\implies \\frac{15}{60} \\times 360^\\circ = 90^\\circ$.
- **Advanced (Reverse):** Out of $120$ students, a $108^\\circ$ slice equals $120 \\times \\frac{108}{360} = 36$ students.

## 3. Lesson Summary
- All central angles in a pie chart always sum to $360^\\circ$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Mathematics (2020 Edition) — Lesson 22: Pie Charts (pp. 217–220).`,
  },

  // ============================================================================
  // GRADE 7 — PHYSICS (រូបវិទ្យា)
  // ============================================================================
  {
    id: "les-g7-phys-01",
    grade: 7,
    sort_order: 1,
    title_km: "ការវាស់វែង និងប្រព័ន្ធខ្នាតអន្តរជាតិ SI",
    title_en: "Measurement & SI Standard Units",
    summary_km: "ខ្នាតគោល SI ប្រវែង ម៉ាស ពេលវេលា បុព្វបទខ្នាត និងឧបករណ៍វាស់ជាក់ស្តែង",
    summary_en: "International System of Units (SI), metric prefixes, length, mass, time, and lab instruments",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-01" },
    body_km: `## គោលបំណងមេរៀន
ចេះជ្រើសរើសឧបករណ៍វាស់ ស្គាល់ខ្នាតគោល SI និងបម្លែងខ្នាតប្រវែង ម៉ាស មាឌ និងពេលវេលាបានត្រឹមត្រូវ។

## ១. ប្រព័ន្ធខ្នាតអន្តរជាតិ (SI)
- **ប្រវែង ($l$):** ម៉ែត្រ ($\\text{m}$) — វាស់ដោយបន្ទាត់ ឬម៉ែត្រខ្សែ
- **ម៉ាស ($m$):** គីឡូក្រាម ($\\text{kg}$) — វាស់ដោយជញ្ជីង
- **ពេលវេលា ($t$):** វិនាទី ($\\text{s}$) — វាស់ដោយនាឡិកាកំណត់ពេល

## ២. បុព្វបទ និងវិធីវាស់មាឌ
- **គីឡូ ($k$)** $= 10^3 = 1{,}000$ | **សង់ទី ($c$)** $= 10^{-2} = 0.01$ | **មីលី ($m$)** $= 10^{-3} = 0.001$
- **មាឌវត្ថុគ្មានរូបរាងពិត៖** ប្រើស៊ីឡាំងក្រិតដោយវិធីជំនួសទឹក $V_{\\text{វត្ថុ}} = V_2 - V_1$។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
- **កម្រិតមូលដ្ឋាន៖** $2.4\\text{ km} = 2{,}400\\text{ m}$ និង $500\\text{ g} = 0.5\\text{ kg}$។
- **កម្រិតមធ្យម៖** ទឹកក្នុងស៊ីឡាំងក្រិតដើម $V_1 = 40\\text{ mL}$ ដាក់ដុំថ្មចូលឡើងដល់ $V_2 = 65\\text{ mL} \\implies V_{\\text{ថ្ម}} = 25\\text{ cm}^3$។
- **កម្រិតខ្ពស់៖** អានឧបករណ៍វាស់ត្រូវដាក់ភ្នែកឱ្យស្មើកម្រិត (ផ្ដេក) នឹងផ្ទៃក្រោមនៃខ្សែកោងទឹក (Meniscus) ដើម្បីកុំឱ្យល្អៀង Parallax។

> **កំហុសឧស្សាហ៍ភ្លាត់៖** ខ្នាតគោល SI នៃម៉ាសគឺ **គីឡូក្រាម (kg)** មិនមែនក្រាម (g) ទេ!`,
    body_en: `## 1. SI Base Units & Instruments
Length: meter ($\\text{m}$), Mass: kilogram ($\\text{kg}$), Time: second ($\\text{s}$). Regular solids use geometry; irregular solids use graduated cylinder displacement $V = V_2 - V_1$.

## 2. Worked Examples (Basic → Advanced)
- **Basic:** $2.4\\text{ km} = 2{,}400\\text{ m}$, $500\\text{ g} = 0.5\\text{ kg}$.
- **Intermediate:** Water rises from $40\\text{ mL}$ to $65\\text{ mL} \\implies V = 25\\text{ cm}^3$.
- **Advanced:** Read the bottom of the water meniscus at eye level to avoid parallax error.`,
  },
  {
    id: "les-g7-phys-02",
    grade: 7,
    sort_order: 2,
    title_km: "ម៉ាស៊ីនសាមញ្ញ ៖ ឃ្នាស់ រ៉ក និងរបងជម្រាល",
    title_en: "Simple Machines: Levers & Mechanical Advantage",
    summary_km: "គោលការណ៍លំនឹងឃ្នាស់ F₁ · d₁ = F₂ · d₂ ចំណុចទម្រ រ៉កនឹង-ចល័ត និងរបងជម្រាល",
    summary_en: "Lever equilibrium F1·d1 = F2·d2, fulcrum principles, fixed/movable pulleys, and inclined planes",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-02" },
    body_km: `## គោលបំណងមេរៀន
ចេះអនុវត្តច្បាប់លំនឹងឃ្នាស់ $F_1 d_1 = F_2 d_2$ និងប្រៀបធៀបប្រយោជន៍នៃរ៉ក និងរបងជម្រាលក្នុងការលើកទម្ងន់។

## ១. ឃ្នាស់ និងច្បាប់លំនឹង
ឃ្នាស់មាន ចំណុចទម្រ ($O$), កម្លាំងចលករ ($F_1$), និងកម្លាំងទប់ ($F_2$)៖
$$F_1 \\cdot d_1 = F_2 \\cdot d_2$$
(កាលណាដៃឃ្នាស់ $d_1$ កាន់តែវែងជាង $d_2$ យើងប្រើកម្លាំង $F_1$ កាន់តែតិច)

## ២. រ៉ក និងរបងជម្រាល
- **រ៉កនឹង (Fixed Pulley)៖** ប្តូរទិសកម្លាំង ($F = P$)។ **រ៉កចល័ត (Movable Pulley)៖** ចំណេញកម្លាំង $2$ ដង ($F = \\frac{P}{2}$)។
- **របងជម្រាល (Inclined Plane)៖** ចំណេញកម្លាំង $F = P \\cdot \\frac{h}{l}$ (ប្រវែង $l$ កាន់តែវែង កាន់តែធូរកម្លាំង)។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
- **កម្រិតមូលដ្ឋាន៖** ប្រើរ៉កចល័តលើកវត្ថុទម្ងន់ $P = 200\\text{ N}$ ត្រូវប្រើកម្លាំង $F = 200 \\div 2 = 100\\text{ N}$។
- **កម្រិតមធ្យម៖** ឃ្នាស់លំនឹង $F_2 = 120\\text{ N}, d_2 = 0.5\\text{ m}, d_1 = 1.5\\text{ m} \\implies F_1 = \\frac{120 \\times 0.5}{1.5} = 40\\text{ N}$។
- **កម្រិតខ្ពស់៖** រុញធុងទម្ងន់ $600\\text{ N}$ ឡើងបន្ទះជម្រាលប្រវែង $l = 3\\text{ m}$ កម្ពស់ $h = 1\\text{ m} \\implies F = 600 \\times \\frac{1}{3} = 200\\text{ N}$។`,
    body_en: `## 1. Simple Machines & Equilibrium
Lever law: $F_1 \\cdot d_1 = F_2 \\cdot d_2$. Movable pulley halves effort ($F = P/2$); fixed pulley redirects force ($F = P$); inclined plane reduces force ($F = P \\cdot h/l$).`,
  },
  {
    id: "les-g7-phys-03",
    grade: 7,
    sort_order: 3,
    title_km: "ម៉ាសមាឌ និងដង់ស៊ីតេ (D = m / V)",
    title_en: "Mass, Volume & Density (D = m / V)",
    summary_km: "និយមន័យដង់ស៊ីតេ រូបមន្ត D = m / V ការបម្លែង g/cm³ ទៅ kg/m³ និងលក្ខខណ្ឌអណ្តែត-លិច",
    summary_en: "Density equation D = m/V, water benchmark 1 g/cm³ = 1000 kg/m³, and flotation criteria",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-03" },
    body_km: `## គោលបំណងមេរៀន
ចេះគណនាម៉ាសមាឌ $D = \\frac{m}{V}$, រកម៉ាស/មាឌ, បម្លែង $1\\text{ g/cm}^3 = 1{,}000\\text{ kg/m}^3$ និងព្យាករណ៍ការអណ្តែត-លិចក្នុងទឹក។

## ១. រូបមន្តម៉ាសមាឌ (ដង់ស៊ីតេ)
$$D = \\frac{m}{V} \\implies m = D \\cdot V, \\quad V = \\frac{m}{D}$$
- ទឹកសុទ្ធមានដង់ស៊ីតេ $D_{\\text{water}} = 1\\text{ g/cm}^3 = 1{,}000\\text{ kg/m}^3$។
- $D < D_{\\text{water}}$ $\\to$ **អណ្តែត** (ឈើ, ប្រេង); $D > D_{\\text{water}}$ $\\to$ **លិច** (ដែក, ថ្ម)។

## ២. ឧទាហរណ៍គំរូ ៣ កម្រិត
- **កម្រិតមូលដ្ឋាន៖** វត្ថុមាន $m = 150\\text{ g}, V = 50\\text{ cm}^3 \\implies D = \\frac{150}{50} = 3\\text{ g/cm}^3 > 1$ (លិច)។
- **កម្រិតមធ្យម៖** មាសមាន $D = 19.3\\text{ g/cm}^3$ មាឌ $10\\text{ cm}^3 \\implies m = 19.3 \\times 10 = 193\\text{ g}$។
- **កម្រិតខ្ពស់៖** ដុំដែក $D = 7.8\\text{ g/cm}^3$ ត្រូវនឹង $7.8 \\times 1{,}000 = 7{,}800\\text{ kg/m}^3$។`,
    body_en: `## 1. Density Formula & Flotation
$D = m/V$, $m = DV$, $V = m/D$. Pure water is $1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$. Objects denser than the fluid sink; less dense float.`,
  },
  {
    id: "les-g7-phys-04",
    grade: 7,
    sort_order: 4,
    title_km: "កម្លាំង និងចលនា",
    title_en: "Forces and Motion",
    summary_km: "កម្លាំងទាញ កម្លាំងរុញ ទម្ងន់ P = m·g កម្លាំងកកិត កម្លាំងផ្គួប និងល្បឿន",
    summary_en: "Vector pushes and pulls, weight P = m·g, friction resistance, net forces, and speed v = d/t",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-04" },
    body_km: `## គោលបំណងមេរៀន
ស្គាល់ខ្នាតញូតុន ($N$), ឧបករណ៍វាស់ឌីណាម៉ូម៉ែត្រ, កម្លាំងទម្ងន់ $P = m \\cdot g$, កម្លាំងកកិត និងការគណនាល្បឿន $v = d/t$។

## ១. កម្លាំង ទម្ងន់ និងកកិត
- **កម្លាំង ($F$)** វាស់ដោយ **ឌីណាម៉ូម៉ែត្រ (Dynamometer)** គិតជា **ញូតុន ($N$)**។
- **ទម្ងន់ ($P$):** $P = m \\cdot g$ ($g \\approx 9.8\\text{ N/kg}$ ឬ $10\\text{ N/kg}$) — ខុសពីម៉ាស ($kg$) ដែលមិនប្រែប្រួលតាមទីតាំង!
- **កម្លាំងកកិត (Friction):** តែងតែមានទិសដៅ **ប្រឆាំងនឹងចលនា**។

## ២. ឧទាហរណ៍គំរូ ៣ កម្រិត
- **កម្រិតមូលដ្ឋាន៖** ទម្ងន់របស់វត្ថុម៉ាស $5\\text{ kg}$ ($g = 10\\text{ N/kg}$) គឺ $P = 5 \\times 10 = 50\\text{ N}$។
- **កម្រិតមធ្យម៖** មនុស្ស ២ នាក់រុញរទេះទិសដូចគ្នា $F_1 = 40\\text{ N}, F_2 = 30\\text{ N} \\implies F_{\\text{ផ្គួប}} = 70\\text{ N}$។ បើទិសផ្ទុយគ្នា $F_{\\text{ផ្គួប}} = 40 - 30 = 10\\text{ N}$។
- **កម្រិតខ្ពស់៖** សិស្សរត់បាន $100\\text{ m}$ ក្នុង $20\\text{ s} \\implies v = \\frac{100}{20} = 5\\text{ m/s} = 18\\text{ km/h}$។`,
    body_en: `## 1. Forces, Weight & Friction
Force is measured in Newtons ($N$) using a dynamometer. Weight $P = m \\cdot g$ ($g \\approx 9.8$ or $10\\text{ N/kg}$). Friction opposes relative motion.`,
  },
  {
    id: "les-g7-phys-05",
    grade: 7,
    sort_order: 5,
    title_km: "កម្តៅ និងការរីកមាឌនៃអង្គធាតុ",
    title_en: "Heat & Thermal Expansion of Matter",
    summary_km: "ឥទ្ធិពលកម្តៅលើសូលីត រាវ ឧស្ម័ន ផ្លូវដែក និងបន្ទះទ្វេលោហៈ (Bimetallic Strip)",
    summary_en: "Thermal expansion ordering (Gas > Liquid > Solid), railway gaps, and bimetallic thermostats",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-05" },
    body_km: `## គោលបំណងមេរៀន
ពន្យល់មូលហេតុដែលអង្គធាតុរីកមាឌពេលក្តៅ រួមមាឌពេលត្រជាក់ និងប្រៀបធៀបការរីកមាឌនៃ រឹង រាវ ឧស្ម័ន។

## ១. ការរីកមាឌដោយសារកម្ដៅ
- **លំដាប់រីកមាឌពីខ្លាំងទៅខ្សោយ៖** **ឧស្ម័ន $>$ អង្គធាតុរាវ $>$ អង្គធាតុរឹង**។
- ពេលរីកមាឌ ម៉ាស $m$ **មិនប្រែប្រួលទេ**, មាឌ $V$ កើន $\\implies$ ដង់ស៊ីតេ $D = m/V$ ថយចុះ!

## ២. ឧទាហរណ៍គំរូ ៣ កម្រិត
- **កម្រិតមូលដ្ឋាន៖** ហេតុអ្វីទុកចន្លោះតូចនៅតំណផ្លូវដែក? ដើម្បីឱ្យដែករីកមាឌពេលថ្ងៃក្តៅដោយមិនកោង។
- **កម្រិតមធ្យម៖** កំប៉ុងដែកតឹងគម្រប យើងស្រោចទឹកក្តៅលើគម្របដែកឱ្យវារីកមាឌធំងាយបើក។
- **កម្រិតខ្ពស់៖** ខ្សែភ្លើងព្យួរត្រូវទុកឱ្យយារបន្តិច ដើម្បីកុំឱ្យវារួមមាឌតឹងដាច់នៅពេលរដូវត្រជាក់។`,
    body_en: `## 1. Thermal Expansion
Heating increases molecular vibration, expanding volume ($\\text{Gas} > \\text{Liquid} > \\text{Solid}$) while mass stays constant (so density decreases).`,
  },
  {
    id: "les-g7-phys-06",
    grade: 7,
    sort_order: 6,
    title_km: "សីតុណ្ហភាព និងមាត្រដ្ឋានទែម៉ូម៉ែត្រ",
    title_en: "Temperature & Thermometer Scales",
    summary_km: "និយមន័យសីតុណ្ហភាព ទែម៉ូម៉ែត្របារត-អាល់កុល ការបម្លែង °C, Kelvin (K) និង °F",
    summary_en: "Temperature measurement, thermometer operation, and conversions between Celsius, Kelvin, and Fahrenheit",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-06" },
    body_km: `## គោលបំណងមេរៀន
ប្រើទែម៉ូម៉ែត្របានត្រឹមត្រូវ និងបម្លែងសីតុណ្ហភាពរវាងមាត្រដ្ឋាន **សែលស៊ីយូស ($^\\circ\\text{C}$)**, **កែលវិន ($\\text{K}$)** និង **ហ្វារ៉ិនហៃ ($^\\circ\\text{F}$)**។

## ១. រូបមន្តបម្លែងមាត្រដ្ឋាន
- **ពី $^\\circ\\text{C}$ ទៅ កែលវិន (SI):** $T(\\text{K}) = t(^\\circ\\text{C}) + 273$
- **ពី $^\\circ\\text{C}$ ទៅ ហ្វារ៉ិនហៃ:** $t(^\\circ\\text{F}) = 1.8 \\times t(^\\circ\\text{C}) + 32$
- **ចំណុចយោងទឹកសុទ្ធ៖** កកនៅ $0^\\circ\\text{C} = 273\\text{ K} = 32^\\circ\\text{F}$; ពុះនៅ $100^\\circ\\text{C} = 373\\text{ K} = 212^\\circ\\text{F}$។

## ២. ឧទាហរណ៍គំរូ ៣ កម្រិត
- **កម្រិតមូលដ្ឋាន៖** $27^\\circ\\text{C} = 27 + 273 = 300\\text{ K}$។
- **កម្រិតមធ្យម៖** $25^\\circ\\text{C} \\to 1.8(25) + 32 = 45 + 32 = 77^\\circ\\text{F}$។
- **កម្រិតខ្ពស់ (បម្លែងត្រឡប់)៖** សីតុណ្ហភាព $98.6^\\circ\\text{F} \\implies t(^\\circ\\text{C}) = \\frac{98.6 - 32}{1.8} = 37^\\circ\\text{C}$ (កម្ដៅខ្លួនមនុស្សធម្មតា)។`,
    body_en: `## 1. Temperature Scales
SI unit is Kelvin: $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; Fahrenheit: $t(^\\circ\\text{F}) = 1.8\\,t(^\\circ\\text{C}) + 32$.`,
  },
  {
    id: "les-g7-phys-07",
    grade: 7,
    sort_order: 7,
    title_km: "ការបញ្ជូនកម្ដៅ (ចម្លង របន និងរស្មីកម្ដៅ)",
    title_en: "Heat Transfer: Conduction, Convection & Radiation",
    summary_km: "របៀបបញ្ជូនកម្ដៅទាំង ៣ ចម្លងកម្ដៅក្នុងលោហៈ ចរន្តរបនក្នុងរាវ/ឧស្ម័ន និងរស្មីកម្ដៅ",
    summary_en: "Three mechanisms of thermal energy transfer: conduction, convection currents, and thermal radiation",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-07" },
    body_km: `## គោលបំណងមេរៀន
បែងចែកឱ្យច្បាស់ពីរបៀបបញ្ជូនកម្ដៅទាំង ៣ និងការអនុវត្តក្នុងជីវិតប្រចាំថ្ងៃ (ដូចជាដបរក្សាកម្ដៅ Thermos)។

## ១. របៀបបញ្ជូនកម្ដៅទាំង ៣
1. **ចម្លងកម្ដៅ (Conduction)៖** ផ្ទេរតាមការប៉ះផ្ទាល់ក្នុងអង្គធាតុរឹង (លោហៈចម្លងល្អ; ឈើ ប្លាស្ទិច ខ្យល់ជាអ៊ីសូឡង់)។
2. **របនកម្ដៅ (Convection)៖** ផ្ទេរក្នុងរាវ និងឧស្ម័នតាមចរន្តខ្យល់/ទឹកក្តៅឡើងលើ ត្រជាក់ចុះក្រោម។
3. **រស្មីកម្ដៅ (Radiation)៖** ផ្ទេរតាមរលក ដោយ **មិនចាំបាច់មានមជ្ឈដ្ឋាន** (កម្ដៅព្រះអាទិត្យឆ្លងលំហសុញ្ញាកាសមកផែនដី)។

## ២. ឧទាហរណ៍គំរូ ៣ កម្រិត
- **កម្រិតមូលដ្ឋាន៖** ដងខ្ទះធ្វើពីប្លាស្ទិច ឬឈើ ដើម្បីការពារ **ចម្លងកម្ដៅ** មកដៃ។
- **កម្រិតមធ្យម៖** ម៉ាស៊ីនត្រជាក់បំពាក់នៅខ្ពស់ជិតពិដាន ដើម្បីឱ្យខ្យល់ត្រជាក់ធ្លាក់ចុះក្រោមបង្កើតចរន្ត **របនកម្ដៅ**។
- **កម្រិតខ្ពស់៖** អាវពណ៌ស/ភ្លឺចាំងផ្លាត **រស្មីកម្ដៅ** បានល្អជាងអាវពណ៌ខ្មៅដែលស្រូបកម្ដៅខ្លាំង។`,
    body_en: `## 1. Conduction, Convection & Radiation
Conduction transfers heat via contact in solids; convection circulates warm fluids upward; radiation travels through vacuum via electromagnetic waves.`,
  },
  {
    id: "les-g7-phys-08",
    grade: 7,
    sort_order: 8,
    title_km: "ចរន្តអគ្គិសនី សៀគ្វី តង់ស្យុង និងរេស៊ីស្តង់",
    title_en: "Electric Current, Circuits, Voltage & Resistance",
    summary_km: "សៀគ្វីបិទ-បើក អាំងតង់ស៊ីតេចរន្ត (A) តង់ស្យុង (V) រេស៊ីស្តង់ (Ω) និងសុវត្ថិភាពអគ្គិសនី",
    summary_en: "Open/closed circuits, electric current (A), voltage (V), resistance (Ω), series/parallel connections, and electrical safety",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-08" },
    body_km: `## គោលបំណងមេរៀន
ចេះគូស និងអានសៀគ្វីសាមញ្ញ តភ្ជាប់អំពែម៉ែត្រ-វ៉ុលម៉ែត្រ ប្រើ $U = R \\cdot I$ និងការពារគ្រោះថ្នាក់អគ្គិសនី។

## ១. ទំហំអគ្គិសនី និងការតភ្ជាប់ឧបករណ៍
- **អាំងតង់ស៊ីតេចរន្ត ($I$):** គិតជា **អំពែ ($\\text{A}$)** — វាស់ដោយ **អំពែម៉ែត្រ (Ammeter)** តជា **ស៊េរី**។
- **តង់ស្យុង ($U$):** គិតជា **វ៉ុល ($\\text{V}$)** — វាស់ដោយ **វ៉ុលម៉ែត្រ (Voltmeter)** តជា **ខ្នែង**។
- **រេស៊ីស្តង់ ($R$):** គិតជា **អូម ($\\Omega$)** តាមច្បាប់អូម៖
  $$U = R \\cdot I \\implies I = \\frac{U}{R}, \\quad R = \\frac{U}{I}$$

## ២. ឧទាហរណ៍គំរូ ៣ កម្រិត
- **កម្រិតមូលដ្ឋាន៖** ចរន្តឆ្លងកាត់អំពូលបានតែនៅពេល **សៀគ្វីបិទ** (កុងតាក់បិទ) និងប្រើអង្គធាតុចម្លង (ទង់ដែង)។
- **កម្រិតមធ្យម៖** អំពូល $R = 12\\ \\Omega$ តភ្ជាប់ថ្មពិល $U = 6\\text{ V} \\implies I = \\frac{6}{12} = 0.5\\text{ A}$។
- **កម្រិតខ្ពស់៖** ក្នុងសៀគ្វីស៊េរី បើអំពូលមួយដាច់ អំពូលផ្សេងទៀតនឹងរលត់ទាំងអស់; ក្នុងសៀគ្វីខ្នែង អំពូលទៀតនៅតែភ្លឺដដែល។`,
    body_en: `## 1. Electric Circuits & Ohm's Relation
Ammeters connect in **series** (Amperes, $A$); voltmeters connect in **parallel** (Volts, $V$). Ohm's relation: $U = R \\cdot I$.`,
  },
  {
    id: "les-g7-phys-09",
    grade: 7,
    sort_order: 9,
    title_km: "សម្ពាធ និងសម្ពាធបរិយាកាស (P = F / S)",
    title_en: "Pressure & Atmospheric Pressure (P = F / S)",
    summary_km: "និយមន័យសម្ពាធ ខ្នាតប៉ាស្កាល់ (Pa) សម្ពាធក្នុងរាវ និងសម្ពាធបរិយាកាស",
    summary_en: "Mechanical pressure formula P = F/S in Pascals, liquid depth pressure, and atmospheric pressure in daily life",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-09" },
    body_km: `## គោលបំណងមេរៀន
ចេះគណនាសម្ពាធ $P = \\frac{F}{S}$, បំប្លែងខ្នាត $\\text{cm}^2 \\to \\text{m}^2$ និងពន្យល់បាតុភូតសម្ពាធទឹក និងសម្ពាធបរិយាកាស។

## ១. រូបមន្តសម្ពាធលើផ្ទៃរឹង
$$P = \\frac{F}{S} \\implies F = P \\cdot S, \\quad S = \\frac{F}{P}$$
- $P$: សម្ពាធ គិតជា **ប៉ាស្កាល់ ($1\\text{ Pa} = 1\\text{ N/m}^2$)** ($1\\text{ kPa} = 1{,}000\\text{ Pa}$)
- **គោលការណ៍៖** បន្ថយផ្ទៃប៉ះ $S$ ធ្វើឱ្យសម្ពាធកើន (ដូចមុខកាំបិតមុត ឬចុងម្ជុល); បង្កើនផ្ទៃ $S$ ធ្វើឱ្យសម្ពាធថយ (ដូចកង់ឡានធំៗលើដីភក់)។

## ២. សម្ពាធក្នុងរាវ និងបរិយាកាស
- សម្ពាធក្នុងរាវកើនឡើងតាម **ជម្រៅ ($h$)** (ជញ្ជាំងទំនប់ទឹកខាងក្រោមត្រូវធ្វើឱ្យក្រាស់ជាងខាងលើ)។
- សម្ពាធបរិយាកាសនៅនីវ៉ូទឹកសមុទ្រ $\\approx 101{,}325\\text{ Pa} \\approx 760\\text{ mmHg}$, ថយចុះពេលឡើងភ្នំខ្ពស់។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
- **កម្រិតមូលដ្ឋាន៖** កម្លាំង $F = 200\\text{ N}$ សង្កត់លើផ្ទៃ $S = 0.5\\text{ m}^2 \\implies P = \\frac{200}{0.5} = 400\\text{ Pa}$។
- **កម្រិតមធ្យម៖** ដុំឥដ្ឋទម្ងន់ $30\\text{ N}$ លើផ្ទៃ $S = 0.02\\text{ m}^2 \\implies P = 1{,}500\\text{ Pa}$។
- **កម្រិតខ្ពស់ (បម្លែង cm²):** កម្លាំង $50\\text{ N}$ លើផ្ទៃ $S = 25\\text{ cm}^2 = 0.0025\\text{ m}^2 \\implies P = \\frac{50}{0.0025} = 20{,}000\\text{ Pa}$។`,
    body_en: `## 1. Pressure & Atmospheric Phenomena
$P = F/S$ in Pascals ($\\text{N/m}^2$). Always convert area to $\\text{m}^2$ ($1\\text{ m}^2 = 10{,}000\\text{ cm}^2$). Liquid pressure rises with depth; atmospheric pressure falls with altitude.`,
  },

  // ============================================================================
  // GRADE 7 — CHEMISTRY (គីមីវិទ្យា) — MoEYS Deep Pedagogical Edition
  // ============================================================================
  {
    id: "les-g7-chem-01",
    grade: 7,
    sort_order: 1,
    title_km: "រូបធាតុ ស្ថានភាពទាំង ៣ និងគំរូភាគល្អិត",
    title_en: "Matter, Three States & Particle Model",
    summary_km: "ភាពរឹង រាវ ឧស្ម័ន ការរៀបចំភាគល្អិត និងការផ្លាស់ប្តូរភាពរូប (រលាយ កក ហួត កំណញើស)",
    summary_en: "Solids, liquids, gases, particle arrangement, and phase transitions (melting, freezing, vaporization, condensation)",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-01" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
ក្រោយបញ្ចប់មេរៀននេះ សិស្សអាច៖
- កំណត់និយមន័យ **រូបធាតុ (Matter)** និងបែងចែកភាពរូបទាំង ៣ (រឹង រាវ ឧស្ម័ន) តាមរូបរាង មាឌ និងគំរូភាគល្អិត។
- ហៅឈ្មោះការផ្លាស់ប្តូរភាពរូបនីមួយៗបានត្រឹមត្រូវ។

## ២. ខ្លឹមសារគោល និងលក្ខណៈភាគល្អិត
**រូបធាតុ** គឺជាអ្វីៗទាំងអស់ដែលមាន **ម៉ាស ($m > 0$)** និង **កាន់កាប់លំហ ($V > 0$)** (ពន្លឺ និងសំឡេង **មិនមែន**ជារូបធាតុទេ)។
- **អង្គធាតុរឹង (Solid)៖** ភាគល្អិតតម្រៀបជិតៗគ្នាជាប់លាប់ ញ័រនៅនឹងកន្លែង $\\rightarrow$ រូបរាង និងមាឌ **កំណត់ថេរ**។
- **អង្គធាតុរាវ (Liquid)៖** ភាគល្អិតជិតគ្នា តែអាចរអិលលើគ្នាបាន $\\rightarrow$ មាឌ **ថេរ** តែរូបរាងប្រែប្រួលតាមភាជន៍។
- **ឧស្ម័ន (Gas)៖** ភាគល្អិតនៅឆ្ងាយពីគ្នា ចល័តលឿនគ្រប់ទិស $\\rightarrow$ គ្មានរូបរាង និងមាឌកំណត់ អាច **បង្ហាប់បានងាយ**។

## ៣. ការផ្លាស់ប្តូរភាពរូប (Phase Transitions)
- **រឹង $\\rightarrow$ រាវ**៖ ការរលាយ (Melting) — ស្រូបកម្ដៅ
- **រាវ $\\rightarrow$ រឹង**៖ ការកក (Freezing) — បញ្ចេញកម្ដៅ
- **រាវ $\\rightarrow$ ឧស្ម័ន**៖ ការហួត / ពុះ (Evaporation / Boiling)
- **ឧស្ម័ន $\\rightarrow$ រាវ**៖ កំណញើស (Condensation — ឧ. ដំណក់ទឹកខាងក្រៅកែវទឹកកក)
- **រឹង $\\leftrightarrow$ ឧស្ម័ន ដោយផ្ទាល់**៖ អាំងប្លីម៉ាស្យុង / កំណករឹង (Sublimation — ឧ. កាបូនិករឹង / ថ្មមូលសម្លៀកបំពាក់)

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** សឺរ៉ាំងមួយផ្ទុកទឹក $20\\text{ mL}$ បិទចុងហើយចុចស្នប់។ តើមាឌទឹកថយចុះច្រើនទេ? **ចម្លើយ៖** ទេ ព្រោះអង្គធាតុរាវស្ទើរតែ **មិនអាចបង្ហាប់បាន** ដូចឧស្ម័នឡើយ។
2. **(មធ្យម):** នៅពេលទឹកពុះនៅ $100^\\circ\\text{C}$ តើអង្គធាតុប្រែប្រួលភាពរូបយ៉ាងណា? **ចម្លើយ៖** រាវ $\\rightarrow$ ឧស្ម័ន (ការពុះ) ម៉ូលេគុល $H_2O$ នៅដដែល គ្រាន់តែចម្ងាយរវាងភាគល្អិតកើនខ្លាំង។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីបានជាមានដំណក់ទឹកនៅផ្នែកខាងក្រៅកែវដែកដែលដាក់ទឹកកក? **ចម្លើយ៖** ចំហាយទឹក (ឧស្ម័ន) ក្នុងខ្យល់ជុំវិញប៉ះផ្ទៃត្រជាក់នៃកែវ ហើយបញ្ចេញកម្ដៅ **បង្កើតជាកំណញើស (Condensation)** ក្លាយជាតំណក់ទឹករាវ (ទឹកមិនមែនជ្រាបចេញតាមកែវទេ!)។

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំថា "ពន្លឺ ឬកម្ដៅ" ជារូបធាតុ (ខុស ព្រោះគ្មានម៉ាស និងមាឌ)។
- ច្រឡំថាស្ពាន់ធ័រកំពុងពុះបំបែកម៉ូលេគុល $H_2O$ ជាអ៊ីដ្រូសែន និងអុកស៊ីសែន (ខុស៖ ការពុះគ្រាន់តែជាបម្រែបម្រួលភាពរូប)។`,
    body_en: `## Matter & Particle Model
Matter has mass and volume (excluding light/heat). Solids have fixed shape/volume; liquids have fixed volume; gases fill containers and compress easily. Covers melting, freezing, vaporization, condensation, and sublimation.`,
  },
  {
    id: "les-g7-chem-02",
    grade: 7,
    sort_order: 2,
    title_km: "បាតុភូតរូប និងបាតុភូតគីមី",
    title_en: "Physical vs. Chemical Changes",
    summary_km: "ភាពខុសគ្នាដាច់ខាតរវាងបាតុភូតរូប (គ្មានសារធាតុថ្មី) និងបាតុភូតគីមី (កើតសារធាតុថ្មី)",
    summary_en: "Distinguishing physical transitions (reversible, no new substance) from chemical reactions forming new substances",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-02" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ញែកបាតុភូតរូប និងបាតុភូតគីមីក្នុងជីវភាពប្រចាំថ្ងៃបាន ១០០% ត្រឹមត្រូវ។
- ស្គាល់សញ្ញាសម្គាល់សំខាន់ៗនៃប្រតិកម្មគីមី។

## ២. ការប្រៀបធៀបបាតុភូតរូប និងគីមី
1. **បាតុភូតរូប (Physical Change)៖** **គ្មានសារធាតុថ្មីកើតឡើងទេ** រូបមន្តគីមីនៅដដែល ភាគច្រើនអាចត្រឡប់មកវិញបាន។
   - *ឧទាហរណ៍៖* ទឹកកករលាយ ($H_2O_{(s)} \\rightarrow H_2O_{(l)}$), ការរំលាយអំបិលក្នុងទឹក, កាត់ក្រដាស, បំបែកកែវ។
2. **បាតុភូតគីមី (Chemical Change / Reaction)៖** **បង្កើតសារធាតុថ្មី** ដែលមានលក្ខណៈខុសស្រឡះពីសារធាតុដើម (ប្រតិករ $\\rightarrow$ ផលិតផល)។
   - *សញ្ញាសម្គាល់៖* ប្តូរពណ៌ កើតពពុះឧស្ម័ន កើតកករ មានពន្លឺ/កម្ដៅខ្លាំង ឬក្លិនថ្មី។
   - *ឧទាហរណ៍៖* ដុតឈើ, ដែកច្រែះ ($4Fe + 3O_2 \\rightarrow 2Fe_2O_3$), អាហារផ្អួរ, ដុតកាំជ្រួច, រំលាយអាហារក្នុងក្រពះ។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** រំលាយស្ករក្នុងទឹកក្តៅ ជាបាតុភូតអ្វី? **ចម្លើយ៖** **បាតុភូតរូប** ព្រោះបើរំហួតទឹកអស់ យើងទទួលបានស្ករដើមមកវិញ។
2. **(មធ្យម):** លាយទឹកខ្មេះជាមួយម្សៅសូដា កើតពពុះឧស្ម័ន $CO_2$។ ជាបាតុភូតអ្វី? **ចម្លើយ៖** **បាតុភូតគីមី** ព្រោះឧស្ម័នថ្មីត្រូវបានបង្កើតឡើង។
3. **(កម្រិតខ្ពស់):** ក្នុងទៀនកំពុងឆេះ មានបាតុភូតទាំងពីរកើតឡើង៖ ក្រមួនទៀនរលាយជាទឹករាវ = **បាតុភូតរូប**; ក្រមួនទៀនឆេះជាមួយ $O_2$ បង្កើត $CO_2 + H_2O$ + ពន្លឺ = **បាតុភូតគីមី**!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- គិតថា "ការរលាយអំបិលក្នុងទឹក" ជាបាតុភូតគីមី (ខុស៖ វាជាបាតុភូតរូប ព្រោះគ្មានសារធាតុថ្មី គ្រាន់តែលាយបញ្ចូលគ្នា)។
- គិតថាទៀនឆេះមានតែបាតុភូតគីមីមួយគត់ (ភ្លេចថាការរលាយក្រមួនជារូប)។`,
    body_en: `## Physical vs Chemical Changes
Physical changes preserve chemical identity (melting, dissolving). Chemical changes form new substances indicated by color shift, gas bubbles, precipitate, or heat/light (burning, rusting).`,
  },
  {
    id: "les-g7-chem-03",
    grade: 7,
    sort_order: 3,
    title_km: "ទឹក សារធាតុរំលាយ កម្រិតឆ្អែត និងកំហាប់ភាគរយ",
    title_en: "Water as Solvent, Solubility & Mass Concentration",
    summary_km: "សូលុយស្យុង = សារធាតុរំលាយ + សារធាតុរលាយ កម្រិតឆ្អែត និងរូបមន្តកំហាប់ភាគរយ C%",
    summary_en: "Universal solvent, solute vs solvent, saturation temperature effect, and percent by mass concentration C%",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-03" },
    body_km: `## ១. គោលបំណងសិក្សា
- បែងចែក **សារធាតុរំលាយ (Solvent)**, **សារធាតុរលាយ (Solute)** និង **សូលុយស្យុង (Solution)**។
- គណនា **កំហាប់ភាគរយជាម៉ាស ($C\\%$)** បានត្រឹមត្រូវ។

## ២. រូបមន្តគន្លឹះ (Key Formulas)
$$m_{\\text{solution}} = m_{\\text{solute}} + m_{\\text{solvent}}$$
$$C\\% = \\frac{m_{\\text{solute}}}{m_{\\text{solution}}} \\times 100\\%$$
- **ទឹក ($H_2O$)** ជា **សារធាតុរំលាយសកល** (តែមិនរំលាយខ្លាញ់/ប្រេងទេ — ត្រូវប្រើអាល់កុល ឬអាសេតូន)។
- **សូលុយស្យុងមិនទាន់ឆ្អែត៖** នៅរំលាយថែមទៀតបាន។
- **សូលុយស្យុងឆ្អែត (Saturated)៖** ឈប់រំលាយបន្ថែមទៀតនៅសីតុណ្ហភាពថេរ។ កាលណាសីតុណ្ហភាពកើន ភាពរលាយនៃអង្គធាតុរឹងភាគច្រើន **កើនឡើង** (ប៉ុន្តែភាពរលាយនៃឧស្ម័នក្នុងទឹក **ថយចុះ**)។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** រំលាយអំបិល $10\\text{ g}$ ក្នុងទឹក $90\\text{ g}$។ គណនាម៉ាសសូលុយស្យុង៖ $m_{\\text{sol}} = 10 + 90 = 100\\text{ g}$។
2. **(មធ្យម):** ពីឧទាហរណ៍ខាងលើ គណនាកំហាប់ $C\\%$ នៃសូលុយស្យុង៖
   $$C\\% = \\frac{10}{100} \\times 100\\% = 10\\%$$
3. **(កម្រិតខ្ពស់):** ចង់រៀបចំសូលុយស្យុងទឹកស្ករកំហាប់ $20\\%$ ម៉ាសសរុប $250\\text{ g}$ តើត្រូវការស្ករ និងទឹកប៉ុន្មានក្រាម?
   - $m_{\\text{ស្ករ}} = \\frac{20 \\times 250}{100} = 50\\text{ g}$
   - $m_{\\text{ទឹក}} = 250 - 50 = 200\\text{ g}$។

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ចែក $m_{\\text{solute}}$ នឹង $m_{\\text{ទឹក}}$ ជំនួសឱ្យ $m_{\\text{solution}}$ (ភ្លេចបូកម៉ាសអំបិលក្នុងភាគបែង!)។`,
    body_en: `## Solutions & Concentration
Solution mass = Solute + Solvent. Percent concentration C% = (m_solute / m_solution) * 100%. Increasing temperature raises solid solubility but lowers dissolved gas solubility.`,
  },
  {
    id: "les-g7-chem-04",
    grade: 7,
    sort_order: 4,
    title_km: "ខ្យល់ សមាសភាពឧស្ម័ន និងតួនាទីអុកស៊ីសែន",
    title_en: "Air & Atmospheric Gas Composition",
    summary_km: "សមាសភាពខ្យល់ស្ងួត (អាសូត 78%, អុកស៊ីសែន 21%, Ar & CO₂ 1%) និងការគណនាមាឌឧស្ម័ន",
    summary_en: "Dry air percentages (78% N2, 21% O2, 1% Ar/CO2/other), gas volume calculations, and role of O2 & N2",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-04" },
    body_km: `## ១. គោលបំណងសិក្សា
- ចងចាំភាគរយឧស្ម័នក្នុងខ្យល់ស្ងួត និងតួនាទីជីវសាស្ត្រ-គីមីរបស់ឧស្ម័ននីមួយៗ។
- គណនាមាឌ $O_2$ និង $N_2$ ក្នុងបន្ទប់ ឬភាជន៍កំណត់។

## ២. សមាសភាពនៃខ្យល់ស្ងួត (តាមមាឌ)
ខ្យល់គឺជា **ល្បាយស្មើសាច់** នៃឧស្ម័ន៖
- **ឧស្ម័នអាសូត ($N_2$)៖** $\\approx 78\\%$ (ជួយបន្សាបអុកស៊ីសែនកុំឱ្យភ្លើងឆេះខ្លាំងពេក និងសំខាន់សម្រាប់ដំណាំ/ប្រូតេអ៊ីន)។
- **ឧស្ម័នអុកស៊ីសែន ($O_2$)៖** $\\approx 21\\%$ (ចាំបាច់សម្រាប់ **ដង្ហើមភាវៈរស់** និង **ការទ្រទ្រង់អំពើឆេះ**)។
- **ឧស្ម័នអាកុង ($Ar$)៖** $\\approx 0.93\\%$ (ឧស្ម័នកម្រ មិនធ្វើប្រតិកម្ម)។
- **ឧស្ម័នកាបូនិក ($CO_2$)៖** $\\approx 0.04\\%$ (រុក្ខជាតិប្រើសម្រាប់រស្មីសំយោគ ប៉ុន្តែបើកើនលើសបង្កផលផ្ទះកញ្ចក់)។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ក្នុងខ្យល់ តើឧស្ម័នណាមានបរិមាណច្រើនជាងគេបង្អស់? **ចម្លើយ៖** **អាសូត ($N_2$, 78%)** មិនមែនអុកស៊ីសែនទេ!
2. **(មធ្យម):** ដបមួយមានមាឌខ្យល់ $500\\text{ mL}$ (គិត $O_2 \\approx 21\\%$)។ គណនាមាឌអុកស៊ីសែនក្នុងដប៖
   $$V(O_2) = 500 \\times 21\\% = 500 \\times 0.21 = 105\\text{ mL}$$
3. **(កម្រិតខ្ពស់):** បន្ទប់សិក្សាមួយមានទំហំ $5\\text{ m} \\times 4\\text{ m} \\times 3\\text{ m}$។ រកមាឌ $O_2$ ប្រហែល (យក $O_2 \\approx 20\\% = 1/5$)៖
   $$V_{\\text{បន្ទប់}} = 5 \\times 4 \\times 3 = 60\\text{ m}^3 \\implies V(O_2) \\approx \\frac{60}{5} = 12\\text{ m}^3$$

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ច្រឡំថា "អុកស៊ីសែនឆេះដោយខ្លួនឯង" (ខុស៖ $O_2$ **ទ្រទ្រង់ការឆេះ** មិនមែនឥន្ធនៈទេ)។
- ច្រឡំថា $O_2$ ច្រើនជាងគេក្នុងខ្យល់ ឬ $CO_2$ មាន 20%។`,
    body_en: `## Atmospheric Composition
Air is a homogeneous gas mixture: 78% N2, 21% O2, ~0.9% Ar, ~0.04% CO2. N2 moderates combustion; O2 supports respiration and burning.`,
  },
  {
    id: "les-g7-chem-05",
    grade: 7,
    sort_order: 5,
    title_km: "សារធាតុបរិសុទ្ធ ល្បាយ និងវិធីញែកល្បាយ",
    title_en: "Pure Substances, Mixtures & Separation Overview",
    summary_km: "លក្ខណៈសម្គាល់សារធាតុបរិសុទ្ធ ល្បាយស្មើសាច់ មិនស្មើសាច់ និងគោលការណ៍វិធីញែកទាំង ៥",
    summary_en: "Fixed boiling/melting points of pure substances vs homogeneous/heterogeneous mixtures and 5 physical separation principles",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-05" },
    body_km: `## ១. គោលបំណងសិក្សា
- បែងចែក **សារធាតុបរិសុទ្ធ**, **ល្បាយស្មើសាច់** និង **ល្បាយមិនស្មើសាច់**។
- ផ្គូផ្គងល្បាយនីមួយៗជាមួយវិធីញែករូបវិទ្យាសមស្រប។

## ២. សារធាតុបរិសុទ្ធ និងល្បាយ
- **សារធាតុបរិសុទ្ធ (Pure Substance)៖** ផ្សំដោយធាតុតែមួយប្រភេទ មានចំណុចពុះ និងរលាយ **ថេរពិតប្រាកដ** (ឧ. ទឹកបិត $100^\\circ\\text{C}$, អុកស៊ីសែន, មាសសុទ្ធ)។
- **ល្បាយស្មើសាច់ (Homogeneous)៖** មើលមិនឃើញព្រំដែនបែងចែក (ឧ. ទឹកអំបិល ខ្យល់ ទឹកស្ករ)។
- **ល្បាយមិនស្មើសាច់ (Heterogeneous)៖** មើលឃើញធាតុផ្សំផ្សេងគ្នាច្បាស់ ឬមានស្រទាប់ (ឧ. ទឹក+ខ្សាច់, ទឹក+ប្រេងឆា)។

## ៣. វិធីញែកល្បាយទាំង ៥ (Physical Separation)
1. **ការសំរាំង (Decantation)៖** ទុកឱ្យកករធ្ងន់រងបាត ឬញែកទឹក-ប្រេងតាមដង់ស៊ីតេ។
2. **ការច្រោះ (Filtration)៖** ញែកអង្គធាតុរឹង **មិនរលាយ** ពីអង្គធាតុរាវដោយក្រដាសច្រោះ (ទុកកាកលើក្រដាស ទឹកច្រោះហូរចុះក្រោម)។
3. **ការរំហួត (Evaporation)៖** ដុតកម្ដៅហួតទឹកអស់ ដើម្បីប្រមូលយក **អង្គធាតុរឹងរលាយ** (ឧ. ធ្វើអំបិលពីទឹកសមុទ្រ)។
4. **ការបំណិត (Distillation)៖** ញែក **អង្គធាតុរាវលាយគ្នា** ដែលមាន **ចំណុចពុះខុសគ្នា** ហើយរក្សាទុកអង្គធាតុរាវទាំងពីរបាន (ឧ. អាល់កុល $78^\\circ\\text{C}$ និងទឹក $100^\\circ\\text{C}$)។
5. **ការទាញដោយដែកឆក់ (Magnetic Separation)៖** ញែកកំទេចដែកចេញពីខ្សាច់ ឬស្ពាន់ធ័រ។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ទឹកលាយជាមួយប្រេងឆា ជាល្បាយប្រភេទណា? **ចម្លើយ៖** **ល្បាយមិនស្មើសាច់** ព្រោះប្រេងអណ្តែតលើទឹកច្បាស់។
2. **(មធ្យម):** តើវិធីច្រោះអាចញែកអំបិលចេញពីទឹកអំបិលបានទេ? **ចម្លើយ៖** **មិនបានទេ** ព្រោះអំបិលរលាយជាភាគល្អិតតូចពេក ហូរកាត់រន្ធក្រដាសច្រោះអស់។
3. **(កម្រិតខ្ពស់):** ល្បាយអាល់កុល ($78^\\circ\\text{C}$) + ទឹក ($100^\\circ\\text{C}$) ត្រូវដាក់ក្នុងឧបករណ៍បំណិត តើសារធាតុណាហួត និងកកជាដំណក់មុនគេ? **ចម្លើយ៖** **អាល់កុល** ព្រោះវាមានចំណុចពុះទាបជាងទឹក។

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- គិតថាទឹកផ្លែឈើ ឬទឹកសមុទ្រជាសារធាតុបរិសុទ្ធ (ខុស៖ ជាល្បាយ!)។`,
    body_en: `## Pure Substances & Mixture Separation
Pure substances have fixed boiling/melting points. Mixtures separate via decantation (density), filtration (insoluble solids), evaporation (solute recovery), distillation (miscible boiling points), or magnetism.`,
  },
  {
    id: "les-g7-chem-06",
    grade: 7,
    sort_order: 6,
    title_km: "ចំណុចពុះ-រលាយ និងនិមិត្តសញ្ញាធាតុគីមីគ្រឹះ",
    title_en: "Boiling/Melting Curves & Foundational Element Symbols",
    summary_km: "ក្រាបដុតកម្ដៅទឹក សីតុណ្ហភាពថេរពេលប្តូរភាពរូប និងនិមិត្តសញ្ញាធាតុ-ម៉ូលេគុលគ្រឹះ (H, O, N, C, Fe, H₂O, CO₂)",
    summary_en: "Heating curve plateaus, characteristic melting/boiling points for identification, and foundational chemical symbols/formulas",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g7-chem-06" },
    body_km: `## ១. គោលបំណងសិក្សា
- អានក្រាបដុតកម្ដៅ និងពន្យល់មូលហេតុដែលសីតុណ្ហភាព **ថេរ** ពេលកំពុងរលាយ ($0^\\circ\\text{C}$) ឬពុះ ($100^\\circ\\text{C}$)។
- ស្គាល់និមិត្តសញ្ញាធាតុគីមីគ្រឹះ ៨ តួ និងរូបមន្តម៉ូលេគុលសំខាន់ៗសម្រាប់ត្រៀមថ្នាក់ទី ៨។

## ២. ក្រាបដុតកម្ដៅសារធាតុបរិសុទ្ធ
- ពេលដុតកម្ដៅទឹកកកពី $-10^\\circ\\text{C}$ ដល់ $0^\\circ\\text{C}$ សីតុណ្ហភាពកើនឡើង។
- **នៅ $0^\\circ\\text{C}$ (ដំណាក់រលាយ) និង $100^\\circ\\text{C}$ (ដំណាក់ពុះ)៖** សីតុណ្ហភាព **នៅថេរ** (បន្ទាត់ផ្តេកលើក្រាប) ព្រោះកម្ដៅត្រូវបានប្រើដើម្បីបំបែកចំណងរវាងភាគល្អិត មិនមែនបង្កើនសីតុណ្ហភាពទេ។

## ៣. និមិត្តសញ្ញាធាតុគីមីគ្រឹះ និងរូបមន្តសាមញ្ញ
- **អ៊ីដ្រូសែន** ($H$), **អុកស៊ីសែន** ($O$), **អាសូត** ($N$), **កាបូន** ($C$)
- **សូដ្យូម** ($Na$), **ក្លរ** ($Cl$), **ដែក** ($Fe$), **ទង់ដែង** ($Cu$)
- ម៉ូលេគុលធ្លាប់ជួប៖ ទឹក ($H_2O$), ឧស្ម័នអុកស៊ីសែន ($O_2$), ឧស្ម័នកាបូនិក ($CO_2$), អំបិលសម្ល ($NaCl$)។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** និមិត្តសញ្ញាគីមីនៃ អុកស៊ីសែន, កាបូន និង ដែក គឺអ្វី? **ចម្លើយ៖** **$O$, $C$, $Fe$**។
2. **(មធ្យម):** អង្គធាតុរាវថ្លាមួយពុះនៅសីតុណ្ហភាពមិនថេរពី $101^\\circ\\text{C}$ ដល់ $104^\\circ\\text{C}$។ តើវាជាទឹកបរិសុទ្ធឬ? **ចម្លើយ៖** **ទេ** ព្រោះសារធាតុបរិសុទ្ធមានចំណុចពុះថេរ (នេះគឺជាល្បាយ ឧ. ទឹកអំបិល)។
3. **(កម្រិតខ្ពស់):** តាមរូបមន្ត $H_2O$ និង $CO_2$ តើម៉ូលេគុលនីមួយៗផ្សំពីអាតូមអ្វីខ្លះ ចំនួនប៉ុន្មាន? **ចម្លើយ៖** $H_2O$ មាន $2$ អាតូម $H$ និង $1$ អាតូម $O$ (សរុប 3 អាតូម); $CO_2$ មាន $1$ អាតូម $C$ និង $2$ អាតូម $O$។

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- សរសេរនិមិត្តសញ្ញាមាន ២ អក្សរជាអក្សរធំទាំងពីរ (ឧ. សរសេរ $FE$ ឬ $NA$ ជំនួសឱ្យ **$Fe$**, **$Na$**)។`,
    body_en: `## Heating Curves & Chemical Symbols
During melting or boiling of a pure substance, temperature plateaus while energy breaks intermolecular attractions. Covers foundational symbols (H, O, N, C, Na, Cl, Fe, Cu) and molecules (H2O, CO2, NaCl).`,
  },

  // ============================================================================
  // GRADE 7 — BIOLOGY (ជីវវិទ្យា) — MoEYS Deep Pedagogical Edition
  // ============================================================================
  {
    id: "les-g7-bio-01",
    grade: 7,
    sort_order: 1,
    title_km: "រចនាសម្ព័ន្ធកោសិការុក្ខជាតិ និងកោសិកាសត្វ",
    title_en: "Plant & Animal Cell Architecture",
    summary_km: "កោសិកាជាឯកតាមូលដ្ឋាន ភ្នាសកោសិកា ស៊ីតូប្លាស ណ្វៃយ៉ូ មីតូកុងឌ្រី ក្លរ៉ូប្លាស និងភ្នាសរឹង",
    summary_en: "Cell theory, shared eukaryotic organelles, and plant-exclusive cell wall, chloroplasts, and central vacuole",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-01" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ពន្យល់ **ទ្រឹស្តីកោសិកា** និងមុខងារសរីរាង្គកោសិកាទាំង ៧ សំខាន់ៗ។
- បែងចែកលក្ខណៈ **រួម** និង **ខុសគ្នា** រវាងកោសិការុក្ខជាតិ និងកោសិកាសត្វ។

## ២. ទ្រឹស្តីកោសិកា និងសរីរាង្គរួម (Shared Organelles)
**កោសិកា (Cell)** គឺជាឯកតាគ្រឹះនៃរចនាសម្ព័ន្ធ និងមុខងាររបស់គ្រប់ភាវៈរស់។ ទាំងរុក្ខជាតិ និងសត្វមាន៖
1. **ភ្នាសកោសិកា (Cell Membrane)៖** ភ្នាសស្ដើងត្រួតពិនិត្យសារធាតុចេញ-ចូល (ជ្រើសរើសតាមតម្រូវការ)។
2. **ស៊ីតូប្លាស (Cytoplasm)៖** សារធាតុរាវអន្ធិលជាកន្លែងប្រព្រឹត្តទៅនៃប្រតិកម្មជីវគីមី។
3. **ណ្វៃយ៉ូ (Nucleus)៖** «ខួរក្បាល» បញ្ជាសកម្មភាពកោសិកា និងផ្ទុកសារធាតុតំណពូជ **DNA**។
4. **មីតូកុងឌ្រី (Mitochondria)៖** «រោងចក្រថាមពល» ដុតស្ករគ្លុយកូសនឹង $O_2$ ផលិតថាមពល **ATP**។

## ៣. សរីរាង្គពិសេសមានតែក្នុងកោសិការុក្ខជាតិ
- **ភ្នាសរឹងកោសិកា (Cell Wall)៖** ធ្វើពីសែលុយឡូស ការពារ និងរក្សារាងជ្រុងរឹងមាំ។
- **ក្លរ៉ូប្លាស (Chloroplasts)៖** ផ្ទុកក្លរ៉ូភីលពណ៌បៃតង ចាប់ពន្លឺធ្វើរស្មីសំយោគ។
- **វ៉ាគុយអូលធំកណ្ដាល (Large Vacuole)៖** ស្តុកទឹក និងអំបិលរ៉ែ ធ្វើឱ្យដើមរុក្ខជាតិរឹងតឹង។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** សរីរាង្គណាបញ្ជាការលូតលាស់ និងផ្ទុកព័ត៌មានតំណពូជ DNA? **ណ្វៃយ៉ូ (Nucleus)**។
2. **(មធ្យម):** ក្រោមមីក្រូទស្សន៍ ឃើញកោសិកាមានជ្រុងបួន និងចំណុចពណ៌បៃតងតូចៗ។ តើជាកោសិកាអ្វី? **កោសិការុក្ខជាតិ** (ជ្រុងមកពី **ភ្នាសរឹង Cell Wall**; បៃតងមកពី **ក្លរ៉ូប្លាស**)។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីកោសិកាឬសខ្ទឹមបារាំង (នៅក្រោមដីគ្មានពន្លឺ) មានភ្នាសរឹង តែ **គ្មានក្លរ៉ូប្លាស**? **ព្រោះឬសស្ថិតនៅក្នុងដីងងឹតមិនអាចធ្វើរស្មីសំយោគបានទេ តែវានៅត្រូវការមីតូកុងឌ្រីដកដង្ហើម!**

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំ **ភ្នាសកោសិកា (Cell Membrane — មានទាំងសត្វទាំងរុក្ខជាតិ)** ជាមួយ **ភ្នាសរឹង (Cell Wall — មានតែរុក្ខជាតិ/ផ្សិត/បាក់តេរី)**។
- គិតថារុក្ខជាតិមិនមានមីតូកុងឌ្រីទេ (ខុស៖ រុក្ខជាតិមានទាំងក្លរ៉ូប្លាស និងមីតូកុងឌ្រី!)។`,
    body_en: `## Plant & Animal Cell Architecture
Both plant and animal cells share cell membranes, cytoplasm, nuclei, and mitochondria. Plant cells additionally possess cellulose cell walls, chloroplasts, and a large central vacuole.`,
  },
  {
    id: "les-g7-bio-02",
    grade: 7,
    sort_order: 2,
    title_km: "ចំណាត់ថ្នាក់ភាវៈរស់ទាំង ៥ អាណាចក្រ",
    title_en: "Classification of Living Things (5 Kingdoms)",
    summary_km: "អាណាចក្រម៉ូណេរ៉ា ប្រូទីស្តា ផ្សិត រុក្ខជាតិ និងសត្វ ព្រមទាំងលក្ខណៈស្វ័យជីព-បរជីព",
    summary_en: "Whittaker 5-kingdom taxonomy: Prokaryote Monera vs Eukaryotes Protista, Fungi, Plantae, and Animalia",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-02" },
    body_km: `## ១. គោលបំណងសិក្សា
- បែងចែកអាណាចក្រទាំង ៥ តាម **រចនាសម្ព័ន្ធកោសិកា (Prokaryote/Eukaryote)** និង **របៀបចិញ្ចឹមជីវិត (ស្វ័យជីព/បរជីព)**។

## ២. អាណាចក្រភាវៈរស់ទាំង ៥ (Whittaker 5 Kingdoms)
1. **ម៉ូណេរ៉ា (Monera)៖** ឯកកោសិកា **គ្មានភ្នាសណ្វៃយ៉ូច្បាស់លាស់ (Prokaryote)** — ឧ. បាក់តេរី ($E. coli$, Lactobacillus ធ្វើទឹកដោះគោជូរ)។
2. **ប្រូទីស្តា (Protista)៖** ភាគច្រើនឯកកោសិកា **មានណ្វៃយ៉ូពិត (Eukaryote)** — ឧ. អាមីប, ប៉ារ៉ាមេស៊ី, សារ៉ាយទឹកសាប។
3. **ផ្សិត (Fungi)៖** **មិនធ្វើរស្មីសំយោគទេ (គ្មានក្លរ៉ូភីល!)** ជាបរជីពស្រូបអាហារពីសាកសពពុកផុយ — ឧ. ផ្សិតចំបើង, មេដំបែ (Yeast), ផ្សិតដុះលើនំប៉័ង។
4. **រុក្ខជាតិ (Plantae)៖** ពហុកោសិកា **ស្វ័យជីព** ផលិតអាហារខ្លួនឯងតាមរស្មីសំយោគ (ក្លរ៉ូប្លាស)។
5. **សត្វ (Animalia)៖** ពហុកោសិកា **បរជីព** ស៊ីភាវៈរស់ផ្សេង គ្មានភ្នាសរឹង ផ្លាស់ទីសកម្ម។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** បាក់តេរីស្ថិតក្នុងអាណាចក្រណា? **ម៉ូណេរ៉ា (Monera)**។
2. **(មធ្យម):** ហេតុអ្វី **ផ្សិតចំបើង** មិនដាក់ក្នុងអាណាចក្ររុក្ខជាតិ? **ព្រោះផ្សិតគ្មានក្លរ៉ូភីល មិនអាចធ្វើរស្មីសំយោគបានទេ ត្រូវរំលាយស្រូបសារធាតុសរីរាង្គពីចំបើងពុក។**
3. **(កម្រិតខ្ពស់):** ភាវៈរស់ X ជាឯកកោសិកាមានណ្វៃយ៉ូច្បាស់លាស់ និងផ្លាស់ទីដោយរោមញ័រក្នុងទឹកស្រះ (ប៉ារ៉ាមេស៊ី)។ តើ X ខុសពីបាក់តេរីយ៉ាងណា? **X ស្ថិតក្នុង Protista ព្រោះមានភ្នាសណ្វៃយ៉ូពិត (Eukaryote) ចំណែកបាក់តេរីជា Monera គ្មានភ្នាសណ្វៃយ៉ូ (Prokaryote)។**

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ច្រឡំថា "ផ្សិតជារុក្ខជាតិ" ព្រោះវាដុះពីដី និងមិនផ្លាស់ទី (ខុសដាច់ខាត៖ ផ្សិតមិនធ្វើរស្មីសំយោគទេ!)។
- គិតថាគ្រប់បាក់តេរីសុទ្ធតែបង្កជំងឺ (ខុស៖ បាក់តេរីមានប្រយោជន៍ជួយរំលាយសាកសព ផលិតទឹកដោះគោជូរ និងភ្ជាប់អាសូតដី)។`,
    body_en: `## The 5 Kingdoms
Covers Monera (prokaryotic bacteria), Protista (unicellular eukaryotes), Fungi (absorptive heterotrophs without chlorophyll), Plantae (autotrophs), and Animalia (motile heterotrophs).`,
  },
  {
    id: "les-g7-bio-03",
    grade: 7,
    sort_order: 3,
    title_km: "សរីរាង្គរុក្ខជាតិ ៖ ឫស ដើម និងស្លឹក",
    title_en: "Plant Anatomy: Roots, Stems & Leaves",
    summary_km: "រោមបឺតនៃឫស បំពង់ស៊ីឡែម-ផ្លូអែមក្នុងដើម និងរន្ធស្តូម៉ាតប្តូរឧស្ម័ននៅស្លឹក",
    summary_en: "Root hairs, bidirectional xylem vs phloem vascular bundles, and leaf stomatal gas exchange",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-03" },
    body_km: `## ១. គោលបំណងសិក្សា
- ពណ៌នាមុខងាររបស់ **ឫស**, **ដើម** និង **ស្លឹក** ព្រមទាំងភាពខុសគ្នារវាងសរសៃ **ស៊ីឡែម** និង **ផ្លូអែម**។

## ២. រចនាសម្ព័ន្ធ និងមុខងារ
1. **ឫស (Roots)៖**
   - មាន **រោមបឺត (Root Hairs)** បង្កើនផ្ទៃស្រូបទឹក និងអំបិលរ៉ែពីដី។
   - ចងភ្ជាប់ដើមឈើនឹងដី និងស្តុកអាហារ (ឧ. ដំឡូងមី ការ៉ុត = ឫសកែវ; ស្រូវ ពោត = ឫសស្ញែ)។
2. **ដើម (Stems)៖** ផ្ទុកបណ្ដុំសរសៃនាំ ២ ប្រភេទ៖
   - **ស៊ីឡែម (Xylem)៖** ដឹកនាំ **ទឹក និងអំបិលរ៉ែ** ទិសតែមួយពី **ឫស $\\rightarrow$ ស្លឹក**។
   - **ផ្លូអែម (Phloem)៖** ដឹកនាំ **ស្ករ/អាហារ** ពី **ស្លឹក $\\rightarrow$ គ្រប់ផ្នែករុក្ខជាតិ** (ឫស ផ្លែ ត្រួយ)។
3. **ស្លឹក (Leaves)៖** ធ្វើរស្មីសំយោគ និងបើក-បិទរន្ធ **ស្តូម៉ាត (Stomata)** ភាគច្រើននៅផ្ទៃក្រោមស្លឹក ដើម្បីស្រូប $CO_2$ បញ្ចេញ $O_2$ និងចំហាយទឹក។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** បំពង់ណាដឹកនាំទឹកពីឫសឡើងទៅស្លឹក? **ស៊ីឡែម (Xylem)**។
2. **(មធ្យម):** ដាក់ទងផ្កាកូលាបពណ៌សចូលកែវទឹកថ្នាំពណ៌ក្រហម ២ ម៉ោង ឃើញស្រទាប់ផ្កាឡើងសរសៃក្រហម។ សរសៃនោះគឺជា? **ស៊ីឡែម (Xylem)** ព្រោះវាស្រូបទឹកថ្នាំឡើងលើ។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីបើសំបកដើមឈើហូបផ្លែត្រូវក្រៀម/របករង្វង់ជុំវិញដើម ដើមឈើអាចងាប់យឺតៗទោះឫសនៅជក់ទឹកបានមួយរយៈ? **ព្រោះបំពង់ផ្លូអែមស្ថិតនៅជាប់សំបកខាងក្រៅត្រូវកាត់ផ្ដាច់ ធ្វើឱ្យស្ករពីស្លឹកចុះទៅចិញ្ចឹមឫសលែងបាន!**

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ច្រឡំទិសដៅ ស៊ីឡែម (ទឹក៖ ឡើងលើតែម្យ៉ាង) និង ផ្លូអែម (ស្ករ៖ ឡើង-ចុះ)។`,
    body_en: `## Plant Organs
Root hairs absorb water & minerals; xylem carries water upward; phloem transports sugars bidirectionally; stomata regulate gas exchange and transpiration.`,
  },
  {
    id: "les-g7-bio-04",
    grade: 7,
    sort_order: 4,
    title_km: "រស្មីសំយោគ និងការដកដង្ហើមរបស់រុក្ខជាតិ",
    title_en: "Plant Photosynthesis & Cellular Respiration",
    summary_km: "សមីការរស្មីសំយោគ កត្តាចាំបាច់ទាំង ៤ និងភាពខុសគ្នាពីការដកដង្ហើមទាំងថ្ងៃ-យប់",
    summary_en: "Balanced photosynthesis equation, 4 required inputs, and contrasting respiration occurring 24 hours a day",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-04" },
    body_km: `## ១. គោលបំណងសិក្សា
- សរសេរ និងពន្យល់ **សមីការរស្មីសំយោគ** ព្រមទាំងធាតុចូល-ផលិតផល។
- ប្រៀបធៀប **រស្មីសំយោគ (ថ្ងៃ)** និង **ដង្ហើមកោសិកា (ថ្ងៃ+យប់)**។

## ២. សមីការរស្មីសំយោគ (Photosynthesis)
$$6\\text{ CO}_2 + 6\\text{ H}_2\\text{O} \\xrightarrow{\\text{ពន្លឺ + ក្លរ៉ូភីល}} \\text{C}_6\\text{H}_{12}\\text{O}_6 \\text{ (គ្លុយកូស)} + 6\\text{ O}_2$$
- **វត្ថុធាតុដើម៖** ឧស្ម័នកាបូនិក ($CO_2$ តាមស្តូម៉ាត) + ទឹក ($H_2O$ តាមឫស) + **ពន្លឺ** + **ក្លរ៉ូភីល** (ក្នុងក្លរ៉ូប្លាស)។
- **ផលិតផល៖** ស្ករគ្លុយកូស (ស្តុកទុកជា **អាមីដុង Starch**) + ឧស្ម័នអុកស៊ីសែន ($O_2$)។

## ៣. ការដកដង្ហើមរបស់រុក្ខជាតិ (Respiration)
រុក្ខជាតិ **ដកដង្ហើមគ្រប់ពេល (២៤ ម៉ោង)** ទាំងថ្ងៃ និងយប់ ដោយស្រូប $O_2$ ដុតគ្លុយកូសបញ្ចេញថាមពល + $CO_2$។
(ពេលថ្ងៃ រស្មីសំយោគលឿនជាងដង្ហើមឆ្ងាយ $\\rightarrow$ រុក្ខជាតិបញ្ចេញ $O_2$ ច្រើនលើសលប់។ ពេលយប់ គ្មានពន្លឺ $\\rightarrow$ រុក្ខជាតិស្រូប $O_2$ បញ្ចេញ $CO_2$។)

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** រុក្ខជាតិផលិតឧស្ម័នអ្វីក្នុងរស្មីសំយោគ? **អុកស៊ីសែន ($O_2$)**។
2. **(មធ្យម):** តើទឹកជំនួសឱ្យរស្មីសំយោគចូលតាមផ្នែកណា ហើយ $CO_2$ ចូលតាមណា? **ទឹកចូលតាមរោមបឺតនៃឫស $\\rightarrow$ ស៊ីឡែម; $CO_2$ ចូលតាមរន្ធស្តូម៉ាតស្លឹក**។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីមិនគួរដាក់ផ្កា ឬរុក្ខជាតិពណ៌បៃតងច្រើនពេកក្នុងបន្ទប់គេងបិទជិតនៅពេលយប់? **ព្រោះពេលយប់គ្មានពន្លឺ រុក្ខជាតិឈប់ធ្វើរស្មីសំយោគ ហើយបន្តដកដង្ហើមស្រូប $O_2$ និងបញ្ចេញ $CO_2$ ដូចមនុស្សដែរ។**

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- គិតថារុក្ខជាតិ "ដកដង្ហើមតែពេលយប់" ឬ "រុក្ខជាតិដកដង្ហើមស្រូប $CO_2$" (ខុស៖ ដង្ហើមសត្វនិងរុក្ខជាតិស្រូប **$O_2$** ២៤ម៉ោង/ថ្ងៃ; មានតែ **រស្មីសំយោគ** ប៉ុណ្ណោះដែលស្រូប $CO_2$!)។`,
    body_en: `## Photosynthesis & Respiration
Photosynthesis (in sunlight): 6 CO2 + 6 H2O -> C6H12O6 + 6 O2 inside chloroplasts. Cellular respiration runs 24/7 in mitochondria using O2 to release ATP and CO2.`,
  },
  {
    id: "les-g7-bio-05",
    grade: 7,
    sort_order: 5,
    title_km: "ប្រព័ន្ធអេកូឡូស៊ី និងខ្សែច្រវាក់ចំណីអាហារ",
    title_en: "Ecosystems, Abiotic Factors & Food Chains",
    summary_km: "កត្តាជីវិត-អជីវិត អ្នកផលិត អ្នកប្រើប្រាស់ អ្នករំលាយ និងលំហូរថាមពលពីព្រះអាទិត្យ",
    summary_en: "Biotic vs abiotic factors, producers, consumer trophic levels, decomposers, and directional energy flow",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-05" },
    body_km: `## ១. គោលបំណងសិក្សា
- បែងចែក **កត្តាជីវិត (Biotic)** និង **កត្តាអជីវិត (Abiotic)** ក្នុងប្រព័ន្ធអេកូឡូស៊ី។
- សង់ **ខ្សែច្រវាក់ចំណីអាហារ** ពីអ្នកផលិតដល់អ្នករំលាយ និងយល់ទិសសញ្ញាព្រួញ។

## ២. សមាសធាតុប្រព័ន្ធអេកូឡូស៊ី
- **កត្តាជីវិត (Biotic)៖** ភាវៈរស់ទាំងអស់ (រុក្ខជាតិ សត្វ ផ្សិត បាក់តេរី)។
- **កត្តាអជីវិត (Abiotic)៖** ពន្លឺ ទឹក សីតុណ្ហភាព ខ្យល់ ដី រ៉ែ។

## ៣. តំណលំដាប់ខ្សែច្រវាក់ចំណីអាហារ (Trophic Chain)
$$\\text{ព្រះអាទិត្យ} \\xrightarrow{\\text{ថាមពល}} \\text{អ្នកផលិត (ស្រូវ)} \\rightarrow \\text{អ្នកប្រើទី១ (កណ្តុរ)} \\rightarrow \\text{អ្នកប្រើទី២ (ពស់)} \\rightarrow \\text{អ្នកប្រើទី៣ (ស្ទាំង)}$$
(សញ្ញាព្រួញ $A \\rightarrow B$ មានន័យថា **ថាមពលហូរពី A ទៅ B** ឬ B ស៊ី A។)
- **អ្នកផលិត (Producers)៖** រុក្ខជាតិបៃតង និងសារ៉ាយ (ប្រភពថាមពលគ្រឹះ)។
- **អ្នករំលាយ (Decomposers)៖** បាក់តេរី និងផ្សិត បំប្លែងសាកសពទៅជាអំបិលខនិជត្រឡប់ឱ្យរុក្ខជាតិប្រើវិញ។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កត្តាអជីវិត ៣ យ៉ាងក្នុងវាលស្រែគឺអ្វីខ្លះ? **ទឹក, ពន្លឺថ្ងៃ, ដី (និងខ្យល់/សីតុណ្ហភាព)**។
2. **(មធ្យម):** ក្នុងខ្សែច្រវាក់៖ **សារ៉ាយ → កូនត្រី → ត្រីប្រា → ក្រពើ** តើត្រីប្រាជាអ្នកប្រើប្រាស់កម្រិតទីប៉ុន្មាន? **អ្នកប្រើប្រាស់ទី ២ (Secondary Consumer)** (សារ៉ាយ=ផលិត, កូនត្រី=ទី១)។
3. **(កម្រិតខ្ពស់):** បើគេបាញ់ថ្នាំសម្លាប់បាក់តេរី និងផ្សិតក្នុងដីទាំងអស់ តើព្រៃឈើនឹងមានបញ្ហាអ្វី? **សាកសពស្លឹកឈើនិងសត្វមិនរលួយ កកស្ទះគំនរសំរាមសរីរាង្គ ហើយដីនឹងអស់ជីជាតិខនិជធ្វើឱ្យរុក្ខជាតិងាប់!**

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- គូសព្រួញបញ្ច្រាស (ឧ. គូស ស្ទាំង $\\rightarrow$ ពស់ ជំនួសឱ្យ ពស់ $\\rightarrow$ ស្ទាំង)។ ព្រួញត្រូវតែចង្អុលទៅទិស **ថាមពលហូរចូលមាត់អ្នកស៊ី**!`,
    body_en: `## Ecosystems & Food Chains
Combines biotic organisms and abiotic environment. Energy flows from sunlight to producers, through primary/secondary/tertiary consumers, while decomposers recycle nutrients back to soil.`,
  },
  {
    id: "les-g7-bio-06",
    grade: 7,
    sort_order: 6,
    title_km: "រុក្ខជាតិមានផ្កា គ្មានផ្កា និងការបន្តពូជរុក្ខជាតិ",
    title_en: "Flowering vs. Non-Flowering Plants & Reproduction",
    summary_km: "ប្រៀបធៀបរុក្ខជាតិមានផ្កា-គ្មានផ្កា រចនាសម្ព័ន្ធកេសរឈ្មោល-ញី ដំណើរលម្អង និងដំណុះគ្រាប់",
    summary_en: "Angiosperms vs mosses/ferns/conifers, stamen & pistil roles, pollination, fertilization, and seed germination",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-06" },
    body_km: `## ១. គោលបំណងសិក្សា
- ញែក **រុក្ខជាតិមានផ្កា** និង **រុក្ខជាតិគ្មានផ្កា** (ស្ព័រ / កោណ)។
- កំណត់ផ្នែកបន្តពូជផ្កា និងដំណាក់កាលពី **ដំណើរលម្អង $\\rightarrow$ ការបង្កកំណើត $\\rightarrow$ ផ្លែ និងគ្រាប់**។

## ២. ចំណាត់ថ្នាក់ និងកាយវិភាគផ្កា
- **រុក្ខជាតិគ្មានផ្កា៖** បន្តពូជដោយ **ស្ព័រ** (ស្លែ បបូរ/បណ្ណង្គជាតិ) ឬ **កោណគ្រាប់ស្រាត** (ដើមស្រល់)។
- **រុក្ខជាតិមានផ្កា (ស្វ័យគ្រាប់បិទ)៖**
  1. **ត្របកផ្កា (Petals)៖** មានពណ៌ឆើតឆាយ និងក្លិនទាក់ទាញសត្វល្អិតជួយផ្ទេរលម្អង។
  2. **កេសរឈ្មោល (Stamen = ទង + ប្លោកលម្អង)៖** ផលិត **គ្រាប់លម្អង (Pollen)**។
  3. **កេសរញី (Pistil = ស្ទីកម៉ាត + ក + អូវែ)៖** **អូវែ (Ovary)** ក្លាយជា **ផ្លែ**, ចំណែក **អូវុល (Ovule)** ក្លាយជា **គ្រាប់** ក្រោយបង្កកំណើត!

## ៣. ដំណុះគ្រាប់ (Seed Germination)
គ្រាប់ពូជដុះពន្លកបាន ត្រូវការកត្តា ៣៖ **សំណើម (ទឹក) + អុកស៊ីសែន ($O_2$) + សីតុណ្ហភាពសមស្រប** (មិនទាន់ត្រូវការពន្លឺថ្ងៃទេ រហូតដល់ដុះស្លឹកខ្ចី!)។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** បបូរ (Fern) និងស្លែ (Moss) បន្តពូជដោយអ្វី? **ស្ព័រ (Spores)** នៅក្រោមស្លឹក ឬចុងដើម។
2. **(មធ្យម):** ក្រោយផ្កាស្វាយទទួលការបង្កកំណើត តើ **អូវែ** និង **អូវុល** វិវត្តទៅជាអ្វី? **អូវែ $\\rightarrow$ សាច់ផ្លែស្វាយ; អូវុល $\\rightarrow$ គ្រាប់ស្វាយ**។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីគ្រាប់សណ្ដែកបណ្ដុះក្នុងប្រអប់ងងឹត (តែមានសំឡីសើមនិងខ្យល់) នៅតែដុះពន្លកបាន? **ព្រោះដំណុះដំបូងប្រើថាមពលពីអាហារស្តុកក្នុងកូទីឡេដុងរបស់គ្រាប់ ដោយមិនទាន់ត្រូវការពន្លឺរស្មីសំយោគទេ!**

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ច្រឡំ **ដំណើរលម្អង (Pollination — ផ្ទេរលម្អងមកលើស្ទីកម៉ាត)** ជាមួយ **ការបង្កកំណើត (Fertilization — កោសិកាឈ្មោលផ្សំជាមួយអូវុលក្នុងអូវែ)**។`,
    body_en: `## Plant Reproduction
Compares spore-bearing mosses/ferns and seed-bearing flowering plants. Pollination delivers pollen from stamen to pistil; after fertilization, ovary becomes fruit and ovule becomes seed.`,
  },
  {
    id: "les-g7-bio-07",
    grade: 7,
    sort_order: 7,
    title_km: "ជីវចម្រុះកម្ពុជា បឹងទន្លេសាប ព្រៃកោងកាង និងការអភិរក្ស",
    title_en: "Cambodian Biodiversity, Tonle Sap & Conservation",
    summary_km: "ប្រព័ន្ធអេកូឡូស៊ីបឹងទន្លេសាប ព្រៃលិចទឹក ព្រៃកោងកាងកំពត-កោះកុង និងសត្វកម្រអភិរក្ស",
    summary_en: "Biodiversity in Cambodia's Tonle Sap flooded forests, coastal mangroves, and sustainable conservation strategies",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-07" },
    body_km: `## ១. គោលបំណងសិក្សា
- ស្គាល់តម្លៃអេកូឡូស៊ីនៃ **បឹងទន្លេសាប**, **ព្រៃកោងកាង (Mangroves)** និង **តំបន់ភ្នំក្រវាញ**។
- វិភាគផលប៉ះពាល់ពីការបាត់បង់ទីជម្រក និងវិធានការអភិរក្សប្រកបដោយចីរភាព។

## ២. ប្រព័ន្ធអេកូឡូស៊ីសំខាន់ៗនៅកម្ពុជា
1. **បឹងទន្លេសាប និងព្រៃលិចទឹក៖** បឹងទឹកសាបធំជាងគេនៅអាស៊ីអាគ្នេយ៍។ រដូវវស្សាទឹកជំនន់បំពេញព្រៃលិចទឹក ក្លាយជា **ជម្រកពងកូន និងចំណី** នៃត្រីរាប់រយប្រភេទ (ត្រីគល់រាំង ត្រីរាជ) និងបក្សីទឹក (ព្រែកទាល់)។
2. **ព្រៃកោងកាងឆ្នេរសមុទ្រ (កោះកុង កំពត កែប)៖** ឫសកោងកាងក្រាស់ការពារឆ្នេរពីរលកព្យុះ បន្សុទ្ធទឹក និងជាជម្រកកូនក្ដាម កូនបង្គា។
3. **សត្វរងគ្រោះកម្រជាតិ៖** ផ្សោតអ៊ីរ៉ាវ៉ាឌីទន្លេមេគង្គ, គោព្រៃ (សត្វនិមិត្តសញ្ញាជាតិ), ត្រយងយក្ស (សត្វស្លាបនិមិត្តសញ្ញាជាតិ)។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** សត្វនិមិត្តសញ្ញាជាតិនៃព្រះរាជាណាចក្រកម្ពុជា (ថនិកសត្វ និងបក្សី) គឺ? **គោព្រៃ (Kouprey)** និង **ត្រយងយក្ស (Giant Ibis)**។
2. **(មធ្យម):** ហេតុអ្វីការកាប់ឆ្ការ **ព្រៃលិចទឹកជុំវិញបឹងទន្លេសាប** បណ្តាលឱ្យទិន្នផលត្រីធ្លាក់ចុះធ្ងន់ធ្ងរ? **ព្រោះព្រៃលិចទឹកជាកន្លែងពងកូន លាក់ខ្លួនពីសត្វស៊ីសាច់ និងផ្តល់សារ៉ាយ-សត្វល្អិតជាចំណីត្រី។**
3. **(កម្រិតខ្ពស់):** ក្នុងខេត្តកោះកុង បើឈូសឆាយព្រៃកោងកាងធ្វើស្រះបង្គាទ្រង់ទ្រាយធំគ្មានផែនការ តើប៉ះពាល់អ្វីខ្លះ? **បាត់បង់របាំងការពារបាក់ដីឆ្នេរ-ព្យុះ, ថយចុះធនធានក្ដាម-ត្រីឆ្នេរធម្មជាតិ, និងបាត់បង់ការស្រូបទុកកាបូន $CO_2$ ដ៏ច្រើន (Blue Carbon)!**

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- គិតថា «អភិរក្ស» មានន័យថាហាមនេសាទទាំងស្រុង (ខុស៖ អភិរក្សប្រកបដោយចីរភាពគឺការប្រើប្រាស់ដោយឈ្លាសវៃ ហាមប្រើឧបករណ៍ឆក់-មងក្រឡាញឹក និងរក្សាតំបន់អភិរក្សពូជត្រី)។`,
    body_en: `## Cambodian Biodiversity & Conservation
Highlights the ecological role of Tonle Sap's flooded forests for fish spawning, coastal mangroves for erosion protection and nurseries, endangered national species (Kouprey, Giant Ibis, Irrawaddy dolphin), and sustainable conservation.`,
  },

  // ============================================================================
  // ============================================================================
  // GRADE 7 — EARTH SCIENCE (ផែនដីវិទ្យា) — MoEYS Deep Pedagogical Edition
  // ============================================================================
  {
    id: "les-g7-earth-01",
    grade: 7,
    sort_order: 1,
    title_km: "រចនាសម្ព័ន្ធស្រទាប់ខាងក្នុងរបស់ផែនដី",
    title_en: "Earth's Geosphere Layered Structure",
    summary_km: "សំបកផែនដី អាវផែនដី ស្នូលក្រៅរាវបង្កើតម៉ាញេទិច និងស្នូលក្នុងរឹង",
    summary_en: "Crust (continental vs oceanic), mantle convection, liquid outer core magnetism, and solid inner core under immense pressure",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-01" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- រៀបរាប់លំដាប់ ភាពរូប សមាសភាព និងតួនាទីនៃ **ស្រទាប់ទាំង ៤ របស់ផែនដី**។
- ពន្យល់មូលហេតុដែល **ស្នូលក្នុងជាដែករឹង** ទោះសីតុណ្ហភាពខ្ពស់ជាង $5{,}000^\\circ\\text{C}$។

## ២. ស្រទាប់ភូគព្ភផែនដីពីក្រៅទៅក្នុង
1. **សំបកផែនដី (Crust — 5 ដល់ 70 km)៖** ស្រទាប់រឹងស្ដើងបំផុត (សំបកទ្វីបក្រាស់តែស្រាលប្រភេទក្រានីត; សំបកមហាសមុទ្រស្ដើងតែធ្ងន់ប្រភេទបាសាល់)។
2. **អាវផែនដី (Mantle — ដល់ 2,900 km)៖** ស្រទាប់ក្រាស់ និងមានមាឌធំជាងគេ (~84% នៃមាឌផែនដី) មានចរន្ត **របនកម្ដៅម៉ាក់ម៉ា (Convection)** រុញផ្លាកទ្វីបឱ្យរំកិល។
3. **ស្នូលក្រៅ (Outer Core — 2,900 ដល់ 5,150 km)៖** **ដែក-នីកែលរាវ** — ចរន្តវិលបង្កើត **ដែនម៉ាញេទិចផែនដី** ការពារផែនដីពីខ្យល់ព្រះអាទិត្យ។
4. **ស្នូលក្នុង (Inner Core — ដល់ 6,371 km)៖** **ដែក-នីកែលរឹង** ក្តៅបំផុត ($\\approx 5{,}500^\\circ\\text{C}$) តែសម្ពាធដ៏មហាសាលសង្កត់ឱ្យនៅរឹងជានិច្ច!

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ស្រទាប់ណាស្តើងជាងគេ ដែលមនុស្ស សត្វ និងដើមឈើរស់នៅលើ? **សំបកផែនដី (Crust)**។
2. **(មធ្យម):** តើស្រទាប់ណាបង្កើតដែនម៉ាញេទិចសម្រាប់ត្រីវិស័យ និងការពារបរិយាកាសផែនដី? **ស្នូលក្រៅរាវ (Liquid Outer Core)**។
3. **(កម្រិតខ្ពស់):** កាំផែនដីប្រហែល $6{,}400\\text{ km}$ តែអណ្តូងខួងជ្រៅបំផុតរបស់មនុស្សជីកបានត្រឹម $12.2\\text{ km}$។ តើវាសម្រេចបានប្រហែលប៉ុន្មានភាគរយនៃកាំផែនដី? **$12.2 / 6400 \\times 100\\% \\approx 0.19\\%$** (មិនទាន់ដល់អាវផែនដីផង — អ្នកវិទ្យាសាស្ត្រដឹងពីស្រទាប់ក្នុងតាម **រលករញ្ជួយដី Seismic Waves**!)។

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- គិតថាស្នូលក្នុងជារាវដោយសារក្ដៅខ្លាំង (ខុស៖ **ស្នូលក្រៅរាវ, ស្នូលក្នុងរឹង** ដោយសារសម្ពាធខ្ពស់លើសចំណុចរលាយ)។`,
    body_en: `## Earth's Geosphere Layers
Crust (thin solid), Mantle (~84% volume with convection currents), Outer Core (liquid iron generating geomagnetic field), Inner Core (solid iron due to extreme pressure).`,
  },
  {
    id: "les-g7-earth-02",
    grade: 7,
    sort_order: 2,
    title_km: "វដ្តថ្ម ប្រភេទថ្មទាំង ៣ និងផូស៊ីល",
    title_en: "The Rock Cycle, Three Rock Types & Fossils",
    summary_km: "ថ្មម៉ាក់ម៉ា ថ្មកម្ទេចកំណ (ផ្ទុកផូស៊ីល) ថ្មប្រែក្លាយ និងការបំប្លែងវិលជុំវិញវដ្តថ្ម",
    summary_en: "Igneous, fossil-bearing sedimentary, and metamorphic rocks alongside cooling, erosion, compaction, and heat/pressure transformations",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-02" },
    body_km: `## ១. គោលបំណងសិក្សា
- បែងចែកប្រភេទថ្មទាំង ៣ តាម **ដំណើរកកើត** និងឧទាហរណ៍ជាក់ស្តែងក្នុងប្រទេសកម្ពុជា។
- ដានផ្លូវ **វដ្តថ្ម (Rock Cycle)** ដែលថ្មមួយបំប្លែងជាប្រភេទថ្មផ្សេងទៀតបាន។

## ២. ប្រភេទថ្មទាំង ៣ និងដំណើរកកើត
1. **ថ្មម៉ាក់ម៉ា / ថ្មភ្នំភ្លើង (Igneous Rocks)៖** ម៉ាក់ម៉ា ឬកម្អែលភ្នំភ្លើង **ត្រជាក់ និងកករឹង**។
   - កកយឺតក្នុងដី (គ្រាប់ក្រាមធំ)៖ **ថ្មក្រានីត (Granite)**។
   - កកលឿនលើដី (គ្រាប់ល្អិត/ប្រហោង)៖ **ថ្មបាសាល់ (Basalt — ដីក្រហមជីជាតិនៅរតនគិរី កំពង់ចាម មានដើមកំណើតពីបាសាល់!)**។
2. **ថ្មកម្ទេចកំណ (Sedimentary Rocks)៖** សំណឹក (Weathering) + ការហូរនាំ + ស្រទាប់កកកុញនិងសង្កត់រឹង (Compaction/Cementation) — ឧ. **ថ្មភក់ (Sandstone ប្រើសាងសង់ប្រាសាទអង្គរវត្ត), ថ្មកំបោរ (Limestone នៅកំពត)**។ *ជាប្រភេទថ្មតែមួយគត់ដែលងាយរក្សា **ផូស៊ីល (Fossils)**!*
3. **ថ្មប្រែក្លាយ (Metamorphic Rocks)៖** ថ្មដើមត្រូវ **កម្ដៅខ្លាំង + សម្ពាធខ្លាំង** ក្នុងដី (ដោយ **មិនរលាយទាំងស្រុងទេ!**) — ឧ. ថ្មកំបោរ $\\rightarrow$ **ថ្មម៉ាប (Marble)**, ថ្មក្រានីត $\\rightarrow$ **ថ្មគ្នែស (Gneiss)**។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ប្រាសាទអង្គរវត្តសាងសង់ពីថ្មប្រភេទណា? **ថ្មភក់ (Sandstone) និងថ្មបាយក្រៀម** (ក្រុម **ថ្មកម្ទេចកំណ** ពីភ្នំគូលែន)។
2. **(មធ្យម):** ហេតុអ្វីអ្នកវិទ្យាសាស្ត្ររកឃើញ **ផូស៊ីល** សត្វបុរាណតែក្នុងថ្មកម្ទេចកំណ មិនសូវឃើញក្នុងថ្មម៉ាក់ម៉ា? **ព្រោះកម្ដៅរលាយរបស់ម៉ាក់ម៉ាដុតបំផ្លាញឆ្អឹងនិងស្លឹកឈើអស់ ចំណែកថ្មកម្ទេចកំណកប់ជាស្រទាប់ត្រជាក់!**
3. **(កម្រិតខ្ពស់):** ថ្មក្រានីតត្រូវទឹកភ្លៀងបំបែកជាខ្សាច់ ហូរទៅមាត់សមុទ្រ កប់រឹងជាថ្មភក់ រួចត្រូវសម្ពាធនិងកម្ដៅក្រោមដីបំប្លែងជាថ្មក្វាតស៊ីត។ សរសេរលំដាប់ប្រភេទថ្មទាំង ៣៖ **ម៉ាក់ម៉ា $\\rightarrow$ កម្ទេចកំណ $\\rightarrow$ ប្រែក្លាយ**។

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- គិតថាថ្មប្រែក្លាយរលាយជាទឹកម៉ាក់ម៉ាសិន (ខុស៖ បើរលាយទាំងស្រុង ពេលកកមកវិញនឹងក្លាយជា **ថ្មម៉ាក់ម៉ា**, មិនមែនថ្មប្រែក្លាយទេ!)។`,
    body_en: `## Rock Cycle & 3 Rock Types
Igneous (cooled magma/lava: granite, basalt), Sedimentary (layered compacted sediments, sole fossil host: sandstone, limestone), Metamorphic (heat & pressure without complete melting: marble).`,
  },
  {
    id: "les-g7-earth-03",
    grade: 7,
    sort_order: 3,
    title_km: "វដ្តទឹក និងប្រភពទឹកលើផែនដី",
    title_en: "Hydrological Water Cycle & Global Reservoirs",
    summary_km: "ដំណាក់កាលហួត រំហួតស្លឹក កំណញើស ទឹកភ្លៀង លំហូរ និងសមាមាត្រទឹកប្រៃ 97% ទឹកសាប 3%",
    summary_en: "Solar-driven hydrological cycle stages (evaporation, transpiration, condensation, precipitation, infiltration) and Earth's 97% saltwater vs 3% freshwater budget",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-03" },
    body_km: `## ១. គោលបំណងសិក្សា
- ពន្យល់មូលហេតុថាមពលនៃ **វដ្តទឹក** (ព្រះអាទិត្យ និងទំនាញផែនដី) និងដំណាក់កាលទាំង ៥។
- ប្រៀបធៀបសមាមាត្រ **ទឹកប្រៃ (97%)** និង **ទឹកសាប (3%)**។

## ២. ដំណាក់កាលវដ្តទឹក និងប្រភពទឹកសកល
1. **ការហួត និងរំហួតស្លឹក (Evaporation & Transpiration)៖** កម្ដៅព្រះអាទិត្យធ្វើឱ្យទឹកសមុទ្រ/ទន្លេ និងស្លឹកឈើបញ្ចេញចំហាយទឹក ($H_2O_{(g)}$ — ទឹកប្រៃហួតឡើងទៅជា **ទឹកសាបសុទ្ធ** បន្សល់អំបិលនៅសមុទ្រ!)។
2. **កំណកញើស (Condensation)៖** ចំហាយទឹកឡើងខ្ពស់ត្រជាក់ កកជាតំណក់ទឹកតូចៗបង្កើតជា **ពពក**។
3. **ទឹកភ្លៀង / ព្រិល (Precipitation)៖** តំណក់ទឹកធ្ងន់ធ្លាក់ចុះមកដីដោយ **កម្លាំងទំនាញផែនដី**។
4. **លំហូរលើដី និងការជ្រាប (Runoff & Infiltration)៖** ហូរចូលស្ទឹង ទន្លេ និងជ្រាបក្លាយជា **ទឹកក្រោមដី (Groundwater/Aquifer)**។
- *ចំណាំ៖* ទឹកផែនដីមាន **៩៧% ជាទឹកប្រៃមហាសមុទ្រ**, និង **៣% ជាទឹកសាប** (ក្នុងនោះជិត ២/៣ កកជាទឹកកកនៅប៉ូល — ទឹកសាបប្រើប្រាស់បានក្នុងទន្លេ-បឹង-ក្រោមដីមានតិចជាង $1\\%$!)។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កត្តាអ្វីផ្ដល់ថាមពលកម្ដៅជំរុញឱ្យទឹកសមុទ្រហួតឡើងលើមេឃ? **ព្រះអាទិត្យ** (ឯកម្លាំងទាញភ្លៀងចុះក្រោម = **ទំនាញផែនដី**)។
2. **(មធ្យម):** ហេតុអ្វីទឹកសមុទ្រប្រៃ ប៉ុន្តែទឹកភ្លៀងដែលហួតពីសមុទ្រមានរសជាតិ **សាប**? **ព្រោះពេលហួត មានតែម៉ូលេគុលទឹកសុទ្ធទេដែលក្លាយជាចំហាយ ចំណែកអំបិលរឹងនៅសល់ក្នុងសមុទ្រ (ដូចការបំណិតធម្មជាតិ!)។**
3. **(កម្រិតខ្ពស់):** ផែនដីមានទឹកសរុបប្រហែល $1{,}400\\text{ លាន }\\text{km}^3$ ដោយ $3\\%$ ជាទឹកសាប ($\\approx 42\\text{ លាន }\\text{km}^3$)។ ប្រសិនបើ $69\\%$ នៃទឹកសាបកកជាទឹកកកប៉ូល តើមានទឹកសាបរាវប្រហែលប៉ុន្មាន? **$31\\% \\times 42\\text{ លាន} \\approx 13\\text{ លាន }\\text{km}^3$** (ក្រោម $1\\%$ នៃទឹកសកល — ហេតុនេះត្រូវប្រើប្រាស់ទឹកដោយសន្សំសំចៃ!)។

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- គិតថាពពកជា "ឧស្ម័នចំហាយទឹក" (ខុស៖ ចំហាយទឹកមើលមិនឃើញទេ; ពពកគឺជា **តំណក់ទឹករាវ និងក្រាមទឹកកកតូចល្អិត** ដែលកើតពីកំណញើស!)។`,
    body_en: `## Water Cycle & Global Reservoirs
Sun powers evaporation & transpiration (desalinating ocean water naturally), condensation forms clouds, and gravity pulls precipitation & runoff. 97% of water is salty; <1% is accessible liquid freshwater.`,
  },
  {
    id: "les-g7-earth-04",
    grade: 7,
    sort_order: 4,
    title_km: "ស្រទាប់បរិយាកាស សម្ពាធខ្យល់ និងអាកាសធាតុ",
    title_en: "Atmosphere Layers, Air Pressure & Weather",
    summary_km: "ស្រទាប់បរិយាកាសទាំង ៤ (Troposphere, Stratosphere/Ozone) ចលនាខ្យល់ និងឧបករណ៍វាស់អាកាសធាតុ",
    summary_en: "Troposphere weather, ozone-shielding stratosphere, high-to-low pressure wind generation, and weather instruments",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-04" },
    body_km: `## ១. គោលបំណងសិក្សា
- ស្គាល់ **ស្រទាប់បរិយាកាស** និងឧបករណ៍វាស់អាកាសធាតុ។
- ពន្យល់ការកកើត **ខ្យល់** ពីគម្លាតសម្ពាធ (សម្ពាធខ្ពស់ $\\rightarrow$ សម្ពាធទាប)។

## ២. ស្រទាប់បរិយាកាសសំខាន់ៗ (ពីក្រោមឡើងលើ)
1. **ត្រូប៉ូស្វ៊ែរ (Troposphere — 0 ដល់ 12 km)៖** ស្រទាប់ទាបបំផុត ជាកន្លែងកើត **ពពក ភ្លៀង ព្យុះ និងអាកាសធាតុទាំងអស់**។ សីតុណ្ហភាពថយចុះពេលឡើងខ្ពស់។
2. **ស្ត្រាតូស្វ៊ែរ (Stratosphere — 12 ដល់ 50 km)៖** ផ្ទុក **ស្រទាប់អូហ្សូន ($O_3$)** ស្រូបកាំរស្មី UV គ្រោះថ្នាក់ពីព្រះអាទិត្យ។
3. **មេសូស្វ៊ែរ (Mesosphere)៖** ដុតបំផ្លាញអាចម៍ផ្កាយ (ផ្កាយដុះកន្ទុយធ្លាក់)។
4. **ទែម៉ូស្វ៊ែរ (Thermosphere)៖** ក្តៅខ្លាំង និងជាទីតាំងផ្កាយរណប/ពន្លឺប៉ូល។

## ៣. សម្ពាធបរិយាកាស និងខ្យល់
- ខ្យល់ក្ដៅស្រាលហើរឡើងលើ $\\rightarrow$ បង្កើតតំបន់ **សម្ពាធទាប (Low Pressure, ពពក-ភ្លៀង)**។
- ខ្យល់ត្រជាក់ធ្ងន់ធ្លាក់ចុះក្រោម $\\rightarrow$ បង្កើតតំបន់ **សម្ពាធខ្ពស់ (High Pressure, មេឃស្រឡះ)**។
- **ខ្យល់បក់ជានិច្ចពីតំបន់សម្ពាធខ្ពស់ $\\rightarrow$ តំបន់សម្ពាធទាប**។ (បារ៉ូម៉ែត្រវាស់សម្ពាធ; អាណេម៉ូម៉ែត្រវាស់ល្បឿនខ្យល់)។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ស្រទាប់បរិយាកាសណាមានស្រទាប់អូហ្សូនការពារកាំរស្មី UV? **ស្ត្រាតូស្វ៊ែរ (Stratosphere)**។
2. **(មធ្យម):** ទីក្រុង A មានសម្ពាធ $1020\\text{ hPa}$ និងក្រុង B មានសម្ពាធ $995\\text{ hPa}$។ តើខ្យល់បក់ពីណាទៅណា? **បក់ពីក្រុង A (សម្ពាធខ្ពស់) ទៅក្រុង B (សម្ពាធទាប)**។
3. **(កម្រិតខ្ពស់):** នៅតំបន់ឆ្នេរសមុទ្រកំពង់សោមពេល **ថ្ងៃត្រង់** ដីឡើងក្ដៅលឿនជាងទឹកសមុទ្រ ៣ ដង។ តើខ្យល់សមុទ្របក់ទិសណា? **ដីក្ដៅ=សម្ពាធទាប, សមុទ្រត្រជាក់=សម្ពាធខ្ពស់ $\\implies$ ខ្យល់បក់ពីសមុទ្រចូលដីគោក (Sea Breeze)**!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ច្រឡំ **អាកាសធាតុ (Weather — រយៈពេលខ្លីប្រចាំថ្ងៃ)** ជាមួយ **ធាតុអាកាស/អាកាសធាតុតំបន់ (Climate — មធ្យមរយៈពេល ៣០+ ឆ្នាំ)**។`,
    body_en: `## Atmosphere, Air Pressure & Weather
Covers Troposphere (weather), Stratosphere (ozone UV shield), Mesosphere (meteors), and Thermosphere. Winds flow from high to low pressure; land/sea differential heating drives coastal breezes.`,
  },
  {
    id: "les-g7-earth-05",
    grade: 7,
    sort_order: 5,
    title_km: "ភពក្នុងប្រព័ន្ធព្រះអាទិត្យ",
    title_en: "Planetary Systems in the Solar Orbit",
    summary_km: "ព្រះអាទិត្យ ភពថ្មទាំង ៤ ភពឧស្ម័នយក្សទាំង ៤ ខ្សែក្រវាត់អាចម៍ផ្កាយ និងលក្ខណៈពិសេសភពនីមួយៗ",
    summary_en: "The Sun, inner rocky planets (Mercury, Venus, Earth, Mars), asteroid belt, outer gas/ice giants (Jupiter, Saturn, Uranus, Neptune)",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-05" },
    body_km: `## ១. គោលបំណងសិក្សា
- ចងចាំលំដាប់ **ភពទាំង ៨** ពីកៀកព្រះអាទិត្យទៅឆ្ងាយ និងចំណាត់ថ្នាក់ជា ២ ក្រុមធំៗ។
- ពន្យល់មូលហេតុដែល **ភពសុក្រក្ដៅជាងភពពុធ** ទោះនៅឆ្ងាយព្រះអាទិត្យជាង។

## ២. ភពទាំង ៨ ក្នុងប្រព័ន្ធព្រះអាទិត្យ
១. **ភពខាងក្នុង / ភពថ្ម (Terrestrial Planets — តូច រឹង ដង់ស៊ីតេខ្ពស់ គ្មានខ្សែក្រវាត់)៖**
   - **ពុធ (Mercury)៖** កៀកព្រះអាទិត្យជាងគេ (88 ថ្ងៃ/ឆ្នាំ), គ្មានបរិយាកាស (ថ្ងៃ $430^\\circ\\text{C}$, យប់ $-180^\\circ\\text{C}$)។
   - **សុក្រ (Venus)៖** **ក្ដៅជាងគេក្នុងប្រព័ន្ធព្រះអាទិត្យ ($\\approx 465^\\circ\\text{C}$)** ដោយសារបរិយាកាស $CO_2$ ក្រាស់បង្កឥទ្ធិពលផ្ទះកញ្ចក់ខ្លាំង និងវិលបញ្ច្រាសទិស!
   - **ផែនដី (Earth)៖** ភពតែមួយគត់មានទឹករាវលើផ្ទៃ និងជីវិត។
   - **អង្គារ (Mars)៖** «ភពក្រហម» (ច្រែះអុកស៊ីតដែក $Fe_2O_3$) មានភ្នំភ្លើង Olympus Mons ខ្ពស់ជាងគេ។
*(រវាងអង្គារ និងព្រហស្បតិ៍ មាន **ខ្សែក្រវាត់អាចម៍ផ្កាយ Asteroid Belt**)*
២. **ភពខាងក្រៅ / ភពឧស្ម័នយក្ស (Gas & Ice Giants — ធំ មានខ្សែក្រវាត់ និងព្រះច័ន្ទច្រើន)៖**
   - **ព្រហស្បតិ៍ (Jupiter)៖** **ធំជាងគេបង្អស់**, មានព្យុះក្រហមយក្ស (Great Red Spot)។
   - **សៅរ៍ (Saturn)៖** ល្បីដោយខ្សែក្រវាត់ទឹកកក-ថ្មធំច្បាស់ ហើយមានដង់ស៊ីតេទាបជាងទឹក ($0.69\\text{ g/cm}^3$)!
   - **អ៊ុយរ៉ានុស (Uranus)៖** ផ្អៀងអ័ក្ស $98^\\circ$ រមៀលដូចកង់, ពណ៌ខៀវខ្ចី (មេតាន)។
   - **ណិបទូន (Neptune)៖** ឆ្ងាយជាងគេ ($30\\text{ AU}$), ខ្យល់បក់លឿនបំផុត។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** រៀបឈ្មោះភពទី ៣, ៤ និង ៥ ពីព្រះអាទិត្យ៖ **ផែនដី (3), អង្គារ (4), ព្រហស្បតិ៍ (5)**។
2. **(មធ្យម):** ហេតុអ្វីភពសុក្រក្ដៅជាងភពពុធ ទោះនៅឆ្ងាយព្រះអាទិត្យជាងពុធជិត ២ ដង? **ព្រោះសុក្រមានបរិយាកាស $CO_2$ ក្រាស់ឃ្មឹករក្សាកម្ដៅផ្ទះកញ្ចក់មិនឱ្យភាយចេញ!**
3. **(កម្រិតខ្ពស់):** ភ្លុយតូ (Pluto) ត្រូវប្ដូរជា «ភពតឿ» (Dwarf Planet) ក្នុងឆ្នាំ ២០០៦ ព្រោះអ្វី? **ព្រោះវាមានទំហំតូច និងមិនបានបោសសម្អាតអាចម៍ផ្កាយក្នុងគន្លងជុំវិញខ្លួនដូចភពទាំង ៨ ទេ។**

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- គិតថាភពពុធក្ដៅជាងគេព្រោះកៀកព្រះអាទិត្យជាងគេ (ខុស៖ **ភពសុក្រ** ក្ដៅជាងគេ!)។`,
    body_en: `## Planets of the Solar System
Inner rocky planets (Mercury, Venus hottest via CO2 greenhouse, Earth, Mars) separated by the Asteroid Belt from outer giants (Jupiter largest, Saturn lowest density, tilted Uranus, Neptune farthest).`,
  },
  {
    id: "les-g7-earth-06",
    grade: 7,
    sort_order: 6,
    title_km: "ចលនាផែនដី ព្រះច័ន្ទ និងរដូវកាល",
    title_en: "Earth Rotation, Revolution, Moon Phases & Seasons",
    summary_km: "រង្វិលជុំវិញខ្លួន ២៤ ម៉ោង (ថ្ងៃ-យប់) រង្វិលជុំវិញព្រះអាទិត្យ ៣៦៥.២៥ ថ្ងៃ + អ័ក្សទ្រេត 23.5° (រដូវកាល) និងវដ្តព្រះច័ន្ទ",
    summary_en: "24h West-to-East rotation (day/night), 365.25d orbit on 23.5° tilted axis (seasons & leap year), and 29.5d lunar cycle",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-06" },
    body_km: `## ១. គោលបំណងសិក្សា
- បែងចែកលទ្ធផលនៃ **ចលនារង្វិលជុំវិញខ្លួនឯង (Rotation)** និង **រង្វិលជុំវិញព្រះអាទិត្យ (Revolution)**។
- ពន្យល់មូលហេតុពិតនៃ **រដូវកាលទាំង ៤** និង **វដ្តព្រះច័ន្ទ ២៩.៥ ថ្ងៃ**។

## ២. ចលនាទាំងពីរ និងរដូវកាល
1. **រង្វិលជុំវិញខ្លួនឯង (Rotation)៖** ពីលិច $\\rightarrow$ កើត ក្នុង **២៤ ម៉ោង** (ទើបយើងឃើញព្រះអាទិត្យរះពីទិសខាងកើត!) $\\implies$ បង្កើត **ថ្ងៃ និងយប់** និងល្វែងម៉ោង។
2. **រង្វិលជុំវិញព្រះអាទិត្យ (Revolution)៖** រយៈពេល **៣៦៥.២៥ ថ្ងៃ** (០.២៥ ថ្ងៃ × ៤ ឆ្នាំ = ១ ថ្ងៃបន្ថែម ២៩ កុម្ភៈ ក្នុង **ឆ្នាំបង្គ្រប់ Leap Year**)។
3. **ហេតុអ្វីកើតរដូវកាល?** ដោយសារ **អ័ក្សផែនដីទ្រេត $23.5^\\circ$** ខណៈផែនដីវិលជុំវិញព្រះអាទិត្យ (មិនមែនដោយសារជិត-ឆ្ងាយពីព្រះអាទិត្យទេ!)។ ពេលអឌ្ឍគោលខាងជើងផ្អៀងរកព្រះអាទិត្យ = រដូវក្ដៅខាងជើង ឯអឌ្ឍគោលខាងត្បូង = រដូវរងា!

## ៣. វដ្តព្រះច័ន្ទ (Lunar Cycle — ~២៩.៥ ថ្ងៃ)
ព្រះច័ន្ទគ្មានពន្លឺខ្លួនឯងទេ យើងឃើញតាមការចាំងផ្លាតពន្លឺព្រះអាទិត្យ៖ **ដាច់ខែ (New Moon) $\\rightarrow$ ខ្នើត $\\rightarrow$ ពេញបូណ៌មី (Full Moon — ១៥ កើត) $\\rightarrow$ រនោច**។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ចលនាណាបង្កើតថ្ងៃ និងយប់? **ផែនដីវិលជុំវិញអ័ក្សខ្លួនឯង (២៤ ម៉ោង)**។
2. **(មធ្យម):** នៅខែមិថុនា ប្រទេសបារាំង (អឌ្ឍគោលខាងជើង) ជារដូវក្ដៅ។ តើប្រទេសអូស្ត្រាលី (អឌ្ឍគោលខាងត្បូង) ជារដូវអ្វីនៅខែមិថុនាដូចគ្នា? **រដូវរងា (Winter)** ព្រោះអឌ្ឍគោលខាងត្បូងផ្អៀងចេញពីព្រះអាទិត្យ!
3. **(កម្រិតខ្ពស់):** ព្រះច័ន្ទវិលជុំវិញខ្លួនឯងក្នុងរយៈពេល **ស្មើគ្នាបេះបិទ** នឹងរយៈពេលវិលជុំវិញផែនដី (~២៧.៣-២៩.៥ ថ្ងៃ)។ លទ្ធផលគឺអ្វី? **មនុស្សលើផែនដីមើលឃើញតែផ្ទៃម្ខាងដដែលរបស់ព្រះច័ន្ទជានិច្ច!**

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- គិតថារដូវក្ដៅកើតឡើងពេលផែនដីនៅកៀកព្រះអាទិត្យជាងគេ (ខុសដាច់ខាត៖ ផែនដីនៅកៀកព្រះអាទិត្យបំផុតនៅខែមករា! រដូវកាលកើតពី **អ័ក្សទ្រេត $23.5^\\circ$**)។`,
    body_en: `## Earth Rotation, Revolution & Moon Phases
West-to-East 24h rotation causes day/night; 365.25d revolution + 23.5° axial tilt creates opposite Northern/Southern Hemisphere seasons; synchronous 29.5d lunar cycle.`,
  },

  // ============================================================================
  // GRADE 7 SCIENCE — MOEYS OFFICIAL CHAPTER COMPLETIONS (100% ORIGINAL)
  // ============================================================================

  {
    id: "les-g7-phys-10",
    grade: 7,
    sort_order: 10,
    title_km: "បរិមាណកម្ដៅ និងរូបមន្ត Q = mcΔt",
    title_en: "Quantity of Heat & Specific Heat Capacity (Q = mcΔt)",
    summary_km: "ខ្នាតស៊ូល (J) និងកាឡូរី (cal) កម្ដៅម៉ាសនៃទឹក-លោហៈ និងការគណនាបរិមាណកម្ដៅ",
    summary_en: "Joules and calories, specific heat capacity of water vs metals, and calculating thermal energy Q = mcΔt",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-10" },
    body_km: `## ១. បរិមាណកម្ដៅ (Quantity of Heat)
បរិមាណកម្ដៅ ($Q$) ដែលអង្គធាតុស្រូប ឬបញ្ចេញ អាស្រ័យលើម៉ាស ($m$) កម្ដៅម៉ាស ($c$) និងបម្រែបម្រួលសីតុណ្ហភាព ($\\Delta t$) ៖
$$Q = m \\cdot c \\cdot \\Delta t = m \\cdot c \\cdot (t_2 - t_1)$$
- ខ្នាត SI ៖ **ស៊ូល ($\\text{J}$)** ($1\\text{ cal} \\approx 4.184\\text{ J}$)។
- កម្ដៅម៉ាសទឹក ៖ $c_{\\text{ទឹក}} = 4184\\text{ J/(kg}\\cdot{}^\\circ\\text{C)}$ (ខ្ពស់ជាងលោហៈច្រើនដង ទើបទឹកក្ដៅយឺត និងត្រជាក់យឺត)។

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
ដាំទឹក $2\\text{ kg}$ ពី $25^\\circ\\text{C}$ ដល់ $100^\\circ\\text{C}$ ៖
$$Q = 2 \\times 4184 \\times (100 - 25) = 627\\,600\\text{ J} \\approx 627.6\\text{ kJ}$$

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — រូបវិទ្យា ជំពូក ១ ៖ 3. បរិមាណកម្ដៅ (ទំព័រ 14–22)។`,
    body_en: `## 1. Quantity of Heat
$$Q = m c \\Delta t$$
where $m$ is mass ($\\text{kg}$), $c$ is specific heat ($\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$), and $\\Delta t$ is temperature change. Water has a high specific heat ($4184\\text{ J/(kg}\\cdot{}^\\circ\\text{C)}$).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Physics Chapter 1, Lesson 3 (pp. 14–22).`,
  },

  {
    id: "les-g7-phys-11",
    grade: 7,
    sort_order: 11,
    title_km: "បន្ទុកអគ្គិសនី និងប្រភពចរន្តអគ្គិសនី",
    title_en: "Electric Charge, Static Electricity & Current Sources",
    summary_km: "បន្ទុកវិជ្ជមាន-អវិជ្ជមាន អន្តរកម្មរវាងបន្ទុក ថ្មពិល អាគុយ និងម៉ាស៊ីនភ្លើងឌីណាម៉ូ",
    summary_en: "Positive/negative charges, electrostatic attraction/repulsion, dry cells, storage batteries, and generators",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-11" },
    body_km: `## ១. បន្ទុកអគ្គិសនី (Electric Charge)
- មានបន្ទុក ២ ប្រភេទ ៖ **បន្ទុកវិជ្ជមាន ($+$)** និង **បន្ទុកអវិជ្ជមាន ($-$)**។
- បន្ទុកដូចគ្នា **រុញច្រានគ្នា**; បន្ទុកផ្ទុយគ្នា **ទាញរកគ្នា**។

## ២. ប្រភពចរន្តអគ្គិសនី (ScienceKH Original)
- **ថ្មពិល និងអាគុយ ៖** បម្លែងថាមពលគីមី $\\rightarrow$ ថាមពលអគ្គិសនី (ចរន្តជាប់ DC)។
- **ឌីណាម៉ូ / ម៉ាស៊ីនភ្លើង ៖** បម្លែងថាមពលមេកានិច $\\rightarrow$ ថាមពលអគ្គិសនី (ចរន្តឆ្លាស់ AC)។
- **បន្ទះសូឡា ៖** បម្លែងថាមពលពន្លឺព្រះអាទិត្យ $\\rightarrow$ ថាមពលអគ្គិសនី។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — រូបវិទ្យា ជំពូក ៣ ៖ 1 & 5. បន្ទុក និងប្រភពចរន្តអគ្គិសនី (ទំព័រ 38–43, 62–65)។`,
    body_en: `## 1. Electric Charge
Like charges repel; opposite charges attract.

## 2. Sources of Electric Current (ScienceKH Original)
Batteries convert chemical energy to DC electricity; generators convert mechanical energy to AC; solar cells convert sunlight to electricity.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Physics Chapter 3, Lessons 1 & 5 (pp. 38–43, 62–65).`,
  },

  {
    id: "les-g7-phys-12",
    grade: 7,
    sort_order: 12,
    title_km: "ការបញ្ជូនសម្ពាធក្នុងសន្ទនីយ និងរង្វាស់សម្ពាធរាវ",
    title_en: "Fluid Pressure Transmission (Pascal) & Liquid Pressure Measurement",
    summary_km: "ច្បាប់ប៉ាស្កាល់ ស្នប់អ៊ីដ្រូលិច សម្ពាធក្នុងអង្គធាតុរាវ $P = \\rho g h$ និងម៉ាណូម៉ែត្រ",
    summary_en: "Pascal's principle in hydraulic lifts, hydrostatic pressure P = ρgh, and U-tube manometers",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g7-phys-12" },
    body_km: `## ១. ច្បាប់ប៉ាស្កាល់ (Pascal's Law)
សម្ពាធដែលធ្វើលើសន្ទនីយបិទជិត ត្រូវបានបញ្ជូនស្មើគ្នាគ្រប់ទិសទី ៖
$$\\frac{F_1}{S_1} = \\frac{F_2}{S_2}$$
ប្រើក្នុង **ហ្វ្រាំងឡាន** និង **ដំរីលើករថយន្ត (Hydraulic Press)**។

## ២. សម្ពាធក្នុងអង្គធាតុរាវ (ScienceKH Original)
សម្ពាធរាវកើនឡើងតាមជម្រៅ $h$ និងម៉ាសមាឌ $\\rho$ ៖
$$P = \\rho \\cdot g \\cdot h$$
ឧ. ជញ្ជាំងទំនប់ទឹកខាងក្រោមត្រូវសាងសង់ឱ្យក្រាស់ជាងខាងលើ ព្រោះសម្ពាធទឹកនៅជម្រៅជ្រៅធំជាង។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — រូបវិទ្យា ជំពូក ៤ ៖ 2–3. ការបញ្ជូនសម្ពាធ និងរង្វាស់សម្ពាធរាវ (ទំព័រ 78–87)។`,
    body_en: `## 1. Pascal's Principle
Pressure applied to a confined fluid transmits undiminished: $\\frac{F_1}{S_1} = \\frac{F_2}{S_2}$.

## 2. Hydrostatic Pressure (ScienceKH Original)
Liquid pressure increases with depth: $P = \\rho g h$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Physics Chapter 4, Lessons 2–3 (pp. 78–87).`,
  },

  {
    id: "les-g7-bio-08",
    grade: 7,
    sort_order: 8,
    title_km: "រូបផ្គុំសារពាង្គកាយមនុស្ស (កោសិកា → ជាលិកា → សរីរាង្គ)",
    title_en: "Human Body Organization: Cells, Tissues, Organs & Systems",
    summary_km: "លំដាប់រៀបចំពីកោសិកា ជាលិកាទាំង ៤ ប្រភេទ សរីរាង្គ និងប្រព័ន្ធសរីរាង្គក្នុងខ្លួនមនុស្ស",
    summary_en: "Structural hierarchy from specialized cells to four tissue types, organs, and human organ systems",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-08" },
    body_km: `## ១. លំដាប់រៀបចំនៃសារពាង្គកាយមនុស្ស
$$\\text{កោសិកា} \\rightarrow \\text{ជាលិកា} \\rightarrow \\text{សរីរាង្គ} \\rightarrow \\text{ប្រព័ន្ធសរីរាង្គ} \\rightarrow \\text{សារពាង្គកាយ}$$

## ២. ជាលិកាទាំង ៤ ប្រភេទ (ScienceKH Original)
1. **ជាលិកាភ្នាស (Epithelial) ៖** គ្របដណ្តប់ស្បែក និងផ្ទៃក្នុងសរីរាង្គ។
2. **ជាលិកាភ្ជាប់ (Connective) ៖** ឆ្អឹង ឆ្អឹងខ្ចី ឈាម និងខ្លាញ់។
3. **ជាលិកាសាច់ដុំ (Muscle) ៖** បង្កើតចលនា។
4. **ជាលិកាប្រសាទ (Nervous) ៖** បញ្ជូនព័ត៌មានរំញោច។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ៣ ៖ 2. រូបផ្គុំសារពាង្គកាយមនុស្ស (ទំព័រ 194–199)។`,
    body_en: `## 1. Levels of Organization
Cells $\\rightarrow$ Tissues $\\rightarrow$ Organs $\\rightarrow$ Organ Systems $\\rightarrow$ Organism.

## 2. Four Animal Tissue Types (ScienceKH Original)
Epithelial (lining), Connective (bone, blood), Muscle (movement), and Nervous (signaling).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Biology Chapter 3, Lesson 2 (pp. 194–199).`,
  },

  {
    id: "les-g7-bio-09",
    grade: 7,
    sort_order: 9,
    title_km: "ប្រដាប់រំលាយអាហារ និងការរំលាយអាហារ",
    title_en: "Human Digestive System: Organs & Digestion Process",
    summary_km: "បំពង់អាហារ និងក្រពេញរំលាយអាហារ ការរំលាយមេកានិច-គីមីក្នុងមាត់ ក្រពះ និងពោះវៀនតូច",
    summary_en: "Digestive tract and accessory glands, mechanical vs chemical digestion from mouth to small intestine",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-09" },
    body_km: `## ១. ផ្នែកផ្សេងៗនៃប្រដាប់រំលាយអាហារ
- **បំពង់រំលាយអាហារ ៖** មាត់ $\\rightarrow$ បំពង់ក $\\rightarrow$ បំពង់អាហារ $\\rightarrow$ ក្រពះ $\\rightarrow$ ពោះវៀនតូច $\\rightarrow$ ពោះវៀនធំ $\\rightarrow$ រន្ធគូថ។
- **ក្រពេញរំលាយអាហារ ៖** ក្រពេញទឹកមាត់ ថ្លើម (ផលិតទឹកប្រមាត់) និងលំពែង។

## ២. ដំណើរការរំលាយអាហារ (ScienceKH Original)
- **ការរំលាយមេកានិច ៖** ធ្មេញទំពា និងក្រពះកិនកំទេចអាហារ។
- **ការរំលាយគីមី ៖** អង់ស៊ីមបំប្លែងម៉ូលេគុលធំឱ្យតូចដើម្បីស្រូបចូលឈាមនៅ **ពោះវៀនតូច**។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ៤ ៖ 1–3. ប្រដាប់រំលាយអាហារ (ទំព័រ 206–219)។`,
    body_en: `## 1. Digestive Tract & Glands
Mouth $\\rightarrow$ esophagus $\\rightarrow$ stomach $\\rightarrow$ small intestine $\\rightarrow$ large intestine, aided by salivary glands, liver, and pancreas.

## 2. Mechanical & Chemical Digestion (ScienceKH Original)
Teeth and stomach muscles break food physically; enzymes break macromolecules chemically for absorption in the small intestine.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Biology Chapter 4, Lessons 1–3 (pp. 206–219).`,
  },

  {
    id: "les-g7-bio-10",
    grade: 7,
    sort_order: 10,
    title_km: "ជំងឺ និងអនាម័យប្រដាប់រំលាយអាហារ",
    title_en: "Digestive System Diseases & Food Hygiene",
    summary_km: "ជំងឺរាក អាសន្នរោគ ដំបៅក្រពះ ព្រូនក្នុងពោះវៀន និងវិធីការពារអនាម័យចំណីអាហារ",
    summary_en: "Preventing diarrhea, cholera, stomach ulcers, and intestinal parasites through clean water and food hygiene",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-10" },
    body_km: `## ១. ជំងឺប្រដាប់រំលាយអាហារសំខាន់ៗ
- **រាក និងអាសន្នរោគ ៖** បង្កដោយបាក់តេរី ឬវីរុសក្នុងទឹក និងអាហារមិនស្អាត (គ្រោះថ្នាក់ដោយសារបាត់បង់ជាតិទឹក)។
- **ដំបៅក្រពះ ៖** បង្កដោយអាស៊ីតក្រពះលើស និងបាក់តេរី *H. pylori*។
- **ជំងឺព្រូន និងតេនញ៉ា ៖** ឆ្លងតាមសាច់ឆៅ បន្លែលាងមិនស្អាត ឬដើរជើងទទេ។

## ២. វិធីថែរក្សាអនាម័យ (ScienceKH Original)
- លាងដៃនឹងសាប៊ូមុនបរិភោគ និងក្រោយចូលបង្គន់។
- ផឹកទឹកដាំពុះ ឬទឹកស្អាត និងបរិភោគអាហារចម្អិនឆ្អិនល្អ។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ៤ ៖ 4. ជំងឺនិងអនាម័យប្រដាប់រំលាយអាហារ (ទំព័រ 220–224)។`,
    body_en: `## 1. Common Digestive Illnesses
Diarrhea/cholera (contaminated water/food), gastric ulcers, and intestinal worms.

## 2. Hygiene Habits (ScienceKH Original)
Wash hands with soap, drink boiled/clean water, and cook food thoroughly.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Biology Chapter 4, Lesson 4 (pp. 220–224).`,
  },

  {
    id: "les-g7-bio-11",
    grade: 7,
    sort_order: 11,
    title_km: "ថ្នាំ ថ្នាំជក់ និងគ្រឿងស្រវឹង",
    title_en: "Drugs, Tobacco & Alcohol: Health Impacts & Prevention",
    summary_km: "ផលប៉ះពាល់នៃថ្នាំញៀន ជាតិនីកូទីន-ជ័រស្អិតក្នុងបារី និងអាល់កុលលើខួរក្បាល សួត និងថ្លើម",
    summary_en: "Health risks of substance abuse, nicotine/tar in tobacco smoke, and alcohol damage to brain and liver",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g7-bio-11" },
    body_km: `## ១. ថ្នាំ និងគ្រឿងញៀន
- ត្រូវប្រើថ្នាំព្យាបាលជំងឺតាម **វេជ្ជបញ្ជាត្រឹមត្រូវ**។ គ្រឿងញៀនបំផ្លាញប្រព័ន្ធប្រសាទ និងអនាគតយុវជន។

## ២. គ្រោះថ្នាក់នៃថ្នាំជក់ និងគ្រឿងស្រវឹង (ScienceKH Original)
- **បារី ៖** ផ្ទុក **នីកូទីន** (បង្កការញៀន), **ជ័រស្អិត Tar** (បង្កមហារីកសួត) និង **CO** (កាត់បន្ថយអុកស៊ីសែនក្នុងឈាម)។
- **គ្រឿងស្រវឹង (អាល់កុល) ៖** បំផ្លាញកោសិកា **ថ្លើម** (ក្រិនថ្លើម), បន្ថយការគ្រប់គ្រងខួរក្បាល និងបង្កគ្រោះថ្នាក់ចរាចរណ៍។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — ជីវវិទ្យា ជំពូក ៥ ៖ 1–3. ថ្នាំ ថ្នាំជក់ និងគ្រឿងស្រវឹង (ទំព័រ 226–244)។`,
    body_en: `## 1. Safe Medicine Use vs Substance Abuse
Always follow medical prescriptions; illicit drugs damage the nervous system.

## 2. Tobacco & Alcohol Risks (ScienceKH Original)
- **Tobacco:** Nicotine (addiction), tar (lung cancer), and $\\text{CO}$ (reduced $\\text{O}_2$ transport).
- **Alcohol:** Damages liver cells (cirrhosis) and impairs brain coordination.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Biology Chapter 5, Lessons 1–3 (pp. 226–244).`,
  },

  {
    id: "les-g7-earth-07",
    grade: 7,
    sort_order: 7,
    title_km: "ព្រះអាទិត្យ អាចម៍ផ្កាយ ផ្កាយដុះកន្ទុយ និងផ្កាយព្រះគ្រោះ",
    title_en: "The Sun, Asteroids, Comets & Meteors",
    summary_km: "រចនាសម្ព័ន្ធព្រះអាទិត្យ ខ្សែក្រវាត់អាចម៍ផ្កាយ (Asteroids) ផ្កាយដុះកន្ទុយ (Comets) និងអាចម៍ផ្កាយធ្លាក់",
    summary_en: "Solar structure and nuclear fusion, asteroid belt between Mars and Jupiter, icy comets, and meteors/meteorites",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-07" },
    body_km: `## ១. ព្រះអាទិត្យ (The Sun)
- ព្រះអាទិត្យជាផ្កាយនៅកណ្តាលប្រព័ន្ធព្រះអាទិត្យ ផលិតពន្លឺ និងកម្ដៅពីប្រតិកម្ម **រលាយណ្វៃយ៉ូ (Nuclear Fusion)** បំប្លែងអ៊ីដ្រូសែន $\\rightarrow$ អេល្យូម។

## ២. អង្គតូចៗក្នុងប្រព័ន្ធព្រះអាទិត្យ (ScienceKH Original)
- **ផ្កាយព្រះគ្រោះ / អាចម៍ផ្កាយ (Asteroids) ៖** ដុំថ្មលោហៈវិលនៅចន្លោះភពអង្គារ និងភពព្រហស្បតិ៍។
- **ផ្កាយដុះកន្ទុយ (Comets) ៖** ដុំទឹកកក និងធូលី ដែលបង្កើតកន្ទុយភ្លឺពេលចូលជិតព្រះអាទិត្យ។
- **ផ្កាយធ្លាក់ (Meteors) ៖** បំណែកថ្មឆេះក្នុងបរិយាកាសផែនដី (បើធ្លាក់ដល់ដីហៅថា Meteorite)។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — ផែនដីវិទ្យា ជំពូក ១ ៖ 1, 2 & 5 (ទំព័រ 246–253, 262–266)។`,
    body_en: `## 1. The Sun
Our central star generates light and heat via hydrogen-to-helium nuclear fusion.

## 2. Small Solar System Bodies (ScienceKH Original)
Asteroids (rocky belt between Mars & Jupiter), Comets (icy bodies with glowing tails), and Meteors (burning in Earth's atmosphere).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Earth Science Chapter 1 (pp. 246–253, 262–266).`,
  },

  {
    id: "les-g7-earth-08",
    grade: 7,
    sort_order: 8,
    title_km: "រដូវ អាកាសធាតុ និងកសិកម្មនៅកម្ពុជា",
    title_en: "Cambodia's Monsoon Seasons, Climate & Agriculture",
    summary_km: "រដូវវស្សា (ខ្យល់មូសុងនិរតី) និងរដូវប្រាំង (ខ្យល់មូសុងឦសាន) និងឥទ្ធិពលលើការដាំដុះស្រូវនៅកម្ពុជា",
    summary_en: "Cambodia's wet (SW monsoon) and dry (NE monsoon) seasons and climate adaptation in rice agriculture",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-08" },
    body_km: `## ១. រដូវទាំង ២ នៅប្រទេសកម្ពុជា
កម្ពុជាស្ថិតក្នុងតំបន់ត្រូពិចមូសុង មាន ២ រដូវច្បាស់លាស់ ៖
- **រដូវវស្សា (ឧសភា – តុលា) ៖** ខ្យល់មូសុងនិរតីបក់ពីសមុទ្រនាំសំណើម និងភ្លៀងធ្លាក់ច្រើន។
- **រដូវប្រាំង (វិច្ឆិកា – មេសា) ៖** ខ្យល់មូសុងឦសានបក់ពីដីគោកនាំខ្យល់ត្រជាក់-ស្ងួត។

## ២. ឥទ្ធិពលលើកសិកម្មកម្ពុជា (ScienceKH Original)
- កសិករដាំ **ស្រូវវស្សា** តាមទឹកភ្លៀង និង **ស្រូវប្រាំង** តាមប្រព័ន្ធធារាសាស្ត្រ។
- គ្រោះរាំងស្ងួត ឬទឹកជំនន់ខុសរដូវអាចប៉ះពាល់ទិន្នផលដំណាំ ទើបត្រូវការប្រព័ន្ធប្រឡាយទឹក និងពូជធន់។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — ផែនដីវិទ្យា ជំពូក ២ ៖ 3–4. រដូវ និងកសិកម្មកម្ពុជា (ទំព័រ 276–284)។`,
    body_en: `## 1. Two Monsoon Seasons in Cambodia
Wet season (May–Oct, SW monsoon) and Dry season (Nov–Apr, NE monsoon).

## 2. Agricultural Impact (ScienceKH Original)
Rain-fed wet-season rice vs irrigated dry-season rice, and resilience against drought and floods.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Earth Science Chapter 2, Lessons 3–4 (pp. 276–284).`,
  },

  {
    id: "les-g7-earth-09",
    grade: 7,
    sort_order: 9,
    title_km: "ប្រព័ន្ធផ្លូវទឹកនៅកម្ពុជា (មេគង្គ និងទន្លេសាប)",
    title_en: "Cambodia's Waterway Systems: Mekong & Tonle Sap",
    summary_km: "ទន្លេមេគង្គ បាតុភូតទឹកហូរបញ្ច្រាសនៃទន្លេសាប និងតួនាទីបឹងទន្លេសាបក្នុងសេដ្ឋកិច្ច-អេកូឡូស៊ី",
    summary_en: "The Mekong River basin, unique seasonal flow reversal of the Tonle Sap River, and Cambodia's freshwater fisheries",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-09" },
    body_km: `## ១. ប្រព័ន្ធទន្លេមេគង្គ និងទន្លេចតុមុខ
- ទន្លេមេគង្គហូរកាត់ប្រទេសកម្ពុជាពីជើងទៅត្បូង ជួបនឹងទន្លេសាប និងទន្លេបាសាក់ត្រង់ **ចតុមុខ** (ភ្នំពេញ)។

## ២. បាតុភូតទឹកហូរបញ្ច្រាសនៃទន្លេសាប (ScienceKH Original)
- **រដូវវស្សា ៖** ទឹកទន្លេមេគង្គឡើងខ្ពស់ រុញទឹកឱ្យ **ហូរបញ្ច្រាសចូល** ទៅក្នុងបឹងទន្លេសាប ធ្វើឱ្យផ្ទៃបឹងរីកធំរហូតដល់ $15\\,000\\text{ km}^2$។
- **រដូវប្រាំង ៖** ទឹកហូរចេញពីបឹងទន្លេសាបត្រឡប់មកទន្លេមេគង្គវិញ រក្សាលំនឹងទឹក និងផ្តល់ត្រីទឹកសាបដ៏សម្បូរបែប។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — ផែនដីវិទ្យា ជំពូក ៣ ៖ 1. ប្រព័ន្ធផ្លូវទឹកនៅកម្ពុជា (ទំព័រ 286–293)។`,
    body_en: `## 1. Mekong & Chaktomuk Confluence
The Mekong meets the Tonle Sap and Bassac rivers at Chaktomuk in Phnom Penh.

## 2. Tonle Sap Seasonal Flow Reversal (ScienceKH Original)
In the wet season, high Mekong waters reverse up the Tonle Sap River, expanding the lake and creating one of the world's richest freshwater fisheries.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Earth Science Chapter 3, Lesson 1 (pp. 286–293).`,
  },

  {
    id: "les-g7-earth-10",
    grade: 7,
    sort_order: 10,
    title_km: "បញ្ហាបរិស្ថានចំពោះព្រៃលិចទឹក និងការអភិរក្ស",
    title_en: "Flooded Forest Conservation & Lake Ecosystem Protection",
    summary_km: "សារៈសំខាន់នៃព្រៃលិចទឹកជុំវិញបឹងទន្លេសាប ការបំផ្លិចបំផ្លាញ និងវិធានការអភិរក្សធនធានទឹក",
    summary_en: "Ecological role of Tonle Sap flooded forests as fish nurseries, deforestation/pollution threats, and conservation",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g7-earth-10" },
    body_km: `## ១. សារៈសំខាន់នៃព្រៃលិចទឹក (Flooded Forests)
- ព្រៃលិចទឹកជុំវិញបឹងទន្លេសាប គឺជា **កន្លែងពងកូន និងជម្រកត្រី** ដ៏សំខាន់ និងជួយទប់ស្កាត់រលក-ការហូរច្រោះច្រាំង។

## ២. ការគំរាមកំហែង និងការការពារ (ScienceKH Original)
- **ការគំរាមកំហែង ៖** ការកាប់រានព្រៃលិចទឹក ភ្លើងឆេះព្រៃ ការនេសាទខុសច្បាប់ និងសំណល់ប្លាស្ទិក-គីមី។
- **ដំណោះស្រាយ ៖** ដាំព្រៃលិចទឹកឡើងវិញ បង្កើតតំបន់អភិរក្សត្រីមេពូជ និងមិនបោះសំរាមចូលទន្លេ-បឹង។

> **ប្រភពយោង (Layer 1 Curriculum):** វិទ្យាសាស្ត្រ ថ្នាក់ទី ៧ (MoEYS 2020) — ផែនដីវិទ្យា ជំពូក ៣ ៖ 2. បញ្ហាបរិស្ថានចំពោះព្រៃលិចទឹក (ទំព័រ 294+)។`,
    body_en: `## 1. Role of Flooded Forests
Flooded forests around Tonle Sap serve as vital spawning and nursery habitats for fish and prevent shoreline erosion.

## 2. Threats & Conservation (ScienceKH Original)
Reforestation, protecting fish sanctuaries, and stopping plastic/chemical dumping safeguard Cambodia's lake ecosystems.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 7 Science (2020) — Earth Science Chapter 3, Lesson 2 (p. 294+).`,
  },
];
