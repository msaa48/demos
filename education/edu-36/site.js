// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "دار تيسير المنان لتعليم القراءة والقرآن",
  "kind": "دار تحفيظ",
  "about": "دار تيسير المنان لتعليم القراءة والقرآن — دار تحفيظ في دار السلام. الكورسات والمواد: لغة عربية، قرآن وعلومه، علوم شرعية.",
  "phone": "01099459500",
  "whatsapp": "201099459500",
  "address": "دار السلام",
  "facebook": "facebook.com/194997677507256",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01099459500",
    "آخر بوست على الصفحة: 10 أبريل 2025"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "دار تحفيظ"
    },
    {
      "name": "العنوان",
      "note": "دار السلام"
    },
    {
      "name": "التليفون",
      "note": "01099459500"
    },
    {
      "name": "آخر بوست",
      "note": "10 أبريل 2025"
    },
    {
      "name": "المتابعين",
      "note": "8 متابع (حسب بوست 25 مارس 2025)"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/194997677507256"
    }
  ],
  "courses": [
    {
      "name": "لغة عربية",
      "facts": [
        "المادة: لغة عربية",
        "المكان: دار السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01099459500"
      ]
    },
    {
      "name": "قرآن وعلومه",
      "facts": [
        "المادة: قرآن وعلومه",
        "المكان: دار السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01099459500"
      ]
    },
    {
      "name": "علوم شرعية",
      "facts": [
        "المادة: علوم شرعية",
        "المكان: دار السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01099459500"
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
  "slug": "edu-36",
  "short": "دار تيسير المنان لتعليم",
  "sub": "دار تحفيظ — دار السلام",
  "of": "دار تيسير المنان لتعليم",
  "chips": [
    "لغة عربية",
    "قرآن وعلومه",
    "علوم شرعية"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap');\nbody{font-family:'IBM Plex Sans Arabic',Cairo,sans-serif;background:#eef2f8;color:#16233c}\n.nav{background:#0a1330;box-shadow:none;border-bottom:1px solid #ffffff14}\n.nav .logo{color:#fff;font-size:1.1rem}\n.nav .logo small{color:#8fd8ff}\n.nav a{color:#bfe9ff;font-size:.82rem}\n.hero{background:linear-gradient(155deg,#0a1330 0%,#14265c 55%,#1b3a7a 100%);text-align:start;padding:28px 20px 32px;border-radius:0 0 30px 30px}\n.hero:before{content:\"\";position:absolute;inset:auto -50px -70px auto;width:230px;height:230px;background:radial-gradient(circle,#38e0d066,transparent 70%)}\n.hero .lg{width:90px;margin:0 0 12px;border-radius:20px;background:#fff;padding:8px;box-shadow:0 10px 26px #0007}\n.hero p{font-size:.94rem;max-width:33ch;color:#dbe6f5}\n.hero .btn{border-radius:12px}\n.chips{justify-content:flex-start;margin-top:14px}\n.chips span{border-color:#38e0d066;color:#d7f7ff;background:#ffffff0d}\nmain{max-width:560px}\nh2.s{border:0;padding:0;font-size:1.1rem;color:#14265c;display:flex;align-items:center;gap:8px}\nh2.s:before{content:\"\";width:26px;height:4px;border-radius:2px;background:#38e0d0}\n.pc{background:#fff;color:#16233c;border-radius:16px;border-inline-start:6px solid #38e0d0;box-shadow:0 6px 20px #0a133012;padding:16px}\n.pc h3{color:#14265c;font-size:1.2rem}\n.pc .tg{color:#3b5378;font-weight:700}\n.pc summary{background:#14265c;color:#fff}\n.pc ul{color:#33415c}\n.pc img{display:none}\n.contact{background:#14265c;border-radius:16px}\n.bar{background:#0a1330}\n.bar .a{background:#38e0d0;color:#06202e}\n.bar .c{background:#fff;color:#14265c}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لدار تيسير المنان لتعليم القراءة والقرآن ولا معتمد منه.\";font-size:.82rem}\n"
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
