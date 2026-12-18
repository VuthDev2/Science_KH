// ==============================================================================
// ScienceKH — Grade 8 English Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 16 Grade 8 English Blocks, MoEYS Aligned)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G8_ENGLISH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: Present Tenses & Quantifiers
  "les-g8-eng-03": chk(
    "chk-g8e-03",
    "ជ្រើសរើសទម្រង់ត្រូវសម្រាប់ស្ថានភាពឥឡូវ៖ *\"Be quiet! The baby ___ right now, and Dara ___ TV only on weekends.\"*",
    "Pick the accurate forms: \"Be quiet! The baby ___ right now, and Dara ___ TV only on weekends.\"",
    [
      ["is sleeping ... watches", "is sleeping ... watches"],
      ["sleeps ... is watching", "sleeps ... is watching"],
      ["sleeping ... watch", "sleeping ... watch"],
      ["is sleeping ... watchs", "is sleeping ... watchs"],
    ],
    "\"right now\" ប្រើ Present Continuous (is sleeping); \"on weekends\" ប្រើ Present Simple (watch → watches)។",
    "Ongoing action now uses 'is sleeping', while weekend routine uses third-person singular 'watches'.",
  ),
  "les-g8-eng-04": chk(
    "chk-g8e-04",
    "តើសំណួរមួយណាសួររកបរិមាណបានត្រឹមត្រូវ?",
    "Which market question matches countable vs uncountable rules?",
    [
      ["How much cooking oil and how many eggs do we need?", "How much cooking oil and how many eggs do we need?"],
      ["How many cooking oil and how much eggs do we need?", "How many cooking oil and how much eggs do we need?"],
      ["How much cooking oils and how many egg do we need?", "How much cooking oils and how many egg do we need?"],
      ["How many cooking oil and how many eggs does we need?", "How many cooking oil and how many eggs does we need?"],
    ],
    "cooking oil រាប់មិនបាន → How much; eggs រាប់បានពហុវចនៈ → How many។",
    "Use 'How much' for uncountable oil and 'How many' for plural countable eggs.",
  ),
  "les-g8-eng-04-p1": chk(
    "chk-g8e-04p1",
    "ក្នុងល្បះ *\"Would you like ___ mangoes, or do you prefer ___ watermelon juice?\"* គួរប្រើពាក្យអ្វី?",
    "Choose the best pair: \"Would you like ___ mangoes, or do you prefer ___ watermelon juice?\"",
    [
      ["some ... some", "some ... some"],
      ["any ... many", "any ... many"],
      ["many ... any", "many ... any"],
      ["a few ... a few", "a few ... a few"],
    ],
    "សំណួរអញ្ជើញគួរសម (Would you like...) ប្រើ some សម្រាប់ទាំងនាមរាប់បាន (mangoes) និងរាប់មិនបាន (juice)។",
    "Polite offers use 'some' smoothly for both plural countables and uncountable drinks.",
  ),
  "les-g8-eng-u1-exam": chk(
    "chk-g8e-u1",
    "រកមើលប្រយោគត្រឹមត្រូវអំពី State Verb៖",
    "Identify the grammatically correct stative-verb sentence:",
    [
      ["Sophea wants a cold drink because the afternoon is hot.", "Sophea wants a cold drink because the afternoon is hot."],
      ["Sophea is wanting a cold drink because the afternoon is hot.", "Sophea is wanting a cold drink because the afternoon is hot."],
      ["Sophea want a cold drink because the afternoon being hot.", "Sophea want a cold drink because the afternoon being hot."],
      ["Sophea is liking cold water very much now.", "Sophea is liking cold water very much now."],
    ],
    "want និង like មិននិយមដាក់ -ing ទេ → Sophea wants។",
    "Mental desire verbs like 'want' stay in Present Simple even at the moment of speech.",
  ),

  // Unit 2: Past Simple & Modals
  "les-g8-eng-01": chk(
    "chk-g8e-01",
    "តើគូ V2 (Past Simple) មួយណាត្រឹមត្រូវទាំងអស់សម្រាប់ *speak, give, lose*?",
    "Which V2 trio is completely right for: speak, give, lose?",
    [
      ["spoke, gave, lost", "spoke, gave, lost"],
      ["speaked, gived, losed", "speaked, gived, losed"],
      ["spoken, given, lost", "spoken, given, lost"],
      ["spoke, given, losed", "spoke, given, losed"],
    ],
    "speak → spoke, give → gave, lose → lost (ចំណាំ៖ spoken, given ជា V3 មិនមែន V2 ទេ)។",
    "The simple past V2 forms are spoke, gave, and lost.",
  ),
  "les-g8-eng-02": chk(
    "chk-g8e-02",
    "នៅបណ្ណាល័យសាលា៖ *\"You ___ talk loudly inside the reading room, but you ___ whisper quietly.\"*",
    "In the school library: \"You ___ talk loudly inside the reading room, but you ___ whisper if needed.\"",
    [
      ["mustn't ... can", "mustn't ... can"],
      ["don't have to ... mustn't", "don't have to ... mustn't"],
      ["should ... mustn't", "should ... mustn't"],
      ["can't ... must", "can't ... must"],
    ],
    "ហាមដាច់ខាត = mustn't; អាចធ្វើបាន/អនុញ្ញាត = can។",
    "'mustn't' states strict rule prohibition while 'can' grants permission.",
  ),
  "les-g8-eng-02-p1": chk(
    "chk-g8e-02p1",
    "បម្លែងជាបដិសេធ៖ *\"They caught three fish in the pond.\"* $\\rightarrow$",
    "Convert to negative: \"They caught three fish in the pond.\"",
    [
      ["They didn't catch three fish in the pond.", "They didn't catch three fish in the pond."],
      ["They didn't caught three fish in the pond.", "They didn't caught three fish in the pond."],
      ["They weren't catch three fish in the pond.", "They weren't catch three fish in the pond."],
      ["They don't caught three fish in the pond.", "They don't caught three fish in the pond."],
    ],
    "caught (V2) → didn't + catch (V1)។",
    "Negate Past Simple by inserting didn't and restoring V2 caught to base V1 catch.",
  ),
  "les-g8-eng-u2-exam": chk(
    "chk-g8e-u2",
    "ថ្ងៃប្រឡងសំខាន់បញ្ចប់ហើយ ស្អែកសម្រាក៖ *\"Tomorrow is a national holiday, so we ___ wake up at 5:30 AM.\"*",
    "Exams ended today: \"Tomorrow is a national holiday, so we ___ wake up at 5:30 AM.\"",
    [
      ["don't have to", "don't have to"],
      ["mustn't", "mustn't"],
      ["had to", "had to"],
      ["should to", "should to"],
    ],
    "គ្មានកាតព្វកិច្ច (មិនចាំបាច់ងើបព្រឹកទេ តែបើចង់ងើបក៏បាន) = don't have to។",
    "Absence of requirement on a holiday uses 'don't have to'.",
  ),

  // Unit 3: Comparisons & Directions
  "les-g8-eng-05": chk(
    "chk-g8e-05",
    "តើគុណនាមណាមួយបង្កើតទម្រង់ Comparative បានត្រឹមត្រូវ?",
    "Which comparative clause is formed accurately?",
    [
      ["Kirirom National Park is cooler than Phnom Penh.", "Kirirom National Park is cooler than Phnom Penh."],
      ["Kirirom National Park is more cooler than Phnom Penh.", "Kirirom National Park is more cooler than Phnom Penh."],
      ["Kirirom National Park is coolest than Phnom Penh.", "Kirirom National Park is coolest than Phnom Penh."],
      ["Kirirom National Park is cool than Phnom Penh.", "Kirirom National Park is cool than Phnom Penh."],
    ],
    "cool (១ ព្យាង្គ) → cooler than (គ្មាន more ជាន់ពីមុខ)។",
    "Short one-syllable 'cool' simply adds -er before 'than'.",
  ),
  "les-g8-eng-06": chk(
    "chk-g8e-06",
    "ម៉ោង **4:15 PM** និងកាលបរិច្ឆេទ *\"April 14th\"* ត្រូវប្រើបុព្វបទណា?",
    "Choose prepositions for \"___ 4:15 PM (quarter past four)\" and \"___ April 14th\":",
    [
      ["at ... on", "at ... on"],
      ["on ... in", "on ... in"],
      ["in ... on", "in ... on"],
      ["at ... in", "at ... in"],
    ],
    "ម៉ោងជាក់លាក់ → at 4:15 PM; កាលបរិច្ឆេទមានលេខថ្ងៃ → on April 14th។",
    "Clock times use 'at', while calendar dates with a day number use 'on'.",
  ),
  "les-g8-eng-06-p1": chk(
    "chk-g8e-06p1",
    "ហាងនំប៉័ងនៅចន្លោះធនាគារ និងប៉ុស្តិ៍ប៉ូលិស៖ *\"The bakery is ___ the bank ___ the police station.\"*",
    "Locate the bakery: \"The bakery is ___ the bank ___ the police station.\"",
    [
      ["between ... and", "between ... and"],
      ["opposite ... of", "opposite ... of"],
      ["next to ... and", "next to ... and"],
      ["among ... to", "among ... to"],
    ],
    "ទីតាំងនៅកណ្តាលអគារ ២ ប្រើគូ **between ... and** ជានិច្ច។",
    "Use 'between A and B' whenever an object sits in the middle of two landmarks.",
  ),
  "les-g8-eng-u3-exam": chk(
    "chk-g8e-u3",
    "កែប្រយោគ៖ *\"This traditional silk scarf is the goodest gift I saw.\"* $\\rightarrow$",
    "Fix the superlative: \"This traditional silk scarf is the goodest gift I saw.\"",
    [
      ["the best", "the best"],
      ["the better", "the better"],
      ["the most good", "the most good"],
      ["best than", "best than"],
    ],
    "good ជាគុណនាមមិនទៀងទាត់ → Superlative គឺ **the best**។",
    "Irregular 'good' forms its superlative as 'the best'.",
  ),

  // Unit 4: Future & Wh-Questions
  "les-g8-eng-07": chk(
    "chk-g8e-07",
    "ទឹកមេឃជិតភ្លៀង + គម្រោងទុកមុន៖ *\"Bopha already bought paint yesterday; she ___ her bicycle blue this afternoon.\"*",
    "Bopha bought paint yesterday: \"She ___ her bicycle blue this afternoon.\"",
    [
      ["is going to paint", "is going to paint"],
      ["will painted", "will painted"],
      ["going to paint", "going to paint"],
      ["is paint", "is paint"],
    ],
    "បានទិញថ្នាំលាបតាំងពីម្សិលមិញ (Prior Intention) → is going to paint។",
    "Pre-decided plans prepared beforehand use 'be going to + V1'.",
  ),
  "les-g8-eng-08": chk(
    "chk-g8e-08",
    "ជ្រើសរើសសំណួរត្រឹមត្រូវ៖ *\"___ do you stay at the library after school?\" — \"For about two hours.\"*",
    "Match the answer \"For about two hours\": \"___ do you stay at the library after school?\"",
    [
      ["How long", "How long"],
      ["How often", "How often"],
      ["How many", "How many"],
      ["How far", "How far"],
    ],
    "\"For about two hours\" បង្ហាញរយៈពេល → សួរដោយ **How long** (យូរប៉ុណ្ណា?)។",
    "Duration answers (for two hours) correspond to 'How long'.",
  ),
  "les-g8-eng-08-p1": chk(
    "chk-g8e-08p1",
    "រកលំដាប់សំណួរត្រឹមត្រូវ (QUASM):",
    "Which Wh-question follows exact Q-A-S-M word order?",
    [
      ["Why are the Grade 8 students cheering?", "Why are the Grade 8 students cheering?"],
      ["Why the Grade 8 students are cheering?", "Why the Grade 8 students are cheering?"],
      ["Why do the Grade 8 students cheering?", "Why do the Grade 8 students cheering?"],
      ["Are why the Grade 8 students cheering?", "Are why the Grade 8 students cheering?"],
    ],
    "Q (Why) + A (are) + S (the Grade 8 students) + M (cheering)?",
    "Question word precedes 'are', which precedes the subject.",
  ),
  "les-g8-eng-u4-exam": chk(
    "chk-g8e-u4",
    "តើគូប្រយោគមួយណាត្រឹមត្រូវទាំង **Future** និង **Wh-Question**?",
    "Select the error-free pair covering Future and Questions:",
    [
      ["What will you study tomorrow? — I am going to review Unit 24.", "What will you study tomorrow? — I am going to review Unit 24."],
      ["What will you studying tomorrow? — I going to review Unit 24.", "What will you studying tomorrow? — I going to review Unit 24."],
      ["What you will study tomorrow? — I will reviews Unit 24.", "What you will study tomorrow? — I will reviews Unit 24."],
      ["Who did broke the chalk? — Dara didn't broke it.", "Who did broke the chalk? — Dara didn't broke it."],
    ],
    "What + will + you + study (V1)? និង I am going to review (V1) ត្រឹមត្រូវទាំងអស់!",
    "Proper inversion 'What will you study?' paired with 'I am going to review...'.",
  ),
  "les-g8-eng-09": chk(
    "chk-g8e-09",
    "បំពេញល្បះ៖ *\"A refrigerator is used ___ keeping food fresh, and a rice cooker is used ___ cook rice.\"*",
    "Complete: \"A refrigerator is used ___ keeping food fresh, and a rice cooker is used ___ cook rice.\"",
    [
      ["for / to", "for / to"],
      ["to / for", "to / for"],
      ["for / for", "for / for"],
      ["of / to", "of / to"],
    ],
    "**used for + V-ing** (for keeping) និង **used to + V1** (to cook)!",
    "used for + V-ing; used to + base verb.",
  ),
  "les-g8-eng-10": chk(
    "chk-g8e-10",
    "ជ្រើសឃ្លាប្រៀបធៀបត្រឹមត្រូវ៖ *\"Electric buses are ___ than old buses, and travelling ___ train is very safe.\"*",
    "Pick the accurate sentence: \"Electric buses are ___ than old buses, and travelling ___ train is very safe.\"",
    [
      ["more eco-friendly / by", "more eco-friendly / by"],
      ["eco-friendlier / on", "eco-friendlier / on"],
      ["most eco-friendly / by", "most eco-friendly / by"],
      ["more eco-friendly / with", "more eco-friendly / with"],
    ],
    "គុណនាមវែងប្រើ **more ... than**; មធ្យោបាយធ្វើដំណើរប្រើ **by + vehicle** (*by train*)។",
    "Long adjective -> more ... than; transport -> by train.",
  ),
  "les-g8-eng-11": chk(
    "chk-g8e-11",
    "បំពេញអតីតកាលកំពុងបន្ត៖ *\"I ___ (walk) home when it suddenly ___ (start) to rain.\"*",
    "Complete: \"I ___ home when it suddenly ___ to rain.\"",
    [
      ["was walking / started", "was walking / started"],
      ["walked / was starting", "walked / was starting"],
      ["was walk / started", "was walk / started"],
      ["were walking / start", "were walking / start"],
    ],
    "សកម្មភាពវែងកំពុងកើត៖ **was walking**; សកម្មភាពខ្លីចូលមកកាត់៖ **started** (Past Simple)។",
    "Ongoing past -> was walking; interrupting event -> started.",
  ),
  "les-g8-eng-12": chk(
    "chk-g8e-12",
    "បំពេញ Present Perfect៖ *\"___ you ever ___ (visit) Siem Reap? — Yes, I have been there twice.\"*",
    "Complete: \"___ you ever ___ Siem Reap? — Yes, I have been there twice.\"",
    [
      ["Have / visited", "Have / visited"],
      ["Did / visited", "Did / visited"],
      ["Have / visit", "Have / visit"],
      ["Has / visited", "Has / visited"],
    ],
    "សំណួរបទពិសោធន៍ជាមួយ *ever* ប្រើ **Have + you + V3 (visited)**។",
    "Experience with 'ever' -> Have you ever + V3.",
  ),
};

