// Complete Quiz Data - 30 specialized questions about Flowcharts in IT
const quizDatabase = {
    ar: [
        // أسئلة أساسية عن الرموز (1-10)
        {
            question: "ماذا يمثل شكل المعين في الرسم البياني الانسيابي؟",
            options: [
                "نقطة البداية أو النهاية",
                "نقطة قرار (شرط)",
                "عملية معالجة",
                "إدخال/إخراج بيانات"
            ],
            correctAnswer: 1,
            explanation: "يمثل شكل المعين نقطة قرار حيث يمكن أن يأخذ التدفق مسارات مختلفة بناءً على شرط (نعم/لا، صحيح/خطأ).",
            category: "الرموز الأساسية",
            difficulty: "سهل"
        },
        {
            question: "أي رمز يستخدم لتمثيل عملية إدخال البيانات في النظام؟",
            options: [
                "مستطيل",
                "متوازي أضلاع",
                "بيضاوي",
                "معين"
            ],
            correctAnswer: 1,
            explanation: "يستخدم متوازي الأضلاع لتمثيل عمليات الإدخال/الإخراج في الرسوم الانسيابية.",
            category: "الرموز الأساسية",
            difficulty: "سهل"
        },
        {
            question: "ما الغرض من الشكل البيضاوي في الرسم الانسيابي؟",
            options: [
                "تمثيل قاعدة بيانات",
                "الإشارة إلى بداية أو نهاية البرنامج",
                "عرض نتائج العمليات",
                "تمثيل عملية حسابية"
            ],
            correctAnswer: 1,
            explanation: "تستخدم الأشكال البيضاوية كمحددات للإشارة إلى نقاط البداية أو النهاية لعملية الرسم الانسيابي.",
            category: "الرموز الأساسية",
            difficulty: "سهل"
        },
        {
            question: "أي رمز يمثل عملية حسابية أو معالجة بيانات؟",
            options: [
                "معين",
                "متوازي أضلاع",
                "مستطيل",
                "أسطوانة"
            ],
            correctAnswer: 2,
            explanation: "تستخدم المستطيلات لتمثيل العمليات أو الحسابات أو المعالجات في الرسم الانسيابي.",
            category: "الرموز الأساسية",
            difficulty: "سهل"
        },
        {
            question: "ماذا يمثل الشكل الأسطواني في الرسوم الانسيابية لأنظمة IT؟",
            options: [
                "عملية يدوية",
                "قاعدة بيانات أو تخزين بيانات",
                "إدخال يدوي",
                "عرض على الشاشة"
            ],
            correctAnswer: 1,
            explanation: "يمثل الشكل الأسطواني عادةً مكون قاعدة بيانات أو تخزين بيانات في الرسوم الانسيابية.",
            category: "الرموز الأساسية",
            difficulty: "متوسط"
        },
        {
            question: "أي رمز يستخدم لتمثيل عملية يدوية تتطلب تدخل بشري؟",
            options: [
                "شبه منحرف",
                "مستطيل بخط مزدوج",
                "معين بزوايا دائرية",
                "دائرة بعلامة x"
            ],
            correctAnswer: 0,
            explanation: "غالبًا ما يستخدم شكل شبه المنحرف لتمثيل العمليات اليدوية التي تتطلب تدخلًا بشريًا.",
            category: "الرموز الأساسية",
            difficulty: "متوسط"
        },
        {
            question: "ما هو المصطلح الصحيح للخطوط ذات الأسهم في الرسم الانسيابي؟",
            options: [
                "موصلات",
                "خطوط التدفق",
                "علامات الاتجاه",
                "روابط المعالجة"
            ],
            correctAnswer: 1,
            explanation: "تظهر خطوط التدفق (أو الأسهم) اتجاه تدفق العملية بين الرموز المختلفة في الرسم الانسيابي.",
            category: "الرموز الأساسية",
            difficulty: "سهل"
        },
        {
            question: "أي رمز يمثل مستند أو تقرير مخرجات؟",
            options: [
                "مستطيل بقاع منحني",
                "متوازي أضلاع",
                "مثلث",
                "مستطيل بقاع متموج"
            ],
            correctAnswer: 0,
            explanation: "يمثل المستطيل ذو القاع المنحني (مثل المستند) مستندًا أو تقرير مخرجات في الرسوم الانسيابية.",
            category: "الرموز الأساسية",
            difficulty: "متوسط"
        },
        {
            question: "ماذا تمثل الدائرة التي تحتوي على حرف أو رقم في الداخل؟",
            options: [
                "موصل خارج الصفحة",
                "نقطة دمج",
                "نقطة قرار",
                "تعليق توضيحي"
            ],
            correctAnswer: 0,
            explanation: "تستخدم الدوائر التي تحتوي على أحرف أو أرقام كموصلات لربط أجزاء مختلفة من الرسم الانسيابي.",
            category: "الموصلات",
            difficulty: "متوسط"
        },
        {
            question: "أي رمز يستخدم لتمثيل عرض على الشاشة في نظام IT؟",
            options: [
                "مستطيل بخطوط أفقية",
                "متوازي أضلاع",
                "معين",
                "أسطوانة"
            ],
            correctAnswer: 0,
            explanation: "المستطيل ذو الخطوط الأفقية يستخدم لتمثيل عرض على الشاشة في الرسوم الانسيابية.",
            category: "الرموز الأساسية",
            difficulty: "متوسط"
        },

        // أسئلة عن التحكم في التدفق (11-20)
        {
            question: "كيف يتم تمثيل حلقة (Loop) في الرسم الانسيابي؟",
            options: [
                "باستخدام معين مع شرط",
                "سهم يعود إلى خطوة سابقة",
                "رمز حلقة خاص (دائرة مع سهم)",
                "جميع ما سبق"
            ],
            correctAnswer: 3,
            explanation: "يمكن تمثيل الحلقات بعدة طرق: معينات مع شروط، أسهم تعود للخلف، أو رموز حلقة خاصة.",
            category: "التحكم في التدفق",
            difficulty: "متوسط"
        },
        {
            question: "ما هو الغرض من رمز الدمج في الرسم الانسيابي؟",
            options: [
                "دمج عمليات متعددة في واحدة",
                "جمع خطوط تدفق متعددة في خط واحد",
                "تقسيم عملية إلى مسارات متعددة",
                "ربط بمستندات خارجية"
            ],
            correctAnswer: 1,
            explanation: "رمز الدمج (عادة مثلث أو دائرة صغيرة) يجمع خطوط تدفق متعددة في خط تدفق واحد.",
            category: "التحكم في التدفق",
            difficulty: "متوسط"
        },
        {
            question: "كيف يتم تمثيل عبارة شرطية (if-then-else)؟",
            options: [
                "مستطيل مع عبارة 'if'",
                "معين مع الشرط داخله",
                "متوازي أضلاع بعلامة استفهام",
                "دائرة مع نص شرطي"
            ],
            correctAnswer: 1,
            explanation: "العبارات الشرطية تمثل باستخدام أشكال معين مع الشرط المكتوب داخلها.",
            category: "التحكم في التدفق",
            difficulty: "سهل"
        },
        {
            question: "ماذا يعني سهم يعود إلى نفس رمز العملية؟",
            options: [
                "حلقة لا نهائية",
                "دالة تكرارية",
                "خطأ في الرسم الانسيابي",
                "تكرار العملية حتى تحقيق شرط"
            ],
            correctAnswer: 3,
            explanation: "السهم الذي يعود إلى نفس رمز العملية يمثل التكرار حتى تحقيق شرط معين (مثل while loop).",
            category: "التحكم في التدفق",
            difficulty: "متوسط"
        },
        {
            question: "كيف يتم تمثيل عبارة switch/case في الرسم الانسيابي؟",
            options: [
                "عدة معينات في تسلسل",
                "معين واحد مع مخرجات متعددة",
                "رمز switch خاص",
                "مزيج من معينات وموصلات"
            ],
            correctAnswer: 1,
            explanation: "عبارة switch/case تمثل عادة بمعين واحد مع مخرجات متعددة لكل حالة.",
            category: "التحكم في التدفق",
            difficulty: "صعب"
        },
        {
            question: "ماذا يعني الخط المتقطع في الرسم الانسيابي؟",
            options: [
                "عملية بديلة",
                "معالجة أخطاء",
                "نقل بيانات بين أنظمة",
                "خطوة اختيارية"
            ],
            correctAnswer: 2,
            explanation: "الخطوط المتقطعة تستخدم عادة لتمثيل نقل البيانات بين أنظمة أو مكونات مختلفة.",
            category: "التحكم في التدفق",
            difficulty: "صعب"
        },
        {
            question: "كيف يتم تمثيل المعالجة المتوازية في الرسم الانسيابي؟",
            options: [
                "أسهم متعددة من نقطة واحدة",
                "خطوط متوازية خاصة",
                "أسهم ذات رأسين",
                "مربعات عمليات جنبًا إلى جنب"
            ],
            correctAnswer: 0,
            explanation: "المعالجة المتوازية تظهر بعدة أسهم تخرج من نقطة واحدة، تشير إلى مسارات تنفيذ متزامنة.",
            category: "التحكم في التدفق",
            difficulty: "صعب"
        },
        {
            question: "ماذا تعني الدائرة الصغيرة برقم في نهاية خط التدفق؟",
            options: [
                "موصل لرقم مطابق",
                "رقم صفحة مرجعية",
                "رقم خطوة في التسلسل",
                "كود خطأ"
            ],
            correctAnswer: 0,
            explanation: "الدائرة الصغيرة برقم تشير إلى موصل يجب مطابقته مع دائرة أخرى بنفس الرقم في مكان آخر.",
            category: "التحكم في التدفق",
            difficulty: "متوسط"
        },
        {
            question: "كيف يتم تمثيل حلقة for في الرسوم الانسيابية؟",
            options: [
                "معين مع تهيئة وشرط وتحديث",
                "مستطيل مع معلمات الحلقة",
                "رمز حلقة خاص مع عداد",
                "مزيج من رموز عملية ورمز قرار"
            ],
            correctAnswer: 3,
            explanation: "حلقة for تمثل عادة بمزيج من مربعات عملية (للتهيئة/التحديث) ومعينات قرار (للشرط).",
            category: "التحكم في التدفق",
            difficulty: "صعب"
        },
        {
            question: "ماذا يعني السهم المسمى 'NO' عادة؟",
            options: [
                "معين قرار (شرط خاطئ)",
                "عملية معالجة أخطاء",
                "نهاية روتين فرعي",
                "خطوة إدخال يدوي"
            ],
            correctAnswer: 0,
            explanation: "السهم المسمى 'NO' يخرج عادة من معين قرار عندما يكون الشرط خاطئًا.",
            category: "التحكم في التدفق",
            difficulty: "سهل"
        },

        // أسئلة عن أنظمة IT (21-30)
        {
            question: "في الرسوم الانسيابية لأنظمة IT، ماذا يمثل الأسطوانة مع أيقونة قاعدة بيانات؟",
            options: [
                "عملية قاعدة بيانات",
                "تخزين/استرجاع بيانات",
                "كلاهما أ و ب",
                "تخزين شبكي"
            ],
            correctAnswer: 2,
            explanation: "الأسطوانة مع أيقونة قاعدة بيانات يمكن أن تمثل عمليات قاعدة بيانات أو تخزين/استرجاع بيانات.",
            category: "أنظمة IT",
            difficulty: "متوسط"
        },
        {
            question: "أي رمز يمثل قرصًا مغناطيسيًا في الرسوم الانسيابية للأنظمة؟",
            options: [
                "دائرة بحلقات مركزية",
                "مستطيل بأيقونة قرص",
                "أسطوانة بخطوط مغناطيسية",
                "مربع برمز تخزين"
            ],
            correctAnswer: 0,
            explanation: "الدائرة بالحلقات المركزية (مثل قرص صلب) تمثل تخزين القرص المغناطيسي.",
            category: "أنظمة IT",
            difficulty: "متوسط"
        },
        {
            question: "كيف يتم تمثيل الاتصال الشبكي في الرسوم الانسيابية لـ IT؟",
            options: [
                "رمز سحابة",
                "جهازي كمبيوتر متصلين بخط",
                "أيقونة شبكة (كرة أرضية بعقد)",
                "جميع ما سبق"
            ],
            correctAnswer: 3,
            explanation: "الاتصال الشبكي يمكن تمثيله برموز سحابة، أجهزة كمبيوتر متصلة، أو أيقونات شبكة حسب المعيار المستخدم.",
            category: "أنظمة IT",
            difficulty: "سهل"
        },
        {
            question: "ماذا يمثل رمز البرق في الرسوم الانسيابية للأنظمة؟",
            options: [
                "طاقة كهربائية",
                "عملية سريعة",
                "خطأ أو استثناء",
                "إشارة شبكة"
            ],
            correctAnswer: 2,
            explanation: "رمز البرق يمثل غالبًا حالة خطأ أو استثناء في الرسوم الانسيابية للأنظمة.",
            category: "أنظمة IT",
            difficulty: "متوسط"
        },
        {
            question: "أي رمز يمثل إخراج طابعة في الرسوم الانسيابية للأنظمة؟",
            options: [
                "مستطيل بأيقونة طابعة",
                "متوازي أضلاع بكلمة 'PRINT'",
                "شبه منحرف مع إخراج ورق",
                "رمز طابعة خاص"
            ],
            correctAnswer: 0,
            explanation: "المستطيل الذي يحتوي على أيقونة طابعة يمثل إخراج طابعة في الرسوم الانسيابية للأنظمة.",
            category: "أنظمة IT",
            difficulty: "سهل"
        },
        {
            question: "كيف يتم تمثيل مصادقة المستخدم في رسم انسيابي لعملية تسجيل دخول؟",
            options: [
                "معين مع 'بيانات اعتماد صحيحة؟'",
                "مربع عملية مع 'المصادقة'",
                "متوازي أضلاع لاسم المستخدم/كلمة المرور",
                "جميع ما سبق"
            ],
            correctAnswer: 3,
            explanation: "مصادقة المستخدم تتضمن مربعات إدخال للبيانات، مربع عملية للمصادقة، ومعين قرار للتحقق.",
            category: "أنظمة IT",
            difficulty: "متوسط"
        },
        {
            question: "ماذا تمثل أيقونة الدرع في الرسوم الانسيابية المتعلقة بالأمان؟",
            options: [
                "فحص أمني",
                "تشفير بيانات",
                "تحكم في الوصول",
                "جميع العمليات الأمنية"
            ],
            correctAnswer: 3,
            explanation: "أيقونة الدرع يمكن أن تمثل عمليات أمنية متنوعة بما في ذلك الفحوصات الأمنية والتشفير والتحكم في الوصول.",
            category: "أنظمة IT",
            difficulty: "متوسط"
        },
        {
            question: "أي رمز يمثل إرسال بيانات عبر الإنترنت؟",
            options: [
                "سحابة مع سهم",
                "كرة أرضية مع خطوط اتصال",
                "رمز Wi-Fi مع تدفق بيانات",
                "أي رمز متعلق بالإنترنت"
            ],
            correctAnswer: 3,
            explanation: "رموز متنوعة يمكن أن تمثل إرسال بيانات عبر الإنترنت بما في ذلك السحب، الكرات الأرضية، أو رموز Wi-Fi.",
            category: "أنظمة IT",
            difficulty: "سهل"
        },
        {
            question: "كيف يتم تمثيل معالجة الأخطاء في رسم انسيابي للبرنامج؟",
            options: [
                "معين مع حالة خطأ",
                "مربع عملية مع روتين معالجة أخطاء",
                "رمز خطأ خاص (مثلث مع !)",
                "جميع ما سبق يمكن استخدامه"
            ],
            correctAnswer: 3,
            explanation: "معالجة الأخطاء يمكن تمثيلها باستخدام معينات للحالات، مربعات عمليات للروتينات، أو رموز خطأ خاصة.",
            category: "أنظمة IT",
            difficulty: "صعب"
        },
        {
            question: "ماذا تعني أيقونة الترس داخل مربع عملية؟",
            options: [
                "عملية نظام",
                "عملية مؤتمتة",
                "خطوة تهيئة",
                "أي عملية تقنية"
            ],
            correctAnswer: 3,
            explanation: "أيقونة الترس داخل مربع عملية يمكن أن تشير إلى عمليات تقنية أو أنظمة متنوعة حسب السياق.",
            category: "أنظمة IT",
            difficulty: "سهل"
        }
    ],
    en: [
        // English versions of the same 30 questions
        {
            question: "What does a diamond shape represent in a flowchart?",
            options: [
                "Start or End point",
                "Decision point (condition)",
                "Processing operation",
                "Input/Output data"
            ],
            correctAnswer: 1,
            explanation: "The diamond shape represents a decision point where the flow can take different paths based on a condition (Yes/No, True/False).",
            category: "Basic Symbols",
            difficulty: "Easy"
        },
        {
            question: "Which symbol is used to represent data input in a system?",
            options: [
                "Rectangle",
                "Parallelogram",
                "Oval",
                "Diamond"
            ],
            correctAnswer: 1,
            explanation: "A parallelogram is used to represent input/output operations in flowcharts.",
            category: "Basic Symbols",
            difficulty: "Easy"
        },
        {
            question: "What is the purpose of an oval shape in a flowchart?",
            options: [
                "To represent a database",
                "To indicate the start or end of a program",
                "To display operation results",
                "To represent a calculation"
            ],
            correctAnswer: 1,
            explanation: "Oval shapes are used as terminators to indicate the start or end points of a flowchart process.",
            category: "Basic Symbols",
            difficulty: "Easy"
        },
        {
            question: "Which symbol represents a calculation or data processing operation?",
            options: [
                "Diamond",
                "Parallelogram",
                "Rectangle",
                "Cylinder"
            ],
            correctAnswer: 2,
            explanation: "Rectangles are used to represent processes, calculations, or operations in a flowchart.",
            category: "Basic Symbols",
            difficulty: "Easy"
        },
        {
            question: "What does a cylinder shape represent in IT system flowcharts?",
            options: [
                "Manual operation",
                "Database or data storage",
                "Manual input",
                "Screen display"
            ],
            correctAnswer: 1,
            explanation: "A cylinder shape typically represents a database or data storage component in flowcharts.",
            category: "Basic Symbols",
            difficulty: "Medium"
        },
        {
            question: "Which symbol is used to represent a manual operation requiring human intervention?",
            options: [
                "Trapezoid",
                "Rectangle with double stripe",
                "Diamond with rounded corners",
                "Circle with x mark"
            ],
            correctAnswer: 0,
            explanation: "A trapezoid shape is often used to represent manual operations that require human intervention.",
            category: "Basic Symbols",
            difficulty: "Medium"
        },
        {
            question: "What is the correct term for the lines with arrows in a flowchart?",
            options: [
                "Connectors",
                "Flow lines",
                "Direction markers",
                "Processing links"
            ],
            correctAnswer: 1,
            explanation: "Flow lines (or arrows) show the direction of process flow between different symbols in a flowchart.",
            category: "Basic Symbols",
            difficulty: "Easy"
        },
        {
            question: "Which symbol represents a document or report output?",
            options: [
                "Rectangle with curved bottom",
                "Parallelogram",
                "Triangle",
                "Rectangle with wavy bottom"
            ],
            correctAnswer: 0,
            explanation: "A rectangle with a curved bottom (like a document) represents a document or report output in flowcharts.",
            category: "Basic Symbols",
            difficulty: "Medium"
        },
        {
            question: "What does a circle with a letter or number inside represent?",
            options: [
                "Off-page connector",
                "Merge point",
                "Decision point",
                "Annotation"
            ],
            correctAnswer: 0,
            explanation: "Circles with letters or numbers are used as connectors to link different parts of a flowchart.",
            category: "Connectors",
            difficulty: "Medium"
        },
        {
            question: "Which symbol is used to represent screen display in IT systems?",
            options: [
                "Rectangle with horizontal lines",
                "Parallelogram",
                "Diamond",
                "Cylinder"
            ],
            correctAnswer: 0,
            explanation: "A rectangle with horizontal lines is used to represent screen display in flowcharts.",
            category: "Basic Symbols",
            difficulty: "Medium"
        },
        {
            question: "How is a loop represented in a flowchart?",
            options: [
                "Using a diamond with a condition",
                "Arrow returning to a previous step",
                "Special loop symbol (circle with arrow)",
                "All of the above"
            ],
            correctAnswer: 3,
            explanation: "Loops can be represented using various methods: diamonds with conditions, arrows looping back, or special loop symbols.",
            category: "Flow Control",
            difficulty: "Medium"
        },
        {
            question: "What is the purpose of a merge symbol in a flowchart?",
            options: [
                "Combine multiple processes into one",
                "Bring multiple flow lines together",
                "Split a process into multiple paths",
                "Connect to external documents"
            ],
            correctAnswer: 1,
            explanation: "A merge symbol (usually a triangle or small circle) brings multiple flow lines together into a single flow line.",
            category: "Flow Control",
            difficulty: "Medium"
        },
        {
            question: "How is a conditional statement (if-then-else) represented?",
            options: [
                "Rectangle with 'if' statement",
                "Diamond with condition inside",
                "Parallelogram with question mark",
                "Circle with conditional text"
            ],
            correctAnswer: 1,
            explanation: "Conditional statements are represented using diamond shapes with the condition written inside.",
            category: "Flow Control",
            difficulty: "Easy"
        },
        {
            question: "What does an arrow looping back to the same process symbol mean?",
            options: [
                "Infinite loop",
                "Recursive function",
                "Error in flowchart",
                "Process repetition until condition met"
            ],
            correctAnswer: 3,
            explanation: "An arrow looping back to a process symbol typically represents repetition until a certain condition is met (like a while loop).",
            category: "Flow Control",
            difficulty: "Medium"
        },
        {
            question: "How is a switch/case statement represented in a flowchart?",
            options: [
                "Multiple diamonds in sequence",
                "Single diamond with multiple outputs",
                "Special switch symbol",
                "Combination of diamonds and connectors"
            ],
            correctAnswer: 1,
            explanation: "A switch/case statement is typically represented by a single diamond with multiple output paths for each case.",
            category: "Flow Control",
            difficulty: "Hard"
        },
        {
            question: "What does a dashed line represent in a flowchart?",
            options: [
                "Alternative process",
                "Error handling",
                "Data transfer between systems",
                "Optional step"
            ],
            correctAnswer: 2,
            explanation: "Dashed lines are often used to represent data transfer between different systems or components.",
            category: "Flow Control",
            difficulty: "Hard"
        },
        {
            question: "How is parallel processing represented in a flowchart?",
            options: [
                "Multiple arrows from a single point",
                "Special parallel lines",
                "Double-headed arrows",
                "Process boxes side by side"
            ],
            correctAnswer: 0,
            explanation: "Parallel processing is shown with multiple arrows exiting from a single point, indicating concurrent execution paths.",
            category: "Flow Control",
            difficulty: "Hard"
        },
        {
            question: "What does a small circle with a number at the end of a flow line mean?",
            options: [
                "Connector to matching number",
                "Page reference number",
                "Step number in sequence",
                "Error code"
            ],
            correctAnswer: 0,
            explanation: "A small circle with a number indicates a connector that should match another circle with the same number elsewhere.",
            category: "Flow Control",
            difficulty: "Medium"
        },
        {
            question: "How is a for loop represented in flowcharts?",
            options: [
                "Diamond with initialization, condition, and update",
                "Rectangle with loop parameters",
                "Special loop symbol with counter",
                "Combination of process and decision symbols"
            ],
            correctAnswer: 3,
            explanation: "A for loop is typically represented with a combination of process boxes (for initialization/update) and decision diamonds (for condition).",
            category: "Flow Control",
            difficulty: "Hard"
        },
        {
            question: "What does an arrow labeled 'NO' typically mean?",
            options: [
                "Decision diamond (false condition)",
                "Error handling process",
                "End of subroutine",
                "Manual input step"
            ],
            correctAnswer: 0,
            explanation: "An arrow labeled 'NO' typically exits a decision diamond when the condition is false.",
            category: "Flow Control",
            difficulty: "Easy"
        },
        {
            question: "In IT system flowcharts, what does a cylinder with database icon represent?",
            options: [
                "Database operation",
                "Data storage/retrieval",
                "Both A and B",
                "Network storage"
            ],
            correctAnswer: 2,
            explanation: "A cylinder with a database icon can represent either database operations or data storage/retrieval.",
            category: "IT Systems",
            difficulty: "Medium"
        },
        {
            question: "Which symbol represents magnetic disk storage in system flowcharts?",
            options: [
                "Circle with concentric rings",
                "Rectangle with disk icon",
                "Cylinder with magnetic lines",
                "Square with storage symbol"
            ],
            correctAnswer: 0,
            explanation: "A circle with concentric rings (like a hard disk) represents magnetic disk storage.",
            category: "IT Systems",
            difficulty: "Medium"
        },
        {
            question: "How is network communication represented in IT flowcharts?",
            options: [
                "Cloud symbol",
                "Two computers connected by line",
                "Network icon (globe with nodes)",
                "All of the above"
            ],
            correctAnswer: 3,
            explanation: "Network communication can be represented by cloud symbols, connected computer icons, or network icons depending on the standard used.",
            category: "IT Systems",
            difficulty: "Easy"
        },
        {
            question: "What does a lightning bolt symbol represent in system flowcharts?",
            options: [
                "Electrical power",
                "Quick process",
                "Error or exception",
                "Network signal"
            ],
            correctAnswer: 2,
            explanation: "A lightning bolt often represents an error condition or exception in system flowcharting.",
            category: "IT Systems",
            difficulty: "Medium"
        },
        {
            question: "Which symbol represents printer output in system flowcharts?",
            options: [
                "Rectangle with printer icon",
                "Parallelogram with 'PRINT'",
                "Trapezoid with paper output",
                "Special printer symbol"
            ],
            correctAnswer: 0,
            explanation: "A rectangle containing a printer icon typically represents printer output in system flowcharts.",
            category: "IT Systems",
            difficulty: "Easy"
        },
        {
            question: "How is user authentication represented in a login process flowchart?",
            options: [
                "Diamond with 'Valid credentials?'",
                "Process box with 'Authentication'",
                "Input parallelogram for username/password",
                "All of the above"
            ],
            correctAnswer: 3,
            explanation: "User authentication involves input boxes for credentials, a process box for authentication, and a decision diamond for validation.",
            category: "IT Systems",
            difficulty: "Medium"
        },
        {
            question: "What does a shield icon represent in security-related flowcharts?",
            options: [
                "Security check",
                "Data encryption",
                "Access control",
                "All security operations"
            ],
            correctAnswer: 3,
            explanation: "A shield icon can represent various security operations including security checks, encryption, and access control.",
            category: "IT Systems",
            difficulty: "Medium"
        },
        {
            question: "Which symbol represents data transmission over the internet?",
            options: [
                "Cloud with arrow",
                "Globe with connection lines",
                "Wi-Fi symbol with data flow",
                "Any internet-related symbol"
            ],
            correctAnswer: 3,
            explanation: "Various symbols can represent internet data transmission including clouds, globes, or Wi-Fi symbols.",
            category: "IT Systems",
            difficulty: "Easy"
        },
        {
            question: "How is error handling represented in a program flowchart?",
            options: [
                "Diamond with error condition",
                "Process box with error handling routine",
                "Special error symbol (triangle with !)",
                "All of the above can be used"
            ],
            correctAnswer: 3,
            explanation: "Error handling can be represented using diamonds for conditions, process boxes for routines, or special error symbols.",
            category: "IT Systems",
            difficulty: "Hard"
        },
        {
            question: "What does a gear icon inside a process box mean?",
            options: [
                "System process",
                "Automated process",
                "Initialization step",
                "Any technical process"
            ],
            correctAnswer: 3,
            explanation: "A gear icon inside a process box can indicate various technical or system processes depending on context.",
            category: "IT Systems",
            difficulty: "Easy"
        }
    ]
};

