// ==============================================================================
// ScienceKH — Grade 8 ICT Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 16 Grade 8 ICT Blocks, MoEYS Aligned)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G8_ICT_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: Word Processing & Security
  "les-g8-ict-03": chk(
    "chk-g8i-03",
    "ដើម្បីរក្សាជើងអក្សរខ្មែរ (Coeng) និងស្រៈខាងលើកុំឱ្យដាច់ក្នុងឯកសារ Word តើគួរកំណត់ **Line Spacing** យ៉ាងតិចប៉ុន្មាន?",
    "To prevent Khmer Coeng subscripts and upper vowel signs from clipping in Word, which Line Spacing works cleanly?",
    [
      ["1.15 ដល់ 1.5 (រួមជាមួយគម្លាតកថាខណ្ឌ)", "1.15 to 1.5 vertical spacing"],
      ["Exactly 8 pt (គៀបចង្អៀត)", "Fixed tight 8 pt"],
      ["0.5 lines", "0.5 compressed lines"],
      ["Ctrl + Z", "Ctrl + Z"],
    ],
    "អក្សរខ្មែរត្រូវការកម្ពស់បន្ទាត់ធូរ (1.15–1.5) ដើម្បីឱ្យជើងអក្សរ និងវណ្ណយុត្តិមើលច្បាស់។",
    "Khmer script stacks marks above and below consonants, requiring 1.15–1.5 spacing.",
  ),
  "les-g8-ict-04": chk(
    "chk-g8i-04",
    "នៅកម្ពុជា ខ្នាតក្រដាសស្តង់ដារត្រូវជ្រើសក្នុង Layout → Size មុន Print គឺជាអ្វី?",
    "Before printing documents in Cambodia, what Paper Size should you verify in Word Page Setup?",
    [
      ["A4 (210 × 297 mm)", "A4 (210 × 297 mm)"],
      ["US Letter (8.5 × 11 in)", "US Letter"],
      ["Business Card", "Business Card"],
      ["Executive Envelope", "Envelope"],
    ],
    "A4 ជាខ្នាតក្រដាសស្តង់ដារតាមសាលារៀន និងការិយាល័យនៅកម្ពុជា (ជៀសវាងការកាត់ជើងទំព័រពី US Letter)។",
    "Cambodian offices and schools standardize on A4 paper.",
  ),
  "les-g8-ict-04-p1": chk(
    "chk-g8i-04p1",
    "តើមុខងារណាក្នុង Word បំបែកក្រឡាតារាង ១ ទៅជា ២ ក្រឡាតូចៗបញ្ឈរ?",
    "Which table action splits 1 single cell into 2 narrower columns?",
    [
      ["Split Cells (Columns: 2, Rows: 1)", "Split Cells (2 columns)"],
      ["Merge Cells", "Merge Cells"],
      ["WordArt", "WordArt"],
      ["Page Break", "Page Break"],
    ],
    "Split Cells បំបែកក្រឡា ១ ជាច្រើន; Merge Cells បញ្ចូលក្រឡាច្រើនជា ១។",
    "Split Cells subdivides an existing cell; Merge Cells combines multiple cells.",
  ),
  "les-g8-ict-u1-exam": chk(
    "chk-g8i-u1",
    "មុនផ្ញើកូនសៀវភៅរាយការណ៍ជាភាសាខ្មែរទៅហាងព្រីន តើប្រភេទឯកសារណាធានាពុម្ពអក្សរខ្មែរមិនរត់រាយ?",
    "Which format locks Khmer fonts and layout before sending a Word document to a print shop?",
    [
      ["Export / Save As PDF (.pdf)", "PDF (.pdf)"],
      ["Save As Plain Text (.txt)", "Plain Text (.txt)"],
      ["Copy into Notepad", "Notepad"],
      ["Send unmerged shortcuts", "Shortcuts"],
    ],
    "PDF រក្សាពុម្ពអក្សរ និងប្លង់ទំព័រដូចដើម ១០០% លើគ្រប់កុំព្យូទ័រ និងម៉ាស៊ីនព្រីន។",
    "PDF embeds font shapes and locks exact page geometry.",
  ),

  // Unit 2: Spreadsheets & Charts
  "les-g8-ict-01": chk(
    "chk-g8i-01",
    "ប្រសិនបើ A1=15, A2=25, A3=\"គ្មាន\" តើ **=SUM(A1:A3)** និង **=COUNT(A1:A3)** ស្មើប៉ុន្មាន?",
    "With A1=15, A2=25, A3=\"None\", what do =SUM(A1:A3) and =COUNT(A1:A3) return?",
    [
      ["SUM = 40 និង COUNT = 2", "SUM = 40 and COUNT = 2"],
      ["SUM = 40 និង COUNT = 3", "SUM = 40 and COUNT = 3"],
      ["Error #VALUE! ទាំងពីរ", "Error #VALUE! on both"],
      ["SUM = 15 និង COUNT = 1", "SUM = 15 and COUNT = 1"],
    ],
    "ទាំង SUM និង COUNT រំលងអក្សរ \"គ្មាន\" — បូក និងរាប់តែលេខ 15 និង 25 (ផលបូក 40, ចំនួន 2)។",
    "SUM and COUNT operate only on numeric cells (15 and 25 → sum 40, count 2).",
  ),
  "les-g8-ict-02": chk(
    "chk-g8i-02",
    "តើរូបមន្តណាបង្ហាញ **'ល្អ'** បើ C2 ធំជាង ឬស្មើ 75 និងបង្ហាញ **'ខំបន្ថែម'** បើតូចជាង 75?",
    "Select the exact IF formula returning \"Good\" when C2 >= 75 and \"Try More\" otherwise:",
    [
      ["=IF(C2>=75, \"Good\", \"Try More\")", "=IF(C2>=75, \"Good\", \"Try More\")"],
      ["=IF(C2>=75, Good, Try More)", "=IF(C2>=75, Good, Try More)"],
      ["=IF(C2>75, \"Try More\", \"Good\")", "=IF(C2>75, \"Try More\", \"Good\")"],
      ["IF(C2>=75, \"Good\", \"Try More\")", "IF(C2>=75, \"Good\", \"Try More\")"],
    ],
    "ត្រូវមានសញ្ញា '=' ខាងមុខ ប្រើ >=75 និងដាក់អក្សរក្នុងសញ្ញា \"...\" ទាំងពីរ!",
    "Requires leading '=', inclusive '>=', and quoted string results.",
  ),
  "les-g8-ict-02-p1": chk(
    "chk-g8i-02p1",
    "ហេតុអ្វីក្រឡាមួយបង្ហាញ **#NAME?** ពេលអ្នកវាយ `=AVARAGE(B2:B8)`?",
    "Why does typing =AVARAGE(B2:B8) produce #NAME??",
    [
      ["សរសេរឈ្មោះអនុគមន៍ខុសអក្ខរាវិរុទ្ធ (ត្រូវសរសេរ =AVERAGE)", "Misspelled function name (must be =AVERAGE)"],
      ["ទទឹង Column តូចពេក", "Column is too narrow"],
      ["ចែកនឹងលេខសូន្យ", "Division by zero"],
      ["ក្រឡា B2 មានលេខអវិជ្ជមាន", "Negative number in B2"],
    ],
    "#NAME? បញ្ជាក់ថាកម្មវិធីស្គាល់ឈ្មោះអនុគមន៍មិនបាន (AVARAGE ខុស; AVERAGE ត្រឹមត្រូវ)។",
    "#NAME? flags an unrecognized function or unquoted text token.",
  ),
  "les-g8-ict-u2-exam": chk(
    "chk-g8i-u2",
    "ប្រៀបធៀប **ចំនួនសិស្សចូលរួមក្នុងក្លឹប STEM ៥ ក្លឹប** ក្នុងតារាង។ តើគំនូសតាងប្រភេទណាល្អបំផុត?",
    "Which chart type most clearly compares member counts across 5 different school STEM clubs?",
    [
      ["Column / Bar Chart", "Column / Bar Chart"],
      ["Pie Chart មាន Total រួម", "Pie Chart with Total row"],
      ["Line Chart សម្រាប់ក្រុមគ្មានពេលវេលា", "Line Chart"],
      ["Text Box", "Text Box"],
    ],
    "Column ឬ Bar Chart ប្រៀបធៀបបរិមាណរវាងប្រភេទផ្សេងៗគ្នាបានច្បាស់ និងស្មោះត្រង់បំផុត។",
    "Column/Bar charts compare quantities across distinct categories accurately.",
  ),

  // Unit 3: Presentations & Multimedia
  "les-g8-ict-05": chk(
    "chk-g8i-05",
    "តើ **Notes Pane** នៅខាងក្រោមផ្ទាំងស្លាយ PowerPoint ប្រើសម្រាប់ធ្វើអ្វី?",
    "What is the Notes Pane below each PowerPoint slide designed for?",
    [
      ["សរសេរកំណត់ត្រាបំព្រួញសម្រាប់អ្នកនិយាយអានមើល (មិនបង្ហាញលើអេក្រង់ទស្សនិកជនទេ)", "Write private speaker talking points (hidden from the audience projector)"],
      ["បង្ហាញអក្សរធំៗលើ Projector", "Display giant text on the projector"],
      ["គណនាផលបូក SUM", "Calculate SUM formulas"],
      ["ដាក់លេខសម្ងាត់", "Encrypt the presentation with a password"],
    ],
    "Speaker Notes ជួយឱ្យអ្នកនិយាយចងចាំសេចក្តីលម្អិត ដោយរក្សាស្លាយលើអេក្រង់ឱ្យស្អាតនិងខ្លី។",
    "Keeps speaker reminders private while slides remain clean and visual.",
  ),
  "les-g8-ict-06": chk(
    "chk-g8i-06",
    "ក្នុង PowerPoint ចលនារបស់ **ស្លាយមួយប្តូរទៅស្លាយបន្ទាប់** ហៅថាអ្វី?",
    "What is the visual effect applied when moving from one whole slide to the next slide?",
    [
      ["Transition (ចលនាឆ្លងស្លាយ)", "Slide Transition"],
      ["Entrance Animation", "Entrance Animation"],
      ["Slide Master", "Slide Master"],
      ["SmartArt", "SmartArt"],
    ],
    "Transition ប្រើរវាងស្លាយនីមួយៗ; Animation ប្រើលើវត្ថុនៅក្នុងស្លាយ។",
    "Transitions bridge slides; Animations animate objects on a slide.",
  ),
  "les-g8-ict-06-p1": chk(
    "chk-g8i-06p1",
    "ចង់បញ្ចាំង PowerPoint ចាប់ពី **ស្លាយទី ១** តើចុចគ្រាប់ចុចណា?",
    "Which single key launches Slideshow presentation starting from Slide 1?",
    [
      ["F5", "F5"],
      ["Shift + F5", "Shift + F5"],
      ["Ctrl + M", "Ctrl + M"],
      ["Esc", "Esc"],
    ],
    "F5 ចាប់ពីស្លាយទី ១; Shift + F5 ចាប់ពីស្លាយបច្ចុប្បន្ន; Esc ចាកចេញ។",
    "F5 starts at Slide 1; Shift+F5 starts at current slide.",
  ),
  "les-g8-ict-u3-exam": chk(
    "chk-g8i-u3",
    "ចង់បន្ថែមប៊ូតុង 'ទំព័រដើម (Home)' លើស្លាយទី ១០ ឱ្យចុចត្រលប់ទៅ **ស្លាយទី ១** តើប្រើមុខងារណា?",
    "How do you make a 'Home' icon on Slide 10 jump straight back to Slide 1 when clicked?",
    [
      ["Insert → Link / Action → Hyperlink to: First Slide (ឬ Slide 1)", "Insert → Link / Action → First Slide"],
      ["Animation → Red Exit", "Red Exit Animation"],
      ["Transition → Wipe", "Wipe Transition"],
      ["Format → Crop", "Crop"],
    ],
    "Action Button / Internal Hyperlink បង្កើតតំណភ្ជាប់អន្តរកម្មរវាងស្លាយក្នុងបទបង្ហាញ។",
    "Internal Action links enable slide-to-slide interactivity without coding.",
  ),

  // Unit 4: Web Basics, Cloud & Cyber Safety
  "les-g8-ict-07": chk(
    "chk-g8i-07",
    "ក្នុងរចនាសម្ព័ន្ធ HTML មូលដ្ឋាន តើស្លាកណាបិទត្រឹមត្រូវសម្រាប់ចំណងជើង `<h1>`?",
    "Which closing tag properly finishes an <h1> heading?",
    [
      ["</h1>", "</h1>"],
      ["<h1>", "<h1>"],
      ["<\\h1>", "<\\h1>"],
      ["</p>", "</p>"],
    ],
    "ស្លាកបិទ HTML ប្រើសញ្ញា Forward Slash **/** ដូចជា `</h1>` ។",
    "Closing HTML tags always start with a forward slash: </h1>.",
  ),
  "les-g8-ict-08": chk(
    "chk-g8i-08",
    "គ្រូស្នើសុំចូលមើល និងសរសេរយោបល់កែសំណេរលើ Google Docs ដោយមិនឱ្យគ្រូកែលុបអត្ថបទដើម។ តើគួរផ្តល់សិទ្ធិអ្វី?",
    "Which Google Drive share setting lets your teacher add comments without editing your original paragraphs?",
    [
      ["Commenter", "Commenter"],
      ["Viewer", "Viewer"],
      ["Editor", "Editor"],
      ["Owner", "Owner"],
    ],
    "Commenter ផ្តល់សិទ្ធិ Comment & Suggesting ដោយរក្សាអត្ថបទដើមឱ្យនៅដដែល។",
    "Commenter enables feedback comments while protecting base text.",
  ),
  "les-g8-ict-08-p1": chk(
    "chk-g8i-08p1",
    "សារមួយសុំឱ្យអ្នកចុច Link ចម្លែក ហើយវាយកូដ OTP ៦ ខ្ទង់ និង Password ដើម្បីទទួលរង្វាន់។ តើត្រូវធ្វើយ៉ាងណា?",
    "A random message asks you to click a weird link and type your password + 6-digit OTP to claim a prize. What do you do?",
    [
      ["កុំចុច និងកុំប្រាប់ OTP/Password ដាច់ខាត — វាជាការបោកប្រាស់ Phishing", "Do not click or share OTP/passwords — it is a Phishing scam"],
      ["ប្រាប់ Password ភ្លាម", "Send your password quickly"],
      ["Share ទៅមិត្តភក្តិ ១០ នាក់", "Forward to 10 friends"],
      ["ប្តូរ Browser ទៅ Firefox រួចវាយ OTP", "Switch browser and enter OTP"],
    ],
    "សារសុំ Password ឬ OTP តាម Link ជា Phishing ១០០% — ហាមចុច និងហាមចែករំលែក!",
    "Never enter passwords or OTP codes into unsolicited links.",
  ),
  "les-g8-ict-u4-exam": chk(
    "chk-g8i-u4",
    "តើបន្សំណាធានាសុវត្ថិភាពគណនីសិស្សល្អបំផុតលើអ៊ីនធឺណិត?",
    "Which security combination best protects a student's school email and Drive account?",
    [
      ["លេខសម្ងាត់រឹងមាំ ≥ ១២ តួអក្សរចម្រុះ + បើក 2FA + Sign Out លើម៉ាស៊ីនរួម", "12+ char mixed password + 2FA enabled + Sign Out on shared PCs"],
      ["ប្រើ '123456' លើគ្រប់កម្មវិធី", "Reuse '123456' everywhere"],
      ["ចុច Save Password លើកុំព្យូទ័របន្ទប់ Lab", "Save password in public lab browsers"],
      ["ដាក់ឯកសារជា Public Editor", "Make files Public Editor"],
    ],
    "Password រឹងមាំ + 2FA + ការ Sign Out លើកុំព្យូទ័ររួម ការពារគណនីបានយ៉ាងរឹងមាំ!",
    "Layered defenses prevent password reuse, shared-PC hijacking, and data leaks.",
  ),
};

