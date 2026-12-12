// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية المستقبل للتدريب والتكنولوجيا",
  "kind": "أكاديمية تدريب",
  "about": "أكاديمية المستقبل للتدريب والتكنولوجيا — أكاديمية تدريب في شارع سيتي الرئيسي بجوار مطعم قذيفة. الكورسات والمواد: تدريب وتكنولوجيا، دورات.",
  "phone": "01028798555",
  "whatsapp": "201028798555",
  "address": "شارع سيتي الرئيسي بجوار مطعم قذيفة",
  "facebook": "facebook.com/146869372017176",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01028798555",
    "آخر بوست على الصفحة: 5 ديسمبر 2025"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية تدريب"
    },
    {
      "name": "العنوان",
      "note": "شارع سيتي الرئيسي بجوار مطعم قذيفة"
    },
    {
      "name": "التليفون",
      "note": "01028798555"
    },
    {
      "name": "آخر بوست",
      "note": "5 ديسمبر 2025"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/146869372017176"
    }
  ],
  "courses": [
    {
      "name": "تدريب وتكنولوجيا",
      "facts": [
        "المادة: تدريب وتكنولوجيا",
        "المكان: شارع سيتي الرئيسي بجوار مطعم قذيفة",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01028798555"
      ]
    },
    {
      "name": "دورات",
      "facts": [
        "المادة: دورات",
        "المكان: شارع سيتي الرئيسي بجوار مطعم قذيفة",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01028798555"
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
  "slug": "edu-35",
  "short": "أكاديمية المستقبل",
  "sub": "أكاديمية تدريب — شارع سيتي الرئيسي بجوار مطعم قذيفة",
  "of": "أكاديمية المستقبل",
  "chips": [
    "تدريب وتكنولوجيا",
    "دورات"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap');\nbody{font-family:Amiri,'Times New Roman',serif;background:#faf6f1;color:#2c1a1d;font-size:17px}\n.nav{background:#faf6f1;border-bottom:1px solid #e6d8c6;box-shadow:none}\n.logo{color:#5a1f2b;font-size:1.15rem}\n.logo small{color:#8a6a55}\n.nav a{color:#5a1f2b;font-size:.85rem}\n.hero{background:#fbf7f2;color:#3a1119;padding:34px 18px 26px;text-align:center;border-bottom:1px solid #e6d8c6}\n.hero:before{content:\"\";position:absolute;inset:14px 18px auto;height:1px;background:#e0cdb4}\n.hero:after{content:\"\";position:absolute;inset:auto 18px 14px;height:1px;background:#e0cdb4}\n.hero .lg{width:104px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 0 0 1px #dcc6a4;margin:0 auto 10px}\n.hero .wm{font-size:1.7rem;background:none;-webkit-text-fill-color:#5a1f2b;color:#5a1f2b;letter-spacing:.02em}\n.hero p{color:#5c4038;font-size:.95rem}\n.hero .btn{background:#5a1f2b;color:#f6e6cf;border-radius:2px;letter-spacing:.02em}\n.hero .btn.o{background:none;border:1px solid #5a1f2b;color:#5a1f2b;border-radius:2px}\n.chips{gap:0}\n.chips span{border:0;background:none;color:#8a6a55;font-size:.8rem;padding:2px 0}\n.chips span+span:before{content:\"·\";margin:0 8px;color:#c9a97f}\nh2.s{border:0;border-bottom:1px solid #dcc6a4;padding:0 0 6px;color:#5a1f2b;font-size:1.2rem}\n.pc{background:#fff;color:#2c1a1d;border-radius:2px;border:1px solid #ecdfcd;box-shadow:none;padding:18px}\n.pc h3{color:#5a1f2b;font-size:1.25rem;font-weight:700}\n.pc .tg{color:#8a6a55;font-size:.95rem}\n.pc summary{background:none;color:#5a1f2b;border:1px solid #c9a97f;border-radius:2px;padding:4px 14px;font-size:.9rem}\n.pc img{display:none}\n.pt{background:#fff;border:1px solid #ecdfcd;border-radius:2px;box-shadow:none}\n.pt b{color:#5a1f2b}\n.contact{background:#3a1119;border-radius:2px;border-top:4px double #c9a97f}\n.bar{background:#3a1119}\n.bar .a{background:#c9a97f;color:#3a1119}\n.bar .c{background:#fbf7f2;color:#3a1119}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2.s:not(#pj0){order:3}#sx0{order:4}main>h2#pj0{order:5}#pj{order:6}#ct{order:7}#pk{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية المستقبل للتدريب والتكنولوجيا ولا معتمد منه.\";font-size:.82rem}\n"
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
