import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G11_KHMER_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g11-khmer-01": chk(
    "g11kh01-chk",
    "តើរឿង 'ស៊ីមអ្នកបរឡាន' ជានិពន្ធកម្មរបស់កវីរូបណា ហើយឆ្លុះបញ្ចាំងពីតថភាពវណ្ណៈណា?",
    "Who authored 'Sim the Driver' and which social class reality does it depict?",
    [
      ["លោក អ៊ីម ថុក (ឆ្លុះបញ្ចាំងពីវណ្ណៈពលករ និងកម្មករស៊ីឈ្នួល)", "Im Thok (reflecting urban laborers and working-class conditions)"],
      ["លោក នូ ហាច (វណ្ណៈអភិជន)", "Nou Hach (aristocratic elite)"],
      ["លោក គង់ ប៊ុនឈឿន", "Kong Bunchhoeun"],
      ["ព្រះបាទអង្គឌួង", "King Ang Duong"],
    ],
    "រឿង ស៊ីមអ្នកបរឡាន ត្រូវបាននិពន្ធដោយលោក អ៊ីម ថុក នៅឆ្នាំ ១៩៥៦ ឆ្លុះបញ្ចាំងពីការតស៊ូ និងសាមគ្គីភាពរបស់វណ្ណៈពលករ!",
    "Sim the Driver was authored in 1956 by Im Thok, illuminating the struggle and solidarity of working-class laborers."
  ),
  "les-g11-khmer-02": chk(
    "g11kh02-chk",
    "នៅក្នុងរឿង 'មាលាដួងចិត្ត' របស់លោក នូ ហាច តើជម្លោះផ្លូវចិត្តស្នូលរបស់តួអង្គធារិទ្ធគឺជាអ្វី?",
    "In Nou Hach's 'Mealea Doung Chett', what core psychological dilemma confronts Thearith?",
    [
      ["ជម្លោះរវាងសេចក្តីស្នេហាផ្ទាល់ខ្លួនចំពោះនាងធីតា និងកាតព្វកិច្ចបម្រើជាតិមាតុភូមិ", "Conflict between personal romantic love for Thida and patriotic duty to his country"],
      ["ជម្លោះដណ្តើមដីធ្លីជាមួយបងប្អូន", "Inheritance land dispute with relatives"],
      ["ការស្ទាក់ស្ទើរក្នុងការរៀបការ", "Reluctance to enter matrimony"],
      ["ការចង់បោះបង់ការសិក្សា", "Desire to abandon academic pursuits"],
    ],
    "ធារិទ្ធត្រូវជ្រើសរើសរវាងក្តីសុខស្នេហាផ្ទាល់ខ្លួន និងការលះបង់ដើម្បីជាតិមាតុភូមិក្នុងគ្រាមានសង្គ្រាមលោកលើកទី ២!",
    "Thearith must navigate the profound tension between personal romantic devotion and selfless patriotic service during WWII."
  ),
};

