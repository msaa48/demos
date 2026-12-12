// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "سنتر إيليت التعليمي Elite center",
  "kind": "سنتر",
  "about": "سنتر إيليت التعليمي Elite center — سنتر في المراغة. الكورسات والمواد: رياضيات، فيزياء، علوم، لغة عربية — مراحل مختلفة.",
  "phone": "01034204342",
  "whatsapp": "201034204342",
  "address": "المراغة/سوهاج",
  "facebook": "facebook.com/710132782181154",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01034204342",
    "آخر بوست على الصفحة: 28/09/2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر"
    },
    {
      "name": "العنوان",
      "note": "المراغة/سوهاج"
    },
    {
      "name": "التليفون",
      "note": "01034204342"
    },
    {
      "name": "آخر بوست",
      "note": "28/09/2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/710132782181154"
    }
  ],
  "courses": [
    {
      "name": "رياضيات",
      "facts": [
        "المادة: رياضيات",
        "المكان: المراغة/سوهاج",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01034204342"
      ]
    },
    {
      "name": "فيزياء",
      "facts": [
        "المادة: فيزياء",
        "المكان: المراغة/سوهاج",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01034204342"
      ]
    },
    {
      "name": "علوم",
      "facts": [
        "المادة: علوم",
        "المكان: المراغة/سوهاج",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01034204342"
      ]
    },
    {
      "name": "لغة عربية",
      "facts": [
        "المادة: لغة عربية",
        "المكان: المراغة/سوهاج",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01034204342"
      ]
    },
    {
      "name": "مراحل مختلفة",
      "facts": [
        "المادة: مراحل مختلفة",
        "المكان: المراغة/سوهاج",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01034204342"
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
  "pulseRe": "المركز|واتساب|الصفوة",
  "vars": {
    "n": "#2b2f36",
    "n2": "#171a1f",
    "gd": "#a3e635",
    "bg": "#f4f5f2",
    "t": "#1f2429",
    "h": "#3f4650",
    "g2": "#a3e635",
    "lt": "#eef7dd"
  },
  "keepWm": true,
  "slug": "elite-center-41",
  "short": "سنتر إيليت التعليمي",
  "sub": "سنتر — المراغة",
  "of": "سنتر إيليت التعليمي",
  "chips": [
    "رياضيات",
    "فيزياء",
    "علوم",
    "لغة عربية",
    "مراحل مختلفة"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Changa:wght@400;600;800&display=swap');\nbody{font-family:Changa,Cairo,sans-serif;background:#f4f5f2;color:#1f2429}\n.nav{background:#171a1f;border-bottom:2px solid #a3e635;box-shadow:none}\n.logo{color:#fff;font-size:1.05rem}\n.logo small{color:#a3e635}\n.nav a{color:#c9f57f;font-size:.82rem}\n.hero{background:#2b2f36;color:#fff;padding:26px 18px 30px;text-align:start}\n.hero:before{content:\"\";position:absolute;inset:auto -30px -40px auto;width:180px;height:180px;background:#a3e63522;transform:rotate(45deg)}\n.hero .lg{width:88px;border-radius:4px;background:#fff;padding:6px;margin:0 0 12px}\n.hero .wm{font-size:1.7rem;background:none;-webkit-text-fill-color:#fff;color:#fff}\n.hero p{color:#cfd6db;font-size:.92rem}\n.hero .btn{background:#a3e635;color:#1f2429;border-radius:6px}\n.hero .btn.o{background:transparent;border:1px solid #a3e635;color:#a3e635;border-radius:6px}\n.chips{justify-content:flex-start}\n.chips span{border-radius:4px;border-color:#a3e63555;color:#d9f7a4;background:#ffffff08;font-size:.76rem}\nh2.s{border:0;padding:0;color:#1f2429;font-size:1.08rem}\nh2.s:before{content:\"\";display:inline-block;width:10px;height:10px;background:#a3e635;margin-inline-end:8px;transform:rotate(45deg)}\n.pc{background:#2b2f36;color:#e8edf0;border-radius:10px;box-shadow:0 8px 20px #171a1f1f;padding:16px;border-inline-start:4px solid #a3e635}\n.pc h3{color:#a3e635;font-size:1.1rem}\n.pc .tg{color:#cfd6db}\n.pc summary{background:#a3e635;color:#1f2429;border-radius:4px}\n.pc ul{color:#dfe6ea}\n.pc img{display:none}\n.pt{background:#fff;border-inline-start:4px solid #a3e635;border-radius:6px;box-shadow:none}\n.pt b{color:#1f2429}\n.contact{background:#171a1f;border-radius:10px;border-bottom:4px solid #a3e635}\n.bar{background:#171a1f}\n.bar .a{background:#a3e635;color:#1f2429}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:5}main>h2.s:not(#pj0){order:6}#sx0{order:7}#ct{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لسنتر إيليت التعليمي Elite center ولا معتمد منه.\";font-size:.82rem}\n"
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
