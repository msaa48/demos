// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "مكتب الفرقان لتحفيظ القرآن الكريم",
  "kind": "دار تحفيظ",
  "about": "مكتب الفرقان لتحفيظ القرآن الكريم — دار تحفيظ في أخميم، شارع حلمي الشريف أمام مسجد حمزة. الكورسات والمواد: تحفيظ وتدبر للكبار والأطفال تحت إشراف الأزهر.",
  "phone": "01276472119",
  "whatsapp": "201276472119",
  "address": "أخميم، شارع حلمي الشريف أمام مسجد حمزة",
  "facebook": "facebook.com/225286824847644",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01276472119",
    "آخر بوست على الصفحة: 13 سبتمبر 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "دار تحفيظ"
    },
    {
      "name": "العنوان",
      "note": "أخميم، شارع حلمي الشريف أمام مسجد حمزة"
    },
    {
      "name": "التليفون",
      "note": "01276472119"
    },
    {
      "name": "آخر بوست",
      "note": "13 سبتمبر 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/225286824847644"
    }
  ],
  "courses": [
    {
      "name": "تحفيظ وتدبر للكبار والأطفال تحت إشراف الأزهر",
      "facts": [
        "المادة: تحفيظ وتدبر للكبار والأطفال تحت إشراف الأزهر",
        "المكان: أخميم، شارع حلمي الشريف أمام مسجد حمزة",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01276472119"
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
  "slug": "edu-25",
  "short": "مكتب الفرقان لتحفيظ",
  "sub": "دار تحفيظ — أخميم، شارع حلمي الشريف أمام مسجد حمزة",
  "of": "مكتب الفرقان لتحفيظ",
  "chips": [
    "تحفيظ وتدبر للكبار و"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Changa:wght@400;600;800&display=swap');\nbody{font-family:Changa,Cairo,sans-serif;background:#f4f5f2;color:#1f2429}\n.nav{background:#171a1f;border-bottom:2px solid #a3e635;box-shadow:none}\n.logo{color:#fff;font-size:1.05rem}\n.logo small{color:#a3e635}\n.nav a{color:#c9f57f;font-size:.82rem}\n.hero{background:#2b2f36;color:#fff;padding:26px 18px 30px;text-align:start}\n.hero:before{content:\"\";position:absolute;inset:auto -30px -40px auto;width:180px;height:180px;background:#a3e63522;transform:rotate(45deg)}\n.hero .lg{width:88px;border-radius:4px;background:#fff;padding:6px;margin:0 0 12px}\n.hero .wm{font-size:1.7rem;background:none;-webkit-text-fill-color:#fff;color:#fff}\n.hero p{color:#cfd6db;font-size:.92rem}\n.hero .btn{background:#a3e635;color:#1f2429;border-radius:6px}\n.hero .btn.o{background:transparent;border:1px solid #a3e635;color:#a3e635;border-radius:6px}\n.chips{justify-content:flex-start}\n.chips span{border-radius:4px;border-color:#a3e63555;color:#d9f7a4;background:#ffffff08;font-size:.76rem}\nh2.s{border:0;padding:0;color:#1f2429;font-size:1.08rem}\nh2.s:before{content:\"\";display:inline-block;width:10px;height:10px;background:#a3e635;margin-inline-end:8px;transform:rotate(45deg)}\n.pc{background:#2b2f36;color:#e8edf0;border-radius:10px;box-shadow:0 8px 20px #171a1f1f;padding:16px;border-inline-start:4px solid #a3e635}\n.pc h3{color:#a3e635;font-size:1.1rem}\n.pc .tg{color:#cfd6db}\n.pc summary{background:#a3e635;color:#1f2429;border-radius:4px}\n.pc ul{color:#dfe6ea}\n.pc img{display:none}\n.pt{background:#fff;border-inline-start:4px solid #a3e635;border-radius:6px;box-shadow:none}\n.pt b{color:#1f2429}\n.contact{background:#171a1f;border-radius:10px;border-bottom:4px solid #a3e635}\n.bar{background:#171a1f}\n.bar .a{background:#a3e635;color:#1f2429}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:5}main>h2.s:not(#pj0){order:6}#sx0{order:7}#ct{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لمكتب الفرقان لتحفيظ القرآن الكريم ولا معتمد منه.\";font-size:.82rem}\n"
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
