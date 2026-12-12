// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية بريق — Bareeq Academy",
  "kind": "سنتر دروس",
  "about": "أكاديمية بريق — Bareeq Academy — سنتر دروس في سوهاج. الكورسات والمواد: كل المواد.",
  "phone": "01091562628",
  "whatsapp": "201091562628",
  "address": "سوهاج",
  "facebook": "facebook.com/109008555437382",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01091562628",
    "آخر بوست على الصفحة: 20 نوفمبر 2025"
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
      "note": "01091562628"
    },
    {
      "name": "الصفوف",
      "note": "كل المراحل"
    },
    {
      "name": "آخر بوست",
      "note": "20 نوفمبر 2025"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/109008555437382"
    }
  ],
  "courses": [
    {
      "name": "كل المواد",
      "facts": [
        "المادة: كل المواد",
        "المكان: سوهاج",
        "الصفوف: كل المراحل",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01091562628"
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
  "slug": "bareeq-academy-110",
  "short": "أكاديمية بريق",
  "sub": "سنتر دروس — سوهاج",
  "of": "أكاديمية بريق",
  "chips": [
    "كل المواد"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Changa:wght@400;600;800&display=swap');\nbody{font-family:Changa,Cairo,sans-serif;background:#f4f5f2;color:#1f2429}\n.nav{background:#171a1f;border-bottom:2px solid #a3e635;box-shadow:none}\n.logo{color:#fff;font-size:1.05rem}\n.logo small{color:#a3e635}\n.nav a{color:#c9f57f;font-size:.82rem}\n.hero{background:#2b2f36;color:#fff;padding:26px 18px 30px;text-align:start}\n.hero:before{content:\"\";position:absolute;inset:auto -30px -40px auto;width:180px;height:180px;background:#a3e63522;transform:rotate(45deg)}\n.hero .lg{width:88px;border-radius:4px;background:#fff;padding:6px;margin:0 0 12px}\n.hero .wm{font-size:1.7rem;background:none;-webkit-text-fill-color:#fff;color:#fff}\n.hero p{color:#cfd6db;font-size:.92rem}\n.hero .btn{background:#a3e635;color:#1f2429;border-radius:6px}\n.hero .btn.o{background:transparent;border:1px solid #a3e635;color:#a3e635;border-radius:6px}\n.chips{justify-content:flex-start}\n.chips span{border-radius:4px;border-color:#a3e63555;color:#d9f7a4;background:#ffffff08;font-size:.76rem}\nh2.s{border:0;padding:0;color:#1f2429;font-size:1.08rem}\nh2.s:before{content:\"\";display:inline-block;width:10px;height:10px;background:#a3e635;margin-inline-end:8px;transform:rotate(45deg)}\n.pc{background:#2b2f36;color:#e8edf0;border-radius:10px;box-shadow:0 8px 20px #171a1f1f;padding:16px;border-inline-start:4px solid #a3e635}\n.pc h3{color:#a3e635;font-size:1.1rem}\n.pc .tg{color:#cfd6db}\n.pc summary{background:#a3e635;color:#1f2429;border-radius:4px}\n.pc ul{color:#dfe6ea}\n.pc img{display:none}\n.pt{background:#fff;border-inline-start:4px solid #a3e635;border-radius:6px;box-shadow:none}\n.pt b{color:#1f2429}\n.contact{background:#171a1f;border-radius:10px;border-bottom:4px solid #a3e635}\n.bar{background:#171a1f}\n.bar .a{background:#a3e635;color:#1f2429}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:5}main>h2.s:not(#pj0){order:6}#sx0{order:7}#ct{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية بريق — Bareeq Academy ولا معتمد منه.\";font-size:.82rem}\n"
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
