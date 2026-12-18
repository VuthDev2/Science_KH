// ==============================================================================
// Grade 11 English — Inline Concept Checks & Practice Exercises (MoEYS Aligned)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G11_ENGLISH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g11-eng-01": chk(
    "g11eng01-chk",
    "បំពេញសន្ទនា៖ 'Did you ___ your grandparents last holiday? — Yes, I ___ to Kampot.'",
    "Complete: 'Did you ___ your grandparents last holiday? — Yes, I ___ to Kampot.'",
    [
      ["visit / went", "visit / went"],
      ["visited / went", "visited / went"],
      ["visit / go", "visit / go"],
      ["visiting / gone", "visiting / gone"],
    ],
    "ក្រោយ **Did** ប្រើ V1 (**visit**); ចម្លើយវិជ្ជមានអតីតកាល → **went**។",
    "After Did -> base 'visit'; affirmative past -> 'went'."
  ),
  "les-g11-eng-02": chk(
    "g11eng02-chk",
    "បំពេញ៖ 'Motorbike riders ___ wear a helmet by law, and visitors ___ take off shoes in the pagoda.'",
    "Complete: 'Riders ___ wear a helmet by law, and visitors ___ take off shoes in the pagoda.'",
    [
      ["must / should", "must / should"],
      ["shouldn't / mustn't", "shouldn't / mustn't"],
      ["mustn't / shouldn't", "mustn't / shouldn't"],
      ["can't / mustn't", "can't / mustn't"],
    ],
    "ច្បាប់ចរាចរណ៍ = **must**; ទំនៀមទម្លាប់ដំបូន្មានល្អ = **should**។",
    "Strict law -> must; cultural custom/advice -> should."
  ),
  "les-g11-eng-03": chk(
    "g11eng03-chk",
    "បំពេញ Relative Pronoun៖ 'Siem Reap is the province ___ Angkor Wat is located.'",
    "Complete: 'Siem Reap is the province ___ Angkor Wat is located.'",
    [
      ["where", "where"],
      ["who", "who"],
      ["which", "which"],
      ["whom", "whom"],
    ],
    "រៀបរាប់ទីកន្លែងមានប្រធាន+កិរិយា (*Angkor Wat is located*) → **where**។",
    "Location with subject + verb -> 'where'."
  ),
  "les-g11-eng-04": chk(
    "g11eng04-chk",
    "បំពេញ Tag Question៖ 'The storm damaged the wooden bridge, ___?'",
    "Complete the tag question: 'The storm damaged the wooden bridge, ___?'",
    [
      ["didn't it", "didn't it"],
      ["isn't it", "isn't it"],
      ["did it", "did it"],
      ["doesn't it", "doesn't it"],
    ],
    "*damaged* ជា Past Simple វិជ្ជមាន → Tag បដិសេធប្រើ **didn't it**។",
    "Affirmative Past Simple -> negative tag 'didn't it'."
  ),
  "les-g11-eng-05": chk(
    "g11eng05-chk",
    "បំប្លែងជា Passive៖ 'The community built a new library in 2024.' → 'A new library ___ in 2024.'",
    "Convert to Passive: 'A new library ___ by the community in 2024.'",
    [
      ["was built", "was built"],
      ["is built", "is built"],
      ["were built", "were built"],
      ["built", "built"],
    ],
    "អតីតកាល (*in 2024*) + ឯកវចនៈ (*A new library*) → **was built**។",
    "Past singular passive -> 'was built'."
  ),
  "les-g11-eng-06": chk(
    "g11eng06-chk",
    "ជ្រើសពាក្យភ្ជាប់ត្រឹមត្រូវ៖ '___ it rained heavily, the volunteers still planted the trees.'",
    "Choose the accurate connector: '___ it rained heavily, the volunteers still planted the trees.'",
    [
      ["Although", "Although"],
      ["Despite", "Despite"],
      ["Therefore", "Therefore"],
      ["In addition", "In addition"],
    ],
    "ខាងក្រោយជាប្រយោគពេញ (*it rained heavily*) → ប្រើ **Although** (Despite ប្រើជាមួយ Noun/V-ing)។",
    "Full clause requires 'Although' (not 'Despite')."
  ),
};