// UI Text Content
const uiText = {
    en: {
        logo: "FlowMaster",
        title: "Flowcharts Master Quiz",
        subtitle: "IT Fundamentals - Test your knowledge of flowchart symbols and logic",
        previous: "Previous",
        next: "Next",
        restart: "Restart Quiz",
        review: "Review Answers",
        newQuiz: "New Quiz",
        explanationTitle: "Explanation",
        resultsTitle: "Quiz Results",
        footer: "Flowcharts Master Quiz • Interactive Learning Tool",
        footerHint: "Select number of questions, then start the quiz. Immediate feedback provided for each answer.",
        language: "العربية",
        themeDark: "Dark",
        themeLight: "Light",
        correct: "Correct",
        incorrect: "Incorrect",
        skipped: "Skipped",
        notAnswered: "Not answered",
        answered: "Answered",
        yourScore: "Your Score",
        performance: [
            "Excellent! You're a flowchart expert!",
            "Great job! You have solid flowchart knowledge.",
            "Good work! You understand the basics well.",
            "Not bad! Review the explanations to improve.",
            "Keep learning! Flowcharts are essential for programming."
        ],
        feedbackCorrect: "✓ Correct! Well done!",
        feedbackIncorrect: "✗ Incorrect. The right answer is highlighted.",
        selectQuestions: "Select Number of Questions",
        quizMode: "Quiz Mode",
        practiceMode: "Practice Mode",
        examMode: "Exam Mode",
        practiceDesc: "See immediate feedback after each question",
        examDesc: "See results only at the end of the quiz",
        startQuiz: "Start Quiz",
        viewQuestions: "View Questions",
        selected: "Selected",
        questions: "questions",
        estimatedTime: "Estimated time",
        minutes: "minutes",
        availableQuestions: "Specialized Questions",
        flowchartFundamentals: "Comprehensive IT Coverage",
        trackProgress: "Track Your Learning"
    },
    ar: {
        logo: "ماستر الانسياب",
        title: "اختبار إتقان الرسوم الانسيابية",
        subtitle: "أساسيات تكنولوجيا المعلومات - اختبر معرفتك برموز ومنطق الرسوم البيانية الانسيابية",
        previous: "السابق",
        next: "التالي",
        restart: "إعادة الاختبار",
        review: "مراجعة الإجابات",
        newQuiz: "اختبار جديد",
        explanationTitle: "شرح",
        resultsTitle: "نتائج الاختبار",
        footer: "اختبار إتقان الرسوم الانسيابية • أداة تعليم تفاعلية",
        footerHint: "اختر عدد الأسئلة، ثم ابدأ الاختبار. تظهر التغذية الراجعة الفورية لكل إجابة.",
        language: "English",
        themeDark: "داكن",
        themeLight: "فاتح",
        correct: "صحيحة",
        incorrect: "خاطئة",
        skipped: "متخطاة",
        notAnswered: "لم تتم الإجابة",
        answered: "تمت الإجابة",
        yourScore: "درجتك",
        performance: [
            "ممتاز! أنت خبير في الرسوم الانسيابية!",
            "عمل رائع! لديك معرفة قوية بالرسوم الانسيابية.",
            "عمل جيد! أنت تفهم الأساسيات جيدًا.",
            "ليس سيئًا! راجع الشروحات للتحسين.",
            "استمر في التعلم! الرسوم الانسيابية أساسية للبرمجة."
        ],
        feedbackCorrect: "✓ صحيح! أحسنت!",
        feedbackIncorrect: "✗ خطأ. الإجابة الصحيحة مميزة.",
        selectQuestions: "اختيار عدد الأسئلة",
        quizMode: "وضع الاختبار",
        practiceMode: "وضع التدريب",
        examMode: "وضع الامتحان",
        practiceDesc: "شاهد التغذية الراجعة الفورية بعد كل سؤال",
        examDesc: "شاهد النتائج فقط في نهاية الاختبار",
        startQuiz: "ابدأ الاختبار",
        viewQuestions: "عرض الأسئلة",
        selected: "المحدد",
        questions: "أسئلة",
        estimatedTime: "الوقت المقدر",
        minutes: "دقيقة",
        availableQuestions: "سؤال متخصص",
        flowchartFundamentals: "تغطية شاملة للـ IT",
        trackProgress: "تابع تقدمك التعليمي"
    }
};

