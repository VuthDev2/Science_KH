// ==============================================================================
// ScienceKH — Grade 11 ICT Bespoke Quiz Decks (MoEYS Aligned)
// Reference Blueprint: https://sala.moeys.gov.kh/library/00002973
// All questions and explanations are 100% original ScienceKH content.
// ==============================================================================

import { mcq, rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import type { QuizQuestionItem } from "./types";

const RAW_G11_ICT_QUESTIONS: Record<string, QuizQuestionItem[]> = {
  "les-g11-ict-01": [
    mcq(
      "g11ict01-q1",
      1,
      "basic",
      "ប្រព័ន្ធគោលពីរ (Binary to Decimal)",
      "Binary to Decimal Conversion",
      "បំប្លែងលេខ Binary `1101₂` ទៅជាប្រព័ន្ធគោល ១០ (Decimal)៖",
      "Convert the binary number `1101₂` to Decimal:",
      ["13", "11", "14", "15"],
      ["13", "11", "14", "15"],
      "$1\\times 2^3 + 1\\times 2^2 + 0\\times 2^1 + 1\\times 2^0 = 8 + 4 + 0 + 1 = 13$។",
      "8 + 4 + 0 + 1 = 13.",
      "1101₂ = 8 + 4 + 1 = 13",
      "1101₂ = 8 + 4 + 1 = 13"
    ),
    mcq(
      "g11ict01-q2",
      2,
      "basic",
      "តួលេខ Hexadecimal",
      "Hexadecimal Symbols",
      "ក្នុងប្រព័ន្ធគោល ១៦ (Hexadecimal) តើអក្សរ `C` តំណាងឱ្យតម្លៃលេខគោល ១០ ប៉ុន្មាន?",
      "In Hexadecimal (base 16), what decimal value does the digit `C` represent?",
      ["12", "10", "11", "13"],
      ["12", "10", "11", "13"],
      "$A=10, B=11, C=12, D=13, E=14, F=15$។",
      "In Hexadecimal: A=10, B=11, C=12, D=13, E=14, F=15.",
      "A=10, B=11, C=12",
      "A=10, B=11, C=12"
    ),
    mcq(
      "g11ict01-q3",
      3,
      "medium",
      "AND Logic Gate",
      "AND Gate Truth Table",
      "បើធាតុចូលនៃ **AND Gate** គឺ $A = 1$ និង $B = 0$ តើលទ្ធផលចេញ (Output) ស្មើប៉ុន្មាន?",
      "If an **AND Gate** receives inputs $A = 1$ and $B = 0$, what is its output?",
      ["0", "1", "2", "Undefined"],
      ["0", "1", "2", "Undefined"],
      "AND Gate ផ្តល់លទ្ធផល $1$ លុះត្រាតែធាតុចូលទាំងពីរស្មើ $1$ ($1 \\cdot 0 = 0$)។",
      "An AND gate outputs 1 only when all inputs are 1 (1 AND 0 = 0).",
      "1 AND 0 = 0",
      "1 AND 0 = 0"
    ),
    mcq(
      "g11ict01-q4",
      4,
      "advanced",
      "OR + NOT Gate Combination",
      "Combined Logic Gate Output",
      "គណនាលទ្ធផលនៃកន្សោមតក្ក $\\text{NOT}(A \\text{ OR } B)$ នៅពេល $A = 0$ និង $B = 1$៖",
      "Evaluate $\\text{NOT}(A \\text{ OR } B)$ when $A = 0$ and $B = 1$:",
      ["0", "1", "2", "-1"],
      ["0", "1", "2", "-1"],
      "$0 \\text{ OR } 1 = 1$ បន្ទាប់មក $\\text{NOT}(1) = 0$។",
      "First, 0 OR 1 = 1. Then NOT(1) = 0.",
      "NOT(0 OR 1) = NOT(1) = 0",
      "NOT(0 OR 1) = NOT(1) = 0"
    ),
  ],

  "les-g11-ict-02": [
    mcq(
      "g11ict02-q1",
      1,
      "basic",
      "និមិត្តសញ្ញា Flowchart Input/Output",
      "Flowchart Input/Output Symbol",
      "ក្នុង Flowchart តើរាងណាដែលប្រើសម្រាប់បង្ហាញការបញ្ចូលទិន្នន័យ (Input) ឬបង្ហាញលទ្ធផល (Output)?",
      "Which Flowchart shape represents Input or Output operations?",
      [
        "Parallelogram (ប្រលេឡូក្រាម)",
        "Diamond (រាងពេជ្រ)",
        "Rectangle (ចតុកោណកែង)",
        "Circle (រង្វង់)",
      ],
      [
        "Parallelogram (ប្រលេឡូក្រាម)",
        "Diamond (រាងពេជ្រ)",
        "Rectangle (ចតុកោណកែង)",
        "Circle (រង្វង់)",
      ],
      "ប្រលេឡូក្រាម (Parallelogram) តំណាងឱ្យ Input / Output ចំណែក Rectangle តំណាងឱ្យ Process។",
      "Parallelogram denotes Input/Output; Rectangle denotes Processing.",
      "Input/Output = Parallelogram",
      "Input/Output = Parallelogram"
    ),
    mcq(
      "g11ict02-q2",
      2,
      "basic",
      "លក្ខណៈសម្បត្តិ Algorithm",
      "Properties of an Algorithm",
      "តើលក្ខណៈមួយណាដែលចាំបាច់សម្រាប់ Algorithm ត្រឹមត្រូវ?",
      "Which property is essential for a valid Algorithm?",
      [
        "មានជំហានច្បាស់លាស់ និងត្រូវបញ្ចប់ (Finiteness)",
        "ដំណើរការជារៀងរហូតដោយគ្មានទីបញ្ចប់",
        "ប្រើបានតែជាមួយភាសា HTML ប៉ុណ្ណោះ",
        "មិនត្រូវការលំដាប់ជំហានទេ",
      ],
      [
        "មានជំហានច្បាស់លាស់ និងត្រូវបញ្ចប់ (Finiteness)",
        "ដំណើរការជារៀងរហូតដោយគ្មានទីបញ្ចប់",
        "ប្រើបានតែជាមួយភាសា HTML ប៉ុណ្ណោះ",
        "មិនត្រូវការលំដាប់ជំហានទេ",
      ],
      "Algorithm ត្រូវតែច្បាស់លាស់ (Unambiguous) និងមានទីបញ្ចប់ (Finite steps)។",
      "Every valid algorithm must have clear steps and terminate in a finite number of steps.",
      "Clear steps + Finite termination",
      "Clear steps + Finite termination"
    ),
    mcq(
      "g11ict02-q3",
      3,
      "medium",
      "ការតាមដានលក្ខខណ្ឌ If-Else",
      "Conditional Branching Trace",
      "បើ `score = 72` ក្នុងលក្ខខណ្ឌ៖ `if score >= 80: print('A') else if score >= 50: print('Pass') else: print('Fail')` តើវាបោះពុម្ពអ្វី?",
      "If `score = 72`, what does `if score >= 80: 'A' else if score >= 50: 'Pass' else: 'Fail'` output?",
      ["Pass", "A", "Fail", "72"],
      ["Pass", "A", "Fail", "72"],
      "$72 < 80$ (លក្ខខណ្ឌទី ១ False) ប៉ុន្តែ $72 \\ge 50$ (លក្ខខណ្ឌទី ២ True) → បោះពុម្ព `'Pass'`។",
      "72 fails >= 80, then satisfies >= 50, outputting 'Pass'.",
      "72 >= 50 → Pass",
      "72 >= 50 → Pass"
    ),
    mcq(
      "g11ict02-q4",
      4,
      "advanced",
      "Infinite Loop Prevention",
      "Preventing Infinite Loops",
      "ហេតុអ្វីបានជា `i = 1; while i <= 5: print(i)` បង្កើត Infinite Loop?",
      "Why does `i = 1; while i <= 5: print(i)` cause an infinite loop?",
      [
        "ព្រោះតម្លៃ `i` មិនត្រូវបានបង្កើន (`i = i + 1`) ក្នុងរង្វិលជុំ",
        "ព្រោះលេខ 1 ធំជាង 5",
        "ព្រោះ `while` មិនគាំទ្រការបោះពុម្ពទេ",
        "ព្រោះត្រូវការ HTML tag",
      ],
      [
        "ព្រោះតម្លៃ `i` មិនត្រូវបានបង្កើន (`i = i + 1`) ក្នុងរង្វិលជុំ",
        "ព្រោះលេខ 1 ធំជាង 5",
        "ព្រោះ `while` មិនគាំទ្រការបោះពុម្ពទេ",
        "ព្រោះត្រូវការ HTML tag",
      ],
      "ដោយសារ `i` នៅតែស្មើ 1 ជានិច្ច លក្ខខណ្ឌ `i <= 5` តែងតែពិតជារៀងរហូត។",
      "Without incrementing `i`, `i <= 5` remains True forever.",
      "Always update the loop variable!",
      "Always update the loop variable!"
    ),
  ],

  "les-g11-ict-03": [
    mcq(
      "g11ict03-q1",
      1,
      "basic",
      "HTML5 Semantic Tags",
      "Semantic HTML Elements",
      "តើ Tag HTML5 មួយណាប្រើសម្រាប់ដាក់តំណភ្ជាប់បញ្ជីម៉ឺនុយរុករក (Navigation Links) នៃគេហទំព័រ?",
      "Which semantic HTML5 tag is intended for primary navigation links?",
      ["<nav>", "<p>", "<span>", "<br>"],
      ["<nav>", "<p>", "<span>", "<br>"],
      "`<nav>` ជា Semantic Tag សម្រាប់ផ្ទុកតំណភ្ជាប់ Navigation Menu។",
      "`<nav>` semantically defines a block of navigation links.",
      "<nav> = Navigation",
      "<nav> = Navigation"
    ),
    mcq(
      "g11ict03-q2",
      2,
      "basic",
      "លក្ខណៈសម្បត្តិ `alt` ក្នុង `<img>`",
      "Image Accessibility Attribute",
      "ហេតុអ្វីបានជាយើងគួរដាក់ Attribute `alt` ក្នុង `<img src='photo.jpg' alt='...' />`?",
      "Why is the `alt` attribute important in `<img src='photo.jpg' alt='...' />`?",
      [
        "ជួយ Screen Reader អាន និងបង្ហាញអត្ថបទពេលរូបភាពមិន Load",
        "បង្កើនល្បឿន CPU របស់កុំព្យូទ័រ",
        "បំប្លែងរូបភាពទៅជា SQL database",
        "លុប Background នៃរូបភាព",
      ],
      [
        "ជួយ Screen Reader អាន និងបង្ហាញអត្ថបទពេលរូបភាពមិន Load",
        "បង្កើនល្បឿន CPU របស់កុំព្យូទ័រ",
        "បំប្លែងរូបភាពទៅជា SQL database",
        "លុប Background នៃរូបភាព",
      ],
      "`alt` បង្ហាញអត្ថបទជំនួសពេលរូបភាពមានបញ្ហា និងជួយភាពងាយស្រួលប្រើប្រាស់ (Accessibility) & SEO។",
      "`alt` provides fallback text if the image fails to load and is essential for screen readers and SEO.",
      "alt = Accessibility + Fallback text",
      "alt = Accessibility + Fallback text"
    ),
    mcq(
      "g11ict03-q3",
      3,
      "medium",
      "CSS Box Model Total Width",
      "Calculating CSS Box Width",
      "ប្រសិនបើ Box មួយមាន `width: 200px`, `padding: 10px` (ឆ្វេង/ស្តាំ) និង `border: 2px` (ឆ្វេង/ស្តាំ) ដោយប្រើ `box-sizing: content-box` តើទទឹងសរុបស្មើប៉ុន្មាន?",
      "With `box-sizing: content-box`, `width: 200px`, `padding: 10px`, and `border: 2px`, what is the total rendered width?",
      ["224px", "200px", "212px", "240px"],
      ["224px", "200px", "212px", "240px"],
      "$200 + (10 \\times 2) + (2 \\times 2) = 224\\text{px}$។",
      "200 + 20 (left+right padding) + 4 (left+right border) = 224px.",
      "200 + 2(10) + 2(2) = 224px",
      "200 + 2(10) + 2(2) = 224px"
    ),
    mcq(
      "g11ict03-q4",
      4,
      "advanced",
      "Responsive CSS Media Queries",
      "Responsive Web Design",
      "តើបច្ចេកទេស CSS ណាដែលផ្លាស់ប្តូរ Layout ដោយស្វ័យប្រវត្តិតាមទំហំអេក្រង់ទូរស័ព្ទ ឬកុំព្យូទ័រ?",
      "Which CSS feature adapts page layout dynamically based on screen width?",
      [
        "@media queries",
        "font-family",
        "text-decoration",
        "background-color",
      ],
      [
        "@media queries",
        "font-family",
        "text-decoration",
        "background-color",
      ],
      "`@media (min-width: ...)` អនុញ្ញាតឱ្យគេហទំព័រ Responsive លើគ្រប់ទំហំអេក្រង់។",
      "`@media` queries apply conditional CSS rules for different viewport widths.",
      "@media = Responsive breakpoints",
      "@media = Responsive breakpoints"
    ),
  ],

  "les-g11-ict-04": [
    mcq(
      "g11ict04-q1",
      1,
      "basic",
      "Spreadsheet IF Formula",
      "Conditional IF Formula",
      "តើរូបមន្ត Excel/Sheets មួយណាត្រឹមត្រូវដើម្បីបង្ហាញ `'Pass'` ពេល `B2 >= 50` និង `'Fail'` ពេលតិចជាង 50?",
      "Which spreadsheet formula outputs `'Pass'` when `B2 >= 50` and `'Fail'` otherwise?",
      [
        '=IF(B2>=50, "Pass", "Fail")',
        '=SUM(B2>=50, "Pass", "Fail")',
        '=COUNT(B2>=50, "Pass")',
        '=IF("Pass", B2>=50, "Fail")',
      ],
      [
        '=IF(B2>=50, "Pass", "Fail")',
        '=SUM(B2>=50, "Pass", "Fail")',
        '=COUNT(B2>=50, "Pass")',
        '=IF("Pass", B2>=50, "Fail")',
      ],
      "ទម្រង់ IF គឺ `=IF(logical_test, value_if_true, value_if_false)`។",
      "Syntax: `=IF(condition, true_value, false_value)`.",
      "=IF(condition, true, false)",
      "=IF(condition, true, false)"
    ),
    mcq(
      "g11ict04-q2",
      2,
      "basic",
      "Absolute Cell Reference ($)",
      "Absolute vs Relative References",
      "ក្នុងតារាង Spreadsheet តើនិមិត្តសញ្ញា `$` ក្នុង `$A$1` មានន័យដូចម្តេច?",
      "What does the `$` sign in `$A$1` do in a spreadsheet formula?",
      [
        "ចាក់សោជួរឈរ A និងជួរដេក 1 មិនឱ្យប្តូរពេល Copy រូបមន្ត",
        "បំប្លែងលេខទៅជាប្រាក់ដុល្លារ",
        "លុបទិន្នន័យក្នុងក្រឡា A1",
        "តម្រៀបទិន្នន័យពីធំទៅតូច",
      ],
      [
        "ចាក់សោជួរឈរ A និងជួរដេក 1 មិនឱ្យប្តូរពេល Copy រូបមន្ត",
        "បំប្លែងលេខទៅជាប្រាក់ដុល្លារ",
        "លុបទិន្នន័យក្នុងក្រឡា A1",
        "តម្រៀបទិន្នន័យពីធំទៅតូច",
      ],
      "`$A$1` ជា Absolute Reference ដែលចាក់សោទីតាំងក្រឡាឱ្យនៅដដែលពេលអូស Copy រូបមន្ត។",
      "`$A$1` locks both column A and row 1 when copying formulas across cells.",
      "$ = Lock row/column",
      "$ = Lock row/column"
    ),
    mcq(
      "g11ict04-q3",
      3,
      "medium",
      "SUMIF Conditional Aggregation",
      "Conditional Sum with SUMIF",
      "តើអនុគមន៍ `=SUMIF(A2:A10, \"Physics\", B2:B10)` ធ្វើអ្វី?",
      "What does `=SUMIF(A2:A10, \"Physics\", B2:B10)` compute?",
      [
        "បូកតម្លៃក្នុងជួរ B2:B10 តែចំពោះជួរដែលជួរ A ស្មើ 'Physics'",
        "រាប់ចំនួនពាក្យ 'Physics' ក្នុងជួរ B",
        "គណនាមធ្យមភាគនៃ B2:B10",
        "បង្ហាញតម្លៃធំបំផុតក្នុង A2:A10",
      ],
      [
        "បូកតម្លៃក្នុងជួរ B2:B10 តែចំពោះជួរដែលជួរ A ស្មើ 'Physics'",
        "រាប់ចំនួនពាក្យ 'Physics' ក្នុងជួរ B",
        "គណនាមធ្យមភាគនៃ B2:B10",
        "បង្ហាញតម្លៃធំបំផុតក្នុង A2:A10",
      ],
      "SUMIF ពិនិត្យលក្ខខណ្ឌក្នុង `A2:A10` រួចបូកសរុបតម្លៃដែលត្រូវគ្នាក្នុង `B2:B10`។",
      "SUMIF checks criteria in A2:A10 and sums corresponding values in B2:B10.",
      "SUMIF = Conditional Sum",
      "SUMIF = Conditional Sum"
    ),
    mcq(
      "g11ict04-q4",
      4,
      "advanced",
      "ការជ្រើសរើសក្រាហ្វិក (Chart Selection)",
      "Choosing the Right Chart Type",
      "ដើម្បីបង្ហាញនិន្នាការប្រែប្រួលពិន្ទុមធ្យមរបស់សិស្សពីឆ្នាំ ២០២០ ដល់ ២០២៦ តើក្រាហ្វិកប្រភេទណាសមស្របបំផុត?",
      "Which chart type is best for showing a trend in student scores from 2020 to 2026?",
      [
        "Line Chart (ក្រាហ្វិកបន្ទាត់)",
        "Pie Chart (ក្រាហ្វិកផ្លែប៉ោម)",
        "Scatter Plot only",
        "Radar Chart",
      ],
      [
        "Line Chart (ក្រាហ្វិកបន្ទាត់)",
        "Pie Chart (ក្រាហ្វិកផ្លែប៉ោម)",
        "Scatter Plot only",
        "Radar Chart",
      ],
      "Line Chart ល្អបំផុតសម្រាប់បង្ហាញនិន្នាការផ្លាស់ប្តូរតាមពេលវេលា (Time-series trends)។",
      "Line Charts clearly visualize continuous trends over time.",
      "Time-series trend = Line Chart",
      "Time-series trend = Line Chart"
    ),
  ],
};

export const GRADE_11_ICT_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G11_ICT_QUESTIONS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ])
  );

export function getG11ICTBespokeDeck(
  lessonId: string
): QuizQuestionItem[] | null {
  return GRADE_11_ICT_DECKS[lessonId] || null;
}
