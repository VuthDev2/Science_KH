import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G9_MORALITY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g9-moral-03": chk(
    "g9mor03-chk",
    "តាមទំនៀមខ្មែរ តើការសំពះដាក់ចុងម្រាមដៃត្រឹម «ចុងច្រមុះ» និង «ចិញ្ចើម» គោរពបុគ្គលណាខ្លះរៀងគ្នា?",
    "According to Khmer etiquette, Sampeah at nose-tip vs eyebrow height respectfully greets whom?",
    [
      ["ឪពុកម្តាយ-ជីដូនជីតា-គ្រូ (ចុងច្រមុះ) និង ព្រះសង្ឃ-ព្រះមហាក្សត្រ (ចិញ្ចើម)", "Parents/grandparents/teachers (nose tip) and monks/Monarch (eyebrows)"],
      ["មិត្តភក្តិ (ចុងច្រមុះ) និង ឪពុកម្តាយ (ទ្រូង)", "Peers (nose tip) and parents (chest)"],
      ["ព្រះពុទ្ធ (មាត់) និង មិត្តភក្តិ (ថ្ងាស)", "Buddha (mouth) and peers (forehead)"],
      ["សិស្សប្អូន (ចិញ្ចើម) និង គ្រូ (ទ្រូង)", "Juniors (eyebrows) and teachers (chest)"],
    ],
    "សំពះ ៥ កម្រិត៖ ទ្រូង (មិត្ត) → មាត់ (ចាស់ទុំ) → ចុងច្រមុះ (មាតាបិតា-គ្រូ) → ចិញ្ចើម (ព្រះសង្ឃ-ស្តេច) → ថ្ងាស (ព្រះរតនត្រ័យ)។",
    "Five Sampeah tiers progress upward by respect: chest, mouth, nose tip, eyebrows, and forehead."
  ),
  "les-g9-moral-04": chk(
    "g9mor04-chk",
    "តើពិធីបុណ្យភ្ជុំបិណ្ឌ និងព្រះរាជពិធីបុណ្យអុំទូក ផ្សារភ្ជាប់នឹងគុណតម្លៃស្នូលអ្វីខ្លះ?",
    "What core cultural values do Cambodia's Pchum Ben and Water Festival embody respectively?",
    [
      ["ភ្ជុំបិណ្ឌ៖ កតញ្ញូតាធម៌ឧទ្ទិសបុព្វការីជន; អុំទូក៖ ដឹងគុណទន្លេ-ផលកសិកម្ម និងសាមគ្គីកងទ័ពជើងទឹក", "Pchum Ben: filial gratitude to ancestors; Water Festival: river-harvest thanks and historic naval unity"],
      ["ទាំងពីរជាពិធីប្រណាំងរថយន្តទំនើប", "Both celebrate motor racing"],
      ["ភ្ជុំបិណ្ឌ៖ រដូវដាំពោត; អុំទូក៖ បិទទន្លេមេគង្គ", "Pchum Ben: planting corn; Water Festival: closing rivers"],
      ["គ្មានអត្ថន័យសីលធម៌ ឬសាមគ្គីភាពទេ", "Neither carries moral meaning"],
    ],
    "បុណ្យភ្ជុំបិណ្ឌបណ្តុះកតញ្ញូក្នុងគ្រួសារ ចំណែកបុណ្យអុំទូករំលឹកគុណធម្មជាតិទឹក-ស្រូវ និងសាមគ្គីជាតិ។",
    "Pchum Ben honors ancestors and family unity; Water Festival honors Tonle Sap–Mekong abundance and collective teamwork."
  ),
  "les-g9-moral-01": chk(
    "g9mor01-chk",
    "យោងតាម UN CRC តើសិទ្ធិទាំង ៤ ក្រុមរបស់កុមារ (ក្រោមអាយុ ១៨ ឆ្នាំ) មានអ្វីខ្លះ?",
    "What are the four core categories of children's rights (under age 18) defined by UN CRC?",
    [
      ["រស់រានមានជីវិត ការការពារ ការអភិវឌ្ឍ និងការចូលរួម", "Survival, Protection, Development, and Participation"],
      ["បើកបររថយន្ត ឈរឈ្មោះតំណាងរាស្ត្រ លក់ដីរដ្ឋ និងធ្វើការធ្ងន់", "Driving, running for Parliament, selling public land, heavy labor"],
      ["អាហារ និងប្រាក់ខែតែ ២ មុខ", "Food and salaries only"],
      ["គ្មានសិទ្ធិចូលរួមក្នុងសាលារៀនទេ", "No right to participate at school"],
    ],
    "UN CRC មានសសរស្តម្ភ ៤៖ Survival, Protection, Development, Participation។",
    "The UN Convention on the Rights of the Child organizes rights into Survival, Protection, Development, and Participation."
  ),
  "les-g9-moral-u1-exam": chk(
    "g9moru1-chk",
    "ពេលឃើញមនុស្សមានឋានៈខ្ពស់បើករថយន្តបំពានភ្លើងស្តុបក្រហម តើគោលការណ៍ «នីតិរដ្ឋ» កំណត់យ៉ាងណា?",
    "If a high-ranking official runs a red traffic light, what does the Rule of Law require?",
    [
      ["ត្រូវអនុវត្តច្បាប់ និងផាកពិន័យស្មើភាពគ្នាដូចពលរដ្ឋទូទៅ", "Enforce the exact same legal penalties regardless of rank or status"],
      ["លើកលែងទាំងស្រុងដោយសារឋានៈ", "Grant full immunity based on status"],
      ["ផាកពិន័យអ្នកថ្មើរជើងជំនួស", "Fine nearby pedestrians instead"],
      ["លុបចោលភ្លើងស្តុបទាំងអស់", "Shut off traffic lights"],
    ],
    "នីតិរដ្ឋ (Rule of Law) មានន័យថា គ្រប់រូបស្មើគ្នាចំពោះមុខច្បាប់ដោយគ្មានការលើកលែងបុគ្គល។",
    "Under Rule of Law, laws bind every citizen and official equally."
  ),
  "les-g9-moral-05": chk(
    "g9mor05-chk",
    "តើគោលការណ៍ «៣ កុំ» ការពារយុវជនពីគ្រឿងញៀនមានខ្លឹមសារអ្វីខ្លះ?",
    "What do the 'Three Nos' of drug abuse prevention advise youths to uphold?",
    [
      ["កុំសាកល្បង កុំសេពគប់មិត្តអូសទាញគ្រឿងញៀន កុំជួញដូរ/ដឹកជញ្ជូន", "Never experiment, never associate with drug pushers, never traffic/transport"],
      ["កុំហាត់កីឡា កុំរៀនអង់គ្លេស កុំស្តាប់គ្រូ", "Never play sports, never learn English, never listen"],
      ["សាកល្បងតែម្តងមិនអីទេ", "Trying once is harmless"],
      ["ជួយលាក់បាំងមិត្តភក្តិជួញដូរគ្រឿងញៀន", "Hide friends who traffic drugs"],
    ],
    "គោលការណ៍ «៣ កុំ» កាត់ផ្តាច់ហានិភ័យគ្រឿងញៀនតាំងពីចំណុចសូន្យ។",
    "Zero experimentation, zero pusher association, and zero involvement protect health and future."
  ),
  "les-g9-moral-02": chk(
    "g9mor02-chk",
    "តាមរដ្ឋធម្មនុញ្ញឆ្នាំ ១៩៩៣ តើពលរដ្ឋខ្មែរមានសិទ្ធិ «បោះឆ្នោត» និង «ឈរឈ្មោះតំណាងរាស្ត្រ» នៅអាយុប៉ុន្មានរៀងគ្នា?",
    "Under the 1993 Constitution, what are the minimum ages to vote and to run for Parliament respectively?",
    [
      ["១៨ ឆ្នាំឡើងទៅ (បោះឆ្នោត) និង ២៥ ឆ្នាំឡើងទៅ (ឈរឈ្មោះ)", "18+ years to vote and 25+ years to run for Parliament"],
      ["១៥ ឆ្នាំ និង ២០ ឆ្នាំ", "15 and 20 years"],
      ["២១ ឆ្នាំ និង ៣០ ឆ្នាំ", "21 and 30 years"],
      ["ទាំងពីរ ១៨ ឆ្នាំដូចគ្នា", "Both 18 years"],
    ],
    "១៨+ ឆ្នាំ = បោះឆ្នោតដោយសេរី-សម្ងាត់; ២៥+ ឆ្នាំ = ឈរឈ្មោះជាតំណាងរាស្ត្រ។",
    "Age 18 unlocks universal suffrage; age 25 unlocks National Assembly candidacy."
  ),
  "les-g9-moral-06": chk(
    "g9mor06-chk",
    "តាមច្បាប់ភូមិបាល ២០០១ ហេតុអ្វីទន្លេ បឹង ផ្លូវជាតិ និងទីធ្លាសាលារដ្ឋមិនអាចលក់ធ្វើជាកម្មសិទ្ធិឯកជនបាន?",
    "Under the 2001 Land Law, why can rivers, highways, and state schoolyards not be sold as private property?",
    [
      ["ព្រោះជាដីសាធារណៈរបស់រដ្ឋបម្រើប្រយោជន៍មហាជនទូទៅ", "They are State Public Land reserved inalienably for shared public use"],
      ["ព្រោះគ្មានអ្នកទិញ", "Because nobody wants land"],
      ["ព្រោះជារបស់អង្គការក្រៅប្រទេស", "Because they belong to foreign companies"],
      ["ព្រោះក្រុមប្រឹក្សាឃុំមិនអាចកសាងផ្លូវបាន", "Because communes cannot repair roads"],
    ],
    "ដីសាធារណៈរបស់រដ្ឋត្រូវបានការពារដោយច្បាប់ភូមិបាលមិនឱ្យរំលោភយកធ្វើឯកជនឡើយ។",
    "State Public Land is legally shielded from privatization so public utilities remain accessible to everyone."
  ),
  "les-g9-moral-u2-exam": chk(
    "g9moru2-chk",
    "តើអំណាចទាំង ៣ តាមរដ្ឋធម្មនុញ្ញកម្ពុជាមានអ្វីខ្លះ?",
    "What are the three separated branches of state power under Cambodia's Constitution?",
    [
      ["នីតិប្បញ្ញត្តិ (រដ្ឋសភា-ព្រឹទ្ធសភា) នីតិប្រតិបត្តិ (រាជរដ្ឋាភិបាល) និង តុលាការ", "Legislative (Parliament), Executive (Royal Government), and Judicial (Courts)"],
      ["កសិកម្ម ឧស្សាហកម្ម និង ទេសចរណ៍", "Agriculture, Industry, and Tourism"],
      ["ឃុំ ស្រុក និង ខេត្ត", "Commune, District, and Province"],
      ["គ្រួសារ សាលា និង វត្ត", "Family, School, and Pagoda"],
    ],
    "រដ្ឋសភា-ព្រឹទ្ធសភា (តាក់តែងច្បាប់), រាជរដ្ឋាភិបាល (អនុវត្តច្បាប់), តុលាការ (កាត់ក្តីឯករាជ្យ)។",
    "Legislative makes law, Executive implements law, and Judicial adjudicates independently."
  ),
  "les-g9-moral-07": chk(
    "g9mor07-chk",
    "នៅពេលឃើញដំណឹងគួរឱ្យសង្ស័យលើបណ្តាញសង្គម តើពលរដ្ឋឌីជីថលគួរធ្វើអ្វី?",
    "When seeing suspicious news on social media, what should a responsible digital citizen do?",
    [
      ["ផ្ទៀងផ្ទាត់ប្រភពផ្លូវការជាមុន និងកុំចែករំលែកបន្តដោយគ្មានភស្តុតាង", "Fact-check against official sources and avoid sharing unverified posts"],
      ["ចុច Share ភ្លាមដើម្បីទទួល View ច្រើន", "Share immediately for viral views"],
      ["ជេរប្រមាថអ្នកដទៃក្នុង Comment", "Insult commenters angrily"],
      ["បង្ហោះលេខសម្ងាត់ខ្លួនឯងជាសាធារណៈ", "Post personal passwords publicly"],
    ],
    "ការផ្ទៀងផ្ទាត់ព័ត៌មានទប់ស្កាត់ព័ត៌មានក្លែងក្លាយ និងការរក្សាសីលធម៌ឌីជីថលការពារសង្គម។",
    "Source verification stops misinformation and builds trustworthy online spaces."
  ),
  "les-g9-moral-08": chk(
    "g9mor08-chk",
    "តើទង្វើណាបង្ហាញពីយុវជនសកម្មក្នុងការថែរក្សាទ្រព្យសាធារណៈ និងបរិស្ថានសហគមន៍?",
    "Which student behavior shows active care for public property and community environment?",
    [
      ["ញែកសំរាមតាមធុង បិទទឹក-ភ្លើងពេលចេញពីថ្នាក់ និងថែរក្សាដើមឈើ-តុកៅអីសាលា", "Sorting waste, turning off idle lights/taps, and caring for trees and school desks"],
      ["បោះដបប្លាស្ទិកចូលប្រឡាយទឹក", "Throwing plastic bottles into drainage canals"],
      ["គូសវាសលើជញ្ជាំងប្រាសាទបុរាណ", "Scribbling on ancient temple walls"],
      ["គូសឈ្មោះលើតុថ្នាក់រៀនថ្មី", "Carving names into new desks"],
    ],
    "ការសន្សំទឹកភ្លើង មិនបោះសំរាមផ្តេសផ្តាស និងថែរក្សាសាលាជាកាតព្វកិច្ចពលរដ្ឋល្អ។",
    "Conserving shared utilities, sorting waste, and protecting public/heritage spaces uphold sustainability."
  ),
  "les-g9-moral-02-p1": chk(
    "g9morp1-chk",
    "ក្នុងករណីសិក្សាទំនាស់ដីធ្លីរវាងអ្នកជិតខាងនៅភូមិ តើវិធីដោះស្រាយណាស្របច្បាប់បំផុត?",
    "In a village land-boundary dispute case, which resolution path is lawful and peaceful?",
    [
      ["បង្ហាញប្លង់កម្មសិទ្ធិ និងស្នើអាជ្ញាធរឃុំ-មន្ត្រីសុរិយោដីចុះវាស់វែងសម្របសម្រួល", "Present land titles and request commune/cadastral surveyors for peaceful verification"],
      ["ប្រើអំពើហិង្សារុះរើរបងអ្នកជិតខាងទាំងយប់", "Tear down the neighbor's fence violently at night"],
      ["ទិញប័ណ្ណក្លែងក្លាយតាមបណ្តាញសង្គម", "Buy forged papers online"],
      ["បិទផ្លូវថ្នល់សាធារណៈតវ៉ា", "Block public highways"],
    ],
    "ការវាស់វែងតាមឯកសារប្លង់កម្មសិទ្ធិ និងសម្របសម្រួលដោយអាជ្ញាធរជាដំណោះស្រាយនីតិរដ្ឋ។",
    "Title records + cadastral mediation uphold legal property rights peacefully."
  ),
  "les-g9-moral-u3-exam": chk(
    "g9moru3-chk",
    "តើថ្ងៃទី ១០ ខែធ្នូ ជារៀងរាល់ឆ្នាំប្រារព្ធទិវាអន្តរជាតិអ្វី ដែលចាប់ផ្តើមពីឆ្នាំ ១៩៤៨?",
    "Which global observance happens every December 10th, dating from the 1948 UN declaration?",
    [
      ["ទិវាសិទ្ធិមនុស្សអន្តរជាតិ (UDHR ១៩៤៨)", "International Human Rights Day (UDHR 1948)"],
      ["ទិវាបង្កើតអាស៊ាន (១៩៦៧)", "ASEAN Founding Day (1967)"],
      ["ព្រះរាជពិធីបុណ្យអុំទូក", "Cambodian Water Festival"],
      ["ថ្ងៃចុះសន្ធិសញ្ញាអាណាព្យាបាល ១៨៦៣", "1863 Protectorate Treaty Day"],
    ],
    "១០ ធ្នូ ១៩៤៨ គឺជាថ្ងៃ អ.ស.ប. អនុម័តសេចក្តីប្រកាសជាសកលស្តីពីសិទ្ធិមនុស្ស (UDHR)។",
    "December 10 honors the 1948 adoption of the Universal Declaration of Human Rights."
  ),
};

