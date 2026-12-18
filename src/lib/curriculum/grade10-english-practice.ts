import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G10_ENGLISH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g10-eng-01": chk(
    "g10en01-chk",
    "ជ្រើសរើសកាលត្រឹមត្រូវ៖ 'Cambodia ______ ASEAN in 1999, and since then our economy ______ rapidly.'",
    "Choose accurately: 'Cambodia ______ ASEAN in 1999, and since then our economy ______ rapidly.'",
    [
      ["joined / has grown", "joined / has grown"],
      ["has joined / grew", "has joined / grew"],
      ["joins / has grown", "joins / has grown"],
      ["had join / is growing", "had join / is growing"],
    ],
    "in 1999 (ពេលអតីតចប់ដាច់) → Past Simple (joined); since then (បន្តដល់បច្ចុប្បន្ន) → Present Perfect (has grown)!",
    "Finished past marker ('in 1999') takes Past Simple; continuing marker ('since then') takes Present Perfect."
  ),
  "les-g10-eng-03": chk(
    "g10en03-chk",
    "តើមួយណាត្រូវតាមលំដាប់ពេល៖ 'By the time Sokha reached the dock, the ferry ______ already.'?",
    "Select the right chronological form: 'By the time Sokha reached the dock, the ferry ______ already.'",
    [
      ["had departed (Past Perfect: អតីតមុនអតីត)", "had departed (Past Perfect: past before past)"],
      ["has departed", "has departed"],
      ["is departing", "is departing"],
      ["was depart", "was depart"],
    ],
    "ទូកចេញដំណើរមុនពេលសុខាទៅដល់ (*reached*) → Past Perfect (had + V3)!",
    "An action finished prior to another past action uses 'had + V3'."
  ),
  "les-g10-eng-04": chk(
    "g10en04-chk",
    "បំប្លែងប្រយោគ៖ 'Engineers have built new solar stations in Pursat.' → 'New solar stations ______ in Pursat.'",
    "Convert to Present Perfect Passive: 'New solar stations ______ in Pursat.'",
    [
      ["have been built", "have been built"],
      ["has been built", "has been built"],
      ["were been built", "were been built"],
      ["are building", "are building"],
    ],
    "Solar stations (ពហុវចនៈ) + Present Perfect Passive → have + been + V3 (have been built)!",
    "Plural subject 'solar stations' takes 'have been + V3'."
  ),
  "les-g10-eng-u1-exam": chk(
    "g10enu1-chk",
    "ហេតុអ្វីប្រយោគ 'The flood was happened last week' ខុសវេយ្យាករណ៍?",
    "Why is 'The flood *was happened* last week' ungrammatical?",
    [
      ["'Happen' ជា Intransitive Verb គ្មានកម្មបទ មិនអាចធ្វើ Passive បានទេ — ត្រូវសរសេរ 'happened'", "'Happen' is intransitive with no direct object and never forms a passive — write 'happened'"],
      ["ព្រោះ flood ជាកិរិយាស័ព្ទ", "Because 'flood' is a verb"],
      ["ព្រោះ last week ប្រើ have happened", "Because 'last week' uses 'have happened'"],
      ["ប្រយោគនោះត្រូវហើយ", "Sentence is already correct"],
    ],
    "កិរិយាស័ព្ទ happen, occur, arrive, rise, fall គ្មាន Object ដូច្នេះហាមប្រើ be + V3 ជាដាច់ខាត!",
    "Intransitive verbs (happen, occur, arrive) cannot be converted into Passive Voice."
  ),
  "les-g10-eng-02": chk(
    "g10en02-chk",
    "បំពេញ៖ '______ the heavy rain, volunteers planted trees.' vs '______ it rained heavily, they planted trees.'",
    "Fill in: '(1) ______ the heavy rain...' vs '(2) ______ it rained heavily...'",
    [
      ["(1) Despite / (2) Although", "(1) Despite / (2) Although"],
      ["(1) Although / (2) Despite", "(1) Although / (2) Despite"],
      ["(1) Despite of / (2) Because", "(1) Despite of / (2) Because"],
      ["ទាំងពីរប្រើ Although...but", "Both use Although...but"],
    ],
    "Despite + Noun Phrase ('the heavy rain'); Although + Subject + Verb ('it rained heavily')!",
    "'Despite' takes nouns/gerunds without 'of'; 'Although' introduces a full clause."
  ),
  "les-g10-eng-05": chk(
    "g10en05-chk",
    "ញែក 'mustn't' vs 'don't have to': 'Entry is free today, so you ______ buy a ticket, but you ______ touch the artifacts!'",
    "Choose accurately: 'Entry is free today, so you ______ pay, yet you ______ touch the exhibits!'",
    [
      ["don't have to / mustn't", "don't have to / mustn't"],
      ["mustn't / don't have to", "mustn't / don't have to"],
      ["can't / don't have to", "can't / don't have to"],
      ["must / shouldn't to", "must / shouldn't to"],
    ],
    "មិនចាំបាច់បង់ប្រាក់ = don't have to; ហាមដាច់ខាតមិនឱ្យប៉ះវត្ថុបុរាណ = mustn't!",
    "'Don't have to' shows optionality; 'mustn't' states strict prohibition."
  ),
  "les-g10-eng-06": chk(
    "g10en06-chk",
    "បំប្លែងជា Reported Question៖ '\"Where did Dara go yesterday?\" she asked me.'",
    "Convert to Indirect Question: '\"Where did Dara go yesterday?\" she asked me.'",
    [
      ["She asked me where Dara had gone the day before.", "She asked me where Dara had gone the day before."],
      ["She asked me where did Dara go yesterday?", "She asked me where did Dara go yesterday?"],
      ["She asked me where Dara went yesterday?", "She asked me where Dara went yesterday?"],
      ["She asked me if where Dara had gone.", "She asked me if where Dara had gone."],
    ],
    "Reported question រៀបលំដាប់ S+V ធម្មតា (លុប did), backshift ទៅ had gone, និង yesterday → the day before!",
    "Drop 'did', use S+V statement order, shift past to Past Perfect, and adjust 'yesterday'."
  ),
  "les-g10-eng-u2-exam": chk(
    "g10enu2-chk",
    "កែសម្រួលប្រយោគ៖ 'Kampot, that is famous for pepper, lies along the southern coast.'",
    "Fix the Non-Defining Relative Clause error in: 'Kampot, that is famous for pepper, lies on the coast.'",
    [
      ["ប្តូរ 'that' ទៅ 'which' (ហាមប្រើ that ក្នុង Non-Defining Relative Clause មានក្បៀស!)", "Replace 'that' with 'which' (never use 'that' in comma-bounded non-defining clauses)"],
      ["ប្តូរ 'that' ទៅ 'who'", "Replace 'that' with 'who'"],
      ["ប្តូរ 'that' ទៅ 'where'", "Replace 'that' with 'where'"],
      ["លុបសញ្ញាក្បៀស និងពាក្យ that ចោលទាំងអស់", "Delete commas and 'that'"],
    ],
    "ក្រោយក្បៀសក្នុង Non-Defining Clause (Kampot, ...) ត្រូវប្រើ which (វត្ថុ/ទីកន្លែងជា Subject) មិនប្រើ that ទេ!",
    "Non-defining clauses offset by commas strictly require 'which' or 'who', never 'that'."
  ),
  "les-g10-eng-07": chk(
    "g10en07-chk",
    "ជ្រើសរើសគូពាក្យត្រឹមត្រូវ៖ 'Public transit is more ______ (សន្សំសំចៃ), and it doesn't negatively ______ (ជះឥទ្ធិពល) the budget.'",
    "Choose the accurate word pair: 'Public transit is more ______, and won't badly ______ the budget.'",
    [
      ["economical / affect", "economical / affect"],
      ["economic / effect", "economic / effect"],
      ["economy / affect", "economy / affect"],
      ["economical / effect", "economical / effect"],
    ],
    "economical = សន្សំសំចៃ (Adj); affect = ជះឥទ្ធិពល (Verb)!",
    "'Economical' describes cost-saving efficiency; 'affect' functions as the action verb."
  ),
  "les-g10-eng-08": chk(
    "g10en08-chk",
    "ប្រសិនបើអ្នកចង់រក 'Main Idea' នៃអត្ថបទ និង 'ឆ្នាំបុណ្យអុំទូក/តួលេខ' តើប្រើបំណិនអានណារៀងគ្នា?",
    "Which reading strategies identify the Main Idea vs a specific date/number respectively?",
    [
      ["Main Idea = Skimming • Specific Date/Number = Scanning", "Main Idea = Skimming • Specific Date/Number = Scanning"],
      ["Main Idea = Scanning • Date = Skimming", "Main Idea = Scanning • Date = Skimming"],
      ["Both are word-for-word translation", "Both use word-by-word translation"],
      ["Both ignore headings completely", "Both ignore titles completely"],
    ],
    "Skimming អានកាត់ចាប់គំនិតធំ; Scanning រាវភ្នែករកព័ត៌មានជាក់លាក់លឿន!",
    "Skim for big-picture structure; scan for exact numbers, dates, and names."
  ),
  "les-g10-eng-09": chk(
    "g10en09-chk",
    "បញ្ចប់សំបុត្រផ្លូវការ៖ បើអ្នកចាប់ផ្តើម 'Dear Sir or Madam,' vs 'Dear Ms. Bopha,' តើត្រូវបិទដោយអ្វី?",
    "Match formal email closings: (1) 'Dear Sir or Madam,' vs (2) 'Dear Ms. Bopha,'",
    [
      ["(1) Yours faithfully, • (2) Yours sincerely,", "(1) Yours faithfully, • (2) Yours sincerely,"],
      ["(1) Yours sincerely, • (2) Yours faithfully,", "(1) Yours sincerely, • (2) Yours faithfully,"],
      ["(1) Best bros, • (2) Wanna chat,", "(1) Best bros, • (2) Wanna chat,"],
      ["ទាំងពីរប្រើ Thanks a bunch!", "Both end with Thanks a bunch!"],
    ],
    "មិនស្គាល់ឈ្មោះ (Sir or Madam) → Yours faithfully; ស្គាល់ឈ្មោះ (Ms. Bopha) → Yours sincerely!",
    "Use 'Yours faithfully' without a personal name and 'Yours sincerely' with a named recipient."
  ),
  "les-g10-eng-u3-exam": chk(
    "g10enu3-chk",
    "រកកំហុសទាំង ២ ក្នុងប្រយោគ៖ 'Although despite the drought, the village have stored enough rainwater yesterday.'",
    "Identify the TWO grammar fixes needed: 'Although despite the drought, the village have stored rainwater yesterday.'",
    [
      ["លុប Although (ទុកតែ Despite the drought) + កែ 'have stored yesterday' → 'stored yesterday'", "Drop 'Although' (keep 'Despite the drought') + change 'have stored yesterday' → 'stored yesterday'"],
      ["ប្តូរ drought → rain + ដាក់ but", "Swap drought → rain + add 'but'"],
      ["កែ yesterday → since yesterday", "Change yesterday → since yesterday"],
      ["ប្រយោគត្រូវហើយគ្មានកំហុស", "Sentence is error-free"],
    ],
    "១) កុំប្រើ Although+despite ជាន់គ្នា; ២) yesterday (ពេលអតីតចប់) ត្រូវប្រើ Past Simple (stored)!",
    "Remove redundant 'Although' before 'despite', and match 'yesterday' with Past Simple."
  ),
  "les-g10-eng-10": chk(
    "g10eng10-chk",
    "បំពេញការយល់ស្រប៖ 'A: I don't like spicy food. — B: ___'",
    "Complete the agreement: 'A: I don't like spicy food. — B: ___'",
    [
      ["Neither do I.", "Neither do I."],
      ["So do I.", "So do I."],
      ["Neither I do.", "Neither I do."],
      ["So don't I.", "So don't I."],
    ],
    "ប្រយោគបដិសេធ (*don't*) យល់ស្របដោយប្រើ **Neither + do + I**។",
    "Negative agreement uses 'Neither + auxiliary + I'."
  ),
  "les-g10-eng-11": chk(
    "g10eng11-chk",
    "បំពេញ៖ 'The science museum was so ___ that every student felt ___.'",
    "Complete: 'The science museum was so ___ that every student felt ___.'",
    [
      ["interesting / excited", "interesting / excited"],
      ["interested / exciting", "interested / exciting"],
      ["interesting / exciting", "interesting / exciting"],
      ["interested / excited", "interested / excited"],
    ],
    "វត្ថុ/ទីកន្លែង (museum) = **interesting**; អារម្មណ៍សិស្ស = **excited**។",
    "Thing -> -ing (interesting); human feeling -> -ed (excited)."
  ),
  "les-g10-eng-12": chk(
    "g10eng12-chk",
    "បំពេញ៖ 'There is ___ sugar in this drink, and the soup is not ___.'",
    "Complete: 'There is ___ sugar in this drink, and the soup is not ___.'",
    [
      ["too much / hot enough", "too much / hot enough"],
      ["too many / enough hot", "too many / enough hot"],
      ["too much / enough hot", "too much / enough hot"],
      ["too many / hot enough", "too many / hot enough"],
    ],
    "sugar រាប់មិនបាន → **too much**; **enough** ដាក់នៅក្រោយគុណនាម (*hot enough*)។",
    "Uncountable sugar -> too much; adjective + enough -> hot enough."
  ),
  "les-g10-eng-13": chk(
    "g10eng13-chk",
    "ជ្រើសសំណួរត្រឹមត្រូវសម្រាប់ចម្លើយ៖ 'She is very kind and helpful.'",
    "Choose the matching question for: 'She is very kind and helpful.'",
    [
      ["What is she like?", "What is she like?"],
      ["What does she look like?", "What does she look like?"],
      ["How does she look?", "How does she look?"],
      ["What does she like?", "What does she like?"],
    ],
    "*kind and helpful* ជាចរិតលក្ខណៈ → សួរដោយ **What is she like?**។",
    "Personality traits are asked with 'What is she like?'."
  ),
};