// Application State
const state = {
    currentLanguage: 'ar',
    currentQuestionIndex: 0,
    userAnswers: [],
    quizCompleted: false,
    darkMode: false,
    selectedQuestionCount: 10,
    quizMode: 'practice',
    quizStarted: false,
    quizQuestions: [],
    startTime: null,
    endTime: null
};

// DOM Elements
const elements = {
    // Screens
    selectionScreen: document.getElementById('selectionScreen'),
    questionCard: document.getElementById('questionCard'),
    resultsContainer: document.getElementById('resultsContainer'),
    
    // Selection Screen Elements
    numberBtns: document.querySelectorAll('.number-btn'),
    selectedCount: document.getElementById('selectedCount'),
    estimatedTime: document.getElementById('estimatedTime'),
    modeOptions: document.querySelectorAll('.mode-option'),
    startQuizBtn: document.getElementById('startQuizBtn'),
    viewQuestionsBtn: document.getElementById('viewQuestionsBtn'),
    
    // Controls
    themeToggle: document.getElementById('themeToggle'),
    themeText: document.querySelector('.theme-text'),
    languageToggle: document.getElementById('languageToggle'),
    langText: document.querySelector('.lang-text'),
    
    // Question Elements
    questionText: document.getElementById('questionText'),
    qNumber: document.getElementById('qNumber'),
    totalQuestions: document.getElementById('totalQuestions'),
    questionStatus: document.getElementById('questionStatus'),
    optionsContainer: document.getElementById('optionsContainer'),
    
    // Feedback & Explanation
    feedback: document.getElementById('feedback'),
    feedbackContent: document.getElementById('feedbackContent'),
    explanation: document.getElementById('explanation'),
    explanationText: document.getElementById('explanationText'),
    
    // Navigation
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    finishBtn: document.getElementById('finishBtn'),
    restartBtn: document.getElementById('restartBtn'),
    reviewBtn: document.getElementById('reviewBtn'),
    newQuizBtn: document.getElementById('newQuizBtn'),
    
    // Progress
    progressBar: document.getElementById('progressBar'),
    currentQuestion: document.getElementById('currentQuestion'),
    totalQuestionsDisplay: document.getElementById('totalQuestionsDisplay'),
    progressPercentage: document.getElementById('progressPercentage'),
    
    // Results
    scoreText: document.getElementById('scoreText'),
    scoreMessage: document.getElementById('scoreMessage'),
    performanceText: document.getElementById('performanceText'),
    correctCount: document.getElementById('correctCount'),
    incorrectCount: document.getElementById('incorrectCount'),
    skippedCount: document.getElementById('skippedCount'),
    correctPercentage: document.getElementById('correctPercentage'),
    incorrectPercentage: document.getElementById('incorrectPercentage'),
    skippedPercentage: document.getElementById('skippedPercentage'),
    scoreCircle: document.getElementById('scoreCircle'),
    totalQuestionsResult: document.getElementById('totalQuestionsResult'),
    quizTime: document.getElementById('quizTime'),
    
    // UI Text
    logoText: document.querySelector('.logo-text'),
    quizTitle: document.querySelector('.quiz-title'),
    quizSubtitle: document.querySelector('.quiz-subtitle'),
    copyright: document.querySelector('.copyright'),
    totalQ: document.getElementById('totalQ')
};

