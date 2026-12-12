// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "مركز جينا للتدريب",
  "kind": "سنتر دروس",
  "about": "مركز جينا للتدريب — سنتر دروس في سوهاج. الكورسات والمواد: كل المواد + تدريب مهني.",
  "phone": "01207371157",
  "whatsapp": "201207371157",
  "address": "سوهاج",
  "facebook": "facebook.com/186595407862077",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01207371157",
    "آخر بوست على الصفحة: 12 مارس 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر دروس"
    },
    {
      "name": "العنوان",
      "note": "سوهاج"
    },
    {
      "name": "التليفون",
      "note": "01207371157"
    },
    {
      "name": "الصفوف",
      "note": "كل المراحل"
    },
    {
      "name": "آخر بوست",
      "note": "12 مارس 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/186595407862077"
    }
  ],
  "courses": [
    {
      "name": "كل المواد + تدريب مهني",
      "facts": [
        "المادة: كل المواد + تدريب مهني",
        "المكان: سوهاج",
        "الصفوف: كل المراحل",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01207371157"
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
  "slug": "edu-109",
  "short": "مركز جينا للتدريب",
  "sub": "سنتر دروس — سوهاج",
  "of": "مركز جينا للتدريب",
  "chips": [
    "كل المواد + تدريب مه"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap');\nbody{font-family:Tajawal,Cairo,sans-serif;background:#f1f7f5;color:#173b35}\n.nav{background:#0e3b34;box-shadow:none}\n.logo{color:#fff}\n.logo small{color:#8ee6c8}\n.nav a{color:#8ee6c8;font-size:.85rem}\n.hero{margin:10px 10px 0;border-radius:22px;background:linear-gradient(160deg,#0e3b34,#1d6b5c);padding:26px 18px 28px;text-align:center}\n.hero .lg{width:98px;border-radius:26px;background:#fff;padding:9px;box-shadow:0 12px 28px #04231d66;margin-bottom:8px}\n.hero .wm{font-size:2.1rem;background:linear-gradient(#eafff7,#8ee6c8);-webkit-background-clip:text;background-clip:text;color:transparent}\n.hero p{color:#cdeee4}\n.chips span{border-radius:16px;border-color:#8ee6c866;color:#d6f7ee;background:#ffffff10}\n.btn{background:#8ee6c8;color:#08312a;border-radius:14px}\n.btn.o{border-color:#8ee6c8;color:#d6f7ee;border-radius:14px}\nh2.s{border-inline-start:0;padding:0;color:#0e3b34;font-size:1.08rem}\n.pc{background:#fff;color:#173b35;border-radius:18px;box-shadow:0 10px 24px #0e3b3414;padding:16px;border-bottom:4px solid #8ee6c8}\n.pc h3{color:#0e3b34;font-size:1.18rem}\n.pc .tg{color:#4a6f68}\n.pc summary{background:#0e3b34;color:#8ee6c8}\n.pc img{display:none}\n.contact{background:#0e3b34;border-radius:18px}\n.bar{background:#0e3b34}\n.bar .a{background:#8ee6c8;color:#08312a}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لمركز جينا للتدريب ولا معتمد منه.\";font-size:.82rem}\n"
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
