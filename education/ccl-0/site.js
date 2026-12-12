// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "المركز الثقافي للغات CCL",
  "kind": "مركز لغات",
  "about": "المركز الثقافي للغات CCL — مركز لغات في سيتي، شارع مدارس سيتي أمام قاعة الأوركيد. الكورسات والمواد: إنجليزي للكبار، مجموعات كامبريدج، مركز امتحانات كامبريدج وLinguaskill.",
  "phone": "01013224466",
  "whatsapp": "201013224466",
  "address": "شارع مدارس سيتي أمام قاعة الأوركيد",
  "facebook": "facebook.com/845557822196245",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01013224466",
    "آخر بوست على الصفحة: 25 سبتمبر 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "مركز لغات"
    },
    {
      "name": "العنوان",
      "note": "شارع مدارس سيتي أمام قاعة الأوركيد"
    },
    {
      "name": "التليفون",
      "note": "01013224466"
    },
    {
      "name": "الصفوف",
      "note": "كل المراحل"
    },
    {
      "name": "آخر بوست",
      "note": "25 سبتمبر 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/845557822196245"
    }
  ],
  "courses": [
    {
      "name": "إنجليزي للكبار",
      "facts": [
        "المادة: إنجليزي للكبار",
        "المكان: شارع مدارس سيتي أمام قاعة الأوركيد",
        "الصفوف: كل المراحل",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01013224466"
      ]
    },
    {
      "name": "مجموعات كامبريدج",
      "facts": [
        "المادة: مجموعات كامبريدج",
        "المكان: شارع مدارس سيتي أمام قاعة الأوركيد",
        "الصفوف: كل المراحل",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01013224466"
      ]
    },
    {
      "name": "مركز امتحانات كامبريدج وLinguaskill",
      "facts": [
        "المادة: مركز امتحانات كامبريدج وLinguaskill",
        "المكان: شارع مدارس سيتي أمام قاعة الأوركيد",
        "الصفوف: كل المراحل",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01013224466"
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
  "slug": "ccl-0",
  "short": "المركز الثقافي للغات CCL",
  "sub": "مركز لغات — سيتي، شارع مدارس سيتي أمام قاعة الأوركيد",
  "of": "المركز الثقافي للغات CCL",
  "chips": [
    "إنجليزي للكبار",
    "مجموعات كامبريدج",
    "مركز امتحانات كامبري"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap');\nbody{font-family:'IBM Plex Sans Arabic',Cairo,sans-serif;background:#eef2f8;color:#16233c}\n.nav{background:#0a1330;box-shadow:none;border-bottom:1px solid #ffffff14}\n.nav .logo{color:#fff;font-size:1.1rem}\n.nav .logo small{color:#8fd8ff}\n.nav a{color:#bfe9ff;font-size:.82rem}\n.hero{background:linear-gradient(155deg,#0a1330 0%,#14265c 55%,#1b3a7a 100%);text-align:start;padding:28px 20px 32px;border-radius:0 0 30px 30px}\n.hero:before{content:\"\";position:absolute;inset:auto -50px -70px auto;width:230px;height:230px;background:radial-gradient(circle,#38e0d066,transparent 70%)}\n.hero .lg{width:90px;margin:0 0 12px;border-radius:20px;background:#fff;padding:8px;box-shadow:0 10px 26px #0007}\n.hero p{font-size:.94rem;max-width:33ch;color:#dbe6f5}\n.hero .btn{border-radius:12px}\n.chips{justify-content:flex-start;margin-top:14px}\n.chips span{border-color:#38e0d066;color:#d7f7ff;background:#ffffff0d}\nmain{max-width:560px}\nh2.s{border:0;padding:0;font-size:1.1rem;color:#14265c;display:flex;align-items:center;gap:8px}\nh2.s:before{content:\"\";width:26px;height:4px;border-radius:2px;background:#38e0d0}\n.pc{background:#fff;color:#16233c;border-radius:16px;border-inline-start:6px solid #38e0d0;box-shadow:0 6px 20px #0a133012;padding:16px}\n.pc h3{color:#14265c;font-size:1.2rem}\n.pc .tg{color:#3b5378;font-weight:700}\n.pc summary{background:#14265c;color:#fff}\n.pc ul{color:#33415c}\n.pc img{display:none}\n.contact{background:#14265c;border-radius:16px}\n.bar{background:#0a1330}\n.bar .a{background:#38e0d0;color:#06202e}\n.bar .c{background:#fff;color:#14265c}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع للمركز الثقافي للغات CCL ولا معتمد منه.\";font-size:.82rem}\n"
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