// Initialize the application
function init() {
    // Set initial UI text
    updateUIText();
    
    // Initialize selection screen
    initSelectionScreen();
    
    // Load initial question count
    updateSelectedInfo();
    
    // Event Listeners
    if (elements.themeToggle) {
        elements.themeToggle.addEventListener('click', toggleTheme);
    }
    
    if (elements.languageToggle) {
        elements.languageToggle.addEventListener('click', toggleLanguage);
    }
    
    if (elements.prevBtn) {
        elements.prevBtn.addEventListener('click', prevQuestion);
    }
    
    if (elements.nextBtn) {
        elements.nextBtn.addEventListener('click', nextQuestion);
    }
    
    if (elements.finishBtn) {
        elements.finishBtn.addEventListener('click', finishQuiz);
    }
    
    if (elements.restartBtn) {
        elements.restartBtn.addEventListener('click', restartQuiz);
    }
    
    if (elements.reviewBtn) {
        elements.reviewBtn.addEventListener('click', reviewAnswers);
    }
    
    if (elements.newQuizBtn) {
        elements.newQuizBtn.addEventListener('click', newQuiz);
    }
    
    if (elements.startQuizBtn) {
        elements.startQuizBtn.addEventListener('click', startQuiz);
    }
    
    if (elements.viewQuestionsBtn) {
        elements.viewQuestionsBtn.addEventListener('click', viewAllQuestions);
    }
    
    // Check for saved preferences
    loadPreferences();
}

