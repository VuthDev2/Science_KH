import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G9_KHMER_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g9-khmer-01": chk(
    "g9khm01-chk",
    "តើលោក ញ៉ុក ថែម បានបញ្ចូលទស្សនវិជ្ជា «អត្តាហិ អត្តនោ នាថោ» តាមរយៈតួអង្គណាក្នុងរឿងកុលាបប៉ៃលិន?",
    "Which character embodies 'Attahi Attano Natho' (rely upon yourself) in Nhok Them's Kulap Pailin?",
    [
      ["ចៅចិត្រ (តស៊ូស្មោះត្រង់ដោយកម្លាំងខ្លួនឯង)", "Chau Chet (persistent honesty and self-reliance)"],
      ["បាឡាត់ស្រុក", "Deputy District Chief"],
      ["ទុំ និងទាវ", "Tum and Teav"],
      ["ក្រុងរាពណ៍", "Krong Reap"],
    ],
    "ចៅចិត្រតស៊ូធ្វើការស្មោះត្រង់នៅប៉ៃលិនតាមពាក្យផ្តាំឪពុករហូតបានកិត្តិយស។",
    "Chau Chet overcomes poverty through honest diligence and moral courage."
  ),
  "les-g9-khmer-05": chk(
    "g9khm05-chk",
    "តើរចនាសម្ព័ន្ធព្យាង្គក្នុង ១ ល្បះនៃបទ «បន្ទោលកាក» និងបទ «ភុជង្គលីលា» មានប៉ុន្មានព្យាង្គរៀងគ្នា?",
    "How many syllables form one stanza of Bantol Kak vs Phuchong Lila respectively?",
    [
      ["២០ ព្យាង្គ (4-6-4-6) និង ១៤ ព្យាង្គ (6-4-4)", "20 syllables (4-6-4-6) and 14 syllables (6-4-4)"],
      ["៣២ ព្យាង្គ និង ២០ ព្យាង្គ", "32 and 20 syllables"],
      ["១៤ ព្យាង្គ និង ៣២ ព្យាង្គ", "14 and 32 syllables"],
      ["២៨ ព្យាង្គ និង ២២ ព្យាង្គ", "28 and 22 syllables"],
    ],
    "បទបន្ទោលកាកមាន ៤ ឃ្លា (៤-៦-៤-៦ = ២០); បទភុជង្គលីលាមាន ៣ ឃ្លា (៦-៤-៤ = ១៤)។",
    "Bantol Kak counts 4+6+4+6 = 20 syllables; Phuchong Lila counts 6+4+4 = 14 syllables."
  ),
  "les-g9-khmer-06": chk(
    "g9khm06-chk",
    "ក្នុងអំណានវិញ្ញាសាឌីប្លូម តើ «ចំណុចកំពូល (Climax)» នៃសាច់រឿងមានន័យដូចម្តេច?",
    "In narrative structure, what marks the Climax of a story?",
    [
      ["វគ្គទំនាស់តានតឹងបំផុតដែលបង្វែរជោគវាសនាតួអង្គមុនឈានដល់ដំណោះស្រាយ", "The moment of highest conflict tension that determines the story outcome"],
      ["ការរៀបរាប់ទីតាំងភូមិនៅបន្ទាត់ដំបូង", "Introductory description of setting"],
      ["តារាងឈ្មោះអ្នកបោះពុម្ព", "Publisher list"],
      ["កថាខណ្ឌសង្ខេបក្រោយដំណោះស្រាយ", "Post-resolution epilogue"],
    ],
    "ចំណុចកំពូលជាកម្រិតខ្ពស់បំផុតនៃទំនាស់ មុនឈានទៅរកដំណោះស្រាយចុងក្រោយ។",
    "The climax is the peak turning point before resolution."
  ),
  "les-g9-khmer-u1-exam": chk(
    "g9khmu1-chk",
    "តើឃ្លា «អ្នកគ្រូគឺជាម្តាយទីពីររបស់សិស្ស» ប្រើសំនួនវោហារប្រភេទណា?",
    "Which rhetorical figure appears in 'A teacher is the students' second mother'?",
    [
      ["រូបកវោហារ (Metaphor — ប្រៀបធៀបផ្ទាល់គ្មានពាក្យ «ដូច»)", "Metaphor (រូបកវោហារ — direct identification without 'like')"],
      ["ឧបមានវោហារ (Simile)", "Simile"],
      ["ករណនាម", "Instrumental noun"],
      ["នាមអជីវចល", "Inanimate noun"],
    ],
    "គ្មានពាក្យ «ដូច/ប្រៀបដូច» ទេ គឺប្រៀបធៀបផ្ទាល់ «គឺជា» → រូបកវោហារ។",
    "Equating teacher directly with second mother without 'ដូច' is a metaphor."
  ),
  "les-g9-khmer-07": chk(
    "g9khm07-chk",
    "តើពាក្យ «រនាស់» (← រាស់) និង «កសិករ» ចាត់ថ្នាក់ជានាមអ្វីរៀងគ្នា?",
    "What noun subclasses classify 'រនាស់' (harrow ← rake) and 'កសិករ' (farmer) respectively?",
    [
      ["ករណនាម (ឧបករណ៍) និង ការកនាម (អ្នកធ្វើ)", "Instrumental noun (tool) and Agentive noun (doer)"],
      ["នាមអរូបី និង នាមអសាធារណ៍", "Abstract noun and Proper noun"],
      ["ទាំងពីរជានាមអរូបី", "Both abstract nouns"],
      ["ការកនាម និង ករណនាម", "Agentive and Instrumental reversed"],
    ],
    "រនាស់ជាឧបករណ៍ប្រើរាស់ដី (ករណនាម); កសិករជាអ្នកប្រកបរបរកសិកម្ម (ការកនាម)។",
    "Harrow (tool) = ករណនាម; Farmer (doer) = ការកនាម."
  ),
  "les-g9-khmer-08": chk(
    "g9khm08-chk",
    "តើផ្នត់ជែក [-ំណ-] បំប្លែងពាក្យ «ដាំ» និង «គិត» ទៅជាពាក្យអ្វីរៀងគ្នា?",
    "What nouns do infixes derive from root verbs 'ដាំ' (plant) and 'គិត' (think)?",
    [
      ["ដំណាំ និង គំនិត", "ដំណាំ (crops) and គំនិត (thought)"],
      ["បង្រៀន និង ពន្យល់", "បង្រៀន and ពន្យល់"],
      ["ដាំដុះ និង គិតគូរ", "ដាំដុះ and គិតគូរ"],
      ["ដំណើរ និង កំណាត់", "ដំណើរ and កំណាត់"],
    ],
    "ដាំ + (-ំណ-) → ដំណាំ; គិត + (-ំន-) → គំនិត។",
    "Infixes inserted inside the initial consonant convert roots into nouns: ដំណាំ and គំនិត."
  ),
  "les-g9-khmer-02": chk(
    "g9khm02-chk",
    "តើតួសេចក្តីនៃ «តែងសេចក្តីពិភាក្សា» ខុសពី «តែងសេចក្តីពន្យល់» ត្រង់ចំណុចណាសំខាន់ជាងគេ?",
    "How does the Body of a Khmer Discussion Essay differ fundamentally from an Explanatory Essay?",
    [
      ["តែងសេចក្តីពិភាក្សាមាន មតិស្រប + មតិផ្ទុយ/ព្រំដែន + ការសំយោគគំនិត", "Discussion essays weigh Supporting thesis + Counterargument + Synthesis"],
      ["តែងសេចក្តីពិភាក្សាមិនបាច់មានសេចក្តីផ្តើមទេ", "Discussion essays skip the introduction"],
      ["តែងសេចក្តីពិភាក្សាសរសេរជាកំណាព្យ ៤ ឃ្លា", "Discussion essays are written in verse"],
      ["តែងសេចក្តីពន្យល់មានមតិជំទាស់ប្រឆាំងប្រធាន", "Explanatory essays refute the prompt"],
    ],
    "ប្រធានពិភាក្សាថ្លឹងថ្លែងគំនិតទាំងសងខាងមុនសំយោគ; ប្រធានពន្យល់បកស្រាយគាំទ្រប្រធាន។",
    "Discussion balances both sides before synthesis; explanation deepens one thesis."
  ),
  "les-g9-khmer-u2-exam": chk(
    "g9khmu2-chk",
    "រើសការប្រើពាក្យសទិសសព្ទ និងអក្ខរាវិរុទ្ធត្រឹមត្រូវ៖",
    "Select the completely accurate Choun Nath spelling and homophone pair:",
    [
      ["សហគមន៍ខិតខំអភិវឌ្ឍប្រវត្តិសាស្ត្រនៅក្នុងកាលសម័យនេះ។", "សហគមន៍ខិតខំអភិវឌ្ឍប្រវត្តិសាស្ត្រនៅក្នុងកាលសម័យនេះ។"],
      ["សហគមខិតខំអភិវឌ្ឍន៍ប្រវត្តសាស្រ្ត។", "សហគមខិតខំអភិវឌ្ឍន៍ប្រវត្តសាស្រ្ត។"],
      ["សមាគមន៍ជួយការងារ។", "សមាគមន៍ជួយការងារ។"],
      ["ការលសម័យនេះប្រើប្រាស់ស័ត្វ។", "ការលសម័យនេះប្រើប្រាស់ស័ត្វ។"],
    ],
    "សហគមន៍ (មាន ន៍), កិរិយា អភិវឌ្ឍ (គ្មាន ន៍), ប្រវត្តិសាស្ត្រ (មាន ិ និង ្ត្រ), កាល (ពេលវេលា)។",
    "Matches 'សហគមន៍' (-ន៍), verb 'អភិវឌ្ឍ', 'ប្រវត្តិសាស្ត្រ', and time noun 'កាល'."
  ),
  "les-g9-khmer-03": chk(
    "g9khm03-chk",
    "ក្នុងតែងសេចក្តីពន្យល់សុភាសិត តើផ្នែកដំបូងនៃ «សេចក្តីផ្តើម» និង «សេចក្តីបញ្ចប់» ត្រូវបំពេញអ្វីខ្លះ?",
    "In an explanatory proverb essay, what anchor the Introduction vs Conclusion?",
    [
      ["ផ្តើម៖ លំនាំ-ចំណូល-ចំណោទបញ្ហា; បញ្ចប់៖ វាយតម្លៃប្រធាន និងមតិប្តេជ្ញាផ្ទាល់ខ្លួន", "Intro: Context-Prompt-Question; Conclusion: Prompt evaluation + personal commitment"],
      ["ផ្តើម៖ វាយតម្លៃប្រធាន; បញ្ចប់៖ ចោទសំណួរថ្មី", "Intro evaluates; conclusion asks new prompt"],
      ["ផ្តើម៖ សរសេរតែឈ្មោះខេត្ត; បញ្ចប់៖ ចប់ភ្លាម", "Intro lists provinces"],
      ["មិនចាំបាច់មានឃ្លាភ្ជាប់សេចក្តីទេ", "No transitions needed"],
    ],
    "រចនាសម្ព័ន្ធ ៣ ផ្នែកស្តង់ដារឌីប្លូមផ្តល់ភាពច្បាស់លាស់ និងតក្កវិជ្ជាពេញលេញ។",
    "Intro introduces context→prompt→question; Conclusion evaluates value + personal resolve."
  ),
  "les-g9-khmer-04": chk(
    "g9khm04-chk",
    "រើសគូពាក្យប្រើ «ឬ / ឫ» ត្រឹមត្រូវ៖ «តើវិញ្ញាសាមានកំណាព្យ ___ តែងសេចក្តី? — ចំណេះវិជ្ជាជា ___សគល់»។",
    "Choose the accurate ឬ vs ឫ pair: 'Poetry ___ Essay? — Root (___សគល់) of wisdom.'",
    [
      ["ឬ (ឈ្នាប់) និង ឫ (ឫសគល់)", "ឬ (or) and ឫ (ឫសគល់/root)"],
      ["ឫ និង ឬ", "ឫ and ឬ"],
      ["ឬ និង ឬ", "ឬ and ឬ"],
      ["ឫ និង ឫ", "ឫ and ឫ"],
    ],
    "«ឬ» ជាឈ្នាប់ជម្រើស ('or'); «ឫ» ប្រើក្នុង ឫស, ឫស្សី, ឫទ្ធិ។",
    "'ឬ' marks choice; 'ឫ' forms 'ឫសគល់' (root)."
  ),
  "les-g9-khmer-04-p1": chk(
    "g9khmp1-chk",
    "តើពាក្យ «កំណត់» និង «សម្លាប់» កើតពីពាក្យឫសណាខ្លះរៀងគ្នា?",
    "Which root words derive 'កំណត់' (limit/note) and 'សម្លាប់' (kill)?",
    [
      ["កត់ (ផ្នត់ -ំណ-) និង ស្លាប់ (ផ្នត់ -ម-)", "កត់ (-ំណ-) and ស្លាប់ (-ម-)"],
      ["កំ និង សម", "កំ and សម"],
      ["នត់ និង លាប់", "នត់ and លាប់"],
      ["គ្មានពាក្យឫសទេ", "No roots"],
    ],
    "កត់ + (-ំណ-) → កំណត់; ស្លាប់ + (-ម-) → សម្លាប់។",
    "Infix [-ំណ-] derives 'កំណត់' from 'កត់'; [-ម-] derives 'សម្លាប់' from 'ស្លាប់'."
  ),
  "les-g9-khmer-u3-exam": chk(
    "g9khmu3-chk",
    "ក្នុងវិញ្ញាសាប្រឡងឌីប្លូម តើតួអង្គ «ចៅចិត្រ» ក្នុងរឿងកុលាបប៉ៃលិនស័ក្តិសមដកស្រង់ទៅគាំទ្រប្រធានតែងសេចក្តីប្រភេទណាជាងគេ?",
    "Which Brevet essay theme is best supported by citing Chau Chet from 'Kulap Pailin'?",
    [
      ["ភាពស្មោះត្រង់ ការតស៊ូ និងទស្សនៈ «អត្តាហិ អត្តនោ នាថោ (ខ្លួនទីពឹងខ្លួន)»", "Honesty, perseverance, and 'rely upon yourself' (Attahi Attano Natho)"],
      ["ការមើលងាយអ្នកក្រដោយអំណាចប្រាក់", "Class arrogance through wealth"],
      ["សង្គ្រាមលោកលើកទី ២", "World War II treaties"],
      ["ការប្រើប្រាស់គ្រឿងញៀន", "Substance abuse"],
    ],
    "ចៅចិត្រជាគំរូនៃយុវជនក្រីក្រដែលតស៊ូស្មោះត្រង់រហូតទទួលជោគជ័យកិត្តិយស។",
    "Chau Chet exemplifies self-reliant honesty turning hardship into honor."
  ),
};

