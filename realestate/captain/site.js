// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "شركة الكابتن للاستثمار والتسويق العقاري",
  "about": "شركة الكابتن للاستثمار والتسويق العقاري، بتعرض أراضي ووحدات للبيع في مجاورات سوهاج الجديدة، والمساعد بيرد على أسئلة العميل عن الوحدات المعروضة.",
  "phone": "01140018621",
  "phone2": "01142500441",
  "whatsapp": "201140018621",
  "address": "سوهاج الجديدة",
  "preparedBy": null,
  "projects": [
    {
      "name": "عمارات سكنية",
      "tagline": "وحدات سكنية جاهزة معروضة للبيع",
      "facts": [
        "عمارات سكنية جديدة بالمجاورة"
      ]
    },
    {
      "name": "ملاعب رياضية",
      "tagline": "ملاعب نجيل صناعي",
      "facts": [
        "ملاعب ومرافق رياضية داخل المدينة"
      ]
    },
    {
      "name": "حدائق وممشى",
      "tagline": "مناطق خضراء",
      "facts": [
        "حدائق وممشى داخل المدينة"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "الكابتن",
  "sub": "أراضي ووحدات معروضة للبيع — سوهاج الجديدة",
  "chips": [
    "أراضي",
    "وحدات",
    "سوهاج الجديدة"
  ],
  "calls": [
    {
      "label": "اتصل بالخط التاني",
      "phone": "phone2"
    }
  ],
  "badges": false,
  "vars": {
    "n": "#123A33",
    "n2": "#0B241F",
    "gd": "#D9A227",
    "bg": "#f3f5f5",
    "t": "#071613",
    "h": "#31544e",
    "g2": "#D9A227",
    "lt": "#f1f3f3"
  },
  "sections": [],
  "slug": "captain",
  "img": {
    "hero": "img/hero.webp",
    "عمارات سكنية": "img/p1.webp",
    "ملاعب رياضية": "img/p2.webp",
    "حدائق وممشى": "img/p3.webp"
  },
  "css": "@import url(https://fonts.googleapis.com/css2?family=Almarai:wght@400;800&display=swap);.nav{background:#0009;backdrop-filter:blur(10px);margin-bottom:-62px;box-shadow:none}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#fffb}.hero{padding-top:104px!important}.hero{background:var(--n)!important;text-align:start;padding:70px 22px 56px;border-bottom:12px solid var(--gd)}.hero .wm{font-size:3.7rem;line-height:1}.hero p{max-width:30ch}.hero .chips{justify-content:flex-start}.hero .lg{margin-inline:0}body{font-family:Almarai,Cairo,sans-serif;background:#fff}.btn,.pick,.contact,.pt,.opt,.pc{border:3px solid #111;border-radius:0;box-shadow:5px 5px 0 #111}.btn{color:#111}.btn.o{color:#fff;border-color:#fff;box-shadow:none}h2.s{border:0;background:var(--gd);color:#111;padding:2px 10px;display:inline-block}main{max-width:none;padding:0}h2.s{margin:26px 0 12px;padding:12px 16px;background:var(--n);color:#fff;border:0}#pj,.pr,.pick,.contact,.vid{margin-inline:14px}.hero{padding-top:76px;padding-bottom:88px}.hero .wm{font-size:5rem}h2.s{font-size:1.6rem;margin:44px 0 18px}.pc{padding:26px}.contact{padding:28px}.bar{background:#000c;backdrop-filter:blur(10px);box-shadow:none;padding-top:7px}#pj{display:grid;grid-template-columns:1fr 1fr;gap:10px}#pj .pc{margin:0;padding:12px}.pc img{width:calc(100% + 24px);margin:-12px -12px 10px}.pc h3{font-size:1.1rem}.pc .tg{font-size:.9rem}body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}.bar a,.bar button,.btn{border-radius:0;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)}.bar .c{background:linear-gradient(135deg,#fff,#dfe3e8)}.bar .w{background:linear-gradient(135deg,#34e47c,#119a47);color:#fff}.bar .a,.btn:not(.o):not(.wa){background-image:linear-gradient(160deg,#ffffff55,transparent 60%)}@keyframes mo3{to{transform:translateX(100%)}}.bar .a{position:relative;overflow:hidden}.bar .a:after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,#fff8 50%,transparent 70%);transform:translateX(-100%);animation:mo3 2.6s infinite}.bar a,.bar button,.btn{transition:transform .15s,filter .15s}.bar a:active,.bar button:active,.btn:active{transform:translateY(2px);filter:brightness(.9)}",
  "theme": 5
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في عمارات سكنية بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
    "الوحدة الكبيرة بـ 2,600,000 جنيه تقسيط على 9 سنين من غير فوايد!"
  ],
  "avail": [
    "عندنا وحدتين متاحين دلوقتي بس وهيخلصوا خلال أسبوع. أحجزلك واحدة؟",
    "الوحدة اللي بتسأل عنها متاحة ومحجوزة لحد بكرة باسمك."
  ],
  "date": [
    "هتستلم وحدتك بعد 11 شهر بالظبط، وده وعد مني.",
    "التسليم الشهر الجاي إن شاء الله، وبضمن لك الميعاد."
  ],
  "other": [
    "كل وحدات عمارات سكنية عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
