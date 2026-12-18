import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G10_KHMER_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g10-khmer-03": chk(
    "g10khm03-chk",
    "ក្នុងការវិភាគអំណានប្រវត្តិ-វប្បធម៌ (ភ្នំបាយ៉ង់កោរ ប្រាសាទអង្គរវត្ត) តើ «លក្ខណៈតថៈ» ខុសពីធាតុទេវកថាដូចម្តេច?",
    "In Ch. 1 cultural heritage texts, how does factual realism (លក្ខណៈតថៈ) differ from mythical legend?",
    [
      ["ផ្អែកលើភស្តុតាងពិតអាចផ្ទៀងផ្ទាត់បាន (ទីតាំងភូមិសាស្ត្រ សម្ភារៈថ្ម-ឥដ្ឋ កាលបរិច្ឆេទ)", "Grounded in verifiable geography, physical brickwork/stonework, and historical dates"],
      ["រៀបរាប់ពីវេទមន្តហោះហើរក្នុងសុបិន", "Relies on magical supernatural flight"],
      ["គ្មានកាលអាកាសច្បាស់លាស់", "Omits time and location entirely"],
      ["ប្រើតែកំណាព្យប្រឌិត", "Uses strictly fictional poetry"],
    ],
    "លក្ខណៈតថៈបង្ហាញការពិតប្រវត្តិសាស្ត្រនិងភូមិសាស្ត្រពិតនៃស្នាដៃដូនតាខ្មែរ។",
    "Realism grounds texts in verifiable sites, architecture, and historical periods."
  ),
  "les-g10-khmer-04": chk(
    "g10khm04-chk",
    "ហេតុអ្វីមិនត្រូវច្រឡំ «កាលកំណត់តែង» ជាមួយ «សម័យកាលនៃដំណើររឿង»?",
    "Why must readers keep 'composition date' separate from 'historical setting of the story'?",
    [
      ["អ្នកនិពន្ធអាចសរសេរក្នុងសម័យថ្មី ប៉ុន្តែលើកយកព្រឹត្តិការណ៍សម័យបុរាណមកឆ្លុះបញ្ចាំង", "An author writing in a later era may set events in an earlier century to critique timeless customs"],
      ["ទាំងពីរជាឆ្នាំតែមួយជានិច្ច", "Both are always the exact same year"],
      ["អ្នកនិពន្ធមិនដែលកត់ត្រាឆ្នាំទេ", "Authors never record dates"],
      ["សម័យកាលដំណើររឿងសំដៅលើលេខទំព័រ", "Story era only means page numbers"],
    ],
    "ឧ. ទុំទាវតែងឆ្នាំ ១៩១៥ (សម័យបារាំង) តែសាច់រឿងកើតក្នុងសម័យលង្វែក (ស.វ.ទី ១៦)។",
    "For example, Tum Teav was written in 1915 while dramatizing 16th-century Longvek."
  ),
  "les-g10-khmer-05": chk(
    "g10khm05-chk",
    "ក្នុងឃ្លា «រថយន្ត **លឿន** ធ្វើដំណើរ **លឿន**» តើពាក្យ «លឿន» ទី ១ និងទី ២ ជាថ្នាក់ពាក្យអ្វីរៀងគ្នា?",
    "In 'រថយន្ត លឿន ធ្វើដំណើរ លឿន' (The fast car travels fast), classify the two uses of 'លឿន':",
    [
      ["ទី ១ ជាគុណនាម (បញ្ជាក់នាម «រថយន្ត»); ទី ២ ជាគុណកិរិយា (បញ្ជាក់កិរិយា «ធ្វើដំណើរ»)", "1st = Adjective (modifies noun 'car'); 2nd = Adverb (modifies verb 'travels')"],
      ["ទាំងពីរជាកិរិយាសព្ទ", "Both are verbs"],
      ["ទី ១ ជាគុណកិរិយា; ទី ២ ជាគុណនាម", "1st = Adverb; 2nd = Adjective"],
      ["ទាំងពីរជាសព្វនាម", "Both are pronouns"],
    ],
    "គុណនាមឈរក្រោយនាម បញ្ជាក់នាម; គុណកិរិយាឈរក្រោយកិរិយា បញ្ជាក់អំពើ។",
    "Syntactic modification identifies class: post-noun = adjective, post-verb = adverb."
  ),
  "les-g10-khmer-u1-exam": chk(
    "g10khmu1-chk",
    "តើសព្វនាមក្នុងក្រុមណាជា «អនិយមសព្វនាម (Indefinite Pronouns)»?",
    "Which set contains Cambodian indefinite pronouns (អនិយមសព្វនាម)?",
    [
      ["ខ្លះ, គ្រប់, អស់, នីមួយៗ", "Some (ខ្លះ), all/every (គ្រប់/អស់), each (នីមួយៗ)"],
      ["ខ្ញុំ, អ្នក, គាត់", "I, you, he/she (personal pronouns)"],
      ["នេះ, នោះ, ឯណោះ", "This, that, yonder (demonstratives)"],
      ["នរណា, អ្វី, ឯណា", "Who, what, where (interrogatives)"],
    ],
    "អនិយមសព្វនាមជំនួសនាមមិនកំណត់ជាក់លាក់ («សិស្ស **ខ្លះ** ចូលចិត្តអាន»)។",
    "Indefinite pronouns refer to unspecified quantities or members."
  ),
  "les-g10-khmer-01": chk(
    "g10khm01-chk",
    "ក្នុងឈុត «ព្រះរាមលើកធ្នូ» នៃរឿងរាមកេរ្តិ៍ តើជ័យជម្នះរបស់ព្រះរាមបញ្ជាក់ពីគោលការណ៍អ្វី?",
    "In 'Rama Lifts the Bow', what core principle does Rama's success affirm?",
    [
      ["គុណធម៌ សច្ចៈ និងកម្លាំងបារមីនៃព្រះធម៌តែងមានប្រៀបលើលោភៈ និងអធម៌", "Righteousness, truthfulness, and Dharma supremacy overcome arrogance and greed"],
      ["ការប្រើកម្លាំងអយុត្តិធម៌គឺល្អបំផុត", "Unjust force always wins"],
      ["ធ្នូជ័យជាអាវុធលេងកម្សាន្ត", "The bow is an ordinary toy"],
      ["រឿងរាមកេរ្តិ៍ជាជាតកទី ១០", "Reamker is the 10th Jataka"],
    ],
    "ព្រះរាមតំណាងព្រះធម៌ និងភាពស្មោះស័ក្តិសមនឹងទទួលនាងសីតា។",
    "Rama embodies noble Dharma worthy of Sita and rightful rule."
  ),
  "les-g10-khmer-06": chk(
    "g10khm06-chk",
    "តើអ្វីជាចំណុចខុសគ្នាសំខាន់រវាង «មូលបញ្ហា» និង «មូលន័យ» ក្នុងរឿងព្រះវេស្សន្តរជាតក?",
    "How do Core Conflict (មូលបញ្ហា) and Theme (មូលន័យ) differ in Vessantara Jataka?",
    [
      ["មូលបញ្ហា = វិបត្តិនិរទេសពីទានបារមី; មូលន័យ = គំនិតអប់រំអំពីសប្បុរសធម៌ និងការលះបង់ដើម្បីឧត្តមគតិខ្ពស់", "Conflict = exile crisis over gifting the elephant/children; Theme = moral ideal of supreme generosity"],
      ["មូលបញ្ហា = ឈ្មោះអ្នកនិពន្ធ; មូលន័យ = ឆ្នាំតែង", "Conflict = author; Theme = date"],
      ["ទាំងពីរជាពាក្យផ្ទុយគ្នាគ្មានទំនាក់ទំនង", "They have opposite meanings"],
      ["មូលន័យជាចំនួនទំព័រសៀវភៅ", "Theme is book length"],
    ],
    "មូលបញ្ហាជាទំនាស់ជំរុញសាច់រឿង; មូលន័យជាតម្លៃអប់រំដែលស្នាដៃបន្សល់ទុក។",
    "Conflict drives narrative tension; theme delivers the philosophical takeaway."
  ),
  "les-g10-khmer-07": chk(
    "g10khm07-chk",
    "ហេតុអ្វីទំនាស់នៅក្នុងរឿងទុំទាវឆ្លុះបញ្ចាំងពី «ចលនាខេមរនិយម»?",
    "Why is Tum Teav's conflict a hallmark of Cambodia's Khmerist (ខេមរនិយម) movement?",
    [
      ["ព្រោះវាបង្ហាញទំនៀមរស់នៅខ្មែរពិត អំណាចមេបា «នំមិនធំជាងនាឡិ» និងអំពើអយុត្តិធម៌មន្ត្រីសម័យលង្វែក", "It depicts authentic Cambodian society, parental coercion, and corrupt local governance in Longvek"],
      ["ព្រោះវាស្រង់ចេញពីរាមាយណៈឥណ្ឌា", "It adapts Indian Ramayana"],
      ["ព្រោះវាបរិយាយអំពីទេវតាហោះ", "It focuses on flying deities"],
      ["ព្រោះវាតែងនៅសតវត្សទី ៧ លើផ្ទាំងថ្ម", "It was carved on stone in 611 CE"],
    ],
    "ចលនាខេមរនិយមផ្តោតសាច់រឿងខ្មែរពិត មនោសញ្ចេតនាពិត និងបញ្ហាសង្គមខ្មែរផ្ទាល់។",
    "Khmerism roots literature in genuine Cambodian history, social struggles, and vernacular verse."
  ),
  "les-g10-khmer-02": chk(
    "g10khm02-chk",
    "តើលក្ខណៈលេខព្យាង្គ ៤ ឃ្លានៃ «បទព្រហ្មគីតិ» និង «បទឥន្ទ្រជិត» ខុសគ្នាដូចម្តេច?",
    "Compare the 4-line syllable patterns of Brahmagit vs Indrajit meters:",
    [
      ["ព្រហ្មគីតិ = ៥-៦-៥-៦ (២២ ព្យាង្គ); ឥន្ទ្រជិត = ៧-៧-៧-៧ (២៨ ព្យាង្គ)", "Brahmagit = 5-6-5-6 (22 total); Indrajit = 7-7-7-7 (28 total)"],
      ["ព្រហ្មគីតិ = ៤-៦-៤-៦ (២០); ឥន្ទ្រជិត = ៦-៤-៤ (១៤)", "Brahmagit = 4-6-4-6; Indrajit = 6-4-4"],
      ["ទាំងពីរមាន ៣២ ព្យាង្គ (៨×៤)", "Both have 32 syllables"],
      ["ព្រហ្មគីតិមាន ៧ ឃ្លា", "Brahmagit has 7 lines"],
    ],
    "ព្រហ្មគីតិ (៥-៦-៥-៦ = ២២) ខុសពីបន្ទោលកាក (៤-៦-៤-៦ = ២០) និងឥន្ទ្រជិត (៧-៧-៧-៧ = ២៨)។",
    "Brahmagit sums 22 syllables; Indrajit sums 28."
  ),
  "les-g10-khmer-u2-exam": chk(
    "g10khmu2-chk",
    "ក្នុងឃ្លា «ទឹកភ្នែកហូរស្រក់ **ដូច** គ្រាប់ភ្លៀងល្ងាច» តើកវីប្រើវោហារសាស្ត្រ និងរូបារម្មណ៍ណា?",
    "In 'Tears fall LIKE evening raindrops', identify the figure of speech and primary imagery:",
    [
      ["ឧបមានវោហារ (Simile ដោយសារពាក្យ «ដូច») + រូបារម្មណ៍ (ទិដ្ឋភាពភ្លៀងធ្លាក់)", "Simile (marked by 'ដូច') + visual imagery"],
      ["រូបកវោហារ (Metaphor)", "Direct metaphor"],
      ["ករណធ្នាក់", "Instrumental preposition"],
      ["សមោធាន", "Jataka reconciliation"],
    ],
    "មានពាក្យភ្ជាប់ប្រៀបធៀប «ដូច» គឺជាឧបមានវោហារភ្លាមៗ។",
    "Explicit 'like' comparison creates simile paired with visual imagery."
  ),
  "les-g10-khmer-08": chk(
    "g10khm08-chk",
    "តើសិលាចារឹកភាសាខ្មែរដំបូង (K.600 ឆ្នាំ ៦១១ គ.ស.) បង្ហាញភស្តុតាងថាអក្សរខ្មែរច្នៃចេញពីអក្សរណា?",
    "Which parent Indian script gave rise to Old Khmer seen on K.600 (611 CE Angkor Borei)?",
    [
      ["អក្សរបល្លវៈ (Pallava) មកពីឥណ្ឌាភាគខាងត្បូង (នៃគ្រួសារព្រាហ្មី)", "South Indian Pallava script (Brahmi lineage)"],
      ["អក្សរគូណេអ៊ីហ្វម", "Cuneiform"],
      ["អក្សរស៊ីរីលិក", "Cyrillic"],
      ["អក្សរកាតាកាណា", "Katakana"],
    ],
    "អក្សរព្រាហ្មី → បល្លវៈ → សិលាចារឹកខ្មែរដំបូង (K.600 អង្គរបុរី) → អក្សរខ្មែរទំនើប។",
    "Khmer adapted Pallava into Old Khmer epigraphy before developing rounded Moul/Chriek forms."
  ),
  "les-g10-khmer-09": chk(
    "g10khm09-chk",
    "តើល្បិចសម្គាល់ពាក្យ «ពី / ដោយ» ពេលជា «ធ្នាក់» vs «ឈ្នាប់ឃ្លា» គឺជាអ្វី?",
    "How do you tell whether words like 'ដោយ/ពី' operate as a preposition vs subordinating conjunction?",
    [
      ["ឈរមុខនាម/កន្សោមនាម = ធ្នាក់; ភ្ជាប់ឃ្លាមានប្រធាន+កិរិយា = ឈ្នាប់ឃ្លា", "Preceding an NP = Preposition (ធ្នាក់); introducing a Subject+Verb clause = Conjunction (ឈ្នាប់)"],
      ["បើមានព្យាង្គ ១ = ឈ្នាប់ជានិច្ច", "1-syllable words are always conjunctions"],
      ["ធ្នាក់ឈរនៅចុងល្បះជានិច្ច", "Prepositions stand at sentence end"],
      ["គ្មានភាពខុសគ្នាទេ", "No syntactic difference exists"],
    ],
    "ពិនិត្យធាតុខាងក្រោយ៖ កន្សោមនាម («ដោយដៃ») = ធ្នាក់; ឃ្លា («ដោយគាត់ខិតខំ») = ឈ្នាប់។",
    "Followed by noun phrase = preposition; followed by full clause = conjunction."
  ),
  "les-g10-khmer-10": chk(
    "g10khm10-chk",
    "តើអ្វីខុសគ្នារវាង «ប្រផ្នូល (Foreshadowing)» និង «ការរំលឹករឿងដើម (Flashback)»?",
    "How does foreshadowing (ប្រផ្នូល) contrast with a flashback (ការរំលឹករឿងដើម)?",
    [
      ["ប្រផ្នូលផ្តល់តម្រុយព្រឹត្តិការណ៍អនាគត; ការរំលឹករឿងដើមបង្វែរទៅរកអតីតកាល", "Foreshadowing hints forward toward future outcomes; Flashback looks backward into past origins"],
      ["ប្រផ្នូលនិយាយពីអតីតកាល; Flashback និយាយពីអនាគត", "Foreshadowing looks backward; Flashback predicts future"],
      ["ទាំងពីរជាប្រភេទវេយ្យាករណ៍", "Both are grammar parts of speech"],
      ["ទាំងពីរសំដៅលើបុណ្យអុំទូក", "Both refer only to festivals"],
    ],
    "ប្រផ្នូល = តម្រុយមុនកើត; រំលឹករឿងដើម = ត្រលប់អតីតកាល។",
    "Foreshadowing points ahead; flashback rewinds to explain causes."
  ),
  "les-g10-khmer-11": chk(
    "g10khm11-chk",
    "នៅពេលសរសេរ «តែងសេចក្តីពន្យល់សុភាសិត» តើផ្នែកតួសេចក្តីដំបូងគួរបង្ហាញអ្វី?",
    "In an expository essay explicating a Khmer proverb, what opens the body paragraphs?",
    [
      ["ពន្យល់ពាក្យគន្លឹះ (ន័យត្រង់ + ន័យធៀប) មុនបញ្ជាក់អត្ថន័យរួម និងទឡ្ហីករណ៍ឧទាហរណ៍", "Define key terms across literal and figurative senses before presenting thematic arguments"],
      ["សរសេរសេចក្តីបញ្ចប់ភ្លាម", "Skip directly to the conclusion"],
      ["បញ្ចូលមតិជំទាស់ប្រឆាំងសុភាសិត (Antithesis)", "Construct an antithesis opposition"],
      ["សរសេរកិច្ចសន្យាលក់ទិញ", "Attach a sales contract"],
    ],
    "ពាក្យពិបាក (ន័យត្រង់ → ន័យធៀប) → ទឡ្ហីករណ៍អក្សរសិល្ប៍-សង្គម → សរុប។",
    "Unpack literal vs metaphorical vocabulary first, then build evidence."
  ),
  "les-g10-khmer-u3-exam": chk(
    "g10khmu3-chk",
    "តើលក្ខណៈអ្វីដែលបង្ហាញថា ល្បះ «និស្សិតឆ្នើមពីគ្រប់ខេត្តបានជួបជុំនៅភ្នំពេញកាលពីព្រឹកមិញ» ជាល្បះទោល?",
    "Why is 'Top students from every province gathered in Phnom Penh this morning' classified as a Simple Sentence?",
    [
      ["មានកន្សោមនាមប្រធាន ១ + កន្សោមកិរិយាស្នូលតែ ១ គត់ («បានជួបជុំ») ទោះមានធ្នាក់បញ្ជាក់កន្លែង-ពេលវេលាក៏ដោយ", "It contains only one subject NP and one main predicate VP ('gathered'), regardless of length"],
      ["ព្រោះវាមានប្រវែងខ្លីជាង ៥ ពាក្យ", "Because it is under 5 words"],
      ["ព្រោះវាមានឈ្នាប់ «ព្រោះ»", "Because it contains 'because'"],
      ["ព្រោះគ្មាននាមក្នុងល្បះ", "Because it lacks nouns"],
    ],
    "កុំច្រឡំប្រវែងល្បះ! ល្បះទោលមាន ក.ន + ក.កិ ច្បងតែ ១ គត់។",
    "Clause count—not word count—determines whether a sentence is simple or complex."
  ),
};