const RAW_G8_ICT_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g8-ict-03": [
    ex(
      "ex-g8i03-1",
      "រចនាឯកសារបោះពុម្ព Word (MoEYS Ch. 1)",
      "Word Layout Workflow Drill",
      "អ្នកត្រូវធ្វើព្រឹត្តិបត្រសាលា ៤ ទំព័រ៖ ចំណងជើង WordArt ខាងលើ, តួអត្ថបទ ២ ជួរឈរ, និងលេខទំព័រស្វ័យប្រវត្តិ (លាក់លេខ 1 លើក្រប)។ តើជំហានណាត្រឹមត្រូវ?",
      "Build a 4-page school newsletter: full-width WordArt title, 2-column body, and auto page numbers hidden on Page 1. Choose the valid steps:",
      "Select Body → Columns | Header/Footer → Page Number + Different First Page",
      [
        ["Select តួអត្ថបទ → Columns(2) + Insert Page Number → ធីក Different First Page", "Select body → Columns(2) + Insert Page Number → check Different First Page"],
        ["Columns(2) មុនគេទាំងអស់ + វាយលេខ 1 ដោយដៃ", "Apply Columns(2) globally + type '1' manually"],
        ["ចុច Enter ២០ ដងសម្រាប់ទំព័រថ្មី + ប្តូរ Font 8pt", "Press Enter 20 times + set Font 8pt"],
        ["Save As .txt ដើម្បីរក្សា WordArt", "Save As .txt to keep WordArt"],
      ],
      "ជំហាន ១៖ Select តែតួអត្ថបទមុនចុច Columns(2) ដើម្បីទុកចំណងជើង ១ ជួរធំ; ជំហាន ២៖ Insert Page Number + ធីក Different First Page ដើម្បីលាក់លេខលើទំព័រទី ១។",
      "Step 1: Highlight body text before Columns(2); Step 2: Insert Page Number with 'Different First Page' checked.",
      "តែងប្រើ Ctrl + Enter សម្រាប់ឆ្លងទំព័រ និង Line Spacing 1.15–1.5 សម្រាប់អក្សរខ្មែរ!",
    ),
  ],

  "les-g8-ict-04": [
    ex(
      "ex-g8i04-1",
      "ដោះស្រាយបញ្ហា Word រូបភាព និងទំហំ File",
      "Image & File Size Troubleshooting",
      "របាយការណ៍ Word មានទំហំ 38 MB ដោយសាររូបភាពថតពីទូរសព្ទ ហើយរូបភាពទាញផ្លាស់ទីមិនបាន។ តើត្រូវកែ ២ ជំហានណា?",
      "A Word file is 38 MB from smartphone photos, and images refuse to move freely. Pick the 2-step solution:",
      "Wrap Text (Square) + Compress Pictures (150 ppi)",
      [
        ["ប្តូរ Wrap Text → Square (ដើម្បីផ្លាស់ទីសេរី) និងចុច Compress Pictures ដើម្បីបង្រួមទំហំ File", "Set Wrap Text → Square and run Compress Pictures to shrink file size"],
        ["លុបរូបភាពចោលទាំងអស់ និងចុច Ctrl + P", "Delete all photos and print blindly"],
        ["ដាក់ Encrypt Password ដើម្បីបង្រួមរូប", "Encrypt with Password to shrink size"],
        ["ប្តូរពី A4 ទៅ US Letter", "Switch A4 to US Letter"],
      ],
      "ជំហាន ១៖ Wrap Text → Square អនុញ្ញាតឱ្យរូបផ្លាស់ទីសេរី; ជំហាន ២៖ Compress Pictures កាត់ទំហំរូបពី 38 MB ចុះមកតូចងាយផ្ញើ Email!",
      "Step 1: Wrap Text unlocks dragging; Step 2: Compress Pictures downsamples megabyte size cleanly.",
      "មុនផ្ញើទៅព្រីន ផ្ទៀងផ្ទាត់ Page Size = A4 និង Export ជា PDF!",
    ),
  ],

  "les-g8-ict-04-p1": [
    ex(
      "ex-g8i04p-1",
      "លំហាត់កែតារាង & ការបោះពុម្ព",
      "Table & Print Drill",
      "តារាងពិន្ទុត្រូវបញ្ចូលក្រឡាជួរលើ ៥ ជា ១ ហើយបំបែកក្រឡា 'លទ្ធផល' ជា ២ ('ពិន្ទុ | និទ្ទេស') រួចព្រីនតែទំព័រ 1 ដល់ 3 ។ តើត្រូវប្រើអ្វី?",
      "Combine top 5 cells into 1 header, divide 'Result' into 2 sub-columns, and print only pages 1 to 3:",
      "Merge Cells → Split Cells → Print Custom Range: 1-3",
      [
        ["Merge Cells (៥→១) → Split Cells (១→២ Columns) → Print Pages: 1-3", "Merge Cells (5→1) → Split Cells (1→2) → Print Pages: 1-3"],
        ["Split Cells (៥→១) → Merge Cells → Print All", "Split Cells (5→1) → Merge Cells → Print All"],
        ["Repeat Header Rows → Print Current Page only", "Repeat Header Rows → Current Page only"],
        ["Behind Text → Save As .txt", "Behind Text → Save As .txt"],
      ],
      "ជំហាន ១៖ ផ្គុំក្រឡាច្រើនជា ១ = Merge Cells; ជំហាន ២៖ ពុះក្រឡា ១ ជា ២ = Split Cells; ជំហាន ៣៖ Print Pages 1-3។",
      "Step 1: Merge 5→1; Step 2: Split 1→2; Step 3: Custom print range 1-3.",
      "ចំណាំពាក្យ Merge = បញ្ចូលគ្នា, Split = ពុះបំបែក។",
    ),
  ],

  "les-g8-ict-u1-exam": [
    ex(
      "ex-g8iu1-1",
      "វាយតម្លៃជំពូកទី ១ ៖ Word & Security",
      "Unit 1 Practice Synthesis",
      "សិស្សចង់ធ្វើឱ្យទំព័រទី ៤ តែមួយនៃរបាយការណ៍ជា **Landscape** ដើម្បីដាក់តារាងធំ ហើយចាក់សោឯកសារដើមដោយ **Password**។ តើប្រើបញ្ជាអ្វី?",
      "Make ONLY page 4 Landscape for a wide table and password-lock the .docx file:",
      "Section Break (Next Page) + File → Info → Encrypt with Password",
      [
        ["Section Breaks (Next Page) មុខ-ក្រោយទំព័រ ៤ + Encrypt with Password", "Section Breaks (Next Page) before/after Page 4 + Encrypt with Password"],
        ["Ctrl + Enter Page Break + Header & Footer", "Ctrl + Enter Page Break + Header & Footer"],
        ["Compress Pictures + WordArt", "Compress Pictures + WordArt"],
        ["Export PDF without Section Break", "Export PDF without Section Break"],
      ],
      "ជំហាន ១៖ Section Break (Next Page) ខ័ណ្ឌទំព័រទី ៤ ចេញពីទំព័រដទៃដើម្បីប្តូរទៅ Landscape; ជំហាន ២៖ Encrypt with Password ការពារឯកសារ។",
      "Step 1: Section Breaks isolate Page 4's Landscape layout; Step 2: File → Info → Encrypt with Password locks it.",
      "កត់លេខសម្ងាត់ទុកឱ្យច្បាស់លាស់ព្រោះឯកសារអ៊ិនគ្រីបគ្មានប៊ូតុង Forgot Password ទេ!",
    ),
  ],

  "les-g8-ict-01": [
    ex(
      "ex-g8i01-1",
      "គណនា Spreadsheet ពិន្ទុ និងតម្លៃថេរ",
      "Spreadsheet Formula & Locking Drill",
      "ជួរ B2:B6 មានលេខ {80, 60, 100, 80, 80} ហើយ E1 = 0.5 ជាមេគុណថេរ។ តើ **=AVERAGE(B2:B6)** និងរូបមន្តនៅ C2 គុណនឹង E1 សម្រាប់អូសចុះក្រោមស្មើអ្វី?",
      "B2:B6 = {80, 60, 100, 80, 80} and constant E1 = 0.5. Evaluate =AVERAGE(B2:B6) and choose the C2 drag-safe formula multiplying B2 by E1:",
      "AVERAGE = Sum/Count | Lock fixed E1 with $E$1",
      [
        ["AVERAGE = 80 និង C2 = \"=B2*$E$1\"", "AVERAGE = 80 and C2 = \"=B2*$E$1\""],
        ["AVERAGE = 400 និង C2 = \"=B2*E1\"", "AVERAGE = 400 and C2 = \"=B2*E1\""],
        ["AVERAGE = 80 និង C2 = \"=$B$2*E1\"", "AVERAGE = 80 and C2 = \"=$B$2*E1\""],
        ["Error #DIV/0!", "Error #DIV/0!"],
      ],
      "ជំហាន ១៖ (80+60+100+80+80)/5 = 400/5 = 80; ជំហាន ២៖ ចាក់សោ E1 ដោយ **$E$1** កុំឱ្យរំកិលចុះក្រោមពេលអូស Fill Handle!",
      "Step 1: 400/5 = 80; Step 2: Lock fixed multiplier E1 with '$E$1' while keeping B2 relative.",
      "ហាមភ្លេចសញ្ញា '=' ខាងមុខរាល់រូបមន្តទាំងអស់!",
    ),
  ],

  "les-g8-ict-02": [
    ex(
      "ex-g8i02-1",
      "អនុវត្ត =IF, Sort & Chart",
      "Conditional Logic & Chart Drill",
      "តារាងពិន្ទុថ្នាក់ ៨ក៖ F2=48 មានរូបមន្ត **=IF(F2>=50, \"Pass\", \"Fail\")** ។ បន្ទាប់មកចង់បង្ហាញ **បម្រែបម្រួលពិន្ទុដារ៉ាពីខែ ១ ដល់ខែ ៦**។ តើលទ្ធផល និង Chart គឺអ្វី?",
      "If F2 = 48 in =IF(F2>=50, \"Pass\", \"Fail\"), and you want to show Dara's score trend across Months 1–6, pick the exact outputs:",
      "48 >= 50 is False | Months 1–6 Trend → Line Chart",
      [
        ["\"Fail\" និង Line Chart", "\"Fail\" and Line Chart"],
        ["\"Pass\" និង Pie Chart", "\"Pass\" and Pie Chart"],
        ["#NAME? និង Column Chart", "#NAME? and Column Chart"],
        ["\"Fail\" និង WordArt", "\"Fail\" and WordArt"],
      ],
      "ជំហាន ១៖ 48 >= 50 គឺមិនពិត → \"Fail\"; ជំហាន ២៖ បម្រែបម្រួលតាមលំដាប់ខែ ១–៦ (Time Series) → Line Chart!",
      "Step 1: 48 >= 50 is false → \"Fail\"; Step 2: Change over Months 1–6 uses Line Chart.",
      "ពិនិត្យសញ្ញា \"...\" លើអក្សរ 'Pass' និង 'Fail' កុំឱ្យចេញ #NAME?។",
    ),
  ],

  "les-g8-ict-02-p1": [
    ex(
      "ex-g8i02p-1",
      "ស្វែងរកកំហុស Error ក្នុង Excel/Sheets",
      "Debugging Spreadsheet Errors",
      "សិស្សឃើញកំហុស ២ ក្នុងតារាង៖ ១) **#DIV/0!** ក្នុង D5 (`=B5/C5`), ២) **########** ក្នុង E5 ។ តើមូលហេតុ និងដំណោះស្រាយគឺអ្វី?",
      "Diagnose two cells: D5 shows #DIV/0! (=B5/C5) and E5 shows ########. What are the exact causes and fixes?",
      "#DIV/0! = 0 divisor | ######## = narrow column width",
      [
        ["1) C5 ស្មើ 0 ឬទទេ (បំពេញតម្លៃមិនសូន្យ); 2) E5 Column តូចពេក (ទាញឱ្យធំ)", "1) C5 is 0/blank; 2) E5 column too narrow (widen column)"],
        ["1) សរសេរអនុគមន៍ខុស; 2) ភ្លេច =", "1) Misspelled function; 2) Missing ="],
        ["ទាំងពីរជាកំហុសខ្នាតក្រដាស A4", "Both are A4 page errors"],
        ["ត្រូវលុបទិន្នន័យចោលទាំងអស់", "Delete the spreadsheet"],
      ],
      "ជំហាន ១៖ #DIV/0! កើតពេលភាគបែង C5 ជា 0 ឬទទេ; ជំហាន ២៖ ######## គ្រាន់តែទទឹងជួរឈរ E តូចដាក់លេខមិនអស់ — Double-click គែមស្តាំ Column E!",
      "Step 1: Zero/empty C5 causes #DIV/0!; Step 2: Narrow width causes ######## (widen column).",
      "កុំច្រឡំ ######## (ទទឹងតូច) ជាមួយ Error គណិតវិទ្យាឡើយ។",
    ),
  ],

  "les-g8-ict-u2-exam": [
    ex(
      "ex-g8iu2-1",
      "សំយោគជំពូកទី ២ ៖ Spreadsheet Capstone",
      "Unit 2 Spreadsheet Review",
      "ទិន្នន័យ A1:A4 = {10, \"ច្បាប់\", 30, (ទទេ)} ។ តើ **=COUNTA(A1:A4)** និង **=COUNT(A1:A4)** ខុសគ្នាដូចម្តេច?",
      "Compare =COUNTA(A1:A4) and =COUNT(A1:A4) for A1:A4 = {10, \"Excused\", 30, (blank)}:",
      "COUNT = numeric only | COUNTA = any non-empty cell",
      [
        ["COUNTA = 3 (រាប់លេខ+អក្សរ); COUNT = 2 (រាប់តែលេខ 10, 30)", "COUNTA = 3 (numbers + text); COUNT = 2 (10 and 30 only)"],
        ["COUNTA = 4; COUNT = 3", "COUNTA = 4; COUNT = 3"],
        ["ទាំងពីរស្មើ 2 ដូចគ្នា", "Both equal 2"],
        ["ទាំងពីរចេញ #VALUE!", "Both return #VALUE!"],
      ],
      "ជំហាន ១៖ មានក្រឡាមិនទទេ 3 ក្រឡា (10, \"ច្បាប់\", 30) $\\rightarrow$ COUNTA = 3; ជំហាន ២៖ មានលេខតែ 2 ក្រឡា (10, 30) $\\rightarrow$ COUNT = 2!",
      "Step 1: Three non-blank entries yield COUNTA = 3; Step 2: Two numbers yield COUNT = 2.",
      "COUNT = លេខតែប៉ុណ្ណោះ; COUNTA = Count All Non-Blank!",
    ),
  ],

  "les-g8-ict-05": [
    ex(
      "ex-g8i05-1",
      "កែទម្រង់ស្លាយ PowerPoint (MoEYS Ch. 3)",
      "Slide Design & Hierarchy Drill",
      "ស្លាយទី ១–២០ ខ្វះ Logo សាលា និងមានអត្ថបទ ២០ បន្ទាត់តូច 12pt ពេញអេក្រង់។ តើត្រូវកែយ៉ាងដូចម្តេច?",
      "All 20 slides lack your school logo and pack 20 tiny 12pt lines onto the screen. Pick the best fix:",
      "Slide Master (Global Logo) + 6x6 Rule + >=24pt + Notes Pane",
      [
        ["ដាក់ Logo ក្នុង Slide Master, សង្ខេបអក្សរមក ≤ 6 បន្ទាត់ Font ≥ 24pt, រួចផ្លាស់សេចក្តីវែងទៅ Notes Pane", "Put logo in Slide Master, condense to <=6 bullets at >=24pt, move full script to Notes Pane"],
        ["Copy Logo ២០ ដង + ទុកអក្សរ 12pt ឱ្យសិស្សអាន", "Paste logo 20 times + keep 12pt text"],
        ["ប្តូរទំហំស្លាយទៅ 4:3 + ដាក់អក្សរពណ៌លឿងលើផ្ទៃស", "Shrink to 4:3 + yellow on white"],
        ["ប្រើ WordArt លើទាំង ២០ បន្ទាត់", "Apply WordArt to all 20 lines"],
      ],
      "ជំហាន ១៖ Slide Master ដាក់ Logo តែ ១ ដងដល់គ្រប់ស្លាយ; ជំហាន ២៖ ក្បួន 6×6 + ≥ 24pt + Notes Pane ធ្វើឱ្យស្លាយស្អាត និងអានច្បាស់!",
      "Step 1: Slide Master updates all 20 slides at once; Step 2: 6x6 rule + >=24pt + Notes Pane fix readability.",
      "ប្រើ SmartArt ដើម្បីបង្ហាញជំហានដំណើរការជំនួសឱ្យអត្ថបទវែង។",
    ),
  ],

  "les-g8-ict-06": [
    ex(
      "ex-g8i06-1",
      "បង្កើតចលនា និងហ្គេមអន្តរកម្ម PowerPoint",
      "Animations & Action Links Drill",
      "ក្នុងល្បែងសំណួរ PowerPoint ស្លាយ ៣ មានប៊ូតុង 'ចម្លើយ B (ត្រឹមត្រូវ)' និងរូបភាពពានរង្វាន់ដែលចង់ឱ្យលោតចូលក្រោយចុច mouse ។ តើប្រើអ្វី?",
      "On Slide 3, clicking 'Answer B' should jump to Slide 4 ('Correct!'), where a trophy animates in when clicked. Choose the setup:",
      "Hyperlink/Action → Slide 4 | Trophy → Green Entrance (On Click)",
      [
        ["ដាក់ Action/Link លើប៊ូតុងទៅ Slide 4, ហើយដាក់ Green Entrance (On Click) លើរូបពាន", "Set Action/Link on button to Slide 4, and Green Entrance (On Click) on trophy"],
        ["ដាក់ Transition Morph លើប៊ូតុង និង Red Exit លើពាន", "Morph Transition on button and Red Exit on trophy"],
        ["ដាក់ Online YouTube Video ជំនួស Action Link", "Insert YouTube link instead"],
        ["ចុច Ctrl + M", "Press Ctrl + M"],
      ],
      "ជំហាន ១៖ Action / Hyperlink ភ្ជាប់ប៊ូតុងទៅ Slide 4; ជំហាន ២៖ ផ្កាយពណ៌បៃតង (Entrance, Start: On Click) នាំពានចូលពេលអ្នកបង្ហាញចុច!",
      "Step 1: Internal Hyperlink jumps to Slide 4; Step 2: Green Entrance waits On Click.",
      "F5 បញ្ចាំងពីដើម; Shift+F5 បញ្ចាំងពីស្លាយកំពុងកែ!",
    ),
  ],

  "les-g8-ict-06-p1": [
    ex(
      "ex-g8i06p-1",
      "គ្រប់គ្រងបញ្ហាបញ្ចាំង PowerPoint",
      "Slideshow Troubleshooting Drill",
      "បញ្ហា ២៖ ១) ភ្លេងឈប់លេងពេលដល់ស្លាយទី ២ | ២) នៅបន្ទប់គ្មាន Wi-Fi វីដេអូ YouTube ក្នុងស្លាយមិនដំណើរការ។ តើដំណោះស្រាយគឺអ្វី?",
      "Fix 2 slideshow bugs: 1) music stops at Slide 2; 2) YouTube embed fails in an offline classroom:",
      "Play Across Slides + Insert Video from This Device (.mp4)",
      [
        ["1) ធីក Play Across Slides; 2) បញ្ចូលវីដេអូ Offline តាម Video → This Device (.mp4)", "1) Check Play Across Slides; 2) Embed local .mp4 via Video → This Device"],
        ["1) ចុច B លើក្តារចុច; 2) ដាក់ Web Link ២ ដង", "1) Press B; 2) Paste link twice"],
        ["1) ប្រើ Slide Master; 2) ប្តូរទៅ 4:3", "1) Slide Master; 2) 4:3"],
        ["1) លុបស្លាយទី ២; 2) Save As .txt", "1) Delete Slide 2; 2) Save .txt"],
      ],
      "ជំហាន ១៖ Play Across Slides ទុកឱ្យភ្លេងលេងបន្តគ្រប់ស្លាយ; ជំហាន ២៖ Embed វីដេអូ .mp4 ពី This Device ការពារពេលថ្នាក់គ្មានអ៊ីនធឺណិត!",
      "Step 1: 'Play Across Slides' prevents audio cutoff; Step 2: Local .mp4 embedding works offline.",
      "ប្រើ Animation Pane ដើម្បីរៀបលំដាប់ចលនា 1, 2, 3... កុំឱ្យច្របូកច្របល់។",
    ),
  ],

  "les-g8-ict-u3-exam": [
    ex(
      "ex-g8iu3-1",
      "សំយោគជំពូកទី ៣ ៖ Presentation Review",
      "Unit 3 Practice Synthesis",
      "រៀបលំដាប់កាត់បន្ថយបន្ទុកស្លាយ៖ អក្សរតូច 10pt ច្រើនពេក + ត្រូវការបង្ហាញដំណើរការ ៣ ជំហាន + ត្រូវបិទអេក្រង់ខ្មៅមួយភ្លែតពេលពន្យល់មាត់ទទេ៖",
      "Pick the exact match: fix tiny crowded text + show a 3-step cycle + blank the projector briefly while talking:",
      ">=24pt + 6x6 | SmartArt Process/Cycle | Key 'B'",
      [
        ["Font ≥24pt + 6×6 Rule | Insert SmartArt | ចុចគ្រាប់ចុច 'B' ពេល Slideshow", "Font >=24pt + 6x6 Rule | SmartArt diagram | Press 'B' during Slideshow"],
        ["Font 12pt | WordArt | ចុច Ctrl + Z", "12pt | WordArt | Ctrl + Z"],
        ["4:3 Ratio | Paste 30 lines | ចុច Esc ចេញ", "4:3 | 30 lines | Esc"],
        ["Red Exit | Bold | Spacebar 20 times", "Red Exit | Bold | Spacebar 20x"],
      ],
      "ជំហាន ១៖ ពង្រីក Font ≥24pt តាមក្បួន 6×6; ជំហាន ២៖ SmartArt បង្ហាញដំណើរការស្អាត; ជំហាន ៣៖ 'B' បិទអេក្រង់ខ្មៅបណ្តោះអាសន្ន។",
      "Combines >=24pt 6x6 formatting, SmartArt process graphics, and the 'B' blank-screen shortcut.",
      "ត្រៀមខ្លួនរួចរាល់សម្រាប់ធ្វើបទបង្ហាញមុខវិទ្យាផ្សេងៗទៀត!",
    ),
  ],

  "les-g8-ict-07": [
    ex(
      "ex-g8i07-1",
      "Web Basics & ស្លាក HTML មូលដ្ឋាន (MoEYS Ch. 2)",
      "URL Safety & Basic Tags Drill",
      "សិស្សម្នាក់ចង់ទាញយកឯកសារសាលាផ្លូវការ និងដាក់កថាខណ្ឌអត្ថបទលើទំព័រ Web មូលដ្ឋាន។ តើគូណាត្រឹមត្រូវ?",
      "Pick the trusted Cambodian education domain protocol AND valid HTML paragraph tags:",
      "https://*.edu.kh or .gov.kh + <p>...</p>",
      [
        ["https://moeys.gov.kh (ឬ .edu.kh) និង <p>សួស្តី</p>", "https://moeys.gov.kh (or .edu.kh) and <p>Hello</p>"],
        ["http://free-school-gift.xyz និង <p>សួស្តី<p>", "http://free-school-gift.xyz and <p>Hello<p>"],
        ["http://untrusted.net និង <paragraph>", "http://untrusted.net and <paragraph>"],
        ["គ្មាន HTTPS និង <h1>សួស្តី", "No HTTPS and unclosed <h1>Hello"],
      ],
      "ជំហាន ១៖ ផ្ទៀងផ្ទាត់ HTTPS 🔒 និង Domain .gov.kh/.edu.kh; ជំហាន ២៖ ស្លាកបិទត្រូវតែមាន '/' គឺ </p> ។",
      "Step 1: Verify HTTPS and .gov.kh/.edu.kh domain; Step 2: Close paragraph tag properly with </p>.",
      "Browser (Chrome) បើកមើលវេបសាយ; Search Engine (Google) ស្វែងរកព័ត៌មាន!",
    ),
  ],

  "les-g8-ict-08": [
    ex(
      "ex-g8i08-1",
      "Google Drive Permissions & 2FA Defense",
      "Cloud Sharing & Account Defense",
      "ស្ថានភាព ២៖ ១) ចែករំលែកស្លាយឱ្យមិត្តភក្តិទាំងថ្នាក់ **ទាញយកអាន** កុំឱ្យគេច្រឡំលុប | ២) ការពារ Gmail ពីការលួច Password៖",
      "Choose: 1) Share slides with classmates for download/reading WITHOUT allowing edits; 2) Block thieves who guessed your password:",
      "Viewer permission + 2FA (OTP) + Strong 12+ Password",
      [
        ["កំណត់សិទ្ធិ Viewer និងបើក 2FA + ប្រើ Password រឹងមាំ ≥ ១២ តួអក្សរ", "Set Share to Viewer and enable 2FA + 12+ char strong password"],
        ["កំណត់ Public Editor និងប្រើ Password '12345678'", "Set Public Editor and use '12345678'"],
        ["ផ្ញើ Password ឱ្យមិត្តភក្តិរក្សាទុក", "Share your password with friends"],
        ["បិទ Tab ដោយមិន Sign Out លើម៉ាស៊ីនសាលា", "Leave Drive signed in on lab PCs"],
      ],
      "ជំហាន ១៖ Viewer ការពារឯកសារដើមពីការកែលុប; ជំហាន ២៖ 2FA + Password រឹងមាំទប់ស្កាត់ការលួចចូលគណនី!",
      "Step 1: 'Viewer' prevents unwanted edits; Step 2: 2FA + strong password block account takeovers.",
      "ប្រសិនបើមាននរណាច្រឡំលុប Google Doc ចាស់ អាចបើក File → Version History មកវិញបាន!",
    ),
  ],

  "les-g8-ict-08-p1": [
    ex(
      "ex-g8i08p-1",
      "វិនិច្ឆ័យស្ថានភាពឌីជីថលប្រចាំថ្ងៃ",
      "Web & Cyber Scenario Solver",
      "មើលស្ថានភាព៖ សារ SMS ដាក់ថា *'គណនី Facebook/Email របស់អ្នកនឹងបិទក្នុង ១ ម៉ោង! ចុច http://verify-login-kh.tk វាយ Password និង OTP!'* តើជាអ្វី ហើយត្រូវធ្វើម៉េច?",
      "SMS alert: 'Your account closes in 1 hour! Click http://verify-login-kh.tk and enter Password & OTP!' Identify & respond:",
      "Urgency + Fake .tk URL + OTP Request = Phishing Attack",
      [
        ["Phishing Scam — ហាមចុច Link, កុំវាយ Password/OTP, លុបនិង Block ភ្លាម", "Phishing Scam — never click, never share password/OTP, delete & block"],
        ["Official Warning — ចុចវាយ Password និង OTP ភ្លាម", "Official Warning — enter password & OTP right away"],
        ["Google Drive Commenter invite", "Google Drive Commenter invite"],
        ["PowerPoint Action Button", "PowerPoint Action Button"],
      ],
      "ជំហាន ១៖ ពាក្យគំរាមបន្ទាន់ ('ក្នុង ១ ម៉ោង') + Link .tk ក្លែងក្លាយ + សុំ OTP = Phishing ១០០%; ជំហាន ២៖ លុបចោលភ្លាម កុំចុច Link!",
      "Step 1: Fake urgency + shady .tk domain + credential request = Phishing; Step 2: Delete and block immediately.",
      "ប្រសិនបើមានការសង្ស័យ ត្រូវចូលតាមកម្មវិធីផ្លូវការដោយផ្ទាល់ កុំចុចតាម Link ក្នុងសារឡើយ!",
    ),
  ],

  "les-g8-ict-u4-exam": [
    ex(
      "ex-g8iu4-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ ព័ត៌មានវិទ្យា",
      "Grade 8 ICT Final Capstone",
      "ផ្គូផ្គងដំណោះស្រាយទាំង ៤ ជំពូក៖ 1) Word កុំឱ្យរត់ Font ខ្មែរពេលព្រីន | 2) Excel រកតម្លៃធំបំផុតក្នុង B2:B20 | 3) PPT ចាប់ពីស្លាយបច្ចុប្បន្ន | 4) ចែក Drive ឱ្យគ្រូ Comment៖",
      "Match all 4 units: 1) Lock Khmer Word print layout | 2) Highest score in B2:B20 | 3) Slideshow from current slide | 4) Teacher Drive feedback:",
      "PDF | =MAX(B2:B20) | Shift+F5 | Commenter",
      [
        ["Export PDF | =MAX(B2:B20) | Shift + F5 | Commenter", "Export PDF | =MAX(B2:B20) | Shift + F5 | Commenter"],
        ["Save .txt | =MIN(B2:B20) | Ctrl + M | Editor", "Save .txt | =MIN(B2:B20) | Ctrl + M | Editor"],
        ["US Letter | =COUNT(B2:B20) | F5 | Viewer", "US Letter | =COUNT(B2:B20) | F5 | Viewer"],
        ["WordArt | =IF | Esc | Public Delete", "WordArt | =IF | Esc | Public Delete"],
      ],
      "ជំហាន ១៖ Export PDF រក្សាពុម្ពខ្មែរ; ជំហាន ២៖ =MAX(B2:B20) រកពិន្ទុខ្ពស់បំផុត; ជំហាន ៣៖ Shift+F5 បញ្ចាំងពីស្លាយបច្ចុប្បន្ន; ជំហាន ៤៖ Commenter ឱ្យគ្រូផ្តល់យោបល់!",
      "Matches all 4 MoEYS Grade 8 ICT units cleanly: PDF, =MAX, Shift+F5, and Commenter.",
      "អបអរសាទរ! អ្នកបានបញ្ចប់កម្មវិធីព័ត៌មានវិទ្យាថ្នាក់ទី ៨ ទាំងស្រុងហើយ!",
    ),
  ],
};

export function getG8ICTInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G8_ICT_EXERCISES[lessonId];
}
