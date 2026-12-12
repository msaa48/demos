// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "سنتر المتفوقين بسوهاج - رحله القمه",
  "kind": "سنتر",
  "about": "سنتر المتفوقين بسوهاج - رحله القمه — سنتر في أخميم. الكورسات والمواد: جميع المواد + أنشطة رياضية — ابتدائي/إعدادي/ثانوي.",
  "phone": "01155351728",
  "whatsapp": "201155351728",
  "address": "أخميم",
  "facebook": "facebook.com/109181763826441",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01155351728",
    "آخر بوست على الصفحة: 30/05/2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر"
    },
    {
      "name": "العنوان",
      "note": "أخميم"
    },
    {
      "name": "التليفون",
      "note": "01155351728"
    },
    {
      "name": "آخر بوست",
      "note": "30/05/2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/109181763826441"
    }
  ],
  "courses": [
    {
      "name": "جميع المواد + أنشطة رياضية",
      "facts": [
        "المادة: جميع المواد + أنشطة رياضية",
        "المكان: أخميم",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01155351728"
      ]
    },
    {
      "name": "ابتدائي",
      "facts": [
        "المادة: ابتدائي",
        "المكان: أخميم",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01155351728"
      ]
    },
    {
      "name": "إعدادي",
      "facts": [
        "المادة: إعدادي",
        "المكان: أخميم",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01155351728"
      ]
    },
    {
      "name": "ثانوي",
      "facts": [
        "المادة: ثانوي",
        "المكان: أخميم",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01155351728"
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
  "projectsTitle": "البرامج",
  "pulseRe": "الأكاديمية|واتساب|ألمان",
  "vars": {
    "n": "#5a1f2b",
    "n2": "#3a1119",
    "gd": "#e8c07d",
    "bg": "#faf6f1",
    "t": "#2c1a1d",
    "h": "#7d3243",
    "g2": "#e8c07d",
    "lt": "#f6ece3"
  },
  "keepWm": true,
  "slug": "edu-54",
  "short": "سنتر المتفوقين بسوهاج",
  "sub": "سنتر — أخميم",
  "of": "سنتر المتفوقين بسوهاج",
  "chips": [
    "جميع المواد + أنشطة ",
    "ابتدائي",
    "إعدادي",
    "ثانوي"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap');\nbody{font-family:Amiri,'Times New Roman',serif;background:#faf6f1;color:#2c1a1d;font-size:17px}\n.nav{background:#faf6f1;border-bottom:1px solid #e6d8c6;box-shadow:none}\n.logo{color:#5a1f2b;font-size:1.15rem}\n.logo small{color:#8a6a55}\n.nav a{color:#5a1f2b;font-size:.85rem}\n.hero{background:#fbf7f2;color:#3a1119;padding:34px 18px 26px;text-align:center;border-bottom:1px solid #e6d8c6}\n.hero:before{content:\"\";position:absolute;inset:14px 18px auto;height:1px;background:#e0cdb4}\n.hero:after{content:\"\";position:absolute;inset:auto 18px 14px;height:1px;background:#e0cdb4}\n.hero .lg{width:104px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 0 0 1px #dcc6a4;margin:0 auto 10px}\n.hero .wm{font-size:1.7rem;background:none;-webkit-text-fill-color:#5a1f2b;color:#5a1f2b;letter-spacing:.02em}\n.hero p{color:#5c4038;font-size:.95rem}\n.hero .btn{background:#5a1f2b;color:#f6e6cf;border-radius:2px;letter-spacing:.02em}\n.hero .btn.o{background:none;border:1px solid #5a1f2b;color:#5a1f2b;border-radius:2px}\n.chips{gap:0}\n.chips span{border:0;background:none;color:#8a6a55;font-size:.8rem;padding:2px 0}\n.chips span+span:before{content:\"·\";margin:0 8px;color:#c9a97f}\nh2.s{border:0;border-bottom:1px solid #dcc6a4;padding:0 0 6px;color:#5a1f2b;font-size:1.2rem}\n.pc{background:#fff;color:#2c1a1d;border-radius:2px;border:1px solid #ecdfcd;box-shadow:none;padding:18px}\n.pc h3{color:#5a1f2b;font-size:1.25rem;font-weight:700}\n.pc .tg{color:#8a6a55;font-size:.95rem}\n.pc summary{background:none;color:#5a1f2b;border:1px solid #c9a97f;border-radius:2px;padding:4px 14px;font-size:.9rem}\n.pc img{display:none}\n.pt{background:#fff;border:1px solid #ecdfcd;border-radius:2px;box-shadow:none}\n.pt b{color:#5a1f2b}\n.contact{background:#3a1119;border-radius:2px;border-top:4px double #c9a97f}\n.bar{background:#3a1119}\n.bar .a{background:#c9a97f;color:#3a1119}\n.bar .c{background:#fbf7f2;color:#3a1119}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2.s:not(#pj0){order:3}#sx0{order:4}main>h2#pj0{order:5}#pj{order:6}#ct{order:7}#pk{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لسنتر المتفوقين بسوهاج - رحله القمه ولا معتمد منه.\";font-size:.82rem}\n"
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
