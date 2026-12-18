import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_ENGLISH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-eng-01": chk(
    "g12e01-chk",
    "នៅក្នុងការអានអត្ថបទជាភាសាអង់គ្លេស តើបច្ចេកទេស 'Skimming' ប្រើសម្រាប់គោលបំណងអ្វី?",
    "In academic reading, what is the primary purpose of the 'Skimming' technique?",
    [
      ["ការអានយ៉ាងលឿនដើម្បីក្តាប់ខ្លឹមសាររួម និងគំនិតចម្បង (General idea/Gist)", "Rapid reading to understand the general gist and main ideas"],
      ["ការស្វែងរកលេខកាលបរិច្ឆេទជាក់លាក់", "Searching exclusively for specific calendar dates"],
      ["ការទន្ទេញពាក្យគ្រប់តួក្នុងអត្ថបទ", "Memorizing every single vocabulary word"],
      ["ការបកប្រែពាក្យនីមួយៗជាភាសាខ្មែរ", "Translating each individual word into Khmer"],
    ],
    "Skimming គឺជាការអានត្រួសៗយ៉ាងលឿនលើកថាខណ្ឌដំបូង ប្រយោគគន្លឹះ និងសេចក្តីសន្និដ្ឋាន ដើម្បីក្តាប់គំនិតសំខាន់នៃអត្ថបទ!",
    "Skimming involves reading quickly across introductory clauses, topic sentences, and conclusions to grasp overarching themes."
  ),
  "les-g12-eng-02": chk(
    "g12e02-chk",
    "តើប្រយោគណាដែលប្រើប្រាស់រចនាសម្ព័ន្ធ Negative Inversion យ៉ាងត្រឹមត្រូវ?",
    "Which sentence demonstrates correct Negative Inversion syntax?",
    [
      ["Rarely have students shown such remarkable academic enthusiasm.", "Rarely have students shown such remarkable academic enthusiasm."],
      ["Rarely students have shown such remarkable academic enthusiasm.", "Rarely students have shown such remarkable academic enthusiasm."],
      ["Rarely shown have students such remarkable academic enthusiasm.", "Rarely shown have students such remarkable academic enthusiasm."],
      ["Rarely students shown have such remarkable academic enthusiasm.", "Rarely students shown have such remarkable academic enthusiasm."],
    ],
    "Negative Inversion តម្រូវឱ្យបញ្ច្រាសកិរិយាសព្ទជំនួយ `have` មកមុខប្រធាន `students` ៖ Rarely + have + students + shown!",
    "Negative inversion requires fronting the auxiliary verb: Rarely + have + Subject + past participle."
  ),
  "les-g12-eng-03": chk(
    "g12e03-chk",
    "តើសូចនាករសេដ្ឋកិច្ច 'GDP' តំណាងឱ្យពាក្យពេញជាភាសាអង់គ្លេសថាដូចម្តេច?",
    "What does the macroeconomic acronym 'GDP' stand for?",
    [
      ["Gross Domestic Product", "Gross Domestic Product"],
      ["General Development Program", "General Development Program"],
      ["Global Distribution Price", "Global Distribution Price"],
      ["Government Debt Payment", "Government Debt Payment"],
    ],
    "GDP តំណាងឱ្យ Gross Domestic Product (ផលទុនសរុបក្នុងស្រុក) ដែលវាស់វែងតម្លៃសរុបនៃទំនិញ និងសេវាកម្មក្នុងប្រទេសមួយ!",
    "GDP stands for Gross Domestic Product, measuring total market value of goods and services produced domestically."
  ),
  "les-g12-eng-04": chk(
    "g12e04-chk",
    "នៅក្នុងការតែងសេចក្តី Argumentative Essay តើផ្នែកណាដែលបង្ហាញពីជំហរចម្បងរបស់អ្នកនិពន្ធ?",
    "In an argumentative essay, which component establishes the author's primary central claim?",
    [
      ["Thesis Statement នៅក្នុងកថាខណ្ឌសេចក្តីផ្តើម (Introduction)", "The Thesis Statement in the introductory paragraph"],
      ["ឧទាហរណ៍ចៃដន្យនៅក្នុង Body 1", "A random example in body paragraph 1"],
      ["ចំណងជើងរងចុងក្រោយ", "The closing subtitle"],
      ["ពាក្យកាត់កថាខណ្ឌ", "Paragraph transitional abbreviations"],
    ],
    "Thesis Statement គឺជាប្រយោគស្នូលក្នុងសេចក្តីផ្តើម ដែលប្រកាសពីជំហរច្បាស់លាស់ និងទិសដៅអំណះអំណាងនៃការតែងសេចក្តីទាំងមូល!",
    "The thesis statement in the introductory paragraph establishes the author's foundational contention and argument scope."
  ),
  "les-g12-eng-05": chk(
    "g12e05-chk",
    "បំពេញល្បះ៖ 'Dara ___ for the Bac II exam ___ last October.'",
    "Complete: 'Dara ___ for the Bac II exam ___ last October.'",
    [
      ["has been preparing / since", "has been preparing / since"],
      ["have been preparing / for", "have been preparing / for"],
      ["has been preparing / for", "has been preparing / for"],
      ["is preparing / since", "is preparing / since"],
    ],
    "Dara (He) → **has been preparing**; *last October* ជាចំណុចចាប់ផ្តើម → **since**។",
    "Singular 'has been preparing' + starting point 'since'."
  ),
  "les-g12-eng-06": chk(
    "g12e06-chk",
    "បំពេញ៖ 'By the time the guests arrived, my family ___ the house.'",
    "Complete: 'By the time the guests arrived, my family ___ the house.'",
    [
      ["had already decorated", "had already decorated"],
      ["has already decorated", "has already decorated"],
      ["was decorating", "was decorating"],
      ["already decorate", "already decorate"],
    ],
    "សកម្មភាពដែលបានបញ្ចប់មុន *arrived* ប្រើ Past Perfect (**had already decorated**)។",
    "Action completed before another past event -> Past Perfect."
  ),
  "les-g12-eng-07": chk(
    "g12e07-chk",
    "ជ្រើសឃ្លា Non-Defining Relative Clause ត្រឹមត្រូវ៖",
    "Pick the accurate Non-Defining Relative Clause:",
    [
      ["The Mekong River, which flows through Cambodia, is vital for agriculture.", "The Mekong River, which flows through Cambodia, is vital for agriculture."],
      ["The Mekong River, that flows through Cambodia, is vital for agriculture.", "The Mekong River, that flows through Cambodia, is vital for agriculture."],
      ["The Mekong River, where flows through Cambodia, is vital for agriculture.", "The Mekong River, where flows through Cambodia, is vital for agriculture."],
      ["The Mekong River which flows through Cambodia, is vital for agriculture.", "The Mekong River which flows through Cambodia, is vital for agriculture."],
    ],
    "Non-Defining Relative Clause មានក្បៀស **,** ហើយហាមប្រើ *that* → ប្រើ **, which ... ,**។",
    "Non-defining clauses use commas and 'which' (never 'that')."
  ),
  "les-g12-eng-08": chk(
    "g12e08-chk",
    "បំពេញ Third Conditional៖ 'If humans ___ the forests earlier, fewer species ___.'",
    "Complete Third Conditional: 'If humans ___ the forests earlier, fewer species ___.'",
    [
      ["had protected / would have disappeared", "had protected / would have disappeared"],
      ["would have protected / had disappeared", "would have protected / had disappeared"],
      ["protected / would have disappeared", "protected / would have disappeared"],
      ["had protected / will have disappeared", "had protected / will have disappeared"],
    ],
    "Third Conditional: If + **had + V3**, **would have + V3**។",
    "Third Conditional: If + had + V3, would have + V3."
  ),
};