const RAW_G9_KHMER_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g9-khmer-01": [
    ex(
      "ex-g9-khmer-01-1",
      "វិភាគតួអង្គ និងតម្លៃអប់រំ «កុលាបប៉ៃលិន»",
      "Kulap Pailin Character & Theme Drill",
      "ចៅចិត្រ ឃុននារី និងបាឡាត់ស្រុក តំណាងឱ្យគុណតម្លៃអ្វីខ្លះក្នុងរឿងកុលាបប៉ៃលិន?",
      "What contrasting moral values do Chau Chet, Khun Neary, and the Balat Srok represent in Kulap Pailin?",
      "តួអង្គ + សកម្មភាពជាក់ស្តែង = តម្លៃអប់រំ",
      [
        ["ចៅចិត្រ (តស៊ូ-ស្មោះត្រង់), ឃុននារី (គោរពគុណធម៌មិនរើសអើង), បាឡាត់ស្រុក (អួតអាងឋានៈខ្វះសីលធម៌)", "Chau Chet (honest self-reliance), Khun Neary (equality & virtue), Balat Srok (arrogant schemes)"],
        ["ចៅចិត្រជាចោរប្លន់ ឃុននារីរើសអើងវណ្ណៈ", "Chau Chet is a thief; Khun Neary is snobbish"],
        ["ទាំង ៣ ជាតួអង្គអវិជ្ជមានដូចគ្នា", "All 3 are villains"],
        ["រឿងនេះនិយាយពីសម័យបារាំងនៅប៉ារីស", "Novel is set in Paris"],
      ],
      "លោក ញ៉ុក ថែម កសាងគូតួអង្គវិជ្ជមាន-អវិជ្ជមានដើម្បីបង្ហាញថា គុណធម៌ពិតឈ្នះទ្រព្យអួតអាង។",
      "Nhok Them uses contrasting character foils to demonstrate moral virtue conquering vanity.",
      "ដកស្រង់សុភាសិត «អត្តាហិ អត្តនោ នាថោ» ភ្ជាប់ជាមួយឈ្មោះចៅចិត្រ!"
    ),
  ],
  "les-g9-khmer-05": [
    ex(
      "ex-g9-khmer-05-1",
      "រាប់ព្យាង្គ និងចួនបទបន្ទោលកាក-ភុជង្គលីលា",
      "Meter & Rhyme Verification Practice",
      "ពិនិត្យល្បះកំណាព្យ ៣ ឃ្លា៖ ឃ្លា ១ (៦ ព្យាង្គ) + ឃ្លា ២ (៤ ព្យាង្គ) + ឃ្លា ៣ (៤ ព្យាង្គ)។ តើនេះជាបទអ្វី ហើយព្យាង្គចុងឃ្លា ១ ចួននឹងព្យាង្គណា?",
      "A 3-line stanza has 6 + 4 + 4 syllables. Name the meter and trace line 1's end rhyme:",
      "៣ ឃ្លា (៦–៤–៤ = ១៤ ព្យាង្គ)",
      [
        ["បទភុជង្គលីលា • ព្យាង្គទី ៦ (ឃ្លា ១) ចួននឹងព្យាង្គទី ៤ (ឃ្លា ២)", "Phuchong Lila • 6th syllable (line 1) rhymes with 4th syllable (line 2)"],
        ["បទបន្ទោលកាក • ចួននឹងព្យាង្គទី ១ (ឃ្លា ៣)", "Bantol Kak • rhymes with line 3 start"],
        ["បទពាក្យ ៨ • ៣២ ព្យាង្គ", "8-Syllable Meter • 32 syllables"],
        ["បទកាកគតិ • ៧ ឃ្លា", "Kak-Kati • 7 lines"],
      ],
      "បទភុជង្គលីលាមាន ៣ ឃ្លា (៦-៤-៤) ដោយចុងឃ្លាទី ១ ចួននឹងចុងឃ្លាទី ២ រួចចុងឃ្លាទី ៣ ឆ្លងវគ្គ។",
      "Phuchong Lila (6-4-4) links line 1's end (6th) directly to line 2's end (4th).",
      "ចំនួនឃ្លា ៣ + ៦-៤-៤ = ភុជង្គលីលា!"
    ),
  ],
  "les-g9-khmer-06": [
    ex(
      "ex-g9-khmer-06-1",
      "បំបែកន័យត្រង់ និងន័យធៀបនៃសុភាសិត",
      "Literal vs Figurative Decoding Drill",
      "បកស្រាយសុភាសិត «ចេះពីរៀន មានពីរក» ជា ២ កម្រិត (ន័យត្រង់ vs ន័យធៀប/អប់រំ)៖",
      "Interpret 'Knowledge comes from learning; wealth from seeking/working' literally and figuratively:",
      "ន័យត្រង់ (ការពិតដើម) → ន័យធៀប (ការអប់រំជីវិត)",
      [
        ["ន័យត្រង់៖ រៀនទើបចេះ រកស៊ីទើបមាន; ន័យធៀប៖ ជោគជ័យជីវិតកើតពីព្យាយាមរៀនជំនាញ និងកម្លាំងពលកម្មសុចរិត មិនមែនរង់ចាំព្រេងសំណាងទេ", "Literal: study yields knowledge, work yields income; Figurative: lifelong success stems from disciplined learning and honest work rather than passive luck"],
        ["មិនបាច់រៀនក៏ក្លាយជាអ្នកវិទ្យាសាស្ត្រ", "Scientists need no study"],
        ["ប្រាក់កើតឡើងដោយមិនធ្វើការ", "Prosperity needs zero effort"],
        ["គ្រាន់តែអានចំណងជើងសៀវភៅបានហើយ", "Reading book covers suffices"],
      ],
      "ការបែងចែកន័យត្រង់និងន័យធៀបបង្ហាញភាពច្បាស់លាស់នៃគំនិតមុនចូលដល់ឧទាហរណ៍បកស្រាយ។",
      "Clarifying both literal phrasing and deeper life philosophy grounds clear expository essays.",
      "តែងសេចក្តីពន្យល់សុភាសិតជោគជ័យចាប់ផ្តើមពីន័យត្រង់ → ន័យធៀប!"
    ),
  ],
  "les-g9-khmer-u1-exam": [
    ex(
      "ex-g9-khmer-u1-1",
      "សំណួរអនុវត្តជំពូកទី ១",
      "Unit 1 Applied Literature & Poetics Check",
      "រាប់ព្យាង្គក្នុងឃ្លាកំណាព្យ «ស្រុកខ្មែររុងរឿងថ្កុំថ្កើង» (ផ្ទៀងផ្ទាត់តួតម្រួត) តើស្មើប៉ុន្មានព្យាង្គ?",
      "Count the spoken syllables in 'ស្រុកខ្មែររុងរឿងថ្កុំថ្កើង':",
      "បំបែកសូរអានតាមព្យាង្គពិត",
      [
        ["៦ ព្យាង្គ (ស្រុក-ខ្មែរ-រុង-រឿង-ថ្កុំ-ថ្កើង)", "6 syllables (ស្រុក-ខ្មែរ-រុង-រឿង-ថ្កុំ-ថ្កើង)"],
        ["៤ ព្យាង្គ", "4 syllables"],
        ["៨ ព្យាង្គ", "8 syllables"],
        ["១២ ព្យាង្គ", "12 syllables"],
      ],
      "ស្រុក(១)-ខ្មែរ(២)-រុង(៣)-រឿង(៤)-ថ្កុំ(៥)-ថ្កើង(៦) = ៦ ព្យាង្គ សមនឹងឃ្លាទី ២/៤ បន្ទោលកាក ឬឃ្លាទី ១ ភុជង្គលីលា!",
      "Each consonant cluster beat counts as one spoken syllable totaling 6 syllables.",
      "ជើងអក្សរ (ស្រុក, ខ្មែរ, ថ្កុំ, ថ្កើង) បន្លឺសូរតែ ១ ព្យាង្គនីមួយៗ!"
    ),
  ],
  "les-g9-khmer-07": [
    ex(
      "ex-g9-khmer-07-1",
      "ចាត់ថ្នាក់នាម ៤ គូ",
      "Classifying Four Noun Pairs",
      "ផ្គូផ្គង៖ (១) «ទំនប់», (២) «អ្នកនិពន្ធ», (៣) «ប្រាជ្ញា», (៤) «ភ្នំគូលែន» ឱ្យត្រូវតាមថ្នាក់នាម៖",
      "Classify (1) ទំនប់ (dam), (2) អ្នកនិពន្ធ (author), (3) ប្រាជ្ញា (wisdom), (4) ភ្នំគូលែន (Kulen Mountain):",
      "ករណនាម • ការកនាម • នាមអរូបី • នាមអសាធារណ៍",
      [
        ["(១) ករណនាម • (២) ការកនាម • (៣) នាមអរូបី • (៤) នាមអសាធារណ៍", "(1) Instrumental • (2) Agentive • (3) Abstract • (4) Proper"],
        ["ទាំង ៤ ជានាមអរូបី", "All 4 are abstract"],
        ["(១) ការកនាម • (២) ករណនាម", "(1) Agentive • (2) Instrumental"],
        ["(៤) នាមសាធារណ៍", "(4) Common noun"],
      ],
      "ទំនប់ (សំណង់/ឧបករណ៍ទប់ទឹក = ករណនាម); អ្នកនិពន្ធ (មនុស្ស = ការកនាម); ប្រាជ្ញា (អរូបី); ភ្នំគូលែន (ឈ្មោះភ្នំជាក់លាក់ = អសាធារណ៍)។",
      "Each item maps uniquely across tool, doer, intangible quality, and proper geographic name.",
      "ទន្ទេញ ៣ គូ + ករណនាម (ឧបករណ៍) vs ការកនាម (អ្នកធ្វើ)!"
    ),
  ],
  "les-g9-khmer-08": [
    ex(
      "ex-g9-khmer-08-1",
      "បំប្លែងពាក្យឫសដោយផ្នត់ដើម និងផ្នត់ជែក",
      "Prefix & Infix Derivation Lab",
      "ពីពាក្យឫស «កើត» (V) តើផ្នត់ដើម [ប-] និងផ្នត់ជែក [-ំណ-] បង្កើតបានជាពាក្យអ្វីខ្លះ?",
      "Starting from root 'កើត', what words result from Prefix [ប-] vs Infix [-ំណ-]?",
      "ផ្នត់ដើម [ប-] → កិរិយាហេតុ | ផ្នត់ជែក [-ំណ-] → នាម",
      [
        ["បង្កើត (V: ធ្វើឱ្យកើត) និង កំណើត (N: ការកើតឡើង)", "បង្កើត (V: create) and កំណើត (N: birth/origin)"],
        ["បំបែក និង សំណង់", "បំបែក and សំណង់"],
        ["បង្រៀន និង ដំណាំ", "បង្រៀន and ដំណាំ"],
        ["គ្មានពាក្យកម្លាយពី «កើត» ទេ", "No derivatives exist"],
      ],
      "ផ្នត់ដើម [ប-] បង្កើតកិរិយាសកម្ម-ហេតុ «បង្កើត»; ផ្នត់ជែក [-ំណ-] បង្កើតនាម «កំណើត»។",
      "Prefix [ប-] forms transitive 'បង្កើត', while infix [-ំណ-] forms noun 'កំណើត'.",
      "ចំណាំពាក្យឫសតែ ១ អាចបង្កើតបានទាំងកិរិយា និងនាម!"
    ),
  ],
  "les-g9-khmer-02": [
    ex(
      "ex-g9-khmer-02-1",
      "បែងចែកល្បះទោល និងល្បះផ្សំឈ្នាប់",
      "Clause Combination & Synthesis Drill",
      "ផ្សំល្បះទោលពីរនេះទៅជាល្បះផ្សំ៖ (១) សិស្សត្រូវប្រើបច្ចេកវិទ្យាជួយរៀន។ (២) សិស្សត្រូវរក្សាសីលធម៌មិនលួចចម្លង។",
      "Combine cleanly into a single compound/complex clause: (1) Students should study with technology. (2) Students must keep academic honesty.",
      "ល្បះ ១ + ឈ្នាប់សមស្រប + ល្បះ ២",
      [
        ["ទោះបីសិស្សប្រើបច្ចេកវិទ្យាជួយរៀនក៏ដោយ ក៏ត្រូវរក្សាសីលធម៌មិនលួចចម្លងដែរ។ (ឬ ប្រើ «ប៉ុន្តែ»)", "ទោះបីសិស្សប្រើបច្ចេកវិទ្យាជួយរៀនក៏ដោយ ក៏ត្រូវរក្សាសីលធម៌មិនលួចចម្លងដែរ។"],
        ["សិស្សប្រើបច្ចេកវិទ្យា ពីព្រោះលួចចម្លង។", "Students use tech because of cheating."],
        ["បច្ចេកវិទ្យា សីលធម៌ មិនលួច។", "Incomplete noun fragment."],
        ["ដោយសារតែសិស្សប្រើបច្ចេកវិទ្យា។", "Dependent fragment without main clause."],
      ],
      "ប្រើឈ្នាប់ «ទោះបី...ក៏ដោយ» ឬ «...ប៉ុន្តែ...» រក្សាទាំងការប្រើប្រាស់បច្ចេកវិទ្យា និងតុល្យភាពសីលធម៌។",
      "Concessive or contrastive linkers cleanly unite modern tools with ethical standards.",
      "ជ្រើសឈ្នាប់ត្រូវន័យតក្កវិជ្ជា ទើបល្បះផ្សំមានទម្ងន់!"
    ),
  ],
  "les-g9-khmer-u2-exam": [
    ex(
      "ex-g9-khmer-u2-1",
      "វិញ្ញាសាកែអក្ខរាវិរុទ្ធ និងវេយ្យាករណ៍",
      "Unit 2 Orthography & Grammar Check",
      "រក និងកែពាក្យខុស ២ ក្នុងល្បះ៖ «សមាគមន៍យុវជនជួយការអភិវឌ្ឍន៏ជនបទក្នុងប្រវត្តសាស្រ្តថ្មី»។",
      "Spot and correct the 2 spelling errors in: 'សមាគមន៍យុវជនជួយការអភិវឌ្ឍន៏ជនបទក្នុងប្រវត្តសាស្រ្តថ្មី' (3 errors checked cleanly):",
      "សមាគម (គ្មាន ន៍) • ការអភិវឌ្ឍ • ប្រវត្តិសាស្ត្រ",
      [
        ["សមាគម (ដក ន៍), ការអភិវឌ្ឍ (ដក ន៏), និង ប្រវត្តិសាស្ត្រ (ថែម ិ និង ្ត្រ)", "សមាគម (no ន៍), ការអភិវឌ្ឍ (no ន៏), and ប្រវត្តិសាស្ត្រ"],
        ["សហគម គ្មាន ន៍ ទេ", "សហគម takes no ន៍"],
        ["ប្រវត្តសាស្រ្ត ត្រូវរួចហើយ", "ប្រវត្តសាស្រ្ត is correct"],
        ["ការអភិវឌ្ឍន៏ ត្រឹមត្រូវ ១០០%", "ការអភិវឌ្ឍន៏ is 100% right"],
      ],
      "«សមាគម» មិនដាក់ ន៍, «ការអភិវឌ្ឍ» កុំដាក់ ន៏ ក្រោយ «ការ...», និង «ប្រវត្តិសាស្ត្រ» ត្រូវមាន ិ និង ្ត្រ។",
      "Fix 'សមាគម' (no ន៍), 'ការអភិវឌ្ឍ' (no ន៏ after ការ), and 'ប្រវត្តិសាស្ត្រ' (both ិ and ្ត្រ).",
      "ចំណាំ៖ សហគមន៍ (មាន ន៍) ≠ សមាគម (គ្មាន ន៍)!"
    ),
  ],
  "les-g9-khmer-03": [
    ex(
      "ex-g9-khmer-03-1",
      "តម្រៀបគម្រោងតែងសេចក្តីពន្យល់ឌីប្លូម",
      "Ordering a Brevet Explanatory Essay",
      "តើលំដាប់កថាខណ្ឌណាត្រឹមត្រូវសម្រាប់តែងសេចក្តីពន្យល់ប្រធាន «សាមគ្គីរស់ បែកបាក់ស្លាប់»?",
      "Select the exact paragraph progression for the explanatory proverb essay 'United we thrive; divided we perish':",
      "សេចក្តីផ្តើម → តួសេចក្តី (ពាក្យ-ន័យ-ឧទាហរណ៍) → សេចក្តីបញ្ចប់",
      [
        ["(១) លំនាំ-ចំណូល-ចំណោទបញ្ហា → (២) ពន្យល់ពាក្យ-ន័យរួម និងបកស្រាយឧទាហរណ៍ប្រវត្តិសាស្ត្រ-សង្គម → (៣) វាយតម្លៃ និងប្តេជ្ញាសាមគ្គី", "(1) Context-Prompt-Question → (2) Definitions + historical/social proofs → (3) Value assessment + personal vow"],
        ["(១) បញ្ចប់មុន → (២) លំនាំបញ្ហា", "(1) Conclusion first → (2) Context"],
        ["(១) លើកមតិប្រឆាំងថាបែកបាក់ល្អជាង", "(1) Argue division is better"],
        ["សរសេរតែ ១ កថាខណ្ឌគ្មានបែងចែក", "Write one unbroken block"],
      ],
      "តែងសេចក្តីពន្យល់រក្សារចនាសម្ព័ន្ធ ៣ ផ្នែក និងគាំទ្រតម្លៃអប់រំនៃសុភាសិតដោយភស្តុតាងជាក់ស្តែង។",
      "Explanatory essays follow the crisp 3-part frame supported by grounded evidence.",
      "ចំណាំ៖ ចុះបន្ទាត់ Indent គ្រប់ដើមកថាខណ្ឌ!"
    ),
  ],
  "les-g9-khmer-04": [
    ex(
      "ex-g9-khmer-04-1",
      "បែងចែកឧបមានវោហារ និងរូបកវោហារ",
      "Simile vs Metaphor Discrimination",
      "ផ្គូផ្គងឃ្លា ២៖ (ក) «ចិត្តមាតាធំធេងបីដូចមហាសាគរ», (ខ) «យុវជនជាសសរទ្រូងនៃប្រទេសជាតិ»។",
      "Classify (a) 'A mother's heart is vast like an ocean' and (b) 'Youth are the central pillars of the nation':",
      "មានពាក្យ «ដូច/បីដូច» = ឧបមានវោហារ | គ្មាន «ដូច» = រូបកវោហារ",
      [
        ["(ក) ឧបមានវោហារ (បីដូច) • (ខ) រូបកវោហារ (ជា...ផ្ទាល់)", "(a) Simile (បីដូច) • (b) Metaphor (direct equation)"],
        ["(ក) រូបកវោហារ • (ខ) ឧបមានវោហារ", "(a) Metaphor • (b) Simile"],
        ["ទាំងពីរជាឧបមានវោហារ", "Both are similes"],
        ["ទាំងពីរជាករណនាម", "Both are tools"],
      ],
      "«បីដូច» ជាពាក្យភ្ជាប់ប្រៀបធៀប (ឧបមានវោហារ); «ជាសសរទ្រូង» ប្រៀបធៀបផ្ទាល់គ្មានពាក្យដូច (រូបកវោហារ)។",
      "'បីដូច' signals simile; 'ជាសសរទ្រូង' forms a direct metaphor.",
      "ចំណាំពាក្យគន្លឹះឧបមានវោហារ៖ ដូច, ប្រៀបដូច, ហាក់ដូច, បីដូច!"
    ),
  ],
  "les-g9-khmer-04-p1": [
    ex(
      "ex-g9-khmer-04-p1-1",
      "លំហាត់បំបែកផ្នត់ + រាប់ព្យាង្គ + អក្ខរាវិរុទ្ធ",
      "Combined Morphology, Scansion & Spelling Drill",
      "ដោះស្រាយ ៣ ចំណុច៖ (១) «បណ្តុះ» ← ពាក្យឫស?, (២) បទពាក្យ ៨ មានប៉ុន្មានព្យាង្គក្នុង ១ ល្បះ?, (៣) «ប្រាជ្ញ» ឬ «ប្រាជ្ញា» ជានាម?",
      "Solve 3 items: (1) Root of 'បណ្តុះ' (cultivate), (2) Total syllables per 8-syllable stanza, (3) Noun form 'ប្រាជ្ញា' vs 'ប្រាជ្ញ':",
      "ផ្នត់ [ប-] | ៤ × ៨ | នាមអរូបី",
      [
        ["(១) ដុះ (ផ្នត់ ប-) • (២) ៣២ ព្យាង្គ (៤×៨) • (៣) «ប្រាជ្ញា» ជានាមអរូបី (ឯ «អ្នកប្រាជ្ញ» ជាការកនាម)", "(1) Root ដុះ • (2) 32 syllables • (3) ប្រាជ្ញា is the abstract noun"],
        ["(១) បណ្ត • (២) ២០ ព្យាង្គ • (៣) ប្រាជ្ញាជាកិរិយាសព្ទ", "(1) បណ្ត • (2) 20 • (3) ប្រាជ្ញា is a verb"],
        ["(១) ទុះ • (២) ១៤ ព្យាង្គ", "(1) ទុះ • (2) 14"],
        ["(២) ២៨ ព្យាង្គ", "(2) 28 syllables"],
      ],
      "(១) ប + ដុះ → បណ្តុះ (ធ្វើឱ្យដុះឡើង); (២) ៤ ឃ្លា × ៨ = ៣២ ព្យាង្គ; (៣) ប្រាជ្ញា = នាមអរូបី (wisdom)។",
      "1) 'ដុះ' (grow) + prefix yields 'បណ្តុះ'; 2) Pouk 8 has 4×8 = 32 syllables; 3) 'ប្រាជ្ញា' is the abstract noun.",
      "ផ្ទៀងផ្ទាត់ផ្នត់ + ព្យាង្គ + ថ្នាក់ពាក្យមុនជ្រើសចម្លើយ!"
    ),
  ],
  "les-g9-khmer-u3-exam": [
    ex(
      "ex-g9-khmer-u3-1",
      "វិញ្ញាសាប្រឡងឌីប្លូមសមាសភាសាខ្មែរ",
      "Brevet Khmer Final Capstone Drill",
      "តើលក្ខណៈ ៣ យ៉ាងណាខ្លះជួយឱ្យសិស្សទទួលពិន្ទុខ្ពស់លើផ្នែក «តែងសេចក្តី» ក្នុងវិញ្ញាសាប្រឡងឌីប្លូមថ្នាក់ទី ៩?",
      "Which three qualities maximize points on the essay section of Cambodia's Grade 9 Brevet Khmer exam?",
      "ត្រូវប្រធាន (ពន្យល់/ពិភាក្សា) + ភស្តុតាងកុលាបប៉ៃលិន/សង្គម + អក្ខរាវិរុទ្ធ-វណ្ណយុត្តិ",
      [
        ["កំណត់ប្រភេទប្រធានត្រឹមត្រូវ (ពន្យល់ vs ពិភាក្សា), អំណះអំណាងអមភស្តុតាងអក្សរសិល្ប៍-សង្គម, និងអក្ខរាវិរុទ្ធស្អាតតាម ជួន ណាត", "Matching prompt genre accurately, backing claims with Kulap Pailin/social proof, and crisp Choun Nath spelling"],
        ["សរសេរផ្តេសផ្តាសខុសប្រធានឱ្យតែវែង ៥ ទំព័រ", "Writing 5 off-topic pages"],
        ["ដកស្រង់តែរឿងមិនទាក់ទងគ្មានការពន្យល់", "Listing unrelated summaries"],
        ["មិនដាក់សញ្ញាខណ្ឌ ក្បៀស ឬកថាខណ្ឌ", "Skipping all punctuation and paragraphing"],
      ],
      "ការរួមបញ្ចូលទ្រឹស្តីរចនាសម្ព័ន្ធ ចំណេះដឹងអក្សរសិល្ប៍-សង្គម និងភាពត្រឹមត្រូវនៃអក្ខរាវិរុទ្ធ ជាកូនសោជោគជ័យឌីប្លូម។",
      "Accurate structure, relevant literary/social evidence, and clean orthography secure top Brevet essay scores.",
      "សរសេរស្អាត ច្បាស់ ចំប្រធាន — គុណភាពសំខាន់ជាងបរិមាណ!"
    ),
  ],
};

export function getG9KhmerInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G9_KHMER_EXERCISES[lessonId];
}
