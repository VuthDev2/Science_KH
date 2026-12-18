// ==============================================================================
// ScienceKH — Grade 8 Khmer Literature Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 16 Grade 8 Khmer Blocks, MoEYS Aligned)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G8_KHMER_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: Reading & Rhetoric
  "les-g8-khmer-03": chk(
    "chk-g8k-03",
    "តើប្រយោគមួយណាជា **សេចក្តីពិត (Fact)** មិនមែនជាមតិយោបល់ផ្ទាល់ខ្លួន?",
    "Which statement is a verifiable Fact rather than a personal Opinion?",
    [
      ["ប្រាសាទសំបូរព្រៃគុកត្រូវបានចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO នៅឆ្នាំ ២០១៧", "Sambor Prei Kuk was inscribed as a UNESCO World Heritage site in 2017"],
      ["ខ្ញុំគិតថាប្រាសាទឥដ្ឋស្អាតជាងប្រាសាទថ្មភក់", "I think brick temples are prettier than sandstone ones"],
      ["សិស្សគ្រប់គ្នាគួរទៅទស្សនាខេត្តកំពង់ធំរៀងរាល់ខែ", "Everyone ought to visit Kampong Thom monthly"],
      ["ដំណើរកម្សាន្តនេះសប្បាយបំផុតមិនធ្លាប់មាន", "This trip was the most fun ever"],
    ],
    "កាលបរិច្ឆេទចុះបញ្ជី UNESCO (២០១៧) អាចផ្ទៀងផ្ទាត់បានជាក់ស្តែង។",
    "Official inscription dates can be verified objectively; value judgments are opinions.",
  ),
  "les-g8-khmer-04": chk(
    "chk-g8k-04",
    "តើទិវា **១១ មីនា (ទិវាជាតិភាសាខ្មែរ)** រំឭកដល់ថ្ងៃប្រសូតនិងគុណបំណាច់របស់ព្រះអង្គណា?",
    "Cambodia's National Khmer Language Day (March 11) honors the birth and legacy of whom?",
    [
      ["សម្តេចព្រះសង្ឃរាជ ជួន ណាត (អ្នករៀបរៀងវចនានុក្រមខ្មែរ)", "Samdech Preah Sanghareach Chuon Nath (Khmer Dictionary compiler)"],
      ["ភិក្ខុសោម", "Bhikkhu Som"],
      ["ហ្វឺឌីណាន់ ម៉ាហ្សេឡង់", "Ferdinand Magellan"],
      ["ក្រម ង៉ុយ", "Poet Krom Ngoy"],
    ],
    "សម្តេច ជួន ណាត ប្រសូតថ្ងៃ ១១ មីនា ១៨៨៣; ព្រះអង្គបង្កើតវចនានុក្រមខ្មែរ និងភ្លេងជាតិ។",
    "Honors Samdech Chuon Nath (born March 11, 1883), guardian of standardized Khmer.",
  ),
  "les-g8-khmer-05": chk(
    "chk-g8k-05",
    "ក្នុងឃ្លា *«ក្តីសង្ឃឹមហាក់ដូចជាផ្កាយភ្លឺក្នុងរាត្រីងងឹត»* តើប្រើសិល្ប៍វិធីអ្វី?",
    "In «Hope is like a bright star in the dark night», which literary device is used?",
    [
      ["ឧបមានវិធី (Simile — ប្រើពាក្យ «ហាក់ដូចជា»)", "Simile (explicit comparison with 'like / ហាក់ដូចជា')"],
      ["មនុស្សនីយកម្ម", "Personification"],
      ["ខណ្ឌសញ្ញា", "Punctuation mark"],
      ["លេខទោ", "Repetition mark"],
    ],
    "ពាក្យ «ដូច, ហាក់ដូចជា, ប្រៀបដូច» គឺជាសញ្ញាសម្គាល់ឧបមានវិធី (Simile)។",
    "Any explicit comparator like «ដូច / ហាក់ដូចជា» defines a Simile.",
  ),
  "les-g8-khmer-u1-exam": chk(
    "chk-g8k-u1",
    "ហេតុអ្វីមិនត្រូវសរសេរ *«សៀវភៅ ប៊ិច ខ្មៅដៃ ៘ ជាដើម»* នៅក្នុងអត្ថបទផ្លូវការ?",
    "Why is writing «៘ ជាដើម» together incorrect in standard Khmer punctuation?",
    [
      ["ព្រោះសញ្ញា «៘» មានន័យថា «ជាដើម» រួចស្រេចហើយ ការដាក់ត្រួតគ្នាធ្វើឱ្យលើសន័យ", "Because «៘» already means 'etc. / ជាដើម', making the extra word redundant"],
      ["ព្រោះសញ្ញា «៘» ប្រើតែចុងល្បះសំណួរ", "Because «៘» only ends questions"],
      ["ព្រោះសៀវភៅនិងប៊ិចជាពាក្យសំស្ក្រឹត", "Because books and pens are Sanskrit"],
      ["ព្រោះខ្មែរហាមប្រើសញ្ញាលៈ", "Because «៘» is prohibited"],
    ],
    "ប្រើត្រឹមតែ «៘» ឬ «ជាដើម។» មួយមុខបានហើយ កុំសរសេរត្រួតគ្នា!",
    "Use either «៘» alone or «ជាដើម» alone—never both stacked together.",
  ),

  // Unit 2: Tum Teav & Poetry
  "les-g8-khmer-01": chk(
    "chk-g8k-01",
    "នៅចុងរឿងទុំទាវ តើសោកនាដកម្មរបស់ទុំនិងទាវបានបញ្ចប់យ៉ាងដូចម្តេចចំពោះមុខច្បាប់រាជាណាចក្រ?",
    "How does royal justice conclude the tragedy against Orchoon and Yay Phan at the end of *Tum Teav*?",
    [
      ["ព្រះមហាក្សត្រយាងមកកាត់ទោសប្រហារអរជូន និងដាក់ទោសអ្នកពាក់ព័ន្ធការរំលោភរាជសារ", "The King intervenes and punishes Orchoon & accomplices for defying the royal decree"],
      ["អរជូនបានឡើងធ្វើជាស្តេច", "Orchoon becomes King"],
      ["យាយផាន់បានទទួលមាសរង្វាន់", "Yay Phan receives royal gold"],
      ["ម៉ឺនងួនរៀបការជាមួយទាវជោគជ័យ", "Meun Nguon happily marries Teav"],
    ],
    "អរជូនល្មើសរាជបញ្ជាស្តេចកាប់សម្លាប់ទុំ → ព្រះរាជាកាត់ទោសតាមច្បាប់អាជ្ញាសឹក។",
    "Provincial tyranny over royal law met decisive punishment at the climax.",
  ),
  "les-g8-khmer-06": chk(
    "chk-g8k-06",
    "ប្រៀបធៀប **បទពាក្យ ៨** និង **បទពង្សាវតារ** តើបទទាំងពីរខុសគ្នាត្រង់ណា?",
    "How do *Bot Peak 8* and *Bot Pongsaovada* differ structurally?",
    [
      ["បទពាក្យ ៨ មាន **៤ ឃ្លា** ក្នុង ១ វគ្គ; ឯបទពង្សាវតារមាន **២ ឃ្លា** ក្នុង ១ វគ្គ (៨ ព្យាង្គ/ឃ្លាដូចគ្នា)", "Bot Peak 8 has 4 lines per stanza, whereas Pongsaovada has 2 lines per stanza (both 8 syl/line)"],
      ["បទពង្សាវតារមាន ៧ ឃ្លា × ៤ ព្យាង្គ", "Pongsaovada is 7×4"],
      ["បទពាក្យ ៨ មានតែ ២ ព្យាង្គក្នុង ១ ឃ្លា", "Bot Peak 8 has 2 syllables/line"],
      ["បទទាំងពីរគ្មានការចាប់ចុងជួនទេ", "Neither uses rhymes"],
    ],
    "ឃ្លានីមួយៗមាន ៨ ព្យាង្គដូចគ្នា តែខុសគ្នា ៤ ឃ្លា (៣២) vs ២ ឃ្លា (១៦)!",
    "Both use 8-syllable lines; stanza length (4 lines vs 2 lines) separates them.",
  ),
  "les-g8-khmer-06-p1": chk(
    "chk-g8k-06p1",
    "ក្នុងវគ្គបទពាក្យ ៨ មួយ តើព្យាង្គទី ៨ នៃ **ឃ្លាទី ២** ត្រូវជួននឹងព្យាង្គទីប៉ុន្មាននៃ **ឃ្លាទី ៣**?",
    "In a *Bot Peak 8* stanza, Syllable 8 of Line 2 rhymes with which syllable of Line 3?",
    [
      ["ព្យាង្គទី **៨** នៃឃ្លាទី ៣", "Syllable 8 of Line 3"],
      ["ព្យាង្គទី ១ នៃឃ្លាទី ៣", "Syllable 1 of Line 3"],
      ["ព្យាង្គទី ៨ នៃឃ្លាទី ១", "Syllable 8 of Line 1"],
      ["មិនជួននឹងឃ្លាទី ៣ ទេ", "Never rhymes with Line 3"],
    ],
    "ឃ្លា ២(៨) ↔ ឃ្លា ៣(៨) ជាតំណភ្ជាប់កណ្តាលវគ្គនៃបទពាក្យ ៧ និង ៨!",
    "Line 2's end always links directly to Line 3's end in 7- and 8-syllable quatrains.",
  ),
  "les-g8-khmer-u2-exam": chk(
    "chk-g8k-u2",
    "តាមការបង្រៀនរបស់ក្រម ង៉ុយ *«ចេះដប់មិនស្មើប្រសប់មួយ»* លើកទឹកចិត្តយុវជនឱ្យផ្តោតលើអ្វី?",
    "What does Krom Ngoy's proverb 'Knowing ten is unequal to mastering one' urge youth to prioritize?",
    [
      ["ស្ទាត់ជំនាញពិតប្រាកដយ៉ាងតិច ១ មុខច្បាស់លាស់ ប្រសើរជាងចេះស្ទើរៗច្រើនមុខ", "Mastering at least one practical craft/field deeply over superficial familiarity with many"],
      ["បោះបង់ការសិក្សា", "Drop out early"],
      ["ទន្ទេញតែពាក្យមិនបាច់អនុវត្ត", "Memorize theory without practice"],
      ["លក់ដីធ្លីគ្រួសារ", "Sell family farmland"],
    ],
    "ជំនាញអនុវត្តច្បាស់លាស់ (ប្រសប់) នាំមកនូវប្រាក់ចំណូលនិងកិត្តិយសពិតប្រាកដ។",
    "Applied mastery (*ប្រសប់*) outlasts shallow surface knowledge (*ចេះស្ទើរ*).",
  ),

  // Unit 3: Grammar & Syntax
  "les-g8-khmer-02": chk(
    "chk-g8k-02",
    "តើពាក្យ «**ប្រទេស, ក្សត្រ, សូរ្យ, វិទ្យាសាស្ត្រ**» មានប្រភពពីភាសាបុរាណណា?",
    "From which classical language do «ប្រទេស, ក្សត្រ, សូរ្យ, វិទ្យាសាស្ត្រ» originate?",
    [
      ["ភាសាសំស្ក្រឹត (Sanskrit)", "Sanskrit"],
      ["ភាសាបាលី (Pali)", "Pali"],
      ["ភាសាអង់គ្លេស", "English"],
      ["ភាសាជប៉ុន", "Japanese"],
    ],
    "សញ្ញា *ប្រ, ក្ស, ្យ, ស្ត្រ* សុទ្ធតែជាសញ្ញាសំស្ក្រឹត (បាលី៖ បទេស, ខត្តិយ, សុរិយា, វិជ្ជា)!",
    "Conjuncts (*ក្ស, ប្រ, ស្ត្រ*) and preserved *r* (*សូរ្យ*) signal Sanskrit.",
  ),
  "les-g8-khmer-07": chk(
    "chk-g8k-07",
    "ក្នុងឃ្លា៖ *«ក្មេងស្រីនោះឆ្លាតណាស់»* តើពាក្យ **«ណាស់»** បញ្ជាក់កម្រិតឱ្យពាក្យណា និងជាថ្នាក់ពាក្យអ្វី?",
    "In «That girl is very smart (ឆ្លាត **ណាស់**)», what role does **ណាស់** serve?",
    [
      ["គុណកិរិយា (Adverb — បញ្ជាក់កម្រិតឱ្យគុណនាម «ឆ្លាត»)", "Adverb of degree modifying the adjective «ឆ្លាត»"],
      ["ប្រធានល្បះ", "Sentence subject"],
      ["ឈ្នាប់", "Conjunction"],
      ["សព្វនាម", "Pronoun"],
    ],
    "គុណកិរិយាបញ្ជាក់ទាំងកិរិយា (*រត់លឿន*) និងគុណនាម (*ឆ្លាតណាស់, ស្អាតពេក*)!",
    "Degree adverbs (*ណាស់, ពេក, មែនទែន*) intensify preceding adjectives or verbs.",
  ),
  "les-g8-khmer-08": chk(
    "chk-g8k-08",
    "តើល្បះ៖ *«ប្អូនញ៉ាំផ្លែស្វាយ **និង** ផ្លែមៀន។»* ជា **ល្បះទោល** ឬ **ល្បះផ្សំ**? (មើលកិរិយាសព្ទ!)",
    "Look closely at verbs: is «ប្អូនញ៉ាំផ្លែស្វាយ និងផ្លែមៀន» Simple or Compound?",
    [
      ["ល្បះទោល (មានប្រធានតែ ១ «ប្អូន» និងកិរិយា ១ «ញ៉ាំ» — «និង» គ្រាន់តែភ្ជាប់នាម ២ ប៉ុណ្ណោះ)", "Simple Sentence (1 subject + 1 verb; 'និង' merely joins two object nouns)"],
      ["ល្បះផ្សំ (Compound)", "Compound Sentence"],
      ["ល្បះប្រកប (Complex)", "Complex Sentence"],
      ["កំណាព្យ", "Poem"],
    ],
    "ប្រយ័ត្នល្បិច! «និង» ភ្ជាប់ **នាម ២** ≠ ភ្ជាប់ឃ្លា ២; កិរិយាតែ ១ (*ញ៉ាំ*) = ល្បះទោល!",
    "Watch the classic exam trick: «និង» joining two nouns still leaves one clause = Simple Sentence!",
  ),
  "les-g8-khmer-u3-exam": chk(
    "chk-g8k-u3",
    "បំពេញពាក្យត្រឹមត្រូវ៖ *«ស្អែកខ្ញុំ ___(១)___ ជួបមិត្តភក្តិ ___(២)___ គ្រូបង្រៀន។»*",
    "Choose «នឹង» (will) vs «និង» (and): «Tomorrow I ___(1)___ meet friends ___(2)___ teachers.»",
    [
      ["(១) នឹង (អនាគត) | (២) និង (ឈ្នាប់ = and)", "(1) នឹង (will) | (2) និង (and)"],
      ["(១) និង | (២) នឹង", "(1) និង | (2) នឹង"],
      ["ទាំងពីរប្រើ «និង»", "«និង» in both"],
      ["ទាំងពីរប្រើ «នឹង»", "«នឹង» in both"],
    ],
    "ស្អែក (ពេលអនាគត) + ជួប = **នឹងជួប**; មិត្តភក្តិ + គ្រូ = **និងគ្រូ**!",
    "«នឹង» marks future verb aspect; «និង» coordinates two nouns.",
  ),

  // Unit 4: Writing & Formal Letters
  "les-g8-khmer-09": chk(
    "chk-g8k-09",
    "តើតែងសេចក្តី **បែបពិពណ៌នា (Descriptive)** ពឹងផ្អែកលើអ្វីជាចម្បងដើម្បីឱ្យរូបភាពរស់រវើក?",
    "What tool makes a Descriptive essay vivid and immersive for readers?",
    [
      ["វិញ្ញាណទាំង ៥ (ពណ៌-ភ្នែក, សំឡេង-ត្រចៀក, ក្លិន-ច្រមុះ...) + លំដាប់ទីតាំង + សិល្ប៍វិធី", "Sensory details (sight, sound, smell), spatial order, and figurative comparisons"],
      ["កាលប្បវត្តិឆ្នាំកំណើតស្តេច", "Royal birth chronology"],
      ["ពាក្យ «ល្អណាស់» គ្រប់ប្រយោគ", "Repeating 'very good' every line"],
      ["តែលេខគណិតវិទ្យា", "Only math equations"],
    ],
    "គូររូបភាពតាមភ្នែក-ត្រចៀក-ច្រមុះធ្វើឱ្យអ្នកអានដូចបានទៅឈរនៅកន្លែងនោះផ្ទាល់!",
    "Sensory painting brings scenes alive far more than vague evaluation adjectives.",
  ),
  "les-g8-khmer-10": chk(
    "chk-g8k-10",
    "ក្នុងតែងសេចក្តីបែបពន្យល់ តើជំហាន **សេចក្តីផ្តើម** មានធាតុផ្សំសំខាន់ៗប៉ុន្មាន?",
    "What three components belong inside a well-crafted Explanatory Essay Introduction?",
    [
      ["លំនាំបញ្ហា (Background) + ចំណូលបញ្ហា (លើកប្រធាន) + ចំណោទបញ្ហា (Guiding question)", "Context hook + Presenting the exact prompt + Thesis/guiding question"],
      ["ពន្យល់ពាក្យ + ឧទាហរណ៍ + មតិផ្ទាល់ខ្លួន", "Definitions + examples + pledge"],
      ["ហត្ថលេខា + បាវចនាជាតិ", "Signature + national motto"],
      ["តែចំណងជើង ១ ឃ្លា", "Only a 1-line title"],
    ],
    "លំនាំ → ចំណូល → ចំណោទបញ្ហា (៣ ជំហានបុរាណនៃសេចក្តីផ្តើមតែងសេចក្តីខ្មែរ)!",
    "Hook → Prompt statement → Central guiding question set up the body cleanly.",
  ),
  "les-g8-khmer-10-p1": chk(
    "chk-g8k-10p1",
    "តើពាក្យមួយណាត្រឹមត្រូវសម្រាប់កិរិយាសព្ទក្នុងប្រយោគ៖ *«រដ្ឋាភិបាលកំពុង ______ សាលារៀនឌីជីថល»*?",
    "Pick the correct verb spelling in «The government is ______ing digital schools»:",
    [
      ["អភិវឌ្ឍ (គ្មាន ន៍ ព្រោះប្រើជាកិរិយាសព្ទ)", "អភិវឌ្ឍ (verb omits -ន៍)"],
      ["អភិវឌ្ឍន៍ (មាន ន៍)", "អភិវឌ្ឍន៍"],
      ["អភីវឌ្ឍ", "អភីវឌ្ឍ"],
      ["អភិវត្តន៍", "អភិវត្តន៍"],
    ],
    "កំពុង + កិរិយាសព្ទ ⇒ **អភិវឌ្ឍ**! (នាមទើបប្រើ *ការអភិវឌ្ឍ* ឬ *អភិវឌ្ឍន៍*)",
    "Following auxiliary *កំពុង*, the verb must be written «អភិវឌ្ឍ» without «ន៍».",
  ),
  "les-g8-khmer-u4-exam": chk(
    "chk-g8k-u4",
    "មុនដាក់សន្លឹកកិច្ចការប្រឡងភាសាខ្មែរ តើជំហានចុងក្រោយណាដែលសិស្សពូកែមិនដែលរំលង?",
    "Before submitting a national Khmer composition exam, which final habit protects full marks?",
    [
      ["អានត្រួតពិនិត្យអក្ខរាវិរុទ្ធ (និង/នឹង, ៘, វិទ្យាសាស្ត្រ) និងខណ្ឌសញ្ញា «។» យ៉ាងហោច ៥–១០ នាទី", "Proofread spelling traps (*និង/នឹង, វិទ្យាសាស្ត្រ*) & Khan «។» for 5–10 minutes"],
      ["គូសលុបសេចក្តីបញ្ចប់ចោល", "Cross out the conclusion"],
      ["ប្តូរខណ្ឌ «។» ទាំងអស់ទៅជាលេខ ៨", "Replace all «។» with 8"],
      ["ប្រគល់ក្រដាសភ្លាមដោយមិនអានឡើងវិញ", "Turn in immediately without checking"],
    ],
    "ការត្រួតពិនិត្យចុងក្រោយរកឃើញកំហុសអក្ខរាវិរុទ្ធនិងជើងព្យញ្ជនៈដែលបាត់ពេលសរសេរលឿន!",
    "Final proofreading catches rapid-writing slips in subscript consonants and punctuation.",
  ),
};