const RAW_G10_ENGLISH_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g10-eng-01": [
    ex(
      "ex-g10-eng-01-1",
      "បំបែក Past Simple និង Present Perfect ក្នុងរបាយការណ៍វិទ្យាសាស្ត្រ",
      "STEM Tense Contrast Drill",
      "បំពេញអត្ថបទខ្លី៖ 'Since 2018, Cambodian engineers (1) ______ solar capacity dramatically, and in 2023 they (2) ______ a new grid link.'",
      "Complete the two-clause report: 'Since 2018, Cambodian engineers (1) ______ solar capacity, and in 2023 they (2) ______ a new grid.'",
      "Since 2018 (up to now) → Present Perfect | in 2023 (finished) → Past Simple",
      [
        ["(1) **have expanded** • (2) **completed**", "(1) **have expanded** • (2) **completed**"],
        ["(1) expanded • (2) have completed", "(1) expanded • (2) have completed"],
        ["(1) expand • (2) completing", "(1) expand • (2) completing"],
        ["(1) had expand • (2) completes", "(1) had expand • (2) completes"],
      ],
      "*Since 2018* បង្ហាញការបន្តមកបច្ចុប្បន្ន (**have expanded**); ឯ *in 2023* ជាឆ្នាំចប់ដាច់ (**completed**)!",
      "Pair 'Since 2018' with Present Perfect ('have expanded') and 'in 2023' with Past Simple ('completed').",
      "តែងពិនិត្យពាក្យសម្គាល់ពេល (*since/for/yet* vs *in 2023/yesterday/ago*) មុនជ្រើស Verb!"
    ),
  ],
  "les-g10-eng-03": [
    ex(
      "ex-g10-eng-03-1",
      "រៀបលំដាប់ Past Continuous + Past Perfect ក្នុងប្រយោគ",
      "Past Time Sequence Drill",
      "បំពេញប្រយោគ៖ 'When we reached the bus stop at 7:00, we saw that the school bus ______ ten minutes earlier while we ______ breakfast.'",
      "Fill in both past actions: 'When we arrived at 7:00, the bus ______ 10 minutes earlier while we ______ breakfast.'",
      "Earlier past = had + V3 | Ongoing background = were + V-ing",
      [
        ["had left / were eating", "had left / were eating"],
        ["left / had eaten", "left / had eaten"],
        ["has left / ate", "has left / ate"],
        ["was leaving / eat", "was leaving / eat"],
      ],
      "ឡានចេញមុនពេលយើងមកដល់ (**had left**) ចំពេលយើងកំពុងញ៉ាំអាហារពេលព្រឹក (**were eating**)!",
      "'Had left' precedes arrival; 'were eating' shows background progress around breakfast.",
      "ប្រើ Past Perfect ជានិច្ចសម្រាប់ព្រឹត្តិការណ៍ដែលកើតមុនចំណុចយោងអតីត (*earlier*)!"
    ),
  ],
  "les-g10-eng-04": [
    ex(
      "ex-g10-eng-04-1",
      "បំប្លែង Active → Passive ក្នុងកាល ២ ខុសគ្នា",
      "Scientific Passive Transformation",
      "បំប្លែង ២ ប្រយោគ៖ (1) 'Rangers patrol Prey Lang daily.' (2) 'Researchers have tested 50 wells.'",
      "Convert both sentences to concise Passive Voice: (1) 'Rangers patrol Prey Lang daily.' (2) 'Researchers have tested 50 wells.'",
      "Present Simple: is + V3 | Present Perfect: have been + V3",
      [
        ["(1) Prey Lang **is patrolled** daily. • (2) 50 wells **have been tested**.", "(1) Prey Lang **is patrolled** daily. • (2) 50 wells **have been tested**."],
        ["(1) Prey Lang patrolled daily. • (2) 50 wells has been tested.", "(1) Prey Lang patrolled daily. • (2) 50 wells has been tested."],
        ["(1) Prey Lang are patrolled. • (2) 50 wells were been tested.", "(1) Prey Lang are patrolled. • (2) 50 wells were been tested."],
        ["(1) Prey Lang is patrolling. • (2) 50 wells had tested.", "(1) Prey Lang is patrolling. • (2) 50 wells had tested."],
      ],
      "១) *Prey Lang* ឯកវចនៈ $\\implies$ **is patrolled**; ២) *50 wells* ពហុវចនៈ $\\implies$ **have been tested**!",
      "Preserve original tense and match 'is' (singular) vs 'have' (plural 50 wells).",
      "កត់ចាំ៖ រាល់កាល Passive សុទ្ធតែមានរូបមន្តស្នូល **BE (តាមកាល) + V3**!"
    ),
  ],
  "les-g10-eng-u1-exam": [
    ex(
      "ex-g10-eng-u1-1",
      "សំយោគ Unit 1 ៖ រកកំហុសកាល និង Passive ក្នុងកថាខណ្ឌខ្លី",
      "Unit 1 Editing Capstone",
      "កែសម្រួលប្រយោគ៖ 'Before the bridge **opened** in 2019, ferries **used** by villagers, and since then commerce **grew** fast.'",
      "Fix the TWO verb errors: 'Before the bridge opened in 2019, ferries used by villagers, and since then commerce grew fast.'",
      "Passive Past: were used | since then: has grown",
      [
        ["**were used** (ទូកដត្រូវគេប្រើ = Passive) និង **has grown** (*since then* = Present Perfect)", "**were used** (Passive past) and **has grown** ('since then' Present Perfect)"],
        ["had use and growing", "had use and growing"],
        ["are used and grew", "are used and grew"],
        ["used and grows", "used and grows"],
      ],
      "សាឡាងត្រូវអ្នកភូមិប្រើ (**were used** — Passive); *since then* ភ្ជាប់មកដល់សព្វថ្ងៃ (**has grown**)!",
      "Ferries receive the action ('were used'), and 'since then' bridges 2019 to the present ('has grown').",
      "ជំនាញ Proofreading វិនិច្ឆ័យទាំង Active/Passive និង Tense ព្រមគ្នាជាស្នូលនៃភាសាអង់គ្លេសកម្រិតខ្ពស់!"
    ),
  ],
  "les-g10-eng-02": [
    ex(
      "ex-g10-eng-02-1",
      "ផ្គុំប្រយោគ Type 2 Conditional + Although vs Despite",
      "Conditional & Contrast Drill",
      "បំពេញ៖ 'If our school ______ (have) a larger garden, we ______ (grow) organic vegetables, ______ the warm climate.'",
      "Fill in the blanks (Type 2 + Contrast Noun Phrase): 'If our school ______ a larger garden, we ______ grow vegetables, ______ the heat.'",
      "Type 2: had / would | + Noun Phrase ('the heat') → despite",
      [
        ["had / would / despite", "had / would / despite"],
        ["has / would / although", "has / would / although"],
        ["had / will / although", "had / will / although"],
        ["would have / grew / despite of", "would have / grew / despite of"],
      ],
      "សន្មតបច្ចុប្បន្ន (គ្មានសួនធំនៅឡើយ) $\\implies$ Type 2 (**had / would**); តាមដោយ Noun (*the heat*) $\\implies$ **despite**!",
      "Type 2 takes 'had / would', and noun phrase 'the heat' takes 'despite' (not 'although').",
      "ហាមសរសេរ *despite of* — មានតែ *despite* ទទេ ឬ *in spite of* ប៉ុណ្ណោះ!"
    ),
  ],
  "les-g10-eng-05": [
    ex(
      "ex-g10-eng-05-1",
      "វិនិច្ឆ័យ Modals ក្នុងបរិបទ ៣ (ហាម vs មិនចាំបាច់ vs សន្និដ្ឋាន)",
      "Three-Way Modal Precision Drill",
      "បំពេញ ៣ កន្លែង៖ (1) 'You ______ bring food; snacks are free.' (2) 'You ______ litter in the park!' (3) 'Look at her lab badge — she ______ be a researcher.'",
      "Complete (1)–(3): (1) 'Snacks are free; you ______ pay.' (2) 'You ______ litter!' (3) 'She holds a lab ID — she ______ work here.'",
      "No need: don't have to | Prohibited: mustn't | Strong certainty: must",
      [
        ["(1) **don't have to** • (2) **mustn't** • (3) **must**", "(1) **don't have to** • (2) **mustn't** • (3) **must**"],
        ["(1) mustn't • (2) don't have to • (3) can't", "(1) mustn't • (2) don't have to • (3) can't"],
        ["(1) should to • (2) can't • (3) mustn't", "(1) should to • (2) can't • (3) mustn't"],
        ["(1) must • (2) don't have to • (3) might not", "(1) must • (2) don't have to • (3) might not"],
      ],
      "មិនចាំបាច់ = **don't have to**; ហាមដាច់ខាត = **mustn't**; សន្និដ្ឋានប្រាកដពីភស្តុតាង = **must**!",
      "Matches optionality ('don't have to'), ban ('mustn't'), and evidence-based certainty ('must').",
      "សាកល្បងអានប្រយោគឱ្យច្បាស់អត្ថន័យមុនជ្រើស Modal នីមួយៗ!"
    ),
  ],
  "les-g10-eng-06": [
    ex(
      "ex-g10-eng-06-1",
      "បំប្លែង Indirect Question & Relative Clause",
      "Reporting & Clauses Drill",
      "បំប្លែងសំណួរ៖ '\"Have you tested the pond water yet?\" Mr. Sok asked the students.'",
      "Report this Yes/No question accurately: '\"Have you tested the pond water yet?\" Mr. Sok asked the students.'",
      "asked + students + if/whether + S + had + V3",
      [
        ["Mr. Sok asked the students **if/whether they had tested** the pond water yet.", "Mr. Sok asked the students **if/whether they had tested** the pond water yet."],
        ["Mr. Sok asked the students **had they tested** the pond water yet?", "Mr. Sok asked the students **had they tested** the pond water yet?"],
        ["Mr. Sok said the students **if they have tested**.", "Mr. Sok said the students **if they have tested**."],
        ["Mr. Sok asked **whether did they test**.", "Mr. Sok asked **whether did they test**."],
      ],
      "១) ប្រើ **if/whether** (Yes/No); ២) លំដាប់ S+V (*they had tested* — មិនដាក់ *had* មុន *they*); ៣) Backshift *have tested $\\rightarrow$ had tested*!",
      "Combines 'if/whether', statement word order ('they had tested'), and Present Perfect → Past Perfect backshift.",
      "សង្កេតចុងប្រយោគគឺ **សញ្ញាខណ្ឌ (.)** មិនមែនសញ្ញាសួរ (?) ទេ!"
    ),
  ],
  "les-g10-eng-u2-exam": [
    ex(
      "ex-g10-eng-u2-1",
      "សំយោគ Unit 2 ៖ ផ្គុំប្រយោគស្មុគស្មាញ និងរកកំហុស",
      "Unit 2 Syntax Synthesis",
      "ជ្រើសរើសការបំប្លែងប្រយោគត្រូវ ១០០%៖ '\"Where does Bopha keep the pH meter?\" Nary asked.'",
      "Convert without syntax errors: '\"Where does Bopha keep the pH meter?\" Nary asked.'",
      "Delete 'does' | keep S+V order | Backshift keep → kept",
      [
        ["Nary asked **where Bopha kept** the pH meter.", "Nary asked **where Bopha kept** the pH meter."],
        ["Nary asked **where did Bopha keep** the pH meter.", "Nary asked **where did Bopha keep** the pH meter."],
        ["Nary asked **where does Bopha keep** the pH meter?", "Nary asked **where does Bopha keep** the pH meter?"],
        ["Nary asked **if where Bopha kept** the pH meter.", "Nary asked **if where Bopha kept** the pH meter."],
      ],
      "លុប *does* ចោល, ប្រើលំដាប់ប្រយោគធម្មតា **where Bopha kept** (S + V2), គ្មាន *if* ជាន់លើ *where*!",
      "Keep 'where' (never add 'if'), omit 'does', and shift 'keep' to Past Simple 'kept'.",
      "នេះជាគន្លឹះប្រឡងសំខាន់បំផុតនៃ Reported Wh-Questions!"
    ),
  ],
  "les-g10-eng-07": [
    ex(
      "ex-g10-eng-07-1",
      "វិនិច្ឆ័យ Part of Speech តាមបរិបទ និងបច្ច័យ",
      "Word Family Sentence Slot Drill",
      "បំពេញទម្រង់ត្រឹមត្រូវនៃពាក្យ *sustain* / *conserve*: 'Active forest (1) ______ (conserve) is essential for (2) ______ (sustain) tourism.'",
      "Select exact derivatives: 'Active forest (1) ______ (conserve) is essential for (2) ______ (sustain) tourism.'",
      "(1) After adjective 'Active forest ___' → Noun | (2) Before noun '___ tourism' → Adjective",
      [
        ["(1) **conservation** (Noun) • (2) **sustainable** (Adjective)", "(1) **conservation** (Noun) • (2) **sustainable** (Adjective)"],
        ["(1) conserve (Verb) • (2) sustain (Verb)", "(1) conserve (Verb) • (2) sustain (Verb)"],
        ["(1) conservative • (2) sustainably", "(1) conservative • (2) sustainably"],
        ["(1) conserved • (2) sustainment", "(1) conserved • (2) sustainment"],
      ],
      "១) ត្រូវការ Noun ក្រោយគុណនាម = **conservation**; ២) ត្រូវការ Adjective មុខនាម *tourism* = **sustainable**!",
      "Syntax slots reveal required parts of speech: noun subject 'conservation' and modifier 'sustainable'.",
      "ពាក្យ **sustainable development / sustainable tourism** ប្រើជាប់គ្នាជានិច្ចក្នុងអត្ថបទប្រឡង!"
    ),
  ],
  "les-g10-eng-08": [
    ex(
      "ex-g10-eng-08-1",
      "អំណានវិភាគ៖ ទាញការសន្និដ្ឋានពីបរិបទ (Inference)",
      "Reading Inference Practice",
      "អាន៖ 'Although Chi Phat villagers once relied on logging, today 90% earn steady incomes guiding hikers.' តើសន្និដ្ឋានណា **ពិតប្រាកដ**?",
      "Read: 'Although Chi Phat villagers once relied on logging, today 90% earn steady incomes guiding hikers.' Which inference holds?",
      "Base inference strictly on contrast ('once logging' → 'now ecotourism jobs')",
      [
        ["អេកូទេសចរណ៍បានផ្តល់ជម្រើសសេដ្ឋកិច្ចជំនួសការកាប់ឈើដល់អ្នកភូមិភាគច្រើន", "Ecotourism has replaced logging as a sustainable income source for most residents"],
        ["១០០% នៃអ្នកភូមិកំពុងកាប់ឈើដដែល", "100% still rely solely on logging"],
        ["ភ្ញៀវទេសចរមិនដែលមកជីផាតទេ", "No hikers visit Chi Phat"],
        ["គ្មានដើមឈើសេសសល់នៅជីផាតទេ", "Zero trees remain near Chi Phat"],
      ],
      "ឃ្លា *once ... today 90%* បញ្ជាក់ការផ្លាស់ប្តូរជីវភាពពីកាប់ឈើទៅអេកូទេសចរណ៍!",
      "Contrast structure tracks clear community shift away from deforestation toward guiding.",
      "ជ្រើសចម្លើយដែលស៊ីនឹងភស្តុតាងអត្ថបទ មិនបន្ថែមការសន្មតជ្រុល (*100%, zero*)!"
    ),
  ],
  "les-g10-eng-09": [
    ex(
      "ex-g10-eng-09-1",
      "កែសម្រួលអ៊ីមែលផ្លូវការ (Register Correction Drill)",
      "Formal Register Repair Drill",
      "តើប្រយោគអ៊ីមែលផ្លូវការណាដែលសមរម្យជាងគេសម្រាប់សុំព័ត៌មានអាហារូបករណ៍ពីសាកលវិទ្យាល័យ?",
      "Which complete email line maintains proper formal academic register when requesting scholarship guidelines?",
      "Polite greeting + 'I am writing to inquire...' + 'Yours faithfully/sincerely'",
      [
        ["Dear Sir or Madam, I am writing to inquire about the scholarship application guidelines. ... Yours faithfully,", "Dear Sir or Madam, I am writing to inquire about the scholarship guidelines. ... Yours faithfully,"],
        ["Hey guys! Can u send me scholarship stuff asap? Cheers!", "Hey guys! Can u send me scholarship stuff asap? Cheers!"],
        ["Dear Sir or Madam, Give me info now. Love,", "Dear Sir or Madam, Give me info now. Love,"],
        ["Dear Mr. Dara, Tell me about money. Yours faithfully,", "Dear Mr. Dara, Tell me about money. Yours faithfully,"],
      ],
      "រក្សា *Dear Sir or Madam* $\\leftrightarrow$ *Yours faithfully* និងពាក្យគួរសម (*I am writing to inquire...*)!",
      "Matches salutation, formal inquiry phrasing, and 'Yours faithfully' cleanly.",
      "ការជៀសវាងពាក្យបញ្ជា (*Give me / Tell me*) និងពាក្យកាត់ (*asap, u*) បង្ហាញពីសីលធម៌សរសេរផ្លូវការ។"
    ),
  ],
  "les-g10-eng-u3-exam": [
    ex(
      "ex-g10-eng-u3-1",
      "សំយោគបញ្ចប់ថ្នាក់ទី ១០ ៖ កែលម្អកថាខណ្ឌប្រឡង",
      "Grade 10 National Writing Capstone",
      "ជ្រើសរើសការកែសម្រួលប្រយោគ Essay ល្អបំផុតពី៖ *'Although plastic pollute water, but many people still doesn't recycle it yesterday.'*",
      "Select the fully corrected academic rewrite of: 'Although plastic pollute water, but people still doesn't recycle it.'",
      "No Although+but | Singular 'plastic pollutes' | Plural 'people don't'",
      [
        ["Although plastic **pollutes** water, many people still **don't** recycle it.", "Although plastic **pollutes** water, many people still **don't** recycle it."],
        ["Despite plastic pollutes water, but people don't recycle.", "Despite plastic pollutes water, but people don't recycle."],
        ["Although plastic polluting water, people doesn't recycle.", "Although plastic polluting water, people doesn't recycle."],
        ["plastic pollute water therefore people doesn't recycle.", "plastic pollute water therefore people doesn't recycle."],
      ],
      "១) *plastic* (Uncountable ឯកវចនៈ) $\\rightarrow$ **pollutes**; ២) លុប *but*; ៣) *people* (ពហុវចនៈ) $\\rightarrow$ **don't**!",
      "Fixes subject-verb agreement ('plastic pollutes', 'people don't') and removes redundant 'but'.",
      "អបអរសាទរ! អ្នកបានបញ្ចប់ភាសាអង់គ្លេសថ្នាក់ទី ១០ ទាំង ១២ មេរៀនពេញលេញដោយជោគជ័យ!"
    ),
  ],
  "les-g10-eng-10": [
    ex(
      "ex-g10-eng-10-1",
      "Units 1–6 Drill: Nationalities & So/Neither",
      "Agreement & Country Adjectives",
      "បំពេញ៖ 'Kenji is from Japan, so he is ___. He loves coding, and ___!'",
      "Complete: 'Kenji is from Japan, so he is ___. He loves coding, and ___!'",
      "Japan → Japanese | Positive agreement → So + do + I",
      [
        ["Japanese / so do I", "Japanese / so do I"],
        ["Japanian / so I do", "Japanian / so I do"],
        ["Japanese / neither do I", "Japanese / neither do I"],
        ["Japan / so am I", "Japan / so am I"],
      ],
      "Japan → **Japanese**; យល់ស្របនឹងកិរិយាសកម្ម *loves* → **so do I**។",
      "Nationality is Japanese; positive agreement with verb 'loves' uses 'so do I'.",
      "ប្រយ័ត្ន៖ Japan → **Japanese**, Cambodia → **Cambodian**!"
    ),
  ],
  "les-g10-eng-11": [
    ex(
      "ex-g10-eng-11-1",
      "Units 7–12 Drill: -ed vs -ing Adjectives",
      "Feelings vs Causes",
      "បំពេញ៖ 'I felt ___ because the long lecture was really ___.'",
      "Complete: 'I felt ___ because the long lecture was really ___.'",
      "Person (-ed) | Thing (-ing)",
      [
        ["bored / boring", "bored / boring"],
        ["boring / bored", "boring / bored"],
        ["bored / bored", "bored / bored"],
        ["boring / boring", "boring / boring"],
      ],
      "អារម្មណ៍ខ្ញុំ (*I felt*) = **bored**; មូលហេតុ (*lecture*) = **boring**។",
      "Person feels bored; lecture is boring.",
      "មនុស្សមានអារម្មណ៍ → **-ed**; វត្ថុ/ស្ថានភាព → **-ing**!"
    ),
  ],
  "les-g10-eng-12": [
    ex(
      "ex-g10-eng-12-1",
      "Units 13–18 Drill: Quantifiers & Recipes",
      "Too Many / Too Much / Enough",
      "បំពេញ៖ 'We have ___ eggs to make pancakes, but don't add ___ salt!'",
      "Complete: 'We have ___ eggs to make pancakes, but don't add ___ salt!'",
      "enough + noun | too much + uncountable",
      [
        ["enough / too much", "enough / too much"],
        ["enough / too many", "enough / too many"],
        ["too many / enough", "too many / enough"],
        ["much / too many", "much / too many"],
      ],
      "**enough eggs** (ស៊ុតគ្រប់គ្រាន់); *salt* រាប់មិនបាន → **too much salt**។",
      "'enough' precedes nouns ('enough eggs'); uncountable 'salt' takes 'too much'.",
      "salt, sugar, rice, water ជានាមរាប់មិនបាន → ប្រើ **too much**!"
    ),
  ],
  "les-g10-eng-13": [
    ex(
      "ex-g10-eng-13-1",
      "Units 21–25 Drill: Adjective Order & Intentions",
      "OSASCOMP & Future Intentions",
      "រៀបលំដាប់គុណនាមត្រឹមត្រូវ៖ 'Dara bought a ___ backpack for school.'",
      "Pick the accurate adjective order: 'Dara bought a ___ backpack for school.'",
      "Opinion → Size → Color",
      [
        ["nice small blue", "nice small blue"],
        ["blue small nice", "blue small nice"],
        ["small blue nice", "small blue nice"],
        ["blue nice small", "blue nice small"],
      ],
      "លំដាប់ត្រឹមត្រូវ៖ Opinion (**nice**) → Size (**small**) → Color (**blue**)។",
      "Order: Opinion (nice) -> Size (small) -> Color (blue).",
      "ចងចាំ៖ គំនិត (nice) មកមុខ ទំហំ (small) កណ្តាល ពណ៌ (blue) ក្រោយ!"
    ),
  ],
};

export function getG10EnglishInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G10_ENGLISH_EXERCISES[lessonId];
}
