import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_KHMER_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-khmer-01": chk(
    "g12k01-chk",
    "នៅក្នុងរឿងរាមកេរ្តិ៍ខ្មែរ តើតួអង្គព្រះរាមតំណាងឱ្យទស្សនវិជ្ជាសីលធម៌ចម្បងអ្វី?",
    "In the Khmer Reamker epic, what primary moral philosophy does Preah Ream embody?",
    [
      ["អវតារនៃព្រះធម៌ និងការថែរក្សាសច្ចវាចា", "Avatar of Dharma and sacred truthfulness"],
      ["អំណាចយោធាផ្ដាច់ការ", "Authoritarian military power"],
      ["ភាពលោភលន់ចង់បានទ្រព្យ", "Avarice for material wealth"],
      ["ការសងសឹកគ្មានមេត្តា", "Merciless vengeance"],
    ],
    "ព្រះរាមជាអវតារនៃព្រះធម៌ សុខចិត្តនិរទេសខ្លួនទៅព្រៃ ១៤ ឆ្នាំ ដើម្បីថែរក្សាសច្ចវាចារបស់បិតា!",
    "Preah Ream personifies Dharma, willingly enduring 14 years of exile to preserve his father's sacred vow."
  ),
  "les-g12-khmer-02": chk(
    "g12k02-chk",
    "តើអ្នកនិពន្ធរូបណាខ្លះដែលបានចងក្រងប្រលោមលោកប្រវត្តិសាស្ត្រ «ភូមិតិរច្ឆាន» ឆ្នាំ ១៩២៥?",
    "Who are the co-authors of the historical novel 'Phum Tirachan' documenting the 1925 peasant uprising?",
    [
      ["លោក ឌឹក គាម និង ឌឿក អំ", "Dith Kiem and Doeuk Am"],
      ["លោក ញ៉ុក ថែម", "Nhok Them"],
      ["លោក រីម គីន", "Rim Kin"],
      ["លោក នូ ហាច", "Nou Hach"],
    ],
    "ប្រលោមលោក «ភូមិតិរច្ឆាន» និពន្ធដោយលោក ឌឹក គាម និង ឌឿក អំ ឆ្លុះបញ្ចាំងពីការបះបោររបស់កសិករក្រាំងលាវប្រឆាំងនឹងពន្ធដារបារាំង!",
    "Phum Tirachan was co-authored by Dith Kiem and Doeuk Am based on the historic 1925 Krang Leav uprising."
  ),
  "les-g12-khmer-03": chk(
    "g12k03-chk",
    "នៅក្នុងរឿងកុលាបប៉ៃលិន តើទង្វើអ្វីរបស់ចៅចិត្រដែលបញ្ជាក់ពីភាពស្មោះត្រង់ឥតខ្ចោះចំពោះហ្លួងរតនសម្បត្តិ?",
    "In Kolap Pailin, what decisive act proves Chao Chet's impeccable integrity to Luang Ratanasombat?",
    [
      ["រើសបានត្បូងពេជ្រជ្រុះក្នុងឡានហើយយកទៅប្រគល់ជូនម្ចាស់វិញគ្រប់ចំនួន", "Returning the valuable dropped gemstone found in the car"],
      ["ការលាក់ត្បូងពេជ្រទុកលក់ខ្លួនឯង", "Concealing the gemstone for personal gain"],
      ["ការរត់គេចខ្លួនទៅបាត់ដំបង", "Fleeing to Battambang with the jewels"],
      ["ការទាមទារប្រាក់រង្វាន់ជាមុន", "Demanding a monetary reward in advance"],
    ],
    "ចៅចិត្ររើសបានត្បូងពេជ្រដ៏មានតម្លៃ តែមិនលោភលន់ បានយកទៅប្រគល់ជូនហ្លួងរតនសម្បត្តិវិញ បង្ហាញពីគុណធម៌ដ៏ឧត្តុង្គឧត្តម!",
    "Returning the dropped precious gem without keeping it definitively proved Chao Chet's incorruptible honesty."
  ),
  "les-g12-khmer-04": chk(
    "g12k04-chk",
    "តើផ្នែក «តួសេចក្តី» នៃប្រធានពិភាក្សា (Discursive Essay) ក្នុងវិញ្ញាសាបាក់ឌុបត្រូវមានសមាសធាតុ ៣ អ្វីខ្លះ?",
    "What three dialectical components must the body of a Bac II Discursive essay contain?",
    [
      ["គំនិតស្រប (Thesis), គំនិតជំទាស់ (Antithesis), និងសំយោគគំនិត (Synthesis)", "Thesis, Antithesis, and Synthesis"],
      ["ពន្យល់ពាក្យ, លើកឧទាហរណ៍, និងសរសេរកំណាព្យ", "Keyword definition, examples, and poems"],
      ["ផ្តើមសេចក្តី, តួសេចក្តី, និងបញ្ចប់សេចក្តី", "Introduction, Body, and Conclusion"],
      ["សេចក្តីសង្ខេប, សេចក្តីរាយការណ៍, និងលិខិត", "Summary, Report, and Official letter"],
    ],
    "ប្រធានពិភាក្សាទាមទារការវិភាគទស្សនៈ ២ ផ្ទុយគ្នា ៖ គំនិតស្រប (Thesis) + គំនិតជំទាស់ (Antithesis) រួចធ្វើការសំយោគគំនិត (Synthesis)!",
    "A Bac II discursive essay body strictly requires Thesis (Agreeable ideas), Antithesis (Opposing ideas), and Synthesis."
  ),
  "les-g12-khmer-05": chk(
    "g12k05-chk",
    "តើទស្សនវិជ្ជាពុទ្ធសាសនាណាដែលអក្សរសិល្ប៍បុរាណខ្មែរលើកឡើងញឹកញាប់បំផុតដើម្បីពន្យល់ពីជោគវាសនាតួអង្គ?",
    "Which Buddhist philosophy is most frequently cited in classical Khmer literature to explain character fortunes?",
    [
      ["ច្បាប់កម្មផល ៖ ធ្វើល្អបានល្អ ធ្វើអាក្រក់បានអាក្រក់", "Law of Karma: Good deeds bear good fruit, bad deeds bear suffering"],
      ["ទ្រឹស្តីព្រហ្មលិខិតកំណត់ជោគវាសនាផ្តាច់មុខ", "Fatalistic absolute predestination"],
      ["ការបដិសេធបុណ្យ និងបាប", "Rejection of moral merit and sin"],
      ["ការស្វែងរកតែសេចក្តីសប្បាយបច្ចុប្បន្ន", "Pursuit of hedonistic materialism"],
    ],
    "ច្បាប់កម្មផលជាស្នូលនៃអក្សរសិល្ប៍ខ្មែរ ដែលបង្រៀនឱ្យមនុស្សជឿលើអំពើល្អ និងការទទួលខុសត្រូវលើទង្វើផ្ទាល់ខ្លួន!",
    "The Law of Karma is central to Khmer literature, establishing that ethical actions yield matching results."
  ),
  "les-g12-khmer-06": chk(
    "g12k06-chk",
    "នៅក្នុងរឿងគ្រូបង្រៀនស្រុកស្រែ តើអ្វីជាបេសកកម្មចម្បងរបស់តួអង្គគ្រូពុធចំពោះសហគមន៍ជនបទ?",
    "In Krou Bongrean Srok Sre, what is Teacher Puth's paramount mission toward the rural village?",
    [
      ["លុបបំបាត់អនក្ខរភាព និងអភិវឌ្ឍសហគមន៍តាមរយៈការអប់រំ", "Eradicating illiteracy and uplifting the community through education"],
      ["ការធ្វើពាណិជ្ជកម្មរកប្រាក់ចំណេញ", "Commercial trading for personal profit"],
      ["ការរៀបចំកងទ័ពធ្វើសង្គ្រាម", "Organizing military regiments for combat"],
      ["ការស្វែងរកតំណែងជាមន្ត្រីធំនៅទីក្រុង", "Seeking a senior administrative office in the capital"],
    ],
    "គ្រូពុធលះបង់ភាពសុខស្រួលនៅទីក្រុង ទៅបង្រៀនកូនកសិករដើម្បីលុបបំបាត់អនក្ខរភាព និងលើកកម្ពស់ជីវភាពជនបទ!",
    "Teacher Puth dedicates his life to eradicating illiteracy and uplifting rural living standards through education."
  ),
  "les-g12-khmer-07": chk(
    "g12k07-chk",
    "នៅក្នុងប្រធានតែងសេចក្តីប្រៀបធៀប (Comparative Essay) តើបេក្ខជនត្រូវរៀបចំប្លង់តួសេចក្តីយ៉ាងដូចម្តេច?",
    "In a Bac II Comparative essay, how must the body paragraph outline be organized?",
    [
      ["ចំណុចដូចគ្នា (Similarities) -> ចំណុចខុសគ្នា (Differences) -> ការវាយតម្លៃសំយោគ (Evaluation)", "Similarities -> Differences -> Evaluative synthesis"],
      ["រៀបរាប់តែរឿងមួយឱ្យចប់សិន ទើបរៀបរាប់រឿងមួយទៀត", "Narrate one story completely, then narrate the second"],
      ["សរសេរតែចំណុចដូចគ្នាដោយមិនបាច់រកចំណុចខុសគ្នា", "Write only similarities without examining contrasts"],
      ["រិះគន់រឿងទាំងពីរថាគ្មានតម្លៃអប់រំ", "Criticize both works as having no educational value"],
    ],
    "ប្លង់តួសេចក្តីប្រៀបធៀបស្តង់ដារ MoEYS គឺ ៖ ១. រកចំណុចដូចគ្នា ២. រកចំណុចខុសគ្នា ៣. វាយតម្លៃសំយោគប្រៀបធៀប!",
    "A standard MoEYS comparative essay body analyzes similarities, contrasts differences, and renders an evaluative synthesis."
  ),
};

