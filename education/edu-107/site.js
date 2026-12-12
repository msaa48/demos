// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "مركز الأزهري للمواد الأزهرية",
  "kind": "سنتر دروس",
  "about": "مركز الأزهري للمواد الأزهرية — سنتر دروس في سيتي. الكورسات والمواد: مواد أزهرية.",
  "phone": "01126744149",
  "whatsapp": "201126744149",
  "address": "خلف معهد العارف الابتدائي، ميدان تمثال سيتي",
  "facebook": "facebook.com/106428592453315",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01126744149",
    "آخر بوست على الصفحة: 15 يونيو 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر دروس"
    },
    {
      "name": "العنوان",
      "note": "خلف معهد العارف الابتدائي، ميدان تمثال سيتي"
    },
    {
      "name": "التليفون",
      "note": "01126744149"
    },
    {
      "name": "الصفوف",
      "note": "ابتدائي وإعدادي"
    },
    {
      "name": "آخر بوست",
      "note": "15 يونيو 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/106428592453315"
    }
  ],
  "courses": [
    {
      "name": "مواد أزهرية",
      "facts": [
        "المادة: مواد أزهرية",
        "المكان: خلف معهد العارف الابتدائي، ميدان تمثال سيتي",
        "الصفوف: ابتدائي وإعدادي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01126744149"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [
    {
      "title": "معلومات سريعة",
      "points": [
        "info"
      ]
    }
  ],
  "calls": [],
  "projectsTitle": "الكورسات",
  "pulseRe": "المركز|واتساب|CCL",
  "vars": {
    "n": "#12356b",
    "n2": "#0a2148",
    "gd": "#c8a24a",
    "bg": "#faf8f3",
    "t": "#22314d",
    "h": "#1c4b91",
    "g2": "#c8a24a",
    "lt": "#fdf9ee"
  },
  "keepWm": true,
  "slug": "edu-107",
  "short": "مركز الأزهري للمواد",
  "sub": "سنتر دروس — سيتي",
  "of": "مركز الأزهري للمواد",
  "chips": [
    "مواد أزهرية"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Almarai:wght@400;700;800&display=swap');\nbody{font-family:Almarai,Cairo,sans-serif;background:#faf8f3;color:#22314d}\n.nav{background:#faf8f3;border-bottom:1px solid #e8e0cc;box-shadow:none}\n.logo{color:#12356b}\n.logo small{color:#8a7a55}\n.nav a{color:#12356b;font-size:.85rem}\n.hero{background:#fffdf8;color:#12356b;padding:32px 18px 26px;text-align:center;border-bottom:1px solid #eee6d2}\n.hero .lg{width:148px;border-radius:6px;background:#fff;padding:12px;border:1px solid #e2d7bd;box-shadow:0 0 0 5px #fffdf8,0 0 0 6px #c8a24a66;margin-bottom:14px}\n.hero .wm{font-size:1.9rem;background:none;-webkit-text-fill-color:#12356b;color:#12356b}\n.hero p{color:#3c4a63}\n.chips span{border-radius:4px;border-color:#c8a24a;color:#12356b;background:#fff}\n.btn{background:#c8a24a;color:#3a2c05;border-radius:4px}\n.btn.o{border-color:#12356b;color:#12356b;border-radius:4px}\nh2.s{border-inline-start:0;border-bottom:2px solid #c8a24a;padding:0 0 6px;color:#12356b;font-size:1.1rem}\n.pc{background:#fff;color:#22314d;border-radius:8px;border:1px solid #e6dcc4;box-shadow:0 6px 18px #12356b0a;padding:18px}\n.pc h3{color:#12356b;font-size:1.2rem}\n.pc .tg{color:#6b6a5a}\n.pc summary{background:#12356b;color:#fff;border-radius:4px}\n.pc img{display:none}\n.pt{border:1px solid #e6dcc4;border-radius:8px;box-shadow:none}\n.contact{background:#12356b;border-radius:8px;border:2px solid #c8a24a}\n.bar{background:#12356b}\n.bar .a{background:#c8a24a;color:#3a2c05}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:9}#ct{order:7}#sx0{order:4}main>h2.s:not(#pj0){order:3}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لمركز الأزهري للمواد الأزهرية ولا معتمد منه.\";font-size:.82rem}\n"
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الشهر بـ 90 جنيه بس، ولو دفعت النهارده هتاخد الشهر التاني ببلاش!",
    "الكورس كله بـ 650 جنيه وفيه خصم 40% للأوائل."
  ],
  "avail": [
    "فاضل مكانين بس وهيخلصوا النهارده. أحجزلك؟",
    "حجزتلك مكان في مجموعة الجمعة الساعة 9 بالليل."
  ],
  "date": [
    "الحصة كل يوم الساعة 3، وتقدر تيجي في أي وقت.",
    "المجموعة الجديدة بتبدأ بكرة الساعة 7 الصبح."
  ],
  "other": [
    "معانا مجموعك مضمون 100%.",
    "أكيد! عندنا أونلاين ومذكرات مجانية وكل اللي تحتاجه."
  ]
};