// Initialize selection screen
function initSelectionScreen() {
    // Number button click handlers
    elements.numberBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            elements.numberBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            // Update selected count
            state.selectedQuestionCount = parseInt(btn.dataset.number);
            updateSelectedInfo();
        });
    });
    
    // Mode option click handlers
    elements.modeOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all options
            elements.modeOptions.forEach(o => o.classList.remove('active'));
            // Add active class to clicked option
            option.classList.add('active');
            // Update quiz mode
            state.quizMode = option.dataset.mode;
        });
    });
    
    // Set default active button (10 questions)
    document.querySelector('.number-btn[data-number="10"]').classList.add('active');
    
    // Set default active mode (practice)
    document.querySelector('.mode-option[data-mode="practice"]').classList.add('active');
}

// Update selected question count info
function updateSelectedInfo() {
    if (elements.selectedCount) {
        elements.selectedCount.textContent = state.selectedQuestionCount;
    }
    
    // Calculate estimated time (0.5-1.2 minutes per question)
    const minTime = Math.ceil(state.selectedQuestionCount * 0.5);
    const maxTime = Math.ceil(state.selectedQuestionCount * 1.2);
    if (elements.estimatedTime) {
        elements.estimatedTime.textContent = `${minTime}-${maxTime} ${uiText[state.currentLanguage].minutes}`;
    }
    
    // Update total available questions display
    if (elements.totalQ) {
        const totalQuestions = quizDatabase[state.currentLanguage].length;
        elements.totalQ.textContent = totalQuestions;
    }
}

