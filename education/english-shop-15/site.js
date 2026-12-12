// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "English shop",
  "kind": "مركز لغات",
  "about": "English shop — مركز لغات في ش محمد جمال الدين، الجمهورية، أمام بيت الرحمة. الكورسات والمواد: إنجليزي، منحة إنجليزي وبرمجة للأطفال.",
  "phone": "01503603232",
  "whatsapp": "201503603232",
  "address": "شارع محمد جمال الدين، الجمهورية، أمام بيت الرحمة",
  "facebook": "facebook.com/105200731992983",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01503603232",
    "آخر بوست على الصفحة: 10 مايو 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "مركز لغات"
    },
    {
      "name": "العنوان",
      "note": "شارع محمد جمال الدين، الجمهورية، أمام بيت الرحمة"
    },
    {
      "name": "التليفون",
      "note": "01503603232 — 01112991281"
    },
    {
      "name": "آخر بوست",
      "note": "10 مايو 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/105200731992983"
    }
  ],
  "courses": [
    {
      "name": "إنجليزي",
      "facts": [
        "المادة: إنجليزي",
        "المكان: شارع محمد جمال الدين، الجمهورية، أمام بيت الرحمة",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01503603232"
      ]
    },
    {
      "name": "منحة إنجليزي وبرمجة للأطفال",
      "facts": [
        "المادة: منحة إنجليزي وبرمجة للأطفال",
        "المكان: شارع محمد جمال الدين، الجمهورية، أمام بيت الرحمة",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01503603232"
      ]
    }
  ],
  "phone2": "01112991281",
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
  "slug": "english-shop-15",
  "short": "English shop",
  "sub": "مركز لغات — ش محمد جمال الدين، الجمهورية، أمام بيت الرحمة",
  "of": "English shop",
  "chips": [
    "إنجليزي",
    "منحة إنجليزي وبرمجة "
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap');\nbody{font-family:Amiri,'Times New Roman',serif;background:#faf6f1;color:#2c1a1d;font-size:17px}\n.nav{background:#faf6f1;border-bottom:1px solid #e6d8c6;box-shadow:none}\n.logo{color:#5a1f2b;font-size:1.15rem}\n.logo small{color:#8a6a55}\n.nav a{color:#5a1f2b;font-size:.85rem}\n.hero{background:#fbf7f2;color:#3a1119;padding:34px 18px 26px;text-align:center;border-bottom:1px solid #e6d8c6}\n.hero:before{content:\"\";position:absolute;inset:14px 18px auto;height:1px;background:#e0cdb4}\n.hero:after{content:\"\";position:absolute;inset:auto 18px 14px;height:1px;background:#e0cdb4}\n.hero .lg{width:104px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 0 0 1px #dcc6a4;margin:0 auto 10px}\n.hero .wm{font-size:1.7rem;background:none;-webkit-text-fill-color:#5a1f2b;color:#5a1f2b;letter-spacing:.02em}\n.hero p{color:#5c4038;font-size:.95rem}\n.hero .btn{background:#5a1f2b;color:#f6e6cf;border-radius:2px;letter-spacing:.02em}\n.hero .btn.o{background:none;border:1px solid #5a1f2b;color:#5a1f2b;border-radius:2px}\n.chips{gap:0}\n.chips span{border:0;background:none;color:#8a6a55;font-size:.8rem;padding:2px 0}\n.chips span+span:before{content:\"·\";margin:0 8px;color:#c9a97f}\nh2.s{border:0;border-bottom:1px solid #dcc6a4;padding:0 0 6px;color:#5a1f2b;font-size:1.2rem}\n.pc{background:#fff;color:#2c1a1d;border-radius:2px;border:1px solid #ecdfcd;box-shadow:none;padding:18px}\n.pc h3{color:#5a1f2b;font-size:1.25rem;font-weight:700}\n.pc .tg{color:#8a6a55;font-size:.95rem}\n.pc summary{background:none;color:#5a1f2b;border:1px solid #c9a97f;border-radius:2px;padding:4px 14px;font-size:.9rem}\n.pc img{display:none}\n.pt{background:#fff;border:1px solid #ecdfcd;border-radius:2px;box-shadow:none}\n.pt b{color:#5a1f2b}\n.contact{background:#3a1119;border-radius:2px;border-top:4px double #c9a97f}\n.bar{background:#3a1119}\n.bar .a{background:#c9a97f;color:#3a1119}\n.bar .c{background:#fbf7f2;color:#3a1119}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2.s:not(#pj0){order:3}#sx0{order:4}main>h2#pj0{order:5}#pj{order:6}#ct{order:7}#pk{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لـ English shop ولا معتمد منه.\";font-size:.82rem}\n"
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
