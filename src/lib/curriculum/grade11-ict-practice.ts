// ==============================================================================
// Grade 11 ICT — Concept Checks & Practice Exercises (MoEYS Aligned)
// Reference Blueprint: https://sala.moeys.gov.kh/library/00002973
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G11_ICT_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g11-ict-01": chk(
    "g11ict01-chk",
    "តើលេខគោលដប់ 10₁₀ ស្មើនឹងប៉ុន្មានក្នុងប្រព័ន្ធគោលពីរ (Binary)?",
    "What is the decimal number 10 in Binary (base 2)?",
    [
      ["1010₂", "1010₂"],
      ["1100₂", "1100₂"],
      ["1001₂", "1001₂"],
      ["1110₂", "1110₂"],
    ],
    "8 + 0 + 2 + 0 = 10 → 1010₂!",
    "8 + 0 + 2 + 0 = 10, which is 1010 in binary."
  ),
  "les-g11-ict-02": chk(
    "g11ict02-chk",
    "ក្នុង Flowchart តើនិមិត្តសញ្ញារាងពេជ្រ (Diamond) តំណាងឱ្យអ្វី?",
    "In a standard Flowchart, what does the Diamond shape represent?",
    [
      ["ការសម្រេចចិត្តលក្ខខណ្ឌ (Decision)", "Decision / Conditional branch"],
      ["ចាប់ផ្តើម និងបញ្ចប់ (Start / Stop)", "Start / Stop"],
      ["ការគណនា (Process)", "Process"],
      ["ទិន្នន័យចូល/ចេញ (Input / Output)", "Input / Output"],
    ],
    "រាងពេជ្រ (Diamond) ប្រើសម្រាប់សួរលក្ខខណ្ឌ True ឬ False!",
    "The diamond represents a conditional True/False decision branch."
  ),
  "les-g11-ict-03": chk(
    "g11ict03-chk",
    "ក្នុង CSS Box Model តើគម្លាតនៅខាងក្នុងរវាងអត្ថបទ (Content) និងស៊ុម (Border) ហៅថាអ្វី?",
    "In the CSS Box Model, what is the inner space between content and border called?",
    [
      ["padding", "padding"],
      ["margin", "margin"],
      ["display", "display"],
      ["z-index", "z-index"],
    ],
    "**padding** ជាគម្លាតខាងក្នុង ចំណែក **margin** ជាគម្លាតខាងក្រៅ Border!",
    "Padding is inner spacing inside the border; margin is outer spacing outside the border."
  ),
  "les-g11-ict-04": chk(
    "g11ict04-chk",
    "តើអនុគមន៍ណាដែលរាប់ចំនួនក្រឡា (Cells) ដែលបំពេញតាមលក្ខខណ្ឌជាក់លាក់?",
    "Which spreadsheet function counts how many cells meet a specific condition?",
    [
      ["COUNTIF", "COUNTIF"],
      ["SUM", "SUM"],
      ["AVERAGE", "AVERAGE"],
      ["MAX", "MAX"],
    ],
    "**COUNTIF(range, criteria)** រាប់ចំនួនក្រឡាដែលត្រូវនឹងលក្ខខណ្ឌ!",
    "COUNTIF(range, criteria) counts cells matching the given condition."
  ),
};