const RAW_G9_MORALITY_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g9-moral-03": [
    ex(
      "ex-g9-moral-03-1",
      "ផ្គូផ្គងកម្រិតសំពះ ៥ បែប និងសីលធម៌ទំនាក់ទំនង",
      "Matching the 5 Khmer Sampeah Levels",
      "សិស្សថ្នាក់ទី ៩ ម្នាក់ជួប (១) មិត្តភក្តិ, (២) លោកគ្រូ, (៣) ព្រះសង្ឃ។ តើត្រូវសំពះនៅត្រឹមណារៀងគ្នា?",
      "A Grade 9 student greets (1) a peer, (2) a teacher, and (3) a monk. Match the fingertip height for each:",
      "ទ្រូង → មាត់ → ចុងច្រមុះ → ចិញ្ចើម → ថ្ងាស",
      [
        ["(១) ទ្រូង • (២) ចុងច្រមុះ • (៣) ចិញ្ចើម", "(1) Chest • (2) Nose tip • (3) Eyebrows"],
        ["(១) ថ្ងាស • (២) ទ្រូង • (៣) មាត់", "(1) Forehead • (2) Chest • (3) Mouth"],
        ["(១) មាត់ • (២) ទ្រូង • (៣) ថ្ងាស", "(1) Mouth • (2) Chest • (3) Forehead"],
        ["ទាំង ៣ ត្រឹមទ្រូងដូចគ្នា", "All 3 at chest height"],
      ],
      "ទ្រូង = មិត្តភក្តិ, មាត់ = ចាស់ទុំ/អ្នកមានឋានៈខ្ពស់ជាង, ចុងច្រមុះ = មាតាបិតា/គ្រូ, ចិញ្ចើម = ព្រះសង្ឃ/ព្រះមហាក្សត្រ, ថ្ងាស = ព្រះ។",
      "Chest honors peers; nose tip honors teachers and parents; eyebrows honor monks and royalty.",
      "ចំណាំលំដាប់ពីទាបទៅខ្ពស់៖ ទ្រូង → មាត់ → ច្រមុះ → ចិញ្ចើម → ថ្ងាស!"
    ),
  ],
  "les-g9-moral-04": [
    ex(
      "ex-g9-moral-04-1",
      "វិភាគភាពជាអ្នកដឹកនាំ និងទំនាក់ទំនងគ្រួសារ",
      "Leadership & Family Conflict Practice",
      "ប្រសិនបើបងប្អូនពីរនាក់ខ្វែងគំនិតរឿងបែងចែកម៉ោងប្រើកុំព្យូទ័ររៀននៅផ្ទះ តើវិធីដោះស្រាយណាល្អបំផុត?",
      "If siblings disagree over sharing the home study computer, which approach best restores family harmony?",
      "ស្តាប់គ្នា + យុត្តិធម៌ + ព្រមព្រៀងសន្តិវិធី",
      [
        ["សន្ទនាដោយសុភាព រួចរៀបចំកាលវិភាគចែកវេនស្មើភាពគ្នា និងសុំយោបល់មាតាបិតា", "Discuss calmly, build an equal time schedule, and consult parents fairly"],
        ["ឈ្លោះប្រកែកដណ្តើមផ្តាច់អគ្គិសនី", "Argue loudly and unplug the computer"],
        ["ទាមទារប្រើម្នាក់ឯង ៧ ថ្ងៃពេញ", "Demand exclusive access all week"],
        ["ឈប់និយាយរកគ្នា ១ ខែ", "Give silent treatment for a month"],
      ],
      "ការបែងចែកពេលវេលាដោយយុត្តិធម៌តាមកិច្ចសន្ទនាសន្តិវិធីរក្សាទាំងការសិក្សា និងមនោសញ្ចេតនាគ្រួសារ។",
      "Equitable scheduling via calm conversation supports both study needs and sibling goodwill.",
      "ចរចាដោយសន្តិវិធី = Win–Win!"
    ),
  ],
  "les-g9-moral-01": [
    ex(
      "ex-g9-moral-01-1",
      "ផ្គូផ្គងករណីជាមួយសិទ្ធិទាំង ៤ នៃ UN CRC",
      "Mapping Real Cases to UN CRC Pillars",
      "កុមារទទួលបាន៖ (ក) វ៉ាក់សាំងបង្ការជំងឺ និងទឹកស្អាត, (ខ) សាលាអនុវិទ្យាល័យឥតគិតថ្លៃ, (គ) សិទ្ធិនិយាយក្នុងវេទិកាកុមារ។ តើត្រូវនឹងសិទ្ធិណាខ្លះ?",
      "Classify: (a) vaccines & clean water, (b) free secondary schooling, and (c) speaking at a youth forum.",
      "Survival • Protection • Development • Participation",
      [
        ["(ក) រស់រានមានជីវិត • (ខ) អភិវឌ្ឍ • (គ) ចូលរួម", "(a) Survival • (b) Development • (c) Participation"],
        ["(ក) ចូលរួម • (ខ) រស់រាន • (គ) ការពារ", "(a) Participation • (b) Survival • (c) Protection"],
        ["ទាំង ៣ ជាសិទ្ធិបោះឆ្នោត", "All three represent voting rights"],
        ["(ក) ការពារ • (ខ) រស់រាន • (គ) អភិវឌ្ឍ", "(a) Protection • (b) Survival • (c) Development"],
      ],
      "វ៉ាក់សាំង-ទឹកស្អាត = រស់រានមានជីវិត (Survival); សាលារៀន = អភិវឌ្ឍ (Development); បញ្ចេញមតិ = ចូលរួម (Participation)។",
      "Health/water ensure Survival; education drives Development; youth voice is Participation.",
      "រស់រាន = សុខភាព/ជីវិត; អភិវឌ្ឍ = អប់រំ; ចូលរួម = មតិ; ការពារ = រួចពីហិង្សា!"
    ),
  ],
  "les-g9-moral-u1-exam": [
    ex(
      "ex-g9-moral-u1-1",
      "ករណីសិក្សាសុវត្ថិភាពចរាចរណ៍ និងនីតិរដ្ឋ",
      "Traffic Safety & Rule of Law Drill",
      "តើកត្តា ៣ ណាដែលសិស្សថ្នាក់ទី ៩ អាចអនុវត្តភ្លាមដើម្បីគោរពច្បាប់ចរាចរណ៍ផ្លូវគោក?",
      "Which three immediate habits fulfill traffic safety law for Grade 9 students?",
      "ពាក់មួកខ្សែគៀប • គោរពភ្លើង/ផ្លាកសញ្ញា • ឆ្លងតាមគំនូសស",
      [
        ["ពាក់មួកសុវត្ថិភាពពាក់ខ្សែគៀបគ្រប់ជើងជិះ មិនជិះទន្ទឹមគ្នា និងឆ្លងតាមគំនូសស", "Buckle helmets on every ride, avoid riding abreast in groups, and cross at zebra stripes"],
        ["ជិះកង់កាន់ដៃម្ខាងកាន់ទូរស័ព្ទម្ខាង", "Cycle one-handed while texting"],
        ["បើកម៉ូតូបំពានភ្លើងក្រហមពេលគ្មាននគរបាល", "Run red lights when police aren't watching"],
        ["ដឹកគ្នា ៤ នាក់លើម៉ូតូ ១ គ្មានមួក", "Carry 4 helmetless riders on one bike"],
      ],
      "សីលធម៌ចរាចរណ៍ល្អគឺគោរពច្បាប់ដោយភ្ញាក់រលឹក ទោះមានឬគ្មានសមត្ថកិច្ចឈរចាំក៏ដោយ។",
      "Conscientious traffic compliance protects lives whether traffic officers are present or not.",
      "នីតិរដ្ឋពិតកើតពីវិន័យផ្ទាល់ខ្លួនរបស់ពលរដ្ឋម្នាក់ៗ!"
    ),
  ],
  "les-g9-moral-05": [
    ex(
      "ex-g9-moral-05-1",
      "វិភាគស្ថានភាពបដិសេធគ្រឿងញៀន",
      "Refusal Skill Case Practice",
      "មិត្តម្នាក់ផ្តល់ថ្នាំគ្រាប់មិនស្គាល់ប្រភពថា «ផឹកទៅរៀនចាំលឿនមិនងងុយដេក»។ តើការឆ្លើយតបណាត្រឹមត្រូវបំផុត?",
      "Someone offers an unknown pill claiming 'it keeps you awake to study faster.' What is the safest response?",
      "Refuse + Leave + Alert Parents/Teachers",
      [
        ["បដិសេធដាច់ខាត មិនទទួលយក ចាកចេញពីទីនោះ និងប្រាប់គ្រូ ឬមាតាបិតា", "Firmly refuse without touching it, leave immediately, and alert a teacher or parent"],
        ["ទទួលទុកហូបពេលប្រឡងឌីប្លូម", "Save it for exam night"],
        ["សាកល្បងពាក់កណ្តាលគ្រាប់សិន", "Test half a pill first"],
        ["ចែកមិត្តភក្តិផ្សេងសាកល្បងមុន", "Give it to another friend to try"],
      ],
      "ថ្នាំក្លែងក្លាយ/គ្រឿងញៀនប្រភេទរំញោចបំផ្លាញប្រព័ន្ធប្រសាទធ្ងន់ធ្ងរ និងបណ្តាលឱ្យញៀនយ៉ាងលឿន។",
      "Unverified stimulant pills risk severe poisoning and addiction; strict refusal protects health.",
      "ប្រើពាក្យ «៣ កុំ» ជាខែលការពារខ្លួនជានិច្ច!"
    ),
  ],
  "les-g9-moral-02": [
    ex(
      "ex-g9-moral-02-1",
      "ផ្គូផ្គងតួនាទីស្ថាប័នរដ្ឋទាំង ៤",
      "Matching Cambodia's Constitutional Organs",
      "ផ្គូផ្គង៖ (១) រដ្ឋសភា, (២) ព្រះមហាក្សត្រ, (៣) រាជរដ្ឋាភិបាល, (៤) តុលាការ ឱ្យត្រូវនឹងមុខងារ៖",
      "Match (1) National Assembly, (2) Monarch, (3) Royal Government, and (4) Courts to their constitutional roles:",
      "ឯកភាពជាតិ • អនុម័តច្បាប់ • អនុវត្តច្បាប់ • ជំនុំជម្រះក្តី",
      [
        ["(១) អនុម័តច្បាប់ • (២) គ្រងរាជ្យជានិមិត្តរូបឯកភាព • (៣) នីតិប្រតិបត្តិដឹកនាំរដ្ឋ • (៤) កាត់ក្តីឯករាជ្យ", "(1) Enacts laws • (2) Unifying head of state • (3) Executes government policy • (4) Independent trials"],
        ["(១) កាត់ក្តី • (២) ដឹកនាំក្រសួង • (៣) អនុម័តច្បាប់ • (៤) ប្រមុខរដ្ឋ", "(1) Tries cases • (2) Runs ministries • (3) Enacts laws • (4) Head of state"],
        ["ទាំង ៤ មានមុខងារកាត់ក្តីដូចគ្នា", "All four share identical trial duties"],
        ["តុលាការជាអ្នកបង្កើតច្បាប់ថ្មី", "Courts enact national statutes"],
      ],
      "រដ្ឋធម្មនុញ្ញ ១៩៩៣ បែងចែកមុខងារស្ថាប័ននីមួយៗយ៉ាងច្បាស់ដើម្បីរក្សាលំនឹងរដ្ឋ។",
      "Constitutional separation clearly assigns legislation, symbolic unity, execution, and independent adjudication.",
      "រដ្ឋសភា = ធ្វើច្បាប់; រដ្ឋាភិបាល = អនុវត្ត; តុលាការ = កាត់ក្តី!"
    ),
  ],
  "les-g9-moral-06": [
    ex(
      "ex-g9-moral-06-1",
      "ចំណាត់ថ្នាក់ដីធ្លីតាមច្បាប់ភូមិបាល",
      "Classifying Land Law Scenarios",
      "ផ្គូផ្គងទីតាំង ៣ នៅភូមិ៖ (ក) ផ្លូវកៅស៊ូភូមិ, (ខ) ស្រែមានប្លង់រឹងរបស់គ្រួសារ, (គ) ដីសម្បទានសង្គមកិច្ចពីរដ្ឋ។",
      "Classify: (a) public village paved road, (b) family farm with hard title, (c) state land allocated for social land concession.",
      "ដីសាធារណៈរដ្ឋ • ដីកម្មសិទ្ធិឯកជន • ដីឯកជនរដ្ឋ",
      [
        ["(ក) ដីសាធារណៈរបស់រដ្ឋ • (ខ) ដីកម្មសិទ្ធិឯកជន • (គ) ដីឯកជនរបស់រដ្ឋ", "(a) State Public Land • (b) Private Land • (c) State Private Land"],
        ["(ក) ដីឯកជន • (ខ) ដីសាធារណៈរដ្ឋ • (គ) ដីវត្ត", "(a) Private • (b) State Public • (c) Pagoda Land"],
        ["ទាំង ៣ ជាដីកម្មសិទ្ធិឯកជន", "All three are private property"],
        ["ទាំង ៣ អាចលក់ដូរសេរីដោយគ្មានច្បាប់", "All three sell freely without title"],
      ],
      "ផ្លូវជាតិ/ភូមិជាដីសាធារណៈរដ្ឋ; ស្រែមានប្លង់រឹងជាកម្មសិទ្ធិឯកជន; ដីសម្រាប់សម្បទានសង្គមកិច្ចមកពីដីឯកជនរបស់រដ្ឋ។",
      "Public roads are State Public Land; titled farms are Private Land; social concessions draw from State Private Land.",
      "សម្គាល់៖ ដីរដ្ឋចែកជា «សាធារណៈរដ្ឋ» (ផ្លូវ-ទន្លេ-សាលា) និង «ឯកជនរដ្ឋ»!"
    ),
  ],
  "les-g9-moral-u2-exam": [
    ex(
      "ex-g9-moral-u2-1",
      "ត្រួតពិនិត្យចំណេះដឹងស្ថាប័ន និងសហគមន៍",
      "Unit 2 Governance & Community Drill",
      "ក្រុមប្រឹក្សាឃុំទទួលបានសំណើពលរដ្ឋសុំសាងសង់លូបង្ហូរទឹកថ្មី និងដោះស្រាយបញ្ហាសន្តិសុខភូមិ។ តើនេះជាផ្នែកនៃអ្វី?",
      "When a Commune Council incorporates villagers' drainage requests into the commune plan, what principle does this illustrate?",
      "វិមជ្ឈការប្រជាធិបតេយ្យ (Decentralization & Civic Participation)",
      [
        ["អភិបាលកិច្ចល្អតាមបែបវិមជ្ឈការ និងការចូលរួមរបស់ពលរដ្ឋមូលដ្ឋាន", "Participatory decentralized local governance"],
        ["ការផ្តាច់អំណាចមិនស្តាប់ពលរដ្ឋ", "Centralized rule ignoring residents"],
        ["ការរំលោភច្បាប់ភូមិបាល", "Land Law infringement"],
        ["តួនាទីតុលាការកំពូល", "Supreme Court trial function"],
      ],
      "ការឆ្លើយតបតម្រូវការជាក់ស្តែងរបស់ភូមិឃុំតាមការពិគ្រោះយោបល់ជាស្នូលនៃការអភិវឌ្ឍមូលដ្ឋាន។",
      "Incorporating resident proposals into elected commune plans exemplifies responsive decentralized governance.",
      "អាណត្តិក្រុមប្រឹក្សាឃុំ-សង្កាត់មានរយៈពេល ៥ ឆ្នាំ!"
    ),
  ],
  "les-g9-moral-07": [
    ex(
      "ex-g9-moral-07-1",
      "វិនិច្ឆ័យស្ថានភាពពលរដ្ឋឌីជីថល និងតម្លាភាព",
      "Digital Ethics & Anti-Corruption Scenario",
      "សិស្សម្នាក់រកឃើញអត្ថបទវិទ្យាសាស្ត្រល្អលើអ៊ីនធឺណិត ដើម្បីដាក់ក្នុងរបាយការណ៍សាលា។ តើការប្រើប្រាស់ណាគោរពកម្មសិទ្ធិបញ្ញា?",
      "A student finds a helpful online science article for a school project. Which practice respects intellectual property?",
      "Paraphrase/Quote + Cite Author/Source",
      [
        ["សង្ខេបតាមការយល់ដឹងផ្ទាល់ខ្លួន និងដាក់ប្រភពអ្នកនិពន្ធ/គេហទំព័រឱ្យបានច្បាស់", "Summarize in your own words and clearly cite the original author and URL"],
        ["Copy–Paste ទាំងស្រុងហើយដាក់ឈ្មោះខ្លួនជាអ្នកនិពន្ធ", "Copy-paste everything and claim sole authorship"],
        ["លុបឈ្មោះអ្នកនិពន្ធដើមចោល", "Delete the original author's name"],
        ["កែប្រែទិន្នន័យវិទ្យាសាស្ត្រដោយគ្មានភស្តុតាង", "Fabricate new test numbers"],
      ],
      "ការដាក់ប្រភពយោង (Citation) បង្ហាញពីភាពស្មោះត្រង់សិក្សា និងគោរពស្នាដៃអ្នកស្រាវជ្រាវ។",
      "Citing sources preserves academic honesty and respects authors' intellectual effort.",
      "សុចរិតភាពសិក្សា = មិនលួចចម្លងប្រឡង និងមិនលួចស្នាដៃអ្នកដទៃ!"
    ),
  ],
  "les-g9-moral-08": [
    ex(
      "ex-g9-moral-08-1",
      "រៀបចំផែនការស្ម័គ្រចិត្តថែរក្សាសាលាបៃតង",
      "Planning a Student Eco-Volunteer Project",
      "ក្រុមយុវជនកាកបាទក្រហមសាលារៀនចង់កាត់បន្ថយការប្រើកែវប្លាស្ទិកក្នុងសាលា។ តើវិធានការណាមាននិរន្តរភាពបំផុត?",
      "A school Youth Red Cross team aims to cut single-use plastic cups. Which solution is most sustainable?",
      "Reuse + Education + Infrastructure",
      [
        ["រៀបចំទឹកស្អាតផឹកសាធារណៈ + យុទ្ធនាការប្រើដបទឹកផ្ទាល់ខ្លួន និងដាក់ធុងញែកប្លាស្ទិកកែច្នៃ", "Install clean water refill stations, promote reusable bottles, and place sorting bins"],
        ["ហាមសិស្សផឹកទឹកនៅសាលារៀន", "Ban drinking water at school"],
        ["ដុតសំរាមប្លាស្ទិកចំហកណ្តាលទីធ្លា", "Burn plastic waste in the open schoolyard"],
        ["ចោលកែវប្លាស្ទិកចូលប្រឡាយក្រោយសាលា", "Dump plastic cups in nearby canals"],
      ],
      "ការដុតប្លាស្ទិកបញ្ចេញផ្សែងពុល; ការប្រើដបឡើងវិញ + កន្លែងចាក់ទឹកស្អាតដោះស្រាយបញ្ហាពីឫសគល់។",
      "Refill stations plus reusable bottles solve waste at its source without toxic open burning.",
      "កុំដុតប្លាស្ទិក! ប្រើ Reuse & Recycle ជំនួសវិញ។"
    ),
  ],
  "les-g9-moral-02-p1": [
    ex(
      "ex-g9-moral-02-p1-1",
      "ដោះស្រាយករណីសិក្សាចម្រុះ ៣ ច្បាប់",
      "Multi-Law Case Study Synthesis",
      "ករណី៖ តំណាងក្រុមហ៊ុនឯកជនចង់ជួលដីបឹងធម្មជាតិសហគមន៍ដើម្បីចាក់ដីលុបបាត់។ តើសហគមន៍ និងរដ្ឋត្រូវការពារតាមច្បាប់អ្វី?",
      "Case: A firm attempts to fill in a public natural community lake. Which laws and civic duties apply?",
      "ច្បាប់ភូមិបាល (ដីសាធារណៈរដ្ឋ) + សីលធម៌បរិស្ថាន + រាយការណ៍អាជ្ញាធរ",
      [
        ["បឹងធម្មជាតិជាដីសាធារណៈរដ្ឋបម្រើប្រយោជន៍រួម ដូច្នេះពលរដ្ឋរាយការណ៍អាជ្ញាធរការពារដោយសន្តិវិធីតាមច្បាប់ភូមិបាល", "Natural lakes are State Public Land; citizens report peacefully to authorities under Land Law to protect shared waters"],
        ["សហគមន៍ដោះស្រាយដោយប្រើកម្លាំងបាយវាយតប", "Residents respond with physical violence"],
        ["បឹងធម្មជាតិអាចលុបយកធ្វើកម្មសិទ្ធិឯកជនតាមចិត្ត", "Anyone may fill public lakes privately"],
        ["រដ្ឋសភាចុះកាត់ក្តីដោយផ្ទាល់", "Parliament personally conducts criminal trials"],
      ],
      "ប្រើច្បាប់ភូមិបាលឆ្នាំ ២០០១ និងការចូលរួមដោយសន្តិវិធីតាមប្រព័ន្ធរដ្ឋបាល-តុលាការដើម្បីការពារសម្បត្តិធម្មជាតិ។",
      "Peaceful legal reporting invokes the 2001 Land Law protections over public lakes and ecosystems.",
      "រួមបញ្ចូលជានិច្ច៖ ច្បាប់ភូមិបាល + បរិស្ថាន + សន្តិវិធី!"
    ),
  ],
  "les-g9-moral-u3-exam": [
    ex(
      "ex-g9-moral-u3-1",
      "វិញ្ញាសាប្រឡងសាកល្បងឌីប្លូមពេញលេញ",
      "Brevet Civics Mastery Question",
      "តើការរួមបញ្ចូលគ្នាណាមួយឆ្លុះបញ្ចាំងពី «ពលរដ្ឋខ្មែរគំរូ» ក្នុងកម្មវិធីសិក្សា MoEYS ថ្នាក់ទី ៩?",
      "Which synthesis best exemplifies an ideal MoEYS Grade 9 Cambodian citizen?",
      "សីលធម៌គ្រួសារ • នីតិរដ្ឋ • ប្រជាធិបតេយ្យ • ពលរដ្ឋសកល",
      [
        ["ប្រកាន់ឥរិយាបថខ្មែរស្លូតបូត គោរពច្បាប់ចរាចរណ៍-ដីធ្លី ប្រើសិទ្ធិប្រជាធិបតេយ្យស្មោះត្រង់ និងការពារបរិស្ថាន-សុចរិតភាពឌីជីថល", "Courteous Khmer values, road/land law compliance, honest democratic participation, and eco-digital responsibility"],
        ["គិតតែប្រយោជន៍ផ្ទាល់ខ្លួនដោយមិនខ្វល់ច្បាប់", "Prioritize self-interest while ignoring law"],
        ["ចម្លងប្រឡង និងបំពុលទន្លេ", "Cheat on exams and pollute rivers"],
        ["រើសអើងអ្នកដទៃ និងផ្សាយព័ត៌មានក្លែងក្លាយ", "Discriminate and share fake news"],
      ],
      "កម្មវិធីសីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩ ផ្សារភ្ជាប់តម្លៃសីលធម៌ប្រពៃណីជាតិ ជាមួយនីតិរដ្ឋទំនើប និងទំនួលខុសត្រូវសង្គម។",
      "Full Brevet mastery joins Khmer cultural respect, rule of law, democratic duties, and modern digital/ecological care.",
      "ចងចាំសសរស្តម្ភទាំង ៤៖ ឥរិយាបថល្អ + គោរពច្បាប់ + ប្រជាធិបតេយ្យ + ចីរភាព!"
    ),
  ],
};

export function getG9MoralityInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G9_MORALITY_EXERCISES[lessonId];
}
