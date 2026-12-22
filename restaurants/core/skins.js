// طبقة الشكل لتصميمات المطاعم ١–٢٠: خط + ألوان + شكل كروت + حركة + هيرو بديل. مفيش حاجة هنا بتغير الهيكل أو السلة أو المساعد.
// الألوان تتغير من الترس عن طريق D.colors = {p, bg, fg} (لو فاضي بياخد ألوان التصميم).
window.applySkin = (n, M, D) => {
  // [الخط، اللون الأساسي، الخلفية، لون النص، المزاج]
  const S = {
    1: ["Changa", "#e8430f", "#fff7ef", "#1d1209", "bold"], 2: ["Almarai", "#0f766e", "#f1f5f4", "#10201e", "bold"],
    3: ["Tajawal", "#7c3aed", "#faf7ff", "#21143a", "soft"], 4: ["Readex Pro", "#0ea5e9", "#f3f9fd", "#0b2233", "glass"],
    5: ["Lalezar", "#d62828", "#fff4e6", "#2a0d0d", "pop"], 6: ["El Messiri", "#9a3412", "#fdf6ec", "#2b1a10", "paper"],
    7: ["Amiri", "#7f1d1d", "#f8f1e3", "#2a1f14", "paper"], 8: ["Tajawal", "#2563eb", "#f5f8ff", "#111a33", "soft"],
    9: ["Almarai", "#15803d", "#f3faf5", "#10261a", "bold"], 10: ["Reem Kufi", "#b45309", "#fbf3e4", "#2b1c0a", "paper"],
    11: ["Baloo Bhaijaan 2", "#db2777", "#fff1f6", "#3a1022", "soft"], 12: ["Changa", "#f43f5e", "#18101a", "#fdf2f8", "dark"],
    13: ["Readex Pro", "#a855f7", "#fbf7ff", "#241038", "glass"], 14: ["Baloo Bhaijaan 2", "#f59e0b", "#fff8e8", "#33210a", "pop"],
    15: ["El Messiri", "#be185d", "#fff5f7", "#3a0f22", "soft"], 16: ["Tajawal", "#92400e", "#f7efe6", "#2a1a10", "paper"],
    17: ["Almarai", "#0891b2", "#f0fbfd", "#0c2a33", "glass"], 18: ["Mada", "#c2410c", "#fff7ed", "#2a1408", "bold"],
    19: ["Readex Pro", "#16a34a", "#0f1a14", "#e8fff0", "dark"], 20: ["Reem Kufi", "#c9a24b", "#141414", "#f4f1e8", "dark"]
  }[n];
  if (!S) return;
  const [font, p0, bg0, fg0, mood] = S, C = D.colors || {}, hx = v => /^#[0-9a-f]{6}$/i.test(v || "") ? v : "", p = hx(C.p) || p0, bg = hx(C.bg) || bg0, fg = hx(C.fg) || fg0, d = ".d" + n;
  const MOOD = {
    bold: `${d} h2{background:var(--p);color:#fff;border:0;padding:6px 16px;border-radius:6px;display:inline-block}${d} .it{background:#fff;color:#111;border:2.5px solid #111;box-shadow:4px 4px 0 #111;border-radius:10px}${d} button,${d} .b{border:2px solid #111;box-shadow:2px 2px 0 #111;border-radius:8px;font-weight:800}${d} .gal img{border:2.5px solid #111;box-shadow:4px 4px 0 #111;border-radius:10px!important}`,
    soft: `${d} h2{border:0;text-align:center;font-size:1.45rem}${d} h2:after{content:"";display:block;width:48px;height:5px;border-radius:9px;background:var(--p);margin:6px auto 0}${d} .it{background:#fff;color:#222;border:0;border-radius:22px;box-shadow:0 8px 24px color-mix(in srgb,var(--p) 20%,transparent)}${d} button,${d} .b{border-radius:999px;padding:10px 18px;box-shadow:0 4px 12px color-mix(in srgb,var(--p) 35%,transparent)}${d} .gal img{border-radius:22px!important;box-shadow:0 8px 24px color-mix(in srgb,var(--p) 22%,transparent)}`,
    paper: `${d} h2{border:0;text-align:center;font-size:1.6rem}${d} h2:before,${d} h2:after{content:"✦";margin:0 10px;font-size:.7em}${d} .it{background:none;border-radius:0;border-bottom:2px dotted var(--p)}${d} button,${d} .b{border-radius:4px}${d} .gal img{border:7px solid #fff;box-shadow:0 4px 14px #0003;border-radius:2px!important;transform:rotate(-1.5deg)}${d} .gal img:nth-child(even){transform:rotate(1.5deg)}`,
    dark: `${d} h2{border:0;border-inline-start:5px solid var(--p);padding-inline-start:10px}${d} .it,${d} .box{background:#ffffff10;border:1px solid #ffffff22;border-radius:14px}${d} input,${d} textarea,${d} select{background:#ffffff14;color:var(--fg);border-color:#ffffff33}${d} button,${d} .b{border-radius:12px;color:#111;font-weight:800;box-shadow:0 0 18px color-mix(in srgb,var(--p) 45%,transparent)}${d} .gal{display:flex;overflow-x:auto;scroll-snap-type:x mandatory}${d} .gal img{flex:0 0 78%;scroll-snap-align:center;border:1px solid #ffffff33;box-shadow:0 0 18px color-mix(in srgb,var(--p) 35%,transparent)}`,
    glass: `body{background:radial-gradient(circle at 85% 0,color-mix(in srgb,var(--p) 32%,transparent),transparent 55%),radial-gradient(circle at 0 70%,color-mix(in srgb,var(--p) 18%,transparent),transparent 50%),var(--bg)!important}${d} h2{border:0;font-size:1.4rem}${d} .it,${d} .box{background:#ffffffb0;backdrop-filter:blur(10px);border:1px solid #fff;border-radius:18px;box-shadow:0 6px 22px #0001}${d} button,${d} .b{border-radius:14px}${d} .gal img{border:2px solid #fff;box-shadow:0 6px 22px #0002;border-radius:18px!important}`,
    pop: `${d} h1{color:var(--p)}${d} h2{border:0;font-size:1.9rem;color:var(--p);text-shadow:2px 2px 0 #fff;transform:rotate(-1.5deg)}${d} .it{background:#fff;color:#222;border:3px solid var(--p);border-radius:20px;transform:rotate(-.4deg)}${d} .it:nth-child(even){transform:rotate(.4deg)}${d} button,${d} .b{border-radius:14px;font-weight:800;box-shadow:0 4px 0 color-mix(in srgb,var(--p) 55%,#000)}${d} .gal img{border:3px solid var(--p);border-radius:20px!important;transform:rotate(-1.5deg)}${d} .gal img:nth-child(even){transform:rotate(1.5deg)}`
  }[mood];
  const css = `:root{--p:${p};--bg:${bg};--fg:${fg}}body{background:${bg};color:${fg};font-family:"${font}",Cairo,system-ui,sans-serif}${d} h1,${d} h2,${d} .skh b{font-family:"${font}",Cairo,sans-serif}`
    + `${d} .hero{height:250px;border-radius:0 0 30px 30px;box-shadow:0 10px 30px #0003}${d} .logo{box-shadow:0 6px 18px #0003}`
    + `.bar{z-index:8}body:has(#media img) .skh{display:none}.skh{display:flex;flex-direction:column;justify-content:flex-end;min-height:210px;padding:26px 20px;border-radius:0 0 30px 30px;color:#fff;background:linear-gradient(145deg,var(--p),color-mix(in srgb,var(--p) 40%,#000));position:relative;overflow:hidden}.skh:before{content:"";position:absolute;inset:-40% -20% auto auto;width:260px;height:260px;border-radius:50%;background:#ffffff22}.skh b{font-size:2.3rem;line-height:1.4;position:relative}.skh span{opacity:.92;position:relative}`
    + MOOD
    + `@keyframes skup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}${d} .sec{animation:skup .55s both}${d} .sec:nth-of-type(2){animation-delay:.08s}${d} .sec:nth-of-type(3){animation-delay:.16s}${d} .sec:nth-of-type(n+4){animation-delay:.24s}@media (prefers-reduced-motion:reduce){${d} .sec{animation:none}}`;
  const FIVE = n === 5 ? `.d5 .it>span:nth-of-type(1){color:var(--p);font-weight:800;white-space:nowrap}.d5 .sec:not(.meal) .it{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;text-align:start;gap:6px 10px;padding:10px 12px}.d5 .sec:not(.meal) .it>b{flex:1 1 0;min-width:0;overflow-wrap:anywhere}.d5 .sec:not(.meal) .it>small{order:5;flex:1 0 100%}.d5 .sec:not(.meal) .it>span:last-child{display:flex;align-items:center;gap:6px;white-space:nowrap}.d5 .sec:not(.meal) .it button{padding:8px 12px;min-width:44px;min-height:44px}.d5.grid .sec{display:block}` : "";
  document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${font.replace(/ /g, "+")}:wght@400;700;800&display=swap"><style id="skin">${css}${FIVE}</style>`);
  // هيرو بديل لما مفيش صورة هيرو (التصميمات ١–٤ بتبدأ بالمنيو على طول، فمفيهاش هيرو)
  if (!D.hero && ![1, 2, 3, 4].includes(n)) {
    const h = document.createElement("div"); h.className = "skh";
    const b = document.createElement("b"), s = document.createElement("span"); b.textContent = D.name || ""; s.textContent = D.about || "";
    h.append(b, s); M.insertBefore(h, M.querySelector(".hero,.c") || M.firstChild);
  }
};
