// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية اقرأ التعليمية",
  "kind": "أكاديمية",
  "about": "أكاديمية اقرأ التعليمية — أكاديمية في مزاتة شرق. الكورسات والمواد: عربي ورياضيات وإنجليزي (باقة 3 مواد).",
  "phone": "01014870490",
  "whatsapp": "201014870490",
  "address": "مزاتة شرق، بجوار المستشفى، داخل حضانة دار الفرقان",
  "facebook": "facebook.com/101710285243954",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01014870490",
    "آخر بوست على الصفحة: 15 يوليو 2022"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية"
    },
    {
      "name": "العنوان",
      "note": "مزاتة شرق، بجوار المستشفى، داخل حضانة دار الفرقان"
    },
    {
      "name": "التليفون",
      "note": "01014870490 — 01007207284"
    },
    {
      "name": "الصفوف",
      "note": "ابتدائي"
    },
    {
      "name": "آخر بوست",
      "note": "15 يوليو 2022"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/101710285243954"
    }
  ],
  "courses": [
    {
      "name": "عربي ورياضيات وإنجليزي (باقة 3 مواد)",
      "facts": [
        "المادة: عربي ورياضيات وإنجليزي (باقة 3 مواد)",
        "المكان: مزاتة شرق، بجوار المستشفى، داخل حضانة دار الفرقان",
        "الصفوف: ابتدائي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01014870490"
      ]
    }
  ],
  "phone2": "01007207284",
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
  "slug": "edu-113",
  "short": "أكاديمية اقرأ التعليمية",
  "sub": "أكاديمية — مزاتة شرق",
  "of": "أكاديمية اقرأ التعليمية",
  "chips": [
    "عربي ورياضيات وإنجلي"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700&display=swap');\nbody{font-family:'Noto Kufi Arabic',Cairo,sans-serif;background:#eef3f8;color:#16283a;font-size:15px;line-height:1.85}\n.nav{background:#071626;border-bottom:1px solid #29b6f633;box-shadow:none}\n.logo{color:#e6f6ff;font-size:.98rem}\n.logo small{color:#29b6f6}\n.nav a{color:#9fd8f5;font-size:.8rem}\n.hero{background:#0a1e33;background-image:linear-gradient(#29b6f60f 1px,transparent 1px),linear-gradient(90deg,#29b6f60f 1px,transparent 1px);background-size:26px 26px;padding:26px 18px 30px;text-align:start}\n.hero .lg{width:86px;border-radius:14px;background:#fff;padding:7px;margin:0 0 12px;box-shadow:0 10px 24px #0006}\n.hero .wm{font-size:1.5rem;background:none;-webkit-text-fill-color:#fff;color:#fff;font-weight:700}\n.hero p{color:#b9d7ea;font-size:.88rem}\n.chips{justify-content:flex-start}\n.chips span{border-radius:6px;border-color:#29b6f655;color:#9fe6ff;background:#29b6f60f;font-size:.76rem}\n.hero .btn{border-radius:8px}\n.btn.o{border-color:#29b6f6;color:#9fe6ff}\nh2.s{color:#0a1e33;border:0;padding:0;font-size:1.02rem}\nh2.s:before{content:\"// \";color:#29b6f6}\n.pc{background:#0a1e33;color:#d8ecf7;border-radius:14px;box-shadow:0 10px 24px #07162626;padding:16px}\n.pc h3{color:#29b6f6;font-size:1.12rem}\n.pc .tg{color:#b9d7ea}\n.pc summary{background:#29b6f6;color:#04222f}\n.pc ul{color:#c6dfef}\n.pc img{display:none}\n.pt{background:#fff;border-inline-start:4px solid #29b6f6;border-radius:8px;box-shadow:none}\n.contact{background:#0a1e33;border-radius:14px}\n.bar{background:#071626}\n.bar .a{background:#29b6f6;color:#04222f}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2.s:not(#pj0){order:1}#sx0{order:2}main>h2#pj0{order:3}#pj{order:4}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية اقرأ التعليمية ولا معتمد منه.\";font-size:.82rem}\n"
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
