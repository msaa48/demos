// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "Prince of English — مستر إسلام عنتر",
  "kind": "مدرس إنجليزي",
  "about": "Prince of English — مستر إسلام عنتر — مدرس إنجليزي في سوهاج. الكورسات والمواد: إنجليزي وتأسيس.",
  "phone": "01096933227",
  "whatsapp": "201096933227",
  "address": "سوهاج",
  "facebook": "facebook.com/331689696697031",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01096933227",
    "آخر بوست على الصفحة: 30 يونيو 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "مدرس إنجليزي"
    },
    {
      "name": "العنوان",
      "note": "سوهاج"
    },
    {
      "name": "التليفون",
      "note": "01096933227"
    },
    {
      "name": "الصفوف",
      "note": "ابتدائي وإعدادي وثانوي"
    },
    {
      "name": "آخر بوست",
      "note": "30 يونيو 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/331689696697031"
    }
  ],
  "courses": [
    {
      "name": "إنجليزي وتأسيس",
      "facts": [
        "المادة: إنجليزي وتأسيس",
        "المكان: سوهاج",
        "الصفوف: ابتدائي وإعدادي وثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01096933227"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [],
  "projectsTitle": "المواد اللي بيدرّسها",
  "pulseRe": "السنتر|واتساب|Avatar",
  "vars": {
    "n": "#14265c",
    "n2": "#0a1330",
    "gd": "#38e0d0",
    "bg": "#eef2f8",
    "t": "#16233c",
    "h": "#2a4a9e",
    "g2": "#38e0d0",
    "lt": "#e6f8f7"
  },
  "keepWm": false,
  "slug": "prince-of-english-106",
  "short": "Prince of English",
  "sub": "مدرس إنجليزي — سوهاج",
  "of": "Prince of English",
  "chips": [
    "إنجليزي وتأسيس"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap');\nbody{font-family:'IBM Plex Sans Arabic',Cairo,sans-serif;background:#eef2f8;color:#16233c}\n.nav{background:#0a1330;box-shadow:none;border-bottom:1px solid #ffffff14}\n.nav .logo{color:#fff;font-size:1.1rem}\n.nav .logo small{color:#8fd8ff}\n.nav a{color:#bfe9ff;font-size:.82rem}\n.hero{background:linear-gradient(155deg,#0a1330 0%,#14265c 55%,#1b3a7a 100%);text-align:start;padding:28px 20px 32px;border-radius:0 0 30px 30px}\n.hero:before{content:\"\";position:absolute;inset:auto -50px -70px auto;width:230px;height:230px;background:radial-gradient(circle,#38e0d066,transparent 70%)}\n.hero .lg{width:90px;margin:0 0 12px;border-radius:20px;background:#fff;padding:8px;box-shadow:0 10px 26px #0007}\n.hero p{font-size:.94rem;max-width:33ch;color:#dbe6f5}\n.hero .btn{border-radius:12px}\n.chips{justify-content:flex-start;margin-top:14px}\n.chips span{border-color:#38e0d066;color:#d7f7ff;background:#ffffff0d}\nmain{max-width:560px}\nh2.s{border:0;padding:0;font-size:1.1rem;color:#14265c;display:flex;align-items:center;gap:8px}\nh2.s:before{content:\"\";width:26px;height:4px;border-radius:2px;background:#38e0d0}\n.pc{background:#fff;color:#16233c;border-radius:16px;border-inline-start:6px solid #38e0d0;box-shadow:0 6px 20px #0a133012;padding:16px}\n.pc h3{color:#14265c;font-size:1.2rem}\n.pc .tg{color:#3b5378;font-weight:700}\n.pc summary{background:#14265c;color:#fff}\n.pc ul{color:#33415c}\n.pc img{display:none}\n.contact{background:#14265c;border-radius:16px}\n.bar{background:#0a1330}\n.bar .a{background:#38e0d0;color:#06202e}\n.bar .c{background:#fff;color:#14265c}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لـ Prince of English — مستر إسلام عنتر ولا معتمد منه.\";font-size:.82rem}\n"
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