const RAW_G11_ENGLISH_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g11-eng-01": [
    ex(
      "ex-g11-eng-01-1",
      "Units 1–3 Drill: Directions & Catching Up",
      "Past Simple & Prepositions",
      "បំពេញ៖ 'Yesterday I ___ (meet) my cousin at the bank, which is ___ the post office.'",
      "Complete: 'Yesterday I ___ my cousin at the bank, which is ___ the post office.'",
      "Past of meet → met | facing across street → opposite",
      [
        ["met / opposite", "met / opposite"],
        ["meeted / opposite", "meeted / opposite"],
        ["met / next", "met / next"],
        ["meet / between", "meet / between"],
      ],
      "meet → **met** (Irregular); *next* ត្រូវមាន *to*, ដូច្នេះ **opposite** ត្រឹមត្រូវ!",
      "Past of meet is 'met'; 'opposite' does not take 'to'.",
      "ចងចាំ៖ *next **to*** ប៉ុន្តែ *opposite* គ្មាន *to*!"
    ),
  ],
  "les-g11-eng-02": [
    ex(
      "ex-g11-eng-02-1",
      "Units 4–6 Drill: Rules vs Customs",
      "Mustn't vs Shouldn't",
      "ជ្រើសល្បះត្រឹមត្រូវ៖ 'You ___ drive through a red light, and you ___ speak politely to elders.'",
      "Pick the accurate modals: 'You ___ drive through a red light, and you ___ speak politely to elders.'",
      "Prohibition → mustn't | Advice/Custom → should",
      [
        ["mustn't / should", "mustn't / should"],
        ["don't have to / mustn't", "don't have to / mustn't"],
        ["shouldn't / mustn't", "shouldn't / mustn't"],
        ["must / shouldn't", "must / shouldn't"],
      ],
      "ហាមបើកបរឆ្លងភ្លើងក្រហម = **mustn't**; គួរនិយាយដោយសុជីវធម៌ = **should**។",
      "Traffic prohibition -> mustn't; polite custom -> should.",
      "**mustn't** = ហាមធ្វើ, **don't have to** = មិនចាំបាច់ធ្វើ!"
    ),
  ],
  "les-g11-eng-03": [
    ex(
      "ex-g11-eng-03-1",
      "Units 7–9 Drill: Relative Clauses",
      "Who / Which / Where",
      "បំពេញ៖ 'The guide ___ led our tour showed us a temple ___ was built 900 years ago.'",
      "Complete: 'The guide ___ led our tour showed us a temple ___ was built 900 years ago.'",
      "Person → who | Thing/Structure → which",
      [
        ["who / which", "who / which"],
        ["which / who", "which / who"],
        ["where / who", "where / who"],
        ["who / where", "who / where"],
      ],
      "*The guide* (មនុស្ស) → **who**; *a temple* (សំណង់ជាប្រធានកិរិយា was built) → **which**។",
      "Person -> who; building as subject -> which.",
      "ប្រើ **which** ពេលទីកន្លែងជាប្រធានកិរិយា (*which was built*)!"
    ),
  ],
  "les-g11-eng-04": [
    ex(
      "ex-g11-eng-04-1",
      "Unit 10 Drill: Tag Questions",
      "Matching Auxiliaries",
      "បំពេញ Tag Questions ទាំង ២៖ 'We haven't finished yet, ___? — And Dara can help us, ___?'",
      "Complete both tags: 'We haven't finished yet, ___? — And Dara can help us, ___?'",
      "Negative → Positive tag | Positive → Negative tag",
      [
        ["have we / can't he", "have we / can't he"],
        ["haven't we / can he", "haven't we / can he"],
        ["did we / isn't he", "did we / isn't he"],
        ["have we / doesn't he", "have we / doesn't he"],
      ],
      "haven't → **have we**; can (Dara = he) → **can't he**!",
      "haven't -> have we; can -> can't he.",
      "ប្តូរឈ្មោះមនុស្ស (*Dara*) ទៅជាសព្វនាម (*he*) ក្នុង Tag!"
    ),
  ],
  "les-g11-eng-05": [
    ex(
      "ex-g11-eng-05-1",
      "Units 11–15 Drill: Active to Passive",
      "Present & Past Passive",
      "បំពេញ Passive៖ 'Every year, thousands of trees ___ (plant) by students, and last month a clean-up ___ (organize).'",
      "Complete: 'Every year, thousands of trees ___ by students, and last month a clean-up ___.'",
      "Plural Present → are planted | Singular Past → was organized",
      [
        ["are planted / was organized", "are planted / was organized"],
        ["is planted / were organized", "is planted / were organized"],
        ["planted / organized", "planted / organized"],
        ["were planted / is organized", "were planted / is organized"],
      ],
      "*trees* (ពហុវចនៈ បច្ចុប្បន្ន) → **are planted**; *a clean-up* (ឯកវចនៈ អតីត) → **was organized**។",
      "Plural present passive -> are planted; singular past passive -> was organized.",
      "ពិនិត្យទាំង **Number** (ឯកវចនៈ/ពហុវចនៈ) និង **Tense** (បច្ចុប្បន្ន/អតីត)!"
    ),
  ],
  "les-g11-eng-06": [
    ex(
      "ex-g11-eng-06-1",
      "Units 16–20 Drill: B1 Connectors",
      "Opinion Essay Cohesion",
      "បំពេញ៖ 'Reading improves vocabulary. ___, it sharpens critical thinking; ___, students should read daily.'",
      "Complete: 'Reading improves vocabulary. ___, it sharpens critical thinking; ___, students should read daily.'",
      "Addition → In addition | Result → therefore",
      [
        ["In addition / therefore", "In addition / therefore"],
        ["However / although", "However / although"],
        ["Despite / moreover", "Despite / moreover"],
        ["Therefore / however", "Therefore / however"],
      ],
      "បន្ថែមគំនិតស្របគ្នា = **In addition**; បង្ហាញលទ្ធផល = **therefore**។",
      "Addition -> In addition; logical result -> therefore.",
      "**However** ប្រើសម្រាប់គំនិតផ្ទុយ, **In addition** សម្រាប់គំនិតស្រប!"
    ),
  ],
};

export function getG11EnglishInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G11_ENGLISH_EXERCISES[lessonId];
}
