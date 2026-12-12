// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "مركز تدريب المصطفي للغات والحاسب الالى طما حلقة السمك فوق العصارة",
  "kind": "سنتر",
  "about": "مركز تدريب المصطفي للغات والحاسب الالى طما حلقة السمك فوق العصارة — سنتر في طما. الكورسات والمواد: لغات وكمبيوتر + رياضيات ثانوي.",
  "phone": "01026089688",
  "whatsapp": "201026089688",
  "address": "طما حلقة السمك فوق العصارة على الناصية",
  "facebook": "facebook.com/478610712898839",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01026089688",
    "آخر بوست على الصفحة: 15/08/2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر"
    },
    {
      "name": "العنوان",
      "note": "طما حلقة السمك فوق العصارة على الناصية"
    },
    {
      "name": "التليفون",
      "note": "01026089688 — 01028608333"
    },
    {
      "name": "آخر بوست",
      "note": "15/08/2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/478610712898839"
    }
  ],
  "courses": [
    {
      "name": "لغات وكمبيوتر + رياضيات ثانوي",
      "facts": [
        "المادة: لغات وكمبيوتر + رياضيات ثانوي",
        "المكان: طما حلقة السمك فوق العصارة على الناصية",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01026089688"
      ]
    }
  ],
  "phone2": "01028608333",
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [
    {
      "title": "بيانات المعهد",
      "points": [
        "info"
      ]
    }
  ],
  "calls": [],
  "projectsTitle": "الأقسام",
  "pulseRe": "المعهد|واتساب|BCCIT",
  "vars": {
    "n": "#0a1e33",
    "n2": "#071626",
    "gd": "#29b6f6",
    "bg": "#eef3f8",
    "t": "#16283a",
    "h": "#14496b",
    "g2": "#29b6f6",
    "lt": "#e4f4fd"
  },
  "keepWm": true,
  "slug": "edu-45",
  "short": "مركز تدريب المصطفي",
  "sub": "سنتر — طما",
  "of": "مركز تدريب المصطفي",
  "chips": [
    "لغات وكمبيوتر + رياض"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700&display=swap');\nbody{font-family:'Noto Kufi Arabic',Cairo,sans-serif;background:#eef3f8;color:#16283a;font-size:15px;line-height:1.85}\n.nav{background:#071626;border-bottom:1px solid #29b6f633;box-shadow:none}\n.logo{color:#e6f6ff;font-size:.98rem}\n.logo small{color:#29b6f6}\n.nav a{color:#9fd8f5;font-size:.8rem}\n.hero{background:#0a1e33;background-image:linear-gradient(#29b6f60f 1px,transparent 1px),linear-gradient(90deg,#29b6f60f 1px,transparent 1px);background-size:26px 26px;padding:26px 18px 30px;text-align:start}\n.hero .lg{width:86px;border-radius:14px;background:#fff;padding:7px;margin:0 0 12px;box-shadow:0 10px 24px #0006}\n.hero .wm{font-size:1.5rem;background:none;-webkit-text-fill-color:#fff;color:#fff;font-weight:700}\n.hero p{color:#b9d7ea;font-size:.88rem}\n.chips{justify-content:flex-start}\n.chips span{border-radius:6px;border-color:#29b6f655;color:#9fe6ff;background:#29b6f60f;font-size:.76rem}\n.hero .btn{border-radius:8px}\n.btn.o{border-color:#29b6f6;color:#9fe6ff}\nh2.s{color:#0a1e33;border:0;padding:0;font-size:1.02rem}\nh2.s:before{content:\"// \";color:#29b6f6}\n.pc{background:#0a1e33;color:#d8ecf7;border-radius:14px;box-shadow:0 10px 24px #07162626;padding:16px}\n.pc h3{color:#29b6f6;font-size:1.12rem}\n.pc .tg{color:#b9d7ea}\n.pc summary{background:#29b6f6;color:#04222f}\n.pc ul{color:#c6dfef}\n.pc img{display:none}\n.pt{background:#fff;border-inline-start:4px solid #29b6f6;border-radius:8px;box-shadow:none}\n.contact{background:#0a1e33;border-radius:14px}\n.bar{background:#071626}\n.bar .a{background:#29b6f6;color:#04222f}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2.s:not(#pj0){order:1}#sx0{order:2}main>h2#pj0{order:3}#pj{order:4}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لمركز تدريب المصطفي للغات والحاسب الالى طما حلقة السمك فوق العصارة ولا معتمد منه.\";font-size:.82rem}\n"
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