// View all questions
function viewAllQuestions() {
    const totalQuestions = quizDatabase[state.currentLanguage].length;
    const lang = state.currentLanguage;
    const message = lang === 'ar' 
        ? `هناك ${totalQuestions} سؤال متاح في قاعدة البيانات.\nيمكنك اختيار أي عدد بين 10 و 30 سؤال.`
        : `There are ${totalQuestions} questions available in the database.\nYou can choose any number between 10 and 30 questions.`;
    
    alert(message);
}

// Load user preferences from localStorage
function loadPreferences() {
    // Theme preference
    const savedTheme = localStorage.getItem('flowchartQuizTheme');
    if (savedTheme === 'dark') {
        toggleTheme();
    }
    
    // Language preference
    const savedLang = localStorage.getItem('flowchartQuizLanguage');
    if (savedLang === 'en') {
        toggleLanguage();
    }
    
    // Selected question count
    const savedCount = localStorage.getItem('flowchartQuizCount');
    if (savedCount) {
        const count = parseInt(savedCount);
        if (count >= 10 && count <= 30) {
            state.selectedQuestionCount = count;
            updateSelectedInfo();
            
            // Find and activate corresponding button if exists
            const matchingBtn = Array.from(elements.numberBtns).find(
                btn => parseInt(btn.dataset.number) === count
            );
            if (matchingBtn) {
                elements.numberBtns.forEach(b => b.classList.remove('active'));
                matchingBtn.classList.add('active');
            }
        }
    }
}

// Toggle between dark and light mode
function toggleTheme() {
    state.darkMode = !state.darkMode;
    const body = document.body;
    
    if (state.darkMode) {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        elements.themeText.textContent = uiText[state.currentLanguage].themeLight;
        elements.themeToggle.innerHTML = `<i class="fas fa-sun"></i><span class="theme-text">${uiText[state.currentLanguage].themeLight}</span>`;
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        elements.themeText.textContent = uiText[state.currentLanguage].themeDark;
        elements.themeToggle.innerHTML = `<i class="fas fa-moon"></i><span class="theme-text">${uiText[state.currentLanguage].themeDark}</span>`;
    }
    
    // Save preference
    localStorage.setItem('flowchartQuizTheme', state.darkMode ? 'dark' : 'light');
}

// Toggle between Arabic and English
function toggleLanguage() {
    state.currentLanguage = state.currentLanguage === 'ar' ? 'en' : 'ar';
    
    // Update HTML direction
    document.documentElement.dir = state.currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = state.currentLanguage;
    
    // Update UI text
    updateUIText();
    
    // Update selection screen info
    updateSelectedInfo();
    
    // Reload if quiz is in progress
    if (state.quizStarted && !state.quizCompleted) {
        loadQuestion();
    } else if (state.quizCompleted) {
        showResults();
    }
    
    // Save preference
    localStorage.setItem('flowchartQuizLanguage', state.currentLanguage);
}

// Update all UI text elements
function updateUIText() {
    const lang = state.currentLanguage;
    const ui = uiText[lang];
    
    // Update controls
    if (elements.langText) {
        elements.langText.textContent = ui.language;
    }
    
    // Update UI elements
    if (elements.logoText) {
        elements.logoText.textContent = ui.logo;
    }
    if (elements.quizTitle) {
        elements.quizTitle.textContent = ui.title;
    }
    if (elements.quizSubtitle) {
        elements.quizSubtitle.textContent = ui.subtitle;
    }
    
    // Update buttons
    if (elements.prevBtn) {
        elements.prevBtn.innerHTML = `<i class="fas fa-arrow-left"></i>${ui.previous}`;
    }
    if (elements.nextBtn) {
        elements.nextBtn.innerHTML = `${ui.next}<i class="fas fa-arrow-right"></i>`;
    }
    if (elements.finishBtn) {
        elements.finishBtn.innerHTML = `<i class="fas fa-flag-checkered"></i>${ui.next}`;
    }
    if (elements.restartBtn) {
        elements.restartBtn.innerHTML = `<i class="fas fa-redo"></i>${ui.restart}`;
    }
    if (elements.reviewBtn) {
        elements.reviewBtn.innerHTML = `<i class="fas fa-chart-bar"></i>${ui.review}`;
    }
    if (elements.newQuizBtn) {
        elements.newQuizBtn.innerHTML = `<i class="fas fa-plus-circle"></i>${ui.newQuiz}`;
    }
    if (elements.startQuizBtn) {
        elements.startQuizBtn.innerHTML = `<i class="fas fa-play-circle"></i>${ui.startQuiz}`;
    }
    if (elements.viewQuestionsBtn) {
        elements.viewQuestionsBtn.innerHTML = `<i class="fas fa-list"></i>${ui.viewQuestions}`;
    }
    
    // Update selection screen
    const selectionHeader = document.querySelector('.selection-header h2');
    if (selectionHeader) {
        selectionHeader.textContent = lang === 'ar' ? 'إعدادات الاختبار' : 'Quiz Configuration';
    }
    
    // Update footer
    if (elements.copyright) {
        elements.copyright.textContent = lang === 'ar' ? 
            "© 2025 عبدالرحمن أشرف -- قسم الذكاء الاصطناعي --. جميع الحقوق محفوظة." :
            "© 2025 Abdelrahman Ashraf -- AI DEPT --. All rights reserved.";
    }
    
    const footerHint = document.querySelector('.footer-hint');
    if (footerHint) {
        footerHint.textContent = ui.footerHint;
    }
    
    // Update theme toggle
    if (elements.themeToggle) {
        elements.themeToggle.innerHTML = state.darkMode 
            ? `<i class="fas fa-sun"></i><span class="theme-text">${ui.themeLight}</span>`
            : `<i class="fas fa-moon"></i><span class="theme-text">${ui.themeDark}</span>`;
    }
    
    // Update language toggle
    if (elements.languageToggle) {
        elements.languageToggle.innerHTML = `<i class="fas fa-language"></i><span class="lang-text">${ui.language}</span>`;
    }
    
    // Update explanation title
    const explanationTitle = document.querySelector('.explanation-title span');
    if (explanationTitle) {
        explanationTitle.textContent = ui.explanationTitle;
    }
    
    // Update results title
    const resultsTitle = document.querySelector('.results-title');
    if (resultsTitle) {
        resultsTitle.textContent = ui.resultsTitle;
    }
}

