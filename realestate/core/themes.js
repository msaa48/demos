// 20 تصميم. كل تصميم تركيبة من 9 محاور (هيدر، هيرو، خط/شكل، كروت، شريط الأزرار، العناوين، خلفية، ترتيب الأقسام، كثافة).
// التركيبات بتتولّد بعشوائية ثابتة بشرط إن أي تصميمين يختلفوا في 6 محاور على الأقل. بيتحمّل من لوحة ⚙ بس.
// THEMES.css(i) بيرجّع CSS كامل بيتحط في UI.css للشركة، فالشركة المنشورة مبتتغيرش لو عدّلنا هنا بعدين.
(function () {
  const NAV = [
    "",
    ".nav{display:grid;grid-template-columns:1fr 1fr;gap:0;padding:12px 0 0}.nav .logo{grid-column:1/3;text-align:center;margin:0}.nav a{text-align:center;padding:9px;border-top:1px solid #0002}",
    ".nav{background:#0009;backdrop-filter:blur(10px);margin-bottom:-62px;box-shadow:none}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#fffb}.hero{padding-top:104px!important}",
    ".nav{margin:10px 12px 0;border-radius:40px;top:8px;padding:8px 20px;box-shadow:0 8px 22px #0003}",
    ".nav{background:#fff;box-shadow:none;border-bottom:3px solid var(--n)}.nav .logo{font-size:1.2rem;letter-spacing:.04em}.nav a{border:1.5px solid var(--n);padding:2px 12px;font-size:.78rem}"
  ];
  const HERO = [
    "",
    ".hero{text-align:start;padding:56px 22px 44px;border-inline-start:12px solid var(--gd)}.hero .chips{justify-content:flex-start}.hero .wm{font-size:3.3rem}.hero .lg{margin-inline:0}",
    ".hero .wm{background:none;-webkit-background-clip:border-box;color:transparent;-webkit-text-stroke:2px var(--gd);font-size:4.8rem}",
    ".hero{margin:12px;border-radius:28px;padding:40px 18px 36px}",
    ".hero{clip-path:polygon(0 0,100% 0,100% 90%,0 100%);padding-bottom:84px!important}",
    // فاتح من غير صورة، والاسم كبير بلون الشركة
    ".hero{background:var(--bg)!important;color:var(--t);border-bottom:4px solid var(--gd);padding:52px 20px 46px}.hero .wm{background:none;color:var(--n);-webkit-text-fill-color:var(--n);font-size:4.4rem}.hero .wm,.hero .lg,.hero p,.hero .chips span{filter:none;text-shadow:none}.hero .chips span{border-color:var(--n);color:var(--n)}.hero .btn.o{color:var(--n);border-color:var(--n)}",
    // بلوك لون واحد، شمال، من غير صورة
    ".hero{background:var(--n)!important;text-align:start;padding:70px 22px 56px;border-bottom:12px solid var(--gd)}.hero .wm{font-size:3.7rem;line-height:1}.hero p{max-width:30ch}.hero .chips{justify-content:flex-start}.hero .lg{margin-inline:0}",
    // طويل بالارتفاع، المحتوى تحت
    ".hero{min-height:84vh;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;text-align:start}.hero .chips{justify-content:flex-start}.hero .lg{margin-inline:0}"
  ];
  const SHAPE = [
    "",
    "body{font-family:Amiri,serif;font-size:1.05rem}.btn,.pc,.pick,.contact,.pt,.opt{border-radius:0}h2.s{border:0;border-bottom:1px solid var(--gd);padding:0 0 6px;text-align:center}",
    "body{font-family:Tajawal,Cairo,sans-serif}.btn,.pc,.pick,.contact,.pt,.opt{border-radius:24px}.btn{padding:11px 24px}.chips span{background:#ffffff22}",
    "body{font-family:Almarai,Cairo,sans-serif;background:#fff}.btn,.pick,.contact,.pt,.opt,.pc{border:3px solid #111;border-radius:0;box-shadow:5px 5px 0 #111}.btn{color:#111}.btn.o{color:#fff;border-color:#fff;box-shadow:none}h2.s{border:0;background:var(--gd);color:#111;padding:2px 10px;display:inline-block}",
    "body{background:var(--n2);color:#eee}.nav{background:var(--n2)}.nav .logo,.nav a{color:#fff}.nav .logo small{color:#bbb}.pick,.pt,.opt{background:#ffffff14;color:#eee}.opt small{color:#ccc}.pick h2,h2.s{color:#fff}.contact{background:#ffffff14}",
    "h2,h3,.logo,.wm,.tg{font-family:Lalezar,Cairo,cursive;font-weight:400;letter-spacing:.02em}.pc h3{font-size:1.7rem}"
  ];
  const FONT = [0, "Amiri:wght@400;700", "Tajawal:wght@400;700;800", "Almarai:wght@400;800", 0, "Lalezar"];
  const CARD = [
    "",
    "#pj{display:grid;grid-template-columns:1fr 1fr;gap:10px}#pj .pc{margin:0;padding:12px}.pc img{width:calc(100% + 24px);margin:-12px -12px 10px}.pc h3{font-size:1.1rem}.pc .tg{font-size:.9rem}",
    ".pc{display:grid;grid-template-columns:120px 1fr;gap:0 12px;padding:12px;align-items:start}.pc>*{grid-column:2}.pc img{grid-column:1;grid-row:1/9;width:120px;height:100%;min-height:120px;margin:0;aspect-ratio:auto;border-radius:10px}",
    ".pc{background:transparent;color:inherit;border:2px solid currentColor;border-radius:0;box-shadow:6px 6px 0 currentColor}.pc h3{color:inherit}.pc .tb span{color:inherit;border-color:currentColor}.pc img{border-radius:0}.pc summary{background:var(--gd);color:var(--n2)}",
    ".pc{position:relative;overflow:hidden;min-height:270px;display:flex;flex-direction:column;justify-content:flex-end;padding:0}.pc:before{content:'';position:absolute;inset:0;background:linear-gradient(transparent 15%,#000b);z-index:1}.pc img{position:absolute;inset:0;width:100%;height:100%;margin:0;border-radius:0;aspect-ratio:auto}.pc>*:not(img){position:relative;z-index:2;margin-inline:16px}.pc>*:last-child{margin-bottom:16px}",
    ".pc{background:#fff;color:var(--t);border-top:5px solid var(--gd);box-shadow:0 4px 14px #0002;border-radius:6px}.pc h3{color:var(--n)}.pc .tb span{color:var(--n);border-color:var(--n)}.pc img{border-radius:0}.pc summary{background:var(--n);color:#fff}"
  ];
  const BAR = [
    "",
    ".bar{background:var(--bg);border-top:1px solid #0002;box-shadow:0 -4px 14px #0002;gap:6px}",
    ".bar{background:#fff;box-shadow:none;border-top:3px solid var(--gd)}.bar .c{background:var(--n);color:#fff}",
    ".bar{background:#000c;backdrop-filter:blur(10px);box-shadow:none;padding-top:7px}"
  ];
  const MAIN = [
    "",
    "main{max-width:none;padding:0}h2.s{margin:26px 0 12px;padding:12px 16px;background:var(--n);color:#fff;border:0}#pj,.pr,.pick,.contact,.vid{margin-inline:14px}",
    ".pick .grid{grid-template-columns:1fr 1fr}.pick .opt{font-size:.85rem}h2.s{border:0;background:var(--gd);color:var(--n2);padding:4px 12px;display:inline-block;border-radius:4px}",
    "h2.s{text-align:center;border:0;padding:0}h2.s:after{content:'';display:block;width:56px;height:4px;background:var(--gd);margin:6px auto 0}.contact,.pick h2{text-align:center}"
  ];
  const SKIN = [
    "",
    "body{background-color:var(--bg);background-image:radial-gradient(#00000026 1px,transparent 1.5px);background-size:16px 16px}",
    "body{background-color:var(--bg);background-image:linear-gradient(#0000000f 1px,transparent 1px),linear-gradient(90deg,#0000000f 1px,transparent 1px);background-size:22px 22px}",
    "body{background:var(--lt)}.pick,.contact{border-radius:22px}.pt{border:1px solid #0001}",
    "body{background:var(--n)}main{margin:14px auto;background:#fff;border:2px solid var(--n2);padding:0 14px 6px;box-shadow:8px 8px 0 var(--gd);color:var(--t)}"
  ];
  const ORDER = [
    "",
    "",
    "",
    "main{display:flex;flex-direction:column}.vid{order:9}.pick{order:8}.contact{order:10}"
  ];
  const DENS = [
    "",
    "body{line-height:1.5}.hero{padding-top:28px;padding-bottom:30px}.hero .wm{font-size:3rem}h2.s{font-size:1.05rem;margin:16px 0 8px}.pc{padding:12px}.pc h3{font-size:1.2rem}",
    ".hero{padding-top:76px;padding-bottom:88px}.hero .wm{font-size:5rem}h2.s{font-size:1.6rem;margin:44px 0 18px}.pc{padding:26px}.contact{padding:28px}"
  ];
  // ===== أزرار الشريط والمساعد: 5 أشكال × 4 تعبئات = 20 شكل، و10 حركات × 2 ضغطة = 20 حركة (كل تصميم ليه تركيبة خاصة) =====
  const BSH = [
    ".bar a,.bar button,.btn{border-radius:999px}",
    ".bar a,.bar button,.btn{border-radius:12px}",
    ".bar a,.bar button,.btn{border-radius:0}",
    ".bar a,.bar button,.btn{border-radius:0;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)}",
    ".bar a,.bar button,.btn{border-radius:18px;letter-spacing:.02em}"
  ];
  const BFL = [
    "",
    ".bar .c{background:linear-gradient(135deg,#fff,#dfe3e8)}.bar .w{background:linear-gradient(135deg,#34e47c,#119a47);color:#fff}.bar .a,.btn:not(.o):not(.wa){background-image:linear-gradient(160deg,#ffffff55,transparent 60%)}",
    ".bar a,.bar button{box-shadow:3px 3px 0 #ffffff59}.btn:not(.o){box-shadow:3px 3px 0 #0006}",
    ".bar a,.bar button{box-shadow:0 4px 0 #0004;margin-bottom:2px}.btn:not(.o){box-shadow:0 4px 0 #0004}"
  ];
  const MA = [
    "",
    "@keyframes mo1{50%{box-shadow:0 0 0 7px #ffffff40}}.bar .a{animation:mo1 2s infinite}",
    "@keyframes mo2{50%{transform:scale(1.04)}}.bar a,.bar button{animation:mo2 3s ease-in-out infinite}",
    "@keyframes mo3{to{transform:translateX(100%)}}.bar .a{position:relative;overflow:hidden}.bar .a:after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,#fff8 50%,transparent 70%);transform:translateX(-100%);animation:mo3 2.6s infinite}",
    "@keyframes mo4{50%{transform:translateY(-4px)}}.bar .a{animation:mo4 2.4s ease-in-out infinite}",
    "@keyframes mo5{0%,80%,100%{transform:none}84%{transform:rotate(-3deg)}88%{transform:rotate(3deg)}92%{transform:rotate(-2deg)}96%{transform:rotate(2deg)}}.bar .a{animation:mo5 4s infinite}",
    "@keyframes mo6{50%{box-shadow:0 0 16px 2px var(--gd)}}.bar .a{animation:mo6 2.2s ease-in-out infinite}",
    "@keyframes mo7{from{transform:translateY(120%);opacity:0}}.bar a,.bar button{animation:mo7 .6s both}.bar a:nth-child(2){animation-delay:.12s}.bar button{animation-delay:.24s}",
    "@keyframes mo8{0%,60%,100%{transform:none}20%{transform:scale(1.08)}40%{transform:scale(.98)}}.bar .w{animation:mo8 2.4s infinite}",
    "@keyframes mo9{to{background-position:200% 0}}.bar .a{background-size:200%;background-image:linear-gradient(90deg,var(--gd),#fff9,var(--gd));animation:mo9 3s linear infinite}"
  ];
  const MP = [
    ".bar a:active,.bar button:active,.btn:active{transform:scale(.94)}",
    ".bar a,.bar button,.btn{transition:transform .15s,filter .15s}.bar a:active,.bar button:active,.btn:active{transform:translateY(2px);filter:brightness(.9)}"
  ];
  const BASE = "body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}";
  const SIZES = [NAV.length, HERO.length, SHAPE.length, CARD.length, BAR.length, MAIN.length, SKIN.length, ORDER.length, DENS.length];
  // عشوائية ثابتة (نفس الأرقام كل مرة)
  let seed = 20261210;
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const dist = (a, b) => a.reduce((n, v, k) => n + (v !== b[k] ? 1 : 0), 0);
  const ok = v => !(v[2] === 4 && v[6] === 4) && !(v[2] === 3 && v[6] === 4);  // الداكن والبرتقالي الحاد مع إطار الخلفية الأبيض بيتعارضوا
  const LIST = [];
  for (let need = 6; LIST.length < 20; need--) {
    for (let t = 0; t < 4000 && LIST.length < 20; t++) {
      const v = SIZES.map(n => Math.floor(rnd() * n));
      if (ok(v) && LIST.every(x => dist(x, v) >= need)) LIST.push(v);
    }
  }
  window.THEMES = {
    count: LIST.length,
    // الأزرار والحركة بس (للديموهات اللي ليها تصميمها الخاص ومش عايزين نغيّر شكلها)
    btn(i) { const u = (i * 7) % 20, q = (i * 3 + 1) % 20; return BASE + BSH[u % 5] + BFL[Math.floor(u / 5)] + MA[q % 10] + MP[Math.floor(q / 10)]; },
    css(i) {
      const [n, h, s, c, b, m, k, o, d] = LIST[i];
      const u = (i * 7) % 20, q = (i * 3 + 1) % 20;   // تبديل ثابت: مفيش تصميمين ليهم نفس شكل الزرار ولا نفس الحركة
      return (FONT[s] ? "@import url(https://fonts.googleapis.com/css2?family=" + FONT[s] + "&display=swap);" : "") + NAV[n] + SKIN[k] + HERO[h] + SHAPE[s] + MAIN[m] + ORDER[o] + DENS[d] + BAR[b] + CARD[c] + BASE + BSH[u % 5] + BFL[Math.floor(u / 5)] + MA[q % 10] + MP[Math.floor(q / 10)];
    }
  };
})();