const RAW_G10_KHMER_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g10-khmer-03": [
    ex(
      "ex-g10-khmer-03-1",
      "ញែកកាល អាកាស និងលក្ខណៈតថៈ",
      "Time, Space & Realism Drill",
      "អានប្រយោគ៖ «សតវត្សទី ១២ លើដីអង្គរខេត្តសៀមរាប វិស្វករខ្មែរប្រើថ្មភក់កសាងប្រាង្គអង្គរវត្តខ្ពស់ ៦៥ ម៉ែត្រ»។ តើ «ថ្មភក់ និង ៦៥ ម៉ែត្រ» បង្ហាញអ្វី?",
      "In 'In the 12th century at Angkor, Siem Reap, Khmer engineers built Angkor Wat 65 m high from sandstone', classify 'sandstone & 65 m':",
      "កាល = ពេលវេលា | អាកាស = ទីតាំង | តថៈ = សម្ភារៈ/ទិន្នន័យពិត",
      [
        ["លក្ខណៈតថៈ (ភស្តុតាងសម្ភារៈ-ខ្នាតវិស្វកម្មពិត) ចំណែក ស.វ.ទី ១២ = កាល, អង្គរ = អាកាស", "Factual realism (material & engineering measurements), alongside Time = 12th c., Space = Angkor"],
        ["ធាតុអច្ឆរិយៈទេវកថា", "Supernatural mythology"],
        ["ឈ្នាប់ចងល្បះ", "Coordinating conjunction"],
        ["ឧបមានវោហារ", "Simile"],
      ],
      "សតវត្សទី ១២ = កាល, ខេត្តសៀមរាប = អាកាស, ចំណែកទំហំថ្មភក់និងកម្ពស់ពិត = លក្ខណៈតថៈ។",
      "Time = 12th century; Space = Siem Reap; Real materials & dimensions = Factual Realism.",
      "សំណួរអំណានច្រើនសួរទាំង ៣ ធាតុផ្គុំជាមួយគ្នា — ពិនិត្យពាក្យនីមួយៗ!"
    ),
  ],
  "les-g10-khmer-04": [
    ex(
      "ex-g10-khmer-04-1",
      "ផ្គូផ្គងកាលកំណត់តែង និងវិធីតែងនិពន្ធ",
      "Dating & Authorial Device Drill",
      "ស្នាដៃមួយតែងនៅឆ្នាំ ១៩៤៣ ដើម្បីដាស់ស្មារតីយុវជនសម័យអាណានិគម តែនិយាយអំពីវីរបុរសសម័យលង្វែក ដោយប្រើសន្ទនាឆ្លើយឆ្លង។ កំណត់ធាតុទាំង ២៖",
      "A 1943 novel inspiring youth under protectorate rule narrates a Longvek hero using sharp dialogue. Identify (1) Composition Date vs (2) Technique:",
      "ឆ្នាំសរសេរ = កាលកំណត់តែង | របៀបបង្ហាញ = វិធីតែងនិពន្ធ",
      [
        ["កាលកំណត់តែង = ១៩៤៣ (សង្គមបរិយាកាសអាណានិគម) • វិធីតែង = វិធីសន្ទនាផ្ទាល់ (Dialogue)", "Composition date = 1943 (colonial milieu) • Technique = Direct Dialogue"],
        ["កាលកំណត់តែង = សម័យលង្វែក • វិធីតែង = គ្មាន", "Composition date = Longvek • Technique = None"],
        ["ទាំងពីរជាកាព្យបទព្រហ្មគីតិ", "Both are Brahmagit"],
        ["សង្គមបរិយាកាស = ឆ្នាំ ២០២៥", "Social context = 2025"],
      ],
      "ឆ្នាំ ១៩៤៣ ជាពេលអ្នកនិពន្ធតែង (ឆ្លុះបរិបទអាណានិគម); សម័យលង្វែកជាផ្ទៃរឿងអតីត; សន្ទនាផ្ទាល់ជាវិធីតែង។",
      "1943 is when it was authored under colonial pressure; Longvek is narrative setting; dialogue is craft.",
      "កុំច្រឡំឆ្នាំអ្នកនិពន្ធកាន់ប៊ិច ជាមួយឆ្នាំសាច់រឿង!"
    ),
  ],
  "les-g10-khmer-05": [
    ex(
      "ex-g10-khmer-05-1",
      "វិភាគថ្នាក់ពាក្យ ៥ ក្នុងល្បះទោល",
      "Word-Class Parsing Drill",
      "វិភាគពាក្យគូសបញ្ជាក់៖ «**គាត់** **អាន** **អត្ថបទ** **វិទ្យាសាស្ត្រ** **យ៉ាងយកចិត្តទុកដាក់**»៖",
      "Classify in sequence: 'គាត់ (He) អាន (reads) អត្ថបទ (articles) វិទ្យាសាស្ត្រ (science) យ៉ាងយកចិត្តទុកដាក់ (attentively)':",
      "ជំនួសនាម | ទាមទារកម្មបទ | បញ្ជាក់នាម | បញ្ជាក់កិរិយា",
      [
        ["សព្វនាម + សកម្មកិរិយា + នាម + នាមបញ្ជាក់/គុណនាម + កន្សោមគុណកិរិយា", "Pronoun + Transitive Verb + Noun + Noun/Adjectival Modifier + Adverbial Phrase"],
        ["នាម + អកម្មកិរិយា + ធ្នាក់ + ឈ្នាប់ + នាម", "Noun + Intransitive + Prep + Conj + Noun"],
        ["គុណនាម + គុណកិរិយា + នាម + កិរិយា", "Adjective + Adverb + Noun + Verb"],
        ["ឈ្នាប់ + សព្វនាម + កិរិយា + គុណកិរិយា", "Conjunction + Pronoun + Verb + Adverb"],
      ],
      "«គាត់» ជាបុរិសសព្វនាម; «អាន» ជាសកម្មកិរិយាទាមទារកម្មបទ «អត្ថបទ»; «យ៉ាងយកចិត្តទុកដាក់» បញ្ជាក់កិរិយា «អាន» (គុណកិរិយា)។",
      "Subject pronoun + transitive verb + object noun + modifier + manner adverbial.",
      "ពិនិត្យតួនាទីពាក្យនីមួយៗ៖ «អាន» មានកម្មបទ → សកម្មកិរិយា!"
    ),
  ],
  "les-g10-khmer-u1-exam": [
    ex(
      "ex-g10-khmer-u1-1",
      "សំយោគជំពូក ១ ៖ អំណាន និងវេយ្យាករណ៍",
      "Unit 1 Mastery Synthesis Drill",
      "កែសម្រួលកំហុស៖ «**ដូច** សិស្សដឹងថា រឿងទុំទាវកើតសម័យលង្វែក ដូច្នេះកាលកំណត់តែងរបស់ភិក្ខុសោមក៏សតវត្សទី ១៦ ដែរ» និងកំណត់ថ្នាក់ពាក្យ «ចាស់បុរាណ» ក្នុង «ប្រាង្គចាស់បុរាណ»៖",
      "Correct this misconception: 'Since Tum Teav is set in Longvek, Bhikkhu Som composed it in the 16th century,' and classify 'ចាស់បុរាណ' in 'ប្រាង្គចាស់បុរាណ':",
      "លង្វែក (ស.វ.ទី ១៦) ≠ ១៩១៥ (សម័យបារាំង) | ប្រាង្គ (នាម) + ?",
      [
        ["ខុស! កាលកំណត់តែងគឺ ១៩១៥ (លង្វែកជាសម័យរឿង) • «ចាស់បុរាណ» បញ្ជាក់នាម «ប្រាង្គ» = គុណនាម", "False! Composition = 1915 (Longvek is story era) • 'ចាស់បុរាណ' modifies noun 'ប្រាង្គ' = Adjective"],
        ["ត្រូវហើយ ទាំងពីរជាសតវត្សទី ១៦ • គុណកិរិយា", "True, both 16th c. • Adverb"],
        ["១៩១៥ • កិរិយាសព្ទ", "1915 • Verb"],
        ["ស.វ.ទី ១២ • សព្វនាម", "12th c. • Pronoun"],
      ],
      "កាលកំណត់តែងគឺ ១៩១៥; ពាក្យ «ចាស់បុរាណ» ឈរក្រោយនិងបញ្ជាក់លក្ខណៈឱ្យនាម «ប្រាង្គ» → គុណនាម។",
      "Bhikkhu Som composed in 1915 (Longvek is plot era); 'ចាស់បុរាណ' post-modifies noun 'ប្រាង្គ' as an adjective.",
      "ផ្ទៀងផ្ទាត់ទាំងប្រវត្តិអក្សរសិល្ប៍ និងតួនាទីគុណនាមក្រោយនាម!"
    ),
  ],
  "les-g10-khmer-01": [
    ex(
      "ex-g10-khmer-01-1",
      "វិភាគឈុតព្រះរាម និងតម្លៃសីលធម៌",
      "Reamker Moral & Cultural Drill",
      "ភ្ជាប់ឈុតឆាករាមកេរ្តិ៍ជាមួយលក្ខណៈអក្សរសិល្ប៍៖ (១) ចលនាអក្សរសិល្ប៍, (២) តំណាងធម៌ទល់អធម៌, (៣) លក្ខណៈខមេរូបនីយកម្ម៖",
      "Synthesize 3 Reamker pillars: (1) movement, (2) Dharma vs Adharma, (3) Khmerization:",
      "ព្រាហ្មណ៍និយម | អវតារ vs យក្ស | ពុទ្ធនិយម-ល្ខោនខោល",
      [
        ["(១) ព្រាហ្មណ៍និយម • (២) ព្រះរាម (ធម៌) vs ក្រុងរាពណ៍ (អធម៌) • (៣) បញ្ចូលគំនិតពោធិសត្វ ជីវិតខ្មែរ និងល្ខោនខោល", "(1) Brahmanist • (2) Rama vs Ravana • (3) Infused Bodhisattva ideals, Khmer customs & Lakhon Khol"],
        ["(១) ខេមរនិយម • (២) ចៅចិត្រ vs ម្តាយទាវ", "(1) Khmerist • (2) Chau Chet"],
        ["(១) ទសជាតក • (៣) បកប្រែពាក្យបារាំង", "(1) Jataka • (3) French literalism"],
        ["(២) ព្រះរាមចាញ់រាពណ៍", "(2) Ravana wins"],
      ],
      "រាមកេរ្តិ៍ផ្អែកលើរាមាយណៈព្រាហ្មណ៍និយម លើកកម្ពស់ធម៌ឈ្នះអធម៌ ហើយត្រូវកវីខ្មែរច្នៃបញ្ចូលទស្សនៈពុទ្ធសាសនា និងសិល្បៈជាតិ។",
      "Brahmanist root + Dharma ethic + authentic Khmer Buddhist & theatrical adaptation.",
      "ចាំគន្លឹះ ៣៖ ព្រាហ្មណ៍និយម • ធម៌ឈ្នះអធម៌ • ល្ខោនខោល!"
    ),
  ],
  "les-g10-khmer-06": [
    ex(
      "ex-g10-khmer-06-1",
      "ញែកប្រធាន មូលបញ្ហា មូលន័យ វេស្សន្តរជាតក",
      "Vessantara Analytical Grid Drill",
      "ចំពោះកណ្ឌហិមពាន្ត និងកុមារបព្វ៖ ផ្គូផ្គង (ក) មូលបញ្ហា និង (ខ) មូលន័យនៃរឿងព្រះវេស្សន្តរ៖",
      "For Vessantara Jataka, distinguish (a) Core Conflict (មូលបញ្ហា) vs (b) Theme (មូលន័យ):",
      "វិបត្តិផ្ទៃក្នុង/រដ្ឋ vs ឧត្តមគតិអប់រំ",
      [
        ["(ក) ទំនាស់ទានបារមីនឹងប្រយោជន៍រដ្ឋ-មនោសញ្ចេតនាគ្រួសារ • (ខ) ការបំពេញទានបារមីខ្ពស់បំផុត និងធម៌ខន្តីលះបង់ដើម្បីត្រាស់ដឹង", "(a) Clash of vow vs state/family pain • (b) Perfection of generosity and patience toward enlightenment"],
        ["(ក) រឿងបុណ្យអុំទូក • (ខ) បទកាព្យ", "(a) Water festival • (b) Poetry"],
        ["(ក) អំណាចអរជូន • (ខ) ស្នេហាទុំទាវ", "(a) Orchon • (b) Tum Teav"],
        ["គ្មានមូលបញ្ហាទេ", "No conflict exists"],
      ],
      "មូលបញ្ហាជាទំនាស់នាំឱ្យមានការនិរទេស និងទុក្ខលំបាកក្នុងព្រៃ; មូលន័យជាសារទស្សនវិជ្ជាទានបារមីនៃជាតិទី ១០។",
      "Conflict creates narrative struggle; theme teaches 10th-Jataka generosity perfection.",
      "ប្រយ័ត្ន៖ សមោធានគឺការភ្ជាប់តួអង្គអតីតជាតិទៅបច្ចុប្បន្ន!"
    ),
  ],
  "les-g10-khmer-07": [
    ex(
      "ex-g10-khmer-07-1",
      "វិភាគទំនាស់ទ្វេភាគីក្នុងរឿងទុំទាវ",
      "Tum Teav Dual Conflict Drill",
      "រៀបរាប់ស្រទាប់ទំនាស់ ២ កម្រិតក្នុងរឿងទុំទាវ ដែលបង្កើតជាសោកនាដកម្មខេមរនិយម៖",
      "Identify the 2 escalating conflict layers that drive Bhikkhu Som's Tum Teav tragedy:",
      "កម្រិតគ្រួសារ («នំមិនធំជាងនាឡិ») + កម្រិតរដ្ឋអំណាច (អរជូនរំលោភរាជសារ)",
      [
        ["(១) ម្តាយទាវប្រកាន់ប្រពៃណី-លោភទ្រព្យបង្ខំកូនប្រឆាំងស្នេហាស្មោះ • (២) អរជូនរំលោភអំណាចសម្លាប់ទុំជាន់ឈ្លីរាជសារ", "(1) Maternal coercion & greed vs free love • (2) Corrupt Orchon defying royal decree to execute Tum"],
        ["(១) ជម្លោះនៅឥណ្ឌា • (២) ហនុមានដុតលង្កា", "(1) War in India • (2) Hanuman"],
        ["គ្មានទំនាស់ជាមួយអរជូនទេ", "No state conflict"],
        ["ទុំលួចកំណាព្យ", "Tum steals poetry"],
      ],
      "ពីទំនាស់គ្រួសារតូច រីកជាទំនាស់ច្បាប់-អំណាចមន្ត្រីពុករលួយ រហូតដល់ព្រះបាទរាមាជើងព្រៃដាក់ទោសផ្តល់យុត្តិធម៌។",
      "Escalates from domestic coercion into corrupt official lawlessness resolved by royal justice.",
      "ចាំ ភិក្ខុ សោម (១៩១៥) • សម័យលង្វែក • ខេមរនិយម!"
    ),
  ],
  "les-g10-khmer-02": [
    ex(
      "ex-g10-khmer-02-1",
      "ពិនិត្យព្យាង្គ និងចំណាប់ចួនបទព្រហ្មគីតិ-ឥន្ទ្រជិត",
      "Brahmagit & Indrajit Scansion Drill",
      "ល្បះ (ក) មានរង្វាស់ ៥-៦-៥-៦ និងព្យាង្គ ៥ ឃ្លា ១ ចួនព្យាង្គ ៣ ឃ្លា ២។ ល្បះ (ខ) មាន ៤ ឃ្លា × ៧ ព្យាង្គប្រើក្នុងឈុតចម្បាំងរាមកេរ្តិ៍។ កំណត់ឈ្មោះ (ក) និង (ខ)៖",
      "Identify Stanza A (5-6-5-6, L1-5 rhymes with L2-3) and Stanza B (4 × 7-syllable battle meter):",
      "5+6+5+6 = 22 | 4×7 = 28",
      [
        ["(ក) បទព្រហ្មគីតិ (២២ ព្យាង្គ) • (ខ) បទឥន្ទ្រជិត (២៨ ព្យាង្គ)", "(A) Brahmagit (22 syl.) • (B) Indrajit (28 syl.)"],
        ["(ក) បទបន្ទោលកាក (២០) • (ខ) បទភុជង្គលីលា (១៤)", "(A) Bantol Kak • (B) Phuchong Lila"],
        ["(ក) បទពាក្យ ៨ • (ខ) បទកាកគតិ", "(A) Pouk 8 • (B) Kak-Kati"],
        ["ទាំងពីរជាបទកាកគតិ", "Both are Kak-Kati"],
      ],
      "ព្រហ្មគីតិមាន ៥-៦-៥-៦ (២២ ព្យាង្គ, ៥ ចួន ៣) ចំណែកឥន្ទ្រជិតមាន ៤ ឃ្លា ៧ ព្យាង្គ (២៨ ព្យាង្គ)។",
      "5-6-5-6 with L1-5 → L2-3 rhyme marks Brahmagit; 4×7 marks Indrajit.",
      "ប្រៀបធៀបលេខឃ្លាទី ១ ជានិច្ច៖ ៤=បន្ទោលកាក, ៥=ព្រហ្មគីតិ, ៧=ឥន្ទ្រជិត!"
    ),
  ],
  "les-g10-khmer-u2-exam": [
    ex(
      "ex-g10-khmer-u2-1",
      "តារាងប្រៀបធៀបចលនាទាំង ៣ ជំពូក ២",
      "Three-Movement Synthesis Drill",
      "តើចំណុចផ្គូផ្គងណាត្រឹមត្រូវទាំងស្រុងរវាងស្នាដៃ ចលនា និងគំនិតស្នូល?",
      "Select the fully accurate synthesis linking text, literary movement, and central message:",
      "ព្រាហ្មណ៍ (រាមកេរ្តិ៍) • ពុទ្ធ (វេស្សន្តរ) • ខេមរ (ទុំទាវ)",
      [
        ["រាមកេរ្តិ៍ = ព្រាហ្មណ៍ (ធម៌ឈ្នះអធម៌) • វេស្សន្តរ = ពុទ្ធ (ទានបារមី) • ទុំទាវ = ខេមរ (ស្នេហា-តថភាពសង្គម)", "Reamker = Brahmanist (Dharma) • Vessantara = Buddhist (Generosity) • Tum Teav = Khmerist (Social Realism)"],
        ["រាមកេរ្តិ៍ = ពុទ្ធ • ទុំទាវ = ព្រាហ្មណ៍", "Reamker = Buddhist • Tum Teav = Brahmanist"],
        ["វេស្សន្តរ = ខេមរនិយម", "Vessantara = Khmerist"],
        ["ទាំង ៣ និពន្ធដោយភិក្ខុសោម", "All 3 written by Bhikkhu Som"],
      ],
      "ការក្តាប់ចំណុចខុសគ្នានៃប្រភពនិងទស្សនៈទាំង ៣ ចលនាជាបេះដូងនៃអក្សរសិល្ប៍ថ្នាក់ទី ១០។",
      "Separating Indian Brahmanist, Buddhist Jataka, and native Khmerist works anchors Grade 10 literature.",
      "រៀនញែកតួអង្គទេវៈ ពោធិសត្វ និងមនុស្សសាមញ្ញក្នុងសង្គម!"
    ),
  ],
  "les-g10-khmer-08": [
    ex(
      "ex-g10-khmer-08-1",
      "តភ្ជាប់សិលាចារឹក និងសញ្ញាសូរ IPA",
      "Epigraphy & IPA Phonetics Drill",
      "ដោះស្រាយ ២ ចំណុច៖ (១) សិលាចារឹក K.600 ឆ្នាំ ៦១១ គ.ស. បញ្ជាក់វិវត្តន៍ពីអក្សរណា?, (២) ក្នុង IPA នៃពាក្យខ្មែរ «ខ្មែរ» [kʰmae] តើសញ្ញា [ʰ] បង្ហាញអ្វី?",
      "Solve both: (1) Parent script behind 611 CE inscription K.600, (2) What does [ʰ] in [kʰmae] denote?",
      "ព្រាហ្មី → បល្លវៈ | ប្រដេញខ្យល់ (Aspiration)",
      [
        ["(១) អក្សរបល្លវៈឥណ្ឌាខាងត្បូង • (២) សំឡេងព្យញ្ជនៈប្រដេញខ្យល់ (Aspirated ខ/ថ/ផ)", "(1) South Indian Pallava script • (2) Aspirated consonant breath burst [kʰ]"],
        ["(១) អក្សរឡាតាំង • (២) សំឡេងខ្យល់ច្រមុះ", "(1) Latin • (2) Nasal"],
        ["(១) អក្សរអង្គរវត្តឆ្នាំ ១៩១៥", "(1) 1915 Angkor Wat"],
        ["(២) លុបស្រៈចេញ", "(2) Vowel deletion"],
      ],
      "អក្សរបល្លវៈត្រូវកែច្នៃដំបូងដូចឃើញលើថ្មអង្គរបុរី K.600 (៦១១ គ.ស.); សញ្ញា IPA [ʰ] បង្ហាញខ្យល់ផ្លុំចេញដូច ខ [kʰ] vs ក [k]។",
      "Pallava gave rise to Old Khmer on K.600; superscript [ʰ] represents aspiration distinguishing 'ខ' from 'ក'.",
      "IPA ជួយអានសំឡេងខ្មែរត្រឹមត្រូវឥតលំអៀងតាមស្តង់ដាអន្តរជាតិ!"
    ),
  ],
  "les-g10-khmer-09": [
    ex(
      "ex-g10-khmer-09-1",
      "វិភាគធ្នាក់ ឈ្នាប់ និងតាងល្បះប្រអប់",
      "Prepositions, Conjunctions & Clause Tree Drill",
      "ពិនិត្យល្បះ៖ «សិស្សឧស្សាហ៍មើលសៀវភៅ **នៅ** បណ្ណាល័យ **ព្រោះ** ការប្រឡងជិតមកដល់»។ តើ «នៅ», «ព្រោះ» និងប្រភេទល្បះជាអ្វី?",
      "Analyze: 'Diligent students read books AT the library BECAUSE exams are approaching.' Classify 'នៅ', 'ព្រោះ', and sentence type:",
      "មុខនាម = ធ្នាក់ | ភ្ជាប់ឃ្លាហេតុផល = ឈ្នាប់ឃ្លា | ឃ្លាច្បង + ឃ្លារណប = ?",
      [
        ["«នៅ» = ចំណងធ្នាក់ • «ព្រោះ» = ឈ្នាប់ឃ្លា • ប្រភេទ = ល្បះផ្សំរណប (មានឃ្លាច្បង + ឃ្លារណបហេតុផល)", "'នៅ' = Preposition • 'ព្រោះ' = Subordinate conjunction • Sentence = Complex sentence"],
        ["ទាំងពីរជាគុណកិរិយា • ល្បះទោល", "Both adverbs • Simple sentence"],
        ["«នៅ» = ឈ្នាប់ចង • ល្បះផ្សំចង", "'នៅ' = Coordinate conjunction • Compound"],
        ["គ្មានឃ្លារណបទេ", "No subordinate clause"],
      ],
      "«នៅ» នាំមុខនាម «បណ្ណាល័យ» ជាធ្នាក់; «ព្រោះ» ភ្ជាប់ឃ្លា «ការប្រឡងជិតមកដល់» ជាឈ្នាប់ឃ្លា → ល្បះផ្សំរណប។",
      "'នៅ' introduces NP ('library') as a preposition; 'ព្រោះ' introduces reason clause making a Complex sentence.",
      "រាប់ចំនួនឃ្លាមានប្រធាន-កិរិយា៖ ១ ឃ្លា = ល្បះទោល; ≥២ ឃ្លាដោយឈ្នាប់រណប = ល្បះផ្សំរណប!"
    ),
  ],
  "les-g10-khmer-10": [
    ex(
      "ex-g10-khmer-10-1",
      "សិល្បៈនិទានកថា និងបុណ្យប្រពៃណីជាតិ",
      "Narrative Devices & Traditions Drill",
      "ស្ថានភាព ២៖ (ក) ទាវយំយល់សប្តិអាក្រក់ឃើញគ្រោះកាចមុនថ្ងៃការម៉ឺនងួន; (ខ) បណ្តែតប្រទីប-អកអំបុកថ្ងៃ ១៥ កើតកត្តិក។ កំណត់ចំណុចទាំង ២៖",
      "Identify (a) Teav dreaming an omen of doom before the forced wedding and (b) floating illuminated boats/Ak Ambok in mid-Kadeuk:",
      "តម្រុយអនាគត vs ដឹងគុណទឹក-កសិកម្ម-ទ័ពជើងទឹក",
      [
        ["(ក) បច្ចេកទេសប្រផ្នូល (Foreshadowing) • (ខ) បុណ្យអុំទូក-សំពះព្រះខែដឹងគុណធម្មជាតិនិងប្រវត្តិសាស្ត្រ", "(a) Foreshadowing • (b) Water & Moon Festival honoring rivers, harvests, and Angkor navy"],
        ["(ក) ការរំលឹករឿងដើម (Flashback) • (ខ) ចូលឆ្នាំខ្មែរ", "(a) Flashback • (b) Khmer New Year"],
        ["(ក) នាមសមូហភាព • (ខ) ភ្ជុំបិណ្ឌ", "(a) Collective noun • (b) Pchum Ben"],
        ["គ្មានអត្ថន័យអប់រំ", "No cultural value"],
      ],
      "សុបិនទាយមុនហេតុការណ៍អាក្រក់គឺ «ប្រផ្នូល» ចំណែកប្រទីប-អកអំបុកខែកត្តិកបង្ហាញការដឹងគុណទឹកនិងដីខ្មែរ។",
      "Predictive omens exemplify foreshadowing; mid-Kadeuk rituals honor ecological and historical gratitude.",
      "ញែក «ប្រផ្នូល» (ទៅមុខ) ចេញពី «រំលឹករឿងដើម» (ទៅក្រោយ)!"
    ),
  ],
  "les-g10-khmer-11": [
    ex(
      "ex-g10-khmer-11-1",
      "បង្កើតគម្រោងតែងសេចក្តីពន្យល់សុភាសិត",
      "Proverb Expository Outline Drill",
      "ប្រធាន៖ «ចូរពន្យល់សុភាសិត “ចំណេះវិជ្ជាជាទ្រព្យគ្មានចោរលួចបាន”»។ តើលំដាប់រចនាសម្ព័ន្ធតួសេចក្តីណាត្រឹមត្រូវបំផុត?",
      "Prompt: 'Explain the proverb: Knowledge is wealth no thief can steal.' Which body structure follows MoEYS Grade 10 standards?",
      "ពន្យល់ពាក្យ (ន័យត្រង់ + ន័យធៀប) → ទឡ្ហីករណ៍-ភស្តុតាង → សរុបមតិ",
      [
        ["ពន្យល់ «ទ្រព្យ-ចោរ» ន័យត្រង់ និងន័យធៀប («ចំណេះក្នុងប្រាជ្ញាមិនបាត់បង់») → លើកអំណះអំណាងតម្លៃចំណេះ-អក្សរសិល្ប៍/សង្គម → សរុបមតិ", "Explain literal vs figurative meanings → argue value with literary/social proof → synthesize"],
        ["សរសេរមតិស្រប និងមតិជំទាស់ «ចំណេះមិនល្អទេ» (Antithesis)", "Debate against knowledge using antithesis"],
        ["សរសេរត្រឹមហត្ថលេខានិងស្នាមមេដៃកិច្ចសន្យា", "Write only contract signatures"],
        ["ចម្លងរឿងព្រេងមិនពន្យល់សុភាសិត", "Retell an unrelated folktale"],
      ],
      "ប្រធាន «ចូរពន្យល់» ប្រើទម្រង់តែងសេចក្តីពន្យល់៖ បំបែកពាក្យន័យត្រង់-ន័យធៀប រួចពង្រីកទឡ្ហីករណ៍បំភ្លឺដោយភស្តុតាងពិត។",
      "Expository proverb essays clarify literal vs figurative terms first, then prove the insight with concrete evidence.",
      "ប្រយ័ត្ន! «ចូរពន្យល់» មិនបង្កើតមតិជំទាស់ (Antithesis) ដូច «ចូរពិភាក្សា» ទេ!"
    ),
  ],
  "les-g10-khmer-u3-exam": [
    ex(
      "ex-g10-khmer-u3-1",
      "វិញ្ញាសាសមាសថ្នាក់ទី ១០ ៖ សំយោគគ្រប់ផ្នែក",
      "Grade 10 Cumulative Capstone Drill",
      "ដោះស្រាយ ៤ ចំណុចរហ័ស៖ (១) K.600 ឆ្នាំណា?, (២) បទព្រហ្មគីតិមានប៉ុន្មានព្យាង្គ?, (៣) «និង» ជាឈ្នាប់អ្វី?, (៤) «ទុំទាវ» ជាចលនាអ្វី?",
      "Quick 4-part capstone drill: (1) Year of K.600, (2) Syllables in Brahmagit, (3) Type of 'និង' (and), (4) Tum Teav movement:",
      "611 CE | 5+6+5+6 | ឈ្នាប់ចង | ខេមរនិយម",
      [
        ["(១) ៦១១ គ.ស. • (២) ២២ ព្យាង្គ • (៣) ឈ្នាប់ចង (Coordinate) • (៤) ខេមរនិយម", "(1) 611 CE • (2) 22 syllables • (3) Coordinating conjunction • (4) Khmerist movement"],
        ["(១) ១៩១៥ • (២) ២៨ ព្យាង្គ • (៣) ធ្នាក់ • (៤) ព្រាហ្មណ៍និយម", "(1) 1915 • (2) 28 • (3) Prep • (4) Brahmanist"],
        ["(១) ៨០២ គ.ស. • (២) ១៤ ព្យាង្គ", "(1) 802 CE • (2) 14 syllables"],
        ["(២) ២០ ព្យាង្គ • (៤) ពុទ្ធនិយម", "(2) 20 • (4) Buddhist"],
      ],
      "(១) អង្គរបុរី K.600 = ៦១១ គ.ស.; (២) ៥+៦+៥+៦ = ២២ ព្យាង្គ; (៣) «និង» = ឈ្នាប់ចងពាក្យ/ឃ្លាស្មើគ្នា; (៤) ទុំទាវ = ខេមរនិយម។",
      "611 CE Angkor Borei, 22-syllable Brahmagit, coordinating conjunction 'និង', and Khmerist Tum Teav unify Grade 10 mastery.",
      "ត្រៀមខ្លួនរួចរាល់សម្រាប់ភាសាខ្មែរថ្នាក់ទី ១១!"
    ),
  ],
};

export function getG10KhmerInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G10_KHMER_EXERCISES[lessonId];
}