const RAW_G11_KHMER_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g11-khmer-01": [
    ex(
      "g11kh-ex-01",
      "ការវិភាគតួអង្គ និងចរន្តរៀលីសក្នុងរឿង ស៊ីមអ្នកបរឡាន",
      "Character Analysis and Realist Philosophy in Sim the Driver",
      "ចូរវិភាគសកម្មភាពរបស់ស៊ីមនៅពេលមិត្តរួមការងារជួបគ្រោះថ្នាក់។ តើសកម្មភាពនេះបង្ហាញពីគុណតម្លៃសង្គមអ្វីខ្លះតាមទស្សនៈអក្សរសិល្ប៍ទំនើប?",
      "Analyze Sim's proactive conduct when his fellow taxi driver encounters a road crisis. Which core societal values are demonstrated?",
      "ស្មារតីសាមគ្គីភាពវណ្ណៈកម្មករ ការលះបង់ផលប្រយោជន៍ផ្ទាល់ខ្លួន និងមនសិការជួយសង្គ្រោះមនុស្ស",
      [
        ["ស្មារតីសាមគ្គីភាពវណ្ណៈកម្មករ ការលះបង់ផលប្រយោជន៍ផ្ទាល់ខ្លួន និងមនសិការជួយសង្គ្រោះមនុស្ស", "Working-class solidarity, self-sacrifice, and mutual humanitarian rescue consciousness"],
        ["ការព្រងើយកន្តើយដើម្បីកុំឱ្យខាតបង់ប្រាក់ចំណូលផ្ទាល់ខ្លួន", "Indifference to safeguard personal daily driving income"],
        ["ការទាមទារកម្រៃជើងសារពីការជួយសង្គ្រោះ", "Demanding financial brokerage fees for rendering assistance"],
        ["ការរត់គេចខ្លួនដើម្បីជៀសវាងការសួរនាំពីប៉ូលិស", "Fleeing the scene to evade municipal police interrogation"],
      ],
      "ជំហានទី ១ ៖ ស៊ីមបានបញ្ឈប់ការរត់ឡានរបស់ខ្លួនជាបន្ទាន់ដើម្បីជួយមិត្តភក្តិ។\nជំហានទី ២ ៖ ស៊ីមបានចូលរួមរៃអង្គាសប្រាក់ និងលើកទឹកចិត្តមិត្តរួមការងារ។\nជំហានទី ៣ ៖ សកម្មភាពនេះបញ្ជាក់ពីស្មារតីសាមគ្គីភាព និងភាតរភាពដ៏ជ្រាលជ្រៅរបស់វណ្ណៈអធនក្នុងចរន្តអក្សរសិល្ប៍រៀលីស!",
      "Step 1: Sim immediately halted his commercial transit operations to aid his stricken colleague.\nStep 2: Sim rallied driver colleagues to pool funds and provide mutual relief.\nStep 3: This highlights profound proletarian solidarity within Cambodian literary realism.",
      "តម្លៃស្នូល ៖ សាមគ្គីភាពវណ្ណៈកម្មករ និងមនសិការជួយយកអាសាគ្នា!"
    ),
  ],
  "les-g11-khmer-02": [
    ex(
      "g11kh-ex-02",
      "ការវិភាគមនសិការស្នេហាជាតិ និងសោភ័ណភាពក្នុងរឿង មាលាដួងចិត្ត",
      "Patriotic Consciousness & Aesthetic Analysis in Mealea Doung Chett",
      "ពិនិត្យការសម្រេចចិត្តរបស់ធារិទ្ធក្នុងការចាកចេញពីទីក្រុងប៉ារីសវិលត្រឡប់មកកម្ពុជាវិញ។ តើកត្តាជំរុញទឹកចិត្តចម្បងរបស់លោកគឺអ្វី?",
      "Examine Thearith's definitive decision to leave peacetime Paris and repatriate to Cambodia. What was his overarching motivational driver?",
      "មនសិការស្នេហាជាតិ ការចង់យកចំណេះវិជ្ជាមកបម្រើមាតុភូមិ និងការបំពេញកាតព្វកិច្ចចំពោះប្រជាជាតិក្នុងគ្រាអាសន្ន",
      [
        ["មនសិការស្នេហាជាតិ ការចង់យកចំណេះវិជ្ជាមកបម្រើមាតុភូមិ និងការបំពេញកាតព្វកិច្ចចំពោះប្រជាជាតិក្នុងគ្រាអាសន្ន", "Profound patriotism, dedication to apply intellectual skills to national development, and wartime civic duty"],
        ["ការអស់ប្រាក់ផ្គត់ផ្គង់ការសិក្សានៅប្រទេសបារាំង", "Exhaustion of private living stipends in France"],
        ["ការចង់វិលមកទិញដីធ្លីធ្វើជំនួញ", "Desire to speculate in domestic real estate acquisitions"],
        ["ការភ័យខ្លាចការរស់នៅប្រទេសត្រជាក់", "Inability to endure cold winter climates in Europe"],
      ],
      "ជំហានទី ១ ៖ ធារិទ្ធមានឱកាសរស់នៅយ៉ាងសុខស្រួលនៅអឺរ៉ុប។\nជំហានទី ២ ៖ ប៉ុន្តែលោកជ្រើសរើសវិលត្រឡប់មកមាតុភូមិវិញ ដោយសារមនសិការដឹងគុណទឹកដីកំណើត។\nជំហានទី ៣ ៖ នេះជាគំរូនៃបញ្ញវន្តស្នេហាជាតិដែលលោក នូ ហាច ចង់បង្ហាញដល់កុលបុត្រកុលធីតាខ្មែរគ្រប់ជំនាន់!",
      "Step 1: Thearith enjoyed comfortable prospects in European society.\nStep 2: Yet he chose repatriation out of gratitude and duty to his ancestral homeland.\nStep 3: This epitomizes the enlightened patriot ideal championed by Nou Hach.",
      "កត្តាស្នូល ៖ មនសិការស្នេហាជាតិ និងទំនួលខុសត្រូវរបស់បញ្ញវន្តចំពោះមាតុភូមិ!"
    ),
  ],
};

export const GRADE_11_KHMER_PRACTICE_EXERCISES: Record<string, PracticeExercise[]> = RAW_G11_KHMER_EXERCISES;

export function getG11KhmerInlinePractice(lessonId: string): PracticeExercise[] | null {
  return GRADE_11_KHMER_PRACTICE_EXERCISES[lessonId] || null;
}
