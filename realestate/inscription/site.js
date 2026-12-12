// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "إنسكربشن للتنمية العمرانية",
  "about": "إنسكربشن للتنمية العمرانية، بتطوّر مشروع رواسين بالشراكة مع داما في سوهاج الجديدة.",
  "phone": "01001445148",
  "whatsapp": "201001445148",
  "address": "سوهاج الجديدة",
  "preparedBy": null,
  "projects": [
    {
      "name": "رواسين",
      "tagline": "بالشراكة مع داما",
      "facts": [
        "بالشراكة مع داما",
        "سوهاج الجديدة"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "إنسكربشن",
  "sub": "تنمية عمرانية — سوهاج الجديدة",
  "chips": [
    "رواسين",
    "تنمية عمرانية"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#2E2A24",
    "n2": "#1D1A16",
    "gd": "#B9A47A",
    "bg": "#f5f4f4",
    "t": "#11100e",
    "h": "#494640",
    "g2": "#B9A47A",
    "lt": "#f2f2f2"
  },
  "sections": [],
  "slug": "inscription",
  "img": {
    "logo": "img/logo.png",
    "hero": "img/hero.webp"
  },
  "css": ".nav{background:#0009;backdrop-filter:blur(10px);margin-bottom:-62px;box-shadow:none}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#fffb}.hero{padding-top:104px!important}body{background:var(--lt)}.pick,.contact{border-radius:22px}.pt{border:1px solid #0001}.hero .wm{background:none;-webkit-background-clip:border-box;color:transparent;-webkit-text-stroke:2px var(--gd);font-size:4.8rem}body{background:var(--n2);color:#eee}.nav{background:var(--n2)}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#bbb}.pick,.pt,.opt{background:#ffffff14;color:#eee}.opt small{color:#ccc}.pick h2,h2.s{color:#fff}.contact{background:#ffffff14}main{max-width:none;padding:0}h2.s{margin:26px 0 12px;padding:12px 16px;background:var(--n);color:#fff;border:0}#pj,.pr,.pick,.contact,.vid{margin-inline:14px}body{line-height:1.5}.hero{padding-top:28px;padding-bottom:30px}.hero .wm{font-size:3rem}h2.s{font-size:1.05rem;margin:16px 0 8px}.pc{padding:12px}.pc h3{font-size:1.2rem}.bar{background:#fff;box-shadow:none;border-top:3px solid var(--gd)}.bar .c{background:var(--n);color:#fff}.pc{background:#fff;color:var(--t);border-top:5px solid var(--gd);box-shadow:0 4px 14px #0002;border-radius:6px}.pc h3{color:var(--n)}.pc .tb span{color:var(--n);border-color:var(--n)}.pc img{border-radius:0}.pc summary{background:var(--n);color:#fff}body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}.bar a,.bar button,.btn{border-radius:12px}.bar a,.bar button{box-shadow:0 4px 0 #0004;margin-bottom:2px}.btn:not(.o){box-shadow:0 4px 0 #0004}@keyframes mo5{0%,80%,100%{transform:none}84%{transform:rotate(-3deg)}88%{transform:rotate(3deg)}92%{transform:rotate(-2deg)}96%{transform:rotate(2deg)}}.bar .a{animation:mo5 4s infinite}.bar a:active,.bar button:active,.btn:active{transform:scale(.94)}",
  "theme": 9
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في رواسين بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات رواسين عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
