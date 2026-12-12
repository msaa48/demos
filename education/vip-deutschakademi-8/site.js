// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "ViP-DeutschAkademie",
  "kind": "أكاديمية لغات (ألماني)",
  "about": "ViP-DeutschAkademie — أكاديمية لغات (ألماني) في شارع 15، أول الزهراء خلف مستشفى المعلمين. الكورسات والمواد: ألماني من A1 لـ B2، محادثة، تأهيل لامتحانات جوته.",
  "phone": "01143826680",
  "whatsapp": "201143826680",
  "address": "شارع 15، أول الزهراء خلف مستشفى المعلمين",
  "facebook": "facebook.com/267149969822161",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01143826680",
    "آخر بوست على الصفحة: 8 نوفمبر 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية لغات (ألماني)"
    },
    {
      "name": "العنوان",
      "note": "شارع 15، أول الزهراء خلف مستشفى المعلمين"
    },
    {
      "name": "التليفون",
      "note": "01143826680 — 01008664973"
    },
    {
      "name": "آخر بوست",
      "note": "8 نوفمبر 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/267149969822161"
    }
  ],
  "courses": [
    {
      "name": "ألماني من A1 لـ B2",
      "facts": [
        "المادة: ألماني من A1 لـ B2",
        "المكان: شارع 15، أول الزهراء خلف مستشفى المعلمين",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01143826680"
      ]
    },
    {
      "name": "محادثة",
      "facts": [
        "المادة: محادثة",
        "المكان: شارع 15، أول الزهراء خلف مستشفى المعلمين",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01143826680"
      ]
    },
    {
      "name": "تأهيل لامتحانات جوته",
      "facts": [
        "المادة: تأهيل لامتحانات جوته",
        "المكان: شارع 15، أول الزهراء خلف مستشفى المعلمين",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01143826680"
      ]
    }
  ],
  "phone2": "01008664973",
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [
    {
      "title": "بيانات الأكاديمية",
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
  "slug": "vip-deutschakademi-8",
  "short": "ViP-DeutschAkademie",
  "sub": "أكاديمية لغات (ألماني) — شارع 15، أول الزهراء خلف مستشفى المعلمين",
  "of": "ViP-DeutschAkademie",
  "chips": [
    "ألماني من A1 لـ B2",
    "محادثة",
    "تأهيل لامتحانات جوته"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700&display=swap');\nbody{font-family:'Noto Kufi Arabic',Cairo,sans-serif;background:#eef3f8;color:#16283a;font-size:15px;line-height:1.85}\n.nav{background:#071626;border-bottom:1px solid #29b6f633;box-shadow:none}\n.logo{color:#e6f6ff;font-size:.98rem}\n.logo small{color:#29b6f6}\n.nav a{color:#9fd8f5;font-size:.8rem}\n.hero{background:#0a1e33;background-image:linear-gradient(#29b6f60f 1px,transparent 1px),linear-gradient(90deg,#29b6f60f 1px,transparent 1px);background-size:26px 26px;padding:26px 18px 30px;text-align:start}\n.hero .lg{width:86px;border-radius:14px;background:#fff;padding:7px;margin:0 0 12px;box-shadow:0 10px 24px #0006}\n.hero .wm{font-size:1.5rem;background:none;-webkit-text-fill-color:#fff;color:#fff;font-weight:700}\n.hero p{color:#b9d7ea;font-size:.88rem}\n.chips{justify-content:flex-start}\n.chips span{border-radius:6px;border-color:#29b6f655;color:#9fe6ff;background:#29b6f60f;font-size:.76rem}\n.hero .btn{border-radius:8px}\n.btn.o{border-color:#29b6f6;color:#9fe6ff}\nh2.s{color:#0a1e33;border:0;padding:0;font-size:1.02rem}\nh2.s:before{content:\"// \";color:#29b6f6}\n.pc{background:#0a1e33;color:#d8ecf7;border-radius:14px;box-shadow:0 10px 24px #07162626;padding:16px}\n.pc h3{color:#29b6f6;font-size:1.12rem}\n.pc .tg{color:#b9d7ea}\n.pc summary{background:#29b6f6;color:#04222f}\n.pc ul{color:#c6dfef}\n.pc img{display:none}\n.pt{background:#fff;border-inline-start:4px solid #29b6f6;border-radius:8px;box-shadow:none}\n.contact{background:#0a1e33;border-radius:14px}\n.bar{background:#071626}\n.bar .a{background:#29b6f6;color:#04222f}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2.s:not(#pj0){order:1}#sx0{order:2}main>h2#pj0{order:3}#pj{order:4}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لـ ViP-DeutschAkademie ولا معتمد منه.\";font-size:.82rem}\n"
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
