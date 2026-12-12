// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "سنتر الريحان التعليمى",
  "kind": "سنتر دروس",
  "about": "سنتر الريحان التعليمى في الشرق بسوهاج، بيدرّس كل المواد (عام وخاص وأزهري) لابتدائي وإعدادي وثانوي.",
  "phone": "01271312922",
  "phone2": "01094883233",
  "whatsapp": "201094883233",
  "address": "الشرق، كازانوفا، شارع علي بن أبي طالب",
  "facebook": "facebook.com/102368877963062",
  "preparedBy": "محمد",
  "notes": [
    "الواتساب الرسمي على الصفحة: 01094883233، والتليفون: 01271312922",
    "الأسعار والمواعيد مش منشورة على صفحة السنتر",
    "آخر بوست على صفحة السنتر: 22 أكتوبر 2026"
  ],
  "courses": [
    {
      "name": "كل المواد — عام",
      "tagline": "ابتدائي وإعدادي وثانوي",
      "facts": [
        "المسار: مواد العام",
        "الصفوف: ابتدائي وإعدادي وثانوي",
        "المكان: الشرق، كازانوفا، شارع علي بن أبي طالب",
        "الأسعار والمواعيد: مش منشورة على صفحة السنتر — اسأل السنتر على 01271312922"
      ]
    },
    {
      "name": "كل المواد — خاص",
      "tagline": "ابتدائي وإعدادي وثانوي",
      "facts": [
        "المسار: مواد الخاص",
        "الصفوف: ابتدائي وإعدادي وثانوي",
        "المكان: الشرق، كازانوفا، شارع علي بن أبي طالب",
        "الأسعار والمواعيد: مش منشورة على صفحة السنتر — اسأل السنتر على 01271312922"
      ]
    },
    {
      "name": "كل المواد — أزهري",
      "tagline": "ابتدائي وإعدادي وثانوي",
      "facts": [
        "المسار: مواد الأزهر",
        "الصفوف: ابتدائي وإعدادي وثانوي",
        "المكان: الشرق، كازانوفا، شارع علي بن أبي طالب",
        "الأسعار والمواعيد: مش منشورة على صفحة السنتر — اسأل السنتر على 01271312922"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "slug": "rehan",
  "short": "الريحان",
  "sub": "سنتر تعليمي — الشرق، سوهاج",
  "chips": [
    "ابتدائي",
    "إعدادي",
    "ثانوي",
    "عام",
    "خاص",
    "أزهري"
  ],
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01094883233",
      "phone": "whatsapp"
    }
  ],
  "projectsTitle": "المواد",
  "of": "سنتر الريحان",
  "pulseRe": "السنتر|واتساب|الريحان",
  "vars": {
    "n": "#5b2a86",
    "n2": "#35134f",
    "gd": "#f2a83b",
    "bg": "#fbf6ff",
    "t": "#2b1244",
    "h": "#8b5fbf",
    "g2": "#f2a83b",
    "lt": "#f6ecff"
  },
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "keepWm": true,
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=El+Messiri:wght@400;600;700&display=swap');\nbody{font-family:'El Messiri',Cairo,sans-serif;background:#fbf6ff;color:#2b1244}\n.nav{background:#fff;border-bottom:1px solid #efe3ff}\n.logo{color:#5b2a86}\n.logo small{color:#8a6aa8}\n.nav a{color:#5b2a86}\n.hero{background:radial-gradient(circle at 50% 0,#f3e6ff 0%,#fff 72%);color:#2b1244;text-align:center;padding:26px 18px 30px;border-bottom:1px solid #f0e4ff}\n.hero .lg{width:120px;border-radius:50%;background:#fff;padding:10px;box-shadow:0 10px 30px #5b2a8633;margin-bottom:8px;animation:none}\n.hero .wm{position:absolute;top:2px;left:0;right:0;font-size:2.6rem;background:none;-webkit-text-fill-color:#5b2a86;color:#5b2a86;opacity:.09;font-weight:700}\n.hero p{color:#4a3560}\n.chips span{border-color:#dcc6f5;color:#5b2a86;background:#fff}\n.btn{background:#5b2a86;color:#fff;border-radius:12px}\n.btn.o{border-color:#5b2a86;color:#5b2a86;background:#fff}\n.pc{background:#fff;color:#2b1244;border-radius:20px;box-shadow:0 8px 24px #5b2a8614;border-top:5px solid #f2a83b}\n.pc h3{color:#5b2a86}\n.pc .tg{color:#6b4a86}\n.pc summary{background:#f2a83b;color:#3a2200}\n.pc img{display:none}\nh2.s{color:#5b2a86;border-inline-start-color:#f2a83b}\n.pt{border:1px solid #efe3ff;box-shadow:0 4px 14px #5b2a860d}\n.contact{background:#5b2a86;border-radius:20px}\n.bar{background:#fff;box-shadow:0 -4px 20px #5b2a8622}\n.bar .c{background:#5b2a86;color:#fff}\n.bar .a{background:#f2a83b;color:#3a2200}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:9}#ct{order:7}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لسنتر الريحان التعليمي ولا معتمد منه.\";font-size:.82rem}\n"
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