const RAW_G12_ENG_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-eng-01": [
    ex(
      "g12eng-ex-01",
      "ការវិភាគអត្ថបទអំណាន និងការទាញន័យក្នុងបរិបទ (Contextual Vocabulary Drill)",
      "Contextual Vocabulary and Reading Comprehension Analysis",
      "អានប្រយោគខាងក្រោម ៖ 'The minister emphasized that digital literacy is imperative for future employment, making it an absolute necessity rather than an optional skill.' តើពាក្យ 'imperative' មានន័យស្មើនឹងពាក្យអ្វីក្នុងបរិបទនេះ?",
      "Read the sentence: 'The minister emphasized that digital literacy is imperative for future employment, making it an absolute necessity rather than an optional skill.' What is the closest synonym for 'imperative'?",
      "Essential / Crucial (ជាការចាំបាច់ខានមិនបាន)",
      [
        ["Essential / Crucial (ជាការចាំបាច់បំផុត)", "Essential / Crucial / Necessary"],
        ["Optional / Voluntary (តាមការស្ម័គ្រចិត្ត)", "Optional / Voluntary"],
        ["Irrelevant (ដែលមិនសំខាន់)", "Irrelevant / Unimportant"],
        ["Temporary (ជាបណ្តោះអាសន្ន)", "Temporary"],
      ],
      "ជំហានទី ១ ៖ ពិនិត្យតម្រុយបរិបទ (Context clue) ៖ ឃ្លា 'making it an absolute necessity rather than an optional skill' ពន្យល់ពាក្យ imperative យ៉ាងច្បាស់។\nជំហានទី ២ ៖ ពាក្យ 'necessity' (ភាពចាំបាច់) ផ្ទុយពី 'optional' (ជម្រើសតាមចិត្ត)។\nជំហានទី ៣ ៖ ដូច្នេះ 'imperative' មានន័យថា ជាការចាំបាច់បំផុត (Crucial / Essential)!",
      "Step 1: Locate adjacent contextual appositives: 'an absolute necessity rather than an optional skill'.\nStep 2: 'Necessity' directly parallels 'imperative' in opposition to 'optional'.\nStep 3: Hence, 'imperative' denotes an essential, non-negotiable requirement.",
      "Context Clues ៖ 'absolute necessity' ជួយបញ្ជាក់ន័យពាក្យ 'imperative' ថាជាការចាំបាច់បំផុត!"
    ),
  ],
  "les-g12-eng-02": [
    ex(
      "g12eng-ex-02",
      "ការអនុវត្ត Inverted Conditionals ក្នុងវេយ្យាករណ៍បាក់ឌុប",
      "Conditional Inversion Syntax Transformation",
      "ចូរបំប្លែងប្រយោគលក្ខខណ្ឌ Type 3 ខាងក្រោមទៅជាទម្រង់ Inversion ដោយមិនប្រើពាក្យ 'If' ៖\n'If the government had invested earlier in renewable energy, carbon emissions would have plummeted significantly.'",
      "Transform the following Type 3 conditional sentence into its inverted form without using 'If':\n'If the government had invested earlier in renewable energy, carbon emissions would have plummeted significantly.'",
      "Had the government invested earlier in renewable energy, carbon emissions would have plummeted significantly.",
      [
        ["Had the government invested earlier in renewable energy, carbon emissions would have plummeted significantly.", "Had the government invested earlier in renewable energy, carbon emissions would have plummeted significantly."],
        ["Did the government invest earlier in renewable energy, carbon emissions would have plummeted.", "Did the government invest earlier in renewable energy, carbon emissions would have plummeted."],
        ["Should the government have invested earlier in renewable energy, carbon emissions will plummet.", "Should the government have invested earlier in renewable energy, carbon emissions will plummet."],
        ["Were the government to invest earlier in renewable energy, carbon emissions would plummet.", "Were the government to invest earlier in renewable energy, carbon emissions would plummet."],
      ],
      "ជំហានទី ១ ៖ ក្នុង Type 3 Conditional (If + had + V3) ការធ្វើ Inversion ត្រូវលុបពាក្យ 'If' ចេញ។\nជំហានទី ២ ៖ លើកកិរិយាសព្ទជំនួយ 'Had' មកដាក់នៅដើមប្រយោគមុនប្រធាន ៖ Had + Subject + V3...\nជំហានទី ៣ ៖ ប្រយោគពេញលេញគឺ ៖ 'Had the government invested earlier in renewable energy, carbon emissions would have plummeted significantly.'!",
      "Step 1: In Type 3 hypothetical conditionals, omit the conjunction 'If'.\nStep 2: Invert the past perfect auxiliary 'Had' to the initial clause position: Had + Subject + past participle.\nStep 3: Formulated sentence: 'Had the government invested earlier in renewable energy, carbon emissions would have plummeted significantly.'",
      "រូបមន្ត Inverted Type 3 ៖ Had + Subject + Past Participle (V3)..."
    ),
  ],
  "les-g12-eng-03": [
    ex(
      "g12eng-ex-03",
      "ការវិភាគអត្ថបទសេដ្ឋកិច្ច និងពាក្យភ្ជាប់ហេតុផល (Economic Text Analysis)",
      "Socio-economic Argumentation and Connectors Analysis",
      "ចូរជ្រើសរើសពាក្យភ្ជាប់ត្រឹមត្រូវដើម្បីបំពេញប្រយោគសេដ្ឋកិច្ច ៖\n'Foreign direct investment surged by 15% this year; ________, thousands of manufacturing jobs were created in rural provinces.'",
      "Select the appropriate logical transition for the macroeconomic statement:\n'Foreign direct investment surged by 15% this year; ________, thousands of manufacturing jobs were created in rural provinces.'",
      "as a result (ជាលទ្ធផល)",
      [
        ["as a result (ជាលទ្ធផលដែលកើតឡើង)", "as a result / consequently"],
        ["on the other hand (ផ្ទុយទៅវិញ)", "on the other hand"],
        ["nevertheless (ទោះជាយ៉ាងណាក៏ដោយ)", "nevertheless / nonetheless"],
        ["in contrast (ផ្ទុយស្រឡះ)", "in contrast"],
      ],
      "ជំហានទី ១ ៖ ពិនិត្យទំនាក់ទំនងរវាងឃ្លាទាំងពីរ ៖ ការកើនឡើងនៃការវិនិយោគផ្ទាល់ពីបរទេស (មូលហេតុ) នាំឱ្យមានការបង្កើតការងារថ្មីៗរាប់ពាន់កន្លែង (ផលវិបាក)។\nជំហានទី ២ ៖ ទំនាក់ទំនងនេះជា Cause and Effect (ហេតុ និង ផល)។\nជំហានទី ៣ ៖ ដូច្នេះពាក្យភ្ជាប់ត្រឹមត្រូវគឺ 'as a result' ឬ 'consequently'!",
      "Step 1: Identify semantic relationship: FDI expansion represents cause, employment surge represents effect.\nStep 2: The sentence demands a consequential cause-and-effect transitional marker.\nStep 3: Hence, 'as a result' or 'consequently' establishes proper grammatical cohesion.",
      "Cause & Effect Transitions: As a result, Consequently, Therefore, Thus!"
    ),
  ],
  "les-g12-eng-04": [
    ex(
      "g12eng-ex-04",
      "ការរៀបចំកថាខណ្ឌតាមគំរូ PEEL (PEEL Paragraph Structuring)",
      "PEEL Paragraph Methodical Structuring Drill",
      "ចូរកំណត់លំដាប់លំដោយត្រឹមត្រូវនៃប្រយោគទាំង ៤ ខាងក្រោម ដើម្បីបង្កើតបានជាកថាខណ្ឌតួសេចក្តី PEEL ដ៏ល្អឥតខ្ចោះ ៖\n(A) For instance, automated solar irrigation pumps increased farmer yields by 30% in Battambang.\n(B) Investing in agricultural technology is vital for sustainable food security.\n(C) This demonstrated efficiency directly reinforces why national budget allocations for agritech must expand.\n(D) Advanced machinery enables rural smallholders to cultivate crops resiliently against seasonal droughts.",
      "Arrange the 4 sentences in sequential order to compose a textbook PEEL argumentative body paragraph:\n(A) For instance, automated solar irrigation pumps increased farmer yields by 30% in Battambang.\n(B) Investing in agricultural technology is vital for sustainable food security.\n(C) This demonstrated efficiency directly reinforces why national budget allocations for agritech must expand.\n(D) Advanced machinery enables rural smallholders to cultivate crops resiliently against seasonal droughts.",
      "B -> D -> A -> C (Point -> Explanation -> Evidence -> Link)",
      [
        ["B -> D -> A -> C (Point -> Explanation -> Evidence -> Link)", "B -> D -> A -> C (Point, Explanation, Evidence, Link)"],
        ["A -> B -> C -> D", "A -> B -> C -> D"],
        ["C -> A -> D -> B", "C -> A -> D -> B"],
        ["D -> B -> A -> C", "D -> B -> A -> C"],
      ],
      "ជំហានទី ១ ៖ Point (B) ៖ ប្រយោគគន្លឹះបង្ហាញពីសារៈសំខាន់នៃការវិនិយោគលើបច្ចេកវិទ្យាកសិកម្ម។\nជំហានទី ២ ៖ Explanation (D) ៖ ការពន្យល់ពីរបៀបដែលគ្រឿងយន្តជួយកសិករទប់ទល់នឹងគ្រោះរាំងស្ងួត។\nជំហានទី ៣ ៖ Evidence (A) ៖ ភស្តុតាងជាក់ស្តែង (ឧទាហរណ៍ម៉ាស៊ីនបូមទឹកពន្លឺព្រះអាទិត្យនៅបាត់ដំបងកើនទិន្នផល 30%)។\nជំហានទី ៤ ៖ Link (C) ៖ ការភ្ជាប់លទ្ធផលនេះត្រឡប់ទៅកាន់ Thesis ស្តីពីការពង្រីកថវិកាជាតិ!",
      "Step 1: Point (B) presents the core topic assertion regarding agricultural technology.\nStep 2: Explanation (D) explains mechanics of crop resilience during droughts.\nStep 3: Evidence (A) furnishes empirical proof citing 30% yield gains in Battambang.\nStep 4: Link (C) bridges evidence back to the central thesis advocacy.",
      "PEEL Rubric ៖ Point (B) -> Explanation (D) -> Evidence (A) -> Link (C)!"
    ),
  ],
  "les-g12-eng-05": [
    ex(
      "g12eng-ex-05",
      "Units 1–3 Drill: Present Perfect Continuous",
      "For vs Since & Continuous Duration",
      "បំពេញ៖ 'Our neighbours ___ (live) in Phnom Penh ___ twelve years.'",
      "Complete: 'Our neighbours ___ in Phnom Penh ___ twelve years.'",
      "Plural → have been living | Duration → for",
      [
        ["have been living / for", "have been living / for"],
        ["has been living / since", "has been living / since"],
        ["have been living / since", "have been living / since"],
        ["are living / for", "are living / for"],
      ],
      "neighbours (ពហុវចនៈ) → **have been living**; *twelve years* ជារយៈពេល → **for**។",
      "Plural 'have been living' + duration 'for twelve years'.",
      "រយៈពេល (*12 years*) → **for**; ចំណុចចាប់ផ្តើម (*2014*) → **since**!"
    ),
  ],
  "les-g12-eng-06": [
    ex(
      "g12eng-ex-06",
      "Units 4–6 Drill: Past Perfect vs Past Simple",
      "Sequencing Past Events",
      "បំពេញ៖ 'She ___ (feel) proud because she ___ (win) the national science medal.'",
      "Complete: 'She ___ proud because she ___ the national science medal.'",
      "Result → Past Simple (felt) | Earlier cause → Past Perfect (had won)",
      [
        ["felt / had won", "felt / had won"],
        ["had felt / won", "had felt / won"],
        ["feels / had won", "feels / had won"],
        ["felt / has won", "felt / has won"],
      ],
      "ឈ្នះមេដាយកើតមុន (**had won**), ទើបមានអារម្មណ៍មោទនភាព (**felt**) ជាក្រោយ។",
      "Winning happened first (had won), causing the feeling (felt).",
      "សកម្មភាពកើតមុនក្នុងអតីតកាលត្រូវប្រើ **had + V3**!"
    ),
  ],
  "les-g12-eng-07": [
    ex(
      "g12eng-ex-07",
      "Units 7–9 Drill: Non-Defining Relative Clauses",
      "Geography & Tourism Clauses",
      "បំពេញ៖ 'Preah Vihear, ___ tourists admire mountain views, is a UNESCO heritage site.'",
      "Complete: 'Preah Vihear, ___ tourists admire mountain views, is a UNESCO heritage site.'",
      "Location with subject+verb after comma → , where",
      [
        ["where", "where"],
        ["that", "that"],
        ["which", "which"],
        ["whom", "whom"],
      ],
      "មានប្រធាន+កិរិយា (*tourists admire...*) នៅកន្លែងនោះ → **where**។",
      "'where' refers to a place where an action occurs.",
      "ហាមប្រើ **that** ក្នុង Non-Defining Clause មានក្បៀស!"
    ),
  ],
  "les-g12-eng-08": [
    ex(
      "g12eng-ex-08",
      "Units 10–12 Drill: One Planet & Space",
      "Third Conditional Mastery",
      "បំពេញ៖ 'If the satellite ___ (not / fail) its test, it ___ (reach) orbit on schedule.'",
      "Complete: 'If the satellite ___ its test, it ___ orbit on schedule.'",
      "If + hadn't + V3, would have + V3",
      [
        ["hadn't failed / would have reached", "hadn't failed / would have reached"],
        ["wouldn't fail / had reached", "wouldn't fail / had reached"],
        ["didn't fail / would have reached", "didn't fail / would have reached"],
        ["hadn't failed / will have reached", "hadn't failed / will have reached"],
      ],
      "Third Conditional បដិសេធ៖ If + **hadn't failed**, **would have reached**។",
      "Negative Third Conditional: If + hadn't + V3, would have + V3.",
      "ចងចាំ៖ ក្នុង If-clause ប្រើ **had + V3**, ក្នុងល្បះចម្បងប្រើ **would have + V3**!"
    ),
  ],
};

export const GRADE_12_ENGLISH_PRACTICE_EXERCISES: Record<string, PracticeExercise[]> = RAW_G12_ENG_EXERCISES;

export function getG12EnglishInlinePractice(lessonId: string): PracticeExercise[] | null {
  return GRADE_12_ENGLISH_PRACTICE_EXERCISES[lessonId] || null;
}