const RAW_G8_ENGLISH_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g8-eng-03": [
    ex(
      "ex-g8e03-1",
      "បំបែកកាល Present Simple & Continuous (MoEYS Units 1–3)",
      "Present Tense Contrast Drill",
      "បំពេញល្បះ៖ *\"Look at the yard! Students ___ (water) the flowers now, although they normally ___ (play) football at break time.\"*",
      "Complete: \"Look at the yard! Students ___ the flowers now, although they normally ___ football at break time.\"",
      "Look/now → am/is/are + V-ing | normally → V1 / Vs",
      [
        ["are watering ... play", "are watering ... play"],
        ["water ... are playing", "water ... are playing"],
        ["is watering ... plays", "is watering ... plays"],
        ["are watering ... plays", "are watering ... plays"],
      ],
      "ជំហាន ១៖ 'Look! / now' + plural Students → are watering; ជំហាន ២៖ 'normally' + they → play (គ្មាន -s)។",
      "Step 1: Plural 'Students' + now → are watering; Step 2: 'normally' + they → base 'play'.",
      "ចំណាំពាក្យសម្គាល់ពេលវេលាក្នុងឃ្លានីមួយៗមុនជ្រើសរើសទម្រង់កិរិយាសព្ទ។",
    ),
  ],

  "les-g8-eng-04": [
    ex(
      "ex-g8e04-1",
      "ការទិញទំនិញនៅផ្សារ (MoEYS Units 7 & 9)",
      "Market Quantifier Drill",
      "សន្ទនានៅផ្សារ៖ *\"Customer: ___ does a kilo of palm sugar cost? Vendor: 8,000 riels. Do you need ___ ripe mangoes too?\"*",
      "Market dialogue: \"Customer: ___ does a kilo of palm sugar cost? Vendor: 8,000 riels. Do you need ___ ripe mangoes too?\"",
      "Price (cost) → How much | Neutral (?) → any",
      [
        ["How much ... any", "How much ... any"],
        ["How many ... some", "How many ... some"],
        ["How much ... much", "How much ... much"],
        ["How many ... any", "How many ... any"],
      ],
      "ជំហាន ១៖ កិរិយាសព្ទ cost ប្រើ How much; ជំហាន ២៖ Do you need...? (សំណួរព័ត៌មាន) ប្រើ any mangoes។",
      "Step 1: 'cost' always pairs with 'How much'; Step 2: Neutral question uses 'any'.",
      "សំណួរអំពីតម្លៃប្រាក់តែងប្រើ How much ជានិច្ច!",
    ),
  ],

  "les-g8-eng-04-p1": [
    ex(
      "ex-g8e04p-1",
      "ពិនិត្យកំហុសកាល និងឯកតាវាស់",
      "Unit 1 Applied Correction",
      "កែឃ្លា៖ *\"Rithy always is drinking two waters after sport.\"* តើប្រយោគណាត្រឹមត្រូវ?",
      "Correct: \"Rithy always is drinking two waters after sport.\"",
      "always + V_present | water → bottles of water",
      [
        ["Rithy always drinks two bottles of water after sport.", "Rithy always drinks two bottles of water after sport."],
        ["Rithy is always drink two water after sport.", "Rithy is always drink two water after sport."],
        ["Rithy drinks always two waters after sport.", "Rithy drinks always two waters after sport."],
        ["Rithy always drinking two bottle of waters.", "Rithy always drinking two bottle of waters."],
      ],
      "ជំហាន ១៖ always ដាក់មុខ drinks (Present Simple); ជំហាន ២៖ water រាប់មិនបាន → two bottles of water។",
      "Step 1: Habitual 'always' takes 'drinks' after it; Step 2: Count liquid via 'two bottles of water'.",
      "នាមរាប់មិនបាន (water, rice) គ្មាន -s ទេ; ឯកតាវាស់ (bottles, kilos) ទើបថែម -s!",
    ),
  ],

  "les-g8-eng-u1-exam": [
    ex(
      "ex-g8eu1-1",
      "វាយតម្លៃជំពូកទី ១",
      "Unit 1 Practice Synthesis",
      "បំពេញប្រយោគ ២ ផ្នែក៖ *\"Why ___ you ___ (carry) so ___ books right now?\"*",
      "Complete: \"Why ___ you ___ (carry) so ___ books right now?\"",
      "right now → are + S + V-ing | plural → many",
      [
        ["are ... carrying ... many", "are ... carrying ... many"],
        ["do ... carrying ... much", "do ... carrying ... much"],
        ["are ... carry ... many", "are ... carry ... many"],
        ["do ... carry ... much", "do ... carry ... much"],
      ],
      "ជំហាន ១៖ right now + you → are ... carrying; ជំហាន ២៖ books (រាប់បានពហុវចនៈ) → so many books។",
      "Step 1: 'right now' requires 'are you carrying'; Step 2: Countable plural 'books' takes 'many'.",
      "ពិនិត្យទាំង Auxiliary និង Quantifier ក្នុងប្រយោគតែមួយ។",
    ),
  ],

  "les-g8-eng-01": [
    ex(
      "ex-g8e01-1",
      "អតីតកាលនិទានរឿងដំណើរកម្សាន្ត (MoEYS Units 4–6)",
      "Past Narrative & Question Transform",
      "បំពេញ៖ *\"Last month, Kosal ___ (take) the train to Kampot, ___ he didn't ___ (visit) Kep.\"*",
      "Complete: \"Last month, Kosal ___ the train to Kampot, ___ he didn't ___ Kep.\"",
      "take → took (V2) | didn't + V1",
      [
        ["took ... but ... visit", "took ... but ... visit"],
        ["taked ... and ... visited", "taked ... and ... visited"],
        ["took ... but ... visited", "took ... but ... visited"],
        ["take ... so ... visit", "take ... so ... visit"],
      ],
      "ជំហាន ១៖ Last month → took (V2); ជំហាន ២៖ ឃ្លាផ្ទុយ → but, ក្រោយ didn't → visit (V1)។",
      "Step 1: Irregular V2 of take is 'took'; Step 2: 'but' marks contrast, and 'didn't' restores base 'visit'.",
      "ក្រោយ didn't ត្រូវលុប -ed ចេញពីកិរិយាសព្ទជានិច្ច!",
    ),
  ],

  "les-g8-eng-02": [
    ex(
      "ex-g8e02-1",
      "Modal Verbs៖ ច្បាប់ vs ដំបូន្មាន",
      "Rule vs Advice Selection",
      "ជ្រើសរើសគូ Modal ត្រឹមត្រូវ៖ *\"All cyclists ___ stop at a red traffic light, and beginners ___ practice in a quiet lane first.\"*",
      "Select the best pair: \"All cyclists ___ stop at a red traffic light, and beginners ___ practice in a quiet lane first.\"",
      "Law → must | Advice → should",
      [
        ["must ... should", "must ... should"],
        ["don't have to ... mustn't", "don't have to ... mustn't"],
        ["mustn't ... should", "mustn't ... should"],
        ["should ... mustn't", "should ... mustn't"],
      ],
      "ជំហាន ១៖ ភ្លើងក្រហម = ច្បាប់ដាច់ខាត (must); ជំហាន ២៖ ការណែនាំអ្នកហាត់ថ្មី = ដំបូន្មាន (should)។",
      "Step 1: Traffic laws require 'must'; Step 2: Helpful beginner guidance uses 'should'.",
      "បែងចែកកាតព្វកិច្ចច្បាប់ (must) ពីដំបូន្មានសប្បុរស (should)។",
    ),
  ],

  "les-g8-eng-02-p1": [
    ex(
      "ex-g8e02p-1",
      "កែល្បះអតីតកាល និង Modal Verbs",
      "Dual Grammar Verification",
      "កែប្រយោគ៖ *\"Did Nary had to walk home because the bus didn't came?\"* តើល្បះត្រឹមត្រូវគឺមួយណា?",
      "Fix: \"Did Nary had to walk home because the bus didn't came?\"",
      "Did + S + have to (V1) | didn't + come (V1)",
      [
        ["Did Nary have to walk home because the bus didn't come?", "Did Nary have to walk home because the bus didn't come?"],
        ["Did Nary has to walk home because the bus didn't come?", "Did Nary has to walk home because the bus didn't come?"],
        ["Was Nary had to walk home because the bus wasn't come?", "Was Nary had to walk home because the bus wasn't come?"],
        ["Did Nary have to walked home because the bus didn't come?", "Did Nary have to walked home because the bus didn't come?"],
      ],
      "ជំហាន ១៖ Did Nary + have to (V1); ជំហាន ២៖ didn't + come (V1)។",
      "Step 1: 'Did' converts 'had to' to base 'have to'; Step 2: 'didn't' converts 'came' to base 'come'.",
      "Did និង didn't តែងនាំកិរិយាសព្ទត្រលប់ទៅ V1 ទាំងអស់!",
    ),
  ],

  "les-g8-eng-u2-exam": [
    ex(
      "ex-g8eu2-1",
      "វិញ្ញាសាសំយោគជំពូកទី ២",
      "Unit 2 Synthesis Exercise",
      "សង្ខេបរឿងសុខភាព៖ *\"Yesterday Vanny ___ (eat) too much green chili, so today his doctor advised that he ___ drink cold soda.\"*",
      "Complete: \"Yesterday Vanny ___ too much green chili, so his doctor advised that he ___ drink cold soda.\"",
      "Yesterday → ate (V2) | Advice → shouldn't",
      [
        ["ate ... shouldn't", "ate ... shouldn't"],
        ["eaten ... must", "eaten ... must"],
        ["eat ... don't have to", "eat ... don't have to"],
        ["ate ... shoulds not", "ate ... shoulds not"],
      ],
      "ជំហាន ១៖ Yesterday + eat → ate (V2); ជំហាន ២៖ ដំបូន្មានវេជ្ជបណ្ឌិតមិនឱ្យផឹក → shouldn't។",
      "Step 1: Past time marker selects irregular 'ate'; Step 2: Negative advice uses 'shouldn't'.",
      "eaten ជា V3 មិនប្រើតែឯងគ្មាន have/has ទេ!",
    ),
  ],

  "les-g8-eng-05": [
    ex(
      "ex-g8e05-1",
      "ប្រៀបធៀបទីតាំងវប្បធម៌ និងភូមិសាស្ត្រ",
      "Comparative & Superlative Build",
      "ប្រៀបធៀបសីតុណ្ហភាព៖ *\"Mondulkiri is much ___ than Takeo in December, and Phnom Aural is ___ mountain peak in Cambodia.\"*",
      "Complete: \"Mondulkiri is much ___ than Takeo in December, and Phnom Aural is ___ mountain peak in Cambodia.\"",
      "2 items + than → -er | 3+ (in Cambodia) → the -est",
      [
        ["cooler ... the highest", "cooler ... the highest"],
        ["more cool ... highest", "more cool ... highest"],
        ["coolest ... the higher", "coolest ... the higher"],
        ["cooler ... the most high", "cooler ... the most high"],
      ],
      "ជំហាន ១៖ Mondulkiri vs Takeo + than → cooler; ជំហាន ២៖ in Cambodia → the highest។",
      "Step 1: Two provinces take 'cooler than'; Step 2: National superlative takes 'the highest'.",
      "គុណនាម ១ ព្យាង្គប្រើ -er/-est មិនបន្ថែម more/most ទេ។",
    ),
  ],

  "les-g8-eng-06": [
    ex(
      "ex-g8e06-1",
      "ទីតាំងលើផែនទី និងម៉ោងពេល",
      "Directions & Time Matching",
      "បំពេញ៖ *\"The Water Festival stage is right ___ the riverfront; come ___ 6:45 PM (a quarter ___ seven)!\"*",
      "Complete: \"The stage is right ___ the riverfront; come ___ 6:45 PM (a quarter ___ seven)!\"",
      "beside → next to | clock → at | :45 → quarter to next hour",
      [
        ["next to ... at ... to", "next to ... at ... to"],
        ["between ... in ... past", "between ... in ... past"],
        ["under ... on ... to", "under ... on ... to"],
        ["next to ... on ... past", "next to ... on ... past"],
      ],
      "ជំហាន ១៖ ទីតាំងជាប់តែ ១ → next to; ជំហាន ២៖ ម៉ោង 6:45 → at ... a quarter to seven។",
      "Step 1: Single reference landmark takes 'next to'; Step 2: 6:45 is 'at 6:45' / 'a quarter to seven'.",
      "ខ្វះ ១៥ នាទី (45') ប្រើ 'quarter to' + ម៉ោងបន្ទាប់។",
    ),
  ],

  "les-g8-eng-06-p1": [
    ex(
      "ex-g8e06p-1",
      "លំហាត់ប្រាប់ផ្លូវជាភាសាអង់គ្លេស",
      "Sequencing Street Directions",
      "អ្នកទេសចរឈរនៅចំណុច A ហើយដើរត្រង់ ១ ផ្លូវ រួចបត់ស្តាំ ដើរហួសផ្សារ រួចចូលអគារនៅខាងឆ្វេង។ តើឃ្លាណាបរិយាយដំណើរនេះត្រឹមត្រូវ?",
      "A visitor walks straight 1 block, turns right, passes the market, and enters the building on the left. Choose the exact directions:",
      "Imperatives: Go straight → turn right → go past → on your left",
      [
        ["Go straight for one block, turn right, go past the market, and it is on your left.", "Go straight for one block, turn right, go past the market, and it is on your left."],
        ["Turn left immediately, stay before the market, and go backwards.", "Turn left immediately, stay before the market, and go backwards."],
        ["Go past your left, turn market right, and straight one.", "Go past your left, turn market right, and straight one."],
        ["Cross the river without turning.", "Cross the river without turning."],
      ],
      "ជំហាន ១៖ ដើរត្រង់ = Go straight for one block; ជំហាន ២៖ បត់ស្តាំ ហួសផ្សារ ខាងឆ្វេង = turn right, go past the market, on your left។",
      "Step 1: 'Go straight for one block'; Step 2: 'turn right, go past the market, and it is on your left.'",
      "ប្រើកិរិយាសព្ទបញ្ជាដើម (V1) ដើម្បីប្រាប់ទិសដៅច្បាស់លាស់។",
    ),
  ],

  "les-g8-eng-u3-exam": [
    ex(
      "ex-g8eu3-1",
      "សំយោគជំពូកទី ៣",
      "Unit 3 Review Drill",
      "បំពេញ៖ *\"We met ___ Monday morning ___ 7:15 AM to visit Preah Vihear, one of ___ cliff-top temples in Asia.\"*",
      "Complete: \"We met ___ Monday morning ___ 7:15 AM to visit Preah Vihear, one of ___ cliff-top temples in Asia.\"",
      "on (Named Day) | at (Clock) | one of + the most Adj",
      [
        ["on ... at ... the most dramatic", "on ... at ... the most dramatic"],
        ["in ... at ... more dramatic", "in ... at ... more dramatic"],
        ["on ... in ... dramaticest", "on ... in ... dramaticest"],
        ["at ... on ... the most dramatic", "at ... on ... the most dramatic"],
      ],
      "ជំហាន ១៖ មានថ្ងៃ Monday ជាមួយ morning → ប្រើ on; ម៉ោង 7:15 → at; ជំហាន ២៖ one of + គុណនាមវែង → the most dramatic។",
      "Step 1: Named day + morning takes 'on', clock takes 'at'; Step 2: 'one of' selects 'the most dramatic'.",
      "Monday morning ជាថ្ងៃជាក់លាក់ ដូច្នេះប្រើ on (មិនមែន in morning ទេ)!",
    ),
  ],

  "les-g8-eng-07": [
    ex(
      "ex-g8e07-1",
      "បែងចែកទម្រង់អនាគតទាំង ៣ (MoEYS Units 20–21)",
      "Three Future Forms Match",
      "ជ្រើសរើសតាមលំដាប់៖ ១. ទស្សន៍ទាយឆ្នាំ ២០៥០ | ២. ណាត់ជួបម៉ោង ៣ រសៀលស្អែក | ៣. ភស្តុតាងពែងជិតធ្លាក់៖",
      "Match 1) 2050 prediction | 2) Confirmed 3 PM meeting tomorrow | 3) A cup sliding off a table edge:",
      "Forecast → will | Booked diary → am/is/are + V-ing | Evidence → going to",
      [
        ["will ... are meeting ... is going to fall", "will ... are meeting ... is going to fall"],
        ["is going to ... will ... are falling", "is going to ... will ... are falling"],
        ["are meeting ... will ... falls", "are meeting ... will ... falls"],
        ["will ... going to meet ... won't fall", "will ... going to meet ... won't fall"],
      ],
      "ជំហាន ១៖ 2050 = prediction → will; ជំហាន ២៖ ណាត់ជួបច្បាស់ = are meeting; រអិលជិតធ្លាក់ = is going to fall។",
      "Step 1: 2050 forecast → will; Step 2: Booked meeting → are meeting; imminent slide → is going to fall.",
      "បែងចែកការទស្សន៍ទាយគំនិត (will) ពីភស្តុតាងភ្នែកឃើញ (going to)។",
    ),
  ],

  "les-g8-eng-08": [
    ex(
      "ex-g8e08-1",
      "បង្កើតសំណួរ QUASM (MoEYS Units 22–24)",
      "Building Wh-Questions",
      "បំបែកសំណួរសួររកពាក្យដិតក្នុង៖ *\"Sokha visits the pagoda **every Sunday morning**.\"*",
      "Form the question targeting \"every Sunday morning\" in: \"Sokha visits the pagoda every Sunday morning.\"",
      "Q (When) + A (does) + S (Sokha) + M (visit V1)?",
      [
        ["When does Sokha visit the pagoda?", "When does Sokha visit the pagoda?"],
        ["When does Sokha visits the pagoda?", "When does Sokha visits the pagoda?"],
        ["When Sokha visits the pagoda?", "When Sokha visits the pagoda?"],
        ["Where does Sokha visit the pagoda?", "Where does Sokha visit the pagoda?"],
      ],
      "ជំហាន ១៖ every Sunday morning (ពេលវេលា) → When; ជំហាន ២៖ does Sokha visit (លុប -s លើ visit)។",
      "Step 1: Time phrase selects 'When'; Step 2: 'does' removes -s from 'visit'.",
      "ចងចាំលំដាប់ Q-A-S-M និងលុប -s ក្រោយ does!",
    ),
  ],

  "les-g8-eng-08-p1": [
    ex(
      "ex-g8e08p-1",
      "លំហាត់សំយោគសំណួរ និងអត្ថបទ",
      "Passage & Question Transformation",
      "អត្ថបទ៖ *\"Dara wrote an email to his pen pal in Japan last night because he wanted to compare Khmer and Japanese festivals.\"* តើសំណួរណាឆ្លើយថា *\"because he wanted to compare festivals\"*?",
      "From: \"Dara wrote an email to his pen pal in Japan last night because he wanted to compare festivals.\" Which question elicits that reason?",
      "because → Why | Past wrote → did + S + write",
      [
        ["Why did Dara write an email to his pen pal last night?", "Why did Dara write an email to his pen pal last night?"],
        ["Why did Dara wrote an email to his pen pal last night?", "Why did Dara wrote an email to his pen pal last night?"],
        ["Who did Dara write an email to his pen pal last night?", "Who did Dara write an email to his pen pal last night?"],
        ["When did Dara write an email to his pen pal last night?", "When did Dara write an email to his pen pal last night?"],
      ],
      "ជំហាន ១៖ because → Why; ជំហាន ២៖ Past Simple wrote → did Dara write (V1)។",
      "Step 1: Causal 'because' requires 'Why'; Step 2: Past 'wrote' inverts via 'did Dara write'.",
      "កុំភ្លេចប្តូរ wrote មកជា write វិញក្រោយ did!",
    ),
  ],

  "les-g8-eng-u4-exam": [
    ex(
      "ex-g8eu4-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨ ៖ ភាសាអង់គ្លេសទូទៅ",
      "Grade 8 English Capstone Check",
      "ពិនិត្យល្បះពេញលេញ៖ *\"How ___ water ___ we need for the school planting day tomorrow, and ___ will lead Grade 8A?\"*",
      "Complete the capstone: \"How ___ water ___ we need for the school planting day tomorrow, and ___ will lead Grade 8A?\"",
      "water → How much | we need → do | Person → who",
      [
        ["much ... do ... who", "much ... do ... who"],
        ["many ... do ... why", "many ... do ... why"],
        ["much ... are ... who", "much ... are ... who"],
        ["many ... does ... when", "many ... does ... when"],
      ],
      "ជំហាន ១៖ water (រាប់មិនបាន) → How much; ជំហាន ២៖ កិរិយាសព្ទ need + we → do, អ្នកដឹកនាំ → who will lead!",
      "Step 1: Uncountable 'water' takes 'much'; Step 2: 'do we need' + subject person 'who'.",
      "សំយោគច្បាប់ទាំង ៤ ជំពូកក្នុងប្រយោគតែមួយ!",
    ),
  ],
  "les-g8-eng-09": [
    ex(
      "ex-g8e09-1",
      "Chapter 8 Drill: Household Technology & Purpose",
      "Appliances & 'Used For / Used To'",
      "បំពេញ៖ *\"An electric iron is used ___ pressing school uniforms, while a microwave is used ___ heat meals quickly.\"*",
      "Complete: \"An electric iron is used ___ pressing uniforms, while a microwave is used ___ heat meals.\"",
      "used for + V-ing | used to + V1",
      [
        ["for / to", "for / to"],
        ["to / for", "to / for"],
        ["for / for", "for / for"],
        ["with / to", "with / to"],
      ],
      "*pressing* (V-ing) → **for**; *heat* (V1) → **to**។",
      "for + V-ing (pressing); to + base verb (heat).",
      "ពិនិត្យទម្រង់កិរិយាសព្ទខាងក្រោយ (-ing ឬ V1)!",
    ),
  ],
  "les-g8-eng-10": [
    ex(
      "ex-g8e10-1",
      "Chapter 9 Drill: Transport Comparisons",
      "Comparing Global & Clean Transport",
      "បំពេញ៖ *\"A bicycle is ___ (green) than a motorbike, and the airplane is the ___ (fast) transport.\"*",
      "Complete: \"A bicycle is ___ than a motorbike, and the airplane is the ___ transport.\"",
      "short adj + -er | the + short adj + -est",
      [
        ["greener / fastest", "greener / fastest"],
        ["more green / most fast", "more green / most fast"],
        ["greenest / faster", "greenest / faster"],
        ["greener / faster", "greener / faster"],
      ],
      "ប្រៀបធៀប ២ → **greener than**; លឿនបំផុត → **the fastest**។",
      "Comparative -> greener; superlative -> fastest.",
      "គុណនាម ១ ព្យាង្គប្រើ **-er / -est**!",
    ),
  ],
  "les-g8-eng-11": [
    ex(
      "ex-g8e11-1",
      "Chapter 10 Drill: Past Continuous & When/While",
      "Interrupted Past Actions",
      "បំពេញ៖ *\"While Sokha ___ (study) in his room, his friend ___ (call) him.\"*",
      "Complete: \"While Sokha ___ in his room, his friend ___ him.\"",
      "While + was/were + V-ing | Past Simple (called)",
      [
        ["was studying / called", "was studying / called"],
        ["studied / was calling", "studied / was calling"],
        ["were studying / called", "were studying / called"],
        ["was study / call", "was study / call"],
      ],
      "ក្រោយ *While* (សកម្មភាពកំពុងបន្ត) = **was studying**; សកម្មភាពកាត់ = **called**។",
      "While + ongoing past (was studying); interrupting action (called).",
      "Sokha (He) ប្រើ **was**, មិនមែន were ទេ!",
    ),
  ],
  "les-g8-eng-12": [
    ex(
      "ex-g8e12-1",
      "Chapter 10 Drill: Present Perfect (Have/Has + V3)",
      "Experience & Recent Results",
      "បំពេញ៖ *\"Bopha ___ already ___ (write) her essay, so she can rest now.\"*",
      "Complete: \"Bopha ___ already ___ her essay, so she can rest now.\"",
      "He/She + has + V3 (written)",
      [
        ["has / written", "has / written"],
        ["have / wrote", "have / wrote"],
        ["has / wrote", "has / wrote"],
        ["is / written", "is / written"],
      ],
      "Bopha (She) → **has**; write → V2 *wrote* → V3 **written**!",
      "She -> has; Past Participle V3 of write is 'written'.",
      "ក្រោយ have/has ត្រូវប្រើ **V3** (*written*), មិនមែន V2 (*wrote*) ទេ!",
    ),
  ],
};

export function getG8EnglishInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G8_ENGLISH_EXERCISES[lessonId];
}
