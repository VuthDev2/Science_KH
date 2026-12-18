import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G10_ICT_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g10-ict-01": chk(
    "g10i01-chk",
    "ក្នុងគំរូ IPO (Input–Process–Output) សម្រាប់គណនាប្រាក់បន្ថែម តើការទទួលតម្លៃ 'TotalHours' ពីអ្នកប្រើប្រាស់ស្ថិតក្នុងដំណាក់កាលណា?",
    "In an IPO payroll model, which stage receives 'TotalHours' from the user keyboard?",
    [
      ["Input (ការបញ្ចូលទិន្នន័យ)", "Input stage"],
      ["Process (ការគណនា)", "Process stage"],
      ["Output (ការបង្ហាញលទ្ធផល)", "Output stage"],
      ["Debugger (កម្មវិធីស្វែងរកកំហុស)", "Debugger"],
    ],
    "ការអានទិន្នន័យពី Keyboard/Sensor (Read/Get) គឺជាដំណាក់កាល Input ជានិច្ច!",
    "Reading values from a user or sensor belongs strictly to the Input stage."
  ),
  "les-g10-ict-02": chk(
    "g10i02-chk",
    "ក្នុង Flowchart តើប្រអប់រូបរាងណាប្រើសម្រាប់សរសេររូបមន្តគណនា 'NetPay = Gross - Tax'?",
    "Which ISO flowchart symbol must hold the assignment calculation 'NetPay = Gross - Tax'?",
    [
      ["Rectangle (Process — ចតុកោណកែង)", "Rectangle (Process)"],
      ["Parallelogram (Input/Output)", "Parallelogram (Input/Output)"],
      ["Diamond (Decision)", "Diamond (Decision)"],
      ["Oval (Terminator)", "Oval (Terminator)"],
    ],
    "គ្រប់ការគណនា និងផ្លាស់ប្តូរតម្លៃអថេរត្រូវដាក់ក្នុង Rectangle (Process Box)!",
    "Arithmetic formulas and variable assignments always go inside a Process Rectangle."
  ),
  "les-g10-ict-03": chk(
    "g10i03-chk",
    "មុនចូលរង្វិលជុំគណនាផលបូក (sum ← sum + x), តើត្រូវកំណត់តម្លៃដំបូងឱ្យអថេរ sum ស្មើប៉ុន្មាន?",
    "Before looping 'sum <- sum + x' to accumulate totals, what initial value must 'sum' receive?",
    [
      ["sum ← 0 (ធាតុណឺតនៃផលបូក)", "sum <- 0 (additive identity)"],
      ["sum ← 1", "sum <- 1"],
      ["sum ← -1", "sum <- -1"],
      ["sum ← x", "sum <- x"],
    ],
    "ផលបូកចាប់ផ្តើមពី 0 (sum ← 0); ផលគុណចាប់ផ្តើមពី 1 (prod ← 1)!",
    "Initialize sum accumulators to 0 (and product accumulators to 1)."
  ),
  "les-g10-ict-u1-exam": chk(
    "g10iu1-chk",
    "តាមដាន Trace Table៖ x ← 5; y ← 1; WHILE x > 2 DO y ← y * 2; x ← x - 1។ តើតម្លៃចុងក្រោយរបស់ y ស្មើប៉ុន្មាន?",
    "Trace dry run: x <- 5, y <- 1. WHILE x > 2 DO y <- y * 2; x <- x - 1. What is final y?",
    [
      ["8 (រត់ 3 ជុំ៖ x = 5→4→3→2; y = 2→4→8)", "8 (runs 3 times: y becomes 2 -> 4 -> 8)"],
      ["4 (រត់ 2 ជុំ)", "4 (runs 2 times)"],
      ["16 (រត់ 4 ជុំ)", "16 (runs 4 times)"],
      ["1 (មិនរត់សោះ)", "1 (0 times)"],
    ],
    "x=5 (y=2, x=4) → x=4 (y=4, x=3) → x=3 (y=8, x=2) → 2 > 2 ខុស → ឈប់! ដូច្នេះ y = 8!",
    "Executes for x = 5, 4, 3 (three doublings: 1 -> 2 -> 4 -> 8) before exiting at x = 2."
  ),
  "les-g10-ict-04": chk(
    "g10i04-chk",
    "ក្នុង Python តើ *print(19 % 5, 19 // 5)* បោះពុម្ពលេខណាខ្លះ?",
    "In Python, what exact output does 'print(19 % 5, 19 // 5)' produce?",
    [
      ["4 3 (19 = 5 × 3 + 4)", "4 3 (19 = 5 * 3 + remainder 4)"],
      ["3 4", "3 4"],
      ["3.8 4", "3.8 4"],
      ["4 3.8", "4 3.8"],
    ],
    "19 % 5 (Modulo) ផ្ដល់សំណល់ 4; 19 // 5 (Floor division) ផ្ដល់ផលគត់ 3!",
    "Modulo (%) yields remainder 4; floor division (//) yields integer quotient 3."
  ),
  "les-g10-ict-05": chk(
    "g10i05-chk",
    "តាង score = 75។ *if score >= 80: grade = 'A' elif score >= 70: grade = 'B' else: grade = 'C'*។ តើ grade ស្មើអ្វី?",
    "With score = 75, evaluate 'if score >= 80: A elif score >= 70: B else: C':",
    [
      ["'B'", "'B'"],
      ["'A'", "'A'"],
      ["'C'", "'C'"],
      ["IndentationError", "IndentationError"],
    ],
    "75 >= 80 ខុស → ចូល elif ទី ១: 75 >= 70 ពិត → កំណត់ grade = 'B'!",
    "75 fails >= 80, matches >= 70, and assigns 'B'."
  ),
  "les-g10-ict-06": chk(
    "g10i06-chk",
    "តើ *sum(range(1, 5))* ក្នុង Python ផ្ដល់ផលបូកស្មើប៉ុន្មាន?",
    "What exact integer does 'sum(range(1, 5))' return in Python?",
    [
      ["10 (1 + 2 + 3 + 4 = 10; មិនរាប់ 5 ទេ)", "10 (1 + 2 + 3 + 4, excludes 5)"],
      ["15 (1 + 2 + 3 + 4 + 5)", "15 (includes 5)"],
      ["5", "5"],
      ["9 (1 + 3 + 5)", "9"],
    ],
    "range(1, 5) បង្កើត 1, 2, 3, 4 តែប៉ុណ្ណោះ (ឈប់មុន 5)! ដូច្នេះ 1 + 2 + 3 + 4 = 10!",
    "range(1, 5) produces 1, 2, 3, 4 (stop 5 is exclusive), summing to 10."
  ),
  "les-g10-ict-u2-exam": chk(
    "g10iu2-chk",
    "ហេតុអ្វី *if x == 10* (ភ្លេចសញ្ញាចុចពីរ :) នៅចុងបន្ទាត់បង្ក Error ក្នុង Python?",
    "What exact Python error occurs if you omit the trailing colon ':' after 'if x == 10'?",
    [
      ["SyntaxError", "SyntaxError"],
      ["TypeError", "TypeError"],
      ["ZeroDivisionError", "ZeroDivisionError"],
      ["KeyError", "KeyError"],
    ],
    "គ្រប់ប្លុក if, elif, else, for, while, def ត្រូវតែបិទបន្ទាត់ក្បាលដោយ ':' — បើខ្វះ ចេញ SyntaxError!",
    "Omitting the required ':' header terminator raises a SyntaxError."
  ),
  "les-g10-ict-07": chk(
    "g10i07-chk",
    "ក្នុង SQL, ដើម្បីទាញទិន្នន័យគ្រប់ជួរឈរពីតារាង Teachers ប៉ុន្តែយកតែគ្រូបង្រៀន Physics, តើត្រូវសរសេរដូចម្តេច?",
    "In SQL, how do you retrieve all columns from 'Teachers' strictly for subject 'Physics'?",
    [
      ["SELECT * FROM Teachers WHERE subject = 'Physics';", "SELECT * FROM Teachers WHERE subject = 'Physics';"],
      ["SELECT Teachers WHERE Physics;", "SELECT Teachers WHERE Physics;"],
      ["FROM Teachers SELECT * IF subject = 'Physics';", "FROM Teachers SELECT * IF subject = 'Physics';"],
      ["GET ALL Teachers WHERE Physics;", "GET ALL Teachers WHERE Physics;"],
    ],
    "សញ្ញា * (Asterisk) តំណាងឱ្យគ្រប់ជួរឈរទាំងអស់ ក្នុងទម្រង់ SELECT * FROM table WHERE condition;",
    "Asterisk (*) selects all columns in standard SELECT * FROM ... WHERE syntax."
  ),
  "les-g10-ict-08": chk(
    "g10i08-chk",
    "ប្រសិនបើល្បឿនអ៊ីនធឺណិតគឺ **16 Mbps**, តើអាចទាញទិន្នន័យបានប៉ុន្មាន **Megabytes (MB)** ក្នុង ១ វិនាទី?",
    "At a network speed of 16 Mbps (Megabits per second), how many Megabytes (MB) transfer in 1 second?",
    [
      ["2 MB/s (16 ÷ 8 = 2)", "2 MB/s (16 / 8 = 2)"],
      ["16 MB/s", "16 MB/s"],
      ["128 MB/s", "128 MB/s"],
      ["0.5 MB/s", "0.5 MB/s"],
    ],
    "1 Byte = 8 bits! ដូច្នេះ 16 Megabits / 8 = 2 Megabytes ក្នុង ១ វិនាទី!",
    "Divide Mbps by 8 bits/byte: 16 / 8 = 2 MB/s."
  ),
  "les-g10-ict-09": chk(
    "g10i09-chk",
    "សារក្លែងបន្លំ SMS អះអាងថាអ្នកឈ្នះរង្វាន់ធំ ហើយសុំឱ្យចុចតំណភ្ជាប់វាយលេខ OTP ធនាគារ។ តើជាការវាយប្រហារអ្វី?",
    "A fake SMS claims you won a prize and asks you to submit your bank OTP at an external link. Name this threat:",
    [
      ["Phishing / Smishing (Social Engineering)", "Phishing / Smishing (Social Engineering)"],
      ["DDoS Hardware Flood", "DDoS Hardware Flood"],
      ["SQL SyntaxError", "SQL SyntaxError"],
      ["Symmetric Hashing", "Symmetric Hashing"],
    ],
    "ការបន្លំប្រើអារម្មណ៍ប្រញាប់ ឬរង្វាន់ដើម្បីលួចព័ត៌មានសម្ងាត់ OTP គឺជា Phishing / Smishing!",
    "Deceiving users into handing over OTPs or passwords via fake links is Phishing / Smishing."
  ),
  "les-g10-ict-u3-exam": chk(
    "g10iu3-chk",
    "ការប្រើ Asymmetric Public/Private Key ដើម្បីផ្លាស់ប្តូរសោសម្ងាត់រួម និងការពារការលួចស្ដាប់តាមផ្លូវ គឺជាមូលដ្ឋានគ្រឹះនៃពិធីការអ្វី?",
    "Using Asymmetric Public/Private Keys to establish encrypted transit over public networks powers which protocol?",
    [
      ["HTTPS (TLS/SSL)", "HTTPS (TLS/SSL)"],
      ["Plain HTTP", "Plain HTTP"],
      ["CSV Export", "CSV Export"],
      ["IndentationError", "IndentationError"],
    ],
    "HTTPS ប្រើវិញ្ញាបនបត្រ TLS (Asymmetric Handshake + Symmetric Session Key) ការពារចរាចរណ៍គេហទំព័រ!",
    "HTTPS pairs TLS asymmetric certificates with fast symmetric session encryption."
  ),
};

