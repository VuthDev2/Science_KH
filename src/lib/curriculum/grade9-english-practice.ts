import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G9_ENGLISH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g9-eng-01": chk(
    "g9eng01-chk",
    "បំពេញ Passive Modal៖ All glass bottles ___ cleanly before recycling.",
    "Complete the modal passive: 'All glass bottles ___ cleanly before recycling.'",
    [
      ["must be washed", "must be washed"],
      ["must washed", "must washed"],
      ["must be wash", "must be wash"],
      ["must washing", "must washing"],
    ],
    "Modal Passive ត្រូវមានទម្រង់ Modal + be + V3 (must be washed)។",
    "Modal passive syntax requires 'modal + be + V3' ('must be washed')."
  ),
  "les-g9-eng-03": chk(
    "g9eng03-chk",
    "រើសកាលត្រឹមត្រូវ៖ 'I ___ that museum three years ago, and I ___ back since then.'",
    "Choose the right verb pair: 'I ___ that museum three years ago, and I ___ back since then.'",
    [
      ["visited / haven't been", "visited / haven't been"],
      ["have visited / wasn't", "have visited / wasn't"],
      ["visit / didn't go", "visit / didn't go"],
      ["visited / didn't been", "visited / didn't been"],
    ],
    "'three years ago' → Past Simple (visited); 'since then' → Present Perfect (haven't been)។",
    "Finished timestamp 'ago' takes Past Simple; 'since then' takes Present Perfect."
  ),
  "les-g9-eng-04": chk(
    "g9eng04-chk",
    "បំពេញល្បះលក្ខខណ្ឌ Type 2៖ 'If I ___ fluent Japanese, I would apply for that scholarship.'",
    "Complete the Type 2 Conditional: 'If I ___ fluent Japanese, I would apply for that scholarship.'",
    [
      ["spoke", "spoke"],
      ["speak", "speak"],
      ["will speak", "will speak"],
      ["would speak", "would speak"],
    ],
    "ឃ្លា 'would apply' បង្ហាញ Type 2 Conditional ដូច្នេះក្នុង If-clause ប្រើ Past Simple (spoke)។",
    "'would apply' signals Second Conditional, requiring Past Simple ('spoke') in the if-clause."
  ),
  "les-g9-eng-u1-exam": chk(
    "g9engu1-chk",
    "បំពេញ Reported Speech: Nita told Dara, 'I am busy today.' → Nita told Dara she ___ busy ___.",
    "Report Nita's words: 'Nita told Dara, \"I am busy today.\" → Nita told Dara she ___ busy ___.'",
    [
      ["was / that day", "was / that day"],
      ["is / today", "is / today"],
      ["were / tomorrow", "were / tomorrow"],
      ["has been / that day", "has been / that day"],
    ],
    "កិរិយារាយការណ៍អតីត 'told' ធ្វើឱ្យ am → was និង today → that day។",
    "Past reporting verb 'told' shifts 'am → was' and 'today → that day'."
  ),
  "les-g9-eng-05": chk(
    "g9eng05-chk",
    "រើសពាក្យត្រឹមត្រូវ៖ 'Do not add ___ sugar to your tea; drink ___ clean boiled water instead.'",
    "Choose quantifiers: 'Do not add ___ sugar to your tea; drink ___ clean boiled water instead.'",
    [
      ["too much / enough", "too much / enough"],
      ["too many / a few", "too many / a few"],
      ["many / many", "many / many"],
      ["too few / much", "too few / much"],
    ],
    "sugar និង water ជានាមរាប់មិនបាន ដូច្នេះប្រើ too much + sugar និង enough + water (មុននាម)។",
    "Use 'too much' for uncountable 'sugar' and 'enough' directly before noun 'water'."
  ),
  "les-g9-eng-06": chk(
    "g9eng06-chk",
    "ក្នុងអំណានវិញ្ញាសាឌីប្លូម តើ 'Scanning' មានគោលដៅធ្វើអ្វី?",
    "During a Brevet reading exam, what is the specific purpose of 'Scanning'?",
    [
      ["រកព័ត៌មានជាក់លាក់ (កាលបរិច្ឆេទ ឈ្មោះ ចំនួន) យ៉ាងរហ័ស", "Rapidly locating targeted facts like dates, names, or numbers"],
      ["ទន្ទេញអត្ថបទទាំងមូលពីពាក្យដំបូងដល់ចប់", "Memorizing every single sentence word-for-word"],
      ["ប្តូរអត្ថន័យអត្ថបទតាមគំនិតផ្ទាល់ខ្លួន", "Inventing claims outside the passage"],
      ["ពិនិត្យវណ្ណយុត្តិតែមួយមុខ", "Counting punctuation marks"],
    ],
    "Scanning រកព័ត៌មានជាក់លាក់រហ័ស ឯ Skimming រកគំនិតរួមនៃអត្ថបទ។",
    "Scanning retrieves concrete details; skimming identifies overall themes."
  ),
  "les-g9-eng-07": chk(
    "g9eng07-chk",
    "បំពេញទម្រង់ត្រឹមត្រូវ៖ 'My sister is afraid ___ speaking in public, but she works ___ to improve.'",
    "Complete both blanks: 'My sister is afraid ___ speaking in public, but she works ___ to improve.'",
    [
      ["of / hard", "of / hard"],
      ["with / hardly", "with / hardly"],
      ["at / hard", "at / hard"],
      ["for / harderly", "for / harderly"],
    ],
    "afraid of (+ V-ing); និង works hard (ខិតខំប្រឹងប្រែង) មិនមែន hardly (ស្ទើរតែមិន) ទេ។",
    "'afraid of' collocates with gerunds, and adverb 'hard' means diligently."
  ),
  "les-g9-eng-u2-exam": chk(
    "g9engu2-chk",
    "បំពេញ Word Family៖ 'Reforestation brings long-term ___ benefits to the community.'",
    "Choose the word form: 'Reforestation brings long-term ___ benefits to the community.'",
    [
      ["environmental", "environmental"],
      ["environment", "environment"],
      ["environmentally", "environmentally"],
      ["environments", "environments"],
    ],
    "ត្រូវការ Adjective មកពង្រីកន័យឱ្យនាម 'benefits' → environmental។",
    "Place adjective 'environmental' before the plural noun 'benefits'."
  ),
  "les-g9-eng-02": chk(
    "g9eng02-chk",
    "រើសឈ្នាប់ភ្ជាប់គំនិតត្រឹមត្រូវ៖ '___ the heavy traffic, our team arrived on time.'",
    "Select the valid linker: '___ the heavy traffic, our team arrived on time.'",
    [
      ["In spite of", "In spite of"],
      ["Although", "Although"],
      ["Even though", "Even though"],
      ["Because", "Because"],
    ],
    "'the heavy traffic' ជាកន្សោមនាម ត្រូវប្រើ In spite of / Despite (មិនប្រើ Although + Noun ទេ)។",
    "'In spite of' and 'Despite' accept noun phrases like 'the heavy traffic'."
  ),
  "les-g9-eng-08": chk(
    "g9eng08-chk",
    "រកកំហុសក្នុងល្បះ៖ 'Neither my brother nor my classmates enjoys waking up at 5:00 a.m.'",
    "Spot the error in: 'Neither my brother nor my classmates enjoys waking up at 5:00 a.m.'",
    [
      ["'enjoys' គួរកែទៅជា 'enjoy' ដើម្បីត្រូវតាម 'classmates'", "'enjoys' should be 'enjoy' to match nearest plural subject 'classmates'"],
      ["'waking' គួរកែទៅជា 'to wake'", "'waking' should be 'to wake'"],
      ["'Neither' គួរកែទៅជា 'Either'", "'Neither' should be 'Either'"],
      ["'at' គួរកែទៅជា 'on'", "'at' should be 'on'"],
    ],
    "ជាមួយ 'Neither A nor B', កិរិយាសព្ទស្របតាមប្រធានជិតបំផុត B (classmates → enjoy)។",
    "With 'Neither A nor B', the verb agrees with the closer subject ('classmates' → 'enjoy')."
  ),
  "les-g9-eng-02-p1": chk(
    "g9engp1-chk",
    "បម្លែងល្បះ៖ 'The tea was too hot for Sokha to drink.' →",
    "Rewrite equivalently: 'The tea was too hot for Sokha to drink.' →",
    [
      ["The tea was so hot that Sokha couldn't drink it.", "The tea was so hot that Sokha couldn't drink it."],
      ["The tea was so hot that Sokha could drink it.", "The tea was so hot that Sokha could drink it."],
      ["The tea is so hot that Sokha can't drink.", "The tea is so hot that Sokha can't drink."],
      ["The tea was enough hot for Sokha drinking.", "The tea was enough hot for Sokha drinking."],
    ],
    "was + too hot + to V → was + so hot + that + couldn't + drink + it (រក្សាកាលអតីត និងកម្មបទ it)។",
    "Keep past tense ('couldn't') and restore the pronoun object 'it' after 'drink'."
  ),
  "les-g9-eng-u3-exam": chk(
    "g9engu3-chk",
    "ប្រយោគណាមួយត្រឹមត្រូវឥតខ្ចោះសម្រាប់វិញ្ញាសាឌីប្លូម?",
    "Which sentence is completely error-free for a Grade 9 Brevet exam paper?",
    [
      ["Everyone is looking forward to celebrating Khmer New Year together.", "Everyone is looking forward to celebrating Khmer New Year together."],
      ["Everyone are looking forward to celebrate Khmer New Year together.", "Everyone are looking forward to celebrate Khmer New Year together."],
      ["Although Everyone was busy, but they joined the festival.", "Although Everyone was busy, but they joined the festival."],
      ["Everyone enjoyed to celebrate Khmer New Year yesterday.", "Everyone enjoyed to celebrate Khmer New Year yesterday."],
    ],
    "Everyone + is (ឯកវចនៈ) + look forward to + V-ing (celebrating) ត្រឹមត្រូវ 100%។",
    "'Everyone' takes singular 'is', and 'look forward to' takes gerund 'celebrating'."
  ),
  "les-g9-eng-09": chk(
    "g9eng09-chk",
    "បំពេញល្បះ៖ 'Vuthy ___ go fishing this Sunday, or he ___ stay home if it rains.'",
    "Complete: 'Vuthy ___ go fishing this Sunday, or he ___ stay home if it rains.'",
    [
      ["might / might", "might / might"],
      ["mights / might not", "mights / might not"],
      ["might to / might", "might to / might"],
      ["is might / might", "is might / might"],
    ],
    "**might** មិនថែម -s និងមិនប្រើ to ឡើយ (*might go / might stay*)។",
    "Modal 'might' never takes -s or 'to'."
  ),
  "les-g9-eng-10": chk(
    "g9eng10-chk",
    "បំពេញរឿងនិទាន៖ 'Hansel and Gretel ___ through the forest when they ___ a sweet cottage.'",
    "Complete: 'Hansel and Gretel ___ through the forest when they ___ a sweet cottage.'",
    [
      ["were walking / saw", "were walking / saw"],
      ["walked / were seeing", "walked / were seeing"],
      ["was walking / saw", "was walking / saw"],
      ["were walking / see", "were walking / see"],
    ],
    "សកម្មភាពវែងកំពុងកើត (ពហុវចនៈ) → **were walking**; សកម្មភាពកាត់ → **saw**។",
    "Plural ongoing past -> were walking; interrupting action -> saw."
  ),
  "les-g9-eng-11": chk(
    "g9eng11-chk",
    "បំពេញ៖ 'Did your grandparents ___ celebrate Pchum Ben in this pagoda?'",
    "Complete: 'Did your grandparents ___ celebrate Pchum Ben in this pagoda?'",
    [
      ["use to", "use to"],
      ["used to", "used to"],
      ["using to", "using to"],
      ["uses to", "uses to"],
    ],
    "ក្រោយ **Did** ត្រូវប្រើ **use to** (គ្មាន -d)។",
    "After 'Did', revert to base 'use to'."
  ),
  "les-g9-eng-12": chk(
    "g9eng12-chk",
    "បំពេញ៖ 'If we ___ the Cardamom Mountains, rare wildlife ___ safe.'",
    "Complete: 'If we ___ the Cardamom Mountains, rare wildlife ___ safe.'",
    [
      ["protect / will stay", "protect / will stay"],
      ["will protect / stays", "will protect / stays"],
      ["protected / will stay", "protected / will stay"],
      ["protecting / will stay", "protecting / will stay"],
    ],
    "First Conditional: If + Present Simple (**protect**), **will + V1 (will stay)**។",
    "First Conditional: If + Present Simple, will + base verb."
  ),
};