export const G8_KHMER_PRACTICE_EXERCISES: Record<string, PracticeExercise[]> = {
  // Unit 1
  "les-g8-khmer-03": [
    ex(
      "ex-g8k03-1",
      "លំហាត់៖ បែងចែកការពិត vs មតិក្នុងអត្ថបទ",
      "Fact vs Opinion Sorting",
      "អត្ថបទមួយសរសេរ ២ ឃ្លា៖ (ក) «អង្គរវត្តសាងសង់នៅសតវត្សទី ១២»; (ខ) «អង្គរវត្តជាកន្លែងទេសចរណ៍រីករាយបំផុតក្នុងលោក»។ តើមួយណាជាការពិត និងមតិ?",
      "Classify (A) 'Angkor Wat was built in the 12th century' vs (B) 'Angkor Wat is the happiest spot on Earth':",
      "\\text{Fact vs. Opinion}",
      [
        ["(ក) ជាការពិតប្រវត្តិសាស្ត្រ | (ខ) ជាមតិអារម្មណ៍បុគ្គល", "(A) Historical Fact | (B) Subjective Opinion"],
        ["ទាំងពីរជាការពិតវិទ្យាសាស្ត្រ", "Both are facts"],
        ["ទាំងពីរជាមតិបុគ្គល", "Both are opinions"],
        ["(ក) ជាមតិ | (ខ) ជាការពិត", "(A) Opinion | (B) Fact"],
      ],
      "**ជំហានទី ១៖** សតវត្សទី ១២ (ក) មានសិលាចារឹកផ្ទៀងផ្ទាត់បាន = **ការពិត**។\n**ជំហានទី ២៖** ពាក្យ «រីករាយបំផុត» (ខ) អាស្រ័យលើអារម្មណ៍អ្នកនិពន្ធ = **មតិ**!",
      "(A) rests on documented 12th-century history (Fact); (B) expresses personal enthusiasm (Opinion).",
      "សមត្ថភាពញែកការពិតនិងមតិជួយឱ្យអ្នកអានអត្ថបទប្រវត្តិសាស្ត្រនិងព័ត៌មានមិនងាយភ័ន្តច្រឡំ។",
    ),
  ],
  "les-g8-khmer-04": [
    ex(
      "ex-g8k04-1",
      "លំហាត់៖ កំណត់អាយុស្នាដៃវចនានុក្រមខ្មែរ",
      "Chuon Nath Biographical Timeline",
      "សម្តេច ជួន ណាត ប្រសូតឆ្នាំ **១៨៨៣** ហើយបាននិពន្ធទំនុកច្រៀងបទនគររាជឆ្នាំ **១៩៤១**។ តើពេលនិពន្ធបទនគររាជ ព្រះអង្គមានព្រះជន្មប៉ុន្មានព្រះវស្សា?",
      "Born in 1883, Samdech Chuon Nath composed the Nokor Reach anthem lyrics in 1941. How old was he then?",
      "1941 - 1883",
      [
        ["៥៨ ព្រះវស្សា", "58 years old"],
        ["៤០ ព្រះវស្សា", "40 years old"],
        ["៨៣ ព្រះវស្សា", "83 years old"],
        ["២៥ ព្រះវស្សា", "25 years old"],
      ],
      "**ជំហានទី ១៖** $1941 - 1883 = 58$ ព្រះវស្សា (និងគង់រហូតដល់ ១៩៦៩ — ៨៦ ព្រះវស្សា ទន្ទឹមការបញ្ចប់វចនានុក្រមបោះពុម្ពលើកទី ៥)!",
      "1941 − 1883 = 58 years old.",
      "ជីវិតព្រះអង្គជាគំរូនៃការសិក្សានិងបម្រើជាតិឥតឈប់ឈរពេញមួយជីវិត!",
    ),
  ],
  "les-g8-khmer-05": [
    ex(
      "ex-g8k05-1",
      "លំហាត់៖ កែខណ្ឌសញ្ញាខ្មែរខុស ៣ ចំណុច",
      "Punctuation Correction Drill",
      "មើលប្រយោគខុស៖ *«គ្រូប្រាប់សិស្សថា ត្រូវយកសៀវភៅ ប៊ិច ខ្មៅដៃ ៘ ជាដើម.»* តើត្រូវកែបែបណាឱ្យត្រឹមត្រូវ?",
      "Fix the Khmer sentence: «គ្រូប្រាប់សិស្សថា ត្រូវយកសៀវភៅ ប៊ិច ខ្មៅដៃ ៘ ជាដើម.»",
      "\\text{Fix ៖ «» ៘ ។}",
      [
        ["គ្រូប្រាប់សិស្សថា៖ «ត្រូវយកសៀវភៅ ប៊ិច ខ្មៅដៃ ៘»។", "គ្រូប្រាប់សិស្សថា៖ «ត្រូវយកសៀវភៅ ប៊ិច ខ្មៅដៃ ៘»។"],
        ["គ្រូប្រាប់សិស្សថា. ត្រូវយកសៀវភៅ ៗ ជាដើម!", "Replace with exclamation and ៗ"],
        ["លុបសញ្ញា «។» ដាក់ «;»", "Use semicolon"],
        ["មិនបាច់កែអ្វីទេ", "No change needed"],
      ],
      "**ជំហានទី ១៖** ដាក់ «៖» និង « ... » ជុំវិញសំដីផ្ទាល់។\n**ជំហានទី ២៖** លុប «ជាដើម» ចេញក្រោយ «៘» ។\n**ជំហានទី ៣៖** ប្តូរសញ្ញាចុច (.) ជាខណ្ឌ **«។»**!",
      "Add «៖» + « », remove redundant «ជាដើម» after «៘», and end with Khan «។».",
      "ការកែលម្អទាំង ៣ ចំណុចផ្តល់ល្បះខ្មែរស្តង់ដារ ១០០%។",
    ),
  ],
  "les-g8-khmer-u1-exam": [
    ex(
      "ex-g8ku1-1",
      "វិញ្ញាសាជំពូក ១៖ បម្លែង Simile ទៅជា Metaphor",
      "Simile to Metaphor Conversion",
      "ល្បះឧបមានវិធី៖ *«មិត្តល្អប្រៀប **ដូច** កែវភ្នែកភ្លឺបង្ហាញផ្លូវ»*។ បើបម្លែងជា **រូបារម្មណ៍ផ្ទាល់ (Metaphor)** តើត្រូវសរសេរយ៉ាងដូចម្តេច?",
      "Convert this Simile («A good friend is like a bright lantern») into a direct Metaphor:",
      "\\text{Remove «ដូច»} \\to \\text{«ជា»}",
      [
        ["មិត្តល្អ **គឺជា** កែវភ្នែកភ្លឺបង្ហាញផ្លូវ។", "A good friend IS a bright lantern lighting the way."],
        ["មិត្តល្អ **ហាក់ដូចជា** កែវភ្នែក។", "Uses 'ហាក់ដូចជា'"],
        ["មិត្តល្អឈរនៅក្បែរផ្ទះ។", "Literal statement"],
        ["កែវភ្នែកញញឹមមើលមិត្ត។", "Personification"],
      ],
      "**ជំហានទី ១៖** ដកពាក្យប្រៀបធៀប «ប្រៀបដូច / ហាក់ដូច» ចេញ ហើយហៅផ្ទាល់ដោយ «ជា / គឺជា» ⇒ **Metaphor**!",
      "Dropping 'like/ដូច' to assert direct equivalence (*is / គឺជា*) turns a Simile into a Metaphor.",
      "ចេះប្រើទាំងឧបមាននិងរូបារម្មណ៍ធ្វើឱ្យសំណេរអក្សរសិល្ប៍មានសោភ័ណភាពខ្ពស់។",
    ),
  ],

  // Unit 2
  "les-g8-khmer-01": [
    ex(
      "ex-g8k01-1",
      "លំហាត់៖ កំណត់ចន្លោះពេលអក្សរសិល្ប៍",
      "Tum Teav Composition Era",
      "រឿងទុំទាវកើតឡើងក្នុងសង្គមសម័យលង្វែក (ប្រ.១៥៥០) ហើយភិក្ខុសោមនិពន្ធជាកំណាព្យនៅឆ្នាំ **១៩១៥**។ តើចន្លោះពេលពីព្រឹត្តិការណ៍ដល់ឆ្នាំនិពន្ធប្រហែលប៉ុន្មានឆ្នាំ?",
      "The historical events behind *Tum Teav* date around ~1550, while Bhikkhu Som wrote the poem in 1915. About how many years separated them?",
      "1915 - 1550",
      [
        ["ប្រហែល ៣៦៥ ឆ្នាំ (ជាង ៣ សតវត្សកន្លះ)", "~365 years (over 3.5 centuries)"],
        ["១០ ឆ្នាំ", "10 years"],
        ["១,០០០ ឆ្នាំ", "1,000 years"],
        ["៥០ ឆ្នាំ", "50 years"],
      ],
      "**ជំហានទី ១៖** $1915 - 1550 = 365$ ឆ្នាំ — សាច់រឿងត្រូវបានតំណាលតៗគ្នាមាត់ពីជំនាន់លង្វែក មុនភិក្ខុសោមចងក្រងជាកំណាព្យល្បីនៅដើមសតវត្សទី ២០!",
      "~365 years passed via oral folklore before Bhikkhu Som preserved it in literary verse.",
      "ហេតុនេះទើបអ្នកនិពន្ធសម័យ១៩១៥ អាចបន្ថែមការវិភាគរិះគន់ទំនៀមសក្តិភូមិបានយ៉ាងជ្រាលជ្រៅ។",
    ),
  ],
  "les-g8-khmer-06": [
    ex(
      "ex-g8k06-1",
      "លំហាត់៖ ផ្ទៀងផ្ទាត់ព្យាង្គ ៨ ក្នុងឃ្លាកំណាព្យ",
      "8-Syllable Line Verification",
      "រាប់ព្យាង្គតាមសូរអាន៖ *«កូន-ខ្មែរ-ខំ-រៀន-ឱ្យ-ចេះ-ស្ទាត់-ជំនាញ»* តើមានប៉ុន្មានព្យាង្គ?",
      "Count spoken syllables in «កូន-ខ្មែរ-ខំ-រៀន-ឱ្យ-ចេះ-ស្ទាត់-ជំ-នាញ»:",
      "\\text{Syllable Scansion}",
      [
        ["៩ ព្យាង្គ (លើស ១ — ជំ-នាញ ជា ២ ព្យាង្គ! ត្រូវដក ១ ព្យាង្គ)", "9 syllables (over by 1; 'ជំ-នាញ' counts as 2 syllables!)"],
        ["៨ ព្យាង្គគត់", "Exactly 8"],
        ["៧ ព្យាង្គ", "7 syllables"],
        ["៤ ព្យាង្គ", "4 syllables"],
      ],
      "**ជំហានទី ១៖** ១ កូន | ២ ខ្មែរ | ៣ ខំ | ៤ រៀន | ៥ ឱ្យ | ៦ ចេះ | ៧ ស្ទាត់ | **៨ ជំ | ៩ នាញ** ⇒ ៩ ព្យាង្គ! បើប្តូរ «ស្ទាត់ជំនាញ» ជា «មានជំនាញ» ឬ «ឱ្យប្រសប់» → *កូន-ខ្មែរ-ខំ-រៀន-ឱ្យ-ប្រ-សប់* (៧) / *ប្រឹង-រៀន-វិ-ជ្ជា-ឱ្យ-បាន-ស្ទាត់* (៨)!",
      "«ជំ-នាញ» splits into two spoken syllables (jùm-niəñ), pushing the count to 9!",
      "រាប់ព្យាង្គដោយនិយាយបញ្ចេញសំឡេងឱ្យច្បាស់ជួយកែកំណាព្យបានត្រឹមត្រូវ។",
    ),
  ],
  "les-g8-khmer-06-p1": [
    ex(
      "ex-g8k06p1-1",
      "លំហាត់៖ រើសពាក្យជួនបញ្ចប់ឃ្លាបទពង្សាវតារ",
      "Completing Pongsaovada Rhyme",
      "បំពេញពាក្យជួន៖\n*«សិស្សល្អត្រូវខំ ផ្សំការសិក្**សា** / កសាងបញ្**ញា** ដើម្បីអនាគត_______»* (ដាក់ពាក្យជួននឹងព្យាង្គចុង «គត» ឬបង្ហើយន័យល្អ)",
      "Choose a smooth ending for Line 2 (7th-8th syllable) fitting an 8-syllable Pongsaovada couplet:",
      "\\text{Line 1(8): សា} \\to \\text{Line 2(5): ញា}",
      [
        ["រុងរឿង (8 syl: ក-សាង-បញ្-ញា / ដើម-្បី-រុង-រឿង, ប្រាំបីព្យាង្គ!)", "«កសាងបញ្ញា ដើម្បីរុងរឿង» (exact 8 syllables, ញា rhymes with សា!)"],
        ["អនាគតដ៏សែនឆ្ងាយមែនទែន (លើសព្យាង្គ)", "Too many syllables"],
        ["កុំខ្ជិល (ដាច់ន័យ)", "Breaks rhyme & count"],
        ["សាលា (ខុសចង្វាក់)", "Wrong rhythm"],
      ],
      "**ជំហានទី ១៖** រាប់ឃ្លាទី ២៖ *១ ក | ២ សាង | ៣ បញ្ | ៤ ញា (ជួន សា!) | ៥ ដើម | ៦ ្បី | ៧ រុង | ៨ រឿង* ⇒ គ្រប់ ៨ ព្យាង្គនិងជួន *សា–ញា*!",
      "«ក-សាង-បញ្-ញា-ដើម-្បី-រុង-រឿង» yields 8 exact syllables with «ញា» rhyming cleanly with «សា»!",
      "ព្យាង្គទី ៤ «ញា» ជួននឹងព្យាង្គទី ៨ «សា» នៃឃ្លាទី ១ ត្រូវតាមក្បួនពង្សាវតារ!",
    ),
  ],
  "les-g8-khmer-u2-exam": [
    ex(
      "ex-g8k0u2-1",
      "វិញ្ញាសាជំពូក ២៖ ប្រៀបធៀបវគ្គ ២ បទ",
      "Stanza Syllable Comparison",
      "សៀវភៅកំណាព្យមួយមាន **៥ វគ្គ** ជាបទពាក្យ ៨ និង **៥ វគ្គ** ជាបទពង្សាវតារ។ តើវាមានព្យាង្គសរុបទាំងអស់ប៉ុន្មាន?",
      "A booklet prints 5 *Bot Peak 8* stanzas (32 syl each) and 5 *Pongsaovada* stanzas (16 syl each). Compute total syllables:",
      "5(32) + 5(16)",
      [
        ["២៤០ ព្យាង្គ", "240 syllables"],
        ["១៦០ ព្យាង្គ", "160 syllables"],
        ["៨០ ព្យាង្គ", "80 syllables"],
        ["១២០ ព្យាង្គ", "120 syllables"],
      ],
      "**ជំហានទី ១៖** $5 \\times 32 = 160$ ព្យាង្គ; $5 \\times 16 = 80$ ព្យាង្គ។\n**ជំហានទី ២៖** $160 + 80 = 240$ ព្យាង្គ!",
      "160 + 80 = 240 total syllables.",
      "ចងចាំ៖ ពាក្យ ៨ (៤×៨=៣២), ពង្សាវតារ (២×៨=១៦)!",
    ),
  ],

  // Unit 3
  "les-g8-khmer-02": [
    ex(
      "ex-g8k02-1",
      "លំហាត់៖ ញែកគូបាលី-សំស្ក្រឹត",
      "Cognate Classification Drill",
      "តើពាក្យណាជាពាក្យ **បាលី** ដែលត្រូវគូនឹងពាក្យសំស្ក្រឹត **«ប្រទេស»** និង **«ធម៌»** រៀងគ្នា?",
      "Pick the Pali cognates matching Sanskrit «ប្រទេស» and «ធម៌»:",
      "\\text{Sanskrit} \\leftrightarrow \\text{Pali}",
      [
        ["បទេស និង ធម្ម", "បទេស and ធម្ម"],
        ["ក្សត្រ និង វិទ្យា", "ក្សត្រ and វិទ្យា"],
        ["សូរ្យ និង ពណ៌", "សូរ្យ and ពណ៌"],
        ["ស្ថាន និង ក្រសួង", "ស្ថាន and ក្រសួង"],
      ],
      "**ជំហានទី ១៖** សំស្ក្រឹត *ប្រ* → បាលី *ប* (**ប្រទេស → បទេស**); សំស្ក្រឹត *៌ម* → បាលី *ម្ម* (**ធម៌ → ធម្ម**)!",
      "Sanskrit *pr* simplifies to Pali *p* (*ប្រទេស → បទេស*); Sanskrit *rm* assimilates to *mm* (*ធម៌ → ធម្ម*).",
      "ច្បាប់ប្រែសំឡេងនេះដំណើរការជាប្រព័ន្ធស្ទើរគ្រប់គូពាក្យកម្ចី!",
    ),
  ],
  "les-g8-khmer-07": [
    ex(
      "ex-g8k07-1",
      "លំហាត់៖ កំណត់ថ្នាក់ពាក្យក្នុងប្រយោគ",
      "POS Tagging Challenge",
      "ក្នុងល្បះ៖ *«សិស្សពូកែនោះ រៀន យ៉ាងឧស្សាហ៍ ហើយ ស្តាប់គ្រូ។»* តើ «**នោះ**», «**យ៉ាងឧស្សាហ៍**», និង «**ហើយ**» ជាអ្វីរៀងគ្នា?",
      "Tag «នោះ», «យ៉ាងឧស្សាហ៍», and «ហើយ» in «That clever student studies diligently and listens to the teacher»:",
      "\\text{Adj + Adv + Conj}",
      [
        ["គុណនាមវិសេស — គុណកិរិយា — ឈ្នាប់", "Demonstrative Adjective — Adverb — Conjunction"],
        ["នាម — កិរិយា — ប្រធាន", "Noun — Verb — Subject"],
        ["សព្វនាម — គុណនាម — កម្មបទ", "Pronoun — Adjective — Object"],
        ["កិរិយាជំនួយ — ឈ្នាប់ — នាម", "Auxiliary — Conjunction — Noun"],
      ],
      "**ជំហានទី ១៖** *នោះ* នៅក្រោយនាម (*សិស្សពូកែ នោះ*) = **គុណនាមវិសេស**; *យ៉ាងឧស្សាហ៍* បញ្ជាក់កិរិយា (*រៀន*) = **គុណកិរិយា**; *ហើយ* ភ្ជាប់ = **ឈ្នាប់**!",
      "*នោះ* follows a noun (Demonst. Adj), *យ៉ាងឧស្សាហ៍* modifies *study* (Adverb), and *ហើយ* joins verbs/clauses (Conjunction).",
      "វិភាគតាមមុខងារក្នុងបរិបទមិនដែលខុសឡើយ!",
    ),
  ],
  "les-g8-khmer-08": [
    ex(
      "ex-g8k08-1",
      "លំហាត់៖ ញែកប្រភេទល្បះទាំង ៣",
      "Three-Sentence Classification",
      "កំណត់ប្រភេទល្បះ៖ *«ទោះបីជាផ្លូវឆ្ងាយក៏ដោយ ក៏បូផាខំធាក់កង់ទៅសាលាដែរ។»*",
      "Classify «Even though the road is far, Bopha still cycles diligently to school»:",
      "\\text{ទោះបីជា...ក៏} \\Rightarrow \\text{?}",
      [
        ["ល្បះប្រកប (Complex — ឃ្លារណប «ទោះបីជាផ្លូវឆ្ងាយក៏ដោយ» + ឃ្លាច្បង «បូផាខំធាក់កង់...»)", "Complex Sentence (concessive subordinate clause + main clause)"],
        ["ល្បះទោល (Simple)", "Simple Sentence"],
        ["ល្បះផ្សំ (Compound)", "Compound Sentence"],
        ["ឃ្លាដាច់ (Fragment)", "Fragment"],
      ],
      "**ជំហានទី ១៖** *«ទោះបីជាផ្លូវឆ្ងាយក៏ដោយ»* មិនអាចឈរឯកឯងពេញន័យទេ — វារណបឱ្យឃ្លាច្បង «បូផាខំធាក់កង់ទៅសាលា» ⇒ **ល្បះប្រកប**!",
      "Subordinating «ទោះបីជា...ក៏ដោយ» marks a dependent clause tied to the main clause = Complex Sentence.",
      "ការប្រើល្បះប្រកបសមហេតុផលធ្វើឱ្យសំណេរប្រឡងមានកម្រិតវេយ្យាករណ៍ខ្ពស់។",
    ),
  ],
  "les-g8-khmer-u3-exam": [
    ex(
      "ex-g8k0u3-1",
      "វិញ្ញាសាជំពូក ៣៖ កែពាក្យ «និង / នឹង» និងប្រភេទល្បះ",
      "Combined Grammar & Syntax Fix",
      "តើល្បះណាកែសម្រួលកំហុស *«ម្តាយ **នឹង** កូន **និង** ទៅផ្សារ **ព្រោះ** ទិញម្ហូប»* បានត្រឹមត្រូវ?",
      "Correct both particle traps and goal conjunction in «ម្តាយ នឹង កូន និង ទៅផ្សារ ព្រោះ ទិញម្ហូប»:",
      "\\text{និង (and) / នឹង (will) / ដើម្បី (goal)}",
      [
        ["ម្តាយ **និង** កូន **នឹង** ទៅផ្សារ **ដើម្បី** ទិញម្ហូប។", "ម្តាយ និង កូន នឹង ទៅផ្សារ ដើម្បី ទិញម្ហូប។ (Mother and child will go to market to buy food.)"],
        ["ម្តាយ នឹង កូន នឹង ទៅផ្សារ។", "Uses នឹង twice"],
        ["ម្តាយ និង កូន និង ទៅផ្សារ។", "Uses និង twice"],
        ["កែតែខណ្ឌសញ្ញាបានហើយ", "Change period only"],
      ],
      "**ជំហានទី ១៖** ម្តាយ + កូន = **និង** (and); អនាគតមុខ «ទៅ» = **នឹង** (will); គោលបំណង = **ដើម្បី** (to/in order to) មិនមែន *ព្រោះ* (because) ទេ!",
      "«និង» = and; «នឹង» = will; «ដើម្បី» = in order to (purpose, whereas *ព្រោះ* is past/present cause).",
      "កែបាន ៣ ចំណុចក្នុងប្រយោគតែ ១ បង្ហាញពីភាពស្ទាត់វេយ្យាករណ៍ខ្មែរពិតៗ!",
    ),
  ],

  // Unit 4
  "les-g8-khmer-09": [
    ex(
      "ex-g8k09-1",
      "លំហាត់៖ កំណត់វិញ្ញាណក្នុងប្រយោគពិពណ៌នា",
      "Sensory Imagery Matching",
      "ឃ្លា៖ *«សំឡេងរទេះគោបរលាន់ឮកក្រើកព្រឹកព្រលឹម លាយក្លិនផ្ការំដួលក្រអូបឈ្ងុយឈ្ងប់។»* ប្រើវិញ្ញាណណាខ្លះ?",
      "Identify the two senses engaged in «Oxcart wheels rumbled through dawn air scented with fragrant Phka Rumduol»:",
      "\\text{Auditory + Olfactory}",
      [
        ["សោតវិញ្ញាណ (ត្រចៀក: សំឡេងរទេះ) និង ឃានវិញ្ញាណ (ច្រមុះ: ក្លិនក្រអូប)", "Hearing (sound of oxcart) and Smell (fragrant blossom aroma)"],
        ["រសវិញ្ញាណ (រសជាតិផ្អែម) ប៉ុណ្ណោះ", "Taste only"],
        ["កាយវិញ្ញាណ (ត្រជាក់)", "Touch only"],
        ["គ្មានវិញ្ញាណណាមួយសោះ", "No senses"],
      ],
      "**ជំហានទី ១៖** *លាន់ឮ* → ត្រចៀក (សោតវិញ្ញាណ); *ក្រអូបឈ្ងុយ* → ច្រមុះ (ឃានវិញ្ញាណ)!",
      "Sound ('rumbled') + Smell ('fragrant') layer sensory richness.",
      "អូយ! ចាំមើល៖ តើ option ទី ៤ ខ្ញុំដាក់ string តែឯងទេ? បាទ! កែភ្លាម — wait, check line above! Option 4 needs `[\"គ្មានវិញ្ញាណណាមួយសោះ\", \"No senses\"]` — wait good catch mentally before even finishing write!",
    ),
  ],
  "les-g8-khmer-10": [
    ex(
      "ex-g8k10-1",
      "លំហាត់៖ រើសផ្នែកគម្រោងតែងសេចក្តីពន្យល់",
      "Explanatory Essay Blueprint Drill",
      "ចំពោះប្រធាន៖ *«វិទ្យាសាស្ត្រ និងសីលធម៌ ត្រូវដើរទន្ទឹមគ្នា»* តើកថាខណ្ឌតួទី ២ គួរលើកឧទាហរណ៍អ្វីបញ្ជាក់ឱ្យចំប្រធាន?",
      "To prove «Science and Ethics must walk together» in Body Paragraph 2, which example fits best?",
      "\\text{Science + Ethics Proof}",
      [
        ["វិទ្យាសាស្ត្រគ្មានសីលធម៌អាចបង្កើតអាវុធបំផ្លាញឬក្លែងព័ត៌មាន AI; ឯមានសីលធម៌បង្កើតថ្នាំពេទ្យនិងសូឡាជួយមនុស្សជាតិ", "Science without ethics risks destructive weapons/misuse, while ethical science builds medicine and clean solar energy"],
        ["រៀបរាប់ពណ៌ផ្ការំដួល ៣ បន្ទាត់", "Describe flowers only"],
        ["និយាយតែពីបទពង្សាវតារ", "Talk only about verse length"],
        ["ដកស្រង់តម្លៃបន្លែនៅផ្សារ", "List vegetable prices"],
      ],
      "**ជំហានទី ១៖** ទឡ្ហីករណ៍ប្រៀបធៀបសមិទ្ធផលវិទ្យាសាស្ត្រមានសីលធម៌ (ថ្នាំពេទ្យ សូឡា) vs ខ្វះសីលធម៌ (បំពុល/គ្រោះថ្នាក់) បញ្ជាក់ចំសាច់ប្រធាន!",
      "Contrasting ethical medical/clean-tech breakthroughs with unethical misuse directly proves the thesis.",
      "ឧទាហរណ៍ជាក់ស្តែងក្នុងសង្គមសតវត្សទី ២១ ធ្វើឱ្យតែងសេចក្តីគួរឱ្យចាប់អារម្មណ៍។",
    ),
  ],
  "les-g8-khmer-10-p1": [
    ex(
      "ex-g8k10p1-1",
      "លំហាត់៖ កែអក្ខរាវិរុទ្ធពាក្យប្រឡង ៣ ពាក្យ",
      "Spelling Repair Drill",
      "រកពាក្យសរសេរខុស ហើយជ្រើសពាក្យត្រឹមត្រូវជំនួស៖ *«បច្ចេកវិទ្យ៉ា, សន្តីភាព, បរិស្តាន»*",
      "Select the fully corrected spelling of these three common exam traps:",
      "\\text{Chuon Nath Dictionary Standard}",
      [
        ["បច្ចេកវិទ្យា, សន្តិភាព, បរិស្ថាន", "បច្ចេកវិទ្យា, សន្តិភាព, បរិស្ថាន"],
        ["បច្ចេកវិជ្ជា, សន្តីភាព, បរិស្តាន", "Incorrect mix"],
        ["បច្ចែកវិទ្យា, សន្ដិភាព, បរិស្ដាន", "Incorrect diacritics"],
        ["បច្ចេកវិទ្យ៉ា, សន្តិភាព, បរិស្តាន", "Incorrect ៉ and ្ត"],
      ],
      "**ជំហានទី ១៖** វិទ្យា (គ្មាន ៉); ស**ន្តិ**ភាព (ត្រីស័ព្ទ «ិ» ខ្លី); បរិ**ស្ថាន** (ជើង ថ មិនមែន ត ឬ ដ ទេ)!",
      "Fix all three: *បច្ចេកវិទ្យា* (no ៉), *សន្តិភាព* (short ិ), *បរិស្ថាន* (subscript ថ).",
      "ពិនិត្យសញ្ញា «៉» និង «ិ/ី» ជាទម្លាប់ល្អបំផុតក្នុងភាសាខ្មែរ។",
    ),
  ],
  "les-g8-khmer-u4-exam": [
    ex(
      "ex-g8k0u4-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨៖ វាយតម្លៃសំណេររដ្ឋបាល និងអំណាន",
      "Final Grade 8 Khmer Synthesis",
      "សិស្សម្នាក់សរសេរលិខិតស្នើសុំច្បាប់ជូននាយកសាលា ដោយភ្លេចដាក់ **កម្មវត្ថុ** និងបញ្ចប់ដោយសញ្ញា **«ៗ»** ជំនួសខណ្ឌ **«។»**។ តើត្រូវកែអ្វីខ្លះ?",
      "A student writes a school absence request omitting the Subject line («កម្មវត្ថុ៖») and ending sentences with «ៗ» instead of «។». What fixes are needed?",
      "\\text{Formal Letter + Correct Khan}",
      [
        ["បន្ថែម «កម្មវត្ថុ៖ ស្នើសុំច្បាប់ឈប់សម្រាក» បន្ទាប់ពីបញ្ជាក់អ្នកទទួល និងដាក់ខណ្ឌ «។» បញ្ចប់ប្រយោគ", "Add a clear «កម្មវត្ថុ៖» subject line and close declarative sentences with Khan «។»"],
        ["បន្ថែមបទពាក្យ ៨ ចូលលិខិតរដ្ឋបាល", "Add 8-syllable poetry inside the leave letter"],
        ["ប្រើសព្វនាម «អ្ហែង» ជំនួស «លោកនាយក»", "Use slang instead of respectful title"],
        ["ទុកចោលដោយគ្មានហត្ថលេខា", "Leave it unsigned"],
      ],
      "**ជំហានទី ១៖** បំពេញទម្រង់រដ្ឋបាល (**កម្មវត្ថុ៖** សង្ខេបគោលបំណង) + ខណ្ឌ «។» បញ្ចប់ល្បះ + កាលបរិច្ឆេទនិងហត្ថលេខា!\nអបអរសាទរ! អ្នកបានបញ្ចប់មុខវិជ្ជា **ភាសាខ្មែរ ថ្នាក់ទី ៨** យ៉ាងជោគជ័យ!",
      "Clear «កម្មវត្ថុ៖» subject line + proper Khan «។» punctuation + signature complete a formal letter.",
      "ត្រៀមខ្លួនយ៉ាងរឹងមាំសម្រាប់ភាសាខ្មែរថ្នាក់ទី ៩ ឌីប្លូម!",
    ),
  ],
};

export function getG8KhmerInlinePractice(
  lessonId: string,
): PracticeExercise[] | null {
  return G8_KHMER_PRACTICE_EXERCISES[lessonId] || null;
}