const RAW_G10_ICT_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g10-ict-01": [
    ex(
      "ex-g10i01-1",
      "លំហាត់ទី ១ ៖ ការតាមដាន Pseudo-code បម្លែងតម្លៃ",
      "Exercise 1: Tracing Sequential Variable Updates",
      "ពិនិត្យ Pseudo-code៖ `X ← 4; Y ← 6; X ← X + Y; Y ← X - 2; PRINT X, Y`។ គណនាតម្លៃ X និង Y ចុងក្រោយ៖",
      "Trace: X <- 4; Y <- 6; X <- X + Y; Y <- X - 2; PRINT X, Y. What prints?",
      "X_{\\text{new}} = 4 + 6, \\quad Y_{\\text{new}} = X_{\\text{new}} - 2",
      [
        ["X = 10, Y = 8", "X = 10, Y = 8"],
        ["X = 10, Y = 4", "X = 10, Y = 4"],
        ["X = 4, Y = 6", "X = 4, Y = 6"],
        ["X = 8, Y = 10", "X = 8, Y = 10"],
      ],
      "១) ដំបូង X = 4, Y = 6\n២) X ← 4 + 6 = **10** (X ថ្មីស្មើ 10!)\n៣) Y ← X - 2 = 10 - 2 = **8** → ចម្លើយ `X = 10, Y = 8`។",
      "First X becomes 4 + 6 = 10; next Y uses updated X: 10 - 2 = 8.",
      "អថេរត្រូវជំនួសដោយតម្លៃចុងក្រោយបំផុតពីបន្ទាត់ខាងលើ!"
    ),
  ],
  "les-g10-ict-02": [
    ex(
      "ex-g10i02-1",
      "លំហាត់ទី ១ ៖ ដ្យាក្រាមលំហូរ Nested Decision",
      "Exercise 1: Nested Flowchart Cost Calculation",
      "Flowchart គិតថ្លៃផ្ញើកញ្ចប់អីវ៉ាន់៖ ប្រសិនបើ *weight > 5 kg* → `[Member?]` (Yes: $3, No: $5); ផ្ទុយទៅវិញ (*weight <= 5*) → $2។ បើ *weight = 6 kg, Member = False*, តើថ្លៃផ្ញើស្មើប៉ុន្មាន?",
      "Shipping flowchart: if weight > 5 then [Member? Yes:$3, No:$5], else $2. For weight = 6 kg and Member = False, what is the fee?",
      "\\text{weight} = 6 > 5 \\implies \\text{Check Member}",
      [
        ["$5", "$5"],
        ["$3", "$3"],
        ["$2", "$2"],
        ["$8", "$8"],
      ],
      "១) 6 > 5? → **Yes**\n២) ចូល Diamond ទី ២: Member == True? → **No** (ព្រោះ Member = False)\n៣) ដើរតាមព្រួញ No → តម្លៃគឺ **$5**!",
      "6 > 5 enters the inner decision; Member = False follows the No branch to $5.",
      "ដើរតាមព្រួញពី Diamond ខាងក្រៅចូលទៅ Diamond ខាងក្នុង!"
    ),
  ],
  "les-g10-ict-03": [
    ex(
      "ex-g10i03-1",
      "លំហាត់ទី ១ ៖ គណនា Trace Table ប្រមូលផ្តុំ",
      "Exercise 1: Step-by-Step Accumulator Trace Table",
      "តាង `n ← 1, s ← 0`។ `WHILE n <= 4 DO s ← s + n * 2; n ← n + 1`។ គណនាតម្លៃ `s` ពេលចប់រង្វិលជុំ៖",
      "Trace: n <- 1, s <- 0. WHILE n <= 4 DO s <- s + n * 2; n <- n + 1. Find final s:",
      "s = \\sum_{n=1}^{4} 2n = 2(1) + 2(2) + 2(3) + 2(4)",
      [
        ["s = 20 (2 + 4 + 6 + 8)", "s = 20 (2 + 4 + 6 + 8)"],
        ["s = 12 (2 + 4 + 6)", "s = 12"],
        ["s = 10 (1 + 2 + 3 + 4)", "s = 10"],
        ["s = 30", "s = 30"],
      ],
      "ជុំ ១ (n=1): s = 0 + 2 = 2, n=2\nជុំ ២ (n=2): s = 2 + 4 = 6, n=3\nជុំ ៣ (n=3): s = 6 + 6 = 12, n=4\nជុំ ៤ (n=4): s = 12 + 8 = **20**, n=5 → 5 <= 4 ខុស → ឈប់!",
      "n=1->s=2, n=2->s=6, n=3->s=12, n=4->s=20; exits when n=5.",
      "កត់តម្លៃគ្រប់ជួរក្នុង Trace Table ជៀសវាងភ្លេចជុំចុងក្រោយ n = 4!"
    ),
  ],
  "les-g10-ict-u1-exam": [
    ex(
      "ex-g10iu1-1",
      "លំហាត់សំយោគទី ១ ៖ ការពារ Infinite Loop & Off-by-One",
      "Capstone Exercise 1: Dry Run Even-Step Counter",
      "តាង `k ← 20, steps ← 0`។ `WHILE k >= 8 DO k ← k - 4; steps ← steps + 1`។ តើ `k` និង `steps` ចុងក្រោយស្មើប៉ុន្មាន?",
      "Trace: k <- 20, steps <- 0. WHILE k >= 8 DO k <- k - 4; steps <- steps + 1. Final (k, steps):",
      "k: 20 \\to 16 \\to 12 \\to 8 \\to 4",
      [
        ["k = 4, steps = 4 (រត់ទាំងពេល k = 8 ព្រោះប្រើ >= 8)", "k = 4, steps = 4"],
        ["k = 8, steps = 3", "k = 8, steps = 3"],
        ["k = 0, steps = 5", "k = 0, steps = 5"],
        ["k = 12, steps = 2", "k = 12, steps = 2"],
      ],
      "១) 20>=8 → k=16 (steps=1)\n២) 16>=8 → k=12 (steps=2)\n៣) 12>=8 → k=8 (steps=3)\n៤) 8>=8 ពិត! → k=**4** (steps=**4**)\n៥) 4>=8 ខុស → ឈប់!",
      "Runs 4 times (20->16->12->8->4); because condition is '>=' 8 still runs once more to reach k = 4.",
      "ប្រយ័ត្នសញ្ញា >= ខុសពី >! ត្រង់ k = 8 លក្ខខណ្ឌ 8 >= 8 នៅតែពិត!"
    ),
  ],
  "les-g10-ict-04": [
    ex(
      "ex-g10i04-1",
      "លំហាត់ទី ១ ៖ ប្រមាណវិធីបម្លែងវិនាទីទៅនាទី និងវិនាទី",
      "Exercise 1: Converting Seconds via // and % in Python",
      "សរសេររូបមន្ត Python បំបែក *total_sec = 195* វិនាទី ទៅជា **នាទីគត់ (mins)** និង **វិនាទីសល់ (rem_sec)**៖",
      "Given total_sec = 195 in Python, compute whole minutes (mins) and leftover seconds (rem_sec):",
      "\\text{mins} = 195 // 60, \\quad \\text{rem\\_sec} = 195 \\% 60",
      [
        ["mins = 195 // 60 (បាន 3), rem_sec = 195 % 60 (បាន 15)", "mins = 195 // 60 (3), rem_sec = 195 % 60 (15)"],
        ["mins = 195 / 60 (បាន 3.25), rem_sec = 195 // 60 (បាន 3)", "mins = 195 / 60, rem_sec = 195 // 60"],
        ["mins = 195 % 60 (បាន 15), rem_sec = 195 // 60 (បាន 3)", "mins = 195 % 60, rem_sec = 195 // 60"],
        ["mins = 195 ** 60, rem_sec = 195 - 60", "mins = 195 ** 60"],
      ],
      "១) ១ នាទីមាន 60 វិនាទី → `195 // 60 = 3` នាទី។\n២) សំណល់វិនាទី → `195 % 60 = 15` វិនាទី ($3 \\times 60 + 15 = 195$)!",
      "Floor division 195 // 60 = 3 mins; modulo 195 % 60 = 15 remaining seconds.",
      "// យកផលចែកគត់; % យកសំណល់!"
    ),
  ],
  "les-g10-ict-05": [
    ex(
      "ex-g10i05-1",
      "លំហាត់ទី ១ ៖ គណនាតម្លៃលក្ខខណ្ឌ Python ច្រើនកម្រិត",
      "Exercise 1: Tracing Compound Conditions & Chained elif",
      "តាង `x = 12, y = 4`។ គណនា៖ `if x % y == 0 and x > 15: print('A') elif x % y == 0 or y > 10: print('B') else: print('C')`",
      "Trace with x = 12, y = 4: if (x%y==0 and x>15) -> 'A'; elif (x%y==0 or y>10) -> 'B'; else -> 'C':",
      "12 \\% 4 = 0, \\quad 12 > 15 \\text{ (False)}",
      [
        ["'B'", "'B'"],
        ["'A'", "'A'"],
        ["'C'", "'C'"],
        ["'A' និង 'B'", "Both A and B"],
      ],
      "១) `if`: `12 % 4 == 0` (True) `and` `12 > 15` (False) → **False** (រំលង 'A')។\n២) `elif`: `True or False` → **True** → បោះពុម្ព **'B'**!",
      "First 'and' fails (12 > 15 is False); second 'or' succeeds (12 % 4 == 0 is True), printing 'B'.",
      "and ទាមទារពិតទាំង ២; or ទាមទារពិតតែ ១!"
    ),
  ],
  "les-g10-ict-06": [
    ex(
      "ex-g10i06-1",
      "លំហាត់ទី ១ ៖ Trace អនុគមន៍មានលក្ខខណ្ឌ និងរង្វិលជុំ",
      "Exercise 1: Tracing Modular Loop Function Calls",
      "តើ `mystery(6)` ផ្ដល់តម្លៃប៉ុន្មាន?\n`def mystery(n): s = 0; for i in range(1, n): if i % 2 == 0: s += i; return s`",
      "Trace mystery(6): for i in range(1, 6), if i % 2 == 0 add i to s, then return s:",
      "i \\in \\{1, 2, 3, 4, 5\\}",
      [
        ["6 (2 + 4 = 6)", "6 (2 + 4 = 6)"],
        ["12 (2 + 4 + 6)", "12 (2 + 4 + 6)"],
        ["9 (1 + 3 + 5)", "9"],
        ["15 (1+2+3+4+5)", "15"],
      ],
      "១) `range(1, 6)` រត់ពី 1 ដល់ **5** (មិនរាប់ 6 ទេ!)\n២) លេខគូ (`i % 2 == 0`) គឺ `2` និង `4`\n៣) `s = 2 + 4 = 6` → `return 6`!",
      "range(1, 6) yields 1..5; even values 2 and 4 sum to 6.",
      "កុំច្រឡំរាប់លេខ 6 ចូលក្នុង range(1, 6)!"
    ),
  ],
  "les-g10-ict-u2-exam": [
    ex(
      "ex-g10iu2-1",
      "លំហាត់សំយោគទី ១ ៖ កំណត់លទ្ធផលអនុគមន៍ហៅប្រើតគ្នា",
      "Capstone Exercise 1: Chained Function Call Trace",
      "តាង `def f(x): return x * 2 + 1` និង `def g(y): return y - 3`។ គណនា `print(f(g(5)))`៖",
      "Given f(x) = 2x + 1 and g(y) = y - 3, evaluate print(f(g(5))):",
      "g(5) = 5 - 3 = 2 \\implies f(2) = 2(2) + 1",
      [
        ["5", "5"],
        ["8", "8"],
        ["11", "11"],
        ["None", "None"],
      ],
      "១) គណនាអនុគមន៍ខាងក្នុងជាមុន៖ `g(5) = 5 - 3 = 2`\n២) បញ្ជូន 2 ចូល `f(2) = 2 * 2 + 1 = 5`!",
      "Evaluate inner call g(5) = 2 first, then outer f(2) = 2(2) + 1 = 5.",
      "វង់ក្រចកខាងក្នុងធ្វើមុនជានិច្ច: g(5) រួចទើប f(...)!"
    ),
  ],
  "les-g10-ict-07": [
    ex(
      "ex-g10i07-1",
      "លំហាត់ទី ១ ៖ វិភាគលទ្ធផល SQL Query លើតារាងទិន្នន័យ",
      "Exercise 1: Evaluating SQL Query Output",
      "តារាង `Products(id, name, price, stock)` មាន៖ `(1,'Pen',1.5,40)`, `(2,'Book',4.0,0)`, `(3,'Bag',12.0,15)`, `(4,'Ruler',0.8,25)`។ តើ `SELECT name FROM Products WHERE price >= 1.5 AND stock > 0 ORDER BY price DESC;` បង្ហាញឈ្មោះតាមលំដាប់ណា?",
      "Products rows: (1,Pen,1.5,40), (2,Book,4.0,0), (3,Bag,12.0,15), (4,Ruler,0.8,25). Output of SELECT name FROM Products WHERE price >= 1.5 AND stock > 0 ORDER BY price DESC:",
      "\\text{Filter: } (1, 3) \\xrightarrow{\\text{DESC}} \\text{Bag (12.0)}, \\text{Pen (1.5)}",
      [
        ["Bag, Pen", "Bag, Pen"],
        ["Bag, Book, Pen", "Bag, Book, Pen"],
        ["Pen, Bag", "Pen, Bag"],
        ["Ruler, Pen, Book, Bag", "Ruler, Pen, Book, Bag"],
      ],
      "១) ចម្រាញ់ `price >= 1.5 AND stock > 0` → `Book` ធ្លាក់ព្រោះ `stock=0`, `Ruler` ធ្លាក់ព្រោះ `price=0.8 < 1.5`។\n២) សល់ `Pen (1.5)` និង `Bag (12.0)` → តម្រៀប `ORDER BY price DESC` (ថ្លៃមុន) = **Bag, Pen**!",
      "Book fails stock > 0; Ruler fails price >= 1.5; descending price leaves Bag ($12) then Pen ($1.5).",
      "ពិនិត្យ WHERE មុន រួចតម្រៀប DESC (ធំទៅតូច)!"
    ),
  ],
  "les-g10-ict-08": [
    ex(
      "ex-g10i08-1",
      "លំហាត់ទី ១ ៖ គណនាទំហំឯកសារទាញយកតាមល្បឿនបណ្ដាញ",
      "Exercise 1: Computing Downloaded Size from Time & Bandwidth",
      "បណ្ដាញសាលាមានល្បឿនថេរ **20 Mbps (Megabits/s)** ទាញយកឯកសារពេញលេញក្នុងពេល **12 វិនាទី**។ គណនាទំហំឯកសារជា **Megabytes (MB)**៖",
      "A link runs at 20 Mbps for 12 seconds continuously (1 Byte = 8 bits). How many Megabytes (MB) were downloaded?",
      "\\text{Total Bits} = 20 \\times 12 = 240\\text{ Mb}, \\quad \\text{MB} = \\frac{240}{8}",
      [
        ["30 MB", "30 MB"],
        ["240 MB", "240 MB"],
        ["15 MB", "15 MB"],
        ["1,920 MB", "1,920 MB"],
      ],
      "១) ចំនួនប៊ីតសរុប = $20\\text{ Mbps} \\times 12\\text{ s} = 240\\text{ Megabits (Mb)}$\n២) បម្លែងទៅ Bytes (ចែក 8): $240 / 8 = \\mathbf{30\\text{ MB}}$!",
      "Total bits = 20 * 12 = 240 Mb; divide by 8 bits/byte = 30 MB.",
      "Mbps គុណវិនាទីបាន Megabits រួចចែក 8 ទើបបាន Megabytes!"
    ),
  ],
  "les-g10-ict-09": [
    ex(
      "ex-g10i09-1",
      "លំហាត់ទី ១ ៖ ឌិគ្រីបសារ Caesar Cipher (-3)",
      "Exercise 1: Decrypting a Caesar Shift (+3) Message",
      "សារសម្ងាត់ **'GDWD'** ត្រូវបានអ៊ិនគ្រីបដោយ Caesar Shift (+3)។ ចូរឌិគ្រីប (ថយក្រោយ **-3**) ដើម្បីរកពាក្យដើម៖",
      "Ciphertext 'GDWD' was encrypted with Caesar Shift +3. Decrypt (-3) to recover the original word:",
      "\\text{G}-3=\\text{D}, \\quad \\text{D}-3=\\text{A}, \\quad \\text{W}-3=\\text{T}",
      [
        ["DATA", "DATA"],
        ["JGYG", "JGYG"],
        ["CODE", "CODE"],
        ["BYTE", "BYTE"],
      ],
      "ថយក្រោយ 3 តួអក្សរពី 'GDWD'៖\n- G(7) - 3 = **D**(4)\n- D(4) - 3 = **A**(1)\n- W(23) - 3 = **T**(20)\n- D(4) - 3 = **A**(1) → **DATA**!",
      "Shifting each letter left 3 spots converts G->D, D->A, W->T, D->A = 'DATA'.",
      "Encrypt បូក (+3); Decrypt ដក (-3)!"
    ),
  ],
  "les-g10-ict-u3-exam": [
    ex(
      "ex-g10iu3-1",
      "លំហាត់សំយោគបញ្ចប់ថ្នាក់ទី ១០ ៖ សំយោគ Python + SQL Schema",
      "Grade 10 Capstone Exercise: Debugging Python Score Export",
      "មើលកូដ Python៖ `bonus = 5; score_str = '80'; total = int(score_str) + bonus` បន្ទាប់មកពិនិត្យ *if total >= 85 and total <= 100:*។ តើ `total` ស្មើប៉ុន្មាន និងចូលលក្ខខណ្ឌនេះទេ?",
      "Evaluate: bonus = 5; score_str = '80'; total = int(score_str) + bonus. Does 'total >= 85 and total <= 100' hold True?",
      "\\text{int}('80') + 5 = 85 \\implies 85 \\ge 85 \\land 85 \\le 100",
      [
        ["total = 85 • ពិត (True — ព្រោះ >= 85 រាប់បញ្ចូល 85 ផង)", "total = 85 • True (>= 85 includes 85)"],
        ["total = '805' • SyntaxError", "total = '805' • SyntaxError"],
        ["total = 85 • មិនពិត (False)", "total = 85 • False"],
        ["TypeError ព្រោះមិនអាចបូក int(score_str) បានទេ", "TypeError"],
      ],
      "១) `int('80')` បម្លែងជាលេខគត់ 80 → `80 + 5 = 85`\n២) `85 >= 85` (True) `and` `85 <= 100` (True) → **True**!",
      "int('80') + 5 equals integer 85, and inclusive '>=' satisfies both 85 >= 85 and 85 <= 100.",
      "int('80') ផ្ដល់លេខ 80 មុនពេលបូក + 5!"
    ),
  ],
};

export function getG10ICTInlinePractice(lessonId: string): PracticeExercise[] | null {
  return RAW_G10_ICT_EXERCISES[lessonId] || null;
}