export const RAW_G12_KHMER_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-khmer-01": [
    ex(
      "ex-g12-khmer-01-1",
      "ការវិភាគទស្សនវិជ្ជាសច្ចវាចាក្នុងរឿងរាមកេរ្តិ៍សម្រាប់តែងសេចក្តីបាក់ឌុប",
      "Reamker Sacca Vow Analysis for Bac II Essay Drill",
      "ប្រធានបាក់ឌុប ៖ «សច្ចវាចាជាតម្លៃសីលធម៌ដ៏ឧត្តុង្គឧត្តមក្នុងការរស់នៅ»។ តើភស្តុតាងណាក្នុងរឿងរាមកេរ្តិ៍ដែលស័ក្តិសមបំផុតសម្រាប់យកមកបញ្ជាក់ទឡ្ហីករណ៍?",
      "Bac II Prompt: 'Truthful vows represent the supreme moral virtue in human life.' Which textual episode from the Reamker serves as the strongest proof?",
      "\\text{ទឡ្ហីករណ៍} = \\text{សច្ចវាចារបស់ព្រះបាទទសរថ} + \\text{ការលះបង់របស់ព្រះរាម}",
      [
        ["ព្រះបាទទសរថរក្សាសន្យាចំពោះនាងកៃកេសី ហើយព្រះរាមស្ម័គ្រចិត្តនិរទេសខ្លួនទៅព្រៃ ១៤ ឆ្នាំ ដើម្បីថែរក្សាកិត្តិយសបិតា", "King Dasaratha honoring his vow and Preah Ream willingly entering 14 years of exile"],
        ["ហនុមានលួចដុតក្រុងលង្កា", "Hanuman burning the city of Lanka"],
        ["ក្រុងរាពណ៍ចាប់ពង្រត់នាងសិតា", "Krong Reap abducting Neang Seda"],
        ["កុម្ភកាណ៌ដេកលក់ក្នុងបន្ទាយ", "Kumbhakarna sleeping in the barracks"],
      ],
      "ព្រះរាមសុខចិត្តលះបង់រាជសម្បត្តិ និងភាពសុខស្រួល ដើម្បីរក្សាសច្ចវាចារបស់បិតា បង្ហាញថាសច្ចៈមានតម្លៃខ្ពស់ជាងអំណាច និងទ្រព្យសម្បត្តិ!",
      "Preah Ream accepting forest exile to fulfill his father's vow provides the premier textual proof that truthfulness transcends power and wealth.",
      "លើកឈុតព្រះបាទទសរថ និងព្រះរាមលះបង់រាជបល្ល័ង្កដើម្បីសច្ចវាចា!"
    ),
  ],
  "les-g12-khmer-02": [
    ex(
      "ex-g12-khmer-02-1",
      "ការកសាងទឡ្ហីករណ៍វិភាគភាពអយុត្តិធម៌នៃរបបអាណានិគមក្នុងរឿងភូមិតិរច្ឆាន",
      "Colonial Injustice Argumentation Drill (Phum Tirachan)",
      "ប្រធានបាក់ឌុប ៖ «ការគាបសង្កត់ និងភាពអយុត្តិធម៌តែងតែជួបប្រទះនូវការតស៊ូប្រឆាំង»។ ចូរជ្រើសរើសទឡ្ហីករណ៍ និងឧទាហរណ៍ជាក់ស្តែងពីរឿងភូមិតិរច្ឆាន៖",
      "Bac II Prompt: 'Oppression and injustice inevitably provoke popular resistance.' Select the most cogent argument and evidence from Phum Tirachan:",
      "\\text{ទឡ្ហីករណ៍} = \\text{ទារុណកម្មពន្ធដាររបស់បាដេស} \\implies \\text{ការបះបោររបស់កសិករក្រាំងលាវ}",
      [
        ["បាដេសចាប់ចងអ្នកភូមិដែលគ្មានប្រាក់បង់ពន្ធវាយធ្វើទារុណកម្ម នាំឱ្យតាជួន និងអ្នកភូមិក្រោកឡើងតស៊ូសម្លាប់បាដេសដើម្បីការពារសេចក្តីថ្លៃថ្នូរ", "Bardez torturing destitute villagers prompted Ta Choun and peasants to rebel and eliminate him to defend dignity"],
        ["បារាំងបានជួយសាងសង់ប្រព័ន្ធធារាសាស្ត្រទំនើបនៅក្រាំងលាវ", "The French built modern irrigation canals in Krang Leav"],
        ["អ្នកភូមិស្ម័គ្រចិត្តបង់ពន្ធបន្ថែមដើម្បីជួយបារាំង", "Villagers voluntarily paid higher taxes to support France"],
        ["បាដេសបានផ្តល់ប្រាក់កម្ចីគ្មានការប្រាក់ដល់កសិករ", "Bardez provided interest-free loans to farmers"],
      ],
      "ទារុណកម្ម និងការជិះជាន់ហួសហេតុរបស់បាដេស គឺជាដើមចមដែលជំរុញឱ្យកសិករស្លូតបូតត្រូវតែក្រោកឡើងតស៊ូការពារជីវិត និងកិត្តិយសរបស់ខ្លួន!",
      "Bardez's inhuman torture of impoverished tax-delinquents sparked the Krang Leav rebellion, proving that tyranny breeds resistance.",
      "លើកទារុណកម្មរបស់បាដេស និងការងើបបះបោររបស់តាជួនជាភស្តុតាង!"
    ),
  ],
  "les-g12-khmer-03": [
    ex(
      "ex-g12-khmer-03-1",
      "ការកសាងអំណះអំណាង «តម្លៃមនុស្សស្ថិតលើគុណធម៌» ក្នុងរឿងកុលាបប៉ៃលិន",
      "Human Dignity & Moral Virtue Thesis Drill (Kolap Pailin)",
      "ប្រធានបាក់ឌុប ៖ «តម្លៃពិតប្រាកដរបស់មនុស្សមិនអាស្រ័យលើទ្រព្យសម្បត្តិ ឬវណ្ណៈឡើយ គឺស្ថិតនៅលើគុណធម៌ និងការងារសុចរិត»។ ជ្រើសរើសទឡ្ហីករណ៍គាំទ្រ៖",
      "Bac II Prompt: 'True human dignity is not measured by wealth or caste, but by moral virtue and honest labor.' Select the strongest supporting proof:",
      "\\text{ទឡ្ហីករណ៍} = \\text{ភាពស្មោះត្រង់របស់ចៅចិត្រ} > \\text{ឋានៈទ្រព្យសម្បត្តិសក្តិភូមិ}",
      [
        ["ចៅចិត្រជាយុវជនក្រីក្រតែមានភាពស្មោះត្រង់ ឧស្សាហ៍ និងរើសបានពេជ្រប្រគល់ជូនម្ចាស់វិញ ទទួលបានការគោរព និងស្នេហាពិតពីឃុននារី", "Chao Chet's honesty, diligence, and returning the gem earned him genuine respect and Khun Neary's love"],
        ["បាឡាតឡាត់ជាមន្ត្រីមានទ្រព្យស្តុកស្តម្ភទទួលបានការសរសើរគ្រប់ទិសទី", "Balat Lat as a wealthy official received universal acclaim"],
        ["ហ្លួងរតនសម្បត្តិជ្រើសរើសកូនប្រសារដោយវាស់តែលើចំនួនមាសប្រាក់", "Luang Ratanasombat selected his son-in-law purely based on gold"],
        ["ចៅចិត្រក្លាយជាអ្នកមានដោយសារការលួចត្បូងពេជ្រយកទៅលក់", "Chao Chet became affluent by secretly pawning stolen gems"],
      ],
      "ចៅចិត្រមិនមានទ្រព្យសម្បត្តិពីកំណើតឡើយ តែភាពស្មោះត្រង់ ការតស៊ូ និងការគោរពវិជ្ជាជីវៈ បានធ្វើឱ្យរូបគេទទួលបានជោគជ័យ និងការទទួលស្គាល់ពីសង្គម!",
      "Chao Chet's incorruptible honesty and hard work transcended caste barriers, illustrating that character outweighs material riches.",
      "លើកភស្តុតាង ៖ ចៅចិត្ររើសបានពេជ្រយកទៅប្រគល់ជូនម្ចាស់វិញ និងភាពឧស្សាហ៍ព្យាយាម!"
    ),
  ],
  "les-g12-khmer-04": [
    ex(
      "ex-g12-khmer-04-1",
      "ការរៀបចំប្លង់តែងសេចក្តីប្រធានពិភាក្សាបាក់ឌុបស្តីពី «ចំណេះដឹង និងសីលធម៌»",
      "Bac II Discursive Essay Outline: Knowledge vs Morality Drill",
      "ប្រធានបាក់ឌុប ៖ «ចំណេះដឹងសំខាន់ជាងសីលធម៌ក្នុងការកសាងសង្គមជាតិ»។ ចូររៀបចំគំនិតសំខាន់ៗនៃតួសេចក្តី (គំនិតស្រប, ជំទាស់, និងសំយោគ)៖",
      "Bac II Prompt: 'Knowledge is more critical than morality in building a nation.' Formulate the dialectical body outline (Thesis, Antithesis, Synthesis):",
      "\\text{តួសេចក្តី} = \\text{គំនិតស្រប (ចំណេះដឹង)} + \\text{គំនិតជំទាស់ (សីលធម៌)} + \\text{សំយោគ (ទាំងពីរដើរទន្ទឹមគ្នា)}",
      [
        ["ស្រប៖ ចំណេះដឹងជួយអភិវឌ្ឍបច្ចេកវិទ្យា និងសេដ្ឋកិច្ច; ជំទាស់៖ បើខ្វះសីលធម៌ ចំណេះដឹងអាចបំផ្លាញសង្គម (អំពើពុករលួយ ឧក្រិដ្ឋកម្ម); សំយោគ៖ ចំណេះដឹង និងសីលធម៌ត្រូវដើរទន្ទឹមគ្នាដូចស្លាបសត្វទាំងសងខាង", "Agree: Knowledge drives technology; Disagree: Knowledge without ethics destroys society; Synthesis: Both must advance together like bird wings"],
        ["ស្រប៖ យល់ព្រមទាំងស្រុង ហើយបដិសេធសីលធម៌ចោល", "Agree completely while discarding morality entirely"],
        ["ជំទាស់៖ បដិសេធចំណេះដឹងចោល ហើយគាំទ្រតែសីលធម៌មួយមុខ", "Reject knowledge entirely and support morality alone"],
        ["សរសេររៀបរាប់តែប្រវត្តិសាស្ត្រដោយមិនបាច់ពិភាក្សា", "Narrate history without engaging in dialectical debate"],
      ],
      "ការពិភាក្សាពេញលេញត្រូវបង្ហាញ ៖ ១. ចំណេះដឹងជាកម្លាំងអភិវឌ្ឍ ២. សីលធម៌ជាហ្វ្រាំងទប់កុំឱ្យធ្លាក់ក្នុងអំពើអាក្រក់ ៣. សង្គមត្រូវការទាំងពីរដើរទន្ទឹមគ្នា!",
      "A complete discursive essay proves that technical knowledge without ethical grounding leads to corruption, so both are vital.",
      "ស្រប (តម្លៃចំណេះដឹង) -> ជំទាស់ (គ្រោះថ្នាក់នៃការខ្វះសីលធម៌) -> សំយោគ (ត្រូវមានទាំងពីរ)!"
    ),
  ],
  "les-g12-khmer-05": [
    ex(
      "ex-g12-khmer-05-1",
      "ការវិភាគច្បាប់កម្មផលក្នុងសោកនាដកម្មរឿងទុំទាវសម្រាប់តែងសេចក្តី",
      "Karmic Law Analysis in Tum Teav Tragedy Drill",
      "ប្រធានបាក់ឌុប ៖ «អំពើអាក្រក់ និងភាពលោភលន់តែងតែនាំមកនូវសោកនាដកម្ម និងការវិនាស»។ ជ្រើសរើសទឡ្ហីករណ៍ពីរឿងទុំទាវ៖",
      "Bac II Prompt: 'Evil deeds and greed invariably yield tragic ruin.' Select the most compelling textual argument from Tum Teav:",
      "\\text{ទឡ្ហីករណ៍} = \\text{ភាពលោភលន់របស់យាយផាន់ និងអរជូន} \\implies \\text{សោកនាដកម្មស្លាប់ និងការកាត់ទោស}",
      [
        ["យាយផាន់លោភលន់ចង់បានបុណ្យស័ក្តិបង្ខំទាវរៀបការជាមួយម៉ឺនងួន និងអរជូនប្រើអំណាចសម្លាប់ទុំ នាំឱ្យទាវសម្លាប់ខ្លួន ហើយអរជូនត្រូវស្តេចកាត់ទោសប្រហារជីវិត", "Yeay Phan's status greed and Archoun's murder of Tum caused Teav's suicide and Archoun's royal execution"],
        ["ទុំ និងទាវបានរស់នៅជាមួយគ្នាយ៉ាងមានសុភមង្គលរហូតដល់ចាស់", "Tum and Teav lived together in lifelong happiness until old age"],
        ["អរជូនត្រូវបានព្រះរាជាលើកតម្កើងឱ្យឡើងធ្វើជាឧបរាជ", "Archoun was elevated by the king to supreme viceroy"],
        ["យាយផាន់បានបោះបង់ទ្រព្យសម្បត្តិទាំងអស់ទៅបួសជាដូនជី", "Yeay Phan relinquished all wealth to become a Buddhist nun"],
      ],
      "ភាពលោភលន់របស់យាយផាន់ និងអំណាចឃោរឃៅរបស់អរជូន ជាឧទាហរណ៍ជាក់ស្តែងនៃអំពើបាបដែលនាំមកនូវការវិនាសហិនហោចដល់គ្រួសារ និងខ្លួនឯង!",
      "Feudal greed and abusive power trigger the deaths of the innocent lovers and severe royal execution for the perpetrators.",
      "លើកទង្វើលោភលន់របស់យាយផាន់ និងអរជូន ដែលនាំមកនូវសេចក្តីស្លាប់ និងការកាត់ទោស!"
    ),
  ],
  "les-g12-khmer-06": [
    ex(
      "ex-g12-khmer-06-1",
      "ការកសាងទឡ្ហីករណ៍ «ការអប់រំជាមូលដ្ឋានគ្រឹះនៃការអភិវឌ្ឍជនបទ» ក្នុងរឿងគ្រូបង្រៀនស្រុកស្រែ",
      "Rural Education & Community Uplift Thesis Drill (Krou Bongrean Srok Sre)",
      "ប្រធានបាក់ឌុប ៖ «ការអភិវឌ្ឍធនធានមនុស្សតាមរយៈការអប់រំ គឺជាគន្លឹះចម្បងក្នុងការកាត់បន្ថយភាពក្រីក្រនៅជនបទ»។ ជ្រើសរើសទឡ្ហីករណ៍គាំទ្រ៖",
      "Bac II Prompt: 'Human resource development through education is the master key to rural poverty reduction.' Select supporting proof from Krou Bongrean Srok Sre:",
      "\\text{ទឡ្ហីករណ៍} = \\text{ការបង្រៀនអក្សរ និងបច្ចេកទេសរបស់គ្រូពុធ} \\implies \\text{ការផ្លាស់ប្តូរជីវភាពអ្នកភូមិ}",
      [
        ["គ្រូពុធបានលះបង់បង្រៀនកូនអ្នកភូមិឱ្យចេះអក្សរ ចេះអនាម័យ ចេះកសិកម្មថ្មី និងរួបរួមសាមគ្គីជាមួយវត្តអារាម ជួយឱ្យភូមិមានការរីកចម្រើន", "Teacher Puth taught literacy, hygiene, modern farming, and united with the pagoda to transform the village"],
        ["អ្នកភូមិមានការរីកចម្រើនដោយសារការទិញឆ្នោតផ្សងសំណាង", "Villagers progressed by winning government lotteries"],
        ["គ្រូពុធបានបិទទ្វារសាលារៀនដើម្បីឱ្យក្មេងៗទៅធ្វើស្រែ", "Teacher Puth closed the school so children could work the fields"],
        ["ការអប់រំមិនបានផ្តល់ផលប្រយោជន៍អ្វីដល់អ្នកភូមិឡើយ", "Education delivered no tangible benefit to the villagers"],
      ],
      "គ្រូពុធជាតំណាងនៃការអប់រំផ្សារភ្ជាប់នឹងការអនុវត្តជាក់ស្តែង ដែលជួយឱ្យប្រជាកសិករភ្ញាក់រលឹក ចេះការពារខ្លួន និងកសាងសេដ្ឋកិច្ចគ្រួសារបានរឹងមាំ!",
      "Teacher Puth combined classroom literacy with practical agricultural and sanitary reforms, empowering farmers toward economic self-reliance.",
      "លើកភស្តុតាង ៖ ការបង្រៀនអក្សរ ការលើកកម្ពស់អនាម័យ និងបច្ចេកទេសកសិកម្មរបស់គ្រូពុធ!"
    ),
  ],
  "les-g12-khmer-07": [
    ex(
      "ex-g12-khmer-07-1",
      "ការកសាងប្លង់តែងសេចក្តីប្រៀបធៀបតួអង្គ «ចៅចិត្រ» និង «គ្រូពុធ»",
      "Comparative Essay Outline: Chao Chet vs Teacher Puth Drill",
      "ប្រធានបាក់ឌុប ៖ «ចូរប្រៀបធៀបតួអង្គចៅចិត្រ (កុលាបប៉ៃលិន) និងតួអង្គគ្រូពុធ (គ្រូបង្រៀនស្រុកស្រែ) លើការលះបង់ និងគុណធម៌ចំពោះសង្គម»។ ជ្រើសរើសប្លង់តួសេចក្តីត្រឹមត្រូវ៖",
      "Bac II Prompt: 'Compare Chao Chet (Kolap Pailin) and Teacher Puth (Krou Bongrean Srok Sre) regarding sacrifice and virtue.' Select the correct body outline:",
      "\\text{ប្លង់} = \\text{ចំណុចដូចគ្នា (យុវជនស្មោះត្រង់ ឧស្សាហ៍)} + \\text{ចំណុចខុសគ្នា (វិស័យពលកម្ម vs វិស័យអប់រំ)} + \\text{សំយោគ (បំពេញឱ្យគ្នា)}",
      [
        ["ដូចគ្នា៖ យុវជនមានដើមកំណើតកសិករ ស្មោះត្រង់ ឧស្សាហ៍ និងលះបង់; ខុសគ្នា៖ ចៅចិត្រតស៊ូក្នុងពលកម្មជីកត្បូង រីឯគ្រូពុធតស៊ូក្នុងវិស័យអប់រំជនបទ; សំយោគ៖ សង្គមត្រូវការទាំងពលករសុចរិត និងអ្នកអប់រំគំរូដើម្បីអភិវឌ្ឍជាតិ", "Similarities: Honest, diligent, selfless youths; Differences: Mining labor vs rural education; Synthesis: Society needs both honest workers and model educators"],
        ["សរសេររៀបរាប់ពីរឿងកុលាបប៉ៃលិនឱ្យចប់ រួចទើបសរសេររឿងគ្រូបង្រៀនស្រុកស្រែដោយមិនបាច់ប្រៀបធៀប", "Narrate Kolap Pailin completely, then narrate Krou Bongrean Srok Sre without comparative linkage"],
        ["សន្និដ្ឋានថាចៅចិត្រល្អជាងគ្រូពុធព្រោះរកបានលុយច្រើនជាង", "Conclude Chao Chet is superior because he earned more money"],
        ["លើកតែចំណុចខុសគ្នាដោយមិនបាច់រកចំណុចដូចគ្នា", "Present only differences while completely omitting points of similarity"],
      ],
      "ប្លង់ប្រៀបធៀបស្តង់ដារត្រូវវិភាគស្របគ្នា ៖ ១. ចំណុចដូចគ្នា (គុណធម៌ ភាពស្មោះត្រង់) ២. ចំណុចខុសគ្នា (វិស័យសកម្មភាព) ៣. សំយោគ (តម្លៃបំពេញបន្ថែមដល់សង្គមជាតិ)!",
      "A standard comparative essay systematically compares points of convergence, examines divergent spheres of activity, and concludes with an evaluative synthesis.",
      "ប្លង់ ៖ ចំណុចដូចគ្នា (គុណធម៌) -> ចំណុចខុសគ្នា (វិស័យសកម្មភាព) -> ការសំយោគ (បំពេញបន្ថែមឱ្យគ្នា)!"
    ),
  ],
};

export function getG12KhmerInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G12_KHMER_EXERCISES[lessonId];
}
