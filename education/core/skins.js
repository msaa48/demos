// طبقة الشكل لتصميمات السناتر ٢١–٣٠: خط + ألوان + مزاج + حركة + هيدر باسم السنتر. مابتغيرش الشغل ولا الحجز ولا المساعد.
// الألوان: لو اختارت لونًا من الترس (UI.vars) بيفوز، وإلا بيستخدم ألوان التصميم. صور الترس (هيرو/لوجو/معرض) بتتنقل جوه الصفحة.
(() => {
  const n = +SITE.design, V = (typeof UI !== "undefined" && UI.vars) || {}, R = document.getElementById("lib");
  const S = {
    21: ["Tajawal", "#1d4ed8", "#f4f8ff", "#0f1f4a", "soft"], 22: ["El Messiri", "#7c3aed", "#f8f5ff", "#2a1450", "paper"],
    23: ["Readex Pro", "#0f766e", "#f1faf8", "#0d2b27", "glass"], 24: ["Baloo Bhaijaan 2", "#f59e0b", "#fff8e8", "#3a2406", "pop"],
    25: ["Almarai", "#be185d", "#fff4f8", "#3a0f24", "soft"], 26: ["Changa", "#ea580c", "#fff6ee", "#2e1305", "bold"],
    27: ["Readex Pro", "#60a5fa", "#0f172a", "#e5edff", "dark"], 28: ["Tajawal", "#b91c1c", "#fff5f5", "#3a0e0e", "bold"],
    29: ["Almarai", "#0d9488", "#f0fdfa", "#0b2f2b", "glass"], 30: ["Reem Kufi", "#92400e", "#fbf3e4", "#2b1c0a", "paper"],
    31: ["Changa", "#0369a1", "#f2f9ff", "#082f49", "bold"], 32: ["Tajawal", "#4338ca", "#f5f5ff", "#1e1b4b", "soft"],
    33: ["El Messiri", "#166534", "#f6faf3", "#14291b", "paper"], 34: ["Readex Pro", "#c026d3", "#fdf5ff", "#3b0a45", "glass"],
    35: ["Baloo Bhaijaan 2", "#e11d48", "#fff5f6", "#4c0519", "pop"], 36: ["Almarai", "#0f766e", "#f0fdfa", "#042f2e", "soft"],
    37: ["Readex Pro", "#34d399", "#0c1512", "#e7fff4", "dark"], 38: ["Changa", "#a16207", "#fefaec", "#2f2005", "bold"],
    39: ["Tajawal", "#1e40af", "#f4f7fd", "#111d3d", "glass"], 40: ["Reem Kufi", "#d4a94e", "#15131c", "#f6f1e4", "dark"]
  }[n];
  if (!S || !R) return;
  const hx = v => /^#[0-9a-f]{6}$/i.test(v || "") ? v : "", [font, p0, bg0, fg0, mood] = S;
  const custom = hx(V.n) && V.n.toLowerCase() !== "#1d3a6e";                       // #1d3a6e = لون الترس الافتراضي (يعني ما اختارش)
  const p = custom ? V.n : p0, ac = hx(V.gd) && V.gd.toLowerCase() !== "#f2a93b" ? V.gd : "#f2a93b";
  const bg = custom && mood !== "dark" && hx(V.bg) ? V.bg : bg0, fg = custom && mood !== "dark" && hx(V.t) ? V.t : fg0, L = "#lib.sk" + n;
  const MOOD = {
    bold: `${L} .cd{border:2.5px solid #111;box-shadow:4px 4px 0 #111;border-radius:10px}${L} button,${L} a.b{border:2px solid #111;box-shadow:2px 2px 0 #111;border-radius:8px;font-weight:800}${L} h2{background:var(--p);color:#fff;display:inline-block;padding:4px 14px;border-radius:6px}`,
    soft: `${L} .cd{border:0;border-radius:22px;box-shadow:0 8px 24px color-mix(in srgb,var(--p) 18%,transparent)}${L} button,${L} a.b{border-radius:999px;box-shadow:0 4px 12px color-mix(in srgb,var(--p) 35%,transparent)}${L} .gr button{border-radius:20px}${L} h2{text-align:center}${L} h2:after{content:"";display:block;width:48px;height:5px;border-radius:9px;background:var(--p);margin:6px auto 0}`,
    paper: `${L} .cd{background:#fffdf7;border:1px solid color-mix(in srgb,var(--p) 35%,#fff);border-bottom:2px dotted var(--p);border-radius:2px}${L} button,${L} a.b{border-radius:4px}${L} h2{text-align:center;font-size:1.5rem}${L} h2:before,${L} h2:after{content:"✦";margin:0 10px;font-size:.7em}`,
    dark: `${L} .cd{background:#ffffff10;border:1px solid #ffffff22;border-radius:14px}${L} input,${L} select{background:#ffffff14;color:${fg};border:1px solid #ffffff33}${L} button,${L} a.b{color:#0b1220;font-weight:800;border-radius:12px;box-shadow:0 0 18px color-mix(in srgb,var(--p) 45%,transparent)}${L} h2{border-inline-start:5px solid var(--p);padding-inline-start:10px}`,
    glass: `body{background:radial-gradient(circle at 85% 0,color-mix(in srgb,var(--p) 30%,transparent),transparent 55%),${bg}!important}${L} .cd{background:#ffffffb0;backdrop-filter:blur(10px);border:1px solid #fff;border-radius:18px;box-shadow:0 6px 22px #0001}${L} button,${L} a.b{border-radius:14px}`,
    pop: `${L} .cd{border:3px solid var(--p);border-radius:20px;transform:rotate(-.4deg)}${L} .cd:nth-child(even){transform:rotate(.4deg)}${L} .ov .cd{transform:none}${L} button,${L} a.b{border-radius:14px;font-weight:800;box-shadow:0 4px 0 color-mix(in srgb,var(--p) 55%,#000)}${L} h2{color:var(--p);text-shadow:2px 2px 0 #fff;transform:rotate(-1.5deg);font-size:1.7rem}`
  }[mood];
  const GAL = {
    bold: `${L} .gal img{border:2.5px solid #111;box-shadow:4px 4px 0 #111;border-radius:10px!important}`, soft: `${L} .gal img{border-radius:22px!important;box-shadow:0 8px 24px color-mix(in srgb,var(--p) 22%,transparent)}`,
    paper: `${L} .gal img{border:7px solid #fff;box-shadow:0 4px 14px #0003;border-radius:2px!important;transform:rotate(-1.5deg)}${L} .gal img:nth-child(even){transform:rotate(1.5deg)}`,
    dark: `${L} .gal{display:flex;overflow-x:auto;scroll-snap-type:x mandatory}${L} .gal img{flex:0 0 78%;scroll-snap-align:center;border:1px solid #ffffff33}`,
    glass: `${L} .gal img{border:2px solid #fff;box-shadow:0 6px 22px #0002;border-radius:18px!important}`, pop: `${L} .gal img{border:3px solid var(--p);border-radius:20px!important;transform:rotate(-1.5deg)}${L} .gal img:nth-child(even){transform:rotate(1.5deg)}`
  }[mood];
  const css = `body{background:${bg};color:${fg};font-family:"${font}",Cairo,system-ui,sans-serif}${L}{--p:${p};--ac:${ac};color:${fg}}${L} h1,${L} h2,${L} h3{font-family:"${font}",Cairo,sans-serif}${L} .on{outline-color:var(--ac)}`
    + `${L} .ov{color:#17203a}${L} .ov .cd{background:#fff;color:#17203a}`
    + `${L} .skh{display:flex;align-items:center;gap:12px;margin:0 -12px 14px;padding:26px 18px;border-radius:0 0 30px 30px;color:#fff;background:linear-gradient(145deg,var(--p),color-mix(in srgb,var(--p) 40%,#000)) center/cover;box-shadow:0 10px 30px #0003}${L} .skh h1{color:#fff;margin:0;font-size:1.5rem;line-height:1.4}${L} .skh p{margin:6px 0 0;opacity:.92;color:#fff}${L} .skh img.logo{flex:0 0 76px;width:76px;height:76px;border-radius:50%;object-fit:contain;background:#fff;border:3px solid #fff;padding:3px}`
    + `${L} .gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin:18px 0}${L} .gal img{width:100%;height:150px;object-fit:cover;border-radius:14px}${L} .gal img:first-child:nth-last-child(odd){grid-column:1/-1;height:190px}`
    + MOOD + GAL + `@keyframes skup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}${L} .cd,${L} h2{animation:skup .5s both}@media (prefers-reduced-motion:reduce){${L} .cd,${L} h2{animation:none}}`;
  document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${font.replace(/ /g, "+")}:wght@400;700;800&display=swap"><style id="skin">${css}</style>`);
  R.classList.add("sk" + n);
  // هيدر باسم السنتر (الاسم والنبذة جوه شريط ملوّن، واللوجو والهيرو بيتنقلوا له من صور الترس)
  const h1 = R.querySelector("h1"), about = h1 && h1.nextElementSibling;
  if (h1) { const band = document.createElement("div"), t = document.createElement("div"); band.className = "skh"; h1.before(band); t.append(h1); if (about && about.tagName === "P" && !about.className) t.append(about); band.append(t) }
  const dock = () => {
    const md = document.getElementById("media"); if (!md || !md.children.length) return false;
    const band = R.querySelector(".skh"), lg = md.querySelector('img[style*="90px"]'), hero = md.querySelector('img[style*="260px"]'), gs = [...md.querySelectorAll('img[style*="calc(50%"]')];
    if (lg && band) { lg.classList.add("logo"); lg.removeAttribute("style"); band.prepend(lg) }
    if (hero && band) { band.style.backgroundImage = `linear-gradient(#0007,#000b),url("${hero.src}")`; hero.remove() }
    if (gs.length) { const g = document.createElement("div"); g.className = "gal"; gs.forEach(i => i.removeAttribute("style")); g.append(...gs); R.append(g) }
    return true;
  };
  if (!dock()) { const ob = new MutationObserver(() => { if (dock()) ob.disconnect() }); ob.observe(document.body, { childList: true, subtree: true }); setTimeout(() => ob.disconnect(), 15000) }
})();
