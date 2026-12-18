// ==============================================================================
// ScienceKH — Official Cambodian MoEYS Languages, Social Sciences & Tech Bank
// Complete curriculum coverage across Khmer Literature, English, History,
// Geography, ICT & Computing, and Moral & Civics (Grades 7–12)
// Aligned with the National Ministry of Education, Youth and Sport Standards
// ==============================================================================

import { CuratedLesson, SUBJECT_METADATA } from "./types";

export const HUMANITIES_LESSONS: CuratedLesson[] = [
  // ============================================================================
  // GRADE 7 — HUMANITIES, LANGUAGES & TECH
  // ============================================================================
  {
    id: "les-g7-khmer-01",
    grade: 7,
    sort_order: 101,
    title_km: "កាព្យឃ្លោងខ្មែរ (បទកាកគតិ និងបទពាក្យ ៧)",
    title_en: "Khmer Poetic Meters (Kak-Kati & 7-Syllable Meter)",
    summary_km: "ក្បួនរាប់ព្យាង្គ ចង្វាក់កាត់ និងចំណាប់ចួនក្នុង-ក្រៅនៃបទកាកគតិ និងបទពាក្យ ៧",
    summary_en: "Syllable cadence, caesura, and internal/external rhyme schemes in Kak-Kati and 7-Syllable poetry",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-01" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- កំណត់ចំនួនឃ្លា ចំនួនព្យាង្គ និង **ចំណាប់ចួន** នៃ **បទកាកគតិ** និង **បទពាក្យ ៧**។
- វិភាគជើងចួនសមមូល (ដូច សំឡេង **អ៊** vs **អ** កម្រិតជិតគ្នា) និងរបៀបសូត្រកាព្យឱ្យត្រូវចង្វាក់។

## ២. បទកាកគតិ (៧ ឃ្លា × ៤ ព្យាង្គ = ២៨ ព្យាង្គ/ល្បះ)
- **ឃ្លាទី ១** ព្យាង្គទី ៤ ចួន **ឃ្លាទី ២** ព្យាង្គទី ៤
- **ឃ្លាទី ២** ព្យាង្គទី ៤ ចួន **ឃ្លាទី ៣** ព្យាង្គទី ២
- **ឃ្លាទី ៣** ព្យាង្គទី ៤ ចួន **ឃ្លាទី ៤** ព្យាង្គទី ៤ (និង **ឃ្លាទី ៥** ព្យាង្គទី ២)
- **ឃ្លាទី ៥** ព្យាង្គទី ៤ ចួន **ឃ្លាទី ៦** ព្យាង្គទី ៤ និង **ឃ្លាទី ៧** ព្យាង្គទី ២
- **ចួនឆ្លងល្បះ៖** **ឃ្លាទី ៧** ព្យាង្គទី ៤ ចួននឹង **ឃ្លាទី ២** ព្យាង្គទី ៤ នៃល្បះបន្ទាប់!

## ៣. បទពាក្យ ៧ (៤ ឃ្លា × ៧ ព្យាង្គ = ២៨ ព្យាង្គ/ល្បះ, ចង្វាក់ ៤/៣ ឬ ២/២/៣)
- **ឃ្លាទី ១** ព្យាង្គទី ៧ ចួន **ឃ្លាទី ២** ព្យាង្គទី ៤ (ជួនកាលព្យាង្គទី ២ ឬ ៤)
- **ឃ្លាទី ២** ព្យាង្គទី ៧ ចួន **ឃ្លាទី ៣** ព្យាង្គទី ៧ និង **ឃ្លាទី ៤** ព្យាង្គទី ៤ (ឬ ២)
- **ចួនឆ្លងល្បះ៖** **ឃ្លាទី ៤** ព្យាង្គទី ៧ ចួននឹង **ឃ្លាទី ២** ព្យាង្គទី ៧ នៃល្បះបន្ទាប់។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** កំណាព្យមួយល្បះមាន ៧ ឃ្លា ឃ្លានីមួយៗមាន ៤ ព្យាង្គ។ តើជាបទអ្វី? **បទកាកគតិ** (ប្រើញឹកញាប់ក្នុងច្បាប់ទូន្មានដូច «ច្បាប់កេរកាលថ្មី»)។
2. **(មធ្យម):** «ប្រទេសកម្ពុជា / រុងរឿងប្រពៃ / ...» រកពាក្យចួននឹង «ប្រពៃ» សម្រាប់ព្យាង្គទី ៤ នៃឃ្លាទី ២ (បទកាកគតិ)៖ **ថ្លៃ** ឬ **ជ័យ** (សូរ «-ៃ»)។
3. **(កម្រិតខ្ពស់):** ក្នុងបទពាក្យ ៧៖ «រៀនសូត្រប្រឹងប្រែង / កុំលែងសិក្សា» ឃ្លាទី ១ ចប់ដោយ «ប្រែង» (ព្យាង្គទី ៤? ទេ! ព្យាង្គ ៤ = រៀន-សូត្រ-ប្រឹង-ប្រែង គឺ ៤ ព្យាង្គ ត្រូវបន្ថែម ៣ ព្យាង្គទៀត ឧ. *«រៀនសូត្រប្រឹងប្រែង ស្វែងរក**វិជ្ជា**»* $\\rightarrow$ ឃ្លាទី ២ ព្យាង្គទី ៤ ត្រូវចួននឹង «ជា» ឧ. «កុំបីរួញ**រា** ក្នុងការសិក្សា»)!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំចំនួនឃ្លា និងព្យាង្គបទកាកគតិ (៧×៤) ជាមួយបទពាក្យ ៧ (៤×៧) — ទោះផលគុណស្មើ ២៨ ព្យាង្គដូចគ្នា!
- ភ្លេចបំបែក **ចំណាប់ចួនឆ្លងល្បះ** រវាងល្បះទី ១ និងល្បះទី ២។`,
    body_en: `## 1. Kak-Kati Poetic Form
7 phrases of 4 syllables each (28 total), with cascading rhyme links into phrase 2 of the next stanza.

## 2. 7-Syllable Meter
4 lines of 7 syllables each (4/3 or 2/2/3 cadence) with structured cross-stanza rhymes.`,
  },
  {
    id: "les-g7-khmer-02",
    grade: 7,
    sort_order: 102,
    title_km: "ថ្នាក់ពាក្យ នាម កិរិយា គុណនាម និងសព្វនាម",
    title_en: "Parts of Speech: Nouns, Verbs, Adjectives & Pronouns",
    summary_km: "ការបែងចែកថ្នាក់ពាក្យសំខាន់ៗ នាមរូបី-អរូបី កិរិយា ទីតាំងគុណនាម និងសព្វនាមក្នុងល្បះខ្មែរ",
    summary_en: "Classifying Khmer nouns (concrete/abstract), verbs, post-nominal adjectives, and personal/demonstrative pronouns",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-02" },
    body_km: `## ១. គោលបំណងសិក្សា
- ញែកថ្នាក់ពាក្យ **នាម, សព្វនាម, កិរិយាស័ព្ទ, គុណនាម, គុណកិរិយា** និង **ឈ្នាប់** ក្នុងប្រយោគខ្មែរ។
- ប្រៀបធៀប **លំដាប់ពាក្យខ្មែរ** (នាម + គុណនាម) ទល់នឹងភាសាអង់គ្លេស (Adjective + Noun)។

## ២. ថ្នាក់ពាក្យស្នូលក្នុងវេយ្យាករណ៍ខ្មែរ
1. **នាម (Nouns)៖** ឈ្មោះមនុស្ស សត្វ វត្ថុ ទីកន្លែង (**នាមរូបី**៖ សិស្ស ភ្នំពេញ) និងគំនិត-អារម្មណ៍ (**នាមអរូបី**៖ សុភមង្គល ក្តីសង្ឃឹម ការអប់រំ)។
2. **សព្វនាម (Pronouns)៖** ប្រើជំនួសនាមដើម្បីកុំឱ្យច្រំដែលពាក្យ — ខ្ញុំ, យើង, លោក, គាត់, វា, នេះ, នោះ។
3. **កិរិយាស័ព្ទ (Verbs)៖** បង្ហាញសកម្មភាព ឬសភាព — សិក្សា, រត់, សរសេរ, ឈឺ, ក្លាយជា។
4. **គុណនាម (Adjectives)៖** បញ្ជាក់លក្ខណៈឱ្យ **នាម** និង **តែងនៅខាងក្រោយនាម** (ឧ. «សិស្ស **ឆ្លាត**», «ផ្កា **ក្រហម**»)។
5. **គុណកិរិយា (Adverbs)៖** បញ្ជាក់លក្ខណៈឱ្យ **កិរិយា** ឬគុណនាម — យ៉ាងលឿន, ណាស់, ពេក, យ៉ាងស្ងៀមស្ងាត់។

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ក្នុងល្បះ «សុខាអានសៀវភៅថ្មី» តើពាក្យ «អាន» និង «ថ្មី» ជាថ្នាក់ពាក្យអ្វី? **អាន = កិរិយា; ថ្មី = គុណនាម** (បញ្ជាក់ឱ្យនាម «សៀវភៅ»)។
2. **(មធ្យម):** ពាក្យ «ភាពស្មោះត្រង់» និង «ការសិក្សា» ជានាមប្រភេទណា? **នាមអរូបី (Abstract Nouns)** ព្រោះបង្កើតពីពាក្យ «ភាព + គុណនាម» និង «ការ + កិរិយា»។
3. **(កម្រិតខ្ពស់):** ពិនិត្យពាក្យ «**លឿន**» ក្នុងល្បះទាំង ២៖ (ក) «រថយន្ត**លឿន**» និង (ខ) «គាត់រត់**លឿន**»។ ញែកថ្នាក់ពាក្យឱ្យត្រូវ៖ **(ក) គុណនាម** (បញ្ជាក់នាម រថយន្ត) និង **(ខ) គុណកិរិយា** (បញ្ជាក់កិរិយា រត់)!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ច្រឡំ **គុណនាម** និង **គុណកិរិយា** — ត្រូវមើលថាពាក្យនោះបញ្ជាក់លក្ខណៈឱ្យ **នាម** ឬ **កិរិយា**!`,
    body_en: `## Khmer Parts of Speech
Distinguishes concrete vs abstract nouns, pronouns, verbs, post-nominal adjectives, and adverbs depending on syntactic modification role.`,
  },
  {
    id: "les-g7-hist-01",
    grade: 7,
    sort_order: 103,
    title_km: "បុរេប្រវត្តិសាស្ត្រកម្ពុជា (ល្អាងស្ពាន សំរោងសែន និងភូមិមូល)",
    title_en: "Cambodian Prehistory: Laang Spean, Samrong Sen & Circular Earthworks",
    summary_km: "ភស្តុតាងបុរាណវិទ្យាអំពីមនុស្សសម័យថ្មបំបែក ថ្មរំលីង យុគសំរឹទ្ធ និងភូមិមូលដីក្រហមនៅកម្ពុជា",
    summary_en: "Archaeological evidence across Paleolithic, Neolithic, Bronze, and Iron Ages in Cambodia",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-01" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បែងចែកភស្តុតាងមនុស្សសម័យ **បុរេប្រវត្តិ** នៅកម្ពុជា ពីយុគថ្មបំបែក រហូតដល់យុគលោហៈ។
- វិភាគលក្ខណៈសម្គាល់របស់ស្ថានីយ **ល្អាងស្ពាន**, **សំរោងសែន-អន្លង់ផ្តៅ** និង **ភូមិមូល (Mimotian)**។

## ២. ស្ថានីយសំខាន់ៗនៅកម្ពុជា
1. **ល្អាងស្ពាន (ភ្នំទាកទ្រាំង ខេត្តបាត់ដំបង)៖**
   - រកឃើញដានមនុស្សរស់នៅតាំងពីប្រមាណ **៧០០០–៦០០០ មុន គ.ស.** (វប្បធម៌ហ័រពិញៀន / Hoabinhian)។
   - ភស្តុតាង៖ ឧបករណ៍ **ថ្មបំបែក (Paleolithic/Mesolithic)** ឆ្អឹងសត្វព្រៃ សំបកខ្យង និងបំណែកកុលាលភាជន៍ស្រទាប់លើ។
2. **សំរោងសែន និងអន្លង់ផ្តៅ (ខេត្តកំពង់ឆ្នាំង)៖**
   - ស្ថានីយសម័យ **ថ្មរំលីង (Neolithic)** និង **យុគសំរឹទ្ធ (Bronze Age)** ប្រហែល ១៥០០–៥០០ មុន គ.ស.។
   - ភស្តុតាង៖ ពូថៅថ្មរំលីង ផ្លែសន្ទូចឆ្អឹង ក្អមឆ្នាំងដីមានក្បាច់រមូរ កងដៃសំរឹទ្ធ និងកូនជួងលោហៈ។
3. **ភូមិមូលដីក្រហម (ត្បូងឃ្មុំ-មេមត់) និងភូមិស្នាយ (បន្ទាយមានជ័យ)៖**
   - ភូមិមានរង្វង់ទំនប់ដីការពារការពារសត្រូវ និងសត្វសាហាវ រួមទាំងឧបករណ៍ **ដែក** និង **អង្កាំកែវ**។

## ៣. ការផ្លាស់ប្តូររបៀបរស់នៅ (Lifestyle Shift)
- ពី **ការបរបាញ់ និងបេះផ្លែឈើ** (រស់នៅតាមល្អាងភ្នំ) $\\rightarrow$ **ការធ្វើកសិកម្ម ចិញ្ចឹមសត្វ និងសង់ផ្ទះលើទឹក/ជើងសសរ** (ក្បែរទន្លេ និងបឹងទន្លេសាប)។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ស្ថានីយបុរេប្រវត្តិចាស់ជាងគេនៅកម្ពុជា ដែលរកឃើញឧបករណ៍ថ្មបំបែកក្នុងល្អាងភ្នំខេត្តបាត់ដំបងគឺ **ស្ថានីយល្អាងស្ពាន**។
2. **(មធ្យម):** ហេតុអ្វីអ្នកសំរោងសែនរកឃើញផ្លែសន្ទូច និងពូថៅថ្មរំលីង? ព្រោះពួកគេរស់នៅតាមដងស្ទឹងជីនិត-ទន្លេសាប ប្រកបរបរ **នេសាទ ធ្វើស្រែ និងសង់ទូក**។
3. **(កម្រិតខ្ពស់):** ការរកឃើញឧបករណ៍ **សំរឹទ្ធ** (លោហធាតុចម្រុះទង់ដែង + សំណប៉ាហាំង) នៅសំរោងសែន និង **ដែក** នៅភូមិស្នាយ បង្ហាញថាជនជាតិដើមខ្មែរមានបច្ចេកទេស **លោហកម្មផ្ទាល់ខ្លួន និងបណ្តាញដោះដូរទំនិញ** មុនឥទ្ធិពលឥណ្ឌាមកដល់!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំ **ល្អាងស្ពាន** (បាត់ដំបង — យុគថ្មបំបែកចាស់បំផុត) ជាមួយ **សំរោងសែន** (កំពង់ឆ្នាំង — យុគថ្មរំលីង និងសំរឹទ្ធ)។
- គិតថាមនុស្សសម័យបុរេប្រវត្តិកម្ពុជាចាំបាច់មានឯកសារសរសេរ៖ សម័យបុរេប្រវត្តិគឺសម័យ **មុនមានអក្សរសរសេរ**!`,
    body_en: `## 1. Learning Objectives
- Classify Cambodian prehistoric archaeological evidence from Paleolithic through Metal Ages.
- Differentiate **Laang Spean** (Battambang), **Samrong Sen** (Kampong Chhnang), and **Mimotian Circular Earthworks**.

## 2. Core Prehistoric Sites
- **Laang Spean (~7,000 BCE):** Hoabinhian flaked stone tools and cave habitation.
- **Samrong Sen (~1,500 BCE):** Polished stone adzes, incised pottery, bone fishhooks, and early bronze ornaments.
- **Circular Earthworks & Phum Snay:** Iron tools, defensive earth rings, and pre-state social organization.`,
  },
  {
    id: "les-g7-hist-02",
    grade: 7,
    sort_order: 104,
    title_km: "នគរភ្នំ (ហ្វូណន)៖ ការកកើតរដ្ឋដំបូង និងការទទួលឥទ្ធិពលឥណ្ឌា",
    title_en: "Funan Kingdom: State Formation & Early Governance",
    summary_km: "ការកកើតរដ្ឋដំបូងនៅអាស៊ីអាគ្នេយ៍ ព្រះថោងនាងនាគ រដ្ឋធានីវ្យាធបុរៈ និងឥទ្ធិពលវប្បធម៌ឥណ្ឌា",
    summary_en: "Origin myth (Preah Thong & Neang Neak), Vyadhapura capital, and state administration of Funan (1st–6th c. CE)",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-02" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ពន្យល់ពីការកកើតអាណាចក្រ **នគរភ្នំ (ហ្វូណន — ប្រហែលសតវត្សទី ១ ដល់ទី ៦ នៃ គ.ស.)** តាមឯកសារចិន និងរឿងនិទាន **ព្រះថោង-នាងនាគ**។
- វិភាគរចនាសម្ព័ន្ធរដ្ឋបាល សាសនា និងកត្តាភូមិសាស្ត្រនយោបាយនៃរដ្ឋដំបូងនេះ។

## ២. ការកកើតរដ្ឋនគរភ្នំ
- ពាក្យ «**ហ្វូណន**» ជាសូរសំឡេងចិនបុរាណសំដៅលើពាក្យខ្មែរបុរាណ **«វ្នំ»** (ភ្នំ) ក្នុងគោរមងារព្រះមហាក្សត្រ «កុរុងវ្នំ» (ស្តេចភ្នំ / Sailaraja)។
- **កំណត់ត្រាទូតចិន (កាំងថាយ និងជូយីន — ពាក់កណ្តាលសតវត្សទី ៣):** រៀបរាប់ពីការរៀបអភិសេករវាងព្រះនាង **លីវយី (នាងនាគ)** ជាម្ចាស់ស្រុក និងព្រាហ្មណ៍ **ហ៊ុនទៀន / កៅណ្ឌិន្យ (ព្រះថោង)**។
- **រាជធានីសំខាន់៖** **វ្យាធបុរៈ** (បុរីអ្នកប្រមាញ់ នៅតំបន់ **បាភ្នំ ខេត្តព្រៃវែង**)។

## ៣. នយោបាយ សាសនា និងវប្បធម៌
- **ព្រះមហាក្សត្រល្បីល្បាញ៖** ព្រះបាទ **ហ្វាន់ចេម៉ាន់** (ពង្រីកអំណាចសមុទ្រ) ព្រះបាទ **កៅណ្ឌិន្យជ័យវរ្ម័ន** (បញ្ជូនរាជទូតទៅចិន) និងព្រះបាទ **រុទ្រវរ្ម័ន**។
- **ឥទ្ធិពលឥណ្ឌា (Indianization)៖** ការទទួលយកអក្សរសំស្ក្រឹត គម្ពីរធម៌សាស្ត្រ ព្រហ្មញ្ញសាសនា (ព្រះសិវៈ-នារាយណ៍) និងព្រះពុទ្ធសាសនា ប៉ុន្តែផ្សំជាមួយជំនឿជីវចលខ្មែរដើម (នាគ-អ្នកតា)។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** រដ្ឋធានីល្បីល្បាញរបស់នគរភ្នំស្ថិតនៅតំបន់បាភ្នំមានឈ្មោះថា **វ្យាធបុរៈ (Vyadhapura)**។
2. **(មធ្យម):** ហេតុអ្វីជនជាតិចិនហៅនគរនេះថា «ហ្វូណន»? ព្រោះសំឡេងចិនបុរាណកត់ត្រាពាក្យខ្មែរបុរាណ **វ្នំ (ភ្នំ)** ដែលស្តេចខ្មែរយកងារជា *ស្តេចភ្នំ*។
3. **(កម្រិតខ្ពស់):** តើការទទួលឥទ្ធិពលឥណ្ឌានៅនគរភ្នំធ្វើឡើងដោយសង្គ្រាមឈ្លានពាន ឬតាមផ្លូវពាណិជ្ជកម្ម? **តាមផ្លូវពាណិជ្ជកម្មសន្តិវិធី និងអាពាហ៍ពិពាហ៍នយោបាយ** ដោយខ្មែរចេះជ្រើសរើសកែច្នៃ (*Localization*) មិនមែនបំបាត់អត្តសញ្ញាណដើមឡើយ។

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំថា **កំពង់ផែអូរកែវ** ជារាជធានីនយោបាយ — តាមពិតអូរកែវជា **ទីក្រុងកំពង់ផែពាណិជ្ជកម្ម** រីឯរាជធានីនយោបាយគឺ **វ្យាធបុរៈ (បាភ្នំ)** និងអង្គរបុរី។`,
    body_en: `## 1. Emergence of Funan (1st – 6th Century CE)
Recorded by Chinese envoys **Kang Tai** and **Zhu Ying**, Funan ("Vnam" = mountain) united local leadership (**Neang Neak / Liuye**) with Indianized statecraft (**Preah Thong / Kaundinya**).

## 2. Capital, Rulers & Indianization
Ruled from **Vyadhapura (Ba Phnom)** and Angkor Borei, Funan blended Sanskrit law, Hindu/Buddhist kingship, and indigenous Khmer traditions peacefully via maritime trade.`,
  },
  {
    id: "les-g7-geo-01",
    grade: 7,
    sort_order: 104,
    title_km: "ទន្លេមេគង្គ និងបាតុភូតទឹកហូរច្រាសទិសនៃបឹងទន្លេសាប",
    title_en: "Physical Geography of Cambodia: Mekong & Tonle Sap",
    summary_km: "ដងទន្លេមេគង្គប្រវែង ៥០០ គម ចំណុចប្រសព្វចតុមុខ និងយន្តការទឹកហូរច្រាសទិសរដូវវស្សា-ប្រាំង",
    summary_en: "Mekong's 500 km path, Chaktomuk 4-arm confluence, and Tonle Sap seasonal reverse flow mechanics",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-01" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- រៀបរាប់ដំណើរហូរនៃ **ទន្លេមេគង្គ** កាត់ខេត្តនានានៅកម្ពុជា និងចំណុចប្រសព្វ **ចតុមុខ**។
- ពន្យល់យន្តការ **ទឹកហូរច្រាសទិស** នៃដៃទន្លេសាបរវាងរដូវវស្សា និងរដូវប្រាំង។

## ២. ទន្លេមេគង្គ និងចំណុចប្រសព្វចតុមុខ
- **ទន្លេមេគង្គ (Mekong River)** មានប្រភពពីខ្ពង់រាបទីបេ ហើយហូរកាត់កម្ពុជាប្រមាណ **៥០០ គីឡូម៉ែត្រ** ចាប់ពីព្រំដែនឡាវ (**ល្បាក់ខោន**) កាត់ខេត្តស្ទឹងត្រែង ក្រចេះ កំពង់ចាម កណ្តាល រាជធានីភ្នំពេញ និងព្រៃវែង។
- នៅរាជធានីភ្នំពេញ បង្កើតជាចំណុចប្រសព្វ **ចតុមុខ (មុខ ៤)** រួមមាន៖ ទន្លេមេគង្គលើ ទន្លេមេគង្គក្រោម ទន្លេបាសាក់ និងទន្លេសាប។

## ៣. បាតុភូតទឹកហូរច្រាសទិស (Tonle Sap Reverse Flow)
| រដូវកាល | ទិសដៅទឹកទន្លេសាប | ផ្ទៃក្រឡាបឹងទន្លេសាប | អត្ថប្រយោជន៍ធម្មជាតិ |
| :--- | :--- | :--- | :--- |
| **រដូវវស្សា (ឧសភា–តុលា)** | **ហូរចូលបឹង** (មេគង្គឡើងខ្ពស់រុញទឹកច្រាសឡើង) | រីកធំដល់ $\\approx 15{,}000\\text{ km}^2$ (៥ ដង) | បង្ការទឹកជំនន់ធ្ងន់ធ្ងរ នាំដីល្បាប់ និងពងត្រី |
| **រដូវប្រាំង (វិច្ឆិកា–មេសា)** | **ហូរចេញទៅមេគង្គវិញ** | រួមតូចនៅ $\\approx 2{,}700\\text{–}3{,}000\\text{ km}^2$ | បំពេញទឹកសាបឱ្យតំបន់ដីសណ្តរក្រោម (បញ្ចៀសទឹកប្រៃ) |

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ចំណុចប្រសព្វទន្លេបួនមុខនៅរាជធានីភ្នំពេញមានឈ្មោះថា **ចតុមុខ** (មេគង្គលើ, មេគង្គក្រោម, បាសាក់, ទន្លេសាប)។
2. **(មធ្យម):** ផ្ទៃបឹងទន្លេសាបរីកពី $3{,}000\\text{ km}^2$ ទៅ $15{,}000\\text{ km}^2$ នៅរដូវវស្សា ស្មើនឹងការកើនឡើងប៉ុន្មានដង? $\\frac{15000}{3000} =$ **៥ ដង**!
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីទើបគេចាត់ទុកបឹងទន្លេសាបជា «អាងស្តុកទឹកធម្មជាតិការពារភ្នំពេញ» នៅរដូវវស្សា? ព្រោះវាផ្ទុកបរិមាណទឹកមេគង្គដ៏មហាសាលមួយភាគធំ (ប្រហែល ៥០–៧០ ពាន់លានម៉ែត្រគូប) កុំឱ្យជន់លិចក្រុងភ្នំពេញនិងទំនាបខាងក្រោមភ្លាមៗ!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- គិតថាទឹកទន្លេមេគង្គទាំងមូលហូរច្រាស — តាមពិត **ទន្លេមេគង្គ** ហូរពីជើងទៅត្បូងជានិច្ច មានតែ **ដៃទន្លេសាប** ប៉ុណ្ណោះដែលហូរប្តូរទិសចូល-ចេញបឹង!`,
    body_en: `## 1. Mekong River & Chaktomuk Confluence
Flows ~500 km through Cambodia before splitting at Phnom Penh's **Chaktomuk** (Four Faces: Upper Mekong, Lower Mekong, Bassac, and Tonle Sap).

## 2. Tonle Sap Reverse Flow Phenomenon
Monsoon surges push Mekong water upstream into Tonle Sap Lake (expanding 5x from ~3,000 to ~15,000 km²), then drain back downstream during dry months.`,
  },
  {
    id: "les-g7-geo-02",
    grade: 7,
    sort_order: 106,
    title_km: "សណ្ឋានដីទាំង ៤ តំបន់ និងរបបខ្យល់មូសុងកម្ពុជា",
    title_en: "Cambodia's 4 Landforms & Tropical Monsoon Climate",
    summary_km: "តំបន់ទំនាបកណ្តាល ជួរភ្នំក្រវាញ-ដងរែក ខ្ពង់រាបឦសាន ឆ្នេរសមុទ្រ ៤៤០ គម និងខ្យល់មូសុងនិរតី-ឦសាន",
    summary_en: "Central alluvial plain, Cardamom/Dangrek mountains (Mt. Aural 1,813 m), plateaus, 440 km coast, and monsoons",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-02" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បែងចែក **តំបន់ភូមិសាស្ត្រធំៗទាំង ៤** របស់កម្ពុជា និងកំណត់កំពូលភ្នំខ្ពស់បំផុត។
- វិភាគទិសដៅ និងឥទ្ធិពលនៃ **ខ្យល់មូសុងនិរតី** និង **ខ្យល់មូសុងឦសាន**។

## ២. សណ្ឋានដីទាំង ៤ តំបន់នៃព្រះរាជាណាចក្រកម្ពុជា
1. **តំបន់ទំនាបកណ្តាល (Central Plain):** សំបូរដីល្បាប់ជុំវិញបឹងទន្លេសាប-ទន្លេមេគង្គ (ជង្រុកស្រូវ និងតំបន់ប្រជាជនរស់នៅកុះករ)។
2. **តំបន់ភ្នំ និងជួរភ្នំ (Mountains):** **ជួរភ្នំក្រវាញ** នៅនិរតី (មាន **ភ្នំឱរ៉ាល់ កម្ពស់ $1{,}813\\text{ m}$** ខ្ពស់ជាងគេនៅកម្ពុជា), ជួរភ្នំដំរី និង **ជួរភ្នំដងរែក** នៅព្រំដែនខាងជើង។
3. **តំបន់ខ្ពង់រាប (Plateaus — ឦសាន-បូព៌ា):** រតនគិរី មណ្ឌលគិរី សំបូរដីក្រហមបាសាល់សមសម្រាប់ដំណាំឧស្សាហកម្ម (កៅស៊ូ កាហ្វេ ម្រេច)។
4. **តំបន់ឆ្នេរសមុទ្រ (Coastal Zone — $440\\text{ km}$):** ខេត្តកោះកុង ព្រះសីហនុ កំពត និងកែប។

## ៣. របបខ្យល់មូសុង (Tropical Monsoon Climate)
- **មូសុងនិរតី (ឧសភា–តុលា)៖** បក់ពីមហាសមុទ្រឥណ្ឌា-ឈូងសមុទ្រថៃ $\\rightarrow$ នាំសំណើម និង **ភ្លៀងធ្លាក់ច្រើន (រដូវវស្សា)**។
- **មូសុងឦសាន (វិច្ឆិកា–មេសា)៖** បក់ពីទ្វីបអាស៊ីដីគោក $\\rightarrow$ ខ្យល់ស្ងួត **គ្មានភ្លៀង (រដូវប្រាំង)** ត្រជាក់ខែធ្នូ-មករា ក្តៅខ្លាំងខែមីនា-មេសា។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** កំពូលភ្នំខ្ពស់ជាងគេនៅកម្ពុជា គឺ **ភ្នំឱរ៉ាល់ ($1{,}813\\text{ m}$)** ស្ថិតក្នុងជួរភ្នំក្រវាញ។
2. **(មធ្យម):** តំបន់ណានៅកម្ពុជាទទួលភ្លៀងច្រើនបំផុត (៣,០០០–៥,០០០ mm/ឆ្នាំ)? **តំបន់ឆ្នេរកោះកុង-ព្រះសីហនុ និងជម្រាលភ្នំក្រវាញខាងលិច** ព្រោះប៉ះផ្ទាល់នឹងមូសុងនិរតីសើមពីសមុទ្រ!
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីទើបខេត្តតំបន់ទំនាបកណ្តាល (កំពង់ស្ពឺ-តាកែវ) ទទួលភ្លៀងតិចជាងកោះកុង (~១,២០០–១,៤០០ mm/ឆ្នាំ)? ដោយសារ **ជួរភ្នំក្រវាញបាំងពពកសើម** ធ្វើឱ្យខ្យល់ធ្លាក់ចុះមកតំបន់ស្រមោលភ្លៀង (Rain Shadow Effect)!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំខ្យល់ **មូសុងនិរតី** (ពីសមុទ្រ = ភ្លៀង) ជាមួយ **មូសុងឦសាន** (ពីដីគោក = រាំងស្ងួត)។`,
    body_en: `## 1. Cambodia's 4 Physiographic Regions
Central Plains (rice bowl), Surrounding Ranges (Cardamoms w/ Mt. Aural 1,813 m & Dangrek), Northeast Basalt Plateaus, and the 440 km Gulf Coast.

## 2. Tropical Monsoon Regime
Moist Southwest Monsoon (May–Oct) delivers rainfall; dry Northeast Monsoon (Nov–Apr) creates the dry season and Cardamom rain-shadow contrast.`,
  },
  {
    id: "les-g7-eng-01",
    grade: 7,
    sort_order: 105,
    title_km: "Present Simple Tense & Daily Routines",
    title_en: "Present Simple Tense & Daily Routines",
    summary_km: "កាលបច្ចុប្បន្នធម្មតា វិធានថែម -s/-es សម្រាប់ He/She/It និងប្រយោគបដិសេធ-សំណួរ do/does",
    summary_en: "Present simple habits, third-person singular -s/-es rules (-y -> -ies), and don't/doesn't questions",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-01" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ប្រើ **Present Simple** និយាយពីទម្លាប់ប្រចាំថ្ងៃ និងការពិតទូទៅ។
- បំប្លែងកិរិយាស័ព្ទសម្រាប់ **He / She / It** (*+s, +es, -y → -ies*) និងសំណួរ **Do / Does** បានត្រឹមត្រូវ។

## ២. រចនាសម្ព័ន្ធ Present Simple
- **ប្រយោគស្រប (Affirmative):**
  - I / You / We / They + **Base Verb** (*They study English.*)
  - He / She / It + **Verb + s/es** (*She **studies** science. He **goes** to school.*)
- **ប្រយោគបដិសេធ (Negative):** Subject + **do not (don't) / does not (doesn't)** + Base Verb!
  - *She **doesn't like** coffee.* (ដក **-s** ចេញពី like ពេលមាន does/doesn't!)
- **ប្រយោគសំណួរ (Question):** **Do / Does** + Subject + **Base Verb**?
  - ***Does** Dara **live** in Siem Reap?* — *Yes, he does. / No, he doesn't.*

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** បំពេញ៖ *My brother _____ football every Sunday.* (**plays** ព្រោះ My brother = He)។
2. **(មធ្យម):** ប្តូរ *Sokha watches TV every night* ទៅជាសំណួរ៖ ***Does** Sokha **watch** TV every night?* (watch ត្រឡប់ជាទម្រង់ដើមវិញ!)។
3. **(កម្រិតខ្ពស់):** កែកំហុសក្នុងប្រយោគ៖ *Does Bopha studies Math on Monday?* $\\rightarrow$ ***Does** Bopha **study** Math on Monday?* (ហាមថែម -s/-ies ពេលមាន Does!)។

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ភ្លេចប្តូរពាក្យបញ្ចប់ដោយ **ព្យញ្ជនៈ + y** ដូចជា *study → studies, try → tries* (ប៉ុន្តែ **ស្រៈ + y** ដូចជា *play → plays*!)។
- ថែម *-s* លើកិរិយាក្រោយ *doesn't* ឬ *Does* (ខុស៖ *She doesn't plays* $\\rightarrow$ ត្រូវ៖ *She doesn't play*)។`,
    body_en: `## Present Simple Tense
Used for routines and facts. Append -s/-es (or consonant + y -> -ies) for He/She/It only in affirmatives; strip -s back to base verb after does/doesn't.`,
  },
  {
    id: "les-g7-eng-02",
    grade: 7,
    sort_order: 108,
    title_km: "Past Simple Tense: School Days & Personal Narratives",
    title_en: "Past Simple Tense: School Days & Personal Narratives",
    summary_km: "កាលអតីតកាលធម្មតា កិរិយាប្រក្រតី (+ed) មិនប្រក្រតី (go→went, see→saw) និង didn't / Did",
    summary_en: "Past simple time markers, regular -ed spelling, high-frequency irregular verbs, and did/didn't syntax",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-02" },
    body_km: `## ១. គោលបំណងសិក្សា
- ប្រើ **Past Simple** និយាយពីព្រឹត្តិការណ៍ដែលបានចាប់ផ្ដើម និងបញ្ចប់ក្នុងអតីតកាល (*yesterday, last week, two days ago*)។

## ២. ទម្រង់កិរិយា Past Simple (V2)
- **កិរិយាប្រក្រតី (Regular Verbs +ed / +d):**
  - *visit → visited*, *play → played*, *live → lived*, *study → studied* (y → ied), *stop → stopped*
- **កិរិយាមិនប្រក្រតី (Irregular Verbs — ត្រូវចងចាំ!):**
  - *be → was/were*, *go → went*, *see → saw*, *eat → ate*, *buy → bought*, *write → wrote*, *do → did*, *have → had*
- **បដិសេធ & សំណួរ៖** Subject + **did not (didn't)** + Base Verb (V1) | **Did** + Subject + Base Verb (V1)?
  - *They **didn't go** yesterday.* (ប្រយ័ត្ន៖ មិនមែន *didn't went* ទេ!)

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** បំប្លែងជាអតីតកាល៖ *We **visit** Angkor Wat last month* $\\rightarrow$ ***visited***។
2. **(មធ្យម):** *Dara (buy) _____ a new bicycle yesterday.* $\\rightarrow$ ***bought*** (Irregular!)។
3. **(កម្រិតខ្ពស់):** *Did you went to Kampot last Sunday?* $\\rightarrow$ កែជា៖ ***Did** you **go** to Kampot last Sunday?* (ក្រោយ *Did* ត្រូវប្រើ **V1 = go**!)។

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- សរសេរ *didn't went* ឬ *Did she saw?* ជំនួសឱ្យ **didn't go** និង **Did she see?**។
- ច្រឡំ *was* (I/He/She/It) ជាមួយ *were* (You/We/They)។`,
    body_en: `## Past Simple Structure & Conversational Usage
Covers regular -ed rules, core irregular verbs (went, saw, bought, wrote, ate), and reverting to base V1 after did/didn't.`,
  },
  {
    id: "les-g7-ict-05",
    grade: 7,
    sort_order: 105.5,
    title_km: "បច្ចេកវិទ្យាព័ត៌មាន និងសារគមនាគមន៍ (ICT) ក្នុងជីវភាពប្រចាំថ្ងៃ",
    title_en: "ICT in Everyday Life & Smart Classrooms",
    summary_km: "អត្ថន័យ ICT បច្ចេកវិទ្យាក្នុងការសិក្សា ផ្ទះឆ្លាតវៃ កសិកម្មទំនើប និងឥរិយាបថសុវត្ថិភាពក្នុងបន្ទប់កុំព្យូទ័រ",
    summary_en: "What ICT means, smart devices at school & home, healthcare/banking apps, and computer lab ergonomics",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-05" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ពន្យល់ពីអត្ថន័យពាក្យ **ICT (Information and Communication Technology)** និងសារៈសំខាន់ក្នុងសង្គមកម្ពុជា។
- អនុវត្តវិធាន **សុវត្ថិភាព និងឥរិយាបថអង្គុយ (Ergonomics)** ត្រឹមត្រូវក្នុងបន្ទប់កុំព្យូទ័រសាលារៀន។

## ២. បច្ចេកវិទ្យា ICT ជុំវិញខ្លួនយើង
- **I (Information — ព័ត៌មាន):** ទិន្នន័យ អត្ថបទ រូបភាព សំឡេង វីដេអូ ដែលត្រូវបានរៀបចំមានន័យ។
- **C (Communication — សារគមនាគមន៍):** ការផ្ញើ និងចែករំលែកព័ត៌មានឆ្លងកាត់អ៊ីនធឺណិត ទូរស័ព្ទ និងអ៊ីមែល។
- **T (Technology — បច្ចេកវិទ្យា):** ឧបករណ៍កុំព្យូទ័រ ថេប្លេត ស្មាតហ្វូន និងកម្មវិធីជំនួយ។
- **ការប្រើប្រាស់ប្រចាំថ្ងៃ៖**
  1. **ការអប់រំ (Education):** សិក្សាតាមថ្នាល E-Learning MoEYS វចនានុក្រមអេឡិចត្រូនិក និងប្រព័ន្ធស្វ័យសិក្សា។
  2. **ផ្ទះឆ្លាតវៃ និងការងារ (Smart Home & Work):** ទូរទស្សន៍ឆ្លាតវៃ កាមេរ៉ាសុវត្ថិភាព ការទូទាត់ប្រាក់តាម QR Code និងកត់ត្រាវត្តមានស្វ័យប្រវត្តិ។

## ៣. វិន័យ និងសុខភាពក្នុងបន្ទប់កុំព្យូទ័រ
- អង្គុយត្រង់ខ្នង ភ្នែកនៅកម្រិតស្មើឬទាបជាងអេក្រង់បន្តិច ចម្ងាយប្រហែល **៥០–៧០ cm** និងសម្រាកភ្នែករៀងរាល់ ២០ នាទី។
- ហាមយកទឹក ឬអាហារមកជិតក្តារចុច ហើយត្រូវ **Shut Down** កុំព្យូទ័រតាមក្បួន (កុំដកឌុយភ្លើងទាំងកុំព្យូទ័រកំពុងដើរ!)។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** អក្សរកាត់ **ICT** មកពីពាក្យពេញ *Information and Communication Technology* (បច្ចេកវិទ្យាព័ត៌មាន និងសារគមនាគមន៍)។
2. **(មធ្យម):** ហេតុអ្វីទើបយើងត្រូវប្រើប៊ូតុង **Shut Down** ក្នុង Windows ជំនួសឱ្យការចុចដកឌុយភ្លើងភ្លាម? ព្រោះ **Shut Down** បិទកម្មវិធី និងរក្សាទុកឯកសារត្រឹមត្រូវ ការពារកុំឱ្យខូច Hard Disk ឬបាត់បង់កិច្ចការសាលា!
3. **(កម្រិតខ្ពស់):** តើឧបករណ៍បច្ចេកវិទ្យាណាខ្លះជួយសាលារៀននៅជនបទទទួលចំណេះដឹងស្មើទីក្រុង? **បណ្ណាល័យអេឡិចត្រូនិក, ថេប្លេតរៀនក្រៅបណ្តាញ (Offline OER), និងមេរៀនវីដេអូ MoEYS** ជួយបំបាត់គម្លាតភូមិសាស្ត្រ!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- គិតថា ICT មានន័យត្រឹមតែកុំព្យូទ័រលើតុ — តាមពិតស្មាតហ្វូន ម៉ាស៊ីនព្រីន ម៉ាស៊ីនថតឯកសារ និងបណ្តាញអ៊ីនធឺណិតសុទ្ធតែជាផ្នែកនៃ ICT!`,
    body_en: `## 1. Learning Objectives
- Define **ICT (Information and Communication Technology)** in school, home, and community life.
- Practice safe computer lab etiquette, posture ergonomics, and clean shutdown routines.`,
  },
  {
    id: "les-g7-ict-01",
    grade: 7,
    sort_order: 106,
    title_km: "ផ្នែករឹង (Hardware) និងផ្នែកទន់ (Software / OS)",
    title_en: "Computer Hardware, Software & Operating Systems",
    summary_km: "សមាសភាគរឹងសំខាន់ៗ (CPU, RAM, SSD, Input/Output) និងប្រព័ន្ធប្រតិបត្តិការ Windows, macOS, Android",
    summary_en: "Core hardware components (CPU, RAM, storage, peripherals) and system vs application software",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-01" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បែងចែក **ផ្នែករឹង (Hardware — អ្វីដែលប៉ះបាន)** និង **ផ្នែកទន់ (Software — កម្មវិធីបញ្ជា)**។
- ស្គាល់តួនាទីស្នូលរបស់ **CPU, RAM, Storage (HDD/SSD)** និងប្រព័ន្ធប្រតិបត្តិការ (**OS**)។

## ២. ផ្នែករឹង (Hardware Components)
- **CPU (Central Processing Unit):** ខួរក្បាលកុំព្យូទ័រសម្រាប់គិតនិងដំណើរការពាក្យបញ្ជាគ្រប់យ៉ាង។
- **RAM (Random Access Memory):** អង្គចងចាំ **បណ្តោះអាសន្ន** រហ័សសម្រាប់កម្មវិធីកំពុងបើកប្រើ (**រលុបបាត់ពេលបិទភ្លើង!**)។
- **Storage (HDD / SSD / USB Flash):** អង្គចងចាំ **អចិន្ត្រៃយ៍** រក្សាឯកសារ រូបភាព និងវីដេអូទុកយូរអង្វែង ទោះដាច់ភ្លើងក៏មិនបាត់។
- **Input vs Output Devices:** បញ្ចូលទិន្នន័យ (Keyboard, Mouse, Microphone, Scanner) vs បង្ហាញលទ្ធផល (Monitor, Printer, Speaker, Projector)។

## ៣. ផ្នែកទន់ (Software: System OS & Applications)
- **ប្រព័ន្ធប្រតិបត្តិការ (Operating System — Windows, macOS, Linux, Android, iOS):** ជាស្ពានគ្រប់គ្រងផ្នែករឹងទាំងអស់ និងរៀបចំអេក្រង់ផ្ទៃតុ (Desktop)។
- **កម្មវិធីប្រើប្រាស់ (Application Software):** កម្មវិធីសម្រាប់ការងារជាក់លាក់ ដូចជា **Word/Writer, PowerPoint/Impress, Chrome Browser**។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ក្តារចុច (Keyboard) និងកណ្ដុរ (Mouse) ជាផ្នែករឹងប្រភេទ **Input Device** ព្រោះបញ្ជូនពាក្យបញ្ជាពីដៃយើងចូលកុំព្យូទ័រ។
2. **(មធ្យម):** ហេតុអ្វីសិស្សកំពុងវាយកិច្ចការក្នុង Word មិនទាន់ចុច **Save** ស្រាប់តែដាច់ភ្លើង កិច្ចការនោះបាត់? ព្រោះទិន្នន័យមិនទាន់ Save ស្ថិតក្នុង **RAM (អង្គចងចាំបណ្តោះអាសន្ន)** មិនទាន់ចូលក្នុង **SSD/Hard Disk** ទេ!
3. **(កម្រិតខ្ពស់):** អេក្រង់ Touchscreen លើស្មាតហ្វូន ឬថេប្លេត ដើរតួជាឧបករណ៍ប្រភេទណា? ជា **ទាំង Input និង Output** ព្រោះបង្ហាញរូបភាពផង (Output) និងទទួលការចុចពីម្រាមដៃផង (Input)!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំម៉ាស៊ីនថតចម្លងរូបភាព **Scanner** (បញ្ចូលរូបចូលកុំព្យូទ័រ = Input) ជាមួយ **Printer** (បោះពុម្ពចេញក្រដាស = Output)។
- ច្រឡំ **RAM** (បណ្តោះអាសន្ន) ជាមួយ **Hard Disk / SSD** (អចិន្ត្រៃយ៍)។`,
    body_en: `## 1. Hardware Architecture
CPU processes instructions; RAM serves fast volatile workspace (clears on power loss); SSD/HDD preserves files permanently.

## 2. Operating Systems & Applications
System OS (Windows, macOS, Linux, Android) coordinates hardware so application software (Writer, Impress, browsers) can run.`,
  },
  {
    id: "les-g7-ict-02",
    grade: 7,
    sort_order: 110,
    title_km: "ប្លង់ក្តារចុចខ្មែរយូនីកូដ និងការវាយជើងអក្សរ (Coeng)",
    title_en: "Khmer Unicode Keyboard Layout & Subscript Typing",
    summary_km: "សារៈសំខាន់នៃ Khmer Unicode (Khmer OS) គ្រាប់ចុចជើង 'j' (Coeng) និងស្រៈពេញតួ",
    summary_en: "Khmer Unicode standard layout, typing subscript consonants using 'j' (Coeng), and avoiding legacy Limon fonts",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-02" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- យល់ដឹងពីអត្ថប្រយោជន៍នៃ **ខ្មែរយូនីកូដ (Khmer Unicode — ឧ. Khmer OS Battambang, Khmer OS Siemreap)** លើអ៊ីនធឺណិត និងសៀវភៅរដ្ឋបាល។
- វាយ **ព្យញ្ជនៈ + ជើងអក្សរ (Coeng)** និង **ស្រៈនិស្ស័យ/ពេញតួ** បានត្រឹមត្រូវតាមលំដាប់ប្រកបខ្មែរ។

## ២. ក្បួនវាយអក្សរខ្មែរយូនីកូដ (Logical Typing Order)
- កុំព្យូទ័រវាយអក្សរខ្មែរយូនីកូដតាម **លំដាប់សូរសំឡេងនិយាយ**៖
  **ព្យញ្ជនៈគោល $\\rightarrow$ (បើមានជើង៖ ចុច j + ព្យញ្ជនៈជើង) $\\rightarrow$ (ស្រៈនិស្ស័យ / វណ្ណយុត្តិ)**
- **ឧទាហរណ៍វាយពាក្យ៖**
  - **«ក្ន»** = **ក** (**k**) + **្** (**j** / Coeng) + **ន** (**n**)
  - **«ស្រី»** = **ស** (**s**) + **្** (**j**) + **រ** (**r**) + **ី** (**I**)
  - **«ខ្មែរ»** = **ខ** (**x**) + **្** (**j**) + **ម** (**m**) + **ែ** (**E**) + **រ** (**r**) — *(ចំណាំ៖ ស្រៈ **ែ** ត្រូវវាយ **ក្រោយ** ព្យញ្ជនៈនិងជើង ទោះឃើញនៅខាងឆ្វេងក៏ដោយ!)*

## ៣. ហេតុអ្វី MoEYS ប្រើ Khmer Unicode ជំនួស Limon?
- **Khmer Unicode** ជាស្តង់ដារសកល (អានស្អាតទាំងលើ Windows, Mac, ទូរស័ព្ទ និងគេហទំព័រ ដោយមិនបាច់ដំឡើងពុម្ពអក្សរចាស់ Limon ដែលធ្វើឱ្យចេញអក្សររញ៉េរញ៉ៃ!)។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** កូនសោសំខាន់បំផុតលើក្តារចុចសម្រាប់បំប្លែងព្យញ្ជនៈបន្ទាប់ទៅជា **ជើងអក្សរ** គឺកូនសោអក្សរអង់គ្លេស **j** (Coeng / ្)។
2. **(មធ្យម):** តើត្រូវវាយពាក្យ **«ព្រះ»** តាមលំដាប់ណា? **ព** (**p**) $\\rightarrow$ **្** (**j**) $\\rightarrow$ **រ** (**r**) $\\rightarrow$ **ះ** (**H**)! (កុំវាយ ្រ មុន ព!)
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីពេលវាយពាក្យ **«កើត»** ក្នុងយូនីកូដ យើងត្រូវវាយ **ក** (**k**) មុន រួច **ើ** (**e** ឬ Shift) ហើយ **ត** (**t**)? ព្រោះក្បួនយូនីកូដទុកស្រៈ េ-ើ ឱ្យវាយក្រោយព្យញ្ជនៈគោល ដើម្បីឱ្យកុំព្យូទ័រតម្រៀបពាក្យក្នុងវចនានុក្រម A–Z (ក–អ) បានត្រឹមត្រូវ!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំចុចស្រៈ **េ, ែ, ៃ, ោ, ៅ** *មុន* ព្យញ្ជនៈ (របៀបវាយពុម្ពអក្សរ Limon ចាស់) — ក្នុងយូនីកូដត្រូវវាយព្យញ្ជនៈជើងមុនស្រៈជានិច្ច!
- ភ្លេចប្តូរភាសាក្តារចុចពីអង់គ្លេស (**ENG**) មកខ្មែរ (**KHM**)។`,
    body_en: `## Khmer Unicode Standard Typing
Teaches Cambodia's logical phonetic typing sequence: Base Consonant -> Coeng ('j') + Subscript -> Vowel -> Tone/Diacritic, replacing legacy Limon font issues.`,
  },
  {
    id: "les-g7-moral-01",
    grade: 7,
    sort_order: 107,
    title_km: "សីលធម៌ក្នុងគ្រួសារ កតញ្ញូតាធម៌ និងវិន័យសាលារៀន",
    title_en: "Family Harmony, Filial Piety & School Discipline",
    summary_km: "តួនាទី-ភារកិច្ចសមាជិកគ្រួសារ កតញ្ញូតាធម៌ សុភមង្គលគ្រួសារ និងវិន័យរស់នៅក្នុងសាលារៀន",
    summary_en: "Roles inside the Cambodian family, filial gratitude, peaceful household habits, and school discipline",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-01" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ពន្យល់ពី **កតញ្ញូតាធម៌** និងតួនាទី-ភារកិច្ចរបស់ឪពុកម្តាយនិងកូនក្នុងការកសាង **សុភមង្គលគ្រួសារ**។
- អនុវត្ត **វិន័យសាលារៀន** ការគោរពគ្រូបង្រៀន និងសាមគ្គីភាពជាមួយមិត្តរួមថ្នាក់។

## ២. តួនាទីសមាជិក និងសុភមង្គលគ្រួសារ (MoEYS ជំពូកទី ៣)
- **គ្រួសារ** ជាកោសិកាគ្រឹះនៃសង្គមជាតិ។
- **ភារកិច្ចឪពុកម្តាយ៖** ចិញ្ចឹមបីបាច់ ផ្គត់ផ្គង់ការសិក្សា អប់រំសីលធម៌ ផ្តល់ភាពកក់ក្តៅ និងការពារកូនដោយគ្មានអំពើហិង្សា។
- **ភារកិច្ចកូនល្អ (កតញ្ញូតាធម៌)៖** ស្តាប់ដំបូន្មានមានហេតុផល ជួយការងារផ្ទះសមតាមវ័យ ខិតខំរៀនសូត្រ និយាយស្តីសុភាព និងតបស្នងគុណពេលលោកចាស់ជរា។

## ៣. វិន័យក្នុងសាលារៀន និងការគោរពគ្រូ
- មករៀនឱ្យទាន់ម៉ោង ស្លៀកពាក់ឯកសណ្ឋានសិស្សស្អាតបាត ត្រៀមសៀវភៅនិងធ្វើកិច្ចការផ្ទះ។
- លើកដៃសុំអនុញ្ញាតមុនបញ្ចេញមតិ គោរពស្តាប់លោកគ្រូ-អ្នកគ្រូ និងថែរក្សាតុ-កៅអីកុំឱ្យខូច។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** **កតញ្ញូតាធម៌** មានន័យថា ការដឹងគុណ និងការតបស្នងសងគុណចំពោះមាតាបិតា គ្រូបង្រៀន និងអ្នកមានគុណ។
2. **(មធ្យម):** តើការជួយបោសផ្ទះ លាងចាន និងមើលថែប្អូនតូចៗក្រោយពេលធ្វើលំហាត់សាលារួច បង្ហាញពីអ្វី? បង្ហាញពី **ការបែងចែកភារកិច្ចជួយគ្នាក្នុងគ្រួសារ** និងភាពជាកូនមានទំនួលខុសត្រូវ (ទាំងកូនប្រុស និងកូនស្រីដូចគ្នា!)។
3. **(កម្រិតខ្ពស់):** ប្រសិនបើឪពុកម្តាយនិងកូនមានមតិខុសគ្នាអំពីការជ្រើសរើសមុខវិជ្ជាឬសកម្មភាពសិក្សា តើគួរដោះស្រាយយ៉ាងណា? ប្រើ **ការពិភាក្សាសុភាពរាបសាដោយហេតុផល** (កុំស្រែកគំហក ឬរត់គេច) ដើម្បីឈានដល់ការយោគយល់គ្នា!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- គិតថាការងារផ្ទះ (ដាំបាយ បោសសម្អាត) ជារបស់កូនស្រីតែម្នាក់ — តាមពិតកូនប្រុស-ស្រីទាំងពីរមានតួនាទីជួយគ្រួសារស្មើគ្នា!`,
    body_en: `## 1. Family Harmony & Filial Piety
Parents nurture and educate without violence; grateful children practice diligence, respectful dialogue, and shared chores regardless of gender.

## 2. School Discipline
Punctuality, uniform neatness, attentive listening, and caring for classroom equipment build a thriving school community.`,
  },
  {
    id: "les-g7-moral-02",
    grade: 7,
    sort_order: 112,
    title_km: "សិទ្ធិទាំង ៤ របស់កុមារ (UNCRC) និងកាតព្វកិច្ចសិស្ស",
    title_en: "Four Child Rights Pillars (UNCRC) & Student Duties",
    summary_km: "សិទ្ធិរស់រាន អភិវឌ្ឍន៍ ការពារ និងចូលរួម ព្រមទាំងការផ្សារភ្ជាប់សិទ្ធិជាមួយកាតព្វកិច្ចក្នុងសាលារៀន",
    summary_en: "UNCRC's 4 pillars (Survival, Development, Protection, Participation) paired cleanly with student responsibilities",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-02" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- រៀបរាប់និងផ្គូផ្គង **សិទ្ធិជាមូលដ្ឋានទាំង ៤ របស់កុមារ** តាមអនុសញ្ញាសិទ្ធិកុមារអង្គការសហប្រជាជាតិ (**UNCRC** — ក្រោមអាយុ ១៨ ឆ្នាំ)។
- យល់ដឹងពីទំនាក់ទំនងរវាង **សិទ្ធិ (Rights)** និង **កាតព្វកិច្ច (Duties)**។

## ២. សិទ្ធិជាមូលដ្ឋានទាំង ៤ របស់កុមារ
1. **សិទ្ធិរស់រានមានជីវិត (Survival):** ទទួលអាហារគ្រប់គ្រាន់ ទឹកស្អាត ថ្នាំបង្ការ សេវាសុខភាព ឈ្មោះ-សញ្ជាតិ និងជម្រកសុវត្ថិភាព។
2. **សិទ្ធិទទួលបានការអភិវឌ្ឍ (Development):** ចូលរៀននៅសាលា ទទួលព័ត៌មានល្អ បណ្ណាល័យ កីឡា និងការលេងកម្សាន្តតាមវ័យ។
3. **សិទ្ធិទទួលបានការការពារ (Protection):** រួចផុតពីអំពើហិង្សា ការវាយដំ ការបៀតបៀន និងពលកម្មកុមារធ្ងន់ធ្ងរ។
4. **សិទ្ធិក្នុងការចូលរួម (Participation):** បញ្ចេញមតិដោយសេរីគួរសម បង្កើតក្លឹបសិស្ស និងចូលរួមការពារបរិស្ថាន។

## ៣. សិទ្ធិដើរទន្ទឹមនឹងកាតព្វកិច្ច
- សិស្សមានសិទ្ធិ **បញ្ចេញមតិ** ប៉ុន្តែកាតព្វកិច្ចគឺ **ស្តាប់មតិមិត្តភក្តិដោយគោរព មិនជេរប្រមាថ**។
- សិស្សមានសិទ្ធិ **ទទួលការអប់រំ** ប៉ុន្តែកាតព្វកិច្ចគឺ **ខិតខំរៀន គោរពគ្រូ និងរក្សាសម្បត្តិសាលា**។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** កុមារគ្រប់រូបត្រូវបានកំណត់តាមអនុសញ្ញាអន្តរជាតិ UNCRC ថាមានអាយុ **ក្រោម ១៨ ឆ្នាំ**។
2. **(មធ្យម):** ការចាក់វ៉ាក់សាំងបង្ការជំងឺ និងផ្តល់អាហារូបត្ថម្ភ ស្ថិតក្នុង **សិទ្ធិរស់រានមានជីវិត**; ឯការផ្តល់សាលារៀន និងទីលានលេង ស្ថិតក្នុង **សិទ្ធិទទួលបានការអភិវឌ្ឍ**!
3. **(កម្រិតខ្ពស់):** ក្មេងប្រុសអាយុ ១២ ឆ្នាំម្នាក់ត្រូវគេបង្ខំឱ្យឈប់រៀនទៅរែកឥដ្ឋធ្ងន់ៗ ១២ ម៉ោងក្នុង ១ ថ្ងៃ។ តើត្រូវរំលោភសិទ្ធិណាខ្លះ? រំលោភទាំង **សិទ្ធិទទួលបានការអភិវឌ្ឍ (បាត់បង់ការសិក្សា)** និង **សិទ្ធិទទួលបានការការពារ (ពលកម្មកុមារកេងប្រវ័ញ្ច)**!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំ **សិទ្ធិរស់រានមានជីវិត** (សុខភាព-អាហារ-ជម្រក) ជាមួយ **សិទ្ធិអភិវឌ្ឍន៍** (សាលារៀន-សៀវភៅ-កីឡា)។
- ទាមទារតែសិទ្ធិផ្ទាល់ខ្លួន ប៉ុន្តែភ្លេចបំពេញកាតព្វកិច្ចគោរពសិទ្ធិអ្នកដទៃ។`,
    body_en: `## Four Pillars of Child Rights (UNCRC)
Covers children (<18 yrs): Survival (health/nutrition), Development (education/play), Protection (against abuse/child labor), and Participation (voice/clubs) paired with civic duties.`,
  },
  {
    id: "les-g7-moral-05",
    grade: 7,
    sort_order: 109,
    title_km: "ការបង្កើតមិត្តភាពល្អ និងការទប់ទល់សម្ពាធអវិជ្ជមាន",
    title_en: "Healthy Friendships & Resisting Negative Peer Pressure",
    summary_km: "លក្ខណៈសម្បត្តិមិត្តល្អ ការរក្សាមិត្តភាពយូរអង្វែង និងជំនាញបដិសេធសម្ពាធអវិជ្ជមានពីមិត្តភក្តិ",
    summary_en: "MoEYS Chapter 2: Building trustworthy friendships, active empathy, and refusing negative peer pressure",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-05" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ស្គាល់តម្លៃនៃ **មិត្តភាពល្អ** (MoEYS ជំពូកទី ២) និងរបៀបថែរក្សាមិត្តភាពឱ្យរឹងមាំយូរអង្វែង។
- ប្រើជំនាញ **បដិសេធយ៉ាងសុភាព និងរឹងមាំ** នៅពេលជួបសម្ពាធអវិជ្ជមានពីមិត្តភក្តិ។

## ២. លក្ខណៈសម្បត្តិមិត្តភក្តិល្អ (មិត្តកល្យាណមិត្ត)
- **ភាពស្មោះត្រង់ និងការជឿទុកចិត្ត៖** មិនកុហក មិននិយាយដើម ឬបំបែកសម្ងាត់មិត្ត។
- **ការលើកទឹកចិត្តក្នុងការសិក្សា៖** នាំគ្នារៀនពូកែ ជួយពន្យល់លំហាត់ និងរក្សាវិន័យសាលា។
- **ការស្តាប់ និងអធ្យាស្រ័យ (Empathy & Forgiveness)៖** ចេះស្ដាប់ពេលមិត្តមានទុក្ខ និងចេះសុំទោសពេលខ្លួនខុស។

## ៣. ការទប់ទល់សម្ពាធអវិជ្ជមាន (Resisting Peer Pressure)
- ឧទាហរណ៍សម្ពាធអវិជ្ជមាន៖ បបួល **គេចសាលា**, សាកល្បង **បារី-បារីអេឡិចត្រូនិក (Vape) ឬគ្រឿងញៀន**, ឬលួចចម្លងពេលប្រឡង។
- **វិធី ៣ ជំហាន៖** (១) និយាយ **«ទេ អរគុណ»** ដោយសំឡេងរឹងមាំ; (២) ផ្តល់ហេតុផលឬបង្វែរទៅសកម្មភាពល្អ (ឧ. ទៅលេងបាល់ ឬធ្វើលំហាត់); (៣) ដើរចេញរកមិត្តល្អៗឬគ្រូ។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** មិត្តដែលហ៊ានប្រាប់ការពិតពេលយើងធ្វើខុស និងដឹកដៃគ្នាចូលបណ្ណាល័យ ជា **មិត្តល្អ (កល្យាណមិត្ត)**។
2. **(មធ្យម):** មិត្តជិតស្និទ្ធម្នាក់បបួលសិស្ស A គេចម៉ោងគណិតវិទ្យាទៅលេងហាងហ្គេម ហើយប្រាប់ថា «បើឯងមិនទៅ ឯងកំសាកណាស់!» តើសិស្ស A គួរឆ្លើយដូចម្តេច? ឆ្លើយដោយជឿជាក់៖ **«អត់ទេ! ការប្រឡងជិតមកដល់ ខ្ញុំត្រូវចូលរៀន — មិត្តល្អមិនបង្ខំគ្នាឱ្យខូចអនាគតទេ!»**
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីទើបការសុំទោសដោយស្មោះពេលឈ្លោះគ្នារវាងមិត្តភក្តិបង្កើនភាពរឹងមាំនៃមិត្តភាព? ព្រោះវាបង្ហាញថា **តម្លៃនៃទំនាក់ទំនងធំជាងអាត្មា (Ego)** និងបង្ការការសងសឹកគ្នា!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- គិតថាមិត្តល្អគឺត្រូវតាមចិត្តមិត្តគ្រប់រឿង សូម្បីតែរឿងខុសច្បាប់ ឬគេចសាលា — តាមពិតមិត្តល្អតែងជួយណែនាំគ្នាឱ្យដើរផ្លូវត្រូវ!`,
    body_en: `## Healthy Friendships & Peer Resistance
Covers MoEYS Grade 7 Chapter 2: honesty, academic solidarity, active empathy, and confident polite refusal of truancy, bullying, or vaping/substance risks.`,
  },
  {
    id: "les-g7-khmer-03",
    grade: 7,
    sort_order: 100,
    title_km: "អំណាន និងរឿងព្រេងអប់រំ (សាមគ្គីភាព និងការតស៊ូ)",
    title_en: "Khmer Folktales & Reading Comprehension",
    summary_km: "រឿងគីង្គក់ និងតាព្រហ្ម រឿងកុក និងក្អែក ការវិភាគតួអង្គ និងតម្លៃអប់រំក្នុងសង្គម",
    summary_en: "Analyzing MoEYS Grade 7 readings (Toad & Brahma, Crane & Crow), character motivation, and social morals",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-03" },
    body_km: `## ១. គោលបំណងសិក្សា
- អានចាប់យក **គំនិតគោល** តួអង្គ ទីកន្លែង និងលំដាប់ព្រឹត្តិការណ៍ក្នុងព្រេងកថា។
- ទាញយក **តម្លៃអប់រំ (Moral Values)** ទៅអនុវត្តក្នុងជីវិតសិស្ស និងសង្គម។

## ២. ព្រេងកថាគំរូ ថ្នាក់ទី ៧ (MoEYS)
- **រឿងសង្គ្រាមរវាងគីង្គក់ និងតាព្រហ្ម៖** បង្ហាញថាទោះបីតូចតាច (គីង្គក់ អំបុក ឃ្មុំ) តែបើមាន **សាមគ្គីភាព និងប្រាជ្ញារួបរួមគ្នា** អាចយកឈ្នះអ្នកមានអំណាចផ្ដាច់ការ (តាព្រហ្ម) បាន!
- **សីលធម៌ និងមរតកជាតិ៖** ការស្រឡាញ់ទឹកដី ការគោរពឪពុកម្ដាយ-គ្រូ និងការការពារធនធានធម្មជាតិ។

## ៣. វិធីសាស្ត្រអានយល់ន័យ ៤ ជំហាន
១. **ស្វែងយល់តួអង្គ-កាល-អាកាស** (នរណា? នៅឯណា? ពេលណា?)។
២. **សង្ខេបព្រឹត្តិការណ៍សំខាន់ៗ** (ដើមរឿង $\\rightarrow$ ចំណុចតានតឹង $\\rightarrow$ ដំណោះស្រាយ)។
៣. **ញែកន័យត្រង់ និងន័យធៀប** (តើរឿងចង់និយាយប្រៀបធៀបដល់អ្វី?)។
៤. **ទាញតម្លៃអប់រំសង្គម**។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** តួអង្គឯកតំណាងភាគីសាមគ្គីភាពក្នុងរឿង «គីង្គក់ និងតាព្រហ្ម» គឺ? **គីង្គក់ និងសត្វតូចៗរួមដៃគ្នា**។
2. **(មធ្យម):** តើរឿងគីង្គក់ប្រើវិធីអ្វីឈ្នះតាព្រហ្ម? **ការរៀបចំយុទ្ធសាស្ត្រសហការគ្នា** (មិនមែនប្រើកម្លាំងបាយតែម្នាក់ឯងទេ)។
3. **(កម្រិតខ្ពស់):** បើសង្គមមួយខ្វះសាមគ្គីភាពដូចកូនចៅដែលឈ្លោះទាស់ទែងគ្នា តើស្របនឹងសុភាសិតណា? **«ឈើមួយដើមដាំមិនជាប់ដី ចង្កឹះមួយបាច់កាច់មិនបាក់»** (ឬ *សាមគ្គីរស់ បែកបាក់ស្លាប់*)។

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- សរសេរសង្ខេបរឿងដោយចម្លងប្រយោគដើមទាំងស្រុង មិនចេះទាញជា **តម្លៃអប់រំ** ខ្លីច្បាស់។`,
    body_en: `## Khmer Folktales & Reading Comprehension
Covers MoEYS Grade 7 narratives (Toad & Brahma), extracting character conflict, plot climax, and civic solidarity morals.`,
  },
  {
    id: "les-g7-khmer-04",
    grade: 7,
    sort_order: 113,
    title_km: "ល្បះ ករណនាម និងការប្រើរាជសព្ទ-សង្ឃសព្ទ",
    title_en: "Khmer Clauses, Instrumental Nouns & Polite Registers",
    summary_km: "ល្បះទោល ល្បះផ្សំ ករណនាម និងការប្រើរាជសព្ទ-សង្ឃសព្ទឱ្យត្រូវតាមបរិបទវប្បធម៌",
    summary_en: "Simple vs compound clauses, instrumental nouns, and standard Khmer royal (Reachasap) & monastic (Sanghasap) vocabulary",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-04" },
    body_km: `## ១. គោលបំណងសិក្សា
- បែងចែក **ល្បះទោល, ល្បះផ្សំ, ករណនាម** និងប្រើ **សង្ឃសព្ទ-រាជសព្ទ** បានសមរម្យ។

## ២. ល្បះ និងករណនាម
- **ល្បះទោល (Simple Sentence)៖** មានប្រធាន + កិរិយា តែមួយគំនិតពេញលេញ (ឧ. «សិស្សអានសៀវភៅ»)។
- **ល្បះផ្សំ (Compound/Complex Sentence)៖** ផ្សំពី ២ ឃ្លាឡើងទៅដោយឈ្នាប់ (*និង, ប៉ុន្តែ, ព្រោះ, ដើម្បី*)។
- **ករណនាម (Instrumental Nouns)៖** នាមបង្ហាញឧបករណ៍ធ្វើអំពើ — ផ្លិត (បក់), កន្ត្រៃ (កាត់), ច្រាស (ដុស), ទ្រនាប់ (ទ្រ)។

## ៣. តារាងរាជសព្ទ និងសង្ឃសព្ទមូលដ្ឋាន
- **ពាក្យសាមញ្ញ:** ហូបបាយ / ដេក / ដើរ / ឈឺ / អង្គុយ
- **សង្ឃសព្ទ (ព្រះសង្ឃ):** **ឆាន់** ចង្ហាន់ / **សឹង** / **និមន្ត** / **អាពាធ** / **គង់**
- **រាជសព្ទ (ព្រះមហាក្សត្រ):** **សោយ** ក្រយា / **ផ្ទំ** / **យាង** / **ប្រឈួន** / **គង់**

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** ប្ដូរពាក្យ «ឈឺ» សម្រាប់ព្រះសង្ឃ៖ **អាពាធ** (សង្ឃសព្ទ)។
2. **(មធ្យម):** «ព្រោះភ្លៀងធ្លាក់ខ្លាំង ទើបផ្លូវរអិល» ជាល្បះប្រភេទណា? **ល្បះផ្សំ (ហេតុ និងផល)** ភ្ជាប់ដោយឈ្នាប់ «ព្រោះ ... ទើប»។
3. **(កម្រិតខ្ពស់):** កែប្រយោគខុសវប្បធម៌៖ «លោកតាសង្ឃហូបបាយ រួចដេកក្នុងកុដិ» $\\rightarrow$ **«ព្រះសង្ឃឆាន់ចង្ហាន់ រួចសឹងក្នុងកុដិ»**។

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ច្រឡំប្រើ «យាង» (រាជសព្ទ) ជំនួសឱ្យ «និមន្ត» (សង្ឃសព្ទ) ឬប្រើ «សោយ» សម្រាប់ព្រះសង្ឃ។`,
    body_en: `## Syntax, Nouns & Politeness Registers
Distinguishes simple vs compound sentences, instrumental nouns, and exact Sanghasap/Reachasap register matching.`,
  },
  {
    id: "les-g7-khmer-05",
    grade: 7,
    sort_order: 114,
    title_km: "សំណេរពណ៌នា និងអត្ថបទព័ត៌មាន",
    title_en: "Descriptive Essays & Informative Writing",
    summary_km: "រចនាសម្ព័ន្ធតែងសេចក្ដី ៣ ផ្នែក សិល្ប៍វិធីពណ៌នា និងសំណេរអត្ថបទព័ត៌មាន 5W",
    summary_en: "3-part descriptive composition (Introduction, Body, Conclusion), sensory detail techniques, and 5W news journalism",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-05" },
    body_km: `## ១. គោលបំណងសិក្សា
- រៀបគម្រោង **តែងសេចក្ដីពណ៌នា** តាម ៣ ផ្នែកស្តង់ដារក្រសួងអប់រំ។
- សរសេរ **អត្ថបទព័ត៌មាន** គ្របដណ្តប់សំណួរ 5W + 1H។

## ២. គម្រោងតែងសេចក្ដីពណ៌នា (៣ ផ្នែក)
1. **សេចក្ដីផ្ដើម៖** ណែនាំទីកន្លែង ពេលវេលា និងបញ្ចូលប្រធានបទ (ឧ. ទិដ្ឋភាពសាលារៀនពេលព្រឹក)។
2. **តួសេចក្ដី៖** ពណ៌នាពី **ទូទៅទៅលម្អិត** ឬ **ពីឆ្ងាយទៅជិត** ដោយប្រើវិញ្ញាណទាំង ៥ (រូបភាព ពណ៌ សំឡេង ក្លិន អារម្មណ៍) និងគុណនាមរស់រវើក។
3. **សេចក្ដីបញ្ចប់៖** បង្ហាញ **ចំណាប់អារម្មណ៍ផ្ទាល់ខ្លួន** និងការប្តេជ្ញាចិត្តថែរក្សា។

## ៣. អត្ថបទព័ត៌មាន (5W + 1H)
ត្រូវមានភាពជាក់លាក់ ពិតប្រាកដ ឆ្លើយនឹង៖ **នរណា? (Who) / អ្វី? (What) / ឯណា? (Where) / ពេលណា? (When) / ហេតុអ្វី-យ៉ាងណា? (Why/How)**។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** កំណត់ផ្នែកណានៃតែងសេចក្ដីដែលត្រូវបញ្ចេញចំណាប់អារម្មណ៍ចុងក្រោយ? **សេចក្ដីបញ្ចប់**។
2. **(មធ្យម):** បើចង់ពណ៌នា «សួនច្បារសាលារៀន» តើឃ្លាណាល្អជាង? (ក) «សួនស្អាតណាស់» ឬ (ខ) «ផ្កាកុលាបក្រហមឆ្អៅរីកស្រស់បំព្រងក្រោមពន្លឺថ្ងៃព្រឹកព្រលឹម បញ្ចេញក្លិនក្រអូបប្រហើរ» $\\rightarrow$ **ជម្រើស (ខ) ប្រើរូបភាព និងក្លិនរស់រវើក**!
3. **(កម្រិតខ្ពស់):** ផ្គុំល្បះបើកក្បាលអត្ថបទព័ត៌មាន៖ «នាព្រឹកថ្ងៃទី ១ មិថុនា (When) សិស្សានុសិស្សអនុវិទ្យាល័យ (Who) បានដាំកូនឈើ ៥០០ ដើម (What) នៅទីធ្លាសាលាក្នុងខេត្តសៀមរាប (Where) ដើម្បីអបអរទិវាកុមារអន្តរជាតិ និងកាត់បន្ថយកម្ដៅផែនដី (Why)។»

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- សរសេរលាយឡំគ្នាមិនបំបែកកថាខណ្ឌ ៣ ផ្នែក ឬយកគំនិតផ្ទាល់ខ្លួនមិនពិតទៅដាក់ក្នុងអត្ថបទព័ត៌មាន។`,
    body_en: `## Descriptive & Informative Composition
Builds structured 3-part descriptive essays with sensory imagery and factual 5W+1H event reports.`,
  },
  {
    id: "les-g7-khmer-06",
    grade: 7,
    sort_order: 115,
    title_km: "អក្ខរាវិរុទ្ធ ពាក្យសទិសសូរ និងសញ្ញាវណ្ណយុត្តខ្មែរ",
    title_en: "Khmer Orthography, Homophones & Punctuation",
    summary_km: "ការប្រើប្រាស់ពាក្យសទិសសូរញឹកញាប់ (នៃ/ន័យ, ការ/កា, ត្រីស័ព្ទ-ទណ្ឌឃាដ) និងសញ្ញាខណ្ឌ",
    summary_en: "Mastering Khmer spelling precision, frequent homophones, diacritic rules, and standard punctuation marks",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g7-khmer-06" },
    body_km: `## ១. គោលបំណងសិក្សា
- សរសេរត្រឹមត្រូវនូវ **ពាក្យសទិសសូរ** ដែលសិស្សឧស្សាហ៍សរសេរខុស។
- ប្រើ **សញ្ញាវណ្ណយុត្តខ្មែរ** (**។ ៕ ៖ « » ? !**) បានត្រឹមត្រូវក្នុងសំណេរ។

## ២. គូពាក្យសទិសសូរដែលភាន់ច្រឡំញឹកញាប់ (សៀវភៅវចនានុក្រមសម្ដេចព្រះសង្ឃរាជ ជួន ណាត)
1. **ន័យ** (អត្ថន័យ ខ្លឹមសារ — ឧ. ន័យត្រង់) vs **នៃ** (ពាក្យភ្ជាប់កម្មសិទ្ធិ — ឧ. សៀវភៅ **នៃ** ខ្ញុំ / ប្រទេស **នៃ** យើង)។
2. **ការ** (កិច្ចការ សកម្មភាព — ឧ. ការសិក្សា) vs **កា** (ប៉ាន់តែ / កាទឹក)។
3. **ពេល** (វេលា — ឧ. ពេលព្រឹក) vs **ពែល** (គ្មានទេ — ប្រយ័ត្ន!)។
4. **អក្សរខ្មែរ** / **ស្ថានភាព** / **សុវត្ថិភាព** / **ប្រទេសជាតិ** (មិនមែន ជាត់ ទេ)។
5. **ទណ្ឌឃាដ (-៍)**៖ សម្រាប់បំបិទសូរអក្សរចុង — ឧ. ទូរសព្ទ, ប្រយោជន៍, សប្តាហ៍។

## ៣. សញ្ញាវណ្ណយុត្តខ្មែរគោល
- **ខណ្ឌ (។)**៖ បញ្ចប់ល្បះពេញលេញ។ **បរិយោសាន (៕)**៖ បញ្ចប់អត្ថបទទាំងមូល។
- **ចំណុចពីរ (៖)**៖ ផ្ដើមការពន្យល់ ឬរៀបរាប់។ **អញ្ញប្រកាស (« »)**៖ ដកស្រង់សម្ដីដើម។

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** បំពេញពាក្យត្រូវ៖ «ខ្ញុំស្រឡាញ់វប្បធម៌ _______ ជាតិខ្មែរ» (**នៃ** មិនមែន *ន័យ* ទេ)។
2. **(មធ្យម):** ជ្រើសពាក្យសរសេរត្រូវតាមវចនានុក្រម ជួន ណាត៖ **«អនុញ្ញាត»** (មាន **-ត** ឥតសំឡេង មិនមែន *អនុញ្ញាតិ* ទេ!), **«ប្រទេសជាតិ»**, **«បច្ចុប្បន្ន»**។
3. **(កម្រិតខ្ពស់):** កែកំហុស ៣ កន្លែងក្នុងប្រយោគ៖ «ន័យពេលព្រឹក សិស្សបានអានុញ្ញាតអោយដើរចូលថ្នាក់។» $\\rightarrow$ **«នៅពេលព្រឹក សិស្សបានអនុញ្ញាតឱ្យដើរចូលថ្នាក់។»**

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- សរសេរ «អោយ» ជំនួស «ឱ្យ» ក្នុងផ្លូវការ, «អនុញ្ញាតិ» ជំនួស «អនុញ្ញាត», «សំលាញ់» ជំនួស «សម្លាញ់»។`,
    body_en: `## Khmer Orthography & Punctuation
Drills Chuon Nath dictionary spelling standards, confusing homophones, silent killers (ទណ្ឌឃាដ), and punctuation usage.`,
  },
  {
    id: "les-g7-hist-03",
    grade: 7,
    sort_order: 115,
    title_km: "មូលដ្ឋានប្រវត្តិវិទ្យា កាលប្បវត្តិ អេហ្ស៊ីប និងមេសូប៉ូតាមីបុរាណ",
    title_en: "Foundations of History, Chronology, Mesopotamia & Ancient Egypt",
    summary_km: "វិធីគិតកាលប្បវត្តិ មុន គ.ស./គ.ស. ប្រភពប្រវត្តិសាស្ត្រ អរិយធម៌ទន្លេទីគ្រីស-អឺប្រាត និងទន្លេនីល",
    summary_en: "BCE/CE timeline arithmetic, primary sources, cuneiform Mesopotamia, and Nile civilization in Egypt",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-03" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បែងចែក **ប្រភពប្រវត្តិសាស្ត្រ** (សិលាចារឹក វត្ថុបុរាណ ឯកសារសរសេរ) និងគណនា **កាលប្បវត្តិ (មុន គ.ស. / នៃ គ.ស.)**។
- ប្រៀបធៀបកត្តាភូមិសាស្ត្រ និងសមិទ្ធផលនៃអរិយធម៌ដងទន្លេធំៗ២៖ **មេសូប៉ូតាមី** និង **អេហ្ស៊ីប**។

## ២. មូលដ្ឋានកាលប្បវត្តិ (Chronology & Sources)
- ឆ្នាំ **១ នៃ គ.ស.** ចែកប្រវត្តិសាស្ត្រជា ២ ផ្នែក៖
  - **មុន គ.ស. (BCE):** លេខឆ្នាំថយចុះពេលខិតមករកសម័យទំនើប (ឧ. ៣០០០ មុន គ.ស. ចាស់ជាង ៥០០ មុន គ.ស.)។
  - **នៃ គ.ស. (CE):** លេខឆ្នាំកើនឡើង (១ សតវត្ស = ១០០ ឆ្នាំ; ឆ្នាំ ១–១០០ = សតវត្សទី ១)។

## ៣. មេសូប៉ូតាមី និងអេហ្ស៊ីបបុរាណ
| ចំណុចប្រៀបធៀប | មេសូប៉ូតាមី (អ៊ីរ៉ាក់បច្ចុប្បន្ន) | អេហ្ស៊ីបបុរាណ (អាហ្វ្រិកឦសាន) |
| :--- | :--- | :--- |
| **ទន្លេសំខាន់** | **ទីគ្រីស និងអឺប្រាត (Tigris-Euphrates)** | **ទន្លេនីល (Nile River)** |
| **អក្សរសាស្ត្រ** | **អក្សររាងស្នៀត (Cuneiform)** លើបន្ទះដីឥដ្ឋ | **អក្សររូបភាព (Hieroglyphs)** លើក្រដាសដើមគក់ Papyrus |
| **ច្បាប់ & ស្ថាបត្យកម្ម** | **ក្រមច្បាប់ហាមូរ៉ាប៊ី** និងប្រាង្គហ្ស៊ីគូរ៉ាត់ | ដឹកនាំដោយ **ផារ៉ាអុង**, សាងសង់ **ពីរ៉ាមីត** និងធ្វើសពក្រៀម (Mummy) |

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** «អំណោយរបស់ទន្លេនីល» គឺសំដៅលើអរិយធម៌ **អេហ្ស៊ីបបុរាណ**។
2. **(មធ្យម):** ឆ្នាំ **២០២៦ នៃ គ.ស.** ស្ថិតក្នុងសតវត្សទី **២១** (ក្បួនរកសតវត្ស៖ ២០ + ១ = ២១); ឯឆ្នាំ **៨០២ នៃ គ.ស.** ស្ថិតក្នុងសតវត្សទី **៩**។
3. **(កម្រិតខ្ពស់):** គណនាចន្លោះឆ្នាំពី **៥៥០ មុន គ.ស.** ដល់ **៥៥០ នៃ គ.ស.**៖ $550 + 550 = 1100$ ឆ្នាំ (ត្រូវបូកចម្ងាយទាំង ២ ខាងចំណុច ០/១!)។

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ដកលេខឆ្នាំមុន គ.ស. នឹងឆ្នាំនៃ គ.ស. ជំនួសឱ្យការបូកបញ្ចូលគ្នា។
- ច្រឡំអក្សរ **Cuneiform** (មេសូប៉ូតាមី — ដីឥដ្ឋ) ជាមួយ **Hieroglyphs** (អេហ្ស៊ីប — Papyrus)។`,
    body_en: `## Ancient Mesopotamia & Egypt
Covers BCE/CE historical chronology calculations and contrasts Tigris-Euphrates (Cuneiform, Hammurabi's Code) with Nile Valley Egypt (Hieroglyphs, Pharaohs, Pyramids).`,
  },
  {
    id: "les-g7-hist-04",
    grade: 7,
    sort_order: 116,
    title_km: "អរិយធម៌ក្រិក និងរ៉ូម៉ាំងបុរាណ",
    title_en: "Classical Civilizations: Ancient Greece & Rome",
    summary_km: "ប្រជាធិបតេយ្យទីក្រុងអាតែន ស្ប៉ាតា ទស្សនវិជ្ជាក្រិក សាធារណរដ្ឋ ច្បាប់ និងវិស្វកម្មរ៉ូម៉ាំង",
    summary_en: "Athenian democracy vs Sparta, Greek philosophy & Olympics, Roman Twelve Tables law, Republic, and engineering",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-04" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ប្រៀបធៀបរដ្ឋបុរី **អាតែន (ប្រជាធិបតេយ្យ)** និង **ស្ប៉ាតា (យោធា)** នៃក្រិកបុរាណ។
- ពន្យល់ពីប្រព័ន្ធច្បាប់ វិស្វកម្ម និងការរីកធំនៃ **សាធារណរដ្ឋ-ចក្រភពរ៉ូម**។

## ២. អរិយធម៌ក្រិកបុរាណ (Ancient Greece)
- **នយោបាយ៖** ទីក្រុង **អាតែន (Athens)** បង្កើត **ប្រជាធិបតេយ្យផ្ទាល់ (Direct Democracy)** ដែលពលរដ្ឋបុរសបោះឆ្នោតដោយផ្ទាល់ ចំណែក **ស្ប៉ាតា (Sparta)** ផ្តោតលើវិន័យទាហាន។
- **បញ្ញាញាណ៖** ទស្សនវិទូ **សូក្រាត (Socrates), ប្លាតុង (Plato), អារីស្តូត (Aristotle)** កីឡា **អូឡាំពិក (Olympics)** និងប្រាង្គ Parthenon។

## ៣. អរិយធម៌រ៉ូម៉ាំងបុរាណ (Ancient Rome)
- **សាធារណរដ្ឋ (Republic):** ប្រជាជនបោះឆ្នោតជ្រើសរើសតំណាងក្នុង **ព្រឹទ្ធសភា (Senate)** មុនពេលក្លាយជា **ចក្រភព** ក្រោមអធិរាជ **អូគុស្តឹស (Augustus)**។
- **ច្បាប់ និងសំណង់៖** **ច្បាប់បន្ទះទង់ដែងទាំង ១២ (Twelve Tables)** ដែលជាគ្រឹះនៃច្បាប់ស៊ីវិលសម័យទំនើប ស្ពានបង្ហូរទឹក (Aqueducts) ផ្លូវថ្នល់ក្រាលថ្ម និងពហុកីឡដ្ឋាន **Colosseum**។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** កីឡាអូឡាំពិកដំបូងកើតចេញពីអរិយធម៌ **ក្រិកបុរាណ** ដើម្បីគោរពអាទិទេព Zeus។
2. **(មធ្យម):** តើប្រជាធិបតេយ្យអាតែនខុសពីប្រជាធិបតេយ្យតំណាងសព្វថ្ងៃយ៉ាងដូចម្តេច? អាតែនឱ្យតែ **បុរសជាពលរដ្ឋសេរី** បោះឆ្នោតផ្ទាល់ (មិនទាន់រាប់បញ្ចូលស្ត្រី ជនបរទេស និងទាសករទេ)។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីពាក្យស្លោក «គ្រប់ផ្លូវទាំងអស់នាំទៅកាន់ទីក្រុងរ៉ូម» កើតឡើង? ព្រោះរ៉ូមសាងសង់បណ្តាញផ្លូវថ្នល់ក្រាលថ្មរឹងមាំជាង ៨ ម៉ឺនគីឡូម៉ែត្រ ដើម្បី **បញ្ជូនទ័ព ប្រមូលពន្ធ និងដឹកជញ្ជូនទំនិញពាណិជ្ជកម្ម** (រួមទាំងការជួញដូរដល់កំពង់ផែអូរកែវនគរភ្នំផង!)។

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំប្រព័ន្ធដឹកនាំ **អាតែន** (ប្រជាធិបតេយ្យ) ជាមួយ **ស្ប៉ាតា** (យោធានិយម) ឬ **សាធារណរដ្ឋរ៉ូម**។`,
    body_en: `## Classical Greece & Rome
Compares Athenian direct democracy and Greek philosophy with the Roman Republic, Twelve Tables civic law, paved road network, and aqueduct engineering.`,
  },
  {
    id: "les-g7-hist-06",
    grade: 7,
    sort_order: 116.2,
    title_km: "អរិយធម៌ឥណ្ឌា និងចិនបុរាណ",
    title_en: "Ancient India & China Civilizations",
    summary_km: "វប្បធម៌ទន្លេឥណ្ឌុស ព្រហ្មញ្ញ-ពុទ្ធសាសនា លេខសូន្យ រាជវង្សចិន ខុងជឺ ផ្លូវសូត្រ និងរបកគំហើញសំខាន់ៗ",
    summary_en: "Indus civilization, Hinduism & Buddhism, Indian zero/Sanskrit, Confucianism, Silk Road, paper & Great Wall",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-06" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- រៀបរាប់ពីមរតកវិទ្យាសាស្ត្រ និងសាសនានៃ **ឥណ្ឌាបុរាណ** ដែលជះឥទ្ធិពលដល់អាស៊ីអាគ្នេយ៍។
- វិភាគទស្សនវិជ្ជា របកគំហើញ និងផ្លូវពាណិជ្ជកម្ម **ផ្លូវសូត្រ** របស់ **ចិនបុរាណ**។

## ២. អរិយធម៌ឥណ្ឌាបុរាណ (ដងទន្លេឥណ្ឌុស និងគង្គា)
- **ទីក្រុងបុរាណ៖** **ម៉ូហិនជូដារ៉ូ (Mohenjo-daro)** និង **ហារ៉ាប៉ា (Harappa)** មានប្រព័ន្ធលូទឹកក្រោមដីទំនើប។
- **សាសនា និងវប្បធម៌៖** ប្រភពនៃ **ព្រហ្មញ្ញសាសនា (Hinduism)** និង **ព្រះពុទ្ធសាសនា (Buddhism — ព្រះសមណគោតម)**។
- **វិទ្យាសាស្ត្រ៖** ការបង្កើត **លេខ ០ ដល់ ៩ (ប្រព័ន្ធគោលដប់)** និង **អក្សរសំស្ក្រឹត-បាលី** ដែលក្លាយជាឫសគល់នៃអក្សរខ្មែរ។

## ៣. អរិយធម៌ចិនបុរាណ (ដងទន្លេលឿង Hwang Ho)
- **ទស្សនវិជ្ជា៖** **ខុងជឺ (Confucianism)** សង្កត់ធ្ងន់លើ **កតញ្ញូតាធម៌ ការគោរពវិន័យ និងសីលធម៌ដឹកនាំ**។
- **របកគំហើញទាំង ៤ (Four Great Inventions)៖** **ក្រដាស (Cai Lun)**, ម៉ាស៊ីនបោះពុម្ព, ត្រីវិស័យ និងរំសេវ; បូករួមទាំងការសាងសង់ **មហាកំផែងចិន (Great Wall)** ក្នុងរាជ្យអធិរាជ ឈិន ស៊ីហ័ងទី។
- **ផ្លូវសូត្រ (Silk Road)៖** ផ្លូវគោក និងសមុទ្រភ្ជាប់ចិន-ឥណ្ឌា-អឺរ៉ុប សម្រាប់ជួញដូរសូត្រ ចានក្បឿង និងគ្រឿងទេស។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** សាសនាធំៗទាំង ២ ដែលមានដើមកំណើតនៅឥណ្ឌា គឺ **ព្រហ្មញ្ញសាសនា** និង **ព្រះពុទ្ធសាសនា**។
2. **(មធ្យម):** តើមរតកគណិតវិទ្យាដ៏ធំបំផុតពីឥណ្ឌាដែលពិភពលោកប្រើសព្វថ្ងៃគឺអ្វី? **ប្រព័ន្ធលេខគោលដប់ (០–៩)** ជាពិសេសនិមិត្តសញ្ញា **លេខសូន្យ (០)** ដែលមានកត់ត្រាលើសិលាចារឹកខ្មែរសតវត្សទី ៧ ផងដែរ (K.127 នៅសំបូរ)!
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីទើបកម្ពុជាសម័យនគរភ្នំមានទំនាក់ទំនងទាំងជាមួយឥណ្ឌា និងចិន? ព្រោះកម្ពុជាស្ថិតនៅ **ចំណុចប្រសព្វពាណិជ្ជកម្មផ្លូវសមុទ្រ** រវាងអរិយធម៌ធំទាំងពីរ។

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- គិតថាលេខ «អារ៉ាប់» កើតនៅអារ៉ាប់ — តាមពិតមានប្រភពដើមពី **ឥណ្ឌាបុរាណ** ហើយជនជាតិអារ៉ាប់នាំទៅអឺរ៉ុប។`,
    body_en: `## Ancient India & China
Explores Indus cities, Hinduism/Buddhism, base-10 numerals (zero), Confucian social ethics, Silk Road commerce, papermaking, compass, and the Great Wall.`,
  },
  {
    id: "les-g7-hist-05",
    grade: 7,
    sort_order: 117,
    title_km: "អាណាចក្រចេនឡា (៥៥០ – ៨០២ គ.ស.) និងរាជធានីសំបូរព្រៃគុក",
    title_en: "Chenla Kingdom (550 – 802 CE) & Sambor Prei Kuk",
    summary_km: "ការឡើងអំណាចនៃចេនឡា ព្រះបាទភវវរ្ម័នទី១ ឦសានវរ្ម័នទី១ និងសំណង់ប្រាសាទឥដ្ឋសំបូរព្រៃគុក",
    summary_en: "Rise of Chenla under Bhavavarman I & Isanavarman I, and brick temple architecture at Sambor Prei Kuk",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-05" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ពន្យល់ពីកត្តាដែលធ្វើឱ្យ **នគរភ្នំ** ចុះខ្សោយ និងការឡើងជំនួសដោយ **អាណាចក្រចេនឡា**។
- សិក្សាអំពីស្នាដៃស្ថាបត្យកម្ម និងនយោបាយរបស់រាជធានី **ឦសានបុរៈ (សំបូរព្រៃគុក)**។

## ២. ការរីកចម្រើននៃចេនឡា
- ចេនឡាដើមឡើយជារដ្ឋចំណុះរបស់នគរភ្នំ (នៅម្តុំចម្ប៉ាសាក់-ស្ទឹងត្រែង-ក្រចេះ) ដែលរុងរឿងតាមជើងភ្នំ និងដងទន្លេមេគង្គ។
- នៅសតវត្សទី ៦ ក្រោមការដឹកនាំរបស់ព្រះបាទ **ភវវរ្ម័នទី ១** និងប្អូនជីដូនមួយ **មហេន្ទ្រវរ្ម័ន (ចិត្រសេន)** ចេនឡាបានវាយបង្រួបបង្រួមទឹកដីនគរភ្នំបញ្ចូលគ្នា។
- ព្រះបាទ **ឦសានវរ្ម័នទី ១ (៦១៦–៦៣៥ គ.ស.)** បានបង្កើតរាជធានីដ៏រុងរឿងឈ្មោះ **ឦសានបុរៈ** (បច្ចុប្បន្ន **ប្រាសាទសំបូរព្រៃគុក ខេត្តកំពង់ធំ** — ចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO ២០១៧)។

## ៣. លក្ខណៈពិសេសនៃប្រាសាទសំបូរព្រៃគុក
- សាងសង់អំពី **ឥដ្ឋតាន់** ប្រើបាយអរុក្ខជាតិស្អិត (ស្ករត្នោត/ជ័រឈើ) លម្អដោយក្បាច់ចម្លាក់លើឥដ្ឋ និង **ផ្តែរថ្មភក់** រចនាបថរៀបរយ។
- មានប្រាង្គរាង **ប្រាំបីជ្រុង** ដ៏ល្បីល្បាញតំណាងវិមានលើឋានសួគ៌ និងជាគំរូស្ថាបត្យកម្មមុនសម័យអង្គរ។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** រាជធានីដ៏ល្បីល្បាញរបស់អាណាចក្រចេនឡានៅខេត្តកំពង់ធំគឺ **ឦសានបុរៈ (សំបូរព្រៃគុក)**។
2. **(មធ្យម):** តើសម្ភារៈសំណង់ស្នូលនៃប្រាសាទសម័យចេនឡា (សំបូរព្រៃគុក) ខុសពីប្រាសាទអង្គរវត្តដូចម្តេច? ចេនឡាសង់ពី **ឥដ្ឋ** ចំណែកអង្គរវត្តសង់ពី **ថ្មភក់ និងថ្មបាយក្រៀម**។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីអំណាចនយោបាយកម្ពុជាប្តូរពីដីសណ្តរទន្លេ (នគរភ្នំ) មកតំបន់កណ្តាលដងទន្លេសាប-ស្ទឹងសែន (ចេនឡា)? ព្រោះផ្លូវពាណិជ្ជកម្មសមុទ្រប្តូរទិសដៅតាមច្រកម៉ាឡាកា ធ្វើឱ្យ **សេដ្ឋកិច្ចផ្អែកលើកសិកម្មស្រូវ និងទឹកភ្លៀង** នៅដីគោកមានប្រៀបជាងពាណិជ្ជកម្មកំពង់ផែអូរកែវ!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំរាជធានី **វ្យាធបុរៈ** (នគរភ្នំ) ជាមួយ **ឦសានបុរៈ / សំបូរព្រៃគុក** (ចេនឡា)។
- ច្រឡំថាប្រាសាទសំបូរព្រៃគុកសាងសង់ក្នុងសម័យអង្គរ — តាមពិតវាជាស្ថាបត្យកម្ម **សម័យបុរេអង្គរ (ចេនឡា)**!`,
    body_en: `## Chenla Era & Sambor Prei Kuk (550 – 802 CE)
Traces Chenla's ascent from tributary of Funan under Bhavavarman I and Isanavarman I, establishing Isanapura (Sambor Prei Kuk) featuring UNESCO-listed brick temples.`,
  },
  {
    id: "les-g7-hist-07",
    grade: 7,
    sort_order: 117.6,
    title_km: "សង្គម វប្បធម៌ និងសិលាចារឹកកម្ពុជាសម័យបុរេអង្គរ",
    title_en: "Pre-Angkorian Society, Culture & Epigraphy",
    summary_km: "រចនាសម្ព័ន្ធសង្គម មន្ត្រីរាជការ សិលាចារឹកភាសាខ្មែរបុរាណ K.600 និងលេខសូន្យខ្មែរ K.127",
    summary_en: "Pre-Angkorian governance, agricultural life, Old Khmer inscriptions (K.600 Angkor Borei), and oldest recorded zero (K.127)",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g7-hist-07" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- យល់ដឹងពីការរស់នៅ សេដ្ឋកិច្ច និងប្រព័ន្ធគ្រប់គ្រងនៅ **សម័យបុរេអង្គរ (នគរភ្នំ + ចេនឡា)**។
- ស្គាល់តម្លៃប្រវត្តិសាស្ត្រពិភពលោកនៃ **សិលាចារឹកភាសាខ្មែរបុរាណ** និង **លេខសូន្យសំបូរ (K.127)**។

## ២. រចនាសម្ព័ន្ធសង្គម និងសេដ្ឋកិច្ចបុរេអង្គរ
- **ព្រះមហាក្សត្រ (កុរុង / វ្រះបាទ)៖** ជាមេដឹកនាំកំពូលទាំងនយោបាយ និងការពារសាសនា ជួយដោយក្រុមមន្ត្រី (**ម្រតាញ / មន្ត្រី**, **ពញា**), ព្រាហ្មណ៍បុរោហិត និងមេភូមិ (**ខ្លោញ**)។
- **សេដ្ឋកិច្ច៖** ផ្អែកលើការដាំដុះ **ស្រូវ** ការនេសាទ ការជីក **ត្រពាំង-ប្រឡាយ** (ជាមូលដ្ឋានឱ្យបារាយណ៍សម័យអង្គរ) និងផលិតកម្មកុលាលភាជន៍-គ្រឿងសំរឹទ្ធ។

## ៣. មរតកសិលាចារឹកខ្មែរបុរាណដ៏ល្បីល្បាញ
- **សិលាចារឹកអង្គរបុរី K.600 (ឆ្នាំ ៦១១ គ.ស.)៖** ជាសិលាចារឹកចាស់ជាងគេបង្អស់ដែលចារជា **ភាសាខ្មែរបុរាណ** (រួមជាមួយភាសាសំស្ក្រឹត)។
- **សិលាចារឹកត្រពាំងព្រៃ K.127 (ឆ្នាំ ៦៨៣ គ.ស. / ៦០៥ មហាសករាជ ខេត្តក្រចេះ)៖** ចារនិមិត្តសញ្ញា **ចំណុចលេខសូន្យ (០)** ដែលបញ្ជាក់ថាបុព្វបុរសខ្មែរប្រើលេខសូន្យតាំងពីសតវត្សទី ៧ (ចាស់ជាងគេមួយក្នុងលោក)!

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** សិលាចារឹក **K.600 (ឆ្នាំ ៦១១ គ.ស.)** មានសារៈសំខាន់ព្រោះវាជាសិលាចារឹកចាស់បំផុតសរសេរជា **ភាសាខ្មែរបុរាណ**។
2. **(មធ្យម):** តើសិលាចារឹក **K.127 (សំបូរ ខេត្តក្រចេះ ឆ្នាំ ៦៨៣ គ.ស.)** បង្ហាញពីស្នាដៃវិទ្យាសាស្ត្រអ្វី? ការប្រើ **លេខសូន្យ (0)** ក្នុងកាលបរិច្ឆេទ *៦០៥ មហាសករាជ* ជាភស្តុតាងប្រវត្តិសាស្ត្រលើថ្ម!
3. **(កម្រិតខ្ពស់):** តើភាសាទាំង ២ ដែលនិយមចារលើសិលាចារឹកបុរេអង្គរមានតួនាទីខុសគ្នាដូចម្តេច? **សំស្ក្រឹត** ច្រើនប្រើដើម្បី **សរសើរព្រះមហាក្សត្រ និងអាទិទេព** រីឯ **ភាសាខ្មែរបុរាណ** ប្រើសម្រាប់ **កត់ត្រាដីធ្លី បញ្ជីស្រូវ ទំនិញ និងពលករប្រាសាទ**។

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- គិតថាសិលាចារឹកខ្មែរទាំងអស់សរសេរតែភាសាសំស្ក្រឹត — ការពិតសិលាចារឹកសម័យចេនឡាមានកត់ត្រា **ភាសាខ្មែរបុរាណ** យ៉ាងសម្បូរបែបផងដែរ។`,
    body_en: `## Pre-Angkorian Culture & Epigraphy
Examines social hierarchy, hydraulic rice cultivation, and landmark inscriptions: K.600 (earliest dated Old Khmer, 611 CE) and K.127 (Sambuor zero inscription, 683 CE).`,
  },
  {
    id: "les-g7-geo-03",
    grade: 7,
    sort_order: 118,
    title_km: "ផែនទី កូអរដោនេភូមិសាស្ត្រ និងមាត្រដ្ឋានផែនទី",
    title_en: "Map Skills, Geographic Coordinates & Scale",
    summary_km: "ខ្សែស្រប (រយៈទទឹង) ខ្សែបណ្តោយ (រយៈបណ្តោយ) ទីតាំងកម្ពុជា និងការអានមាត្រដ្ឋានផែនទី",
    summary_en: "Latitude, longitude, Cambodia's geographic coordinates (10°–15°N, 102°–108°E), compass & map scale",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-03" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បែងចែក **ខ្សែស្រប (រយៈទទឹង)** និង **ខ្សែបណ្តោយ (រយៈបណ្តោយ)** លើផែនដី។
- កំណត់ទីតាំងភូមិសាស្ត្រ **ប្រទេសកម្ពុជា** និងបកស្រាយ **មាត្រដ្ឋានផែនទី**។

## ២. កូអរដោនេភូមិសាស្ត្រ (Geographic Grid)
- **រយៈទទឹង (Latitude — ខ្សែស្របផ្តេក)៖** វាស់ពី **អេក្វាទ័រ ($0^\\circ$)** ទៅជើង ($90^\\circ\\text{N}$) និងត្បូង ($90^\\circ\\text{S}$)។ កម្ពុជាស្ថិតក្នុងតំបន់ត្រូពិចចន្លោះ **$10^\\circ$ ដល់ $15^\\circ$ រយៈទទឹងខាងជើង (N)**។
- **រយៈបណ្តោយ (Longitude — ខ្សែបណ្តោយបញ្ឈរ)៖** វាស់ពីខ្សែមេរីដ្យង់ដើមគ្រីនវីច ($0^\\circ$) ទៅកើត ($180^\\circ\\text{E}$) និងលិច ($180^\\circ\\text{W}$)។ កម្ពុជាស្ថិតចន្លោះ **$102^\\circ$ ដល់ $108^\\circ$ រយៈបណ្តោយខាងកើត (E)**។

## ៣. មាត្រដ្ឋានផែនទី និងទិសទាំង ៨
- **មាត្រដ្ឋាន ($1 : S$)៖** បង្ហាញផលធៀបរវាងប្រវែងលើផែនទី និងប្រវែងពិតលើដីក្នុងខ្នាតដូចគ្នា (cm)។ ឧ. $1 : 100{,}000 \\Rightarrow 1\\text{ cm}$ លើផែនទី $= 100{,}000\\text{ cm} = 1{,}000\\text{ m} = 1\\text{ km}$ លើដី!
- **ទិសធំៗទាំង ៤៖** ជើង (N — ខាងលើផែនទី), ត្បូង (S — ខាងក្រោម), កើត (E — ខាងស្តាំ), លិច (W — ខាងឆ្វេង)។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** រាជធានីភ្នំពេញមានកូអរដោនេ $\\approx 11.55^\\circ\\text{N}, 104.92^\\circ\\text{E}$ — ស្ថិតក្នុងអឌ្ឍគោល **ខាងជើង** និង **ខាងកើត**!
2. **(មធ្យម):** មាត្រដ្ឋានផែនទី $1 : 500{,}000$ មានន័យថា $1\\text{ cm}$ លើផែនទីស្មើចម្ងាយពិតប៉ុន្មានគីឡូម៉ែត្រ? កាត់សូន្យ ៥ ខ្ទង់ ($\\div 100{,}000$) $\\Rightarrow 1\\text{ cm} =$ **៥ គីឡូម៉ែត្រ ($5\\text{ km}$)**។
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីកម្ពុជាមានអាកាសធាតុក្តៅសើមពេញមួយឆ្នាំ មិនធ្លាក់ព្រិល? ព្រោះកូអរដោនេ $10^\\circ\\text{–}15^\\circ\\text{N}$ ស្ថិតនៅក្នុង **តំបន់ត្រូពិច** ចន្លោះអេក្វាទ័រ ($0^\\circ$) និងត្រូពិចក្តៅខាងជើង ($23.5^\\circ\\text{N}$)!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំបំប្លែងខ្នាត៖ $1\\text{ km} = 1{,}000\\text{ m} = 100{,}000\\text{ cm}$ (ត្រូវលុប ០ ចំនួន **៥ ខ្ទង់** ពេលប្តូរពី $\\text{cm}$ ទៅ $\\text{km}$ មិនមែន ៣ ខ្ទង់ទេ)!`,
    body_en: `## Geographic Coordinates & Map Scale
Cambodia sits at $10^\\circ\\text{–}15^\\circ\\text{ N}$ latitude and $102^\\circ\\text{–}108^\\circ\\text{ E}$ longitude inside the tropics. A $1:100{,}000$ scale maps $1\\text{ cm}$ to $1\\text{ km}$ ($100{,}000\\text{ cm}$).`,
  },
  {
    id: "les-g7-geo-05",
    grade: 7,
    sort_order: 118.7,
    title_km: "រូបរាងផែនដី ចលនារង្វិលខ្ញាល់ និងល្វែងម៉ោងសកល (UTC)",
    title_en: "Earth Rotation, Latitudinal Zones & Global Time Zones",
    summary_km: "ចលនាផែនដីវិលជុំវិញខ្លួនឯង ល្វែងម៉ោងទាំង ២៤ ($15^\\circ$/ម៉ោង) និងល្វែងម៉ោងកម្ពុជា UTC+7",
    summary_en: "Earth's 24-hour rotation, 15° time zone intervals, global climate belts, and Cambodia's UTC+7 zone",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-05" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ពន្យល់ពីបាតុភូត **ថ្ងៃនិងយប់** និង **ល្វែងម៉ោងទាំង ២៤** ដែលកើតពីចលនារង្វិលខ្ញាល់ផែនដី។
- គណនា **ខុសគ្នានៃម៉ោង** រវាងប្រទេសកម្ពុជា (**UTC+7**) និងទីក្រុងសំខាន់ៗលើពិភពលោក។

## ២. ចលនារង្វិលខ្ញាល់ និងល្វែងម៉ោង
- ផែនដីរាងស្វ៊ែរវិលជុំវិញអ័ក្សខ្លួនឯងពី **លិចទៅកើត** ១ ជុំ ($360^\\circ$) ក្នុងរយៈពេល **២៤ ម៉ោង**។
- ដូច្នេះ៖ $\\frac{360^\\circ}{24\\text{ h}} = 15^\\circ\\text{/ម៉ោង}$ — រាល់ **១៥ ដឺក្រេ រយៈបណ្តោយ** ម៉ោងខុសគ្នា **១ ម៉ោង**!
- **វិធានបូក-ដកម៉ោង៖** ទៅខាង **កើត (+)** ម៉ោងដើរមុន (បូក); ទៅខាង **លិច (-)** ម៉ោងដើរក្រោយ (ដក)។

## ៣. តំបន់អាកាសធាតុលើផែនដីតាមរយៈទទឹង
- **តំបន់ក្តៅ (ត្រូពិច):** $23.5^\\circ\\text{S}$ ដល់ $23.5^\\circ\\text{N}$ (កម្ពុជានៅក្នុងតំបន់នេះ)
- **តំបន់បង្គួរ (Temperate):** $23.5^\\circ$ ដល់ $66.5^\\circ$ ទាំងជើង-ត្បូង (មាន ៤ រដូវ)
- **តំបន់ត្រជាក់ (Polar):** $66.5^\\circ$ ដល់ $90^\\circ$ ប៉ូលជើង-ត្បូង

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ប្រទេសកម្ពុជាប្រើល្វែងម៉ោងផ្លូវការ **UTC+7** ព្រោះរយៈបណ្តោយមធ្យម $105^\\circ\\text{E} \\div 15^\\circ = +7$!
2. **(មធ្យម):** បើនៅទីក្រុងឡុងដ៍ (**UTC+0**) ម៉ោង **08:00 ព្រឹក** តើនៅភ្នំពេញ (**UTC+7**) ម៉ោងប៉ុន្មាន? $8 + 7 =$ **15:00 (ម៉ោង ៣ រសៀល)**!
3. **(កម្រិតខ្ពស់):** ទីក្រុងតូក្យូ (**UTC+9**, ខាងកើតកម្ពុជា $2$ ម៉ោង) ម៉ោង **01:00 រំលងអធ្រាត្រ** ថ្ងៃអង្គារ។ តើនៅភ្នំពេញ (**UTC+7**) ម៉ោងប៉ុន្មាន ថ្ងៃអ្វី? ដក $2$ ម៉ោង ($01:00 - 2\\text{ h}$) $\\rightarrow$ **23:00 (ម៉ោង ១១ យប់) ថ្ងៃច័ន្ទ**!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំទិសដៅ៖ ផែនដីវិលពី **លិច $\\rightarrow$ កើត** ដូច្នេះប្រទេសខាងកើត (ដូចជប៉ុន) ឃើញថ្ងៃរះនិងម៉ោងដើរមុនកម្ពុជា ឯប្រទេសខាងលិច (អឺរ៉ុប) ឃើញថ្ងៃរះក្រោយកម្ពុជា។`,
    body_en: `## Earth Rotation & Global Time Zones
Earth rotates $360^\\circ / 24\\text{ h} = 15^\\circ$ per hour from West to East. Cambodia ($\\approx 105^\\circ\\text{E}$) lies in **UTC+7**, 7 hours ahead of London (UTC+0) and 2 hours behind Tokyo (UTC+9).`,
  },
  {
    id: "les-g7-geo-04",
    grade: 7,
    sort_order: 119,
    title_km: "មនុស្សរៀបចំដែនដី ប្រជាសាស្ត្រ និងហេដ្ឋារចនាសម្ព័ន្ធកម្ពុជា",
    title_en: "Human Geography: Population, Adaptation & Infrastructure",
    summary_km: "របាយប្រជាជនមិនស្មើគ្នានៅកម្ពុជា មនុស្សជំនះរបាំងធម្មជាតិ ផ្លូវថ្នល់ ស្ពាន និងកំពង់ផែ",
    summary_en: "Uneven population distribution across plains vs highlands, transport networks, bridges, and infrastructure adaptation",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g7-geo-04" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- វិភាគមូលហេតុភូមិសាស្ត្រដែលនាំឱ្យ **របាយប្រជាជនកម្ពុជា** កុះករនៅតំបន់ទំនាបកណ្តាល។
- ពន្យល់ពីរបៀបដែលមនុស្ស **ជំនះរបាំងធម្មជាតិ** (ទន្លេ ភ្នំ ទឹកជំនន់) តាមរយៈហេដ្ឋារចនាសម្ព័ន្ធ។

## ២. របាយប្រជាជន និងហេដ្ឋារចនាសម្ព័ន្ធ
- **ដង់ស៊ីតេប្រជាជនខ្ពស់៖** នៅរាជធានីភ្នំពេញ ខេត្តកណ្តាល ព្រៃវែង កំពង់ចាម តាកែវ និងជុំវិញបឹងទន្លេសាប ព្រោះមានដីល្បាប់មានជីជាតិ ទឹកសាបគ្រប់គ្រាន់ និងផ្លូវគមនាគមន៍ងាយស្រួល។
- **ដង់ស៊ីតេទាប៖** នៅខ្ពង់រាបឦសាន (មណ្ឌលគិរី រតនគិរី ស្ទឹងត្រែង) និងតំបន់ភ្នំក្រវាញ ដោយសារដីចំណោតខ្ពស់និងព្រៃក្រាស់។
- **ការជំនះរបាំងធម្មជាតិ៖** ការសាងសង់ **ស្ពានឆ្លងទន្លេធំៗ** (អ្នកលឿង-ត្សឹបាសា, កោះពេជ្រ-កោះនរា, គីហ្ស៊ូណា, ស្ទឹងត្រែង), ប្រព័ន្ធ **ទំនប់-ប្រឡាយធារាសាស្ត្រ**, ផ្លូវជាតិ និងកំពង់ផែសមុទ្រទឹកជ្រៅព្រះសីហនុ។

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ខេត្ត-រាជធានីដែលមានប្រជាជនរស់នៅកុះករជាងគេនៅកម្ពុជា ប្រមូលផ្តុំនៅ **តំបន់ទំនាបកណ្តាល និងជុំវិញរាជធានីភ្នំពេញ**។
2. **(មធ្យម):** តើស្ពានត្សឹបាសា (អ្នកលឿង) លើផ្លូវជាតិលេខ ១ ជួយជំនះរបាំងធម្មជាតិអ្វី? **ទន្លេមេគង្គក្រោម** ដែលពីមុនត្រូវឆ្លងកាត់ដោយសាឡាងយឺតយ៉ាវ។
3. **(កម្រិតខ្ពស់):** គណនាដង់ស៊ីតេប្រជាជនសាមញ្ញ៖ បើតំបន់មួយមានប្រជាជន $300{,}000$ នាក់លើផ្ទៃដី $2{,}000\\text{ km}^2$ តើដង់ស៊ីតេប្រជាជនស្មើប៉ុន្មាន? $\\frac{300{,}000}{2{,}000} =$ **១៥០ នាក់/គម²**!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- គិតថាប្រជាជនច្រើនគ្រប់ខេត្តស្មើគ្នា — ការពិតជាង ៨០% នៃប្រជាជនកម្ពុជារស់នៅតំបន់ **ទំនាបកណ្តាល** នៃអាងទន្លេមេគង្គ-ទន្លេសាប។`,
    body_en: `## Human Geography & Adaptation
Explores why >80% of Cambodians inhabit central alluvial floodplains and how bridges (e.g., Tsubasa/Neak Loeung, Kizuna), highways, canals, and ports overcome terrain barriers.`,
  },
  {
    id: "les-g7-eng-03",
    grade: 7,
    sort_order: 103,
    title_km: "Greetings, Introductions & Verb 'To Be'",
    title_en: "Greetings, Introductions & Verb 'To Be'",
    summary_km: "ការសួរសុខទុក្ខ ណែនាំខ្លួន ពាក្យបញ្ជាថ្នាក់រៀន និងការប្រើប្រាស់ am / is / are",
    summary_en: "Polite greetings, self-introductions, classroom English, and affirmative/negative/question 'to be'",
    xp_reward: 35,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-03" },
    body_km: `## ១. គោលបំណងសិក្សា
- សួរសុខទុក្ខ ណែនាំខ្លួន និងប្រើប្រាស់កិរិយាស័ព្ទ **to be (am / is / are)** យ៉ាងត្រឹមត្រូវ។

## ២. Meeting Friends & Classroom English
- **Greeting:** *Good morning! How are you? — I'm fine, thank you. And you?*
- **Introduction:** *My name is Sokha. I am 13 years old. I am from Kampong Cham.*
- **Classroom Instructions:** *Open your books, please. Listen carefully. Raise your hand.*

## ៣. Verb 'To Be' (am / is / are)
- **I + am ('m):** *I am a Grade 7 student.* / *I am not late.*
- **He / She / It + is ('s):** *She is our English teacher.* / *Is he from Takeo?*
- **You / We / They + are ('re):** *We are classmates.* / *They aren't absent today.*

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** *Hello, I _____ Vuthy.* (**am**)
2. **(មធ្យម):** *Bopha and Dara _____ in Grade 7B.* (**are** ព្រោះមនុស្ស ២ នាក់ = They)។
3. **(កម្រិតខ្ពស់):** ផ្គុំសំណួរពី៖ *you / Are / Battambang / from / ?* $\\rightarrow$ ***Are you from Battambang?*** (*Yes, I am.*)

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ច្រឡំ *My friends is...* (ខុស៖ *friends* ពហុវចនៈត្រូវប្រើ **are**!)។
- ឆ្លើយ *Yes, I'm.* (ខុស៖ ការឆ្លើយខ្លី *Yes, I **am**.* ហាមកាត់ជា *I'm*!)។`,
    body_en: `## Meeting Friends & Verb 'To Be'
Covers A1 greetings, classroom instructions, subject-verb agreement with am/is/are, and full short-answer rules.`,
  },
  {
    id: "les-g7-eng-04",
    grade: 7,
    sort_order: 109,
    title_km: "Home, Family, Possessives & Prepositions of Place",
    title_en: "Home, Family, Possessives & Prepositions of Place",
    summary_km: "សមាជិកគ្រួសារ បន្ទប់ផ្ទះ កម្មសិទ្ធិ (my/your/his/her, 's) និងពាក្យទីតាំង (in, on, under, next to, between)",
    summary_en: "Family vocabulary, house rooms, possessive adjectives ('my, his, her'), and spatial prepositions",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-04" },
    body_km: `## ១. គោលបំណងសិក្សា
- ប្រើពាក្យបន្ទប់ផ្ទះ កម្មសិទ្ធិ និង **Prepositions of Place** ប្រាប់ទីតាំងវត្ថុបានច្បាស់។

## ២. Home, Family & Possessives
- **Rooms:** *living room, kitchen, bedroom, bathroom, dining room, garden.*
- **Possessive Adjectives:** *I → my, You → your, He → his, She → her, We → our, They → their.*
- **Possessive 's:** *This is **Sokha's** bicycle.* (កង់របស់សុខា)

## ៣. Prepositions of Place
- **in** (ខាងក្នុង) / **on** (ខាងលើផ្ទៃប៉ះ) / **under** (ខាងក្រោម)
- **next to** (ក្បែរជាប់) / **in front of** (ខាងមុខ) / **behind** (ខាងក្រោយ) / **between A and B** (នៅចន្លោះកណ្ដាល A និង B)

## ៤. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** *The cat is sleeping _____ the table.* (នៅពីក្រោមតុ = **under**)។
2. **(មធ្យម):** *She has a pink bag. _____ bag is on the chair.* (**Her** ព្រោះម្ចាស់គឺ She)។
3. **(កម្រិតខ្ពស់):** ផ្ទះលេខ 2 ស្ថិតនៅចន្លោះផ្ទះលេខ 1 និងផ្ទះលេខ 3៖ *House 2 is **between** House 1 **and** House 3.*

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ច្រឡំ *His* (សម្រាប់ប្រុស) ជាមួយ *Her* (សម្រាប់ស្រី) ឬ *He's* (*He is*)។
- ប្រើ *between* ដោយគ្មាន *and* (*between A **and** B*)។`,
    body_en: `## Home, Possessives & Prepositions
Combines family & room terms with possessive adjectives/apostrophe-s and spatial prepositions (in, on, under, next to, between).`,
  },
  {
    id: "les-g7-eng-05",
    grade: 7,
    sort_order: 111,
    title_km: "Going to School, Frequency Adverbs & Descriptions",
    title_en: "Going to School, Frequency Adverbs & Descriptions",
    summary_km: "មធ្យោបាយធ្វើដំណើរ (by bicycle, on foot) គុណកិរិយាញឹកញាប់ (always → never) និងការពិពណ៌នាមនុស្ស",
    summary_en: "Transport phrases ('by bike, on foot'), adverb word placement, and describing clothing/appearance",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-05" },
    body_km: `## ១. គោលបំណងសិក្សា
- សួរ-ឆ្លើយពីការធ្វើដំណើរទៅសាលា និងដាក់ **Adverbs of Frequency** ត្រូវទីតាំងក្នុងល្បះ។

## ២. Transport & Adverbs of Frequency
- *How do you go to school?* — *I go **by bicycle / by bus / by motorbike**.* (ប្រយ័ត្ន៖ ដើរថ្មើរជើងប្រើ ***on foot*** មិនមែន *by foot* ទេ!)
- **Frequency Scale:** *always (100%) → usually (80%) → often (60%) → sometimes (40%) → rarely (10%) → never (0%)*
- **Rule of Placement:**
  1. ដាក់ **នៅមុខ** កិរិយាស័ព្ទទូទៅ៖ *She **always arrives** on time.*
  2. ដាក់ **នៅក្រោយ** កិរិយាស័ព្ទ *to be (am/is/are)*៖ *He **is never** late for class.*

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** *Nita walks to school. She goes _____.* (**on foot**)។
2. **(មធ្យម):** បញ្ចូល *usually*៖ *We ride bikes to school.* $\\rightarrow$ *We **usually** ride bikes to school.*
3. **(កម្រិតខ្ពស់):** បញ្ចូល *never* ឱ្យត្រូវក្បួន៖ *They are late.* $\\rightarrow$ *They **are never** late.* (ដាក់ *never* នៅក្រោយ *are* មិនមែន *never are* ទេ!)។

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- សរសេរ *by foot* ជំនួសឱ្យ ***on foot***។
- ប្រើពីរដងបដិសេធជាមួយ *never* (ខុស៖ *He doesn't never go* $\\rightarrow$ ត្រូវ៖ *He **never goes***)។`,
    body_en: `## Transport & Frequency Adverbs
Teaches by-transport vs on-foot phrasing, frequency scale placement (before main verbs, after 'to be'), and uniform/appearance vocabulary.`,
  },
  {
    id: "les-g7-eng-06",
    grade: 7,
    sort_order: 112,
    title_km: "Present Continuous vs Present Simple & Modal Can/Must",
    title_en: "Present Continuous vs Present Simple & Modals Can/Must",
    summary_km: "សកម្មភាពកំពុងធ្វើឥឡូវនេះ (is/are + V-ing) ទល់នឹងទម្លាប់ និងការប្រើប្រាស់ can (អាច) / must (ត្រូវតែ)",
    summary_en: "Contrasting ongoing actions ('right now' V-ing) against daily routines plus permission/obligation with can & must",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g7-eng-06" },
    body_km: `## ១. គោលបំណងសិក្សា
- ញែក **Present Continuous** (កំពុងធ្វើពេលនិយាយ៖ *now, right now, Look!*) ពី **Present Simple** (រាល់ថ្ងៃ៖ *every day, usually*)។
- ប្រើ **can / can't** (សមត្ថភាព/ការអនុញ្ញាត) និង **must / mustn't** (ច្បាប់វិន័យសាលា)។

## ២. Key Grammar Rules
1. **Present Continuous:** Subject + **am / is / are + Verb-ing**
   - *Look! Bopha **is reading** a science book right now.* (សកម្មភាពកំពុងកើតឡើង)
   - *Bopha **reads** a book every night.* (ទម្លាប់ប្រចាំថ្ងៃ = Present Simple)
2. **Modals (can / must + Base Verb V1):**
   - *You **must wear** a helmet.* / *Students **mustn't** cheat.* (គ្មាន *-s*, គ្មាន *to* នៅពីក្រោយ *can/must*!)
   - ***Can** I open the window, please?*

## ៣. ឧទាហរណ៍គំរូ ៣ កម្រិត
1. **(មូលដ្ឋាន):** *Listen! The birds _____ (sing) in the trees.* (**are singing** ព្រោះ *Listen!* + *birds* ពហុវចនៈ)។
2. **(មធ្យម):** *Vanna can (swims / swim / swimming) across the pool.* $\\rightarrow$ ***swim*** (ក្រោយ *can* ប្រើ V1!)។
3. **(កម្រិតខ្ពស់):** ជ្រើសកាលត្រូវ៖ *Usually I _____ (drink) tea, but today I _____ (drink) orange juice.* $\\rightarrow$ ***drink ... am drinking***!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់
- ភ្លេច *am/is/are* មុន *V-ing* (ខុស៖ *She reading now* $\\rightarrow$ ត្រូវ៖ *She **is reading** now*)។
- ដាក់ *to* ក្រោយ *can/must* (ខុស៖ *He can to swim*)។`,
    body_en: `## Present Continuous & Modals
Contrasts am/is/are + V-ing ('now') against daily habits, alongside base-verb modal structures (can/can't, must/mustn't).`,
  },
  {
    id: "les-g7-ict-03",
    grade: 7,
    sort_order: 108,
    title_km: "ការគ្រប់គ្រងឯកសារ ថតឯកសារ និងខ្នាតទំហំទិន្នន័យ",
    title_en: "File Management, Folders & Data Storage Units",
    summary_km: "ការបង្កើត-ប្តូរឈ្មោះថតឯកសារ ប្រភេទឯកសារ (.docx, .pptx, .pdf, .jpg) និងខ្នាតទំហំ Byte, KB, MB, GB",
    summary_en: "Organizing folder trees, recognizing common file extensions, and comparing KB/MB/GB capacities",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-03" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- រៀបចំ **ថតឯកសារ (Folders)** ជាថ្នាក់ៗតាមមុខវិជ្ជា ដើម្បីងាយស្រួលស្វែងរកកិច្ចការសាលា។
- ស្គាល់ **ផ្នែកបន្ថែមឯកសារ (File Extensions)** សំខាន់ៗ និងប្រៀបធៀប **KB, MB, GB**។

## ២. ថតឯកសារ និងប្រភេទឯកសារ (Files & Extensions)
- **ថតឯកសារ (Folder / Directory)៖** ដូចទូដាក់សៀវភៅ ដែលអាចបង្កើតថតរងខាងក្នុង (ឧ. **Grade 7 -> History -> Lesson1.docx**).
- **ផ្នែកបន្ថែមឯកសារទូទៅ៖**
  - **.docx / .odt** = ឯកសារអត្ថបទ (Word / LibreOffice Writer)
  - **.pptx / .odp** = ស្លាយបទបង្ហាញ (PowerPoint / Impress)
  - **.pdf** = ឯកសារសៀវភៅអានថេរ (Portable Document Format)
  - **.jpg / .png** = រូបភាព | **.mp3** = សំឡេង | **.mp4** = វីដេអូ

## ៣. ខ្នាតទំហំទិន្នន័យ (Data Storage Units)
$$1\\text{ Byte} = 8\\text{ bits}, \\quad 1\\text{ KB} = 1{,}024\\text{ Bytes}, \\quad 1\\text{ MB} = 1{,}024\\text{ KB}, \\quad 1\\text{ GB} = 1{,}024\\text{ MB}$$

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** សៀវភៅកិច្ចការ Word មានផ្នែកបន្ថែម **.docx** ឯសៀវភៅអេឡិចត្រូនិក MoEYS សម្រាប់អានមិនឱ្យកែទម្រង់មានផ្នែកបន្ថែម **.pdf**។
2. **(មធ្យម):** តើរូបភាព ១ សន្លឹក ($2\\text{ MB}$) ឬឯកសារអត្ថបទ ($500\\text{ KB}$) ធំជាង? ដោយ $2\\text{ MB} = 2{,}048\\text{ KB}$ ដូច្នេះ **$2\\text{ MB}$ ធំជាង ៤ ដង**!
3. **(កម្រិតខ្ពស់):** អង្គចងចាំ USB Flash ទំហំ $1\\text{ GB}$ ($\\approx 1{,}024\\text{ MB}$) អាចផ្ទុកឯកសារមេរៀន PDF ទំហំ $4\\text{ MB}$ បានចំនួនប៉ុន្មានច្បាប់? $\\frac{1{,}024}{4} =$ **២៥៦ ឯកសារ**!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ទុកឯកសាររាប់រយចោលលើអេក្រង់ **Desktop** គ្មានថតឯកសារ — ធ្វើឱ្យរកមិនឃើញ និងងាយលុបច្រឡំ!
- គិតថា **KB** ធំជាង **MB**៖ លំដាប់ពិតពីតូចទៅធំគឺ **Byte $\\rightarrow$ KB $\\rightarrow$ MB $\\rightarrow$ GB $\\rightarrow$ TB**។`,
    body_en: `## Files, Folders & Data Storage
Teaches tidy school folder hierarchies, core file extensions (.docx, .pptx, .pdf, .jpg, .mp4), and capacity math across KB, MB, and GB.`,
  },
  {
    id: "les-g7-ict-06",
    grade: 7,
    sort_order: 112,
    title_km: "កម្មវិធីរៀបចំអត្ថបទ (Word / Writer)៖ ទម្រង់ទំព័រ និងតារាង",
    title_en: "Word Processing (Word / Writer): Formatting & Tables",
    summary_km: "កំណត់ក្រដាស A4 ពុម្ពអក្សរខ្មែរ-អង់គ្លេស តម្រឹមជួរ បញ្ជីចំណុច តារាង និងការរក្សាទុក PDF",
    summary_en: "Configuring A4 pages, Khmer fonts/sizes, alignment, bulleted lists, inserting tables, and exporting PDFs",
    xp_reward: 35,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-06" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- រៀបចំឯកសារកិច្ចការសាលាឱ្យមានរបៀបរៀបរយក្នុង **Microsoft Word** ឬ **LibreOffice Writer**។
- ប្រើប្រាស់ **Page Setup (A4)**, **Fonts**, **Alignment**, **Lists**, និងបញ្ចូល **Table (តារាង)**។

## ២. ស្តង់ដារឯកសារសិក្សា MoEYS
- **ទំហំក្រដាស៖** **A4** ($21\\text{ cm} \\times 29.7\\text{ cm}$), រឹមទំព័រ (Margins) ជាទូទៅ $2\\text{–}2.54\\text{ cm}$។
- **ពុម្ពអក្សរខ្មែរ៖** ចំណងជើងធំប្រើ **Khmer OS Muol Light ($12\\text{–}14\\text{ pt}$)** និងខ្លឹមសារប្រើ **Khmer OS Battambang / Siemreap ($11\\text{–}12\\text{ pt}$)**!
- **ការតម្រឹមអត្ថបទ៖** ឆ្វេង (Align Left), កណ្តាល (Center — សម្រាប់ចំណងជើង), ស្តាំ (Right), ស្មើសងខាង (Justify)។

## ៣. បញ្ចូលតារាង និងរក្សាទុកឯកសារ
- បង្កើត **Table (Insert $\\rightarrow$ Table)** កំណត់ចំនួនជួរឈរ (**Columns**) និងជួរដេក (**Rows**) ឧ. កាលវិភាគសិក្សាប្រចាំសប្តាហ៍។
- **Save As (.docx ឬ Export PDF):** ប្រើ **Save** ជាប់ជានិច្ច (**Ctrl + S**) រៀងរាល់ ៥ នាទី។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** បើចង់តម្រឹមចំណងជើង «ពាក្យស្នើសុំច្បាប់ឈប់សម្រាក» ឱ្យនៅចំកណ្តាលទំព័រ ត្រូវចុចប៊ូតុង **Center (Ctrl + E)**។
2. **(មធ្យម):** កាលវិភាគសិក្សាមាន ៦ ថ្ងៃ (ច័ន្ទ–សៅរ៍) បូកជួរម៉ោង និង ៥ ម៉ោងសិក្សាបូកក្បាលតារាង។ តើត្រូវជ្រើសតារាងទំហំប៉ុន្មាន? **៧ ជួរឈរ (Columns) $\\times$ ៦ ជួរដេក (Rows)**!
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីទើបពេលផ្ញើឯកសារជូនគ្រូឬមិត្តភក្តិតាម Telegram គួរនាំចេញ (**Export**) ជា **.pdf** បន្ថែមលើ **.docx**? ព្រោះឯកសារ **.pdf** ចាក់សោទម្រង់ទំព័រ ពុម្ពអក្សរខ្មែរ និងរូបភាពឱ្យនៅដដែលលើគ្រប់ទូរស័ព្ទ!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ចុច **Spacebar** រាប់សិបដងដើម្បីរុញចំណងជើងទៅកណ្តាល ជំនួសឱ្យការប្រើ **Center Align**!
- ដាក់ទំហំអក្សរតូចពេកឬគ្មានគម្លាតបន្ទាត់ (Line Spacing) ធ្វើឱ្យជើងអក្សរខ្មែរដាច់ជាន់គ្នា។`,
    body_en: `## Word Processing & Formatting
Covers MoEYS school document standards (A4 paper, Khmer OS Muol/Battambang sizing, text alignment, table Columns × Rows, Ctrl+S saving, and PDF export).`,
  },
  {
    id: "les-g7-ict-07",
    grade: 7,
    sort_order: 113,
    title_km: "កម្មវិធីធ្វើបទបង្ហាញ (PowerPoint / Impress): រចនាស្លាយសិក្សា",
    title_en: "Presentation Design (PowerPoint / Impress)",
    summary_km: "បង្កើតស្លាយបទបង្ហាញ (Slides) ជ្រើសទំហំអក្សរ ពណ៌កម្រិតពន្លឺ រូបភាព និងគោលការណ៍បង្ហាញឱ្យទាក់ទាញ",
    summary_en: "Building clear educational slide decks, layout selection, readable 24pt+ typography, contrast, and visual aids",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-07" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បង្កើតស្លាយបទបង្ហាញ (**Microsoft PowerPoint** ឬ **LibreOffice Impress**) សម្រាប់ធ្វើរបាយការណ៍ក្រុមក្នុងថ្នាក់។
- អនុវត្តវិធាន **តិចតួចតែច្បាស់ (Less Text, Clear Visuals)** និងកម្រិតផ្ទុយពណ៌ល្អ។

## ២. ក្បួនរចនាស្លាយល្អសម្រាប់សិស្ស
- **ស្លាយទី ១ (Title Slide):** ដាក់ចំណងជើងមេរៀន ឈ្មោះក្រុម/សិស្ស និងថ្នាក់/កាលបរិច្ឆេទ។
- **ទំហំអក្សរ (Font Size):** ក្បាលស្លាយ **$32\\text{–}44\\text{ pt}$**, ចំណុចខ្លីៗលើស្លាយ **$\\ge 24\\text{ pt}$** ដើម្បីឱ្យមិត្តរួមថ្នាក់អង្គុយតុក្រោយអានច្បាស់!
- **ច្បាប់ ៦x៦ ឬ Bullet Points:** ដាក់តែ **ពាក្យគន្លឹះ ៣–៥ បន្ទាត់** ក្នុង ១ ស្លាយ រួចដាក់រូបភាព ឬគំនូសតាងពន្យល់ (កុំចម្លងកថាខណ្ឌវែងអន្លាយដាក់លើស្លាយ!)។
- **ពណ៌ (Contrast):** អក្សរខ្មៅ/ខៀវចាស់លើផ្ទៃស ឬអក្សរសលើផ្ទៃខៀវចាស់។

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** ប៊ូតុង **New Slide** ប្រើសម្រាប់បន្ថែមទំព័រស្លាយថ្មី ឯ **F5 (Slide Show)** ប្រើសម្រាប់បញ្ចាំងពេញអេក្រង់!
2. **(មធ្យម):** សិស្សម្នាក់ចម្លងអត្ថបទ ២៥ បន្ទាត់ទំហំ 10pt ដាក់ក្នុងស្លាយតែមួយ។ តើខុសក្បួនអ្វី? អក្សរតូចពេកអានមិនច្បាស់ពីតុក្រោយ និងច្រើនពេកគ្មានអ្នកចង់អាន — គួរសង្ខេបជា **៣–៤ ចំណុចគន្លឹះ** ទំហំ $\\ge 24\\text{ pt}$!
3. **(កម្រិតខ្ពស់):** តើបន្ថែមចលនា (**Animations/Transitions**) ច្រើនហួសហេតុពេកលើគ្រប់តួអក្សរមានគុណវិបត្តិអ្វី? **រំខានអារម្មណ៍អ្នកស្តាប់ និងចំណាយពេលបង្ហាញយូរ** — គួរប្រើតែចលនាសាមញ្ញតិចតួចប៉ុណ្ណោះ!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ដាក់អក្សរពណ៌លឿងលើផ្ទៃពណ៌ស — ពន្លឺស្រដៀងគ្នាធ្វើឱ្យអានមិនដាច់!
- អានតាមស្លាយគ្រប់ពាក្យដោយមិនមើលមុខមិត្តភក្តិអ្នកស្តាប់។`,
    body_en: `## Slide Presentation Design
Teaches clean slide composition: title pages, >=24pt readable text, concise key bullets + diagrams over walls of text, and strong color contrast.`,
  },
  {
    id: "les-g7-ict-04",
    grade: 7,
    sort_order: 120,
    title_km: "អ៊ីនធឺណិត កម្មវិធីរុករក និងធនធានអប់រំបើកទូលាយ (OER)",
    title_en: "Internet Browsing, Search Skills & Open Educational Resources",
    summary_km: "កម្មវិធីរុករក (Browser) វិធីស្វែងរកព័ត៌មានសិក្សា ប្រភព .gov.kh/.edu និងធនធាន MoEYS OER",
    summary_en: "Web browsers vs search engines, keyword search tips, trusted domains (.gov.kh/.edu), and MoEYS OER",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-04" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បែងចែករវាង **កម្មវិធីរុករក (Web Browser — Chrome, Firefox, Edge)** និង **ម៉ាស៊ីនស្វែងរក (Search Engine — Google Search)**។
- ស្វែងរកឯកសារសិក្សាពី **ធនធានអប់រំបើកទូលាយ (OER)** និងគេហទំព័រផ្លូវការ MoEYS។

## ២. កម្មវិធីរុករក URL និងការស្វែងរកឆ្លាតវៃ
- **URL (អាសយដ្ឋានវិបសាយ):** ឧ. **https://moeys.gov.kh** (**.gov.kh** = ក្រសួងរដ្ឋាភិបាលកម្ពុជា; **.edu** = គ្រឹះស្ថានអប់រំ; **.org** = អង្គការ)។
- **គន្លឹះស្វែងរក (Smart Search):** វាយពាក្យគន្លឹះខ្លីច្បាស់ ឧ. **"ប្រវត្តិវិទ្យា ថ្នាក់ទី៧ PDF"** ដោយដាក់សញ្ញាសម្រង់ **""** ដើម្បីរកឃ្លាដូចគ្នាទាំងស្រុង។

## ៣. ធនធានអប់រំបើកទូលាយ (Open Educational Resources — OER)
- ជាសៀវភៅ មេរៀនវីដេអូ និងលំហាត់សិក្សា **ឥតគិតថ្លៃ** ដែលអនុញ្ញាតឱ្យសិស្ស-គ្រូទាញយកមករៀននិងចែករំលែកបន្តដោយស្របច្បាប់ (ដូចគេហទំព័រ MoEYS E-Learning ឬ ScienceKH)។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** Google Chrome ឬ Mozilla Firefox គឺជា **កម្មវិធីរុករក (Web Browser)** សម្រាប់បើកមើលទំព័រវិបសាយ។
2. **(មធ្យម):** តើព័ត៌មានសុខភាពមួយណាគួរឱ្យទុកចិត្តជាង៖ គេហទំព័រក្រសួងសុខាភិបាល (**.gov.kh**) ឬបង្ហោះគ្មានប្រភពលើហ្វេសប៊ុក? **គេហទំព័រ .gov.kh** ព្រោះមានការផ្ទៀងផ្ទាត់ផ្លូវការ និងការទទួលខុសត្រូវច្បាស់!
3. **(កម្រិតខ្ពស់):** ហេតុអ្វីទើបសិស្សមិនគួរចម្លងអត្ថបទពីអ៊ីនធឺណិតទាំងដុលដាក់ជាស្នាដៃខ្លួនឯង (Plagiarism)? ព្រោះត្រូវគោរព **កម្មសិទ្ធិបញ្ញា** ដោយសង្ខេបតាមពាក្យខ្លួនឯង និងសរសេរប្រភពយោង (Citation)!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ជឿតាមព័ត៌មានក្លែងក្លាយ (Fake News) ដោយគ្រាន់តែឃើញចំណងជើងភ្ញាក់ផ្អើល មិនបានពិនិត្យកាលបរិច្ឆេទ និងប្រភពដើម!`,
    body_en: `## Internet Research & OER
Distinguishes browsers from search engines, reads domain authority (.gov.kh/.edu/.org), leverages MoEYS OER, and teaches fact-checking & proper citation.`,
  },
  {
    id: "les-g7-ict-08",
    grade: 7,
    sort_order: 121,
    title_km: "អ៊ីមែល (Email) និងមូលដ្ឋានការគិតឡូជីខលជាប្លុករូបភាព",
    title_en: "Student Email Etiquette & Visual Block Logic Puzzles",
    summary_km: "របៀបផ្ញើអ៊ីមែលត្រឹមត្រូវជូនគ្រូ ក្រមសីលធម៌ Netiquette និងលំហាត់រៀបលំដាប់ប្លុករូបភាពងាយៗ (Code.org)",
    summary_en: "Composing formal emails with Subject/Attachment, digital etiquette (Netiquette), and visual sequence puzzles",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g7-ict-08" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- ស្គាល់ផ្នែកសំខាន់ៗនៃការផ្ញើ **អ៊ីមែល (Email)** ជូនលោកគ្រូ-អ្នកគ្រូ ដោយសុភាពរាបសារ (Netiquette)។
- ហ្វឹកហាត់ **ការគិតជាជំហានឡូជីខល (Sequence & Repeat)** តាមល្បែងផ្គុំប្លុករូបភាព MoEYS (ដូច Code.org ថ្នាក់ទី ៧)។

## ២. រចនាសម្ព័ន្ធការផ្ញើអ៊ីមែលស្តង់ដារ
- **To:** អាសយដ្ឋានអ្នកទទួលផ្ទាល់ (ឧ. **sokha@school.edu.kh** — ត្រួតពិនិត្យអក្ខរាវិរុទ្ធឱ្យត្រូវ!)
- **CC (Carbon Copy):** ផ្ញើច្បាប់ចម្លងជូនអ្នកពាក់ព័ន្ធ (ឧ. ប្រធានក្រុម)
- **Subject (ប្រធានបទ):** សង្ខេបខ្លីច្បាស់ ឧ. *"កិច្ចការផ្ទះវិទ្យាសាស្ត្រ — ឈ្មោះ ដារ៉ា ថ្នាក់ 7A"* (កុំទុកទទេ!)
- **Attachment (ឯកសារភ្ជាប់ — រូបតម្បុរក្រដាស):** ភ្ជាប់ឯកសារ **.pdf / .docx** មុនចុច **Send**។

## ៣. ការគិតជាជំហានល្បែងរូបភាព (Visual Sequence & Loop Logic)
- ក្នុងកម្មវិធី MoEYS ថ្នាក់ទី ៧ (Code.org/Blockly) សិស្សអូសប្លុករូបភាពសាមញ្ញៗ ដើម្បីនាំតួអង្គដើរទៅរកគោលដៅ៖
  - **Sequence (លំដាប់)៖** *ទៅមុខ $\\rightarrow$ បត់ស្តាំ $\\rightarrow$ ទៅមុខ*។
  - **Repeat (ធ្វើឡើងវិញ)៖** ជំនួសការអូសប្លុក *«ទៅមុខ»* ៥ ដង ប្រើប្លុក **Repeat 5 times { ទៅមុខ }** ឱ្យខ្លីស្អាត!

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** រូបសញ្ញា **តម្បុរក្រដាស (Paperclip 📎)** ក្នុងកម្មវិធីអ៊ីមែល ប្រើសម្រាប់ **ភ្ជាប់ឯកសារ (Attach File)**។
2. **(មធ្យម):** តើការសរសេរអ៊ីមែលប្រើ **អក្សរធំទាំងអស់ (ALL CAPS)** មានន័យយ៉ាងដូចម្តេចក្នុងក្រមសីលធម៌អ៊ីនធឺណិត? មានន័យថា **កំពុងស្រែកខ្លាំងឬខឹងសម្បា** — មិនគួរប្រើជូនលោកគ្រូ-អ្នកគ្រូឡើយ!
3. **(កម្រិតខ្ពស់):** តួអង្គរ៉ូបូតត្រូវដើរត្រង់ **៤ ជំហាន**, បត់ស្តាំ, រួចដើរត្រង់ **៤ ជំហាន** ទៀត។ តើប្រើប្លុកធ្វើឡើងវិញ (**Repeat**) ជួយកាត់បន្ថយប្លុកប៉ុន្មាន? ពី $4+1+4 = 9$ ប្លុក នៅសល់ត្រឹមតែ **Repeat 4 + Turn Right + Repeat 4** ងាយអាន និងគ្មានកំហុស!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ភ្លេចភ្ជាប់ឯកសារ Attachment បន្ទាប់ពីសរសេរថា *"សូមពិនិត្យឯកសារភ្ជាប់"* រួចចុច Send បាត់!
- ទុកប្រអប់ **Subject** ទទេ ឬវាយអត្ថបទទាំងមូលចូលក្នុងប្រអប់ Subject។`,
    body_en: `## Student Email & Visual Logic Basics
Covers polite email composition (To/CC/Subject/Attachment, Netiquette) alongside introductory visual puzzle sequencing and simple loops (as taught in MoEYS Grade 7 Code.org lessons).`,
  },
  {
    id: "les-g7-moral-03",
    grade: 7,
    sort_order: 122,
    title_km: "ភេទ យេនឌ័រ ផ្នត់គំនិត និងការលុបបំបាត់ការរើសអើង",
    title_en: "Sex vs Gender, Stereotypes & Anti-Bullying",
    summary_km: "ភាពខុសគ្នារវាងភេទ និងយេនឌ័រ ការបំបែកផ្នត់គំនិតរើសអើង សុខភាពផ្លូវចិត្ត និងការអប់រំកុមារី",
    summary_en: "Biological sex vs gender roles, breaking stereotypes, mental wellbeing, and empowering girls' education",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-03" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- បែងចែកឱ្យច្បាស់រវាង **ភេទ (Sex — ជីវសាស្ត្រ)** និង **យេនឌ័រ (Gender — តួនាទីសង្គម)** តាម MoEYS ជំពូកទី ១។
- វិភាគផលប៉ះពាល់នៃ **ផ្នត់គំនិតរើសអើង** និងការមើលងាយ (**Bullying**) លើសុខភាពផ្លូវចិត្តយុវវ័យ។

## ២. ភេទ យេនឌ័រ និងការលុបបំបាត់ការរើសអើង
- **ភេទ (Sex)៖** លក្ខណៈជីវសាស្ត្រពីកំណើត (ប្រុស ឬស្រី — ឧ. ការបង្កើតនិងបំបៅដោះកូន)។
- **យេនឌ័រ (Gender)៖** តួនាទី និងភារកិច្ចដែលសង្គមរំពឹងទុក ដែលអាចរៀនសូត្រនិងចែករំលែកស្មើគ្នាបាន (ឧ. ទាំងស្រី ទាំងប្រុស អាចរៀន STEM ក្លាយជាវិស្វករ វេជ្ជបណ្ឌិត គ្រូបង្រៀន ឬធ្វើការងារផ្ទះដូចគ្នា)។
- **សមភាពអប់រំ៖** ការលើកកម្ពស់កុមារីឱ្យរៀនបន្តជួយលើកកម្ពស់សេដ្ឋកិច្ចគ្រួសារ និងអភិវឌ្ឍប្រទេសជាតិទាំងមូល។

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** គំនិតថា «គណិតវិទ្យាជារបស់ប្រុស ឯការដាំបាយជារបស់ស្រី» គឺជា **ផ្នត់គំនិតយេនឌ័រ (Stereotype)** មិនមែនការពិតទេ។
2. **(មធ្យម):** ក្នុងក្រុមគម្រោងសាលា គួរជ្រើសប្រធានក្រុមនិងចែកវេនសម្អាតថ្នាក់តាម **សមត្ថភាព និងវេនស្មើភាព** មិនប្រកាន់ភេទ។
3. **(កម្រិតខ្ពស់):** ពេលឃើញមិត្តភក្តិត្រូវគេចំអកមើលងាយ ត្រូវឈរគាំទ្រ នាំចេញពីហានិភ័យ និយាយលួងលោម និងរាយការណ៍ប្រាប់លោកគ្រូ-អ្នកគ្រូ!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- ច្រឡំ **យេនឌ័រ** ថាជាតួនាទីជាប់ពីកំណើតមិនអាចផ្លាស់ប្តូរ ឬគិតថាមិនរាប់បញ្ចូលបុរស។`,
    body_en: `## Gender Equity & Anti-Bullying
Clarifies biological sex versus socially learned gender roles, dismantles career stereotypes, protects mental wellbeing, and champions inclusive student empowerment.`,
  },
  {
    id: "les-g7-moral-04",
    grade: 7,
    sort_order: 123,
    title_km: "ការបោះឆ្នោត តំណាងសិស្ស និងភាពជាអ្នកដឹកនាំក្នុងសហគមន៍",
    title_en: "Class Elections, Student Leadership & Community Civics",
    summary_km: "គោលការណ៍បោះឆ្នោតសេរី-សម្ងាត់ លក្ខណសម្បត្តិអ្នកជាប់ឆ្នោត ភារកិច្ចតំណាងសិស្ស និងគណនេយ្យភាព",
    summary_en: "MoEYS Chapter 4: Free/equal/secret ballots, candidate integrity, Class Monitor duties, and accountability",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-04" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- យល់ដឹងពីនីតិវិធី **ការបោះឆ្នោតជ្រើសរើសប្រធានថ្នាក់** ប្រកបដោយភាពសេរី ស្មើភាព និងសម្ងាត់។
- កំណត់ **លក្ខណសម្បត្តិអ្នកដឹកនាំល្អ** និងភារកិច្ចរបស់តំណាងសិស្ស (MoEYS ជំពូកទី ៤)។

## ២. លក្ខណសម្បត្តិ និងភារកិច្ចអ្នកជាប់ឆ្នោត
- **បោះឆ្នោតស្តង់ដារ៖** សេរី ស្មើភាព ($1\\text{ នាក់} = 1\\text{ សំឡេង}$) សម្ងាត់ និងរាប់ដោយតម្លាភាពចំពោះមុខថ្នាក់រៀន។
- **លក្ខណសម្បត្តិប្រធានថ្នាក់ល្អ៖** ស្មោះត្រង់ យុត្តិធម៌ មិនលម្អៀង គោរពវិន័យ ពូកែសហការ និងស្តាប់មតិមិត្តគ្រប់គ្នា។
- **ភារកិច្ច៖** រៀបចំវេនសម្អាត កត់ត្រាវត្តមាន ជួយសម្របសម្រួលសំណូមពរសិស្សជូនគ្រូ និងផ្សារភ្ជាប់សាមគ្គីភាព (ទាំងអ្នកឈ្នះនិងអ្នកចាញ់សហការរួមគ្នា!)។

## ៣. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** សន្លឹកឆ្នោតសម្ងាត់ការពារសិស្សកុំឱ្យរងការគំរាមកំហែង ឬលួងលោមដោយអយុត្តិធម៌។
2. **(មធ្យម):** ក្រោយការបោះឆ្នោត ២៥–១៥ អ្នកឈ្នះដឹកនាំដោយ **ស្តាប់មតិភាគតិច** រីឯអ្នកចាញ់ **ទទួលលទ្ធផលដោយស្មារតីកីឡា និងចូលរួមអភិវឌ្ឍថ្នាក់**!
3. **(កម្រិតខ្ពស់):** ប្រសិនបើតំណាងសិស្សខកខានបំពេញភារកិច្ច ថ្នាក់រៀនមានសិទ្ធិ **ពិនិត្យវាយតម្លៃដោយសន្តិវិធី ផ្តល់មតិកែលម្អ ឬរៀបចំបោះឆ្នោតជ្រើសថ្មី** ក្រោមការណែនាំរបស់គ្រូ (គណនេយ្យភាព)!

## ៤. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- បោះឆ្នោតឱ្យអ្នកសន្យាលួចចម្លើយប្រឡង ឬចាត់ទុកប្រធានថ្នាក់ថាជាអ្នកមានអំណាចគាបសង្កត់មិត្ត។`,
    body_en: `## Class Elections & Civic Leadership
Covers free/equal/secret ballots, candidate ethics, servant leadership duties, post-election unity, and democratic accountability.`,
  },
  {
    id: "les-g7-moral-06",
    grade: 7,
    sort_order: 124,
    title_km: "ប្រពៃណី វប្បធម៌ជាតិ និងសុជីវធម៌សំពះខ្មែរ",
    title_en: "Khmer Cultural Heritage & Sompeah Greeting Etiquette",
    summary_km: "កម្រិតសំពះខ្មែរទាំង ៥ យ៉ាង សុជីវធម៌ពាក្យសម្តី ការការពារប្រាសាទបុរាណ និងតុល្យភាពវប្បធម៌ទំនើប",
    summary_en: "Mastering the Khmer Sompeah levels, polite speech, temple heritage stewardship, and preserving culture alongside equity",
    xp_reward: 35,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g7-moral-06" },
    body_km: `## ១. គោលបំណងសិក្សា (Learning Objectives)
- អនុវត្ត **សុជីវធម៌សំពះខ្មែរ** ឱ្យត្រឹមត្រូវតាមឋានៈ និងវ័យរបស់អ្នកសន្ទនា។
- ចូលរួមថែរក្សា **បេតិកភណ្ឌប្រាសាទជាតិ** និងរក្សាតម្លៃវប្បធម៌ល្អផូរផង់ទន្ទឹមនឹងការអភិវឌ្ឍសមភាពសង្គម។

## ២. កម្រិតសំពះប្រពៃណីខ្មែរ (ពីទាបទៅខ្ពស់)
1. **កម្រិតទី ១ (ដើមទ្រូង):** ជម្រាបសួរ **មិត្តភក្តិ ឬអ្នកមានវ័យប្រហាក់ប្រហែល**។
2. **កម្រិតទី ២ (ចន្លោះមាត់-ចង្កា):** ចាស់ទុំ ឬអ្នកមានតំណែងខ្ពស់ជាងបន្តិច។
3. **កម្រិតទី ៣ (ចុងច្រមុះ):** គោរព **មាតាបិតា ជីដូនជីតា និងលោកគ្រូ-អ្នកគ្រូ**។
4. **កម្រិតទី ៤ (ចិញ្ចើម/ថ្ងាស):** គោរព **ព្រះមហាក្សត្រ និងព្រះសង្ឃ** (កម្រិតទី ៥ ដល់លើថ្ងាស-ថ្វាយបង្គំព្រះរតនត្រ័យ)។

## ៣. ការថែរក្សាបេតិកភណ្ឌ និងវប្បធម៌
- ពេលទស្សនាប្រាសាទអង្គរ-សំបូរព្រៃគុក៖ ស្លៀកពាក់សុភាព មិនឡើងជាន់ថ្មផុយ មិនឆ្លាក់ឈ្មោះលើជញ្ជាំង និងមិនបោះសំរាម។
- យុវជនខ្មែរទំនើប៖ រក្សា **កតញ្ញូ សុជីវធម៌ សាមគ្គីភាព** និងកែលម្អផ្នត់គំនិតចាស់មិនសមហេតុផលដើម្បីឱ្យស្របសមភាពយេនឌ័រ។

## ៤. ឧទាហរណ៍វិភាគ ៣ កម្រិត (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
1. **(មូលដ្ឋាន):** សំពះជម្រាបសួរ **លោកគ្រូ-អ្នកគ្រូ និងមាតាបិតា** ដាក់ចុងម្រាមដៃត្រឹម **ចុងច្រមុះ**។
2. **(មធ្យម):** ពេលឃើញទេសចរឡើងជាន់លើជញ្ជាំងចម្លាក់ប្រាសាទ សិស្សគួរប្រាប់អាជ្ញាធរអភិរក្សប្រាសាទជួយណែនាំដោយសុភាព។
3. **(កម្រិតខ្ពស់):** ពាក្យខ្មែរ «ចេះពីរៀន មានពីរក» បង្រៀនឱ្យសិស្សពូកែទាំង **វិទ្យាសាស្ត្រទំនើប (STEM/ICT)** និងរក្សា **ភាពស្មោះត្រង់-ឧស្សាហ៍ព្យាយាម**!

## ៥. កំហុសដែលសិស្សឧស្សាហ៍ភ្លាត់ (Common Pitfalls)
- សំពះមិត្តភក្តិដល់ថ្ងាស ឬសំពះគ្រូ-មាតាបិតាតែត្រឹមទ្រូងដោយមិនដឹងកម្រិតប្រពៃណី។`,
    body_en: `## Khmer Cultural Etiquette & Heritage
Explains the graceful progression of Sompeah heights, respectful temple etiquette, and uniting timeless Khmer virtues with modern gender and STEM equality.`,
  },

  // ============================================================================
  // GRADE 8 — HUMANITIES, LANGUAGES & TECH
  // ============================================================================
  {
    id: "les-g8-khmer-01",
    grade: 8,
    sort_order: 101,
    title_km: "អក្សរសិល្ប៍រឿងទុំទាវ (ស្នាដៃភិក្ខុសោម ១៩១៥)",
    title_en: "Tum Teav Literature Analysis (Characters & Conflict)",
    summary_km: "វិភាគតួអង្គទុំ ទាវ នោ ម៉ឺនងួន យាយផាន់ អរជូន ទំនាស់វណ្ណៈសក្តិភូមិ-ស្នេហាស្មោះស្ម័គ្រ និងតម្លៃអប់រំ",
    summary_en: "Character & social analysis of Bhikkhu Som's 1915 masterpiece: Tum, Teav, No, Yay Phan, Meun Nguon, Orchoon, and love vs feudal power",
    xp_reward: 38,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- វិភាគលក្ខណៈសម្បត្តិនិងបុគ្គលិកលក្ខណៈនៃតួអង្គឯកនិងតួអង្គបន្ទាប់បន្សំក្នុង **រឿងទុំទាវ**។
- បកស្រាយទំនាស់ស្នូលក្នុងសង្គមខ្មែរសម័យលង្វែក (ទំនាស់វណ្ណៈ ស្នេហាស្មោះ vs អំណាចប្រាក់កាសបុណ្យសក្តិ)។

## ២. ទ្រឹស្តីស្នូល (Core Literary Analysis)
1. **សាវតារឿង៖** រឿងទុំទាវត្រូវបានកវី **ភិក្ខុសោម (ព្រះបទុមត្ថេរ សោម)** ចងក្រងជាកំណាព្យ (បទកាកគតិ, ព្រហ្មគីតិ, ពាក្យ ៧, ពំនោល) នៅឆ្នាំ **១៩១៥** ដោយយកសាច់រឿងប្រវត្តិពិតសម័យលង្វែក (ខេត្តត្បូងឃ្មុំ)។
2. **តួអង្គសំខាន់ៗ៖**
   - **ទុំ (បុរសឯក)៖** មានទេពកោសល្យស្មូតសំនៀងពីរោះល្បីល្បាញ ស្មោះត្រង់នឹងស្នេហា ប៉ុន្តែមានចិត្តឆេវឆាវខ្វះការពិចារណារួមផ្សំ (ផ្អែកលើអារម្មណ៍ជ្រុល)។
   - **ទាវ (នារីឯក)៖** នារីរូបសម្បត្តិល្អ ចេះគោរពម្តាយ ប៉ុន្តែមានជំហររឹងប៉ឹងស្នេហ៍ស្មោះមួយទល់មួយ ហ៊ានតស៊ូប្រឆាំងអាពាហ៍ពិពាហ៍បង្ខំ។
   - **យាយផាន់ (ម្តាយទាវ)៖** លោភលន់ទ្រព្យសម្បត្តិ-បុណ្យសក្តិ ប្រើសិទ្ធិអំណាចមាតា («នំមិនធំជាងនាឡិ») បំបែកគូទុំទាវ។
   - **អរជូន និងម៉ឺនងួន៖** តំណាងអភិជនអំណាចផ្តាច់ការ ប្រើតួនាទីរំលោភរាជបញ្ជាស្តេច រហូតបង្កសោកនាដកម្ម។
   - **ពេជ្រ និងនោ៖** តំណាងមិត្តភក្តិស្មោះត្រង់ស្លាប់រស់ជាមួយគ្នា។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ទុំនិងទាវជួបស្រឡាញ់គ្នាដំបូងពេលទុំទៅលក់តោកនៅខេត្តត្បូងឃ្មុំ។
- **មធ្យម៖** ទស្សនៈ «នំមិនធំជាងនាឡិ» ឆ្លុះបញ្ចាំងការកៀបសង្កត់កូនចៅដោយមិនស្តាប់ឆន្ទៈយុវជន។
- **ខ្ពស់៖** សោកនាដកម្មកើតឡើងពីហេតុ ២ ផ្នែក៖ (១) អំណាចអយុត្តិធម៌របស់យាយផាន់-អរជូន; (២) កំហុសខ្វះការអត់ធ្មត់របស់ទុំផឹកស្រាស្រវឹងភ្លេចបង្ហាញរាជសារទាន់ពេល។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាភិក្ខុសោមតែងរឿងទុំទាវក្នុងសម័យលង្វែកផ្ទាល់! សាច់រឿងមានដំណាលតាំងពីសម័យលង្វែក តែភិក្ខុសោមចងក្រងជាកម្រងកំណាព្យល្បីនៅឆ្នាំ **១៩១៥** (ដល់ជំនាន់ព្រះបាទស៊ីសុវត្ថិ)។

## ៥. តម្លៃអប់រំសង្គម (Societal Relevance)
រឿងទុំទាវអប់រំពីសិទ្ធិសម្រេចវាសនាគូជីវិតដោយការស្រឡាញ់ស្មោះ ការតស៊ូដោយសន្តិវិធី-ប្រាជ្ញា និងគ្រោះថ្នាក់នៃការរំលោភអំណាច។`,
    body_en: `## Tum Teav Literature Analysis
Bhikkhu Som's 1915 poetic masterpiece explores love, personal conscience, friend loyalty, and feudal power abuse through Tum, Teav, Yay Phan, and Orchoon.`,
  },
  {
    id: "les-g8-khmer-02",
    grade: 8,
    sort_order: 102,
    title_km: "ពាក្យកម្ចីបាលី និងសំស្ក្រឹតក្នុងភាសាខ្មែរ",
    title_en: "Pali & Sanskrit Loanword Rules in Khmer",
    summary_km: "លក្ខណៈអក្ខរាវិរុទ្ធញែកពាក្យបាលី vs សំស្ក្រឹត (ឫ ឬ ឭ ឮ, ឝ ឞ, ក្ស, រេផៈ, តំណួតជើងព្យញ្ជនៈ) និងពាក្យគូបំប្លែង",
    summary_en: "Phonological & orthographic markers separating Sanskrit (ឫ ឬ ឭ ឮ ឝ ឞ ក្ស, r-clusters) from Pali (twin consonants, no 'រ' coda)",
    xp_reward: 38,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g8-khmer-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែកលក្ខណៈសម្គាល់ជាក់លាក់រវាង **ពាក្យកម្ចីសំស្ក្រឹត (Sanskrit)** និង **ពាក្យកម្ចីបាលី (Pali)**។
- សរសេរអក្ខរាវិរុទ្ធពាក្យវិទ្យាសាស្ត្រ-រដ្ឋបាល-សាសនាខ្មែរបានត្រឹមត្រូវតាមវចនានុក្រមសម្តេច ជួន ណាត។

## ២. ទ្រឹស្តីស្នូល (Core Linguistic Rules)
1. **សញ្ញាសម្គាល់ពាក្យសំស្ក្រឹត (Sanskrit Markers)៖**
   - ប្រើស្រៈពេញតួ **ឫ, ឬ, ឭ, ឮ, ឰ, ឳ** (ឧ. *ឫស្សី/ឫទ្ធិ, ព្រឹក្ស, ពិស្ណុ*)។
   - ប្រើព្យញ្ជនៈ **ឝ, ឞ** និងព្យញ្ជនៈតម្រួត **ក្ស, ស្ត្រ, ត្រ, ស្ថ, ស្ព** (ឧ. *ក្សត្រ, វិទ្យាសាស្ត្រ, ប្រទេស, ស្ថានភាព*)។
   - មានសំឡេងព្យញ្ជនៈ **«រ»** នៅចុងឬកណ្តាលពាក្យ (*សូរ្យ, កម៌្ម/កម្ម, ធម៌, អក្សរ, វិទ្យាករ*)។
2. **សញ្ញាសម្គាល់ពាក្យបាលី (Pali Markers)៖**
   - **គ្មាន** ស្រៈ *ឫ ឬ ឭ ឮ* ឬជើង *ក្ស, ត្រ* ឡើយ; បាលីបង្រួមជើងព្យញ្ជនៈដូចគ្នា (**ព្យញ្ជនៈតម្រួតទ្វេ** ឧ. *វិជ្ជា, មិត្ត, បញ្ញា, សច្ចៈ, កម្ម*)!
   - *ប្រៀបធៀបគូសំស្ក្រឹត ↔ បាលី៖*
     - **ក្សត្រ** (សំ.) ↔ **ខត្តិយ** (បា.)
     - **វិទ្យាសាស្ត្រ** (សំ.) ↔ **វិជ្ជា / សត្ថ** (បា.)
     - **ប្រទេស** (សំ.) ↔ **បទេស** (បា.)
     - **សូរ្យ** (សំ.) ↔ **សុរិយា** (បា.)

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ពាក្យ «ភិក្ខុ, សីល, សទ្ធា, បញ្ញា» គឺជា **បាលី**; ឯ «សាស្ត្រាចារ្យ, ស្ថិតិ, ក្រសួង, ប្រសាទ» គឺជា **សំស្ក្រឹត**។
- **មធ្យម៖** ពាក្យ «ធម៌» យករូប «រ + ម» ពីសំស្ក្រឹត (*ធម៌្ម*), រីឯ «ធម្ម» (ធម្មតា, ធម្មជាតិ) យកពីបាលី (*ធម្ម*)!
- **ខ្ពស់៖** ខ្មែររួមបញ្ចូលទាំងបាលី-សំស្ក្រឹតបង្កើតពាក្យបច្ចេកទេសសម័យថ្មី (ឧ. *រថយន្ត, ទូរស័ព្ទ, ជីវវិទ្យា, ភូមិវិទ្យា*)!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំសរសេរ *«វិជ្ជាសាស្ត្រ»* (បាលី+សំស្ក្រឹតលាយខុសទម្រង់)! ត្រូវសរសេរ **«វិទ្យាសាស្ត្រ»** (សំស្ក្រឹតសុទ្ធ)!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ស្គាល់ឫសពាក្យបាលី-សំស្ក្រឹតជួយឱ្យសិស្សសរសេរអក្ខរាវិរុទ្ធផ្លូវការត្រឹមត្រូវ និងទាយន័យពាក្យបច្ចេកទេសវិទ្យាសាស្ត្រថ្មីៗបានរហ័ស!`,
    body_en: `## Pali & Sanskrit Loanword Rules
Sanskrit keeps r-clusters and special vowels (ឫ ឬ ឭ ឮ ក្ស ស្ត្រ), whereas Pali assimilates clusters into geminate consonants (ជ្ជ ត្ត ញ្ញ ម៌→ម្ម).`,
  },
  {
    id: "les-g8-hist-01",
    grade: 8,
    sort_order: 103,
    title_km: "រជ្ជកាលព្រះបាទសូរ្យវរ្ម័នទី ២ និងស្ថាបត្យកម្មអង្គរវត្ត",
    title_en: "Suryavarman II, Angkor Wat & Hydraulic Mastery",
    summary_km: "ការពង្រីកវិសាលភាពចក្រភពខ្មែរ (១១១៣–១១៥០) ប្លង់ប្រាសាទអង្គរវត្តឧទ្ទិសព្រះវិស្ណុ និងបារាយណ៍ធារាសាស្ត្រ",
    summary_en: "King Suryavarman II (1113–1150 CE), Angkor Wat's Mount Meru plan facing west to Vishnu, bas-reliefs, and baray irrigation",
    xp_reward: 38,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- វិភាគតួនាទីនយោបាយ-វប្បធម៌នៃរជ្ជកាល **ព្រះបាទសូរ្យវរ្ម័នទី ២ (គ.ស. ១១១៣–១១៥០)**។
- បកស្រាយនិមិត្តសញ្ញាស្ថាបត្យកម្មនិងបច្ចេកទេសធារាសាស្ត្រនៃប្រាសាទ **អង្គរវត្ត**។

## ២. ទ្រឹស្តីស្នូល (Core Historical Analysis)
1. **ការបង្រួបបង្រួមនិងការពង្រីកទឹកដី៖** ក្រោយទទួលជ័យជម្នះបង្រួបបង្រួមអំណាចក្នុងប្រទេស ព្រះបាទសូរ្យវរ្ម័នទី ២ បានស្ថាបនាស្ថិរភាពផ្ទៃក្នុង និងពង្រីកទំនាក់ទំនងការទូតដល់ចក្រភពសុង (Song China)។
2. **និមិត្តសញ្ញាចក្រវាលនៅអង្គរវត្ត៖**
   - ឧទ្ទិសថ្វាយ **ព្រះវិស្ណុ (ព្រាហ្មណ៍សាសនា)** ទើបខ្លោងទ្វារធំ **បែរមុខទៅទិសខាងលិច** (ខុសពីប្រាសាទភាគច្រើនដែលបែរទៅកើត)។
   - កំពូលប្រាង្គទាំង **៥** តំណាងឱ្យកំពូល **ភ្នំព្រះសុមេរុ**; គូទឹកជុំវិញតំណាងឱ្យមហាសមុទ្រចក្រវាល; កំពែងជាជួរភ្នំ។
   - **ចម្លាក់លៀន (Bas-reliefs)** រាប់គីឡូម៉ែត្របង្ហាញទេវកថា (*កូរសមុទ្រទឹកដោះ*, *រាមកេរ្តិ៍*) និងក្បួនព្យុហយាត្រាទ័ពខ្មែរ។
3. **បច្ចេកវិទ្យាធារាសាស្ត្រ (Hydraulic City)៖** បារាយណ៍ខាងលិច-ខាងកើតស្តុកទឹកភ្លៀងរាប់លានម៉ែត្រគូប ធានាស្រូវដល់ទៅ **២–៣ ដង/ឆ្នាំ** ទ្រទ្រង់ប្រជាជនអង្គរជិត ១ លាននាក់!

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** អង្គរវត្តសាងសង់ពីថ្មភក់ភ្នំគូលែន (ដឹកតាមផ្លូវទឹក-ស្ទឹងសៀមរាប) និងថ្មបាយក្រៀមជាគ្រឹះ។
- **មធ្យម៖** អង្គរវត្តមានគូទឹកជ្រៅមិនត្រឹមតំណាងមហាសមុទ្រទេ តែជួយរក្សាសំណើមដីខ្សាច់ក្រោមគ្រឹះប្រាសាទកុំឱ្យស្រុត!
- **ខ្ពស់៖** សម្រស់ស្ថាបត្យកម្មអង្គរវត្តក្រោយមកត្រូវព្រះរាជាខ្មែរថែរក្សាប្រែជាវត្តពុទ្ធសាសនាបន្តឥតដាច់មកទល់សព្វថ្ងៃ (ទើបសភាពល្អប្រណិតជាងប្រាសាទដទៃ)។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំអ្នកកសាងអង្គរវត្ត (សូរ្យវរ្ម័នទី ២ — ព្រាហ្មណ៍ព្រះវិស្ណុ, សតវត្សទី ១២) ជាមួយអ្នកកសាងបាយ័ន/អង្គរធំ (**ជ័យវរ្ម័នទី ៧** — ពុទ្ធសាសនាមហាយាន, ចុងសតវត្សទី ១២–ដើមទី ១៣)!

## ៥. តម្លៃបច្ចុប្បន្ន (Modern Relevance)
អង្គរវត្តជានិមិត្តរូបជាតិលើទង់ជាតិកម្ពុជា និងជាបេតិកភណ្ឌពិភពលោក UNESCO (ចុះបញ្ជីឆ្នាំ ១៩៩២)។`,
    body_en: `## Suryavarman II & Angkor Wat
Built in the early 12th century (1113–1150 CE), Angkor Wat faces west toward Vishnu, symbolizes Mount Meru, and was sustained by baray hydraulics.`,
  },
  {
    id: "les-g8-hist-02",
    grade: 8,
    sort_order: 104,
    title_km: "ព្រះបាទជ័យវរ្ម័នទី ២ និងការកកើតចក្រភពអង្គរ (៨០២ គ.ស.)",
    title_en: "Jayavarman II & Angkor Empire Foundation (802 CE)",
    summary_km: "ការបង្រួបបង្រួមចេនឡាបែកបាក់ ពិធីទេវរាជលើភ្នំមហិន្ទ្របព៌ត (ភ្នំគូលែន ៨០២) និងការប្រកាសឯករាជ្យពីជ្វា",
    summary_en: "Reuniting fragmented Chenla, liberating Cambodia from Javanese suzerainty, and the 802 CE Devaraja coronation on Phnom Kulen",
    xp_reward: 38,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g8-hist-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពណ៌នាស្ថានភាពបែកបាក់ចុងសម័យចេនឡា (ចេនឡាដីគោក-ទឹកលិច) និងការត្រឡប់មកវិញនៃ **ព្រះបាទជ័យវរ្ម័នទី ២**។
- វិភាគអត្ថន័យប្រវត្តិសាស្ត្រនៃ **ពិធីទេវរាជ ឆ្នាំ ៨០២ គ.ស.** លើភ្នំគូលែន។

## ២. ទ្រឹស្តីស្នូល (Core Historical Analysis)
1. **បរិបទមុនឆ្នាំ ៨០២៖** ចេនឡាបែកខ្ញែកជានគរតូចៗ ហើយនគរខ្លះនៅចេនឡាទឹកលិចរងការត្រួតត្រាពីរាជវង្ស **សៃលេន្ទ្រានៅជ្វា (Java)**។
2. **ព្រះបាទជ័យវរ្ម័នទី ២ និងការបង្រួបបង្រួម៖** ព្រះអង្គចាប់ផ្តើមពីកម្ពុជាភាគខាងកើត (ឥន្ទ្របុរៈ) ផ្លាស់ទីឆ្ពោះទៅកំពង់ចាម-កំពង់ធំ រហូតដល់តំបន់សៀមរាប (ហរិហរាល័យ / រលួស)។
3. **ពិធីទេវរាជលើភ្នំមហិន្ទ្របព៌ត (ភ្នំគូលែន គ.ស. ៨០២)៖**
   - ដោយមានព្រាហ្មណ៍បុរោហិត **សិវកៃវល្យ (Sivakaivalya)** (កំណត់ត្រាសិលាចារឹកស្តុកកក់ធំ) ប្រារព្ធពិធីព្រះអង្គប្រកាសជា **ចក្រវរ្តិន (Chakravartin)** ឯករាជ្យពេញលេញ លែងចំណុះជ្វាទៀត!
   - អំណាចសាសនា និងនយោបាយផ្សារភ្ជាប់តាមគំនិត **ទេវរាជ (Devaraja)** រួមបង្រួបបង្រួមរដ្ឋតូចៗជាអាណាចក្ររឹងមាំ។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ឆ្នាំ **៨០២ គ.ស.** ត្រូវចាត់ទុកជាឆ្នាំចាប់ផ្តើមផ្លូវការនៃ **សម័យអង្គរ**។
- **មធ្យម៖** ភស្តុតាងសំខាន់បំផុតអំពីឆ្នាំ ៨០២ បានមកពី **សិលាចារឹកស្តុកកក់ធំ (Sdok Kak Thom, ឆ្នាំ ១០៥២)**!
- **ខ្ពស់៖** ការផ្លាស់ប្តូររាជធានីជាបន្តបន្ទាប់ជុំវិញបឹងទន្លេសាប (អមរេន្ទ្របុរៈ → មហិន្ទ្របព៌ត → ហរិហរាល័យ) បង្ហាញយុទ្ធសាស្ត្រពង្រីកដែនដីនិងការពារសន្តិសុខ។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាជ័យវរ្ម័នទី ២ កសាងប្រាសាទអង្គរវត្ត! អត់ទេ! ព្រះអង្គស្ថាបនាទីក្រុងដំបូងនៅភ្នំគូលែន និងរលួស (ហរិហរាល័យ), រីឯអង្គរវត្តកសាង ៣០០ ឆ្នាំក្រោយដោយសូរ្យវរ្ម័នទី ២!

## ៥. តម្លៃបច្ចុប្បន្ន (Modern Relevance)
ការបង្រួបបង្រួមជាតិ ឯករាជ្យភាព និងសាមគ្គីភាពផ្ទៃក្នុងជាមូលដ្ឋានគ្រឹះដែលធ្វើឱ្យអរិយធម៌អង្គរឈានដល់កម្រិតកំពូល។`,
    body_en: `## Jayavarman II & 802 CE Unification
Following Chenla's fragmentation under Javanese sway, Jayavarman II celebrated the 802 CE Devaraja ritual on Phnom Kulen, inaugurating the Angkor Empire.`,
  },
  {
    id: "les-g8-geo-01",
    grade: 8,
    sort_order: 104,
    title_km: "អាកាសធាតុខ្យល់មូសុង និងរបបទឹកភ្លៀងនៅកម្ពុជា",
    title_en: "Monsoon Climate & Precipitation in Cambodia",
    summary_km: "ខ្យល់មូសុងនិរតី (ឧសភា–តុលា) និងឦសាន (វិច្ឆិកា–មេសា) តំបន់ភ្លៀងច្រើន-តិច និងឥទ្ធិពលស្រមោលភ្នំ",
    summary_en: "Southwest wet monsoon (75–85% rain) vs Northeast dry monsoon, coastal Koh Kong maxima vs rain-shadow plains",
    xp_reward: 38,
    estimated_minutes: 18,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ពន្យល់ទិសដៅនិងលក្ខណៈនៃ **ខ្យល់មូសុងទាំង ២ រដូវ** នៅប្រទេសកម្ពុជា។
- ប្រៀបធៀបកម្រិតទឹកភ្លៀងប្រចាំឆ្នាំរវាងតំបន់ឆ្នេរសមុទ្រនិងវាលទំនាបកណ្តាល។

## ២. ទ្រឹស្តីស្នូល (Core Geographic Analysis)
1. **ខ្យល់មូសុងនិរតី (Southwest Monsoon — ឧសភា ដល់ តុលា)៖**
   - បក់ពីទិសនិរតីឆ្លងកាត់មហាសមុទ្រឥណ្ឌានិងឈូងសមុទ្រថៃ នាំសំណើមពេញផ្ទៃមេឃ។
   - ផ្តល់ទឹកភ្លៀង **៧៥–៨៥% នៃទឹកភ្លៀងប្រចាំឆ្នាំ** បង្កើតរដូវវស្សា និងនាំទឹកហូរបញ្ច្រាសចូលបឹងទន្លេសាប។
2. **ខ្យល់មូសុងឦសាន (Northeast Monsoon — វិច្ឆិកា ដល់ មេសា)៖**
   - បក់ពីទិសឦសានចុះពីផ្ទៃដីគោកអាស៊ី (ចិន-ស៊ីបេរី) មានសភាព **ស្ងួត** នាំឱ្យខែធ្នូ–មករាត្រជាក់ស្រួល ហើយខែមីនា–មេសាក្តៅហួតហែង។
3. **ឥទ្ធិពលសណ្ឋានដីលើភ្លៀង៖** ជួរភ្នំក្រវាញ-ដំរីទប់ពពកមូសុងនិរតី ⇒ ខេត្ត **កោះកុង-ព្រះសីហនុ-កំពត** មានភ្លៀងច្រើនបំផុត ($>3\\,000\\text{–}4\\,000\\text{ mm/ឆ្នាំ}$); រីឯ **កំពង់ស្ពឺ-តាកែវ** នៅខាងក្រោយភ្នំ (Rain Shadow) ទទួលភ្លៀងតិចជាង ($\\sim 1\\,100\\text{–}1\\,300\\text{ mm/ឆ្នាំ}$)!

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** កម្ពុជាស្ថិតក្នុងតំបន់អាកាសធាតុ **ត្រូពិចមូសុង (Tropical Monsoon)** សីតុណ្ហភាពមធ្យម $27\\text{–}28^\\circ\\text{C}$។
- **មធ្យម៖** កូនរដូវប្រាំងខ្លី (Little Dry Season) កើតឡើងនៅចុងខែកក្កដា–ដើមខែសីហា ជួនកាលប៉ះពាល់សំណាបស្រូវវស្សា។
- **ខ្ពស់៖** ជម្រាលភ្នំបែរមុខទៅសមុទ្រ (Windward Slope នៅកោះកុង) ទទួលភ្លៀងច្រើនជាងផ្នែកខាងក្នុងភ្នំ (Leeward Rain Shadow នៅកំពង់ស្ពឺ) ដល់ទៅ ៣ ដង!

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- ច្រឡំទិសបក់ខ្យល់មូសុង! **មូសុងនិរតី** = បក់ *មកពី* និរតី (សមុទ្រ → សើម); **មូសុងឦសាន** = បក់ *មកពី* ឦសាន (ដីគោក → ស្ងួត)!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ប្រតិទិនកសិកម្ម បុណ្យច្រត់ព្រះនង្គ័ល (ដើមវស្សា) និងបុណ្យអុំទូក (ទឹកស្រកចេញពីទន្លេសាប) ផ្សារភ្ជាប់ដោយផ្ទាល់នឹងចង្វាក់មូសុងទាំងពីរ។`,
    body_en: `## Cambodia's Monsoon Climate
Tropical SW monsoons (May–Oct) bring 75–85% of rainfall, peaking >3,000 mm in coastal Koh Kong, while NE monsoons (Nov–Apr) bring dry seasonal conditions.`,
  },
  {
    id: "les-g8-geo-02",
    grade: 8,
    sort_order: 106,
    title_km: "កសិកម្មកម្ពុជា ដំណាំស្រូវ និងប្រព័ន្ធធារាសាស្ត្រ",
    title_en: "Cambodian Agriculture, Paddy Cultivation & Irrigation",
    summary_km: "ស្រូវវស្សា (ផ្ការំដួល) ស្រូវប្រាំង ទំនើបកម្មគ្រឿងយន្ត-ជីវសាស្ត្រ និងបណ្តាញប្រឡាយទំនប់ស្តុកទឹកកម្ពុជា",
    summary_en: "Wet-season aromatic Phka Rumduol vs high-yield irrigated dry-season paddy, mechanization, and national canal networks",
    xp_reward: 38,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g8-geo-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បែងចែក **ស្រូវវស្សា**, **ស្រូវប្រាំង** និង **ស្រូវឡើងទឹក** នៅប្រទេសកម្ពុជា។
- វិភាគតួនាទីនៃ **ប្រព័ន្ធធារាសាស្ត្រ និងទំនើបកម្មកសិកម្ម** ក្នុងការធានាសន្តិសុខស្បៀងនិងនាំចេញអង្ករ។

## ២. ទ្រឹស្តីស្នូល (Core Geographic Analysis)
1. **ប្រភេទដំណាំស្រូវសំខាន់ៗ៖**
   - **ស្រូវវស្សា (Wet-Season Rice)៖** ដាំខែឧសភា–ធ្នូ ពឹងផ្អែកទឹកភ្លៀងមូសុង គ្របដណ្តប់ផ្ទៃដី $\\sim 75\\text{–}80\\%$។ ពូជល្បីប្រកាន់រដូវគុណភាពខ្ពស់ពិភពលោកគឺ **ផ្ការំដួល (Phka Rumduol)** និងសែនក្រអូប។
   - **ស្រូវប្រាំង (Dry-Season Rice)៖** ដាំនៅទំនាបលិចទឹករដូវស្រក (វិច្ឆិកា–មេសា) ប្រើ **ពូជស្រូវស្រាល (IR / មិនប្រកាន់រដូវ, ៩០–១០០ ថ្ងៃ)** និងប្រព័ន្ធធារាសាស្ត្រ ទទួលទិន្នផលខ្ពស់ ($4.5\\text{–}6\\text{ តោន/ហិកតា}$)!
2. **បណ្តាញធារាសាស្ត្រ និងទំនើបកម្ម៖**
   - ស្ថានីយបូមទឹក ប្រឡាយមេ-រង ទំនប់ស្ទាក់ទឹក (ដូចទំនប់ ១ មករា កំពង់ធំ, តំបន់បាត់ដំបង-ព្រៃវែង-តាកែវ) ជួយកាត់បន្ថយហានិភ័យរាំងស្ងួត។
   - ប្រើត្រាក់ទ័រ ម៉ាស៊ីនព្រោះ ម៉ាស៊ីនច្រូតកាត់ (Combine Harvesters) និងជីកសិកម្មត្រឹមត្រូវ។

## ៣. ឧទាហរណ៍វិភាគ (មូលដ្ឋាន → មធ្យម → ខ្ពស់)
- **មូលដ្ឋាន៖** ខេត្ត **បាត់ដំបង, ព្រៃវែង, តាកែវ, កំពង់ធំ** ត្រូវបានគេស្គាល់ថាជា «ជង្រុកស្រូវ» របស់កម្ពុជា។
- **មធ្យម៖** ប្រសិនបើដី $5\\text{ ហិកតា}$ ផ្តល់ទិន្នផល $4.2\\text{ តោន/ហិកតា}$, ផលស្រូវសរុប $= 21\\text{ តោន}$!
- **ខ្ពស់៖** អង្ករ **ផ្ការំដួល** កម្ពុជាឈ្នះពានរង្វាន់ **អង្ករល្អដាច់គេលើពិភពលោក (World's Best Rice)** ច្រើនសម័យកាល ជួយបង្កើនតម្លៃនាំចេញ។

## ៤. កំហុសញឹកញាប់ (Common Pitfalls)
- គិតថាស្រូវវស្សាមានទិន្នផល/ហិកតាខ្ពស់ជាងស្រូវប្រាំង! ផ្ទុយទៅវិញ **ស្រូវប្រាំង** មានពន្លឺថ្ងៃច្រើននិងគ្រប់គ្រងទឹកបានល្អ ទើបផ្តល់ទិន្នផល/ហិកតាខ្ពស់ជាង (តែស្រូវវស្សាផ្ការំដួលមានក្លិនក្រអូបតម្លៃថ្លៃ)។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
បន្ថែមលើស្រូវ ដំណាំកសិ-ឧស្សាហកម្ម (ស្វាយចន្ទី កៅស៊ូ ដំឡូងមី ម្រេចកំពត GI) កំពុងពង្រីកចំណូលកសិករខ្មែរ។`,
    body_en: `## Cambodian Paddy Agriculture & Irrigation
Wet-season rice (~80% area, world-awarded Phka Rumduol) pairs with high-yield irrigated dry-season crops (~90-day maturity) powered by modern canals and combine mechanization.`,
  },
  {
    id: "les-g8-eng-01",
    grade: 8,
    sort_order: 105,
    title_km: "កាលអតីតកាលធម្មតា និងរឿងនិទានដំណើរកម្សាន្ត (Past Simple)",
    title_en: "Past Simple Tense & Cambodian Travel Narratives",
    summary_km: "MoEYS Units 4–6 (Family Visit, Homecoming, Travelling to Grandma's) ៖ កិរិយាសព្ទ -ed និងមិនទៀងទាត់ ល្បះបដិសេធ និងសំណួរ",
    summary_en: "MoEYS Units 4–6: Regular -ed & irregular past verbs, didn't + V1 negatives, Did...? questions, and time markers",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Units 4–6)
- ប្រើប្រាស់ **Past Simple** ដើម្បីរៀបរាប់សកម្មភាពបានបញ្ចប់ទាំងស្រុងនៅពេលអតីតកាល (ឧ. ទៅលេងផ្ទះជីដូននៅស្រុកកំណើត)។
- បំបែកកិរិយាសព្ទ **Regular ('-ed')** និង **Irregular ('V2')** ព្រមទាំងបង្កើតល្បះបដិសេធ ('didn't + V1') និងសំណួរ ('Did + S + V1?')។

## ២. ក្បួនវេយ្យាករណ៍ស្នូល (Core Rules)
1. **Regular Verbs (+ '-ed' / '-d' / '-ied'):**
   - *visit $\\rightarrow$ visited*, *travel $\\rightarrow$ travelled*, *study $\\rightarrow$ studied*, *arrive $\\rightarrow$ arrived*
2. **Essential MoEYS Grade 8 Irregular Verbs ('V1' $\\rightarrow$ 'V2'):**
   - *go $\\rightarrow$ went*, *see $\\rightarrow$ saw*, *eat $\\rightarrow$ ate*, *take $\\rightarrow$ took*, *buy $\\rightarrow$ bought*, *come $\\rightarrow$ came*, *give $\\rightarrow$ gave*, *write $\\rightarrow$ wrote*, *be $\\rightarrow$ was / were*.
3. **ទម្រង់បដិសេធ និងសំណួរ (ប្រើកិរិយាសព្ទដើម 'V1' ជានិច្ច!):**
   - **Negative:** $\\text{S} + \\text{did not (didn't)} + \\mathbf{V_1}$ (*"We didn't go to Siem Reap last month."*)
   - **Question:** $\\text{Did} + \\text{S} + \\mathbf{V_1}?$ (*"Did Dara visit his grandmother yesterday?"*)
   - **Be-verb:** មិនប្រើ 'did' ទេ! ប្រើ 'was/wasn't' (I/He/She/It) និង 'were/weren't' (You/We/They)។
4. **ពាក្យប្រាប់ពេល (Time Markers):** *yesterday, last night/week/Pchum Ben, two days ago, in 2022*។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** *"Last Sunday, Vanna **visited** his grandparents in Kampot."* (កិរិយាសព្ទទៀងទាត់ 'visit + ed')
- **Medium:** *"They **took** a bus to Takeo and **ate** fresh palm fruit, but they **didn't stay** overnight."* ('took'/'ate' ជា V2; ក្រោយ 'didn't' ប្រើ 'stay' ជា V1)
- **Advanced (Time Clause):** *"When Sophea **was** a child, her family **went** home every Khmer New Year and **bought** sweets for the pagoda."*

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ខុស:** ❌ *"Did she **went** to school?"* ឬ *"I didn't **saw** him."* (ដាក់ V2 ក្រោយ did/didn't) $\\rightarrow$ **ត្រូវ:** ✅ *"Did she **go** to school?"* / *"I didn't **see** him."*
- **ខុស:** ❌ *"They didn't **was** happy."* $\\rightarrow$ **ត្រូវ:** ✅ *"They **weren't** happy."*

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Cambodian Context)
ប្រើសម្រាប់សរសេរប្រវត្តិរូបសង្ខេប កំណត់ហេតុធ្វើដំណើរក្នុងព្រះរាជាណាចក្រកម្ពុជា និងការសង្ខេបព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រ។`,
    body_en: `## Past Simple Tense & Travel Narratives (MoEYS Units 4–6)
Covers regular -ed and essential irregular verbs (go/went, take/took, eat/ate, was/were), restoring base V1 after did/didn't in questions and negatives.`,
  },
  {
    id: "les-g8-eng-02",
    grade: 8,
    sort_order: 108,
    title_km: "កិរិយាសព្ទជំនួយ ៖ សមត្ថភាព ច្បាប់ និងដំបូន្មានសុខភាព (Modals)",
    title_en: "Modal Auxiliaries: Can, Must, Have to & Should",
    summary_km: "MoEYS Units 8, 10–11 (Helping Family, Advice on How to Stay Well, Sports) ៖ ការផ្តល់ដំបូន្មាន កាតព្វកិច្ច និងការហាមឃាត់",
    summary_en: "MoEYS Units 8, 10–11: Expressing ability (can), personal & external obligation (must/have to), prohibition (mustn't), and health advice (should)",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g8-eng-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Units 8, 10–11)
- បែងចែកអត្ថន័យរវាង **should / shouldn't** (ដំបូន្មានសុខភាព) **must / mustn't** (បញ្ជាដាច់ខាត/ហាមឃាត់) **have to / don't have to** (កាតព្វកិច្ច/មិនចាំបាច់) និង **can / can't** (សមត្ថភាព/ការអនុញ្ញាត)។

## ២. ក្បួនមូលដ្ឋាន Modal Verbs
$$\\text{Subject} + \\text{Modal (can / must / should)} + \\mathbf{V_1\\text{ (bare infinitive)}}$$
*(ចំណាំ៖ មិនថែម '-s', មិនដាក់ 'to' ក្រោយ can/must/should, មិនប្រើ 'do/does' ក្នុងសំណួរ)*
1. **Should / Shouldn't (ដំបូន្មាន — Unit 10 Stay Well):**
   - *"You **should wash** your hands before meals and **shouldn't drink** unboiled water."*
2. **Must vs. Have to (កាតព្វកិច្ច vs ច្បាប់ខាងក្រៅ):**
   - **Must:** កាតព្វកិច្ចខ្លាំង/បញ្ជាផ្ទាល់ខ្លួន (*"Players **must respect** the referee."*).
   - **Mustn't (Must not):** **ហាមឃាត់ដាច់ខាត!** (*"You **mustn't litter** in the schoolyard."*).
   - **Have to / Don't have to:** ច្បាប់សាលា ឬគ្មានការចាំបាច់ (*"We **have to wear** helmets."* vs *"On Sunday, students **don't have to go** to school."*).
3. **Can / Can't (សមត្ថភាព និងកីឡា — Unit 11):**
   - *"Sokha **can play** volleyball well, and **can** you help your parents wash dishes?"*

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** *"Bopha has a fever; she **should see** a doctor."* (ដំបូន្មាន)
- **Medium:** *"Motorcyclists **must wear** a helmet, and drivers **mustn't** run red lights."* (ច្បាប់ និងការហាមឃាត់)
- **Advanced (Mustn't vs Don't have to):** *"You **don't have to** bring snacks (មានគេរៀបចំរួចហើយ), but you **mustn't** arrive late (ហាមមកយឺតដាច់ខាត)!"*

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ខុស:** ❌ *"He **shoulds** to sleep early."* $\\rightarrow$ **ត្រូវ:** ✅ *"He **should** sleep early."* (Modal គ្មាន '-s' និងគ្មាន 'to')
- **ច្រឡំអត្ថន័យ:** 'don't have to' = មិនបាច់ធ្វើក៏បាន (Optional); ឯ 'mustn't' = ហាមធ្វើដាច់ខាត (Forbidden)!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Real-World Application)
ប្រើប្រាស់ក្នុងការណែនាំអនាម័យសុខភាព បទបញ្ជាផ្ទៃក្នុងសាលារៀន និងច្បាប់កីឡា។`,
    body_en: `## Modal Auxiliaries: Can, Must, Have to & Should (MoEYS Units 8, 10–11)
Covers bare-infinitive syntax after modals, giving health & study advice (should/shouldn't), and contrasting strict prohibition (mustn't) against optionality (don't have to).`,
  },
  {
    id: "les-g8-ict-01",
    grade: 8,
    sort_order: 106,
    title_km: "កម្មវិធីសន្លឹកកិច្ចការ ៖ អាសយដ្ឋានក្រឡា និងរូបមន្តគណនាគ្រឹះ (SUM, AVERAGE, MIN, MAX)",
    title_en: "Spreadsheets: Cell References & Core Formulas",
    summary_km: "រចនាសម្ព័ន្ធ Column/Row, Cell Range (A1:A10), សញ្ញា '=' និងអនុគមន៍ SUM, AVERAGE, MIN, MAX, COUNT",
    summary_en: "Columns, rows, cell ranges (A1:B10), formulas starting with '=', and SUM, AVERAGE, MIN, MAX, COUNT functions",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- ស្គាល់អាសយដ្ឋានក្រឡា (**Cell Address**) និងចន្លោះទិន្នន័យ (**Cell Range**) ក្នុងកម្មវិធី Microsoft Excel / Google Sheets។
- សរសេររូបមន្តគណនាពិន្ទុសិស្សដោយប្រើ **=SUM**, **=AVERAGE**, **=MIN**, **=MAX**, និង **=COUNT** បានត្រឹមត្រូវ។

## ២. រចនាសម្ព័ន្ធ និងក្បួនគ្រឹះ Spreadsheet
1. **Cell Address:** ប្រសព្វរវាងជួរឈរ (**Column:** A, B, C...) និងជួរដេក (**Row:** 1, 2, 3...) ឧ. **B5** ។ ចន្លោះពី B2 ដល់ B10 សរសេរ **B2:B10** ។
2. **រូបមន្តតែងតែចាប់ផ្តើមដោយសញ្ញា '=' (Equals Sign)!** បើភ្លេច '=' កម្មវិធីចាត់ទុកជាអក្សរធម្មតា។
3. **អនុគមន៍ស្នូលទាំង ៥៖**
   - **=SUM(B2:B6)** ៖ បូកសរុបលេខទាំងអស់ក្នុង B2 ដល់ B6។
   - **=AVERAGE(B2:B6)** ៖ គណនាមធ្យមភាគ (ផលបូកចែកនឹងចំនួនក្រឡាមានលេខ)។
   - **=MAX(B2:B6)** / **=MIN(B2:B6)** ៖ រកពិន្ទុខ្ពស់បំផុត / ទាបបំផុត។
   - **=COUNT(B2:B6)** ៖ រាប់ចំនួនក្រឡាដែលមាន **លេខ** (រំលងក្រឡាទទេ ឬអក្សរ)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** ប្រសិនបើ A1 = 10 និង B1 = 20 នោះរូបមន្ត **=A1+B1** ឱ្យលទ្ធផល **30** ។
- **Medium:** តារាងពិន្ទុដារ៉ា B2:D2 = {80, 90, 70} $\\rightarrow$ **=SUM(B2:D2)** = 240; **=AVERAGE(B2:D2)** = 80 ។
- **Advanced (Relative vs Absolute Reference):** នៅពេលអូស Fill Handle (+) ចុះក្រោម អាសយដ្ឋាន **B2** ប្តូរជា **B3, B4** ដោយស្វ័យប្រវត្តិ (Relative); ប៉ុន្តែបើចាក់សោតម្លៃមេគុណថេរក្នុង C1 ត្រូវដាក់សញ្ញាដុល្លារ **$C$1** (Absolute)!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **#DIV/0! Error:** កើតឡើងពេលចែកនឹង **0** ឬក្រឡាទទេ។
- **#NAME? Error:** សរសេរឈ្មោះអនុគមន៍ខុស (ឧ. សរសេរ '=AVARAGE(A1:A5)' ជំនួសឱ្យ '=AVERAGE') ឬភ្លេចសញ្ញា "" លើអក្សរ។
- **ភ្លេច '=':** វាយ 'SUM(A1:A5)' ទទេៗមិនគណនាទេ។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Cambodian School Office)
គ្រូ និងសិស្សថ្នាក់ទី ៨ ប្រើសម្រាប់គណនាមធ្យមភាគប្រចាំខែ បញ្ជីវត្តមាន និងកំណត់ត្រាចំណាយក្នុងថ្នាក់រៀន។`,
    body_en: `## Spreadsheets: Cell References & Core Formulas
Covers cell addressing (B5), ranges (B2:B10), leading '=' formulas, core functions (SUM, AVERAGE, MIN, MAX, COUNT), absolute $C$1 locking, and common errors (#DIV/0!, #NAME?).`,
  },
  {
    id: "les-g8-ict-02",
    grade: 8,
    sort_order: 110,
    title_km: "រូបមន្តលក្ខខណ្ឌ (=IF) ការតម្រៀបទិន្នន័យ និងគំនូសតាង (Charts)",
    title_en: "Conditional Formulas (=IF), Sorting & Visual Charts",
    summary_km: "ការប្រើ =IF សម្រេចលទ្ធផលជាប់/ធ្លាក់, Sort/Filter ទិន្នន័យ និងការជ្រើស Column, Pie, Line Chart ឱ្យត្រូវតាមប្រភេទទិន្នន័យ",
    summary_en: "Decision logic with =IF, sorting & filtering datasets, and selecting appropriate Column, Line, or Pie charts",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g8-ict-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- សរសេររូបមន្តលក្ខខណ្ឌងាយៗ **=IF(test, "Pass", "Fail")** សម្រាប់ពិនិត្យលទ្ធផលប្រឡង។
- រៀបចំលំដាប់ទិន្នន័យ (**Sort A-Z / Largest-Smallest**) និងត្រងទិន្នន័យ (**Filter**)។
- ជ្រើសរើសប្រភេទគំនូសតាង (**Column, Line, Pie Chart**) សមស្របតាមលក្ខណៈទិន្នន័យ។

## ២. ក្បួនស្នូល ៖ =IF, Sorting & Charts
1. **អនុគមន៍ =IF មាន ៣ ផ្នែក:**
   $$\\text{=IF(លក្ខខណ្ឌ,\ "តម្លៃបើពិត",\ "តម្លៃបើមិនពិត")}$$
   - *ឧទាហរណ៍៖* **=IF(E2>=50, "ជាប់ (Pass)", "ធ្លាក់ (Fail)")** (កត់សម្គាល់៖ អក្សរអក្ខរក្រមត្រូវដាក់ក្នុងសញ្ញា **"..."**!)។
2. **Sort vs Filter:**
   - **Sort (តម្រៀប):** រៀបលំដាប់ពីតូចទៅធំ (A–Z / Ascending) ឬធំទៅតូច (Z–A / Descending — ឧ. ចំណាត់ថ្នាក់សិស្ស)។
   - **Filter (ត្រង):** លាក់ជួរផ្សេងបណ្តោះអាសន្ន ដើម្បីបង្ហាញតែសិស្សជាក់លាក់ (ឧ. បង្ហាញតែ "ភ្នំពេញ")។
3. **ការជ្រើស Chart ត្រឹមត្រូវ៖**
   - **Column / Bar Chart:** ប្រៀបធៀបចំនួនរវាងក្រុមផ្សេងៗ (ឧ. ពិន្ទុគណិតវិទ្យារវាងថ្នាក់ ៨ក, ៨ខ, ៨គ)។
   - **Line Chart:** បង្ហាញបម្រែបម្រួលតាម **ពេលវេលា** (ឧ. កម្តៅប្រចាំខែ មករា–ធ្នូ)។
   - **Pie Chart:** បង្ហាញ **ភាគរយ (%)** នៃផលបូក ១០០% (ឧ. ចំណែកថវិកាក្លឹបសាលា ៤ ប្រភេទ)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic $\\rightarrow$ Medium $\\rightarrow$ Advanced)
- **Basic:** ប្រសិនបើពិន្ទុ F2 = 65 នោះ **=IF(F2>=50, "Pass", "Fail")** ផ្តល់លទ្ធផល **"Pass"** ។
- **Medium:** ចង់រកចំណាត់ថ្នាក់ពិន្ទុខ្ពស់ជាងគេនៅជួរលើគេ ប្រើ **Sort Largest to Smallest** ។
- **Advanced:** មុនបង្កើត Chart កុំភ្លេច Select ទាំង **Column Labels + Numerical Values** ប៉ុន្តែកុំជ្រើសជួរ "Total" បញ្ចូលក្នុង Pie Chart (នាំឱ្យខូចសមាមាត្រ ១០០%!)។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **Pie Chart មានធាតុ ១៥ ឬច្រើនពេក:** ពិបាកអានណាស់! Pie Chart ល្អបំផុតត្រឹម ២–៦ ចំណែក; បើច្រើនជាងនេះប្រើ **Bar / Column Chart**។
- **ភ្លេច "..." ក្នុង =IF:** សរសេរ '=IF(E2>=50, Pass, Fail)' នឹងចេញ **#NAME?** Error!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Data Communication)
ជួយសិស្សរាយការណ៍លទ្ធផលពិសោធន៍វិទ្យាសាស្ត្រ ស្ថិតិវត្តមាន និងសៀវភៅតាមដានពិន្ទុប្រចាំឆមាស។`,
    body_en: `## Conditional Formulas (=IF), Sorting & Visual Charts
Covers simple =IF decision formulas, Sort vs Filter workflows, and selecting Column/Bar (categories), Line (time series), or Pie (% parts of 100%) charts accurately.`,
  },

  // ============================================================================
  // GRADE 9 — NATIONAL BREVET EXAM (ឌីប្លូម)
  // ============================================================================
  {
    id: "les-g9-khmer-01",
    grade: 9,
    sort_order: 101,
    title_km: "ប្រលោមលោក «កុលាបប៉ៃលិន» (ញ៉ុក ថែម — វិញ្ញាសាឌីប្លូម)",
    title_en: "Kulap Pailin Novel Analysis (Nhok Them — Brevet Core)",
    summary_km: "ការវិភាគតួអង្គចៅចិត្រ ឃុននារី ហ្លួងរតនសម្បត្តិ ចរិយាសម្បត្តិ និងតម្លៃអប់រំស្នូល",
    summary_en: "Character analysis of Chau Chet, Khun Neary & Luong Ratanak Sambath, themes of self-reliance, and moral dignity",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-01" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាខ្មែរ ថ្នាក់ទី ៩)
- បង្ហាញពីប្រភព អ្នកនិពន្ធ និងប្រធានបទធំៗនៃប្រលោមលោក **«កុលាបប៉ៃលិន»**។
- វិភាគគុណសម្បត្តិតួអង្គឯក និងដកស្រង់ **តម្លៃអប់រំសីលធម៌** មកប្រើប្រាស់ក្នុងតែងសេចក្តីឌីប្លូម។

## ២. សេចក្តីផ្តើមស្នាដៃ
- **ចំណងជើង៖** កុលាបប៉ៃលិន (ប្រលោមលោកទំនើបមនោសញ្ចេតនា-អប់រំ)
- **អ្នកនិពន្ធ៖** លោក **ញ៉ុក ថែម** (និពន្ធនៅពាក់កណ្តាលសតវត្សទី ២០; ទិដ្ឋភាពទីក្រុងភ្នំពេញ និងតំបន់រ៉ែត្បូងប៉ៃលិន)។
- **សាច់រឿងសង្ខេប៖** **ចៅចិត្រ** កូនកំព្រាក្រីក្រដែលឪពុកទុកពាក្យផ្តាំ «អត្តាហិ អត្តនោ នាថោ» បានទៅធ្វើជាកម្មករជីកត្បូងផ្ទះ **ហ្លួងរតនសម្បត្តិ** នៅប៉ៃលិន និងបំពេញការងារស្មោះត្រង់រហូតបានរៀបការជាមួយ **ឃុននារី**។

## ៣. ការវិភាគតួអង្គសំខាន់ៗ
- **ចៅចិត្រ (តួអង្គឯកវិជ្ជមាន)៖** ឧស្សាហ៍ព្យាយាម ស្មោះត្រង់ ជួយសង្គ្រោះម្ចាស់ (ជួយឃុននារីពីគ្រោះថ្នាក់ និងជួយលោកហ្លួងពីចោរប្លន់) តស៊ូអត់ធ្មត់ និងប្រកាន់សុចរិតភាព។
- **ឃុននារី៖** នារីខ្មែរមានចរិយាស្លូតបូត ស្រឡាញ់គុណធម៌ មិនមើលងាយអ្នកក្រ និងជួយបណ្តុះកម្លាំងចិត្តឱ្យចៅចិត្រជឿលើភាពត្រឹមត្រូវ។
- **បាឡាត់ស្រុក (តួអង្គអវិជ្ជមាន)៖** ចូលចិត្តអួតអាងឋានៈ-ទ្រព្យសម្បត្តិ និងប្រើល្បិចកលខ្វះសីលធម៌។

## ៤. តម្លៃអប់រំ និងទស្សនវិជ្ជា «អត្តាហិ អត្តនោ នាថោ»
«ខ្លួនទីពឹងខ្លួន»៖ ជោគជ័យ និងតម្លៃពិតរបស់មនុស្សមិនអាស្រ័យលើវណ្ណៈឬមរតកទេ គឺស្ថិតលើ **សីលធម៌ ចំណេះវិជ្ជា ភាពស្មោះត្រង់ និងព្យាយាមផ្ទាល់ខ្លួន**។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ស្នាដៃរបស់លោក **ញ៉ុក ថែម** បង្ហាញសុភាសិតស្នូល «អត្តាហិ អត្តនោ នាថោ» (ខ្លួនទីពឹងខ្លួន)។
2. តួអង្គចៅចិត្រជាឧទាហរណ៍ល្អបំផុតសម្រាប់លើកយកមកគាំទ្រប្រធានតែងសេចក្តីស្តីពីភាពស្មោះត្រង់ និងការតស៊ូ។`,
    body_en: `## 1. Literary Profile
*Kulap Pailin* by **Nhok Them** is Cambodia's foundational modern moral novel set between Phnom Penh and the Pailin gemstone hills.

## 2. Moral Philosophy
Through orphan worker **Chau Chet** and **Khun Neary**, the novel demonstrates the proverb *Attahi Attano Natho* ("rely upon yourself"): human dignity rests on honesty, diligence, and courage rather than wealth or rank.`,
  },
  {
    id: "les-g9-khmer-02",
    grade: 9,
    sort_order: 108,
    title_km: "វេយ្យាករណ៍ល្បះទោល ល្បះផ្សំ វណ្ណយុត្តិ និងតែងសេចក្តីពិភាក្សា",
    title_en: "Simple vs Compound Clauses, Punctuation & Discussion Essays",
    summary_km: "ល្បះទោល-ល្បះផ្សំ ឈ្នាប់ចងល្បះ សញ្ញាវណ្ណយុត្តិខ្មែរ និងគម្រោង ៣ ផ្នែកនៃតែងសេចក្តីពិភាក្សា",
    summary_en: "Simple vs compound/complex Khmer clauses, conjunctions, Khmer punctuation marks, and 3-part discussion essay synthesis",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-02" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាខ្មែរ ថ្នាក់ទី ៩)
- បែងចែក **ល្បះទោល (Simple Sentence)** និង **ល្បះផ្សំ (Compound/Complex Sentence)** តាមរចនាសម្ព័ន្ធប្រធាន-កិរិយាសព្ទ។
- ប្រើ **វណ្ណយុត្តិ** និងតាក់តែង **តែងសេចក្តីពិភាក្សា (Discussion Essay)** ៣ ផ្នែកបានត្រឹមត្រូវ។

## ២. ល្បះទោល ល្បះផ្សំ និងសញ្ញាវណ្ណយុត្តិ
- **ល្បះទោល៖** មានកន្សោមប្រធានមួយ + កន្សោមកិរិយាមួយបង្ហាញន័យពេញលេញ (ឧ. *សិស្សថ្នាក់ទី ៩ ខិតខំអានសៀវភៅ។*)។
- **ល្បះផ្សំ៖** កើតពីល្បះ ២ ឬច្រើនភ្ជាប់ដោយឈ្នាប់ (*និង, ប៉ុន្តែ, ព្រោះ, ទោះបី...ក៏ដោយ, បើ...នោះ*)។
  - ល្បះផ្សំដោយឈ្នាប់ចងស្មើ (*និង, ឬ, ប៉ុន្តែ*) vs ល្បះផ្សំអាស្រ័យ (*ពីព្រោះ, បើ, ខណៈពេល*)។
- **វណ្ណយុត្តិសំខាន់ៗ៖** ខណ្ឌ (។) បញ្ចប់ល្បះ, ក្បៀស (,) បំបែកឃ្លា, សញ្ញាសួរ (?), ឧទាន (!), អញ្ញប្រកាស (« ») ដកស្រង់សម្តី។

## ៣. រចនាសម្ព័ន្ធតែងសេចក្តីពិភាក្សា (មតិស្រប–ប្រឆាំង–សំយោគ)
1. **សេចក្តីផ្តើម៖** លំនាំបញ្ហា + ចំណូលបញ្ហា (ដកស្រង់ប្រធាន) + ចំណោទបញ្ហា (*តើមតិនេះពិតឬទេ? ចូរពិភាក្សា*)។
2. **តួសេចក្តី៖**
   - *មតិទី ១ (ស្រប)៖* ពន្យល់ពាក្យគន្លឹះ + អំណះអំណាង + ភស្តុតាងសង្គម-អក្សរសិល្ប៍។
   - *មតិទី ២ (ផ្ទុយ/ព្រំដែន)៖* លើកករណីលើកលែង ឬមតិបដិសេធទស្សនៈជ្រុល។
   - *ការសំយោគមតិ៖* ផ្គួបចំណុចត្រូវរបស់មតិទាំងពីរឱ្យមានតុល្យភាព។
3. **សេចក្តីបញ្ចប់៖** វាយតម្លៃប្រធាន + មតិប្តេជ្ញាផ្ទាល់ខ្លួន។

## ៤. គន្លឹះសរសេរល្បះផ្សំឱ្យមានតុល្យភាព
ជៀសវាងល្បះវែងហួសពេកដោយគ្មានសញ្ញាក្បៀស ឬខណ្ឌ ដែលនាំឱ្យដាច់អត្ថន័យប្រធាន។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. តែងសេចក្តី **«ពិភាក្សា»** ខុសពី **«ពន្យល់»** ត្រង់មានទាំង **មតិស្រប + មតិប្រឆាំង + សំយោគ** (មិនមែនគាំទ្រតែម្ខាងទេ)។
2. ដកស្រង់ពាក្យសម្តីផ្ទាល់ ឬចំណងជើងសៀវភៅត្រូវប្រើសញ្ញាអញ្ញប្រកាស **« »** ជានិច្ច។`,
    body_en: `## 1. Simple vs Compound/Complex Clauses & Punctuation
Simple sentences hold one subject-predicate core; compound/complex structures link multiple clauses with coordinating (*និង, ប៉ុន្តែ*) or subordinating (*ព្រោះ, ទោះបី*) conjunctions alongside proper Khan (។), comma (,), and quotation (« ») punctuation.

## 2. Discussion Essay Format
Balances a Proponent Thesis, Counter-Thesis/Limitations, and Balanced Synthesis inside a 3-part Brevet essay.`,
  },
  {
    id: "les-g9-khmer-03",
    grade: 9,
    sort_order: 110,
    title_km: "វិធីសាស្ត្រតែងសេចក្តីពន្យល់ ពិពណ៌នា និងប្រធានសុភាសិត",
    title_en: "Descriptive & Expository Essays and Proverb Analysis",
    summary_km: "បច្ចេកទេសសរសេរតែងសេចក្តីពន្យល់ សេចក្តីពិពណ៌នា និងការបកស្រាយប្រធានសុភាសិតខ្មែរសម្រាប់ឌីប្លូម",
    summary_en: "Brevet explanatory essay technique, sensory description, and decoding Cambodian proverb prompts",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-03" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាខ្មែរ ថ្នាក់ទី ៩)
- បែងចែក **តែងសេចក្តីពន្យល់** និង **តែងសេចក្តីពិពណ៌នា**។
- អនុវត្តវិធីសាស្ត្រ **បកស្រាយប្រធានសុភាសិត** (*ន័យត្រង់ → ន័យធៀប → ភស្តុតាងសង្គម/អក្សរសិល្ប៍*)។

## ២. រចនាសម្ព័ន្ធតែងសេចក្តីពន្យល់-សុភាសិត (៣ ផ្នែក)
1. **សេចក្តីផ្តើម៖** លំនាំបញ្ហា (ដាក់បរិបទទូទៅ) → ចំណូលបញ្ហា (ដកស្រង់ប្រធាន «...» មកទាំងស្រុង) → ចំណោទបញ្ហា (ចោទជាសំណួរ *តើមានន័យដូចម្តេចខ្លះ?*)។
2. **តួសេចក្តី៖**
   - *ឃ្លាភ្ជាប់សេចក្តី* មុនពន្យល់ពាក្យពិបាក និងន័យរួមប្រធាន (ន័យត្រង់ + ន័យធៀប)។
   - *បកស្រាយខ្លឹមសារជាក់ស្តែង៖* ចែកជា ២–៣ ចំណុចសំខាន់ៗ អមដោយ **ឧទាហរណ៍ក្នុងសង្គមពិត** និង **ឧទាហរណ៍អក្សរសិល្ប៍** (ឧ. រឿង *កុលាបប៉ៃលិន*)។
   - *សរុបសេចក្តីក្នុងតួ*។
3. **សេចក្តីបញ្ចប់៖** វាយតម្លៃតម្លៃអប់រំប្រធាន + មតិប្តេជ្ញាចិត្តផ្ទាល់ខ្លួនរបស់យុវជន។

## ៣. តែងសេចក្តីពិពណ៌នា (Descriptive Writing)
- ពិពណ៌នា **ទេសភាព ទីកន្លែង បុគ្គល ឬពិធីបុណ្យ** តាមលំដាប់ពីឆ្ងាយមកជិត ឬពីទូទៅមកលម្អិត ដោយប្រើវិញ្ញាណទាំង ៥ (រូបភាព សំឡេង ក្លិន អារម្មណ៍) និងគុណនាមពិរោះៗ។

## ៤. ឧទាហរណ៍បំបែកប្រធានសុភាសិត «ចេះមកពីរៀន មានមកពីរក»
- **ពាក្យគន្លឹះ៖** *ចេះ* (មានចំណេះវិជ្ជា ជំនាញ), *រៀន* (សិក្សាស្រាវជ្រាវ), *មាន* (ទ្រព្យសម្បត្តិ សុភមង្គល), *រក* (ព្យាយាមធ្វើការងារសុចរិត)។
- **ន័យរួម៖** គ្មាននរណាកើតមកចេះឯង ឬអ្នកមានឯងដោយមិនប្រឹងប្រែងឡើយ; ត្រូវរៀនទើបចេះ ត្រូវខំប្រកបរបរសុចរិតទើបរីកចម្រើន។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. កុំភ្លេច **ឃ្លាភ្ជាប់សេចក្តី** រវាងសេចក្តីផ្តើម តួសេចក្តី និងសេចក្តីបញ្ចប់ ព្រមទាំង **ចុះបន្ទាត់ចូល ២–៣ តួអក្សរ (Indent)** រាល់ដើមកថាខណ្ឌ។
2. ក្នុងតែងសេចក្តីពន្យល់ **មិនត្រូវលើកមតិជំទាស់ប្រឆាំងប្រធានទេ** (គឺពន្យល់គាំទ្រឱ្យស៊ីជម្រៅ)។`,
    body_en: `## 1. Explanatory Essay & Proverb Protocol
Expository essays clarify keywords, uncover literal and figurative proverb layers, and illustrate each claim with historical, social, and literary evidence (*Kulap Pailin*), maintaining clear paragraph transitions.

## 2. Sensory Description
Descriptive passages progress systematically (general-to-detail or far-to-near) using vivid adjectives and sensory imagery.`,
  },
  {
    id: "les-g9-khmer-04",
    grade: 9,
    sort_order: 112,
    title_km: "វិញ្ញាសាភាសាខ្មែរប្រឡងឌីប្លូម (អំណាន វេយ្យាករណ៍ និងកែអក្ខរាវិរុទ្ធ)",
    title_en: "Brevet Khmer Exam Protocol: Comprehension, Grammar & Spelling",
    summary_km: "គន្លឹះឆ្លើយសំណួរអត្ថបទប្រឡងឌីប្លូម រូបកវោហារ-ឧបមានវោហារ និងកំហុសអក្ខរាវិរុទ្ធញឹកញាប់",
    summary_en: "Brevet exam strategies for comprehension passages, Khmer figures of speech (simile/metaphor), and high-frequency orthographic fixes",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g9-khmer-04" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាខ្មែរ ថ្នាក់ទី ៩)
- ឆ្លើយសំណួរវិញ្ញាសាអំណានបានចំគោលដៅ (គំនិតសំខាន់ បុព្វហេតុ និងគុណតម្លៃ)។
- បែងចែក **ឧបមានវោហារ (Simile)** និង **រូបកវោហារ (Metaphor)** និងកែលម្អកំហុស **អក្ខរាវិរុទ្ធ**។

## ២. សំនួនវោហារ និងការយល់អត្ថបទ
- **ឧបមានវោហារ (Simile):** ប្រៀបធៀបដោយប្រើពាក្យភ្ជាប់ *ដូច, ប្រៀបដូច, ហាក់ដូចជា, បីដូច*។ ឧ. «កតញ្ញូតាធម៌មានតម្លៃ **ប្រៀបដូច** មាសសុទ្ធ»។
- **រូបកវោហារ (Metaphor):** ប្រៀបធៀបផ្ទាល់ដោយមិនប្រើពាក្យ «ដូច» ទេ។ ឧ. «គ្រូបង្រៀនគឺជា **ប្រទីបបំភ្លឺផ្លូវ** ដល់សិស្ស»។
- **ការរកគំនិតសំខាន់ (Main Idea):** បូកសរុបខ្លឹមសារដែលអ្នកនិពន្ធចង់អប់រំ ឬដាស់តឿនសង្គមក្នុងកថាខណ្ឌ។

## ៣. បណ្តុំពាក្យអក្ខរាវិរុទ្ធឧស្សាហ៍ច្រឡំ (តាមវចនានុក្រម ជួន ណាត)
- *ប្រវត្តិសាស្ត្រ* (មិនមែន ប្រវត្តសាស្រ្ត), *អភិវឌ្ឍន៍* (នាម) vs *អភិវឌ្ឍ* (កិរិយា), *បច្ចេកវិទ្យា*, *ឧស្សាហ៍ព្យាយាម*, *សមាគម* (គ្មាន ន៍), *ទំនួលខុសត្រូវ* / *ការទទួលខុសត្រូវ*។
- បែងចែកជើង **ដ** និង **ត** ឱ្យច្បាស់ (*កណ្តាល, កត្តិក, ស្ត្រី*)។

## ៤. បែងចែកមុខងារពាក្យក្នុងវិញ្ញាសា
- *ប្រយោជន៍* (នាម) vs *មានប្រយោជន៍*; *សម្រេច* (កិរិយា) vs *សេចក្តីសម្រេច* (នាម)។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. នៅពេលឆ្លើយសំណួរអត្ថបទ កុំចម្លងកថាខណ្ឌទាំងមូល — សង្ខេបឱ្យត្រូវចំណុចសំណួរជាប្រយោគពេញលេញ។
2. ពិនិត្យជើងអក្សរ ស្រៈពេញតួ (*ឥ ឦ ឧ ឳ ឫ ឬ*) និងការដាក់បន្តក់ (់) មុនដាក់ក្រដាសប្រឡង។`,
    body_en: `## 1. Figurative Language & Textual Synthesis
Separate explicit similes (*ដូច, ប្រៀបដូច*) from direct metaphors (*រូបកវោហារ*), and answer comprehension prompts concisely in complete sentences without blind copying.

## 2. Orthographic Precision
Verify Choun Nath dictionary distinctions across *អភិវឌ្ឍ (V) vs អភិវឌ្ឍន៍ (N)*, consonant subscripts, and independent vowels.`,
  },
  {
    id: "les-g9-hist-01",
    grade: 9,
    sort_order: 1,
    title_km: "សង្គ្រាមលោកលើកទី ១ (១៩១៤–១៩១៨) និងសង្គមប្រជាជាតិ",
    title_en: "World War I (1914–1918) & The League of Nations",
    summary_km: "មូលហេតុសង្គ្រាមលោកទី ១ សម្ព័ន្ធភាពត្រីភាគី-ត្រីសម្ព័ន្ធ សង្គ្រាមលេណដ្ឋាន សន្ធិសញ្ញាវែរសៃ ១៩១៩ និងសង្គមប្រជាជាតិ",
    summary_en: "Alliances, Sarajevo assassination trigger, trench warfare, 1919 Treaty of Versailles, and the League of Nations",
    xp_reward: 40,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-01" },
    body_km: `## ១. មូលហេតុឫសគល់ និងផ្កាភ្លើងសង្គ្រាមលោកលើកទី ១ (MoEYS Ch.1 L1)
- **មូលហេតុជ្រៅ (MAIN):** យោធានិយម (Militarism), សម្ព័ន្ធភាពប្រជែង (Alliances — **ត្រីសម្ព័ន្ធ Triple Entente:** បារាំង-អង់គ្លេស-រុស្ស៊ី ទល់នឹង **ត្រីភាគី Central Powers:** អាល្លឺម៉ង់-អូទ្រីសហុងគ្រី-អូតូម៉ង់), ចក្រពត្តិនិយមដណ្តើមអាណានិគម, និងជាតិនិយមជ្រុល។
- **ហេតុផលផ្ទុះភ្លាមៗ៖** ការធ្វើឃាតព្រះអង្គម្ចាស់ **Franz Ferdinand** នៃអូទ្រីស-ហុងគ្រី នៅទីក្រុង **Sarajevo** (ថ្ងៃទី ២៨ មិថុនា ១៩១៤)។

## ២. លក្ខណៈសង្គ្រាម លទ្ធផល និងសន្ធិសញ្ញាសន្តិភាព
- **សង្គ្រាមលេណដ្ឋាន (Trench Warfare)៖** ទាហានរាប់លាននាក់ជីកលេណដ្ឋានទប់ទល់គ្នាប្រើអាវុធថ្មី (រថក្រោះ កាំភ្លើងយន្ត ឧស្ម័នពុល) — កងទ័ពអាណានិគមឥណ្ឌូចិន-ខ្មែរមួយចំនួនក៏ត្រូវបារាំងកេណ្ឌទៅជួយបម្រើការផងដែរ។
- **ចប់សង្គ្រាម (១១ វិច្ឆិកា ១៩១៨) & សន្ធិសញ្ញាវែរសៃ (១៩១៩)៖** អាល្លឺម៉ង់ចាញ់ ត្រូវកាត់ទឹកដី កាត់បន្ថយកងទ័ព និងសងសំណងសង្គ្រាមធ្ងន់ធ្ងរ (ដែលបង្កើតកំហឹងនាំទៅរកសង្គ្រាមលោកលើកទី ២)។
- **សង្គមប្រជាជាតិ (League of Nations, ១៩២០)៖** អង្គការអន្តរជាតិដំបូងរក្សាសន្តិភាព តែខ្វះកងទ័ព និងគ្មានសហរដ្ឋអាមេរិកចូលរួម ទើបបរាជ័យការពារសង្គ្រាមលើកទី ២ ។`,
    body_en: `## 1. Origins & Sarajevo Spark (1914)
Competing European empires split into the **Triple Entente** (Britain, France, Russia—later USA) and **Central Powers** (Germany, Austria-Hungary, Ottomans). The June 1914 Sarajevo assassination ignited total trench warfare.

## 2. 1919 Treaty of Versailles & League of Nations
Heavy reparations imposed on Germany destabilized Europe, while the under-enforced League of Nations failed to deter renewed aggression.`,
  },
  {
    id: "les-g9-hist-02",
    grade: 9,
    sort_order: 5,
    title_km: "អាណាព្យាបាលបារាំង (១៨៦៣–១៩៥៣) និងឯករាជ្យ ៩ វិច្ឆិកា ១៩៥៣",
    title_en: "French Protectorate (1863–1953) & Royal Independence Crusade",
    summary_km: "សន្ធិសញ្ញា ១១ សីហា ១៨៦៣ អនុសញ្ញា ១៨៨៤ ចលនាតស៊ូពោធិ៍កំបោរ-សង្រ្គាមឆ័ត្រ ១៩៤២ និងព្រះរាជបូជនីយកិច្ច ៩ វិច្ឆិកា ១៩៥៣",
    summary_en: "1863 protectorate treaty, 1884 administrative takeover, anticolonial resistance (Pou Kombo, 1942 Umbrella Protest), and King Norodom Sihanouk's 1953 independence",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g9-hist-02" },
    body_km: `## ១. ការបង្កើតអាណាព្យាបាលបារាំង (១៨៦៣–១៩៥៣) (MoEYS Ch.2 L1)
- **១១ សីហា ១៨៦៣៖** ព្រះបាទ **នរោត្តម** ឡាយព្រះហស្តលេខាលើសន្ធិសញ្ញាអាណាព្យាបាលជាមួយបារាំងដើម្បីការពារបូរណភាពទឹកដីពីប្រទេសជិតខាង (សៀម និងយួន)។
- **១៧ មិថុនា ១៨៨៤៖** បារាំងបង្ខំចុះអនុសញ្ញាដកហូតអំណាចរដ្ឋបាល និងពន្ធដារ បង្កឱ្យមានចលនាតស៊ូខ្មែរជាបន្តបន្ទាប់ (**អាចារ្យស្វា, ពោធិ៍កំបោរ ១៨៦៦–៦៧, ស៊ីវត្ថា ១៨៨៥**)។
- **សម័យតស៊ូទំនើប៖** «បាតុកម្មឆ័ត្រ» ឆ្នាំ **១៩៤២** ដឹកនាំដោយព្រះសង្ឃ **អាចារ្យហែម ចៀវ** និងអ្នកស្នេហាជាតិ; ការចងក្រងវចនានុក្រមខ្មែរសម្តេចសង្ឃរាជ **ជួន ណាត** រក្សាអត្តសញ្ញាណជាតិ។

## ២. ព្រះរាជបូជនីយកិច្ចទាមទារឯករាជ្យពេញលេញ (៩ វិច្ឆិកា ១៩៥៣)
- ព្រះបាទ **នរោត្តម សីហនុ** (ព្រះបិតាឯករាជ្យជាតិ) បានយាងបំពេញ «ព្រះរាជបូជនីយកិច្ច» ការទូតនៅបារាំង អាមេរិក កាណាដា ជប៉ុន និងថៃ រួមទាំងគង់នៅតំបន់ស្វយ័តសៀមរាប-បាត់ដំបង។
- **៩ វិច្ឆិកា ១៩៥៣៖** បារាំងផ្ទេរអំណាចអធិបតេយ្យភាព យោធា និងរដ្ឋបាលមកកម្ពុជាវិញ **ទាំងស្រុងដោយសន្តិវិធី** (បញ្ជាក់បន្ថែមក្នុងកិច្ចព្រមព្រៀងហ្សឺណែវ ខែកក្កដា ១៩៥៤)!`,
    body_en: `## 1. French Protectorate Era (1863–1953)
King Norodom signed the 11 August 1863 protectorate treaty to preserve territorial sovereignty against neighbors; France later tightened administrative control via the 1884 Convention, sparking uprisings (Achar Sva, Pou Kombo, and the 1942 Umbrella Protest).

## 2. Royal Crusade for Independence (9 November 1953)
King Norodom Sihanouk's persistent international diplomacy won complete peaceful sovereignty on **9 November 1953**, affirmed internationally at Geneva in 1954.`,
  },
  {
    id: "les-g9-geo-01",
    grade: 9,
    sort_order: 104,
    title_km: "ប្រជាសាស្ត្រ និងការផ្លាស់ទីលំនៅនៅកម្ពុជា",
    title_en: "Demography & Migration in Cambodia",
    summary_km: "រចនាសម្ព័ន្ធអាយុ ពីរ៉ាមីតប្រជាជន អត្រាកំណើត-មរណៈ ភាគលាភប្រជាសាស្ត្រ និងការធ្វើចំណាកស្រុក",
    summary_en: "Age structure, population pyramids, natural increase, demographic dividend, and internal-external migration",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-01" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភូមិវិទ្យា ថ្នាក់ទី ៩)
- វិភាគរចនាសម្ព័ន្ធប្រជាជនកម្ពុជាតាមក្រុមអាយុ ភេទ និងសន្ទស្សន៍ប្រជាសាស្ត្រ (CBR, CDR, RNI)។
- បកស្រាយ **ពីរ៉ាមីតប្រជាជន (Population Pyramid)** និងសារៈសំខាន់នៃ **ភាគលាភប្រជាសាស្ត្រ (Demographic Dividend)**។
- ពន្យល់ពីកត្តាជំរុញ និងកត្តាទាក់ទាញនៃការធ្វើចំណាកស្រុកក្នុងស្រុក និងក្រៅប្រទេស។

## ២. រចនាសម្ព័ន្ធប្រជាជន និងការគណនាប្រជាសាស្ត្រ
- **ក្រុមអាយុ ៣ ធំៗ៖** កុមារ ($0-14$ ឆ្នាំ), វ័យធ្វើការ ($15-64$ ឆ្នាំ > $60\\%$ នៅកម្ពុជា), មនុស្សចាស់ ($65+$ ឆ្នាំ)។
- **កំណើនធម្មជាតិ ($\\text{RNI}$):** អត្រាកំណើតដុល ($\\text{CBR}$) ដកអត្រាមរណៈដុល ($\\text{CDR}$): $\\text{RNI} = \\text{CBR} - \\text{CDR}$ (គិតក្នុង $1,000$ នាក់ ឬ $\\%$)។
- **អនុបាតបន្ទុក ($\\text{Dependency Ratio}$):** $\\frac{P_{0-14} + P_{65+}}{P_{15-64}} \\times 100\\%$ — នៅពេលសមាមាត្រវ័យធ្វើការកើនឡើង ប្រទេសទទួលបាន **ភាគលាភប្រជាសាស្ត្រ** ប្រសិនបើវិនិយោគលើការអប់រំ និងជំនាញ។

## ៣. ការបែងចែកដង់ស៊ីតេ និងចំណាកស្រុក
- **ដង់ស៊ីតេមធ្យម ($D$):** $D = \\frac{P}{S}$ (នាក់/$\\text{km}^2$)។ តំបន់ទំនាបកណ្តាល (ភ្នំពេញ កណ្តាល តាកែវ) មានដង់ស៊ីតេខ្ពស់ជាងគេ ខណៈតំបន់ខ្ពង់រាប (មណ្ឌលគិរី រតនគិរី ស្ទឹងត្រែង) មានដង់ស៊ីតេទាប។
- **ចំណាកស្រុក (Push–Pull Factors):** កត្តាជំរុញពីជនបទ (ខ្វះដីធ្លី ការងារតាមរដូវ ទិន្នផលទាប) និងកត្តាទាក់ទាញមកទីក្រុង/ក្រៅប្រទេស (រោងចក្រកាត់ដេរ សំណង់ សេវាកម្ម នៅភ្នំពេញ សៀមរាប ព្រះសីហនុ ឬថៃ កូរ៉េខាងត្បូង ជប៉ុន)។

## ៤. ឧទាហរណ៍គណនាប្រជាសាស្ត្រ
ឧបមាខេត្តមួយមានប្រជាជន $1,000,000$ នាក់ កំណើត $20,000$ នាក់/ឆ្នាំ និងស្លាប់ $6,000$ នាក់/ឆ្នាំ៖
$$\\text{CBR} = 20\\‰,\\quad \\text{CDR} = 6\\‰ \\implies \\text{RNI} = 20 - 6 = 14\\‰ = 1.4\\%$$

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ពីរ៉ាមីតប្រជាជនកម្ពុជាកំពុងផ្លាស់ប្តូរពីបាតធំទូលាយទៅជាមូលដ្ឋានរួមតូចបន្តិច និងពោះវៀងកណ្តាលធំ (កម្លាំងពលកម្មច្រើន)។
2. ការផ្ទេរប្រាក់បញ្ញើ (Remittances) ពីពលករចំណាកស្រុកជួយបង្កើនចំណូលគ្រួសារ ប៉ុន្តែក៏អាចបណ្តាលឱ្យខ្វះកម្លាំងពលកម្មកសិកម្មនៅជនបទផងដែរ។`,
    body_en: `## 1. Learning Objectives
- Analyze Cambodia's age-sex population structure and core demographic rates (CBR, CDR, RNI, Dependency Ratio).
- Interpret **population pyramids** and understand **Cambodia's demographic dividend** (with > 60% working age 15–64).

## 2. Core Demographic Formulas
- **Natural Increase:** $\\text{RNI} = \\text{CBR} - \\text{CDR}$
- **Density:** $D = \\text{Population} / \\text{Area}$ (highest in Central Plains/Phnom Penh; lowest in Northeast highlands).
- **Migration:** Rural-urban pull toward garments, construction, and tourism; external remittances from Thailand, South Korea, and Japan.`,
  },
  {
    id: "les-g9-geo-02",
    grade: 9,
    sort_order: 108,
    title_km: "វិស័យឧស្សាហកម្ម កាត់ដេរ និងពាណិជ្ជកម្មកម្ពុជា",
    title_en: "Cambodian Industry, Garments & Foreign Trade",
    summary_km: "ឧស្សាហកម្មកាត់ដេរសម្លៀកបំពាក់ ស្បែកជើង កាបូប តំបន់សេដ្ឋកិច្ចពិសេស (SEZ) និងជញ្ជីងពាណិជ្ជកម្ម",
    summary_en: "Garment-footwear-travel goods, Special Economic Zones (SEZs), industrial diversification, and balance of trade",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g9-geo-02" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភូមិវិទ្យា ថ្នាក់ទី ៩)
- បង្ហាញពីតួនាទីស្នូលនៃ **ឧស្សាហកម្មកាត់ដេរ ស្បែកជើង និងកាបូបធ្វើដំណើរ (GFT)** និង **តំបន់សេដ្ឋកិច្ចពិសេស (SEZs)**។
- វិភាគជញ្ជីងពាណិជ្ជកម្មកម្ពុជា (ការនាំចេញ vs ការនាំចូល) និងដៃគូពាណិជ្ជកម្មសំខាន់ៗ។

## ២. ឧស្សាហកម្មកាត់ដេរ និងការធ្វើពិពិធកម្ម
- **វិស័យ GFT:** ជាសសរស្តម្ភនាំចេញធំបំផុតរបស់កម្ពុជា ផ្តល់ការងារផ្ទាល់ជិតមួយលាននាក់ (ភាគច្រើនជានារីពីជនបទ)។
- **ការផ្លាស់ប្តូរទៅឧស្សាហកម្មតម្លៃបន្ថែមខ្ពស់៖** នៅតាម **តំបន់សេដ្ឋកិច្ចពិសេស (SEZs)** ដូចជានៅភ្នំពេញ ព្រះសីហនុ ស្វាយរៀង (បាវិត) និងបន្ទាយមានជ័យ (ប៉ោយប៉ែត) មានរោងចក្រដំឡើងគ្រឿងបន្លាស់អេឡិចត្រូនិក ខ្សែភ្លើងរថយន្ត កង់នាំចេញ និងសំបកកង់រថយន្ត។
- **កសិ-ឧស្សាហកម្ម៖** ការកែច្នៃកៅស៊ូ អង្ករក្រអូប គ្រាប់ស្វាយចន្ទី ដំឡូងមី និងស្ករអំពៅ ជួយរក្សាតម្លៃបន្ថែមក្នុងស្រុក។

## ៣. ពាណិជ្ជកម្មក្រៅប្រទេស និងច្រកដឹកជញ្ជូន
- **ទំនិញនាំចេញចម្បង៖** សម្លៀកបំពាក់ ស្បែកជើង កាបូប កង់ កៅស៊ូ អង្ករ ផលិតផលកសិកម្ម និងគ្រឿងអេឡិចត្រូនិកខ្នាតតូច។
- **ទំនិញនាំចូលចម្បង៖** វត្ថុធាតុដើមវាយនភណ្ឌ (ក្រណាត់) ប្រេងឥន្ធនៈ គ្រឿងចក្រ យានយន្ត និងទំនិញប្រើប្រាស់។
- **ទីផ្សារ និងច្រកសមុទ្រ៖** នាំចេញទៅអាមេរិក សហភាពអឺរ៉ុប (EBA) ជប៉ុន និងកិច្ចព្រមព្រៀងពាណិជ្ជកម្មសេរី (RCEP, CCFTA, CKFTA); ប្រើកំពង់ផែស្វយ័តក្រុងព្រះសីហនុ និងកំពង់ផែស្វយ័តភ្នំពេញ។

## ៤. វិធីសាស្ត្រគណនាជញ្ជីងពាណិជ្ជកម្ម
$$\\text{ជញ្ជីងពាណិជ្ជកម្ម} = \\text{ការនាំចេញ (Exports)} - \\text{ការនាំចូល (Imports)}$$
- ប្រសិនបើ Exports $>$ Imports $\\implies$ **អតិរេកពាណិជ្ជកម្ម (Surplus)**។
- ប្រសិនបើ Exports $<$ Imports $\\implies$ **ឱនភាពពាណិជ្ជកម្ម (Deficit)**។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. កំពង់ផែទឹកជ្រៅតែមួយគត់របស់កម្ពុជាសម្រាប់កប៉ាល់ធំៗ គឺ **កំពង់ផែស្វយ័តក្រុងព្រះសីហនុ**។
2. កម្ពុជាកំពុងពង្រីកការធ្វើពិពិធកម្មសេដ្ឋកិច្ចតាមយុទ្ធសាស្ត្របញ្ចកោណ ដើម្បីកាត់បន្ថយការពឹងផ្អែកតែលើវិស័យកាត់ដេរ និងនាំចូលវត្ថុធាតុដើម។`,
    body_en: `## 1. Garment, Footwear & Travel Goods (GFT) & SEZs
Primary formal industrial employer and export engine, increasingly diversified inside Special Economic Zones (Phnom Penh, Sihanoukville, Bavet, Poipet) into electronics assembly, bicycles, and agro-processing.

## 2. Foreign Trade & Maritime Gateways
Major exports go to the US, EU, Japan, China, and ASEAN under frameworks like RCEP and bilateral FTAs, routed mainly via Sihanoukville Autonomous Port (Cambodia's sole deep-sea port) and Phnom Penh Autonomous Port.`,
  },
  {
    id: "les-g9-eng-01",
    grade: 9,
    sort_order: 105,
    title_km: "កិរិយាជំនួយ (Modals) និងទម្រង់ល្បះអកម្ម (Passive Voice)",
    title_en: "Modals & Active-to-Passive Voice Transformations",
    summary_km: "ប្រើប្រាស់ can, could, may, must, have to, should និងបម្លែង Active ទៅ Passive គ្រប់កាលសំខាន់ៗ",
    summary_en: "Using modals for ability, obligation, and advice, plus converting active sentences into passive across tenses",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-01" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាអង់គ្លេស ថ្នាក់ទី ៩)
- ប្រើប្រាស់ **Modal Verbs** (*must, have to, should, shouldn't, can, could, may/might*) បានត្រឹមត្រូវតាមបរិបទ។
- បម្លែងល្បះ **Active Voice** ទៅជា **Passive Voice** ក្នុងកាល Present Simple, Past Simple, Future និងជាមួយ Modals។

## ២. កិរិយាជំនួយ (Modal Auxiliaries + $V_0$)
- **កាតព្វកិច្ច (Obligation):** *must* (ច្បាប់/ចាំបាច់ផ្ទាល់ខ្លួន) vs *mustn't* (ហាមដាច់ខាត) vs *don't have to* (មិនចាំបាច់ទេ)។
  - ឧទាហរណ៍៖ *You **mustn't** cross on a red light.* (ហាមឆ្លង) vs *You **don't have to** wear a tie on Sunday.* (មិនបាច់ពាក់ក៏បាន)។
- **ដំបូន្មាន (Advice):** *should / ought to* (គួរតែ)។ ឧ. *Students **should** review English vocabulary daily.*
- **សមត្ថភាព និងលទ្ធភាព (Ability & Possibility):** *can / could* (អាច/អតីតកាល), *may / might* (ប្រហែលជា)។

## ៣. រូបមន្តបម្លែង Active → Passive Voice
$$\\text{Subject}_{\\text{new}} \\text{ (Object ដើម)} + \\text{be (តាមកាល)} + V_3\\text{ (Past Participle)} + (\\text{by Agent})$$
- **Present Simple:** *Farmers grow rice.* $\\to$ *Rice **is grown** by farmers.*
- **Past Simple:** *Engineers built the bridge.* $\\to$ *The bridge **was built** by engineers.*
- **Modal / Future:** *Students must finish homework.* $\\to$ *Homework **must be finished** by students.*

## ៤. កំណត់ចំណាំលើកិរិយាសព្ទមិនទៀងទាត់ ($V_3$)
$write \\to written$, $speak \\to spoken$, $build \\to built$, $make \\to made$, $teach \\to taught$, $see \\to seen$។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. បន្ទាប់ពី Modal (*must, should, can, will*) កិរិយាសព្ទត្រូវតែនៅទម្រង់ដើម $V_0$ ជានិច្ច (គ្មាន *-s*, *-ed*, ឬ *to*)។
2. កុំភ្លេចផ្ទៀងផ្ទាត់ **ឯកវចនៈ/ពហុវចនៈ** នៃប្រធានថ្មីមុនរើស *is/are* ឬ *was/were* ក្នុង Passive Voice។`,
    body_en: `## 1. Modal Auxiliary Verbs (+ Base Form V0)
- **Must vs Mustn't vs Don't have to:** *mustn't* expresses strict prohibition; *don't have to* expresses absence of necessity.
- **Should / Ought to:** Advice; **Can / Could / May:** Ability, permission, possibility.

## 2. Passive Voice Formula
$\\text{Object} + \\text{be (tense-matched)} + V_3 + (\\text{by Subject})$. Always match *is/are* or *was/were* to the new subject number.`,
  },
  {
    id: "les-g9-eng-02",
    grade: 9,
    sort_order: 110,
    title_km: "ការសរសេរកថាខណ្ឌ និងលិខិតផ្លូវការ-ក្រៅផ្លូវការសម្រាប់ប្រឡងឌីប្លូម",
    title_en: "Brevet Writing: Paragraph Structure, Cohesion & Letters",
    summary_km: "Topic Sentence, Supporting Details, Concluding Sentence ពាក្យភ្ជាប់គំនិត និងទម្រង់សំបុត្រ/អ៊ីមែល",
    summary_en: "Topic sentence mastery, cohesive linkers, concluding synthesis, and formal vs informal letter/email conventions",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g9-eng-02" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS ភាសាអង់គ្លេស ថ្នាក់ទី ៩)
- រៀបចំកថាខណ្ឌភាសាអង់គ្លេស ($80-120$ ពាក្យ) តាមរចនាសម្ព័ន្ធស្តង់ដារប្រឡងឌីប្លូម។
- ប្រើ **Cohesive Devices (Linking Words)** បង្កើនលំហូរគំនិត និងសរសេរសំបុត្រខ្លីត្រឹមត្រូវ។

## ២. រចនាសម្ព័ន្ធកថាខណ្ឌ ៣ ផ្នែក (Paragraph Anatomy)
1. **Topic Sentence (ប្រយោគប្រធានបទ):** បង្ហាញគំនិតធំ (Topic + Controlling Idea)។
   - *ឧ. "Protecting Cambodia's forests brings three important benefits to local communities."*
2. **Supporting Sentences (ប្រយោគពន្យល់-គាំទ្រ):** ផ្តល់ហេតុផល ឧទាហរណ៍ និងលទ្ធផលជាក់ស្តែង។
   - **លំដាប់ (Order):** *First of all, Secondly, Finally...*
   - **បន្ថែម (Addition):** *In addition, Furthermore, Moreover...*
   - **ផ្ទុយគ្នា (Contrast):** *However, Although (+ clause), Despite (+ noun phrase)...*
   - **ហេតុ និង ផល (Cause–Result):** *Because (+ clause), Because of (+ noun), Therefore, As a result...*
3. **Concluding Sentence (ប្រយោគបញ្ចប់):** សង្ខេបគំនិតដើមឡើងវិញដោយពាក្យថ្មី។
   - *ឧ. "In conclusion, preserving nature guarantees a cleaner and healthier future for everyone."*

## ៣. ទម្រង់សំបុត្រក្រៅផ្លូវការ vs ផ្លូវការ (Letters & Emails)
- **ក្រៅផ្លូវការ (មិត្តភក្តិ/គ្រួសារ):** *Dear Sokha,* → ព័ត៌មានផ្ទាល់ខ្លួន → *Best wishes, / Warm regards,*
- **ផ្លូវការ (សាលា/គ្រូ/ស្ថាប័ន):** *Dear Sir/Madam,* (បញ្ចប់ *Yours faithfully*) ឬ *Dear Mr. Dara,* (បញ្ចប់ *Yours sincerely*) ជៀសវាងពាក្យកាត់ (*can't, wanna*)។

## ៤. កំហុសឧស្សាហ៍ជួបក្នុងការសរសេរឌីប្លូម
- កុំសរសេរ *Although ... but ...* ក្នុងល្បះតែមួយ (ប្រើតែ *Although* **ឬ** *but*)។
- កុំសរសេរ *Because ... so ...* ក្នុងល្បះតែមួយ (ប្រើ *Because ...* **ឬ** *... so ...*)។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. *Although / Even though / Because* តាមដោយ **Subject + Verb**; រីឯ *Despite / In spite of / Because of* តាមដោយ **Noun / V-ing**។
2. ពិនិត្យ **Subject–Verb Agreement**, អក្ខរាវិរុទ្ធ និងវណ្ណយុត្តិមុនបញ្ចប់វិញ្ញាសា។`,
    body_en: `## 1. Brevet Paragraph Architecture (80–120 Words)
Combine a clear **Topic Sentence**, sequenced **Supporting Sentences** linked by *First, Furthermore, However, Therefore*, and a focused **Concluding Sentence**.

## 2. Connectors & Formal vs Informal Registers
Avoid double conjunctions (*Although... but...* or *Because... so...*), match *Although + Clause* vs *Despite + Noun/V-ing*, and choose *Yours faithfully/sincerely* for formal correspondence.`,
  },
  {
    id: "les-g9-moral-01",
    grade: 9,
    sort_order: 106,
    title_km: "នីតិរដ្ឋ សិទ្ធិកុមារ (អ.ស.ប.) និងច្បាប់ចរាចរណ៍ផ្លូវគោក",
    title_en: "Rule of Law, UN Child Rights & Road Traffic Law",
    summary_km: "គោលការណ៍នីតិរដ្ឋ សិទ្ធិជាមូលដ្ឋានទាំង ៤ របស់កុមារ (UN CRC) និងបទប្បញ្ញត្តិសុវត្ថិភាពចរាចរណ៍",
    summary_en: "Rule of law equality, four pillars of UN Child Rights (CRC), and Cambodia's road traffic safety responsibilities",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-01" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩)
- ពន្យល់ពីអត្ថន័យ **នីតិរដ្ឋ (Rule of Law)** និងភាពស្មើគ្នាចំពោះមុខច្បាប់។
- វិភាគ **សិទ្ធិជាមូលដ្ឋានទាំង ៤ របស់កុមារ** ក្រោមអនុសញ្ញា អ.ស.ប. (UN CRC ១៩៨៩) និងកាតព្វកិច្ចសុវត្ថិភាពចរាចរណ៍។

## ២. នីតិរដ្ឋ និងសិទ្ធិកុមារទាំង ៤ ប្រការ (ក្រោមអាយុ ១៨ ឆ្នាំ)
- **នីតិរដ្ឋ៖** ប្រជាពលរដ្ឋគ្រប់រូប (ទោះមានឋានៈ ឬទ្រព្យសម្បត្តិបែបណា) រួមទាំងមន្ត្រីរដ្ឋ ត្រូវគោរពច្បាប់រដ្ឋស្មើៗគ្នា។
- **សិទ្ធិកុមារទាំង ៤ (UN CRC):**
  1. **សិទ្ធិរស់រានមានជីវិត (Survival):** ទទួលអាហារូបត្ថម្ភ ទឹកស្អាត លំនៅឋាន និងការព្យាបាលជំងឺ។
  2. **សិទ្ធិទទួលការការពារ (Protection):** រួចផុតពីហិង្សា ពលកម្មកុមារធ្ងន់ធ្ងរ ការជួញដូរ និងការរំលោភបំពាន។
  3. **សិទ្ធិទទួលការអភិវឌ្ឍ (Development):** ទទួលការអប់រំ ព័ត៌មាន និងពេលលេងកម្សាន្តសមរម្យ។
  4. **សិទ្ធិចូលរួម (Participation):** សម្តែងមតិយោបល់ដោយសេរី និងការពារផលប្រយោជន៍កុមារ។

## ៣. ច្បាប់ចរាចរណ៍ផ្លូវគោកកម្ពុជា
- ពាក់មួកសុវត្ថិភាពត្រឹមត្រូវទាំងអ្នកបើកបរ និងអ្នករួមដំណើរ (រួមទាំងកុមារ) លើទោចក្រយានយន្ត។
- គោរពភ្លើងស្តុប (ក្រហមឈប់, លឿងប្រុងប្រយ័ត្ន, បៃតងទៅ) ផ្លាកសញ្ញា ល្បឿនកំណត់ និង **ហាមដាច់ខាតបើកបរពេលស្រវឹង ឬប្រើទូរស័ព្ទ**។
- ដើរលើចិញ្ចើមផ្លូវ និងឆ្លងផ្លូវតាមគំនូសស (Zebra Crossing) ដោយមើលឆ្វេង-ស្តាំជានិច្ច។

## ៤. ទំនាក់ទំនងរវាង សិទ្ធិ និង កាតព្វកិច្ច
ការប្រើសិទ្ធិត្រូវផ្សារភ្ជាប់នឹងកាតព្វកិច្ចគោរពសិទ្ធិអ្នកដទៃ និងច្បាប់សង្គម។ ឧ. កុមារមានសិទ្ធិរៀនសូត្រ ហើយមានកាតព្វកិច្ចគោរពវិន័យសាលា និងគ្រូបង្រៀន។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. អនុសញ្ញា UN CRC កំណត់កុមារជាមនុស្សក្រោមអាយុ **១៨ ឆ្នាំ** និងមានសិទ្ធិស្នូល **៤ ក្រុម** (រស់រាន ការពារ អភិវឌ្ឍ ចូលរួម)។
2. ការពាក់មួកសុវត្ថិភាព និងគោរពភ្លើងសញ្ញាមិនមែនគ្រាន់តែជៀសវាងការផាកពិន័យទេ តែការពារអាយុជីវិតខ្លួនឯង និងអ្នកដទៃ។`,
    body_en: `## 1. Rule of Law & UN CRC Child Rights (< 18 Years)
Rule of law binds all citizens and state officials equally. Under the UN Convention on the Rights of the Child (CRC), children hold four pillars: **Survival, Protection, Development, and Participation**.

## 2. Road Safety Law
Consistent helmet use, respecting traffic lights and zebra crossings, obeying speed limits, and zero impaired or distracted driving preserve public life.`,
  },
  {
    id: "les-g9-moral-02",
    grade: 9,
    sort_order: 112,
    title_km: "ស្ថាប័នប្រជាធិបតេយ្យ រដ្ឋធម្មនុញ្ញ និងការបោះឆ្នោត",
    title_en: "Democratic Institutions, Constitutional Monarchy & Elections",
    summary_km: "បែងចែកអំណាចទាំង ៣ (នីតិប្បញ្ញត្តិ នីតិប្រតិបត្តិ តុលាការ) រដ្ឋសភា-ព្រឹទ្ធសភា និងសិទ្ធិបោះឆ្នោតអាយុ ១៨+",
    summary_en: "Cambodia's constitutional monarchy, separation of powers (Legislative, Executive, Judicial), and democratic elections at age 18",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g9-moral-02" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី ៩)
- បង្ហាញពីលក្ខណៈនៃ **របបរាជាធិបតេយ្យអាស្រ័យរដ្ឋធម្មនុញ្ញ** និងការបែងចែកអំណាចរដ្ឋទាំង **៣**។
- យល់ដឹងពី **សិទ្ធិបោះឆ្នោត (អាយុ ១៨+)** និង **សិទ្ធិឈរឈ្មោះ (អាយុ ២៥+)** តាមរដ្ឋធម្មនុញ្ញឆ្នាំ ១៩៩៣។

## ២. ការបែងចែកអំណាចកំពូលទាំង ៣ (Separation of Powers)
1. **អំណាចនីតិប្បញ្ញត្តិ (Legislative) — រដ្ឋសភា & ព្រឹទ្ធសភា៖** តាក់តែង អនុម័តច្បាប់ និងតាមដានគោលនយោបាយរាជរដ្ឋាភិបាល (អាណត្តិរដ្ឋសភា ៥ ឆ្នាំ, ព្រឹទ្ធសភា ៦ ឆ្នាំ)។
2. **អំណាចនីតិប្រតិបត្តិ (Executive) — រាជរដ្ឋាភិបាល៖** ដឹកនាំប្រទេស គ្រប់គ្រងរដ្ឋបាល និងអនុវត្តច្បាប់-ថវិកាជាតិ (ដឹកនាំដោយនាយករដ្ឋមន្ត្រី)។
3. **អំណាចតុលាការ (Judicial) — តុលាការគ្រប់ជាន់ថ្នាក់៖** ឯករាជ្យ ជំនុំជម្រះក្តី រក្សាយុត្តិធម៌ និងការពារសិទ្ធិសេរីភាពពលរដ្ឋ (សាលាដំបូង សាលាឧទ្ធរណ៍ តុលាការកំពូល)។

## ៣. តួនាទីព្រះមហាក្សត្រ និងបាវចនាជាតិ
- ព្រះមហាក្សត្រខ្មែរទ្រង់ **«គ្រងរាជ្យសម្បត្តិ ប៉ុន្តែទ្រង់មិនកាន់អំណាចឡើយ»** (ទ្រង់ជានិមិត្តរូបនៃឯកភាពជាតិ និងនិរន្តរភាពជាតិ)។
- បាវចនាជាតិកម្ពុជា៖ **«ជាតិ សាសនា ព្រះមហាក្សត្រ»**។

## ៤. ការបោះឆ្នោតតាមបែបប្រជាធិបតេយ្យ
- ពលរដ្ឋខ្មែរមានអាយុចាប់ពី **១៨ ឆ្នាំឡើងទៅ** មានសិទ្ធិបោះឆ្នោតដោយ **សេរី ស្មើភាព ត្រឹមត្រូវ ទៀងទាត់ និងសម្ងាត់**; អាយុ **២៥ ឆ្នាំឡើងទៅ** មានសិទ្ធិឈរឈ្មោះជាតំណាងរាស្ត្រ។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡងឌីប្លូម
1. ច្បាប់កំពូលរបស់ព្រះរាជាណាចក្រកម្ពុជាគឺ **រដ្ឋធម្មនុញ្ញឆ្នាំ ១៩៩៣** (គណៈកម្មាធិការត្រួតពិនិត្យធម្មនុញ្ញភាពគឺ **ក្រុមប្រឹក្សាធម្មនុញ្ញ**)។
2. អំណាចទាំង ៣ (នីតិប្បញ្ញត្តិ នីតិប្រតិបត្តិ តុលាការ) បំពេញមុខងារដាច់ដោយឡែក ដើម្បីធានាតុល្យភាព និងនីតិរដ្ឋ។`,
    body_en: `## 1. Constitutional Monarchy & Separation of Powers
Under Cambodia's 1993 Constitution (*Nation, Religion, King*), the Monarch reigns as unifying symbol without governing, while state authority divides among **Legislative** (National Assembly & Senate), **Executive** (Royal Government), and independent **Judicial** courts.

## 2. Democratic Elections
Citizens aged 18+ hold universal, equal, secret voting rights; citizens aged 25+ may stand for National Assembly office.`,
  },

  // ============================================================================
  // GRADE 10 — UPPER SECONDARY FOUNDATION
  // ============================================================================
  {
    id: "les-g10-khmer-01",
    grade: 10,
    sort_order: 101,
    title_km: "រឿងរាមកេរ្តិ៍ ៖ ព្រះរាមលើកធ្នូ ទស្សនវិជ្ជា និងចលនាព្រាហ្មណ៍និយម (Ch. 3)",
    title_en: "Reamker Epic: Rama's Bow, Philosophy & Brahmanist Movement",
    summary_km: "MoEYS មេរៀនទី ៣ ៖ ឈុតព្រះរាមលើកធ្នូសរ ចម្បាំងក្រុងរាពណ៍ តួនាទីហនុមាន និងលក្ខណៈអក្សរសិល្ប៍ព្រាហ្មណ៍និយម",
    summary_en: "Analyzes MoEYS Ch. 3 Reamker excerpts (Rama lifting Shiva's bow, Dharma vs Adharma) and Khmer Brahmanist epic conventions",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g10-khmer-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS មេរៀនទី ៣)
- វិភាគឈុតឆាកដកស្រង់ **«ព្រះរាមលើកធ្នូ»** និងជម្លោះរវាងព្រះរាម ជាមួយក្រុងរាពណ៍ក្នុងរឿងរាមកេរ្តិ៍ខ្មែរ។
- សម្គាល់លក្ខណៈសំខាន់ៗនៃ **ចលនាអក្សរសិល្ប៍ព្រាហ្មណ៍និយម** និងការធ្វើខមេរូបនីយកម្ម (Khmerization) ពីរាមាយណៈឥណ្ឌា។

## ២. ខ្លឹមសារស្នូល និងតួអង្គសំខាន់ៗ
1. **ប្រភព និងកំណែទម្រង់ខ្មែរ៖**
   - រាមកេរ្តិ៍ខ្មែរមានប្រភពពីមហាកាព្យរាមាយណៈរបស់ឥសីវ៉ាល់មិគី ប៉ុន្តែកវីខ្មែរបានកែច្នៃតាមទំនៀមទម្លាប់ សាសនា និងឈុតឆាកល្ខោនខោល/ស្បែកធំ។
2. **តួអង្គតំណាងធម៌ និងអធម៌៖**
   - **ព្រះរាម៖** អវតារព្រះនារាយណ៍ តំណាង **ធម៌ (Dharma)** សច្ចធម៌ និងភាពជាអ្នកដឹកនាំដ៏ប្រសើរ។
   - **នាងសីតា៖** បុត្រីចិញ្ចឹមព្រះបាទជនក តំណាងភក្តីភាព និងសេចក្តីថ្លៃថ្នូរ។
   - **ព្រះលក្ស្មណ៍ & ហនុមាន៖** តំណាងភាតរភាព សេនាធិការឆ្លាតវៃ និងភក្តីភាពមោះមុត។
   - **ក្រុងរាពណ៍៖** ស្តេចយក្សនគរលង្កា តំណាង **អធម៌ (Adharma)** លោភៈ ទោសៈ និងការបំពានសីលធម៌។

## ៣. ឧទាហរណ៍វិភាគពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic (អង្គហេតុរឿង)៖** នៅក្រុងមិថិលា មានតែព្រះរាមមួយអង្គគត់ដែលអាចលើក និងទាញធ្នូជ័យរបស់ព្រះឥសូរដាច់ជាពីរដើម្បីទទួលនាងសីតាជាមហេសី។
- **Medium (ចលនាព្រាហ្មណ៍និយម)៖** សម្គាល់ដោយតួអង្គទេវៈ អវតារ ឥសី សត្វអច្ឆរិយៈ វេទមន្ត (សរព្រហ្មាស្ត្រ) និងទំនាស់រវាង **ធម៌ និងអធម៌**។
- **Advanced (ទស្សនវិជ្ជាខ្មែរ)៖** ជ័យជម្នះរបស់ព្រះរាមលើក្រុងរាពណ៍បង្ហាញថា អធម៌អាចខ្លាំងក្លាបណ្តោះអាសន្ន ប៉ុន្តែធម៌ដែលមានសាមគ្គីភាព និងគុណធម៌តែងឈ្នះជានិច្ច ព្រមទាំងមានឥទ្ធិពលពុទ្ធសាសនាចូលលាយឡំ (ជាតិជនខ្មែរចាត់ទុកព្រះរាមដូចព្រះពោធិសត្វ)។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ច្រឡំថា រាមកេរ្តិ៍ខ្មែរចម្លងទាំងស្រុងពីឥណ្ឌា៖** ខ្មែរមានលក្ខណៈប្លែកពិសេស (ដូចជាតួនាទីកំប្លែង ជីវិតធម្មជាតិខ្មែរ និងរបាំព្រះរាជទ្រព្យ)។
- **ច្រឡំចលនាអក្សរសិល្ប៍៖** រាមកេរ្តិ៍ស្ថិតក្នុងចលនា **ព្រាហ្មណ៍និយម** (មានលាយពុទ្ធនិយមខ្លះ) មិនមែនជាតកទេ!

## ៥. ការអនុវត្តក្នុងជីវិតពិត និងបេតិកភណ្ឌ (Cultural Heritage Application)
ឈុតឆាករឿងរាមកេរ្តិ៍ត្រូវបានឆ្លាក់លើជញ្ជាំងប្រាសាទអង្គរវត្ត បន្ទាយស្រី និងបន្តសម្តែងក្នុងល្ខោនខោល (មរតកវប្បធម៌អរូបីនៃមនុស្សជាតិ UNESCO ២០១៨)។`,
    body_en: `## Classical Reamker Analysis (MoEYS Ch. 3)
Examines the 'Rama Lifts the Bow' episode, key character archetypes (Rama, Sita, Hanuman, Ravana), Khmerization of Ramayana, and Brahmanist literary hallmarks.`,
  },
  {
    id: "les-g10-khmer-02",
    grade: 10,
    sort_order: 104,
    title_km: "កាព្យបទព្រហ្មគីតិ ឥន្ទ្រជិត និងកាព្យរូបារម្មណ៍ (Ch. 5)",
    title_en: "Brahmagit, Indrajit Meters & Poetic Imagery",
    summary_km: "MoEYS មេរៀនទី ៥ ៖ រង្វាស់ព្យាង្គ ៤ ឃ្លា (៥-៦-៥-៦ vs ៧-៧-៧-៧) ចំណាប់ចួន កាព្យរូបារម្មណ៍ និងសំនួនប្រៀបធៀប",
    summary_en: "Syllable matrices, internal rhyme schemes, sensory imagery (poetic imagery), and figurative comparison in classical Khmer verse",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g10-khmer-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS មេរៀនទី ៥)
- រាប់ចំនួនព្យាង្គ ឃ្លា និងគូសដ្យាក្រាមចំណាប់ចួននៃ **បទព្រហ្មគីតិ** និង **បទឥន្ទ្រជិត**។
- វិភាគ **កាព្យរូបារម្មណ៍ (Poetic Imagery)** និងសិល្បៈប្រៀបធៀបក្នុងអត្ថបទកំណាព្យខ្មែរ។

## ២. ក្បួនគ្រឹះនៃបទកាព្យថ្នាក់ទី ១០
1. **បទព្រហ្មគីតិ (Brahmagit — 22 ព្យាង្គ / ១ ល្បះ)៖**
   - រចនាសម្ព័ន្ធ៖ **៤ ឃ្លា** គឺ ឃ្លាទី ១ = **៥** ព្យាង្គ, ឃ្លាទី ២ = **៦** ព្យាង្គ, ឃ្លាទី ៣ = **៥** ព្យាង្គ, ឃ្លាទី ៤ = **៦** ព្យាង្គ ($\\mathbf{5-6-5-6}$ = $22$)។
   - ចំណាប់ចួនក្នុងវគ្គ៖ ព្យាង្គទី ៥ ឃ្លាទី ១ ចួនព្យាង្គទី ៣ ឃ្លាទី ២; ព្យាង្គទី ៦ ឃ្លាទី ២ ចួនព្យាង្គទី ៥ ឃ្លាទី ៣; ព្យាង្គទី ៥ ឃ្លាទី ៣ ចួនព្យាង្គទី ៣ ឃ្លាទី ៤ (បើរលំចួនចុងល្បះឆ្លងទៅល្បះថ្មី)។
   - និយមប្រើក្នុងរឿងរាមកេរ្តិ៍ និងច្បាប់ទូន្មានបុរាណ។
2. **បទឥន្ទ្រជិត (Indrajit — 28 ព្យាង្គ / ១ ល្បះ)៖**
   - រចនាសម្ព័ន្ធ៖ **៤ ឃ្លា**, ឃ្លានីមួយៗមាន **៧ ព្យាង្គ** ($\\mathbf{7-7-7-7} = 28$)។
   - មានការចួនរណ្តំតឹងរ៉ឹង និងកំណត់ល្បៈឈប់ (៣-៤ ឬ ៤-៣ តាមឃ្លា) ដែលផ្តល់សូរសំនៀងអង់អាច ក្លាហាន ឬទុក្ខព្រួយខ្លាំង (ប្រើញឹកញាប់ក្នុងឈុតចម្បាំងរឿងរាមកេរ្តិ៍)។

## ៣. ឧទាហរណ៍វិភាគពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic (រង្វាស់ព្យាង្គ)៖** បទព្រហ្មគីតិមាន $\\text{៥+៦+៥+៦} = \\mathbf{២២}$ ព្យាង្គ; បទឥន្ទ្រជិតមាន $\\text{៤ × ៧} = \\mathbf{២៨}$ ព្យាង្គ (ដូចបទពាក្យ ៧ ប៉ុន្តែមានគោលចួនខុសគ្នាខ្លះ)។
- **Medium (កាព្យរូបារម្មណ៍)៖** ការប្រើពាក្យបង្កើតរូបភាពតាមញ្ញាណទាំង ៥ (រូបារម្មណ៍ សោតារម្មណ៍ ឃានារម្មណ៍ ជីវ្ហារម្មណ៍ កាយារម្មណ៍) — ឧ. «សូរស័ព្ទទឹករលកបោកផាត់ច្រាំងថ្ម» បង្កើតសោតារម្មណ៍ និងរូបារម្មណ៍។
- **Advanced (វោហារសាស្ត្រ)៖** ការវិភាគឧបមានវោហារ (ដូច ហាក់បីដូច) រូបកវោហារ (ប្រៀបធៀបផ្ទាល់) និងអតិសយវោហារ (និយាយពន្លើសដើម្បីបញ្ជាក់អារម្មណ៍ខ្លាំង)។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ច្រឡំបទព្រហ្មគីតិ (៥-៦-៥-៦ = ២២) ជាមួយបទបន្ទោលកាក (៤-៦-៤-៦ = ២០)៖** ខុសគ្នាត្រង់ឃ្លាសេស (៥ ទល់នឹង ៤ ព្យាង្គ)!
- **ភ្លេចបញ្ជាក់ «សំនួនប្រៀបធៀប» ពេលសិក្សាកាព្យរូបារម្មណ៍៖** រូបារម្មណ៍សំដៅលើរូបភាពផ្លូវចិត្តតាមញ្ញាណ មិនមែនត្រឹមតែគំនូរទេ។

## ៥. ការអនុវត្តក្នុងសិល្បៈ និងតែងកំណាព្យ (Creative Verse Application)
សិស្សអាចសម្គាល់បទកាព្យក្នុងស្មូត ល្ខោនយីកេ-បាសាក់ និងតែងកាព្យទំនើបអបអរវប្បធម៌ជាតិបានត្រឹមត្រូវតាមក្បួនចួនខ្មែរ។`,
    body_en: `## Classical Meters: Brahmagit (5-6-5-6) & Indrajit (7-7-7-7)
Contrasts 22-syllable Brahmagit against 28-syllable Indrajit stanzas, internal rhyme chains, sensory imagery, and comparative poetic devices.`,
  },
  {
    id: "les-g10-hist-01",
    grade: 10,
    sort_order: 102,
    title_km: "ការផ្លាស់ប្តូររាជធានីពីអង្គរមកចតុមុខ និងទួលបាសាន (សតវត្សទី ១៥)",
    title_en: "Post-Angkor Relocation: Toul Basan & Chaktomuk (15th Century)",
    summary_km: "មូលហេតុចាកចេញពីអង្គរ ១៤៣១, ព្រះបាទពញាយ៉ាត ប្រព័ន្ធប្រសព្វទន្លេចតុមុខ និងការផ្លាស់ប្តូរសេដ្ឋកិច្ចដីសើម-ពាណិជ្ជកម្ម",
    summary_en: "Causes of the 1431 Angkor withdrawal, King Ponhea Yat at Toul Basan & Chaktomuk, and transition from hydraulic farming to river trade",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g10-hist-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូក ១)
- វិភាគមូលហេតុជាច្រើនផ្នែក (សង្គ្រាម ប្រព័ន្ធធារាសាស្ត្រ បរិស្ថាន និងការកើនឡើងនៃពាណិជ្ជកម្មតាមសមុទ្រ) ដែលជំរុញឱ្យមានការប្តូររាជធានីពីអង្គរនៅឆ្នាំ **១៤៣១**។
- ពន្យល់ពីគុណសម្បត្តិភូមិសាស្ត្រយុទ្ធសាស្ត្រនៃ **ទួលបាសាន** (កំពង់ចាម) និង **ប្រសព្វចតុមុខ** (ភ្នំពេញ) ក្រោមព្រះបាទ **ពញាយ៉ាត**។

## ២. ខ្លឹមសារស្នូល និងកាលប្បវត្តិ
1. **ការដួលរលំអង្គរ និងកត្តាជំរុញ (១៤៣១)៖**
   - **កត្តាខាងក្រៅ៖** ការវាយលុកពីនគរអយុធ្យា (១៤៣១) ធ្វើឱ្យរាជធានីអង្គររងការខូចខាត និងមិនអាចការពារព្រំដែនខាងលិចបានសុវត្ថិភាព។
   - **កត្តាខាងក្នុង និងបរិស្ថាន (ទ្រឹស្តីបុរាណវិទ្យាទំនើប)៖** វិបត្តិសំណឹកដីល្បាប់ក្នុងប្រឡាយបារាយណ៍បុរាណ, ការប្រែប្រួលអាកាសធាតុ (គ្រោះរាំងស្ងួត និងទឹកជំនន់ឆ្លាស់គ្នាខ្លាំង) និងការផ្លាស់ប្តូរសេដ្ឋកិច្ចពីកសិកម្មស្រូវផ្ទៃក្នុងទៅជា **ពាណិជ្ជកម្មផ្លូវសមុទ្រ (Maritime Trade Boom)**។
2. **ការតាំងរាជធានីនៅទួលបាសាន និងចតុមុខ (១៤៣១–១៤៣៤)៖**
   - ព្រះបាទ **ពញាយ៉ាត** ដំបូងតាំងនៅ **ទួលបាសាន** (ស្រុកស្រីសន្ធរ ខេត្តកំពង់ចាម) ប៉ុន្តែជួបទឹកជំនន់ខ្លាំង។
   - ទ្រង់ក៏ផ្លាស់មកតាំងនៅ **ចតុមុខ (ភ្នំពេញ ១៤៣៤)** ត្រង់ចំណុចប្រសព្វទន្លេ ៤ មុខ (មេគង្គលើ មេគង្គក្រោម បាសាក់ ទន្លេសាប) ដើម្បីចូលរួមបណ្តាញពាណិជ្ជកម្មសមុទ្រអាស៊ី។

## ៣. ឧទាហរណ៍វិភាគពីងាយទៅកម្រិតខ្ពស់
- **Basic:** ឆ្នាំ **១៤៣១** ជាព្រឹត្តិការណ៍ប្តូរសម័យកាលពី «សម័យអង្គរ» មក «សម័យកណ្តាល» (Post-Angkor / Middle Period)។
- **Medium:** ហេតុអ្វីទ្រង់ចាកចេញពីទួលបាសានទៅចតុមុខ? ទួលបាសានរងទឹកជំនន់ធំលិចរាជធានី ឯចតុមុខមានដីទួលខ្ពស់ក្បែរវត្តភ្នំ និងគ្រប់គ្រងផ្លូវទឹក ៤ ទិស។
- **Advanced:** តាមការស្រាវជ្រាវ LiDAR សម័យអង្គរមិនមែន «រលាយបាត់ទាំងស្រុង» ទេ — អង្គរវត្តនៅតែជាទីសក្ការៈព្រះពុទ្ធសាសនាថេរវាទ រីឯមជ្ឈមណ្ឌលនយោបាយ-សេដ្ឋកិច្ចផ្លាស់ប្តូរទៅភាគខាងត្បូងក្បែរសមុទ្រ។

## ៤. កំហុសជួបប្រទះញឹកញាប់
- កុំគិតថាខ្មែរបោះបង់ប្រាសាទអង្គរដោយសារសង្គ្រាមតែមួយមុខ — ការផ្លាស់ប្តូរមូលដ្ឋានសេដ្ឋកិច្ចទៅពាណិជ្ជកម្មទន្លេ-សមុទ្រ និងបម្រែបម្រួលបរិស្ថានប្រព័ន្ធធារាសាស្ត្រដើរតួនាទីធំណាស់។

## ៥. តម្លៃប្រវត្តិសាស្ត្រដល់បច្ចុប្បន្ន
ទីតាំងប្រសព្វចតុមុខដែលព្រះបាទពញាយ៉ាតជ្រើសរើសនៅឆ្នាំ ១៤៣៤ គឺជាគ្រឹះនៃរាជធានី **ភ្នំពេញ** មជ្ឈមណ្ឌលសេដ្ឋកិច្ចកម្ពុជាសព្វថ្ងៃ។`,
    body_en: `## Post-Angkor Transition: Toul Basan & Chaktomuk (MoEYS G10 Ch. 1)
Examines Ayutthaya pressure (1431), hydraulic/climate fragility, the Asian maritime trade shift, and King Ponhea Yat's strategic move to Chaktomuk (1434).`,
  },
  {
    id: "les-g10-hist-02",
    grade: 10,
    sort_order: 105,
    title_km: "សម័យលង្វែក ៖ កំពង់ផែពាណិជ្ជកម្មអន្តរជាតិ និងមេរៀនឆ្នាំ ១៥៩៤",
    title_en: "The Longvek Era: Golden Entrepôt & Citadel Fall (1516–1594)",
    summary_km: "រជ្ជកាលព្រះបាទអង្គចន្ទទី១ ប្រព័ន្ធការពារបន្ទាយឬស្សី ការទូតអឺរ៉ុប-អាស៊ី ប្រាក់ស្លឹង និងការបែកបន្ទាយលង្វែក ១៥៩៤",
    summary_en: "King Ang Chan I's Longvek citadel, international merchants (Portugal, Spain, Japan, China), coinage economy, and 1594 fall",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g10-hist-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូក ១)
- សិក្សាពីភាពរុងរឿងនៃបន្ទាយ **លង្វែក** (កំពង់ឆ្នាំង) ក្រោមរជ្ជកាលព្រះបាទ **អង្គចន្ទទី ១ (១៥១៦–១៥៦៦)**។
- វិភាគទំនាក់ទំនងពាណិជ្ជកម្មអន្តរជាតិ និងមេរៀនប្រវត្តិសាស្ត្រពីការបែកបន្ទាយលង្វែកនៅឆ្នាំ **១៥៩៤**។

## ២. ខ្លឹមសារស្នូល
1. **ការកសាងបន្ទាយលង្វែក និងជ័យជម្នះសេដ្ឋកិច្ច៖**
   - ព្រះបាទអង្គចន្ទទី ១ បានលើកទ័ពបង្រួបបង្រួមជាតិឡើងវិញ និងកសាងបន្ទាយលង្វែកព័ទ្ធជុំវិញដោយ **គូទឹក និងរបងឬស្សីក្រាស់កម្រិតកំពែង**។
   - បោះពុម្ពរូបិយវត្ថុប្រាក់បុរាណ (**ប្រាក់ស្លឹង-ហង្ស**) ជំរុញពាណិជ្ជកម្មជាមួយឈ្មួញ **ព័រទុយហ្គាល់ អេស្ប៉ាញ ជប៉ុន ចិន អារ៉ាប់** ដែលនាំគ្រឿងទេស ភ្លុកដំរី ឈើក្រអូប និងស្បែកសត្វចេញទៅទីផ្សារសកល។
   - កសាងព្រះវិហារ និងគម្ពីរព្រះពុទ្ធសាសនា ព្រមទាំង **ព្រះគោ និងព្រះកែវ** ជានិមិត្តរូបគម្ពីរវិជ្ជា និងសិរីមង្គលជាតិ។
2. **ការបែកបន្ទាយលង្វែក (គ.ស. ១៥៩៤)៖**
   - ក្រោយមក កើតវិបត្តិដណ្តើមរាជ្យផ្ទៃក្នុង (ឧ. រជ្ជកាលសត្ថាទី១) និងការវាយលុកពីសៀម (នរេស្វរ)។
   - តាមប្រវត្តិសាស្ត្រប្រជាប្រិយ និងពង្សាវតារ សត្រូវបានប្រើល្បិច **បាញ់ប្រាក់ដួងចូលក្នុងរបងឬស្សី** — ប្រជារាស្ត្រនាំគ្នាកាប់ឆ្ការឬស្សីរើសប្រាក់ធ្វើឱ្យរបងការពារធ្លុះធ្លាយ នាំទៅដល់ការបែកបន្ទាយឆ្នាំ **១៥៩៤** និងការនាំយកគម្ពីរក្បួនខ្នាត-ព្រះគោព្រះកែវទៅបរទេស!

## ៣. ឧទាហរណ៍វិភាគពីងាយទៅកម្រិតខ្ពស់
- **Basic:** លង្វែកស្ថិតក្នុងខេត្ត **កំពង់ឆ្នាំង** ចន្លោះសតវត្សទី ១៦, ក្លាយជាច្រកពាណិជ្ជកម្មអន្តរជាតិធំនៅអាស៊ីអាគ្នេយ៍។
- **Medium:** ហេតុអ្វីមានអ្នកផ្សព្វផ្សាយសាសនា និងឈ្មួញព័រទុយហ្គាល់-អេស្ប៉ាញច្រើននៅលង្វែក? ព្រោះពួកគេគ្រប់គ្រងម៉ាឡាកា (១៥១១) និងម៉ានីល ហើយស្វែងរកទំនាក់ទំនងយោធា-ពាណិជ្ជកម្មនៅឥណ្ឌូចិន។
- **Advanced (វិភាគនិមិត្តរូបល្បិចបាញ់ប្រាក់ដួង)៖** ក្រៅពីល្បិចយោធា កំណត់ត្រាពង្សាវតារបង្កប់ **មេរៀនសីលធម៌ជាតិ**៖ ការប្រហែសការពារជាតិព្រោះលោភលន់សម្បត្តិបច្ចុប្បន្ន (ដូចកាប់របងឬស្សីរើសប្រាក់) និងវិបត្តិសាមគ្គីភាពផ្ទៃក្នុងធ្វើឱ្យបាត់បង់មជ្ឈមណ្ឌលវប្បធម៌។

## ៤. កំហុសជួបប្រទះញឹកញាប់
- កុំច្រឡំរាជធានីលង្វែក (ព្រះបាទអង្គចន្ទទី១ សតវត្សទី ១៦) ជាមួយសម័យឧដុង្គ (ព្រះបាទជ័យជេដ្ឋាទី២ ឆ្នាំ ១៦២០)។

## ៥. មេរៀនសម្រាប់សម័យទំនើប
មេរៀនប្រវត្តិសាស្ត្រលង្វែករំលឹកពីសារៈសំខាន់នៃ **សាមគ្គីភាពជាតិ ការអប់រំរក្សាគម្ពីរវិជ្ជា និងការមិនលោភលន់ប្រយោជន៍ខ្លីភ្លេចសន្តិសុខជាតិ**។`,
    body_en: `## Longvek Maritime Entrepôt & 1594 Fall (MoEYS G10 Ch. 1)
Details King Ang Chan I's international trade boom, bamboo-fortified defenses, silver hamsa coinage, European/Asian traders, and historical lessons from the 1594 collapse.`,
  },
  {
    id: "les-g10-geo-01",
    grade: 10,
    sort_order: 103,
    title_km: "ធនធានរ៉ែ ថាមពលស្អាត និងកសិឧស្សាហកម្មកម្ពុជា",
    title_en: "Mineral Wealth, Clean Energy Transition & Agro-Industry",
    summary_km: "ផែនទីរ៉ែមាស-ដែក-បុកស៊ីត-កំបោរ, ប្រភពអគ្គិសនីវារីអគ្គិសនី-ពន្លឺព្រះអាទិត្យ, និងការកែច្នៃកសិផលនាំចេញ",
    summary_en: "Spatial distribution of Cambodian minerals (gold, bauxite, limestone), hydropower + solar grid mix, and agricultural value chains",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g10-geo-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូក ១)
- កំណត់ទីតាំងភូមិសាស្ត្រនៃ **ធនធានរ៉ែសំខាន់ៗ** (រ៉ែលោហៈ រ៉ែអលោហៈ និងត្បូង) នៅកម្ពុជា។
- វិភាគការផ្លាស់ប្តូរ **ប្រភពថាមពលអគ្គិសនី** (ពីធ្យូងថ្មទៅវារីអគ្គិសនី និងថាមពលពន្លឺព្រះអាទិត្យ) និងតួនាទីនៃ **កសិឧស្សាហកម្ម**។

## ២. ខ្លឹមសារស្នូល
1. **ផែនទីធនធានរ៉ែ និងឧស្សាហកម្មទាញយកផល៖**
   - **រ៉ែមាស៖** អូរខ្វាវ (ខេត្តមណ្ឌលគិរី), រមណីយ (ព្រះវិហារ) និងកំពង់ធំ — អាជីវកម្មទំនើបត្រូវភ្ជាប់ **EIA** ការពារបរិស្ថានទឹក។
   - **រ៉ែដែក និងបុកស៊ីត (អាលុយមីញ៉ូម)៖** ភ្នំដែក (ព្រះវិហារ) និងខ្ពង់រាបបាសាល់មណ្ឌលគិរី។
   - **រ៉ែសំណង់ និងត្បូង៖** ថ្មកំបោរផលិតស៊ីម៉ង់ត៍នៅ **កំពត និងបាត់ដំបង**, ត្បូងកណ្តៀង-ទទឹមនៅ **ប៉ៃលិន**, និងហ្សៀកុងនៅ **រតនគិរី**។
2. **សន្តិសុខថាមពល និងការផ្លាស់ប្តូរទៅថាមពលបៃតង៖**
   - **វារីអគ្គិសនី (Hydropower):** សេសានក្រោម ២ (ស្ទឹងត្រែង), កំចាយ (កំពត), តាតៃ-ឫស្សីជ្រុំ (កោះកុង) — ផ្តល់ថាមពលច្រើននៅរដូវវស្សា តែថយចុះនៅរដូវប្រាំង។
   - **ថាមពលពន្លឺព្រះអាទិត្យ (Solar PV):** កសិដ្ឋានសូឡានៅ **កំពង់ស្ពឺ បាវិត-ស្វាយរៀង ពោធិ៍សាត់ និងបន្ទាយមានជ័យ** ជួយបំពេញអគ្គិសនីពេញលេញនៅ **រដូវប្រាំងមេឃស្រឡះ** (ពេលទំនប់វារីមានទឹកតិច)!
3. **ការធ្វើពិពិធកម្មកសិកម្ម និងកសិឧស្សាហកម្ម៖** ពីការនាំចេញវត្ថុធាតុដើមឆៅ (ស្រូវ ដំឡូងមី កៅស៊ូ ស្វាយចន្ទី) ទៅជា **ការកែច្នៃតម្លៃបន្ថែម** (អង្ករក្រអូបវេចខ្ចប់ស្តង់ដារ ម្សៅដំឡូងមី គ្រាប់ស្វាយចន្ទីលីង និងកៅស៊ូក្រេប)។

## ៣. ឧទាហរណ៍វិភាគពីងាយទៅកម្រិតខ្ពស់
- **Basic:** ថ្មកំបោរនៅខេត្ត **កំពត** និង **បាត់ដំបង** ជាវត្ថុធាតុដើមស្នូលផលិតស៊ីម៉ង់ត៍សំណង់កម្ពុជា។
- **Medium:** ហេតុអ្វីថាមពលពន្លឺព្រះអាទិត្យ (Solar) ត្រូវគ្នាឥតខ្ចោះជាមួយទំនប់វារីអគ្គិសនីនៅកម្ពុជា? ព្រោះនៅរដូវប្រាំង (វិច្ឆិកា–មេសា) ទឹកវារីស្រកទាប ចំពេលកម្តៅថ្ងៃក្តៅខ្លាំងគ្មានពពក ធ្វើឱ្យ Solar ផលិតភ្លើងបានអតិបរមា!
- **Advanced:** ហេតុអ្វីការនាំចេញ **គ្រាប់ស្វាយចន្ទីកែច្នៃ** បង្កើនប្រាក់ចំណូលជាតិច្រើនជាងការលក់គ្រាប់ឆៅ? ព្រោះខ្សែច្រវាក់កែច្នៃបង្កើតការងារក្នុងស្រុក រក្សាប្រាក់ចំណេញឧស្សាហកម្ម និងកាត់បន្ថយការពឹងផ្អែកតម្លៃវត្ថុធាតុដើម។

## ៤. កំហុសជួបប្រទះញឹកញាប់
- កុំគិតថាថាមពលវារីអគ្គិសនីគ្មានផលប៉ះពាល់ — ទំនប់ធំៗប៉ះពាល់ដល់ការធ្វើចំណាកស្រុករបស់ត្រី និងដីល្បាប់ ទើបកម្ពុជាផ្តោតការអភិវឌ្ឍ Solar បន្ថែមជំនួសការសាងសង់ទំនប់លើដងមេគង្គមេ។

## ៥. ការអនុវត្តជាក់ស្តែង
យុទ្ធសាស្ត្រថាមពលស្អាតរបស់កម្ពុជាមានគោលដៅបង្កើនចំណែកថាមពលកកើតឡើងវិញលើស $70\\%$ ត្រឹមឆ្នាំ ២០៣០។`,
    body_en: `## Mineral Wealth, Clean Energy & Agro-Industry (MoEYS G10 Ch. 1)
Maps Cambodia's minerals, explains seasonal complementarity between monsoon hydropower and dry-season solar farms, and examines agro-industrial value-added exports.`,
  },
  {
    id: "les-g10-geo-02",
    grade: 10,
    sort_order: 107,
    title_km: "ការអភិរក្សជីវចម្រុះ តំបន់ការពារ រ៉ាមសារ និងអេកូទេសចរណ៍",
    title_en: "Biodiversity Corridors, Ramsar Wetlands & Ecotourism",
    summary_km: "បណ្តាញតំបន់ការពារ >40% ផ្ទៃប្រទេស, ឧទ្យានជាតិ ដែនជម្រកសត្វព្រៃ តំបន់រ៉ាមសារ និងជីវភាពសហគមន៍ជីផាត-អារ៉ែង",
    summary_en: "Cambodia's >40% protected area system, national parks vs sanctuaries, Ramsar wetlands, and community ecotourism livelihoods",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g10-geo-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូក ១)
- បែងចែកប្រភេទតំបន់ការពារធម្មជាតិសំខាន់ៗរបស់កម្ពុជា៖ **ឧទ្យានជាតិ, ដែនជម្រកសត្វព្រៃ, តំបន់រ៉ាមសារ និងរបៀងជីវចម្រុះ**។
- វិភាគតួនាទីនៃ **អេកូទេសចរណ៍សហគមន៍ (CBET)** និងគម្រោងកាបូន **REDD+** ក្នុងការការពារព្រៃឈើ។

## ២. ខ្លឹមសារស្នូល
1. **ប្រព័ន្ធតំបន់ការពារធម្មជាតិកម្ពុជា (> 40% នៃផ្ទៃប្រទេស — ប្រមាណ 7.2 លានហិកតា)៖**
   - **ឧទ្យានជាតិ (National Parks):** គិរីរម្យ, ព្រះមុនីវង្ស បូកគោ, ភ្នំគូលែន, រាម (ព្រះសីហនុ), វីរៈជ័យ (រតនគិរី-ស្ទឹងត្រែង)។
   - **ដែនជម្រកសត្វព្រៃ (Wildlife Sanctuaries):** **ព្រៃឡង់**, ភ្នំឱរ៉ាល់, កែវសីមា, ស្រែពក, ជួរភ្នំក្រវាញខាងត្បូង (ជម្រកដំរីអាស៊ី ខ្ទីង ទោចម្កុដ)។
   - **តំបន់ដីសើមរ៉ាមសារ (Ramsar Sites — អន្តរជាតិ):** បឹងឆ្មា (ទន្លេសាប), ព្រែកទាល់, ស្ទឹងត្រែង (តំបន់ទឹកជួរមេគង្គ), កោះកាពិ (កោះកុង), ស្ទឹងសែន (កំពង់ធំ)។
   - **របៀងអភិរក្សជីវចម្រុះ (Biodiversity Corridors):** ច្រកដីព្រៃតភ្ជាប់តំបន់ការពារមួយទៅមួយទៀត ដើម្បីឱ្យសត្វព្រៃផ្លាស់ទី-បង្កាត់ពូជកុំឱ្យដាច់ពូជដោយការបំបែកជម្រក (Habitat Fragmentation)។
2. **អេកូទេសចរណ៍សហគមន៍ និងកាបូន REDD+៖** នៅ **ជីផាត (កោះកុង)**, **តាតៃ**, និង **ប្រជាសហគមន៍ព្រៃកែវសីមា** ប្រជាជនប្តូរពីការបរបាញ់-កាប់ឈើ មកធ្វើមគ្គុទ្ទេសក៍ទេសចរណ៍ និងលក់ឥណទានកាបូន REDD+ បង្កើនចំណូលថេរ។

## ៣. ឧទាហរណ៍វិភាគពីងាយទៅកម្រិតខ្ពស់
- **Basic:** តំបន់ **រ៉ាមសារ (Ramsar)** គឺជាតំបន់ **ដីសើមសំខាន់ជាអន្តរជាតិ** សម្រាប់បក្សីទឹក និងប្រព័ន្ធមច្ឆាជាតិ (ដូចជាព្រែកទាល់ បឹងឆ្មា កោះកាពិ)។
- **Medium:** ហេតុអ្វីអ្នកវិទ្យាសាស្ត្របង្កើត «របៀងអភិរក្សជីវចម្រុះ» រវាងឧទ្យានជាតិ ២ កុំឱ្យផ្លូវឬចំការកាត់ផ្តាច់ទាំងស្រុង? ព្រោះសត្វធំៗដូចដំរីត្រូវការផ្ទៃព្រៃតភ្ជាប់ដើម្បីរកចំណីតាមរដូវ និងរក្សាភាពចម្រុះហ្សែន។
- **Advanced:** ហេតុអ្វីគម្រោងកាបូន **REDD+ (កែវសីមា / ក្រវាញខាងត្បូង)** ជាយន្តការសេដ្ឋកិច្ចអន្តរជាតិការពារព្រៃឈើ? ព្រោះវាបម្លែងតម្លៃកាបូនដែលដើមឈើស្តុកទុក ($\\text{CO}_2$ Sink) ទៅជាថវិកាគាំទ្រសហគមន៍មូលដ្ឋាន និងអភិរក្សសត្វព្រៃ!

## ៤. កំហុសជួបប្រទះញឹកញាប់
- កុំច្រឡំ **ឧទ្យានជាតិ** (ទេសភាព-វប្បធម៌-ធម្មជាតិ ដូចបូកគោ គូលែន) ជាមួយ **តំបន់រ៉ាមសារ** (ផ្តោតលើប្រព័ន្ធដីសើមទឹកសាប-ឆ្នេរ)។

## ៥. ការអនុវត្តជាក់ស្តែង
ការទស្សនាតំបន់អេកូទេសចរណ៍គ្មានសំរាមប្លាស្ទិក និងការទិញផលិតផលសហគមន៍ជួយទ្រទ្រង់ប្រព័ន្ធការពារធម្មជាតិកម្ពុជា។`,
    body_en: `## Biodiversity Corridors, Ramsar Sites & Ecotourism (MoEYS G10 Ch. 1)
Examines Cambodia's >40% protected network, wildlife corridors countering fragmentation, Ramsar wetland habitats, and REDD+/community ecotourism models.`,
  },
  {
    id: "les-g10-eng-01",
    grade: 10,
    sort_order: 104,
    title_km: "Present Perfect vs Past Simple & Academic Texts",
    title_en: "Present Perfect vs Past Simple & Academic Texts",
    summary_km: "ភាពខុសគ្នារវាង Present Perfect (for/since/already/yet) និង Past Simple (ago/in 1995) ក្នុងអត្ថបទវិទ្យាសាស្ត្រ",
    summary_en: "Contrasting Present Perfect (ongoing relevance, for/since/yet) with finished Past Simple time markers in academic writing",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g10-eng-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Unit 1)
- បែងចែកការប្រើ **Past Simple ($V_2$)** សម្រាប់សកម្មភាពចប់មានកាលបរិច្ឆេទច្បាស់ ពី **Present Perfect ($have/has + V_3$)** សម្រាប់សកម្មភាពភ្ជាប់មកបច្ចុប្បន្ន។
- អនុវត្តពាក្យសម្គាល់ពេល៖ **for vs since**, **already vs yet**, និង **ever vs never**។

## ២. ក្បួនវេយ្យាករណ៍ស្នូល
1. **Past Simple ($Subject + V_2 / didn't + V_1$):**
   - ប្រើជាមួយកាលបរិច្ឆេទអតីតកាលច្បាស់លាស់ដែល **ចប់ដាច់ស្រឡះ** (*yesterday, last year, in 1999, ten minutes ago*)។
   - *Ex:* "Cambodia **joined** ASEAN on April 30, **1999**." (មិនប្រើ *has joined* ជាមួយ *in 1999* ទេ!)
2. **Present Perfect ($Subject + have/has + V_3$):**
   - សកម្មភាពចាប់ផ្តើមពីអតីត និង **នៅបន្តដល់បច្ចុប្បន្ន**៖ *for* + រយៈពេល (*for five years*) vs *since* + ចំណុចចាប់ផ្តើម (*since 2021*)។
   - បទពិសោធន៍ជីវិត ឬស្នាដៃដែលផ្តល់លទ្ធផលបច្ចុប្បន្ន៖ "Scientists **have recently developed** more efficient solar panels."
   - **already** (រួចហើយ — ប្រយោគវិជ្ជមាន) vs **yet** (នៅឡើយទេ — ចុងប្រយោគសំណួរ និងបដិសេធ)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** "Dara **visited** Angkor Wat last month." (Past Simple ព្រោះមាន *last month*) ទល់នឹង "Dara **has visited** Angkor Wat three times." (បទពិសោធន៍គ្មានឆ្នាំ)។
- **Medium:** ជ្រើសរើស **for** vs **since**: "She has studied STEM **for** three years" (= រយៈពេល) vs "She has studied STEM **since** Grade 8" (= ចំណុចចាប់ផ្តើម)។
- **Advanced (Academic Trap):** "For over two decades, engineers **have worked** to expand solar grids, and in 2022 they **completed** the Kampong Speu plant." (ផ្នែកទី១ បន្តដល់បច្ចុប្បន្ន = Present Perfect; ផ្នែកទី២ ឆ្នាំច្បាស់ *in 2022* = Past Simple!)

## ៤. កំហុសជួបប្រទះញឹកញាប់ (Common Errors)
- ហាមប្រើ Present Perfect ជាមួយពេលអតីតចប់ដាច់៖ ~~"I have seen him yesterday."~~ $\\rightarrow$ **"I saw him yesterday."**
- ចាំបំបែក **has been to** (ធ្លាប់ទៅរួចត្រឡប់មកវិញ) vs **has gone to** (កំពុងទៅនៅទីនោះមិនទាន់មកវិញ)!

## ៥. ការអនុវត្តក្នុងជីវិតពិត
ការសរសេររបាយការណ៍ពិសោធន៍ និងពាក្យស្នើសុំអាហារូបករណ៍តែងប្រើ Past Simple សម្រាប់ជំហានពិសោធន៍ចប់ និង Present Perfect សម្រាប់សមិទ្ធផលបន្ត។`,
    body_en: `## Present Perfect vs Past Simple in Academic Writing (MoEYS G10 Unit 1)
Contrasts finished Past Simple markers against Present Perfect continuity (for/since/already/yet) and examines academic STEM reporting style.`,
  },
  {
    id: "les-g10-eng-02",
    grade: 10,
    sort_order: 109,
    title_km: "Conditionals (Type 1 & 2) & Academic Connectors",
    title_en: "Conditionals (Type 1 & 2) & Discursive Connectors",
    summary_km: "លក្ខខណ្ឌ Type 1 (ពិត) & Type 2 (សន្មតមិនពិត If I were), Unless, និងពាក្យភ្ជាប់ផ្ទុយ-ហេតុផល (Although vs Despite)",
    summary_en: "Type 1 real vs Type 2 unreal conditionals, 'unless', and formal contrast/consequence linkers (although vs despite, therefore)",
    xp_reward: 44,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g10-eng-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Unit 2)
- បង្កើតប្រយោគលក្ខខណ្ឌ **First Conditional (លទ្ធភាពពិត)** និង **Second Conditional (ការសន្មតស្រមៃបច្ចុប្បន្ន)** ដោយត្រឹមត្រូវ។
- ប្រើប្រាស់ពាក្យភ្ជាប់ **ហេតុផល (Therefore/As a result)** និង **ភាពផ្ទុយគ្នា (Although + Clause vs Despite + Noun/-ing)**។

## ២. ក្បួនវេយ្យាករណ៍ស្នូល
1. **First Conditional (Type 1 — លទ្ធភាពពិតនាអនាគត):**
   - **Form:** *If + Present Simple, S + will / can / may + $V_1$*
   - *Ex:* "If we **protect** wetlands, biodiversity **will thrive**."
   - **Unless = If ... not:** "You won't pass **unless** you revise daily." (= If you don't revise...)
2. **Second Conditional (Type 2 — សន្មតមិនពិតនៅបច្ចុប្បន្ន):**
   - **Form:** *If + Past Simple (V2 / **were**), S + would / could + $V_1$*
   - *Ex:* "If I **were** an urban planner, I **would build** dedicated cycling lanes." (ប្រើ *were* គ្រប់ប្រធានក្នុងសំណេរផ្លូវការ!)
3. **Discursive Connectors (ពាក្យភ្ជាប់គំនិត):**
   - **Contrast (ផ្ទុយ):** *Although / Even though* + **Clause (S + V)** vs *Despite / In spite of* + **Noun / V-ing**!
   - **Result (លទ្ធផល):** *Therefore, / Consequently, / As a result,* (តភ្ជាប់ប្រយោគថ្មីបង្ហាញផល)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** "If it **rains** tomorrow, the outdoor lab **will move** indoors." (Type 1 real weather)។
- **Medium:** "If cities **had** more permeable parks, flash floods **would decrease**." (Type 2 present hypothetical; ចំណាំមិនដាក់ *would* ក្នុង If-clause!)។
- **Advanced (Although vs Despite):** "**Although** the soil was dry, farmers grew drought-tolerant rice." = "**Despite** the dry soil, farmers grew drought-tolerant rice."

## ៤. កំហុសជួបប្រទះញឹកញាប់
- ហាមដាក់ *will* ឬ *would* នៅក្នុងឃ្លា *If*: ~~"If I will go..."~~ $\\rightarrow$ **"If I go..."**
- ហាមដាក់ S + V ក្រោយ *Despite* ដោយគ្មាន *the fact that*: ~~"Despite it rained..."~~ $\\rightarrow$ **"Despite the rain..."**

## ៥. ការអនុវត្តក្នុងជីវិតពិត
លក្ខខណ្ឌ និងពាក្យភ្ជាប់ជាឧបករណ៍ស្នូលក្នុងការសរសេរអត្ថបទពិភាក្សាបែបបរិស្ថាន សេដ្ឋកិច្ច និងវិទ្យាសាស្ត្រថ្នាក់វិទ្យាល័យ។`,
    body_en: `## Conditionals (Type 1 & 2) & Discourse Linkers (MoEYS G10 Unit 2)
Distinguishes likely future Type 1 from hypothetical Type 2 ('If I were'), clarifies 'unless', and pairs Although + clause with Despite + noun/gerund.`,
  },
  {
    id: "les-g10-ict-01",
    grade: 10,
    sort_order: 105,
    title_km: "ការបំបែកបញ្ហា ក្បួនដោះស្រាយ (Algorithms) និង Pseudo-code",
    title_en: "Problem Decomposition, Algorithms & Pseudocode",
    summary_km: "លក្ខណៈទាំង ៥ នៃ Algorithm ការរចនាជំហាន IPO (Input–Process–Output) និងការសរសេរ Pseudo-code ស្តង់ដារ",
    summary_en: "Five properties of a valid algorithm, IPO (Input-Process-Output) design, variables, and structured pseudocode writing",
    xp_reward: 42,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g10-ict-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Unit 1)
- ពន្យល់ពីគំនិតនៃ **ការគិតបែបកុំព្យូទ័រ (Computational Thinking)**៖ Decomposition, Pattern Recognition, Abstraction និង Algorithms។
- រចនាដំណោះស្រាយតាមគំរូ **IPO (Input → Process → Output)** និងសរសេរ **Pseudo-code** បានត្រឹមត្រូវ។

## ២. លក្ខណៈសម្បត្តិទាំង ៥ នៃ Algorithm ល្អ
1. **Input (ទិន្នន័យចូល):** មានទិន្នន័យច្បាស់លាស់ (០ ឬច្រើន) សម្រាប់ចាប់ផ្តើម។
2. **Output (លទ្ធផលចេញ):** ផ្តល់ចម្លើយត្រឹមត្រូវយ៉ាងតិច ១ ដំណោះស្រាយ។
3. **Definiteness (ច្បាស់លាស់):** ជំហាននីមួយៗមិនស្រពេចស្រពិល (No ambiguity)។
4. **Finiteness (មានទីបញ្ចប់):** ត្រូវបញ្ចប់ក្នុងចំនួនជំហានកំណត់ មិនគាំងវិលអនន្ត (Infinite Loop)។
5. **Effectiveness (ប្រសិទ្ធភាព):** ជំហាននីមួយៗអាចអនុវត្តបានជាក់ស្តែង។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic (IPO Model គណនាផ្ទៃចតុកោណកែង):**
  - *Input:* ប្រវែង width, height → *Process:* area ← width × height → *Output:* បង្ហាញ area។
- **Medium (Pseudo-code រកតម្លៃធំជាងរវាង A និង B):**
  - **BEGIN** → **INPUT** A, B → **IF** A > B **THEN PRINT** A **ELSE PRINT** B → **END**
- **Advanced (Algorithm Efficiency):** ដើម្បីរកលេខ ៨៥ ក្នុងបញ្ជីតម្រៀប ១,០០០ លេខ **Binary Search** កាត់បន្ថយពាក់កណ្តាលម្តងៗ ប្រើអតិបរមាត្រឹម **១០ ជំហាន** ($2^{10} = 1024$) ខណៈ Linear Search អាចចំណាយដល់ **១,០០០ ជំហាន**!

## ៤. កំហុសជួបប្រទះញឹកញាប់
- កុំបំភ្លេចលក្ខខណ្ឌបញ្ឈប់ (Termination) និងប្រយ័ត្នការចែកនឹងសូន្យ (**Division by Zero**: ត្រូវពិនិត្យ *IF B == 0 THEN PRINT "Error"* មុនចែក *A / B*)!

## ៥. ការអនុវត្ត
ការសរសេរ Pseudo-code ជាភាសាអព្យាក្រឹត ជួយឱ្យអ្នកអភិវឌ្ឍន៍កម្មវិធីអាចបំប្លែងគំនិតទៅជា Python, JavaScript ឬ C++ បានរហ័ស និងកាត់បន្ថយកំហុស Logic មុនពេលសរសេរកូដពិត។`,
    body_en: `## Computational Thinking & Pseudocode (MoEYS G10 Unit 1)
Covers decomposition, IPO modeling, the five formal requirements of an algorithm, and structured language-agnostic pseudocode.`,
  },
  {
    id: "les-g10-ict-02",
    grade: 10,
    sort_order: 106,
    title_km: "និមិត្តសញ្ញា Flowchart ស្តង់ដារ និងលក្ខខណ្ឌ IF-THEN-ELSE",
    title_en: "Standard Flowchart Symbols & Conditional Branching (IF-ELSE)",
    summary_km: "ការប្រើ Oval, Parallelogram, Rectangle, Diamond (Decision), Flowlines និងការបំប្លែង Flowchart ទៅជាលក្ខខណ្ឌបំបែក",
    summary_en: "ISO flowchart geometry (Terminator, I/O, Process, Decision), directional connectors, and single/nested IF-ELSE logic",
    xp_reward: 42,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g10-ict-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS Unit 1)
- កំណត់អត្តសញ្ញាណ និងគូសនិមិត្តសញ្ញា **Flowchart ស្តង់ដារ ISO** បានត្រឹមត្រូវ។
- រចនាផ្លូវបំបែក **Decision Branching (IF-THEN-ELSE)** និង **Nested IF** ក្នុងដ្យាក្រាមលំហូរ។

## ២. និមិត្តសញ្ញាគំនូសតាងស្ដង់ដារ (ISO Flowchart Symbols)
1. **Oval / Rounded Capsule (Terminator):** សម្គាល់ **START** (ព្រួញចេញតែ ១) និង **STOP/END** (ព្រួញចូល)។
2. **Parallelogram (ប្រលេឡូក្រាម — Input/Output):** បញ្ចូលទិន្នន័យ (*Read Score*) ឬបង្ហាញលទ្ធផល (*Display "Pass"*)។
3. **Rectangle (ចតុកោណកែង — Process):** គណនា ឬផ្លាស់ប្តូរតម្លៃអថេរ (*Average = Total / 3*)។
4. **Diamond (រាងពេជ្រ — Decision):** លក្ខខណ្ឌសំណួរ (*Score >= 50?*) ដែលត្រូវមានផ្លូវចេញ ២ គឺ **True/Yes** និង **False/No**។
5. **Arrows (Flowlines) & Circle Connector:** បង្ហាញទិសដៅលំហូរពិតប្រាកដ (កុំឱ្យព្រួញខ្វែងគ្នា)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់
- **Basic:** បំពេញការគណនាប្រាក់បន្ថែមម៉ោង *Process* គួរដាក់ក្នុង **Rectangle** ចំណែក *Display Receipt* ដាក់ក្នុង **Parallelogram**។
- **Medium (Binary Decision):** *Start → Input Score → Diamond [Score >= 50?] → (Yes: Print "ជាប់") / (No: Print "ធ្លាក់") → End*។
- **Advanced (Chained Decision — ចំណាត់ថ្នាក់និទ្ទេស):**
  - ប្រសិនបើ *Score >= 80* → Grade A; ផ្ទុយទៅវិញបើ *Score >= 50* → Pass; ផ្ទុយទៅវិញ → Fail។ ចំណាំថាបើសួរលក្ខខណ្ឌតូចមុនធំដោយមិនដាក់ដែនកំណត់ កូដអាចចាប់យកលក្ខខណ្ឌខុស!

## ៤. កំហុសជួបប្រទះញឹកញាប់
- ភ្លេចដាក់ផ្លាក **Yes / No** (ឬ **True / False**) ចេញពីរាងពេជ្រ **Diamond**!
- ដាក់កន្សោមគណនា (ដូចជា *Sum = A + B*) ចូលក្នុង Parallelogram ជំនួសឱ្យ Rectangle។

## ៥. ការអនុវត្ត
វិស្វករប្រព័ន្ធប្រើ Flowchart ដើម្បីរចនាលំហូរម៉ាស៊ីន ATM ប្រព័ន្ធភ្លើងស្តុបឆ្លាតវៃ និងការផ្ទៀងផ្ទាត់ពាក្យសម្ងាត់។`,
    body_en: `## Standard Flowcharts & Branching Logic (MoEYS G10 Unit 1)
Details ISO flowchart shapes (Terminator, I/O, Process, Decision), binary branching, chained conditions, and labeling conventions.`,
  },

  // ============================================================================
  // GRADE 11 — STREAM SPECIALIZATION
  // ============================================================================
  {
    id: "les-g11-khmer-01",
    grade: 11,
    sort_order: 101,
    title_km: "រឿងស៊ីមអ្នកបរឡាន (អក្សរសិល្ប៍ទំនើប និងសង្គម)",
    title_en: "Sim the Driver Novel (Modern Literature & Society)",
    summary_km: "ការវិភាគតួអង្គស៊ីម ជីវភាពវណ្ណៈកម្មករ និងស្មារតីសាមគ្គីភាពក្នុងសង្គមកម្ពុជា",
    summary_en: "Analysis of working-class consciousness, urban solidarity, and progressive social themes",
    xp_reward: 44,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g11-khmer-01" },
    body_km: `## ១. សាវតានៃរឿងស៊ីមអ្នកបរឡាន
និពន្ធដោយលោក **អ៊ឹម ថុក** នៅឆ្នាំ ១៩៥៦ ជារឿងប្រលោមលោកបែបតថនិយមសង្គម ឆ្លុះបញ្ចាំងពីជីវិតពិតរបស់អ្នកធ្វើការងារស៊ីឈ្នួលនៅភ្នំពេញ។

## ២. ការវិភាគតួអង្គស៊ីម
ស៊ីមជាអ្នកបើកបររថយន្តឈ្នួលដ៏ស្មោះត្រង់ ឧស្សាហ៍ និងចេះជួយយកអាសាមិត្តភក្តិ។ ស៊ីមយល់ច្បាស់ពីតម្លៃនៃកម្លាំងពលកម្ម និងការរួបរួមសាមគ្គីភាពគ្នារវាងកម្មករដើម្បីទាមទារសិទ្ធិ និងភាពយុត្តិធម៌។`,
    body_en: `## Social Realism in Sim the Driver
A benchmark mid-20th century Cambodian progressive novel exploring working-class dignity and collective community support.`,
  },
  {
    id: "les-g11-khmer-02",
    grade: 11,
    sort_order: 103,
    title_km: "រឿងមាលាដួងចិត្ត (ស្នាដៃ នូ ហាច - ការវិភាគស្នេហាជាតិ)",
    title_en: "Mealea Doung Chett Novel Analysis (Nou Hach)",
    summary_km: "ការវិភាគតួអង្គធីតា ធារិទ្ធ ជីវិតនិស្សិតខ្មែរនៅបារាំង និងមនសិការស្នេហាជាតិ",
    summary_en: "Analysis of Nou Hach's classic novel: overseas intellectual struggles and patriotism",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g11-khmer-02" },
    body_km: `## ១. សាវតានៃរឿងមាលាដួងចិត្ត
ស្នាដៃនិពន្ធរបស់លោក នូ ហាច (បោះពុម្ពឆ្នាំ ១៩៧២) បង្ហាញពីទស្សនៈទំនើបរបស់បញ្ញវន្តខ្មែរក្នុងទសវត្សរ៍ ១៩៤០-១៩៥០។

## ២. ការវិភាគតួអង្គ និងតម្លៃអប់រំ
- **តួអង្គធារិទ្ធ៖** និស្សិតខ្មែរដែលទៅរៀននៅប្រទេសបារាំង មានមនសិការស្នេហាជាតិខ្ពស់ ខិតខំរៀនសូត្រដើម្បីយកចំណេះដឹងមកអភិវឌ្ឍមាតុភូមិ។
- **តួអង្គធីតា៖** នារីខ្មែរទន់ភ្លន់ រក្សាប្រពៃណីថ្លៃថ្នូរ និងមានចិត្តស្មោះត្រង់។
- **តម្លៃស្នូល៖** ស្នេហាបុគ្គលត្រូវផ្សារភ្ជាប់នឹងស្នេហាជាតិ និងកាតព្វកិច្ចចំពោះសង្គម។`,
    body_en: `## Modern Khmer Realism: Mealea Doung Chett
Analyzes Nou Hach's epistolary style, the diaspora experience of students in mid-century France, and the elevation of national duty over romance.`,
  },
  {
    id: "les-g11-hist-01",
    grade: 11,
    sort_order: 102,
    title_km: "សម័យអាណាព្យាបាលបារាំងនៅកម្ពុជា (១៨៦៣-១៩៥៣)",
    title_en: "French Protectorate Era in Cambodia (1863–1953)",
    summary_km: "សន្ធិសញ្ញា ១១ សីហា ១៨៦៣ ការកែទម្រង់រដ្ឋបាល និងចលនាតស៊ូរបស់ប្រជាជនខ្មែរ",
    summary_en: "The August 11, 1863 treaty, French administrative reorganization, and anticolonial movements",
    xp_reward: 44,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-01" },
    body_km: `## ១. ការចុះសន្ធិសញ្ញាអាណាព្យាបាល (១៨៦៣)
ព្រះបាទនរោត្តមបានចុះហត្ថលេខាលើសន្ធិសញ្ញាអាណាព្យាបាលជាមួយបារាំងនៅថ្ងៃទី ១១ ខែសីហា ឆ្នាំ ១៨៦៣ ដើម្បីការពារប្រទេសកម្ពុជាពីការគំរាមកំហែងរបស់ប្រទេសជិតខាង (សៀម និងអណ្ណាម)។

## ២. ចលនាតស៊ូប្រឆាំងបារាំង
- ចលនាតស៊ូរបស់ក្រឡាហោមគង់ (១៨៨៥-១៨៨៦)
- ចលនាតស៊ូរបស់សម្តេចព្រះសង្ឃរាជជួន ណាត និងព្រះសង្ឃក្នុងការការពារអក្សរសាស្ត្រជាតិ
- ព្រឹត្តិការណ៍បះបោរនៅភូមិក្រាំងលាវ (១៩២៥)។`,
    body_en: `## French Protectorate Dynamics
Examines colonial treaties, administrative modernization, and indigenous resistance movements leading to 1953 independence.`,
  },
  {
    id: "les-g11-hist-02",
    grade: 11,
    sort_order: 105,
    title_km: "ចលនាតស៊ូប្រឆាំងបារាំង និងឥទ្ធិពលសង្គ្រាមលោកនៅអាស៊ីអាគ្នេយ៍",
    title_en: "Anticolonial Movements & World War Impacts in Southeast Asia",
    summary_km: "ចលនាតស៊ូរបស់ក្រឡាហោមគង់ អាចារ្យស្វា ព្រះសង្ឃ និងឥទ្ធិពលសង្គ្រាមលោកលើកម្ពុជា",
    summary_en: "Kralahom Kong and Achar Sva uprisings, monastic patriotic mobilization, and wartime shifts",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-02" },
    body_km: `## ១. ចលនាតស៊ូប្រឆាំងបារាំងនៅចុងសតវត្សទី ១៩
- **ចលនាអាចារ្យស្វា (១៨៦៥-១៨៦៦)៖** ដឹកនាំកសិករ និងអ្នកស្រុកប្រឆាំងនឹងការកៀបសង្កត់ពន្ធដារបារាំង។
- **ចលនាក្រឡាហោមគង់ (១៨៨៥-១៨៨៦)៖** បះបោរប្រឆាំងនឹងអនុសញ្ញាឆ្នាំ ១៨៨៤ ដែលបារាំងបង្ខំឱ្យព្រះបាទនរោត្តមប្រគល់អំណាច។
- **ចលនាឆ័ត្រ (១៩៤២)៖** ការដើរក្បួនដោយសន្តិវិធីរបស់ព្រះសង្ឃ និងបញ្ញវន្តខ្មែរនៅភ្នំពេញ (ដឹកនាំដោយអាចារ្យហែម ចៀវ និងសឺង ង៉ុកថាញ់)។

## ២. ឥទ្ធិពលនៃសង្គ្រាមលោកលើកម្ពុជា
- ជប៉ុនចូលកាន់កាប់ឥណ្ឌូចិនក្នុងសង្គ្រាមលោកលើកទី២ និងការប្រកាសឯករាជ្យបណ្តោះអាសន្នឆ្នាំ ១៩៤៥។`,
    body_en: `## Cambodian Anticolonial Resistance
Traces the trajectory from traditional peasant revolts (Achar Sva, Kralahom Kong) to intellectual-monastic civil protests (1942 Umbrella Demonstration).`,
  },
  {
    id: "les-g11-geo-01",
    grade: 11,
    sort_order: 103,
    title_km: "នគរូបនីយកម្ម និងតំបន់សេដ្ឋកិច្ចពិសេស (SEZ)",
    title_en: "Urbanization & Special Economic Zones (SEZ)",
    summary_km: "ការរីកចម្រើននៃទីក្រុងភ្នំពេញ ហេដ្ឋារចនាសម្ព័ន្ធ និងតួនាទីតំបន់សេដ្ឋកិច្ចពិសេស",
    summary_en: "Phnom Penh municipal growth, infrastructure expansion, and industrial SEZs",
    xp_reward: 44,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g11-geo-01" },
    body_km: `## ១. នគរូបនីយកម្មនៅកម្ពុជា
រាជធានីភ្នំពេញ និងទីក្រុងសំខាន់ៗ (ក្រុងព្រះសីហនុ បាត់ដំបង សៀមរាប ប៉ោយប៉ែត) កំពុងពង្រីកខ្លួនយ៉ាងឆាប់រហ័ស ដែលទាមទារផែនការមេហេដ្ឋារចនាសម្ព័ន្ធ ប្រព័ន្ធលូ និងការគ្រប់គ្រងសំណល់។

## ២. តំបន់សេដ្ឋកិច្ចពិសេស (SEZs)
តំបន់សេដ្ឋកិច្ចពិសេស (ដូចជានៅភ្នំពេញ ក្រុងព្រះសីហនុ បាវិត) ផ្តល់ការលើកទឹកចិត្តពន្ធដារ ដើម្បីទាក់ទាញរោងចក្រផលិតបរិក្ខារអេឡិចត្រូនិក សម្ភារៈបន្ទះ និងគ្រឿងបន្លាស់រថយន្ត។`,
    body_en: `## Urbanization & Industrialization
Spatial dynamics of urban expansion and strategic deployment of SEZs for export diversification.`,
  },
  {
    id: "les-g11-geo-02",
    grade: 11,
    sort_order: 107,
    title_km: "ហេដ្ឋារចនាសម្ព័ន្ធដឹកជញ្ជូន ផ្លូវល្បឿនលឿន និងកំពង់ផែទឹកជ្រៅ",
    title_en: "Transport Infrastructure, Expressways & Deep-Sea Ports",
    summary_km: "ផ្លូវល្បឿនលឿនភ្នំពេញ-ព្រះសីហនុ កំពង់ផែស្វយ័តក្រុងព្រះសីហនុ និងច្រករបៀងសេដ្ឋកិច្ចភាគខាងត្បូង",
    summary_en: "Phnom Penh-Sihanoukville Expressway, deep-sea container ports, and regional connectivity corridors",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g11-geo-02" },
    body_km: `## ១. បណ្តាញផ្លូវគមនាគមន៍យុទ្ធសាស្ត្រ
- **ផ្លូវល្បឿនលឿនភ្នំពេញ-ព្រះសីហនុ (E1)៖** កាត់បន្ថយពេលវេលាធ្វើដំណើរពី ៥ ម៉ោង មកត្រឹមក្រោម ២ ម៉ោង ជំរុញខ្សែច្រវាក់ផ្គត់ផ្គង់ពាណិជ្ជកម្ម។
- **ផ្លូវជាតិសំខាន់ៗ៖** ផ្លូវជាតិលេខ 1, 3, 4, 5, 6 តភ្ជាប់រាជធានីទៅកាន់គ្រប់បណ្តាខេត្ត និងប្រទេសជិតខាង (ថៃ វៀតណាម ឡាវ)។

## ២. កំពង់ផែសមុទ្រទឹកជ្រៅ និងផ្លូវអាកាស
- **កំពង់ផែស្វយ័តក្រុងព្រះសីហនុ (PAS)៖** កំពង់ផែទឹកជ្រៅតែមួយគត់របស់កម្ពុជា ដែលកំពុងពង្រីកចំណតកុងតឺន័រដើម្បីទទួលកប៉ាល់ធំៗពីអឺរ៉ុប និងអាមេរិក។
- អាកាសយានដ្ឋានអន្តរជាតិតេជោ (ក្រុងតាខ្មៅ) កម្រិត 4F សម្រាប់ហោះហើរអន្តរទ្វីប។`,
    body_en: `## Strategic Logistics & Connectivity Infrastructure
Covers expressways, deep-water port modernization in Sihanoukville, and Class 4F international aviation hubs driving economic competitiveness.`,
  },

  // ============================================================================
  // GRADE 12 — NATIONAL BAC II EXAM (បាក់ឌុប - វិទ្យាសាស្ត្រ និងសង្គម)
  // ============================================================================
  {
    id: "les-g12-khmer-01",
    grade: 12,
    sort_order: 101,
    title_km: "រឿងរាមកេរ្តិ៍ខ្មែរ (អក្សរសិល្ប៍បុរាណ - វិញ្ញាសាបាក់ឌុប)",
    title_en: "Reamker Epic & Classical Khmer Literature (Bac II)",
    summary_km: "ទស្សនវិជ្ជាសីលធម៌ ព្រះធម៌ តួអង្គព្រះរាម នាងសិតា និងក្រុងរាពណ៍",
    summary_en: "Dharmic virtue ethics, hero archetypes, and aesthetic theory in the Reamker",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g12-khmer-01" },
    body_km: `## ១. ប្រភព និងលក្ខណៈពិសេសនៃរឿងរាមកេរ្តិ៍ខ្មែរ
រឿងរាមកេរ្តិ៍ខ្មែរ មានប្រភពដើមមកពីរឿងរាមាយណៈឥណ្ឌា ប៉ុន្តែបុព្វបុរសខ្មែរបានកែច្នៃឱ្យស្របតាមទស្សនវិជ្ជាព្រះពុទ្ធសាសនា ទំនៀមទម្លាប់ និងចិត្តគំនិតខ្មែរ។

## ២. ការវិភាគតួអង្គ និងជម្លោះមនោគមវិជ្ជា
- **ព្រះរាម៖** តំណាងឱ្យអវតារនៃព្រះធម៌ ភាពស្មោះត្រង់ចំពោះពាក្យសច្ចៈ និងកាតព្វកិច្ចរាជការ។
- **នាងសិតា៖** តំណាងឱ្យស្ត្រីខ្មែរដ៏បរិសុទ្ធ មានភក្តីភាព និងការលះបង់ខ្ពស់។
- **ក្រុងរាពណ៍ (រាពណ៌):** តំណាងឱ្យអំណាច អវិជ្ជា តណ្ហា និងភាពអាត្មានិយម ដែលទីបំផុតត្រូវវិនាសដោយសារអធម៌។
- **ហនុមាន៖** តំណាងឱ្យសេចក្តីស្មោះត្រង់ ភាពវៃឆ្លាត និងកម្លាំងខ្លាំងពូកែ។

## ៣. ខ្លឹមសារក្នុងការប្រឡងបាក់ឌុប
វិញ្ញាសាតែងសេចក្តីបាក់ឌុបតែងតែលើកយករឿងរាមកេរ្តិ៍មកធ្វើជាប្រធានពន្យល់ ឬពិភាក្សាអំពី «អំពើល្អតែងតែឈ្នះអំពើអាក្រក់» និង «ការថែរក្សាសច្ចវាចា»។`,
    body_en: `## The Cambodian Reamker
Rooted in the Indian Ramayana but uniquely localized with Theravada Buddhist ethics, shaping national identity and classical royal ballet.`,
  },
  {
    id: "les-g12-khmer-02",
    grade: 12,
    sort_order: 102,
    title_km: "រឿងភូមិតិរច្ឆាន (ឌឹក គាម & ឌឿក អំ - វិញ្ញាសាបាក់ឌុប)",
    title_en: "Phum Tirachan Novel Analysis (Bac II Core)",
    summary_km: "ចលនាតស៊ូរបស់កសិករខ្មែរនៅភូមិក្រាំងលាវប្រឆាំងនឹងពន្ធដារបារាំង (បាដេស)",
    summary_en: "Peasant resistance against French colonial taxation in Krang Leav village (Bandez)",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g12-khmer-02" },
    body_km: `## ១. បរិបទប្រវត្តិសាស្ត្រ
រឿង «ភូមិតិរច្ឆាន» និពន្ធដោយលោក **ឌឹក គាម** និង **ឌឿក អំ** ឆ្លុះបញ្ចាំងពីព្រឹត្តិការណ៍ពិតនៅថ្ងៃទី ១៨ ខែមេសា ឆ្នាំ ១៩២៥ នៅភូមិក្រាំងលាវ ស្រុករលាប្អៀរ ខេត្តកំពង់ឆ្នាំង។

## ២. មូលហេតុនៃព្រឹត្តិការណ៍
បារាំងបានដំឡើងពន្ធដារយ៉ាងធ្ងន់ធ្ងរ (ពន្ធក្បាលមនុស្ស ពន្ធដី ពន្ធសត្វពាហនៈ)។ លោកបាដេស (Bandez) ជាអ្នកប្រមូលពន្ធបារាំង បានចាប់ចង និងធ្វើទារុណកម្មអ្នកភូមិដែលគ្មានប្រាក់បង់ពន្ធ។

## ៣. ការបះបោរ និងការដាក់ឈ្មោះភូមិ
ដោយទ្រាំមិនបាននឹងការជិះជាន់ អ្នកភូមិដឹកនាំដោយតាជួន និងអ្នកភូមិឯទៀត បានងើបបះបោរសម្លាប់បាដេស។ អាជ្ញាធរបារាំងបានសងសឹកដោយប្តូរឈ្មោះភូមិក្រាំងលាវទៅជា «ភូមិតិរច្ឆាន» (ភូមិសត្វតិរច្ឆាន)។

## ៤. សារៈសំខាន់សម្រាប់ការប្រឡងបាក់ឌុប
បង្ហាញពីស្មារតីស្នេហាជាតិ ភាពអង់អាចក្លាហានរបស់កសិករខ្មែរ និងភាពអយុត្តិធម៌នៃរបបអាណានិគម។`,
    body_en: `## Phum Tirachan (Village of the Beasts)
Historical novel documenting the 1925 Krang Leav rebellion against oppressive French colonial taxation.`,
  },
  {
    id: "les-g12-khmer-03",
    grade: 12,
    sort_order: 103,
    title_km: "រឿងកុលាបប៉ៃលិន (ស្នាដៃ ញ៉ុក ថែម - ទស្សនៈមនុស្សធម៌)",
    title_en: "Kolap Pailin Novel: Humanism, Labor & Integrity (Nhok Them)",
    summary_km: "ការវិភាគតួអង្គចៅចិត្រ ឃុននារី ផែនដីពេជ្រប៉ៃលិន និងគុណធម៌ការងារស្មោះត្រង់",
    summary_en: "Literary analysis of Chao Chet, Khun Neary, and the humanistic virtues of honest work in Pailin",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g12-khmer-03" },
    body_km: `## ១. សាវតានិងទស្សនវិជ្ជានៃរឿងកុលាបប៉ៃលិន
និពន្ធដោយលោក ញ៉ុក ថែម (បោះពុម្ពឆ្នាំ ១៩៤៣)។ រឿងនេះឆ្លុះបញ្ចាំងពីតម្លៃសីលធម៌នៃការតស៊ូព្យាយាម ភាពស្មោះត្រង់ និងទស្សនៈមនុស្សធម៌ជឿនលឿន។

## ២. ការវិភាគតួអង្គចៅចិត្រ
- ចៅចិត្រជាយុវជនមានប្រភពពីគ្រួសារក្រីក្រ ប៉ុន្តែមានចរិយាសម្បត្តិថ្លៃថ្នូរ ឧស្សាហ៍ព្យាយាម មានភក្តីភាព និងមិនលោភលន់ចំពោះទ្រព្យសម្បត្តិរបស់អ្នកដទៃ (ពេលរើសបានពេជ្រធ្លាក់)។
- ស្នេហារវាងចៅចិត្រ និងឃុននារី យកឈ្នះលើរបាំងវណ្ណៈសង្គម ដោយសារគុណធម៌ និងការទទួលស្គាល់ពីហ្លួងរតនសម្បត្តិ។

## ៣. តម្លៃអប់រំសម្រាប់វិញ្ញាសាបាក់ឌុប
- "តម្លៃមនុស្សស្ថិតនៅលើអំពើល្អ សេចក្តីព្យាយាម និងចំណេះដឹង មិនមែនលើទ្រព្យសម្បត្តិឡើយ"។`,
    body_en: `## Humanism in Kolap Pailin
Literary critique of Chao Chet's moral integrity, labor dignity, and egalitarian values transcending feudal caste divisions in colonial-era Pailin.`,
  },
  {
    id: "les-g12-khmer-04",
    grade: 12,
    sort_order: 104,
    title_km: "វិធីសាស្ត្រតែងសេចក្តីពន្យល់ និងពិភាក្សាសម្រាប់បាក់ឌុប (Bac II Essay Writing)",
    title_en: "Bac II Khmer Essay Methodology: Expository & Discursive",
    summary_km: "គន្លឹះដោះស្រាយប្រធានតែងសេចក្តីពន្យល់ ពិភាក្សា និងប្រៀបធៀបដើម្បីទទួលបាននិទ្ទេស A",
    summary_en: "Rigorous MoEYS grading rubric structure, argumentative proofs, and rhetorical synthesis for Bac II Grade A",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g12-khmer-04" },
    body_km: `## ១. ក្បួនតែងសេចក្តីកម្រិតបាក់ឌុប (Baccalaureate II Standards)
តែងសេចក្តីមាន ៣ ប្រភេទធំៗដែលតែងចេញប្រឡងបាក់ឌុប៖
១. **ប្រធានពន្យល់៖** តម្រូវឱ្យសិស្សពន្យល់ន័យ លើកឧទាហរណ៍បញ្ជាក់ឱ្យច្បាស់ពីខ្លឹមសារប្រធាន។
២. **ប្រធានពិភាក្សា៖** តម្រូវឱ្យសិស្សពិចារណាគំនិត ២ ផ្ទុយគ្នា (គំនិតស្រប និងគំនិតជំទាស់) រួចធ្វើការសំយោគគំនិត។
៣. **ប្រធានប្រៀបធៀប៖** រកចំណុចដូចគ្នា និងចំណុចខុសគ្នារវាងស្នាដៃពីរ ឬទស្សនៈពីរ។

## ២. ប្លង់លម្អិតនៃតួសេចក្តីប្រធានពិភាក្សា
- **គំនិតស្រប (Thesis):** ពន្យល់និងលើកភស្តុតាងគាំទ្រទស្សនៈទីមួយ
- **គំនិតជំទាស់ (Antithesis):** ចង្អុលបង្ហាញដែនកំណត់ ឬទស្សនៈផ្ទុយ
- **ការសំយោគគំនិត (Synthesis):** រកចំណុចកណ្តាលដ៏ត្រឹមត្រូវតាមទស្សនវិជ្ជាជីវិតជាក់ស្តែង។`,
    body_en: `## Baccalaureate II National Khmer Essay Protocol
Methodological mastery of MoEYS criteria: thesis construction, antithetical counter-arguments, literary evidence integration, and dialectical synthesis.`,
  },
  {
    id: "les-g12-hist-01",
    grade: 12,
    sort_order: 103,
    title_km: "កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស ២៣ តុលា ១៩៩១",
    title_en: "Paris Peace Agreements (October 23, 1991)",
    summary_km: "ដំណើរការស្វែងរកសន្តិភាព ការបោះឆ្នោតឆ្នាំ ១៩៩៣ និងការកកើតព្រះរាជាណាចក្រកម្ពុជាទី២",
    summary_en: "Comprehensive peace process, UNTAC mission, 1993 elections, and Second Kingdom",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-01" },
    body_km: `## ១. មូលហេតុ និងដំណើរការចរចា
ក្រោយសង្គ្រាមស៊ីវិលដ៏រ៉ាំរ៉ៃ ភាគីខ្មែរទាំង ៤ បានចូលរួមចរចារកសន្តិភាព ក្រោមព្រះរាជកិច្ចដឹកនាំរបស់ **ព្រះករុណា ព្រះបាទ សម្តេចព្រះ នរោត្តម សីហនុ** ដោយមានការគាំទ្រពីសហគមន៍អន្តរជាតិ។

## ២. ចំណុចស្នូលនៃកិច្ចព្រមព្រៀង ២៣ តុលា ១៩៩១
- បញ្ចប់ជម្លោះប្រដាប់អាវុធ និងបង្រួបបង្រួមជាតិ
- បង្កើតអាជ្ញាធរបណ្តោះអាសន្នអង្គការសហប្រជាជាតិនៅកម្ពុជា (UNTAC)
- រៀបចំការបោះឆ្នោតសកលដោយសេរី ត្រឹមត្រូវ និងយុត្តិធម៌ នៅខែឧសភា ឆ្នាំ ១៩៩៣
- បង្កើតរដ្ឋធម្មនុញ្ញថ្មី និងស្ថាបនាឡើងវិញនូវ «ព្រះរាជាណាចក្រកម្ពុជា» តាមរបបរាជានិយមអាស្រ័យរដ្ឋធម្មនុញ្ញ។`,
    body_en: `## Paris Peace Accords (1991)
Historical landmark ending civil war, leading to the UNTAC peacekeeping mission and the restoration of the Kingdom of Cambodia.`,
  },
  {
    id: "les-g12-hist-02",
    grade: 12,
    sort_order: 104,
    title_km: "នយោបាយឈ្នះ-ឈ្នះ និងសន្តិភាពពេញលេញនៅកម្ពុជា",
    title_en: "Win-Win Policy & Complete National Peace",
    summary_km: "ការរំលាយអង្គការចាត់តាំងខ្មែរក្រហម ការបង្រួបបង្រួមទឹកដី និងឯកភាពជាតិឆ្នាំ ១៩៩៨",
    summary_en: "Dissolution of Khmer Rouge military structures, territorial integrity, and 1998 unity",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-02" },
    body_km: `## ១. សសរស្តម្ភ ៣ នៃនយោបាយឈ្នះ-ឈ្នះ
១. **ធានាអាយុជីវិត និងរូបកាយ៖** គ្មានការសងសឹក ឬចាប់ចងអ្នកផ្តាច់ខ្លួនឡើយ
២. **ធានាអាជីព និងមុខរបរ៖** ទទួលស្គាល់ឋានន្តរសក្តិ និងតួនាទីក្នុងជួរកងទ័ព/រដ្ឋបាល
៣. **ធានាកម្មសិទ្ធិ និងទ្រព្យសម្បត្តិ៖** រក្សាទុកដីធ្លី និងផ្ទះសម្បែងជូនអ្នកផ្តាច់ខ្លួន

## ២. លទ្ធផលជាប្រវត្តិសាស្ត្រ
នៅចុងឆ្នាំ ១៩៩៨ អង្គការចាត់តាំងខាងនយោបាយ និងយោធារបស់ខ្មែរក្រហមត្រូវបានរំលាយទាំងស្រុង ដែលនាំមកនូវសន្តិភាព និងការរួបរួមទឹកដីពេញលេញជាលើកដំបូងក្នុងប្រវត្តិសាស្ត្រជាង ៥០០ ឆ្នាំ។`,
    body_en: `## Win-Win Policy (1998)
Guaranteed life, profession, and property to former combatants, achieving complete territorial and political peace for the first time in over five centuries.`,
  },
  {
    id: "les-g12-hist-03",
    grade: 12,
    sort_order: 107,
    title_km: "កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស ២៣ តុលា ១៩៩១ និងការបោះឆ្នោតអ៊ុនតាក់",
    title_en: "1991 Paris Peace Accords & UNTAC Democratic Elections",
    summary_km: "ការចរចាសន្តិភាព ការចុះហត្ថលេខានៅប៉ារីស បេសកកម្មអ៊ុនតាក់ និងការបង្កើតរដ្ឋធម្មនុញ្ញថ្មី ១៩៩៣",
    summary_en: "Four-party negotiations, 1991 Paris Accords signing, UNTAC peacekeeping mission, and the 1993 Constitution",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-03" },
    body_km: `## ១. កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស (២៣ តុលា ១៩៩១)
បន្ទាប់ពីសង្គ្រាមស៊ីវិលរ៉ាំរ៉ៃជាងពីរទសវត្សរ៍ ភាគីជម្លោះកម្ពុជាទាំង ៤ បានចុះហត្ថលេខាលើកិច្ចព្រមព្រៀងសន្តិភាពនៅទីក្រុងប៉ារីស ដោយមានប្រទេសហត្ថលេខីចំនួន ១៨ ចូលរួមធ្វើជាសាក្សី។
- គោលការណ៍គ្រឹះ៖ បញ្ចប់សង្គ្រាម ដកកងទ័ពបរទេស និងរៀបចំការបោះឆ្នោតតាមបែបប្រជាធិបតេយ្យ។

## ២. បេសកកម្មអ៊ុនតាក់ (UNTAC) និងការបោះឆ្នោតឆ្នាំ ១៩៩៣
- អាជ្ញាធរបណ្តោះអាសន្នអង្គការសហប្រជាជាតិនៅកម្ពុជា (UNTAC) បានរៀបចំការបោះឆ្នោតសកលនៅខែឧសភា ឆ្នាំ ១៩៩៣ ដែលមានប្រជាពលរដ្ឋចូលរួមបោះឆ្នោតជិត ៩០%។
- សភាធម្មនុញ្ញត្រូវបានបង្កើតឡើង និងអនុម័ត **រដ្ឋធម្មនុញ្ញថ្មីនៅថ្ងៃទី ២៤ កញ្ញា ១៩៩៣** ដោយប្រកាសព្រះរាជាណាចក្រកម្ពុជាទីពីរ និងរបបរាជាធិបតេយ្យអាស្រ័យរដ្ឋធម្មនុញ្ញ។`,
    body_en: `## The 1991 Paris Peace Accords & UNTAC
The historic quadripartite diplomatic peace architecture that ended decades of civil conflict, paving the way for the UNTAC mission and the 1993 Constitution.`,
  },
  {
    id: "les-g12-hist-04",
    grade: 12,
    sort_order: 108,
    title_km: "នយោបាយ ឈ្នះ-ឈ្នះ ការរំលាយអង្គការចាត់តាំងខ្មែរក្រហម និងសន្តិភាពពេញលេញ (១៩៩៨)",
    title_en: "Win-Win Policy, Khmer Rouge Dissolution & Complete Peace (1998)",
    summary_km: "គោលការណ៍គ្រឹះទាំងបីនៃនយោបាយឈ្នះ-ឈ្នះ ការធ្វើសមាហរណកម្មកងទ័ព និងសន្តិភាពពេញលេញទូទាំងប្រទេស",
    summary_en: "Three core tenets of Win-Win policy, demobilization, full pacification, and nation-building era",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-04" },
    body_km: `## ១. យុទ្ធសាស្ត្រនយោបាយ ឈ្នះ-ឈ្នះ (ដាក់ចេញដោយសម្តេចតេជោ ហ៊ុន សែន)
ទោះបីមានការបោះឆ្នោតឆ្នាំ ១៩៩៣ ក៏កម្ពុជាមិនទាន់មានសន្តិភាពពេញលេញនៅឡើយ ដោយសារកងកម្លាំងខ្មែរក្រហមបន្តកាន់កាប់តំបន់មួយចំនួន (ប៉ៃលិន សំឡូត អន្លង់វែង)។ "នយោបាយ ឈ្នះ-ឈ្នះ" ត្រូវបានដាក់ចេញដើម្បីបញ្ចប់សង្គ្រាមដោយសន្តិវិធី។

## ២. គោលការណ៍គ្រឹះទាំង ៣ នៃនយោបាយ ឈ្នះ-ឈ្នះ
១. **ការធានាអាយុជីវិត និងរូបកាយ៖** គ្មានការសងសឹក គ្មានការចាប់ចង ឬសម្លាប់
២. **ការធានាអាជីព និងមុខរបរ៖** ទទួលស្គាល់ឋានៈ និងបញ្ចូលកងទ័ពខ្មែរក្រហមទៅក្នុងកងយោធពលខេមរភូមិន្ទ
៣. **ការធានាកម្មសិទ្ធិ និងទ្រព្យសម្បត្តិ៖** អនុញ្ញាតឱ្យរក្សាទុកដីធ្លី និងផ្ទះសម្បែងដែលកំពុងកាន់កាប់។

## ៣. លទ្ធផលជាប្រវត្តិសាស្ត្រ (២៩ ធ្នូ ១៩៩៨)
នៅចុងឆ្នាំ ១៩៩៨ អង្គការចាត់តាំងទាំងខាងនយោបាយនិងយោធារបស់ខ្មែរក្រហមត្រូវបានរំលាយទាំងស្រុង កម្ពុជាទទួលបាន **សន្តិភាព និងឯកភាពជាតិពេញលេញជាលើកដំបូងក្នុងរយៈពេលជាង ៥០០ ឆ្នាំ**។`,
    body_en: `## The Win-Win Policy & Comprehensive Pacification
Analyzes the tri-pillar guarantees (life, career integration, property preservation) that peacefully dissolved the Khmer Rouge movement by December 1998.`,
  },
  {
    id: "les-g12-geo-01",
    grade: 12,
    sort_order: 105,
    title_km: "សេដ្ឋកិច្ចកម្ពុជា និងសមាហរណកម្មអាស៊ាន",
    title_en: "Cambodia's Economy & ASEAN Integration",
    summary_km: "សសរស្តម្ភសេដ្ឋកិច្ចទាំង ៤ (កាត់ដេរ ទេសចរណ៍ សំណង់ កសិកម្ម) និងកាលានុវត្តភាពអាស៊ាន",
    summary_en: "Four economic growth pillars (garments, tourism, construction, agriculture) & ASEAN",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g12-geo-01" },
    body_km: `## ១. សសរស្តម្ភទាំង ៤ នៃកំណើនសេដ្ឋកិច្ចកម្ពុជា
១. **វិស័យកាត់ដេរ និងស្បែកជើង៖** ប្រភពនាំចេញដ៏ធំបំផុត និងផ្តល់ការងាររាប់សែនកន្លែង
២. **វិស័យទេសចរណ៍៖** «មាសបៃតង» ទាក់ទាញភ្ញៀវទេសចរអន្តរជាតិមកទស្សនាប្រាសាទបុរាណ និងតំបន់ឆ្នេរ
៣. **វិស័យសំណង់ និងអចលនទ្រព្យ៖** ជំរុញការអភិវឌ្ឍហេដ្ឋារចនាសម្ព័ន្ធ និងនគរូបនីយកម្ម
៤. **វិស័យកសិកម្ម៖** ស្រូវ អង្ករ កៅស៊ូ ដំឡូងមី ស្វាយចន្ទី ធានាសន្តិសុខស្បៀង

## ២. សមាហរណកម្មក្នុងសហគមន៍សេដ្ឋកិច្ចអាស៊ាន (AEC)
កម្ពុជាបានចូលជាសមាជិកអាស៊ាននៅឆ្នាំ ១៩៩៩ ដោយទទួលបានអត្ថប្រយោជន៍ពីទីផ្សារសេរី ការវិនិយោគផ្ទាល់ពីបរទេស (FDI) និងកិច្ចសហប្រតិបត្តិការតំបន់។`,
    body_en: `## 4 Pillars of Economic Growth
Garments, tourism, construction, and agriculture sustain Cambodia's GDP expansion within the ASEAN Economic Community.`,
  },
  {
    id: "les-g12-geo-02",
    grade: 12,
    sort_order: 110,
    title_km: "សមាហរណកម្មអាស៊ាន និងសេដ្ឋកិច្ចតំបន់ (ASEAN Community)",
    title_en: "ASEAN Economic Integration & Regional Trade",
    summary_km: "សហគមន៍សេដ្ឋកិច្ចអាស៊ាន (AEC) កិច្ចព្រមព្រៀង RCEP និងតួនាទីយុទ្ធសាស្ត្រកម្ពុជា",
    summary_en: "AEC single market, RCEP tariff elimination, and Cambodia's geoeconomic position in ASEAN",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g12-geo-02" },
    body_km: `## ១. សហគមន៍សេដ្ឋកិច្ចអាស៊ាន (AEC)
- កម្ពុជាបានចូលជាសមាជិកអាស៊ាននៅថ្ងៃទី ៣០ ខែមេសា ឆ្នាំ ១៩៩៩ (ជាសមាជិកទី ១០)។
- សហគមន៍សេដ្ឋកិច្ចអាស៊ាន (AEC) បង្កើតទីផ្សារ និងមូលដ្ឋានផលិតកម្មតែមួយ ដោយមានលំហូរដោយសេរីនូវទំនិញ សេវាកម្ម វិនិយោគ និងពលករជំនាញ។

## ២. កិច្ចព្រមព្រៀង RCEP និងពាណិជ្ជកម្មអន្តរជាតិ
- កិច្ចព្រមព្រៀងភាពជាដៃគូសេដ្ឋកិច្ចគ្រប់ជ្រុងជ្រោយតំបន់ (RCEP) បង្កើតប្លុកពាណិជ្ជកម្មសេរីធំបំផុតក្នុងពិភពលោក (អាស៊ាន + ចិន ជប៉ុន កូរ៉េខាងត្បូង អូស្ត្រាលី នូវែលសេឡង់)
- ផ្តល់ឱកាសឱ្យកម្ពុជានាំចេញកសិផល គ្រឿងអេឡិចត្រូនិក និងទាក់ទាញវិនិយោគទុនផ្ទាល់ពីបរទេស (FDI)។`,
    body_en: `## ASEAN Integration & Regional Geoeconomics
Details Cambodia's entry into ASEAN (1999), AEC market dynamics, and the RCEP megaregional trade agreement.`,
  },
  {
    id: "les-g12-geo-03",
    grade: 12,
    sort_order: 111,
    title_km: "បម្រែបម្រួលអាកាសធាតុ និងការគ្រប់គ្រងធនធានទឹកកម្ពុជា",
    title_en: "Climate Change, Droughts & Sustainable Hydrology",
    summary_km: "ផលប៉ះពាល់នៃការឡើងកម្តៅផែនដី ទឹកជំនន់ រាំងស្ងួត និងយុទ្ធសាស្ត្រធន់នឹងអាកាសធាតុ",
    summary_en: "Impact of global warming on the Mekong-Tonle Sap pulse, drought resilience, and renewable policies",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g12-geo-03" },
    body_km: `## ១. ផលប៉ះពាល់នៃបម្រែបម្រួលអាកាសធាតុនៅកម្ពុជា
- **បាតុភូតអែលនីញ៉ូ (El Niño) និងឡានីញ៉ា (La Niña)៖** បង្កឱ្យមានគ្រោះរាំងស្ងួតអូសបន្លាយ ឬទឹកជំនន់ធ្ងន់ធ្ងរខុសប្រក្រតី។
- **ការប្រែប្រួលរបបទឹកទន្លេមេគង្គ៖** ធ្វើឱ្យប៉ះពាល់ដល់ការហូរច្រាសទិសនៃបឹងទន្លេសាប ការបន្តពូជរបស់ត្រី និងការស្រោចស្រពកសិកម្ម។

## ២. យុទ្ធសាស្ត្រជាតិស្តីពីការប្រែប្រួលអាកាសធាតុ (CCCSP)
- ការកសាងទំនប់អាងស្តុកទឹក និងប្រព័ន្ធព្រមានគ្រោះមហន្តរាយទុកជាមុន
- ការជំរុញថាមពលកកើតឡើងវិញ (ថាមពលពន្លឺព្រះអាទិត្យ វារីអគ្គិសនី) និងការកាត់បន្ថយការបំភាយឧស្ម័នផ្ទះកញ្ចក់។`,
    body_en: `## Climate Resilience & Mekong Hydrology
Analyzes the changing Mekong-Tonle Sap flood pulse, drought vulnerability, and Cambodia's Climate Change Strategic Plan (CCCSP).`,
  },
  {
    id: "les-g12-geo-04",
    grade: 12,
    sort_order: 112,
    title_km: "នគរូបនីយកម្ម និងផែនការមេអភិវឌ្ឍន៍រាជធានីភ្នំពេញ (Urbanization)",
    title_en: "Urban Growth & Phnom Penh Metropolitan Master Plan",
    summary_km: "ការកើនឡើងប្រជាជនទីក្រុង ការគ្រប់គ្រងសំណល់ ហេដ្ឋារចនាសម្ព័ន្ធបៃតង និងទីក្រុងឆ្លាតវៃ (Smart City)",
    summary_en: "Rapid urban demographic growth, zoning, solid waste management, and green smart city master planning",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g12-geo-04" },
    body_km: `## ១. ល្បឿននៃនគរូបនីយកម្មនៅកម្ពុជា
- រាជធានីភ្នំពេញមានប្រជាជនរស់នៅជាង ២,២ លាននាក់ ដោយសារកំណើនសេដ្ឋកិច្ច និងការធ្វើចំណាកស្រុកពីជនបទមករកការងារ។
- ការពង្រីកទីក្រុងរណប (កោះពេជ្រ ជ្រោយចង្វារ អ៊ឹង ខុងទ្រី ទីក្រុងកាំកូ)។

## ២. បញ្ហាប្រឈម និងផែនការមេឆ្នាំ ២០៣៥
- **បញ្ហាប្រឈម៖** ការកកស្ទះចរាចរណ៍ ការគ្រប់គ្រងសំណល់រឹង និងប្រព័ន្ធលូបង្ហូរទឹកភ្លៀងជៀសវាងការលិចលង់។
- **ផែនការមេ៖** ការសាងសង់ប្រព័ន្ធដឹកជញ្ជូនសាធារណៈ (រថយន្តក្រុង ផ្លូវដែកស្រាល AGT) និងការបង្កើនលំហបៃតងសាធារណៈ។`,
    body_en: `## Urban Geography & Phnom Penh Master Plan 2035
Studies demographic concentration, satellite cities, municipal solid waste management, and smart transit infrastructure.`,
  },
  {
    id: "les-g12-moral-01",
    grade: 12,
    sort_order: 106,
    title_km: "សីលធម៌សង្គម នីតិរដ្ឋ និងសិទ្ធិមនុស្ស",
    title_en: "Social Ethics, Rule of Law & Human Rights",
    summary_km: "សេចក្តីថ្លៃថ្នូររបស់មនុស្ស សមភាពចំពោះមុខច្បាប់ និងទំនួលខុសត្រូវពលរដ្ឋ",
    summary_en: "Human dignity, equality before the law, constitutional rights, and civic duties",
    xp_reward: 45,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g12-moral-01" },
    body_km: `## ១. នីតិរដ្ឋ (Rule of Law)
នីតិរដ្ឋ គឺជាគោលការណ៍ដែលបុគ្គលគ្រប់រូប និងស្ថាប័នទាំងអស់ ត្រូវស្ថិតនៅក្រោមច្បាប់ និងស្មើភាពគ្នាចំពោះមុខច្បាប់ ដោយគ្មានការរើសអើង។

## ២. សិទ្ធិមនុស្ស និងសិទ្ធិពលរដ្ឋក្នុងរដ្ឋធម្មនុញ្ញកម្ពុជា
- **សិទ្ធិរស់រានមានជីវិត សេរីភាព និងសន្តិសុខផ្ទាល់ខ្លួន**
- **សិទ្ធិទទួលបានការអប់រំ និងការថែទាំសុខភាព**
- **សេរីភាពខាងជំនឿសាសនា និងការបញ្ចេញមតិក្នុងក្របខ័ណ្ឌច្បាប់**
- **កាតព្វកិច្ចពលរដ្ឋ៖** គោរពច្បាប់ ស្រឡាញ់មាតុភូមិ និងចូលរួមកសាងសង្គមជាតិ។`,
    body_en: `## Rule of Law & Constitutional Rights
Every citizen is equal before the law with guaranteed human rights, educational access, and reciprocal civic responsibilities.`,
  },
  {
    id: "les-g12-moral-02",
    grade: 12,
    sort_order: 116,
    title_km: "នីតិរដ្ឋ ក្រមសីលធម៌វិជ្ជាជីវៈ និងការប្រឆាំងអំពើពុករលួយ",
    title_en: "Rule of Law, Professional Ethics & Anti-Corruption Mechanisms",
    summary_km: "អភិបាលកិច្ចល្អ តួនាទីអង្គភាពប្រឆាំងអំពើពុករលួយ (ACU) និងតម្លាភាពសង្គម",
    summary_en: "Good governance, Anti-Corruption Unit (ACU) institutional role, accountability, and professional ethics",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g12-moral-02" },
    body_km: `## ១. នីតិរដ្ឋ និងអភិបាលកិច្ចល្អ (Good Governance)
នីតិរដ្ឋ (Rule of Law) ធានាថាច្បាប់ត្រូវតែអនុវត្តស្មើភាពគ្នាចំពោះបុគ្គលគ្រប់រូប ទោះជាមន្ត្រីរដ្ឋ ឬប្រជាពលរដ្ឋសាមញ្ញ។
- **សសរស្តម្ភនៃអភិបាលកិច្ចល្អ៖** តម្លាភាព (Transparency), គណនេយ្យភាព (Accountability), ការចូលរួម (Participation) និងប្រសិទ្ធភាព។

## ២. ច្បាប់ស្តីពីការប្រឆាំងអំពើពុករលួយ និងអង្គភាព ACU
- អំពើពុករលួយបំផ្លាញសេដ្ឋកិច្ចជាតិ អយុត្តិធម៌សង្គម និងបាត់បង់ទំនុកចិត្តពីវិនិយោគិន។
- **តួនាទីរបស់ ACU៖** អប់រំ បង្ការទប់ស្កាត់ និងបង្ក្រាបបទល្មើសពុករលួយគ្រប់ទម្រង់
- **ក្រមសីលធម៌វិជ្ជាជីវៈ៖** ភាពស្មោះត្រង់ យុត្តិធម៌ មិនទទួលសំណូក និងការការពារផលប្រយោជន៍សាធារណៈ។`,
    body_en: `## Rule of Law & Institutional Integrity
Explores principles of good governance, the statutory authority of the Anti-Corruption Unit (ACU), and code of ethics across public and private sectors.`,
  },
  {
    id: "les-g12-eng-01",
    grade: 12,
    sort_order: 107,
    title_km: "Bac II Academic Reading Comprehension & Writing",
    title_en: "Bac II Academic Reading Comprehension & Writing",
    summary_km: "យុទ្ធសាស្ត្រដោះស្រាយវិញ្ញាសាអានយល់ន័យ វាក្យសព្ទ និងវេយ្យាករណ៍បាក់ឌុប",
    summary_en: "Skimming, scanning, contextual vocabulary, and error identification for national exams",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g12-eng-01" },
    body_km: `## 1. Reading Strategies for Bac II Examination
- **Skimming:** Read rapidly for the main idea and thesis statement.
- **Scanning:** Search for specific numbers, dates, proper nouns, or key formulas.
- **Context Clues:** Deduce the meaning of unfamiliar vocabulary using surrounding synonyms and contrast connectors.

## 2. Key Grammar Structures for National Exams
- Passive Voice: *Object + be + Past Participle (V3)*
  - *Active:* Scientists discover new renewable energy sources.
  - *Passive:* New renewable energy sources are discovered by scientists.
- Conditional Sentences (Types 1, 2, and 3)
- Relative Clauses (*who, which, that, where*)`,
    body_en: `## National Bac II English Exam Strategy
Focuses on reading comprehension, contextual vocabulary inference, active-passive voice transformation, and conditional logic.`,
  },
  {
    id: "les-g12-eng-02",
    grade: 12,
    sort_order: 114,
    title_km: "Bac II Argumentative Writing & Advanced Syntax Mastery",
    title_en: "Bac II Argumentative Writing & Advanced Syntax Mastery",
    summary_km: "រចនាសម្ព័ន្ធតែងសេចក្តីជាភាសាអង់គ្លេស ការប្រើ Inversion, Cleft Sentences និង connectors",
    summary_en: "Persuasive argumentation structure, thesis framing, formal syntactic inversions, and essay rubrics",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g12-eng-02" },
    body_km: `## 1. Advanced Argumentative Essay Architecture
- **Introductory Paragraph:** Hook + Background Context + Explicit Thesis Statement (*"While some believe X, evidence strongly indicates Y because A and B."*)
- **Body Paragraphs (PEEL method):**
  - **P**oint: Clear topic sentence introducing the argument
  - **E**xplanation: Detailed explanation of the underlying logic
  - **E**xample / Evidence: Authentic facts, statistics, or real-world cases
  - **L**ink: Connect back to the overarching thesis.
- **Refutation Paragraph:** Address counterarguments directly and refute them logically.

## 2. Advanced Syntactic Structures for High Exam Scores
- **Negative Inversion:**
  - *Normal:* "We rarely see such rapid economic modernization."
  - *Inverted:* "Rarely do we see such rapid economic modernization."
  - *Not only... but also:* "Not only does technology improve education, but it also creates green jobs."`,
    body_en: `## Academic Writing & Formal Inversion
Mastering the PEEL paragraph framework, counter-argument refutation, and stylistically sophisticated negative inversions for national exams.`,
  },
  {
    id: "les-g12-ict-01",
    grade: 12,
    sort_order: 108,
    title_km: "មូលដ្ឋានទិន្នន័យទំនាក់ទំនង និងភាសា SQL",
    title_en: "Relational Databases & SQL Fundamentals",
    summary_km: "តារាងទិន្នន័យ កូនសោចម្បង (Primary Key) កូនសោក្រៅ និងសំណួរ SQL (SELECT, INSERT)",
    summary_en: "Relational tables, primary/foreign keys, normalization, and structured queries",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g12-ict-01" },
    body_km: `## ១. គំនិតគ្រឹះនៃមូលដ្ឋានទិន្នន័យទំនាក់ទំនង (RDBMS)
- **Table (តារាង)៖** ផ្ទុកទិន្នន័យរៀបចំជាជួរដេក (Records/Rows) និងជួរឈរ (Columns/Fields)
- **Primary Key (PK)៖** កូនសោចម្បងសម្រាប់សម្គាល់ទិន្នន័យនីមួយៗមិនឱ្យជាន់គ្នា (Unique)
- **Foreign Key (FK)៖** កូនសោក្រៅសម្រាប់ភ្ជាប់ទំនាក់ទំនងរវាងតារាងពីរ

## ២. សំណួរមូលដ្ឋានក្នុងភាសា SQL
'''sql
-- ទាញយកទិន្នន័យសិស្សទាំងអស់ដែលមានពិន្ទុចាប់ពី ៨០ ឡើងទៅ
SELECT name, grade, score 
FROM students 
WHERE score >= 80 
ORDER BY score DESC;
'''`,
    body_en: `## Relational Databases & SQL
Covers tables, primary/foreign key relational schema design, and standard SQL queries (SELECT, WHERE, JOIN).`,
  },
  {
    id: "les-g12-ict-02",
    grade: 12,
    sort_order: 118,
    title_km: "បណ្តាញកុំព្យូទ័រ សុវត្ថិភាពអ៊ីនធឺណិត និង Cloud Computing",
    title_en: "Computer Networks, Cybersecurity & Cloud Architecture",
    summary_km: "គំរូ OSI, TCP/IP, អាសយដ្ឋាន IP, ការការពារមេរោគ Ransomware និងសេវា Cloud",
    summary_en: "OSI 7-layer stack, TCP/IP, subnetting, symmetric/asymmetric encryption, and Cloud IaaS/PaaS",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g12-ict-02" },
    body_km: `## ១. គំនិតគ្រឹះនៃបណ្តាញកុំព្យូទ័រ (Computer Networks)
- **ប្រភេទបណ្តាញ៖** LAN (Local Area Network), WAN (Wide Area Network - អ៊ីនធឺណិត)
- **គំរូ TCP/IP និងអាសយដ្ឋាន IP៖**
  - **IPv4 (32-bit):** ឧ. '192.168.1.1'
  - **IPv6 (128-bit):** ដោះស្រាយបញ្ហាកង្វះអាសយដ្ឋាន IP លើសកលលោក។

## ២. សុវត្ថិភាពអ៊ីនធឺណិត (Cybersecurity)
- **ការគំរាមកំហែងទូទៅ៖** Phishing (ការបោកបញ្ឆោតយកលេខសម្ងាត់), Malware, Ransomware (មេរោគចាប់ជំរិតទិន្នន័យ)
- **វិធានការការពារ៖** ការផ្ទៀងផ្ទាត់ ២ ជាន់ (Two-Factor Authentication - 2FA), ការប្រើលេខកូដសម្ងាត់ខ្លាំង និងការអ៊ិនគ្រីប (Encryption SSL/TLS)។

## ៣. Cloud Computing (IaaS, PaaS, SaaS)
ការប្រើប្រាស់ធនធានកុំព្យូទ័រតាមអ៊ីនធឺណិត (ដូចជា Google Drive, AWS, Cloud Storage) ដោយមិនចាំបាច់វិនិយោគលើម៉ាស៊ីន Server ផ្ទាល់។`,
    body_en: `## Networking, Security & Cloud Paradigm
In-depth coverage of LAN/WAN topologies, IPv4/IPv6 networking, cybersecurity hygiene (2FA, phishing detection, TLS encryption), and Cloud service tiers.`,
  },

  // ============================================================================
  // ADDITIONAL OFFICIAL MOEYS NATIONAL CURRICULUM HUMANITIES LESSONS (GRADE 12)
  // ============================================================================

  {
    id: "les-g12-khmer-05",
    grade: 12,
    sort_order: 119,
    title_km: "ទស្សនវិជ្ជាព្រះពុទ្ធសាសនាក្នុងអក្សរសិល្ប៍ខ្មែរ",
    title_en: "Buddhist Philosophy in Classical Khmer Literature",
    summary_km: "ទ្រឹស្តីកម្មផល ច្បាប់អនិច្ចំ ទុក្ខំ អនត្តា និងឥទ្ធិពលគម្ពីរព្រះត្រៃបិដកលើសីលធម៌ និងអក្សរសិល្ប៍ជាតិ",
    summary_en: "Karmic causality, Buddhist philosophical pillars, and their pervasive ethical influence across classic Khmer literary epics",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g12-khmer-05" },
    body_km: "## ១. ទស្សនវិជ្ជាព្រះពុទ្ធសាសនា និងអក្សរសិល្ប៍\nព្រះពុទ្ធសាសនាថេរវាទជាគ្រឹះវប្បធម៌ និងសីលធម៌ខ្មែរអស់កាលរាប់ពាន់ឆ្នាំ។ ស្នាដៃអក្សរសិល្ប៍បុរាណស្ទើរទាំងអស់ (រឿងរាមកេរ្តិ៍ ទុំទាវ ក្រុងសុភមិត្រ) តែងតែបង្កប់នូវទស្សនវិជ្ជាព្រះធម៌៖\n- **ច្បាប់កម្មផល (Karmic Law) ៖** ធ្វើល្អបានល្អ ធ្វើអាក្រក់បានអាក្រក់។\n- **ត្រៃលក្ខណ៍ ៖** អនិច្ចំ (ភាពមិនទៀង), ទុក្ខំ (ភាពមិនពេញលេញ), អនត្តា (ភាពមិនមែនជារបស់ខ្លួន)។\n\n## ២. សារៈសំខាន់ក្នុងការតែងសេចក្តីបាក់ឌុប\nនៅពេលវិភាគប្រធានតែងសេចក្តីទាក់ទងនឹងសីលធម៌សង្គម ការលើកយកទស្សនៈពុទ្ធសាសនាមកពន្យល់ជួយបង្កើនទម្ងន់ទឡ្ហីករណ៍ និងទទួលបានពិន្ទុខ្ពស់ពីគណៈកម្មការកែវិញ្ញាសាជាតិ។",
    body_en: "## Buddhist Ethics in Literature\nExplores Buddhist dharma principles, cause-and-effect karma, and moral synthesis in Khmer classical literature and national Bac II composition.",
  },

  {
    id: "les-g12-khmer-06",
    grade: 12,
    sort_order: 120,
    title_km: "រឿងគ្រូបង្រៀនស្រុកស្រែ (ការអភិវឌ្ឍជនបទ និងការអប់រំ)",
    title_en: "Krou Bongrean Srok Sre: Rural Education & Social Uplift",
    summary_km: "ការវិភាគតួអង្គគ្រូពុធ ការតស៊ូអភិវឌ្ឍសហគមន៍ជនបទ និងការលុបបំបាត់អនក្ខរភាពក្នុងសង្គមខ្មែរ",
    summary_en: "Literary analysis of teacher Puth in rural development, community empowerment, and eradicating illiteracy",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g12-khmer-06" },
    body_km: "## ១. សង្ខេបរឿងគ្រូបង្រៀនស្រុកស្រែ\nស្នាដៃប្រលោមលោកខេមរនិយមដ៏ល្បីល្បាញ ដែលលើកតម្កើងតម្លៃនៃការអប់រំ និងការលះបង់របស់គ្រូបង្រៀននៅតាមទីជនបទដាច់ស្រយាល។\n- **តួអង្គសំខាន់ ៖** គ្រូពុធ ជាគំរូវិជ្ជាជីវៈគ្រូបង្រៀនប្រកបដោយមនសិការស្នេហាជាតិ និងឆន្ទៈកែលម្អជីវភាពកសិករ។\n\n## ២. តម្លៃអប់រំ និងសង្គម\n- បង្ហាញពីសារៈសំខាន់នៃចំណេះដឹងក្នុងការរំដោះប្រជាជនចេញពីភាពល្ងង់ខ្លៅ និងភាពក្រីក្រ។\n- ការរួបរួមកម្លាំងសាមគ្គីរវាងសាលារៀន វត្តអារាម និងសហគមន៍មូលដ្ឋាន។",
    body_en: "## Rural Education Novel Analysis\nComprehensive breakdown of teacher Puth's civic dedication to village literacy, school-community integration, and youth empowerment.",
  },

  {
    id: "les-g12-khmer-07",
    grade: 12,
    sort_order: 121,
    title_km: "វិធីសាស្ត្រតែងសេចក្តីប្រៀបធៀបតួអង្គ និងអត្ថបទ",
    title_en: "Comparative Essay Writing Methodology (Bac II)",
    summary_km: "គន្លឹះតែងសេចក្តីប្រៀបធៀបតួអង្គ រកចំណុចដូចគ្នា ចំណុចខុសគ្នា និងការសំយោគទស្សនៈតាមស្តង់ដារ MoEYS",
    summary_en: "Standard MoEYS comparative essay structure: analyzing character parallels, thematic contrasts, and synthesizing literary judgements",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.khmer,
    quiz: { id: "quiz-g12-khmer-07" },
    body_km: "## ១. រចនាសម្ព័ន្ធតែងសេចក្តីប្រៀបធៀប\n1. **ផ្តើមសេចក្តី (Introduction) ៖** លំនាំបញ្ហា ចំណូលបញ្ហា (ណែនាំតួអង្គ ឬស្នាដៃទាំងពីរ) និងចំណោទបញ្ហា។\n2. **តួសេចក្តី (Body) ៖**\n   - **ចំណុចដូចគ្នា (Similarities) ៖** ឧ. ចៅចិត្រ (កុលាបប៉ៃលិន) និងគ្រូពុធ (គ្រូបង្រៀនស្រុកស្រែ) សុទ្ធតែជាយុវជនមានមនសិការ និងភាពស្មោះត្រង់។\n   - **ចំណុចខុសគ្នា (Differences) ៖** បរិបទសង្គម វិធីសាស្ត្រដោះស្រាយបញ្ហា និងគោលដៅជីវិត។\n   - **ការវាយតម្លៃ (Evaluation) ៖** តើឥរិយាបថមួយណាដែលផ្តល់ផលវិជ្ជមានជាងសម្រាប់សង្គមជាតិ?\n3. **បញ្ចប់សេចក្តី (Conclusion) ៖** វាយតម្លៃរួម និងមតិផ្ទាល់ខ្លួនភ្ជាប់នឹងសច្ចភាពសង្គមបច្ចុប្បន្ន។",
    body_en: "## Comparative Essay Methodology\nStep-by-step comparative essay framework for Bac II: introduction with thesis, thematic juxtaposition of character arcs, and evaluative synthesis.",
  },

  {
    id: "les-g12-hist-05",
    grade: 12,
    sort_order: 122,
    title_km: "របបកម្ពុជាប្រជាធិបតេយ្យ និងការរំដោះ ៧ មករា ១៩៧៩",
    title_en: "Democratic Kampuchea Regime & 7th January Liberation",
    summary_km: "ឧក្រិដ្ឋកម្មប្រល័យពូជសាសន៍ខ្មែរក្រហម ១៩៧៥-១៩៧៩ រណសិរ្សសាមគ្គីសង្គ្រោះជាតិ និងទិវាជ័យជម្នះ ៧ មករា",
    summary_en: "Genocidal atrocities of Democratic Kampuchea (1975–1979), the United Front for National Salvation, and 7th January liberation",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-05" },
    body_km: "## ១. របបកម្ពុជាប្រជាធិបតេយ្យ (១៧ មេសា ១៩៧៥ - ៦ មករា ១៩៧៩)\n- ការជម្លៀសប្រជាជនចេញពីទីក្រុងដោយបង្ខំ ការលុបបំបាត់ទីផ្សារ រូបិយវត្ថុ សាសនា និងប្រព័ន្ធអប់រំ។\n- ការបង្ខំឱ្យធ្វើពលកម្មជាទម្ងន់ ការអត់ឃ្លាន និងការកាប់សម្លាប់រង្គាលបណ្តាលឱ្យប្រជាជនកម្ពុជាជាង ២ លាននាក់បានបាត់បង់ជីវិត។\n\n## ២. ការបង្កើតរណសិរ្ស និងទិវាជ័យជម្នះ ៧ មករា\n- ថ្ងៃទី ២ ធ្នូ ១៩៧៨ ៖ បង្កើតរណសិរ្សសាមគ្គីសង្គ្រោះជាតិកម្ពុជា នៅស្រុកស្នួល ខេត្តក្រចេះ។\n- ថ្ងៃទី ៧ មករា ១៩៧៩ ៖ រំដោះរាជធានីភ្នំពេញ បញ្ចប់របបប្រល័យពូជសាសន៍ ប៉ុល ពត និងបើកទំព័រប្រវត្តិសាស្ត្ររស់ឡើងវិញនៃប្រជាជាតិកម្ពុជា។",
    body_en: "## Democratic Kampuchea & 7th January\nHistorical account of the Khmer Rouge devastation, the founding of the Salvation Front in Snuol, and the historic January 7, 1979 liberation.",
  },

  {
    id: "les-g12-hist-06",
    grade: 12,
    sort_order: 123,
    title_km: "កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស ២៣ តុលា និងនយោបាយឈ្នះ-ឈ្នះ",
    title_en: "1991 Paris Peace Agreements & The Win-Win Policy",
    summary_km: "សន្ធិសញ្ញាសន្តិភាពក្រុងប៉ារីស ២៣ តុលា ១៩៩១ បេសកកម្ម UNTAC ការបោះឆ្នោតជាតិ ១៩៩៣ និងនយោបាយឈ្នះ-ឈ្នះ ឆ្នាំ ១៩៩៨",
    summary_en: "October 23, 1991 Paris Peace Accords, UNTAC democratic transition, and the 1998 Win-Win Policy achieving total national peace",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-06" },
    body_km: "## ១. កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស (២៣ តុលា ១៩៩១)\nកិច្ចព្រមព្រៀងជាប្រវត្តិសាស្ត្រដែលចុះហត្ថលេខាដោយភាគីជម្លោះកម្ពុជាទាំង ៤ និងប្រទេសហត្ថលេខីចំនួន ១៨ ក្រោមអធិបតីភាពសហប្រធានបារាំង និងឥណ្ឌូនេស៊ី។\n- នាំមកនូវបេសកកម្មអាជ្ញាធរបណ្តោះអាសន្នអង្គការសហប្រជាជាតិ (UNTAC) និងការបោះឆ្នោតសកលឆ្នាំ ១៩៩៣ បង្កើតព្រះរាជាណាចក្រកម្ពុជាទី ២។\n\n## ២. នយោបាយ ឈ្នះ-ឈ្នះ (Win-Win Policy ១៩៩៨)\nបង្កើតឡើងដោយសម្តេចតេជោ ហ៊ុន សែន នាំមកនូវការធ្វើសមាហរណកម្មកងទ័ពខ្មែរក្រហមចុងក្រោយនៅខែធ្នូ ឆ្នាំ ១៩៩៨៖\n- **គោលការណ៍គ្រឹះ ៣ ៖** ធានាអាយុជីវិត, ធានាអាជីព-មុខរបរ, និងធានាកម្មសិទ្ធិទ្រព្យសម្បត្តិ។\n- នាំមកនូវ **សន្តិភាពពេញលេញ និងការឯកភាពទឹកដី ១០០%** ជាលើកដំបូងក្នុងប្រវត្តិសាស្ត្រជាង ៥០០ ឆ្នាំ។",
    body_en: "## Paris Peace Accords & Win-Win Policy\nThe 1991 Paris Peace Agreements leading to UNTAC elections, followed by the decisive 1998 Win-Win Policy establishing total national territorial peace.",
  },

  {
    id: "les-g12-geo-05",
    grade: 12,
    sort_order: 124,
    title_km: "វិស័យទេសចរណ៍ និងបេតិកភណ្ឌវប្បធម៌កម្ពុជា",
    title_en: "Cultural Heritage & Ecotourism Potential of Cambodia",
    summary_km: "តំបន់បេតិកភណ្ឌពិភពលោកអង្គរ ព្រះវិហារ សម្បូរព្រៃគុក ឆ្នេរសមុទ្រស្អាតបំផុត និងតំបន់ទេសចរណ៍ធម្មជាតិ",
    summary_en: "UNESCO World Heritage sites (Angkor, Preah Vihear, Sambor Prei Kuk), coastal bays, and green ecotourism economic drivers",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g12-geo-05" },
    body_km: "## ១. សក្តានុពលទេសចរណ៍វប្បធម៌\nកម្ពុជាជាគោលដៅទេសចរណ៍វប្បធម៌លំដាប់ពិភពលោក ដែលមានសម្បត្តិបេតិកភណ្ឌពិភពលោក UNESCO ៖\n- រមណីយដ្ឋានអង្គរ (១៩៩២)\n- ប្រាសាទព្រះវិហារ (២០០៨)\n- ប្រាសាទសម្បូរព្រៃគុក (២០១៧)\n- រមណីយដ្ឋានកោះកេរ្តិ៍ (២០២៣)\n\n## ២. ទេសចរណ៍ធម្មជាតិ និងតំបន់ឆ្នេរ (Green Ecotourism)\n- តំបន់ឆ្នេរសមុទ្រកម្ពុជា (ខេត្តព្រះសីហនុ កំពត កែប កោះកុង) ជាសមាជិកក្លឹបឆ្នេរសមុទ្រដែលស្អាតបំផុតលើសកលលោក។\n- ទេសចរណ៍ធម្មជាតិអេកូឡូស៊ីនៅជួរភ្នំក្រវាញ ភ្នំឱរ៉ាល់ និងបឹងទន្លេសាប។",
    body_en: "## Cultural & Ecotourism Geography\nAnalysis of UNESCO cultural jewels (Angkor, Preah Vihear, Koh Ker) and coastal-mangrove ecotourism driving economic diversification.",
  },

  {
    id: "les-g12-geo-06",
    grade: 12,
    sort_order: 125,
    title_km: "នគរូបនីយកម្ម និងការគ្រប់គ្រងបរិស្ថានទីក្រុង",
    title_en: "Urbanization & Metropolitan Environmental Governance",
    summary_km: "ការរីកចម្រើននៃរាជធានីភ្នំពេញ ការគ្រប់គ្រងសំណល់រឹង-រាវ ការកកស្ទះចរាចរណ៍ និងទីក្រុងឆ្លាតវៃ (Smart City)",
    summary_en: "Urban sprawl in Phnom Penh, municipal solid and wastewater management, smart city integration, and transit planning",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.geography,
    quiz: { id: "quiz-g12-geo-06" },
    body_km: "## ១. ល្បឿននគរូបនីយកម្មនៅកម្ពុជា\nការបម្លាស់ទីពីជនបទចូលទីក្រុងបានជំរុញឱ្យរាជធានីភ្នំពេញ និងក្រុងសៀមរាប ក្រុងព្រះសីហនុ រីកធំធាត់យ៉ាងឆាប់រហ័ស។\n- ផ្ទៃក្រឡារាជធានីភ្នំពេញបានពង្រីកដល់ជិត $៧០០\\text{ km}^2$ ដោយមានប្រជាជនរស់នៅជាង ២ លាននាក់។\n\n## ២. បញ្ហាប្រឈមបរិស្ថានទីក្រុង និងដំណោះស្រាយ\n- **ការគ្រប់គ្រងសំណល់ ៖** បរិមាណសំរាមកើនឡើងលើស ៣០០០ តោន/ថ្ងៃ តម្រូវឱ្យមានការញែកសំរាម និងរោងចក្រដុតសំរាមបង្កើតអគ្គិសនី (Waste-to-Energy)។\n- **ចរាចរណ៍ និងលំនៅឋាន ៖** ការអភិវឌ្ឍប្រព័ន្ធដឹកជញ្ជូនសាធារណៈ រថភ្លើងលើអាកាស និងការរៀបចំផែនការទីក្រុងឆ្លាតវៃ (Smart & Green City)។",
    body_en: "## Urban Dynamics & Green Cities\nUrban migration trends, municipal solid waste management solutions, drainage infrastructure, and smart city urban planning.",
  },

  {
    id: "les-g12-ict-03",
    grade: 12,
    sort_order: 126,
    title_km: "មូលដ្ឋានគ្រឹះភាសា Python និងរចនាសម្ព័ន្ធទិន្នន័យ",
    title_en: "Python Programming & Core Data Structures",
    summary_km: "អថេរ ប្រភេទទិន្នន័យ លក្ខខណ្ឌ if-else រង្វិលជុំ for/while អនុគមន៍ functions និងរចនាសម្ព័ន្ធ List, Dictionary",
    summary_en: "Python syntax, control flow (if/else, loops), function modularity, and built-in data structures (Lists, Dicts, Sets)",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g12-ict-03" },
    body_km: "## ១. ហេតុអ្វីបានជាត្រូវរៀនភាសា Python?\nPython គឺជាភាសាសរសេរកូដកម្រិតខ្ពស់ដ៏មានប្រជាប្រិយភាពបំផុតលើពិភពលោក សមស្របសម្រាប់ការវិភាគទិន្នន័យ និងបញ្ញាសិប្បនិម្មិត (AI)។\n\n## ២. រចនាសម្ព័ន្ធទិន្នន័យគ្រឹះក្នុង Python\n'''python\n# ការបង្កើត List និង Dictionary\nstudents = [\"Sophea\", \"Vireak\", \"Dara\"]\nscores = {\"Sophea\": 95, \"Vireak\": 88, \"Dara\": 92}\n\n# រង្វិលជុំ For Loop គណនាពិន្ទុមធ្យម\ntotal = 0\nfor name in students:\n    total += scores[name]\naverage = total / len(students)\nprint(f\"ពិន្ទុមធ្យមសិស្ស៖ {average:.2f}\")\n'''",
    body_en: "## Python Essentials & Structures\nCore Python constructs: variable types, conditionals, loops, custom function declarations, and collection structures (Lists, Dicts).",
  },

  {
    id: "les-g12-ict-04",
    grade: 12,
    sort_order: 127,
    title_km: "សុវត្ថិភាពព័ត៌មាន និងច្បាប់ឌីជីថល (Cyber Hygiene)",
    title_en: "Cybersecurity, Privacy & Digital Ethics",
    summary_km: "ការការពារទិន្នន័យផ្ទាល់ខ្លួន សុវត្ថិភាពលើបណ្តាញសង្គម ការវាយប្រហារតាមអ៊ីនធឺណិត និងច្បាប់ស្តីពីឧក្រិដ្ឋកម្មបច្ចេកវិទ្យា",
    summary_en: "Personal data privacy, social media safety, threat mitigation (malware, phishing), and digital citizenship laws",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.ict,
    quiz: { id: "quiz-g12-ict-04" },
    body_km: "## ១. វិធានការសុវត្ថិភាពឌីជីថលផ្ទាល់ខ្លួន (Cyber Hygiene)\n- ប្រើពាក្យសម្ងាត់ដែលមានលក្ខណៈស្មុគស្មាញ (អក្សរធំ តូច លេខ និងសញ្ញាពិសេស) និងមិនប្រើលេខសម្ងាត់ដដែលៗ។\n- បើកដំណើរការផ្ទៀងផ្ទាត់ ២ ជាន់ (2FA) លើគណនីបណ្តាញសង្គម និងអ៊ីមែលទាំងអស់។\n- មិនចុចលើតំណភ្ជាប់មិនស្គាល់ប្រភព (Phishing Links) ឬទាញយកឯកសារពីគេហទំព័រខុសច្បាប់។\n\n## ២. ក្រមសីលធម៌ និងច្បាប់ឌីជីថល\n- គោរពកម្មសិទ្ធិបញ្ញា និងច្បាប់រក្សាសិទ្ធិនៃទិន្នន័យរបស់អ្នកដទៃ។\n- ការជៀសវាងការចែកចាយព័ត៌មានមិនពិត (Fake News) ឬការបៀតបៀនតាមអ៊ីនធឺណិត (Cyberbullying)។",
    body_en: "## Cybersecurity & Digital Citizenship\nEssential cyber defense best practices: robust credential habits, 2FA protocols, phishing avoidance, copyright adherence, and anti-cyberbullying ethics.",
  },

  {
    id: "les-g12-moral-03",
    grade: 12,
    sort_order: 128,
    title_km: "វប្បធម៌សន្តិភាព និងការដោះស្រាយវិវាទដោយអហិង្សា",
    title_en: "Culture of Peace & Nonviolent Conflict Resolution",
    summary_km: "គោលការណ៍វប្បធម៌សន្តិភាព ការអត់ឱន ការសន្ទនា ការផ្សះផ្សាជាតិ និងយន្តការដោះស្រាយវិវាទក្រៅប្រព័ន្ធតុលាការ",
    summary_en: "Foundations of a culture of peace, tolerance, inclusive dialogue, national reconciliation, and mediation mechanisms",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g12-moral-03" },
    body_km: "## ១. វប្បធម៌សន្តិភាព (Culture of Peace)\nវប្បធម៌សន្តិភាព គឺជាតម្លៃ ឥរិយាបថ និងរបៀបរស់នៅដែលបដិសេធអំពើហិង្សា និងទប់ស្កាត់ជម្លោះតាមរយៈការចរចា និងការសន្ទនាដោយសន្តិវិធី។\n- ផ្អែកលើការគោរពសិទ្ធិមនុស្ស ការអត់ឱន ការយោគយល់គ្នាទៅវិញទៅមក និងសមភាពយេនឌ័រ។\n\n## ២. វិធីសាស្ត្រដោះស្រាយវិវាទដោយសន្តិវិធី\n- **ការចរចា (Negotiation) ៖** ភាគីទាំងសងខាងជួបពិភាក្សាគ្នាដោយផ្ទាល់ដើម្បីស្វែងរកដំណោះស្រាយឈ្នះ-ឈ្នះ។\n- **ការសម្រុះសម្រួល (Mediation) ៖** ប្រើប្រាស់តតិយជន (ភាគីទីបី) ដែលអព្យាក្រឹត ដើម្បីជួយជម្រុញកិច្ចព្រមព្រៀងសន្តិភាព។",
    body_en: "## Peace Culture & Dispute Resolution\nValues underpinning a nonviolent social contract: active tolerance, empathetic listening, and non-adversarial mediation frameworks.",
  },

  {
    id: "les-g12-moral-04",
    grade: 12,
    sort_order: 129,
    title_km: "សិទ្ធិមនុស្ស និងការចូលរួមជាពលរដ្ឋសកម្ម",
    title_en: "Human Rights & Active Civic Engagement",
    summary_km: "សេចក្តីប្រកាសជាសកលស្តីពីសិទ្ធិមនុស្ស សិទ្ធិស៊ីវិល នយោបាយ សេដ្ឋកិច្ច និងតួនាទីយុវជនក្នុងការអភិវឌ្ឍសហគមន៍",
    summary_en: "Universal Declaration of Human Rights, civil/political/economic freedoms, and youth volunteerism in community development",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.morality,
    quiz: { id: "quiz-g12-moral-04" },
    body_km: "## ១. សេចក្តីប្រកាសជាសកលស្តីពីសិទ្ធិមនុស្ស (UDHR ១៩៤៨)\nមនុស្សទាំងអស់កើតមកមានសេរីភាព និងស្មើភាពគ្នាក្នុងសេចក្តីថ្លៃថ្នូរ និងសិទ្ធិ៖\n- សិទ្ធិរស់រានមានជីវិត សេរីភាព និងសន្តិសុខផ្ទាល់ខ្លួន។\n- សិទ្ធិទទួលបានការអប់រំ សេវាសុខាភិបាល និងការងារសមរម្យ។\n- គ្មានបុគ្គលណាម្នាក់ត្រូវរងការធ្វើទារុណកម្ម ឬការរើសអើងពូជសាសន៍ឡើយ។\n\n## ២. ពលរដ្ឋសកម្ម (Active Citizenship)\n- ការគោរពច្បាប់ចរាចរណ៍ ការបង់ពន្ធជូនរដ្ឋ និងការការពារបរិស្ថាន។\n- ការចូលរួមក្នុងការងារស្ម័គ្រចិត្តជួយសហគមន៍ និងការបោះឆ្នោតតាមលទ្ធិប្រជាធិបតេយ្យ។",
    body_en: "## Human Rights & Civic Engagement\nFoundational human rights tenets from the 1948 Universal Declaration alongside responsibilities of civic youth leadership and community volunteerism.",
  },

  {
    id: "les-g12-eng-03",
    grade: 12,
    sort_order: 130,
    title_km: "អំណានអត្ថបទសិក្សាស្រាវជ្រាវ ៖ សេដ្ឋកិច្ចសកល និងសង្គម",
    title_en: "Academic Reading: Global Economy & Society",
    summary_km: "បច្ចេកទេស Skimming/Scanning ការទាញន័យពាក្យក្នុងបរិបទ និងការវិភាគអត្ថបទសេដ្ឋកិច្ចក្នុងវិញ្ញាសាបាក់ឌុប",
    summary_en: "Skimming and scanning strategies, contextual vocabulary acquisition, and reading comprehension in Bac II national examinations",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g12-eng-03" },
    body_km: "## ១. យុទ្ធសាស្ត្រអំណានអត្ថបទកម្រិតខ្ពស់ (Reading Strategies)\n- **Skimming ៖** អានយ៉ាងលឿនដើម្បីក្តាប់គំនិតចម្បងនៃអត្ថបទ (Main Idea) តាមរយៈការមើលចំណងជើង និងកថាខណ្ឌដំបូង/ចុងក្រោយ។\n- **Scanning ៖** រកមើលទិន្នន័យជាក់លាក់ដូចជា កាលបរិច្ឆេទ តួលេខ ឬឈ្មោះបុគ្គលសំខាន់ៗ។\n- **Context Clues ៖** ទាយអត្ថន័យនៃពាក្យពិបាកដោយផ្អែកលើពាក្យភ្ជាប់ និងបរិបទជុំវិញ។\n\n## ២. អត្ថបទគំរូ និងវាក្យសព្ទគន្លឹះ\nSustainable development, economic diversification, digital transformation, and regional integration within ASEAN trade corridors.",
    body_en: "## Advanced Academic Reading\nSkimming for central thesis statements, scanning for empirical evidence, and inferring technical vocabulary from syntactic context.",
  },

  {
    id: "les-g12-eng-04",
    grade: 12,
    sort_order: 131,
    title_km: "វិធីសាស្ត្រតែងសេចក្តីភាសាអង់គ្លេសបាក់ឌុប (Argumentative Essay)",
    title_en: "Argumentative Essay Writing for National Exams",
    summary_km: "រចនាសម្ព័ន្ធតែងសេចក្តី Argumentative ទម្រង់ ៥ កថាខណ្ឌ ការប្រើពាក្យភ្ជាប់គំនិត និងការសន្និដ្ឋានប្រកបដោយហេតុផល",
    summary_en: "Standard 5-paragraph argumentative essay framework: hook, thesis statement, counter-arguments, and persuasive transitions",
    xp_reward: 50,
    estimated_minutes: 26,
    subject: SUBJECT_METADATA.english,
    quiz: { id: "quiz-g12-eng-04" },
    body_km: "## ១. រចនាសម្ព័ន្ធ Essay ៥ កថាខណ្ឌ\n1. **Introduction ៖** Hook (ទាក់ទាញចំណាប់អារម្មណ៍), Background info, និង Thesis statement (ទស្សនៈស្នូល)។\n2. **Body Paragraph 1 ៖** ទឡ្ហីករណ៍ទី ១ + ឧទាហរណ៍ជាក់ស្តែងគាំទ្រ។\n3. **Body Paragraph 2 ៖** ទឡ្ហីករណ៍ទី ២ + ស្ថិតិ ឬហេតុផលវិទ្យាសាស្ត្រ។\n4. **Body Paragraph 3 (Counter-Argument) ៖** ទស្សនៈផ្ទុយ និងការបដិសេធ (Refutation) យ៉ាងសមហេតុផល។\n5. **Conclusion ៖** សង្ខេបទស្សនៈឡើងវិញ (Restate thesis) និងអនុសាសន៍ទៅអនាគត។\n\n## ២. ពាក្យភ្ជាប់គំនិតចាំបាច់ (Transition Words)\n- *Furthermore, Moreover, In addition* (បន្ថែមគំនិត)\n- *However, On the contrary, Nevertheless* (បង្ហាញភាពផ្ទុយ)\n- *Consequently, Therefore, As a result* (បង្ហាញលទ្ធផល)",
    body_en: "## Baccalaureate Essay Composition\nMastering the 5-paragraph argumentative structure: hook, definitive thesis statement, coherent body evidence, counter-claim rebuttal, and synthesis.",
  },

  // ============================================================================
  // GRADE 12 HISTORY — MOEYS 3-CHAPTER CURRICULUM (100% ORIGINAL SCIENCEKH)
  // ============================================================================

  {
    id: "les-g12-hist-07",
    grade: 12,
    sort_order: 132,
    title_km: "សហរដ្ឋអាមេរិក (1860-1990) ចក្រភពអង់គ្លេស និងសាធារណរដ្ឋបារាំង",
    title_en: "USA (1860–1990), United Kingdom & French Republic",
    summary_km: "វិវត្តន៍នយោបាយ-សេដ្ឋកិច្ចសហរដ្ឋអាមេរិកក្រោយសង្គ្រាមស៊ីវិល និងតួនាទីអង់គ្លេស-បារាំងក្រោយសង្គ្រាមលោកលើកទី ២",
    summary_en: "US post-Civil War rise to superpower, Cold War rivalry, and UK/France postwar reconstruction and European integration",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-07" },
    body_km: `## ១. សហរដ្ឋអាមេរិក (1860–1990)
- ក្រោយសង្គ្រាមស៊ីវិល (1861–1865) អាមេរិករីកចម្រើនយ៉ាងលឿនផ្នែកឧស្សាហកម្ម និងក្លាយជាមហាអំណាចពិភពលោកក្រោយសង្គ្រាមលោកលើកទី ២ (1945)។
- ក្នុងសម័យ **សង្គ្រាមត្រជាក់ (1947–1991)** អាមេរិកដឹកនាំប្លុកសេរី (NATO, ផែនការ Marshall) ប្រកួតប្រជែងនឹងសហភាពសូវៀត។

## ២. ចក្រភពអង់គ្លេស និងសាធារណរដ្ឋបារាំង (ScienceKH Original)
- **អង់គ្លេស ៖** បង្កើតរដ្ឋសុខុមាលភាព (NHS) ក្រោយឆ្នាំ 1945 និងបន្ថយអាណានិគម (Commonwealth)។
- **បារាំង ៖** ដឹកនាំដោយឧត្តមសេនីយ៍ Charles de Gaulle (សាធារណរដ្ឋទី ៥) និងជាសសរស្តម្ភនៃសហភាពអឺរ៉ុប។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១២ (MoEYS 2020) — ជំពូកទី ១ ៖ មេរៀនទី ១–៣ (ទំព័រ 2–31)។`,
    body_en: `## 1. United States (1860–1990)
Industrial expansion after 1865 and postwar superpower leadership in the Cold War (Marshall Plan, NATO).

## 2. United Kingdom & French Republic (ScienceKH Original)
Post-WWII decolonization, Britain's welfare state, and France's Fifth Republic leading European integration.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 12 History (2020) — Chapter 1, Lessons 1–3 (pp. 2–31).`,
  },

  {
    id: "les-g12-hist-08",
    grade: 12,
    sort_order: 133,
    title_km: "សហព័ន្ធអាល្លឺម៉ង់ (1945-1991) និងប្រទេសអ៊ីតាលី",
    title_en: "Federal Republic of Germany (1945–1991) & Italy",
    summary_km: "ការបែងចែកអាល្លឺម៉ង់ជា ២ ក្រោយឆ្នាំ 1945 អច្ឆរិយភាពសេដ្ឋកិច្ចអាល្លឺម៉ង់ខាងលិច ការដួលរលំជញ្ជាំងប៊ែរឡាំង 1989 និងអ៊ីតាលី",
    summary_en: "Postwar division of Germany, West German Wirtschaftswunder, fall of the Berlin Wall (1989), and postwar Italy",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-08" },
    body_km: `## ១. សហព័ន្ធអាល្លឺម៉ង់ (អាល្លឺម៉ង់ខាងលិច, 1945–1991)
- ក្រោយឆ្នាំ 1945 អាល្លឺម៉ង់ត្រូវបានបែងចែកជា ២ ៖ សហព័ន្ធអាល្លឺម៉ង់ (RFA ខាងលិច) និងអាល្លឺម៉ង់ខាងកើត (RDA)។
- ក្រោមអធិការបតី Konrad Adenauer អាល្លឺម៉ង់ខាងលិចសម្រេចបាន **អច្ឆរិយភាពសេដ្ឋកិច្ច**។
- ថ្ងៃទី **9 វិច្ឆិកា 1989** ជញ្ជាំងប៊ែរឡាំងដួលរលំ ហើយអាល្លឺម៉ង់បង្រួបបង្រួមជាតិឡើងវិញនៅថ្ងៃទី **3 តុលា 1990**។

## ២. ប្រទេសអ៊ីតាលី (ScienceKH Original)
អ៊ីតាលីផ្លាស់ប្តូរពីរបបរាជានិយមទៅជា **សាធារណរដ្ឋ (1946)** និងជាសមាជិកស្ថាបនិកនៃសហគមន៍សេដ្ឋកិច្ចអឺរ៉ុប (EEC 1957)។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១២ (MoEYS 2020) — ជំពូកទី ១ ៖ មេរៀនទី ៤–៥ (ទំព័រ 32–43)។`,
    body_en: `## 1. Federal Republic of Germany (1945–1991)
Divided after WWII into West (FRG) and East (GDR), West Germany achieved rapid economic recovery before reunification on October 3, 1990.

## 2. Italy (ScienceKH Original)
Became a democratic republic in 1946 and a founding member of the European Economic Community (1957).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 12 History (2020) — Chapter 1, Lessons 4–5 (pp. 32–43).`,
  },

  {
    id: "les-g12-hist-09",
    grade: 12,
    sort_order: 134,
    title_km: "សហភាពសូវៀត (1945-1991) និងប្លុកអឺរ៉ុបខាងកើត",
    title_en: "Soviet Union (1945–1991) & Eastern European Socialist Bloc",
    summary_km: "សហភាពសូវៀត កំណែទម្រង់ Perestroika-Glasnost របស់ Gorbachev និងវិវត្តន៍នៅអាល្លឺម៉ង់ខាងកើត ឆេកូស្លូវ៉ាគី ប៉ូឡូញ យូហ្គោស្លាវី",
    summary_en: "USSR Cold War era, Gorbachev's Perestroika/Glasnost, dissolution in 1991, and East Germany, Czechoslovakia, Poland, Yugoslavia",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-09" },
    body_km: `## ១. សហភាពសូវៀត (1945–1991)
- សហភាពសូវៀតដឹកនាំប្លុកសង្គមនិយម (កតិកាសញ្ញាវ៉ាសូវី 1955) និងប្រកួតប្រជែងអវកាស-នុយក្លេអ៊ែរជាមួយអាមេរិក។
- ឆ្នាំ 1985 លោក **Mikhail Gorbachev** ដាក់ចេញកំណែទម្រង់ **Perestroika** (សេដ្ឋកិច្ច) និង **Glasnost** (បើកចំហព័ត៌មាន)។
- ថ្ងៃទី **25 ធ្នូ 1991** សហភាពសូវៀតរំលាយជាផ្លូវការ បង្កើតជារដ្ឋឯករាជ្យចំនួន $15$។

## ២. អឺរ៉ុបខាងកើត (ScienceKH Original)
- **ប៉ូឡូញ (Solidarity)** និង **ឆេកូស្លូវ៉ាគី (Velvet Revolution 1989)** ផ្លាស់ប្តូរដោយសន្តិវិធី; **យូហ្គោស្លាវី** បែកបាក់ជារដ្ឋជាច្រើននៅទសវត្សរ៍ 1990។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១២ (MoEYS 2020) — ជំពូកទី ១ ៖ មេរៀនទី ៦–១០ (ទំព័រ 44–83)។`,
    body_en: `## 1. Soviet Union (1945–1991)
Led the Warsaw Pact; Gorbachev's *Perestroika* and *Glasnost* preceded the USSR's dissolution on December 25, 1991 into 15 republics.

## 2. Eastern Europe (ScienceKH Original)
Peaceful transitions in Poland and Czechoslovakia (1989) contrasted with the breakup of Yugoslavia.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 12 History (2020) — Chapter 1, Lessons 6–10 (pp. 44–83).`,
  },

  {
    id: "les-g12-hist-10",
    grade: 12,
    sort_order: 135,
    title_km: "បញ្ហាទូទៅក្នុងពិភពលោក និងដំណើរវិវត្តន៍សកលភាវូបនីយកម្ម",
    title_en: "Global Issues & Evolution of Globalization",
    summary_km: "បញ្ហាកំណើនប្រជាជន បរិស្ថាន សន្តិភាព-UN និងដំណើរវិវត្តន៍នៃសកលភាវូបនីយកម្មសេដ្ឋកិច្ច-បច្ចេកវិទ្យា",
    summary_en: "Global challenges (population, environment, UN peacekeeping) and economic/digital globalization",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-10" },
    body_km: `## ១. បញ្ហាទូទៅក្នុងពិភពលោក
- **សន្តិភាព និងសន្តិសុខ ៖** តួនាទីអង្គការសហប្រជាជាតិ (**UN**) ក្នុងការរក្សាសន្តិភាព និងដោះស្រាយជម្លោះ។
- **បញ្ហាបរិស្ថាន និងប្រជាសាស្ត្រ ៖** ការកើនកម្ដៅផែនដី ភាពក្រីក្រ និងវិសមភាពរវាងប្រទេសអភិវឌ្ឍន៍ និងកំពុងអភិវឌ្ឍន៍។

## ២. សកលភាវូបនីយកម្ម (Globalization) (ScienceKH Original)
- ការផ្សារភ្ជាប់ពាណិជ្ជកម្ម ហិរញ្ញវត្ថុ បច្ចេកវិទ្យាព័ត៌មាន និងវប្បធម៌ឆ្លងដែន (WTO, ASEAN)។
- **ឱកាស និងបញ្ហាប្រឈម ៖** បង្កើនទីផ្សារ និងចំណេះដឹង តែទាមទារឱ្យរក្សាអត្តសញ្ញាណជាតិ និងការប្រកួតប្រជែងជំនាញ។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១២ (MoEYS 2020) — ជំពូកទី ១ ៖ មេរៀនទី ១១–១២ (ទំព័រ 84–102)។`,
    body_en: `## 1. Global Issues
UN peacekeeping, poverty reduction, climate change, and North-South development gaps.

## 2. Globalization (ScienceKH Original)
Cross-border trade, digital connectivity, and regional integration (WTO, ASEAN) bring growth alongside cultural and economic competition.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 12 History (2020) — Chapter 1, Lessons 11–12 (pp. 84–102).`,
  },

  {
    id: "les-g12-hist-11",
    grade: 12,
    sort_order: 136,
    title_km: "ប្រទេសកម្ពុជាក្រោមអាណានិគមបារាំង (1863-1953)",
    title_en: "Cambodia Under the French Protectorate (1863–1953)",
    summary_km: "សន្ធិសញ្ញា ១១ សីហា ១៨៦៣ ការទាមទារទឹកដីខេត្តបាត់ដំបង-សៀមរាប ១៩០៧ និងព្រះរាជបូជនីយកិច្ចទាមទារឯករាជ្យ ៩ វិច្ឆិកា ១៩៥៣",
    summary_en: "1863 Protectorate Treaty, 1907 border retrocession, nationalist movements, and Royal Crusade for Independence (Nov 9, 1953)",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-11" },
    body_km: `## ១. ការដាក់អាណាព្យាបាលបារាំង (1863–1953)
- ថ្ងៃទី **11 សីហា 1863** ព្រះបាទនរោត្តមឡាយព្រះហស្តលេខាលើសន្ធិសញ្ញាអាណាព្យាបាលជាមួយបារាំង។
- ឆ្នាំ **1907** សៀមប្រគល់ខេត្តបាត់ដំបង សៀមរាប និងសិរីសោភ័ណ មកឱ្យកម្ពុជាវិញ។

## ២. ការតស៊ូ និងឯករាជ្យជាតិ ៩ វិច្ឆិកា ១៩៥៣ (ScienceKH Original)
- ក្រោមព្រះរាជបូជនីយកិច្ចរបស់ **ព្រះបាទសម្តេចព្រះនរោត្តម សីហនុ** បារាំងបានប្រគល់ឯករាជ្យពេញលេញដល់កម្ពុជានៅថ្ងៃទី **9 វិច្ឆិកា 1953**។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១២ (MoEYS 2020) — ជំពូកទី ២ ៖ មេរៀនទី ១ (ទំព័រ 104–119)។`,
    body_en: `## 1. French Protectorate (1863–1953)
Signed August 11, 1863; Battambang and Siem Reap were returned in 1907.

## 2. Independence (Nov 9, 1953) (ScienceKH Original)
King Norodom Sihanouk's Royal Crusade achieved full independence on November 9, 1953.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 12 History (2020) — Chapter 2, Lesson 1 (pp. 104–119).`,
  },

  {
    id: "les-g12-hist-12",
    grade: 12,
    sort_order: 137,
    title_km: "របបសង្គមរាស្ត្រនិយម (1955-1970) និងសាធារណរដ្ឋខ្មែរ (1970-1975)",
    title_en: "Sangkum Reastr Niyum (1955–1970) & Khmer Republic (1970–1975)",
    summary_km: "សមិទ្ធផលអប់រំ-សេដ្ឋកិច្ចសង្គមរាស្ត្រនិយម នយោបាយអព្យាក្រឹត រដ្ឋប្រហារ ១៨ មីនា ១៩៧០ និងសង្គ្រាមស៊ីវិល",
    summary_en: "Sangkum era education/infrastructure achievements, neutrality policy, March 18, 1970 coup, and Khmer Republic civil war",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-12" },
    body_km: `## ១. របបសង្គមរាស្ត្រនិយម (1955–1970)
- បង្កើតនៅឆ្នាំ 1955 ដោយសម្តេចព្រះនរោត្តម សីហនុ ប្រកាន់នយោបាយ **អព្យាក្រឹត**។
- សមិទ្ធផលធំៗ ៖ កំពង់ផែព្រះសីហនុ ផ្លូវជាតិលេខ ៤ សាកលវិទ្យាល័យ រោងចក្រឧស្សាហកម្ម និងសិល្បៈ-កីឡា (ស្តាតអូឡាំពិក)។

## ២. សាធារណរដ្ឋខ្មែរ (1970–1975) (ScienceKH Original)
- ថ្ងៃទី **18 មីនា 1970** រដ្ឋប្រហារដឹកនាំដោយលោក លន់ នល់ បង្កើតសាធារណរដ្ឋខ្មែរ បង្កឱ្យមានសង្គ្រាមស៊ីវិលរហូតដល់ថ្ងៃទី **17 មេសា 1975**។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១២ (MoEYS 2020) — ជំពូកទី ២ ៖ មេរៀនទី ២–៣ (ទំព័រ 120–141)។`,
    body_en: `## 1. Sangkum Reastr Niyum (1955–1970)
Neutrality policy alongside major expansion in schools, universities, Sihanoukville Port, and national infrastructure.

## 2. Khmer Republic (1970–1975) (ScienceKH Original)
Following the March 18, 1970 coup, civil war devastated Cambodia until April 17, 1975.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 12 History (2020) — Chapter 2, Lessons 2–3 (pp. 120–141).`,
  },

  {
    id: "les-g12-hist-13",
    grade: 12,
    sort_order: 138,
    title_km: "បម្រែបម្រួលសង្គមអាស៊ីអាគ្នេយ៍ក្រោយសង្គ្រាមលោកលើកទី ២",
    title_en: "Southeast Asian Social & Political Changes Post-WWII",
    summary_km: "ការងើបឡើងនៃចលនាឯករាជ្យជាតិនៅអាស៊ីអាគ្នេយ៍ ការបង្កើតសមាគម ASEAN (១៩៦៧) និងការអភិវឌ្ឍសេដ្ឋកិច្ច",
    summary_en: "Post-WWII decolonization in Southeast Asia, founding of ASEAN (1967), and regional modernization",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-13" },
    body_km: `## ១. ចលនាឯករាជ្យជាតិនៅអាស៊ីអាគ្នេយ៍
ក្រោយឆ្នាំ 1945 ប្រជាជាតិអាស៊ីអាគ្នេយ៍បានតស៊ូទាមទារឯករាជ្យពីអាណានិគមអឺរ៉ុប និងអាមេរិក (ឥណ្ឌូនេស៊ី 1945, ហ្វីលីពីន 1946, មីយ៉ាន់ម៉ា 1948, កម្ពុជា 1953, ម៉ាឡេស៊ី 1957)។

## ២. កិច្ចសហប្រតិបត្តិការតំបន់ (ASEAN) (ScienceKH Original)
ថ្ងៃទី **8 សីហា 1967** សមាគម **ASEAN** ត្រូវបានបង្កើតឡើងនៅទីក្រុងបាងកក ដើម្បីសន្តិភាព ស្ថិរភាព និងកំណើនសេដ្ឋកិច្ច (កម្ពុជាចូលជាសមាជិកទី ១០ នៅថ្ងៃទី **30 មេសា 1999**)។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១២ (MoEYS 2020) — ជំពូកទី ៣ ៖ មេរៀនទី ១ (ទំព័រ 174–179)។`,
    body_en: `## 1. Post-WWII Decolonization
Southeast Asian nations won independence between 1945 and 1957.

## 2. ASEAN Integration (ScienceKH Original)
Founded August 8, 1967 in Bangkok; Cambodia joined as the 10th member on April 30, 1999.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 12 History (2020) — Chapter 3, Lesson 1 (pp. 174–179).`,
  },

  {
    id: "les-g12-hist-14",
    grade: 12,
    sort_order: 139,
    title_km: "ប្រទេសវៀតណាម និងប្រទេសថៃក្នុងសម័យសង្គ្រាមត្រជាក់",
    title_en: "Vietnam & Thailand During the Cold War",
    summary_km: "កិច្ចព្រមព្រៀងហ្សឺណែវ ១៩៥៤ សង្គ្រាមវៀតណាម ការបង្រួបបង្រួម ១៩៧៥-១៩៧៦ និងការអភិវឌ្ឍសេដ្ឋកិច្ចប្រទេសថៃ",
    summary_en: "1954 Geneva Accords, Vietnam War and 1975–1976 reunification, Đổi Mới (1986), and Thailand's Cold War development",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-14" },
    body_km: `## ១. ប្រទេសវៀតណាម
- ក្រោយសមរភូមិឌៀនបៀនភូ និង **កិច្ចព្រមព្រៀងហ្សឺណែវ (1954)** វៀតណាមត្រូវបានបែងចែកនៅខ្សែស្របទី $17^\\circ$។
- សង្គ្រាមវៀតណាមបញ្ចប់នៅថ្ងៃទី **30 មេសា 1975** បង្រួបបង្រួមជាតិនៅឆ្នាំ 1976 និងអនុវត្តកំណែទម្រង់សេដ្ឋកិច្ច **Đổi Mới (1986)**។

## ២. ប្រទេសថៃ (ScienceKH Original)
ក្នុងសង្គ្រាមត្រជាក់ ថៃបានចងសម្ព័ន្ធភាពជាមួយអាមេរិក (SEATO) រក្សាស្ថិរភាពរាជាធិបតេយ្យ និងជំរុញឧស្សាហកម្ម-ទេសចរណ៍។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១២ (MoEYS 2020) — ជំពូកទី ៣ ៖ មេរៀនទី ២–៣ (ទំព័រ 180–191)។`,
    body_en: `## 1. Vietnam
Divided at the 17th parallel in 1954; reunified after April 30, 1975, followed by *Đổi Mới* economic reforms in 1986.

## 2. Thailand (ScienceKH Original)
Aligned with the US/SEATO during the Cold War while industrializing and expanding exports.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 12 History (2020) — Chapter 3, Lessons 2–3 (pp. 180–191).`,
  },

  {
    id: "les-g12-hist-15",
    grade: 12,
    sort_order: 140,
    title_km: "បណ្តាប្រទេសនៅតំបន់មជ្ឈិមបូព៌ា និងប្រទេសអ៊ីស្រាអែល",
    title_en: "Middle East Countries & State of Israel in the Cold War",
    summary_km: "ការបង្កើតរដ្ឋអ៊ីស្រាអែល ១៩៤៨ ជម្លោះអារ៉ាប់-អ៊ីស្រាអែល ធនធានប្រេងកាត OPEC និងកិច្ចខិតខំស្វែងរកសន្តិភាព",
    summary_en: "Creation of Israel (1948), Arab-Israeli conflicts, oil geopolitics & OPEC, and Middle East peace negotiations",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g12-hist-15" },
    body_km: `## ១. តំបន់មជ្ឈិមបូព៌ា និងប្រេងកាត
- មជ្ឈិមបូព៌ាជាចំណុចយុទ្ធសាស្ត្រសកលដោយសារទីតាំងភូមិសាស្ត្រ (ព្រែកជីកស៊ុយអេ) និងធនធាន **ប្រេងកាត** ដ៏សម្បូរបែប (**OPEC** បង្កើតឆ្នាំ 1960)។

## ២. ប្រទេសអ៊ីស្រាអែល និងជម្លោះតំបន់ (ScienceKH Original)
- ថ្ងៃទី **14 ឧសភា 1948** រដ្ឋអ៊ីស្រាអែលត្រូវបានប្រកាសបង្កើតឡើងតាមផែនការបែងចែករបស់ UN។
- បញ្ហាប៉ាឡេស្ទីន និងសង្គ្រាមអារ៉ាប់-អ៊ីស្រាអែល (1948, 1967, 1973) បន្តទាមទារដំណោះស្រាយសន្តិភាពប្រកបដោយយុត្តិធម៌ (កិច្ចព្រមព្រៀង Camp David 1978, Oslo 1993)។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១២ (MoEYS 2020) — ជំពូកទី ៣ ៖ មេរៀនទី ៤–៥ (ទំព័រ 192–204)។`,
    body_en: `## 1. Middle East Geopolitics
Strategic Suez Canal trade route and vast oil reserves (OPEC, 1960).

## 2. Israel & Regional Conflicts (ScienceKH Original)
Established May 14, 1948; Arab-Israeli wars (1948, 1967, 1973) and diplomatic efforts (Camp David 1978, Oslo 1993).

> **Reference (Layer 1 Curriculum):** MoEYS Grade 12 History (2020) — Chapter 3, Lessons 4–5 (pp. 192–204).`,
  },

  // ============================================================================
  // GRADE 11 HISTORY — MOEYS 3-CHAPTER CURRICULUM (100% ORIGINAL SCIENCEKH)
  // ============================================================================

  {
    id: "les-g11-hist-03",
    grade: 11,
    sort_order: 141,
    title_km: "សហរដ្ឋអាមេរិក អង់គ្លេស និងបារាំង (1860-1914)",
    title_en: "USA, British Empire & French Republic (1860–1914)",
    summary_km: "បដិវត្តន៍ឧស្សាហកម្មលើកទី ២ សហរដ្ឋអាមេរិកក្រោយសង្គ្រាមស៊ីវិល ចក្រភពអង់គ្លេស និងសាធារណរដ្ឋទី ៣ បារាំង",
    summary_en: "Second Industrial Revolution, US post-Civil War growth, Victorian Britain, and French Third Republic",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-03" },
    body_km: `## ១. សហរដ្ឋអាមេរិក (1860–1914)
- សង្គ្រាមស៊ីវិលអាមេរិក (1861–1865) បានបញ្ចប់ទាសភាព និងរក្សាឯកភាពជាតិ។
- ការរីកចម្រើនផ្លូវដែក ប្រេងកាត និងដែកថែប បានធ្វើឱ្យអាមេរិកក្លាយជាមហាអំណាចឧស្សាហកម្មនាំមុខគេមុនឆ្នាំ 1914។

## ២. ចក្រភពអង់គ្លេស និងសាធារណរដ្ឋបារាំង (ScienceKH Original)
- **អង់គ្លេស (1865–1914) ៖** ប្រកាន់របបរាជាធិបតេយ្យអាស្រ័យរដ្ឋធម្មនុញ្ញ និងពង្រីកអាណានិគមពាសពេញពិភពលោក។
- **បារាំង (សាធារណរដ្ឋទី ៣, 1871–1914) ៖** ធ្វើកំណែទម្រង់អប់រំឥតគិតថ្លៃ និងពង្រីកអាណានិគមនៅឥណ្ឌូចិន និងអាហ្វ្រិក។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ១ ៖ មេរៀនទី ១, ៣, ៥ (ទំព័រ 2–7, 16–21, 28–35)។`,
    body_en: `## 1. United States (1860–1914)
Ended slavery in 1865 and surged ahead in steel, rail, and industrial output.

## 2. Britain & France (ScienceKH Original)
Victorian Britain expanded global maritime trade while France's Third Republic consolidated secular education and colonial rule.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 1, Lessons 1, 3, 5 (pp. 2–7, 16–21, 28–35).`,
  },

  {
    id: "les-g11-hist-04",
    grade: 11,
    sort_order: 142,
    title_km: "ចិន ជប៉ុន អាល្លឺម៉ង់ និងរុស្ស៊ី (1840-1917)",
    title_en: "China, Japan (Meiji), German Empire & Russian Empire (1840–1917)",
    summary_km: "បដិវត្តន៍ស៊ីនហៃ ១៩១១ នៅចិន កំណែទម្រង់ម៉េជី ១៨៦៨ នៅជប៉ុន ការបង្រួបបង្រួមអាល្លឺម៉ង់ ១៨៧១ និងបដិវត្តន៍រុស្ស៊ី ១៩១៧",
    summary_en: "Xinhai Revolution (1911), Japan's Meiji Restoration (1868), German unification (1871), and Russian Revolution (1917)",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-04" },
    body_km: `## ១. ប្រទេសចិន និងជប៉ុន (1840–1914)
- **ចិន ៖** សង្គ្រាមអាភៀនធ្វើឱ្យរាជវង្សឈីងចុះខ្សោយ ឈានដល់ **បដិវត្តន៍ស៊ីនហៃ (1911)** ដឹកនាំដោយលោក **ស៊ុន យ៉ាតសេន** បង្កើតសាធារណរដ្ឋចិន។
- **ជប៉ុន ៖** **កំណែទម្រង់ម៉េជី (1868)** ធ្វើទំនើបកម្មឧស្សាហកម្ម និងយោធា ក្លាយជាមហាអំណាចអាស៊ី (ឈ្នះសង្គ្រាមជប៉ុន-រុស្ស៊ី 1904–1905)។

## ២. ចក្រភពអាល្លឺម៉ង់ និងរុស្ស៊ី (ScienceKH Original)
- **អាល្លឺម៉ង់ (1871–1914) ៖** អធិការបតី Bismarck បង្រួបបង្រួមអាល្លឺម៉ង់នៅឆ្នាំ **1871**។
- **រុស្ស៊ី (1855–1917) ៖** ភាពក្រីក្រ និងសង្គ្រាមនាំឱ្យមាន **បដិវត្តន៍ខែតុលា 1917** ដឹកនាំដោយ **លេនីន**។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ១ ៖ មេរៀនទី ២, ៤, ៦ (ទំព័រ 8–15, 22–27, 36–43)។`,
    body_en: `## 1. China & Japan (1840–1914)
China's 1911 Xinhai Revolution ended imperial rule; Japan's 1868 Meiji Restoration rapidly industrialized the nation.

## 2. Germany & Russia (ScienceKH Original)
Germany unified in 1871 under Bismarck, while Tsarist Russia collapsed in the 1917 Bolshevik Revolution.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 1, Lessons 2, 4, 6 (pp. 8–15, 22–27, 36–43).`,
  },

  {
    id: "les-g11-hist-05",
    grade: 11,
    sort_order: 143,
    title_km: "សង្គ្រាមលោកលើកទី ១ (1914-1918) និងអង្គការសង្គមប្រជាជាតិ",
    title_en: "World War I (1914–1918) & The League of Nations",
    summary_km: "មូលហេតុសង្គ្រាមលោកលើកទី ១ ប្លុកសម្ព័ន្ធមិត្ត-កណ្តាល សន្ធិសញ្ញា Versailles ១៩១៩ និងសង្គមប្រជាជាតិ",
    summary_en: "WWI alliances (Triple Entente vs Central Powers), Treaty of Versailles (1919), and founding of the League of Nations",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-05" },
    body_km: `## ១. មូលហេតុ និងដំណើរសង្គ្រាមលោកលើកទី ១ (1914–1918)
- **ការបែងចែកប្លុក ៖** ត្រីភាគីសម្ព័ន្ធ (អង់គ្លេស បារាំង រុស្ស៊ី) ទល់នឹង មហាអំណាចកណ្តាល (អាល្លឺម៉ង់ អូទ្រីស-ហុងគ្រី អូតូម៉ង់)។
- **ផ្ទុះសង្គ្រាម ៖** ការធ្វើឃាតព្រះអង្គម្ចាស់ Franz Ferdinand នៅ Sarajevo (២៨ មិថុនា ១៩១៤)។
- សង្គ្រាមបញ្ចប់នៅថ្ងៃទី **១១ វិច្ឆិកា ១៩១៨** ដោយជ័យជម្នះនៃប្លុកសម្ព័ន្ធមិត្ត។

## ២. សន្ធិសញ្ញា Versailles និងសង្គមប្រជាជាតិ (ScienceKH Original)
- **សន្ធិសញ្ញា Versailles (1919) ៖** ដាក់ទណ្ឌកម្មធ្ងន់ធ្ងរលើអាល្លឺម៉ង់ (កាត់ដី សងជំងឺចិត្ត បន្ថយកងទ័ព)។
- **សង្គមប្រជាជាតិ (League of Nations, 1920) ៖** បង្កើតនៅហ្សឺណែវដើម្បីការពារសន្តិភាពពិភពលោក ប៉ុន្តែខ្វះកម្លាំងអនុវត្ត។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ១ ៖ មេរៀនទី ៧–៩ (ទំព័រ 44–63)។`,
    body_en: `## 1. World War I (1914–1918)
Triggered in 1914 by rival European alliances; ended November 11, 1918 with Allied victory.

## 2. Versailles & League of Nations (ScienceKH Original)
The 1919 Treaty of Versailles penalized Germany, while the League of Nations (1920) struggled to enforce collective security.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 1, Lessons 7–9 (pp. 44–63).`,
  },

  {
    id: "les-g11-hist-06",
    grade: 11,
    sort_order: 144,
    title_km: "ពិភពលោករវាងសង្គ្រាមទាំងពីរ (1919-1939)",
    title_en: "The Interwar Period (1919–1939): Great Depression & Rise of Dictatorships",
    summary_km: "វិបត្តិសេដ្ឋកិច្ចឆ្នាំ ១៩២៩ (New Deal) សហភាពសូវៀត ការងើបឡើងនៃលទ្ធិហ្វាស៊ីសនៅអ៊ីតាលី-អាល្លឺម៉ង់ និងជប៉ុន",
    summary_en: "1929 Great Depression, Stalin's USSR, Fascist Italy & Nazi Germany, and Japanese militarism before WWII",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-06" },
    body_km: `## ១. វិបត្តិសេដ្ឋកិច្ចឆ្នាំ 1929 និងសហភាពសូវៀត
- **អាមេរិក ៖** វិបត្តិសេដ្ឋកិច្ចពិភពលោកឆ្នាំ 1929 (Great Depression) ត្រូវបានដោះស្រាយដោយកម្មវិធី **New Deal** របស់ប្រធានាធិបតី F.D. Roosevelt។
- **សហភាពសូវៀត ៖** ក្រោមការដឹកនាំរបស់ Stalin អនុវត្តផែនការ ៥ ឆ្នាំឧស្សាហកម្ម និងកសិកម្មសមូហភាព។

## ២. ការងើបឡើងនៃរបបផ្តាច់ការ (ScienceKH Original)
- **អ៊ីតាលី (Mussolini, 1922)** និង **អាល្លឺម៉ង់ (Hitler, 1933)** បង្កើតរបបហ្វាស៊ីស-ណាស៊ី; **ជប៉ុន** ឈ្លានពានម៉ាន់ជូរី (1931) និងចិន (1937)។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ១ ៖ មេរៀនទី ១០–១៥ (ទំព័រ 64–105)។`,
    body_en: `## 1. Great Depression & USSR (1919–1939)
The 1929 crash prompted Roosevelt's New Deal in the US, while Stalin industrialized the USSR via Five-Year Plans.

## 2. Rise of Totalitarianism (ScienceKH Original)
Fascism in Italy (Mussolini), Nazism in Germany (Hitler), and militarism in Japan destabilized global peace.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 1, Lessons 10–15 (pp. 64–105).`,
  },

  {
    id: "les-g11-hist-07",
    grade: 11,
    sort_order: 145,
    title_km: "សង្គ្រាមលោកលើកទី ២ (1939-1945) និងអង្គការសហប្រជាជាតិ (UN)",
    title_en: "World War II (1939–1945) & The United Nations (UN)",
    summary_km: "ប្លុកអ័ក្ស-សម្ព័ន្ធមិត្ត សមរភូមិសំខាន់ៗ ការទម្លាក់គ្រាប់បែកបរមាណូ ១៩៤៥ និងការបង្កើតអង្គការសហប្រជាជាតិ UN",
    summary_en: "Axis vs Allies, turning points (Stalingrad, D-Day, Hiroshima/Nagasaki), and founding of the UN (1945)",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-07" },
    body_km: `## ១. សង្គ្រាមលោកលើកទី ២ (1939–1945)
- **ផ្ទុះសង្គ្រាម ៖** ថ្ងៃទី **១ កញ្ញា ១៩៣៩** អាល្លឺម៉ង់ឈ្លានពានប៉ូឡូញ។
- **ប្លុកអ័ក្ស ៖** អាល្លឺម៉ង់ អ៊ីតាលី ជប៉ុន ទល់នឹង **ប្លុកសម្ព័ន្ធមិត្ត ៖** អង់គ្លេស សហភាពសូវៀត អាមេរិក ចិន បារាំង។
- អាល្លឺម៉ង់ចុះចាញ់នៅ **៨ ឧសភា ១៩៤៥**; ជប៉ុនចុះចាញ់នៅ **១៥ សីហា ១៩៤៥** (ក្រោយទម្លាក់គ្រាប់បែកបរមាណូនៅ Hiroshima និង Nagasaki)។

## ២. អង្គការសហប្រជាជាតិ (UN, 24 តុលា 1945) (ScienceKH Original)
បង្កើតឡើងនៅឆ្នាំ 1945 មានស្ថាប័នសំខាន់ៗដូចជា **មហាសន្និបាត** និង **ក្រុមប្រឹក្សាសន្តិសុខ** (សមាជិកអចិន្ត្រៃយ៍ ៥ ៖ អាមេរិក រុស្ស៊ី ចិន អង់គ្លេស បារាំង)។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ១ ៖ មេរៀនទី ១៦–១៧ (ទំព័រ 106–122)។`,
    body_en: `## 1. World War II (1939–1945)
Began September 1, 1939; Allied victory in Europe (May 1945) and the Pacific (August 1945).

## 2. United Nations (Oct 24, 1945) (ScienceKH Original)
Founded to maintain international peace, led by the General Assembly and the 5 permanent Security Council members.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 1, Lessons 16–17 (pp. 106–122).`,
  },

  {
    id: "les-g11-hist-08",
    grade: 11,
    sort_order: 146,
    title_km: "ប្រទេសកម្ពុជាសម័យចតុមុខ (សតវត្សទី ១៥)",
    title_en: "Cambodia in the Chaktomuk Era (15th Century)",
    summary_km: "ការលើករាជធានីពីអង្គរមកចតុមុខដោយព្រះបាទពញាយ៉ាត ការរៀបចំទីក្រុងភ្នំពេញ និងពាណិជ្ជកម្មទន្លេបួនមុខ",
    summary_en: "King Ponhea Yat's relocation of the capital from Angkor to Chaktomuk (Phnom Penh) and 15th-century trade",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-08" },
    body_km: `## ១. ការផ្លាស់ប្តូររាជធានីមកចតុមុខ
- ក្រោយឆ្នាំ **1431** ព្រះបាទ **ពញាយ៉ាត** បានលើករាជធានីពីអង្គរមកទួលបាសាន រួចមក **ចតុមុខ (ភ្នំពេញ)** នៅឆ្នាំ 1434 ដើម្បីគេចពីការឈ្លានពានរបស់សៀម និងងាយស្រួលធ្វើពាណិជ្ជកម្មតាមផ្លូវទឹក។

## ២. ការរៀបចំរាជធានី និងវិស័យសេដ្ឋកិច្ច (ScienceKH Original)
- កសាងទំនប់ ផ្លូវថ្នល់ វត្តអារាម និងជួសជុលភ្នំដូនពេញ (វត្តភ្នំ)។
- ចតុមុខជាចំណុចប្រសព្វនៃទន្លេបួនមុខ អំណោយផលដល់កសិកម្ម និងពាណិជ្ជកម្មជាមួយបរទេស។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ២ ៖ មេរៀនទី ១ (ទំព័រ 124–131)។`,
    body_en: `## 1. Shift from Angkor to Chaktomuk
After 1431, King Ponhea Yat moved the royal capital to Chaktomuk (Phnom Penh) for strategic defense and riverine trade.

## 2. Urban & Economic Growth (ScienceKH Original)
Built dikes, temples (Wat Phnom), and maritime trade links at the four-river confluence.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 2, Lesson 1 (pp. 124–131).`,
  },

  {
    id: "les-g11-hist-09",
    grade: 11,
    sort_order: 147,
    title_km: "ប្រទេសកម្ពុជាសម័យលង្វែក (សតវត្សទី ១៦)",
    title_en: "Cambodia in the Longvek Era (16th Century)",
    summary_km: "ព្រះបាទអង្គចន្ទទី ១ ការកសាងបន្ទាយលង្វែក ភាពរុងរឿងពាណិជ្ជកម្មអន្តរជាតិ និងការបាត់បង់បន្ទាយលង្វែក ១៥៩៤",
    summary_en: "King Ang Chan I, the Longvek fortress, flourishing international trade, and the 1594 fall of Longvek",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-09" },
    body_km: `## ១. ភាពរុងរឿងនៃបន្ទាយលង្វែក
- ព្រះបាទ **អង្គចន្ទទី ១** (1516–1566) បានកសាងរាជធានី **លង្វែក** (ខេត្តកំពង់ឆ្នាំង) ហ៊ុមព័ទ្ធដោយគូទឹក និងរបងឫស្សីក្រាស់។
- លង្វែកជាមជ្ឈមណ្ឌលពាណិជ្ជកម្មអន្តរជាតិ (ព័រទុយហ្គាល់ អេស្ប៉ាញ ចិន ជប៉ុន) និងព្រះពុទ្ធសាសនា។

## ២. ការបែកបាក់បន្ទាយលង្វែក (1594) (ScienceKH Original)
ដោយសារជម្លោះផ្ទៃក្នុង និងការវាយលុករបស់សៀម បន្ទាយលង្វែកត្រូវបានបំផ្លាញនៅឆ្នាំ **1594** ដែលជាការខាតបង់ដ៏ធំនូវក្បួនខ្នាត អ្នកប្រាជ្ញ និងព្រះគោ-ព្រះកែវ។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ២ ៖ មេរៀនទី ២ (ទំព័រ 132–141)។`,
    body_en: `## 1. Golden Age of Longvek
Under King Ang Chan I, Longvek became a thriving diplomatic and maritime trade hub protected by bamboo-walled fortifications.

## 2. Fall of Longvek (1594) (ScienceKH Original)
Internal succession crises and Siamese invasion led to Longvek's fall in 1594, causing severe cultural and archival losses.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 2, Lesson 2 (pp. 132–141).`,
  },

  {
    id: "les-g11-hist-10",
    grade: 11,
    sort_order: 148,
    title_km: "ប្រទេសកម្ពុជាសម័យឧដុង្គ (1620-1863)",
    title_en: "Cambodia in the Oudong Era (1620–1863)",
    summary_km: "រាជធានីឧដុង្គមានជ័យ ព្រះបាទជ័យជេដ្ឋាទី ២ ការតស៊ូការពារទឹកដីពីសៀម-យួន និងការឈានទៅរកអាណាព្យាបាលបារាំង ១៨៦៣",
    summary_en: "Oudong capital, King Chey Chettha II, geopolitical pressure from Siam and Vietnam, and King Ang Duong's reforms",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-10" },
    body_km: `## ១. រាជធានីឧដុង្គ (1620–1863)
- ព្រះបាទ **ជ័យជេដ្ឋាទី ២** បានលើករាជធានីមកតាំងនៅ **ឧដុង្គមានជ័យ** នៅឆ្នាំ **1620**។
- ក្នុងសម័យនេះ កម្ពុជាត្រូវប្រឈមនឹងសម្ពាធ និងការជ្រៀតជ្រែកពីប្រទេសជិតខាងទាំងពីរ (សៀម និងយួន)។

## ២. កំណែទម្រង់ព្រះបាទអង្គឌួង (1848–1860) (ScienceKH Original)
ព្រះបាទ **អង្គឌួង** បានស្តារសេដ្ឋកិច្ច ប្រព័ន្ធផ្លូវថ្នល់ វប្បធម៌-អក្សរសាស្ត្រ និងទាក់ទងបារាំងដើម្បីជួយការពារអធិបតេយ្យភាពកម្ពុជា មុនសន្ធិសញ្ញាឆ្នាំ 1863។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ២ ៖ មេរៀនទី ៣ (ទំព័រ 142–151)។`,
    body_en: `## 1. The Oudong Capital (1620–1863)
Founded by King Chey Chettha II in 1620, Oudong weathered intense geopolitical rivalry between Siam and Vietnam.

## 2. King Ang Duong's Reforms (ScienceKH Original)
King Ang Duong revitalized coinage, roads, and Khmer literature while initiating diplomatic outreach to France.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 2, Lesson 3 (pp. 142–151).`,
  },

  {
    id: "les-g11-hist-11",
    grade: 11,
    sort_order: 149,
    title_km: "អរិយធម៌ខ្មែរក្រោយសម័យអង្គរ",
    title_en: "Post-Angkor Khmer Civilization (Religion, Law, Literature & Arts)",
    summary_km: "ការរីកចម្រើនព្រះពុទ្ធសាសនាថេរវាទ អក្សរសិល្ប៍-ច្បាប់ក្រម ស្ថាបត្យកម្មវត្តអារាម និងទំនៀមទម្លាប់ខ្មែរ",
    summary_en: "Theravada Buddhism dominance, Khmer literature (Reamker, Chbab), pagoda architecture, and traditional social institutions",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-11" },
    body_km: `## ១. ជំនឿ សាសនា និងអក្សរសាស្ត្រ
- **ព្រះពុទ្ធសាសនាថេរវាទ** បានក្លាយជាសាសនារដ្ឋ និងជាមជ្ឈមណ្ឌលអប់រំនៅតាម **វត្តអារាម**។
- អក្សរសិល្ប៍រីកចម្រើនខ្លាំង ៖ រឿងរាមកេរ្តិ៍ ល្បើកអង្គរវត្ត និង **ច្បាប់ក្រម-ច្បាប់ស្រី-ច្បាប់ប្រុស** (អប់រំសីលធម៌)។

## ២. សិល្បៈ និងស្ថាបត្យកម្ម (ScienceKH Original)
- ផ្លាស់ប្តូរពីការសង់ប្រាសាទថ្មបាយក្រៀម-ថ្មភក់ មកជា **ព្រះវិហារឈើ-ឥដ្ឋ** ប្រក់ក្បឿង និងរូបចម្លាក់ព្រះពុទ្ធ។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ២ ៖ មេរៀនទី ៤ (ទំព័រ 152–160)។`,
    body_en: `## 1. Religion & Literature
Theravada Buddhism shaped pagoda-based education alongside classic literature (*Reamker*, moral *Chbab* codes).

## 2. Art & Architecture (ScienceKH Original)
Architecture transitioned from massive stone state temples to brick-and-timber Buddhist *vihear* pagodas.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 2, Lesson 4 (pp. 152–160).`,
  },

  {
    id: "les-g11-hist-12",
    grade: 11,
    sort_order: 150,
    title_km: "ប្រទេសឥណ្ឌូណេស៊ី ម៉ាឡេស៊ី និងសិង្ហបុរី",
    title_en: "Regional History: Indonesia, Malaysia & Singapore",
    summary_km: "ឯករាជ្យឥណ្ឌូណេស៊ី ១៩៤៥ (Sukarno) ការបង្កើតសហព័ន្ធម៉ាឡេស៊ី ១៩៦៣ និងការអភិវឌ្ឍសិង្ហបុរី (Lee Kuan Yew)",
    summary_en: "Indonesian independence (1945), formation of Malaysia (1963), and Singapore's rapid rise under Lee Kuan Yew",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-12" },
    body_km: `## ១. ប្រទេសឥណ្ឌូណេស៊ី និងម៉ាឡេស៊ី
- **ឥណ្ឌូណេស៊ី ៖** ប្រកាសឯករាជ្យពីហូឡង់នៅ **១៧ សីហា ១៩៤៥** ដឹកនាំដោយលោក **Sukarno** (គោលការណ៍ Pancasila)។
- **ម៉ាឡេស៊ី ៖** ម៉ាឡាយ៉ាឯករាជ្យពីអង់គ្លេសនៅ **៣១ សីហា ១៩៥៧** និងបង្កើតសហព័ន្ធម៉ាឡេស៊ីនៅឆ្នាំ **1963**។

## ២. ប្រទេសសិង្ហបុរី (ScienceKH Original)
សិង្ហបុរីផ្តាច់ខ្លួនជាសាធារណរដ្ឋឯករាជ្យនៅ **៩ សីហា ១៩៦៥** ក្រោមការដឹកនាំរបស់លោក **Lee Kuan Yew** អភិវឌ្ឍខ្លួនជាមជ្ឈមណ្ឌលហិរញ្ញវត្ថុ និងកំពង់ផែសកល។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ៣ ៖ មេរៀនទី ១–៣ (ទំព័រ 162–179)។`,
    body_en: `## 1. Indonesia & Malaysia
Indonesia declared independence in 1945 (Sukarno); Malaysia formed in 1963 after Malaya's 1957 independence.

## 2. Singapore (ScienceKH Original)
Became an independent republic in 1965 under Lee Kuan Yew, transforming into a global trade and finance hub.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 3, Lessons 1–3 (pp. 162–179).`,
  },

  {
    id: "les-g11-hist-13",
    grade: 11,
    sort_order: 151,
    title_km: "ប្រទេសហ្វីលីពីន និងប្រទេសកូរ៉េ",
    title_en: "Regional History: The Philippines & Korea",
    summary_km: "ឯករាជ្យហ្វីលីពីន ១៩៤៦ (People Power 1986) ការបែងចែកកូរ៉េខាងជើង-ត្បូង (1950–1953) និងអច្ឆរិយភាពសេដ្ឋកិច្ចកូរ៉េខាងត្បូង",
    summary_en: "Philippine independence (1946) & 1986 People Power, Korean War (1950–1953), and South Korea's economic miracle",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-13" },
    body_km: `## ១. ប្រទេសហ្វីលីពីន
- ទទួលឯករាជ្យពីសហរដ្ឋអាមេរិកនៅ **៤ កក្កដា ១៩៤៦**។
- ឆ្នាំ **1986** ចលនា **People Power** ដោយសន្តិវិធីបានស្តារលទ្ធិប្រជាធិបតេយ្យ (លោកស្រី Corazon Aquino)។

## ២. ប្រទេសកូរ៉េ (ScienceKH Original)
- ក្រោយឆ្នាំ 1945 កូរ៉េត្រូវបានបែងចែកនៅ **ខ្សែស្របទី $38^\\circ$** ហើយផ្ទុះ **សង្គ្រាមកូរ៉េ (1950–1953)**។
- **កូរ៉េខាងត្បូង** អភិវឌ្ឍយ៉ាងឆាប់រហ័សក្លាយជាមហាអំណាចឧស្សាហកម្ម និងបច្ចេកវិទ្យា (Miracle on the Han River)។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ៣ ៖ មេរៀនទី ៤–៥ (ទំព័រ 180–191)។`,
    body_en: `## 1. The Philippines
Gained independence from the US in 1946; restored democracy via the 1986 People Power movement.

## 2. Korea (ScienceKH Original)
Divided at the 38th parallel after WWII and the 1950–1953 Korean War; South Korea achieved rapid tech-led industrialization.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 3, Lessons 4–5 (pp. 180–191).`,
  },

  {
    id: "les-g11-hist-14",
    grade: 11,
    sort_order: 152,
    title_km: "ប្រទេសនូវែលសេឡង់ និងប្រទេសអូស្ត្រាលី",
    title_en: "Asia-Pacific History: New Zealand & Australia",
    summary_km: "ប្រវត្តិសាស្ត្រជនជាតិដើម Maori និងអាណានិគមអង់គ្លេសនៅនូវែលសេឡង់ ការបង្កើតសហព័ន្ធអូស្ត្រាលី ១៩០១ និងទំនាក់ទំនងអាស៊ីប៉ាស៊ីហ្វិក",
    summary_en: "Maori & Treaty of Waitangi in New Zealand, 1901 Commonwealth of Australia, and modern Asia-Pacific integration",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.history,
    quiz: { id: "quiz-g11-hist-14" },
    body_km: `## ១. ប្រទេសនូវែលសេឡង់
- ជនជាតិដើម **Maori** និងជនជាតិអង់គ្លេសបានចុះ **សន្ធិសញ្ញា Waitangi (1840)**។
- នូវែលសេឡង់ជាប្រទេសដំបូងគេក្នុងពិភពលោកដែលផ្តល់ **សិទ្ធិបោះឆ្នោតដល់ស្ត្រី (1893)**។

## ២. ប្រទេសអូស្ត្រាលី (ScienceKH Original)
- រដ្ឋអាណានិគមអង់គ្លេសទាំង ៦ បានរួមគ្នាបង្កើត **សហព័ន្ធអូស្ត្រាលី** នៅថ្ងៃទី **១ មករា ១៩០១**។
- បច្ចុប្បន្ន អូស្ត្រាលី និងនូវែលសេឡង់ មានទំនាក់ទំនងសេដ្ឋកិច្ច-អប់រំយ៉ាងជិតស្និទ្ធជាមួយតំបន់អាស៊ីអាគ្នេយ៍ និងកម្ពុជា។

> **ប្រភពយោង (Layer 1 Curriculum):** ប្រវត្តិវិទ្យា ថ្នាក់ទី ១១ (MoEYS 2020) — ជំពូកទី ៣ ៖ មេរៀនទី ៦–៧ (ទំព័រ 192–204)។`,
    body_en: `## 1. New Zealand
The 1840 Treaty of Waitangi shaped bicultural governance; New Zealand pioneered universal women's suffrage in 1893.

## 2. Australia (ScienceKH Original)
Federated on January 1, 1901, Australia is now a key economic and educational partner in the Asia-Pacific region.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 11 History (2020) — Chapter 3, Lessons 6–7 (pp. 192–204).`,
  },
];
