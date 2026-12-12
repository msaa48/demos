// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية بدر المستقبل",
  "kind": "أكاديمية",
  "about": "أكاديمية بدر المستقبل — أكاديمية في البلينا. الكورسات والمواد: لغات (عربي، إنجليزي، فرنسي، ألماني)، كمبيوتر، دورات تدريب وتنمية بشرية.",
  "phone": "01111399860",
  "whatsapp": "201111399860",
  "address": "مركز البلينا/ش الشهيد محمد الأمير/امام الكوبري الجديد",
  "facebook": "facebook.com/510593495759948",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01111399860",
    "آخر بوست على الصفحة: 26/08/2023"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية"
    },
    {
      "name": "العنوان",
      "note": "مركز البلينا/ش الشهيد محمد الأمير/امام الكوبري الجديد"
    },
    {
      "name": "التليفون",
      "note": "01111399860"
    },
    {
      "name": "آخر بوست",
      "note": "26/08/2023"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/510593495759948"
    }
  ],
  "courses": [
    {
      "name": "لغات (عربي",
      "facts": [
        "المادة: لغات (عربي",
        "المكان: مركز البلينا/ش الشهيد محمد الأمير/امام الكوبري الجديد",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01111399860"
      ]
    },
    {
      "name": "إنجليزي",
      "facts": [
        "المادة: إنجليزي",
        "المكان: مركز البلينا/ش الشهيد محمد الأمير/امام الكوبري الجديد",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01111399860"
      ]
    },
    {
      "name": "فرنسي",
      "facts": [
        "المادة: فرنسي",
        "المكان: مركز البلينا/ش الشهيد محمد الأمير/امام الكوبري الجديد",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01111399860"
      ]
    },
    {
      "name": "ألماني)",
      "facts": [
        "المادة: ألماني)",
        "المكان: مركز البلينا/ش الشهيد محمد الأمير/امام الكوبري الجديد",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01111399860"
      ]
    },
    {
      "name": "كمبيوتر",
      "facts": [
        "المادة: كمبيوتر",
        "المكان: مركز البلينا/ش الشهيد محمد الأمير/امام الكوبري الجديد",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01111399860"
      ]
    },
    {
      "name": "دورات تدريب وتنمية بشرية",
      "facts": [
        "المادة: دورات تدريب وتنمية بشرية",
        "المكان: مركز البلينا/ش الشهيد محمد الأمير/امام الكوبري الجديد",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01111399860"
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
  "pulseRe": "الأكاديمية|واتساب|ليدرز",
  "vars": {
    "n": "#0e3b34",
    "n2": "#07231e",
    "gd": "#8ee6c8",
    "bg": "#f1f7f5",
    "t": "#173b35",
    "h": "#1d6b5c",
    "g2": "#8ee6c8",
    "lt": "#e6f7f1"
  },
  "keepWm": true,
  "slug": "edu-79",
  "short": "أكاديمية بدر المستقبل",
  "sub": "أكاديمية — البلينا",
  "of": "أكاديمية بدر المستقبل",
  "chips": [
    "لغات (عربي",
    "إنجليزي",
    "فرنسي",
    "ألماني)",
    "كمبيوتر"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap');\nbody{font-family:Tajawal,Cairo,sans-serif;background:#f1f7f5;color:#173b35}\n.nav{background:#0e3b34;box-shadow:none}\n.logo{color:#fff}\n.logo small{color:#8ee6c8}\n.nav a{color:#8ee6c8;font-size:.85rem}\n.hero{margin:10px 10px 0;border-radius:22px;background:linear-gradient(160deg,#0e3b34,#1d6b5c);padding:26px 18px 28px;text-align:center}\n.hero .lg{width:98px;border-radius:26px;background:#fff;padding:9px;box-shadow:0 12px 28px #04231d66;margin-bottom:8px}\n.hero .wm{font-size:2.1rem;background:linear-gradient(#eafff7,#8ee6c8);-webkit-background-clip:text;background-clip:text;color:transparent}\n.hero p{color:#cdeee4}\n.chips span{border-radius:16px;border-color:#8ee6c866;color:#d6f7ee;background:#ffffff10}\n.btn{background:#8ee6c8;color:#08312a;border-radius:14px}\n.btn.o{border-color:#8ee6c8;color:#d6f7ee;border-radius:14px}\nh2.s{border-inline-start:0;padding:0;color:#0e3b34;font-size:1.08rem}\n.pc{background:#fff;color:#173b35;border-radius:18px;box-shadow:0 10px 24px #0e3b3414;padding:16px;border-bottom:4px solid #8ee6c8}\n.pc h3{color:#0e3b34;font-size:1.18rem}\n.pc .tg{color:#4a6f68}\n.pc summary{background:#0e3b34;color:#8ee6c8}\n.pc img{display:none}\n.contact{background:#0e3b34;border-radius:18px}\n.bar{background:#0e3b34}\n.bar .a{background:#8ee6c8;color:#08312a}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية بدر المستقبل ولا معتمد منه.\";font-size:.82rem}\n"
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
