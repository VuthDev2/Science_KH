import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_MORALITY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-moral-01": chk(
    "g12m01-chk",
    "នៅក្នុងសង្គមនីតិរដ្ឋ តើគោលការណ៍សមភាពចំពោះមុខច្បាប់មានអត្ថន័យដូចម្តេច?",
    "Under the rule of law, what does equality before the law signify?",
    [
      ["បុគ្គលគ្រប់រូប និងស្ថាប័នទាំងអស់ត្រូវស្ថិតនៅក្រោមច្បាប់ និងទទួលបានការការពារស្មើគ្នា", "Everyone and all institutions are subject to and equally protected by the law"],
      ["អ្នកមានទ្រព្យសម្បត្តិច្រើនអាចលើកលែងច្បាប់បាន", "Wealthy individuals are exempt from statutory duties"],
      ["ច្បាប់អនុវត្តតែលើប្រជាជនក្រីក្រ", "Laws apply exclusively to vulnerable social classes"],
      ["រដ្ឋាភិបាលមិនចាំបាច់គោរពច្បាប់ឡើយ", "Government agencies operate entirely outside the law"],
    ],
    "នីតិរដ្ឋធានាថាមនុស្សទាំងអស់មានសមភាពចំពោះមុខច្បាប់ ដោយគ្មានការរើសអើងពូជសាសន៍ ពណ៌សម្បុរ ភេទ ឬឋានៈសង្គមឡើយ!",
    "The rule of law ensures universal equality before the legal system regardless of race, gender, or social status."
  ),
  "les-g12-moral-02": chk(
    "g12m02-chk",
    "តើអង្គភាពប្រឆាំងអំពើពុករលួយ (ACU) ប្រើប្រាស់យុទ្ធសាស្ត្រស្នូល ៣ អ្វីខ្លះ?",
    "Which three strategic pillars guide the Anti-Corruption Unit (ACU)?",
    [
      ["អប់រំ បង្ការទប់ស្កាត់ និងអនុវត្តច្បាប់បង្ក្រាប (Education, Prevention, Enforcement)", "Education, Prevention, and Law Enforcement"],
      ["ការដំឡើងពន្ធ ការខ្ចីប្រាក់ និងការបោះពុម្ពលុយ", "Tax increases, foreign loans, and currency printing"],
      ["ការសាងសង់សាលារៀន និងមន្ទីរពេទ្យតែមួយមុខ", "Constructing schools and hospitals alone"],
      ["ការត្រួតពិនិត្យចរាចរណ៍តាមដងផ្លូវ", "Highway traffic enforcement"],
    ],
    "ACU អនុវត្តយុទ្ធសាស្ត្រ ៣ យ៉ាងសកម្ម ៖ អប់រំសាធារណជន បង្ការទប់ស្កាត់តាមស្ថាប័ន និងអនុវត្តច្បាប់បង្ក្រាបបទល្មើស!",
    "The ACU adheres to three cardinal pillars: public education, institutional prevention, and rigorous legal prosecution."
  ),
  "les-g12-moral-03": chk(
    "g12m03-chk",
    "តើនយោបាយ ឈ្នះ-ឈ្នះ របស់កម្ពុជាសម្រេចបាននូវសមិទ្ធផលប្រវត្តិសាស្ត្រអ្វីធំជាងគេនៅចុងឆ្នាំ ១៩៩៨?",
    "What landmark historical achievement did Cambodia's Win-Win Policy consummate in late 1998?",
    [
      ["ការបញ្ចប់សង្គ្រាមស៊ីវិលទាំងស្រុង នាំមកនូវសន្តិភាពពេញលេញ និងការបង្រួបបង្រួមជាតិ", "Ending decades of civil war, achieving comprehensive peace and national reunification"],
      ["ការចាប់ផ្តើមជម្លោះប្រដាប់អាវុធថ្មី", "Commencing a fresh round of factional armed disputes"],
      ["ការកាត់បន្ថយផ្ទៃដីកម្ពុជា", "Reducing Cambodian sovereign territorial boundaries"],
      ["ការបិទទ្វារសេដ្ឋកិច្ចមិនទាក់ទងបរទេស", "Closing international trade and economic borders"],
    ],
    "នយោបាយឈ្នះ-ឈ្នះ បានបញ្ចប់សង្គ្រាមស៊ីវិលដែលអូសបន្លាយជាច្រើនទសវត្សរ៍ នាំមកនូវសន្តិភាព និងការឯកភាពទឹកដីទាំងស្រុង!",
    "The Win-Win Policy permanently ended prolonged civil war, securing total national peace and territorial integrity."
  ),
  "les-g12-moral-04": chk(
    "g12m04-chk",
    "តើសេចក្តីប្រកាសជាសកលស្តីពីសិទ្ធិមនុស្ស (UDHR) ត្រូវបានអនុម័តនៅថ្ងៃខែឆ្នាំណា?",
    "On what exact date was the Universal Declaration of Human Rights (UDHR) proclaimed by the UN?",
    [
      ["ថ្ងៃទី ១០ ខែធ្នូ ឆ្នាំ ១៩៤៨ (December 10, 1948)", "December 10, 1948"],
      ["ថ្ងៃទី ២៣ ខែតុលា ឆ្នាំ ១៩៩១", "October 23, 1991"],
      ["ថ្ងៃទី ៧ ខែមករា ឆ្នាំ ១៩៧៩", "January 7, 1979"],
      ["ថ្ងៃទី ៩ ខែវិច្ឆិកា ឆ្នាំ ១៩៥៣", "November 9, 1953"],
    ],
    "មហាសន្និបាតអង្គការសហប្រជាជាតិបានអនុម័ត UDHR នៅថ្ងៃទី ១០ ខែធ្នូ ឆ្នាំ ១៩៤៨ ដែលត្រូវបានកំណត់ជាទិវាសិទ្ធិមនុស្សអន្តរជាតិ!",
    "The UN General Assembly proclaimed the UDHR on December 10, 1948, celebrated annually as International Human Rights Day."
  ),
};

