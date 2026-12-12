// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية ليدرز للتدريب",
  "kind": "أكاديمية تدريب",
  "about": "أكاديمية ليدرز للتدريب — أكاديمية تدريب في سوهاج (جمعية الأنوار المحمدية). الكورسات والمواد: منحة ICDL الإصدار السادس، دورات وكورسات.",
  "phone": "01010004439",
  "whatsapp": "201010004439",
  "address": "جمعية الأنوار المحمدية، سوهاج",
  "facebook": "facebook.com/679188865454142",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01010004439",
    "آخر بوست على الصفحة: 23 أغسطس 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية تدريب"
    },
    {
      "name": "العنوان",
      "note": "جمعية الأنوار المحمدية، سوهاج"
    },
    {
      "name": "التليفون",
      "note": "01010004439"
    },
    {
      "name": "الصفوف",
      "note": "إعدادي وثانوي"
    },
    {
      "name": "آخر بوست",
      "note": "23 أغسطس 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/679188865454142"
    }
  ],
  "courses": [
    {
      "name": "منحة ICDL الإصدار السادس",
      "facts": [
        "المادة: منحة ICDL الإصدار السادس",
        "المكان: جمعية الأنوار المحمدية، سوهاج",
        "الصفوف: إعدادي وثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01010004439"
      ]
    },
    {
      "name": "دورات وكورسات",
      "facts": [
        "المادة: دورات وكورسات",
        "المكان: جمعية الأنوار المحمدية، سوهاج",
        "الصفوف: إعدادي وثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01010004439"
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
  "slug": "edu-17",
  "short": "أكاديمية ليدرز للتدريب",
  "sub": "أكاديمية تدريب — سوهاج (جمعية الأنوار المحمدية)",
  "of": "أكاديمية ليدرز للتدريب",
  "chips": [
    "منحة ICDL الإصدار ال",
    "دورات وكورسات"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap');\nbody{font-family:'IBM Plex Sans Arabic',Cairo,sans-serif;background:#eef2f8;color:#16233c}\n.nav{background:#0a1330;box-shadow:none;border-bottom:1px solid #ffffff14}\n.nav .logo{color:#fff;font-size:1.1rem}\n.nav .logo small{color:#8fd8ff}\n.nav a{color:#bfe9ff;font-size:.82rem}\n.hero{background:linear-gradient(155deg,#0a1330 0%,#14265c 55%,#1b3a7a 100%);text-align:start;padding:28px 20px 32px;border-radius:0 0 30px 30px}\n.hero:before{content:\"\";position:absolute;inset:auto -50px -70px auto;width:230px;height:230px;background:radial-gradient(circle,#38e0d066,transparent 70%)}\n.hero .lg{width:90px;margin:0 0 12px;border-radius:20px;background:#fff;padding:8px;box-shadow:0 10px 26px #0007}\n.hero p{font-size:.94rem;max-width:33ch;color:#dbe6f5}\n.hero .btn{border-radius:12px}\n.chips{justify-content:flex-start;margin-top:14px}\n.chips span{border-color:#38e0d066;color:#d7f7ff;background:#ffffff0d}\nmain{max-width:560px}\nh2.s{border:0;padding:0;font-size:1.1rem;color:#14265c;display:flex;align-items:center;gap:8px}\nh2.s:before{content:\"\";width:26px;height:4px;border-radius:2px;background:#38e0d0}\n.pc{background:#fff;color:#16233c;border-radius:16px;border-inline-start:6px solid #38e0d0;box-shadow:0 6px 20px #0a133012;padding:16px}\n.pc h3{color:#14265c;font-size:1.2rem}\n.pc .tg{color:#3b5378;font-weight:700}\n.pc summary{background:#14265c;color:#fff}\n.pc ul{color:#33415c}\n.pc img{display:none}\n.contact{background:#14265c;border-radius:16px}\n.bar{background:#0a1330}\n.bar .a{background:#38e0d0;color:#06202e}\n.bar .c{background:#fff;color:#14265c}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية ليدرز للتدريب ولا معتمد منه.\";font-size:.82rem}\n"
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