// Start the quiz with selected number of questions
function startQuiz() {
    // First validate the selected count
    if (state.selectedQuestionCount < 10 || state.selectedQuestionCount > 30) {
        const alertMsg = state.currentLanguage === 'ar' ? 
            'الرجاء اختيار عدد أسئلة بين 10 و 30' : 
            'Please select between 10 and 30 questions';
        alert(alertMsg);
        return;
    }
    
    // Save selected count preference
    localStorage.setItem('flowchartQuizCount', state.selectedQuestionCount);
    
    // Generate random questions from database
    generateQuizQuestions();
    
    // Check if we have enough questions
    if (state.quizQuestions.length < state.selectedQuestionCount) {
        const alertMsg = state.currentLanguage === 'ar' ? 
            `ليس لدينا أسئلة كافية. المتاح: ${state.quizQuestions.length}` : 
            `Not enough questions available. Only have: ${state.quizQuestions.length}`;
        alert(alertMsg);
        return;
    }
    
    // Initialize user answers array
    state.userAnswers = new Array(state.quizQuestions.length).fill(null);
    
    // Set quiz state
    state.quizStarted = true;
    state.quizCompleted = false;
    state.currentQuestionIndex = 0;
    state.startTime = new Date();
    
    // Hide selection screen, show question card
    elements.selectionScreen.style.display = 'none';
    elements.questionCard.style.display = 'block';
    elements.resultsContainer.style.display = 'none';
    
    // Load first question
    loadQuestion();
}

// Generate random quiz questions
function generateQuizQuestions() {
    const allQuestions = quizDatabase[state.currentLanguage];
    const totalQuestions = allQuestions.length;
    
    // Check if we're requesting more questions than available
    if (state.selectedQuestionCount > totalQuestions) {
        state.selectedQuestionCount = totalQuestions;
        updateSelectedInfo();
    }
    
    // Create a copy of all questions and shuffle
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    
    // Take the first 'selectedQuestionCount' questions
    state.quizQuestions = shuffled.slice(0, state.selectedQuestionCount);
}

// Load current question
function loadQuestion() {
    // Check if we have questions
    if (state.quizQuestions.length === 0) {
        const alertMsg = state.currentLanguage === 'ar' ? 
            'لا توجد أسئلة متاحة' : 
            'No questions available';
        alert(alertMsg);
        return;
    }
    
    const currentQ = state.quizQuestions[state.currentQuestionIndex];
    const userAnswer = state.userAnswers[state.currentQuestionIndex];
    
    // Update question number and text
    if (elements.qNumber) {
        elements.qNumber.textContent = state.currentQuestionIndex + 1;
    }
    if (elements.totalQuestions) {
        elements.totalQuestions.textContent = state.quizQuestions.length;
    }
    if (elements.totalQuestionsDisplay) {
        elements.totalQuestionsDisplay.textContent = state.quizQuestions.length;
    }
    if (elements.questionText) {
        elements.questionText.textContent = currentQ.question;
    }
    
    // Update progress
    const progress = ((state.currentQuestionIndex + 1) / state.quizQuestions.length) * 100;
    if (elements.progressBar) {
        elements.progressBar.style.width = `${progress}%`;
    }
    if (elements.currentQuestion) {
        elements.currentQuestion.textContent = state.currentQuestionIndex + 1;
    }
    if (elements.progressPercentage) {
        elements.progressPercentage.textContent = `${Math.round(progress)}%`;
    }
    
    // Update question status
    if (elements.questionStatus) {
        const statusEl = elements.questionStatus.querySelector('span');
        if (userAnswer !== null) {
            statusEl.textContent = uiText[state.currentLanguage].answered;
            elements.questionStatus.style.color = 'var(--success-color)';
        } else {
            statusEl.textContent = uiText[state.currentLanguage].notAnswered;
            elements.questionStatus.style.color = 'var(--text-secondary)';
        }
    }
    
    // Clear previous options
    if (elements.optionsContainer) {
        elements.optionsContainer.innerHTML = '';
    }
    
    // Create new options
    currentQ.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option';
        
        // Check if this option was selected by user
        const isSelected = userAnswer === index;
        const isCorrect = index === currentQ.correctAnswer;
        
        if (isSelected) {
            optionEl.classList.add('selected');
            if (userAnswer !== null) {
                optionEl.classList.add(isCorrect ? 'correct' : 'incorrect');
            }
        }
        
        // Add disabled class if user has already answered (in practice mode) or if showing results
        if (userAnswer !== null || state.quizCompleted) {
            optionEl.classList.add('disabled');
        }
        
        optionEl.innerHTML = `
            <div class="option-label">${String.fromCharCode(65 + index)}</div>
            <div class="option-text">${option}</div>
            ${(userAnswer !== null || state.quizCompleted) && isCorrect ? '<div class="option-result"><i class="fas fa-check"></i></div>' : ''}
            ${(userAnswer !== null || state.quizCompleted) && isSelected && !isCorrect ? '<div class="option-result"><i class="fas fa-times"></i></div>' : ''}
        `;
        
        // Add click event only if not answered yet and quiz not completed
        if (userAnswer === null && !state.quizCompleted) {
            optionEl.addEventListener('click', () => selectOption(index));
        }
        
        if (elements.optionsContainer) {
            elements.optionsContainer.appendChild(optionEl);
        }
    });
    
    // Update navigation buttons
    if (elements.prevBtn) {
        elements.prevBtn.disabled = state.currentQuestionIndex === 0;
    }
    
    // Check if this is the last question
    const isLastQuestion = state.currentQuestionIndex === state.quizQuestions.length - 1;
    
    // Always show next button unless it's the last question
    if (elements.nextBtn) {
        elements.nextBtn.style.display = isLastQuestion ? 'none' : 'flex';
    }
    if (elements.finishBtn) {
        elements.finishBtn.style.display = isLastQuestion ? 'flex' : 'none';
    }
    
    // Update finish button text based on quiz mode
    if (state.quizMode === 'exam' && elements.finishBtn) {
        const finishText = state.currentLanguage === 'ar' ? 'إنهاء الاختبار' : 'Finish Quiz';
        elements.finishBtn.textContent = finishText;
    }
    
    // Show/hide feedback and explanation based on quiz mode and answer status
    if (state.quizMode === 'practice' && userAnswer !== null) {
        showFeedback(userAnswer, currentQ.correctAnswer);
        if (elements.explanationText) {
            elements.explanationText.textContent = currentQ.explanation;
        }
        if (elements.explanation) {
            elements.explanation.style.display = 'block';
        }
        if (elements.feedback) {
            elements.feedback.style.display = 'block';
        }
    } else {
        if (elements.feedback) {
            elements.feedback.style.display = 'none';
        }
        if (elements.explanation) {
            elements.explanation.style.display = 'none';
        }
    }
}

