// ==============================================================================
// ScienceKH — Grade 11 English Bespoke Quiz Decks (MoEYS Aligned)
// Reference Blueprint: https://sala.moeys.gov.kh/library/00005198
// All questions, examples, and explanations are 100% original ScienceKH content.
// ==============================================================================

import { mcq, rotateDeckOptionsDeterministically } from "./g7-deck-builders";
import type { QuizQuestionItem } from "./types";

const RAW_G11_ENGLISH_QUESTIONS: Record<string, QuizQuestionItem[]> = {
  "les-g11-eng-01": [
    mcq(
      "g11e01-q1",
      1,
      "basic",
      "សន្ទនាអតីតកាល (Past Simple Question)",
      "Past Simple Question Form",
      "ជ្រើសរើសប្រយោគសំណួរអតីតកាលត្រឹមត្រូវសម្រាប់ការជួបមិត្តភក្តិ៖",
      "Choose the grammatically correct Past Simple question when catching up with a friend:",
      [
        "Where did you go during the Pchum Ben break?",
        "Where did you went during the Pchum Ben break?",
        "Where you went during the Pchum Ben break?",
        "Where do you went during the Pchum Ben break?",
      ],
      [
        "Where did you go during the Pchum Ben break?",
        "Where did you went during the Pchum Ben break?",
        "Where you went during the Pchum Ben break?",
        "Where do you went during the Pchum Ben break?",
      ],
      "ក្នុងសំណួរ Past Simple ក្រោយ **did** កិរិយាសព្ទត្រូវត្រឡប់ទៅទម្រង់ដើម V1 (**go**) មិនមែន *went* ទេ។",
      "In Past Simple questions, the auxiliary 'did' already marks past time, so the main verb stays in base form ('go').",
      "did + Subject + V1!",
      "did + Subject + base verb!"
    ),
    mcq(
      "g11e01-q2",
      2,
      "basic",
      "កិរិយាសព្ទមិនទៀងទាត់ (Irregular Past Verbs)",
      "Irregular Past Tense Verbs",
      "បំពេញប្រយោគ៖ 'Last weekend, Sokha ___ a boat across the river and ___ fresh fruit at the market.'",
      "Complete: 'Last weekend, Sokha ___ a boat across the river and ___ fresh fruit at the market.'",
      [
        "took / bought",
        "taked / buyed",
        "take / bought",
        "taken / buys",
      ],
      [
        "took / bought",
        "taked / buyed",
        "take / bought",
        "taken / buys",
      ],
      "កិរិយាសព្ទអតីតកាលមិនទៀងទាត់៖ **take → took** និង **buy → bought**។",
      "Irregular Past Simple forms: 'take' becomes 'took' and 'buy' becomes 'bought'.",
      "take → took; buy → bought",
      "take → took; buy → bought"
    ),
    mcq(
      "g11e01-q3",
      3,
      "medium",
      "ការប្រាប់ទិសដៅ (Prepositions of Place)",
      "Town Directions & Prepositions",
      "បំពេញការប្រាប់ទិសដៅ៖ 'Walk straight ahead, turn right at the post office, and the library is ___ the bank and the pharmacy.'",
      "Complete the directions: 'Walk straight ahead, turn right at the post office, and the library is ___ the bank and the pharmacy.'",
      [
        "between",
        "opposite",
        "along",
        "under",
      ],
      [
        "between",
        "opposite",
        "along",
        "under",
      ],
      "នៅពេលទីតាំងស្ថិតនៅចន្លោះកន្លែងពីរ (*the bank and the pharmacy*) យើងប្រើ **between**។",
      "Use 'between' when a building sits in the middle of two named landmarks.",
      "between A and B",
      "between A and B"
    ),
    mcq(
      "g11e01-q4",
      4,
      "advanced",
      "Present Simple vs Past Simple",
      "Tense Contrast in Conversation",
      "ជ្រើសរើសប្រយោគត្រឹមត្រូវ៖ 'Dara usually ___ to school by bicycle, but yesterday it rained so he ___ a tuk-tuk.'",
      "Choose the correct pair: 'Dara usually ___ to school by bicycle, but yesterday it rained so he ___ a tuk-tuk.'",
      [
        "rides / took",
        "rode / takes",
        "is riding / take",
        "rides / takes",
      ],
      [
        "rides / took",
        "rode / takes",
        "is riding / take",
        "rides / takes",
      ],
      "ពាក្យ **usually** បង្ហាញទម្លាប់បច្ចុប្បន្ន (**rides**); **yesterday** បង្ហាញអតីតកាល (**took**)។",
      "'Usually' signals a Present Simple habit ('rides'), whereas 'yesterday' signals a completed Past Simple action ('took').",
      "usually → Present Simple; yesterday → Past Simple",
      "usually → Present Simple; yesterday → Past Simple"
    ),
  ],

  "les-g11-eng-02": [
    mcq(
      "g11e02-q1",
      1,
      "basic",
      "ច្បាប់ចរាចរណ៍ និងសុវត្ថិភាព (Must vs Mustn't)",
      "Traffic Laws with Must / Mustn't",
      "បំពេញច្បាប់ចរាចរណ៍៖ 'Drivers ___ stop at a red traffic light, and they ___ use their mobile phones while driving.'",
      "Complete: 'Drivers ___ stop at a red traffic light, and they ___ use their mobile phones while driving.'",
      [
        "must / mustn't",
        "mustn't / must",
        "shouldn't / should",
        "don't have to / must",
      ],
      [
        "must / mustn't",
        "mustn't / must",
        "shouldn't / should",
        "don't have to / must",
      ],
      "ច្បាប់ផ្លូវការប្រើ **must** (ត្រូវតែធ្វើ) និង **mustn't** (ហាមដាច់ខាត)។",
      "Use 'must' for strict legal obligations and 'mustn't' for strict prohibitions.",
      "Law = must / mustn't",
      "Law = must / mustn't"
    ),
    mcq(
      "g11e02-q2",
      2,
      "basic",
      "ទំនៀមទម្លាប់ខ្មែរ (Should vs Shouldn't)",
      "Cultural Advice with Should",
      "បំពេញសុជីវធម៌នៅវត្តអារាម៖ 'Visitors ___ dress modestly and ___ point their feet toward the Buddha statue.'",
      "Complete the cultural advice: 'Visitors ___ dress modestly and ___ point their feet toward the Buddha statue.'",
      [
        "should / shouldn't",
        "shouldn't / should",
        "mustn't / must",
        "don't have to / should",
      ],
      [
        "should / shouldn't",
        "shouldn't / should",
        "mustn't / must",
        "don't have to / should",
      ],
      "ការណែនាំអំពីទំនៀមទម្លាប់ និងការគោរពប្រពៃណី ប្រើ **should** និង **shouldn't**។",
      "Cultural customs and respectful etiquette are expressed with 'should' and 'shouldn't'.",
      "Customs = should / shouldn't",
      "Customs = should / shouldn't"
    ),
    mcq(
      "g11e02-q3",
      3,
      "medium",
      "Mustn't vs Don't have to",
      "Prohibition vs Lack of Necessity",
      "ជ្រើសរើសឃ្លាដែលមានន័យត្រឹមត្រូវ៖ 'Tomorrow is a national holiday, so students ___ go to school.'",
      "Choose the correct meaning: 'Tomorrow is a national holiday, so students ___ go to school.'",
      [
        "don't have to",
        "mustn't",
        "must",
        "shouldn't",
      ],
      [
        "don't have to",
        "mustn't",
        "must",
        "shouldn't",
      ],
      "**don't have to** មានន័យថា 'មិនចាំបាច់' (គ្មានកាតព្វកិច្ច) ចំណែក **mustn't** មានន័យថា 'ហាមឃាត់'។",
      "'Don't have to' means there is no obligation (not necessary), whereas 'mustn't' means it is forbidden.",
      "No obligation = don't have to",
      "No obligation = don't have to"
    ),
    mcq(
      "g11e02-q4",
      4,
      "advanced",
      "កិរិយាសព្ទជំនួយ (Modal + Base Verb)",
      "Modal Verb Structure",
      "តើប្រយោគមួយណាត្រឹមត្រូវតាមវេយ្យាករណ៍?",
      "Which sentence uses a modal verb correctly?",
      [
        "You should greet elders with a polite Sampeah.",
        "You should to greet elders with a polite Sampeah.",
        "You musts wear a helmet on the highway.",
        "He mustn't goes out without permission.",
      ],
      [
        "You should greet elders with a polite Sampeah.",
        "You should to greet elders with a polite Sampeah.",
        "You musts wear a helmet on the highway.",
        "He mustn't goes out without permission.",
      ],
      "ក្រោយ Modal Verbs (**should, must, mustn't**) ត្រូវប្រើកិរិយាសព្ទទម្រង់ដើម (V1) ដោយគ្មាន *to* ឬ *-s*។",
      "Modal verbs are always followed directly by the bare infinitive (no 'to', no '-s').",
      "Modal + V1 (no 'to', no '-s')",
      "Modal + V1 (no 'to', no '-s')"
    ),
  ],

  "les-g11-eng-03": [
    mcq(
      "g11e03-q1",
      1,
      "basic",
      "Relative Pronoun: Who",
      "Relative Clauses for People",
      "បំពេញប្រយោគ៖ 'The tour guide ___ explained the carvings of Bayon Temple spoke three languages.'",
      "Complete: 'The tour guide ___ explained the carvings of Bayon Temple spoke three languages.'",
      [
        "who",
        "which",
        "where",
        "whose",
      ],
      [
        "who",
        "which",
        "where",
        "whose",
      ],
      "**who** ប្រើសម្រាប់ជំនួសមនុស្ស (*The tour guide*) ជាប្រធាននៃ Relative Clause។",
      "Use 'who' to refer to people ('The tour guide') as the subject of the relative clause.",
      "People → who",
      "People → who"
    ),
    mcq(
      "g11e03-q2",
      2,
      "basic",
      "Relative Pronoun: Which",
      "Relative Clauses for Things",
      "បំពេញប្រយោគ៖ 'Tonle Sap is a unique freshwater lake ___ changes its flow direction twice a year.'",
      "Complete: 'Tonle Sap is a unique freshwater lake ___ changes its flow direction twice a year.'",
      [
        "which",
        "who",
        "where",
        "whom",
      ],
      [
        "which",
        "who",
        "where",
        "whom",
      ],
      "នៅទីនេះ *lake* ជាប្រធាននៃកិរិយា *changes* ដូច្នេះត្រូវប្រើ **which** (មិនមែន *where* ទេ)។",
      "Because 'changes' needs a subject referring to the lake (a thing), 'which' is required—not 'where'.",
      "Thing/Place as subject + Verb → which",
      "Thing/Place as subject + Verb → which"
    ),
    mcq(
      "g11e03-q3",
      3,
      "medium",
      "Relative Adverb: Where",
      "Relative Clauses for Locations",
      "បំពេញប្រយោគ៖ 'Koh Ker is the ancient capital ___ King Jayavarman IV built the seven-tiered pyramid.'",
      "Complete: 'Koh Ker is the ancient capital ___ King Jayavarman IV built the seven-tiered pyramid.'",
      [
        "where",
        "which",
        "who",
        "what",
      ],
      [
        "where",
        "which",
        "who",
        "what",
      ],
      "ទីកន្លែង (*ancient capital*) បន្តដោយប្រធាន + កិរិយា (*King Jayavarman IV built...*) → ប្រើ **where**។",
      "When describing a location followed by a complete subject + verb ('King Jayavarman IV built...'), use 'where'.",
      "Location + Subject + Verb → where",
      "Location + Subject + Verb → where"
    ),
    mcq(
      "g11e03-q4",
      4,
      "advanced",
      "Relative Pronoun: Whose",
      "Possessive Relative Clause",
      "បំពេញប្រយោគ៖ 'We met an artisan ___ family has carved sandstone statues for four generations.'",
      "Complete: 'We met an artisan ___ family has carved sandstone statues for four generations.'",
      [
        "whose",
        "who",
        "which",
        "where",
      ],
      [
        "whose",
        "who",
        "which",
        "where",
      ],
      "**whose** បង្ហាញកម្មសិទ្ធិ (*the artisan's family*) នៅមុខនាម (*family*)។",
      "Use 'whose' before a noun ('family') to show possession ('the artisan's family').",
      "Possession + Noun → whose",
      "Possession + Noun → whose"
    ),
  ],

  "les-g11-eng-04": [
    mcq(
      "g11e04-q1",
      1,
      "basic",
      "Tag Questions: Verb To Be",
      "Tag Questions with Be",
      "បំពេញ Tag Question៖ 'Seasonal floods in low-lying areas are serious, ___?'",
      "Complete: 'Seasonal floods in low-lying areas are serious, ___?'",
      [
        "aren't they",
        "isn't it",
        "don't they",
        "are they",
      ],
      [
        "aren't they",
        "isn't it",
        "don't they",
        "are they",
      ],
      "ប្រធានពហុវចនៈ (*floods*) + កិរិយាវិជ្ជមាន (*are*) → Tag បដិសេធពហុវចនៈ **aren't they**។",
      "Plural subject ('floods' → 'they') with positive 'are' takes the negative tag 'aren't they'.",
      "floods ... are → aren't they?",
      "floods ... are → aren't they?"
    ),
    mcq(
      "g11e04-q2",
      2,
      "basic",
      "Tag Questions: Past Simple",
      "Tag Questions in Past Simple",
      "បំពេញ Tag Question៖ 'The heavy storm damaged several wooden roofs, ___?'",
      "Complete: 'The heavy storm damaged several wooden roofs, ___?'",
      [
        "didn't it",
        "doesn't it",
        "wasn't it",
        "did it",
      ],
      [
        "didn't it",
        "doesn't it",
        "wasn't it",
        "did it",
      ],
      "កិរិយាសព្ទអតីតកាល (*damaged*) ប្រើជំនួយ **didn't** និងប្រធាន *the storm* → **it**។",
      "Past Simple main verb ('damaged') requires the auxiliary 'didn't' with pronoun 'it'.",
      "Past Simple verb → didn't + pronoun",
      "Past Simple verb → didn't + pronoun"
    ),
    mcq(
      "g11e04-q3",
      3,
      "medium",
      "Tag Questions: Negative Statement",
      "Positive Tag after Negative Clause",
      "បំពេញ Tag Question៖ 'Villagers shouldn't drink unboiled floodwater, ___?'",
      "Complete: 'Villagers shouldn't drink unboiled floodwater, ___?'",
      [
        "should they",
        "shouldn't they",
        "don't they",
        "will they",
      ],
      [
        "should they",
        "shouldn't they",
        "don't they",
        "will they",
      ],
      "ប្រយោគបដិសេធ (*shouldn't*) ត្រូវផ្គូផ្គងជាមួយ Tag វិជ្ជមាន → **should they**។",
      "A negative statement ('shouldn't') takes a positive tag ('should they').",
      "Negative clause → Positive tag",
      "Negative clause → Positive tag"
    ),
    mcq(
      "g11e04-q4",
      4,
      "advanced",
      "វាក្យសព្ទគ្រោះធម្មជាតិ (Disaster Vocabulary)",
      "Disaster Preparedness Vocabulary",
      "តើពាក្យណាមានន័យថា 'ការរាំងស្ងួតរយៈពេលយូរដែលបណ្តាលឱ្យខ្វះទឹកសម្រាប់កសិកម្ម'?",
      "Which word means 'a long period of abnormally low rainfall causing water shortages'?",
      [
        "drought",
        "flood",
        "landslide",
        "cyclone",
      ],
      [
        "drought",
        "flood",
        "landslide",
        "cyclone",
      ],
      "**drought** មានន័យថាគ្រោះរាំងស្ងួត។",
      "'Drought' refers to an extended period without rain leading to water shortages.",
      "drought = គ្រោះរាំងស្ងួត",
      "drought = prolonged dry period"
    ),
  ],

  "les-g11-eng-05": [
    mcq(
      "g11e05-q1",
      1,
      "basic",
      "Present Simple Passive",
      "Present Simple Passive Form",
      "បំប្លែងជា Passive៖ 'Community volunteers clean the riverside every Sunday.' → 'The riverside ___ by community volunteers every Sunday.'",
      "Convert to Passive: 'Community volunteers clean the riverside every Sunday.' → 'The riverside ___ by community volunteers every Sunday.'",
      [
        "is cleaned",
        "was cleaned",
        "are cleaned",
        "cleaned",
      ],
      [
        "is cleaned",
        "was cleaned",
        "are cleaned",
        "cleaned",
      ],
      "Present Simple Passive ឯកវចនៈ (*The riverside*) → **is + V3 (is cleaned)**។",
      "Singular subject ('The riverside') in Present Simple Passive uses 'is + past participle' ('is cleaned').",
      "is/are + V3",
      "is/are + V3"
    ),
    mcq(
      "g11e05-q2",
      2,
      "basic",
      "Past Simple Passive",
      "Past Simple Passive Form",
      "បំពេញ Past Passive៖ 'Three rural health centers ___ in the province last year.'",
      "Complete: 'Three rural health centers ___ in the province last year.'",
      [
        "were opened",
        "was opened",
        "are opened",
        "opened",
      ],
      [
        "were opened",
        "was opened",
        "are opened",
        "opened",
      ],
      "ប្រធានពហុវចនៈ (*Three rural health centers*) + **last year** → **were opened**។",
      "Plural subject ('Three rural health centers') with past time ('last year') requires 'were opened'.",
      "Plural + Past → were + V3",
      "Plural + Past → were + V3"
    ),
    mcq(
      "g11e05-q3",
      3,
      "medium",
      "Irregular V3 in Passive Voice",
      "Past Participles in News Reports",
      "បំពេញអត្ថបទព័ត៌មាន៖ 'Over 2,000 solar lamps were ___ to off-grid households.'",
      "Complete the news report: 'Over 2,000 solar lamps were ___ to off-grid households.'",
      [
        "given",
        "gave",
        "give",
        "giving",
      ],
      [
        "given",
        "gave",
        "give",
        "giving",
      ],
      "ក្រោយ *were* ក្នុង Passive Voice ត្រូវប្រើកិរិយាសព្ទខ្ទង់ទី ៣ (V3)៖ **give → gave → given**។",
      "Passive voice always uses the past participle (V3): 'give → gave → given'.",
      "be + V3 (given)",
      "be + V3 (given)"
    ),
    mcq(
      "g11e05-q4",
      4,
      "advanced",
      "Active vs Passive Recognition",
      "Distinguishing Active and Passive",
      "តើប្រយោគមួយណាជា Passive Voice ត្រឹមត្រូវ?",
      "Which sentence is written in correct Passive Voice?",
      [
        "The new bridge was completed ahead of schedule.",
        "The new bridge completed ahead of schedule.",
        "The new bridge was complete ahead of schedule.",
        "The new bridge were completed ahead of schedule.",
      ],
      [
        "The new bridge was completed ahead of schedule.",
        "The new bridge completed ahead of schedule.",
        "The new bridge was complete ahead of schedule.",
        "The new bridge were completed ahead of schedule.",
      ],
      "*The new bridge* ជាប្រធានរងអំពើ (ឯកវចនៈ) ដូច្នេះត្រូវប្រើ **was completed**។",
      "Singular subject 'The new bridge' receives the action, requiring 'was + V3' ('was completed').",
      "was + V3 (was completed)",
      "was + V3 (was completed)"
    ),
  ],

  "les-g11-eng-06": [
    mcq(
      "g11e06-q1",
      1,
      "basic",
      "ពាក្យភ្ជាប់ផ្ទុយគ្នា (Contrast Connectors)",
      "Contrast Linking Words",
      "បំពេញប្រយោគ៖ 'Reading scientific articles in English is challenging at first; ___, it becomes easier with daily practice.'",
      "Complete: 'Reading scientific articles in English is challenging at first; ___, it becomes easier with daily practice.'",
      [
        "however",
        "therefore",
        "in addition",
        "for example",
      ],
      [
        "however",
        "therefore",
        "in addition",
        "for example",
      ],
      "**however** (ទោះជាយ៉ាងណា) ប្រើសម្រាប់ភ្ជាប់គំនិតផ្ទុយគ្នា។",
      "'However' introduces a contrasting idea between the two clauses.",
      "Contrast = however",
      "Contrast = however"
    ),
    mcq(
      "g11e06-q2",
      2,
      "basic",
      "ពាក្យភ្ជាប់លទ្ធផល (Result Connectors)",
      "Cause and Result Connectors",
      "បំពេញប្រយោគ៖ 'Clean water protects rural communities from disease. ___, building wells should be a top priority.'",
      "Complete: 'Clean water protects rural communities from disease. ___, building wells should be a top priority.'",
      [
        "Therefore",
        "Although",
        "Despite",
        "However",
      ],
      [
        "Therefore",
        "Although",
        "Despite",
        "However",
      ],
      "**Therefore** (ដូច្នេះ) បង្ហាញលទ្ធផលឬសេចក្តីសន្និដ្ឋានពីប្រយោគមុន។",
      "'Therefore' signals a logical conclusion or result from the previous statement.",
      "Result = Therefore",
      "Result = Therefore"
    ),
    mcq(
      "g11e06-q3",
      3,
      "medium",
      "Although vs Despite",
      "Although + Clause vs Despite + Noun",
      "ជ្រើសរើសប្រយោគត្រឹមត្រូវ៖ '___ the heavy rain, the students arrived at the exam hall on time.'",
      "Choose the correct connector: '___ the heavy rain, the students arrived at the exam hall on time.'",
      [
        "Despite",
        "Although",
        "However",
        "Because",
      ],
      [
        "Despite",
        "Although",
        "However",
        "Because",
      ],
      "ក្រោយវាគឺជានាម (*the heavy rain*) មិនមែន Clause ទេ ដូច្នេះត្រូវប្រើ **Despite** (ចំណែក *Although* ត្រូវការ Subject + Verb)។",
      "'Despite' is followed by a noun phrase ('the heavy rain'), whereas 'Although' requires a full subject + verb clause.",
      "Despite + Noun phrase; Although + Clause",
      "Despite + Noun phrase; Although + Clause"
    ),
    mcq(
      "g11e06-q4",
      4,
      "advanced",
      "រចនាសម្ព័ន្ធកថាខណ្ឌ (Opinion Paragraph Structure)",
      "Opinion Paragraph Organization",
      "ក្នុងការសរសេរ Opinion Paragraph តាមស្តង់ដារ B1 តើផ្នែកដំបូងគេបង្អស់គួរតែជាអ្វី?",
      "In a well-structured B1 opinion paragraph, what comes first?",
      [
        "A clear Topic Sentence stating your main opinion",
        "A final summary without any reasons",
        "Unrelated personal stories",
        "A list of random vocabulary words",
      ],
      [
        "A clear Topic Sentence stating your main opinion",
        "A final summary without any reasons",
        "Unrelated personal stories",
        "A list of random vocabulary words",
      ],
      "កថាខណ្ឌបញ្ចេញមតិល្អចាប់ផ្តើមដោយ **Topic Sentence** (បញ្ជាក់ជំហរ) បន្ទាប់មក **Supporting Reasons** និងបញ្ចប់ដោយ **Concluding Sentence**។",
      "A strong opinion paragraph opens with a clear Topic Sentence, followed by supporting reasons and a concluding sentence.",
      "Topic Sentence → Reasons → Conclusion",
      "Topic Sentence → Reasons → Conclusion"
    ),
  ],
};

export const GRADE_11_ENGLISH_DECKS: Record<string, QuizQuestionItem[]> =
  Object.fromEntries(
    Object.entries(RAW_G11_ENGLISH_QUESTIONS).map(([lessonId, deck]) => [
      lessonId,
      deck.map((q, idx) => rotateDeckOptionsDeterministically(q, idx)),
    ])
  );

export function getG11EnglishBespokeDeck(
  lessonId: string
): QuizQuestionItem[] | null {
  return GRADE_11_ENGLISH_DECKS[lessonId] || null;
}
