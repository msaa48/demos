// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "MTG للتطوير العقاري",
  "about": "MTG للتطوير العقاري، مقرها القاهرة الجديدة، وبتسوّق برج سكني تجاري على كورنيش سوهاج.",
  "phone": "01010600603",
  "whatsapp": "201010600603",
  "address": "القاهرة الجديدة",
  "preparedBy": null,
  "projects": [
    {
      "name": "برج MTG النيل",
      "tagline": "برج سكني تجاري على الكورنيش",
      "facts": [
        "برج سكني تجاري",
        "كورنيش سوهاج"
      ]
    }
  ],
  "phone2": "01033994887",
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "MTG",
  "sub": "تطوير عقاري — القاهرة الجديدة",
  "chips": [
    "برج سكني تجاري",
    "كورنيش سوهاج"
  ],
  "calls": [
    {
      "label": "اتصل بالخط التاني",
      "phone": "phone2"
    }
  ],
  "badges": false,
  "vars": {
    "n": "#2C2C3A",
    "n2": "#1B1B25",
    "gd": "#B08D57",
    "bg": "#f4f4f5",
    "t": "#111116",
    "h": "#474754",
    "g2": "#B08D57",
    "lt": "#f2f2f3"
  },
  "sections": [],
  "slug": "mtg",
  "img": {
    "logo": "img/logo.png",
    "hero": "img/hero.webp",
    "برج MTG النيل": "img/mtg-nile-tower-1.jpg"
  },
  "css": ".nav{display:grid;grid-template-columns:1fr 1fr;gap:0;padding:12px 0 0}.nav .logo{grid-column:1/3;text-align:center;margin:0}.nav a{text-align:center;padding:9px;border-top:1px solid #0002}body{background:var(--n)}main{margin:14px auto;background:#fff;border:2px solid var(--n2);padding:0 14px 6px;box-shadow:8px 8px 0 var(--gd);color:var(--t)}h2.s{text-align:center;border:0;padding:0}h2.s:after{content:'';display:block;width:56px;height:4px;background:var(--gd);margin:6px auto 0}.contact,.pick h2{text-align:center}.pc{display:grid;grid-template-columns:120px 1fr;gap:0 12px;padding:12px;align-items:start}.pc>*{grid-column:2}.pc img{grid-column:1;grid-row:1/9;width:120px;height:100%;min-height:120px;margin:0;aspect-ratio:auto;border-radius:10px}body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}.bar a,.bar button,.btn{border-radius:999px}.bar a,.bar button{box-shadow:3px 3px 0 #ffffff59}.btn:not(.o){box-shadow:3px 3px 0 #0006}@keyframes mo1{50%{box-shadow:0 0 0 7px #ffffff40}}.bar .a{animation:mo1 2s infinite}.bar a,.bar button,.btn{transition:transform .15s,filter .15s}.bar a:active,.bar button:active,.btn:active{transform:translateY(2px);filter:brightness(.9)}",
  "theme": 11
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في برج MTG النيل بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات برج MTG النيل عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
