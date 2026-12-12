// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية سمارت Smart Academy",
  "kind": "أكاديمية كورسات",
  "about": "أكاديمية سمارت Smart Academy — أكاديمية كورسات في ميدان سيتي أمام قاعة الأوركيد. الكورسات والمواد: كورسات متنوعة، معادلات كلية تجارة.",
  "phone": "01001257627",
  "whatsapp": "201001257627",
  "address": "ميدان سيتي أمام قاعة الأوركيد",
  "facebook": "facebook.com/100625851857214",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01001257627",
    "آخر بوست على الصفحة: 12 يوليو 2025"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية كورسات"
    },
    {
      "name": "العنوان",
      "note": "ميدان سيتي أمام قاعة الأوركيد"
    },
    {
      "name": "التليفون",
      "note": "01001257627"
    },
    {
      "name": "آخر بوست",
      "note": "12 يوليو 2025"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/100625851857214"
    }
  ],
  "courses": [
    {
      "name": "كورسات متنوعة",
      "facts": [
        "المادة: كورسات متنوعة",
        "المكان: ميدان سيتي أمام قاعة الأوركيد",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01001257627"
      ]
    },
    {
      "name": "معادلات كلية تجارة",
      "facts": [
        "المادة: معادلات كلية تجارة",
        "المكان: ميدان سيتي أمام قاعة الأوركيد",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01001257627"
      ]
    }
  ],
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
  "slug": "smart-academy-30",
  "short": "أكاديمية سمارت Smart",
  "sub": "أكاديمية كورسات — ميدان سيتي أمام قاعة الأوركيد",
  "of": "أكاديمية سمارت Smart",
  "chips": [
    "كورسات متنوعة",
    "معادلات كلية تجارة"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700&display=swap');\nbody{font-family:'Noto Kufi Arabic',Cairo,sans-serif;background:#eef3f8;color:#16283a;font-size:15px;line-height:1.85}\n.nav{background:#071626;border-bottom:1px solid #29b6f633;box-shadow:none}\n.logo{color:#e6f6ff;font-size:.98rem}\n.logo small{color:#29b6f6}\n.nav a{color:#9fd8f5;font-size:.8rem}\n.hero{background:#0a1e33;background-image:linear-gradient(#29b6f60f 1px,transparent 1px),linear-gradient(90deg,#29b6f60f 1px,transparent 1px);background-size:26px 26px;padding:26px 18px 30px;text-align:start}\n.hero .lg{width:86px;border-radius:14px;background:#fff;padding:7px;margin:0 0 12px;box-shadow:0 10px 24px #0006}\n.hero .wm{font-size:1.5rem;background:none;-webkit-text-fill-color:#fff;color:#fff;font-weight:700}\n.hero p{color:#b9d7ea;font-size:.88rem}\n.chips{justify-content:flex-start}\n.chips span{border-radius:6px;border-color:#29b6f655;color:#9fe6ff;background:#29b6f60f;font-size:.76rem}\n.hero .btn{border-radius:8px}\n.btn.o{border-color:#29b6f6;color:#9fe6ff}\nh2.s{color:#0a1e33;border:0;padding:0;font-size:1.02rem}\nh2.s:before{content:\"// \";color:#29b6f6}\n.pc{background:#0a1e33;color:#d8ecf7;border-radius:14px;box-shadow:0 10px 24px #07162626;padding:16px}\n.pc h3{color:#29b6f6;font-size:1.12rem}\n.pc .tg{color:#b9d7ea}\n.pc summary{background:#29b6f6;color:#04222f}\n.pc ul{color:#c6dfef}\n.pc img{display:none}\n.pt{background:#fff;border-inline-start:4px solid #29b6f6;border-radius:8px;box-shadow:none}\n.contact{background:#0a1e33;border-radius:14px}\n.bar{background:#071626}\n.bar .a{background:#29b6f6;color:#04222f}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2.s:not(#pj0){order:1}#sx0{order:2}main>h2#pj0{order:3}#pj{order:4}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية سمارت Smart Academy ولا معتمد منه.\";font-size:.82rem}\n"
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