const RAW_G11_ICT_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g11-ict-01": [
    ex(
      "g11ict-ex-01",
      "ការបំប្លែង Binary ទៅ Hexadecimal",
      "Binary to Hexadecimal Conversion",
      "បំប្លែងលេខ Binary `1111 0101₂` ទៅជាប្រព័ន្ធគោល ១៦ (Hexadecimal)។",
      "Convert the 8-bit binary number `1111 0101₂` into Hexadecimal.",
      "F5₁₆",
      [
        ["F5₁₆", "F5₁₆"],
        ["E5₁₆", "E5₁₆"],
        ["A5₁₆", "A5₁₆"],
        ["F4₁₆", "F4₁₆"],
      ],
      "ជំហានទី ១ ៖ ចែកជា ២ ក្រុម ៤-bit៖ `1111` និង `0101`។\nជំហានទី ២ ៖ `1111₂ = 8+4+2+1 = 15 = F₁₆`។\nជំហានទី ៣ ៖ `0101₂ = 4+1 = 5₁₆` → លទ្ធផលគឺ `F5₁₆`!",
      "Step 1: Split into 4-bit nibbles: 1111 and 0101.\nStep 2: 1111 = 15 = F in Hex.\nStep 3: 0101 = 5 in Hex -> F5₁₆.",
      "4 bits Binary = 1 digit Hex (15 = F)"
    ),
  ],
  "les-g11-ict-02": [
    ex(
      "g11ict-ex-02",
      "ការតាមដានតម្លៃអថេរក្នុង Algorithm",
      "Tracing Loop Variables in an Algorithm",
      "ពិនិត្យ Pseudocode៖\n`total = 0`\n`for i = 1 to 4:`\n`  total = total + i`\nតើតម្លៃ `total` ចុងក្រោយស្មើប៉ុន្មាន?",
      "Trace the pseudocode:\n`total = 0`\n`for i = 1 to 4:`\n`  total = total + i`\nWhat is the final value of `total`?",
      "10",
      [
        ["10", "10"],
        ["6", "6"],
        ["4", "4"],
        ["15", "15"],
      ],
      "i=1 → total=1; i=2 → total=3; i=3 → total=6; i=4 → total=10!",
      "1 + 2 + 3 + 4 = 10.",
      "តាមដានតម្លៃតាមជំហាន Loop នីមួយៗ!"
    ),
  ],
  "les-g11-ict-03": [
    ex(
      "g11ict-ex-03",
      "ការរៀបចំ Flexbox ឱ្យធាតុនៅចំកណ្តាល",
      "Centering Elements with CSS Flexbox",
      "តើលក្ខណៈសម្បត្តិ CSS Flexbox ណាដែលតម្រឹមធាតុកូននៅចំកណ្តាលតាមទិសដេក (Horizontal) និងឈរ (Vertical)?",
      "Which CSS Flexbox properties center child items both horizontally and vertically?",
      "justify-content: center; align-items: center;",
      [
        ["justify-content: center; align-items: center;", "justify-content: center; align-items: center;"],
        ["text-align: left; float: center;", "text-align: left; float: center;"],
        ["margin: 0; padding: auto;", "margin: 0; padding: auto;"],
        ["position: static; top: 50%;", "position: static; top: 50%;"],
      ],
      "`justify-content: center` តម្រឹមតាមអ័ក្សចម្បង (ដេក) និង `align-items: center` តម្រឹមតាមអ័ក្សកាត់ (ឈរ)។",
      "justify-content centers along the main axis and align-items centers along the cross axis.",
      "justify-content + align-items"
    ),
  ],
  "les-g11-ict-04": [
    ex(
      "g11ict-ex-04",
      "ការប្រើប្រាស់ VLOOKUP ស្វែងរកពិន្ទុសិស្ស",
      "Exact-Match VLOOKUP Formula",
      "ដើម្បីឱ្យ `VLOOKUP` ស្វែងរកតម្លៃត្រូវគ្នាជាក់លាក់ (Exact Match) តើប៉ារ៉ាម៉ែត្រទី ៤ (range_lookup) ត្រូវដាក់អ្វី?",
      "To force VLOOKUP to return an exact match only, what should the 4th argument be?",
      "FALSE",
      [
        ["FALSE (ឬ 0)", "FALSE (or 0)"],
        ["TRUE (ឬ 1)", "TRUE (or 1)"],
        ["NULL", "NULL"],
        ["AUTO", "AUTO"],
      ],
      "ដាក់ **FALSE** ឬ **0** ដើម្បីធានាថា VLOOKUP រកតែតម្លៃដូចគ្នាបេះបិទ!",
      "Always pass FALSE (or 0) as the 4th argument for an exact match.",
      "VLOOKUP(key, range, col, FALSE)"
    ),
  ],
};

export function getG11ICTInlinePractice(lessonId: string): PracticeExercise[] | null {
  return RAW_G11_ICT_EXERCISES[lessonId] || null;
}
