// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "1Line Solutions",
  "about": "1Line Solutions، استشارات وتسويق عقاري: بتعرض شقق وفيلات وأراضي للبيع، والمساعد بيرد على أسئلة العميل عن الوحدات المعروضة.",
  "phone": "01223222956",
  "whatsapp": "201223222956",
  "address": "سوهاج",
  "preparedBy": null,
  "projects": [
    {
      "name": "شقق وفيلات وأراضي",
      "tagline": "معروضة للبيع",
      "facts": [
        "شقق وفيلات وأراضي",
        "استشارات عقارية"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "1Line",
  "sub": "شقق وفيلات وأراضي معروضة للبيع — سوهاج",
  "chips": [
    "استشارات",
    "تسويق عقاري",
    "فيلات"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#16263B",
    "n2": "#0E1A29",
    "gd": "#4F8EF7",
    "bg": "#f3f4f5",
    "t": "#080e16",
    "h": "#344254",
    "g2": "#4F8EF7",
    "lt": "#f1f2f3"
  },
  "sections": [],
  "slug": "oneline",
  "img": {
    "logo": "img/logo.png",
    "hero": "img/hero.webp",
    "شقق وفيلات وأراضي": "img/p1.webp"
  },
  "css": ".nav{margin:10px 12px 0;border-radius:40px;top:8px;padding:8px 20px;box-shadow:0 8px 22px #0003}h2.s{text-align:center;border:0;padding:0}h2.s:after{content:'';display:block;width:56px;height:4px;background:var(--gd);margin:6px auto 0}.contact,.pick h2{text-align:center}main{display:flex;flex-direction:column}.vid{order:9}.pick{order:8}.contact{order:10}body{line-height:1.5}.hero{padding-top:28px;padding-bottom:30px}.hero .wm{font-size:3rem}h2.s{font-size:1.05rem;margin:16px 0 8px}.pc{padding:12px}.pc h3{font-size:1.2rem}.bar{background:var(--bg);border-top:1px solid #0002;box-shadow:0 -4px 14px #0002;gap:6px}.pc{background:#fff;color:var(--t);border-top:5px solid var(--gd);box-shadow:0 4px 14px #0002;border-radius:6px}.pc h3{color:var(--n)}.pc .tb span{color:var(--n);border-color:var(--n)}.pc img{border-radius:0}.pc summary{background:var(--n);color:#fff}body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}.bar a,.bar button,.btn{border-radius:0}.bar a,.bar button{box-shadow:0 4px 0 #0004;margin-bottom:2px}.btn:not(.o){box-shadow:0 4px 0 #0004}@keyframes mo4{50%{transform:translateY(-4px)}}.bar .a{animation:mo4 2.4s ease-in-out infinite}.bar a,.bar button,.btn{transition:transform .15s,filter .15s}.bar a:active,.bar button:active,.btn:active{transform:translateY(2px);filter:brightness(.9)}",
  "theme": 12
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في شقق وفيلات وأراضي بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات شقق وفيلات وأراضي عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