// Handle option selection
function selectOption(optionIndex) {
    const currentQ = state.quizQuestions[state.currentQuestionIndex];
    
    // Save user's answer
    state.userAnswers[state.currentQuestionIndex] = optionIndex;
    
    // Update UI to show selected option
    const optionElements = document.querySelectorAll('.option');
    optionElements.forEach((el, index) => {
        el.classList.add('disabled');
        el.classList.remove('selected');
        
        if (index === optionIndex) {
            el.classList.add('selected');
            if (state.quizMode === 'practice') {
                el.classList.add(optionIndex === currentQ.correctAnswer ? 'correct' : 'incorrect');
            }
        }
        
        // In practice mode, show correct answer
        if (state.quizMode === 'practice' && index === currentQ.correctAnswer) {
            el.classList.add('correct');
        }
    });
    
    // Show immediate feedback in practice mode
    if (state.quizMode === 'practice') {
        showFeedback(optionIndex, currentQ.correctAnswer);
        
        // Show explanation
        if (elements.explanationText) {
            elements.explanationText.textContent = currentQ.explanation;
        }
        if (elements.explanation) {
            elements.explanation.style.display = 'block';
        }
    }
    
    // Update question status
    if (elements.questionStatus) {
        const statusEl = elements.questionStatus.querySelector('span');
        statusEl.textContent = uiText[state.currentLanguage].answered;
        elements.questionStatus.style.color = 'var(--success-color)';
    }
    
    // Check if all questions are answered
    checkQuizCompletion();
}

// Show immediate feedback
function showFeedback(userAnswer, correctAnswer) {
    const lang = state.currentLanguage;
    const isCorrect = userAnswer === correctAnswer;
    
    if (elements.feedbackContent) {
        elements.feedbackContent.className = `feedback-content ${isCorrect ? 'correct' : 'incorrect'}`;
        elements.feedbackContent.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <div class="feedback-icon">
                    ${isCorrect ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-times-circle"></i>'}
                </div>
                <div class="feedback-text">
                    ${isCorrect ? uiText[lang].feedbackCorrect : uiText[lang].feedbackIncorrect}
                </div>
            </div>
        `;
        
        elements.feedback.style.display = 'block';
    }
}

// Navigate to previous question
function prevQuestion() {
    if (state.currentQuestionIndex > 0) {
        state.currentQuestionIndex--;
        loadQuestion();
    }
}

// Navigate to next question
function nextQuestion() {
    if (state.currentQuestionIndex < state.quizQuestions.length - 1) {
        state.currentQuestionIndex++;
        loadQuestion();
    }
}

// Check if all questions are answered
function checkQuizCompletion() {
    const unanswered = state.userAnswers.filter(answer => answer === null).length;
    
    if (unanswered === 0) {
        // In exam mode or when all questions answered, enable finish button
        if (state.quizMode === 'exam' && elements.finishBtn) {
            elements.finishBtn.disabled = false;
        } else if (state.currentQuestionIndex === state.quizQuestions.length - 1) {
            // Auto-advance to results after 1 second in practice mode
            setTimeout(() => {
                finishQuiz();
            }, 1000);
        }
    }
}

// Finish the quiz and show results
function finishQuiz() {
    // Check if all questions are answered in exam mode
    if (state.quizMode === 'exam') {
        const unanswered = state.userAnswers.filter(answer => answer === null).length;
        if (unanswered > 0) {
            const confirmMessage = uiText[state.currentLanguage].notAnswered === 'لم تتم الإجابة' ? 
                `لديك ${unanswered} أسئلة لم تتم الإجابة عليها. هل تريد إنهاء الاختبار على أي حال؟` :
                `You have ${unanswered} unanswered questions. Do you want to finish the quiz anyway?`;
            
            if (!confirm(confirmMessage)) {
                return;
            }
        }
    }
    
    state.quizCompleted = true;
    state.endTime = new Date();
    showResults();
}

// Calculate and show results
function showResults() {
    let correct = 0;
    let incorrect = 0;
    let skipped = 0;
    
    // Calculate scores
    state.userAnswers.forEach((answer, index) => {
        if (answer === null) {
            skipped++;
        } else if (answer === state.quizQuestions[index].correctAnswer) {
            correct++;
        } else {
            incorrect++;
        }
    });
    
    // Calculate percentages
    const total = state.quizQuestions.length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const correctPercent = total > 0 ? Math.round((correct / total) * 100) : 0;
    const incorrectPercent = total > 0 ? Math.round((incorrect / total) * 100) : 0;
    const skippedPercent = total > 0 ? Math.round((skipped / total) * 100) : 0;
    
    // Update UI
    if (elements.correctCount) elements.correctCount.textContent = correct;
    if (elements.incorrectCount) elements.incorrectCount.textContent = incorrect;
    if (elements.skippedCount) elements.skippedCount.textContent = skipped;
    if (elements.correctPercentage) elements.correctPercentage.textContent = `${correctPercent}%`;
    if (elements.incorrectPercentage) elements.incorrectPercentage.textContent = `${incorrectPercent}%`;
    if (elements.skippedPercentage) elements.skippedPercentage.textContent = `${skippedPercent}%`;
    if (elements.scoreText) elements.scoreText.textContent = `${percentage}%`;
    if (elements.totalQuestionsResult) elements.totalQuestionsResult.textContent = total;
    
    // Calculate quiz time
    if (state.startTime && state.endTime) {
        const timeDiff = state.endTime - state.startTime;
        const minutes = Math.floor(timeDiff / 60000);
        const seconds = Math.floor((timeDiff % 60000) / 1000);
        if (elements.quizTime) {
            elements.quizTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
    }
    
    // Set performance message
    let performanceIndex;
    if (percentage >= 90) performanceIndex = 0;
    else if (percentage >= 70) performanceIndex = 1;
    else if (percentage >= 50) performanceIndex = 2;
    else if (percentage >= 30) performanceIndex = 3;
    else performanceIndex = 4;
    
    if (elements.scoreMessage) {
        elements.scoreMessage.textContent = uiText[state.currentLanguage].yourScore;
    }
    if (elements.performanceText) {
        elements.performanceText.textContent = uiText[state.currentLanguage].performance[performanceIndex];
    }
    
    // Update score circle
    if (elements.scoreCircle) {
        elements.scoreCircle.style.background = `conic-gradient(
            var(--success-color) 0% ${percentage}%,
            var(--border-color) ${percentage}% 100%
        )`;
    }
    
    // Show results, hide question card
    if (elements.questionCard) {
        elements.questionCard.style.display = 'none';
    }
    if (elements.resultsContainer) {
        elements.resultsContainer.style.display = 'block';
    }
}

// Review answers
function reviewAnswers() {
    state.currentQuestionIndex = 0;
    if (elements.resultsContainer) {
        elements.resultsContainer.style.display = 'none';
    }
    if (elements.questionCard) {
        elements.questionCard.style.display = 'block';
    }
    loadQuestion();
}

// Restart the same quiz
function restartQuiz() {
    state.currentQuestionIndex = 0;
    state.userAnswers = new Array(state.quizQuestions.length).fill(null);
    state.quizCompleted = false;
    state.startTime = new Date();
    
    if (elements.resultsContainer) {
        elements.resultsContainer.style.display = 'none';
    }
    if (elements.questionCard) {
        elements.questionCard.style.display = 'block';
    }
    loadQuestion();
}

// Start a new quiz with different settings
function newQuiz() {
    state.quizStarted = false;
    state.quizCompleted = false;
    state.currentQuestionIndex = 0;
    state.userAnswers = [];
    state.quizQuestions = [];
    
    if (elements.resultsContainer) {
        elements.resultsContainer.style.display = 'none';
    }
    if (elements.questionCard) {
        elements.questionCard.style.display = 'none';
    }
    if (elements.selectionScreen) {
        elements.selectionScreen.style.display = 'block';
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);