const RAW_G12_MORAL_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-moral-01": [
    ex(
      "g12mor-ex-01",
      "ការវិភាគគោលការណ៍បែងចែកអំណាចរដ្ឋ (Constitutional Separation of Powers)",
      "Constitutional Separation of Powers Case Analysis",
      "នៅក្នុងរដ្ឋធម្មនុញ្ញនៃព្រះរាជាណាចក្រកម្ពុជា តើស្ថាប័នណាខ្លះតំណាងឱ្យអំណាចនីតិប្បញ្ញត្តិ អំណាចនីតិប្រតិបត្តិ និងអំណាចតុលាការរៀងគ្នា?",
      "In the Constitution of Cambodia, which constitutional bodies respectively exercise Legislative, Executive, and Judicial powers?",
      "នីតិប្បញ្ញត្តិ: រដ្ឋសភា/ព្រឹទ្ធសភា | នីតិប្រតិបត្តិ: រាជរដ្ឋាភិបាល | តុលាការ: តុលាការគ្រប់ជាន់ថ្នាក់",
      [
        ["នីតិប្បញ្ញត្តិ: រដ្ឋសភា/ព្រឹទ្ធសភា | នីតិប្រតិបត្តិ: រាជរដ្ឋាភិបាល | តុលាការ: តុលាការគ្រប់ជាន់ថ្នាក់", "Legislative: National Assembly/Senate | Executive: Royal Government | Judiciary: Courts of Law"],
        ["នីតិប្បញ្ញត្តិ: ក្រសួងយុត្តិធម៌ | នីតិប្រតិបត្តិ: សាលារាជធានី | តុលាការ: នគរបាល", "Legislative: Justice Ministry | Executive: Municipal Hall | Judiciary: Police Force"],
        ["នីតិប្បញ្ញត្តិ: តុលាការកំពូល | នីតិប្រតិបត្តិ: រដ្ឋសភា | តុលាការ: រដ្ឋាភិបាល", "Legislative: Supreme Court | Executive: Assembly | Judiciary: Cabinet"],
        ["នីតិប្បញ្ញត្តិ: រាជរដ្ឋាភិបាល | នីតិប្រតិបត្តិ: តុលាការ | តុលាការ: ព្រឹទ្ធសភា", "Legislative: Cabinet | Executive: Courts | Judiciary: Senate"],
      ],
      "ជំហានទី ១ ៖ អំណាចនីតិប្បញ្ញត្តិ (Legislative) ៖ ទទួលខុសត្រូវលើការតាក់តែង និងអនុម័តច្បាប់ គឺរដ្ឋសភា និងព្រឹទ្ធសភា។\nជំហានទី ២ ៖ អំណាចនីតិប្រតិបត្តិ (Executive) ៖ ទទួលខុសត្រូវលើការអនុវត្តច្បាប់ និងគ្រប់គ្រងរដ្ឋ គឺរាជរដ្ឋាភិបាល។\nជំហានទី ៣ ៖ អំណាចតុលាការ (Judiciary) ៖ ជាស្ថាប័នឯករាជ្យកាត់សេចក្តី និងរក្សាយុត្តិធម៌ គឺសាលាជម្រះក្តីគ្រប់ជាន់ថ្នាក់។\nជំហានទី ៤ ៖ គោលការណ៍នេះបង្កើតឡើងដើម្បីរក្សាតុល្យភាព និងការត្រួតពិនិត្យអំណាច (Checks and Balances)!",
      "Step 1: Legislative power drafts and adopts statutory laws (National Assembly & Senate).\nStep 2: Executive power administers state affairs and implements laws (Royal Government).\nStep 3: Judicial power adjudicates independently (Courts of Law).\nStep 4: This constitutional separation maintains institutional checks and balances.",
      "អំណាច ៣ ៖ នីតិប្បញ្ញត្តិ (សភា) + នីតិប្រតិបត្តិ (រដ្ឋាភិបាល) + តុលាការ (សាលាជម្រះក្តី)!"
    ),
  ],
  "les-g12-moral-02": [
    ex(
      "g12mor-ex-02",
      "ការវិភាគករណីសិក្សាទំនាស់ផលប្រយោជន៍ និងក្រមសីលធម៌វិជ្ជាជីវៈ",
      "Conflict of Interest and Professional Ethics Case Analysis",
      "មន្ត្រីលទ្ធកម្មរដ្ឋម្នាក់បានជ្រើសរើសក្រុមហ៊ុនសាងសង់របស់បងប្អូនបង្កើតឱ្យឈ្នះការដេញថ្លៃគម្រោងរដ្ឋដោយគ្មានការប្រកួតប្រជែងតម្លាភាព។ តើសកម្មភាពនេះរំលោភលើគោលការណ៍សីលធម៌ និងច្បាប់អ្វី?",
      "A public procurement official awards a non-competitive state infrastructure contract to their sibling's private firm without transparent bidding. Which ethical and legal principle is violated?",
      "ទំនាស់ផលប្រយោជន៍ (Conflict of Interest) និងអំពើពុករលួយបែបបក្ខពួកនិយម (Nepotism)",
      [
        ["ទំនាស់ផលប្រយោជន៍ (Conflict of Interest) និងអំពើពុករលួយបែបបក្ខពួកនិយម (Nepotism)", "Conflict of Interest and Nepotistic Corruption"],
        ["ការអនុវត្តត្រឹមត្រូវតាមស្មារតីសាមគ្គីគ្រួសារ", "Legitimate exercise of familial loyalty"],
        ["ការលើកកម្ពស់សហគ្រាសក្នុងស្រុកដោយស្របច្បាប់", "Lawful promotion of local enterprise"],
        ["ការអនុវត្តអភិបាលកិច្ចល្អ", "Standard exemplary good governance"],
      ],
      "ជំហានទី ១ ៖ ការផ្តល់ផលប្រយោជន៍ដល់សាច់ញាតិ ឬខ្លួនឯងតាមរយៈអំណាចរដ្ឋ គឺជា 'ទំនាស់ផលប្រយោជន៍' (Conflict of Interest)។\nជំហានទី ២ ៖ ការមិនបើកចំហឱ្យមានការប្រកួតប្រជែងស្មើភាព និងតម្លាភាព រំលោភលើច្បាប់លទ្ធកម្មសាធារណៈ។\nជំហានទី ៣ ៖ នេះជាទម្រង់នៃអំពើពុករលួយបែប 'បក្ខពួកនិយម' (Nepotism) ដែលបំផ្លាញថវិការដ្ឋ និងទំនុកចិត្តសាធារណៈ!",
      "Step 1: Channeling state contracts to relatives via public authority constitutes a severe Conflict of Interest.\nStep 2: Circumventing transparent competitive bidding breaches public procurement law.\nStep 3: This manifests nepotistic corruption, compromising fiscal integrity and public trust.",
      "ទំនាស់ផលប្រយោជន៍ ៖ ត្រូវដកខ្លួនចេញពីការសម្រេចចិត្តដែលមានផលប្រយោជន៍ផ្ទាល់ខ្លួន ឬគ្រួសារ!"
    ),
  ],
  "les-g12-moral-03": [
    ex(
      "g12mor-ex-03",
      "ការដោះស្រាយវិវាទដោយការសម្រុះសម្រួល (Mediation Drill)",
      "Mediation & Nonviolent Dispute Resolution Analysis",
      "អ្នកជិតខាងពីរគ្រួសារមានជម្លោះព្រំដីរបង។ តើជំហានសម្រុះសម្រួលដោយសន្តិវិធី (Mediation) ណាដែលត្រឹមត្រូវបំផុតតាមផ្លូវច្បាប់ និងសីលធម៌?",
      "Two neighboring families dispute property boundary fencing. Which nonviolent mediation procedure is most ethically and legally appropriate?",
      "អញ្ជើញអាជ្ញាធរមូលដ្ឋាន ឬអ្នកសម្រុះសម្រួលអព្យាក្រឹតមកពិនិត្យប្លង់ដីផ្លូវការ និងចរចាដោយការយោគយល់គ្នា",
      [
        ["អញ្ជើញអាជ្ញាធរមូលដ្ឋាន ឬអ្នកសម្រុះសម្រួលអព្យាក្រឹតមកពិនិត្យប្លង់ដីផ្លូវការ និងចរចាដោយការយោគយល់គ្នា", "Inviting local authorities or neutral mediators to examine cadastral titles and negotiate peacefully"],
        ["វាយកម្ទេចរបងចោលនៅពេលយប់ដោយសម្ងាត់", "Demolishing the disputed fence under cover of darkness"],
        ["ជួលមនុស្សមកគំរាមកំហែងភាគីម្ខាងទៀត", "Hiring thugs to intimidate the opposing household"],
        ["កាប់ដើមឈើទាំងអស់ក្នុងដីជម្លោះ", "Felling all boundary trees in anger"],
      ],
      "ជំហានទី ១ ៖ រក្សាភាពស្ងប់ស្ងាត់ និងជៀសវាងការប៉ះទង្គិចពាក្យសម្តី ឬកម្លាំងបាយ។\nជំហានទី ២ ៖ ប្រើប្រាស់យន្តការដោះស្រាយវិវាទក្រៅប្រព័ន្ធតុលាការ ដោយអញ្ជើញអាជ្ញាធរមូលដ្ឋាន (មេភូមិ/មេឃុំ) ធ្វើជាអ្នកសម្រុះសម្រួល។\nជំហានទី ៣ ៖ ផ្ទៀងផ្ទាត់ឯកសារកម្មសិទ្ធិដីធ្លីផ្លូវការប្រកបដោយតម្លាភាព។\nជំហានទី ៤ ៖ ឈានដល់ដំណោះស្រាយឈ្នះ-ឈ្នះ (Win-Win) ដែលរក្សាបាននូវភាតរភាពអ្នកជិតខាង!",
      "Step 1: Maintain composure and eschew verbal harassment or physical violence.\nStep 2: Engage alternative dispute resolution via local communal authorities (village/commune chief) as neutral mediators.\nStep 3: Verify authentic cadastral title deeds transparently.\nStep 4: Establish a collaborative win-win consensus safeguarding neighborly relations.",
      "ការសម្រុះសម្រួល ៖ ពឹងផ្អែកលើអ្នកអព្យាក្រឹត + ឯកសារច្បាប់ច្បាស់លាស់ + ស្មារតីយោគយល់!"
    ),
  ],
  "les-g12-moral-04": [
    ex(
      "g12mor-ex-04",
      "ការវិភាគកិច្ចការពារសិទ្ធិកុមារ និងការលុបបំបាត់ពលកម្មកុមារ",
      "Child Rights Protection and Labor Elimination Drill",
      "កុមារាអាយុ ១២ ឆ្នាំម្នាក់ត្រូវបានបង្ខំឱ្យបោះបង់ការសិក្សាដើម្បីធ្វើការងារធ្ងន់ធ្ងរនៅឡឥដ្ឋ។ យោងតាមអនុសញ្ញា UNCRC តើសិទ្ធិជាមូលដ្ឋានណាខ្លះរបស់កុមារត្រូវបានរំលោភបំពានធ្ងន់ធ្ងរ?",
      "A 12-year-old child is forced to drop out of school to perform hazardous labor at a brick kiln. Under the UNCRC, which fundamental child rights are violated?",
      "សិទ្ធិទទួលបានការអភិវឌ្ឍ (ការអប់រំ) និងសិទ្ធិទទួលបានការការពារ (ពីពលកម្មគ្រោះថ្នាក់)",
      [
        ["សិទ្ធិទទួលបានការអភិវឌ្ឍ (ការអប់រំ) និងសិទ្ធិទទួលបានការការពារ (ពីពលកម្មគ្រោះថ្នាក់)", "Right to development (education) and right to protection (from hazardous labor)"],
        ["គ្មានការរំលោភបំពានទេ ព្រោះជាការជួយរកប្រាក់ចំណូលគ្រួសារ", "No violation since it supplements household income"],
        ["រំលោភតែសិទ្ធិបោះឆ្នោតប៉ុណ្ណោះ", "Violates solely electoral franchise rights"],
        ["រំលោភតែសិទ្ធិធ្វើដំណើរទៅក្រៅប្រទេស", "Violates solely international travel freedoms"],
      ],
      "ជំហានទី ១ ៖ កុមារមានសិទ្ធិទទួលបានការអប់រំមូលដ្ឋានដោយឥតគិតថ្លៃ និងពេញលេញ (Right to Development)។\nជំហានទី ២ ៖ កុមារត្រូវតែទទួលបានការការពារពីការកេងប្រវ័ញ្ចសេដ្ឋកិច្ច និងការងារគ្រោះថ្នាក់ដល់សុខភាព និងការលូតលាស់ (Right to Protection)។\nជំហានទី ៣ ៖ អនុសញ្ញា UNCRC និងច្បាប់ការងារហាមឃាត់ដាច់ខាតនូវទម្រង់ធ្ងន់ធ្ងរបំផុតនៃពលកម្មកុមារ!",
      "Step 1: Every child possesses the inalienable right to uninterrupted foundational education (Right to Development).\nStep 2: Children are protected from economic exploitation and physically hazardous labor (Right to Protection).\nStep 3: The UNCRC and national labor codes strictly prohibit hazardous child labor.",
      "កិច្ចការពារកុមារ ៖ កុមារត្រូវតែទទួលបានការសិក្សា និងការការពារពីពលកម្មគ្រោះថ្នាក់!"
    ),
  ],
};

export const GRADE_12_MORALITY_PRACTICE_EXERCISES: Record<string, PracticeExercise[]> = RAW_G12_MORAL_EXERCISES;

export function getG12MoralityInlinePractice(lessonId: string): PracticeExercise[] | null {
  return GRADE_12_MORALITY_PRACTICE_EXERCISES[lessonId] || null;
}
