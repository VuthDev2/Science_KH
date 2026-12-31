// ==============================================================================
// ScienceKH — Grade 11 ICT (Aligned to MoEYS Student's Book)
// Source Reference: https://sala.moeys.gov.kh/library/00002973
// All explanations, examples, and exercises are 100% original ScienceKH content.
// ==============================================================================

import { CuratedLesson, SUBJECT_METADATA } from "./types";

export const GRADE_11_ICT_MOEYS_LESSONS: CuratedLesson[] = [
  {
    id: "les-g11-ict-01",
    grade: 11,
    sort_order: 520,
    title_km: "ប្រព័ន្ធលេខគោលពីរ គោលដប់ប្រាំមួយ និងតក្កវិទ្យាឌីជីថល",
    title_en: "Number Systems (Binary/Hex) & Digital Logic Gates",
    summary_km: "ការបំប្លែងរវាងគោល ១០ (Decimal), គោល ២ (Binary), គោល ១៦ (Hexadecimal) និង Logic Gates (AND, OR, NOT)",
    summary_en: "Converting between Decimal, Binary, and Hexadecimal, plus fundamental Logic Gates (AND, OR, NOT)",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g11-ict-01" },
    body_km: `## ១. ប្រព័ន្ធលេខក្នុងកុំព្យូទ័រ (Number Systems)
- **Decimal (គោល ១០):** ប្រើតួលេខ 0–9 (ភាសាមនុស្ស)។
- **Binary (គោល ២):** ប្រើតួលេខ 0 និង 1 (ភាសាកុំព្យូទ័រ)។ ឧ. $13_{10} = 1101_2$ ព្រោះ $8 + 4 + 0 + 1 = 13$។
- **Hexadecimal (គោល ១៦):** ប្រើ 0–9 និង A–F ($A=10, B=11, C=12, D=13, E=14, F=15$)។ ១ ខ្ទង់ Hex ស្មើនឹង ៤ bits Binary។

## ២. តក្កវិទ្យាឌីជីថល (Basic Logic Gates)
- **AND Gate:** ផ្តល់លទ្ធផល 1 លុះត្រាតែធាតុចូលទាំងអស់ស្មើ 1 ($A \\cdot B$)។
- **OR Gate:** ផ្តល់លទ្ធផល 1 នៅពេលមានធាតុចូលយ៉ាងតិចមួយស្មើ 1 ($A + B$)។
- **NOT Gate (Inverter):** បញ្ច្រាសតម្លៃ ($0 \\to 1$, $1 \\to 0$)។`,
    body_en: `## Number Systems & Logic Gates
Covers Decimal, Binary, and Hexadecimal conversions alongside AND, OR, and NOT truth tables.`,
  },
  {
    id: "les-g11-ict-02",
    grade: 11,
    sort_order: 521,
    title_km: "ក្បួនដោះស្រាយ (Algorithms) និងគំនូសតាងលំហូរ (Flowcharts)",
    title_en: "Algorithmic Thinking & Flowchart Design",
    summary_km: "ការរចនាជំហានដោះស្រាយបញ្ហា Pseudocode និងនិមិត្តសញ្ញា Flowchart (Start/End, Process, Decision)",
    summary_en: "Structured problem solving, pseudocode loops/conditionals, and standard Flowchart symbols",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g11-ict-02" },
    body_km: `## ១. អ្វីទៅជា Algorithm?
Algorithm គឺជាលំដាប់ជំហានច្បាស់លាស់ និងមានដែនកំណត់ ដើម្បីដោះស្រាយបញ្ហាណាមួយពីធាតុចូល (Input) ទៅជាលទ្ធផល (Output)។

## ២. និមិត្តសញ្ញាស្តង់ដារ Flowchart
- **Oval (រាងពងក្រពើ):** ចាប់ផ្តើម (Start) និងបញ្ចប់ (Stop)
- **Parallelogram (ប្រលេឡូក្រាម):** បញ្ចូលទិន្នន័យ (Input) ឬបង្ហាញលទ្ធផល (Output)
- **Rectangle (ចតុកោណកែង):** ដំណើរការគណនា (Process)
- **Diamond (រាងពេជ្រ):** ការសម្រេចចិត្តលក្ខខណ្ឌ True/False (Decision)

## ៣. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- បង្កើតរង្វិលជុំគ្មានទីបញ្ចប់ (Infinite Loop) ដោយភ្លេចកែប្រែតម្លៃអថេរក្នុងលក្ខខណ្ឌ។`,
    body_en: `## Algorithms & Flowcharts
Teaches structured algorithmic steps, pseudocode branching, and standard ISO flowchart symbols.`,
  },
  {
    id: "les-g11-ict-03",
    grade: 11,
    sort_order: 522,
    title_km: "ការរចនាគេហទំព័រជាមួយ HTML5 និង CSS3",
    title_en: "Web Design Fundamentals with HTML5 & CSS3",
    summary_km: "រចនាសម្ព័ន្ធ HTML5 Semantic Tags (<header>, <main>, <section>) និងការតុបតែង CSS Box Model / Flexbox",
    summary_en: "Semantic HTML5 structure, hyperlinks, media tags, and CSS Box Model & Flexbox layout",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g11-ict-03" },
    body_km: `## ១. រចនាសម្ព័ន្ធ HTML5 Semantic
HTML បង្កើតរចនាសម្ព័ន្ធទំព័រវេប៖
- \`<header>\`, \`<nav>\`, \`<main>\`, \`<section>\`, \`<footer>\` ជួយឱ្យ Search Engine និង Screen Reader យល់អត្ថន័យទំព័រ។
- តំណភ្ជាប់៖ \`<a href="https://example.com">Link</a>\` | រូបភាព៖ \`<img src="logo.png" alt="Logo" />\`។

## ២. CSS Box Model & Flexbox
- **Box Model:** Content → **Padding** (គម្លាតខាងក្នុង) → **Border** (ស៊ុម) → **Margin** (គម្លាតខាងក្រៅ)។
- **Flexbox:** \`display: flex; justify-content: space-between; align-items: center;\` សម្រាប់រៀបចំ Layout ឱ្យស្អាតលើទូរស័ព្ទ និងកុំព្យូទ័រ។`,
    body_en: `## HTML5 & CSS3 Web Design
Covers semantic HTML5 tags, accessible attributes (alt), CSS Box Model spacing, and Flexbox alignment.`,
  },
  {
    id: "les-g11-ict-04",
    grade: 11,
    sort_order: 523,
    title_km: "ការវិភាគទិន្នន័យតារាងកម្រិតខ្ពស់ (Spreadsheets)",
    title_en: "Advanced Spreadsheets & Data Analysis",
    summary_km: "អនុគមន៍ IF, SUMIF, COUNTIF, VLOOKUP និងការជ្រើសរើសក្រាហ្វិកបង្ហាញទិន្នន័យ",
    summary_en: "Logical & lookup spreadsheet formulas (IF, SUMIF, COUNTIF, VLOOKUP) and data visualization",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g11-ict-04" },
    body_km: `## ១. អនុគមន៍វិភាគទិន្នន័យសំខាន់ៗ
- **=IF(B2>=50, "Pass", "Fail"):** ពិនិត្យលក្ខខណ្ឌពិន្ទុជាប់ ឬធ្លាក់។
- **=COUNTIF(C2:C50, "A"):** រាប់ចំនួនសិស្សទទួលបាននិទ្ទេស A។
- **=SUMIF(A2:A50, "Grade 11", D2:D50):** បូកសរុបតម្លៃតាមលក្ខខណ្ឌ។
- **=VLOOKUP(ID, TableRange, ColIndex, FALSE):** ស្វែងរកទិន្នន័យជាក់លាក់ (Exact Match) ក្នុងតារាងធំ។

## ២. ការជ្រើសរើសក្រាហ្វិក (Charts)
- **Bar/Column Chart:** ប្រៀបធៀបតម្លៃរវាងក្រុម។
- **Line Chart:** បង្ហាញនិន្នាការផ្លាស់ប្តូរតាមពេលវេលា។`,
    body_en: `## Advanced Spreadsheets
Focuses on conditional formulas (IF, COUNTIF, SUMIF), exact-match VLOOKUP, and chart selection.`,
  },
];
