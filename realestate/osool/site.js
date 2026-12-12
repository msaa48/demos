// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "أصول العقارية",
  "about": "أصول العقارية، وسيط بيع وإيجار في سوهاج: بتعرض وحدات سكنية ومحلات ومكاتب للبيع والإيجار، والمساعد بيرد على أسئلة العميل عن الوحدات المعروضة.",
  "phone": "01010180060",
  "whatsapp": "201010180060",
  "address": "سوهاج",
  "preparedBy": null,
  "projects": [
    {
      "name": "وحدات سكنية",
      "tagline": "شقق جاهزة للسكن",
      "facts": [
        "وحدات سكنية بمساحات مختلفة"
      ]
    },
    {
      "name": "مول لاند مارك",
      "tagline": "مول تجاري",
      "facts": [
        "مول تجاري في سوهاج"
      ]
    },
    {
      "name": "مكاتب إدارية",
      "tagline": "مقرات إدارية",
      "facts": [
        "مكاتب إدارية بمساحات مختلفة"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "أصول",
  "sub": "وحدات معروضة للبيع والإيجار — سوهاج",
  "chips": [
    "بيع وإيجار",
    "مول لاند مارك",
    "وحدات"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#123F3A",
    "n2": "#0C2C28",
    "gd": "#C9A227",
    "bg": "#f3f5f5",
    "t": "#071816",
    "h": "#315854",
    "g2": "#C9A227",
    "lt": "#f1f3f3"
  },
  "sections": [],
  "slug": "osool",
  "img": {
    "logo": "img/logo.png",
    "hero": "img/hero.webp",
    "وحدات سكنية": "img/p1.webp",
    "مول لاند مارك": "img/p2.webp",
    "مكاتب إدارية": "img/p3.webp"
  },
  "css": ".nav{display:grid;grid-template-columns:1fr 1fr;gap:0;padding:12px 0 0}.nav .logo{grid-column:1/3;text-align:center;margin:0}.nav a{text-align:center;padding:9px;border-top:1px solid #0002}body{background:var(--lt)}.pick,.contact{border-radius:22px}.pt{border:1px solid #0001}.hero{margin:12px;border-radius:28px;padding:40px 18px 36px}.pick .grid{grid-template-columns:1fr 1fr}.pick .opt{font-size:.85rem}h2.s{border:0;background:var(--gd);color:var(--n2);padding:4px 12px;display:inline-block;border-radius:4px}.hero{padding-top:76px;padding-bottom:88px}.hero .wm{font-size:5rem}h2.s{font-size:1.6rem;margin:44px 0 18px}.pc{padding:26px}.contact{padding:28px}.pc{background:#fff;color:var(--t);border-top:5px solid var(--gd);box-shadow:0 4px 14px #0002;border-radius:6px}.pc h3{color:var(--n)}.pc .tb span{color:var(--n);border-color:var(--n)}.pc img{border-radius:0}.pc summary{background:var(--n);color:#fff}body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}.bar a,.bar button,.btn{border-radius:18px;letter-spacing:.02em}@keyframes mo7{from{transform:translateY(120%);opacity:0}}.bar a,.bar button{animation:mo7 .6s both}.bar a:nth-child(2){animation-delay:.12s}.bar button{animation-delay:.24s}.bar a,.bar button,.btn{transition:transform .15s,filter .15s}.bar a:active,.bar button:active,.btn:active{transform:translateY(2px);filter:brightness(.9)}",
  "theme": 13
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في وحدات سكنية بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات وحدات سكنية عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