const RAW_G9_ENGLISH_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g9-eng-01": [
    ex(
      "ex-g9-eng-01-1",
      "បម្លែង Active ទៅ Passive Voice គ្រប់កាល",
      "Active-to-Passive Conversion Drill",
      "បម្លែងល្បះនេះទៅជា Passive Voice៖ 'The Grade 9 students organized a tree-planting campaign yesterday.'",
      "Convert into Passive Voice: 'The Grade 9 students organized a tree-planting campaign yesterday.'",
      "Object + was/were + V3 + (by Agent)",
      [
        ["A tree-planting campaign was organized by the Grade 9 students yesterday.", "A tree-planting campaign was organized by the Grade 9 students yesterday."],
        ["A tree-planting campaign were organized yesterday.", "A tree-planting campaign were organized yesterday."],
        ["A tree-planting campaign is organized yesterday.", "A tree-planting campaign is organized yesterday."],
        ["A tree-planting campaign organized by the students.", "A tree-planting campaign organized by the students."],
      ],
      "ប្រធានថ្មី 'A tree-planting campaign' ជាឯកវចនៈ + 'yesterday' (Past) → 'was organized'។",
      "Singular object + past tense marker 'yesterday' yields 'was organized'.",
      "ពិនិត្យកាល (yesterday → was) និងឯកវចនៈ/ពហុវចនៈមុនសរសេរ!"
    ),
  ],
  "les-g9-eng-03": [
    ex(
      "ex-g9-eng-03-1",
      "ជ្រើសកាល Present Perfect vs Past Simple",
      "Present Perfect vs Past Simple Drill",
      "បំពេញចន្លោះទាំង ២៖ 'Dara ___ his bicycle two days ago, so he ___ to school on foot since Tuesday.'",
      "Fill in both verbs: 'Dara ___ his bicycle two days ago, so he ___ to school on foot since Tuesday.'",
      "ago → Past Simple (V2) | since → Present Perfect (have/has + V3)",
      [
        ["broke / has walked", "broke / has walked"],
        ["has broken / walked", "has broken / walked"],
        ["broke / walked", "broke / walked"],
        ["breaks / is walking", "breaks / is walking"],
      ],
      "'two days ago' ជាពេលអតីតដាច់ (broke); 'since Tuesday' ភ្ជាប់ដល់បច្ចុប្បន្ន (has walked)។",
      "'two days ago' requires Past Simple ('broke'), whereas 'since Tuesday' requires Present Perfect ('has walked').",
      "ago/yesterday/last = V2; since/for + ចាប់ពីអតីតដល់ឥឡូវ = has/have + V3!"
    ),
  ],
  "les-g9-eng-04": [
    ex(
      "ex-g9-eng-04-1",
      "បម្លែង Conditionals & Relative Clauses",
      "Conditionals & Relative Pronouns Practice",
      "ភ្ជាប់ល្បះទាំង ២ ដោយ Relative Pronoun: 'I admire the doctor. Her clinic serves rural patients free of charge.'",
      "Combine using a Relative Pronoun: 'I admire the doctor. Her clinic serves rural patients free of charge.'",
      "Possessive 'her clinic' → whose clinic",
      [
        ["I admire the doctor whose clinic serves rural patients free of charge.", "I admire the doctor whose clinic serves rural patients free of charge."],
        ["I admire the doctor who clinic serves rural patients.", "I admire the doctor who clinic serves rural patients."],
        ["I admire the doctor where clinic serves rural patients.", "I admire the doctor where clinic serves rural patients."],
        ["I admire the doctor which her clinic serves rural patients.", "I admire the doctor which her clinic serves rural patients."],
      ],
      "'Her clinic' បង្ហាញកម្មសិទ្ធិ ដូច្នេះជំនួស 'Her' ដោយ 'whose' (whose clinic)។",
      "Replace possessive 'Her' directly with possessive relative pronoun 'whose'.",
      "កាលណាជំនួស his/her/their + Noun ត្រូវប្រើ 'whose' + Noun!"
    ),
  ],
  "les-g9-eng-u1-exam": [
    ex(
      "ex-g9-eng-u1-1",
      "ត្រួតពិនិត្យវេយ្យាករណ៍ជំពូកទី ១",
      "Unit 1 Grammar Diagnostic",
      "ស្វែងរកល្បះដែលគ្មានកំហុសវេយ្យាករណ៍ណាមួយ៖",
      "Select the sentence that contains zero grammar errors:",
      "Check Modals, Passive, Conditionals & Reported Speech",
      [
        ["If we save clean water today, future villages will avoid droughts.", "If we save clean water today, future villages will avoid droughts."],
        ["She asked me where did I buy my dictionary.", "She asked me where did I buy my dictionary."],
        ["Must you to wear a helmet when riding a motorbike?", "Must you to wear a helmet when riding a motorbike?"],
        ["Rice are grown across Battambang provinces.", "Rice are grown across Battambang provinces."],
      ],
      "ល្បះទី ១ ជា Type 1 Conditional ត្រឹមត្រូវ (If + V1, will V0); ល្បះផ្សេងទៀតខុស Indirect did, Must + to, និង uncountable Rice + are។",
      "Only option 1 follows clean Type 1 Conditional syntax without auxiliary inversion, modal 'to', or verb disagreement.",
      "ត្រួតពិនិត្យពាក្យជំនួយ (did, to, are) ជាប់ប្រធាន និង Modal ជានិច្ច!"
    ),
  ],
  "les-g9-eng-05": [
    ex(
      "ex-g9-eng-05-1",
      "បំពេញពាក្យសុខភាព និង Quantifiers",
      "Health Advice & Quantifier Drill",
      "បំពេញកិច្ចសន្ទនាពេទ្យ៖ 'To recover quickly, you had better ___ more fruit and avoid ___ stress before bed.'",
      "Complete the health dialogue: 'To recover quickly, you had better ___ more fruit and avoid ___ stress before bed.'",
      "had better + V0 | avoid + too much + uncountable",
      [
        ["eat / too much", "eat / too much"],
        ["to eat / too many", "to eat / too many"],
        ["eating / many", "eating / many"],
        ["eat / a few", "eat / a few"],
      ],
      "had better + V0 (eat) និង stress ជានាមរាប់មិនបាន (too much stress)។",
      "Use bare infinitive 'eat' after 'had better', and 'too much' for uncountable 'stress'.",
      "had better + V0 មិនដាក់ to; uncountable → too much!"
    ),
  ],
  "les-g9-eng-06": [
    ex(
      "ex-g9-eng-06-1",
      "វិភាគអំណានខ្លី និង Reference Word",
      "Mini-Passage Reading & Reference Drill",
      "អានឃ្លា៖ 'Volunteers collected 400 kg of plastic bags near Tonle Sap Lake. They transported the waste to a recycling plant so it wouldn't pollute fishing waters.' តើ 'it' សំដៅលើអ្វី?",
      "Read: 'Volunteers collected 400 kg of plastic bags near Tonle Sap Lake. They transported the waste to a recycling plant so it wouldn't pollute fishing waters.' What does 'it' refer to?",
      "Check singular antecedent matching 'pollute fishing waters'",
      [
        ["the waste", "the waste"],
        ["Volunteers", "Volunteers"],
        ["fishing waters", "fishing waters"],
        ["recycling plant", "recycling plant"],
      ],
      "នៅក្នុងប្រយោគទី ២, 'the waste' ជានាមឯកវចនៈរាប់មិនបានដែលអាចបំពុលទឹកនេសាទ ដូច្នេះ 'it' សំដៅលើ 'the waste'។",
      "'the waste' is the singular uncountable noun in sentence 2 capable of polluting fishing waters.",
      "ពិនិត្យទាំងវចនៈ (ឯកវចនៈ it vs ពហុវចនៈ they) និងអត្ថន័យតក្កវិជ្ជា!"
    ),
  ],
  "les-g9-eng-07": [
    ex(
      "ex-g9-eng-07-1",
      "បំពេញ Cloze Test (Prepositions & Word Forms)",
      "Cloze Lexis & Word Family Drill",
      "បំពេញចន្លោះទាំង ៣៖ 'Our class arrives ___ 7:00 a.m. ___ Fridays because we are enthusiastic ___ learning robotics.'",
      "Fill in all three blanks: 'Our class arrives ___ 7:00 a.m. ___ Fridays because we are enthusiastic ___ learning robotics.'",
      "at + hour | on + day | enthusiastic about + V-ing",
      [
        ["at / on / about", "at / on / about"],
        ["on / at / in", "on / at / in"],
        ["in / on / for", "in / on / for"],
        ["at / in / with", "at / in / with"],
      ],
      "at 7:00 a.m. (ម៉ោង), on Fridays (ថ្ងៃ), enthusiastic about (+ learning)។",
      "Pair 'at' + clock time, 'on' + weekday, and 'enthusiastic about' + gerund.",
      "នៅពេលឃើញ V-ing ក្រោយចន្លោះ ត្រូវគិតភ្លាមរក Preposition (about, in, at, of)!"
    ),
  ],
  "les-g9-eng-u2-exam": [
    ex(
      "ex-g9-eng-u2-1",
      "លំហាត់សំយោគអំណាន និង Cloze",
      "Unit 2 Reading & Lexis Synthesis",
      "ប្រសិនបើអត្ថបទសរសេរថា 'Tourism jobs grew rapidly in Battambang, though keeping heritage buildings intact remains challenging.' តើសំណួរអានណាឆ្លើយថា TRUE?",
      "Text: 'Tourism jobs grew rapidly in Battambang, though keeping heritage buildings intact remains challenging.' Which statement is TRUE?",
      "Match paraphrased passage facts carefully",
      [
        ["សេដ្ឋកិច្ចទេសចរណ៍បង្កើតការងារច្រើន ប៉ុន្តែការអភិរក្សសំណង់បេតិកភណ្ឌនៅតែមានបញ្ហាប្រឈម", "Tourism expanded employment, yet preserving historic buildings remains difficult"],
        ["បាត់ដំបងគ្មានភ្ញៀវទេសចរទាល់តែសោះ", "Battambang attracts zero tourists"],
        ["សំណង់បេតិកភណ្ឌទាំងអស់ត្រូវបានរុះរើរួចហើយ", "All heritage buildings have been demolished"],
        ["ការងារទេសចរណ៍ថយចុះយ៉ាងខ្លាំង", "Tourism employment collapsed sharply"],
      ],
      "challenging = difficult; intact/preserving = keeping intact; grew rapidly = expanded។",
      "'grew rapidly' paraphrases 'expanded', and 'challenging' paraphrases 'difficult'.",
      "រកគូ Synonym រវាងអត្ថបទ និងសំណួរប្រឡង!"
    ),
  ],
  "les-g9-eng-02": [
    ex(
      "ex-g9-eng-02-1",
      "ជ្រើសប្រយោគ Topic Sentence និង Connectors",
      "Paragraph Cohesion & Connector Drill",
      "កថាខណ្ឌមួយពិភាក្សាអំពីគុណសម្បត្តិនៃបណ្ណាល័យសាលា។ តើប្រយោគណាសមជា Topic Sentence ល្អបំផុត?",
      "Which sentence serves as the strongest Topic Sentence for a paragraph about a school library?",
      "Topic + Clear Controlling Idea",
      [
        ["A quiet school library plays a vital role in improving students' study habits and exam success.", "A quiet school library plays a vital role in improving students' study habits and exam success."],
        ["Our school has twelve mango trees near the gate.", "Our school has twelve mango trees near the gate."],
        ["Yesterday I borrowed a blue pen.", "Yesterday I borrowed a blue pen."],
        ["In conclusion, libraries are everywhere.", "In conclusion, libraries are everywhere."],
      ],
      "Topic Sentence ល្អត្រូវកំណត់ប្រធានបទ ('school library') និងគំនិតគ្រប់គ្រង ('improving study habits and exam success')។",
      "A clear Topic Sentence introduces the subject and previews the controlling points.",
      "កុំចាប់ផ្តើម Topic Sentence ដោយ 'In conclusion' ឬព័ត៌មានលម្អិតតូចតាចពេក!"
    ),
  ],
  "les-g9-eng-08": [
    ex(
      "ex-g9-eng-08-1",
      "បម្លែងល្បះ និងកែល្បះខុស",
      "Transformation & Error Correction Drill",
      "បម្លែងល្បះ៖ 'We spent three hours preparing the physics poster.' → ចាប់ផ្តើមដោយ 'It took...'",
      "Rewrite equivalently beginning with 'It took...': 'We spent three hours preparing the physics poster.'",
      "S + spent + Time + V-ing ↔ It took + Object + Time + to V0",
      [
        ["It took us three hours to prepare the physics poster.", "It took us three hours to prepare the physics poster."],
        ["It took we three hours preparing the physics poster.", "It took we three hours preparing the physics poster."],
        ["It takes us three hours to prepare the physics poster.", "It takes us three hours to prepare the physics poster."],
        ["It took us three hours to prepared the physics poster.", "It took us three hours to prepared the physics poster."],
      ],
      "spent (Past) → took; We → us; preparing (V-ing) → to prepare (to + V0)។",
      "Keep past tense ('took'), shift subject 'We' to object 'us', and change 'preparing' to 'to prepare'.",
      "ប្រយ័ត្ន Object pronoun 'us' និង 'to + V0' ក្នុងល្បះ It took!"
    ),
  ],
  "les-g9-eng-02-p1": [
    ex(
      "ex-g9-eng-02-p1-1",
      "លំហាត់ប្រឡងឌីប្លូមសំណួរ-ចម្លើយចម្រុះ",
      "Mixed Brevet Grammar & Writing Lab",
      "កែល្បះនេះឱ្យត្រឹមត្រូវទាំងស្រុង៖ 'Although the village road was narrow, but the health volunteer didn't avoid to visit every home.'",
      "Fix all errors in: 'Although the village road was narrow, but the health volunteer didn't avoid to visit every home.'",
      "Remove 'but' after Although | avoid + V-ing",
      [
        ["Although the village road was narrow, the health volunteer didn't avoid visiting every home.", "Although the village road was narrow, the health volunteer didn't avoid visiting every home."],
        ["Although the village road was narrow, but she avoided visiting homes.", "Although the village road was narrow, but she avoided visiting homes."],
        ["Despite the village road was narrow, she didn't avoid visiting homes.", "Despite the village road was narrow, she didn't avoid visiting homes."],
        ["Although the narrow road, she avoided to visit every home.", "Although the narrow road, she avoided to visit every home."],
      ],
      "កំហុស ២ កន្លែង៖ (១) លុប 'but' ក្រោយ Although, (២) កិរិយាសព្ទ avoid តាមដោយ V-ing (visiting) មិនមែន to visit ទេ។",
      "Fix both errors: delete 'but' after 'Although', and replace 'to visit' with gerund 'visiting' after 'avoid'.",
      "ចំណាំពាក្យចូលចិត្ត V-ing៖ enjoy, finish, avoid, suggest, practice!"
    ),
  ],
  "les-g9-eng-u3-exam": [
    ex(
      "ex-g9-eng-u3-1",
      "វិញ្ញាសាសមាសភាសាអង់គ្លេសឌីប្លូម",
      "Final Brevet English Diagnostic",
      "បំពេញល្បះចម្រុះ៖ 'If more youths ___ STEM skills seriously, rural provinces ___ rapidly in the future.'",
      "Complete the Brevet capstone item: 'If more youths ___ STEM skills seriously, rural provinces ___ rapidly in the future.'",
      "Type 1 Conditional (Future probability): If + Present Simple, will + V0",
      [
        ["develop / will advance", "develop / will advance"],
        ["will develop / advance", "will develop / advance"],
        ["developed / will advance", "developed / will advance"],
        ["developing / would advance", "developing / would advance"],
      ],
      "'youths' (ពហុវចនៈ) ប្រើ 'develop' ក្នុង If-clause និង 'will advance' ក្នុងល្បះចម្បង (First Conditional)។",
      "Plural 'youths' takes 'develop' in the if-clause paired with 'will advance' for real future impact.",
      "កុំភ្លេចផ្ទៀងផ្ទាត់ Agreement រវាងប្រធានពហុវចនៈ 'youths' និងកិរិយា 'develop'!"
    ),
  ],
  "les-g9-eng-09": [
    ex(
      "ex-g9-eng-09-1",
      "Chapters 1–2 Drill: Might & Polite Requests",
      "Possibility & Village Occupations",
      "បំពេញសន្ទនានៅភោជនីយដ្ឋាន៖ '___ I have a menu, please? I ___ order grilled fish.'",
      "Complete the restaurant dialogue: '___ I have a menu, please? I ___ order grilled fish.'",
      "Polite request: Could I...? | Possibility: might + V1",
      [
        ["Could / might", "Could / might"],
        ["Might / could to", "Might / could to"],
        ["Could / mights", "Could / mights"],
        ["Do / might to", "Do / might to"],
      ],
      "**Could I have...?** ជាសំណួរស្នើសុំដោយគួរសម; **might order** បង្ហាញលទ្ធភាព។",
      "'Could I...?' is polite; 'might + base verb' expresses possibility.",
      "Modal verbs (*could, might*) មិនថែម -s ឬ to ទេ!"
    ),
  ],
  "les-g9-eng-10": [
    ex(
      "ex-g9-eng-10-1",
      "Chapters 4 & 6 Drill: Storytelling Tenses",
      "Past Continuous vs Past Simple",
      "បំពេញ៖ 'A driver ___ (drive) too fast when a dog ___ (run) across the street.'",
      "Complete: 'A driver ___ too fast when a dog ___ across the street.'",
      "was driving (ongoing) | ran (sudden event)",
      [
        ["was driving / ran", "was driving / ran"],
        ["drove / was running", "drove / was running"],
        ["were driving / ran", "were driving / ran"],
        ["was driving / run", "was driving / run"],
      ],
      "A driver (ឯកវចនៈ) → **was driving**; run (អតីតកាល) → **ran**។",
      "Singular subject -> was driving; Past Simple of run -> ran.",
      "ពិនិត្យប្រធានឯកវចនៈ (*A driver*) និងកិរិយាមិនប្រក្រតី (*run → ran*)!"
    ),
  ],
  "les-g9-eng-11": [
    ex(
      "ex-g9-eng-11-1",
      "Chapters 7–8 Drill: Used To & Festivals",
      "Past Habits Syntax",
      "បំពេញ៖ 'Years ago, villagers ___ (not / use) plastic bags, and they ___ (wrap) cakes in banana leaves.'",
      "Complete: 'Years ago, villagers ___ plastic bags, and they ___ cakes in banana leaves.'",
      "didn't use to + V1 | used to + V1",
      [
        ["didn't use to use / used to wrap", "didn't use to use / used to wrap"],
        ["didn't used to use / use to wrap", "didn't used to use / use to wrap"],
        ["not used to / used to wrap", "not used to / used to wrap"],
        ["didn't use to used / wrapped", "didn't use to used / wrapped"],
      ],
      "បដិសេធ៖ **didn't use to use**; ប្រយោគស្រប៖ **used to wrap**។",
      "Negative -> didn't use to + V1; affirmative -> used to + V1.",
      "ចំណាំ៖ មាន *didn't* ដក *-d* ចេញពី *use to*!"
    ),
  ],
  "les-g9-eng-12": [
    ex(
      "ex-g9-eng-12-1",
      "Chapters 9–10 Drill: Environment & Future Travel",
      "Present Continuous for Future Plans",
      "បំពេញ៖ 'Next Friday, our family ___ (leave) for Siem Reap at 6:00 AM, and we ___ (pack) tonight.'",
      "Complete: 'Next Friday, our family ___ for Siem Reap at 6:00 AM, and we ___ tonight.'",
      "Fixed arrangement: am/is/are + V-ing",
      [
        ["is leaving / are packing", "is leaving / are packing"],
        ["are leave / packing", "are leave / packing"],
        ["is leaving / pack", "is leaving / pack"],
        ["leaves / are pack", "leaves / are pack"],
      ],
      "our family (ឯកវចនៈ) → **is leaving**; we → **are packing**។",
      "Family takes singular 'is leaving'; we takes 'are packing'.",
      "ផែនការធ្វើដំណើរកំណត់ពេលច្បាស់លាស់ប្រើ **Present Continuous**!"
    ),
  ],
};

export function getG9EnglishInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G9_ENGLISH_EXERCISES[lessonId];
}
